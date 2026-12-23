import { flecha, alcance, pasoGrilla } from './util.js';
// Plano 2D en canvas: vectores arrastrables, rectas, curvas implícitas. Paso de la grilla al arrastrar: 0,5.
export function graf2d(host, cfg, estado, op = {}) {
  const cv = document.createElement('canvas'); cv.className = 'g-lienzo'; host.append(cv);
  const c = cv.getContext('2d'), claves = Object.keys(cfg.drag || {}), cen = cfg.c || [0, 0], paso = cfg.paso || 0.5;
  let W, Hh, esc, sel = null, activo = claves[0], vista = cfg.view || 5;
  if (claves.length && !op.fijo) { cv.tabIndex = 0; cv.setAttribute('aria-label', 'Gráfico interactivo. Flechas para mover el punto, Enter para cambiar de punto.'); cv.classList.add('movible'); }
  else { cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', cfg.alt || 'Gráfico en el plano'); }
  const X = p => [W / 2 + (p[0] - cen[0]) * esc, Hh / 2 - (p[1] - cen[1]) * esc];
  const inv = (x, y) => [(x - W / 2) / esc + cen[0], (Hh / 2 - y) / esc + cen[1]];
  const css = n => getComputedStyle(host).getPropertyValue('--' + n).trim();
  function medir() {
    W = host.clientWidth || 480; Hh = Math.min(cfg.alto || 400, Math.max(270, W * 0.7)); const r = devicePixelRatio || 1;
    cv.width = W * r; cv.height = Hh * r; cv.style.height = Hh + 'px'; c.setTransform(r, 0, 0, r, 0, 0); esc = Math.min(W, Hh) / 2 / vista;
  }
  function linea(a, b, col, w = 2, gui) { c.strokeStyle = col; c.lineWidth = w; c.setLineDash(gui ? [6, 5] : []); c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); c.setLineDash([]); }
  function rotulo(t, x, y, col) {
    if (!t) return; c.font = '600 16px "Zilla Slab", serif'; const w = c.measureText(t).width;
    x = Math.min(W - w - 6, Math.max(6, x)); y = Math.min(Hh - 8, Math.max(16, y));
    c.lineJoin = 'round'; c.lineWidth = 5; c.strokeStyle = css('fondo-g'); c.strokeText(t, x, y); c.fillStyle = col; c.fillText(t, x, y);
  }
  function dibujar() {
    const figuras = cfg.items(estado);
    if (cfg.f) { const v = alcance(figuras, cfg.view || 5, cen); if (v !== vista && !sel) { vista = v; esc = Math.min(W, Hh) / 2 / vista; } }
    c.clearRect(0, 0, W, Hh); c.fillStyle = css('fondo-g'); c.fillRect(0, 0, W, Hh);
    const [x0, y1] = inv(0, 0), [x1, y0] = inv(W, Hh), pg = pasoGrilla(26 / esc);
    c.font = '12px "Atkinson Hyperlegible", sans-serif';
    for (let i = Math.ceil(x0 / pg) * pg; i <= x1; i += pg) linea(X([i, y0]), X([i, y1]), css(i ? 'grilla' : 'eje'), i ? 1 : 1.6);
    for (let i = Math.ceil(y0 / pg) * pg; i <= y1; i += pg) linea(X([x0, i]), X([x1, i]), css(i ? 'grilla' : 'eje'), i ? 1 : 1.6);
    c.fillStyle = css('tenue');
    for (let i = Math.ceil(x0 / pg) * pg; i <= x1; i += pg) if (i) { const [a, b] = X([i, 0]); c.textAlign = 'center'; c.fillText(i, a, Math.min(Hh - 4, Math.max(12, b + 14))); }
    for (let i = Math.ceil(y0 / pg) * pg; i <= y1; i += pg) if (i) { const [a, b] = X([0, i]); c.textAlign = 'right'; c.fillText(i, Math.min(W - 4, Math.max(20, a - 6)), b + 4); }
    c.textAlign = 'left';
    const rot = [], lejos = Math.max(60, vista * 6);
    for (const it of figuras) {
      if (!it) continue; const col = css('c-' + it.col);
      if (it.k === 'Re') { for (let i = -14; i <= 14; i++) for (const [a, b] of [[it.u, it.v], [it.v, it.u]]) linea(X([a[0] * i - b[0] * lejos, a[1] * i - b[1] * lejos]), X([a[0] * i + b[0] * lejos, a[1] * i + b[1] * lejos]), col + '55', 1); }
      if (it.k === 'Po') { c.beginPath(); it.pts.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...X(p))); c.closePath(); c.fillStyle = col + '33'; c.fill(); c.strokeStyle = col; c.lineWidth = 1.5; c.stroke(); }
      if (it.k === 'S') linea(X(it.a), X(it.b), col, 1.8, it.gui);
      if (it.k === 'L') {
        const n = Math.hypot(...it.d) || 1, d = it.d.map(x => x / n); linea(X([it.p[0] - d[0] * lejos, it.p[1] - d[1] * lejos]), X([it.p[0] + d[0] * lejos, it.p[1] + d[1] * lejos]), col, 2, it.gui);
        const t = vista * 0.75, q = X([it.p[0] + d[0] * t, it.p[1] + d[1] * t]); rot.push([it.lab, q[0] + 8, q[1] + 18, col]);
      }
      if (it.k === 'F') { c.strokeStyle = col; c.lineWidth = 2.4; c.beginPath(); for (let i = 0; i <= W; i += 2) { const x = inv(i, 0)[0], q = X([x, it.f(x)]); c[i ? 'lineTo' : 'moveTo'](q[0], Math.max(-999, Math.min(Hh + 999, q[1]))); } c.stroke(); }
      if (it.k === 'Im') implicita(it.f, col);
      if (it.k === 'V') {
        const o = it.des || [0, 0], fin = [o[0] + it.v[0], o[1] + it.v[1]], a = X(o), b = X(fin); flecha(c, a, b, col);
        const n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; rot.push([it.lab, b[0] + (b[0] - a[0]) / n * 14 - 4, b[1] + (b[1] - a[1]) / n * 14 + 5, col]);
      }
      if (it.k === 'P') { const q = X(it.p); c.fillStyle = col; c.beginPath(); c.arc(...q, 5, 0, 7); c.fill(); rot.push([it.lab, q[0] + 9, q[1] - 8, col]); }
    }
    if (!op.fijo) for (const k of claves) { const q = X(estado[k]); c.beginPath(); c.arc(...q, 11, 0, 7); c.strokeStyle = css(k === sel ? 'tinta' : 'tenue'); c.lineWidth = k === activo && document.activeElement === cv ? 3 : 1.5; c.setLineDash([3, 3]); c.stroke(); c.setLineDash([]); }
    rot.forEach(r => rotulo(...r));
  }
  function implicita(f, col) { // cuadrados marchantes
    const n = Math.round(W / 5), m = Math.round(Hh / 5), w = W / n, h = Hh / m; c.strokeStyle = col; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath();
    const fila = j => Array.from({ length: n + 1 }, (_, i) => f(...inv(i * w, j * h))); let arr = fila(0);
    for (let j = 0; j < m; j++) {
      const aba = fila(j + 1);
      for (let i = 0; i < n; i++) {
        const v = [arr[i], arr[i + 1], aba[i + 1], aba[i]], q = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]], cor = [];
        for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; if ((v[k] > 0) !== (v[l] > 0)) { const t = v[k] / (v[k] - v[l]); cor.push([(q[k][0] + t * (q[l][0] - q[k][0])) * w, (q[k][1] + t * (q[l][1] - q[k][1])) * h]); } }
        for (let k = 0; k + 1 < cor.length; k += 2) { c.moveTo(...cor[k]); c.lineTo(...cor[k + 1]); }
      }
      arr = aba;
    }
    c.stroke();
  }
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const mover = (k, p) => { const lim = (i, s) => Math.round((Math.max(cen[i] - s, Math.min(cen[i] + s, p[i]))) / paso) * paso; const v = vista; estado[k] = [lim(0, v * Math.max(1, W / Hh) - .5), lim(1, v - .3)]; op.cambio?.(k); };
  if (claves.length && !op.fijo) {
    const cual = q => claves.map(k => [k, Math.hypot(X(estado[k])[0] - q[0], X(estado[k])[1] - q[1])]).sort((a, b) => a[1] - b[1])[0];
    cv.addEventListener('pointerdown', e => { const [k, d] = cual(pos(e)); if (d < 34) { sel = activo = k; cv.setPointerCapture(e.pointerId); cv.focus({ preventScroll: true }); e.preventDefault(); dibujar(); } });
    cv.addEventListener('pointermove', e => { const q = pos(e); if (sel) { mover(sel, inv(...q)); } else cv.style.cursor = cual(q)[1] < 34 ? 'grab' : 'default'; });
    const suelta = () => { sel = null; dibujar(); }; cv.addEventListener('pointerup', suelta); cv.addEventListener('pointercancel', suelta);
    // sólo se bloquea el desplazamiento táctil cuando el dedo cae sobre un punto
    cv.addEventListener('touchstart', e => { const t = e.touches[0]; if (cual(pos(t))[1] < 34) e.preventDefault(); }, { passive: false });
    cv.addEventListener('keydown', e => {
      const d = { ArrowLeft: [-paso, 0], ArrowRight: [paso, 0], ArrowUp: [0, paso], ArrowDown: [0, -paso] }[e.key];
      if (d) { e.preventDefault(); e.stopPropagation(); mover(activo, [estado[activo][0] + d[0], estado[activo][1] + d[1]]); }
      if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); activo = claves[(claves.indexOf(activo) + 1) % claves.length]; dibujar(); }
    });
    cv.addEventListener('focus', dibujar); cv.addEventListener('blur', dibujar);
  }
  const ro = new ResizeObserver(() => { if (host.clientWidth !== W) { medir(); dibujar(); } }); medir(); dibujar(); ro.observe(host);
  document.fonts?.ready.then(() => cv.isConnected && dibujar());
  return { dibujar, cerrar() { ro.disconnect(); } };
}
