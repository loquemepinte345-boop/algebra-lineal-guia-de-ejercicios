// Vocabulario para escribir teoría, gráficos y ejercicios.
export const R = String.raw;
// --- teoría
export const H = t => ({ k: 'h', h: t }), Tx = h => ({ k: 'p', h }), D = (t, h) => ({ k: 'def', t, h }), Te = (t, h) => ({ k: 'teo', t, h }),
  Ej = (t, h) => ({ k: 'eje', t, h }), O = h => ({ k: 'obs', h }), G2 = c => ({ k: 'g', d: 2, ...c }), G3 = c => ({ k: 'g', d: 3, ...c });
// --- figuras. Colores: a azul, b rojo, c verde, d naranja, e violeta, g gris
export const V = (v, col = 'a', lab = '', des) => ({ k: 'V', v, col, lab, des }), P = (p, col = 'a', lab = '') => ({ k: 'P', p, col, lab }),
  L = (p, d, col = 'a', lab = '', gui) => ({ k: 'L', p, d, col, lab, gui }), S = (a, b, col = 'g', gui = true) => ({ k: 'S', a, b, col, gui }),
  Pl = (p, u, v, col = 'a', lab = '') => ({ k: 'Pl', p, u, v, col, lab }), Po = (pts, col = 'a') => ({ k: 'Po', pts, col }),
  F = (f, col = 'a', lab = '') => ({ k: 'F', f, col, lab }), Im = (f, col = 'a', lab = '') => ({ k: 'Im', f, col, lab }),
  Su = (f, u, v, col = 'a') => ({ k: 'Su', f, u, v, col }), Re = (u, v, col = 'g') => ({ k: 'Re', u, v, col });
// --- ejercicios. o = {f: fuente en el libro, p: pista, g: gráfico, ok: validador alternativo}
export const vf = (q, r, sol, o) => ({ tipo: 'vf', q, r, sol, ...o }), mc = (q, op, r, sol, o) => ({ tipo: 'mc', q, op, r, sol, ...o }),
  mu = (q, op, r, sol, o) => ({ tipo: 'mu', q, op, r, sol, ...o }), nu = (q, campos, sol, o) => ({ tipo: 'nu', q, campos, sol, ...o }),
  ve = (q, pre, r, sol, o) => ({ tipo: 've', q, pre, r, sol, ...o }), ma = (q, pre, r, sol, o) => ({ tipo: 'ma', q, pre, r, sol, ...o }),
  gr = (q, g, ok, rs, sol, o) => ({ tipo: 'gr', q, g: { k: 'g', d: 2, ...g }, ok, rs, sol, ...o });
