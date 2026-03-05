// /js/components/lightbox.js
export function attachLightboxToGallery(selector = '.gallery') {
  const gallery = document.querySelector(selector);
  if (!gallery) return;

  // Col·lecció d'imatges (ordre DOM)
  const figures = Array.from(gallery.querySelectorAll('figure'));
  const imgs = figures.map(f => f.querySelector('img')).filter(Boolean);

  // Crea overlay una sola vegada i el reutilitza
  const overlay = document.createElement('div');
  overlay.className = 'lb-overlay';
  overlay.innerHTML = `
    <div class="lb-stage" role="dialog" aria-modal="true" aria-label="Vista d'imatge ampliada">
      <button class="lb-btn lb-prev" aria-label="Anterior">‹</button>
      <img class="lb-img" alt="" />
      <div class="lb-caption"></div>
      <button class="lb-btn lb-next" aria-label="Següent">›</button>
      <button class="lb-close" aria-label="Tancar">✕</button>
    </div>`;
  document.body.appendChild(overlay);

  const imgEl = overlay.querySelector('.lb-img');
  const capEl = overlay.querySelector('.lb-caption');
  const btnPrev = overlay.querySelector('.lb-prev');
  const btnNext = overlay.querySelector('.lb-next');
  const btnClose = overlay.querySelector('.lb-close');
  const stage = overlay.querySelector('.lb-stage');

  let idx = 0;

  function open(i) {
    idx = i;
    const img = imgs[idx];
    imgEl.src = img.getAttribute('src');
    imgEl.alt = img.getAttribute('alt') || '';
    capEl.textContent = img.getAttribute('alt') || '';
    overlay.classList.add('is-active');
    // focus accessible
    btnClose.focus();
  }

  function close() {
    overlay.classList.remove('is-active');
    imgEl.src = '';
    imgEl.alt = '';
    capEl.textContent = '';
  }

  function next() { open((idx + 1) % imgs.length); }
  function prev() { open((idx - 1 + imgs.length) % imgs.length); }

  // Obrir en click
  imgs.forEach((img, i) => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => open(i));
  });

  // Controls
  btnNext.addEventListener('click', next);
  btnPrev.addEventListener('click', prev);
  btnClose.addEventListener('click', close);

  // Tancar fent click al fons (fora de la imatge/controls)
  overlay.addEventListener('click', (e) => {
    if (!stage.contains(e.target) || e.target === overlay) close();
  });

  // Tecles ràpides
  window.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('is-active')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  // Swipe simple per a mòbil
  let sx = 0, sy = 0;
  overlay.addEventListener('touchstart', (e) => {
    const t = e.changedTouches[0];
    sx = t.clientX; sy = t.clientY;
  }, {passive:true});
  overlay.addEventListener('touchend', (e) => {
    const t = e.changedTouches[0];
    const dx = t.clientX - sx;
    const dy = t.clientY - sy;
    if (Math.abs(dx) > 40 && Math.abs(dy) < 60) {
      if (dx < 0) next(); else prev();
    }
  }, {passive:true});
}