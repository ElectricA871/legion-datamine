/* Global zoom lightbox: click any <img> or background-image element -> fullscreen zoom/pan.
   wheel = zoom (up to 40x), drag = pan, dblclick = fit, Esc / click bg = close. */
(() => {
  const ov = document.createElement('div');
  ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.96);z-index:99999;display:none;overflow:hidden;cursor:grab';
  const im = document.createElement('img');
  im.style.cssText = 'position:absolute;left:0;top:0;image-rendering:pixelated;transform-origin:0 0;user-select:none;-webkit-user-drag:none;max-width:none';
  const hint = document.createElement('div');
  hint.style.cssText = 'position:fixed;top:8px;left:12px;color:#aaa;font:12px Verdana,sans-serif;background:rgba(0,0,0,.7);padding:4px 10px;border-radius:6px;z-index:100000';
  hint.textContent = 'колесо — зум (до 40x) · drag — панорама · dblclick — вписать · Esc — закрыть';
  ov.appendChild(im);
  document.body.appendChild(ov);
  document.body.appendChild(hint);
  hint.style.display = 'none';
  let scale = 1, tx = 0, ty = 0, nat = { w: 1, h: 1 }, dragging = false, lx = 0, ly = 0;
  function apply() { im.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + scale + ')'; }
  function fit() {
    const vw = innerWidth, vh = innerHeight;
    let s;
    if (nat.w <= vw * 0.9 && nat.h <= vh * 0.9) {
      s = Math.min(8, Math.max(1, Math.floor(Math.min(vw / nat.w, vh / nat.h))));
    } else {
      s = Math.min(vw / nat.w, vh / nat.h, 4) * 0.95;
    }
    scale = s;
    tx = (vw - nat.w * scale) / 2; ty = (vh - nat.h * scale) / 2;
    apply();
  }
  function open(url) {
    nat = { w: 1, h: 1 };
    const t = new Image();
    t.onload = () => { nat = { w: t.naturalWidth, h: t.naturalHeight }; fit(); };
    t.src = url;
    im.src = url;
    ov.style.display = 'block';
    hint.style.display = 'block';
  }
  function close() { ov.style.display = 'none'; hint.style.display = 'none'; }
  ov.addEventListener('wheel', e => {
    e.preventDefault(); e.stopPropagation();
    const f = e.deltaY < 0 ? 1.25 : 0.8;
    const ns = Math.min(40, Math.max(0.05, scale * f));
    const px = e.clientX, py = e.clientY;
    tx = px - (px - tx) * ns / scale;
    ty = py - (py - ty) * ns / scale;
    scale = ns; apply();
  }, { passive: false });
  ov.addEventListener('mousedown', e => { dragging = true; lx = e.clientX; ly = e.clientY; ov.style.cursor = 'grabbing'; });
  window.addEventListener('mousemove', e => { if (!dragging) return; tx += e.clientX - lx; ty += e.clientY - ly; lx = e.clientX; ly = e.clientY; apply(); });
  window.addEventListener('mouseup', () => { dragging = false; ov.style.cursor = 'grab'; });
  ov.addEventListener('click', e => { if (e.target === ov) close(); });
  ov.addEventListener('dblclick', () => fit());
  window.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.addEventListener('click', e => {
    if (ov.contains(e.target)) return;
    const t = e.target;
    if (!t.closest) return;
    if (t.closest('#ovi')) return;               // gallery's own zoomable img
    const img = t.closest('img');
    if (img) { open(img.src); e.preventDefault(); e.stopPropagation(); return; }
    const bgEl = t.closest('[style*="background-image"]');
    if (bgEl) {
      if (t.closest('.card')) return;   // monster cards: click opens sheet overlay instead
      const m = (bgEl.style.backgroundImage || '').match(/url\(("|')?(.+?)\1?\)/);
      if (m) { open(m[2]); e.preventDefault(); e.stopPropagation(); }
    }
  }, true);
})();