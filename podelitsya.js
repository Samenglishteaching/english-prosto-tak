// Скопировать ссылку. Сайт ничего не отправляет сам
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  const old = b.dataset.old || (b.dataset.old = b.textContent);
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Скопировано'; } catch { b.textContent = 'Скопируйте адрес из строки браузера'; }
  setTimeout(() => b.textContent = old, 2500);
});
