import { SITE } from '../../src/data/site.js';
import { sendEmail } from '../_lib/email.js';

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clip = (s, n) => String(s ?? '').trim().slice(0, n);

export async function onRequestPost({ request, env }) {
  let b;
  try { b = await request.json(); } catch { return new Response('bad', { status: 400 }); }
  if (b.website) return new Response('ok'); // pułapka na boty
  const d = { firma: clip(b.firma, 120), miasto: clip(b.miasto, 80), kontakt: clip(b.kontakt, 120), stanowiska: clip(b.stanowiska, 20), wiadomosc: clip(b.wiadomosc, 500) };
  if (!d.firma || !d.miasto || !d.kontakt) return new Response('missing', { status: 400 });
  const email = /\S+@\S+\.\S+/.test(d.kontakt) ? d.kontakt : undefined;
  const text = `NOWE ZAPYTANIE B2B\n\nLokal: ${d.firma}\nMiasto: ${d.miasto}\nKontakt: ${d.kontakt}\nStanowiska: ${d.stanowiska}\nWiadomość: ${d.wiadomosc || '-'}`;
  const html = `<div style="font-family:Arial,sans-serif;max-width:560px"><h2>🏢 Nowe zapytanie B2B</h2><table>${[['Lokal', d.firma], ['Miasto', d.miasto], ['Kontakt', d.kontakt], ['Stanowiska', d.stanowiska], ['Wiadomość', d.wiadomosc || '-']].map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#666">${k}</td><td style="font-weight:600">${esc(v)}</td></tr>`).join('')}</table></div>`;
  await sendEmail(env, { to: env.ORDER_EMAIL || SITE.email, replyTo: email, subject: `🏢 Zapytanie B2B: ${d.firma} (${d.miasto}) – ${d.stanowiska} stan.`, text, html });
  return new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json' } });
}
