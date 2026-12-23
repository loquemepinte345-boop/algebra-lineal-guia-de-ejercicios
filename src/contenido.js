import a1 from './ap1.js'; import a2 from './ap2.js'; import a3 from './ap3.js';
import c1 from './cap1.js'; import c2 from './cap2.js'; import c3 from './cap3.js'; import c4 from './cap4.js'; import c5 from './cap5.js';
import { EXTRA } from './extra.js'; import { VIVOS } from './vivos.js';
export const CAPS = [a1, a2, a3, c1, c2, c3, c4, c5];
export const NIVELES = CAPS.flatMap(c => c.niveles.map(n => Object.assign(n, { cap: c })));
// El progreso guardado usa «clave.posición»: las claves '1'…'27' son los niveles del libro y no cambian aunque se agreguen niveles.
let libro = 0;
NIVELES.forEach((n, i) => {
  n.id = i + 1; n.clave ??= String(++libro);
  if (EXTRA[n.clave]) n.ej.push(...EXTRA[n.clave]); // siempre al final, para no correr posiciones
  n.ej.forEach((e, j) => { const w = VIVOS[`${n.clave}.${j + 1}`]; if (w) e.w = w; });
});
