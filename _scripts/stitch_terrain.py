# -*- coding: utf-8 -*-
"""Stitch world terrain tiles (5 LOD levels) into one texture image."""
import os, json
from PIL import Image

OUT = r"C:\Users\Iam\legion_extracted"
world = json.load(open(os.path.join(OUT, "data", "maps", "a5", "3f", "world-m1-a53f57eb27922d3f.json"), encoding="utf-8-sig"))
tiles = world["tiles"]
view = world["view"]  # [x,y,w,h]
TILE = world["tile"]  # 512
PAD = world.get("pad", 1)
SEA = world.get("sea", "#3884ad")

# sample sizes per zoom
for z in tiles:
    keys = list(tiles[z].keys())[:3]
    sizes = set()
    for k in keys:
        p = tiles[z][k]
        if isinstance(p, str):
            fp = os.path.join(OUT, "assets", "world", p)
            if os.path.exists(fp):
                sizes.add(Image.open(fp).size)
    print("zoom", z, "keys sample", keys, "sizes", sizes, "count", len(tiles[z]))

S = 0.5  # output scale
W = int(view[2] * S); H = int(view[3] * S)
canvas = Image.new("RGBA", (W, H), SEA)

def hex2rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

# painter order: coarse -> fine
for z in sorted(tiles.keys(), key=float):
    zf = float(z)
    cell = TILE / zf          # world units covered by one tile image
    n = 0
    for key, p in tiles[z].items():
        if not isinstance(p, str):
            continue
        fp = os.path.join(OUT, "assets", "world", p)
        if not os.path.exists(fp):
            continue
        cx, cy = key.split("_")
        cx = int(cx); cy = int(cy)
        wx = view[0] + cx * cell - (PAD if cx > 0 else 0)
        wy = view[1] + cy * cell - (PAD if cy > 0 else 0)
        dx = (wx - view[0]) * S
        dy = (wy - view[1]) * S
        dw = int(cell * S) + 1
        dh = int(cell * S) + 1
        im = Image.open(fp).convert("RGBA")
        if im.size != (dw, dh):
            im = im.resize((dw, dh), Image.NEAREST)
        canvas.alpha_composite(im, (int(dx), int(dy)))
        n += 1
    print("zoom", z, "pasted", n)

outp = os.path.join(OUT, "terrain_stitched.jpg")
canvas.convert("RGB").save(outp, quality=88)
print("saved", outp, os.path.getsize(outp) // 1024, "KB", canvas.size)
# preview
canvas.resize((W // 3, H // 3), Image.LANCZOS).convert("RGB").save(os.path.join(OUT, "terrain_preview.jpg"), quality=85)
print("preview saved")