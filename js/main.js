import { initRouter } from './router.js';
import { loadLocale, setLang, getLang } from './i18n.js';
import { loadSiteData } from './store.js';
import { renderHeader } from './components/header.js';
import { renderFooter } from './components/footer.js';

(async function start(){
  await loadSiteData();
  await loadLocale(getLang());
  renderHeader();
  renderFooter();
  initRouter();

  const site = window.__SITE__;
  const tel = document.getElementById('topbar-tel');
  const mail = document.getElementById('topbar-email');
  tel.textContent = site.company.phone;
  mail.textContent = site.company.email;
  mail.href = `mailto:${site.company.email}`;

  document.querySelectorAll('.lang-switch [data-lang]').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      await setLang(btn.dataset.lang);
      renderHeader();
      renderFooter();
      window.dispatchEvent(new HashChangeEvent('hashchange'));
      document.getElementById('app').focus();
    })
  });
})();
