# -*- coding: utf-8 -*-
"""Extract UI kit from client code: CSS blocks per chunk + inline SVG icons + inventory."""
import os, re, json

BASE = r"C:\Users\Iam\AppData\Local\Temp\opencode\legion"
OUT = r"C:\Users\Iam\legion_extracted"
UI = os.path.join(OUT, "ui")
os.makedirs(os.path.join(UI, "css"), exist_ok=True)

files = [os.path.join(BASE, "site.js")] + [os.path.join(BASE, "chunks", f) for f in sorted(os.listdir(os.path.join(BASE, "chunks")))]

css_re = re.compile(r'`([^`]{40,20000})`')
css_hint = re.compile(r'[.#][a-zA-Z][\w-]*\s*\{[^}]*:')
svg_re = re.compile(r'viewBox="([^"]{3,40})"\s*(?:aria-hidden="true")?\s*>\s*(?:<path[^>]*d="([^"]{10,4000})"[^>]*/?>)?', re.S)
path_re = re.compile(r'<path[^>]*d="([^"]{10,4000})"[^>]*/?>', re.S)

icons = []
css_total = 0
for fp in files:
    txt = open(fp, encoding="utf-8", errors="replace").read()
    name = os.path.basename(fp).replace(".js", "")
    # CSS blocks (Lit static styles templates)
    blocks = [m.group(1) for m in css_re.finditer(txt) if css_hint.search(m.group(1))]
    if blocks:
        # unescape common escapes
        cleaned = []
        for b in blocks:
            b = b.replace("\\n", "\n").replace("\\`", "`").replace("\\${", "${")
            cleaned.append(b)
        out = os.path.join(UI, "css", name + ".css")
        with open(out, "w", encoding="utf-8") as f:
            f.write("\n/* ---- block ---- */\n".join(cleaned))
        css_total += sum(len(b) for b in cleaned)
        print(name, "css blocks:", len(blocks), "chars:", sum(len(b) for b in cleaned))
    # inline svg icons with context
    for m in svg_re.finditer(txt):
        vb, d = m.group(1), m.group(2)
        if not d:
            continue
        ctx = txt[max(0, m.start() - 120):m.start()].replace("\n", " ")[-120:]
        icons.append({"chunk": name, "viewBox": vb, "d": d, "ctx": ctx})
print("icons found:", len(icons))
json.dump(icons, open(os.path.join(UI, "icons.json"), "w", encoding="utf-8"), ensure_ascii=False)

# icons.html preview
cards = []
for i, ic in enumerate(icons):
    cards.append(f'<div class="ic" title="{ic["chunk"]} {ic["viewBox"]}"><svg viewBox="{ic["viewBox"]}"><path d="{ic["d"]}"/></svg><span>{i}</span></div>')
html = f"""<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>UI: inline SVG иконки из кода</title>
<style>body{{background:#141414;color:#ddd;font:12px Verdana,sans-serif;padding:14px}}
.grid{{display:grid;grid-template-columns:repeat(auto-fill,minmax(90px,1fr));gap:8px}}
.ic{{background:#1e1e1e;border:1px solid #333;border-radius:6px;padding:8px;text-align:center}}
.ic svg{{width:48px;height:48px;fill:#caa55c}}
.ic span{{display:block;color:#666;margin-top:4px}}</style></head><body>
<h2>Inline SVG-иконки клиента (lg-landing, кнопки, статусы) — {len(icons)} шт.</h2>
<div class="grid">{''.join(cards)}</div></body></html>"""
with open(os.path.join(UI, "icons.html"), "w", encoding="utf-8") as f:
    f.write(html)
print("css total chars:", css_total)
print("ui dir:", UI)