# -*- coding: utf-8 -*-
from PIL import Image
import json, os
OUT = r'C:\Users\Iam\legion_extracted'
w = json.load(open(os.path.join(OUT, 'data', 'maps', 'a5', '3f', 'world-m1-a53f57eb27922d3f.json'), encoding='utf-8-sig'))
im = Image.open(os.path.join(OUT, 'terrain_stitched.jpg')).convert('RGB')
S = 0.5
view = w['view']

def sample(wx, wy):
    x = int((wx - view[0]) * S)
    y = int((wy - view[1]) * S)
    x = max(0, min(im.width - 1, x))
    y = max(0, min(im.height - 1, y))
    return im.getpixel((x, y))

print('--- regions centroids ---')
for r in w['regions']:
    print(r['id'].ljust(9), sample(*r['c']))
print('--- landmarks ---')
for d in w['districts']:
    s = d.get('spot')
    if s and s['k'] in ('volcano', 'pyramids', 'worldtree', 'abyss', 'blacktower', 'bones', 'skull'):
        print(s['k'].ljust(10), sample(*s['at']))