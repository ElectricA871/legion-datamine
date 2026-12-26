# -*- coding: utf-8 -*-
"""Gallery v2: fixed relative paths, bigger thumbs, wheel-zoom overlay."""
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

def list_files(subdir, prefix):
    root = os.path.join(OUT, subdir)
    out = []
    for dirpath, _, files in os.walk(root):
        for f in files:
            if f.lower().endswith((".webp", ".png", ".jpg")):
                rel = os.path.relpath(os.path.join(dirpath, f), OUT).replace("\\", "/")
                out.append(prefix + rel)
    return sorted(out)

CSS = """
body{background:#141414;color:#ddd;font:14px Verdana,sans-serif;margin:0;padding:14px}
h1{font-size:20px}
a{color:#8fc;text-decoration:none}a:hover{text-decoration:underline}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}
.card{background:#1e1e1e;border:1px solid #3a3a3a;border-radius:8px;padding:8px;text-align:center;cursor:zoom-in}
.card img{width:100%;height:160px;object-fit:contain;background:#000;border-radius:4px;image-rendering:pixelated}
.card div{font-size:11px;word-break:break-all;color:#9a9;margin-top:6px}
#overlay{position:fixed;inset:0;background:rgba(0,0,0,.95);display:none;z-index:9;overflow:auto;cursor:zoom-out}
#wrap{min-width:100%;min-height:100%;display:flex;align-items:center;justify-content:center}
#ovi{max-width:none;image-rendering:pixelated}
#ovf{position:fixed;top:6px;left:10px;color:#aaa;font-size:13px;background:rgba(0,0,0,.7);padding:4px 10px;border-radius:6px;z-index:10}
#ovz{position:fixed;top:6px;right:10px;color:#fc6;font-size:13px;background:rgba(0,0,0,.7);padding:4px 10px;border-radius:6px;z-index:10}
.bar{position:sticky;top:0;background:#141414;padding:10px 0;border-bottom:1px solid #333;z-index:5;margin-bottom:12px}
button{background:#2c2c2c;color:#ddd;border:1px solid #555;border-radius:6px;padding:8px 18px;cursor:pointer;margin-right:8px;font-size:14px}
.hint{color:#888;font-size:12px}
.nav{columns:2;font-size:14px;line-height:1.9}
"""

JS = """
const FILES = DATA;
const PAGE = 240;
let shown = 0;
let scale = 1;
function name(p){return p.split('/').pop()}
function render(){
  const g = document.getElementById('grid');
  const frag = document.createDocumentFragment();
  const slice = FILES.slice(shown, shown+PAGE); shown += slice.length;
  for(const p of slice){
    const d = document.createElement('div'); d.className='card';
    d.innerHTML = '<img loading="lazy" src="'+p+'"><div>'+name(p)+'</div>';
    d.onclick = ()=>openImg(p);
    frag.appendChild(d);
  }
  g.appendChild(frag);
  document.getElementById('cnt').textContent = 'показано '+shown+' из '+FILES.length;
  document.getElementById('more').style.display = shown<FILES.length?'inline-block':'none';
}
function openImg(p){
  scale = 1;
  const ov = document.getElementById('overlay');
  const im = document.getElementById('ovi');
  im.src = p;
  im.style.width = Math.round(window.innerWidth * 0.9) + 'px';
  document.getElementById('ovf').textContent = p.replace('../','');
  document.getElementById('ovz').textContent = 'зум: колесо мыши';
  ov.style.display = 'block';
}
document.getElementById('overlay').addEventListener('wheel', e=>{
  e.preventDefault();
  const im = document.getElementById('ovi');
  const cur = parseFloat(im.style.width) || 90;
  const vw = window.innerWidth;
  let next = cur * (e.deltaY < 0 ? 1.25 : 0.8);
  next = Math.max(20, Math.min(vw*12, next));
  im.style.width = next + 'px';
  document.getElementById('ovz').textContent = 'ширина: ' + Math.round(next) + 'px · колесо = зум';
}, {passive:false});
document.getElementById('overlay').addEventListener('click', e=>{
  if(e.target.id!=='ovi') document.getElementById('overlay').style.display='none';
});
document.getElementById('more').onclick = render;
render();
"""

for key, (desc, sub) in CATS.items():
    if sub:
        files = list_files("assets/" + sub, "../")
    else:
        files = ["../site-img/" + f for f in sorted(os.listdir(os.path.join(OUT, "site-img"))) if not f.startswith(".")]
    page = f"""<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>{html.escape(desc)}</title><style>{CSS}</style></head><body>
<div class="bar"><a href="index.html">← все категории</a> &nbsp; <b>{html.escape(desc)}</b> &nbsp; <span id="cnt"></span> &nbsp; <button id="more">ещё…</button> &nbsp; <span class="hint">клик по картинке — полноэкранный просмотр, колесо мыши — зум до 12x</span></div>
<div id="grid" class="grid"></div>
<div id="overlay"><div id="ovf"></div><div id="ovz"></div><div id="wrap"><img id="ovi"></div></div>
<script>const DATA={json.dumps(files)};</script>
<script>{JS}</script>
</body></html>"""
    fn = key if sub else "site-img"
    with open(os.path.join(GAL, fn + ".html"), "w", encoding="utf-8") as f:
        f.write(page)
    print("gallery:", fn + ".html", len(files))

# index
cards = []
for k, (desc, sub) in CATS.items():
    fn = k if sub else "site-img"
    n = len(list_files("assets/" + sub, "../")) if sub else len([f for f in os.listdir(os.path.join(OUT, "site-img")) if not f.startswith(".")])
    cards.append(f'<div class="card" style="padding:16px;cursor:default"><a href="{fn}.html" style="font-size:15px"><b>{html.escape(desc)}</b></a><br><span style="font-size:12px;color:#888">{n} файлов</span></div>')
idx = f"""<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>Поход Легиона — извлечённые ассеты</title><style>{CSS}</style></head><body>
<h1>Извлечённые визуальные ассеты — legiongame.gg (ветка next-2026.12.24)</h1>
<p>110 344 файла, 686 МБ. Зеркало структуры CDN assets.legiongame.gg.</p>
<div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(320px,1fr))">{''.join(cards)}</div>
<h1 style="margin-top:22px">Данные проекта</h1>
<div class="nav">
<a href="../PROJECT_INFO.md">PROJECT_INFO.md</a> — инфа о проекте (инфраструктура, API, мир, классы, экономика, роадмап, аномалии)<br>
<a href="../manifest_assets.txt">manifest_assets.txt</a> — полный список файлов с размерами<br>
<a href="../data/">data/</a> — JSON: мир m1, 159 карт округов, предметы, монстры, города, таверна, шахта, манифест версии<br>
<a href="../text/">text/</a> — извлечённые строки кода: классы/бейджи/«скоро»/округа<br>
<a href="../code/">code/</a> — клиент: site.js + 30 чанков + CSS<br>
<a href="../pages/">pages/</a> — снапшоты /game и /legal/terms<br>
<a href="../api/">api/</a> — ответы эндпоинтов<br>
</div>
</body></html>"""
with open(os.path.join(GAL, "index.html"), "w", encoding="utf-8") as f:
    f.write(idx)
print("index.html done")

# verify one path resolves
sample = list_files("assets/items", "../")[0]
resolved = os.path.normpath(os.path.join(GAL, sample))
print("sample path:", sample, "->", resolved, "exists:", os.path.exists(resolved))