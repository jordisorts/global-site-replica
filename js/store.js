export async function loadSiteData(){
  const [site, productos, proyectos, distribuidores] = await Promise.all([
    fetch('./data/site.json').then(r=>r.json()),
    fetch('./data/productos.json').then(r=>r.json()),
    fetch('./data/proyectos.json').then(r=>r.json()),
    fetch('./data/distribuidores.json').then(r=>r.json())
  ]);
  window.__SITE__ = site;
  window.__DATA__ = { productos, proyectos, distribuidores };
}
