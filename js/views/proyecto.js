export function viewProyecto({slug}){
  const app = document.getElementById('app');
  const lang = document.documentElement.lang;
  const pr = window.__DATA__.proyectos.find(x=>x.slug===slug);
  if(!pr){ app.innerHTML = '<p>Proyecto no encontrado.</p>'; return; }
  app.innerHTML = `
    <figure class="hero-media">
      <img src="${pr.cover}" alt="${pr.name[lang]||pr.name.es}" />
    </figure>
    <section class="band"><div class="container"><h1>${pr.name[lang]||pr.name.es}</h1></div></section>
    <article class="container">
      <p>${pr.desc[lang]||pr.desc.es}</p>
      ${renderGallery(pr.gallery, pr.name[lang]||pr.name.es)}
    </article>`;
}
function renderGallery(imgs=[], altBase=''){
  if(!imgs.length) return '';
  return `<section class="gallery">${imgs.map((src,i)=>`<figure><img src="${src}" alt="${altBase} ${i+1}" loading="lazy"/></figure>`).join('')}</section>`;
}
