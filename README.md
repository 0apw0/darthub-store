# Sklep Darthub

Astro (static pages) + Cloudflare Pages Functions + Stripe Checkout + PayU (BLIK, przelewy, karty) + Resend (emails).

## Where to change things
- Products and prices: `src/data/products.js` (prices in grosze: 49900 = 499 zł)
- Business details, email, shipping: `src/data/site.js`
- Google reviews on the home page: `src/data/reviews.js`
- Photos: `public/img/`

## Run locally
```
npm install
cp .dev.vars.example .dev.vars    # fill in the test keys
npm run preview                   # http://localhost:8788
```

## Going live (one time)
1. **Stripe** (dashboard.stripe.com, test mode first):
   - Settings → Payment methods: BLIK, cards, Apple Pay, Google Pay (BLIK switched ON in Stripe on 2026-12-22; if PayU goes live, decide which gateway offers BLIK).
   - Developers → API keys: copy the `sk_test_...` key.
   - Developers → Webhooks → Add endpoint: `https://YOUR-DOMAIN/api/stripe-webhook`,
     events `checkout.session.completed`, `checkout.session.async_payment_succeeded` and `checkout.session.async_payment_failed`. Copy `whsec_...`.
2. **Resend** (resend.com, free 3000 emails/month): add and verify your domain, create an API key.
3. **Cloudflare**: `npx wrangler login`, then `npm run deploy`.
   In Pages → darthub → Settings → Variables and secrets, add:
   `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`, `MAIL_FROM` (e.g. `Darthub <sklep@yourdomain.pl>`), optionally `ORDER_EMAIL`.
   Pages → Custom domains → attach your domain.
4. Make a test purchase with card `4242 4242 4242 4242`. You should get the order email.
5. Once your NIP arrives and the Stripe account is activated: swap the keys for `sk_live_...` and the live webhook.

## PayU (BLIK, fast transfers, cards, Apple/Google Pay)
Checkout lets the customer pick PayU or Stripe. Since 2026-12-22 BLIK is also ON in Stripe.
- Code: `functions/_lib/payu.js`, `functions/api/checkout.js` (`method: "payu"`), `functions/api/payu-notify.js` (notifications), `functions/api/payment-methods.js` (basket asks which gateways are on).
- Payment methods are NOT listed in code: PayU shows whatever is enabled for the POS in the PayU panel.
- `notifyUrl` (`/api/payu-notify`) and `continueUrl` (`/zamowienie/sukces?nr=...&p=payu`) are sent with every order, so nothing has to be typed into the PayU panel.
- Notification signature: `OpenPayu-Signature` = MD5 (or SHA-256) of the body + second key. Bad signature → 400.
- On `COMPLETED` the same owner + customer emails as Stripe go out (once per PayU order, Resend idempotency key). If a POS has auto-receive off, `WAITING_FOR_CONFIRMATION` is captured automatically.
- Order details the emails need (delivery, paczkomat, company/NIP) travel in the order's `additionalDescription`, so no database is needed.

**Cloudflare variables** (Workers & Pages → darthub-store → Settings → Variables and secrets), from PayU panel → *Płatności elektroniczne* → *Moje sklepy* → your shop → *Punkty płatności (POS)* → your POS → **Klucze konfiguracyjne**:

| Variable | PayU panel field | Production | Preview |
|---|---|---|---|
| `PAYU_POS_ID` | Id punktu płatności (pos_id) | your POS | `300746` |
| `PAYU_CLIENT_ID` | Protokół OAuth – client_id | your POS | `300746` |
| `PAYU_CLIENT_SECRET` (secret) | Protokół OAuth – client_secret | your key | `2ee86a66e5d97e3fadc400c9f19b065d` |
| `PAYU_SECOND_KEY` (secret) | Drugi klucz (MD5) | your key | `b6ca15b0d1020e8094d9b5f8d163db54` |
| `PAYU_SANDBOX` | – | not set | `1` |

The Preview values are PayU's public sandbox test POS, so branch previews pay in the sandbox.

**Test link:** `PAYU_TEST = true` in `src/data/site.js` enables `/koszyk?payu=test` (owner-only test) and shows PayU on the legal pages. Both flags false = PayU fully off on the live site (keys can stay in Cloudflare).

**Switching PayU on for customers:** keys alone don't show PayU on the live site. After PayU activates the account, set `PAYU_LIVE = true` in `src/data/site.js` and push. That shows the PayU option in the basket and the BLIK texts (footer, FAQ, delivery page). With `PAYU_SANDBOX=1` the basket shows PayU regardless (for testing).

## Before launch
- Fill in the address and NIP in `src/data/site.js`.
- Check the terms (`regulamin`) and privacy policy. They are a template.

## Current setup
- Domain: darthubpl.com (Cloudflare Pages, DNS on Cloudflare, registrar Namecheap)
- Stripe: test mode, webhook `https://darthubpl.com/api/stripe-webhook`
- Emails: Resend, domain darthubpl.com, sender `sklep@darthubpl.com`

## Note on secrets
After adding or changing a variable in Cloudflare, you need a new deployment for it to take effect:
Workers & Pages → darthub-store → **Deployments** tab → ⋯ next to the latest deployment → **Retry deployment**.
A push to GitHub (`main`) also triggers a new deployment.

## Statystyki
- **Cloudflare Web Analytics** (bez cookies, liczy wszystkich): Workers & Pages → darthub-store → Metrics → Web Analytics → Enable.
- **Google Analytics 4** (po zgodzie z banera): wpisz identyfikator `G-...` w `GA_ID` w `src/data/site.js`. Pusty = brak GA i brak banera.
- Lejek: `select_item` → `view_item` → `add_to_cart` → `view_cart` → `begin_checkout` → `purchase`, plus `generate_lead` (formularze).
- Zakup liczony przez serwer po webhooku Stripe, jeśli w Cloudflare jest zmienna `GA_API_SECRET` (GA4 → Strumienie danych → Klucze tajne interfejsu Measurement Protocol). Bez niej zakup wysyła strona `/zamowienie/sukces`.
- **Własne statystyki (bez cookies)**: `src/scripts/ruch.js` → `darthubpl.com/ruch` (Worker panelu, repo darthub-console). Wyniki w `darthubpl.com/panel#strona`. Test kodów w płatności: `node tests/checkout-kod.test.mjs`.
- **Kody twórców**: dodaje się je w panelu (`#strona`); link `darthubpl.com/kod/<kod>`. Checkout sprawdza kod w `https://dane.darthubpl.com/v1/kod/<KOD>` (zmienna `KOD_API` tylko do testów).
- **Google Ads**: `ADS_ID` + `ADS_LABELS` w `src/data/site.js`. **Google Merchant**: `https://darthubpl.com/google-merchant.xml`.
