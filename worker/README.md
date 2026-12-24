# Contact form Worker

Receives the form on `/contact`, checks the Turnstile token, and emails the message to
`wes@wesdevpro.com` with the visitor as the reply address. It stores nothing. Logs hold error
codes only, never what a visitor wrote.

The form is `src/app/pages/contact.vue`. Its address and the Turnstile site key are
`contactEndpoint` and `turnstileSiteKey` in `src/nuxt.config.ts`.

## Test

`node --test worker/` from the repository root. CI runs it too.

## Set up once, in Cloudflare

1. **Email Sending:** add `wesdevpro.com` for sending. Do not turn on Email Routing. It replaces
   the domain's MX records, which belong to Microsoft 365.
2. **Destination address:** add and verify `wes@wesdevpro.com`.
3. **Turnstile:** create a Managed widget for `wesdevpro.com`. The site key goes in
   `nuxt.config.ts`. The secret key goes only in Cloudflare.

## Deploy

Wesley deploys, from `worker/`:

    npx wrangler deploy
    npx wrangler secret put TURNSTILE_SECRET

The first command also creates `forms.wesdevpro.com`. Until the secret is set, the form reports
that the message wasn't sent.

To test from a Netlify preview, add that preview's hostname to the Turnstile widget and remove it
afterwards.
