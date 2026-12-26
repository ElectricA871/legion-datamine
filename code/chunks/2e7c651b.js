"use strict";(globalThis.rspackChunklegion_build||=[]).push([[5825],{mY(t,e,a){var i=a("K");let r=i.A`
  .row { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 2px 12px; padding: 7px 0;
    border-bottom: 1px solid var(--gw-sep); }
  .row:last-child { border-bottom: 0; }
  .tx { display: grid; gap: 1px; flex: 1 1 9em; min-width: 0; }
  .what { font: 400 14px/1.3 var(--gw-tx); color: var(--gw-ink); overflow-wrap: break-word; }
  .when { font: 600 13px/1.2 var(--gw-tx); color: var(--gw-mute); }
  .side { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 4px 12px; flex: 0 1 auto; max-width: 100%; margin-left: auto; }
  .amt { display: inline-flex; align-items: center; gap: 3px; font: 800 14px/1 var(--gw-tx); color: var(--gw-title); white-space: nowrap; --lg-coin-size: 15px; --lg-coin-gap: 6px; }
  .amt.out { color: var(--gw-badtx, var(--gw-bad)); }
  .thing { display: inline-flex; align-items: center; gap: 5px; font: 600 14px/1.2 var(--gw-tx); color: var(--gw-ink); white-space: nowrap; }
  .thing.out { color: var(--gw-badtx, var(--gw-bad)); }
  .thing .sg { font: 800 16px/1 var(--gw-num, var(--gw-tx)); min-width: .6em; text-align: center; }
`;a.d(e,{},{a:r})},rN(t,e,a){a.r(e),a.d(e,{LGShopRoom:()=>er});var i=a("K"),r=a("IV"),s=a("Jf"),o=a("jC"),l=a("Y"),n=a("bV"),h=a("ft"),d=a("c"),p=a("xa"),g=a("y"),c=a("P"),m=a("m"),b=a("D"),x=a("R9"),u=a("r7"),f=a("Jr"),w=a("VO"),v=a("B"),y=a("Fd");let k=new Set(["rare","epic","legendary"]),$=t=>t.some(t=>k.has(v.S(t.b.rarity))||t.it.enh>0);function _(t){return{lines:t.map(t=>({id:t.it.id,n:t.n,price:t.one})),total:t.reduce((t,e)=>t+e.price,0)}}let M="Не хватает монет",q="Сумка полна";function F(t){let e=[];for(let a of t)e.includes(a)||e.push(a);return e.map(e=>{let a=t.filter(t=>t===e).length;return a>1?`${e} \xd7${a}`:e}).join(", ")}let z=t=>{let e=Date.parse(t.replace(/(\.\d{3})\d+/,"$1"));return Number.isFinite(e)?e:0};var j=a("cW"),S=a("G1"),C=a("g3");let H=(t,e)=>t>=1500&&e>=860,O=(t,e,a)=>Math.max(e,Math.min(a,t)),A=t=>t.reduce((t,e)=>t+e,0),B=t=>Math.floor(.93*t),R=t=>Math.ceil(t/.93);function P(t,e){let a=t.items.length?e/(1.46*t.sets.length+t.items.length):0;return{set:t.sets.length?(e-a*t.items.length)/t.sets.length:0,item:a}}function L(t,e){let a=Math.ceil(t.length/e),i=[];for(let e=0,r=0;e<a;e++){let s=Math.ceil((t.length-r)/(a-e));i.push(t.slice(r,r+s)),r+=s}return i}function V(t){let e=L(t.sets,Math.ceil(t.sets.length/t.n)),a=e.length,i=Math.floor((t.bottom-t.y-a*t.plinth-(a-1)*2)/a);return e.map((e,r)=>{let s=t.y+r*(i+t.plinth+2),o=r===a-1?t.bottom:s+i+t.plinth;return{y0:s,y1:o-t.plinth,base:o,sets:e,items:r?[]:t.items??[],art:r?0:t.art??0,sign:r?"":t.sign,tight:t.tight,furniture:"shelf",prop:null}})}function E({groups:t,sets:e,name:a},i,{inner:r,bottom:s,artMin:o,artMax:l=130,glassH:n}){let h=t.flatMap((e,a)=>{let r=e.name!==t[a-1]?.name;return L(e.items,i).map((t,i)=>({items:t,sign:r&&!i?e.name:"",strip:a>0&&r&&!i,share:e.share??1}))}),d=Math.ceil(e.length/Math.max(1,Math.floor(r/116))),p=r/Math.max(1,Math.ceil(e.length/Math.max(1,d))),g=p<200,c=g?108:74,m=190*d,b=Math.min(l,Math.floor(r/i)-4),x=R(b),u=62+26*h.filter(t=>t.strip).length+55*h.length+16*!!h.length+c*d+2*Math.max(0,d-1),f=O(Math.round(1.06*p),190,316)*d,w=s-u,v=A(h.map(t=>t.share)),y=0;if(d){let t=w-x*h.length;y=h.length?n??Math.max(m,t>f?f+Math.floor((t-f)/2):t):w}let k=h.map(t=>Math.floor((w-y)*t.share/v+1e-6)),$=t=>Math.min(b,B(t)),_=y<m||k.some(t=>$(t)<o);_&&(y=Math.min(f,264*d),k=h.map(()=>R(Math.min(b,96))));let M=_||!h.length?0:w-y-A(k),q=62,F=h.map((t,e)=>{let a=q+26*!!t.strip,r=+(M>0);return M-=r,q=a+k[e]+r+55,{y0:a,y1:q,rail:55,art:$(k[e]),items:t.items,places:i,sign:t.sign,furniture:"shelf",prop:null}});h.length&&(q+=16);let z=_?q+y+c*d+2*Math.max(0,d-1):s;return{rows:F,glass:d?V({sets:e,n:d,y:q,bottom:z,plinth:c,tight:g,sign:h.length?"":a}):[],scroll:_,top:24,h:z,side:14,cols:i,art:Math.min(...F.map(t=>t.art))}}function Z(t,e,a){let i=Math.max(...t.flatMap(t=>t.groups.map(t=>t.items.length)),2),r=e=>t.map(t=>E(t,e,a)),s=t=>Math.min(a.artMax??130,...t.map(t=>t.art))-1e3*t.filter(t=>t.scroll).length,o=O(Math.floor(a.inner/e),2,i),l=r(o);for(let t=o-1;t>=2;t--){let e=r(t);s(e)>s(l)&&(l=e)}let n=Math.min(...l.map(t=>t.art));return l.map(t=>({...t,rows:t.rows.map(t=>({...t,art:n}))}))}function T({top:t,h:e,side:a,cols:i,rows:r,glass:s,scroll:o},l,n,h,d=!1){return{x:l,w:n,top:t,h:e,side:a,cols:i,rows:r,glass:s,near:h,alone:d,scroll:o}}function K(t,e,a,i){let[r]=Z([t],e,{inner:a-28,bottom:i,artMin:72});return{mode:"one",cabinets:[T(r,0,a,null,!0)],floor:i,counter:{x:0,w:0,y:0}}}let Y=t=>O(Math.round(356-(940-t)*.223),278,392),W=t=>t-(t<700?12:24),D=["legionary","archer","rogue","paladin"];function N({stand:t,items:e}){let a=e.filter(t=>"armor"===t.slot).map(t=>({armor:t}));for(let t of e.filter(t=>"helmet"===t.slot)){let e=a.findLast(e=>e.armor?.rarity===t.rarity&&!e.helmet);e?e.helmet=t:a.push({helmet:t})}return{key:t.key,name:t.name,weapons:e.filter(t=>"shield"!==t.slot&&"armor"!==t.slot&&"helmet"!==t.slot),shields:e.filter(t=>"shield"===t.slot),sets:a}}function J(t,e){let a=O((1600-t)/100,0,1),i=Math.round(382-42*a),r=Math.floor(32-2*a),s=Math.floor(14-6*a),o=t-s-Math.round(23-5*a)-r-i,l=Math.min(o,e),n=s+Math.floor((o-l)/2);return{x:n,area:l,counter:{x:n+l+r,w:i},side:Math.floor(11-5*a)}}let U=(t,e)=>e?t.slice(Math.ceil(t.length/2)):t.slice(0,Math.ceil(t.length/2)),I=t=>W(t)-Y(t)+2,G=(t,...e)=>`<path class="${t}" d="M${e.map(([t,e])=>`${t.toFixed(1)} ${e.toFixed(1)}`).join("L")}Z"></path>`,X=(t,e,a,i,r)=>G(t,[e,a],[i,a],[i,r],[e,r]),Q=t=>([e,a],i)=>[e+(t[0]-e)*i,a+(t[1]-a)*i];function tt({x:t,w:e,top:a,near:i},r,s,{side:o,overhang:l}){if(!i)return"";let n=Q(s),h="right"===i?t+e:t,d=a+72+(r-a-108)*.587,p=(t,e)=>{let a=(t,e)=>n([h,e],o*t);return G("pan",a(.2,t),a(.82,t),a(.82,e),a(.2,e))},g=h+("right"===i?1:-1)*l;return G("side",[h,a+16],n([h,a+16],o),n([h,r],o),[h,r])+p(a+72,d)+p(d+56,r-36)+G("side",[g,a],n([g,a],o),n([g,a+24],o),[g,a+24])}let te=(t,e)=>Math.round(Math.min(94+.685*t,1.25*e)),ta=C.O(()=>`<svg class="flag" viewBox="0 0 164 212" aria-hidden="true"><path class="rod" d="M6 8H158"></path>
    <path class="cloth" d="M17 10H147V180L82 210L17 180Z"></path><path class="hem" d="M26 10V174L82 200L138 174V10"></path></svg>`),ti=t=>`
    .room { --ln: #0d0b0a; ${t}
      --mg-deep: #0f1216; --mg-on-gold: #241606; --mg-lamp: #ffe3a6; --mg-cloth: #cdbb98; --mg-cloth-lo: #a8936c; --mg-cloth-hi: #e4d6b8; --mg-seam: #7a6642; --mg-edge: #f3f0fa;
      --gw-sr-wall: var(--mg-wall); --gw-sr-cab: var(--mg-lo); --gw-sr-cab-line: var(--ln);
      --gw-sr-plate: var(--gw-set-panel, var(--gw-card)); --gw-on-sr-plate: var(--gw-set-ink, var(--gw-ink)); --gw-sr-trim: var(--gw-set-edge, var(--gw-line));
      --gw-sr-counter: var(--mg-front); --gw-sr-counter-top: var(--mg-hi); --gw-sr-panel: var(--gw-set-panel, var(--gw-card)); --gw-sr-bubble: var(--gw-set-paper, #fff6dc); --gw-on-sr-bubble: var(--gw-set-on-paper, #2b1d14); }
    svg.mg path { stroke: var(--ln); stroke-width: 2.5; stroke-linejoin: round; }
    svg.mg :is(.gold, .lamp, .pan) { stroke-width: 2; } svg.mg :is(.ibk, .isd, .itop, .ifl) { stroke-width: 1.5; }
    svg.mg .wall { fill: var(--mg-wall); } svg.mg .beam { fill: var(--mg-wall2); } svg.mg .floor { fill: var(--mg-floor); }
    svg.mg .fr { fill: var(--mg-front); } svg.mg :is(.side, .rail) { fill: var(--mg-lo); } svg.mg .pan { fill: color-mix(in srgb, var(--mg-lo) 80%, var(--mg-front)); } svg.mg :is(.cor, .head) { fill: var(--mg-hi); }
    svg.mg .gold { fill: var(--mg-gold); } svg.mg .lamp { fill: var(--mg-lamp); }
    svg.mg :is(.in, .ibk) { fill: var(--mg-in); } svg.mg .isd { fill: var(--mg-in2); } svg.mg .itop { fill: var(--mg-deep); } svg.mg .ifl { fill: color-mix(in srgb, var(--mg-front) 75%, #000); }
    svg.mg .ibk.lit { fill: color-mix(in srgb, var(--mg-in2) 70%, var(--mg-front)); } svg.mg .itop.lit { fill: var(--mg-lamp); } svg.mg .ifl.lit { fill: color-mix(in srgb, var(--mg-hi) 80%, #000); }
    svg.mg-shine .shine { fill: #fff; opacity: .1; }
    svg.mg-fig :is(path, circle, ellipse) { stroke-linecap: round; stroke-linejoin: round; }
    svg.mg-fig .bdo { fill: var(--mg-edge); stroke: var(--mg-edge); stroke-width: 9; } svg.mg-fig .bd { fill: var(--mg-cloth); } svg.mg-fig .sh { fill: var(--mg-cloth-lo); } svg.mg-fig .li { fill: none; stroke: var(--mg-cloth-hi); stroke-width: 5; }
    svg.mg-fig .armo { fill: none; stroke: var(--mg-edge); stroke-width: 13; } svg.mg-fig .armi { fill: none; stroke: var(--mg-cloth-lo); stroke-width: 5.5; } svg.mg-fig .hnd { fill: var(--mg-cloth); stroke: var(--mg-edge); stroke-width: 4; }
    svg.mg-fig .seam { fill: none; stroke: var(--mg-seam); stroke-width: 1.8; stroke-dasharray: 4 4; } svg.mg-fig .btn { stroke: var(--mg-seam); stroke-width: 6; }
    svg.mg-fig .st1 { fill: var(--mg-marble); stroke: var(--ln); stroke-width: 1.6; } svg.mg-fig .st2 { fill: var(--mg-marble-lo); stroke: var(--ln); stroke-width: 1.6; } svg.mg-fig .st2g { fill: none; stroke: var(--mg-gold); stroke-width: 2.4; }
    svg.flag path { stroke: var(--ln); stroke-width: 3; stroke-linejoin: round; }
    svg.flag .rod { fill: none; stroke: #7f8286; stroke-width: 9; stroke-linecap: round; } svg.flag .cloth { fill: var(--gw-set-second, var(--gw-acc)); } svg.flag .hem { fill: none; stroke: var(--gw-set-edge, var(--gw-line)); stroke-width: 2.5; }
  `,tr={side:.45,shelf:.04,glass:.06,overhang:0,shine:t=>[[.62*t,40],[.62*t+54,12]],air:4},ts={x:128,y:412,r0:84,r1:112,stones:9},to=C.O(()=>{let t=(t,e)=>`<path class="${t}" d="${e}"></path>`;return t("ir","M72 -900H184V176H72Z")+t("irs","M156 -900H184V176H156Z")+t("irl","M86 -900V168")+t("cu","M64 60H192V80H64Z")+t("cul","M70 66H168")+t("rv","M82 70h.1M128 70h.1M174 70h.1")+t("cu","M58 164H198V188H58Z")+t("cul","M64 171H172")+t("ir","M66 188H190L250 284H6Z")+t("irs","M164 188H190L250 284H206Z")+t("irl","M76 200L34 270")+t("cu","M96 188H112L92 284H72ZM144 188H160L184 284H164Z")+t("rv","M98 214h.1M156 214h.1M87 256h.1M169 256h.1")+t("stt","M4 284H252L266 300H-10Z")+t("stf","M-10 300H266V322H-10Z")+t("cu","M-10 316H266V325H-10Z")+t("bk","M0 325H256V640H0Z")+t("bks","M240 325H256V640H240Z")+t("jt","M0 366H30M0 420H16M0 474H16M0 528H16M0 582H16M226 366H256M240 420H256M240 474H256M240 528H256M240 582H256M20 325V366M238 325V366")+t("hole","M44 560V412A84 84 0 0 1 212 412V560Z")+t("dark","M44 560V412A84 84 0 0 1 200 370C184 380 180 396 180 416V560Z")+t("glow","M44 520V430C60 396 84 380 112 380S166 396 180 430V520Z")+t("fire f1","M58 516C34 478 66 456 58 414C84 430 94 452 94 470C100 440 126 424 120 382C156 408 166 442 160 468C170 452 184 444 184 420C206 448 208 486 190 516Z")+t("fire f2","M78 516C60 490 84 474 82 448C100 462 106 478 106 490C112 468 132 456 130 424C154 448 158 474 152 490C160 482 170 474 170 458C186 480 186 500 174 516Z")+t("fire f3","M104 516C94 498 110 488 112 472C124 484 128 500 122 516ZM136 516C130 500 142 492 144 476C158 490 160 504 154 516Z")+t("coal","M44 520C46 504 62 498 74 506C80 494 100 492 108 504C118 492 138 494 144 504C154 494 172 494 178 504C192 496 210 504 212 520V640H44Z")+t("hot","M58 512q8 -6 16 0M92 506q8 -6 16 0M126 507q8 -6 16 0M162 507q8 -6 16 0M76 524q8 -5 16 0M112 522q8 -5 16 0M148 522q8 -5 16 0M186 516q7 -5 14 0")+function(){let{x:t,y:e,r0:a,r1:i,stones:r}=ts,s=(a,i)=>`${(t+a*Math.cos(Math.PI*i/r)).toFixed(1)} ${(e-a*Math.sin(Math.PI*i/r)).toFixed(1)}`;return Array.from({length:r},(t,e)=>{let o=e===(r-1)/2,l=o?i+9:i;return`<path class="${o?"cu":e%2?"vs":"vs2"}" d="M${s(a,e)}L${s(l,e)}A${l} ${l} 0 0 0 ${s(l,e+1)}L${s(a,e+1)}A${a} ${a} 0 0 1 ${s(a,e)}Z"></path>`}).join("")}()+t("vs2","M16 412H44V456H16ZM212 412H240V456H212Z")+t("vs","M16 456H44V500H16ZM212 456H240V500H212Z")+t("vs2","M16 500H44V640H16ZM212 500H240V640H212Z")+t("spk","M88 392h.1M170 398h.1M142 372h.1")}),tl={legion:.93,cats:1.045,monkeys:.99,veggies:.975,"42brothers":.99,cherts:.995,ugabugi:.87},tn={ball:.09,ghost:.04,cone:.02,box:.015},th={look:tr,counterAt:"right",deptsLabel:"Чей товар",room:function(t,e,a){let{x:i,w:r,y:s}=t.counter,o=r/382,l=s+28,n=s+(a-s)*.53,h=[i+35,300*a/940],d=.841*o;return`<svg class="mg" viewBox="0 0 ${e} ${a}" aria-hidden="true">${X("wall",0,0,e,a)}${G("floor",[0,a],[e,a],[e,n],[i+.6*r,l],[Math.max(0,i-.5*r),l],[0,n])}${X("beam",0,0,e,16)}
    ${t.cabinets.map(e=>tt(e,t.floor,h,tr)).join("")}<g class="oven" transform="translate(${(i+8*o).toFixed(1)} ${(s-34*o-560*d).toFixed(1)}) scale(${d.toFixed(4)})">${to()}</g></svg>`},eye:(t,e)=>"one"===t.mode?e/2:t.counter.x+35,keeper:function({x:t,y:e,w:a},i,r){let s=i-t-a/2-2,o=Math.round(Math.min(te(e,a),(s+.19*a)/((tl[r]-.265)*.9)));return{height:o,shift:Math.round(Math.min(.06*o,s-(tl[r]-.5)*.9*o))}},reach:t=>tl[t],lift:t=>tn[t]??0,deptFor:t=>D.find(e=>e===t)??"legionary",depts:y.w.stands.map(({key:t,name:e,roles:a})=>({key:t,name:e,roles:a})),plan:(t,e,a,i)=>(function(t,e,a,i){let r=t.filter(t=>t.items.length>0).map(N),s=H(a,i)?function(t,e,a){let i=W(a),r=t=>"legionary"===t.key?5:2,s=t.reduce((t,e)=>t+r(e),0),o=t.reduce((t,e)=>t+("legionary"===e.key?503:182),0),{side:l}=J(e,1/0),n=2*t.length*l+(t.length-1)*4,h=J(e,o+n+28*s),d=Math.max(0,Math.floor((h.area-o-n)/s)),p=h.area-o-n-d*s,g=t.map(t=>{let e=r(t),a="legionary"===t.key?503+d*e+p:182+d*e,s="legionary"===t.key?t.shields.filter(t=>"common"!==t.rarity):[],o="legionary"===t.key?Math.min(1,t.sets.length):t.sets.length,l="legionary"===t.key?100:72,n="legionary"===t.key?190:130,h=[...L(t.weapons,e),...L(o?t.shields.filter(t=>!s.includes(t)):t.shields,e)],g=i-62-55*h.length-12-o*l-2*Math.max(0,o-1)-o*n,c=g<0?0:h.length?Math.floor(g/h.length):1/0;return{g:t,cols:e,inner:a,lines:h,n:o,plinth:l,items:o?s:[],open:c}}),c=Math.min(130,...g.map(t=>Math.floor(t.inner/t.cols)-4)),m=Math.min(Math.round(82+(a-940)*.2),...g.map(t=>t.open)),b=Math.min(c,B(m)),x=g.some(t=>{let e=P({sets:t.g.sets.slice(0,Math.ceil(t.g.sets.length/Math.max(1,t.n))),items:t.items},t.inner);return t.n>0&&(e.set<116||t.items.length>0&&e.item<80)});if(m<R(44)||x)return null;let u=h.x;return{mode:"all",cabinets:g.map(({g:t,cols:e,inner:a,lines:r,n:s,plinth:o,items:n},h)=>{let d=a+2*l,p=r.map((a,i)=>({y0:62+i*(m+55),y1:62+(i+1)*(m+55),rail:55,art:b,items:a,places:e,sign:i?"":t.name,furniture:"shelf",prop:null})),c=s?V({sets:t.sets,items:n,n:s,y:p.length?p.at(-1).y1+12:62,bottom:i,plinth:o,tight:"legionary"===t.key,sign:p.length?"":t.name}):[];for(let t of c)t.items.length&&(t.art=Math.min(b,B(t.y1-t.y0),Math.floor(P(t,a).item)-4));return{x:(u+=d+4)-d-4,w:d,top:24,h:i,side:l,cols:e,rows:p,glass:c,near:h===g.length-1?"right":null,alone:!1,scroll:!1}}),floor:i,counter:{...h.counter,y:I(a)}}}(r,a,i):null;if(s)return s;let o=r.filter(t=>t.key===e),l=o[0]?.name??"",n=(t,e)=>({groups:t.filter(t=>t.length>0).map(t=>({name:l,items:t})),sets:e,name:l}),h=o.flatMap(t=>t.weapons),d=o.flatMap(t=>t.shields),p=o.flatMap(t=>t.sets);if(a<1200)return K(n([h,d],p),98,a,i);let g=J(a,1244),c=Math.floor((g.area-4)/2),m=W(i),b=[...h,...d],x=Z((b.length<=8||!h.length||!d.length?[0,1].map(t=>[[U(b,t)],U(p,t)]):[[[h],[]],[[d],p]]).map(([t,e])=>n(t,e)).filter(t=>t.groups.length+t.sets.length>0),98,{inner:c-28,bottom:m,artMin:44,artMax:168});return{mode:"dept",cabinets:x.map((t,e)=>T(t,g.x+e*(c+4),c,e===x.length-1?"right":null)),floor:m,counter:{...g.counter,y:I(i)}}})(t,D.find(t=>t===e)??"legionary",a,i),css:`${ti(`--mg-front: #434954; --mg-hi: #656d7a; --mg-lo: #2a2e36; --mg-in: #191c21; --mg-in2: #272b32; --mg-gold: #c8813f;
      --mg-wall: #2a2624; --mg-wall2: #1a1716; --mg-niche: radial-gradient(90% 60% at 40% 100%, #e8622a, #8a2f10 45%, #160a06); --mg-floor: #3a3634; --mg-marble: #9aa0a8; --mg-marble-lo: #6b7078; --mg-marble-hi: #c3c8cf;`)}
    svg.mg .oven path { stroke-width: 3; stroke-linecap: round; }
    .oven .ir { fill: #4a515d; } .oven .irs { fill: #343a44; } .oven .bk { fill: #5a5f68; } .oven .bks { fill: #454a53; } .oven .vs { fill: #7f868f; } .oven .vs2 { fill: #949ba4; }
    .oven .stt { fill: #c3c8cf; } .oven .stf { fill: #8b9199; } .oven .cu { fill: #c8813f; } .oven .hole { fill: #2a130a; } .oven .dark { fill: #160a06; } .oven .glow { fill: #8a2f10; opacity: .75; }
    .oven .f1 { fill: #e8622a; } .oven .f2 { fill: #ffa32e; } .oven .f3 { fill: #ffe48a; } .oven .coal { fill: #2b2523; }
    svg.mg .oven :is(.irs, .dark, .glow, .fire) { stroke: none; }
    svg.mg .oven :is(.irl, .cul, .jt, .hot) { fill: none; } svg.mg .oven .irl { stroke: #6e7785; stroke-width: 5; } svg.mg .oven .cul { stroke: #e8ae72; } svg.mg .oven .jt { stroke: #33373e; }
    svg.mg .oven .hot { stroke: #ff8a33; stroke-width: 4; } svg.mg .oven .rv { stroke: #7c4a1f; stroke-width: 7; } svg.mg .oven .spk { stroke: #ffc766; stroke-width: 5; }
    .oven .fire { transform-box: fill-box; transform-origin: 50% 100%; animation: mg-flick 1.2s ease-in-out infinite alternate; } .oven .f2 { animation-duration: .9s; } .oven .f3 { animation-duration: .7s; }
    @keyframes mg-flick { 0% { transform: scale(.95, .86); } 100% { transform: scale(1.03, 1.06); } }
    :host([paused]) .oven .fire { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { .oven .fire { animation: none; } }
  `},td=[{key:"cloth",name:"Маг и Жрец"},{key:"necro",name:"Некромант"},{key:"amulet",name:"Амулеты"}];function tp(t){let e=new Set(t),a=[];for(let i of t.filter(t=>"helmet"===t.slot)){let r=t.findLast(t=>"armor"===t.slot&&t.rarity===i.rarity&&e.has(t));r&&(a.push({helmet:i,armor:r}),e.delete(i),e.delete(r))}return{items:t.filter(t=>e.has(t)),sets:a}}let tg=t=>({groups:t.filter(t=>t.items.length>0),sets:t.flatMap(t=>t.sets),name:t.find(t=>t.sets.length>0)?.name??""}),tc={side:.24,shelf:.055,glass:.07,overhang:12,shine:t=>[[46,70],[146,22],[t-106,60]],air:12},tm={look:tc,counterAt:"right",deptsLabel:"Чей товар",depts:td,deptFor:function(t){return"mage"===t||"priest"===t?"cloth":"necromancer"===t?"necro":"amulet"},room:function(t,e,a){let{counter:i,floor:r}=t,s=[i.x+i.w/2,300*a/940],[o,l]=s,n=i.y,h=a-n,d=i.w/424,p="dept"===t.mode?54:36,g=106*d,c=(a-l)/(n-l),m=280*d,b=[-240,-160,-80,80,160,240].map(t=>`M${(o+t*d).toFixed(1)} ${n}L${(o+t*d*c).toFixed(1)} ${a}`).join("")+[[.1,1.43],[.26,1.8],[.5,2.3]].map(([t,e])=>`M${(o-m*e).toFixed(1)} ${(n+h*t).toFixed(1)}H${(o+m*e).toFixed(1)}`).join(""),x=t=>X("col",t,p+24,t+38,n-40)+`<path class="flute" d="M${(t+12).toFixed(1)} ${p+28}V${n-44}M${(t+26).toFixed(1)} ${p+28}V${n-44}"></path>`+X("cap",t-8,p,t+46,p+24)+X("cap",t-8,n-46,t+46,n);return`<svg class="mg" viewBox="0 0 ${e} ${a}" aria-hidden="true">${X("wall",0,0,e,a)}${G("floor",[0,a],[e,a],[e,n+.53*h],[o+m,n],[o-m,n],[0,n+.53*h])}<path class="tile" d="${b}"></path>
    <path class="niche" d="M${(o-g).toFixed(1)} ${n}V${(p+48+g).toFixed(1)}A${g.toFixed(1)} ${g.toFixed(1)} 0 0 1 ${(o+g).toFixed(1)} ${(p+48+g).toFixed(1)}V${n}Z"></path>${X("beam",0,0,e,16)}${x(o-116*d-38)}${x(o+116*d)}${t.cabinets.map(t=>tt(t,r,s,tc)).join("")}</svg>`},plan:(t,e,a,i)=>{let r;return function(t,e,a,i){let r,s,o,l,n,h=t.filter(t=>t.dept===e);if(a<1200)return K(tg(h),95,a,i);let d=(s=2*Math.round(Math.max(380,424-.28*(r=Math.max(0,1600-a)))/2),n=Math.min(620,(l=(o=Math.round((a-s)/2))-36)-Math.round(Math.max(12,26-.14*r))),{counter:{x:o,w:s},x:[l-n,o+s+36],w:n}),p=d.w-28,g=W(i),c=(t,[e,a])=>({mode:t,cabinets:[T(e,d.x[0],d.w,"right"),T(a,d.x[1],d.w,"left")],floor:g,counter:{...d.counter,y:g-Y(i)}});if(H(a,i)){let e=O(Math.round(264-(940-i)*.75),190,330),a=e=>t.filter(t=>t.key===e),r=tg(a("amulet")).groups.map(t=>({...t,share:.725})),s=tg(a("necro")),o=[tg(t.filter(t=>"cloth"===t.dept)),{...s,groups:[...r,...s.groups]}].map(t=>E(t,5,{inner:p,bottom:g,artMin:44,glassH:e}));if(!o.some(t=>t.scroll))return c("all",o)}return c("dept",Z(function(t,e){if("cloth"===e)return[tg(t.filter(t=>"both"!==t.key)),tg(t.filter(t=>"both"===t.key))];let a=tg(t);if(a.sets.length)return[{...a,sets:[]},{...a,groups:[]}];let i=t=>({groups:a.groups.map(e=>({...e,items:t(e.items,Math.ceil(e.items.length/2))})).filter(t=>t.items.length>0),sets:[],name:""});return[i((t,e)=>t.slice(0,e)),i((t,e)=>t.slice(e))]}(h,e),95,{inner:p,bottom:g,artMin:44}))}([{key:"mage",name:"Маг",dept:"cloth",...tp((r=(e,a=()=>!0)=>t.filter(t=>t.stand.key===e).flatMap(t=>t.items).filter(a))("mage",t=>"mage"===t.role))},{key:"priest",name:"Жрец",dept:"cloth",...tp(r("mage",t=>"priest"===t.role))},{key:"both",name:"Магу и Жрецу",dept:"cloth",...tp(r("mage",t=>"mage"!==t.role&&"priest"!==t.role))},{key:"necro",name:"Некромант",dept:"necro",...tp(r("necro"))},{key:"amulet",name:"Амулеты",dept:"amulet",...tp(r("amulet"))}],td.find(t=>t.key===e)?.key??"amulet",a,i)},eye:(t,e)=>e/2,keeper:({y:t,w:e})=>({height:te(t,e),shift:0}),reach:()=>1,lift:()=>0,css:`${ti(`--mg-front: #24595a; --mg-hi: #3b7c7a; --mg-lo: #173c3f; --mg-in: #11272b; --mg-in2: #1a3a3e; --mg-gold: #c4963f;
      --mg-wall: #232a2d; --mg-wall2: #161b1e; --mg-floor: #343b3e; --mg-tile: #25262b; --mg-niche: #161b1e; --mg-marble: #cfc6b4; --mg-marble-lo: #9b9282; --mg-marble-hi: #ece5d6;`)}
    svg.mg .niche { fill: var(--mg-wall2); } svg.mg .tile { fill: none; stroke: var(--mg-tile); stroke-width: 2; }
    svg.mg .col { fill: var(--mg-marble); } svg.mg .cap { fill: var(--mg-marble-hi); } svg.mg .flute { fill: none; stroke: var(--mg-marble-lo); stroke-width: 4; }
  `},tb=new Map([[.26," "],[.48,"г"],[.51,"т"],[.54,"зь"],[.58,"авекёсухчэя"],[.6,"блоп"],[.62,"дийнръ"],[.64,"ц"],[.73,"м"],[.76,"ы"],[.81,"фю"],[.83,"жш"],[.88,"щ"],[.64,"ГЕТ"],[.68,"БВЗР"],[.71,"КСУХЧЭЯ"],[.75,"АЛ"],[.77,"ИЙНОП"],[.8,"ДЦ"],[.88,"М"],[.9,"Ф"],[1,"Ж"],[1.1,"ШЩЮ"]].flatMap(([t,e])=>[...e].map(e=>[e,t]))),tx=[17,15,14],tu={pretzel:"bakery",bread:"bakery",pie:"bakery",honey_cake:"bakery",cheese:"hearty",ham:"hearty",roast:"hearty",spicy_stew:"hearty",apple:"fruit",pear:"fruit",kvass:"drink",sage_tea:"drink"},tf=[{key:"bakery",name:"Выпечка",on:"shelf"},{key:"hearty",name:"Сытное",on:"shelf"},{key:"fruit",name:"Фрукты",on:"crate"},{key:"drink",name:"Напитки",on:"barrel"},{key:"potion",name:"Зелья",on:"podium"}],tw=[[0,-.51],[-.127,-.275],[.127,-.275],[-.235,-.02],[.235,-.02],[0,0]],tv={shelf:{open:[0,1],fill:[.93,.93],under:[0,0],tall:0,over:.15,prop:{wide:0,sunk:0,gap:0},most:t=>Math.min(256,t-10,Math.max(150,.72*t)),weight:169,air:1.35},crate:{open:[150,300],fill:[.9375,.9375],under:[.16,.275],tall:.5,over:.15,prop:{wide:.9,sunk:.167,gap:.03},most:t=>Math.min(256/.49,.977*t),weight:300,air:1.1},barrel:{open:[150,300],fill:[.9375,.9375],under:[.36,.98],tall:1.25,over:.15,prop:{wide:1.155,sunk:.02,gap:0},most:t=>Math.min(256,.82*t),weight:300,air:1.1},podium:{open:[150,234],fill:[.93,.78],under:[.1,.155],tall:.75,over:.32,prop:{wide:.8,sunk:.02,gap:.02},most:t=>Math.min(256,.88*t),weight:260,air:1.7}},ty=([t,e],a)=>t+(e-t)*O(a,0,1);function tk(t,e,a){let i=tv[t],[r,s]=i.open,o=(e-r)/(s-r),l=ty(i.under,o),n=Math.floor(Math.min(i.most(a),e*ty(i.fill,o)/(1+l)));return{art:n,under:Math.round(O(e*(1-i.over)-n,n*l,n*i.tall))}}let t$=[47,56],t_=[49,74],tM=[26,30],tq=[.7,1.3],tF=[150,290],tz=(t,e)=>Math.round(ty(e,(t-590)/350));function tj(t,e,{inner:a,h:i}){return t.flatMap((t,r)=>{let s=L(t.items,e),o=s[0].length;return s.map((e,s)=>{let l="podium"===t.on?e.length:o;return{items:e,on:t.on,sign:s?"":t.name,places:l,cell:a/l,gap:r+s===0?0:"podium"===t.on?10:s?0:tz(i,tM)}})})}let tS=t=>"podium"===t[0].on?36:38,tC=(t,{h:e})=>tz(e,t?t_:t$),tH=(t,e)=>t.reduce((a,i,r)=>a+i.gap+tC(r===t.length-1,e),tS(t)),tO=t=>t.reduce((t,e)=>t+tv[e.on].weight,0),tA=(t,e)=>(e.bottom-e.top-tH(t,e))/tO(t),tB=(t,e)=>{let a=tA(t,e);return Math.min(...t.map(t=>{let{weight:e}=tv[t.on];return tk(t.on,a*e,t.cell).art/tk(t.on,e,209).art}))};function tR(t,e){let a,{lines:i,scroll:r}=function(t,e){let a=Math.max(...t.map(t=>t.items.length)),i=O(Math.floor(e.inner/108),1,a),r=null;for(let a=1;a<=i;a++){let i=tj(t,a,e);tA(i,e)>=e.least&&(!r||tB(i,e)>1.25*tB(r,e))&&(r=i)}return r?{lines:r,scroll:!1}:{lines:tj(t,O(Math.floor(e.inner/130),1,a),e),scroll:!0}}(t,e),s=e.lower&&!r?(a=Math.max(...i.map(t=>{let e=tv[t.on];return e.air*e.most(t.cell)*(1+e.under[1])/e.weight})),Math.max(e.top,Math.floor(e.bottom-tH(i,e)-a*tO(i)))):e.top,o=tO(i),l=r?Math.ceil(((t,e)=>{let[a,i]=tF,r=e.bottom-e.top-tS(t)-tC(1===t.length,e);return Math.min(ty(tq,(Math.min(...t.map(t=>t.cell))-a)/(i-a)),Math.max(66,r)/tv[t[0].on].weight)})(i,e)*o):e.bottom-s-tH(i,e),n=i.map(t=>Math.floor(l*tv[t.on].weight/o));if(n[n.length-1]+=l-n.reduce((t,e)=>t+e,0),2===i.length&&e.ledge&&!r){let t=e.ledge-s-tS(i),a=[t,l-t];Math.min(...a)>=Math.max(94,Math.max(...a)/1.8)&&(n=a)}let h=[],d=[],p=s+tS(i);return i.forEach((t,a)=>{let{items:r,on:s,sign:o,places:l,cell:g,gap:c}=t,m=p+c,b=m+n[a],x=tC(a===i.length-1,e),{art:u,under:f}=tk(s,"podium"===s?n[a]:Math.min(...n.filter((t,e)=>i[e].on===s)),g),w=function(t,e,a,i){let{wide:r,sunk:s,gap:o}=tv[t].prop,l=i-a;return"shelf"===t?null:{w:Math.round(e*r),y0:l-Math.round(e*s),y1:i-Math.round(e*o),feet:l}}(s,u,f,b);p=b+x,"podium"===s?d.push({y0:m,y1:b,base:p,sets:[],items:r,art:u,sign:o,tight:!1,furniture:s,prop:w}):h.push({y0:m,y1:p,rail:x,art:u,items:r,places:l,sign:o,furniture:s,prop:w})}),{top:s,h:p,cols:Math.max(...i.map(t=>t.places)),rows:h,glass:d,scroll:r}}let tP=[23,18],tL=[382,340],tV=[31,24],tE=[20,14],tZ=[22,14],tT=[440,440],tK=[238,268];function tY(t){let e=t=>Math.min(...t.map(t=>{let e,a;return e=t.items.map(t=>t.name??""),a=t.place,tx.find(t=>e.every(e=>[...e].reduce((t,e)=>t+(tb.get(e)??.7),0)*t<=a-2))??tx.at(-1)})),a=t=>t.w-2*t.side,i=e(t.flatMap(t=>t.rows.map(e=>({items:e.items,place:a(t)/e.places})))),r=e(t.flatMap(t=>t.glass.map(e=>({items:e.items,place:a(t)/e.items.length}))));return t.map(t=>({...t,rows:t.rows.map(t=>({...t,text:i})),glass:t.glass.map(t=>({...t,text:r}))}))}let tW={side:.45,shelf:.05,glass:.07,overhang:0,shine:t=>[[.68*t,36],[.68*t+48,10]],air:0,eaves:6},tD=(t,e)=>`<path class="${t}" d="${e}"></path>`,tN=(t,e,a,i,r)=>`<ellipse class="${t}" cx="${e.toFixed(1)}" cy="${a.toFixed(1)}" rx="${i.toFixed(1)}" ry="${r.toFixed(1)}"></ellipse>`,tJ=(t,e)=>tD("nail",`M${t.toFixed(1)} ${e.toFixed(1)}h.1`);function tU(t){let e=t.w-2*t.side,a=t.x+t.w/2;return[...t.rows.map(t=>({...t,cell:e/t.places})),...t.glass.map(t=>({...t,cell:e/Math.max(1,t.items.length)}))].flatMap(({prop:t,furniture:e,items:i,cell:r})=>t?i.map((s,o)=>({on:e,prop:t,cx:a+(o-(i.length-1)/2)*r})):[])}let tI=({y:t,w:e})=>O(t/562,.55,1.15*e/382),tG={legion:{tilt:0,over:!1},cats:{tilt:30,over:!0},monkeys:{tilt:30,over:!0},veggies:{tilt:30,over:!0},"42brothers":{tilt:30,over:!0},cherts:{tilt:30,over:!0},ugabugi:{tilt:30,over:!0}},tX={bread:.32,pie:.313,honey_cake:.301,cheese:.273,ham:.27,roast:.254,spicy_stew:.098,sage_tea:.094},tQ={look:tW,counterAt:"left",deptsLabel:"Вид товара",room:function(t,e,a){let{x:i,w:r,y:s}=t.counter,o=s+28,l=s+(a-s)*.53,n=[i+r-35,300*a/940],h=32+129*tI(t.counter),d=h-37*tI(t.counter),p=r/382*122,g=i+r/2,c=t=>X("post",t,d-6,t+13,s-10)+tD("postl",`M${(t+4).toFixed(1)} ${h.toFixed(1)}V${(s-20).toFixed(1)}`);return`<svg class="mg" viewBox="0 0 ${e} ${a}" aria-hidden="true">${X("wall",0,0,e,a)}${G("floor",[0,a],[e,a],[e,l],[.85*e,o],[i+.41*r,o],[0,l])}${X("beam",0,0,e,16)}
    ${t.cabinets.map(e=>tt(e,t.floor,n,tW)).join("")}<g class="stall">${tD("niche",`M${(g-p).toFixed(1)} ${o.toFixed(1)}V${(h+9+p).toFixed(1)}A${p.toFixed(1)} ${p.toFixed(1)} 0 0 1 ${(g+p).toFixed(1)} ${(h+9+p).toFixed(1)}V${o.toFixed(1)}Z`)}
    ${X("dusk",i+10,d,i+r-10,d+(h-d)*2.4)}${c(i+3)}${c(i+r-16)}${function(t){let{x:e,w:a}=t,i=tI(t),r=e+21,s=e+a-21,o=e-15,l=e+a+15,n=32+92*i,h=(s-r)/9,d=(l-o)/9,p=n+20*i,g=37*i-20*i,c=Array.from({length:9},(t,e)=>G(e%2?"aw2":"aw1",[r+e*h,32],[r+(e+1)*h,32],[o+(e+1)*d,n],[o+e*d,n])),m=Array.from({length:9},(t,e)=>{let a=o+e*d;return tD(e%2?"aw2s":"aw1s",`M${a.toFixed(1)} ${n.toFixed(1)}H${(a+d).toFixed(1)}V${p.toFixed(1)}A${(d/2).toFixed(1)} ${g.toFixed(1)} 0 0 1 ${a.toFixed(1)} ${p.toFixed(1)}Z`)});return c.join("")+m.join("")+X("gold",o-1,n-3,l+1,n+4)+X("post",r-8,21,s+8,34)}(t.counter)}</g></svg>`},eye:(t,e)=>"one"===t.mode?e/2:t.counter.x+t.counter.w-35,props:(t,e)=>tU(t).map(({on:t,cx:a,prop:i})=>"crate"===t?function(t,{w:e,y0:a,y1:i},r){let s=t-e/2,o=t+e/2,l=Q(r),n=[s,a],h=[o,a],d=t=>G("cr2",[t,a],l([t,a],.055),l([t,i],.055),[t,i]);return G("cr3",n,h,l(h,.055),l(n,.055))+(s>r[0]?d(s):o<r[0]?d(o):"")}(a,i,e):"barrel"===t?function(t,{w:e,y0:a,y1:i}){let r=O((i-a)/(.8*e),0,1),s=e*(.48-.09*r),o=e*(.49+.01*r),l=Math.min(.073*e,(i-a)*.16),n=i-l,h=n-a,d=.34*h,p=e/164,g=o+5*p*r,c=t=>s+(o-s)*(1-((t-(a+n)/2)/(h/2))**2),m=e=>{let i=l*Math.sqrt(1-e*e),r=(t+s*e).toFixed(1),o=(t+g*e).toFixed(1);return`M${r} ${(a+i).toFixed(1)}C${o} ${(a+d).toFixed(1)} ${o} ${(n-d).toFixed(1)} ${r} ${(n+i).toFixed(1)}`},b=`C${(t+g).toFixed(1)} ${(n-d).toFixed(1)} ${(t+g).toFixed(1)} ${(a+d).toFixed(1)} ${(t+s).toFixed(1)} ${a.toFixed(1)}Z`,x=`M${(t-s).toFixed(1)} ${a.toFixed(1)}C${(t-g).toFixed(1)} ${(a+d).toFixed(1)} ${(t-g).toFixed(1)} ${(n-d).toFixed(1)} ${(t-s).toFixed(1)} ${n.toFixed(1)}A${s.toFixed(1)} ${l.toFixed(1)} 0 0 0 ${(t+s).toFixed(1)} ${n.toFixed(1)}${b}`,u=.115*h,f=1.08*l,w=e=>{let a=c(e)+1.5,i=c(e+u)+1.5,r=e+u,s=i=>tJ(t+i*p,e+u/2+f*Math.sqrt(1-(i*p/a)**2));return tD("hp",`M${(t-a).toFixed(1)} ${e.toFixed(1)}A${a.toFixed(1)} ${f.toFixed(1)} 0 0 0 ${(t+a).toFixed(1)} ${e.toFixed(1)}L${(t+i).toFixed(1)} ${r.toFixed(1)}A${i.toFixed(1)} ${f.toFixed(1)} 0 0 1 ${(t-i).toFixed(1)} ${r.toFixed(1)}Z`)+(u>9?tD("hpl",`M${(t-a+12*p).toFixed(1)} ${(e+.7*f).toFixed(1)}A${a.toFixed(1)} ${f.toFixed(1)} 0 0 0 ${(t-14*p).toFixed(1)} ${(e+1.23*f).toFixed(1)}`):"")+s(30)+s(42)};return tN("shd",t,n+l/3,s+12*p,.83*l)+tD("cr",x)+tD("crs",`${m(.55)}A${s.toFixed(1)} ${l.toFixed(1)} 0 0 0 ${(t+s).toFixed(1)} ${n.toFixed(1)}${b}`)+tD("stv",[-.72,-.3,.14,.55,.84].map(m).join(""))+w(a+.17*h)+w(n-.26*h)+tN("cr1",t,a,s,l)+tN("lid",t,a+.5,s-8*p,.71*l)}(a,i):function(t,{w:e,y0:a,y1:i}){let r=e/2,s=.17*r,o=(e,a,i)=>{let r=.17*a;return tD("pd2",`M${(t-a).toFixed(1)} ${e.toFixed(1)}V${(e+i).toFixed(1)}A${a.toFixed(1)} ${r.toFixed(1)} 0 0 0 ${(t+a).toFixed(1)} ${(e+i).toFixed(1)}V${e.toFixed(1)}Z`)+tD("pdg",`M${(t-a).toFixed(1)} ${(e+i-5).toFixed(1)}A${a.toFixed(1)} ${r.toFixed(1)} 0 0 0 ${(t+a).toFixed(1)} ${(e+i-5).toFixed(1)}`)+tN("pd1",t,e,a,r)},l=i-a-s,n=r/78*16;if(l<2.4*n)return o(a,r,l);let h=.62*r,d=i-s-n,p=.17*h;return o(d,.94*r,n)+tD("pd3",`M${(t-h).toFixed(1)} ${a.toFixed(1)}V${d.toFixed(1)}A${h.toFixed(1)} ${p.toFixed(1)} 0 0 0 ${(t+h).toFixed(1)} ${d.toFixed(1)}V${a.toFixed(1)}Z`)+tD("pdl",[-.5,0,.5].map(e=>`M${(t+e*h).toFixed(1)} ${(a+n+s).toFixed(1)}V${(d+p*Math.sqrt(1-e*e)-5).toFixed(1)}`).join(""))+o(a,r,n)}(a,i)).join(""),fronts:function(t){let e=tU(t).filter(t=>"crate"===t.on);return e.length?`<svg class="mg mg-over" viewBox="${t.x} 0 ${t.w} ${t.h}" aria-hidden="true">${e.map(t=>(function(t,{w:e,y0:a,y1:i}){let r=t-e/2,s=t+e/2,o=e/184,l=i-a,n=(a+i)/2,h=Math.min(7.5,.09*l),d=20*o,p=l>64?[.18,.36,.67,.85]:[.27,.75],g=t=>X("cr1",t,a-5,t+d,i)+p.map(e=>tJ(t+d/2,a+e*l)).join(""),c=(t,e)=>X("cr",r,t,s,e)+X("crs",r+2,e-1.5-h,s-2,e-1.5),m=[[38,.155,52],[104,.24,34],[34,.71,30],[84,.67,60]].map(([t,e,i])=>`M${(r+t*o).toFixed(1)} ${(a+e*l).toFixed(1)}h${(i*o).toFixed(1)}`).join("");return X("cr3",r,n-4,s,n+4)+c(a,n-2)+c(n+2,i)+tD("grain",m)+g(r-2)+g(s+2-d)})(t.cx,t.prop)).join("")}</svg>`:""},flag:function({mode:t,cabinets:e}){let a=e.find(t=>!t.rows.length&&t.glass.length>0),i=(a?.top??0)-42;return"one"===t||!a||i<40?null:{x:a.x+a.w/2,y:18,h:i}},ground:t=>tX[t]??.051,depts:y.t.stands.map(({key:t,name:e})=>({key:t,name:e})),deptFor:()=>"food",plan:(t,e,a,i)=>(function(t,e,a,i){let r,s=(r=t.flatMap(t=>t.items),tf.map(({key:t,name:e})=>({key:t,name:e,items:r.filter(e=>("potion"===e.slot?"potion":tu[e.id]??"hearty")===t)}))).filter(t=>t.items.length>0).map(t=>({...t,on:tf.find(e=>e.key===t.key).on}));if(a>=1200){let t,e,r,o,l,n,h,d,p,g,c,m,b,x,u,f,w,v,y,k,$;return t=O((1600-a)/300,0,1),e=e=>Math.round(ty(e,t)),r=Math.max(1,Math.min(a/1600,i/940)),o=Math.min(480,Math.round(e(tL)*r)),l=W(i),d=(h=[{groups:(n=(...t)=>s.filter(e=>t.includes(e.key)))("bakery","fruit"),size:e(tT),gap:0},{groups:n("hearty","drink"),size:e(tT),gap:4},{groups:n("potion"),size:e(tK),gap:e(tE)}].filter(t=>t.groups.length>0).map((t,e)=>({...t,gap:e?t.gap:0}))).reduce((t,e)=>t+e.size,0),p=h.reduce((t,e)=>t+e.gap,0),c=Math.min(g=a-e(tP)-o-e(tV)-p-e(tZ),Math.floor(1.15*d*Math.max(1,i/940))),b=(m=e(tP)+Math.floor((g-c)/2))+o+e(tV),x=c,u=d,v=Math.min(...(w=(f=h.map(t=>{let e=Math.round(x*t.size/u),a=b+t.gap;return x-=e,u-=t.size,b=a+e,{...t,x:a,w:e,bay:{inner:e-22,top:24,bottom:l,h:i,least:.36,lower:!0}}})).filter(t=>"potion"!==t.groups[0].key)).map(t=>tR(t.groups,t.bay).top),l),y=w.map(t=>({...t,filled:tR(t.groups,{...t.bay,top:v,lower:!1})})),k=y.find(t=>!t.filled.scroll)?.filled.rows.findLast(t=>"shelf"===t.furniture),$=f.filter(t=>"potion"===t.groups[0].key).map(t=>{let e=Math.max(96,Math.round(186*i/940))+(w.length?v-24:0);return{...t,filled:tR(t.groups,{...t.bay,top:e,ledge:k&&k.y1-k.rail})}}),{mode:"all",cabinets:tY([...y,...$].map(({x:t,w:e,filled:a},i)=>({...a,x:t,w:e,side:11,near:i?null:"left",alone:!1}))),floor:l,counter:{x:m,w:o,y:l-Y(i)+2}}}let o=s.filter(t=>"potion"===t.key==("potion"===e));return{mode:"one",cabinets:tY(o.length?[{...tR(o,{inner:a-28,top:24,bottom:i,h:i,least:.58,lower:!1}),x:0,w:a,side:14,near:null,alone:!0}]:[]),floor:i,counter:{x:0,w:0,y:0}}})(t,"potion"===e?"potion":"food",a,i),keeper:function({y:t,w:e},a,i){let r=te(t,e);return{height:r,shift:Math.round(O(e/2+6-(.38+.09*Math.sin(tG[i].tilt*Math.PI/180))*r,0,36))}},holds:t=>tG[t],reach:()=>1,lift:()=>.075,css:`${ti(`--mg-front: #84352d; --mg-hi: #a84f41; --mg-lo: #51221e; --mg-in: #241513; --mg-in2: #3b201c; --mg-gold: #d0a24a;
      --mg-wall: #2b2726; --mg-wall2: #1a1716; --mg-niche: #1a1716; --mg-floor: #3b3735; --mg-marble: #d8ccb4; --mg-marble-lo: #a2957c; --mg-marble-hi: #f0e7d3;
      --mk-red: #a8352f; --mk-white: #eadfc8; --mk-wood: #c9ae7d; --mk-wood-hi: #dcc598; --mk-wood-lo: #a68a5c; --mk-wood-in: #57452d; --mk-seam: #6d5735; --mk-nail: #4a3a24; --mk-iron: #6a6f78; --mk-iron-hi: #a9afb8;`)}
    svg.mg ellipse { stroke: var(--ln); stroke-width: 2.5; } svg.mg path { stroke-linecap: round; }
    svg.mg .niche { fill: var(--mg-wall2); } svg.mg .dusk { fill: #000; opacity: .28; stroke: none; } svg.mg .itop:not(.lit) { fill: color-mix(in srgb, var(--mg-in) 60%, #000); }
    svg.mg .aw1 { fill: var(--mk-red); } svg.mg .aw2 { fill: var(--mk-white); } svg.mg .aw1s { fill: color-mix(in srgb, var(--mk-red) 78%, #000); } svg.mg .aw2s { fill: color-mix(in srgb, var(--mk-white) 82%, #3a2a1a); }
    svg.mg .post { fill: var(--mg-marble); } svg.mg .postl { fill: none; stroke: var(--mg-marble-hi); stroke-width: 3; }
    svg.mg .cr { fill: var(--mk-wood); } svg.mg .cr1 { fill: var(--mk-wood-hi); } svg.mg .cr2 { fill: var(--mk-wood-lo); } svg.mg .cr3 { fill: var(--mk-wood-in); } svg.mg .crs { fill: var(--mk-wood-lo); stroke: none; }
    svg.mg .grain { fill: none; stroke: var(--mk-wood-lo); } svg.mg .nail { fill: none; stroke: var(--mk-nail); stroke-width: 5; } svg.mg .stv { fill: none; stroke: var(--mk-seam); stroke-width: 2; } svg.mg .lid { fill: var(--mk-wood); stroke-width: 2; }
    svg.mg .hp { fill: var(--mk-iron); } svg.mg .hpl { fill: none; stroke: var(--mk-iron-hi); stroke-width: 3; } svg.mg .shd { fill: #000; opacity: .3; stroke: none; }
    svg.mg .pd1 { fill: var(--mg-marble); } svg.mg .pd2, svg.mg .pd3 { fill: var(--mg-marble-lo); } svg.mg .pdg { fill: none; stroke: var(--mg-gold); stroke-width: 3.5; } svg.mg .pdl { fill: none; stroke: var(--mg-marble); stroke-width: 3; }
  `},t0={legion:"M31 168 C27 124 32 80 60 76 C88 80 93 124 89 168 Z",cats:"M31 168 C27 128 29 112 36.8 87 L39.1 63 L53 79 Q60 75.5 67 79 L80.9 63 L83.2 87 C91 112 93 128 89 168 Z",monkeys:"M31 168 C27 124 32 80 60 76 C88 80 93 124 89 168 Z",veggies:"M36 167 C25 158 27 132 30 118 C32 98 40 82 58 82 C86 81 93 96 90 116 C94 132 95 156 84 167 Q60 168 36 167 Z","42brothers":"M31 168 C27 124 32 80 60 76 C88 80 93 124 89 168 Z",cherts:"M31 166 C27 126 35 98 54 84 Q60 66 66 84 C85 98 93 126 89 166 Z",ugabugi:"M39 72H81V75H84V114H81V117H78V150H72V165H75V168H63V150H57V168H45V165H48V150H42V117H39V114H36V75H39Z"},t1={forge:th,magic:tm,market:tQ};var t2=a("L"),t4=a("PM");let t6=i.A`
  .room[data-hall] { background: var(--gw-sr-wall); }
  [data-hall] .bar { padding: 8px 22px; gap: 10px; background: var(--gw-sr-panel); border-bottom: 1px solid var(--gw-sr-trim); box-shadow: 0 2px 0 var(--ln); }
  [data-hall] .sign { grid-auto-flow: column; align-items: center; gap: 12px; padding: 0; border: 0; background: none; box-shadow: none; font-size: 34px; letter-spacing: .12em; color: var(--gw-title); }
  [data-hall] .sign lg-icon { --lg-icon-size: 44px; }
  [data-hall] .sign small { text-transform: none; letter-spacing: 0; }
  [data-hall] .wallet { border: 0; border-radius: var(--gw-rt); background: var(--gw-set-well, var(--gw-soft)); color: var(--gw-ink); box-shadow: none; }
  [data-hall] .wallet lg-coins { font: 700 18px/1 var(--gw-tx); }
  [data-hall] .key, [data-hall] .btn { min-height: var(--gw-bh, 44px); border: 0; border-radius: var(--gw-rb); clip-path: var(--gw-cut, none); background: var(--gw-ghost); color: var(--gw-on-ghost, var(--gw-ink)); box-shadow: var(--gw-key-edge, none);
    font: var(--gw-btw, 700) calc(15px + var(--gw-bt-up, 0px))/1 var(--gw-bt); letter-spacing: var(--gw-bt-ls, normal); text-transform: var(--gw-bt-case, none); }
  [data-hall] .key[aria-pressed="true"] { background: var(--gw-acc); color: var(--gw-on-acc); }
  [data-hall] .btn { min-height: calc(var(--gw-bh, 44px) + 4px); padding: 4px 16px; background: var(--gw-acc); color: var(--gw-on-acc); }
  [data-hall] .btn.ghost { background: var(--gw-ghost); color: var(--gw-on-ghost, var(--gw-ink)); }
  [data-hall] .btn.warn { background: var(--gw-bad); color: var(--gw-on-bad); }

  .hall { grid-column: 1; grid-row: 1; display: grid; grid-template: auto minmax(0, 1fr) / minmax(0, 1fr); gap: 16px; min-width: 0; min-height: 0; }
  .signs { display: flex; flex-wrap: wrap; gap: 6px; }
  .signs button { min-height: var(--gw-bh, 44px); padding: 0 22px; cursor: pointer; border: 0; border-radius: var(--gw-rt); clip-path: var(--gw-cut, none); background: var(--gw-ghost); color: var(--gw-on-ghost, var(--gw-ink)); box-shadow: var(--gw-key-edge, none);
    font: var(--gw-btw, 700) 18px/1 var(--gw-bt); letter-spacing: var(--gw-bt-ls, normal); text-transform: var(--gw-bt-case, none); white-space: nowrap; }
  .signs small { margin-left: 8px; font: 700 14px/1 var(--gw-tx); letter-spacing: 0; text-transform: none; opacity: .75; }
  .signs button[aria-pressed="true"] { background: var(--gw-acc); color: var(--gw-on-acc); }

  [data-hall] .ware .ic { z-index: 1; place-items: center; }
  /* under the cursor (or chosen) - a soft light of the rarity color behind the ware, the ware rises a little */
  [data-hall] .ware :is(.ic, .hit)::before { content: ""; position: absolute; inset: auto; left: 50%; top: 50%; bottom: auto; width: calc(var(--art) * 1.5); height: calc(var(--art) * 1.5); transform: translate(-50%, -50%); border-radius: 50%; pointer-events: none;
    background: radial-gradient(closest-side, color-mix(in srgb, var(--rc) 75%, transparent) 0 30%, transparent); opacity: 0; transition: opacity .15s ease; }
  [data-hall] .doll .hit::before { width: 150%; height: 150%; aspect-ratio: auto; }
  [data-hall] .ware:is(:focus-visible, [aria-expanded="true"]) :is(.ic, .hit)::before { opacity: .75; }
  .doll:has(.h[aria-expanded="true"]) .wh, .doll:has(.a[aria-expanded="true"]) .wa { transform: translateY(-3px); }
  @media (hover: hover) {
    [data-hall] .ware:hover :is(.ic, .hit)::before { opacity: .75; }
    .doll:has(.h:hover) .wh, .doll:has(.a:hover) .wa { transform: translateY(-3px); }
  }
  [data-hall] .ware lg-item-art { transform: scale(${i.i(1.12)}); transform-origin: 50% 50%; }
  .wtag { position: relative; z-index: 1; display: grid; justify-items: center; align-content: start; gap: 4px; box-sizing: border-box; width: 100%; padding: 4px 2px 0; }
  .wtag b { display: grid; align-items: end; min-height: 2.3em; font: 600 17px/1.15 var(--gw-tx); color: var(--gw-ink); text-align: center; text-wrap: balance; overflow-wrap: break-word; }
  .wtag lg-coins { font: 700 17px/1 var(--gw-tx); color: var(--gw-title); --lg-coin-size: 18px; --lg-coin-gap: 4px; --lg-coin-igap: 2px; --lg-coin-wrap: nowrap; }
  [data-hall] :is(.ware, .doll button)[data-r="uncommon"] b { color: var(--gw-r-uncommon); }
  [data-hall] .poor lg-coins { opacity: .6; }
  [data-hall] .ware[aria-expanded="true"] b, .doll button[aria-expanded="true"] b { text-decoration: underline; text-underline-offset: 3px; }

  .fig { aspect-ratio: 180 / 200; transform: translateX(-50%); pointer-events: none; z-index: 1; }
  .fig svg, .fig img { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; transition: transform .12s ease; }
  /* a button spans the mannequin for the focus ring and the card, but only its half of the figure and its label take the press */
  [data-hall] .doll button { display: block; position: absolute; inset: 0; padding: 0; border: 0; background: none; pointer-events: none; -webkit-touch-callout: none; }
  .doll .hit, .doll button .wtag { position: absolute; pointer-events: auto; cursor: pointer; }
  .doll button .wtag { left: 0; right: 0; grid-template-columns: minmax(0, 1fr) auto; justify-items: start; align-items: center; align-content: center; }
  .doll .wtag b { min-height: 0; text-align: left; text-wrap: wrap; }
  [data-hall] .ware .inb { position: absolute; z-index: 3; min-width: 22px; padding: 2px 5px; border-radius: var(--gw-rt); background: var(--gw-acc); color: var(--gw-on-acc); font: 800 14px/1.2 var(--gw-tx); box-shadow: none; }

  /* the counter and the keeper: a hero of the style */
  [data-hall] .side { z-index: 1; }
  .banner { position: absolute; display: grid; place-items: center; aspect-ratio: 164 / 212; }
  .banner svg.flag { grid-area: 1 / 1; width: 100%; height: 100%; min-height: 0; }
  .banner lg-icon { grid-area: 1 / 1; width: 46%; aspect-ratio: 1; margin-bottom: 8%; --lg-icon-w: 100%; --lg-icon-h: 100%; }
  /* he stands behind the counter: its board covers his feet */
  [data-hall] .keeper { aspect-ratio: 180 / 200; }
  [data-hall] .bubble { border: 0; border-radius: var(--gw-rt); box-shadow: 0 3px 8px rgba(0, 0, 0, .45); }
  [data-hall] .bubble::after { top: auto; bottom: 14px; }
  [data-hall] .bubble small { text-transform: none; letter-spacing: 0; opacity: .8; }
  [data-hall] .counter { border-radius: 0; box-shadow: none; } [data-hall] .counter::before { border-radius: 0; }
  /* PC: the board keeps one height (empty, full, sale, «Починка») - the counter and the smith never move, a long list scrolls inside */
  [data-hall] .board { display: flex; flex-direction: column; min-height: 0; box-sizing: border-box; border: 1px solid var(--gw-sr-trim); border-radius: var(--gw-rt); }
  [data-hall] .board .empty { flex: 1; min-height: 0; padding: 0 12px; border: 0; font-size: 16px; }
  [data-hall] .rows { flex: 1 1 0; align-content: start; min-height: 0; max-height: none; gap: 2px; }
  [data-hall] .board .go { display: grid; gap: 8px; margin-top: auto; }
  [data-hall] .line { border: 0; border-bottom: 1px solid var(--gw-sep); background: none; }
  [data-hall] .fix, [data-hall] .bagp, [data-hall] .ask, [data-hall] .jrn { border: 1px solid var(--gw-sr-trim); border-radius: var(--gw-r); box-shadow: 0 0 0 2px var(--ln), 0 12px 30px rgba(0, 0, 0, .5); }
  [data-hall] .fix { z-index: 1; padding-top: 14px; }
  [data-hall] .plate { justify-self: start; margin: 0 0 12px; padding: 0; border: 0; background: none; box-shadow: none; color: var(--gw-title); font-size: 24px; }
  [data-hall] .plate small { font-size: 14px; }
  [data-hall] .frow { border: 0; background: var(--gw-soft); box-shadow: none; border-radius: var(--gw-rc); }
  [data-hall] .frow .dur.low b { color: var(--gw-badtx, var(--gw-bad)); }
  [data-hall] .fixf { border-top: 1px solid var(--gw-sr-trim); }

  @media (max-height: 860px) and (min-width: 761px) {
    [data-hall] .board { padding: 8px 12px 10px; gap: 6px; }
  }
  @media (max-width: 760px) {
    [data-hall] .bar { padding: 6px 8px; }
    [data-hall] .sign { gap: 6px; font-size: 20px; letter-spacing: .06em; } [data-hall] .sign lg-icon { --lg-icon-size: 28px; } [data-hall] .sign small { display: none; } [data-hall] .sign:has(small) { font-size: 15px; letter-spacing: 0; }
    [data-hall] .wallet { margin-left: auto; margin-right: 0; }
    [data-hall] .main { display: grid; grid-template: 128px minmax(0, 1fr) auto / minmax(0, 1fr); gap: 8px; padding: 6px 0 8px; }
    [data-hall] .side, [data-hall] .counter { display: contents; }
    .banner, [data-hall] .counter::before { display: none; }
    [data-hall] .stagebox { grid-area: 1 / 1; height: auto; overflow: clip; }
    [data-hall] .bubble { right: calc(100% - 26px); } [data-hall] .bubble small { display: none; }
    [data-hall] .bubble::after { bottom: 6px; }
    [data-hall] .tools { grid-area: 1 / 1; align-self: end; margin: 0 136px 14px 10px; z-index: 5; }
    [data-hall] .tools .key { min-height: 40px; }
    .hall { grid-area: 2 / 1; gap: 8px; }
    [data-hall] .fix { grid-area: 2 / 1; }
    .signs small { display: none; }
    /* names are never cut: the tabs that do not fit are scrolled to */
    .signs { flex-wrap: nowrap; gap: 4px; padding: 0 10px; overflow: auto hidden; overscroll-behavior: contain; scrollbar-width: none; }
    .signs button { flex: 1 0 auto; padding: 0 4px; outline-offset: -3px; font: var(--gw-set-font-w, 700) clamp(12px, 3.5vw, 15px)/1 var(--gw-set-font, var(--gw-tx)); letter-spacing: 0; }
    [data-hall] .board { grid-area: 3 / 1; height: auto; margin: 0 10px; } [data-hall] .board .go { margin-top: 0; } [data-hall] .rows { flex: none; max-height: 130px; } [data-hall] .board .empty { font-size: 14px; } [data-hall] .board.mini { padding: 0; border: 0; background: none; }
  }
`,t8=i.A`
  .mg-box { position: relative; min-width: 0; min-height: 0; overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: none; }
  svg.mg, svg.mg-shine { position: absolute; left: 0; top: 0; width: 100%; height: 100%; pointer-events: none; }
  .cab-in { position: relative; user-select: none; -webkit-user-select: none; }
  [data-hall] .cab { position: absolute; display: block; max-height: none; padding: 0; border: 0; border-radius: 0; background: none; }
  .cab[data-scroll] { overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: var(--mg-gold) transparent; }
  .cab-in > * { position: absolute; }

  /* gold plates with the group names: on the cornice and on the strips between the shelves */
  .mg-sign { z-index: 2; display: grid; place-items: center; margin: 0; pointer-events: none; }
  .mg-sign span { display: grid; align-items: center; box-sizing: border-box; height: 100%; padding: 2px 26px 0; border: 2.5px solid var(--ln); background: var(--mg-gold); color: var(--mg-on-gold);
    font: var(--gw-btw, 700) 19px/1 var(--gw-bt); letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
  .mg-sign.low span { padding: 2px 22px 0; font-size: 17px; }

  /* a ware stands on its board, the name and the price are on the front of the board */
  [data-hall] .ware.shelfed { position: absolute; display: grid; grid-template-rows: var(--art) var(--rail); align-content: end; justify-items: center; }
  .ware.shelfed .ic { margin-bottom: -4px; transform-origin: 50% 100%; }
  /* a style's name of three lines goes up over the gold edge of the board, never onto the price */
  .ware.shelfed .wtag { align-self: end; min-height: var(--rail); padding: 3px 1px 0; gap: 1px; align-content: center; }
  /* only a name of three lines gets the board's color under it: lower ones have no background at all (its height is 0), so the light under the cursor stays whole */
  .ware.shelfed .wtag b { display: block; min-height: 0; font-size: var(--text); line-height: 1;
    background: linear-gradient(var(--mg-lo), var(--mg-lo)) top / 100% max(0px, calc((100% - 2.5em) * 99)) no-repeat; }
  .ware.shelfed .wtag lg-coins { font-size: var(--text); --lg-coin-size: var(--text); }
  [data-hall] .ware.shelfed .inb { top: auto; right: 6px; bottom: calc(var(--rail) + var(--art) - 22px); }

  /* a mannequin stands on the floor of the opening near the glass: --unit - px per unit of the hero canvas, 16 units and 4 px under it - the stand */
  .cab-in .doll { width: auto; --feet: calc(var(--base) + 4px + 16 * var(--unit)); }
  .cab-in .fig { position: absolute; left: 50%; bottom: var(--feet); width: calc(180 * var(--unit)); margin: 0; }
  .cab-in .fig svg { overflow: visible; }
  .cab-in .doll .hit { left: calc(50% - 50 * var(--unit)); right: calc(50% - 50 * var(--unit)); }
  .cab-in .doll .h .hit { top: auto; bottom: calc(var(--feet) + 58 * var(--unit)); height: calc(86 * var(--unit)); }
  .cab-in .doll .a .hit { top: auto; bottom: var(--base); height: calc(4px + 74 * var(--unit)); }
  /* two labels share the plinth under its edge */
  .cab-in .doll button .wtag { --lb: calc((var(--base) - 10px) / 2); grid-template-columns: minmax(0, 1fr) auto; gap: 6px; height: var(--lb); bottom: 2px; padding: 0 8px 0 10px; }
  .cab-in .doll .h .wtag { bottom: calc(2px + var(--lb)); }
  .cab-in .doll[data-tight] button .wtag { --lb: calc((var(--base) - 12px) / 2); grid-template-columns: minmax(0, 1fr); justify-items: center; gap: 2px; padding: 0 5px; }
  .cab-in .doll[data-tight] .h .wtag { bottom: calc(3px + var(--lb)); } .cab-in .doll[data-tight] .wtag b { text-align: center; text-wrap: balance; }
  .cab-in .doll .wtag :is(b, lg-coins) { font-size: var(--text); line-height: 1; --lg-coin-size: var(--text); }
  .cab-in .doll .h .inb { top: auto; right: calc(50% - 44 * var(--unit)); bottom: calc(var(--feet) + 100 * var(--unit)); }
  .cab-in .doll .a .inb { top: auto; right: calc(50% - 44 * var(--unit)); bottom: calc(var(--feet) + 40 * var(--unit)); }
  .pane { z-index: 1; overflow: hidden; pointer-events: none; }

  [data-hall] .bubble small { font-size: 14px; }
  [data-desk] .main { display: block; padding: 0; }
  [data-desk] .signs button { padding: 0 9px; font-size: 16px; }
  /* two cabinets or more: they stand in the whole room */
  [data-wide] :is(.hall, .mg-box) { position: absolute; inset: 0; display: block; overflow: visible; }
  /* one cabinet with the tabs over it takes what the counter leaves; its scrollbar has its own place, so the cabinet keeps its width */
  [data-desk]:not([data-wide]) .hall { position: absolute; left: var(--mg-free-x); top: 10px; width: var(--mg-free-w); height: calc(var(--mg-bottom) - 10px); gap: 4px; }
  [data-desk]:not([data-wide]) .mg-box { scrollbar-width: thin; scrollbar-gutter: stable; scrollbar-color: var(--mg-gold) transparent; }
  /* the row never leaves the place of the cabinet: the tabs that do not fit are scrolled to; the padding is for the edges of the buttons */
  [data-desk]:not([data-wide]) .signs { flex-wrap: nowrap; gap: 5px; min-width: 0; margin: -4px; padding: 4px; overflow: auto hidden; overscroll-behavior: contain; scrollbar-width: none; }
  [data-desk]:not([data-wide]) .signs small { display: none; }
  [data-desk]:not([data-wide]) .signs button { flex: none; outline-offset: -3px; padding: 0 clamp(4px, 5vw - 34px, 16px); font-size: clamp(14px, 1.8vw, 18px); }

  /* the keeper behind the counter */
  [data-hall][data-desk] .side { position: absolute; z-index: 5; left: var(--mg-x); top: 0; width: var(--mg-w); height: var(--mg-bottom); grid-template-rows: var(--mg-y) minmax(0, 1fr); }
  /* between the tabs (or the banner) and the slab fit the hat of the tallest figure and the mouth of the lowest one */
  [data-hall][data-desk] .keeper { left: calc(50% + var(--mg-shift)); right: auto; bottom: calc(56px - (.15 - var(--mg-lift)) * var(--mg-keeper)); height: var(--mg-keeper); transform: translateX(-50%); }
  [data-hall][data-desk] .counter { z-index: 3; box-sizing: border-box; grid-template-rows: auto minmax(0, 1fr); padding: 22px 16px 14px; border: 2.5px solid var(--ln); --gw-ghost: var(--mg-hi); --gw-on-ghost: var(--gw-ink);
    background: linear-gradient(var(--mg-gold) 0 5px, var(--ln) 5px 7px, var(--mg-front) 7px); }
  /* the slab: its top seen from above and its edge */
  [data-hall][data-desk] .counter::before { top: -56px; left: -16px; right: -16px; height: 42px; border: 0; background: linear-gradient(var(--mg-marble-hi), var(--mg-marble)); clip-path: polygon(5.5% 0, 94.5% 0, 100% 100%, 0 100%); }
  [data-desk] .counter::after { content: ""; position: absolute; left: -18px; right: -18px; top: -16px; height: 17px; box-sizing: border-box; border: 2.5px solid var(--ln); background: var(--mg-marble-lo); }
  [data-hall][data-desk] .board { height: auto; background: var(--mg-in); }
  [data-desk] .board .empty { text-wrap: balance; }
  [data-hall][data-desk] .bagp { width: calc(var(--mg-x) - 26px); }
  @media (max-height: 860px) {
    [data-hall][data-desk]:not([data-wide]) .counter { padding: 18px 14px 12px; } [data-desk]:not([data-wide]) .tools { margin-bottom: 8px; }
    [data-desk]:not([data-wide]) .board .go { gap: 4px; } [data-desk]:not([data-wide]) .board .btn { min-height: 36px; } [data-desk]:not([data-wide]) .line { min-height: 44px; } [data-desk]:not([data-wide]) .line .ic { width: 40px; height: 40px; }
  }
  /* a laptop with the browser's bars: a whole line of the basket fits over the total and a refusal */
  @media (max-height: 700px) {
    [data-hall][data-desk] .counter { padding: 16px 14px 10px; } [data-desk] .tools { margin-bottom: 8px; }
    [data-desk] .board .go { gap: 4px; } [data-desk] .board .btn { min-height: 36px; } [data-desk] .line { min-height: 44px; } [data-desk] .line .ic { width: 40px; height: 40px; }
  }
  /* a narrow PC window: the long name of a style leaves room for the wallet and «Выйти» */
  @media (min-width: 761px) and (max-width: 1100px) {
    [data-hall] .sign { font-size: clamp(20px, 2.8vw, 34px); letter-spacing: .06em; } [data-hall] :is(.sign small, .wallet .lb) { display: none; }
    [data-hall] .bar .key { white-space: nowrap; }
  }
  @media (min-width: 761px) and (max-width: 900px) {
    [data-hall] .bar { padding: 8px 14px; } [data-hall] .bar .key { padding: 6px 10px; } [data-hall] .sign:has(small) lg-icon { display: none; }
  }
  @media (max-width: 760px) {
    /* the strip of the room: a beam, the arch behind the keeper and the edge of the counter that covers his feet */
    [data-hall] .main { padding-top: 0; }
    [data-hall] .stagebox { margin: 0; border: 0; background: linear-gradient(var(--mg-wall2) 0 8px, var(--ln) 8px 10px, transparent 10px); }
    [data-hall] .stagebox::before { content: ""; position: absolute; right: 10px; top: 16px; bottom: 0; width: 124px; box-sizing: border-box; border: 2.5px solid var(--ln); border-radius: 62px 62px 0 0; background: var(--mg-niche); }
    [data-hall] .stagebox::after { content: ""; position: absolute; z-index: 2; left: 0; right: 0; bottom: 0; height: 17px; box-sizing: border-box; border: solid var(--ln); border-width: 2px 0;
      background: linear-gradient(var(--mg-marble-hi) 0 7px, var(--ln) 7px 9px, var(--mg-marble-lo) 9px); }
    /* a style's own name of the shop may be one long word («Мурчародейня»): it goes without the emblem */
    [data-hall] .sign:has(small) { font-size: 14px; } [data-hall] .sign:has(small) lg-icon { display: none; }
    [data-hall] .tools { margin-bottom: 23px; }
    /* between the beam and the counter fit the hat of the tallest figure and the mouth of the lowest one */
    [data-hall] .keeper { right: calc(1px + var(--mg-over, 0px)); bottom: calc(-9px + var(--mg-lift) * 158px); height: 158px; }
    [data-hall] .bubble { top: calc(33px + var(--mg-lift) * 158px); width: calc(100vw - 128px); padding: 5px 10px; font-size: 14px; line-height: 1.2; }
    [data-hall] .signs button { font-size: clamp(13px, 3.9vw, 16px); }
  }
  /* a phone on its side: no strip with the keeper, «Журнал» goes to the bag button - the height is for the cabinet */
  @media (max-width: 760px) and (max-height: 480px) {
    [data-hall] .main { grid-template-rows: 0 minmax(0, 1fr) auto; row-gap: 6px; padding-top: 0; }
    [data-hall] .stagebox::before, [data-hall] .stagebox::after, [data-hall] :is(.bubble, .who) { display: none; }
    [data-hall] .rows { max-height: 88px; }
    [data-hall] .tools { position: absolute; right: 10px; top: 100%; width: 112px; margin: 0; }
    [data-hall] .tools .key { width: 100%; min-height: 46px; padding: 0 4px; }
    [data-hall] .bagbtn { margin-right: 130px; }
    /* two buttons do not fit there, they stand in the line of the tabs; in «Починка» - in place of its heading */
    [data-hall] .tools:has(.key + .key) { top: 6px; width: 212px; } [data-hall] .tools:has(.key + .key) .key { min-height: var(--gw-bh, 44px); }
    [data-hall]:has(.tools .key + .key) .signs { margin-right: 230px; padding-right: 0; } [data-hall]:has(.tools .key + .key) .signs button { font-size: 14px; }
    [data-hall]:has(.tools .key + .key) .bagbtn { margin-right: 10px; }
    [data-hall] .fix { margin-top: 52px; } [data-hall] .fix .plate { display: none; }
  }
  /* wide enough for the basket and both buttons in one line */
  @media (min-width: 640px) and (max-width: 760px) and (max-height: 480px) {
    [data-hall] .board { margin-right: 344px; } [data-hall] .tools { top: auto; right: 224px; bottom: 8px; }
    [data-hall] .bagbtn { position: absolute; right: 10px; bottom: 8px; box-sizing: border-box; width: 206px; min-height: 46px; margin: 0; }
    [data-hall]:has(.tools .key + .key) .board { margin-right: 224px; } [data-hall]:has(.tools .key + .key) .bagbtn { margin-right: 0; } [data-hall] .tools:has(.key + .key) { right: 10px; bottom: auto; }
  }
  /* no height for the bubble over the counter */
  @media (max-height: 540px) { [data-desk] .bubble { display: none; } }
  /* a large phone on its side: no height for the keeper and what is behind him */
  @media (max-height: 480px) { [data-hall][data-desk] :is(.who, .banner, .oven, .niche, .col, .cap, .flute) { display: none; } }
  @media (max-width: 374px) { [data-hall] .bubble, [data-hall] .sign:has(small) { font-size: 13px; } }
`,t5=i.A`
  /* the drawing of a cabinet fills its box, the line around it comes out */
  [data-hall="forge"] .cab-in > svg.mg { overflow: visible; }
  /* one plate on every cabinet of a class; with tabs they hang there and say the same */
  [data-hall="forge"] .mg-sign span { padding: 2px 14px 0; font-size: 18px; letter-spacing: .05em; }
  [data-hall="forge"][data-wide] .signs { position: absolute; z-index: 3; left: var(--mg-left); width: calc(var(--mg-x) - var(--mg-left) - 30px); top: 4px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); justify-items: center; gap: 0; }
  [data-hall="forge"][data-wide]:has(.signs) .mg-sign { display: none; }
  /* a long word of a name goes over the edge of its narrow place, it is never broken: the name beside it is shorter */
  [data-hall="forge"][data-wide] .ware.shelfed .wtag b { overflow-wrap: normal; letter-spacing: -.02em; }

  [data-hall="forge"][data-wide] .cab-in .doll:not([data-tight]) button .wtag { padding: 0 6px; }
  /* the plinths are lower here than in the magic shop */
  [data-hall="forge"][data-wide] .cab-in .doll[data-tight] button .wtag { --lb: calc((var(--base) - var(--edge) - 1px) / 2); gap: 0; bottom: 1px; }
  [data-hall="forge"][data-wide] .cab-in .doll[data-tight] .h .wtag { bottom: calc(1px + var(--lb)); }

  /* the banner hangs between the pipe and the edge */
  [data-hall="forge"][data-desk] .banner { right: 0; top: 24px; height: min(160px, 28%); }
  [data-hall="forge"][data-desk] .bubble { left: -8px; right: auto; top: calc(14% + var(--mg-lift) * var(--mg-keeper)); width: 150px; }
  /* a low room: he is smaller, the bubble ends where his body begins */
  @media (max-height: 860px) { [data-hall="forge"][data-desk] .bubble { left: auto; right: 70%; } }
  /* the bag stands at the counter and leaves the first wares open: they are dragged into it */
  [data-hall="forge"][data-desk] .bagp { --bw: min(700px, var(--mg-x) - 26px); left: calc(var(--mg-x) - 4px - var(--bw)); width: var(--bw); }
  /* he nods only away from the edge of the room: his hammer is never cut (HAMMER counts the sway) */
  [data-hall="forge"] .keeper .who.b { animation-name: nod-c, sway; }
  @keyframes nod-c { 0% { transform: rotate(0deg); } 40% { transform: rotate(-3deg) translateY(2px); } 100% { transform: rotate(0deg); } }
  @media (prefers-reduced-motion: reduce) { [data-hall="forge"] .keeper .who.b { animation: none; } }
  /* «Починка» stands over the cabinets, as high as its list */
  [data-hall="forge"][data-desk] .fix { position: absolute; left: var(--mg-left); top: 14px; width: calc(var(--mg-x) - var(--mg-left) - 32px); max-height: calc(var(--mg-bottom) - 14px); }
  /* the cabinets behind it are dimmed onto the color of the wall, or the line of the floor would be seen through them; the tabs and the upper plates would stick out over the panel */
  [data-hall="forge"] .hall[inert] .cab { background: linear-gradient(var(--mg-wall), var(--mg-wall)) 0 100% / 100% calc(100% - 20px) no-repeat; }
  [data-hall="forge"] .hall[inert] .cab-in { opacity: .45; }
  [data-hall="forge"] .hall[inert] :is(.signs, .mg-sign:not(.low)) { visibility: hidden; }
  /* a phone on its side: nothing is seen behind it, it takes the whole place */
  @media (max-height: 480px) { [data-hall="forge"][data-desk] .fix { height: calc(var(--mg-bottom) - 14px); } }
  @media (min-height: 481px) { [data-hall="forge"][data-desk] .fix .empty { min-height: 90px; margin-bottom: 12px; } }
`,t3=i.A`
  /* the tabs hang between the cabinets over the keeper */
  [data-hall="magic"][data-wide] .signs { position: absolute; z-index: 6; left: calc(var(--mg-x) - 24px); width: calc(var(--mg-w) + 48px); top: 6px; justify-content: center; gap: 5px; }
  [data-hall="magic"][data-desk] .banner { left: 50%; right: auto; top: 20px; height: min(150px, 27%); transform: translateX(-50%); }
  [data-hall="magic"][data-wide]:has(.signs) .banner { top: 48px; height: 20%; }
  [data-hall="magic"][data-desk] .bubble { top: 30%; right: calc(50% + 72px); width: 150px; }
  /* a low room: his hat takes the place of the banner */
  @media (max-height: 860px) { [data-hall="magic"][data-desk] .banner { display: none; } }
`,t7=i.A`
  /* the drawing of a cabinet fills its box, the line around it comes out */
  [data-hall="market"] .cab-in > svg.mg { overflow: visible; }
  /* the fronts of the crates are over the fruit */
  [data-hall="market"] .cab-in > svg.mg-over { z-index: 2; }
  [data-hall="market"] .mg-sign span { padding: 2px 20px 0; font-size: 19px; }
  [data-hall="market"] .mg-sign:not(.low) { transform: translateY(5px); }

  /* a ware stands --lift px over the board: on its crate, barrel or stand; less than 0 - its picture is empty below */
  [data-hall="market"] .ware.shelfed .ic { top: calc(-1 * var(--lift)); margin-bottom: 0; }
  [data-hall="market"] .ware.shelfed .heap { width: var(--art); }
  [data-hall="market"] .heap lg-item-art { position: absolute; }
  /* a high board has more air between the name and the price */
  [data-hall="market"] .ware.shelfed .wtag { gap: clamp(1px, calc((var(--rail) - 47px) / 3), 3px); }
  /* the badge is at the top right corner of what is seen of the picture, --drop of it is empty */
  [data-hall="market"] .ware.shelfed .inb { right: max(4px, calc(50% - .56 * var(--art) - 8px)); bottom: calc(var(--rail) + var(--art) + var(--lift) - var(--drop) - 20px); }

  [data-hall="market"] .who :is(.held, .fist) { position: absolute; } [data-hall="market"] .who .fist { left: 0; top: 0; width: 100%; height: 100%; } [data-hall="market"] .who lg-hero-art { position: relative; }

  [data-hall="market"][data-desk] .banner { display: none; }
  /* over the glass: its place is in the plan */
  [data-hall="market"][data-wide] .banner { display: grid; left: var(--mg-flag-x); right: auto; top: var(--mg-flag-y); height: var(--mg-flag-h, 0); transform: translateX(-50%); }
  /* between the edge of the room and the head of the keeper (the widest hat), its end is over the lowest figure */
  [data-hall="market"][data-desk] .bubble { left: auto; right: calc(50% + .153 * var(--mg-keeper) + 9px); top: auto; bottom: 42%; padding: 7px 10px; line-height: 1.25;
    width: min(150px, calc(var(--mg-x) + var(--mg-w) / 2 + var(--mg-shift) - .153 * var(--mg-keeper) - 13px)); }

  /* only two tabs: they fit at any width */
  [data-hall="market"][data-desk]:not([data-wide]) .signs button { padding: 0 18px; font-size: 17px; }
  /* a large phone on its side: no height for the keeper, so none for the awning over him */
  @media (max-height: 480px) { [data-hall="market"][data-desk] .stall { display: none; } }
  /* a long word on the sign beside a long wallet; on the narrowest phones it goes without the emblem */
  @media (max-width: 760px) { [data-hall="market"] .sign:not(:has(small)) { font-size: 16px; letter-spacing: 0; } }
  @media (max-width: 374px) { [data-hall="market"] .sign lg-icon { display: none; } }
  [data-hall="market"][data-desk] .bagp { left: var(--mg-free-x); width: min(700px, var(--mg-free-w)); }
`;var t9=a("VE");a("U9"),a("PP"),a("cs"),a("Kz"),a("pt"),a("Ju"),a("OY");var et=a("mY");class ee extends o.o{static properties={heading:{type:String},empty:{type:String},rows:{attribute:!1},now:{type:Number}};static styles=[o.o.styles,et.a,i.A`
    :host { display: block; }
    h3 { margin: 0 0 6px; font: var(--gw-hdw, 400) 18px/1.2 var(--gw-hd); color: var(--gw-title); text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }
    ol { display: grid; margin: 0; padding: 0; list-style: none; }
    /* row as in the «Героя» journal (next/client/game/windows/hero/journal-row.ts): deed and time on the left, item picture and amount on the right */
    .ic { display: grid; place-items: center; width: 28px; height: 28px; box-sizing: border-box; border: 1px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-slot, var(--gw-soft)); }
    .empty { margin: 4px 0 0; padding: 12px; border: 2px dashed var(--gw-line); border-radius: var(--gw-rc); color: var(--gw-mute); font: 600 14px/1.4 var(--gw-tx); text-align: center; }
  `];constructor(){super(),this.heading="Журнал",this.empty="Пока ничего - купи, продай или почини что-нибудь",this.rows=[],this.now=0}render(){let t=this.rows.slice(0,8);return(0,i.q)`${this.heading?(0,i.q)`<h3>${this.heading}</h3>`:i.$}
      ${t.length?(0,i.q)`<ol>${t.map((t,e)=>(0,i.q)`<li class="row">
          <span class="tx"><b class="what">${t.text}</b><small class="when">${(function(t,e){let a=Math.max(0,Math.floor((e-t)/6e4));if(a<1)return"сейчас";if(a<60)return`${a} мин`;let i=Math.floor(a/60);return i<24?`${i} ч`:i<48?"вчера":`${Math.floor(i/24)} дн`})(t.at,this.now)}</small></span>
          <span class="side"><span class="ic" data-drag="jrn" data-id=${e+1}><lg-item-art item=${t.item} size="24"></lg-item-art></span>
          <span class=${t.coins<0?"amt out":"amt"}>${t.coins<0?"-":"+"}<lg-coins short parts="2" .n=${Math.abs(t.coins)}></lg-coins></span></span></li>`)}</ol>`:(0,i.q)`<p class="empty">${this.empty}</p>`}`}}customElements.get("lg-shop-journal")||customElements.define("lg-shop-journal",ee);let ea=new Map,ei=t=>!!t&&v.R(t.slot);class er extends o.o{static properties={open:{type:Boolean,reflect:!0},ch:{type:String},shop:{type:String},paused:{type:Boolean,reflect:!0},_basket:{state:!0},_sell:{state:!0},_bagOpen:{state:!0},_card:{state:!0},_qty:{state:!0},_bq:{state:!0},_ask:{state:!0},_sellAsk:{state:!0},_fix:{state:!0},_jrn:{state:!0},_log:{state:!0},_logBad:{state:!0},_fixLast:{state:!0},_cls:{state:!0},_worn:{state:!0},_area:{state:!0},_busy:{state:!0},_wait:{state:!0},_cartOpen:{state:!0},_lastBad:{state:!0},_said:{state:!0},_say:{state:!0},_toast:{state:!0},_last:{state:!0},_phone:{state:!0},_items:{state:!0}};static styles=[o.o.styles,u.J,p.g,i.A`
    :host { display: contents; }
    /* layout only: the look (wall, floor, cabinets, counter, drawings) is the hall's - next/data/shop-rooms/hall-*.ts, adopted after these styles */
    .room { position: fixed; inset: 0; z-index: 100; display: grid; grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); overflow: clip; color: var(--gw-ink); font: 600 15px/1.3 var(--gw-tx);
      background: var(--gw-sr-wall); }
    [data-r="common"] { --rc: var(--gw-r-common); } [data-r="uncommon"] { --rc: var(--gw-r-uncommon); } [data-r="rare"] { --rc: var(--gw-r-rare); }
    [data-r="epic"] { --rc: var(--gw-r-epic); } [data-r="legendary"] { --rc: var(--gw-r-legendary); }
    :focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 3px; }
    button { font: inherit; color: inherit; }

    /* top bar: sign, wallet, bag, «Выйти» */
    .bar { position: relative; z-index: 3; display: flex; align-items: center; gap: 12px; padding: 12px 18px 0; }
    .sign { display: grid; padding: 6px 18px 7px; border: 3px solid var(--gw-sr-trim); border-radius: 10px; background: var(--gw-sr-wall); box-shadow: 0 4px 0 rgba(0, 0, 0, .45);
      font: var(--gw-hdw, 400) 22px/1.05 var(--gw-hd); color: var(--gw-sr-trim); text-transform: var(--gw-hd-case, none); letter-spacing: .04em; text-align: center; }
    .sign small { font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); letter-spacing: .12em; text-transform: uppercase; }
    .wallet { display: flex; align-items: center; gap: 10px; margin: 0 auto; padding: 8px 16px; border: 3px solid var(--gw-sr-trim); border-radius: 999px; background: var(--gw-sr-plate);
      color: var(--gw-on-sr-plate); font: 700 15px/1 var(--gw-tx); box-shadow: 0 4px 0 rgba(0, 0, 0, .45); --lg-coin-size: 20px; --lg-coin-wrap: nowrap; }
    .wallet lg-coins { font: var(--gw-hdw, 400) 18px/1 var(--gw-num, var(--gw-hd)); }
    .key { min-height: 44px; padding: 6px 18px; cursor: pointer; border: 3px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-sr-plate); color: var(--gw-on-sr-plate);
      font: var(--gw-btw, 400) 17px/1 var(--gw-bt); box-shadow: 0 4px 0 rgba(0, 0, 0, .45); text-transform: var(--gw-btn-case, none); }
    .key[aria-pressed="true"] { background: var(--gw-acc); color: var(--gw-on-acc); }
    .key:active { transform: translateY(2px); }

    .main { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr) 420px; gap: 22px; min-height: 0; padding: 58px 22px 40px; }
    .cab { box-sizing: border-box; min-height: 0; }
    .plate { position: relative; z-index: 1; align-self: center; margin: -12px 0 8px; padding: 5px 16px 6px; border: 3px solid var(--gw-sr-trim); border-radius: 8px; background: var(--gw-sr-plate);
      color: var(--gw-on-sr-plate); font: var(--gw-hdw, 400) 19px/1.1 var(--gw-hd); text-transform: var(--gw-hd-case, none); white-space: nowrap; box-shadow: 0 3px 0 rgba(0, 0, 0, .45); }
    .plate small { margin-left: 6px; font: 800 13px/1 var(--gw-tx); color: var(--gw-on-sr-plate); opacity: .75; text-transform: none; }
    .ware { position: relative; display: grid; justify-items: center; min-width: 0; padding: 0; cursor: pointer; border: 0; background: none;
      -webkit-touch-callout: none; }
    .ware .ic { position: relative; display: grid; place-items: end center; width: 100%; height: 100%; transition: transform .12s ease; }
    .ware lg-item-art { position: relative; }
    .ware:hover .ic { transform: translateY(-3px); }
    .ware .inb { position: absolute; top: 2px; right: 6px; z-index: 1; min-width: 22px; padding: 2px 5px; border-radius: 999px; background: var(--gw-acc); color: var(--gw-on-acc);
      font: 800 14px/1.2 var(--gw-tx); box-shadow: 0 2px 0 rgba(0, 0, 0, .4); }
    .ware[aria-expanded="true"] .ic { transform: translateY(-3px); }

    /* the keeper behind the counter, the counter */
    .side { grid-column: 2; grid-row: 1; position: relative; display: grid; grid-template-rows: minmax(0, 1fr) auto; min-height: 0; }
    .stagebox { position: relative; min-height: 0; }
    .keeper { position: absolute; right: 2px; bottom: -46px; z-index: 1; height: min(370px, calc(100% + 30px)); aspect-ratio: 140 / 220; }
    .keeper .who { position: absolute; inset: 0; transform-origin: 50% 100%; animation: sway 4.6s ease-in-out infinite; }
    .keeper .who.a { animation: nod-a .6s ease-out, sway 4.6s ease-in-out .6s infinite; } .keeper .who.b { animation: nod-b .6s ease-out, sway 4.6s ease-in-out .6s infinite; }
    :host([paused]) .keeper .who { animation-play-state: paused; }
    @media (prefers-reduced-motion: reduce) { .keeper .who, .keeper .who.a, .keeper .who.b { animation: none; } }
    @keyframes sway { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(1.4deg); } }
    @keyframes nod-a { 0% { transform: rotate(0deg); } 40% { transform: rotate(-4deg) translateY(2px); } 100% { transform: rotate(0deg); } }
    @keyframes nod-b { 0% { transform: rotate(0deg); } 40% { transform: rotate(4deg) translateY(2px); } 100% { transform: rotate(0deg); } }
    /* the bubble is left of the keeper's head, its tail points at him; never over the counter */
    .bubble { position: absolute; right: calc(100% - 26px); top: 6%; z-index: 4; box-sizing: border-box; width: 220px; padding: 10px 14px; border: 3px solid rgba(0, 0, 0, .55); border-radius: 16px;
      background: var(--gw-sr-bubble); color: var(--gw-on-sr-bubble); font: 700 15px/1.3 var(--gw-tx); box-shadow: 0 4px 0 rgba(0, 0, 0, .35); transition: opacity .2s, transform .2s; }
    .bubble::after { content: ""; position: absolute; left: 100%; top: 22px; border: 11px solid transparent; border-left-color: var(--gw-sr-bubble); }
    .bubble small { display: block; font: 800 13px/1.3 var(--gw-tx); text-transform: uppercase; letter-spacing: .08em; opacity: .7; }
    .bubble.off { opacity: 0; transform: translateX(6px); }

    .counter { position: relative; z-index: 2; display: grid; padding: 16px 14px 0; border: 4px solid var(--gw-sr-cab-line); border-radius: 10px 10px 4px 4px; background: var(--gw-sr-counter);
      box-shadow: 0 6px 0 rgba(0, 0, 0, .45); }
    .counter::before { content: ""; position: absolute; left: -10px; right: -10px; top: -10px; height: 18px; border: 4px solid var(--gw-sr-cab-line); border-radius: 8px; background: var(--gw-sr-counter-top); }
    .board { position: relative; z-index: 1; display: grid; gap: 8px; min-height: 230px; align-content: start; padding: 12px 14px 14px; border: 3px solid var(--gw-sr-trim); border-radius: 10px;
      background: var(--gw-sr-panel); }
    .board h3 { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; margin: 0; font: var(--gw-hdw, 400) 20px/1.2 var(--gw-hd); color: var(--gw-title);
      text-transform: var(--gw-hd-case, none); }
    .board h3 small { font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); text-transform: none; }
    .board[data-drop] { background: color-mix(in srgb, var(--gw-focus) 22%, var(--gw-sr-panel)); }
    .rows { display: grid; gap: 6px; max-height: 172px; overflow: auto; margin: 0; padding: 0; list-style: none; scrollbar-width: thin; }
    .line { display: grid; grid-template-columns: 44px minmax(0, 1fr) auto; align-items: center; gap: 10px; width: 100%; min-height: 50px; padding: 3px 10px 3px 3px; cursor: pointer; text-align: left;
      border: 2px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-card); -webkit-touch-callout: none; user-select: none; -webkit-user-select: none; }
    .line .ic { display: grid; place-items: center; width: 44px; height: 44px; box-sizing: border-box; border: 2px solid var(--rc, var(--gw-line)); border-radius: var(--gw-rt); background: var(--gw-soft); }
    .line .nm { min-width: 0; font: 700 15px/1.2 var(--gw-tx); color: var(--gw-ink); overflow-wrap: anywhere; }
    .line .nm small { color: var(--gw-mute); font-weight: 800; }
    .line lg-coins { font: 700 15px/1 var(--gw-tx); --lg-coin-size: 15px; --lg-coin-wrap: nowrap; }
    .sum { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding-top: 4px; border-top: var(--gw-sep); font: 800 17px/1.2 var(--gw-tx); color: var(--gw-title);
      --lg-coin-size: 18px; --lg-coin-wrap: nowrap; }
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; width: 100%; min-height: 52px; padding: 8px 18px; cursor: pointer; font: var(--gw-btw, 400) 20px/1 var(--gw-bt);
      color: var(--gw-on-acc); border: var(--gw-btn-bw, 3px) solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-acc); box-shadow: 0 4px 0 var(--gw-line);
      transition: transform .1s ease; flex-wrap: wrap; row-gap: 4px; --lg-coin-size: 19px; --lg-coin-wrap: nowrap; --lg-coin-gap: 6px; --lg-coin-igap: 3px; text-transform: var(--gw-btn-case, none); }
    .btn:active { transform: translateY(3px); box-shadow: 0 1px 0 var(--gw-line); }
    .btn:disabled { opacity: .5; cursor: default; transform: none; }
    .btn.warn { background: var(--gw-bad); color: var(--gw-on-bad); }
    .btn.ghost { background: var(--gw-sr-plate); color: var(--gw-on-sr-plate); }
    .why { margin: 0; color: var(--gw-mute); font: 600 14px/1.3 var(--gw-tx); text-align: center; }
    .why.bad { color: var(--gw-badtx, var(--gw-bad)); }
    .last { margin: 0; font: 700 14px/1.3 var(--gw-tx); color: var(--gw-acc); text-align: center; }
    .last.bad { color: var(--gw-badtx, var(--gw-bad)); }
    .fold { min-height: 32px; padding: 2px 10px; cursor: pointer; border: 2px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-soft); color: var(--gw-ink);
      font: 700 14px/1 var(--gw-tx); text-transform: none; }
    .sumline { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-width: 0; min-height: 46px; padding: 4px 10px; cursor: pointer; text-align: left;
      border: 2px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-card); font: 800 16px/1.2 var(--gw-tx); color: var(--gw-title); --lg-coin-size: 16px; --lg-coin-wrap: nowrap; }
    .sumline .hint { color: var(--gw-mute); font: 600 14px/1.25 var(--gw-tx); }
    .sumline::after { content: ""; flex: none; width: 7px; height: 7px; margin: -4px 2px 0 0; border: solid var(--gw-mute); border-width: 0 2.5px 2.5px 0; transform: rotate(45deg); }
    .empty { display: grid; place-items: center; min-height: 150px; margin: 0; padding: 12px; box-sizing: border-box; border: 3px dashed var(--gw-sr-trim); border-radius: var(--gw-rc);
      color: var(--gw-mute); font: 600 15px/1.4 var(--gw-tx); text-align: center; }
    /* counter buttons over the board: «Починка» (a shop that repairs) and «Журнал» */
    .tools { position: relative; z-index: 1; display: flex; gap: 8px; margin: 0 0 10px; }
    .tools .key { flex: 1 1 0; min-height: 44px; padding: 6px 10px; font-size: 16px; box-shadow: 0 3px 0 rgba(0, 0, 0, .45); }

    /* «Починка»: the hero's worn-out items over the cabinets - one wide cabinet with a list, the total and «Починить всё» under it */
    /* fills the cabinets' place on a phone, as high as its list on a PC (scrolls inside when long); the total and «Починить всё» are on the counter board */
    .fix { grid-column: 1; grid-row: 1; position: relative; display: grid; grid-template-rows: auto minmax(0, 1fr) auto; box-sizing: border-box; min-height: 0; padding: 0 16px 14px;
      border: 4px solid var(--gw-sr-cab-line); border-radius: 12px; background: var(--gw-sr-cab); }
    .fix .plate { justify-self: center; }
    .fix .plate small { margin-left: 8px; }
    .fixl { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(440px, 100%), 1fr)); gap: 14px; align-content: start; min-height: 0; overflow: auto; margin: 0; padding: 4px 2px 10px;
      list-style: none; scrollbar-width: thin; scrollbar-color: var(--gw-sr-trim) transparent; }
    .frow { display: grid; grid-template-columns: 88px minmax(0, 1fr) auto; align-items: center; gap: 16px; padding: 12px 14px 12px 12px; border: 3px solid var(--rc, var(--gw-line));
      border-radius: var(--gw-rc); background: var(--gw-sr-plate); color: var(--gw-on-sr-plate); box-shadow: 0 3px 0 rgba(0, 0, 0, .4); }
    .frow .ic { position: relative; display: grid; place-items: center; width: 88px; height: 88px; box-sizing: border-box; padding: 0; cursor: pointer; border: 2px solid var(--rc, var(--gw-line));
      border-radius: var(--gw-rt); background: rgba(0, 0, 0, .12); -webkit-touch-callout: none; user-select: none; -webkit-user-select: none; }
    .frow .tx { display: grid; gap: 6px; min-width: 0; }
    .frow .nm { font: 700 18px/1.2 var(--gw-tx); overflow-wrap: anywhere; }
    .frow .wh { font: 600 14px/1.2 var(--gw-tx); opacity: .8; }
    .frow .dur { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 8px; font: 800 16px/1 var(--gw-tx); }
    .frow .dur.low b { color: var(--gw-bad); }
    .dbar { height: 12px; border: 2px solid rgba(0, 0, 0, .55); border-radius: 999px; background: rgba(0, 0, 0, .15); overflow: hidden; }
    .dbar i { display: block; height: 100%; background: var(--gw-acc); transform-origin: left; }
    .dur.low .dbar i { background: var(--gw-bad); }
    .frow .go { display: grid; justify-items: stretch; gap: 8px; }
    .frow .go lg-coins { justify-self: center; font: 800 18px/1 var(--gw-tx); --lg-coin-size: 18px; --lg-coin-wrap: nowrap; }
    .frow .btn { width: auto; min-height: 48px; padding: 6px 16px; font-size: 18px; box-shadow: 0 3px 0 var(--gw-line); }
    .fixf { display: flex; justify-content: flex-end; padding: 12px 4px 0; border-top: 3px solid var(--gw-sr-trim); }
    .fixf .btn { width: auto; }
    .fix .empty { align-self: start; }
    /* the counter board in «Починка»: how many, the total, «Починить всё» */
    .board .fixnote { margin: 0; color: var(--gw-mute); font: 600 14px/1.35 var(--gw-tx); }
    .fixsum { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 8px; min-width: 0; min-height: 46px; box-sizing: border-box; padding: 4px 10px;
      border: 2px solid var(--gw-line); border-radius: var(--gw-rc); background: var(--gw-card); font: 800 16px/1.2 var(--gw-tx); color: var(--gw-title); --lg-coin-size: 16px; --lg-coin-wrap: nowrap; }
    .fixsum > span { flex: 1 0 100%; font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); white-space: nowrap; }

    /* the shop journal over the room (a dialog as «Купить?») */
    .jrn { position: relative; box-sizing: border-box; width: min(480px, 100%); max-height: min(640px, 100%); overflow: auto; padding: 18px 20px 20px; border: 4px solid var(--gw-sr-trim);
      border-radius: 16px; background: var(--gw-sr-panel); box-shadow: 0 10px 0 rgba(0, 0, 0, .4); }
    .jrn .jh { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 0 0 8px; }
    .jrn h3 { margin: 0; font: var(--gw-hdw, 400) 22px/1.15 var(--gw-hd); color: var(--gw-title); text-transform: var(--gw-hd-case, none); }
    .jrn .x { flex: none; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; cursor: pointer; border: 2px solid var(--gw-line);
      border-radius: var(--gw-rb); background: var(--gw-x); color: var(--gw-on-x); --lg-icon-size: 20px; }

    /* bag panel: slides up from the bottom over the cabinets (the counter stays visible - drop target) */
    .bagp { position: absolute; left: 22px; bottom: 0; z-index: 6; box-sizing: border-box; width: min(700px, calc(100% - 486px)); display: grid;
      grid-template-rows: auto minmax(0, 1fr); gap: 6px; padding: 12px 14px 14px; border: 4px solid var(--gw-sr-trim); border-bottom: 0; border-radius: 16px 16px 0 0; background: var(--gw-sr-panel);
      box-shadow: 0 -8px 24px rgba(0, 0, 0, .5); transform: translateY(105%); opacity: 0; pointer-events: none; transition: transform .25s ease, opacity .25s ease; }
    /* closed - slid down, transparent, inert (not focusable, not read); open - in place */
    .bagp[data-open] { transform: none; opacity: 1; pointer-events: auto; }
    @media (prefers-reduced-motion: reduce) { .bagp, .bagp[data-open] { transition: none; } }
    .bagp .bh { display: flex; align-items: center; gap: 12px; }
    .bagp .bh p { flex: 1; margin: 0; color: var(--gw-mute); font: 600 14px/1.3 var(--gw-tx); }
    .bagp .x { flex: none; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; cursor: pointer; border: 2px solid var(--gw-line); border-radius: var(--gw-rb);
      background: var(--gw-x); color: var(--gw-on-x); --lg-icon-size: 20px; }
    .bagp lg-hero-bag { min-height: 0; }

    /* confirm «Купить? Да / Нет», the quantity window, the bottom line */
    .veil { position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; padding: 16px; background: rgba(0, 0, 0, .55); }
    .ask { box-sizing: border-box; width: min(420px, 100%); display: grid; gap: 12px; padding: 20px 22px; border: 4px solid var(--gw-sr-trim); border-radius: 16px;
      background: var(--gw-sr-plate); color: var(--gw-on-sr-plate); box-shadow: 0 10px 0 rgba(0, 0, 0, .4); text-align: center; }
    .ask h3 { margin: 0; font: var(--gw-hdw, 400) 26px/1.1 var(--gw-hd); text-transform: var(--gw-hd-case, none); }
    .ask p { margin: 0; font: 700 15px/1.35 var(--gw-tx); --lg-coin-size: 15px; --lg-coin-wrap: nowrap; }
    .ask p lg-coins { display: inline-flex; vertical-align: middle; }
    .ask .items { display: grid; gap: 4px; max-height: 40vh; overflow: auto; margin: 0; padding: 8px 12px; list-style: none; border-radius: 10px; background: rgba(0, 0, 0, .07);
      font: 700 15px/1.3 var(--gw-tx); text-align: left; --lg-coin-size: 15px; --lg-coin-wrap: nowrap; }
    .ask .items li { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
    .ask .price { display: inline-flex; justify-content: center; align-items: center; gap: 8px; font: 800 17px/1 var(--gw-tx); --lg-coin-size: 18px; --lg-coin-wrap: nowrap; }
    .ask .yn { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 4px; }
    .ask .btn { min-height: 50px; font-size: 18px; }
    .toast { position: absolute; left: 50%; bottom: 44px; z-index: 21; max-width: calc(100% - 32px); margin: 0; padding: 10px 16px; transform: translateX(-50%); border-radius: 10px;
      background: var(--gw-toast-bad); color: var(--gw-on-bad); font: 700 15px/1.3 var(--gw-tx); box-shadow: 0 4px 0 rgba(0, 0, 0, .4); }
    .room > .state { position: relative; z-index: 3; place-self: center; padding: 18px 22px; border-radius: 12px; background: var(--gw-sr-panel); }
    .sub { margin: 0; color: var(--gw-mute); font: 600 14px/1.3 var(--gw-tx); }
    .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

    /* low PC screens: the board shorter */
    @media (max-height: 860px) and (min-width: ${761}px) {
      .main { grid-template-columns: minmax(0, 1fr) 380px; padding-top: 50px; padding-bottom: 34px; }
      .board { min-height: 200px; }
      .rows { max-height: 120px; }
      .bagp { width: min(640px, calc(100% - 426px)); }
    }
    /* phone: counter and keeper on top, one cabinet at a time in a sideways strip, the bag by a button at the bottom */
    @media (max-width: ${760}px) {
      .room { grid-template-rows: auto minmax(0, 1fr) auto; }
      .bar { gap: 6px; padding: 8px 8px 0; }
      /* the wallet never shrinks (a sum is never cut); the sign takes what is left and wraps by words */
      .sign { flex: 0 1 auto; padding: 4px 7px 5px; font-size: 14px; letter-spacing: 0; border-width: 2px; }
      .sign small { display: none; }
      .wallet { flex: none; margin: 0 auto 0 0; padding: 5px 7px; gap: 6px; font-size: 14px; border-width: 2px; --lg-coin-size: 15px; --lg-coin-gap: 4px; --lg-coin-igap: 1px; }
      .wallet .lb { display: none; }
      .wallet lg-coins { font-size: 15px; }
      .key { min-height: 40px; padding: 6px 12px; font-size: 15px; border-width: 2px; }
      .key.out { flex: none; display: grid; place-items: center; width: 44px; min-height: 44px; padding: 0; --lg-icon-size: 20px; }
      .sign { min-width: 0; }
      .main { display: flex; flex-direction: column; gap: 10px; padding: 14px 0 8px; }
      .side { display: block; flex: none; padding: 0 10px; }
      .stagebox { height: 150px; }
      .keeper { right: 0; bottom: -40px; height: 206px; }
      .bubble { right: calc(100% - 6px); top: 4px; width: calc(100vw - 172px); padding: 6px 10px; font-size: 13px; line-height: 1.25; border-width: 2px; }
      .bubble::after { top: 12px; border-width: 8px; }
      .counter { padding: 12px 8px 8px; border-width: 3px; }
      .counter::before { left: -6px; right: -6px; top: -8px; height: 12px; border-width: 3px; }
      .board { min-height: 0; gap: 6px; padding: 8px 10px 10px; }
      .board h3 { font-size: 17px; }
      .rows { max-height: 92px; gap: 4px; }
      .line { min-height: 42px; grid-template-columns: 36px minmax(0, 1fr) auto; padding: 2px 8px 2px 2px; gap: 8px; }
      .line .ic { width: 36px; height: 36px; }
      .line .nm { font-size: 14px; }
      /* a sum of three coins takes its width from the button */
      .board .go { display: grid; grid-template-columns: minmax(max-content, 1fr) minmax(0, 1fr); align-items: center; gap: 8px; }
      /* a button with a sum of its own («Продать за») stands under the total */
      .board:not(.mini) .go:has(.btn lg-coins) { grid-template-columns: minmax(0, 1fr); }
      .board.mini .go { grid-template-columns: minmax(0, 1fr) auto; }
      .board.mini .btn { width: auto; min-width: 96px; padding: 6px 12px; }
      /* a non-empty line: «Корзина: 2» small on top, the sum under it - a long sum (2 coins, a wide font) never runs into the arrow */
      .board.mini .sumline { flex-wrap: wrap; row-gap: 0; align-content: center; }
      .board.mini .sumline > span:first-child { white-space: nowrap; }
      .board.mini .sumline > span:first-child:not(.hint) { flex: 1 0 100%; font: 700 14px/1.2 var(--gw-tx); color: var(--gw-mute); }
      .board.mini .sumline > lg-coins { flex: 1 1 auto; }
      .board.mini .sumline:only-child { grid-column: 1 / -1; }
      .sum { border-top: 0; padding-top: 0; font-size: 16px; }
      .btn { min-height: 46px; padding: 6px 10px; font-size: 17px; --lg-coin-size: 16px; }
      .empty { min-height: 0; padding: 10px; font-size: 14px; }

      .bagbtn { position: relative; z-index: 3; width: auto; margin: 0 10px 10px; }
      .bagp { left: 0; right: 0; width: auto; border-radius: 16px 16px 0 0; border-left: 0; border-right: 0; padding: 10px 10px 12px; }
      .bagp .bh p { font-size: 14px; }

      .tools { margin-bottom: 8px; }
      .tools .key { min-height: 40px; font-size: 15px; }
      .fix { flex: 1 1 auto; margin: 6px 10px 0; padding: 0 8px 8px; }
      .fixl { grid-template-columns: minmax(0, 1fr); gap: 8px; }
      .frow { grid-template-columns: 48px minmax(0, 1fr) auto; gap: 8px; padding: 5px 6px 5px 5px; }
      .frow .ic { width: 48px; height: 48px; }
      .frow .tx { gap: 3px; }
      .frow .nm { font-size: 15px; }
      .frow .go { gap: 3px; }
      .frow .btn { min-height: 38px; padding: 4px 10px; font-size: 15px; }
      .frow .go lg-coins { font-size: 16px; --lg-coin-size: 16px; }
      .frow .nm { font-size: 15px; } .frow .wh { font-size: 14px; } .frow .dur { font-size: 15px; } .dbar { height: 10px; }
      /* phone: back to the wares - the pressed «Починка» right above */
      .fixf { display: none; }
    }
    /* narrow phones (360 px): a one-word style sign («Мурчародейня») still fits beside the wallet */
    @media (max-width: 374px) { .sign { padding: 4px 5px 5px; font-size: 14px; } }
  `,t6,t8,t5,t3,t7];#t(){return this._log&&function(t,e){let a=[],i=new Map;for(let r of t){let t=r.items[0],s=t?e(t.item)??t.item:"",o=t?r.items.reduce((e,a)=>e+(a.item===t.item?a.n:0),0):1;if("repair"===r.kind){let e=i.get(r.task);if(e){e.n++,e.row.coins+=r.coins,e.row.text=`Починил всё (${e.n})`,e.row.item="smith_hammer",e.row.group=!0;continue}let o={at:z(r.at),item:t?.item??"",text:`Починил: ${s}`,coins:r.coins};i.set(r.task,{row:o,n:1}),a.push(o)}else a.push({at:z(r.at),item:t?.item??"",text:`${"buy"===r.kind?"Купил":"Продал"}: ${s}${o>1?` \xd7${o}`:""}`,coins:r.coins})}return a}(this._log,t=>m.P(t)?.name)}#e="";#a=1;#i=0;#r=0;#s="";#o=0;#l=0;#n=new x.A;#h=!1;#d=0;#p=!1;#g=0;#c=[];#m=null;#b=()=>{this._phone=!!this.#m?.matches};#x=()=>{this.#u=!0;let t=this._card;t?.anchor.isConnected&&(this._card={...t,...this.#f(t.anchor)}),this.requestUpdate()};#w=t=>{"Escape"!==t.key||!this.open||this._card||this._qty||this._bq||(this._ask?this.#v():this._jrn?this.#y():this._bagOpen?this._bagOpen=!1:this._fix?this._fix=!1:this.#k())};#$=new l.e(this);#_=new n.A(this);#M=new u.d(this);#q=null;#F=new h.U(this,{load:()=>this.#z(),pollMs:12e4,bg:this.#$});constructor(){super(),this.open=!1,this.ch="",this.shop="magic",this.paused=!1,this._basket=[],this._sell=[],this._bagOpen=!1,this._card=null,this._qty=null,this._bq=null,this._ask=null,this._sellAsk=!1,this._busy=!1,this._wait=!1,this._say="",this._toast="",this._last="",this._phone=!1,this._items=null,this._cartOpen=!1,this._lastBad=!1,this._said="",this._fix=!1,this._fixLast="",this._jrn=!1,this._log=null,this._logBad=!1,this._cls="",this._worn=null,this._area=null}get #j(){return y.a[this.shop]??y.m}connectedCallback(){super.connectedCallback(),m.A().then(t=>{t&&(this._items=t)}),this.#m=matchMedia("(max-width: 760px)"),this.#m.addEventListener("change",this.#b),this.#b(),this.#S=t4.J(()=>{this._worn||this.requestUpdate()}),document.addEventListener("keydown",this.#w),addEventListener("resize",this.#x)}#S=null;disconnectedCallback(){super.disconnectedCallback(),this.#S?.(),this.#S=null,this.#m?.removeEventListener("change",this.#b),document.removeEventListener("keydown",this.#w),removeEventListener("resize",this.#x),this.#C?.disconnect(),this.#H=[],this.#O?.disconnect(),this.#A=null}async #z(){if(!this.ch)return null;let[t,e]=await Promise.all([g.O(this.ch),g.v(this.ch)]);if("none"===t)throw p.Y();let a=`Не загрузилось: ${y.c(this.#j,this.#_.style)}`;if("down"===t||"slow"in t)throw p.T(t,a);if("down"===e||"slow"in e)throw p.T(e,a);return this.#B(t)?{view:t,bag:e}:this.#F.data??null}#B(t){let e=this.#n.look(t.door===this.#j.id,()=>{this.#F.nudge()});return this._wait="wait"===e,"left"!==e&&"none"!==e||(this.#k(),!1)}#k(){this.#h||(this.#h=!0,this.dispatchEvent(new CustomEvent("lg-close",{bubbles:!0,composed:!0})))}#R(t){let e=++this.#l;this._toast=t,d.u(6e3).then(()=>{this.#l===e&&(this._toast="")})}async #P(t,e,a=!1){let i=this.ch;this._busy=!0,this._toast="";try{let r="shopBuy"===t||"shopSell"===t||"repair"===t?{shop:this.#j.id}:{},s=await c.D(i,t,{...r,...e,win:1}),o="down"!==s&&s.ok&&s.reply&&"object"==typeof s.reply?s.reply:null,l=o?.win;if(l&&"object"==typeof l&&l.view&&"object"==typeof l.view&&l.bag&&"object"==typeof l.bag&&this.ch===i){let t=g.t(l.view);this.#B(t)&&this.#F.set({view:t,bag:g.M(l.bag)})}else await this.#F.nudge();return"down"===s?a||this.#R("Шлюз не ответил - попробуй ещё раз"):!s.ok&&(s.error===this.#j.away?this.#k():a||this.#R(s.error)),this._jrn&&this.ch===i&&"move"!==t&&"sort"!==t&&this.#L(),"down"!==s&&s.ok?{ok:!0,reply:o&&"r"in o?o.r:s.reply}:s}finally{this._busy=!1}}async #L(){let t=this.ch,e=++this.#i;if(!t)return;let a=await g.Z(t,this.#j.id);if(e===this.#i&&this.ch===t){if("down"===a){this._logBad=!this._log;return}this._logBad=!1,this._log=a}}#V=null;#E(t){this._jrn=!0,this._card=null,this.#V=t,this.#L()}#y(){this._jrn=!1;let t=this.#V;this.#V=null,this.updateComplete.then(()=>{t?.isConnected&&t.focus()})}#Z(t){return t.bag.items.flatMap(t=>{let e=m.P(t.item),a=t.dur??100;return("bag"===t.place||"worn"===t.place)&&e&&ei(e)&&a<100?[{it:t,b:e,dur:a,price:y.N(e.rarity,t.enh,a)}]:[]}).sort((t,e)=>Number("worn"===e.it.place)-Number("worn"===t.it.place)||t.dur-e.dur)}#T(t=!this._fix){if(this._fix=t,this._fixLast="",this._card=null,!t)return void this.updateComplete.then(()=>{this.#K()?.focus()});this._bagOpen=!1,this._sellAsk=!1;let e=this.#F.data;this.#Y(e&&this.#Z(e).length?"bench":"whole")}async #W(t){let e=this.#F.data,a=this.ch,i=t.reduce((t,e)=>t+e.price,0);if(!e||!this.#D()||!t.length)return;if(i>e.view.coins){this._fixLast=M,this.#Y("poor");return}this._fixLast="";let r=await this.#P("repair",{lines:t.map(t=>({id:t.it.id,dur:t.dur,price:t.price})),total:i});if("down"===r||!r.ok||this.ch!==a)return;this._fixLast=t.length>1?`Починено вещей: ${t.length}`:`Починено: ${t[0].b.name}`,this.#Y(t.length>1?"repairedAll":"repaired");let s=1===t.length?this.#Z(e).findIndex(e=>e.it.id===t[0].it.id):-1;this.updateComplete.then(()=>{if(this.ch!==a)return;let t=[...this.renderRoot.querySelectorAll(".fix .frow .btn")],e=this.renderRoot.querySelector(".board.fixb .btn"),i=s>=0&&t.length?t[Math.min(s,t.length-1)]:null;(i??(e&&!e.disabled?e:null)??this.#K())?.focus()})}#K(){return[...this.renderRoot.querySelectorAll(".tools .key")].find(t=>t.textContent?.trim()==="Починка")??null}#D(){return!!this.ch&&!!this.#F.data&&!this._busy&&!this._wait}#Y(t,e=!0){let a=S.W[this.#j.id]?.[t];if(e&&this.#d++,!a?.length||!S.$(t,!!this._say,performance.now()-this.#o))return;let i=++this.#r;this.#o=performance.now(),this._say=this.#s=S._(a,this.#s),"idle"!==t&&(this._said=this._say),d.u(4e3).then(()=>{this.#r===i&&(this._say="",this._said="")})}#N(){if(this.#p||this.#$.bg||!this.open)return;this.#p=!0;let t=this.#d,e=S.G["0"]+Math.random()*(S.G["1"]-S.G["0"]);d.u(e).then(()=>{this.#p=!1,this.isConnected&&this.open&&!this.#$.bg&&(t!==this.#d||this._qty||this._bq||this._ask||this.#Y("idle",!1),this.#N())})}#J(){return this._basket.flatMap(t=>{let e=m.P(t.item);return e?[{item:t.item,b:e,n:t.n,price:y.W(e)*t.n}]:[]})}#U(t){return this._basket.find(e=>e.item===t)?.n??0}#I(t){if(!m.P(t)||this._busy)return;this._last="",this._lastBad=!1,this._basket=this.#U(t)?this._basket.map(e=>e.item===t?{item:t,n:e.n+1}:e):[...this._basket,{item:t,n:1}];let e=this.#F.data,a=this.#J().reduce((t,e)=>t+e.price,0);this.#Y(e&&a>e.view.coins?"poor":"pick")}#G(t,e){let a=this.#U(t);if(e>a&&(this._last="",this._lastBad=!1),this._basket=e<=0?this._basket.filter(e=>e.item!==t):a?this._basket.map(a=>a.item===t?{item:t,n:e}:a):[...this._basket,{item:t,n:e}],e>a){let t=this.#F.data,e=this.#J().reduce((t,e)=>t+e.price,0);this.#Y(t&&e>t.view.coins?"poor":"pick")}}#X(t,e){return t.reduce((t,a)=>t+y.D(e.bag.items,a.item,a.n,m.P(a.item)?.stack??1),0)}#Q(t,e){let a=m.P(t),i=e.bag.size-e.bag.used;if(!a)return 0;let r=Math.min(99,Math.floor(e.view.coins/y.W(a)));for(;r>0&&y.D(e.bag.items,t,r,a.stack)>i;)r--;return r}#tt(t){return(m.P(t)?.stack??1)>1}#te(t){this._basket=this._basket.flatMap(e=>e.item!==t?[e]:e.n>1?[{item:t,n:e.n-1}]:[])}#ta=null;#v(){this._ask=null;let t=this.#ta;this.#ta=null,this.updateComplete.then(()=>{t?.isConnected&&t.focus()})}#ti(t,e,a,i){let r=this.#F.data;if(!r||!this.#D()||!t.length)return;let s=t.reduce((t,e)=>{let a=m.P(e.item);return t+(a?y.W(a)*e.n:0)},0);if(this._lastBad=!1,s>r.view.coins){this._last=M,this.#Y("poor");return}if(r.bag.size-r.bag.used<this.#X(t,r)){this._last=q;return}this._ask={lines:t,total:s,from:e,...void 0===i?{}:{cell:i}},this.#ta=a}async #tr(){let t=this._ask,e=this.ch,a=this.#ta;if(this._ask=null,this.#ta=null,t&&this.#D())try{await this.#ts(t,e)}finally{this.updateComplete.then(()=>{a?.isConnected&&this.ch===e&&a.focus()})}}async #ts(t,e){let a="cart"===t.from,i=t.lines.flatMap(t=>Array.from({length:t.n},()=>t.item)),r=[],s=t=>m.P(t)?.name??t,o=(t,e=0)=>{let o=function(t,e,a,i){let r=t.length?`Куплено: ${F(t)}. `:"";if(i.unknown){let t=Math.max(1,i.step??1),a=e.slice(t),s=a.length?` Не куплено: ${F(a)}${i.cart?" - в корзине":""}.`:"";return{text:`${r}Шлюз не ответил - куплено ли \xab${F(e.slice(0,t))}\xbb, посмотри в сумке.${s}`,bad:!0}}return a&&e.length?{text:`${r}Не куплено: ${a}${i.cart?`. В корзине осталось: ${F(e)}`:""}`,bad:!0}:{text:`Куплено: ${F(t)}`,bad:!1}}(r.map(s),i.slice(r.length).map(s),t,{cart:a,unknown:e>0,step:e});this._last=o.text,this._lastBad=o.bad,r.length&&this.#Y("buy"),o.bad&&(this._cartOpen=!0)};for(let i of t.lines.flatMap(t=>{let e=this.#tt(t.item)?99:1,a=[];for(let i=t.n;i>0;i-=e)a.push({item:t.item,n:Math.min(e,i)});return a})){let s=m.P(i.item);if(!s)return void o("такой вещи нет в каталоге");let l=await this.#P("shopBuy",{item:i.item,price:y.W(s),...i.n>1?{n:i.n}:{},...void 0===t.cell?{}:{cell:t.cell}},!0);if(this.ch!==e)return;if("down"===l)return void o("",i.n);if(!l.ok){l.error!==this.#j.away&&o(l.error);return}for(let t=0;t<i.n;t++)r.push(i.item);a&&this.#G(i.item,this.#U(i.item)-i.n)}o("")}#to(t){var e,a;return e=this._sell,a=t.bag.items,e.flatMap(({id:t,n:e})=>{let i=a.find(e=>e.id===t&&"bag"===e.place&&y.F(e.item)),r=i?m.P(i.item):void 0,s=Math.min(e,i?.n??0),o=r&&i?y.r(r,i.dur):0;return i&&r&&s>0?[{it:i,b:r,n:s,one:o,price:o*s}]:[]})}#tl(t){return this._sell.find(e=>e.id===t)?.n??0}#tn(t){let e=this.#F.data?.bag.items.find(e=>e.id===t&&"bag"===e.place);return!!e&&y.F(e.item)&&this.#tl(t)<e.n}#th(t){let e=this.#F.data?.bag.items.find(e=>e.id===t&&"bag"===e.place);if(!(!e||this._busy||this.#tl(t)>=e.n)){if(this._sellAsk=!1,this._last="",this._lastBad=!1,!y.F(e.item)){this._last=`${m.P(e.item)?.name??e.item}: ${y.E}`;return}if(e.n>1){this._qty={id:t,edit:!1};return}this.#td(t,1)}}#td(t,e){let a=this.#F.data?.bag.items.find(e=>e.id===t&&"bag"===e.place&&y.F(e.item)),i=Math.max(0,Math.min(a?.n??0,e));i>this.#tl(t)&&this.#Y("cart");let r=this._sell.filter(e=>e.id!==t);this._sell=i>0?this.#tl(t)?this._sell.map(e=>e.id===t?{id:t,n:i}:e):[...r,{id:t,n:i}]:r,this._sellAsk=!1}#tp(t){let e=this.#F.data?.bag.items.find(e=>e.id===t&&"bag"===e.place);e&&e.n>1?this._qty={id:t,edit:!0}:this.#td(t,0)}async #tg(){let t=this.#F.data,e=this.ch;if(!t||!this.#D())return;let a=this.#to(t);if(!a.length)return;this._sellAsk=!1;let{lines:i,total:r}=_(a),s=await this.#P("shopSell",{lines:i,total:r});"down"!==s&&s.ok&&this.ch===e&&(this._sell=[],this.#Y(r>=500?"soldMany":"soldFew"),this._lastBad=!1,this._last=`Продано: ${a.map(t=>`${t.b.name}${t.n>1?` \xd7${t.n}`:""}`).join(", ")}`)}#tc(t){let e=this.#F.data?.bag;return e?b.O(e.items,Math.min(e.size,60)).get(t):void 0}#tm(t,e){if("jrn"===e){let e=this.#t()?.[t-1];return e&&!e.group?{id:0,item:e.item,enh:0,place:"shop",n:1}:null}let a="ware"===e?this.#c[t-1]:"basket"===e?this._basket[t-1]?.item:void 0;return a?{id:0,item:a,enh:0,place:"shop",n:1}:this.#F.data?.bag.items.find(e=>e.id===t&&("bag"===e.place||"worn"===e.place))??null}entry(t,e){let a=this.#tm(t,e);if(!a)return null;let i="bag"===a.place||"worn"===a.place;return{item:a.item,worn:i&&"worn"===a.place,wear:i&&ei(m.P(a.item)),enh:a.enh,n:a.n}}plan(t,e){let a=this.renderRoot,i=a.querySelector("lg-hero-bag"),r=a.querySelector(".board"),s=this.#tm(t,e);if(!s||!r||this.busy()||"rep"===e||"jrn"===e)return null;let o=[];return"ware"===e?this._bagOpen&&i?o.push(...w.f(i,"cell")):o.push({el:r,to:"cart"}):"bag"===e&&i?(o.push({el:r,to:"cart"}),o.push(...w.f(i,"cell"))):"sell"===e&&i?.gridEl&&o.push({el:i.gridEl,to:"bag"}),o.length?{item:s.item,targets:o,hosts:i?[i]:[]}:null}drop(t,e,a){if(!this.busy()){if("cell"===e.to&&"ware"===a){let a=this.#c[t-1],i=this.renderRoot.querySelector(`.ware[data-id="${t}"]`);a&&this.#ti([{item:a,n:1}],"card",i,e.cell);return}if("cell"===e.to){void 0!==e.cell&&this.#tc(t)!==e.cell&&this.ch&&this.#P("move",{id:t,cell:e.cell});return}if("ware"===a&&"cart"===e.to){let e=this.#c[t-1];e&&this.#I(e)}else"bag"===a&&"cart"===e.to?this.#th(t):"sell"===a&&"bag"===e.to&&this.#td(t,0)}}pick(t,e,a){if(!this._busy&&!this._wait)if("ware"===e||"rep"===e)this.card(t,e,a,this._phone);else if("basket"===e){let e=this._basket[t-1];e&&this.#tt(e.item)?this._bq={item:e.item,mode:"edit",from:a}:e&&this.#te(e.item)}else"bag"===e?this.#th(t):"sell"===e&&this.#tp(t)}quick(t,e){if(this._busy||this._wait)return!0;if("ware"===e){let e=this.#c[t-1];return e&&this.#I(e),!!e}if("bag"===e)return!!this.#tn(t)&&(this.#th(t),!0);if("basket"===e){let e=this._basket[t-1];return e&&this.#te(e.item),!0}return"sell"===e&&(this.pick(t,e,this),!0)}menu(t,e){let a=this.entry(t,e);if(!a)return[];let i=[];return"jrn"===e?[]:"rep"===e?f.f(a,[{act:"bench",label:"Починить"}]):("ware"===e?i.push({act:"cart",label:"В корзину"},{act:"buy",label:"Купить"}):"basket"===e?i.push({act:"off",label:"Убрать из корзины"}):"bag"===e&&this.#tn(t)&&i.push({act:"cart",label:"Продать"}),("bag"===e||"sell"===e)&&this.#tl(t)>0&&i.push({act:"off",label:"Не продавать"}),f.f(a,i,{equip:"bag"===e&&!this.#tl(t)}))}choose(t,e,a,i){if("info"===t)return void this.card(e,a,i,this._phone);if(this.busy())return;this._card=null;let r="ware"===a?this.#c[e-1]:void 0;if("cart"===t)r&&this.#tt(r)?this._bq={item:r,mode:"cart",from:i}:r?this.#I(r):this.#th(e);else if("buy"===t){let t=this.#F.data,e=r&&t?this.#Q(r,t):0;r&&this.#tt(r)&&e>0?this._bq={item:r,mode:"buy",from:i,can:e}:r&&this.#ti([{item:r,n:1}],"card",i)}else if("bench"===t){let t=this.#F.data,a=t?this.#Z(t).find(t=>t.it.id===e):void 0;a&&this.#W([a])}else if("off"===t){let t="basket"===a?this._basket[e-1]:void 0;t&&this.#tt(t.item)?this.#G(t.item,0):t?this.#te(t.item):"basket"!==a&&this.#td(e,0)}else("equip"===t||"unequip"===t)&&this.ch&&this.#P(t,{id:e});this.updateComplete.then(()=>{this._ask||this._qty||this._bq||!i.isConnected||i===this||i.focus({preventScroll:!0})})}card(t,e,a,i){let r=this.#tm(t,e);r&&(this._card={id:t,from:e,entry:r,anchor:a,sheet:i,...this.#f(a)},"ware"===e&&this.#Y("pick"))}#f(t){let e=t.querySelector(".heap, lg-item-art, .hit")??t,a=this.renderRoot.querySelector(".side")?.getBoundingClientRect(),i=t.closest(".cab")?.getBoundingClientRect(),r=e.getBoundingClientRect();return{bounds:!a||this._phone?null:r.left>a.right||"left"===this.#tb.counterAt?new DOMRect(a.right+4,0,innerWidth-a.right-4,innerHeight):new DOMRect(0,0,a.left-4,innerHeight),side:i&&r.left+r.width/2>i.left+i.width/2?"left":"right",pin:e}}busy(){return this._busy||this._wait}scrollRoots(){return[this.renderRoot]}carded(){return!!this._card}sort(t){this.#D()&&this.#P("sort",{by:t,style:m.x()})}#tx=void 0;willUpdate(t){this.paused=this.#$.bg,this.#tu();let e=this.#_.style;this.#e!==e&&(this.#e=e,this._worn=null,t2.c({style:e}).then(t=>{this.#e===e&&(t?this._worn=t:this.#e="")})),(t.has("ch")||t.has("open")&&this.open)&&(this.#h=!1,this.#n.reset(),this._cls="",this.#a=1+Math.floor(1e6*Math.random())),t.get("ch")&&this.#F.nudge(),t.has("ch")&&(this._basket=[],this._sell=[],this._fix=!1,this._fixLast="",this._jrn=!1,this._log=null,this.#i++,this._bq=null,this._qty=null,this._ask=null,this.#ta=null,this._sellAsk=!1);let a=this.#F.data;if(a&&a!==this.#tx){this.#tx||this.#Y("hello",!1),this.#tx=a;let t=new Map(a.bag.items.filter(t=>"bag"===t.place).map(t=>[t.id,t.n])),e=this._sell.flatMap(e=>{let a=Math.min(e.n,t.get(e.id)??0);return a>0?[{id:e.id,n:a}]:[]});(e.length!==this._sell.length||e.some((t,e)=>t.n!==this._sell[e].n))&&(this._sell=e,this._sellAsk=!1),this._qty&&!t.has(this._qty.id)&&(this._qty=null)}this.#tx&&this.open&&!this.#$.bg&&this.#N(),t.has("open")&&!this.open&&(this._ask=null,this._card=null,this._qty=null,this._bq=null,this._bagOpen=!1,this._jrn=!1,this._fix=!1,this.#M.reset())}#tu(){let t=this.#tb;if(t!==this.#q&&this.renderRoot instanceof ShadowRoot){let e;this.#q=t,i.R(this.renderRoot,[...er.elementStyles,((e=ea.get(t))||(e=i.i(t.css),ea.set(t,e)),e)])}}get #tb(){return t1[this.#j.hall]}#u=!0;updated(t){if(this.#tf(),this._area&&!this._area.w&&this.#tw(),this._bagOpen&&(this.#u||t.has("_bagOpen")||t.has("_area"))){let t=this.renderRoot.querySelector("lg-hero-bag");t&&t.updateComplete.then(()=>{this.#tv(t)})}if(this.#u=!1,t.has("_cls"))for(let t of this.renderRoot.querySelectorAll(".mg-box, .cab"))t.scrollTop=0;["_cls","_area","_fix"].some(e=>t.has(e))&&this.#ty(),t.has("_ask")&&this._ask&&this.renderRoot.querySelector(".ask .yes")?.focus(),t.has("_jrn")&&this._jrn&&this.renderRoot.querySelector(".jrn .x")?.focus()}#ty(){let t=this.renderRoot.querySelector('.signs [aria-pressed="true"]'),e=t?.parentElement;if(!t||!e)return;let a=t.getBoundingClientRect(),i=e.getBoundingClientRect();a.left<i.left?e.scrollLeft-=i.left-a.left+4:a.right>i.right&&(e.scrollLeft+=a.right-i.right+4)}#C=null;#H=[];#tf(){let t=[".main",".mg-box"].map(t=>this.renderRoot.querySelector(t));if(!t.every((t,e)=>t===this.#H[e]))for(let e of(this.#H=t,this.#C??=new ResizeObserver(()=>{this.#tw()}),this.#C.disconnect(),t))e&&this.#C.observe(e)}#tw(){let[t,e]=this.#H,a=this._area;if(!t?.clientWidth)return;let i={w:t.clientWidth,h:t.clientHeight},r=i.w>=1200,{w:s,h:o}=r?i:a?.wide?{w:0,h:0}:e?{w:e.clientWidth,h:e.clientHeight}:a??{w:0,h:0};a&&a.wide===r&&a.w===s&&a.h===o&&a.room.w===i.w&&a.room.h===i.h||(this._area={wide:r,w:s,h:o,room:i},a&&!(this._phone&&a.wide===r&&a.w===s)&&(this._card=null,this.#M.reset()))}#O=null;#A=null;#tk=new Set;#t$(t,e){e!==this.#A&&(this.#A=e,this.#O?.disconnect(),this.#O=new ResizeObserver(()=>{this._bagOpen&&t.isConnected&&this.#tv(t,!0)}),this.#O.observe(e))}#tv(t,e=!1){let a=t.gridEl,i=this.renderRoot.querySelector(".bagp");if(!a||!i)return;let r=[...a.children].filter(t=>t instanceof HTMLElement),s=r[0],o=r.find(t=>t.offsetTop>(s?.offsetTop??0));if(!s)return;this.#t$(t,s);let l=o?o.offsetTop-s.offsetTop:s.offsetHeight,n=getComputedStyle(a);if(e){if(this.#tk.has(l))return}else this.#tk.clear();this.#tk.add(l);let h=this._phone?this.renderRoot.querySelector(".board"):null,d=h?Math.round(innerHeight-h.getBoundingClientRect().top+8):0;i.style.setProperty("bottom",`${d}px`);let p=h?this.renderRoot.querySelector(".stagebox")?.getBoundingClientRect():void 0,g=p?.height===0,c=innerHeight<=480,m=Math.round(this._phone?Math.min(innerHeight*(g?1:.62),innerHeight-d-(g?0:p?.bottom??0)-4):Math.min(470,c?innerHeight-64:.6*innerHeight)),b=getComputedStyle(i);i.style.setProperty("max-height",`${m}px`);let x=m-(a.getBoundingClientRect().top-i.getBoundingClientRect().top)-(parseFloat(b.paddingBottom)||0)-(parseFloat(b.borderBottomWidth)||0),u=parseFloat(n.paddingTop)||0,f=Math.max(1,Math.floor((x-u)/l))*l-4+u;t.style.getPropertyValue("--bag-grid-h")!==`${f}px`&&t.style.setProperty("--bag-grid-h",`${f}px`)}#t_=null;#tM(){let t=this.#t_,e=this.#j;if(t&&t.items===this._items&&t.def===e)return t.goods;let a=this._items?y.j(e,Object.values(this._items)):[];return this.#t_={items:this._items,def:e,goods:a},a}#tq(t,e){let a=y.W(t),r=this.#U(t.id),s=this.#c.indexOf(t.id)+1;return{poor:a>e.view.coins?" poor":"",id:s,open:this._card?.from==="ware"&&this._card.id===s?"true":"false",say:`${t.name}: ${t9.g(a,this.#_.style)}${r?`, в корзине \xd7${r}`:""}`,label:(0,i.q)`<span class="wtag"><b>${t.name}</b><lg-coins short parts="2" .n=${a}></lg-coins></span>`,badge:r?(0,i.q)`<span class="inb" aria-hidden="true">×${r}</span>`:i.$}}#tF(t,e){let a=t?`worn:bean:${t.id}`:"",r=this._worn?.art[this.#_.style]?.[a]??this._worn?.art.legion?.[a];return r?(0,i.q)`<img class=${e} src=${`${t4.r()}${r}`} alt="" crossorigin="anonymous">`:i.$}#tz(t,e,a){if(!t)return i.$;let r=this.#tq(t,a);return(0,i.q)`<button type="button" class=${`ware ${e}${r.poor}`} data-r=${v.S(t.rarity)} data-drag="ware" data-id=${r.id} aria-expanded=${r.open} aria-label=${r.say}><span class="hit"></span>${r.badge}${r.label}</button>`}#tj(t){let e=this._area,a=this.#tb,i=this.#tM(),r=this.#tS(t),s=this.#tC;if(!e?.w||!a||!i.length)return null;if(s?.goods===i&&s.dept===r&&s.area===e)return s.plan;let o=a.plan(i,r,e.w,e.h);return this.#tC={goods:i,dept:r,area:e,plan:o},o}#tC=null;#tH(t){let e=this._area;return!e||this._phone?null:e.wide?this.#tj(t):function(t,e,a="right"){let i=W(e),r=O(Math.round(.37*t),340,400);return{counter:{x:"left"===a?28:t-r-28,w:r,y:i-Y(e)},floor:i}}(e.room.w,e.room.h,this.#tb.counterAt)}#tO(t,e,a,i){t.style.setProperty("--mg-lift",String(this.#tb.lift(j.I(this.#a).body)));let r=e?.counter,s=e&&this.#tA(e),o=r&&(({x:t,w:e},a,i)=>"left"===i?{x:t+e+26,w:a-t-e-40}:{x:14,w:t-40})(r,this._area?.room.w??0,this.#tb.counterAt),l=i&&this.#tb.flag?.(i);for(let[i,n]of Object.entries({left:r&&a,x:r?.x,w:r?.w,y:r?.y,bottom:e?.floor,"free-x":o?.x,"free-w":o?.w,"flag-x":r&&l?l.x-r.x:void 0,"flag-y":l?.y,"flag-h":l?.h,keeper:s?.height,shift:s?.shift,over:this._phone?Math.round(142*Math.max(0,this.#tb.reach(this.#_.style)-1)):void 0}))void 0===n?t.style.removeProperty(`--mg-${i}`):t.style.setProperty(`--mg-${i}`,`${n}px`)}#tA({counter:t}){return this.#tb.keeper(t,this._area?.room.w??0,this.#_.style)}#tS(t){return this.#tb.depts.find(t=>t.key===this._cls)?.key??this.#tb.deptFor(t.view.cls)}get #tB(){return!this.#tR||!this._phone&&innerHeight>480}get #tR(){return this._fix&&this.#j.repair}#tP(t){let e=this.#tb,a=this._area,s=this.#tH(t),o=a?.wide&&this.#tB?this.#tj(t):null;return e&&a&&s?(0,i.q)`${(0,r.T)(e.room(o??{mode:a.wide?"dept":"one",cabinets:[],counter:s.counter,floor:s.floor},a.room.w,a.room.h))}`:i.$}#tL(t){let e=this.#tj(t),a=this.#tS(t);return this.#c=this.#tM().flatMap(t=>t.items.map(t=>t.id)),(0,i.q)`<section class="hall" aria-label="Товары" ?inert=${this.#tR}>
      ${e?.mode==="all"?i.$:(0,i.q)`<div class="signs" role="group" aria-label=${this.#tb.deptsLabel}>${this.#tb.depts.map(e=>(0,i.q)`<button type="button" aria-pressed=${e.key===a?"true":"false"}
        @click=${()=>{this._cls=e.key,this._card=null}}>${e.name}${e.roles?.includes(t.view.cls)?(0,i.q)`<small>твой класс</small>`:i.$}</button>`)}</div>`}
      <div class="mg-box">${e?.cabinets.map(a=>this.#tV(a,e,t))}</div></section>`}#tV(t,e,a){let{w:o,h:l}=this._area,n=this.#tb,h=t.near?n.look.overhang:0,d=t.w-2*t.side,p=h+t.side,g=d/t.cols>115?15:14,c=(t,e,a,i,r={})=>(0,s.K)(s=>{if(s instanceof HTMLElement)for(let[o,l]of Object.entries({left:`${t}px`,top:`${e}px`,width:`${a}px`,height:`${i}px`,...r}))s.style.setProperty(o,l)}),m=[...t.rows.map((t,e)=>({t:t.sign,y:t.y0-27,low:e>0})),...t.glass.map(t=>({t:t.sign,y:0,low:!1}))].filter(t=>t.t),b=(t,e,r,s)=>{let o=this.#tq(t,a),{art:l,rail:h}=s,d="crate"===s.furniture,p=d?Math.round(.49*l):l,m=s.prop?s.y1-h-s.prop.feet:0,b=n.ground?p*(.5-1.12*(.5-n.ground(t.id))):0,x=e=>(0,i.q)`<lg-item-art item=${t.id} size=${p} ${e?c((l-p)/2+e[0]*l,l-p+e[1]*l,p,p):i.$}></lg-item-art>`;return(0,i.q)`<button type="button" class=${`ware shelfed${o.poor}`} ${c(e,s.y0,r,s.y1-s.y0,{"--art":`${l}px`,"--rail":`${h}px`,"--lift":`${m-b}px`,"--drop":`${b}px`,"--text":`${s.text??g}px`})}
        data-r=${v.S(t.rarity)} data-drag="ware" data-id=${o.id} aria-expanded=${o.open} aria-label=${o.say}><span class=${d?"ic heap":"ic"}>${d?tw.map(x):x()}</span>${o.badge}${o.label}</button>`},x=[n.eye(e,o),300*l/940];return(0,i.q)`<div class="cab" ?data-scroll=${"one"!==e.mode&&t.scroll} ${c(t.x-h,0,t.w+2*h,"one"===e.mode?t.h:e.floor)}><div class="cab-in" ${c(0,0,t.w+2*h,t.h)}>${(0,r.T)(function({x:t,w:e,top:a,h:i,side:r,rows:s,glass:o,near:l,alone:n},h,d,p=""){let g=t+e,c=Q(h),m=l?d.overhang:0,b=5*!!n,x=n?-2:m?10:s.length?0:d.eaves??0,u=n?-2:4*!!m,f=(e,a,i,s="")=>{let o=t+r,l=g-r,n=t=>{let[r,s]=c(t,i);return[Math.min(l,Math.max(o,r)),Math.min(a,Math.max(e,s))]},h=[o,e],d=[l,e],p=[l,a],m=[o,a],[b,x,u,f]=[n(h),n(d),n(p),n(m)];return X(`in${s}`,o,e,l,a)+G(`isd${s}`,h,b,f,m)+G(`isd${s}`,d,x,u,p)+G(`itop${s}`,h,d,x,b)+G(`ifl${s}`,m,p,u,f)+G(`ibk${s}`,b,x,u,f)},w=X("fr",t+b,a+16,g-b,i-2*!!n)+s.map(t=>f(t.y0,t.y1-t.rail,d.shelf)).join("");for(let[e,{y0:a,y1:l,base:h}]of(s.forEach((e,a)=>{let r=e.y1-e.rail,s=e.y1===i,o=s?b:6;w+=X("rail",t+o,r,g-o,e.y1-(s&&n?2:0))+X("gold",t+o,r,g-o,r+5)+(a&&e.sign?X("head",t-u,e.y0-24,g+u,e.y0-2):"")}),o.entries())){let o=h-(n&&h===i?2:0);w+=f(a,l,d.glass," lit")+X("lamp",t+r,a,g-r,a+7)+X("rail",t+b,l,g-b,o)+X("gold",t+b,l,g-b,l+7),s.length&&!e&&a-s.at(-1).y1>14&&(w+=X("gold",t+b,a-11,g-b,a-4))}return w+=p+X("cor",t-x,a,g+x,a+26)+X("gold",t-x,a+20,g+x,a+26),`<svg class="mg" viewBox="${t-m} 0 ${e+2*m} ${i}" aria-hidden="true">${w}</svg>`}(t,x,n.look,n.props?.(t,x)))}
      ${m.map(({t:e,y:a,low:r})=>(0,i.q)`<h3 class=${r?"mg-sign low":"mg-sign"} ${c(0,r?a:t.top-22,t.w+2*h,r?28:33)}><span>${e}</span></h3>`)}
      ${t.rows.map(t=>t.items.map((e,a)=>{let i=d/t.places;return b(e,p+(d-i*t.items.length)/2+a*i,i,t)}))}
      ${t.glass.map(t=>{let{set:e,item:s}=P(t,d),o=Math.min((t.y1-t.y0-n.look.air)/162,.92*e/100),l=t.base-t.y1,h=l/2+7,g=t.sets.length?{...t,y0:t.y1-t.art,y1:t.y1+h,rail:h}:{...t,y1:t.base,rail:l};return[t.sets.map((s,n)=>{var h,d;let g;return(0,i.q)`<div class="doll" ?data-tight=${t.tight} ${c(p+n*e,t.y0,e,t.base-t.y0,{"--unit":`${o}px`,"--base":`${l}px`,"--edge":"7px","--text":`${e<230?14:15}px`})}>
        <div class="fig">${(0,r.T)((h=t0[this.#_.style],d=`mannequin-${(s.helmet??s.armor)?.id}`,g="M36 116C24 120 17 130 19 143M84 116C96 120 103 130 101 143",`<svg class="mg-fig" viewBox="-30 -30 180 200" aria-hidden="true"><defs><clipPath id="${d}"><path d="${h}"></path></clipPath></defs>
    <path class="st2" d="M14 171V178C14 186 106 186 106 178V171Z"></path><path class="st2g" d="M14 176C14 184 106 184 106 176"></path><ellipse class="st1" cx="60" cy="170" rx="46" ry="8"></ellipse>
    <path class="armo" d="${g}"></path><path class="armi" d="${g}"></path><circle class="hnd" cx="19" cy="146" r="7"></circle><circle class="hnd" cx="101" cy="146" r="7"></circle>
    <path class="bdo" d="${h}"></path><g clip-path="url(#${d})"><path class="bd" d="${h}"></path><path class="sh" d="M70 60C86 90 84 140 74 176H110V60Z"></path><path class="li" d="M36 160C34 130 36 108 44 94"></path>
    <path class="seam" d="M60 78C64 96 64 140 60 168M30 108C44 115 76 115 90 108"></path><path class="btn" d="M60 122h.1"></path></g></svg>`))}${this.#tF(s.armor,"wa")}${this.#tF(s.helmet,"wh")}</div>${this.#tz(s.helmet,"h",a)}${this.#tz(s.armor,"a",a)}</div>`}),t.items.map((a,i)=>b(a,p+e*t.sets.length+i*s,s,g))]})}
      ${(0,r.T)(n.fronts?.(t)??"")}
      ${t.glass.map(t=>{var e,a;let s;return(0,i.q)`<div class="pane" ${c(p,t.y0,d,t.y1-t.y0)}>${(0,r.T)((e=t.y1-t.y0,a=n.look,s=.38*e,`<svg class="mg-shine" viewBox="0 0 ${d} ${e}" aria-hidden="true">${a.shine(d).map(([t,a])=>G("shine",[t,0],[t+a,0],[t+a-s,e],[t-s,e])).join("")}</svg>`))}</div>`})}</div></div>`}#tE(t,e){let a=(0,i.q)`<lg-hero-art size=${t} .hero=${e}></lg-hero-art>`,r=this.#j.keeperHolds,o=this._worn,l=this.#_.style,{body:n,skin:h}=j.I(this.#a),d=(o?.anchors[l]?.battle?.[n]??o?.anchors.legion?.battle?.[n])?.hand,p=`fist:battle:${n}:${h}`,g=o?.art[l]?.[p]??o?.art.legion?.[p];if(!r||!o||!d)return a;let[c,m,b,x]=o.view,u=Math.round(.26*t),{tilt:f,over:w}=this.#tb.holds?.(l)??{tilt:0,over:!1},v=f*Math.PI/180,y=.39*u,k=(0,i.q)`<lg-item-art class="held" aria-hidden="true" item=${r} size=${u} ${(0,s.K)(e=>{e instanceof HTMLElement&&(e.style.setProperty("left",`${(d[0]-c)/b*t+y*Math.sin(v)-u/2}px`),e.style.setProperty("top",`${(d[1]-m)/x*(t*x/b)-y*Math.cos(v)-u/2}px`))})}></lg-item-art>`;return w&&g?(0,i.q)`${a}${k}<img class="fist" src=${`${t4.r()}${g}`} alt="" crossorigin="anonymous">`:(0,i.q)`${k}${a}`}#tZ(t){let e=this.#j.keeper;if(!e)return i.$;let a={key:this.#a,nick:e,gear:Object.fromEntries(Object.entries(this.#j.keeperGear??{}).map(([t,e])=>[t,{item:e}]))},r=this.#tH(t),s=r?Math.round(.9*this.#tA(r).height):142;return(0,i.q)`<div class="keeper"><p class="sr" role="status">${this._said?`${e}: ${this._said}`:""}</p>
      <div class=${`bubble${this._say?"":" off"}`} aria-hidden="true"><small>${e}</small>${this._say||this.#s}</div>
      <div class=${`who ${this.#r%2?"a":"b"}`}>${this.#tE(s,a)}</div></div>`}#tT(t){let e=this._last?(0,i.q)`<p class=${this._lastBad?"last bad":"last"} role="status">${this._last}</p>`:i.$;if(this.#tR)return this.#tK(t);if(this._phone&&!this._cartOpen)return this.#tY(t,e);if(this._bagOpen){let a=this.#to(t),{total:r}=_(a),s=$(a),o=this._busy||this._wait;return(0,i.q)`<div class="board sell"><h3>Продажа${this._phone?this.#tW():(0,i.q)`<small>${this.#j.keeper??""} купит</small>`}</h3>
        ${a.length?(0,i.q)`<ul class="rows">${a.map(({it:t,b:e,n:a,price:r})=>(0,i.q)`<li><button type="button" class="line" data-r=${v.S(e.rarity)} data-drag="sell" data-id=${t.id}
            aria-label=${t.n>1?`${e.name}: ${a} из ${t.n}, изменить`:`${e.name}: не продавать`}><span class="ic"><lg-item-art item=${t.item} size="36" .enh=${t.enh}></lg-item-art></span>
            <span class="nm">${e.name}${a>1?(0,i.q)` <small>×${a}</small>`:i.$}</span><lg-coins short .n=${r}></lg-coins></button></li>`)}</ul>
          <div class="go"><div class="sum"><span>Итого</span><lg-coins short .n=${r}></lg-coins></div>
          ${this._sellAsk?(0,i.q)`<button class="btn warn" type="button" ?disabled=${o} @click=${t=>{t.detail>1||performance.now()-this.#g<400||this.#tg()}}>Точно? Продать</button>`:(0,i.q)`<button class="btn" type="button" ?disabled=${o} @click=${()=>{this._busy||(s?(this._sellAsk=!0,this.#g=performance.now(),this.#Y("askRare")):this.#tg())}}>Продать за <lg-coins short .n=${r}></lg-coins></button>`}</div>
          ${s?(0,i.q)`<p class="why">Есть редкая или заточенная - со вторым нажатием</p>`:i.$}`:(0,i.q)`<p class="empty">Перетащи сюда вещь из сумки или нажми на неё - продашь</p>`}${e}</div>`}let a=this.#J(),r=a.reduce((t,e)=>t+e.price,0),s=r>t.view.coins,o=a.reduce((t,e)=>t+e.n,0),l=t.bag.size-t.bag.used<this.#X(this._basket,t);return(0,i.q)`<div class="board"><h3>Корзина${this._phone?this.#tW():a.length?(0,i.q)`<small>вещей: ${o}</small>`:i.$}</h3>
      ${a.length?(0,i.q)`<ul class="rows">${a.map((t,e)=>(0,i.q)`<li><button type="button" class="line" data-r=${v.S(t.b.rarity)} data-drag="basket" data-id=${e+1}
          aria-label=${`${t.b.name}: убрать из корзины`}><span class="ic"><lg-item-art item=${t.item} size="36"></lg-item-art></span>
          <span class="nm">${t.b.name}${t.n>1?(0,i.q)` <small>×${t.n}</small>`:i.$}</span><lg-coins short .n=${t.price}></lg-coins></button></li>`)}</ul>
        <div class="go"><div class="sum"><span>Итого</span><lg-coins short .n=${r}></lg-coins></div>
        <button class="btn" type="button" ?disabled=${s||l||this._busy||this._wait} @click=${t=>{this.#ti(this._basket.map(t=>({...t})),"cart",t.currentTarget)}}>Купить</button></div>
        ${s?(0,i.q)`<p class="why bad">${M}</p>`:l?(0,i.q)`<p class="why bad">${q}</p>`:i.$}`:(0,i.q)`<p class="empty">Нажми на вещь - покажу, что она даёт</p>`}${e}</div>`}#tW(){return(0,i.q)`<button class="fold" type="button" aria-expanded="true" @click=${()=>{this._cartOpen=!1}}>Свернуть</button>`}#tY(t,e){let a=()=>{this._cartOpen=!0},r=this._busy||this._wait;if(this._bagOpen){let s=this.#to(t),{total:o}=_(s),l=$(s),n=s.reduce((t,e)=>t+e.n,0);return(0,i.q)`<div class="board mini"><div class="go"><button class="sumline" type="button" aria-expanded="false" @click=${a}>
          ${n?(0,i.q)`<span>Продажа: ${n}</span><lg-coins short .n=${o}></lg-coins>`:(0,i.q)`<span class="hint">Нажми на вещь в сумке - продашь</span>`}</button>
        ${!n?i.$:this._sellAsk?(0,i.q)`<button class="btn warn" type="button" ?disabled=${r} @click=${t=>{t.detail>1||performance.now()-this.#g<400||this.#tg()}}>Точно?</button>`:(0,i.q)`<button class="btn" type="button" ?disabled=${r} @click=${()=>{this._busy||(l?(this._sellAsk=!0,this.#g=performance.now(),this.#Y("askRare")):this.#tg())}}>Продать</button>`}</div>${e}</div>`}let s=this.#J(),o=s.reduce((t,e)=>t+e.price,0),l=s.reduce((t,e)=>t+e.n,0),n=o>t.view.coins||t.bag.size-t.bag.used<this.#X(this._basket,t);return(0,i.q)`<div class="board mini"><div class="go"><button class="sumline" type="button" aria-expanded="false" @click=${a}>
        ${l?(0,i.q)`<span>Корзина: ${l}</span><lg-coins short .n=${o}></lg-coins>`:(0,i.q)`<span class="hint">Корзина пуста - нажми на вещь</span>`}</button>
      ${l?(0,i.q)`<button class="btn" type="button" ?disabled=${n||r} @click=${t=>{this.#ti(this._basket.map(t=>({...t})),"cart",t.currentTarget)}}>Купить</button>`:i.$}</div>
      ${n&&l?(0,i.q)`<p class="why bad">${o>t.view.coins?M:q}</p>`:i.$}${e}</div>`}#tD(t){return(0,i.q)`<aside class="side" aria-label="Прилавок"><div class="stagebox">${this._phone?i.$:(0,i.q)`<div class="banner">${(0,r.T)(ta())}<lg-icon set="ui" name="logo"></lg-icon></div>`}${this.#tZ(t)}</div>
      <div class="counter">${this.#tN()}${this.#tT(t)}</div></aside>`}#tN(){let t=this.#j;return t.repair||t.journal?(0,i.q)`<div class="tools">
      ${t.repair?(0,i.q)`<button class="key" type="button" aria-pressed=${this._fix?"true":"false"} @click=${()=>{this.#T()}}>Починка</button>`:i.$}
      ${t.journal?(0,i.q)`<button class="key" type="button" aria-haspopup="dialog" @click=${t=>{this.#E(t.currentTarget)}}>Журнал</button>`:i.$}</div>`:i.$}#tJ(t){return(0,i.q)`<span class="dbar" aria-hidden="true"><i ${(0,s.K)(e=>{e instanceof HTMLElement&&(e.style.transform=`scaleX(${t/100})`)})}></i></span>`}#tU(t){let e=this.#Z(t),a=this._busy||this._wait;return(0,i.q)`<section class="fix" aria-label="Починка">
      <h4 class="plate">Починка${e.length?(0,i.q)`<small>вещей: ${e.length}</small>`:i.$}</h4>
      ${e.length?(0,i.q)`<ul class="fixl">${e.map(({it:e,b:r,dur:s,price:o})=>{let l=s<=30,n=`${r.name}${e.enh>0?` +${e.enh}`:""}`;return(0,i.q)`<li class="frow" data-r=${v.S(r.rarity)}>
            <button type="button" class="ic" data-drag="rep" data-id=${e.id} aria-label=${`${n}: подробнее`}><lg-item-art item=${e.item} size=${this._phone?42:76} .enh=${e.enh}></lg-item-art></button>
            <span class="tx"><b class="nm">${n}</b><span class="wh">${"worn"===e.place?"Надета":"В сумке"}</span>
              <span class=${l?"dur low":"dur"}>${this.#tJ(s)}<b>${s}%</b></span></span>
            <span class="go"><lg-coins short .n=${o}></lg-coins>
              <button class="btn" type="button" ?disabled=${a||o>t.view.coins} aria-label=${`Починить: ${n}`} @click=${()=>{this.#W([{it:e,b:r,dur:s,price:o}])}}>Починить</button></span></li>`})}</ul>`:(0,i.q)`<p class="empty">Чинить нечего - всё снаряжение целое</p>`}
      <div class="fixf"><button class="btn ghost" type="button" @click=${()=>{this.#T(!1)}}>К товару</button></div></section>`}#tK(t){let e=this.#Z(t),a=e.reduce((t,e)=>t+e.price,0),r=this._busy||this._wait,s=a>t.view.coins,o=this._fixLast?(0,i.q)`<p class=${this._fixLast===M?"last bad":"last"} role="status">${this._fixLast}</p>`:i.$,l=(0,i.q)`<button class="btn" type="button" ?disabled=${r||s||!e.length} @click=${()=>{this.#W(e)}}>${this._phone?"Починить всё":(0,i.q)`Починить всё за <lg-coins short .n=${a}></lg-coins>`}</button>`;return this._phone?(0,i.q)`<div class="board mini fixb"><div class="go">${e.length?(0,i.q)`<div class="fixsum"><span>Починка: ${e.length}</span><lg-coins short .n=${a}></lg-coins></div>${l}`:(0,i.q)`<div class="fixsum"><span>Починка</span>Всё целое</div>`}</div>${s?(0,i.q)`<p class="why bad">${M}</p>`:i.$}${o}</div>`:(0,i.q)`<div class="board fixb"><h3>Починка${e.length?(0,i.q)`<small>вещей: ${e.length}</small>`:i.$}</h3>
      ${e.length?(0,i.q)`<p class="fixnote">Кузнец чинит надетое и вещи из сумки - до 100%. Цена - у каждой вещи</p>
          <div class="go"><div class="sum"><span>Всё сразу</span><lg-coins short .n=${a}></lg-coins></div>${l}</div>
          ${s?(0,i.q)`<p class="why bad">${M}</p>`:i.$}`:(0,i.q)`<p class="empty">Всё снаряжение целое</p>`}${o}</div>`}#tI(){if(!this._jrn)return i.$;let t=()=>{this.#y()};return(0,i.q)`<div class="veil" @click=${e=>{e.target===e.currentTarget&&t()}}>
      <div class="jrn" role="dialog" aria-modal="true" aria-label=${this.#j.journal} @keydown=${t=>{this.#tG(t,".jrn button")}}>
        <div class="jh"><h3>${this.#j.journal}</h3><button class="x" type="button" aria-label="Закрыть журнал" @click=${t}><lg-icon name="close"></lg-icon></button></div>
        ${this._log?(0,i.q)`<lg-shop-journal heading="" empty=${this.#j.repair?"Пока ничего - купи, продай или почини что-нибудь":"Пока ничего - купи или продай что-нибудь"}
          .rows=${this.#t()} now=${Date.now()}></lg-shop-journal>`:this._logBad?(0,i.q)`<p class="why bad" role="alert">Журнал не загрузился - открой его ещё раз</p>`:(0,i.q)`<p class="sub">Загрузка…</p>`}</div></div>`}#tX(t){let e={},a={};for(let t of this._sell)e[t.id]=t.n;for(let e of t.bag.items){let t="bag"===e.place?m.P(e.item):void 0;t&&y.F(e.item)&&(a[e.id]=y.r(t,e.dur))}return(0,i.q)`<section class="bagp" ?data-open=${this._bagOpen} aria-label="Сумка" ?inert=${!this._bagOpen}>
      <div class="bh"><p>${this._phone?"Нажми на вещь - положишь на прилавок":"Перетащи вещь на прилавок или нажми на неё - продашь"}. Надетое не продаётся</p>
        <button class="x" type="button" aria-label="Закрыть сумку" @click=${()=>{this._bagOpen=!1}}><lg-icon name="close"></lg-icon></button></div>
      <lg-hero-bag simple scroll compact part-mark part-short="прод." away-text="в продаже" .bag=${t.bag} .away=${e} .prices=${a}
        @lg-item-pick=${t=>{t.stopPropagation()}}></lg-hero-bag></section>`}#tQ(){return(0,i.q)`<button class=${this._phone?"key btn ghost bagbtn":"key"} type="button" aria-pressed=${this._bagOpen?"true":"false"}
      @click=${()=>{this._bagOpen=!this._bagOpen,this._sellAsk=!1,this._last="",this._bagOpen&&(this._fix=!1)}}>${this._bagOpen?"Закрыть сумку":this._phone?"Сумка - продать вещи":"Продать из сумки"}</button>`}#t0(t){let e=this._ask;if(!e)return i.$;let a=1===e.lines.length&&1===e.lines[0].n,r=t=>`${m.P(t.item)?.name??t.item}${t.n>1?` \xd7${t.n}`:""}`;return(0,i.q)`<div class="veil" @click=${t=>{t.target===t.currentTarget&&this.#v()}}>
      <div class="ask" role="alertdialog" aria-modal="true" aria-label="Купить?" @keydown=${t=>{this.#tG(t,".ask button")}}><h3>Купить?</h3>
        ${a?(0,i.q)`<p>${r(e.lines[0])}</p>`:(0,i.q)`<ul class="items">${e.lines.map(t=>{let e=m.P(t.item);return(0,i.q)`<li><span>${r(t)}</span><lg-coins short .n=${e?y.W(e)*t.n:0}></lg-coins></li>`})}</ul>`}
        <span class="price">${a?"Цена":"Итого"}: <lg-coins short .n=${e.total}></lg-coins></span>
        <p>Останется: <lg-coins short .n=${t.view.coins-e.total}></lg-coins></p>
        <div class="yn"><button class="btn yes" type="button" @click=${()=>{this.#tr()}}>Да</button><button class="btn ghost" type="button" @click=${()=>{this.#v()}}>Нет</button></div></div></div>`}#tG(t,e){if("Tab"!==t.key)return;let a=[...this.renderRoot.querySelectorAll(e)],i=a.indexOf(this.renderRoot instanceof ShadowRoot?this.renderRoot.activeElement:null);t.preventDefault(),a[(i+(t.shiftKey?-1:1)+a.length)%a.length]?.focus()}#t1(t){let e=this._qty,a=e?t.bag.items.find(t=>t.id===e.id&&"bag"===t.place):void 0,r=a?m.P(a.item):void 0;if(!e||!a||!r)return i.$;let s=this.#tl(a.id),o=e.edit?a.n:a.n-s;return(0,i.q)`<lg-shop-qty item=${a.item} tid=${a.id} name=${r.name} max=${o} value=${e.edit?s:o} .price=${y.r(r,a.dur)}
      heading="Сколько продать?" ok="На прилавок" ?removable=${e.edit}
      @lg-qty-ok=${t=>{t.stopPropagation(),this.#td(a.id,e.edit?t.detail.n:s+t.detail.n),this._qty=null}}
      @lg-qty-remove=${t=>{t.stopPropagation(),this.#td(a.id,0),this._qty=null}}
      @lg-qty-cancel=${t=>{t.stopPropagation(),this._qty=null}}></lg-shop-qty>`}#t2(t){let e=this._bq,a=e?m.P(e.item):void 0;if(!e||!a)return i.$;let r=this.#U(e.item),s="buy"===e.mode?Math.max(1,e.can??this.#Q(e.item,t)):"edit"===e.mode?Math.max(99,r):99,o=()=>{let t=this._bq?.from;this._bq=null,this.updateComplete.then(()=>{t?.isConnected&&t.focus({preventScroll:!0})})},l={buy:["Сколько купить?","Купить"],cart:["Сколько в корзину?","В корзину"],edit:["Сколько в корзине?","Готово"]}[e.mode];return(0,i.q)`<lg-shop-qty item=${e.item} name=${a.name} max=${s} value=${"edit"===e.mode?r:1} .price=${y.W(a)}
      heading=${l[0]} ok=${l[1]} ?removable=${"edit"===e.mode} cap=${"buy"===e.mode?"Можно купить":"Не больше"} all=${"buy"===e.mode?"Сколько можно":"Максимум"}
      @lg-qty-ok=${t=>{t.stopPropagation();let a=t.detail.n,i=e.from;("buy"!==e.mode||this.#D())&&(this._bq=null,"buy"===e.mode?(this.#ti([{item:e.item,n:a}],"card",i),this._ask?this.#tr():i?.isConnected&&i.focus({preventScroll:!0})):(this.#G(e.item,"edit"===e.mode?a:r+a),i?.isConnected&&i.focus({preventScroll:!0})))}}
      @lg-qty-remove=${t=>{t.stopPropagation(),this.#G(e.item,0),this._bq=null}}
      @lg-qty-cancel=${t=>{t.stopPropagation(),o()}}></lg-shop-qty>`}#t4(t){var e,a;let r=this._card,s=r?.from==="ware"?m.P(r.entry.item):void 0,o=r?.from==="rep"?this.#Z(t).find(t=>t.it.id===r.id):void 0,l=r?this.menu(r.id,r.from).filter(t=>"info"!==t.act).map(t=>({id:t.act,label:t.label})):[],n=s?(e=t.view.coins,a=y.D(t.bag.items,s.id,1,s.stack)?t.bag.size-t.bag.used:1,y.W(s)>e?M:a<=0?q:""):o&&o.price>t.view.coins?M:"";return(0,i.q)`<lg-item-card ?open=${!!r} ?sheet=${!!r?.sheet} ?busy=${this.busy()} ch=${this.ch} .entry=${r?.entry??null} .anchor=${r?.pin??null} .acts=${l}
      .price=${s?y.W(s):o?o.price:null} price-label=${o?"Починка":"Цена"} note=${n} .bounds=${r?.bounds??null} side=${r?.side??""}
      @lg-card-close=${t=>{t.stopPropagation();let e=this._card?.anchor;this._card=null,e?.isConnected&&e.focus()}}
      @lg-item-act=${t=>{t.stopPropagation();let e=this._card;e&&this.choose(t.detail.cmd,e.id,e.from,e.anchor)}}></lg-item-card>`}render(){if(!this.open)return i.$;let t=this.#F.data,e=y.c(this.#j,this.#_.style);return(0,i.q)`<div class="room" data-hall=${this.#j.hall} ?data-desk=${!this._phone} ?data-wide=${!!this._area?.wide} role="dialog" aria-modal="true" aria-label=${e}
      ${(0,s.K)(e=>{e instanceof HTMLElement&&this.#tO(e,t?this.#tH(t):null,t&&this._area?.wide&&this.#tj(t)?.cabinets[0]?.x||14,t&&this._area?.wide&&!this._phone?this.#tj(t):null)})}>
      <div class="bar"><div class="sign"><lg-icon set="ui" name="logo"></lg-icon>${e}${e!==this.#j.name?(0,i.q)`<small>${this.#j.name}</small>`:i.$}</div>
        ${t?(0,i.q)`<div class="wallet" title="Монеты"><span class="lb">У тебя</span><lg-coins short .n=${t.view.coins}></lg-coins></div>${this._phone?i.$:this.#tQ()}`:i.$}
        ${this._phone?(0,i.q)`<button class="key out" type="button" aria-label="Выйти" @click=${()=>{this.#k()}}><lg-icon name="close"></lg-icon></button>`:(0,i.q)`<button class="key" type="button" @click=${()=>{this.#k()}}>Выйти</button>`}</div>
      ${t?(0,i.q)`<div class="main">${this.#tD(t)}${this.#tP(t)}${this.#tB?this.#tL(t):i.$}${this.#tR?this.#tU(t):i.$}</div>${this._phone?this.#tQ():i.$}
          ${this.#tX(t)}${this.#t0(t)}${this.#t1(t)}${this.#t2(t)}${this.#tI()}${this.#t4(t)}${this.#M.render()}`:(0,i.q)`<div class="state">${p.C(this.#F)}</div>`}
      ${this._wait?(0,i.q)`<p class="toast" role="status">${this.#j.approach}</p>`:i.$}
      ${this._toast?(0,i.q)`<p class="toast" role="alert">${this._toast}</p>`:i.$}</div>`}}customElements.get("lg-shop-room")||customElements.define("lg-shop-room",er)},OY(t,e,a){var i=a("K"),r=a("jC"),s=a("tGU");a("PP"),a("U9");class o extends r.o{static properties={item:{type:String},tid:{type:Number},name:{type:String},max:{type:Number},value:{type:Number},price:{type:Number},heading:{type:String},ok:{type:String},removable:{type:Boolean},free:{type:Boolean},cap:{type:String},all:{type:String},_v:{state:!0}};static styles=[r.o.styles,i.A`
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
  `];constructor(){super(),this.item="",this.tid=0,this.name="",this.max=1,this.value=1,this.price=0,this.heading="Сколько?",this.ok="Готово",this.removable=!1,this.free=!1,this.cap="В стопке",this.all="Всё",this._v=1}get #t6(){return+!this.removable}willUpdate(t){(t.has("value")||t.has("max"))&&(this._v=s.x(String(this.value),this.max,this.#t6))}firstUpdated(){let t=this.renderRoot.querySelector("input");t?.focus(),t?.select()}#t8(t){this._v=Math.min(this.max,Math.max(this.#t6,t));let e=this.renderRoot.querySelector("input");e&&(e.value=String(this._v))}#t5(t){let e=t.target,a=s.x(e.value,this.max,this.#t6);this._v=a,null!==a&&e.value!==String(a)&&(e.value=String(a))}#t3(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}#t7(){null!==this._v&&this.#t3("lg-qty-ok",{n:this._v})}#t9=t=>{"Escape"===t.key?(t.stopPropagation(),t.preventDefault(),this.#t3("lg-qty-cancel")):"Enter"===t.key&&"INPUT"===t.target.tagName&&(t.preventDefault(),this.#t7())};render(){let t=this._v,e=(e,a)=>(0,i.q)`<button type="button" aria-label=${`${a} ${Math.abs(e)}`}
      ?disabled=${null===t||(e<0?t<=this.#t6:t>=this.max)} @click=${()=>{this.#t8((t??0)+e)}}>${e>0?`+${e}`:`-${-e}`}</button>`;return(0,i.q)`<div class="back" @click=${()=>{this.#t3("lg-qty-cancel")}}></div>
      <div class="box" role="dialog" aria-modal="true" aria-labelledby="h" @keydown=${this.#t9}>
        <h3 id="h">${this.heading}</h3>
        <div class="it"><span class="ic" data-drag=${this.tid?"qty":i.$} data-id=${this.tid||i.$}><lg-item-art item=${this.item} size="52"></lg-item-art></span><span><b>${this.name}</b><small>${this.cap}: ${this.max}</small></span></div>
        <div class="num">${e(-5,"Меньше на")}${e(-1,"Меньше на")}
          <input type="number" inputmode="numeric" min=${this.#t6} max=${this.max} step="1" .value=${String(t??"")} aria-label="Сколько" @input=${t=>{this.#t5(t)}}>
          ${e(1,"Больше на")}${e(5,"Больше на")}</div>
        <button class="all" type="button" @click=${()=>{this.#t8(this.max)}}>${this.all} (${this.max})</button>
        ${this.free?i.$:(0,i.q)`<div class="tot"><span>${t?`${t} шт. за`:"Итого"}</span><lg-coins short .n=${(t??0)*this.price}></lg-coins></div>`}
        <div class="acts">
          <button class="btn" type="button" ?disabled=${null===t||0===t&&!this.removable} @click=${()=>{0===t?this.#t3("lg-qty-remove"):this.#t7()}}>${0===t?"Убрать":this.ok}</button>
          ${this.removable?(0,i.q)`<button class="btn bad" type="button" @click=${()=>{this.#t3("lg-qty-remove")}}>Убрать</button>`:i.$}
          <button class="btn ghost" type="button" @click=${()=>{this.#t3("lg-qty-cancel")}}>Отмена</button>
        </div>
      </div>`}}customElements.get("lg-shop-qty")||customElements.define("lg-shop-qty",o)}}]);