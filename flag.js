// Флаг на ветру: рисуем полосками, складки считаем волной. Без картинок и библиотек
for (const c of document.querySelectorAll('.flagc')) {
  const x = c.getContext('2d'), W = 690, H = 460, X = 70, Y = 90, N = 230, COL = ['#ffffff', '#0039a6', '#d52b1e'];
  const calm = matchMedia('(prefers-reduced-motion: reduce)'); let on = false, last = 0;
  const wave = (u, t) => { const a = u ** .75; return [a * (26 * Math.sin(u * 7.2 - t * 3.1) + 10 * Math.sin(u * 13.5 - t * 4.7 + 1)) + u * 14, a * (Math.cos(u * 7.2 - t * 3.1) * .75 + Math.cos(u * 13.5 - t * 4.7 + 1) * .5)]; };
  function draw(t) {
    x.clearRect(0, 0, c.width, c.height);
    const g = x.createLinearGradient(44, 0, 66, 0); g.addColorStop(0, '#8d8aa3'); g.addColorStop(.4, '#ffffff'); g.addColorStop(1, '#6d6a86');
    x.fillStyle = g; x.fillRect(46, 50, 18, 590); x.beginPath(); x.fillStyle = '#ffd23f'; x.arc(55, 40, 17, 0, 7); x.fill();
    const s = W / N;
    for (let i = 0; i < N; i++) {
      const u = i / N, [dy, k] = wave(u, t), px = X - 6 + i * s * .97, h = H * (1 - .02 * Math.sin(u * 5 - t * 2) * u), th = h / 3;
      for (let j = 0; j < 3; j++) { x.fillStyle = COL[j]; x.fillRect(px, Y + dy + j * th, s + 1, th + 1); }
      const shade = k * .3; x.fillStyle = shade > 0 ? `rgba(10,8,45,${shade.toFixed(3)})` : `rgba(255,255,255,${(-shade * .55).toFixed(3)})`; x.fillRect(px, Y + dy, s, h);
    }
  }
  const step = now => { if (!on) return; if (now - last > 30) { last = now; draw(now / 1000); } requestAnimationFrame(step); };
  draw(1.2);
  new IntersectionObserver(a => { const v = a[a.length - 1].isIntersecting && !calm.matches; if (v && !on) { on = true; requestAnimationFrame(step); } else if (!v) on = false; }).observe(c);
}
