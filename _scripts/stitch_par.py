# -*- coding: utf-8 -*-
"""Parallel stitch of district ground tiles (0.5 scale, q75), skips existing."""
import os, json
from PIL import Image
from concurrent.futures import ProcessPoolExecutor

OUT = r'C:\Users\Iam\legion_extracted'
S = 0.5
Q = 75
FORCE = ('force' in os.sys.argv)
dst = os.path.join(OUT, 'assets_stitched_d')
os.makedirs(dst, exist_ok=True)

def stitch(did):
    outp = os.path.join(dst, did + '.jpg')
    if os.path.exists(outp) and os.path.getsize(outp) > 1000 and not FORCE:
        return (did, 'skip')
    dj = json.load(open(os.path.join(OUT, 'data', 'districts', did + '.json'), encoding='utf-8-sig'))
    g = (dj.get('ground') or {}).get('1')
    if not g:
        return (did, 'noground')
    cols, rows, files = g['cols'], g['rows'], g['files']
    TILE = dj.get('tile', 512)
    PAD = dj.get('pad', 1)
    W = int(cols * TILE * S) + 1
    H = int(rows * TILE * S) + 1
    canvas = Image.new('RGB', (W, H), (60, 80, 60))
    tw = int(TILE * S) + 1
    cache = {}
    for idx, rel in enumerate(files):
        cx = idx % cols
        cy = idx // cols
        if rel not in cache:
            fp = os.path.join(OUT, 'assets', 'districts', rel)
            cache[rel] = Image.open(fp).convert('RGB') if os.path.exists(fp) else None
        im = cache[rel]
        if im is None:
            continue
        if im.size != (tw, tw):
            im = im.resize((tw, tw), Image.LANCZOS)
        x = int((cx * TILE - (PAD if cx > 0 else 0)) * S)
        y = int((cy * TILE - (PAD if cy > 0 else 0)) * S)
        canvas.paste(im, (x, y))
    # ---- props layer (trees, rocks, buildings) via frames atlas ----
    frames = dj.get('frames') or {}
    sheets = dj.get('sheets') or []
    sheet_cache = {}
    for i, rel in enumerate(sheets):
        fp = os.path.join(OUT, 'assets', 'districts', rel)
        sheet_cache[i] = Image.open(fp).convert('RGBA') if os.path.exists(fp) else None
    props = dj.get('props') or []
    for item in props:
        if not isinstance(item, list) or len(item) < 3:
            continue
        key, px, py = item[0], item[1], item[2]
        fr = frames.get(key)
        if not fr:
            continue
        si, fx, fy, fw, fh, ax, ay = fr
        sh = sheet_cache.get(si)
        if sh is None:
            continue
        crop = sh.crop((int(fx), int(fy), int(fx) + int(fw), int(fy) + int(fh)))
        cw = max(1, int(fw * S))
        ch = max(1, int(fh * S))
        crop = crop.resize((cw, ch), Image.LANCZOS)
        x = int(px * S - ax * S)
        y = int(py * S - ay * S)
        canvas.paste(crop, (x, y), crop)
    # ---- labels (towns & signs) ----
    try:
        from PIL import ImageDraw, ImageFont
        font = ImageFont.truetype('arial.ttf', max(10, int(26 * S / 0.5)))
        d = ImageDraw.Draw(canvas)
        for lb in (dj.get('labels') or []):
            tx = int(lb['x'] * S)
            ty = int(lb['y'] * S)
            txt = lb.get('text', '')
            if not txt:
                continue
            d.text((tx + 8, ty + 8), txt, fill=(255, 255, 255), font=font, stroke_width=3, stroke_fill=(40, 30, 20))
    except Exception as e:
        pass
    canvas.save(outp, quality=Q)
    return (did, f'{W}x{H} {os.path.getsize(outp)//1024}KB props={len(props)}')

if __name__ == '__main__':
    di = json.load(open(os.path.join(OUT, 'data', 'district_index.json'), encoding='utf-8-sig'))
    ids = list(di['files'].keys())
    with ProcessPoolExecutor(max_workers=16) as ex:
        for did, res in ex.map(stitch, ids):
            pass
    n = len([f for f in os.listdir(dst) if f.endswith('.jpg')])
    print('stitched total:', n)