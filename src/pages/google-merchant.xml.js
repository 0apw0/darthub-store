// Plik produktów dla Google Merchant Center (bezpłatne wyniki w Google Zakupy i reklamy produktowe):
// https://darthubpl.com/google-merchant.xml – w Merchant Center: Produkty → Źródła danych → Dodaj → „Plik z adresu URL”.
// Jedna pozycja na wariant, który da się teraz kupić; ceny, opisy i zdjęcia z src/data/products.js (zmienią się same).
import { PRODUCTS, SHOP_ONLY_PRODUCTS, isBuyable, PROMO, promoPrice, promoShown } from '../data/products.js';
import { SHIPPING } from '../data/site.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
// kategorie Google: 1005 = Sporting Goods > Indoor Games > Throwing Darts, 3559 = … > Throwing Darts > Dartboards
const category = (p) => (p.id === 'tarcza-blade-6' ? 3559 : 1005);

export function GET({ site }) {
  const ship = (SHIPPING.paczkomat.price / 100).toFixed(2);
  const items = [...PRODUCTS, ...SHOP_ONLY_PRODUCTS].flatMap((p) =>
    p.variants.filter(isBuyable).map((v) => {
      const link = new URL(`/produkt/${p.id}${p.variants.length > 1 ? `?wariant=${v.id}` : ''}`, site).href;
      const imgs = p.images.map((i) => new URL(i, site).href);
      const title = (v.name ? `${p.name} ${v.name}` : p.name).slice(0, 150);
      return `  <item>
    <g:id>${esc(`${p.id}-${v.id}`)}</g:id>
    <g:item_group_id>${esc(p.id)}</g:item_group_id>
    <g:title>${esc(title)}</g:title>
    <g:description>${esc(p.description || p.short)}</g:description>
    <g:link>${esc(link)}</g:link>
${imgs[0] ? `    <g:image_link>${esc(imgs[0])}</g:image_link>\n` : ''}${imgs.slice(1, 10).map((i) => `    <g:additional_image_link>${esc(i)}</g:additional_image_link>\n`).join('')}    <g:availability>in_stock</g:availability>
    <g:price>${(v.price / 100).toFixed(2)} PLN</g:price>
${promoShown() && promoPrice(p, v) ? `    <g:sale_price>${(promoPrice(p, v) / 100).toFixed(2)} PLN</g:sale_price>\n    <g:sale_price_effective_date>${PROMO.start}/${PROMO.end}</g:sale_price_effective_date>\n` : ''}    <g:condition>new</g:condition>
    <g:brand>${esc(p.brand || 'Darthub')}</g:brand>
    <g:identifier_exists>${p.brand && p.brand !== 'Darthub' ? 'yes' : 'no'}</g:identifier_exists>
    <g:google_product_category>${category(p)}</g:google_product_category>
    <g:product_type>${esc(`Darthub > ${p.name}`)}</g:product_type>
    <g:shipping>
      <g:country>PL</g:country>
      <g:service>InPost</g:service>
      <g:price>${ship} PLN</g:price>
      <g:min_handling_time>0</g:min_handling_time>
      <g:max_handling_time>1</g:max_handling_time>
      <g:min_transit_time>${SHIPPING.paczkomat.days[0]}</g:min_transit_time>
      <g:max_transit_time>${SHIPPING.paczkomat.days[1]}</g:max_transit_time>
    </g:shipping>
  </item>`;
    }));
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
  <title>Darthub</title>
  <link>${new URL('/', site).href}</link>
  <description>Produkty Darthub: ring detekcyjny, konsola, pełne zestawy</description>
${items.join('\n')}
</channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
