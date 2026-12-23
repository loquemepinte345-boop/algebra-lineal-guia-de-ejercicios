// Genera un único archivo HTML que funciona sin internet (doble clic).
import { build } from 'esbuild'; import { readFile, writeFile } from 'node:fs/promises';
const soloWoff2 = { name: 'solo-woff2', setup(b) { b.onLoad({ filter: /(katex\.min|latin-\d+)\.css$/ }, async a => ({ loader: 'css', contents: (await readFile(a.path, 'utf8')).replace(/,\s*url\([^)]*\.(woff|ttf)\)\s*format\(["'](woff|truetype)["']\)/g, '') })); } };
const r = await build({ entryPoints: ['src/app.js'], bundle: true, minify: true, format: 'iife', target: 'es2022', outdir: 'x', write: false, loader: { '.woff2': 'dataurl' }, plugins: [soloWoff2], legalComments: 'none' });
const de = e => r.outputFiles.find(f => f.path.endsWith(e)).text;
const html = `<!DOCTYPE html>
<html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Álgebra Lineal, práctica por niveles</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%231f4fd1'/%3E%3Cpath d='M7 25 21 11M14 9h9v9' stroke='white' stroke-width='3.5' fill='none'/%3E%3C/svg%3E">
<style>${de('.css').replace(/<\/style/gi, '<\\/style')}</style></head><body><header id="barra"></header><main id="app"></main><script>${de('.js').replace(/<\/script/gi, '<\\/script')}</script></body></html>`;
await writeFile('Algebra-Lineal.html', html); console.log('Algebra-Lineal.html', (html.length / 1e6).toFixed(2), 'MB');
