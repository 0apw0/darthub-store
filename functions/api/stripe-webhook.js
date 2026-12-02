import { stripe, verifyStripeSignature } from '../_lib/stripe.js';
import { orderFromSession, ownerEmail, customerEmail, sendEmail } from '../_lib/email.js';
import { SITE } from '../../src/data/site.js';
import { gaPurchase } from '../_lib/ga.js';

// Zdarzenia, które trzeba zaznaczyć w endpoincie webhooka w Stripe:
//   checkout.session.completed             – płatność natychmiastowa (karta, BLIK, Apple/Google Pay)
//   checkout.session.async_payment_succeeded – płatność opóźniona zaksięgowana (np. Przelewy24, przelew)
//   checkout.session.async_payment_failed    – płatność opóźniona nieudana (bez maila zamówienia)
//
// Maile wysyłamy tylko raz na zamówienie. BLIK wysyła completed i async_payment_succeeded
// w tej samej sekundzie, więc: klucz idempotencji w Resend (blokuje równoległy duplikat)
// + znacznik w metadanych PaymentIntent (pomija ponowienia webhooka przez Stripe).

const ok = (msg = 'ok') => new Response(msg, { status: 200 });

export async function onRequestPost({ request, env, waitUntil }) {
  const payload = await request.text();
  const valid = await verifyStripeSignature(payload, request.headers.get('stripe-signature'), env.STRIPE_WEBHOOK_SECRET);
  if (!valid) return new Response('bad signature', { status: 400 });

  const event = JSON.parse(payload);
  const s = event.data?.object;

  if (event.type === 'checkout.session.async_payment_failed') {
    console.log('async payment failed', s?.id, s?.metadata?.order_number);
    return ok('async failed – no order email');
  }

  const paidNow =
    (event.type === 'checkout.session.completed' && s?.payment_status === 'paid') ||
    (event.type === 'checkout.session.async_payment_succeeded' && s?.payment_status === 'paid');
  if (!paidNow) return ok('ignored');

  const full = await stripe(env, 'GET', `checkout/sessions/${s.id}?expand[]=line_items&expand[]=payment_intent`);
  const pi = full.payment_intent && typeof full.payment_intent === 'object' ? full.payment_intent : null;
  const sent = pi?.metadata || {};
  const markSent = (key) =>
    pi ? stripe(env, 'POST', `payment_intents/${pi.id}`, { metadata: { [key]: new Date().toISOString() } }) : null;

  const order = orderFromSession(full);
  const ownerTo = env.ORDER_EMAIL || SITE.email;

  if (!sent.owner_emailed_at) {
    const sentOk = await sendEmail(env, { to: ownerTo, replyTo: order.email || undefined, idempotencyKey: `order-${s.id}-owner`, ...ownerEmail(order) });
    // Bez maila do sprzedawcy zwracamy 500 – Stripe ponowi zdarzenie później.
    if (!sentOk) return new Response('owner email failed', { status: 500 });
    await markSent('owner_emailed_at');
    waitUntil(gaPurchase(env, full));
  }
  if (order.email && !sent.customer_emailed_at) {
    if (await sendEmail(env, { to: order.email, replyTo: ownerTo, idempotencyKey: `order-${s.id}-customer`, ...customerEmail(order) })) await markSent('customer_emailed_at');
  }

  return ok();
}
