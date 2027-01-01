import { PRODUCTS, SHOP_ONLY_PRODUCTS } from '../data/products.js';
import { UPDATE_PUBLISHED } from '../data/aktualizacja.js';
const pages = ['/', '/sklep', ...[...PRODUCTS, ...SHOP_ONLY_PRODUCTS].map((p) => `/produkt/${p.id}`), '/oprogramowanie', '/ekosystem', '/film', '/dla-firm', '/zaloguj', '/instrukcja-montazu', ...(UPDATE_PUBLISHED ? ['/aktualizacja'] : []), '/faq', '/linki', '/kontakt', '/dostawa-i-platnosci', '/zwroty', '/regulamin', '/polityka-prywatnosci'];
export function GET({ site }) {
  const today = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${new URL(p, site).href}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
