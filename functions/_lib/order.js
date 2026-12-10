// Wspólna część dla Stripe i PayU: koszyk liczony na serwerze, numer zamówienia, dostawa.
import { findProduct, UNAVAILABLE_MSG } from '../../src/data/products.js';
import { SHIPPING } from '../../src/data/site.js';

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });

export function orderNumber() {
  const d = new Date();
  const ymd = d.toISOString().slice(2, 10).replace(/-/g, '');
  const rnd = crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase().slice(0, 4).padStart(4, '0');
  return `DH-${ymd}-${rnd}`;
}

export const PACZKOMAT_RE = /^[A-Z]{3}[0-9]{1,4}[A-Z]{0,3}$/;

// Ceny zawsze z serwera – nigdy z przeglądarki. Zwraca { error } albo gotowe dane zamówienia.
export function parseCheckout(body) {
  const items = Array.isArray(body?.items) ? body.items.slice(0, 20) : [];
  const lines = [];
  for (const it of items) {
    const p = findProduct(it?.id);
    const v = p?.variants.find((x) => x.id === it?.variant);
    const qty = Math.floor(Number(it?.qty));
    if (!p || !v || !Number.isInteger(v.price) || !(qty >= 1 && qty <= 10)) continue;
    if (v.unavailable) return { error: UNAVAILABLE_MSG };
    lines.push({ p, v, qty, name: v.name ? `${p.name} – ${v.name}` : p.name });
  }
  if (!lines.length) return { error: 'Koszyk jest pusty.' };

  const delivery = body.delivery === 'kurier' ? 'kurier' : 'paczkomat';
  const paczkomat = String(body.paczkomat || '').trim().toUpperCase();
  if (delivery === 'paczkomat' && !PACZKOMAT_RE.test(paczkomat)) return { error: 'Wpisz poprawny kod paczkomatu.' };

  const ship = SHIPPING[delivery];
  const shipName = delivery === 'paczkomat' ? `${ship.label} ${paczkomat}` : ship.label;
  const subtotal = lines.reduce((s, l) => s + l.v.price * l.qty, 0);

  const ga = body.ga && typeof body.ga === 'object' ? body.ga : {};
  const gaCid = /^[0-9.]{3,40}$/.test(String(ga.cid || '')) ? String(ga.cid) : '';
  const gaSid = /^[0-9]{1,20}$/.test(String(ga.sid || '')) ? String(ga.sid) : '';
  const gaItems = lines.map(({ p, v, qty }) => `${p.id}:${v.id}:${qty}`).join(',').slice(0, 480);
  const summary = lines.map(({ p, v, qty }) => `${qty}x ${p.name}${v.name ? ' – ' + v.name : ''}`).join('; ');

  return { lines, delivery, paczkomat, ship, shipName, subtotal, total: subtotal + ship.price, gaCid, gaSid, gaItems, summary };
}
