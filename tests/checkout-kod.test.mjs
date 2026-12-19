// Test kodów twórców w płatności (bez sieci): node tests/checkout-kod.test.mjs
// Podmienia fetch: Worker panelu (kody) i Stripe. Sprawdza ceny po rabacie, metadane (kod, rabat, źródło) i błędy.
import { onRequestPost } from '../functions/api/checkout.js';
let fails = 0;
const check = (c, w) => { console.log((c ? 'ok   ' : 'FAIL ') + w); if (!c) fails++; };
const CODES = { DARTOZA: { ok: true, code: 'DARTOZA', discount_pct: 5, name: 'DARTOZA' }, ZERO: { ok: true, code: 'ZERO', discount_pct: 0 } };
let sent = null, kodDown = false;
globalThis.fetch = async (url, opt = {}) => {
  url = String(url);
  if (url.includes('/v1/kod/')) {
    if (kodDown) throw new Error('down');
    const k = decodeURIComponent(url.split('/v1/kod/')[1]);
    return CODES[k] ? new Response(JSON.stringify(CODES[k]), { status: 200 }) : new Response('{"ok":false}', { status: 404 });
  }
  if (url.includes('api.stripe.com')) { sent = new URLSearchParams(opt.body); return new Response(JSON.stringify({ url: 'https://checkout.stripe.test/x' }), { status: 200 }); }
  throw new Error('unexpected ' + url);
};
const env = { STRIPE_SECRET_KEY: 'sk_test', KOD_API: 'https://dane.test' };
const post = async (b) => {
  sent = null;
  const r = await onRequestPost({ request: new Request('https://darthubpl.com/api/checkout', { method: 'POST', body: JSON.stringify(b) }), env });
  return [r.status, await r.json()];
};
const base = { items: [{ id: 'pelny-zestaw', variant: 'dotykowa', qty: 1 }, { id: 'ring-detekcyjny', variant: (await import('../src/data/products.js')).findProduct('ring-detekcyjny').variants[0].id, qty: 2 }], delivery: 'paczkomat', paczkomat: 'KAT01M' };

let [st, d] = await post(base);
check(st === 200 && sent.get('line_items[0][price_data][unit_amount]') === '199900' && !sent.get('metadata[kod]'), 'bez kodu: ceny bez zmian');
[st, d] = await post({ ...base, kod: 'dartoza', zrodlo: 'dartoza / partner<script>' });
check(st === 200, 'kod DARTOZA przyjęty');
check(sent.get('line_items[0][price_data][unit_amount]') === '189905', `zestaw 1999 zł −5% = 1899,05 zł (${sent.get('line_items[0][price_data][unit_amount]')})`);
check(sent.get('line_items[1][price_data][unit_amount]') === '47405', `ring 499 zł −5% = 474,05 zł (${sent.get('line_items[1][price_data][unit_amount]')})`);
check(sent.get('line_items[0][price_data][product_data][name]').includes('(kod DARTOZA, −5%)'), 'nazwa pozycji z kodem');
check(sent.get('metadata[kod]') === 'DARTOZA' && sent.get('metadata[rabat]') === String(199900 - 189905 + 2 * (49900 - 47405)), `metadane kod + rabat (${sent.get('metadata[rabat]')})`);
check(sent.get('metadata[zrodlo]') === 'dartoza / partnerscript', `źródło oczyszczone (${sent.get('metadata[zrodlo]')})`);
check(sent.get('shipping_options[0][shipping_rate_data][fixed_amount][amount]') === '2000', 'dostawa bez rabatu');
[st, d] = await post({ ...base, kod: 'NIEMA' });
check(st === 400 && d.kod === false && !sent, 'nieaktywny kod: błąd, bez płatności');
[st, d] = await post({ ...base, kod: 'zły kod!' });
check(st === 400 && d.kod === false, 'kod o złym formacie');
kodDown = true;
[st, d] = await post({ ...base, kod: 'DARTOZA' });
check(st === 502 && d.kod !== false && !sent, 'serwer kodów nie odpowiada: płatność się nie zaczyna, kod zostaje');
kodDown = false;
[st, d] = await post({ ...base, kod: 'ZERO' });
check(st === 200 && sent.get('line_items[0][price_data][unit_amount]') === '199900' && sent.get('metadata[kod]') === 'ZERO', 'kod bez rabatu (sama prowizja): cena bez zmian, kod zapisany');
console.log(fails ? `${fails} FAILED` : 'ALL OK');
process.exit(fails ? 1 : 0);
