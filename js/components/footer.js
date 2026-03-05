import { i18n } from '../i18n.js';
export function renderFooter(){
  const site = window.__SITE__;
  const el = document.getElementById('site-footer');
  el.innerHTML = `
    <section class="newsletter">
      <div class="container">
        <h3>${i18n.t('footer.newsletter')}</h3>
        <form id="frm-newsletter" aria-label="Newsletter">
          <input type="email" name="email" placeholder="${i18n.t('footer.placeholderEmail')}" required />
          <button type="submit">${i18n.t('footer.subscribe')}</button>
        </form>
      </div>
    </section>

    <section class="footer-links container">
      <address>${site.company.address}</address>
      <ul>
        ${site.legalLinks.map(l=>`<li><a href="${l.href}">${i18n.t(l.label_i18n)}</a></li>`).join('')}
      </ul>
    </section>

    <section class="copyright">
      <p>${i18n.t('footer.copyright',{year:new Date().getFullYear()})}
        · <a href="mailto:${site.company.email}">${site.company.email}</a>
        · <a href="${site.company.website}" target="_blank" rel="noopener">${site.company.website}</a></p>
    </section>`;
  el.querySelector('#frm-newsletter').addEventListener('submit', e=>{
    e.preventDefault();
    const email = new FormData(e.target).get('email');
    alert(`Gracias, ${email}`);
    e.target.reset();
  });
}
