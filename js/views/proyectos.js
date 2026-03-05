import { paginate, updateProyectosQuery } from '../filters.js';
export function viewProyectos(){
  const app = document.getElementById('app');
  const proyectos = window.__DATA__.proyectos;
  const params = new URLSearchParams(location.hash.split('?')[1]||'');
  const page = parseInt(params.get('page')||'1',10);
  const { slice, total } = paginate(proyectos, page, 12);
  const lang = document.documentElement.lang;
  app.innerHTML = `
    <div class="grid">${slice.map(pr=>card(pr,lang)).join('')}</div>
    <nav class="pager" aria-label="Paginación">
      ${Array.from({length:total}, (_,i)=>i+1).map(n=>`<a href="#" data-page="${n}">${n}</a>`).join('')}
    </nav>`;
  app.querySelectorAll('.pager [data-page]').forEach(a=>{
    a.onclick=(e)=>{e.preventDefault(); params.set('page', a.dataset.page); updateProyectosQuery(params); viewProyectos();};
  });
}
function card(pr, lang){
  const name = pr.name[lang]||pr.name.es;
  return `<article class="card">
    <a href="#/proyecto/${pr.slug}">
      <img src="${pr.cover}" alt="${name}" loading="lazy" />
      <h3>${name}</h3>
    </a>
  </article>`;
}
