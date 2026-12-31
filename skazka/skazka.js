(() => {
const $ = s => document.querySelector(s), body = document.body, stage = $('#stage'), step = $('#step');
let calm = matchMedia('(prefers-reduced-motion:reduce)').matches, sound = true, help = false, n = 0, k = 0, el, free = true, solved = 0, timers = [];
const wait = (f, ms) => timers.push(setTimeout(f, calm ? Math.min(ms, 30) : ms));
const ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9q2 3 0 6M18 6.500q4 5.500 0 11"/></svg>';

// записанный британский голос: файлы лежат на этом же сайте; если файла нет, читает голос устройства
const player = new Audio(), VOICE = 'zvuk/emma/';
player.preservesPitch = true;
const slug = t => (t.includes('…') ? 'gap-' : '') + t.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
let turn = 0;
// медведь открывает рот, пока звучит голос
player.addEventListener('playing', () => stage.classList.add('talks'));
['pause', 'ended', 'error'].forEach(e => player.addEventListener(e, () => stage.classList.remove('talks')));
let waving;
function wave(ms) { stage.classList.add('waves'); clearTimeout(waving); waving = setTimeout(() => stage.classList.remove('waves'), ms); }
function read(list, slow) {
  if (!sound && !slow) return;
  hush(); const me = turn; let i = 0;
  const go = () => {
    if (me !== turn || i >= list.length) return;
    const t = list[i++]; let failed = false;
    const fail = () => { if (failed || me !== turn) return; failed = true; device(list.slice(i - 1).flatMap(x => x.split('…'))); };
    player.onended = () => setTimeout(go, 350); player.onerror = fail;
    player.src = VOICE + slug(t) + '.mp3'; player.defaultPlaybackRate = player.playbackRate = slow ? .8 : 1;
    player.play().catch(e => { if (e.name !== 'AbortError') fail(); });
  };
  go();
}
// запасной вариант: голос устройства
const S = window.speechSynthesis;
const voice = () => { const v = S.getVoices().filter(v => /^en/i.test(v.lang)); return v.find(v => /GB/i.test(v.lang)) || v[0]; };
function hush() { turn++; player.pause(); if (S) S.cancel(); }
function device(list) {
  if (!S || (S.getVoices().length && !voice())) return noVoice();
  list.forEach(t => { const u = new SpeechSynthesisUtterance(t.replace(/’/g, "'")); u.lang = 'en-GB'; u.rate = .68; const v = voice(); if (v) u.voice = v; S.speak(u); });
}
let told = false;
function noVoice() { if (told) return; told = true; $('#word').innerHTML = 'На этом устройстве нет английского голоса. Прочитай предложение вслух.'; $('#word').hidden = false; }
if (S) S.getVoices();
// тихий звон после верного ответа
let ac;
function chime(notes) {
  if (!sound) return;
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .13; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + .7); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .75); });
  } catch (e) { /* без звона тоже можно играть */ }
}

// на узком экране сцену можно сдвинуть (pan), чтобы всё нужное было видно
const svg = (s, pan = 0) => `<svg viewBox="${pan} 0 1000 700" preserveAspectRatio="xMidYMax slice">${s}</svg>`;
function build(i) {
  const d = document.createElement('div'), s = STORY[i];
  d.className = 'scene pre' + (s.time === 'was' ? ' past' : '');
  d.innerHTML = s.layers.map(([z, a]) => `<div class="lay d${z}">${svg(a, innerHeight > innerWidth ? s.pan : 0)}</div>`).join('');
  d.querySelectorAll('.lay').forEach(l => { l.style.transformOrigin = s.fly || '50% 50%'; });
  return d;
}
function camera(x, y, slow) {
  if (!el) return;
  el.querySelectorAll('.lay').forEach(l => { const z = +l.className.match(/d(\d)/)[1], m = [0, .35, .8, 1.3, 2.6][z], v = l.firstElementChild; v.style.transitionDuration = slow ? '5s' : '.7s'; v.style.transform = calm ? 'none' : `translate3d(${(-x * m).toFixed(2)}%,${(-y * m * .5).toFixed(2)}%,0)`; });
}
let side = 1, lastMove = 0;
setInterval(() => { if (!document.hidden && !calm && el && Date.now() - lastMove > 4000) camera(side = -side, side * .4, true); }, 5000);
if (matchMedia('(hover:hover)').matches) stage.addEventListener('pointermove', e => { const t = Date.now(); if (calm || t - lastMove < 60) return; lastMove = t; const r = stage.getBoundingClientRect(); camera((e.clientX - r.left) / r.width * 2 - 1, (e.clientY - r.top) / r.height * 2 - 1); });

function scene(i) {
  const old = el; n = i; k = 0; solved = 0; free = true; hush(); $('#word').hidden = true;
  el = build(i); $('#scenes').prepend(el);
  if (old) { old.classList.add('out'); wait(() => old.remove(), 1300); }
  el.getBoundingClientRect(); el.classList.remove('pre');
  $('#world').classList.toggle('fin', !!STORY[i].end);
  const was = STORY[i].time === 'was';
  $('#time').textContent = was ? 'Вчера' : 'Сейчас'; $('#time').className = was ? 'was' : '';
  $('#dots').innerHTML = STORY.map((_, j) => `<i class="${j < i ? 'ok' : j === i ? 'on' : ''}"></i>`).join('');
  $('#dots').setAttribute('role', 'img'); $('#dots').setAttribute('aria-label', `Страница ${i + 1} из ${STORY.length}`);
  show();
  if (i === 0 || STORY[i].end) wait(() => wave(3800), 1500);
  if (STORY[i].end) chime([523, 659, 784, 1047]);
  // заранее загружаем картинки следующей сцены
  if (STORY[i + 1]) setTimeout(() => { const t = document.createElement('div'); t.innerHTML = svg(STORY[i + 1].layers[0][1]); t.querySelectorAll('image').forEach(m => { new Image().src = m.getAttribute('href'); }); }, 2500);
}
const line = (en, ru, html) => `<div class="say"><p lang="en">${html || en}<small lang="ru">${ru}</small></p><button data-say="${en}" aria-label="Послушать медленно">${ICON}</button></div>`;
const next = () => { const s = STORY[n]; return `<button class="btn" data-next>${k + 1 < s.steps.length ? 'Дальше' : s.next}</button>`; };
function put(h) { step.innerHTML = h; step.classList.toggle('ru', help); $('#panel').scrollTop = 0; }
function show() {
  const p = STORY[n].steps[k];
  if (p.say) {
    put((p.end ? `<h2>Молодец!</h2><p class="stars" role="img" aria-label="Все девять заданий выполнены">${STAR.repeat(9)}</p>` : '') + p.say.map(l => line(...l)).join('') + (p.tip ? `<p class="tip">${p.tip}</p>` : '') + (p.end ? '<button class="btn" data-home>Вернуться к книге</button><p class="tip">Хочешь закрепить? Сделай первую тему в <a href="../tetradi/3-klass.html">рабочей тетради</a>.</p>' : next()));
    read(p.say.map(l => l[0]));
  } else if (p.find) { free = false; put(`<p>${p.ask}</p>` + line(p.task, p.ru) + '<p class="hint" hidden></p>'); read([p.task]); }
  else { free = false; read([p.task.replace('___', '…')]); put(`<p>${p.ask}</p>` + line(p.task.replace('___', '…'), p.ru, p.task.replace('___', '<span class="gap" aria-label="пропуск">&nbsp;</span>')) + `<div class="opts" lang="en">${p.o.map(o => `<button data-a="${o}">${o}</button>`).join('')}</div><p class="hint" hidden></p>`); }
}
function hint(t) { const h = step.querySelector('.hint'); if (h) { h.textContent = t; h.hidden = false; h.scrollIntoView({ block: 'nearest' }); } chime([392, 349]); }
function right(p) {
  free = true; el.classList.add('s' + (++solved)); chime([523, 659, 784]); $('#word').hidden = true;
  el.classList.remove('joy'); el.getBoundingClientRect(); el.classList.add('joy');
  const full = p.done || p.task.replace('___', p.a);
  put(`<p class="yes">${p.yes}</p>` + line(full, p.dru || p.ru, p.a && p.task.replace('___', `<span class="gap full">${p.a}</span>`)) + next());
  step.querySelector('[data-next]').focus({ preventScroll: true });
  wait(() => read([full]), 500);
}
step.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const p = STORY[n].steps[k], d = b.dataset;
  if (d.say) read([d.say], true);
  else if (d.a) d.a === p.a ? right(p) : hint(p.hint);
  else if ('next' in d) { if (!free) return; if (++k < STORY[n].steps.length) show(); else scene(n + 1); }
  else if ('home' in d) { $('#read').hidden = false; home(); }
});
function tap(o) {
  const d = o.dataset, p = STORY[n].steps[k];
  o.classList.remove('on'); o.getBoundingClientRect(); o.classList.add('on');
  if (p.find && !free) { if (d.k === p.find) return right(p); hint(p.hint); }
  // предложение-ответ не показываем, пока задание не решено
  const secret = !free && p.a && d.s === p.task.replace('___', p.a), box = d.k === 'cat' && d.en === 'a box' && !el.classList.contains('s2');
  const s = secret ? '' : box ? 'There is a box in the room.' : d.s, rs = secret ? '' : box ? 'В комнате коробка.' : d.rs;
  $('#word').innerHTML = `<b lang="en">${d.en}</b>${s ? `<span lang="en">${s}</span>` : ''}${help ? `<small>${d.ru}${rs ? '. ' + rs : ''}</small>` : ''}`; $('#word').hidden = false;
  read(s ? [d.en, s] : [d.en]);
}
stage.addEventListener('click', e => { const o = e.target.closest('.o'); if (o && !o.closest('.out')) tap(o); });
stage.addEventListener('keydown', e => { const o = e.target.closest('.o'); if (o && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(o); } });

$('#open').onclick = () => {
  if (body.classList.contains('busy')) return;
  body.classList.add('busy'); $('#book').classList.add('open'); chime([440, 554, 659]);
  if (sound) read(['Hello! I am Bear.']), setTimeout(hush, 60); // iPhone разрешает звук только сразу после нажатия
  if (S && sound) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; S.speak(u); }
  wait(() => $('#book').classList.add('fly'), 2700);
  wait(() => { $('#world').hidden = false; $('#start').classList.add('gone'); scene(0); }, 3650);
  wait(() => { $('#start').hidden = true; }, 4400);
};
function home() {
  timers.forEach(clearTimeout); timers = []; hush(); $('#scenes').innerHTML = ''; el = null;
  $('#world').hidden = true; $('#start').hidden = false; $('#start').classList.remove('gone'); const b = $('#book'); b.classList.remove('fly'); b.getBoundingClientRect();
  wait(() => { b.classList.remove('open'); body.classList.remove('busy'); $('#open').focus({ preventScroll: true }); }, 350);
}
$('#back').onclick = home;
$('#help').onclick = e => { help = !help; e.currentTarget.setAttribute('aria-pressed', help); step.classList.toggle('ru', help); $('#word').hidden = true; };
$('#snd').onclick = e => { sound = !sound; e.currentTarget.setAttribute('aria-pressed', sound); if (!sound) hush(); };
function setCalm(v) { calm = v; body.classList.toggle('calm', v); document.querySelectorAll('[data-calm]').forEach(b => b.setAttribute('aria-pressed', v)); if (v) camera(0, 0); }
document.querySelectorAll('[data-calm]').forEach(b => { b.onclick = () => setCalm(!calm); });
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });

$('#defs').innerHTML = DEFS; $('#face').innerHTML = FACE();
$('#mini').innerHTML = STORY[0].layers.map(l => svg(l[1])).join('');
$('#mini').inert = true; $('#mini').setAttribute('aria-hidden', 'true');
setCalm(calm);
})();
