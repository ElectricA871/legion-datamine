"use strict";(globalThis.rspackChunklegion_build||=[]).push([[941],{OY(t,e,a){var s=a("K"),o=a("jC"),r=a("tGU");a("PP"),a("U9");class i extends o.o{static properties={item:{type:String},tid:{type:Number},name:{type:String},max:{type:Number},value:{type:Number},price:{type:Number},heading:{type:String},ok:{type:String},removable:{type:Boolean},free:{type:Boolean},cap:{type:String},all:{type:String},_v:{state:!0}};static styles=[o.o.styles,s.A`
    :host { position: fixed; inset: 0; z-index: 50; display: grid; place-items: center; padding: 12px; }
    .back { position: absolute; inset: 0; background: rgba(0, 0, 0, .55); }
    .box { position: relative; display: grid; gap: 12px; width: min(380px, 100%); box-sizing: border-box; padding: 16px; border: 3px solid var(--gw-line);
      border-radius: var(--gw-rc); background: var(--gw-panel-pat, none), var(--gw-card); box-shadow: 0 8px 0 rgba(0, 0, 0, .35); color: var(--gw-ink); }
    h3 { margin: 0; font: var(--gw-hdw, 400) 20px/1.2 var(--gw-hd); color: var(--gw-title); text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }
    .it { display: grid; grid-template-columns: 64px minmax(0, 1fr); align-items: center; gap: 12px; }
    .it .ic { display: grid; place-items: center; width: 64px; height: 64px; box-sizing: border-box; border: 3px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-slot, var(--gw-soft)); }
    .it b { font: 700 16px/1.25 var(--gw-tx); overflow-wrap: anywhere; }
    .it small { display: block; color: var(--gw-mute); font: 600 14px/1.3 var(--gw-tx); }
    .num { display: grid; grid-template-columns: repeat(2, 48px) minmax(0, 1fr) repeat(2, 48px); gap: 6px; }
    .num button, .all { min-height: 48px; padding: 0; cursor: pointer; border: 2px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-soft); color: var(--gw-ink);
      font: 800 15px/1 var(--gw-tx); }
    .num button:disabled { opacity: .45; cursor: default; }
    input { min-width: 0; min-height: 48px; padding: 0 8px; text-align: center; border: 2px solid var(--gw-line); border-radius: var(--gw-rb); background: var(--gw-in); color: var(--gw-on-in);
      font: 800 20px/1 var(--gw-tx); font-variant-numeric: tabular-nums; }
    input { -moz-appearance: textfield; appearance: textfield; }
    input::-webkit-inner-spin-button, input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
    input:focus-visible, .num button:focus-visible, .all:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    .all { width: 100%; }
    .tot { display: flex; align-items: center; justify-content: space-between; gap: 10px; font: 700 15px/1.2 var(--gw-tx); color: var(--gw-mute); --lg-coin-size: 20px; }
    .tot lg-coins { font: var(--gw-hdw, 400) 18px/1 var(--gw-num, var(--gw-hd)); color: var(--gw-ink); }
    .acts { display: flex; flex-wrap: wrap; gap: 8px; }
    .acts .btn { flex: 1 1 auto; min-height: 48px; }
    .btn:disabled { opacity: .5; cursor: default; }
    /* phone: a bottom sheet, full width */
    @media (max-width: 480px) { :host { place-items: end stretch; padding: 0; } .box { width: 100%; border-radius: var(--gw-rc) var(--gw-rc) 0 0; padding: 16px 14px 20px; } }
  `];constructor(){super(),this.item="",this.tid=0,this.name="",this.max=1,this.value=1,this.price=0,this.heading="Сколько?",this.ok="Готово",this.removable=!1,this.free=!1,this.cap="В стопке",this.all="Всё",this._v=1}get #t(){return+!this.removable}willUpdate(t){(t.has("value")||t.has("max"))&&(this._v=r.x(String(this.value),this.max,this.#t))}firstUpdated(){let t=this.renderRoot.querySelector("input");t?.focus(),t?.select()}#e(t){this._v=Math.min(this.max,Math.max(this.#t,t));let e=this.renderRoot.querySelector("input");e&&(e.value=String(this._v))}#a(t){let e=t.target,a=r.x(e.value,this.max,this.#t);this._v=a,null!==a&&e.value!==String(a)&&(e.value=String(a))}#s(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}#o(){null!==this._v&&this.#s("lg-qty-ok",{n:this._v})}#r=t=>{"Escape"===t.key?(t.stopPropagation(),t.preventDefault(),this.#s("lg-qty-cancel")):"Enter"===t.key&&"INPUT"===t.target.tagName&&(t.preventDefault(),this.#o())};render(){let t=this._v,e=(e,a)=>(0,s.q)`<button type="button" aria-label=${`${a} ${Math.abs(e)}`}
      ?disabled=${null===t||(e<0?t<=this.#t:t>=this.max)} @click=${()=>{this.#e((t??0)+e)}}>${e>0?`+${e}`:`-${-e}`}</button>`;return(0,s.q)`<div class="back" @click=${()=>{this.#s("lg-qty-cancel")}}></div>
      <div class="box" role="dialog" aria-modal="true" aria-labelledby="h" @keydown=${this.#r}>
        <h3 id="h">${this.heading}</h3>
        <div class="it"><span class="ic" data-drag=${this.tid?"qty":s.$} data-id=${this.tid||s.$}><lg-item-art item=${this.item} size="52"></lg-item-art></span><span><b>${this.name}</b><small>${this.cap}: ${this.max}</small></span></div>
        <div class="num">${e(-5,"Меньше на")}${e(-1,"Меньше на")}
          <input type="number" inputmode="numeric" min=${this.#t} max=${this.max} step="1" .value=${String(t??"")} aria-label="Сколько" @input=${t=>{this.#a(t)}}>
          ${e(1,"Больше на")}${e(5,"Больше на")}</div>
        <button class="all" type="button" @click=${()=>{this.#e(this.max)}}>${this.all} (${this.max})</button>
        ${this.free?s.$:(0,s.q)`<div class="tot"><span>${t?`${t} шт. за`:"Итого"}</span><lg-coins short .n=${(t??0)*this.price}></lg-coins></div>`}
        <div class="acts">
          <button class="btn" type="button" ?disabled=${null===t||0===t&&!this.removable} @click=${()=>{0===t?this.#s("lg-qty-remove"):this.#o()}}>${0===t?"Убрать":this.ok}</button>
          ${this.removable?(0,s.q)`<button class="btn bad" type="button" @click=${()=>{this.#s("lg-qty-remove")}}>Убрать</button>`:s.$}
          <button class="btn ghost" type="button" @click=${()=>{this.#s("lg-qty-cancel")}}>Отмена</button>
        </div>
      </div>`}}customElements.get("lg-shop-qty")||customElements.define("lg-shop-qty",i)},UJ(t,e,a){a.r(e),a.d(e,{LGStoreWindow:()=>tP});var s=a("K"),o=a("IV"),r=a("jC"),i=a("Y"),l=a("bV"),n=a("ft"),p=a("xa"),d=a("y"),h=a("P"),c=a("R9"),g=a("m"),f=a("r7"),k=a("Jr"),w=a("VO"),b=a("B"),v=a("tGU"),u=a("D"),x=a("Fd");let $=t=>1e3+1e3*Math.max(0,Math.trunc(t)),m="Кладовщик",M={hello:["Сдаёшь или забираешь? Тут всё посчитано.","Заходи. Полки скрипят, но держат.","Склад открыт. Мыши уже оплачены."],put:["Положил - записал.","На полку. Пыль за мой счёт.","Целее будет."],take:["Бери, твоё. Расписываться не надо.","Забирай. Место свободно.","Смотри не урони по дороге."],grow:["Новые полки! Пахнет свежей доской.","Ещё пять мест. Барахла не убавится."],poor:["Полки денег стоят. Приходи с монетой.","Сначала монеты, потом полки."],idle:["Тридцать одна, тридцать две… сбился.","Кто-то опять сдал сырую рыбу.","Тишина. Только мыши шуршат."]},y=new Set(["put","take","grow","poor"]);var H=a("G1"),V=a("g3");function Z(t,e,a=1){let s,o,r,i=12*a,l=18*a,n=9*a;return`M${t+i} ${e}H${t}V${e+n}H${t+i}V${e+l}H${t}`+(s=t+17*a,`M${s} ${e+l}V${e}H${s+i}V${e+n}H${s}`)+(o=t+34*a,`M${o} ${e}H${o+i}V${e+l}H${o}ZM${o+7*a} ${e+13*a}L${o+14*a} ${e+21*a}`)+(r=t+51*a,`M${r} ${e+l}V${e}H${r+i}V${e+n}H${r}M${r+5*a} ${e+n}L${r+i} ${e+l}`)}function L(t,e,a){let s=a/100;return`M${t-4*s} ${e}L${t-8*s} ${e-12*s}C${t-30*s} ${e-40*s} ${t-28*s} ${e-70*s} ${t-12*s} ${e-80*s}L${t-8*s} ${e-96*s}H${t+8*s}L${t+12*s} ${e-80*s}C${t+28*s} ${e-70*s} ${t+30*s} ${e-40*s} ${t+8*s} ${e-12*s}L${t+4*s} ${e}Z`}function _(t,e,a){let s=.9*a;return`M${t-a/2} ${e}C${t-a/2-4} ${e-.6*s} ${t-.3*a} ${e-s} ${t-.12*a} ${e-s}L${t-.2*a} ${e-s-10}H${t+.2*a}L${t+.12*a} ${e-s}C${t+.3*a} ${e-s} ${t+a/2+4} ${e-.6*s} ${t+a/2} ${e}Z`}let C={id:"legion",top:V.p(t=>{let e=t/90,a=Math.round(34*e),s="",o="",r="";for(let i=0;i<2600;i+=120)s+=`M${i+10} ${t}V${a+22*e}A50 ${(t-a)*.7} 0 0 1 ${i+120-10} ${a+22*e}V${t}Z`,o+=`M${i+60-8*e} ${a}h${16*e}l${-3*e} ${14*e}h${-10*e}Z`,r+=`M${i} 0V${a}M${i+60} 0V${.5*a}`;return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="stone" x="0" y="0" width="2600" height="${t}"></rect><path class="joint" d="${r}M0 ${.5*a}H2600"></path>
    <path class="arch" d="${s}"></path><path class="key" d="${o}"></path><path class="rim" d="M0 ${a}H2600"></path></svg>`}),wall:V.O(()=>{let t=(t,e)=>`M${t} 520V190A${(e-t)/2} ${(e-t)/2} 0 0 1 ${e} 190V520Z`,e="";for(let t=0,a=30;a<520;t++,a+=34)e+=`M0 ${a}H340`+Array.from({length:5},(e,s)=>`M${(t%2?34:68)+68*s} ${a-34}V${a}`).join("");return`<svg class="wall" viewBox="0 0 340 520" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path class="blk" d="${e}"></path>
    <path class="niche" d="${t(14,156)}"></path><path class="vous" d="M10 190A75 75 0 0 1 160 190"></path>
    <path class="niche" d="${t(176,330)}"></path><path class="vous" d="M172 190A81 81 0 0 1 334 190"></path>
    <path class="amph" d="${L(46,520,120)+L(92,520,140)+L(132,520,110)}"></path>
    <path class="aband" d="M28 440H64M70 430H114M116 446H148"></path>
    <path class="sack" d="${_(206,520,70)+_(272,520,74)+_(236,456,62)}"></path>
    <path class="tie" d="M188 446H224M252 448H292M222 390H250"></path>
    <path class="pole" d="M168 34V160"></path><path class="vex" d="M120 44H216V120L168 108L120 120Z"></path>
    <path class="fr" d="M120 120L168 108L216 120"></path><path class="spqr" d="${Z(134,62,.9)}"></path><path class="knob" d="${V.n(168,30,6)}"></path>
    <path class="brk" d="M300 150H320V160H300Z M310 160V176"></path><path class="lamp" d="M292 180H330C330 194 320 198 311 198C302 198 292 194 292 180Z"></path>
    <path class="flame" d="M311 162C305 170 306 178 311 180C316 178 317 170 311 162Z"></path><path class="glow" d="${V.n(311,172,26)}"></path></svg>`}),rackTop:V.O(()=>`<svg class="rtop" viewBox="0 0 600 48" preserveAspectRatio="none" aria-hidden="true">
    <path class="beam" d="M0 18H600V48H0Z"></path><path class="grain" d="M0 28H600M0 38H600"></path>
    <path class="brk" d="M8 18L22 4H52L38 18ZM592 18L578 4H548L562 18Z"></path>
    <path class="riv" d="${V.n(16,33,4)+V.n(584,33,4)+V.n(150,33,3)+V.n(450,33,3)}"></path>
    <path class="card" d="M248 6H352V44H248Z"></path><path class="stamp" d="${Z(267,14,.9)}"></path></svg>`),chestTop:V.O(()=>`<svg class="ctop" viewBox="0 0 500 40" preserveAspectRatio="none" aria-hidden="true">
    <path class="lid" d="M0 40V22C0 10 10 4 22 4H478C490 4 500 10 500 22V40Z"></path>
    <path class="band" d="M60 4V40M440 4V40M0 30H500"></path><path class="lock" d="M232 12H268V40H232Z"></path><path class="key" d="${V.n(250,24,4)}M249 26h2v8h-2Z"></path></svg>`),desk:V.O(()=>`<svg class="dtop" viewBox="0 0 220 96" aria-hidden="true">
    <path class="post" d="M58 96V22M44 96H72"></path><path class="arm" d="M18 28L98 16"></path><path class="knob" d="${V.n(58,22,5)}"></path>
    <path class="str" d="M18 28L8 62M18 28L28 62M98 16L88 52M98 16L108 52"></path>
    <path class="pan" d="M2 62H34C32 72 26 76 18 76C10 76 4 72 2 62ZM82 52H114C112 62 106 66 98 66C90 66 84 62 82 52Z"></path>
    <path class="wt" d="M90 44h16v8h-16Z"></path>
    <path class="book" d="M120 96L126 70H166L172 74L178 70H218L214 96Z"></path><path class="page" d="M128 72H166V92H124ZM178 72H216L212 92H178Z"></path>
    <path class="ln" d="M132 77H160M131 81H160M130 85H158M182 77H210M182 81H208M182 85H206"></path>
    <path class="quill" d="M196 88L214 36C218 44 216 56 204 72Z"></path><path class="qs" d="M196 88L210 50"></path></svg>`),coinChest:V.O(()=>`<svg class="coin" viewBox="0 0 64 52" aria-hidden="true">
    <path class="gold" d="${V.n(20,16,7)+V.n(32,12,7)+V.n(44,16,7)+V.n(26,20,6)+V.n(38,20,6)}"></path>
    <path class="box" d="M4 22H60V50H4Z"></path><path class="band" d="M4 30H60M16 22V50M48 22V50"></path>
    <path class="lid" d="M2 22L8 6H22L18 22Z"></path><path class="lock" d="M27 30h10v10h-10Z"></path></svg>`),deskFront:V.O(()=>`<svg class="dfront" viewBox="0 0 340 50" preserveAspectRatio="none" aria-hidden="true">
    <path class="pan" d="M10 8h98v34H10ZM121 8h98v34H121ZM232 8h98v34H232Z"></path>
    <path class="riv" d="${[22,96,133,207,244,318].map(t=>V.n(t,14,3)+V.n(t,36,3)).join("")}"></path>
    <path class="emb" d="${Z(36,16,.6)+Z(147,16,.6)+Z(258,16,.6)}"></path></svg>`),css:`
    .room { --gw-st-wall: #2a221c; --gw-st-floor: #3a3028; --gw-st-rack: #1c1410; --gw-st-post: #6b4a2e; --gw-st-plank: #8a6038; --gw-st-plank-edge: #4a3020;
      --gw-st-chest: #1e1612; --gw-st-chest-line: #5a3a24; --gw-st-plate: #f2e4c4; --gw-on-st-plate: #2b1d14; --gw-st-trim: #e8c77d;
      --gw-st-desk: #5a3a24; --gw-st-desk-top: #7a5434; --gw-st-panel: #1e1612; --gw-st-ore: #3a2c22; --gw-st-bubble: #fff6dc; --gw-on-st-bubble: #2b1d14;
      background: radial-gradient(ellipse 30% 34% at 86% 40%, rgba(255, 170, 60, .12), transparent 70%),
        repeating-linear-gradient(0deg, rgba(0, 0, 0, .22) 0 3px, transparent 3px 46px), repeating-linear-gradient(90deg, rgba(0, 0, 0, .12) 0 3px, transparent 3px 110px), #2a221c; }
    .room::after { background: repeating-linear-gradient(90deg, #3a3028 0 80px, #443930 80px 160px); box-shadow: inset 0 4px 0 #120c0a; }
    svg.top .stone { fill: #8a7c68; } svg.top .joint { stroke: #5e5244; stroke-width: 2; } svg.top .rim { stroke: #120c0a; stroke-width: 4; }
    svg.top .arch { fill: #2a221c; stroke: #120c0a; stroke-width: 3; } svg.top .key { fill: #b3a385; stroke: #120c0a; stroke-width: 2; }

    svg.wall .blk { stroke: rgba(0, 0, 0, .28); stroke-width: 2; fill: none; }
    svg.wall .niche { fill: #1a140f; stroke: #120c0a; stroke-width: 3; } svg.wall .vous { fill: none; stroke: #8a7c68; stroke-width: 12; stroke-dasharray: 16 3; }
    svg.wall .amph { fill: #b5613a; stroke: #120c0a; stroke-width: 3; stroke-linejoin: round; } svg.wall .aband { stroke: #6e3418; stroke-width: 4; }
    svg.wall .sack { fill: #c9ab78; stroke: #120c0a; stroke-width: 3; stroke-linejoin: round; } svg.wall .tie { stroke: #7a5a34; stroke-width: 3; }
    svg.wall .pole { stroke: #6b4a2e; stroke-width: 6; stroke-linecap: round; } svg.wall .knob { fill: #e8c77d; stroke: #120c0a; stroke-width: 1.5; }
    svg.wall .vex { fill: #9e1f2e; stroke: #120c0a; stroke-width: 3; stroke-linejoin: round; } svg.wall .fr { fill: none; stroke: #e8c77d; stroke-width: 4; stroke-dasharray: 3 3; }
    svg.wall .spqr { fill: none; stroke: #e8c77d; stroke-width: 3; stroke-linejoin: round; }
    svg.wall .brk { fill: #5d6670; stroke: #120c0a; stroke-width: 2; } svg.wall .lamp { fill: #b5613a; stroke: #120c0a; stroke-width: 2.5; }
    svg.wall .flame { fill: #ffc84a; transform-box: fill-box; transform-origin: 50% 100%; animation: st-flick 1s ease-in-out infinite alternate; }
    svg.wall .glow { fill: #ffb030; opacity: .16; animation: st-glow 2.4s ease-in-out infinite; }
    @keyframes st-flick { 0% { transform: scale(.9, .82); } 100% { transform: scale(1.06, 1.1); } }
    @keyframes st-glow { 0%, 100% { opacity: .1; } 50% { opacity: .22; } }
    :host([paused]) svg.wall .flame, :host([paused]) svg.wall .glow { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg.wall .flame, svg.wall .glow { animation: none; } }

    .rack { border-color: #6b4a2e; background: linear-gradient(rgba(0, 0, 0, .35), transparent 60px), #1c1410; box-shadow: inset 0 0 0 3px #120c0a, 0 6px 0 rgba(0, 0, 0, .45); }
    svg.rtop .beam { fill: #6b4a2e; stroke: #120c0a; stroke-width: 3; vector-effect: non-scaling-stroke; } svg.rtop .grain { stroke: #4a3020; stroke-width: 2; vector-effect: non-scaling-stroke; }
    svg.rtop .brk, svg.rtop .riv { fill: #5d6670; stroke: #120c0a; stroke-width: 2; vector-effect: non-scaling-stroke; }
    svg.rtop .card { fill: #c9ab78; stroke: #120c0a; stroke-width: 2.5; vector-effect: non-scaling-stroke; }
    svg.rtop .stamp { fill: none; stroke: #9e1f2e; stroke-width: 3; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
    /* crates of light pine: two dark slats, the rarity color is the crate rim */
    .rack lg-hero-bag { --bag-no: #4a3020; --bag-en-tsh: 0 0 2px #000, 0 0 2px #000, 0 0 3px #000, 0 0 4px #000; --gw-cell: linear-gradient(to bottom, transparent 0 31%, rgba(0, 0, 0, .14) 31% 34%, transparent 34% 66%, rgba(0, 0, 0, .14) 66% 69%, transparent 69%), #c9a06a;
      --gw-cell-common: #7a5434; --gw-cell-r: 4px; --gw-cell-sh: 0 3px 0 rgba(0, 0, 0, .45);
      --gw-cell-empty: rgba(0, 0, 0, .3); --gw-cell-empty-bd: 2px dashed rgba(201, 171, 120, .22); }

    .chest { border-color: #5a3a24; background: linear-gradient(rgba(0, 0, 0, .3), transparent 50px), #1e1612; box-shadow: inset 0 0 0 3px #120c0a, inset 0 0 0 9px #7a5434, 0 6px 0 rgba(0, 0, 0, .45); }
    svg.ctop .lid { fill: #7a5434; stroke: #120c0a; stroke-width: 3; vector-effect: non-scaling-stroke; } svg.ctop .band { stroke: #5d6670; stroke-width: 6; vector-effect: non-scaling-stroke; }
    svg.ctop .lock { fill: #c9973a; stroke: #120c0a; stroke-width: 2; vector-effect: non-scaling-stroke; } svg.ctop .key { fill: #120c0a; }

    .desk { border-color: #120c0a; background: #5a3a24; }
    svg.dtop .post, svg.dtop .arm { stroke: #c9973a; stroke-width: 5; stroke-linecap: round; } svg.dtop .knob { fill: #e8c77d; stroke: #120c0a; stroke-width: 2; }
    svg.dtop .str { stroke: #8a6a3a; stroke-width: 1.5; } svg.dtop .pan { fill: #c9973a; stroke: #120c0a; stroke-width: 2.5; } svg.dtop .wt { fill: #5d6670; stroke: #120c0a; stroke-width: 2; }
    svg.dtop .book { fill: #7a2a1e; stroke: #120c0a; stroke-width: 2.5; stroke-linejoin: round; } svg.dtop .page { fill: #f2e4c4; stroke: #120c0a; stroke-width: 1.5; }
    svg.dtop .ln { stroke: #8a7a60; stroke-width: 1.5; } svg.dtop .quill { fill: #f6f0e0; stroke: #120c0a; stroke-width: 2; } svg.dtop .qs { stroke: #120c0a; stroke-width: 1.5; }
    svg.coin .gold { fill: #f2c94c; stroke: #7a5414; stroke-width: 2; } svg.coin .box { fill: #6b4a2e; stroke: #120c0a; stroke-width: 3; }
    svg.coin .band { stroke: #5d6670; stroke-width: 4; } svg.coin .lid { fill: #7a5434; stroke: #120c0a; stroke-width: 2.5; stroke-linejoin: round; }
    svg.coin .lock { fill: #c9973a; stroke: #120c0a; stroke-width: 2; }
    svg.dfront .pan { fill: #432c1a; stroke: #120c0a; stroke-width: 2; vector-effect: non-scaling-stroke; }
    svg.dfront .riv { fill: #c9973a; stroke: #120c0a; stroke-width: 1; vector-effect: non-scaling-stroke; }
    svg.dfront .emb { fill: none; stroke: #c9973a; stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
  `};function q(t,e,a){return`M${t-6*a} ${e+4*a}C${t-7*a} ${e-2*a} ${t+7*a} ${e-2*a} ${t+6*a} ${e+4*a}C${t+5*a} ${e+8*a} ${t-5*a} ${e+8*a} ${t-6*a} ${e+4*a}Z`+V.n(t-7.5*a,e-3*a,2.3*a)+V.n(t-2.6*a,e-7*a,2.3*a)+V.n(t+2.6*a,e-7*a,2.3*a)+V.n(t+7.5*a,e-3*a,2.3*a)}function j(t,e,a){let s=.32*a;return`M${t} ${e}C${t+.25*a} ${e-s} ${t+.6*a} ${e-s} ${t+.78*a} ${e}L${t+a} ${e-.8*s}V${e+.8*s}L${t+.78*a} ${e}C${t+.6*a} ${e+s} ${t+.25*a} ${e+s} ${t} ${e}Z`}let z={id:"cats",top:V.p(t=>{let e=t-24,a=t/90,s="",o="",r="";for(let t=0,o=30;o<2600;t++,o+=96)s+=q(o,e*(t%2?.64:.32),a);for(let a=0;a<2600;a+=56)o+=`M${a} ${e}H${a+56}A28 ${t-6-e} 0 0 1 ${a} ${e}Z`,r+=V.n(a+28,e+6,3);return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="cv" x="0" y="0" width="2600" height="${e}"></rect><path class="paws" d="${s}"></path>
    <path class="lace" d="M0 ${e-5}H2600"></path><path class="lobe" d="${o}"></path><path class="dot" d="${r}"></path></svg>`}),wall:V.O(()=>{let t=(t,e,a,s)=>`M${t} ${e}h${a}v${-s}h${-a}Z`,e="";for(let t=0;t<6;t++)e+=j(20+52*t,52+t%2*8,34);return`<svg class="wall" viewBox="0 0 340 520" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path class="str" d="M0 40Q170 80 340 40"></path><path class="gfish" d="${e}"></path>
    <path class="shelf" d="M6 150H334V162H6ZM6 300H334V312H6Z"></path><path class="brk" d="M30 162l14 18V162ZM310 162l-14 18V162ZM30 312l14 18V312ZM310 312l-14 18V312Z"></path>
    <path class="crate" d="${t(16,150,74,46)+t(96,150,62,40)+t(18,300,70,44)}"></path>
    <path class="slat" d="M16 120H90M96 126H158M18 270H88"></path>
    <path class="fishc" d="${j(28,136,22)+j(58,132,22)+j(108,140,20)+j(30,286,22)+j(58,282,20)}"></path>
    <path class="jar" d="M176 150V108C176 100 184 98 192 98H206C214 98 222 100 222 108V150ZM232 150V116C232 110 238 108 244 108H256C262 108 268 110 268 116V150Z"></path>
    <path class="lidj" d="M180 92H218V100H180ZM236 102H264V110H236Z"></path><path class="treat" d="${V.n(190,128,6)+V.n(204,136,6)+V.n(198,118,5)+V.n(244,132,5)+V.n(256,124,5)}"></path>
    <path class="yarn" d="${V.n(118,282,18)+V.n(152,286,14)+V.n(296,132,16)}"></path>
    <path class="yl" d="M104 272Q118 290 134 276M142 278Q152 292 164 282M284 124Q296 140 310 128"></path>
    <path class="bask" d="M200 300V262H320V300Z"></path><path class="weave" d="M200 272H320M200 286H320M224 262V300M248 262V300M272 262V300M296 262V300"></path>
    <path class="yarn" d="${V.n(222,254,12)+V.n(250,250,13)}"></path>
    <path class="sbask" d="M150 520C150 470 300 470 300 520Z"></path><path class="sweave" d="M158 500H292M170 486H280"></path>
    <g class="cat"><path class="body" d="M168 482C170 448 200 436 230 438C262 440 284 452 284 480Z"></path>
      <path class="head" d="M180 470C172 446 180 432 196 430L202 416L210 430L222 430L230 416L234 432C246 440 244 464 232 474Z"></path>
      <path class="eye" d="M196 452q6 4 12 0M216 452q6 4 12 0"></path><path class="tail" d="M282 476C300 470 304 452 292 444"></path></g>
    <path class="zz" d="M244 404h10l-10 10h10M258 388h8l-8 8h8"></path></svg>`}),rackTop:V.O(()=>`<svg class="rtop" viewBox="0 0 600 48" preserveAspectRatio="none" aria-hidden="true">
    <path class="beam" d="M0 16H600V48H0Z"></path><path class="lace" d="M0 44H600"></path>
    <path class="dots" d="${Array.from({length:20},(t,e)=>V.n(15+30*e,30,3)).join("")}"></path>
    <path class="card" d="M262 2H338V46H262Z"></path><path class="stamp" d="${q(300,26,1.7)}"></path></svg>`),chestTop:V.O(()=>`<svg class="ctop" viewBox="0 0 500 40" preserveAspectRatio="none" aria-hidden="true">
    <path class="lid" d="M0 40V22C0 10 10 4 22 4H478C490 4 500 10 500 22V40Z"></path>
    <path class="weave" d="M0 16H500M0 28H500"></path><path class="bow" d="M250 20L222 6V34ZM250 20L278 6V34Z"></path><path class="knot" d="${V.n(250,20,6)}"></path></svg>`),desk:V.O(()=>`<svg class="dtop" viewBox="0 0 220 96" aria-hidden="true">
    <path class="post" d="M58 96V22M44 96H72"></path><path class="arm" d="M18 28L98 16"></path><path class="knob" d="${q(58,20,.8)}"></path>
    <path class="str" d="M18 28L8 62M18 28L28 62M98 16L88 52M98 16L108 52"></path>
    <path class="pan" d="M2 62H34C32 72 26 76 18 76C10 76 4 72 2 62ZM82 52H114C112 62 106 66 98 66C90 66 84 62 82 52Z"></path>
    <path class="fsh" d="${j(4,58,28)}"></path><path class="yarnd" d="${V.n(98,44,9)}"></path>
    <path class="book" d="M120 96L126 70H166L172 74L178 70H218L214 96Z"></path><path class="page" d="M128 72H166V92H124ZM178 72H216L212 92H178Z"></path>
    <path class="ln" d="M132 77H160M131 81H160M130 85H158"></path><path class="pp" d="${q(196,83,.75)}"></path></svg>`),coinChest:V.O(()=>`<svg class="coin" viewBox="0 0 64 52" aria-hidden="true">
    <path class="gold" d="${V.n(20,16,7)+V.n(32,12,7)+V.n(44,16,7)+V.n(26,20,6)+V.n(38,20,6)}"></path>
    <path class="box" d="M4 22H60V50H4Z"></path><path class="band" d="M4 30H60"></path>
    <path class="ear" d="M6 22L12 10L20 22ZM44 22L52 10L58 22Z"></path><path class="lock" d="${q(32,40,.8)}"></path></svg>`),deskFront:V.O(()=>`<svg class="dfront" viewBox="0 0 340 50" preserveAspectRatio="none" aria-hidden="true">
    <path class="pan" d="M10 8h98v34H10ZM121 8h98v34H121ZM232 8h98v34H232Z"></path>
    <path class="emb" d="${q(59,26,1.1)+q(170,26,1.1)+q(281,26,1.1)}"></path></svg>`),css:`
    .room { --gw-st-wall: #2e1c24; --gw-st-floor: #3e2a30; --gw-st-rack: #24141a; --gw-st-post: #d77a9a; --gw-st-plank: #e7a3ba; --gw-st-plank-edge: #a85475;
      --gw-st-chest: #24141a; --gw-st-chest-line: #c99a62; --gw-st-plate: #fff0e6; --gw-on-st-plate: #2b1d18; --gw-st-trim: #ffc2d4;
      --gw-st-desk: #b0607e; --gw-st-desk-top: #e7a3ba; --gw-st-panel: #24141a; --gw-st-ore: #3e2a30; --gw-st-bubble: #fff4ec; --gw-on-st-bubble: #2b1d18;
      background: radial-gradient(circle at 20px 20px, rgba(255, 194, 212, .07) 0 6px, transparent 7px) 0 0 / 60px 60px, #2e1c24; }
    .room::after { background: repeating-linear-gradient(90deg, #3e2a30 0 60px, #4a3238 60px 120px); box-shadow: inset 0 4px 0 #2b1d18; }
    svg.top .cv { fill: #d77a9a; } svg.top .paws { fill: #f2b2c6; opacity: .8; } svg.top .lace { stroke: #fff0e6; stroke-width: 4; stroke-dasharray: 2 5; }
    svg.top .lobe { fill: #fff0e6; stroke: #2b1d18; stroke-width: 2; } svg.top .dot { fill: #d77a9a; }

    svg.wall .str { fill: none; stroke: #ffc2d4; stroke-width: 2.5; } svg.wall .gfish { fill: #7ec8e3; stroke: #2b1d18; stroke-width: 2; }
    svg.wall .gfish { transform-origin: 50% 0; animation: st-sway 4s ease-in-out infinite; }
    svg.wall .shelf { fill: #e7a3ba; stroke: #2b1d18; stroke-width: 2.5; } svg.wall .brk { fill: #a85475; stroke: #2b1d18; stroke-width: 2; }
    svg.wall .crate { fill: #e8cfa4; stroke: #2b1d18; stroke-width: 2.5; } svg.wall .slat { stroke: #b89668; stroke-width: 2; }
    svg.wall .fishc { fill: #7ec8e3; stroke: #2b1d18; stroke-width: 1.8; }
    svg.wall .jar { fill: rgba(255, 255, 255, .16); stroke: #2b1d18; stroke-width: 2.5; } svg.wall .lidj { fill: #d77a9a; stroke: #2b1d18; stroke-width: 2; }
    svg.wall .treat { fill: #c98a4a; stroke: #2b1d18; stroke-width: 1.5; }
    svg.wall .yarn { fill: #b98ae0; stroke: #2b1d18; stroke-width: 2; } svg.wall .yl { fill: none; stroke: #e4cdf6; stroke-width: 2; }
    svg.wall .bask, svg.wall .sbask { fill: #c99a62; stroke: #2b1d18; stroke-width: 2.5; } svg.wall .weave, svg.wall .sweave { fill: none; stroke: #8a6232; stroke-width: 2; }
    svg.wall .cat .body, svg.wall .cat .head { fill: #f0a050; stroke: #2b1d18; stroke-width: 2.5; stroke-linejoin: round; }
    svg.wall .cat .eye, svg.wall .cat .tail { fill: none; stroke: #2b1d18; stroke-width: 2.5; stroke-linecap: round; }
    svg.wall .cat { transform-box: fill-box; transform-origin: 50% 100%; animation: st-breathe 3.6s ease-in-out infinite; }
    svg.wall .zz { fill: none; stroke: #fff0e6; stroke-width: 2.5; stroke-linejoin: round; animation: st-zz 3.6s ease-in-out infinite; }
    @keyframes st-sway { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(1.2deg); } }
    @keyframes st-breathe { 0%, 100% { transform: scale(1, 1); } 50% { transform: scale(1.015, 1.04); } }
    @keyframes st-zz { 0%, 100% { opacity: .2; } 50% { opacity: 1; } }
    :host([paused]) svg.wall .gfish, :host([paused]) svg.wall .cat, :host([paused]) svg.wall .zz { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg.wall .gfish, svg.wall .cat, svg.wall .zz { animation: none; } }

    .rack { border-color: #d77a9a; background: linear-gradient(rgba(0, 0, 0, .3), transparent 60px), #24141a; box-shadow: inset 0 0 0 3px #2b1d18, 0 6px 0 rgba(0, 0, 0, .45); }
    svg.rtop .beam { fill: #d77a9a; stroke: #2b1d18; stroke-width: 3; vector-effect: non-scaling-stroke; } svg.rtop .lace { stroke: #fff0e6; stroke-width: 3; stroke-dasharray: 2 4; vector-effect: non-scaling-stroke; }
    svg.rtop .dots { fill: #f2b2c6; } svg.rtop .card { fill: #fff0e6; stroke: #2b1d18; stroke-width: 2.5; vector-effect: non-scaling-stroke; }
    svg.rtop .stamp { fill: #d77a9a; stroke: #2b1d18; stroke-width: 1; vector-effect: non-scaling-stroke; }
    /* crates of cream wood with a blue fish slat, the rarity color is the crate rim */
    .rack lg-hero-bag { --bag-no: #7a3a54; --bag-en-tsh: none; --gw-cell: linear-gradient(to bottom, transparent 0 74%, rgba(126, 200, 227, .35) 74% 80%, transparent 80%), linear-gradient(to bottom, transparent 0 40%, rgba(0, 0, 0, .1) 40% 43%, transparent 43%), #ecd3aa;
      --gw-cell-common: #b0607e; --gw-cell-r: 8px; --gw-cell-sh: 0 3px 0 rgba(0, 0, 0, .45);
      --gw-cell-empty: rgba(0, 0, 0, .28); --gw-cell-empty-bd: 2px dashed rgba(255, 194, 212, .25); }

    .chest { border-color: #c99a62; background: repeating-linear-gradient(90deg, rgba(201, 154, 98, .06) 0 6px, transparent 6px 14px), #24141a;
      box-shadow: inset 0 0 0 3px #2b1d18, inset 0 0 0 9px #8a6232, 0 6px 0 rgba(0, 0, 0, .45); }
    svg.ctop .lid { fill: #c99a62; stroke: #2b1d18; stroke-width: 3; vector-effect: non-scaling-stroke; } svg.ctop .weave { stroke: #8a6232; stroke-width: 2; vector-effect: non-scaling-stroke; }
    svg.ctop .bow { fill: #d77a9a; stroke: #2b1d18; stroke-width: 2; vector-effect: non-scaling-stroke; } svg.ctop .knot { fill: #a85475; stroke: #2b1d18; stroke-width: 2; vector-effect: non-scaling-stroke; }

    .desk { border-color: #2b1d18; background: #b0607e; }
    svg.dtop .post, svg.dtop .arm { stroke: #e8c77d; stroke-width: 5; stroke-linecap: round; } svg.dtop .knob { fill: #d77a9a; stroke: #2b1d18; stroke-width: 1; }
    svg.dtop .str { stroke: #a8885a; stroke-width: 1.5; } svg.dtop .pan { fill: #e8c77d; stroke: #2b1d18; stroke-width: 2.5; }
    svg.dtop .fsh { fill: #7ec8e3; stroke: #2b1d18; stroke-width: 2; } svg.dtop .yarnd { fill: #b98ae0; stroke: #2b1d18; stroke-width: 2; }
    svg.dtop .book { fill: #d77a9a; stroke: #2b1d18; stroke-width: 2.5; stroke-linejoin: round; } svg.dtop .page { fill: #fff0e6; stroke: #2b1d18; stroke-width: 1.5; }
    svg.dtop .ln { stroke: #b89a8a; stroke-width: 1.5; } svg.dtop .pp { fill: #d77a9a; }
    svg.coin .gold { fill: #f2c94c; stroke: #7a5414; stroke-width: 2; } svg.coin .box { fill: #f2b2c6; stroke: #2b1d18; stroke-width: 3; }
    svg.coin .band { stroke: #d77a9a; stroke-width: 4; } svg.coin .ear { fill: #f2b2c6; stroke: #2b1d18; stroke-width: 2.5; stroke-linejoin: round; } svg.coin .lock { fill: #a85475; }
    svg.dfront .pan { fill: #fff0e6; stroke: #2b1d18; stroke-width: 2; vector-effect: non-scaling-stroke; } svg.dfront .emb { fill: #d77a9a; }
  `},S=t=>t.toFixed(1);function R(t,e,a){return`M${S(t)} ${S(e)}Q${S(t+.2*a)} ${S(e+.62*a)} ${S(t+a)} ${S(e+.42*a)}Q${S(t+.38*a)} ${S(e+.36*a)} ${S(t+.08*a)} ${S(e-.06*a)}Z`}function B(t,e,a){return R(t-2*a,e,18*a)+R(t,e+3*a,20*a)+R(t-8*a,e+2*a,17*a)}function A(t,e,a){let s=.85*a;return`M${S(t-a/2)} ${S(e)}C${S(t-a/2-4)} ${S(e-.6*s)} ${S(t-.3*a)} ${S(e-s)} ${S(t-.12*a)} ${S(e-s)}L${S(t-.22*a)} ${S(e-s-10)}H${S(t+.22*a)}L${S(t+.12*a)} ${S(e-s)}C${S(t+.3*a)} ${S(e-s)} ${S(t+a/2+4)} ${S(e-.6*s)} ${S(t+a/2)} ${S(e)}Z`}function P(t,e,a,s,o){let r="";for(let i=t+o/2;i<e-4;i+=o)r+=`M${S(i)} ${S(a-s/2)}V${S(a+s/2)}`;return{pole:`M${S(t)} ${S(a-s/2)}H${S(e)}V${S(a+s/2)}H${S(t)}Z`,node:r}}let O={id:"monkeys",top:V.p(t=>{let e=t/90,a=Math.round(.34*t),s=15*e,o="",r="",i="",l="",n="",p="",d="",h="";for(let t=0,r=-20;r<2600;t++,r+=46)o+=V.V(r,a-.2*s,-Math.PI/2+(t%2?.5:-.4),26*e+t%3*4*e,9*e);for(let t=140;t<2600;t+=230)r+=`M${t} ${S(a-s/2+3*e)}q8 ${S(.4*s)} 0 ${S(s-6*e)}`;for(let t=0,o=30;o<2600;t++,o+=120){let r=Math.PI/2+(t%2?.55:-.45),n=(t%3==1?46:36)*e;t%2?i+=V.V(o,a+s/2-2,r,n,11*e):l+=V.V(o,a+s/2-2,r,n,11*e)}for(let t=0;t<2600;t+=300)n+=`M${t} ${S(a+s/2)}Q${t+150} ${S(a+s/2+30*e)} ${t+300} ${S(a+s/2)}`,p+=V.V(t+90,a+s/2+16*e,2.2,12*e,5*e)+V.V(t+210,a+s/2+17*e,.9,12*e,5*e);for(let t=90;t<2600;t+=360)d+=`M${t} ${S(a+s/2)}V${S(a+s/2+12*e)}`,h+=B(t,a+s/2+12*e,1.1*e);return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="can" x="0" y="0" width="2600" height="${S(a)}"></rect><path class="moss" d="${o}"></path>
    <g class="sway"><path class="lv" d="${i}"></path><path class="lv2" d="${l}"></path></g>
    <rect class="br" x="0" y="${S(a-s/2)}" width="2600" height="${S(s)}"></rect><path class="knot" d="${r}"></path>
    <path class="vine" d="${n}"></path><path class="vl" d="${p}"></path><path class="cord" d="${d}"></path><path class="ban" d="${h}"></path></svg>`}),wall:V.O(()=>{let t=P(4,336,214,12,56),e=P(4,150,340,10,48),a="";for(let t=128;t<186;t+=10)a+=`M${t} 178V210`;let s="";for(let t=1;t<6;t++)s+=`M${S(250-13*t)} ${20+22*t}Q250 ${S(32+26*t)} ${S(250+13*t)} ${20+22*t}`;for(let t of[-40,-20,0,20,40])s+=`M250 20Q${250+1.2*t} 90 ${250+1.05*t} 140`;return`<svg class="wall" viewBox="0 0 340 520" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path class="ring" d="M8 0Q40 260 8 520M30 0Q70 260 30 520M332 0Q300 260 332 520M310 0Q276 240 316 520"></path>
    <path class="crate" d="M18 208V164H104V208Z"></path><path class="slat" d="M18 178H104M18 194H104"></path>
    <path class="bnn" d="${B(40,152,1.3)+B(76,150,1.2)}"></path>
    <path class="bask" d="M122 208L118 176H192L188 208Z"></path><path class="weave" d="${a}M120 188H190M121 198H189"></path>
    <path class="coco" d="${V.n(222,196,12)+V.n(248,198,10)+V.n(234,178,10)+V.n(300,194,14)}"></path>
    <path class="eye" d="${V.n(218,192,1.8)+V.n(226,192,1.8)+V.n(296,189,2)+V.n(305,189,2)}"></path>
    <path class="pole" d="${t.pole+e.pole}"></path><path class="node" d="${t.node+e.node}"></path>
    <path class="lash" d="M20 206l10 16M30 206l-10 16M310 206l10 16M320 206l-10 16M20 334l10 12M30 334l-10 12M126 334l10 12M136 334l-10 12"></path>
    <path class="pot" d="M24 334V302H66V334ZM78 334L74 306H124L120 334Z"></path><path class="weave" d="M74 316H124M76 326H122M24 314H66"></path>
    <path class="mng" d="${V.n(38,296,8)+V.n(52,298,8)+V.n(92,300,7)+V.n(106,300,7)}"></path>
    <path class="peg" d="M242 8H258V22H242Z"></path>
    <g class="net"><path class="fruit" d="${V.n(238,108,13)+V.n(262,112,12)}"></path><path class="mng" d="${V.n(250,126,11)+V.n(234,130,8)}"></path>
      <path class="bnn" d="${B(246,76,1.3)}"></path><path class="mesh" d="${s}"></path></g>
    <path class="sack" d="${A(42,520,74)+A(112,520,64)+A(72,456,58)}"></path>
    <path class="tie" d="M28 444H56M98 460H126M60 390H84"></path>
    <path class="ccut" d="${V.n(150,508,12)}"></path><path class="cin" d="${V.n(150,508,7)}"></path></svg>`}),rackTop:V.O(()=>{let t=P(0,600,30,20,60);return`<svg class="rtop" viewBox="0 0 600 48" preserveAspectRatio="none" aria-hidden="true">
    <path class="pole" d="${t.pole}"></path><path class="node" d="${t.node}"></path>
    <path class="lash" d="M20 18l10 24M30 18l-10 24M570 18l10 24M580 18l-10 24"></path>
    <path class="leaf" d="${V.V(110,22,2.9,60,12)+V.V(490,22,.25,60,12)}"></path>
    <path class="plq" d="M254 2H346L340 46H260Z"></path><path class="stamp" d="${B(300,12,1.25)}"></path></svg>`}),chestTop:V.O(()=>`<svg class="ctop" viewBox="0 0 500 40" preserveAspectRatio="none" aria-hidden="true">
    <path class="lid" d="M0 40V20C0 9 10 4 22 4H478C490 4 500 9 500 20V40Z"></path>
    <path class="weave" d="M0 16H500M0 28H500"></path><path class="band" d="M0 34H500"></path>
    <path class="leaf" d="${V.V(250,20,Math.PI,40,9)+V.V(250,20,0,40,9)}"></path><path class="knot" d="${V.n(250,20,6)}"></path></svg>`),desk:V.O(()=>`<svg class="dtop" viewBox="0 0 220 96" aria-hidden="true">
    <path class="bam" d="M54 96V22H62V96ZM16 26L98 14L99 20L17 32Z"></path><path class="bn" d="M54 60H62M54 40H62M40 24L41 30M78 18L79 24"></path>
    <path class="base" d="M40 96V90H76V96Z"></path>
    <path class="str" d="M18 30L8 62M18 30L28 62M98 18L88 52M98 18L108 52"></path>
    <path class="pan" d="M2 62H34C32 72 26 77 18 77C10 77 4 72 2 62ZM82 52H114C112 62 106 67 98 67C90 67 84 62 82 52Z"></path>
    <path class="bnn" d="${R(6,50,22)}"></path><path class="coco" d="${V.n(98,44,9)}"></path><path class="eye" d="${V.n(95,42,1.5)+V.n(101,42,1.5)}"></path>
    <path class="book" d="M120 96L124 70Q146 62 168 72Q170 74 172 72Q194 62 218 70L214 96Q192 88 170 96Q148 88 120 96Z"></path>
    <path class="rib" d="M170 72V96"></path><path class="ln" d="M130 78Q148 72 164 80M128 84Q146 78 163 86M127 90Q144 84 162 92M178 80Q194 72 210 78M178 86Q194 79 209 84"></path></svg>`),coinChest:V.O(()=>`<svg class="coin" viewBox="0 0 64 52" aria-hidden="true">
    <path class="gold" d="${V.n(20,20,7)+V.n(32,16,7)+V.n(44,20,7)+V.n(26,24,6)+V.n(38,24,6)}"></path>
    <path class="shell" d="M4 24H60C60 40 48 50 32 50C16 50 4 40 4 24Z"></path><path class="hair" d="M12 32l4 6M22 36l2 7M34 38l0 7M44 36l-2 7M52 32l-4 6"></path>
    <path class="rim" d="M4 24H60"></path></svg>`),deskFront:V.O(()=>`<svg class="dfront" viewBox="0 0 340 50" preserveAspectRatio="none" aria-hidden="true">
    <path class="pan" d="M10 8h98v34H10ZM121 8h98v34H121ZM232 8h98v34H232Z"></path>
    <path class="emb" d="${B(60,17,1)+B(171,17,1)+B(282,17,1)}"></path></svg>`),css:`
    .room { --gw-st-wall: #3a2816; --gw-st-floor: #4e3620; --gw-st-rack: #1f160c; --gw-st-post: #a8b450; --gw-st-plank: #b8c25a; --gw-st-plank-edge: #5e6a22;
      --gw-st-chest: #1f160c; --gw-st-chest-line: #c9a256; --gw-st-plate: #f3e6c4; --gw-on-st-plate: #2a1a12; --gw-st-trim: #ffd84a;
      --gw-st-desk: #6e4a32; --gw-st-desk-top: #8f6a3c; --gw-st-panel: #1f160c; --gw-st-ore: #3a2816; --gw-st-bubble: #fff6dc; --gw-on-st-bubble: #2a1a12;
      background: radial-gradient(ellipse 60% 70% at 50% 55%, rgba(255, 200, 110, .1), transparent 75%),
        repeating-radial-gradient(ellipse 120% 90% at 50% 110%, rgba(0, 0, 0, .18) 0 3px, transparent 3px 44px), #3a2816; }
    .room::after { background: repeating-linear-gradient(90deg, #4e3620 0 52px, #45301c 52px 104px); box-shadow: inset 0 4px 0 #2a1a12; }
    svg.top .can { fill: #1f3a1c; } svg.top .moss { fill: #2f5a2a; stroke: #2a1a12; stroke-width: 1.2; }
    svg.top .br { fill: #6e4a32; stroke: #2a1a12; stroke-width: 2.5; } svg.top .knot { fill: none; stroke: #4a2f1e; stroke-width: 2.5; }
    svg.top .lv { fill: #3f8a3e; stroke: #2a1a12; stroke-width: 1.5; } svg.top .lv2 { fill: #2f7034; stroke: #2a1a12; stroke-width: 1.5; }
    svg.top .vine { fill: none; stroke: #3c5a22; stroke-width: 3; stroke-linecap: round; } svg.top .vl { fill: #4f8a36; stroke: #2a1a12; stroke-width: 1; }
    svg.top .cord { stroke: #2a1a12; stroke-width: 1.8; } svg.top .ban { fill: #ffd84a; stroke: #2a1a12; stroke-width: 1.4; stroke-linejoin: round; }
    svg.top .sway { transform-origin: 50% 30%; animation: mk-sway 5s ease-in-out infinite; }

    svg.wall .ring { fill: none; stroke: rgba(0, 0, 0, .24); stroke-width: 4; }
    svg.wall .crate { fill: #d9b878; stroke: #2a1a12; stroke-width: 2.5; } svg.wall .slat { stroke: #8a6a3a; stroke-width: 2; }
    svg.wall .bnn { fill: #ffd84a; stroke: #2a1a12; stroke-width: 1.6; stroke-linejoin: round; }
    svg.wall .bask, svg.wall .pot { fill: #c9a256; stroke: #2a1a12; stroke-width: 2.5; stroke-linejoin: round; }
    svg.wall .weave { fill: none; stroke: #8a6232; stroke-width: 1.8; }
    svg.wall .coco, svg.wall .ccut { fill: #6e4a32; stroke: #2a1a12; stroke-width: 2.5; } svg.wall .eye { fill: #2a1a12; } svg.wall .cin { fill: #f3e6c4; }
    svg.wall .pole { fill: #a8b450; stroke: #2a1a12; stroke-width: 2.5; } svg.wall .node { stroke: #4e5a1e; stroke-width: 3; }
    svg.wall .lash { stroke: #7a5232; stroke-width: 3; stroke-linecap: round; }
    svg.wall .mng { fill: #f08a2a; stroke: #2a1a12; stroke-width: 2; } svg.wall .fruit { fill: #c8322a; stroke: #2a1a12; stroke-width: 2; }
    svg.wall .peg { fill: #6e4a32; stroke: #2a1a12; stroke-width: 2.5; }
    svg.wall .mesh { fill: none; stroke: #e2c98e; stroke-width: 2; stroke-linecap: round; }
    svg.wall .net { transform-box: view-box; transform-origin: 250px 20px; animation: mk-net 4.4s ease-in-out infinite; }
    svg.wall .sack { fill: #b89a62; stroke: #2a1a12; stroke-width: 2.5; stroke-linejoin: round; } svg.wall .tie { stroke: #6e4a32; stroke-width: 3; stroke-linecap: round; }
    @keyframes mk-sway { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(.25deg); } }
    @keyframes mk-net { 0%, 100% { transform: rotate(-2deg); } 50% { transform: rotate(2deg); } }
    :host([paused]) svg.top .sway, :host([paused]) svg.wall .net { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg.top .sway, svg.wall .net { animation: none; } }

    .rack { border-color: #a8b450; background: linear-gradient(rgba(0, 0, 0, .32), transparent 60px), #1f160c; box-shadow: inset 0 0 0 3px #2a1a12, 0 6px 0 rgba(0, 0, 0, .45); }
    svg.rtop .pole { fill: #a8b450; stroke: #2a1a12; stroke-width: 2.5; vector-effect: non-scaling-stroke; }
    svg.rtop .node { stroke: #4e5a1e; stroke-width: 3; vector-effect: non-scaling-stroke; } svg.rtop .lash { stroke: #7a5232; stroke-width: 3; vector-effect: non-scaling-stroke; }
    svg.rtop .leaf { fill: #3f8a3e; stroke: #2a1a12; stroke-width: 1.5; vector-effect: non-scaling-stroke; }
    svg.rtop .plq { fill: #8a5a34; stroke: #2a1a12; stroke-width: 2.5; vector-effect: non-scaling-stroke; }
    svg.rtop .stamp { fill: #ffd84a; stroke: #2a1a12; stroke-width: 1.2; vector-effect: non-scaling-stroke; }
    /* banana crates of pale wood with a green slat, the rarity color is the crate rim */
    .rack lg-hero-bag { --bag-no: #6e4a32; --bag-en-tsh: 0 0 2px #000, 0 0 2px #000, 0 0 3px #000, 0 0 4px #000; --gw-cell: linear-gradient(to bottom, transparent 0 74%, rgba(80, 140, 60, .32) 74% 80%, transparent 80%), linear-gradient(to bottom, transparent 0 40%, rgba(0, 0, 0, .1) 40% 43%, transparent 43%), #e2c690;
      --gw-cell-common: #8a5a34; --gw-cell-r: 6px; --gw-cell-sh: 0 3px 0 rgba(0, 0, 0, .45);
      --gw-cell-empty: rgba(0, 0, 0, .3); --gw-cell-empty-bd: 2px dashed rgba(168, 180, 80, .3); }

    .chest { border-color: #c9a256; background: repeating-linear-gradient(90deg, rgba(201, 162, 86, .07) 0 6px, transparent 6px 14px), #1f160c;
      box-shadow: inset 0 0 0 3px #2a1a12, inset 0 0 0 9px #8a6232, 0 6px 0 rgba(0, 0, 0, .45); }
    svg.ctop .lid { fill: #c9a256; stroke: #2a1a12; stroke-width: 3; vector-effect: non-scaling-stroke; } svg.ctop .weave { stroke: #8a6232; stroke-width: 2; vector-effect: non-scaling-stroke; }
    svg.ctop .band { stroke: #a8b450; stroke-width: 3; vector-effect: non-scaling-stroke; }
    svg.ctop .leaf { fill: #3f8a3e; stroke: #2a1a12; stroke-width: 1.5; vector-effect: non-scaling-stroke; } svg.ctop .knot { fill: #6e4a32; stroke: #2a1a12; stroke-width: 2; vector-effect: non-scaling-stroke; }

    .desk { border-color: #2a1a12; background: #6e4a32; }
    svg.dtop .bam { fill: #a8b450; stroke: #2a1a12; stroke-width: 2; stroke-linejoin: round; } svg.dtop .bn { stroke: #4e5a1e; stroke-width: 2; }
    svg.dtop .base { fill: #8a5a34; stroke: #2a1a12; stroke-width: 2; }
    svg.dtop .str { stroke: #c9a256; stroke-width: 1.5; } svg.dtop .pan { fill: #6e4a32; stroke: #2a1a12; stroke-width: 2.5; }
    svg.dtop .bnn { fill: #ffd84a; stroke: #2a1a12; stroke-width: 1.6; stroke-linejoin: round; }
    svg.dtop .coco { fill: #8a5a34; stroke: #2a1a12; stroke-width: 2; } svg.dtop .eye { fill: #2a1a12; }
    svg.dtop .book { fill: #4f9a42; stroke: #2a1a12; stroke-width: 2.5; stroke-linejoin: round; } svg.dtop .rib { stroke: #2f6a2a; stroke-width: 2.5; }
    svg.dtop .ln { fill: none; stroke: #c8e6a0; stroke-width: 1.5; }
    svg.coin .gold { fill: #ffd84a; stroke: #7a5414; stroke-width: 2; } svg.coin .shell { fill: #6e4a32; stroke: #2a1a12; stroke-width: 3; }
    svg.coin .hair { stroke: #a87a4e; stroke-width: 1.6; stroke-linecap: round; } svg.coin .rim { stroke: #f3e6c4; stroke-width: 3; }
    svg.dfront .pan { fill: #5a3a26; stroke: #2a1a12; stroke-width: 2; vector-effect: non-scaling-stroke; }
    svg.dfront .emb { fill: #ffd84a; stroke: #2a1a12; stroke-width: 1; vector-effect: non-scaling-stroke; }
  `},Q=t=>t.toFixed(1);function T(t,e,a){return`M${Q(t)} ${Q(e-1.5*a)}C${Q(t+.3*a)} ${Q(e-.8*a)} ${Q(t+1.2*a)} ${Q(e-.6*a)} ${Q(t+1.1*a)} ${Q(e+.2*a)}C${Q(t+a)} ${Q(e+a)} ${Q(t-a)} ${Q(e+a)} ${Q(t-1.1*a)} ${Q(e+.2*a)}C${Q(t-1.2*a)} ${Q(e-.6*a)} ${Q(t-.3*a)} ${Q(e-.8*a)} ${Q(t)} ${Q(e-1.5*a)}Z`}function E(t,e,a){return`M${Q(t-.4*a)} ${Q(e-.7*a)}Q${Q(t-.7*a)} ${Q(e+.2*a)} ${Q(t-.3*a)} ${Q(e+.7*a)}M${Q(t+.4*a)} ${Q(e-.7*a)}Q${Q(t+.7*a)} ${Q(e+.2*a)} ${Q(t+.3*a)} ${Q(e+.7*a)}`}function Y(t,e,a,s){let o=`M${t} ${e}`,r="",i="",l=1.9*s,n=Math.max(1,Math.floor((a-e-1.6*s)/l));for(let a=0;a<n;a++)o+=`L${Q(t+(a%2?-2:2))} ${Q(e+(a+.5)*l)}`;for(let a=0;a<n;a++){let o=t+(a%2?-(.85*s):.85*s),n=e+1.6*s+a*l;r+=T(o,n,s),i+=E(o,n,s)}let p=e+1.6*s+n*l-.6*s;return{twine:o,bulbs:r+=T(t,p,s),lines:i+=E(t,p,s)}}function G(t,e,a,s){let o=e-s;return{glass:`M${t} ${e}V${o+10}Q${t} ${o+4} ${t+6} ${o+4}H${t+a-6}Q${t+a} ${o+4} ${t+a} ${o+10}V${e}Z`,lid:`M${t+3} ${o+4}V${o-3}H${t+a-3}V${o+4}Z`}}function F(t,e,a,s){return{root:`M${Q(t-s)} ${Q(e)}Q${Q(t-.8*s)} ${Q(e+.6*a)} ${Q(t)} ${Q(e+a)}Q${Q(t+.8*s)} ${Q(e+.6*a)} ${Q(t+s)} ${Q(e)}Z`,tops:`M${Q(t)} ${Q(e)}L${Q(t-1.2*s)} ${Q(e-2*s)}M${Q(t)} ${Q(e)}V${Q(e-2.4*s)}M${Q(t)} ${Q(e)}L${Q(t+1.2*s)} ${Q(e-2*s)}`}}let I={id:"veggies",top:V.p(t=>{let e=t/90,a=Math.round(26*e),s=t-4,o=6.5*e,r="",i="",l="",n="",p="",d="",h="",c="",g="",f="",k="";for(let t=0,s=0;s<2600;t++,s+=120){let o=`M${s} 0H${s+120}V${a}H${s}Z`;t%2?i+=o:r+=o,l+=V.n(s+10,.3*a,2.2*e)+V.n(s+10,.72*a,2.2*e)}for(let t=0,r=60;r<2600;t++,r+=100){if(t%3==2){for(let t of(n+=`M${r} ${a}V${a+6*e}`,[.38,.5,.62]))k+=V.V(r,a+6*e,Math.PI*t,26*e,4.5*e);continue}let i=Y(r,a,s,o);t%3==0?(p+=i.twine,d+=i.bulbs,h+=i.lines):(c+=i.twine,g+=i.bulbs,f+=i.lines)}return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="pa" d="${r}"></path><path class="pb" d="${i}"></path><path class="nail" d="${l}"></path>
    <path class="straw" d="M0 ${a-2}H2600"></path><path class="hook" d="${n}"></path><path class="herb" d="${k}"></path>
    <g class="braids"><path class="twine" d="${p+c}"></path><path class="onion" d="${d}"></path><path class="orib" d="${h}"></path>
    <path class="garlic" d="${g}"></path><path class="grib" d="${f}"></path></g></svg>`}),wall:V.O(()=>{let t=[G(168,158,44,56),G(298,158,30,46),G(14,250,40,50)],e=[G(222,158,30,38),G(260,158,30,38),G(62,250,28,34)],a=Y(200,0,92,7),s=Y(318,0,78,6.5),o=V.n(118,232,18);for(let t of[-.9,-.5,-.1,.3])o+=V.V(118,236,Math.PI*t-Math.PI/2,22,9);let r=[[22,512,9,7],[44,516,8,6],[128,514,9,6],[150,516,7,5]].map(([t,e,a,s])=>`M${t-a} ${e}A${a} ${s} 0 1 0 ${t+a} ${e}A${a} ${s} 0 1 0 ${t-a} ${e}Z`).join(""),i=V.n(250,452,13)+V.n(280,448,12)+V.n(308,454,13),l="";for(let t of[250,280,308])l+=V.V(t,440,-(.6*Math.PI),18,5)+V.V(t,440,-(.4*Math.PI),16,5);return`<svg class="wall" viewBox="0 0 340 520" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path class="hook" d="M200 0V4M318 0V4"></path>
    <g class="sway"><path class="twine" d="${a.twine}"></path><path class="onion" d="${a.bulbs}"></path><path class="orib" d="${a.lines}"></path></g>
    <g class="sway s2"><path class="twine" d="${s.twine}"></path><path class="garlic" d="${s.bulbs}"></path><path class="grib" d="${s.lines}"></path></g>
    <path class="shelf" d="M160 158H336V170H160ZM4 250H150V262H4Z"></path><path class="brk" d="M176 170l14 16V170ZM320 170l-14 16V170ZM18 262l14 16V262ZM136 262l-14 16V262Z"></path>
    <path class="brine" d="M170 158V118H210V158ZM300 158V120H326V158ZM16 250V210H52V250Z"></path><path class="pick" d="M176 150V118M186 152V114M196 150V120M204 151V116M305 150V122M314 152V118M321 150V124M22 242V210M32 244V206M42 242V212"></path>
    <path class="jam" d="M224 158V130H250V158ZM262 158V130H288V158ZM64 250V226H88V250Z"></path>
    <path class="glass" d="${[...t,...e].map(t=>t.glass).join("")}"></path><path class="shine" d="M174 150V124M228 152V136M266 152V136M304 150V128M20 242V216M68 244V230"></path>
    <path class="lid" d="${t.map(t=>t.lid).join("")}"></path>
    <path class="cloth" d="M219 124L222 112H252L255 124ZM257 124L260 112H290L293 124ZM59 220L62 208H90L93 220Z"></path><path class="tie" d="M221 118H253M259 118H291M61 214H91"></path>
    <path class="cab" d="${o}"></path><path class="cabv" d="M118 216V246M108 222Q114 236 110 246M128 222Q122 236 126 246"></path>
    <path class="sack" d="M8 520C2 470 10 430 24 414L18 400H66L60 414C76 430 84 470 78 520ZM64 520C58 478 68 446 82 434L78 422H124L118 434C134 446 142 478 136 520Z"></path>
    <path class="sackt" d="M20 412H64M80 432H122"></path><path class="patch" d="M30 460h22v22H30Z"></path><path class="stitch" d="M30 460h22v22H30ZM92 470l28 4M94 480l26 4"></path>
    <path class="pot" d="${r}"></path><path class="eye" d="M20 510h2M46 514h2M126 512h2M150 514h1"></path>
    <path class="lf" d="${l}"></path><path class="beet" d="${i}"></path>
    <path class="crate" d="M232 520V458H334V520Z"></path><path class="slat" d="M232 478H334M232 500H334M246 458V520M320 458V520"></path></svg>`}),rackTop:V.O(()=>{let t=F(300,14,26,6);return`<svg class="rtop" viewBox="0 0 600 48" preserveAspectRatio="none" aria-hidden="true">
    <path class="beam" d="M0 16H600V48H0Z"></path><path class="grain" d="M0 28H230M370 28H600M40 38H200M400 38H560"></path>
    <path class="nail" d="${[20,120,220,380,480,580].map(t=>V.n(t,32,3)).join("")}"></path>
    <path class="card" d="M262 2H338V46H262Z"></path><path class="stitch" d="M267 7H333V41H267Z"></path>
    <path class="tops" d="${t.tops}"></path><path class="stamp" d="${t.root}"></path></svg>`}),chestTop:V.O(()=>`<svg class="ctop" viewBox="0 0 500 40" preserveAspectRatio="none" aria-hidden="true">
    <path class="lid" d="M0 40V20Q0 6 14 6H486Q500 6 500 20V40Z"></path><path class="slat" d="M0 20H500M0 31H500"></path>
    <path class="nail" d="${[12,140,360,488].map(t=>V.n(t,26,2.5)).join("")}"></path>
    <path class="rope" d="M226 14Q250 -4 274 14"></path><path class="tag" d="M200 12H300V34H200Z"></path>
    <path class="lf" d="${V.V(250,23,Math.PI,18,6)+V.V(250,23,0,18,6)}"></path></svg>`),desk:V.O(()=>{let t=V.V(194,80,-(.8*Math.PI),12,4)+V.V(194,80,-(.2*Math.PI),12,4);return`<svg class="dtop" viewBox="0 0 220 96" aria-hidden="true">
    <path class="base" d="M42 96L48 88H70L76 96Z"></path><path class="post" d="M59 90V22"></path><path class="arm" d="M18 30L100 22"></path>
    <path class="knob" d="${V.n(59,22,5)}"></path>
    <path class="str" d="M18 30L8 64M18 30L28 64M100 22L90 56M100 22L110 56"></path>
    <path class="pan" d="M2 64H34C32 74 26 78 18 78C10 78 4 74 2 64ZM84 56H116C114 66 108 70 100 70C92 70 86 66 84 56Z"></path>
    <path class="tom" d="${V.n(18,56,9)}"></path><path class="lf" d="${V.V(18,47,-(.85*Math.PI),9,3)+V.V(18,47,-(.15*Math.PI),9,3)}"></path>
    <path class="wt" d="M90 56V48H100V56ZM101 56V44H111V56Z"></path>
    <path class="book" d="M120 96L126 70H166L172 74L178 70H218L214 96Z"></path><path class="page" d="M128 72H166V92H124ZM178 72H216L212 92H178Z"></path>
    <path class="ln" d="M132 77H160M131 81H160M130 85H158M129 89H150"></path>
    <path class="soil" d="M184 88Q194 82 204 88Z"></path><path class="sprout" d="M194 86V80"></path><path class="lf" d="${t}"></path>
    <path class="pkt" d="M146 96L150 58H174L172 96Z"></path><path class="pkw" d="M152 64H170V76H151Z"></path>
    <path class="seed" d="${V.n(156,84,1.6)+V.n(162,88,1.6)+V.n(166,82,1.6)}"></path></svg>`}),coinChest:V.O(()=>`<svg class="coin" viewBox="0 0 64 52" aria-hidden="true">
    <path class="gold" d="${V.n(20,16,7)+V.n(32,12,7)+V.n(44,16,7)+V.n(26,20,6)+V.n(38,20,6)}"></path>
    <path class="bask" d="M4 22H60L54 50H10Z"></path><path class="weave" d="M5 30H59M7 40H57M18 22L20 50M32 22V50M46 22L44 50"></path>
    <path class="rim" d="M2 20H62V26H2Z"></path><path class="lf" d="${V.V(52,30,.15*Math.PI,14,5)}"></path></svg>`),deskFront:V.O(()=>{let t="",e="";for(let a of[59,170,281]){let s=F(a,18,22,6);t+=s.root,e+=s.tops}return`<svg class="dfront" viewBox="0 0 340 50" preserveAspectRatio="none" aria-hidden="true">
    <path class="pan" d="M10 8h98v34H10ZM121 8h98v34H121ZM232 8h98v34H232Z"></path>
    <path class="nail" d="${[18,100,129,211,240,322].map(t=>V.n(t,14,2.5)+V.n(t,36,2.5)).join("")}"></path>
    <path class="tops" d="${e}"></path><path class="emb" d="${t}"></path></svg>`}),css:`
    .room { --gw-st-wall: #33261a; --gw-st-floor: #4a3826; --gw-st-rack: #22190f; --gw-st-post: #8a6038; --gw-st-plank: #b8915c; --gw-st-plank-edge: #6e4c2a;
      --gw-st-chest: #22190f; --gw-st-chest-line: #a8784a; --gw-st-plate: #f5ecd6; --gw-on-st-plate: #2b2118; --gw-st-trim: #9ad06a;
      --gw-st-desk: #7a5434; --gw-st-desk-top: #a8784a; --gw-st-panel: #22190f; --gw-st-ore: #4a3826; --gw-st-bubble: #fff4dc; --gw-on-st-bubble: #2b2118;
      background: radial-gradient(ellipse 34% 30% at 50% 30%, rgba(255, 200, 110, .07), transparent 70%),
        repeating-linear-gradient(0deg, rgba(255, 230, 180, .025) 0 2px, transparent 2px 7px),
        repeating-linear-gradient(90deg, rgba(0, 0, 0, .24) 0 3px, transparent 3px 70px, rgba(0, 0, 0, .1) 70px 72px, transparent 72px 130px), #33261a; }
    .room::after { background: radial-gradient(circle at 30% 40%, rgba(0, 0, 0, .18) 0 3px, transparent 4px) 0 0 / 46px 22px,
      repeating-linear-gradient(115deg, rgba(232, 200, 110, .14) 0 2px, transparent 2px 11px), #4a3826; box-shadow: inset 0 4px 0 #2b2118; }

    svg.top .pa { fill: #8a6038; } svg.top .pb { fill: #7a5434; } svg.top .nail { fill: #5e5a52; }
    svg.top .straw { stroke: #e0c070; stroke-width: 4; stroke-dasharray: 6 3; } svg.top .hook { stroke: #c9a56a; stroke-width: 2.5; }
    svg .twine { fill: none; stroke: #d8b468; stroke-width: 3; stroke-linejoin: round; }
    svg .onion { fill: #c97a32; stroke: #2b2118; stroke-width: 1.6; stroke-linejoin: round; } svg .orib { fill: none; stroke: #8a4a18; stroke-width: 1.2; }
    svg .garlic { fill: #f2e6cc; stroke: #2b2118; stroke-width: 1.6; stroke-linejoin: round; } svg .grib { fill: none; stroke: #b8a07a; stroke-width: 1.2; }
    svg.top .herb { fill: #6ab040; stroke: #2b2118; stroke-width: 1.2; stroke-linejoin: round; }
    svg.wall .sway { transform-box: fill-box; transform-origin: 50% 0; animation: st-sway 5s ease-in-out infinite; }
    svg.wall .sway.s2 { animation-delay: -2s; }

    svg.wall .hook { stroke: #c9a56a; stroke-width: 3; }
    svg.wall .shelf { fill: #a8784a; stroke: #2b2118; stroke-width: 2.5; } svg.wall .brk { fill: #6e4c2a; stroke: #2b2118; stroke-width: 2; }
    svg.wall .brine { fill: #9aa84a; opacity: .55; } svg.wall .pick { stroke: #4f7a2a; stroke-width: 7; stroke-linecap: round; }
    svg.wall .jam { fill: #c23a4a; }
    svg.wall .glass { fill: rgba(220, 240, 230, .12); stroke: #2b2118; stroke-width: 2.5; stroke-linejoin: round; }
    svg.wall .shine { stroke: rgba(255, 255, 255, .45); stroke-width: 2.5; stroke-linecap: round; }
    svg.wall .lid { fill: #c9a56a; stroke: #2b2118; stroke-width: 2; }
    svg.wall .cloth { fill: #f5ecd6; stroke: #2b2118; stroke-width: 2; stroke-linejoin: round; } svg.wall .tie { stroke: #d8455a; stroke-width: 2.5; }
    svg.wall .cab { fill: #9ad06a; stroke: #2b2118; stroke-width: 2; stroke-linejoin: round; } svg.wall .cabv { fill: none; stroke: #4f8a2e; stroke-width: 1.8; }
    svg.wall .sack { fill: #c9a56a; stroke: #2b2118; stroke-width: 3; stroke-linejoin: round; } svg.wall .sackt { stroke: #7a5434; stroke-width: 4; stroke-linecap: round; }
    svg.wall .patch { fill: #b08a52; } svg.wall .stitch { fill: none; stroke: #7a5434; stroke-width: 2; stroke-dasharray: 4 3; }
    svg.wall .pot { fill: #b8864a; stroke: #2b2118; stroke-width: 2; } svg.wall .eye { stroke: #6e4c2a; stroke-width: 2; stroke-linecap: round; }
    svg.wall .beet { fill: #8a2a4a; stroke: #2b2118; stroke-width: 2; } svg.wall .lf, svg .lf { fill: #6ab040; stroke: #2b2118; stroke-width: 1.4; stroke-linejoin: round; }
    svg.wall .crate { fill: #c9a06a; stroke: #2b2118; stroke-width: 2.5; } svg.wall .slat { stroke: #8a6038; stroke-width: 2; }
    @keyframes st-sway { 0%, 100% { transform: rotate(-1.2deg); } 50% { transform: rotate(1.2deg); } }
    :host([paused]) svg.wall .sway { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg.wall .sway { animation: none; } }

    .rack { border-color: #8a6038; background: linear-gradient(rgba(0, 0, 0, .32), transparent 60px), #22190f; box-shadow: inset 0 0 0 3px #2b2118, 0 6px 0 rgba(0, 0, 0, .45); }
    svg.rtop .beam { fill: #8a6038; stroke: #2b2118; stroke-width: 3; vector-effect: non-scaling-stroke; } svg.rtop .grain { stroke: #6e4c2a; stroke-width: 2; vector-effect: non-scaling-stroke; }
    svg.rtop .nail { fill: #5e5a52; } svg.rtop .card { fill: #c9a56a; stroke: #2b2118; stroke-width: 2.5; vector-effect: non-scaling-stroke; }
    svg.rtop .stitch { fill: none; stroke: #7a5434; stroke-width: 1.5; stroke-dasharray: 4 3; vector-effect: non-scaling-stroke; }
    svg.rtop .stamp { fill: #f08a2a; stroke: #2b2118; stroke-width: 2; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
    svg.rtop .tops { stroke: #4f9a3a; stroke-width: 3; stroke-linecap: round; vector-effect: non-scaling-stroke; }
    /* crates of light pine: two dark slats and a green stencil band, the rarity color is the crate rim */
    .rack lg-hero-bag { --bag-no: #6e4c2a; --bag-en-tsh: 0 0 2px #000, 0 0 2px #000, 0 0 3px #000, 0 0 4px #000; --gw-cell: linear-gradient(to bottom, transparent 0 31%, rgba(0, 0, 0, .13) 31% 34%, transparent 34% 66%, rgba(0, 0, 0, .13) 66% 69%, transparent 69% 84%, rgba(106, 176, 64, .32) 84% 90%, transparent 90%), #d6b27a;
      --gw-cell-common: #7a5434; --gw-cell-r: 4px; --gw-cell-sh: 0 3px 0 rgba(0, 0, 0, .45);
      --gw-cell-empty: rgba(0, 0, 0, .3); --gw-cell-empty-bd: 2px dashed rgba(216, 180, 104, .24); }

    .chest { border-color: #a8784a; background: repeating-linear-gradient(0deg, rgba(168, 120, 74, .08) 0 3px, transparent 3px 34px), #22190f;
      box-shadow: inset 0 0 0 3px #2b2118, inset 0 0 0 9px #8a6038, 0 6px 0 rgba(0, 0, 0, .45); }
    svg.ctop .lid { fill: #a8784a; stroke: #2b2118; stroke-width: 3; vector-effect: non-scaling-stroke; } svg.ctop .slat { stroke: #6e4c2a; stroke-width: 2; vector-effect: non-scaling-stroke; }
    svg.ctop .nail { fill: #5e5a52; } svg.ctop .rope { fill: none; stroke: #d8b468; stroke-width: 4; stroke-linecap: round; vector-effect: non-scaling-stroke; }
    svg.ctop .tag { fill: #c9a56a; stroke: #2b2118; stroke-width: 2; vector-effect: non-scaling-stroke; }
    svg.ctop .lf { vector-effect: non-scaling-stroke; }

    .desk { border-color: #2b2118; background: #7a5434; }
    svg.dtop .base { fill: #a8784a; stroke: #2b2118; stroke-width: 2; } svg.dtop .post, svg.dtop .arm { stroke: #c9973a; stroke-width: 5; stroke-linecap: round; }
    svg.dtop .knob { fill: #e8c77d; stroke: #2b2118; stroke-width: 2; } svg.dtop .str { stroke: #8a6a3a; stroke-width: 1.5; }
    svg.dtop .pan { fill: #c9973a; stroke: #2b2118; stroke-width: 2.5; } svg.dtop .wt { fill: #e8c77d; stroke: #2b2118; stroke-width: 2; }
    svg.dtop .tom { fill: #e0483a; stroke: #2b2118; stroke-width: 2; }
    svg.dtop .book { fill: #4f8a2e; stroke: #2b2118; stroke-width: 2.5; stroke-linejoin: round; } svg.dtop .page { fill: #f5ecd6; stroke: #2b2118; stroke-width: 1.5; }
    svg.dtop .ln { stroke: #a8987a; stroke-width: 1.5; } svg.dtop .soil { fill: #6e4c2a; } svg.dtop .sprout { stroke: #4f9a3a; stroke-width: 2; }
    svg.dtop .pkt { fill: #e8c77d; stroke: #2b2118; stroke-width: 2; stroke-linejoin: round; } svg.dtop .pkw { fill: #f08a2a; stroke: #2b2118; stroke-width: 1.5; }
    svg.dtop .seed { fill: #6e4c2a; }
    svg.coin .gold { fill: #f2c94c; stroke: #7a5414; stroke-width: 2; } svg.coin .bask { fill: #c9a56a; stroke: #2b2118; stroke-width: 2.5; stroke-linejoin: round; }
    svg.coin .weave { stroke: #8a6a3a; stroke-width: 1.8; } svg.coin .rim { fill: #a8784a; stroke: #2b2118; stroke-width: 2; }
    svg.dfront .pan { fill: #6a4628; stroke: #2b2118; stroke-width: 2; vector-effect: non-scaling-stroke; } svg.dfront .nail { fill: #c9a56a; }
    svg.dfront .emb { fill: #f08a2a; stroke: #2b2118; stroke-width: 1.5; vector-effect: non-scaling-stroke; }
    svg.dfront .tops { stroke: #6ab040; stroke-width: 3; stroke-linecap: round; vector-effect: non-scaling-stroke; }
  `},N=t=>t.toFixed(1);function U(t,e,a){let s=e=>N(t+(e-20)*a),o=(t,o)=>`${s(t)} ${N(e+(o-20)*a)}`;return`M${o(13,40)}V${N(e-20*a)}L${o(0,27)}H${s(18)}M${o(23,10)}C${o(24,1)} ${o(39,0)} ${o(40,10)}C${o(41,18)} ${o(31,27)} ${o(23,40)}H${s(41)}`}let D=(t,e)=>`<path class="${t} ng" d="${e}"></path><path class="${t} nt" d="${e}"></path><path class="nc" d="${e}"></path>`;function K(t,e,a){let s=(s,o)=>`${N(t+s*a)} ${N(e+o*a)}`;return{up:`M${s(0,-4)}C${s(0,-12)} ${s(1,-20)} ${s(4,-22)}L${s(12,-22)}C${s(14,-16)} ${s(18,-13)} ${s(24,-12)}C${s(30,-11)} ${s(34,-8)} ${s(34,-4)}Z`,sole:`M${s(-1,-4)}H${N(t+35*a)}V${N(e)}H${N(t-a)}Z`}}let J=(t,e,a,s)=>`M${t} ${e}h${a}v${-s}h${-a}Z`,W={id:"42brothers",top:V.p(t=>{let e=t/90,a=Math.round(24*e),s=Math.round(10*e),o=a+s,r="",i="",l="",n="",p="",d="",h="",c="";for(let t=0;t<2600;t+=14)r+=`M${t} 0V${a}`;for(let t=-s;t<2600;t+=24)i+=`M${t} ${o}l${s} ${-s}h12l${-s} ${s}Z`;for(let a=0,s=70;s<2600;a++,s+=130)if(a%3!=2){let a=t-6,r=.9*e,i=K(s-32*r,a,r),d=K(s+2*r,a-6*e,r);l+=`M${s} ${o}L${N(s-26*r)} ${N(a-21*r)}M${s} ${o}L${N(s+7*r)} ${N(a-6*e-21*r)}`,n+=i.up+d.up,p+=i.sole+d.sole}else{let a=o+12*e,r=t-8-a,i=32*e;c+=`M${s} ${o}V${N(a)}`,d+=`M${N(s-i/2)} ${N(a+6*e)}L${s} ${N(a)}L${N(s+i/2)} ${N(a+6*e)}V${N(a+r)}H${N(s-i/2)}Z`,h+=U(s,a+r/2+3*e,.38*e)}return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="cor" x="0" y="0" width="2600" height="${a}"></rect><path class="rdg" d="${r}"></path>
    <rect class="hzb" x="0" y="${a}" width="2600" height="${s}"></rect><path class="hz" d="${i}"></path>
    ${D("nc2",`M0 ${o+1.5}H2600`)}
    <path class="lace" d="${l+c}"></path><g class="hang"><path class="up" d="${n}"></path><path class="sole" d="${p}"></path></g>
    <path class="tag" d="${d}"></path><path class="t42" d="${h}"></path></svg>`}),wall:V.O(()=>{let t,e=J(26,180,70,48)+J(100,180,52,38)+J(30,330,60,44)+J(94,330,56,56)+J(250,330,66,44)+J(24,488,60,46)+J(88,488,54,46)+J(40,442,66,40),a=U(61,162,.36)+U(126,166,.28)+U(60,314,.32)+U(122,312,.42)+U(283,314,.32)+U(54,470,.32)+U(115,470,.3)+U(73,426,.32),s="",o="",r="";for(let t=0;t<4;t++){let e=180-18*t,a=196+t%2*6;s+=J(a,e,112,18),r+=`M${a-2} ${e-18}h116v5h-116Z`,o+=`M${a+70} ${e-4}l12 -10h8l-12 10Z`}return`<svg class="wall" viewBox="0 0 340 520" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path class="chain" d="M184 0V30M314 0V30"></path><path class="sign" d="M166 28H332V100H166Z"></path>
    <g class="flick">${D("np",(t=(t,e)=>e((e,a)=>`${N(176+(32*t+e)*1)} ${N(48+ +a)}`))(0,t=>`M${t(22,5)}C${t(17,-1)} ${t(2,0)} ${t(2,8)}C${t(2,16)} ${t(22,14)} ${t(22,23)}C${t(22,33)} ${t(4,34)} ${t(1,27)}`)+t(1,t=>`M${t(0,0)}L${t(24,0)}M${t(12,0)}L${t(12,32)}`)+t(2,t=>`M${t(12,0)}C${t(-3,0)} ${t(-3,32)} ${t(12,32)}C${t(27,32)} ${t(27,0)} ${t(12,0)}Z`)+t(3,t=>`M${t(23,6)}C${t(18,-2)} ${t(1,-1)} ${t(1,16)}C${t(1,33)} ${t(18,34)} ${t(23,26)}`)+t(4,t=>`M${t(2,0)}L${t(2,32)}M${t(22,0)}L${t(2,19)}M${t(9,12)}L${t(23,32)}`))}</g><path class="snail" d="${V.n(174,36,3)+V.n(324,36,3)+V.n(174,92,3)+V.n(324,92,3)}"></path>
    <path class="post" d="M8 110H18V520H8ZM322 110H332V520H322Z"></path><path class="hole" d="M13 120V516M327 120V516"></path>
    <path class="shelf" d="M4 180H336V190H4ZM4 330H336V340H4ZM4 470H336V480H4Z"></path>
    <path class="cb" d="${e}"></path><path class="tape" d="M57 132V146M122 142V154M56 286V298M118 274V288M279 286V298M50 442V454M111 442V454M69 402V414"></path><path class="st" d="${a}"></path>
    <path class="snk" d="${s}"></path><path class="slid" d="${r}"></path><path class="sst" d="${o}"></path>
    <path class="pal" d="M18 490H148V500H18ZM18 510H148V520H18Z"></path><path class="palb" d="M22 500h14v10h-14ZM76 500h14v10h-14ZM130 500h14v10h-14Z"></path>
    <path class="wrap" d="M24 456L84 488M88 456L142 488M40 414L106 442"></path></svg>`}),rackTop:V.O(()=>`<svg class="rtop" viewBox="0 0 600 48" preserveAspectRatio="none" aria-hidden="true">
    <path class="beam" d="M0 16H600V48H0Z"></path>
    <path class="hz" d="${Array.from({length:40},(t,e)=>`M${16*e-6} 46L${16*e+6} 34H${16*e+12}L${16*e} 46Z`).join("")}"></path>
    <path class="bolt" d="${Array.from({length:12},(t,e)=>V.n(25+50*e,24,3)).join("")}"></path>
    <path class="card" d="M262 2H338V46H262Z"></path><path class="ctape" d="M292 2H308V46H292Z"></path><path class="stamp" d="${U(300,24,.5)}"></path></svg>`),chestTop:V.O(()=>`<svg class="ctop" viewBox="0 0 500 40" preserveAspectRatio="none" aria-hidden="true">
    <path class="lid" d="M0 40V10C0 6 3 4 7 4H493C497 4 500 6 500 10V40Z"></path><path class="band" d="M0 30H500V36H0Z"></path>
    <path class="swoosh" d="M206 26C222 30 262 22 298 10C270 26 232 34 214 32Z"></path>
    <path class="lab" d="M380 8H460V28H380Z"></path><path class="l42" d="${U(400,18,.24)}"></path><path class="ln" d="M418 14H452M418 19H446M418 24H450"></path></svg>`),desk:V.O(()=>`<svg class="dtop" viewBox="0 0 220 96" aria-hidden="true">
    <path class="scl" d="M4 96L10 70H104L110 96Z"></path><path class="plat" d="M2 64H112V72H2Z"></path>
    <path class="lcd" d="M24 76H72V92H24Z"></path><path class="dig" d="${U(48,84,.3)}"></path>
    <path class="btn" d="${V.n(84,84,4)+V.n(96,84,4)}"></path>
    <path class="snk" d="M14 64V40H100V64Z"></path><path class="slid" d="M12 34H102V42H12Z"></path><path class="sst" d="M66 60l14 -12h8l-14 12Z"></path>
    <path class="lab" d="M22 46H50V60H22Z"></path>
    <path class="board" d="M120 96L126 20H210L214 96Z"></path><path class="paper" d="M130 30H204L206 92H128Z"></path>
    <path class="ln" d="M150 44H196M150 54H196M150 64H190M150 74H194"></path><path class="chk" d="M134 44l4 4 6 -8M134 54l4 4 6 -8M134 64l4 4 6 -8"></path>
    <path class="clip" d="M150 12H184V28H150Z"></path><path class="ring" d="${V.n(167,14,4)}"></path>
    <path class="stamp" d="${V.n(186,82,10)}"></path><path class="s42" d="${U(186,82,.28)}"></path>
    <path class="pen" d="M108 92L150 60l4 4L112 96Z"></path></svg>`),coinChest:V.O(()=>`<svg class="coin" viewBox="0 0 64 52" aria-hidden="true">
    <path class="gold" d="${V.n(20,16,7)+V.n(32,12,7)+V.n(44,16,7)+V.n(26,20,6)+V.n(38,20,6)}"></path>
    <path class="box" d="M4 22H60V50H4Z"></path><path class="lidb" d="M4 22H60V28H4Z"></path><path class="han" d="M26 25H38"></path>
    <path class="c42" d="${U(32,41,.18)}"></path></svg>`),deskFront:V.O(()=>{let t="";for(let e=8;e<34;e+=8)for(let a=6+e/8%2*7;a<336;a+=14)t+=`M${a} ${e+4}l6 -4`;return`<svg class="dfront" viewBox="0 0 340 50" preserveAspectRatio="none" aria-hidden="true">
    <path class="dia" d="${t}"></path><path class="hzb" d="M0 38H340V50H0Z"></path>
    <path class="hz" d="${Array.from({length:22},(t,e)=>`M${16*e-4} 50L${16*e+8} 38H${16*e+14}L${16*e+2} 50Z`).join("")}"></path></svg>`}),css:`
    .room { --gw-st-wall: #2e3040; --gw-st-floor: #3a3a44; --gw-st-rack: #1a1420; --gw-st-post: #4a4f62; --gw-st-plank: #ff8a3d; --gw-st-plank-edge: #a84e1a;
      --gw-st-chest: #1a1420; --gw-st-chest-line: #ff8a3d; --gw-st-plate: #fff0f6; --gw-on-st-plate: #1c1022; --gw-st-trim: #ffc83d;
      --gw-st-desk: #4a4f62; --gw-st-desk-top: #5ad1ff; --gw-st-panel: #1a1420; --gw-st-ore: #3a3a44; --gw-st-bubble: #fff0f6; --gw-on-st-bubble: #1c1022;
      background: radial-gradient(ellipse 34% 30% at 82% 18%, rgba(255, 95, 162, .16), transparent 70%),
        radial-gradient(ellipse 40% 50% at 10% 55%, rgba(90, 209, 255, .07), transparent 70%),
        repeating-linear-gradient(90deg, #2e3040 0 9px, #3a3d50 9px 12px, #262836 12px 16px, #2e3040 16px 22px); }
    .room::after { background: radial-gradient(ellipse 80px 14px at 30% 50%, rgba(0, 0, 0, .3), transparent 70%),
        repeating-linear-gradient(90deg, #3a3a44 0 120px, #34343e 120px 240px); box-shadow: inset 0 4px 0 #1c1022, inset 0 7px 0 #ffc83d; }
    svg .ng { fill: none; stroke-width: 12; stroke-linecap: round; stroke-linejoin: round; opacity: .28; }
    svg .nt { fill: none; stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; }
    svg .nc { fill: none; stroke: #fff6fb; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; opacity: .85; }
    svg .np { stroke: #ff5fa2; } svg .nc2 { stroke: #5ad1ff; }
    svg .hzb { fill: #ffc83d; stroke: #1c1022; stroke-width: 2.5; } svg .hz { fill: #1c1022; }
    svg .snk { fill: #ff8a3d; stroke: #1c1022; stroke-width: 2.5; stroke-linejoin: round; } svg .slid { fill: #ffa766; stroke: #1c1022; stroke-width: 2; }
    svg .sst { fill: #fff0f6; }

    svg.top .cor { fill: #6f7488; } svg.top .rdg { stroke: #4a4f62; stroke-width: 5; }
    svg.top .ng { stroke-width: 9; } svg.top .nt { stroke-width: 3.5; } svg.top .nc { stroke-width: 1.2; }
    svg.top .lace { fill: none; stroke: #fff0f6; stroke-width: 1.6; opacity: .8; }
    svg.top .up { fill: #8fe33a; stroke: #1c1022; stroke-width: 2; stroke-linejoin: round; } svg.top .sole { fill: #fff0f6; stroke: #1c1022; stroke-width: 1.6; }
    svg.top .hang { transform-origin: 50% 0; animation: st-sway 5s ease-in-out infinite; }
    svg.top .tag { fill: #fff0f6; stroke: #1c1022; stroke-width: 2; stroke-linejoin: round; } svg.top .t42 { fill: none; stroke: #ff5fa2; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }

    svg.wall .chain { stroke: #9a9fb2; stroke-width: 3; stroke-dasharray: 3 2; } svg.wall .sign { fill: #1a1420; stroke: #6f7488; stroke-width: 3; stroke-linejoin: round; }
    svg.wall .snail { fill: #9a9fb2; } svg.wall .ng { stroke-width: 14; } svg.wall .nt { stroke-width: 5; } svg.wall .nc { stroke-width: 1.8; }
    svg.wall .flick { animation: st-flick 7s steps(1) infinite; }
    svg.wall .post { fill: #5ad1ff; stroke: #1c1022; stroke-width: 2.5; } svg.wall .hole { stroke: #1c1022; stroke-width: 3; stroke-dasharray: 3 9; opacity: .6; }
    svg.wall .shelf { fill: #ff8a3d; stroke: #1c1022; stroke-width: 2.5; }
    svg.wall .cb { fill: #c99b62; stroke: #1c1022; stroke-width: 2.5; stroke-linejoin: round; } svg.wall .tape { stroke: #e8d29a; stroke-width: 7; opacity: .85; }
    svg.wall .st { fill: none; stroke: #1c1022; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; opacity: .7; }
    svg.wall .pal { fill: #b88a54; stroke: #1c1022; stroke-width: 2.5; } svg.wall .palb { fill: #8a6236; stroke: #1c1022; stroke-width: 2; }
    svg.wall .wrap { stroke: #fff; stroke-width: 2; opacity: .25; }
    @keyframes st-flick { 0%, 100% { opacity: 1; } 90% { opacity: .4; } 92% { opacity: 1; } 94% { opacity: .5; } 95% { opacity: 1; } }
    @keyframes st-sway { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(.4deg); } }
    :host([paused]) svg.wall .flick, :host([paused]) svg.top .hang { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg.wall .flick, svg.top .hang { animation: none; } }

    .rack { border-color: #4a4f62; background: linear-gradient(rgba(90, 209, 255, .1), transparent 60px), #1a1420; box-shadow: inset 0 0 0 3px #1c1022, 0 6px 0 rgba(0, 0, 0, .45); }
    svg.rtop .beam { fill: #6f7488; stroke: #1c1022; stroke-width: 3; vector-effect: non-scaling-stroke; } svg.rtop .hz { fill: #ffc83d; }
    svg.rtop .bolt { fill: #c9ccd8; stroke: #1c1022; stroke-width: 1.5; vector-effect: non-scaling-stroke; }
    svg.rtop .card { fill: #c99b62; stroke: #1c1022; stroke-width: 2.5; vector-effect: non-scaling-stroke; } svg.rtop .ctape { fill: #e8d29a; opacity: .7; }
    svg.rtop .stamp { fill: none; stroke: #1c1022; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
    /* cardboard crates with a tape strip across the top, the rarity color is the crate rim */
    .rack lg-hero-bag { --bag-no: #4a2c14; --bag-en-tsh: 0 0 2px #000, 0 0 2px #000, 0 0 3px #000, 0 0 4px #000; --gw-cell: linear-gradient(to bottom, rgba(232, 210, 154, .7) 0 14%, rgba(0, 0, 0, .14) 14% 17%, transparent 17%), #c99b62;
      --gw-cell-common: #6e4a24; --gw-cell-r: 3px; --gw-cell-sh: 0 3px 0 rgba(0, 0, 0, .45);
      --gw-cell-empty: rgba(0, 0, 0, .3); --gw-cell-empty-bd: 2px dashed rgba(90, 209, 255, .22); }

    .chest { border-color: #ff8a3d; background: linear-gradient(rgba(0, 0, 0, .3), transparent 50px), #1a1420;
      box-shadow: inset 0 0 0 3px #1c1022, inset 0 0 0 9px #ff8a3d, 0 6px 0 rgba(0, 0, 0, .45); }
    svg.ctop .lid { fill: #ff8a3d; stroke: #1c1022; stroke-width: 3; vector-effect: non-scaling-stroke; } svg.ctop .band { fill: #1c1022; }
    svg.ctop .swoosh { fill: #fff0f6; stroke: #1c1022; stroke-width: 1.5; vector-effect: non-scaling-stroke; }
    svg.ctop .lab { fill: #fff0f6; stroke: #1c1022; stroke-width: 2; vector-effect: non-scaling-stroke; }
    svg.ctop .l42 { fill: none; stroke: #ff5fa2; stroke-width: 2; stroke-linecap: round; vector-effect: non-scaling-stroke; } svg.ctop .ln { stroke: #9a9fb2; stroke-width: 1.5; vector-effect: non-scaling-stroke; }

    .desk { border-color: #1c1022; background: #4a4f62; }
    svg.dtop .scl { fill: #c9ccd8; stroke: #1c1022; stroke-width: 2.5; stroke-linejoin: round; } svg.dtop .plat { fill: #e6e8f0; stroke: #1c1022; stroke-width: 2.5; }
    svg.dtop .lcd { fill: #12201a; stroke: #1c1022; stroke-width: 2; } svg.dtop .dig { fill: none; stroke: #8fe33a; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    svg.dtop .btn { fill: #ff5fa2; stroke: #1c1022; stroke-width: 1.5; }
    svg.dtop .lab { fill: #fff0f6; stroke: #1c1022; stroke-width: 1.5; }
    svg.dtop .board { fill: #b88a54; stroke: #1c1022; stroke-width: 2.5; stroke-linejoin: round; } svg.dtop .paper { fill: #fff0f6; stroke: #1c1022; stroke-width: 1.5; }
    svg.dtop .ln { stroke: #9a9fb2; stroke-width: 2; } svg.dtop .chk { fill: none; stroke: #8fe33a; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
    svg.dtop .clip { fill: #c9ccd8; stroke: #1c1022; stroke-width: 2.5; } svg.dtop .ring { fill: none; stroke: #1c1022; stroke-width: 2; }
    svg.dtop .stamp { fill: none; stroke: #ff5fa2; stroke-width: 2; opacity: .85; } svg.dtop .s42 { fill: none; stroke: #ff5fa2; stroke-width: 1.8; stroke-linecap: round; opacity: .85; }
    svg.dtop .pen { fill: #5ad1ff; stroke: #1c1022; stroke-width: 1.8; stroke-linejoin: round; }
    svg.coin .gold { fill: #ffc83d; stroke: #7a5414; stroke-width: 2; } svg.coin .box { fill: #6f7488; stroke: #1c1022; stroke-width: 3; }
    svg.coin .lidb { fill: #9a9fb2; stroke: #1c1022; stroke-width: 2; } svg.coin .han { stroke: #1c1022; stroke-width: 4; stroke-linecap: round; }
    svg.coin .c42 { fill: none; stroke: #ffc83d; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    svg.dfront .dia { stroke: #6f7488; stroke-width: 2.4; stroke-linecap: round; vector-effect: non-scaling-stroke; }
    svg.dfront .hzb { fill: #ffc83d; stroke: #1c1022; stroke-width: 2; vector-effect: non-scaling-stroke; } svg.dfront .hz { fill: #1c1022; }
  `},X=t=>t.toFixed(1);function tt(t,e,a){let s=(s,o)=>`${X(t+s*a)} ${X(e+o*a)}`;return`M${s(-6,9)}C${s(-10,6)} ${s(-10,-1)} ${s(-9,-3)}C${s(-8,-11)} ${s(8,-11)} ${s(9,-3)}C${s(10,-1)} ${s(10,6)} ${s(6,9)}L${s(6,12)}L${s(-6,12)}Z`}function te(t,e,a){return V.n(t-3.6*a,e+ +a,2.6*a)+V.n(t+3.6*a,e+ +a,2.6*a)+`M${X(t)} ${X(e+4.5*a)}l${X(-1.6*a)} ${X(3*a)}h${X(3.2*a)}Z`}function ta(t,e,a){return`M${X(t)} ${X(e-14*a)}C${X(t+6*a)} ${X(e-6*a)} ${X(t+5*a)} ${X(e)} ${X(t)} ${X(e)}C${X(t-5*a)} ${X(e)} ${X(t-6*a)} ${X(e-6*a)} ${X(t)} ${X(e-14*a)}Z`}function ts(t,e,a){let s=1.3*a,o=.3*a;return`M${X(t-a/2)} ${X(e)}V${X(e-s+12)}C${X(t-a/2)} ${X(e-s+2)} ${X(t-o)} ${X(e-s+2)} ${X(t-o)} ${X(e-s-4)}H${X(t+o)}C${X(t+o)} ${X(e-s+2)} ${X(t+a/2)} ${X(e-s+2)} ${X(t+a/2)} ${X(e-s+12)}V${X(e)}Z`}function to(t,e,a){let s=(s,o)=>`${X(t+s*a)} ${X(e+o*a)}`;return`M${s(-6,8)}L${s(-6,-1)}C${s(-6,-9)} ${s(6,-9)} ${s(6,-1)}L${s(6,8)}L${s(3,5)}L${s(0,8)}L${s(-3,5)}Z`}function tr(t,e,a,s){let o=.3*s;return`M${t} ${e}V${e-s+o}H${t+a}V${e}Z M${t} ${e-s+o}C${t} ${e-s} ${t+a} ${e-s} ${t+a} ${e-s+o}Z`}function ti(t,e,a,s){let o=`M${t} ${e}`;for(let r=0;r<a;r++)o+=`L${t+(r%2?-1:1)*s*.5} ${e+(r+1)*s}`;return o}let tl={id:"cherts",top:V.p(t=>{let e=t/90,a=Math.round(30*e),s="",o="",r="",i="";for(let l=0;l<2600;l+=130){let n=l+65,p=a+26*e;s+=`M${l+12} ${t}V${X(p)}Q${l+12} ${X(a+6*e)} ${n} ${X(a+2*e)}Q${l+130-12} ${X(a+6*e)} ${l+130-12} ${X(p)}V${t}Z`,o+=tt(n,.55*a,1.05*e),r+=te(n,.55*a,1.05*e),i+=`M${l+22} ${X(.2*a)}l10 ${X(6*e)}l-6 ${X(6*e)}l12 ${X(8*e)}M${l+92} ${X(.9*a)}l8 ${X(-7*e)}l-4 ${X(-6*e)}l10 ${X(-6*e)}`}return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="stone" x="0" y="0" width="2600" height="${t}"></rect><path class="vein" d="${i}"></path><path class="vglow" d="${i}"></path>
    <path class="arch" d="${s}"></path><path class="skull" d="${o}"></path><path class="eye" d="${r}"></path>
    <path class="rim" d="M0 ${a}H2600"></path></svg>`}),wall:V.O(()=>{let t="";for(let e=0,a=34;a<520;e++,a+=38)t+=`M0 ${a}H340`+Array.from({length:5},(t,s)=>`M${(e%2?36:72)+72*s} ${a-38}V${a}`).join("");let e=ti(250,34,6,14)+ti(196,240,5,12)+ti(40,170,3,10)+"M300 300l10 14l-6 12l12 16",a=ts(38,470,30)+ts(82,470,34)+ts(124,470,28)+ts(58,400,26)+ts(104,400,28),s=to(38,448,1.1)+to(82,444,1.25)+to(124,450,1)+to(58,384,.95)+to(104,382,1),o=tr(170,520,92,62)+tr(256,520,78,54)+tr(196,458,74,48);return`<svg class="wall" viewBox="0 0 340 520" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path class="blk" d="${t}"></path><path class="vein" d="${e}"></path><path class="vglow" d="${e}"></path>
    <path class="niche" d="M14 520V250Q14 196 82 176Q150 196 150 250V520Z"></path>
    <path class="vous" d="M8 252Q8 190 82 168Q156 190 156 252"></path>
    <path class="shelf" d="M14 404H150V412H14ZM14 474H150V482H14Z"></path>
    <path class="jar" d="${a}"></path><path class="soul" d="${s}"></path><path class="jlid" d="M26 426h24v-6h-24ZM68 420h28v-6h-28ZM112 430h24v-6h-24ZM48 360h20v-6h-20ZM93 358h22v-6h-22Z"></path>
    <path class="cof" d="${o}"></path><path class="cband" d="M186 520V476M246 520V476M270 520V484M318 520V484M210 410V444M256 410V444"></path>
    <path class="chain" d="M170 488L262 470M256 494L334 480M196 432L270 420"></path>
    <path class="seal" d="${V.n(216,492,10)+V.n(295,497,9)+V.n(233,438,9)}"></path>
    <path class="seye" d="${te(216,490,.7)+te(295,495,.6)+te(233,436,.6)}"></path>
    <path class="brk" d="M296 150H326V158H296ZM306 158V170H316V158"></path>
    <path class="wax" d="M296 196H326V172H296ZM299 172v8h4v-8M318 172v12h4v-12"></path>
    <path class="glow" d="${V.n(311,160,30)}"></path><path class="flame" d="${ta(304,172,1)}"></path><path class="flame f2" d="${ta(318,172,.9)}"></path></svg>`}),rackTop:V.O(()=>`<svg class="rtop" viewBox="0 0 600 48" preserveAspectRatio="none" aria-hidden="true">
    <path class="beam" d="M0 16H600V46H0Z"></path><path class="vein" d="M40 24l14 8l-8 8M520 22l12 10l-6 8M180 40l10-10l10 6"></path>
    <path class="chain" d="M20 0V16M580 0V16M120 16Q180 36 240 20M360 20Q420 36 480 16"></path>
    <path class="riv" d="${V.n(20,31,4)+V.n(580,31,4)+V.n(120,31,3)+V.n(480,31,3)}"></path>
    <path class="sealc" d="M300 2C318 2 326 12 326 24C326 38 316 46 300 46C284 46 274 38 274 24C274 12 282 2 300 2Z"></path>
    <path class="sk" d="${tt(300,22,1.25)}"></path><path class="eye" d="${te(300,22,1.25)}"></path></svg>`),chestTop:V.O(()=>`<svg class="ctop" viewBox="0 0 500 40" preserveAspectRatio="none" aria-hidden="true">
    <path class="lid" d="M0 40V22C0 10 10 4 22 4H478C490 4 500 10 500 22V40Z"></path>
    <path class="band" d="M60 4V40M440 4V40M0 31H500"></path><path class="chain" d="M60 20Q155 34 230 22M270 22Q345 34 440 20"></path>
    <path class="lock" d="M230 8H270V40H230Z"></path><path class="sk" d="${tt(250,22,.9)}"></path><path class="eye" d="${te(250,22,.9)}"></path></svg>`),desk:V.O(()=>`<svg class="dtop" viewBox="0 0 220 96" aria-hidden="true">
    <path class="post" d="M54 96V22M40 96H68"></path><path class="arm" d="M14 30L94 16"></path><path class="knob" d="${tt(54,18,.6)}"></path>
    <path class="str" d="M14 30L4 62M14 30L24 62M94 16L84 52M94 16L104 52"></path>
    <path class="pan" d="M0 62H28C27 71 22 75 14 75C6 75 1 71 0 62ZM80 52H108C107 61 102 65 94 65C86 65 81 61 80 52Z"></path>
    <path class="soul" d="${to(14,54,.8)}"></path><path class="wt" d="M86 44h16v8h-16Z"></path>
    <path class="cwax" d="M110 96V70H122V96ZM112 70v6h3v-6"></path><path class="glow" d="${V.n(116,58,14)}"></path><path class="flame" d="${ta(116,70,.8)}"></path>
    <path class="book" d="M126 96L131 70H168L174 74L180 70H216L212 96Z"></path><path class="page" d="M133 72H168V92H129ZM180 72H214L210 92H180Z"></path>
    <path class="ln" d="M137 77H162M136 81H162M135 85H160M184 77H208M184 81H206M184 85H204"></path>
    <path class="quill" d="M196 88L212 36C216 44 214 56 204 72Z"></path><path class="qs" d="M196 88L208 50"></path></svg>`),coinChest:V.O(()=>`<svg class="coin" viewBox="0 0 64 52" aria-hidden="true">
    <path class="gold" d="${V.n(20,16,7)+V.n(32,12,7)+V.n(44,16,7)+V.n(26,20,6)+V.n(38,20,6)}"></path>
    <path class="box" d="M4 22H60V50H4Z"></path><path class="band" d="M4 30H60M14 22V50M50 22V50"></path>
    <path class="lid" d="M2 22L8 6H22L18 22Z"></path><path class="lock" d="${tt(32,37,.75)}"></path><path class="eye" d="${te(32,37,.75)}"></path></svg>`),deskFront:V.O(()=>{let t=[60,170,280].map(t=>`M${t-22} 12L${t+22} 40M${t+22} 12L${t-22} 40`).join(""),e=[60,170,280].map(t=>V.n(t-23,11,3)+V.n(t+23,11,3)+V.n(t-23,41,3)+V.n(t+23,41,3)).join("");return`<svg class="dfront" viewBox="0 0 340 50" preserveAspectRatio="none" aria-hidden="true">
    <path class="pan" d="M8 6h104v38H8ZM118 6h104v38H118ZM228 6h104v38H228Z"></path>
    <path class="bone" d="${t}"></path><path class="bknob" d="${e}"></path>
    <path class="sk" d="${[60,170,280].map(t=>tt(t,24,.9)).join("")}"></path>
    <path class="eye" d="${[60,170,280].map(t=>te(t,24,.9)).join("")}"></path></svg>`}),css:`
    .room { --gw-st-wall: #1a1014; --gw-st-floor: #1a0c10; --gw-st-rack: #120a0e; --gw-st-post: #3a3036; --gw-st-plank: #4a3038; --gw-st-plank-edge: #6b1022;
      --gw-st-chest: #140a0e; --gw-st-chest-line: #3a3036; --gw-st-plate: #efe3c8; --gw-on-st-plate: #2a0d14; --gw-st-trim: #ffc83d;
      --gw-st-desk: #c8b89a; --gw-st-desk-top: #e6d8bc; --gw-st-panel: #140a0e; --gw-st-ore: #2a161e; --gw-st-bubble: #fff4ec; --gw-on-st-bubble: #2a0d14;
      background: radial-gradient(ellipse 30% 36% at 88% 30%, rgba(255, 150, 50, .14), transparent 70%),
        radial-gradient(ellipse 40% 30% at 50% 100%, rgba(255, 90, 26, .12), transparent 70%),
        repeating-linear-gradient(0deg, rgba(0, 0, 0, .4) 0 3px, transparent 3px 50px),
        repeating-linear-gradient(90deg, rgba(0, 0, 0, .3) 0 3px, transparent 3px 96px) 0 0 / 96px 100px,
        repeating-linear-gradient(90deg, rgba(0, 0, 0, .3) 0 3px, transparent 3px 96px) 48px 50px / 96px 100px, #1a1014; }
    .room::after { background: repeating-conic-gradient(#22121a 0 25%, #120a0e 0 50%) 0 0 / 64px 64px; box-shadow: inset 0 4px 0 #93182f; }
    svg.top .stone { fill: #1c1218; } svg.top .rim { stroke: #93182f; stroke-width: 4; }
    svg.top .vein, svg.wall .vein, svg.rtop .vein { fill: none; stroke: #93182f; stroke-width: 5; stroke-linejoin: round; stroke-linecap: round; }
    svg.top .vglow, svg.wall .vglow { fill: none; stroke: #ff8a2a; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; animation: sv-pulse 3s ease-in-out infinite; }
    svg.top .arch { fill: #120a0e; stroke: #2a0d14; stroke-width: 3; } svg.top .skull { fill: #e6d8bc; stroke: #2a0d14; stroke-width: 1.5; } svg.top .eye { fill: #2a0d14; }

    svg.wall .blk { stroke: rgba(0, 0, 0, .45); stroke-width: 2; fill: none; }
    svg.wall .niche { fill: #0e070a; stroke: #2a0d14; stroke-width: 3; } svg.wall .vous { fill: none; stroke: #3a2a30; stroke-width: 12; stroke-dasharray: 18 3; }
    svg.wall .shelf { fill: #3a3036; stroke: #2a0d14; stroke-width: 2; }
    svg.wall .jar { fill: rgba(120, 220, 200, .16); stroke: #2a0d14; stroke-width: 2.5; stroke-linejoin: round; } svg.wall .jlid { fill: #7a6e76; stroke: #2a0d14; stroke-width: 1.5; }
    svg.wall .soul, svg.dtop .soul { fill: #b8f4e4; opacity: .8; animation: sv-soul 3.4s ease-in-out infinite alternate; }
    svg.wall .cof { fill: #2e1a20; stroke: #2a0d14; stroke-width: 3; stroke-linejoin: round; } svg.wall .cband { stroke: #5a4e56; stroke-width: 5; }
    svg.wall .chain, svg.rtop .chain, svg.ctop .chain { fill: none; stroke: #8a7e86; stroke-width: 3; stroke-dasharray: 4 2; }
    svg.wall .seal { fill: #93182f; stroke: #2a0d14; stroke-width: 2; } svg.wall .seye { fill: #2a0d14; }
    svg.wall .brk { fill: #4a3a3e; stroke: #2a0d14; stroke-width: 2; } svg.wall .wax { fill: #efe3c8; stroke: #2a0d14; stroke-width: 2; }
    svg.wall .flame, svg.dtop .flame { fill: #ffc83d; stroke: #ff6a1a; stroke-width: 1; transform-box: fill-box; transform-origin: 50% 100%; animation: sv-flick 1.1s ease-in-out infinite; }
    svg.wall .f2 { animation-delay: -.5s; }
    svg.wall .glow, svg.dtop .glow { fill: #ff9a2a; opacity: .16; animation: sv-glow 2.4s ease-in-out infinite; }
    @keyframes sv-pulse { 0%, 100% { opacity: .35; } 50% { opacity: 1; } }
    @keyframes sv-flick { 0%, 100% { transform: scale(1, 1); } 30% { transform: scale(.88, 1.14); } 60% { transform: scale(1.08, .9); } }
    @keyframes sv-glow { 0%, 100% { opacity: .1; } 50% { opacity: .24; } }
    @keyframes sv-soul { 0% { opacity: .5; transform: translateY(2px); } 100% { opacity: .9; transform: translateY(-3px); } }
    :host([paused]) svg .vglow, :host([paused]) svg .flame, :host([paused]) svg .glow, :host([paused]) svg .soul { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg .vglow, svg .flame, svg .glow, svg .soul { animation: none; } }

    .rack { border-color: #3a3036; background: linear-gradient(rgba(147, 24, 47, .18), transparent 60px), #120a0e; box-shadow: inset 0 0 0 3px #2a0d14, 0 6px 0 rgba(0, 0, 0, .55); }
    svg.rtop .beam { fill: #2a2228; stroke: #2a0d14; stroke-width: 3; vector-effect: non-scaling-stroke; } svg.rtop .vein { stroke-width: 3; vector-effect: non-scaling-stroke; }
    svg.rtop .chain { vector-effect: non-scaling-stroke; }
    svg.rtop .riv { fill: #5a4e56; stroke: #2a0d14; stroke-width: 2; vector-effect: non-scaling-stroke; }
    svg.rtop .sealc { fill: #93182f; stroke: #2a0d14; stroke-width: 2.5; vector-effect: non-scaling-stroke; }
    svg.rtop .sk { fill: #e6d8bc; stroke: #2a0d14; stroke-width: 1.5; vector-effect: non-scaling-stroke; } svg.rtop .eye, svg.ctop .eye { fill: #2a0d14; }
    /* crates of ashen wood: two iron bands, the rarity color is the crate rim */
    .rack lg-hero-bag { --bag-no: #5a1a08; --bag-en-tsh: 0 0 2px #000, 0 0 2px #000, 0 0 3px #000, 0 0 4px #000; --gw-cell: linear-gradient(to bottom, transparent 0 20%, rgba(42, 13, 20, .3) 20% 25%, transparent 25% 75%, rgba(42, 13, 20, .3) 75% 80%, transparent 80%), #c9b09a;
      --gw-cell-common: #6b1022; --gw-cell-r: 3px; --gw-cell-sh: 0 3px 0 rgba(0, 0, 0, .55);
      --gw-cell-empty: rgba(0, 0, 0, .35); --gw-cell-empty-bd: 2px dashed rgba(255, 120, 60, .22); }

    .chest { border-color: #3a3036; background: linear-gradient(rgba(0, 0, 0, .35), transparent 50px), #140a0e; box-shadow: inset 0 0 0 3px #2a0d14, inset 0 0 0 9px #2e2228, 0 6px 0 rgba(0, 0, 0, .55); }
    svg.ctop .lid { fill: #2e2228; stroke: #2a0d14; stroke-width: 3; vector-effect: non-scaling-stroke; } svg.ctop .band { stroke: #5a4e56; stroke-width: 6; vector-effect: non-scaling-stroke; }
    svg.ctop .chain { vector-effect: non-scaling-stroke; }
    svg.ctop .lock { fill: #93182f; stroke: #2a0d14; stroke-width: 2; vector-effect: non-scaling-stroke; } svg.ctop .sk { fill: #e6d8bc; stroke: #2a0d14; stroke-width: 1; vector-effect: non-scaling-stroke; }

    .desk { border-color: #2a0d14; background: #c8b89a; }
    svg.dtop .post, svg.dtop .arm { stroke: #c9973a; stroke-width: 5; stroke-linecap: round; } svg.dtop .knob { fill: #e6d8bc; stroke: #2a0d14; stroke-width: 1.5; }
    svg.dtop .str { stroke: #8a6a3a; stroke-width: 1.5; } svg.dtop .pan { fill: #c9973a; stroke: #2a0d14; stroke-width: 2.5; } svg.dtop .wt { fill: #4a3a3e; stroke: #2a0d14; stroke-width: 2; }
    svg.dtop .cwax { fill: #efe3c8; stroke: #2a0d14; stroke-width: 2; }
    svg.dtop .book { fill: #1c1218; stroke: #2a0d14; stroke-width: 2.5; stroke-linejoin: round; } svg.dtop .page { fill: #efe3c8; stroke: #2a0d14; stroke-width: 1.5; }
    svg.dtop .ln { stroke: #93182f; stroke-width: 1.5; } svg.dtop .quill { fill: #93182f; stroke: #2a0d14; stroke-width: 2; } svg.dtop .qs { stroke: #2a0d14; stroke-width: 1.5; }
    svg.coin .gold { fill: #ffc83d; stroke: #7a3a08; stroke-width: 2; } svg.coin .box { fill: #2e1a20; stroke: #2a0d14; stroke-width: 3; }
    svg.coin .band { stroke: #5a4e56; stroke-width: 4; } svg.coin .lid { fill: #2e2228; stroke: #2a0d14; stroke-width: 2.5; stroke-linejoin: round; }
    svg.coin .lock { fill: #e6d8bc; stroke: #2a0d14; stroke-width: 1.5; } svg.coin .eye { fill: #2a0d14; }
    svg.dfront .pan { fill: #a8987a; stroke: #2a0d14; stroke-width: 2; vector-effect: non-scaling-stroke; }
    svg.dfront .bone { stroke: #efe3c8; stroke-width: 5; stroke-linecap: round; } svg.dfront .bknob { fill: #efe3c8; stroke: #2a0d14; stroke-width: 1; vector-effect: non-scaling-stroke; }
    svg.dfront .sk { fill: #efe3c8; stroke: #2a0d14; stroke-width: 1.5; vector-effect: non-scaling-stroke; } svg.dfront .eye { fill: #2a0d14; }
  `},tn={k:"ink",w:"bone",b:"bone2",s:"rock",S:"rock2",L:"rock3",n:"sinew",o:"ochre",h:"hide",H:"hide2",m:"wood",M:"wood2",a:"bark",A:"bark2",c:"clay",C:"clay2",q:"clay3",u:"nut",U:"nut2",g:"gold",G:"gold2",l:"leaf",T:"flint",f:"fl",y:"fl2"},tp=["soot","rock","rock2","rock3","hide","hide2","bark","bark2","wood","wood2","clay","clay2","clay3","nut","nut2","leaf","flint","bone","bone2","sinew","ochre","scratch","gold","gold2","fl","fl2","ink"];function td(t){let e=43758.5453*Math.sin(127.1*t+311.7);return e-Math.floor(e)}class th{m=new Map;set(t,e,a){return this.m.set(`${t},${e}`,a),this}get(t,e){return this.m.get(`${t},${e}`)}has(t,e){return this.m.has(`${t},${e}`)}rect(t,e,a,s,o){for(let r=e;r<e+s;r++)for(let e=t;e<t+a;e++)this.set(e,r,o);return this}sprite(t,e,a,s=!1){let o=Math.max(...t.map(t=>t.length));return t.forEach((t,r)=>{for(let i=0;i<t.length;i++){let l=tn[t[i]];l&&this.set(s?e+o-1-i:e+i,a+r,l)}}),this}outline(){let t=[];for(let e of this.m.keys()){let[a,s]=e.split(",").map(Number);this.has(a-1,s)&&this.has(a+1,s)&&this.has(a,s-1)&&this.has(a,s+1)||t.push(e)}for(let e of t)this.m.set(e,"ink");return this}put(t){for(let[e,a]of t.m)this.m.set(e,a);return this}paths(t,e,a){let s=new Map;for(let[t,e]of this.m){let[a,o]=t.split(",").map(Number),r=s.get(e);r||(r=new Map,s.set(e,r));let i=r.get(o);i||(i=[],r.set(o,i)),i.push(a)}let o=[];for(let r of[...tp,...[...s.keys()].filter(t=>!tp.includes(t))]){let i=s.get(r);if(!i)continue;let l="";for(let[s,o]of i){o.sort((t,e)=>t-e);for(let r=0;r<o.length;){let i=r;for(;i+1<o.length&&o[i+1]===o[i]+1;)i++;l+=`M${t+o[r]*a} ${e+s*a}h${(i-r+1)*a}v${a}h${-(i-r+1)*a}z`,r=i+1}}o.push(`<path class="${r}" d="${l}"></path>`)}return o.join("")}}function tc(t,e,a){let s=td(13*t+7*e+a);return s<.13?"rock2":s>.93?"rock3":"rock"}function tg(t,e,a,s,o){let r=new th;for(let i=t;i<=e;i++){let t=+(.22>td(3*i+o));for(let e=a;e<a+s+t;e++)r.set(i,e,e===a+1?"rock3":tc(i,e,o))}return r.outline()}function tf(t,e,a,s,o){let r=new th,i=Math.max(1,Math.round(.22*a));for(let o=0;o<s;o++){let l=e-o,n=o/(s-1),p=n>.86?i+1:n>.74?i:Math.max(i,Math.round(a/2*Math.sin(Math.PI*Math.min(1,.15+1.1*n))));for(let e=t-p;e<=t+p;e++)r.set(e,l,e===t-p+1?"clay3":e>=t+p-1?"clay2":"clay")}r.outline();let l=e-Math.round(.55*s);for(let e=t-a;e<=t+a;e++)r.get(e,l)&&"ink"!==r.get(e,l)&&r.set(e,l,(e+o)%3?"ochre":"clay2");return r}function tk(t,e,a,s){let o=new th;for(let r=e;r<e+s;r++)for(let e=t;e<t+a;e++)o.set(e,r,(e-t)%3==2?"bark2":"bark");o.outline();let r=e+Math.floor(s/2);for(let e=t+1;e<t+a-1;e++)o.set(e,r,"sinew");return o}function tw(t,e,a,s){let o=new th;for(let r=0;r<s;r++){let i=Math.round(a/2*Math.sqrt(Math.max(.15,1-(r/(s-1)*2-1)**2)));for(let a=t-i;a<=t+i;a++)o.set(a,e-r,.15>td(5*a+9*r)?"hide2":"hide")}o.outline();for(let a=1;a<s-1;a++)o.set(t,e-a,"sinew");for(let r=t-Math.round(a/2)+1;r<t+Math.round(a/2);r++)"ink"!==o.get(r,e-Math.floor(s/2))&&o.set(r,e-Math.floor(s/2),"sinew");return o}function tb(t,e,a,s){let o=new th;for(let r=0;r<s;r++){let i=Math.round(a/2*(1-(r/s)**1.6));for(let a=t-i;a<=t+i;a++){let t=td(11*a+31*r);o.set(a,e-r,t<.3?"nut2":t<.36?"ink":"nut")}}return o.outline()}let tv=[".kk...kk.","kwwkkkwwk",".kwwwwbk.","kwbkkkbbk",".kk...kk."],tu=[".k.k.","kwkwk",".kwk.",".kwk.",".kbk.",".kwk.","kwkbk",".k.k."],tx=[".kkkkk.","kwwwwwk","kwkwkwk","kwwbwwk",".kwbwk.",".kkkkk."],t$=[".knk.","kllMk","klllk","kMllk",".klk.",".klk.","..k.."],tm=["..kk..",".kwwk.","kwbbwk","kwwbwk","kwbbwk",".kwwk.","kwkkwk","kk..kk"],tM=[".o.o.o..",".o.o.o..",".ooooo.o",".oooooo.",".ooooo..","..ooo..."],ty=V.p(t=>{let e=Math.floor(t/4),a=t<70?5:7,s=new th,o=new th;for(let t=0;t<650;t++){let e=Math.round(2*td(7*Math.floor(t/6)));for(let s=0;s<a+e;s++)o.set(t,s,s===a+e-2?"rock2":tc(t,s,5))}for(let t=9;t<650;t+=23){let s=Math.min(e-a-1,3+Math.floor(6*td(t)));for(let e=0;e<s;e++){let r=e<s/3?2:+(e<2*s/3);for(let s=t-r;s<=t+r;s++)o.set(s,a+e,tc(s,e,9))}}s.put(o.outline());let r=[t$,tm,tu,t$,tx],i=[t$,tu],l=e-a-1;for(let t=21,e=0;t<650;t+=23,e++){let o=l>=14?r[e%r.length]:i[e%i.length],n=Math.max(1,Math.min(3,l-o.length));if(!(o.length+n>l+1)){for(let e=0;e<n+1;e++)s.set(t,a+e,"sinew");s.sprite(o,t-Math.floor(o[0].length/2),a+1+n)}}return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${s.paths(0,0,4)}</svg>`}),tH=V.O(()=>{let t=new th,e=new th,a=new th,s=new th;t.put(tg(30,67,30,4,3)),t.put(tf(35,29,8,12,1)).put(tf(43,29,6,8,2)),t.put(tw(51,29,8,7)).put(tw(49,23,6,5)),t.put(tk(56,20,10,10)),t.sprite(tx,58,14);for(let e=12;e<22;e++)t.set(21+Math.floor((e-12)/4),e,"wood").set(22+Math.floor((e-12)/4),e,"wood2");t.sprite(["kkk","kHk","kkk"],20,10);let o=(t,e)=>{for(let[a,s]of[[0,3],[1,6],[2,5],[3,2]]){let o=s+(e?a%2?-1:1:a%2?1:-1);for(let e=0;e<o;e++)t.set(19+a,9-e,e<o/2?"fl2":"fl")}};for(let[t,r]of(o(e,0),o(a,1),[[16,6],[26,5],[18,1],[24,2],[15,10],[27,9]]))s.set(t,r,"fl");return t.put(tg(0,29,72,4,7)),t.put(tk(1,61,9,11)).put(tk(10,64,8,8)),t.put(tf(23,71,8,13,3)),t.put(tk(2,53,7,8)),t.put(tb(9,103,18,8)),t.put(tb(20,103,9,4)),t.sprite(tv,17,94).sprite(tv,22,98,!0).sprite(tv,13,99).sprite(tx,22,92),`<svg class="wall" viewBox="0 0 340 520" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${t.paths(0,0,5)}
    <g class="glow">${s.paths(0,0,5)}</g><g class="fa">${e.paths(0,0,5)}</g><g class="fb">${a.paths(0,0,5)}</g></svg>`}),tV=V.O(()=>{let t=new th().put(tg(0,149,4,7,11)),e=new th().rect(64,0,22,12,"hide");for(let[t,a]of[[64,0],[85,0],[64,11],[85,11]])e.m.delete(`${t},${a}`);for(let a of(t.put(e.outline()),[66,83]))t.set(a,1,"sinew").set(a,10,"sinew");return t.sprite(tM,71,3),`<svg class="rtop" viewBox="0 0 600 48" preserveAspectRatio="none" aria-hidden="true">${t.paths(0,0,4)}</svg>`}),tZ=V.O(()=>{let t=new th;for(let e=0;e<125;e++)for(let a=2;a<10;a++)2===a&&(e<2||e>122)||t.set(e,a,3===a?"bark":(e+ +(a>5))%4==0?"bark2":"bark");t.outline();for(let e=12;e<120;e+=25)if(Math.abs(e-62)>6)for(let a=2;a<10;a++)t.set(e,a,"sinew").set(e+1,a,a%2?"sinew":"ink");return t.sprite(["kk.....kk","kwkkkkkwk",".kwwwwbk.","kwbkkkbbk","kk.....kk"],58,1),`<svg class="ctop" viewBox="0 0 500 40" preserveAspectRatio="none" aria-hidden="true">${t.paths(0,0,4)}</svg>`}),tL=V.O(()=>{let t=new th,e=new th,a=new th;for(let t=21;t<=23;t++)for(let a=9;a<=17;a++)(21!==t||9!==a&&17!==a)&&e.set(a,t,tc(a,t,2));t.put(e.outline());for(let e=6;e<=20;e++)t.set(13,e,"wood").set(14,e,"wood2");for(let e=1;e<=26;e++)t.set(e,e<14?6:5,"wood").set(e,e<14?7:6,"wood2");t.sprite([".nn.","nkkn",".nn."],12,4);for(let e=8;e<16;e++)t.set(2,e,"sinew").set(7,e,"sinew");for(let e=7;e<13;e++)t.set(21,e,"sinew").set(26,e,"sinew");t.put(new th().rect(0,16,10,2,"rock").outline()).put(new th().rect(19,13,10,2,"rock").outline()),t.sprite([".kkkk.","kLssSk","ksssSk",".kkkk."],2,12),t.put(tb(24,12,7,3));for(let t=12;t<=23;t++)for(let e=31;e<=53;e++){let s=12===t?3:+(13===t);e>=31+s&&e<=53-s&&a.set(e,t,"rock2"===tc(e,t,4)?"rock2":"rock3")}for(let[e,s,o]of(t.put(a.outline()),[[34,14,2],[34,19,1]]))for(let a=0;a<o;a++){let o=e+9*a;for(let e=0;e<4;e++)for(let a=0;a<4;a++)t.set(o+2*e,s+a,"scratch");for(let e=0;e<4;e++)t.set(o+7-2*e,s+e,"scratch")}for(let e=0;e<4;e++)t.set(43,19+e,"scratch").set(45,19+e,"scratch");return t.sprite([".kk.","kTTk","kTTk",".kmk",".kmk",".kkk"],26,18),`<svg class="dtop" viewBox="0 0 220 96" aria-hidden="true">${t.paths(0,0,4)}</svg>`}),t_=V.O(()=>{let t=new th().put(tf(8,12,14,9,0));for(let e of(t.sprite(["...kkkk.....","..kgggGk.kk.",".kgGgggGkgGk","kgggGgggggGk"],2,0),[3,5,7,9,11,13]))"ink"===t.get(e,4)&&t.set(e,4,e%4==1?"gold2":"gold");return`<svg class="coin" viewBox="0 0 64 52" aria-hidden="true">${t.paths(0,0,4)}</svg>`}),tC=V.O(()=>{let t=new th;for(let e=0;e<10;e++)for(let a=0;a<68;a++)t.set(a,e,"rock3"===tc(a,e,6)?"rock":"rock2"===tc(a,e,6)?"rock2":"stone");for(let e of[22,45])for(let a=0;a<10;a++)t.set(e,a,"ink");for(let e of[4,50])for(let a=0;a<4;a++)for(let s=3;s<7;s++)t.set(e+2*a,s,"ochre");for(let e of[4,50])for(let a=0;a<4;a++)t.set(e+2*a,6-a,"ochre");return t.sprite(["o.o.o.","ooooo.","oooooo",".ooo.."],30,3),`<svg class="dfront" viewBox="0 0 340 50" preserveAspectRatio="none" aria-hidden="true">${t.paths(0,0,5)}</svg>`}),tq=":is(svg.top, svg.wall, svg.rtop, svg.ctop, svg.dtop, svg.coin, svg.dfront)",tj={legion:C,cats:z,monkeys:O,veggies:I,"42brothers":W,cherts:tl,ugabugi:{id:"ugabugi",top:ty,wall:tH,rackTop:tV,chestTop:tZ,desk:tL,coinChest:t_,deskFront:tC,css:`
    .room { --gw-st-wall: #33271f; --gw-st-floor: #4a3a2c; --gw-st-rack: #221812; --gw-st-post: #6e6a66; --gw-st-plank: #8a847c; --gw-st-plank-edge: #4e4a46;
      --gw-st-chest: #221812; --gw-st-chest-line: #8a5a34; --gw-st-plate: #efe3c8; --gw-on-st-plate: #2a1a12; --gw-st-trim: #d98a2b;
      --gw-st-desk: #6e6a66; --gw-st-desk-top: #8a847c; --gw-st-panel: #221812; --gw-st-ore: #3a2c22; --gw-st-bubble: #f4ead2; --gw-on-st-bubble: #2a1a12;
      /* cave rock: blocky light and shade over the dark stone, torchlight from the wall */
      background: radial-gradient(circle at 80% 22%, rgba(255, 150, 50, .12), transparent 30%),
        conic-gradient(rgba(255, 255, 255, .03) 25%, transparent 0 50%, rgba(0, 0, 0, .18) 0 75%, transparent 0) 0 0 / 64px 44px,
        conic-gradient(rgba(0, 0, 0, .1) 25%, transparent 0 50%, rgba(255, 255, 255, .025) 0 75%, transparent 0) 12px 8px / 16px 16px, #33271f; }
    .room::after { background: linear-gradient(#2a1a12, #2a1a12) top / 100% 4px no-repeat,
      conic-gradient(rgba(0, 0, 0, .22) 25%, transparent 0 50%, rgba(255, 255, 255, .05) 0 75%, transparent 0) 0 4px / 24px 12px, #4a3a2c; }

    ${tq} { shape-rendering: crispEdges; }
    ${tq} .ink { fill: #2a1a12; } ${tq} .bone { fill: #efe3c8; } ${tq} .bone2 { fill: #c9bfa6; } ${tq} .sinew { fill: #a8641e; }
    ${tq} .rock { fill: #8a847c; } ${tq} .rock2 { fill: #6e6a66; } ${tq} .rock3 { fill: #a8a298; } ${tq} .stone { fill: #7a746c; }
    ${tq} .hide { fill: #9a6a42; } ${tq} .hide2 { fill: #6e4a2e; } ${tq} .wood { fill: #8a5a34; } ${tq} .wood2 { fill: #5a3a22; }
    ${tq} .bark { fill: #7a5232; } ${tq} .bark2 { fill: #4e3220; }
    ${tq} .clay { fill: #b5613a; } ${tq} .clay2 { fill: #7e3c22; } ${tq} .clay3 { fill: #d98a5a; }
    ${tq} .nut { fill: #a8743a; } ${tq} .nut2 { fill: #6e4622; } ${tq} .leaf { fill: #6a8a3a; } ${tq} .flint { fill: #8a96a0; }
    ${tq} .ochre { fill: #d98a2b; } ${tq} .scratch { fill: #4e4a46; } ${tq} .gold { fill: #f2c94c; } ${tq} .gold2 { fill: #c0902a; }
    ${tq} .fl { fill: #f08a24; } ${tq} .fl2 { fill: #ffd866; }

    /* the torch: two pixel frames taking turns, sparks blink (opacity only) */
    svg.wall .fa { animation: st-fa .5s steps(1, end) infinite; } svg.wall .fb { opacity: 0; animation: st-fb .5s steps(1, end) infinite; }
    svg.wall .glow { animation: st-glow 1.8s steps(3, end) infinite; }
    :host([paused]) :is(svg.wall .fa, svg.wall .fb, svg.wall .glow) { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { :is(svg.wall .fa, svg.wall .fb, svg.wall .glow) { animation: none; } }
    @keyframes st-fa { 0% { opacity: 1; } 50% { opacity: 0; } }
    @keyframes st-fb { 0% { opacity: 0; } 50% { opacity: 1; } }
    @keyframes st-glow { 0%, 100% { opacity: .2; } 50% { opacity: 1; } }

    /* the rack: a rock niche with square pixel corners */
    .rack { border-color: #2a1a12; border-radius: 4px;
      background: linear-gradient(rgba(0, 0, 0, .35), transparent 50px),
        conic-gradient(rgba(255, 255, 255, .025) 25%, transparent 0 50%, rgba(0, 0, 0, .18) 0 75%, transparent 0) 0 0 / 40px 28px, #221812;
      box-shadow: inset 0 0 0 4px #6e6a66, inset 0 0 0 7px #2a1a12, 0 6px 0 rgba(0, 0, 0, .45); }
    /* crates of bark: dark strips and a sinew lash, the rarity color is the crate rim */
    .rack lg-hero-bag { --bag-no: #4e3220; --bag-en-tsh: 0 0 2px #000, 0 0 2px #000, 0 0 3px #000, 0 0 4px #000;
      --gw-cell: linear-gradient(to bottom, transparent 0 46%, rgba(168, 100, 30, .55) 46% 52%, transparent 52%),
        repeating-linear-gradient(90deg, transparent 0 9px, rgba(0, 0, 0, .14) 9px 12px), #b88a5a;
      --gw-cell-common: #4e3220; --gw-cell-r: 2px; --gw-cell-sh: 0 3px 0 rgba(0, 0, 0, .5);
      --gw-cell-empty: rgba(0, 0, 0, .3); --gw-cell-empty-bd: 2px dashed rgba(239, 227, 200, .2); }

    /* the bag: a bark box with a log frame */
    .chest { border-color: #2a1a12; border-radius: 4px;
      background: repeating-linear-gradient(90deg, rgba(0, 0, 0, .14) 0 4px, transparent 4px 16px), #221812;
      box-shadow: inset 0 0 0 4px #7a5232, inset 0 0 0 8px #4e3220, 0 6px 0 rgba(0, 0, 0, .45); }

    /* the desk: a flat stone slab */
    .desk { border-color: #2a1a12; border-radius: 4px; background: #6e6a66; }
  `}};var tz=a("c");a("U9"),a("PP"),a("cs"),a("pt"),a("Ju"),a("OY");class tS extends r.o{static properties={heading:{type:String},ok:{type:String},max:{type:Number},from:{type:String},_n:{state:!0}};static styles=[r.o.styles,s.A`
    :host { position: fixed; inset: 0; z-index: 50; display: grid; place-items: center; padding: 12px; }
    .back { position: absolute; inset: 0; background: rgba(0, 0, 0, .55); }
    .box { position: relative; display: grid; gap: 12px; width: min(380px, 100%); box-sizing: border-box; padding: 16px; border: 3px solid var(--gw-line);
      border-radius: var(--gw-rc); background: var(--gw-panel-pat, none), var(--gw-card); box-shadow: 0 8px 0 rgba(0, 0, 0, .35); color: var(--gw-ink); }
    h3 { margin: 0; font: var(--gw-hdw, 400) 20px/1.2 var(--gw-hd); color: var(--gw-title); text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }
    .have { display: flex; align-items: center; justify-content: space-between; gap: 10px; font: 700 15px/1.2 var(--gw-tx); color: var(--gw-mute); --lg-coin-size: 18px; }
    .have lg-coins { color: var(--gw-ink); }
    .f { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
    label { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 6px; padding: 0 8px; min-height: 48px; border: 2px solid var(--gw-line);
      border-radius: var(--gw-rb); background: var(--gw-in); color: var(--gw-on-in); }
    label lg-icon { --lg-icon-size: calc(22px * var(--gw-coin-k, 1)); }
    input { min-width: 0; width: 100%; padding: 0; border: 0; background: none; color: inherit; text-align: right; font: 800 20px/1 var(--gw-tx); font-variant-numeric: tabular-nums;
      -moz-appearance: textfield; appearance: textfield; }
    input::-webkit-inner-spin-button, input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
    input:focus-visible { outline: none; }
    label:focus-within { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    .all { width: 100%; min-height: 48px; padding: 0; cursor: pointer; border: 2px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-soft); color: var(--gw-ink);
      font: 800 15px/1 var(--gw-tx); }
    .tot { display: flex; align-items: center; justify-content: space-between; gap: 10px; font: 700 15px/1.2 var(--gw-tx); color: var(--gw-mute); --lg-coin-size: 20px; }
    .tot lg-coins { font: var(--gw-hdw, 400) 18px/1 var(--gw-num, var(--gw-hd)); color: var(--gw-ink); }
    .acts { display: flex; flex-wrap: wrap; gap: 8px; }
    .acts .btn { flex: 1 1 auto; min-height: 48px; }
    .btn:disabled { opacity: .5; cursor: default; }
    @media (max-width: 480px) { :host { place-items: end stretch; padding: 0; } .box { width: 100%; border-radius: var(--gw-rc) var(--gw-rc) 0 0; padding: 16px 14px 20px; } }
  `];constructor(){super(),this.heading="Сколько?",this.ok="Готово",this.max=0,this.from="Есть",this._n=0}firstUpdated(){this.renderRoot.querySelector("input")?.focus()}#i(t){return"g"===t?Math.floor(this._n/1e4):"s"===t?Math.floor(this._n/100)%100:this._n%100}#a(t,e){let a=Math.max(0,Number.parseInt(e.target.value,10)||0),s=("g"===t?a:this.#i("g"))*1e4+("s"===t?a:this.#i("s"))*100+("b"===t?a:this.#i("b"));this._n=Math.min(this.max,s),this.requestUpdate()}#s(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}#o(){this._n>0&&this.#s("lg-coins-ok",{n:this._n})}#r=t=>{"Escape"===t.key?(t.stopPropagation(),t.preventDefault(),this.#s("lg-coins-cancel")):"Enter"===t.key&&"INPUT"===t.target.tagName&&(t.preventDefault(),this.#o())};render(){let t=(t,e)=>(0,s.q)`<label><lg-icon name=${`coin-${t}`}></lg-icon>
      <input type="number" inputmode="numeric" min="0" step="1" aria-label=${e} .value=${String(this.#i(t))} @input=${e=>{this.#a(t,e)}}></label>`;return(0,s.q)`<div class="back" @click=${()=>{this.#s("lg-coins-cancel")}}></div>
      <div class="box" role="dialog" aria-modal="true" aria-labelledby="h" @keydown=${this.#r}>
        <h3 id="h">${this.heading}</h3>
        <div class="have"><span>${this.from}</span><lg-coins short .n=${this.max}></lg-coins></div>
        <div class="f">${t("g","Золото")}${t("s","Серебро")}${t("b","Бронза")}</div>
        <button class="all" type="button" @click=${()=>{this._n=this.max}}>Всё</button>
        <div class="tot"><span>Итого</span><lg-coins short .n=${this._n}></lg-coins></div>
        <div class="acts">
          <button class="btn" type="button" ?disabled=${this._n<=0} @click=${()=>{this.#o()}}>${this.ok}</button>
          <button class="btn ghost" type="button" @click=${()=>{this.#s("lg-coins-cancel")}}>Отмена</button>
        </div>
      </div>`}}customElements.get("lg-store-coins")||customElements.define("lg-store-coins",tS);let tR=t=>t&&"object"==typeof t?t:{},tB=t=>"number"==typeof t&&Number.isFinite(t)?t:0,tA=new Map;class tP extends r.o{static properties={open:{type:Boolean,reflect:!0},ch:{type:String},paused:{type:Boolean,reflect:!0},_d:{state:!0},_qty:{state:!0},_money:{state:!0},_grow:{state:!0},_card:{state:!0},_toast:{state:!0},_toastBad:{state:!0},_busy:{state:!0},_wait:{state:!0},_say:{state:!0},_items:{state:!0},_phone:{state:!0},_low:{state:!0},_locked:{state:!0}};static styles=[r.o.styles,f.J,p.g,s.A`
    :host { display: contents; }
    /* layout only: the look (wall, floor, rack, chest, desk, drawings) is the style's room - next/data/storage-rooms/<style>.ts, adopted after these styles */
    .room { position: fixed; inset: 0; z-index: 100; outline: none; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); overflow: clip; color: var(--gw-ink);
      font: 600 15px/1.3 var(--gw-tx); background: var(--gw-st-wall); }
    .room::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 30px; z-index: 0; pointer-events: none; background: var(--gw-st-floor); }
    [data-r="common"] { --rc: var(--gw-r-common); } [data-r="uncommon"] { --rc: var(--gw-r-uncommon); } [data-r="rare"] { --rc: var(--gw-r-rare); }
    [data-r="epic"] { --rc: var(--gw-r-epic); } [data-r="legendary"] { --rc: var(--gw-r-legendary); }
    :focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 3px; }
    button { font: inherit; color: inherit; }
    svg.top { position: absolute; left: 0; top: 0; width: 100%; height: 90px; z-index: 0; pointer-events: none; }

    /* top bar: sign, wallet, «Выйти» */
    .bar { position: relative; z-index: 3; display: flex; align-items: center; gap: 12px; padding: 12px 18px 0; }
    .sign { display: grid; padding: 6px 18px 7px; border: 3px solid var(--gw-st-trim); border-radius: 10px; background: var(--gw-st-wall); box-shadow: 0 4px 0 rgba(0, 0, 0, .45);
      font: var(--gw-hdw, 400) 22px/1.05 var(--gw-hd); color: var(--gw-st-trim); text-transform: var(--gw-hd-case, none); letter-spacing: .04em; text-align: center; }
    .sign small { font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); letter-spacing: .12em; text-transform: uppercase; }
    .wallet { display: flex; align-items: center; gap: 10px; margin: 0 auto; padding: 8px 16px; border: 3px solid var(--gw-st-trim); border-radius: 999px; background: var(--gw-st-plate);
      color: var(--gw-on-st-plate); font: 700 15px/1 var(--gw-tx); box-shadow: 0 4px 0 rgba(0, 0, 0, .45); --lg-coin-size: 20px; --lg-coin-wrap: nowrap; }
    .wallet lg-coins { font: var(--gw-hdw, 400) 18px/1 var(--gw-num, var(--gw-hd)); }
    .exit { min-height: 44px; padding: 6px 20px; cursor: pointer; border: 3px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-st-plate); color: var(--gw-on-st-plate);
      font: var(--gw-btw, 400) 17px/1 var(--gw-bt); box-shadow: 0 4px 0 rgba(0, 0, 0, .45); text-transform: var(--gw-btn-case, none); }
    .exit:active { transform: translateY(2px); }

    /* PC: rack | strip | bag chest | the keeper at his desk */
    .main { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr) ${124}px minmax(0, 1fr) 320px; grid-template-rows: minmax(0, 1fr);
      grid-template-areas: "rack mid bag desk"; gap: 14px; min-height: 0; padding: 64px 22px 38px; }
    .left { grid-area: rack; } .mid { grid-area: mid; } .right { grid-area: bag; } .side { grid-area: desk; }
    .more { display: none; }
    .panel { position: relative; display: flex; flex-direction: column; min-width: 0; min-height: 0; }
    .panel > .in { flex: 1 1 auto; min-height: 0; overflow: auto; overflow-x: hidden; padding: 12px 12px 10px; scrollbar-width: thin; scrollbar-color: var(--gw-st-trim) transparent; }
    /* the rack: thick wooden posts, a crown with the stamp; crates stand on shelf boards (the grid background scrolls with the cells, row --bag-row) */
    /* rack and chest are twins: one box (same column width, same borders), the grids one cell size and height (#fitGrid), the bottoms one height (.low) */
    .rack, .chest { box-sizing: border-box; border: 10px solid; border-top-width: 6px; border-bottom-width: 8px; }
    .rack { border-color: var(--gw-st-post); border-radius: 8px; background: var(--gw-st-rack); }
    .low { display: flex; flex-direction: column; }
    svg.rtop { position: absolute; left: -20px; right: -20px; top: -46px; z-index: 1; width: calc(100% + 40px); height: 48px; pointer-events: none; }
    .rack lg-hero-bag { --gw-cell-ears: none; --bag-grid-bg: linear-gradient(to bottom, transparent 0 var(--bag-row, 76px), var(--gw-st-plank) var(--bag-row, 76px) calc(var(--bag-row, 76px) + 5px),
      var(--gw-st-plank-edge) calc(var(--bag-row, 76px) + 5px) calc(var(--bag-row, 76px) + ${8}px)) 0 4px / 100% calc(var(--bag-row, 76px) + ${8}px) repeat-y local; }
    /* the bag chest: a framed box with a lid over it */
    .chest { border-color: var(--gw-st-chest-line); border-radius: 14px; background: var(--gw-st-chest); }
    svg.ctop { position: absolute; left: -12px; right: -12px; top: -36px; z-index: 1; width: calc(100% + 24px); height: 40px; pointer-events: none; }

    /* rack tools: «Новый стеллаж» and «Упорядочить…» */
    .tools { display: flex; align-items: center; gap: 8px; margin-top: 10px; }
    .tools .grow { flex: 1 1 auto; }
    .key { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: 42px; padding: 4px 12px; cursor: pointer; white-space: nowrap;
      font: var(--gw-btw, 400) 15px/1 var(--gw-bt); color: var(--gw-on-st-plate); border: 2px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-st-plate);
      box-shadow: 0 3px 0 rgba(0, 0, 0, .45); text-transform: var(--gw-btn-case, none); --lg-coin-size: 15px; --lg-coin-wrap: nowrap; }
    .key lg-coins { flex: none; max-width: none; }
    .key:disabled { opacity: .5; cursor: default; }
    .key:not(:disabled):active { transform: translateY(2px); box-shadow: 0 1px 0 rgba(0, 0, 0, .45); }
    select { appearance: none; -webkit-appearance: none; flex: none; min-height: 42px; min-width: 0; padding: 4px 32px 4px 14px; cursor: pointer;
      border: var(--gw-dd-bd, 2px solid var(--gw-line)); border-radius: var(--gw-rt); box-shadow: var(--gw-dd-sh, 0 3px 0 var(--gw-line));
      background: linear-gradient(45deg, transparent 50%, var(--gw-dd-arrow, currentColor) 50%) right 18px top 50% / 6px 6px no-repeat,
        linear-gradient(-45deg, transparent 50%, var(--gw-dd-arrow, currentColor) 50%) right 13px top 50% / 6px 6px no-repeat, var(--gw-dd, var(--gw-card));
      color: var(--gw-ink); font: var(--gw-dd-font, var(--gw-btw, 400) 15px/1.2 var(--gw-bt)); }
    select option { background: var(--gw-card); color: var(--gw-ink); font-size: 16px; }

    /* the ore shelf: piles (mounds) on a board, no cells */
    .shelf { margin-top: 12px; }
    .shelf h4 { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; margin: 0 0 6px; font: var(--gw-hdw, 400) 16px/1.2 var(--gw-hd); color: var(--gw-title);
      text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }
    .shelf h4 small { font: 600 14px/1.2 var(--gw-tx); color: var(--gw-mute); text-transform: none; letter-spacing: 0; }
    /* crates are light: the dark number needs no edge, the bright «+N» does (--bag-en-tsh of the room; the cats' one is on a plate) */
    .rack lg-hero-bag { --bag-no-tsh: none; }
    .heaps { display: flex; flex-wrap: wrap; align-items: flex-end; gap: 8px; padding: 6px 6px 0; border-bottom: 10px solid var(--gw-st-plank); box-shadow: 0 4px 0 var(--gw-st-plank-edge);
      user-select: none; -webkit-user-select: none; }
    .heap { display: inline-grid; grid-template-columns: 40px auto; align-items: center; gap: 0 8px; min-height: 50px; padding: 6px 14px 4px 8px; cursor: pointer; text-align: left;
      border: 2px solid var(--rc, var(--gw-line)); border-bottom: 0; border-radius: 28px 28px 4px 4px; background: var(--gw-st-ore); color: var(--gw-ink); font: inherit; -webkit-touch-callout: none; }
    .heap:hover { transform: translateY(-1px); }
    .heap lg-item-art { grid-row: span 2; pointer-events: none; }
    .heap b { font: 700 14px/1.1 var(--gw-tx); }
    .heap small { font: 600 14px/1.1 var(--gw-tx); color: var(--gw-mute); font-variant-numeric: tabular-nums; }
    .heaps .none { padding: 8px 8px 10px; font: 600 14px/1.35 var(--gw-tx); color: var(--gw-mute); }

    /* the strip between the rack and the chest: two buttons at the top of the grids */
    .mid { display: flex; flex-direction: column; justify-content: center; gap: 12px; }
    .mv { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; min-height: 80px; padding: 8px 3px; cursor: pointer; text-align: center;
      font: var(--gw-btw, 400) 15px/1.15 var(--gw-bt); color: var(--gw-on-acc); border: var(--gw-btn-bw, 3px) solid var(--gw-line); border-radius: var(--gw-rt);
      background: var(--gw-acc); box-shadow: 0 4px 0 rgba(0, 0, 0, .45); text-transform: var(--gw-btn-case, none); letter-spacing: normal; }   /* wide style fonts («42 Братухи»): no letter-spacing, else «ПОЛОЖИТЬ» is wider than the strip */
    .mv .ar { font: 800 24px/1 var(--gw-tx); }
    .mv:disabled { opacity: .5; cursor: default; }
    .mv:not(:disabled):active { transform: translateY(3px); box-shadow: 0 1px 0 rgba(0, 0, 0, .45); }
    .mv.ghost { background: var(--gw-st-plate); color: var(--gw-on-st-plate); }

    /* right: wall art, the keeper behind the desk, the desk with scales, the ledger and the coin chest */
    .side { position: relative; display: grid; grid-template-rows: minmax(0, 1fr) auto; min-height: 0; }
    .stagebox { position: relative; min-height: 0; }
    svg.wall { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    .keeper { position: absolute; right: 0; bottom: -56px; z-index: 1; height: min(330px, calc(100% + 46px)); aspect-ratio: 120 / 150; }
    .keeper .who { position: absolute; inset: 0; transform-origin: 50% 100%; animation: sway 4.6s ease-in-out infinite; }
    .keeper .who.a { animation: nod-a .6s ease-out, sway 4.6s ease-in-out .6s infinite; } .keeper .who.b { animation: nod-b .6s ease-out, sway 4.6s ease-in-out .6s infinite; }
    .keeper lg-icon { --lg-icon-w: 100%; --lg-icon-h: 100%; }
    :host([paused]) .keeper .who { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { .keeper .who, .keeper .who.a, .keeper .who.b { animation: none; } }
    @keyframes sway { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(1.4deg); } }
    @keyframes nod-a { 0% { transform: rotate(0deg); } 40% { transform: rotate(-4deg) translateY(2px); } 100% { transform: rotate(0deg); } }
    @keyframes nod-b { 0% { transform: rotate(0deg); } 40% { transform: rotate(4deg) translateY(2px); } 100% { transform: rotate(0deg); } }
    /* the bubble is above the keeper's head, its tail points down at him; it never leaves the desk column */
    .bubble { position: absolute; right: 0; bottom: calc(100% + 8px); z-index: 4; box-sizing: border-box; width: 250px; padding: 10px 14px; border: 3px solid rgba(0, 0, 0, .55); border-radius: 16px;
      background: var(--gw-st-bubble); color: var(--gw-on-st-bubble); font: 700 15px/1.3 var(--gw-tx); box-shadow: 0 4px 0 rgba(0, 0, 0, .35); transition: opacity .2s, transform .2s; }
    .bubble::after { content: ""; position: absolute; right: 60px; top: 100%; border: 12px solid transparent; border-top-color: var(--gw-st-bubble); }
    .bubble small { display: block; font: 800 13px/1.3 var(--gw-tx); text-transform: uppercase; letter-spacing: .08em; opacity: .7; }
    .bubble.off { opacity: 0; transform: translateY(6px); }
    .desk { position: relative; z-index: 2; display: grid; padding: 16px 12px 0; border: 4px solid var(--gw-line); border-radius: 10px 10px 4px 4px; background: var(--gw-st-desk);
      box-shadow: 0 6px 0 rgba(0, 0, 0, .45); }
    .desk::before { content: ""; position: absolute; left: -10px; right: -10px; top: -10px; height: 18px; border: 4px solid var(--gw-line); border-radius: 8px; background: var(--gw-st-desk-top); }
    svg.dtop { position: absolute; left: 4px; bottom: calc(100% + 4px); z-index: 3; width: 200px; height: 87px; pointer-events: none; }
    svg.dfront { display: block; width: 100%; height: 50px; margin-top: 10px; }
    /* the coin chest on the desk board: chest, «Монеты на складе» and the sum, «Положить» / «Забрать» */
    .money { position: relative; z-index: 1; display: grid; grid-template-columns: 64px minmax(0, 1fr); align-items: center; gap: 10px 12px; padding: 12px 14px 14px;
      border: 3px solid var(--gw-st-trim); border-radius: 10px; background: var(--gw-st-panel); }
    svg.coin { width: 64px; height: 52px; }
    .money .lb { display: grid; gap: 4px; min-width: 0; font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); --lg-coin-size: 20px; }
    .money lg-coins { font: var(--gw-hdw, 400) 18px/1 var(--gw-num, var(--gw-hd)); color: var(--gw-ink); --lg-coin-wrap: nowrap; }
    .money .btns { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .money .key { min-height: 44px; font-size: 16px; }

    /* «Новый стеллаж?», the bottom line */
    .veil { position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; padding: 16px; background: rgba(0, 0, 0, .55); }
    .ask { box-sizing: border-box; width: min(420px, 100%); display: grid; gap: 12px; padding: 20px 22px; border: 4px solid var(--gw-st-trim); border-radius: 16px;
      background: var(--gw-st-plate); color: var(--gw-on-st-plate); box-shadow: 0 10px 0 rgba(0, 0, 0, .4); text-align: center; }
    .ask h3 { margin: 0; font: var(--gw-hdw, 400) 26px/1.1 var(--gw-hd); text-transform: var(--gw-hd-case, none); }
    .ask p { margin: 0; font: 700 15px/1.35 var(--gw-tx); --lg-coin-size: 15px; --lg-coin-wrap: nowrap; }
    .ask p lg-coins { display: inline-flex; vertical-align: middle; }
    .ask .price { display: inline-flex; justify-content: center; align-items: center; gap: 8px; font: 800 17px/1 var(--gw-tx); --lg-coin-size: 18px; --lg-coin-wrap: nowrap; }
    .ask .yn { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 4px; }
    .ask .btn { min-height: 50px; cursor: pointer; border: var(--gw-btn-bw, 3px) solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-acc); color: var(--gw-on-acc);
      font: var(--gw-btw, 400) 18px/1 var(--gw-bt); box-shadow: 0 4px 0 rgba(0, 0, 0, .45); text-transform: var(--gw-btn-case, none); }
    .ask .btn.ghost { background: var(--gw-card); color: var(--gw-ink); }
    .ask .btn:disabled { opacity: .5; cursor: default; }
    .ask .why { color: var(--gw-on-st-plate); opacity: .8; font-weight: 600; }
    .ask .btn:active { transform: translateY(2px); }
    .toast { position: absolute; left: 50%; bottom: 44px; z-index: 21; max-width: calc(100% - 32px); margin: 0; padding: 10px 16px; transform: translateX(-50%); border-radius: 10px;
      background: var(--gw-toast); color: var(--gw-on-toast); font: 700 15px/1.3 var(--gw-tx); box-shadow: 0 4px 0 rgba(0, 0, 0, .4); }
    .toast.bad { background: var(--gw-toast-bad); color: var(--gw-on-bad); }
    .room > .state { position: relative; z-index: 3; place-self: center; padding: 18px 22px; border-radius: 12px; background: var(--gw-st-panel); }
    .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

    /* narrower PC: a narrower desk column */
    @media (max-width: 1440px) and (min-width: ${1024}px) { .main { grid-template-columns: minmax(0, 1fr) ${124}px minmax(0, 1fr) 280px; } }
    @media (max-width: ${1300}px) and (min-width: ${1024}px) {
      .main { grid-template-columns: minmax(0, 1fr) 96px minmax(0, 1fr) 220px; gap: 10px; padding-left: 12px; padding-right: 12px; }
      .mv { font-size: 14px; padding: 8px 2px; }
      .panel > .in { padding: 10px 8px 8px; }
      .rack, .chest { border-left-width: 8px; border-right-width: 8px; }
      .keeper { height: min(230px, calc(100% + 46px)); bottom: -40px; }
      .bubble { font-size: 14px; padding: 8px 10px; }
      svg.dtop { width: 140px; height: 61px; }
      .desk { padding: 14px 8px 0; }
      .money { grid-template-columns: 44px minmax(0, 1fr); gap: 8px; padding: 8px; }
      svg.coin { width: 44px; height: 36px; }
      .money .key { min-height: 40px; padding: 4px 6px; font-size: 15px; }
      .tools .key { white-space: normal; }
      /* ore piles smaller, wrapping into rows (nothing cut at the rack edge) */
      .heaps { gap: 6px; }
      .heap { flex: none; grid-template-columns: 30px auto; gap: 0 6px; min-height: 42px; padding: 3px 10px 2px 5px; }
      .heap b { font-size: 14px; }
      .heap lg-item-art { --lg-art-size: 30px; }
      .shelf h4 { flex-wrap: wrap; }
      .bubble { width: 200px; }
    }
    /* low PC screen (1366×768): nothing hides under the edge - no hints under the headings, smaller paddings and keeper */
    @media (max-height: ${860}px) and (min-width: ${1024}px) {
      .main { padding-top: 56px; padding-bottom: 34px; }
      lg-hero-bag { --bag-note: none; }
      .sign small { font-size: 12px; }   /* a taller sign takes the third row of the rack */
      .tools { margin-top: 6px; }
      .shelf { margin-top: 8px; }
      .shelf h4 { margin-bottom: 4px; }
      .heap { min-height: 44px; } .heap b, .heap small { font-size: 13px; }
      .keeper { height: min(250px, calc(100% + 46px)); bottom: -44px; }
      .bubble { width: 230px; padding: 8px 12px; font-size: 14px; }
      svg.dtop { width: 160px; height: 70px; }
      svg.dfront { height: 30px; margin-top: 8px; }
      .money { padding: 8px 10px 10px; gap: 8px 10px; }
    }
    /* phone: the keeper and the desk on top, the rack, the strip, the bag chest, then «Новый стеллаж», order and the ore shelf; the room body scrolls */
    @media (max-width: ${1023}px) {
      .room::after { height: 0; }
      svg.top { height: 56px; }
      .bar { gap: 6px; padding: 8px 8px 0; }
      .sign { flex: 0 1 auto; min-width: 0; padding: 4px 8px 5px; font-size: 15px; letter-spacing: 0; border-width: 2px; }
      .sign small { display: none; }
      .wallet { flex: none; margin: 0 auto 0 0; padding: 5px 8px; gap: 6px; font-size: 14px; border-width: 2px; --lg-coin-size: 15px; --lg-coin-gap: 4px; --lg-coin-igap: 1px; }
      .wallet .lb { display: none; }
      .wallet lg-coins { font-size: 15px; }
      .exit { flex: none; display: grid; place-items: center; width: 44px; min-height: 44px; padding: 0; border-width: 2px; --lg-icon-size: 20px; }
      .main { display: flex; flex-direction: column; gap: 10px; padding: 14px 8px 16px; overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain; scrollbar-width: none; }
      .main > * { box-sizing: border-box; width: 100%; max-width: ${640}px; align-self: center; }
      .side { display: block; flex: none; }
      .stagebox { height: 124px; }
      svg.wall { display: none; }
      .keeper { right: 2px; bottom: -40px; height: 160px; }
      .bubble { right: calc(100% + 2px); bottom: auto; top: 4px; width: calc(min(100vw, ${640}px) - 150px); padding: 6px 10px; font-size: 14px; line-height: 1.25; border-width: 2px; }
      .bubble::after { right: auto; left: 100%; top: 12px; border-width: 8px; border-top-color: transparent; border-left-color: var(--gw-st-bubble); }
      svg.dtop { left: 2px; width: 104px; height: 46px; }
      .desk { padding: 12px 8px 8px; border-width: 3px; }
      .desk::before { left: -6px; right: -6px; top: -8px; height: 12px; border-width: 3px; }
      svg.dfront { display: none; }
      .money { grid-template-columns: 44px minmax(0, 1fr); gap: 6px 10px; padding: 8px 10px; }
      svg.coin { width: 44px; height: 36px; }
      .money .lb { grid-template-columns: auto auto; justify-content: space-between; align-items: center; }
      .money .key { min-height: 42px; font-size: 15px; }
      .panel { flex: none; }
      .panel > .in { overflow: visible; padding: 10px; }
      .rack, .chest { border-width: 4px 6px 6px; }
      .rack { margin-top: 26px; }
      svg.rtop { left: -12px; right: -12px; width: calc(100% + 24px); top: -32px; height: 34px; }
      .chest { margin-top: 22px; }
      svg.ctop { top: -26px; height: 30px; }
      .mid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 0; }
      .mid .mv { flex-direction: row; gap: 8px; min-height: 48px; padding: 6px 8px; font-size: 14px; white-space: nowrap; }
      .mid .mv .ar { font-size: 18px; }
      .more { display: flex; flex: none; padding: 10px; }
      .more .tools { flex-wrap: wrap; margin-top: 0; }
      .more .tools .grow { flex-basis: 100%; }
      .more .tools select { flex: 1 1 100%; }
      .more .shelf { margin-top: 10px; }
      .toast { bottom: 20px; }
    }
  `];#l=0;#n=0;#p=0;#d="";#h=0;#c=!1;#g=new c.A;#f=!1;#k=null;#w=null;#b=()=>{this._phone=!!this.#k?.matches,this._low=!!this.#w?.matches};#v=t=>{"Escape"!==t.key||!this.open||this._card||this._qty||this._money||this.#u.menuOpen||(t.preventDefault(),t.stopPropagation(),null!==this._grow?this.#x():this.#$())};#m=t=>{!this.open||!this._d||t.composedPath().includes(this)||this.renderRoot.querySelector(".room")?.focus()};#M=new i.e(this);#y=new l.A(this);#u=new f.d(this);#H=null;#V=new n.U(this,{load:()=>this.#Z(),pollMs:6e5,bg:this.#M});constructor(){super(),this.open=!1,this.ch="",this.paused=!1,this._d=null,this._qty=null,this._money=null,this._grow=null,this._card=null,this._toast="",this._toastBad=!0,this._busy=!1,this._wait=!1,this._say="",this._items=null,this._phone=!1,this._low=!1,this._locked=0}connectedCallback(){super.connectedCallback(),g.A().then(t=>{t&&(this._items=t)}),this.#k=matchMedia("(max-width: 1023px)"),this.#k.addEventListener("change",this.#b),this.#w=matchMedia("(max-height: 860px)"),this.#w.addEventListener("change",this.#b),this.#b(),document.addEventListener("keydown",this.#v),document.addEventListener("focusin",this.#m),addEventListener("resize",this.#L)}disconnectedCallback(){super.disconnectedCallback(),this.#k?.removeEventListener("change",this.#b),this.#w?.removeEventListener("change",this.#b),document.removeEventListener("keydown",this.#v),document.removeEventListener("focusin",this.#m),removeEventListener("resize",this.#L)}async #Z(){if(!this.ch)return null;let[t,e,a]=await Promise.all([d.O(this.ch),d.v(this.ch),d.u(this.ch)]);if("none"===t)throw p.Y();let s="Не загрузилось: Склад";if("down"===t||"slow"in t)throw p.T(t,s);if("down"===e||"slow"in e)throw p.T(e,s);if("down"===a||"slow"in a)throw p.T(a,s);return this.#_(t)?{coins:t.coins,bag:e,store:a}:this.#V.data??null}#_(t){let e=this.#g.look("storage"===t.door,()=>{this.#V.nudge()});return this._wait="wait"===e,"left"!==e&&"none"!==e||(this.#$(),!1)}#$(){this.#f||(this.#f=!0,this.dispatchEvent(new CustomEvent("lg-close",{bubbles:!0,composed:!0})))}async #C(t,e){let a=this.ch;this._busy=!0,this._toast="";try{let s=await h.D(a,t,{...e,win:1}),o="down"!==s&&s.ok&&s.reply&&"object"==typeof s.reply?s.reply:null,r=o?.win;if(r&&"object"==typeof r&&r.view&&"object"==typeof r.view&&r.bag&&"object"==typeof r.bag&&this.ch===a){let t=d.t(r.view),e=r.store&&"object"==typeof r.store?d.a(r.store):this.#V.data?.store;this.#_(t)&&(e?this.#V.set({coins:t.coins,bag:d.M(r.bag),store:e}):await this.#V.nudge())}else await this.#V.nudge();return"down"===s?this.#q("Шлюз не ответил - попробуй ещё раз"):s.ok||("Подойди к кладовщику в городе"===s.error?this.#$():this.#q(s.error)),"down"!==s&&s.ok?{ok:!0,reply:o&&"r"in o?o.r:s.reply}:s}finally{this._busy=!1}}#j(){return!!this.ch&&!!this._d&&!this._busy&&!this._wait}async #z(t,e,a,s){if(!this.#j())return;let o="bag"===e,r=await this.#C(o?"storePut":"storeTake",{id:t,...void 0!==a?{n:a}:{},...void 0!==s?{cell:s}:{}});if("down"===r||!r.ok)return;let i=tR(r.reply),l=tB(o?i.moved:i.took),n=tB(i.left);this.#S(o?"put":"take"),l<(a??l+n)&&this.#q(o?`Положено ${l}, осталось в сумке ${n}`:`Взято ${l}, осталось на складе ${n}`,!1)}#R(t,e,a){let s=this.#B(t,e);if(s&&"worn"!==s.place&&this.#j()){if(s.n>1){this._qty={id:t,from:e,...void 0!==a?{cell:a}:{}};return}this.#z(t,e,void 0,a)}}async #A(t){if(!this.#j())return;let e="bag"===t,a=await this.#C("storeAll",{dir:e?"put":"take"});if("down"===a||!a.ok)return;let s=tR(a.reply),o=tB(s.moved),r=tB(s.left);this.#S(e?"put":"take"),r>0&&this.#q(`Перенесено ${o}, не влезло ${r}`,!1)}#P(){let t=this._d;if(!t||!this.#j()||t.store.size>=200)return;let e=$(t.store.buys);if(e>t.coins){this.#S("poor"),this.#q(x.H);return}this._grow={price:e,coins:t.coins}}#x(){this._grow=null,this.updateComplete.then(()=>{this.renderRoot.querySelector(".tools .key.grow")?.focus()})}async #O(){let t=this._grow;if(null===t||!this.#j()||t.price>(this._d?.coins??0))return;this._grow=null;let e=await this.#C("storeExpand",{price:t.price});"down"!==e&&(e.ok?this.#S("grow"):e.error===x.H&&this.#S("poor"))}async #Q(t,e){if(!this.#j())return;let a=await this.#C("storeCoins",{dir:t,n:e});"down"!==a&&a.ok&&this.#S(t)}#T(t,e,a){let s=this._d;s&&this.#j()&&("store"===e?s.store.items.find(e=>e.id===t)?.cell!==a&&this.#C("storeMove",{id:t,cell:a}):"bag"===e&&u.O(s.bag.items,s.bag.size).get(t)!==a&&this.#C("move",{id:t,cell:a}))}#E(t){this.#j()&&this.#C("storeSort",{by:t,style:g.x()})}#Y(){let t=this._d;return t?[...t.bag.items,...t.store.items]:[]}#B(t,e){let a="store"===e?"store":"sore"===e||"ore"===e?"ore":"bag";return"ore"===a?"sore"===e?this._d?.store.ores.find(e=>e.id===t):this._d?.bag.items.find(e=>e.id===t&&"ore"===e.place):this.#Y().find(s=>s.id===t&&(s.place===a||"bag"===e&&"worn"===s.place))}entry(t,e){let a=this.#B(t,"qty"===e?this._qty?.from??"bag":e);if(!a)return null;let s="bag"===a.place||"worn"===a.place;return{item:a.item,worn:"worn"===a.place,wear:s&&b.R(g.P(a.item)?.slot??""),enh:a.enh,n:a.n}}plan(t,e){let a=this.renderRoot,s=a.querySelector("lg-hero-bag.bag"),o=a.querySelector("lg-hero-bag.store"),r=this.#B(t,e);if(!r||!s||!o||"bag"!==e&&"store"!==e)return null;let i=[];"bag"===e?(i.push(...w.f(o,"store")),o.gridEl&&i.push({el:o.gridEl,to:"store"}),i.push(...w.f(s,"cell"))):(i.push(...w.f(s,"bag")),s.gridEl&&i.push({el:s.gridEl,to:"bag"}),i.push(...w.f(o,"cell")));let l=i.filter(t=>t.el.getClientRects().length>0);return l.length?{item:r.item,targets:l,hosts:[s,o]}:null}drop(t,e,a){if("cell"===e.to){void 0!==e.cell&&this.#T(t,a,e.cell);return}"bag"===a&&"store"===e.to?this.#R(t,"bag",e.cell):"store"===a&&"bag"===e.to&&this.#R(t,"store",e.cell)}pick(t,e){this.#h++,"bag"===e||"store"===e?this.#R(t,e):"sore"===e&&this.#z(t,"store")}quick(t,e){return("bag"===e||"store"===e)&&(this.#R(t,e),!0)}menu(t,e){let a=this.entry(t,e);return a&&("bag"===e||"store"===e)?k.f(a,["bag"===e?{act:"store",label:"На склад"}:{act:"take",label:"В сумку"}],{equip:"bag"===e}):a?k.f(a,[],{equip:!1}):[]}choose(t,e,a,s){"info"===t?this.card(e,a,s,this._phone):(this._card=null,"store"===t&&"bag"===a?this.#R(e,"bag"):"take"===t&&"store"===a?this.#R(e,"store"):("equip"===t||"unequip"===t)&&this.#j()&&this.#C(t,{id:e}))}card(t,e,a,s){let o=this.#B(t,e);o&&(this._card={id:t,from:e,entry:"bag"===o.place||"worn"===o.place?o:{...o,id:0},anchor:a,sheet:s})}busy(){return this._busy||this._wait}scrollRoots(){let t=this.renderRoot.querySelector(".main");return t?[this.renderRoot,t]:[this.renderRoot]}sort(t){v.r.some(e=>e.id===t)&&this.#j()&&this.#C("sort",{by:t,style:g.x()})}carded(){return!!this._card}touchDrag(){return!0}dragScroller(){return this.renderRoot.querySelector(".wb")}#S(t,e=!0){e&&this.#h++;let a=performance.now();if(this._say&&!y.has(t)&&a-this.#p<1500)return;let s=++this.#n;this.#p=a,this._say=this.#d=H._(M[t],this.#d),tz.u(4e3).then(()=>{this.#n===s&&(this._say="")})}#G(){if(this.#c||this.#M.bg||!this.open)return;this.#c=!0;let t=this.#h,e=H.G["0"]+Math.random()*(H.G["1"]-H.G["0"]);tz.u(e).then(()=>{this.#c=!1,this.isConnected&&this.open&&!this.#M.bg&&(t!==this.#h||this._qty||this._money||null!==this._grow||this.#S("idle",!1),this.#G())})}#q(t,e=!0){let a=++this.#l;this._toast=t,this._toastBad=e,tz.u(6e3).then(()=>{this.#l===a&&(this._toast="")})}#F(){let t=this.renderRoot.querySelector("lg-hero-bag.store"),e=this.renderRoot.querySelector("lg-hero-bag.bag"),a=t=>t?.shadowRoot?.querySelector(".grid > .cell")?.offsetHeight??0;if(this._phone){for(let s of[t,e]){let t=a(s);s&&t&&(s.style.removeProperty("--bag-cell-max"),s.style.setProperty("--bag-row",`${t}px`),s.style.setProperty("--bag-grid-h",`${3*t+16+10}px`))}this.#I(3);return}let[s,o]=[t,e].map(t=>{let e=t?.closest(".in"),a=e?.querySelector(".low"),s=t?.shadowRoot?.querySelector(".grid");return t&&e instanceof HTMLElement&&a&&s?{el:t,inn:e,low:a,grid:s}:null});if(!s||!o)return;for(let t of[s,o]){for(let e of["--bag-grid-h","--bag-grid-min","--bag-cell-max","--bag-chips-mb","--cz"])t.el.style.removeProperty(e);t.low.style.removeProperty("min-height")}let r=t=>t.low.getBoundingClientRect().bottom-t.grid.getBoundingClientRect().bottom+Number.parseFloat(getComputedStyle(t.inn).paddingBottom),i=[s,o].map(t=>({top:t.grid.getBoundingClientRect().top-t.inn.getBoundingClientRect().top+t.inn.scrollTop,cell:a(t.el),below:r(t)})),[l,n]=i,p=Math.max(l.cell,n.cell);if(!p)return;let d=Math.max(l.top,n.top),h=Math.max(l.below,n.below),c=Math.min(s.inn.clientHeight,o.inn.clientHeight)-d-h,g=Math.max(2,Math.floor((c-10+8)/(p+8))),f=Math.floor((c-10-8*g)/(g+1));f>=.82*p&&f>=56&&(g++,p=f);let k=`${g*p+(g-1)*8+10}px`;[s,o].forEach((t,e)=>{let a=i[e];p<a.cell&&t.el.style.setProperty("--bag-cell-max",`${p}px`),t.el.style.setProperty("--cz",Math.max(1,p/76).toFixed(3)),t.el.style.setProperty("--bag-row",`${p}px`),t.el.style.setProperty("--bag-grid-h",k),t.el.style.setProperty("--bag-grid-min",k),d>a.top&&t.el.style.setProperty("--bag-chips-mb",`${d-a.top}px`)});let w=[s,o].map(t=>({p:t,h:t.low.offsetHeight,below:r(t)})),b=Math.max(...w.map(t=>t.below));for(let t of w)b>t.below&&t.p.low.style.setProperty("min-height",`${t.h+b-t.below}px`);this.#I(g)}#I(t){let e=this.renderRoot.querySelector("lg-hero-bag.bag")?.shadowRoot?.querySelector(".grid"),a=this._d?.bag.size??0,s=e?getComputedStyle(e).gridTemplateColumns.split(" ").filter(Boolean).length:0,o=s?Math.max(0,t*s-a):0;o!==this._locked&&(this._locked=o)}#N=!1;#L=()=>{this.#U()};#U(){this.#N||(this.#N=!0,tz.u(0).then(()=>{this.#N=!1,this.open&&this.#F()}))}willUpdate(t){this.paused=this.#M.bg,this.#D(),(t.has("ch")||t.has("open")&&this.open)&&(this.#f=!1,this.#g.reset()),t.get("ch")&&this.#V.nudge();let e=this.#V.data;e&&e!==this._d&&(this._d||this.#S("hello",!1),this._d=e),this._d&&this.open&&!this.#M.bg&&this.#G(),t.has("open")&&!this.open&&(this._qty=null,this._money=null,this._grow=null,this._card=null,this.#u.reset())}#D(){let t=tj[this.#y.style]??C;if(t!==this.#H&&this.renderRoot instanceof ShadowRoot){let e;this.#H=t,s.R(this.renderRoot,[...tP.elementStyles,((e=tA.get(t))||(e=s.i(t.css),tA.set(t,e)),e)])}}#K=!1;#J=!1;#W=0;updated(t){t.has("open")&&!this.open&&(this.#J=!1),this.open&&this._d&&!this.#J&&(this.#J=!0,this.renderRoot.querySelector(".room")?.focus()),t.has("_grow")&&this._grow&&!t.get("_grow")&&this.renderRoot.querySelector(".grow-ask .yes:not(:disabled), .grow-ask .ghost")?.focus();let e=this._d?.bag.size??0;e!==this.#W&&(this.#W=e,this.#K&&this.#U()),this.open&&(t.has("open")||t.has("_phone")||t.has("_low")||t.has("_items")||!this.#K)&&(this.#K=!!this._d,this.#U())}#X(){let t=this._say;return(0,s.q)`<div class="keeper"><div class=${`bubble${t?"":" off"}`} role="status" aria-live="polite"><small>${m}</small><span class="tx">${t||this.#d}</span></div>
      <div class=${`who ${this.#n%2?"a":"b"}`}><lg-icon set="ui" name="keeper" label=${m}></lg-icon></div></div>`}#tt(t,e){return(0,s.q)`<div class="money">${(0,o.T)(e.coinChest())}<span class="lb">Монеты на складе <lg-coins short .n=${t.store.coins}></lg-coins></span>
      <div class="btns"><button class="key" type="button" ?disabled=${t.coins<=0||this._busy} @click=${()=>{t.coins>0&&(this._money="put")}}>Положить</button>
        <button class="key" type="button" ?disabled=${t.store.coins<=0||this._busy} @click=${()=>{t.store.coins>0&&(this._money="take")}}>Забрать</button></div></div>`}#te(t,e){return(0,s.q)`<aside class="side" aria-label="Кладовщик"><div class="stagebox">${this._phone?s.$:(0,o.T)(e.wall())}${this.#X()}</div>
      <div class="desk">${(0,o.T)(e.desk())}${this.#tt(t,e)}${(0,o.T)(e.deskFront())}</div></aside>`}#ta(t,e){let a=t.store,r={size:a.size,used:a.items.length,items:a.items.map(t=>({...t,place:"bag"})),obag:!1,oreSize:0};return(0,s.q)`<section class="panel left rack" aria-label="Склад">${(0,o.T)(e.rackTop())}<div class="in">
      <lg-hero-bag class="store" simple store twin scroll ?compact=${this._phone} heading="Склад" src="store" cap=${200} .bag=${r} note="Нажми или перетащи в сумку"
        @lg-item-pick=${t=>{t.stopPropagation()}}
        @lg-bag-sort=${t=>{t.stopPropagation(),this.#E(t.detail.by)}}></lg-hero-bag>
      ${this._phone?s.$:(0,s.q)`<div class="low">${this.#ts(t)}${this.#to(t)}</div>`}
    </div></section>`}#ts(t){let e=t.store,a=$(e.buys),o=e.size>=200,r=(t,e,a)=>(0,s.q)`<select aria-label=${t}
      @change=${t=>{let e=t.target,s=e.value;e.value="",s&&a(s)}}>
      <option value="" selected>${e}</option>${v.r.map(t=>(0,s.q)`<option value=${t.id}>${t.label}</option>`)}</select>`;return(0,s.q)`<div class="tools">
        <button class="key grow" type="button" ?disabled=${o||this._busy} aria-label=${o?"Склад больше не растёт":`Новый стеллаж: ещё 5 ячеек за ${a}`} @click=${()=>{this.#P()}}>
          ${o?"Склад полон: 200":(0,s.q)`Новый стеллаж +${5} · <lg-coins short .n=${a}></lg-coins>`}</button>
        ${this._phone?(0,s.q)`${r("Упорядочить склад","Порядок склада",t=>{this.#E(t)})}${r("Упорядочить сумку","Порядок сумки",t=>{this.sort(t)})}`:s.$}
      </div>`}#to(t){let e=t.store;return(0,s.q)`<section class="shelf" aria-label="Руда на складе"><h4>Руда на складе<small>${e.ores.length?t.bag.obag?"нажми - в рудную сумку":"нажми - в сумку":""}</small></h4>
        <div class="heaps">${e.ores.length?e.ores.map(e=>{let a=g.P(e.item);return(0,s.q)`<button type="button" class="heap" data-r=${b.S(a?.rarity)} data-drag="sore" data-id=${e.id} aria-label=${`${a?.name??e.item}, ${v.A(e.n)}: ${t.bag.obag?"в рудную сумку":"в сумку"}`}>
            <lg-item-art item=${e.item} size="36"></lg-item-art><b>${a?.name??e.item}</b><small>${v.A(e.n)}</small></button>`}):(0,s.q)`<span class="none">Пусто. Руду сюда - из рудной сумки</span>`}</div></section>`}#tr(t){return this._phone?(0,s.q)`<section class="panel rack more" aria-label="Склад: стеллажи и руда"><div class="in">${this.#ts(t)}${this.#to(t)}</div></section>`:s.$}#ti(t){let e=t.bag.items.some(t=>"bag"===t.place||"ore"===t.place),a=t.store.items.length>0||t.store.ores.length>0;return(0,s.q)`<div class="mid">
      <button class="mv" type="button" ?disabled=${!e||this._busy} @click=${()=>{this.#A("bag")}}><span class="ar" aria-hidden="true">←</span>Положить всё</button>
      <button class="mv ghost" type="button" ?disabled=${!a||this._busy} @click=${()=>{this.#A("store")}}>Взять всё<span class="ar" aria-hidden="true">→</span></button>
    </div>`}#tl(t,e){return(0,s.q)`<section class="panel right chest" aria-label="Сумка">${(0,o.T)(e.chestTop())}<div class="in">
      <lg-hero-bag class="bag" simple ore twin scroll ?compact=${this._phone} .bag=${t.bag} .locked=${this._locked} note="Нажми или перетащи на склад"
        @lg-item-pick=${e=>{e.stopPropagation(),t.bag.items.some(t=>t.id===e.detail.id&&"ore"===t.place)&&this.#z(e.detail.id,"bag")}}></lg-hero-bag>
      ${this._phone?s.$:(0,s.q)`<div class="low" aria-hidden="true"></div>`}
    </div></section>`}#tn(){let t=this._qty,e=t?this.#B(t.id,t.from):void 0,a=e?g.P(e.item):void 0;if(!t||!e||!a)return s.$;let o=()=>{this._qty=null};return(0,s.q)`<lg-shop-qty free item=${e.item} tid=${e.id} name=${a.name} max=${e.n} value=${e.n} heading=${"bag"===t.from?"Сколько положить?":"Сколько взять?"}
      ok=${"bag"===t.from?"На склад":"В сумку"}
      @lg-qty-ok=${a=>{a.stopPropagation(),o(),this.#z(e.id,t.from,a.detail.n,t.cell)}}
      @lg-qty-cancel=${t=>{t.stopPropagation(),o()}}></lg-shop-qty>`}#tp(t){let e=this._money;if(!e)return s.$;let a="put"===e;return(0,s.q)`<lg-store-coins heading=${a?"Положить на склад":"Забрать со склада"} ok=${a?"Положить":"Забрать"} from=${a?"В кошельке":"На складе"}
      max=${a?t.coins:t.store.coins}
      @lg-coins-ok=${t=>{t.stopPropagation(),this._money=null,this.#Q(e,t.detail.n)}}
      @lg-coins-cancel=${t=>{t.stopPropagation(),this._money=null}}></lg-store-coins>`}#td(t){let e=this._grow;if(null===e)return s.$;let a=e.price>t.coins,o=this._busy||this._wait;return(0,s.q)`<div class="veil" @click=${t=>{t.target===t.currentTarget&&this.#x()}}>
      <div class="ask grow-ask" role="alertdialog" aria-modal="true" aria-label="Новый стеллаж?"><h3>Новый стеллаж?</h3>
        <p>Ещё ${5} ячеек: было ${t.store.size}, станет ${Math.min(200,t.store.size+5)}</p>
        <span class="price">Цена: <lg-coins short .n=${e.price}></lg-coins></span>
        <p>Останется: <lg-coins short .n=${Math.max(0,e.coins-e.price)}></lg-coins></p>
        ${a?(0,s.q)`<p class="why">${x.H}</p>`:o?(0,s.q)`<p class="why">Подожди - кладовщик занят</p>`:s.$}
        <div class="yn"><button class="btn yes" type="button" ?disabled=${a||o} @click=${()=>{this.#O()}}>Да</button><button class="btn ghost" type="button" @click=${()=>{this.#x()}}>Нет</button></div></div></div>`}#th(){let t=this._card,e=t?this.menu(t.id,t.from).filter(t=>"info"!==t.act).map(t=>({id:t.act,label:t.label})):[];return(0,s.q)`<lg-item-card ?open=${!!t} ?sheet=${!!t?.sheet} ch=${this.ch} .entry=${t?.entry??null} .anchor=${t?.anchor??null} .acts=${e}
      @lg-card-close=${t=>{t.stopPropagation();let e=this._card?.anchor;this._card=null,e?.isConnected&&e.focus()}}
      @lg-item-act=${t=>{t.stopPropagation();let e=this._card;e&&this.choose(t.detail.cmd,e.id,e.from,e.anchor)}}></lg-item-card>`}render(){if(!this.open)return s.$;this._items;let t=this._d,e=this.#H??tj[this.#y.style]??C;return(0,s.q)`<div class="room" data-room=${e.id} role="dialog" aria-modal="true" aria-label="Склад" tabindex="-1">
      ${(0,o.T)(e.top(this._phone?56:90))}
      <div class="bar"><div class="sign">Склад<small>вещи, монеты, руда</small></div>
        ${t?(0,s.q)`<div class="wallet" title="Монеты"><span class="lb">Кошелёк</span><lg-coins short .n=${t.coins}></lg-coins></div>`:s.$}
        ${this._phone?(0,s.q)`<button class="exit" type="button" aria-label="Выйти" @click=${()=>{this.#$()}}><lg-icon name="close"></lg-icon></button>`:(0,s.q)`<button class="exit" type="button" @click=${()=>{this.#$()}}>Выйти</button>`}</div>
      ${t?(0,s.q)`<div class="main wb">${this.#te(t,e)}${this.#ta(t,e)}${this.#ti(t)}${this.#tl(t,e)}${this.#tr(t)}</div>
          ${this.#u.render()}${this.#tn()}${this.#tp(t)}${this.#td(t)}${this.#th()}`:(0,s.q)`<div class="state">${p.C(this.#V)}</div>`}
      ${this._toast?(0,s.q)`<p class=${this._toastBad?"toast bad":"toast"} role=${this._toastBad?"alert":"status"}>${this._toast}</p>`:s.$}</div>`}}customElements.get("lg-store-window")||customElements.define("lg-store-window",tP)}}]);