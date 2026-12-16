// Strona /aktualizacja – dane najnowszej aktualizacji konsoli. Zmień tutaj, a zmieni się na stronie.
//
// Dopóki `url` jest pusty:
//  - zamiast przycisku „Pobierz aktualizację” strona pokazuje „Aktualizacja pojawi się tu wkrótce”,
//  - strona ma noindex i nie ma jej w menu, stopce ani w sitemap.xml.
// Puste pola (sha256, changelog, pdf, zdjęcia, poprzednie wersje) są po prostu ukryte.
export const UPDATE = {
  label: '1.6', // oznaczenie dla klienta, np. '1.6'
  version: '2026.12.16', // numer, który widać na konsoli, np. '2026.12.10'
  date: '16.12.2026', // data wydania, np. '10.12.2026'
  fileName: 'DartHub-aktualizacja-2026.12.16.zip', // np. 'DartHub-aktualizacja-2026.12.10.zip'
  size: 'ok. 1,5 GB', // np. 'ok. 2 GB'
  // Pliki wysyłasz na Cloudflare R2 (bucket darthub-pobierz) skryptem ~/darthub-aktualizacja/wyslij.sh.
  url: 'https://pobierz.darthubpl.com/DartHub-aktualizacja-2026.12.16.zip', // bezpośredni link do pliku ZIP (serwer obsługujący ~2 GB, bez stron pośrednich)
  sha256: '275ccdce036310f15cec8392498c5536899ed41911e92abc295de5f5185620a8', // suma kontrolna SHA-256 pliku ZIP
  pdf: '', // opcjonalnie: link do instrukcji w PDF
  // „Co nowego” – 3–6 krótkich punktów językiem klienta.
  changelog: [
    'Nowy krok „Pole 20” w kalibracji: wskazujesz 20 na podglądzie kamery i potwierdzasz siatkę.',
    'Siatka kalibracji dopasowuje się do obręczy tarczy, a lotki liczą się dokładniej.',
    'Kamery pokazują obraz od razu, a odłączona i podłączona kamera wraca sama. Na ekranie Start jeden czytelny komunikat, np. „Kamera B odłączona”.',
    'Przy poprawianiu lotki tarcza powiększa się na miejsce, gdzie są lotki.',
    'Konsola pilnuje miejsca na dysku i ma stały numer, który podajesz przy kontakcie z nami.',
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
