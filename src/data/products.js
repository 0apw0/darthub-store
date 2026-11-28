// Ceny w groszach (49900 = 499,00 zł).
// Ten plik czyta też serwer przy tworzeniu płatności, więc ceny z przeglądarki nie mają znaczenia.
export const PRODUCTS = [
  {
    id: 'pelny-zestaw',
    name: 'Pełny zestaw Darthub',
    seoTitle: 'Zestaw Autodarts – ring z LED i konsola z ekranem',
    short: 'Ring detekcyjny + konsola. Wszystko, czego potrzebujesz do automatycznego liczenia punktów.',
    badge: 'Najczęściej wybierany',
    images: ['/img/zestaw.jpg', '/img/ring.jpg', '/img/konsola.jpg', '/img/konsola-dotykowa.jpg'],
    variants: [
      { id: 'zwykla', name: 'z konsolą standardową', price: 139900 },
      { id: 'dotykowa', name: 'z konsolą dotykową', price: 199900 },
    ],
    features: [
      'Ring z 3 kamerami – automatyczne rozpoznawanie rzutów (Autodarts)',
      'Oświetlenie LED tarczy z osobnym zasilaniem',
      'Konsola z pionowym ekranem w trybie kiosk – podłączasz i grasz',
      'Gotowy do gry po podłączeniu',
      'Wybierz wersję konsoli: standardową lub dotykową',
    ],
    inBox: ['Ring detekcyjny z 3 kamerami', 'Konsola Darthub (wybrana wersja)', 'Okablowanie i elementy montażowe'],
    description:
      'Kompletny system do automatycznego liczenia punktów w darta. Ring z trzema kamerami rozpoznaje każdy rzut, a konsola Darthub pokazuje wynik i prowadzi grę. Zawieszasz, podłączasz i grasz – bez kartki, bez liczenia w pamięci.',
  },
  {
    id: 'ring-detekcyjny',
    name: 'Ring detekcyjny',
    seoTitle: 'Ring detekcyjny z oświetleniem LED do darta (Autodarts)',
    short: 'Ring z 3 kamerami do podłączenia do Twojego komputera. Współpracuje z Autodarts.',
    badge: 'Współpracuje z Autodarts',
    images: ['/img/ring.jpg', '/img/ring-laptop.jpg', '/img/klienci/7.jpg'],
    variants: [{ id: 'standard', name: '', price: 49900 }],
    features: [
      '3 kamery – rozpoznawanie rzutów z każdej strony tarczy',
      'Podłączasz do własnego komputera',
      'Współpracuje z Autodarts',
      'Oświetlenie LED z niezależnym zasilaniem',
      'Montaż na standardowej tarczy sizalowej',
    ],
    inBox: ['Ring detekcyjny z 3 kamerami', 'Okablowanie', 'Elementy montażowe'],
    description:
      'Ring detekcyjny z trzema kamerami, który montujesz wokół tarczy i podłączasz do swojego komputera. Współpracuje z Autodarts, więc od razu masz automatyczne liczenie punktów, statystyki i grę online.',
  },
  {
    id: 'konsola',
    name: 'Konsola Darthub',
    seoTitle: 'Konsola do darta z pionowym ekranem (Autodarts, tryb kiosk)',
    short: 'Ekran z głośnikiem do prowadzenia gry. Wersja standardowa lub dotykowa.',
    badge: '',
    images: ['/img/konsola.jpg', '/img/konsola-dotykowa.jpg', '/img/konsola-zwykla.jpg', '/img/konsola-gra.jpg'],
    variants: [
      { id: 'zwykla', name: 'standardowa', price: 89900 },
      { id: 'dotykowa', name: 'dotykowa', price: 150000 },
    ],
    features: [
      'Duży pionowy ekran – wynik widoczny z linii rzutu',
      'Tryb kiosk: włączasz do gniazdka i grasz (system Autodarts)',
      'Bez wentylatorów – obudowa bez aktywnego chłodzenia, zero szumu',
      'Wbudowany głośnik',
      'Wersja standardowa (sterowanie klawiaturą) lub dotykowa',
      'Montaż na ścianie obok tarczy',
    ],
    inBox: ['Konsola Darthub (wybrana wersja)', 'Zasilacz', 'Elementy montażowe'],
    description:
      'Konsola Darthub to ekran, który wisi obok tarczy i prowadzi całą grę: pokazuje wynik, podpowiada zakończenia i ogłasza punkty przez głośnik. Wybierz wersję standardową albo dotykową, którą obsługujesz palcem prosto z linii rzutu.',
  },
];

// Akcesoria do sekcji „Uzupełnij swoje stanowisko”.
// Gdy price = null, przycisk zmienia się w „Zapytaj o cenę”. Gdy dodasz cenę, można je kupić od razu.
export const ACCESSORIES = [
  { id: 'stojak-na-lotki', name: 'Stojak na lotki', short: 'Porządek przy tarczy – lotki zawsze pod ręką.', images: [], variants: [{ id: 'standard', name: '', price: null }] }, // TODO: cena + zdjęcie
  { id: 'adapter-stojaka', name: 'Adapter do stojaka', short: 'Montaż ringu i konsoli na stojaku wolnostojącym.', images: [], variants: [{ id: 'standard', name: '', price: null }] }, // TODO: cena + zdjęcie
  { id: 'zestaw-prezentowy', name: 'Zestaw prezentowy', short: 'Gotowy pomysł na prezent dla gracza.', images: [], variants: [{ id: 'standard', name: '', price: null }] }, // TODO: cena + zdjęcie
];
const ALL = [...PRODUCTS, ...ACCESSORIES];

export const findProduct = (id) => ALL.find((p) => p.id === id);
export const findVariant = (p, v) => p?.variants.find((x) => x.id === v);
export const formatPrice = (grosze) =>
  (grosze / 100).toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/,00$/, '') + ' zł';
