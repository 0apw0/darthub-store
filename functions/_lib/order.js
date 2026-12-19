// Wspólna część dla Stripe i PayU: koszyk liczony na serwerze, numer zamówienia, dostawa.
import { findProduct, UNAVAILABLE_MSG, PROMO, priceNow } from '../../src/data/products.js';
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
  // cena teraz: promocyjna w czasie promocji (PROMO w products.js), inaczej zwykła
  const now = Date.now();
  let promo = false;
  for (const l of lines) {
    l.unit = priceNow(l.p, l.v, now);
    if (l.unit < l.v.price) { promo = true; l.name = `${l.name} (${PROMO.name.toLowerCase()})`; }
  }
  const subtotal = lines.reduce((s, l) => s + l.unit * l.qty, 0);

  const ga = body.ga && typeof body.ga === 'object' ? body.ga : {};
  const gaCid = /^[0-9.]{3,40}$/.test(String(ga.cid || '')) ? String(ga.cid) : '';
  const gaSid = /^[0-9]{1,20}$/.test(String(ga.sid || '')) ? String(ga.sid) : '';
  const gaItems = lines.map(({ p, v, qty }) => `${p.id}:${v.id}:${qty}`).join(',').slice(0, 480);
  const summary = lines.map(({ p, v, qty }) => `${qty}x ${p.name}${v.name ? ' – ' + v.name : ''}`).join('; ');

  // źródło wizyty (np. „google / cpc”, „dartoza / partner”) z własnych statystyk: zapisane w zamówieniu dla panelu
  const zrodlo = String(body.zrodlo || '').replace(/[^\p{L}\p{N} ./()_-]/gu, '').trim().slice(0, 80);

  return { promo, lines, delivery, paczkomat, ship, shipName, subtotal, total: subtotal + ship.price, gaCid, gaSid, gaItems, summary, zrodlo, kod: '', discount: 0 };
}

// Kody twórców (np. DARTOZA): rabat ustawia właściciel w panelu darthubpl.com/panel#strona; tu pytamy Workera panelu
// (https://dane.darthubpl.com/v1/kod/<KOD>, repo darthub-console, src/web.js). Kod nieaktywny albo błąd sprawdzenia =
// zamówienie się nie zaczyna (klient nie zapłaci innej ceny, niż widział). Zwraca { error, kod: false } albo nic.
export const KOD_RX = /^[A-Z0-9][A-Z0-9_-]{1,23}$/;
export async function applyKod(env, c, raw, fetchFn = fetch) {
  const kod = String(raw || '').trim().toUpperCase();
  if (!kod) return null;
  if (!KOD_RX.test(kod)) return { error: 'Ten kod rabatowy nie działa. Usuń go i spróbuj ponownie.', kod: false };
  let d;
  try {
    const r = await fetchFn(`${(env.KOD_API || 'https://dane.darthubpl.com').replace(/\/$/, '')}/v1/kod/${encodeURIComponent(kod)}`, { headers: { accept: 'application/json' } });
    if (r.status === 404) return { error: 'Ten kod rabatowy jest nieaktywny. Usuń go i spróbuj ponownie.', kod: false };
    if (!r.ok) throw new Error(String(r.status));
    d = await r.json();
  } catch (e) {
    console.error('kod check', e.message);
    return { error: 'Nie udało się sprawdzić kodu rabatowego. Spróbuj za chwilę albo usuń kod.' };
  }
  const pct = Math.max(0, Math.min(30, Number(d?.discount_pct) || 0));
  c.kod = d.code || kod;
  // Kod a promocja: bez PROMO.kodStacks klient dostaje lepszą z dwóch cen (kod liczony od zwykłej ceny).
  for (const l of c.lines) {
    if (!pct) continue;
    const base = PROMO.kodStacks ? l.unit : l.v.price;
    const withKod = Math.round(base * (100 - pct) / 100);
    if (withKod >= l.unit) continue;
    l.unit = withKod;
    l.name = `${l.name.replace(/ \([^()]*\)$/, PROMO.kodStacks ? '$&' : '')} (kod ${c.kod}, −${String(pct).replace('.', ',')}%)`;
  }
  const sub = c.lines.reduce((s, l) => s + l.unit * l.qty, 0);
  c.discount = c.subtotal - sub;
  c.subtotal = sub;
  c.total = sub + c.ship.price;
  c.summary = `${c.summary} [kod ${c.kod}${pct ? ` −${pct}%` : ''}]`;
  return null;
}
