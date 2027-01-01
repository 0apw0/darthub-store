# Decyzje i zasady biznesowe (Darthub)

Źródło prawdy dla wszystkich projektów Claude. Gdy właściciel zmieni zdanie, popraw ten plik i dopisz datę.
Ostatnia aktualizacja: 2027-01-01.

## Produkt i oprogramowanie
- Produkty Darthub działają na **własnym oprogramowaniu Darthub**. Autodarts to przeszłość: nigdy nie pisz, że produkt działa na Autodarts albo od niego zależy.
- (2026-12-22, zmiana) Właściciel: **nie sprzedajemy oprogramowania**. Oprogramowanie Darthub jest tylko na konsolach Darthub. Sam ring to sprzęt bez oprogramowania: klient podłącza go do własnego komputera i własnego programu. Nigdzie nie pisz, że ring „działa z oprogramowaniem Darthub” ani że oprogramowanie można kupić lub pobrać osobno. W menu strona /oprogramowanie nazywa się „Funkcje konsoli”.
- (2026-12-22) Właściciel po rozmowie z marketingowcem: podkreślamy, że produkt powstaje w Polsce i że jest bardzo prosty w obsłudze (konsola prowadzi krok po kroku). Hasło główne: **„Polska myśl techniczna”** (właściciel, 2026-12-22: pomysł, konstrukcja i oprogramowanie są w całości polskie), a obok **„Projektowane, drukowane w 3D i składane w Polsce”**. Nie piszemy „w pełni polski produkt” ani „100% polski”: kamery, ekran i elektronika są kupowane, więc takie hasło dałoby się podważyć.
- Jedyna dozwolona wzmianka: ring jest **„kompatybilny z programami takimi jak Autodarts”** (tylko zgodność, nie zależność).
- Konsola działa w trybie kiosk na oprogramowaniu Darthub.
- Nie obiecuj gry online, dopóki właściciel nie potwierdzi, że oprogramowanie to ma.
- Nazwa produktu to tylko **DartHub / Darthub**. Nigdy nie używaj nazwy „DartPilot”.
- Klientom nie podajemy szczegółów technicznych (Linux, squashfs, klucze itp.).

## Strona `/oprogramowanie` i opisy funkcji konsoli (2026-12-18)
- Właściciel: pokazujemy na stronie nowe funkcje konsoli ze zrzutami ekranu, mówimy o **automatycznych aktualizacjach** i o tym, co nas wyróżnia.
- **Nie piszemy o braku gry online.** Zamiast tego zalety: bez konta, bez logowania, bez abonamentu, gra działa na samej konsoli.
- Teksty i lista zrzutów: `src/data/oprogramowanie.js`; zrzuty w `public/img/konsola-ui/`. Skrót na stronie głównej (`#oprogramowanie`), w opisach konsoli i pełnego zestawu, w FAQ i na `/dla-firm`.
- Piszemy tylko o funkcjach, które konsola u klienta naprawdę ma. Wyzwań online **nie** ogłaszamy, dopóki właściciel nie powie, że są u klientów. Sterowanie z telefonu („telefon jako pilot”) opisujemy na /oprogramowanie#telefon (decyzja właściciela 2026-12-18); nie nazywamy tego grą online. Scena pubu z telewizorem nad każdą tarczą zostaje na /dla-firm (decyzja właściciela 2026-12-18).
- `/dla-firm#logo`: sekcja „Twoje logo na ekranie konsoli” z przykładami wymyślonych lokali (`LOGO_EXAMPLES`). Nigdy prawdziwe marki. Widok na telewizor ogłaszamy od 2026-12-25 (patrz „Telewizor na stronie”).
- (2026-12-18) Właściciel: **wszystkie zdjęcia produktów zastępujemy renderami** z modeli 3D (zestaw, konsola, ring, pub); zdjęcia od klientów zostają tylko w małej osobnej sekcji „Darthub u naszych klientów”. Zdjęcie tarczy Winmau zostaje. Zrzuty ekranu siedzą w renderze konsoli (`src/components/Konsola.astro`, `public/img/konsola-ui/ramka.webp`). Zmiany na stronie pokazane właścicielowi wgrywamy od razu (jego stała zgoda z 2026-12-18).
- Film z działania interfejsu: `SOFTWARE_VIDEO` w `src/data/oprogramowanie.js` (pusty = sekcja ukryta).

## Wymiary i montaż konsoli (2026-12-18)
- Konsola: **23,3 × 43,7 × 4 cm** (z modelu 3D). Montaż: dwa wkręty M4 w ścianie (otwory „dziurka od klucza” z tyłu, rozstaw 20,1 cm w poziomie, 18,4 cm nad dolną krawędzią) albo uchwyt **VESA 100** (wkładki z gwintem M4, potwierdzone przez właściciela 2026-12-18). Dane w `CONSOLE_SPECS` / `CONSOLE_MOUNT_NOTE` w `src/data/products.js`.
- Rendery wgrywamy dopiero po akceptacji właściciela: to, co skomentował, najpierw idzie do poprawki (2026-12-18).

## Wymiary ringu i hub USB (2026-12-16, wymiary poprawione 2026-12-18)
- Ring: **74,8 cm średnicy zewnętrznej (78,2 cm z nóżkami), 33,2 cm od ściany do przodu kamer** (zmierzone na modelu 3D, właściciel potwierdził 2026-12-18; wcześniej 70 cm / 30 cm). Dane w `RING_SPECS` w `src/data/products.js`, pokazane na stronach produktów z ringiem i w FAQ.
- (2026-12-26) **Nowy ring** (projekt 3D Builds) idzie do klientów od poniedziałku 28.12.2026, wcześniej wychodzi jeszcze jeden stary. Właściciel obejrzał próbki i kazał zamienić na stronie wszystkie zdjęcia i filmy ringu na nowy. Wymiary nowego ringu z modelu 3D: **76 cm średnicy zewnętrznej, 83,3 cm z nóżkami, 34 cm od ściany do przodu kamer** (zastępują wymiary z punktu wyżej). Zdjęcia są podmienione pod tymi samymi nazwami; model i opis: repo darthub-console, `animacja-podglad/ring3/`.
- (2026-12-18) Właściciel kazał usunąć ze strony uwagę o hubie USB (film z hubem zastąpiła animacja). Nie ma jej już przy filmie, na stronach produktów ani w FAQ; przy ringu zostaje tylko „3 wolne porty USB”.

## Sklep
- Strona tylko **po polsku**.
- Hosting: **Cloudflare Pages**, domena darthubpl.com.
- Firma to JDG zwolniona z VAT: nie używamy „netto” ani „+23% VAT” (tekst w `VAT_NOTE`).

## Ceny (zł, brutto)
| Produkt | Cena |
|---|---|
| Ring detekcyjny | 499 |
| Konsola standardowa / dotykowa | 899 / 1500 |
| Pełny zestaw z konsolą standardową / dotykową | 1399 / 1999 |
| Pełny zestaw + tarcza Blade 6, lotki i opona (standardowa / dotykowa) | 2099 / 2699 |
| Tarcza Blade 6 | 800 |
| Wersja DIY (stelaż + śruby + inserty, bez elektroniki) | 219 |

Aktualne ceny zawsze sprawdzaj w `src/data/products.js`.
- **Wersja DIY** jest widoczna **tylko na liście /sklep** (`SHOP_ONLY_PRODUCTS`). Nie dodawaj jej na stronę główną, do FAQ ani do linków krzyżowych.

## Promocja świąteczna (2026-12-19)
- Właściciel: promocja tylko na **konsolę dotykową**, 100 zł taniej od zwykłej ceny: pełny zestaw dotykowy 1899 zamiast 1999, z tarczą 2599 zamiast 2699, sama konsola dotykowa 1400 zamiast 1500, do **31.12.2026 23:59**. Wersje standardowe, ring, tarcza i DIY bez promocji.
- (2026-12-19) Właściciel: **zachęcamy do konsoli dotykowej**, zniechęcamy do standardowej. Wersje dotykowe mają plakietkę „Polecana” i są zaznaczone od razu na stronie produktu (`recommended: true` w `products.js`).
- Konfiguracja: `PROMO` w `src/data/products.js`. Po końcu strona i serwer same wracają do zwykłych cen; licznik na pasku jest prawdziwy.
- **Nigdy nie podnosimy ceny przed promocją**, żeby „udawać” obniżkę (dyrektywa Omnibus, UOKiK). Przy promocji pokazujemy najniższą cenę z 30 dni przed obniżką. Po końcu nie włączamy od razu tej samej promocji.
- Kody twórców nie sumują się z promocją: klient dostaje korzystniejszą cenę (`kodStacks: false`).

## Konsola standardowa znów w sprzedaży (2026-12-24)
- Właściciel (2026-12-24): włączyć sprzedaż wersji standardowej, bo monitory zamówi i dojdą w czasie produkcji konsoli. `STANDARD_CONSOLE_AVAILABLE = true`, etykiety i dopiski o niedostępności znikają same, cena bez zmian. Termin nadania na stronie (1–5 dni roboczych) bez zmian.
- Poniższe zasady obowiązują tylko, gdy flaga znów będzie `false`.

## Konsola standardowa chwilowo niedostępna (od 2026-12-10)
- Brak monitorów: `STANDARD_CONSOLE_AVAILABLE = false` w `src/data/products.js` (PR 14).
- Na stronie produktu wersje ze standardową konsolą wyglądają normalnie i można je dodać do koszyka (tak chce właściciel).
- (2026-12-22, zmiana) Właściciel: wersja standardowa ma już na stronie produktu etykietę **„Chwilowo niedostępna”** (i komunikat po jej wybraniu). Cena „od” zostaje liczona od wersji standardowej; przy każdej takiej cenie jest dopisek, że standardowa jest chwilowo niedostępna. Koszyk i serwer blokują ją jak dotąd.
- (2026-12-22) Właściciel: **bez rat** w sklepie. Pakiety dla firm zostają z „Wycena indywidualna”. Produkt powstaje w Katowicach (potwierdzone). Prawdziwego filmu z rzutu na razie nie ma (`SITE.proofVideo` puste).
- Dopiero koszyk mówi, że są niedostępne, proponuje „Zamień na dotykową” i kontakt, a zamówienie blokuje koszyk i serwer.
- Zmień na `true` **dopiero, gdy właściciel powie**, że monitory wróciły.

## Dostawa
- Tylko Polska. InPost Paczkomat albo kurier InPost, **20 zł**.

## Płatności
- Na żywo: **tylko Stripe** (BLIK, karta, Apple Pay, Google Pay). **BLIK włączony w Stripe 2026-12-22** przez właściciela (wcześniej wyłączony), strona wymienia go wszędzie przy płatnościach.
- **PayU ukryte** dla klientów (`PAYU_LIVE = false`, PR 9). Kod i klucze zostają. Weryfikacja PayU czeka na właściciela.
- `PAYU_TEST = true` (PR 11): działa tylko link testowy właściciela `/koszyk?payu=test`.
- PayU dla klientów włączamy **tylko, gdy właściciel o to poprosi**.

## Okres próbny
- 14 dni na próbę **tylko w Katowicach + 20 km** (nie cały Śląsk).

## Kontakt (telefon i e-mail), PR 13
- Telefon i e-mail pokazujemy tylko tam, gdzie pomagają sprzedać: strona produktu („Pytanie przed zakupem? Zadzwoń”), `/dla-firm`, `/kontakt`.
- **Nie** w nagłówku, stopce, na stronach pomocy (najwyżej link do `/kontakt`) ani w danych strukturalnych Google.
- Strony prawne: regulamin ma telefon zwykłym tekstem (prawo konsumenckie); polityka prywatności i zwroty tylko e-mail + adres.
- Na stronach wsparcia kontakt to ostateczność: najwyżej jedna cicha linijka z linkiem do `/kontakt` na końcu.

## Opinie
- (2026-12-23) Ocena i liczba opinii w `src/data/reviews.js` muszą zgadzać się z Google (stan 23.12: 4,8 z 12). Po każdej nowej opinii popraw obie liczby.
- Opinie Google przez widżet Trustindex na stronie głównej w sekcji `#opinie`.

## Aktualizacja konsoli `/aktualizacja` (PR 12)
- Wszystkie dane w `src/data/aktualizacja.js`. Pusty `url` = strona noindex, bez menu/stopki/sitemap, napis „pojawi się wkrótce”.
- Pliki aktualizacji leżą na Cloudflare R2 (bucket `darthub-pobierz`, domena pobierz.darthubpl.com). Właściciel wysyła je skryptem na swoim komputerze.
- (2026-12-13) Właściciel chce wybierać przez internet, którą aktualizację dostaje każda konsola (np. jeden klient inną niż drugi): strona `darthubpl.com/panel#aktualizacje` w panelu Workera (KOMUNIKACJA #004). Strona `/aktualizacja` z ZIP-em zostaje.
- (2026-12-14) Właściciel: wersja 1.6 (2026.12.14) idzie do klientów: ZIP na stronie `/aktualizacja`, wersja online w panelu tylko ręcznie dla wybranych konsol (bez automatycznego wykrywania).

## Analityka
- GA4 w trybie zgody (baner cookies), identyfikator w `GA_ID` w `src/data/site.js`. Zakup liczy serwer po webhooku Stripe.
- Cloudflare Web Analytics włączone.
- (2026-12-19) Właściciel: **własne statystyki odwiedzin**, „żeby wszystko się spisywało, nawet jak nie będę miał statystyk”. Każda odsłona i krok sklepu (produkt, koszyk, płatność, zakup, zapytanie, kod) idzie do `darthubpl.com/ruch` (Worker panelu, repo darthub-console `cloud/telemetry-worker/src/web.js`; trasa Workera jak `/panel`, **nie twórz stron pod `/ruch` ani `/kod/`**). Bez cookies i bez zgody (skrót IP+przeglądarka z solą dnia kasowaną po 2 dniach), D1 + nocny eksport do R2. Panel: `darthubpl.com/panel#strona` („Strona i reklama”). Kod strony: `src/scripts/ruch.js`, każde `track()` z `analytics.js` idzie też tam. Opis w polityce prywatności (`#statystyki`, `#kody`).
- Źródło wizyty („google / cpc”, „dartoza / partner”) trafia do zamówienia w Stripe (`metadata.zrodlo`).
- Google Ads: `ADS_ID` + `ADS_LABELS` w `site.js` (puste = wyłączone). Po wpisaniu: konwersje zakupu i zapytań po zgodzie z banera (tryb zgody v2, bez personalizacji reklam), baner i polityka same zmieniają tekst. **Konta reklamowe zakłada i płaci tylko właściciel.**
- (2026-12-25) Google Ads: konto „DartHub Polska” 294-237-3468 (właściciel konta: Andrzej, prowadzi Claude za zgodą właściciela). `ADS_ID` i etykiety wpisane w `site.js`. Kto zgodził się na cookies przed włączeniem Google Ads, ma zgodę tylko na Analytics: baner pyta go ponownie (`darthub-consent-ads`). Konwersje rozszerzone są wyłączone (nie wysyłamy Google e-maili klientów). Budżet 25 zł dziennie; każda zmiana kwoty tylko za zgodą właściciela.
- Google Merchant Center: plik produktów `https://darthubpl.com/google-merchant.xml` (z `products.js`, tylko warianty do kupienia, link z `?wariant=`). Dane strukturalne produktu: osobna oferta na wariant + dostawa + zwroty.

## Kody twórców (2026-12-19)
- Kody (np. DARTOZA) **dodaje i zmienia właściciel w panelu** `darthubpl.com/panel#strona` → „Kody twórców i prowizje”: rabat dla kupującego (0–30 %), prowizja twórcy (0–50 %), aktywny / wyłączony. Panel liczy wejścia, koszyki, zamówienia i prowizję do wypłaty (od ceny produktów po rabacie, bez dostawy).
- Link twórcy: `darthubpl.com/kod/<kod>` (przekierowanie na stronę z `?kod=` i tagami UTM). Koszyk ma pole „Masz kod rabatowy?”; kod z linku wpisuje się sam (zapamiętany przy koszyku 30 dni).
- Rabat liczy serwer (`functions/_lib/order.js` `applyKod`, pyta `https://dane.darthubpl.com/v1/kod/<KOD>`); kod nieaktywny lub brak odpowiedzi = płatność się nie zaczyna. Zamówienie ma w Stripe `metadata.kod` i `metadata.rabat` (grosze).
- Warunki dla konkretnego twórcy (ile rabatu, ile prowizji) ustala tylko właściciel.
- (2026-12-23) Właściciel chciał kod „na stówkę”: kod może mieć **rabat kwotowy w zł** zamiast procentu (panel: „albo rabat w zł”, maks. 300 zł; Worker zwraca `discount_gr`). Schodzi **raz z zamówienia, z jednej sztuki** tej pozycji, na której daje najwięcej (`kodAmountPick` w `products.js`); produkt nie droższy niż rabat go nie dostaje. Kod działa wiele razy, aż właściciel go wyłączy (nie ma kodów jednorazowych).
- (2026-12-23) Kod może mieć w panelu zaznaczone **„łączy się z promocją”** (`stacks`): wtedy rabat schodzi także z ceny promocyjnej. Bez tego zostaje zasada „korzystniejsza z dwóch cen”. O zaznaczeniu przy każdym kodzie decyduje właściciel.

## Dane z konsol i panel `/panel` (2026-12-12)
- Konsole wysyłają do chmury Darthub wszystko, co się da (gry, **imiona graczy**, czas gry, włączenia, problemy, poprawione lotki), za **jednym przełącznikiem zgody** (kreator, domyślnie TAK, oraz Ustawienia) z linkiem do polityki prywatności. Bez osobnych pytań o imiona.
- (2026-12-25, zmiana) Właściciel: zdjęcia klientów mają też **uczyć nasze sieci** i budować naszą bazę zdjęć, więc zgoda i polityka mają to mówić wprost. Od wersji konsoli z tym ekranem zamiast jednego przełącznika są **dwie osobne zgody**: „Działanie i usterki” i „Uczenie liczenia lotek”. **Nic nie jest zaznaczone z góry** (zgoda zaznaczona z góry jest nieważna), a obok „Zgadzam się na wszystko” jest tak samo duże „Nie wysyłaj nic”. Dopóki klient nie zaznaczy drugiej zgody, na jego zdjęciach nie uczymy; wyjątek: konsola 1190-4747 (zgoda przez telefon 2026-12-25).
- (2026-12-25) Właściciel: rozdział `#konsola` **opublikować**; rodzice przeczytali i potwierdzili teksty. Zanim zaczniemy uczyć na zdjęciach kolejnych klientów, ma go sprawdzić prawnik od RODO. Miejsca do sprawdzenia: KOMUNIKACJA #003. Przy samych polach zgody na konsoli są tylko krótkie etykiety, szczegóły są w polityce (kod QR). Właściciel zgodził się też dopisać akapit o konsolach ze starszym programem (jeden przełącznik, włączony od początku); usunąć go, gdy wszyscy klienci będą mieli wydanie 1.7 lub nowsze.
- (2026-12-26) Właściciel: **zdalny terminal i przycisk Claude z panelu mają działać na wszystkich konsolach z wersją 1.7, także u klientów**. Polityka (`#konsola`, „Zdalna pomoc, także bez zgody”) musi to opisywać, zanim 1.7 trafi do klientów. Podstawę prawną ma sprawdzić prawnik od RODO razem z resztą rozdziału.
- (2026-12-27) Właściciel: polityka (`#konsola`) ma wymieniać **wszystkie zewnętrzne serwery konsoli**: RustDesk, serwery czasu oraz, dla wersji do 2026.12.27.2, Microsoft (ONNX Runtime), statystykę Debiana i fwupd. W wersji 1.7 ma być **jeden przełącznik „Zdalna pomoc”** (domyślnie włączony), który wyłącza RustDesk i zdalny terminal. Gdy wyjdzie, zmienić w polityce „napisz do nas” na przełącznik. Do klientów w tej sprawie nie piszemy, dopóki prawnik nie powie, czy trzeba.
- Panel statystyk właściciela pod `darthubpl.com/panel`, obsługuje go Worker projektu konsoli, nie kod sklepu (KOMUNIKACJA #002).

## Marketing
- Nic nie publikujemy i nie wydajemy pieniędzy bez wyraźnej zgody właściciela.

## Film montażowy (2026-12-18)
- Na /instrukcja-montazu jest animacja montażu ringu (plik `public/video/montaz-ringu.mp4`, 1080p, do 25 MB ze względu na limit Cloudflare Pages), zamiast filmu z YouTube. Decyzja właściciela.
- (2026-12-27) Film ze składania pokazuje nowy ring (148 s, 12 kroków, bez dźwięku, podpisy w trybie rozkazującym dla klienta). Film do starszego ringu zostaje jako `public/video/montaz-ringu-starszy.mp4` z linkiem pod nowym filmem, bo klienci ze starszym ringiem składają go inaczej.
- Pod filmem zawsze podpis: „Wizualizacja produktu. Obraz na ekranach to prawdziwy interfejs konsoli.”
- `SITE.installVideo` przyjmuje plik .mp4 albo link do YouTube.

## Konsola w barwach lokalu (2026-12-19)
- Właściciel: przykładowe konsole na /dla-firm#logo mają pokazywać pełny motyw lokalu (logo + kolory), a nie samo logo, oraz reklamę tego, co można zamówić w lokalu (happy hour, danie, liga). Ekrany to makiety ekranu spoczynku z rankingiem dnia (`logo-*.webp`), lokale i oferty są wymyślone.

## Ruchome przebitki z filmu pokazowego (2026-12-19)
- Właściciel zatwierdził film pokazowy 1080p (`/mnt/project-files/animacja-produktu/final/film-pokazowy-1080p.mp4`) na stronę jako krótkie pętle, nie cały film wszędzie. Pętle (bez dźwięku, autoplay, bez paska podpisów z filmu, 1280×720, 1–2 MB) w `public/video/pokaz-*.mp4` z kadrem `*.jpg`: nagłówek strony głównej (ring zapala się + obrót wokół zestawu), /oprogramowanie „Zobacz, jak to działa” (ekrany konsoli), /dla-firm nad pakietami (telewizor przy tarczy + pub z dwoma stanowiskami). Pod każdą: „Wizualizacja produktu. Obraz na ekranach to prawdziwy interfejs konsoli.” Przy „ogranicz ruch” w systemie pętle stoją; poza ekranem są pauzowane.

## DartHub Klub na stronie dla firm (2026-12-19)
- Właściciel: panel DartHub Klub (zdalne zarządzanie wszystkimi konsolami lokalu z telefonu lub komputera) to mocny argument dla lokali, ma być na /dla-firm (sekcja `#klub`). Opisujemy tylko to, co działa: ustawienia wszystkim naraz lub jednej (głośność, jasność, język, wygląd, PIN obsługi, ponowne uruchomienie), grupy konsol, zmiany czekają na koniec gry i na powrót sieci. Ceny panelu nie podajemy (nieustalona).
- Turniej na kilku tarczach naraz NIE jest zbudowany: na stronie wyłącznie z etykietą „Wkrótce”. Usuń etykietę dopiero, gdy wejdzie do wydania dla klientów.

## Skuteczność liczenia na stronie (2026-12-19)
- Właściciel: statystyki skuteczności z konsol klientów mają być na stronie. Liczba w `ACCURACY` (`src/data/site.js`), pokazana na stronie głównej (nagłówek, „Oprogramowanie”, porównanie z przypisem), na stronach produktów z ringiem/konsolą i w nagłówku /oprogramowanie.
- Wartość: 99,5% = konsola klienta 14–19.12.2026, ok. 3190 rzutów, 5 poprawionych + 10 dopisanych ręcznie lotek (bez dopisanych byłoby 99,8%). Podajemy wariant ostrożniejszy i zawsze ze źródłem. To nie jest pomiar laboratoryjny: liczymy tylko to, co gracz poprawił. Przy nowych danych aktualizuj liczbę i datę w jednym miejscu.
- (2026-12-19, uzupełnienie) Właściciel: turniej na kilku tarczach ma mieć na /dla-firm własną, efektowną sekcję (`#turniej`), choć nie jest gotowy. Zawsze z etykietą „Wkrótce” i dopiskiem, że ekrany to makiety. Makiety: `public/img/turniej/panel.webp`, `tv.webp`, `konsola-ui/turniej-tor.webp` (generator `/mnt/project-files/strona-funkcje/turniej/gen.js`). Render pubu z drabinką na TV dojdzie z wątku animacji.
- (2026-12-21) Właściciel: klienci mają używać lotek z czarnymi lub kolorowymi, matowymi grotami, nie błyszczących srebrnych (odbijają tarczę, kamery ich nie widzą). Wskazówka jest w FAQ („Jakich lotek używać?”) i na /instrukcja-montazu.
- (2026-12-21) Właściciel: adres strony wyniku na telewizorze ma być prostszy. Konsola pokazuje `darthubpl.com/tv`, a `public/_redirects` przekierowuje go na `/gra/?tv=1` (strona TV w Workerze). Przekierowanie zadziała po scaleniu do `main` (wdrożenie Pages).

## Prosta strona główna (2026-12-22)
- Właściciel (po uwadze znajomego, że na stronie jest za dużo informacji): strona główna ma być **prosta**, zrozumiała dla kogoś, kto nic nie wie o temacie, a szczegóły mają być dostępne dla dociekliwych. Cel numer jeden: klient ma kupić.
- Układ (`src/pages/index.astro`): nagłówek z jednym zdaniem „co to jest”, ceną i **jednym głównym przyciskiem do pełnego zestawu** → trzy kroki → cztery korzyści → opinie → „Co wybrać?” (trzy drogi zamiast listy wszystkich produktów) → zdjęcia → „Chcesz wiedzieć więcej?” (rozwijane pytania, wymiary, skuteczność, porównanie) → przycisk na końcu. Na telefonie na dole ekranu jest pasek z ceną i przyciskiem (także na stronie produktu: „Dodaj do koszyka”).
- Zasada na przyszłość: nowa informacja na stronie głównej idzie do rozwijanej sekcji „Chcesz wiedzieć więcej?” albo na podstronę (/oprogramowanie, /faq, /dla-firm), a nie jako kolejna sekcja. Firmy mają na stronie głównej tylko link do /dla-firm.
- Pytania FAQ są w `src/data/faq.js` (`FAQ` = cała strona /faq, `HOME_FAQ` = wybrane na stronę główną). Krótki opis wersji (dotykowa / standardowa) to pole `hint` w `products.js`.
- (2026-12-22, raport strony) Poprawki po przeglądzie całej strony: opinie Google także na stronie produktu, pasek „Dodaj do koszyka” na telefonie dopiero poniżej głównego przycisku, „Co dalej?” na stronie podziękowania, zaufanie przy przycisku w koszyku, spis treści na /oprogramowanie, na /dla-firm pakiety i test zaraz po korzyściach. Raport z listą braków i decyzji dla właściciela: https://claude.ai/artifact/W81jKXHVop94fCmsvxRMGs

## Profile w social mediach
- (2026-12-23) Właściciel: główne profile to nowa strona „DartHub” na Facebooku (id 61597681513962) i Instagram @darthubpolska. Stara strona „Dart HUB” (id 61586353597253) i @darthubpl nie są już linkowane. Telefon wszędzie: 515 275 780.
- (2026-12-23) Właściciel: stawiamy przede wszystkim na **Facebooka** („całe darty są na Facebooku”) i chcemy jednej podstrony ze wszystkimi profilami i opiniami Google. To strona **`/linki`** (`src/pages/linki.astro`): Facebook wyróżniony na górze, potem Instagram i YouTube, ocena z Google z przyciskiem do wizytówki i trzy opinie. Profile bierze z `SOCIAL` w `src/data/site.js` (te z polem `linki`; pierwszy jest wyróżniony). Adres trafia do SMS-ów i wiadomości do klientów, więc go nie zmieniamy.
- Krótkie adresy w `public/_redirects`: `darthubpl.com/fb`, `/ig`, `/opinie` (Google). Po zmianie adresu profilu popraw je razem z `site.js`.
- (2026-12-23) Linki z wiadomości psują się po drodze: OLX na iPhonie doklejał spację i otwierał `/linki%20` („nie ma takiej strony”). Dlatego strona 404 (`src/pages/404.astro`) sama sprząta końcówkę adresu (spacja, kropka, przecinek, nawias, ukośnik, wielkie litery) i przenosi na właściwą stronę albo krótki adres. Nowy krótki adres dopisz w `_redirects` i w `SHORT` w 404.

## Telewizor na stronie (2026-12-25)
- Właściciel (2026-12-24/25): wynik na telewizorze to „fajny bajer” i ma być na zdjęciach i w ogłoszeniach. Klienci mają go od wersji 1.6 (2026.12.19). Zdjęcia: stanowisko z ekranem obok tarczy i nad nią oraz salon (`public/img/tv/`); opis: `/oprogramowanie#telewizor`, FAQ, galeria zestawu i konsoli.
- Piszemy zawsze, czego to wymaga: telewizor z przeglądarką, internet na telewizorze i konsoli, adres darthubpl.com/tv i kod wpisany na konsoli. Przy zdjęciach z telewizorem na stronie produktu jest dopisek, że telewizor nie wchodzi w skład zestawu. Zdjęcia z telewizorem (`tvImages` w `products.js`) nie idą do danych dla Google.
- (2026-12-26) Sceny z pubu ze starym ekranem telewizora (niebieska tarcza) zastępujemy tymi samymi ujęciami z obecnym ekranem. Na każdym stanowisku wynik na telewizorze, konsoli i lotki na tarczy muszą się zgadzać.
- Wyboru układu ekranu telewizora i drabinki turnieju na telewizorze nie ogłaszamy, dopóki nie wyjdzie wersja 1.7.

## Film reklamowy (2026-12-25)
- Właściciel obejrzał dwa gotowe filmy reklamowe (wizualizacja z Blendera, bez dźwięku) i kazał wgrać je na stronę i profile. Podstrona `/film`: na komputerze i w poziomie długi film `public/video/film.mp4` (1080p, 91 s), na telefonie w pionie krótki `film-pion.mp4` (1080x1920, 25 s). W nagłówku strony głównej drugi przycisk to „▶ Zobacz film” (zamiast „Jak to działa?”), bez nowej sekcji. Pliki mają poniżej 25 MB (limit Cloudflare Pages); pełna jakość jest w plikach projektu. Podpis obowiązkowy: „Wizualizacja produktu. Obraz na ekranach to prawdziwy interfejs konsoli.” Lektor i muzyka: jeszcze nie ma.
- (2026-12-25, później) Właściciel chce, żeby film był widoczny na samej stronie, nie tylko pod przyciskiem. Odtwarzacz (`src/components/Film.astro`, gra dopiero po kliknięciu) jest na stronie głównej na górze sekcji `#jak-to-dziala` („Zobacz, jak to działa”, nad trzema krokami) oraz na stronach produktu pełnego zestawu i konsoli (`#film`, przed opiniami). Przycisk „▶ Zobacz film” w nagłówku przewija do tej sekcji. Podstrona `/film` zostaje jako adres do udostępniania.
- (2026-12-25, muzyka) Właściciel wybrał podkład muzyczny do obu filmów: „Fashion Energetic Electronic”, BerryDeep, z Pixabay (Pixabay Content License: użycie komercyjne i w reklamie dozwolone, bez podawania autora; utwór nie jest zgłoszony do Content ID). Bez lektora. Dopisek „Film jest bez dźwięku” usunięty.

## Najpierw obraz i film, potem tekst (2026-12-26)
- Właściciel: na telefonie było za dużo tekstu, za mało obrazków i za daleko do filmów. Strony marketingowe mają od razu pokazać, jak to wygląda (najładniejsze stanowiska), a film ma być też w galerii produktu.
- Film (`src/components/Klip.astro`): krótka pętla bez dźwięku gra sama, dotknięcie otwiera cały film z muzyką na pełnym ekranie (telefon w pionie: `film-pion.mp4`, reszta: `film.mp4`). Jest na górze strony głównej, jako pierwszy w galerii pełnego zestawu i konsoli, na /oprogramowanie i (telefon) na górze /dla-firm. Przy ringu drugim elementem galerii jest film ze składania. Pole `film` w `src/data/products.js`.
- Pętle `public/video/petla-*.mp4` robi `tools/petle-filmowe.sh` z gotowych filmów. Po podmianie filmu trzeba je zrobić od nowa.
- Kolejność na stronie głównej: tytuł, film, cena i przycisk, stanowiska we wnętrzach i zdjęcia klientów, trzy kroki, konsola, „Co wybrać?”, opinie, pytania. Osobnej sekcji z odtwarzaczem już nie ma (zastępuje poprzedni zapis z 25.12), adres `/film` zostaje.
- Telefon: na /oprogramowanie ekran konsoli jest nad opisem, a szczegóły są zwinięte („Pokaż szczegóły”); na produkcie pełny opis jest zwinięty.

## Strona pod kluby i ekosystem (2027-01-01)
- Właściciel: strona ma opowiadać o rzeczach klubowych i o łączeniu całego ekosystemu (telewizory, sterowanie z telefonu, panel klubu), mieć dobry lejek dla firm i dla osób prywatnych, a kto chce otworzyć aplikację klubu, ma do niej dojść ze strony, a nie wpisywać adres z pamięci.
- Trzy drogi przez stronę: **do domu** (strona główna → pełny zestaw), **do lokalu** (`/dla-firm`) i **mam już Darthub** (`/zaloguj`). Kafle dróg: `src/components/Drzwi.astro`.
- `/zaloguj`: wejścia do aplikacji, które obsługuje Worker konsoli: panel klubu `darthubpl.com/klub`, pilot `darthubpl.com/gra`, telewizor `darthubpl.com/tv`. Link „Zaloguj” jest w nagłówku, menu telefonu i stopce. Krótkie adresy `/login` i `/logowanie` prowadzą tam samo. Pod `/klub`, `/gra`, `/tv`, `/panel` nie tworzymy stron w sklepie.
- `/ekosystem`: jedna strona o tym, jak konsola łączy się z telewizorem, telefonem i panelem klubu. Schemat: `src/components/Ekosystem.astro`, teksty i lista funkcji panelu: `src/data/ekosystem.js`. Na stronie głównej jest jego skrót (sekcja `#ekosystem`), na `/dla-firm` wersja dla lokalu (`#system`).
- `/dla-firm` w kolejności lejka: nagłówek, wnętrza i korzyści, trzy sposoby zarabiania, system na całą salę, panel klubu (prawdziwe zrzuty z pokazu `?demo=1`, `public/img/klub/`), turniej, barwy lokalu, pakiety, test z formularzem. Na telefonie przycisk do formularza jest stale na dole ekranu. Zastępuje zapis z 2026-12-22 o pakietach zaraz po korzyściach.
- **„Wkrótce”**: turniej na kilku tarczach, tarcza na wynajem, „Nieczynna” i godziny otwarcia oraz raport lokalu są w nowej wersji konsoli, której klienci jeszcze nie mają (stan 2027-01-01). Mają etykietę „Wkrótce” (`soon: true` w `src/data/ekosystem.js`). Usuń ją dopiero, gdy właściciel przypisze tę wersję lokalom.
- Ceny panelu klubu dalej nie podajemy.
- (2027-01-01, wieczorem) Właściciel po obejrzeniu podglądu: strona mu się podoba, ale układ ma być przemyślany od nowa i **telewizory mają się przewijać przez całą stronę**, bo widok gry na telewizorze dobrze wygląda.
  - Prawdziwe widoki strony darthubpl.com/tv w kilku grach leżą w `public/img/tv-ekran/` (lista: `TV_GRY` w `src/data/ekosystem.js`). Pokazują je `src/components/Telewizor.astro` (jeden telewizor), `TvPokaz.astro` (duży telewizor z przełączaniem gier) i `TvTasma.astro` (przesuwający się rząd telewizorów, „tory” w lokalu).
  - Kolejność strony głównej: nagłówek z filmem (na komputerze cały kadr, żeby było widać telewizor), kafle „do lokalu” i „masz już Darthub”, duży telewizor (`#ekosystem`), trzy kroki, konsola, wnętrza i zdjęcia klientów, „Co wybrać?”, opinie, pytania. Zastępuje kolejność zapisaną 2026-12-26.
  - Duży telewizor jest też na `/ekosystem#telewizor`, `/oprogramowanie#telewizor` i na stronach pełnego zestawu oraz konsoli. Na `/dla-firm` sekcja `#system` to rząd telewizorów nad torami i scena z pubu.
  - Dwa dodatkowe układy ekranu telewizora („Wielki wynik”, „Tabela graczy”) pokazujemy tylko na `/ekosystem` z etykietą „Wkrótce” (`TV_UKLADY`), bo układ wybiera konsola w nowej wersji. Zastępuje zapis z 2026-12-25 o nieogłaszaniu wyboru układu. Drabinka turnieju na telewizorze zostaje w sekcji „Wkrótce” na `/dla-firm#turniej`.
  - Przy każdym telewizorze dalej piszemy, że nie wchodzi w skład zestawu i czego wymaga połączenie.
  - W menu strona `/ekosystem` nazywa się „Telewizor i telefon” (w menu telefonu i stopce „Telewizor, telefon i panel klubu”).
