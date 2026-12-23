// Exporta las respuestas modelo para recalcularlas con respuestas.py. Los ejercicios de extra.js salen como «nivel.x1», «nivel.x2»…
import { NIVELES } from '../src/contenido.js';
import { EXTRA } from '../src/extra.js';
const r = {};
for (const n of NIVELES) { const base = n.ej.length - (EXTRA[n.clave]?.length || 0); n.ej.forEach((e, i) => { r[i < base ? `${n.clave}.${i + 1}` : `${n.clave}.x${i - base + 1}`] = e.campos ? e.campos.map(c => c[1]) : e.r ?? e.rs; }); }
console.log(JSON.stringify(r));
