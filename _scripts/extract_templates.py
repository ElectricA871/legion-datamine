# -*- coding: utf-8 -*-
"""Extract Lit render-template HTML fragments from chunks (UI markup as written in code)."""
import os, re, json, html

BASE = r"C:\Users\Iam\AppData\Local\Temp\opencode\legion"
OUT = r"C:\Users\Iam\legion_extracted\ui\templates"
os.makedirs(OUT, exist_ok=True)

files = [os.path.join(BASE, "site.js")] + [os.path.join(BASE, "chunks", f) for f in sorted(os.listdir(os.path.join(BASE, "chunks")))]
tpl_re = re.compile(r'`((?:[^`\\]|\\.)*)`', re.S)
tag_re = re.compile(r'<(div|section|button|span|input|label|h1|h2|h3|p|ol|ul|li|table|tr|td|th|a|img|svg|canvas|figure|main|header|footer|nav|dl|dt|dd|form|select|option|textarea)\b')

total = 0
for fp in files:
    txt = open(fp, encoding="utf-8", errors="replace").read()
    name = os.path.basename(fp).replace(".js", "")
    frags = []
    for m in tpl_re.finditer(txt):
        body = m.group(1)
        if body.count("<div") + body.count("<section") + body.count("<button") < 2:
            continue
        if not tag_re.search(body):
            continue
        body = body.replace("\\n", "\n").replace("\\`", "`").replace("\\" + "$", "$")
        # cut lit interpolations to placeholders to keep it readable
        body = re.sub(r'\$\{[^}]{0,120}\}', '…', body)
        frags.append(body.strip())
    if frags:
        with open(os.path.join(OUT, name + ".html"), "w", encoding="utf-8") as f:
            f.write("\n\n<!-- ===== fragment ===== -->\n\n".join(frags))
        total += len(frags)
        print(name, len(frags), "fragments")
print("total fragments:", total)