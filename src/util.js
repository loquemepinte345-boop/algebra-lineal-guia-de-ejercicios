export function flecha(c, a, b, col, w = 2.8) {
  const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy); c.fillStyle = c.strokeStyle = col;
  if (n < 3) { c.beginPath(); c.arc(...a, 4, 0, 7); c.fill(); return; }
  const u = [dx / n, dy / n], t = Math.min(13, n * .6), q = [b[0] - u[0] * t, b[1] - u[1] * t];
  c.lineWidth = w; c.lineCap = 'butt'; c.beginPath(); c.moveTo(...a); c.lineTo(...q); c.stroke();
  c.beginPath(); c.moveTo(...b); c.lineTo(q[0] - u[1] * t * .45, q[1] + u[0] * t * .45); c.lineTo(q[0] + u[1] * t * .45, q[1] - u[0] * t * .45); c.fill();
}

// Vista necesaria para que entren los vectores y puntos (los gráficos vivos se alejan solos).
export function alcance(figuras, base, centro) {
  let m = 0;
  for (const it of figuras) { const p = it?.k === 'V' ? it.v.map((x, i) => x + (it.des?.[i] || 0)) : it?.k === 'P' ? it.p : null; if (p) p.forEach((x, i) => m = Math.max(m, Math.abs(x - (centro[i] || 0)))); }
  return m <= base * 1.02 ? base : Math.min(5000, m * 1.2);
}
export function pasoGrilla(min) { let p = 1; const f = [2, 2.5, 2]; for (let i = 0; p < min; i++) p *= f[i % 3]; return p; }
// Quita lo que todavía no se puede dibujar: casillas vacías, rectas sin dirección, planos degenerados.
const finito = x => Array.isArray(x) ? x.every(finito) : Number.isFinite(x), nulo = v => v.every(x => Math.abs(x) < 1e-9);
export function limpia(figuras) {
  return figuras.flat(3).filter(it => {
    if (!it || !it.k) return false;
    for (const c of ['v', 'p', 'd', 'a', 'b', 'u', 'des', 'pts']) if (it[c] !== undefined && !finito(it[c])) return false;
    if (it.k === 'F' && !finito(it.f(.37)) || it.k === 'Im' && !finito(it.f(.37, .41)) || it.k === 'Su' && !finito(it.f(it.u[0], it.v[1]))) return false;
    if (it.k === 'L') return !nulo(it.d);
    if (it.k === 'Pl') return !nulo([it.u[1] * it.v[2] - it.u[2] * it.v[1], it.u[2] * it.v[0] - it.u[0] * it.v[2], it.u[0] * it.v[1] - it.u[1] * it.v[0]]);
    if (it.k === 'Re') return Math.abs(it.u[0] * it.v[1] - it.u[1] * it.v[0]) > 1e-9;
    return true;
  });
}
