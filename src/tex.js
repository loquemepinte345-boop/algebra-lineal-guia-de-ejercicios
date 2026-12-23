// Convierte $...$ y $$...$$ con KaTeX. \m{1&2\\3&4} es una matriz entre corchetes.
const MAC = { '\\R': '\\mathbb{R}', '\\vv': '\\mathbf{#1}', '\\gen': '\\left\\langle #1\\right\\rangle', '\\pin': '\\left(#1\\,/\\,#2\\right)', '\\nor': '\\left\\|#1\\right\\|', '\\proy': '\\operatorname{proy}_{#1}', '\\sen': '\\operatorname{sen}', '\\adj': '\\operatorname{adj}', '\\0': '\\mathbf{0}', '\\co': '\\left[#1\\right]_{#2}' };
const MAT = /\\m\{((?:[^{}]|\{(?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*\})*)\}/g;
export function aHtml(h, katex, estricto = false) {
  const r = (t, d) => katex.renderToString(t.replace(MAT, '\\begin{bmatrix}$1\\end{bmatrix}'), { displayMode: d, throwOnError: estricto, macros: { ...MAC }, strict: false });
  return String(h).replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (_, a, b) => a ? r(a, true) : r(b, false));
}
