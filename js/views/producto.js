import { i18n } from '../i18n.js';
export function viewProducto({slug}){
  const app = document.getElementById('app');
  const lang = document.documentElement.lang;
  const p = window.__DATA__.productos.find(x=>x.slug===slug);
  if(!p){ app.innerHTML = '<p>Producto no encontrado.</p>'; return; }
  app.innerHTML = `
    <figure class="hero-media">
      <img src="${p.cover}" alt="${p.name[lang]||p.name.es}" />
    </figure>
    <section class="product-band">
      <div class="container">
        <h1>${p.name[lang]||p.name.es}</h1>
        <p class="ref">${p.ref}</p>
      </div>
    </section>
    <article class="container">
      <p>${p.desc[lang]||p.desc.es}</p>
      ${p.versions?.length?`
      <h2>${i18n.t('product.versions')}</h2>
      <ul class="versions">${p.versions.map(v=>`<li>${v.name[lang]||v.name.es} (${v.code})</li>`).join('')}</ul>`:''}
      ${renderGallery(p.gallery, p.name[lang]||p.name.es)}
      <section>
        <h3>${i18n.t('product.benefits')}</h3>
        <ul>${(p.advantages_i18n||[]).map(k=>`<li>${i18n.t(k)}</li>`).join('')}</ul>
      </section>
      <section>
        <h3>${i18n.t('product.features')}</h3>
        <ul>${(p.features_i18n||[]).map(k=>`<li>${i18n.t(k)}</li>`).join('')}</ul>
      </section>
      ${p.datasheet?`<p><a class="primary" href="${p.datasheet}" target="_blank" rel="noopener">${i18n.t('product.downloadDatasheet')}</a></p>`:''}
    </article>`;
    attachLightboxToGallery('.gallery');
}
function renderGallery(imgs=[], altBase=''){
  if(!imgs.length) return '';
  return `<section class="gallery">${imgs.map((src,i)=>`<figure><img src="${src}" alt="${altBase} ${i+1}" loading="lazy"/></figure>`).join('')}</section>`;
}

import { attachLightboxToGallery } from '../components/lightbox.js';
