# SelfClap

A single-page marketing site for **SelfClap** (formerly FixWise) — a customer-discovery landing page for a hands-on home maintenance training service, piloting in Bengaluru.

The site exists to:

- Explain the concept and the problem it addresses.
- Collect demo requests from interested households.
- Help validate whether people actually want this service.

It is intentionally lean: no backend, no auth, no database. The demo form posts directly to a hosted form service (Web3Forms), which emails you the submission.

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS
- Hosted form provider (Web3Forms, free tier)
- Optional lightweight analytics (Google Analytics 4 via env var)

## Project structure

```
src/
  App.tsx                 # Composes the page
  main.tsx                # Entry point
  styles.css              # Tailwind + component utility classes
  lib/analytics.ts        # Optional GA4 loader + event helper
  components/
    Navigation.tsx
    Hero.tsx
    HeroIllustration.tsx  # Hand-drawn SVG scene (no external images)
    Problem.tsx
    Learn.tsx
    HowItWorks.tsx
    Included.tsx
    Savings.tsx
    FAQ.tsx
    DemoForm.tsx          # Validated demo request form
    Footer.tsx
    Icon.tsx              # Inline SVG icons
public/
  favicon.svg
  og-image.svg            # Open Graph preview card
```

## Run locally

```bash
npm install
cp .env.example .env.local
# edit .env.local — paste your Web3Forms access key
npm run dev
```

Open http://localhost:5173.

## Configure the demo form

The form uses [Web3Forms](https://web3forms.com), a hosted form service, so there is no backend to run or maintain. The free plan covers 250 submissions a month, with no account or credit card needed.

1. Go to https://web3forms.com, enter the email address that should receive demo requests, and click **Create Access Key**.
2. Web3Forms emails you an access key (a UUID).
3. Add it to `.env.local`:

```
VITE_WEB3FORMS_ACCESS_KEY=your-access-key
```

4. Restart the dev server (`npm run dev`), submit a test request and check the inbox (and its spam folder).

### What happens on submission

The form `POST`s JSON to `https://api.web3forms.com/submit` containing name, phone, locality, interest and the optional free-text fields. Web3Forms emails it to the address the access key belongs to, with the subject `New SelfClap demo request: <name> (<locality>)`. The form shows success only when Web3Forms replies with `success: true`.

If the access key is missing, the form UI still works but shows a clear "setup pending" notice and does **not** pretend the submission went through.

### Email notifications and limits

- Notifications go to the email the access key was created with. To send them somewhere else, create a new key with that address and update `VITE_WEB3FORMS_ACCESS_KEY`.
- **Free plan:** 250 submissions a month; Web3Forms warns you by email at 90% and 100%, then stops accepting submissions until the next month.
- **No dashboard on the free plan** beyond 30 days of history, so the email is your record. Add `web3forms.com` to your safe-senders list so requests don't land in spam, and consider an email filter that labels them.
- Spam protection: the form has its own hidden honeypot field (`company`); bots that fill it are silently dropped before anything is sent.

The access key is not a secret: it can only deliver to the inbox it was created for, which is how Web3Forms is designed to be used from static sites.

### Using a different form provider

The provider is only referenced in `src/components/DemoForm.tsx` (endpoint, payload and success check) and `src/vite-env.d.ts`. Any service that accepts a JSON `POST` can be swapped in there.

## Scripts

| Command           | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Local dev server with hot reload      |
| `npm run build`   | Type-check + production build to `dist/` |
| `npm run preview` | Serve the production build locally    |
| `npm run lint`    | ESLint                                |
| `npm run typecheck` | TypeScript, no emit                 |

## Deploy

**Production setup for selfclap.in (Azure Static Web Apps + Cloudflare, all on free plans): see [docs/DEPLOY.md](docs/DEPLOY.md).** GitHub Actions deploys every push to `main` automatically once it's set up.

Other options:

The output is a fully static site in `dist/`. Any static host works:

- **Vercel / Netlify / Cloudflare Pages**: point the project at this repo, build command `npm run build`, output directory `dist`, and add `VITE_WEB3FORMS_ACCESS_KEY` as an environment variable in the dashboard.
- **GitHub Pages**: run `npm run build` and publish the contents of `dist/` to the `gh-pages` branch.
- **Any S3 / object storage + CDN**: upload `dist/` as a static website.

Environment variables prefixed with `VITE_` are embedded into the client bundle at build time. Keep this in mind — only use public values here. (The Web3Forms access key is safe to expose; that's how it is designed to work.)

## Analytics (optional)

Analytics is completely optional. If you set `VITE_GA_MEASUREMENT_ID` to a GA4 measurement ID (format `G-XXXXXXX`), the site will lazily load `gtag.js` on first paint. If it's unset, nothing is loaded.

### Events tracked

| Event                              | When it fires                           |
| ---------------------------------- | --------------------------------------- |
| `landing_page_viewed`              | Page mount                              |
| `cta_request_demo_click`           | Any "Request a Free Demo" button click  |
| `cta_explore_learn_click`          | Hero secondary CTA                      |
| `demo_form_started`                | User first interacts with any form field |
| `demo_form_submission_success`     | Form `POST` returned 2xx                |
| `demo_form_submission_failed`      | Validation failure, network error, or endpoint missing |

Each event is also re-emitted as a `window` `CustomEvent` (`fixwise:event`) so you can forward them to Clarity, Plausible, Mixpanel, etc. without adding another SDK.

### Adding Microsoft Clarity instead of (or alongside) GA4

Add the Clarity snippet to `index.html` just before `</body>` using the ID from your Clarity dashboard. The event forwarding above means you don't need to touch any component code to capture the funnel.

## Content & claims

The copy intentionally avoids making unsupported claims:

- The ₹5,000–₹6,000 annual savings figure is framed as a **hypothesis** to be tested with pilot participants, not a guarantee.
- The service is positioned as a **pilot in Bengaluru**, not a nationally available offering.
- A prominent safety disclaimer makes clear that SelfClap does not train people as electricians or plumbers.

If you edit the copy, keep the same tone — friendly, confident, practical, never aggressive or exaggerated.

## Accessibility notes

- Semantic landmarks (`<header>`, `<main>`, `<footer>`) and heading hierarchy.
- All form fields have associated labels; errors are announced with `role="alert"`.
- A visible skip-to-content link appears on first keyboard focus.
- Focus rings use a high-contrast amber ring.
- Icons are decorative (inline SVG); the hero illustration carries an `aria-label`.

## License

Private / unreleased. Replace this section once a license is chosen.
