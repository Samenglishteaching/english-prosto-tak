// Онлайн-задания. Ответы никуда не отправляются и не сохраняются
{
const $ = s => document.querySelector(s), sheet = $('#sheet'), themes = $('#themes');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9q2 3 0 6M18 6.500q4 5.500 0 11"/></svg>';
const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.500 7 .800-5.200 4.800 1.400 7L12 17.600 5.800 21.100l1.400-7L2 9.300l7-.800Z"/></svg>';
const norm = s => s.toLowerCase().replace(/[‘’`´]/g, "'").replace(/n't\b/g, ' not').replace(/\b(i)'m\b/g, '$1 am').replace(/\b(we|you|they)'re\b/g, '$1 are').replace(/[.!?,]/g, '').replace(/\s+/g, ' ').trim();
const best = UNITS.map(() => null);
let u = 0, k = 0, tries = 0, first = 0, marks = [], picked = [];

function menu() {
  themes.innerHTML = UNITS.map((x, i) => `<button type="button" data-u="${i}" aria-pressed="${i === u}"><i>${i + 1}</i><span>${esc(x.t)}</span>${best[i] === null ? '' : `<em>${best[i]} из ${x.q.length}</em>`}</button>`).join('');
}
function open(i) {
  Golos.stop(); u = i; k = first = 0; marks = []; menu(); const x = UNITS[u];
  sheet.innerHTML = `<h2>${esc(x.t)}</h2><div class="ruleb"><p>${esc(x.r)}</p>${x.read
    ? `<p class="text" lang="en">${x.ex.map((s, j) => `<button type="button" class="sent" data-say="${j}">${esc(s)}</button>`).join(' ')}</p><div class="row"><button type="button" class="btn small" id="all">${SPK}Слушать рассказ</button><button type="button" class="btn small ghost" id="slow">Медленно</button></div>`
    : x.ex.map((s, j) => `<button type="button" class="exa" data-say="${j}" lang="en">${SPK}<span>${esc(s)}</span></button>`).join('')}</div><div id="task"></div>`;
  task();
}
const dots = () => `<div class="marks" role="img" aria-label="Задание ${Math.min(k + 1, UNITS[u].q.length)} из ${UNITS[u].q.length}">${UNITS[u].q.map((_, i) => `<i class="${i === k ? 'now' : marks[i] || ''}"></i>`).join('')}</div>`;
function task() {
  const q = UNITS[u].q[k]; tries = 0; picked = [];
  let body = esc(q.q), ctl = '';
  const many = (q.q.match(/___/g) || []).length;
  if (q.k === 't') {
    let n = 0; const inp = () => `<input class="in-w" id="w${n}" aria-label="Ответ${many > 1 ? ' ' + (n + 1) : ''}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="en"${n++ ? '' : ' data-first'}>`;
    body = body.replace(/___/g, inp); if (!n) ctl = `<p>${inp()}</p>`;
    ctl += '<button type="submit" class="btn">Проверить</button>';
  } else if (q.k === 'c') { body = body.replace('___', '<u class="hole">?</u>'); ctl = `<div class="opts">${q.o.map((o, i) => `<button type="button" data-o="${i}">${esc(o === 'true' ? 'true, верно' : o === 'false' ? 'false, неверно' : o)}</button>`).join('')}</div>`; }
  else {
    let mix; do mix = q.p.map((x, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]); while (q.p.length > 2 && mix.every((x, i) => x === i));
    ctl = `<div class="built" id="built" aria-label="Твоё предложение"></div><div class="tiles" id="tiles">${mix.map(i => `<button type="button" data-t="${i}">${esc(q.p[i])}</button>`).join('')}</div><div class="row"><button type="submit" class="btn">Проверить</button><button type="button" class="btn ghost" id="clear">Сначала</button></div>`;
  }
  $('#task').innerHTML = `${dots()}<form class="task" novalidate><p class="ask">${esc(q.k === 'b' && q.t.startsWith('Ответь') ? 'Ответь на вопрос: собери ответ из слов.' : q.k === 'b' ? q.t + ' Нажимай на слова по порядку.' : q.t)}</p><p class="line-q">${body}</p>${ctl}<div id="fb" aria-live="polite"></div></form>`;
}
const answerText = q => q.k === 'b' ? q.a[0] : q.k === 'c' ? q.a : (q.q.match(/___/g) || []).length > 1 ? q.a.join(' … ') : q.a[0];
function done(ok) {
  const q = UNITS[u].q[k];
  if (!ok && !tries++) {
    const h = q.k === 'c' ? 'Почти. Прочитай правило выше и выбери ещё раз.' : q.k === 'b' ? 'Почти. Проверь порядок слов и попробуй ещё раз.' : 'Почти. Посмотри на правило и на буквы, попробуй ещё раз.';
    $('#fb').innerHTML = `<p class="hint">${h}</p>`; return;
  }
  const clean = ok && !tries; if (clean) first++;
  marks[k] = clean ? 'ok' : ok ? 'mid' : 'no';
  $('#task').querySelectorAll('.task button,.task input').forEach(b => b.disabled = true);
  $('#task .marks').outerHTML = dots().replace('"now"', `"now ${marks[k]}"`);
  const last = k === UNITS[u].q.length - 1;
  $('#fb').innerHTML = `<p class="${ok ? 'good' : 'hint'}">${ok ? (clean ? 'Верно!' : 'Верно, получилось!') : 'Правильный ответ:'} ${ok ? '' : `<b lang="en">${esc(answerText(q))}</b>`}</p><button type="button" class="btn" id="next">${last ? 'Результат' : 'Дальше'}</button>`;
  $('#next').focus({ preventScroll: true });
}
function result() {
  const x = UNITS[u], n = x.q.length, part = first / n, s = part === 1 ? 3 : part >= .6 ? 2 : 1;
  best[u] = Math.max(best[u] ?? 0, first); menu();
  $('#task').innerHTML = `<div class="total"><p class="stars" role="img" aria-label="Звёзды: ${s} из 3">${[0, 1, 2].map(i => `<span class="${i < s ? 'on' : ''}">${STAR}</span>`).join('')}</p><h3>С первого раза: ${first} из ${n}</h3><p>${s === 3 ? 'Отлично! Тема твоя.' : s === 2 ? 'Хорошо получается. Повтори тему ещё раз или иди дальше.' : 'Тема непростая. Перечитай правило и попробуй снова, станет легче.'}</p><p class="me"><b>Расскажи на уроке или дома.</b> ${esc(x.me)}</p><div class="row">${u < UNITS.length - 1 ? '<button type="button" class="btn" id="go">Следующая тема</button>' : `<a class="btn" href="../klass/${GRADE}.html">К странице класса</a>`}<button type="button" class="btn ghost" id="again">Ещё раз</button></div></div>`;
}
const draw = () => { const q = UNITS[u].q[k]; $('#built').innerHTML = picked.map((i, j) => `<button type="button" data-b="${j}">${esc(q.p[i])}</button>`).join(''); $('#tiles').querySelectorAll('button').forEach(b => b.disabled = picked.includes(+b.dataset.t)); };
const go = i => { if (location.hash === '#tema-' + (i + 1)) open(i); else location.hash = 'tema-' + (i + 1); };
themes.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { go(+b.dataset.u); if (innerWidth < 900) sheet.scrollIntoView(); } });
sheet.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset, x = UNITS[u], q = x.q[k];
  const mark = j => sheet.querySelectorAll('[data-say]').forEach(s => s.classList.toggle('on', +s.dataset.say === j));
  if (d.say) Golos.read([x.ex[+d.say]], { step: () => mark(+d.say), end: () => mark(-1) });
  else if (b.id === 'all' || b.id === 'slow') Golos.read(x.ex, { slow: b.id === 'slow', step: mark, end: () => mark(-1) });
  else if (d.o) { const ok = q.o[+d.o] === q.a; b.classList.add(ok ? 'ok' : 'no'); if (ok && sheet.querySelector('.hole')) sheet.querySelector('.hole').textContent = q.a; b.blur(); b.disabled = true; done(ok); }
  else if (d.t) { picked.push(+d.t); draw(); } else if (d.b) { picked.splice(+d.b, 1); draw(); }
  else if (b.id === 'clear') { picked = []; draw(); }
  else if (b.id === 'next') { k++; if (k < x.q.length) { task(); const f = sheet.querySelector('[data-first]'); if (f) f.focus({ preventScroll: true }); } else result(); }
  else if (b.id === 'go') { go(u + 1); sheet.scrollIntoView(); } else if (b.id === 'again') open(u);
});
sheet.addEventListener('submit', e => {
  e.preventDefault(); const q = UNITS[u].q[k];
  if ($('#next')) return;
  if (q.k === 'b') { if (picked.length) done(q.a.some(a => norm(a) === norm(picked.map(i => q.p[i]).join(' ')))); return; }
  const v = [...sheet.querySelectorAll('.in-w')].map(i => norm(i.value)); if (v.some(x => !x)) { $('#fb').innerHTML = '<p class="hint">Напиши ответ в пустом месте.</p>'; return; }
  const eq = (x, a) => x === norm(a) || x === norm(a).replace(/^a /, '') || (norm(a) === 'twenty' && x === '20');
  done(v.length > 1 ? v.every((x, i) => eq(x, q.a[i])) : q.a.some(a => eq(v[0], a)));
});
const route = () => { const m = location.hash.match(/^#tema-(\d)$/); open(m && UNITS[m[1] - 1] ? m[1] - 1 : 0); };
addEventListener('hashchange', route); route();
}
