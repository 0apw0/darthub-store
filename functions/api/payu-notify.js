import { verifyPayuSignature, payuCapture, payuSandbox, unpackMeta } from '../_lib/payu.js';
import { orderFromPayu, ownerEmail, customerEmail, sendEmail } from '../_lib/email.js';
import { SITE } from '../../src/data/site.js';
import { gaPurchase } from '../_lib/ga.js';

// Powiadomienia PayU (notifyUrl ustawiany przy każdym zamówieniu – w panelu PayU nic nie trzeba wpisywać).
// Statusy: PENDING → (WAITING_FOR_CONFIRMATION) → COMPLETED albo CANCELED.
// Maile wysyłamy tylko przy COMPLETED. PayU ponawia powiadomienie, dopóki nie dostanie 200,
// a duplikaty blokuje klucz idempotencji w Resend (ID zamówienia PayU).

const ok = (msg = 'ok') => new Response(msg, { status: 200 });

export async function onRequestPost({ request, env, waitUntil }) {
  const body = await request.text();
  const header = request.headers.get('openpayu-signature') || request.headers.get('x-openpayu-signature');
  if (!(await verifyPayuSignature(body, header, env.PAYU_SECOND_KEY))) return new Response('bad signature', { status: 400 });

  let data;
  try { data = JSON.parse(body); } catch { return new Response('bad json', { status: 400 }); }
  if (data.refund) { console.log('payu refund', data.orderId, data.refund?.status); return ok('refund noted'); }

  const po = data.order;
  if (!po?.orderId) return ok('ignored');
  if (String(po.merchantPosId) !== String(env.PAYU_POS_ID)) return new Response('wrong pos', { status: 400 });

  if (po.status === 'WAITING_FOR_CONFIRMATION') {
    try { await payuCapture(env, po.orderId); } catch (e) { console.error('payu capture', e.message); return new Response('capture failed', { status: 500 }); }
    return ok('captured');
  }
  if (po.status !== 'COMPLETED') { console.log('payu status', po.orderId, po.extOrderId, po.status); return ok(`status ${po.status}`); }

  const meta = unpackMeta(po.additionalDescription);
  const paymentId = (data.properties || []).find((p) => p.name === 'PAYMENT_ID')?.value;
  const order = orderFromPayu(po, meta, { sandbox: payuSandbox(env), paymentId });
  const ownerTo = env.ORDER_EMAIL || SITE.email;

  const sentOk = await sendEmail(env, { to: ownerTo, replyTo: order.email || undefined, idempotencyKey: `payu-${po.orderId}-owner`, ...ownerEmail(order) });
  // Bez maila do sprzedawcy zwracamy 500 – PayU ponowi powiadomienie później.
  if (!sentOk) return new Response('owner email failed', { status: 500 });
  if (order.email) await sendEmail(env, { to: order.email, replyTo: ownerTo, idempotencyKey: `payu-${po.orderId}-customer`, ...customerEmail(order) });

  const [ga_cid, ga_sid, ga_items] = Array.isArray(meta.g) ? meta.g : [];
  waitUntil(gaPurchase(env, {
    metadata: { order_number: order.nr, ga_cid, ga_sid, ga_items },
    amount_total: order.total,
    shipping_cost: { amount_total: order.shipping },
  }));
  return ok();
}
