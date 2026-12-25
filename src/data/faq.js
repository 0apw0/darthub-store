// Pytania i odpowiedzi: strona /faq (wszystkie) i strona główna (wybrane w HOME_FAQ).
import { PAYU_LIVE } from './site.js';
export const FAQ = [
  ['Na jakim oprogramowaniu to działa?', 'Na własnym oprogramowaniu Darthub. Konsola pracuje w trybie kiosk: włączasz ją do gniazdka i od razu wybierasz grę na ekranie, bez instalowania czegokolwiek.'],
  ['W co mogę zagrać na konsoli?', 'X01 (301, 501, 701), Cricket, Dookoła tarczy, Shanghai, Halve-It, Killer oraz osiem trybów treningu, m.in. trener checkoutów, Bob’s 27 i trening double. Możesz też grać z botem. Ekrany konsoli zobaczysz na stronie Oprogramowanie.'],
  ['Jak konsola dostaje aktualizacje?', 'Sama. Gdy konsola ma Wi-Fi, pobiera nową wersję i instaluje ją w przerwie między grami. Aktualizacje są darmowe i przynoszą nowe gry oraz funkcje. Bez internetu zainstalujesz tę samą aktualizację z pendrive’a.'],
  ['Czy muszę zakładać konto albo płacić abonament?', 'Nie. Konsola działa od razu po włączeniu, bez konta i logowania. Wszystkie gry, statystyki i aktualizacje są w cenie.'],
  ['Czy konsola potrzebuje internetu?', 'Do gry nie: liczenie punktów działa na samej konsoli. Wi-Fi przydaje się do automatycznych aktualizacji, wyniku na telewizorze, sterowania z telefonu i pomocy zdalnej.'],
  ['Czy wynik może być na telewizorze?', 'Tak. Otwierasz w przeglądarce telewizora stronę darthubpl.com/tv, przepisujesz kod na konsolę i gotowe: na dużym ekranie widać punkty, tarczę z lotkami i wyniki wszystkich graczy. Telewizor i konsola muszą mieć internet. Nie instalujesz aplikacji i nie prowadzisz kabla do konsoli. Telewizor nie wchodzi w skład zestawu.'],
  ['Czym różni się konsola standardowa od dotykowej?', 'Obie mają ten sam pionowy ekran i głośnik, działają w trybie kiosk (podłączasz i grasz) i nie mają wentylatorów. Wersję dotykową obsługujesz palcem bezpośrednio na ekranie.'],
  ['Czy potrzebuję komputera?', 'Do pełnego zestawu – nie, wszystko działa na konsoli. Sam ring to sprzęt bez oprogramowania: podłączasz go do własnego komputera i używasz z własnym programem; jest kompatybilny z programami takimi jak Autodarts.'],
  ['Czy mogę kupić samo oprogramowanie Darthub?', 'Nie. Oprogramowanie Darthub jest częścią konsoli Darthub i działa tylko na niej. Dostajesz je razem z konsolą albo pełnym zestawem, z darmowymi aktualizacjami.'],
  ['Czy obsługa jest trudna?', 'Nie. Przy pierwszym włączeniu konsola prowadzi krok po kroku: język, Wi-Fi i ustawienie kamer. Potem wybierasz grę, dodajesz graczy i rzucasz. Zasady każdej gry są opisane jednym zdaniem na ekranie.'],
  ['Gdzie powstaje Darthub?', 'W Polsce, w Katowicach. To polska myśl techniczna: konstrukcję, sposób liczenia rzutów i oprogramowanie wymyśliliśmy sami. Ring i konsolę projektujemy sami, obudowy drukujemy w 3D i wszystko składamy oraz testujemy na miejscu. Oprogramowanie konsoli też piszemy sami.'],
  ['Jak zamontować konsolę?', 'Na dwa sposoby. Możesz zawiesić ją na dwóch wkrętach M4 wkręconych w ścianę: z tyłu obudowy są dwa otwory typu „dziurka od klucza”, w które wchodzą łby wkrętów. Wkręty wkręcasz poziomo, 20,1 cm od siebie. Możesz też użyć dowolnego uchwytu VESA 100 (śruby M4), np. ramienia albo stojaka. Konsola ma 23,3 × 43,7 × 4 cm.'],
  ['Jakie wymiary ma ring?', 'Ring ma 74,8 cm średnicy zewnętrznej (78,2 cm razem z nóżkami) i 33,2 cm głębokości, licząc od ściany do przodu kamer. Wymiary są też na stronie produktu.'],
  ['Ile miejsca potrzebuję?', 'Na ścianie: ring ma 78,2 cm średnicy razem z nóżkami, a konsola 23,3 × 43,7 cm i wisi obok tarczy. Do rzutu potrzebujesz 2,37 m od tarczy do linii rzutu, a środek tarczy wisi 1,73 m nad podłogą. To standardowe wymiary gry w darta.'],
  ['Czy działa przy słabym świetle?', 'Tak. Ring ma własne oświetlenie LED, które równo oświetla tarczę, więc kamery widzą lotki także w ciemnym pokoju czy pubie.'],
  ['Co, jeśli coś się zepsuje?', 'Masz 12 miesięcy gwarancji Darthub: naprawiamy albo wymieniamy urządzenie, a przesyłkę pokrywamy my. Gdy konsola ma internet, możemy też połączyć się z nią zdalnie i pomóc bez odsyłania sprzętu.'],
  ['Jakich lotek używać?', 'Najlepiej z czarnymi albo innymi kolorowymi, matowymi grotami. Unikaj błyszczących, srebrnych grotów: odbijają tarczę, zlewają się z nią i kamery gorzej widzą, gdzie dokładnie wbiła się lotka. Z matowym grotem liczenie jest najpewniejsze.'],
  ['Na jakiej tarczy działa?', 'Ring montujesz wokół standardowej tarczy sizalowej (np. Winmau Blade). Napisz do nas, jeśli masz nietypową tarczę.'],
  ['Ile trwa wysyłka?', 'Nadajemy w ciągu 1–5 dni roboczych InPostem – do paczkomatu albo kurierem. Koszt to 20 zł.'],
  ['Jak mogę zapłacić?', PAYU_LIVE ? 'BLIK, szybki przelew, karta płatnicza, Apple Pay i Google Pay. Płatności obsługują PayU i Stripe.' : 'BLIK, karta płatnicza, Apple Pay i Google Pay. Płatności obsługuje Stripe.'],
  ['Czy mogę zwrócić produkt?', 'Tak, masz 14 dni na odstąpienie od umowy bez podania przyczyny. Szczegóły w zakładce Zwroty, reklamacje i gwarancja.'],
  ['Jaką gwarancję dajecie?', 'Na ring, konsolę i pełny zestaw dajemy 12 miesięcy własnej gwarancji Darthub: w razie wady naprawiamy albo wymieniamy urządzenie, a przesyłkę pokrywamy my. Gwarancja nie obejmuje uszkodzeń z winy użytkownika (mechanicznych, zalania, używania niezgodnie z instrukcją). Niezależnie od gwarancji przez 2 lata odpowiadamy za zgodność towaru z umową – gwarancja niczego tu nie ogranicza.'],
  ['Czy wystawiacie faktury?', 'Tak. Cena na stronie jest ceną całkowitą – wystawiam fakturę (zwolnienie z VAT). Dane do faktury (NIP, nazwa firmy) możesz podać przy zamówieniu albo wysłać mailem po zakupie.'],
];
// Pytania pokazywane na stronie głównej w sekcji „Chcesz wiedzieć więcej?” (dokładny tekst pytania z listy wyżej).
export const HOME_FAQ = [
  'Czy potrzebuję komputera?',
  'Czy obsługa jest trudna?',
  'Czy konsola potrzebuje internetu?',
  'Czy wynik może być na telewizorze?',
  'Na jakiej tarczy działa?',
  'Czym różni się konsola standardowa od dotykowej?',
  'Czy mogę zwrócić produkt?',
  'Jaką gwarancję dajecie?',
  'Gdzie powstaje Darthub?',
].map((q) => FAQ.find((x) => x[0] === q)).filter(Boolean);
