import { HAYATE } from '../assets/car/fittings/mark.js';
// Own marks and icons, all drawn as paths. One idea runs through them: the leaf-shaped gap that lets light through the canopy.

/** Lens with two pointed ends, the leaf gap. (cx, cy) centre, len tip to tip, sag half width, deg tilt. */
export function leafPath(cx, cy, len, sag, deg, reverse = false) {
  const a = deg * Math.PI / 180, dx = Math.cos(a) * len / 2, dy = Math.sin(a) * len / 2;
  const r = +((len * len / 4 + sag * sag) / (2 * sag)).toFixed(3), f = n => +n.toFixed(3), s = reverse ? 0 : 1;
  return `M${f(cx - dx)} ${f(cy - dy)}A${r} ${r} 0 0 ${s} ${f(cx + dx)} ${f(cy + dy)}A${r} ${r} 0 0 ${s} ${f(cx - dx)} ${f(cy - dy)}Z`;
}
const disc = (cx, cy, r) => `M${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}Z`;

// The leaf gap inside the disc keeps the tilt of the original mark.
const TILT = -58;

const svg = (w, h, body, cls = '', label = '') =>
  `<svg class="${cls}" viewBox="0 0 ${w} ${h}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false">${body}</svg>`;

/** Wordmark: LUMIÈRE over DES CÈDRES, the two lines justified to one measure, the disc set in as a seal before the second. */
export function wordmark(cls = 'wordmark') {
  // textLength keeps both lines the same width whatever the system font (Bahnschrift, SF, Roboto).
  const line = (text, x, baseline, size, width) => `<text x="${x}" y="${baseline}" font-size="${size}" font-weight="300" textLength="${width}" lengthAdjust="spacing">${text}</text>`;
  const seal = `<path fill-rule="evenodd" transform="translate(0 114.5) scale(.32075)" d="${disc(53, 53, 53) + leafPath(53, 53, 74, 13, TILT)}"/>`;
  return svg(460, 152, line('LUMIÈRE', 0, 96, 100, 460) + seal + line('DES CÈDRES', 48, 148, 46, 412), cls, 'Lumière des Cèdres');
}

/** The disc of the wordmark on its own, used as app mark. */
export const mark = (cls = 'mark') => svg(106, 106, `<path fill-rule="evenodd" d="${disc(53, 53, 53) + leafPath(53, 53, 74, 13, TILT)}"/>`, cls);

/** Hayate, the car brand: a leaf cut by a gust of wind, the same outline as on the car. */
export const hayate = (cls = 'hayate') => svg(60, 60,
  HAYATE.map(s => `<path d="M${s.map(([x, y]) => `${(30 + x * 30).toFixed(2)} ${(30 - y * 30).toFixed(2)}`).join('L')}Z"/>`).join(''), cls, 'Hayate');

/** Medal: the mark as a struck disc, split along the leaf into a light and a shaded half. */
export const medal = (kind, cls = 'medal') => svg(120, 120,
  `<circle class="m-ring" cx="60" cy="60" r="58.5" fill="none" stroke-width="1.5"/><path class="m-lit" fill-rule="evenodd" d="${disc(60, 60, 50) + leafPath(60, 60, 70, 12, TILT)}"/>` +
  `<path class="m-shade" d="${halfDisc(60, 60, 50, TILT)}"/>`, `${cls} is-${kind || 'none'}`);

// Right half of a disc along a tilted axis, minus the leaf gap on that side.
function halfDisc(cx, cy, r, deg) {
  const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), f = n => +n.toFixed(2);
  const L = 70, g = 12, lr = f((L * L / 4 + g * g) / (2 * g)), at = d => `${f(cx + c * d)} ${f(cy + s * d)}`;
  return `M${at(-r)}A${r} ${r} 0 0 0 ${at(r)}L${at(L / 2)}A${lr} ${lr} 0 0 1 ${at(-L / 2)}Z`;
}

// Line icons on a 24 grid. Straight ends, one stroke weight, colour comes from the text.
const line = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false"><path d="${d}"/>${extra}</svg>`;
export const ICONS = {
  arrow: line('M3 12H20M14 6 20 12 14 18'),
  chevronLeft: line('M15 4 7 12 15 20'),
  chevronRight: line('M9 4 17 12 9 20'),
  pause: line('M8.5 5V19M15.5 5V19'),
  camera: line('M3 7.5H7.5L9 5H15L16.5 7.5H21V18.5H3Z', '<circle cx="12" cy="12.75" r="3.25"/>'),
  lantern: line('M12 2.5V5M4.5 8.5 12 5 19.5 8.5H4.5M7.5 8.5V14.5H16.5V8.5M5.5 14.5H18.5M10 14.5V20.5M14 14.5V20.5M7 20.5H17'),
  turn: line('M5 21V9.5A5.5 5.5 0 0 1 16 9.5V19M11 14.5 16 19.5 21 14.5'),
  handbrake: line('M10 16.5V7.5H12.8A2.6 2.6 0 0 1 12.8 12.7H10M4.6 5.5A9.6 9.6 0 0 0 4.6 18.5M19.4 5.5A9.6 9.6 0 0 1 19.4 18.5', '<circle cx="12" cy="12" r="7"/>'),
  rotate: line('M3.5 6.5H12V22H3.5ZM6.5 19.5H9M11 2.5H13.5A6 6 0 0 1 19.5 8.5V13M16.5 10.5 19.5 13.5 22.5 10.5'),
  reset: line('M5 12A7 7 0 1 0 8 6.3M8 2.5V6.7H12.2'),
};
