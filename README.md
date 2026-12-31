# copywriting.ee

Astro rebuild of the copywriting.ee site (formerly WordPress), deployed as a static site on Cloudflare Pages. Same URL structure as the original (Estonian at `/`, English at `/en/`, Russian at `/ru/`) so existing search rankings carry over.

## Stack

- [Astro](https://astro.build) — static site generation, content collections, built-in i18n routing.
- Cloudflare Pages — hosting.
- Cloudflare Pages Functions (`/functions`) — handles the contact form POST.
- Cloudflare Turnstile — bot protection on the contact form (replaces reCAPTCHA).
- [Resend](https://resend.com) — sends the contact form email.

## Content

Page copy lives in `src/content/pages/<locale>/<slug>.md`. Editing a page means editing its Markdown file — no code changes needed for text updates. Site-wide strings (nav labels, form labels) are in `src/i18n/ui.ts`.

The English `/en/seo-copy/` page was deliberately rewritten to target Estonia-specific search intent ("SEO copywriter in Estonia") instead of the generic global "SEO copywriting" term it ranked ~70th for and got no clicks on — see the GSC analysis this migration was based on.

## Local development

```powershell
npm install
npm run dev
```

The contact form's `/api/contact` endpoint is a Cloudflare Pages Function and won't run under plain `astro dev`. To test it locally end-to-end:

```powershell
npm run preview:cf
```

This builds the site and serves it (including `/functions`) through `wrangler pages dev`.

## Required environment variables / secrets (Cloudflare Pages project settings)

| Variable | Purpose |
|---|---|
| `TURNSTILE_SECRET_KEY` | Secret key from the Cloudflare Turnstile dashboard |
| `CF_EMAIL_API_TOKEN` | Cloudflare API token with "Email Sending: Edit" permission, scoped to the account |
| `CF_ACCOUNT_ID` | Cloudflare account ID that owns the `copywriting.ee` Email Sending domain |
| `CONTACT_TO_EMAIL` | Where contact form submissions are delivered, e.g. `olga@copywriting.ee` |
| `CONTACT_FROM_EMAIL` | A "from" address on a domain onboarded to Cloudflare Email Sending (`wrangler email sending enable copywriting.ee`) |

Email is sent via Cloudflare's own Email Service (not a third-party provider) — no Resend account needed.

## Deploy

```powershell
npm run deploy
```

Or connect the GitHub repo directly in the Cloudflare Pages dashboard for git-based deploys (build command `npm run build`, output directory `dist`).
