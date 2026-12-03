import { payuEnabled } from '../_lib/payu.js';

// Koszyk pyta, które bramki są skonfigurowane, i pokazuje tylko te (bez sekretów w odpowiedzi).
export function onRequestGet({ env }) {
  return new Response(JSON.stringify({ stripe: Boolean(env.STRIPE_SECRET_KEY), payu: payuEnabled(env) }), {
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}
