// Revisa todo el contenido: fórmulas KaTeX, gráficos, índices y que cada respuesta modelo se acepte.
// Uso: node pruebas/verificar.mjs [archivo donde volcar enunciados y respuestas]
import katex from 'katex';
import { NIVELES } from '../src/contenido.js';
import { aHtml } from '../src/tex.js';
import { aTex, igual, valor } from '../src/mates.js';
import { limpia } from '../src/util.js';
import { correcta } from '../src/respuesta.js';
import { writeFileSync } from 'node:fs';

let fallas = 0, form = 0, gra = 0, viv = 0;
const mal = (d, m) => { fallas++; console.log(`X ${d}: ${m}`); };
const FORMULA = /\$\$[^$]*\$\$|\$[^$]*\$/g;
const VACIAS = ['br', 'img', 'hr'];

function tex(h, d) {
  if (typeof h !== 'string') { mal(d, 'texto ausente'); return; }
  const signos = h.split('$').length - 1; form += signos / 2;
  if (signos % 2) mal(d, 'signo $ sin cerrar: ' + h.slice(0, 80));
  if (/undefined|NaN/.test(h)) mal(d, 'undefined/NaN: ' + h.slice(0, 120));
  if (/[\t\f\v]/.test(h)) mal(d, 'escape roto (falta R``)');
  try { aHtml(h, katex, true); } catch (e) { mal(d, e.message.slice(0, 200)); }
  const plano = h.replace(FORMULA, '');
  if (/\\[a-zA-Z]/.test(plano)) mal(d, 'LaTeX fuera de $: ' + h.slice(0, 100));
  const abre = [...plano.matchAll(/<([a-z0-9]+)/g)].filter(m => !VACIAS.includes(m[1])).length;
  const cierra = [...plano.matchAll(/<\/[a-z0-9]+>/g)].length;
  if (abre !== cierra) mal(d, `etiquetas HTML ${abre}/${cierra}: ${plano.slice(0, 80)}`);
}
const fin = (x, d) => { if (Array.isArray(x)) x.forEach(y => fin(y, d)); else if (typeof x !== 'number' || !Number.isFinite(x)) mal(d, 'coordenada no finita'); };

function graf(g, d) {
  gra++;
  if (g.k !== 'g' || ![2, 3].includes(g.d)) mal(d, 'gráfico sin k/d');
  if (g.pie) tex(g.pie, d + ' pie');
  const base = { ...structuredClone(g.drag || {}) }, estados = [base];
  for (const [k, [a, b, v, , n]] of Object.entries(g.sl || {})) { base[k] = v; if (v < a || v > b) mal(d, 'deslizador fuera de rango'); tex(`$${n || k}$`, d); }
  for (const [k, [a, b, , p]] of Object.entries(g.sl || {})) for (let x = a; x <= b + 1e-9; x += p || .5) estados.push({ ...base, [k]: +x.toFixed(6) });
  for (const k in g.drag || {}) {
    for (const q of [[0, 0], [1, 1], [-1.5, 2], [2, -3], [0, 1]]) estados.push({ ...base, [k]: q });
    if (Math.max(...g.drag[k].map((x, i) => Math.abs(x - (g.c || [0, 0])[i]))) > (g.view || 5) * 1.3) mal(d, 'punto fuera de la vista');
  }
  for (const s of estados) {
    const ds = d + ' ' + JSON.stringify(s);
    let its;
    try { its = g.items(s); } catch (e) { mal(ds, 'items(): ' + e.message); continue; }
    if (!Array.isArray(its)) { mal(ds, 'items no es lista'); continue; }
    for (const it of its) {
      if (!it) continue;
      if (!it.k) { mal(ds, 'figura inválida'); continue; }
      if (!'abcdeg'.includes(it.col)) mal(ds, 'color ' + it.col);
      if (it.k !== 'Su') for (const c of ['v', 'p', 'd', 'a', 'b', 'u', 'des']) if (Array.isArray(it[c])) { fin(it[c], ds); if (it[c].length !== g.d) mal(ds, `${it.k}.${c} con dimensión ${it[c].length}`); }
      if (it.pts) fin(it.pts, ds);
      if (it.k === 'L' && !it.d.some(Boolean)) mal(ds, 'recta sin dirección');
      if (it.k === 'Su') fin(it.f(it.u[0], it.v[1]), ds);
      if ((g.d === 2 && ['Pl', 'Su'].includes(it.k)) || (g.d === 3 && ['F', 'Im', 'Re'].includes(it.k))) mal(ds, it.k + ' en dimensión ' + g.d);
    }
    if (g.info) tex(g.info(s), ds + ' info');
  }
}

// Gráfico vivo: respuestas vacías, parciales, correctas, equivocadas; y que de verdad cambie con la respuesta.
function vivo(e, d) {
  viv++; const w = e.w, malos = [NaN, 0, 1, -2.5, 100], casos = [];
  if (e.tipo === 'vf') casos.push(null, true, false);
  else if (e.tipo === 'mc') casos.push(null, ...e.op.keys());
  else if (e.tipo === 'mu') casos.push([], ...[...e.op.keys()].map(i => [i]), [...e.op.keys()]);
  else { const m = e.tipo === 'ma' ? e.r.map(f => f.map(valor)) : (e.tipo === 'nu' ? e.campos.map(c => c[1]) : e.r).map(valor), con = f => e.tipo === 'ma' ? m.map((r, i) => r.map((x, j) => f(x, i * r.length + j))) : m.map(f);
    casos.push(con(() => NaN), con(x => x), con((x, i) => i ? NaN : x), con(x => +x.toFixed(2)), ...malos.map(q => con(() => q)), con((x, i) => i % 2 ? 3 - x : x + 1)); }
  const vistas = new Set();
  casos.forEach(r => { const g = { ...w, items: s => { const q = limpia(w.f(r, s)); return q; }, info: w.i ? s => w.i(r, s) || '' : null };
    gra--; graf(g, `${d} vivo ${JSON.stringify(r)}`); const s0 = { ...structuredClone(w.drag || {}), ...Object.fromEntries(Object.entries(w.sl || {}).map(([k, v]) => [k, v[2]])) };
    try { vistas.add(JSON.stringify(g.items(s0).map(it => [it, it.f && it.k !== 'Su' ? [it.f(.37, .41), it.f(1.3, -.7)] : it.f ? it.f(.4, .9) : 0])) + (w.i?.(r, s0) || '')); } catch { } });
  if (e.tipo === 'mc' && vistas.size < e.op.length) mal(d, `gráfico vivo con ${vistas.size} vistas para ${e.op.length} opciones`);
  if (vistas.size < 2 && !(e.tipo === 'vf' && (w.drag || w.sl))) mal(d, 'el gráfico no cambia con la respuesta');
}

const volcado = [], cuenta = {}, claves = new Set();
if (NIVELES.filter(n => /^\d+$/.test(n.clave)).map(n => n.clave).join() !== Array.from({ length: 27 }, (_, i) => i + 1).join()) mal('claves', 'cambiaron las claves 1 a 27 del libro');
for (const n of NIVELES) {
  if (claves.has(n.clave)) mal(n.clave, 'clave repetida'); claves.add(n.clave);
  tex(n.t, n.t); tex(n.ref, n.t);
  n.teoria.forEach((b, i) => { const d = `N${n.clave} teoría ${i + 1}`; if (b.k === 'g') graf(b, d); else { tex(b.h, d); if (b.t) tex(b.t, d); } });
  n.ej.forEach((e, i) => {
    const d = `N${n.clave} ej ${i + 1} (${e.tipo})`; cuenta[e.tipo] = (cuenta[e.tipo] || 0) + 1;
    tex(e.q, d); tex(e.sol, d + ' sol'); tex(correcta(e), d + ' respuesta correcta'); if (e.p) tex(e.p, d + ' pista'); if (e.f) tex(e.f, d);
    if (e.w) vivo(e, d); if (e.g) graf(e.g, d); if (e.gs) graf(e.gs, d + ' gs'); if (e.pre) tex(e.pre, d);
    if (e.op) {
      e.op.forEach(o => tex(o, d + ' op'));
      if (new Set(e.op).size !== e.op.length) mal(d, 'opciones repetidas');
      [].concat(e.r).forEach(r => { if (!(r in e.op)) mal(d, 'índice fuera de rango'); });
    }
    if (e.tipo === 'vf' && typeof e.r !== 'boolean') mal(d, 'vf sin booleano');
    if (e.campos) e.campos.forEach(c => tex(`$${c[0]}$`, d));
    if (['nu', 've', 'ma'].includes(e.tipo)) {
      const f = e.tipo === 'nu' ? [e.campos.map(c => c[1])] : e.tipo === 've' ? [e.r] : e.r;
      if (f.some(r => r.length !== f[0].length)) mal(d, 'matriz irregular');
      f.flat().forEach(x => { if (Number.isNaN(valor(x))) mal(d, 'valor ilegible ' + x); tex(`$${aTex(x)}$`, d); if (!igual(String(x), x)) mal(d, 'no acepta su propia respuesta ' + x); });
      if (e.ok) {
        const M = f.map(r => r.map(valor)), forma = X => e.tipo === 'ma' ? X : X.flat();
        const prueba = X => { try { return !!e.ok(forma(X)); } catch { return false; } };
        if (!prueba(M)) mal(d, 'ok() rechaza la respuesta modelo');
        if (prueba(M.map(r => r.map(() => 0)))) mal(d, 'ok() acepta todo ceros');
        if (!prueba(M.map(r => r.map(x => +x.toFixed(2))))) mal(d, 'ok() rechaza el redondeo a 2 decimales');
      }
    }
    if (e.tipo === 'gr') {
      if (e.ok(e.g.drag)) mal(d, 'ya resuelto al empezar');
      if (!e.ok({ ...e.g.drag, ...e.rs })) mal(d, 'rs no pasa');
      const p = e.g.paso || .5;
      for (const v of Object.values(e.rs)) if (v.some(x => Math.abs(x / p - Math.round(x / p)) > 1e-9)) mal(d, 'rs fuera de la grilla');
      if (e.rt) tex(e.rt, d);
    }
    volcado.push([`[${n.clave}.${i + 1}${e.w ? ' vivo' : ''}] ${e.tipo} ${e.q}`, e.op ? '   OP ' + e.op.map((o, k) => k + ') ' + o).join(' | ') : '', `   R ${JSON.stringify(e.campos || (e.r ?? e.rs))}${e.ok ? ' (validador)' : ''}`, `   SOL ${e.sol}`].filter(Boolean).join('\n'));
  });
}
if (process.argv[2]) writeFileSync(process.argv[2], volcado.join('\n'));
console.log(`${NIVELES.length} niveles, ${volcado.length} ejercicios`, cuenta, `${form} fórmulas, ${gra} gráficos fijos, ${viv} vivos, ${fallas} fallas`);
process.exit(fallas ? 1 : 0);
