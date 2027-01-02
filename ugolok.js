// Сегодняшняя дата по Москве. Если памятной даты нет, показываем факт о России и ближайшую дату
{
const box = document.querySelector('#ugol'), now = new Date(Date.now() + 108e5), Y = now.getUTCFullYear(), today = Date.UTC(Y, now.getUTCMonth(), now.getUTCDate());
const el = (t, x, c) => { const e = document.createElement(t); if (x) e.textContent = x; if (c) e.className = c; return e; };
const at = (d, y) => { if (typeof d.d === 'number') return Date.UTC(y, d.m - 1, d.d);
  const w = d.d.endsWith('вс') ? 0 : 6, n = d.d[0];
  if (n === 'L') { const z = new Date(Date.UTC(y, d.m, 0)); return Date.UTC(y, d.m - 1, z.getUTCDate() - (z.getUTCDay() - w + 7) % 7); }
  const a = new Date(Date.UTC(y, d.m - 1, 1)); return Date.UTC(y, d.m - 1, 1 + (w - a.getUTCDay() + 7) % 7 + (n - 1) * 7); };
const pl = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? b : c;
const say = t => new Date(t).toLocaleDateString('ru', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const eng = (en, ru) => { const p = el('p', '', 'enl'), b = el('b', en); b.lang = 'en'; p.append(b, ru ? ' ' + ru : ''); return p; };
const A = DATES.flatMap(d => [[at(d, Y), d], [at(d, Y + 1), d]]).sort((a, b) => a[0] - b[0]), T = A.filter(a => a[0] === today), next = A.find(a => a[0] > today), out = [];
out.push(el('p', 'Сегодня ' + say(today), 'small-d'));
for (const [, d] of T) { const n = Y - d.y; out.push(el('h3', d.n), el('p', d.t + (d.y && n > 0 ? ` Это было ${n} ${pl(n, 'год', 'года', 'лет')} назад, в ${d.y} году.` : '')), eng(d.en, d.ru)); }
if (!T.length) { const f = FACTS[Math.round(today / 864e5) % FACTS.length]; out.push(el('h3', 'Знаешь ли ты?'), el('p', f.t), eng(f.en)); }
const k = Math.round((next[0] - today) / 864e5), q = el('p', '', 'nextd'); q.append(el('b', k === 1 ? 'Завтра: ' : `Через ${k} ${pl(k, 'день', 'дня', 'дней')}, ${say(next[0])}: `), next[1].n); out.push(q);
box.replaceChildren(...out);
}
