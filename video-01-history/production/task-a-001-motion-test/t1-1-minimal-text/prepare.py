from pathlib import Path
import shutil, zipfile, hashlib, sys

def prepare(dest):
    src = Path(__file__).resolve().parent
    z = src.parent / 'T1-project.zip'
    if hashlib.sha256(z.read_bytes()).hexdigest() != '9f96290e53aeead41c8fa576cb335910b3c73d62b7defc48f1806a4d89f631c8':
        raise ValueError('Expected the original T1 archive. Check Git LFS.')
    dest.mkdir(parents=True, exist_ok=False)
    with zipfile.ZipFile(z) as bundle:
        for item in bundle.namelist():
            if item.startswith(('rig/', 'reference/')) or item in ('office.png','paper.png','requirements.txt'):
                bundle.extract(item, dest)
    for name in ('scene.py', 'render.py', 'verify_motion.py', 'compare.py', 'README.md'):
        shutil.copy2(src / name, dest / name)


if __name__ == '__main__':
    prepare(Path(sys.argv[1]).resolve())
