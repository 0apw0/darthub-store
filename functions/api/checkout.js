import { findProduct } from '../../src/data/products.js';
import { SHIPPING } from '../../src/data/site.js';
import { stripe } from '../_lib/stripe.js';
import { gaServerMode } from '../_lib/ga.js';

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });

function orderNumber() {
  const d = new Date();
  const ymd = d.toISOString().slice(2, 10).replace(/-/g, '');
  const rnd = crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase().slice(0, 4).padStart(4, '0');
  return `DH-${ymd}-${rnd}`;
}

export async function onRequestPost({ request, env }) {
  if (!env.STRIPE_SECRET_KEY) return json({ error: 'Płatności nie są jeszcze skonfigurowane.' }, 500);
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Nieprawidłowe dane.' }, 400); }

  // Ceny zawsze z serwera – nigdy z przeglądarki.
  const items = Array.isArray(body.items) ? body.items.slice(0, 20) : [];
  const lines = [];
  for (const it of items) {
    const p = findProduct(it?.id);
    const v = p?.variants.find((x) => x.id === it?.variant);
    const qty = Math.floor(Number(it?.qty));
    if (!p || !v || !Number.isInteger(v.price) || !(qty >= 1 && qty <= 10)) continue;
    lines.push({ p, v, qty });
  }
  if (!lines.length) return json({ error: 'Koszyk jest pusty.' }, 400);

  const delivery = body.delivery === 'kurier' ? 'kurier' : 'paczkomat';
  const paczkomat = String(body.paczkomat || '').trim().toUpperCase();
  if (delivery === 'paczkomat' && !/^[A-Z]{3}[0-9]{1,4}[A-Z]{0,3}$/.test(paczkomat))
    return json({ error: 'Wpisz poprawny kod paczkomatu.' }, 400);

  const origin = env.SITE_URL || new URL(request.url).origin;
  const nr = orderNumber();
  const ship = SHIPPING[delivery];
  const shipName = delivery === 'paczkomat' ? `${ship.label} ${paczkomat}` : ship.label;
  const ga = body.ga && typeof body.ga === 'object' ? body.ga : {};
  const gaCid = /^[0-9.]{3,40}$/.test(String(ga.cid || '')) ? String(ga.cid) : '';
  const gaSid = /^[0-9]{1,20}$/.test(String(ga.sid || '')) ? String(ga.sid) : '';
  const gaItems = lines.map(({ p, v, qty }) => `${p.id}:${v.id}:${qty}`).join(',').slice(0, 480);
  const summary = lines.map(({ p, v, qty }) => `${qty}x ${p.name}${v.name ? ' – ' + v.name : ''}`).join('; ');

  const params = {
    mode: 'payment',
    locale: 'pl',
    client_reference_id: nr,
    success_url: `${origin}/zamowienie/sukces?nr=${nr}`,
    cancel_url: `${origin}/koszyk`,
    line_items: lines.map(({ p, v, qty }) => ({
      quantity: qty,
      price_data: {
        currency: 'pln',
        unit_amount: v.price,
        product_data: {
          name: v.name ? `${p.name} – ${v.name}` : p.name,
          images: p.images[0] ? [origin + p.images[0]] : undefined,
          metadata: { product_id: p.id, variant_id: v.id },
        },
      },
    })),
    shipping_options: [{
      shipping_rate_data: {
        type: 'fixed_amount',
        display_name: shipName,
        fixed_amount: { amount: ship.price, currency: 'pln' },
        delivery_estimate: {
          minimum: { unit: 'business_day', value: ship.days[0] },
          maximum: { unit: 'business_day', value: ship.days[1] },
        },
      },
    }],
    phone_number_collection: { enabled: true },
    custom_fields: [
      { key: 'firma', label: { type: 'custom', custom: 'Nazwa firmy do faktury (opcjonalnie)' }, type: 'text', optional: true, text: { maximum_length: 120 } },
      { key: 'nip', label: { type: 'custom', custom: 'NIP do faktury (opcjonalnie)' }, type: 'text', optional: true, text: { maximum_length: 20 } },
    ],
    metadata: { order_number: nr, delivery, paczkomat, summary: summary.slice(0, 480), ga_cid: gaCid, ga_sid: gaSid, ga_items: gaItems },
    payment_intent_data: { description: `Zamówienie ${nr}`, metadata: { order_number: nr, delivery, paczkomat } },
    custom_text: {
      submit: { message: delivery === 'paczkomat' ? `Paczka trafi do paczkomatu ${paczkomat}. Telefon jest potrzebny do powiadomienia SMS od InPost.` : 'Paczkę dostarczy kurier InPost na podany adres.' },
    },
  };
  if (delivery === 'kurier') params.shipping_address_collection = { allowed_countries: ['PL'] };
  else params.billing_address_collection = 'required';

  try {
    const session = await stripe(env, 'POST', 'checkout/sessions', params);
    return json({ url: session.url, track: gaServerMode(env) ? 'server' : 'client' });
  } catch (e) {
    console.error('checkout error', e.message);
    return json({ error: 'Nie udało się rozpocząć płatności. Spróbuj ponownie za chwilę.' }, 502);
  }
}
