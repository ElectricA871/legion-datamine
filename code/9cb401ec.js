"use strict";(globalThis.rspackChunklegion_build||=[]).push([[1077],{cs(e,t,a){var o=a("K"),i=a("jC"),n=a("bV"),r=a("h");let s={files:{ui:{legion:"icons/icons-ui-legion-2bcf628f.svg",cats:"icons/icons-ui-cats-acf2a1b5.svg",monkeys:"icons/icons-ui-monkeys-e2d86541.svg",veggies:"icons/icons-ui-veggies-03e04446.svg","42brothers":"icons/icons-ui-42brothers-9bd274e0.svg",cherts:"icons/icons-ui-cherts-8a487a4a.svg",ugabugi:"icons/icons-ui-ugabugi-f0eb5997.svg"},arena:{legion:"icons/icons-arena-legion-4138d4ae.svg",cats:"icons/icons-arena-cats-bc68f0bf.svg",monkeys:"icons/icons-arena-monkeys-e1ac6856.svg",veggies:"icons/icons-arena-veggies-55ec2d56.svg","42brothers":"icons/icons-arena-42brothers-65aa0924.svg",cherts:"icons/icons-arena-cherts-30e4fefb.svg",ugabugi:"icons/icons-arena-ugabugi-5c08430a.svg"},guild:{legion:"icons/icons-guild-legion-68bd340b.svg",cats:"icons/icons-guild-cats-8845cfba.svg",monkeys:"icons/icons-guild-monkeys-72e67eb0.svg",veggies:"icons/icons-guild-veggies-c8050d7e.svg","42brothers":"icons/icons-guild-42brothers-8324876a.svg",cherts:"icons/icons-guild-cherts-d9143863.svg",ugabugi:"icons/icons-guild-ugabugi-ffa160b7.svg"},hero:{legion:"icons/icons-hero-legion-65e1eb13.svg",cats:"icons/icons-hero-cats-d074b45a.svg",monkeys:"icons/icons-hero-monkeys-560cc5f1.svg",veggies:"icons/icons-hero-veggies-39f2e3cb.svg","42brothers":"icons/icons-hero-42brothers-8e3bc86d.svg",cherts:"icons/icons-hero-cherts-270e7bd8.svg",ugabugi:"icons/icons-hero-ugabugi-c1299cc3.svg"}},decor:{ui:{legion:["x-label","x-top-a","x-top-b"],veggies:["x-label","x-top-pic"],"42brothers":["x-label","x-top-a","x-top-b"],cherts:["x-label","x-top-a","x-top-b","x-top-pic"],ugabugi:["x-head","x-label","x-top-pic"]},hero:{legion:["x-apse","x-lamp"],monkeys:["x-lamp","x-mark-a","x-mark-b","x-peel","x-seal"],veggies:["x-lamp","x-peel"],"42brothers":["x-lamp","x-peel"],cherts:["x-peel"],ugabugi:["x-lamp","x-mark-a","x-mark-b","x-peel","x-seal"]}}};class l extends i.o{static properties={set:{type:String},name:{type:String},label:{type:String}};static styles=[o.A`
    :host { display: inline-block; width: var(--lg-icon-w, var(--lg-icon-size, 24px)); height: var(--lg-icon-h, var(--lg-icon-size, 24px));
      line-height: 0; vertical-align: middle; }
    .i { display: block; width: 100%; height: 100%; }
    svg.i { pointer-events: none; }
  `];#e=new n.A(this);constructor(){super(),this.set="ui",this.name="",this.label=""}render(){let e=function(e,t,a,o=s){let i=o.files[e]?.[a];return!i||!t||t.startsWith("x-")&&!o.decor[e]?.[a]?.includes(t)?null:`${r.C}${i}#${t}`}(this.set,this.name,this.#e.style),t=e?(0,o.q)`<svg class="i"><use href=${e}></use></svg>`:o.$;return this.label?(0,o.q)`<span class="i" role="img" aria-label=${this.label}>${t}</span>`:(0,o.q)`<span class="i" aria-hidden="true">${t}</span>`}}customElements.get("lg-icon")||customElements.define("lg-icon",l)},e(e,t,a){var o=a("K"),i=a("jC");a("cs");let n=0,r=new Set,s=new WeakSet,l="M0 -17 C3 -11 7 -7 10.5 -1.5 C6.5 -3.5 3 -3 0 0 C-3 -3 -6.5 -3.5 -10.5 -1.5 C-7 -7 -3 -11 0 -17 Z",d="M0 0 C2 -4 6 -5 9 -3 C11 -5 14 -3 13 0 C15 2 12 5 9 4 C6 6 2 4 0 0Z";class h extends i.o{static properties={heading:{type:String},open:{type:Boolean,reflect:!0},persistent:{type:Boolean},compact:{type:Boolean,reflect:!0},dock:{type:Boolean,reflect:!0},_tail:{state:!0}};static styles=[i.o.styles,o.A`
    :host { position: fixed; inset: 0; z-index: 100; display: none; align-items: center; justify-content: center; padding: 16px; }
    :host([open]) { display: flex; }
    .shade { position: absolute; inset: 0; background: rgba(0, 0, 0, .55); }
    /* peek slot: bottom-right corner above the shade and the window; what goes there is up to the window (the keeper of next/client/game/windows/storage/window.ts) */
    ::slotted([slot="peek"]) { position: absolute; right: 0; bottom: 0; z-index: 2; }
    /* peek-head slot: in the header between the title and the cross */
    ::slotted([slot="peek-head"]) { flex: 1 1 auto; min-width: 0; }
    .win:focus { outline: none; }   /* the panel gets focus only when persistent (no cross), so Tab starts inside */
    .win {
      position: relative; display: flex; flex-direction: column; width: min(var(--lg-win-w, 880px), 100%); height: var(--lg-win-h, auto); max-height: var(--lg-win-max-h, calc(100vh - 32px));
      background: var(--gw-win-deco, none), var(--gw-pat), var(--gw-bg); color: var(--gw-ink);
      border: var(--gw-bw) solid var(--gw-line); border-radius: var(--gw-r); box-shadow: var(--gw-sh);
      outline: var(--gw-win-outline); outline-offset: var(--gw-win-outline-offset);
    }
    /* --gw-win-deco: decorations at the window sides under the content, --gw-win-dx reserves room for them */
    /* --gw-frame: decoration layer over the border; empty - no layer */
    .win::after { content: ""; position: absolute; inset: calc(var(--gw-bw) * -1); border-radius: var(--gw-r); background: var(--gw-frame, none); pointer-events: none; z-index: 1; }
    /* --gw-frame-pat: pattern of the border strip only; empty - none */
    .win::before { content: ""; position: absolute; inset: calc(var(--gw-bw) * -1); border: var(--gw-bw) solid transparent; border-radius: var(--gw-r);
      background: var(--gw-frame-pat, none) border-box; pointer-events: none; z-index: 1;
      -webkit-mask: linear-gradient(rgba(0, 0, 0, 1) 0 0) border-box, linear-gradient(rgba(0, 0, 0, 1) 0 0) padding-box; -webkit-mask-composite: xor; mask-composite: exclude; }
    header { position: relative; display: flex; align-items: center; gap: 12px 14px; flex-wrap: wrap; padding: var(--lg-win-head-pad, 14px 14px 10px 20px);
      margin: 0 calc(var(--lg-win-head-inset, 0px) + var(--gw-win-dx, 0px)) var(--lg-win-head-gap, 0); border-bottom: var(--lg-win-head-line, 0); }
    /* --gw-head-line: the line under the header (background, height --gw-head-line-h, shadow); empty - none */
    header::after { content: ""; position: absolute; left: var(--gw-head-line-x, 0); right: var(--gw-head-line-x, 0); bottom: 0; height: var(--gw-head-line-h, 0);
      background: var(--gw-head-line, none); box-shadow: var(--gw-head-line-sh, none); pointer-events: none; }
    /* --lg-win-title-align: baseline puts the title on one line with a caption next to it */
    header h2 { flex: 0 1 auto; min-width: 0; overflow-wrap: anywhere; align-self: var(--lg-win-title-align, auto); }
    /* title label knobs: next-docs/client/window-style.md «Ручки каркаса»; without them the title is plain */
    header h2 {
      position: relative; padding: var(--gw-label-pad, 0); border-radius: var(--gw-label-r, 0);
      background: var(--gw-label, none); color: var(--gw-on-label, var(--gw-title)); box-shadow: var(--gw-label-sh, none);
      transform: rotate(var(--gw-label-tilt, 0deg));
      -webkit-text-stroke: var(--gw-h2-stroke, 0); paint-order: stroke fill; text-shadow: var(--gw-h2-shadow, none);
    }
    /* label letters: case, spacing, shadow */
    header h2 { text-transform: var(--gw-label-case, none); letter-spacing: var(--gw-label-ls, normal); text-shadow: var(--gw-label-tsh, var(--gw-h2-shadow, none)); }
    /* label clip: size, place and tilt are knobs too */
    header h2::before {
      content: ""; position: absolute; top: var(--gw-clip-y, -9px); left: var(--gw-clip-x, 50%); width: var(--gw-clip-w, 34px); height: var(--gw-clip-h, 16px);
      margin-left: calc(var(--gw-clip-w, 34px) / -2); pointer-events: none; transform: rotate(var(--gw-clip-tilt, 0deg));
      background: var(--gw-clip, none); border-radius: var(--gw-clip-r, 4px 4px 2px 2px); box-shadow: var(--gw-clip-sh, none);
    }
    /* label top edge, 6 px strip (--gw-label-edge); label picture on the left - x-label of the style (--gw-label-pic: inline-block shows it) */
    header h2::after { content: ""; position: absolute; left: 0; right: 0; top: -5px; height: 6px; background: var(--gw-label-edge, none); pointer-events: none; }
    /* label edge can also move: --gw-label-edge-y|h|x */
    header h2::after { top: var(--gw-label-edge-y, -5px); height: var(--gw-label-edge-h, 6px); left: var(--gw-label-edge-x, 0); right: var(--gw-label-edge-x, 0); }
    header h2 { z-index: 2; text-transform: var(--gw-label-case, none); letter-spacing: var(--gw-label-ls, normal); text-shadow: var(--gw-label-tsh, var(--gw-h2-shadow, none)); }
    /* header tail: comes out from behind the label, wraps it and points at the selected tab with a spike (header tabs or a list with data-tail in the window); curls into a ring without a tab. Shown with --gw-tail: block; motion is transform only. .front is above the label, between its edges. */
    .tail { display: var(--gw-tail, none); position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; z-index: 1; }/* above the header line (::after) */
    .tail.front { z-index: 3; }
    .tail .o { fill: none; stroke: var(--gw-tail-o, transparent); stroke-width: 8.5; stroke-linecap: round; stroke-linejoin: round; }
    .tail .b { fill: none; stroke: var(--gw-tail-b, transparent); stroke-width: 4.6; stroke-linecap: round; stroke-linejoin: round; }
    .tail .hl { fill: none; stroke: var(--gw-tail-hl, transparent); stroke-width: 1.3; stroke-linecap: round; opacity: .85; }
    .tail .run .o, .tail .run .b { stroke-linecap: butt; }
    .tail .spade { fill: var(--gw-tail-b, transparent); stroke: var(--gw-tail-o, transparent); stroke-width: 2.4; stroke-linejoin: round; }
    .tail .leaf { fill: var(--gw-tail-leaf, transparent); stroke: var(--gw-tail-o, transparent); stroke-width: 1.2; }
    .tail .run { transform-origin: var(--rx, 0) var(--ry, 0); transform: scaleX(var(--tk, 0)); transition: transform .5s cubic-bezier(.3, .75, .25, 1); }
    .tail .tip { transform: translateX(var(--tx, 0)) scaleX(var(--tb, 1)); transition: transform .5s cubic-bezier(.3, .75, .25, 1); }
    @media (prefers-reduced-motion: reduce) { .tail .run, .tail .tip { transition: none; } }
    /* the cross rotates on hover by --gw-x-spin; empty - no */
    .x { transition: rotate .25s ease-out; }
    .x:hover { rotate: calc(var(--gw-x-tilt, 0deg) + var(--gw-x-spin, 0deg)); }
    @media (prefers-reduced-motion: reduce) { .x { transition: none; } }
    /* --gw-head-pic: x-head picture of the style, to the right of the tabs, under the text, ignores the mouse; hidden on phones. --lg-win-pic-r lets a window move it */
    .hpic { display: var(--gw-head-pic, none); position: absolute; right: var(--lg-win-pic-r, var(--gw-head-pic-r, 120px)); top: 50%; z-index: 0; margin-top: calc(var(--gw-head-pic-h, 62px) / -2);
      --lg-icon-w: var(--gw-head-pic-w, 380px); --lg-icon-h: var(--gw-head-pic-h, 62px); pointer-events: none; }
    header > :not(.hpic, .tail, h2) { position: relative; z-index: 1; }   /* the tail and the label (z-index 2) have their own layers */
    .lpic { display: var(--gw-label-pic, none); margin: -8px var(--gw-label-pic-gap, 10px) -8px 0; --lg-icon-w: var(--gw-label-pic-w, 46px); --lg-icon-h: var(--gw-label-pic-h, 52px);
      position: var(--gw-label-pic-pos, static); left: var(--gw-label-pic-x, auto); top: var(--gw-label-pic-y, auto); pointer-events: none; }
    /* --gw-label-pic-pos: absolute and --gw-label-pic-x|y put the picture over the label text */
    ::slotted([slot="head"]) { flex: 1 1 auto; min-width: 0; }
    /* narrow: title and cross on the first row, tabs below */
    @media (max-width: 700px) { ::slotted([slot="head"]) { order: 3; flex-basis: 100%; } }
    .x {
      flex: none; display: grid; place-items: center; width: 44px; height: 44px; margin-left: auto; padding: 0; cursor: pointer; --lg-icon-size: 22px;
      background: var(--gw-x); color: var(--gw-on-x); border: var(--gw-x-bw, 3px) var(--gw-x-style, solid) var(--gw-x-line, var(--gw-wline)); rotate: var(--gw-x-tilt, 0deg); border-radius: var(--gw-x-r, var(--gw-rb));
    }
    .x:active { transform: var(--gw-press); }
    .body { flex: 1 1 auto; min-height: 0; padding: 0 calc(20px + var(--gw-win-dx, 0px)) 16px; overflow: auto; overflow-x: hidden; }
    footer { display: flex; flex-wrap: wrap; gap: 10px; justify-content: flex-end; padding: 0 calc(20px + var(--gw-win-dx, 0px)) 18px; }
    /* an empty footer is hidden (:has(::slotted()) is not supported): slotchange sets hidden */
    footer[hidden] { display: none; }
    @media (max-width: 480px) {
      :host { padding: 0; }
      .win { width: 100%; height: 100%; max-height: none; border-radius: 0; border-width: 0; background: var(--gw-pat), var(--gw-bg); --gw-win-dx: 0px; }   /* no side columns */
      .win::after { inset: 0; border-radius: 0; }
      .win::before, .hpic { display: none; }   /* no frame, so no frame pattern, decoration (it would scroll sideways) or header pictures */
      /* compact: on a phone also a small window in the middle (with frame, height by content), not full screen */
      :host([compact]) { padding: 16px; }
      :host([compact]) .win { width: min(var(--lg-win-w, 880px), calc(100vw - 32px)); height: auto; max-height: calc(100vh - 32px); border-radius: var(--gw-r); border-width: var(--gw-bw); }
      :host([compact]) .win::after { inset: calc(var(--gw-bw) * -1); border-radius: var(--gw-r); }
    }
    /* dock: panel in the corner of the host, no shade; the host ignores input, only the panel takes it; below the site header (30) and chat (40) */
    :host([dock]) { position: absolute; inset: 12px 12px auto auto; z-index: 20; padding: 0; pointer-events: none; flex-direction: column; align-items: stretch; justify-content: flex-start;
      width: min(var(--lg-win-w, 880px), calc(100% - 24px)); max-height: calc(100% - 24px); }
    :host([dock]) .win { pointer-events: auto; width: 100%; height: auto; min-height: 0; max-height: none; flex: 0 1 auto;
      background: var(--gw-pat), var(--gw-bg); --gw-win-dx: 0px; }   /* a narrow panel has no side columns, as on a phone */
    /* narrow panel: title and cross in one row; the label is --gw-dock-zoom times smaller, wraps by words */
    :host([dock]) { --lg-win-head-pad: 12px 12px 8px 14px; }
    :host([dock]) header { flex-wrap: nowrap; column-gap: 10px; }
    :host([dock]) header h2 { zoom: var(--gw-dock-zoom, .8); letter-spacing: min(var(--gw-label-ls, 0em), .15em); overflow-wrap: break-word; }   /* the whole label gets smaller (font, stroke, pictures) */
    @media (max-width: 560px) {
      :host([dock]) { inset: auto 0 0 0; width: 100%; max-height: 45%; }
      :host([dock]) .win { border-radius: var(--gw-r) var(--gw-r) 0 0; border-width: var(--gw-bw) 0 0; }
      :host([dock]) .win::after { inset: calc(var(--gw-bw) * -1) 0 0; border-radius: var(--gw-r) var(--gw-r) 0 0; }
    }
    /* Illustrated room: retain the modal's close button, focus handling and dialog semantics. */
    :host([room]) { padding: 0; }
    :host([room]) .win { width: 100%; height: 100%; max-height: none; border: none; box-shadow: none; background: var(--gw-page); --gw-win-dx: 0px; }
    :host([room]) .win::before, :host([room]) .win::after, :host([room]) header::after, :host([room]) .lpic, :host([room]) .hpic, :host([room]) .tail { display: none; }
    :host([room]) header h2::before, :host([room]) header h2::after { content: none; transform: none; box-shadow: none; border-radius: 0; }
    :host([room]) header { margin: 0; padding: 6px 14px; border-bottom: 1px solid var(--gw-sb-thumb); background: var(--gw-card); }
    :host([room]) header h2 { position: absolute; left: 50%; transform: translateX(-50%); padding: 0; background: none; box-shadow: none; text-shadow: none; -webkit-text-stroke: 0;
      color: var(--gw-title); font: var(--gw-hdw, 400) 22px/1 var(--gw-hd); text-transform: var(--gw-hd-case, none); letter-spacing: .06em; }
    @media (min-width: 761px) {
      :host([room]) header h2::before, :host([room]) header h2::after {
        content: ""; position: absolute; top: 50%; width: 100px; height: 12px; background: var(--gw-au-leaf, var(--gw-acc));
        clip-path: polygon(0 45%, 44% 45%, 50% 0, 56% 45%, 100% 45%, 100% 55%, 56% 55%, 50% 100%, 44% 55%, 0 55%);
      }
      :host([room]) header h2::before { left: -140px; margin: -6px 0 0; }
      :host([room]) header h2::after { left: auto; right: -140px; margin-top: -6px; }
    }
    :host([room]) .body { padding: 0; }
    @media (max-width: 760px) {
      :host([room]) header { padding: 4px 6px; }
      :host([room]) ::slotted([slot="head"]) { order: 0; flex: 0 1 32%; font-size: 12px; }
      :host([room]) header h2 { font-size: 14px; }
    }
    @media (max-width: 380px) {
      :host([room]) header h2 { left: 56%; letter-spacing: normal; }
    }
  `];#t=null;#a=null;#o=!1;#i=`lgw-t${++n}`;#n=e=>{if("Escape"===e.key&&this.open&&!this.persistent){if(this.dock){if(!this.#r(e))return}else s.add(e);e.stopPropagation(),this.close()}};#r(e){if(e.defaultPrevented||s.has(e)||[...r].some(e=>e.open&&!e.dock))return!1;let t=e.composedPath(),a=t[0];return!(a instanceof HTMLElement&&(a.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)))&&(t.includes(this)||a===document.body||a===document.documentElement||a===document)}constructor(){super(),this.heading="",this.open=!1,this.persistent=!1,this.compact=!1,this.dock=!1,this._tail=null}panelRect(){return this.renderRoot.querySelector(".win")?.getBoundingClientRect()??null}close(){this.open=!1,this.dispatchEvent(new CustomEvent("lg-close",{bubbles:!0,composed:!0}))}connectedCallback(){super.connectedCallback(),r.add(this),document.addEventListener("keydown",this.#n)}disconnectedCallback(){r.delete(this),document.removeEventListener("keydown",this.#n),this.#t?.disconnect(),this.#a?.disconnect(),this.#t=null,this.#a=null,super.disconnectedCallback()}#s=()=>{this.#o||(this.#o=!0,this.updateComplete.then(()=>{this.#o=!1,this.isConnected&&this.#l()}))};#d(){let e=e=>this.renderRoot.querySelector(e)?.assignedElements({flatten:!0})??[];return[...e('slot[name="head"]'),...e(".body slot")]}#h(){for(let e of(this.#a?.disconnect(),this.#a||(this.#a=new MutationObserver(this.#s)),this.#d()))this.#a.observe(e,{subtree:!0,attributes:!0,attributeFilter:["aria-selected","hidden"]});this.#s()}#l(){let e=this.renderRoot.querySelector("header"),t=e?.querySelector("h2"),a=e?.querySelector(".tail");if(!e||!t||!a||"none"===getComputedStyle(a).display){this._tail&&(this._tail=null);return}let o=e.getBoundingClientRect(),i=t.getBoundingClientRect();if(!i.width)return;let n=Math.round(i.left-o.left),r=Math.round(i.right-o.left),s=Math.round(i.top-o.top),l=Math.round(i.bottom-o.top),d=Math.round((n+r)/2),h=parseFloat(getComputedStyle(e,"::after").height)||0,c=Math.round(e.clientTop+e.clientHeight-h/2),g=c-l>12,p=g?l+3:c,w=`M${n+56} ${l-11} C${n+26} ${l-11} ${n-6} ${l-3} ${n-11} ${l-21} C${n-16} ${l-39} ${n-10} ${s+2} ${n+8} ${s-8} C${n+30} ${s-20} ${d-50} ${s+5} ${d} ${s+5} C${d+50} ${s+5} ${r-52} ${s-20} ${r-28} ${s-12} C${r-4} ${s-4} ${r+5} ${l-39} ${r+3} ${l-21} C${r+1} ${p-8} ${r+6} ${p} ${r+18} ${p}`,b=r+18,u=null;for(let e of this.#d()){if((u=e.matches('[role="tab"][aria-selected="true"]')?e:e.querySelector('[role="tab"][aria-selected="true"]'))&&(e.closest('[slot="head"]')||u.closest("[data-tail]")))break;u=null}let x=u?.getBoundingClientRect(),v=!g&&x&&x.width?x.top-o.top>=p?"down":"up":"curl",m=x&&"down"===v?Math.max(p+6,Math.round(x.top-o.top-14)):0,f=`M${b} ${p} C${r+40} ${p} ${r+58} ${p-2} ${r+60} ${p-16} C${r+62} ${p-28} ${r+48} ${p-32} ${r+44} ${p-22} C${r+41} ${p-15} ${r+50} ${p-12} ${r+52} ${p-20}`,$=this._tail;if($&&$.wrap===w&&$.end===v&&$.drop===m||(this._tail={wrap:w,clip:[n+40,s-30,Math.max(0,r-n-80),46],end:v,y:p,runX:b,curl:f,drop:m}),x&&"curl"!==v){let t=Math.round(x.left-o.left+x.width/2),a=t<b,i=a?(t+24-b)/100:Math.max(0,(t-24-b)/100);e.style.setProperty("--tx",`${t}px`),e.style.setProperty("--tb",a?"-1":"1"),e.style.setProperty("--tk",i.toFixed(3)),e.style.setProperty("--rx",`${b}px`),e.style.setProperty("--ry",`${p}px`)}}#c(e){let t=this._tail;if(!t)return e?o.$:(0,o.J)`<svg class="tail" aria-hidden="true"></svg>`;if(e){let e=`${this.#i}-tc`,[a,i,n,r]=t.clip;return(0,o.J)`<svg class="tail front" aria-hidden="true"><defs><clipPath id=${e}><rect x=${a} y=${i} width=${n} height=${r}/></clipPath></defs>
        <g clip-path=${`url(#${e})`}><path class="o" d=${t.wrap}/><path class="b" d=${t.wrap}/><path class="hl" d=${t.wrap} transform="translate(-.5 -1.3)"/></g></svg>`}let a=t.y,i=`M${t.runX} ${a} H${t.runX+100}`,n="up"===t.end?{o:`M-24 ${a} C-10 ${a} -13 ${a+23} -3 ${a+23} C1 ${a+23} 1 ${a+18} 0 ${a+13}`,spade:`translate(0 ${a+14})`,hl:`M-1.5 ${a+1.5} C-3 ${a+5} -5 ${a+8} -7.5 ${a+11}`,leaf:`translate(-14 ${a+15}) rotate(-30)`}:{o:`M-24 ${a} C-10 ${a} -1 ${a+1} 0 ${Math.min(t.drop,a+14)}${t.drop>a+14?` V${t.drop}`:""}`,spade:`translate(0 ${t.drop+1}) rotate(180)`,hl:`M-14 ${a-.8} C-7 ${a-.4} -2.4 ${a+1.5} -1.4 ${a+5}`,leaf:`translate(4 ${a+3}) rotate(25)`},r=t.runX-18,s=e=>"curl"===t.end?(0,o.J)`<path class=${e} d=${t.curl}/>${"b"===e?(0,o.J)`<path class="spade" transform=${`translate(${r+52} ${a-24}) rotate(18)`} d=${l}/><path class="leaf" transform=${`translate(${r+66} ${a-6}) rotate(-20)`} d=${d}/>`:o.$}`:(0,o.J)`<g class="run"><path class=${e} d=${i}/></g><g class="tip"><path class=${e} d=${n.o}/>${"b"===e?(0,o.J)`<path class="spade" transform=${n.spade} d=${l}/><path class="hl" d=${n.hl}/><path class="leaf" transform=${n.leaf} d=${d}/>`:o.$}</g>`;return(0,o.J)`<svg class="tail" aria-hidden="true"><path class="o" d=${t.wrap}/>${s("o")}<path class="b" d=${t.wrap}/><path class="hl" d=${t.wrap} transform="translate(-.5 -1.3)"/>${s("b")}</svg>`}firstUpdated(){let e=this.renderRoot.querySelector("header");if(!e)return;this.#t=new ResizeObserver(this.#s),this.#t.observe(e);let t=e.querySelector("h2");t&&this.#t.observe(t),this.#h()}updated(e){e.has("open")&&this.open&&!this.dock&&(this.renderRoot.querySelector(".x")??this.renderRoot.querySelector(".win"))?.focus()}render(){return(0,o.q)`
      ${this.dock?o.$:(0,o.q)`<div class="shade" @click=${()=>{this.persistent||this.close()}}></div>`}
      <section class="win" role=${this.dock?"region":"dialog"} aria-modal=${this.dock?o.$:"true"} aria-labelledby=${this.#i} tabindex="-1">
        <header>
          ${this.#c(!1)}
          <lg-icon class="hpic" name="x-head"></lg-icon>
          <h2 id=${this.#i}><lg-icon class="lpic" name="x-label"></lg-icon><slot name="title">${this.heading}</slot></h2>
          ${this.#c(!0)}
          <slot name="peek-head"></slot>
          <slot name="head" @slotchange=${()=>{this.#h()}}></slot>
          ${this.persistent?o.$:(0,o.q)`<button class="x" type="button" aria-label="Закрыть" @click=${()=>{this.close()}}><lg-icon name="close"></lg-icon></button>`}
        </header>
        <div class="body"><slot @slotchange=${()=>{this.#h()}}></slot></div>
        <footer hidden><slot name="actions" @slotchange=${e=>{let t=e.target;t.parentElement?.toggleAttribute("hidden",!t.assignedElements().length)}}></slot></footer>
      </section>
      <slot name="peek"></slot>`}}customElements.get("lg-window")||customElements.define("lg-window",h)}}]);