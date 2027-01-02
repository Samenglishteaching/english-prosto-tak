// Пять вопросов дня: выбор зависит только от даты (по Москве), у всех одинаковый. Ответы не сохраняются
{
const $ = s => document.querySelector(s), box = $('#day'), LIVE = 'https://samenglishteaching.github.io/english-prosto-tak/segodnya/index.html';
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const now = new Date(Date.now() + 108e5), n = Math.floor(now / 864e5), date = now.toLocaleDateString('ru', { day: 'numeric', month: 'long', timeZone: 'UTC' });
let g, Q, k, right;
function rnd(seed) { return () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function start(x) {
  g = x; k = right = 0;
  // список перемешан раз в круг, каждый день берём следующие пять
  const A = DAY[g], turns = Math.floor(A.length / 5), r = rnd(Math.floor(n / turns) * 10 + +g), m = A.map((_, i) => i);
  for (let i = m.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [m[i], m[j]] = [m[j], m[i]]; }
  Q = m.slice(n % turns * 5, n % turns * 5 + 5).map(i => A[i]);
  document.querySelectorAll('#pickg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === g));
  ask();
}
function ask() {
  const q = Q[k];
  box.innerHTML = `<p class="small-d">${date}, ${g} класс. Вопрос ${k + 1} из 5</p><p class="ask">${esc(q.t)}</p><p class="line-q" lang="en">${esc(q.q).replace('___', q.o ? '<u class="hole">?</u>' : '<input class="in-w" aria-label="Ответ" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">')}</p>${q.o ? `<div class="opts">${q.o.map((o, i) => `<button type="button" data-o="${i}">${esc(o)}</button>`).join('')}</div>` : '<button type="button" class="btn" id="check">Проверить</button>'}<div id="fb" aria-live="polite"></div>`;
  const f = box.querySelector('input'); if (f && k) f.focus({ preventScroll: true });
}
function end() {
  const text = `Пять вопросов дня по английскому, ${g} класс: у меня ${right} из 5. А у тебя?`, u = encodeURIComponent(LIVE), t = encodeURIComponent(text);
  box.innerHTML = `<h2>${right} из 5</h2><p>${right === 5 ? 'Отлично! Позови друзей, пусть попробуют догнать.' : right > 2 ? 'Хорошо! Завтра будет другой набор.' : 'Ничего страшного. Открой темы ниже, завтра получится лучше.'}</p><h3>Темы сегодняшних вопросов</h3><ul>${[...new Map(Q.map(q => [q.s, q.n]))].map(([s, x]) => `<li><a href="../temy/${s}.html">${esc(x)}</a></li>`).join('')}</ul><div class="row"><a class="btn" target="_blank" rel="noopener" href="https://vk.com/share.php?url=${u}&title=${t}">Позвать во ВКонтакте</a><a class="btn ghost" target="_blank" rel="noopener" href="https://t.me/share/url?url=${u}&text=${t}">Позвать в Telegram</a><button type="button" class="btn ghost" data-copy="${esc(text + ' ' + LIVE)}">Скопировать результат</button></div>`;
}
$('#pickg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { history.replaceState(null, '', '#klass-' + b.dataset.g); start(b.dataset.g); } });
const norm = s => s.toLowerCase().replace(/[‘’`´]/g, "'").replace(/n't\b/g, ' not').replace(/[.!?,]/g, '').replace(/\s+/g, ' ').trim();
function told(ok, q) {
  $('#fb').innerHTML = `<p class="${ok ? 'good' : 'hint'}"><b>${ok ? 'Верно!' : q.o ? 'Почти.' : 'Правильный ответ: <span lang="en">' + esc(q.a[0]) + '</span>.'}</b> ${esc(q.r)}</p><button type="button" class="btn" id="next">${k < 4 ? 'Дальше' : 'Результат'}</button>`;
  $('#next').focus({ preventScroll: true });
}
function check() {
  const q = Q[k], f = box.querySelector('input'), v = norm(f.value); if (f.disabled) return;
  if (!v) { $('#fb').innerHTML = '<p class="hint">Напиши ответ в пустом месте.</p>'; return; }
  const ok = q.a.some(a => norm(a) === v); if (ok) right++; f.disabled = true; $('#check').remove(); told(ok, q);
}
box.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); check(); } });
box.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.o) {
    const q = Q[k], ok = q.o[+b.dataset.o] === q.a; if (ok) right++;
    box.querySelectorAll('.opts button').forEach((x, i) => { x.disabled = true; if (q.o[i] === q.a) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
    told(ok, q);
  } else if (b.id === 'check') check();
  else if (b.id === 'next') { if (++k < 5) ask(); else end(); }
});
const m = location.hash.match(/^#klass-([3-9])$/); if (m) start(m[1]);
}
