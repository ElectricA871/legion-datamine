"use strict";(globalThis.rspackChunklegion_build||=[]).push([[1657],{ft(t,e,a){var s=a("H");class l extends Error{status;retryAfterMs;constructor(t,e,a){super(e),this.name="WindowLoadError",this.status=t,this.retryAfterMs=a}}a.d(e,{},{H:function(t,e){return"down"===t?new l(0,e):new l(429,e,t.retryAfterMs)},L:l,U:class{#t;#e;#a;#s;#l;#r;#i;#o;#n=0;#h=null;#d=null;#p=null;#c=!1;#g=0;#u=!1;#w=null;data;error;loading=!1;loads=0;constructor(t,e){this.#t=t,this.#e=e.load,this.#a=e.pollMs,this.#s=e.bg,this.#l=e.later??s.B,this.#r=e.rand??Math.random,this.#o=e.now??Date.now,this.#i=Math.max(0,e.spreadMs??2e3),t.addController(this)}nudge(){return!this.#u||this.#s.bg?Promise.resolve():(this.#p?this.#c=!0:(this.#f(),this.#p=this.#v().finally(()=>{this.#p=null,this.#c?(this.#c=!1,this.nudge()):this.#b()})),this.#p)}set(t){if(this.data=t,this.#t.requestUpdate(),this.#p){this.#c=!0;return}this.error=void 0,this.#g=0,this.#n=0,this.#b()}push(){this.#u&&!this.#s.bg&&null===this.#d&&(this.#d=this.#l.set(()=>{this.#d=null,this.nudge()},Math.floor(this.#r()*this.#i)))}async #v(){this.loading=!0,this.#t.requestUpdate(),this.loads++;try{this.data=await this.#e(),this.error=void 0,this.#g=0,this.#n=0}catch(e){this.error=e instanceof Error?e:Error(String(e)),this.#g++;let t=this.error instanceof l?this.error.retryAfterMs:void 0;this.#n=void 0!==t&&t>0?this.#o()+t:0}this.loading=!1,this.#t.requestUpdate()}get slowLeftMs(){return this.error?Math.max(0,this.#n-this.#o()):0}get nextMs(){let t=this.error;return t instanceof l&&void 0!==t.retryAfterMs?Math.max(1e3,t.retryAfterMs):this.#g?Math.min(Math.max(6e4,this.#a),this.#a*2**this.#g):this.#a}#b(){this.#k(),this.#u&&!this.#s.bg&&(this.#h=this.#l.set(()=>{this.#h=null,this.nudge()},this.planMs))}get planMs(){let t=this.nextMs,e=Math.round(t*(.8+.4*this.#r())),a=this.error;return a instanceof l&&void 0!==a.retryAfterMs?Math.max(e,t):e}#k(){null!==this.#h&&(this.#l.clear(this.#h),this.#h=null)}#f(){this.#k(),null!==this.#d&&(this.#l.clear(this.#d),this.#d=null)}hostConnected(){this.#u=!0,this.#w=this.#s.watch(t=>{t?this.#f():this.nudge()}),this.nudge()}hostDisconnected(){this.#u=!1,this.#w?.(),this.#w=null,this.#f()}}})},S(t,e,a){a.r(e),a.d(e,{LGAuctionWindow:()=>et});var s=a("K"),l=a("IV"),r=a("jC"),i=a("Y"),o=a("bV"),n=a("ft"),h=a("I0"),d=a("m"),p=a("c"),c=a("xa"),g=a("y");let u=t=>null===t||"object"!=typeof t||Array.isArray(t)?null:t,w=t=>"number"==typeof t&&Number.isSafeInteger(t),f=t=>"string"==typeof t,v=(t,e)=>null===t||e(t);function b(t){if(!Array.isArray(t))return null;let e=[];for(let a of t){let t=u(a);if(!t||!f(t.nick)||!w(t.sum)||!w(t.t))return null;e.push({nick:t.nick,sum:t.sum,t:t.t})}return e}function k(t){let e=u(t);return e&&[e.key,e.lot,e.enh,e.n,e.price,e.bids,e.end].every(w)&&f(e.item)&&f(e.seller)&&v(e.buyout,w)&&"boolean"==typeof e.buyOpen&&"boolean"==typeof e.mine&&"boolean"==typeof e.lead&&(void 0===e.max||w(e.max))?{key:e.key,lot:e.lot,item:e.item,enh:e.enh,n:e.n,price:e.price,buyout:e.buyout,buyOpen:e.buyOpen,bids:e.bids,end:e.end,seller:e.seller,mine:e.mine,lead:e.lead,...void 0===e.max?{}:{max:e.max}}:null}function x(t){let e=u(t);if(!e||!Array.isArray(e.rows)||!v(e.next,f))return null;let a=[];for(let t of e.rows){let e=k(t);if(!e)return null;a.push(e)}let s=null;if(null!==e.my){let t=u(e.my);if(!t||!w(t.lots)||!w(t.bids)||!w(t.held))return null;s={lots:t.lots,bids:t.bids,held:t.held}}return{rows:a,next:e.next,my:s}}var m=a("i"),$=a("P"),M=a("V"),y=a("H");async function H(t,e,a=m.G){let s=await m.a(function(t,e){let a=new URLSearchParams({ch:t,tab:e.tab});for(let t of["slot","rar","role","enh","pmin","pmax","sort","after"]){let s=e[t];void 0!==s&&""!==s&&a.set(t,String(s))}return e.items?.length&&a.set("items",e.items.join(",")),`/api/auction?${a}`}(t,e),x,a);return null===s?"down":s}class Z{#x=null;#m=null;#$=-1;#M=!1;#y=null;#H;#Z;#q;#l;constructor(t,e,a=y.B){this.#Z=t,this.#q=e,this.#l=a,this.#H=[t.on("lot",t=>this.#V(t)),t.onOpen(()=>{this.#m=null,this.#L()})]}watch(t){t!==this.#x&&(this.#C(),this.#x=t,this.#$=-1,this.#L())}pause(){this.#M=!0,this.#C()}resume(){this.#M&&(this.#M=!1,this.#L())}close(){for(let t of(this.#C(),this.#x=null,this.#H))t();this.#H.length=0}#C(){null!==this.#y&&(this.#l.clear(this.#y),this.#y=null),null!==this.#m&&(this.#Z.send({t:"unlot",key:this.#m},"bye"),this.#m=null)}#L(){if(null!==this.#x&&!this.#M&&this.#m!==this.#x){if(this.#Z.send({t:"lot",key:this.#x},"place")){this.#m=this.#x;return}this.#Z.ready&&null===this.#y&&(this.#y=this.#l.set(()=>{this.#y=null,this.#L()},2e3))}}#V(t){let e=this.#x,a=t.v;if(null===e||t.key!==e||"number"!=typeof a||!Number.isFinite(a)||a<this.#$)return;let s=null===t.data||void 0===t.data?null:function(t){let e=u(t);if(!e)return null;let a=b(e.hist);return a&&w(e.price)&&w(e.bids)&&w(e.end)&&w(e.min)&&"boolean"==typeof e.buyOpen&&v(e.lead,f)&&v(e.leadHero,w)&&(void 0===e.done||"sold"===e.done||"unsold"===e.done||"cancel"===e.done)?{price:e.price,bids:e.bids,end:e.end,lead:e.lead,leadHero:e.leadHero,min:e.min,buyOpen:e.buyOpen,hist:a,...e.done?{done:e.done}:{}}:null}(t.data);(null===t.data||void 0===t.data||s)&&(this.#$=a,this.#q(e,s,a))}}var q=a("p"),V=a("R9"),L=a("g3");let C=t=>t.toFixed(1);function _(t){let e=43758.5453*Math.sin(127.1*t+311.7);return e-Math.floor(e)}function S(t,e,a){let s=`M${t} ${a+8}`;for(let a=t;a<e;a+=20)s+="v-8h14v6h-8v-3h4m4 5h6";return s}function j(t,e,a,s,l,r){let i="",o="";for(let n=0;n<s;n++){let h=(100+150/s*n)*Math.PI/180,d=(80-150/s*n)*Math.PI/180,p=n%2?.7:-.7,c=L.V(t+a*Math.cos(h),e+a*Math.sin(h),h+Math.PI/2+p,l,r),g=L.V(t+a*Math.cos(d),e+a*Math.sin(d),d-Math.PI/2-p,l,r);n%2?i+=c+g:o+=c+g}return{a:i,b:o}}let z={id:"legion",cta:"Поднять табличку",motto:"SPQR · ТОРГИ",gavelPivot:[114,60],valance:L.p(t=>{let e=t-22,a=21,s="",l="",r="",i="",o="",n="",h="";for(let t=13;t<2600;t+=26)s+=`M${t} 14V${e+2}`;for(let s=0;s<a;s++){let a=130*s,d=[a+65,t+6],p=`M${a} ${e-8}Q${a+65} ${e+2} ${a+130} ${e-8}V${e-4}Q${d[0]} ${d[1]} ${a} ${e-4}Z`;s%2?r+=p:l+=p,i+=`M${a+14} ${e-2}Q${a+65} ${t-6} ${a+130-14} ${e-2}M${a+30} ${e+1}Q${a+65} ${t-12} ${a+130-30} ${e+1}`,o+=`M${a+6} ${e+1}Q${d[0]} ${d[1]+4} ${a+130-6} ${e+1}`,n+=L.n(a,e-6,4.5),h+=`M${a-3} ${e-2}H${a+3}L${a+4} ${t-1}H${a-4}Z`}return`<svg class="valance" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="body" x="0" y="0" width="2600" height="${e}"></rect><path class="fold" d="${s}"></path>
    <rect class="band" x="0" y="0" width="2600" height="14"></rect><path class="key" d="${S(0,2600,3)}"></path><path class="bl" d="M0 14H2600"></path>
    <path class="swa" d="${l}"></path><path class="swb" d="${r}"></path><path class="sin" d="${i}"></path>
    <path class="fr" d="${o}"></path><path class="tas" d="${h}"></path><path class="knot" d="${n}"></path></svg>`}),drape:L.O(()=>{let t="",e="";for(let e of[11,17,23,29,35])t+=`M${e} 118V600`;for(let t=0;t<6;t++){let a=150+80*t+30*_(t);e+=`M6 ${C(a)}q10 ${C(8+10*_(t+9))} 22 ${C(4+8*_(t+3))}t14 10`}return`<svg class="drape" viewBox="0 0 64 600" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="ent" d="M0 40H64V70H0Z"></path><path class="entl" d="M0 50H64M0 60H64"></path>
    <path class="mar" d="M5 112H41V600H5Z"></path><path class="vein" d="${e}"></path><path class="flute" d="${t}"></path>
    <path class="mar" d="M3 104H43V114H3Z"></path>
    <path class="mar" d="M0 70H46V80H0Z"></path><path class="mar" d="M4 80H42Q44 92 38 98H8Q2 92 4 80Z"></path>
    <path class="vol" d="${L.n(7,90,8)+L.n(39,90,8)}"></path><path class="spi" d="M7 90m-4 0a4 4 0 1 0 4 -4a2 2 0 1 0 2 2M39 90m4 0a4 4 0 1 1 -4 -4a2 2 0 1 1 -2 2"></path>
    <path class="gold" d="M10 100H36"></path>
    <path class="cur" d="M30 0H64V600H18C26 520 40 380 48 276C42 200 34 90 30 0Z"></path><path class="cf" d="M40 0C42 90 50 200 52 276M52 0C52 100 58 200 58 276M50 300C46 400 36 500 28 600M56 300C54 420 48 520 42 600"></path>
    <path class="cord" d="M40 268Q52 262 64 268V282Q52 276 42 282Z"></path><path class="tas" d="M42 282V292M38 292H46L48 318H36Z"></path><path class="tl" d="M40 296V316M44 296V316"></path></svg>`}),wall:L.O(()=>{let t="",e="",a="",s="";for(let e=180;e<=360;e+=15){let a=e*Math.PI/180;t+=`M${C(150+108*Math.cos(a))} ${C(150+108*Math.sin(a))}L${C(150+134*Math.cos(a))} ${C(150+134*Math.sin(a))}`}for(let t=0;t<9;t++){let a=Math.PI+t*Math.PI/9,s=a+Math.PI/18;t%2==0&&(e+=`M150 116L${C(150+74*Math.cos(a))} ${C(116+62*Math.sin(a))}A74 62 0 0 1 ${C(150+74*Math.cos(s+Math.PI/18))} ${C(116+62*Math.sin(s+Math.PI/18))}Z`)}for(let t of[10,17,24,31,269,276,283,290])a+=`M${t} 176V404`;for(let t of[20,280])s+=L.n(t,30,7);let l=j(150,33,15,7,12,3.8),r="";for(let t=186;t<440;t+=34)r+=`M46 ${t}H254`;for(let t=186,e=0;t<430;t+=34,e++)for(let a=42+(e%2?36:72);a<258;a+=72)r+=`M${a} ${t}v34`;return`<svg class="wall" viewBox="0 0 300 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path class="mar2" d="M0 16H300V440H0Z"></path>
    <path class="in" d="M42 440V150A108 108 0 0 1 258 150V440Z"></path><path class="shell" d="${e}"></path><path class="course" d="${r}"></path>
    <path class="ring" d="M16 150A134 134 0 0 1 284 150H258A108 108 0 0 0 42 150Z"></path><path class="joint" d="${t}"></path>
    <path class="mar" d="M0 150H42V440H0ZM258 150H300V440H258Z"></path><path class="flute" d="${a}"></path>
    <path class="mar" d="M-2 150H44V164H-2ZM256 150H302V164H256Z"></path><path class="mar" d="M2 164H40V176H2ZM260 164H298V176H260Z"></path>
    <path class="mar" d="M-2 404H44V418H-2ZM256 404H302V418H256Z"></path><path class="mar" d="M-4 418H46V440H-4ZM254 418H304V440H254Z"></path>
    <path class="gold" d="M2 170H40M260 170H298"></path>
    <path class="ent" d="M0 0H300V18H0Z"></path><path class="key" d="${S(4,296,5)}"></path>
    <path class="mar" d="M132 10H168L162 58H138Z"></path><path class="kl" d="M140 50H160"></path>
    <path class="lfa" d="${l.a}"></path><path class="lfb" d="${l.b}"></path>
    <path class="gold" d="${s}"></path><path class="gem" d="${L.n(150,33,5)}"></path><path class="rose" d="${L.n(20,30,3)+L.n(280,30,3)}"></path></svg>`}),floor:L.O(()=>{let t=[0,16,40,74,118],e=(t,e)=>1300+(e- -320)/438*(t-1300),a="",s="",l="";for(let r=-14;r<14;r++){let i=1300+170*r,o=i+170;for(let n=0;n<t.length-1;n++){let h=t[n],d=t[n+1],p=`M${C(e(i,h))} ${h}L${C(e(o,h))} ${h}L${C(e(o,d))} ${d}L${C(e(i,d))} ${d}Z`;if((r+n)%2)s+=p;else if(a+=p,.6>_(7*r+n)){let t=e(i+40+80*_(r+n),h);l+=`M${C(t)} ${h+2}q${C(10+12*_(r))} ${C((d-h)*.4)} ${C(4+18*_(n+r))} ${d-h-3}`}}}return`<svg class="floor" viewBox="0 0 2600 118" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="ta" d="${a}"></path><path class="tb" d="${s}"></path><path class="vein" d="${l}"></path>
    <path class="sheen" d="M0 16H2600V40H0Z"></path><path class="pl" d="M0 0H2600V6H0Z"></path><path class="gold" d="M0 6H2600"></path></svg>`}),pedestal:L.O(()=>{let t=j(120,56,17,7,12,3.8);return`<svg class="pedestal" viewBox="0 0 240 110" aria-hidden="true">
    <path class="sh" d="M28 104H212L226 110H14Z"></path>
    <path class="mar" d="M40 22H200V92H40Z"></path><path class="shd" d="M178 22H200V92H178Z"></path><path class="frame" d="M52 32H188V82H52Z"></path>
    <path class="lfa" d="${t.a}"></path><path class="lfb" d="${t.b}"></path><path class="gold" d="${L.n(120,56,5)}"></path>
    <path class="vein" d="M46 40q12 8 10 22t8 24M192 30q-8 14 -4 30"></path>
    <path class="mar" d="M16 4H224V16H16Z"></path><path class="mar" d="M24 16H216L210 24H30Z"></path><path class="gold" d="M16 10H224"></path>
    <path class="mar" d="M32 90H208L214 98H26Z"></path><path class="mar" d="M20 98H220V106H20Z"></path></svg>`}),lectern:L.O(()=>{let t="";for(let e=12;e<210;e+=10)t+=`M${e} 30h6v5h-6Z`;let e={a:"",b:""};for(let t=0;t<6;t++)for(let a of[-1,1]){let s=110+a*(14+9.5*t),l=99-.3*t,r=t%2==0,i=L.V(s,l,(a<0?Math.PI:0)+a*(r?-.55:.55),11,3.2);r?e.a+=i:e.b+=i}return`<svg class="lectern" viewBox="0 0 220 120" aria-hidden="true">
    <path class="mar" d="M16 30H204V116H16Z"></path><path class="shd" d="M184 36H204V116H184Z"></path>
    <path class="mar" d="M4 14H216V30H4Z"></path><path class="gold" d="M4 22H216"></path><path class="dent" d="${t}"></path>
    <path class="tab" d="M30 44H190V84H30ZM30 44L14 64L30 84ZM190 44L206 64L190 84Z"></path><path class="tabf" d="M30 44H190V84H30Z"></path><path class="gold" d="${L.n(20,64,2.5)+L.n(200,64,2.5)}"></path>
    <path class="stem" d="M110 100Q80 96 50 100M110 100Q140 96 170 100"></path><path class="lfa" d="${e.a}"></path><path class="lfb" d="${e.b}"></path>
    <path class="gem" d="${L.n(110,100,4.5)}"></path>
    <path class="mar" d="M10 112H210V120H10Z"></path></svg>`}),plate:L.O(()=>{let t=L.V(7,28,-.5,9,2.6)+L.V(7,28,.5,9,2.6)+L.V(213,28,Math.PI+.5,9,2.6)+L.V(213,28,Math.PI-.5,9,2.6);return`<svg class="plate" viewBox="0 0 220 56" aria-hidden="true">
    <path class="pg" d="M20 4H200V52H20ZM20 4L2 28L20 52ZM200 4L218 28L200 52Z"></path>
    <path class="pf" d="M24 10H196V46H24Z"></path><path class="pe" d="M24 10H196V46H24Z"></path>
    <path class="lfa" d="${t}"></path><path class="nail" d="${L.n(13,28,2.4)+L.n(207,28,2.4)}"></path></svg>`}),css:`
    .hall { background: linear-gradient(rgba(0, 0, 0, .34) 0 2px, transparent 2px) 0 0 / 100% 46px,
      conic-gradient(from 270deg at 2px 23px, rgba(0, 0, 0, .34) 0 90deg, transparent 90deg) 0 0 / 120px 46px,
      conic-gradient(from 270deg at 2px 23px, rgba(0, 0, 0, .34) 0 90deg, transparent 90deg) 60px 23px / 120px 46px,
      radial-gradient(ellipse 60% 50% at 30% 30%, rgba(255, 214, 150, .07), transparent 70%),
      repeating-linear-gradient(90deg, var(--gw-auc-wall2) 0 120px, var(--gw-auc-wall) 120px 240px); }

    svg.valance .body { fill: var(--gw-auc-a); } svg.valance .fold { stroke: rgba(0, 0, 0, .28); stroke-width: 6; }
    svg.valance .band { fill: var(--gw-auc-trim); } svg.valance .key { fill: none; stroke: #6b4a14; stroke-width: 2; } svg.valance .bl { stroke: #120c0a; stroke-width: 3; }
    svg.valance .swa { fill: #a3242e; } svg.valance .swb { fill: #7a1622; } svg.valance .swa, svg.valance .swb { stroke: #120c0a; stroke-width: 2.5; stroke-linejoin: round; }
    svg.valance .sin { fill: none; stroke: rgba(0, 0, 0, .3); stroke-width: 2.5; } svg.valance .fr { fill: none; stroke: var(--gw-auc-trim); stroke-width: 5; stroke-dasharray: 2 2.6; }
    svg.valance .tas, svg.valance .knot { fill: var(--gw-auc-trim); stroke: #120c0a; stroke-width: 1.5; }

    svg.drape .mar { fill: #e8dcc4; stroke: #120c0a; stroke-width: 2; } svg.drape .ent { fill: #cfc2a8; stroke: #120c0a; stroke-width: 2; }
    svg.drape .entl { stroke: rgba(0, 0, 0, .25); stroke-width: 2; } svg.drape .flute { stroke: rgba(80, 60, 30, .35); stroke-width: 2.5; }
    svg.drape .vein { fill: none; stroke: rgba(120, 100, 70, .35); stroke-width: 1.2; }
    svg.drape .vol { fill: #e8dcc4; stroke: #120c0a; stroke-width: 2; } svg.drape .spi { fill: none; stroke: #8a7656; stroke-width: 1.5; }
    svg.drape .gold { stroke: var(--gw-auc-trim); stroke-width: 3; }
    svg.drape .cur { fill: var(--gw-auc-a); stroke: #120c0a; stroke-width: 2.5; } svg.drape .cf { fill: none; stroke: rgba(0, 0, 0, .3); stroke-width: 3; }
    svg.drape .cord, svg.drape .tas { fill: var(--gw-auc-trim); stroke: #120c0a; stroke-width: 1.8; stroke-linejoin: round; } svg.drape .tl { stroke: #8a6420; stroke-width: 1.2; }

    svg.wall .mar, svg.wall .ring { fill: #e8dcc4; stroke: #120c0a; stroke-width: 2.5; stroke-linejoin: round; } svg.wall .mar2 { fill: #cfc2a8; }
    svg.wall .in { fill: var(--gw-auc-stage); stroke: #120c0a; stroke-width: 3; } svg.wall .shell { fill: rgba(255, 230, 190, .045); }
    svg.wall .joint { stroke: #8a7656; stroke-width: 1.8; } svg.wall .flute { stroke: rgba(80, 60, 30, .35); stroke-width: 2.5; }
    svg.wall .ent { fill: #cfc2a8; stroke: #120c0a; stroke-width: 2.5; } svg.wall .key { fill: none; stroke: #8a6420; stroke-width: 2; }
    svg.wall .gold { fill: var(--gw-auc-trim); stroke: var(--gw-auc-trim); stroke-width: 3; } svg.wall .rose { fill: #a8812e; }
    svg.wall .course { fill: none; stroke: rgba(255, 230, 190, .05); stroke-width: 2; } svg.wall .kl { stroke: #8a7656; stroke-width: 1.5; }
    svg.wall .gem { fill: var(--gw-auc-a); stroke: #120c0a; stroke-width: 1.5; }
    svg.wall .lfa { fill: #e0bd62; } svg.wall .lfb { fill: #b88f2e; } svg.wall .lfa, svg.wall .lfb { stroke: #120c0a; stroke-width: 1.2; }

    svg.floor .ta { fill: #4a3f35; } svg.floor .tb { fill: #2c241f; } svg.floor .ta, svg.floor .tb { stroke: rgba(0, 0, 0, .45); stroke-width: 1.5; }
    svg.floor .vein { fill: none; stroke: rgba(255, 240, 210, .14); stroke-width: 1.5; } svg.floor .sheen { fill: rgba(255, 220, 160, .05); }
    svg.floor .pl { fill: #120c0a; } svg.floor .gold { stroke: var(--gw-auc-trim); stroke-width: 2; }

    svg.pedestal .mar { fill: #e8dcc4; stroke: #120c0a; stroke-width: 2.5; stroke-linejoin: round; } svg.pedestal .shd { fill: rgba(80, 60, 30, .18); }
    svg.pedestal .frame { fill: none; stroke: var(--gw-auc-trim); stroke-width: 2.5; } svg.pedestal .vein { fill: none; stroke: rgba(120, 100, 70, .4); stroke-width: 1.2; }
    svg.pedestal .lfa { fill: #e0bd62; } svg.pedestal .lfb { fill: #b88f2e; } svg.pedestal .lfa, svg.pedestal .lfb { stroke: #120c0a; stroke-width: 1.2; }
    svg.pedestal .gold { fill: var(--gw-auc-a); stroke: #120c0a; stroke-width: 1.5; } svg.pedestal .sh { fill: rgba(0, 0, 0, .4); }

    svg.lectern .mar { fill: #e8dcc4; stroke: #120c0a; stroke-width: 2.5; stroke-linejoin: round; } svg.lectern .shd { fill: rgba(80, 60, 30, .16); }
    svg.lectern .gold { fill: var(--gw-auc-trim); stroke: var(--gw-auc-trim); stroke-width: 3; } svg.lectern .dent { fill: #cfc2a8; stroke: #120c0a; stroke-width: 1.2; }
    svg.lectern .tab { fill: var(--gw-auc-trim); stroke: #120c0a; stroke-width: 2.5; stroke-linejoin: round; } svg.lectern .tabf { fill: var(--gw-auc-lectern); stroke: #8a6420; stroke-width: 1.5; }
    svg.lectern .stem { fill: none; stroke: #8a6420; stroke-width: 2; }
    svg.lectern .lfa { fill: #e0bd62; } svg.lectern .lfb { fill: #b88f2e; } svg.lectern .lfa, svg.lectern .lfb { stroke: #120c0a; stroke-width: 1.1; }
    svg.lectern .gem { fill: var(--gw-auc-a); stroke: #120c0a; stroke-width: 1.5; }

    svg.plate .pg { fill: var(--gw-auc-trim); stroke: #120c0a; stroke-width: 2.5; stroke-linejoin: round; } svg.plate .pf { fill: var(--gw-auc-plate); }
    svg.plate .pe { fill: none; stroke: #8a6420; stroke-width: 1.5; } svg.plate .lfa { fill: #5b7a30; stroke: #120c0a; stroke-width: 1; } svg.plate .nail { fill: #8a6420; }
  `},P=t=>t.toFixed(1);function A(t,e,a,s=0){let l=(l,r)=>`M${P(t+(l*Math.cos(s)-r*Math.sin(s))*a)} ${P(e+(l*Math.sin(s)+r*Math.cos(s))*a)}h0`;return{pad:l(0,2),toe:l(-6,-3.5)+l(-2.2,-7)+l(2.2,-7)+l(6,-3.5)}}function O(t){let e="",a="";for(let[s,l,r,i]of t){let t=A(s,l,r,i);e+=t.pad,a+=t.toe}return{pad:e,toe:a}}let B=t=>`<path class="pad" d="${t.pad}"></path><path class="toe" d="${t.toe}"></path>`;function U(t,e,a,s,l){let r="";for(let l=0;l<s;l++){let i=l/s*Math.PI*2;r+=L.n(+P(t+Math.cos(i)*a*.62),+P(e+Math.sin(i)*a*.62),+P(.42*a))}let i=s=>`M${t+2*s} ${e+.4*a}L${t+s*(.5*a+4)} ${e+l}L${t+s*a*.5-s} ${e+l-6}L${t+s*(.5*a-6)} ${e+l}L${t+8*s} ${e+.4*a}Z`;return{pet:r,disc:L.n(t,e,.46*a),tails:i(-1)+i(1)}}let R={id:"cats",cta:"Поднять лапку",motto:"Лучший лот выставки",gavelPivot:[114,60],valance:L.p(t=>{let e=t-22,a="",s="",l="",r="",i=[];for(let t=-e;t<2600+e;t+=36)a+=`M${t} 0l${e} ${e}m0 ${-e}l${-e} ${e}`;for(let t=0;t<=2600;t+=36)for(let a=18;a<e;a+=36)s+=`M${t+18} ${a}h0`;for(let a=0,s=0;s<2600;a++,s+=40){let o=`M${s+3} ${e}H${s+37}V${t-4}L${s+20} ${t-12}L${s+3} ${t-4}Z`;a%2?r+=o:(l+=o,i.push([s+20,e+8,.55]))}return`<svg class="valance" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="ta" d="${l}"></path><path class="tb" d="${r}"></path>${B(O(i))}
    <rect class="vel" x="0" y="0" width="2600" height="${e}"></rect><path class="st" d="${a}"></path><path class="btn" d="${s}"></path>
    <path class="cord" d="M0 ${e}H2600"></path><path class="cord2" d="M0 ${e}H2600"></path></svg>`}),drape:L.O(()=>{let t=U(44,262,18,10,44);return`<svg class="drape" viewBox="0 0 64 600" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="vel" d="M0 0H64V600H6C18 500 36 380 44 266C36 170 20 80 0 0Z"></path><path class="vel2" d="M0 0C20 80 36 170 44 266C36 380 18 500 6 600H0Z"></path>
    <path class="st" d="M16 0C30 90 40 180 48 262M32 0C42 90 52 180 54 262M48 0C54 100 60 180 60 262M54 280C50 400 40 500 30 600M60 290C58 400 54 500 50 600"></path>
    <path class="edge" d="M64 0V600"></path>
    <path class="rt" d="${t.tails}"></path><path class="rp" d="${t.pet}"></path><path class="rd" d="${t.disc}"></path><path class="rp2" d="${L.n(44,262,4)}"></path></svg>`}),wall:L.O(()=>{let t=U(150,40,22,12,40),e=O([[22,200,1,-.2],[22,260,1,.2],[22,320,1,-.2],[22,380,1,.2],[278,230,1,.2],[278,290,1,-.2],[278,350,1,.2],[278,410,1,-.2]]);return`<svg class="wall" viewBox="0 0 300 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path class="fr" d="M8 440V120C8 92 18 72 34 62L30 6L86 40C106 34 128 32 150 32C172 32 194 34 214 40L270 6L266 62C282 72 292 92 292 120V440Z"></path><path class="ear" d="M38 20L42 60L72 42ZM262 20L258 60L228 42Z"></path>
    <path class="in" d="M36 440V128C36 104 46 86 64 78L60 44L98 66C114 62 132 60 150 60C168 60 186 62 202 66L240 44L236 78C254 86 264 104 264 128V440Z"></path><path class="st" d="M22 440V124C22 98 32 80 48 70M278 440V124C278 98 268 80 252 70M100 50C116 47 133 46 150 46C167 46 184 47 200 50"></path>
    <path class="wh" d="M10 140L32 146M10 152L32 152M10 164L32 158M290 140L268 146M290 152L268 152M290 164L268 158"></path>${B(e)}
    <path class="rt" d="${t.tails}"></path><path class="rp" d="${t.pet}"></path><path class="rd" d="${t.disc}"></path>
    <text class="one" x="150" y="47" text-anchor="middle">1</text></svg>`}),floor:L.O(()=>{let t="",e=[];for(let e=-40;e<2640;e+=80)t+=`M${e} 70l40 -24l40 24l-40 24Z`;for(let t=0,a=60;a<2600;t++,a+=70)e.push([a,t%2?98:84,1.1,Math.PI/2]);return`<svg class="floor" viewBox="0 0 2600 118" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="cp" x="0" y="0" width="2600" height="118"></rect><path class="dia" d="${t}"></path>
    <path class="run" d="M0 0H2600V22H0Z"></path><path class="st" d="M0 6H2600M0 17H2600"></path><path class="edge" d="M0 22H2600"></path>
    ${B(O(e))}</svg>`}),pedestal:L.O(()=>`<svg class="pedestal" viewBox="0 0 240 110" aria-hidden="true">
    <path class="sh" d="M44 104H196L210 110H30Z"></path>
    <path class="cr" d="M52 30H188L182 98H58Z"></path><path class="crs" d="M164 30H188L182 98H160Z"></path>
    <path class="rib" d="M54 52H186L185 66H55Z"></path><path class="st2" d="M56 55H184M56 63H184"></path>
    <path class="cr" d="M44 94H196V106H44Z"></path>
    <path class="tas" d="M22 14L14 30H28ZM218 14L226 30H212Z"></path><path class="cord" d="M22 10V16M218 10V16"></path>
    <path class="vel" d="M24 8C40 2 80 6 120 6C160 6 200 2 216 8C226 14 226 26 216 30C200 36 160 32 120 32C80 32 40 36 24 30C14 26 14 14 24 8Z"></path>
    <path class="st" d="M60 8C64 16 64 24 60 32M120 6V32M180 8C176 16 176 24 180 32M24 19C60 16 90 22 120 19C150 22 180 16 216 19"></path>
    <path class="btn" d="M90 19h0M150 19h0"></path></svg>`),lectern:L.O(()=>{let t="M14 92";for(let e=14;e<206;e+=16)t+=`Q${e+8} 104 ${e+16} 92`;let e=U(22,21,11,9,19);return`<svg class="lectern" viewBox="0 0 220 120" aria-hidden="true">
    <path class="body" d="M14 28H206V92H14Z"></path><path class="sk" d="${t}V116H14Z"></path><path class="st" d="M18 96H202"></path>
    <path class="top" d="M6 16C6 12 10 10 14 10H206C210 10 214 12 214 16V30H6Z"></path><path class="st" d="M10 22H210"></path>
    <path class="pl" d="M30 44H190V84H30Z"></path><path class="plb" d="M25 39H195V89H25Z"></path>
    <path class="yt" d="M200 96C206 88 200 80 208 70"></path><path class="yarn" d="${L.n(204,106,11)}"></path><path class="yl" d="M195 102C200 108 208 112 214 110M194 108C200 114 208 116 212 116M198 96C204 100 210 104 214 102"></path>
    <path class="rt" d="${e.tails}"></path><path class="rp" d="${e.pet}"></path><path class="rd" d="${e.disc}"></path>
    ${B(A(110,104,.9))}</svg>`}),plate:L.O(()=>`<svg class="plate" viewBox="0 0 220 56" aria-hidden="true">
    <path class="ear" d="M28 10L34 1L48 8ZM192 10L186 1L172 8Z"></path>
    <path class="lb" d="M14 10C14 6 18 4 22 4H198C202 4 206 6 206 10V46C206 50 202 52 198 52H22C18 52 14 50 14 46Z"></path>
    <path class="pf" d="M24 10H196V46H24Z"></path><path class="st" d="M20 8H200V48H20Z"></path>
    <path class="clip" d="M100 0H120V10H100Z"></path><path class="clipl" d="M104 3H116"></path>
    ${B(O([[18,29,.5],[202,29,.5]]))}</svg>`),css:`
    .hall { background: radial-gradient(circle, rgba(255, 207, 106, .07) 0 2px, transparent 2.5px) 0 0 / 40px 40px,
      repeating-linear-gradient(90deg, var(--gw-auc-wall2) 0 40px, var(--gw-auc-wall) 40px 80px),
      var(--gw-auc-wall); }

    svg.valance .vel { fill: var(--gw-auc-a); } svg.valance .st { stroke: rgba(255, 233, 201, .35); stroke-width: 1.4; stroke-dasharray: 4 3; }
    svg.valance .btn { stroke: #f0c8dc; stroke-width: 5; stroke-linecap: round; }
    svg.valance .cord { stroke: #2b1d18; stroke-width: 7; } svg.valance .cord2 { stroke: var(--gw-auc-trim); stroke-width: 4; stroke-dasharray: 5 2; }
    svg.valance .ta { fill: #f7eadf; } svg.valance .tb { fill: #8e4a7e; } svg.valance .ta, svg.valance .tb { stroke: #2b1d18; stroke-width: 2; stroke-linejoin: round; }
    svg.valance .pad, svg.valance .toe { stroke: #ff8fa3; stroke-linecap: round; } svg.valance .pad { stroke-width: 5; } svg.valance .toe { stroke-width: 2.2; }

    svg.drape .vel { fill: var(--gw-auc-a); } svg.drape .vel2 { fill: #5a2650; } svg.drape .edge { stroke: #2b1d18; stroke-width: 3; }
    svg.drape .st { fill: none; stroke: rgba(255, 233, 201, .3); stroke-width: 1.4; stroke-dasharray: 4 3; }
    svg.drape .rt { fill: #ff8fa3; } svg.drape .rp { fill: var(--gw-auc-trim); } svg.drape .rd { fill: #f7eadf; } svg.drape .rp2 { fill: #ff8fa3; }
    svg.drape .rt, svg.drape .rp, svg.drape .rd, svg.drape .rp2 { stroke: #2b1d18; stroke-width: 1.8; stroke-linejoin: round; }

    svg.wall .fr { fill: #f7eadf; stroke: #2b1d18; stroke-width: 3.5; stroke-linejoin: round; } svg.wall .ear { fill: #ff8fa3; }
    svg.wall .in { fill: var(--gw-auc-stage); stroke: #2b1d18; stroke-width: 3; stroke-linejoin: round; }
    svg.wall .st { fill: none; stroke: #c9a2b4; stroke-width: 1.6; stroke-dasharray: 5 4; } svg.wall .wh { stroke: #2b1d18; stroke-width: 2; stroke-linecap: round; }
    svg.wall .pad, svg.wall .toe { stroke: #c9a2b4; stroke-linecap: round; } svg.wall .pad { stroke-width: 9; } svg.wall .toe { stroke-width: 4; }
    svg.wall .rt { fill: #8e4a7e; } svg.wall .rp { fill: var(--gw-auc-trim); } svg.wall .rd { fill: #f7eadf; }
    svg.wall .rt, svg.wall .rp, svg.wall .rd { stroke: #2b1d18; stroke-width: 2; stroke-linejoin: round; }
    svg.wall .one { fill: #5a2650; font: 700 15px/1 Unbounded, 'Golos Text', sans-serif; }

    svg.floor .cp { fill: var(--gw-auc-floor); } svg.floor .dia { fill: rgba(255, 233, 201, .06); stroke: rgba(255, 233, 201, .1); stroke-width: 1.5; }
    svg.floor .run { fill: #e5cfc0; } svg.floor .st { stroke: #a8869a; stroke-width: 1.4; stroke-dasharray: 5 4; } svg.floor .edge { stroke: #2b1d18; stroke-width: 3; }
    svg.floor .pad, svg.floor .toe { stroke: rgba(255, 143, 163, .22); stroke-linecap: round; } svg.floor .pad { stroke-width: 10; } svg.floor .toe { stroke-width: 4.4; }

    svg.pedestal .vel { fill: var(--gw-auc-a); stroke: #2b1d18; stroke-width: 2.5; } svg.pedestal .st { fill: none; stroke: rgba(255, 233, 201, .4); stroke-width: 1.3; stroke-dasharray: 4 3; }
    svg.pedestal .btn { stroke: var(--gw-auc-trim); stroke-width: 6; stroke-linecap: round; }
    svg.pedestal .tas { fill: var(--gw-auc-trim); stroke: #2b1d18; stroke-width: 1.5; stroke-linejoin: round; } svg.pedestal .cord { stroke: var(--gw-auc-trim); stroke-width: 2.5; }
    svg.pedestal .cr { fill: #f7eadf; stroke: #2b1d18; stroke-width: 2.5; stroke-linejoin: round; } svg.pedestal .crs { fill: rgba(90, 38, 80, .14); }
    svg.pedestal .rib { fill: #ff8fa3; stroke: #2b1d18; stroke-width: 2; } svg.pedestal .st2 { stroke: #fff1e4; stroke-width: 1.2; stroke-dasharray: 3 3; }
    svg.pedestal .sh { fill: rgba(0, 0, 0, .35); }

    svg.lectern .body, svg.lectern .top { fill: #f7eadf; stroke: #2b1d18; stroke-width: 2.5; stroke-linejoin: round; } svg.lectern .sk { fill: #e5cfc0; stroke: #2b1d18; stroke-width: 2.5; stroke-linejoin: round; }
    svg.lectern .st { stroke: #c9a2b4; stroke-width: 1.4; stroke-dasharray: 4 3; }
    svg.lectern .pl { fill: var(--gw-auc-lectern); stroke: #8e4a7e; stroke-width: 2.5; } svg.lectern .plb { fill: none; stroke: var(--gw-auc-trim); stroke-width: 1.5; }
    svg.lectern .yarn { fill: #ff8fa3; stroke: #2b1d18; stroke-width: 2; } svg.lectern .yl, svg.lectern .yt { fill: none; stroke: #c45a72; stroke-width: 1.5; stroke-linecap: round; }
    svg.lectern .yt { stroke: #ff8fa3; stroke-width: 2; }
    svg.lectern .rt { fill: #8e4a7e; } svg.lectern .rp { fill: var(--gw-auc-trim); } svg.lectern .rd { fill: #f7eadf; }
    svg.lectern .rt, svg.lectern .rp, svg.lectern .rd { stroke: #2b1d18; stroke-width: 1.6; stroke-linejoin: round; } svg.lectern .pad, svg.lectern .toe { stroke: #8e4a7e; stroke-linecap: round; } svg.lectern .pad { stroke-width: 8; } svg.lectern .toe { stroke-width: 3.6; }

    svg.plate .lb { fill: #e5cfc0; stroke: #2b1d18; stroke-width: 2.5; } svg.plate .pf { fill: var(--gw-auc-plate); } svg.plate .st { fill: none; stroke: #c9a2b4; stroke-width: 1.3; stroke-dasharray: 4 3; }
    svg.plate .ear { fill: #e5cfc0; stroke: #2b1d18; stroke-width: 2; stroke-linejoin: round; }
    svg.plate .clip { fill: var(--gw-auc-trim); stroke: #2b1d18; stroke-width: 2; } svg.plate .clipl { stroke: #a8812e; stroke-width: 1.5; } svg.plate .pad, svg.plate .toe { stroke: #ff8fa3; stroke-linecap: round; } svg.plate .pad { stroke-width: 4.5; } svg.plate .toe { stroke-width: 2; }
  `},Y=t=>t.toFixed(1);function I(t){let e=43758.5453*Math.sin(127.1*t+311.7);return e-Math.floor(e)}let E=t=>t.map(([t,e])=>`M${t} ${e}h0`).join("");function T(t,e,a,s){let l=[[-3,0],[-7,16],[2,28],[9,31],[8,27],[4,17],[3,0]],r="",i="";for(let o=0;o<a;o++){let n=-.95+1.9*o/Math.max(1,a-1),h=Math.cos(n),d=Math.sin(n),p=n<0?-1:1,c=([a,l])=>`${Y(t+(p*a*h+l*d)*s)} ${Y(e+4*s+(-p*a*d+l*h)*s)}`;r+=`M${c(l[0])}Q${c(l[1])} ${c(l[2])}Q${c(l[3])} ${c(l[4])}Q${c(l[5])} ${c(l[6])}Z`,i+=`M${c([8.5,30])}h0`}return{fr:r,tip:i,stem:`M${t} ${Y(e-4*s)}V${Y(e+5*s)}`}}let D=t=>`<path class="stem" d="${t.stem}"></path><path class="ban" d="${t.fr}"></path><path class="tip" d="${t.tip}"></path>`;function F(t,e,a,s){let l="";for(let r=e+14;r<e+s-10;r+=14)l+=`M${t+10} ${r}H${t+a-10}`;return{box:`M${t} ${e}h${a}v${s}h${-a}Z`,slat:l,brace:`M${t+10} ${e+s-10}L${t+a-10} ${e+10}`,nail:E([[t+5,e+5],[t+a-5,e+5],[t+5,e+s-5],[t+a-5,e+s-5]])}}let Q={id:"monkeys",cta:"Хлоп по ящику!",motto:"БАНАНЫ · ЛОТЫ",gavelPivot:[114,64],valance:L.p(t=>{let e=t-22,a=`M0 ${e}`,s="",l="",r="",i="",o=[];for(let t=0;t<=2600;t+=10)a+=`L${t+5} ${Y(e+10+6*I(t))}L${t+10} ${Y(e+4+4*I(t+1))}`;for(let t=3;t<2600;t+=9).4>I(3*t)&&(s+=`M${t} ${Y(e+10)}l${Y(4*I(t)-2)} ${Y(4+6*I(t+5))}`);for(let t=18;t<e+6;t+=5)l+=`M0 ${t}H2600`;for(let t=40;t<2600;t+=120)r+=`M${t-8} 12q8 14 16 0`,o.push([t,7]);for(let t=100;t<2600;t+=240)i+=`M${t} ${e-12}l3 7h7l-6 4l2 7l-6 -4l-6 4l2 -7l-6 -4h7Z`;for(let t=18;t<2600;t+=60)o.push([t,7]);return`<svg class="valance" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="sack" d="${a}V0H0Z"></path><path class="weave" d="${l}"></path><path class="th" d="${s}"></path>
    <path class="star" d="${i}"></path>
    <rect class="beam" x="0" y="0" width="2600" height="14"></rect><path class="grain" d="M0 5H2600M0 10H2600"></path>
    <path class="rope" d="${r}"></path><path class="nail" d="${E(o)}"></path></svg>`}),drape:L.O(()=>{let t="";for(let e=4;e<600;e+=6)t+=`M14 ${e}H64`;return`<svg class="drape" viewBox="0 0 64 600" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="sack" d="M14 0H64V600H24C34 500 48 380 50 270C46 180 30 90 14 0Z"></path><path class="sack2" d="M14 0C30 90 46 180 50 270C48 380 34 500 24 600H14Z"></path>
    <path class="weave" d="${t}"></path><path class="fold" d="M30 0C40 90 52 190 56 266M46 0C52 90 58 190 60 266M56 286C54 400 46 500 40 600"></path>
    <path class="patch" d="M38 380l16 -2l2 20l-16 2Z"></path><path class="stitch" d="M38 380l16 -2l2 20l-16 2Z"></path>
    <path class="post" d="M0 0H14V600H0Z"></path><path class="grain" d="M5 0V600M10 40V200M9 300V520"></path><path class="nail" d="${E([[7,90],[7,240],[7,400],[7,560]])}"></path>
    <path class="rope" d="M12 262C30 256 50 258 64 264M12 274C30 270 50 272 64 278"></path><path class="knot" d="${L.n(50,270,7)}"></path>
    <path class="rope2" d="M46 276C44 290 48 300 44 314M54 276C58 292 54 304 58 316"></path></svg>`}),wall:L.O(()=>{let t=[F(0,160,44,92),F(0,252,44,94),F(0,346,44,94),F(256,120,44,96),F(256,216,44,112),F(256,328,44,112)],e=e=>t.map(t=>t[e]).join(""),a=T(34,66,7,1.15);return`<svg class="wall" viewBox="0 0 300 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path class="in" d="M40 440V40H260V440Z"></path><path class="board" d="M44 190H256M44 280H256M44 370H256"></path>
    <path class="crate" d="${e("box")}"></path><path class="slat" d="${e("slat")}"></path><path class="brace" d="${e("brace")}"></path><path class="nail" d="${e("nail")}"></path>
    <text class="sten" x="22" y="210" text-anchor="middle" transform="rotate(-90 22 210)">БАНАНЫ</text>
    <text class="sten" x="278" y="276" text-anchor="middle" transform="rotate(90 278 276)">ЛОТЫ</text>
    <path class="beam" d="M-4 26H304V48H-4Z"></path><path class="grain" d="M-4 34H304M-4 41H120M180 41H304"></path><path class="nail" d="${E([[8,37],[292,37],[150,37]])}"></path>
    <path class="wire" d="M150 48V62M36 48V64"></path><path class="hook" d="M36 48v10q0 6 -5 6"></path>
    <path class="shade" d="M136 62H164L178 84H122Z"></path><path class="bulb" d="${L.n(150,88,6)}"></path><path class="rays" d="M150 100v8M136 98l-5 6M164 98l5 6"></path>
    ${D(a)}</svg>`}),floor:L.O(()=>{let t=[0,22,48,80,118],e="",a="",s="",l=[];for(let a=0;a<t.length-1;a++){let r=t[a],i=t[a+1],o=180+40*a;for(let t=a%2*o/2;t<2600;t+=o)e+=`M${Y(t)} ${r}V${i}`,l.push([Math.round(t+8),Math.round((r+i)/2)],[Math.round(t-8),Math.round((r+i)/2)]);for(let t=40;t<2600;t+=260)s+=`M${t+30*a} ${Y(r+(i-r)*.4)}q40 -3 80 0t80 0`}for(let t=0;t<70;t++){let e=2600*I(t),s=26+86*I(t+99),l=3*I(t+7);a+=`M${Y(e)} ${Y(s)}l${Y(16*Math.cos(l))} ${Y(4*Math.sin(l))}`}return`<svg class="floor" viewBox="0 0 2600 118" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="pl" x="0" y="0" width="2600" height="118"></rect><path class="pl2" d="M0 22H2600V48H0ZM0 80H2600V118H0Z"></path>
    <path class="seam" d="M0 ${t.slice(1,-1).join("H2600M0 ")}H2600${e}"></path><path class="grain" d="${s}"></path>
    <path class="nail" d="${E(l)}"></path><path class="straw" d="${a}"></path>
    <path class="edge" d="M0 2H2600"></path>
    <path class="peel" d="M1700 92c-6 -10 -2 -18 4 -20c-2 6 0 12 4 14c2 -8 8 -12 14 -10c-4 4 -6 10 -4 16c6 -2 12 0 14 6c-10 2 -22 2 -32 -6Z"></path></svg>`}),pedestal:L.O(()=>{let t=F(30,18,180,86),e="";for(let t=0;t<26;t++){let a=34+172*I(t+40),s=-Math.PI/2+(I(t+3)-.5)*1.6;e+=`M${Y(a)} 18l${Y(14*Math.cos(s))} ${Y(12*Math.sin(s))}`}return`<svg class="pedestal" viewBox="0 0 240 110" aria-hidden="true">
    <path class="sh" d="M30 104H210L222 110H18Z"></path>
    <path class="crate" d="${t.box}"></path><path class="slat" d="${t.slat}"></path><path class="brace" d="${t.brace}"></path><path class="nail" d="${t.nail}"></path>
    <path class="lid" d="M22 8H218V20H22Z"></path><path class="grain" d="M22 14H218"></path><path class="nail" d="${E([[30,14],[210,14],[120,14]])}"></path>
    <path class="straw" d="${e}"></path><path class="tag" d="M150 56h44v22h-44Z"></path><text class="sten" x="172" y="72" text-anchor="middle">ЛОТ</text></svg>`}),lectern:L.O(()=>{let t=F(8,26,102,90),e=F(110,26,102,90),a=T(186,2,5,.62);return`<svg class="lectern" viewBox="0 0 220 120" aria-hidden="true">
    <path class="crate" d="${t.box+e.box}"></path><path class="slat" d="${t.slat+e.slat}"></path><path class="brace" d="${t.brace+e.brace}"></path><path class="nail" d="${t.nail+e.nail}"></path>
    <path class="lid" d="M2 16H218V28H2Z"></path><path class="grain" d="M2 22H218"></path>
    <path class="plank" d="M26 42H194V86H26Z"></path><path class="pf" d="M30 44H190V84H30Z"></path><path class="nail" d="${E([[28,46],[192,46],[28,82],[192,82]])}"></path>
    ${D(a)}</svg>`}),plate:L.O(()=>`<svg class="plate" viewBox="0 0 220 56" aria-hidden="true">
    <path class="rope" d="M30 0V8M190 0V8"></path>
    <path class="plank" d="M8 6L212 4L214 52L6 54Z"></path><path class="pf" d="M24 10H196V46H24Z"></path>
    <path class="nail" d="${E([[16,12],[204,11],[16,46],[204,46]])}"></path><path class="crack" d="M196 30l8 4l-4 6"></path></svg>`),css:`
    /* the number font is wide: the clock \xab2 ч 39 мин\xbb gets a smaller size to stay on one line (stage.ts) */
    .hall { --auc-clock-k: 11cqi; }
    .hall { background: linear-gradient(rgba(0, 0, 0, .45) 0 3px, transparent 3px) 0 0 / 100% 38px,
      radial-gradient(circle, rgba(200, 200, 180, .5) 0 1.6px, transparent 2px) 10px 18px / 140px 38px,
      repeating-linear-gradient(90deg, transparent 0 220px, rgba(0, 0, 0, .3) 220px 223px),
      linear-gradient(rgba(255, 216, 77, .05), transparent 50%),
      repeating-linear-gradient(0deg, var(--gw-auc-wall2) 0 38px, var(--gw-auc-wall) 38px 76px); }

    svg.valance .sack { fill: var(--gw-auc-a); stroke: #2a1a12; stroke-width: 2.5; stroke-linejoin: round; } svg.valance .weave { stroke: rgba(60, 40, 20, .18); stroke-width: 1.5; }
    svg.valance .th { fill: none; stroke: #8f7448; stroke-width: 1.5; } svg.valance .star { fill: rgba(42, 26, 18, .35); }
    svg.valance .beam { fill: #6b4a26; } svg.valance .grain { stroke: rgba(0, 0, 0, .3); stroke-width: 1.5; }
    svg.valance .rope { fill: none; stroke: #d8b878; stroke-width: 3.5; stroke-dasharray: 3 1.5; } svg.valance .nail { stroke: #b8b4a4; stroke-width: 4; stroke-linecap: round; }

    svg.drape .sack { fill: var(--gw-auc-a); } svg.drape .sack2 { fill: #8f7448; } svg.drape .weave { stroke: rgba(60, 40, 20, .16); stroke-width: 1.5; }
    svg.drape .fold { fill: none; stroke: rgba(0, 0, 0, .25); stroke-width: 3; } svg.drape .patch { fill: #c9a66b; } svg.drape .stitch { fill: none; stroke: #2a1a12; stroke-width: 1.5; stroke-dasharray: 3 2; }
    svg.drape .post { fill: #6b4a26; stroke: #2a1a12; stroke-width: 2.5; } svg.drape .grain { stroke: rgba(0, 0, 0, .3); stroke-width: 1.5; }
    svg.drape .nail { stroke: #b8b4a4; stroke-width: 4; stroke-linecap: round; }
    svg.drape .rope, svg.drape .rope2 { fill: none; stroke: #d8b878; stroke-width: 5; stroke-dasharray: 4 1.5; } svg.drape .knot { fill: #d8b878; stroke: #2a1a12; stroke-width: 2; }

    svg.wall .in { fill: var(--gw-auc-stage); } svg.wall .board { stroke: rgba(255, 216, 160, .05); stroke-width: 3; }
    svg.wall .crate, svg.pedestal .crate, svg.lectern .crate { fill: #a07a48; stroke: #2a1a12; stroke-width: 2.5; }
    svg.wall .slat, svg.pedestal .slat, svg.lectern .slat { stroke: rgba(42, 26, 18, .45); stroke-width: 2; }
    svg.wall .brace, svg.pedestal .brace, svg.lectern .brace { stroke: #7a5a30; stroke-width: 8; } svg.wall .nail, svg.pedestal .nail, svg.lectern .nail { stroke: #b8b4a4; stroke-width: 4; stroke-linecap: round; }
    svg.wall .sten, svg.pedestal .sten { fill: rgba(42, 26, 18, .7); font: 400 13px/1 'Rubik Mono One', 'Golos Text', sans-serif; letter-spacing: 1px; }
    svg.wall .beam { fill: #6b4a26; stroke: #2a1a12; stroke-width: 2.5; } svg.wall .grain, svg.pedestal .grain, svg.lectern .grain { stroke: rgba(0, 0, 0, .3); stroke-width: 1.5; }
    svg.wall .wire, svg.wall .hook { fill: none; stroke: #2a1a12; stroke-width: 2.5; }
    svg.wall .shade { fill: #4f6a3a; stroke: #2a1a12; stroke-width: 2.5; stroke-linejoin: round; } svg.wall .bulb { fill: #ffe9a0; } svg.wall .rays { stroke: rgba(255, 233, 160, .5); stroke-width: 2.5; stroke-linecap: round; }
    svg.wall .ban, svg.lectern .ban { fill: var(--gw-auc-trim); stroke: #2a1a12; stroke-width: 1.8; stroke-linejoin: round; }
    svg.wall .tip, svg.lectern .tip { stroke: #4a3420; stroke-width: 3.5; stroke-linecap: round; } svg.wall .stem, svg.lectern .stem { stroke: #6b5a20; stroke-width: 4; stroke-linecap: round; }

    svg.floor .pl { fill: var(--gw-auc-floor); } svg.floor .pl2 { fill: rgba(255, 220, 160, .05); } svg.floor .seam { fill: none; stroke: #2a1a12; stroke-width: 2.5; }
    svg.floor .grain { fill: none; stroke: rgba(0, 0, 0, .2); stroke-width: 1.5; } svg.floor .nail { stroke: #9a9688; stroke-width: 3.5; stroke-linecap: round; }
    svg.floor .straw { stroke: rgba(242, 194, 48, .45); stroke-width: 2; stroke-linecap: round; } svg.floor .edge { stroke: #2a1a12; stroke-width: 4; }
    svg.floor .peel { fill: var(--gw-auc-trim); stroke: #2a1a12; stroke-width: 2; stroke-linejoin: round; }

    svg.pedestal .lid { fill: #c9a66b; stroke: #2a1a12; stroke-width: 2.5; } svg.pedestal .straw { stroke: #e8c860; stroke-width: 2; stroke-linecap: round; }
    svg.pedestal .tag { fill: rgba(255, 240, 200, .25); } svg.pedestal .sh { fill: rgba(0, 0, 0, .35); }

    svg.lectern .lid { fill: #c9a66b; stroke: #2a1a12; stroke-width: 2.5; } svg.lectern .plank { fill: #8a6638; stroke: #2a1a12; stroke-width: 2.5; }
    svg.lectern .pf { fill: var(--gw-auc-lectern); }

    svg.plate .rope { stroke: #d8b878; stroke-width: 4; stroke-dasharray: 3 1.5; } svg.plate .plank { fill: #8a6638; stroke: #2a1a12; stroke-width: 2.5; stroke-linejoin: round; }
    svg.plate .pf { fill: var(--gw-auc-plate); } svg.plate .nail { stroke: #b8b4a4; stroke-width: 4; stroke-linecap: round; } svg.plate .crack { fill: none; stroke: #2a1a12; stroke-width: 1.5; }
  `},N=t=>t.toFixed(1);function G(t){let e=43758.5453*Math.sin(127.1*t+311.7);return e-Math.floor(e)}function W(t,e,a,s,l){let r=Math.round,i=t+l,o=e+s,n=`M${t} ${e}C${r(t-a)} ${r(e+.2*s)} ${r(i-.9*a)} ${r(o-.25*s)} ${i} ${o}C${r(i+.9*a)} ${r(o-.25*s)} ${r(t+a)} ${r(e+.2*s)} ${t} ${e}Z`,h=`M${t} ${e+2}L${i} ${o-3}`;for(let i of[.35,.6])h+=`M${r(t+l*i)} ${r(e+s*i)}l${r(-(.45*a))} ${r(-(.1*s))}m${r(.45*a)} ${r(.1*s)}l${r(.45*a)} ${r(-(.1*s))}`;return{blade:n,vein:h}}function K(t,e){let a=`M${t-11} ${e+6}`;for(let t=0;t<11;t++)a+=`l1 ${t%2?-2:2}l1 ${t%2?2:-2}`;return{pin:`M${t-2} ${e-6}h4v12h-4Z`,pk:`M${t-11} ${e+4}h22v28h-22Z`,crimp:a}}let X={id:"veggies",cta:"Хрусть - ставлю!",motto:"Семена · Торги",gavelPivot:[117,64],valance:L.p(t=>{let e=t-6,a="",s="",l="",r="";for(let t=0,i=0;i<2640;t++,i+=40){let o=W(i,8,25,e-10-t%3*6,(t%2?1:-1)*4);t%2?s+=o.blade:a+=o.blade,l+=o.vein,t%3==0&&(r+=`M${i} 8h0`)}return`<svg class="valance" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="lb" d="${s}"></path><path class="la" d="${a}"></path><path class="vein" d="${l}"></path>
    <rect class="stake" x="0" y="0" width="2600" height="8"></rect><path class="tw" d="M0 8H2600"></path><path class="knot" d="${r}"></path></svg>`}),drape:L.O(()=>{let t="",e="",a="",s="",l="",r="";for(let i=0,o=70;o<600;i++,o+=46){let n=i%2?1:-1,h=30+6*n,d=L.V(h,o,n>0?.35:Math.PI-.35,30,10);if(i%2?t+=d:e+=d,a+=`M${h} ${o}l${24*n} ${N(9)}`,r+=`M${h} ${o+20}c${8*n} -2 ${10*n} 8 ${4*n} 10c${-(4*n)} 1 ${-(4*n)} -4 0 -4`,i%3==1){let t=function(t,e){let a=Math.cos(e),s=Math.sin(e),l=(e,l)=>`${N(30+e*a-l*s)} ${N(t+e*s+l*a)}`,r="";for(let t=7.5;t<25.5;t+=6)r+=`M${l(t,0)}h0`;return{pod:`M${l(0,0)}Q${l(15,-6)} ${l(30,0)}Q${l(15,6)} ${l(0,0)}Z`,pea:r}}(o+26,Math.PI/2+.4*n);s+=t.pod,l+=t.pea}}let i="",o="",n="";for(let t=0,e=-10;e<600;t++,e+=34)for(let[a,s]of[[44,16],[60,14]]){let l=W(a+t%2*4,e,s,58,t%2?4:-4);(t+a)%2?i+=l.blade:o+=l.blade,n+=l.vein}let h="M30 60";for(let t=60;t<600;t+=46)h+=`Q${t%92?44:16} ${t+23} 30 ${t+46}`;return`<svg class="drape" viewBox="0 0 64 600" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="cb" d="${o}"></path><path class="ca" d="${i}"></path><path class="cv" d="${n}"></path>
    <path class="cane" d="M28 0H34V600H28Z"></path><path class="node" d="M27 120h8M27 260h8M27 400h8M27 540h8"></path>
    <path class="tie" d="M24 116l16 8M24 256l16 8M24 396l16 8"></path>
    <path class="vine" d="${h}"></path><path class="tend" d="${r}"></path>
    <path class="lb" d="${e}"></path><path class="la" d="${t}"></path><path class="vein" d="${a}"></path>
    <path class="pod" d="${s}"></path><path class="pea" d="${l}"></path></svg>`}),wall:L.O(()=>{let t="",e="",a="",s="",l="";for(let e=60;e<460;e+=26)t+=`M2 ${e}L40 ${e+38}M40 ${e}L2 ${e+38}M260 ${e}L298 ${e+38}M298 ${e}L260 ${e+38}`;for(let e=0;e<=180;e+=15){let a=e*Math.PI/180;t+=`M${N(150-110*Math.cos(a))} ${N(150-110*Math.sin(a))}L${N(150-140*Math.cos(a))} ${N(150-140*Math.sin(a))}`}for(let t=0;t<26;t++){let s=Math.PI*(.02+.037*t),r=132+t%2*6,i=150-r*Math.cos(s),o=150-r*Math.sin(s),n=L.V(i,o,-s+(t%2?.9:-.9)-Math.PI/2,16,6);t%2?e+=n:a+=n,t%5==2&&(l+=`M${N(i)} ${N(o)}c4 -6 10 -4 8 2c-1 3 -5 2 -4 0`)}for(let t=200;t<440;t+=38)e+=L.V(20,t,-.9,18,7)+L.V(282,t+16,Math.PI+.9,18,7),a+=L.V(22,t+18,.6,15,6)+L.V(278,t,Math.PI-.6,15,6);for(let[t,e]of[[44,104],[256,104],[150,12]])for(let a=0;a<5;a++){let l=a/5*Math.PI*2-Math.PI/2;s+=L.V(t,e,l,9,4.5)}let r=K(21,176),i=K(279,200);return`<svg class="wall" viewBox="0 0 300 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path class="in" d="M40 440V150A110 110 0 0 1 260 150V440Z"></path>
    <path class="lat" d="${t}"></path>
    <path class="post" d="M0 150H8V440H0ZM34 150H42V440H34ZM258 150H266V440H258ZM292 150H300V440H292Z"></path>
    <path class="arch" d="M10 150A140 140 0 0 1 290 150H262A112 112 0 0 0 38 150Z"></path>
    <path class="vine" d="M22 440C28 380 16 320 24 260C30 200 18 170 26 140A124 124 0 0 1 274 140C282 170 270 200 276 260C284 320 272 380 278 440"></path><path class="tend" d="${l}"></path>
    <path class="lb" d="${a}"></path><path class="la" d="${e}"></path>
    <path class="fl" d="${s}"></path><path class="flc" d="M44 104h0M256 104h0M150 12h0"></path>
    <path class="pk" d="${r.pk+i.pk}"></path><path class="crimp" d="${r.crimp+i.crimp}"></path><path class="pin" d="${r.pin+i.pin}"></path>
    <path class="car" d="M21 192l-4 12h8Z"></path><path class="carl" d="M21 192l-3 -5M21 192l3 -5"></path><path class="pea" d="M275 218h0M279 220h0M283 218h0"></path></svg>`}),floor:L.O(()=>{let t="",e="",a="",s="";for(let a=0;a<160;a++){let s=`M${N(2600*G(a))} ${N(22+92*G(a+300))}h0`;a%3?t+=s:e+=s}for(let t=0;t<40;t++)a+=`M${N(2600*G(t+900))} ${N(30+80*G(t+950))}h0`;for(let t=0;t<26;t++){let e=N(50+100*t+40*G(t)),a=N(40+60*G(t+70));s+=`M${e} ${a}v-8m0 0c-2 -6 -8 -6 -10 -4c2 4 8 5 10 4m0 0c2 -6 8 -6 10 -4c-2 4 -8 5 -10 4`}return`<svg class="floor" viewBox="0 0 2600 118" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="soil" x="0" y="0" width="2600" height="118"></rect><path class="row" d="M0 50Q650 44 1300 50T2600 50M0 88Q650 82 1300 88T2600 88"></path>
    <path class="clod" d="${t}"></path><path class="clod2" d="${e}"></path><path class="peb" d="${a}"></path><path class="spr" d="${s}"></path>
    <path class="bed" d="M0 0H2600V16H0Z"></path><path class="grain" d="M0 6H2600M0 11H2600"></path><path class="edge" d="M0 16H2600"></path></svg>`}),pedestal:L.O(()=>{let t="";for(let e of[32,48,64,176,192,208])t+=`M${e} 16v-8m0 0c-2 -5 -7 -6 -9 -3c2 4 7 4 9 3m0 0c2 -5 7 -6 9 -3c-2 4 -7 4 -9 3`;return`<svg class="pedestal" viewBox="0 0 240 110" aria-hidden="true">
    <path class="sh" d="M30 104H210L224 110H16Z"></path>
    <path class="soil" d="M22 12H218V22H22Z"></path><path class="clod" d="M40 16h0M70 15h0M110 17h0M150 15h0M200 16h0"></path>
    <path class="box" d="M16 20H224L216 104H24Z"></path><path class="pl" d="M19 48H221M21 76H219"></path><path class="nail" d="M24 30h0M216 30h0M26 92h0M214 92h0"></path>
    <path class="rim" d="M12 14H228V24H12Z"></path>
    <path class="spr" d="${t}"></path>
    <path class="lab" d="M96 56h48v26h-48Z"></path><path class="tw" d="M96 62h48"></path><text class="no" x="120" y="77" text-anchor="middle">№1</text></svg>`}),lectern:L.O(()=>{let t="M26 42";for(let e=26;e<194;e+=6)t+="l3 -5l3 5";return`<svg class="lectern" viewBox="0 0 220 120" aria-hidden="true">
    <path class="box" d="M10 26H210V116H10Z"></path><path class="pl" d="M10 56H26M194 56H210M10 86H26M194 86H210"></path><path class="nail" d="M16 32h0M204 32h0M16 110h0M204 110h0"></path>
    <path class="rim" d="M4 16H216V28H4Z"></path><path class="grain" d="M4 22H216"></path>
    <path class="pk" d="${t}V90H26Z"></path><path class="pf" d="M30 44H190V84H30Z"></path><path class="band" d="M26 86H194V90H26Z"></path>
    <path class="car" d="M110 112l-7 -16h14Z"></path><path class="carl" d="M110 96l-4 -6M110 96l4 -6M110 96v-7"></path>
    <path class="car" d="M168 11l32 -4v9Z"></path><path class="carl" d="M200 11l8 -6M200 11l9 0M200 11l8 5"></path><path class="carr" d="M176 10l1 3M186 9l1 3"></path></svg>`}),plate:L.O(()=>`<svg class="plate" viewBox="0 0 220 56" aria-hidden="true">
    <path class="lb" d="${L.V(14,28,Math.PI+.5,14,6)+L.V(206,28,-.5,14,6)}"></path><path class="la" d="${L.V(14,30,Math.PI-.4,12,5)+L.V(206,30,.4,12,5)}"></path>
    <path class="board" d="M12 6H208L212 28L208 50H12L8 28Z"></path><path class="pf" d="M24 10H196V46H24Z"></path>
    <path class="tw" d="M16 18l8 -8M16 38l8 8M204 18l-8 -8M204 38l-8 8"></path></svg>`),css:`
    .hall { background: radial-gradient(circle at 30% 40%, rgba(255, 220, 170, .07) 0 6px, transparent 7px) 0 0 / 64px 58px,
      radial-gradient(circle at 70% 70%, rgba(0, 0, 0, .25) 0 5px, transparent 6px) 0 0 / 52px 46px,
      repeating-linear-gradient(90deg, rgba(0, 0, 0, .22) 0 4px, transparent 4px 160px),
      linear-gradient(rgba(143, 209, 106, .06), transparent 40%), var(--gw-auc-wall); }

    svg.valance .la { fill: var(--gw-auc-a); } svg.valance .lb { fill: #6aaa48; } svg.valance .la, svg.valance .lb { stroke: #2b2118; stroke-width: 2; stroke-linejoin: round; }
    svg.valance .vein { fill: none; stroke: rgba(220, 255, 190, .4); stroke-width: 1.4; stroke-linecap: round; }
    svg.valance .stake { fill: #7a5434; } svg.valance .tw { stroke: #d8b878; stroke-width: 2.5; stroke-dasharray: 3 2; } svg.valance .knot { stroke: #d8b878; stroke-width: 7; stroke-linecap: round; }

    svg.drape .ca { fill: #3f7a2e; } svg.drape .cb { fill: #2f6a22; } svg.drape .ca, svg.drape .cb { stroke: #2b2118; stroke-width: 2; stroke-linejoin: round; }
    svg.drape .cv { fill: none; stroke: rgba(220, 255, 190, .25); stroke-width: 1.3; }
    svg.drape .cane { fill: #c9a86a; stroke: #2b2118; stroke-width: 2; } svg.drape .node { stroke: #8a6a3a; stroke-width: 2.5; } svg.drape .tie { stroke: #d8b878; stroke-width: 2.5; }
    svg.drape .vine { fill: none; stroke: #3f7a2e; stroke-width: 4; stroke-linecap: round; } svg.drape .tend { fill: none; stroke: #6aaa48; stroke-width: 1.8; stroke-linecap: round; }
    svg.drape .la { fill: var(--gw-auc-a); } svg.drape .lb { fill: #6aaa48; } svg.drape .la, svg.drape .lb { stroke: #2b2118; stroke-width: 2; stroke-linejoin: round; }
    svg.drape .vein { stroke: rgba(220, 255, 190, .45); stroke-width: 1.4; }
    svg.drape .pod { fill: #8fd16a; stroke: #2b2118; stroke-width: 2; } svg.drape .pea { stroke: #4f8a3a; stroke-width: 5; stroke-linecap: round; }

    svg.wall .in { fill: var(--gw-auc-stage); } svg.wall .lat { stroke: #8a6a3a; stroke-width: 4; stroke-linecap: round; }
    svg.wall .post, svg.wall .arch { fill: #a07a48; stroke: #2b2118; stroke-width: 2.5; stroke-linejoin: round; }
    svg.wall .vine { fill: none; stroke: #3f7a2e; stroke-width: 4; } svg.wall .tend { fill: none; stroke: #6aaa48; stroke-width: 1.8; stroke-linecap: round; }
    svg.wall .la { fill: var(--gw-auc-a); } svg.wall .lb { fill: #6aaa48; } svg.wall .la, svg.wall .lb { stroke: #2b2118; stroke-width: 1.8; stroke-linejoin: round; }
    svg.wall .fl { fill: #ffc23a; stroke: #2b2118; stroke-width: 1.5; } svg.wall .flc { stroke: #e07a1e; stroke-width: 6; stroke-linecap: round; }
        svg.wall .pk { fill: #f5ecd6; stroke: #2b2118; stroke-width: 2; } svg.wall .crimp { fill: none; stroke: #2b2118; stroke-width: 1.5; } svg.wall .pin { fill: #c9a86a; stroke: #2b2118; stroke-width: 1.5; }
    svg.wall .car { fill: #ff8a3d; stroke: #2b2118; stroke-width: 1.5; stroke-linejoin: round; } svg.wall .carl { stroke: #4f8a3a; stroke-width: 2; stroke-linecap: round; }
    svg.wall .pea { stroke: #4f8a3a; stroke-width: 5; stroke-linecap: round; }

    svg.floor .soil { fill: var(--gw-auc-floor); } svg.floor .row { fill: none; stroke: rgba(0, 0, 0, .25); stroke-width: 10; }
    svg.floor .clod { stroke: #6e4a2a; stroke-width: 9; stroke-linecap: round; } svg.floor .clod2 { stroke: #3e2812; stroke-width: 7; stroke-linecap: round; }
    svg.floor .peb { stroke: #a8927a; stroke-width: 4; stroke-linecap: round; }
    svg.floor .spr { fill: #8fd16a; stroke: #3f7a2e; stroke-width: 1.5; stroke-linejoin: round; }
    svg.floor .bed { fill: #7a5434; } svg.floor .grain { stroke: rgba(0, 0, 0, .25); stroke-width: 1.5; } svg.floor .edge { stroke: #2b2118; stroke-width: 3; }

    svg.pedestal .box, svg.pedestal .rim { fill: #a07a48; stroke: #2b2118; stroke-width: 2.5; stroke-linejoin: round; } svg.pedestal .rim { fill: #8a6438; }
    svg.pedestal .pl { stroke: rgba(43, 33, 24, .5); stroke-width: 2; } svg.pedestal .nail { stroke: #3e2812; stroke-width: 4; stroke-linecap: round; }
    svg.pedestal .soil { fill: #4a3018; } svg.pedestal .clod { stroke: #6e4a2a; stroke-width: 6; stroke-linecap: round; }
    svg.pedestal .spr { fill: #8fd16a; stroke: #3f7a2e; stroke-width: 1.5; stroke-linejoin: round; }
    svg.pedestal .lab { fill: #f5ecd6; stroke: #2b2118; stroke-width: 2; } svg.pedestal .tw { stroke: var(--gw-auc-a); stroke-width: 3; }
    svg.pedestal .no { fill: #2b2118; font: 400 15px/1 Pangolin, 'Golos Text', sans-serif; } svg.pedestal .sh { fill: rgba(0, 0, 0, .35); }

    svg.lectern .box, svg.lectern .rim { fill: #a07a48; stroke: #2b2118; stroke-width: 2.5; stroke-linejoin: round; } svg.lectern .rim { fill: #8a6438; }
    svg.lectern .pl, svg.lectern .grain { stroke: rgba(43, 33, 24, .45); stroke-width: 2; } svg.lectern .nail { stroke: #3e2812; stroke-width: 4; stroke-linecap: round; }
    svg.lectern .pk { fill: #f5ecd6; stroke: #2b2118; stroke-width: 2; stroke-linejoin: round; } svg.lectern .pf { fill: var(--gw-auc-lectern); }
    svg.lectern .band { fill: var(--gw-auc-a); }
    svg.lectern .car { fill: #ff8a3d; stroke: #2b2118; stroke-width: 1.5; stroke-linejoin: round; } svg.lectern .carl { stroke: #4f8a3a; stroke-width: 2.2; stroke-linecap: round; }
    svg.lectern .carr { stroke: #b8521e; stroke-width: 1.5; }

    svg.plate .la { fill: var(--gw-auc-a); } svg.plate .lb { fill: #6aaa48; } svg.plate .la, svg.plate .lb { stroke: #2b2118; stroke-width: 1.5; }
    svg.plate .board { fill: #a07a48; stroke: #2b2118; stroke-width: 2.5; stroke-linejoin: round; } svg.plate .pf { fill: var(--gw-auc-plate); }
    svg.plate .tw { stroke: #d8b878; stroke-width: 3; stroke-linecap: round; }
  `},J=t=>t.toFixed(1);function tt(t){let e=43758.5453*Math.sin(127.1*t+311.7);return e-Math.floor(e)}function te(t,e,a){let s="";return t.forEach((t,l)=>{let r=6+Math.round(18*tt(a+l));s+=`M${t-2} ${e}v${r}a2 2 0 0 0 4 0v${-r}Z`}),s}let ta={id:"42brothers",cta:"Йоу, ставлю!",motto:"ДВОР · ТОРГИ",gavelPivot:[114,64],valance:L.p(t=>{let e=Math.max(14,t-34),a=e-4,s=`M0 ${a}`,l="",r="",i=["","",""],o="";for(let t=0;t<2600;t+=20)s+=`L${t+10} 4L${t+20} ${a}`;for(let t=12;t<2600;t+=24)o+=`M${t} 0V${e+2}`;for(let a=0,s=90;s<2600;a++,s+=180){let o=a%3,n=e+2,h=t>50?22:16,d=t-n-2;l+=`M${s-4} ${e-2}h8v6h-8Z`,r+=`M${s-h/2} ${n+2}h${h}l-2 ${d}h${-(h-4)}Z`,i[o]+=`M${s-h/2+3} ${n+d}h${h-6}v3h${-(h-6)}Z`}return`<svg class="valance" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="bord" x="0" y="0" width="2600" height="${e+4}"></rect><path class="bf" d="${o}"></path><path class="bh" d="M0 ${e+3}H2600"></path>
    <path class="tube" d="M0 2H2600M0 ${a+2}H2600"></path><path class="zig" d="${s}"></path><path class="tube2" d="M0 2H2600M0 ${a+2}H2600"></path>
    <path class="clamp" d="${l}"></path><path class="can" d="${r}"></path>
    <path class="l1" d="${i[0]}"></path><path class="l2" d="${i[1]}"></path><path class="l3" d="${i[2]}"></path></svg>`}),drape:L.O(()=>{let t="";for(let e=-60;e<640;e+=14)t+=`M8 ${e}L64 ${e+56}M64 ${e}L8 ${e+56}`;let e="";for(let t=0;t<=16;t++){let a=t/16,s=10+50*a,l=250+60*Math.sin(a*Math.PI),r=Math.atan2(60*Math.cos(a*Math.PI)*Math.PI,50),i=3.2*Math.cos(r),o=3.2*Math.sin(r);e+=t%2?`M${J(s-i)} ${J(l-o)}L${J(s+i)} ${J(l+o)}`:`M${J(s)} ${J(l)}h0`}return`<svg class="drape" viewBox="0 0 64 600" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="mesh" d="${t}"></path><path class="rail" d="M8 70H64M8 560H64"></path>
    <path class="pole" d="M0 0H10V600H0Z"></path><path class="cap" d="M0 66h12v8h-12Z"></path>
    <path class="chainb" d="${e}"></path><path class="chain" d="${e}"></path>
    <path class="lock" d="M30 316h14v12h-14Z"></path><path class="shk" d="M33 316v-5a4 4 0 0 1 8 0v5"></path><path class="key" d="M37 320v4"></path>
    <path class="stk" d="M16 420h22v16h-22Z"></path><path class="tag" d="M27 422l1.8 3.6 4 .4-3 2.7.9 3.9-3.7-2-3.7 2 .9-3.9-3-2.7 4-.4Z"></path></svg>`}),wall:L.O(()=>{let t="";for(let e=66;e<110;e+=9)t+=`M46 ${e}H254`;return`<svg class="wall" viewBox="0 0 300 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path class="in" d="M44 440V60H256V440Z"></path><path class="shut" d="M44 60H256V112H44Z"></path><path class="rib" d="${t}"></path><path class="handle" d="M140 106h20"></path>
    <path class="frame" d="M44 440V60H256V440"></path>
    <path class="spray" d="M34 440V50Q34 40 44 40H256Q266 40 266 50V440"></path><path class="spray2" d="M28 440V46Q28 34 40 34H260Q272 34 272 46V440"></path>
    <path class="drip" d="${te([40,70,112,190,236,262],42,3)+te([31,269],200,11)}"></path>
    <text class="tagb" x="150" y="32" text-anchor="middle">ТОРГИ</text><text class="tag" x="150" y="32" text-anchor="middle">ТОРГИ</text>
    <path class="star" d="M22 20l3 6l6 1l-5 4l1 6l-5 -3l-5 3l1 -6l-5 -4l6 -1ZM280 14l2 5l5 1l-4 3l1 5l-4 -3l-4 3l1 -5l-4 -3l5 -1Z"></path>
    <path class="pipe" d="M6 120H18V440H6Z"></path><path class="bkt" d="M4 180h16v6h-16ZM4 320h16v6h-16Z"></path><path class="pipe" d="M4 112h16v10h-16Z"></path>
    <path class="stk" d="M8 230l14 -2l2 22l-14 2Z"></path><path class="stk2" d="M10 360h12v12h-12Z"></path>
    <path class="spk" d="M272 70h26v38h-26Z"></path><path class="cone" d="${L.n(285,82,7)}"></path><path class="tw" d="${L.n(285,99,3)}"></path>
    <path class="cable" d="M285 108C286 160 290 220 292 440"></path></svg>`}),floor:L.O(()=>{let t="",e="",a="";for(let e=0;e<14;e++){let a=2600*tt(e),s=20+80*tt(e+40);t+=`M${J(a)} ${J(s)}l${J(10+20*tt(e+3))} ${J(14*tt(e+5)-7)}l${J(8+16*tt(e+8))} ${J(14*tt(e+9)-7)}`}for(let t=0;t<120;t++)e+=`M${J(2600*tt(t+200))} ${J(10+106*tt(t+500))}h0`;for(let t=0;t<9;t++)a+=L.n(Math.round(150+290*t+80*tt(t+70)),Math.round(60+44*tt(t+80)),3.5);let s="";for(let t=0;t<2600;t+=120)s+=`M${t} 70l70 0l-6 10l-70 0Z`;return`<svg class="floor" viewBox="0 0 2600 118" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="asp" x="0" y="0" width="2600" height="118"></rect><path class="grit" d="${e}"></path><path class="line" d="${s}"></path>
    <path class="crack" d="${t}"></path><path class="curb" d="M0 0H2600V10H0Z"></path><path class="edge" d="M0 10H2600"></path>
    <ellipse class="hole" cx="1020" cy="96" rx="58" ry="14"></ellipse><path class="hgrid" d="M980 96H1060M1000 87V105M1020 84V108M1040 87V105"></path>
    <ellipse class="pud" cx="1640" cy="100" rx="90" ry="12"></ellipse><path class="glint" d="M1590 98h40M1660 103h30"></path>
    <path class="caps" d="${a}"></path></svg>`}),pedestal:L.O(()=>`<svg class="pedestal" viewBox="0 0 240 110" aria-hidden="true">
    <path class="sh" d="M24 104H216L228 110H12Z"></path>
    <path class="cab" d="M18 6H222V106H18Z"></path><path class="top" d="M18 6H222V22H18Z"></path><path class="vent" d="M30 14H210"></path>
    <path class="ring" d="${L.n(74,64,32)+L.n(166,64,32)}"></path>
    <g class="woof"><path class="cone" d="${L.n(74,64,25)}"></path><path class="dust" d="${L.n(74,64,9)}"></path></g>
    <g class="woof w2"><path class="cone" d="${L.n(166,64,25)}"></path><path class="dust" d="${L.n(166,64,9)}"></path></g>
    <path class="crn" d="M18 6h12v6h-6v6h-6ZM222 6h-12v6h6v6h6ZM18 106h12v-6h-6v-6h-6ZM222 106h-12v-6h6v-6h6Z"></path>
    <path class="led" d="M116 96h8"></path><path class="bolt" d="M44 34h0M104 34h0M136 34h0M196 34h0M44 94h0M104 94h0M136 94h0M196 94h0"></path></svg>`),lectern:L.O(()=>`<svg class="lectern" viewBox="0 0 220 120" aria-hidden="true">
    <path class="leg" d="M20 100h10v18h-10ZM190 100h10v18h-10Z"></path>
    <path class="desk" d="M8 26H212V104H8Z"></path><path class="top" d="M2 16H218V30H2Z"></path>
    <path class="deck" d="M8 4h56v12h-56ZM156 4h56v12h-56Z"></path><path class="vin" d="M14 10h44M162 10h44"></path><path class="arm" d="M60 6l-8 8M208 6l-8 8"></path>
    <path class="mix" d="M84 6h52v10h-52Z"></path><path class="fad" d="M94 8v6M104 8v6M116 8v6M126 8v6"></path><path class="knob" d="M94 11h0M104 9h0M116 12h0M126 10h0"></path>
    <path class="pf" d="M30 44H190V84H30Z"></path><path class="pfe" d="M28 42H192V86H28Z"></path>
    <path class="led" d="M14 94H206"></path><path class="bolt" d="M16 36h0M204 36h0M16 86h0M204 86h0"></path></svg>`),plate:L.O(()=>`<svg class="plate" viewBox="0 0 220 56" aria-hidden="true">
    <path class="back" d="M6 4L214 2L216 50L4 52Z"></path><path class="pf" d="M24 10H196V46H24Z"></path>
    <path class="drip" d="${te([40,88,150,182],46,21)}"></path>
    <path class="tape" d="M2 0l20 4l-4 10l-20 -4ZM218 42l-20 4l4 10l20 -4Z"></path><path class="star" d="M12 30l2 4l4 1l-3 3l1 4l-4 -2l-4 2l1 -4l-3 -3l4 -1Z"></path></svg>`),css:`
    .hall { background: linear-gradient(rgba(0, 0, 0, .5) 0 2px, transparent 2px) 0 0 / 100% 22px,
      conic-gradient(from 270deg at 2px 22px, rgba(0, 0, 0, .5) 0 90deg, transparent 90deg) 0 0 / 48px 44px,
      conic-gradient(from 270deg at 2px 22px, rgba(0, 0, 0, .5) 0 90deg, transparent 90deg) 24px 22px / 48px 44px,
      radial-gradient(ellipse 40% 50% at 80% 0%, rgba(63, 214, 200, .1), transparent 70%),
      radial-gradient(ellipse 40% 50% at 20% 0%, rgba(255, 95, 168, .12), transparent 70%),
      repeating-linear-gradient(0deg, var(--gw-auc-wall2) 0 22px, var(--gw-auc-wall) 22px 44px); }

    svg.valance .bord { fill: #15111a; } svg.valance .bf { stroke: rgba(255, 255, 255, .05); stroke-width: 8; } svg.valance .bh { stroke: var(--gw-auc-trim); stroke-width: 2; }
    svg.valance .tube { stroke: #1c1022; stroke-width: 6; } svg.valance .tube2 { stroke: #8a8a9a; stroke-width: 3; }
    svg.valance .zig { fill: none; stroke: #6a6a7a; stroke-width: 2; stroke-linejoin: round; }
    svg.valance .clamp { fill: #2a2a36; stroke: #1c1022; stroke-width: 1.5; } svg.valance .can { fill: #2a2a36; stroke: #1c1022; stroke-width: 2; stroke-linejoin: round; }
    svg.valance .l1 { fill: var(--gw-auc-trim); } svg.valance .l2 { fill: #ffd866; } svg.valance .l3 { fill: #3fd6c8; }

    svg.drape .mesh { stroke: #8a8a9a; stroke-width: 1.6; stroke-opacity: .7; } svg.drape .rail { stroke: #6a6a7a; stroke-width: 4; }
    svg.drape .pole { fill: #4a4a58; stroke: #1c1022; stroke-width: 2; } svg.drape .cap { fill: #6a6a7a; stroke: #1c1022; stroke-width: 1.5; }
    svg.drape .chainb { fill: none; stroke: #1c1022; stroke-width: 8; stroke-linecap: round; } svg.drape .chain { fill: none; stroke: #b0b0bc; stroke-width: 4.5; stroke-linecap: round; }
    svg.drape .lock { fill: #ffd866; stroke: #1c1022; stroke-width: 2; } svg.drape .shk { fill: none; stroke: #b0b0bc; stroke-width: 2.5; } svg.drape .key { stroke: #1c1022; stroke-width: 2; }
    svg.drape .stk { fill: var(--gw-auc-trim); stroke: #1c1022; stroke-width: 1.5; } svg.drape .tag { fill: #1c1022; }

    svg.wall .in { fill: var(--gw-auc-stage); } svg.wall .shut { fill: #3a3a48; } svg.wall .rib { stroke: #1c1022; stroke-width: 2; } svg.wall .handle { stroke: #b0b0bc; stroke-width: 4; stroke-linecap: round; }
    svg.wall .frame { fill: none; stroke: #1c1022; stroke-width: 4; }
    svg.wall .spray { fill: none; stroke: var(--gw-auc-trim); stroke-width: 6; stroke-linejoin: round; } svg.wall .spray2 { fill: none; stroke: #ffd866; stroke-width: 2.5; stroke-dasharray: 14 6; }
    svg.wall .drip { fill: var(--gw-auc-trim); }
    svg.wall .tagb { fill: none; stroke: #1c1022; stroke-width: 6; stroke-linejoin: round; font: 400 26px/1 'Dela Gothic One', 'Golos Text', sans-serif; }
    svg.wall .tag { fill: var(--gw-auc-trim); stroke: #ffd866; stroke-width: 1; font: 400 26px/1 'Dela Gothic One', 'Golos Text', sans-serif; }
    svg.wall .star { fill: #ffd866; stroke: #1c1022; stroke-width: 1.5; }
    svg.wall .pipe { fill: #5a5a68; stroke: #1c1022; stroke-width: 2; } svg.wall .bkt { fill: #3a3a48; stroke: #1c1022; stroke-width: 1.5; }
    svg.wall .stk { fill: #3fd6c8; stroke: #1c1022; stroke-width: 1.5; } svg.wall .stk2 { fill: #ffd866; stroke: #1c1022; stroke-width: 1.5; }
    svg.wall .spk { fill: #2a2a36; stroke: #1c1022; stroke-width: 2; } svg.wall .cone { fill: #1a1a24; stroke: #8a8a9a; stroke-width: 2; } svg.wall .tw { fill: #8a8a9a; }
    svg.wall .cable { fill: none; stroke: #1c1022; stroke-width: 2.5; }

    svg.floor .asp { fill: var(--gw-auc-floor); } svg.floor .grit { stroke: rgba(255, 255, 255, .12); stroke-width: 3; stroke-linecap: round; }
    svg.floor .line { fill: rgba(255, 216, 102, .55); } svg.floor .crack { fill: none; stroke: #0e090b; stroke-width: 2; stroke-linejoin: round; }
    svg.floor .curb { fill: #4a4a58; } svg.floor .edge { stroke: #1c1022; stroke-width: 3; }
    svg.floor .hole { fill: #3a3a48; stroke: #1c1022; stroke-width: 3; } svg.floor .hgrid { stroke: #1c1022; stroke-width: 2; }
    svg.floor .pud { fill: rgba(63, 214, 200, .12); } svg.floor .glint { stroke: rgba(255, 95, 168, .5); stroke-width: 3; stroke-linecap: round; }
    svg.floor .caps { fill: #ffd866; stroke: #1c1022; stroke-width: 1.2; }

    svg.pedestal .cab { fill: #2a2a36; stroke: #1c1022; stroke-width: 3; } svg.pedestal .top { fill: #3a3a48; stroke: #1c1022; stroke-width: 2.5; } svg.pedestal .vent { stroke: #1c1022; stroke-width: 3; stroke-dasharray: 6 4; }
    svg.pedestal .ring { fill: #1a1a24; stroke: #8a8a9a; stroke-width: 3; } svg.pedestal .cone { fill: #2e2e3c; stroke: #1c1022; stroke-width: 2; } svg.pedestal .dust { fill: #4a4a58; stroke: var(--gw-auc-trim); stroke-width: 2; }
    svg.pedestal .crn { fill: #b0b0bc; stroke: #1c1022; stroke-width: 1.2; } svg.pedestal .led { stroke: #3fd6c8; stroke-width: 4; stroke-linecap: round; }
    svg.pedestal .bolt { stroke: #8a8a9a; stroke-width: 3; stroke-linecap: round; } svg.pedestal .sh { fill: rgba(0, 0, 0, .4); }
    svg.pedestal .woof { transform-box: fill-box; transform-origin: 50% 50%; animation: thump .5s ease-in-out infinite alternate; } svg.pedestal .w2 { animation-delay: .25s; }
    :host([paused]) svg.pedestal .woof { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg.pedestal .woof { animation: none; } }
    @keyframes thump { from { transform: scale(1); } to { transform: scale(1.06); } }

    svg.lectern .desk { fill: #2a2a36; stroke: #1c1022; stroke-width: 2.5; } svg.lectern .top { fill: #3a3a48; stroke: #1c1022; stroke-width: 2.5; }
    svg.lectern .leg { fill: #1a1a24; stroke: #1c1022; stroke-width: 2; }
    svg.lectern .deck, svg.lectern .mix { fill: #4a4a58; stroke: #1c1022; stroke-width: 2; } svg.lectern .vin { stroke: #1a1a24; stroke-width: 5; stroke-linecap: round; }
    svg.lectern .arm { stroke: #b0b0bc; stroke-width: 2; } svg.lectern .fad { stroke: #1a1a24; stroke-width: 2; } svg.lectern .knob { stroke: var(--gw-auc-trim); stroke-width: 4; stroke-linecap: round; }
    svg.lectern .pf { fill: var(--gw-auc-lectern); } svg.lectern .pfe { fill: none; stroke: var(--gw-auc-trim); stroke-width: 2.5; }
    svg.lectern .led { stroke: #3fd6c8; stroke-width: 3; stroke-dasharray: 8 4; } svg.lectern .bolt { stroke: #8a8a9a; stroke-width: 3; stroke-linecap: round; }

    svg.plate .back { fill: #1a1a24; stroke: #1c1022; stroke-width: 2; } svg.plate .pf { fill: var(--gw-auc-plate); } svg.plate .drip { fill: var(--gw-auc-plate); }
    svg.plate .tape { fill: rgba(240, 230, 200, .7); } svg.plate .star { fill: #ffd866; stroke: #1c1022; stroke-width: 1.2; }
  `},ts=t=>t.toFixed(1);function tl(t,e,a){return{face:L.n(t,e,a),ring:L.n(t,e,.62*a)+`M${t} ${e}h0`}}let tr=(t,e,a)=>`M${t} ${e}c${-8*a} ${-8*a} ${8*a} ${-14*a} 0 ${-22*a}c${-8*a} ${-8*a} ${8*a} ${-14*a} 0 ${-22*a}`,ti={id:"cherts",cta:"Жару! Ставлю",motto:"Баня · Торги",gavelPivot:[114,64],valance:L.p(t=>{let e=Math.min(16,Math.round(.26*t)),a=t-8,s=`M0 ${e}`,l="",r="",i="";for(let i=0;i<2600;i+=30)s+=`H${i}V${a-6}Q${i+15} ${t} ${i+30} ${a-6}`,l+=`M${i+15} ${ts((e+a)/2)}h0`,r+=`M${i+30} ${a-4}l-3 6a3 3 0 0 0 6 0Z`;for(let t=70;t<2600;t+=230)i+=`M${t} ${e/2}h0`;return`<svg class="valance" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="brd" d="${s}H2600V${e}Z"></path><path class="hole" d="${l}"></path><path class="drop" d="${r}"></path>
    <path class="cut" d="M0 ${e+4}H2600"></path>
    <rect class="log" x="0" y="0" width="2600" height="${e}"></rect><path class="bark" d="M0 ${.35*e}H2600M0 ${.7*e}H2600"></path><path class="knot" d="${i}"></path></svg>`}),drape:L.O(()=>{let t="",e="";for(let e of[90,300])for(let a=34;a<60;a+=8)t+=`M${a} ${e}l4 -6l4 6l-4 6Z`;for(let t=0;t<600;t+=40)e+=`M4 ${t}q6 14 0 28M22 ${t+16}q-6 14 0 28`;let a="";for(let t=32;t<=62;t+=3)a+=`M${t} 424v10`;let s="",l="",r="";for(let t=0;t<7;t++){let e=-.36+.12*t;s+=`M44 496l${ts(64*Math.sin(e))} ${ts(64*Math.cos(e))}`}for(let t=0;t<22;t++){let e=Math.floor(t/5),a=-.5+t%5*.25+e%2*.12,s=18+11*e,i=1-.12*e,o=L.V(44+Math.sin(a)*s*i,496+Math.cos(a)*s,Math.PI/2+1.4*a,14,5);t%2?l+=o:r+=o}return`<svg class="drape" viewBox="0 0 64 600" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <path class="log" d="M0 0H26V600H0Z"></path><path class="bark" d="${e}"></path>
    <path class="tow" d="M30 0H62V424H30Z"></path><path class="band" d="M30 80H62V100H30ZM30 290H62V310H30Z"></path><path class="emb" d="${t}"></path>
    <path class="hem" d="M30 410H62"></path><path class="fr" d="${a}"></path>
    <path class="hang" d="M44 466l-4 8M44 466l4 8"></path><path class="hand" d="M40 474V500M48 474V500"></path>
    <path class="twig" d="${s}"></path><path class="lb" d="${r}"></path><path class="la" d="${l}"></path><path class="tie" d="M37 494h14"></path><path class="nail" d="M44 466h0"></path></svg>`}),wall:L.O(()=>{let t="",e="",a="";for(let s=90;s<440;s+=30){a+=`M0 ${s}H40V${s+28}H0ZM260 ${s}H300V${s+28}H260Z`;let l=tl(14,s+14,13),r=tl(286,s+14,13);t+=l.face+r.face,e+=l.ring+r.ring}return`<svg class="wall" viewBox="0 0 300 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path class="in" d="M40 440V84H260V440Z"></path><path class="vag" d="M64 180V440M96 180V440M128 180V440M160 180V440M192 180V440M224 180V440"></path>
    <path class="log" d="${a}"></path><path class="face" d="${t}"></path><path class="ring" d="${e}"></path>
    <path class="log" d="M-4 62H304V90H-4Z"></path><path class="bark" d="M-4 72H304M-4 80H140M170 80H304"></path>
    <path class="face" d="${L.n(4,76,14)+L.n(296,76,14)}"></path><path class="ring" d="${L.n(4,76,8)+L.n(296,76,8)}"></path>
    <path class="horn" d="M104 30C92 26 86 14 90 2C96 12 104 16 112 18ZM196 30C208 26 214 14 210 2C204 12 196 16 188 18Z"></path>
    <path class="plq" d="M104 16H196L190 58H110Z"></path><path class="plq2" d="M112 24H188L184 50H116Z"></path>
    <path class="ember" d="M150 30c6 6 8 12 0 18c-8 -6 -6 -12 0 -18Z"></path><path class="nail" d="M110 22h0M190 22h0"></path>
    <g class="st"><path class="steam" d="${tr(60,60,1)+tr(240,60,1)}"></path></g>
    <g class="st s2"><path class="steam" d="${tr(84,62,.8)+tr(216,62,.8)}"></path></g></svg>`}),floor:L.O(()=>{let t="",e="",a="";for(let e=22;e<118;e+=24)t+=`M0 ${e}H2600`;for(let e=0;e<2600;e+=300)t+=`M${e} 0V22M${e+150} 22V46M${e+80} 46V70M${e+230} 70V94M${e+40} 94V118`;for(let t=30;t<2600;t+=190)a+=`M${t} 10q40 -4 80 0M${t+60} 34q40 -4 80 0M${t+20} 58q40 -4 80 0M${t+90} 82q40 -4 80 0`;for(let t=120;t<2600;t+=170)e+=`M${t} ${30+t%70}l-3 6a3 3 0 0 0 6 0Z`;return`<svg class="floor" viewBox="0 0 2600 118" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect class="bd" x="0" y="0" width="2600" height="118"></rect><path class="bd2" d="M0 22H2600V46H0ZM0 70H2600V94H0Z"></path>
    <path class="grain" d="${a}"></path><path class="gap" d="${t}"></path><path class="drop" d="${e}"></path><path class="edge" d="M0 2H2600"></path>
    <path class="tub" d="M1780 70h70l-6 34h-58Z"></path><path class="hoop" d="M1782 80h66M1786 96h58"></path><path class="tubr" d="M1776 66h78v6h-78Z"></path>
    <path class="water" d="M1782 70h66"></path></svg>`}),pedestal:L.O(()=>{let t=tl(46,72,14),e=tl(194,72,14);return`<svg class="pedestal" viewBox="0 0 240 110" aria-hidden="true">
    <path class="sh" d="M24 104H216L228 110H12Z"></path>
    <path class="leg" d="M32 26H60V104H32ZM180 26H208V104H180Z"></path><path class="bark" d="M38 40V96M54 34V90M186 40V96M202 34V90"></path>
    <path class="rail" d="M60 70H180V82H60Z"></path>
    <path class="face" d="${t.face+e.face}"></path><path class="ring" d="${t.ring+e.ring}"></path>
    <path class="slat" d="M14 6H226V14H14ZM14 15H226V23H14Z"></path><path class="gap" d="M14 14.5H226"></path>
    <path class="nail" d="M24 10h0M216 10h0M24 19h0M216 19h0M120 10h0M120 19h0"></path></svg>`}),lectern:L.O(()=>{let t="";for(let e=30;e<200;e+=20)t+=`M${e} 28L${e+(e-110)*.04} 116`;return`<svg class="lectern" viewBox="0 0 220 120" aria-hidden="true">
    <path class="tub" d="M10 22H210L200 116H20Z"></path><path class="stave" d="${t}"></path>
    <path class="hoop" d="M12 32H208M18 100H202"></path><path class="rim" d="M4 14H216V26H4Z"></path>
    <path class="horn" d="M30 44C20 38 18 28 22 20C26 28 30 32 38 36ZM190 44C200 38 202 28 198 20C194 28 190 32 182 36Z"></path>
    <path class="plank" d="M26 40H194L190 88H30Z"></path><path class="pf" d="M30 44H190V84H30Z"></path><path class="nail" d="M28 42h0M192 42h0M28 86h0M192 86h0"></path>
    <path class="ladle" d="M196 10L214 2"></path><path class="bowl" d="M186 8a10 7 0 0 0 20 0Z"></path>
    <g class="st"><path class="steam" d="${tr(60,12,.5)+tr(150,12,.5)}"></path></g></svg>`}),plate:L.O(()=>`<svg class="plate" viewBox="0 0 220 56" aria-hidden="true">
    <path class="horn" d="M22 12C12 9 6 4 8 0C16 4 22 5 30 7ZM198 12C208 9 214 4 212 0C204 4 198 5 190 7Z"></path>
    <path class="plank" d="M10 6H210L206 50H14Z"></path><path class="burn" d="M10 6H210L206 50H14Z"></path><path class="pf" d="M24 10H196V46H24Z"></path>
    <path class="nail" d="M17 14h0M203 14h0M18 42h0M202 42h0"></path></svg>`),css:`
    .hall { background: radial-gradient(ellipse 70% 40% at 50% 100%, rgba(255, 106, 26, .14), transparent 70%),
      repeating-linear-gradient(90deg, rgba(0, 0, 0, .4) 0 3px, transparent 3px 30px),
      repeating-linear-gradient(90deg, transparent 0 14px, rgba(255, 150, 80, .05) 14px 16px, transparent 16px 30px),
      linear-gradient(rgba(0, 0, 0, .3), transparent 35%),
      repeating-linear-gradient(90deg, var(--gw-auc-wall2) 0 30px, var(--gw-auc-wall) 30px 60px); }

    svg.valance .log { fill: #6a3a1c; } svg.valance .bark { stroke: rgba(0, 0, 0, .35); stroke-width: 2; stroke-dasharray: 30 10 12 8; }
    svg.valance .knot { stroke: #3a1c0c; stroke-width: 6; stroke-linecap: round; }
    svg.valance .brd { fill: var(--gw-auc-a); stroke: #2a0d14; stroke-width: 2; stroke-linejoin: round; } svg.valance .cut { stroke: rgba(255, 180, 100, .3); stroke-width: 1.5; }
    svg.valance .hole { stroke: #170a06; stroke-width: 6; stroke-linecap: round; } svg.valance .drop { fill: var(--gw-auc-a); stroke: #2a0d14; stroke-width: 1.5; }

    svg.drape .log { fill: #6a3a1c; stroke: #2a0d14; stroke-width: 2.5; } svg.drape .bark { fill: none; stroke: rgba(0, 0, 0, .35); stroke-width: 2; }
    svg.drape .tow { fill: #f6e6cc; stroke: #2a0d14; stroke-width: 2; } svg.drape .band { fill: #c0281a; } svg.drape .emb { fill: none; stroke: #f6e6cc; stroke-width: 1.5; }
    svg.drape .hem { stroke: #c0281a; stroke-width: 4; } svg.drape .fr { stroke: #f6e6cc; stroke-width: 1.6; }
    svg.drape .twig { stroke: #6a3a1c; stroke-width: 2; } svg.drape .hang { stroke: #2a0d14; stroke-width: 1.5; }
    svg.drape .la { fill: #d89a3a; } svg.drape .lb { fill: #a8682a; } svg.drape .la, svg.drape .lb { stroke: #2a0d14; stroke-width: 1.3; stroke-linejoin: round; }
    svg.drape .tie { stroke: #c0281a; stroke-width: 5; } svg.drape .hand { stroke: #8a5028; stroke-width: 4; } svg.drape .nail { stroke: #1a0e0a; stroke-width: 4; stroke-linecap: round; }

    svg.wall .in { fill: var(--gw-auc-stage); } svg.wall .vag { stroke: rgba(255, 150, 80, .05); stroke-width: 3; }
    svg.wall .log { fill: #7a4020; stroke: #2a0d14; stroke-width: 2.5; } svg.wall .bark { stroke: rgba(0, 0, 0, .35); stroke-width: 2; }
    svg.wall .face { fill: #d89a5a; stroke: #2a0d14; stroke-width: 2; } svg.wall .ring { fill: none; stroke: #a8683a; stroke-width: 1.5; stroke-linecap: round; }
    svg.wall .horn { fill: #ffb040; stroke: #2a0d14; stroke-width: 2; stroke-linejoin: round; }
    svg.wall .plq { fill: #e6b878; stroke: #2a0d14; stroke-width: 2.5; stroke-linejoin: round; } svg.wall .plq2 { fill: none; stroke: #a8683a; stroke-width: 1.5; }
    svg.wall .ember { fill: #ff6a2a; stroke: #2a0d14; stroke-width: 1.5; } svg.wall .nail { stroke: #2a0d14; stroke-width: 4; stroke-linecap: round; }
    svg.wall .steam, svg.lectern .steam { fill: none; stroke: rgba(255, 230, 200, .35); stroke-width: 4; stroke-linecap: round; }
    svg.wall .st, svg.lectern .st { animation: rise 3s ease-in-out infinite; } svg.wall .s2 { animation-delay: 1.5s; }
    :host([paused]) svg.wall .st, :host([paused]) svg.lectern .st { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg.wall .st, svg.lectern .st { animation: none; } }
    @keyframes rise { 0% { transform: translateY(6px); opacity: 0; } 40% { opacity: 1; } 100% { transform: translateY(-10px); opacity: 0; } }

    svg.floor .bd { fill: var(--gw-auc-floor); } svg.floor .bd2 { fill: rgba(255, 160, 90, .06); } svg.floor .gap { stroke: #170a06; stroke-width: 4; }
    svg.floor .grain { fill: none; stroke: rgba(0, 0, 0, .22); stroke-width: 1.5; } svg.floor .drop { fill: rgba(255, 220, 180, .35); }
    svg.floor .edge { stroke: #2a0d14; stroke-width: 4; }
    svg.floor .tub, svg.floor .tubr { fill: #a8683a; stroke: #2a0d14; stroke-width: 2.5; } svg.floor .hoop { stroke: #2a0d14; stroke-width: 3; } svg.floor .water { stroke: #ffb040; stroke-width: 3; }

    svg.pedestal .leg, svg.pedestal .rail { fill: #7a4020; stroke: #2a0d14; stroke-width: 2.5; } svg.pedestal .bark { stroke: rgba(0, 0, 0, .3); stroke-width: 2; }
    svg.pedestal .face { fill: #d89a5a; stroke: #2a0d14; stroke-width: 2; } svg.pedestal .ring { fill: none; stroke: #a8683a; stroke-width: 1.5; stroke-linecap: round; }
    svg.pedestal .slat { fill: #e6b878; stroke: #2a0d14; stroke-width: 2.2; } svg.pedestal .gap { stroke: #2a0d14; stroke-width: 1.5; }
    svg.pedestal .nail { stroke: #2a0d14; stroke-width: 3.5; stroke-linecap: round; } svg.pedestal .sh { fill: rgba(0, 0, 0, .4); }

    svg.lectern .tub { fill: #a8683a; stroke: #2a0d14; stroke-width: 2.5; stroke-linejoin: round; } svg.lectern .stave { stroke: rgba(42, 13, 20, .45); stroke-width: 2; }
    svg.lectern .hoop { stroke: #1a0e0a; stroke-width: 5; } svg.lectern .rim { fill: #8a5028; stroke: #2a0d14; stroke-width: 2.5; }
    svg.lectern .horn { fill: #ffb040; stroke: #2a0d14; stroke-width: 2; stroke-linejoin: round; }
    svg.lectern .plank { fill: #c99860; stroke: #2a0d14; stroke-width: 2.5; stroke-linejoin: round; } svg.lectern .pf { fill: var(--gw-auc-lectern); }
    svg.lectern .nail { stroke: #2a0d14; stroke-width: 3.5; stroke-linecap: round; }
    svg.lectern .ladle { stroke: #8a5028; stroke-width: 4; stroke-linecap: round; } svg.lectern .bowl { fill: #a8683a; stroke: #2a0d14; stroke-width: 2; }

    svg.plate .horn { fill: #ffb040; stroke: #2a0d14; stroke-width: 2; stroke-linejoin: round; }
    svg.plate .plank { fill: #c99860; stroke: #2a0d14; stroke-width: 2.5; stroke-linejoin: round; } svg.plate .burn { fill: none; stroke: #6a3018; stroke-width: 7; stroke-opacity: .5; }
    svg.plate .pf { fill: var(--gw-auc-plate); } svg.plate .nail { stroke: #2a0d14; stroke-width: 3.5; stroke-linecap: round; }
  `};function to(t){let e=43758.5453*Math.sin(127.1*t+311.7);return e-Math.floor(e)}let tn={k:"ink",w:"bone",b:"bone2",o:"ochre",r:"red",s:"rock",S:"rock2",L:"rock3",f:"fl",y:"fl2",m:"wood"},th=["rock2","rock","rock3","wood","bone2","bone","ochre","red","fl","fl2","ink"];class td{m=new Map;set(t,e,a){return this.m.set(`${t},${e}`,a),this}rect(t,e,a,s,l){for(let r=e;r<e+s;r++)for(let e=t;e<t+a;e++)this.set(e,r,l);return this}sprite(t,e,a,s=!1){let l=Math.max(...t.map(t=>t.length));return t.forEach((t,r)=>{for(let i=0;i<t.length;i++){let o=tn[t[i]];o&&this.set(s?e+l-1-i:e+i,a+r,o)}}),this}paths(t,e,a){let s=new Map;for(let[t,e]of this.m){let[a,l]=t.split(",").map(Number),r=s.get(e);r||(r=new Map,s.set(e,r));let i=r.get(l);i||(i=[],r.set(l,i)),i.push(a)}let l="";for(let r of[...th,...[...s.keys()].filter(t=>!th.includes(t))]){let i=s.get(r);if(!i)continue;let o="";for(let[s,l]of[...i].sort((t,e)=>t[0]-e[0])){l.sort((t,e)=>t-e);for(let r=0;r<l.length;){let i=r;for(;i+1<l.length&&l[i+1]===l[i]+1;)i++;o+=`M${t+l[r]*a} ${e+s*a}h${(i-r+1)*a}v${a}h${-(i-r+1)*a}z`,r=i+1}}l+=`<path class="${r}" d="${o}"></path>`}return l}}function tp(t,e,a,s,l){let r=`M${t*l} ${a(t)*l}`;for(let s=t;s<=e;s++)r+=`V${a(s)*l}H${(s+1)*l}`;for(let a=e;a>=t;a--)r+=`V${s(a)*l}H${a*l}`;return`${r}Z`}let tc=(t,e)=>t.map(([t,a])=>`M${t*e+e/2} ${a*e+e/2}h0`).join(""),tg=[".o.o.o.",".o.o.o.","oooooo.",".ooooo.","..ooo.."],tu=["o...o....",".o.o.....","..oo.....","..oooooo.","...ooooo.","...o..o..","...o..o.."],tw=[".r...","rrr.r",".r.r.",".rr..","r..r.","r..r."],tf=["..o.o..","o.ooo.o",".ooooo.","oooyooo",".ooooo.","o.ooo.o","..o.o.."],tv=["..kkkkkkkkk..",".kwwwwwwwwwk.","kwwwwwwwwwwbk","kwkkwwwwkkwbk","kwkkwwwwkkwbk","kwwwwkkwwwwbk",".kwwwwwwwwbk.","..kwkwkwkwk..","..kw.....wk..","..kw.....wk..","...k.....k..."],tb=["kk....kk","kwkkkkwk","kbwwwwbk","kwkkkkwk","kk....kk"],tk=["..f...",".ff.f.",".fyff.","ffyyf.","fyyyff",".fyyf."],tx=["...f..",".f.ff.",".ffyf.",".fyyff","ffyyyf",".fyyf."],tm={legion:z,cats:R,monkeys:Q,veggies:X,"42brothers":ta,cherts:ti,ugabugi:{id:"ugabugi",cta:"Уга! Ставлю",motto:"Уга! Обмен",gavelPivot:[117.5,57.5],valance:L.p(t=>{let e=Math.max(3,Math.floor((t-22)/4)),a=Math.floor(t/4),s=Array(650).fill(0);for(let t=6,l=0;t<650;t+=10+Math.floor(14*to(++l))){let r=2+Math.floor(to(l+40)*(a-e-1)),i=r+1;for(let e=-i;e<=i;e++)t+e>=0&&t+e<650&&(s[t+e]=Math.max(s[t+e],r-Math.ceil(Math.abs(e)*r/(i+.5))))}let l=tp(0,649,()=>0,t=>e+s[t],4),r=[],i=[],o=[];for(let t=0;t<650;t++).25>to(3*t)&&r.push([t,1+Math.floor(to(t)*(e-1))]),s[t]>1&&.5>to(7*t)&&r.push([t,e+Math.floor(s[t]/2)]),s[t]>2&&s[t]>=(s[t-1]??0)&&s[t]>=(s[t+1]??0)&&.5>to(t+9)&&i.push([t,e+s[t]+1]),t%60==30&&o.push([t,1],[t+1,1],[t+2,1],[t+1,2]);return`<svg class="valance" viewBox="0 0 2600 ${t}" preserveAspectRatio="xMidYMin slice" shape-rendering="crispEdges" aria-hidden="true">
    <path class="rock" d="${l}"></path><path class="hi" d="${tc(r,4)}"></path><path class="och" d="${tc(o,4)}"></path>
    <path class="wet" d="${tc(i,4)}"></path></svg>`}),drape:L.O(()=>{let t=t=>11+Math.round(1.5*Math.sin(.21*t)+1.2*to(t)),e="M0 0";for(let a=0;a<150;a++)e+=`H${4*t(a)}V${(a+1)*4}`;e+="H0Z";let a=[],s=[];for(let e=0;e<150;e++).5>to(5*e)&&a.push([Math.floor(9*to(e+2)),e]),s.push([t(e)-1,e]);let l=new td().sprite(tg,2,100).sprite(tg,4,108,!0),r=new td().rect(12,58,2,14,"wood").sprite(tb.map(t=>t.slice(0,6)),10,64).rect(11,57,4,2,"ink"),i=new td().sprite(tk,10,51),o=new td().sprite(tx,10,51);return`<svg class="drape" viewBox="0 0 64 600" preserveAspectRatio="xMidYMin slice" shape-rendering="crispEdges" aria-hidden="true">
    <path class="rock" d="${e}"></path><path class="hi" d="${tc(a,4)}"></path><path class="shd" d="${tc(s,4)}"></path>
    ${l.paths(0,0,4)}${r.paths(0,0,4)}<g class="fa">${i.paths(0,0,4)}</g><g class="fb">${o.paths(0,0,4)}</g></svg>`}),wall:L.O(()=>{let t=t=>34-Math.round(Math.sqrt(Math.max(0,441-(t+.5-30)**2))),e=t=>Math.min(30,34-Math.round(Math.sqrt(Math.max(0,900-(t+.5-30)**2)))+Math.floor(2*to(t+21))),a=tp(0,59,e,()=>88,5)+tp(9,50,t,()=>88,5),s=[],l=[];for(let e=9;e<51;e++)s.push([e,t(e)-1]);for(let e=t(9);e<88;e++)s.push([8,e],[51,e]);for(let a=0;a<90;a++){let s=Math.floor(60*to(a)),r=4+Math.floor(84*to(a+50));r>e(s)&&(s<8||s>51||r<t(Math.min(50,Math.max(9,s)))-1)&&l.push([s,r])}let r=new td().sprite(tu,0,30).sprite(tw,2,44).sprite(tw,2,60,!0).sprite(tg,1,74).sprite(tf,52,28).sprite(tu,51,46,!0).sprite(tw,53,62).sprite(tg,52,76,!0).sprite(tv,24,0).rect(25,11,1,4,"bone").rect(35,11,1,4,"bone").rect(24,14,3,1,"ink").rect(34,14,3,1,"ink");return`<svg class="wall" viewBox="0 0 300 440" preserveAspectRatio="xMidYMax meet" shape-rendering="crispEdges" aria-hidden="true">
    <path class="in" d="${tp(9,50,t,()=>88,5)}"></path>
    <path class="rock" d="${a}" fill-rule="evenodd"></path><path class="hi" d="${tc(l,5)}"></path><path class="edge" d="${tc(s,5)}"></path>
    ${r.paths(0,0,5)}</svg>`}),floor:L.O(()=>{let t="";for(let[e,a]of[[7,37],[14,53],[19,29]]){t+=`M0 ${5*e}`;for(let s=0;s<520;s+=a)t+=`H${5*s}V${(e+Math.floor(s/a)%2)*5}`;t+="H2600"}let e=[],a=[];for(let t=0;t<140;t++)(t%3?e:a).push([Math.floor(520*to(t)),3+Math.floor(20*to(t+400))]);let s=new td;for(let t=40;t<520;t+=130)s.sprite(tb,t+Math.floor(30*to(t)),9+Math.floor(10*to(t+1)));return`<svg class="floor" viewBox="0 0 2600 118" preserveAspectRatio="xMidYMin slice" shape-rendering="crispEdges" aria-hidden="true">
    <rect class="fl0" x="0" y="0" width="2600" height="118"></rect><path class="fl1" d="M0 35H2600V70H0Z"></path>
    <path class="seam" d="${t}"></path><path class="peb" d="${tc(e,5)}"></path><path class="peb2" d="${tc(a,5)}"></path>
    <path class="lip" d="M0 0H2600V5H0Z"></path>${s.paths(0,0,5)}</svg>`}),pedestal:L.O(()=>{let t=tp(3,44,t=>t<5||t>42?2:1,t=>t<4||t>43?4:5,5),e=tp(8,16,t=>8===t||16===t?6:5,t=>8===t||16===t?20:21,5)+tp(31,39,t=>31===t||39===t?6:5,t=>31===t||39===t?20:21,5),a=new td;for(let t=0;t<6;t++)a.set(18+2*t,3+t%2,"ochre");return a.sprite(tg.map(t=>t.replaceAll("o","r")),10,10).set(34,12,"rock3").set(35,13,"rock3").set(35,14,"rock3"),`<svg class="pedestal" viewBox="0 0 240 110" shape-rendering="crispEdges" aria-hidden="true">
    <path class="sh" d="M20 104H220V110H20Z"></path><path class="leg" d="${e}"></path><path class="slab" d="${t}"></path>
    <path class="top" d="M25 5H215V10H25Z"></path>${a.paths(0,0,5)}</svg>`}),lectern:L.O(()=>{let t=[8,6,5,4,4,3,3,3],e=e=>e<t.length?t[e]:e>43-t.length?t[43-e]:3,a=new td().sprite(tg,1,11).sprite(tb,31,0);for(let[t,e]of[[3,20],[4,21],[40,6],[41,7],[39,20]])a.set(t,e,"rock3");return`<svg class="lectern" viewBox="0 0 220 120" shape-rendering="crispEdges" aria-hidden="true">
    <path class="boul" d="${tp(0,43,e,()=>24,5)}"></path><path class="hi2" d="${tp(2,41,t=>e(t)+1,t=>e(t)+2,5)}"></path>
    <path class="face" d="M26 40H194V88H26Z"></path><path class="pf" d="M30 44H190V84H30Z"></path>${a.paths(0,0,5)}</svg>`}),plate:L.O(()=>`<svg class="plate" viewBox="0 0 220 56" shape-rendering="crispEdges" aria-hidden="true">
    <path class="tab" d="${tp(1,53,t=>t<3||t>51?2:1,t=>t<3||t>51?12:13,4)}"></path>
    <path class="pf" d="M24 10H196V46H24Z"></path><path class="ch" d="M20 6H200V50H20Z"></path>
    <path class="och" d="${tc([[2,6],[3,6],[2,7],[51,6],[52,6],[52,7]],4)}"></path></svg>`),css:`
    /* the number font is wide: the clock \xab2 ч 39 мин\xbb gets a smaller size to stay on one line (stage.ts) */
    .hall { --auc-clock-k: 11cqi; }
    .hall { background: radial-gradient(ellipse 40px 24px at 30% 40%, rgba(255, 220, 170, .05) 0 60%, transparent 62%) 0 0 / 120px 90px,
      radial-gradient(ellipse 30px 20px at 70% 70%, rgba(0, 0, 0, .22) 0 60%, transparent 62%) 0 0 / 100px 80px,
      linear-gradient(90deg, rgba(220, 154, 70, .05), transparent 30%, transparent 70%, rgba(220, 154, 70, .05)),
      var(--gw-auc-wall); }

    svg.valance .rock { fill: #3e3024; stroke: #2a1a12; stroke-width: 3; } svg.valance .hi { stroke: #5a4a38; stroke-width: 4; stroke-linecap: square; }
    svg.valance .och { stroke: var(--gw-auc-trim); stroke-width: 4; stroke-linecap: square; } svg.valance .sh { stroke: rgba(0, 0, 0, .3); stroke-width: 4; }
    svg.valance .wet { stroke: #c8b8a0; stroke-width: 4; stroke-linecap: square; }

    svg.drape .rock { fill: #4a3a2c; stroke: #2a1a12; stroke-width: 3; } svg.drape .hi { stroke: #5e4c3a; stroke-width: 4; stroke-linecap: square; }
    svg.drape .shd { stroke: #3a2c20; stroke-width: 4; stroke-linecap: square; }
    svg.drape .ochre { fill: var(--gw-auc-trim); } svg.drape .wood { fill: #7a5230; } svg.drape .bone { fill: #e8dcc0; } svg.drape .bone2 { fill: #c0b090; } svg.drape .ink { fill: #2a1a12; }
    svg.drape .fl { fill: #f08a24; } svg.drape .fl2 { fill: #ffd866; }
    svg.drape .fa { animation: fa .6s steps(1) infinite; } svg.drape .fb { opacity: 0; animation: fb .6s steps(1) infinite; }
    :host([paused]) svg.drape .fa, :host([paused]) svg.drape .fb { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { svg.drape .fa, svg.drape .fb { animation: none; } }
    @keyframes fa { 0% { opacity: 1; } 50% { opacity: 0; } }
    @keyframes fb { 0% { opacity: 0; } 50% { opacity: 1; } }

    svg.wall .in { fill: var(--gw-auc-stage); } svg.wall .rock { fill: #4a3a2c; } svg.wall .hi { stroke: #5e4c3a; stroke-width: 5; stroke-linecap: square; }
    svg.wall .edge { stroke: #2a1a12; stroke-width: 5; stroke-linecap: square; }
    svg.wall .ochre { fill: var(--gw-auc-trim); } svg.wall .red { fill: #b0482c; } svg.wall .fl2 { fill: #ffd866; }
    svg.wall .bone { fill: #e8dcc0; } svg.wall .bone2 { fill: #c0b090; } svg.wall .ink { fill: #2a1a12; }

    svg.floor .fl0 { fill: var(--gw-auc-floor); } svg.floor .fl1 { fill: rgba(255, 220, 170, .05); } svg.floor .seam { fill: none; stroke: #2a1a12; stroke-width: 3; }
    svg.floor .peb { stroke: #6e5a44; stroke-width: 5; stroke-linecap: square; } svg.floor .peb2 { stroke: #8c8478; stroke-width: 5; stroke-linecap: square; }
    svg.floor .lip { fill: #2a1a12; } svg.floor .bone { fill: #e8dcc0; } svg.floor .bone2 { fill: #c0b090; } svg.floor .ink { fill: #2a1a12; }

    svg.pedestal .slab { fill: #a09888; stroke: #2a1a12; stroke-width: 3; } svg.pedestal .top { fill: #b8b0a0; }
    svg.pedestal .leg { fill: #6e665c; stroke: #2a1a12; stroke-width: 3; } svg.pedestal .ochre { fill: var(--gw-auc-trim); } svg.pedestal .red { fill: #b0482c; }
    svg.pedestal .rock3 { fill: #4a443c; } svg.pedestal .sh { fill: rgba(0, 0, 0, .35); }

    svg.lectern .boul { fill: #6e665c; stroke: #2a1a12; stroke-width: 3; } svg.lectern .hi2 { fill: #8c8478; }
    svg.lectern .face { fill: #2a1a12; } svg.lectern .pf { fill: var(--gw-auc-lectern); }
    svg.lectern .ochre { fill: var(--gw-auc-trim); } svg.lectern .rock3 { fill: #4a443c; }
    svg.lectern .bone { fill: #e8dcc0; } svg.lectern .bone2 { fill: #c0b090; } svg.lectern .ink { fill: #2a1a12; }

    svg.plate .tab { fill: #6e665c; stroke: #2a1a12; stroke-width: 3; } svg.plate .pf { fill: var(--gw-auc-plate); }
    svg.plate .ch { fill: none; stroke: #4a443c; stroke-width: 2; } svg.plate .och { stroke: var(--gw-auc-trim); stroke-width: 4; stroke-linecap: square; }
  `}},t$="Гордей",tM={hello:["Добро пожаловать! Торги - мой хлеб.","Присаживайся, сейчас будет жарко.","Кто смел, тот и купил. Смотри!"],bid:["Ставка! Вот это по-нашему.","Есть! Кто больше?","Приняли. Сердце стучит, да?"],outbid:["Тебя перебили. Ну, держись!","Ай, обошли! Отыграешься?","Перебили - не горюй, торги живые."],count1:["Раз! Кто больше?","Раз... Неужто никто?"],count2:["Два! Решайтесь!","Два... Последний шанс!"],sold:["Продано! Молоток упал.","Продано! Чистая работа.","Продано - и без обид."],unsold:["Не продано. Бывает.","Никто не взял. Жаль, лот хорош!"],buy:["Выкуп! Быстро и без нервов.","Забрал сразу - уважаю.","Выкупил! Торги закрыты."],mine:["Свои лоты - моя слабость. Смотрим!","Твой товар. Продадим дорого!"],listed:["Лот выставлен! Зови народ.","Выставил. Теперь ждём азарта.","На столе! Посмотрим, кто клюнет."],refused:["Не вышло. Глянь на правила.","Нет, так не пойдёт."],gone:["Этот лот уже ушёл с торгов.","Этот лот уже ушёл с торгов. Глянь другие!"],poor:["Монет маловато для такой ставки.","Кошелёк худоват. Поищем дешевле?"]},ty=new Set(Object.keys(tM).filter(t=>"hello"!==t));var tH=a("G1"),tZ=a("p5"),tq=a("Fd"),tV=a("VE"),tL=a("vI");let tC=t=>String(t).padStart(2,"0");function t_(t,e){let a=t-e;return a<=0?"скоро":a>=36e5?`${Math.floor(a/36e5)} ч ${Math.floor(a%36e5/6e4)} мин`:`${tC(Math.floor(a/6e4))}:${tC(Math.floor(a%6e4/1e3))}`}function tS(t,e){let a=t-e;return a<=0?"скоро":a>=36e5?t_(t,e):`${String(Math.ceil(a/6e4))} мин`}let tj=[{id:"all",label:"Всё",slots:[]},{id:"weapon",label:"Оружие",slots:["weapon"]},{id:"armor",label:"Броня",slots:["armor"]},{id:"helmet",label:"Шлемы",slots:["helmet"]},{id:"shield",label:"Щиты",slots:["shield"]},{id:"trinket",label:"Амулеты",slots:["trinket"]},{id:"material",label:"Материалы",slots:["material"]},{id:"food",label:"Еда и зелья",slots:["food","potion"]},{id:"other",label:"Прочее",slots:["scroll","relic"]}],tz=t=>t.trim().toLowerCase().replaceAll("ё","е"),tP=t=>t>0?`${String(t)} ст.`:"без ставок",tA=(t,e,a)=>`${t}${e>0?` +${String(e)}`:""}${a>1?` \xd7${String(a)}`:""}`;function tO(t){return{fee:tZ.j(t),commissionPct:5,netFrom:t-tZ.jO(t)}}var tB=a("B"),tU=a("iR"),tR=a("tGU");a("PP"),a("U9"),a("cs");let tY=[{id:"end",label:"Скоро конец"},{id:"cheap",label:"Дешевле"},{id:"dear",label:"Дороже"},{id:"new",label:"Новые"}],tI=String(Math.floor(tZ.r/100)).length;class tE{section="all";sort="end";rar="";role="";enh="";pmin="";pmax="";search="";rows=[];next=null;my=null;busy=!1;failed=!1;drawer=!1;items=null;#_=0;#S=0;cut=!1;#t;constructor(t){this.#t=t}query(){let t=function(t,e,a){let s=tj.find(e=>e.id===t)??tj[0],l=tz(e),r=s.slots.length?{slot:s.slots.join(",")}:{};if(!l)return r;if(!a)return"none";let i=Object.values(a).filter(t=>(!s.slots.length||s.slots.includes(t.slot))&&[t.name,t.kind,...Object.values(t.names??{})].some(t=>!!t&&tz(t).includes(l))).map(t=>t.id);return i.length?{...r,items:i.slice(0,50),...i.length>50?{cut:!0}:{}}:"none"}(this.section,this.search,this.items);if(this.cut="none"!==t&&!!t.cut,"none"===t)return"none";let e=t=>/^\d{1,9}$/.test(t.trim())?Math.min(100*Number(t.trim()),tZ.r):void 0,a={tab:"all",sort:this.sort,...t.slot?{slot:t.slot}:{},...t.items?{items:t.items}:{}};this.rar&&(a.rar=this.rar),this.role&&(a.role=this.role),this.enh&&(a.enh=this.enh);let s=e(this.pmin),l=e(this.pmax);return void 0!==s&&(a.pmin=s),void 0!==l&&(a.pmax=l),"end"===a.sort&&delete a.sort,a}adopt(t){this.#_++,this.rows=t.rows,this.next=t.next,this.failed=!1,this.busy=!1,t.my&&(this.my=t.my)}async reload(){if(this.#t.bg()||!this.#t.alive())return;let t=++this.#_,e=this.query();if("none"===e){this.rows=[],this.next=null,this.failed=!1,this.busy=!1,this.#t.requestUpdate();return}this.busy=!0,this.#t.requestUpdate();let a=await H(this.#t.ch(),e);t===this.#_&&(this.busy=!1,"down"===a||"slow"in a?this.failed=!0:this.adopt(a),this.#t.requestUpdate())}async more(){let t=this.next,e=this.query();if(!t||"none"===e||this.busy||this.#t.bg())return;let a=++this.#_;this.busy=!0,this.#t.requestUpdate();let s=await H(this.#t.ch(),{...e,after:t});if(a===this.#_){if(this.busy=!1,"down"===s||"slow"in s)this.failed=!0;else{let t=new Set(this.rows.map(t=>t.key));this.rows=[...this.rows,...s.rows.filter(e=>!t.has(e.key))],this.next=s.next,this.failed=!1}this.#t.requestUpdate()}}patch(t,e){let a=this.rows.find(e=>e.key===t);a&&(a.price!==e.price||a.bids!==e.bids||a.end!==e.end)&&(this.rows=this.rows.map(t=>t===a?{...a,price:e.price,bids:e.bids,end:e.end}:t))}#j(t,e){this[t]!==e&&(this[t]=e,this.reload())}#z(t){this.search=t;let e=++this.#S;p.u(400).then(()=>{e===this.#S&&this.reload()})}get count(){let t;return this.next?`${String(this.rows.length)}+ лотов`:(t=this.rows.length,`${String(t)} ${tL.L(t,"лот","лота","лотов")}`)}#P(){let t=[this.rar,this.role,this.enh,this.pmin.trim(),this.pmax.trim()].filter(Boolean).length;return(0,s.q)`<details class="filters"><summary>Фильтры${t?` (${String(t)})`:""}</summary><div class="fgrid">
      <label>Редкость<select @change=${t=>{this.#j("rar",t.target.value)}}><option value="" ?selected=${!this.rar}>любая</option>
        ${tB.o.map(t=>(0,s.q)`<option value=${t} ?selected=${this.rar===t}>${tB.O[t]}</option>`)}</select></label>
      <label>Класс<select @change=${t=>{this.#j("role",t.target.value)}}><option value="" ?selected=${!this.role}>любой</option>
        ${tR.Q.map(t=>(0,s.q)`<option value=${t.id} ?selected=${this.role===t.id}>${t.label}</option>`)}</select></label>
      <label>Заточка от<select @change=${t=>{this.#j("enh",t.target.value)}}><option value="" ?selected=${!this.enh}>любая</option>
        ${Array.from({length:15},(t,e)=>(0,s.q)`<option value=${String(e+1)} ?selected=${this.enh===String(e+1)}>+${e+1}</option>`)}</select></label>
      <div class="price"><span class="pl">Цена, <lg-icon set="ui" name="coin-s" label="серебро"></lg-icon></span>
        <input aria-label="Цена от, серебро" placeholder="от" inputmode="numeric" maxlength=${tI} .value=${this.pmin} @change=${t=>{this.#j("pmin",t.target.value)}}>
        <input aria-label="Цена до, серебро" placeholder="до" inputmode="numeric" maxlength=${tI} .value=${this.pmax} @change=${t=>{this.#j("pmax",t.target.value)}}></div>
    </div></details>`}#A(t,e,a){let l=t.key===e,r=d.P(t.item),i=r?.name??t.item;return(0,s.q)`<li><button class=${l?"lot sel":"lot"} type="button" aria-current=${l?"true":s.$} data-key=${t.key}
        @click=${()=>{this.drawer=!1,l?this.#t.requestUpdate():this.#t.pick(t)}}>
      <lg-item-art item=${t.item} size="48" .n=${t.n} .enh=${t.enh}></lg-item-art>
      <span class="t"><b class="nm">${tA(i,t.enh,t.n)}</b><span class="sub">${r?.kind?(0,s.q)`<span class="kind">${r.kind} ·</span>`:s.$}<span class="bids">${tP(t.bids)} ·</span><span class="left">${tS(t.end,a)}</span></span>
        ${t.mine?(0,s.q)`<span class="mark">твой лот</span>`:t.lead?(0,s.q)`<span class="mark lead">ведёшь</span>`:s.$}</span>
      <lg-coins class="pr" short .n=${t.price}></lg-coins></button></li>`}render(t){let e=t.phone&&this.drawer;return(0,s.q)`<aside class=${e?"catalog open":"catalog"} aria-label="Каталог лотов" role=${e?"dialog":s.$} aria-modal=${e?"true":s.$}
        @keydown=${t=>{e&&"Escape"===t.key&&(t.stopPropagation(),this.close())}}>
      ${t.phone?(0,s.q)`<div class="dhead"><b>Каталог</b><button class="x" type="button" @click=${()=>{this.close()}}>Закрыть</button></div>`:s.$}
      <input class="search" type="search" aria-label="Поиск лота" placeholder="Поиск: название вещи" maxlength="40" .value=${this.search}
        @input=${t=>{this.#z(t.target.value)}}>
      <div class="secs" role="group" aria-label="Разделы">${tj.map(t=>(0,s.q)`<button type="button" class="chip" aria-pressed=${this.section===t.id?"true":"false"}
        @click=${()=>{this.#j("section",t.id)}}>${t.label}</button>`)}</div>
      <div class="tools"><label class="sort">Порядок<select @change=${t=>{let e=t.target.value;e!==this.sort&&(this.sort=e,this.reload())}}>
        ${tY.map(t=>(0,s.q)`<option value=${t.id} ?selected=${this.sort===t.id}>${t.label}</option>`)}</select></label></div>
      ${this.#P()}
      ${this.cut?(0,s.q)`<p class="note" role="status">Найдено много вещей - уточни поиск</p>`:s.$}
      ${this.failed?(0,s.q)`<p class="note bad" role="status">Лоты не загрузились - попробуй ещё раз</p>`:s.$}
      ${this.rows.length?(0,s.q)`<ul class="lots" aria-busy=${this.busy?"true":"false"}>${this.rows.map(e=>this.#A(e,t.stage,t.now))}</ul>`:(0,s.q)`<p class="note">${this.busy?"Ищем лоты…":this.search.trim()?"Ничего не нашлось":"Лотов нет"}</p>`}
      ${this.next?(0,s.q)`<button class="more" type="button" ?disabled=${this.busy} @click=${()=>{this.more()}}>Ещё лоты</button>`:s.$}
    </aside>`}opener(t=!1){return(0,s.q)`<button class="cat-open" type="button" aria-haspopup="dialog" aria-expanded=${this.drawer?"true":"false"}
      @click=${()=>{this.drawer=!0,this.#t.requestUpdate()}}>${t?"Каталог":`Каталог: ${this.count}`}</button>`}close(){this.drawer&&(this.drawer=!1,this.#t.requestUpdate())}}let tT=s.A`
  .catalog { display: flex; flex-direction: column; gap: 10px; padding: 12px 12px 16px; }
  .catalog input, .catalog select { box-sizing: border-box; min-height: 44px; padding: 6px 10px; border: 2px solid var(--gw-auc-trim); border-radius: var(--gw-rc, 8px);
    background: var(--gw-auc-stage); color: var(--gw-ink); font: 600 15px/1.2 var(--gw-tx); }
  .catalog input::placeholder { color: var(--gw-mute); }
  .search { width: 100%; }
  .secs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
  .chip { min-height: 44px; padding: 4px 6px; cursor: pointer; border: 2px solid var(--gw-auc-trim); border-radius: var(--gw-rt, 8px); background: var(--gw-auc-stage); color: var(--gw-ink);
    font: 700 14px/1.1 var(--gw-tx); }
  .chip[aria-pressed="true"] { background: var(--gw-auc-plate); color: var(--gw-on-auc-plate); }
  .tools { display: flex; gap: 8px; align-items: center; }
  .sort, .fgrid label { display: grid; gap: 4px; flex: 1; font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); }
  .filters summary { min-height: 44px; display: flex; align-items: center; padding: 0 12px; cursor: pointer; border: 2px solid var(--gw-auc-trim); border-radius: var(--gw-rc, 8px);
    font: 700 15px/1.2 var(--gw-tx); color: var(--gw-title); }
  .fgrid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding-top: 8px; }
  .price { grid-column: 1 / -1; display: grid; grid-template-columns: auto 1fr 1fr; gap: 6px; align-items: center; }
  .price input { width: 100%; min-width: 0; }
  .pl { display: flex; align-items: center; gap: 4px; font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); --lg-icon-size: 18px; }
  .note { margin: 6px 2px; color: var(--gw-mute); }
  .note.bad { color: var(--gw-title); }
  .lots { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
  .lot { width: 100%; display: grid; grid-template-columns: 52px minmax(0, 1fr) auto; gap: 10px; align-items: center; min-height: 60px; padding: 6px 8px; cursor: pointer; text-align: left;
    border: 2px solid transparent; border-radius: var(--gw-rc, 8px); background: transparent; color: var(--gw-ink); }
  .lot:hover { border-color: var(--gw-auc-trim); }
  .lot.sel { background: var(--gw-auc-row-hi); border-color: var(--gw-auc-trim); }
  .lot .t { display: grid; gap: 2px; min-width: 0; }
  .lot .nm { overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow-wrap: break-word; font: 700 15px/1.2 var(--gw-tx); color: var(--gw-title); }
  /* the bids and the time left are never cut: no room for both - the time goes to the next line (the dot stays behind the bids) */
  .lot .sub { display: flex; flex-wrap: wrap; column-gap: 4px; min-width: 0; white-space: nowrap; font: 600 13px/1.2 var(--gw-tx); color: var(--gw-mute); }
  .mark { justify-self: start; padding: 1px 8px; border-radius: 999px; background: var(--gw-auc-plate); color: var(--gw-on-auc-plate); font: 800 14px/1.3 var(--gw-tx); }
  .lot .pr { font: 700 14px/1 var(--gw-tx); --lg-coin-size: 16px; --lg-coin-wrap: nowrap; }
  .more, .cat-open, .dhead .x { min-height: 44px; padding: 6px 18px; cursor: pointer; border: 3px solid var(--gw-auc-trim); border-radius: var(--gw-rt, 8px); background: var(--gw-auc-plate);
    color: var(--gw-on-auc-plate); font: var(--gw-btw, 700) 16px/1 var(--gw-bt, var(--gw-tx)); text-transform: var(--gw-btn-case, none); box-shadow: 0 3px 0 rgba(0, 0, 0, .45); }
  .more[disabled] { opacity: .6; cursor: default; }
  .dhead { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .dhead b { font: var(--gw-hdw, 400) 20px/1 var(--gw-hd); color: var(--gw-title); text-transform: var(--gw-hd-case, none); }
  .cat-open { display: none; }
`;class tD{row=null;lot=void 0;scene=null;gone=!1;#_=0;#O=[0,0];#B=!1;#U=null;#R=!1;#t;constructor(t){this.#t=t}get key(){return this.row?.key??null}get closed(){return!!this.scene?.done||this.gone}get end(){return this.scene?.end??this.row?.end??0}show(t,e){if(t.key===this.key&&!e)return;let a=t.key===this.key;this.row=t,a||(this.scene=null,this.lot=void 0,this.gone=!1,this.#B=!1,this.#U=null,this.#R=!1,this.#O=[0,0]),this.#t.watch(t.key),e&&this.#e(t.lot),t.mine&&!a&&this.#t.talk("mine"),this.#t.requestUpdate()}open(t,e){let a=e.find(e=>e.lot===t);a?this.show(a,!1):this.#e(t,e[0]??!0)}async #e(t,e=!1){let a=++this.#_,s=await async function(t,e,a=m.G){return await m.a(`/api/auction/lot?${new URLSearchParams({ch:t,id:String(e)})}`,t=>{let e=M.D(t).lot;return null===e?null:function(t){let e=u(t);if(!e)return null;let a=k(e.row),s=b(e.hist),l=u(e.seller);return a&&s&&l&&f(l.nick)&&v(l.ch,f)?{row:a,hist:s,seller:{nick:l.nick,ch:l.ch}}:null}(e)??"down"},a)}(this.#t.ch(),t);if(a===this.#_){if(!1!==e&&(null===s||"down"===s||"slow"in s)){!0!==e&&null===this.key&&this.show(e,!1),this.#t.talk("gone");return}if("down"===s||null!==s&&"slow"in s){this.lot=null,this.#t.requestUpdate();return}if(null===s){this.gone=!0,this.#Y(),this.#t.requestUpdate();return}if(!1!==e)this.show(s.row,!1);else if(s.row.key!==this.key)return;this.lot=s,this.row=void 0===s.row.max&&this.row?.key===s.row.key&&void 0!==this.row.max?{...s.row,max:this.row.max}:s.row,this.scene&&this.scene.end!==s.row.end&&(this.scene={...this.scene,end:s.row.end}),this.#t.requestUpdate()}}frame(t,e){if(t!==this.key)return;if(null===e){!this.#B&&this.row&&(this.#B=!0,this.#e(this.row.lot));return}let a=this.scene,s=this.#t.hero();this.scene=e,this.#t.moved(t,{price:e.price,bids:e.bids,end:e.end}),e.done?("cancel"===e.done||a?.done||this.#t.talk("sold"===e.done?"sold":"unsold"),"sold"!==e.done||a?.done||this.#t.hit(),this.#Y()):a&&e.bids>a.bids&&this.#t.talk(null!==s&&a.leadHero===s&&e.leadHero!==s?"outbid":"bid"),this.#t.requestUpdate()}tick(t){if(!this.row||this.closed)return;let e=this.end-t;e>0&&e<=5e3&&this.#O[1]!==this.end?(this.#O=[this.end,this.end],this.#t.talk("count2")):e>5e3&&e<=1e4&&this.#O[0]!==this.end&&(this.#O[0]=this.end,this.#t.talk("count1")),e<-1e4&&this.#U!==this.end&&(this.#U=this.end,this.#e(this.row.lot))}#Y(){this.#R||(this.#R=!0,this.#t.ended())}text(){let t=this.row;if(!t)return s.$;let e=tA(d.P(t.item)?.name??t.item,t.enh,t.n),a=e.length<=14?"l":e.length<=22?"m":"s",l=this.lot?.seller.nick??t.seller;return(0,s.q)`<p class="meta" title=${`Лот № ${String(t.lot)} \xb7 продаёт ${l}`}><span class="w">Лот </span>№ ${t.lot} · <span class="w">продаёт </span>${l}</p>
      <p class="name ${a}" title=${e}>${e}</p>`}item(t){let e=this.row;return e?(0,s.q)`<div class="glow" data-r=${tB.S(d.P(e.item)?.rarity)}></div>
      <lg-item-art class="big" item=${e.item} size=${t?80:128} .n=${e.n} .enh=${e.enh}></lg-item-art>`:s.$}info(t,e){let a=this.row;if(!a)return(0,s.q)`<div class="card"><p class="lbl">Лотов пока нет</p><p class="note">Выставь свою вещь или загляни позже</p></div>`;let l=this.scene,r=l?.price??a.price,i=l?.bids??a.bids,o=this.#t.hero(),n=l?.hist??this.lot?.hist??[],h=[...n].reverse(),d=l?.buyOpen??a.buyOpen,p=l?null!==o&&l.leadHero===o:a.lead,c=l?.lead??n.at(-1)?.nick??null,g=l?.done;return(0,s.q)`<div class="card bid">
        <div><p class="lbl">${"sold"===g?"Продано за":i?"Текущая ставка":"Старт"}</p><lg-coins class="price" short .n=${r}></lg-coins>
          <p class="lead">${a.mine?"Твой лот":p?"Ведёшь ты":c&&i?`Ведёт: ${c}`:"Ставок пока нет"}</p></div>
        <div><p class="lbl">До удара молотка</p>
          <p class="clock" role="timer">${"sold"===g?"Продано!":"cancel"===g?"Снят с торгов":g||this.gone?"Торги окончены":t_(this.end,t)}</p>
          ${d&&null!==a.buyout&&!this.closed?(0,s.q)`<p class="buy">Выкуп: <lg-coins short .n=${a.buyout}></lg-coins></p>`:s.$}</div>
      </div>
      ${h.length?(0,s.q)`<div class="card hist"><p class="lbl">Последние ставки</p>
        <ol>${h.slice(0,5).map(t=>(0,s.q)`<li><span>${t.nick}</span><lg-coins short .n=${t.sum}></lg-coins></li>`)}</ol></div>`:s.$}
      ${this.#I(a,e)}`}#I(t,e){let a=d.P(t.item);if(!a)return s.$;let l=tR.b(a),r=(t,e)=>{let a=tB.m(t?d.P(t):void 0);return a?tU.K(a,e):{}},i=r(a.id,t.enh),o=tB.R(a.slot)&&e?e[a.slot]:void 0,n=o?r(o.item,o.enh):{},h=tB.C.filter(t=>(i[t]??0)!==0||(n[t]??0)!==0),p=tB.R(a.slot)&&!!e,c=o?tA(d.P(o.item)?.name??o.item,o.enh,1):null;return(0,s.q)`<div class="card stats"><p class="lbl">${l.rarity}${l.slot?` \xb7 ${l.slot}`:""}${l.who?` \xb7 для: ${l.who}`:""}</p>
      ${p?(0,s.q)`<p class="note">${c?(0,s.q)`Надето: <b>${c}</b>`:"Слот пуст"}</p>`:s.$}
      ${h.length?(0,s.q)`<dl>${h.map(t=>{let e=i[t]??0,a=e-(n[t]??0);return(0,s.q)`<div><dt>${tB.X[t]}</dt><dd>${e}${p&&0!==a?(0,s.q)` <span class=${a>0?"up":"down"}>${a>0?`▲${String(a)}`:`▼${String(-a)}`}</span>`:s.$}</dd></div>`})}</dl>`:a.desc?(0,s.q)`<p class="note">${a.desc}</p>`:s.$}</div>`}}let tF=s.A`
  .lot-text { display: grid; align-content: center; gap: 2px; overflow: hidden; text-align: center; }
  .lot-text p { margin: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .lot-text .meta { font: 700 12px/1.2 var(--gw-tx); color: var(--gw-mute); }
  /* the niche is narrow: a long name takes a second line instead of dots, a short one is a line; --gw-lot-name - size of a short one, less in wide fonts */
  .lot-text p:is(.m, .s) { white-space: normal; overflow-wrap: break-word; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
  .lot-text .name { font: var(--gw-hdw, 400) var(--gw-lot-name, 20px)/1.15 var(--gw-hd); color: var(--gw-title); text-transform: var(--gw-hd-case, none); }
  .lot-text .name.m { font-size: 14px; } .lot-text .name.s { font-size: 13px; }
  .lot-item { display: grid; place-items: center; }
  .lot-item .glow { position: absolute; inset: 0; border-radius: 50%; opacity: .55;
    background: radial-gradient(closest-side, var(--gw-auc-glow), color-mix(in srgb, var(--g, var(--gw-r-common)) 45%, transparent) 55%, transparent); }
  .lot-item .glow[data-r="uncommon"] { --g: var(--gw-r-uncommon); } .lot-item .glow[data-r="rare"] { --g: var(--gw-r-rare); }
  .lot-item .glow[data-r="epic"] { --g: var(--gw-r-epic); } .lot-item .glow[data-r="legendary"] { --g: var(--gw-r-legendary); }
  .lot-item lg-item-art { position: relative; }
  .info { display: flex; flex-direction: column; gap: 8px; max-height: calc(100% - 84px - ${126}px); overflow: auto; scrollbar-width: thin; }
  .info .card { padding: 10px 12px; border: 2px solid var(--gw-auc-trim); border-radius: var(--gw-rc, 8px); background: var(--gw-auc-stage); color: var(--gw-ink); }
  .info p { margin: 0; }
  .info .lbl { font: 700 13px/1.3 var(--gw-tx); color: var(--gw-mute); text-transform: uppercase; letter-spacing: .04em; }
  .info .price { display: block; margin: 2px 0 6px; font: var(--gw-hdw, 400) 22px/1.1 var(--gw-num, var(--gw-hd)); color: var(--gw-title); --lg-coin-size: 22px; }
  .info .lead { margin-bottom: 6px; font-weight: 700; }
  /* the clock stays one line: its size follows the card width (wide display fonts get a smaller one) */
  .info .bid > div { container-type: inline-size; }
  .info .clock { font: var(--gw-hdw, 400) min(24px, var(--auc-clock-k, 13cqi))/1.1 var(--gw-num, var(--gw-hd)); color: var(--gw-title); white-space: nowrap; }
  .info .buy { margin-top: 6px; display: flex; gap: 6px; align-items: center; --lg-coin-size: 16px; }
  .info ol { list-style: none; margin: 4px 0 0; padding: 0; display: grid; gap: 3px; font-size: 14px; }
  .info ol li { display: flex; justify-content: space-between; gap: 8px; --lg-coin-size: 14px; }
  .info ol li span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .info .note { color: var(--gw-mute); font-size: 14px; }
  .info dl { display: grid; margin: 4px 0 0; }
  .info dl > div { display: flex; justify-content: space-between; gap: 8px; padding: 2px 0; }
  /* a stat row stays one line: the name gives way («…»), the number and its ▲/▼ do not wrap */
  .info dt { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--gw-ink); }
  .info dd { flex: none; margin: 0; white-space: nowrap; font-weight: 800; color: var(--gw-title); }
  .info .up, .info .down { font-size: 14px; } .info .down { color: var(--gw-mute); }
`,tQ=["","",""],tN=t=>{let e={g:Math.floor(t/1e4),s:Math.floor(t%1e4/100),b:t%100},a=t=>t?String(t):"";return[a(e.g),a(e.s),a(e.b)]},tG=t=>(function(t,e,a){let s=t=>{let e=t.trim();return""===e?0:/^\d{1,15}$/.test(e)?Number(e):null},l=s(t),r=s(e),i=s(a);if(null===l||null===r||null===i)return null;let o=1e4*l+100*r+i;return o>0&&o<=tZ.r?o:null})(t[0],t[1],t[2]),tW=["g","s","b"];function tK(t){let e=tV.V[t.style],a=e=>{let a=e.target.closest(".money"),s=[...a?.querySelectorAll("input")??[]].map(t=>t.value);t.on([s[0]??"",s[1]??"",s[2]??""])};return(0,s.q)`<fieldset class=${`money ${t.cls??""}`}><legend>${t.label}</legend>${tW.map((l,r)=>(0,s.q)`<label class="coin">
    <lg-icon name=${`coin-${l}`}></lg-icon><input type="text" inputmode="numeric" autocomplete="off" maxlength=${"g"===l?4:2} placeholder="0"
      aria-label=${`${t.label}: ${e[l][2]}`} .value=${t.vals[r]??""} @input=${a}></label>`)}</fieldset>`}function tX(t,e,a,s){if(void 0===e)return null===t?{why:"больше твоего предела",add:null,bad:!1}:{why:null,add:null,bad:!1};if(null===t||t<=e)return{why:`больше ${tV.g(e,s)}`,add:null,bad:null!==t};let l=t-e;return l>a?{why:"мало монет",add:l,bad:!0}:{why:null,add:l,bad:!1}}let tJ=(t,e,a)=>`Новый предел ${tV.g(t,a)} - ${null===e?"доплата (разница с твоим пределом)":`доплата ${tV.g(e,a)}`} спишется сразу`;class t0{pay=null;auto=!1;max=tQ;#x=null;#E=void 0;#t;constructor(t){this.#t=t}static min(t,e){return e?.min??tZ.A({start:t.price,price:t.price,bids:t.bids})}#T(t){t!==this.#x&&(this.#x=t,this.pay=null,this.auto=!1,this.max=tQ,this.#E=void 0)}render(t){let e=t.row;if(!e)return s.$;this.#T(e.key);let a=t.scene,l=!e.mine&&(a?null!==t.me&&a.leadHero===t.me:e.lead),r=this.#t,i=r.style(),o=r.blocked(!e.mine&&!l);if(o)return(0,s.q)`<p class="why" role="status">${o}</p>`;let n=r.busy(),h=a?.bids??e.bids;if(e.mine)return(0,s.q)`<div class="own"><p class="why">Это твой лот${h?" - на него уже ставят":""}</p>
        ${h?s.$:(0,s.q)`<button class="act ghost" type="button" ?disabled=${n} @click=${()=>{this.#D(e)}}>Снять с торгов</button>`}</div>`;let d=t0.min(e,a);if(l){let t=void 0===e.max?this.#E:Math.max(e.max,this.#E??0),a=tG(this.max),l=tX(a,t,r.coins(),i);return(0,s.q)`<div class="form lead">
        ${tK({label:"Новый предел",vals:this.max,style:i,on:t=>{this.max=t,r.requestUpdate()}})}
        <p class="hint" ?data-bad=${l.bad}>Ты ведёшь - ${l.why??(null===l.add?"доплата - разница с твоим пределом":(0,s.q)`доплата <lg-coins short .n=${l.add}></lg-coins>`)}</p>
        <button class="act cta" type="button" ?disabled=${!!l.why||n} @click=${()=>{l.why||null===a||this.#F(e,a,l.add)}}>Поднять предел</button></div>`}let p=this.auto?d:tG(this.pay??tN(d)),c=this.auto?tG(this.max):p,g=function(t,e="legion"){return null===t.pay||t.pay<t.min?{ok:!1,why:`не меньше ${tV.g(t.min,e)}`}:t.auto?null===t.max||t.max<t.pay?{ok:!1,why:`предел не меньше ${tV.g(t.pay,e)}`}:t.max>t.coins?{ok:!1,why:"мало монет"}:{ok:!0}:t.pay>t.coins?{ok:!1,why:"мало монет"}:{ok:!0}}({min:d,pay:p,auto:this.auto,max:c,coins:r.coins()},i),u=(a?.buyOpen??e.buyOpen)&&null!==e.buyout;return(0,s.q)`<div class="form">
      ${this.auto?tK({label:"Готов дать до",vals:this.max,style:i,on:t=>{this.max=t,r.requestUpdate()}}):tK({label:"Ставка",vals:this.pay??tN(d),style:i,on:t=>{this.pay=t,r.requestUpdate()}})}
      <p class="hint" ?data-bad=${!g.ok}>${g.ok?this.#Q(d,tZ.S(a?.price??e.price),i):g.why}</p>
      <label class="auto"><input type="checkbox" .checked=${this.auto} @change=${t=>{this.auto=t.target.checked,r.requestUpdate()}}>Автоставка</label>
      ${u?(0,s.q)`<button class="act ghost buy" type="button" ?disabled=${n} @click=${()=>{this.#N(e)}}><span class="bl">Выкупить за</span><span class="bs">Выкуп</span> <lg-coins short .n=${e.buyout}></lg-coins></button>`:s.$}
      <button class="act cta" type="button" ?disabled=${!g.ok||n} @click=${()=>{g.ok&&null!==p&&null!==c&&this.#G(e,d,p,c)}}>${t.cta}</button></div>`}#Q(t,e,a){return(0,s.q)`<span class="hw">не меньше ${tV.g(t,a)}, шаг ${tV.g(e,a)}<span class="dep"> · залог спишется сразу, перебьют - вернётся</span></span><span
      class="hc">от <lg-coins short .n=${t}></lg-coins> · шаг <lg-coins short .n=${e}></lg-coins></span>`}#G(t,e,a,s){let l=this.#t.style(),r=this.auto;this.#t.ask({title:r?"Автоставка":"Ставка",text:r?`Автоставка до ${tV.g(s,l)} - залог ${tV.g(s,l)} спишется сразу`:`Ставка ${tV.g(a,l)} - залог спишется сразу`,go:()=>{this.#t.run("auc.bid",r?{lot:t.lot,pay:e,max:s,auto:!0}:{lot:t.lot,pay:a,max:a},"bid").then(t=>{t&&(this.pay=null,this.max=tQ,this.#t.requestUpdate())})}})}#N(t){let e=t.buyout;null!==e&&this.#t.ask({title:"Выкуп",text:`Выкуп за ${tV.g(e,this.#t.style())} - монеты спишутся сразу`,go:()=>{this.#t.run("auc.buy",{lot:t.lot,price:e},"buy")}})}#F(t,e,a){this.#t.ask({title:"Поднять предел",text:tJ(e,a,this.#t.style()),go:()=>{this.#t.run("auc.raise",{lot:t.lot,max:e},"bid").then(t=>{t&&(this.max=tQ,this.#E=e,this.#t.requestUpdate())})}})}#D(t){this.#t.ask({title:"Снять лот?",text:"Лот уйдёт с торгов, ставок на него нет",go:()=>{this.#t.run("auc.cancel",{lot:t.lot},null)}})}}let t1=s.A`
  .bidbar { box-sizing: border-box; padding: 8px 12px; border: 3px solid var(--gw-auc-trim); border-radius: var(--gw-rc, 10px); background: var(--gw-auc-stage); color: var(--gw-ink);
    box-shadow: 0 4px 0 rgba(0, 0, 0, .45); }
  .bidbar .form { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; }
  .bidbar .form .hint { order: 9; flex: 1 0 100%; }
  .bidbar .own { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 14px; }
  .why { margin: 0; padding: 10px 4px; font: 700 16px/1.3 var(--gw-tx); color: var(--gw-title); text-align: center; }
  .bs { display: none; }
  .money { display: flex; align-items: center; gap: 6px; margin: 0; padding: 0; border: 0; min-width: 0; }
  .money legend { float: left; margin-right: 6px; padding: 0; font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); }
  .coin { display: inline-flex; align-items: center; gap: 3px; --lg-icon-size: calc(20px * var(--gw-coin-k, 1)); }
  .coin input { box-sizing: border-box; width: 56px; min-height: 44px; padding: 4px 6px; border: 2px solid var(--gw-auc-trim); border-radius: var(--gw-rc, 8px);
    background: var(--gw-auc-stage); color: var(--gw-ink); font: 700 17px/1 var(--gw-num, var(--gw-tx)); text-align: right; }
  .coin:first-of-type input { width: 66px; }
  .coin input::placeholder { color: var(--gw-mute); opacity: .55; }
  .hint { margin: 0; font: 600 14px/1.25 var(--gw-tx); color: var(--gw-mute); }
  .hint[data-bad] { color: var(--gw-title); }
  .hint .hc { display: none; }
  .auto { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; cursor: pointer; font: 700 15px/1.2 var(--gw-tx); }
  .auto input { width: 22px; height: 22px; margin: 0; accent-color: var(--gw-auc-trim); }
  .act { min-height: 44px; padding: 6px 18px; cursor: pointer; border: 3px solid var(--gw-auc-trim); border-radius: var(--gw-rt, 8px); background: var(--gw-auc-plate);
    color: var(--gw-on-auc-plate); font: var(--gw-btw, 700) 16px/1.1 var(--gw-bt, var(--gw-tx)); text-transform: var(--gw-btn-case, none); box-shadow: 0 3px 0 rgba(0, 0, 0, .45);
    display: inline-flex; align-items: center; justify-content: center; gap: 6px; --lg-coin-size: 16px; --lg-coin-wrap: nowrap; }
  .act.ghost { background: var(--gw-auc-stage); color: var(--gw-ink); }
  .act[disabled] { cursor: default; opacity: .55; }
  .act:not([disabled]):active { transform: translateY(2px); }
  .form .cta { margin-left: auto; min-width: 170px; }
  /* PC up to 1440 px: two rows - the fields, «Автоставка», the buyout; the hint (its own row with the main button, at most two lines; the
     deposit rule is said in the confirm layer) and the main button. The window keeps the stage above this height (PANEL2). */
  @media (max-width: 1440px) and (min-width: 761px) {
    .bidbar .form .hint { flex: 1 1 calc(100% - 260px); min-width: 0; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
    .hint .dep { display: none; }
    .bidbar .form .cta { order: 10; }
    .bl { display: none; } .bs { display: inline; }
  }
  /* phone (the panel pinned to the bottom of the hall): the hint as a thin line, then two rows - the fields; «Автоставка», a small «Выкуп» and the main button */
  @media (max-width: 760px) {
    .bidbar { padding: 4px 8px 6px; }
    .bidbar .form { display: grid; grid-template-columns: auto auto minmax(0, 1fr); gap: 4px 8px; }
    .bidbar .form .hint { order: -1; grid-column: 1 / -1; font-size: 14px; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    /* the thin line: the minimum and the step in coins (words would not fit); the deposit is said in the confirm layer */
    .hint .hw { display: none; }
    .hint .hc { display: inline-flex; align-items: center; gap: 4px; --lg-coin-size: 13px; --lg-coin-wrap: nowrap; }
    .bidbar .form .money { grid-column: 1 / -1; }
    .bidbar .form .money legend { min-width: 62px; margin-right: 2px; font-size: 14px; }
    .bidbar .form.lead .cta { grid-column: 1 / -1; }
    .auto { font-size: 14px; gap: 6px; }
    .buy { padding: 4px 8px; font-size: 14px; } .bl { display: none; } .bs { display: inline; }
    .form .cta { grid-column: 3; min-width: 0; margin: 0; padding: 4px 8px; font-size: 15px; white-space: normal; }
    .coin input { width: 52px; } .coin:first-of-type input { width: 60px; }
    .why { padding: 6px 4px; font-size: 15px; }
  }
`;class t2{tab="mine";rows=null;failed=!1;raiseFor=null;raise=tQ;#_=0;#t;constructor(t){this.#t=t}async load(t=this.tab){if(t!==this.tab&&(this.rows=null,this.raiseFor=null),this.tab=t,this.#t.bg())return;let e=++this.#_;this.#t.requestUpdate();let a=await H(this.#t.ch(),{tab:t});e===this.#_&&("down"===a||"slow"in a?this.failed=!0:(this.failed=!1,this.rows=a.rows,a.my&&this.#t.my(a.my)),this.#t.requestUpdate())}render(t){let e="mine"===this.tab,a=this.rows;return(0,s.q)`<h2>${e?"Мои лоты":"Мои ставки"}</h2>
      ${this.failed?(0,s.q)`<p class="note bad" role="status">Не загрузилось - попробуй ещё раз</p>`:s.$}
      ${null===a?(0,s.q)`<p class="note">Загружаем…</p>`:a.length?(0,s.q)`<ul class="rows">${a.map(e=>this.#A(e,t))}</ul>`:(0,s.q)`<p class="note">${e?"Ты пока ничего не выставил - загляни во вкладку «Выставить»":"Ставок нет. Перебитые ставки уходят отсюда - залог уже вернулся"}</p>`}`}#A(t,e){let a=this.#t,l=tA(d.P(t.item)?.name??t.item,t.enh,t.n),r=a.busy(),i=(0,s.q)`<button class="open" type="button" title="Открыть лот" @click=${()=>{a.show(t)}}>
      <lg-item-art item=${t.item} size="48" .n=${t.n} .enh=${t.enh}></lg-item-art>
      <span class="t"><b class="nm">${l}</b><span class="sub">${tP(t.bids)} · ${tS(t.end,e)}</span></span>
      <lg-coins class="pr" short .n=${t.price}></lg-coins></button>`;if("mine"===this.tab)return(0,s.q)`<li class="row" data-lot=${t.lot}>${i}
        <div class="acts">${t.bids?(0,s.q)`<span class="mark">есть ставки - снять нельзя</span>`:(0,s.q)`<button class="act ghost" type="button" ?disabled=${r} @click=${()=>{this.#D(t)}}>Снять</button>`}</div></li>`;let o=t.max??0,n=this.raiseFor===t.lot;return(0,s.q)`<li class="row" data-lot=${t.lot}>${i}
      <div class="acts">${t.lead?(0,s.q)`<span class="mark lead">ведёшь</span>`:s.$}
        <span class="lim">мой предел <lg-coins short .n=${o}></lg-coins></span>
        ${n||!t.lead?s.$:(0,s.q)`<button class="act ghost" type="button" ?disabled=${r} @click=${()=>{this.raiseFor=t.lot,this.raise=tQ,a.requestUpdate()}}>Поднять предел</button>`}</div>
      ${n?this.#W(t,o):s.$}</li>`}#W(t,e){let a=this.#t,l=a.style(),r=tG(this.raise),i=tX(r,e,a.coins(),l);return(0,s.q)`<div class="raise">${tK({label:"Новый предел",vals:this.raise,style:l,on:t=>{this.raise=t,a.requestUpdate()}})}
      <p class="hint" ?data-bad=${i.bad}>${i.why??(0,s.q)`доплата <lg-coins short .n=${i.add??0}></lg-coins>`}</p>
      <div class="btns"><button class="act" type="button" ?disabled=${!!i.why||a.busy()} @click=${()=>{i.why||null===r||this.#F(t,r,i.add)}}>Поднять</button>
        <button class="act ghost" type="button" @click=${()=>{this.raiseFor=null,a.requestUpdate()}}>Отмена</button></div></div>`}#F(t,e,a){this.#t.ask({title:"Поднять предел",text:tJ(e,a,this.#t.style()),go:()=>{this.#t.run("auc.raise",{lot:t.lot,max:e},"bid").then(t=>{t&&(this.raiseFor=null,this.#t.requestUpdate())})}})}#D(t){this.#t.ask({title:"Снять лот?",text:"Лот уйдёт с торгов, ставок на него нет",go:()=>{this.#t.run("auc.cancel",{lot:t.lot},null)}})}}let t4=s.A`
  .sheet h2 { margin: 0 0 10px; font: var(--gw-hdw, 400) 24px/1.1 var(--gw-hd); color: var(--gw-title); text-transform: var(--gw-hd-case, none); }
  .sheet .note { margin: 6px 2px; color: var(--gw-mute); }
  .sheet .note.bad { color: var(--gw-title); }
  .rows { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
  .row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 6px 12px; align-items: center; padding: 6px 8px; border: 2px solid var(--gw-auc-trim);
    border-radius: var(--gw-rc, 8px); }
  .row .open { display: grid; grid-template-columns: 52px minmax(0, 1fr) auto; gap: 10px; align-items: center; min-height: 56px; padding: 2px; cursor: pointer; text-align: left;
    border: 0; background: transparent; color: var(--gw-ink); }
  .row .t { display: grid; gap: 2px; min-width: 0; }
  .row .nm { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font: 700 15px/1.2 var(--gw-tx); color: var(--gw-title); }
  .row .sub { font: 600 14px/1.2 var(--gw-tx); color: var(--gw-mute); white-space: nowrap; }
  .row .pr { font: 700 14px/1 var(--gw-tx); --lg-coin-size: 16px; --lg-coin-wrap: nowrap; }
  .row .acts { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 6px 10px; }
  .row .lim { display: inline-flex; align-items: center; gap: 6px; font: 600 14px/1.2 var(--gw-tx); --lg-coin-size: 15px; --lg-coin-wrap: nowrap; }
  .row .mark { padding: 2px 8px; border-radius: 999px; background: var(--gw-auc-plate); color: var(--gw-on-auc-plate); font: 800 14px/1.3 var(--gw-tx); }
  .row .raise { grid-column: 1 / -1; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; }
  .row .raise .btns { display: flex; gap: 8px; margin-left: auto; }
  .hint lg-coins { --lg-coin-size: 14px; --lg-coin-wrap: nowrap; }
  @media (max-width: 760px) {
    .row { grid-template-columns: minmax(0, 1fr); }
    .row .acts { justify-content: flex-start; }
  }
`;var t6=a("P4");let t8=t=>t6.B(t.item)?Math.floor(t.n/100):t.n;class t5{bag=null;pick=null;n="";start=tQ;buyout=tQ;hours=24;#_=0;#t;constructor(t){this.#t=t}async load(){if(this.#t.bg())return;let t=++this.#_;"down"===this.bag&&(this.bag=null),this.#t.requestUpdate();let e=await g.v(this.#t.ch());t===this.#_&&(this.bag="down"===e||"slow"in e?"down":e,"down"===this.bag||null===this.pick||this.#K(this.bag).some(t=>t.id===this.pick)||(this.pick=null),this.#t.requestUpdate())}#K(t){return t.items.filter(t=>"bag"===t.place||"ore"===t.place&&t6.B(t.item)&&t.n>=100)}render(){let t=this.#t.blocked(!0);if(t)return(0,s.q)`<h2>Выставить</h2><p class="why" role="status">${t}</p>`;let e=this.bag;if(null===e)return(0,s.q)`<h2>Выставить</h2><p class="note">Открываем сумку…</p>`;if("down"===e)return(0,s.q)`<h2>Выставить</h2><p class="note bad" role="status">Сумка не загрузилась</p>
      <button class="act ghost" type="button" @click=${()=>{this.load()}}>Ещё раз</button>`;let a=this.#K(e),l=a.filter(t=>"bag"===t.place),r=a.filter(t=>"ore"===t.place),i=a.find(t=>t.id===this.pick)??null;return(0,s.q)`<h2>Выставить</h2>
      <div class="sell">
        <div class="pick">${l.length?(0,s.q)`<p class="lbl">Сумка</p><div class="grid" role="group" aria-label="Сумка">${l.map(t=>this.#X(t))}</div>`:(0,s.q)`<p class="note">В сумке нечего выставить</p>`}
          ${r.length?(0,s.q)`<p class="lbl">Рудная сумка</p><div class="grid" role="group" aria-label="Рудная сумка">${r.map(t=>this.#X(t))}</div>`:s.$}</div>
        ${i?this.#J(i):(0,s.q)`<p class="note">Выбери вещь в сумке</p>`}</div>`}#X(t){let e=d.P(t.item)?.name??t.item,a=t.id===this.pick,l=t8(t);return(0,s.q)`<button class="cell" type="button" aria-pressed=${a?"true":"false"} title=${tA(e,t.enh,l)} data-id=${t.id}
      @click=${()=>{this.pick!==t.id&&(this.pick=t.id,this.n=""),this.#t.requestUpdate()}}>
      <lg-item-art item=${t.item} size="48" .n=${l} .enh=${t.enh}></lg-item-art></button>`}#J(t){let e=this.#t,a=e.style(),l=t8(t),r=d.P(t.item)?.name??t.item,i=""===this.n.trim()?l:/^\d{1,10}$/.test(this.n.trim())?Number(this.n.trim()):0,o=tG(this.start),n=this.buyout.some(t=>""!==t.trim())?tG(this.buyout):void 0,h=i<1||i>l?`от 1 до ${String(l)} шт.`:null===o?"укажи цену старта":null===n?"выкуп - числом":tZ.P({start:o,...void 0!==n?{buyout:n}:{},hours:this.hours}),p=null===o?null:tO(o),c=null!==p&&p.fee>e.coins(),g=!h&&!c&&null!==o&&null!==n;return(0,s.q)`<form class="form" @submit=${e=>{e.preventDefault(),g&&this.#tt(t,i,l,o,n)}}>
      <p class="it"><b>${tA(r,t.enh,1)}</b>${l>1?(0,s.q)` · в сумке ${l} шт.`:s.$}</p>
      ${l>1?(0,s.q)`<label class="cnt">Сколько штук<input type="text" inputmode="numeric" maxlength="10" placeholder=${String(l)} .value=${this.n}
        @input=${t=>{this.n=t.target.value,e.requestUpdate()}}></label>`:s.$}
      ${tK({label:"Старт",vals:this.start,style:a,on:t=>{this.start=t,e.requestUpdate()}})}
      ${tK({label:"Выкуп (можно пусто)",vals:this.buyout,style:a,on:t=>{this.buyout=t,e.requestUpdate()}})}
      <fieldset class="hours"><legend>Срок</legend>${tZ.Y.map(t=>(0,s.q)`<button type="button" class="chip" aria-pressed=${this.hours===t?"true":"false"}
        @click=${()=>{this.hours=t,e.requestUpdate()}}>${t} ч</button>`)}</fieldset>
      <p class="sum" role="status">${p?(0,s.q)`Сбор <lg-coins short .n=${p.fee}></lg-coins>, комиссия ${p.commissionPct}% с продажи, получишь от <lg-coins short .n=${p.netFrom}></lg-coins>`:`Сбор - ${String(1)}% от старта, комиссия ${String(5)}% с продажи`}</p>
      ${h||c?(0,s.q)`<p class="hint" data-bad>${h??"мало монет на сбор"}</p>`:s.$}
      <button class="act cta" type="submit" ?disabled=${!g||e.busy()}>Выставить</button></form>`}#tt(t,e,a,s,l){let r=this.#t,i=r.style(),o=d.P(t.item)?.name??t.item,n=tO(s).fee,h=t6.B(t.item)||e<a;r.ask({title:"Выставить?",text:`${tA(o,t.enh,e)}: старт ${tV.g(s,i)}${void 0!==l?`, выкуп ${tV.g(l,i)}`:""}, ${String(this.hours)} ч - сбор ${tV.g(n,i)} спишется сразу`,go:()=>{let a={id:t.id,...h?{n:e}:{},start:s,...void 0!==l?{buyout:l}:{},hours:this.hours,seen:{item:t.item,enh:t.enh,n:t.n}};r.run("auc.sell",a,"listed").then(t=>{t&&(this.pick=null,this.n="",this.start=tQ,this.buyout=tQ,this.load())})}})}}let t3=s.A`
  .sell { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; align-items: start; }
  .sell .lbl { margin: 4px 0 6px; font: 700 14px/1.3 var(--gw-tx); color: var(--gw-mute); text-transform: uppercase; letter-spacing: .04em; }
  .sell .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(60px, 1fr)); gap: 6px; }
  .sell .cell { display: grid; place-items: center; min-height: 60px; padding: 4px; cursor: pointer; border: 2px solid transparent; border-radius: var(--gw-rc, 8px);
    background: transparent; }
  .sell .cell:hover { border-color: var(--gw-auc-trim); }
  .sell .cell[aria-pressed="true"] { border-color: var(--gw-auc-trim); background: var(--gw-auc-row-hi); }
  .sell .form { display: grid; gap: 10px; align-content: start; }
  .sell .it { margin: 0; font: 600 15px/1.3 var(--gw-tx); } .sell .it b { color: var(--gw-title); }
  .sell .cnt { display: flex; align-items: center; gap: 10px; font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); }
  .sell .cnt input { box-sizing: border-box; width: 110px; min-height: 44px; padding: 4px 8px; border: 2px solid var(--gw-auc-trim); border-radius: var(--gw-rc, 8px);
    background: var(--gw-auc-stage); color: var(--gw-ink); font: 700 17px/1 var(--gw-num, var(--gw-tx)); }
  .sell .money { flex-wrap: wrap; }
  .sell .money legend { float: none; width: 100%; margin: 0 0 4px; }
  .sell .hours { display: flex; align-items: center; gap: 8px; margin: 0; padding: 0; border: 0; }
  .sell .hours legend { float: left; margin-right: 6px; padding: 0; font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); }
  .sell .hours .chip { min-width: 64px; }
  .sell .sum { margin: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 6px; font: 600 14px/1.35 var(--gw-tx); --lg-coin-size: 15px; --lg-coin-wrap: nowrap; }
  .sell .cta { justify-self: start; }
  @media (max-width: 760px) { .sell { grid-template-columns: minmax(0, 1fr); } }
`,t9=new Map,t7=[{id:"all",label:"Торги"},{id:"mine",label:"Мои лоты"},{id:"bids",label:"Мои ставки"},{id:"sell",label:"Выставить"}];class et extends r.o{static properties={open:{type:Boolean,reflect:!0},ch:{type:String},lot:{type:Number},paused:{type:Boolean,reflect:!0},atDoor:{type:Boolean,reflect:!0,attribute:"at-door"},_d:{state:!0},_say:{state:!0},_phone:{state:!0},_narrow:{state:!0},_tab:{state:!0},_ask:{state:!0},_err:{state:!0},_busy:{state:!0},_hit:{state:!0}};static styles=[r.o.styles,c.g,tT,tF,t1,t4,t3,s.A`
    :host { display: contents; }
    /* layout only: the look of the hall (wall, floor, drapes, drawings) is the style's hall - next/data/auction-rooms/<style>.ts, adopted after these styles */
    .room { position: fixed; inset: 0; z-index: 100; display: grid; grid-template-rows: auto minmax(0, 1fr); grid-template-columns: minmax(0, 1fr); overflow: clip; color: var(--gw-ink); font: 600 15px/1.3 var(--gw-tx);
      background: var(--gw-auc-wall); }
    :focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 3px; }
    button { font: inherit; color: inherit; }

    /* top bar: the «Аукцион» sign, tabs (bid.ts / catalog.ts fill .tabs), wallet, «Выйти» */
    .bar { position: relative; z-index: 3; display: flex; align-items: center; gap: 14px; padding: 6px 16px; border-bottom: 3px solid var(--gw-auc-trim); background: var(--gw-auc-wall2); }
    .sign { position: relative; flex: none; width: 220px; height: 56px; }
    .sign svg.plate { position: absolute; inset: 0; width: 100%; height: 100%; }
    /* the text box of the plate: x 24..196, y 10..46 of 220×56 */
    .sign span { position: absolute; left: 10.9%; right: 10.9%; top: 17.9%; bottom: 17.9%; display: grid; place-items: center; color: var(--gw-on-auc-plate);
      font: var(--gw-hdw, 400) 22px/1 var(--gw-hd); text-transform: var(--gw-hd-case, none); letter-spacing: .06em; white-space: nowrap; }
    .tabs { display: flex; gap: 8px; min-width: 0; flex: 1 1 auto; overflow-x: auto; scrollbar-width: none; }
    .tab { flex: none; min-height: 44px; padding: 6px 16px; cursor: pointer; border: 2px solid var(--gw-auc-trim); border-radius: var(--gw-rt, 8px); background: var(--gw-auc-stage);
      color: var(--gw-ink); font: var(--gw-btw, 700) 16px/1 var(--gw-bt, var(--gw-tx)); text-transform: var(--gw-btn-case, none); }
    .tab[aria-current="page"] { background: var(--gw-auc-plate); color: var(--gw-on-auc-plate); box-shadow: 0 3px 0 rgba(0, 0, 0, .45); }
    .tab .cnt { display: inline-block; min-width: 20px; margin-left: 4px; padding: 2px 6px; border-radius: 999px; background: var(--gw-auc-plate); color: var(--gw-on-auc-plate);
      font: 800 14px/1.1 var(--gw-tx); text-align: center; }
    .tab[aria-current="page"] .cnt { background: var(--gw-auc-stage); color: var(--gw-ink); }
    .wallet { display: flex; align-items: center; gap: 10px; flex: none; padding: 8px 16px; border: 3px solid var(--gw-auc-trim); border-radius: 999px; background: var(--gw-auc-plate);
      color: var(--gw-on-auc-plate); font: 700 15px/1 var(--gw-tx); box-shadow: 0 4px 0 rgba(0, 0, 0, .45); --lg-coin-size: 20px; --lg-coin-wrap: nowrap; }
    .wallet lg-coins { font: var(--gw-hdw, 400) 18px/1 var(--gw-num, var(--gw-hd)); }
    .wallet .held { display: flex; align-items: center; gap: 6px; font-size: 14px; --lg-coin-size: 16px; }
    .exit { flex: none; min-height: 44px; padding: 6px 20px; cursor: pointer; border: 3px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-auc-plate); color: var(--gw-on-auc-plate);
      font: var(--gw-btw, 400) 17px/1 var(--gw-bt); box-shadow: 0 4px 0 rgba(0, 0, 0, .45); text-transform: var(--gw-btn-case, none); }
    .exit:active { transform: translateY(2px); }

    /* PC: catalogue 340 px left, the hall right */
    .main { position: relative; display: grid; grid-template-columns: 340px minmax(0, 1fr); min-height: 0; }
    .catalog { position: relative; z-index: 2; min-height: 0; overflow: auto; border-right: 3px solid var(--gw-auc-trim); background: var(--gw-auc-stage); scrollbar-width: thin;
      scrollbar-color: var(--gw-sb-thumb) transparent; }
    .hall { position: relative; min-height: 0; min-width: 0; background: var(--gw-auc-wall); }

    /* places of the hall pieces (next/data/auction-rooms/art.ts AuctionRoomArt; the SVG markup is art from data, placed by unsafeSVG) */
    svg.valance { position: absolute; left: 0; top: 0; width: 100%; height: 64px; z-index: 2; pointer-events: none; }
    .side { position: absolute; top: 0; bottom: ${118}px; width: 64px; z-index: 1; pointer-events: none; }
    .side.l { left: 0; } .side.r { right: 0; transform: scaleX(-1); }
    .side svg.drape { display: block; width: 100%; height: 100%; }
    svg.floor { position: absolute; left: 0; bottom: 0; width: 100%; height: ${118}px; pointer-events: none; }

    /* the stage: the niche 300×440 with the lot over the pedestal (stage.ts fills .lot-text and .lot-item), the bid info right of it */
    .stage { position: absolute; left: max(84px, 16%); bottom: ${118}px; width: 300px; height: 440px; }
    .stage svg.wall { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    /* text band x 60..240, y 120..170; the item with its glow y 170..330 */
    .lot-text { position: absolute; left: 60px; width: 180px; top: 120px; height: 50px; }
    .lot-item { position: absolute; left: 60px; width: 180px; top: 170px; height: 160px; }
    /* pedestal 240×110, bottom at the floor top + 8 */
    .stage svg.pedestal { position: absolute; left: 30px; bottom: -8px; width: 240px; height: 110px; }
    .info { position: absolute; left: calc(max(84px, 16%) + 320px); top: 84px; width: 230px; }

    /* Гордей: the figure 140×220 behind the lectern 220×120 (his bottom at lectern y 60), the gavel in the same box under the figure */
    /* over the valance: his bubble may reach up to it on a low screen */
    .desk { position: absolute; right: 96px; bottom: ${110}px; width: 220px; height: 120px; z-index: 3; }
    .gordey { position: absolute; left: 40px; bottom: 60px; width: ${140}px; height: ${220}px; }
    .who { position: absolute; inset: 0; transform-origin: 50% 100%; animation: sway 4.6s ease-in-out infinite; }
    .who lg-icon { position: absolute; inset: 0; --lg-icon-w: 100%; --lg-icon-h: 100%; }
    /* the gavel turns around his raised hand (--gx/--gy: gavelPivot as a share of the box, set in updated) */
    .who lg-icon.gavel { transform-origin: var(--gx, 80%) var(--gy, 27%); }
    .who.hit lg-icon.gavel { animation: hit ${500}ms ease-in-out; }
    .lectern-box { position: absolute; inset: 0; transform-origin: 50% 100%; }
    /* the lectern gives a little under the hit */
    .lectern-box.hit { animation: thud ${500}ms ease-out; }
    .lectern-box svg.lectern { position: absolute; inset: 0; width: 100%; height: 100%; }
    /* the caption box of the lectern: x 30..190, y 44..84 */
    .motto { position: absolute; left: 13.6%; right: 13.6%; top: 36.7%; bottom: 30%; display: grid; place-items: center; overflow: hidden; color: var(--gw-on-auc-lectern);
      font: var(--gw-hdw, 400) 15px/1.05 var(--gw-hd); text-transform: var(--gw-hd-case, none); text-align: center; letter-spacing: .04em; }
    :host([paused]) .who, :host([paused]) .who lg-icon.gavel, :host([paused]) .lectern-box { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { .who, .who.hit lg-icon.gavel, .lectern-box.hit { animation: none; } }
    @keyframes sway { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(1.4deg); } }
    @keyframes hit { 0%, 100% { transform: rotate(0deg); } 45% { transform: rotate(25deg); } }
    @keyframes thud { 0%, 40%, 100% { transform: none; } 55% { transform: translateY(2px) scaleY(.97); } 75% { transform: translateY(-1px); } }
    /* the bubble above Гордей's head, its tail down at him */
    .bubble { position: absolute; right: 0; bottom: calc(60px + ${220}px + 10px); z-index: 4; box-sizing: border-box; width: 240px; padding: 10px 14px; border: 3px solid rgba(0, 0, 0, .55);
      border-radius: 16px; background: var(--gw-auc-bubble); color: var(--gw-on-auc-bubble); font: 700 15px/1.3 var(--gw-tx); box-shadow: 0 4px 0 rgba(0, 0, 0, .35); transition: opacity .2s, transform .2s; }
    .bubble::after { content: ""; position: absolute; right: 98px; top: 100%; border: 12px solid transparent; border-top-color: var(--gw-auc-bubble); }
    .bubble small { display: block; font: 800 13px/1.3 var(--gw-tx); text-transform: uppercase; letter-spacing: .08em; opacity: .7; }
    .bubble.off { opacity: 0; transform: translateY(6px); }

    /* the bid panel over the floor (bid.ts fills it) */
    .bidbar { position: absolute; z-index: 3; left: 84px; right: 84px; bottom: 10px; min-height: 0; }
    .bidbar[hidden] { display: none; }
    /* tabs «Мои лоты», «Мои ставки», «Выставить»: a sheet over the stage, Гордей stays in sight (mine.ts, sell.ts fill it) */
    .sheet { position: absolute; z-index: 3; left: 16px; right: 340px; top: 72px; bottom: 16px; box-sizing: border-box; overflow: auto; padding: 14px 16px;
      border: 3px solid var(--gw-auc-trim); border-radius: var(--gw-rc, 10px); background: var(--gw-auc-stage); color: var(--gw-ink); box-shadow: 0 4px 0 rgba(0, 0, 0, .45);
      scrollbar-width: thin; scrollbar-color: var(--gw-sb-thumb) transparent; }
    /* the error line (a refusal of the server), above the bid panel */
    .err { position: absolute; z-index: 21; left: 50%; bottom: 140px; max-width: min(560px, calc(100% - 32px)); margin: 0; padding: 10px 16px; transform: translateX(-50%);
      border-radius: 10px; background: var(--gw-toast-bad); color: var(--gw-on-bad); font: 700 15px/1.3 var(--gw-tx); box-shadow: 0 4px 0 rgba(0, 0, 0, .4); text-align: center; }
    /* the confirm layer «Да / Нет» before a command (as «Шатёр») */
    .veil { position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; padding: 16px; background: rgba(0, 0, 0, .55); }
    .ask { box-sizing: border-box; width: min(440px, 100%); display: grid; gap: 12px; padding: 20px 22px; border: 4px solid var(--gw-auc-trim); border-radius: 16px;
      background: var(--gw-auc-plate); color: var(--gw-on-auc-plate); box-shadow: 0 10px 0 rgba(0, 0, 0, .4); text-align: center; }
    .ask h3 { margin: 0; font: var(--gw-hdw, 400) 26px/1.1 var(--gw-hd); text-transform: var(--gw-hd-case, none); }
    .ask p { margin: 0; font: 700 16px/1.35 var(--gw-tx); }
    .ask .yn { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 4px; }
    .ask .act { min-height: 50px; font-size: 18px; }
    .ask .act.ghost { background: var(--gw-auc-stage); color: var(--gw-ink); }
    .hall > .state { position: absolute; z-index: 3; left: 50%; top: 40%; transform: translate(-50%, -50%); padding: 18px 22px; border-radius: 12px; background: var(--gw-auc-stage); }

    /* narrower PC: a narrower catalogue and bid column, the niche and Гордей closer to the edges (the bid column stays clear of the bubble);
       the bid panel may take two rows here - the lot on its pedestal and Гордей stand above it */
    @media (max-width: 1440px) {
      /* the bar in two rows: the sign, the wallet and «Выйти»; under them all four tabs (wide button fonts do not fit one row) */
      .bar { display: grid; grid-template-columns: auto minmax(0, 1fr) auto auto; gap: 6px 12px; padding: 6px 12px; }
      .tabs { grid-column: 1 / -1; grid-row: 2; }
      .tab { padding: 6px 12px; font-size: 15px; }
      .sign { grid-column: 1; grid-row: 1; height: 48px; }
      .wallet { grid-column: 3; grid-row: 1; padding: 6px 14px; }
      .exit { grid-column: 4; grid-row: 1; }
      .main { grid-template-columns: 300px minmax(0, 1fr); }
      .stage { left: 76px; bottom: ${140}px; }
      .info { left: ${388}px; width: 210px; max-height: calc(100% - 84px - ${148}px); }
      .desk { right: 72px; bottom: ${140}px; }
      .sheet { right: 316px; }
    }
    /* up to 1240 px the bubble and the raised lectern would cover the lot card: the narrow catalogue, Гордей at the edge */
    @media (max-width: 1240px) {
      .main { grid-template-columns: 260px minmax(0, 1fr); }
      .stage { left: 66px; }
      .info { left: ${374}px; width: 190px; }
      .desk { right: 8px; }
      .sheet { right: 236px; }
      .bidbar { left: 8px; right: 8px; }
    }
    /* narrow PC and phone: the catalogue is a drawer over the whole screen (opened by «Каталог: N лотов»), the hall takes the width */
    @media (max-width: ${1e3}px) {
      .main { grid-template-columns: minmax(0, 1fr); }
      .catalog { display: none; }
      .catalog.open { display: flex; position: fixed; inset: 0; z-index: 10; border-right: 0; overflow: auto; }
    }
    @media (max-width: ${1e3}px) and (min-width: ${761}px) {
      /* the first row of the bar: the catalogue button in place of the sign (the hall's title gives way) */
      .sign { display: none; }
      .bar .cat-open { display: block; grid-column: 1; grid-row: 1; padding: 6px 14px; }
      .wallet .held { display: none; }
      .stage { left: 40px; }
      .info { left: ${348}px; width: 186px; }
      .info .card { padding: 8px 10px; }
      .info dl { font-size: 14px; } .info dl > div { gap: 6px; }
      .bubble { width: 200px; }
    }
    /* phone: the bar, the hall under it (valance 40, no drapes and niche), Гордей top right, the lot in the middle; the catalogue is a drawer (catalog.ts) */
    @media (max-width: ${760}px) {
      .bar { gap: 8px; padding: 6px 8px; }
      .sign { width: 124px; height: 34px; }
      .sign span { font-size: 14px; }
      .bar { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; }
      .tabs { grid-column: 1 / -1; grid-row: 2; }
      .tabs { gap: 4px; } .tab { flex: 1 1 auto; padding: 6px 5px; font: 700 13px/1.1 var(--gw-tx); text-transform: none; letter-spacing: 0; white-space: nowrap; }   /* all four in view */
      .tab .cnt { min-width: 14px; margin-left: 2px; padding: 1px 4px; }
      .wallet { grid-column: 2; min-width: 0; margin-left: auto; padding: 5px 8px; gap: 6px; font-size: 14px; border-width: 2px; --lg-coin-size: 16px; }
      .wallet .held { display: none; }
      .wallet lg-coins { font-size: 15px; }
      .exit { grid-column: 3; min-height: 44px; padding: 6px 12px; font-size: 15px; border-width: 2px; }
      /* left of Гордей, under his bubble */
      .cat-open { display: block; position: absolute; z-index: 3; left: 8px; top: 150px; max-width: calc(100% - 176px); padding: 6px 12px; font-size: 15px; line-height: 1.15; }
      svg.valance { height: 40px; }
      /* under Гордей (his desk ends at y 244): the lot 168×230 in the middle, the bid and clock in one card under it */
      .stage { left: 50%; top: 250px; bottom: auto; width: 168px; height: 230px; margin-left: -84px; }
      .stage svg.pedestal { left: 0; bottom: 0; width: 168px; height: 77px; }
      .lot-text { left: 0; width: 168px; top: 0; }
      .lot-item { left: 0; width: 168px; top: 50px; height: 100px; }
      .info { left: 12px; right: 12px; top: 488px; width: auto; max-height: none; overflow: visible; }
      .info .bid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; padding: 8px 10px; }
      .info .price { font-size: 20px; margin: 0; }
      .info .clock { font-size: min(20px, var(--auc-clock-k, 13cqi)); margin: 0; }
      .lot-text .meta .w { display: none; }
      .info .lbl { font-size: 12px; } .info .lead { margin: 2px 0 0; font-size: 13px; }
      .info .hist, .info .stats { display: none; }
      /* Гордей's head (154 px, his bottom 42 px above the desk bottom) stays under the 40 px valance */
      .desk { right: 6px; top: 160px; bottom: auto; width: 154px; height: 84px; }
      .gordey { left: 28px; bottom: 42px; width: 98px; height: 154px; }
      /* the small lectern: a longer caption gets a smaller font (two lines fit) before it would be cut */
      .motto.m { font-size: 13px; } .motto.s { font-size: 11px; }
      .bubble { right: 160px; bottom: auto; top: -96px; width: min(200px, calc(100vw - 190px)); padding: 6px 10px; font-size: 14px; border-width: 2px; }
      .bubble::after { right: auto; left: 100%; top: 18px; border-width: 9px; border-top-color: transparent; border-left-color: var(--gw-auc-bubble); }
      /* the hall scrolls: the lot and its card on top (to y ~570), the bid panel under them, so nothing covers the other on short phones */
      /* the bid panel is pinned to the bottom of the hall (sticky): on a short phone the lot card scrolls under it */
      /* a flex column: the spacer (the lot and its card, at least 596 px) grows on tall phones, the panel sticks to the bottom inside the hall */
      .hall { overflow-y: auto; display: flex; flex-direction: column; }
      .hall::before { content: ""; flex: 1 0 596px; }
      .bidbar { position: sticky; flex: none; left: auto; right: auto; bottom: 0; margin: 0 6px; border-bottom-width: 0; border-radius: var(--gw-rc, 10px) var(--gw-rc, 10px) 0 0; }
      .sheet { position: absolute; inset: 0; z-index: 6; border-radius: 0; border-width: 3px 0 0; padding: 12px; box-shadow: none; }
      .err { position: fixed; bottom: auto; top: 120px; }
    }
  `];#te=0;#ta=0;#ts=new Map;#tl=!1;#tr=null;#ti=!1;#to=0;#tn="";#th=0;#td=new V.A;#tp=!1;#tc=!1;#tg=null;#tu=null;#tw=()=>{this._phone=!!this.#tg?.matches,this._narrow=!!this.#tu?.matches,this._narrow||(this.#tf.drawer=!1)};#tv=t=>{"Escape"===t.key&&this.open&&(this._ask?this._ask=null:this.#tf.drawer?this.#tf.close():this.#tb())};#s=new i.e(this);#tk=new o.A(this);#tx=null;#tm=new n.U(this,{load:()=>this.#e(),pollMs:6e5,bg:this.#s});#tf=new tE({ch:()=>this.ch,bg:()=>this.#s.bg,alive:()=>this.isConnected&&this.open,requestUpdate:()=>{this.requestUpdate()},pick:t=>{t.key!==this.#t$.key&&this.#t$.show(t,!0)}});#t$;#tM={ch:()=>this.ch,style:()=>this.#tk.style,requestUpdate:()=>{this.requestUpdate()},bg:()=>this.#s.bg,blocked:t=>this.#ty(t),coins:()=>this._d?.view.coins??0,busy:()=>this._busy,ask:t=>{this.#tr=this.renderRoot instanceof ShadowRoot?this.renderRoot.activeElement:null,this._err="",this._ask=t},run:(t,e,a)=>this.#v(t,e,a)};#G=new t0(this.#tM);#tH=new t2({...this.#tM,my:t=>{this.#tf.my=t},show:t=>{this._tab="all",this.#t$.show(t,!0)}});#tt=new t5(this.#tM);#tZ=null;#tq=null;#tV;#tL="";#tC=!1;constructor(){super(),this.#t$=new tD({ch:()=>this.ch,requestUpdate:()=>{this.requestUpdate()},talk:t=>{this.#t_(t)},watch:t=>{this.#tZ?.watch(t)},ended:()=>{this.#tf.reload()},moved:(t,e)=>{this.#tf.patch(t,e)},hero:()=>this._d?.view.key??null,hit:()=>{this.#tS()}}),this.#tV=new h.g(this,{ms:()=>{var t,e;let a;return this.#t$.row&&!this.#t$.closed?(t=this.#t$.end,(a=t-(e=Date.now()))<=0?1e3:a%(t-e>=36e5?6e4:1e3)+1):6e4},tick:()=>{this.#t$.tick(Date.now()),this.requestUpdate()},bg:this.#s}),this.open=!1,this.ch="",this.lot=null,this.paused=!1,this.atDoor=!1,this._d=null,this._say="",this._phone=!1,this._narrow=!1,this._tab="all",this._ask=null,this._err="",this._busy=!1,this._hit=!1}connectedCallback(){super.connectedCallback(),this.#tg=matchMedia("(max-width: 760px)"),this.#tg.addEventListener("change",this.#tw),this.#tu=matchMedia("(max-width: 1000px)"),this.#tu.addEventListener("change",this.#tw),this.#tw(),document.addEventListener("keydown",this.#tv),this.#tf.items||d.A().then(t=>{t&&(this.#tf.items=t,this.requestUpdate())});let t=new Z(q.$({paused:this.#s.bg}),(t,e)=>{this.#t$.frame(t,e)});this.#tZ=t,null!==this.#t$.key&&t.watch(this.#t$.key),this.#s.bg&&t.pause(),this.#tq=this.#s.watch(e=>{e?t.pause():(t.resume(),("mine"===this._tab||"bids"===this._tab)&&null===this.#tH.rows&&this.#tH.load(),this.requestUpdate())})}disconnectedCallback(){super.disconnectedCallback(),this.#tg?.removeEventListener("change",this.#tw),this.#tu?.removeEventListener("change",this.#tw),document.removeEventListener("keydown",this.#tv),this.#tq?.(),this.#tq=null,this.#tZ?.close(),this.#tZ=null}async #e(){let t=this.ch;if(!t)return null;let e=this.#tm.data,a=this.#tf.query(),s=e&&this.#tp?e.page:"none"===a?{rows:[],next:null,my:e?.page.my??null}:null,[l,r]=await Promise.all([g.O(t),s??H(t,"none"===a?{tab:"all"}:a)]);if("none"===l)throw c.Y();if("down"===l||"slow"in l)throw c.T(l,"Не загрузилось: Аукцион");if("down"===r||"slow"in r)throw c.T(r,"Не загрузилось: Аукцион");return this.#tj(l),{view:l,page:r}}#tj(t){let e=this.#td.look("auction"===t.door,()=>{this.open&&this.#tm.nudge()});this.atDoor="at"===e,this.#tp="wait"===e,"left"===e&&this.#tb()}refusal(t){return this.#ty(t)}#ty(t){return this.atDoor?t&&(this._d?.view.level??0)<2?"Аукцион - со 2 уровня":null:this.#tp?tZ.s:tZ.F}async #v(t,e,a){let s,l=this.#ty("auc.bid"===t||"auc.buy"===t||"auc.sell"===t);if(l)return this.#tz(l),!1;if(this._busy)return!1;let r=JSON.stringify([t,!0===e.auto?{...e,pay:null}:e]),i=Date.now();for(let[t,e]of this.#ts)i-e.at>=6e5&&this.#ts.delete(t);let o=this.#ts.get(r)?.args??e;this._busy=!0,this._err="";let n=await (s=this.ch,$.D(s,t,o));if(this._busy=!1,"down"===n)return this.#ts.set(r,{args:o,at:i}),this.#tz("Шлюз не ответил - попробуй ещё раз"),this.#t_("refused"),this.#tP(),"sell"===this._tab&&this.#tt.load(),!1;if((n.ok||!n.denied)&&this.#ts.delete(r),!n.ok){let t;return n.error===tZ.F&&(this.atDoor=!1),this.#tz((t=n.error).charAt(0).toUpperCase()+t.slice(1)),this.#t_(n.error===tq.H?"poor":"refused"),!1}return a&&this.#t_(a),("auc.bid"===t||"auc.buy"===t)&&this.#tS(),this.#tP(),!0}#tP(){this.#tm.nudge(),("mine"===this._tab||"bids"===this._tab)&&this.#tH.load()}#tS(){if(this.#s.bg)return;let t=++this.#te;this._hit=!0,p.u(500).then(()=>{this.#te===t&&(this._hit=!1)})}#tz(t){let e=++this.#ta;this._err=t,p.u(6e3).then(()=>{this.#ta===e&&(this._err="")})}#tA(t){t!==this._tab&&(this._tab=t,this.#tf.drawer=!1,"mine"===t||"bids"===t?this.#tH.load(t):"sell"===t&&(this.#tt.bag=null,this.#tl=!0))}#tb(){this.#tc||(this.#tc=!0,this.dispatchEvent(new CustomEvent("lg-close",{bubbles:!0,composed:!0})))}#t_(t){let e=performance.now();if(this._say&&!ty.has(t)&&e-this.#th<1500)return;let a=++this.#to;this.#th=e,this._say=this.#tn=tH._(tM[t],this.#tn),p.u(4e3).then(()=>{this.#to===a&&(this._say="")})}willUpdate(t){this.paused=this.#s.bg,this.#tO(),(t.has("ch")||t.has("open")&&this.open)&&(this.#tc=!1,this.#td.reset(),this.#tp=!1,this._tab="all",this._ask=null,this._err=""),t.get("ch")&&this.#tm.nudge();let e=this.#tm.data;if(e&&e!==this._d){let t,a=!this._d;a&&this.#t_("hello"),t=this._d,t&&t.page===e.page||this.#tf.adopt(e.page),this._d=e,a&&this.lot?this.#t$.open(this.lot,this.#tf.rows):null===this.#t$.key&&this.#tf.rows[0]&&this.#t$.show(this.#tf.rows[0],!1)}else t.has("lot")&&this.lot&&this._d&&this.#t$.open(this.lot,this.#tf.rows)}#tO(){let t=tm[this.#tk.style]??z;if(t!==this.#tx&&this.renderRoot instanceof ShadowRoot){let e;this.#tx=t,s.R(this.renderRoot,[...et.elementStyles,((e=t9.get(t))||(e=s.i(t.css),t9.set(t,e)),e)])}}updated(t){super.updated(t);let e=this.#t$,a=`${String(e.key)}:${String(e.end)}:${String(e.closed)}`;a!==this.#tL&&(this.#tL=a,this.#tV.rearm()),"sell"===this._tab&&this.#tl&&!this.#s.bg&&this._d&&!this.#ty(!0)&&(this.#tl=!1,this.#tt.load()),!!this._ask!==this.#ti&&(this.#ti=!!this._ask,this._ask?this.renderRoot.querySelector(".ask .yes")?.focus():(this.#tr?.isConnected&&this.#tr.focus(),this.#tr=null));let s=this.#tf.drawer&&this._narrow;if(s!==this.#tC){this.#tC=s;let t=this.renderRoot.querySelector(s?".catalog.open .dhead .x":".cat-open")??(this.renderRoot instanceof ShadowRoot&&!this.renderRoot.activeElement?this.renderRoot.querySelector(".catalog .search"):null);t?.focus()}let l=this.renderRoot.querySelector(".who"),r=this.#tx;l&&r&&(l.style.setProperty("--gx",`${String(r.gavelPivot[0]/140*100)}%`),l.style.setProperty("--gy",`${String(r.gavelPivot[1]/220*100)}%`))}#tB(t){let e=this._say||this.#tn;return(0,s.q)`<div class="desk">
      <div class="gordey"><div class=${this._hit?"who hit":"who"}><lg-icon class="gavel" set="ui" name="gordey-gavel"></lg-icon><lg-icon class="fig" set="ui" name="gordey" label=${t$}></lg-icon></div></div>
      <div class=${this._hit?"lectern-box hit":"lectern-box"}>${(0,l.T)(t.lectern())}<span class=${`motto ${t.motto.length<=12?"l":t.motto.length<=16?"m":"s"}`}>${t.motto}</span></div>
      ${e?(0,s.q)`<p class=${this._say?"bubble":"bubble off"} role="status" aria-live="polite"><small>${t$}</small>${e}</p>`:s.$}</div>`}render(){if(!this.open)return s.$;let t=this._d,e=this.#tx??tm[this.#tk.style]??z,a=this.#tf.my??t?.page.my??null,r=a?.held??0,i=Date.now(),o=this.#t$,n=this._tab,h=this.#tf.drawer&&this._narrow;return(0,s.q)`<div class="room" role="dialog" aria-modal="true" aria-label="Аукцион">
      <div class="bar" ?inert=${!!this._ask||h}><div class="sign">${(0,l.T)(e.plate())}<span>Аукцион</span></div>
        <nav class="tabs" aria-label="Вкладки">${t7.map(t=>{let e="mine"===t.id?a?.lots:"bids"===t.id?a?.bids:void 0;return(0,s.q)`<button class="tab" type="button" data-tab=${t.id} aria-current=${this._tab===t.id?"page":s.$} @click=${()=>{this.#tA(t.id)}}>${t.label}${e?(0,s.q)` <span class="cnt">${e}</span>`:s.$}</button>`})}</nav>
        ${t&&this._narrow&&!this._phone?this.#tf.opener(!0):s.$}
        ${t?(0,s.q)`<div class="wallet" title="Монеты"><lg-coins short .n=${t.view.coins} .parts=${2*!!this._phone}></lg-coins>
          ${r>0?(0,s.q)`<span class="held">в ставках <lg-coins short .n=${r}></lg-coins></span>`:s.$}</div>`:s.$}
        <button class="exit" type="button" @click=${()=>{this.#tb()}}>Выйти</button></div>
      <div class="main" ?inert=${!!this._ask}>
        ${this.#tf.render({phone:this._narrow,stage:o.key,now:i})}
        <section class="hall" data-room=${e.id} aria-label="Зал торгов" ?inert=${h}>
          ${(0,l.T)(e.valance(this._phone?40:64))}
          ${this._phone?s.$:(0,s.q)`<div class="side l">${(0,l.T)(e.drape())}</div><div class="side r">${(0,l.T)(e.drape())}</div>`}
          ${(0,l.T)(e.floor())}
          <div class="stage">${this._phone?s.$:(0,l.T)(e.wall())}<div class="lot-text">${o.text()}</div><div class="lot-item">${o.item(this._phone)}</div>${(0,l.T)(e.pedestal())}</div>
          ${t?(0,s.q)`<div class="info" ?data-live=${!!o.scene}>${o.info(i,t.view.gear)}</div>`:s.$}
          ${this._phone&&t?this.#tf.opener():s.$}
          ${this.#tB(e)}
          ${t&&"all"===n?(0,s.q)`<div class="bidbar" ?hidden=${o.closed||!o.row}>${this.#G.render({row:o.row,scene:o.scene,me:t.view.key,cta:e.cta})}</div>`:s.$}
          ${t&&"all"!==n?(0,s.q)`<div class="sheet" role="region" aria-label=${t7.find(t=>t.id===n)?.label??""}>${"sell"===n?this.#tt.render():this.#tH.render(i)}</div>`:s.$}
          ${t?s.$:c.C(this.#tm)}
        </section></div>
      ${this._err?(0,s.q)`<p class="err" role="alert">${this._err}</p>`:s.$}
      ${this.#tU()}</div>`}#tU(){let t=this._ask;if(!t)return s.$;let e=()=>{this._ask=null};return(0,s.q)`<div class="veil" @click=${t=>{t.target===t.currentTarget&&e()}}>
      <div class="ask" role="alertdialog" aria-modal="true" aria-label=${t.title} aria-describedby="ask-text"><h3>${t.title}</h3><p id="ask-text">${t.text}</p>
        <div class="yn"><button class="act yes" type="button" @click=${()=>{this._ask=null,t.go()}}>Да</button>
          <button class="act ghost" type="button" @click=${e}>Нет</button></div></div></div>`}}customElements.get("lg-auction-window")||customElements.define("lg-auction-window",et)},vI(t,e,a){let s=t=>String(t).padStart(2,"0");function l(t,e,a,s){let l=Math.abs(Math.trunc(t)),r=l%10,i=l%100;return 1===r&&11!==i?e:r>=2&&r<=4&&(i<12||i>14)?a:s}a.d(e,{},{B:function(t){return"fight"===t?"Боёв пока нет. После боя сюда придёт письмо с итогом боя.":"Здесь пока пусто."},L:l,R:function(t){let e=new Map;for(let a of t){let t=`${a.item}+${a.enh}`,s=e.get(t);s?s.n+=a.n:e.set(t,{...a})}return[...e.values()]},Z:{game:"Игра",admin:"Администратор",streamer:"Стример",guild:"Гильдия",player:"Игрок",fight:"Бой"},_:function(t,e){return t.items.length?e?{text:"забирается",cls:"busy"}:{text:"вложение",cls:""}:t.took?{text:"забрано",cls:"done"}:null},a:function(t){let e=new Date(t);return Number.isNaN(e.getTime())?"":`${s(e.getDate())}.${s(e.getMonth()+1)} в ${s(e.getHours())}:${s(e.getMinutes())}`},i:function(t,e=Date.now()){let a=function(t,e=Date.now()){let a=new Date(t).getTime();return Number.isNaN(a)?0:Math.max(0,Math.ceil((a-e)/864e5))}(t.until,e),s=`${a} ${l(a,"день","дня","дней")}`;if(!t.items.length)return{text:a?`Удалится через ${s}`:"Удалится сегодня",keep:!1};let r=t.items.length>1?"вещи лягут в сумку, нет места - сгорят":"вещь ляжет в сумку, нет места - сгорит";return{text:a?`Через ${s} ${r}`:`Сегодня ${r}`,keep:!0}},l:function(t,e,a){return`${t} из ${e}${a?` \xb7 новых ${a}`:""}`},m:{fight:"Бой",guild:"Гильдия",player:"От игроков",system:"Система"},n:function(t,e=new Date){let a=new Date(t);return Number.isNaN(a.getTime())?"":a.toDateString()===e.toDateString()?`${s(a.getHours())}:${s(a.getMinutes())}`:a.toDateString()===new Date(e.getTime()-864e5).toDateString()?"вчера":`${s(a.getDate())}.${s(a.getMonth()+1)}`}})},p5(t,e,a){let s=[12,24,48],l="цена старта - от 1 серебра до 9999 золотых",r=`срок - ${s.join(", ")} часов`,i=t=>Math.max(100,Math.floor(5*t/100)),o=t=>"number"==typeof t&&Number.isSafeInteger(t);a.d(e,{},{A:t=>t.bids?t.price+i(t.price):t.start,F:"Подойди к аукционисту в городе",P:function(t){return!o(t.start)||t.start<100||t.start>9999e4?l:void 0!==t.buyout&&(!o(t.buyout)||t.buyout<=t.start||t.buyout>9999e4)?"выкуп - больше старта, не выше максимума":s.some(e=>e===t.hours)?null:r},S:i,Y:s,_:function(t){let e=t.startsWith("Аукцион: ставку перебили - ")?/\(лот (\d{1,10})\)$/.exec(t):null,a=e?Number(e[1]):0;return Number.isSafeInteger(a)&&a>=1?a:null},j:t=>Math.max(10,Math.floor(t/100)),jO:t=>Math.floor(5*t/100),r:9999e4,s:"Подходим к аукционисту…"})},iR(t,e,a){var s=a("B");let l=s.H,r=[0,100,95,90,80,70,60,50,40,32,25,20,16,12,9,6],i=[0,4,9,15,22,31,42,56,74,97,125,160,200,250,310,400],o=[0,.5,.5,1,1,1.5,2,2.5,3,3.5,4,5,6,7,8,10],n=[0,5,8,12,20,30,50,80,120,180,260,380,550,800,1100,1500],h=new Set(s.C.slice(0,4)),d={common:200,uncommon:3e3,rare:1e4,epic:4e4,legendary:2e5};function p(t){let e="number"==typeof t.coins?t.coins:0,a=t.price,s=a&&"number"==typeof a.points?a.points:0;return Math.max(1,Math.round(e||s||d[t.rarity]||100))}i.join(","),String(.25),a.d(e,{},{I:function(t){let e=/^aurus_seal_(\d{1,2})$/.exec(t),a=e?Number(e[1]):0/0;return a>=5&&a<=15?a:null},K:function(t,e){let a={};for(let[s,l]of Object.entries(t))a[s]=function(t,e,a){let s=a>0?i[Math.min(15,a)]??0:0;return s&&e>0?Math.round(e*(1+(h.has(t)?s:.25*s)/100)):e}(s,l,e);return a},R:p,S:"Подойди к наковальне в городе",V:"enchant_star",Y:function(t,e,a){let s=t+1,l=r[s]??0;return"seal"===e?100*(void 0!==a&&a>=s):"star"===e?Math.min(100,l+25):l},b:l,c:t=>500*Math.max(1,t-5),d:t=>d[t>=10?"legendary":"epic"],h:function(t,e){let a=e+1;if(!Number.isInteger(e)||a<1||a>15)throw Error(`заточка: нет уровня +${a}`);return Math.max(n[a],Math.round(p(t)*o[a]/100))},i:r,n:t=>`aurus_seal_${t}`,s:"enchant_sphere"})}}]);