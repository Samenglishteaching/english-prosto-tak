// Голос: записанные файлы лежат в папке golos этого же сайта. Если файла нет, читает голос устройства
const Golos = (() => {
  const player = new Audio(), S = window.speechSynthesis;
  const slug = t => t.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  let turn = 0, done = null;
  function stop() { turn++; player.pause(); if (S) S.cancel(); if (done) { const f = done; done = null; f(); } }
  // list: фразы подряд; step(i) вызывается перед каждой, end() после последней или при остановке
  function read(list, { slow = false, step = () => {}, end = () => {} } = {}) {
    stop(); const me = turn; let i = 0; done = end;
    const next = () => {
      if (me !== turn) return;
      if (i >= list.length) { done = null; end(); return; }
      const t = list[i]; step(i++); let failed = false;
      const device = () => {
        if (failed || me !== turn) return; failed = true;
        if (!S) return next();
        const u = new SpeechSynthesisUtterance(t.replace(/’/g, "'")), v = S.getVoices();
        u.lang = 'en-GB'; u.rate = slow ? .6 : .8; u.voice = v.find(x => /en.GB/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)) || null;
        u.onend = u.onerror = () => setTimeout(next, 250); S.speak(u);
      };
      player.onended = () => setTimeout(next, 300); player.onerror = device;
      player.src = '../golos/' + slug(t) + '.mp3'; player.preservesPitch = true;
      player.defaultPlaybackRate = player.playbackRate = slow ? .8 : 1;
      player.play().catch(e => { if (e.name !== 'AbortError') device(); });
    };
    next();
  }
  return { read, stop };
})();
