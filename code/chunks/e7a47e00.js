"use strict";(globalThis.rspackChunklegion_build||=[]).push([[1346],{Zg(t,e,a){a.r(e),a.d(e,{LGAnvilWindow:()=>J});var i=a("t"),s=a("K"),r=a("IV");let o="#947044",n="#0c0909",l=(t,e)=>Array.from({length:t},(t,a)=>e(a)).join(""),d=(t,e,a,i,s,r="none",o=0,n=1)=>`<rect x="${t}" y="${e}" width="${a}" height="${i}" rx="${o}" fill="${s}" stroke="${r}" stroke-width="${n}"/>`,h=(t,e="none",a="none",i=1)=>`<path d="${t}" fill="${e}" stroke="${a}" stroke-width="${i}"/>`,c=(t,e,a,i,s="none",r=1)=>`<circle cx="${t}" cy="${e}" r="${a}" fill="${i}" stroke="${s}" stroke-width="${r}"/>`,p=(t,e,a)=>`<g transform="translate(${t} ${e})">${a}</g>`,g=(t,e,a=!1)=>{let i=a?"radialGradient":"linearGradient";return`<${i} id="${t}" ${a?"":'x2="0" y2="1"'}>`+e.split(" ").map((t,e,a)=>`<stop offset="${e/(a.length-1)}" stop-color="#${t}"/>`).join("")+`</${i}>`},m=(t,e,a=6,i="url(#brass)")=>h(`M${t} ${e-a}l${a} ${a} -${a} ${a} -${a} -${a}Z`,i,"#301806"),b=(t,e)=>c(t,e,5,"url(#brass)",n,1.5)+h(`M${t-2} ${e+2}l4 -4`,"none","#5b3918",1.3),w=(t,e,a)=>p(t,e,l(a,t=>d(t%2?-3:-7,16*t,t%2?6:14,23,"none","#100b0a",6,7)+d(t%2?-3:-7,16*t,t%2?6:14,23,"none",t%2?"#66554c":"#987254",6,3))),u=(t,e)=>[Math.cos(e)*t,Math.sin(e)*t],f=(t,e,a,i)=>`M${u(t,a).join(",")}L${u(e,a).join(",")}A${e} ${e} 0 0 1 ${u(e,i).join(",")}L${u(t,i).join(",")}A${t} ${t} 0 0 0 ${u(t,a).join(",")}Z`,v=l(32,t=>c(-108+67*t%216,48-39*t%132,1+t%3*.4,t%2?"#ffaf38":"#ffe47a")),x='<clipPath id="mouth">'+c(0,0,132,"white")+'</clipPath><g clip-path="url(#mouth)">'+d(-142,-142,284,284,"url(#brick)")+d(-142,-142,284,284,"#1a0907b8")+c(0,54,194,"url(#halo)")+'<g class="still-fire">'+l(11,t=>{let e=62+41*t%64+10*Math.abs(t-5);return p(26*t-130,94,'<g class="tongue">'+h("M-23 0 Q-41 -54 -13 -88 Q-19 -57 -7 -52 Q15 -95 0 -"+e+" Q33 -83 18 -47 Q31 -54 32 -66 Q43 -26 18 0Z","url(#fire)")+h("M-17 0Q-22 -37 0 -63Q-4 -35 9 -40Q26 -16 17 0Z","#ffe787")+"</g>")})+v+"</g>"+d(-130,82,260,55,"url(#stone)",n,0,3)+d(-129,83,258,7,"url(#brass)")+"</g>",$={legion:{stone:"57443a 372d29 211a19",metal:"fff4bd dfb05d a8692e 6d3a1d e6ae56",cloth:"8e3020 481718 2c1316",trim:"#dfb567",flag:"M269 -121H343V94L306 139L269 94Z",crest:"",emblem:'<path fill="url(#brass)" d="M0 19L-8 4 -30 -12 -13 -10 -4 -4 0 -19 4 -4 13 -10 30 -12 8 4Z"/><path fill="#782518" stroke="#301806" d="M0 -9L7 -2L0 5L-7 -2Z"/>',badge:'<path fill="#dfb567" d="M-16 -22h4l6 18 6-18h3L-5 0h-3ZM6 -22h3V0H6ZM13 -22h3V0h-3Z"/>'},cats:{stone:"9a6690 663859 361e38",metal:"ffedbe f7acbb c55c89 743156 ffb8d1",cloth:"ab5083 782956 491b43",trim:"#ffe0a8",flag:"M268 -120H344V65Q344 125 306 125Q268 125 268 65Z",emblem:"",badge:'<g transform="translate(0 -36)"><path d="M-18 7Q-10 -10 0 -8Q10 -10 18 7Q21 20 0 15Q-21 20 -18 7" fill="#ffccbc"/><g fill="#ffe2bb"><circle cx="-19" cy="-8" r="5"/><circle cx="-7" cy="-17" r="6"/><circle cx="7" cy="-17" r="6"/><circle cx="19" cy="-8" r="5"/></g></g>',crest:"M60 -205Q82 -236 161 -235L155 -139Z"},monkeys:{stone:"aa713e 744128 41221a",metal:"fff48c f9be31 cd7218 722f10 ffe34a",cloth:"699935 285634 173825",trim:"#ffd958",flag:"M267 -120H345V101L328 88L312 122L295 99L276 114Z",emblem:'<path fill="#ffce35" stroke="#53270f" stroke-width="4" d="M10 -35L18 -32Q-4 3 -33 0Q-18 22 7 1Q-6 21 -27 19Q4 46 20 1Q21 24 4 34Q41 31 22 -24L24 -31Z"/><path stroke="#fff49c" stroke-width="4" fill="none" d="M11 -15Q3 4 -17 6M16 -8Q14 15 -7 23M22 -9Q33 9 18 25"/>',badge:'<path fill="#a5ce4c" stroke="#233c16" stroke-width="2" d="M0 22Q-33 0 -16 -21L-4 -8L-7 -19Q4 -13 0 22Q0 -11 24 -20L16 -5L25 -9Q19 11 0 22"/>',crest:"M62 -190Q97 -246 165 -228L133 -215L160 -215Q145 -170 83 -169Z"},veggies:{stone:"bd8251 78462a 4a2c20",metal:"ffeeac ecb55d b46a31 78391e ffd788",cloth:"6d9740 486b30 2d441f",trim:"#efc574",flag:"M268 -121H344V80Q344 112 306 131Q268 112 268 80Z",emblem:`<path fill="#96cf48" stroke="#234426" stroke-width="3" d="M-4 -12Q-38 -27 -24 -38L-7 -30Q-9 -58 4 -51L6 -30Q31 -48 25 -31L8 -13Z"/>
<path fill="#ff8b27" stroke="#57251a" stroke-width="4" d="M-24 -12Q-16 -27 21 -15Q29 -10 5 38Q1 45 -4 39Q-24 6 -24 -12Z"/>
<path d="M-19 -4L-3 -1M15 5L5 7M-9 19L-1 20" stroke="#b04722" stroke-width="4"/>`,badge:'<path fill="#fff2bd" d="M0 -10C-23 -32 -31 0 -12 0C-35 18 -6 28 0 11C16 34 33 4 11 0C32 -17 6 -30 0 -10"/><circle r="9" fill="#ffb927"/>',crest:"M60 -203Q78 -238 159 -225Q159 -170 96 -165Z"},"42brothers":{stone:"636276 38323f 191923",metal:"c6fef9 43e2cf 248493 125060 79fff6",cloth:"58294d 271d31 14121f",trim:"#ff519a",flag:"M267 -126H345V103L323 125H267Z",emblem:'<path d="M-13 -30L-31 7H-3M-11 -13V29M5 -18Q6 -31 21 -28Q38 -24 25 -5L5 24H32" fill="none" stroke="#ff4996" stroke-width="12"/><path d="M-13 -30L-31 7H-3M-11 -13V29M5 -18Q6 -31 21 -28Q38 -24 25 -5L5 24H32" fill="none" stroke="#ffe2dd" stroke-width="4"/>',badge:'<path fill="#fcdf41" d="M0 -30H23L6 -4H20L-15 31L-5 5H-22Z"/>',crest:"M67 -192L121 -231L112 -207L172 -211L122 -158Z"},cherts:{stone:"8d4633 52241e 2c141a",metal:"fff0b4 ff972b d54216 691324 ff9628",cloth:"982324 4a101b 260c19",trim:"#ff813e",flag:"M267 -121H345V112L321 95L306 138L291 95L267 112Z",emblem:'<path d="M-7 -15Q-32 -9 -33 -44Q-47 -11 -25 2L-12 6M7 -15Q32 -9 33 -44Q47 -11 25 2L12 6" fill="#ffda89" stroke="#2e0b13" stroke-width="3"/><path d="M-29 0Q0 -36 29 0L23 22L0 35L-23 22Z" fill="#ed4922" stroke="#2e0b13" stroke-width="4"/><path fill="#fff78a" d="M-21 -1L-3 8Q-23 16 -21 -1M21 -1L3 8Q23 16 21 -1M-9 19H9L5 26L0 21L-5 26Z"/>',badge:'<path stroke="#ffb743" fill="none" stroke-width="5" d="M-18 -20V-5Q-18 6 0 6Q18 6 18 -5V-20M0 -28V30"/>',crest:"M72 -178Q147 -181 157 -239Q196 -173 144 -128Z"},ugabugi:{stone:"88705b 574335 322627",metal:"ffe795 e68a35 9f5129 653026 f8ad49",cloth:"83492b 633721 41271a",trim:"#ffc162",flag:"M266 -122H346V94H334V118H316V134H296V118H278V94H266Z",emblem:'<path fill="#ffb44f" d="M-30 -13H-22V-31H-13V-9H-8V-39H1V-9H7V-34H16V-6H21V-24H30V12H23V22H13V34H-12V22H-22V14H-30V6H-36V-9H-30Z"/><path d="M-11 1H12V14H-4V8H5" stroke="#64321c" stroke-width="5" fill="none"/>',badge:'<path d="M-20 -15H-10V-22H-4V-12H5V-22H13V-15H20V6H12V15H4V21H-4V15H-12V6H-20Z" fill="#fae0ad"/><path d="M-11 -4H-4V4H-11ZM4 -4H11V4H4Z" fill="#522817"/>',crest:"M70 -190V-218H98V-230H143V-211H164V-161H115Z"}},y={};function k(t){var e;let a,i,s,r,v,k,_;return y[t]??=(e=$[t],a="<defs>"+g("metal","78747a 4a4447 28262b 17171d 413735")+g("brass",e.metal)+g("button","fff1b9 eeca78 c28b3c")+g("stone",e.stone)+g("red",e.cloth)+g("fire","ff6a13 ffb126 ffe087")+g("halo","ffed89ed ff7807b0 ff430044 ff450000",!0)+g("aura","ffab43aa f4842222 ef680000",!0)+`<pattern id="brick" width="164" height="88" patternUnits="userSpaceOnUse">${l(2,t=>l(3,e=>p(82*e-41*t,44*t,d(1,1,80,42,"url(#stone)","#130f0f",3,2)+h("M5 5H74M12 39H67","none","#624b3c",.7))))}</pattern></defs>`,i=l(17,t=>{let a=Math.PI+t*Math.PI/17,i=a+Math.PI/17;return h(f(193,232,a+.003,i-.003),"url(#stone)",n,2.5)+h(f(222,225,a+.014,i-.014),e.trim)+h(f(198,201,a+.01,i-.01),e.trim)+m(...u(211,(a+i)/2),8===t?10:4)}),s=e.crest?l(2,t=>`<g transform="scale(${t?1:-1} 1)">
    ${h(e.crest,"url(#red)",n,7)}${h(e.crest,"none",e.trim,3)}
    <g transform="translate(29 -51) scale(.74)">${h(e.crest,"url(#brass)")}</g>
  </g>`):"",r=l(2,t=>p(t?1:-1,0,'<g transform="scale('+(t?1:-1)+' 1)">'+l(5,t=>d(185,43*t,62,42,"url(#stone)",n,2,2))+d(185,-12,73,22,"url(#brass)",n,2,3)+d(208,12,12,182,"#1d1412",o,5,2)+d(176,174,85,26,"url(#brass)",n,3,3)+'<g class="banner">'+w(306,-241,8)+h(e.flag,"url(#red)",e.trim,2)+(e.crest?h("M276 -115V65M336 -115V65","none",e.trim,1):h("M276 -115V90L306 126L336 90V-115","none","#d49b58",1))+d(258,-131,96,12,"url(#brass)",n,5,2)+b(267,-125)+b(345,-125)+p(306,-42,'<g transform="scale('+(t?1:-1)+' 1)">'+e.emblem+"</g>"+(e.crest?"":l(6,t=>h("M"+(9+3*t)+" "+(22-5*t)+"l7 -4 -2 7 -6 2Z",e.trim))))+p(306,33,'<g transform="scale('+(t?1:-1)+' 1)">'+e.badge+"</g>")+m(306,80,7)+"</g></g>")),v=a+(c(0,0,355,"url(#aura)")+r+s+i+d(-267,192,534,45,"url(#metal)",n,5,4)+d(-271,195,542,7,"url(#brass)")+l(2,t=>b(t?241:-241,218))+c(0,0,196,"#141012",n,6)+c(0,0,192,"none","url(#brass)",6)+c(0,0,134,"#130f11","#f4b353",3)+x),k=l(11,t=>p(8*t-40,0,h(`M-7 0 Q-16 -17 -5 -32 L-6 -18 Q5 -32 -1 -${31+43*t%36} Q24 -18 7 0Z`,"url(#fire)"))),_=c(0,-16,80,"url(#halo)")+'<g class="still-fire">'+k+"</g>"+h("M-64 0H64L39 33H-39Z","url(#metal)",o,4)+d(-26,35,52,240,"url(#stone)",o)+d(-51,35,102,13,"url(#brass)"),{arch:v,hangers:w(-82,0,13)+w(82,0,13),brazier:_})}var _=a("iR");let M=(0,s.q)`<span class="heat" aria-hidden="true"><i class="flame"></i><i class="coals"></i><i class="embers"></i></span>`;function q(t){let{hangers:e,brazier:a}=k(t);return(0,s.q)`<svg class="chains" aria-hidden="true" viewBox="-100 0 200 210">${(0,r.T)(e)}</svg>
    <div class="brazier" aria-hidden="true"><svg viewBox="-90 -72 180 192">${(0,r.T)(a)}</svg>${M}</div>`}function L(t,e,a){let i=e?5:1,o=15-i+1,n=Math.PI/o-.01;return(0,s.J)`<svg class="dial" data-room=${t} viewBox="-360 -240 720 480" aria-label=${e?"Уровни печатей":"Шкала заточки"}>
    ${(0,r.T)(k(t).arch)}
    ${Array.from({length:o},(t,r)=>{let l=i+r,d=r*Math.PI*2/o-Math.PI/2,[h,c]=u(162,d);return(0,s.J)`<g class=${null!==a&&l===(e?a:a+1)?"step next":null!==a&&(e?l===a-1:l<=a)?"step done":"step"}>
        <title>${e?"Печать "+l:"+"+l+" · базовый шанс "+_.i[l]+"%"}</title>
        <path d=${f(139,186,d-n,d+n)}></path>
        <text x=${h} y=${c+6} text-anchor="middle">${e?l:"+"+l}</text></g>`})}
    <g class="hammer" aria-hidden="true">
      <path d="M0 0L93 -101" stroke="var(--gw-sb-thumb)" stroke-width="10"/>
      <path d="M-33 -10L3 -46L25 -24L-11 12Z" fill="url(#metal)" stroke="var(--gw-acc)" stroke-width="3"/>
    </g>
    <g class="sparks" aria-hidden="true" stroke="var(--gw-title)" stroke-width="4">
      <path d="M-32 -8l-38 -16M-18 -24l-30 -41M21 -25l35 -39M28 -12l48 -22M0 -30v-53"/>
    </g>
  </svg>`}function V(t){matchMedia("(prefers-reduced-motion: reduce)").matches||(t.querySelector(".hammer")?.animate([{transform:"translateY(-84px) rotate(40deg)",opacity:0},{transform:"translateY(12px)",opacity:1,offset:.55},{transform:"translateY(-24px)",opacity:0}],480),t.querySelector(".sparks")?.animate([{transform:"scale(.2)",opacity:1},{transform:"scale(1.4)",opacity:0}],{delay:245,duration:250}))}let H=s.A`
  [room] .wb { position: relative; isolation: isolate; }
  .heat { display: none; pointer-events: none; position: absolute; overflow: hidden; }
  .lit .heat { display: block; }
  .lit .still-fire { display: none; }
  .stage .heat, .forge .heat { width: 36.6%; height: 55%; top: 22.5%; left: 31.7%; border-radius: 50%; }
  .brazier svg { display: block; width: 100%; }
  .brazier .heat { inset: 0 19% 62.5%; }
  .heat i { position: absolute; bottom: 18.6%; left: 0; width: 100%; height: 52%; transform-origin: center bottom;
    background-image: var(--fire-sheet); background-size: 100% 300%; background-repeat: no-repeat; }
  .heat .flame { animation: flicker 1.63s ease-in-out infinite; }
  .heat .coals { background-position: center; animation: flicker 1.13s ease-in-out -.42s infinite reverse; }
  .heat .embers { background-position: bottom; animation: ascend 2.35s linear -1s infinite; }
  .heat::before { content: ""; position: absolute; inset: 0; background: radial-gradient(ellipse at 50% 67%, var(--gw-hot), transparent 68%);
    animation: breathe 2.15s ease-in-out infinite; }
  .brazier .heat i { height: 87%; bottom: 0; animation-delay: -.73s; }
  .walls:last-child .heat { transform: scaleX(-1); }
  .walls:last-child .heat i { animation-delay: -1.94s; }
  @keyframes flicker {
    0%, 100% { transform: scale(1, .92); }
    23% { transform: scale(1.04, 1.08) skewX(4deg); }
    49% { transform: scale(1.02, .84) skewX(-3deg); }
    66% { transform: scale(1.05, 1.03); }
    85% { transform: scale(1.03, .88) skewX(2deg); }
  }
  @keyframes ascend {
    0% { transform: translateY(20%); opacity: 0; }
    22%, 65% { opacity: .9; }
    100% { transform: translateY(-65%); opacity: 0; }
  }
  @keyframes breathe { 0%, 100% { opacity: .12; } 50% { opacity: .46; } }
  :host([paused]) .heat i, :host([paused]) .heat::before,
  :host(:not([open])) .heat i, :host(:not([open])) .heat::before { animation-play-state: paused; }
  @media (prefers-reduced-motion: reduce) { .lit .heat i, .lit .heat::before { animation-play-state: paused; } }
  .chains, .brazier { display: none; position: absolute; z-index: -1; pointer-events: none; }
  @media (min-width: 1180px) and (min-height: 820px) {
    .chains, .brazier { display: block; left: max(14%, calc(50% - 643px)); transform: translateX(-50%); }
    .chains { top: 0; width: 190px; }
    .brazier { bottom: 0; width: min(17vh, 180px); }
    .walls:last-child > * { left: min(86%, calc(50% + 643px)); }
  }
  [room] .panel:not(.mid) { max-height: min(96%, 700px); }
  @container aw (max-width: 1179px) { [room] .panel:not(.mid) { max-height: none; } }
  lg-window[room] { --rim: 1px solid var(--gw-sb-thumb); }
  [room] lg-coins[slot="head"] { max-width: 32%; }
  [room] .cols { max-width: 1800px; margin: auto; padding: 0 16px; grid-template-columns: 27% minmax(0, 1fr) 27%; }
  [room] .panel { border: var(--rim); background: var(--gw-vein, none), var(--gw-card); align-self: center; max-height: 96%; box-shadow: var(--gw-sh); }
  [room] .panel::after { display: none; }
  [room] .mid { outline: none; clip-path: none; border: none; background: none; box-shadow: none; height: 100%; max-height: none; }
  [room] .mid > .in { padding: 8px 0; }
  [room] .mid > .in > * { flex-shrink: 0; }
  [room] .vsw { width: min(100%, 320px); background: none; border: 0; padding: 0; gap: 8px; }
  [room] .vsw button, [room] .btn { font: var(--gw-btw, 400) 16px/1 var(--gw-bt); letter-spacing: normal;
    text-transform: var(--gw-btn-case, none); clip-path: var(--gw-step-s, none); border-radius: var(--gw-rb); min-width: 0; }
  [room] .vsw button { transition: none; color: var(--gw-title); background: var(--gw-tab); border: var(--rim); min-height: 44px; }
  [room] .vsw button[aria-selected="true"], [room] .btn:not(.warn) { background: var(--gw-au-leaf-hi, var(--gw-acc-fill, var(--gw-acc))); color: var(--gw-on-acc); }
  [room] .vsw button:focus-visible, [room] .btn:focus-visible { outline-offset: -5px; }
  [room] .stage, [room] .forge { container-type: inline-size; width: min(100%, 78dvh); height: auto; aspect-ratio: 3/2; margin: 4px 0 0; transform: none; }
  .dial { width: 100%; height: 100%; display: block; }
  .step { fill: var(--gw-chip); stroke: var(--gw-sb-thumb); stroke-width: 1.5; cursor: help; }
  .step text { font: 500 18px var(--gw-tx); fill: var(--gw-mute); stroke: none; }
  .step.done { fill: color-mix(in srgb, var(--gw-hot) 25%, var(--gw-bad)); stroke: var(--gw-hot); }
  .done text { fill: var(--gw-ink); font-weight: 800; }
  .step.next { fill: url(#button); stroke: var(--gw-focus); stroke-width: 3; }
  .next text { fill: var(--gw-on-acc); font-weight: 800; }
  .step:hover { stroke: var(--gw-title); stroke-width: 3; }
  .hammer, .sparks { opacity: 0; pointer-events: none; transform-origin: center; }
  :host([paused]) .dial .hammer, :host([paused]) .dial .sparks { visibility: hidden; }
  [room] .stage .anv { --lg-icon-w: 29cqw; --lg-icon-h: 16.9cqw; margin-left: -15.6cqw; bottom: 27.5%; pointer-events: none; }
  [room] .stage .sock.item, [room] .forge .sock.res { position: absolute; inset: auto auto 50% 50%; transform: translateX(-50%);
    width: 18cqw; height: 18cqw; background: none; border: none; box-shadow: none; }
  [room] .stage button.sock.item { bottom: 46.5%; }
  [room] .item lg-item-art, [room] .res lg-item-art { --lg-art-size: 17cqw !important; }
  [room] .trio lg-item-art { --lg-art-size: 8cqw !important; }
  [room] .trio .sock.none { background: var(--gw-card); border-color: var(--gw-acc); color: var(--gw-title); }
  [room] .sock.item .enh, [room] .res .enh { display: none; }
  [room] .stage .sock.item.none { width: 24cqw; height: auto; min-height: 14cqw; bottom: 49%; background: var(--gw-card); border: 1px dashed var(--gw-acc); color: var(--gw-ink); }
  [room] .name, [room] .gives { position: relative; margin: -12px 0 0; padding: 6px 20px; border: var(--rim); background: var(--gw-card);
    font: 700 16px/1.2 var(--gw-tx); color: var(--gw-title); text-align: center; }
  [room] .sheet { width: 100%; max-width: 740px; grid-template-columns: 1fr 1fr 26%; gap: 0; border: var(--rim); background: var(--gw-vein, none), var(--gw-card); padding: 10px 0; }
  [room] .box { background: none; border: 0; padding: 2px 12px; text-align: center; }
  [room] .box h4 { font: var(--gw-hdw, 400) 15px/1 var(--gw-hd); color: var(--gw-title); }
  [room] .odds { border-inline: var(--rim); gap: 4px; }
  [room] .boostw { position: static; width: auto; align-self: center; padding: 0 4px; }
  [room] .boostw .sock { width: 82px; height: 68px; }
  [room] .go { margin-top: 8px; }
  [room] .mid > .in::before, [room] .mid > .in::after { content: ''; margin: auto; }
  [room] .btn { min-height: 46px; width: min(100%, 420px); }
  [room] .left h3 { text-align: center; font-size: 18px; }
  [room] .left .sub { text-align: center; }
  [room] .left .sep { margin: 12px 0; }
  [room] .left lg-hero-doll { margin-top: 10px; }
  @container aw (min-width: 1180px) and (max-width: 1679px) {
    [room] .left lg-hero-doll:not([compact]) { zoom: 0.85; }
  }
  @container aw (min-width: 1180px) and (max-width: 1399px) {
    [room] .left lg-hero-doll:not([compact]) { zoom: .72; }
  }
  [room] .matbox .mats { display: flex; flex-wrap: wrap; justify-content: center; }
  [room] .matbox .mat { position: relative; padding: 4px; display: block; }
  [room] .matbox .tx { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  [room] .matbox .n { position: absolute; bottom: 0; right: 0; font-size: 14px; padding: 2px; background: var(--gw-card); color: var(--gw-title); }
  [room] .sheet.one { grid-template-columns: 1fr; max-width: 480px; }
  [room] .forge .trio { position: absolute; top: 52%; gap: 1cqw; }
  [room] .trio .sock { width: 10cqw; height: 10cqw; }
  @media (min-width: 1180px) and (max-height: 800px) {
    [room] .stage, [room] .forge { width: min(100%, 69dvh); }
  }
  @media (max-width: 1440px) { [room] .vsw button { font-size: 15px; } }
  @container aw (max-width: 1179px) {
    [room] .cols { grid-template-columns: minmax(0, 1fr); padding: 0 8px 16px; max-width: 720px; gap: 6px; }
    [room] .panel { max-height: none; }
    [room] .mid { height: auto; }
    [room] .mid > .in { overflow: visible; }
  }
  @container aw (max-width: 540px) {
    [room] .stage, [room] .forge { width: 132%; max-width: none; }
    [room] .mid { overflow: clip; }
    .step text { font-size: 21px; }
    .dial .banner { display: none; }
    [room] .mid .sub { text-align: center; }
    [room] .boostw .lb { max-width: 55%; }
    [room] .stage .sock.item.none { width: 26cqw; }
    [room] .sheet { grid-template-columns: 1fr 1fr; row-gap: 8px; }
    [room] .box { padding: 0 6px; }
    [room] .box h4 { font-size: 14px; }
    [room] .row { font-size: 14px; gap: 4px; }
    [room] .sheet:not(.one) .row b { white-space: nowrap; font-size: 13px; }
    [room] .odds { border-right: none; }
    [room] .boostw { grid-column: span 2; display: flex; justify-content: center; align-items: center; gap: 12px; }
    [room] .boostw .sock { height: 56px; }
    [room] .boostw .sock.none { width: 84px; } [room] .boostw .sock .hint { padding: 0; font-size: 13px; }   /* «Усилитель» in one line */
    [room] .sock.item .hint { padding: 2px; font-size: 12px; }
    [room] .name { font-size: 14px; margin-top: -4px; }
    [room] .vsw button { padding: 4px; }
  }
`;var Q=a("jC"),z=a("Y"),Z=a("bV"),S=a("ft"),j=a("xa"),P=a("c"),A=a("FN"),C=a("y"),E=a("P"),T=a("m"),I=a("lA"),O=a("Jr"),R=a("R9"),Y=a("VO"),X=a("r7");a("e"),a("U9"),a("PP"),a("cs"),a("G"),a("pt"),a("Ju");let B=Object.fromEntries([...I.m,...I.i].map(t=>[t.key,t.ru]));class J extends Q.o{static properties={open:{type:Boolean,reflect:!0},ch:{type:String},_tab:{state:!0},_on:{state:!0},_way:{state:!0},_seal:{state:!0},_forge:{state:!0},_items:{state:!0},_ask:{state:!0},_last:{state:!0},_busy:{state:!0},_wait:{state:!0},_toast:{state:!0},_made:{state:!0},_pane:{state:!0},_narrow:{state:!0},_card:{state:!0},_fire:{state:!0},paused:{type:Boolean,reflect:!0}};static styles=[Q.o.styles,X.J,j.g,s.A`
    :host { display: contents; }
    [data-r="common"] { --rc: var(--gw-r-common); } [data-r="uncommon"] { --rc: var(--gw-r-uncommon); } [data-r="rare"] { --rc: var(--gw-r-rare); }
    [data-r="epic"] { --rc: var(--gw-r-epic); } [data-r="legendary"] { --rc: var(--gw-r-legendary); }
    lg-window { --lg-win-w: 1680px; --lg-win-h: min(1000px, calc(100dvh - 32px)); --lg-win-head-line: 3px solid var(--gw-line);
      --lg-win-head-inset: 18px; --lg-win-head-pad: 14px 0 8px; --lg-win-head-gap: 0; }
    /* phone: one-line title - Legion letter-spacing .3em and the wide label (46 px) do not fit the narrow header, the word broke in the middle */
    @media (max-width: 700px) { lg-window { --gw-label-ls: .08em; --lg-win-head-inset: 10px; } }
    /* three columns (PC): hero and materials | anvil | bag, each scrolls by itself. Below 1180 px of window body - one column: the anvil, under it the «Снаряжение / Сумка» switch, the window scrolls as a whole */
    .wb { container: aw / inline-size; height: 100%; }
    .cols { box-sizing: border-box; display: grid; grid-template-columns: minmax(380px, 450px) minmax(480px, 1fr) minmax(400px, 520px);
      grid-template-rows: minmax(0, 1fr); grid-template-areas: "left mid right"; gap: 12px; height: 100%; padding-top: 20px; }
    .left { grid-area: left; } .mid { grid-area: mid; } .right { grid-area: right; }
    .vsw.pane { display: none; }
    @container aw (max-width: 1179px) {
      .cols { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; grid-template-areas: "mid" "pane" "side"; height: auto; padding-top: 16px; }
      .panel > .in { overflow: visible; }
      .vsw.pane { display: grid; grid-area: pane; justify-self: center; width: min(100%, 360px); margin: 6px 0 0; }
      .cols[data-pane="gear"] .left, .cols[data-pane="bag"] .right { grid-area: side; }
      .cols[data-pane="gear"] .right, .cols[data-pane="bag"] .left { display: none; }
    }
    .wb:has(.cols) { overflow: auto; }
    .panel { position: relative; display: flex; flex-direction: column; min-width: 0; min-height: 0; border: var(--gw-panel-bw, 3px) solid var(--gw-panel-line, var(--gw-line));
      border-radius: var(--gw-rc); background: var(--gw-panel-pat, none), var(--gw-card); box-shadow: var(--gw-panel-sh, none);
      outline: var(--gw-card-line); outline-offset: -7px; clip-path: var(--gw-panel-clip, none); }
    .panel::after { content: ""; position: absolute; inset: calc(var(--gw-panel-bw, 3px) * -1); z-index: 1; border-radius: var(--gw-rc); background: var(--gw-panel-frame, none); pointer-events: none; }
    .panel > .in { flex: 1 1 auto; min-height: 0; overflow: auto; overflow-x: hidden; padding: 14px; scrollbar-width: thin; }
    h3 { margin: 0; font: var(--gw-hdw, 400) 20px/1.2 var(--gw-hd); color: var(--gw-title); -webkit-text-stroke-width: var(--gw-hd-stroke, 0);
      text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }
    .sub { margin: 2px 0 0; color: var(--gw-mute); font: 600 14px/1.35 var(--gw-tx); }
    .sep { position: relative; z-index: 1; height: 0; margin: 28px 0 14px; border-top: var(--gw-sep); }

    /* left: hero and materials */
    .left lg-hero-doll { margin-top: 26px; overflow: clip; overflow-clip-margin: 0; } /* the style's scene decor (Legion arch and torches) is for the big middle of the «Герой» window; here it must not spill onto «Материалы» */
    /* Legion: apse without braziers (x-apse 220×420), shrunk for a 200 px hero (in «Герой» - 300×420 at 315) */
    .left lg-hero-doll.st-legion { --gw-lamp-w: 150px; --gw-lamp-h: 286px; --gw-lamp-ml: -75px; --gw-lamp-y: 14px; }
    .left lg-hero-doll:not([compact]) { --sw: 150px; --sh: 92px; --art: 38px; --gap: 10px; }
    /* materials as a list: picture, name and what it gives, count */
    .mats { display: grid; gap: 6px; margin: 10px 0 0; padding: 0; list-style: none; }
    .mat { display: grid; grid-template-columns: 48px minmax(0, 1fr) auto; align-items: center; gap: 10px; width: 100%; min-height: 56px; padding: 4px 12px 4px 4px;
      cursor: pointer; font: inherit; color: var(--gw-ink); text-align: left; border: 2px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-soft);
      transition: transform .15s ease; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; } /* iOS: long press opens the sheet, not selection or a menu */
    .mat:hover { transform: translateX(2px); }
    .mat .ic { display: grid; place-items: center; width: 48px; height: 48px; border: var(--gw-cell-bw, 3px) solid var(--rc, var(--gw-line)); border-radius: var(--gw-rt);
      background: var(--gw-slot, var(--gw-card)); }
    .mat .tx { display: grid; gap: 2px; min-width: 0; }
    .mat .tx b { font: var(--gw-btw, 400) 15px/1.2 var(--gw-bt); }
    .mat .tx small { font: 600 14px/1.3 var(--gw-tx); color: var(--gw-mute); }
    .mat .n { font: var(--gw-hdw, 400) 17px/1 var(--gw-num, var(--gw-hd)); font-variant-numeric: tabular-nums; }
    .mat[aria-pressed="true"] { background: var(--gw-sel-pat, none), var(--gw-sel); color: var(--gw-on-sel); }
    .mat[aria-pressed="true"] .tx small { color: inherit; opacity: .8; }
    .mat.zero .ic, .mat.zero .tx b { opacity: .55; }
    .mat:disabled { cursor: default; transform: none; }
    .mat .tx em { font-style: normal; color: var(--gw-acc); }
    .mat[aria-pressed="true"] .tx em { color: inherit; }
    .empty { margin: 8px 0 0; padding: 12px; border: 2px dashed var(--gw-line); border-radius: var(--gw-rc); color: var(--gw-mute); font: 600 14px/1.4 var(--gw-tx); }

    /* middle */
    .mid > .in { display: flex; flex-direction: column; align-items: center; }
    .vsw { position: relative; isolation: isolate; display: grid; grid-template-columns: 1fr 1fr; gap: var(--gw-seg-gap, 4px); padding: var(--gw-seg-pad, 4px);
      margin-bottom: 8px; border: var(--gw-seg-bd, 0); border-radius: var(--gw-rt); background: var(--gw-seg-bg, var(--gw-chip)); overflow: hidden; flex-shrink: 0; }
    .vsw button { position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center; min-width: 140px; min-height: 40px; padding: 4px 14px;
      cursor: pointer; font: var(--gw-btw, 400) 14px/1 var(--gw-bt); border: 2px solid transparent; border-radius: var(--gw-seg-r, var(--gw-rt)); background: transparent;
      color: var(--gw-ink); clip-path: var(--gw-key-clip, none); text-transform: var(--gw-tab-case, none); letter-spacing: var(--gw-tab-ls, normal); transition: color .25s ease; }
    .vsw button[aria-selected="true"] { color: var(--gw-on-sel); }
    .stage { position: relative; }
    .anv { position: absolute; left: 50%; z-index: 1; }
    .sock.item { z-index: 3; }
    .boostw { position: absolute; right: 0; bottom: 6px; z-index: 3; display: grid; justify-items: center; gap: 6px; width: 104px; }
    .boostw .lb { font: 700 14px/1.25 var(--gw-tx); color: var(--gw-mute); text-align: center; }
    .boostw .lb b { display: block; color: var(--gw-ink); font: var(--gw-btw, 400) 14px/1.2 var(--gw-bt); }
    .sock { position: relative; display: grid; place-items: center; box-sizing: border-box; cursor: pointer; font: inherit; color: var(--gw-mute); padding: 0;
      border: var(--gw-cell-bw, 3px) solid var(--rc, var(--gw-line)); border-radius: var(--gw-rc); background: var(--gw-slot, var(--gw-soft));
      box-shadow: 0 4px 0 var(--rc, var(--gw-line)); user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
    .sock.item { width: 132px; height: 132px; }
    .sock.boost { width: 84px; height: 84px; }
    .sock.none { border-style: dashed; box-shadow: none; background: color-mix(in srgb, var(--gw-slot, var(--gw-soft)) 60%, transparent); cursor: default; }
    .sock .hint { padding: 0 8px; font: 700 14px/1.25 var(--gw-tx); text-align: center; }
    .sock .enh { position: absolute; left: 6px; top: 6px; z-index: 2; padding: 2px 6px; border-radius: var(--gw-rt); background: var(--gw-acc); color: var(--gw-on-acc);
      font: var(--gw-hdw, 400) 13px/1.2 var(--gw-num, var(--gw-hd)); }
    .sock:focus-visible, .mat:focus-visible, .btn:focus-visible, .vsw button:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 3px; }


    .name { margin: 10px 0 0; font: var(--gw-hdw, 400) 22px/1.2 var(--gw-hd); color: var(--rc, var(--gw-title)); text-align: center; }
    .last { margin: 4px 0 0; font: 700 14px/1.3 var(--gw-tx); color: var(--gw-mute); text-align: center; }
    .last.ok { color: var(--gw-acc); } .last.bad { color: var(--gw-badtx, var(--gw-bad)); }

    .sheet { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: min(100%, 540px); margin-top: 10px; }
    .box { padding: 10px 12px; border: 2px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-soft); }
    .box h4 { margin: 0 0 6px; font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); text-transform: uppercase; letter-spacing: .06em; }
    .row { display: flex; justify-content: space-between; gap: 8px; padding: 4px 0; border-bottom: var(--gw-sep); font: 600 15px/1.3 var(--gw-tx); }
    .row:last-child { border-bottom: 0; }
    .row b { font: var(--gw-hdw, 400) 14px/1.3 var(--gw-num, var(--gw-hd)); font-variant-numeric: tabular-nums; }
    .row .up { color: var(--gw-acc); }
    .odds { display: grid; align-content: start; gap: 8px; }
    .pct { font: var(--gw-hdw, 400) 38px/1 var(--gw-num, var(--gw-hd)); color: var(--gw-title); font-variant-numeric: tabular-nums; }
    .risk { margin: 0; font: 700 14px/1.35 var(--gw-tx); color: var(--gw-mute); }
    .risk.bad { color: var(--gw-badtx, var(--gw-bad)); }
    .pay { display: flex; align-items: center; justify-content: space-between; gap: 10px; font: 700 15px/1.2 var(--gw-tx); color: var(--gw-mute); } /* price: not smaller than 15 px */
    .pay lg-coins, .row lg-coins { flex: none; max-width: none; --lg-coin-wrap: nowrap; } /* the sum stays on one line */
    .row b lg-coins { font-size: 15px; } /* sum in the result row: not smaller than 15 px (stat numbers are 14 px) */

    .go { display: grid; justify-items: center; gap: 6px; width: min(100%, 540px); margin-top: 14px; }
    .btn { min-width: 240px; min-height: 52px; padding: 8px 24px; cursor: pointer; font: var(--gw-btw, 400) 20px/1 var(--gw-bt); color: var(--gw-on-acc);
      border: var(--gw-btn-bw, 3px) solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-acc); box-shadow: 0 4px 0 var(--gw-line);
      transition: transform .1s ease; }
    .btn:active { transform: translateY(3px); box-shadow: 0 1px 0 var(--gw-line); }
    .btn:disabled { opacity: .5; cursor: default; transform: none; }
    .btn.warn { background: var(--gw-bad); color: var(--gw-on-bad, #fff); }
    .go .why { margin: 0; color: var(--gw-mute); font: 600 14px/1.3 var(--gw-tx); text-align: center; }
    .go .why.bad { color: var(--gw-badtx, var(--gw-bad)); }
    .go .cheap { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px; }
    .take { min-height: 32px; padding: 4px 12px; cursor: pointer; font: var(--gw-btw, 400) 14px/1 var(--gw-bt); color: var(--gw-ink); border: 2px solid var(--gw-line);
      border-radius: var(--gw-rt); background: var(--gw-soft); }
    .take:disabled { opacity: .5; cursor: default; }
    .take:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 3px; }

    /* seals */
    .forge { position: relative; display: flex; flex-direction: column; align-items: center; gap: 14px; margin-top: 34px; }
    .trio { display: flex; gap: 12px; }
    .trio .sock { width: 96px; height: 96px; }
    .sock.res { width: 140px; height: 140px; }
    .gives { margin: 16px 0 0; text-align: center; font: 700 14px/1.35 var(--gw-tx); color: var(--gw-ink); }
    .sheet.one { grid-template-columns: 1fr; }
    .gives b { color: var(--gw-title); }
  `,H];#t=new R.A;#e=0;#a=null;#i=()=>{this._narrow=!!this.#a?.matches};#s=new z.e(this);#r=new Z.A(this);#o=new X.d(this);#n=new S.U(this,{load:()=>this.#l(),pollMs:12e4,bg:this.#s});constructor(){super(),this.open=!1,this.ch="",this._tab="ench",this._on=null,this._way="plain",this._seal=null,this._forge=10,this._items=null,this._ask=!1,this._last=null,this._busy=!1,this._wait=!1,this._toast="",this._made="",this._pane="gear",this._narrow=!1,this._card=null,this.paused=!1}connectedCallback(){super.connectedCallback(),T.A().then(t=>{t&&(this._items=t)}),this.#a=matchMedia("(max-width: 700px)"),this.#a.addEventListener("change",this.#i),this.#i()}disconnectedCallback(){super.disconnectedCallback(),this.#a?.removeEventListener("change",this.#i)}#d(t){return this.#n.data?.bag.items.find(e=>e.id===t&&("bag"===e.place||"worn"===e.place))??null}#h(t){if("ench"!==this._tab)return null;let e=this.#c(t);return"star"===this._way&&this.#p(t,_.V)?{id:_.V,way:"star"}:"sphere"===this._way&&this.#p(t,_.s)?{id:_.s,way:"sphere"}:"seal"===this._way&&null!==this._seal&&e[this._seal]?{id:_.n(this._seal),way:"seal",seal:this._seal}:null}#g(t){let e=[],a={},i="ench"===this._tab?this.#m(t):null,s=this.#h(t.bag);i&&("worn"===i.place?e.push(i.id):a[i.id]=i.n);let r=s?t.bag.items.find(t=>"bag"===t.place&&t.item===s.id):void 0;return r&&(a[r.id]=(a[r.id]??0)+1),{doll:e,bag:a,boost:s?.id??null}}#b(){return j.C(this.#n)}async #l(){if(!this.ch)return null;let[t,e]=await Promise.all([C.O(this.ch),C.v(this.ch)]);if("none"===t)throw j.Y();if("down"===t||"slow"in t)throw j.T(t,"Наковальня не загрузилась");if("down"===e||"slow"in e)throw j.T(e,"Наковальня не загрузилась");return this.#w(t)?{view:t,bag:e}:this.#n.data??null}#w(t){let e=this.#t.look("anvil"===t.door,()=>{this.#n.nudge()});return this._wait="wait"===e,"left"!==e&&"none"!==e||(this.#u(),!1)}async #f(t,e){let a=this.ch,i=await E.D(a,t,{...e,win:1}),s="down"!==i&&i.ok&&i.reply&&"object"==typeof i.reply?i.reply:null,r=s?.win;if(r&&"object"==typeof r&&r.view&&"object"==typeof r.view&&r.bag&&"object"==typeof r.bag&&this.ch===a){let t=C.t(r.view);this.#w(t)&&this.#n.set({view:t,bag:C.M(r.bag)})}else await this.#n.nudge();return"down"!==i&&i.ok?{ok:!0,reply:s&&"r"in s?s.r:i.reply}:i}#u(){this.dispatchEvent(new CustomEvent("lg-close",{bubbles:!0,composed:!0}))}#p(t,e){return t.items.filter(t=>"bag"===t.place&&t.item===e).reduce((t,e)=>t+e.n,0)}#c(t){let e={};for(let a of t.items){let t="bag"===a.place?_.I(a.item):null;null!==t&&(e[t]=(e[t]??0)+a.n)}return e}#v=0;#x(t,e){let a=t.items.find(t=>t.id===e),i=a?T.P(a.item):void 0;if(!a||!i||this._busy||"ench"!==this._tab)return;if(a.item===_.V)return void this.#$("star");if(a.item===_.s)return void this.#$("sphere");let s=_.I(a.item);null!==s?this.#$("seal",s):_.b.includes(i.slot)&&(this._on=e,this._ask=!1,this._last=null)}#y(t){return t===_.V||t===_.s||null!==_.I(t)?"boost":_.b.includes(T.P(t)?.slot??"")?"item":null}#k(){return!this._busy&&!this._wait}entry(t){let e=this.#d(t);return e?{item:e.item,worn:"worn"===e.place,wear:"bag"===e.place&&!!O.u(e.item),enh:e.enh,n:e.n}:null}plan(t,e){var a;let i,s,r=this.#n.data,o=r?.bag.items.find(e=>e.id===t),n=this.renderRoot;if(!r||!o||!this.#k())return null;let l=this.#y(o.item);return a={from:e,item:o.item,kind:l,slot:"worn"===o.place?o.slot??null:null,ench:"ench"===this._tab,bag:n.querySelector("lg-hero-bag"),doll:n.querySelector("lg-hero-doll"),anvil:n.querySelector(".stage .sock.item"),socket:n.querySelector(".boostw .sock"),mats:n.querySelector(".matbox")},i=[],s=(t,e)=>{t&&i.push({el:t,to:e})},("anvil"===a.from?(s(a.bag?.gridEl??null,"bag"),a.slot&&s(a.doll?.slotEl(a.slot)??null,"slot")):"boost"===a.from?(s(a.mats,"mats"),s(a.bag?.gridEl??null,"bag")):(a.ench&&a.kind&&s("item"===a.kind?a.anvil:a.socket,a.kind),"bag"===a.from&&i.push(...Y.f(a.bag,"cell"))),i.length)?{item:a.item,targets:i,hosts:[a.doll,a.bag].filter(t=>!!t)}:null}drop(t,e,a){let i=this.#n.data;i&&this.#k()&&("anvil"===a?(this._on=null,this._ask=!1):"boost"===a?this.#$("plain"):"cell"===e.to?void 0!==e.cell&&this.#_("move",{id:t,cell:e.cell}):this.#x(i.bag,t))}pick(t,e){let a=this.#n.data;a&&this.#k()&&("anvil"===e?(this._on=null,this._ask=!1):"boost"===e?this.#$("plain"):"mat"===e?this.#M(a.bag,t):this.#x(a.bag,t))}quick(t,e){let a=this.#n.data;return!(a&&this.#k())||("anvil"===e?(this._on=null,this._ask=!1,!0):"boost"===e?(this.#$("plain"),!0):this.#q(a.bag,t))}menu(t,e){var a;let i,s,r=this.#d(t);return r?(a={from:e,kind:this.#y(r.item),wear:"bag"===r.place&&!!O.u(r.item),worn:"worn"===r.place},i=[],(s="anvil"===a.from||"boost"===a.from)?i.push({act:"off",label:"Убрать"}):"item"===a.kind?i.push({act:"anvil",label:"На наковальню"}):"boost"===a.kind&&i.push({act:"boost",label:"В гнездо усилителя"}),O.f(a,i,{equip:!s})):[]}choose(t,e,a,i){if("info"===t)return void this.card(e,a,i,this._narrow);let s=this.#n.data;if(!s||!this.#k())return;let r=!!this._card;this._card=null,"equip"===t||"unequip"===t?this.#_(t,{id:e}):"off"===t?"anvil"===a?(this._on=null,this._ask=!1):this.#$("plain"):this.#q(s.bag,e),r&&this.#L(t,i)}card(t,e,a,i){this.#d(t)&&(this._card={id:t,from:e,anchor:a,sheet:i})}busy(){return!this.#k()}scrollRoots(){let t=this.renderRoot.querySelector("lg-window")?.shadowRoot;return t?[this.renderRoot,t]:[this.renderRoot]}carded(t){return this._card?.id===t}#M(t,e){let a=t.items.find(t=>t.id===e),i=a?_.I(a.item):null;if(!a)return;let s=a.item===_.V?"star":a.item===_.s?"sphere":null!==i?"seal":null;if(!s)return;let r=this._way===s&&("seal"!==s||this._seal===i);this.#$(r?"plain":s,i??void 0)}#q(t,e){let a=t.items.find(t=>t.id===e);return!!a&&!!this.#y(a.item)&&!this._busy&&(this._tab="ench",this.#x(t,e),!0)}#L(t,e){let a="anvil"===t?"item":"boost"===t?"boost":null;this.updateComplete.then(()=>{let t=this.renderRoot,i="item"===a?t.querySelector(".stage .sock.item"):"boost"===a?t.querySelector(".boostw .sock"):e;i?.isConnected&&i.focus()})}#V(){let t=this._card?.anchor;this._card=null,t?.isConnected&&t.focus()}#H(){let t=this._card,e=t?this.#d(t.id):null,a=t&&e?this.menu(t.id,t.from).filter(t=>"info"!==t.act).map(t=>({id:t.act,label:t.label})):null;return(0,s.q)`<lg-item-card ?open=${!!e} ?sheet=${!!t?.sheet} ?busy=${this.busy()} ch=${this.ch} .entry=${e} .anchor=${t?.anchor??null} .acts=${a}
      @lg-card-close=${t=>{t.stopPropagation(),this.#V()}}
      @lg-item-act=${t=>{t.stopPropagation();let e=this._card;e&&this.choose(t.detail.cmd,e.id,e.from,e.anchor)}}></lg-item-card>`}async #_(t,e){if(this.ch&&!this._busy){this._busy=!0,this._toast="";try{let a=await this.#f(t,e);"down"===a?this.#Q("Шлюз не ответил - попробуй ещё раз"):a.ok||this.#Q(a.error)}finally{this._busy=!1}}}sort(t){this.#k()&&this.#_("sort",{by:t,style:T.x()})}#z(t,e){return"seal"===this._tab?this.#Z(t):this.#S(t,e)}#S(t,e){let a=t.view,i=t.bag,r=this.#c(i),o=A.r({key:a.key,nick:a.nick,cls:a.cls,level:a.level,power:a.power,gear:a.gear},{channelStyle:this.#r.style}),n=[],l=(t,e,a,r,o)=>{let n=T.P(t),l=i.items.find(e=>"bag"===e.place&&e.item===t);return(0,s.q)`<li><button class="mat" type="button" title=${`${r} \xb7 ${o}`} data-drag="mat" data-id=${l?.id??0} aria-pressed=${a?"true":"false"} data-r=${n?.rarity??"common"}>
        <span class="ic"><lg-item-art item=${t} size="40"></lg-item-art></span><span class="tx"><b>${r}</b><small>${o}</small></span><span class="n">×${e}</span></button></li>`},d=this.#p(i,_.V)-(e.boost===_.V),h=this.#p(i,_.s)-(e.boost===_.s);d>0&&n.push(l(_.V,d,"star"===this._way,"Звезда","+25% к шансу, вещь может сломаться")),h>0&&n.push(l(_.s,h,"sphere"===this._way,"Сфера","неудача не ломает: заточка −1"));for(let t=5;t<=15;t++){let a=(r[t]??0)-(e.boost===_.n(t));a>0&&n.push(l(_.n(t),a,"seal"===this._way&&this._seal===t,`Печать ${t}`,`точно, без риска - до +${t}`))}return(0,s.q)`<section class="panel left" aria-label="Герой и материалы"><div class="in">
      <h3>Снаряжение</h3><p class="sub">Перетащи вещь на наковальню или нажми на неё</p>
      <lg-hero-doll side class=${`st-${this.#r.style}`} lamp=${"legion"===this.#r.style?"x-apse":"x-lamp"} .hero=${o} size=${this._narrow?190:200} ?compact=${this._narrow} pick ?paused=${this.#s.bg} .opened=${this._on??0} .away=${e.doll}
        @lg-item-pick=${t=>{t.stopPropagation()}}></lg-hero-doll>
      <div class="sep"></div>
      <h3>Материалы</h3><p class="sub">Перетащи в гнездо усилителя или нажми</p>
      <div class="matbox">${n.length?(0,s.q)`<ul class="mats">${n}</ul>`:e.boost?(0,s.q)`<p class="empty">Всё в гнезде</p>`:(0,s.q)`<p class="empty">Материалов нет. Звёзды дают награды Гильдии, сферы и печати - Арены.</p>`}</div>
    </div></section>`}#Z(t){let e=this.#c(t.bag),a=a=>{let i=5===a?0:Math.min(Math.floor((e[a-1]??0)/3),Math.floor(t.view.coins/_.c(a))),r=5===a?"основа, из наград Арены":`точно до +${a}`;return(0,s.q)`<li><button class=${e[a]?"mat":"mat zero"} type="button" aria-pressed=${a===this._forge?"true":"false"} data-r=${T.P(_.n(a))?.rarity??"rare"}
        ?disabled=${5===a} @click=${()=>{this._busy||(this._forge=a,this._made="")}}>
        <span class="ic"><lg-item-art item=${_.n(a)} size="40"></lg-item-art></span>
        <span class="tx"><b>Печать ${a}</b><small>${r}${i?(0,s.q)` · <em>можно сковать: ${i}</em>`:s.$}</small></span><span class="n">×${e[a]??0}</span></button></li>`};return(0,s.q)`<section class="panel left" aria-label="Печати"><div class="in">
      <h3>Печати Ауруса</h3><p class="sub">Нажми на печать - посередине её ковка из трёх младших</p>
      <ul class="mats">${Array.from({length:11},(t,e)=>15-e).map(a)}</ul>
    </div></section>`}#$(t,e){this._busy||(this._way=t,void 0!==e&&(this._seal=e),this._ask=!1)}#m(t){return t.bag.items.find(t=>t.id===this._on&&("bag"===t.place||"worn"===t.place))??null}#Q(t){let e=++this.#e;this._toast=t,P.u(6e3).then(()=>{this.#e===e&&(this._toast="")})}async #j(t,e){let a=this.#m(t),i=a?T.P(a.item):void 0,s=this.ch;if(a&&i&&s&&!this._busy){this._ask=!1,this._busy=!0,this._toast="";try{let t="seal"===e&&null!==this._seal?{seal:this._seal}:{},r=await this.#f("enchant",{id:a.id,enh:a.enh,way:e,...t,price:_.h(i,a.enh)});if("down"===r)this.#Q("Шлюз не ответил - попробуй ещё раз");else if(r.ok){if(this.ch===s){let t=r.reply??{},e="number"==typeof t.enh?t.enh:a.enh;"up"===t.result?this._last={ok:!0,text:`Удача! Теперь +${e}`}:"save"===t.result?this._last={ok:!1,text:`Не вышло. Сфера спасла вещь: +${e}`}:"keep"===t.result?this._last={ok:!1,text:`Не вышло. Заточка осталась +${e}`}:"broke"===t.result&&(this._last={ok:!1,text:"Не вышло - вещь сломалась"},this._on=null),("up"===t.result||"save"===t.result||"keep"===t.result||"broke"===t.result)&&(this._way="plain",this.open&&"ench"===this._tab&&!this.#s.bg&&V(this.renderRoot))}}else r.error===_.S?this.#u():this.#Q(r.error)}finally{this._busy=!1}}}async #P(t){let e=this.ch;if(e&&!this._busy){this._busy=!0,this._toast="",this._made="";try{let a=await this.#f("sealCraft",{n:t,price:_.c(t)});"down"===a?this.#Q("Шлюз не ответил - попробуй ещё раз"):a.ok?this.ch===e&&(this._made=`Готово: печать ${t}`,this.open&&"seal"===this._tab&&!this.#s.bg&&V(this.renderRoot)):a.error===_.S?this.#u():this.#Q(a.error)}finally{this._busy=!1}}}#A(t){let e=t.currentTarget;if(!(e instanceof HTMLImageElement)||!e.parentElement)return;let a=e.parentElement;a.style.setProperty("--fire-sheet",`url("${e.currentSrc}")`),a.classList.add("lit")}#C(t){let e=this.#m(t),a=e?T.P(e.item):void 0,i=this.#c(t.bag),r=this.#p(t.bag,_.V),o=this.#p(t.bag,_.s),n=e?.enh??0,l=n+1,d=n>=15,h=("star"!==this._way||r)&&("sphere"!==this._way||o)&&("seal"!==this._way||i[this._seal??0])?this._way:"plain",c="seal"===h&&(this._seal??0)<l,p=e&&!d?_.Y(n,h,"seal"===h?this._seal??void 0:void 0):0,g=e&&a&&!d?_.h(a,n):0,m=("plain"===h||"star"===h)&&p<100,b=!!e&&!d&&g>t.view.coins,w=Array.from({length:Math.max(0,(!e||d||"seal"!==h||c?0:this._seal??0)-Math.max(l,5))},(t,e)=>Math.max(l,5)+e).find(t=>(i[t]??0)>0)??null,u=!!e&&!d&&"worn"===e.place&&m,f="star"===h?_.V:"sphere"===h?_.s:"seal"===h&&null!==this._seal?_.n(this._seal):null,v="star"===h?["Звезда","+25% к шансу"]:"sphere"===h?["Сфера","вещь не сломается"]:"seal"===h?[`Печать ${this._seal??""}`,c?`только до +${this._seal??""}`:"точно, без риска"]:null,x=f?t.bag.items.find(t=>"bag"===t.place&&t.item===f):void 0,$=a?.stats??{},y=_.K($,n),k=_.K($,Math.min(15,l)),q=Object.keys($).filter(t=>($[t]??0)>0).slice(0,5),V=!e||d?"":"seal"===h?c?`Печать ${this._seal??""} точит только до +${this._seal??""}`:"Без риска: печать точит наверняка":"sphere"===h?`Неудача: заточка −1 (станет +${Math.max(0,n-1)})`:p>=100?"Без риска":"Неудача: вещь сломается",H=(0,s.q)`<div class="boostw">
          ${f?(0,s.q)`<button class="sock boost" type="button" data-r=${T.P(f)?.rarity??"rare"} data-tip=${x?.id??s.$}
              data-drag=${x?"boost":s.$} data-id=${x?.id??s.$}
              aria-label=${`${v?.[0]??""}: убрать из гнезда`}><lg-item-art item=${f} size="56"></lg-item-art></button>`:(0,s.q)`<div class="sock boost none"><span class="hint">Усилитель</span></div>`}
          <span class="lb">${v?(0,s.q)`<b>${v[0]}</b>${v[1]}`:"звезда, сфера или печать"}</span>
        </div>`;return(0,s.q)`
      <div class="stage">
        ${L(this.#r.style,!1,e?n:null)}${M}
        <lg-icon class="anv" set="ui" name="anvil"></lg-icon>
        ${e&&a?(0,s.q)`<button class="sock item" type="button" data-r=${a.rarity} data-tip=${e.id} data-drag="anvil" data-id=${e.id} aria-label=${`${a.name}: убрать с наковальни`}>
            ${n?(0,s.q)`<span class="enh">+${n}</span>`:s.$}<lg-item-art item=${e.item} size="92"></lg-item-art></button>`:(0,s.q)`<div class="sock item none"><span class="hint">Перетащи сюда вещь с героя или из сумки</span></div>`}
      </div>
      ${e&&a?(0,s.q)`<p class="name" data-r=${a.rarity}>${a.name}${d?` +${n} \xb7 предел`:` +${n} → +${l}`}</p>`:s.$}
      ${this._last?(0,s.q)`<p class=${this._last.ok?"last ok":"last bad"} role="status">${this._last.text}</p>`:s.$}
      <div class="sheet">
        <div class="box"><h4>Характеристики</h4>
          ${q.length?q.map(t=>(0,s.q)`<div class="row"><span>${B[t]??t}</span><b>${y[t]} <span class="up">→ ${k[t]}</span></b></div>`):(0,s.q)`<p class="risk">Положи вещь - покажем, что вырастет</p>`}
        </div>
        <div class="box odds"><h4>Шанс</h4>
          <div class="pct">${e&&!d?`${p}%`:"-"}</div>
          <p class=${m||c?"risk bad":"risk"}>${V}</p>
          <div class="pay"><span>Цена</span>${e&&!d?(0,s.q)`<lg-coins short .n=${g}></lg-coins>`:(0,s.q)`<span>-</span>`}</div>
        </div>
        ${H}
      </div>
      <div class="go">
        ${this._ask?(0,s.q)`<button class="btn warn" type="button" ?disabled=${b||this._busy||this._wait} @click=${e=>{e.detail>1||performance.now()-this.#v<400||this.#j(t,h)}}>Точно? Вещь может сломаться</button>`:(0,s.q)`<button class="btn" type="button" ?disabled=${!e||d||c||b||this._busy||this._wait} @click=${()=>{m?(this._ask=!0,this.#v=performance.now()):this.#j(t,h)}}>${d?"Предел":`Усилить до +${l}`}</button>`}
        ${b?(0,s.q)`<p class="why">Не хватает монет</p>`:s.$}
        ${null!==w?(0,s.q)`<p class="why cheap"><span>Хватит печати ${w}</span> <button class="take" type="button" ?disabled=${this._busy}
            @click=${()=>{this.#$("seal",w)}}>Взять печать ${w}</button></p>`:s.$}
        ${u?(0,s.q)`<p class="why bad">Надета: если сломается - снимется с героя</p>`:s.$}
      </div>`}#E(t){let e=this.#c(t.bag),a=this._forge,i=e[a-1]??0,r=_.c(a),o=i>=3&&t.view.coins>=r;return(0,s.q)`
      <h3>Ковка печати ${a}</h3><p class="sub">Печать N точит наверняка до +N. Три печати - одна старше.</p>
      <div class="forge">
        ${L(this.#r.style,!0,a)}${M}
        <div class="trio">${[0,1,2].map(t=>t<i?(0,s.q)`<div class="sock" data-r="rare"><lg-item-art item=${_.n(a-1)} size="66"></lg-item-art></div>`:(0,s.q)`<div class="sock none"><span class="hint">${a-1}</span></div>`)}</div>
        <div class="sock res" data-r="epic"><lg-item-art item=${_.n(a)} size="104"></lg-item-art><span class="enh">${a}</span></div>
      </div>
      <p class="gives">Печать ${a}: заточка до <b>+${a}</b> без риска</p>
      <div class="sheet one"><div class="box">
        <div class="row"><span>Нужно</span><b>${3} печати ${a-1} <span class=${i>=3?"up":""}>(есть ${i})</span></b></div>
        <div class="row"><span>Цена</span><b><lg-coins short .n=${r}></lg-coins></b></div>
      </div></div>
      ${this._made?(0,s.q)`<p class="last ok" role="status">${this._made}</p>`:s.$}
      <div class="go"><button class="btn" type="button" ?disabled=${!o||this._busy||this._wait} @click=${()=>{this.#P(a)}}>Сковать печать ${a}</button>
        ${!o?(0,s.q)`<p class="why">${i<3?`Не хватает печатей ${a-1}: ${3-i}`:"Не хватает монет"}</p>`:s.$}</div>`}#T(t){let e=(t,e)=>(0,s.q)`<button type="button" role="tab" aria-selected=${this._tab===t?"true":"false"}
      @click=${()=>{this._tab=t}}>${e}</button>`;return(0,s.q)`<section class="panel mid" aria-label="Наковальня"><div class="in">
      <div class="vsw" role="tablist" aria-label="Что делаем">${e("ench","Заточка")}${e("seal","Печати")}</div>
      ${"ench"===this._tab?this.#C(t):this.#E(t)}
    </div></section>`}#I(t,e){return(0,s.q)`<section class="panel right" aria-label="Сумка"><div class="in">
      <lg-hero-bag simple .bag=${t.bag} .opened=${this._on??0} .away=${e.bag} 
        @lg-item-pick=${t=>{t.stopPropagation()}}></lg-hero-bag>
    </div></section>`}#O(){let t=(t,e)=>(0,s.q)`<button type="button" role="tab" aria-selected=${this._pane===t?"true":"false"}
      @click=${()=>{this._pane=t}}>${e}</button>`;return(0,s.q)`<div class="pane vsw" role="tablist" aria-label="Что показать">${t("gear","Снаряжение")}${t("bag","Сумка")}</div>`}willUpdate(t){this.paused=this.#s.bg,this.open&&this.#n.data&&!this._fire&&i.j().then(t=>{this._fire=i.Q(t,"legion","fx:anvil")??void 0}),t.has("ch")&&this.#t.reset(),t.get("ch")&&this.#n.nudge(),(t.has("ch")||t.has("open")&&this.open)&&(this._made=""),(t.has("ch")||t.has("open")&&!this.open)&&(this._card=null,this.#o.reset())}render(){this._items;let t=this.#n.data,e=t?this.#g(t):null;return(0,s.q)`<lg-window ?open=${this.open} room heading="Наковальня">
      ${t?(0,s.q)`<lg-coins slot="head" short .n=${t.view.coins}></lg-coins>`:s.$}${t&&e?(0,s.q)`<div class="wb">
        ${this.open&&this._fire?(0,s.q)`<img hidden class="fire-sheet" alt="" src=${this._fire} @load=${this.#A}>`:s.$}
        <div class="walls">${q(this.#r.style)}</div>
        <div class="cols" data-pane=${this._pane}>
        ${this.#T(t)}${this.#O()}${this.#z(t,e)}${this.#I(t,e)}</div>
        <div class="walls">${q(this.#r.style)}</div>
      </div>${this.#o.render()}${this.#H()}`:this.#b()}
      ${this._wait?(0,s.q)`<p class="sub">Подходим к наковальне…</p>`:s.$}
      ${this._toast?(0,s.q)`<p class="toast bad" role="alert">${this._toast}</p>`:s.$}</lg-window>`}}customElements.get("lg-anvil-window")||customElements.define("lg-anvil-window",J)},R9(t,e,a){var i=a("c");let s=[300,500,800,1100,1300];a.d(e,{},{A:class{#R=!1;#Y=0;#X=0;#B=!1;reset(){this.#R=!1,this.#Y=0,this.#X++,this.#B=!1}look(t,e){if(t)return this.#R=!0,"at";if(this.#R)return"left";if(this.#B)return"wait";let a=s[this.#Y],r=this.#X;return void 0===a?"none":(this.#Y++,this.#B=!0,i.u(a).then(()=>{r===this.#X&&(this.#B=!1,this.#R||e())}),"wait")}}})},xa(t,e,a){var i=a("K"),s=a("ft");let r=i.A`.state { display: grid; justify-items: start; gap: 12px; padding: 12px 0; }`;a.d(e,{},{C:function(t){let e=t.slowLeftMs;return t.error&&e>0?(0,i.q)`<div class="state"><p class="sub">Слишком много запросов - обновим сами через ${Math.ceil(e/1e3)} с.</p></div>`:t.error?(0,i.q)`<div class="state"><p class="sub">${t.error.message}. Попробуем ещё раз сами чуть позже.</p>
      <button class="btn ghost" type="button" @click=${()=>{t.nudge()}}>Обновить</button></div>`:(0,i.q)`<div class="state"><p class="sub">Загрузка…</p></div>`},T:function(t,e){if("down"===t||!("slow"in t))return new s.L(0,e);let a=t.retryAfterMs;return new s.L(429,e,"number"==typeof a?a:void 0)},Y:()=>new s.L(0,"На этом канале у тебя пока нет героя"),g:r})}}]);