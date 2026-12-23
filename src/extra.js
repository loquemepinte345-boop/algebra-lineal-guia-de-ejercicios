// Ejercicios agregados a los niveles del libro. Van siempre al final de cada nivel: sumar otros sólo al final de su lista.
import { V, P, L, S, Pl, F, Im, Su, vf, mc, mu, nu, ve, ma, R as r } from './dsl.js';
import { cerca, mas, por, punto, norma, mul, T, paralelo, mismaGen, diagonaliza, diagonalizaOrt } from './mates.js';
import { W2, W3, wv, wcoef, wsol, wmat, winv, wcols, wdist, wproy, wpunto, wang, wdet, wop, wlam, wav, wP, wnuc, wq2, wajuste, wdim, cuadrica, recta, plano, circulo, esfera, letra, paralelogramo, caja, num, tup, fin, todo } from './vivo.js';
const O2 = [0, 0], O3 = [0, 0, 0], cu = (l, c, col) => [].concat(cuadrica(l, c, col) || []), sup = f => [Su((u, v) => [u, v, f(u, v)], [-2, 2], [-2, 2], 'b')];
export const EXTRA = {
1: [
ve(r`Con las operaciones usuales de $\R^2$, despejá $\vv x$ de $2\vv x+(3,-1)=(1,5)$.`, r`$\vv x=$`, [-1, 3], r`Se suma el opuesto de $(3,-1)$: $2\vv x=(-2,6)$. Después se multiplica por $\tfrac12$.`, { w: W2(q => [V([3, -1], 'a', '(3,−1)'), P([1, 5], 'c', '(1,5)'), V(por(2, q), 'b', '2x', [3, -1])], { view: 6, i: q => r`$2\vv x+(3,-1)=${tup(mas([3, -1], q, 2))}$` }) }),
nu(r`Sean $f(x)=x^2+1$ y $g(x)=2x-1$. ¿Cuánto vale la función $2f-3g$ en $x=1$?`, [['(2f-3g)(1)=', 1]], r`$2f(1)-3g(1)=2\cdot2-3\cdot1=1$. Las operaciones entre funciones se hacen punto a punto.`, { w: W2(q => [F(x => x * x + 1, 'a', ''), F(x => 2 * x - 1, 'c', ''), F(x => 2 * x * x - 6 * x + 5, 'g', ''), P([1, q[0]], 'b', 'tu valor')], { view: 4, c: [1, 2], pie: 'Azul f, verde g, gris 2f − 3g. Tu punto tiene que caer sobre la gris.' }) }),
],
2: [
mu(r`¿Cuáles de estos conjuntos son subespacios de $\R^2$?`, [r`La recta $y=2x$`, r`La recta $y=2x+1$`, r`La parábola $y=x^2$`, r`$\{(0,0)\}$`, r`Todo $\R^2$`], [0, 3, 4], r`La recta $y=2x+1$ no contiene al origen. En la parábola están $(1,1)$ y $(-1,1)$, pero no su suma $(0,2)$. Los únicos subespacios de $\R^2$ son $\{\0\}$, las rectas por el origen y todo $\R^2$.`, { w: wop(2, P(O2, 'g', '0'), [F(x => 2 * x, 'a', ''), F(x => 2 * x + 1, 'b', ''), F(x => x * x, 'c', ''), P(O2, 'd', ''), paralelogramo([12, 0], [0, 12], 'e', [-6, -6])], { view: 4 }) }),
nu(r`¿Para qué valor de $k$ el conjunto $\{(x,y)\,/\,y=3x+k-2\}$ es un subespacio de $\R^2$?`, [['k=', 2]], r`Tiene que contener a $(0,0)$: $0=k-2$. Con $k=2$ queda la recta $y=3x$, que sí es subespacio.`, { w: W2(q => [P(O2, 'a', '0'), F(x => 3 * x + q[0] - 2, 'b', '')], { view: 5 }) }),
mu(r`¿Cuáles son subespacios de $\R^3$?`, [r`El plano $x-y+z=0$`, r`El plano $z=1$`, r`La recta $\{t(1,1,2)\}$`, r`La esfera $x^2+y^2+z^2=4$`], [0, 2], r`$z=1$ y la esfera no contienen al vector nulo.`, { w: wop(3, P(O3, 'a', '0'), [plano([1, -1, 1, 0], 'b'), plano([0, 0, 1, 1], 'c'), L(O3, [1, 1, 2], 'd'), esfera(O3, 2, 'e')], { view: 3 }) }),
],
3: [
nu(r`Hallá $k_1$ y $k_2$ tales que $k_1(1,2)+k_2(3,-1)=(5,3)$.`, [['k_1=', 2], ['k_2=', 1]], r`$k_1+3k_2=5$ y $2k_1-k_2=3$. De la segunda, $k_2=2k_1-3$; reemplazando, $7k_1=14$.`, { w: wcoef([[1, 2], [3, -1]], [5, 3], { view: 6 }) }),
nu(r`¿Para qué valor de $k$ está $(1,2,k)$ en $\gen{(1,0,1),(0,1,1)}$?`, [['k=', 3]], r`Las dos primeras componentes obligan a que la combinación sea $1(1,0,1)+2(0,1,1)=(1,2,3)$.`, { w: W3(q => [Pl(O3, [1, 0, 1], [0, 1, 1], 'g'), V([1, 0, 1], 'a'), V([0, 1, 1], 'c'), V([1, 2, q[0]], 'b', 'tu vector')], { view: 4 }) }),
ve(r`$\gen{(1,0,1),(0,1,1)}$ es un plano $ax+by+cz=0$. Dá $(a,b,c)$.`, r`$(a,b,c)=$`, [1, 1, -1], r`Con $(1,0,1)$: $a+c=0$. Con $(0,1,1)$: $b+c=0$. Tomando $c=-1$, $x+y-z=0$. Sirve cualquier múltiplo no nulo.`, { ok: v => paralelo(v, [1, 1, -1]), w: W3(q => [V([1, 0, 1], 'a', 'v₁'), V([0, 1, 1], 'c', 'v₂'), plano([...q, 0], 'b', 'tu plano')], { view: 3 }) }),
],
4: [
nu(r`¿Para qué valor de $k$ es LD el conjunto $\{(1,2),(3,k)\}$?`, [['k=', 6]], r`Tienen que ser proporcionales: $(3,k)=3(1,2)$.`, { w: W2(q => [L(O2, [1, 2], 'g', '', true), V([1, 2], 'a', 'v₁'), V([3, q[0]], 'b', 'v₂')], { view: 7 }) }),
nu(r`¿Para qué valor de $k$ es LD el conjunto $\{(1,0,1),(0,1,1),(1,1,k)\}$?`, [['k=', 2]], r`$(1,1,k)$ tiene que ser combinación de los otros dos: sólo puede ser $(1,0,1)+(0,1,1)=(1,1,2)$.`, { w: W3(q => [V([1, 0, 1], 'a', 'v₁'), V([0, 1, 1], 'c', 'v₂'), V([1, 1, q[0]], 'b', 'v₃'), fin(q[0]) && caja([1, 0, 1], [0, 1, 1], [1, 1, q[0]], 'g')], { view: 3, i: q => r`$\det=${num(q[0] - 2)}$`, pie: 'La caja que arman los tres. Son LD cuando se aplasta.' }) }),
nu(r`Los vectores $(1,1),(-1,1),(1,5)$ son LD. Escribí el tercero como $a(1,1)+b(-1,1)$.`, [['a=', 3], ['b=', 2]], r`$a-b=1$ y $a+b=5$: sumando, $2a=6$.`, { w: wcoef([[1, 1], [-1, 1]], [1, 5], { view: 6 }) }),
],
5: [
nu(r`¿Cuál es la dimensión de $\gen{(1,-1,0),(0,1,-1),(1,0,-1)}$?`, [[r`\dim=`, 2]], r`$(1,0,-1)=(1,-1,0)+(0,1,-1)$, así que sobra uno. Los otros dos son LI: es el plano $x+y+z=0$.`, { w: wdim([[1, -1, 0], [0, 1, -1], [1, 0, -1]], [0, 1], { view: 3 }) }),
ma(r`Dá una base del plano $x+2y-z=0$, un vector por fila.`, r`$B:$`, [[1, 0, 1], [0, 1, 2]], r`$z=x+2y$: con $x=1,y=0$ sale $(1,0,1)$ y con $x=0,y=1$ sale $(0,1,2)$. Vale cualquier otro par LI del plano.`, { ok: M => mismaGen(M, [[1, 0, 1], [0, 1, 2]]), w: W3(q => [plano([1, 2, -1, 0], 'g'), q.map((v, i) => V(v, 'bc'[i], 'fila ' + (i + 1)))], { view: 4, i: q => q.map((v, i) => r`Fila ${i + 1}: $x+2y-z=${num(v[0] + 2 * v[1] - v[2])}$`).join(', &ensp;') }) }),
],
6: [
ma(r`$\R^2=U\oplus W$ con $U=\gen{(1,1)}$ y $W=\gen{(1,-2)}$. Descomponé $\vv v=(4,1)$: fila 1, la parte de $U$; fila 2, la parte de $W$.`, '', [[3, 3], [1, -2]], r`$a+b=4$ y $a-2b=1$ dan $b=1$, $a=3$: $(4,1)=(3,3)+(1,-2)$.`, { w: W2(q => [L(O2, [1, 1], 'a', 'U'), L(O2, [1, -2], 'c', 'W'), V([4, 1], 'g', 'v'), V(q[0], 'b', 'fila 1'), V(q[1], 'd', 'fila 2', q[0])], { view: 5, i: q => r`Suma: $${tup(mas(q[0], q[1]))}$` }) }),
ve(r`Dá un generador de $U\cap W$ si $U:\;x+y-z=0$ y $W:\;x-y=0$.`, r`$U\cap W$:`, [1, 1, 2], r`$x=y$ y entonces $z=2x$: la recta $\gen{(1,1,2)}$.`, { ok: v => paralelo(v, [1, 1, 2]), w: W3(q => [plano([1, 1, -1, 0], 'a', 'U'), plano([1, -1, 0, 0], 'c', 'W'), V(q, 'b', 'tu vector')], { view: 3 }) }),
],
7: [
nu(r`¿Para qué valor de $k$ pertenece $(5,k)$ a la variedad $A=(1,2)+\gen{(2,-1)}$?`, [['k=', 0]], r`$(1+2t,\,2-t)$: $1+2t=5$ da $t=2$, y entonces $k=0$.`, { w: W2(q => [L([1, 2], [2, -1], 'a', 'A'), P([1, 2], 'a', 'p'), P([5, q[0]], 'b', '(5,k)')], { view: 6 }) }),
nu(r`Las rectas $x+2y=c$ son todas paralelas. ¿Qué $c$ corresponde a la que pasa por $(3,1)$?`, [['c=', 5]], r`$3+2\cdot1=5$. Todas tienen el mismo subespacio asociado, $x+2y=0$.`, { w: W2(q => [recta([1, 2, 0], 'g', '', true), P([3, 1], 'a', '(3,1)'), recta([1, 2, q[0]], 'b', '')], { view: 5 }) }),
ve(r`Hallá la intersección de $A=(0,1)+\gen{(1,1)}$ con $B:\;x+y=5$.`, r`$A\cap B:$`, [2, 3], r`$(t,1+t)$ en $x+y=5$: $2t+1=5$, $t=2$.`, { w: W2(q => [L([0, 1], [1, 1], 'a', 'A'), recta([1, 1, 5], 'c', 'B'), P(q, 'b', 'tu punto')], { view: 6 }) }),
],
8: [
ve(r`Hallá las coordenadas de $\vv v=(1,8)$ en la base $B=((1,2),(-1,1))$.`, r`$\co{\vv v}{B}=$`, [3, 2], r`$a-b=1$ y $2a+b=8$: sumando, $3a=9$.`, { w: wcoef([[1, 2], [-1, 1]], [1, 8], { view: 9 }) }),
ve(r`Si $\co{\vv v}{B}=(2,-1)$ con $B=((2,1),(-1,3))$, hallá $\vv v$.`, r`$\vv v=$`, [5, -1], r`$2(2,1)-1(-1,3)=(4+1,\;2-3)$.`, { w: W2(q => [V([2, 1], 'g', 'b₁'), V([-1, 3], 'g', 'b₂'), V([4, 2], 'a', '2b₁'), V([1, -3], 'c', '−b₂', [4, 2]), V(q, 'b', 'tu vector')], { view: 6 }) }),
ma(r`$B=((2,1),(-1,3))$ y $C$ es la base canónica. Hallá la matriz $P$ tal que $\co{\vv v}{C}=P\,\co{\vv v}{B}$.`, r`$P=$`, [[2, -1], [1, 3]], r`Las columnas de $P$ son las coordenadas en $C$ de los vectores de $B$, o sea los mismos vectores puestos en columna.`, { w: wcols({ view: 5, base: [V([2, 1], 'g', 'b₁'), V([-1, 3], 'g', 'b₂')] }) }),
],
9: [
nu(r`En $\R^2$ con $\pin{\vv u}{\vv v}=2u_1v_1+3u_2v_2$, sean $\vv u=(1,-2)$ y $\vv v=(4,1)$. Calculá:`, [[r`\pin{\vv u}{\vv v}=`, 2], [r`\nor{\vv u}=`, 'sqrt(14)']], r`$2\cdot4+3\cdot(-2)=2$ y $\nor{\vv u}=\sqrt{2\cdot1+3\cdot4}=\sqrt{14}$.`, { w: W2(q => [V([1, -2], 'a', 'u'), V([4, 1], 'c', 'v'), Im((x, y) => 2 * x * x + 3 * y * y - q[1] ** 2, 'b')], { view: 5, pie: 'En rojo, los vectores cuya norma es la que escribís. Con este producto interno es una elipse, y tiene que pasar por la punta de u.' }) }),
nu(r`Con el producto usual, calculá la distancia entre $(1,2)$ y $(4,-2)$.`, [['d=', 5]], r`$\nor{(3,-4)}=\sqrt{9+16}=5$.`, { w: wdist([1, 2], P([4, -2], 'c', 'v'), { view: 7, nom: 'u' }) }),
nu(r`Con el producto usual, ¿qué ángulo (en grados) forman $(1,1)$ y $(1,0)$?`, [[r`\alpha=`, 45]], r`$\cos\alpha=\dfrac1{\sqrt2}$.`, { w: wang([1, 1], [1, 0], { view: 2 }) }),
],
10: [
nu(r`¿Para qué valor de $k$ son ortogonales $(2,k)$ y $(3,-4)$?`, [['k=', 3 / 2]], r`$6-4k=0$.`, { w: W2(q => [L(O2, [4, 3], 'g', '', true), V([3, -4], 'a', 'u'), V([2, q[0]], 'b', 'v')], { view: 5, i: q => r`Producto interno: $${num(6 - 4 * q[0])}$` }) }),
ve(r`Hallá la proyección de $\vv u=(1,2,3)$ sobre $\vv v=(1,1,1)$.`, r`$\proy{\vv v}\vv u=$`, [2, 2, 2], r`$\dfrac{1+2+3}{3}(1,1,1)$.`, { w: wproy([1, 2, 3], [1, 1, 1], { view: 4 }) }),
ve(r`Dá un vector no nulo ortogonal a la vez a $(1,2,0)$ y a $(0,1,1)$.`, r`$\vv w=$`, [2, -1, 1], r`$x+2y=0$ e $y+z=0$: con $y=-1$, $(2,-1,1)$. También sale con el producto vectorial.`, { ok: v => paralelo(v, [2, -1, 1]), w: W3(q => [V([1, 2, 0], 'a', 'u'), V([0, 1, 1], 'c', 'v'), V(q, 'b', 'tu vector')], { view: 3, i: q => r`$\vv w\cdot\vv u=${num(q[0] + 2 * q[1])},\quad\vv w\cdot\vv v=${num(q[1] + q[2])}$` }) }),
],
11: [
ma(r`Aplicá Gram-Schmidt a $\vv u_1=(1,1)$, $\vv u_2=(3,1)$, en ese orden y sin normalizar. Fila 1: $\vv w_1$. Fila 2: $\vv w_2$.`, '', [[1, 1], [1, -1]], r`$\vv w_2=(3,1)-\tfrac42(1,1)=(1,-1)$.`, { w: W2(q => [V([1, 1], 'g', 'u₁'), V([3, 1], 'g', 'u₂'), V(q[0], 'b', 'w₁'), V(q[1], 'c', 'w₂')], { view: 4, i: q => r`$\vv w_1\cdot\vv w_2=${num(punto(q[0], q[1]))}$` }) }),
ve(r`Sean $\vv u_1=(1,1,0)$ y $\vv u_2=(1,0,1)$. Con $\vv w_1=\vv u_1$, calculá $\vv w_2$ por Gram-Schmidt.`, r`$\vv w_2=$`, [1 / 2, -1 / 2, 1], r`$(1,0,1)-\tfrac12(1,1,0)$.`, { w: W3(q => [Pl(O3, [1, 1, 0], [1, 0, 1], 'g'), V([1, 1, 0], 'a', 'w₁'), V([1, 0, 1], 'c', 'u₂'), V(q, 'b', 'tu w₂')], { view: 2, i: q => r`$\vv w_2\cdot\vv w_1=${num(q[0] + q[1])}$` }) }),
],
12: [
ve(r`Dá un generador de $W^\perp$ si $W=\gen{(1,0,2),(0,1,-1)}$.`, r`$W^\perp$:`, [-2, 1, 1], r`$x+2z=0$ e $y-z=0$: con $z=1$, $(-2,1,1)$.`, { ok: v => paralelo(v, [-2, 1, 1]), w: W3(q => [Pl(O3, [1, 0, 2], [0, 1, -1], 'g', 'W'), V([1, 0, 2], 'a'), V([0, 1, -1], 'c'), V(q, 'b', 'tu vector')], { view: 3 }) }),
nu(r`Calculá la distancia de $(1,5)$ a $W=\gen{(2,1)}$.`, [['d=', '9/sqrt(5)']], r`$W:\;x-2y=0$ y $\dfrac{|1-10|}{\sqrt5}$. Es la norma de la componente de $(1,5)$ en $W^\perp$.`, { w: wdist([1, 5], L(O2, [2, 1], 'c', 'W'), { view: 7 }) }),
ve(r`Hallá la proyección ortogonal de $\vv u=(1,2,6)$ sobre $W=\gen{(1,0,1),(0,1,0)}$.`, r`$\proy W\vv u=$`, [7 / 2, 2, 7 / 2], r`Los generadores son ortogonales: $\tfrac72(1,0,1)+2(0,1,0)$.`, { w: W3(q => [Pl(O3, [1, 0, 1], [0, 1, 0], 'g', 'W'), V([1, 2, 6], 'a', 'u'), V(q, 'b', 'tu vector'), todo(q) && S(q, [1, 2, 6])], { view: 6, i: q => r`Lo que falta, por cada generador: $${num(7 - q[0] - q[2])}$ y $${num(2 - q[1])}$` }) }),
],
13: [
nu(r`Hallá la recta de mínimos cuadrados para $(0,0),(1,2),(2,2),(3,4)$.`, [[r`\beta_0=`, 1 / 5], [r`\beta_1=`, 6 / 5]], r`$\m{4&6\\6&14}X=\m{8\\18}$, con determinante $20$: $\beta_0=\tfrac{112-108}{20}$ y $\beta_1=\tfrac{72-48}{20}$.`, { w: wajuste([[0, 0], [1, 2], [2, 2], [3, 4]], { view: 3, c: [1.5, 2] }) }),
nu(r`¿Qué <b>constante</b> $y=c$ aproxima mejor, por mínimos cuadrados, a $(0,1),(1,2),(2,6)$?`, [['c=', 3]], r`$A$ es una columna de unos: $3c=1+2+6$. La mejor constante es el promedio.`, { w: wajuste([[0, 1], [1, 2], [2, 6]], { view: 4, c: [1, 3] }) }),
],
14: [
nu(r`Calculá $\det\m{3&1\\-2&4}$.`, [[r`\det=`, 14]], r`$3\cdot4-1\cdot(-2)$.`, { w: wdet([[3, 1], [-2, 4]], { view: 6 }) }),
nu(r`Hallá los dos valores de $k$ que anulan $\det\m{k&2\\3&k-1}$.`, [[r`k_{\text{menor}}=`, -2], [r`k_{\text{mayor}}=`, 3]], r`$k^2-k-6=(k-3)(k+2)$.`, { w: W2(q => q.map((k, i) => paralelogramo([k, 3], [2, k - 1], 'bc'[i])), { view: 7, i: q => q.map(k => r`$k=${num(k)}:\;\det=${num(k * k - k - 6)}$`).join(', &ensp;'), pie: 'El paralelogramo de las columnas para cada k: se aplasta cuando el determinante es 0.' }) }),
nu(r`Calculá el volumen del paralelepípedo de aristas $(1,0,2)$, $(0,3,1)$ y $(1,1,0)$.`, [['V=', 7]], r`$\det\m{1&0&2\\0&3&1\\1&1&0}=1(0-1)+2(0-3)=-7$, y el volumen es su valor absoluto.`, { w: wdet([[1, 0, 1], [0, 3, 1], [2, 1, 0]], { view: 4 }) }),
],
15: [
ma(r`Calculá la inversa de $A=\m{2&1\\5&3}$.`, r`$A^{-1}=$`, [[3, -1], [-5, 2]], r`$\det A=1$, así que la inversa es la adjunta.`, { w: winv([[2, 1], [5, 3]], { view: 12 }) }),
nu(r`Resolvé por Cramer: $\begin{cases}x+2y=5\\3x-y=1\end{cases}$`, [['x=', 1], ['y=', 2]], r`$\det A=-7$, $\det A_1=-5-2=-7$, $\det A_2=1-15=-14$.`, { w: wsol([[1, 2, 5], [3, -1, 1]], { view: 5 }) }),
nu(r`¿Para qué valor de $k$ <b>no</b> se puede aplicar Cramer a $\begin{cases}x+2y=3\\2x+ky=1\end{cases}$?`, [['k=', 4]], r`$\det A=k-4$. Con $k=4$ las rectas son paralelas.`, { w: W2(q => [recta([1, 2, 3], 'a', 'r₁'), recta([2, q[0], 1], 'b', 'r₂')], { view: 5, i: q => r`$\det A=${num(q[0] - 4)}$` }) }),
],
16: [
nu(r`Hallá los valores propios de $A=\m{4&1\\2&3}$.`, [[r`\lambda_{\text{menor}}=`, 2], [r`\lambda_{\text{mayor}}=`, 5]], r`$\lambda^2-7\lambda+10=(\lambda-2)(\lambda-5)$.`, { w: wlam([[4, 1], [2, 3]]) }),
ve(r`Dá un vector propio de $A=\m{4&1\\2&3}$ asociado a $\lambda=5$.`, r`$X=$`, [1, 1], r`$(5I-A)X=\0$: $x-y=0$.`, { ok: v => paralelo(v, [1, 1]), w: wav([[4, 1], [2, 3]], { view: 7 }) }),
ma(r`Escribí la matriz de la proyección ortogonal sobre la recta $y=x$.`, r`$A=$`, [[1 / 2, 1 / 2], [1 / 2, 1 / 2]], r`$e_1$ y $e_2$ se proyectan ambos en $(\tfrac12,\tfrac12)$. Sus valores propios son $1$ (vectores de la recta) y $0$ (los perpendiculares).`, { w: wmat({ view: 3, base: L(O2, [1, 1], 'g', '', true) }) }),
],
17: [
ma(r`Dá una matriz $P$ que diagonalice a $A=\m{4&1\\2&3}$, cuyos valores propios son $5$ y $2$.`, r`$P=$`, [[1, 1], [1, -2]], r`$V_5=\gen{(1,1)}$ y, de $(2I-A)X=\0$, $2x+y=0$: $V_2=\gen{(1,-2)}$.`, { ok: M => diagonaliza(M, [[4, 1], [2, 3]]), w: wP([[4, 1], [2, 3]], { view: 7 }) }),
ma(r`Calculá $A^5$ para $A=\m{2&1\\0&1}$.`, r`$A^5=$`, [[32, 31], [0, 1]], r`$P=\m{1&1\\0&-1}$ y $D=\m{2&0\\0&1}$: $A^5=P\m{32&0\\0&1}P^{-1}=\m{32&31\\0&1}$.`, { w: wcols({ view: 35, base: V([4, 0], 'g', 'A²e₁') }) }),
],
18: [
ma(r`Dá una matriz <b>ortogonal</b> $P$ que diagonalice a $A=\m{2&1\\1&2}$.`, r`$P=$`, [['1/sqrt(2)', '-1/sqrt(2)'], ['1/sqrt(2)', '1/sqrt(2)']], r`$V_3=\gen{(1,1)}$ y $V_1=\gen{(-1,1)}$, divididos por su norma $\sqrt2$.`, { ok: M => diagonalizaOrt(M, [[2, 1], [1, 2]]), w: wP([[2, 1], [1, 2]], { view: 3, i: q => { const c = T(q); return r`$\vv p_1\cdot\vv p_2=${num(punto(c[0], c[1]))},\quad\nor{\vv p_1}=${num(norma(c[0]))},\quad\nor{\vv p_2}=${num(norma(c[1]))}$`; } }) }),
nu(r`¿Para qué valor de $k$ es $\m{1&2\\k&4}$ diagonalizable ortogonalmente?`, [['k=', 2]], r`Tiene que ser simétrica.`, { w: W2(q => { const d = Math.sqrt(9 + 8 * q[0]); return [1, -1].map((s, i) => [L(O2, [2, (3 + s * d) / 2], 'g', '', true), V([2, (3 + s * d) / 2], 'bc'[i], 'p' + '₁₂'[i])]); }, { view: 6, i: q => 9 + 8 * q[0] < 0 ? 'Con ese $k$ no hay vectores propios reales.' : 'Las direcciones propias con el $k$ que escribís. ¿Son perpendiculares?' }) }),
],
19: [
ve(r`$F:\R^2\to\R^2$ es lineal, $F(1,0)=(2,1)$ y $F(0,1)=(-1,3)$. Calculá $F(3,2)$.`, r`$F(3,2)=$`, [4, 9], r`$3(2,1)+2(-1,3)=(6-2,\;3+6)$.`, { w: W2(q => [V([2, 1], 'a', 'F(e₁)'), V([-1, 3], 'c', 'F(e₂)'), V([6, 3], 'a', ''), V([-2, 6], 'c', '', [6, 3]), V(q, 'b', 'tu vector')], { view: 10 }) }),
ma(r`Escribí la matriz $A$ de $F(x,y)=(x+2y,\,y)$.`, r`$A=$`, [[1, 2], [0, 1]], r`$F(1,0)=(1,0)$ y $F(0,1)=(2,1)$ son las columnas. Es un deslizamiento horizontal.`, { w: wmat({ view: 6 }) }),
mc(r`¿Qué efecto tiene $L_A$ con $A=\m{0&1\\1&0}$?`, [r`Refleja respecto de $y=x$`, r`Rota $90^\circ$ en sentido antihorario`, r`Refleja respecto del eje $x$`, r`Rota $180^\circ$`], 0, r`$(x,y)\to(y,x)$. La rotación de $90^\circ$ sería $\m{0&-1\\1&0}$.`, { w: wop(2, [letra([[1, 0], [0, 1]], 'g'), L(O2, [1, 1], 'g', '', true)], [[[0, 1], [1, 0]], [[0, -1], [1, 0]], [[1, 0], [0, -1]], [[-1, 0], [0, -1]]].map(M => [letra(M, 'b'), V([M[0][0], M[1][0]], 'a', 'e₁→'), V([M[0][1], M[1][1]], 'c', 'e₂→')]), { view: 3, pie: 'La F según el efecto elegido. Compará las flechas con las columnas de A.' }) }),
],
20: [
ve(r`Dá un generador del núcleo de $F(x,y)=(2x-6y,\,-x+3y)$.`, r`$N_F$:`, [3, 1], r`Las dos ecuaciones dicen $x=3y$.`, { ok: v => paralelo(v, [3, 1]), w: wnuc([[2, -6], [-1, 3]], { view: 4 }) }),
ve(r`Para la misma $F(x,y)=(2x-6y,\,-x+3y)$, dá un generador de la imagen.`, r`$I_F$:`, [2, -1], r`Las columnas de la matriz son $(2,-1)$ y $(-6,3)$, que son múltiplos.`, { ok: v => paralelo(v, [2, -1]), w: W2((q, s) => [V(q, 'b', 'tu vector'), P(s.x, 'a', '(x,y)'), P([2 * s.x[0] - 6 * s.x[1], 3 * s.x[1] - s.x[0]], 'd', 'F(x,y)')], { view: 9, drag: { x: [2, 1] }, pie: 'Arrastrá el punto azul y mirá por dónde se mueve su imagen.' }) }),
nu(r`Sea $F(x,y,z)=(x,y,0)$, la proyección sobre el plano $xy$.`, [[r`\text{rango}=`, 2], [r`\text{nulidad}=`, 1]], r`La imagen es el plano $xy$ y el núcleo, el eje $z$. $2+1=3$.`, { w: W3(q => { const E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], d = (k, [a, b, c], col, n) => k === 0 ? P(O3, col, n) : k === 1 ? L(O3, a, col, n) : k === 2 ? Pl(O3, a, b, col, n) : k === 3 ? caja(por(4, a), por(4, b), por(4, c), col, [-2, -2, -2]) : null; return [d(q[0], E, 'b', 'imagen'), d(q[1], [E[2], E[1], E[0]], 'c', 'núcleo')]; }, { view: 3, i: q => r`$\text{rango}+\text{nulidad}=${num(q[0] + q[1])}$` }) }),
],
21: [
ma(r`$F(x,y)=(x+y,\,y)$ y $G(x,y)=(-y,\,x)$. Hallá la matriz de $G\circ F$.`, r`$M(G\circ F)=$`, [[0, -1], [1, 1]], r`$G(F(x,y))=G(x+y,y)=(-y,\,x+y)$. En matrices, $\m{0&-1\\1&0}\m{1&1\\0&1}$.`, { w: wmat({ view: 5, base: letra([[1, 1], [0, 1]], 'a'), pie: 'En gris la F original, en azul después de F, en rojo la de tu matriz.' }) }),
nu(r`¿Para qué valor de $k$ <b>deja</b> de ser un isomorfismo $F(x,y)=(x+ky,\,2x+4y)$?`, [['k=', 2]], r`$\det\m{1&k\\2&4}=4-2k=0$.`, { w: W2(q => [paralelogramo([1, 2], [q[0], 4], 'b'), V([1, 2], 'a', 'F(e₁)'), V([q[0], 4], 'c', 'F(e₂)')], { view: 7 }) }),
ma(r`Hallá la matriz de $F^{-1}$ si $F(x,y)=(x+2y,\,y)$.`, r`$M(F^{-1})=$`, [[1, -2], [0, 1]], r`$u=x+2y$, $v=y$: $x=u-2v$, $y=v$.`, { w: winv([[1, 2], [0, 1]], { view: 6 }) }),
],
22: [
ma(r`Sea $F(x,y)=(y,x)$ y $B=((1,1),(1,-1))$. Hallá $M_B(F)$.`, r`$M_B(F)=$`, [[1, 0], [0, -1]], r`$F(1,1)=(1,1)=1\,\vv b_1+0\,\vv b_2$ y $F(1,-1)=(-1,1)=0\,\vv b_1-1\,\vv b_2$.`, { w: W2(q => { const M = T(mul([[1, 1], [1, -1]], q)); return [V([1, 1], 'a', 'b₁'), V([1, -1], 'c', 'b₂'), P([1, 1], 'g', 'F(b₁)'), P([-1, 1], 'g', 'F(b₂)'), V(M[0], 'b', 'col₁'), V(M[1], 'd', 'col₂')]; }, { view: 3, pie: 'Cada columna escrita, usada como coordenadas en B: tiene que terminar en F(b₁) o en F(b₂).' }) }),
ma(r`Escribí la matriz de $F(x,y)=(2x,\,x-y,\,3y)$ en las bases canónicas.`, r`$M(F)=$`, [[2, 0], [1, -1], [0, 3]], r`Las columnas son $F(1,0)=(2,1,0)$ y $F(0,1)=(0,-1,3)$.`, { w: wcols({ d: 3, view: 4, base: Pl(O3, [2, 1, 0], [0, -1, 3], 'g', 'imagen'), pie: 'Las columnas tienen que quedar en el plano imagen de F.' }) }),
],
23: [
nu(r`Las soluciones de $y''-5y'+6y=0$ son $c_1e^{k_1x}+c_2e^{k_2x}$. Hallá $k_1\lt k_2$.`, [['k_1=', 2], ['k_2=', 3]], r`$k^2-5k+6=(k-2)(k-3)$.`, { w: W2(q => q.map((k, i) => F(x => Math.exp(k * x), 'bc'[i], '')), { view: 3, c: [0, 2], i: q => q.map((k, i) => r`$k_${i + 1}^2-5k_${i + 1}+6=${num(k * k - 5 * k + 6)}$`).join(', &ensp;') }) }),
nu(r`La solución de $y'=-\tfrac12y$ con $y(0)=3$ es $y=c\,e^{kx}$. Hallá $c$ y $k$.`, [['c=', 3], ['k=', -1 / 2]], r`$e^{kx}$ es vector propio de la derivada con valor propio $k$, así que $k=-\tfrac12$. Después $y(0)=c=3$.`, { w: W2(q => [P([0, 3], 'a', 'y(0)=3'), L([0, 3], [2, -3], 'g', 'tangente', true), F(x => q[0] * Math.exp(q[1] * x), 'b', '')], { view: 4, c: [1, 2] }) }),
],
24: [
nu(r`$\vv b(\vv x,\vv y)=\m{x_1&x_2}\m{1&2\\0&3}\m{y_1\\y_2}$. Calculá $\vv b((1,1),(2,-1))$.`, [[r`\vv b=`, -3]], r`$\m{1&1}A=\m{1&5}$ y $2-5=-3$.`, { w: wpunto([1, 5], [2, -1], { view: 6, nu: 'xᵀA', nv: 'y' }) }),
ma(r`$\vv b$ es el producto usual de $\R^2$. Hallá su matriz en la base $B=((1,0),(1,1))$.`, r`$\co{\vv b}{B}=$`, [[1, 1], [1, 2]], r`$a_{ij}=\vv b_i\cdot\vv b_j$: $1$, $1$, $1$ y $2$. También $P^TI\,P$ con $P=\m{1&1\\0&1}$.`, { w: W2(q => [V([1, 0], 'a', 'b₁'), V([1, 1], 'c', 'b₂'), Im((x, y) => { const a = x - y, b = y; return q[0][0] * a * a + (q[0][1] + q[1][0]) * a * b + q[1][1] * b * b - 1; }, 'b')], { view: 2, pie: 'En rojo, los vectores con b(x,x) = 1 según tu matriz. Con el producto usual tiene que ser la circunferencia de radio 1.' }) }),
],
25: [
ma(r`Escribí la matriz simétrica de $\vv q(x_1,x_2)=4x_1^2-6x_1x_2+x_2^2$.`, r`$A=$`, [[4, -3], [-3, 1]], r`El $-6$ se reparte en $-3$ y $-3$.`, { w: wq2([[4, -3], [-3, 1]], 2) }),
nu(r`$\vv q=x_1^2+2x_1x_2+k\,x_2^2$ es definida positiva para $k$ grande e indefinida para $k$ chico. ¿En qué valor de $k$ cambia?`, [['k=', 1]], r`$\det\m{1&1\\1&k}=k-1$. En $k=1$, $\vv q=(x_1+x_2)^2$ es semidefinida.`, { w: W3(q => fin(q[0]) ? sup((x, y) => (x * x + 2 * x * y + q[0] * y * y) * .4) : [], { view: 3, i: q => fin(q[0]) ? r`En $(1,-1)$, $\vv q=${num(q[0] - 1)}$` : 'Escribí $k$ para ver el gráfico de $\\vv q$.' }) }),
mc(r`Clasificá $\vv q=2x_1^2+2x_1x_2+2x_2^2$.`, ['Definida positiva', 'Indefinida', 'Semidefinida positiva', 'Definida negativa'], 0, r`$\Delta_1=2$ y $\Delta_2=4-1=3$, los dos positivos. Valores propios $1$ y $3$.`, { w: wop(3, [], [(x, y) => x * x + y * y, (x, y) => x * x - y * y, x => x * x, (x, y) => -x * x - y * y].map(f => sup((x, y) => f(x, y) * .5)), { view: 3, pie: 'Así se ve una forma del tipo que elegiste.' }) }),
],
26: [
nu(r`Hallá los semiejes de $4x^2+9y^2=36$: $a$ sobre el eje $x$ y $b$ sobre el eje $y$.`, [['a=', 3], ['b=', 2]], r`Dividiendo por $36$: $\dfrac{x^2}9+\dfrac{y^2}4=1$.`, { w: W2(q => [Im((x, y) => 4 * x * x + 9 * y * y - 36, 'g'), Im((x, y) => (x / q[0]) ** 2 + (y / q[1]) ** 2 - 1, 'b')], { view: 4 }) }),
nu(r`Hallá el centro $(x_0,y_0)$ y el radio de $x^2+y^2-4x+2y-4=0$.`, [['x_0=', 2], ['y_0=', -1], ['r=', 3]], r`$(x-2)^2-4+(y+1)^2-1-4=0$, es decir $(x-2)^2+(y+1)^2=9$.`, { w: W2(q => [circulo([2, -1], 3, 'g'), P([q[0], q[1]], 'b', 'tu centro'), circulo([q[0], q[1]], q[2], 'b')], { view: 5 }) }),
nu(r`¿A qué altura $f$ está el foco $(0,f)$ de la parábola $y=\tfrac18x^2$?`, [['f=', 2]], r`$x^2=8y=2p\,y$ con $p=4$, y el foco está en $\tfrac p2=2$.`, { w: W2(q => { const p = [4, 2]; return [F(x => x * x / 8, 'a', ''), P(p, 'c', ''), P([0, q[0]], 'b', 'foco'), fin(q[0]) && [L([0, -q[0]], [1, 0], 'd', 'directriz'), S(p, [0, q[0]], 'b', false), S(p, [4, -q[0]], 'd', false)]]; }, { view: 6, c: [0, 1], i: q => r`Distancia al foco: $${num(Math.hypot(4, 2 - q[0]))}$; a la directriz: $${num(Math.abs(2 + q[0]))}$` }) }),
],
27: [
nu(r`Hallá el centro y el radio de la esfera $x^2+y^2+z^2-2x+4z=4$.`, [['x_0=', 1], ['y_0=', 0], ['z_0=', -2], ['r=', 3]], r`$(x-1)^2+y^2+(z+2)^2=4+1+4=9$.`, { w: W3(q => [esfera([1, 0, -2], 3, 'g'), P(q.slice(0, 3), 'b', 'tu centro'), todo(q) && esfera(q.slice(0, 3), q[3], 'b')], { view: 5 }) }),
mc(r`¿Qué superficie es $\dfrac{x^2}4+y^2-z^2=0$?`, ['Cono', 'Hiperboloide de una hoja', 'Hiperboloide de dos hojas', 'Elipsoide'], 0, r`Dos signos $+$ y uno $-$, con $c=0$: los cortes horizontales son elipses que se achican hasta el origen.`, { w: wop(3, [], [Su((u, v) => [2 * v * Math.cos(u), v * Math.sin(u), v], [0, 2 * Math.PI], [-2, 2], 'b'), cu([1 / 4, 1, -1], 1), cu([1 / 4, 1, -1], -1), cu([1 / 4, 1, 1], 1)], { view: 4, t: [r`Pasa por el origen: $c=0$`, r`No llega al origen, cortes que no se achican a un punto: $c\gt0$`, r`Dos partes separadas: $c\lt0$`, r`Tres signos iguales`] }) }),
nu(r`Hallá los semiejes de $9x^2+36y^2+4z^2=36$, sobre $x$, $y$ y $z$.`, [['a=', 2], ['b=', 1], ['c=', 3]], r`Dividiendo por $36$: $\dfrac{x^2}4+y^2+\dfrac{z^2}9=1$.`, { w: W3(q => [cu([9, 36, 4], 36, 'g'), todo(q) && q.every(x => x > 0) && cu(q.map(x => 1 / x ** 2), 1)], { view: 4 }) }),
],
};
