import { buildMap } from '../map.js';
export async function viewContacto(){
  const app = document.getElementById('app');
  const { company } = window.__SITE__;
  app.innerHTML = `
    <section class="map-wrap"><div id="company-map" style="height:420px"></div></section>
    <section class="container">
      <h1>Contacto</h1>
      <form id="contact-form">
        <label>Nombre<input name="name" required></label>
        <label>Email<input name="email" type="email" required></label>
        <label>Mensaje<textarea name="message" required></textarea></label>
        <button type="submit" class="primary">Enviar</button>
        <p id="status" role="status" aria-live="polite"></p>
      </form>
    </section>`;
  const { map, L } = await buildMap('company-map', [41.99, 2.31], 10);
  L.marker([41.99, 2.31]).addTo(map).bindPopup(company.address);
  const form = document.getElementById('contact-form');
  const status = document.getElementById('status');
  form.addEventListener('submit', async e=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    try{ await sendContact(data); status.textContent='Mensaje enviado. ¡Gracias!'; form.reset(); }
    catch{ status.textContent='No se pudo enviar. Inténtalo más tarde.'; }
  });
}
async function sendContact(data){
  // Sustituir por integración real (EmailJS, Formspree, función serverless)
  return new Promise(r=>setTimeout(r, 500));
}
