// Texto de la respuesta correcta. Está aparte para que pruebas/verificar.mjs lo revise en todos los ejercicios.
import { aTex } from './mates.js';
export const filas = e => e.tipo === 've' ? (e.col ? e.r.map(x => [x]) : [e.r]) : e.r;
const matTex = M => `\\begin{bmatrix}${M.map(f => f.map(aTex).join('&')).join('\\\\[2pt]')}\\end{bmatrix}`;
export function correcta(e) {
  const pre = e.pre ? e.pre + ' ' : ''; // ya trae sus propios $
  switch (e.tipo) {
    case 'vf': return e.r ? 'Verdadero' : 'Falso';
    case 'mc': return e.op[e.r];
    case 'mu': return e.r.length ? `<ul>${e.r.map(i => `<li>${e.op[i]}</li>`).join('')}</ul>` : 'Ninguna';
    case 'nu': return e.campos.map(([l, v]) => `$${l}${aTex(v)}$`).join(', &ensp;');
    case 've': return `${pre}$${e.col ? matTex(filas(e)) : `\\left(${e.r.map(aTex).join(',\\;')}\\right)`}$`;
    case 'ma': return `${pre}$${matTex(e.r)}$`;
    case 'gr': return e.rt || 'La que se ve en el gráfico.';
  }
}
