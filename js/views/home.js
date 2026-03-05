import { i18n } from '../i18n.js';
export function viewHome(){
  const site = window.__SITE__;
  const { productos, proyectos } = window.__DATA__;
  const hero = document.getElementById('hero');
  hero.style.backgroundImage = `url(${site.home.hero.bgImage})`;
  hero.className = 'hero';
  hero.style.display='block'; hero.style.opacity='1';
  hero.innerHTML = `
    <div class="hero-inner">
      <h1>${i18n.t(site.home.hero.headline_i18n)}</h1>
      <p>${i18n.t(site.home.hero.subheadline_i18n)}</p>
      
    </div>`;

  const app = document.getElementById('app');
  const destacados = productos.filter(p=>site.home.featuredProducts.includes(p.id)).slice(0,4);
  const ultimos = proyectos.filter(p=>site.home.latestProjects.includes(p.id)).slice(0,4);
  const lang = document.documentElement.lang;

  app.innerHTML = `
    <section>
      <h2>${i18n.t('menu.products')}</h2>
      <div class="home-products-grid">
        ${destacados.map(p=>cardProducto(p, lang)).join('')}
      </div>
    </section>
    <section>
      <h2>${i18n.t('menu.projects')}</h2>
      <div class="home-projects-grid">
        ${ultimos.map(pr=>cardProyecto(pr, lang)).join('')}
      </div>
    </section>`;
}
function cardProducto(p, lang){
  const name = p.name[lang] || p.name.es;
  const tag = p.tag?.[lang] || p.tag?.es || '';
  return `<article class="card">
    <a href="#/producto/${p.slug}">
      <div class="thumb">
        <img src="${p.cover}" alt="${name}" loading="lazy" />
      </div>
      <h3>${name}</h3>
      <span class="tag">${tag}</span>
    </a>
  </article>`;
}
function cardProyecto(pr, lang){
  const name = pr.name[lang] || pr.name.es;
  return `<article class="card">
    <a href="#/proyecto/${pr.slug}">
      <div class="thumb">
        <img src="${pr.cover}" alt="${name}" loading="lazy" />
      </div>
      <h3>${name}</h3>
    </a>
  </article>`;
}
