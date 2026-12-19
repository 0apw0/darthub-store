// Własne statystyki odwiedzin Darthub (bez cookies). Każda odsłona i każdy krok w sklepie (produkt, koszyk, płatność,
// zakup, zapytanie) to jeden mały sygnał do darthubpl.com/ruch (Worker panelu, repo darthub-console,
// cloud/telemetry-worker/src/web.js). Bez zgody nic nie zapisujemy w przeglądarce: serwer rozpoznaje „tę samą osobę
// tego dnia” po skrócie (IP + przeglądarka + losowa sól dnia kasowana po 2 dniach). Po zgodzie z banera zapamiętujemy
// też pierwsze źródło wejścia z ostatnich 30 dni (localStorage `darthub-zrodlo`), żeby zakup po kilku dniach liczył się
// dla reklamy / twórcy, od którego ktoś przyszedł.
// Kod twórcy z linku (?kod=DARTOZA) zapisujemy razem z koszykiem (`darthub-kod`): to część zakupu, o którą prosi klient.
export const RUCH_URL = '/ruch';
const FT_KEY = 'darthub-zrodlo';
const KOD_KEY = 'darthub-kod';
const DAY = 86400000;
export const KOD_RX = /^[A-Z0-9][A-Z0-9_-]{1,23}$/;

const consent = () => { try { return localStorage.getItem('darthub-consent') === 'granted'; } catch { return false; } };

function landing() {
  const q = new URLSearchParams(location.search);
  const u = {};
  for (const k of ['source', 'medium', 'campaign', 'content', 'term']) { const v = q.get('utm_' + k); if (v) u[k] = v.slice(0, 80); }
  const kod = (q.get('kod') || '').trim().toUpperCase();
  return { u, kod: KOD_RX.test(kod) ? kod : '', g: q.has('gclid') || q.has('gbraid') || q.has('wbraid') ? 1 : 0, f: q.has('fbclid') ? 1 : 0 };
}

// kod twórcy zapamiętany przy koszyku (30 dni)
export function savedKod() {
  try {
    const k = JSON.parse(localStorage.getItem(KOD_KEY) || 'null');
    if (k && KOD_RX.test(k.kod) && Date.now() - k.t < 30 * DAY) return k.kod;
  } catch {}
  return '';
}
export function saveKod(kod) {
  try { if (kod) localStorage.setItem(KOD_KEY, JSON.stringify({ kod, t: Date.now() })); else localStorage.removeItem(KOD_KEY); } catch {}
}

function firstTouch() {
  if (!consent()) return null;
  try {
    const f = JSON.parse(localStorage.getItem(FT_KEY) || 'null');
    return f && Date.now() - f.t < 30 * DAY ? f : null;
  } catch { return null; }
}
// po odpowiedzi serwera na pierwszą odsłonę: zapamiętaj źródło (tylko po zgodzie, tylko gdy nie ma świeżego)
function keepFirstTouch(s) {
  if (!consent() || !s || !s.src || s.src === '(bezpośrednio)' || firstTouch()) return;
  try { localStorage.setItem(FT_KEY, JSON.stringify({ src: s.src, med: s.med, camp: s.camp || '', kod: s.kod || '', t: Date.now() })); } catch {}
}

function payload(n, extra) {
  const ft = firstTouch();
  return { n, p: location.pathname, wd: navigator.webdriver ? 1 : 0, ...(ft ? { ft } : {}), ...extra };
}

// zwykły sygnał: sendBeacon (nie blokuje przejścia na inną stronę)
export function ruch(n, extra = {}) {
  try {
    const body = JSON.stringify(payload(n, extra));
    if (navigator.sendBeacon && navigator.sendBeacon(RUCH_URL, new Blob([body], { type: 'text/plain' }))) return;
    fetch(RUCH_URL, { method: 'POST', body, keepalive: true, headers: { 'content-type': 'text/plain' } }).catch(() => {});
  } catch {}
}

// sygnał z odpowiedzią: skąd ta osoba dziś przyszła ({src, med, camp, kod}); koszyk dopisuje to do zamówienia
let source = null;
export async function ruchWithSource(n, extra = {}) {
  try {
    const r = await fetch(RUCH_URL, { method: 'POST', body: JSON.stringify(payload(n, extra)), keepalive: true, headers: { 'content-type': 'text/plain' } });
    const d = await r.json();
    if (d && d.src) source = d;
  } catch {}
  return source;
}
export const visitSource = () => {
  const ft = firstTouch();
  return ft ? `${ft.src} / ${ft.med}` : source ? `${source.src} / ${source.med}` : '';
};

// odsłona: wołana raz na stronę z Base.astro; koszyk czeka na nią, żeby znać źródło wizyty
let pv = null;
export const pageViewDone = () => pv || Promise.resolve(null);
export function pageView() { pv = doPageView(); return pv; }
async function doPageView() {
  const l = landing();
  if (l.kod) saveKod(l.kod);
  const extra = { r: document.referrer || '', ...(Object.keys(l.u).length ? { u: l.u } : {}), ...(l.kod ? { k: l.kod } : {}), ...(l.g ? { g: 1 } : {}), ...(l.f ? { f: 1 } : {}) };
  const s = await ruchWithSource('pv', extra);
  keepFirstTouch(s);
}
