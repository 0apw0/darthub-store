import { SITE } from '../../src/data/site.js';
import { sendEmail } from '../_lib/email.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clip = (s, n) => String(s ?? '').trim().slice(0, n);

export async function onRequestPost({ request, env }) {
  let b;
  try { b = await request.json(); } catch { return new Response('bad', { status: 400 }); }
  if (b.website) return new Response('ok'); // pułapka na boty
  const d = { imie: clip(b.imie, 80), kontakt: clip(b.kontakt, 120), temat: clip(b.temat, 120), wiadomosc: clip(b.wiadomosc, 2000) };
  if (!d.imie || !d.kontakt || !d.wiadomosc) return new Response('missing', { status: 400 });
  let attachments;
  if (b.plik?.data) {
    const filename = clip(b.plik.name, 100).replace(/[^\w.\- ]/g, '_') || 'plik';
    if (!/\.(jpe?g|png|webp|heic|heif|gif|pdf)$/i.test(filename)) return new Response('filetype', { status: 400 });
    if (typeof b.plik.data !== 'string' || b.plik.data.length > 11_000_000) return new Response('too big', { status: 413 });
    attachments = [{ filename, content: b.plik.data }];
  }
  const email = /\S+@\S+\.\S+/.test(d.kontakt) ? d.kontakt : undefined;
  const rows = [['Imię', d.imie], ['Kontakt', d.kontakt], ['Temat', d.temat || '-'], ['Wiadomość', d.wiadomosc], ['Załącznik', attachments ? attachments[0].filename : '-']];
  const text = `WIADOMOŚĆ Z FORMULARZA KONTAKTOWEGO\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px"><h2>✉️ Wiadomość ze strony</h2><table>${rows.map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666;vertical-align:top">${k}</td><td style="font-weight:600;white-space:pre-wrap">${esc(v)}</td></tr>`).join('')}</table></div>`;
  const ok = await sendEmail(env, { to: env.ORDER_EMAIL || SITE.email, replyTo: email, subject: `✉️ Kontakt: ${d.temat || 'wiadomość'} – ${d.imie}${attachments ? ' 📎' : ''}`, text, html, attachments });
  if (!ok) return new Response('send failed', { status: 502 });
  return new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json' } });
}
