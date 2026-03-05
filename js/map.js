let leafletReady = false;
export async function ensureLeaflet(){
  if(leafletReady) return;
  await Promise.all([
    import('https://unpkg.com/leaflet@1.9.4/dist/leaflet-src.esm.js'),
    new Promise(res=>{
      const link = document.createElement('link');
      link.rel='stylesheet';
      link.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      link.onload=res; document.head.appendChild(link);
    })
  ]);
  leafletReady = true;
}
export async function buildMap(containerId, center=[41.39,2.16], zoom=7){
  await ensureLeaflet();
  const L = window.L || await import('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js').then(m=>m.default||window.L);
  const map = L.map(containerId).setView(center, zoom);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map);
  return { map, L };
}
