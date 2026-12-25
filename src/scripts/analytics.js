// Zdarzenia Google Analytics 4. Wysyłane tylko po zgodzie na cookies (window.dhGA ustawia Base.astro).
// Każde zdarzenie idzie też do własnych statystyk Darthub (ruch.js, bez cookies, także bez zgody).
import { findProduct, findVariant, priceNow } from '../data/products.js';
import { ADS_ID, ADS_LABELS } from '../data/site.js';
import { ruch } from './ruch.js';

export const gaOn = () => typeof window !== 'undefined' && window.dhGA === true;
const adsOn = () => typeof window !== 'undefined' && window.dhAds === true;

// nazwy zdarzeń GA4 → własne statystyki (formularz kontaktowy liczymy osobno od zapytań B2B)
function ownEvent(name, params) {
  const n = name === 'generate_lead' && params.lead_source === 'kontakt' ? 'contact' : name;
  const item = Array.isArray(params.items) && params.items[0];
  const extra = {};
  if (item && item.item_id) extra.pr = item.item_id;
  if (typeof params.value === 'number') extra.v = Math.round(params.value * 100);
  if (params.transaction_id) extra.nr = params.transaction_id;
  ruch(n, extra);
}

export function track(name, params = {}, { own = true } = {}) {
  if (gaOn()) window.gtag('event', name, params);
  if (own) ownEvent(name, params);
}

// Konwersja Google Ads (zakup / zapytanie). Tylko gdy w site.js jest ADS_ID z etykietą i klient dał zgodę.
export function adsConversion(kind, params = {}) {
  const label = ADS_LABELS[kind];
  if (!adsOn() || !ADS_ID || !label) return;
  window.gtag('event', 'conversion', { send_to: `${ADS_ID}/${label}`, ...params });
}

export function gaItem(id, variant, qty = 1) {
  const p = findProduct(id);
  const v = findVariant(p, variant);
  if (!p || !v) return null;
  return { item_id: p.id, item_name: p.name, item_variant: v.name || undefined, price: priceNow(p, v) / 100, quantity: qty };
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
    if (p) track('select_item', { item_list_name: location.pathname, items: [{ item_id: p.id, item_name: p.name }] }, { own: false });
  });
}
