"use strict";(globalThis.rspackChunklegion_build||=[]).push([[4187],{G(e,t,a){var o=a("Jf"),r=a("K"),i=a("jC"),s=a("m"),n=a("lA"),l=a("B"),p=a("TC");a("Kz"),a("PP"),a("cs");let h=new Set(["rare","epic","legendary"]),d=(0,r.J)`<svg viewBox="0 0 16 26"><path class="rb" d="M2 0h12v24l-6-5-6 5z"/><path class="rl" d="M5 2v12"/></svg>`;class c extends i.o{static properties={hero:{attribute:!1},size:{type:Number},lamp:{type:String},pick:{type:Boolean},opened:{type:Number},pending:{attribute:!1},away:{attribute:!1},dur:{attribute:!1},paused:{type:Boolean,reflect:!0},compact:{type:Boolean,reflect:!0},mode:{type:String,reflect:!0},_items:{state:!0}};static styles=[i.o.styles,r.A`
    :host { display: block; container-type: inline-size; --sw: 124px; --sh: 86px; --art: 34px; --gap: 16px; }
    /* slots sit closer to the hero; on narrow screens (~1440) the gap is 16 so wider slots shrink less than the 110 px minimum */
    @container (min-width: 540px) { .doll { --sw: 156px; --sh: 96px; --art: 46px; --gap: 27px; } }
    .doll { display: grid; grid-template-columns: minmax(0, var(--sw)) var(--figw) minmax(0, var(--sw)); justify-content: center; gap: 0 var(--gap);
      align-items: start; }
    .side { display: grid; gap: 10px; align-content: start; }
    /* three slots on the left reach down to the pedestal: they are over it and a street lamp (z-index 1), the hero's art (2, later) stays over them */
    .side[data-side="left"] { position: relative; z-index: 2; }
    /* look: the second row on the left (blush) and the first on the right (eyes) are level with the hero's eyes (.64 of the art height), the hat row is above the
       blush. --rowp is a row with its gap, --rowc - the middle of its arrows */
    :host([mode="look"]) .side { position: relative; z-index: 4; }   /* the rows are over the torches, wings and tails of the art: it takes no clicks, but hid the arrows */
    :host([mode="look"]) .side { --rowp: 96px; --rowc: 26px; --eye: calc(var(--fpt0) + var(--arth) * .64 - var(--rowc)); --fpt0: 24px; }
    :host([mode="look"][compact]) .side { --rowp: 118px; --rowc: 51px; --fpt0: 7px; }
    :host([mode="look"]) .side[data-side="left"] { margin-top: calc(var(--eye) - var(--rowp)); }
    :host([mode="look"]) .side[data-side="right"] { margin-top: var(--eye); }
    /* slots sit lower, level with the large hero (phone unchanged) */
    :host(:not([compact]):not([mode="look"])) .side { margin-top: 50px; }
    :host(:not([compact])) .side { gap: var(--gw-side-gap, 10px); }   /* the gap between slots leaves room for a hook */
    .slot { position: relative; }
    .card { position: relative; box-sizing: border-box; display: grid; grid-template-rows: auto auto auto; justify-items: center; align-content: start;
      gap: 2px; width: 100%; min-height: var(--sh); padding: 4px 5px 5px; text-align: center;
      border: var(--gw-cell-bw, 3px) solid color-mix(in srgb, var(--rc) var(--gw-slot-mix, 100%), var(--gw-slot-mix-to, rgb(0, 0, 0)));
      border-radius: var(--gw-slot-r, var(--gw-rc)); background: var(--gw-slot, var(--gw-soft));
      box-shadow: var(--gw-slot-sh, 0 0 #0000), 0 var(--gw-slot-drop, 3px) 0 color-mix(in srgb, var(--rc) var(--gw-slot-drop-mix, 100%), var(--gw-slot-mix-to, rgb(0, 0, 0)));
      color: var(--gw-ink); font: inherit; }
    /* slot knobs: background (--gw-slot), inner shadows (--gw-slot-sh), share of the rarity color in the border and in the drop shadow
       (--gw-slot-mix, --gw-slot-drop-mix: the rest is --gw-slot-mix-to), shadow height (--gw-slot-drop). The rarity color (--rc) is set
       on the slot, so it can be mixed only here, not in channel-styles.css (no --rc there) */
    .slot { --rc: var(--gw-r-common); }
    /* a hanger hook above the slot (--gw-slot-hook is a 26×22 background image; empty: none), card shape is --gw-slot-r */
    .slot::before { content: ""; position: absolute; left: 50%; top: -24px; z-index: 2; width: 26px; height: 22px; margin-left: -13px; background: var(--gw-slot-hook, none);
      pointer-events: none; }
    :host([compact]) .slot::before { display: none; }
    .r-uncommon { --rc: var(--gw-r-uncommon); }
    .r-rare { --rc: var(--gw-r-rare); }
    .r-epic { --rc: var(--gw-r-epic); }
    .r-legendary { --rc: var(--gw-r-legendary); }
    /* slot label knobs of the style (e.g. a tape sticker on the card top edge) */
    .sl { margin-top: var(--gw-sl-y, 0); padding: var(--gw-sl-pad, 0); background: var(--gw-sl, none); clip-path: var(--gw-sl-clip, none); rotate: var(--gw-sl-tilt, 0deg);
      font: var(--gw-hdw, 400) var(--gw-sl-size, 11px)/1.2 var(--gw-hd); text-transform: uppercase; letter-spacing: var(--gw-sl-ls, .08em); color: var(--gw-on-sl, var(--gw-mute)); }
    .nm { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: 2.3em; max-width: 100%;
      font: 700 calc(12px + var(--gw-fs-up, 0px))/1.15 var(--gw-tx); color: var(--rc); overflow-wrap: anywhere; }
    .card lg-item-art, .card lg-icon { pointer-events: none; }
    /* slot picture follows the doll width (container query, no script): 46 or 34 px; the lg-item-art size on the host (CSSOM) wins */
    .card lg-item-art { --lg-art-size: var(--art) !important; }
    .card lg-icon { --lg-icon-size: var(--art); }
    .empty .card { border: var(--gw-slot-empty-bd, 2px dashed var(--gw-sep)); background: var(--gw-slot-empty, color-mix(in srgb, var(--gw-chip) 45%, transparent)); box-shadow: none; }
    .empty lg-icon { opacity: .55; color: var(--gw-mute); }
    .empty .nm { color: var(--gw-mute); font-weight: 400; }
    /* the item moved to the anvil: the slot is empty (dashed) with a label; view only */
    :host([compact]) .gone lg-icon { display: none; }   /* the narrow doll (62 px) cannot fit icon and label together: only the label stays */
    :host([compact]) .gone .away { font-size: 10px; }
    .empty .away { max-width: 100%; min-height: 2.3em; color: var(--gw-mute); font: 400 11px/1.15 var(--gw-tx); overflow-wrap: anywhere; }
    button.card { cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
    button.card:active { transform: var(--gw-press); }
    button.card[aria-expanded="true"] { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    button.card[aria-busy="true"] { opacity: .5; cursor: progress; }
    button.card[data-dragging] { opacity: .35; }
    /* drag-and-drop (bag/items.ts): the target slot is dashed, under the pointer a solid border and slightly larger */
    .slot[data-drop="ok"] .card { outline: 3px dashed var(--gw-focus); outline-offset: 2px; }
    /* while an item is dragged, slots that can wear it are highlighted and the rest are dimmed */
    .card { transition: opacity .15s; }
    :host([drag]) .slot:not([data-drop]) .card { opacity: .35; }
    :host([drag]) .slot[data-drop] .card { background: color-mix(in srgb, var(--gw-focus) 22%, var(--gw-soft)); }
    .slot[data-drop="hover"] .card { outline: 3px solid var(--gw-focus); outline-offset: 2px; transform: scale(1.05); }
    /* enhancement sits inside the cell at the left corner (stays within the window edge) */
    .en { position: absolute; left: 3px; top: 3px; z-index: 1; min-width: 24px; padding: 1px 5px; text-align: center; pointer-events: none;
      border: var(--gw-en-bd, 2px solid var(--gw-line)); border-radius: var(--gw-rt); background: var(--gw-en, var(--gw-acc)); color: var(--gw-on-en, var(--gw-on-acc));
      font: var(--gw-en-font, var(--gw-hdw, 400) calc(11px + var(--gw-fs-up, 0px))/1.2 var(--gw-hd)); }
    /* rarity ribbon: a bookmark in the rarity color with an outline and a light stripe */
    .rib { position: absolute; right: 8px; top: -3px; z-index: 1; width: 13px; height: 21px; pointer-events: none; }
    .rib svg { display: block; width: 100%; height: 100%; overflow: visible; }
    .rib .rb { fill: var(--rc); stroke: var(--gw-line); stroke-width: 2; stroke-linejoin: round; }
    .rib .rl { stroke: rgba(255, 255, 255, .6); stroke-width: 2; stroke-linecap: round; }
    :host([compact]) .rib { width: 10px; height: 16px; right: 4px; }
    /* durability bar at the slot bottom, over the card; its length is a transform */
    .dur { position: absolute; left: 8px; right: 8px; bottom: 6px; z-index: 1; height: 6px; border: 1px solid var(--gw-line); border-radius: 999px;
      background: var(--gw-card); overflow: hidden; pointer-events: none; }
    .dur i { display: block; height: 100%; background: var(--gw-acc); transform-origin: left; }
    .dur.low i { background: var(--gw-bad); }
    :host([compact]) .dur { left: 5px; right: 5px; bottom: 4px; height: 5px; }
    .fig { --fpt: 7px; position: relative; display: grid; grid-template-columns: 100%; justify-items: center; align-content: start; padding-top: var(--fpt); }   /* 100%: a pedestal wider than the column hangs over both sides; an auto column grew to it and took the hero to the right, off the lamp and the beam */
    @container (min-width: 540px) { .fig { --fpt: 24px; } }
    /* the hero art sits over the pedestal but ignores pointer events: its rect is wider than the figure and covered the arrows of the
       rows on the left (the art takes no clicks) */
    .fig lg-hero-art { position: relative; z-index: 2; margin: 0 calc((var(--figw) - var(--artw)) / 2); pointer-events: none; }
    /* light over the hero, style knobs: a beam (--gw-beam, shape --gw-beam-clip) and a light pool on the pedestal (--gw-pool); the lamp
       and the object by the pedestal are the style pictures x-lamp and x-peel (empty when the style has none) */
    .fig::before { content: ""; position: absolute; left: 50%; top: 16px; z-index: 0; width: calc(var(--figw) * 1.8); height: calc(var(--fpt) + var(--arth) * .84);
      transform: translateX(-50%); background: var(--gw-beam, none); clip-path: var(--gw-beam-clip, none); pointer-events: none; }
    .fig::after { content: ""; position: absolute; left: -30px; right: -30px; top: calc(var(--fpt) + var(--arth) * .72); z-index: 0; height: 60px;
      background: var(--gw-pool, none); pointer-events: none; }
    /* lamp place, size, layer, tilt and tilt origin (a lantern behind the hero, a torch on the left, an apse with braziers) are the
       knobs --gw-lamp-x|y|ml|w|h|z|tilt|o; the object by the pedestal uses --gw-peel-r|b|w|h|tilt; all empty keeps the plain look */
    .lamp { position: absolute; left: var(--gw-lamp-x, 50%); top: var(--gw-lamp-y, -14px); z-index: var(--gw-lamp-z, 3); --lg-icon-w: var(--gw-lamp-w, 44px);
      --lg-icon-h: var(--gw-lamp-h, 72px); margin-left: var(--gw-lamp-ml, -22px); rotate: var(--gw-lamp-tilt, 4deg); transform-origin: var(--gw-lamp-o, top center); pointer-events: none; }
    .peel { position: absolute; right: calc(var(--gw-peel-r, -34px) - var(--gw-peel-col, 0) * (var(--gap) + var(--sw))); bottom: var(--gw-peel-b, 2px); z-index: 3; --lg-icon-w: var(--gw-peel-w, 60px); --lg-icon-h: var(--gw-peel-h, 40px);
      rotate: var(--gw-peel-tilt, -6deg); pointer-events: none; }   /* a 150×130 stone in the corner: knobs --gw-peel-r|b|w|h|tilt */
    /* --gw-peel-col: 1 measures right from the right edge of the slot column instead of the hero, so the stone sits under the «Щит»
       slot and stays inside the doll at any panel width (0: the old way) */
    /* look: the slot column is taken by the rows down to the pedestal - a style with the object there hides it (--gw-look-peel: hidden) */
    :host([mode="look"]) .peel { visibility: var(--gw-look-peel, visible); }
    /* a side panel doll (attribute side: anvil, forge; the hero window has none) is 540 px wide, so the object by the pedestal must not
       cover the slots: own knobs --gw-peel-nr|nb|nw|nh (absent: as the wide one); the 150 px stone behind the pedestal is small at its edge there */
    /* in the hero window the doll is 540 px wide at 1366-1440, so the stone was wider than the slots and was cut by the panel edge, and
       a shelf overlapped the slot column; without side only when the style asks (--gw-peel-nr...; --gw-ped-slack: 0px keeps the pedestal within the gap between columns) */
    @container (max-width: 539px) {
      .peel { right: var(--gw-peel-nr, var(--gw-peel-r, -34px)); bottom: var(--gw-peel-nb, var(--gw-peel-b, 2px));
        --lg-icon-w: var(--gw-peel-nw, var(--gw-peel-w, 60px)); --lg-icon-h: var(--gw-peel-nh, var(--gw-peel-h, 40px)); }
    }
    :host([compact]) .lamp, :host([compact]) .peel { display: none; }
    /* phone: slots are 62 px squares with a picture and no labels; columns 62 | hero | 62 */
    :host([compact]) .doll { --art: 46px; grid-template-columns: 62px minmax(0, 1fr) 62px; gap: 0 8px; max-width: 360px; margin: 0 auto; }
    /* look rows need a little more width than a slot square */
    :host([compact][mode="look"]) .doll { --lw: clamp(62px, 19.5vw, 76px); grid-template-columns: var(--lw) minmax(0, 1fr) var(--lw); }
    :host([compact]) .card { height: 62px; min-height: 62px; padding: 4px; align-content: center; grid-template-rows: auto; }
    :host([compact]) .card .sl, :host([compact]) .card .nm { display: none; }
    /* an enhanced item's «+N» must not overlap the slot label: the label shifts right by the badge width */
    .slot:has(> .en) .card .sl { margin-inline-start: 30px; }
    /* pedestal sits a bit higher; width knobs: share of the hero width --gw-ped-k and a cap --gw-ped-max (a vegetable bed is wider than the hero);
       --gw-ped-lift lowers the stand (an altar where the hero stands on the upper slab) */
    .ped { position: relative; z-index: 1; margin-top: calc(var(--figw) * -.2 - 10px + var(--gw-ped-lift, 0px)); --pw: min(calc(var(--figw) * var(--gw-ped-k, 1.12)), var(--gw-ped-max, 230px)); --lg-icon-w: var(--pw); --lg-icon-h: calc(var(--pw) * 84 / 220);
      pointer-events: none; }
    /* a narrow side panel doll (side), not on phone: the pedestal is no wider than the gap between slot columns (hero plus two gaps) */
    @container (max-width: 539px) {
      :host([side]:not([compact])) .ped { --pw: min(calc(var(--figw) * var(--gw-ped-k, 1.12)), var(--gw-ped-max, 230px), calc(var(--figw) + 2 * var(--gap))); }
      :host(:not([side]):not([compact])) .ped { --pw: min(calc(var(--figw) * var(--gw-ped-k, 1.12)), var(--gw-ped-max, 230px), calc(var(--figw) + 2 * var(--gap) + var(--gw-ped-slack, 9999px))); }
    }
  `];constructor(){super(),this.hero=null,this.size=210,this.lamp="x-lamp",this.pick=!1,this.opened=0,this.pending=[],this.away=[],this.dur={},this.paused=!1,this.compact=!1,this.mode="gear",this._items=null}willUpdate(e){super.willUpdate(e),e.has("size")&&(this.style.setProperty("--figw",`${Math.round(2*this.size/3)}px`),this.style.setProperty("--artw",`${this.size}px`),this.style.setProperty("--arth",`${Math.round(this.size*p.B.h/p.B.w)}px`)),this._items||s.A().then(e=>{e&&(this._items=e)})}slotEl(e){return this.renderRoot.querySelector(`.slot[data-slot="${e}"]`)}#e(e,t){let a=e.currentTarget;this.dispatchEvent(new CustomEvent("lg-item-pick",{detail:{id:t,anchor:a},bubbles:!0,composed:!0}))}#t(e){let t=this.hero?.gear[e];if(t&&this.away.includes(t.id))return(0,r.q)`<div class="slot empty gone" data-slot=${e}><div class="card">
        <span class="sl">${n.h[e]}</span><lg-icon set="hero" name=${`slot-${e}`}></lg-icon><span class="away">на наковальне</span></div></div>`;if(!t)return(0,r.q)`<div class="slot empty" data-slot=${e}><div class="card">
        <span class="sl">${n.h[e]}</span><lg-icon set="hero" name=${`slot-${e}`}></lg-icon><span class="nm">пусто</span></div></div>`;let a=s.P(t.item),o=l.S(a?.rarity),i=a?.name??t.item,p=(0,r.q)`<span class="sl">${n.h[e]}</span><lg-item-art item=${t.item} size="46"></lg-item-art><span class="nm">${i}</span>`,c=this.pick?(0,r.q)`<button type="button" class="card" data-id=${t.id} data-drag="worn" aria-busy=${this.pending.includes(t.id)?"true":r.$}
          aria-label=${`${n.h[e]}: ${i}${t.enh>0?`, +${t.enh}`:""}`} aria-haspopup="dialog"
          aria-expanded=${this.opened===t.id?"true":"false"} @click=${e=>{this.#e(e,t.id)}}>${p}</button>`:(0,r.q)`<div class="card">${p}</div>`;return(0,r.q)`<div class=${`slot r-${o}`} data-slot=${e}>
      ${c}${t.enh>0?(0,r.q)`<b class="en" aria-hidden="true">+${t.enh}</b>`:r.$}${this.#a(t.id)}${h.has(o)?(0,r.q)`<i class="rib" aria-hidden="true">${d}</i>`:r.$}</div>`}#a(e){let t=this.dur[e];if(void 0===t)return r.$;let a=Math.max(0,Math.min(100,t))/100;return(0,r.q)`<span class=${t<=30?"dur low":"dur"} title=${`Прочность ${t} / 100`} aria-hidden="true"><i ${(0,o.K)(e=>{e instanceof HTMLElement&&(e.style.transform=`scaleX(${a})`)})}></i></span>`}render(){return(0,r.q)`<div class="doll">
      <div class="side" data-side="left">${"look"===this.mode?(0,r.q)`<slot name="l"></slot>`:n._.left.map(e=>this.#t(e))}</div>
      <div class="fig">
        <lg-icon class="lamp" set="hero" name=${this.lamp}></lg-icon>
        <lg-hero-art .hero=${this.hero} .pose=${"look"===this.mode?"wave":"battle"} size=${this.size} ?paused=${this.paused}></lg-hero-art>
        <lg-icon class="ped" set="hero" name="ped"></lg-icon>
        <lg-icon class="peel" set="hero" name="x-peel"></lg-icon>
      </div>
      <div class="side" data-side="right">${"look"===this.mode?(0,r.q)`<slot name="r"></slot>`:n._.right.map(e=>this.#t(e))}<slot name="mark"></slot></div>
    </div>`}}customElements.get("lg-hero-doll")||customElements.define("lg-hero-doll",c)},lA(e,t,a){let o=a("B").h,r=new Set(["crit","dodge","pierce","healPow"]);a.d(t,{},{$:{hp:{name:"Здоровье",text:"Сколько урона герой выдержит в бою. На нуле герой падает."},atk:{name:"Физический урон",text:"Сила ударов оружием: мечом, топором, луком. Главное для легионеров и лучников."},mag:{name:"Магический урон",text:"Сила заклинаний и лечения. Главное для магов и жрецов."},def:{name:"Броня",text:"Уменьшает физический урон: удары, когти, стрелы, камни ловушек. От магии не спасает - для неё есть сопротивление."},crit:{name:"Шанс крита",text:"Как часто удар и лечение получаются критическими - сильнее обычного."},critDmg:{name:"Сила крита",text:"Во сколько раз критический удар сильнее обычного. Здесь - прибавка от надетых вещей."},dodge:{name:"Уклонение",text:"Шанс полностью избежать физического удара. От магии не увернуться."},pierce:{name:"Пробивание",text:"Какую часть брони врага не замечают твои удары и заклинания."},healPow:{name:"Сила лечения",text:"Насколько сильнее твоё лечение. Главное для жрецов."},luck:{name:"Удача",text:"На Арене решает, кто ходит раньше: первым ходит герой с наибольшей удачей."},resist:{name:"Сопротивление",text:"Уменьшает магический урон: заклинания, яд, огонь, лёд. Как броня, только от магии."}},K:function(e,t){let a=String(Math.round((Number.isFinite(t)?t:0)*10)/10).replace(".",",");return"critDmg"===e?`+${a}%`:r.has(e)?`${a}%`:a},V:function(e){let t=Math.max(1,Math.ceil(e/6e4)),a=Math.floor(t/60);return a?`${a} ч${t%60?` ${t%60} мин`:""}`:`${t} мин`},_:{left:["helmet","armor","trinket"],right:["weapon","shield"]},h:o,i:[{key:"crit",ru:"Шанс крита"},{key:"critDmg",ru:"Сила крита"},{key:"dodge",ru:"Уклонение"},{key:"pierce",ru:"Пробивание"},{key:"healPow",ru:"Сила лечения"},{key:"luck",ru:"Удача"},{key:"resist",ru:"Сопротивление"}],m:[{key:"hp",ru:"ХП"},{key:"atk",ru:"Физ. урон"},{key:"mag",ru:"Маг. урон"},{key:"def",ru:"Броня"}]})}}]);