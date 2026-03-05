// /js/components/header.js
import { i18n } from '../i18n.js';

export function renderHeader(){
  const el = document.getElementById('site-header');
  el.innerHTML = `
    <div class="container header">

      <a class="logo" href="#/">
        <img src="./assets/img/logo.png" alt="SEMAB PROJECTS" width="300" height="100%"/>
      </a>

      <!-- Botó hamburger (visible només en mòbil via CSS) -->
      <button class="nav-toggle" aria-label="Obrir/ tancar menú" aria-expanded="false" aria-controls="site-nav">
        <span class="bar"></span><span class="bar"></span><span class="bar"></span>
      </button>

      <!-- Menú principal -->
      <nav id="site-nav" class="site-nav" aria-label="Principal">
        <a href="#/">${i18n.t('menu.home')}</a>
        <a href="#/productos">${i18n.t('menu.products')}</a>
        <a href="#/proyectos">${i18n.t('menu.projects')}</a>
        <a href="#/distribuidores">${i18n.t('menu.dealers')}</a>
        <a href="#/contacto">${i18n.t('menu.contact')}</a>
      </nav>

    </div>`;

  setupResponsiveNav();
}

/* Control del menú responsive (accessibilitat inclosa) */
function setupResponsiveNav(){
  const btn = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if(!btn || !nav) return;

  const open = () => {
    btn.setAttribute('aria-expanded','true');
    nav.classList.add('is-open');
    // focus al primer link per accessibilitat
    const firstLink = nav.querySelector('a');
    firstLink && firstLink.focus();
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('click', onDocClick, { capture:true });
  };

  const close = () => {
    btn.setAttribute('aria-expanded','false');
    nav.classList.remove('is-open');
    document.removeEventListener('keydown', onKeydown);
    document.removeEventListener('click', onDocClick, { capture:true });
  };

  const toggle = () => (btn.getAttribute('aria-expanded') === 'true' ? close() : open());

  const onKeydown = (e) => {
    if (e.key === 'Escape') close();
  };

  // Tanca si fas clic fora del nav quan està obert
  const onDocClick = (e) => {
    if (!nav.classList.contains('is-open')) return;
    const within = nav.contains(e.target) || btn.contains(e.target);
    if(!within) close();
  };

  // Tanca al fer clic en qualsevol link (navegació SPA)
  nav.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (a) close();
  });

  // Toggle del botó
  btn.addEventListener('click', toggle);
}