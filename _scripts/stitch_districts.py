# -*- coding: utf-8 -*-
"""Stitch district ground tiles at given scale; measure size for one district."""
import os, json, sys
from PIL import Image

OUT = r'C:\Users\Iam\legion_extracted'
S = float(sys.argv[1]) if len(sys.argv) > 1 else 0.5
Q = int(sys.argv[2]) if len(sys.argv) > 2 else 75
ONLY = sys.argv[3] if len(sys.argv) > 3 else None

di = json.load(open(os.path.join(OUT, 'data', 'district_index.json'), encoding='utf-8-sig'))
dst_dir = os.path.join(OUT, 'assets_stitched_d')
os.makedirs(dst_dir, exist_ok=True)

ids = [ONLY] if ONLY else list(di['files'].keys())
tot = 0
for did in ids:
    dj = json.load(open(os.path.join(OUT, 'data', 'districts', did + '.json'), encoding='utf-8-sig'))
    g = (dj.get('ground') or {}).get('1')
    if not g:
        print('no ground', did); continue
    cols, rows = g['cols'], g['rows']
    files = g['files']
    TILE = dj.get('tile', 512)
    PAD = dj.get('pad', 1)
    W = int(cols * TILE * S) + 1
    H = int(rows * TILE * S) + 1
    canvas = Image.new('RGB', (W, H), (60, 80, 60))
    cache = {}
    for idx, rel in enumerate(files):
        cx = idx % cols
        cy = idx // cols
        if rel not in cache:
            fp = os.path.join(OUT, 'assets', 'districts', rel)
            if not os.path.exists(fp):
                cache[rel] = None
            else:
                cache[rel] = Image.open(fp).convert('RGB')
        im = cache[rel]
        if im is None:
            continue
        tw = int(TILE * S) + 1
        if im.size != (tw, tw):
            im = im.resize((tw, tw), Image.LANCZOS)
        x = int((cx * TILE - (PAD if cx > 0 else 0)) * S)
        y = int((cy * TILE - (PAD if cy > 0 else 0)) * S)
        canvas.paste(im, (x, y))
    outp = os.path.join(dst_dir, did + '.jpg')
    canvas.save(outp, quality=Q)
    sz = os.path.getsize(outp)
    tot += sz
    print(did, f'{W}x{H}', f'{sz/1e6:.2f} MB')
print('TOTAL MB for', len(ids), 'districts:', round(tot / 1e6, 1))