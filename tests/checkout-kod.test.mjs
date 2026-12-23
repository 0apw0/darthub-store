// Test kodów twórców w płatności (bez sieci): node tests/checkout-kod.test.mjs
// Podmienia fetch: Worker panelu (kody) i Stripe. Sprawdza ceny po rabacie, metadane (kod, rabat, źródło) i błędy.
import { onRequestPost } from '../functions/api/checkout.js';
let fails = 0;
const check = (c, w) => { console.log((c ? 'ok   ' : 'FAIL ') + w); if (!c) fails++; };
const CODES = { DARTOZA: { ok: true, code: 'DARTOZA', discount_pct: 5, name: 'DARTOZA' }, ZERO: { ok: true, code: 'ZERO', discount_pct: 0 },
  STOWKA: { ok: true, code: 'STOWKA', discount_pct: 0, discount_gr: 10000 },
  EXTRA: { ok: true, code: 'EXTRA', discount_pct: 0, discount_gr: 10000, stacks: true }, EXTRA5: { ok: true, code: 'EXTRA5', discount_pct: 5, stacks: true } };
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
// tarcza i ring: bez promocji i zawsze dostępne, więc wyniki nie zależą od daty
const base = { items: [{ id: 'tarcza-blade-6', variant: 'standard', qty: 1 }, { id: 'ring-detekcyjny', variant: (await import('../src/data/products.js')).findProduct('ring-detekcyjny').variants[0].id, qty: 2 }], delivery: 'paczkomat', paczkomat: 'KAT01M' };

let [st, d] = await post(base);
check(st === 200 && sent.get('line_items[0][price_data][unit_amount]') === '80000' && !sent.get('metadata[kod]'), 'bez kodu: ceny bez zmian');
[st, d] = await post({ ...base, kod: 'dartoza', zrodlo: 'dartoza / partner<script>' });
check(st === 200, 'kod DARTOZA przyjęty');
check(sent.get('line_items[0][price_data][unit_amount]') === '76000', `tarcza 800 zł −5% = 760 zł (${sent.get('line_items[0][price_data][unit_amount]')})`);
check(sent.get('line_items[1][price_data][unit_amount]') === '47405', `ring 499 zł −5% = 474,05 zł (${sent.get('line_items[1][price_data][unit_amount]')})`);
check(sent.get('line_items[0][price_data][product_data][name]').includes('(kod DARTOZA, −5%)'), 'nazwa pozycji z kodem');
check(sent.get('metadata[kod]') === 'DARTOZA' && sent.get('metadata[rabat]') === String(80000 - 76000 + 2 * (49900 - 47405)), `metadane kod + rabat (${sent.get('metadata[rabat]')})`);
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
check(st === 200 && sent.get('line_items[0][price_data][unit_amount]') === '80000' && sent.get('metadata[kod]') === 'ZERO', 'kod bez rabatu (sama prowizja): cena bez zmian, kod zapisany');
// kod kwotowy −100 zł: raz na zamówienie, z jednej sztuki; z promocją się nie łączy (lepsza z dwóch cen)
const { PROMO, promoLive, kodAmountPick } = await import('../src/data/products.js');
const unit = (i) => sent.get(`line_items[${i}][price_data][unit_amount]`), qty = (i) => sent.get(`line_items[${i}][quantity]`);
[st, d] = await post({ ...base, items: [base.items[0]], kod: 'stowka' });
check(st === 200 && unit(0) === '70000' && sent.get('metadata[rabat]') === '10000', `kod kwotowy: tarcza 800 − 100 = 700 zł (${unit(0)}, rabat ${sent.get('metadata[rabat]')})`);
check(sent.get('line_items[0][price_data][product_data][name]').includes('(kod STOWKA, −100 zł)'), 'kod kwotowy: nazwa pozycji');
[st, d] = await post({ ...base, items: [base.items[1]], kod: 'STOWKA' });
check(st === 200 && unit(0) === '39900' && qty(0) === '1' && unit(1) === '49900' && qty(1) === '1' && sent.get('metadata[rabat]') === '10000', `kod kwotowy przy 2 szt.: rabat tylko na jedną (${unit(0)} x${qty(0)}, ${unit(1)} x${qty(1)})`);
const touch = { id: 'pelny-zestaw', variant: 'dotykowa', qty: 1 };
if (promoLive() && !PROMO.kodStacks) {
  [st, d] = await post({ ...base, items: [touch, base.items[1]], kod: 'STOWKA' });
  check(st === 200 && unit(0) === '189900' && unit(1) === '39900' && sent.get('metadata[rabat]') === '10000', `promocja + kod kwotowy: dotykowa zostaje w promocji, rabat schodzi z ringu (${unit(0)}, ${unit(1)})`);
  [st, d] = await post({ ...base, items: [touch], kod: 'STOWKA' });
  check(st === 200 && unit(0) === '189900' && !sent.get('metadata[rabat]') && sent.get('metadata[kod]') === 'STOWKA', `sama dotykowa w promocji: kod nic nie dodaje, cena promocyjna (${unit(0)})`);
}
if (promoLive()) {
  [st, d] = await post({ ...base, items: [touch, base.items[1]], kod: 'EXTRA' });
  check(st === 200 && unit(0) === '179900' && unit(1) === '49900' && sent.get('metadata[rabat]') === '10000', `kod łączony z promocją: dotykowa 1899 − 100 = 1799 zł (${unit(0)}, ${unit(1)})`);
  check(/promocja.*kod EXTRA, −100 zł/i.test(sent.get('line_items[0][price_data][product_data][name]')), `kod łączony: nazwa z promocją i kodem (${sent.get('line_items[0][price_data][product_data][name]')})`);
  [st, d] = await post({ ...base, items: [touch], kod: 'EXTRA5' });
  check(st === 200 && unit(0) === '180405', `kod procentowy łączony: 1899 −5% = 1804,05 zł (${unit(0)})`);
}
check(kodAmountPick([{ unit: 189900, price: 199900 }, { unit: 49900, price: 49900 }], 10000, false).i === 1, 'wybór pozycji: bez łączenia rabat idzie na produkt bez promocji');
check(kodAmountPick([{ unit: 189900, price: 199900 }], 10000, true).unit === 179900, 'wybór pozycji: z łączeniem −100 zł od ceny promocyjnej');
check(kodAmountPick([{ unit: 9900, price: 9900 }], 10000, false) === null, 'produkt tańszy niż rabat: bez rabatu');
console.log(fails ? `${fails} FAILED` : 'ALL OK');
process.exit(fails ? 1 : 0);
