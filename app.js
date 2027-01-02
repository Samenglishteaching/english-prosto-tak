{
const $ = s => document.querySelector(s);

// Говорящая картинка
const found = new Set(), all = document.querySelectorAll('.o');
function say(t) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  u.lang = 'en-GB'; u.rate = .85;
  const v = speechSynthesis.getVoices().find(v => v.lang.startsWith('en'));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
all.forEach(o => {
  o.setAttribute('tabindex', 0);
  o.setAttribute('role', 'button');
  o.setAttribute('aria-label', o.dataset.ru + ' по-английски');
  const go = () => {
    const { en, ru } = o.dataset;
    found.add(en); say(en);
    o.classList.remove('on'); void o.getBoundingClientRect(); o.classList.add('on');
    const b = document.createElement('b'), s = document.createElement('span');
    b.textContent = en;
    s.textContent = found.size === all.length ? ru + '. Все 10 слов найдены, молодец!' : `${ru}. Найдено ${found.size} из ${all.length}`;
    $('#word').replaceChildren(b, s);
  };
  o.addEventListener('click', go);
  o.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
});

// Программа и проверка: [вопрос, варианты, номер верного, пояснение]
const G = {
  3: { t: ['Семья, день рождения, любимая еда', 'Моя комната, школа, друзья и питомцы', 'Выходной день и каникулы'],
    g: ['There was и there were', 'Past Simple: что было вчера', 'Some и any, much и many', 'Чей это? Притяжательная форма с ’s'],
    q: [['There ___ two cats on the sofa.', ['is', 'are', 'am'], 1, 'Кошек две, поэтому there are.'],
      ['___ apples are there on the table?', ['How much', 'How old', 'How many'], 2, 'Яблоки можно посчитать, значит how many.'],
      ['Yesterday we ___ to the zoo.', ['went', 'go', 'goes'], 0, 'Вчера: прошедшее время. Go превращается в went.'],
      ['This is my ___ bike.', ['brother', 'brother’s', 'brothers'], 1, 'Велосипед брата. На вопрос «чей?» отвечает ’s.'],
      ['I’d like ___ a cake.', ['bake', 'baking', 'to bake'], 2, 'После I’d like ставим to и глагол.']] },
  4: { t: ['Распорядок дня и домашние дела', 'Внешность и характер друзей', 'Путешествия, погода, покупки'],
    g: ['Present Continuous: что происходит сейчас', 'Планы: to be going to и will', 'Must и have to', 'Степени сравнения: big, bigger, the biggest'],
    q: [['Look! The dog ___ in the garden.', ['is running', 'runs', 'run'], 0, 'Look! Значит, всё происходит прямо сейчас.'],
      ['An elephant is ___ than a horse.', ['big', 'the biggest', 'bigger'], 2, 'Сравниваем двух животных: bigger than.'],
      ['You ___ wash your hands before lunch.', ['are', 'must', 'have'], 1, 'Must: должен. После него глагол без to.'],
      ['I’m going ___ my granny on Sunday.', ['to visit', 'visit', 'visiting'], 0, 'Планы: be going to и глагол.'],
      ['Your idea is good, but her idea is ___.', ['gooder', 'better', 'best'], 1, 'Good меняется не по правилу: good, better, the best.']] },
  5: { t: ['Семья, друзья и праздники', 'Здоровый образ жизни и спорт', 'Школа, природа, родной город', 'Россия и страны изучаемого языка'],
    g: ['Present Perfect: результат к этому моменту', 'Вопросы с хвостиком: …, don’t you?', 'Сравнение наречий: fast, faster', 'Interesting и interested'],
    q: [['I have never ___ to London.', ['was', 'been', 'be'], 1, 'Have и третья форма: be, was, been.'],
      ['You like music, ___?', ['don’t you', 'do you', 'aren’t you'], 0, 'В начале утверждение, значит хвостик отрицательный.'],
      ['She has ___ finished her homework.', ['yesterday', 'ago', 'already'], 2, 'Already (уже) дружит с Present Perfect.'],
      ['Tom runs ___ than me.', ['more fast', 'faster', 'fastest'], 1, 'Короткое слово получает -er: faster.'],
      ['It’s a very ___ film.', ['interested', 'interest', 'interesting'], 2, 'Фильм интересный: -ing. Человек заинтересован: -ed.']] },
  6: { t: ['Характер человека, книги и кино', 'Путешествия и климат', 'Жизнь в городе и в деревне', 'Известные люди: писатели, учёные'],
    g: ['Past Continuous: что происходило в тот момент', 'For и since', 'Who, which, that в сложном предложении', 'Should, may, need и be able to'],
    q: [['When Mum came home, I ___ my homework.', ['am doing', 'was doing', 'do'], 1, 'Действие шло, когда пришла мама: was doing.'],
      ['We have lived here ___ 2020.', ['since', 'for', 'ago'], 0, 'Since: с какого момента. For: как долго.'],
      ['This is the boy ___ won the race.', ['which', 'whose', 'who'], 2, 'О людях говорим who.'],
      ['My bag is as ___ as yours.', ['heavier', 'heavy', 'the heaviest'], 1, 'Между as и as слово не меняется.'],
      ['There is only ___ milk in the fridge.', ['a little', 'a few', 'many'], 0, 'Молоко не считаем поштучно: a little.']] }
};
let grade = 3, n = 0, right = 0;
const list = a => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';
function pick(g) {
  grade = g; n = right = 0;
  $('#tabs').innerHTML = [3, 4, 5, 6].map(i => `<button type="button" data-g="${i}" aria-pressed="${i === g}">${i} <small>класс</small></button>`).join('');
  $('#plan').innerHTML = `${g === 3 ? '<h3>Новая сказка</h3><p>Помоги медведю найти кошку. Шесть 3D-сцен с английской озвучкой и заданиями по теме There is, there was.</p><div class="row tale"><a class="btn" href="skazka/3-1.html">Открыть сказку</a></div>' : ''}<h3>О чём говорим</h3>${list(G[g].t)}<h3>Какую грамматику разбираем</h3>${list(G[g].g)}<p>Это основные темы класса. Порядок подстроим под ваш учебник.</p><h3>Материалы для занятий</h3><div class="row"><a class="btn" href="klass/${g}.html">Всё для ${g} класса</a><a class="btn ghost" href="pdf/uchebnik-${g}-klass.pdf" download>Учебник в PDF</a><a class="btn ghost" href="tetradi/${g}-klass.html">Рабочая тетрадь</a></div><p class="src">Тетрадь бесплатная: шесть тем с упражнениями и ответами. Для учителя и взрослых, которые помогают ребёнку: <a href="programma/${g}-klass.html">официальная программа, ${g} класс</a>.</p>`;
  ask();
}
function ask() {
  const [q, a] = G[grade].q[n];
  $('#quiz').innerHTML = `<span>Вопрос ${n + 1} из 5</span><p class="q">${q}</p><div class="a">${a.map((x, i) => `<button type="button" data-i="${i}">${x}</button>`).join('')}</div>`;
}
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const g = +b.dataset.g; pick(g); $(`#tabs [data-g="${g}"]`).focus();
  $('#f-grade').value = g; msg();
});
$('#quiz').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.i) {
    const [, , ok, why] = G[grade].q[n], i = +b.dataset.i;
    if (i === ok) right++;
    document.querySelectorAll('#quiz .a button').forEach((x, k) => { x.disabled = true; if (k === ok) x.className = 'ok'; else if (k === i) x.className = 'no'; });
    $('#quiz').insertAdjacentHTML('beforeend', `<p class="why"><b>${i === ok ? 'Верно!' : 'Почти.'}</b> ${why}</p><button type="button" class="btn" data-next>${n < 4 ? 'Дальше' : 'Результат'}</button>`);
    $('#quiz [data-next]').focus({ preventScroll: true });
  } else if ('next' in b.dataset) {
    if (++n < 5) ask();
    else $('#quiz').innerHTML = `<h3>Верных ответов: ${right} из 5</h3><p>${right === 5 ? 'Отлично! Можно брать темы посложнее и больше говорить.' : right > 2 ? 'Хорошая основа. Пару тем разберём, и всё встанет на место.' : 'Ничего страшного: с этого и начнём. Каждую тему можно разобрать спокойно, шаг за шагом.'}</p><div class="row"><button type="button" class="btn" data-again>Ещё раз</button><a class="btn ghost" href="#contact">Записаться на урок</a></div>`;
  } else pick(grade);
});

// Заявка на урок: тема, к какому дню, удобные дни и часы. Время урока выбирает учитель
const F = id => $('#f-' + id), pad2 = n => String(n).padStart(2, '0'), line = s => s.trim().replace(/\s+/g, ' ');
const iso = d => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`, dmy = v => v ? v.split('-').reverse().join('.') : '…';
function zone() { // часы посетителя и московские
  const off = -new Date((F('d1').value || iso(new Date())) + 'T12:00').getTimezoneOffset(), a = Math.abs(off);
  const msk = t => { const m = (+t.slice(0, 2) * 60 + +t.slice(3) - off + 180 + 2880) % 1440; return pad2(m / 60 | 0) + ':' + pad2(m % 60); };
  return [`UTC${off < 0 ? '-' : '+'}${pad2(a / 60 | 0)}:${pad2(a % 60)}`, msk];
}
function request() {
  const [utc, msk] = zone(), t1 = F('t1').value, t2 = F('t2').value, by = F('by').value, c = line(F('city').value), w = line(F('wish').value);
  return [`Здравствуйте, Уссама! Хочу записать на урок ребёнка, ${F('grade').value} класс.`, `Тема: ${line(F('topic').value) || '…'}`, `Нужно: ${F('need').value}`, by && `Подготовиться к: ${dmy(by)}`,
    `Удобные дни: с ${dmy(F('d1').value)} по ${dmy(F('d2').value)}`, `Удобное время: с ${t1 || '…'} до ${t2 || '…'} (${utc}${t1 && t2 ? `, по Москве с ${msk(t1)} до ${msk(t2)}` : ''})`,
    w && `Пожелания: ${w}`, c && `Город: ${c}`, 'На уроке рядом с ребёнком всегда будет взрослый.', F('photo').checked && 'Фото страницы прилагаю к письму.'].filter(Boolean).join('\n');
}
function rules() {
  const d1 = F('d1').value, d2 = F('d2').value, t1 = F('t1').value, t2 = F('t2').value, m = t => +t.slice(0, 2) * 60 + +t.slice(3);
  F('d2').setCustomValidity(d1 && d2 && d2 < d1 ? 'Последний день должен быть не раньше первого.' : '');
  F('t2').setCustomValidity(t1 && t2 && m(t2) - m(t1) < 60 ? 'Урок длится час: выберите промежуток не меньше часа.' : '');
  $('#photo-how').hidden = !F('photo').checked;
}
for (const k of ['d1', 'd2', 'by']) F(k).min = iso(new Date());
{ const q = new URLSearchParams(location.search), g = q.get('klass'); if (/^[3-6]$/.test(g)) F('grade').value = g; if (q.get('tema')) F('topic').value = q.get('tema').slice(0, 120); }
rules(); $('#form').addEventListener('input', rules);

// Почта в браузере: для тех, у кого почтовая программа не настроена
const WEB = [
  ['Яндекс Почта', (to, s, b, m) => 'https://mail.yandex.ru/compose?mailto=' + encodeURIComponent(m)],
  ['Почта Mail.ru', (to, s, b, m) => 'https://e.mail.ru/cgi-bin/sentmsg?mailto=' + encodeURIComponent(m)],
  ['Gmail', (to, s, b) => `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${s}&body=${b}`],
  ['Outlook, Hotmail', (to, s, b) => `https://outlook.live.com/mail/0/deeplink/compose?to=${to}&subject=${s}&body=${b}`]
].map(([n, f]) => { const a = document.createElement('a'); a.className = 'btn'; a.textContent = n; a.target = '_blank'; a.rel = 'noopener noreferrer'; $('#web .row').append(a); return [a, f]; });
function webmail() {
  const to = [CONTACTS.email, CONTACTS.email2].filter(Boolean).join(','), s = encodeURIComponent('Бесплатный английский'), b = encodeURIComponent(text()), m = `mailto:${to}?subject=${s}&body=${b}`;
  $('#mail').href = m; $('#web').hidden = false;
  WEB.forEach(([a, f]) => a.href = f(to, s, b, m));
}

// Сообщение для записи
const text = request;
function msg() {
  $('#msg').textContent = text();
  if (CONTACTS.email) {
    $('#mail').hidden = false;
    webmail();
  }
}
$('#form').addEventListener('input', msg);
for (const a of document.querySelectorAll('#mail, #web a')) a.addEventListener('click', e => { if (!$('#form').reportValidity()) e.preventDefault(); });
$('#form').addEventListener('submit', async e => {
  e.preventDefault();
  const b = $('#form button');
  try { await navigator.clipboard.writeText(text()); b.textContent = 'Скопировано'; }
  catch { getSelection().selectAllChildren($('#msg')); b.textContent = 'Текст выделен, скопируйте его'; }
  setTimeout(() => b.textContent = 'Скопировать сообщение', 3000);
});

// Контакты из config.js
const names = { vk: 'ВКонтакте', max: 'MAX', avito: 'Авито', telegram: 'Telegram' };
for (const k in CONTACTS) {
  if (!CONTACTS[k]) continue;
  const a = document.createElement('a');
  a.className = 'btn';
  a.href = k.startsWith('email') ? 'mailto:' + CONTACTS[k] : k === 'phone' ? 'tel:' + CONTACTS[k].replace(/[^+\d]/g, '') : CONTACTS[k];
  a.textContent = names[k] || CONTACTS[k];
  $('#links').append(a);
}
if (!$('#links').children.length) $('#links').innerHTML = '<p class="soon">Ссылки для связи скоро появятся здесь.</p>';
if (TEACHER.profile) { $('#profile').href = TEACHER.profile; $('#profile').hidden = false; }
if (TEACHER.photo) { $('#photo').src = TEACHER.photo; $('#photo').hidden = false; }
if (location.protocol === 'https:') { $('#share').href = 'https://vk.com/share.php?url=' + encodeURIComponent(location.origin + location.pathname); $('#share').hidden = false; }

pick(3); msg();
}
