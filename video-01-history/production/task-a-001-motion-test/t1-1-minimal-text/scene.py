"""TASK-A-001 / T1.1. R3 clock and separate Central Standard Time scale."""
from pathlib import Path
from functools import lru_cache
from dataclasses import dataclass
import math
import os
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from rig import clock

ROOT = Path(__file__).resolve().parent
FPS, COUNT = 24, 240
STOP, ADVANCE, SIGNAL = 48, 60, 180
SIZE = (1920,1080)
PAPER = '#f5ecda'
INK = '#302820'
BLUE = '#244b5e'
RED = '#802f25'
BRASS = '#967757'
X0, X1 = 1062, 1784
MIDDLE = (X0+X1)//2
FONT_DIR = Path(os.getenv("CLOCK_FONTS", "C:/Windows/Fonts"))
CAPTIONS = (
    (0,72,"调度员办公室的墙钟，走到12点，停了。"),
    (72,180,"9分32秒后，另一套时间也到了12点。"),
    (180,240,"墙上的钟，这才重新走起来。"),
)


@dataclass(frozen=True)
class Frame:
    index: int
    factor: float
    elapsed: float
    state: clock.State
    wall: str
    timeline: str
    progress: float
    caption: str


def reading(seconds):
    hours, remainder = divmod(math.floor(seconds),3600)
    minutes, seconds = divmod(remainder,60)
    return f"{hours:02}:{minutes:02}:{seconds:02}"


def sample(i):
    if not 0 <= i < COUNT:
        raise ValueError(i)
    # Compress the wait only. At the signal the hand angles start at zero.
    position = max(0,min(1,(i-ADVANCE)/(SIGNAL-ADVANCE)))
    progress = position*position*(3-2*position)
    pre = (i-STOP)/FPS
    after = (i-SIGNAL)/FPS
    exposure = .5/FPS
    if i < STOP:
        elapsed = pre
        swing = clock.SWING_DEGREES*math.sin(math.tau*(pre+exposure)/clock.PERIOD_SECONDS)
        state = clock.State("旧芝加哥时间", pre/120, pre/10, swing)
        wall = reading(43200+pre)
    else:
        elapsed = progress*clock.WAIT_SECONDS + max(0,after)
        state = clock.event_state(elapsed)
        if i >= SIGNAL:
            # The shutter opens at the trigger. Sample the bob at mid-exposure.
            state = state._replace(pendulum=clock.event_state(elapsed+exposure).pendulum)
        wall = reading(43200+max(0,after))
    timeline = reading(43200-clock.WAIT_SECONDS + clock.WAIT_SECONDS*progress)
    caption = next(text for start,end,text in CAPTIONS if start<=i<end)
    zoom = 1+.085*math.sin(math.pi*min(i/STOP,1)/2)**2
    return Frame(i,zoom,elapsed,state,wall,timeline,progress,caption)


@lru_cache(None)
def font(size, name='msyh.ttc'):
    return ImageFont.truetype(str(FONT_DIR/name),size)


def text(draw, x,y, message, size, color, face='msyh.ttc', anchor='mm', stroke=0):
    draw.text((x,y),message,font=font(size,face),fill=color,anchor=anchor,
              stroke_width=stroke,stroke_fill=color)


def number(draw,cx,y,value,size,color):
    # Fixed digit positions prevent jumps when seconds change.
    widths = [size*(.29 if c==':' else .57) for c in value]
    left = cx - sum(widths)/2
    for char,width in zip(value,widths):
        text(draw,round(left+width/2),y,char,size,color,'cambria.ttc')
        left += width


def page():
    # Use the blank sheet on the office desk for the paper panel.
    rng = np.random.default_rng(572)
    texture = Image.open(ROOT/'paper.png').convert('L')
    base = np.asarray(texture.resize((1020,1080),Image.Resampling.BICUBIC),float)
    yy,xx = np.ogrid[:1080,:1020]
    grain = (base-base.mean())*.27 + rng.normal(0,2,base.shape)
    tone = grain+4 - 8*(yy/1080)**2-6*(xx/1020)**2
    paper = Image.fromarray(np.clip(tone[:,:,None]+[242,233,215],0,255).astype('uint8'))
    panel = Image.new('RGBA',SIZE)
    edge = Image.new('L',paper.size,255)
    d = ImageDraw.Draw(edge)
    for y in range(1080):
        end = int(22+1.8*math.sin(y/45)+rng.normal(0,1))
        d.line((0,y,end,y),fill=0)
    panel.paste(paper,(900,0),edge)
    d = ImageDraw.Draw(panel)
    d.line((X0,560,X1,560),fill=BRASS,width=2)
    # True minute boundaries. The first segment spans 32 seconds.
    for secs in range(32,572,60):
        x = round(X0+(X1-X0)*secs/572)
        height = 24 if secs==272 else 14
        d.line((x,560-height,x,560+height),fill=BRASS,width=2)
    for x,color in [(X0,RED),(X1,BLUE)]:
        d.line((x,532,x,588),fill=color,width=3)
    return panel


class Room:
    def __init__(self):
        self.photo = Image.open(ROOT/'office.png').convert('RGB')
        layers = clock.load_layers()
        # Preserve R3 pivots; crop only transparent padding around each moving part.
        self.parts = {}
        self.plate = Image.new('RGBA',clock.SIZE)
        for key in clock.ORDER:
            layer = layers[key]
            if key in clock.PIVOTS:
                cx,cy = clock.PIVOTS[key]
                r = 675 if key=='pendulum' else 615
                box = (cx-r,cy-r,cx+r,cy+r)
                self.parts[key] = (layer.crop(box),box[:2])
            elif key in ('case','hub','glass'):
                continue
            else:
                self.plate.alpha_composite(layer)
        self.front = Image.new('RGBA',clock.SIZE)
        for key in ('glass','hub','case'):
            self.front.alpha_composite(layers[key])
        self.shadow = Image.new('RGBA',self.photo.size)
        d = ImageDraw.Draw(self.shadow)
        for y in range(715,1080):
            a = round(230*min(1,(y-715)/216)**1.35)
            d.line((0,y,943,y),fill=(25,19,16,a))

    @lru_cache(maxsize=2)
    def draw(self,zoom,hour,minute,pendulum):
        assembled = self.plate.copy()
        for key,angle in [('pendulum',pendulum),('hour',hour),('minute',minute)]:
            part,xy = self.parts[key]
            if angle:
                part = part.rotate(-angle,Image.Resampling.BICUBIC)
            assembled.alpha_composite(part,xy)
        assembled.alpha_composite(self.front)
        # R3 master = four samples per R1 pixel, with original x offset 632.
        room = self.photo.copy()
        insert = assembled.resize((551,781),Image.Resampling.LANCZOS)
        room.paste(insert,(196,0),insert)
        cx,cy = 471,243
        box = (cx-cx/zoom,cy-cy/zoom,cx+(944-cx)/zoom,cy+(1080-cy)/zoom)
        room = room.resize(room.size,Image.Resampling.LANCZOS,box)
        room.paste(self.shadow,(0,0),self.shadow)
        return room


class Scene:
    def __init__(self):
        self.room = Room()
        self.sheet = page()

    def paint(self, f):
        im = Image.new('RGB',SIZE)
        im.paste(self.room.draw(f.factor,*f.state[1:]))
        im.paste(self.sheet,(0,0),self.sheet)
        d = ImageDraw.Draw(im)
        for role, value in lettering(f).items():
            draw_item(d, role, value)
        x = X0 + int((X1-X0)*f.progress)
        if f.index>=STOP:
            d.line((X0,560,x,560),fill=BLUE,width=6)
            d.polygon([(x-10,522),(x+10,522),(x,537)],fill=BLUE)
            d.ellipse((x-9,551,x+9,569),fill=BLUE)
        return im


def lettering(f, captions=False):
    """The only text layers. Endpoints belong to the scale, never a second live clock."""
    items = {
        'wall_label': '旧芝加哥时间' if f.index < SIGNAL else '中央标准时间',
        'wall': f.wall,
        'axis_label': '中央标准时间',
        'start': '11:50:28',
        'end': '12:00:00',
        'interval': '9分32秒',
    }
    if STOP <= f.index < SIGNAL + FPS:
        items['current'] = f.timeline
    if captions:
        items['caption'] = f.caption
    return items


def draw_item(d, role, value):
    if role == 'wall_label':
        color = '#afd3df' if value == '中央标准时间' else '#e8b5a4'
        text(d,470,882,value,39,color)
    elif role == 'wall':
        number(d,470,966,value,77,PAPER)
    elif role == 'axis_label':
        text(d,MIDDLE,204,value,50,BLUE,'simsun.ttc',stroke=1)
    elif role == 'current':
        number(d,MIDDLE,355,value,132,BLUE)
    elif role in ('start','end'):
        x,anchor = (X0,'lm') if role=='start' else (X1,'rm')
        text(d,x,627,value,42,BLUE,'cambria.ttc',anchor)
    elif role == 'interval':
        text(d,MIDDLE,719,value,49,INK,'simsun.ttc',stroke=1)
    elif role == 'caption':
        text(d,MIDDLE,878,value,38,INK)
    else:
        raise KeyError(role)


def subtitle(im, f):
    framed = im.copy()
    draw_item(ImageDraw.Draw(framed),'caption',lettering(f, True)['caption'])
    return framed
