export function viewDistribuidor({slug}){
  const app = document.getElementById('app');
  const d = window.__DATA__.distribuidores.find(x=>x.slug===slug);
  if(!d){ app.innerHTML='<p>Distribuidor no encontrado.</p>'; return; }
  app.innerHTML = `
    <section class="container">
      <img src="${d.logo}" alt="${d.name}" style="max-height:80px"/>
      <h1>${d.name}</h1>
      <p>${d.address}</p>
      <p>${d.city}</p>
      <p><a href="tel:${d.phone}">${d.phone}</a> · <a href="mailto:${d.email}">${d.email}</a> · <a href="${d.web}" target="_blank" rel="noopener">${d.web}</a></p>
    </section>`;
}
