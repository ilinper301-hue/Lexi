/* Escala de 4 pasos de cada palabra: una planta que crece (decidido por Iván, 16-11-2026; dibujos nuevos de Iván el 29-11-2026).
   1 Nueva = semilla · 2 La conocemos = brote · 3 La entendemos = planta con hojas · 4 La usamos = planta con flor */
const PASOS = ['Nueva', 'La conocemos', 'La entendemos', 'La usamos'];
/* Dibujos nuevos de Iván (29-11-2026): suelo marrón, semilla, brote, planta con hojas y planta con flor.
   Los degradados (lx-leaf, lx-soil, lx-petal) están una sola vez en index.template.html. */
const NV_HOJA = (y, lado) => `<g transform="translate(100 ${y}) scale(${lado} 1)"><path d="M0 0 Q-34 2 -42 -30 Q-12 -39 0 0Z" fill="url(#lx-leaf)"/><path d="M-30 -25 Q-13 -16 0 0" fill="none" stroke="#529334" stroke-width="2.5" stroke-linecap="round"/></g>`;
const NV_PAR = y => NV_HOJA(y, 1) + NV_HOJA(y - 3, -1);
const NV_TALLO = y => `<path d="M100 133 Q99 95 100 ${y}" stroke="#508d32" stroke-width="7" fill="none" stroke-linecap="round"/>`;
const NV_SUELO = '<path d="M20 151 Q35 132 59 136 Q79 121 101 133 Q126 124 144 137 Q169 134 180 151 Z" fill="url(#lx-soil)"/><path d="M83 135 Q100 128 117 135" fill="none" stroke="#96502e" stroke-width="3" stroke-linecap="round"/><g fill="#a65b35"><ellipse cx="48" cy="143" rx="4" ry="2.5"/><ellipse cx="140" cy="143" rx="4" ry="2.5"/></g>';
const NV_BRILLOS = d => `<path d="${d}" stroke="#ff786c" stroke-width="4" stroke-linecap="round" fill="none"/>`;
function escalaSVG(paso) {
  const p = Math.max(1, Math.min(4, paso | 0));
  const petalos = [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${(100 + 19 * Math.cos(i * Math.PI / 3)).toFixed(1)}" cy="${(38 + 19 * Math.sin(i * Math.PI / 3)).toFixed(1)}" r="17" fill="url(#lx-petal)"/>`).join('');
  const planta = [
    '<ellipse cx="100" cy="125" rx="18" ry="12" transform="rotate(-30 100 125)" fill="#efb77d" stroke="#99562f" stroke-width="3"/><path d="M88 127 Q96 115 108 116" fill="none" stroke="#fff0c9" stroke-width="3" stroke-linecap="round"/>' + NV_BRILLOS('M82 99 l-6 -9 M100 94 v-12 M118 99 l6 -9'),
    NV_TALLO(95) + NV_PAR(103),
    NV_TALLO(48) + NV_PAR(117) + NV_PAR(80) + '<path d="M100 53 Q88 25 113 15 Q125 43 100 53Z" fill="url(#lx-leaf)"/><path d="M100 53 L110 28" stroke="#529334" stroke-width="2.5" fill="none"/>',
    NV_TALLO(42) + NV_PAR(117) + NV_PAR(80) + petalos + '<circle cx="100" cy="38" r="13" fill="#ffd47f"/>' + NV_BRILLOS('M143 19 l6 -12 M152 30 l12 -6 M155 43 l12 0')
  ][p - 1];
  return `<svg class="escala" viewBox="10 2 180 152" role="img" aria-label="Paso ${p} de 4: ${PASOS[p - 1]}">${NV_SUELO}${planta}</svg>`;
}
function escalaFila() {
  return '<div class="escala-fila">' + PASOS.map((n, i) => `<figure>${escalaSVG(i + 1)}<figcaption>${n}</figcaption></figure>`).join('') + '</div>';
}
