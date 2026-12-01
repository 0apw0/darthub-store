// Ceny w groszach (49900 = 499,00 zł).
// Ten plik czyta też serwer przy tworzeniu płatności, więc ceny z przeglądarki nie mają znaczenia.
export const PRODUCTS = [
  {
    id: 'pelny-zestaw',
    name: 'Pełny zestaw Darthub',
    seoTitle: 'Zestaw do automatycznego liczenia punktów – ring z LED i konsola z ekranem',
    short: 'Ring detekcyjny + konsola. Wszystko, czego potrzebujesz do automatycznego liczenia punktów.',
    badge: 'Najczęściej wybierany',
    images: ['/img/zestaw.jpg', '/img/ring.jpg', '/img/konsola.jpg', '/img/konsola-dotykowa.jpg'],
    variants: [
      { id: 'zwykla', name: 'z konsolą standardową', price: 139900 },
      { id: 'dotykowa', name: 'z konsolą dotykową', price: 199900 },
      { id: 'zwykla-tarcza', name: 'z konsolą standardową + tarcza Blade 6, lotki i opona', price: 209900 },
      { id: 'dotykowa-tarcza', name: 'z konsolą dotykową + tarcza Blade 6, lotki i opona', price: 269900 },
    ],
    features: [
      'Ring z 3 kamerami – automatyczne rozpoznawanie rzutów',
      'Oświetlenie LED tarczy z osobnym zasilaniem',
      'Konsola z pionowym ekranem w trybie kiosk – podłączasz i grasz',
      'Gotowy do gry po podłączeniu',
      'Wybierz wersję konsoli: standardową lub dotykową',
      'Opcjonalnie z tarczą Winmau Blade 6, lotkami i oponą – kompletne stanowisko w jednej paczce (100 zł taniej niż osobno)',
    ],
    inBox: ['Ring detekcyjny z 3 kamerami', 'Konsola Darthub (wybrana wersja)', 'Okablowanie i elementy montażowe', 'W wersji z tarczą: tarcza Winmau Blade 6, opona i komplet lotek'],
    description:
      'Kompletny system do automatycznego liczenia punktów w darta. Ring z trzema kamerami rozpoznaje każdy rzut, a konsola Darthub pokazuje wynik i prowadzi grę. Zawieszasz, podłączasz i grasz – bez kartki, bez liczenia w pamięci.',
  },
  {
    id: 'ring-detekcyjny',
    name: 'Ring detekcyjny',
    seoTitle: 'Ring detekcyjny z oświetleniem LED do darta',
    short: 'Ring z 3 kamerami i oświetleniem LED – serce systemu automatycznego liczenia punktów Darthub.',
    badge: 'Oprogramowanie Darthub',
    images: ['/img/ring.jpg', '/img/ring-laptop.jpg', '/img/klienci/7.jpg'],
    variants: [{ id: 'standard', name: '', price: 49900 }],
    features: [
      '3 kamery – rozpoznawanie rzutów z każdej strony tarczy',
      'Podłączasz do własnego komputera',
      'Działa z oprogramowaniem Darthub',
      'Kompatybilny z programami takimi jak Autodarts',
      'Oświetlenie LED z niezależnym zasilaniem',
      'Montaż na standardowej tarczy sizalowej',
    ],
    inBox: ['Ring detekcyjny z 3 kamerami', 'Okablowanie', 'Elementy montażowe'],
    description:
      'Ring detekcyjny z trzema kamerami i oświetleniem LED, który montujesz wokół tarczy. Podłączasz go do własnego komputera i działa z oprogramowaniem Darthub – automatyczne liczenie punktów, podpowiedzi zakończeń i statystyki. Jest też kompatybilny z programami takimi jak Autodarts.',
  },
  {
    id: 'konsola',
    name: 'Konsola Darthub',
    seoTitle: 'Konsola do darta z pionowym ekranem (tryb kiosk)',
    short: 'Ekran z głośnikiem do prowadzenia gry. Wersja standardowa lub dotykowa.',
    badge: '',
    images: ['/img/konsola.jpg', '/img/konsola-dotykowa.jpg', '/img/konsola-zwykla.jpg', '/img/konsola-gra.jpg'],
    variants: [
      { id: 'zwykla', name: 'standardowa', price: 89900 },
      { id: 'dotykowa', name: 'dotykowa', price: 150000 },
    ],
    features: [
      'Duży pionowy ekran – wynik widoczny z linii rzutu',
      'Własne oprogramowanie Darthub w trybie kiosk – włączasz do gniazdka i grasz',
      'Bez wentylatorów – obudowa bez aktywnego chłodzenia, zero szumu',
      'Wbudowany głośnik',
      'Wersja standardowa (sterowanie klawiaturą) lub dotykowa',
      'Montaż na ścianie obok tarczy',
    ],
    inBox: ['Konsola Darthub (wybrana wersja)', 'Zasilacz', 'Elementy montażowe'],
    description:
      'Konsola Darthub to ekran, który wisi obok tarczy i prowadzi całą grę: pokazuje wynik, podpowiada zakończenia i ogłasza punkty przez głośnik. Wybierz wersję standardową albo dotykową, którą obsługujesz palcem prosto z linii rzutu.',
  },
  {
    id: 'tarcza-blade-6',
    name: 'Tarcza Winmau Blade 6 + opona + lotki',
    seoTitle: 'Tarcza do darta Winmau Blade 6 z oponą i lotkami – zestaw startowy',
    short: 'Profesjonalna tarcza sizalowa Winmau Blade 6 z ochronną oponą i kompletem lotek. Gotowa pod ring Darthub.',
    badge: 'Zestaw startowy',
    brand: 'Winmau',
    images: ['/img/tarcza-blade6.svg'], // TODO: prawdziwe zdjęcie zestawu
    variants: [{ id: 'standard', name: '', price: 80000 }],
    features: [
      'Winmau Blade 6 – turniejowa tarcza sizalowa',
      'Opona (surround) chroniąca ścianę przed chybionymi rzutami',
      'Komplet lotek stalowych w zestawie',
      'Pasuje do ringu detekcyjnego Darthub',
    ],
    inBox: ['Tarcza Winmau Blade 6', 'Opona na tarczę', 'Komplet lotek', 'Elementy montażowe'],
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
// Ukryty produkt do testu płatności na żywo (2 zł, 2026-12-01). Strona: /test-zamowienia (noindex). Usuń po teście.
export const HIDDEN = [
  { id: 'test-zamowienia', name: 'Zamówienie testowe', short: 'Test płatności', images: [], variants: [{ id: 'standard', name: '', price: 200 }] },
];
const ALL = [...PRODUCTS, ...ACCESSORIES, ...HIDDEN];

export const findProduct = (id) => ALL.find((p) => p.id === id);
export const findVariant = (p, v) => p?.variants.find((x) => x.id === v);
export const formatPrice = (grosze) =>
  (grosze / 100).toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/,00$/, '') + ' zł';
