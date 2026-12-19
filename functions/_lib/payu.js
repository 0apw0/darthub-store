// Minimalny klient PayU REST API v2.1 dla Cloudflare Workers (bez SDK).
// Zmienne (Cloudflare → Variables and secrets):
//   PAYU_POS_ID, PAYU_CLIENT_ID (zwykle = POS ID), PAYU_CLIENT_SECRET, PAYU_SECOND_KEY (Drugi klucz MD5)
//   PAYU_SANDBOX=1 → sandbox (secure.snd.payu.com), brak/0 → produkcja (secure.payu.com)
// Metod płatności nie wpisujemy w kodzie: PayU pokazuje to, co jest włączone w panelu (BLIK, karty, przelewy, Apple/Google Pay).

import { PAYU_LIVE, PAYU_TEST } from '../../src/data/site.js';

export const payuSandbox = (env) => ['1', 'true', 'yes'].includes(String(env.PAYU_SANDBOX || '').toLowerCase());
export const payuConfigured = (env) => Boolean(env.PAYU_POS_ID && env.PAYU_CLIENT_SECRET && env.PAYU_SECOND_KEY);
// Czy pokazywać PayU w koszyku i przyjmować nowe zamówienia (powiadomienia obsługujemy zawsze, gdy są klucze).
export const payuEnabled = (env) => payuConfigured(env) && (PAYU_LIVE || payuSandbox(env));
// Test przed włączeniem dla klientów: koszyk otwarty jako /koszyk?payu=test pokazuje PayU mimo PAYU_LIVE = false.
export const payuAllowed = (env, test) => payuConfigured(env) && (PAYU_LIVE || payuSandbox(env) || (PAYU_TEST && test === true));
const base = (env) => env.PAYU_API_URL || (payuSandbox(env) ? 'https://secure.snd.payu.com' : 'https://secure.payu.com'); // PAYU_API_URL tylko do testów lokalnych

export async function payuToken(env) {
  const res = await fetch(`${base(env)}/pl/standard/user/oauth/authorize`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'client_credentials', client_id: env.PAYU_CLIENT_ID || env.PAYU_POS_ID, client_secret: env.PAYU_CLIENT_SECRET }),
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok || !j.access_token) throw new Error(`PayU OAuth ${res.status} ${j.error || ''} ${j.error_description || ''}`.trim());
  return j.access_token;
}

async function payuApi(env, method, path, body, token) {
  const res = await fetch(`${base(env)}${path}`, {
    method,
    redirect: 'manual', // utworzenie zamówienia zwraca 302 z redirectUri – nie podążamy za nim
    headers: { Authorization: `Bearer ${token || (await payuToken(env))}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await res.json().catch(() => ({}));
  const code = j?.status?.statusCode;
  if (!(res.status < 400) || (code && code !== 'SUCCESS' && !String(code).startsWith('WARNING_CONTINUE'))) {
    throw new Error(`PayU ${method} ${path} → ${res.status} ${code || ''} ${j?.status?.statusDesc || ''}`.trim());
  }
  return j;
}

// Dane kupującego z koszyka (PayU, w odróżnieniu od Stripe, nie zbiera adresu na swojej stronie).
export function parseBuyer(raw, delivery) {
  const t = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
  const b = {
    name: t(raw?.name, 100),
    email: t(raw?.email, 120).toLowerCase(),
    phone: t(raw?.phone, 20).replace(/[^\d+]/g, ''),
    street: t(raw?.street, 120),
    postal: t(raw?.postal, 6),
    city: t(raw?.city, 60),
    company: t(raw?.company, 120),
    nip: t(raw?.nip, 20),
  };
  if (b.name.split(' ').length < 2) return { error: 'Podaj imię i nazwisko.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)) return { error: 'Podaj poprawny adres e-mail.' };
  if (!/^\+?\d{9,15}$/.test(b.phone)) return { error: 'Podaj poprawny numer telefonu.' };
  if (!b.street || !/^\d{2}-\d{3}$/.test(b.postal) || !b.city)
    return { error: delivery === 'kurier' ? 'Podaj pełny adres dostawy.' : 'Podaj adres (potrzebny do faktury/paragonu).' };
  return { buyer: b };
}

// Dane potrzebne do maila zamówienia zapisujemy w additionalDescription (max 1024 znaki) –
// PayU odsyła je w powiadomieniu, więc nie potrzebujemy własnej bazy danych.
function packMeta({ c, buyer }) {
  const meta = { v: 1, d: c.delivery, pm: c.paczkomat || undefined, f: buyer.company || undefined, n: buyer.nip || undefined, k: c.lines.length, s: c.ship.price, g: [c.gaCid, c.gaSid, c.gaItems] };
  let out = JSON.stringify(meta);
  if (out.length > 1024) { meta.g = [c.gaCid, c.gaSid, '']; out = JSON.stringify(meta); }
  return out.slice(0, 1024);
}
export function unpackMeta(s) {
  try { const m = JSON.parse(s || '{}'); return m && typeof m === 'object' ? m : {}; } catch { return {}; }
}

export async function createPayuOrder(env, { nr, c, buyer, origin, customerIp }) {
  const [firstName, ...rest] = buyer.name.split(' ');
  const order = {
    notifyUrl: `${origin}/api/payu-notify`,
    continueUrl: `${origin}/zamowienie/sukces?nr=${nr}&p=payu`,
    customerIp,
    merchantPosId: String(env.PAYU_POS_ID),
    description: `Zamówienie ${nr} – Darthub`,
    visibleDescription: `Zamówienie ${nr}`.slice(0, 80),
    additionalDescription: packMeta({ c, buyer }),
    currencyCode: 'PLN',
    totalAmount: String(c.total),
    extOrderId: nr,
    buyer: {
      email: buyer.email,
      phone: buyer.phone,
      firstName,
      lastName: rest.join(' '),
      language: 'pl',
      delivery: {
        street: buyer.street,
        postalCode: buyer.postal,
        city: buyer.city,
        countryCode: 'PL',
        recipientName: buyer.name,
        recipientEmail: buyer.email,
        recipientPhone: buyer.phone,
      },
    },
    products: [
      ...c.lines.map((l) => ({ name: l.name.slice(0, 255), unitPrice: String(l.unit ?? l.v.price), quantity: String(l.qty) })),
      { name: `Dostawa: ${c.shipName}`, unitPrice: String(c.ship.price), quantity: '1' },
    ],
  };
  const j = await payuApi(env, 'POST', '/api/v2_1/orders', order);
  if (!j.redirectUri) throw new Error('PayU: brak redirectUri');
  return j.redirectUri;
}

// Gdy w panelu PayU wyłączony jest „automatyczny odbiór płatności”, zamówienie czeka w WAITING_FOR_CONFIRMATION.
// Odbieramy je od razu, żeby klient nie czekał (PayU wyśle potem powiadomienie COMPLETED).
export const payuCapture = (env, orderId) =>
  payuApi(env, 'PUT', `/api/v2_1/orders/${encodeURIComponent(orderId)}/status`, { orderId, orderStatus: 'COMPLETED' });

// Podpis powiadomienia: nagłówek OpenPayu-Signature: sender=checkout;signature=...;algorithm=MD5;content=DOCUMENT
// signature = HASH(treść_powiadomienia + drugi_klucz), HASH zgodny z polem algorithm (MD5 albo SHA-256).
export async function verifyPayuSignature(body, header, secondKey) {
  if (!header || !secondKey) return false;
  const parts = Object.fromEntries(String(header).split(';').map((p) => p.split('=')).filter((p) => p.length === 2).map(([k, v]) => [k.trim().toLowerCase(), v.trim()]));
  const alg = String(parts.algorithm || 'MD5').toUpperCase().replace('-', '');
  const algo = alg === 'MD5' ? 'MD5' : alg === 'SHA256' ? 'SHA-256' : null;
  if (!algo || !parts.signature) return false;
  const digest = await crypto.subtle.digest(algo, new TextEncoder().encode(body + secondKey));
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
  const sig = parts.signature.toLowerCase();
  if (sig.length !== hex.length) return false;
  let r = 0;
  for (let i = 0; i < hex.length; i++) r |= hex.charCodeAt(i) ^ sig.charCodeAt(i);
  return r === 0;
}
