export function paginate(items, page=1, perPage=12){
  const total = Math.max(1, Math.ceil(items.length/perPage));
  const p = Math.min(Math.max(page,1), total);
  const start = (p-1)*perPage;
  return { page:p, total, slice: items.slice(start, start+perPage) };
}
export function updateProductosQuery(params){
  const url = new URL(location.href);
  url.hash = `#/productos?${params.toString()}`;
  history.replaceState(null, '', url);
}
export function updateProyectosQuery(params){
  const url = new URL(location.href);
  url.hash = `#/proyectos?${params.toString()}`;
  history.replaceState(null, '', url);
}
