import { i18n } from '../i18n.js';
import { paginate, updateProductosQuery } from '../filters.js';

/**
 * Mapa intern neutre d’idioma → valors de categoria del teu JSON
 * (a data/productos.json tens "category": "Bicicletas|Patinetes|Otros")
 */
const CATEGORY_MAP = {
  bikes: 'Bicicletas',
  scooters: 'Patinetes',
  other: 'Otros'
};

/**
 * Obté la configuració de filtres multidioma (labels) i claus neutres
 */
function getFilterConfig() {
  return [
    { key: 'all',     label: i18n.t('filters.all') },
    { key: 'bikes',   label: i18n.t('filters.bikes') },
    { key: 'scooters',label: i18n.t('filters.scooters') },
    { key: 'other',   label: i18n.t('filters.other') }
  ];
}

/**
 * Normalitza el param "cat" de l’URL a una clau interna (all|bikes|scooters|other)
 * Accepta: clau interna, el nom de categoria del JSON ("Bicicletas"...),
 * o fins i tot l’etiqueta traduïda (Bicicletes/Bikes/Scooters/Altres...).
 */
function normalizeCatParam(rawCat) {
  if (!rawCat) return 'all';

  const cat = decodeURIComponent(String(rawCat)).trim();

  // 1) Si ja és clau interna, la retornem
  if (['all','bikes','scooters','other'].includes(cat)) return cat;

  // 2) Si coincideix amb el valor JSON (castellà en dades)
  for (const [key, jsonVal] of Object.entries(CATEGORY_MAP)) {
    if (cat.toLowerCase() === jsonVal.toLowerCase()) return key;
  }

  // 3) Si coincideix amb el label i18n de l’idioma actual
  const cfg = getFilterConfig();
  const found = cfg.find(c => c.label.toLowerCase() === cat.toLowerCase());
  if (found) return found.key;

  return 'all';
}

/**
 * Aplica el filtre al conjunt de productes en base a la clau interna
 */
function filterByCategory(products, catKey) {
  if (catKey === 'all') return products;
  const jsonVal = CATEGORY_MAP[catKey]; // "Bicicletas" | "Patinetes" | "Otros"
  return products.filter(p => p.category === jsonVal);
}

export function viewProductos(){
  const app = document.getElementById('app');
  const productos = window.__DATA__.productos;

  // Llegim paràmetres i normalitzem el filtre a clau interna
  const params = new URLSearchParams(location.hash.split('?')[1]||'');
  const rawCat = params.get('cat');              // pot venir en qualsevol idioma o clau
  const catKey = normalizeCatParam(rawCat);      // => all|bikes|scooters|other

  const page = parseInt(params.get('page')||'1',10);
  const filtersCfg = getFilterConfig();
  const filtered = filterByCategory(productos, catKey);

  const { slice, total } = paginate(filtered, page, 12);
  const lang = document.documentElement.lang;

  app.innerHTML = `
    <div class="filters" role="group" aria-label="Filtros">
      ${filtersCfg.map(c => `
        <button data-cat-key="${c.key}" class="${c.key===catKey?'active':''}">
          ${c.label}
        </button>`).join('')}
    </div>

    <div class="grid products-grid">
      ${slice.map(p => card(p,lang)).join('')}
    </div>

    <nav class="pager" aria-label="Paginación">
      ${Array.from({length:total}, (_,i)=>i+1).map(n=>`<a href="#" data-page="${n}">${n}</a>`).join('')}
    </nav>`;

  // Gestió de filtres (guardem la clau interna neutra a l’URL)
  app.querySelectorAll('.filters [data-cat-key]').forEach(b=>{
    b.onclick = ()=>{
      params.set('cat', b.dataset.catKey);  // 'all' | 'bikes' | 'scooters' | 'other'
      params.set('page','1');
      updateProductosQuery(params);
      viewProductos();
    };
  });

  // Paginació
  app.querySelectorAll('.pager [data-page]').forEach(a=>{
    a.onclick = (e)=>{
      e.preventDefault();
      params.set('page', a.dataset.page);
      updateProductosQuery(params);
      viewProductos();
    };
  });
}

function card(p, lang){
  return `<article class="card">
    <a href="#/producto/${p.slug}">
      <div class="thumb">
        <img src="${p.cover}" alt="${p.name[lang]||p.name.es}" loading="lazy" />
      </div>
      <h3>${p.name[lang]||p.name.es}</h3>
      <span class="tag">${p.tag?.[lang]||p.tag?.es||''}</span>
    </a>
  </article>`;
}
``