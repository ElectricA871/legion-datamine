# -*- coding: utf-8 -*-
"""Scan all downloaded legiongame.gg data for unique asset URLs; build manifest."""
import json, os, re, sys

BASE = r"C:\Users\Iam\AppData\Local\Temp\opencode\legion"
ASSETS = "https://assets.legiongame.gg/"
SITE = "https://legiongame.gg/"

# 1) collect all json files: maps catalog + 159 districts
json_files = []
maps_dir = os.path.join(BASE, "maps", "maps")
for root, _, files in os.walk(maps_dir):
    for f in files:
        if f.endswith(".json"):
            json_files.append(os.path.join(root, f))
dist_dir = os.path.join(BASE, "districts")
for f in os.listdir(dist_dir):
    if f.endswith(".json"):
        json_files.append(os.path.join(dist_dir, f))
json_files.append(os.path.join(BASE, "district_index.json"))

# categories by path pattern
def categorize(path):
    if path.startswith("item/"): return "items"
    if path.startswith("monster/"): return "monsters"
    if path.startswith("hero/"): return "heroes"
    if path.startswith("arena/"): return "arena"
    if path.startswith("town/"): return "towns"
    if path.startswith("tavern/"): return "tavern"
    if path.startswith("mine/"): return "mine"
    if path.startswith("world/"): return "world"
    if path.startswith("district/"): return "districts"
    if path.startswith("maps/"): return "maps"
    return "other"

asset_re = re.compile(r'"([a-z0-9_]+/[0-9a-f]{2}/[0-9a-f]{2}/[0-9a-f]{16}\.webp)"')
cats = {}
src_of = {}
for jf in json_files:
    try:
        with open(jf, encoding="utf-8-sig", errors="replace") as f:
            txt = f.read()
    except Exception as e:
        print("skip", jf, e); continue
    for m in asset_re.finditer(txt):
        p = m.group(1)
        c = categorize(p)
        cats.setdefault(c, set()).add(p)
        src_of.setdefault(p, set()).add(os.path.basename(jf))

total = 0
for c in sorted(cats):
    print(f"{c:10s}: {len(cats[c]):7d} unique")
    total += len(cats[c])
print("TOTAL unique assets from JSON:", total)

# 2) site images referenced in chunks/css (/_legion/img/...)
site_imgs = set()
img_re = re.compile(r'(_legion/img/[A-Za-z0-9_\-\.]+\.(?:webp|png|jpg|svg))')
for root, _, files in os.walk(os.path.join(BASE, "chunks")):
    for f in files:
        p = os.path.join(root, f)
        try:
            txt = open(p, encoding="utf-8", errors="replace").read()
        except Exception:
            continue
        for m in img_re.finditer(txt):
            site_imgs.add(m.group(1))
print("site _legion/img refs:", len(site_imgs))
for s in sorted(site_imgs)[:40]:
    print("  ", s)

# 3) download css files and scan for url(...)
os.makedirs(os.path.join(BASE, "css"), exist_ok=True)
css_list = ["site-2a08045c.css", "game-bfc757dc.css", "terms-bfc757dc.css"]
import urllib.request
for c in css_list:
    dst = os.path.join(BASE, "css", c)
    if not os.path.exists(dst):
        try:
            req = urllib.request.Request(SITE + "/_legion/css/" + c, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=30) as r, open(dst, "wb") as o:
                o.write(r.read())
            print("css ok:", c, os.path.getsize(dst))
        except Exception as e:
            print("css FAIL:", c, e)
css_imgs = set()
url_re = re.compile(r'url\(["\']?([^"\')]+)["\']?\)')
for f in os.listdir(os.path.join(BASE, "css")):
    txt = open(os.path.join(BASE, "css", f), encoding="utf-8", errors="replace").read()
    for m in url_re.finditer(txt):
        u = m.group(1)
        if not u.startswith("data:"):
            css_imgs.add(u)
print("css url() refs:", len(css_imgs))
for u in sorted(css_imgs)[:60]:
    print("  ", u)

# save manifest
man = {c: sorted(v) for c, v in cats.items()}
with open(os.path.join(BASE, "asset_manifest.json"), "w", encoding="utf-8") as f:
    json.dump({"json_assets": man, "site_imgs": sorted(site_imgs), "css_urls": sorted(css_imgs)}, f, ensure_ascii=False, indent=1)
print("manifest saved")