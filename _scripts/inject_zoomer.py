# -*- coding: utf-8 -*-
"""Inject zoomer.js into all generated pages."""
import os, io

OUT = r"C:\Users\Iam\legion_extracted"
TAG_G = '<script src="zoomer.js"></script>'
TAG_U = '<script src="../gallery/zoomer.js"></script>'

pages = []
gal = os.path.join(OUT, "gallery")
for f in sorted(os.listdir(gal)):
    if f.endswith(".html"):
        pages.append((os.path.join(gal, f), TAG_G))
pages.append((os.path.join(OUT, "ui", "icons.html"), TAG_U))

for p, tag in pages:
    s = io.open(p, encoding="utf-8").read()
    if "zoomer.js" in s:
        print("skip (already):", os.path.basename(p))
        continue
    if "</body>" in s:
        s = s.replace("</body>", tag + "\n</body>")
    else:
        s = s + "\n" + tag
    io.open(p, "w", encoding="utf-8").write(s)
    print("injected:", os.path.relpath(p, OUT))