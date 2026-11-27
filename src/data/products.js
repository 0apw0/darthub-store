// Ceny w groszach (49900 = 499,00 zł).
// Ten plik czyta też serwer przy tworzeniu płatności, więc ceny z przeglądarki nie mają znaczenia.
export const PRODUCTS = [
  {
    id: 'pelny-zestaw',
    name: 'Pełny zestaw Darthub',
    short: 'Ring detekcyjny + konsola. Wszystko, czego potrzebujesz do automatycznego liczenia punktów.',
    badge: 'Najczęściej wybierany',
    images: ['/img/zestaw.jpg', '/img/ring.jpg', '/img/konsola.jpg', '/img/konsola-dotykowa.jpg'],
    variants: [
      { id: 'zwykla', name: 'z konsolą standardową', price: 139900 },
      { id: 'dotykowa', name: 'z konsolą dotykową', price: 199900 },
    ],
    features: [
      'Ring z 3 kamerami – automatyczne rozpoznawanie rzutów',
      'Konsola z ekranem i głośnikiem – wynik zawsze na widoku',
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
    short: 'Ring z 3 kamerami do podłączenia do Twojego komputera. Współpracuje z Autodarts.',
    badge: 'Współpracuje z Autodarts',
    images: ['/img/ring.jpg', '/img/ring-laptop.jpg', '/img/klienci/7.jpg'],
    variants: [{ id: 'standard', name: '', price: 49900 }],
    features: [
      '3 kamery – rozpoznawanie rzutów z każdej strony tarczy',
      'Podłączasz do własnego komputera',
      'Współpracuje z Autodarts',
      'Montaż na standardowej tarczy',
    ],
    inBox: ['Ring detekcyjny z 3 kamerami', 'Okablowanie', 'Elementy montażowe'],
    description:
      'Ring detekcyjny z trzema kamerami, który montujesz wokół tarczy i podłączasz do swojego komputera. Współpracuje z Autodarts, więc od razu masz automatyczne liczenie punktów, statystyki i grę online.',
  },
  {
    id: 'konsola',
    name: 'Konsola Darthub',
    short: 'Ekran z głośnikiem do prowadzenia gry. Wersja standardowa lub dotykowa.',
    badge: '',
    images: ['/img/konsola.jpg', '/img/konsola-dotykowa.jpg', '/img/konsola-zwykla.jpg', '/img/konsola-gra.jpg'],
    variants: [
      { id: 'zwykla', name: 'standardowa', price: 89900 },
      { id: 'dotykowa', name: 'dotykowa', price: 150000 },
    ],
    features: [
      'Duży pionowy ekran – wynik widoczny z linii rzutu',
      'Wbudowany głośnik',
      'Wersja standardowa (sterowanie klawiaturą) lub dotykowa',
      'Montaż na ścianie obok tarczy',
    ],
    inBox: ['Konsola Darthub (wybrana wersja)', 'Zasilacz', 'Elementy montażowe'],
    description:
      'Konsola Darthub to ekran, który wisi obok tarczy i prowadzi całą grę: pokazuje wynik, podpowiada zakończenia i ogłasza punkty przez głośnik. Wybierz wersję standardową albo dotykową, którą obsługujesz palcem prosto z linii rzutu.',
  },
];

export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const findVariant = (p, v) => p?.variants.find((x) => x.id === v);
export const formatPrice = (grosze) =>
  (grosze / 100).toLocaleString('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/,00$/, '') + ' zł';
