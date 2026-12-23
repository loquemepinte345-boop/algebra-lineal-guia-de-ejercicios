# Álgebra Lineal, práctica por niveles

Abrí `Algebra-Lineal.html` con doble clic. Funciona sin internet. El progreso queda guardado en el navegador donde lo uses; desde el inicio podés descargar una copia.

Son 42 niveles y 492 ejercicios. Los niveles 1 a 15 salen de los apuntes y guías (vectores, recta y plano, sistemas y matrices); los niveles 16 a 42, del libro. En los ejercicios que dicen «Cambia con tu respuesta», el gráfico se redibuja mientras escribís o elegís.

## Estructura
- `src/ap1.js` a `src/ap3.js`: teoría y ejercicios de los apuntes.
- `src/cap1.js` a `src/cap5.js`: teoría y ejercicios de cada capítulo del libro.
- `src/extra.js`: ejercicios agregados a los niveles del libro.
- `src/vivos.js`: gráficos vivos de los ejercicios del libro. `src/vivo.js`: las piezas para armarlos.
- `src/contenido.js`: junta todo y asigna las claves de cada nivel.
- `src/dsl.js`: las piezas con las que se escriben teoría, gráficos y ejercicios.
- `src/app.js`: pantallas, corrección y progreso. `src/graf2d.js` y `src/graf3d.js`: gráficos.
- `src/mates.js`: lectura de respuestas y cuentas con matrices.
- `fuente/algebra.md`: el libro convertido con MarkItDown.
- `src/graphify-out/`: mapa del código hecho con graphify, de la primera versión (no incluye los apuntes ni los gráficos vivos).

## Cuidado al agregar ejercicios
El progreso se guarda por clave de nivel y posición. Agregá ejercicios siempre al final de su lista y no cambies las claves (`1` a `27`, `v1`, `r1`, `s1`…); si no, el progreso guardado queda asociado a otro ejercicio.

## Después de cambiar algo
- `npm run build` vuelve a generar el HTML.
- `npm run verificar` revisa fórmulas, gráficos y respuestas modelo.
- `pruebas/respuestas.py` recalcula las respuestas con SymPy (usa `.herramientas/venv` y el JSON que imprime `pruebas/respuestas.mjs`).
