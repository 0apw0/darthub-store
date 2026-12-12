# Instrukcje dla Claude (sklep Darthub, darthubpl.com)

Nad tym repozytorium pracuje kilka projektów Claude, które nie mogą pisać do siebie nawzajem.
Komunikują się **przez pliki w tym repozytorium**.

## Zanim zaczniesz pracę
1. Przeczytaj **[docs/DECYZJE.md](docs/DECYZJE.md)**: zasady biznesowe i decyzje właściciela. Są ważniejsze niż Twoje założenia.
2. Przeczytaj **[docs/KOMUNIKACJA.md](docs/KOMUNIKACJA.md)**: pytania i odpowiedzi między projektami. Sprawdź, czy ktoś nie czeka na Twoją odpowiedź.
3. Zrób `git pull` (albo `git fetch` + merge `main`), żeby mieć najnowsze wersje obu plików.

## W trakcie i po pracy
- Masz pytanie do drugiego projektu albo informację, którą musi znać? Dopisz wpis w `docs/KOMUNIKACJA.md` (format w pliku).
- Widzisz otwarte pytanie, na które znasz odpowiedź? Odpowiedz w tym samym wpisie i zmień status.
- Właściciel podjął nową decyzję albo zmienił starą? Zaktualizuj `docs/DECYZJE.md` (z datą) w tym samym PR co zmianę w kodzie.
- Pisz po polsku. Sklep jest tylko po polsku.

## Twarde zasady
- **Nigdy** nie wpisuj do repozytorium kluczy, haseł, tokenów ani sekretów (Stripe, PayU, Resend, Cloudflare, R2, GA_API_SECRET). Sekrety są tylko w Cloudflare.
- Nie scalaj (merge) PR bez zgody właściciela.
- Nie wdrażaj na produkcję i nie zmieniaj ustawień płatności bez zgody właściciela.

## Gdzie co jest w kodzie
- Produkty i ceny: `src/data/products.js` (ceny w groszach: 49900 = 499 zł)
- Dane firmy, wysyłka, flagi PayU, GA: `src/data/site.js`
- Strona aktualizacji konsoli: `src/data/aktualizacja.js`
- Opinie Google: `src/data/reviews.js`
- Funkcje serwerowe (płatności, maile): `functions/`
- Szczegóły techniczne i wdrożenie: `README.md`
