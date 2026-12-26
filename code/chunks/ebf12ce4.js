"use strict";(globalThis.rspackChunklegion_build||=[]).push([[2231],{MV(t,e,i){i.r(e),i.d(e,{LGTabNews:()=>tt,loadNewsFeed:()=>V,loadNewsItem:()=>W,loadNewsMine:()=>X});var s=i("K"),r=i("jC"),a=i("Y"),o=i("i"),l=i("H"),n=i("Yw");let d={update:"Обновление",balance:"Баланс",event:"Событие",fix:"Исправления"};var h=i("U"),p=i("l"),c=i("Wu"),u=i("P"),m=i("T");let g="lg:news:sort",w=t=>t&&"object"==typeof t&&!Array.isArray(t)?t:{},b=(t,e)=>"number"==typeof t&&Number.isSafeInteger(t)&&t>=e?t:null;function f(t){let e=w(t),i="number"==typeof e.at&&Number.isFinite(e.at)?e.at:null;if(!h.D(e.id)||null===i)return null;let s={id:e.id,acc:b(e.acc,0)??0,nick:"string"==typeof e.nick?e.nick:"",at:i,html:"string"==typeof e.html?e.html:"",likes:b(e.likes,0)??0,replies:b(e.replies,0)??0,parent:h.D(e.parent)?e.parent:null};return"string"==typeof e.to&&e.to&&(s.to=e.to),("author"===e.hidden||"mod"===e.hidden)&&(s.hidden=e.hidden),Array.isArray(e.r2)&&(s.r2=x(e.r2)),s}let x=t=>Array.isArray(t)?t.map(f).filter(t=>null!==t):[],v=(t,e)=>t.at-e.at||(t.id<e.id?-1:+(t.id>e.id));async function y(t,e,i,s=!1,r=o.G){let a=new URLSearchParams({sort:e});i&&a.set("cur",i);let l=await r(`/api/news/${t}/comments?${a}`,s?{cache:"no-cache"}:void 0);if(429===l.status)return"slow";let n=w(w(l.body).data);return 200===l.status&&Array.isArray(n.items)?{items:x(n.items),more:"string"==typeof n.more&&n.more?n.more:null,total:b(n.total,0)}:"down"}async function k(t,e,i=o.G){let s=await i(`/api/news/${t}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),r=w(s.body),a="string"==typeof r.error?r.error:"";return 200===s.status&&!0===r.ok?{ok:!0,data:w(r.data)}:a?{ok:!1,error:a,status:s.status}:{ok:!1,error:429===s.status?u.F(s.retryAfterMs):"Не вышло - шлюз не ответил",status:s.status}}let $=new Intl.DateTimeFormat("ru-RU",{timeZone:"Europe/Moscow",day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}),_=new Intl.DateTimeFormat("ru-RU",{timeZone:"Europe/Moscow",day:"2-digit",month:"2-digit",year:"numeric"}),q=new Intl.DateTimeFormat("ru-RU",{timeZone:"Europe/Moscow",hour:"2-digit",minute:"2-digit"}),A=t=>$.format(t).replace(",",""),T=t=>_.format(t)===_.format(Date.now())?q.format(t):A(t),U=(t,e,i,s)=>({news:t,sort:e,rows:[],more:null,total:i,load:"load",busy:!1,fm:s?.fm??{draft:"",rdraft:"",err:null,rto:null,reqs:{},own:[]}}),S=t=>({...t,kids:(t.r2??[]).map(t=>({...t})),after:t.r2?.at(-1)?.id??null}),M=t=>t.kids.filter(t=>!t.hidden).length;class R extends r.o{static properties={item:{attribute:!1},me:{attribute:!1},mine:{attribute:!1},jump:{attribute:!1},store:{attribute:!1},_sort:{state:!0},_toast:{state:!0},_hl:{state:!0}};static styles=[r.o.styles,s.A`
    :host { display: block; min-width: 0; margin-top: 20px; padding-top: 18px; border-top: 2px dashed var(--gw-sep); color: var(--gw-ink); font: 15px/1.5 var(--gw-tx); }
    .head { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; margin: 0 0 14px; }
    h3 { margin: 0 auto 0 0; font: var(--gw-hdw, 400) 22px / 1.2 var(--gw-hd); color: var(--gw-title); text-transform: var(--gw-btn-case, none); letter-spacing: var(--gw-btn-ls, normal); }
    .sort { display: inline-flex; gap: 6px; }
    .chip { min-height: var(--gw-bh, 44px); padding: 0 14px; cursor: pointer; border-radius: var(--gw-tok-r, 999px); border: var(--gw-tok-bd, 1px solid var(--gw-line)); clip-path: var(--gw-tok-cut, none); box-shadow: var(--gw-tok-sh, none); background: var(--gw-tok, var(--gw-chip));
      color: var(--gw-ink); font: 600 14px/1 var(--gw-tx); white-space: nowrap; }
    .chip[aria-pressed="true"] { background: var(--gw-sel); color: var(--gw-on-sel); border-color: var(--gw-sel); }
    .btn.sm { padding: 0 14px; font-size: calc(14px + var(--gw-bt-up, 0px)); }
    /* the branch and the «Написать комментарий» field are a game-style window, each comment inside is its own card */
    form.new, ol.list > li, .closed, .muted { background: var(--gw-li, color-mix(in srgb, var(--gw-card) 88%, transparent)); border: var(--gw-li-bd, 2px solid var(--gw-line));
      border-radius: var(--gw-r, 12px); box-shadow: var(--gw-cm-sh, var(--gw-sh, 0 3px 0 #0006)); }
    form.new, form.rf { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 10px; align-items: start; margin: 0 0 18px; }
    form.new { padding: 14px 16px; }
    form.rf { grid-template-columns: minmax(0, 1fr); margin: 0 0 0 23px; padding: 12px 14px; border-radius: 12px;
      background: color-mix(in srgb, var(--gw-bg) 82%, transparent); border: 1px solid color-mix(in srgb, var(--gw-line) 70%, transparent); }
    textarea { width: 100%; min-height: var(--gw-bh, 44px); max-height: 240px; resize: vertical; padding: 10px 14px; border-radius: var(--gw-rc); border: var(--gw-in-bd, 2px solid var(--gw-line));
      background: var(--gw-cm-in, var(--gw-card)); color: var(--gw-ink); font: 15px/1.4 var(--gw-tx); }
    textarea:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: 1px; }
    .rlab { margin: 0; color: var(--gw-mute); font-size: 14px; }
    .rlab b { color: var(--gw-title); }
    .rbtn { display: flex; gap: 8px; justify-content: flex-end; }
    .err { grid-column: 1 / -1; margin: 0; color: var(--gw-bad); font-size: 14px; }
    .closed, .muted { margin: 0 0 18px; padding: 12px 16px; color: var(--gw-ink); }
    ol.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
    ol.list > li { display: grid; gap: 8px; min-width: 0; padding: 14px 16px; }
    .c { display: grid; grid-template-columns: 40px minmax(0, 1fr); gap: 12px; min-width: 0; padding: 12px 14px 4px; border-radius: var(--gw-cm-r, 12px);
      background: color-mix(in srgb, var(--gw-bg) 82%, transparent); border: 1px solid color-mix(in srgb, var(--gw-line) 70%, transparent); }
    .c.hl { background: color-mix(in srgb, var(--gw-hi) 35%, var(--gw-bg)); outline: 2px solid var(--gw-hi); outline-offset: 2px; }
    .c.gone { padding-bottom: 12px; background: color-mix(in srgb, var(--gw-bg) 60%, transparent); border-style: dashed; }
    .ava { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--gw-chip); border: 2px solid var(--gw-line);
      color: var(--gw-title); font: 700 17px/1 var(--gw-tx); }
    .hd { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
    .nick { color: var(--gw-title); font-weight: 700; overflow-wrap: anywhere; }
    .tm { color: var(--gw-mute); font-size: 14px; }
    .line { margin: 2px 0 0; overflow-wrap: anywhere; }
    .to { color: var(--gw-title); font-weight: 600; }
    .gone .line { color: var(--gw-mute); font-style: italic; }
    .gone .ava { opacity: .7; }
    .ac { display: flex; flex-wrap: wrap; gap: 0 4px; margin-left: -10px; }
    .ln { min-height: 44px; padding: 0 10px; cursor: pointer; border: 0; border-radius: var(--gw-rc); background: none; color: var(--gw-mute); font: 600 14px/1 var(--gw-tx); }
    .ln:hover { color: var(--gw-title); }
    .ln[aria-pressed="true"] { color: var(--gw-title); }
    .ln.bad { color: var(--gw-bad); }
    .kids { display: grid; gap: 8px; margin: 0 0 0 20px; padding-left: 14px; border-left: 3px solid var(--gw-sep); min-width: 0; }
    .kids .c { grid-template-columns: 32px minmax(0, 1fr); gap: 10px; }
    .kids .ava { width: 32px; height: 32px; font-size: 14px; }
    form.mf { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; margin: 6px 0 8px; padding: 8px 12px; border-radius: var(--gw-rc); background: var(--gw-card); border: 1px solid var(--gw-line); }
    form.mf label { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; cursor: pointer; }
    .more-c { width: 100%; margin-top: 16px; }
    .note, .empty { margin: 0; color: var(--gw-mute); }
    .toast { position: fixed; }
    @media (max-width: 760px) {
      .head h3 { flex-basis: 100%; }
      form.new { grid-template-columns: minmax(0, 1fr) auto; }
      form.new .ava { display: none; }
      form.new textarea { min-height: 68px; }
      form.new { padding: 10px; }
      ol.list { gap: 10px; }
      ol.list > li { padding: 8px; gap: 6px; }
      .c { grid-template-columns: 32px minmax(0, 1fr); gap: 8px; padding: 10px 10px 2px; }
      .c .ava { width: 32px; height: 32px; font-size: 14px; }
      .kids { margin-left: 6px; padding-left: 8px; gap: 6px; }
      .kids .c { grid-template-columns: 28px minmax(0, 1fr); }
      .kids .ava { width: 28px; height: 28px; font-size: 14px; }
      form.rf { margin-left: 9px; padding: 10px; }
    }
  `];#t=new WeakMap;#e=new Set;#i=null;#s=new Map;#r=1;#a=!1;#o=null;#l=null;constructor(){super(),this.item=null,this.me=null,this.mine=null,this.jump=null,this.store=new Map,this._sort=function(){try{return"new"===localStorage.getItem(g)?"new":"top"}catch{return"top"}}(),this._toast=null,this._hl=null}disconnectedCallback(){null!==this.#o&&(l.B.clear(this.#o),this.#o=null),super.disconnectedCallback()}get #n(){return this.item?this.store.get(this.item.id)??null:null}willUpdate(t){let e=this.item;if(!t.has("item")||!e)return;let i=t.get("item");if(i&&i.id===e.id)return;this.#i=null,this._hl=null;let s=this.store.get(e.id);if(!s||s.sort!==this._sort){if("top"===this._sort)return void this.store.set(e.id,{...U(e.id,"top",e.comments,s),rows:e.comments1.map(S),more:e.cmore,load:"ok"});this.#d(e.id,this._sort,!1)}}updated(){let t=this.jump;t&&t!==this.#l&&this.#n?.load==="ok"&&(this.#l=t,this.#h(t))}#p(t,e=null){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}#c(t,e=!0){this._toast={text:t,bad:e},null!==this.#o&&l.B.clear(this.#o),this.#o=l.B.set(()=>{this.#o=null,this._toast=null},3500)}#u(t,e){t.total=Math.max(0,e),this.#p("lg-count",{news:t.news,n:t.total})}#m(t,e,i=!0){this.item?.id===t&&this.#c(e,i)}async #d(t,e,i){let s=this.store.get(t),r=s&&s.sort===e?s:{...U(t,e,s?.total??this.item?.comments??0,s),rows:s?.rows??[]};r.busy=!0,s&&s.sort===e||(r.load="load"),this.store.set(t,r),this.requestUpdate();let a=await y(t,e,null,i);if(this.store.get(t)!==r||r.sort!==e)return;if(r.busy=!1,"down"===a||"slow"===a){"load"===r.load?r.load=a:this.#m(t,"slow"===a?"Слишком часто - подождите немного":"Комментарии не загрузились"),this.requestUpdate();return}r.rows=a.items.map(S),r.more=a.more,r.load="ok";let o=this.#g(r),l=null===a.total?null:o?Math.max(a.total,r.total):a.total;null!==l&&l!==r.total&&this.#u(r,l),this.requestUpdate()}#w(t){if(t!==this._sort&&this.item){this._sort=t;try{localStorage.setItem(g,t)}catch{}this.#d(this.item.id,t,!1)}}#g(t){let e=new Set(t.rows.map(t=>t.id)),i=t.rows.at(-1),s=t.fm.own.filter(s=>!e.has(s.id)&&("top"===t.sort||!t.more||!i||v(s,i)>0));return s.length?(t.rows="new"===t.sort?[...t.rows,...s.map(S)].sort((t,e)=>v(e,t)):[...s.map(S),...t.rows],s.length):0}async #b(){let t=this.#n,e=this.item?.id;if(!t||!t.more||t.busy||!e)return;t.busy=!0,this.requestUpdate();let i=await y(e,t.sort,t.more);if(t.busy=!1,"down"===i||"slow"===i){this.#c("slow"===i?"Слишком часто - подождите немного":"Комментарии не загрузились"),this.requestUpdate();return}let s=new Set(t.rows.map(t=>t.id));t.rows=[...t.rows,...i.items.filter(t=>!s.has(t.id)).map(S)],t.more=i.more,this.requestUpdate()}async #f(t,e=!1){if(t.busy)return!1;t.busy=!0,this.requestUpdate();let i=!0;for(;;){let s=await async function(t,e,i=o.G){let s=await i(`/api/news/comments/${t}/replies${e?`?after=${e}`:""}`),r=w(w(s.body).data);return 200===s.status&&Array.isArray(r.items)?{items:x(r.items),more:h.D(r.more)}:"down"}(t.id,t.after);if("down"===s){i=!1,this.#c("Ответы не загрузились");break}let r=new Set(t.kids.map(t=>t.id));if(t.kids=[...t.kids,...s.items.filter(t=>!r.has(t.id))].sort(v),t.after=s.items.at(-1)?.id??t.after,!s.more){t.replies=M(t);break}if(!e)break}return t.busy=!1,this.requestUpdate(),i}async #h(t){let e=this.#n;if(!e)return;let i=()=>e.rows.some(e=>e.id===t.id||e.kids.some(e=>e.id===t.id)),s=void 0===t.root?void 0:e.rows.find(e=>e.id===t.root);!i()&&s&&M(s)<s.replies&&await this.#f(s,!0),await this.updateComplete;let r=this.renderRoot.querySelector(`.c[data-id="${t.id}"]`)??this.renderRoot.querySelector("h3");i()&&(this._hl=t.id),r?.scrollIntoView({block:"center"}),this.#p("lg-focused")}#x(t){return!!this.mine?.clikes.has(t)}async #v(t){let e=this.mine,i=`like:${t.id}`,s=this.item?.id??"";if(!e||this.#e.has(i))return;this.#e.add(i);let r=!e.clikes.has(t.id),a=t.likes;r?e.clikes.add(t.id):e.clikes.delete(t.id),t.likes=Math.max(0,a+(r?1:-1)),this.requestUpdate();let o=await k("comment/like",{id:t.id,on:r});if(this.#e.delete(i),o.ok){let e=b(o.data.likes,0);null!==e&&(t.likes=e)}else r?e.clikes.delete(t.id):e.clikes.add(t.id),t.likes=a,this.#m(s,o.error);this.requestUpdate()}async #y(t,e){t.preventDefault();let i=this.#n;if(!i)return;let s=i.news,r=`send:${e}:${s}`;if(this.#e.has(r))return;let a=i.fm,o=("new"===e?a.draft:a.rdraft).trim(),l="rf"===e?a.rto:null,n=l?l.to.id:null;if(!o){a.err={form:e,text:"Напишите что-нибудь"},this.requestUpdate();return}let d=a.reqs[e],h=d&&d.text===o&&d.reply===n?d.req:`c-${Date.now().toString(36)}-${Math.floor(1e9*Math.random()).toString(36)}`;a.reqs[e]={text:o,reply:n,req:h},this.#e.add(r),a.err=null,this.requestUpdate();let p=await k("comment",{news:s,text:o,req:h,...null!==n?{reply:n}:{}});this.#e.delete(r);let c=p.ok?f(p.data):null;if(!p.ok||!c){a.err={form:e,text:p.ok?"Не вышло - шлюз не ответил":p.error},this.requestUpdate();return}delete a.reqs[e],null!==c.parent||a.own.some(t=>t.id===c.id)||(a.own=[{...c},...a.own]),"new"===e?a.draft="":(a.rdraft="",a.rto=null);let u=this.store.get(s);u&&this.#k(u,c),this.requestUpdate()}#k(t,e){let i=null===e.parent?null:t.rows.find(t=>t.id===e.parent);i?i.kids.some(t=>t.id===e.id)||(i.kids=[...i.kids,e].sort(v),i.replies++,this.#u(t,t.total+1)):null!==e.parent||t.rows.some(t=>t.id===e.id)||(t.rows=[S(e),...t.rows],this.#u(t,t.total+1))}#$(t,e,i){let s=t.rows.find(t=>t.id===(e.parent??e.id));if(!s)return;let r=!e.hidden;s.id!==e.id?(s.kids=s.kids.filter(t=>t.id!==e.id),r&&(s.replies=Math.max(0,s.replies-1)),s.hidden&&0===s.replies&&(t.rows=t.rows.filter(t=>t!==s))):"mod"===i&&s.replies>0?Object.assign(s,{hidden:"mod",acc:0,nick:"",html:"",likes:0}):t.rows=t.rows.filter(t=>t!==s),r&&this.#u(t,t.total-1)}#_(t,e,i){let s=null===e.parent?null:t.rows.find(t=>t.id===e.parent);if(i){if(e.hidden)return;this.#s.set(e.id,{html:e.html,likes:e.likes}),Object.assign(e,{hidden:"author",html:"",likes:0}),this.#t.delete(e),s&&(s.replies=Math.max(0,s.replies-1)),this.#u(t,t.total-1);return}if("author"!==e.hidden)return;let r=this.#s.get(e.id);r?(this.#s.delete(e.id),delete e.hidden,Object.assign(e,r),this.#t.delete(e),s&&s.replies++,this.#u(t,t.total+1)):this.#d(t.news,t.sort,!0)}async #q(t,e){let i=this.#n,s=`${e}:${t.id}`;if(!i||this.#e.has(s))return;this.#e.add(s),this.requestUpdate();let r="del"===e?await k("comment/delete",{id:t.id}):"mod"===e?await k("mod",{act:"hide",id:t.id}):await k("comment/hide",{id:t.id,on:"hide"===e});if(this.#e.delete(s),!r.ok){"del"===e&&409===r.status&&(t.ans=!0),this.#m(i.news,r.error),this.requestUpdate();return}"del"===e||"mod"===e?(i.fm.own=i.fm.own.filter(e=>e.id!==t.id),this.#$(i,t,e)):this.#_(i,t,"hide"===e),this.requestUpdate()}async #A(t,e){t.preventDefault();let i=this.#n,s=`mute:${e.id}`,r=this.#r,a=this.#a;if(!i||this.#e.has(s))return;this.#e.add(s);let o=await k("mod",{act:"mute",targetAcc:e.acc,days:r,hideAll:a});if(this.#e.delete(s),!o.ok)return void this.#m(i.news,o.error);this.item?.id===i.news&&(this.#i=null);let l=b(o.data.until,1);this.#m(i.news,`Запрет писать: ${e.nick} - ${null===l?"навсегда":`до ${A(l)} (МСК)`}`,!1),a&&this.#d(i.news,i.sort,!0),this.requestUpdate()}async #T(t,e){let i=this.#n;i&&(i.fm.rto?.to.id!==e.id&&(i.fm.rdraft=""),i.fm.rto={root:t.id,to:e},i.fm.err?.form==="rf"&&(i.fm.err=null),this.requestUpdate(),await this.updateComplete,this.renderRoot.querySelector("form.rf textarea")?.focus())}#U(t){let e=this.#t.get(t);if(!e){var i;i=t.html,e=[...new DOMParser().parseFromString(`<!doctype html><body>${i}</body>`,"text/html").body.childNodes].map(t=>t.nodeType===Node.ELEMENT_NODE&&"BR"===t.tagName?document.createElement("br"):document.createTextNode(t.textContent??"")),this.#t.set(t,e)}return e}#S(t,e){let i=this.me,r=!!i&&m.$(i.can,"news.moderate"),a=!!i?.acc&&t.acc===i.acc,o=e=>this.#e.has(`${e}:${t.id}`);if(t.hidden){let i="author"===t.hidden,r=a&&i;return(0,s.q)`<div class="c gone" data-id=${t.id}><span class="ava" aria-hidden="true">${i?(t.nick[0]??"?").toUpperCase():"·"}</span><div>
        ${i?(0,s.q)`<div class="hd"><b class="nick">${t.nick}</b><span class="tm">${T(t.at)}</span></div>`:s.$}
        <p class="line">${i?"Скрыт автором":"Скрыт модератором"}</p>
        ${r||t===e?(0,s.q)`<div class="ac">${t===e?this.#M(e):s.$}
          ${r?(0,s.q)`<button class="ln unhide" type="button" ?disabled=${o("unhide")} @click=${()=>{this.#q(t,"unhide")}}>Вернуть</button>`:s.$}</div>`:s.$}
      </div></div>`}let l=this.#R()&&"mod"!==e.hidden,n=a&&!(t.ans??(t===e&&t.replies>0));return(0,s.q)`<div class=${this._hl===t.id?"c hl":"c"} data-id=${t.id}>
      <span class="ava" aria-hidden="true">${(t.nick[0]??"?").toUpperCase()}</span>
      <div>
        <div class="hd"><b class="nick">${t.nick}</b><span class="tm">${T(t.at)}</span></div>
        <p class="line">${t.to?(0,s.q)`<span class="to">@${t.to}</span> `:s.$}<span class="tx">${this.#U(t)}</span></p>
        <div class="ac">
          <button class="ln lk" type="button" aria-pressed=${this.#x(t.id)?"true":"false"} ?disabled=${!this.mine} title=${this.mine?"Нравится":"Загрузка…"}
            @click=${()=>{this.#v(t)}}>♥ ${t.likes}</button>
          ${l?(0,s.q)`<button class="ln re" type="button" @click=${()=>{this.#T(e,t)}}>Ответить</button>`:s.$}
          ${t===e?this.#M(e):s.$}
          ${n?(0,s.q)`<button class="ln del" type="button" ?disabled=${o("del")} @click=${()=>{this.#q(t,"del")}}>Удалить</button>`:s.$}
          ${a&&!n?(0,s.q)`<button class="ln shide" type="button" ?disabled=${o("hide")} @click=${()=>{this.#q(t,"hide")}}>Скрыть</button>`:s.$}
          ${r&&!a?(0,s.q)`<button class="ln bad hide" type="button" ?disabled=${o("mod")} @click=${()=>{this.#q(t,"mod")}}>Скрыть</button>
            <button class="ln bad mute" type="button" aria-expanded=${this.#i===t.id?"true":"false"}
              @click=${()=>{this.#i=this.#i===t.id?null:t.id,this.#r=1,this.#a=!1,this.requestUpdate()}}>Запрет писать…</button>`:s.$}
        </div>
        ${this.#i===t.id?this.#E(t):s.$}
      </div>
    </div>`}#E(t){let e=(t,e)=>(0,s.q)`<label><input type="radio" name="d" .checked=${this.#r===t}
      @change=${()=>{this.#r=t}}>${e}</label>`;return(0,s.q)`<form class="mf" @submit=${e=>{this.#A(e,t)}}>
      ${e(1,"1 день")}${e(7,"7 дней")}${e(null,"навсегда")}
      <label><input type="checkbox" .checked=${this.#a} @change=${t=>{this.#a=t.target.checked}}>скрыть все его комментарии</label>
      <button class="btn bad sm" type="submit" ?disabled=${this.#e.has(`mute:${t.id}`)}>Запретить</button>
      <button class="btn ghost sm" type="button" @click=${()=>{this.#i=null,this.requestUpdate()}}>Отмена</button>
    </form>`}#M(t){let e=t.replies-M(t);return e<=0?s.$:(0,s.q)`<button class="ln more-r" type="button" ?disabled=${!!t.busy} @click=${()=>{this.#f(t)}}>${t.busy?"Загрузка…":`Ответы (${e}) ▾`}</button>`}#R(){return!!this.item?.commentsOn&&(this.mine?.mute??!1)===!1}#N(t){let e=this.item,i=this.mine;if(!e.commentsOn)return(0,s.q)`<p class="closed">Комментарии закрыты</p>`;if(i&&!1!==i.mute)return(0,s.q)`<p class="muted" role="note">${null===i.mute?"Вы не можете писать комментарии - навсегда":`Вы не можете писать до ${A(i.mute)} (МСК)`}</p>`;let r=(this.me?.login[0]??"?").toUpperCase();return(0,s.q)`<form class="new" @submit=${t=>{this.#y(t,"new")}}>
      <span class="ava" aria-hidden="true">${r}</span>
      <textarea rows="1" maxlength=${500} placeholder="Написать комментарий (до 500 знаков)" aria-label="Написать комментарий (до 500 знаков)"
        .value=${(0,c.V)(t.fm.draft)} @input=${e=>{t.fm.draft=e.target.value}}></textarea>
      <button class="btn" type="submit" ?disabled=${this.#e.has(`send:new:${t.news}`)}>Отправить</button>
      ${t.fm.err?.form==="new"?(0,s.q)`<p class="err" role="alert">${t.fm.err.text}</p>`:s.$}
    </form>`}#O(t){let e=t.fm.rto.to;return(0,s.q)`<form class="rf" @submit=${t=>{this.#y(t,"rf")}}>
      <p class="rlab">Ответ для <b>@${e.nick}</b></p>
      <textarea rows="2" maxlength=${500} aria-label=${`Ответ для @${e.nick}`}
        .value=${(0,c.V)(t.fm.rdraft)} @input=${e=>{t.fm.rdraft=e.target.value}}></textarea>
      ${t.fm.err?.form==="rf"?(0,s.q)`<p class="err" role="alert">${t.fm.err.text}</p>`:s.$}
      <div class="rbtn"><button class="btn ghost sm" type="button" @click=${()=>{t.fm.rto=null,t.fm.rdraft="",t.fm.err?.form==="rf"&&(t.fm.err=null),this.requestUpdate()}}>Отмена</button>
        <button class="btn sm" type="submit" ?disabled=${this.#e.has(`send:rf:${t.news}`)}>Ответить</button></div>
    </form>`}#C(t){return"load"===t.load?(0,s.q)`<p class="note">Загрузка…</p>`:"down"===t.load||"slow"===t.load?(0,s.q)`<p class="note">${"slow"===t.load?"Слишком часто - подождите немного.":"Комментарии не загрузились."}</p>
        <button class="btn ghost more-c" type="button" @click=${()=>{this.item&&this.#d(this.item.id,this._sort,!0)}}>Повторить</button>`:t.rows.length?(0,s.q)`<ol class="list">${t.rows.map(e=>(0,s.q)`<li>
        ${this.#S(e,e)}
        ${e.kids.length?(0,s.q)`<div class="kids">${e.kids.map(t=>this.#S(t,e))}</div>`:s.$}
        ${t.fm.rto?.root===e.id?this.#O(t):s.$}
      </li>`)}</ol>
      ${t.more?(0,s.q)`<button class="btn ghost more-c" type="button" ?disabled=${t.busy} @click=${()=>{this.#b()}}>${t.busy?"Загрузка…":"Ещё комментарии"}</button>`:s.$}`:this.item?.commentsOn?(0,s.q)`<p class="empty">Комментариев пока нет - будьте первым.</p>`:(0,s.q)``}render(){let t=this.#n;if(!this.item||!t)return s.$;let e=(t,e)=>(0,s.q)`<button class="chip" type="button" aria-pressed=${this._sort===t?"true":"false"}
      @click=${()=>{this.#w(t)}}>${e}</button>`;return(0,s.q)`<section aria-labelledby="ch">
      <div class="head">
        <h3 id="ch">Комментарии (${t.total})</h3>
        <div class="sort" role="group" aria-label="Порядок">${e("top","Популярные")}${e("new","Сначала новые")}</div>
        <button class="btn ghost sm refresh" type="button" ?disabled=${t.busy} @click=${()=>{this.item&&this.#d(this.item.id,this._sort,!0)}}>Обновить</button>
      </div>
      ${this.#N(t)}
      ${this.#C(t)}
      ${this._toast?(0,s.q)`<p class=${this._toast.bad?"toast bad":"toast"} role="status">${this._toast.text}</p>`:s.$}
    </section>`}}customElements.define("lg-news-comments",R);let E=new Intl.DateTimeFormat("ru-RU",{timeZone:"Europe/Moscow",day:"2-digit",month:"2-digit"}),N=Object.keys(d);class O extends r.o{static properties={items:{attribute:!1},tag:{attribute:!1},sel:{attribute:!1},fresh:{attribute:!1},more:{attribute:!1},busy:{attribute:!1},state:{attribute:!1},reply:{attribute:!1}};static styles=[r.o.styles,s.A`
    :host { display: block; min-width: 0; }
    :host([board]) h2 { position: absolute; clip-path: inset(50%); }
    :host([board]) .chips { flex-wrap: wrap; align-items: center; justify-content: space-around; gap: 0 6px;
      overflow: visible; margin: -6px 0 12px; padding: 0; }
    :host([board]) .chip { flex: none; position: relative; border: 0; border-radius: 0; clip-path: none; box-shadow: none; padding: 0 3px;
      color: var(--gw-ink); background: transparent; }
    :host([board]) .chip:is(:hover, [aria-pressed="true"]) { color: var(--gw-title); }
    :host([board]) .chip[aria-pressed="true"]::after { content: ""; position: absolute; inset: auto 2px 3px;
      height: 2px; background: currentColor; }
    :host([board]) .chip:focus-visible { outline-offset: -2px; }
    @media (max-width: 420px) {
      :host([board]) .chip { padding: 0 1px; }
    }
    :host([board]) ul { gap: var(--gw-board-gap, 14px); }
    :host([board]) a.row { position: relative; background: var(--gw-board-paper); color: var(--gw-board-ink); padding: var(--gw-board-row-pad, 18px 18px 14px);
      border-radius: var(--gw-board-card); box-shadow: var(--gw-board-row-sh, 0 4px 6px rgba(0,0,0,.55), inset 0 0 14px rgba(0,0,0,.14)); }
    :host([board]) a.row::before { content: ""; position: absolute; top: -5px; left: 50%; width: var(--gw-board-pin-w); height: var(--gw-board-pin-h);
      transform: translateX(-50%) rotate(var(--gw-board-tilt));
      background: var(--gw-board-pin); border-radius: var(--gw-board-round); box-shadow: 0 3px 3px rgba(0,0,0,.5); }
    :host([board]) a.row[aria-current=true] { box-shadow: inset 6px 0 var(--gw-board-seal), 0 0 0 2px var(--gw-board-trim); }
    :host([board]) a.row:hover { outline: 2px solid var(--gw-board-trim); }
    :host([board]) a.row .mt { color: inherit; opacity: 1; }
    :host([board]) .nd { background: var(--gw-board-seal); }
    h2 { margin: 0 0 14px; font-size: var(--gw-h2, 28px); text-transform: var(--gw-btn-case, none); letter-spacing: var(--gw-btn-ls, normal); }
    .chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 14px; padding: 0; }
    .chip { min-height: var(--gw-bh, 44px); padding: 0 14px; cursor: pointer; border-radius: var(--gw-tok-r, 999px); border: var(--gw-tok-bd, 1px solid var(--gw-line)); clip-path: var(--gw-tok-cut, none); box-shadow: var(--gw-tok-sh, none); background: var(--gw-tok, var(--gw-chip));
      color: var(--gw-ink); font: 600 14px/1 var(--gw-tx); white-space: nowrap; }
    .chip[aria-pressed="true"] { background: var(--gw-sel); color: var(--gw-on-sel); border-color: var(--gw-sel); }
    ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
    a.row { display: block; padding: 10px 14px; border-radius: var(--gw-rc); color: var(--gw-ink); text-decoration: none; }
    a.row:hover { background: var(--gw-soft, var(--gw-chip)); }
    a.row[aria-current="true"] { background: var(--gw-hi); color: var(--gw-on-hi); }
    a.row:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: -3px; }
    .t { display: block; font: 600 16px/1.3 var(--gw-tx); overflow-wrap: anywhere; }
    .nd { display: inline-block; width: 9px; height: 9px; margin: 0 8px 1px 0; border-radius: 50%; background: var(--gw-badge); vertical-align: middle; }
    .mt { display: block; margin-top: 4px; color: var(--gw-mute); font-size: 14px; }
    a.row[aria-current="true"] .mt { color: inherit; opacity: .8; }
    .more { width: 100%; margin-top: 12px; }
    .note { margin: 8px 14px; }
    .line { margin: 16px 0 0; border: 0; border-top: 2px dashed var(--gw-sep); }
    a.reply { display: block; margin-top: 12px; min-height: 44px; padding: 10px 14px; border-radius: var(--gw-rc); color: var(--gw-ink); text-decoration: none; }
    a.reply:hover { background: var(--gw-soft, var(--gw-chip)); }
    a.reply:focus-visible { outline: 3px solid var(--gw-focus); outline-offset: -3px; }
    a.reply .mt { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    /* a style on the kit has the title and the labels in the head of the page (tab.ts .top) */
    @media (min-width: 761px) {
      :host(:not([board])) h2 { display: var(--gw-news-own, block); }
      :host(:not([board])) .chips { display: var(--gw-news-own, flex); }
    }
    @media (max-width: 760px) {
      .chips { flex-wrap: nowrap; overflow-x: auto; margin-inline: -16px; padding: 0 16px 4px; overscroll-behavior-x: contain; }
      .chip { flex: none; }
      a.row { min-height: 44px; }
    }
  `];constructor(){super(),this.items=[],this.tag=null,this.sel=null,this.fresh=()=>!1,this.more=!1,this.busy=!1,this.state="load",this.reply=null}#p(t,e=null){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}#F(t,e){0!==t.button||t.ctrlKey||t.metaKey||t.shiftKey||t.altKey||(t.preventDefault(),null===e?this.#p("lg-reply"):this.#p("lg-pick",{id:e}))}#T(){let t=this.reply;return t?(0,s.q)`<a class="reply" href=${`/news?n=${t.news}`} @click=${t=>{this.#F(t,null)}}>
      <span class="t"><i class="nd"></i>Вам ответили: ${t.n}</span><span class="mt">в «${t.title}»</span></a>`:s.$}#S(t){let e=[E.format(t.at),...t.tags.map(t=>d[t])].join(" · ");return(0,s.q)`<li><a class="row" href=${`/news?n=${t.id}`} data-id=${t.id} aria-current=${t.id===this.sel?"true":s.$}
      @click=${e=>{this.#F(e,t.id)}}>
      <span class="t">${this.fresh(t)?(0,s.q)`<i class="nd" title="Новое"></i>`:s.$}${t.title}</span>
      <span class="mt">${e} · <span title="Комментарии">💬 ${t.comments}</span></span></a></li>`}#j(){return"load"===this.state?(0,s.q)`<p class="note mute">Загрузка…</p>`:"down"===this.state||"slow"===this.state?(0,s.q)`<p class="note mute">${"slow"===this.state?"Слишком часто - подождите немного.":"Новости не загрузились."}</p>
        <button class="btn ghost more" type="button" @click=${()=>{this.#p("lg-retry")}}>Повторить</button>`:this.items.length?(0,s.q)`<ul>${this.items.map(t=>this.#S(t))}</ul>
      ${this.more?(0,s.q)`<button class="btn ghost more" type="button" ?disabled=${this.busy} @click=${()=>{this.#p("lg-more")}}>${this.busy?"Загрузка…":"Ещё"}</button>`:s.$}`:(0,s.q)`<p class="note mute">${this.tag?"С этой меткой новостей нет.":"Новостей пока нет."}</p>`}render(){let t=(t,e)=>(0,s.q)`<button class="chip" type="button" aria-pressed=${this.tag===t?"true":"false"}
      @click=${()=>{this.tag!==t&&this.#p("lg-tag",{tag:t})}}>${e}</button>`;return(0,s.q)`<h2 id="nh">Новости</h2>
      <div class="chips" role="group" aria-label="Метки">${t(null,"Все")}${N.map(e=>t(e,d[e]))}</div>
      <nav aria-labelledby="nh">${this.#j()}</nav>
      <hr class="line">${this.#T()}`}}customElements.define("lg-news-list",O),i("cs");let C={image:{mime:"image/webp",ext:"webp",max:2097152,side:1600}},F=/^[0-9a-f]{64}$/,j={base:{P:[],BR:[]},bold:{STRONG:[]},italic:{EM:[]},underline:{U:[]},strike:{S:[]},code:{CODE:[]},headings:{H2:[],H3:[]},lists:{UL:[],OL:["start","type"],LI:[]},quote:{BLOCKQUOTE:[]},codeBlock:{PRE:[],CODE:[]},rule:{HR:[]},align:{P:["class"],H2:["class"],H3:["class"]},link:{A:["href","rel","target"]},image:{FIGURE:["class"],IMG:["src","alt","width","height","loading","decoding"],FIGCAPTION:[]},table:{DIV:["class"],TABLE:[],TBODY:[],TR:[],TH:[],TD:[]},video:{FIGURE:["class"],IFRAME:["src","title","allowfullscreen","loading","referrerpolicy"]}},I={align:["al-c","al-r"],image:["rich-img","rich-gone"],table:["rich-table"],video:["rich-video"]};[...new Set(Object.values(I).flat())];let D={youtube:/^[A-Za-z0-9_-]{11}$/,"twitch-clip":/^[A-Za-z0-9_-]{1,100}$/,"twitch-video":/^\d{1,12}$/},z=/^\d{1,5}$/,L=s.A`
  .rich { overflow-wrap: anywhere; }
  .rich > :first-child { margin-top: 0; }
  .rich p { margin: 0 0 12px; }
  .rich h2, .rich h3 { margin: 18px 0 8px; font: var(--gw-hdw, 400) 22px/1.2 var(--gw-hd); color: var(--gw-title); }
  .rich h3 { font-size: 18px; }
  .rich .al-c { text-align: center; }
  .rich .al-r { text-align: right; }
  .rich ul, .rich ol { margin: 0 0 12px; padding-left: 24px; }
  .rich li { margin: 4px 0; }
  .rich li > p { margin: 0; }
  .rich a { color: var(--gw-title); }
  .rich blockquote { margin: 0 0 12px; padding: 4px 0 4px 14px; border-left: 3px solid var(--gw-line); color: var(--gw-mute); }
  .rich blockquote p:last-child { margin-bottom: 0; }
  .rich code { padding: 1px 5px; border-radius: 4px; background: var(--gw-card); font: 0.9em/1.4 ui-monospace, Consolas, monospace; overflow-wrap: anywhere; }
  .rich pre { display: block; max-width: 100%; overflow-x: auto; margin: 0 0 12px; padding: 10px 12px; border-radius: var(--gw-rc); background: var(--gw-card); }
  .rich pre code { padding: 0; background: none; white-space: pre; overflow-wrap: normal; }
  .rich hr { border: 0; border-top: 1px solid var(--gw-line); margin: 16px 0; }
  .rich .rich-table { max-width: 100%; overflow-x: auto; margin: 0 0 12px; }
  .rich table { border-collapse: collapse; }
  .rich th, .rich td { padding: 6px 10px; border: 1px solid var(--gw-line); text-align: left; vertical-align: top; overflow-wrap: normal; }
  .rich th { background: var(--gw-chip); color: var(--gw-title); }
  .rich th > p, .rich td > p { margin: 0; }
  .rich figure { margin: 4px 0 14px; }
  .rich img { display: block; max-width: 100%; height: auto; border-radius: var(--gw-rc); background: var(--gw-card); }
  .rich figcaption { margin-top: 6px; color: var(--gw-mute); font-size: 14px; }
  .rich .rich-gone { padding: 14px; border-radius: var(--gw-rc); background: var(--gw-card); text-align: center; }
  .rich .rich-gone figcaption { margin: 0; }
  .rich .rich-video { aspect-ratio: 16 / 9; }
  .rich .rich-video:empty { display: none; }
  .rich .rich-video iframe { display: block; width: 100%; height: 100%; border: 0; border-radius: var(--gw-rc); background: var(--gw-card); }
`,B={features:["base","bold","italic","underline","strike","code","headings","lists","quote","codeBlock","rule","align","link","image","table","video"],limits:{chars:2e4,json:262144,images:50,videos:10},owner:"news",placeholder:"Текст новости"},P=new Intl.DateTimeFormat("ru-RU",{timeZone:"Europe/Moscow",day:"2-digit",month:"2-digit",year:"numeric"});class G extends r.o{static properties={item:{attribute:!1},media:{attribute:!1},preview:{type:Boolean},liked:{attribute:!1}};static styles=[r.o.styles,L,s.A`
    :host { display: block; min-width: 0; color: var(--gw-ink); font: 16px/1.6 var(--gw-tx); }
    .tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 10px; }
    .tag { padding: 3px 12px; border-radius: 999px; background: var(--gw-chip); color: var(--gw-ink); border: 1px solid var(--gw-line); font: 14px/1.4 var(--gw-tx); }
    h2.title { margin: 0 0 6px; font: var(--gw-hdw, 400) var(--gw-h2, 28px) / 1.15 var(--gw-hd); color: var(--gw-title);
      text-transform: var(--gw-btn-case, none); letter-spacing: var(--gw-btn-ls, normal); overflow-wrap: anywhere; }
    .meta { margin: 0 0 14px; color: var(--gw-mute); font-size: 14px; }
    .acts { display: flex; align-items: center; gap: 16px; margin-top: 16px; }
    .cm { color: var(--gw-mute); font-size: 15px; }
  `];#I="";#D="";#t=[];constructor(){super(),this.item=null,this.media="",this.preview=!1,this.liked=null}willUpdate(t){if((t.has("item")||t.has("media"))&&((this.item?.html??"")!==this.#I||this.media!==this.#D)){var e,i;let t,s,r,a;this.#I=this.item?.html??"",this.#D=this.media,this.#t=(e=this.#I,i=this.#D,t=function(t){let e=new Map;for(let i of new Set(["base",...t.features]))for(let[t,s]of Object.entries(j[i])){let i=e.get(t)??new Set;for(let t of s)i.add(t);e.set(t,i)}return e}(B),s=function(t){let e=new Map;for(let i of new Set(["base",...t.features]))for(let[t,s]of Object.entries(j[i])){if(!s.includes("class"))continue;let r=e.get(t)??new Set;for(let t of I[i]??[])r.add(t);e.set(t,r)}return e}(B),r=new DOMParser().parseFromString(`<!doctype html><body>${e}</body>`,"text/html"),a=(e,r)=>{var o,l,n;if(e.nodeType===Node.TEXT_NODE)return document.createTextNode(e.textContent??"");if(e.nodeType!==Node.ELEMENT_NODE)return null;let d=t.get(e.tagName);if(!d||r>96)return document.createTextNode(e.textContent??"");let h=document.createElement(e.tagName.toLowerCase()),p=t=>d.has(t)?e.getAttribute(t):null;switch(e.tagName){case"IMG":{let t=function(t,e){var i;if(!e)return null;let s=t.slice(t.lastIndexOf("/")+1).replace(/\.webp$/,"");if(!F.test(s))return null;let r=`${e.replace(/\/+$/,"")}/${(i="image",`${i}/${s.slice(0,2)}/${s.slice(2,4)}/${s}.${C[i].ext}`)}`;return t===r?r:null}(p("src")??"",i);if(!t)return null;for(let e of(h.setAttribute("src",t),["alt","width","height"])){let t=p(e);null!==t&&("alt"===e||z.test(t))&&h.setAttribute(e,t)}return h.setAttribute("loading","lazy"),h.setAttribute("decoding","async"),h}case"IFRAME":{let t,e,i=function(t){if(!URL.canParse(t))return null;let e=new URL(t);if(e.username||e.password||e.hash)return null;let i=(t,e)=>null!==e&&D[t].test(e)?{kind:t,id:e}:null;if("https://www.youtube-nocookie.com"===e.origin&&!e.search){let t=/^\/embed\/([^/]+)$/.exec(e.pathname);return t?i("youtube",t[1]):null}return"https://clips.twitch.tv"===e.origin&&"/embed"===e.pathname?i("twitch-clip",e.searchParams.get("clip")):"https://player.twitch.tv"===e.origin&&"/"===e.pathname?i("twitch-video",e.searchParams.get("video")):null}(p("src")??"");if(!i)return null;return h.setAttribute("src",(o=i.kind,l=i.id,n=location.hostname,t=encodeURIComponent(l),e=encodeURIComponent(n.replace(/:\d+$/,"")),"youtube"===o?`https://www.youtube-nocookie.com/embed/${t}`:"twitch-clip"===o?`https://clips.twitch.tv/embed?clip=${t}&parent=${e}`:`https://player.twitch.tv/?video=${t}&parent=${e}&autoplay=false`)),h.setAttribute("title","youtube"===i.kind?"YouTube":"Twitch"),h.setAttribute("allowfullscreen",""),h.setAttribute("loading","lazy"),h.setAttribute("referrerpolicy","strict-origin-when-cross-origin"),h}case"A":{let t=p("href");null!==t&&!("string"!=typeof t||t.length>2e3||(t=>{for(let e=0;e<t.length;e++){let i=t.charCodeAt(e);if(i<32||127===i)return!0}return!1})(t))&&/^https?:\/\/[^\s"'<>`\\]+$/i.test(t)&&URL.canParse(t)&&""!==new URL(t).hostname&&(h.setAttribute("href",t),h.setAttribute("rel","noopener nofollow ugc"),h.setAttribute("target","_blank"));break}case"OL":{let t=p("start"),e=p("type");null!==t&&z.test(t)&&h.setAttribute("start",t),null!==e&&/^[1aAiI]$/.test(e)&&h.setAttribute("type",e)}}let c=(p("class")??"").split(/\s+/).filter(t=>s.get(e.tagName)?.has(t));for(let t of(c.length&&h.setAttribute("class",c.join(" ")),e.childNodes)){let e=a(t,r+1);e&&h.append(e)}return h},[...r.body.childNodes].map(t=>a(t,0)).filter(t=>null!==t))}}render(){let t=this.item;return t?(0,s.q)`<article>
      ${t.tags.length?(0,s.q)`<div class="tags">${t.tags.map(t=>(0,s.q)`<span class="tag">${d[t]}</span>`)}</div>`:s.$}
      <h2 class="title">${t.title}</h2>
      <p class="meta">${P.format(t.at)} · Администрация</p>
      <div class="body rich">${this.#t}</div>
      <div class="acts">
        ${this.preview?(0,s.q)`<span class="cm lk" title="Нравится">♥ ${t.likes}</span>`:(0,s.q)`<button class=${this.liked?"btn like":"btn ghost like"} type="button" aria-pressed=${this.liked?"true":"false"} ?disabled=${null===this.liked}
            @click=${()=>{this.dispatchEvent(new CustomEvent("lg-like",{bubbles:!0,composed:!0}))}}>♥ Нравится · ${t.likes}</button>`}
        <span class="cm" title="Комментарии">💬 ${t.comments}</span>
      </div>
    </article>`:s.$}}customElements.define("lg-news-article",G);let K=t=>t&&"object"==typeof t&&!Array.isArray(t)?t:{},Y=(t,e)=>"number"==typeof t&&Number.isSafeInteger(t)&&t>=e?t:null;function H(t){var e;let i=K(t),s="number"==typeof i.at&&Number.isFinite(i.at)?i.at:null;return h.D(i.id)&&null!==s&&"string"==typeof i.title?{id:i.id,title:i.title,tags:(!Array.isArray(e=i.tags)||e.some(t=>"string"!=typeof t||!Object.hasOwn(d,t))?null:Object.keys(d).filter(t=>e.includes(t)))??[],at:s,likes:Y(i.likes,0)??0,comments:Y(i.comments,0)??0}:null}let Z=t=>200===t.status?K(t.body).data:void 0;async function V(t,e,i=o.G){let s=new URLSearchParams;t&&s.set("tag",t),null!==e&&s.set("after",e);let r=await i(`/api/news${s.size?`?${s}`:""}`);if(429===r.status)return"slow";let a=K(Z(r));return Array.isArray(a.items)?{items:a.items.map(H).filter(t=>null!==t),more:!0===a.more}:"down"}async function W(t,e=o.G){let i=await e(`/api/news/${t}`);if(404===i.status)return null;if(429===i.status)return"slow";let s=Z(i),r=H(s),a=K(s);return r&&"string"==typeof a.html?{...r,html:a.html,media:"string"==typeof a.media?a.media:"",commentsOn:!0===a.commentsOn,comments1:x(a.comments1),cmore:"string"==typeof a.cmore&&a.cmore?a.cmore:null}:"down"}async function X(t,e=o.G){let i=await e(`/api/news/mine?news=${t}`),s=K(Z(i));if(200!==i.status||"boolean"!=typeof s.likes)return null;let r=null===s.mute?null:Y(s.mute,1)??!1;return{likes:s.likes,clikes:new Set(Array.isArray(s.clikes)?s.clikes.filter(h.D):[]),mute:r,reply:n.M(s.reply)}}let J="(max-width: 760px)",Q=t=>Number.parseInt(t.slice(0,8)+t.slice(9,13),16);class tt extends r.o{static properties={router:{attribute:!1},n:{attribute:!1},me:{attribute:!1},svc:{attribute:!1},_reply:{state:!0},_focus:{state:!0},_toast:{state:!0},_items:{state:!0},_more:{state:!0},_tag:{state:!0},_feed:{state:!0},_busy:{state:!0},_item:{state:!0}};static styles=[r.o.styles,s.A`
    :host { display: flex; flex-direction: column; padding: 24px 16px; }   /* height is the rest of the screen under the header (base.css); the panel goes to the bottom */
    .win { flex: 1; width: 100%; display: grid; grid-template-columns: 300px minmax(0, 1fr); align-content: start; max-width: 1240px; margin: 0 auto; background: var(--gw-pat), var(--gw-bg);
      border: var(--gw-bw) solid var(--gw-line); border-radius: var(--gw-r); box-shadow: var(--gw-sh); }
    .side { padding: 24px 18px 24px 22px; border-right: 2px dashed var(--gw-sep); min-width: 0; }
    .main { padding: 24px 28px 32px; min-width: 0; }
    /* the news itself is a sheet: --gw-sheet with its own text colors --gw-on-sheet*; empty - no sheet, the colors of the window.
       The window colors go through --n-* of the parent: a variable cannot fall back to itself */
    .win { --n-ink: var(--gw-ink); --n-mute: var(--gw-mute); --n-title: var(--gw-title); --n-line: var(--gw-line); --n-card: var(--gw-card); --n-chip: var(--gw-chip); --n-sep: var(--gw-sep); --n-soft: var(--gw-soft); }
    lg-news-article { box-sizing: border-box; padding: var(--gw-sheet-pad, 0); background: var(--gw-sheet, none); box-shadow: var(--gw-sheet-sh, none);
      --gw-ink: var(--gw-on-sheet, var(--n-ink)); --gw-mute: var(--gw-on-sheet-mute, var(--n-mute)); --gw-title: var(--gw-on-sheet, var(--n-title)); --gw-line: var(--gw-sheet-line, var(--n-line));
      --gw-card: var(--gw-sheet-card, var(--n-card)); --gw-chip: var(--gw-sheet-card, var(--n-chip)); --gw-sep: var(--gw-sheet-line, var(--n-sep)); --gw-soft: var(--gw-sheet-card, var(--n-soft)); }
    .back { display: none; }
    /* the head of the page: the style mark, the title and the labels in one row, as in the windows; only a style on the kit has it (--gw-news-top) */
    .top { display: none; }
    @media (min-width: 761px) {
      :host(:not([board])) .top { display: var(--gw-news-top, none); grid-column: 1 / -1; flex-wrap: wrap; align-items: center; gap: 8px 28px; margin: 14px 22px 0; padding-bottom: 12px; border-bottom: var(--gw-page-bd, 0); }
    }
    .top h2 { display: flex; align-items: center; gap: 12px; font-size: var(--gw-board-fs, 24px); line-height: 1; text-transform: var(--gw-hd-case, none); letter-spacing: var(--gw-board-ls, .06em); text-shadow: var(--gw-board-tsh, none); }
    .top lg-icon { flex: none; --lg-icon-size: 48px; }
    .tags { display: flex; flex-wrap: wrap; gap: 0 14px; }
    .tag { position: relative; min-height: var(--gw-bh, 44px); padding: 0 3px; cursor: pointer; border: 0; background: none; color: var(--gw-ink); font: 600 14px/1 var(--gw-tx); }
    .tag:is(:hover, [aria-pressed="true"]) { color: var(--gw-title); }
    .tag[aria-pressed="true"]::after { content: ""; position: absolute; inset: auto 2px 3px; height: 2px; background: currentColor; }
    .note { margin: 0; }
    .note + .btn { margin-top: 12px; }
    @media (max-width: 760px) {
      :host { padding: 0; }
      .win { grid-template-columns: minmax(0, 1fr); border-width: 0 0 var(--gw-bw); border-radius: 0; box-shadow: none; }
      .side { border-right: 0; padding: 16px; }
      .main { padding: 12px 16px 24px; }
      .win.art .side, .win:not(.art) .main { display: none; }
      .back { display: inline-flex; align-items: center; margin-bottom: 12px; }
    }
    :host([board]) { min-height: 0; padding: 0; }
    :host([board]) .win { min-height: 0; grid-template-rows: minmax(0, 1fr); max-width: none; border: 0; box-shadow: none; background: none; }
    :host([board]) .side, :host([board]) .main { overflow: auto; overscroll-behavior: contain; scrollbar-color: var(--gw-acc) transparent; }
    :host([board]) .side { border: var(--gw-page-bd, 0); background: var(--gw-board-side, none); padding: 16px; }
    :host([board]) .main { background: var(--gw-board-side, var(--gw-bg)); border: var(--gw-page-bd, 1px solid var(--gw-board-trim));
      box-shadow: var(--gw-board-main-sh, inset 0 0 30px rgba(0,0,0,.4)); padding: var(--gw-board-main-pad, 24px 28px 32px); }
    @media (min-width: 761px) {
      :host([board]) .win { grid-template-columns: minmax(320px, 35%) minmax(0, 1fr); gap: 12px; }
    }
    .toast { position: fixed; }
  `];#z=new a.e(this);#L=null;#B=!1;#P=new Map;#G=new Map;#K=new Set;#Y=new Set;#H=new Set;#Z=-1;#V=new Map;#W=0;#X=null;#J=!1;#o=null;#Q=null;#tt=0;#te=p.N();#ti=new Set;#ts=!1;#tr=0;#ta=null;constructor(){super(),this.router=null,this.n=null,this._items=[],this._more=!1,this._tag=null,this._feed="load",this._busy=!1,this._item=void 0,this.me=null,this.svc=null,this._reply=null,this._focus=null,this._toast=null}connectedCallback(){(super.connectedCallback(),this.#z.bg)?this.#L=this.#z.watch(t=>{t||this.#to()}):this.#to()}disconnectedCallback(){this.#L?.(),this.#L=null,this.#X?.(),this.#X=null,null!==this.#o&&(l.B.clear(this.#o),this.#o=null),super.disconnectedCallback()}#to(){this.#L?.(),this.#L=null,this.#B||(this.#B=!0,this.#tl(),null!==this.n&&this.#h(this.n))}willUpdate(t){if(t.has("svc")){this.#X?.(),this.#X=null;let t=this.svc;t&&(this.#X=t.onReply(t=>{this.#tn(t)||(this.#W++,this._reply=t)}),!t.reply||this._reply||this.#tn(t.reply)||(this._reply=t.reply))}t.has("n")&&this.#B&&(null!==this.n?this.#h(this.n):(this.#ts=!1,this.#td()))}updated(t){this.router&&t.has("n")&&t.get("n")&&null===this.n&&matchMedia(J).matches&&window.scrollTo(0,this.#tr)}async #tl(){let t=++this.#tt,e=this._tag;this._feed="load";let i=await V(e,null);if(t===this.#tt){if("down"===i||"slow"===i){this._feed=i;return}this._items=i.items,this._more=i.more,this._feed="ok",null===e&&(this.#ta=i.items[0]?.id??null),null===this.n&&null===this.#Q&&this.#td()}}#td(){null===this.#ta||matchMedia(J).matches||this.#h(this.#ta)}async #th(){let t=this._items.at(-1);if(!t||this._busy)return;let e=this.#tt;this._busy=!0;let i=await V(this._tag,t.id);if(this._busy=!1,e!==this.#tt||"down"===i||"slow"===i)return;let s=new Set(this._items.map(t=>t.id));this._items=[...this._items,...i.items.filter(t=>!s.has(t.id))],this._more=i.more}#tp(t){if(this.#K.has(t))return;if(this.#G.has(t)){if(!this.#Y.has(t)||this.#H.has(t))return;this.#H.add(t)}this.#Y.delete(t),this.#K.add(t);let e=this.#W;X(t).then(i=>{if(this.#K.delete(t),!i){this.#Y.add(t),this.#G.has(t)||this.#G.set(t,{likes:!1,clikes:new Set,mute:!1}),this.requestUpdate();return}if(this.#G.set(t,i),e===this.#W&&(this._reply=i.reply&&!this.#tn(i.reply)?i.reply:null),!1!==i.mute)for(let t of this.#G.values())t.mute=i.mute;this.requestUpdate()})}#tc(t,e){let i=this.#P.get(t);i&&this.#P.set(t,{...i,...e});let s=this._item;s&&"object"==typeof s&&s.id===t&&(this._item={...s,...e}),this._items.some(e=>e.id===t)&&(this._items=this._items.map(i=>i.id===t?{...i,...e}:i))}#c(t){this._toast=t,null!==this.#o&&l.B.clear(this.#o),this.#o=l.B.set(()=>{this.#o=null,this._toast=null},3500)}async #v(){let t=this._item;if(!t||"object"!=typeof t||this.#J)return;let e=this.#G.get(t.id);if(!e)return;this.#J=!0;let i=!e.likes,s=t.likes;e.likes=i,this.#tc(t.id,{likes:Math.max(0,s+(i?1:-1))});let r=await k("like",{news:t.id,on:i});if(this.#J=!1,r.ok){let e=r.data.likes;"number"==typeof e&&Number.isSafeInteger(e)&&e>=0&&this.#tc(t.id,{likes:e});return}e.likes=!i,this.#tc(t.id,{likes:s}),this.#c(r.error)}#tn(t){return Q(t.id)<=this.#Z}#tu(){let t=this._reply;t&&(this._reply=null,this.#W++,this.#Z=Math.max(this.#Z,Q(t.id)),this._focus={news:t.news,id:t.id,...t.root?{root:t.root}:{}},k("replies/seen",{id:t.id}),(this.#Q!==t.news||this.n!==t.news)&&this.#F(t.news))}#h(t){if(t!==this.#Q||"down"===this._item||"slow"===this._item){if(this.#Q=t,this.#tp(t),this.#P.has(t)){this.#ti.add(t),this._item=this.#P.get(t),this._item&&p._(this._item.at);return}this._item=void 0,W(t).then(e=>{"down"!==e&&"slow"!==e&&this.#P.set(t,e),this.#Q===t&&(this._item=e,e&&"object"==typeof e&&(this.#ti.add(t),p._(e.at)))})}}#F(t){let e=matchMedia(J).matches;e&&this.router&&(this.#tr=window.scrollY,this.#ts=!0),this.router||this.renderRoot.querySelector(".main")?.scrollTo(0,0),this.router?this.router.go({...this.router.route,n:t}):this.n=t,e&&this.router&&window.scrollTo(0,0)}#tm(){if(this.#ts){this.#ts=!1,history.back();return}this.router?this.router.go({...this.router.route,n:null},"replace"):this.n=null}#tg(t){this._tag=t,this._items=[],this._more=!1,this.#tl()}#tw(){let t=this._item;if(null===this.#Q)return"load"===this._feed?(0,s.q)`<p class="note mute">Загрузка…</p>`:s.$;if(void 0===t)return(0,s.q)`<p class="note mute">Загрузка…</p>`;if(null===t)return(0,s.q)`<p class="note mute">Такой новости нет - её сняли или удалили.</p>`;if("down"===t||"slow"===t)return(0,s.q)`<p class="note mute">${"slow"===t?"Слишком часто - подождите немного.":"Новость не загрузилась."}</p>
        <button class="btn ghost" type="button" @click=${()=>{null!==this.#Q&&this.#h(this.#Q)}}>Повторить</button>`;let e=this.#G.get(t.id)??null,i=this._focus;return(0,s.q)`<lg-news-article .item=${t} .media=${t.media} .liked=${e?e.likes:null} @lg-like=${()=>{this.#v()}}></lg-news-article>
      <lg-news-comments .store=${this.#V} .item=${t} .me=${this.me} .mine=${e} .jump=${i&&i.news===t.id?i:null}
        @lg-count=${t=>{this.#tc(t.detail.news,{comments:t.detail.n})}} @lg-focused=${()=>{this._focus=null}}></lg-news-comments>`}render(){let t=null!==this.n,e=t=>t.at>this.#te&&!this.#ti.has(t.id);return(0,s.q)`<section class=${t?"win art":"win"} aria-label="Новости">
      ${this.hasAttribute("board")?s.$:(0,s.q)`<header class="top"><h2><lg-icon name="x-label"></lg-icon>Новости</h2>
        <div class="tags" role="group" aria-label="Метки">${[null,...N].map(t=>(0,s.q)`<button class="tag" type="button" aria-pressed=${this._tag===t?"true":"false"}
          @click=${()=>{this._tag!==t&&this.#tg(t)}}>${t?d[t]:"Все"}</button>`)}</div></header>`}
      <div class="side">
        <lg-news-list ?board=${this.hasAttribute("board")} .items=${this._items} .tag=${this._tag} .sel=${this.#Q} .fresh=${e} .more=${this._more} .busy=${this._busy}
          .state=${this._feed} .reply=${this._reply} @lg-reply=${()=>{this.#tu()}} @lg-pick=${t=>{this.#F(t.detail.id)}} @lg-more=${()=>{this.#th()}}
          @lg-tag=${t=>{this.#tg(t.detail.tag)}} @lg-retry=${()=>{this.#tl()}}></lg-news-list>
      </div>
      <div class="main">
        ${t?(0,s.q)`<button class="btn ghost back" type="button" @click=${()=>{this.#tm()}}>← Новости</button>`:s.$}
        ${this.#tw()}
      </div>
      ${this._toast?(0,s.q)`<p class="toast bad" role="status">${this._toast}</p>`:s.$}
    </section>`}}customElements.define("lg-tab-news",tt)}}]);