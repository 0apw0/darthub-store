// Strona /aktualizacja – dane najnowszej aktualizacji konsoli. Zmień tutaj, a zmieni się na stronie.
//
// Dopóki `url` jest pusty:
//  - zamiast przycisku „Pobierz aktualizację” strona pokazuje „Aktualizacja pojawi się tu wkrótce”,
//  - strona ma noindex i nie ma jej w menu, stopce ani w sitemap.xml.
// Puste pola (sha256, changelog, pdf, zdjęcia, poprzednie wersje) są po prostu ukryte.
export const UPDATE = {
  label: '1.5', // oznaczenie dla klienta, np. '1.6'
  version: '', // numer, który widać na konsoli, np. '2026.12.10'
  date: '', // data wydania, np. '10.12.2026'
  fileName: '', // np. 'DartHub-aktualizacja-2026.12.10.zip'
  size: '', // np. 'ok. 2 GB'
  url: '', // bezpośredni link do pliku ZIP (serwer obsługujący ~2 GB, bez stron pośrednich)
  sha256: '', // suma kontrolna SHA-256 pliku ZIP
  pdf: '', // opcjonalnie: link do instrukcji w PDF
  // „Co nowego” – 3–6 krótkich punktów językiem klienta.
  changelog: [],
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
  // Poprzednie wersje: [{ label: '1.5', version: '2026.10.01', date: '01.10.2026', url: 'https://…' }]
  previous: [],
};

export const UPDATE_PUBLISHED = Boolean(UPDATE.url);
