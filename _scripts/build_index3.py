# -*- coding: utf-8 -*-
"""Rebuild gallery/index.html: visual icon cards only (no text link lists).
Plus gallery/stitched.html and root index.html redirect for hosting."""
import os, io

OUT = r"C:\Users\Iam\legion_extracted"
GAL = os.path.join(OUT, "gallery")

CSS = """
body{background:#141414;color:#ddd;font:14px Verdana,sans-serif;margin:0;padding:18px}
h1{font-size:20px;color:#ffe9c9}
h2{font-size:15px;color:#caa55c;margin:22px 0 10px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.card{background:#1e1e1e;border:1px solid #3a3a3a;border-radius:10px;padding:14px;text-align:left;cursor:pointer;transition:border-color .15s}
.card:hover{border-color:#7a6}
.card a{color:#8fc;text-decoration:none;font-weight:bold;font-size:14px}
.card .ico{font-size:30px;float:right;margin-left:8px}
.card .sub{font-size:11px;color:#888;margin-top:6px;line-height:1.5}
.card .cnt{display:inline-block;background:#2a2a2a;border:1px solid #444;border-radius:10px;padding:1px 8px;font-size:11px;color:#aaa;margin-top:6px}
"""

ASSETS = [
    ("🗺️", "ЕДИНЫЙ АТЛАС: карта + округа + локации + помещения", "unified.html", "интерактивная карта m1 (зум/панорама), клик по округу — обзор/миникарта/выходы/логова/стаи, панели таверны/шахты/арены/города", "159 округов"),
    ("🎭", "Монстры: анимации", "monsters_anim.html", "133 монстра, 606 кадров из sprite-листов, fps-регулятор 1–16, клик — крупная анимация; гиф/вебп в ../anim/", "133"),
    ("🗡️", "Предметы (иконки вещей, 7 фракций)", "items.html", "оружие, броня, шлемы, щиты, амулеты, еда, зелья, свитки, реликвии", "1621"),
    ("👹", "Монстры (face + sprite sheets + биом-fx)", "monsters.html", "лица, полосы кадров и эффекты биомов; клик — зум", "288"),
    ("⚔️", "Арена 5×5 (stage + field, 5 локаций)", "arena.html", "колизей, поляна, зима, пустыня, ночь", "10"),
    ("🎪", "Лендинг: Закхуэль (гигант, маска, толпа)", "site-img.html", "маскот лендинга со слоями маски и свечением глаза", "4"),
    ("🧙", "Герои (риг-фреймы: body/pose/anchor, 7 фракций)", "heroes.html", "кадры тел/поз по фракциям", "47040"),
    ("🌍", "Карта мира m1 (тайлы 5 зумов + base)", "world.html", "terrain-тайлы LOD 0.0625→1", "1344"),
    ("🗺️", "Карты 159 округов (тайлы)", "districts.html", "нативные тайлы всех округов", "59016"),
    ("🏘️", "Города Рябинень и Перепутье (тайлы)", "towns.html", "тайлы городских карт", "727"),
    ("⛏️", "Шахта (стены/полы 12 слоёв + руды)", "mine.html", "слои и фрагменты руды", "163"),
    ("🍺", "Таверна Рябинень (интерьер, NPC, marks)", "tavern.html", "зал, погреб, зоны, NPC-спрайты", "135"),
    ("🖼️", "Сшитые карты: города и таверны", "stitched.html", "Рябинень / Перепутье / таверна — нативный масштаб 1:1, ground+props", "3"),
]

DATA = [
    ("📄", "PROJECT_INFO.md", "../PROJECT_INFO.md", "вся инфа о проекте: инфраструктура, API, мир, классы, экономика, роадмап, аномалии — с источниками"),
    ("🗂️", "data/", "../data/", "JSON: мир m1, 159 карт округов, предметы, монстры, города, таверна, шахта, манифест версии"),
    ("📝", "text/", "../text/", "извлечённые строки кода: классы, бейджи, «скоро»-маркеры, округа"),
    ("💾", "code/", "../code/", "клиент: site.js + 30 чанков + CSS (полный SPA)")
    ,
    ("📜", "pages/", "../pages/", "снапшоты публичных страниц /game и /legal/terms"),
    ("🔌", "api/", "../api/", "ответы эндпоинтов (channels 200; news/arena 401; live/world 404)"),
    ("🎞️", "anim/", "../anim/", "кадры PNG + анимированные GIF/WebP (133 монстра, 606 кадров)"),
    ("🎨", "ui/", "../ui/", "CSS-кит по чанкам (364 КБ), 48 SVG-иконок, UI_INVENTORY.md, шаблоны экранов"),
    ("🔤", "fonts/", "../fonts/", "20 woff2 шрифтов клиента (cyr+latin)"),
    ("📋", "manifest_assets.txt", "../manifest_assets.txt", "полный список извлечённых файлов с размерами"),
    ("🗺️", "world_map.svg + terrain_stitched.jpg", "../world_map.svg", "статичная карта мира со склеенным terrain (11100×7365)"),
    ("🖼️", "assets_stitched_t/", "../assets_stitched_t/", "сшитые города/таверны нативного масштаба (edge 5302×3502, camp 3442×1402, tavern 1557×810)"),
]

def cards(rows):
    out = []
    for ico, title, href, sub, *cnt in rows:
        c = f'<span class="cnt">{cnt[0]}</span>' if cnt else ''
        out.append(f'<div class="card"><span class="ico">{ico}</span><a href="{href}">{title}</a><div class="sub">{sub}</div>{c}</div>')
    return "".join(out)

html = f"""<!doctype html><html lang="ru"><head><meta charset="utf-8">
<title>Поход Легиона — извлечённые ассеты и данные</title><style>{CSS}</style></head><body>
<h1>«Поход Легиона» (legiongame.gg) — датамайнинг ветки next-2026.12.24</h1>
<div style="color:#9a9;font-size:12px">110 344 текстуры + данные проекта. Всё извлечено из кода и CDN игры; зеркалирует структуру assets.legiongame.gg.</div>
<h2>Витрина ассетов</h2>
<div class="grid">{cards(ASSETS)}</div>
<h2>Данные и проект</h2>
<div class="grid">{cards(DATA)}</div>
</body></html>"""
io.open(os.path.join(GAL, "index.html"), "w", encoding="utf-8").write(html)
print("index.html rebuilt:", len(html))

# stitched.html
sh = """<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>Сшитые карты городов и таверн</title>
<style>body{background:#141414;color:#ddd;font:14px Verdana,sans-serif;margin:0;padding:16px}
img{max-width:100%;background:#000;border-radius:8px;margin:8px 0;display:block;cursor:zoom-in}
h2{color:#caa55c}a{color:#8fc}</style></head><body>
<p><a href="index.html">← галерея</a> · нативный масштаб 1:1 (ground + props, без ресемпла); клик — зум-лайтбокс</p>
<h2>Рябинень (town-edge) · 5302×3502</h2><img src="../assets_stitched_t/edge.jpg">
<h2>Перепутье (town-camp) · 3442×1402</h2><img src="../assets_stitched_t/camp.jpg">
<h2>Таверна Рябинень · 1557×810</h2><img src="../assets_stitched_t/tavern.jpg">
<script src="zoomer.js"></script>
</body></html>"""
io.open(os.path.join(GAL, "stitched.html"), "w", encoding="utf-8").write(sh)
print("stitched.html written")

# root redirect for hosting
root = """<!doctype html><html lang="ru"><head><meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=gallery/index.html">
<title>Поход Легиона — датамайнинг</title></head>
<body style="background:#141414;color:#ddd;font-family:Verdana"><a href="gallery/index.html">Открыть витрину ассетов и данных</a></body></html>"""
io.open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(root)
print("root index.html written")