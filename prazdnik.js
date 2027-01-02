// Праздник вверху страницы: включается сам в свой день по Москве. Проверить заранее: добавить к адресу ?prazdnik
{
const box = document.querySelector('.fest'), day = new Date(Date.now() + 108e5).toISOString().slice(5, 10);
if (day === box.dataset.day || new URLSearchParams(location.search).has('prazdnik')) {
  box.hidden = false;
  // Звук только по нажатию
  const a = new Audio(), btns = [...box.querySelectorAll('[data-say]')], mark = b => { for (const x of btns) x.classList.toggle('now', x === b); };
  for (const b of btns) b.addEventListener('click', () => { a.src = b.dataset.say; mark(b); a.play().catch(e => { if (e.name !== 'AbortError') mark(); }); });
  a.addEventListener('ended', () => mark());
  // Снег: мягкие хлопья, останавливается кнопкой и при «меньше движения»
  const c = box.querySelector('#sneg'), x = c.getContext('2d'), sb = box.querySelector('#sneg-stop'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  let on = !calm.matches, seen = true, raf = 0, last = 0, W = 0, H = 0, F = [];
  const size = () => { const d = Math.min(devicePixelRatio, 1.5); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    F = Array.from({ length: Math.round(Math.min(130, W * H / 6500)) }, () => { const r = 1.3 + Math.random() ** 2 * 4.2; return { x: Math.random() * W, y: Math.random() * H, r, v: 14 + r * 11, p: Math.random() * 7 }; }); paint(0); };
  const paint = dt => { x.clearRect(0, 0, W, H); x.fillStyle = '#ffffffe6';
    for (const f of F) { f.p += dt; f.y += f.v * dt; if (f.y > H + 8) { f.y = -8; f.x = Math.random() * W; } x.beginPath(); x.arc(f.x + Math.sin(f.p * .9) * 14, f.y, f.r, 0, 7); x.fill(); } };
  const tick = t => { raf = 0; if (!on || !seen || document.hidden) return; if (t - last > 30) { paint(last ? Math.min(.1, (t - last) / 1000) : .03); last = t; } raf = requestAnimationFrame(tick); };
  const run = () => { if (!raf && on && seen) { last = 0; raf = requestAnimationFrame(tick); } };
  const show = () => { sb.textContent = on ? 'Остановить снег' : 'Включить снег'; };
  sb.addEventListener('click', () => { on = !on; show(); run(); });
  calm.addEventListener('change', () => { on = !calm.matches; show(); run(); });
  document.addEventListener('visibilitychange', run);
  new ResizeObserver(size).observe(c); new IntersectionObserver(e => { seen = e[0].isIntersecting; run(); }).observe(c);
  sb.hidden = false; show(); run();
}
}
