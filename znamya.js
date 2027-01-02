// Живой флаг: шёлк рисует видеокарта в реальном времени. Мышь и палец поднимают ветер.
// Нет WebGL или он медленный: те же складки считает процессор и рисует обычный холст (soft).
// Под холстом всегда лежит неподвижная картинка из style.css: пустого места не будет
{
let cv = document.querySelector('#znamya');
const pb = document.querySelector('#film-play'), gb = document.querySelector('#gimn'), gbs = [gb, document.querySelector('#gimn2')], silk = document.querySelector('#silk'), root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let on = !calm.matches, seen = true, raf = 0, clock = 7, last = 0, draw = null, resize = null;
const wind = { x: 0, y: 0, z: 0 }, hero = cv.parentElement;

const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS = `precision highp float;
uniform vec2 R;uniform float T,K,L,H;uniform vec3 P;
float h(vec2 p,float t){
  p.x+=.16*sin(p.y*2.3+t*.45);p.y+=.10*sin(p.x*1.7-t*.6);
  float a=sin(p.x*2.6-t*1.5+p.y*.8);
  a+=.52*sin(p.x*4.9-t*2.1-p.y*1.9+1.3);
  a+=.24*sin(p.x*9.3-t*2.9+p.y*3.4+1.6*sin(p.y*2.+t*.5));
  a+=.09*sin(p.x*17.-t*3.6-p.y*7.);
  vec2 d=p-P.xy;a+=P.z*exp(-dot(d,d)*5.)*sin(length(d)*11.-t*7.);
  return a;}
void main(){
  vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/K;
  vec2 p=px/L;float e=.012,c=h(p,T);
  vec2 g=vec2(h(p+vec2(e,0.),T)-c,h(p+vec2(0.,e),T)-c)/e;
  float y=px.y+c*H*.019+sin(p.x*1.9-T*1.1)*H*.016;
  float w=1.2/K;
  vec3 n=normalize(vec3(-g*.135,1.)),l=normalize(vec3(-.45,-.62,.72));
  float d=dot(n,l),s=pow(max(dot(n,normalize(l+vec3(0.,0.,1.))),0.),42.);
  float k=smoothstep(.10,.97,d);
  vec3 W=mix(vec3(.815,.870,.950),vec3(1.),k);
  vec3 B=mix(vec3(.030,.170,.560),vec3(.100,.345,.830),k)+s*vec3(.05,.06,.05);
  vec3 D=mix(vec3(.690,.075,.080),vec3(.850,.155,.125),k)+s*vec3(.015,.03,.025);
  vec3 C=mix(W,B,smoothstep(-w,w,y-H/3.));
  C=mix(C,D,smoothstep(-w,w,y-H*2./3.));
  float q=1.-smoothstep(-w,w,y-H);
  float sh=(1.-smoothstep(0.,26.,y-H))*.20;
  gl_FragColor=mix(vec4(vec3(.05,.10,.28)*sh,sh),vec4(C,1.),q);}`;

function start() {
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return false;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return false;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  const u = {}; for (const n of ['R', 'T', 'K', 'L', 'H', 'P']) u[n] = gl.getUniformLocation(pr, n);
  let q = Math.min(devicePixelRatio || 1, 1.5), W = 0, H = 0, body = 0, L = 1, slow = 0, count = 0;
  const size = resize = () => {
    const r = cv.getBoundingClientRect(); W = r.width; H = r.height; body = hero.clientHeight; L = Math.max(330, Math.min(680, W * .8));
    cv.width = Math.round(W * q); cv.height = Math.round(H * q); gl.viewport(0, 0, cv.width, cv.height); draw(0);
  };
  draw = dt => {
    clock += dt; wind.z *= Math.exp(-dt * 1.3);
    gl.uniform2f(u.R, cv.width, cv.height); gl.uniform1f(u.T, clock); gl.uniform1f(u.K, q); gl.uniform1f(u.L, L); gl.uniform1f(u.H, body);
    gl.uniform3f(u.P, wind.x / L, wind.y / L, wind.z);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // Слабый телефон: рисуем мельче, чтобы движение осталось плавным
    if (dt) { count++; if (dt > .055) slow++; if (count === 40) { if (slow > 20) { if (q > .6) { q = Math.max(.5, q * .65); size(); } else return soft(); } count = slow = 0; } }
  };
  size();
  // Проверяем, что видеокарта и правда что-то нарисовала
  const px = new Uint8Array(4); gl.readPixels(cv.width >> 1, cv.height >> 1, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
  if (px[3] < 250) return false;
  cv.addEventListener('webglcontextlost', () => soft(), { once: true });
  return true;
}
// Те же волны без видеокарты: края полос рисуем линиями, а складки считаем на мелкой сетке
function soft() {
  const fresh = cv.cloneNode(); cv.replaceWith(fresh); cv = fresh;
  const c = cv.getContext('2d'); if (!c) { draw = null; return false; }
  const { sin, exp, sqrt } = Math, GX = 84, GY = 54, STEP = 48;
  const LIT = ['#ffffff', '#1a58d4', '#d92820'], DARK = [[208, 222, 242], [8, 43, 143], [176, 19, 20]];
  const tile = DARK.map(() => { const o = document.createElement('canvas'); o.width = GX; o.height = GY; return o; }), ink = tile.map(o => o.getContext('2d')), data = ink.map(x => x.createImageData(GX, GY));
  let W = 0, H = 0, body = 0, L = 1;
  const h = (x, y) => {
    const t = clock, a0 = x + .16 * sin(y * 2.3 + t * .45), b0 = y + .10 * sin(a0 * 1.7 - t * .6);
    let a = sin(a0 * 2.6 - t * 1.5 + b0 * .8) + .52 * sin(a0 * 4.9 - t * 2.1 - b0 * 1.9 + 1.3) + .24 * sin(a0 * 9.3 - t * 2.9 + b0 * 3.4 + 1.6 * sin(b0 * 2 + t * .5));
    if (wind.z > .02) { const dx = a0 - wind.x / L, dy = b0 - wind.y / L, d = dx * dx + dy * dy; a += wind.z * exp(-d * 5) * sin(sqrt(d) * 11 - t * 7); }
    return a; };
  const edge = (x, y) => y - h(x / L, y / L) * body * .019 - sin(x / L * 1.9 - clock * 1.1) * body * .016;
  const line = (y, back) => { for (let i = 0; i <= STEP; i++) { const x = W * (back ? STEP - i : i) / STEP; c.lineTo(x, y ? edge(x, y) : 0); } };
  resize = () => { const r = cv.getBoundingClientRect(); W = r.width; H = r.height; body = hero.clientHeight; L = Math.max(330, Math.min(680, W * .8)); const q = Math.min(devicePixelRatio || 1, 1.5); cv.width = Math.round(W * q); cv.height = Math.round(H * q); c.setTransform(q, 0, 0, q, 0, 0); c.imageSmoothingQuality = 'high'; draw(0); };
  draw = dt => {
    clock += dt; wind.z *= exp(-dt * 1.3); c.clearRect(0, 0, W, H);
    const e = .012, ln = 1.0477;
    for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) {
      const x = (i + .5) / GX * W / L, y = (j + .5) / GY * H / L, a = h(x, y), nx = -(h(x + e, y) - a) / e * .135, ny = -(h(x, y + e) - a) / e * .135;
      let k = ((-.45 * nx - .62 * ny + .72) / sqrt(nx * nx + ny * ny + 1) / ln - .10) / .87; k = k < 0 ? 0 : k > 1 ? 1 : k; k = k * k * (3 - 2 * k);
      const n = (j * GX + i) * 4, al = 255 * (1 - k);
      for (let s = 0; s < 3; s++) { const d = data[s].data; d[n] = DARK[s][0]; d[n + 1] = DARK[s][1]; d[n + 2] = DARK[s][2]; d[n + 3] = al; }
    }
    c.fillStyle = '#14245c0d'; for (const g of [6, 12, 19, 26]) { c.save(); c.translate(0, g); c.beginPath(); line(0); line(body, true); c.fill(); c.restore(); }
    for (let s = 0; s < 3; s++) {
      ink[s].putImageData(data[s], 0, 0); c.save(); c.beginPath(); line(s ? body * s / 3 - 1 : 0); line(body * (s + 1) / 3, true); c.closePath();
      c.fillStyle = LIT[s]; c.fill(); c.clip(); c.drawImage(tile[s], 0, 0, W, H); c.restore();
    }
  };
  resize(); return true;
}
function tick(t) {
  raf = 0; if (!on || !seen || !draw || document.hidden) return;
  if (t - last > 30) { draw(Math.min(.1, last ? (t - last) / 1000 : .03)); last = t; }
  raf = requestAnimationFrame(tick);
}
function run() { if (!raf && on && seen && draw) { last = 0; raf = requestAnimationFrame(tick); } }
document.addEventListener('visibilitychange', run);

const show = () => { pb.querySelector('span').textContent = on ? 'Остановить флаг' : 'Оживить флаг'; root.classList.toggle('still', !on); };
// Шёлковый флаг у слов гимна слушается той же кнопки
const still = () => { silk.parentElement.querySelector('source')?.remove(); silk.src = on ? 'video/flag-silk.webp' : 'video/flag-silk.jpg'; };
pb.addEventListener('click', () => { on = !on; show(); still(); run(); });
calm.addEventListener('change', () => { on = !calm.matches; show(); run(); });
const a = new Audio(); a.preload = 'none'; a.src = 'video/gimn-hor.mp3';
// Слова гимна на белой и синей полосах: [начало, конец] каждой строки в секундах
const TIME = [[3, 9.3], [9.5, 15.6], [15.8, 22.5], [22.6, 29.4], [29.8, 42.6], [42.9, 49.5], [49.7, 63], [63.1, 69.4], [69.7, 76.3], [76.4, 82.9], [83, 89.8], [89.9, 96.8], [96.9, 110.1], [110.2, 117], [117.1, 130.6], [130.9, 137.2], [137.4, 143.9], [144, 150.5], [150.7, 157.4], [157.6, 164.5], [164.7, 177.8], [178, 185], [185.2, 198.8], [198.9, 209.6]];
const rows = [...document.querySelectorAll('#slova span')], kara = [...document.querySelectorAll('.kara')]; let pair = -1, lit = null;
const words = () => {
  if (a.paused) return;
  const t = a.currentTime; let i = TIME.findIndex(x => t < x[1] + .1); if (i < 0) i = TIME.length - 1;
  if (pair !== i >> 1) { pair = i >> 1; kara.forEach((k, n) => { const s = document.createElement('span'); s.textContent = rows[pair * 2 + n].textContent; const w = document.createElement('div'); w.append(s); k.replaceChildren(w); }); }
  kara.forEach((k, n) => { const [b, e] = TIME[pair * 2 + n]; k.querySelector('span').style.setProperty('--p', Math.max(-4, Math.min(100, (t - b) / (e - b) * 104 - 4)).toFixed(1) + '%'); });
  if (lit !== rows[i]) { lit?.classList.remove('now'); lit = rows[i]; lit.classList.add('now'); }
  requestAnimationFrame(words);
};
a.addEventListener('playing', () => { root.classList.add('sings'); words(); });
for (const n of ['pause', 'ended']) a.addEventListener(n, () => { root.classList.remove('sings'); pair = -1; lit?.classList.remove('now'); lit = null; });
const gt = t => { for (const b of gbs) b.querySelector('span').textContent = t; };
for (const n of ['play', 'pause', 'ended']) a.addEventListener(n, () => gt(a.paused ? 'Включить гимн' : 'Выключить гимн'));
a.addEventListener('error', () => gt('Гимн не загрузился'));
for (const b of gbs) b.addEventListener('click', () => { if (a.paused) { a.play().catch(() => {}); if (b !== gb) hero.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' }); } else { a.pause(); a.currentTime = 0; } });
hero.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); wind.x = e.clientX - r.left; wind.y = e.clientY - r.top; wind.z = Math.min(.75, wind.z + .07); }, { passive: true });
let ok = false; try { ok = start(); } catch {} if (!ok) ok = soft();
if (ok) { root.classList.add('live'); new ResizeObserver(() => resize()).observe(hero); new IntersectionObserver(a => { seen = a[0].isIntersecting; run(); }).observe(hero); }
for (const b of gbs) b.hidden = false; pb.hidden = !draw; show(); run();
}
