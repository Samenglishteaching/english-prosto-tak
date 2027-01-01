// Песни: мелодию играет сам браузер по нотам, слоги подсвечиваются вместе с нотами
{
const $ = s => document.querySelector(s), box = $('#sing'), pick = $('#pick');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9q2 3 0 6M18 6.500q4 5.500 0 11"/></svg>';
let song, ac, out, raf = 0, slow = false, ru = true, syls = [], plan = [], playing = false;
const FREQ = n => { const m = n.match(/^([A-G])(#?)(\d)$/), s = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0) + (+m[3] + 1) * 12; return 440 * 2 ** ((s - 69) / 12); };
const CHORD = { C: ['C3', 'E4', 'G4'], F: ['F2', 'F4', 'A4'], G: ['G2', 'D4', 'G4'], D: ['D3', 'D4', 'F#4'] };
function tone(f, t, len, vol, type) {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(vol * .45, t + Math.min(.25, len * .5)); g.gain.setValueAtTime(vol * .45, t + Math.max(.26, len * .85)); g.gain.linearRampToValueAtTime(0, t + Math.max(.3, len) + .06);
  o.connect(g).connect(out); o.start(t); o.stop(t + Math.max(.3, len) + .1);
}
function clap(t, vol = .5) {
  const n = ac.sampleRate * .12 | 0, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / n * 9);
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = 1500; f.Q.value = .8; g.gain.value = vol; s.connect(f).connect(g).connect(out); s.start(t);
}
function stop() {
  cancelAnimationFrame(raf); if (out) { const g = out; out = null; g.gain.setTargetAtTime(0, ac.currentTime, .03); setTimeout(() => g.disconnect(), 250); }
  playing = false; syls.forEach(s => s.classList.remove('on', 'was')); box.querySelectorAll('.ln').forEach(l => l.classList.remove('now'));
  const b = $('#play'); if (b) b.textContent = 'Играть';
}
async function play() {
  Golos.stop(); stop();
  ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
  out = ac.createGain(); out.gain.value = .8; out.connect(ac.destination); playing = true; $('#play').textContent = 'Стоп';
  const beat = 60 / song.bpm / (slow ? .7 : 1), count = song.id === 'row' ? 6 : 4; let t = ac.currentTime + .15; plan = [];
  // счёт перед началом
  for (let i = 0; i < count; i += count === 6 ? 3 : 1) clap(t + i * beat, .25);
  t += count * beat; let i = 0;
  song.verses.forEach(v => {
    let c = t;
    song.chords.split(' ').forEach(x => {
      const n = +x.slice(1); const ch = CHORD[x[0]];
      if (ch) for (let b = 0; b < n; b += n % 3 === 0 && count === 6 ? 3 : 1) { if (b % (count === 6 ? 6 : 2) === 0) tone(FREQ(ch[0]), c + b * beat, beat * (count === 6 ? 2.5 : 1), .2, 'triangle'); else ch.slice(1).forEach(f => tone(FREQ(f), c + b * beat, beat * .5, .045, 'sine')); }
      c += n * beat;
    });
    v.forEach(l => l.n.forEach(x => {
      const [n, d = 1] = x.split(':'), len = d * beat;
      if (n === '*') clap(t); else { tone(FREQ(n) * 2, t, len * .9, .05, 'sine'); tone(FREQ(n), t, len * .9, .3, 'triangle'); }
      plan.push([t, t + len, syls[i++]]); t += len;
    }));
  });
  let at = -1, line = null;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const tick = () => {
    if (!playing) return; const now = ac.currentTime;
    while (at + 1 < plan.length && plan[at + 1][0] <= now) {
      if (at >= 0) plan[at][2].classList.replace('on', 'was'); plan[++at][2].classList.add('on');
      const l = plan[at][2].closest('.ln'); if (l !== line) { if (line) line.classList.remove('now'); line = l; l.classList.add('now'); const r = l.getBoundingClientRect(); if (r.bottom > innerHeight - 40 || r.top < 130) l.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); }
    }
    if (now > t + .3) return stop(); raf = requestAnimationFrame(tick);
  };
  tick();
}
function show(s) {
  Golos.stop(); stop(); song = s;
  pick.innerHTML = SONGS.map(x => `<button type="button" class="song" data-id="${x.id}" aria-pressed="${x === s}"><svg class="pic" viewBox="0 0 160 160" aria-hidden="true">${x.art}</svg><b lang="en">${esc(x.en)}</b><span>${esc(x.topic)}</span></button>`).join('');
  box.innerHTML = `<div class="stage-s"><div class="titles"><svg class="pic" viewBox="0 0 160 160" aria-hidden="true">${s.art}</svg><div><h2 lang="en">${esc(s.en)}</h2><p>${esc(s.ru)}. ${esc(s.src)}.</p></div></div>
<div class="row ctl"><button type="button" class="btn" id="play">Играть</button><button type="button" class="btn ghost" id="slow" aria-pressed="${slow}">Медленнее</button><button type="button" class="btn ghost" id="words">Послушать слова</button><button type="button" class="btn ghost" id="ru" aria-pressed="${ru}">Перевод</button></div>
<div class="lyrics${ru ? '' : ' noru'}">${s.verses.map((v, a) => `<div class="verse">${s.verses.length > 1 ? `<p class="num">Куплет ${a + 1}</p>` : ''}${v.map((l, b) => `<div class="ln" data-l="${a}-${b}">${l.say ? `<button type="button" class="spk" data-say="${a}-${b}" aria-label="Послушать строчку">${SPK}</button>` : '<span class="spk"></span>'}<p class="en" lang="en">${l.s.map(x => { const c = x.startsWith('*'); return `<span class="sy${c ? ' clap' : ''}">${c ? '👏' : esc(x.replace(/^(\S+)-$/, '$1').replace(/ - $/, '-').trimEnd())}</span>${/\s$/.test(x) && !/ - $/.test(x) ? ' ' : ''}`; }).join('')}</p><p class="tr">${esc(l.ru)}</p></div>`).join('')}</div>`).join('')}</div></div>
<div class="side"><div><h3>Двигаемся</h3><p>${esc(s.move)}</p></div><div><h3>Новые слова</h3><ul class="voc">${s.words.map(([e, r]) => `<li><button type="button" class="exa" data-w="${esc(e)}" lang="en">${SPK}<span>${esc(e)}</span></button>${esc(r)}</li>`).join('')}</ul></div><div><h3>Проверь себя</h3>${s.quiz.map((q, i) => `<div class="mini" data-q="${i}"><p>${esc(q[0]).replace('___', '<u class="hole">?</u>')}</p><div class="opts">${q[1].map((o, j) => `<button type="button" data-o="${j}">${esc(o)}</button>`).join('')}</div></div>`).join('')}<p id="all" class="good" hidden>Все ответы верные. Молодец!</p><p><a href="../zadaniya/3.html#tema-${s.unit}">Больше заданий на эту тему</a></p></div></div>`;
  syls = [...box.querySelectorAll('.sy')];
}
const mark = k => box.querySelectorAll('.ln').forEach(l => l.classList.toggle('now', l.dataset.l === k));
const go = (id, move) => { if (location.hash !== '#' + id) location.hash = id; else show(SONGS.find(s => s.id === id)); if (move) box.scrollIntoView(); };
pick.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(b.dataset.id, true); });
box.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  const L = song.verses.flatMap((v, a) => v.map((l, c) => [`${a}-${c}`, l.say])).filter(x => x[1]);
  if (b.id === 'play') playing ? stop() : play();
  else if (b.id === 'slow') { slow = !slow; b.setAttribute('aria-pressed', slow); if (playing) play(); }
  else if (b.id === 'ru') { ru = !ru; b.setAttribute('aria-pressed', ru); box.querySelector('.lyrics').classList.toggle('noru', !ru); }
  else if (b.id === 'words') { stop(); if (b.textContent === 'Остановить') return Golos.stop(); Golos.read(L.map(x => x[1]), { slow, step: i => mark(L[i][0]), end: () => { mark(''); b.textContent = 'Послушать слова'; } }); b.textContent = 'Остановить'; }
  else if (d.say) { stop(); const x = L.find(y => y[0] === d.say); Golos.read([x[1]], { slow, step: () => mark(x[0]), end: () => mark('') }); }
  else if (d.w) { stop(); Golos.read([d.w]); }
  else if (d.o) {
    const m = b.closest('.mini'), q = song.quiz[m.dataset.q];
    if (+d.o === q[2]) { b.className = 'ok'; m.querySelectorAll('button').forEach(x => x.disabled = true); const h = m.querySelector('.hole'); if (h) h.textContent = q[1][q[2]]; m.classList.add('fin'); if (box.querySelectorAll('.fin').length === song.quiz.length) $('#all').hidden = false; }
    else { b.className = 'no'; b.disabled = true; }
  }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) { stop(); Golos.stop(); } });
const route = () => show(SONGS.find(s => '#' + s.id === location.hash) || SONGS[0]);
addEventListener('hashchange', route); route();
}
