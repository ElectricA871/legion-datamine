# -*- coding: utf-8 -*-
"""Build world_map.svg for 'Мир Похода' (m1) from legiongame.gg next-2026.12.24 data."""
import json, os, math, sys

BASE = r"C:\Users\Iam\AppData\Local\Temp\opencode\legion"
OUT_DIR = r"C:\Users\Iam\legion_extracted"
os.makedirs(OUT_DIR, exist_ok=True)

def load(p):
    with open(p, encoding="utf-8-sig") as f:
        return json.load(f)

world = load(os.path.join(BASE, "maps", "maps", "a5", "3f", "world-m1-a53f57eb27922d3f.json"))
dindex = load(os.path.join(BASE, "district_index.json"))

# ---------- nature colors ----------
NAT = {
    "meadow": ("#6f9c50", "#4c7038"),
    "forest": ("#4f7c3a", "#365527"),
    "taiga":  ("#3d6b52", "#2a4c39"),
    "ice":    ("#a9c9dd", "#6e93ab"),
    "mount":  ("#8d8070", "#5f5548"),
    "swamp":  ("#6d7a45", "#4a5430"),
    "desert": ("#d3b278", "#9c7f4e"),
    "ash":    ("#6b4a42", "#452e28"),
    "coast":  ("#6fa8bf", "#48738a"),
    "ruin":   ("#7d6f60", "#54493d"),
    "blight": ("#5c4470", "#3a2a49"),
}

view = world["view"]  # [x, y, w, h]
VB = f"{view[0]} {view[1]} {view[2]} {view[3]}"
sea = world.get("sea", "#3884ad")

regions = {r["id"]: r for r in world["regions"]}
districts = world["districts"]

# ---------- district local maps: transform check ----------
anchors = {}   # district id -> (x, y) world
transform_report = []
for d in districts:
    did = d["id"]
    if d.get("town"):
        anchors[did] = tuple(d["town"]["at"])
    elif d.get("spot"):
        anchors[did] = tuple(d["spot"]["at"])
    else:
        anchors[did] = tuple(d["c"])

places_by_district = {}
for did, rel in dindex["files"].items():
    p = os.path.join(BASE, "districts", did + ".json")
    if not os.path.exists(p):
        continue
    dj = load(p)
    scale = dj.get("scale", 1.0)
    tw = None
    if dj.get("town"):
        tw = dj["town"]
    # find the town/spot place to verify transform
    pl_town = None
    for pl in dj.get("places", []):
        if pl.get("k") == "town":
            pl_town = pl
            break
    wtown = None
    for d in districts:
        if d["id"] == did and d.get("town"):
            wtown = d["town"]["at"]
    resid = None
    if pl_town and wtown:
        rx = pl_town["x"] / scale - wtown[0]
        ry = pl_town["y"] / scale - wtown[1]
        resid = (round(rx, 1), round(ry, 1))
        transform_report.append((did, scale, resid))
    # transformed places
    out = []
    for pl in dj.get("places", []):
        k = pl.get("k")
        if k in ("lair", "camp", "pack"):
            out.append((k, pl["x"] / scale, pl["y"] / scale, pl.get("tier"), pl.get("main", False)))
    places_by_district[did] = out

bad = [t for t in transform_report if abs(t[2][0]) > 3 or abs(t[2][1]) > 3]
print(f"transform verified for {len(transform_report)} districts, bad(>3u): {len(bad)}")
for t in bad[:10]:
    print("  BAD:", t)

n_lair = sum(1 for v in places_by_district.values() for p in v if p[0] == "lair")
n_camp = sum(1 for v in places_by_district.values() for p in v if p[0] == "camp")
n_pack = sum(1 for v in places_by_district.values() for p in v if p[0] == "pack")
n_main = sum(1 for v in places_by_district.values() for p in v if p[0] == "pack" and p[4])
print(f"places: lairs={n_lair} camps={n_camp} packs={n_pack} (main={n_main})")

# ---------- SVG building ----------
def pts(ring):
    return " ".join(f"{ring[i]},{ring[i+1]}" for i in range(0, len(ring) - 1, 2))

def esc(s):
    return (s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))

E = []
E.append(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{VB}" font-family="Verdana, DejaVu Sans, sans-serif">')
E.append(f'<rect x="{view[0]}" y="{view[1]}" width="{view[2]}" height="{view[3]}" fill="{sea}"/>')
# terrain base image from the game itself
E.append(f'<image href="terrain_stitched.jpg" x="{view[0]}" y="{view[1]}" width="{view[2]}" height="{view[3]}" preserveAspectRatio="none"/>')

# regions
for r in world["regions"]:
    fill, stroke = NAT.get(r.get("nature", "meadow"), NAT["meadow"])
    E.append(f'<g><title>{esc(r["name"])} (регион {r["id"]}, draft={r.get("draft")})</title>')
    E.append(f'<polygon points="{pts(r["ring"])}" fill="{fill}" fill-opacity="0.10" stroke="{stroke}" stroke-opacity="0.55" stroke-width="14"/>')
    E.append('</g>')

# roads
road_count = 0
for a, b in world["cross"]["roads"]:
    if a in anchors and b in anchors:
        x1, y1 = anchors[a]; x2, y2 = anchors[b]
        E.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#e8d9b0" stroke-opacity="0.30" stroke-width="11"/>')
        road_count += 1
print("roads drawn:", road_count)

# districts
STAR_FILL = {5: "#ffd75e", 4: "#ffc94a", 3: "#e8b84a", 2: "#c9a25c", 1: "#a98d55"}
for d in districts:
    did = d["id"]
    is_draft = d.get("draft", None)
    stroke = "rgba(255,255,255,0.16)" if is_draft else "#ffe08a"
    sw = 9 if is_draft else 20
    dash = "" if is_draft else ' stroke-dasharray="60 30"'
    E.append(f'<g data-id="{did}" class="dist"><title>{esc(d["name"])} ({did}) ★{d.get("star","?")} · {"draft" if is_draft else "БЕЗ ФЛАГА DRAFT"}</title>')
    E.append(f'<polygon points="{pts(d["ring"])}" fill="rgba(0,0,0,0.001)" stroke="{stroke}" stroke-width="{sw}"{dash}/>')
    E.append('</g>')

# places: packs, camps, lairs
for did, plist in places_by_district.items():
    for (k, x, y, tier, main) in plist:
        if k == "pack":
            col = {"weak": "#e0a458", "mid": "#e08a3c", "strong": "#e06a2c", "escort": "#d94f3c", "elite": "#c22e6b"}.get(tier, "#e08a3c")
            r = 26 if main else 15
            E.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="{col}" fill-opacity="0.85"/>')
        elif k == "camp":
            E.append(f'<rect x="{x-30:.0f}" y="{y-30:.0f}" width="60" height="60" fill="#8a5a2b" stroke="#3a2413" stroke-width="6"/>')
        elif k == "lair":
            E.append(f'<g><title>Логово босса ({did})</title><path d="M{x:.0f} {y-70:.0f} L{x+62:.0f} {y:.0f} L{x:.0f} {y+70:.0f} L{x-62:.0f} {y:.0f} Z" fill="#e33b3b" stroke="#5c0f0f" stroke-width="10"/><text x="{x:.0f}" y="{y+22:.0f}" font-size="64" text-anchor="middle" fill="#fff">☠</text></g>')

# towns & spots
KIND_R = {"village": 34, "town": 52, "capital": 74, "grand": 100}
SPOT_ICON = {"worldtree": "🌳", "volcano": "🌋", "abyss": "🕳️", "pyramids": "🔺", "bones": "☠️",
             "burnt": "🔥", "blacktower": "🗼", "citadel": "🏯", "spire": "⚔️", "skull": "💀",
             "bastion": "🛡️", "tower": "❄️", "gate": "🚪", "stones": "🪨"}
for d in districts:
    did = d["id"]
    name = d["name"]
    t = d.get("town")
    s = d.get("spot")
    if t:
        x, y = t["at"]
        kind = t.get("kind", "village")
        r = KIND_R.get(kind, 34)
        col = {"village": "#d9c9a3", "town": "#ffd75e", "capital": "#ff9d3c", "grand": "#ff5a7a"}[kind]
        E.append(f'<g data-id="{did}" class="dist settlement"><title>{esc(t["name"])} — {esc(kind)} ({esc(name)})</title>')
        if kind == "grand":
            E.append(f'<text x="{x}" y="{y+60}" font-size="190" text-anchor="middle">🏰</text>')
        else:
            E.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{col}" stroke="#241a0d" stroke-width="8"/>')
            if kind == "capital":
                E.append(f'<text x="{x}" y="{y+22}" font-size="66" text-anchor="middle" fill="#241a0d">★</text>')
        E.append(f'<text x="{x}" y="{y + r + 92}" font-size="92" text-anchor="middle" fill="#fff" stroke="rgba(0,0,0,0.65)" stroke-width="16" paint-order="stroke" font-weight="bold">{esc(t["name"])}</text>')
        E.append('</g>')
    elif s:
        x, y = s["at"]
        icon = SPOT_ICON.get(s.get("k", ""), "📍")
        E.append(f'<g data-id="{did}" class="dist spot"><title>{esc(s["name"])} — локация ({esc(name)})</title>')
        E.append(f'<text x="{x}" y="{y+55}" font-size="150" text-anchor="middle">{icon}</text>')
        E.append(f'<text x="{x}" y="{y+170}" font-size="84" text-anchor="middle" fill="#ffe9c9" stroke="rgba(0,0,0,0.65)" stroke-width="14" paint-order="stroke">{esc(s["name"])}</text>')
        E.append('</g>')

# district labels (only for districts without town/spot label already, and ★4-5 everywhere)
for d in districts:
    did = d["id"]
    if d.get("town") or d.get("spot"):
        continue  # already labeled by settlement/spot name
    x, y = d["c"]
    E.append(f'<text x="{x}" y="{y+30}" font-size="74" text-anchor="middle" fill="rgba(255,255,255,0.75)" stroke="rgba(0,0,0,0.5)" stroke-width="12" paint-order="stroke">{esc(d["name"])}</text>')

# region labels
for r in world["regions"]:
    x, y = r["c"]
    E.append(f'<text x="{x}" y="{y}" font-size="250" font-weight="bold" letter-spacing="10" text-anchor="middle" fill="rgba(255,255,255,0.92)" stroke="rgba(20,10,0,0.75)" stroke-width="26" paint-order="stroke" opacity="0.9">{esc(r["name"].upper())}</text>')

# ---------- title & legend ----------
LX, LY = view[0] + 260, view[1] + 180
E.append(f'<g>')
E.append(f'<text x="{LX}" y="{LY}" font-size="330" font-weight="bold" fill="#ffe9c9" stroke="rgba(0,0,0,0.8)" stroke-width="30" paint-order="stroke">МИР ПОХОДА · m1</text>')
E.append(f'<text x="{LX}" y="{LY+150}" font-size="130" fill="#f5d9a8" stroke="rgba(0,0,0,0.7)" stroke-width="14" paint-order="stroke">13 регионов · 159 округов · 158 дорог · датамайнинг ветки next-2026.12.24 (legiongame.gg)</text>')
# legend
lg_y = LY + 320
items = [
    ("#ffe08a", "округ БЕЗ флага draft (кандидат на открытие: d54, d57, d59)"),
    ("rgba(255,255,255,0.35)", "округ draft:true (закрыт сервером, closed[])"),
    ("#e8d9b0", "дороги между округами (cross.roads)"),
    ("#e33b3b", "логово босса (lair)"),
    ("#8a5a2b", "лагерь (camp)"),
    ("#e08a3c", "стаи монстров (pack: weak/mid/strong/escort/elite)"),
    ("#ffd75e", "поселения: деревня → город → столица ★"),
    ("#ff5a7a", "Престольград — главная столица (влияние 80)"),
]
for i, (col, txt) in enumerate(items):
    yy = lg_y + i * 120
    if col.startswith("rgba") or col.startswith("#e8") or col.startswith("#8a") or col.startswith("#e0") or col.startswith("#e3"):
        pass
    E.append(f'<rect x="{LX}" y="{yy-52}" width="86" height="52" fill="{col}" stroke="rgba(0,0,0,0.6)" stroke-width="6"/>')
    E.append(f'<text x="{LX+116}" y="{yy-6}" font-size="96" fill="#fff" stroke="rgba(0,0,0,0.7)" stroke-width="12" paint-order="stroke">{esc(txt)}</text>')
E.append('</g>')

# settlement kind legend right side
RX = view[0] + view[2] - 4600
RY = view[1] + 320
E.append(f'<g>')
E.append(f'<text x="{RX}" y="{RY}" font-size="150" font-weight="bold" fill="#ffe9c9" stroke="rgba(0,0,0,0.8)" stroke-width="16" paint-order="stroke">Звёзды опасности = Влияние</text>')
star_txt = "★1 — 1 · ★2 — 2 · ★3 — 3 · ★4 — 5 · ★5 — 8 · Престольград — 80"
E.append(f'<text x="{RX}" y="{RY+160}" font-size="110" fill="#fff" stroke="rgba(0,0,0,0.7)" stroke-width="12" paint-order="stroke">{esc(star_txt)}</text>')
E.append(f'<text x="{RX}" y="{RY+330}" font-size="110" fill="#fff" stroke="rgba(0,0,0,0.7)" stroke-width="12" paint-order="stroke">Предел земель канала: 6 (+1 за Ратушу 5 ур., макс 12)</text>')
E.append('</g>')

E.append('</svg>')

svg = "\n".join(E)
out = os.path.join(OUT_DIR, "world_map.svg")
with open(out, "w", encoding="utf-8") as f:
    f.write(svg)
print("SVG written:", out, f"{len(svg)/1e6:.2f} MB")