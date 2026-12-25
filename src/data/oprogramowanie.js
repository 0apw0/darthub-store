// Strona /oprogramowanie i sekcja „Oprogramowanie” na stronie głównej.
// Zrzuty ekranu konsoli leżą w public/img/konsola-ui/ (pionowe 720x1280, telewizor 1280x720).
// Zasady: piszemy tylko o tym, co konsola naprawdę ma. Nie obiecujemy gry online (docs/DECYZJE.md).
const IMG = '/img/konsola-ui/';
export const shot = (name) => `${IMG}${name}.webp`;

// Krótki film z działania interfejsu (MP4 w public/video/). Pusty = sekcja z filmem ukryta.
export const SOFTWARE_VIDEO = '/video/pokaz-ekrany.mp4';

// Skrót na stronę główną.
export const HIGHLIGHTS = [
  { t: '99,5% rzutów bez poprawki', d: 'U naszego klienta konsola policzyła ok. 3200 rzutów, a poprawić albo dopisać trzeba było tylko 15 lotek.' },
  { t: 'Aktualizacje same przez Wi-Fi', d: 'Konsola sama pobiera i instaluje nowe wersje. Nowe gry i dokładniejsze liczenie dostajesz za darmo.' },
  { t: 'Kilkanaście gier i treningów', d: 'X01, Cricket, Dookoła tarczy, Shanghai, Killer, Bob’s 27, trener zakończeń i inne. Także gra z botem.' },
  { t: 'Bez konta i abonamentu', d: 'Włączasz i grasz. Nie zakładasz konta, nie logujesz się i nic nie płacisz co miesiąc.' },
  { t: 'Statystyki i postępy', d: 'Średnia, skuteczność na double, rekordy i wykresy dla każdego gracza.' },
];

// Sekcje strony /oprogramowanie: tekst po jednej stronie, zrzuty po drugiej.
export const SECTIONS = [
  {
    id: 'gry',
    badge: 'Gry',
    title: 'Kilkanaście gier w jednej konsoli',
    lead: 'Wybierasz grę, dodajesz graczy i rzucasz. Zasady każdej gry są opisane jednym zdaniem na ekranie, więc nikt nie musi ich znać na pamięć.',
    points: [
      ['X01 (301, 501, 701)', 'double in, double out, legi, rzut o rozpoczęcie.'],
      ['Cricket i Dookoła tarczy', 'klasyki na wieczór ze znajomymi.'],
      ['Shanghai, Halve-It, Killer', 'gry imprezowe dla większej grupy.'],
      ['Gra z botem', 'przeciwnik zawsze pod ręką, gdy trenujesz sam.'],
    ],
    shots: [['start', 'Ekran startowy konsoli Darthub: wybór gry X01, Cricket albo Dookoła i zasady'], ['cricket', 'Cricket w trakcie gry z trzema graczami']],
  },
  {
    id: 'gra',
    badge: 'W trakcie gry',
    title: 'Wynik czytelny z linii rzutu',
    lead: 'Duże cyfry, podświetlony gracz, który teraz rzuca, i własny kolor dla każdego gracza. Lotki widzisz na tarczy na ekranie dokładnie tam, gdzie się wbiły.',
    points: [
      ['Popraw lotkę jednym dotknięciem', 'tarcza przybliża się na miejsce trafienia, wskazujesz właściwe pole i grasz dalej.'],
      ['Podpowiedzi zakończeń', 'konsola pokazuje, czym zamknąć lega.'],
      ['Cofnij', 'każdy rzut i każdą kolejkę można cofnąć.'],
      ['Tarcza albo klawiatura', 'wynik wpiszesz też ręcznie, kiedy chcesz.'],
    ],
    shots: [['gra-jasna', 'Gra 501 na konsoli Darthub: tarcza z lotkami i wyniki trzech graczy w różnych kolorach'], ['popraw-lotke', 'Poprawianie lotki: przybliżona tarcza i wybór właściwego pola']],
  },
  {
    id: 'trening',
    badge: 'Trening',
    title: 'Osiem trybów treningu',
    lead: 'Konsola to także trener. Ćwiczysz to, co naprawdę wygrywa legi, a wyniki zapisują się same.',
    points: [
      ['Trener checkoutów i Drabinka 121', 'zamknięcia z podpowiedzią celu.'],
      ['Trening double i Bob’s 27', 'pewna ręka na podwójnych.'],
      ['Na punkty i Skupienie', 'powtarzalność i celność.'],
      ['Rzuty swobodne', 'rzucasz dowolnie, a konsola liczy punkty i średnią.'],
    ],
    shots: [['trening', 'Lista trybów treningu na konsoli Darthub'], ['wiecej-gier', 'Lista dodatkowych gier: Na punkty, Shanghai, Bob’s 27, Halve-It, Killer']],
  },
  {
    id: 'statystyki',
    badge: 'Statystyki',
    title: 'Widzisz, że grasz coraz lepiej',
    lead: 'Każdy gracz ma swój profil. Konsola sama zapisuje gry i pokazuje, jak zmienia się Twoja forma.',
    points: [
      ['Średnia w czasie', 'wykres tydzień po tygodniu.'],
      ['Skuteczność na double', 'ile lotek naprawdę zamyka lega.'],
      ['Rekordy', 'najlepszy leg, najwyższa kolejka i zamknięcie, liczba 180.'],
      ['Historia gier', 'wracasz do każdej rozegranej partii.'],
    ],
    shots: [['postepy', 'Postępy gracza: średnia, skuteczność na double i wykres średniej w czasie'], ['rekordy', 'Rekordy gracza i najlepsze legi 501']],
  },
  {
    id: 'telefon',
    badge: 'Telefon',
    title: 'Telefon jako pilot do konsoli',
    lead: 'Łączysz telefon z konsolą kodem z jej ekranu i sterujesz nią z kanapy albo z linii rzutu. Wszystko działa w przeglądarce, niczego nie instalujesz.',
    points: [
      ['Wybór gry i graczy', 'ustawiasz zasady, dodajesz graczy albo bota i startujesz grę z telefonu.'],
      ['Wynik na żywo', 'telefon pokazuje to samo, co konsola: kto rzuca, ile zostało i jak padły lotki.'],
      ['Ustawienia konsoli', 'głośność, jasność ekranu, wygląd i język zmienisz bez podchodzenia do konsoli.'],
      ['Bez aplikacji', 'wystarczy przeglądarka w telefonie albo w komputerze.'],
    ],
    phone: true,
    shots: [['telefon-start', 'Telefon połączony z konsolą Darthub: wybór gry i graczy'], ['telefon-ustawienia', 'Ustawienia konsoli Darthub w telefonie: głośność, jasność i wygląd']],
  },
  {
    id: 'telewizor',
    badge: 'Telewizor',
    title: 'Wynik na dużym telewizorze',
    lead: 'Otwierasz na telewizorze darthubpl.com/tv, przepisujesz kod na konsolę i cały pokój widzi, kto rzuca i ile zostało.',
    points: [
      ['Czytelny z daleka', 'wielkie punkty, tarcza z wbitymi lotkami i wyniki pozostałych graczy.'],
      ['Twój telewizor wystarczy', 'potrzebuje przeglądarki i internetu. Niczego nie instalujesz.'],
      ['Bez kabla do konsoli', 'telewizor może wisieć obok tarczy, nad nią albo stać na szafce w salonie.'],
      ['Ta sama chwila co na konsoli', 'lotka trafia w tarczę i od razu widać ją na obu ekranach.'],
    ],
    // Zdjęcia poziome (public/img/tv/): [plik, opis]
    tv: [['obok', 'Stanowisko do darta: konsola, tarcza z ringiem i ekran z wynikiem zaraz obok tarczy'], ['nad', 'Stanowisko do darta: ekran z wynikiem zawieszony nad tarczą'], ['salon-szafka', 'Zestaw Darthub w salonie, telewizor z wynikiem stoi na szafce']],
    note: 'Wizualizacja produktu, obraz na ekranach to prawdziwy interfejs. Telewizor nie wchodzi w skład zestawu. Konsola też musi mieć internet.',
    shots: [],
  },
  {
    id: 'wyglad',
    badge: 'Po Twojemu',
    title: 'Pierwsze uruchomienie w kilka minut',
    lead: 'Kreator prowadzi krok po kroku: język, wygląd, internet i ustawienie kamer. Potem konsola po włączeniu od razu pokazuje wybór gry.',
    points: [
      ['Wygląd jasny, ciemny i kontrastowy', 'dopasujesz ekran do oświetlenia w pokoju.'],
      ['Wielkość tekstu i kolor akcentu', 'cztery rozmiary i osiem kolorów.'],
      ['Polski i angielski', 'przełączasz jednym przyciskiem.'],
      ['Kalibracja z podglądem', 'konsola sama dopasowuje siatkę do tarczy i pokazuje, co widzą kamery.'],
    ],
    shots: [['kreator', 'Kreator pierwszego uruchomienia: wybór języka i wyglądu'], ['wyglad', 'Ustawienia wyglądu: motyw, wielkość tekstu i kolor akcentu']],
  },
];

// Zalety rozwiązania (kafelki).
export const BENEFITS = [
  { t: 'Bez konta i logowania', d: 'Nie zakładasz konta i nie pamiętasz haseł. Goście po prostu wpisują imię i grają.' },
  { t: 'Bez abonamentu', d: 'Wszystkie gry, treningi, statystyki i aktualizacje są w cenie konsoli. Nic nie odblokowujesz za dopłatą.' },
  { t: 'Gra zawsze pod ręką', d: 'Liczenie punktów działa na samej konsoli, więc słaby zasięg Wi-Fi nie przerwie meczu. Internet służy do aktualizacji i pomocy.' },
  { t: 'Po polsku', d: 'Cały interfejs, pomoc i wsparcie są po polsku. Angielski włączasz jednym przyciskiem.' },
  { t: 'Konsola pilnuje się sama', d: 'Odłączona kamera wraca sama po podłączeniu, a konsola dba o miejsce na dysku. Gdy coś wymaga uwagi, mówi to jednym zdaniem.' },
  { t: 'Pomoc zdalna od twórcy', d: 'Gdy coś nie działa, możemy połączyć się z konsolą przez internet i pomóc bez odsyłania sprzętu.' },
];

// Dla pubów i klubów.
export const PUB = {
  title: 'W pubie konsola pracuje sama',
  lead: 'Tryb dla lokali jest zrobiony tak, żeby obsługa nie musiała nic robić: goście wybierają grę, a ustawienia są schowane za kodem PIN.',
  points: [
    ['Ranking dnia na ekranie spoczynku', 'najlepsza kolejka, najszybszy leg i najwyższe zamknięcie zachęcają kolejnych gości do gry.'],
    ['Turniej z drabinką', 'pucharowo albo każdy z każdym. Konsola losuje pary i prowadzi mecze.'],
    ['Ustawienia tylko dla obsługi', 'goście widzą grę, a Wi-Fi, kamery i system są za kodem PIN.'],
    ['Twoje logo, kolory i reklama', 'konsola wygląda jak Twój lokal i między grami pokazuje, co gość może zamówić.'],
  ],
  shots: [['ranking-dnia', 'Ekran spoczynku w pubie z rankingiem dnia'], ['turniej', 'Drabinka turnieju na konsoli Darthub']],
};

// „Twoje logo na konsoli” na /dla-firm. Lokale są wymyślone (przykłady), nie używamy prawdziwych marek.
export const LOGO_EXAMPLES = [
  ['logo-pod-lotka', 'Pub Pod Lotką', 'Konsola Darthub z przykładowym motywem pubu i reklamą happy hour na ekranie rankingu dnia'],
  ['logo-zielony-dwor', 'Hotel Zielony Dwór', 'Konsola Darthub z przykładowym motywem hotelu i reklamą restauracji na ekranie rankingu dnia'],
  ['logo-tarcza-180', 'Klub darta Tarcza 180', 'Konsola Darthub z przykładowym motywem klubu darta i reklamą ligi na ekranie rankingu dnia'],
];
