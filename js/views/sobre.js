import { i18n } from '../i18n.js';
export function viewSobre(){
  const app = document.getElementById('app');
  app.innerHTML = `<section class="container">
    <h1>${i18n.t('about.title',{})}</h1>
    <p>${i18n.t('about.body',{})}</p>
  </section>`;
}
