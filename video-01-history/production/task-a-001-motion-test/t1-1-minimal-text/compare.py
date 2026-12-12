"""Optional direct comparison against the two original decoded T1 films."""
from contextlib import ExitStack
import csv
from pathlib import Path
import sys

import av
from PIL import ImageChops, ImageStat

from render import OUTPUT, NAMES


def mae(a,b,box):
    return ImageStat.Stat(ImageChops.difference(a.crop(box),b.crop(box))).mean[0]


def compare(original):
    with ExitStack() as stack:
        sources = [original/'T1-graphics.mp4', original/'T1-subtitles.mp4']
        files = sources + [OUTPUT/(name+'.mp4') for name in NAMES]
        streams = [stack.enter_context(av.open(str(p))).decode(video=0) for p in files]
        rows = []
        for i in range(240):
            old_a,old_b,a,b = [next(s).to_image().convert('L') for s in streams]
            room = (0,0,912,840)
            axis = (1020,510,1830,596)
            stats = [mae(old_a,a,room),mae(old_b,b,room),mae(old_a,a,axis),mae(old_b,b,axis),
                     mae(a,b,(0,0,1920,826)),mae(a,b,(0,930,1920,1080)),mae(a,b,(0,826,960,930))]
            if max(stats)>3:
                raise ValueError((i,stats))
            rows.append([i]+[round(n,4) for n in stats])
        if any(next(s,None) is not None for s in streams):
            raise ValueError('extra frames')
    with (OUTPUT/'compare.csv').open('w',newline='') as out:
        writer = csv.writer(out)
        writer.writerow(['frame','graphics_room','subtitles_room','graphics_axis','subtitles_axis',
                         'pair_top','pair_bottom','pair_left'])
        writer.writerows(rows)
    print('Peak regional MAE:', [max(c) for c in list(zip(*rows))[1:]])


if __name__=='__main__':
    compare(Path(sys.argv[1]))
