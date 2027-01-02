// Видео с флагом вверху страницы. Звук только по нажатию; при «меньше движения» и экономии трафика видео ждёт кнопку
{
const v = document.querySelector('#film'), pb = document.querySelector('#film-play'), gb = document.querySelector('#gimn'), a = new Audio();
a.preload = 'none'; a.src = 'video/gimn.mp3';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches || navigator.connection?.saveData;
let want = !calm;
const start = () => { if (!v.src) v.src = innerWidth * Math.min(devicePixelRatio, 2) > 1100 ? 'video/rossiya.mp4' : 'video/rossiya-480.mp4'; v.muted = true; v.play().catch(() => {}); };
const show = () => { pb.textContent = v.paused ? 'Включить видео' : 'Остановить видео'; };
v.addEventListener('play', show); v.addEventListener('pause', show);
pb.addEventListener('click', () => { want = v.paused; want ? start() : v.pause(); });
// За пределами экрана видео не работает и не тратит заряд
new IntersectionObserver(([e]) => { if (e.isIntersecting && want) start(); else if (!e.isIntersecting) v.pause(); }).observe(v);
const say = () => { gb.textContent = a.paused ? 'Включить гимн' : 'Выключить гимн'; };
for (const n of ['play', 'pause', 'ended']) a.addEventListener(n, say);
a.addEventListener('error', () => { gb.textContent = 'Гимн не загрузился'; });
gb.addEventListener('click', () => { if (a.paused) a.play().catch(() => {}); else { a.pause(); a.currentTime = 0; } });
pb.hidden = gb.hidden = false; show();
}
