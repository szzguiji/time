"""Render the two silent H.264 review variants at the same timestamps."""
from contextlib import ExitStack
from fractions import Fraction
import os
import av
from scene import FPS, COUNT, SIZE, ROOT, Scene, sample, subtitle

OUTPUT = ROOT/"output"
NAMES = ("T1.1-graphics", "T1.1-subtitles")


def render():
    OUTPUT.mkdir(exist_ok=True)
    scene = Scene()
    with ExitStack() as stack:
        outputs = []
        for name in NAMES:
            path = OUTPUT/(name+".tmp.mp4")
            dst = stack.enter_context(av.open(str(path),"w",options={"movflags":"+faststart"}))
            track = dst.add_stream("libx264",rate=FPS)
            track.width,track.height = SIZE
            track.pix_fmt = "yuv420p"
            track.options = {"crf":"14","preset":"fast","g":"24","threads":"4"}
            outputs.append((dst,track))
        for i in range(COUNT):
            state = sample(i)
            base = scene.paint(state)
            for (dst,track),image in zip(outputs,(base,subtitle(base,state))):
                frame = av.VideoFrame.from_image(image)
                frame.pts = i
                frame.time_base = Fraction(1,FPS)
                for packet in track.encode(frame):
                    dst.mux(packet)
            if i%24==0:
                print("Frame",i,flush=True)
        for dst,track in outputs:
            for packet in track.encode():
                dst.mux(packet)
    for name in NAMES:
        os.replace(OUTPUT/(name+".tmp.mp4"),OUTPUT/(name+".mp4"))


if __name__=="__main__":
    render()
