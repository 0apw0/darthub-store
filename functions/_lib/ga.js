// Zakup do Google Analytics 4 z serwera (Measurement Protocol), po potwierdzeniu płatności przez Stripe.
// Działa tylko gdy: ustawiony GA_ID, zmienna GA_API_SECRET w Cloudflare i klient zgodził się na cookies.
import { GA_ID } from '../../src/data/site.js';
import { findProduct, findVariant, priceNow } from '../../src/data/products.js';

export const gaServerMode = (env) => Boolean(GA_ID && env.GA_API_SECRET);

export async function gaPurchase(env, s) {
  const m = s.metadata || {};
  if (!gaServerMode(env) || !m.ga_cid) return;
  const items = String(m.ga_items || '').split(',').filter(Boolean).map((x) => {
    const [id, vid, q] = x.split(':');
    const p = findProduct(id), v = findVariant(p, vid);
    return p && v ? { item_id: p.id, item_name: p.name, item_variant: v.name || undefined, price: priceNow(p, v) / 100, quantity: Number(q) || 1 } : null;
  }).filter(Boolean);
  const params = {
    transaction_id: m.order_number || s.client_reference_id,
    currency: 'PLN',
    value: (s.amount_total || 0) / 100,
    shipping: (s.shipping_cost?.amount_total || 0) / 100,
    items,
    engagement_time_msec: 1,
  };
  if (m.ga_sid) params.session_id = m.ga_sid;
  if (m.kod) params.coupon = m.kod;
  try {
    const url = `https://region1.google-analytics.com/mp/collect?measurement_id=${encodeURIComponent(GA_ID)}&api_secret=${encodeURIComponent(env.GA_API_SECRET)}`;
    const r = await fetch(url, { method: 'POST', body: JSON.stringify({ client_id: m.ga_cid, events: [{ name: 'purchase', params }] }) });
    if (!r.ok) console.error('ga purchase', r.status);
  } catch (e) {
    console.error('ga purchase', e.message);
  }
}
