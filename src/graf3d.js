import * as THREE from 'three';
import { alcance, pasoGrilla } from './util.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
// Espacio 3D. Ejes como en el libro: x rojo, y verde, z azul. Se redibuja sólo cuando algo cambia.
export function graf3d(host, cfg, estado) {
  let N = cfg.view || 4, ren;
  try { ren = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { host.insertAdjacentHTML('beforeend', '<p class="aviso">Este navegador no pudo iniciar los gráficos 3D (WebGL). Probá con Chrome, Edge o Firefox actualizados.</p>'); return { dibujar() { }, cerrar() { } }; }
  const cv = ren.domElement; cv.className = 'g-lienzo'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', cfg.alt || 'Gráfico en el espacio, se gira arrastrando'); host.append(cv);
  const css = n => getComputedStyle(host).getPropertyValue('--' + n).trim(), col = n => new THREE.Color(css(n));
  const esc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, .1, 400); cam.up.set(0, 0, 1);
  const dir = new THREE.Vector3(...(cfg.cam || [1.5, .75, .75])).normalize(); cam.position.copy(dir.multiplyScalar(N * 4.4));
  esc.add(new THREE.AmbientLight(0xffffff, 1.7)); const luz = new THREE.DirectionalLight(0xffffff, 1.8); esc.add(luz);
  const ctl = new OrbitControls(cam, cv); ctl.enablePan = false; ctl.enableZoom = false; ctl.rotateSpeed = .8;
  const v3 = p => new THREE.Vector3(...p), base = new THREE.Group(), g = new THREE.Group(); esc.add(base, g);
  let W = 0, pend = false; const pintar = () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; luz.position.copy(cam.position); ren.render(esc, cam); }); } };
  ctl.addEventListener('change', pintar);
  const limpiar = grupo => { grupo.traverse(o => { o.geometry?.dispose(); if (o.material) { o.material.map?.dispose(); o.material.dispose(); } }); grupo.clear(); };
  function rotulo(t, p, color, tam = 1) {
    if (!t) return; const c = document.createElement('canvas'), x = c.getContext('2d'), f = '600 44px "Zilla Slab", serif'; x.font = f; const w = Math.ceil(x.measureText(t).width) + 20;
    c.width = w; c.height = 60; x.font = f; x.lineWidth = 9; x.lineJoin = 'round'; x.strokeStyle = css('fondo-g'); x.strokeText(t, 10, 44); x.fillStyle = color; x.fillText(t, 10, 44);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false })); s.material.map.colorSpace = THREE.SRGBColorSpace; s.scale.set(w / 60 * N * .17 * tam, N * .17 * tam, 1); s.position.copy(v3(p)); s.renderOrder = 9; return s;
  }
  function tubo(a, b, color, r, gui) {
    const A = v3(a), B = v3(b), n = A.distanceTo(B), h = new THREE.Group(); if (n < 1e-6) return h; const m = new THREE.MeshLambertMaterial({ color });
    const tramos = gui ? Math.max(3, Math.round(n / (N * .09))) : 1;
    for (let i = 0; i < tramos; i++) { const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, n / tramos * (gui ? .55 : 1), 10), m); o.position.lerpVectors(A, B, (i + .5) / tramos); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); h.add(o); }
    return h;
  }
  function vector(o, v, color, r) {
    const n = Math.hypot(...v), h = new THREE.Group(); if (n < 1e-6) { const s = new THREE.Mesh(new THREE.SphereGeometry(r * 2.4, 14, 10), new THREE.MeshLambertMaterial({ color })); s.position.copy(v3(o)); h.add(s); return h; }
    const t = Math.min(N * .13, n * .5), fin = o.map((x, i) => x + v[i]), cor = o.map((x, i) => x + v[i] * (1 - t / n)); h.add(tubo(o, cor, color, r));
    const k = new THREE.Mesh(new THREE.ConeGeometry(r * 2.8, t, 16), new THREE.MeshLambertMaterial({ color })); k.position.copy(v3(cor).lerp(v3(fin), .5)); k.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v3(v).normalize()); h.add(k); return h;
  }
  function malla(f, nu, nv, color, op, rejilla = true) { // superficie paramétrica + líneas de coordenadas
    const p = [], ix = [], lin = [];
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) p.push(...f(i / nu, j / nv));
    const id = (i, j) => i * (nv + 1) + j; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) ix.push(id(i, j), id(i + 1, j), id(i, j + 1), id(i + 1, j), id(i + 1, j + 1), id(i, j + 1));
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); ge.setIndex(ix); ge.computeVertexNormals();
    const h = new THREE.Group(); h.add(new THREE.Mesh(ge, new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide, transparent: true, opacity: op, depthWrite: false })));
    if (rejilla) {
      const su = Math.max(1, nu / 8), sv = Math.max(1, nv / 8);
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { if (i < nu && j % sv === 0) lin.push(id(i, j), id(i + 1, j)); if (j < nv && i % su === 0) lin.push(id(i, j), id(i, j + 1)); }
      const gl = new THREE.BufferGeometry(); gl.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); gl.setIndex(lin); h.add(new THREE.LineSegments(gl, new THREE.LineBasicMaterial({ color, transparent: true, opacity: .45 })));
    }
    return h;
  }
  function ejes() {
    limpiar(base); const pts = []; for (let i = -Math.floor(N / pasoGrilla(N / 8)) * pasoGrilla(N / 8); i <= N; i += pasoGrilla(N / 8)) pts.push(i, -N, 0, i, N, 0, -N, i, 0, N, i, 0);
    const ge = new THREE.BufferGeometry(); ge.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); base.add(new THREE.LineSegments(ge, new THREE.LineBasicMaterial({ color: col('grilla3') })));
    [['x', [1, 0, 0], 'c-b'], ['y', [0, 1, 0], 'c-c'], ['z', [0, 0, 1], 'c-a']].forEach(([n, d, k]) => { base.add(vector(d.map(x => -x * N), d.map(x => x * 2.1 * N), col(k), N * .006)); base.add(rotulo(n, d.map(x => x * 1.2 * N), css(k), .9)); });
  }
  function dibujar() {
    const figuras = cfg.items(estado);
    if (cfg.f) { const v = alcance(figuras, cfg.view || 4, [0, 0, 0]); if (v !== N) { cam.position.multiplyScalar(v / N); N = v; ejes(); } }
    limpiar(g); const r = N * .013;
    for (const it of figuras) {
      if (!it) continue; const cc = css('c-' + it.col), co = new THREE.Color(cc), ad = o => o && g.add(o);
      if (it.k === 'V') { const o = it.des || [0, 0, 0]; ad(vector(o, it.v, co, r)); const n = Math.hypot(...it.v) || 1; ad(rotulo(it.lab, o.map((x, i) => x + it.v[i] * (1 + N * .12 / n)), cc)); }
      if (it.k === 'P') { const s = new THREE.Mesh(new THREE.SphereGeometry(r * 2.6, 18, 12), new THREE.MeshLambertMaterial({ color: co })); s.position.copy(v3(it.p)); ad(s); ad(rotulo(it.lab, [it.p[0], it.p[1], it.p[2] + N * .13], cc)); }
      if (it.k === 'S') ad(tubo(it.a, it.b, co, r * .6, it.gui));
      if (it.k === 'L') { const n = Math.hypot(...it.d), d = it.d.map(x => x / n * N * 1.25); ad(tubo(it.p.map((x, i) => x - d[i]), it.p.map((x, i) => x + d[i]), co, r * .85, it.gui)); ad(rotulo(it.lab, it.p.map((x, i) => x + d[i] * 1.06), cc)); }
      if (it.k === 'Pl') { // se ortonormaliza para dibujar un cuadrado
        const n = Math.hypot(...it.u), a = it.u.map(x => x / n), pr = it.v.reduce((s, x, i) => s + x * a[i], 0), w = it.v.map((x, i) => x - pr * a[i]), m = Math.hypot(...w); if (m < 1e-6) continue; const b = w.map(x => x / m), k = N * .95;
        const f = (s, t) => it.p.map((x, i) => x + (2 * s - 1) * k * a[i] + (2 * t - 1) * k * b[i]); ad(malla(f, 8, 8, co, .3)); ad(rotulo(it.lab, f(1.03, 1.03), cc));
      }
      if (it.k === 'Po') { const p = it.pts, q = p.length === 4 ? (s, t) => p[0].map((_, i) => (1 - s) * (1 - t) * p[0][i] + s * (1 - t) * p[1][i] + s * t * p[2][i] + (1 - s) * t * p[3][i]) : null; if (q) ad(malla(q, 2, 2, co, .35, false)); }
      if (it.k === 'Su') ad(malla((s, t) => it.f(it.u[0] + s * (it.u[1] - it.u[0]), it.v[0] + t * (it.v[1] - it.v[0])), 40, 40, co, .5));
    }
    pintar();
  }
  function medir() { const w = host.clientWidth; if (!w || w === W) return; W = w; const h = Math.min(430, Math.max(290, w * .74)); ren.setPixelRatio(Math.min(2, devicePixelRatio || 1)); ren.setSize(w, h); cam.aspect = w / h; cam.fov = w < h * 1.1 ? 42 : 35; cam.updateProjectionMatrix(); pintar(); }
  const ro = new ResizeObserver(medir); ejes(); medir(); dibujar(); ro.observe(host);
  document.fonts?.ready.then(() => { if (cv.isConnected) { ejes(); dibujar(); } });
  return { dibujar() { dibujar(); }, tema() { ejes(); dibujar(); }, acercar(k) { cam.position.multiplyScalar(k); pintar(); }, cerrar() { ro.disconnect(); ctl.dispose(); limpiar(g); limpiar(base); ren.dispose(); ren.forceContextLoss(); } };
}
