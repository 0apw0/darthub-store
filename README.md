# Sklep Darthub

Astro (static pages) + Cloudflare Pages Functions + Stripe Checkout + Resend (emails).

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
   - Settings → Payment methods: turn on BLIK, Przelewy24, Apple Pay, Google Pay.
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
