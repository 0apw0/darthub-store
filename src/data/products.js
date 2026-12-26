// Ceny w groszach (49900 = 499,00 zł).

// Konsola standardowa (bez dotyku): false = chwilowo nie da się jej kupić (brak monitorów).
// Wersje z konsolą standardową (sama konsola i pełny zestaw) wyglądają na stronie normalnie i można je
// dodać do koszyka. Dopiero w koszyku jest informacja, że są niedostępne, propozycja zamiany na wersję
// dotykową i kontakt; zamówienie blokuje koszyk i serwer.
// Gdy znów będą monitory, zmień na true – wszystko wróci do normalnej sprzedaży.
export const STANDARD_CONSOLE_AVAILABLE = true;
// swap = wariant dostępny, na który koszyk proponuje zamianę.
const STD = (swap) => (STANDARD_CONSOLE_AVAILABLE ? {} : { unavailable: true, swap });

// Wymiary ringu (pokazywane na stronach produktów z ringiem i w FAQ).
export const RING_SPECS = [
  ['Średnica zewnętrzna', '74,8 cm'],
  ['Średnica z nóżkami', '78,2 cm'],
  ['Głębokość (od ściany do przodu kamer)', '33,2 cm'],
];
// Wymiary i montaż konsoli (strony konsoli i pełnego zestawu, FAQ). Zmierzone na modelu 3D.
export const CONSOLE_SPECS = [
  ['Wymiary (szer. × wys. × gł.)', '23,3 × 43,7 × 4 cm'],
  ['Montaż na ścianie', '2 wkręty M4, rozstaw 20,1 cm'],
  ['Montaż na uchwycie', 'VESA 100 (śruby M4)'],
];
export const CONSOLE_MOUNT_NOTE = 'Konsolę zawieszasz na dwóch wkrętach M4 wkręconych w ścianę: z tyłu obudowy są dwa otwory typu „dziurka od klucza”, w które wchodzą łby wkrętów (średnica łba do 7 mm). Wkręty wkręcasz poziomo, 20,1 cm od siebie; wypadają 18,4 cm nad dolną krawędzią konsoli. Druga opcja to dowolny uchwyt VESA 100 (cztery śruby M4), np. ramię albo stojak.';
// Ten plik czyta też serwer przy tworzeniu płatności, więc ceny z przeglądarki nie mają znaczenia.
export const PRODUCTS = [
  {
    id: 'pelny-zestaw',
    specs: 'ring',
    name: 'Pełny zestaw Darthub',
    seoTitle: 'Zestaw do automatycznego liczenia punktów – ring z LED i konsola z ekranem',
    short: 'Ring detekcyjny + konsola. Wszystko, czego potrzebujesz do automatycznego liczenia punktów.',
    badge: 'Najczęściej wybierany',
    images: ['/img/zestaw.jpg', '/img/zestaw-2.jpg', '/img/konsola.jpg', '/img/ring-kamera.jpg'],
    // Film w galerii (pętla, cały film po dotknięciu). miejsce = którym elementem galerii jest (0 = pierwszy).
    film: { petla: '/video/petla-film.mp4', opis: 'film o zestawie Darthub', miejsce: 0 },
    // Zdjęcia z telewizorem: tylko w galerii na stronie, nie w danych dla Google (telewizora nie ma w zestawie).
    tvImages: ['/img/tv/salon-kwadrat.webp', '/img/tv/nad-kwadrat.webp', '/img/tv/obok-kwadrat.webp'],
    variants: [
      { id: 'zwykla', name: 'z konsolą standardową', hint: 'Sterujesz małą klawiaturą z zestawu', price: 139900, ...STD('dotykowa') },
      { id: 'dotykowa', name: 'z konsolą dotykową', hint: 'Sterujesz palcem na ekranie', price: 199900, recommended: true },
      { id: 'zwykla-tarcza', name: 'z konsolą standardową + tarcza Blade 6, lotki i opona', hint: 'Całe stanowisko, sterowanie klawiaturą', price: 209900, ...STD('dotykowa-tarcza') },
      { id: 'dotykowa-tarcza', name: 'z konsolą dotykową + tarcza Blade 6, lotki i opona', hint: 'Całe stanowisko, sterowanie palcem na ekranie', price: 269900, recommended: true },
    ],
    features: [
      'Ring z 3 kamerami – automatyczne rozpoznawanie rzutów',
      'Oświetlenie LED tarczy z osobnym zasilaniem',
      'Konsola z pionowym ekranem w trybie kiosk – podłączasz i grasz',
      'Prosta obsługa – konsola prowadzi krok po kroku od pierwszego uruchomienia',
      'Projektowane, drukowane w 3D i składane w Polsce',
      'Kilkanaście gier i treningów: X01, Cricket, Shanghai, Killer, trener zakończeń i inne',
      'Wynik także na Twoim telewizorze: otwierasz darthubpl.com/tv i przepisujesz kod (telewizor z przeglądarką i internetem)',
      'Automatyczne aktualizacje przez Wi-Fi – nowe gry i funkcje za darmo',
      'Bez konta, logowania i abonamentu',
      'Wybierz wersję konsoli: standardową lub dotykową',
      'Opcjonalnie z tarczą Winmau Blade 6, lotkami i oponą – kompletne stanowisko w jednej paczce (100 zł taniej niż osobno)',
    ],
    inBox: ['Ring detekcyjny z 3 kamerami', 'Konsola Darthub (wybrana wersja)', 'Okablowanie i elementy montażowe', 'W wersji z tarczą: tarcza Winmau Blade 6, opona i komplet lotek'],
    description:
      'Kompletny system do automatycznego liczenia punktów w darta. Ring z trzema kamerami rozpoznaje każdy rzut, a konsola Darthub pokazuje wynik i prowadzi grę. Zawieszasz, podłączasz i grasz – bez kartki, bez liczenia w pamięci. Konsola ma kilkanaście gier i treningów, statystyki każdego gracza i sama pobiera aktualizacje przez Wi-Fi, więc z czasem dostajesz nowe funkcje za darmo.',
  },
  {
    id: 'ring-detekcyjny',
    specs: 'ring',
    name: 'Ring detekcyjny',
    seoTitle: 'Ring detekcyjny z oświetleniem LED do darta',
    short: 'Ring z 3 kamerami i oświetleniem LED do własnego komputera. Sam sprzęt, bez oprogramowania.',
    badge: 'Do własnego komputera',
    images: ['/img/ring.jpg', '/img/ring-kamera.jpg', '/img/ring-czesci.jpg'],
    film: { petla: '/video/petla-montaz.mp4', film: '/video/montaz-ringu.mp4', opis: 'film ze składania ringu', etykieta: 'Film z montażu', miejsce: 1 },
    variants: [{ id: 'standard', name: '', price: 49900 }],
    features: [
      '3 kamery – rozpoznawanie rzutów z każdej strony tarczy',
      'Podłączasz do własnego komputera (3 wolne porty USB)',
      'Sam sprzęt, bez oprogramowania – oprogramowanie Darthub jest tylko na konsoli',
      'Kompatybilny z programami takimi jak Autodarts',
      'Oświetlenie LED z niezależnym zasilaniem',
      'Montaż na standardowej tarczy sizalowej',
      'Projektowane, drukowane w 3D i składane w Polsce',
    ],
    inBox: ['Ring detekcyjny z 3 kamerami', 'Okablowanie', 'Elementy montażowe'],
    description:
      'Ring detekcyjny z trzema kamerami i oświetleniem LED, który montujesz wokół tarczy. To sam sprzęt, bez oprogramowania: podłączasz go do własnego komputera i używasz z własnym programem do liczenia punktów. Jest kompatybilny z programami takimi jak Autodarts. Oprogramowanie Darthub działa tylko na konsoli Darthub, więc jeśli chcesz gotowe stanowisko bez komputera, wybierz pełny zestaw.',
  },
  {
    id: 'konsola',
    name: 'Konsola Darthub',
    seoTitle: 'Konsola do darta z pionowym ekranem (tryb kiosk)',
    short: 'Ekran z głośnikiem do prowadzenia gry. Wersja standardowa lub dotykowa.',
    badge: '',
    images: ['/img/konsola.jpg', '/img/konsola-bok.jpg', '/img/konsola-tyl.jpg', '/img/konsola-zwykla.jpg'],
    film: { petla: '/video/petla-film.mp4', opis: 'film o konsoli i zestawie Darthub', miejsce: 0 },
    // Zdjęcia z telewizorem: tylko w galerii na stronie, nie w danych dla Google (telewizora nie ma w zestawie).
    tvImages: ['/img/tv/obok-kwadrat.webp', '/img/tv/nad-kwadrat.webp', '/img/tv/salon-kwadrat.webp'],
    variants: [
      { id: 'zwykla', name: 'standardowa', hint: 'Sterujesz małą klawiaturą z zestawu', price: 89900, ...STD('dotykowa') },
      { id: 'dotykowa', name: 'dotykowa', hint: 'Sterujesz palcem na ekranie', price: 150000, recommended: true },
    ],
    features: [
      'Duży pionowy ekran – wynik widoczny z linii rzutu',
      'Własne oprogramowanie Darthub w trybie kiosk – włączasz do gniazdka i grasz',
      'Prosta obsługa – konsola prowadzi krok po kroku od pierwszego uruchomienia',
      'Projektowane, drukowane w 3D i składane w Polsce',
      'Kilkanaście gier i treningów, gra z botem, statystyki i postępy każdego gracza',
      'Wynik także na Twoim telewizorze: otwierasz darthubpl.com/tv i przepisujesz kod (telewizor z przeglądarką i internetem)',
      'Automatyczne aktualizacje przez Wi-Fi – nowe gry i funkcje za darmo',
      'Bez konta, logowania i abonamentu',
      'Wygląd jasny lub ciemny, język polski i angielski',
      'Bez wentylatorów – obudowa bez aktywnego chłodzenia, zero szumu',
      'Wbudowany głośnik',
      'Wersja standardowa (sterowanie klawiaturą) lub dotykowa',
      'Montaż na ścianie na dwóch wkrętach albo na uchwycie VESA 100',
    ],
    inBox: ['Konsola Darthub (wybrana wersja)', 'Zasilacz', 'Elementy montażowe'],
    description:
      'Konsola Darthub to ekran, który wisi obok tarczy i prowadzi całą grę: pokazuje wynik, podpowiada zakończenia i ogłasza punkty przez głośnik. Ma kilkanaście gier i treningów, zapisuje statystyki graczy i sama pobiera aktualizacje przez Wi-Fi. Wybierz wersję standardową albo dotykową, którą obsługujesz palcem prosto z linii rzutu.',
  },
  {
    id: 'tarcza-blade-6',
    name: 'Tarcza Winmau Blade 6 + opona + lotki',
    seoTitle: 'Tarcza do darta Winmau Blade 6 z oponą i lotkami – zestaw startowy',
    short: 'Profesjonalna tarcza sizalowa Winmau Blade 6 z ochronną oponą i kompletem lotek. Gotowa pod ring Darthub.',
    badge: 'Zestaw startowy',
    brand: 'Winmau',
    images: ['/img/tarcza-blade6.jpg'],
    variants: [{ id: 'standard', name: '', price: 80000 }],
    features: [
      'Winmau Blade 6 – turniejowa tarcza sizalowa',
      'Opona (surround) chroniąca ścianę przed chybionymi rzutami',
      '6 lotek stalowych + zapasowe piórka i shafty',
      'Pasuje do ringu detekcyjnego Darthub',
    ],
    inBox: ['Tarcza Winmau Blade 6', 'Opona na tarczę (4 elementy)', '6 lotek stalowych', 'Zapasowe piórka, shafty i akcesoria', 'Elementy montażowe'],
    description:
      'Wszystko, czego potrzebujesz, żeby zacząć grać: turniejowa tarcza Winmau Blade 6, opona chroniąca ścianę i komplet lotek. Tarcza pasuje do ringu detekcyjnego Darthub, więc możesz zamówić ją razem z ringiem albo pełnym zestawem i mieć całe stanowisko w jednej paczce.',
  },
];

// Akcesoria do sekcji „Uzupełnij swoje stanowisko”.
// Gdy price = null, przycisk „Zapytaj o cenę” prowadzi do /kontakt. Gdy dodasz cenę, można je kupić od razu.
export const ACCESSORIES = [
  { id: 'stojak-na-lotki', name: 'Stojak na lotki', short: 'Porządek przy tarczy – lotki zawsze pod ręką.', images: [], variants: [{ id: 'standard', name: '', price: null }] }, // TODO: cena + zdjęcie
  { id: 'adapter-stojaka', name: 'Adapter do stojaka', short: 'Montaż ringu i konsoli na stojaku wolnostojącym.', images: [], variants: [{ id: 'standard', name: '', price: null }] }, // TODO: cena + zdjęcie
  { id: 'zestaw-prezentowy', name: 'Zestaw prezentowy', short: 'Gotowy pomysł na prezent dla gracza.', images: [], variants: [{ id: 'standard', name: '', price: null }] }, // TODO: cena + zdjęcie
];
// Produkty widoczne tylko na liście w /sklep: mają własną stronę i działają w koszyku/Stripe,
// ale nie ma ich na stronie głównej ani w „Zobacz też” na stronach innych produktów.
export const SHOP_ONLY_PRODUCTS = [
  {
    id: 'wersja-diy',
    specs: 'ring',
    name: 'Wersja DIY – stelaż ringu',
    seoTitle: 'Wersja DIY – stelaż ringu ze śrubami i insertami',
    short: 'Sam stelaż ringu ze śrubami i insertami gwintowanymi – dla tych, którzy chcą zbudować resztę po swojemu.',
    badge: 'Dla majsterkowiczów',
    images: ['/img/ring-diy.jpg'],
    variants: [{ id: 'standard', name: '', price: 21900 }],
    features: [
      'Stelaż ringu Darthub – ta sama konstrukcja co w gotowym ringu',
      'Komplet śrub i insertów gwintowanych do złożenia',
      'Bez kamer, elektroniki i oświetlenia LED – elementy dobierasz sam',
      'Dla osób, które chcą zbudować system po swojemu',
    ],
    inBox: ['Stelaż ringu', 'Śruby', 'Inserty gwintowane'],
    description:
      'Wersja DIY to sam stelaż ringu Darthub razem ze śrubami i insertami gwintowanymi. W zestawie nie ma kamer, elektroniki ani oświetlenia LED – to propozycja dla osób, które chcą samodzielnie dobrać i zamontować resztę elementów. Jeśli wolisz gotowe rozwiązanie, wybierz ring detekcyjny albo pełny zestaw.',
  },
];
// Produkty ukryte: działają w koszyku i Stripe, ale nie ma ich w sklepie, na liście ani w mapie strony.
// Strona tylko z bezpośredniego linku, z noindex.
export const HIDDEN_PRODUCTS = [
  {
    id: 'test-platnosci',
    name: 'Test płatności',
    seoTitle: 'Test płatności',
    short: 'Produkt techniczny do testowania płatności. Nie wysyłamy go.',
    badge: '',
    images: ['/img/logo.jpg'],
    variants: [{ id: 'standard', name: '', price: 200 }],
    features: ['Produkt techniczny do sprawdzenia płatności'],
    inBox: ['Nic – to tylko test płatności'],
    description: 'Produkt techniczny do sprawdzenia płatności. Zamówienie zostanie zwrócone.',
  },
];
const ALL = [...PRODUCTS, ...SHOP_ONLY_PRODUCTS, ...HIDDEN_PRODUCTS, ...ACCESSORIES];

export const findProduct = (id) => ALL.find((p) => p.id === id);
export const findVariant = (p, v) => p?.variants.find((x) => x.id === v);
// hint = jedno zdanie pod nazwą wersji na stronie produktu (dla kogoś, kto nie zna różnicy).
// recommended: true = wersja polecana (dotykowa): zaznaczona od razu na stronie produktu, z plakietką „Polecana”.
// Czy wariant można teraz kupić (ma cenę i nie jest chwilowo niedostępny).
export const isBuyable = (v) => Number.isInteger(v?.price) && !v.unavailable;
// Krótka etykieta przy wersji i przy cenie „od”, gdy najtańsza wersja jest chwilowo niedostępna.
export const UNAVAILABLE_TAG = 'Chwilowo niedostępna';
export const fromUnavailable = (p) => { const vs = p.variants.filter((v) => Number.isInteger(v.price)); const min = Math.min(...vs.map((v) => v.price)); return vs.length > 1 && vs.some((v) => v.unavailable && v.price === min); };
export const UNAVAILABLE_MSG = 'Konsola standardowa jest chwilowo niedostępna. Wersja dotykowa jest dostępna od ręki – zamień ją w koszyku albo zadzwoń lub napisz, a ustalimy termin.';
export const formatPrice = (grosze) =>
  (grosze / 100).toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/,00$/, '') + ' zł';

// ── Promocja czasowa ─────────────────────────────────────────────────────────────────────────────────────────
// Ceny promocyjne (w groszach) dla wybranych wariantów, ważne od `start` do `end` (czas polski). Poza tym oknem
// strona sama wraca do zwykłych cen (skrypt w przeglądarce), a serwer liczy zwykłe ceny przy płatności.
// `on: false` = promocji nie ma nigdzie. Wysokość obniżki i daty ustala TYLKO właściciel.
// Prawo (dyrektywa Omnibus): przy obniżce pokazujemy najniższą cenę z 30 dni przed obniżką. Zwykłe ceny nie
// zmieniały się od startu sklepu (1.12.2026), więc to zwykła cena wariantu. Jeśli kiedyś obniżysz zwykłą cenę,
// wpisz w `lowest30` najniższą cenę z ostatnich 30 dni (klucz jak w `prices`).
// Kod twórcy (np. DARTOZA) NIE sumuje się z promocją: klient dostaje lepszą z dwóch cen (`kodStacks: true` = sumuje się).
export const PROMO = {
  on: true,
  name: 'Promocja świąteczna',
  banner: 'Promocja świąteczna: konsola dotykowa 100 zł taniej, też w zestawie',
  bannerShort: 'Konsola dotykowa −100 zł', // telefon: jeden wiersz
  start: '2026-12-19T00:00:00+01:00',
  end: '2026-12-31T23:59:59+01:00',
  kodStacks: false,
  prices: {
    'pelny-zestaw:dotykowa': 189900,
    'pelny-zestaw:dotykowa-tarcza': 259900,
    'konsola:dotykowa': 140000,
  },
  lowest30: {},
};
export const PROMO_START = Date.parse(PROMO.start);
export const PROMO_END = Date.parse(PROMO.end);
// Czy promocja trwa w chwili `now` (ms).
export const promoLive = (now = Date.now()) => PROMO.on && now >= PROMO_START && now <= PROMO_END;
// Cena promocyjna wariantu (bez względu na datę) albo null. Strona wyświetla ją, póki promocja nie minęła.
export const promoPrice = (p, v) => {
  const x = PROMO.on ? PROMO.prices[`${p?.id}:${v?.id}`] : null;
  return Number.isInteger(x) && Number.isInteger(v?.price) && x < v.price ? x : null;
};
// Najniższa cena z 30 dni przed obniżką (pokazywana przy cenie promocyjnej).
export const lowest30 = (p, v) => PROMO.lowest30[`${p?.id}:${v?.id}`] ?? v.price;
// Cena, którą klient płaci teraz (serwer, koszyk, statystyki).
export const priceNow = (p, v, now = Date.now()) => (promoLive(now) && promoPrice(p, v)) || v.price;
// Kod kwotowy (np. −100 zł): rabat schodzi raz z zamówienia, z jednej sztuki tej pozycji, na której daje najwięcej.
// Bez PROMO.kodStacks liczony od zwykłej ceny (klient dostaje lepszą z dwóch cen). Produkt nie droższy niż rabat odpada.
// items: [{ unit (cena teraz), price (zwykła) }], amt w groszach. Zwraca { i, unit, gain } albo null.
export const kodAmountPick = (items, amt, stacks = PROMO.kodStacks) => {
  let best = null;
  if (!(amt > 0)) return best;
  items.forEach((l, i) => {
    const base = stacks ? l.unit : l.price;
    const gain = l.unit - (base - amt);
    if (base > amt && gain > 0 && (!best || gain > best.gain)) best = { i, unit: base - amt, gain };
  });
  return best;
};
// Czy strona w ogóle ma pokazywać promocję (zbudowana przed jej końcem).
export const promoShown = (now = Date.now()) => PROMO.on && now <= PROMO_END && Object.keys(PROMO.prices).length > 0;
