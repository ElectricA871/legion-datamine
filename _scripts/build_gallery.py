# -*- coding: utf-8 -*-
"""Build bare-bones browsable gallery (no presentation) for extracted assets."""
import os, json, html

OUT = r"C:\Users\Iam\legion_extracted"
GAL = os.path.join(OUT, "gallery")
os.makedirs(GAL, exist_ok=True)

CATS = {
    "items":    ("Предметы (иконки вещей, 7 фракций)", "items"),
    "monsters": ("Монстры (face + sprite sheets + биом-fx)", "monsters"),
    "arena":    ("Арена 5×5 (stage + field, 5 локаций)", "arena"),
    "site-img": ("Лендинг: Закхуэль (гигант, маска, толпа)", None),
    "heroes":   ("Герои (риг-фреймы: body/pose/anchor, 7 фракций)", "heroes"),
    "world":    ("Карта мира m1 (тайлы 5 зумов + base)", "world"),
    "districts":("Карты 159 округов (тайлы)", "districts"),
    "towns":    ("Города Рябинень и Перепутье (тайлы)", "towns"),
    "mine":     ("Шахта (стены/полы 12 слоёв + руды)", "mine"),
    "tavern":   ("Таверна Рябинень (интерьер, NPC, marks)", "tavern"),
}

def list_files(sub, prefix):
    root = os.path.join(OUT, sub)
    out = []
    for dirpath, _, files in os.walk(root):
        for f in files:
            if f.endswith(".webp") or f.endswith(".png") or f.endswith(".jpg"):
                rel = os.path.relpath(os.path.join(dirpath, f), OUT).replace("\\", "/")
                out.append(prefix + rel)
    return sorted(out)

# ---------- manifest ----------
man_path = os.path.join(OUT, "manifest_assets.txt")
with open(man_path, "w", encoding="utf-8") as mf:
    for name, (desc, sub) in CATS.items():
        if sub:
            files = list_files("assets/" + sub, "assets/" + sub + "/")
        else:
            files = ["site-img/" + f for f in sorted(os.listdir(os.path.join(OUT, "site-img"))) if not f.startswith(".")]
        mf.write(f"\n== {name}: {desc} ({len(files)}) ==\n")
        for f in files:
            p = os.path.join(OUT, f.replace("/", os.sep))
            sz = os.path.getsize(p) if os.path.exists(p) else 0
            mf.write(f"{f}\t{sz}\n")
print("manifest:", man_path)

CSS = """
body{background:#111;color:#ddd;font:14px Verdana,sans-serif;margin:0;padding:16px}
h1{font-size:20px}h2{font-size:16px;color:#caa55c}
a{color:#8fc;text-decoration:none}a:hover{text-decoration:underline}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px}
.card{background:#1b1b1b;border:1px solid #333;border-radius:6px;padding:6px;text-align:center;cursor:pointer}
.card img{max-width:100%;height:90px;object-fit:contain;background:#000;border-radius:4px}
.card div{font-size:10px;word-break:break-all;color:#999;margin-top:4px}
#overlay{position:fixed;inset:0;background:rgba(0,0,0,.92);display:none;z-index:9;overflow:auto;text-align:center}
#overlay img{max-width:96%;margin:8px auto}
#overlay .fn{color:#aaa;font-size:12px;padding:4px}
.bar{position:sticky;top:0;background:#111;padding:8px 0;border-bottom:1px solid #333;z-index:5}
button{background:#2a2a2a;color:#ddd;border:1px solid #555;border-radius:4px;padding:6px 14px;cursor:pointer;margin-right:6px}
.nav{columns:2;font-size:13px}
"""

JS_CAT = """
const FILES = __DATA__;
const PAGE = 300;
let shown = 0;
function name(p){return p.split('/').pop()}
function render(){
  const g = document.getElementById('grid');
  const slice = FILES.slice(shown, shown+PAGE); shown += slice.length;
  for(const p of slice){
    const d = document.createElement('div'); d.className='card';
    d.innerHTML = `<img loading="lazy" src="${p}"><div>${name(p)}</div>`;
    d.onclick = ()=>{document.getElementById('ov').style.display='block';
      document.getElementById('ovi').src=p;document.getElementById('ovf').textContent=p;};
    g.appendChild(d);
  }
  document.getElementById('cnt').textContent = `показано ${shown} из ${FILES.length}`;
  document.getElementById('more').style.display = shown<FILES.length?'inline-block':'none';
}
document.getElementById('more').onclick=render;
document.getElementById('ov').onclick=e=>{if(e.target.id!=='ovi')document.getElementById('ov').style.display='none'};
render();
"""

for name_key, (desc, sub) in CATS.items():
    if sub:
        files = list_files("assets/" + sub, "../assets/" + sub + "/")
    else:
        files = ["../site-img/" + f for f in sorted(os.listdir(os.path.join(OUT, "site-img"))) if not f.startswith(".")]
    page = f"""<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>{html.escape(desc)}</title><style>{CSS}</style></head><body>
<div class="bar"><a href="index.html">← все категории</a> &nbsp; <b>{html.escape(desc)}</b> &nbsp; <span id="cnt"></span> &nbsp; <button id="more">ещё…</button></div>
<div id="grid" class="grid"></div>
<div id="overlay"><div class="fn" id="ovf"></div><img id="ovi"></div>
<script>const DATA={json.dumps(files)};</script>
<script>{JS_CAT.replace('__DATA__','DATA')}</script>
</body></html>"""
    fn = name_key if sub else "site-img"
    with open(os.path.join(GAL, fn + ".html"), "w", encoding="utf-8") as f:
        f.write(page)
    print("gallery page:", fn + ".html", len(files), "files")

# ---------- index ----------
cards = []
for k, (desc, sub) in CATS.items():
    fn = k if sub else "site-img"
    if sub:
        n = sum(1 for _ in open(os.path.join(OUT, "manifest_assets.txt"), encoding="utf-8")) if False else None
    cards.append(f'<div class="card" style="padding:14px"><a href="{fn}.html"><b>{html.escape(desc)}</b></a><br><span style="font-size:11px;color:#888">{fn}.html</span></div>')
idx = f"""<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>Поход Легиона — извлечённые ассеты</title><style>{CSS}</style></head><body>
<h1>Извлечённые визуальные ассеты — legiongame.gg (ветка next-2026.12.24)</h1>
<p>110 344 файла, 671 МБ. Источник: assets.legiongame.gg + legiongame.gg/_legion/img. Структура зеркалирует CDN.</p>
<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">{''.join(cards)}</div>
<h2>Ещё</h2>
<div class="nav">
<a href="../PROJECT_INFO.md">PROJECT_INFO.md</a> — все данные проекта (текстом)<br>
<a href="../manifest_assets.txt">manifest_assets.txt</a> — полный список файлов с размерами<br>
<a href="../data/">data/</a> — JSON дата-файлы (мир, округа, предметы, монстры, города…)<br>
<a href="../text/">text/</a> — извлечённые строки из кода (классы, бейджи, «скоро»-маркеры…)<br>
<a href="../code/">code/</a> — весь клиент (site.js + 30 чанков + css)<br>
<a href="../pages/">pages/</a> — снапшоты публичных страниц (/game, terms)<br>
</div>
</body></html>"""
with open(os.path.join(GAL, "index.html"), "w", encoding="utf-8") as f:
    f.write(idx)
print("index.html done")