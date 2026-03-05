import { buildMap } from '../map.js';
export async function viewDistribuidores(){
  const app = document.getElementById('app');
  const dealers = window.__DATA__.distribuidores;
  app.innerHTML = `
    <section class="map-wrap"><div id="dealers-map" style="height:420px"></div></section>
    <section class="grid">${dealers.map(card).join('')}</section>`;
  const center = dealers[0]?.location ? [dealers[0].location.lat, dealers[0].location.lng] : [41.39,2.16];
  const { map, L } = await buildMap('dealers-map', center, 7);
  dealers.forEach(d=>{
    if(!d.location) return;
    const m = L.marker([d.location.lat, d.location.lng]).addTo(map);
    m.bindPopup(`<b>${d.name}</b><br/><a href="#/distribuidor/${d.slug}">Ver ficha</a>`);
  });
}
function card(d){
  return `<article class="card">
    <a href="#/distribuidor/${d.slug}">
      <img src="${d.logo}" alt="${d.name}" loading="lazy" />
      <h3>${d.name}</h3>
      <p>${d.city}</p>
    </a>
  </article>`;
}
