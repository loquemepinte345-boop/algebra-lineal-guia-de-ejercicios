// Lectura de respuestas (enteros, decimales, fracciones, raíces, pi) y álgebra matricial básica.
export function analizar(texto) {
  let s = String(texto).toLowerCase().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/,/g, '.')
    .replace(/ra[ií]z|√/g, 'sqrt').replace(/π/g, 'pi').replace(/[·×]/g, '*');
  if (!s) return null;
  let i = 0;
  const come = c => s.startsWith(c, i) && (i += c.length, true);
  const falla = () => { throw 0; };
  function expr() { let a = term(); for (;;) { if (come('+')) a = ['+', a, term()]; else if (come('-')) a = ['-', a, term()]; else return a; } }
  function term() {
    let a = signo();
    for (;;) {
      if (come('*')) a = ['*', a, signo()];
      else if (come('/')) a = ['/', a, signo()];
      else if (/^(sqrt|pi|\()/.test(s.slice(i))) a = ['*', a, pot()];
      else return a;
    }
  }
  function signo() { if (come('-')) return ['n', signo()]; if (come('+')) return signo(); return pot(); }
  function pot() { const a = atomo(); return come('^') ? ['^', a, signo()] : a; }
  function atomo() {
    if (come('sqrt')) return ['r', atomo()];
    if (come('pi')) return ['pi'];
    if (come('(')) { const e = expr(); if (!come(')')) falla(); return e; }
    const m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i)); if (!m) falla();
    i += m[0].length; return ['#', +m[0]];
  }
  try { const e = expr(); return i === s.length ? e : null; } catch { return null; }
}
export function evaluar(n) {
  switch (n[0]) {
    case '#': return n[1]; case 'pi': return Math.PI; case 'n': return -evaluar(n[1]); case 'r': return Math.sqrt(evaluar(n[1]));
    case '+': return evaluar(n[1]) + evaluar(n[2]); case '-': return evaluar(n[1]) - evaluar(n[2]);
    case '*': return evaluar(n[1]) * evaluar(n[2]); case '/': return evaluar(n[1]) / evaluar(n[2]); case '^': return evaluar(n[1]) ** evaluar(n[2]);
  }
}
export function valor(x) { if (typeof x === 'number') return x; const a = analizar(x); const v = a ? evaluar(a) : NaN; return Number.isFinite(v) ? v : NaN; }
function texNodo(n) {
  const p = m => (m[0] === '+' || m[0] === '-') ? `(${texNodo(m)})` : texNodo(m);
  switch (n[0]) {
    case '#': return String(n[1]).replace('.', '{,}'); case 'pi': return '\\pi'; case 'n': return '-' + p(n[1]); case 'r': return `\\sqrt{${texNodo(n[1])}}`;
    case '+': return texNodo(n[1]) + '+' + texNodo(n[2]); case '-': return texNodo(n[1]) + '-' + p(n[2]);
    case '*': return p(n[1]) + '\\,' + p(n[2]);
    case '/': return n[1][0] === 'n' ? `-\\tfrac{${texNodo(n[1][1])}}{${texNodo(n[2])}}` : `\\tfrac{${texNodo(n[1])}}{${texNodo(n[2])}}`;
    case '^': return `${p(n[1])}^{${texNodo(n[2])}}`;
  }
}
export function aTex(x) {
  if (typeof x === 'string') { const a = analizar(x); return a ? texNodo(a) : '\\text{—}'; }
  if (Math.abs(x) < 1e-9) return '0';
  for (let d = 1; d <= 400; d++) {
    const n = Math.round(x * d);
    if (Math.abs(n / d - x) < 1e-9) return d === 1 ? String(n) : `${n < 0 ? '-' : ''}\\tfrac{${Math.abs(n)}}{${d}}`;
  }
  return String(+x.toFixed(3)).replace('.', '{,}');
}
// Si el alumno escribe un decimal y la respuesta no es entera, se acepta el redondeo a 2 decimales.
export function igual(texto, esperado) {
  const v = valor(texto), e = valor(esperado);
  if (Number.isNaN(v)) return false;
  const conDecimales = /\d[.,]\d/.test(String(texto)) && Math.abs(e - Math.round(e)) > 1e-9;
  return Math.abs(v - e) <= (conDecimales ? 0.0051 : 1e-6 * Math.max(1, Math.abs(e)));
}
const TOL = 0.02; // tolera componentes normalizadas redondeadas a 2 decimales
export const cerca = (a, b, t = TOL) => Math.abs(a - b) <= t;
export const T = A => A[0].map((_, j) => A.map(f => f[j]));
export const mul = (A, B) => A.map(f => T(B).map(c => f.reduce((s, x, i) => s + x * c[i], 0)));
export const punto = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
export const norma = u => Math.sqrt(punto(u, u));
export const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const mas = (u, v, k = 1) => u.map((x, i) => x + k * v[i]);
export const por = (k, u) => u.map(x => k * x);
export const proy = (u, v) => por(punto(u, v) / (punto(v, v) || 1), v);
export function rango(M, t = 1e-3) {
  const A = M.map(f => { const n = norma(f); return n < 1e-9 ? f.map(() => 0) : por(1 / n, f); });
  let r = 0;
  for (let c = 0; c < A[0].length && r < A.length; c++) {
    let p = r; for (let i = r; i < A.length; i++) if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i;
    if (Math.abs(A[p][c]) < t) continue;
    [A[r], A[p]] = [A[p], A[r]];
    for (let i = r + 1; i < A.length; i++) A[i] = mas(A[i], A[r], -A[i][c] / A[r][c]);
    r++;
  }
  return r;
}
export function det(M) {
  if (M.length === 1) return M[0][0];
  return M[0].reduce((s, x, j) => x === 0 ? s : s + (j % 2 ? -1 : 1) * x * det(M.slice(1).map(f => f.filter((_, k) => k !== j))), 0);
}
export const paralelo = (u, v) => norma(u) > 1e-6 && rango([u, v]) === 1;
// ¿las filas de A son una base del subespacio generado por las filas de B?
export const mismaGen = (A, B) => rango(A) === A.length && rango(B) === A.length && rango([...A, ...B]) === A.length;
export const esDiagonal = (M, t = TOL) => M.every((f, i) => f.every((x, j) => i === j || cerca(x, 0, t)));
export function inversa(M) {
  const n = M.length, A = M.map((f, i) => [...f, ...f.map((_, j) => +(i === j))]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let i = c; i < n; i++) if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i;
    if (Math.abs(A[p][c]) < 1e-9) return null;
    [A[c], A[p]] = [A[p], A[c]]; A[c] = por(1 / A[c][c], A[c]);
    for (let i = 0; i < n; i++) if (i !== c) A[i] = mas(A[i], A[c], -A[i][c]);
  }
  return A.map(f => f.slice(n));
}
export const diagonaliza = (P, A) => { const I = inversa(P); return !!I && esDiagonal(mul(mul(I, A), P), 1e-4); };
export const diagonalizaOrt = (P, A) => { const G = mul(T(P), P); return G.every((f, i) => f.every((x, j) => cerca(x, +(i === j)))) && esDiagonal(mul(mul(T(P), A), P), 0.06); };
