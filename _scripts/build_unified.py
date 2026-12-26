# -*- coding: utf-8 -*-
"""Unified interactive viewer: world map + districts + locations + interiors + cross-links."""
import os, json

OUT = r"C:\Users\Iam\legion_extracted"
GAL = os.path.join(OUT, "gallery")

world = json.load(open(os.path.join(OUT, "data", "maps", "a5", "3f", "world-m1-a53f57eb27922d3f.json"), encoding="utf-8-sig"))
dindex = json.load(open(os.path.join(OUT, "data", "district_index.json"), encoding="utf-8-sig"))
mon = json.load(open(os.path.join(OUT, "data", "maps", "5f", "b8", "monster-5fb80146413075fa.json"), encoding="utf-8-sig"))
town_edge = json.load(open(os.path.join(OUT, "data", "maps", "8a", "45", "town-edge-8a450820290e6985.json"), encoding="utf-8-sig"))
town_camp = json.load(open(os.path.join(OUT, "data", "maps", "5c", "21", "town-camp-5c21e70fe95caa95.json"), encoding="utf-8-sig"))
tavern = json.load(open(os.path.join(OUT, "data", "maps", "a1", "c7", "tavern-ryabinen-a1c755fbd56fdbdc.json"), encoding="utf-8-sig"))
arena = json.load(open(os.path.join(OUT, "data", "maps", "bf", "14", "arena-bf149f32e3d2e67f.json"), encoding="utf-8-sig"))
ore = json.load(open(os.path.join(OUT, "data", "maps", "61", "01", "mine-ore-6101ad910174023b.json"), encoding="utf-8-sig"))

# neighbors from roads
nbr = {}
for a, b in world["cross"]["roads"]:
    nbr.setdefault(a, set()).add(b)
    nbr.setdefault(b, set()).add(a)

# per-district places summary
dist = {}
for did in dindex["files"]:
    p = os.path.join(OUT, "data", "districts", did + ".json")
    if not os.path.exists(p):
        continue
    dj = json.load(open(p, encoding="utf-8-sig"))
    lairs = packs = camps = mains = 0
    exits = []
    for pl in dj.get("places", []):
        k = pl.get("k")
        if k == "lair":
            lairs += 1
        elif k == "camp":
            camps += 1
        elif k == "pack":
            packs += 1
            if pl.get("main"):
                mains += 1
        elif k == "exit" and pl.get("to"):
            exits.append(pl["to"])
    ov = (dj.get("overview") or {}).get("file")
    mn = dj.get("mini")
    dist[did] = {"lairs": lairs, "packs": packs, "mains": mains, "camps": camps,
                 "exits": sorted(set(exits)), "overview": ov, "mini": mn, "scale": dj.get("scale")}

D = []
for d in world["districts"]:
    did = d["id"]
    x = D_ = None
    at = d["town"]["at"] if d.get("town") else (d["spot"]["at"] if d.get("spot") else d["c"])
    e = {
        "id": did, "name": d["name"], "region": d["region"], "star": d.get("star"),
        "nature": d.get("nature"), "zone": d.get("zone"), "draft": d.get("draft", False),
        "at": at,
        "town": ({"id": d["town"]["id"], "name": d["town"]["name"], "kind": d["town"]["kind"]} if d.get("town") else None),
        "spot": ({"k": d["spot"]["k"], "name": d["spot"]["name"]} if d.get("spot") else None),
        "nbr": sorted(nbr.get(did, [])),
    }
    e.update(dist.get(did, {}))
    D.append(e)

REGIONS = [{"id": r["id"], "name": r["name"], "c": r["c"]} for r in world["regions"]]
SPOTS = [{"id": d["id"], "name": d["spot"]["name"], "k": d["spot"]["k"]} for d in world["districts"] if d.get("spot")]

# interiors
def buildings(t):
    out = []
    for b in (t.get("town") or {}).get("buildings", []) or t.get("buildings", []) or []:
        out.append({"id": b.get("id"), "title": b.get("title")})
    return out
EDGE_B = buildings(town_edge)
CAMP_B = buildings(town_camp)
TAVERN_ROOMS = list((tavern.get("marks") or {}).keys())
TAVERN_WEAR = list((tavern.get("wear") or {}).keys())
ARENA_STAGES = list(arena.keys())
ORES = sorted({k.split("-")[1].rsplit("-", 1)[0] for k in (ore.get("pieces") or {}).keys()})
MINE_LAYERS = ["roots", "clay", "stone", "granite", "grotto", "abyss", "crystal", "lake", "dwarf", "fossil", "mirror", "heart"]
MINE_RU = {"roots": "Корневые норы", "clay": "Глиняные штольни", "stone": "Каменные выработки",
           "granite": "Гранитные глубины", "grotto": "Грибные гроты", "abyss": "Пылающая бездна",
           "crystal": "Кристальные пещеры", "lake": "Подземное озеро", "dwarf": "Руины гномов",
           "fossil": "Окаменевший лес", "mirror": "Самоцветные залы", "heart": "Сердце горы"}

svg = open(os.path.join(OUT, "world_map.svg"), encoding="utf-8").read()
svg = svg.replace('href="terrain_stitched.jpg"', 'href="../terrain_stitched.jpg"')

DATA = {"districts": D, "regions": REGIONS, "spots": SPOTS,
        "edgeB": EDGE_B, "campB": CAMP_B, "tavernRooms": TAVERN_ROOMS, "tavernWear": TAVERN_WEAR,
        "arenaStages": ARENA_STAGES, "ores": ORES, "mineLayers": [{"k": k, "ru": MINE_RU[k]} for k in MINE_LAYERS],
        "monsters": list(mon["kinds"].keys())}

HTML = """<!doctype html><html lang="ru"><head><meta charset="utf-8">
<title>Поход Легиона — единый атлас (map + districts + interiors)</title>
<style>
body{margin:0;background:#101010;color:#ddd;font:13px Verdana,sans-serif;display:flex;height:100vh;overflow:hidden}
#mapwrap{flex:1;position:relative;overflow:hidden;background:#0a141c}
#mapwrap svg{width:100%;height:100%;cursor:grab}
#mapwrap svg:active{cursor:grabbing}
#panel{width:460px;min-width:460px;background:#181818;border-left:1px solid #333;overflow-y:auto;padding:14px}
#top{position:absolute;top:8px;left:8px;right:8px;display:flex;gap:8px;align-items:center;z-index:4;pointer-events:none}
#top>*{pointer-events:auto}
#top .ttl{background:rgba(0,0,0,.72);padding:6px 12px;border-radius:8px;color:#ffe9c9;font-weight:bold}
button{background:#2c2c2c;color:#ddd;border:1px solid #555;border-radius:6px;padding:6px 10px;cursor:pointer}
button:hover{background:#3a3a3a}
h2{color:#caa55c;font-size:16px;margin:6px 0}
h3{color:#9fd8ff;font-size:13px;margin:12px 0 4px}
.chip{display:inline-block;background:#242424;border:1px solid #444;border-radius:12px;padding:3px 10px;margin:2px;cursor:pointer;font-size:12px}
.chip:hover{background:#333;border-color:#7a6}
.chip.on{background:#2e4632;border-color:#7a6}
img.ov{width:100%;border-radius:8px;background:#000;margin:6px 0}
.kv{color:#9a9}
.sel polygon{stroke:#7fff9a !important;stroke-width:26 !important;stroke-dasharray:none !important}
#hint{position:absolute;bottom:8px;left:8px;background:rgba(0,0,0,.7);padding:6px 10px;border-radius:8px;color:#9ab;z-index:4}
a{color:#8fc}
.badge{background:#3a2a10;border:1px solid #7a5a20;color:#ffd75e;border-radius:6px;padding:2px 8px;font-size:11px}
.badge.draft{background:#2a1a1a;border-color:#733;color:#f99}
</style></head><body>
<div id="mapwrap">
__SVG__
<div id="top"><span class="ttl">МИР ПОХОДА m1 — единый атлас · ветка next-2026.12.24</span>
<button id="reset">сброс view</button>
<a href="index.html"><button>← галерея ассетов</button></a></div>
<div id="hint">колесо — зум · drag — панорама · клик по округу/поселению — панель справа</div>
</div>
<div id="panel"></div>
<script>
const DATA = __DATA__;
const svg = document.querySelector('#mapwrap svg');
const VB0 = svg.getAttribute('viewBox').split(' ').map(Number);
let VB = VB0.slice();
function applyVB(){ svg.setAttribute('viewBox', VB.join(' ')); }
const wrap = document.getElementById('mapwrap');
function svgPoint(ev){
  const r = wrap.getBoundingClientRect();
  const x = VB[0] + (ev.clientX - r.left) / r.width * VB[2];
  const y = VB[1] + (ev.clientY - r.top) / r.height * VB[3];
  return [x, y];
}
wrap.addEventListener('wheel', ev=>{
  ev.preventDefault();
  const [mx, my] = svgPoint(ev);
  const f = ev.deltaY < 0 ? 0.82 : 1.22;
  const nw = Math.min(VB0[2]*3, Math.max(VB0[2]/40, VB[2]*f));
  const nh = nw * VB0[3]/VB0[2];
  VB = [mx - (mx - VB[0]) * nw / VB[2], my - (my - VB[1]) * nh / VB[3], nw, nh];
  applyVB();
}, {passive:false});
let drag = null;
wrap.addEventListener('mousedown', ev=>{ drag = [ev.clientX, ev.clientY, VB.slice()]; });
window.addEventListener('mousemove', ev=>{
  if(!drag) return;
  const r = wrap.getBoundingClientRect();
  const dx = (ev.clientX - drag[0]) / r.width * drag[2][2];
  const dy = (ev.clientY - drag[1]) / r.height * drag[2][3];
  VB = [drag[2][0]-dx, drag[2][1]-dy, drag[2][2], drag[2][3]];
  applyVB();
});
window.addEventListener('mouseup', ()=>drag=null);
document.getElementById('reset').onclick = ()=>{ VB = VB0.slice(); applyVB(); };

const byId = {}; DATA.districts.forEach(d=>byId[d.id]=d);
let sel = null;
function chip(id, label){ const d = byId[id]; if(!d) return '';
  return '<span class="chip'+(sel===id?' on':'')+'" data-go="'+id+'">'+label+'</span>'; }
function render(id){
  sel = id;
  document.querySelectorAll('.sel').forEach(e=>e.classList.remove('sel'));
  const g = svg.querySelector('[data-id="'+id+'"]');
  if(g) g.classList.add('sel');
  const d = byId[id];
  const P = document.getElementById('panel');
  if(!d){ P.innerHTML = '<h2>Округ не найден</h2>'; return; }
  const reg = DATA.regions.find(r=>r.id===d.region);
  let h = '<h2>'+d.name+' <span class="kv">('+d.id+')</span></h2>';
  h += '<h3>Сшитые карты: города и таверны</h3><div>';
  h += '<img class="ov" loading="lazy" src="../assets_stitched_t/edge.jpg" title="Рябинень — town-edge, ground L2 + props">';
  h += '<img class="ov" loading="lazy" src="../assets_stitched_t/camp.jpg" title="Перепутье — town-camp">';
  h += '<img class="ov" loading="lazy" src="../assets_stitched_t/tavern.jpg" title="Таверна Рябинень — back L4 + items">';
  h += '</div>';
  h += '<div>';
  if(reg) h += '<span class="chip" data-go="'+(d.region)+'">регион: '+reg.name+'</span> ';
  h += '<span class="badge">★'+d.star+'</span> ';
  h += '<span class="badge">'+d.nature+' / '+d.zone+'</span> ';
  h += d.draft ? '<span class="badge draft">draft: true — закрыт сервером (closed[])</span>' : '<span class="badge">БЕЗ ФЛАГА draft</span>';
  h += '</div>';
  if(d.town) h += '<h3>Поселение</h3><div>'+d.town.name+' — '+d.town.kind+(d.town.id==='edge'?' <a href="towns.html">(тайлы города)</a>':'')+(d.town.id==='d06'||d.town.kind==='capital'?'':'')+'</div>';
  if(d.spot) h += '<h3>Локация</h3><div>'+d.spot.name+' <span class="kv">('+d.spot.k+')</span></div>';
  h += '<h3>Карта округа (нативные тайлы ×0.5 — клик для зума)</h3>';
  h += '<img class="ov" loading="lazy" src="../assets_stitched_d/'+d.id+'.jpg" title="stitched from ground tiles">';
  if(d.mini) h += '<img class="ov" loading="lazy" style="max-width:220px" src="../assets/districts/'+d.mini+'" title="миникарта">';
  h += '<h3>Точки интереса (из district-файла)</h3><div class="kv">логова боссов: '+(d.lairs||0)+' · стай: '+(d.packs||0)+' (главных: '+(d.mains||0)+') · лагерей: '+(d.camps||0)+' · масштаб карты: '+(d.scale||1)+'</div>';
  if(d.exits && d.exits.length) h += '<h3>Выходы (places.exit)</h3><div>'+d.exits.map(x=>chip(x, byId[x]?byId[x].name:x)).join('')+'</div>';
  if(d.nbr && d.nbr.length) h += '<h3>Соседи по дорогам (cross.roads)</h3><div>'+d.nbr.map(x=>chip(x, byId[x]?byId[x].name:x)).join('')+'</div>';
  // interiors & systems
  h += '<h3>Помещения и системы</h3><div>';
  if(d.town && d.town.id==='edge' && DATA.edgeB.length) h += 'Рябинень: '+DATA.edgeB.map(b=>'<span class="chip">'+b.title+'</span>').join('');
  if(d.town && d.town.id==='d02'||d.town&&d.town.name==='Ключино') h += '';
  if(d.id==='edge') h += DATA.campB.length? ' · Перепутье: '+DATA.campB.map(b=>'<span class="chip">'+b.title+'</span>').join(''):'';
  h += '</div>';
  h += '<h3>Таверна «Рябинень» (помещения)</h3><div>'+DATA.tavernRooms.map(r=>'<span class="chip">'+r+'</span>').join('')+' <span class="kv">NPC: '+DATA.tavernWear.join(', ')+'</span> · <a href="tavern.html">тайлы таверны</a></div>';
  h += '<h3>Шахта (слои)</h3><div>'+DATA.mineLayers.map(m=>'<span class="chip">'+m.ru+'</span>').join('')+'<div class="kv" style="margin-top:4px">руды: '+DATA.ores.join(', ')+'</div> · <a href="mine.html">тайлы шахты</a></div>';
  h += '<h3>Арена 5×5</h3><div>'+DATA.arenaStages.map(s=>'<span class="chip">'+s+'</span>').join('')+' · <a href="arena.html">фоны арен</a></div>';
  h += '<h3>Галереи ассетов</h3><div><a href="monsters_anim.html">монстры-анимации</a> · <a href="monsters.html">монстры листы</a> · <a href="items.html">предметы</a> · <a href="heroes.html">герои (риг)</a> · <a href="world.html">тайлы мира</a> · <a href="districts.html">тайлы округов</a> · <a href="towns.html">города</a> · <a href="site-img.html">Закхуэль</a></div>';
  P.innerHTML = h;
  P.querySelectorAll('[data-go]').forEach(el=>el.onclick=()=>{ render(el.getAttribute('data-go')); focusOn(el.getAttribute('data-go')); });
}
function focusOn(id){
  const d = byId[id]; if(!d) return;
  const w = Math.min(VB0[2]/3, 6000), h = w*VB0[3]/VB0[2];
  VB = [d.at[0]-w/2, d.at[1]-h/2, w, h];
  applyVB();
}
svg.addEventListener('click', ev=>{
  const g = ev.target.closest('[data-id]');
  if(g) render(g.getAttribute('data-id'));
});
// region chips need region ids in byId too (regions are not districts); handle separately:
document.addEventListener('click', ev=>{
  const t = ev.target.closest('[data-go]');
  if(t && byId[t.getAttribute('data-go')]) { render(t.getAttribute('data-go')); focusOn(t.getAttribute('data-go')); }
});
render('edge');
</script>
</body></html>"""

HTML = HTML.replace("__SVG__", svg).replace("__DATA__", json.dumps(DATA, ensure_ascii=False))
with open(os.path.join(GAL, "unified.html"), "w", encoding="utf-8") as f:
    f.write(HTML)
print("unified.html written:", os.path.getsize(os.path.join(GAL, "unified.html")) // 1024, "KB")
print("districts embedded:", len(D), "spots:", len(SPOTS), "edgeB:", EDGE_B, "campB:", CAMP_B)