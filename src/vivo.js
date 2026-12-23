// Gráficos vivos: se redibujan con la respuesta r que el alumno está escribiendo o eligiendo.
// f(r, s) devuelve figuras (lo que todavía no se puede dibujar se descarta solo); i(r, s) devuelve el texto de abajo.
import { V, P, L, S, Pl, Po, Re, F, Im, Su } from './dsl.js';
import { aTex, mas, por, punto, norma, cruz, proy, mul, T } from './mates.js';
export const fin = x => Number.isFinite(x), hay = v => v.some(fin), todo = v => v.every(fin);
export const num = x => fin(x) ? aTex(x) : '\\square', tup = v => `(${v.map(num).join(',\\,')})`;
export const mat = M => `\\begin{bmatrix}${M.map(f => f.map(num).join('&')).join('\\\\')}\\end{bmatrix}`;
export const W2 = (f, o) => ({ k: 'g', d: 2, f, ...o }), W3 = (f, o) => ({ k: 'g', d: 3, f, ...o });
const COL = 'adecb', sub = i => 'v' + '₁₂₃₄₅'[i], cero = d => Array(d).fill(0), dim = (d, f, o) => ({ k: 'g', d, f, ...o });
// suma escrita: k₁·v₁ + k₂·v₂ con los signos en su lugar
export const comb = (ks, ns) => ks.map((k, i) => `${i ? (fin(k) && k < 0 ? '-' : '+') : fin(k) && k < 0 ? '-' : ''}${num(fin(k) ? Math.abs(k) : k)}\\,${ns[i]}`).join('');
export const ecu = c => { const n = ['x', 'y', 'z'].slice(0, c.length - 1); let s = ''; n.forEach((v, i) => { const k = c[i]; if (!fin(k)) s += `${s ? '+' : ''}\\square ${v}`; else if (k) s += `${k < 0 ? '-' : s ? '+' : ''}${Math.abs(k) === 1 ? '' : num(Math.abs(k))}${v}`; }); return `${s || '0'}=${num(c.at(-1))}`; };
// --- figuras armadas
export const recta = ([a, b, c], col = 'a', lab = '', gui) => { const n = a * a + b * b; return n > 1e-12 ? L([a * c / n, b * c / n], [-b, a], col, lab, gui) : null; }; // ax+by=c
export const plano = ([a, b, c, d], col = 'a', lab = '') => { const n = [a, b, c], q = punto(n, n); if (!(q > 1e-12)) return null; const e = [0, 0, 0]; e[n.map(Math.abs).indexOf(Math.min(...n.map(Math.abs)))] = 1; const u = cruz(n, e); return Pl(por(d / q, n), u, cruz(n, u), col, lab); }; // ax+by+cz=d
export const circulo = (c, r, col = 'b', lab = '') => fin(r) ? Im((x, y) => (x - c[0]) ** 2 + (y - c[1]) ** 2 - r * r, col, lab) : null;
export const esfera = (c, r, col = 'b') => fin(r) && r ? Su((u, v) => [c[0] + r * Math.cos(u) * Math.sin(v), c[1] + r * Math.sin(u) * Math.sin(v), c[2] + r * Math.cos(v)], [0, 2 * Math.PI], [0, Math.PI], col) : null;
export const caja = (u, v, w, col = 'a', o = [0, 0, 0]) => { const p = (a, b, c) => mas(mas(mas(o, por(a, u)), por(b, v)), por(c, w)); return [0, 1].flatMap(k => [Po([p(k, 0, 0), p(k, 1, 0), p(k, 1, 1), p(k, 0, 1)], col), Po([p(0, k, 0), p(1, k, 0), p(1, k, 1), p(0, k, 1)], col), Po([p(0, 0, k), p(1, 0, k), p(1, 1, k), p(0, 1, k)], col)]); };
export const paralelogramo = (u, v, col = 'a', o = [0, 0]) => Po([o, mas(o, u), mas(mas(o, u), v), mas(o, v)], col);
const EFE = [[0, 0], [.4, 0], [.4, .8], [1, .8], [1, 1.2], [.4, 1.2], [.4, 1.6], [1.2, 1.6], [1.2, 2], [0, 2]];
export const letra = (M, col = 'b') => Po(EFE.map(p => [M[0][0] * p[0] + M[0][1] * p[1], M[1][0] * p[0] + M[1][1] * p[1]]), col);
// --- gráficos completos
// un vector (o punto) escrito
export const wv = (base, nom = 'tu vector', o = {}) => dim(o.d || 2, r => [base, o.punto ? P(r, 'b', nom) : V(r, 'b', nom, o.des)], o);
// escalares escritos: la suma k₁v₁+k₂v₂+… se arma punta con cola y tiene que llegar a la meta
export const wcoef = (vs, meta, o = {}) => {
  const d = vs[0].length, ns = o.ns || vs.map((_, i) => `\\mathbf v_${i + 1}`), suma = r => r.reduce((p, k, i) => fin(k) ? mas(p, vs[i], k) : p, cero(d));
  return dim(d, r => { let p = cero(d); const fs = [...vs.map((v, i) => V(v, 'g', o.nom?.[i] || sub(i))), meta && V(meta, 'c', o.meta || 'v')]; if (!hay(r)) return fs;
    r.forEach((k, i) => { if (fin(k) && k) { fs.push(V(por(k, vs[i]), COL[i], '', p)); p = mas(p, vs[i], k); } }); return [...fs, P(p, 'b', 'tu suma')]; },
  { i: r => `$${comb(r, ns)}=${hay(r) ? tup(suma(r)) : '\\square'}$`, ...o });
};
// una solución (x,y) o (x,y,z) escrita: el punto tiene que estar en todas las rectas o planos
export const wsol = (ecs, o = {}) => { const d = ecs[0].length - 1; return dim(d, r => [ecs.map((e, i) => (d === 2 ? recta : plano)(e, 'acde'[i], o.nom?.[i])), P(r, 'b', 'tu punto')], { i: r => todo(r) ? 'Al reemplazar: ' + ecs.map(e => `$${ecu(e).split('=')[0]}\\to ${num(punto(e.slice(0, d), r))}$`).join(', &ensp;') : 'Escribí la solución y fijate si el punto cae en la intersección.', ...o }); };
// matriz 2×2 escrita como transformación del plano. o.de(r) = matriz que se aplica (por defecto, la escrita)
export const wmat = (o = {}) => dim(2, r => { const M = o.de ? o.de(r) : r, c = T(M); return [letra([[1, 0], [0, 1]], 'g'), o.base, Re(c[0], c[1], 'g'), letra(M, 'b'), V(c[0], 'a', o.n1 || 'M e₁'), V(c[1], 'c', o.n2 || 'M e₂')]; }, { view: 5, pie: 'En gris, la F original. En rojo, la F transformada por la matriz escrita. Las flechas son sus columnas.', ...o });
// inversa escrita: aplicar A y después la escrita tiene que devolver la F a su lugar
export const winv = (A, o = {}) => wmat({ de: r => mul(r, A), n1: 'e₁', n2: 'e₂', base: letra(A, 'a'), pie: 'En azul, la F transformada por $A$. En rojo, lo que hace después la matriz escrita: si es la inversa, la F vuelve a coincidir con la gris.', i: r => `$\\text{(tu matriz)}\\cdot A=${mat(mul(r, A))}$`, ...o });
// columnas (o filas) de la matriz escrita como vectores
export const wcols = (o = {}) => dim(o.d || 2, r => [o.base, (o.filas ? r : T(r)).map((v, i) => V(v, COL[i], (o.nom || (o.filas ? 'f' : 'c')) + '₁₂₃₄'[i]))], { pie: `Cada ${o.filas ? 'fila' : 'columna'} de la matriz escrita, dibujada como vector.`, ...o });
// filas de una matriz ampliada como rectas o planos: las operaciones de fila mueven las rectas, no la solución
export const wamp = (A, o = {}) => { const d = A[0].length - 1, g = d === 2 ? recta : plano; return dim(d, r => [d === 2 && A.map(e => recta(e, 'g', '', true)), r.map((e, i) => g(e, 'abc'[i], 'F' + '₁₂₃₄'[i])), o.base], { i: r => r.map((e, i) => `$F_${i + 1}:\\;${ecu(e)}$`).join(' &ensp; '), pie: d === 2 ? 'Punteadas, las rectas originales. En color, las que corresponden a las filas escritas.' : 'Cada fila escrita es la ecuación de un plano.', ...o }); };
// norma escrita: el círculo (o la esfera) de ese radio tiene que pasar por la punta
export const wnorma = (v, o = {}) => { const d = v.length, c = o.des || cero(d); return dim(d, r => [o.base, V(v, 'a', o.nom || 'v', c), (d === 2 ? circulo : esfera)(c, r[o.n || 0])], { pie: `El radio ${d === 2 ? 'del círculo' : 'de la esfera'} es el número que escribís.`, ...o }); };
// distancia de un punto a una figura
export const wdist = (q, base, o = {}) => dim(q.length, r => [base, P(q, 'a', o.nom || 'Q'), (q.length === 2 ? circulo : esfera)(q, r[o.n || 0])], { pie: 'El número que escribís es el radio con centro en el punto: a la distancia justa, apenas toca.', ...o });
// proyección escrita: la diferencia tiene que quedar perpendicular
export const wproy = (u, v, o = {}) => dim(u.length, r => [L(cero(u.length), v, 'g', '', true), V(u, 'a', o.nu || 'u'), V(v, 'c', o.nv || 'v'), V(r, 'b', 'tu vector'), todo(r) && S(r, u)], { i: r => todo(r) ? `$(\\text{lo que falta})\\cdot ${o.tv || '\\mathbf v'}=${num(punto(mas(u, r, -1), v))}$` : 'La línea punteada va de tu vector a la punta del original.', ...o });
// producto punto escrito: define una proyección sobre v
export const wpunto = (u, v, o = {}) => dim(u.length, r => { const w = por(r[o.n || 0] / punto(v, v), v); return [L(cero(u.length), v, 'g', '', true), V(u, 'a', o.nu || 'u'), V(v, 'c', o.nv || 'v'), V(w, 'b', ''), S(w, u)]; }, { pie: 'En rojo, la proyección que corresponde al número escrito. Es el producto punto correcto cuando la línea punteada queda perpendicular.', ...o });
// ángulo escrito (en grados, o en radianes con o.rad): gira v hacia u
export const wang = (u, v, o = {}) => dim(u.length, r => { const t = r[o.n || 0] * (o.rad ? 1 : Math.PI / 180), e = por(1 / norma(v), v), p = mas(u, proy(u, v), -1), f = norma(p) > 1e-9 ? por(1 / norma(p), p) : u.length === 2 ? [-e[1], e[0]] : cero(u.length); return [V(u, 'a', o.nu || 'u'), V(v, 'c', o.nv || 'v'), V(mas(por(Math.cos(t) * norma(u), e), f, Math.sin(t) * norma(u)), 'b', 'tu ángulo')]; }, { pie: 'La flecha roja se aparta de la verde el ángulo que escribís: tiene que taparse con la azul.', ...o });
// determinante escrito: área (volumen) con la que se compara
export const wdet = (A, o = {}) => { const c = T(A), d = A.length; return d === 2 ? dim(2, r => { const l = Math.sqrt(Math.abs(r[o.n || 0])); return [paralelogramo(c[0], c[1], 'a'), V(c[0], 'a', 'c₁'), V(c[1], 'c', 'c₂'), paralelogramo([-l, 0], [0, l], 'b')]; }, { i: r => fin(r[o.n || 0]) ? `El cuadrado rojo tiene área $${num(Math.abs(r[o.n || 0]))}$. ${r[o.n || 0] < 0 ? 'Con signo negativo, el giro de $c_1$ a $c_2$ es horario.' : r[o.n || 0] > 0 ? 'Con signo positivo, el giro de $c_1$ a $c_2$ es antihorario.' : 'Con determinante 0 las columnas serían paralelas.'}` : 'El valor absoluto del determinante es el área del paralelogramo azul.', ...o })
  : dim(3, r => { const l = Math.cbrt(Math.abs(r[o.n || 0])); return [caja(...c, 'a'), c.map((v, i) => V(v, 'adc'[i], 'c' + '₁₂₃'[i])), l && caja([-l, 0, 0], [0, -l, 0], [0, 0, l], 'b')]; }, { pie: 'En azul, la caja que forman las columnas. En rojo, un cubo con el volumen que escribís.', ...o }); };
// opciones: cada una con sus figuras
export const wop = (d, base, ops, o = {}) => dim(d, (r, s) => [typeof base === 'function' ? base(s) : base, Array.isArray(r) ? r.map(i => ops[i]) : r !== null && ops[r]], { i: o.t ? r => Array.isArray(r) ? r.map(i => o.t[i]).filter(Boolean).join('<br>') : o.t[r] ?? 'Elegí una opción para verla en el gráfico.' : null, ...o });
// componentes en barras (para R⁴ y otros espacios que no se pueden dibujar)
export const wbar = (calc, meta, o = {}) => dim(2, r => { const b = (v, col, x) => v.map((h, i) => fin(h) && h ? Po([[i + 1 + x, 0], [i + 1.3 + x, 0], [i + 1.3 + x, h], [i + 1 + x, h]], col) : null); return [meta && b(meta, 'g', -.35), b(calc(r), 'b', .05), calc(r).map((h, i) => fin(h) ? P([i + 1.2, h], 'b', '') : null)]; }, { c: [((meta || o.n4 && Array(o.n4) || [0, 0, 0, 0]).length + 1) / 2, 0], i: r => `Tu respuesta da $${tup(calc(r))}$.`, pie: meta ? 'Componente por componente: en gris, lo que se busca; en rojo, lo que da tu respuesta.' : 'Las componentes de tu respuesta, una por barra.', ...o });
// polinomios a₀+a₁X+a₂X²…
export const pol = c => x => c.reduce((s, a, i) => s + a * x ** i, 0);
export const wpol = (calc, meta, o = {}) => dim(2, r => [meta && F(pol(meta), 'g', ''), F(pol(calc(r)), 'b', '')], { pie: meta ? 'En gris, el polinomio que se busca. En rojo, el que da tu respuesta: tienen que superponerse.' : 'La curva roja es el polinomio que da tu respuesta.', ...o });
// λ escrito: las filas de λI−A como rectas (o planos) por el origen; si λ es valor propio comparten más que el origen
const lamI = (A, l) => A.map((f, i) => f.map((x, j) => (i === j ? l : 0) - x)), det2 = M => M.length === 2 ? M[0][0] * M[1][1] - M[0][1] * M[1][0] : punto(M[0], cruz(M[1], M[2]));
export const wlam = (A, o = {}) => dim(A.length, r => { const l = [...r].reverse().find(fin); return fin(l) ? lamI(A, l).map((f, i) => (A.length === 2 ? recta : plano)([...f, 0], 'acd'[i], 'F' + '₁₂₃'[i])) : []; }, { view: 4, i: r => hay(r) ? r.filter(fin).map(l => `$\\det(${num(l)}\\,I-A)=${num(det2(lamI(A, l)))}$`).join(', &ensp;') : 'Escribí un valor propio para ver las filas de $\\lambda I-A$.', pie: `Las filas de λI−A (con el último valor escrito) como ${A.length === 2 ? 'rectas' : 'planos'} por el origen. Si λ es valor propio, además del origen comparten ${A.length === 2 ? 'toda una recta' : 'al menos una recta'}.`, ...o });
export const ap = (A, v) => A.map(f => punto(f, v));
// vector propio escrito, y su imagen
export const wav = (A, o = {}) => dim(A.length, r => [L(Array(A.length).fill(0), r, 'g', '', true), V(ap(A, r), 'd', 'A·X'), V(r, 'b', 'X')], { view: 5, i: r => todo(r) ? `$X=${tup(r)}\\;\\to\\;A\\,X=${tup(ap(A, r))}$` : 'Escribí un vector y mirá a dónde lo manda $A$.', pie: 'Si X es vector propio, A·X queda sobre la misma recta.', ...o });
// matriz P escrita: cada columna y su imagen por A
export const wP = (A, o = {}) => dim(A.length, r => T(r).map((c, i) => [L(Array(A.length).fill(0), c, 'g', '', true), V(ap(A, c), 'd', 'A·p' + '₁₂₃'[i]), V(c, 'bac'[i], 'p' + '₁₂₃'[i])]), { view: 5, pie: 'Las columnas de tu matriz y sus imágenes (en naranja). P diagonaliza cuando cada par queda sobre una misma recta y las columnas son independientes.', ...o });
// núcleo escrito
export const wnuc = (A, o = {}) => dim(A[0].length, r => [A.map((f, i) => (f.length === 2 ? recta : plano)([...f, 0], 'acd'[i], '')), V(r, 'b', 'tu vector')], { view: 5, i: r => todo(r) ? `Su imagen es $${tup(ap(A, r))}$.` : 'El núcleo es lo que se transforma en el vector nulo.', pie: 'Cada componente de F igualada a cero. El núcleo es lo que comparten todas.', ...o });
// curva de nivel q=c de una forma cuadrática 2×2
export const q2 = (M, x, y) => M[0][0] * x * x + (M[0][1] + M[1][0]) * x * y + M[1][1] * y * y;
export const wq2 = (meta, c, o = {}) => dim(2, r => [Im((x, y) => q2(meta, x, y) - c, 'g'), Im((x, y) => q2(r, x, y) - c, 'b')], { view: 3, pie: `En gris, la curva q = ${c} del enunciado. En rojo, la de la matriz escrita: tienen que superponerse.`, ...o });
// cuádrica l₁x²+l₂y²+l₃z²=c en ejes propios
export const cuadrica = (l, c, col = 'b', v = 1.3) => {
  if (!(l.every(fin) && c)) return null; const m = l.map(x => x / c), e = m.map(x => x ? 1 / Math.sqrt(Math.abs(x)) : 0), mas_ = [0, 1, 2].filter(i => m[i] > 1e-9), men = [0, 1, 2].filter(i => m[i] < -1e-9), cer = [0, 1, 2].filter(i => Math.abs(m[i]) <= 1e-9), pi2 = [0, 2 * Math.PI];
  const p = (is, xs) => { const s = [0, 0, 0]; is.forEach((i, k) => s[i] = xs[k]); return s; }, { cos, sin, cosh, sinh } = Math, k = `${mas_.length}${men.length}${cer.length}`;
  if (k === '300') return Su((a, b) => [e[0] * cos(a) * sin(b), e[1] * sin(a) * sin(b), e[2] * cos(b)], pi2, [0, Math.PI], col);
  if (k === '210') { const [i, j] = mas_, [h] = men; return Su((a, b) => p([i, j, h], [e[i] * cosh(b) * cos(a), e[j] * cosh(b) * sin(a), e[h] * sinh(b)]), pi2, [-v, v], col); }
  if (k === '120') { const [h] = mas_, [i, j] = men; return [1, -1].map(s => Su((a, b) => p([i, j, h], [e[i] * sinh(b) * cos(a), e[j] * sinh(b) * sin(a), s * e[h] * cosh(b)]), pi2, [0, v + .2], col)); }
  if (k === '201') { const [i, j] = mas_; return Su((a, b) => p([i, j, cer[0]], [e[i] * cos(a), e[j] * sin(a), b]), pi2, [-3, 3], col); }
  if (k === '111') return [1, -1].map(s => Su((a, b) => p([mas_[0], men[0], cer[0]], [s * e[mas_[0]] * cosh(a), e[men[0]] * sinh(a), b]), [-1.5, 1.5], [-3, 3], col));
  if (k === '102') return [1, -1].map(s => Su((a, b) => p([mas_[0], cer[0], cer[1]], [s * e[mas_[0]], a, b]), [-3, 3], [-3, 3], col));
  return null;
};
// curva de ajuste escrita y sus errores
export const wajuste = (pts, o = {}) => dim(2, r => [pts.map(p => P(p, 'a', '')), F(pol(r), 'b', ''), todo(r) && pts.map(p => S(p, [p[0], pol(r)(p[0])], 'd', false))], { i: r => todo(r) ? `$\\sum e_i^2=${num(pts.reduce((s, p) => s + (p[1] - pol(r)(p[0])) ** 2, 0))}$` : 'Escribí los coeficientes para ver la curva y sus errores.', pie: 'En naranja, los errores verticales. El mejor ajuste hace mínima la suma de sus cuadrados.', ...o });
// dimensión escrita: subespacio de esa dimensión que tendría que contener a todos los generadores
export const wdim = (vs, orden, o = {}) => dim(3, r => { const k = r[o.n || 0], [a, b] = orden.map(i => vs[i]), z = [0, 0, 0]; return [vs.map((v, i) => V(v, 'a', 'v' + '₁₂₃₄'[i])), k === 0 && P(z, 'b', 'dim 0'), k === 1 && L(z, a, 'b', 'dim 1'), k === 2 && Pl(z, a, b, 'b', 'dim 2'), k === 3 && caja([4, 0, 0], [0, 4, 0], [0, 0, 4], 'b', [-2, -2, -2])]; }, { pie: 'Se dibuja un subespacio de la dimensión que escribís: ¿entran todos los generadores?, ¿sobra lugar?', ...o });
