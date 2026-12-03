import { payuEnabled, payuAllowed, payuConfigured, payuToken } from '../_lib/payu.js';

// Koszyk pyta, które bramki są skonfigurowane, i pokazuje tylko te (bez sekretów w odpowiedzi).
// ?check=payu – dodatkowo sprawdza, czy PayU przyjmuje POS ID i client_secret (próba pobrania tokenu OAuth).
export async function onRequestGet({ env, request }) {
  const q = new URL(request.url).searchParams;
  const out = { stripe: Boolean(env.STRIPE_SECRET_KEY), payu: q.get('payu') === 'test' ? payuAllowed(env, true) : payuEnabled(env) };
  if (new URL(request.url).searchParams.get('check') === 'payu') {
    out.payuKeys = payuConfigured(env);
    if (out.payuKeys) {
      try { await payuToken(env); out.payuAuth = true; }
      catch (e) { out.payuAuth = false; out.payuError = String(e.message).replace(/client_secret\S*/gi, '').slice(0, 120); }
    }
  }
  return new Response(JSON.stringify(out), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
}
