// Zdarzenia Google Analytics 4. Wysyłane tylko po zgodzie na cookies (window.dhGA ustawia Base.astro).
import { findProduct, findVariant } from '../data/products.js';

export const gaOn = () => typeof window !== 'undefined' && window.dhGA === true;

export function track(name, params = {}) {
  if (gaOn()) window.gtag('event', name, params);
}

export function gaItem(id, variant, qty = 1) {
  const p = findProduct(id);
  const v = findVariant(p, variant);
  if (!p || !v) return null;
  return { item_id: p.id, item_name: p.name, item_variant: v.name || undefined, price: v.price / 100, quantity: qty };
}
export const gaItems = (lines) => lines.map((l) => gaItem(l.id, l.variant, l.qty)).filter(Boolean);
export const gaValue = (items) => Math.round(items.reduce((s, i) => s + i.price * i.quantity, 0) * 100) / 100;

// client_id i session_id – serwer przypisze zakup do tej samej osoby i wizyty.
export function gaIds(timeout = 800) {
  if (!gaOn()) return Promise.resolve(null);
  return new Promise((resolve) => {
    const out = {};
    const finish = () => resolve(out.cid ? out : null);
    const t = setTimeout(finish, timeout);
    let n = 0;
    const got = () => { if (++n === 2) { clearTimeout(t); finish(); } };
    window.gtag('get', window.dhGAID, 'client_id', (v) => { out.cid = v; got(); });
    window.gtag('get', window.dhGAID, 'session_id', (v) => { out.sid = v; got(); });
  });
}

// Kliknięcie w kartę/link produktu = „kliknął w ofertę”.
export function initClickTracking() {
  document.addEventListener('click', (e) => {
    const a = e.target instanceof Element ? e.target.closest('a[href^="/produkt/"]') : null;
    if (!a) return;
    const p = findProduct(a.getAttribute('href').split(/[/?#]/)[2]);
    if (p) track('select_item', { item_list_name: location.pathname, items: [{ item_id: p.id, item_name: p.name }] });
  });
}
