"""Decode every frame in each MP4, check timing, compositing and R3 event rules."""
from contextlib import ExitStack
from functools import lru_cache
from itertools import groupby
from fractions import Fraction
import csv
import math
import av
import numpy as np
from PIL import Image, ImageDraw, ImageChops, ImageStat
from render import OUTPUT, NAMES
from scene import Scene, sample, subtitle, ROOT, SIZE, font, lettering, draw_item

if not __debug__:
    raise RuntimeError("Run without -O for frame assertions")


def diff(a,b,box):
    delta = ImageChops.difference(a.crop(box), b.crop(box))
    return ImageStat.Stat(delta).mean[0]


def verify_state(i, f):
    old = i < 180
    assert f.state.reference == ("旧芝加哥时间" if old else "新中央标准时间")
    relative = (i-48)/24 if i<48 else max(0,(i-180)/24)
    assert math.isclose(f.state.hour,relative/120,abs_tol=1e-10)
    assert math.isclose(f.state.minute,relative/10,abs_tol=1e-10)
    swing = 0 if 48<=i<180 else 6*math.sin(math.pi*(relative+1/48))
    assert abs(f.state.pendulum-swing)<1e-9
    if 48<=i<180:
        assert f.wall=="12:00:00" and f.state[1:]==(0,0,0)
    u = min(1,max(0,(i-60)/120))
    seconds = 42628+math.floor(572*(3*u*u-2*u*u*u))
    assert f.timeline == f"{seconds//3600:02}:{seconds//60%60:02}:{seconds%60:02}"
    if i==180:
        assert f.elapsed==572 and f.timeline==f.wall=="12:00:00" and f.state.pendulum>0


def inspect(image, reference, f, stopped):
    gray = image.convert("L")
    ref = reference.convert("L")
    delta = np.asarray(ImageChops.difference(gray,ref))
    peak = delta.reshape(45,24,80,24).mean(axis=(1,3)).max()
    assert peak < 10, (f.index,peak)
    # Check every line of type including static scale endpoints, and blank margins.
    errors = [diff(gray,ref,region) for region in [
        (130,840,810,1021), (945,0,1920,510), (945,510,1920,810),
        (945,810,1920,940), (945,940,1920,1080)]]
    assert max(errors)<4, (f.index,errors)
    right = np.s_[:,945:]
    mismatch = np.count_nonzero((np.asarray(gray)[right]<145)!=(np.asarray(ref)[right]<145))
    assert mismatch < 1200, (f.index,mismatch)
    wall = recognize(gray,'wall')
    current = recognize(gray,'current') if 48<=f.index<204 else ''
    assert wall==f.wall and current==lettering(f).get('current','')
    # Check the blue triangle independently of text or frame metadata.
    marker = np.asarray(image.crop((1040,520,1810,531)),dtype=int)
    ys,xs = np.where(marker[:,:,2]-marker[:,:,0]>25)
    if f.index<48:
        assert xs.size == 0
        pointer = ""
    else:
        pointer = round(float(xs.mean())+1040)
        assert abs(pointer-(1062+722*f.progress))<2
    # Brass edge detected against the dark wooden aperture in a horizontal strip.
    y = round(243+(649-243)*f.factor)
    row = np.asarray(gray.crop((404,y-6,542,y+7))).mean(axis=0)
    bright = np.flatnonzero(row>105)
    assert len(bright)>25
    center = 404+(int(bright[0])+int(bright[-1]))/2
    expected = 474-133*f.factor*math.sin(math.radians(f.state.pendulum))
    assert abs(center-expected)<6,(f.index,center,expected)
    # Estimate motion independently from the decoded copper bob texture. The
    # centroid of a thresholded highlight can vary slightly under H.264.
    shift = ""
    if 48<=f.index<=181:
        fixed = stopped.crop((445,654,500,710))
        shifts = range(-8,9)
        def score(dx):
            patch = gray.crop((445+dx,654,500+dx,710))
            return ImageStat.Stat(ImageChops.difference(fixed,patch)).mean[0]
        shift = min(shifts,key=score)
        if f.index<180:
            assert shift == 0, (f.index,shift)
        else:
            assert shift < 0, (f.index,shift)
    if 48<=f.index<180:
        still = diff(gray,stopped,(200,20,743,800))
        assert still<1.2,(f.index,still)
    else:
        still = ""
    return [pointer,center,round(max(errors),3),still,shift,wall,current,round(peak,3),mismatch]


# Narrow template OCR reads decoded glyphs without consulting the frame's time.
@lru_cache(None)
def atlas(role):
    size, cx, cy = (77,470,966) if role == 'wall' else (132,1423,355)
    cells = []
    x = cx - 2*size
    for c in '00:00:00':
        w = size*(.29 if c==':' else .57)
        cells.append((round(x),cy-size//2,round(x+w),cy+size//2))
        x += w
    samples = []
    for n in '0123456789':
        im = Image.new('RGB',SIZE,'black' if role=='wall' else 'white')
        draw_item(ImageDraw.Draw(im),role,(n*2+':')*2+n*2)
        samples.append([mask(im.convert('L').crop(box),role) for box in cells])
    return cells, list(zip(*samples))


def mask(im,role):
    return np.asarray(im)>145 if role=='wall' else np.asarray(im)<145


def recognize(gray,role):
    result = ''
    boxes,templates = atlas(role)
    for j,(box,choices) in enumerate(zip(boxes,templates)):
        observed = mask(gray.crop(box),role)
        errors = np.mean(np.asarray(choices)!=observed,axis=(1,2))
        assert min(errors) < .035, (role,j,errors)
        result += ':' if j in (2,5) else str(np.argmin(errors))
    return result


REASONS = {
    'wall_label': ('标签','区分停钟前后墙钟采用的时间参照'),
    'wall': ('读数','显示到达旧正午、保持和重新走时'),
    'axis_label': ('标签','标明右侧刻度所用时间参照'),
    'start': ('刻度','旧钟停下时中央标准时间的对应读数'),
    'end': ('刻度','标明中央标准时间正午所在的终点'),
    'interval': ('间隔','两套时间到达正午的间隔'),
    'current': ('读数','显示中央标准时间独立推进至正午'),
    'caption': ('旁白字幕','沿用 T1 的 V3.3.2 第 01–02 段摘句'),
}


def audit():
    with (OUTPUT/'visible-text-audit.csv').open('w',encoding='utf-8-sig',newline='') as out:
        writer = csv.writer(out)
        writer.writerow(['版本','图层','类别','可见文字','出现帧','末帧(含)','消失帧(不含)','保留理由'])
        for variant,name in enumerate(NAMES):
            frames = [lettering(sample(i),variant) for i in range(240)]
            for role,(category,reason) in REASONS.items():
                start = 0
                for value,group in groupby(frame.get(role) for frame in frames):
                    end = start + len(list(group))
                    if value is not None:
                        writer.writerow([name,role,category,value,start,end-1,end,reason])
                    start = end


def check_items(i,f,base,variant):
    wanted = dict(wall_label='旧芝加哥时间' if i<180 else '中央标准时间',
                  wall=base['wall'],axis_label='中央标准时间',
                  start='11:50:28',end='12:00:00',interval='9分32秒')
    if 48<=i<204:
        wanted['current'] = base['axis']
    if variant:
        wanted['caption'] = base['subtitle']
    assert lettering(f,variant) == wanted, i


NODES = (0,48,120,179,180,239)


class Review:
    def __init__(self):
        self.sheet = Image.new('RGB',(1296,6*400+20),'#251f1a')
        self.grids = [Image.new('RGB',(1600,540)) for _ in range(2)]

    def add(self,im,i,v):
        if i in NODES:
            x, y = 16+648*v, 14+400*NODES.index(i)
            ImageDraw.Draw(self.sheet).text((x,y),f'F{i:03}    {i/24:.3f} s    /    {NAMES[v]}',
                                           font=font(22,'cambria.ttc'),fill='#e9d6b4')
            self.sheet.paste(im.resize((616,347),Image.Resampling.LANCZOS),(x,y+34))
            im.save(OUTPUT/f'{NAMES[v]}-{i:03}.png')
        self.grids[v].paste(im.resize((160,90)),(160*(i%10),90*((i%60)//10)))
        if i%60==59:
            self.grids[v].save(OUTPUT/f'grid-{v}-{i//60}.jpg',quality=92)
        if i==239 and v:
            self.sheet.save(OUTPUT/'preview-contact-sheet.png',optimize=True)


def verify():
    scene = Scene()
    with (ROOT/'reference/frames.csv').open(encoding='utf-8-sig') as src:
        baseline = list(csv.DictReader(src))
    assert len(baseline)==240
    review = Review()
    records = []
    with ExitStack() as stack:
        files = [stack.enter_context(av.open(str(OUTPUT/(name+".mp4")))) for name in NAMES]
        for file in files:
            stream = file.streams.video[0]
            assert (stream.width,stream.height,stream.frames)==(1920,1080,240)
            assert stream.average_rate==24 and stream.duration*stream.time_base==10
            assert stream.codec_context.name=="h264" and not file.streams.audio
        streams = [file.decode(video=0) for file in files]
        stopped = [None,None]
        for i in range(240):
            f = sample(i)
            verify_state(i,f)
            reference = scene.paint(f)
            if i%24 == 0:
                print('Checking',i,flush=True)
            data = [i,round(i/24,6),round(f.elapsed,6),f.state.reference,f.wall,
                    f.timeline if i>=48 else "",round(f.state.hour,9),round(f.state.minute,9),
                    round(f.state.pendulum,6),round(f.factor,7),f.caption]
            base = baseline[i]
            assert list(map(str,data))==list(base.values())[:11], (i,data,base)
            for variant,decoder in enumerate(streams):
                check_items(i,f,base,variant)
                frame = next(decoder)
                assert not frame.is_corrupt
                assert frame.pts*frame.time_base==Fraction(i,24)
                image = frame.to_image()
                if i==48:
                    stopped[variant] = image.convert("L")
                target = subtitle(reference,f) if variant else reference
                data.extend(inspect(image,target,f,stopped[variant]))
                review.add(image,i,variant)
            records.append(data+["PASS"])
        for decoder in streams:
            assert next(decoder,None) is None
    with (OUTPUT/"frames.csv").open("w",encoding="utf-8-sig",newline="") as file:
        fields = ["frame","pts_s","event_s","reference","wall","axis","hour_deg",
                  "minute_deg","bob_deg_mid_exposure","zoom","subtitle"]
        for label in ("graphics","subtitles"):
            fields.extend(label+"_"+key for key in ("marker_x","bob_x","max_text_mae","held_clock_mae","bob_shift_px",
                                                    "wall_ocr","current_ocr","peak_block_mae","mask_mismatch_px"))
        writer=csv.writer(file)
        writer.writerow(fields+["result"])
        writer.writerows(records)
    audit()
    print("PASS: 240 x 2 frames decoded; PTS, hand rates, pendulum, labels, timeline, hold and captions")


if __name__=="__main__":
    verify()
