"use strict";(globalThis.rspackChunklegion_build||=[]).push([[2931],{nB(t,e,i){i.r(e);var n=i("K"),a=i("jC"),s=i("I3"),o=i("AY"),r=i("P"),l=i("Jg"),c=i("Vz");function h(t,e=Date.now()){if(!t)return"";let i=Math.max(0,Math.floor((e-Date.parse(t))/6e4));if(i<5)return"заходил недавно";if(i<60)return`заходил ${i} мин назад`;let n=Math.floor(i/60);if(n<24)return`заходил ${n} ч назад`;let a=Math.floor(n/24);return 1===a?"заходил вчера":`заходил ${a} дн. назад`}class u extends a.o{static properties={start:{attribute:!1},ch:{attribute:!1},_view:{state:!0},_fail:{state:!0},_busy:{state:!0},_toast:{state:!0},_tab:{state:!0},_sure:{state:!0},_wbusy:{state:!0},_menu:{state:!0},_rooms:{state:!0}};static styles=[a.o.styles,s.y,n.A`
    :host { display: contents; }
    /* window under the button; height must not cover the bottom row of tab window buttons (~110 px), scrolls inside */
    .pop { position: absolute; top: 72px; right: calc(16px + var(--lg-corner, 0px)); z-index: 5;   /* over the group plate (4): they meet on a phone */
      width: min(340px, calc(100% - 20px)); max-height: max(200px, calc(100% - 200px)); overflow: auto;
      padding: 10px 12px 12px; background: var(--gw-dlg, var(--gw-pat), var(--gw-bg)); color: var(--gw-ink); border: var(--gw-bw) solid var(--gw-line);
      border-radius: var(--gw-r); box-shadow: var(--gw-sh); overscroll-behavior: contain; }
    .tail { position: absolute; top: 63px; right: calc(33px + var(--lg-corner, 0px)); z-index: 6; width: 14px; height: 14px; rotate: 45deg; background: var(--gw-bg);
      border-left: 3px solid var(--gw-line); border-top: 3px solid var(--gw-line); pointer-events: none; }
    h2 { margin: 0 0 8px; font: var(--gw-hdw, 400) var(--gw-fr-fs, 16px)/1.2 var(--gw-hd); color: var(--gw-title); outline: none; text-transform: var(--gw-bt-case, none); letter-spacing: var(--gw-bt-ls, normal); }
    h2[tabindex]:focus-visible { outline: none; }   /* focus goes there by script (a row left the list), the title is not a control */
    /* the invite row is thin and even: the window is small, 44 px here looked bulky */
    .invf input, .invf .btn { box-sizing: border-box; height: 34px; min-height: 0; padding-block: 0; }
    @media (max-width: 560px) { .invf input, .invf .btn { height: 38px; } }
    .inv b { overflow-wrap: anywhere; }
    .empty { margin: 8px 0 0; padding: 10px 4px; }
    /* result line is in the flow (the site's shared .toast hangs over - next/client/static/styles/base.ts); empty takes no room */
    .toast { position: static; left: auto; bottom: auto; transform: none; animation: none; max-width: none; margin: 6px 0 0; }
    .toast:empty { display: none; }
    /* online: a green dot before the nick (--gw-fr-on, one in all styles); a dark rim keeps it visible on a light card */
    .on { display: inline-block; width: 8px; height: 8px; margin-right: 6px; border-radius: 50%; background: var(--gw-fr-on); box-shadow: 0 0 0 2px rgba(0, 0, 0, .45); vertical-align: middle; }
    /* list rows are compact (more friends on the screen), the same in all three tabs */
    .invs { gap: 4px; }
    .invs .inv { flex-wrap: nowrap; gap: 6px; padding: 4px 6px 4px 10px; border: var(--gw-li-bd, 3px solid var(--gw-ann-line)); background: var(--gw-li, var(--gw-ann)); color: var(--gw-li-ink, var(--gw-on-ann)); }
    .invs .inv small { color: var(--gw-li-mute, var(--gw-ann-mute)); }
    .invs .who { flex: 1 1 auto; min-width: 0; }
    .invs .who > span { min-width: 0; line-height: 1.2; }
    .invs .inv b { font-size: 14px; }
    .invs .inv small { display: block; font-size: 13px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .invs .acts { flex: none; flex-wrap: nowrap; gap: 4px; }
    .invs .mini { min-height: 30px; padding: 0 10px; font-size: 13px; }
    /* gifts: the row above the list and the coin of a friend (round, no caption) */
    .gifts { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 0 6px; padding: 4px 6px 4px 10px;
      border-radius: var(--gw-rc); background: var(--gw-hi); color: var(--gw-on-hi); font-size: 14px; font-weight: 700; }
    /* stronger than the compact .invs .mini (10 px paddings moved the coin and «⋯» off center) */
    .invs .gift, .invs .more { min-width: 30px; width: 30px; padding: 0; display: grid; place-items: center; }
    .gift i { width: 14px; height: 14px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, var(--gw-ar-gold), var(--gw-hot));
      box-shadow: 0 0 0 1px rgba(0, 0, 0, .35); }
    .gift:disabled i { opacity: .25; }
    /* friend menu «⋯» is under the row at full width (items as the town nick menu, next/client/game/scenes/town/nick-menu.ts) */
    .invs .inv.open { flex-wrap: wrap; }
    .invs .more { font-weight: 800; letter-spacing: 0; }
    .fmenu { flex-basis: 100%; display: grid; gap: 4px; margin-top: 4px; }
    .fmenu button { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 34px; padding: 2px 10px; text-align: left; cursor: pointer;
      background: var(--gw-card); color: var(--gw-ink); border: var(--gw-li-bd, 2px solid var(--gw-line)); border-radius: var(--gw-rc); font: 600 14px/1.2 var(--gw-tx); }
    .fmenu button:not(:disabled):hover, .fmenu button:focus-visible { background: var(--gw-sel); color: var(--gw-on-sel); outline: none; }
    .fmenu button:disabled { cursor: default; opacity: .55; }
    .fmenu button.bad { background: var(--gw-bad); color: var(--gw-on-bad); }
    .fmenu small { font: 600 12px/1 var(--gw-tx); color: inherit; }
    /* the checkbox is as .chk of the windows (guild/styles.ts) */
    .where { margin: 10px 0 2px; font-size: 14px; color: var(--gw-mute); cursor: pointer; }
    /* tabs as in the «Гильдия» window, more compact (the window is narrow) */
    .tabs { gap: 4px; margin: 10px 0 8px; padding-bottom: 6px; flex-wrap: nowrap; }
    .tabs button { flex: 1 1 auto; justify-content: center; min-width: 0; min-height: 34px; padding: 2px 6px; font: 700 13px/1.1 var(--gw-tx); text-transform: none; letter-spacing: 0; white-space: nowrap; }
    @media (max-width: 560px) { .pop { top: 66px; right: 10px; max-height: max(200px, calc(100% - 230px)); } .tail { top: 57px; right: calc(27px + var(--lg-corner, 0px)); } }
  `];#t=0;constructor(){super(),this.start="fr",this.ch="",this._view=null,this._fail=!1,this._busy=!1,this._toast=null,this._tab="fr",this._sure=null,this._wbusy=!1,this._menu=null,this._rooms=null}closeMenu(){if(null===this._menu)return!1;let t=this._menu;return this._menu=null,this._rooms=null,this._sure=null,this.updateComplete.then(()=>{this.renderRoot.querySelector(`[data-more="${t}"]`)?.focus({preventScroll:!0})}),!0}#e(t){this._menu===t?this.closeMenu():(this._menu=t,this._rooms=null,this._sure=null,this.updateComplete.then(()=>{this.renderRoot.querySelector(`[data-menu="${t}"] button:not(:disabled)`)?.focus({preventScroll:!0})}))}#i(t){null===this._menu||t.composedPath().some(t=>t instanceof Element&&(t.classList.contains("fmenu")||t.hasAttribute("data-more")))||this.closeMenu()}#n(t,e){let i=!1;if(globalThis.dispatchEvent(new CustomEvent("lg-chat-dm",{detail:{acc:t,nick:e,ok:()=>{i=!0}}})),!i){this._toast={text:"Чат не загрузился - обнови страницу",bad:!0},this.closeMenu();return}this.dispatchEvent(new CustomEvent("lg-friends-close",{bubbles:!0,composed:!0}))}#a(){let t=null;globalThis.dispatchEvent(new CustomEvent("lg-chat-own",{detail:{reply:e=>{t=e}}}));let e=t;if(null===e){this._toast={text:"Чат ещё не готов - попробуй через секунду",bad:!0};return}if(!e.length){this._toast={text:"Своих чатов нет - создай чат в окне чата",bad:!0};return}this._rooms=e;let i=this._menu;this.updateComplete.then(()=>{this.renderRoot.querySelector(`[data-menu="${i}"] button:not(:disabled)`)?.focus({preventScroll:!0})})}async #s(t,e){if(this._busy)return;if(!this.ch){this._toast={text:"Позвать в группу можно на странице канала",bad:!0},this.closeMenu();return}this._busy=!0;let i=await r.D(this.ch,"group.invite",{acc:t});this._busy=!1;let n="down"!==i&&i.ok;this._toast={text:"down"===i?"Шлюз не ответил - попробуй ещё раз":i.ok?`Приглашение в группу отправлено: ${e}`:i.error,bad:!n},this.closeMenu()}async #o(t,e){if(this._busy)return;this._busy=!0;let i=await o.E({act:"add",room:t.id,target:e});this._busy=!1;let n="down"!==i&&i.ok;this._toast={text:"down"===i?"Шлюз не ответил - попробуй ещё раз":i.ok?`${e} позван(а) в \xab${t.name}\xbb`:i.error,bad:!n},this.closeMenu()}#r(t){if("ArrowDown"!==t.key&&"ArrowUp"!==t.key)return;t.preventDefault();let e=[...t.currentTarget.querySelectorAll("button:not(:disabled)")];if(!e.length)return;let i=e.indexOf(this.renderRoot instanceof ShadowRoot?this.renderRoot.activeElement:e[0]);e[(i+("ArrowDown"===t.key?1:-1)+e.length)%e.length].focus()}#l(t){let e=this._busy;if(this._rooms)return(0,n.q)`<div class="fmenu" role="menu" data-menu=${t.acc} aria-label=${`Позвать ${t.nick} в чат`} @keydown=${t=>{this.#r(t)}}>${this._rooms.map(i=>(0,n.q)`<button type="button" role="menuitem"
          ?disabled=${e} @click=${()=>{this.#o(i,t.nick)}}>${i.name}</button>`)}
        <button type="button" role="menuitem" @click=${()=>{this._rooms=null}}>Назад</button></div>`;let i=this._sure===t.acc;return(0,n.q)`<div class="fmenu" role="menu" data-menu=${t.acc} aria-label=${`Действия: ${t.nick}`} @keydown=${t=>{this.#r(t)}}>
      <button type="button" role="menuitem" @click=${()=>{this.#n(t.acc,t.nick)}}>Написать</button>
      <button type="button" role="menuitem" @click=${()=>{this.#a()}}>Позвать в чат</button>
      <button type="button" role="menuitem" data-group ?disabled=${e} @click=${()=>{this.#s(t.acc,t.nick)}}>Позвать в группу</button>
      <button type="button" role="menuitem" class=${i?"bad":""} data-drop=${t.acc} ?disabled=${e}
        @click=${()=>{i?this.#c({op:"drop",to:t.acc},`${t.nick} - больше не друг`):this._sure=t.acc}}>${i?"Точно убрать?":"Убрать из друзей"}</button></div>`}connectedCallback(){super.connectedCallback(),this._tab=this.start,this.#h()}disconnectedCallback(){super.disconnectedCallback(),this.#t++}firstUpdated(){this.#u()}#u(){this.renderRoot.querySelector("h2")?.focus({preventScroll:!0})}async #h(){if(!this.isConnected)return;let t=++this.#t,e=await o.w();if(t===this.#t){if("down"===e||!e.ok){this._fail=!0;return}this._fail=!1,this._view=this._wbusy&&this._view?{...e.data,where:this._view.where}:e.data,l.$(e.data.gifts)}}async #c(t,e){if(this._busy)return!1;this._busy=!0,this._sure=null,this._menu=null,this._rooms=null;let i=await o.n(t);this._busy=!1;let n="down"!==i&&i.ok;return this._toast={text:"down"===i?"Шлюз не ответил - попробуй ещё раз":i.ok?"string"==typeof e?e:e(i.data):i.error,bad:!n},(n||"down"!==i&&("gift"===t.op||"take"===t.op))&&await this.#h(),this.#u(),n}async #d(t){let e=this._view;if(!e||this._wbusy)return;this._wbusy=!0,this._view={...e,where:t};let i=await o.n({op:"where",on:t});if(this._wbusy=!1,"down"!==i&&i.ok){this._view&&(this._view={...this._view,where:t}),this._toast={text:t?"Друзья видят, где ты":"Друзья видят только «в сети»",bad:!1},this.#p();return}this._view&&(this._view={...this._view,where:!t}),this._toast={text:"down"===i?"Шлюз не ответил - попробуй ещё раз":i.error,bad:!0},this.#p()}#p(){this.updateComplete.then(()=>{this.renderRoot.querySelector("[data-where]")?.focus({preventScroll:!0})})}#b(){let t=this._view;if(!t)return(0,n.q)`<p class=${`empty${this._fail?" err":" wait"}`}>${this._fail?"Друзья не загрузились - закрой окно и открой ещё раз":"Загрузка…"}</p>`;let e=this._busy,i=this._tab,a=(0,n.q)`<div class="tabs" role="tablist" aria-label="Друзья">${[["fr","Друзья","Друзья"],["in","Заявки","Заявки в друзья"],["out","Мои","Мои заявки"]].map(([e,a,s])=>(0,n.q)`<button type="button" role="tab" data-tab=${e} title=${s}
        aria-selected=${e===i?"true":"false"} @click=${()=>{this._tab=e,this._sure=null,this._menu=null,this._rooms=null}}>${a}${"in"===e&&t.incoming.length?(0,n.q)` <b class="badge" aria-label=${`заявок: ${t.incoming.length}`}>${t.incoming.length}</b>`:n.$}</button>`)}</div>`;if("in"===i)return(0,n.q)`${a}<div role="tabpanel">${t.incoming.length?(0,n.q)`<ul class="invs" data-in>${t.incoming.map(t=>(0,n.q)`<li class="inv">
        <span class="who"><b>${t.nick}</b></span>
        <span class="acts"><button type="button" class="btn mini" data-yes=${t.acc} ?disabled=${e} @click=${()=>{this.#c({op:"yes",to:t.acc},`Теперь вы друзья: ${t.nick}`)}}>Принять</button>
          <button type="button" class="btn mini ghost" data-no=${t.acc} ?disabled=${e} @click=${()=>{this.#c({op:"no",to:t.acc},"Заявка отклонена")}}>Отказать</button></span></li>`)}</ul>`:(0,n.q)`<p class="empty">Заявок в друзья нет</p>`}</div>`;if("out"===i)return(0,n.q)`${a}<div role="tabpanel">${t.outgoing.length?(0,n.q)`<ul class="invs" data-out>${t.outgoing.map(t=>(0,n.q)`<li class="inv">
        <span class="who"><b>${t.nick}</b></span>
        <span class="acts"><button type="button" class="btn mini ghost" data-cancel=${t.acc} ?disabled=${e} @click=${()=>{this.#c({op:"cancel",to:t.acc},"Заявка отозвана")}}>Отозвать</button></span></li>`)}</ul>`:(0,n.q)`<p class="empty">Твоих заявок нет - позови по нику выше</p>`}</div>`;let s=t.gifts?(0,n.q)`<div class="gifts"><span>Подарки: ${t.gifts} мон.</span><button type="button" class="btn mini" data-take ?disabled=${e}
        @click=${()=>{this.#c({op:"take",ch:this.ch},t=>`+${t.coins} мон. герою`)}}>Забрать</button></div>`:n.$;return(0,n.q)`${a}<div role="tabpanel">${s}<p class="note sm">Друзей ${t.friends.length} из ${100}</p>
      ${t.friends.length?(0,n.q)`<ul class="invs" data-fr>${t.friends.map(t=>(0,n.q)`<li class=${`inv${this._menu===t.acc?" open":""}`}>
        <span class="who" title=${t.on?c.y(t.on):n.$}><span>${t.on?(0,n.q)`<i class="on" aria-hidden="true"></i>`:n.$}<b>${t.nick}</b><small>${t.on?c.y(t.on):h(t.seen)}</small></span></span>
        <span class="acts"><button type="button" class="btn mini ghost gift" data-gift=${t.acc} ?disabled=${e||t.gift} aria-label=${t.gift?`Сегодня уже подарено: ${t.nick}`:`Подарить монетку: ${t.nick}`}
          title=${t.gift?"Сегодня уже подарено":"Подарить монетку"} @click=${()=>{this.#c({op:"gift",to:t.acc},`Монетка подарена: ${t.nick}`)}}><i></i></button>
          <button type="button" class="btn mini ghost more" data-more=${t.acc} aria-label=${`Действия: ${t.nick}`} aria-haspopup="menu"
            aria-expanded=${this._menu===t.acc?"true":"false"} @click=${()=>{this.#e(t.acc)}}>⋯</button></span>
        ${this._menu===t.acc?this.#l(t):n.$}</li>`)}</ul>`:(0,n.q)`<p class="empty">Друзей пока нет - позови игрока по нику или из меню героя в Городе.</p>`}
      <label class="chk where"><input type="checkbox" data-where .checked=${t.where} ?disabled=${this._wbusy}
        @change=${t=>{this.#d(t.target.checked)}}>Показывать друзьям, где я</label></div>`}render(){return(0,n.q)`<span class="tail" aria-hidden="true"></span><div class="pop" id="fr-pop" role="dialog" aria-labelledby="fr-h" @pointerdown=${t=>{this.#i(t)}}>
      <h2 id="fr-h" tabindex="-1">Друзья</h2>
      <form class="invf" @submit=${t=>{t.preventDefault();let e=t.target,i=new FormData(e).get("nick"),n="string"==typeof i?i.trim():"";n&&this.#c({op:"ask",nick:n},t=>o.j({ok:!0,data:t},n)).then(t=>{t&&e.reset()})}}><input name="nick" placeholder="Ник на Twitch" aria-label="Ник - позвать в друзья" autocomplete="off" required maxlength="25">
        <button type="submit" class="btn" ?disabled=${this._busy}>Позвать</button></form>
      <p class=${`toast${this._toast?.bad?" bad":""}`} role="status">${this._toast?.text??""}</p>
      ${this.#b()}
    </div>`}}customElements.get("lg-friends-pop")||customElements.define("lg-friends-pop",u),i.d(e,{},{LGFriendsPop:u,seenText:h})}}]);