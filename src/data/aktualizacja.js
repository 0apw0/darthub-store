// Strona /aktualizacja – dane najnowszej aktualizacji konsoli. Zmień tutaj, a zmieni się na stronie.
//
// Dopóki `url` jest pusty:
//  - zamiast przycisku „Pobierz aktualizację” strona pokazuje „Aktualizacja pojawi się tu wkrótce”,
//  - strona ma noindex i nie ma jej w menu, stopce ani w sitemap.xml.
// Puste pola (sha256, changelog, pdf, zdjęcia, poprzednie wersje) są po prostu ukryte.
export const UPDATE = {
  label: '1.6', // oznaczenie dla klienta, np. '1.6'
  version: '2026.12.13.5', // numer, który widać na konsoli, np. '2026.12.10'
  date: '13.12.2026', // data wydania, np. '10.12.2026'
  fileName: 'DartHub-aktualizacja-2026.12.13.5.zip', // np. 'DartHub-aktualizacja-2026.12.10.zip'
  size: 'ok. 1,6 GB', // np. 'ok. 2 GB'
  // Pliki wysyłasz na Cloudflare R2 (bucket darthub-pobierz) skryptem ~/darthub-aktualizacja/wyslij.sh.
  url: 'https://pobierz.darthubpl.com/DartHub-aktualizacja-2026.12.13.5.zip', // bezpośredni link do pliku ZIP (serwer obsługujący ~2 GB, bez stron pośrednich)
  sha256: 'ae46a079aa128fe2d37fc8e53247a7e7be4d313d09b0063c7cfe278e0ea41ae1', // suma kontrolna SHA-256 pliku ZIP
  pdf: '', // opcjonalnie: link do instrukcji w PDF
  // „Co nowego” – 3–6 krótkich punktów językiem klienta.
  changelog: [
    'Nowa, szybsza aplikacja konsoli: menu, ustawienia, kamery i WiFi w jednym miejscu, bez przeładowań.',
    'Dokładniejsza kalibracja kamer (dopasowanie do pierścieni tarczy) i nowy krok pomiaru obiektywu w kreatorze.',
    'Nowe tryby: trening (m.in. „Na punkty”, Bob’s 27, trener checkoutów), turniej pucharowy i „każdy z każdym”, ranking dnia.',
    'Statystyki z wykresem postępów, każdy gracz ma w grze swój kolor.',
    'Kamery działają od razu po ponownym podłączeniu, a konsola pilnuje wolnego miejsca na dysku.',
    'Numer konsoli w Ustawienia → Pomoc – podaj go serwisowi, a kolejne aktualizacje przyjdą przez internet.',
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
  // Poprzednie wersje: [{ label: '1.5', version: '2026.10.01', date: '01.10.2026', url: 'https://…' }]
  previous: [{ label: '1.5', version: '2026.12.10.2', date: '10.12.2026', url: 'https://pobierz.darthubpl.com/DartHub-aktualizacja-2026.12.10.2.zip' }],
};

export const UPDATE_PUBLISHED = Boolean(UPDATE.url);
