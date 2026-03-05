import { viewHome } from './views/home.js';
import { viewProductos } from './views/productos.js';
import { viewProducto } from './views/producto.js';
import { viewProyectos } from './views/proyectos.js';
import { viewProyecto } from './views/proyecto.js';
import { viewDistribuidores } from './views/distribuidores.js';
import { viewDistribuidor } from './views/distribuidor.js';
import { viewContacto } from './views/contacto.js';
import { viewSobre } from './views/sobre.js';

export function initRouter(){
  const routes = [
    { re: /^#\/?$/, fn: viewHome },
    { re: /^#\/productos(?:\?(.*))?$/, fn: viewProductos },
    { re: /^#\/producto\/([^\/]+)$/, fn: (slug)=>viewProducto({slug}) },
    { re: /^#\/proyectos(?:\?(.*))?$/, fn: viewProyectos },
    { re: /^#\/proyecto\/([^\/]+)$/, fn: (slug)=>viewProyecto({slug}) },
    { re: /^#\/distribuidores$/, fn: viewDistribuidores },
    { re: /^#\/distribuidor\/([^\/]+)$/, fn: (slug)=>viewDistribuidor({slug}) },
    { re: /^#\/contacto$/, fn: viewContacto },
    { re: /^#\/sobre$/, fn: viewSobre }
  ];


  const hero = document.getElementById('hero');
  function showHero(isHome){
    if(!hero) return;
    if(isHome){ hero.style.display='block'; hero.style.opacity='1'; }
    else { hero.style.opacity='0'; setTimeout(()=>{hero.style.display='none'; hero.innerHTML=''; hero.style.backgroundImage=''; hero.className='';},500); }
  }

  const outlet = document.getElementById('app');
  function resolve(){
    const hash = location.hash || '#/' ;
    for(const r of routes){
      const m = hash.match(r.re);
      if(m){
        outlet.innerHTML = '';
        showHero(r.fn === viewHome); return r.fn(m[1]||'');
      }
    }
    location.hash = '#/';
  }
  window.addEventListener('hashchange', resolve);
  resolve();
}
