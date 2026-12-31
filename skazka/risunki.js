// Помощники для сказок. Картинки сделаны в Blender и лежат в папке kartinki
const small = Math.min(innerWidth, innerHeight) * Math.min(devicePixelRatio || 1, 2) < 900;
const pic = n => `kartinki/${n}${small ? '-m' : ''}.webp`;
// место, на которое можно нажать: ключ, слово, предложение, перевод слова, перевод предложения, [x, y, ширина, высота]
const O = (k, en, s, ru, rs, [x, y, w, h], cls = '') => `<g class="o ${cls}" tabindex="0" role="button" aria-label="${en}" data-k="${k}" data-en="${en}" data-s="${s}" data-ru="${ru}" data-rs="${rs}"><rect class="hs" x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w, h) / 3}"/></g>`;
const glow = (x, y, r, cls = '') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" fill="url(#glow)"/>`;
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const DEFS = '<svg><defs><radialGradient id="glow"><stop offset="0" stop-color="#fff3b0" stop-opacity=".95"/><stop offset=".35" stop-color="#ffd86b" stop-opacity=".45"/><stop offset="1" stop-color="#ffd23f" stop-opacity="0"/></radialGradient><radialGradient id="shade"><stop offset="0" stop-color="#1a0f2e" stop-opacity=".55"/><stop offset="1" stop-color="#1a0f2e" stop-opacity="0"/></radialGradient></defs></svg>';
// фон: по картинке на каждое состояние сцены, поверх них места для нажатия
const back = (n, states, spots) => `<g transform="translate(-20 -6) scale(1.04)">${many(states, i => `<image class="bg z${i}" href="${pic(`s${n}_${i}`)}" width="1000" height="700"/>`)}${spots}</g>`;
// герой: лист 6×4 кадров, кадры меняет CSS
const sheet = (n, w, h) => `<g class="act ${n}"><g class="fy"><g class="fx"><image href="${pic(n)}" width="${w * 6}" height="${h * 4}"/></g></g></g>`;
const BEAR = (x, y, s = .9) => `<g class="hero"><ellipse cx="${x - 8 * s}" cy="${y - 6}" rx="${118 * s}" ry="${20 * s}" fill="url(#shade)"/><g class="hop"><svg class="bear" x="${x - 180 * s}" y="${y - 362 * s}" width="${360 * s}" height="${420 * s}" viewBox="0 0 360 420">${['idle', 'wave', 'talk'].map(n => sheet(n, 360, 420)).join('')}</svg></g>${O('bear', 'a bear', 'I am a bear.', 'медведь', 'Я медведь.', [x - 100 * s, y - 320 * s, 195 * s, 320 * s])}</g>`;
const CAT = (x, y, s = .85) => `<g class="hero late"><ellipse cx="${x}" cy="${y - 5}" rx="${64 * s}" ry="${12 * s}" fill="url(#shade)"/><g class="hop"><svg class="kit" x="${x - 130 * s}" y="${y - 247 * s}" width="${270 * s}" height="${315 * s}" viewBox="0 0 270 315">${sheet('cat', 270, 315)}</svg></g>${O('cat', 'a cat', 'There is a cat near the bear.', 'кошка', 'Рядом с медведем кошка.', [x - 50 * s, y - 190 * s, 110 * s, 190 * s])}</g>`;
const FACE = () => `<svg viewBox="58 30 220 190" aria-hidden="true">${glow(168, 125, 125)}<image href="${pic('idle-1')}" width="360" height="420"/></svg>`;
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.100L12 17.900l-6.300 3.600 1.500-7.100L1.800 9.500 9 8.700Z" fill="#ffc51f" stroke="#2b1a5a" stroke-width="1.200" stroke-linejoin="round"/></svg>';
