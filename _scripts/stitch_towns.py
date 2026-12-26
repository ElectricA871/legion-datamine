# -*- coding: utf-8 -*-
"""Stitch town & tavern maps: ground(level L*) + props/items at finest level, y-sorted."""
import os, json
from PIL import Image, ImageDraw, ImageFont

OUT = r'C:\Users\Iam\legion_extracted'
DST = os.path.join(OUT, 'assets_stitched_t')
os.makedirs(DST, exist_ok=True)
S = 1.0
Q = 80

def find(name):
    for root, _, files in os.walk(os.path.join(OUT, 'data', 'maps')):
        for f in files:
            if f.startswith(name):
                return os.path.join(root, f)
    return None

def load(name):
    return json.load(open(find(name), encoding='utf-8-sig'))

def stitch_map(j, L, tag):
    tile = j.get('tile', 512)
    pad = j.get('pad', 1)
    W = int(j['w'] * S) + 2
    H = int(j['h'] * S) + 2
    canvas = Image.new('RGB', (W, H), (70, 90, 110))
    # ground (back for tavern)
    gkey = 'ground' if 'ground' in j else 'back'
    g = (j.get(gkey) or {}).get(str(L))
    if g:
        cols, rows, files = g['cols'], g['rows'], g['files']
        sp = tile / L  # world spacing
        imgs = {}
        for idx, rel in enumerate(files):
            fp = os.path.join(OUT, 'assets', 'towns' if 'ground' in j else 'tavern', rel)
            if rel not in imgs:
                imgs[rel] = Image.open(fp).convert('RGB') if os.path.exists(fp) else None
            im = imgs[rel]
            if im is None:
                continue
            c = idx % cols
            r = idx // cols
            wx = (c * tile - (pad if c > 0 else 0)) / L * S
            wy = (r * tile - (pad if r > 0 else 0)) / L * S
            tw = int(sp * S) + 1
            if im.size != (tw, tw):
                im = im.resize((tw, tw), Image.LANCZOS)
            canvas.paste(im, (int(wx), int(wy)))
    # sheets per level
    sheets = {}
    for i, rel in enumerate((j.get('sheets') or {}).get(str(L), [])):
        fp = os.path.join(OUT, 'assets', 'towns' if 'ground' in j else 'tavern', rel)
        sheets[i] = Image.open(fp).convert('RGBA') if os.path.exists(fp) else None
    # props / items
    plist = j.get('props') or []
    ilist = j.get('items') or []
    allp = [('p', p) for p in plist] + [('i', p) for p in ilist]
    def yof(t):
        p = t[1]
        return p.get('y', p.get('box', [0, 0])[1])
    allp.sort(key=yof)
    ffont = None
    for kind, p in allp:
        f = (p.get('f') or {}).get(str(L))
        if not f:
            continue
        si, fx, fy, fw, fh = f[0], f[1], f[2], f[3], f[4]
        sh = sheets.get(si)
        if sh is None:
            continue
        crop = sh.crop((int(fx), int(fy), int(fx) + int(fw), int(fy) + int(fh)))
        world_w = fw / L
        world_h = fh / L
        dw = max(1, int(world_w * S))
        dh = max(1, int(world_h * S))
        crop = crop.resize((dw, dh), Image.LANCZOS)
        box = p.get('box')
        if box:
            wx, wy = box[0] * S, box[1] * S
        else:
            wx, wy = p.get('x', 0) * S, p.get('y', 0) * S
        canvas.paste(crop, (int(wx), int(wy)), crop)
    # labels for towns
    t = j.get('town') or {}
    if t.get('name'):
        try:
            font = ImageFont.truetype('arial.ttf', 22)
            d = ImageDraw.Draw(canvas)
            d.text((int(W / 2) - 60, 8), t['name'], fill=(255, 255, 255), font=font, stroke_width=3, stroke_fill=(30, 20, 10))
        except Exception:
            pass
    outp = os.path.join(DST, tag + '.jpg')
    canvas.save(outp, quality=Q)
    return outp, W, H, len(plist), len(ilist)

for name, L, tag in [('town-edge', 2, 'edge'), ('town-camp', 2, 'camp'), ('tavern-ryabinen', 4, 'tavern')]:
    j = load(name)
    outp, W, H, np_, ni = stitch_map(j, L, tag)
    print(tag, f'{W}x{H}', f'props={np_} items={ni}', outp)
    im = Image.open(outp)
    im.resize((max(1, im.width // 3), max(1, im.height // 3)), Image.LANCZOS).save(os.path.join(OUT, f'{tag}_preview.jpg'), quality=85)
print('done')