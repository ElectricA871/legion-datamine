"use strict";(globalThis.rspackChunklegion_build||=[]).push([[8988],{uU(t,a,e){e.r(a),e.d(a,{LGArenaWindow:()=>t$});var r=e("K"),i=e("jC"),n=e("Y"),s=e("c"),o=e("I0"),l=e("bV"),p=e("AY");let d=["colosseum","glade","winter","desert","night"];var c=e("i");let g=t=>"object"!=typeof t||null===t||Array.isArray(t)?{}:t,h=t=>Array.isArray(t)?t:[],x=(t,a=0)=>"number"==typeof t&&Number.isFinite(t)?t:a,m=(t,a="")=>"string"==typeof t?t:a,w=t=>"string"==typeof t?t:"number"==typeof t&&Number.isFinite(t)?String(t):"",u=t=>"string"==typeof t&&t?t:null,b=t=>{let a=g(t);return{coins:x(a.coins),items:h(a.items).map(t=>{let a=g(t);return{id:m(a.id),n:x(a.n)}})}};function v(t){let a=g(t),e=x(a.key,0/0);if(!Number.isFinite(e))return null;let r=Object.entries(g(a.gear)).map(([t,a])=>{let e=g(a);return{slot:t,item:m(e.item),enh:x(e.enh)}}).filter(t=>t.item);return{key:e,nick:m(a.nick,"без имени"),cls:m(a.cls,"recruit"),level:Math.max(1,x(a.level,1)),lead:!0===a.lead,look:a.look??null,style:"string"==typeof a.style?a.style:null,gear:a.gear??null,worn:r,card:function(t){if(!t||"object"!=typeof t)return null;let a=g(t),e=g(a.stats),r={};for(let[t,a]of Object.entries(e))"number"==typeof a&&Number.isFinite(a)&&(r[t]=a);return{power:x(a.power),stats:r,ab:h(a.ab).map(t=>{let a=g(t);return{id:m(a.id),slot:m(a.slot),name:m(a.name),icon:m(a.icon),text:m(a.text)}})}}(a.card)}}let f=t=>h(t).map(v).filter(t=>null!==t);function $(t){let a,e,r=g(t),i=g(r.me),n=g(i.today),s=g(i.refresh),o=g(i.squad),l=g(r.week),p=g(r.rules),c=i.squad?{id:x(o.id),lead:x(o.lead),tag:u(o.tag),members:f(o.members),power:x(o.power),full:!0===o.full}:null;return{me:{hero:!0===i.hero,canBots:!0===i.canBots,bots:x(i.bots),key:x(i.key),nick:m(i.nick),level:Math.max(1,x(i.level,1)),cls:m(i.cls,"recruit"),look:i.look??null,rating:x(i.rating,1e3),place:"number"==typeof i.place?i.place:null,today:{left:x(n.left),max:x(n.max,5),price:x(n.price),buy:x(n.buy),wins:x(n.wins),got:h(n.got).filter(t=>"number"==typeof t),resetAt:x(n.resetAt)},refresh:{left:x(s.left),free:x(s.free,3),price:x(s.price)},canAttack:!0===i.canAttack,why:m(i.why),squad:c,def:5===(a=h(i.def)).length?a.map(t=>"number"==typeof t&&Number.isFinite(t)?t:null):null,invites:h(i.invites).map(t=>{let a=g(t);return{sq:x(a.sq),from:m(a.from),tag:u(a.tag),n:x(a.n),power:x(a.power),at:x(a.at),until:x(a.until),team:f(a.team)}}),newDef:x(i.newDef)},loc:(e=r.loc,d.includes(e))?r.loc:"colosseum",offers:h(r.offers).map(t=>{let a=g(t);return{key:x(a.key),lead:m(a.lead,"без имени"),tag:u(a.tag),rating:x(a.rating),win:x(a.win),lose:x(a.lose),power:x(a.power),test:!0===a.test,def:h(a.def).slice(0,5).map(v)}}),week:r.week?{endAt:x(l.endAt),last:!0===l.last,me:l.me?{place:x(g(l.me).place),pts:x(g(l.me).pts)}:null,est:l.est?b(l.est):null,list:h(l.list).map(t=>{let a=g(t);return{place:x(a.place),name:m(a.name),tag:u(a.tag),pts:x(a.pts),power:x(a.power),team:f(a.team)}}),prizes:h(l.prizes).map(b)}:null,mine:h(r.mine).map(t=>{let a=g(t);return{id:w(a.id),side:"def"===a.side?"def":"atk",win:!0===a.win,d:x(a.d),sq:m(a.sq),tag:u(a.tag),at:x(a.at),test:!0===a.test}}),rules:{minLevel:x(p.minLevel,5),steps:h(p.steps).map(t=>{let a=g(t);return{wins:x(a.wins),coins:x(a.coins),spheres:x(a.spheres)}})}}}let y=t=>{let a=g(t);return{place:x(a.place),name:m(a.name),tag:u(a.tag),pts:x(a.pts),power:x(a.power),team:f(a.team),prize:b(a.prize)}};function k(t){let a=g(t);return{w:"prev"===a.w?"prev":"cur",endAt:x(a.endAt),from:x(a.from),count:x(a.count),given:!0===a.given,rows:h(a.rows).map(y),me:a.me?y(a.me):null}}function q(t){let a=g(t);return{wins:x(a.wins),losses:x(a.losses),isNew:x(a.isNew),rows:h(a.rows).map(t=>{let a=g(t);return{id:w(a.id),side:"def"===a.side?"def":"atk",win:!0===a.win,d:x(a.d),sq:m(a.sq),tag:u(a.tag),at:x(a.at),test:!0===a.test,team:f(a.team),isNew:!0===a.isNew,revenge:!0===a.revenge}})}}let _=t=>{let a=g(t);return{name:m(a.name),tag:u(a.tag),style:m(a.style,"legion"),team:f(a.team),hp:x(a.hp),hpMax:Math.max(1,x(a.hpMax,1))}};function z(t){let a=g(t),e=g(a.squad);return{squad:{tag:u(e.tag),lead:m(e.lead),members:f(e.members),power:x(e.power)},online:h(a.online).map(t=>{let a=g(t);return{key:x(a.key),nick:m(a.nick),cls:m(a.cls,"recruit"),level:x(a.level,1),power:x(a.power),st:m(a.st),asked:!0===a.asked}}),waiting:h(a.waiting).filter(t=>"string"==typeof t)}}let j=(t,a,e,r,i)=>c.a(`/api/arena/${a}?${new URLSearchParams({ch:t,...e})}`,r,i),M=(t,a,e=c.G)=>j(t,"invite",a?{q:a}:{},z,e);var A=e("P"),S=e("fi"),P=e("FN"),L=e("PM"),C=e("C");let O=t=>!!t&&"object"==typeof t&&!Array.isArray(t),R=C.l("локаций Арены",t=>O(t)&&Object.values(t).every(t=>O(t)&&"string"==typeof t.stage&&"string"==typeof t.field),()=>L.d("arena"),t=>`${L.r()}${t}`);var T=e("VE");let E=(t,a,e,r)=>{let i=Math.abs(t)%10,n=Math.abs(t)%100;return 1===i&&11!==n?a:i>=2&&i<=4&&(n<12||n>14)?e:r},D=t=>t>0?`+${t}`:t<0?`−${Math.abs(t)}`:"0";function X(t,a){let e=Math.max(0,Math.floor((a-t)/6e4));if(e<1)return"только что";if(e<60)return`${e} мин назад`;let r=Math.floor(e/60);if(r<24)return`${r} ч назад`;let i=Math.floor(r/24);return 1===i?"вчера":`${i} ${E(i,"день","дня","дней")} назад`}function U(t){let a=Math.max(0,Math.ceil(t/1e3)),e=Math.floor(a/86400),r=Math.floor(a%86400/3600),i=Math.floor(a%3600/60);return e?`${e} д ${r} ч`:`${r}:${String(i).padStart(2,"0")}:${String(a%60).padStart(2,"0")}`}let N=t=>"atk"===t.side?t.win?"Победа":"Поражение":t.win?"Отбились":"Не устояли";function F(t){let a=t.squad;if(!a)return[t.hero?{key:t.key,nick:t.nick,cls:t.cls,level:t.level,lead:!1,look:t.look,style:null,gear:null,worn:[],card:null}:null,null,null,null,null];let e=new Map(a.members.map(t=>[t.key,t]));if(t.def&&t.def.every(t=>null===t||e.has(t))&&a.members.every(a=>t.def?.includes(a.key)))return t.def.map(t=>null===t?null:e.get(t)??null);let r=e.get(a.lead)??a.members[0]??null;return[r,...a.members.filter(t=>t!==r),null,null,null,null].slice(0,5)}let B=r.A`
  :host { display: contents; --arena-dialog-r: var(--gw-r); }
  .dlg { --gw-r: var(--arena-dialog-r); }
  lg-window { padding: 0; --lg-win-w: 100%; --lg-win-h: 100%; --lg-win-max-h: none; --gw-r: 0px; --lg-win-pic-r: 640px; }   /* the style picture in the header (x-head) sits further left: the fights counter and «Купить бой» are on the right */
  /* Match the header edges to the content inside the frame and its side decorations. */
  @media (min-width: 900px) {
    lg-window {
      --arena-inset: max(calc(3% + 18.8px), calc(50% - 820px - var(--gw-win-dx, 0px)));
      --lg-win-head-pad: 14px var(--arena-inset) 10px;
    }
    .av-root { width: 94%; max-width: 1640px; margin-inline: auto; }
  }
  @media (min-width: 1900px) and (min-height: 1050px) {
    lg-window { zoom: 1.15; }
    /* Dialog drag distances and floating card positions use viewport pixels. */
    .ov, .hpop, .tip { zoom: calc(1 / 1.15); }
  }
  .av-root { position: relative; padding: 6px 0 4px; }
  h3 { display: flex; align-items: center; gap: 8px; margin: 0; font: var(--gw-hdw, 700) 18px/1.1 var(--gw-hd); color: var(--gw-title); -webkit-text-stroke-width: var(--gw-hd-stroke, 0); text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-hd-ls, normal); }   /* glyph outline: --gw-hd-stroke («Уга-Буги») */
  h3 lg-icon, .btn lg-icon { --lg-icon-size: 18px; flex: none; }
  .lab { font: 600 14px/1 var(--gw-tx); color: var(--gw-mute); letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; }
  .tag { text-decoration: none; color: var(--gw-ar-tag); font: inherit; font-size: max(.8em, 12px); }

  /* block card: frame, inner line (style handle --gw-card-line) */
  /* section: the «Герой» window section handles (frame, pattern, shadow, nails --gw-panel-frame) and the tape above it (--gw-sec-deco: block) */
  .sec { position: relative; border: var(--gw-panel-bw, 3px) solid var(--gw-panel-line, var(--gw-line)); border-radius: var(--gw-rc); background: var(--gw-panel-pat, none), var(--gw-card);
    box-shadow: var(--gw-panel-sh, none); outline: var(--gw-card-line); outline-offset: -7px; clip-path: var(--gw-panel-clip, none); }   /* chipped edge: --gw-panel-clip («Уга-Буги») */
  .sec::after { content: ""; position: absolute; inset: calc(var(--gw-panel-bw, 3px) * -1); z-index: 1; border-radius: var(--gw-rc); background: var(--gw-panel-frame, none); pointer-events: none; }
  .sec > .deco { display: var(--gw-sec-deco, none); position: absolute; top: var(--gw-deco-y, -18px); z-index: 9; --lg-icon-w: var(--gw-deco-w, 44px); --lg-icon-h: var(--gw-deco-h, 32px); pointer-events: none; }
  .sec > .deco.l { left: var(--gw-deco-x, 20px); rotate: var(--gw-deco-tilt, 0deg); }
  .sec > .deco.r { right: var(--gw-deco-x, 20px); transform: scaleX(-1); rotate: calc(var(--gw-deco-tilt, 0deg) * -1); }

  /* bold Arena labels and numbers (list nicks, points, score): font --gw-ar-bold («Легион» headings are a thin antiqua, unreadable for small bold labels);
     scene nick tags: --gw-ar-nm-font (the name as in «Уга-Буги»); empty - --gw-hd, --gw-bt */
  /* buttons: the shared .btn of the frame plus own variants */
  .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; white-space: nowrap; font-size: calc(14px + var(--gw-bt-up, 0px)); }
  .btn.cut { clip-path: var(--gw-ar-cut); padding: 0 28px; }
  /* «Атака»: style handles - pattern over the color («Обезьяны»: slanted stamp stripe), radius, outline, tilt, font */
  .btn.atk { width: 100%; min-height: calc(var(--gw-bh, 42px) + 4px); font-size: calc(17px + var(--gw-bt-up, 0px)); background: var(--gw-ar-atk-pat, none), var(--gw-ar-atk); color: var(--gw-ar-on-atk);
    border-radius: var(--gw-ar-atk-r, var(--gw-rb)); outline: var(--gw-ar-atk-out, var(--gw-btn-dash, none)); rotate: var(--gw-ar-atk-tilt, var(--gw-btn-tilt, 0deg));
    font-family: var(--gw-ar-atk-font, var(--gw-bt)); letter-spacing: var(--gw-ar-atk-ls, normal); text-transform: var(--gw-ar-atk-case, none); }
  .btn.inv { background: var(--gw-ar-btn-pat, none), var(--gw-ar-btn); color: var(--gw-ar-on-btn); }   /* button pattern: --gw-ar-btn-pat («Легион»: gold leaf) */
  .btn.armed { background: var(--gw-ar-atk) !important; color: var(--gw-ar-on-atk) !important; }
  .btn:disabled { background: var(--gw-ar-dis); color: var(--gw-on-ar-dis); border-color: var(--gw-ar-disl); cursor: default; transform: none; }
  .badge { min-width: 20px; height: 20px; padding: 0 5px; border-radius: 10px; background: var(--gw-badge); color: var(--gw-on-badge); font: 700 13px/20px var(--gw-tx); text-align: center; }
  .btn:focus-visible, .cupb:focus-visible, .cm:focus-visible, .defbtn:focus-visible, .jl li:focus-visible, .jrbig:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 2px; }

  /* header right: fights left and «Купить бой» */
  .hfl { display: flex; align-items: center; justify-content: flex-end; gap: 10px; }
  .hn { font: 800 26px/1 var(--gw-num, var(--gw-hd));   /* number font: --gw-num */ white-space: nowrap; color: var(--gw-ink); }
  .hn small { font: 600 14px/1 var(--gw-tx); color: var(--gw-mute); }
  .buy { min-height: 36px; font-size: calc(14px + var(--gw-bt-up, 0px)); background: var(--gw-ar-btn-pat, none), var(--gw-ar-btn); color: var(--gw-ar-on-btn); }
  .cn { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; } .cn > span { display: inline-flex; align-items: center; gap: 3px; } .cn lg-icon { --lg-icon-size: 16px; }

  /* top: left column | opponents */
  .wrow { display: grid; grid-template-columns: 341px minmax(0, 1fr); gap: 24px; align-items: stretch; }
  .wleft { display: flex; flex-direction: column; gap: 14px; }
  .wright { display: flex; flex-direction: column; min-width: 0; }

  /* «Топ арены» */
  .topa { padding: 14px 16px; }
  .tah { display: flex; align-items: center; gap: 10px; }
  .cupb { flex: none; padding: 4px; border: 0; border-radius: 12px; background: none; cursor: pointer; --lg-icon-size: 72px; --lg-icon-h: 82px; transition: transform .15s ease-out; }
  .cupb:hover { transform: translateY(-2px) scale(1.04); }
  .tah .big { display: block; font: 800 40px/1 var(--gw-num, var(--gw-hd)); color: var(--gw-title); margin: 3px 0 4px; font-variant-numeric: tabular-nums; }
  .sub2 { font-size: 14px; color: var(--gw-mute); } .sub2 b { color: var(--gw-ink); }
  .t3 { list-style: none; margin: 10px 0 0; padding: 0; display: grid; gap: 4px; }
  /* Arena list rows (top, journal, «Победа / Поражение»): the «ящичек» style handles - background and border (--gw-well, --gw-well-bd) */
  .t3 li { display: grid; grid-template-columns: 26px minmax(0, 1fr) auto; gap: 8px; align-items: center; padding: 4px 8px; border-radius: var(--gw-rt);
    border: var(--gw-well-bd, 0); background: var(--gw-well, var(--gw-soft)); font-size: 14px; }
  .t3 li.e0 { display: block; color: var(--gw-mute); }
  .t3 b { font: 700 13px/1.1 var(--gw-ar-bold, var(--gw-hd)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
  .t3 li > span:last-child { font: 700 13px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-mute); white-space: nowrap; }
  .pl { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; border: 1.5px solid rgba(0, 0, 0, .6); font: 800 12px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-on-ar-g); background: var(--gw-chip); }
  .pl.g1 { background: var(--gw-ar-g1); } .pl.g2 { background: var(--gw-ar-g2); } .pl.g3 { background: var(--gw-ar-g3); }
  .pl.plm { width: auto; min-width: 22px; padding: 0 4px; border-radius: 11px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); }
  .t3 li.gap { display: block; padding: 0; border: 0; background: none; text-align: center; color: var(--gw-mute); line-height: 8px; letter-spacing: .3em; }
  .t3 li.me { border: 1.5px solid var(--gw-acc); background: color-mix(in srgb, var(--gw-acc) 12%, var(--gw-card)); }
  .t3 li.me > span:last-child { color: var(--gw-title); }
  .t3 li.me em { margin-left: 4px; padding: 2px 5px 1px; border-radius: 2px; background: var(--gw-acc); color: var(--gw-on-acc); font: 700 12px/1.2 var(--gw-tx); font-style: normal; text-transform: uppercase; letter-spacing: .05em; vertical-align: 1px; }
  .prize2 { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 8px; margin-top: 10px; }
  .plab { font: 600 14px/1.2 var(--gw-tx); color: var(--gw-mute); white-space: nowrap; flex: none; }
  .pzg { display: inline-flex; align-items: center; gap: 9px; padding: 4px 10px 4px 6px; border-radius: var(--gw-rt); background: color-mix(in srgb, var(--gw-acc) 12%, var(--gw-card)); }
  .pi { display: inline-flex; align-items: center; gap: 5px; cursor: help; font: 800 13px/1 var(--gw-ar-bold, var(--gw-hd)); }
  .pi + .pi { padding-left: 9px; border-left: 1px solid color-mix(in srgb, var(--gw-acc) 35%, transparent); }
  .pi lg-item-art { width: 22px; height: 22px; }
  .tm { display: flex; align-items: center; gap: 6px; margin-top: 8px; padding-top: 8px; border-top: 1px solid var(--gw-sep); font-size: 14px; color: var(--gw-mute); --lg-icon-size: 15px; }
  .tm b { color: var(--gw-ink); font: 700 13px/1 var(--gw-ar-bold, var(--gw-hd)); font-variant-numeric: tabular-nums; }

  /* «Победы сегодня» */
  .wmini { padding: 14px 16px; }
  .dwh { display: flex; justify-content: space-between; align-items: baseline; }
  .dwn { font-size: 14px; color: var(--gw-mute); } .dwn b { font: 800 22px/1 var(--gw-num, var(--gw-hd)); color: var(--gw-title); }
  .bar5 { position: relative; height: 70px; margin: 8px 24px 0; }
  .b5t { position: absolute; left: 0; right: 0; top: 22px; height: 12px; border-radius: 6px; background: var(--gw-xpbg); border: 1.5px solid rgba(0, 0, 0, .6); overflow: hidden; }
  .b5t i { display: block; height: 100%; background: var(--gw-xp); border-radius: 6px; transform-origin: 0 50%; transform: scaleX(var(--p, 0)); transition: transform .4s ease-out; }
  .tk { position: absolute; top: 24px; left: calc(var(--at) * 1%); width: 2px; height: 9px; margin-left: -1px; background: rgba(0, 0, 0, .5); }
  .cm { position: absolute; top: -6px; left: calc(var(--at) * 1%); width: 54px; margin-left: -27px; display: flex; flex-direction: column; align-items: center; padding: 0; border: 0; background: none; cursor: pointer; --lg-icon-size: 50px; --lg-icon-h: 46px; }
  .cm small { font: 700 12px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-mute); }
  .cm.got small, .cm.rdy small { color: var(--gw-title); }
  .cm.lock lg-icon { opacity: .55; }
  .cm.next::before { content: ""; position: absolute; top: -4px; left: -3px; width: 60px; height: 56px; border-radius: 50%; border: 1.5px dashed var(--gw-ar-next); }
  .cm.next small { color: var(--gw-ar-next); }
  .cm.rdy lg-icon { animation: rdy .8s ease-in-out infinite alternate; }
  @keyframes rdy { from { transform: translateY(0); } to { transform: translateY(-3px); } }
  .chp { position: absolute; z-index: 8; top: 62px; left: calc(var(--at) * 1%); transform: translateX(-50%); width: max-content; max-width: 220px; padding: 8px 12px 10px; text-align: center;
    border: var(--gw-page-bd, 3px solid var(--gw-line)); border-radius: var(--gw-rc); background: var(--gw-card); color: var(--gw-ink); box-shadow: 0 8px 22px rgba(0, 0, 0, .35); font: 600 14px/1.35 var(--gw-tx); }
  .chp > b { display: block; font: 700 13px var(--gw-ar-bold, var(--gw-hd)); margin-bottom: 7px; } .chp small { display: block; margin-top: 6px; color: var(--gw-mute); font-size: 13px; }
  .chp .btn { margin-top: 8px; min-height: 36px; }
  .rw { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; justify-content: center; }
  .ri { position: relative; min-width: 38px; height: 38px; padding: 0 4px; border-radius: 8px; background: var(--gw-chip); display: grid; place-items: center; border: 2px solid var(--gw-sep); }
  .ri[data-r="rare"] { border-color: var(--gw-r-rare); }
  .ri lg-item-art { width: 30px; height: 30px; }
  .ri b { position: absolute; right: -6px; bottom: -6px; min-width: 18px; height: 18px; padding: 0 4px; border-radius: 9px; background: var(--gw-toast); color: var(--gw-on-toast); font: 800 12px/18px var(--gw-hd); text-align: center; }

  /* opponents */
  .sech { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; align-items: end; margin-bottom: 16px; }
  .sech h3 { font-size: 26px; gap: 10px; } .sech h3 lg-icon { --lg-icon-size: 26px; color: var(--gw-acc); }
  /* as wide as its text needs, at least one card: letters of a wide font are not cut */
  .sech > span { display: none; }
  .refresh { grid-column: 2 / -1; justify-self: end; min-width: calc(50% - 10px); min-height: var(--gw-bh, 38px); font-size: calc(13.5px + var(--gw-bt-up, 0px)); }
  .soon2 { padding: 3px 6px 2px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 700 13px/1 var(--gw-tx); }
  .offs { flex: 1; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin: 0; padding: 0; list-style: none; align-items: stretch; }
  .off { display: flex; flex-direction: column; padding: 14px 16px 16px; }
  .off .defw { flex: 1; display: flex; margin: var(--gw-ar-bleed, 0); }   /* --gw-ar-bleed: the picture goes to the card edges (minus the card padding), no frame in a frame */
  .off .scene { flex: 1; min-height: 260px; aspect-ratio: auto; }
  .offh { margin: 12px 0 0; text-align: center; } .offh b { font: 700 18px/1.1 var(--gw-ar-bold, var(--gw-hd)); }
  .dl { display: flex; justify-content: space-between; gap: 8px; margin: 12px 0; padding: 8px 12px; border-radius: var(--gw-rt); background: var(--gw-well, var(--gw-soft));
    border: var(--gw-well-bd, 1px solid var(--gw-sep)); font: 700 15px/1.2 var(--gw-tx); }
  .dl .w { color: var(--gw-ar-win); } .dl .l { color: var(--gw-ar-lose); }
  .off.ghost { opacity: .6; } .offnote { grid-column: 1 / -1; text-align: center; }
  .plate { display: inline-flex; align-items: center; gap: 8px; padding: 7px 16px; border: 3px solid var(--gw-line); border-radius: var(--gw-rb); background: var(--gw-card); color: var(--gw-title); font: 700 16px var(--gw-ar-bold, var(--gw-hd)); }

  /* scene: background of today's location, power plate, wedge of 5 (places 0 front, 1-2 middle, 3-4 back) */
  .defw { position: relative; }
  /* power plate: style handles («Обезьяны»: pine board with nails, like the title label) */
  .dpow { position: absolute; z-index: 7; left: 50%; top: 10px; transform: translateX(-50%); display: inline-flex; align-items: baseline; gap: 8px; padding: var(--gw-ar-pow-pad, 6px 14px 5px); border-radius: 3px;
    background: var(--gw-ar-pow, var(--gw-ar-plq)); color: var(--gw-on-ar-pow, var(--gw-on-ar-plq)); font: 600 14px/1 var(--gw-tx); box-shadow: 0 4px 12px rgba(0, 0, 0, .45); white-space: nowrap; }
  .dpow b { font: 800 22px/1 var(--gw-num, var(--gw-hd)); }
  .big .dpow { padding: var(--gw-ar-pow-pad, 8px 18px 7px); padding-block: 8px 7px; font-size: 15px; } .big .dpow b { font-size: 28px; }
  .scene { position: relative; display: block; width: 100%; border: var(--gw-ar-scene-bd, 2px solid rgba(0, 0, 0, .7)); border-radius: var(--gw-ar-scene-r, 6px); overflow: hidden; box-shadow: var(--gw-ar-scene-sh, 0 0 0 1.5px var(--gw-ar-frame), inset 0 0 30px rgba(0, 0, 0, .4));
    background: var(--gw-chip) center bottom / cover no-repeat; background-image: var(--bg, none); aspect-ratio: 384 / 250; container-type: size; }
  .mw { position: absolute; inset: 0; --u: min(calc(100cqw / 130), calc(100cqh / 85)); }
  .mh { position: absolute; left: calc(var(--x) * 1% - var(--k) * 15 * var(--u)); bottom: calc(var(--y) * 1%); --fw: calc(var(--k) * 30 * var(--u)); width: var(--fw); }
  button.mh { padding: 0; border: 0; background: none; color: inherit; cursor: pointer; }
  button.mh:hover .nm, button.mh:focus-visible .nm { outline: 2px solid var(--gw-acc); }
  .mh.p0 { --x: 52; --y: 9; --k: 1; z-index: 3; } .mh.p1 { --x: 34; --y: 24; --k: .84; z-index: 2; } .mh.p2 { --x: 69; --y: 26; --k: .84; z-index: 2; }
  .mh.p3 { --x: 17; --y: 36; --k: .72; z-index: 1; } .mh.p4 { --x: 85; --y: 38; --k: .72; z-index: 1; }
  /* figure: frame .f (width --fw, 120×170); the hero canvas is larger than the frame (as in the «Гильдия» window: 1.9 of the width, side and top margins cropped) */
  .f { position: relative; display: block; width: var(--fw); aspect-ratio: 120 / 170; }
  .f lg-hero-art { position: absolute; left: calc(var(--fw) * -0.456); top: calc(var(--fw) * -0.57);
    --lg-hero-w: calc(var(--fw) * 1.9) !important; --lg-hero-h: calc(var(--fw) * 2.111) !important; pointer-events: none; }
  .r .f lg-hero-art { transform: scaleX(-1); }
  /* nick tag font on the scene: --gw-ar-nm-font («Уга-Буги»: Rubik Mono One is too wide - Golos Text) */
  .nm { position: absolute; left: 50%; top: calc(100% - 6px); transform: translateX(-50%); display: flex; align-items: center; gap: 4px; max-width: 120px; width: max-content;
    padding: 3px 7px 2px 3px; border-radius: 2px; background: var(--gw-ar-nm, var(--gw-ar-plq)); color: var(--gw-on-ar-nm, var(--gw-on-ar-plq)); font: 700 var(--fs, 12px)/1 var(--gw-ar-nm-font, var(--gw-bt)); white-space: nowrap; z-index: 6; box-shadow: 0 2px 4px rgba(0, 0, 0, .45); }
  .nm b { flex: none; display: grid; place-items: center; min-width: 17px; height: 15px; padding: 0 3px; border-radius: 2px; background: var(--gw-ar-lv); color: var(--gw-on-ar-lv); font: 800 12px/1 var(--gw-ar-bold, var(--gw-hd)); }
  .nm.ld b { background: var(--gw-ar-ld, var(--gw-ar-g1)); color: var(--gw-on-ar-ld, var(--gw-on-ar-g)); }
  .nm span { overflow: hidden; text-overflow: ellipsis; }
  .nm.w2 { white-space: normal; max-width: 96px; --fs: 11px; } .nm.w2 span { line-height: 1.12; overflow-wrap: anywhere; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
  .mhe .f { display: grid; place-items: center; border: 3px dashed color-mix(in srgb, var(--gw-ar-empty, var(--gw-ar-plq)) 70%, transparent); border-radius: 14px; background: rgba(0, 0, 0, .18);
    font: 900 calc(var(--fw) * .4) var(--gw-hd); color: var(--gw-ar-empty, var(--gw-ar-plq)); }

  /* bottom: journal | defense | squad buttons */
  .cdef { display: grid; grid-template-columns: 320px minmax(0, 1fr) 280px; gap: 22px; align-items: stretch; padding: 18px; margin-top: 22px; }
  .mine { display: flex; flex-direction: column; gap: 10px; padding-right: 22px; border-right: 1px solid var(--gw-sep); min-width: 0; }
  .mine h3 { font-size: 16px; }
  .jl { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
  .jl li { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 8px; align-items: baseline; padding: 7px 10px; border-radius: var(--gw-rt);
    border: var(--gw-well-bd, 0); background: var(--gw-well, var(--gw-soft)); font-size: 14px; cursor: pointer; }
  .jl li.e0 { display: block; color: var(--gw-mute); cursor: default; }
  .jl li.ok { box-shadow: inset 3px 0 0 var(--gw-ar-win); } .jl li.bad { box-shadow: inset 3px 0 0 var(--gw-ar-lose); }
  .jl b { font: 700 13px/1 var(--gw-ar-bold, var(--gw-hd)); } .jl em { font: 800 13px/1 var(--gw-ar-bold, var(--gw-hd)); font-style: normal; }
  .jl li.ok b, .jl li.ok em { color: var(--gw-ar-win); } .jl li.bad b, .jl li.bad em { color: var(--gw-ar-lose); }
  .jl span { color: var(--gw-ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
  /* «Весь журнал»: style handles («Обезьяны»: the red «Выбросить» stamp of the «Герой» window - the same --gw-drop, --gw-drop-bd, --gw-drop-r) */
  .jrbig { display: inline-flex; align-items: center; gap: 12px; width: 100%; min-height: 46px; margin-top: auto; padding: 6px 18px 6px 14px; border-radius: var(--gw-ar-jr-r, var(--gw-rb));
    border: var(--gw-ar-jr-bd, 2px solid var(--gw-ar-tag)); background: var(--gw-ar-jr, color-mix(in srgb, var(--gw-ar-tag) 16%, var(--gw-card)));
    clip-path: var(--gw-cut, none); text-transform: var(--gw-bt-case, none); letter-spacing: var(--gw-bt-ls, normal);
    color: var(--gw-on-ar-jr, var(--gw-ink)); font: var(--gw-ar-jr-w, 700) calc(15px + var(--gw-bt-up, 0px))/1.15 var(--gw-bt); cursor: pointer; text-align: left; --lg-icon-size: 26px; }
  /* «Весь журнал» text, caption, icon and hover: handles («Чёртики»: linden tag, burned letters, burgundy); empty - the default look */
  .jrbig lg-icon { color: var(--gw-ar-jr-sub, var(--gw-ar-tag)); } .jrbig small { text-transform: none; letter-spacing: normal; font: 600 14px/1 var(--gw-tx); color: var(--gw-ar-jr-sub, var(--gw-ar-tag)); }
  .jrbig:hover { background: var(--gw-ar-jr-hov, color-mix(in srgb, var(--gw-ar-tag) 26%, var(--gw-card))); }
  .defbtn { display: block; cursor: pointer; min-width: 0; border-radius: 6px; }
  .defbtn .scene { height: 260px; aspect-ratio: auto; }
  .defbtn:hover .scene { box-shadow: 0 0 0 2px var(--gw-title), inset 0 0 30px rgba(0, 0, 0, .4); }
  .side { display: flex; flex-direction: column; gap: 10px; }
  .side h3 { margin-bottom: 6px; }
  .side .btn { width: 100%; }
  /* squad buttons and «Другие соперники» without fill: style handles («Обезьяны»: rectangular boards, no dashes or tilt) */
  .side .btn.ghost, .btn.ghost.refresh { border-radius: var(--gw-ar-ghost-r, var(--gw-rb)); outline: var(--gw-ar-ghost-out, var(--gw-btn-dash, none));
    rotate: var(--gw-ar-ghost-tilt, var(--gw-btn-tilt, 0deg)); box-shadow: var(--gw-ar-ghost-sh, var(--gw-bsh)); }
  .bots { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; padding-top: 8px; border-top: 1px dashed var(--gw-sep); }
  .bots .lab { grid-column: 1 / -1; } .bots .btn { min-height: 36px; font-size: 14px; }
  .side .leave { width: auto; align-self: flex-end; margin-top: auto; min-height: 34px; padding: 0 12px; font-size: 14px; color: var(--gw-mute); }

  /* hero card beside the hero (click on any hero): above everything, arrow towards the hero */
  .hpop { position: absolute; z-index: 40; box-sizing: border-box; width: 500px; padding: 12px 14px; border-radius: var(--gw-rc); border: 2px solid var(--gw-acc);
    background: var(--gw-pat), var(--gw-bg); box-shadow: 0 24px 60px rgba(0, 0, 0, .7); animation: popin .16s ease-out; }
  .hpop::before { content: ""; position: absolute; left: var(--ax, 50%); top: -12px; width: 22px; height: 22px; margin-left: -11px; background: var(--gw-bg);
    border-left: 2px solid var(--gw-acc); border-top: 2px solid var(--gw-acc); border-radius: 2px 0 0 0; transform: rotate(45deg); }
  .hpop.above::before { top: auto; bottom: -12px; transform: rotate(225deg); }
  @keyframes popin { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
  @media (max-width: 560px) { .hpop { width: calc(100% - 16px); left: 8px !important; } .hpop .hpb { grid-template-columns: 1fr; } }

  /* below level 5: the window is visible but covered by a translucent screen */
  .lockscr { position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; background: color-mix(in srgb, var(--gw-bg) 72%, transparent); border-radius: var(--gw-r); }
  .lockscr .plate { font-size: 19px; }
  .tip { position: absolute; z-index: 30; max-width: 250px; padding: 8px 11px; border-radius: var(--gw-rt); background: var(--gw-toast); color: var(--gw-on-toast); font: 500 14px/1.4 var(--gw-tx); box-shadow: 0 6px 18px rgba(0, 0, 0, .35); pointer-events: none; }
  .tip b { display: block; color: var(--gw-title); font: 700 13px var(--gw-ar-bold, var(--gw-hd)); margin-bottom: 2px; }
  /* .toast is shared: next/client/static/styles/base.ts */
  .note { padding: 40px 12px; text-align: center; color: var(--gw-mute); }

  /* narrow (up to 1300 px): the bottom row - journal and buttons under the scene */
  @media (max-width: 1299px) {
    .wrow { grid-template-columns: 300px minmax(0, 1fr); gap: 16px; }
    .cdef { grid-template-columns: minmax(0, 1fr) 260px; }
    .mine { grid-column: 1 / -1; grid-row: 2; padding-right: 0; border-right: 0; }
  }
  /* phone and tablet (up to 900 px): one column, opponents scroll sideways */
  @media (max-width: 899px) {
    .hfl .lab { display: none; } .hn { font-size: 20px; }
    .wrow { grid-template-columns: minmax(0, 1fr); }
    .sech { display: flex; flex-wrap: wrap; gap: 8px; } .sech h3 { font-size: 20px; } .refresh { width: 100%; }
    .offs { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; margin: 0 -20px; padding: 0 20px 8px; scrollbar-width: none; }
    .offs::-webkit-scrollbar { display: none; }
    .offs > li { flex: 0 0 84%; scroll-snap-align: center; }
    .off .scene { min-height: 0; aspect-ratio: 384 / 250; }
    .dl { font-size: 14px; padding: 7px 10px; }
    .cdef { grid-template-columns: 1fr; padding: 12px; }
    .defbtn .scene { height: auto; aspect-ratio: 384 / 250; }
    .mine { grid-row: auto; }
  }
  @media (prefers-reduced-motion: reduce) { .cm.rdy lg-icon { animation: none; } .b5t i, .cupb { transition: none; } }
`;var K=e("ak"),V=e("lA");let Y=[...V.m,...V.i],G=["helmet","armor","trinket"],J=["weapon","shield"],W=t=>K.d[t]??t;function H(t,a,e=5,i=""){return(0,r.q)`<span class=${`shelf ${i}`}>${Array.from({length:e},(e,i)=>{let n=a[i];return n?(0,r.q)`<button type="button" class=${`zh${n.lead?" ld":""}`} title=${n.nick} @click=${a=>{t.pop(a,n)}}>${t.fig(n)}${t.nmOf(n)}</button>`:(0,r.q)`<span class="zh ze" aria-hidden="true"><i>+</i></span>`})}</span>`}function I(t,a,e){let i=a.worn.find(t=>t.slot===e);return i?(0,r.q)`<span class="rds" tabindex="0" @pointerenter=${a=>{t.itemTip(a,i)}} @pointerleave=${a=>{t.itemTip(a,null)}}
    @focus=${a=>{t.itemTip(a,i)}} @blur=${a=>{t.itemTip(a,null)}}><lg-item-art item=${i.item} size="30"></lg-item-art><small>${V.h[e]??e}</small></span>`:(0,r.q)`<span class="rds emp"><i>+</i><small>${V.h[e]??e}</small></span>`}function Q(t,a,e={}){let i=a.card;return(0,r.q)`<div class=${`hpb${!1===e.stats?" nost":""}`}><div><div class="rd3">
      <div class="rdsl">${G.map(e=>I(t,a,e))}</div>
      <div class="hpmid"><div class="hpid"><b>${a.nick}</b><span class="rtags"><span>${W(a.cls)}</span><span>${a.level} ур.</span>${i?(0,r.q)`<span class="hpw">Сила ${Math.round(i.power)}</span>`:r.$}${e.tag??r.$}</span></div>
        <div class="rdfig">${t.fig(a)}</div></div>
      <div class="rdsl">${J.map(e=>I(t,a,e))}</div>
    </div>${!i?.ab.length?(0,r.q)`<div class="hsk"><span class="mute">Навыков Арены нет</span></div>`:(0,r.q)`<div class="hsk">${i.ab.map(t=>(0,r.q)`<span class="rsk tipx" tabindex="0" aria-label=${`${t.name}: ${t.text}`}><i>${t.icon}</i><span>${t.name}</span>
    <span class="rtip" role="tooltip"><b>${t.name}</b>${"ult"===t.slot?(0,r.q)`<em>ульта</em>`:r.$}${t.text}</span></span>`)}</div>`}</div>${!1===e.stats?r.$:(0,r.q)`<div class="hpst">${Y.map(a=>(0,r.q)`<span class=${`hps st-${a.key}`} tabindex="0" @pointerenter=${e=>{t.statTip(e,a.key)}}
    @pointerleave=${a=>{t.statTip(a,null)}}><small>${a.ru}</small><b>${i?V.K(a.key,i.stats[a.key]??0):"-"}</b></span>`)}</div>`}</div>`}function Z(t,a,e){return(0,r.q)`<div class="rcmp">${Y.map(i=>{let n=a?.card?.stats[i.key],s=e?.card?.stats[i.key],o=(t,a)=>void 0!==t&&void 0!==a&&t>a?"up":"";return(0,r.q)`<span class=${`rcr st-${i.key}`} tabindex="0" @pointerenter=${a=>{t.statTip(a,i.key)}} @pointerleave=${a=>{t.statTip(a,null)}}>
      <b class=${o(n,s)}>${void 0===n?"-":V.K(i.key,n)}</b><small>${i.ru}</small><b class=${o(s,n)}>${void 0===s?"-":V.K(i.key,s)}</b></span>`})}</div>`}function tt(t,a,e=r.$,i=""){return(0,r.q)`<div class="dh"><h2 class="lbl" id=${i||r.$}>${t}</h2><span class="sp"></span>${e}
    <button class="xb" type="button" aria-label="Закрыть" @click=${a}><lg-icon name="close"></lg-icon></button></div>`}let ta=r.A`
  /* overlay window: full Arena window height, dimming beneath */
  .ov { position: absolute; inset: calc(var(--gw-bw) * -1); z-index: 30; display: grid; grid-template-columns: minmax(0, 1fr); place-items: stretch center; border-radius: var(--gw-r); background: color-mix(in srgb, var(--gw-xpbg) 78%, transparent); animation: ovin .18s ease-out; }
  .ov.c { place-items: center; padding: 24px; }
  .ov.under > .dlg { visibility: hidden; }
  @keyframes ovin { from { opacity: 0; } to { opacity: 1; } }
  .dlg { position: relative; box-sizing: border-box; width: min(1160px, 100%); height: 100%; display: flex; flex-direction: column; padding: 18px 30px 24px; overflow: hidden;
    background: var(--gw-dlg, var(--gw-pat), var(--gw-bg)); color: var(--gw-ink); border: var(--gw-bw) solid var(--gw-line); border-radius: var(--gw-r); box-shadow: var(--gw-sh);
    outline: var(--gw-win-outline); outline-offset: var(--gw-win-outline-offset); animation: dlgin .22s ease-out; }
  .ov.c > .dlg { height: auto; max-height: 100%; }
  @keyframes dlgin { from { transform: translateY(10px) scale(.98); opacity: 0; } to { transform: none; opacity: 1; } }
  .dh { display: flex; align-items: center; gap: 14px; flex: none; }
  .dh .sp { flex: 1; }
  .lbl { position: relative; margin: 0; padding: var(--gw-lbl-pad, var(--gw-label-pad, 0)); border-radius: var(--gw-label-r, 0); background: var(--gw-label, none); color: var(--gw-on-label, var(--gw-title));
    box-shadow: var(--gw-label-sh, none); transform: rotate(var(--gw-label-tilt, 0deg)); font: var(--gw-hdw, 700) var(--gw-lbl-fs, var(--gw-h2, 22px))/1.2 var(--gw-hd); white-space: nowrap;
    -webkit-text-stroke-width: var(--gw-h2-stroke, 0); text-shadow: var(--gw-h2-shadow, var(--gw-label-tsh, none)); text-transform: var(--gw-label-case, none); letter-spacing: var(--gw-label-ls, normal); }   /* label glyphs: finger lettering («Уга-Буги»), «Легион» label letters - as in <lg-window> */
  .lbl::before { content: ""; position: absolute; top: -9px; left: 50%; width: 34px; height: 16px; margin-left: -17px; background: var(--gw-clip, none); border-radius: 4px 4px 2px 2px; box-shadow: var(--gw-clip-sh, none); }
  .xb { flex: none; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; cursor: pointer; --lg-icon-size: 22px;
    background: var(--gw-x); color: var(--gw-on-x); border: var(--gw-x-bw, 3px) solid var(--gw-x-line, var(--gw-wline)); border-radius: var(--gw-x-r, var(--gw-rb)); }
  .dsub { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin: 12px 0; padding-bottom: 10px; border-bottom: 2px solid var(--gw-acc); font-size: 14px; color: var(--gw-mute); flex: none; }
  .dsub b { color: var(--gw-ink); } .dsub .dot { opacity: .6; } .dsub .ok { color: var(--gw-ar-win); } .dsub .bad { color: var(--gw-ar-lose); } .dsub .nw b { color: var(--gw-ar-tag); }
  .dsub lg-icon { --lg-icon-size: 16px; color: var(--gw-acc); }
  .dbody { flex: 1; min-height: 0; overflow: auto; padding-right: 4px; }
  .mute { color: var(--gw-mute); }
  .tabs2 { display: inline-flex; gap: var(--gw-sw-gap, 0px); border: var(--gw-sw-bd, 1.5px solid var(--gw-line)); border-radius: var(--gw-rt); overflow: hidden; }
  .tabs2 button { height: var(--gw-bh, 40px); padding: 0 18px; border: 0; background: var(--gw-tab-pat, none), var(--gw-tab); clip-path: var(--gw-cut, none); color: var(--gw-on-tab); font: var(--gw-tabs2-w, 600) calc(13.5px + var(--gw-bt-up, 0px))/1 var(--gw-bt); text-transform: var(--gw-bt-case, none); letter-spacing: var(--gw-bt-ls, normal); cursor: pointer; }
  .tabs2 button + button { border-left: var(--gw-sw-bd, 1px solid var(--gw-line)); }
  .tabs2 button[aria-selected="true"] { background: var(--gw-sel-pat, var(--gw-tab-pat, none)), var(--gw-sel); color: var(--gw-on-sel); }   /* --gw-sel-pat: gold of the selected tab («Легион») */
  .tabs2 button { clip-path: var(--gw-tab-clip, none); }   /* tab shape - a style handle */
  .tabs2 button[aria-selected="true"] { background: var(--gw-tab-sel, var(--gw-sel-pat, var(--gw-tab-pat, none))), var(--gw-sel); }   /* selected tab background: --gw-tab-sel («Уга-Буги») */
  .tabs2 button:disabled { color: var(--gw-mute); cursor: default; }
  .tabs2 .soon { margin-left: 6px; padding: 2px 5px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 700 12px/1 var(--gw-tx); }

  /* heroes shelf */
  .shelf { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; align-items: end; padding: 6px 12px 0; --fw: 46px;
    background: linear-gradient(180deg, transparent 72%, color-mix(in srgb, var(--gw-acc) 18%, transparent) 72%, color-mix(in srgb, var(--gw-acc) 10%, transparent));
    border-bottom: 3px solid color-mix(in srgb, var(--gw-acc) 45%, transparent); }
  .zh { position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px; min-width: 0; padding: 0 0 6px; border: 0; background: none; cursor: pointer; color: inherit; }
  .zh.ld { --fw: 54px; }
  .shelf .nm, .ivsq .nm { font-family: var(--gw-tx); }   /* narrow cells: display fonts did not fit six letters */
  .zh .nm { position: relative; left: auto; top: auto; transform: none; max-width: 100%; margin-top: -4px; }
  .zh:hover .nm, .zh:focus-visible .nm { outline: 2px solid var(--gw-acc); }
  .ze { cursor: default; } .ze i { display: grid; place-items: center; width: 34px; height: 34px; margin-bottom: 14px; border: 2px dashed var(--gw-sep); border-radius: 50%; color: var(--gw-mute); font: 700 18px/1 var(--gw-ar-bold, var(--gw-hd)); font-style: normal; }

  /* hero card */
  .hpb { display: grid; grid-template-columns: minmax(0, 1fr) 176px; gap: 12px; }
  .hpb.nost { grid-template-columns: minmax(0, 1fr); }
  .hpb > div:first-child { align-self: center; min-width: 0; }
  .rd3 { display: grid; grid-template-columns: 54px minmax(0, 1fr) 54px; gap: 6px; align-items: center; }
  .rdsl { display: grid; gap: 6px; align-content: center; }
  .rds { display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 5px 2px 4px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-line); background: var(--gw-xpbg); cursor: help; }
  .rds:hover, .rds:focus-visible { border-color: var(--gw-acc); }
  .rds lg-item-art { width: 30px; height: 30px; }
  .rds small { font: 600 12px/1 var(--gw-tx); color: var(--gw-mute); }
  .rds.emp { border-style: dashed; opacity: .55; cursor: default; } .rds.emp i { display: grid; place-items: center; width: 30px; height: 30px; font: 700 18px/1 var(--gw-ar-bold, var(--gw-hd)); font-style: normal; color: var(--gw-mute); }
  .hpmid { display: flex; flex-direction: column; align-items: center; min-width: 0; }
  .hpid { text-align: center; max-width: 100%; }
  .hpid b { display: block; font: 700 16px/1.15 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-title); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .rtags { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; margin-top: 4px; }
  .rtags span { padding: 3px 6px 2px; border-radius: 2px; background: var(--gw-chip); font: 600 13px/1 var(--gw-tx); color: var(--gw-ink); }
  .rtags .hpw { background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font-weight: 700; }
  .rdfig { display: grid; place-items: end center; width: 100%; min-height: 120px; --fw: 70px;
    background: radial-gradient(ellipse 60% 18% at 50% 92%, color-mix(in srgb, var(--gw-acc) 30%, transparent), transparent 70%), radial-gradient(ellipse 50% 50% at 50% 45%, color-mix(in srgb, var(--gw-title) 10%, transparent), transparent 70%); }
  .hsk { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
  .rsk { position: relative; display: inline-flex; flex-direction: column; align-items: center; gap: 4px; max-width: 110px; font: 600 14px/1.2 var(--gw-tx); text-align: center; cursor: help; }
  .rsk > i { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 12px; border: 1.5px solid var(--gw-line); background: var(--gw-xpbg); font-style: normal; font-size: 18px; }
  .rsk:hover > i, .rsk:focus-visible > i { border-color: var(--gw-acc); }
  .rtip { position: absolute; z-index: 5; left: 50%; bottom: calc(100% + 8px); width: 240px; transform: translateX(-50%); padding: 9px 11px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-acc);
    background: var(--gw-card); color: var(--gw-ink); font: 500 14px/1.4 var(--gw-tx); text-align: left; box-shadow: 0 10px 24px rgba(0, 0, 0, .55); opacity: 0; pointer-events: none; transition: opacity .12s; }
  .rtip b { display: block; margin-bottom: 4px; font: 700 13px/1.2 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-title); }
  .rtip em { display: inline-block; margin: 0 0 4px; padding: 1px 5px; border-radius: 2px; background: var(--gw-chip); font: 700 12px/1.3 var(--gw-tx); font-style: normal; text-transform: uppercase; }
  .tipx:hover .rtip, .tipx:focus-visible .rtip { opacity: 1; }
  .hpst { display: grid; gap: 3px; align-content: start; }
  .hps { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 4px 9px; border-radius: var(--gw-rt); background: var(--gw-xpbg); box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--c) 70%, transparent); cursor: help; }
  .hps small { font: 600 13px/1 var(--gw-tx); color: var(--gw-mute); } .hps b { font: 800 13px/1 var(--gw-ar-bold, var(--gw-hd)); }
  .st-hp { --c: var(--gw-st-hp); } .st-atk { --c: var(--gw-st-atk); } .st-mag { --c: var(--gw-st-mag); } .st-def { --c: var(--gw-st-def); } .st-crit { --c: var(--gw-st-crit); }
  .st-critDmg { --c: var(--gw-st-critdmg); } .st-dodge { --c: var(--gw-st-dodge); } .st-pierce { --c: var(--gw-st-pierce); } .st-healPow { --c: var(--gw-st-healpow); }
  .st-luck { --c: var(--gw-st-luck); } .st-resist { --c: var(--gw-st-resist); }

  /* two-hero comparison */
  .rcmp { display: grid; gap: 3px; align-content: start; }
  .rcr { display: grid; grid-template-columns: 64px minmax(0, 1fr) 64px; align-items: center; gap: 6px; padding: 4px 8px; border-radius: var(--gw-rt); background: var(--gw-xpbg);
    box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--c) 70%, transparent); cursor: help; }
  .rcr small { text-align: center; font: 600 13px/1 var(--gw-tx); color: var(--gw-mute); }
  .rcr b { font: 800 14px/1 var(--gw-ar-bold, var(--gw-hd)); } .rcr b:last-child { text-align: right; } .rcr b.up { color: var(--gw-ar-win); }
`,te={enchant_sphere:"Сфера сохранения",aurus_seal_5:"Печать Ауруса 5"},tr=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];function ti(t,a){return(0,r.q)`${a.items.map(t=>(0,r.q)`<span class="pi" title=${te[t.id]??t.id}><lg-item-art item=${t.id} size="22"></lg-item-art><b>×${t.n}</b></span>`)}
    ${a.coins?(0,r.q)`<span class="pi" title="Монеты">${t.cn(a.coins,!0)}</span>`:r.$}`}function tn(t,a,e){return(0,r.q)`<li class=${`zr${e?" me":""}${a.place<=3?` zm${a.place}`:""}`}><span class="zflag"><b>${a.place}</b></span>
    <span class="zinfo"><b>${t.sq(a.name,a.tag)}</b>${e?(0,r.q)`<em>твой</em>`:r.$}<span class="zrw" title=${`Награда за ${a.place} место - каждому герою`}><small>награда</small><span class="zri">${ti(t,a.prize)}</span></span></span>
    ${H(t,a.team)}<span class="zpt"><b>${a.pts}</b><small>очков</small></span></li>`}let ts=r.A`
  .rating .lbl { font-size: 26px; }
  .rtb { display: flex; flex-direction: column; gap: 10px; }
  .ztop { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; align-items: stretch; flex: none; }
  .zm1 { --m: var(--gw-ar-g1); } .zm2 { --m: var(--gw-ar-g2); } .zm3 { --m: var(--gw-ar-g3); }
  .zc { position: relative; isolation: isolate; display: flex; flex-direction: column; border-radius: var(--gw-rc); border: 3px solid var(--m); overflow: hidden;
    background: linear-gradient(180deg, color-mix(in srgb, var(--m) 38%, var(--gw-card)) 0, color-mix(in srgb, var(--m) 16%, var(--gw-card)) 45%, color-mix(in srgb, var(--m) 10%, var(--gw-card)) 100%);
    box-shadow: inset 0 4px 0 var(--m), 0 8px 22px color-mix(in srgb, var(--m) 18%, transparent); }
  .zc.zm2 { order: 1; } .zc.zm1 { order: 2; } .zc.zm3 { order: 3; }
  .zch { display: flex; align-items: flex-start; gap: 10px; padding: 14px 14px 0; --lg-icon-size: 46px; }
  .zc.zm1 .zch { padding-top: 18px; --lg-icon-size: 54px; }
  .zcn { flex: 1; min-width: 0; }
  .zcn small { display: table; margin-bottom: 6px; padding: 3px 6px 2px; border-radius: 2px; background: var(--m); color: var(--gw-on-ar-g); font: 700 13px/1 var(--gw-tx); text-transform: uppercase; letter-spacing: .08em; }
  .zcn b { font: 700 18px/1.15 var(--gw-ar-bold, var(--gw-hd)); } .zc.zm1 .zcn b { font-size: 20px; }
  .zcpz { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin-top: 6px; }
  .zgot { font-size: 13px; font-weight: 700; color: var(--gw-ar-win); }
  .zcp { text-align: right; } .zcp b { display: block; font: 800 26px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--m); } .zc.zm1 .zcp b { font-size: 30px; }
  .zcp small, .zpt small { font-size: 13px; color: var(--gw-mute); }
  .pi { display: inline-flex; align-items: center; gap: 5px; font: 800 13px/1 var(--gw-ar-bold, var(--gw-hd)); cursor: help; }
  .pi lg-item-art { width: 22px; height: 22px; }
  /* wedge on the podium card: the leader in front, centered */
  .wedge5 { position: relative; flex: 1; min-height: 160px; margin-top: 2px; --fw: 44px;
    background: linear-gradient(180deg, color-mix(in srgb, var(--m) 10%, transparent), transparent 55%, color-mix(in srgb, var(--m) 34%, transparent) 72%, color-mix(in srgb, var(--m) 18%, transparent));
    border-bottom: 3px solid var(--m); }
  .wq { position: absolute; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; padding: 0; border: 0; background: none; cursor: pointer; color: inherit; }
  .wq.ld { --fw: 52px; }
  .wq .nm { position: relative; left: auto; top: auto; transform: none; margin-top: -4px; }
  .wq:hover .nm { outline: 2px solid var(--gw-acc); }
  .wq.q3 { left: 13%; bottom: 52px; } .wq.q1 { left: 31%; bottom: 30px; z-index: 1; } .wq.q0 { left: 50%; bottom: 6px; z-index: 2; } .wq.q2 { left: 69%; bottom: 30px; z-index: 1; } .wq.q4 { left: 87%; bottom: 52px; }
  /* list: place 4 and below */
  .zl { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
  .zr { position: relative; display: grid; grid-template-columns: 58px 210px minmax(0, 1fr) 100px; align-items: stretch; min-height: 96px; border-radius: var(--gw-rc);
    border: 1.5px solid var(--gw-line); background: var(--gw-soft); overflow: hidden; isolation: isolate; }
  .zr .shelf { --fw: 50px; gap: 22px; padding: 8px 18px 0; } .zr .shelf .zh.ld { --fw: 58px; }
  .zr.me { position: sticky; bottom: 0; z-index: 2; border: 2px solid var(--gw-acc); background: color-mix(in srgb, var(--gw-acc) 12%, var(--gw-card)); box-shadow: 0 -10px 18px rgba(0, 0, 0, .6); }
  .zflag { display: grid; place-items: center; background: var(--gw-chip); border-right: 1.5px solid var(--gw-line); clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 86%, 0 100%); }
  .zflag b { font: 800 22px/1 var(--gw-ar-bold, var(--gw-hd)); margin-top: -8px; }
  .zr.me .zflag { background: var(--gw-ar-plq); } .zr.me .zflag b { color: var(--gw-on-ar-plq); }
  .zinfo { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; padding: 12px 16px; min-width: 0; }
  .zinfo > b { font: 700 17px/1.2 var(--gw-ar-bold, var(--gw-hd)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
  .zinfo em { padding: 2px 6px 1px; border-radius: 2px; background: var(--gw-acc); color: var(--gw-on-acc); font: 700 12px/1.2 var(--gw-tx); font-style: normal; text-transform: uppercase; }
  .zrw { display: flex; flex-direction: column; gap: 4px; cursor: help; } .zrw small { font: 600 13px/1 var(--gw-tx); color: var(--gw-mute); text-transform: uppercase; letter-spacing: .06em; }
  .zri { display: flex; gap: 14px; }
  .zpt { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border-left: 1px solid var(--gw-sep); }
  .zpt b { font: 800 26px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-title); }
  .zgap { text-align: center; color: var(--gw-mute); letter-spacing: .3em; line-height: 12px; }
  @media (max-width: 899px) {
    .ztop { grid-template-columns: 1fr; } .zc.zm1 { order: 0; }
    .zr { grid-template-columns: 46px minmax(0, 1fr) 70px; } .zr .shelf { grid-column: 1 / -1; grid-row: 2; gap: 6px; padding: 6px; }
  }
`;function to(t,a,e,i,n,s){let o=Math.max(0,Math.min(100,a.hp/a.hpMax*100));return(0,r.q)`<div class=${`rps${s?" rr2":""}`}><div class="rpsh"><b>${t.sq(a.name,a.tag)}</b><small>${e}</small></div>
    <div class="rpw">${a.team.slice(0,5).map((a,e)=>(0,r.q)`<button type="button" class=${`wq q${e}${a.lead?" ld":""}${i===e?" sel":""}`} title=${a.nick} @click=${()=>{n(e)}}>${t.fig(a)}${t.nmOf(a)}</button>`)}</div>
    <div class="rhp"><span class="rhl">Осталось ХП</span><span class="rhb"><i data-p=${o/100}></i></span><b>${a.hp} <small>/ ${a.hpMax}</small></b></div></div>`}function tl(t,a,e,i,n,s=!1){let o=a[e];return(0,r.q)`<div class=${`rpc${n?" rr2":""}`}><div class="rpcn"><button type="button" class="ib2" aria-label="Предыдущий герой" @click=${()=>{i(-1)}}>‹</button>
      <span class="rpct">${n?"соперник":s?"отряд":"твой отряд"} · ${e+1} из ${a.length}</span><button type="button" class="ib2" aria-label="Следующий герой" @click=${()=>{i(1)}}>›</button></div>
    ${o?Q(t,o,{stats:!1}):r.$}</div>`}let tp=[{id:"world",name:"Мир",sub:"все игроки всех каналов",icon:"🌐"},{id:"channel",name:"Канал",sub:"чат канала этой страницы",icon:"💬"},{id:"guild",name:"Гильдия",sub:"чат твоей гильдии",icon:"🛡"}],td=r.A`
  .jl3 { list-style: none; margin: 0; display: flex; flex-direction: column; gap: 8px; }
  .jr2 { flex: none; display: grid; grid-template-columns: 230px minmax(0, 1fr) 120px 130px; align-items: stretch; min-height: 96px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-line); background: var(--gw-soft); overflow: hidden; isolation: isolate; }
  .jr2.ok { box-shadow: inset 5px 0 0 var(--gw-ar-win); } .jr2.bad { box-shadow: inset 5px 0 0 var(--gw-ar-lose); }
  .jr2.new { border: 2px solid var(--gw-ar-tag); background: color-mix(in srgb, var(--gw-ar-tag) 9%, var(--gw-card)); }
  .jinfo { display: flex; flex-direction: column; justify-content: center; gap: 5px; min-width: 0; padding-left: 22px; }
  .jwho { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .jwho b { font: 700 17px/1.15 var(--gw-ar-bold, var(--gw-hd)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .jinfo small { font-size: 14px; color: var(--gw-mute); }
  .jrep { flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid var(--gw-line); background: var(--gw-xpbg); color: var(--gw-acc); cursor: pointer; --lg-icon-size: 18px; }
  .jrep:hover { border-color: var(--gw-acc); color: var(--gw-title); }
  .jr2 .shelf { --fw: 44px; gap: 20px; justify-content: center; } .jr2 .shelf .zh.ld { --fw: 50px; }
  .jd { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; font: 800 24px/1 var(--gw-ar-bold, var(--gw-hd)); border-left: 1px solid var(--gw-sep); }
  .jd em { font: 700 13px/1 var(--gw-ar-bold, var(--gw-hd)); font-style: normal; margin-bottom: 4px; } .jd small { font: 500 13px/1 var(--gw-tx); color: var(--gw-mute); }
  .jr2.ok .jd { color: var(--gw-ar-win); } .jr2.bad .jd { color: var(--gw-ar-lose); }
  .jacts { display: flex; align-items: center; justify-content: flex-end; gap: 6px; padding: 0 14px; }
  .jrv { width: auto; min-height: 36px; font-size: 14px; padding: 0 22px; }

  .report > .dlg { width: min(1160px, 100%); }
  .rpinfo { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 13.5px; color: var(--gw-mute); margin-right: 8px; }
  .rpinfo b { color: var(--gw-ink); } .rpinfo .ok { color: var(--gw-ar-win); } .rpinfo .bad { color: var(--gw-ar-lose); } .rpinfo .dot { opacity: .6; }
  .rvs { display: grid; grid-template-columns: minmax(0, 1fr) 150px minmax(0, 1fr); gap: 0; margin-top: 14px; padding: 12px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-line); background: var(--gw-soft); }
  .rps { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
  .rpsh { display: flex; align-items: baseline; gap: 8px; } .rpsh b { font: 700 17px/1.1 var(--gw-ar-bold, var(--gw-hd)); } .rpsh small { font-size: 14px; color: var(--gw-mute); }
  .rr2 .rpsh { justify-content: flex-end; }
  .rpw { position: relative; height: 150px; --fw: 40px; }
  .rpw .wq.sel .nm { outline: 2px solid var(--gw-title); }
  .rr2 .rpw .wq .f lg-hero-art { transform: scaleX(-1); }
  .rhp { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 8px; font-size: 14px; color: var(--gw-mute); }
  .rhb { height: 8px; border-radius: 4px; background: var(--gw-xpbg); overflow: hidden; } .rhb i { display: block; height: 100%; background: var(--gw-hp); transform-origin: 0 50%; transform: scaleX(var(--p, 0)); }
  .rhp b { font: 800 13px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-ink); } .rhp small { font-size: 12px; color: var(--gw-mute); }
  .cx { position: relative; display: grid; place-items: center; }
  .wpn { position: absolute; top: 34px; left: 50%; display: grid; place-items: center; width: 70px; height: 70px; margin-left: -35px; color: var(--gw-title); --lg-icon-size: 64px; transform: rotate(-12deg); }
  .wpn.r { transform: scaleX(-1) rotate(-12deg); color: var(--gw-ar-tag); }
  .cardw { position: absolute; bottom: 16px; padding: 7px 14px 6px; border-radius: 3px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 800 15px/1 var(--gw-ar-bold, var(--gw-hd)); box-shadow: 0 4px 12px rgba(0, 0, 0, .45); }
  .cardw.win { color: var(--gw-on-ar-plq); box-shadow: inset 0 -3px 0 var(--gw-ar-win), 0 4px 12px rgba(0, 0, 0, .45); }
  .cardw.lose { box-shadow: inset 0 -3px 0 var(--gw-ar-lose), 0 4px 12px rgba(0, 0, 0, .45); }
  .rp3 { display: grid; grid-template-columns: minmax(0, 1fr) 300px minmax(0, 1fr); gap: 14px; margin-top: 14px; align-items: start; }
  .rpc { padding: 10px 12px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-line); background: var(--gw-soft); }
  .rpcn { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 6px; }
  .rpct { font: 600 14px/1 var(--gw-tx); color: var(--gw-mute); }
  .ib2 { display: grid; place-items: center; width: 32px; height: 32px; padding: 0; border-radius: 50%; border: 1.5px solid var(--gw-line); background: var(--gw-xpbg); color: var(--gw-ink); font: 700 18px/1 var(--gw-ar-bold, var(--gw-hd)); cursor: pointer; }
  .ib2:hover { border-color: var(--gw-acc); }
  .rmid { display: flex; flex-direction: column; gap: 10px; }
  .rbtns { display: flex; justify-content: center; gap: 10px; }
  .rplay { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border-radius: 50%; border: 2px solid var(--gw-acc); background: var(--gw-xpbg); color: var(--gw-acc); cursor: pointer; --lg-icon-size: 20px; }
  .rplay:hover { color: var(--gw-title); border-color: var(--gw-title); }

  .share > .dlg { width: min(460px, 100%); padding: 16px 20px 18px; }
  .shp { display: flex; align-items: center; gap: 10px; margin: 14px 0 10px; padding: 10px 12px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-line); background: var(--gw-soft); --lg-icon-size: 20px; color: var(--gw-acc); }
  .shp span { display: flex; flex-direction: column; gap: 3px; color: var(--gw-ink); } .shp b { font: 700 14px/1 var(--gw-ar-bold, var(--gw-hd)); } .shp small { font-size: 14px; color: var(--gw-mute); }
  .shl { display: flex; flex-direction: column; gap: 6px; }
  .shl h6 { margin: 6px 0 2px; font: 700 13px/1 var(--gw-tx); color: var(--gw-mute); text-transform: uppercase; letter-spacing: .06em; }
  .shr { display: grid; grid-template-columns: 32px minmax(0, 1fr) 18px; align-items: center; gap: 10px; padding: 8px 10px; border-radius: var(--gw-rt); border: 1.5px solid var(--gw-line); background: var(--gw-soft); color: var(--gw-ink); text-align: left; cursor: pointer; }
  .shr i { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; background: var(--gw-chip); font-style: normal; }
  .shn { grid-template-columns: 32px minmax(0, 1fr); cursor: text; }
  .shn input { min-width: 0; height: 30px; padding: 0 8px; border: 1px solid var(--gw-line); border-radius: var(--gw-rt); background: var(--gw-card); color: var(--gw-ink); font: inherit; }
  .shnote { margin: 8px 0 0; font-size: 14px; color: var(--gw-ar-lose); }
  .shr span { display: flex; flex-direction: column; gap: 3px; } .shr b { font: 700 13.5px/1 var(--gw-ar-bold, var(--gw-hd)); } .shr small { font-size: 13px; color: var(--gw-mute); }
  .shr u { width: 16px; height: 16px; border-radius: 50%; border: 2px solid var(--gw-mute); }
  .shr.on { border-color: var(--gw-acc); background: color-mix(in srgb, var(--gw-acc) 12%, var(--gw-card)); } .shr.on u { border-color: var(--gw-acc); box-shadow: inset 0 0 0 3px var(--gw-card), inset 0 0 0 8px var(--gw-acc); }
  .shb { display: flex; justify-content: flex-end; gap: 10px; margin-top: 14px; }
  .shb .btn { min-width: 120px; }
  @media (max-width: 899px) {
    .jr2 { grid-template-columns: minmax(0, 1fr) 90px; } .jr2 .shelf { grid-column: 1 / -1; grid-row: 2; gap: 6px; } .jacts { grid-column: 1 / -1; padding: 0 10px 10px; }
    .rvs { grid-template-columns: 1fr; } .cx { min-height: 110px; } .rp3 { grid-template-columns: 1fr; }
  }
`,tc=r.A`
  .invite > .dlg, .invites > .dlg { width: min(640px, 100%); padding: 16px 22px 20px; }
  .ov.c.invite > .dlg { height: min(720px, 100%); }
  .ivs { margin: 12px 0 8px; font-size: 14px; color: var(--gw-mute); } .ivs b { color: var(--gw-ink); }
  .ivsq { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; align-items: end; padding: 6px 8px 0; --fw: 44px;
    background: linear-gradient(180deg, transparent 72%, color-mix(in srgb, var(--gw-acc) 18%, transparent) 72%); border-bottom: 3px solid color-mix(in srgb, var(--gw-acc) 45%, transparent); }
  .ivm { position: relative; display: flex; flex-direction: column; align-items: center; padding-bottom: 6px; min-width: 0; }
  .ivm.ld { --fw: 52px; }
  .ivh { display: flex; flex-direction: column; align-items: center; padding: 0; border: 0; background: none; color: inherit; cursor: pointer; max-width: 100%; }
  .ivh .nm { position: relative; left: auto; top: auto; transform: none; margin-top: -4px; max-width: 104px; }
  .ivh:hover .nm { outline: 2px solid var(--gw-acc); }
  .crown { position: absolute; top: -4px; left: 50%; z-index: 2; margin-left: -10px; --lg-icon-size: 20px; color: var(--gw-title); }
  .ivx { position: absolute; top: 0; right: 8px; z-index: 2; display: grid; place-items: center; width: 22px; height: 22px; padding: 0; border-radius: 50%; border: 1.5px solid var(--gw-line);
    background: var(--gw-card); color: var(--gw-mute); font: 700 13px/1 var(--gw-tx); cursor: pointer; }
  .ivx:hover { color: var(--gw-ar-lose); border-color: var(--gw-ar-lose); }
  .ivm.emp i { display: grid; place-items: center; width: 40px; height: 40px; margin: 10px 0 6px; border: 2px dashed var(--gw-sep); border-radius: 50%; color: var(--gw-mute); font: 700 18px/1 var(--gw-ar-bold, var(--gw-hd)); font-style: normal; }
  .ivm.emp small { font-size: 13px; color: var(--gw-mute); }
  .ivt { margin: 14px 0 0; }
  .ivbody { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; gap: 6px; padding-top: 10px; }
  .ivf { display: flex; gap: 8px; }
  .ivf input { flex: 1; min-width: 0; height: var(--gw-bh, 44px); padding: 0 12px; border-radius: var(--gw-rt); border: 1.5px solid var(--gw-line); background: var(--gw-in); color: var(--gw-on-in); font: 500 14px var(--gw-tx); }
  .ivf input:focus { outline: 2px solid var(--gw-focus); }
  .ivh2 { margin: 0; font-size: 14px; color: var(--gw-mute); }
  .ivbody h6 { display: flex; align-items: center; gap: 6px; margin: 8px 0 2px; font: 700 13px/1 var(--gw-tx); color: var(--gw-mute); text-transform: uppercase; letter-spacing: .06em; }
  .live { width: 8px; height: 8px; border-radius: 50%; background: var(--gw-ar-win); }
  .ivl { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
  .ivl li { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 10px; padding: 6px 8px 6px 12px; border-radius: var(--gw-rt); background: var(--gw-soft); border: 1px solid var(--gw-sep); }
  .ivn { display: flex; flex-direction: column; gap: 3px; min-width: 0; } .ivn b { font: 700 14px/1 var(--gw-ar-bold, var(--gw-hd)); } .ivn small { font-size: 13px; color: var(--gw-mute); }
  .ivst { font-size: 13px; color: var(--gw-ar-win); white-space: nowrap; }
  .ivl .btn { min-height: 36px; font-size: 14px; padding: 0 18px; }
  .ivw { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 10px; padding-top: 10px; border-top: 1px solid var(--gw-sep); font-size: 14px; color: var(--gw-mute); }
  .chip2 { padding: 3px 7px 2px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 700 13px/1 var(--gw-tx); }
  .invites > .dlg { max-height: min(720px, 100%); }
  .ipnote { display: flex; align-items: center; gap: 8px; margin: 0 0 10px; padding: 8px 12px; border-radius: var(--gw-rt); background: var(--gw-soft); border: 1px solid var(--gw-sep); font-size: 14px; --lg-icon-size: 16px; }
  .ipnote lg-icon { color: var(--gw-acc); }
  .ipl { list-style: none; margin: 0; padding: 0 4px 0 0; display: flex; flex-direction: column; gap: 10px; overflow: auto; }
  .ipc { padding: 10px 12px; border-radius: var(--gw-rc); border: 1.5px solid var(--gw-line); background: var(--gw-soft); }
  .iph { display: flex; justify-content: space-between; gap: 10px; }
  .iph > span:first-child { display: flex; flex-direction: column; gap: 4px; min-width: 0; } .iph b { font: 700 15px/1.1 var(--gw-ar-bold, var(--gw-hd)); } .iph small { font-size: 13px; color: var(--gw-mute); }
  .ipr { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; } .ipr small { display: inline-flex; align-items: center; gap: 4px; font-size: 13px; color: var(--gw-mute); --lg-icon-size: 13px; }
  .ippw { padding: 3px 7px 2px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 600 13px/1 var(--gw-tx); } .ippw b { font: 800 13px/1 var(--gw-ar-bold, var(--gw-hd)); }
  .ipsh { margin-top: 8px; --fw: 40px; } .ipsh .zh.ld { --fw: 46px; }
  .ipb { display: flex; justify-content: flex-end; gap: 8px; margin-top: 10px; } .ipb .btn { min-width: 120px; min-height: var(--gw-bh, 38px); }
`,tg={legionary:0,paladin:0,rogue:1,archer:2,mage:3,priest:4,necromancer:4,recruit:5},th=t=>0===t?"впереди":t<=2?"середина":t<=4?"сзади":"-",tx=r.A`
  .fmb { display: flex; flex-direction: column; gap: 12px; }
  .fmg { position: relative; flex: none; height: 400px; aspect-ratio: auto; touch-action: none; user-select: none; --u: min(calc(100cqw / 130), calc(100cqh / 85)); }
  .fml { position: absolute; left: 10px; z-index: 8; padding: 3px 7px 2px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 700 12px/1 var(--gw-tx); text-transform: uppercase; letter-spacing: .06em; }
  .fml.r3 { top: 36%; } .fml.r2 { top: 56%; } .fml.r1 { top: 80%; }
  .fq { position: absolute; left: calc(var(--x) * 1% - var(--k) * 15 * var(--u)); bottom: calc(var(--y) * 1%); --fw: calc(var(--k) * 30 * var(--u)); width: var(--fw); padding: 0; border: 0; background: none;
    cursor: grab; color: inherit; transform: translate(var(--dx, 0), var(--dy, 0)); transition: transform .18s ease-out; }
  .fq.p0 { --x: 50; --y: 8; --k: 1; z-index: 3; } .fq.p1 { --x: 31; --y: 26; --k: .86; z-index: 2; } .fq.p2 { --x: 69; --y: 26; --k: .86; z-index: 2; }
  .fq.p3 { --x: 16; --y: 42; --k: .74; z-index: 1; } .fq.p4 { --x: 84; --y: 42; --k: .74; z-index: 1; }
  .fq.dr { z-index: 9; transition: none; cursor: grabbing; opacity: .92; }
  .fq.hot .nm { outline: 2px solid var(--gw-title); }
  .fq.sel .nm { outline: 2px solid var(--gw-title); } .fq.sel.s2 .nm { outline-color: var(--gw-ar-tag); }
  .fq:hover .nm { outline: 2px solid var(--gw-acc); }
  .fm3 { margin-top: 0; }
  .fmc.s1 { box-shadow: inset 0 3px 0 var(--gw-title); } .fmc.s2 { box-shadow: inset 0 3px 0 var(--gw-ar-tag); }
  .fmf { position: relative; flex: none; display: flex; justify-content: flex-end; gap: 10px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--gw-sep); }
  .fmf .btn { min-width: 170px; }
  .fmdirty { position: absolute; left: 50%; top: -11px; transform: translateX(-50%); padding: 3px 9px 2px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 700 13px/1 var(--gw-tx); white-space: nowrap; }
  @media (max-width: 899px) { .fmg { height: 280px; } .fml { display: none; } }
  @media (prefers-reduced-motion: reduce) { .fq { transition: none; } }
`;function tm(t,a,e,r){let i={};for(let a of[...r,...t.def.filter(t=>null!==t)])i[String(a.key)]=a.card?.stats.hp??100;return{offer:t,order:a,def:e,phase:"prep",speed:1,hp:{...i},max:i,act:null,win:!1,d:0}}function tw(t,a,e,i,n,s){let o=String(e.key),l=a.hp[o]??0,p=a.max[o]??1,d="prep"!==a.phase&&l<=0,c=a.act,g=c?.a===o,h=c?.d===o,x=`au ${n?"foe":"own"} p${i}${g?" hitter":""}${h?c?.miss?" miss":" hurt":""}${d?" dead":""}`,m=(0,r.q)`${t.fig(e)}${t.nmOf(e)}${"prep"!==a.phase?(0,r.q)`<span class="ahp"><i data-p=${Math.max(0,l/p)}></i></span>`:r.$}
    ${g&&c?.say?(0,r.q)`<span class="asay">${c.say}</span>`:r.$}${h&&c?.crit?(0,r.q)`<span class="acrit">крит!</span>`:r.$}${h&&c?.miss?(0,r.q)`<span class="acrit">мимо</span>`:r.$}`;return n||"prep"!==a.phase?(0,r.q)`<span class=${x} data-k=${o}>${m}</span>`:(0,r.q)`<button type="button" class=${`${x} drag`} data-k=${o} aria-label=${`${e.nick} - перетащи, чтобы поменять местами`} @pointerdown=${t=>{s.down(t,e.key)}}>${m}</button>`}let tu=r.A`
  .ov.c.atk > .dlg { width: min(1160px, 100%); height: min(697px, 100%); padding: 18px; gap: 12px; }
  .atf { position: relative; flex: 1; min-height: 0; aspect-ratio: auto; height: auto; touch-action: none; user-select: none; --u: min(calc(100cqw / 270), calc(100cqh / 115)); }
  /* «Храм» plate («Легион»: marble tablet with «ears» on chains): background, text, padding, shadow and outline - --gw-ar-pq, --gw-on-ar-pq,
     --gw-ar-pq-pad, --gw-ar-pq-sh, --gw-ar-pq-out; empty - like the nick labels (--gw-ar-plq) */
  .plq { position: absolute; z-index: 8; left: 50%; top: 18px; display: flex; align-items: center; gap: 16px; padding: var(--gw-ar-pq-pad, 12px 22px 10px); transform: translateX(-50%); border-radius: 4px;
    background: var(--gw-ar-pq, var(--gw-ar-plq)); color: var(--gw-on-ar-pq, var(--gw-on-ar-plq)); box-shadow: var(--gw-ar-pq-sh, 0 8px 22px rgba(0, 0, 0, .5), inset 0 -3px 0 var(--gw-ar-atk));
    outline: var(--gw-ar-pq-out, 1px dashed color-mix(in srgb, var(--gw-on-ar-plq) 35%, transparent)); outline-offset: -6px;
    transition: transform .5s ease-in, opacity .5s ease-in; animation: swing 1.2s ease-out 1; transform-origin: 50% -40px; }
  .plq.gone { transform: translate(-50%, -160%); opacity: 0; }
  @keyframes swing { 0% { transform: translateX(-50%) rotate(-3deg); } 40% { transform: translateX(-50%) rotate(2deg); } 70% { transform: translateX(-50%) rotate(-1deg); } 100% { transform: translateX(-50%) rotate(0); } }
  .cord { position: absolute; top: -40px; width: 2px; height: 42px; background: var(--gw-title); } .cord.l { left: 24px; transform: rotate(-12deg); } .cord.r { right: 24px; transform: rotate(12deg); }
  .pq { display: flex; flex-direction: column; gap: 4px; min-width: 150px; } .pq.r { align-items: flex-end; text-align: right; }
  .pq > b { font: 700 18px/1.1 var(--gw-ar-bold, var(--gw-hd)); } .pq small { font: 600 14px/1 var(--gw-tx); } .pq small b { font: 800 18px/1 var(--gw-ar-bold, var(--gw-hd)); }
  .pq .tag { color: inherit; opacity: .75; }   /* the plate is light in most styles, the tag color is for dark cards */
  .vs { font: 800 italic 26px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-on-ar-pq, var(--gw-on-ar-plq)); letter-spacing: .04em; }
  /* field: own on the left pointing right, opponent on the right pointing left */
  .au { position: absolute; left: calc(var(--x) * 1% - var(--k) * 15 * var(--u)); bottom: calc(var(--y) * 1%); --fw: calc(var(--k) * 30 * var(--u)); width: var(--fw); padding: 0; border: 0; background: none; color: inherit;
    transform: translate(var(--dx, 0), var(--dy, 0)); transition: transform .18s ease-out, opacity .35s ease-out; }
  .au.own.p0 { --x: 40; --y: 14; --k: 1; z-index: 3; } .au.own.p1 { --x: 29; --y: 32; --k: .86; z-index: 2; } .au.own.p2 { --x: 30; --y: 4; --k: .92; z-index: 4; }
  .au.own.p3 { --x: 17; --y: 44; --k: .74; z-index: 1; } .au.own.p4 { --x: 18; --y: 18; --k: .8; z-index: 2; }
  .au.foe.p0 { --x: 60; --y: 14; --k: 1; z-index: 3; } .au.foe.p1 { --x: 71; --y: 32; --k: .86; z-index: 2; } .au.foe.p2 { --x: 70; --y: 4; --k: .92; z-index: 4; }
  .au.foe.p3 { --x: 83; --y: 44; --k: .74; z-index: 1; } .au.foe.p4 { --x: 82; --y: 18; --k: .8; z-index: 2; }
  .au.foe .f lg-hero-art { transform: scaleX(-1); }
  .au.drag { cursor: grab; } .au.dr { z-index: 9; transition: none; cursor: grabbing; } .au.hot .nm { outline: 2px solid var(--gw-title); }
  .au.own.hitter { --dx: calc(var(--fw) * .35); } .au.foe.hitter { --dx: calc(var(--fw) * -.35); }
  .au.hurt { animation: hurt .28s ease-out; } .au.miss { --dy: -6px; }
  @keyframes hurt { 0%, 100% { opacity: 1; } 40% { opacity: .35; } }
  .au.dead { opacity: .25; --dy: 8px; }
  .ahp { position: absolute; left: 10%; right: 10%; top: -10px; height: 6px; border-radius: 3px; background: rgba(0, 0, 0, .6); overflow: hidden; }
  .ahp i { display: block; height: 100%; background: var(--gw-hp); transform-origin: 0 50%; transform: scaleX(var(--p, 1)); transition: transform .25s ease-out; }
  .au.own .ahp i { background: var(--gw-ar-win); }
  .asay, .acrit { position: absolute; left: 50%; top: -30px; transform: translateX(-50%); padding: 3px 7px 2px; border-radius: 2px; background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); font: 700 13px/1 var(--gw-tx); white-space: nowrap; z-index: 10; animation: say .6s ease-out; }
  .acrit { background: var(--gw-ar-atk); color: var(--gw-ar-on-atk); top: -46px; }
  @keyframes say { from { opacity: 0; transform: translate(-50%, 6px); } to { opacity: 1; transform: translate(-50%, 0); } }
  .spd { position: absolute; z-index: 9; left: 14px; top: 14px; display: flex; align-items: center; gap: 6px; padding: 6px 8px; border-radius: var(--gw-rt); background: color-mix(in srgb, var(--gw-ar-plate) 92%, transparent); color: var(--gw-ar-lbl); font: 600 14px/1 var(--gw-tx); }
  .spd button { min-width: 38px; height: 30px; padding: 0 8px; border-radius: var(--gw-rt); border: 1.5px solid color-mix(in srgb, var(--gw-ar-lbl) 35%, transparent); background: none; color: var(--gw-ar-lbl); font: 700 13px/1 var(--gw-ar-bold, var(--gw-hd)); cursor: pointer; }
  .spd button.on { background: var(--gw-ar-plq); color: var(--gw-on-ar-plq); border-color: var(--gw-ar-plq); }
  .spd .skip { margin-left: 6px; }
  .aend { position: absolute; inset: 0; z-index: 12; display: grid; place-items: center; padding: 0; border: 0; background: none; cursor: pointer; color: inherit; animation: ovin .3s ease-out; }
  .aw { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 20px 40px; border-radius: var(--gw-rc); background: color-mix(in srgb, var(--gw-xpbg) 65%, transparent); }
  .aw b { font: 800 64px/1 var(--gw-ar-bold, var(--gw-hd)); } .aw.win b { color: var(--gw-ar-win); } .aw.lose b { color: var(--gw-ar-lose); }
  .aw small { font: 700 20px/1 var(--gw-ar-bold, var(--gw-hd)); color: var(--gw-ink); }
  .ahint { position: absolute; left: 50%; bottom: 18px; transform: translateX(-50%); padding: 4px 10px; border-radius: 3px; background: color-mix(in srgb, var(--gw-xpbg) 65%, transparent); color: var(--gw-ink); font: 600 14px/1 var(--gw-tx); white-space: nowrap; }
  .atb { flex: none; display: flex; align-items: center; gap: 10px; } .atb .sp { flex: 1; } .atb .btn { min-width: 150px; }
  .rvn { font: 600 14px/1.3 var(--gw-tx); color: var(--gw-mute); }
  .atkgo { background: var(--gw-ar-atk); color: var(--gw-ar-on-atk); font-size: calc(16px + var(--gw-bt-up, 0px)); }
  /* phone, all overlay windows (these styles are the last): the title wraps next to «×», switches go under them, all buttons are in view */
  @media (max-width: 640px) {
    .ov.c { padding: 10px; }
    .dlg, .ov.c.atk > .dlg, .invite > .dlg, .invites > .dlg { padding: 12px; }
    .dh { flex-wrap: wrap; gap: 8px 10px; } .dh .sp { display: none; }
    .dh .lbl { flex: 0 1 auto; max-width: calc(100% - 54px); box-sizing: border-box; font-size: 20px; white-space: normal; } .dh .xb { margin-left: auto; }
    .dh .tabs2, .dh .rpinfo { order: 3; flex: 1 0 100%; box-sizing: border-box; margin: 0; }
    .tabs2 { display: flex; } .tabs2 button { flex: 1 1 auto; min-width: 0; padding: 0 6px; font: 700 13px/1.1 var(--gw-tx); text-transform: none; letter-spacing: 0; }
    /* five narrow cells: the nick without the level (the level is in the hero card) */
    .shelf, .jr2 .shelf, .zr .shelf { gap: 3px; padding-left: 4px; padding-right: 4px; }
    .shelf .nm b, .ivsq .nm b { display: none; } .shelf .nm, .ivsq .nm { padding: 3px 4px 2px; max-width: 100%; font-family: var(--gw-tx); text-transform: none; letter-spacing: 0; }
    .ivsq { gap: 3px; padding: 6px 4px 0; } .ivm.emp small { display: none; }
    .jinfo { padding-left: 14px; } .jd em { text-align: center; font: 800 13px/1.1 var(--gw-tx); }
    .jwho b { white-space: normal; font-size: 15px; } .hpid b { font-size: 14px; white-space: normal; overflow-wrap: anywhere; }
    .ivl li { grid-template-columns: minmax(0, 1fr) auto; gap: 4px 10px; } .ivn { grid-row: 1 / 3; } .ivst { justify-self: center; } .ivl .btn { grid-column: 2; }
    .ivn b { overflow-wrap: anywhere; }
    .iph { flex-wrap: wrap; } .ipr { flex: 1 0 100%; flex-direction: row; align-items: center; justify-content: space-between; } .ipb .btn { flex: 1 1 0; min-width: 0; }
    .atb { flex-wrap: wrap; } .atb .sp { display: none; } .atb .btn { flex: 1 1 0; min-width: 0; padding: 0 8px; font-size: 13px; } .atb .atkgo { flex: 1 0 100%; min-height: 48px; font-size: 16px; }
    .fmf .btn { flex: 1 1 0; min-width: 0; padding: 0 8px; font-size: 13px; }
    .plq { gap: 8px; max-width: calc(100% - 12px); box-sizing: border-box; padding: var(--gw-ar-pq-pad-s, 9px 12px 8px); } .pq { min-width: 0; } .pq > b { font-size: 14px; } .pq small b { font-size: 15px; } .vs { font-size: 18px; }
  }
  @media (prefers-reduced-motion: reduce) { .plq, .au, .ahp i { transition: none; animation: none; } .au.hurt, .asay, .acrit { animation: none; } }
`;e("e"),e("cs"),e("U9"),e("Kz"),e("PP"),e("xJ"),e("ph");let tb=(0,r.q)`<lg-icon class="deco l" set="hero" name="deco"></lg-icon><lg-icon class="deco r" set="hero" name="deco"></lg-icon>`,tv=[3,4,1,2,0],tf={enchant_sphere:"Сфера сохранения",aurus_seal_5:"Печать Ауруса 5"};class t$ extends i.o{static properties={open:{type:Boolean,reflect:!0},ch:{type:String},gst:{type:String,reflect:!0},rep:{type:String},_v:{state:!0},_fail:{state:!0},_toast:{state:!0},_chest:{state:!0},_tip:{state:!0},_now:{state:!0},_armed:{state:!0},_ov:{state:!0},_rating:{state:!0},_journal:{state:!0},_report:{state:!0},_share:{state:!0},_invite:{state:!0},_form:{state:!0},_atk:{state:!0},_pop:{state:!0},_itip:{state:!0},_stip:{state:!0}};static styles=[i.o.styles,B,ta,ts,td,tc,tx,tu];#t="";#a=new n.e(this);#e=new l.A(this);#r=new Map;#i=!1;#n=0;#s=0;#o=0;#l=!1;#p=null;#d=!1;#c=t=>{if("Escape"===t.key&&this.open){if(this._pop){this._pop=null,t.stopPropagation();return}if(this._share){this._share=null,t.stopPropagation();return}if(this._report){this._report=null,t.stopPropagation();return}this._ov&&(t.stopPropagation(),this.#g())}};#h=t=>{!this._pop||t.composedPath().some(t=>t instanceof HTMLElement&&(t.classList.contains("hpop")||t.classList.contains("zh")||t.classList.contains("mh")||t.classList.contains("wq")||t.classList.contains("ivh")||t.classList.contains("fq")))||(this._pop=null)};constructor(){super(),this.open=!1,this.ch="",this.gst="legion",this.rep="",this._v=null,this._fail=null,this._toast=null,this._chest=null,this._tip=null,this._now=Date.now(),this._armed=null,this._ov=null,this._rating=null,this._journal=null,this._report=null,this._share=null,this._invite=null,this._form=null,this._atk=null,this._pop=null,this._itip=null,this._stip=null,new o.g(this,{ms:1e3,bg:this.#a,tick:()=>{this.open&&this._v&&(this._now=Date.now())}})}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this.#c,!0),document.addEventListener("pointerdown",this.#h,!0),this.#x=L.J(()=>{this.open&&this.#m()})}disconnectedCallback(){document.removeEventListener("keydown",this.#c,!0),document.removeEventListener("pointerdown",this.#h,!0),this.#x?.(),this.#x=null,super.disconnectedCallback()}willUpdate(t){super.willUpdate(t);let a=this.#e.preview??this.#e.style;if(this.gst!==a&&(this.gst=a),!this.open){this.#i=!1,this._ov=null,this._report=null,this._share=null,this._pop=null,this.#o++;return}if(!this.#i&&this.ch&&(this.#i=!0,this.#w(),this.#m()),this.rep||(this.#t=""),this.rep&&this.rep!==this.#t&&this.ch){this.#t=this.rep;let[t,a]=this.rep.split("~");t&&("atk"===a||"def"===a)&&this.#u(t,a)}}updated(t){for(let a of(super.updated(t),this.renderRoot.querySelectorAll("[data-p]"))){let t=a.dataset.p??"0";a.style.getPropertyValue("--p")!==t&&a.style.setProperty("--p",t)}for(let t of this.renderRoot.querySelectorAll("[data-at]")){let a=t.dataset.at??"0";t.style.getPropertyValue("--at")!==a&&t.style.setProperty("--at",a)}for(let t of this.renderRoot.querySelectorAll("[data-bg]")){let a=t.dataset.bg?`url("${L.r()}${t.dataset.bg}")`:"none";t.style.getPropertyValue("--bg")!==a&&t.style.setProperty("--bg",a)}for(let t of this.renderRoot.querySelectorAll("[data-fs]")){let a=`${t.dataset.fs}px`;t.style.getPropertyValue("--fs")!==a&&t.style.setProperty("--fs",a)}let a=this.renderRoot.querySelector(".tip");a&&this._tip&&(a.style.left=`${this._tip.x}px`,a.style.top=`${this._tip.y}px`);let e=this.renderRoot.querySelector(".hpop");e&&this._pop&&(e.style.setProperty("left",`${this._pop.x}px`),e.style.setProperty("top",`${this._pop.y}px`),e.style.setProperty("--ax",`${this._pop.ax}px`))}async #w(){let t=await ((t,a=c.G)=>c.a(`/api/arena?${new URLSearchParams({ch:t})}`,$,a))(this.ch);if(this.open){if("down"===t){this._fail="down";return}if("slow"in t){this._fail="slow";return}this._fail=null,this._v=t,this._now=Date.now()}}async #b(t,a={}){let e=await A.D(this.ch,t,a);return"down"===e?(this.#v("Шлюз не ответил - попробуй позже",!0),null):e.ok?e.reply??!0:(this.#v(e.error,!0),null)}#v(t,a=!1){this._toast={text:t,bad:a};let e=++this.#n;s.u(5e3).then(()=>{this.#n===e&&(this._toast=null)})}#f(){this.dispatchEvent(new CustomEvent("lg-close",{bubbles:!0,composed:!0}))}#g(){let t=this._ov;this._ov=null,this._pop=null,this._itip=null,this._stip=null,"atk"===t&&(this.#o++,this._atk&&"prep"!==this._atk.phase&&this.#w(),this._atk=null)}#$(t,a,e=""){let r=t.currentTarget,i=this.renderRoot.querySelector(".av-root");if(!i)return;let n=r.getBoundingClientRect(),s=i.getBoundingClientRect();this._tip={title:a,text:e,x:Math.max(4,Math.min(s.width-254,n.left-s.left+n.width/2-120)),y:n.bottom-s.top+8}}#y(){this._tip=null}itemTip(t,a){this._itip=a?{entry:{id:0,item:a.item,enh:a.enh,place:"worn",n:1},el:t.currentTarget}:null}statTip(t,a){this._stip=a?{key:a,el:t.currentTarget}:null}get now(){return this._now}#k(t){let a=this.#r.get(t.key);return a&&a.nick===t.nick&&a.level===t.level&&a.cls===t.cls&&(null===t.style||a.style===t.style)||(a=P.r({key:t.key,nick:t.nick,cls:t.cls,level:t.level,look:t.look,gear:t.gear,style:t.style??void 0},{channelStyle:this.gst}),this.#r.set(t.key,a)),a}fig(t){return(0,r.q)`<span class="f"><lg-hero-art small size="120" .hero=${this.#k(t)}></lg-hero-art></span>`}nmOf(t){let a=t.nick.length;return(0,r.q)`<span class=${`nm${t.lead?" ld":""}${a>12?" w2":""}`} data-fs=${a>12?r.$:a<=8?12:11}><b>${t.level}</b><span title=${t.nick}>${t.nick}</span></span>`}sq(t,a){return(0,r.q)`${a?(0,r.q)`<u class="tag">[${a}]</u> `:r.$}${t}`}cn(t,a=!1){let e=this.#e.preview??this.#e.style;return(0,r.q)`<span class="cn" role="img" aria-label=${T.g(t,e)}>${T.O(t,e).map(t=>(0,r.q)`<span aria-hidden="true"><lg-icon name=${`coin-${t.key}`}></lg-icon>${a?"×":""}${t.n}</span>`)}</span>`}pop(t,a){if(t.stopPropagation(),this.#d)return;if(this._pop?.h.key===a.key){this._pop=null;return}let e=this.renderRoot.querySelector("lg-window"),r=e?.panelRect();if(!r)return;let i=parseFloat(getComputedStyle(this).getPropertyValue("--gw-bw"))||0,n=t.currentTarget.getBoundingClientRect(),s=n.left+n.width/2-r.left-i,o=Math.max(8,Math.min(r.width-2*i-500-8,s-250)),l=n.bottom+300+14>r.bottom&&n.top-300-14>r.top;this._pop={h:a,x:o,y:l?n.top-r.top-i-300-12:n.bottom-r.top-i+12,ax:Math.max(20,Math.min(480,s-o)),up:l}}#q(){var t;return t=this._v?.loc??"colosseum",R.peek()?.[t]?.stage??""}#x=null;#m(){(function(t={}){return R.get(t)})().then(t=>{t&&this.requestUpdate()})}#_(t,a){return(0,r.q)`<span class="mw">${tv.map(e=>{let i=t[e]??null;return i?(0,r.q)`<button type="button" class=${`mh p${e}${2===e||4===e?" r":""}`} title=${i.nick} @click=${t=>{this.pop(t,i)}}>${this.fig(i)}${this.nmOf(i)}</button>`:a?(0,r.q)`<span class=${`mh p${e} mhe`}><span class="f">＋</span></span>`:r.$})}</span>`}#z(t,a){if(this._armed===t){this._armed=null,a();return}this._armed=t;let e=++this.#s;s.u(3e3).then(()=>{this.#s===e&&this._armed===t&&(this._armed=null)})}#j(t="cur"){this._ov="rating",this._rating={tab:t,data:"load"},((t,a,e=c.G)=>j(t,"week",{w:a},k,e))(this.ch,t).then(a=>{"rating"===this._ov&&this._rating?.tab===t&&(this._rating={tab:t,data:"down"===a||"slow"in a?"down":a})})}#M(){this._ov="journal",this._journal={data:"load"},((t,a=c.G)=>j(t,"log",{},q,a))(this.ch).then(t=>{"journal"===this._ov&&(this._journal={data:"down"===t||"slow"in t?"down":t},"object"==typeof this._journal.data&&this._journal.data.isNew&&this.#b("arena.seen").then(()=>{this._v&&(this._v={...this._v,me:{...this._v.me,newDef:0}})}))})}#u(t,a=null){null===a&&"journal"!==this._ov&&this.#M(),this._report={id:t,data:"load",sel:[0,0]},(async function(t,a,e=null,r=c.G){let i,n=await r(`/api/arena/report?${new URLSearchParams({ch:t,id:a,...e?{s:e}:{}})}`);if(429===n.status)return{slow:!0,retryAfterMs:n.retryAfterMs};if(404===n.status)return"gone";let s=c.q(n);return s&&"object"==typeof s?{id:w((i=g(s)).id),at:x(i.at),side:"def"===i.side?"def":"atk",win:!0===i.win,d:x(i.d),me:_(i.me),foe:_(i.foe),...!0===i.shared?{shared:!0}:{}}:"down"})(this.ch,t,a).then(a=>{this._report?.id===t&&(this._report={id:t,data:"down"===a||"gone"===a?a:"slow"in a?"down":a,sel:[0,0]})})}#A(){let t=this._report?.data,a=this._report?.id;"object"==typeof t&&a&&(this._share={id:a,to:"world",title:`${t.me.tag?`[${t.me.tag}] `:""}${t.me.name} против ${t.foe.tag?`[${t.foe.tag}] `:""}${t.foe.name} - ${t.win?"победа":"поражение"}`,dms:null,nick:"",busy:!1,note:null},p.p(null).then(t=>{this._share?.id===a&&(this._share={...this._share,dms:"down"!==t&&t.ok?t.data.rooms.filter(t=>t.id.startsWith("d:")).slice(0,5):[]})}))}#S(){let t=this._share;if(!t||t.busy)return;let a="world"===t.to||"channel"===t.to||"guild"===t.to?t.to:"nick"===t.to?t.nick.trim()?{nick:t.nick.trim()}:null:{room:t.to};if(!a){this._share={...t,note:"Впиши ник"};return}this._share={...t,busy:!0,note:null},S.M(a,{k:"arena",id:t.id}).then(a=>{if(this._share?.id===t.id){if(a){this._share={...this._share,busy:!1,note:a};return}this._share=null,this.#v("Отчёт отправлен в чат")}})}#P(){this._ov="invite",this._invite={tab:"nick",q:"",data:"load",asked:[]},M(this.ch,"").then(t=>{"invite"===this._ov&&this._invite&&(this._invite={...this._invite,data:"down"===t||"slow"in t?"down":t})})}#L(){let t=this._v?.me,a=t?.squad;if(!t||!a?.full)return void this.#v("Расставить можно полный отряд из 5");let e=F(t).map(t=>t?.key??0).filter(t=>t);this._ov="form",this._form={order:e,saved:[...e],sel:[e[0]??null,e[1]??null],busy:!1}}#C(t){let a=this._v?.me,e=a?.squad;if(!a||!e)return;let r=F(a).map(t=>t?.key??0).filter(t=>t);this._ov="atk",this._atk=tm(t,[...r],r,e.members)}#O(t){let a=this._v?.me,e=a?.squad;if(!a||!e)return void this.#v("Отомстить можно отрядом - собери его",!0);let r=F(a).map(t=>t?.key??0).filter(t=>t),i={key:0,lead:t.sq,tag:t.tag,rating:0,win:0,lose:0,power:t.team.reduce((t,a)=>t+(a.card?.power??0),0),test:t.test,def:t.team};this._journal=null,this._report=null,this._ov="atk",this._atk={...tm(i,[...r],r,e.members),rv:t.id}}#R(){let t=this._invite;"invite"===this._ov&&t&&M(this.ch,"").then(t=>{"invite"===this._ov&&this._invite&&(this._invite={...this._invite,data:"down"===t||"slow"in t?"down":t})})}#T(t,a,e){if(0!==t.button)return;let r=t.currentTarget;this.#p={k:a,x:t.clientX,y:t.clientY,el:r,moved:!1,hot:null,kind:e};let i=t=>{let a=this.#p;if(!a)return;let r=t.clientX-a.x,i=t.clientY-a.y;if(!a.moved&&6>Math.hypot(r,i))return;a.moved=!0,a.el.classList.add("dr"),a.el.style.setProperty("--dx",`${r}px`),a.el.style.setProperty("--dy",`${i}px`);let n="form"===e?".fq":".au.own",s=this.renderRoot.elementsFromPoint(t.clientX,t.clientY).map(t=>t.closest(n)).find(t=>t&&t!==a.el)??null;s!==a.hot&&(a.hot?.classList.remove("hot"),s?.classList.add("hot"),a.hot=s)},n=()=>{window.removeEventListener("pointermove",i),window.removeEventListener("pointerup",n),window.removeEventListener("pointercancel",n);let t=this.#p;if(this.#p=null,!t||(t.el.classList.remove("dr"),t.el.style.removeProperty("--dx"),t.el.style.removeProperty("--dy"),t.hot?.classList.remove("hot"),!t.moved))return;this.#d=!0,s.u(0).then(()=>{this.#d=!1});let a=Number(t.hot?.dataset.k);Number.isFinite(a)&&a!==t.k&&this.#E(t.k,a,e)};window.addEventListener("pointermove",i),window.addEventListener("pointerup",n),window.addEventListener("pointercancel",n)}#E(t,a,e){let r=e=>{let r=[...e],i=r.indexOf(t),n=r.indexOf(a);return i>=0&&n>=0&&(r[i]=a,r[n]=t),r};"form"===e&&this._form&&(this._form={...this._form,order:r(this._form.order)}),"atk"===e&&this._atk&&(this._atk={...this._atk,order:r(this._atk.order)})}async #D(){let t,a,e=this._atk;if(!e||"prep"!==e.phase)return;this._atk={...e,phase:"send"};let r=await this.#b("arena.fight",e.rv?{revenge:e.rv,order:e.order}:{offer:e.offer.key,order:e.order});if(!this._atk||"atk"!==this._ov)return;if(!0===r){this.#g(),this.#v(A.h);return}if(!r||"object"!=typeof r){this._atk={...this._atk,phase:"prep"};return}let i=(a=f((t=g(r)).foe),{win:!0===t.win,d:x(t.d),rounds:x(t.rounds),log:h(t.log),foe:a.length?a:null}),n=++this.#o;this.#l=matchMedia("(prefers-reduced-motion: reduce)").matches;let o=i.foe?{...tm({...this._atk.offer,def:i.foe,power:i.foe.reduce((t,a)=>t+(a.card?.power??0),0)},this._atk.order,this._atk.def,this._v?.me.squad?.members??[]),speed:this._atk.speed,rv:this._atk.rv}:this._atk;this._atk={...o,phase:"fight",win:i.win,d:i.d};let l={};for(let t of[...this._v?.me.squad?.members??[],...o.offer.def])for(let a of t?.card?.ab??[])l[a.id]=a.name;for(let t of(this.#l||await s.u(1e3),i.log)){if(n!==this.#o||!this._atk)return;let a="hit"===t.t&&t.a&&t.d?{act:{a:t.a,d:t.d,say:"",crit:1===t.crit,miss:1===t.dodged},hp:"number"==typeof t.hp?[t.d,t.hp]:null}:"heal"===t.t&&t.a&&t.d?{act:{a:t.a,d:t.d,say:`+${Math.round(t.amt??0)}`,crit:!1,miss:!1},hp:"number"==typeof t.hp?[t.d,t.hp]:null}:"ab"===t.t&&t.a?{act:{a:t.a,d:"",say:l[t.id??""]??"навык",crit:!1,miss:!1},hp:null}:"dot"===t.t&&t.d?{act:{a:"",d:t.d,say:"",crit:!1,miss:!1},hp:"number"==typeof t.hp?[t.d,t.hp]:null}:null;if(!a)continue;let e=a.hp?{...this._atk.hp,[a.hp[0]]:a.hp[1]}:this._atk.hp;if(this.#l){this._atk={...this._atk,hp:e,act:null};continue}this._atk={...this._atk,hp:e,act:a.act},await s.u(("ab"===t.t?700:520)/this._atk.speed)}n===this.#o&&this._atk&&(this._atk={...this._atk,act:null,phase:"end"})}#X(t){if(!t.hero)return r.$;let a=t.today,e="buy"===this._armed;return(0,r.q)`<div slot="head" class="hfl">
      <span class="lab">Осталось боёв</span><span class="hn">${a.left} <small>из ${a.max}</small></span>
      ${a.price>0?(0,r.q)`<button type="button" class=${`btn cut buy${e?" armed":""}`} aria-live="polite"
        @click=${()=>{this.#z("buy",()=>{this.#b("arena.buy").then(t=>{t&&(this.#v("Бой куплен"),this.#w())})})}}
        @pointerenter=${t=>{this.#$(t,"Купить бой",`Новые бои бесплатно в 00:00 по Москве - через ${U(a.resetAt-this._now)}. Каждая следующая покупка дороже вдвое${a.buy?` \xb7 куплено сегодня: ${a.buy}`:""}`)}}
        @pointerleave=${()=>{this.#y()}}>${e?"Точно купить? · ":"+ Купить бой · "}${this.cn(a.price)}</button>`:r.$}
    </div>`}#U(t,a){let e=t.week,i=e?.me??null,n=a.squad,s=e?.list.slice(0,3)??[],o=null!==i&&i.place<=3;return(0,r.q)`<section class="sec topa" aria-label="Топ арены">${tb}
      <div class="tah"><button type="button" class="cupb" aria-label="Открыть рейтинг недели" title="Рейтинг недели" @click=${()=>{this.#j()}}>
          <lg-icon set="arena" name="cup-1"></lg-icon></button>
        <div><span class="lab">Рейтинг</span><b class="big">${a.rating}</b>${i?(0,r.q)`<span class="sub2"><b>${i.place} место</b> за неделю</span>`:r.$}</div></div>
      <ol class="t3">${s.length?s.map(t=>(0,r.q)`<li><span class=${`pl g${t.place}`}>${t.place}</span><b>${this.sq(t.name,t.tag)}</b><span>${t.pts} оч.</span></li>`):(0,r.q)`<li class="e0">Боёв на этой неделе ещё не было - стань первым.</li>`}
        ${i&&n&&!o?(0,r.q)`<li class="gap" aria-hidden="true">···</li>
          <li class="me"><span class="pl plm">${i.place}</span><b>${this.sq(n.members.find(t=>t.key===n.lead)?.nick??a.nick,n.tag)} <em>твой</em></b><span>${i.pts} оч.</span></li>`:r.$}</ol>
      ${e?.est?(0,r.q)`<div class="prize2"><span class="plab">Предполагаемая награда:</span><span class="pzg">
          ${e.est.items.map(t=>(0,r.q)`<span class="pi" title=${tf[t.id]??t.id}><lg-item-art item=${t.id} size="22"></lg-item-art><b>×${t.n}</b></span>`)}
          ${e.est.coins?(0,r.q)`<span class="pi" title="Монеты">${this.cn(e.est.coins,!0)}</span>`:r.$}</span></div>`:r.$}
      ${e?(0,r.q)`<div class="tm"><lg-icon set="arena" name="clock"></lg-icon>до итога недели <b>${U(e.endAt-this._now)}</b></div>`:r.$}
    </section>`}#N(t,a){let e=a.today,i=t.rules.steps;if(!a.hero||!i.length)return r.$;let n=new Set(e.got),s=Math.min(5,e.wins),o=t=>100*Math.max(0,(t-1)/4),l=i.find(t=>!n.has(t.wins)&&s<t.wins)?.wins??null,p=i.find(t=>t.wins===this._chest)??null;return(0,r.q)`<section class="sec wmini" aria-label="Победы сегодня">${tb}
      <div class="dwh"><span class="lab">Победы сегодня</span><span class="dwn"><b>${e.wins}</b> из 5</span></div>
      <div class="bar5"><span class="b5t"><i data-p=${o(s)/100}></i></span>
        ${[25,50,75].map(t=>(0,r.q)`<span class="tk" data-at=${t}></span>`)}
        ${i.map(t=>{let a=n.has(t.wins)?"got":s>=t.wins?"rdy":t.wins===l?"next":"lock";return(0,r.q)`<button type="button" class=${`cm ${a}`} data-at=${o(t.wins)} aria-expanded=${this._chest===t.wins?"true":"false"}
            aria-label=${`${t.wins} ${E(t.wins,"победа","победы","побед")} - подарок${"got"===a?" забран":""}`}
            @click=${()=>{this._chest=this._chest===t.wins?null:t.wins}}><lg-icon set="arena" name=${"got"===a?"chest-open":"chest"}></lg-icon><small>${t.wins}</small></button>`})}
        ${p?(0,r.q)`<div class="chp" data-at=${o(p.wins)} role="dialog" aria-label="Подарок">
          <b>${n.has(p.wins)?"Получено":s>=p.wins?"Можно забрать":`Подарок за ${p.wins} ${E(p.wins,"победу","победы","побед")}`}</b>
          <span class="rw">${p.coins>0?(0,r.q)`<span class="ri"><lg-coins short .n=${p.coins}></lg-coins></span>`:r.$}
            ${p.spheres>0?(0,r.q)`<span class="ri" data-r="rare"><lg-item-art item="enchant_sphere" size="30"></lg-item-art><b>${p.spheres}</b></span>`:r.$}</span>
          ${s<p.wins?(0,r.q)`<small>ещё ${p.wins-s} ${E(p.wins-s,"победа","победы","побед")}</small>`:n.has(p.wins)?r.$:(0,r.q)`<button type="button" class="btn" @click=${()=>{this.#b("arena.chest",{wins:p.wins}).then(t=>{t&&(this._chest=null,this.#v("Подарок забран"),this.#w())})}}>Забрать</button>`}
        </div>`:r.$}
      </div>
    </section>`}#F(t,a,e,i=!1){return(0,r.q)`<div class=${`defw${i?" big":""}`}>${null!==a?(0,r.q)`<span class="dpow">Сила <b>${String(Math.round(a)).replace(/\B(?=(\d{3})+(?!\d))/g," ")}</b></span>`:r.$}
      <div class="scene" data-bg=${this.#q()}>${this.#_(t,e)}</div></div>`}#B(t,a){let e=a.refresh,i="refresh"===this._armed,n=e.left<=0&&e.price>0,s=()=>{this.#b("arena.refresh",{price:e.price}).then(t=>{t&&(this.#v("Соперники обновлены"),this.#w())})},o=(0,r.q)`<div class="sech"><h3><lg-icon set="arena" name="sword"></lg-icon>Соперники</h3><span></span>
      <button type="button" class=${`btn ghost refresh${i?" armed":""}`} ?disabled=${!a.hero} aria-live="polite" @click=${()=>{n?this.#z("refresh",s):s()}}>
        <lg-icon set="arena" name="refresh"></lg-icon>${i?"Точно сменить?":"Другие соперники"}
        <span class="soon2">${n?this.cn(e.price):`бесплатно ${e.left} из ${e.free}`}</span></button></div>`;if(!t.offers.length)return(0,r.q)`${o}<ul class="offs">${[1,2,3].map(()=>(0,r.q)`<li class="sec off ghost" aria-hidden="true">${this.#F([],null,!1)}</li>`)}
        <li class="offnote"><p class="plate">Собранных отрядов пока нет - соперники появятся, когда игроки соберут отряды из 5.</p></li></ul>`;let l=a.why||(a.today.left<=0?"бои на сегодня кончились":"");return(0,r.q)`${o}<ul class="offs" aria-label="Соперники">${t.offers.map(t=>(0,r.q)`<li class="sec off">${tb}
      ${this.#F(t.def,t.power,!1)}
      <div class="offh"><b>${this.sq(t.lead,t.tag)}</b></div>
      <div class="dl">${t.test?(0,r.q)`<span>тестовый бой, без рейтинга</span>`:(0,r.q)`<span class="w">Победа: +${t.win}</span><span class="l">Поражение: −${t.lose}</span>`}</div>
      <button type="button" class="btn cut atk" ?disabled=${!a.canAttack} @click=${()=>{this.#C(t)}}
        @pointerenter=${t=>{!a.canAttack&&l&&this.#$(t,"Атака",l)}} @pointerleave=${()=>{this.#y()}}><lg-icon set="arena" name="sword"></lg-icon>Атака</button>
    </li>`)}</ul>`}#K(t){let a="atk"===t.side;return(0,r.q)`<li class=${t.win?"ok":"bad"} tabindex="0" title=${`${a?"Ты напал на":"На тебя напал"} ${t.tag?`[${t.tag}] `:""}${t.sq} \xb7 ${X(t.at,this._now)} - отчёт о бое`}
      @click=${()=>{this.#u(t.id)}} @keydown=${a=>{"Enter"===a.key&&this.#u(t.id)}}><b>${N(t)}</b><span>${a?"→":"←"} ${t.sq}</span><em>${t.test?"тест":D(t.d)}</em></li>`}#V(t,a){let e=a.squad,i="leave"===this._armed;return(0,r.q)`<section class="sec cdef">${tb}
      <div class="mine"><h3><lg-icon set="arena" name="scroll"></lg-icon>Журнал битв</h3>
        <ol class="jl">${t.mine.length?t.mine.slice(0,4).map(t=>this.#K(t)):(0,r.q)`<li class="e0">Нападений и обороны пока не было.</li>`}</ol>
        <button type="button" class="jrbig" @click=${()=>{this.#M()}}><lg-icon set="arena" name="scroll"></lg-icon>
          <span>Весь журнал${a.newDef?(0,r.q)`<br><small>${a.newDef} ${E(a.newDef,"новое нападение","новых нападения","новых нападений")}</small>`:r.$}</span></button></div>
      <div class="defbtn" role="button" tabindex="0" aria-label="Расставить оборону" @click=${()=>{this.#L()}} @keydown=${t=>{"Enter"===t.key&&this.#L()}}>${this.#F(F(a),e?e.power:null,!0,!0)}</div>
      <div class="side"><h3><lg-icon set="arena" name="shield"></lg-icon>Состав обороны</h3>
        <button type="button" class="btn cut inv" ?disabled=${!a.hero} @click=${()=>{this.#P()}}>+ Пригласить</button>
        <button type="button" class="btn ghost" ?disabled=${!a.hero} @click=${()=>{this._ov="invites"}}><lg-icon set="arena" name="mail"></lg-icon>Приглашения
          ${a.invites.length?(0,r.q)`<span class="badge">${a.invites.length}</span>`:r.$}</button>
        <button type="button" class="btn ghost" ?disabled=${!e?.full} @click=${()=>{this.#L()}}><lg-icon set="arena" name="shield"></lg-icon>Расставить</button>
        ${a.canBots?(0,r.q)`<div class="bots" aria-label="Тестовые боты (администратор)"><span class="lab">Тестовые боты · ${a.bots}</span>
          <button type="button" class="btn ghost" @click=${()=>{this.#b("arena.bots",{op:"add",n:Math.min(3,a.bots+1)}).then(t=>{t&&(this.#v("Боты добавлены: свой отряд добит, отряды ботов - в соперниках"),this.#w())})}}>+ Боты</button>
          <button type="button" class="btn ghost" ?disabled=${!a.bots&&!e?.members.some(t=>t.nick.startsWith("бот "))} @click=${()=>{this.#b("arena.bots",{op:"clear"}).then(t=>{t&&(this.#v("Боты убраны"),this.#w())})}}>Убрать</button></div>`:r.$}
        ${e?(0,r.q)`<button type="button" class=${`btn ghost leave${i?" armed":""}`} aria-live="polite"
          @click=${()=>{this.#z("leave",()=>{this.#b("arena.leave").then(t=>{t&&(this.#v("Ты вышел из отряда"),this.#w())})})}}><lg-icon set="arena" name="exit"></lg-icon>${i?"Точно покинуть?":"Покинуть отряд"}</button>`:r.$}
      </div>
    </section>`}#Y(t){let a=t.me;return(0,r.q)`<div class="wrow"><div class="wleft">${this.#U(t,a)}${this.#N(t,a)}</div><div class="wright">${this.#B(t,a)}</div></div>
      ${this.#V(t,a)}
      ${a.hero&&a.level>=t.rules.minLevel?r.$:(0,r.q)`<div class="lockscr" role="note"><p class="plate">Арена открывается с ${t.rules.minLevel} уровня${a.hero?` - у тебя ${a.level}`:""}</p></div>`}`}#G(t){var a,e,i,n,s,o,l,p,d,c,g,h,x,m,w,u,b,v;let f=t.me,$=f.squad,y=()=>{this.#g()};switch(this._ov){case"rating":return this._rating?function(t,a,e,i){let n,s=a.data,o=(0,r.q)`<div class="tabs2" role="tablist">${["cur","prev"].map(t=>(0,r.q)`<button type="button" role="tab" aria-selected=${a.tab===t?"true":"false"}
    @click=${()=>{a.tab!==t&&e(t)}}>${"cur"===t?"Эта неделя":"Прошлая неделя"}</button>`)}</div>`;if("load"===s)n=(0,r.q)`<p class="note">Загружаем рейтинг…</p>`;else if("down"===s)n=(0,r.q)`<p class="note">Шлюз не ответил - попробуй позже.</p>`;else{var l,p;let a,e,i,o=s.rows.filter(t=>t.place<=3),d=s.rows.filter(t=>t.place>3),c=s.me,g=null!==c&&s.rows.some(t=>t.place===c.place);n=(0,r.q)`<div class="dsub">${"cur"===s.w?(0,r.q)`<lg-icon set="arena" name="clock"></lg-icon><span>итог через <b>${U(s.endAt-t.now)}</b></span><span class="dot">·</span><span>отрядов: <b>${s.count}</b></span><span class="dot">·</span><span>награды - всем отрядам, каждому герою</span>`:(0,r.q)`<span>неделя <b>${l=s.from,p=s.from+6048e5,e=(a=t=>new Date(t+108e5))(l),i=a(p-1),e.getUTCMonth()===i.getUTCMonth()?`${e.getUTCDate()} - ${i.getUTCDate()} ${tr[i.getUTCMonth()]}`:`${e.getUTCDate()} ${tr[e.getUTCMonth()]} - ${i.getUTCDate()} ${tr[i.getUTCMonth()]}`}</b></span>${c?(0,r.q)`<span class="dot">·</span><span>твой отряд - <b>${c.place} место</b></span>`:r.$}<span class="dot">·</span><span>награды выданы всем отрядам</span>`}</div>
      <div class="dbody rtb">${o.length?(0,r.q)`<ol class="ztop">${o.map(a=>{var e;return e=s.given,(0,r.q)`<li class=${`zc zm${a.place}`}><div class="zch"><lg-icon set="arena" name=${`cup-${a.place}`}></lg-icon>
      <span class="zcn"><small>${a.place} место</small><b>${t.sq(a.name,a.tag)}</b><span class="zcpz">${ti(t,a.prize)}${e?(0,r.q)`<small class="zgot">выдано</small>`:r.$}</span></span>
      <span class="zcp"><b>${a.pts}</b><small>очков</small></span></div>
    <div class="wedge5">${a.team.slice(0,5).map((a,e)=>(0,r.q)`<button type="button" class=${`wq q${e}${a.lead?" ld":""}`} title=${a.nick} @click=${e=>{t.pop(e,a)}}>${t.fig(a)}${t.nmOf(a)}</button>`)}</div></li>`})}</ol>`:(0,r.q)`<p class="note">Боёв на этой неделе ещё не было - стань первым.</p>`}
        <ol class="zl">${d.map(a=>tn(t,a,c?.place===a.place))}
          ${c&&!g?(0,r.q)`<li class="zgap" aria-hidden="true">···</li>${tn(t,c,!0)}`:r.$}</ol></div>`}return(0,r.q)`<div class="ov rating" role="dialog" aria-modal="true" aria-labelledby="rt-h"><div class="dlg">${tt("Рейтинг недели",i,o,"rt-h")}${n}</div></div>`}(this,this._rating,t=>{this.#j(t)},y):r.$;case"journal":let k;return this._journal?(a=this,e=this._journal,i={report:t=>{this.#u(t)},close:y,revenge:t=>{this.#O(t)}},n=null!==this._report,k=e.data,(0,r.q)`<div class=${`ov journal${n?" under":""}`} role="dialog" aria-modal="true" aria-labelledby="jr-h"><div class="dlg">${tt("Журнал битв",i.close,r.$,"jr-h")}
    ${"load"===k?(0,r.q)`<p class="note">Загружаем журнал…</p>`:"down"===k?(0,r.q)`<p class="note">Шлюз не ответил - попробуй позже.</p>`:(0,r.q)`
      <div class="dsub"><span><b>${k.rows.length}</b> последних боёв</span><span class="dot">·</span><span>побед <b class="ok">${k.wins}</b>, поражений <b class="bad">${k.losses}</b></span>
        ${k.isNew?(0,r.q)`<span class="dot">·</span><span class="nw"><b>${k.isNew}</b> новых нападения</span>`:r.$}</div>
      <ol class="dbody jl3">${k.rows.length?k.rows.map(t=>{let e;return e="atk"===t.side,(0,r.q)`<li class=${`jr2 ${t.win?"ok":"bad"}${t.isNew?" new":""}`}>
    <span class="jinfo"><span class="jwho"><button type="button" class="jrep" title="Отчёт о бое" aria-label="Отчёт о бое" @click=${()=>{i.report(t.id)}}><lg-icon set="arena" name="scroll"></lg-icon></button>
      <b>${a.sq(t.sq,t.tag)}</b></span><small>${e?"ты напал":"напали на тебя"} · ${X(t.at,a.now)}</small></span>
    ${H(a,t.team)}
    <span class="jd"><em>${N(t)}</em>${t.test?"тест":D(t.d)}<small>рейтинг</small></span>
    <span class="jacts">${t.revenge?(0,r.q)`<button type="button" class="btn cut atk jrv" @click=${()=>{i.revenge(t)}}>Месть</button>`:r.$}</span></li>`}):(0,r.q)`<li class="note">Нападений и обороны пока не было.</li>`}</ol>`}
  </div></div>`):r.$;case"invite":{let t=this._invite;if(!t)return r.$;return function(t,a,e,i){let n=a.data;if("load"===n||"down"===n)return(0,r.q)`<div class="ov c invite" role="dialog" aria-modal="true"><div class="dlg">${tt("Пригласить в отряд",i.close)}<p class="note">${"load"===n?"Загружаем…":"Шлюз не ответил - попробуй позже."}</p></div></div>`;let s=n.squad,o=s.members.length,l=[...new Set([...n.waiting,...a.asked])],p=n.online.filter(t=>"search"===a.tab?"ищет отряд"===t.st:!a.q||t.nick.toLowerCase().startsWith(a.q.toLowerCase()));return(0,r.q)`<div class="ov c invite" role="dialog" aria-modal="true" aria-labelledby="iv-h"><div class="dlg">${tt("Пригласить в отряд",i.close,r.$,"iv-h")}
    <div class="ivs">${s.tag?(0,r.q)`<u class="tag">[${s.tag}]</u> `:r.$}${s.lead} · в отряде <b>${o} из 5</b> · сила <b>${s.power}</b></div>
    <div class="ivsq">${Array.from({length:5},(a,n)=>{let o=s.members[n];return o?(0,r.q)`<span class=${`ivm${o.lead?" ld":""}`}>${o.lead?(0,r.q)`<lg-icon set="arena" name="crown" class="crown"></lg-icon>`:r.$}
        <button type="button" class="ivh" title=${o.nick} @click=${a=>{t.pop(a,o)}}>${t.fig(o)}${t.nmOf(o)}</button>
        ${e&&!o.lead?(0,r.q)`<button type="button" class="ivx" aria-label=${`Исключить ${o.nick}`} title="Исключить" @click=${()=>{i.kick(o.key,o.nick)}}>✕</button>`:r.$}</span>`:(0,r.q)`<span class="ivm emp"><i>+</i><small>свободно</small></span>`})}</div>
    <div class="tabs2 ivt" role="tablist"><button type="button" role="tab" aria-selected=${"nick"===a.tab?"true":"false"} @click=${()=>{i.tab("nick")}}>По нику</button>
      <button type="button" role="tab" aria-selected="false" disabled title="Друзья - скоро">Друзья<span class="soon">скоро</span></button>
      <button type="button" role="tab" aria-selected=${"search"===a.tab?"true":"false"} @click=${()=>{i.tab("search")}}>Поиск</button></div>
    <div class="ivbody">
      ${"nick"===a.tab?(0,r.q)`<form class="ivf" @submit=${t=>{t.preventDefault(),a.q.trim()&&i.ask(a.q.trim())}}>
          <input type="search" placeholder="ник игрока этого канала" aria-label="Ник игрока" maxlength="25" .value=${a.q} @input=${t=>{i.q(t.target.value)}}>
          <button type="submit" class="btn cut inv" ?disabled=${!a.q.trim()||o>=5}>Позвать</button></form>
        <p class="ivh2">Игрок получит приглашение в окне «Арена» и письмом на почту.</p>`:(0,r.q)`<p class="ivh2">Игроки канала, которые сейчас ищут отряд.</p>`}
      <h6><i class="live"></i>${"nick"===a.tab?"Сейчас в сети и без отряда":"Ищут отряд"} <b>${p.length}</b></h6>
      <ul class="ivl">${p.length?p.map(t=>{let a=l.includes(t.nick);return(0,r.q)`<li><span class="ivn"><b>${t.nick}</b><small>${W(t.cls)}, ${t.level} ур. · сила ${t.power}</small></span><span class="ivst">${t.st}</span>
          <button type="button" class=${`btn ${a?"ghost":"cut inv"}`} ?disabled=${a||o>=5} @click=${()=>{i.ask(t.nick)}}>${a?"Позван":"Позвать"}</button></li>`}):(0,r.q)`<li class="mute">Никого не нашли.</li>`}</ul>
    </div>
    ${l.length?(0,r.q)`<div class="ivw"><span>Ждём ответа:</span>${l.map(t=>(0,r.q)`<span class="chip2">${t}</span>`)}</div>`:r.$}
  </div></div>`}(this,t,!$||$.lead===f.key,{tab:a=>{this._invite={...t,tab:a}},q:a=>{this._invite={...t,q:a}},close:y,ask:t=>{this.#b("arena.invite",{nick:t}).then(a=>{a&&this._invite&&(this._invite={...this._invite,q:"",asked:[...this._invite.asked,t]},this.#v(`Приглашение отправлено: ${t}`))})},kick:(t,a)=>{this.#b("arena.kick",{key:t}).then(t=>{t&&(this.#v(`${a} исключён из отряда`),this.#w(),this.#R())})}})}case"invites":return s=this,o=f.invites,l=$?{tag:$.tag,lead:$.members.find(t=>t.key===$.lead)?.nick??f.nick}:null,p={close:y,accept:t=>{this.#b("arena.accept",{sq:t.sq}).then(a=>{a&&(this.#v(`Ты в отряде ${t.from}`),this.#w())})},decline:t=>{this.#b("arena.decline",{sq:t.sq}).then(a=>{a&&this._v&&(this._v={...this._v,me:{...this._v.me,invites:this._v.me.invites.filter(a=>a.sq!==t.sq)}},this.#v(`Приглашение ${t.from} отклонено`))})}},(0,r.q)`<div class="ov c invites" role="dialog" aria-modal="true" aria-labelledby="ip-h"><div class="dlg">${tt("Приглашения",p.close,r.$,"ip-h")}
    <div class="ivs">тебя зовут в отряд: <b>${o.length}</b> · приглашение живёт 3 суток</div>
    ${l?(0,r.q)`<p class="ipnote"><lg-icon set="arena" name="clock"></lg-icon><span>Ты в отряде ${l.tag?(0,r.q)`<u class="tag">[${l.tag}]</u> `:r.$}<b>${l.lead}</b>. Чтобы принять приглашение, сначала покинь свой отряд.</span></p>`:r.$}
    <ul class="ipl">${o.length?o.map(t=>(0,r.q)`<li class="ipc">
        <div class="iph"><span><b>${s.sq(t.from,t.tag)}</b><small>зовёт в отряд · в отряде ${t.n} из 5 · ${X(t.at,s.now)}</small></span>
          <span class="ipr"><span class="ippw">Сила <b>${t.power}</b></span><small><lg-icon set="arena" name="clock"></lg-icon>осталось ${U(t.until-s.now)}</small></span></div>
        ${H(s,t.team,5,"ipsh")}
        <div class="ipb"><button type="button" class="btn cut inv" ?disabled=${!!l} title=${l?"Сначала покинь свой отряд":""} @click=${()=>{p.accept(t)}}>Принять</button>
          <button type="button" class="btn ghost" @click=${()=>{p.decline(t)}}>Отказаться</button></div></li>`):(0,r.q)`<li class="note">Приглашений нет.</li>`}</ul>
  </div></div>`;case"form":{let t,a,e,i,n,s=this._form;if(!s||!$)return r.$;return d=this,c=$.members,g={tag:$.tag,lead:$.members.find(t=>t.key===$.lead)?.nick??f.nick,power:$.power},h=this.#q(),x={close:y,down:(t,a)=>{this.#T(t,a,"form")},swap:(t,a)=>{this.#E(t,a,"form")},pick:t=>{!this.#d&&this._form&&(this._form={...this._form,sel:function(t,a){let[e,r]=t;return e===a?[e,r]:[a,e]}(this._form.sel,t)})},step:(t,a)=>{let e=this._form;if(!e)return;let r=e.sel[t],i=null===r?-1:e.order.indexOf(r),n=e.order[(i+a+e.order.length)%e.order.length]??null;this._form={...e,sel:0===t?[n,e.sel[1]]:[e.sel[0],n]}},auto:()=>{this._form&&(this._form={...this._form,order:[...$.members].sort((t,a)=>(tg[t.cls]??5)-(tg[a.cls]??5)||a.level-t.level).map(t=>t.key)})},save:()=>{let t=this._form;t&&(this._form={...t,busy:!0},this.#b("arena.def",{order:t.order}).then(a=>{if(this._form){if(!a){this._form={...this._form,busy:!1};return}this._v&&(this._v={...this._v,me:{...this._v.me,def:[...t.order]}}),this.#g(),this.#v("Оборона сохранена: вещи героев запомнены")}}))}},t=new Map(c.map(t=>[t.key,t])),a=s.order.join()!==s.saved.join(),e=null!==s.sel[0]?t.get(s.sel[0])??null:null,i=null!==s.sel[1]?t.get(s.sel[1])??null:null,n=(t,a)=>(0,r.q)`<div class=${`rpc fmc${a?" rr2 s2":" s1"}`}>
    <div class="rpcn"><button type="button" class="ib2" aria-label="Предыдущий герой" @click=${()=>{x.step(a,-1)}}>‹</button>
      <span class="rpct">${t?`место: ${th(s.order.indexOf(t.key))}`:"выбери героя на сцене"}</span><button type="button" class="ib2" aria-label="Следующий герой" @click=${()=>{x.step(a,1)}}>›</button></div>
    ${t?Q(d,t,{stats:!1}):(0,r.q)`<p class="note">Щелчок по герою на сцене - он здесь.</p>`}</div>`,(0,r.q)`<div class="ov form" role="dialog" aria-modal="true" aria-labelledby="fm-h"><div class="dlg">${tt("Состав обороны",x.close,r.$,"fm-h")}
    <div class="dsub">${g.tag?(0,r.q)`<u class="tag">[${g.tag}]</u>`:r.$}<b>${g.lead}</b><span class="dot">·</span><span>${c.length} из 5</span><span class="dot">·</span><span>сила <b>${g.power}</b></span>
      <span class="dot">·</span><span>перетащи героя на другого - поменяются местами; щелчок - в сравнение</span></div>
    <div class="dbody fmb">
      <div class="fmg scene" data-bg=${h}>
        <span class="fml r3">сзади</span><span class="fml r2">середина</span><span class="fml r1">впереди</span>
        ${[3,4,1,2,0].map(a=>{let e=s.order[a],i=void 0!==e?t.get(e):void 0;if(!i)return r.$;let n=s.sel[0]===i.key?" sel":s.sel[1]===i.key?" sel s2":"";return(0,r.q)`<button type="button" class=${`fq p${a}${2===a||4===a?" r":""}${n}`} data-k=${i.key} aria-label=${`${i.nick}, ${th(a)}`}
            @pointerdown=${t=>{x.down(t,i.key)}} @click=${()=>{x.pick(i.key)}}>${d.fig(i)}${d.nmOf(i)}</button>`})}
      </div>
      <div class="rp3 fm3">${n(e,0)}<div class="rmid">${Z(d,e,i)}</div>${n(i,1)}</div>
    </div>
    <div class="fmf">${a?(0,r.q)`<span class="fmdirty">есть несохранённые изменения</span>`:r.$}
      <button type="button" class="btn ghost" ?disabled=${s.busy} @click=${x.auto}>Авторасстановка</button>
      <button type="button" class="btn cut inv" ?disabled=${s.busy} @click=${x.save}>Сохранить</button></div>
  </div></div>`}case"atk":{let t,a,e,i,n=this._atk;if(!n||!$)return r.$;return m=this,w=$.members,u={name:$.members.find(t=>t.key===$.lead)?.nick??f.nick,tag:$.tag,power:$.power},b=this.#q(),v={close:y,down:(t,a)=>{this.#T(t,a,"atk")},reset:()=>{this._atk&&(this._atk={...this._atk,order:[...this._atk.def]})},go:()=>{this.#D()},speed:t=>{this._atk&&(this._atk={...this._atk,speed:t})},skip:()=>{this.#l=!0}},t=new Map(w.map(t=>[t.key,t])),a=n.offer,e="fight"===n.phase||"end"===n.phase,i=n.order.join()!==n.def.join(),(0,r.q)`<div class="ov c atk" role="dialog" aria-modal="true" aria-label="Атака"><div class=${`dlg${e?" full":""}`}>
    <div class=${`atf scene${e?" on":""}`} data-bg=${b}>
      <div class=${`plq${e?" gone":""}`} aria-hidden=${e?"true":"false"}><span class="cord l"></span><span class="cord r"></span>
        <span class="pq l"><b>${m.sq(u.name,u.tag)}</b><small>Сила <b>${u.power}</b></small></span><span class="vs">VS</span>
        <span class="pq r"><b>${m.sq(a.lead,a.tag)}</b><small>Сила <b>${a.power}</b></small></span></div>
      ${n.order.map((a,e)=>{let i=t.get(a);return i?tw(m,n,i,e,!1,v):r.$})}
      ${a.def.map((t,a)=>t?tw(m,n,t,a,!0,v):r.$)}
      ${"fight"===n.phase?(0,r.q)`<div class="spd"><span>Скорость</span>${[1,2,4].map(t=>(0,r.q)`<button type="button" class=${n.speed===t?"on":""} @click=${()=>{v.speed(t)}}>×${t}</button>`)}
        <button type="button" class="skip" @click=${v.skip}>Пропустить</button></div>`:r.$}
      ${"end"===n.phase?(0,r.q)`<button type="button" class="aend" @click=${v.close}><span class=${`aw ${n.win?"win":"lose"}`}><b>${n.win?"Победа":"Поражение"}</b><small>${D(n.d)} рейтинга</small></span>
        <small class="ahint">нажми в любом месте, чтобы закрыть</small></button>`:r.$}
    </div>
    ${e?r.$:(0,r.q)`<div class="atb"><button type="button" class="btn ghost" ?disabled=${!i||"prep"!==n.phase} @click=${v.reset}>Как в обороне</button>
      ${n.rv?(0,r.q)`<small class="rvn">Месть: состав - на момент того боя, в бою - нынешний строй отряда</small>`:r.$}
      <span class="sp"></span><button type="button" class="btn ghost" @click=${v.close}>Отмена</button>
      <button type="button" class="btn cut atkgo" ?disabled=${"prep"!==n.phase} @click=${v.go}>${"send"===n.phase?"Бой…":"В бой"}</button></div>`}
  </div></div>`}default:return r.$}}#J(){var t;let a,e,i,n=this._report,s=this._share;return(0,r.q)`${n?function(t,a,e){let i=a.data;if("load"===i||"down"===i||"gone"===i){let t="load"===i?"Загружаем отчёт…":"gone"===i?"Отчёта нет - бой удалён (хранится 30 дней) или его не выкладывали в чат.":"Шлюз не ответил - попробуй позже.";return(0,r.q)`<div class="ov c report" role="dialog" aria-modal="true"><div class="dlg">${tt("Отчёт о бое",e.close)}<p class="note">${t}</p></div></div>`}let n="atk"===i.side,[s,o]=a.sel,l=!0===i.shared,p=t.sq(i.me.name,i.me.tag),d=t.sq(i.foe.name,i.foe.tag),c=l?n?(0,r.q)`<b>${p}</b> напал на <b>${d}</b>`:(0,r.q)`на <b>${p}</b> напал <b>${d}</b>`:n?(0,r.q)`ты напал на <b>${d}</b>`:(0,r.q)`на тебя напал <b>${d}</b>`,g=(0,r.q)`<div class="rpinfo"><span>${X(i.at,t.now)}</span><span class="dot">·</span><span>${c}</span>
    <span class="dot">·</span><span>рейтинг <b class=${i.win?"ok":"bad"}>${D(i.d)}</b></span></div>`,h=t=>Math.max(1,t.length);return(0,r.q)`<div class="ov c report" role="dialog" aria-modal="true" aria-labelledby="rp-h"><div class="dlg">${tt("Отчёт о бое",e.close,g,"rp-h")}
    <div class="dbody"><div class="rvs">
      ${to(t,i.me,`${l?"отряд":"твой отряд"} \xb7 ${n?"нападение":"оборона"}`,s,t=>{e.pick(0,t)},!1)}
      <div class="cx"><span class=${`wpn w-${i.me.style}`} title=${l?"Оружие стиля отряда":"Оружие твоего стиля"}><lg-icon set="arena" name="sword"></lg-icon></span>
        <span class=${`wpn r w-${i.foe.style}`} title="Оружие стиля соперника"><lg-icon set="arena" name="sword"></lg-icon></span>
        <span class=${`cardw ${i.win?"win":"lose"}`}>${i.win?"Победа":"Поражение"}</span></div>
      ${to(t,i.foe,n?"оборона":"напал",o,t=>{e.pick(1,t)},!0)}
    </div>
    <div class="rp3">${tl(t,i.me.team,s,t=>{e.pick(0,(s+t+h(i.me.team))%h(i.me.team))},!1,l)}
      <div class="rmid">${Z(t,i.me.team[s]??null,i.foe.team[o]??null)}
        <div class="rbtns"><button type="button" class="rplay" title="Запись боя" aria-label="Запись боя" @click=${e.play}><lg-icon set="arena" name="play"></lg-icon></button>
          ${l?r.$:(0,r.q)`<button type="button" class="rplay" title="Поделиться отчётом" aria-label="Поделиться отчётом" @click=${e.share}><lg-icon set="arena" name="share"></lg-icon></button>`}</div></div>
      ${tl(t,i.foe.team,o,t=>{e.pick(1,(o+t+h(i.foe.team))%h(i.foe.team))},!0)}</div></div>
  </div></div>`}(this,n,{close:()=>{this._report=null,this._share=null,this.rep&&this.dispatchEvent(new CustomEvent("lg-rep-done",{bubbles:!0,composed:!0}))},play:()=>{this.#v("Запись боя - вместе с полем боя на сервере Арены")},share:()=>{this.#A()},pick:(t,a)=>{if(this._report){let e=[...this._report.sel];e[t]=a,this._report={...this._report,sel:e}}}}):r.$}
      ${s?(t={pick:t=>{this._share&&(this._share={...this._share,to:t,note:null})},nick:t=>{this._share&&(this._share={...this._share,nick:t,to:"nick",note:null})},send:()=>{this.#S()},close:()=>{this._share=null}},a=(a,e,i,n)=>(0,r.q)`<button type="button" role="radio" aria-checked=${s.to===a?"true":"false"}
    class=${`shr${s.to===a?" on":""}`} @click=${()=>{t.pick(a)}}><i>${e}</i><span><b>${i}</b><small>${n}</small></span><u></u></button>`,e=t.close,i=t.send,(0,r.q)`<div class="ov c share" role="dialog" aria-modal="true" aria-labelledby="sh-h"><div class="dlg">${tt("Поделиться отчётом",e,r.$,"sh-h")}
    <div class="shp"><lg-icon set="arena" name="scroll"></lg-icon><span><b>Отчёт о бое</b><small>${s.title}</small></span></div>
    <div class="shl" role="radiogroup" aria-label="Куда отправить"><h6>Чаты</h6>${tp.map(t=>a(t.id,t.icon,t.name,t.sub))}
      <h6>Личные</h6>${null===s.dms?(0,r.q)`<p class="mute">Загружаем разговоры…</p>`:s.dms.map(t=>a(t.id,"✉",t.name,"личный разговор"))}
      <label class=${`shr shn${"nick"===s.to?" on":""}`}><i>✎</i><input aria-label="Ник игрока" placeholder="Ник игрока" maxlength="25" .value=${s.nick}
        @focus=${()=>{t.pick("nick")}} @input=${a=>{t.nick(a.target.value)}}></label></div>
    ${s.note?(0,r.q)`<p class="shnote" role="status">${s.note}</p>`:r.$}
    <div class="shb"><button type="button" class="btn ghost" @click=${e}>Отмена</button><button type="button" class="btn cut inv" ?disabled=${s.busy} @click=${i}>${s.busy?"Отправляем…":"Отправить"}</button></div>
  </div></div>`):r.$}
      ${this._pop?(0,r.q)`<div class=${`hpop${this._pop.up?" above":""}`} role="dialog" aria-label=${`Герой ${this._pop.h.nick}`}>${Q(this,this._pop.h)}</div>`:r.$}`}render(){let t=this._v;return(0,r.q)`<lg-window ?open=${this.open} heading="Арена 5×5" @lg-close=${()=>{this.#f()}}>
      ${t?this.#X(t.me):r.$}
      <div class="av-root">
        ${t?this.#Y(t):"slow"===this._fail?(0,r.q)`<p class="note">Слишком часто - подожди немного и открой окно снова.</p>`:"down"===this._fail?(0,r.q)`<p class="note">Шлюз не ответил - попробуй позже.</p>`:(0,r.q)`<p class="note">Загружаем Арену…</p>`}
        ${this._tip?(0,r.q)`<div class="tip" role="tooltip"><b>${this._tip.title}</b>${this._tip.text}</div>`:r.$}
      </div>
      ${t?this.#G(t):r.$}${t||this._report?this.#J():r.$}
      ${this._toast?(0,r.q)`<div class=${`toast${this._toast.bad?" bad":""}`} role="status">${this._toast.text}</div>`:r.$}
    </lg-window>
    <lg-item-tip .entry=${this._itip?.entry??null} .anchor=${this._itip?.el??null}></lg-item-tip><lg-stat-tip .stat=${this._stip?.key??null} .anchor=${this._stip?.el??null}></lg-stat-tip>`}}customElements.define("lg-arena-window",t$)},xJ(t,a,e){var r=e("K"),i=e("jC"),n=e("bV"),s=e("m"),o=e("tGU");e("PP");class l extends i.o{static properties={entry:{attribute:!1},anchor:{attribute:!1},_items:{state:!0}};static styles=[i.o.styles,r.A`
    :host { position: fixed; z-index: 60; pointer-events: none; width: ${260}px; }
    :host(:not([shown])) { display: none; }
    .tip { box-sizing: border-box; display: grid; gap: 6px; padding: 10px 12px; border: 3px solid var(--rc, var(--gw-line)); border-radius: var(--gw-rc);
      background: var(--gw-card); box-shadow: 0 4px 0 var(--gw-line); color: var(--gw-ink); font-size: 14px; line-height: 1.35; }
    .r-common { --rc: var(--gw-r-common); } .r-uncommon { --rc: var(--gw-r-uncommon); } .r-rare { --rc: var(--gw-r-rare); }
    .r-epic { --rc: var(--gw-r-epic); } .r-legendary { --rc: var(--gw-r-legendary); }
    .top { display: grid; grid-template-columns: auto 1fr; gap: 10px; align-items: center; }
    h4 { margin: 0; font: 700 15px/1.2 var(--gw-tx); color: var(--rc, var(--gw-title)); }
    .sub { color: var(--gw-mute); }
    /* stats are the main content: own plate, larger and brighter; the description stays quiet */
    dl { display: grid; grid-template-columns: 1fr auto; gap: 3px 12px; margin: 0; padding: 7px 9px; border-radius: var(--gw-rc);
      background: color-mix(in srgb, var(--rc, var(--gw-line)) 14%, var(--gw-soft)); }
    dt { font: 600 14px/1.3 var(--gw-tx); color: var(--gw-ink); }
    dd { margin: 0; font: 800 15px/1.3 var(--gw-tx); color: var(--gw-title); text-align: right; }
    p { margin: 0; }
    .desc { font-size: 14px; font-style: italic; color: var(--gw-mute); opacity: .8; }
  `];constructor(){super(),new n.A(this),this.entry=null,this.anchor=null,this._items=null}willUpdate(t){super.willUpdate(t),this._items||s.A().then(t=>{t&&(this._items=t)}),this.toggleAttribute("shown",!!this.entry&&!!this.anchor)}updated(t){super.updated(t);let a=this.anchor;if(!this.entry||!a)return;let e=a.getBoundingClientRect(),r=this.offsetHeight,i=e.right+10+260<=innerWidth?e.right+10:Math.max(4,e.left-10-260),n=Math.max(4,Math.min(e.top,innerHeight-r-4));this.style.setProperty("left",`${Math.round(i)}px`),this.style.setProperty("top",`${Math.round(n)}px`)}render(){let t=this.entry;if(!t)return(0,r.q)``;let a=s.P(t.item),e=a?o.b(a):null,i=a?.name??t.item,n=a&&s.$(a,()=>{this.requestUpdate()});return(0,r.q)`<div class="tip r-${a?.rarity??"common"}" role="tooltip">
      <div class="top"><lg-item-art item=${t.item} size="44" .n=${t.n} .enh=${t.enh}></lg-item-art>
        <div><h4>${i}${t.enh>0?` +${t.enh}`:""}</h4>
          <div class="sub">${e?`${e.rarity}${e.slot?` \xb7 ${e.slot}`:""}`:"Вещи нет в каталоге"}</div></div></div>
      ${e?.who?(0,r.q)`<p>${e.whoRu}: <b>${e.who}</b></p>`:r.$}
      ${t.n>1?(0,r.q)`<p>В стопке: ${t.n} шт.</p>`:r.$}
      ${e&&e.stats.length?(0,r.q)`<dl>${e.stats.map(t=>(0,r.q)`<dt>${t.ru}</dt><dd>${t.v}</dd>`)}</dl>`:r.$}
      ${n?(0,r.q)`<p class="desc">${n}</p>`:r.$}
    </div>`}}customElements.get("lg-item-tip")||customElements.define("lg-item-tip",l)},fi(t,a,e){let r="lg-chat-share";e.d(a,{},{J:"lg-arena-report",M:function(t,a){return new Promise(e=>{let i={to:t,att:a,done:e};globalThis.dispatchEvent(new CustomEvent(r,{detail:i})),i.taken||e("Чат не открыт - обнови страницу")})},n:r})},ph(t,a,e){var r=e("K"),i=e("jC"),n=e("lA");class s extends i.o{static properties={stat:{attribute:!1},anchor:{attribute:!1}};static styles=[i.o.styles,r.A`
    :host { position: fixed; z-index: 60; pointer-events: none; width: ${240}px; }
    :host(:not([shown])) { display: none; }
    .tip { box-sizing: border-box; display: grid; gap: 4px; padding: 9px 12px; border: 3px solid var(--gw-line); border-radius: var(--gw-rc);
      background: var(--gw-card); box-shadow: 0 4px 0 var(--gw-line); color: var(--gw-ink); font-size: 14px; line-height: 1.35; }
    h4 { margin: 0; font: 700 15px/1.2 var(--gw-tx); color: var(--gw-title); }
    p { margin: 0; }
  `];constructor(){super(),this.stat=null,this.anchor=null}willUpdate(t){super.willUpdate(t),this.toggleAttribute("shown",!!this.stat&&!!n.$[this.stat]&&!!this.anchor)}updated(t){let a,e;super.updated(t);let r=this.anchor;if(!this.hasAttribute("shown")||!r)return;let i=r.getBoundingClientRect(),n=this.offsetHeight;i.right+10+240<=innerWidth?(a=i.right+10,e=i.top):i.left-10-240>=0?(a=i.left-10-240,e=i.top):(a=i.left+i.width/2-120,e=i.bottom+10),a=Math.max(4,Math.min(a,innerWidth-240-4)),e=Math.max(4,Math.min(e,innerHeight-n-4)),this.style.setProperty("left",`${Math.round(a)}px`),this.style.setProperty("top",`${Math.round(e)}px`)}render(){let t=this.stat?n.$[this.stat]:void 0;return t?(0,r.q)`<div class="tip" role="tooltip"><h4>${t.name}</h4><p>${t.text}</p></div>`:(0,r.q)``}}customElements.get("lg-stat-tip")||customElements.define("lg-stat-tip",s)},lA(t,a,e){let r=e("B").h,i=new Set(["crit","dodge","pierce","healPow"]);e.d(a,{},{$:{hp:{name:"Здоровье",text:"Сколько урона герой выдержит в бою. На нуле герой падает."},atk:{name:"Физический урон",text:"Сила ударов оружием: мечом, топором, луком. Главное для легионеров и лучников."},mag:{name:"Магический урон",text:"Сила заклинаний и лечения. Главное для магов и жрецов."},def:{name:"Броня",text:"Уменьшает физический урон: удары, когти, стрелы, камни ловушек. От магии не спасает - для неё есть сопротивление."},crit:{name:"Шанс крита",text:"Как часто удар и лечение получаются критическими - сильнее обычного."},critDmg:{name:"Сила крита",text:"Во сколько раз критический удар сильнее обычного. Здесь - прибавка от надетых вещей."},dodge:{name:"Уклонение",text:"Шанс полностью избежать физического удара. От магии не увернуться."},pierce:{name:"Пробивание",text:"Какую часть брони врага не замечают твои удары и заклинания."},healPow:{name:"Сила лечения",text:"Насколько сильнее твоё лечение. Главное для жрецов."},luck:{name:"Удача",text:"На Арене решает, кто ходит раньше: первым ходит герой с наибольшей удачей."},resist:{name:"Сопротивление",text:"Уменьшает магический урон: заклинания, яд, огонь, лёд. Как броня, только от магии."}},K:function(t,a){let e=String(Math.round((Number.isFinite(a)?a:0)*10)/10).replace(".",",");return"critDmg"===t?`+${e}%`:i.has(t)?`${e}%`:e},V:function(t){let a=Math.max(1,Math.ceil(t/6e4)),e=Math.floor(a/60);return e?`${e} ч${a%60?` ${a%60} мин`:""}`:`${a} мин`},_:{left:["helmet","armor","trinket"],right:["weapon","shield"]},h:r,i:[{key:"crit",ru:"Шанс крита"},{key:"critDmg",ru:"Сила крита"},{key:"dodge",ru:"Уклонение"},{key:"pierce",ru:"Пробивание"},{key:"healPow",ru:"Сила лечения"},{key:"luck",ru:"Удача"},{key:"resist",ru:"Сопротивление"}],m:[{key:"hp",ru:"ХП"},{key:"atk",ru:"Физ. урон"},{key:"mag",ru:"Маг. урон"},{key:"def",ru:"Броня"}]})}}]);