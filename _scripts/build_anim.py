# -*- coding: utf-8 -*-
"""Slice monster sprite sheets into frames (alpha-gap detection),
export per-frame PNGs + animated GIF + animated WebP, build CSS/JS anim viewer."""
import os, json
from PIL import Image

OUT = r"C:\Users\Iam\legion_extracted"
ASSETS_MON = os.path.join(OUT, "assets", "monsters")
ANIM = os.path.join(OUT, "anim")
for sub in ("frames", "gif", "webp"):
    os.makedirs(os.path.join(ANIM, sub), exist_ok=True)

mo = json.load(open(os.path.join(OUT, "data", "maps", "5f", "b8", "monster-5fb80146413075fa.json"), encoding="utf-8-sig"))
kinds = mo["kinds"]
print("kinds:", len(kinds))

def frames_from_sheet(im):
    """detect frame x-ranges by transparent column gaps"""
    a = im.getchannel("A")
    w, h = im.size
    colmax = [a.crop((x, 0, x + 1, h)).getextrema()[1] for x in range(w)]
    runs = []
    start = None
    gap = 0
    for x, m in enumerate(colmax):
        if m > 8:
            if start is None:
                start = x
            gap = 0
        else:
            if start is not None:
                gap += 1
                if gap >= 2:
                    end = x - gap + 1
                    if end - start >= 8:
                        runs.append((start, end))
                    start = None
                    gap = 0
    if start is not None:
        end = w
        if end - start >= 8:
            runs.append((start, end))
    return runs

info = {}
tot_frames = 0
for kind, k in sorted(kinds.items()):
    sheet_rel = k["sheet"]
    fp = os.path.join(ASSETS_MON, sheet_rel.replace("/", os.sep))
    if not os.path.exists(fp):
        print("MISSING", kind, fp)
        continue
    im = Image.open(fp).convert("RGBA")
    runs = frames_from_sheet(im)
    if not runs:
        print("NO FRAMES", kind, im.size)
        continue
    kdir = os.path.join(ANIM, "frames", kind)
    os.makedirs(kdir, exist_ok=True)
    frame_imgs = []
    for i, (x0, x1) in enumerate(runs):
        fr = im.crop((x0, 0, x1, im.height))
        fr.save(os.path.join(kdir, f"f{i:02d}.png"))
        frame_imgs.append(fr)
    tot_frames += len(frame_imgs)
    # animated webp (full alpha; Pillow needs uniform frame sizes -> pad centered)
    webp_p = os.path.join(ANIM, "webp", kind + ".webp")
    maxw = max(fr.width for fr in frame_imgs)
    H = frame_imgs[0].height
    padded = []
    for fr in frame_imgs:
        cv = Image.new("RGBA", (maxw, H), (0, 0, 0, 0))
        cv.paste(fr, ((maxw - fr.width) // 2, 0), fr)
        padded.append(cv)
    try:
        padded[0].save(webp_p, save_all=True, append_images=padded[1:], duration=125, loop=0, disposal=2)
    except Exception as e:
        print("WEBP skip", kind, e)
    # animated gif (compat); if RGBA->GIF unsupported, skip (webp+viewer carry the animation)
    gif_p = os.path.join(ANIM, "gif", kind + ".gif")
    try:
        frame_imgs[0].save(gif_p, save_all=True, append_images=frame_imgs[1:], duration=125, loop=0, disposal=2)
    except Exception as e:
        print("GIF skip", kind, e)
    info[kind] = {
        "sheet": "../assets/monsters/" + sheet_rel,
        "w": im.width, "h": im.height,
        "frames": [[x0, 0, x1 - x0, im.height] for (x0, x1) in runs],
        "face": "../assets/monsters/" + k["face"] if k.get("face") else None,
    }
    print(f"{kind:14s} {im.width}x{im.height} frames={len(runs)}")

print("total frames:", tot_frames)
json.dump(info, open(os.path.join(OUT, "data", "monsters_anim.json"), "w", encoding="utf-8"), ensure_ascii=False)

# ---------- viewer ----------
CSS = """
body{background:#141414;color:#ddd;font:14px Verdana,sans-serif;margin:0;padding:14px}
.bar{position:sticky;top:0;background:#141414;padding:10px 0;border-bottom:1px solid #333;z-index:5;margin-bottom:12px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.card{background:#1e1e1e;border:1px solid #3a3a3a;border-radius:8px;padding:8px;text-align:center;cursor:pointer}
.card .box{height:130px;background-repeat:no-repeat image-rendering:pixelated;margin:0 auto}
.card div.nm{font-size:12px;color:#9a9;margin-top:6px}
#overlay{position:fixed;inset:0;background:rgba(0,0,0,.95);display:none;z-index:9;overflow:auto;padding:20px}
.strip{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
.strip img{height:110px;background:#000;border-radius:4px}
button,input{background:#2c2c2c;color:#ddd;border:1px solid #555;border-radius:6px;padding:6px 12px}
a{color:#8fc}
"""
JS = """
const PAGE = 240;
let shown = 0;
const kinds = Object.keys(DATA);
let fps = 8, tick = 0, playing = true;
function el(tag, cls){const e=document.createElement(tag); if(cls)e.className=cls; return e;}
const grid = document.getElementById('grid');
for (const k of kinds){
  const d = DATA[k];
  const card = el('div','card');
  const fh = d.frames[0][3];
  const maxw = Math.max.apply(null, d.frames.map(f=>f[2]));
  const scale = 120 / fh;
  const box = el('div','box');
  box.style.width = Math.round(maxw*scale)+'px';
  box.style.backgroundImage = 'url('+d.sheet+')';
  box.style.backgroundSize = (d.w*scale)+'px '+(d.h*scale)+'px';
  box.dataset.k = k; box.dataset.scale = scale; box.dataset.maxw = maxw;
  const nm = el('div','nm'); nm.textContent = k+' · '+d.frames.length+' кадр.';
  card.appendChild(box); card.appendChild(nm);
  card.onclick = ()=>openK(k);
  grid.appendChild(card);
}
function setFrame(box, i){
  const k = box.dataset.k, d = DATA[k], s = parseFloat(box.dataset.scale);
  const maxw = parseFloat(box.dataset.maxw) || d.frames[0][2];
  const f = d.frames[i % d.frames.length];
  const ox = (maxw - f[2]) / 2;
  box.style.backgroundPosition = ((ox - f[0])*s)+'px '+(-f[1]*s)+'px';
}
function tickAll(){ if(!playing) return; tick++;
  document.querySelectorAll('.box').forEach(b=>setFrame(b, tick)); }
window._iv = setInterval(tickAll, 1000/fps);
function setFps(v){ fps=v; document.getElementById('fpsv').textContent=v;
  clearInterval(window._iv); window._iv=setInterval(tickAll, 1000/fps); }
document.getElementById('fps').oninput = e=>setFps(+e.target.value);
document.getElementById('pp').onclick = e=>{ playing=!playing; e.target.textContent = playing?'пауза':'играть'; };
function openK(k){
  const d = DATA[k];
  const ov = document.getElementById('overlay');
  const maxw = Math.max.apply(null, d.frames.map(f=>f[2]));
  const fh = d.frames[0][3];
  const sc = Math.min(window.innerWidth*0.8/maxw, window.innerHeight*0.7/fh);
  const box = el('div','box');
  box.style.width = Math.round(maxw*sc)+'px';
  box.style.height = Math.round(fh*sc)+'px';
  box.style.margin = '0 auto';
  box.style.backgroundImage = 'url('+d.sheet+')';
  box.style.backgroundSize = (d.w*sc)+'px '+(d.h*sc)+'px';
  box.dataset.k = k; box.dataset.scale = sc; box.dataset.maxw = maxw;
  ov.innerHTML = '<a href="#" onclick="document.getElementById(\\'overlay\\').style.display=\\'none\\';return false">← закрыть</a> '
   + '<h2 style="color:#caa55c">'+k+' · кадров: '+d.frames.length+' · лист '+d.w+'×'+d.h+'</h2>';
  const holder = el('div');
  holder.style.cssText = 'display:flex;justify-content:center;align-items:center;min-height:62vh';
  holder.appendChild(box);
  ov.appendChild(holder);
  ov.style.display = 'block';
  setFrame(box, tick);
}
"""
html = f"""<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>Монстры — анимации из sprite-листов</title><style>{CSS}</style></head><body>
<div class="bar"><a href="index.html">← галерея</a> &nbsp; <b>Монстры: нарезка кадров из sheet-листов (ветка next-2026.12.24)</b> &nbsp;
fps: <input id="fps" type="range" min="1" max="16" value="8" style="width:140px"> <span id="fpsv">8</span> &nbsp;
<button id="pp">пауза</button> &nbsp; <span style="color:#888">тайминги в клиенте не хранятся (fps/anim/speed = 0 совпадений в данных и чанках) — скорость воспроизведения настройается здесь; геометрия кадров взята из альфа-зазоров листов</span></div>
<div id="grid" class="grid"></div>
<div id="overlay"></div>
<script>const DATA={json.dumps(info, ensure_ascii=False)};</script>
<script>{JS.replace('__DATA__','DATA')}</script>
</body></html>"""
with open(os.path.join(OUT, "gallery", "monsters_anim.html"), "w", encoding="utf-8") as f:
    f.write(html)
print("viewer written")