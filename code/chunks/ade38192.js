"use strict";(globalThis.rspackChunklegion_build||=[]).push([[4014],{U9(t,e,i){var a=i("K"),r=i("jC"),s=i("bV"),n=i("VE");i("cs");class o extends r.o{static properties={n:{type:Number},icons:{type:Boolean},short:{type:Boolean},parts:{type:Number},fit:{type:Boolean},_cut:{state:!0}};static styles=[a.A`
    :host { display: inline-flex; vertical-align: middle; min-width: 0; max-width: 100%; }   /* long style coin names wrap inside (.w wrap), never wider than the place */
    .w { display: inline-flex; flex-wrap: var(--lg-coin-wrap, wrap); align-items: center; justify-content: inherit; gap: 2px var(--lg-coin-gap, 8px); }   /* --lg-coin-wrap: nowrap keeps the sum on one line (buttons, totals) */
    :host([parts]) .w { flex-wrap: nowrap; }   /* parts: one line, only the larger coins (the full sum is a hint) */
    .p { display: inline-flex; align-items: center; gap: var(--lg-coin-igap, 4px); white-space: nowrap; }
    /* icon is --lg-coin-size × the style's --gw-coin-k: style coin pictures fill the cell differently («Котики» fish take 2/3 of the height, the Legion coin almost all; next/client/static/styles/channel-styles.css) */
    lg-icon { --lg-icon-size: calc(var(--lg-coin-size, 18px) * var(--gw-coin-k, 1)); }
  `];#t=0;#e=null;#i=new s.A(this);constructor(){super(),this.n=0,this.icons=!1,this.short=!1,this.parts=0,this.fit=!1,this._cut=!1}connectedCallback(){super.connectedCallback(),this.fit&&("function"==typeof ResizeObserver&&(this.#e=new ResizeObserver(()=>{(!this._cut||this.clientWidth>this.#t+.5)&&(this._cut=!1,this.#a())}),this.#e.observe(this)),document.fonts?.ready.then(()=>{this.isConnected&&(this._cut=!1,this.#a())}))}disconnectedCallback(){super.disconnectedCallback(),this.#e?.disconnect(),this.#e=null}willUpdate(t){(t.has("n")||t.has("parts"))&&(this._cut=!1)}updated(){this.#a()}#a(){if(!this.fit||this._cut||this.parts<2||!this.clientWidth)return;let t=this.renderRoot.querySelector(".w");t&&t.scrollWidth>this.clientWidth+.5&&(this.#t=this.clientWidth,this._cut=!0)}render(){let t=this.#i.style,e=n.g(this.n,t);return(0,a.q)`<span class="w" role="img" aria-label=${e} title=${this.short||this.parts>0?e:a.$}>${(this.parts>0?n.O(this.n,t).slice(0,this._cut?1:this.parts):n.O(this.n,t)).map(t=>(0,a.q)`<span class="p" aria-hidden="true"><lg-icon name=${`coin-${t.key}`}></lg-icon>${this.icons?a.$:this.short?this.parts>0?function(t){if(t<1e3)return String(t);if(t<1e4){let e=Math.floor(t/100)/10;return`${String(e).replace(".",",")}к`}return`${Math.floor(t/1e3)}к`}(t.n):t.n:(0,a.q)`${t.n} ${t.word}`}</span>`)}</span>`}}customElements.get("lg-coins")||customElements.define("lg-coins",o)},vI(t,e,i){let a=t=>String(t).padStart(2,"0");function r(t,e,i,a){let r=Math.abs(Math.trunc(t)),s=r%10,n=r%100;return 1===s&&11!==n?e:s>=2&&s<=4&&(n<12||n>14)?i:a}i.d(e,{},{B:function(t){return"fight"===t?"Боёв пока нет. После боя сюда придёт письмо с итогом боя.":"Здесь пока пусто."},L:r,R:function(t){let e=new Map;for(let i of t){let t=`${i.item}+${i.enh}`,a=e.get(t);a?a.n+=i.n:e.set(t,{...i})}return[...e.values()]},Z:{game:"Игра",admin:"Администратор",streamer:"Стример",guild:"Гильдия",player:"Игрок",fight:"Бой"},_:function(t,e){return t.items.length?e?{text:"забирается",cls:"busy"}:{text:"вложение",cls:""}:t.took?{text:"забрано",cls:"done"}:null},a:function(t){let e=new Date(t);return Number.isNaN(e.getTime())?"":`${a(e.getDate())}.${a(e.getMonth()+1)} в ${a(e.getHours())}:${a(e.getMinutes())}`},i:function(t,e=Date.now()){let i=function(t,e=Date.now()){let i=new Date(t).getTime();return Number.isNaN(i)?0:Math.max(0,Math.ceil((i-e)/864e5))}(t.until,e),a=`${i} ${r(i,"день","дня","дней")}`;if(!t.items.length)return{text:i?`Удалится через ${a}`:"Удалится сегодня",keep:!1};let s=t.items.length>1?"вещи лягут в сумку, нет места - сгорят":"вещь ляжет в сумку, нет места - сгорит";return{text:i?`Через ${a} ${s}`:`Сегодня ${s}`,keep:!0}},l:function(t,e,i){return`${t} из ${e}${i?` \xb7 новых ${i}`:""}`},m:{fight:"Бой",guild:"Гильдия",player:"От игроков",system:"Система"},n:function(t,e=new Date){let i=new Date(t);return Number.isNaN(i.getTime())?"":i.toDateString()===e.toDateString()?`${a(i.getHours())}:${a(i.getMinutes())}`:i.toDateString()===new Date(e.getTime()-864e5).toDateString()?"вчера":`${a(i.getDate())}.${a(i.getMonth()+1)}`}})},Me(t,e,i){i.r(e);var a=i("K"),r=i("jC"),s=i("m"),n=i("c"),o=i("P"),l=i("gP"),d=i("bV"),p=i("p5"),h=i("VE"),g=i("B"),c=i("vI");i("e"),i("PP"),i("U9");let w={game:(0,a.J)`<path d="M12 3l7 3v5c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>`,admin:(0,a.J)`<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>`,streamer:(0,a.J)`<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>`,guild:(0,a.J)`<path d="M5 21V4"/><path d="M5 4h12l-2 4 2 4H5"/>`,fight:(0,a.J)`<path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6M16 16l4 4M19 21l2-2"/><path d="M9.5 6.5L13 3h3v3l-3.5 3.5"/><path d="M5 14l4 4M7 17l-3 3M3 19l2 2"/>`},u=(0,a.J)`<path d="M15 7l-6.5 6.5a2 2 0 0 0 3 3L18 10a4 4 0 0 0-6-6l-6.5 6.5a6 6 0 0 0 9 9L20 14"/>`,b=(0,a.J)`<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>`,m=(0,a.J)`<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>`,x=t=>(0,a.q)`<svg viewBox="0 0 24 24" aria-hidden="true">${t}</svg>`,v=(t,e)=>"game"===t.kind||"fight"===t.kind?s.g(e):e;class f extends r.o{static properties={open:{type:Boolean,reflect:!0},ch:{type:String},_page:{state:!0},_tab:{state:!0},_sel:{state:!0},_view:{state:!0},_narrow:{state:!0},_busy:{state:!0},_ask:{state:!0},_got:{state:!0},_toast:{state:!0},_fail:{state:!0},_items:{state:!0},_more:{state:!0}};static styles=[r.o.styles,a.A`
    :host { display: contents; }
    /* window size: up to 1180×860, by screen */
    lg-window { --lg-win-w: 1180px; --lg-win-h: min(740px, calc(100dvh - 32px)); --lg-win-head-line: var(--gw-page-bd, 2px dashed var(--gw-sep));
      --lg-win-head-inset: 18px; --lg-win-head-pad: 12px 0 8px; --lg-win-head-gap: 0; }
    /* header: sections of the mail as the «Герой» tabs (the same --gw-tab-* knobs), the count at the right */
    .hd { display: flex; align-items: center; flex-wrap: wrap; gap: 6px 14px; }
    .cnt { margin-left: auto; color: var(--gw-mute); font: 700 13.5px var(--gw-tx); }
    .body { box-sizing: border-box; display: flex; flex-direction: column; height: 100%; min-height: 0; }
    .mmain { flex: 1; min-height: 0; display: grid; grid-template-columns: 380px minmax(0, 1fr); gap: 12px; padding: 14px 0 0; }
    /* the list is a compartment like the letter: letters inside, actions of the section at its bottom */
    .mlist { box-sizing: border-box; min-height: 0; display: flex; flex-direction: column; gap: 8px; padding: 10px 10px 2px; border-radius: var(--gw-rc);
      border: var(--gw-panel-bw, 3px) solid var(--gw-panel-line, var(--gw-line)); background: var(--gw-panel-pat, none), var(--gw-card); box-shadow: var(--gw-panel-sh, none); }
    .mfl { display: flex; flex-wrap: wrap; gap: 6px; }
    .mfl button { display: inline-flex; align-items: center; justify-content: center; gap: 6px; min-height: var(--gw-tab-h, 40px); padding: 4px 14px; cursor: pointer; white-space: nowrap;
      border: var(--gw-tab-bd, 2px solid var(--gw-line)); border-radius: var(--gw-tab-r, var(--gw-rt)); background: var(--gw-tab-pat, none), var(--gw-tab); color: var(--gw-on-tab);
      clip-path: var(--gw-tab-clip, none); box-shadow: var(--gw-tab-sh, none); font: var(--gw-tab-font, var(--gw-btw, 400) 14px/1 var(--gw-bt));
      text-transform: var(--gw-tab-case, none); letter-spacing: var(--gw-tab-ls, normal); }
    .mfl button[aria-selected="true"] { background: var(--gw-tab-sel, var(--gw-sel-pat, var(--gw-tab-pat, none))), var(--gw-sel); color: var(--gw-on-sel);
      border-color: var(--gw-tab-sel-line, var(--gw-line)); box-shadow: var(--gw-tab-sel-sh, var(--gw-tab-sh, none)); }
    .nb { box-sizing: border-box; min-width: 20px; padding: 0 5px; border-radius: 99px; background: var(--gw-badge); color: var(--gw-on-badge); font: 800 13px/20px var(--gw-tx); text-align: center; }
    .mul { flex: 1; min-height: 0; overflow: auto; margin: 0; padding: 2px 6px 6px 2px; list-style: none; display: flex; flex-direction: column; gap: 6px; overscroll-behavior: contain; }
    .mit { position: relative; box-sizing: border-box; width: 100%; display: grid; grid-template-columns: 42px minmax(0, 1fr) auto; gap: 2px 10px; align-items: center;
      padding: 8px 10px; border-radius: var(--gw-rc); border: var(--gw-item-bd, 2px solid var(--gw-sep)); background: var(--gw-item, var(--gw-panel-pat, none), var(--gw-card)); color: var(--gw-ink);
      text-align: left; cursor: pointer; font: 500 14px var(--gw-tx); }
    .mit:hover, .mit.new { border-color: var(--gw-line); }
    .mit.sel { border-color: var(--gw-line); box-shadow: 0 0 0 3px var(--gw-post-sel, var(--gw-acc)); }
    /* new-letter mark is a style knob (red pin button in a corner); empty - a bar on the left */
    .mit.new::before { content: ''; position: absolute; left: var(--gw-new-x, -2px); top: var(--gw-new-y, 10px); bottom: var(--gw-new-b, 10px); width: var(--gw-new-w, 5px);
      height: var(--gw-new-h, auto); border-radius: var(--gw-new-r, 0 4px 4px 0); background: var(--gw-new, var(--gw-badge)); box-shadow: var(--gw-new-sh, none); }
    .av { grid-row: 1 / 3; display: grid; place-items: center; width: 42px; height: 42px; border-radius: var(--gw-av-r, 50%); border: 2px solid var(--gw-av-line, var(--gw-line)); background: var(--gw-av, var(--kc));
      color: color-mix(in srgb, var(--kc) var(--gw-av-own, 0%), var(--gw-on-k)); font: 900 18px var(--gw-hd); }   /* --gw-av with --gw-av-own: 100% - a quiet disc, the sender color is only in the sign */
    .av svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
    .k-game { --kc: var(--gw-k-game); } .k-admin { --kc: var(--gw-k-admin); } .k-streamer { --kc: var(--gw-k-streamer); } .k-guild { --kc: var(--gw-k-guild); }
    .k-player { --kc: var(--gw-k-player); } .k-fight { --kc: var(--gw-k-fight); }
    .fr { min-width: 0; display: flex; align-items: baseline; gap: 6px; }
    .fr b { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: var(--gw-from-font, var(--gw-btw, 400) 14px var(--gw-bt)); }   /* sender font: --gw-from-font */
    .fr small { flex: none; color: var(--gw-mute); font: 700 13px var(--gw-tx); text-transform: uppercase; letter-spacing: .03em; }
    .at { color: var(--gw-mute); font: 700 14px var(--gw-tx); white-space: nowrap; }
    .tt { grid-column: 2 / 4; min-width: 0; display: flex; align-items: center; gap: 6px; }
    .tt > span:first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .mit.new .tt > span:first-child { font-weight: 800; }
    .mit:not(.new) .tt > span:first-child { color: var(--gw-mute); }
    /* «вложение» uses the «Ур.» knobs of «Герой» (tape), «забрано» the «Скоро» knobs (dashed frame) */
    .clip { flex: none; display: inline-flex; align-items: center; gap: 3px; margin-left: auto; padding: 0 7px; border-radius: var(--gw-pill-r, 99px); background: var(--gw-pill, var(--gw-hi));
      color: var(--gw-on-pill, var(--gw-on-hi)); clip-path: var(--gw-pill-clip, none); rotate: var(--gw-pill-tilt, 0deg); font: 800 13px/19px var(--gw-tx); }
    .clip.done, .clip.busy { border: var(--gw-m-bd, 0); border-radius: var(--gw-m-r, 99px); background: var(--gw-m-bg, var(--gw-chip)); color: var(--gw-m-ink, var(--gw-ink));
      clip-path: none; rotate: 0deg; }
    .clip svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; }
    .mempty { margin: auto; padding: 30px 14px; text-align: center; color: var(--gw-mute); }
    .mempty.err { color: var(--gw-badtx); }
    .mmore { padding: 8px; text-align: center; color: var(--gw-mute); font: 700 14px var(--gw-tx); list-style: none; }
    .mbot { display: flex; justify-content: space-between; gap: 8px; padding: 2px 4px 0; border-top: var(--gw-mbot-line, 0); }
    .mlink { display: inline-flex; align-items: center; gap: 6px; min-height: 36px; padding: 4px 6px; border: 0; border-radius: 8px; background: none; color: var(--gw-ink);
      font: 700 13.5px var(--gw-tx); cursor: pointer; transition: transform .08s ease-out; }
    .mlink svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
    /* available: backdrop on hover (--gw-mlink-hov, else a quarter of the style accent) and the title color text, press (--gw-press, as buttons); unavailable: muted, no response */
    .mlink:not([aria-disabled="true"]):hover { background: var(--gw-mlink-hov, color-mix(in srgb, var(--gw-acc) 26%, transparent)); color: var(--gw-title); }
    .mlink:not([aria-disabled="true"]):active { transform: var(--gw-press); }
    .mlink[aria-disabled="true"] { color: var(--gw-mute); cursor: default; opacity: .75; }
    @media (prefers-reduced-motion: reduce) { .mlink { transition: none; } }
    /* letter */
    /* letter uses the «Герой» compartment knobs (frame, pattern, shadow); the stamp on the empty space is --gw-post-crest-a|b and the x-seal seal */
    .mview { box-sizing: border-box; min-height: 0; overflow: auto; padding: 14px 16px; border-radius: var(--gw-rc); border: var(--gw-panel-bw, 3px) solid var(--gw-panel-line, var(--gw-line));
      background: var(--gw-panel-pat, none), var(--gw-card); box-shadow: var(--gw-panel-sh, none); clip-path: var(--gw-panel-clip, none);   /* chipped edge */
      display: flex; flex-direction: column; gap: 12px; overscroll-behavior: contain; }
    .mview > * { flex: none; }
    /* the letter is a sheet over the free height: the title and the sender, the text, the seal with the sender's sign; a long text scrolls in it.
       --gw-paper|on-paper|paper-title|paper-mute|paper-sh - the sheet, --gw-paper-seal: grid - the seal (then --gw-lh-av: none hides the round sign of the title) */
    .mview > .sheet { position: relative; box-sizing: border-box; flex: 1 1 auto; display: flex; flex-direction: column; gap: 14px; min-height: 150px; overflow: auto; padding: 18px 24px; border-radius: var(--gw-rc);
      background: var(--gw-paper, var(--gw-soft)); color: var(--gw-on-paper, var(--gw-ink)); box-shadow: var(--gw-paper-sh, none); }
    .sheet > * { flex: none; }
    .seal { display: var(--gw-paper-seal, none); align-self: flex-end; margin-top: auto; place-items: center; width: 66px; height: 66px; border-radius: 50%; pointer-events: none;
      background: var(--gw-badge); box-shadow: inset 0 0 0 5px rgba(0, 0, 0, .16), 0 2px 4px rgba(0, 0, 0, .35);
      color: var(--gw-title); font: 400 30px/1 var(--gw-hd); }
    .seal svg { width: 34px; height: 34px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .mback { display: none; }
    .lh { display: flex; gap: 12px; align-items: center; padding-bottom: var(--gw-lh-pb, 0); border-bottom: var(--gw-lh-line, 0); }
    .lh .av { display: var(--gw-lh-av, grid); width: 52px; height: 52px; font-size: 22px; flex: none; }
    .lh .av svg { width: 30px; height: 30px; }
    .lh h3 { margin: 0; font: var(--gw-hdw, 400) var(--gw-lh-fs, 21px)/1.15 var(--gw-hd); color: var(--gw-paper-title, var(--gw-title)); overflow-wrap: anywhere; -webkit-text-stroke-width: var(--gw-hd-stroke, 0); }   /* letter stroke: --gw-hd-stroke */
    .lh h3:focus { outline: none; }
    .from { margin-top: 4px; color: var(--gw-paper-mute, var(--gw-mute)); font-size: 14px; }
    .from b { color: var(--gw-on-paper, var(--gw-ink)); }
    .kch { display: inline-block; padding: var(--gw-kch-pad, 0 7px); margin-right: 4px; border-radius: 99px; background: var(--gw-kch, var(--kc)); color: var(--gw-kch-ink, var(--gw-on-k)); border: var(--gw-kch-bd, 1.5px solid var(--gw-line));
      font: 800 13px/18px var(--gw-tx); text-transform: uppercase; }
    .term { display: inline-flex; align-items: center; gap: 6px; padding: 2px 10px; border: var(--gw-term-bd, 0); border-radius: var(--gw-term-r, 99px);
      background: var(--gw-term, var(--gw-chip)); color: var(--gw-ink);
      font: 700 14px/22px var(--gw-tx); }
    .term.keep { background: var(--gw-term-keep, var(--gw-hi)); color: var(--gw-on-term-keep, var(--gw-on-hi)); }
    .lbody { font-size: 16px; line-height: 1.55; white-space: pre-wrap; overflow-wrap: anywhere; }
    .lbody .mute { color: inherit; opacity: .75; }
    .att { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 8px; padding: var(--gw-att-pad, 12px); border-radius: var(--gw-rc); border: var(--gw-att-bd, 2px dashed var(--gw-line));
      background: var(--gw-att, var(--gw-soft)); }
    .att.taken { border-style: solid; border-color: var(--gw-sep); }
    .att h4 { margin: 0; display: flex; align-items: center; gap: 8px; font: var(--gw-hdw, 400) 15px var(--gw-hd); color: var(--gw-title); }
    .att h4 span { margin-left: auto; font: 700 14px var(--gw-tx); color: var(--gw-mute); text-align: right; }
    .agrid { display: flex; flex-wrap: wrap; gap: 8px; }
    .ai { position: relative; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: 4px; width: 92px; padding: 8px 6px 6px;
      border-radius: calc(var(--gw-rc) * .8); border: var(--gw-ai-bd, 2px solid var(--gw-line)); background: var(--gw-ai, var(--gw-slot, var(--gw-card))); box-shadow: var(--gw-slot-sh, none);
      color: var(--gw-ink); text-align: center; font: inherit; }
    button.ai { cursor: pointer; }
    button.ai:hover { box-shadow: 0 0 0 3px var(--gw-acc); }
    button.ai[aria-disabled="true"] { cursor: default; box-shadow: none; }
    .pic { display: grid; place-items: center; width: 56px; height: 56px; border-radius: var(--gw-pic-r, 12px); background: var(--gw-pic, var(--rb)); box-shadow: inset 0 0 0 2px var(--rr); --lg-art-size: 46px; }
    /* frame is the rarity color (as in the «Герой» bag), the fill is the soft style one */
    .ai { --rb: var(--gw-soft); --rr: var(--gw-r-common); }
    .r-uncommon { --rr: var(--gw-r-uncommon); } .r-rare { --rr: var(--gw-r-rare); } .r-epic { --rr: var(--gw-r-epic); } .r-legendary { --rr: var(--gw-r-legendary); }
    .r-coins { --rr: var(--gw-title); }
    .ai b { font: 700 13px/1.15 var(--gw-tx); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .ai small { color: var(--gw-mute); font: 700 12px/1.15 var(--gw-tx); }
    .q { position: absolute; top: var(--gw-q-y, 4px); right: var(--gw-q-x, 4px); min-width: 22px; padding: 0 5px; border-radius: 99px; clip-path: var(--gw-n-clip, none); background: var(--gw-n, var(--gw-toast));
      color: var(--gw-on-n, var(--gw-on-toast)); font: 800 13px/18px var(--gw-tx); }
    /* letter coins as style icons (lg-coins): gold, silver, bronze side by side */
    .pic lg-coins { --lg-coin-size: 22px; --gw-coin-k: 1; justify-content: center; max-width: 52px; }   /* 52 px tile: two coins in a row; no style correction (--gw-coin-k, coins.ts), with it one per row and a taller tile */
    .ai.r-coins { width: auto; min-width: 92px; max-width: 200px; }
    .ai.r-coins b { -webkit-line-clamp: 3; }
    .row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .ok { display: inline-flex; align-items: center; gap: 6px; font-weight: 800; }
    /* one row of actions: the term at the left, buttons at the right, the main one last */
    .lacts { display: flex; align-items: center; justify-content: flex-end; gap: 10px; }
    .lacts .term { margin-right: auto; min-width: 0; }
    .lacts .btn { flex: none; }
    .lacts .btn { min-height: var(--gw-bh, 44px); }
    .lacts .btn:not(.ghost) { min-width: 160px; }
    .btn[aria-disabled="true"], .btn:disabled { opacity: .75; cursor: default; }
    .mul::-webkit-scrollbar, .mview::-webkit-scrollbar { width: 12px; }
    .mul::-webkit-scrollbar-track, .mview::-webkit-scrollbar-track { background: var(--gw-soft); border-radius: 99px; box-shadow: inset 0 0 0 2px var(--gw-sep); }
    .mul::-webkit-scrollbar-thumb, .mview::-webkit-scrollbar-thumb { background: var(--gw-acc); border: 2px solid var(--gw-line); border-radius: 99px; }
    button:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 2px; }
    .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
    /* dialogs over the window: confirmation and «Забрано!» */
    .mask { position: fixed; inset: 0; z-index: 110; display: grid; place-items: center; padding: 16px; background: rgba(0, 0, 0, .45); }
    .mask.gotm { background: rgba(0, 0, 0, .55); }
    .box { box-sizing: border-box; width: min(420px, 100%); display: flex; flex-direction: column; gap: 12px; padding: 16px 18px; border-radius: var(--gw-rc);
      border: var(--gw-page-bd, 3px solid var(--gw-line)); background: var(--gw-card); color: var(--gw-ink); box-shadow: 0 16px 40px rgba(0, 0, 0, .4); }
    .box > b { font: var(--gw-hdw, 400) 18px var(--gw-hd); color: var(--gw-title); }
    .box p { margin: 0; font-size: 14px; }
    .box .row { justify-content: flex-end; }
    .box .btn { min-height: var(--gw-bh, 42px); min-width: 0; }
    .box.got { position: relative; overflow: hidden; width: min(380px, 100%); gap: 8px; padding: 14px 16px; align-items: center; text-align: center; animation: gbox .35s cubic-bezier(.2, 1.4, .4, 1) backwards; }
    .box.got > :not(.rays) { position: relative; }   /* rays sit behind, out of flow (else the window grows by their size) */
    .rays { position: absolute; left: 50%; top: 34px; width: 300px; height: 300px; margin: -150px 0 0 -150px; border-radius: 50%; pointer-events: none;
      background: repeating-conic-gradient(from 0deg, var(--gw-rays) 0 10deg, transparent 10deg 24deg); animation: grays 14s linear infinite; opacity: .9; }
    .box.got > b { font-size: 24px; line-height: 1.1; animation: gtitle .5s .1s cubic-bezier(.2, 1.6, .4, 1) backwards; }
    .box.got p { color: var(--gw-mute); font-size: 14px; }
    .ggrid { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; margin: 0; }
    .ggrid .ai { width: 80px; padding: 6px 4px 5px; }
    .ggrid .ai { animation: gpop .45s cubic-bezier(.2, 1.5, .4, 1) backwards; }
    .ggrid .ai:nth-child(2) { animation-delay: .37s; } .ggrid .ai:nth-child(3) { animation-delay: .49s; } .ggrid .ai:nth-child(4) { animation-delay: .61s; }
    .ggrid .ai:nth-child(n+5) { animation-delay: .73s; } .ggrid .ai:first-child { animation-delay: .25s; }
    .box.got .gleft { color: var(--gw-badtx); font-weight: 700; }
    .box.got .row { justify-content: center; }
    .box.got .btn { min-width: 140px; min-height: var(--gw-bh, 38px); }
    @keyframes gbox { from { opacity: 0; transform: scale(.7); } }
    @keyframes gtitle { from { opacity: 0; transform: translateY(-14px) scale(.6); } }
    @keyframes gpop { from { opacity: 0; transform: translateY(16px) scale(.4) rotate(-8deg); } }
    @keyframes grays { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { .box.got, .box.got *, .rays { animation: none !important; } }
    /* phone: list and letter in turns */
    @media (max-width: 640px) {
      .mmain { grid-template-columns: minmax(0, 1fr); padding: 8px 0; }
      .mmain.view .mlist { display: none; }
      .mmain:not(.view) .mview { display: none; }
      .mview { padding: 12px; border-width: 2px; }
      .mback { display: inline-flex; align-items: center; align-self: flex-start; }
      .lh h3 { font-size: calc(var(--gw-lh-fs, 21px) - 3px); }
      .mfl { display: contents; }   /* the count stands in the last row of the sections */
      .ai { width: calc(33.3% - 6px); }
      .att h4 span { display: none; }
      .lacts .btn { flex: 1; }
      .hd { gap: 6px; }
      .mview > .sheet { flex: 1 0 auto; overflow: visible; }
      .lacts { flex-wrap: wrap; }
      .lacts .term { flex-basis: 100%; }
      .mlink { font-size: 14px; }
    }
  `];#r=null;#s=null;#n=null;#o=null;#l=0;#d=0;#p=!1;constructor(){super(),this.open=!1,this.ch="",this._page=null,this._tab="system",this._sel=null,this._view="list",this._narrow=!1,this._busy=[],this._ask=null,this._got=null,this._toast=null,this._fail=null,this._items=null,this._more=!1}#i=new d.A(this);#h=()=>{this._narrow=!!this.#r?.matches};#g=t=>{if("Escape"===t.key&&this.open){if(this._got){t.stopPropagation(),this._got=null;return}if(this._ask){t.stopPropagation(),this.#c(!1);return}this._narrow&&"view"===this._view&&(t.stopPropagation(),this._view="list")}};connectedCallback(){super.connectedCallback(),this.#r=matchMedia("(max-width: 640px)"),this.#r.addEventListener("change",this.#h),this.#h(),document.addEventListener("keydown",this.#g,!0),this._items||s.A().then(t=>{t&&(this._items=t)})}disconnectedCallback(){this.#r?.removeEventListener("change",this.#h),document.removeEventListener("keydown",this.#g,!0),this.#s?.disconnect(),this.#s=null,this.#n=null,this.#o=null,super.disconnectedCallback()}willUpdate(t){if(super.willUpdate(t),!this.open){this.#p=!1;return}!this.#p&&this.ch&&(this.#p=!0,this.#w(null))}updated(t){super.updated(t);let e=this.renderRoot.querySelector(".mmore"),i=this.renderRoot.querySelector(".mul");i!==this.#n&&(this.#s?.disconnect(),this.#s=i?new IntersectionObserver(t=>{t.some(t=>t.isIntersecting)&&this.#u()},{root:i,rootMargin:"0px 0px 160px 0px"}):null,this.#n=i,this.#o=null),e!==this.#o&&(this.#o&&this.#s?.unobserve(this.#o),e&&this.#s?.observe(e),this.#o=e)}async #w(t,e=!1){let i=++this.#d;t&&(this._tab=t);let a=await l.x(this.ch,t,null);if(i!==this.#d)return;if("down"===a||"slow"in a){this._fail="down"===a?"down":"slow";return}this._fail=null,this._page=a,this._tab=a.tab;let r=e&&null!==this._sel&&a.letters.some(t=>t.id===this._sel)?this._sel:null;this._sel=r,null===r&&!this._narrow&&a.letters[0]&&this.#b(a.letters[0],!1)}async #u(){let t=this._page;if(!t?.more||this._more)return;let e=t.letters[t.letters.length-1];if(!e)return;this._more=!0;let i=this.#d,a=this._tab,r=await l.x(this.ch,a,e.id);if(this._more=!1,i!==this.#d||this._page!==t)return;if("down"===r||"slow"in r)return void this.#m("down"===r?"Письма не загрузились - прокрути ещё раз":"Слишком часто - подожди немного",!0);let s=new Set(t.letters.map(t=>t.id));this._page={...t,letters:[...t.letters,...r.letters.filter(t=>!s.has(t.id))],more:r.more,unread:r.unread,total:r.total}}#b(t,e=!0){if(this._sel=t.id,e&&(this._view="view"),this.updateComplete.then(()=>{for(let t of this.renderRoot.querySelectorAll(".mview, .sheet"))t.scrollTop=0;e&&this._narrow&&this.renderRoot.querySelector(".lh h3")?.focus({preventScroll:!0})}),t.read)return;this.#x(t.id,{read:!0});let i=this._page;i&&(this._page={...i,unread:{...i.unread,[this._tab]:Math.max(0,i.unread[this._tab]-1)}}),o.S(this.ch,"postRead",{letter:t.id},o.R("read"))}#x(t,e){let i=this._page;i&&(this._page={...i,letters:i.letters.map(i=>i.id===t?{...i,...e}:i)})}#m(t,e=!1){let i=++this.#l;this._toast={text:t,bad:e},n.u(6e3).then(()=>{this.#l===i&&(this._toast=null)})}#v(t){return new Promise(e=>{this._ask?.res(!1),this._ask={...t,res:e}})}#c(t){let e=this._ask;this._ask=null,e?.res(t)}async #f(t,e){if(this._busy.includes(t.id))return;this._busy=[...this._busy,t.id];let i=await o.D(this.ch,"take",{letter:t.id,...void 0!==e?{id:e}:{}});if(this._busy=this._busy.filter(e=>e!==t.id),"down"===i)return void this.#m("Шлюз не ответил - попробуй ещё раз",!0);if(!i.ok)return void this.#m(i.error,!0);if(null===i.reply){await this.#w(this._tab,!0),this.#m(o.h);return}let a=$(i.reply),r=new Set(a.map(t=>t.id)),s=(this._page?.letters.find(e=>e.id===t.id)??t).items.filter(t=>!r.has(t.id));this.#x(t.id,{items:s,took:!s.length,read:!0}),this._got={letters:1,items:c.R(a),left:+!!s.length,why:""}}async #k(){let t=this._tab,e=await o.D(this.ch,"takeAll",{tab:t});if("down"===e)return void this.#m("Шлюз не ответил - попробуй ещё раз",!0);if(!e.ok)return void this.#m(e.error,!0);if(null===e.reply){await this.#w(t,!0),this.#m(o.h);return}let i=k(e.reply),a=y(i.letters),r=y(i.left),s="string"==typeof i.why?i.why:"";if(await this.#w(t,!0),a){this._got={letters:a,items:c.R($(e.reply)),left:r,why:s};return}this.#m(r?`Места нет - вложения ждут в письмах${s?`: ${s}`:""}`:"Забирать нечего - письма вкладки прочитаны",!!r)}async #y(t){if(t.items.length)return void this.#m("Сначала забери вложение");if(!await this.#v({title:"Удалить письмо?",text:`\xab${v(t,t.title)}\xbb - восстановить не получится.`,ok:"Удалить"}))return;this._busy=[...this._busy,t.id];let e=await o.D(this.ch,"postDel",{letter:t.id});if(this._busy=this._busy.filter(e=>e!==t.id),"down"===e)return void this.#m("Шлюз не ответил - попробуй ещё раз",!0);if(!e.ok)return void this.#m(e.error,!0);let i=this._page;if(!i)return;let a=i.letters.findIndex(e=>e.id===t.id),r=i.letters.filter(e=>e.id!==t.id);this._page={...i,letters:r,total:Math.max(0,i.total-1)},this._sel=null,this._view="list",this.#m("Письмо удалено");let s=r[Math.min(Math.max(0,a),r.length-1)];s&&!this._narrow&&this.#b(s,!1)}async #$(){let t=this._page,e=t?.letters??[],i=e.filter(t=>t.read&&!t.items.length),a=e.filter(t=>t.read&&t.items.length).length;if(!i.length&&!t?.more)return void this.#m(a?"Прочитанные письма с вложением не удаляются - сначала забери":"Прочитанных писем во вкладке нет");let r=t?.more?"все прочитанные письма":`${i.length} ${c.L(i.length,"письмо","письма","писем")}`;if(!await this.#v({title:`Удалить прочитанное: ${r}?`,text:`Вкладка \xab${c.m[this._tab]}\xbb. Восстановить не получится. Письма с незабранным вложением останутся.`,ok:"Удалить"}))return;let s=await o.D(this.ch,"postDelRead",{tab:this._tab});"down"===s?this.#m("Шлюз не ответил - попробуй ещё раз",!0):s.ok?(this._sel=null,this._view="list",await this.#w(this._tab),this.#m("Прочитанные письма удалены")):this.#m(s.error,!0)}#_(t,e){let i=w[t];return(0,a.q)`<span class=${`av k-${t}`} aria-hidden="true">${i?x(i):e.slice(0,1).toUpperCase()||"?"}</span>`}#q(t){let e=t.id===this._sel,i=c._(t,this._busy.includes(t.id));return(0,a.q)`<li><button type="button" class=${`mit${e?" sel":""}${t.read?"":" new"}`} aria-current=${e?"true":a.$} data-id=${t.id}
        @click=${()=>{this.#b(t)}}>
      ${this.#_(t.kind,t.from)}<span class="fr"><b>${t.from}</b>${t.from===c.Z[t.kind]?a.$:(0,a.q)`<small>${c.Z[t.kind]}</small>`}</span><span class="at">${c.n(t.at)}</span>
      <span class="tt"><span>${t.read?a.$:(0,a.q)`<span class="sr">Не прочитано: </span>`}${v(t,t.title)}</span>
        ${i?(0,a.q)`<span class=${`clip ${i.cls}`}>${x(u)}${i.text}</span>`:a.$}</span>
    </button></li>`}#M(){let t=this._page,e=t?.unread,i=e?g.g.reduce((t,i)=>t+e[i],0):0;return(0,a.q)`<div slot="head" class="hd"><div class="mfl" role="tablist" aria-label="Разделы почты">${g.g.map(t=>{let i=e?.[t]??0;return(0,a.q)`<button type="button" role="tab" aria-selected=${t===this._tab?"true":"false"} data-tab=${t}
        @click=${()=>{t!==this._tab&&(this._sel=null,this._view="list",this.#w(t))}}>${c.m[t]}${i?(0,a.q)`<span class="nb" aria-label=${`новых ${i}`}>${i}</span>`:a.$}</button>`})}</div>${t?(0,a.q)`<span class="cnt">${c.l(t.total,t.max,i)}</span>`:a.$}</div>`}#S(){let t=this._page,e=t?.letters??[],i=t?.unread,r=!!i?.[this._tab]||e.some(t=>t.items.length>0),s=e.some(t=>t.read&&!t.items.length)||!!t?.more,n=t?e.length?(0,a.q)`<ul class="mul" aria-label="Письма">${e.map(t=>this.#q(t))}${t.more?(0,a.q)`<li class="mmore" aria-hidden="true">${this._more?"Загружаем ещё":""}</li>`:a.$}</ul>`:(0,a.q)`<p class="mempty">${c.B(this._tab)}</p>`:(0,a.q)`<p class=${`mempty${this._fail?" err":""}`}>${this.#z()??"Загружаем письма"}</p>`;return(0,a.q)`<nav class="mlist" aria-label="Письма">
      ${n}
      <div class="mbot">
        <button type="button" class="mlink" data-takeall aria-disabled=${r?"false":"true"} @click=${()=>{r?this.#k():this.#m("Забирать нечего - всё уже у тебя")}}>${x(b)}Забрать всё</button>
        <button type="button" class="mlink" data-delread aria-disabled=${s?"false":"true"} @click=${()=>{this.#$()}}>${x(m)}Удалить прочитанное</button>
      </div>
    </nav>`}#z(){return"down"===this._fail?"Почта не загрузилась - закрой окно и открой ещё раз":"slow"===this._fail?"Слишком много запросов - подожди немного":null}#C(t,e){let i=s.P(e.item),r=i?.name??e.item,n=g.S(i?.rarity),o=`${r}${e.enh>0?` +${e.enh}`:""} - ${g.O[n].toLowerCase()}`,l=(0,a.q)`<span class="pic"><lg-item-art item=${e.item} size="46" .enh=${e.enh}></lg-item-art></span><b>${r}</b>${e.n>1?(0,a.q)`<span class="q">×${e.n}</span>`:a.$}`;if(!t||!("id"in e))return(0,a.q)`<span class=${`ai r-${n}`} title=${o}>${l}</span>`;let d=this._busy.includes(t.id);return(0,a.q)`<button type="button" class=${`ai r-${n}`} title=${`${o}. Нажми - забрать`} data-item=${e.id} aria-disabled=${d?"true":"false"}
      @click=${()=>{d||this.#f(t,e.id)}}>${l}</button>`}#E(t){let e=`${t} ${t%10==1&&t%100!=11?"жетон":t%10>=2&&t%10<=4&&(t%100<10||t%100>=20)?"жетона":"жетонов"} навыков`;return(0,a.q)`<span class="ai r-coins" title=${`${e} - уже у героя`}><span class="pic"><lg-icon set="hero" name="token"></lg-icon></span><b>${e}</b><small>у героя</small></span>`}#D(t){let e=h.g(t,this.#i.style);return(0,a.q)`<span class="ai r-coins" title=${`${e} - уже в кошельке`}><span class="pic"><lg-coins icons .n=${t}></lg-coins></span>
      <b>${e}</b><small>в кошельке</small></span>`}#L(t){this.dispatchEvent(new CustomEvent("lg-open",{detail:{win:"auction",lot:t},bubbles:!0,composed:!0}))}#R(){let t=this._page?.letters.find(t=>t.id===this._sel)??null,e=(0,a.q)`<button type="button" class="btn ghost mback" @click=${()=>{this._view="list"}}>← Письма</button>`;if(!t)return(0,a.q)`<p class="mempty">${this._page?.letters.length?"Выбери письмо слева.":"Писем нет."}</p>`;let i=c.i(t),r=this._busy.includes(t.id),s=t.items.length>0,n=s||t.took||t.coins>0||t.tokens>0?(0,a.q)`<div class=${`att${s?"":" taken"}`}>
        <h4>Вложение<span>${s?t.items.length>1?"всё влезет в сумку - заберётся всё, иначе - нажатая вещь":"вещь - в сумку":t.took?(0,a.q)`<b class="ok">✓ Забрано</b>`:t.coins>0?"монеты - уже в кошельке":"жетоны - уже у героя"}</span></h4>
        <div class="agrid">${t.coins>0?this.#D(t.coins):a.$}${t.tokens>0?this.#E(t.tokens):a.$}${t.items.map(e=>this.#C(t,e))}</div>
      </div>`:a.$,o=p._(t.title),l=w[t.kind];return(0,a.q)`${e}
      <div class="sheet"><div class="lh">${this.#_(t.kind,t.from)}<div><h3 tabindex="-1">${v(t,t.title)}</h3>
          <div class="from">${t.from===c.Z[t.kind]?a.$:(0,a.q)`<span class=${`kch k-${t.kind}`}>${c.Z[t.kind]}</span>`}<b>${t.from}</b> · ${c.a(t.at)}</div></div></div>
        <div class="lbody">${t.text?v(t,t.text):(0,a.q)`<span class="mute">без текста</span>`}</div>
        <span class="seal" aria-hidden="true">${l?x(l):t.from.slice(0,1).toUpperCase()||"?"}</span></div>
      ${n}
      <div class="lacts"><span class=${`term${i.keep?" keep":""}`}>${i.text}</span>
        <button type="button" class="btn ghost" data-del aria-disabled=${s||r?"true":"false"} title=${s?"Сначала забери вложение":a.$}
          @click=${()=>{r||this.#y(t)}}>Удалить</button>
        ${null===o?a.$:(0,a.q)`<button type="button" class="btn" data-lot @click=${()=>{this.#L(o)}}>Открыть лот</button>`}
        ${!s?a.$:r?(0,a.q)`<button type="button" class="btn" disabled>Забирается…</button>`:(0,a.q)`<button type="button" class="btn" data-take @click=${()=>{this.#f(t)}}>Забрать</button>`}</div>`}#j(){let t=this._ask;return t?(0,a.q)`<div class="mask" @click=${t=>{t.target===t.currentTarget&&this.#c(!1)}}>
      <div class="box" role="alertdialog" aria-modal="true" aria-label=${t.title}><b>${t.title}</b><p>${t.text}</p>
        <div class="row"><button type="button" class="btn ghost" @click=${()=>{this.#c(!1)}}>Отмена</button>
          <button type="button" class="btn bad" data-ask-ok @click=${()=>{this.#c(!0)}}>${t.ok}</button></div></div></div>`:a.$}#N(){let t=this._got;if(!t)return a.$;let e=()=>{this._got=null};return(0,a.q)`<div class="mask gotm" @click=${t=>{t.target===t.currentTarget&&e()}}>
      <div class="box got" role="alertdialog" aria-modal="true" aria-label="Забрано"><span class="rays" aria-hidden="true"></span>
        <b>Забрано!</b><p>${t.letters} ${c.L(t.letters,"письмо","письма","писем")} · вещи - в сумке</p>
        <div class="ggrid">${t.items.map(t=>this.#C(null,t))}</div>
        ${t.left?(0,a.q)`<p class="gleft">Не влезло: ${t.left} ${c.L(t.left,"письмо с вещами ждёт","письма с вещами ждут","писем с вещами ждут")}${t.why?` - ${t.why}`:""}</p>`:a.$}
        <div class="row"><button type="button" class="btn" data-got-ok @click=${e}>Отлично</button></div></div></div>`}render(){return(0,a.q)`<lg-window ?open=${this.open} heading="Почта" @lg-close=${()=>{this._got=null,this._ask=null}}>
        ${this.#M()}
        <div class="body"><div class=${`mmain${"view"===this._view?" view":""}`}>${this.#S()}<section class="mview" aria-live="polite">${this.#R()}</section></div></div>
        ${this._toast?(0,a.q)`<p class=${`toast${this._toast.bad?" bad":""}`} role="alert">${this._toast.text}</p>`:a.$}
      </lg-window>${this.#j()}${this.#N()}`}}let k=t=>t&&"object"==typeof t&&!Array.isArray(t)?t:{},y=t=>"number"==typeof t&&Number.isSafeInteger(t)&&t>0?t:0;function $(t){let e=k(t).got;return Array.isArray(e)?e.flatMap(t=>{let e=k(t);return"string"==typeof e.item?[{id:y(e.id),item:e.item,enh:y(e.enh),n:Math.max(1,y(e.n))}]:[]}):[]}customElements.get("lg-post-window")||customElements.define("lg-post-window",f),i.d(e,{},{LGPostWindow:f})},p5(t,e,i){let a=[12,24,48],r="цена старта - от 1 серебра до 9999 золотых",s=`срок - ${a.join(", ")} часов`,n=t=>Math.max(100,Math.floor(5*t/100)),o=t=>"number"==typeof t&&Number.isSafeInteger(t);i.d(e,{},{A:t=>t.bids?t.price+n(t.price):t.start,F:"Подойди к аукционисту в городе",P:function(t){return!o(t.start)||t.start<100||t.start>9999e4?r:void 0!==t.buyout&&(!o(t.buyout)||t.buyout<=t.start||t.buyout>9999e4)?"выкуп - больше старта, не выше максимума":a.some(e=>e===t.hours)?null:s},S:n,Y:a,_:function(t){let e=t.startsWith("Аукцион: ставку перебили - ")?/\(лот (\d{1,10})\)$/.exec(t):null,i=e?Number(e[1]):0;return Number.isSafeInteger(i)&&i>=1?i:null},j:t=>Math.max(10,Math.floor(t/100)),jO:t=>Math.floor(5*t/100),r:9999e4,s:"Подходим к аукционисту…"})},VE(t,e,i){let a={legion:{b:["асс","асса","ассов"],s:["денарий","денария","денариев"],g:["ауреус","ауреуса","ауреусов"]},cats:{b:["чешуйка","чешуйки","чешуек"],s:["серебряная рыбка","серебряные рыбки","серебряных рыбок"],g:["золотая рыбка","золотые рыбки","золотых рыбок"]},monkeys:{b:["ракушка","ракушки","ракушек"],s:["жемчужина","жемчужины","жемчужин"],g:["золотой банан","золотых банана","золотых бананов"]},veggies:{b:["семечко","семечка","семечек"],s:["серебряная горошина","серебряные горошины","серебряных горошин"],g:["золотое зерно","золотых зерна","золотых зёрен"]},"42brothers":{b:["жетон","жетона","жетонов"],s:["серебряная фишка","серебряные фишки","серебряных фишек"],g:["золотой слиток","золотых слитка","золотых слитков"]},cherts:{b:["уголёк","уголька","угольков"],s:["серебряный рожок","серебряных рожка","серебряных рожков"],g:["золотой трезубец","золотых трезубца","золотых трезубцев"]},ugabugi:{b:["камешек","камешка","камешков"],s:["серебряный клык","серебряных клыка","серебряных клыков"],g:["янтарь","янтаря","янтарей"]}};function r(t,e){let i=Math.max(0,Math.floor(Number.isFinite(t)?t:0)),r=[["g",Math.floor(i/1e4)],["s",Math.floor(i/100)%100],["b",i%100]].filter(([,t])=>t>0);r.length||r.push(["b",0]);let s=a[e];return r.map(([t,e])=>{var i;let a,r;return{key:t,n:e,word:(i=s[t],a=e%10,r=e%100,1===a&&11!==r?i[0]:a>=2&&a<=4&&(r<12||r>14)?i[1]:i[2])}})}i.d(e,{},{O:r,V:a,g:(t,e)=>r(t,e).map(t=>`${t.n} ${t.word}`).join(" ")})}}]);