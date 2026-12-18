// Strona /aktualizacja – dane najnowszej aktualizacji konsoli. Zmień tutaj, a zmieni się na stronie.
//
// Dopóki `url` jest pusty:
//  - zamiast przycisku „Pobierz aktualizację” strona pokazuje „Aktualizacja pojawi się tu wkrótce”,
//  - strona ma noindex i nie ma jej w menu, stopce ani w sitemap.xml.
// Puste pola (sha256, changelog, pdf, zdjęcia, poprzednie wersje) są po prostu ukryte.
export const UPDATE = {
  label: '1.6', // oznaczenie dla klienta, np. '1.6'
  version: '2026.12.18', // numer, który widać na konsoli, np. '2026.12.10'
  date: '18.12.2026', // data wydania, np. '10.12.2026'
  fileName: 'DartHub-aktualizacja-2026.12.18.zip', // np. 'DartHub-aktualizacja-2026.12.10.zip'
  size: 'ok. 1,5 GB', // np. 'ok. 2 GB'
  // Pliki wysyłasz na Cloudflare R2 (bucket darthub-pobierz) skryptem ~/darthub-aktualizacja/wyslij.sh.
  url: 'https://pobierz.darthubpl.com/DartHub-aktualizacja-2026.12.18.zip', // bezpośredni link do pliku ZIP (serwer obsługujący ~2 GB, bez stron pośrednich)
  sha256: 'd01bf3595dc9b45c04dbfe761771baeb6fefccb3f669c9403ec7e5355893b19c', // suma kontrolna SHA-256 pliku ZIP
  pdf: '', // opcjonalnie: link do instrukcji w PDF
  // „Co nowego” – 3–6 krótkich punktów językiem klienta.
  changelog: [
    'Kalibracja nie odrzuca już dobrej tarczy przez poświatę LED przy polach double.',
    'Gdy kalibracja się nie uda, konsola pokazuje, co widziała kamera, i podpowiada, co poprawić.',
    'Krok „Pole 20”: wskazujesz 20 na podglądzie kamery, teraz dokładnie co jedno pole.',
    'Kamery pokazują obraz od razu, a odłączona i podłączona kamera wraca sama, z jednym czytelnym komunikatem.',
    'Pewniejsze aktualizacje z internetu i z pendrive’a.',
    'Po aktualizacji konsola wraca do ustawień fabrycznych i uruchamia kreator, a gracze i statystyki zostają.',
  ],
  // Gdzie na konsoli widać numer wersji (do potwierdzenia w nowej aplikacji).
  versionPath: 'Ustawienia → System',
  // Gdzie na konsoli jest ręczne uruchomienie aktualizacji (do potwierdzenia w nowej aplikacji).
  usbPath: 'Ustawienia → System → „Aktualizacja z pendrive’a”',
  // Zdjęcia do kroków (pliki w public/img/aktualizacja/, np. '/img/aktualizacja/pobrany-plik.jpg'). Puste = brak zdjęcia.
  photos: {
    pobrany: '', // pobrany plik w folderze Pobrane
    format: '', // okno formatowania z zaznaczonym exFAT
    pendrive: '', // zawartość pendrive'a – folder DARTHUB
    okno: '', // okno „Aktualizacja systemu z pendrive’a” na konsoli
    postep: '', // ekran z postępem instalacji
  },
  // Poprzednie wersje: [{ label: '1.6', version: '2026.10.01', date: '01.10.2026', url: 'https://…' }]
  previous: [
    { label: '1.5', version: '2026.12.10.2', date: '10.12.2026', url: 'https://pobierz.darthubpl.com/DartHub-aktualizacja-2026.12.10.2.zip' },
  ],
};

export const UPDATE_PUBLISHED = Boolean(UPDATE.url);
