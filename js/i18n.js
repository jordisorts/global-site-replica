export const i18n = { dict:{}, t(key, vars={}){
  let s = key.split('.').reduce((o,k)=>o?.[k], i18n.dict) || key;
  for(const [k,v] of Object.entries(vars)) s = s.replaceAll(`{{${k}}}`, v);
  return s;
}};
export function getLang(){ return localStorage.getItem('lang') || (navigator.language||'es').slice(0,2); }
export async function loadLocale(lang){
  const res = await fetch(`./i18n/${lang}.json`);
  i18n.dict = await res.json();
  document.documentElement.lang = lang;
}
export async function setLang(lang){ localStorage.setItem('lang',lang); await loadLocale(lang); }
