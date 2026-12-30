# Gujarat Sales — website

Marketing site for Gujarat Sales (Ahmedabad): agriculture, food dehydration, machinery and B2B products.
Built with Next.js 16 (App Router, Turbopack), React 19 and Tailwind CSS 4. Every page is statically prerendered; the only server code is the contact-form action, which sends email through [Resend](https://resend.com).

## Local development

Requires Node.js 20.9 or newer.

```bash
npm ci
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Script              | What it does                     |
| ------------------- | -------------------------------- |
| `npm run dev`       | Dev server with hot reload       |
| `npm run build`     | Production build                 |
| `npm start`         | Serve the production build       |
| `npm run lint`      | ESLint                           |
| `npm run typecheck` | TypeScript check without output  |

## Environment variables

| Name                   | Required          | Purpose                                                                                                   |
| ---------------------- | ----------------- | --------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Yes in production | Public URL, e.g. `https://gujaratsales.org`. Used for canonical URLs, Open Graph, `sitemap.xml` and `robots.txt`. On Vercel it falls back to the project's production domain. |
| `RESEND_API_KEY`       | Yes               | Resend API key used by the contact form                                                                    |
| `RESEND_FROM`          | Yes               | Sender address on a domain you have verified in Resend                                                     |
| `RESEND_TO`            | Yes               | Recipient address(es), comma-separated                                                                     |

If the Resend variables are missing, the contact form shows "Email service is not configured" and the rest of the site still works.

## Deploy

### Vercel (recommended)

1. Push this repo to GitHub and choose **Import Project** on Vercel. The framework (Next.js) is detected automatically, so no build settings are needed.
2. Add the environment variables above under **Settings → Environment Variables**.
3. Deploy, then add your custom domain and set `NEXT_PUBLIC_SITE_URL` to it.

### Any Node host (VPS, Render, Railway and similar)

```bash
npm ci
npm run build
npm start          # listens on $PORT, default 3000
```

Put it behind HTTPS (nginx, Caddy or the platform's proxy). The site sends an HSTS header, so serve it only over HTTPS.

## Production optimizations

- **Images:** photos go through `next/image`, which serves them in AVIF/WebP at responsive sizes and caches them for 31 days. Above-the-fold hero images are preloaded. The Unsplash photos are placeholders; replace them in `components/ui.tsx` and `app/products/page.tsx`. To use local photos, put them in `/public` and use paths like `/photos/farm.jpg`.
- **Fonts:** `next/font` self-hosts every font. The Gujarati font is not preloaded because only the Gujarati toggle on `/machinery` uses it.
- **SEO:** sets `metadataBase`, per-page canonical URLs and Open Graph and Twitter cards. Includes a generated `sitemap.xml` and `robots.txt`, a small favicon and Apple touch icon, and a 1200×630 social preview image (`app/opengraph-image.jpg`).
- **Security headers:** HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` and `Permissions-Policy`, plus a hidden `X-Powered-By` header (configured in `next.config.ts`).

## Content

- Contact details (phones, emails, address, GSTIN) live in `lib/site.ts`. Edit them there and every page updates.
- Spec tables, product lists and Bio-CBG figures live in `lib/content.ts`.
- Photos are in `public/images/`, and the dehydrator video is in `public/videos/`.
- The client's raw material (PDFs, the original video, zips) is kept in `client-assets/`. That folder is git-ignored and never deployed.

## Before going live

- Replace the remaining Unsplash placeholder photos (hero and a few product cards) with your own.
- Make sure `md@gujaratsales.org` receives email.
