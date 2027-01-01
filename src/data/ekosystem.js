// Ekosystem Darthub: konsola + telewizor + telefon + panel klubu.
// Używane na /ekosystem, /zaloguj, stronie głównej i /dla-firm.
// Zasada (docs/DECYZJE.md): bez etykiety piszemy tylko o tym, co klienci naprawdę mają.
// `soon: true` = funkcja jest w nowej wersji konsoli, której klienci jeszcze nie dostali: strona pokazuje „Wkrótce”.
// Gdy właściciel potwierdzi, że wersja jest u klientów, usuń `soon` w jednym miejscu.

// Adresy aplikacji. Obsługuje je Worker konsoli (nie ten sklep): nie twórz stron pod /klub, /gra, /tv ani /panel.
export const APPS = {
  klub: '/klub/',
  klubPokaz: '/klub/?demo=1',
  pilot: '/gra/',
  tv: '/tv',
};

// Prawdziwe widoki strony darthubpl.com/tv w kilku grach (public/img/tv-ekran/<id>.webp, 1280x720).
// Źródło: pliki projektu konsoli, telefon-tv-dopracowanie/widoki-tv/gry-1920/. Podmieniaj pod tymi samymi nazwami.
export const TV_GRY = [
  { id: 'x01', name: '501', cap: 'Duży wynik rzucającego, lotki na tarczy i reszta graczy pod spodem.', alt: 'Ekran telewizora Darthub w grze 501: tarcza z lotkami, wynik 141 rzucającej Ani i wyniki trzech pozostałych graczy' },
  { id: 'cricket', name: 'Cricket', cap: 'Zamknięte pola widać od razu na tarczy i w tabeli.', alt: 'Ekran telewizora Darthub w grze Cricket: tarcza z zamkniętymi polami i tabela trafień dwóch graczy' },
  { id: 'dookola', name: 'Dookoła tarczy', cap: 'Telewizor podświetla pole, w które teraz celujesz.', alt: 'Ekran telewizora Darthub w grze Dookoła tarczy: podświetlone pole 8 i postęp trzech graczy' },
  { id: 'killer', name: 'Killer', cap: 'Twoje pole, Twoje życia i kto jeszcze został w grze.', alt: 'Ekran telewizora Darthub w grze Killer: cel D14, liczba żyć i pozostali gracze' },
  { id: 'bobs27', name: "Bob's 27", cap: 'Trening podwójnych: cel D9, punkty i runda.', alt: "Ekran telewizora Darthub w treningu Bob's 27: cel D9, 83 punkty, runda 9 z 21" },
];

// Dwa dodatkowe układy ekranu telewizora. Wybór układu ustawia konsola w nowej wersji: „Wkrótce”.
export const TV_UKLADY = [
  { id: 'x01', name: 'Tarcza i wynik', d: 'Ten układ mają wszystkie konsole.', alt: 'Układ telewizora „Tarcza i wynik”' },
  { id: 'uklad-wynik', name: 'Wielki wynik', d: 'Liczby czytelne z drugiego końca sali.', alt: 'Układ telewizora „Wielki wynik”: wynik 141 na cały ekran', soon: true },
  { id: 'uklad-tabela', name: 'Tabela graczy', d: 'Wszyscy gracze, średnie i wygrane partie.', alt: 'Układ telewizora „Tabela graczy”: czterech graczy ze średnimi i wynikami', soon: true },
];

// Rząd torów w lokalu (taśma telewizorów na /dla-firm).
export const TV_TORY = [
  ['x01', 'Tor 1 · 501'], ['cricket', 'Tor 2 · Cricket'], ['dookola', 'Tor 3 · Dookoła tarczy'], ['cricket-4', 'Tor 4 · Cricket w czterech'], ['killer', 'Tor 5 · Killer'], ['bobs27', "Tor 6 · Bob's 27"],
].map(([id, label]) => ({ src: `/img/tv-ekran/${id}.webp`, label, alt: `Ekran telewizora Darthub: ${label}` }));

// Urządzenia wokół konsoli (schemat na /ekosystem i skrót na stronie głównej).
export const DEVICES = [
  {
    id: 'telewizor',
    name: 'Telewizor',
    short: 'Wynik dla całego pokoju',
    title: 'Wynik na dużym ekranie',
    lead: 'Cały pokój albo cała sala widzi, kto rzuca i ile zostało. Telewizor może wisieć nad tarczą, obok niej albo stać w salonie.',
    how: ['Otwórz na telewizorze darthubpl.com/tv', 'Przepisz kod z telewizora na konsolę', 'Gotowe: wynik pojawia się w tej samej chwili co na konsoli'],
    need: 'Telewizor z przeglądarką i internet na telewizorze oraz konsoli. Bez kabla i bez aplikacji. Telewizor nie wchodzi w skład zestawu.',
    addr: 'darthubpl.com/tv',
    img: '/img/tv/obok-kwadrat.webp',
    wide: '/img/tv/obok.webp',
    alt: 'Stanowisko do darta: konsola, tarcza z ringiem i ekran z wynikiem obok tarczy',
    more: ['/oprogramowanie#telewizor', 'Więcej o telewizorze'],
  },
  {
    id: 'telefon',
    name: 'Telefon',
    short: 'Pilot do konsoli',
    title: 'Telefon jako pilot',
    lead: 'Wybierasz grę, dodajesz graczy i zmieniasz ustawienia z kanapy albo z linii rzutu. Wynik masz też w ręce.',
    how: ['Zeskanuj telefonem kod z ekranu konsoli', 'Zaloguj się adresem e-mail (kod przychodzi w wiadomości)', 'Sterujesz konsolą w przeglądarce telefonu'],
    need: 'Telefon z przeglądarką i internet na telefonie oraz konsoli. Niczego nie instalujesz.',
    addr: 'darthubpl.com/gra',
    img: '/img/konsola-ui/telefon-start.webp',
    phone: true,
    alt: 'Telefon połączony z konsolą Darthub: wybór gry i graczy',
    more: ['/oprogramowanie#telefon', 'Więcej o pilocie'],
  },
  {
    id: 'klub',
    name: 'Panel klubu',
    short: 'Cały lokal w telefonie',
    title: 'Panel klubu: wszystkie tarcze w jednym miejscu',
    lead: 'Dla pubów, klubów i hoteli. Na telefonie albo komputerze widzisz każdą konsolę na sali i zmieniasz ustawienia wszystkim naraz.',
    how: ['Otwórz darthubpl.com/klub i zaloguj się adresem e-mail', 'Dodaj konsolę kodem, który pokazuje ona obsłudze', 'Dodaj panel do ekranu telefonu: działa jak aplikacja'],
    need: 'Konsola w trybie dla lokali z internetem. Gra działa dalej także wtedy, gdy sieć zniknie.',
    addr: 'darthubpl.com/klub',
    img: '/img/klub/telefon-lista.webp',
    phone: true,
    alt: 'Panel DartHub Klub w telefonie: lista konsol lokalu i ich stan',
    more: ['/dla-firm#klub', 'Więcej o panelu klubu'],
  },
];

// Co potrafi panel klubu (lista na /dla-firm#klub i /ekosystem).
export const KLUB_FEATURES = [
  { t: 'Cała sala jednym kliknięciem', d: 'Głośność, jasność, język, jasny lub ciemny wygląd, PIN obsługi, ponowne uruchomienie gry albo konsoli.' },
  { t: 'Grupy konsol', d: 'Ułóż tarcze w grupy, np. „Sala główna” i „Piętro”, i zmieniaj każdą grupę osobno.' },
  { t: 'Gra ma pierwszeństwo', d: 'Zmiany, które uruchamiają grę ponownie, czekają, aż goście skończą mecz.' },
  { t: 'Działa jak aplikacja', d: 'Dodajesz panel do ekranu głównego telefonu i otwierasz go z ikony, na pełnym ekranie.' },
  { t: 'Konsola zostaje w klubie', d: 'Także po aktualizacji i resecie. Zmiana wysłana do konsoli bez sieci czeka, aż sieć wróci.' },
  { t: 'Tarcza na wynajem', d: 'Konsola czeka zablokowana z napisem „Podejdź do recepcji”. Odblokowujesz ją z panelu na 30 minut, godzinę albo dwie.', soon: true },
  { t: 'Nieczynna i godziny otwarcia', d: 'Zamykasz tarczę jednym kliknięciem albo ustawiasz godziny, w których można grać.', soon: true },
  { t: 'Raport lokalu', d: 'Ile gier dziennie, godziny szczytu, najmocniejszy dzień tygodnia i która tarcza pracuje najwięcej.', soon: true },
  { t: 'Turniej na kilku tarczach', d: 'Panel losuje drabinkę, wysyła mecze na wolne tarcze i sam zbiera wyniki.', soon: true, href: '/dla-firm#turniej' },
];

// Trzy sposoby, w jakie lokal zarabia na stanowisku (/dla-firm).
export const ZAROBEK = [
  { t: 'Goście zostają dłużej', d: 'Darmowa tarcza przy barze. Gra wciąga, więc stolik zamawia kolejną rundę zamiast wychodzić.', i: 'M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8zM6 2v2M10 2v2M14 2v2' },
  { t: 'Tor na godziny', d: 'Tarcza czeka zablokowana. Gość płaci przy barze, a Ty odblokowujesz ją z telefonu na wybrany czas.', i: 'M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', soon: true },
  { t: 'Turnieje i ligi', d: 'Stały wieczór z dartem zapełnia lokal w słabszy dzień. Konsola sama prowadzi drabinkę.', i: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3' },
];
