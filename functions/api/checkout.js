import { stripe } from '../_lib/stripe.js';
import { gaServerMode } from '../_lib/ga.js';
import { applyKod, json, orderNumber, parseCheckout } from '../_lib/order.js';
import { PROMO } from '../../src/data/products.js';
import { payuAllowed, createPayuOrder, parseBuyer } from '../_lib/payu.js';

// Jeden endpoint, dwie bramki: body.method === 'payu' → PayU (BLIK, przelewy, karty, Apple/Google Pay),
// w przeciwnym razie Stripe Checkout (BLIK, karta, Apple Pay, Google Pay; metody włącza się w panelu Stripe).
export async function onRequestPost({ request, env }) {
  let body;
  try { body = await request.json(); } catch { return json({ error: 'Nieprawidłowe dane.' }, 400); }

  const c = parseCheckout(body);
  if (c.error) return json({ error: c.error }, 400);
  const k = await applyKod(env, c, body.kod);
  if (k) return json(k, k.kod === false ? 400 : 502);

  const origin = env.SITE_URL || new URL(request.url).origin;
  const nr = orderNumber();
  const track = gaServerMode(env) ? 'server' : 'client';

  if (body.method === 'payu') {
    if (!payuAllowed(env, body.payuTest === true)) return json({ error: 'Płatności PayU nie są jeszcze dostępne. Wybierz inną metodę.' }, 400);
    const b = parseBuyer(body.buyer, c.delivery);
    if (b.error) return json({ error: b.error }, 400);
    try {
      const url = await createPayuOrder(env, {
        nr, c, buyer: b.buyer, origin,
        customerIp: request.headers.get('cf-connecting-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1',
      });
      return json({ url, track });
    } catch (e) {
      console.error('payu checkout error', e.message);
      return json({ error: 'Nie udało się rozpocząć płatności PayU. Spróbuj ponownie za chwilę.' }, 502);
    }
  }

  if (!env.STRIPE_SECRET_KEY) return json({ error: 'Płatności nie są jeszcze skonfigurowane.' }, 500);
  const { lines, delivery, paczkomat, ship, shipName, gaCid, gaSid, gaItems, summary, kod, discount, zrodlo } = c;

  const params = {
    mode: 'payment',
    locale: 'pl',
    client_reference_id: nr,
    success_url: `${origin}/zamowienie/sukces?nr=${nr}`,
    cancel_url: `${origin}/koszyk`,
    line_items: lines.map(({ p, v, qty, unit, name }) => ({
      quantity: qty,
      price_data: {
        currency: 'pln',
        unit_amount: unit,
        product_data: {
          name,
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
    metadata: { order_number: nr, delivery, paczkomat, summary: summary.slice(0, 480), ga_cid: gaCid, ga_sid: gaSid, ga_items: gaItems,
      kod, rabat: discount ? String(discount) : '', zrodlo, promocja: c.promo ? PROMO.name : '' },
    payment_intent_data: { description: `Zamówienie ${nr}`, metadata: { order_number: nr, delivery, paczkomat } },
    custom_text: {
      submit: { message: delivery === 'paczkomat' ? `Paczka trafi do paczkomatu ${paczkomat}. Telefon jest potrzebny do powiadomienia SMS od InPost.` : 'Paczkę dostarczy kurier InPost na podany adres.' },
    },
  };
  if (delivery === 'kurier') params.shipping_address_collection = { allowed_countries: ['PL'] };
  else params.billing_address_collection = 'required';

  try {
    const session = await stripe(env, 'POST', 'checkout/sessions', params);
    return json({ url: session.url, track });
  } catch (e) {
    console.error('checkout error', e.message);
    return json({ error: 'Nie udało się rozpocząć płatności. Spróbuj ponownie za chwilę.' }, 502);
  }
}
