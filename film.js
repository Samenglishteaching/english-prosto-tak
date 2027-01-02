// Кнопки у флага. Гимн звучит только по нажатию. Флаг можно остановить: подставляем неподвижный кадр
{
const pb = document.querySelector('#film-play'), gb = document.querySelector('#gimn'), flags = [...document.querySelectorAll('.silk')], a = new Audio();
a.preload = 'none'; a.src = 'video/gimn.mp3';
let on = !matchMedia('(prefers-reduced-motion: reduce)').matches;
const show = () => { pb.textContent = on ? 'Остановить флаг' : 'Оживить флаг'; };
pb.addEventListener('click', () => { on = !on; for (const f of flags) { f.parentNode.querySelector('source')?.remove(); f.src = on ? 'video/flag-silk.webp' : 'video/flag-silk.jpg'; } show(); });
const say = () => { gb.textContent = a.paused ? 'Включить гимн' : 'Выключить гимн'; };
for (const n of ['play', 'pause', 'ended']) a.addEventListener(n, say);
a.addEventListener('error', () => { gb.textContent = 'Гимн не загрузился'; });
gb.addEventListener('click', () => { if (a.paused) a.play().catch(() => {}); else { a.pause(); a.currentTime = 0; } });
pb.hidden = gb.hidden = false; show();
}
