import { SITE } from '../../src/data/site.js';

const zl = (g) => (g / 100).toLocaleString('pl-PL', { minimumFractionDigits: 2 }) + ' zł';
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const cf = (s, key) => (s.custom_fields || []).find((f) => f.key === key)?.text?.value || '';

export function orderFromSession(s) {
  const m = s.metadata || {};
  const cd = s.customer_details || {};
  const sh = s.shipping_details || s.collected_information?.shipping_details;
  const addr = sh?.address || cd.address || {};
  return {
    nr: m.order_number || s.client_reference_id || s.id,
    delivery: m.delivery,
    paczkomat: m.paczkomat,
    name: sh?.name || cd.name || '',
    email: cd.email || '',
    phone: cd.phone || '',
    address: [addr.line1, addr.line2, [addr.postal_code, addr.city].filter(Boolean).join(' ')].filter(Boolean).join(', '),
    taxId: [...(cd.tax_ids || []).map((t) => t.value), cf(s, 'nip')].filter(Boolean).join(', '),
    company: cf(s, 'firma'),
    items: (s.line_items?.data || []).map((l) => ({ name: l.description, qty: l.quantity, total: l.amount_total })),
    subtotal: s.amount_subtotal,
    shipping: s.total_details?.amount_shipping ?? s.shipping_cost?.amount_total ?? 0,
    total: s.amount_total,
    paymentIntent: typeof s.payment_intent === 'string' ? s.payment_intent : s.payment_intent?.id,
    livemode: s.livemode,
    panelUrl: `https://dashboard.stripe.com/${s.livemode ? '' : 'test/'}payments/${typeof s.payment_intent === 'string' ? s.payment_intent : s.payment_intent?.id}`,
    panelLabel: 'Otwórz płatność w Stripe',
    paidWith: 'Stripe',
    created: new Date(s.created * 1000).toLocaleString('pl-PL', { timeZone: 'Europe/Warsaw' }),
  };
}

// Zamówienie z powiadomienia PayU (order z notyfikacji) – ten sam kształt co z sesji Stripe.
export function orderFromPayu(po, meta, { sandbox, paymentId } = {}) {
  const b = po.buyer || {};
  const d = b.delivery || {};
  const products = po.products || [];
  const k = Number.isInteger(meta.k) ? meta.k : Math.max(products.length - 1, 0);
  const items = products.slice(0, k).map((p) => ({ name: p.name, qty: Number(p.quantity) || 1, total: (Number(p.unitPrice) || 0) * (Number(p.quantity) || 1) }));
  const subtotal = items.reduce((s, i) => s + i.total, 0);
  const total = Number(po.totalAmount) || 0;
  const method = po.payMethod?.type ? ` (${po.payMethod.type})` : '';
  return {
    nr: po.extOrderId || po.orderId,
    delivery: meta.d || 'paczkomat',
    paczkomat: meta.pm || '',
    name: d.recipientName || [b.firstName, b.lastName].filter(Boolean).join(' '),
    email: b.email || '',
    phone: b.phone || '',
    address: [d.street, [d.postalCode, d.city].filter(Boolean).join(' ')].filter(Boolean).join(', '),
    taxId: meta.n || '',
    company: meta.f || '',
    items,
    subtotal,
    shipping: Number.isInteger(meta.s) ? meta.s : total - subtotal,
    total,
    livemode: !sandbox,
    panelUrl: '',
    panelLabel: '',
    paidWith: `PayU${method}, ID zamówienia PayU: ${po.orderId}${paymentId ? ', ID płatności: ' + paymentId : ''}`,
    created: new Date(po.orderCreateDate || Date.now()).toLocaleString('pl-PL', { timeZone: 'Europe/Warsaw' }),
  };
}

export function ownerEmail(o) {
  const where = o.delivery === 'paczkomat' ? `📦 PACZKOMAT ${o.paczkomat}` : `🚚 KURIER – ${o.address}`;
  const subject = `🎯 Nowe zamówienie ${o.nr} – ${zl(o.total)} – ${o.delivery === 'paczkomat' ? 'Paczkomat ' + o.paczkomat : 'Kurier'}${o.livemode ? '' : ' [TEST]'}`;
  const text = [
    `NOWE ZAMÓWIENIE ${o.nr}${o.livemode ? '' : ' (TRYB TESTOWY)'}`,
    `Data: ${o.created}`,
    '',
    'DO SPAKOWANIA:',
    ...o.items.map((i) => `  [ ] ${i.qty} x ${i.name}`),
    '',
    'WYSYŁKA:',
    `  ${where}`,
    `  Odbiorca: ${o.name}`,
    `  Telefon:  ${o.phone}`,
    `  E-mail:   ${o.email}`,
    o.delivery === 'paczkomat' && o.address ? `  Adres (do faktury): ${o.address}` : null,
    o.company ? `  Firma (faktura): ${o.company}` : null,
    o.taxId ? `  NIP: ${o.taxId}` : null,
    '',
    `Produkty: ${zl(o.subtotal)}   Dostawa: ${zl(o.shipping)}   ZAPŁACONO: ${zl(o.total)}`,
    '',
    `Płatność: ${o.paidWith}`,
    o.panelUrl ? `Panel: ${o.panelUrl}` : null,
  ].filter((l) => l !== null).join('\n');

  const row = (k, v) => v ? `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td style="padding:4px 0;font-weight:600">${esc(v)}</td></tr>` : '';
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px;color:#111">
  ${o.livemode ? '' : '<p style="background:#fff3cd;padding:8px 12px;border-radius:6px">TRYB TESTOWY – to nie jest prawdziwe zamówienie</p>'}
  <h2 style="margin:0 0 4px">Zamówienie ${esc(o.nr)}</h2>
  <p style="margin:0 0 16px;color:#666">${esc(o.created)} · zapłacono <b style="color:#111">${zl(o.total)}</b></p>
  <div style="background:#eef4fd;border-left:4px solid #3f82dc;padding:14px 16px;border-radius:6px;font-size:18px;font-weight:700">${esc(where)}</div>
  <h3 style="margin:22px 0 8px">Do spakowania</h3>
  <table style="width:100%;border-collapse:collapse">${o.items.map((i) => `<tr><td style="padding:8px 0;border-bottom:1px solid #eee;font-size:16px">☐ <b>${i.qty} ×</b> ${esc(i.name)}</td><td style="padding:8px 0;border-bottom:1px solid #eee;text-align:right">${zl(i.total)}</td></tr>`).join('')}
  <tr><td style="padding:6px 0;color:#666">Dostawa</td><td style="text-align:right;color:#666">${zl(o.shipping)}</td></tr>
  <tr><td style="padding:6px 0;font-weight:700">Razem</td><td style="text-align:right;font-weight:700">${zl(o.total)}</td></tr></table>
  <h3 style="margin:22px 0 8px">Odbiorca</h3>
  <table>${row('Imię i nazwisko', o.name)}${row('Telefon', o.phone)}${row('E-mail', o.email)}${row(o.delivery === 'paczkomat' ? 'Paczkomat' : 'Adres', o.delivery === 'paczkomat' ? o.paczkomat : o.address)}${o.delivery === 'paczkomat' ? row('Adres (faktura)', o.address) : ''}${row('Firma (faktura)', o.company)}${row('NIP', o.taxId)}</table>
  <p style="margin-top:24px;color:#666">Płatność: ${esc(o.paidWith)}</p>
  ${o.panelUrl ? `<p><a href="${o.panelUrl}" style="background:#3f82dc;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none">${esc(o.panelLabel)}</a></p>` : ''}
  <pre style="background:#f6f6f6;padding:12px;border-radius:6px;font-size:13px;white-space:pre-wrap">${esc(text)}</pre>
</div>`;
  return { subject, text, html };
}

export function customerEmail(o) {
  const where = o.delivery === 'paczkomat' ? `do paczkomatu ${o.paczkomat}` : `kurierem na adres: ${o.address}`;
  const subject = `Dziękujemy za zamówienie ${o.nr} – Darthub`;
  const text = `Cześć${o.name ? ' ' + o.name.split(' ')[0] : ''}!\n\nDziękujemy za zakupy w Darthub. Płatność ${zl(o.total)} została przyjęta.\n\nZamówienie ${o.nr}:\n${o.items.map((i) => `- ${i.qty} x ${i.name}`).join('\n')}\nDostawa: ${zl(o.shipping)}\n\nPaczkę wyślemy ${where} w ciągu 1–5 dni roboczych. Numer śledzenia dostaniesz od InPost.\n\nPytania? Odpisz na tę wiadomość albo napisz na ${SITE.email}.\n\nDo zobaczenia przy tarczy!\nZespół Darthub`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px;color:#111;line-height:1.5">
  <h2>Dziękujemy za zamówienie! 🎯</h2>
  <p>Płatność <b>${zl(o.total)}</b> została przyjęta. Numer zamówienia: <b>${esc(o.nr)}</b>.</p>
  <ul>${o.items.map((i) => `<li>${i.qty} × ${esc(i.name)} – ${zl(i.total)}</li>`).join('')}<li>Dostawa – ${zl(o.shipping)}</li></ul>
  <p>Paczkę wyślemy <b>${esc(where)}</b> w ciągu 1–5 dni roboczych. Numer śledzenia dostaniesz od InPost.</p>
  <p>Pytania? Odpisz na tę wiadomość albo napisz na <a href="mailto:${SITE.email}">${SITE.email}</a>.</p>
  <p>Do zobaczenia przy tarczy!<br>Zespół Darthub</p></div>`;
  return { subject, text, html };
}

// idempotencyKey: Resend nie wyśle drugiego maila z tym samym kluczem (24 h).
export async function sendEmail(env, { to, subject, text, html, replyTo, attachments, idempotencyKey }) {
  if (!env.RESEND_API_KEY) { console.log('[email skipped – no RESEND_API_KEY]', to, subject, attachments?.map((a) => a.filename)); return true; }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
      ...(idempotencyKey ? { 'Idempotency-Key': idempotencyKey } : {}),
    },
    body: JSON.stringify({ from: env.MAIL_FROM || 'Darthub <onboarding@resend.dev>', to: [to], subject, text, html, reply_to: replyTo, attachments }),
  });
  if (!res.ok) console.error('resend error', res.status, await res.text());
  return res.ok;
}
