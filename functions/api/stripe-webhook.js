import { stripe, verifyStripeSignature } from '../_lib/stripe.js';
import { orderFromSession, ownerEmail, customerEmail, sendEmail } from '../_lib/email.js';
import { SITE } from '../../src/data/site.js';
import { gaPurchase } from '../_lib/ga.js';

export async function onRequestPost({ request, env, waitUntil }) {
  const payload = await request.text();
  const ok = await verifyStripeSignature(payload, request.headers.get('stripe-signature'), env.STRIPE_WEBHOOK_SECRET);
  if (!ok) return new Response('bad signature', { status: 400 });

  const event = JSON.parse(payload);
  const s = event.data?.object;
  const paidNow =
    (event.type === 'checkout.session.completed' && s?.payment_status === 'paid') ||
    event.type === 'checkout.session.async_payment_succeeded';
  if (!paidNow) return new Response('ignored', { status: 200 });

  const full = await stripe(env, 'GET', `checkout/sessions/${s.id}?expand[]=line_items`);
  waitUntil(gaPurchase(env, full));
  const order = orderFromSession(full);
  const ownerTo = env.ORDER_EMAIL || SITE.email;

  await sendEmail(env, { to: ownerTo, replyTo: order.email || undefined, ...ownerEmail(order) });
  if (order.email) await sendEmail(env, { to: order.email, replyTo: ownerTo, ...customerEmail(order) });

  return new Response('ok', { status: 200 });
}
