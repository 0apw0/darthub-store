// Dane sklepu – zmień tutaj, a zmieni się w całej stronie.
export const SITE = {
  name: 'Darthub',
  owner: 'Paweł Jańczyk',
  companyName: 'DartHub Paweł Jańczyk', // pełna nazwa firmy z CEIDG
  address: 'ul. Zadole 44a/80, 40-719 Katowice',
  nip: '6343079470',
  regon: '546268895',
  email: 'sklepdarthub@gmail.com',
  phone: '+48 515 275 780',
  // Link do filmu YouTube z instrukcją montażu. Pusty = strona i linki ukryte.
  installVideo: '/video/montaz-ringu.mp4', // plik w public/video (animacja montażu) albo link do YouTube; poprzedni film: https://youtu.be/_hs8Tb-fKso
  // Krótkie pionowe wideo (15–20 s, MP4 do 25 MB) do kart produktów, np. '/video/rzut.mp4'
  // (plik wrzuć do public/video/). Pusty = sekcja ukryta.
  proofVideo: '',
  googleReviewsUrl: 'https://maps.app.goo.gl/2eoCKVs4TyumBHQW9',
};

// Profile w social mediach – pusty adres = link ukryty w stopce.
// `linki` = opis na stronie /linki (bez niego profil jest tylko w stopce). Pierwszy z listy jest tam wyróżniony.
// Po zmianie adresu Facebooka, Instagrama albo wizytówki Google popraw też krótkie adresy w public/_redirects (/fb, /ig, /opinie).
export const SOCIAL = [
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61597681513962', linki: 'Nowości, filmy z gry i promocje. Tu jesteśmy najczęściej.', cta: 'Obserwuj na Facebooku' },
  { name: 'Instagram', url: 'https://www.instagram.com/darthubpolska/', linki: 'Zdjęcia i krótkie filmy z zestawów.', cta: 'Zobacz Instagram' },
  { name: 'YouTube', url: 'https://www.youtube.com/@darthubpl', linki: 'Filmy z montażu i z gry.', cta: 'Zobacz YouTube' },
  { name: 'TikTok', url: '' }, // TODO: https://www.tiktok.com/@darthubpl po dokończeniu w aplikacji
  { name: 'X', url: 'https://x.com/darthubpl' },
  { name: 'Pinterest', url: 'https://www.pinterest.com/darthubpl/' },
];

export const SHIPPING = {
  paczkomat: { label: 'InPost Paczkomat', price: 2000, days: [1, 5] },
  kurier: { label: 'Kurier InPost', price: 2000, days: [1, 5] },
};

// Komunikat podatkowy – JDG ze zwolnieniem z VAT. Nie używamy „netto” ani „+23% VAT”.
// Skuteczność liczenia z telemetrii konsoli klienta (14–19.12.2026). Liczymy jako błąd każdą lotkę,
// którą gracz poprawił („Popraw lotkę”) albo dopisał ręcznie: 15 z ok. 3190.
export const ACCURACY = {
  pct: '99,5%',
  short: '99,5% rzutów policzonych bez żadnej poprawki',
  source: 'Dane z konsoli naszego klienta: ok. 3200 rzutów w 6 dni grania (14–19.12.2026). Jako błąd liczymy każdą lotkę, którą gracz poprawił albo dopisał ręcznie.',
};
export const VAT_NOTE = 'Cena całkowita. Wystawiam fakturę (zwolnienie z VAT).';

// Pakiety B2B na /dla-firm. price w złotych (np. 2499) albo null = „Wycena indywidualna”.
export const B2B_PACKAGES = [
  {
    id: 'start',
    name: 'Pakiet Start',
    seats: '1 stanowisko',
    price: null, // TODO: cena pakietu Start
    items: ['Tarcza sizalowa', 'Ring detekcyjny z osobno zasilanym oświetleniem LED', 'Konsola z pionowym ekranem (tryb kiosk)', 'Uchwyt ścienny lub wolnostojący stojak'],
  },
  {
    id: 'pub',
    name: 'Pakiet Pub / Strefa Rozrywki',
    seats: '2 stanowiska',
    price: null, // TODO: cena pakietu Pub
    featured: true,
    items: ['Kompletne wyposażenie 2 stanowisk', 'Tarcze, ringi z LED, konsole', 'Uchwyty ścienne lub stojaki', 'Zestaw uchwytów na lotki'],
  },
  {
    id: 'hotel',
    name: 'Pakiet Hotel / Klub',
    seats: '4+ stanowisk',
    price: null, // zostaw null – wycena indywidualna
    items: ['Dowolna liczba stanowisk', 'Personalizacja kolorów i logo lokalu', 'Pomoc przy uruchomieniu na miejscu', 'Bezpośrednie wsparcie techniczne'],
  },
];

// Google Analytics 4 – identyfikator pomiaru (publiczny, np. 'G-ABC123XYZ').
// Pusty = brak Google Analytics i brak banera cookies.
// Opcjonalnie w Cloudflare (Variables and secrets) zmienna GA_API_SECRET:
// wtedy zakup liczy serwer po potwierdzeniu płatności przez Stripe.
export const GA_ID = 'G-EHLB6G04P2';

// Google Ads – identyfikator konta konwersji (publiczny, np. 'AW-123456789') i etykiety konwersji z Google Ads
// (Cele → Konwersje → konwersja → Skonfiguruj tag → „Etykieta konwersji”). Pusty = strona nie wysyła nic do Google Ads.
// Działa tylko po zgodzie z banera cookies (baner wspomina wtedy o pomiarze reklam). Zamiast etykiet można też w Google
// Ads zaimportować zdarzenia GA4 (purchase, generate_lead) – wtedy ADS_ID zostaje puste.
export const ADS_ID = 'AW-18656080149';
export const ADS_LABELS = { purchase: 'afbDCMW8wdQdEJXi9L9F', lead: '1eXnCMi8wdQdEJXi9L9F' };

// PayU (BLIK, szybkie przelewy, karty, Apple/Google Pay). false = na stronie produkcyjnej PayU jest ukryte,
// nawet jeśli klucze są już w Cloudflare (konto PayU czeka na aktywację). Sandbox (PAYU_SANDBOX=1) działa zawsze.
// Po aktywacji konta zmień na true – pokażą się opcja w koszyku i teksty o BLIK.
export const PAYU_LIVE = false;
// Link testowy /koszyk?payu=test (PayU tylko dla właściciela). false = PayU całkowicie wyłączone na stronie produkcyjnej,
// także w regulaminie i polityce prywatności. Włącz na czas testu po zakończeniu weryfikacji konta w PayU.
export const PAYU_TEST = true;
// Czy wspominać PayU na stronach prawnych (regulamin, polityka prywatności).
export const PAYU_ON_SITE = PAYU_LIVE || PAYU_TEST;
