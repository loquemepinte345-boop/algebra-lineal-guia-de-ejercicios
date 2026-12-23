import katex from 'katex';
import { analizar, valor, igual } from './mates.js';
import { correcta, filas } from './respuesta.js';
import { graf2d } from './graf2d.js';
import { graf3d } from './graf3d.js';
import { CAPS, NIVELES } from './contenido.js';
import { aHtml } from './tex.js';
import { limpia } from './util.js';
import './estilos.css';

const tex = h => aHtml(h, katex), $ = (s, r = document) => r.querySelector(s), app = $('#app');
const APROBAR = 0.7;

/* ---------- progreso ---------- */
const CLAVE = 'algebra-lineal-progreso'; let guardaOk = true;
const vacio = () => ({ v: 1, ej: {}, teo: {}, ult: null, tema: null });
let prog = vacio();
try { const g = JSON.parse(localStorage.getItem(CLAVE)); if (g && g.ej) prog = { ...vacio(), ...g }; localStorage.setItem(CLAVE + '-t', '1'); } catch { guardaOk = false; }
function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(prog)); } catch { guardaOk = false; } }
addEventListener('storage', e => { if (e.key === CLAVE && e.newValue) { prog = { ...vacio(), ...JSON.parse(e.newValue) }; if (!location.hash.includes('/p/')) ruta(); } });
const reg = (n, i) => prog.ej[`${n.clave}.${i + 1}`];
function estadoNivel(n) { const t = n.ej.length, h = n.ej.filter((_, i) => reg(n, i)).length, b = n.ej.filter((_, i) => reg(n, i)?.ok).length; return { t, h, b, pct: b / t, listo: b / t >= APROBAR }; }

/* ---------- gráficos ---------- */
let vivos = [];
function soltar() { vivos.forEach(g => g.cerrar()); vivos = []; }
// Gráfico vivo: cfg.f(r, s) dibuja a partir de la respuesta r que se está escribiendo o eligiendo.
const AVISO_VF = { true: '<b>Elegiste verdadero:</b> tiene que cumplirse siempre. Buscá un caso que falle.', false: '<b>Elegiste falso:</b> alcanza con un caso que falle. Intentá encontrarlo.' };
function vivo(c, vf) {
  if (!c.f) return c;
  const explora = vf && (c.drag || c.sl), i = s => [explora && AVISO_VF[s.r], c.i?.(s.r, s)].filter(Boolean).join('<br>');
  return { ...c, items: s => limpia(c.f(s.r, s)), info: c.i || explora ? i : null, alto: 340 };
}
function montarG(host, cfg0, op = {}) {
  const cfg = vivo(cfg0, op.vf);
  const est = structuredClone({ ...cfg.drag, ...op.estado }), caja = document.createElement('figure'); caja.className = 'g'; if (cfg.f) est.r = op.r;
  for (const k in cfg.sl || {}) est[k] = cfg.sl[k][2];
  caja.innerHTML = `<div class="g-host"></div>`; host.append(caja); const h = caja.firstChild; let g;
  const ctrl = document.createElement('div'); ctrl.className = 'g-ctrl';
  if (cfg.d === 3) ctrl.innerHTML = `<div class="g-zoom"><span class="g-ayuda">Arrastrá para girar</span><button type="button" data-z="1.2" aria-label="Alejar">−</button><button type="button" data-z=".83" aria-label="Acercar">+</button></div>`;
  else if (cfg.drag && !op.fijo) ctrl.innerHTML = `<span class="g-ayuda">Arrastrá los puntos con círculo punteado</span>`;
  for (const [k, [a, b, v, p, nom]] of Object.entries(cfg.sl || {})) {
    const l = document.createElement('label'); l.className = 'g-sl'; const txt = x => `${tex(`$${nom || k}$`)}<output>${String(x).replace('.', ',')}</output>`;
    l.innerHTML = `<span>${txt(v)}</span><input type="range" min="${a}" max="${b}" step="${p || .5}" value="${v}">`;
    l.lastChild.oninput = e => { est[k] = +e.target.value; l.firstChild.innerHTML = txt(est[k]); act(); }; ctrl.append(l);
  }
  if (cfg.f && !op.fijo) ctrl.insertAdjacentHTML('afterbegin', '<span class="g-vivo">Cambia con tu respuesta</span>');
  const info = document.createElement('div'); info.className = 'g-info'; info.setAttribute('aria-live', 'polite');
  if (ctrl.childNodes.length) caja.append(ctrl); if (cfg.info) caja.append(info);
  if (cfg.pie) { const p = document.createElement('figcaption'); p.innerHTML = tex(cfg.pie); caja.append(p); }
  const act = () => { g?.dibujar(); if (cfg.info) info.innerHTML = tex(cfg.info(est)); op.cambio?.(est); };
  const crear = () => { g = cfg.d === 3 ? graf3d(h, cfg, est) : graf2d(h, cfg, est, { fijo: op.fijo, cambio: act }); reg.g = g; };
  const reg = { cerrar() { io?.disconnect(); g?.cerrar(); }, tema() { g?.tema ? g.tema() : g?.dibujar(); } }; let io;
  // el 3D se crea recién al acercarse a la pantalla
  if (cfg.d === 3) { h.style.minHeight = '290px'; io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); crear(); } }, { rootMargin: '300px' }); io.observe(h); } else crear();
  ctrl.addEventListener('click', e => { const z = e.target.dataset.z; if (z) g?.acercar?.(+z); });
  if (cfg.info) info.innerHTML = tex(cfg.info(est)); vivos.push(reg); return { est, act };
}

/* ---------- tema ---------- */
function tema() { const t = prog.tema || (matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro'); document.documentElement.dataset.tema = t; vivos.forEach(g => g.tema()); return t; }
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { const b = $('#b-tema'), t = tema(); if (b) b.textContent = t === 'oscuro' ? 'Modo claro' : 'Modo oscuro'; });

/* ---------- vistas ---------- */
const enlace = (n, s) => `#/n/${n.clave}/${s}`;
function cabecera(n) {
  const b = NIVELES.reduce((s, x) => s + estadoNivel(x).b, 0), t = NIVELES.reduce((s, x) => s + x.ej.length, 0);
  $('#barra').innerHTML = `<a class="marca" href="#/">Álgebra Lineal</a>${n ? `<a class="volver" href="#/">Todos los niveles</a>` : ''}
    <div class="total" title="Ejercicios correctos"><span>${b} de ${t}</span><i style="--p:${b / t}"></i></div>
    <button type="button" id="b-tema">${tema() === 'oscuro' ? 'Modo claro' : 'Modo oscuro'}</button>`;
  $('#b-tema').onclick = () => { prog.tema = tema() === 'oscuro' ? 'claro' : 'oscuro'; guardar(); cabecera(n); };
}
function siguiente() { return NIVELES.find(n => !estadoNivel(n).listo) || null; }
function mapa() {
  const pts = NIVELES.map((n, k) => { const i = k * 26 / (NIVELES.length - 1); return [30 + i * 31.5, 150 + 78 * Math.sin(i * .62) * (1 - i / 60) - i * 1.6]; }), sig = siguiente();
  let s = ''; for (let i = 0; i < 30; i++) s += `<path class="m-g" d="M${i * 31.5} 0V260"/>`; for (let i = 0; i < 9; i++) s += `<path class="m-g" d="M0 ${i * 31.5}H880"/>`;
  NIVELES.forEach((n, i) => { const e = estadoNivel(n), a = i ? pts[i - 1] : [4, 246], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], f = [b[0] - u[0] * 3, b[1] - u[1] * 3]; const p = (x, y) => `${(f[0] - u[0] * x - u[1] * y).toFixed(1)} ${(f[1] - u[1] * x + u[0] * y).toFixed(1)}`;
    s += `<g class="m-v ${e.listo ? 'si' : ''}" style="color:var(--c-${n.cap.col})"><path class="m-l" d="M${a}L${p(7, 0)}"/><path class="m-p" d="M${p(0, 0)}L${p(9, 4)}L${p(9, -4)}Z"/></g>`; if (n === sig) s += `<circle class="m-s" cx="${b[0]}" cy="${b[1]}" r="9"/>`; });
  return `<svg class="mapa" viewBox="0 0 880 252" aria-hidden="true">${s}</svg>`;
}
function inicio() {
  cabecera(); document.title = 'Álgebra Lineal, práctica por niveles'; const sig = siguiente(), listos = NIVELES.filter(n => estadoNivel(n).listo).length, empezo = Object.keys(prog.ej).length || prog.ult;
  app.innerHTML = `<section class="hero">${mapa()}<div class="hero-t"><h1>Álgebra Lineal, un vector a la vez</h1>
    <p>${NIVELES.length} niveles con la teoría y los ejercicios de los apuntes y del libro de la cátedra (UNC), de lo más simple a lo más complejo. Cada nivel superado agrega un vector al recorrido.</p>
    <p class="hero-b">${prog.ult && empezo ? `<a class="btn" href="${prog.ult}">Seguir donde quedé</a>` : `<a class="btn" href="${enlace(NIVELES[0], 't')}">Empezar por el nivel 1</a>`}<span>${listos ? `${listos} ${listos === 1 ? 'nivel superado' : 'niveles superados'}.` : `Un nivel se supera con ${Math.round(APROBAR * 100)}&nbsp;% de respuestas correctas.`}${sig && listos ? ` Próximo: ${sig.id}. ${sig.t}.` : ''}</span></p></div></section>
    ${guardaOk ? '' : '<p class="aviso">El navegador está bloqueando el guardado, así que el progreso se perdería al cerrar. Salí del modo incógnito o usá «Descargar copia».</p>'}
    ${CAPS.map(c => `<section class="cap" style="--acento:var(--c-${c.col})"><h2><small>${c.et || `Capítulo ${c.n} del libro`}</small>${c.t}</h2><ol>${c.niveles.map(n => { const e = estadoNivel(n); return `<li><a href="${enlace(n, prog.teo[n.clave] || e.h ? 'p' : 't')}" class="${e.listo ? 'listo' : ''}"><b class="aro" style="--p:${e.pct}"><span>${n.id}</span></b><span class="nom">${n.t}<small>${e.h ? `${e.b} de ${e.t} correctos` : `${e.t} ejercicios`}</small></span></a></li>`; }).join('')}</ol></section>`).join('')}
    <section class="copia"><h2>Tu progreso</h2><p>Se guarda solo, en este navegador, después de cada respuesta. Para pasarlo a otra computadora o tener un respaldo, descargá una copia.</p>
    <p><button class="btn sec" id="exp">Descargar copia</button><button class="btn sec" id="imp">Cargar copia</button><button class="btn sec" id="bor">Borrar progreso</button><input type="file" id="arch" accept=".json,application/json" hidden></p><p id="msj" role="status"></p></section>
    <footer>Basado en «Álgebra Lineal: Teoría y Práctica», Elizabeth Vera de Payer y Magdalena Dimitroff, FCEFyN, Universidad Nacional de Córdoba, 2023; en los apuntes y guías 2025 de Vectores, Recta y Plano, y Sistemas y Matrices, de Magdalena Dimitroff y Claudia Egea; y en material de Adolfo Vignoli y Enrique Cabrera. Obras bajo licencia CC BY-SA 2.5 AR; este material adaptado se comparte con la misma licencia.</footer>`;
  $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(prog)], { type: 'application/json' })); a.download = 'progreso-algebra.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  $('#imp').onclick = () => $('#arch').click();
  $('#arch').onchange = async e => { try { const d = JSON.parse(await e.target.files[0].text()); if (!d || typeof d.ej !== 'object') throw 0; prog = { ...vacio(), ...d }; guardar(); inicio(); $('#msj').textContent = 'Copia cargada.'; } catch { $('#msj').textContent = 'Ese archivo no es una copia de progreso. Elegí un progreso-algebra.json descargado desde esta página.'; } };
  let seguro = false; $('#bor').onclick = e => { if (!seguro) { seguro = true; e.target.textContent = 'Tocá otra vez para borrar todo'; e.target.classList.add('peligro'); return; } const t = prog.tema; prog = { ...vacio(), tema: t }; guardar(); inicio(); };
}
function marcoNivel(n, act) {
  cabecera(n); document.title = `${n.id}. ${n.t}`; const e = estadoNivel(n);
  app.innerHTML = `<div class="nivel" style="--acento:var(--c-${n.cap.col})"><header class="n-cab"><p>${n.cap.et || `Capítulo ${n.cap.n}`}: ${n.cap.t}</p><h1><span>${n.id}</span>${n.t}</h1>
    <nav aria-label="Partes del nivel">${[['t', 'Teoría'], ['p', `Práctica`], ['r', 'Resultados']].map(([k, t]) => `<a href="${enlace(n, k)}" ${k === act ? 'aria-current="page"' : ''}>${t}${k === 'p' ? ` <small>${e.b}/${e.t}</small>` : ''}</a>`).join('')}</nav></header><div id="cont"></div></div>`;
  return $('#cont');
}
function teoria(n) {
  const c = marcoNivel(n, 't'), nombres = { def: 'Definición', teo: 'Teorema', eje: 'Ejemplo' };
  c.className = 'teoria'; c.insertAdjacentHTML('beforeend', `<p class="ref">${n.cap.et ? 'En los apuntes' : 'En el libro'}: ${n.ref}</p>`);
  for (const b of n.teoria) {
    if (b.k === 'g') { montarG(c, b); continue; } const d = document.createElement(b.k === 'h' ? 'h2' : 'div');
    if (b.k === 'h') d.innerHTML = tex(b.h); else { d.className = 'b-' + b.k; d.innerHTML = (nombres[b.k] ? `<h3><small>${nombres[b.k]}</small>${tex(b.t)}</h3>` : '') + (b.k === 'obs' ? '<strong>Ojo.</strong> ' : '') + tex(b.h); } c.append(d);
  }
  c.insertAdjacentHTML('beforeend', `<p class="fin"><a class="btn" id="ir" href="${enlace(n, 'p')}">Ir a los ${n.ej.length} ejercicios</a></p>`);
  $('#ir').onclick = () => { prog.teo[n.clave] = true; guardar(); };
}

/* ---------- ejercicios ---------- */
const TIPO = { vf: 'Verdadero o falso', mc: 'Elegí una opción', mu: 'Marcá todas las correctas', nu: 'Completá', ve: 'Completá el vector', ma: 'Completá la matriz', gr: 'Resolvé en el gráfico' };
const orden = (e, id) => { let s = [...id].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7); return e.op.map((_, i) => [(s = Math.imul(s ^ s >>> 13, 1540483477) + i | 0), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]); };
export const bien = e => e.tipo === 'nu' ? e.campos.map(c => valor(c[1])) : e.tipo === 've' ? e.r.map(valor) : e.tipo === 'ma' ? e.r.map(f => f.map(valor)) : e.r;
function evaluarResp(e, resp) { // → {ok, celdas}
  if (e.tipo === 'vf' || e.tipo === 'mc') return { ok: resp === e.r };
  if (e.tipo === 'mu') return { ok: resp.length === e.r.length && e.r.every(i => resp.includes(i)) };
  if (e.tipo === 'gr') return { ok: !!e.ok(resp) };
  const f = e.tipo === 'nu' ? [e.campos.map(c => c[1])] : filas(e);
  if (e.ok) { const M = resp.map(r => r.map(valor)); let ok = false; try { ok = !!e.ok(e.tipo === 'ma' ? M : M.flat()); } catch { } return { ok }; }
  const celdas = f.map((r, i) => r.map((x, j) => igual(resp[i][j], x))); return { ok: celdas.flat().every(Boolean), celdas };
}
function practica(n, i) {
  const c = marcoNivel(n, 'p'), e = n.ej[i], id = `${n.clave}.${i + 1}`; let previo = reg(n, i), est = null, hecho = false; c.className = 'practica';
  const casilla = (f, k, l) => `<input class="cel" inputmode="text" autocomplete="off" spellcheck="false" data-f="${f}" data-c="${k}" aria-label="${l}">`;
  let cuerpo = '';
  if (e.tipo === 'vf') cuerpo = `<div class="ops vf">${[true, false].map(v => `<button type="button" class="op" data-v="${v}" aria-pressed="false">${v ? 'Verdadero' : 'Falso'}</button>`).join('')}</div>`;
  if (e.tipo === 'mc' || e.tipo === 'mu') cuerpo = `<div class="ops ${e.tipo}">${orden(e, id).map(k => `<button type="button" class="op" data-v="${k}" aria-pressed="false"><span>${tex(e.op[k])}</span></button>`).join('')}</div>`;
  if (e.tipo === 'nu') cuerpo = `<div class="campos">${e.campos.map(([l], k) => `<label>${tex(`$${l}$`)}${casilla(0, k, 'Casilla ' + (k + 1))}</label>`).join('')}</div>`;
  if (e.tipo === 've' && !e.col) cuerpo = `<div class="mat">${tex(e.pre || '')}<span class="tupla">(${e.r.map((_, k) => casilla(0, k, `Componente ${k + 1}`)).join('<i>,</i>')})</span></div>`;
  if (e.tipo === 'ma' || e.col) { const f = filas(e); cuerpo = `<div class="mat">${tex(e.pre || '')}<div class="corch" style="--n:${f[0].length}">${f.map((r, a) => r.map((_, b) => casilla(a, b, `Fila ${a + 1}, columna ${b + 1}`)).join('')).join('')}</div></div>`; }
  c.innerHTML = `<nav class="puntos" aria-label="Ejercicios">${n.ej.map((_, k) => { const r = reg(n, k); return `<a href="${enlace(n, 'p')}/${k + 1}" class="${r ? (r.ok ? 'si' : 'no') : ''}" ${k === i ? 'aria-current="step"' : ''} aria-label="Ejercicio ${k + 1}${r ? (r.ok ? ', correcto' : ', incorrecto') : ''}">${k + 1}</a>`; }).join('')}</nav>
    <article class="ej${e.w || e.g ? ' con-g' : ''}"><p class="ej-t"><b>${TIPO[e.tipo]}</b>${e.f ? `<span>${e.f}</span>` : ''}</p><div class="q">${tex(e.q)}</div><div id="gq"></div>${cuerpo}
    ${['nu', 've', 'ma'].includes(e.tipo) ? '<p class="ayuda">Podés escribir fracciones y raíces: <code>-3/4</code>, <code>0,75</code>, <code>2/sqrt(5)</code>.</p>' : ''}
    <p class="falta" role="alert"></p><div class="acc"></div><div id="sol" aria-live="polite"></div></article>`;
  const cel = [...c.querySelectorAll('.cel')], ops = [...c.querySelectorAll('.op')], acc = $('.acc', c), falta = $('.falta', c), gq = $('#gq');
  if (e.g && !e.w) { const r = e.tipo === 'gr' ? previo?.resp : null; est = montarG(gq, e.g, e.tipo === 'gr' ? { estado: r || undefined } : {}).est; }
  let vv = null; const refresca = () => { if (vv) { vv.est.r = ahora(); vv.act(); } };
  let sel = e.tipo === 'mu' ? [] : null; const pinta = () => ops.forEach(o => { const v = JSON.parse(o.dataset.v); o.setAttribute('aria-pressed', e.tipo === 'mu' ? sel.includes(v) : sel === v); });
  ops.forEach(o => o.onclick = () => { if (hecho) return; const v = JSON.parse(o.dataset.v); if (e.tipo === 'mu') sel = sel.includes(v) ? sel.filter(x => x !== v) : [...sel, v]; else sel = v; falta.textContent = ''; pinta(); refresca(); });
  // respuesta parcial para el gráfico: lo que falta queda en NaN; en una fila empezada cuenta como 0
  const ahora = () => {
    if (ops.length) return e.tipo === 'mu' ? [...sel] : sel;
    const M = []; cel.forEach(x => (M[x.dataset.f] ??= [])[x.dataset.c] = x.value.trim() ? valor(x.value) : null);
    if (e.tipo === 'nu') return M[0].map(x => x ?? NaN);
    if (e.tipo === 've') { const v = M.flat(), al = v.some(x => x !== null); return v.map(x => x ?? (al ? 0 : NaN)); }
    return M.map(f => { const al = f.some(x => x !== null); return f.map(x => x ?? (al ? 0 : NaN)); });
  };
  const leer = () => {
    if (ops.length) { if (e.tipo === 'mu' ? !sel.length : sel === null) { falta.textContent = 'Elegí una respuesta antes de comprobar.'; return null; } return sel; }
    if (e.tipo === 'gr') return Object.fromEntries(Object.keys(e.g.drag).map(k => [k, est[k]]));
    for (const x of cel) { x.classList.remove('mal'); if (!x.value.trim()) { falta.textContent = 'Falta completar una casilla.'; x.focus(); return null; } if (Number.isNaN(valor(x.value))) { falta.textContent = `No pude leer «${x.value}». Escribí un número, una fracción como 3/4 o una raíz como sqrt(2).`; x.focus(); return null; } }
    const M = []; cel.forEach(x => (M[x.dataset.f] ??= [])[x.dataset.c] = x.value.trim()); return M;
  };
  function comprobar() {
    const resp = leer(); if (resp === null) return; const r = evaluarResp(e, resp);
    prog.ej[id] = { ok: r.ok, resp: structuredClone(resp), n: (previo?.n || 0) + 1, t: Date.now() }; previo = prog.ej[id]; prog.teo[n.clave] = true; guardar(); mostrar(r); cabecera(n);
    const p = c.querySelectorAll('.puntos a')[i]; p.className = r.ok ? 'si' : 'no'; $('.n-cab nav small').textContent = `${estadoNivel(n).b}/${n.ej.length}`;
    $('#sol').scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function mostrar(r) {
    hecho = true; falta.textContent = '';
    ops.forEach(o => { const v = JSON.parse(o.dataset.v), b = e.tipo === 'mu' ? e.r.includes(v) : v === e.r, m = o.getAttribute('aria-pressed') === 'true'; o.classList.toggle('bien', b); o.classList.toggle('mal', m && !b); });
    cel.forEach(x => { x.readOnly = true; const b = r.celdas ? r.celdas[x.dataset.f][x.dataset.c] : r.ok; x.classList.add(b ? 'bien' : 'mal'); });
    const ult = i === n.ej.length - 1;
    acc.innerHTML = `<a class="btn" href="${ult ? enlace(n, 'r') : `${enlace(n, 'p')}/${i + 2}`}">${ult ? 'Ver resultados' : 'Siguiente'}</a><button type="button" class="btn sec">Rehacer</button>`;
    $('button', acc).onclick = () => { delete prog.ej[id]; guardar(); ruta(); };
    $('#sol').innerHTML = `<div class="sol ${r.ok ? 'si' : 'no'}"><h3>${r.ok ? 'Correcto' : 'No es correcto'}</h3><div class="rc"><span>${e.ok && !['gr'].includes(e.tipo) ? 'Una respuesta posible:' : 'Respuesta correcta:'}</span> <div>${tex(correcta(e))}</div></div><div class="exp">${tex(e.sol)}</div><div id="gs"></div></div>`;
    if (e.tipo === 'gr') montarG($('#gs'), e.g, { estado: e.rs, fijo: true }); if (e.gs) montarG($('#gs'), e.gs);
    else if (e.w && !r.ok) { $('#gs').insertAdjacentHTML('beforeend', '<p class="g-tit">El gráfico con la respuesta correcta:</p>'); montarG($('#gs'), e.w, { r: bien(e), vf: false, fijo: true }); }
    if (e.tipo === 'gr') gq.inert = true;
  }
  function inicial() {
    hecho = false; acc.innerHTML = `<button type="button" class="btn">Comprobar</button>${e.p ? '<button type="button" class="btn sec">Pista</button>' : ''}<a class="saltar" href="${enlace(n, i + 1 < n.ej.length ? `p/${i + 2}` : 'r')}">Saltar</a>`;
    const [b, p] = acc.querySelectorAll('button'); b.onclick = comprobar; if (p) p.onclick = () => { p.outerHTML = `<p class="pista">${tex(e.p)}</p>`; };
  }
  cel.forEach(x => x.addEventListener('input', refresca));
  cel.forEach((x, k) => x.addEventListener('keydown', ev => {
    if (ev.key === 'Enter' && !hecho) { ev.preventDefault(); const s = cel.slice(k + 1).find(y => !y.value.trim()); s ? s.focus() : comprobar(); }
    const m = { ArrowUp: [-1, 0], ArrowDown: [1, 0] }[ev.key]; if (m) { const y = cel.find(z => +z.dataset.f === +x.dataset.f + m[0] && z.dataset.c === x.dataset.c); if (y) { ev.preventDefault(); y.focus(); } }
  }));
  if (previo) { if (ops.length) { sel = previo.resp; pinta(); } else cel.forEach(x => x.value = previo.resp?.[x.dataset.f]?.[x.dataset.c] ?? ''); mostrar(evaluarResp(e, previo.resp)); } else { inicial(); }
  if (e.w) vv = montarG(gq, e.w, { r: ahora(), vf: e.tipo === 'vf' });
}
function resultados(n) {
  const c = marcoNivel(n, 'r'), s = estadoNivel(n), k = NIVELES.indexOf(n), sig = NIVELES[k + 1], mal = n.ej.findIndex((_, i) => reg(n, i) && !reg(n, i).ok), falta = n.ej.findIndex((_, i) => !reg(n, i)); c.className = 'result';
  const texto = s.h === 0 ? 'Todavía no hiciste ejercicios de este nivel.' : s.listo ? 'Nivel superado.' : s.h < s.t ? `Te quedan ${s.t - s.h} por responder.` : `Para superarlo necesitás ${Math.ceil(APROBAR * s.t)} correctas.`;
  const b = []; if (falta >= 0) b.push([`Continuar con el ejercicio ${falta + 1}`, `${enlace(n, 'p')}/${falta + 1}`]); if (mal >= 0) b.push([`Revisar el ejercicio ${mal + 1}`, `${enlace(n, 'p')}/${mal + 1}`]); if (sig) b.push([`Nivel ${sig.id}: ${sig.t}`, enlace(sig, 't')]); if (s.listo && sig) b.unshift(b.pop());
  c.innerHTML = `<div class="nota"><b class="aro g" style="--p:${s.pct}"><span>${s.b}<small>de ${s.t}</small></span></b><div><h2>${texto}</h2><p class="acc">${b.slice(0, 3).map((x, i) => `<a class="btn ${i ? 'sec' : ''}" href="${x[1]}">${x[0]}</a>`).join('')}</p></div></div>
    <ol class="lista">${n.ej.map((e, i) => { const r = reg(n, i); return `<li class="${r ? (r.ok ? 'si' : 'no') : ''}"><a href="${enlace(n, 'p')}/${i + 1}">Ejercicio ${i + 1}</a><em>${r ? (r.ok ? 'Correcto' : 'Incorrecto') : 'Sin responder'}</em><div class="q">${tex(e.q)}</div>${r ? `<div class="rc"><span>Respuesta correcta:</span> <div>${tex(correcta(e))}</div></div>` : ''}</li>`; }).join('')}</ol>
    ${s.h ? '<p><button type="button" class="btn sec" id="rei">Reiniciar este nivel</button></p>' : ''}`;
  let seg = false; const rei = $('#rei'); if (rei) rei.onclick = () => { if (!seg) { seg = true; rei.textContent = 'Tocá otra vez para borrar las respuestas del nivel'; return; } n.ej.forEach((_, i) => delete prog.ej[`${n.clave}.${i + 1}`]); guardar(); location.hash = enlace(n, 'p') + '/1'; };
}
function ruta() {
  soltar(); const m = /^#\/n\/(\w+)\/(t|p|r)(?:\/(\d+))?/.exec(location.hash), n = m && NIVELES.find(x => x.clave === m[1]);
  if (!n) { inicio(); scrollTo(0, 0); return; }
  if (m[2] === 't') teoria(n); else if (m[2] === 'r') resultados(n);
  else { let i = m[3] ? +m[3] - 1 : n.ej.findIndex((_, k) => !reg(n, k)); if (i < 0 || i >= n.ej.length) { if (!m[3]) { location.replace(enlace(n, 'r')); return; } i = 0; } practica(n, i); prog.ult = `${enlace(n, 'p')}/${i + 1}`; guardar(); }
  if (m[2] === 't') { prog.ult = enlace(n, 't'); guardar(); } scrollTo(0, 0);
}
addEventListener('hashchange', ruta); tema(); ruta();
// Enter pasa al ejercicio siguiente cuando ya está corregido
addEventListener('keydown', e => { if (e.key === 'Enter' && !e.target.closest('a,button,canvas')) { const a = $('.practica .acc a.btn'); if (a) { e.preventDefault(); a.click(); } } });
