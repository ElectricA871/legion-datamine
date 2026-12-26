"use strict";(globalThis.rspackChunklegion_build||=[]).push([[8333],{Q(t,e,a){a.r(e),a.d(e,{LGLanding:()=>G,LINE_MS:()=>F});var i=a("K"),r=a("jC"),s=a("Y"),o=a("I0"),n=a("c");let l=["Новые зрители? Отлично. Свежие души.","Вы пришли посмотреть стрим? Стрим посмотрит на вас.","Я читаю чат. Каждое слово. И запоминаю.","Ещё одно «го» в чате - и я заберу ваши души.","Модераторы! Где мои модераторы? А, точно - я их съел.","Ваши эмодзи не спасут вас.","Донаты? Мне донатят страхом.","Подписка на меня - это подписка на ужас. Без отмены.","Ваши ники я выгравирую на ступенях трона.","Лаги? Это не лаги. Это я замедляю время.","Я стримлю уже тысячу лет. Ни одного зрителя не отпустил.","Где мой кофе? А, неважно. Мне хватит вашего страха.","Я чувствую ваш страх. Он пахнет попкорном.","Не толпитесь. Я успею ко всем.","Улыбаюсь? Нет. Это маска. Под ней - хуже.","Кто-то из вас уже хочет домой. Я знаю, кто.","Кнопка «Войти» не кусается. В отличие от меня.","Войти через Twitch? Смело. Выйти будет сложнее.","Только для тестеров? Ничего, я подожду. У меня вечность.","Отряд внизу думает, что он страшный. Мило.","Ты уже минуту читаешь мои реплики. Я польщён.","Передай стримеру привет. И проклятие.","Не смотри в красный глаз. Ну вот, посмотрел.","Корону я не снимаю даже на ночь.","Цепь на груди - подарок прошлого отряда. Последний.","Игра на тридцать тысяч онлайн? Как раз мне на ужин.","Печати светятся. Это не красиво. Это угроза.","Курсор дрожит над кнопкой. Я это вижу.","Обновил сайт. Старый сгорел. Не спрашивай.","Гости здесь надолго не задерживаются. Входи.","Ты листаешь? Тут нечего листать. Тут только я."],p=["Ха. Ха. Ха.","Смешно. Мне - да.","Ой, не могу. Отряд."],d=["Не смотреть!","Отвернулись. Быстро.","Это… не то, что вы думаете.","Маска. Просто. Съехала."],g=(t,e)=>[Math.cos(t)*e,Math.sin(t)*e],h=t=>t.toFixed(1),c=t=>`M${t} 0A${t} ${t} 0 1 1 ${-t} 0A${t} ${t} 0 1 1 ${t} 0Z`,f=t=>`M${t.map(([t,e])=>`${h(t)} ${h(e)}`).join(" L")} Z`,m=2*Math.PI,x=(t,e,a=.22)=>(0,i.J)`<path class="gl" d=${t} stroke-width=${h(4*e)} stroke-opacity=${a}/><path class="ln" d=${t} stroke-width=${e}/>`,b=Array.from({length:72},(t,e)=>{let a=e/72*m,[i,r]=g(a,95),[s,o]=g(a,e%6?99:103);return`M${h(i)} ${h(r)} L${h(s)} ${h(o)}`}).join(" "),u=f(Array.from({length:8},(t,e)=>g(e/8*m*3-Math.PI/2,68))),v=f(Array.from({length:4},(t,e)=>g(e/4*m+Math.PI/4,60))),w=f(Array.from({length:4},(t,e)=>g(e/4*m,60))),y=f(Array.from({length:3},(t,e)=>g(e/3*m-Math.PI/2,46))),$=f(Array.from({length:3},(t,e)=>g(e/3*m+Math.PI/2,46))),k=Array.from({length:8},(t,e)=>g(e/8*m-Math.PI/2,74)),M=function(){let t=42,e=e=>e[Math.floor((t=16807*t%0x7fffffff)/0x7fffffff*e.length)],a=[];for(let t=0;t<18;t++){let r=t/18*m-Math.PI/2,s=["M0 -6 L0 6"];for(let t=e([1,2]);t>0;t--){let t=e([-6,-2,2]),a=e([-1,1]);s.push(`M0 ${t} L${4*a} ${t+e([-4,4])}`)}let[o,n]=g(r,84);a.push((0,i.J)`<g transform=${`translate(${h(o)} ${h(n)}) rotate(${h(180*r/Math.PI+90)})`}>${x(s.join(" "),1.6,.18)}</g>`)}return a}(),z=t=>(0,i.q)`<svg class="seal-svg" viewBox="-125 -125 250 250" aria-hidden="true">
  <defs><radialGradient id=${t}><stop class="st0" offset="0"/><stop class="st1" offset=".55"/><stop class="st2" offset="1"/></radialGradient></defs>
  <circle class="s-aura" r="124" fill=${`url(#${t})`} />
  <g class="s-out">${x(c(104),2.2)}${x(c(90),1.2)}${x(b,1.2,.14)}${M}</g>
  <g class="s-mid">${x(u,1.6)}${x(c(74),1)}${k.map(([t,e])=>(0,i.J)`<circle class="sf" cx=${h(t)} cy=${h(e)} r="3"/>`)}</g>
  <g class="s-in">${x(v,1.4,.16)}${x(w,1.4,.16)}${x(y,1.8)}${x($,1.8)}${x(c(24),1.6)}
    <circle class="sf" r="9"/><circle class="sc" r="16"/></g>
</svg>`;var A=a("FT"),L=a.p+"_legion/img/giant-dd6eb286.webp",q=a.p+"_legion/img/mask-under-05ee8147.webp",P=a.p+"_legion/img/mask-piece-4c0570af.webp",Q=a.p+"_legion/img/crowd-9b47bba6.webp";let F=6500,I=()=>5e3+500*Math.floor(21*Math.random()),Z=()=>.5>Math.random()?-1:1,Y=t=>t[Math.floor(Math.random()*t.length)],j={look(){let t=Z()*(4+2*Math.random()),e=`translateX(${.8*t}px) rotate(${t}deg)`;return[[{transform:"none"},{transform:e,offset:.2},{transform:e,offset:.8},{transform:"none"}],2200]},laugh(){let t=[{transform:"none"}];for(let e=0;e<8;e++)t.push({transform:`translateY(${e%2?0:-3}px) rotate(${e%2?.8:-.8}deg)`});return t.push({transform:"none"}),[t,1300]},loom(){let t=`translateY(8px) rotate(${2*Z()}deg) scale(1.06)`;return[[{transform:"none"},{transform:t,offset:.45},{transform:t,offset:.65},{transform:"none"}],3200]},breathe:()=>[[{transform:"none"},{transform:"translateY(-5px) scale(1.035)",offset:.45},{transform:"none"}],2400]},C=(0,i.J)`<path d="M4.3 2 3 5.4V19h4.6v3h2.6l3-3h3.7L22 13.8V2H4.3Zm15.9 10.9-3 3h-4.6l-2.6 2.6v-2.6H6.1V3.8h14.1v9.1ZM17.4 6.6v5.2h-1.8V6.6h1.8Zm-4.8 0v5.2h-1.8V6.6h1.8Z"/>`;class G extends r.o{static properties={login:{},line:{state:!0},out:{state:!0}};static styles=[r.o.styles,i.A`
    :host {
      display: block; --bg: #0d0b09; --gold: #caa55c; --gold-hi: #e8c77d; --tx: 'Golos Text', 'Segoe UI', system-ui, sans-serif;
      --wt: 'Russo One', 'Golos Text', system-ui, sans-serif; --ease: cubic-bezier(.2, .7, .2, 1); --seal: #ffd58a; --seal-glow: #ff8a2c;
      /* giant width follows the screen height: everything fits one screen from 640 px of height */
      --zw: clamp(220px, calc((100svh - 645px) / .98), 540px);
      color: var(--gw-ink); font: 400 16px/1.5 var(--tx);
    }
    a { color: inherit; }
    :focus-visible { outline: 3px solid var(--gold-hi); outline-offset: 3px; border-radius: 6px; }
    .page { position: relative; isolation: isolate; overflow: hidden; min-height: 100svh; display: grid; grid-template-rows: auto 1fr auto;
      background:
        radial-gradient(ellipse 30% 38% at 50% 26%, rgba(255, 58, 74, .24), transparent 70%),
        radial-gradient(ellipse 80% 45% at 50% 78%, rgba(214, 120, 40, .22), transparent 70%),
        radial-gradient(ellipse 80% 50% at 50% 0, #241c12 0, transparent 70%),
        linear-gradient(180deg, #17120d 0%, #110e0b 60%, var(--bg) 100%); }

    .top { position: relative; z-index: 5; display: flex; align-items: center; gap: 16px; padding: 12px 24px; }
    .brand { display: flex; align-items: center; gap: 12px; text-decoration: none; }
    .brand .mark { width: 26px; height: 26px; border: 2px solid var(--gold); transform: rotate(45deg) scale(.75); }
    .brand b { font: 400 20px/1 'Forum', Georgia, serif; letter-spacing: .12em; text-transform: uppercase; color: var(--gold); }
    .top .btn { margin-left: auto; }

    /* main button of the game window: 3px outline, highlight on top, shadow below, press moves down */
    .btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 8px 24px;
      background: var(--gw-acc); color: var(--gw-on-acc); border: 3px solid var(--gw-line); border-radius: 12px; text-decoration: none;
      font: 400 15px/1 var(--wt); cursor: pointer;
      box-shadow: inset 0 3px 0 rgba(255, 255, 255, .35), inset 0 -4px 0 rgba(0, 0, 0, .22), 0 4px 0 #0a0806;
      transition: transform .15s var(--ease), background-color .2s var(--ease), box-shadow .15s var(--ease); }
    .btn svg { width: 20px; height: 20px; flex: none; fill: currentColor; }
    .btn:hover { background: #d9b46a; }
    .btn:active { transform: translateY(3px); box-shadow: inset 0 3px 0 rgba(255, 255, 255, .35), inset 0 -2px 0 rgba(0, 0, 0, .22), 0 1px 0 #0a0806; }
    .btn.big { min-height: 58px; padding: 12px 40px; font-size: 18px; }
    .link { color: var(--gw-mute); text-decoration: underline; text-underline-offset: 4px; text-decoration-color: #5a4a33; transition: color .2s var(--ease); }
    .link:hover { color: var(--gw-ink); }

    /* scene: the giant rises from behind the window */
    .stage { position: relative; z-index: 2; align-self: center; width: min(820px, calc(100% - 48px)); margin: 0 auto; padding-bottom: 24px; }
    .float { position: relative; z-index: 1; animation: hover 6s ease-in-out infinite; }
    .giant { position: relative; z-index: 1; width: var(--zw); margin: 0 auto calc(var(--zw) * -.276); pointer-events: none; }
    .giant img { display: block; width: 100%; height: auto; }
    /* gestures act on the whole body (pivot at the bottom, like .zk-gm in the game); the mask and the hand are layers of the same frame */
    .gbody { position: relative; transform-origin: 50% 100%; }
    .giant .m-under, .giant .m-piece { position: absolute; inset: 0; height: 100%; }
    .giant .m-under { opacity: 0; }
    .giant .m-piece { transform-origin: ${50}% ${24.26}%; }
    /* the hand is in a frame down to the window bottom: it rises from under the window and is hidden below it (gesture sets the frame height and --ht) */
    .hand-clip { position: absolute; left: 0; top: 0; width: 100%; height: 0; overflow: hidden; pointer-events: none; }
    .hand-pt { position: absolute; left: ${5.4}%; top: calc(var(--ht, 0px) * ${.4876}); width: ${29.12}%; height: auto; opacity: 0;
      overflow: visible; transform-origin: ${40.78}% ${18.82}%; }
    .hand-pt path { fill: #000; }
    .glow { position: absolute; left: 60.5%; top: 37%; width: 22%; aspect-ratio: 1; translate: -50% -50%; border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 58, 74, .55), rgba(255, 58, 74, 0) 65%); animation: eye 2.4s ease-in-out infinite; }
    @keyframes hover { 50% { transform: translateY(-6px); } }
    @keyframes eye { 0%, 100% { opacity: .45; } 50% { opacity: 1; } }

    /* seals at the head sides: three rings rotate at different speeds, the glow breathes */
    .seal { position: absolute; z-index: 0; top: calc(var(--zw) * .22); width: calc(var(--zw) * .36); aspect-ratio: 1; pointer-events: none; }
    .seal.l { right: calc(50% + var(--zw) * .44); }
    .seal.r { left: calc(50% + var(--zw) * .44); }
    .seal-svg { display: block; width: 100%; height: 100%; overflow: visible; }
    .seal-svg g { transform-box: fill-box; transform-origin: center; }
    .seal-svg .gl { fill: none; stroke: var(--seal-glow); stroke-linecap: round; stroke-linejoin: round; }
    .seal-svg .ln { fill: none; stroke: var(--seal); stroke-linecap: round; stroke-linejoin: round; }
    .seal-svg .sf { fill: var(--seal); }
    .seal-svg .sc { fill: var(--seal-glow); opacity: .35; }
    .seal-svg .st0 { stop-color: var(--seal-glow); stop-opacity: .5; }
    .seal-svg .st1 { stop-color: var(--seal-glow); stop-opacity: .16; }
    .seal-svg .st2 { stop-color: var(--seal-glow); stop-opacity: 0; }
    .seal-svg .s-out { animation: spin 70s linear infinite; }
    .seal-svg .s-mid { animation: spin 40s linear infinite reverse; }
    .seal-svg .s-in { animation: spin 26s linear infinite; }
    .seal.r .seal-svg g { animation-direction: reverse; }
    .seal.r .seal-svg .s-mid { animation-direction: normal; }
    .seal-svg .s-aura { animation: aura 4s ease-in-out infinite; }
    @keyframes spin { to { transform: rotate(1turn); } }
    @keyframes aura { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }

    /* speech plate in the window style, breathes with the giant (same .float group) */
    .say { position: absolute; z-index: 3; left: calc(50% + var(--zw) * .3); top: calc(var(--zw) * -.03); width: max-content; max-width: 290px;
      margin: 0; animation: say .6s var(--ease) 1.1s both; }
    .say b { position: relative; z-index: 1; display: inline-block; margin: 0 0 -10px 14px; padding: 5px 12px 4px; background: #8a1a2a;
      color: var(--gw-on-hi); border: 3px solid var(--gw-line); border-radius: 8px; font: 400 14px/1.2 var(--wt); letter-spacing: .08em;
      text-transform: uppercase; box-shadow: 0 3px 0 rgba(0, 0, 0, .45); }
    .say p { position: relative; margin: 0; padding: 16px 16px 12px; min-height: 64px; display: flex; align-items: center;
      background: var(--gw-bg); border: 4px solid var(--gw-line); border-radius: 14px; color: var(--gw-ink); font: 600 17px/1.35 var(--tx);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, .06), 0 5px 0 rgba(0, 0, 0, .45), 0 16px 40px rgba(0, 0, 0, .45); }
    .say p::before, .say p::after { content: ''; position: absolute; top: 22px; border-style: solid; border-color: transparent; }
    .say p::before { left: -17px; border-width: 10px 15px 10px 0; border-right-color: var(--gw-line); }
    .say p::after { left: -10px; top: 25px; border-width: 7px 11px 7px 0; border-right-color: var(--gw-bg); }
    .say .line { display: block; transition: opacity .35s var(--ease), transform .35s var(--ease); }
    .say .line.out { opacity: 0; transform: translateY(6px); }
    @keyframes say { from { opacity: 0; transform: translateY(8px) scale(.96); } }

    /* login window as the game window, the «Легион» style */
    .win { position: relative; z-index: 2; padding: 40px 40px 24px; text-align: center; background: var(--gw-bg); color: var(--gw-ink);
      border: 5px solid var(--gw-line); border-radius: var(--gw-r);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, .06), 0 8px 0 rgba(0, 0, 0, .45), 0 30px 70px rgba(0, 0, 0, .55); }
    .eyebrow { margin: 0 0 12px; font: 400 14px/1 var(--wt); letter-spacing: .18em; text-transform: uppercase; color: var(--gold); }
    h1 { margin: 0; font: 400 clamp(34px, 5vw, 60px)/1.05 var(--wt); color: var(--gold-hi); text-wrap: balance; }
    .lead { max-width: 36em; margin: 16px auto 0; font-size: 18px; color: #d9ccb0; text-wrap: pretty; }
    .cta { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 16px 24px; margin-top: 24px; }
    .note { margin: 16px 0 0; font-size: 14px; color: var(--gw-mute); }

    /* legion squad: game figures in all channel styles, a shadow below */
    .crowd { position: relative; z-index: 1; height: clamp(100px, 17svh, 180px); margin-top: calc(-1 * clamp(40px, 6svh, 70px)); overflow: hidden;
      pointer-events: none; animation: march 1.2s var(--ease) .3s both; }
    .crowd img { position: absolute; left: 50%; bottom: 0; width: max(100%, 1200px); height: auto; translate: -50% 0; }
    .crowd::after { content: ''; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(13, 11, 9, .7), rgba(13, 11, 9, 0) 45%); }
    @keyframes march { from { opacity: 0; transform: translateY(30px); } }

    /* sparks from the glow: fly up and fade (parameters - CSSOM on first render) */
    .embers { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
    .embers i { position: absolute; bottom: -10px; left: var(--x); width: var(--z, 3px); height: var(--z, 3px); border-radius: 50%;
      background: #ffb04a; box-shadow: 0 0 6px 2px rgba(255, 120, 40, .6); opacity: 0; animation: ember var(--d, 9s) linear var(--w, 0s) infinite; }
    @keyframes ember {
      0% { opacity: 0; transform: translate(0, 0); }
      10% { opacity: .9; }
      70% { opacity: .5; }
      100% { opacity: 0; transform: translate(var(--dx, 30px), -70svh); }
    }

    .foot { position: relative; z-index: 3; display: flex; gap: 24px; align-items: center; padding: 12px 24px; background: var(--bg);
      border-top: 1px solid #241f18; font-size: 14px; color: var(--gw-mute); }
    .foot .v { margin-left: auto; }

    /* low screen (laptop 1440×900): a more compact window - more room for the giant */
    @media (max-height: 980px) and (min-width: 561px) {
      :host { --zw: clamp(240px, calc((100svh - 540px) / .98), 540px); }
      .win { padding: 24px 40px 16px; }
      h1 { font-size: clamp(32px, 4.2vw, 50px); }
      .lead { margin-top: 12px; font-size: 17px; }
      .cta { margin-top: 16px; }
      .btn.big { min-height: 52px; }
      .note { margin-top: 12px; }
      .crowd { height: clamp(90px, 14svh, 130px); }
    }
    @media (max-width: 900px) {
      .seal { width: calc(var(--zw) * .28); }
      .say { left: auto; right: 0; max-width: 210px; }
      .say p { font-size: 15px; }
      .say p::before, .say p::after { display: none; }
    }
    @media (max-width: 560px) {
      :host { --zw: clamp(190px, 60vw, 260px);   /* the landing line is longer - the giant is a bit smaller */ }
      .seal { display: none; }
      .top { padding: 12px 16px; }
      .brand b { font-size: 18px; }
      .top .btn { padding: 8px 16px; }
      .stage { width: calc(100% - 24px); }
      .say { top: calc(var(--zw) * .55); right: -6px; max-width: 150px; }
      .say b { font-size: 13px; }
      .say p { font-size: 14px; padding: 12px 12px 8px; min-height: 0; }
      .win { padding: 24px 16px 16px; }
      .lead { font-size: 15px; }
      .cta .btn { width: 100%; }
      .foot { flex-wrap: wrap; gap: 2px 16px; padding: 8px 16px; }   /* two rows, still one screen */
      .foot .v { margin-left: 0; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation: none !important; transition: none !important; }
      .embers { display: none; }
    }
  `];#t=new s.e(this);#e=new o.g(this,{ms:()=>this.#a(),bg:this.#t,tick:()=>{this.#i()}});#r="function"==typeof matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;#s=0;#o=Date.now()+F;#n=this.#r?1/0:Date.now()+I();#l=!1;#p="dev";constructor(){super(),this.login="",this.line=l["0"],this.out=!1}get ticking(){return this.#e.running}connectedCallback(){super.connectedCallback(),this.#p=document.querySelector('meta[name="legion-version"]')?.getAttribute("content")??"dev"}firstUpdated(){let t=5,e=()=>(t=16807*t%0x7fffffff)/0x7fffffff;for(let t of this.renderRoot.querySelectorAll(".embers i"))t.style.setProperty("--x",`${8+Math.floor(85*e())}%`),t.style.setProperty("--d",`${(7+6*e()).toFixed(1)}s`),t.style.setProperty("--w",`-${(12*e()).toFixed(1)}s`),t.style.setProperty("--dx",`${Math.round(120*e()-60)}px`),t.style.setProperty("--z",`${[2,3,3,4][Math.floor(4*e())]}px`)}#a(){return Math.min(this.#o,this.#n)-Date.now()}#i(){let t=Date.now();t>=this.#o&&this.#d(),!(t<this.#n)&&(this.#n=t+I(),this.#l||this.gesture(this.#g()))}#d(){let t;do t=Math.floor(Math.random()*l.length);while(t===this.#s)this.#s=t,this.say(l[t])}say(t){if(this.#o=Date.now()+F,this.#r){this.line=t;return}this.out=!0,n.u(350).then(()=>{this.line=t,this.out=!1})}#g(){let t=Math.random();return t<.22?"mask":t<.47?"look":t<.62?"laugh":t<.82?"loom":"breathe"}#h(t){return this.renderRoot.querySelector(t)}#c(){return this.#h(".giant").clientWidth/707.3}async gesture(t){if(this.#l)return;if("mask"===t)return void await this.#f();let[e,a]=j[t](),i=this.#c(),r=e.map(t=>({...t,transform:String(t.transform).replace(/(-?[\d.]+)px/g,(t,e)=>`${(3*e*i).toFixed(1)}px`)}));"laugh"===t&&.5>Math.random()&&this.say(Y(p)),this.#l=!0;try{await this.#h(".gbody").animate(r,{duration:1.3*a,easing:"ease-in-out"}).finished}finally{this.#l=!1}}async #f(){this.#l=!0;try{let t=this.#c(),e=7.073*t,a=this.#h(".gbody"),i=this.#h(".m-under"),r=this.#h(".m-piece"),s=this.#h(".hand-pt"),o=this.#h(".hand-clip"),l=`translate(${(-1.2*e).toFixed(1)}px,${(4*e).toFixed(1)}px) rotate(-7deg)`;o.style.height=`${this.#h(".win").getBoundingClientRect().bottom-6-a.getBoundingClientRect().top}px`,o.style.setProperty("--ht",`${this.#h(".g-orig").clientHeight}px`);let p=(e,a)=>`translate(${(e*t).toFixed(1)}px,${(a*t).toFixed(1)}px)`;i.style.opacity="1",await r.animate([{transform:"none"},{transform:`translate(0,${e.toFixed(1)}px) rotate(-2deg)`,offset:.3},{transform:"none",offset:.45},{transform:l}],{duration:520,fill:"forwards",easing:"ease-in"}).finished,.6>Math.random()&&this.say(Y(d)),await n.u(500),s.style.opacity="1",await s.animate([{transform:p(0,620)},{transform:p(0,0)}],{duration:700,fill:"forwards",easing:"cubic-bezier(.2,.8,.3,1)"}).finished,s.animate([{transform:p(0,0)},{transform:p(4,-26)},{transform:p(0,-8)}],{duration:380,fill:"forwards",easing:"ease-out"}),await r.animate([{transform:l},{transform:"none"}],{duration:380,fill:"forwards",easing:"ease-out"}).finished,i.style.opacity="0",await n.u(260),await s.animate([{transform:p(0,-8)},{transform:p(0,620)}],{duration:600,fill:"forwards",easing:"ease-in"}).finished,s.style.opacity="0"}finally{this.#l=!1}}render(){let t=A.Y();return(0,i.q)`<div class="page">
      <header class="top">
        <a class="brand" href="/" aria-label="Легион - на главную"><span class="mark" aria-hidden="true"></span><b>Легион</b></a>
        <a class="btn" href=${this.login}><svg viewBox="0 0 24 24" aria-hidden="true">${C}</svg>Войти</a>
      </header>
      <main class="stage" aria-labelledby="hero-h">
        <div class="seal l">${z("sgl")}</div>
        <div class="seal r">${z("sgr")}</div>
        <div class="float">
          <div class="giant" aria-hidden="true">
            <div class="gbody">
              <img class="g-orig" src=${L} width=${1414} height=${1776} alt="">
              <img class="m-under" src=${q} alt="">
              <img class="m-piece" src=${P} alt="">
              <span class="glow"></span>
              <div class="hand-clip"><svg class="hand-pt" viewBox=${"-84 -140 206 744"} aria-hidden="true"><path d=${"M-40 20 Q-30 -30 20 -36 Q66 -30 70 10 Q62 50 34 60 L46 600 L-58 600 L-44 40 Z M22 -30 Q48 -78 84 -110 L110 -134 L94 -100 Q70 -64 48 -20 Z M50 -6 Q90 -26 102 -2 L118 22 L94 12 Q80 18 66 18 Z M46 22 Q86 12 96 36 L108 62 L86 46 Q74 52 56 46 Z M-34 6 Q-58 -14 -66 -40 L-80 -66 L-56 -46 Q-42 -28 -22 -14 Z"} /></svg></div>
            </div>
          </div>
          <figure class="say" aria-label="Реплика Закхуэля">
            <b>Закхуэль</b>
            <p><span class="line ${this.out?"out":""}" aria-live="polite">${this.line}</span></p>
          </figure>
        </div>
        <section class="win">
          <p class="eyebrow">Легион не ждёт эфира</p>
          <h1 id="hero-h">Поход Легиона</h1>
          <p class="lead">Думал, без стримера можно отдохнуть? Твой герой так не думает: качайся, крепни и днём, и ночью. А когда стример выходит в эфир - отряд идёт туда, куда в одиночку лучше не соваться.</p>
          <div class="cta"><a class="btn big" href=${this.login}><svg viewBox="0 0 24 24" aria-hidden="true">${C}</svg>Войти через Twitch</a></div>
          <p class="note">Сейчас новая игра открыта только тестерам.</p>
        </section>
      </main>
      <div>
        <div class="crowd" aria-hidden="true"><img src=${Q} alt=""></div>
        <footer class="foot">
          <a class="link" href="/game">Об игре</a>
          <a class="link" href="/legal/terms">Условия</a>
          ${t?(0,i.q)`<a class="link" href=${t} target="_blank" rel="noopener">Статус игры</a>`:i.$}
          <span class="v">версия ${this.#p}</span>
        </footer>
      </div>
      <div class="embers" aria-hidden="true">${Array.from({length:16},()=>(0,i.q)`<i></i>`)}</div>
    </div>`}}customElements.define("lg-landing",G)}}]);