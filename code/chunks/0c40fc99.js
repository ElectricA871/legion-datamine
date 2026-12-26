"use strict";(globalThis.rspackChunklegion_build||=[]).push([[8485],{U9(t,a,e){var s=e("K"),r=e("jC"),l=e("bV"),i=e("VE");e("cs");class o extends r.o{static properties={n:{type:Number},icons:{type:Boolean},short:{type:Boolean},parts:{type:Number},fit:{type:Boolean},_cut:{state:!0}};static styles=[s.A`
    :host { display: inline-flex; vertical-align: middle; min-width: 0; max-width: 100%; }   /* long style coin names wrap inside (.w wrap), never wider than the place */
    .w { display: inline-flex; flex-wrap: var(--lg-coin-wrap, wrap); align-items: center; justify-content: inherit; gap: 2px var(--lg-coin-gap, 8px); }   /* --lg-coin-wrap: nowrap keeps the sum on one line (buttons, totals) */
    :host([parts]) .w { flex-wrap: nowrap; }   /* parts: one line, only the larger coins (the full sum is a hint) */
    .p { display: inline-flex; align-items: center; gap: var(--lg-coin-igap, 4px); white-space: nowrap; }
    /* icon is --lg-coin-size × the style's --gw-coin-k: style coin pictures fill the cell differently («Котики» fish take 2/3 of the height, the Legion coin almost all; next/client/static/styles/channel-styles.css) */
    lg-icon { --lg-icon-size: calc(var(--lg-coin-size, 18px) * var(--gw-coin-k, 1)); }
  `];#t=0;#a=null;#e=new l.A(this);constructor(){super(),this.n=0,this.icons=!1,this.short=!1,this.parts=0,this.fit=!1,this._cut=!1}connectedCallback(){super.connectedCallback(),this.fit&&("function"==typeof ResizeObserver&&(this.#a=new ResizeObserver(()=>{(!this._cut||this.clientWidth>this.#t+.5)&&(this._cut=!1,this.#s())}),this.#a.observe(this)),document.fonts?.ready.then(()=>{this.isConnected&&(this._cut=!1,this.#s())}))}disconnectedCallback(){super.disconnectedCallback(),this.#a?.disconnect(),this.#a=null}willUpdate(t){(t.has("n")||t.has("parts"))&&(this._cut=!1)}updated(){this.#s()}#s(){if(!this.fit||this._cut||this.parts<2||!this.clientWidth)return;let t=this.renderRoot.querySelector(".w");t&&t.scrollWidth>this.clientWidth+.5&&(this.#t=this.clientWidth,this._cut=!0)}render(){let t=this.#e.style,a=i.g(this.n,t);return(0,s.q)`<span class="w" role="img" aria-label=${a} title=${this.short||this.parts>0?a:s.$}>${(this.parts>0?i.O(this.n,t).slice(0,this._cut?1:this.parts):i.O(this.n,t)).map(t=>(0,s.q)`<span class="p" aria-hidden="true"><lg-icon name=${`coin-${t.key}`}></lg-icon>${this.icons?s.$:this.short?this.parts>0?function(t){if(t<1e3)return String(t);if(t<1e4){let a=Math.floor(t/100)/10;return`${String(a).replace(".",",")}к`}return`${Math.floor(t/1e3)}к`}(t.n):t.n:(0,s.q)`${t.n} ${t.word}`}</span>`)}</span>`}}customElements.get("lg-coins")||customElements.define("lg-coins",o)},ft(t,a,e){var s=e("H");class r extends Error{status;retryAfterMs;constructor(t,a,e){super(a),this.name="WindowLoadError",this.status=t,this.retryAfterMs=e}}e.d(a,{},{H:function(t,a){return"down"===t?new r(0,a):new r(429,a,t.retryAfterMs)},L:r,U:class{#r;#l;#i;#o;#n;#p;#h;#d;#c=0;#g=null;#f=null;#k=null;#w=!1;#b=0;#x=!1;#v=null;data;error;loading=!1;loads=0;constructor(t,a){this.#r=t,this.#l=a.load,this.#i=a.pollMs,this.#o=a.bg,this.#n=a.later??s.B,this.#p=a.rand??Math.random,this.#d=a.now??Date.now,this.#h=Math.max(0,a.spreadMs??2e3),t.addController(this)}nudge(){return!this.#x||this.#o.bg?Promise.resolve():(this.#k?this.#w=!0:(this.#u(),this.#k=this.#$().finally(()=>{this.#k=null,this.#w?(this.#w=!1,this.nudge()):this.#m()})),this.#k)}set(t){if(this.data=t,this.#r.requestUpdate(),this.#k){this.#w=!0;return}this.error=void 0,this.#b=0,this.#c=0,this.#m()}push(){this.#x&&!this.#o.bg&&null===this.#f&&(this.#f=this.#n.set(()=>{this.#f=null,this.nudge()},Math.floor(this.#p()*this.#h)))}async #$(){this.loading=!0,this.#r.requestUpdate(),this.loads++;try{this.data=await this.#l(),this.error=void 0,this.#b=0,this.#c=0}catch(a){this.error=a instanceof Error?a:Error(String(a)),this.#b++;let t=this.error instanceof r?this.error.retryAfterMs:void 0;this.#c=void 0!==t&&t>0?this.#d()+t:0}this.loading=!1,this.#r.requestUpdate()}get slowLeftMs(){return this.error?Math.max(0,this.#c-this.#d()):0}get nextMs(){let t=this.error;return t instanceof r&&void 0!==t.retryAfterMs?Math.max(1e3,t.retryAfterMs):this.#b?Math.min(Math.max(6e4,this.#i),this.#i*2**this.#b):this.#i}#m(){this.#M(),this.#x&&!this.#o.bg&&(this.#g=this.#n.set(()=>{this.#g=null,this.nudge()},this.planMs))}get planMs(){let t=this.nextMs,a=Math.round(t*(.8+.4*this.#p())),e=this.error;return e instanceof r&&void 0!==e.retryAfterMs?Math.max(a,t):a}#M(){null!==this.#g&&(this.#n.clear(this.#g),this.#g=null)}#u(){this.#M(),null!==this.#f&&(this.#n.clear(this.#f),this.#f=null)}hostConnected(){this.#x=!0,this.#v=this.#o.watch(t=>{t?this.#u():this.nudge()}),this.nudge()}hostDisconnected(){this.#x=!1,this.#v?.(),this.#v=null,this.#u()}}})},IC(t,a,e){e.r(a),e.d(a,{LGTentWindow:()=>t3});var s=e("K"),r=e("jC"),l=e("Y"),i=e("bV"),o=e("ft"),n=e("c"),p=e("xa"),h=e("y"),d=e("FN"),c=e("P"),g=e("R9"),f=e("Fd"),k=e("x"),w=e("cW"),b=e("ah");let x=[{id:"b",ru:"Форма тела",price:3e3},{id:"s",ru:"Цвет тела",price:1500},{id:"e",ru:"Глаза",price:1500},{id:"m",ru:"Рот",price:1e3},{id:"h",ru:"Головной убор",price:2500},{id:"a",ru:"Аксессуар",price:2e3},{id:"u",ru:"Аура",price:15e4}],v=new Set(["pumpkin","witch","batears","skull","reaper","scarehat"]),u=new Set(["fangs","vampcape","candybag","bolts","cobweb"]),$=new Set(["jack","void"]),m=new Set(["bats","jackglow","haunt","leaves"]),M=new Set(["pioneer"]);function y(t){switch(t){case"b":return w.z.map(t=>w.e("b",t));case"s":return Array.from({length:10},(t,a)=>w.e("s",a));case"e":return w.P.flatMap((t,a)=>$.has(t)?[]:[w.e("e",a)]);case"m":return w.l.map((t,a)=>w.e("m",a));case"h":return w.K.flatMap((t,a)=>a>0&&!v.has(t)?[w.e("h",a)]:[]);case"a":return k.X.filter(t=>!u.has(t)&&!M.has(t)).map(w._);case"u":return b.p.flatMap((t,a)=>m.has(t)?[]:[w.e("u",a+1)])}}let L=new Map(x.flatMap(t=>y(t.id).map(a=>[a,t.id]))),V=t=>{let a=L.get(t)??null;return a?x.find(t=>t.id===a)?.price??0:null},H=t=>t.reduce((t,a)=>t+(V(a)??0),0);function Z(t,a,e){if(a.has(e))return!0;let[s="",r=""]=e.split(":");return"a"!==s&&w.x(t,a,s,"b"===s?r:Number(r))}let C="Франт",Q=new Set(["buy","wear","poor","full"]),_={hello:["О, кто к нам! Проходи, зеркало не кусается.","Добро пожаловать в Шатёр! Примеряй - за погляд денег не беру.","Заходи, заходи! Сегодня ты станешь красивее. Ну, попробуем."],try:["Ах, как сидит! Ну почти.","Смело! Мне нравится.","В зеркало глянь - не узнать!","Это тебе к лицу. Наверное.","Так, так... ещё чуть-чуть!"],many:["Вот это образ! Хоть на парад.","Столько всего! Зеркало аж запотело."],buy:["Отличный выбор! Носи на здоровье.","Продано! Теперь ты первый франт на улице.","Беру монеты, отдаю красоту. Честная сделка!"],wear:["Надел - и сразу другой человек!","Вот так и ходи."],poor:["Монет маловато. Красота нынче дорогая.","Не хватает монет. Может, что-нибудь попроще?"],full:["Больше пяти украшений не надеть - сними одно."],reset:["Всё сняли. Начнём сначала?","Как было. Тоже ничего."]};var j=e("G1"),q=e("IV"),z=e("g3");let A=z.p(t=>{let a=t-30,e=a+8,s="",r="",l="",i="",o="";for(let t=65;t<2600;t+=130)s+=`M${t} 10V${a}`;for(let s=0;s<50;s++){let n=52*s,p=`M${n} ${a}H${n+52}V${e}A26 ${t-6-e} 0 0 1 ${n} ${e}Z`;s%2?l+=p:r+=p,i+=z.n(n+26,e,3.2),s%4==0&&(o+=`M${n} ${e}V${e+8}M${n-4} ${e+8}H${n+4}L${n+3} ${t-2}H${n-3}Z`)}return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="cv" x="0" y="0" width="2600" height="${a}"></rect><path class="seam" d="${s}"></path><rect class="ridge" x="0" y="0" width="2600" height="10"></rect>
    <path class="la" d="${r}"></path><path class="lb" d="${l}"></path><path class="rope" d="M0 ${a}H2600"></path>
    <path class="stud" d="${i}"></path><path class="tas" d="${o}"></path></svg>`}),B=z.O(()=>{let t=[0,250,500,750,1e3],a="",e="",s="",r="",l="",i="",o="",n="";for(let r=0;r<4;r++){let p=[t[r],7],h=[t[r+1],7],d=[(p[0]+h[0])/2,38];a+=`M${p[0]} ${p[1]}Q${d[0]} ${d[1]} ${h[0]} ${h[1]}`;for(let t=1;t<34;t++){let a=z.b(p,d,h,t/34),r=t%2?-1:1;t%2?e+=z.V(a.x,a.y,a.a+.7*r,17,4.6):s+=z.V(a.x,a.y,a.a+.7*r,17,4.6)}let c=d[0];l+=`M${c} 22V27M${c-15} 27H${c+15}`,i+=`M${c-13} 27H${c+13}V43L${c+6.5} 47L${c} 43L${c-6.5} 47L${c-13} 43Z`,o+=`M${c-13} 30H${c+13}`,n+=z.n(c,36,4.5)}for(let a of t)r+=z.n(a,7,6.5);return`<svg class="hang" viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true">
    <path class="rope" d="${a}"></path><path class="lfa" d="${e}"></path><path class="lfb" d="${s}"></path>
    <path class="pole" d="${l}"></path><path class="flag" d="${i}"></path><path class="fringe" d="${o}"></path><path class="mark" d="${n}"></path>
    <path class="disc" d="${r}"></path></svg>`});function O(t,a,e,s){let r=r=>`${(t+(e-t)*r).toFixed(1)} ${(a+(s-a)*r).toFixed(1)}`,l=e-t,i=s-a,o=Math.hypot(l,i),n=-i/o*5,p=l/o*5,h=t+.92*l,d=a+.92*i;return{wood:`M${r(0)}L${r(.56)}`,iron:`M${r(.56)}L${r(.92)}`,tip:`M${h+n} ${d+p}L${e} ${s}L${h-n} ${d-p}Z`,knob:z.n(t+.56*l,a+.56*i,5)}}let R=z.O(()=>{let t=O(398,290,548,28),a=O(548,290,398,28),e="";for(let t of[-1,1])for(let a of[-.45,0,.45])e+=z.V(473+13*t,158,(t<0?Math.PI:0)+t*a,30,6);return`<svg class="wall" viewBox="0 0 600 420" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
    <path class="wood" d="${t.wood+a.wood}"></path><path class="iron" d="${t.iron+a.iron}"></path><path class="steel" d="${t.tip+a.tip+t.knob+a.knob}"></path>
    <path class="scu" d="M425 96Q473 82 521 96V220Q473 234 425 220Z"></path><path class="scb" d="M432 103Q473 91 514 103V213Q473 225 432 213Z"></path>
    <path class="gold" d="${e}"></path>
    <path class="bolt" d="M473 141L466 124L479 118L470 98M473 175L480 192L467 198L476 218"></path>
    <circle class="gold" cx="473" cy="158" r="15"></circle><circle class="boss" cx="473" cy="158" r="7"></circle>
    <path class="pole" d="M568 48V420M536 70H600"></path>
    <path class="gold" d="M568 46C560 42 551 31 538 14C551 18 558 22 562 27C560 17 563 9 568 5C573 9 576 17 574 27C578 22 585 18 598 14C585 31 576 42 568 46Z"></path>
    <path class="gold" d="M556 46H580V54H556Z"></path><path class="gold" d="${z.n(536,70,4)+z.n(600,70,4)}"></path>
    <path class="flag" d="M540 72H596V134L582 142L568 134L554 142L540 134Z"></path><path class="fringe" d="M540 128H596"></path>
    <text class="spqr" x="568" y="108" text-anchor="middle">SPQR</text>
    <path class="gold" d="${z.n(568,164,10)+z.n(568,190,9)+z.n(568,214,8)}"></path>
    <path class="boss" d="${z.n(568,164,4)+z.n(568,190,3.5)+z.n(568,214,3)}"></path>
    <circle class="glow" cx="372" cy="132" r="34"></circle>
    <path class="wood" d="M372 154V204"></path><path class="iron" d="M362 182H382M372 182V196M366 196H378"></path><path class="band" d="M364 146H380V156H364Z"></path>
    <path class="flame" d="M372 106C385 122 388 136 381 147H363C356 136 359 122 372 106Z"></path>
    <path class="flame2" d="M372 122C379 131 379 141 376 146H368C365 141 365 131 372 122Z"></path></svg>`}),S=z.O(()=>`<svg class="shelf" viewBox="0 0 300 92" aria-hidden="true">
    <path class="sh" d="M2 78H298V88H2Z"></path><path class="shl" d="M2 83H298"></path>
    <path class="crest" d="M18 46C20 14 70 14 72 46C62 38 28 38 18 46Z"></path><path class="hair" d="M27 39L25 31M35 35L34 26M45 34V24M55 35L56 26M63 39L65 31"></path>
    <path class="iron" d="M14 76C12 52 28 42 45 42C62 42 76 52 74 68L80 74L76 78Z"></path><path class="brow" d="M14 64C30 59 58 59 75 64"></path>
    <path class="iron" d="M28 63C26 70 30 78 38 79C44 76 44 68 42 63Z"></path><path class="gold" d="${z.n(45,42,4)}"></path>
    <path class="jar c1" d="M86 77C80 67 82 55 90 53H104C112 55 114 67 108 77Z"></path><path class="rim" d="M89 47H105V53H89Z"></path><path class="drip" d="M93 53V60M101 53V57"></path>
    <path class="jar c5" d="M118 77C113 69 114 60 121 58H133C140 60 141 69 136 77Z"></path><path class="rim" d="M120 53H134V58H120Z"></path><path class="drip" d="M124 58V64"></path>
    <path class="cloth c2" d="M150 66H206Q210 66 210 70V77H146V70Q146 66 150 66Z"></path>
    <path class="cloth c4" d="M153 57H203Q207 57 207 61V66H149V61Q149 57 153 57Z"></path>
    <path class="cloth c6" d="M156 48H200Q204 48 204 52V57H152V52Q152 48 156 48Z"></path><path class="fold" d="M178 48V77"></path>
    <path class="plume c7" d="M234 40C236 8 280 8 282 40C272 30 244 30 234 40Z"></path><path class="hair" d="M243 34L241 26M251 30L250 21M258 29V19M266 30L267 21M273 34L275 26"></path>
    <path class="gold" d="M232 66C230 44 286 44 284 66Z"></path><path class="brow" d="M231 60C246 55 270 55 285 60"></path>
    <path class="gold" d="M240 58C238 66 242 72 249 72C253 69 253 63 251 58Z"></path><path class="gold" d="${z.n(258,40,3.5)}"></path>
    <path class="wood" d="M258 66V78M244 78H272"></path>
  </svg>`),P=t=>`M${39-t} ${376+t}V158A${111+t} ${112+t} 0 0 1 ${261+t} 158V${376+t}Z`,T={id:"legion",top:A,hang:B,wall:R,shelf:S,mirrorFrame:z.O(()=>{let t="",a="",e="";for(let a of[200,250,300,350])t+=z.n(39,a,3.2)+z.n(261,a,3.2);for(let a of[25,55,125,155]){let e=a*Math.PI/180;t+=z.n(150-111*Math.cos(e),158-112*Math.sin(e),3.2)}for(let t=0;t<12;t++){let s=(108+11.5*t)*Math.PI/180,r=(72-11.5*t)*Math.PI/180,l=t%2?.75:-.75,i=t%2?"a":"b",o=z.V(150+24*Math.cos(s),36+24*Math.sin(s),s+Math.PI/2+l,17,5),n=z.V(150+24*Math.cos(r),36+24*Math.sin(r),r-Math.PI/2-l,17,5);"a"===i?a+=o+n:e+=o+n}return`<svg class="frame" viewBox="0 0 300 420" aria-hidden="true">
    <path class="base" d="M24 388H276L290 414H10Z"></path><path class="bline" d="M18 400H282"></path>
    <path class="ring" d="${P(0)}"></path><path class="edge" d="${P(11)}"></path><path class="edge" d="${P(-11)}"></path>
    <path class="rivet" d="${t}"></path>
    <path class="lfa" d="${a}"></path><path class="lfb" d="${e}"></path>
    <circle class="disc" cx="150" cy="36" r="14"></circle><circle class="gem" cx="150" cy="36" r="6.5"></circle></svg>`}),boothTop:z.O(()=>{let t="M0 0H240V8",a="";for(let a=240;a>0;a-=16)t+=`L${a-8} 17L${a-16} 8`;for(let t=8;t<240;t+=16)a+=z.n(t,4.5,1.7);return`<svg class="btop" viewBox="0 0 240 20" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="vt" d="${t}Z"></path><path class="vg" d="M0 1.5H240"></path><path class="vs" d="${a}"></path></svg>`}),tieback:z.O(()=>`<svg class="tie" viewBox="0 0 34 64" aria-hidden="true">
    <path class="cord" d="M0 25C10 30 20 30 27 26"></path><circle class="knot" cx="26" cy="28" r="4.5"></circle>
    <path class="cord2" d="M26 32V38"></path><path class="tsl" d="M21 38H31L33 56H19Z"></path><path class="tsln" d="M23 42V55M26 42V55M29 42V55"></path></svg>`),css:`
    .room { background: repeating-conic-gradient(from 180deg at 50% -10%, var(--gw-tn-wall2) 0 4deg, transparent 4deg 12deg),
      repeating-linear-gradient(90deg, rgba(0, 0, 0, .24) 0 3px, transparent 3px 160px), linear-gradient(rgba(255, 160, 80, .07), transparent 45%), var(--gw-tn-wall); }
    .room::after { background: linear-gradient(var(--gw-tn-trim), var(--gw-tn-trim)) top / 100% 3px no-repeat,
      repeating-linear-gradient(90deg, rgba(0, 0, 0, .4) 0 2px, transparent 2px 92px), var(--gw-tn-floor); }

    svg.top .cv { fill: var(--gw-tn-a); } svg.top .seam { stroke: rgba(0, 0, 0, .3); stroke-width: 5; } svg.top .ridge { fill: #5c0f18; }
    svg.top .la { fill: var(--gw-tn-a); } svg.top .lb { fill: #7a1622; } svg.top .la, svg.top .lb { stroke: #120c0a; stroke-width: 2.5; }
    svg.top .rope { stroke: var(--gw-tn-trim); stroke-width: 5; } svg.top .stud, svg.top .tas { fill: var(--gw-tn-trim); stroke: #120c0a; stroke-width: 1.5; }

    svg.hang .rope { fill: none; stroke: #4f6e2a; stroke-width: 4; }
    svg.hang .lfa { fill: #6f8f3a; } svg.hang .lfb { fill: #4f6e2a; } svg.hang .lfa, svg.hang .lfb { stroke: #1b2410; stroke-width: 1; }
    svg.hang .pole { fill: none; stroke: #6a4422; stroke-width: 2.5; } svg.hang .flag { fill: var(--gw-tn-a); stroke: #120c0a; stroke-width: 1.5; }
    svg.hang .fringe { stroke: var(--gw-tn-trim); stroke-width: 2.5; } svg.hang .mark { fill: none; stroke: var(--gw-tn-trim); stroke-width: 2; }
    svg.hang .disc { fill: var(--gw-tn-trim); stroke: #120c0a; stroke-width: 1.5; }

    svg.wall .wood { fill: none; stroke: #7a5230; stroke-width: 7; stroke-linecap: round; } svg.wall .iron { fill: none; stroke: #8c949c; stroke-width: 3.5; stroke-linecap: round; }
    svg.wall .steel { fill: #b4bcc4; stroke: #120c0a; stroke-width: 2; }
    svg.wall .scu { fill: var(--gw-tn-a); stroke: #120c0a; stroke-width: 3.5; } svg.wall .scb { fill: none; stroke: var(--gw-tn-trim); stroke-width: 3; }
    svg.wall .gold { fill: var(--gw-tn-trim); stroke: #120c0a; stroke-width: 2; } svg.wall .boss { fill: #b8862e; stroke: #120c0a; stroke-width: 1.5; }
    svg.wall .bolt { fill: none; stroke: var(--gw-tn-trim); stroke-width: 4; stroke-linejoin: round; stroke-linecap: round; }
    svg.wall .pole { fill: none; stroke: #6a4422; stroke-width: 6; stroke-linecap: round; }
    svg.wall .flag { fill: var(--gw-tn-a); stroke: #120c0a; stroke-width: 2.5; } svg.wall .fringe { stroke: var(--gw-tn-trim); stroke-width: 4; }
    svg.wall .spqr { fill: var(--gw-tn-trim); font: 700 15px/1 Georgia, 'Times New Roman', serif; letter-spacing: .5px; }
    svg.wall .glow { fill: rgba(255, 150, 60, .1); } svg.wall .band { fill: #3a2a1c; stroke: #120c0a; stroke-width: 1.5; }
    svg.wall .flame { fill: #f08a24; } svg.wall .flame2 { fill: #ffd866; }
    svg.wall .flame, svg.wall .flame2 { transform-box: fill-box; transform-origin: 50% 100%; animation: flick 1.3s ease-in-out infinite alternate; }
    svg.wall .flame2 { animation-duration: .9s; }
    :host([paused]) svg.wall .flame, :host([paused]) svg.wall .flame2 { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg.wall .flame, svg.wall .flame2 { animation: none; } }
    @keyframes flick { from { transform: scale(1, 1); } to { transform: scale(.9, 1.1); } }

    .shelf .sh { fill: var(--gw-tn-shelf); stroke: #120c0a; stroke-width: 2; } .shelf .shl { stroke: rgba(0, 0, 0, .3); stroke-width: 1.5; }
    .shelf .crest { fill: #c0392b; stroke: #120c0a; stroke-width: 2.5; } .shelf .hair { fill: none; stroke: #7a1622; stroke-width: 2; stroke-linecap: round; }
    .shelf .iron { fill: #9aa3ad; stroke: #120c0a; stroke-width: 2.5; stroke-linejoin: round; } .shelf .brow { fill: none; stroke: var(--gw-tn-trim); stroke-width: 3; }
    .shelf .gold { fill: var(--gw-tn-trim); stroke: #120c0a; stroke-width: 2.5; }
    .shelf .jar { fill: var(--c); stroke: #120c0a; stroke-width: 2.5; } .shelf .rim { fill: #c9a26a; stroke: #120c0a; stroke-width: 2; }
    .shelf .drip { stroke: var(--gw-tn-c3); stroke-width: 3; stroke-linecap: round; }
    .shelf .cloth { fill: var(--c); stroke: #120c0a; stroke-width: 2; } .shelf .fold { stroke: rgba(0, 0, 0, .3); stroke-width: 2; }
    .shelf .plume { fill: var(--c); stroke: #120c0a; stroke-width: 2.5; } .shelf .wood { fill: none; stroke: #6a4422; stroke-width: 4; stroke-linecap: round; }

    .glass { border-radius: 50% 50% 6px 6px / 34% 34% 6px 6px; }
    .frame .ring { fill: none; stroke: var(--gw-tn-trim); stroke-width: 22; } .frame .edge { fill: none; stroke: #120c0a; stroke-width: 3; }
    .frame .rivet { fill: #b8862e; stroke: #120c0a; stroke-width: 1.2; }
    .frame .base { fill: var(--gw-tn-trim); stroke: #120c0a; stroke-width: 3; stroke-linejoin: round; } .frame .bline { stroke: rgba(0, 0, 0, .35); stroke-width: 2; }
    .frame .lfa { fill: #7f9e46; } .frame .lfb { fill: #5b7a30; } .frame .lfa, .frame .lfb { stroke: #120c0a; stroke-width: 1.5; }
    .frame .disc { fill: var(--gw-tn-trim); stroke: #120c0a; stroke-width: 2.5; } .frame .gem { fill: var(--gw-tn-a); stroke: #120c0a; stroke-width: 2; }

    /* curtains: heavy canvas folds with a gold fringe; the open booth has them drawn aside */
    .booth { border-radius: 4px 4px 0 0;
      background: repeating-linear-gradient(90deg, var(--gw-tn-trim) 0 2px, transparent 2px 5px) bottom / 100% 5px no-repeat,
        repeating-linear-gradient(90deg, rgba(255, 255, 255, .14) 0 4px, transparent 4px 9px, rgba(0, 0, 0, .3) 9px 13px, transparent 13px 18px), var(--c); }
    .booth[aria-selected="true"] { background: linear-gradient(var(--gw-tn-trim), var(--gw-tn-trim)) 18px 0 / 3px 100% no-repeat,
        linear-gradient(var(--gw-tn-trim), var(--gw-tn-trim)) calc(100% - 18px) 0 / 3px 100% no-repeat,
        repeating-linear-gradient(90deg, rgba(255, 255, 255, .14) 0 3px, rgba(0, 0, 0, .28) 3px 6px) left / 18px 100% no-repeat,
        repeating-linear-gradient(90deg, rgba(255, 255, 255, .14) 0 3px, rgba(0, 0, 0, .28) 3px 6px) right / 18px 100% no-repeat,
        linear-gradient(var(--c), var(--c)) left / 18px 100% no-repeat, linear-gradient(var(--c), var(--c)) right / 18px 100% no-repeat, var(--gw-tn-stage); }
    svg.btop .vt { fill: color-mix(in srgb, var(--c) 62%, #000); stroke: var(--gw-tn-trim); stroke-width: 1.5; stroke-linejoin: round; }
    svg.btop .vg { stroke: var(--gw-tn-trim); stroke-width: 3; } svg.btop .vs { fill: var(--gw-tn-trim); }
    .stage::before, .stage::after { background: linear-gradient(var(--gw-tn-trim), var(--gw-tn-trim)) right / 3px 100% no-repeat,
      repeating-linear-gradient(90deg, rgba(255, 255, 255, .16) 0 4px, rgba(0, 0, 0, .3) 4px 9px), var(--c); }
    .stage::after { background: linear-gradient(var(--gw-tn-trim), var(--gw-tn-trim)) left / 3px 100% no-repeat,
      repeating-linear-gradient(90deg, rgba(255, 255, 255, .16) 0 4px, rgba(0, 0, 0, .3) 4px 9px), var(--c); }
    .stage::before { clip-path: polygon(0 0, 100% 0, 55% 50%, 100% 100%, 0 100%); }
    .stage::after { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 45% 50%); }
    svg.tie .cord { fill: none; stroke: var(--gw-tn-trim); stroke-width: 4.5; stroke-linecap: round; } svg.tie .cord2 { stroke: var(--gw-tn-trim); stroke-width: 2.5; }
    svg.tie .knot, svg.tie .tsl { fill: var(--gw-tn-trim); stroke: #120c0a; stroke-width: 1.8; stroke-linejoin: round; } svg.tie .tsln { stroke: #8a6420; stroke-width: 1.2; }
  `};function I(t,a,e){return`M${t-6*e} ${a+4*e}C${t-7*e} ${a-2*e} ${t+7*e} ${a-2*e} ${t+6*e} ${a+4*e}C${t+5*e} ${a+8*e} ${t-5*e} ${a+8*e} ${t-6*e} ${a+4*e}Z`+z.n(t-7.5*e,a-3*e,2.3*e)+z.n(t-2.6*e,a-7*e,2.3*e)+z.n(t+2.6*e,a-7*e,2.3*e)+z.n(t+7.5*e,a-3*e,2.3*e)}let Y={id:"cats",top:z.p(t=>{let a=t-26,e=t/96,s="",r="",l="",i="",o="";for(let t=0,r=30;r<2600;t++,r+=92)s+=I(r,a*(t%2?.66:.3),e);for(let e=0;e<41;e++){let s=64*e;r+=`M${s} ${a}H${s+64}A32 ${t-8-a} 0 0 1 ${s} ${a}Z`,l+=z.n(s+32,a+7,3.5),e%2==0&&(o+=`M${s} ${a}V${t-9}`,i+=z.n(s,t-6,4.5))}return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="cv" x="0" y="0" width="2600" height="${a}"></rect><path class="paws" d="${s}"></path>
    <path class="lace" d="M0 ${a-5}H2600"></path><path class="lobe" d="${r}"></path><path class="dot" d="${l}"></path>
    <path class="cord" d="${o}"></path><path class="pom" d="${i}"></path></svg>`}),hang:z.O(()=>{let t=[0,6],a=[250,42],e=[500,10],s=[750,42],r=[1e3,6],l=Array.from({length:7},()=>""),i="",o="";for(let n=0;n<14;n++){let p=n<7?z.b(t,a,e,(n+.5)/7):z.b(e,s,r,(n-6.5)/7),h=p.x,d=p.y;l[n%7]+=`M${h-7} ${d}L${h} ${d+7}L${h+7} ${d}L${h+3} ${d+10}H${h-3}ZM${h} ${d+8}C${h+10} ${d+10} ${h+9} ${d+26} ${h} ${d+31}C${h-9} ${d+26} ${h-10} ${d+10} ${h} ${d+8}Z`,i+=z.n(h-3,d+23,1.6),o+=`M${h-5} ${d+17}Q${h} ${d+20} ${h+5} ${d+17}`}return`<svg class="hang" viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true">
    <path class="yarn" d="M${t[0]} ${t[1]}Q${a[0]} ${a[1]} ${e[0]} ${e[1]}Q${s[0]} ${s[1]} ${r[0]} ${r[1]}"></path>
    ${l.map((t,a)=>`<path class="fish c${a+1}" d="${t}"></path>`).join("")}
    <path class="gill" d="${o}"></path><path class="eye" d="${i}"></path></svg>`}),wall:z.O(()=>{let t="";for(let a=136;a<420;a+=9)t+=`M530 ${a}L572 ${a-6}`;return`<svg class="wall" viewBox="0 0 600 420" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
    <path class="nail" d="M418 52L398 70M418 52L438 70"></path>
    <ellipse class="pframe" cx="418" cy="124" rx="44" ry="54"></ellipse><ellipse class="pin" cx="418" cy="124" rx="35" ry="45"></ellipse>
    <path class="cat" d="M397 122L394 96L410 110ZM439 122L442 96L426 110Z"></path><circle class="cat" cx="418" cy="128" r="24"></circle>
    <path class="inear" d="M398 112L397 102L405 109ZM438 112L439 102L431 109Z"></path>
    <path class="feat" d="${z.n(409,124,3.2)+z.n(427,124,3.2)}"></path><path class="nose" d="M414 133H422L418 138Z"></path>
    <path class="wh" d="M404 136H388M404 140L390 146M432 136H448M432 140L446 146M418 138V142M418 142Q414 146 411 143M418 142Q422 146 425 143"></path>
    <path class="bow" d="M418 66L400 56V76ZM418 66L436 56V76Z"></path><circle class="bow" cx="418" cy="66" r="5"></circle>
    <rect class="post" x="530" y="126" width="42" height="300"></rect><path class="sisal" d="${t}"></path>
    <path class="str" d="M496 128V204"></path><circle class="toy c3" cx="496" cy="212" r="9"></circle><path class="toyl" d="M488 208Q496 214 504 208M490 216Q496 221 502 216"></path>
    <rect class="plat" x="484" y="110" width="116" height="18" rx="8"></rect>
    <path class="tail" d="M566 108C584 106 590 92 578 86"></path>
    <path class="sleep" d="M500 110C496 90 532 76 560 88C574 94 578 104 574 110Z"></path>
    <path class="sleep" d="M498 96L496 78L508 88ZM522 92L526 76L514 86Z"></path><circle class="sleep" cx="510" cy="98" r="14"></circle>
    <path class="zz" d="M503 98Q506 101 509 98M513 98Q516 101 519 98"></path><path class="nose" d="M509 103H513L511 105.5Z"></path>
    <path class="zzz" d="M528 58H538L528 68H538M544 42H551L544 49H551"></path></svg>`}),shelf:z.O(()=>{let t="";for(let a=4;a<296;a+=10)t+=`M${a} 89a5 3 0 0 0 10 0`;return`<svg class="shelf" viewBox="0 0 300 92" aria-hidden="true">
    <path class="lace" d="${t}"></path><rect class="sh" x="2" y="78" width="296" height="11" rx="4"></rect>
    <path class="pil" d="M10 76C6 64 14 56 26 58C46 54 62 54 76 58C88 56 94 66 88 76Z"></path><circle class="btn" cx="49" cy="68" r="2.6"></circle>
    <path class="tass" d="${z.n(9,60,3.5)+z.n(89,60,3.5)}"></path>
    <circle class="ball c4" cx="40" cy="44" r="14"></circle><path class="ln" d="M29 36Q40 46 36 58M36 31Q50 40 49 54M27 47Q38 44 52 49"></path>
    <path class="thread c4" d="M54 46C66 44 70 60 64 72"></path>
    <path class="needle" d="M104 40L130 72M134 38L110 74"></path><path class="nk" d="${z.n(103,39,3)+z.n(135,37,3)}"></path>
    <circle class="ball c1" cx="118" cy="63" r="14"></circle><path class="ln" d="M107 55Q118 65 114 77M114 50Q128 59 127 73M105 66Q116 63 130 68"></path>
    <circle class="ball c3" cx="150" cy="68" r="10"></circle><path class="ln" d="M143 63Q150 70 147 77M142 71Q150 68 159 72"></path>
    <path class="thread c3" d="M158 74C166 82 162 90 172 90"></path>
    <path class="jar" d="M182 77V48C182 42 216 42 216 48V77Z"></path>
    <path class="fsh c5" d="M188 60C194 54 202 56 204 60C202 64 194 66 188 60ZM204 60L210 55V65Z"></path>
    <path class="fsh c3" d="M208 70C202 64 194 66 192 70C194 74 202 76 208 70ZM192 70L186 65V75Z"></path>
    <path class="lid" d="M179 38H219V46H179Z"></path><path class="bow2" d="M199 38L190 31V41ZM199 38L208 31V41Z"></path>
    <path class="stand" d="M262 78V62M248 78H276"></path><path class="head" d="M242 64C242 46 282 46 282 64Z"></path>
    <path class="ear c2" d="M244 48L245 26L260 40ZM280 48L279 26L264 40Z"></path><path class="inear" d="M247 43L248 32L255 39ZM277 43L276 32L269 39Z"></path>
    <path class="band c2" d="M240 60C240 34 284 34 284 60"></path>
  </svg>`}),mirrorFrame:z.O(()=>`<svg class="frame" viewBox="0 0 300 420" aria-hidden="true">
    <path class="ear" d="M112 52L54 12L52 104ZM188 52L246 12L248 104Z"></path><path class="inear" d="M96 50L62 28L62 84ZM204 50L238 28L238 84Z"></path>
    <path class="wh" d="M30 196L4 186M30 210H2M30 224L4 234M270 196L296 186M270 210H298M270 224L296 234"></path>
    <ellipse class="ring" cx="150" cy="211" rx="119" ry="173"></ellipse><ellipse class="ring2" cx="150" cy="211" rx="115" ry="169"></ellipse>
    <ellipse class="edge" cx="150" cy="211" rx="129" ry="183"></ellipse><ellipse class="edge" cx="150" cy="211" rx="110" ry="164"></ellipse>
    <ellipse class="cush" cx="150" cy="404" rx="70" ry="13"></ellipse>
    <path class="pawf" d="M100 392C98 376 132 376 130 392C128 400 102 400 100 392ZM170 392C168 376 202 376 200 392C198 400 172 400 170 392Z"></path>
    <path class="toe" d="M110 384V392M120 384V392M180 384V392M190 384V392"></path>
    <path class="bow" d="M150 28L124 14V42ZM150 28L176 14V42Z"></path><circle class="bow" cx="150" cy="28" r="7"></circle>
  </svg>`),boothTop:z.O(()=>{let t="M0 0H240V6";for(let a=240;a>0;a-=12)t+=`A6 6 0 0 1 ${a-12} 6`;return`<svg class="btop" viewBox="0 0 240 20" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="rf" d="${t}Z"></path>
    <path class="cord" d="M72 10V13M168 10V13"></path><path class="pp" d="${I(72,16,.42)+I(168,16,.42)}"></path>
    <path class="bw" d="M120 8L110 3V13ZM120 8L130 3V13Z"></path><circle class="bw" cx="120" cy="8" r="2.6"></circle></svg>`}),tieback:z.O(()=>`<svg class="tie" viewBox="0 0 34 64" aria-hidden="true">
    <path class="rib" d="M0 26C10 31 18 31 25 27"></path><path class="bw" d="M24 28L14 20V34ZM24 28L33 21V35Z"></path><circle class="bw" cx="24" cy="28" r="3.5"></circle>
    <path class="cord" d="M24 32V40"></path><path class="pad" d="${I(24,49,1)}"></path><path class="bean" d="${z.n(24,52,3.2)+z.n(16.5,46,1.2)+z.n(21.4,42,1.2)+z.n(26.6,42,1.2)+z.n(31.5,46,1.2)}"></path></svg>`),css:`
    .room { background: radial-gradient(circle, rgba(255, 233, 201, .08) 0 2.5px, transparent 3px) 0 0 / 34px 34px,
      repeating-linear-gradient(90deg, rgba(255, 255, 255, .035) 0 24px, transparent 24px 48px), linear-gradient(rgba(255, 190, 210, .08), transparent 50%), #3a2742; }
    .room::after { background: radial-gradient(circle at 50% 0, var(--gw-tn-b) 0 5px, transparent 5.5px) 0 -1px / 16px 10px repeat-x,
      repeating-linear-gradient(90deg, rgba(255, 233, 201, .12) 0 24px, transparent 24px 48px), var(--gw-tn-floor); }

    svg.top .cv { fill: #f2a7bd; } svg.top .paws { fill: #fbd3df; }
    svg.top .lace { stroke: var(--gw-tn-b); stroke-width: 3; stroke-dasharray: 2 5; stroke-linecap: round; }
    svg.top .lobe { fill: var(--gw-tn-b); stroke: #2b1d18; stroke-width: 2.5; } svg.top .dot { fill: #f2a7bd; }
    svg.top .cord { stroke: #2b1d18; stroke-width: 1.5; } svg.top .pom { fill: var(--gw-tn-trim); stroke: #2b1d18; stroke-width: 1.5; }

    svg.hang .yarn { fill: none; stroke: #f2a7bd; stroke-width: 3; stroke-dasharray: 9 3; stroke-linecap: round; }
    svg.hang .fish { fill: color-mix(in srgb, var(--c) 70%, #fff); stroke: #2b1d18; stroke-width: 1.5; stroke-linejoin: round; }
    svg.hang .gill { fill: none; stroke: rgba(43, 29, 24, .55); stroke-width: 1.2; } svg.hang .eye { fill: #2b1d18; }

    svg.wall .nail { fill: none; stroke: #c9a26a; stroke-width: 2; }
    svg.wall .pframe { fill: none; stroke: var(--gw-tn-trim); stroke-width: 9; } svg.wall .pin { fill: #f7dbe6; stroke: #2b1d18; stroke-width: 2.5; }
    svg.wall .cat { fill: #f2a65a; stroke: #2b1d18; stroke-width: 2.5; stroke-linejoin: round; } svg.wall .inear { fill: #f2a7bd; }
    svg.wall .feat { fill: #2b1d18; } svg.wall .nose { fill: #e0607e; }
    svg.wall .wh { fill: none; stroke: #2b1d18; stroke-width: 1.5; stroke-linecap: round; }
    svg.wall .bow { fill: #e0607e; stroke: #2b1d18; stroke-width: 2; stroke-linejoin: round; }
    svg.wall .post { fill: #d9b98a; stroke: #2b1d18; stroke-width: 3; } svg.wall .sisal { stroke: #a8865a; stroke-width: 2.5; }
    svg.wall .plat { fill: #e07a9a; stroke: #2b1d18; stroke-width: 3; }
    svg.wall .str { stroke: #2b1d18; stroke-width: 1.5; } svg.wall .toy { fill: color-mix(in srgb, var(--c) 80%, #fff); stroke: #2b1d18; stroke-width: 2; }
    svg.wall .toyl { fill: none; stroke: rgba(43, 29, 24, .5); stroke-width: 1.5; }
    svg.wall .sleep { fill: #cfc3dc; stroke: #2b1d18; stroke-width: 2.5; stroke-linejoin: round; }
    svg.wall .tail { fill: none; stroke: #2b1d18; stroke-width: 9; stroke-linecap: round; }
    svg.wall .zz { fill: none; stroke: #2b1d18; stroke-width: 1.8; stroke-linecap: round; }
    svg.wall .zzz { fill: none; stroke: var(--gw-tn-b); stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; opacity: .8; }

    .shelf .sh { fill: #c98a6e; stroke: #2b1d18; stroke-width: 2; } .shelf .lace { fill: var(--gw-tn-b); stroke: #2b1d18; stroke-width: 1.2; }
    .shelf .pil { fill: #e07a9a; stroke: #2b1d18; stroke-width: 2.5; stroke-linejoin: round; } .shelf .btn, .shelf .tass { fill: var(--gw-tn-trim); stroke: #2b1d18; stroke-width: 1.5; }
    .shelf .ball { fill: color-mix(in srgb, var(--c) 78%, #fff); stroke: #2b1d18; stroke-width: 2.5; } .shelf .ln { fill: none; stroke: rgba(43, 29, 24, .45); stroke-width: 1.6; }
    .shelf .thread { fill: none; stroke: color-mix(in srgb, var(--c) 78%, #fff); stroke-width: 2.5; stroke-linecap: round; }
    .shelf .needle { stroke: #c9a26a; stroke-width: 3; stroke-linecap: round; } .shelf .nk { fill: #e0607e; stroke: #2b1d18; stroke-width: 1.2; }
    .shelf .jar { fill: rgba(207, 230, 242, .45); stroke: #2b1d18; stroke-width: 2.5; } .shelf .fsh { fill: color-mix(in srgb, var(--c) 75%, #fff); stroke: #2b1d18; stroke-width: 1.4; }
    .shelf .lid { fill: #e07a9a; stroke: #2b1d18; stroke-width: 2; } .shelf .bow2 { fill: var(--gw-tn-trim); stroke: #2b1d18; stroke-width: 1.5; }
    .shelf .stand { fill: none; stroke: #c9a26a; stroke-width: 4; stroke-linecap: round; } .shelf .head { fill: var(--gw-tn-b); stroke: #2b1d18; stroke-width: 2.5; }
    .shelf .ear { fill: color-mix(in srgb, var(--c) 85%, #fff); stroke: #2b1d18; stroke-width: 2; stroke-linejoin: round; } .shelf .inear { fill: #f7c2d2; }
    .shelf .band { fill: none; stroke: color-mix(in srgb, var(--c) 85%, #fff); stroke-width: 5; stroke-linecap: round; }

    .frame .ear { fill: var(--gw-tn-b); stroke: #2b1d18; stroke-width: 3; stroke-linejoin: round; } .frame .inear { fill: #f2a7bd; }
    .frame .wh { fill: none; stroke: #2b1d18; stroke-width: 2.5; stroke-linecap: round; }
    .frame .ring { fill: none; stroke: var(--gw-tn-b); stroke-width: 18; } .frame .ring2 { fill: none; stroke: #f2a7bd; stroke-width: 5; }
    .frame .edge { fill: none; stroke: #2b1d18; stroke-width: 3; }
    .frame .cush { fill: #e07a9a; stroke: #2b1d18; stroke-width: 3; } .frame .pawf { fill: var(--gw-tn-b); stroke: #2b1d18; stroke-width: 3; }
    .frame .toe { stroke: #2b1d18; stroke-width: 2; stroke-linecap: round; }
    .frame .bow { fill: #e0607e; stroke: #2b1d18; stroke-width: 2.5; stroke-linejoin: round; }

    /* curtains: soft pastel with polka dots and a cream ruffle; open - gathered to the sides */
    .booth { border-radius: 16px 16px 0 0;
      background: radial-gradient(circle, rgba(255, 255, 255, .38) 0 2.2px, transparent 2.7px) 0 0 / 14px 14px,
        radial-gradient(circle, rgba(255, 255, 255, .38) 0 2.2px, transparent 2.7px) 7px 7px / 14px 14px,
        linear-gradient(90deg, rgba(0, 0, 0, .14), transparent 25% 75%, rgba(0, 0, 0, .14)), color-mix(in srgb, var(--c) 72%, #fff); }
    .booth[aria-selected="true"] { background: radial-gradient(circle at 0 50%, var(--gw-tn-b) 0 4px, transparent 4.5px) 20px 0 / 8px 10px repeat-y,
        radial-gradient(circle at 100% 50%, var(--gw-tn-b) 0 4px, transparent 4.5px) calc(100% - 20px) 0 / 8px 10px repeat-y,
        linear-gradient(90deg, color-mix(in srgb, var(--c) 72%, #fff) 20px, var(--gw-tn-stage) 20px calc(100% - 20px), color-mix(in srgb, var(--c) 72%, #fff) calc(100% - 20px)); }
    svg.btop .rf { fill: var(--gw-tn-b); stroke: #2b1d18; stroke-width: 1.3; }
    svg.btop .cord { stroke: #2b1d18; stroke-width: 1; } svg.btop .pp { fill: #f2a7bd; stroke: #2b1d18; stroke-width: .8; }
    svg.btop .bw { fill: #e0607e; stroke: #2b1d18; stroke-width: 1.2; stroke-linejoin: round; }
    .stage::before, .stage::after { background: radial-gradient(circle, rgba(255, 255, 255, .38) 0 2.2px, transparent 2.7px) 0 0 / 12px 12px,
      linear-gradient(90deg, rgba(0, 0, 0, .12), transparent 40%, rgba(0, 0, 0, .12)), color-mix(in srgb, var(--c) 72%, #fff); }
    .stage::before { box-shadow: inset -4px 0 0 var(--gw-tn-b); clip-path: polygon(0 0, 100% 0, 85% 30%, 50% 48%, 50% 52%, 85% 70%, 100% 100%, 0 100%); }
    .stage::after { box-shadow: inset 4px 0 0 var(--gw-tn-b); clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 15% 70%, 50% 52%, 50% 48%, 15% 30%); }
    svg.tie .rib { fill: none; stroke: #e0607e; stroke-width: 5; stroke-linecap: round; } svg.tie .bw { fill: #e0607e; stroke: #2b1d18; stroke-width: 1.6; stroke-linejoin: round; }
    svg.tie .cord { stroke: #2b1d18; stroke-width: 1.5; } svg.tie .pad { fill: var(--gw-tn-b); stroke: #2b1d18; stroke-width: 1.6; } svg.tie .bean { fill: #f2a7bd; }
  `},E=t=>t.toFixed(1);function W(t,a,e,s,r,l,i){let o=(t+e)/2,n=(a+s)/2,p=Math.hypot(e-t,s-a),h=-(s-a)/p*i,d=(e-t)/p*i;return`M${E(t)} ${E(a)}Q${E(o+h*(r+l))} ${E(n+d*(r+l))} ${E(e)} ${E(s)}Q${E(o+h*r)} ${E(n+d*r)} ${E(t)} ${E(a)}Z`}function F(t,a,e){let s="";for(let r=0;r<5;r++){let l=-Math.PI/2+2*r*Math.PI/5;s+=z.n(t+Math.cos(l)*e,a+Math.sin(l)*e,.85*e)}return{pet:s,mid:z.n(t,a,.5*e)}}let U={id:"monkeys",top:z.p(t=>{let a=t/96*13,e=t-a-2,s="",r="",l="",i="",o="";for(let t=0,i=0;i<2646;t++,i+=46){let o=Math.PI/2+(37*t%7-3)*.07,n=e*(.8+53*t%5*.045),p=a-2;s+=z.V(i,p,o,n,.24*n),l+=`M${E(i)} ${E(p)}L${E(i+Math.cos(o)*n*.85)} ${E(p+Math.sin(o)*n*.85)}`;let h=i+23,d=Math.PI/2+(29*t%5-2)*.1,c=e*(.52+31*t%4*.07);r+=z.V(h,p,d,c,.27*c),l+=`M${E(h)} ${E(p)}L${E(h+Math.cos(d)*c*.8)} ${E(p+Math.sin(d)*c*.8)}`}for(let t=70;t<2600;t+=140)i+=`M${t} 1V${E(a-1)}`;for(let t=0;t<2600;t+=280)o+=`M${t-5} 0L${t+5} ${E(a)}M${t+5} 0L${t-5} ${E(a)}`;return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="cv" x="0" y="0" width="2600" height="${E(.42*t)}"></rect>
    <path class="la" d="${s}"></path><path class="lb" d="${r}"></path><path class="rib" d="${l}"></path>
    <rect class="bam" x="0" y="0" width="2600" height="${E(a)}"></rect><path class="hl" d="M0 ${E(.3*a)}H2600"></path>
    <path class="node" d="${i}"></path><path class="lash" d="${o}"></path></svg>`}),hang:z.O(()=>{let t=[0,250,500,750,1e3],a="",e="",s="",r="",l="",i="",o="",n="";for(let d=0;d<4;d++){var p,h;let c=[t[d],6],g=[t[d+1],6],f=[(c[0]+g[0])/2,36];a+=`M${c[0]} ${c[1]}Q${f[0]} ${f[1]} ${g[0]} ${g[1]}`;for(let t=1;t<16;t++){let a=z.b(c,f,g,t/16),r=t%2?-1:1,l=z.V(a.x,a.y,a.a+1.1*r,15,5.5);t%2?e+=l:s+=l}let k=z.b(c,f,g,.5),w={fruit:W((p=k.x)-1,(h=k.y+1)+5,p-14,h+29,4,9,1)+W(p+1,h+5,p+14,h+29,4,9,-1)+W(p,h+5,p+3,h+34,5,9,1),tip:z.n(p-14,h+29,2)+z.n(p+3,h+34,2)+z.n(p+14,h+29,2)};for(let t of(r+=w.fruit,l+=w.tip,i+=`M${E(k.x)} ${E(k.y-1)}V${E(k.y+7)}`,[.22,.78])){let a=z.b(c,f,g,t),e=F(a.x,a.y+9,4.6);o+=e.pet,n+=e.mid}}return`<svg class="hang" viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true">
    <path class="vine" d="${a}"></path><path class="lfa" d="${e}"></path><path class="lfb" d="${s}"></path>
    <path class="stem" d="${i}"></path><path class="ban" d="${r}"></path><path class="btip" d="${l}"></path>
    <path class="pet" d="${o}"></path><path class="mid" d="${n}"></path></svg>`}),wall:z.O(()=>{let t="",a="",e="";for(let a=-2;a<=2;a++)t+=z.V(440,58,-Math.PI/2+.42*a,a?40:48,9);for(let[t,e,s]of[[371,40,2.6],[380,74,.5],[369,112,2.7],[377,146,.4],[372,178,2.2]])a+=z.V(t,e,s,20,6);for(let t=40;t<420;t+=66)e+=`M581 ${t}H595`;return`<svg class="wall" viewBox="0 0 600 420" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
    <rect class="bam" x="581" y="0" width="14" height="420" rx="3"></rect><path class="node" d="${e}"></path>
    <path class="lfa" d="${t}"></path>
    <path class="mask" d="M404 72Q404 50 440 48Q476 50 476 72V184Q476 206 440 210Q404 206 404 184Z"></path>
    <path class="groove" d="M412 64H468M410 80H470"></path><path class="brow" d="M408 96Q424 88 440 96Q456 88 472 96"></path>
    <path class="eye" d="${z.n(424,113,10)+z.n(456,113,10)}"></path><path class="pupil" d="${z.n(424,114,4.5)+z.n(456,114,4.5)}"></path>
    <path class="nose" d="M440 116L430 148H450Z"></path>
    <path class="mouth" d="M414 158H466V176Q440 190 414 176Z"></path>
    <path class="teeth" d="M418 160L423 168L428 160L433 168L438 160L443 168L448 160L453 168L458 160L463 168"></path>
    <path class="cord" d="M532 30L506 76M532 30L558 76"></path><circle class="peg" cx="532" cy="30" r="4"></circle>
    <ellipse class="mask2" cx="532" cy="110" rx="30" ry="40"></ellipse>
    <path class="paint" d="M506 92Q532 84 558 92M508 132Q532 140 556 132"></path>
    <path class="eye" d="M512 104L528 100L526 112ZM552 104L536 100L538 112Z"></path>
    <path class="mouth" d="M516 120Q532 116 548 120Q546 140 532 142Q518 140 516 120Z"></path><path class="tongue" d="M526 128Q532 152 538 128Z"></path>
    <path class="cord" d="M536 168L502 206M536 168L566 210"></path><circle class="peg" cx="536" cy="168" r="4"></circle>
    <path class="nut" d="M474 206A28 34 0 0 0 530 206Z"></path><path class="nut" d="M540 210A22 27 0 0 0 584 210Z"></path>
    <path class="lace" d="M477 216L486 236L495 216L504 238L513 216L522 236L528 216M543 219L551 234L559 219L567 234L575 219L582 230"></path>
    <path class="hide" d="M472 206a30 7 0 1 0 60 0a30 7 0 1 0 -60 0ZM538 210a24 6 0 1 0 48 0a24 6 0 1 0 -48 0Z"></path>
    <path class="blk" d="M528 222H542V234H528Z"></path>
    <g class="sway"><path class="vine" d="M374 0C364 40 384 80 372 120C362 150 378 170 372 196"></path><path class="lfb" d="${a}"></path></g></svg>`}),shelf:z.O(()=>{let t="",a="";for(let e=3;e>=0;e--){let s=84-4*e,r=54-9*e;t+=W(16,66-6*e,s,r,4,13,1),a+=z.n(s,r,2.2)}let e="";for(let t=228;t<=268;t+=8)e+=`M${t} 52L${t+4} 68`;return`<svg class="shelf" viewBox="0 0 300 92" aria-hidden="true">
    <rect class="bam" x="2" y="78" width="296" height="12" rx="5"></rect><path class="hl" d="M6 81.5H294"></path>
    <path class="node" d="M76 79V89M152 79V89M228 79V89"></path><path class="lash" d="M10 76L18 92M18 76L10 92M282 76L290 92M290 76L282 92"></path>
    <path class="ban" d="${t}"></path><path class="btip" d="${a}"></path><path class="crown" d="M4 44L12 42L20 66L12 68Z"></path>
    <path class="nut" d="M100 62A18 15 0 0 0 136 62Z"></path><ellipse class="meat" cx="118" cy="62" rx="18" ry="4"></ellipse>
    <path class="straw c3" d="M122 62L132 32"></path><path class="stick" d="M112 62L104 34"></path><path class="umb c1" d="M88 38Q102 20 118 32Z"></path>
    <path class="nut" d="M146 66A14 12 0 0 0 174 66Z"></path><ellipse class="meat" cx="160" cy="66" rx="14" ry="3.5"></ellipse>
    <path class="straw c6" d="M163 66L170 42L178 44"></path>
    <circle class="nut" cx="188" cy="66" r="11"></circle><path class="nutd" d="${z.n(185,62,1.8)+z.n(191,62,1.8)+z.n(188,67,1.8)}"></path>
    <path class="lfa" d="${z.V(266,60,-.9,30,6)}"></path>
    <path class="hat" d="M224 70C222 44 272 44 270 70Z"></path><path class="weave" d="${e}"></path><path class="band c5" d="M224 62Q247 58 270 62V69Q247 65 224 69Z"></path>
    <ellipse class="hat" cx="247" cy="73" rx="46" ry="7"></ellipse></svg>`}),mirrorFrame:z.O(()=>{let t="",a="",e="",s="";for(let a of[110,180,250,320])t+=`M30 ${a}H48M252 ${a}H270`;for(let a of[96,150,204])t+=`M${a} 37V55M${a} 367V385`;for(let[t,e]of[[-2.2,46],[-2.75,40],[-1.75,36]])a+=z.V(36,40,t,e,9),a+=z.V(264,40,-Math.PI-t,e,9);for(let t of[-1,-1.57,-2.14])e+=z.V(150,36,t,-1.57===t?34:30,8);for(let[t,a]of(e+=z.V(150,36,-.45,24,6)+z.V(150,36,-2.7,24,6),[[96,2.7],[150,3.4],[206,2.8],[262,3.5]]))s+=z.V(30,t,a,18,5.5);let r=F(150,36,6);return`<svg class="frame" viewBox="0 0 300 420" aria-hidden="true">
    <path class="lfa" d="${a}"></path><path class="lfb" d="${e}"></path>
    <rect class="bam" x="30" y="14" width="18" height="400" rx="5"></rect><rect class="bam" x="252" y="14" width="18" height="400" rx="5"></rect>
    <rect class="bam" x="6" y="37" width="288" height="18" rx="6"></rect><rect class="bam" x="6" y="367" width="288" height="18" rx="6"></rect>
    <path class="hl" d="M35 20V408M257 20V408M12 42H288M12 372H288"></path><path class="node" d="${t}"></path>
    <path class="lash" d="M26 33L52 59M52 33L26 59M248 33L274 59M274 33L248 59M26 363L52 389M52 363L26 389M248 363L274 389M274 363L248 389"></path>
    <path class="vine" d="M39 60C24 100 34 130 28 160C22 200 34 230 28 270C26 290 32 300 30 320"></path><path class="lfb" d="${s}"></path>
    <path class="pet" d="${r.pet}"></path><path class="mid" d="${r.mid}"></path></svg>`}),boothTop:z.O(()=>{let t="",a="",e="";for(let e=0,s=4;s<244;e++,s+=9){let r=z.V(s,5,Math.PI/2+(e%2?.18:-.18),e%3?13:15,4);e%2?t+=r:a+=r}for(let t=30;t<240;t+=60)e+=`M${t} 0.5V6`;return`<svg class="btop" viewBox="0 0 240 20" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="lfa" d="${t}"></path><path class="lfb" d="${a}"></path>
    <rect class="bam" x="0" y="0" width="240" height="6.5" rx="2"></rect><path class="node" d="${e}"></path>
    <path class="lash" d="M116 0L124 7M124 0L116 7"></path></svg>`}),tieback:z.O(()=>`<svg class="tie" viewBox="0 0 34 64" aria-hidden="true">
    <path class="rope" d="M0 24C10 30 19 30 26 26"></path><path class="lfb" d="${z.V(26,38,Math.PI/2+.45,20,4.5)+z.V(26,38,Math.PI/2-.45,20,4.5)}"></path>
    <path class="lfa" d="${z.V(26,38,Math.PI/2,23,5)}"></path><path class="rope2" d="M26 30V40"></path>
    <circle class="nut" cx="26" cy="29" r="5.5"></circle></svg>`),css:`
    /* woven bamboo slats on the back wall, green light falling through the leaves */
    .room { background: radial-gradient(ellipse 60% 40% at 30% 0, rgba(140, 200, 80, .09), transparent 70%),
      repeating-linear-gradient(0deg, transparent 0 64px, rgba(0, 0, 0, .22) 64px 66px, transparent 66px 72px),
      repeating-linear-gradient(90deg, rgba(0, 0, 0, .28) 0 2px, rgba(255, 216, 77, .04) 2px 6px, transparent 6px 22px), var(--gw-tn-wall); }
    .room::after { background: linear-gradient(#c9a24a, #c9a24a) top / 100% 4px no-repeat,
      repeating-linear-gradient(45deg, rgba(0, 0, 0, .2) 0 5px, transparent 5px 10px),
      repeating-linear-gradient(-45deg, rgba(255, 230, 160, .07) 0 5px, transparent 5px 10px), var(--gw-tn-floor); }

    svg.top .cv { fill: #1c3f18; }
    svg.top .la { fill: var(--gw-tn-a); } svg.top .lb { fill: #5a9a2a; } svg.top .la, svg.top .lb { stroke: #2a1a12; stroke-width: 2; stroke-linejoin: round; }
    svg.top .rib { fill: none; stroke: rgba(20, 40, 10, .45); stroke-width: 1.6; }
    svg.top .bam { fill: #c9a24a; stroke: #2a1a12; stroke-width: 2; } svg.top .hl { stroke: rgba(255, 246, 200, .45); stroke-width: 2; }
    svg.top .node { stroke: #7a5a20; stroke-width: 2.5; } svg.top .lash { fill: none; stroke: #6b4a26; stroke-width: 2.5; }

    svg.hang .vine { fill: none; stroke: #3f5a1e; stroke-width: 3.5; }
    svg.hang .lfa { fill: #5a9a2a; } svg.hang .lfb { fill: var(--gw-tn-a); } svg.hang .lfa, svg.hang .lfb { stroke: #1b2410; stroke-width: 1; }
    svg.hang .stem { stroke: #6b4a26; stroke-width: 3; } svg.hang .ban { fill: var(--gw-tn-b); stroke: #2a1a12; stroke-width: 1.4; stroke-linejoin: round; }
    svg.hang .btip { fill: #4a3218; } svg.hang .pet { fill: #e0503a; stroke: #2a1a12; stroke-width: 1; } svg.hang .mid { fill: var(--gw-tn-b); }

    svg.wall .bam { fill: #b8913e; stroke: #2a1a12; stroke-width: 2.5; } svg.wall .node { stroke: #6b4a1c; stroke-width: 3; }
    svg.wall .lfa { fill: #5a9a2a; } svg.wall .lfb { fill: var(--gw-tn-a); } svg.wall .lfa, svg.wall .lfb { stroke: #2a1a12; stroke-width: 1.8; stroke-linejoin: round; }
    svg.wall .mask { fill: #8a5a2e; stroke: #2a1a12; stroke-width: 3.5; } svg.wall .mask2 { fill: #6b3f1e; stroke: #2a1a12; stroke-width: 3.5; }
    svg.wall .groove { fill: none; stroke: rgba(0, 0, 0, .3); stroke-width: 3; stroke-linecap: round; }
    svg.wall .brow { fill: none; stroke: #2a1a12; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
    svg.wall .eye { fill: #f3e6c8; stroke: #2a1a12; stroke-width: 2.5; stroke-linejoin: round; } svg.wall .pupil { fill: #2a1a12; }
    svg.wall .nose { fill: #a8723c; stroke: #2a1a12; stroke-width: 2.5; stroke-linejoin: round; }
    svg.wall .mouth { fill: #2a1a12; } svg.wall .teeth { fill: none; stroke: #f3e6c8; stroke-width: 2.5; stroke-linejoin: round; }
    svg.wall .tongue { fill: #d8453a; } svg.wall .paint { fill: none; stroke: var(--gw-tn-b); stroke-width: 4; stroke-linecap: round; }
    svg.wall .cord { fill: none; stroke: #c9a26a; stroke-width: 2; } svg.wall .peg { fill: #6b4a26; stroke: #2a1a12; stroke-width: 1.5; }
    svg.wall .nut { fill: #6e4424; stroke: #2a1a12; stroke-width: 3; } svg.wall .hide { fill: #ead7a8; stroke: #2a1a12; stroke-width: 2.5; }
    svg.wall .lace { fill: none; stroke: #ead7a8; stroke-width: 1.8; stroke-linejoin: round; } svg.wall .blk { fill: #8a5a2e; stroke: #2a1a12; stroke-width: 2; }
    svg.wall .vine { fill: none; stroke: #3f5a1e; stroke-width: 3.5; stroke-linecap: round; }
    svg.wall .sway { transform-box: fill-box; transform-origin: 50% 0; animation: sway 4.5s ease-in-out infinite alternate; }
    :host([paused]) svg.wall .sway { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg.wall .sway { animation: none; } }
    @keyframes sway { from { transform: rotate(-2.5deg); } to { transform: rotate(2.5deg); } }

    .shelf .bam { fill: #c9a24a; stroke: #2a1a12; stroke-width: 2; } .shelf .hl { stroke: rgba(255, 246, 200, .45); stroke-width: 1.6; }
    .shelf .node { stroke: #7a5a20; stroke-width: 2.5; } .shelf .lash { fill: none; stroke: #6b4a26; stroke-width: 2.5; }
    .shelf .ban { fill: var(--gw-tn-b); stroke: #2a1a12; stroke-width: 2; stroke-linejoin: round; } .shelf .btip { fill: #4a3218; }
    .shelf .crown { fill: #7a8a2a; stroke: #2a1a12; stroke-width: 2; stroke-linejoin: round; }
    .shelf .nut { fill: #6e4424; stroke: #2a1a12; stroke-width: 2.5; } .shelf .meat { fill: #f6efdc; stroke: #2a1a12; stroke-width: 2; }
    .shelf .nutd { fill: #2a1a12; } .shelf .straw { fill: none; stroke: var(--c); stroke-width: 3.5; stroke-linecap: round; stroke-linejoin: round; }
    .shelf .stick { stroke: #c9a26a; stroke-width: 1.8; } .shelf .umb { fill: var(--c); stroke: #2a1a12; stroke-width: 1.8; stroke-linejoin: round; }
    .shelf .lfa { fill: #5a9a2a; stroke: #2a1a12; stroke-width: 1.8; }
    .shelf .hat { fill: #e8c46a; stroke: #2a1a12; stroke-width: 2.5; } .shelf .weave { stroke: rgba(120, 80, 20, .5); stroke-width: 1.5; }
    .shelf .band { fill: var(--c); stroke: #2a1a12; stroke-width: 1.5; }

    .glass { border-radius: 10px; }
    .frame .bam { fill: #c9a24a; stroke: #2a1a12; stroke-width: 2.5; } .frame .hl { stroke: rgba(255, 246, 200, .4); stroke-width: 3; stroke-linecap: round; }
    .frame .node { stroke: #7a5a20; stroke-width: 3; } .frame .lash { fill: none; stroke: #6b4a26; stroke-width: 4; stroke-linecap: round; }
    .frame .lfa { fill: #5a9a2a; } .frame .lfb { fill: var(--gw-tn-a); } .frame .lfa, .frame .lfb { stroke: #2a1a12; stroke-width: 1.8; stroke-linejoin: round; }
    .frame .vine { fill: none; stroke: #3f5a1e; stroke-width: 3.5; stroke-linecap: round; }
    .frame .pet { fill: #e0503a; stroke: #2a1a12; stroke-width: 1.6; } .frame .mid { fill: var(--gw-tn-b); stroke: #2a1a12; stroke-width: 1.2; }

    /* curtains: palm-leaf fringe - thin vertical strands, darker to the tips; the open booth has them tied aside with rope */
    .booth { border-radius: 3px 3px 0 0;
      background: repeating-linear-gradient(90deg, rgba(0, 0, 0, .3) 0 1.5px, transparent 1.5px 4px, rgba(255, 255, 255, .16) 4px 5.5px, transparent 5.5px 8px),
        linear-gradient(rgba(255, 255, 255, .08), rgba(0, 0, 0, .22)), var(--c); }
    .booth[aria-selected="true"] { background:
        repeating-linear-gradient(90deg, rgba(0, 0, 0, .3) 0 1.5px, transparent 1.5px 4px, rgba(255, 255, 255, .16) 4px 5.5px, transparent 5.5px 8px) left / 18px 100% no-repeat,
        repeating-linear-gradient(90deg, rgba(0, 0, 0, .3) 0 1.5px, transparent 1.5px 4px, rgba(255, 255, 255, .16) 4px 5.5px, transparent 5.5px 8px) right / 18px 100% no-repeat,
        linear-gradient(var(--c), var(--c)) left / 18px 100% no-repeat, linear-gradient(var(--c), var(--c)) right / 18px 100% no-repeat, var(--gw-tn-stage); }
    svg.btop .lfa { fill: #5a9a2a; } svg.btop .lfb { fill: var(--gw-tn-a); } svg.btop .lfa, svg.btop .lfb { stroke: #1b2410; stroke-width: .8; }
    svg.btop .bam { fill: #c9a24a; stroke: #2a1a12; stroke-width: 1.2; } svg.btop .node { stroke: #7a5a20; stroke-width: 1.5; }
    svg.btop .lash { fill: none; stroke: #6b4a26; stroke-width: 1.6; }
    .stage::before, .stage::after { background: repeating-linear-gradient(90deg, rgba(0, 0, 0, .3) 0 1.5px, transparent 1.5px 4px, rgba(255, 255, 255, .16) 4px 5.5px, transparent 5.5px 8px),
      linear-gradient(rgba(255, 255, 255, .08), rgba(0, 0, 0, .25)), var(--c); }
    .stage::before { clip-path: polygon(0 0, 100% 0, 70% 30%, 42% 48%, 42% 52%, 70% 72%, 100% 100%, 0 100%); }
    .stage::after { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 30% 72%, 58% 52%, 58% 48%, 30% 30%); }
    svg.tie .rope { fill: none; stroke: #c9a26a; stroke-width: 4.5; stroke-linecap: round; stroke-dasharray: 5 1.5; } svg.tie .rope2 { stroke: #c9a26a; stroke-width: 2.5; }
    svg.tie .nut { fill: #6e4424; stroke: #2a1a12; stroke-width: 1.8; }
    svg.tie .lfa { fill: #5a9a2a; } svg.tie .lfb { fill: var(--gw-tn-a); } svg.tie .lfa, svg.tie .lfb { stroke: #2a1a12; stroke-width: 1.2; stroke-linejoin: round; }
  `},N=-Math.PI/2;function K(t,a,e){return{body:`M${t-6*e} ${a+5*e}C${t-7*e} ${a+ +e} ${t+7*e} ${a+ +e} ${t+6*e} ${a+5*e}Q${t+5*e} ${a+20*e} ${t} ${a+32*e}Q${t-5*e} ${a+20*e} ${t-6*e} ${a+5*e}Z`,line:`M${t-5*e} ${a+11*e}h${4*e}M${t+ +e} ${a+17*e}h${4*e}M${t-3*e} ${a+23*e}h${3*e}`,tops:z.V(t,a+3*e,N,12*e,3*e)+z.V(t,a+3*e,N-.5,11*e,3*e)+z.V(t,a+3*e,N+.5,11*e,3*e)}}function G(t,a,e){return{body:z.n(t,a+e+3,e),tail:`M${t} ${a+2*e+2}q${.2*e} ${.5*e} ${-(.1*e)} ${.9*e}`,tops:z.V(t,a+4,N-.35,1.4*e,.45*e)+z.V(t,a+4,N+.35,1.4*e,.45*e)}}function D(t,a,e,s,r,l){let i=1===t?Math.max(e,s-a):Math.max(e,a-l),o=1===t?Math.min(r,l-a):Math.min(r,a-s);return i<o?`M${i} ${t*i+a}L${o} ${t*o+a}`:""}let X=z.p(t=>{let a=t/96,e=Math.round(t-26*a),s=Math.round(16*a),r=22*a,l="",i="",o=`M0 ${e-2}H2600V${e+4}`,n="",p="";for(let t=0;t<2600;t+=2*s)l+=`M${t} 0h${s}v${e}h${-s}Z`;for(let t=0;t<e;t+=2*s)i+=`M0 ${t}H2600v${s}H0Z`;for(let s=Math.ceil(2600/r);s>0;s--){let l=s*r,i=t-(3+7*s%3*3)*a;o+=`Q${l-r/2} ${i+4*a} ${l-r} ${e+4}`,n+=`M${l-r/2} ${e}L${l-r/2+(s%2?2:-2)*a} ${i-3*a}`}for(let t=40;t<2600;t+=130)p+=`M${t-3*a} ${e-5*a}L${t+3*a} ${e+3*a}M${t+3*a} ${e-5*a}L${t-3*a} ${e+3*a}`;return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="cv" x="0" y="0" width="2600" height="${e}"></rect><path class="gc" d="${l}"></path><path class="gr" d="${i}"></path>
    <path class="frill" d="${o}Z"></path><path class="vein" d="${n}"></path>
    <path class="twine" d="M0 ${e-1}H2600"></path><path class="twist" d="M0 ${e-1}H2600"></path><path class="knot" d="${p}"></path></svg>`}),J=z.O(()=>{let t=[0,6],a=[250,42],e=[500,10],s=[750,42],r=[1e3,6],l="",i="",o="",n="",p="",h="",d="";for(let c=0;c<15;c++){let g=c<7?z.b(t,a,e,(c+.5)/7):z.b(e,s,r,(c-6.5)/8),f=g.x,k=g.y+2,w=c%3;if(0===w){let t=K(f,k,1);l+=t.body,i+=t.line,d+=t.tops}else if(1===w)p+=`M${f} ${k+3}C${f+11} ${k+8} ${f+10} ${k+25} ${f+1} ${k+33}C${f-9} ${k+25} ${f-10} ${k+8} ${f} ${k+3}Z`,h+=z.n(f,k+11,3.8)+z.n(f+.5,k+18.5,3.8)+z.n(f+.5,k+25.5,3.2),d+=z.V(f,k+4,N-.9,9,2.6)+z.V(f,k+4,N+.9,9,2.6);else{let t=G(f,k,8.5);o+=t.body,n+=t.tail,d+=t.tops}}return`<svg class="hang" viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true">
    <path class="twine" d="M${t[0]} ${t[1]}Q${a[0]} ${a[1]} ${e[0]} ${e[1]}Q${s[0]} ${s[1]} ${r[0]} ${r[1]}"></path>
    <path class="tops" d="${d}"></path><path class="car" d="${l}"></path><path class="cl" d="${i}"></path>
    <path class="tail" d="${n}"></path><path class="rad" d="${o}"></path><path class="pod" d="${p}"></path><path class="pea" d="${h}"></path></svg>`}),tt=z.O(()=>{let t="",a="",e="",s="",r="",l="";for(let a=-570;a<-152;a+=30)t+=D(1,a,482,22,592,330);for(let a=504;a<922;a+=30)t+=D(-1,a,482,22,592,330);for(let[t,s,r]of[[530,300,1],[548,262,-1],[528,218,1],[552,180,-1],[532,136,1],[556,98,-1],[540,60,1]]){let l=r>0?Math.PI+.35:-.35;a+=z.V(t,s,l,26,9),e+=z.V(t,s,l+.9*r,18,6.5)}for(let[t,a]of[[552,272],[520,186],[560,108]])s+=`M${t} ${a}C${t+9} ${a+6} ${t+8} ${a+26} ${t+1} ${a+34}C${t-7} ${a+26} ${t-8} ${a+6} ${t} ${a}Z`,r+=z.n(t+.5,a+10,3.4)+z.n(t+1,a+17,3.4)+z.n(t+1,a+24,3);for(let[t,a]of[[512,246],[566,152],[516,84]])l+=z.n(t-4,a,4.5)+z.n(t+4,a,4.5)+z.n(t,a-5,4.5);return`<svg class="wall" viewBox="0 0 600 420" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
    <path class="lat" d="${t}"></path><rect class="tframe" x="482" y="22" width="110" height="308" rx="3"></rect>
    <path class="vine" d="M536 332C516 296 560 270 540 236C520 202 566 176 544 140C524 106 566 80 548 44C544 34 540 28 536 22"></path>
    <path class="tend" d="M540 236q-14 -4 -16 -14q2 -8 8 -4M544 140q16 -2 18 -12q-2 -8 -8 -4M548 44q-14 0 -16 -10q2 -6 7 -3"></path>
    <path class="lv" d="${a}"></path><path class="ld" d="${e}"></path>
    <path class="pod" d="${s}"></path><path class="pea" d="${r}"></path><path class="fl" d="${l}"></path>
    <path class="twine" d="M364 40Q416 62 470 44"></path>
    <path class="pk c3" d="M372 52H408V104H372Z"></path><path class="pk c1" d="M420 56H456V108H420Z"></path>
    <path class="pkw" d="M376 66H404V94H376ZM424 70H452V98H424Z"></path>
    <path class="car" d="M386 70C385 68 395 68 394 70Q393 80 390 90Q387 80 386 70Z"></path><path class="tops" d="${z.V(390,70,N,8,2.4)+z.V(390,70,N-.6,7,2.2)+z.V(390,70,N+.6,7,2.2)+z.V(438,77,N-.4,9,3)+z.V(438,77,N+.4,9,3)}"></path>
    <path class="rad" d="${z.n(438,86,7)}"></path><path class="tail" d="M438 93q1 4 -1 7"></path>
    <path class="pin" d="M386 42H394V60H386ZM434 46H442V64H434Z"></path>
    <path class="peg" d="${z.n(416,166,5)}"></path>
    <path class="handle" d="M394 196C394 158 438 158 438 196"></path>
    <path class="spout" d="M438 222L470 188"></path><path class="can" d="M466 180L480 192L472 198L460 186Z"></path>
    <path class="can" d="M384 196H446L442 248H388Z"></path><path class="band" d="M385 206H445M388 240H442"></path>
    <path class="hl" d="M394 214V232"></path>
    <path class="drop" d="${z.n(486,204,2.2)+z.n(480,214,2)+z.n(490,218,1.8)}"></path></svg>`}),ta=z.O(()=>{let t=K(30,20,1),a=K(46,14,1),e=K(62,22,1),s=G(256,34,8),r=G(272,28,9),l=G(288,36,7.5);return`<svg class="shelf" viewBox="0 0 300 92" aria-hidden="true">
    <rect class="sh" x="2" y="78" width="296" height="12" rx="2"></rect><path class="shl" d="M2 84H298"></path>
    <path class="nail" d="${z.n(10,81,1.4)+z.n(10,87,1.4)+z.n(290,81,1.4)+z.n(290,87,1.4)}"></path>
    <path class="tops" d="${t.tops+a.tops+e.tops}"></path><path class="car" d="${t.body+a.body+e.body}"></path>
    <path class="bsk" d="M10 52H84L77 77H17Z"></path><path class="weave" d="M12 60H82M14 68H80"></path><path class="weave2" d="M15 56H80M17 64H79M18 72H77"></path>
    <rect class="rim" x="7" y="47" width="80" height="7" rx="3.5"></rect>
    <path class="pmp" d="M104 50C88 50 88 78 104 78C112 78 112 50 104 50ZM138 50C154 50 154 78 138 78C130 78 130 50 138 50Z"></path>
    <path class="pmp" d="M121 46C104 46 104 78 121 78C138 78 138 46 121 46Z"></path>
    <path class="rib" d="M114 50Q110 62 114 76M128 50Q132 62 128 76"></path>
    <path class="stem" d="M121 47Q120 40 125 36"></path><path class="tend" d="M123 42q10 -6 12 2q-2 6 -6 2"></path>
    <path class="tops" d="${z.V(118,45,Math.PI+.5,14,5)}"></path>
    <ellipse class="straw" cx="196" cy="72" rx="38" ry="6.5"></ellipse>
    <path class="straw" d="M176 71C175 42 217 42 216 71Z"></path>
    <path class="sw" d="M180 56Q196 50 212 56M178 64Q196 58 214 64M164 72Q196 66 228 72"></path>
    <path class="band c6" d="M177 63Q196 57 215 63V69Q196 64 177 69Z"></path>
    <path class="tops" d="${z.V(212,64,-.4,12,4)+z.V(212,64,-1.2,11,3.6)}"></path><path class="rad" d="${z.n(210,66,3.6)}"></path>
    <path class="tops" d="${s.tops+r.tops+l.tops}"></path><path class="rad" d="${s.body+r.body+l.body}"></path>
    <path class="bsk" d="M242 58H296Q294 77 269 77Q244 77 242 58Z"></path><path class="weave" d="M245 66H293M250 72H288"></path>
    <rect class="rim" x="239" y="54" width="60" height="6" rx="3"></rect>
  </svg>`}),te=t=>{let a=36+t,e=39-t,s=46-t,r=261+t,l=376+t;return`M${e+a} ${s}H${r-a}A${a} ${a} 0 0 1 ${r} ${s+a}V${l-a}A${a} ${a} 0 0 1 ${r-a} ${l}H${e+a}A${a} ${a} 0 0 1 ${e} ${l-a}V${s+a}A${a} ${a} 0 0 1 ${e+a} ${s}Z`},ts={id:"veggies",top:X,hang:J,wall:tt,shelf:ta,mirrorFrame:z.O(()=>{let t="",a="";for(let[e,s,r]of[[31,360,-1],[31,300,-1],[31,226,-1],[31,150,-1],[269,340,1],[269,270,1],[269,196,1],[269,120,1]]){let l=r<0?Math.PI:0;t+=z.V(e,s,l-.5*r,26,8),a+=z.V(e,s,l+.45*r,20,6.5)}let e=G(150,16,15);return`<svg class="frame" viewBox="0 0 300 420" aria-hidden="true">
    <path class="crate" d="M62 386H238V416H62Z"></path><path class="slat" d="M62 396H238M62 406H238M80 386V416M220 386V416"></path>
    <path class="tops" d="${z.V(78,388,Math.PI+.7,22,7)+z.V(222,388,-.7,22,7)}"></path>
    <path class="wk" d="${te(8)}"></path><path class="wk2" d="${te(8)}"></path><path class="wk3" d="${te(8)}"></path>
    <path class="edge" d="${te(19)}"></path><path class="edge" d="${te(-3)}"></path>
    <path class="vine" d="M70 392C20 380 40 340 26 300C12 262 40 240 28 200C16 160 40 136 32 96M230 392C280 380 260 340 274 300C288 262 262 236 272 196C282 156 260 130 268 90"></path>
    <path class="lv" d="${t}"></path><path class="ld" d="${a}"></path>
    <path class="tend" d="M24 262q-16 -2 -16 -14q4 -8 10 -2M276 232q16 -2 16 -14q-4 -8 -10 -2"></path>
    <path class="tops" d="${e.tops+z.V(150,20,N-1.1,22,7)+z.V(150,20,N+1.1,22,7)}"></path>
    <path class="rad" d="${e.body}"></path><path class="rhl" d="M140 26Q143 21 148 20"></path>
  </svg>`}),boothTop:z.O(()=>{let t="M0 0H240V12",a="";for(let a=240;a>0;a-=8)t+=`L${a-4} 17L${a-8} 12`;for(let t=0;t<240;t+=10)a+=`M${t} 0h5v13h-5Z`;return`<svg class="btop" viewBox="0 0 240 20" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="gb" d="${t}Z"></path><path class="gc" d="${a}"></path><path class="gr" d="M0 0H240V2.5H0ZM0 7.5H240V10H0Z"></path>
    <path class="gl" d="${t}Z"></path><path class="tw" d="M0 1.5H240"></path>
    <path class="tops" d="${z.V(120,7,Math.PI+.3,13,3.6)+z.V(120,7,-.3,13,3.6)}"></path><path class="rad" d="${z.n(120,9,4)}"></path></svg>`}),tieback:z.O(()=>{let t=K(25,38,.72);return`<svg class="tie" viewBox="0 0 34 64" aria-hidden="true">
    <path class="tw" d="M0 25C10 30 18 30 25 27"></path><path class="twx" d="M0 25C10 30 18 30 25 27"></path>
    <path class="lv" d="${z.V(25,27,Math.PI+.6,16,5)+z.V(25,27,-.5,12,4)}"></path><circle class="knot" cx="25" cy="28" r="3.5"></circle>
    <path class="cord" d="M25 31V40"></path><path class="lv" d="${t.tops}"></path><path class="car" d="${t.body}"></path><path class="cl" d="${t.line}"></path></svg>`}),css:`
    .room { background: repeating-linear-gradient(0deg, rgba(255, 230, 180, .03) 0 2px, transparent 2px 6px),
      repeating-linear-gradient(90deg, rgba(255, 230, 180, .03) 0 2px, transparent 2px 6px),
      repeating-linear-gradient(90deg, rgba(0, 0, 0, .2) 0 3px, transparent 3px 140px), linear-gradient(rgba(143, 209, 106, .09), transparent 50%), var(--gw-tn-wall); }
    .room::after { background: radial-gradient(circle at 50% 0, #6ab040 0 5px, transparent 5.5px) 0 -1px / 12px 8px repeat-x,
      repeating-linear-gradient(115deg, rgba(255, 210, 120, .13) 0 2px, transparent 2px 9px), var(--gw-tn-floor); }

    svg.top .cv { fill: #fff4dc; } svg.top .gc, svg.top .gr { fill: rgba(79, 154, 58, .5); }
    svg.top .frill { fill: #8cc860; stroke: #2b2118; stroke-width: 2.5; stroke-linejoin: round; } svg.top .vein { stroke: #4f8a2e; stroke-width: 2; stroke-linecap: round; }
    svg.top .twine { stroke: #c9a56a; stroke-width: 5; } svg.top .twist { stroke: #8a6a3a; stroke-width: 5; stroke-dasharray: 2 4; }
    svg.top .knot { stroke: #6a4a22; stroke-width: 2.5; stroke-linecap: round; }

    svg .twine { fill: none; stroke: #c9a56a; stroke-width: 3; stroke-dasharray: 7 2; stroke-linecap: round; }
    svg .tops, svg .lv { fill: #6ab040; stroke: #2b2118; stroke-width: 1.4; stroke-linejoin: round; }
    svg .ld { fill: #3f8a2e; stroke: #2b2118; stroke-width: 1.4; stroke-linejoin: round; }
    svg .car { fill: #f08a2a; stroke: #2b2118; stroke-width: 1.6; stroke-linejoin: round; } svg .cl { fill: none; stroke: #b0581a; stroke-width: 1.2; stroke-linecap: round; }
    svg .rad { fill: #d8455a; stroke: #2b2118; stroke-width: 1.6; } svg .tail { fill: none; stroke: #f5ecd6; stroke-width: 2; stroke-linecap: round; }
    svg .pod { fill: #9ad06a; stroke: #2b2118; stroke-width: 1.6; stroke-linejoin: round; } svg .pea { fill: #4f9a3a; stroke: #2b2118; stroke-width: 1; }
    svg .tend { fill: none; stroke: #6ab040; stroke-width: 2; stroke-linecap: round; }

    svg.wall .lat { fill: none; stroke: #a8784a; stroke-width: 5; stroke-linecap: round; } svg.wall .tframe { fill: none; stroke: #7a5434; stroke-width: 7; }
    svg .vine { fill: none; stroke: #4f8a2e; stroke-width: 4; stroke-linecap: round; }
    svg.wall .fl { fill: #f5ecd6; stroke: #2b2118; stroke-width: 1.2; }
    svg.wall .pk { fill: color-mix(in srgb, var(--c) 75%, #fff); stroke: #2b2118; stroke-width: 2.2; stroke-linejoin: round; } svg.wall .pkw { fill: #f5ecd6; stroke: #2b2118; stroke-width: 1.4; }
    svg.wall .pin { fill: #c9a56a; stroke: #2b2118; stroke-width: 1.6; }
    svg.wall .peg { fill: #7a5434; stroke: #2b2118; stroke-width: 1.6; }
    svg.wall .handle { fill: none; stroke: #2b2118; stroke-width: 9; stroke-linecap: round; } svg.wall .spout { stroke: #2b2118; stroke-width: 9; stroke-linecap: round; }
    svg.wall .handle, svg.wall .spout { stroke: #6a9aa8; } svg.wall .can { fill: #8ab8c4; stroke: #2b2118; stroke-width: 2.5; stroke-linejoin: round; }
    svg.wall .band { stroke: #5a8a98; stroke-width: 3; } svg.wall .hl { stroke: rgba(255, 255, 255, .45); stroke-width: 4; stroke-linecap: round; }
    svg.wall .drop { fill: #b8e0ec; }

    .shelf .sh { fill: #a8784a; stroke: #2b2118; stroke-width: 2; } .shelf .shl { stroke: rgba(0, 0, 0, .3); stroke-width: 1.5; } .shelf .nail { fill: #2b2118; }
    .shelf .bsk { fill: #c9944e; stroke: #2b2118; stroke-width: 2.2; stroke-linejoin: round; }
    .shelf .weave { fill: none; stroke: #8a5a2a; stroke-width: 2.4; stroke-dasharray: 5 4; } .shelf .weave2 { fill: none; stroke: #e0b06a; stroke-width: 2; stroke-dasharray: 4 5; stroke-dashoffset: 4.5; }
    .shelf .rim { fill: #b07a3a; stroke: #2b2118; stroke-width: 2; }
    .shelf .pmp { fill: #f0902a; stroke: #2b2118; stroke-width: 2.2; } .shelf .rib { fill: none; stroke: #b8601a; stroke-width: 1.8; stroke-linecap: round; }
    .shelf .stem { fill: none; stroke: #6a4a22; stroke-width: 4.5; stroke-linecap: round; }
    .shelf .straw { fill: #ecc878; stroke: #2b2118; stroke-width: 2.2; } .shelf .sw { fill: none; stroke: #b8904a; stroke-width: 1.8; stroke-dasharray: 4 3; }
    .shelf .band { fill: color-mix(in srgb, var(--c) 85%, #fff); stroke: #2b2118; stroke-width: 1.6; }

    .glass { border-radius: 16% / 11%; }
    .frame .crate { fill: #a8784a; stroke: #2b2118; stroke-width: 3; } .frame .slat { stroke: rgba(43, 33, 24, .5); stroke-width: 2; }
    .frame .wk { fill: none; stroke: #d9a860; stroke-width: 22; } .frame .wk2 { fill: none; stroke: #a8743a; stroke-width: 22; stroke-dasharray: 4 6; }
    .frame .wk3 { fill: none; stroke: #ecc47c; stroke-width: 9; stroke-dasharray: 5 5; stroke-dashoffset: 5; }
    .frame .edge { fill: none; stroke: #2b2118; stroke-width: 3; }
    .frame .tend { stroke-width: 2.5; } .frame .rhl { fill: none; stroke: rgba(255, 255, 255, .5); stroke-width: 3; stroke-linecap: round; }

    /* curtains: big leaves with a midrib and side veins over the booth colour; the open booth has them pulled aside with a frilly edge */
    .booth { --lf: color-mix(in srgb, var(--c) 86%, #4f9a3a); border-radius: 26px 26px 0 0 / 14px 14px 0 0;
      background: linear-gradient(90deg, transparent calc(50% - 1.5px), rgba(255, 255, 255, .32) calc(50% - 1.5px) calc(50% + 1.5px), transparent calc(50% + 1.5px)),
        repeating-linear-gradient(-60deg, transparent 0 15px, rgba(255, 255, 255, .16) 15px 17px) left / 50% 100% no-repeat,
        repeating-linear-gradient(60deg, transparent 0 15px, rgba(255, 255, 255, .16) 15px 17px) right / 50% 100% no-repeat,
        linear-gradient(90deg, rgba(0, 0, 0, .18), transparent 22% 78%, rgba(0, 0, 0, .18)), var(--lf); }
    .booth[aria-selected="true"] { background: radial-gradient(circle at 0 50%, var(--lf) 0 5px, transparent 5.5px) 20px 0 / 7px 12px repeat-y,
        radial-gradient(circle at 100% 50%, var(--lf) 0 5px, transparent 5.5px) calc(100% - 27px) 0 / 7px 12px repeat-y,
        linear-gradient(rgba(255, 255, 255, .28), rgba(255, 255, 255, .28)) 9px 0 / 2px 100% no-repeat,
        linear-gradient(rgba(255, 255, 255, .28), rgba(255, 255, 255, .28)) calc(100% - 9px) 0 / 2px 100% no-repeat,
        linear-gradient(90deg, var(--lf) 20px, var(--gw-tn-stage) 20px calc(100% - 20px), var(--lf) calc(100% - 20px)); }
    svg.btop .gb { fill: #fff4dc; } svg.btop .gc, svg.btop .gr { fill: color-mix(in srgb, var(--c) 55%, transparent); }
    svg.btop .gl { fill: none; stroke: #2b2118; stroke-width: 1.2; stroke-linejoin: round; } svg.btop .tw { stroke: #c9a56a; stroke-width: 3; }
    svg.btop .tops { stroke-width: 1; } svg.btop .rad { stroke-width: 1.1; }
    .stage::before, .stage::after { background: repeating-linear-gradient(-35deg, transparent 0 13px, rgba(255, 255, 255, .16) 13px 15px),
      linear-gradient(90deg, rgba(0, 0, 0, .14), transparent 40%, rgba(0, 0, 0, .14)), color-mix(in srgb, var(--c) 86%, #4f9a3a); }
    .stage::after { background: repeating-linear-gradient(35deg, transparent 0 13px, rgba(255, 255, 255, .16) 13px 15px),
      linear-gradient(90deg, rgba(0, 0, 0, .14), transparent 60%, rgba(0, 0, 0, .14)), color-mix(in srgb, var(--c) 86%, #4f9a3a); }
    .stage::before { clip-path: polygon(0 0, 100% 0, 88% 7%, 100% 14%, 84% 23%, 92% 31%, 70% 40%, 50% 48%, 50% 52%, 70% 60%, 92% 69%, 84% 77%, 100% 86%, 88% 93%, 100% 100%, 0 100%); }
    .stage::after { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 12% 93%, 0 86%, 16% 77%, 8% 69%, 30% 60%, 50% 52%, 50% 48%, 30% 40%, 8% 31%, 16% 23%, 0 14%, 12% 7%); }
    svg.tie .tw { fill: none; stroke: #c9a56a; stroke-width: 4.5; stroke-linecap: round; } svg.tie .twx { fill: none; stroke: #8a6a3a; stroke-width: 4.5; stroke-dasharray: 1.5 3; }
    svg.tie .knot { fill: #c9a56a; stroke: #2b2118; stroke-width: 1.6; } svg.tie .cord { stroke: #8a6a3a; stroke-width: 1.8; }
  `},tr={id:"42brothers",top:z.p(t=>{let a=t-22,e=t/96,s=Math.round(.62*a),r="",l="",i="",o="",n="",p=[];for(let t=0;t<2600;t+=26)r+=`M${t+4} 6h11V${a-8}h-11Z`;for(let t=13;t<2600;t+=52)l+=z.n(t,a-3,2.4*e);for(let t=0,s=20;s<2600;s+=37+17*++t%23){var h,d,c,g;let r=(h=s,d=a+1,c=4+29*t%13*e,g=3.4+t%3,`M${h-g/2} ${d}V${d+c}A${g/2} ${g/2} 0 0 0 ${h+g/2} ${d+c}V${d}Z`);t%3==0?o+=r:i+=r}for(let t=0,r=120;r<2600;t++,r+=330){p.push({x:r,y:.5*a+.36*s,a:t%2==0});let l=r+.95*s,i=.22*a;n+=`M${l-11*e} ${i+9*e}L${l-13*e} ${i-5*e}L${l-5*e} ${i+ +e}L${l} ${i-9*e}L${l+5*e} ${i+ +e}L${l+13*e} ${i-5*e}L${l+11*e} ${i+9*e}Z`}return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="mt" x="0" y="0" width="2600" height="${a}"></rect><path class="rib" d="${r}"></path><rect class="cap" x="0" y="0" width="2600" height="6"></rect>
    ${p.map(t=>`<text class="${t.a?"tag ta":"tag tb"}" x="${t.x}" y="${t.y}" font-size="${s}">42</text>`).join("")}
    <path class="crown" d="${n}"></path>
    <rect class="lip" x="0" y="${a-8}" width="2600" height="9"></rect><path class="bolt" d="${l}"></path>
    <path class="da" d="${i}"></path><path class="db" d="${o}"></path>
    <path class="neon" d="M0 ${a+1}H2600"></path></svg>`}),hang:z.O(()=>{let t=[0,200,400,600,800,1e3],a="",e="",s="",r=["","","",""],l=["","","",""],i=["","","",""],o=0;for(let n=0;n<5;n++){let p=[t[n],4],h=[t[n+1],4],d=[(p[0]+h[0])/2,34];for(let t of(a+=`M${p[0]} ${p[1]}Q${d[0]} ${d[1]} ${h[0]} ${h[1]}`,[.17,.5,.83])){let a=z.b(p,d,h,t),n=a.x,c=a.y,g=o%4;e+=`M${n-3.5} ${c}h7v7h-7Z`,r[g]+=`M${n-3} ${c+7}h6l2 3.5a7.5 7.5 0 1 1 -10 0Z`,(o%2?i:l)[g]+=z.n(n,c+16,13),s+=z.n(n-2.6,c+14,1.8),o++}}return`<svg class="hang" viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true">
    ${l.map((t,a)=>`<path class="glow ga b${a+1}" d="${t}"></path>`).join("")}${i.map((t,a)=>`<path class="glow gb b${a+1}" d="${t}"></path>`).join("")}
    <path class="wire" d="${a}"></path><path class="sock" d="${e}"></path>
    ${r.map((t,a)=>`<path class="bulb b${a+1}" d="${t}"></path>`).join("")}<path class="shine" d="${s}"></path></svg>`}),wall:z.O(()=>{let t="",a="",e="",s="",r=["","",""],l=["","",""];for(let a=162;a<312;a+=14)for(let e=376;e<512;e+=14)t+=z.n(e,a,1.4);return[[396,170,0],[442,170,1],[488,170,2],[419,238,1],[465,238,0]].forEach(([t,i,o])=>{let n={crown:`M${t-22} ${i+30}C${t-23} ${i+4} ${t+23} ${i+4} ${t+22} ${i+30}Z`,brim:`M${t-26} ${i+29}Q${t} ${i+22} ${t+26} ${i+29}Q${t+28} ${i+37} ${t} ${i+38}Q${t-28} ${i+37} ${t-26} ${i+29}Z`,badge:z.n(t,i+19,6.5),seam:`M${t} ${i+3}V${i+12}M${t-10} ${i+8}Q${t-14} ${i+18} ${t-15} ${i+27}M${t+10} ${i+8}Q${t+14} ${i+18} ${t+15} ${i+27}`+z.n(t,i+3,2.6)};r[o]+=n.crown,l[o]+=n.brim,e+=n.seam,s+=n.badge,a+=`M${t} ${i-10}V${i+1}`}),`<svg class="wall" viewBox="0 0 600 420" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
    <path class="ng b1" d="M392 26L378 78H414M402 40V104"></path><path class="ng b2" d="M428 46Q430 28 448 28Q466 30 464 48Q460 62 428 104H470"></path>
    <path class="ng b3" d="M480 74L482 46L494 60L504 38L514 60L526 46L528 74Z"></path><path class="ng b4" d="M380 122Q398 112 416 122T452 122T488 122"></path>
    <path class="nt b1" d="M392 26L378 78H414M402 40V104"></path><path class="nt b2" d="M428 46Q430 28 448 28Q466 30 464 48Q460 62 428 104H470"></path>
    <path class="nt b3" d="M480 74L482 46L494 60L504 38L514 60L526 46L528 74Z"></path><path class="nt b4" d="M380 122Q398 112 416 122T452 122T488 122"></path>
    <path class="nc" d="M392 26L378 78H414M402 40V104M428 46Q430 28 448 28Q466 30 464 48Q460 62 428 104H470M480 74L482 46L494 60L504 38L514 60L526 46L528 74Z
      M380 122Q398 112 416 122T452 122T488 122"></path>
    <rect class="peg" x="368" y="150" width="148" height="166" rx="6"></rect><path class="hole" d="${t}"></path>
    <path class="hook" d="${a}"></path>
    ${r.map((t,a)=>`<path class="crn k${a+1}" d="${t}"></path>`).join("")}${l.map((t,a)=>`<path class="brm k${a+1}" d="${t}"></path>`).join("")}
    <path class="seam" d="${e}"></path><path class="badge" d="${s}"></path>
    <rect class="spk" x="526" y="150" width="72" height="180" rx="6"></rect><path class="spl" d="M532 156h60v168h-60Z"></path>
    <circle class="tw" cx="562" cy="172" r="7"></circle>
    <g class="cone"><circle class="wr" cx="562" cy="218" r="25"></circle><circle class="wc" cx="562" cy="218" r="16"></circle><circle class="dust" cx="562" cy="218" r="6"></circle></g>
    <g class="cone c2"><circle class="wr" cx="562" cy="284" r="25"></circle><circle class="wc" cx="562" cy="284" r="16"></circle><circle class="dust" cx="562" cy="284" r="6"></circle></g>
    <path class="hdl" d="M520 100V88Q520 80 528 80H576Q584 80 584 88V100"></path>
    <rect class="bbx" x="508" y="98" width="88" height="48" rx="8"></rect>
    <path class="grill" d="${z.n(528,124,13)+z.n(576,124,13)}"></path><path class="dust" d="${z.n(528,124,5)+z.n(576,124,5)}"></path>
    <rect class="tape" x="543" y="106" width="18" height="13" rx="2"></rect><path class="reel" d="${z.n(548,112.5,2.2)+z.n(556,112.5,2.2)}"></path>
    <path class="keys" d="M532 98v-5h8v5M544 98v-5h8v5M564 98v-5h8v5"></path><path class="ant" d="M590 98L598 64"></path>
    <text class="stk" x="562" y="316" text-anchor="middle">42</text></svg>`}),shelf:z.O(()=>{let t="";for(let a=0;a<296;a+=12)t+=`M${a+2} 90L${a+8} 80H${a+14}L${a+8} 90Z`;return`<svg class="shelf" viewBox="0 0 300 92" aria-hidden="true">
    <rect class="sh" x="2" y="78" width="296" height="12"></rect><path class="hz" d="${t}"></path><path class="shl" d="M2 78H298V90H2Z"></path>
    <path class="sneak k1" d="M8 76V58Q8 50 14 48L18 30Q19 26 24 26H40Q45 26 45 31V46Q60 49 72 57Q80 62 80 70V76Z"></path>
    <path class="sole" d="M6 70H82V77H6Z"></path><path class="lace" d="M30 34H44M30 40H44M33 46H47"></path>
    <path class="strp" d="M20 62Q42 68 62 56"></path><path class="toe" d="M66 70Q70 60 80 66"></path>
    <path class="sneak k2" d="M88 76V64Q88 56 96 55L104 48Q108 45 114 47Q128 52 140 60Q148 64 148 71V76Z"></path>
    <path class="sole" d="M86 71H150V77H86Z"></path><path class="lace" d="M106 52L114 58M112 50L120 56"></path><path class="strp" d="M96 66Q116 70 132 62"></path>
    <path class="can k1" d="M158 44H176V77H158Z"></path><path class="can k4" d="M180 52H198V77H180Z"></path>
    <path class="cnt" d="M160 36H174V44H160ZM182 44H196V52H182Z"></path><path class="noz" d="M164 30h6v6h-6ZM186 38h6v6h-6Z"></path>
    <path class="lbl" d="M158 54H176V64H158ZM180 60H198V68H180Z"></path>
    <path class="box b1" d="M206 59H292V77H206Z"></path><path class="lid b1" d="M204 55H294V62H204Z"></path>
    <path class="box b2" d="M214 39H284V55H214Z"></path><path class="lid b2" d="M212 35H286V42H212Z"></path>
    <text class="bxt" x="249" y="73" text-anchor="middle">42</text><text class="bxt" x="249" y="53" text-anchor="middle">42</text>
    <path class="chain" d="M222 36C230 50 266 50 276 36"></path></svg>`}),mirrorFrame:z.O(()=>{let t="",a="",e="",s="",r="",l=(l,i,o)=>{o%2?(a+=z.n(l,i,5.6),s+=z.n(l,i,9)):(t+=z.n(l,i,5.6),e+=z.n(l,i,9)),r+=z.n(l-1.8,i-1.8,1.5)},i=0;for(let t=0;t<7;t++)l(58+30.7*t,37,i++);for(let t=70;t<=360;t+=36)l(30,t,i),l(270,t,i+1),i++;for(let t=0;t<7;t++)l(58+30.7*t,385,i++);return`<svg class="frame" viewBox="0 0 300 420" aria-hidden="true">
    <path class="leg" d="M40 396V418M260 396V418"></path><rect class="desk" x="6" y="396" width="288" height="12" rx="3"></rect>
    <rect class="band" x="30" y="37" width="240" height="348" rx="12"></rect>
    <rect class="edge" x="21" y="28" width="258" height="366" rx="18"></rect><rect class="edge" x="39" y="46" width="222" height="330" rx="10"></rect>
    <path class="glow ga" d="${e}"></path><path class="glow gb" d="${s}"></path>
    <path class="blb ba" d="${t}"></path><path class="blb bb" d="${a}"></path><path class="shine" d="${r}"></path>
    <path class="crown" d="M126 24L122 4L136 14L150 0L164 14L178 4L174 24Z"></path><path class="gem" d="${z.n(136,18,2.6)+z.n(150,17,3)+z.n(164,18,2.6)}"></path>
    <path class="stk" d="M28 366l7 -10l7 10l-7 10Z"></path></svg>`}),boothTop:z.O(()=>{let t="",a="";for(let a=-4;a<240;a+=12)t+=`M${a+3} 13h6a3 3 0 0 1 0 6h-6a3 3 0 0 1 0 -6Z`;for(let t=20;t<240;t+=40)a+=z.n(t,6,1.8);return`<svg class="btop" viewBox="0 0 240 20" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="lk" d="${t}"></path><path class="dn" d="M0 0H240V12H0Z"></path>
    <path class="st" d="M0 2.6H240M0 9.6H240"></path><path class="rv" d="${a}"></path></svg>`}),tieback:z.O(()=>`<svg class="tie" viewBox="0 0 34 64" aria-hidden="true">
    <path class="strap" d="M0 24C8 28 14 28 20 26"></path><path class="teeth" d="M0 24C8 28 14 28 20 26"></path>
    <path class="slid" d="M17 19H32L29 33H20Z"></path><circle class="ring" cx="24.5" cy="36" r="3.4"></circle>
    <path class="pull" d="M20 39H29V58Q29 61 26 61H23Q20 61 20 58Z"></path><path class="slot" d="M23 45V55"></path></svg>`),css:`
    /* brick wall: mortar rows, staggered joints (two shifted conic tiles), neon spill from the sign and a lime glow low left */
    .room { background: linear-gradient(rgba(0, 0, 0, .5) 0 2px, transparent 2px) 0 0 / 100% 22px,
      conic-gradient(from 270deg at 2px 22px, rgba(0, 0, 0, .5) 0 90deg, transparent 90deg) 0 0 / 48px 44px,
      conic-gradient(from 270deg at 2px 22px, rgba(0, 0, 0, .5) 0 90deg, transparent 90deg) 24px 22px / 48px 44px,
      radial-gradient(ellipse 45% 40% at 88% 12%, rgba(255, 79, 154, .16), transparent 70%),
      radial-gradient(ellipse 40% 45% at 5% 95%, rgba(143, 227, 58, .08), transparent 70%), #3a1e2a; }
    .room::after { background: linear-gradient(#ff4f9a, #ff4f9a) top / 100% 3px no-repeat,
      linear-gradient(90deg, #ffd866 0 34px, transparent 34px 68px) 0 13px / 68px 3px repeat-x,
      radial-gradient(circle, rgba(255, 255, 255, .07) 0 1px, transparent 1.5px) 0 0 / 9px 7px, #1e1820; }

    svg.top .mt { fill: #3a3444; } svg.top .rib { fill: #4c4658; } svg.top .cap { fill: #241f2c; }
    svg.top .tag { font-weight: 900; font-family: 'Arial Black', Impact, sans-serif; letter-spacing: -2px; paint-order: stroke; stroke: #1c1022; stroke-width: 5; stroke-linejoin: round; }
    svg.top .ta { fill: #ff5fa2; } svg.top .tb { fill: #8fe33a; }
    svg.top .crown { fill: #ffc83d; stroke: #1c1022; stroke-width: 2.5; stroke-linejoin: round; }
    svg.top .lip { fill: #241f2c; } svg.top .bolt { fill: #8a8496; }
    svg.top .da { fill: #ff5fa2; } svg.top .db { fill: #8fe33a; }
    svg.top .neon { stroke: #ff9ccb; stroke-width: 2; }

    svg.hang .wire { fill: none; stroke: #1c1022; stroke-width: 2.5; } svg.hang .sock { fill: #2b2733; stroke: #1c1022; stroke-width: 1; }
    svg.hang .bulb { stroke: #1c1022; stroke-width: 1.5; stroke-linejoin: round; } svg.hang .shine { fill: rgba(255, 255, 255, .8); }
    svg.hang .b1 { fill: #ff5fa2; } svg.hang .b2 { fill: #8fe33a; } svg.hang .b3 { fill: #ffc83d; } svg.hang .b4 { fill: #5ad1ff; }
    svg.hang .glow { stroke: none; opacity: .22; }
    svg.hang .ga, svg.frame .ga { animation: twk 1.6s ease-in-out infinite alternate; }
    svg.hang .gb, svg.frame .gb { animation: twk 1.6s ease-in-out -1.6s infinite alternate; }

    svg.wall .ng { fill: none; stroke-width: 15; stroke-linecap: round; stroke-linejoin: round; opacity: .2; }
    svg.wall .nt { fill: none; stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; }
    svg.wall .nc { fill: none; stroke: rgba(255, 255, 255, .75); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    svg.wall .b1 { stroke: #ff5fa2; } svg.wall .b2 { stroke: #ff5fa2; } svg.wall .b3 { stroke: #ffc83d; } svg.wall .b4 { stroke: #5ad1ff; }
    svg.wall .ng { animation: hum 3.2s steps(1, end) infinite; }
    svg.wall .peg { fill: #c9a26a; stroke: #1c1022; stroke-width: 3; } svg.wall .hole { fill: #6b4f2e; }
    svg.wall .hook { fill: none; stroke: #b4b0bc; stroke-width: 2.5; stroke-linecap: round; }
    svg.wall .crn, svg.wall .brm { stroke: #1c1022; stroke-width: 2.5; stroke-linejoin: round; }
    svg.wall .crn.k1 { fill: #ff5fa2; } svg.wall .crn.k2 { fill: #8fe33a; } svg.wall .crn.k3 { fill: #5a3aa8; }
    svg.wall .brm.k1 { fill: #2b2733; } svg.wall .brm.k2 { fill: #5a3aa8; } svg.wall .brm.k3 { fill: #ffc83d; }
    svg.wall .seam { fill: none; stroke: rgba(28, 16, 34, .55); stroke-width: 1.6; } svg.wall .badge { fill: #fff0f6; stroke: #1c1022; stroke-width: 1.6; }
    svg.wall .spk { fill: #2b2733; stroke: #1c1022; stroke-width: 3.5; } svg.wall .spl { fill: none; stroke: #5a3aa8; stroke-width: 2; }
    svg.wall .tw { fill: #8a8496; stroke: #1c1022; stroke-width: 2.5; }
    svg.wall .wr { fill: #1c1022; stroke: #5a3aa8; stroke-width: 3; } svg.wall .wc { fill: #3a3444; stroke: #1c1022; stroke-width: 2; }
    svg.wall .dust { fill: #5a3aa8; stroke: #1c1022; stroke-width: 1.5; }
    svg.wall .cone { transform-box: fill-box; transform-origin: 50% 50%; animation: thump .6s ease-out infinite; }
    svg.wall .cone.c2 { animation-delay: -.3s; }
    svg.wall .hdl { fill: none; stroke: #1c1022; stroke-width: 6; stroke-linecap: round; }
    svg.wall .bbx { fill: #8fe33a; stroke: #1c1022; stroke-width: 3.5; } svg.wall .grill { fill: #2b2733; stroke: #1c1022; stroke-width: 2.5; }
    svg.wall .tape { fill: #fff0f6; stroke: #1c1022; stroke-width: 2; } svg.wall .reel { fill: #2b2733; }
    svg.wall .keys { fill: #ff5fa2; stroke: #1c1022; stroke-width: 1.8; stroke-linejoin: round; }
    svg.wall .ant { stroke: #b4b0bc; stroke-width: 2.5; stroke-linecap: round; }
    svg.wall .stk { fill: #ffc83d; font: 900 18px/1 'Arial Black', Impact, sans-serif; paint-order: stroke; stroke: #1c1022; stroke-width: 3; }
    :host([paused]) svg.wall .ng, :host([paused]) svg.wall .cone, :host([paused]) svg.hang .glow, :host([paused]) svg.frame .glow { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg.wall .ng, svg.wall .cone, svg.hang .glow, svg.frame .glow { animation: none; } }
    @keyframes twk { from { opacity: .1; } to { opacity: .34; } }
    @keyframes hum { 0%, 46%, 50%, 100% { opacity: .2; } 47%, 49% { opacity: .06; } }
    @keyframes thump { 0% { transform: scale(1.07); } 40%, 100% { transform: scale(1); } }

    .shelf .sh { fill: #2b2733; } .shelf .hz { fill: #ffc83d; } .shelf .shl { fill: none; stroke: #1c1022; stroke-width: 2; }
    .shelf .sneak { stroke: #1c1022; stroke-width: 2.5; stroke-linejoin: round; } .shelf .k1 { fill: #ff5fa2; } .shelf .k2 { fill: #8fe33a; } .shelf .k4 { fill: #5ad1ff; }
    .shelf .sole { fill: #fff0f6; stroke: #1c1022; stroke-width: 2; stroke-linejoin: round; }
    .shelf .lace { fill: none; stroke: #fff0f6; stroke-width: 2.4; stroke-linecap: round; }
    .shelf .strp { fill: none; stroke: #1c1022; stroke-width: 4; stroke-linecap: round; } .shelf .toe { fill: none; stroke: rgba(28, 16, 34, .45); stroke-width: 2; }
    .shelf .can { stroke: #1c1022; stroke-width: 2.5; } .shelf .cnt { fill: #b4b0bc; stroke: #1c1022; stroke-width: 2; } .shelf .noz { fill: #2b2733; }
    .shelf .lbl { fill: #fff0f6; stroke: #1c1022; stroke-width: 1.5; }
    .shelf .box, .shelf .lid { stroke: #1c1022; stroke-width: 2.5; stroke-linejoin: round; }
    .shelf .box.b1 { fill: #ffc83d; } .shelf .lid.b1 { fill: #ffd866; } .shelf .box.b2 { fill: #5a3aa8; } .shelf .lid.b2 { fill: #7a58c8; }
    .shelf .bxt { fill: #1c1022; font: 900 12px/1 'Arial Black', Impact, sans-serif; } .shelf .bxt + .bxt { fill: #ffc83d; }
    .shelf .chain { fill: none; stroke: #ffc83d; stroke-width: 3.5; stroke-dasharray: 4 2; }

    .glass { border-radius: 10px; }
    .frame .band { fill: none; stroke: #2b2733; stroke-width: 18; } .frame .edge { fill: none; stroke: #1c1022; stroke-width: 3; }
    .frame .glow { fill: #ffd866; opacity: .22; }
    .frame .blb { stroke: #1c1022; stroke-width: 1.5; } .frame .ba { fill: #ffe9a8; } .frame .bb { fill: #ffd866; } .frame .shine { fill: #fff; }
    .frame .desk { fill: #5a3aa8; stroke: #1c1022; stroke-width: 3; } .frame .leg { stroke: #1c1022; stroke-width: 6; stroke-linecap: round; }
    .frame .crown { fill: #ffc83d; stroke: #1c1022; stroke-width: 3; stroke-linejoin: round; } .frame .gem { fill: #ff5fa2; stroke: #1c1022; stroke-width: 1.2; }
    .frame .stk { fill: #8fe33a; stroke: #1c1022; stroke-width: 2; stroke-linejoin: round; }

    /* curtains: denim in the booth colour - twill, yellow stitching, a chain hem; the open booth is zipped aside */
    .booth { border-radius: 3px 3px 0 0;
      background: linear-gradient(#ffc83d 50%, transparent 0) 7px 0 / 2px 7px repeat-y, linear-gradient(#ffc83d 50%, transparent 0) calc(100% - 7px) 0 / 2px 7px repeat-y,
        repeating-linear-gradient(135deg, rgba(255, 255, 255, .1) 0 2px, transparent 2px 5px),
        radial-gradient(ellipse 60% 50% at 50% 55%, rgba(255, 255, 255, .14), transparent 70%), color-mix(in srgb, var(--c) 72%, #1d2a52); }
    .booth[aria-selected="true"] { background: linear-gradient(#d8d4e0 50%, transparent 0) 17px 0 / 3px 6px repeat-y,
        linear-gradient(#d8d4e0 50%, transparent 0) calc(100% - 17px) 0 / 3px 6px repeat-y,
        repeating-linear-gradient(135deg, rgba(255, 255, 255, .1) 0 2px, transparent 2px 5px) left / 18px 100% no-repeat,
        repeating-linear-gradient(135deg, rgba(255, 255, 255, .1) 0 2px, transparent 2px 5px) right / 18px 100% no-repeat,
        linear-gradient(color-mix(in srgb, var(--c) 72%, #1d2a52), color-mix(in srgb, var(--c) 72%, #1d2a52)) left / 18px 100% no-repeat,
        linear-gradient(color-mix(in srgb, var(--c) 72%, #1d2a52), color-mix(in srgb, var(--c) 72%, #1d2a52)) right / 18px 100% no-repeat, var(--gw-tn-stage); }
    svg.btop .dn { fill: color-mix(in srgb, var(--c) 50%, #141c3a); } svg.btop .st { stroke: #ffc83d; stroke-width: 1.3; stroke-dasharray: 4 3; }
    svg.btop .rv { fill: #ffd866; stroke: #1c1022; stroke-width: .8; } svg.btop .lk { fill: none; stroke: #d8d4e0; stroke-width: 2; }
    .stage::before, .stage::after { background: linear-gradient(#d8d4e0 50%, transparent 0) right 2px top 0 / 3px 6px repeat-y,
      linear-gradient(#ffc83d 50%, transparent 0) 5px 0 / 2px 7px repeat-y,
      repeating-linear-gradient(135deg, rgba(255, 255, 255, .1) 0 2px, transparent 2px 5px), color-mix(in srgb, var(--c) 72%, #1d2a52); }
    .stage::after { background: linear-gradient(#d8d4e0 50%, transparent 0) left 2px top 0 / 3px 6px repeat-y,
      linear-gradient(#ffc83d 50%, transparent 0) right 5px top 0 / 2px 7px repeat-y,
      repeating-linear-gradient(135deg, rgba(255, 255, 255, .1) 0 2px, transparent 2px 5px), color-mix(in srgb, var(--c) 72%, #1d2a52); }
    .stage::before { clip-path: polygon(0 0, 100% 0, 100% 30%, 52% 47%, 52% 53%, 100% 70%, 100% 100%, 0 100%); }
    .stage::after { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 70%, 48% 53%, 48% 47%, 0 30%); }
    svg.tie .strap { fill: none; stroke: color-mix(in srgb, var(--c) 50%, #141c3a); stroke-width: 7; stroke-linecap: round; }
    svg.tie .teeth { fill: none; stroke: #d8d4e0; stroke-width: 3; stroke-dasharray: 1.5 1.5; }
    svg.tie .slid, svg.tie .pull { fill: #d8d4e0; stroke: #1c1022; stroke-width: 1.8; stroke-linejoin: round; }
    svg.tie .ring { fill: none; stroke: #1c1022; stroke-width: 2; } svg.tie .slot { stroke: #1c1022; stroke-width: 2.5; stroke-linecap: round; }
  `},tl=t=>t.toFixed(1);function ti(t,a,e,s){let r=s-a;return`M${tl(t)} ${tl(a)}C${tl(t+.12*e)} ${tl(a+.55*r)} ${tl(t+.5*e)} ${tl(a+.5*r)} ${tl(t+.64*e)} ${tl(s)}C${tl(t+.7*e)} ${tl(a+.6*r)} ${tl(t+.98*e)} ${tl(a+.4*r)} ${tl(t+e)} ${tl(a)}Z`}function to(t,a,e){let s=(s,r)=>`${tl(t+s*e)} ${tl(a+r*e)}`;return{bone:`M${s(-7,9)}C${s(-8,-1)} ${s(8,-1)} ${s(7,9)}L${s(5,12)}L${s(5,16)}L${s(-5,16)}L${s(-5,12)}Z`,horn:`M${s(-5,3)}Q${s(-11,1)} ${s(-10,-6)}Q${s(-7,-1)} ${s(-2,1)}ZM${s(5,3)}Q${s(11,1)} ${s(10,-6)}Q${s(7,-1)} ${s(2,1)}Z`,hole:z.n(t-3*e,a+7.5*e,2.3*e)+z.n(t+3*e,a+7.5*e,2.3*e)+`M${s(0,10.5)}L${s(-1.3,12.5)}L${s(1.3,12.5)}Z`+`M${s(-2.5,13)}L${s(-2.5,16)}M${s(0,13)}L${s(0,16)}M${s(2.5,13)}L${s(2.5,16)}`}}let tn=z.p(t=>{let a=t-32,e=Math.ceil(2600/46)+1,s="",r="",l="",i="",o="",n="";for(let t=0;t<2600;t+=260)s+=`M${t+130} 0H${t+260}V${a}H${t+130}Z`;for(let s=0;s<e;s++){let e=46*s-10,o=s%2?t-3:t-13;s%2?r+=ti(e,a,46,o):l+=ti(e,a,46,o),s%2&&(i+=ti(e+10.12,a,26.68,a+(o-a)*.62))}let p=t/96,h=.52*a;for(let t=65;t<2600;t+=130)o+=ti(t-7*p,h+11*p,14*p,h-13*p),n+=`M${tl(t-9*p)} ${tl(h+9*p)}Q${tl(t-20*p)} ${tl(h+4*p)} ${tl(t-17*p)} ${tl(h-9*p)}Q${tl(t-14*p)} ${tl(h)} ${tl(t-6*p)} ${tl(h+3*p)}ZM${tl(t+9*p)} ${tl(h+9*p)}Q${tl(t+20*p)} ${tl(h+4*p)} ${tl(t+17*p)} ${tl(h-9*p)}Q${tl(t+14*p)} ${tl(h)} ${tl(t+6*p)} ${tl(h+3*p)}Z`;return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="cv" x="0" y="0" width="2600" height="${a}"></rect><path class="dk" d="${s}"></path><rect class="ridge" x="0" y="0" width="2600" height="9"></rect>
    <path class="fb" d="${l}"></path><path class="fa" d="${r}"></path><path class="fi" d="${i}"></path>
    <path class="band" d="M0 ${a-4}H2600"></path>
    <path class="horn" d="${n}"></path><path class="emb" d="${o}"></path></svg>`}),tp=z.O(()=>{let t=[0,250,500,750,1e3],a="",e="",s="",r="",l="",i="",o="",n="";for(let e=0;e<4;e++){let p=[t[e],7],h=[t[e+1],7],d=[(p[0]+h[0])/2,40];for(let t of(a+=`M${p[0]} ${p[1]}Q${d[0]} ${d[1]} ${h[0]} ${h[1]}`,[.2,.8])){let a=z.b(p,d,h,t),e=to(a.x,a.y+2,1.35);s+=e.bone,r+=e.horn,l+=e.hole}let c=d[0];i+=`M${c-12} 23H${c+12}L${c+3} 48L${c+7} 54L${c} 60L${c-7} 54L${c-3} 48Z`,o+=`M${c-12} 23Q${c-18} 18 ${c-15} 10Q${c-12} 17 ${c-6} 23ZM${c+12} 23Q${c+18} 18 ${c+15} 10Q${c+12} 17 ${c+6} 23Z`,n+=ti(c-5,39,10,27)}for(let a of t)e+=z.n(a,7,6);return`<svg class="hang" viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true">
    <path class="ch1" d="${a}"></path><path class="ch2" d="${a}"></path>
    <path class="ph" d="${o}"></path><path class="pen" d="${i}"></path><path class="mark" d="${n}"></path>
    <path class="horn" d="${r}"></path><path class="bone" d="${s}"></path><path class="hole" d="${l}"></path>
    <path class="ring" d="${e}"></path></svg>`});function th(t,a,e,s){let r=e-t,l=s-a,i=Math.hypot(r,l),o=r/i,n=l/i,p=-n,h=(e,s)=>`${tl(t+o*e+p*s)} ${tl(a+n*e+o*s)}`,d=i-62,c=i-50,g=`M${h(d,-4)}L${h(c,-5)}L${h(c,5)}L${h(d,4)}ZM${h(c,-19)}Q${h(c-6,0)} ${h(c,19)}L${h(c+6,19)}Q${h(c,0)} ${h(c+6,-19)}Z`;for(let t of[-16,0,16])g+=`M${h(c+2,t-2.6)}L${h(i-9,t-2.6)}L${h(i,t)}L${h(i-9,t+2.6)}L${h(c+2,t+2.6)}Z`;return{wood:`M${h(0,0)}L${h(d,0)}`,iron:g}}let td=z.O(()=>{let t=th(410,262,572,8),a=th(574,262,412,8),e=to(492,86,3.4),s="";for(let[t,a,e]of[[418,324,9],[436,320,10],[456,325,9],[476,321,10],[496,325,9],[514,322,8]])s+=`M${t-e} ${a+3}L${t-.6*e} ${a-.7*e}L${t+.3*e} ${a-e}L${t+e} ${a-.2*e}L${t+.8*e} ${a+.7*e}L${t-.2*e} ${a+.8*e}Z`;return`<svg class="wall" viewBox="0 0 600 420" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
    <path class="wood" d="${t.wood+a.wood}"></path><path class="iron" d="${t.iron+a.iron}"></path>
    <circle class="plq" cx="492" cy="124" r="46"></circle><circle class="plqe" cx="492" cy="124" r="38"></circle>
    <path class="horn" d="${e.horn}"></path><path class="bone" d="${e.bone}"></path><path class="hole" d="${e.hole}"></path>
    <g transform="translate(0 -56)"><circle class="heat" cx="466" cy="300" r="62"></circle>
    <path class="leg" d="M424 296L414 318M508 296L518 318M466 302V320"></path>
    <path class="coal" d="${s}"></path><path class="ember" d="M424 322l4 -3M440 318l5 2M460 324l4 -3M480 319l4 3M500 323l4 -2"></path>
    <path class="pot" d="M410 252H522C526 276 514 302 466 304C418 302 406 276 410 252Z"></path>
    <path class="hl" d="M422 262C422 280 432 292 450 296"></path>
    <path class="ear" d="M408 262C396 262 396 276 408 276M524 262C536 262 536 276 524 276"></path>
    <ellipse class="brew" cx="466" cy="252" rx="54" ry="8"></ellipse><path class="rim" d="M406 249H526V256H406Z"></path>
    <g class="bub b1"><circle cx="446" cy="246" r="6"></circle></g><g class="bub b2"><circle cx="476" cy="244" r="8"></circle></g>
    <g class="bub b3"><circle cx="500" cy="247" r="5"></circle></g></g></svg>`}),tc=z.O(()=>`<svg class="shelf" viewBox="0 0 300 92" aria-hidden="true">
    <path class="br" d="M40 88L48 92M260 88L252 92"></path>
    <path class="bn" d="M12 78H288V89H12Z${z.n(10,79,6)}${z.n(10,88,6)}${z.n(290,79,6)}${z.n(290,88,6)}"></path>
    <path class="bnl" d="M20 83.5H280"></path>
    <path class="hn" d="M18 52C6 46 4 30 10 20C12 34 18 40 28 44ZM72 52C84 46 86 30 80 20C78 34 72 40 62 44Z"></path>
    <path class="helm" d="M14 77C12 52 28 40 45 40C62 40 78 52 76 77H64V66H26V77Z"></path><path class="slit" d="M30 56H60"></path>
    <path class="rv" d="${z.n(22,70,2.2)+z.n(68,70,2.2)+z.n(45,46,2.4)}"></path>
    <path class="wax" d="M96 77V52H106V77ZM98 52C98 56 101 58 101 62"></path><path class="wick" d="M101 52V47"></path>
    <path class="fl" d="M101 31C107 38 108 44 104 48H98C94 44 95 38 101 31Z"></path>
    <path class="fl2" d="M101 38C104 42 104 45 102.5 47.5H99.5C98 45 98 42 101 38Z"></path>
    <path class="fla c1" d="M122 77C112 77 110 62 120 58V48H128V58C138 62 136 77 126 77Z"></path><path class="liq c1" d="M115 66H133C134 72 131 76 124 76C117 76 114 72 115 66Z"></path>
    <path class="cork" d="M119 42H129V49H119Z"></path>
    <path class="fla c3" d="M146 77V56L152 50V42H160V50L166 56V77Z"></path><path class="liq c3" d="M148 64H164V75H148Z"></path><path class="cork" d="M151 36H161V43H151Z"></path>
    <path class="fla c7" d="M184 77C172 77 172 60 182 58C178 52 182 46 186 46C190 46 194 52 190 58C200 60 200 77 188 77Z"></path>
    <path class="liq c7" d="M176 68H196C196 74 192 76 186 76C180 76 176 74 176 68Z"></path><path class="cork" d="M182 40H190V47H182Z"></path>
    <path class="wax" d="M206 77V60H214V77Z"></path><path class="wick" d="M210 60V56"></path>
    <path class="fl" d="M210 42C215 48 216 52 213 56H207C204 52 205 48 210 42Z"></path>
    <path class="fl2" d="M210 48C212 51 212 53 211 55.5H209C208 53 208 51 210 48Z"></path>
    <path class="hn2" d="M236 56C226 52 222 42 226 34C230 44 236 46 244 48ZM284 56C294 52 298 42 294 34C290 44 284 46 276 48Z"></path>
    <path class="helm2" d="M232 77C232 56 244 46 260 46C276 46 288 56 288 77Z"></path><path class="band2" d="M232 68H288"></path>
    <path class="spk" d="M253 48L260 32L267 48Z"></path><path class="rv" d="${z.n(244,72,2)+z.n(260,72,2)+z.n(276,72,2)}"></path>
  </svg>`),tg=function(){let t=[];for(let a=0;a<=8;a++){let e=a/8*(Math.PI/3);t.push([1-Math.cos(e),.36-.36*Math.sin(e)/Math.sin(Math.PI/3)])}return t}(),tf=[...tg,...tg.slice(0,-1).reverse().map(([t,a])=>[1-t,a]),[1,.985],[.985,1],[.015,1],[0,.985]].map(([t,a])=>`${(100*t).toFixed(2)}% ${(100*a).toFixed(2)}%`).join(",");function tk(){let t=([t,a])=>`${tl(39+222*t)} ${tl(46+330*a)}`,a=tg.map(t),e=tg.slice(0,-1).reverse().map(([a,e])=>t([1-a,e]));return`M39 376L${a.join("L")}L${e.join("L")}L261 376Z`}function tw(t,a,e){let s=a=>tl(t+e*a);return{wing:`M${s(0)} ${a}L${s(52)} ${a-40}Q${s(48)} ${a-10} ${s(56)} ${a+8}Q${s(42)} ${a+2} ${s(36)} ${a+20}Q${s(26)} ${a+10} ${s(16)} ${a+32}Q${s(10)} ${a+14} ${s(0)} ${a+20}Z`,bone:`M${s(0)} ${a}L${s(52)} ${a-40}M${s(6)} ${a+3}L${s(56)} ${a+8}M${s(6)} ${a+6}L${s(36)} ${a+20}M${s(4)} ${a+9}L${s(16)} ${a+32}`}}let tb=z.O(()=>{let t=tw(32,206,-1),a=tw(268,206,1),e="";for(let t of[230,290,340])e+=`M28 ${t-6}L19 ${t}L28 ${t+6}ZM272 ${t-6}L281 ${t}L272 ${t+6}Z`;return`<svg class="frame" viewBox="0 0 300 420" aria-hidden="true">
    <path class="wg" d="${t.wing+a.wing}"></path><path class="wb" d="${t.bone+a.bone}"></path>
    <path class="base" d="M30 386H270L286 412H14Z"></path><path class="bline" d="M22 400H278"></path>
    <path class="rv" d="${z.n(60,400,3)+z.n(150,400,3)+z.n(240,400,3)}"></path>
    <path class="spk" d="${e}"></path>
    <path class="edge" d="${tk()}"></path><path class="ring" d="${tk()}"></path>
    <path class="ring2" d="${tk()}"></path>
    <path class="horn" d="M118 50C96 40 72 44 62 64C54 80 66 98 82 92C94 88 92 72 82 74C88 64 104 64 114 70ZM182 50C204 40 228 44 238 64C246 80 234 98 218 92C206 88 208 72 218 74C212 64 196 64 186 70Z"></path>
    <path class="hl" d="M110 52C94 46 76 52 68 66M190 52C206 46 224 52 232 66"></path>
    <path class="gem" d="${ti(140,40,20,12)}"></path><path class="gem2" d="${ti(144.5,40,11,24)}"></path></svg>`}),tx=z.O(()=>{let t="",a="";for(let e=0,s=-6;s<240;e++,s+=16)t+=ti(s,5,16,e%2?18:12),e%2&&(a+=ti(s+4,5,8,13));return`<svg class="btop" viewBox="0 0 240 20" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="vb" x="0" y="0" width="240" height="6"></rect><path class="vt" d="${t}"></path><path class="vi" d="${a}"></path>
    <path class="vg" d="M0 1.5H240"></path></svg>`}),tv=z.O(()=>{let t="";for(let[a,e]of[[3,27],[10,29],[17,30],[23,30]])t+=`M${a-3.5} ${e}a3.5 2.2 0 1 0 7 0a3.5 2.2 0 1 0 -7 0Z`;let a=to(26,39,.95);return`<svg class="tie" viewBox="0 0 34 64" aria-hidden="true">
    <path class="lk" d="${t}"></path><circle class="rg" cx="27" cy="30" r="4.5"></circle><path class="lk2" d="M27 34.5V38"></path>
    <path class="horn" d="${a.horn}"></path><path class="bone" d="${a.bone}"></path><path class="hole" d="${a.hole}"></path></svg>`}),tu="#2a0d14",t$={id:"cherts",top:tn,hang:tp,wall:td,shelf:tc,mirrorFrame:tb,boothTop:tx,tieback:tv,css:`
    .room { background: radial-gradient(ellipse 70% 40% at 50% 100%, rgba(255, 106, 26, .16), transparent 70%),
      repeating-linear-gradient(90deg, rgba(0, 0, 0, .38) 0 5px, transparent 5px 26px, rgba(255, 120, 60, .05) 26px 34px, transparent 34px 60px),
      linear-gradient(rgba(0, 0, 0, .35), transparent 30%), #2a0c0c; }
    .room::after { background: linear-gradient(#ff7a1a, #ff7a1a) top / 100% 2px no-repeat,
      repeating-linear-gradient(100deg, transparent 0 58px, rgba(255, 122, 26, .55) 58px 60px, transparent 60px 118px),
      repeating-linear-gradient(90deg, rgba(0, 0, 0, .5) 0 3px, transparent 3px 74px), linear-gradient(#2a120c, #160806); }

    svg.top .cv { fill: var(--gw-tn-a); } svg.top .dk { fill: #1a0e0a; } svg.top .ridge { fill: #120706; }
    svg.top .fa { fill: #a81c1c; } svg.top .fb { fill: #1a0e0a; } svg.top .fa, svg.top .fb { stroke: ${tu}; stroke-width: 2.5; stroke-linejoin: round; }
    svg.top .fi { fill: #ff7a1a; } svg.top .band { stroke: var(--gw-tn-trim); stroke-width: 4; }
    svg.top .horn { fill: #1a0e0a; stroke: var(--gw-tn-trim); stroke-width: 1.5; stroke-linejoin: round; } svg.top .emb { fill: var(--gw-tn-trim); stroke: #1a0e0a; stroke-width: 1.5; }

    svg.hang .ch1 { fill: none; stroke: #2a120c; stroke-width: 5; stroke-dasharray: 9 3; }
    svg.hang .ch2 { fill: none; stroke: #b0602a; stroke-width: 1.6; stroke-dasharray: 9 3; }
    svg.hang .ring { fill: none; stroke: #b0602a; stroke-width: 3; }
    svg.hang .pen { fill: #a81c1c; stroke: ${tu}; stroke-width: 1.5; stroke-linejoin: round; } svg.hang .mark { fill: var(--gw-tn-trim); }
    svg.hang .ph, svg.hang .horn { fill: #1a0e0a; stroke: #b0602a; stroke-width: 1; stroke-linejoin: round; }
    svg.hang .bone { fill: #ecd2a8; stroke: ${tu}; stroke-width: 1.3; stroke-linejoin: round; }
    svg.hang .hole { fill: ${tu}; stroke: ${tu}; stroke-width: .8; }

    svg.wall .wood { fill: none; stroke: #7a3c1c; stroke-width: 8; stroke-linecap: round; }
    svg.wall .iron { fill: #2a120c; stroke: #c8622a; stroke-width: 1.6; stroke-linejoin: round; }
    svg.wall .plq { fill: #1a0e0a; stroke: ${tu}; stroke-width: 3; } svg.wall .plqe { fill: none; stroke: var(--gw-tn-trim); stroke-width: 3; stroke-dasharray: 6 5; }
    svg.wall .horn { fill: #7a1410; stroke: ${tu}; stroke-width: 2.5; stroke-linejoin: round; }
    svg.wall .bone { fill: #ecd2a8; stroke: ${tu}; stroke-width: 2.5; stroke-linejoin: round; }
    svg.wall .hole { fill: ${tu}; stroke: ${tu}; stroke-width: 2; }
    svg.wall .heat { fill: rgba(255, 106, 26, .12); }
    svg.wall .leg { fill: none; stroke: #1a0e0a; stroke-width: 6; stroke-linecap: round; }
    svg.wall .coal { fill: #d8481a; stroke: #3a120a; stroke-width: 2.5; stroke-linejoin: round; } svg.wall .ember { stroke: #ffd36a; stroke-width: 2; stroke-linecap: round; }
    svg.wall .pot { fill: #1a0e0a; stroke: ${tu}; stroke-width: 3; } svg.wall .hl { fill: none; stroke: rgba(255, 150, 80, .35); stroke-width: 4; stroke-linecap: round; }
    svg.wall .ear { fill: none; stroke: #2a120c; stroke-width: 5; }
    svg.wall .brew { fill: #e0601a; } svg.wall .rim { fill: #2a120c; stroke: ${tu}; stroke-width: 2; }
    svg.wall .bub { fill: #ffb040; stroke: ${tu}; stroke-width: 1.5; transform-box: fill-box; transform-origin: 50% 100%; animation: bub 2.2s ease-in infinite; }
    svg.wall .b2 { animation-delay: -.8s; animation-duration: 2.6s; } svg.wall .b3 { animation-delay: -1.5s; animation-duration: 1.9s; }
    svg.wall .coal, svg.wall .ember { animation: glow 1.8s ease-in-out infinite alternate; } svg.wall .ember { animation-duration: 1.1s; }
    :host([paused]) svg.wall .bub, :host([paused]) svg.wall .coal, :host([paused]) svg.wall .ember { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg.wall .bub, svg.wall .coal, svg.wall .ember { animation: none; } }
    @keyframes bub { 0% { transform: translateY(6px) scale(.4); opacity: 0; } 25% { opacity: 1; } 80% { transform: translateY(-22px) scale(1); opacity: .9; } 100% { transform: translateY(-28px) scale(1.2); opacity: 0; } }
    @keyframes glow { from { opacity: .75; } to { opacity: 1; } }

    .shelf .bn { fill: #ecd2a8; stroke: ${tu}; stroke-width: 2; } .shelf .bnl { stroke: rgba(122, 60, 30, .45); stroke-width: 2; }
    .shelf .br { stroke: #c9a27a; stroke-width: 4; stroke-linecap: round; }
    .shelf .helm { fill: #7a1410; } .shelf .helm2 { fill: #4a2414; } .shelf .helm, .shelf .helm2 { stroke: ${tu}; stroke-width: 2.5; stroke-linejoin: round; }
    .shelf .slit { stroke: #ff7a1a; stroke-width: 3; stroke-linecap: round; } .shelf .band2 { stroke: var(--gw-tn-trim); stroke-width: 3; }
    .shelf .hn, .shelf .hn2 { fill: #ecd2a8; stroke: ${tu}; stroke-width: 2; stroke-linejoin: round; } .shelf .hn2 { fill: #c0281a; }
    .shelf .spk { fill: var(--gw-tn-trim); stroke: ${tu}; stroke-width: 2; stroke-linejoin: round; }
    .shelf .rv { fill: var(--gw-tn-trim); stroke: ${tu}; stroke-width: 1; }
    .shelf .wax { fill: #f6e6cc; stroke: ${tu}; stroke-width: 2; } .shelf .wick { stroke: ${tu}; stroke-width: 1.5; }
    .shelf .fl { fill: #ff7a1a; } .shelf .fl2 { fill: #ffd36a; }
    .shelf .fl, .shelf .fl2 { transform-box: fill-box; transform-origin: 50% 100%; animation: flick 1.2s ease-in-out infinite alternate; } .shelf .fl2 { animation-duration: .8s; }
    :host([paused]) .shelf .fl, :host([paused]) .shelf .fl2 { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { .shelf .fl, .shelf .fl2 { animation: none; } }
    @keyframes flick { from { transform: scale(1, 1); } to { transform: scale(.88, 1.12); } }
    .shelf .fla { fill: rgba(255, 220, 180, .25); stroke: ${tu}; stroke-width: 2.2; stroke-linejoin: round; }
    .shelf .liq { fill: var(--c); } .shelf .cork { fill: #8a4a26; stroke: ${tu}; stroke-width: 1.5; }

    .glass { border-radius: 0; clip-path: polygon(${tf});
      background: radial-gradient(ellipse 80% 70% at 50% 40%, #ffe6c4, #d88a56 75%, #8a3a1e); }
    .frame .ring { fill: none; stroke: #1a0e0a; stroke-width: 19; stroke-linejoin: miter; } .frame .ring2 { fill: none; stroke: #c0281a; stroke-width: 3; stroke-dasharray: 2 9; }
    .frame .edge { fill: none; stroke: var(--gw-tn-trim); stroke-width: 25; stroke-linejoin: miter; }
    svg.frame { overflow: visible; }
    .frame .spk { fill: var(--gw-tn-trim); stroke: ${tu}; stroke-width: 2; stroke-linejoin: round; }
    .frame .wg { fill: #5a0e0e; stroke: ${tu}; stroke-width: 2.5; stroke-linejoin: round; } .frame .wb { fill: none; stroke: #1a0e0a; stroke-width: 2.2; stroke-linecap: round; }
    .frame .base { fill: #1a0e0a; stroke: var(--gw-tn-trim); stroke-width: 3; stroke-linejoin: round; } .frame .bline { stroke: #c0281a; stroke-width: 2; }
    .frame .rv { fill: var(--gw-tn-trim); }
    .frame .horn { fill: #ecd2a8; stroke: ${tu}; stroke-width: 3; stroke-linejoin: round; } .frame .hl { fill: none; stroke: #b07c46; stroke-width: 2; stroke-dasharray: 3 6; }
    .frame .gem { fill: #ff7a1a; stroke: ${tu}; stroke-width: 2.5; stroke-linejoin: round; } .frame .gem2 { fill: #ffd36a; }

    /* curtains: heavy velvet with deep folds and a flame hem; open - gathered aside on chains */
    .booth { border-radius: 2px 2px 0 0;
      background: linear-gradient(transparent calc(100% - 6px), #ff7a1a calc(100% - 6px) calc(100% - 4px), #1a0e0a calc(100% - 4px)),
        repeating-linear-gradient(90deg, rgba(0, 0, 0, .42) 0 3px, rgba(255, 200, 160, .1) 6px 9px, transparent 12px 16px, rgba(0, 0, 0, .2) 19px 22px),
        linear-gradient(rgba(0, 0, 0, .3), transparent 40%), color-mix(in srgb, var(--c) 82%, #200606); }
    .booth[aria-selected="true"] { background: linear-gradient(#ff7a1a, #ff7a1a) 18px 0 / 2px 100% no-repeat,
        linear-gradient(#ff7a1a, #ff7a1a) calc(100% - 18px) 0 / 2px 100% no-repeat,
        repeating-linear-gradient(90deg, rgba(0, 0, 0, .4) 0 3px, rgba(255, 200, 160, .1) 3px 6px) left / 18px 100% no-repeat,
        repeating-linear-gradient(90deg, rgba(0, 0, 0, .4) 0 3px, rgba(255, 200, 160, .1) 3px 6px) right / 18px 100% no-repeat,
        linear-gradient(color-mix(in srgb, var(--c) 82%, #200606), color-mix(in srgb, var(--c) 82%, #200606)) left / 18px 100% no-repeat,
        linear-gradient(color-mix(in srgb, var(--c) 82%, #200606), color-mix(in srgb, var(--c) 82%, #200606)) right / 18px 100% no-repeat, var(--gw-tn-stage); }
    svg.btop .vb { fill: #1a0e0a; } svg.btop .vt { fill: color-mix(in srgb, var(--c) 55%, #1a0606); stroke: ${tu}; stroke-width: 1.2; stroke-linejoin: round; }
    svg.btop .vi { fill: #ff7a1a; } svg.btop .vg { stroke: var(--gw-tn-trim); stroke-width: 3; }
    .stage::before, .stage::after { background: linear-gradient(#ff7a1a, #ff7a1a) right / 2px 100% no-repeat,
      repeating-linear-gradient(90deg, rgba(0, 0, 0, .42) 0 4px, rgba(255, 200, 160, .1) 4px 7px, transparent 7px 10px), color-mix(in srgb, var(--c) 82%, #200606); }
    .stage::after { background: linear-gradient(#ff7a1a, #ff7a1a) left / 2px 100% no-repeat,
      repeating-linear-gradient(90deg, rgba(0, 0, 0, .42) 0 4px, rgba(255, 200, 160, .1) 4px 7px, transparent 7px 10px), color-mix(in srgb, var(--c) 82%, #200606); }
    .stage::before { clip-path: polygon(0 0, 100% 0, 50% 47%, 50% 53%, 100% 100%, 0 100%); }
    .stage::after { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 50% 53%, 50% 47%); }
    svg.tie .lk { fill: none; stroke: #b0602a; stroke-width: 2; } svg.tie .rg { fill: none; stroke: #1a0e0a; stroke-width: 3; } svg.tie .lk2 { stroke: #b0602a; stroke-width: 1.5; }
    svg.tie .horn { fill: #1a0e0a; stroke: #b0602a; stroke-width: 1; stroke-linejoin: round; }
    svg.tie .bone { fill: #ecd2a8; stroke: ${tu}; stroke-width: 1.3; stroke-linejoin: round; } svg.tie .hole { fill: ${tu}; }
  `},tm={k:"ink",w:"bone",b:"bone2",s:"rock",S:"rock2",L:"rock3",h:"hide",H:"hide2",l:"hide3",n:"sinew",m:"wood",M:"wood2",c:"clay",C:"clay2",o:"ochre",r:"blood",p:"pale",f:"fl",y:"fl2",e:"fl3",g:"vine",G:"vine2",d:"dye"},tM=["vine2","vine","slab","slab2","slab3","rock","rock2","rock3","hide","hide2","hide3","dye","wood","wood2","clay","clay2","bone","bone2","sinew","ochre","blood","pale","fl3","fl","fl2","ink"];function ty(t){let a=43758.5453*Math.sin(127.1*t+311.7);return a-Math.floor(a)}class tL{m=new Map;set(t,a,e){return this.m.set(`${t},${a}`,e),this}has(t,a){return this.m.has(`${t},${a}`)}rect(t,a,e,s,r){for(let l=a;l<a+s;l++)for(let a=t;a<t+e;a++)this.set(a,l,r);return this}sprite(t,a,e,s=!1){let r=Math.max(...t.map(t=>t.length));return t.forEach((t,l)=>{for(let i=0;i<t.length;i++){let o=tm[t[i]];o&&this.set(s?a+r-1-i:a+i,e+l,o)}}),this}outline(){let t=[];for(let a of this.m.keys()){let[e,s]=a.split(",").map(Number);this.has(e-1,s)&&this.has(e+1,s)&&this.has(e,s-1)&&this.has(e,s+1)||t.push(a)}for(let a of t)this.m.set(a,"ink");return this}put(t){for(let[a,e]of t.m)this.m.set(a,e);return this}paths(t,a,e){let s=new Map;for(let[t,a]of this.m){let[e,r]=t.split(",").map(Number),l=s.get(a);l||(l=new Map,s.set(a,l));let i=l.get(r);i||(i=[],l.set(r,i)),i.push(e)}let r=[];for(let l of[...tM,...[...s.keys()].filter(t=>!tM.includes(t))]){let i=s.get(l);if(!i)continue;let o="";for(let[s,r]of i){r.sort((t,a)=>t-a);for(let l=0;l<r.length;){let i=l;for(;i+1<r.length&&r[i+1]===r[i]+1;)i++;o+=`M${t+r[l]*e} ${a+s*e}h${(i-l+1)*e}v${e}h${-(i-l+1)*e}z`,l=i+1}}r.push(`<path class="${l}" d="${o}"></path>`)}return r.join("")}}function tV(t,a,e,s,r,l){let i=new tL;for(let o=e;o<=s;o++)for(let e=t;e<=a;e++)r(e,o)&&i.set(e,o,l(e,o));return i.outline()}function tH(t,a,e,s,r){let l=new tL;for(let i=0;i<=80;i++){let o=i/80,n=z.b(t,a,e,o),p=s+(r-s)*o,h=Math.ceil(p);for(let t=-h;t<=h;t++)for(let a=-h;a<=h;a++)Math.hypot(a,t)<=p&&l.set(Math.round(n.x+a),Math.round(n.y+t),o<.12?"bone2":"bone")}return l.outline()}let tZ=["kwk","kbk",".k."],tC=["kk......kk","kwkkkkkkwk","kwwwwwwwbk","kbkkkkkkbk","kk......kk"],tQ=["kk.kk","kwkwk","kwwwk",".kwk.",".kwk.",".kwk.","kwwbk","kwkbk","kk.kk"],t_=["..kkkkkk..",".kwwwwwwk.","kwwwwwwwwk","kwwwwwwwbk","kwkkwwkkbk","kwkkwwkkbk","kwwwkkwwbk",".kbwwwwbk.","..kwkwkwk.","..kkkkkkk."],tj=[".kkkkk.","kwwwwwk","kwkwkwk","kwwwwbk",".kwkwk.","..kkk.."],tq=z.p(t=>{let a=Math.floor((t-30)/4),e=new tL;for(let t=0;t<650;t++)e.set(t,0,.3>ty(t)?"wood2":"wood"),e.set(t,1,.2>ty(t+7e3)?"wood2":"wood"),e.set(t,2,"wood2"),e.set(t,3,"ink");let s=0,r=0;for(;s<650;){let t=22+Math.floor(22*ty(r+50)),l=r%2?"hide3":"hide";for(let r=s;r<Math.min(650,s+t);r++){let t=Math.floor(3*ty(r+900));for(let s=4;s<a+t;s++)e.set(r,s,.05>ty(31*r+s)?"hide2":l);e.set(r,a+t,"ink"),r%37==18&&(e.set(r,a+t+1,"sinew"),e.set(r,a+t+2,"sinew"),e.sprite(tZ,r-1,a+t+3))}if(s>0)for(let t=4;t<a;t++)e.set(s,t,"ink"),t%2&&(e.set(s-1,t,"sinew"),e.set(s+1,t,"sinew"));s+=t,r++}return`<svg class="top" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${e.paths(0,0,4)}</svg>`}),tz=z.O(()=>{let t=new tL,a=new tL;for(let e=0;e<4;e++){let s=[62.5*e,1.5],r=[(e+1)*62.5,1.5],l=[(e+.5)*62.5,8.5];for(let a=0;a<=90;a++){let e=z.b(s,l,r,a/90),i=Math.round(e.x),o=Math.round(e.y);t.set(i,o+1,"vine2"),t.set(i,o,"vine"),a%9==4&&t.set(i+(a%18?1:-1),o-1,"vine")}for(let[t,e]of[[.17,"f"],[.33,"b"],[.5,"s"],[.67,"b"],[.83,"f"]]){let i=z.b(s,l,r,t),o=Math.round(i.x),n=Math.round(i.y)+2;a.set(o,n-1,"sinew"),"f"===e?a.set(o,n,"sinew").sprite(tZ,o-1,n+1):"b"===e?a.sprite(tQ,o-2,n):a.sprite(tj,o-3,n)}}return t.put(a),`<svg class="hang" viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden="true">${t.paths(0,0,4)}</svg>`}),tA=["......pppppp......","....pppppppppp....","...pppppppppppp...","..pppppppppppppp..",".pp.pppppppppppppp",".p..pppppppppppp.p",".p.oo.pppppppppp..",".p..o.pppppppppp..","..p...pp.pp.pp.pp.","......pp.pp.pp.pp.","......pp.pp.pp.pp."],tB=[".rr......",".rr.....r","..r....rr","rrrrrrrrr","..rr...rr","..r.....r",".r.r.....","r...r....","r....r..."],tO=["...o.o...",".o.o.o.o.",".o.o.o.o.",".ooooooo.","oooooooo.",".ooooooo.","..ooooo..","..ooooo..","...ooo..."],tR=["..kk........kk..","..kmk......kmk..","...kmk....kmk...","..kkkmkeekmkkk..",".kssk.kmmk.kssk.",".kssskkkkkksssk."],tS=[".....e......",".....ff.....","....ffe.....","....fyf..e..","...ffyff.f..","...fyyyfff..","..ffyyyyff..","..fyyyyyyf..","..fyyyyyyf..","...fyyyyf..."],tP=["......e.....","......ff....",".e...eff....",".f...fyf....","..f.ffyff...","..fffyyyf...","..ffyyyyff..","..fyyyyyyf..","..fyyyyyyf..","...fyyyyf..."],tT=z.O(()=>{let t=new tL,a=new tL,e=new tL;t.put(tH([106,57],[119,53],[146,32],3.2,.9)).put(tH([146,57],[133,53],[106,32],3.2,.9));let s=t=>105+Math.floor(2*ty(t+3))+Math.max(0,3-(t-6),3-(40-t));for(let[a,e]of(t.put(tV(104,150,6,40,(t,a)=>t>=s(a)&&t<=149-Math.floor(2*ty(a+77))-Math.max(0,3-(a-6),3-(40-a)),(t,a)=>.07>ty(17*t+131*a)?"slab3":t-s(a)<2||a<9?"slab2":"slab")),[[140,6],[141,7],[141,8],[142,9],[112,36],[113,37],[113,38],[146,22],[145,23]]))t.set(a,e,"ink");t.sprite(tA,119,11).sprite(tB,109,26).sprite(tB,122,28).sprite(tB,136,26,!0),t.sprite(tO,138,10).sprite(tO.map(t=>t.replaceAll("o","p")),108,10,!0);for(let a=115;a<=135;a+=4)t.set(a,23,"ochre");return t.put(tV(88,106,41,44,(t,a)=>a>41||t>89&&t<105,(t,a)=>.15>ty(7*t+a)?"rock2":42===a?"rock3":"rock")),t.sprite(tR,89,36),a.sprite(tS,91,27),e.sprite(tP,91,27),`<svg class="wall" viewBox="0 0 600 420" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">${t.paths(0,0,4)}
    <g class="fa">${a.paths(0,0,4)}</g><g class="fb">${e.paths(0,0,4)}</g></svg>`}),tI=[".kkkkkkkkkkkk.","klhlnllHlnlkhk","kHllnlhllnlkHk","kllhnllllnHkhk","klllnlHllnlkHk",".kkkkkkkkkkkk."],tY=[".kkkkkk.",".kCCCCk.","..kcck..",".kCccck.","kCccccck","kococock","kooooook","kCccccck","kCccccck",".kcccck.","..kkkk.."],tE=["..kkkkkk..",".kkCCCCkk.","kCccccccck","kocococock","kCccccccck","kCccccccck",".kcccccck.","..kkkkkk.."],tW=["kkkkkk","kCccck","kocock","kCccck",".kcck.",".kkkk."],tF=[".kkkk.....","kLsssk....","kssssk....","kssSsnk...","kssSknnk..",".kkk.knmk.","......kmk.","......kmk.","......kMk.","......kmk.","......kMk.",".....kkkk."],tU={legion:T,cats:Y,monkeys:U,veggies:ts,"42brothers":tr,cherts:t$,ugabugi:{id:"ugabugi",top:tq,hang:tz,wall:tT,shelf:z.O(()=>{let t=new tL;return t.sprite(tI,0,9).sprite(tI.map(t=>t.replaceAll("h","H").replaceAll("l","h")),1,3),t.sprite(t_,15,5).sprite(tY,26,4).sprite(tE,35,7).sprite(tW,45,9).sprite(tF,50,3),t.put(tV(0,59,15,16,(t,a)=>a<16||t>0&&t<59,(t,a)=>.18>ty(13*t+a)?"rock2":"rock")),`<svg class="shelf" viewBox="0 0 300 92" aria-hidden="true">${t.paths(0,3,5)}</svg>`}),mirrorFrame:z.O(()=>{let t=new tL,a=new tL,e=(t,a)=>.25>ty(7*t+13*a)?"wood2":"wood";for(let t of[3,43])for(let s=2;s<=66;s++)for(let r=t;r<t+3;r++)a.set(r,s,r===t+1&&s%5?"wood2":e(r,s));for(let[t,e,s]of[[6,7,3],[6,8,2],[6,9,1],[40,7,3],[41,8,2],[42,9,1],[6,61,3],[6,60,2],[6,59,1],[40,61,3],[41,60,2],[42,59,1]])a.rect(t,e,s,1,"wood");for(let s of(t.put(a.outline()),[4,62])){let a=new tL;for(let t=0;t<=48;t++)for(let r=s;r<s+3;r++)a.set(t,r,r===s+1&&t%6?"wood2":e(t,r));for(let e of(t.put(a.outline()),[0,48]))t.set(e,s+1,"bone2")}for(let[a,e]of[[3,4],[43,4],[3,62],[43,62]])t.sprite(["n.n",".n.","n.n"],a,e);for(let a of[3,43])t.rect(a,33,3,1,"sinew").rect(a,35,3,1,"sinew");return t.put(tV(1,47,65,68,(t,a)=>a>65||t>1&&t<47,(t,a)=>t%8==0||.1>ty(5*t+9*a)?"rock2":66===a?"rock3":"rock")),t.put(tH([1.5,66],[-4,52],[3,45],2.2,.6)).put(tH([46.5,66],[52,52],[45,45],2.2,.6)),t.sprite(tC,9,2).sprite(tC,30,2).sprite(t_.slice(0,8),19,0),`<svg class="frame" viewBox="0 0 300 420" aria-hidden="true">${t.paths(3,4,6)}</svg>`}),boothTop:z.O(()=>{let t=new tL;for(let a=0;a<120;a++){t.set(a,0,"ink"),t.set(a,1,.3>ty(a)?"wood2":"wood"),t.set(a,2,"wood2"),t.set(a,3,"ink");let e=Math.floor(3*ty(a+40));for(let s=4;s<6+e;s++)t.set(a,s,"dye");t.set(a,6+e,"ink"),a%10==5&&(t.set(a,1,"sinew"),t.set(a,2,"sinew"),t.set(a,3,"sinew"))}for(let a=12;a<120;a+=24)t.sprite(tZ,a,7);return`<svg class="btop" viewBox="0 0 240 20" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${t.paths(0,0,2)}</svg>`}),tieback:z.O(()=>{let t=new tL,a=new tL;return a.rect(0,10,6,5,"sinew").rect(5,11,6,5,"sinew"),t.put(a.outline()).sprite(tQ,9,8),t.rect(11,17,1,3,"sinew").sprite(["kkkkkk","kwwwwk","kwwwbk","kwwwbk",".kwwbk",".kwwk.",".kwbk.","..kbk.","..kk.."],8,20),`<svg class="tie" viewBox="0 0 34 64" aria-hidden="true">${t.paths(0,0,2)}</svg>`}),css:`
    /* rock: two blocky layers of light and shade over the warm dark stone, a warm glow from the fire */
    .room { background: radial-gradient(circle at 88% 30%, rgba(255, 150, 60, .08), transparent 30%),
      conic-gradient(rgba(255, 255, 255, .03) 25%, transparent 0 50%, rgba(0, 0, 0, .14) 0 75%, transparent 0) 0 0 / 56px 40px,
      conic-gradient(rgba(0, 0, 0, .1) 25%, transparent 0 50%, rgba(255, 255, 255, .025) 0 75%, transparent 0) 12px 8px / 16px 16px, var(--gw-tn-wall); }
    .room::after { background: linear-gradient(#2a1a12, #2a1a12) top / 100% 4px no-repeat,
      conic-gradient(rgba(0, 0, 0, .22) 25%, transparent 0 50%, rgba(255, 255, 255, .05) 0 75%, transparent 0) 0 4px / 24px 12px, var(--gw-tn-floor); }

    :is(svg.top, svg.hang, svg.wall, svg.shelf, svg.frame, svg.btop, svg.tie) { shape-rendering: crispEdges; }
    :is(svg.top, svg.hang, svg.wall, svg.shelf, svg.frame, svg.btop, svg.tie) :is(.ink) { fill: #2a1a12; }
    svg .bone { fill: #efe3c8; } svg .bone2 { fill: #c9bfa6; } svg .sinew { fill: var(--gw-tn-b); }
    svg .rock { fill: #8a847c; } svg .rock2 { fill: #6e6a66; } svg .rock3 { fill: #a8a298; }
    svg .hide { fill: #b07548; } svg .hide2 { fill: var(--gw-tn-a); } svg .hide3 { fill: #d09a68; }
    svg .wood { fill: #8a5a34; } svg .wood2 { fill: #5e3c22; }
    svg .clay { fill: #a8641e; } svg .clay2 { fill: #c8843e; }
    svg .ochre { fill: #d98a2b; } svg .blood { fill: #b0283c; } svg .pale { fill: #e8cfa0; }
    svg .slab { fill: #5a4636; } svg .slab2 { fill: #6e5844; } svg .slab3 { fill: #46362a; }
    svg .vine { fill: #6a8a2a; } svg .vine2 { fill: #3e5a1a; }
    svg .dye { fill: color-mix(in srgb, var(--c) 62%, #000); }
    svg .fl { fill: #f08a24; } svg .fl2 { fill: #ffd866; } svg .fl3 { fill: #e0503a; }

    /* the campfire: two pixel frames taking turns (opacity only) */
    svg.wall .fa { animation: fa .5s steps(1, end) infinite; } svg.wall .fb { opacity: 0; animation: fb .5s steps(1, end) infinite; }
    :host([paused]) svg.wall :is(.fa, .fb) { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg.wall :is(.fa, .fb) { animation: none; } }
    @keyframes fa { 0% { opacity: 1; } 50% { opacity: 0; } }
    @keyframes fb { 0% { opacity: 0; } 50% { opacity: 1; } }

    /* polished stone in stepped corners (the frame's wood fills the steps: cell 6 of 222 \xd7 330) */
    .glass { border-radius: 0;
      clip-path: polygon(8.1% 0, 91.9% 0, 91.9% 1.82%, 94.6% 1.82%, 94.6% 3.64%, 97.3% 3.64%, 97.3% 5.45%, 100% 5.45%, 100% 94.55%, 97.3% 94.55%, 97.3% 96.36%,
        94.6% 96.36%, 94.6% 98.18%, 91.9% 98.18%, 91.9% 100%, 8.1% 100%, 8.1% 98.18%, 5.4% 98.18%, 5.4% 96.36%, 2.7% 96.36%, 2.7% 94.55%, 0 94.55%, 0 5.45%,
        2.7% 5.45%, 2.7% 3.64%, 5.4% 3.64%, 5.4% 1.82%, 8.1% 1.82%);
      background: linear-gradient(115deg, transparent 0 30%, rgba(255, 255, 255, .4) 30% 34%, transparent 34% 42%, rgba(255, 255, 255, .22) 42% 44%, transparent 44%),
        linear-gradient(#d8d2c4 0 25%, #cbc4b5 25% 50%, #bdb6a6 50% 75%, #aea796 75%); }

    /* curtains: hides with blocky spots, sinew stitches down the sides and a stepped ragged hem; open - rolled to the sides */
    .booth { border-radius: 3px 3px 0 0;
      background: linear-gradient(90deg, rgba(0, 0, 0, .45) 50%, transparent 0) bottom / 8px 4px repeat-x,
        repeating-linear-gradient(transparent 0 5px, var(--gw-tn-b) 5px 9px) 6px 0 / 3px 100% no-repeat,
        repeating-linear-gradient(transparent 0 5px, var(--gw-tn-b) 5px 9px) calc(100% - 6px) 0 / 3px 100% no-repeat,
        conic-gradient(rgba(0, 0, 0, .2) 25%, transparent 0 50%, rgba(255, 255, 255, .1) 0 75%, transparent 0) 0 0 / 20px 16px,
        conic-gradient(rgba(0, 0, 0, .12) 25%, transparent 0) 6px 4px / 8px 8px, var(--c); }
    .booth[aria-selected="true"] { background:
        repeating-linear-gradient(transparent 0 6px, var(--gw-tn-b) 6px 10px) 18px 0 / 3px 100% no-repeat,
        repeating-linear-gradient(transparent 0 6px, var(--gw-tn-b) 6px 10px) calc(100% - 21px) 0 / 3px 100% no-repeat,
        repeating-linear-gradient(rgba(0, 0, 0, .3) 0 4px, transparent 4px 8px) left / 18px 100% no-repeat,
        repeating-linear-gradient(rgba(0, 0, 0, .3) 0 4px, transparent 4px 8px) right / 18px 100% no-repeat,
        linear-gradient(var(--c), var(--c)) left / 18px 100% no-repeat, linear-gradient(var(--c), var(--c)) right / 18px 100% no-repeat, var(--gw-tn-stage); }
    .stage::before, .stage::after { border-radius: 0;
      background: conic-gradient(rgba(0, 0, 0, .22) 25%, transparent 0 50%, rgba(255, 255, 255, .1) 0 75%, transparent 0) 0 0 / 12px 16px, var(--c); }
    .stage::before { clip-path: polygon(0 0, 100% 0, 100% 34%, 75% 34%, 75% 42%, 50% 42%, 50% 58%, 75% 58%, 75% 66%, 100% 66%, 100% 100%, 0 100%); }
    .stage::after { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 66%, 25% 66%, 25% 58%, 50% 58%, 50% 42%, 25% 42%, 25% 34%, 0 34%); }
  `}};var tN=e("L"),tK=e("TC"),tG=e("bS");let tD=["b","s","e","m","h","u"],tX=t=>({b:t.body,s:t.skin,e:t.eyes,m:t.mouth,h:t.hat,u:t.aura,r:t.blush,c:t.color2,g:t.goatee,a:t.acc,ac:t.accColor,...t.capePat?{ap:t.capePat}:{}});function tJ(t,a,e){let s=w.L(t,e),r=w.L(t,a),l=[];for(let t of tD){let a=w.g(r,t);a!==w.g(s,t)&&("h"!==t&&"u"!==t||0!==a)&&l.push(w.e(t,a))}for(let t of r.acc)s.acc.includes(t)||l.push(w._(t));return l}function t0(t,a,e){let s=w.L(t,a),r=tX(s),[l="",i=""]=e.split(":");if("a"===l){let t=k.E(s.acc.filter(t=>t!==i),i);return t?{...r,a:t}:null}return{...r,[l]:"b"===l?i:Number(i)}}e("U9"),e("Kz"),e("cs");let t2={Аксессуар:"Аксес­суар",Головной:"Голов­ной"},t1=new Map,t5={pc:{col:196,fh:200,s:240,d:172,ds:116},few:{col:250,fh:330,s:390,d:240,ds:162},low:{col:176,fh:166,s:198,d:140,ds:94},phone:{col:140,fh:150,s:180,d:136,ds:92}},t4=200/180;function t6(t){let[a="",e=""]=t.split(":");return"a"===a?{item:t,part:"a",v:e}:{item:t,part:a,v:"b"===a?e:Number(e)}}class t3 extends r.o{static properties={open:{type:Boolean,reflect:!0},ch:{type:String},paused:{type:Boolean,reflect:!0},_d:{state:!0},_booth:{state:!0},_try:{state:!0},_ask:{state:!0},_busy:{state:!0},_wait:{state:!0},_say:{state:!0},_toast:{state:!0},_phone:{state:!0},_low:{state:!0},_ms:{state:!0}};static styles=[r.o.styles,p.g,s.A`
    :host { display: contents; }
    /* layout only: the look of the room (wall, floor, curtains, drawings) is the style's room - next/data/hero/tent-rooms/<style>.ts, adopted after these styles */
    .room { position: fixed; inset: 0; z-index: 100; display: grid; grid-template-rows: auto minmax(0, 1fr); overflow: clip; color: var(--gw-ink); font: 600 15px/1.3 var(--gw-tx);
      background: var(--gw-tn-wall); }
    .room::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 26px; z-index: 0; pointer-events: none; background: var(--gw-tn-floor); }
    .c1 { --c: var(--gw-tn-c1); } .c2 { --c: var(--gw-tn-c2); } .c3 { --c: var(--gw-tn-c3); } .c4 { --c: var(--gw-tn-c4); }
    .c5 { --c: var(--gw-tn-c5); } .c6 { --c: var(--gw-tn-c6); } .c7 { --c: var(--gw-tn-c7); }
    :focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 3px; }
    button { font: inherit; color: inherit; }

    /* places of the room drawings (next/data/hero/tent-rooms/art.ts RoomArt; the SVG markup is art from data, placed by unsafeSVG) */
    svg.top { position: absolute; left: 0; top: 0; width: 100%; height: 96px; z-index: 0; pointer-events: none; }
    svg.hang { position: absolute; left: 3%; width: 62%; top: 88px; height: 64px; z-index: 0; pointer-events: none; }
    svg.wall { position: absolute; left: 0; top: -70px; width: 100%; height: 420px; pointer-events: none; }
    svg.btop { position: absolute; left: 0; top: 0; width: 100%; height: 20px; pointer-events: none; }
    .tb { position: absolute; top: 50%; z-index: 3; width: 34px; height: 64px; margin-top: -32px; pointer-events: none; }
    .tb.l { left: 0; } .tb.r { right: 0; transform: scaleX(-1); } .tb svg { display: block; width: 100%; height: 100%; }

    /* top bar: sign, wallet, «Выйти» */
    .bar { position: relative; z-index: 3; display: flex; align-items: center; gap: 12px; padding: 12px 18px 0; }
    .sign { display: grid; padding: 6px 18px 7px; border: 3px solid var(--gw-tn-trim); border-radius: 10px; background: var(--gw-tn-wall); box-shadow: 0 4px 0 rgba(0, 0, 0, .45);
      font: var(--gw-hdw, 400) 22px/1.05 var(--gw-hd); color: var(--gw-tn-trim); text-transform: var(--gw-hd-case, none); letter-spacing: .04em; text-align: center; }
    .sign small { font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); letter-spacing: .12em; text-transform: uppercase; }
    .wallet { display: flex; align-items: center; gap: 10px; margin: 0 auto; padding: 8px 16px; border: 3px solid var(--gw-tn-trim); border-radius: 999px; background: var(--gw-tn-plate);
      color: var(--gw-on-tn-plate); font: 700 15px/1 var(--gw-tx); box-shadow: 0 4px 0 rgba(0, 0, 0, .45); --lg-coin-size: 20px; --lg-coin-wrap: nowrap; }
    .wallet lg-coins { font: var(--gw-hdw, 400) 18px/1 var(--gw-num, var(--gw-hd)); }
    .exit { min-height: 44px; padding: 6px 20px; cursor: pointer; border: 3px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-tn-plate); color: var(--gw-on-tn-plate);
      font: var(--gw-btw, 400) 17px/1 var(--gw-bt); box-shadow: 0 4px 0 rgba(0, 0, 0, .45); text-transform: var(--gw-btn-case, none); }
    .exit:active { transform: translateY(2px); }

    /* PC: shop (booths and the open booth) left, mirror right */
    .main { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 600px); gap: 22px; min-height: 0; padding: 70px 22px 34px; }
    .shop { display: grid; grid-template-rows: auto minmax(0, 1fr); min-height: 0; }

    /* booths: curtain tabs; the open one has its curtains drawn aside */
    .booths { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; padding: 0 4px; }
    .booth { position: relative; display: grid; align-content: end; justify-items: center; gap: 5px; min-width: 0; min-height: 92px; padding: 22px 3px 8px; cursor: pointer; text-align: center;
      border: 3px solid rgba(0, 0, 0, .45); border-bottom: 0; border-radius: 10px 10px 0 0; background: var(--c); }
    .booth[aria-selected="true"] { z-index: 1; margin-bottom: -3px; padding-bottom: 11px; background: var(--gw-tn-stage); }
    .booth .nm, .booth .pr { position: relative; }   /* over the valance drawing */
    .booth .nm { max-width: 100%; box-sizing: border-box; padding: 3px 5px; border-radius: 6px; hyphens: manual; background: var(--gw-tn-plate); color: var(--gw-on-tn-plate); font: var(--gw-btw, 400) 15px/1.1 var(--gw-bt);
      box-shadow: 0 2px 0 rgba(0, 0, 0, .4); text-transform: var(--gw-btn-case, none); }
    .booth .pr { display: inline-flex; align-items: center; padding: 3px 8px; border-radius: 999px; background: rgba(0, 0, 0, .45); color: var(--gw-ink);
      font: 700 15px/1 var(--gw-tx); --lg-coin-size: 15px; --lg-coin-wrap: nowrap; }
    .booth:not([aria-selected="true"]):hover { transform: translateY(-2px); }

    /* the open booth: a dark stage between curtains, samples in a big grid */
    .stage { position: relative; min-height: 0; border: 3px solid rgba(0, 0, 0, .45); border-radius: 0 0 12px 12px; background: var(--gw-tn-stage);
      box-shadow: inset 0 0 0 4px var(--c), inset 0 18px 30px rgba(0, 0, 0, .5); }
    .stage::before, .stage::after { content: ""; position: absolute; top: 0; bottom: 0; width: 26px; z-index: 2; pointer-events: none; background: var(--c); }
    .stage::before { left: 0; border-radius: 0 0 0 10px; } .stage::after { right: 0; border-radius: 0 0 10px 0; }
    .grid { box-sizing: border-box; height: 100%; overflow: auto; padding: 16px 36px 18px; scrollbar-width: thin; scrollbar-color: var(--gw-sb-thumb) transparent;
      display: grid; grid-template-columns: repeat(auto-fill, minmax(var(--col, 196px), 1fr)); align-content: safe center; gap: 14px; }
    .grid.few { grid-template-columns: repeat(auto-fit, minmax(var(--col, 250px), 1fr)); }
    /* a card spans 4 rows of the grid (subgrid): figure, name, price, button rows are shared by the row, so prices and buttons line up */
    .smp { position: relative; overflow: clip; display: grid; grid-row: span 4; grid-template-rows: subgrid; row-gap: 6px; justify-items: center; padding: 10px 8px 10px; cursor: pointer; text-align: center;
      border: 2px solid rgba(255, 255, 255, .08); border-radius: 12px; background: radial-gradient(ellipse 70% 55% at 50% 38%, rgba(255, 255, 255, .10), transparent 70%), rgba(255, 255, 255, .03); }
    .smp:hover { border-color: var(--c); }
    .smp[data-on] { border-color: var(--gw-tn-trim); box-shadow: 0 0 0 2px var(--gw-tn-trim), 0 0 22px color-mix(in srgb, var(--gw-tn-trim) 30%, transparent); }
    .fig { position: relative; width: 100%; height: var(--fh, 200px); clip-path: inset(-60px -40px 0 -40px); }   /* the hero canvas is taller than the figure: nothing below the stand covers the name */
    .fig::after { content: ""; position: absolute; left: 50%; bottom: 0; width: calc(var(--s, 240px) * .5); height: 14px; transform: translateX(-50%); border-radius: 50%;
      background: var(--gw-tn-shelf); box-shadow: inset 0 -3px 0 rgba(0, 0, 0, .35); }
    .fig lg-hero-art { position: absolute; z-index: 1; left: 50%; margin-left: calc(var(--s, 240px) / -2); top: calc(var(--fh, 200px) - 6px - var(--s, 240px) * ${t4} * ${.99}); }
    .fig.face { overflow: hidden; box-sizing: border-box; width: var(--d, 172px); height: var(--d, 172px); border-radius: 50%; border: 3px solid var(--gw-tn-trim); background: var(--gw-tn-wall); }
    .fig.face::after { display: none; }
    /* the face point (--fy: its share of the canvas height, set in updated) in the circle center, zoomed around it */
    .fig.face lg-hero-art { margin-left: calc(var(--ds, 116px) / -2); top: calc(50% - var(--ds, 116px) * ${t4} * var(--fy, .62)); transform: scale(3);
      transform-origin: 50% calc(var(--fy, .62) * 100%); }
    .smp .tag { position: absolute; top: 8px; left: 8px; z-index: 2; padding: 2px 7px; border-radius: 999px; background: var(--gw-tn-trim); color: var(--gw-on-tn-plate); font: 800 14px/1.3 var(--gw-tx); }
    .smp .nm { align-self: center; font: 700 15px/1.2 var(--gw-tx); color: var(--gw-ink); overflow-wrap: anywhere; }
    .smp .pr { align-self: center; display: inline-flex; align-items: center; min-height: 20px; font: 700 15px/1 var(--gw-tx); color: var(--gw-ink); --lg-coin-size: 15px; --lg-coin-wrap: nowrap; }
    .smp .pr.own { color: var(--gw-mute); font-size: 14px; }
    .act { min-height: 40px; min-width: 112px; padding: 6px 14px; cursor: pointer; border: 3px solid rgba(0, 0, 0, .5); border-radius: var(--gw-rt); background: var(--gw-acc-fill, var(--gw-acc));
      color: var(--gw-on-acc); font: var(--gw-btw, 400) 15px/1 var(--gw-bt); box-shadow: 0 3px 0 rgba(0, 0, 0, .45); text-transform: var(--gw-btn-case, none); }
    .act.ghost { background: var(--gw-tn-plate); color: var(--gw-on-tn-plate); }
    .act:disabled { cursor: default; opacity: .6; box-shadow: none; background: rgba(255, 255, 255, .08); color: var(--gw-mute); border-color: rgba(255, 255, 255, .12); }
    .act:not(:disabled):active { transform: translateY(2px); box-shadow: 0 1px 0 rgba(0, 0, 0, .45); }

    /* right: shelf, mirror and the keeper, the try-on bar */
    .side { position: relative; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; min-height: 0; }
    svg.shelf { position: relative; width: 300px; height: 92px; margin: -40px 0 0 40px; }
    .look { position: relative; display: flex; align-items: flex-end; justify-content: flex-start; min-height: 0; padding-left: 10px; }
    .mirror { position: relative; flex: none; width: min(390px, calc(100% - 190px), calc((100dvh - 400px) * 300 / 420)); aspect-ratio: 300 / 420; }
    .glass { position: absolute; left: 13%; right: 13%; top: 11%; bottom: 10.5%; overflow: hidden; border-radius: 50%;
      background: linear-gradient(115deg, transparent 0 30%, rgba(255, 255, 255, .45) 31% 35%, transparent 36% 44%, rgba(255, 255, 255, .25) 45% 47%, transparent 48%),
        radial-gradient(ellipse 80% 70% at 50% 40%, var(--gw-tn-glass), var(--gw-tn-glass2)); }
    .glass lg-hero-art { position: absolute; left: 50%; margin-left: calc(var(--ms, 300px) / -2); top: calc(90% - var(--ms, 300px) * ${t4} * ${.99}); }
    svg.frame { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    .keeper { position: absolute; right: -8px; bottom: 0; width: 236px; height: 371px; }
    .keeper .who { position: absolute; inset: 0; transform-origin: 50% 100%; animation: sway 4.6s ease-in-out infinite; }
    .keeper .who.a { animation: nod-a .6s ease-out, sway 4.6s ease-in-out .6s infinite; } .keeper .who.b { animation: nod-b .6s ease-out, sway 4.6s ease-in-out .6s infinite; }
    .keeper lg-icon { --lg-icon-w: 100%; --lg-icon-h: 100%; }
    :host([paused]) .keeper .who { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { .keeper .who, .keeper .who.a, .keeper .who.b { animation: none; } }
    @keyframes sway { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(1.6deg); } }
    @keyframes nod-a { 0% { transform: rotate(0deg); } 40% { transform: rotate(-4deg) translateY(2px); } 100% { transform: rotate(0deg); } }
    @keyframes nod-b { 0% { transform: rotate(0deg); } 40% { transform: rotate(4deg) translateY(2px); } 100% { transform: rotate(0deg); } }
    /* the bubble sits above the keeper's hat (never over the drawing), its tail points down at the hat; narrow enough to stay off the mirror */
    .bubble { position: absolute; right: 0; bottom: calc(100% + 6px); z-index: 4; box-sizing: border-box; width: 220px; padding: 10px 14px; border: 3px solid rgba(0, 0, 0, .55); border-radius: 16px;
      background: var(--gw-tn-bubble); color: var(--gw-on-tn-bubble); font: 700 15px/1.3 var(--gw-tx); box-shadow: 0 4px 0 rgba(0, 0, 0, .35); transition: opacity .2s, transform .2s; }
    .bubble::after { content: ""; position: absolute; right: 106px; top: 100%; border: 12px solid transparent; border-top-color: var(--gw-tn-bubble); }
    .bubble small { display: block; font: 800 13px/1.3 var(--gw-tx); text-transform: uppercase; letter-spacing: .08em; opacity: .7; }
    .bubble.off { opacity: 0; transform: translateY(6px); }

    .tried { position: relative; z-index: 2; display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 10px 12px; margin-top: 14px; padding: 12px 14px;
      border: 3px solid var(--gw-tn-trim); border-radius: 14px; background: var(--gw-tn-stage); box-shadow: 0 5px 0 rgba(0, 0, 0, .45); }
    .tried .sum { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; font: 700 16px/1.25 var(--gw-tx); --lg-coin-size: 17px; --lg-coin-wrap: nowrap; }
    .tried .sum b { font: var(--gw-hdw, 400) 18px/1 var(--gw-num, var(--gw-hd)); }
    .tried .list { grid-column: 1 / -1; margin: -4px 0 0; color: var(--gw-mute); font: 600 14px/1.3 var(--gw-tx); }
    .tried .btns { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .tried .act { min-height: 48px; padding: 6px 10px; white-space: nowrap; letter-spacing: normal; font-size: 16px; --lg-coin-size: 16px; --lg-coin-wrap: nowrap; display: inline-flex; align-items: center; justify-content: center; gap: 8px; }

    /* confirm «Купить? Да / Нет» and the bottom line */
    .veil { position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; padding: 16px; background: rgba(0, 0, 0, .55); }
    .ask { box-sizing: border-box; width: min(420px, 100%); display: grid; gap: 12px; padding: 20px 22px; border: 4px solid var(--gw-tn-trim); border-radius: 16px;
      background: var(--gw-tn-plate); color: var(--gw-on-tn-plate); box-shadow: 0 10px 0 rgba(0, 0, 0, .4); text-align: center; }
    .ask h3 { margin: 0; font: var(--gw-hdw, 400) 26px/1.1 var(--gw-hd); text-transform: var(--gw-hd-case, none); }
    .ask p { margin: 0; font: 700 15px/1.35 var(--gw-tx); }
    .ask .note { margin-top: -6px; font-weight: 600; opacity: .8; }
    .ask .items { display: grid; gap: 4px; max-height: 40vh; overflow: auto; margin: 0; padding: 8px 12px; list-style: none; border-radius: 10px; background: rgba(0, 0, 0, .07);
      font: 700 15px/1.3 var(--gw-tx); text-align: left; --lg-coin-size: 15px; --lg-coin-wrap: nowrap; }
    .ask .items li { display: flex; justify-content: space-between; gap: 12px; }
    .ask .price { display: inline-flex; justify-content: center; align-items: center; gap: 8px; font: 800 17px/1 var(--gw-tx); --lg-coin-size: 18px; --lg-coin-wrap: nowrap; }
    .ask .yn { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 4px; }
    .ask .act { min-height: 50px; font-size: 18px; }
    .toast { position: absolute; left: 50%; bottom: 40px; z-index: 21; max-width: calc(100% - 32px); margin: 0; padding: 10px 16px; transform: translateX(-50%); border-radius: 10px;
      background: var(--gw-toast-bad); color: var(--gw-on-bad); font: 700 15px/1.3 var(--gw-tx); box-shadow: 0 4px 0 rgba(0, 0, 0, .4); }
    .room > .state { position: relative; z-index: 3; place-self: center; padding: 18px 22px; border-radius: 12px; background: var(--gw-tn-stage); }

    /* low PC screens: smaller samples and keeper */
    @media (max-height: 860px) and (min-width: ${761}px) {
      .main { grid-template-columns: minmax(0, 1fr) minmax(0, 560px); padding-top: 60px; }
      svg.wall { top: -60px; }
      svg.hang { top: 82px; height: 48px; }   /* the booths start higher: the garland stays above them */
      .booth .nm { font-size: 14px; }
      .keeper { width: 190px; height: 299px; }
      .bubble::after { right: 83px; }
    }
    /* phone: mirror and keeper on top, booths as a scrolling strip, samples below, the try-on bar stays at the bottom */
    @media (max-width: ${760}px) {
      .room { grid-template-rows: auto minmax(0, 1fr); }
      .room::after { height: 0; }
      svg.top { height: 64px; }
      svg.hang, svg.shelf, svg.wall { display: none; }
      svg.btop { height: 14px; }
      .tb { width: 16px; height: 32px; margin-top: -16px; }
      .bar { gap: 8px; padding: 8px 10px 0; }
      .sign { padding: 4px 8px 5px; font-size: 15px; border-width: 2px; }
      .sign small { display: none; }
      .wallet { min-width: 0; margin: 0 auto 0 0; padding: 5px 8px; gap: 6px; font-size: 14px; border-width: 2px; --lg-coin-size: 16px; --lg-coin-gap: 5px; --lg-coin-igap: 2px; }
      .wallet .lb { display: none; }
      .wallet lg-coins { font-size: 15px; }
      .exit { min-height: 40px; padding: 6px 12px; font-size: 15px; border-width: 2px; }
      .main { display: flex; flex-direction: column; gap: 0; padding: 26px 0 0; }
      .side { display: contents; }
      .look { flex: none; order: 1; height: 250px; justify-content: flex-start; padding: 0 10px; }
      .mirror { width: auto; height: 250px; }
      .keeper { position: absolute; right: 2px; bottom: 0; width: 104px; height: 164px; margin: 0; }
      .bubble { right: 0; bottom: calc(100% + 4px); width: calc(100vw - 200px); padding: 6px 10px; font-size: 14px; line-height: 1.25; border-width: 2px; }
      .bubble::after { right: 43px; border-width: 9px; }
      .shop { order: 2; flex: 1 1 auto; margin-top: 8px; }
      .booths { display: flex; gap: 4px; overflow-x: auto; padding: 0 8px; scrollbar-width: none; }
      .booths::-webkit-scrollbar { display: none; }
      /* more booths past an edge - that edge fades out (data-l / data-r set on scroll): the strip reads as scrolling, not as cut labels */
      .booths[data-r] { mask-image: linear-gradient(to right, rgb(0, 0, 0) calc(100% - 84px), transparent calc(100% - 6px)); }
      .booths[data-l] { mask-image: linear-gradient(to left, rgb(0, 0, 0) calc(100% - 84px), transparent calc(100% - 6px)); }
      .booths[data-l][data-r] { mask-image: linear-gradient(to right, transparent 6px, rgb(0, 0, 0) 84px calc(100% - 84px), transparent calc(100% - 6px)); }
      .booth { flex: none; min-width: 108px; min-height: 62px; padding: 14px 6px 5px; gap: 3px; }
      .booth .nm { font-size: 14px; white-space: nowrap; }
      .booth .pr { font-size: 14px; --lg-coin-size: 14px; }
      .stage { border-radius: 0; border-left: 0; border-right: 0; }
      .stage::before, .stage::after { width: 12px; }
      .grid { padding: 10px 16px 12px; gap: 8px; }
      .grid.few { grid-template-columns: repeat(auto-fill, minmax(var(--col, 140px), 1fr)); }
      .smp { padding: 8px 4px; row-gap: 4px; }
      .fig::after { height: 10px; }
      .smp .nm { font-size: 14px; }
      .act { min-width: 0; width: 100%; min-height: 38px; padding: 4px 6px; font-size: 15px; }
      .tried { order: 3; flex: none; margin: 0; padding: 8px 10px 10px; border-width: 3px 0 0; border-radius: 0; gap: 6px 8px; }
      .tried .list { display: none; }
      .tried .sum { font-size: 15px; --lg-coin-size: 15px; }
      .tried .btns { grid-template-columns: 1fr 1fr; gap: 8px; }
      .tried .act { min-height: 44px; padding: 4px 8px; font-size: 15px; line-height: 1.1; white-space: normal; text-wrap: balance; --lg-coin-size: 15px; }
    }
  `];#y=0;#L="";#V=0;#H=0;#Z=new g.A;#C=!1;#Q=!1;#_=null;#j=null;#q=()=>{this._phone=!!this.#_?.matches,this._low=!!this.#j?.matches};#z=()=>{this.requestUpdate()};#A=t=>{"Escape"===t.key&&this.open&&(this._ask?this._ask=null:this.#B())};#o=new l.e(this);#e=new i.A(this);#O=null;#R=new o.U(this,{load:()=>this.#l(),pollMs:6e5,bg:this.#o});constructor(){super(),this.open=!1,this.ch="",this.paused=!1,this._d=null,this._booth="b",this._try=null,this._ask=null,this._busy=!1,this._wait=!1,this._say="",this._toast="",this._phone=!1,this._low=!1,this._ms=300}connectedCallback(){super.connectedCallback(),this.#_=matchMedia("(max-width: 760px)"),this.#_.addEventListener("change",this.#q),this.#j=matchMedia("(max-height: 860px)"),this.#j.addEventListener("change",this.#q),this.#q(),document.addEventListener("keydown",this.#A),addEventListener("resize",this.#z)}disconnectedCallback(){super.disconnectedCallback(),this.#_?.removeEventListener("change",this.#q),this.#j?.removeEventListener("change",this.#q),document.removeEventListener("keydown",this.#A),removeEventListener("resize",this.#z)}async #l(){if(!this.ch)return null;let t=await h.O(this.ch);if("none"===t)throw p.Y();if("down"===t||"slow"in t)throw p.T(t,"Не загрузилось: Шатёр");return this.#S(t)?this.#P(t):this.#R.data??null}#P(t){let a=this.#e.style;return{view:t,look:t.looks?.[a]??{style:a,pick:{},owned:[],sets:[]}}}#S(t){let a=this.#Z.look("tent"===t.door,()=>{this.#R.nudge()});return this._wait="wait"===a,"left"!==a&&"none"!==a||(this.#B(),!1)}#B(){this.#C||(this.#C=!0,this.dispatchEvent(new CustomEvent("lg-close",{bubbles:!0,composed:!0})))}async #$(t,a){let e=this.ch;this._busy=!0,this._toast="";try{let s=await c.D(e,t,{...a,win:1}),r="down"!==s&&s.ok&&s.reply&&"object"==typeof s.reply?s.reply:null,l=r?.win?.view;if(l&&"object"==typeof l&&this.ch===e){let t=h.t(l);this.#S(t)&&this.#R.set(this.#P(t))}else await this.#R.nudge();return"down"===s?this.#T("Шлюз не ответил - попробуй ещё раз"):s.ok||("подойди к Шатру"===s.error?this.#B():s.error===f.H?this.#I("poor"):this.#T(s.error)),"down"!==s&&s.ok?{ok:!0,reply:r&&"r"in r?r.r:s.reply}:s}finally{this._busy=!1}}#Y(){return!!this.ch&&!!this._d&&!this._busy&&!this._wait}#E(t){return w.L(t.view.key,t.look.pick)}#W(t){return w.L(t.view.key,this._try??t.look.pick)}#F(t,a){return Z(t.view.key,new Set(t.look.owned),a.item)}#U(t,a){return"a"===a.part?t.acc.includes(a.v):w.g(t,a.part)===a.v}#N(t){return tJ(t.view.key,this._try??t.look.pick,t.look.pick)}#K(t){return"a"===t.part?w.w(this.#e.style,t.v):w.W(this.#e.style,t.part,t.v)}#G(t,a){let e,s=this.#W(t),r=this.#E(t);if("a"===a.part){let t=k.E(s.acc,a.v);if(!t)return void this.#I("full");e={...tX(s),a:t}}else e=this.#U(s,a)&&!this.#U(r,a)?{...tX(s),[a.part]:w.g(r,a.part)}:{...tX(s),[a.part]:a.v};this._try=w.Z(t.view.key,e,t.look.pick)?null:e;let l=this._try?this.#N(t).length:0;this._try&&this.#U(w.L(t.view.key,this._try),a)&&this.#I(l>=3?"many":"try")}#D(t,a){var e,s,r,l;let i,o;if(!this.#Y())return;if(void 0!==a&&!t0(t.view.key,t.look.pick,a))return void this.#I("full");let n=(e=this._try??t.look.pick,s=t.look.pick,r=new Set(t.look.owned),l=t.view.key,i=void 0!==a?[a]:tJ(l,e,s).filter(t=>!Z(l,r,t)),o=void 0!==a?t0(l,s,a)??s:e,{items:i,price:H(i),pick:w.V(l,o)});if(n.items.length){if(n.price>t.view.coins)return void this.#I("poor");this._ask={...n,what:void 0===a?"all":"one"}}}async #X(){let t=this._d,a=this._ask;if(this._ask=null,!t||!a||!this.#Y())return;let e=await this.#$("lookBuy",{style:t.look.style,items:a.items,price:a.price,pick:a.pick});"down"!==e&&e.ok&&(this.#I("buy"),"all"===a.what?this._try=null:this.#J())}async #tt(t,a){if(!this.#Y())return;let e=t0(t.view.key,t.look.pick,a.item);if(!e)return void this.#I("full");let s=await this.#$("lookWear",{style:t.look.style,pick:w.V(t.view.key,e)});"down"!==s&&s.ok&&(this.#I("wear"),this.#J())}async #ta(){let t=this._d,a=this._try;if(!t||!a||!this.#Y())return;let e=await this.#$("lookWear",{style:t.look.style,pick:w.V(t.view.key,a)});"down"!==e&&e.ok&&(this._try=null,this.#I("wear"))}#J(){let t=this._d;t&&this._try&&w.Z(t.view.key,this._try,t.look.pick)&&(this._try=null)}#I(t){let a=performance.now();if(this._say&&!Q.has(t)&&a-this.#V<1500)return;let e=++this.#y;this.#V=a,this._say=this.#L=j._(_[t],this.#L),n.u(4e3).then(()=>{this.#y===e&&(this._say="")})}#T(t){let a=++this.#H;this._toast=t,n.u(5e3).then(()=>{this.#H===a&&(this._toast="")})}willUpdate(t){this.paused=this.#o.bg,this.#te(),(t.has("ch")||t.has("open")&&this.open)&&(this.#C=!1,this.#Z.reset()),t.get("ch")&&this.#R.nudge();let a=this.#R.data;a&&a!==this._d&&(this._d||this.#I("hello"),this._d=a,this.#J()),t.has("open")&&!this.open&&(this._ask=null,this._try=null)}#te(){let t=tU[this.#e.style]??T;if(t!==this.#O&&this.renderRoot instanceof ShadowRoot){let a;this.#O=t,s.R(this.renderRoot,[...t3.elementStyles,((a=t1.get(t))||(a=s.i(t.css),t1.set(t,a)),a)])}}updated(t){if(t.has("_booth")&&void 0!==t.get("_booth")){let t=this.renderRoot.querySelector(".grid");t&&(t.scrollTop=0)}this.#ts();let a=this.renderRoot.querySelector(".grid"),e=a?t5[a.dataset.lay]:void 0;if(a&&e)for(let[t,s]of Object.entries(e))a.style.setProperty(`--${t}`,`${s}px`);a&&this._d&&a.style.setProperty("--fy",String(this.#tr(this.#W(this._d).body)));let s=this.renderRoot.querySelector(".glass");if(s&&s.clientWidth){let t=Math.round(Math.min(1.25*s.clientWidth,.98*s.clientHeight));Math.abs(t-this._ms)>2&&(this._ms=t),s.style.setProperty("--ms",`${this._ms}px`)}}#tr(t){let a=this.#e.style,e=tN.x(a,"big"),s=e?.anchors[a]?.battle?.[t]?.chest??e?.anchors.legion?.battle?.[t]?.chest;e||this.#Q||(this.#Q=!0,tN.c({style:a,size:"big"}).then(t=>{t&&this.requestUpdate()}));let r=s?s[1]-34:tG.D(t).ey+7,[,l,,i]=e?.view??[tK.B.x,tK.B.y,tK.B.w,tK.B.h];return(r-l)/i}#tl(t,a){let e=this.#e.style,s=t.view;return d.r({key:s.key,nick:s.nick,cls:s.cls,level:s.level,power:s.power,gear:{},look:{[e]:a}},{channelStyle:e})}#ti=null;#ts(){let t=this.renderRoot.querySelector(".booths"),a=t?.querySelector('.booth[aria-selected="true"]');if(t&&a){if(this.#ti!==this._booth&&t.scrollWidth>t.clientWidth){this.#ti=this._booth;let e=a.getBoundingClientRect(),s=t.getBoundingClientRect();t.scrollLeft+=e.left-s.left-(t.clientWidth-e.width)/2}this.#to(t)}}#to(t){t.toggleAttribute("data-l",t.scrollLeft>2),t.toggleAttribute("data-r",t.scrollLeft+t.clientWidth<t.scrollWidth-2)}#tn(t){return this._phone?"phone":t<=4?"few":this._low?"low":"pc"}#tp(t){return(0,s.q)`<div class="booths" role="tablist" aria-label="Кабинки" @scroll=${t=>{this.#to(t.currentTarget)}}>${x.map((a,e)=>(0,s.q)`<button type="button" role="tab" class=${`booth c${e+1}`}
      aria-selected=${this._booth===a.id?"true":"false"} @click=${()=>{this._booth=a.id}}>${(0,q.T)(t.boothTop())}
      <span class="nm">${a.ru.split(" ").map(t=>t2[t]??t).join(" ")}</span><span class="pr"><lg-coins short .n=${a.price}></lg-coins></span></button>`)}</div>`}#th(t,a,e,r,l){let i=this.#F(t,a),o=this.#U(r,a),n=this.#U(e,a)&&!o,p=V(a.item)??0,h=this.#K(a),d=t0(t.view.key,tX(e),a.item)??tX(e),c="e"===a.part||"m"===a.part,g=c?l.ds:l.s,f="e"===a.part?{...d,a:(d.a??[]).filter(t=>!k.s.has(t))}:d,w=o?(0,s.q)`<button class="act" type="button" disabled>Надето</button>`:i?(0,s.q)`<button class="act ghost" type="button" ?disabled=${this._busy} @click=${e=>{e.stopPropagation(),this.#tt(t,a)}}>Надеть</button>`:(0,s.q)`<button class="act" type="button" ?disabled=${this._busy} @click=${e=>{e.stopPropagation(),this.#D(t,a.item)}}>Купить</button>`;return(0,s.q)`<div class="smp" role="button" tabindex="0" ?data-on=${n} aria-pressed=${n?"true":"false"} aria-label=${`${h}: примерить`}
      @click=${()=>{this.#G(t,a)}} @keydown=${e=>{e.target===e.currentTarget&&("Enter"===e.key||" "===e.key)&&(e.preventDefault(),this.#G(t,a))}}>
      ${o?(0,s.q)`<span class="tag">надето</span>`:n?(0,s.q)`<span class="tag">примерка</span>`:s.$}
      <div class=${c?"fig face":"fig"}><lg-hero-art .hero=${this.#tl(t,f)} size=${g} still></lg-hero-art></div>
      <span class="nm">${h}</span>
      ${i?(0,s.q)`<span class="pr own">${o?"твоё":"есть"}</span>`:(0,s.q)`<span class="pr"><lg-coins short .n=${p}></lg-coins></span>`}
      ${w}</div>`}#td(t,a){let e=x.findIndex(t=>t.id===this._booth),r=this.#W(t),l=this.#E(t),i=y(this._booth),o=this.#tn(i.length),n=t5[o];return(0,s.q)`<div class=${`stage c${e+1}`} role="tabpanel" aria-label=${x[e]?.ru??""}>
      <div class=${"few"===o?"grid few":"grid"} data-lay=${o}>${i.map(a=>this.#th(t,t6(a),r,l,n))}</div>
      <div class="tb l">${(0,q.T)(a.tieback())}</div><div class="tb r">${(0,q.T)(a.tieback())}</div></div>`}#tc(){let t=this._say;return(0,s.q)`<div class="keeper"><div class=${`bubble${t?"":" off"}`} role="status" aria-live="polite"><small>${C}</small>${t||this.#L}</div>
      <div class=${`who ${this.#y%2?"a":"b"}`}><lg-icon set="ui" name="dandy" label=${C}></lg-icon></div></div>`}#tg(t){let a=this.#N(t),e=a.filter(a=>this.#F(t,t6(a))),r=a.filter(t=>!e.includes(t)),l=H(r),i=e.map(t=>this.#K(t6(t))),o=r.length?(0,s.q)`<button class="act" type="button" ?disabled=${this._busy} @click=${()=>{this.#D(t)}}>Купить всё</button>`:(0,s.q)`<button class="act" type="button" ?disabled=${!a.length||this._busy} @click=${()=>{this.#ta()}}>Надеть примерку</button>`;return(0,s.q)`<div class="tried">
      <span class="sum">Примерено: <b>${a.length}</b>${r.length?(0,s.q)` · <lg-coins short .n=${l}></lg-coins>`:s.$}</span>
      ${!a.length?(0,s.q)`<p class="list">Нажми на образец - примеришь его в зеркале</p>`:i.length?(0,s.q)`<p class="list">Своё, бесплатно: ${i.join(", ")}</p>`:s.$}
      <div class="btns">${o}<button class="act ghost" type="button" ?disabled=${!a.length||this._busy} @click=${()=>{this._try=null,this.#I("reset")}}>Снять примерку</button></div></div>`}#tf(t){let a=this._ask;if(!a)return s.$;let e=a.items.map(t=>this.#K(t6(t))),r="all"===a.what;return(0,s.q)`<div class="veil" @click=${t=>{t.target===t.currentTarget&&(this._ask=null)}}>
      <div class="ask" role="alertdialog" aria-modal="true" aria-label="Купить?"><h3>Купить?</h3>
        ${r?(0,s.q)`<ul class="items">${a.items.map((t,a)=>(0,s.q)`<li><span>${e[a]}</span><lg-coins short .n=${V(t)??0}></lg-coins></li>`)}</ul>`:(0,s.q)`<p>${e[0]}</p>`}
        <span class="price">${r?"Итого":"Цена"}: <lg-coins short .n=${a.price}></lg-coins></span>
        ${r?(0,s.q)`<p class="note">Примерку сразу надену</p>`:s.$}
        <p>Останется: <lg-coins short .n=${t.view.coins-a.price}></lg-coins></p>
        <div class="yn"><button class="act" type="button" @click=${()=>{this.#X()}}>Да</button><button class="act ghost" type="button" @click=${()=>{this._ask=null}}>Нет</button></div></div></div>`}render(){if(!this.open)return s.$;let t=this._d,a=this.#O??tU[this.#e.style]??T;return(0,s.q)`<div class="room" data-room=${a.id} role="dialog" aria-modal="true" aria-label="Шатёр франта">
      ${(0,q.T)(a.top(this._phone?64:96))}${this._phone?s.$:(0,q.T)(a.hang())}
      <div class="bar"><div class="sign">${this._phone?"Шатёр":"Шатёр франта"}<small>облик героя</small></div>
        ${t?(0,s.q)`<div class="wallet" title="Монеты"><span class="lb">У тебя</span><lg-coins short .n=${t.view.coins}></lg-coins></div>`:s.$}
        <button class="exit" type="button" @click=${()=>{this.#B()}}>Выйти</button></div>
      ${t?(0,s.q)`<div class="main">
          <section class="shop" aria-label="Кабинки">${this.#tp(a)}${this.#td(t,a)}</section>
          <aside class="side" aria-label="Зеркало">${this._phone?s.$:(0,s.q)`${(0,q.T)(a.wall())}${(0,q.T)(a.shelf())}`}
            <div class="look"><div class="mirror"><div class="glass"><lg-hero-art .hero=${this.#tl(t,this._try??t.look.pick)} size=${this._ms}></lg-hero-art></div>${(0,q.T)(a.mirrorFrame())}</div>
              ${this.#tc()}</div>
            ${this.#tg(t)}</aside></div>
        ${this.#tf(t)}`:p.C(this.#R)}
      ${this._toast?(0,s.q)`<p class="toast" role="alert">${this._toast}</p>`:s.$}</div>`}}customElements.get("lg-tent-window")||customElements.define("lg-tent-window",t3)},VE(t,a,e){let s={legion:{b:["асс","асса","ассов"],s:["денарий","денария","денариев"],g:["ауреус","ауреуса","ауреусов"]},cats:{b:["чешуйка","чешуйки","чешуек"],s:["серебряная рыбка","серебряные рыбки","серебряных рыбок"],g:["золотая рыбка","золотые рыбки","золотых рыбок"]},monkeys:{b:["ракушка","ракушки","ракушек"],s:["жемчужина","жемчужины","жемчужин"],g:["золотой банан","золотых банана","золотых бананов"]},veggies:{b:["семечко","семечка","семечек"],s:["серебряная горошина","серебряные горошины","серебряных горошин"],g:["золотое зерно","золотых зерна","золотых зёрен"]},"42brothers":{b:["жетон","жетона","жетонов"],s:["серебряная фишка","серебряные фишки","серебряных фишек"],g:["золотой слиток","золотых слитка","золотых слитков"]},cherts:{b:["уголёк","уголька","угольков"],s:["серебряный рожок","серебряных рожка","серебряных рожков"],g:["золотой трезубец","золотых трезубца","золотых трезубцев"]},ugabugi:{b:["камешек","камешка","камешков"],s:["серебряный клык","серебряных клыка","серебряных клыков"],g:["янтарь","янтаря","янтарей"]}};function r(t,a){let e=Math.max(0,Math.floor(Number.isFinite(t)?t:0)),r=[["g",Math.floor(e/1e4)],["s",Math.floor(e/100)%100],["b",e%100]].filter(([,t])=>t>0);r.length||r.push(["b",0]);let l=s[a];return r.map(([t,a])=>{var e;let s,r;return{key:t,n:a,word:(e=l[t],s=a%10,r=a%100,1===s&&11!==r?e[0]:s>=2&&s<=4&&(r<12||r>14)?e[1]:e[2])}})}e.d(a,{},{O:r,V:s,g:(t,a)=>r(t,a).map(t=>`${t.n} ${t.word}`).join(" ")})},iR(t,a,e){var s=e("B");let r=s.H,l=[0,100,95,90,80,70,60,50,40,32,25,20,16,12,9,6],i=[0,4,9,15,22,31,42,56,74,97,125,160,200,250,310,400],o=[0,.5,.5,1,1,1.5,2,2.5,3,3.5,4,5,6,7,8,10],n=[0,5,8,12,20,30,50,80,120,180,260,380,550,800,1100,1500],p=new Set(s.C.slice(0,4)),h={common:200,uncommon:3e3,rare:1e4,epic:4e4,legendary:2e5};function d(t){let a="number"==typeof t.coins?t.coins:0,e=t.price,s=e&&"number"==typeof e.points?e.points:0;return Math.max(1,Math.round(a||s||h[t.rarity]||100))}i.join(","),String(.25),e.d(a,{},{I:function(t){let a=/^aurus_seal_(\d{1,2})$/.exec(t),e=a?Number(a[1]):0/0;return e>=5&&e<=15?e:null},K:function(t,a){let e={};for(let[s,r]of Object.entries(t))e[s]=function(t,a,e){let s=e>0?i[Math.min(15,e)]??0:0;return s&&a>0?Math.round(a*(1+(p.has(t)?s:.25*s)/100)):a}(s,r,a);return e},R:d,S:"Подойди к наковальне в городе",V:"enchant_star",Y:function(t,a,e){let s=t+1,r=l[s]??0;return"seal"===a?100*(void 0!==e&&e>=s):"star"===a?Math.min(100,r+25):r},b:r,c:t=>500*Math.max(1,t-5),d:t=>h[t>=10?"legendary":"epic"],h:function(t,a){let e=a+1;if(!Number.isInteger(a)||e<1||e>15)throw Error(`заточка: нет уровня +${e}`);return Math.max(n[e],Math.round(d(t)*o[e]/100))},i:l,n:t=>`aurus_seal_${t}`,s:"enchant_sphere"})}}]);