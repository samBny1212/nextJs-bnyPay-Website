# BNYPay website (Next.js)

Next.js 16 (App Router) port of the ASP.NET Core site in `../BNYPay.Web`. Same pages, URLs, markup, CSS and
behaviour. The original `site.css` is used unchanged, and every page was checked against the original with
pixel-level screenshot comparison (desktop, tablet and mobile; light and dark).

## Run

```bash
npm install
cp .env.example .env.local   # then fill in SMTP_PASSWORD
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
npm run lint && npm run typecheck
```

`SITE_URL` and `SITE_ALLOW_INDEXING` are read at build time (pages are pre-rendered), so rebuild after changing them.

## Where things are

| Path | What it is |
| --- | --- |
| `app/` | One folder per route, same URLs as the ASP.NET site (`/solutions/[slug]`, `/policies/[slug]`, …) |
| `app/contact/` | Contact form: `ContactForm.tsx` (browser validation), `actions.ts` (server action), `thank-you/` |
| `components/` | Header, footer, page hero, breadcrumbs, FAQ, CTA panel, onboarding journey, icons |
| `lib/content.ts` | All site content (port of `Services/SiteContent.cs`) — edit products, policies, officers here |
| `lib/site-enhancements.ts` | Port of `wwwroot/js/site.js` (menus, theme switch, reveal, carousel, hero, footer beam…) |
| `lib/enquiry/` | Enquiry validation, JSON-lines storage, SMTP email, rate limit (5 per IP per 10 min) |
| `lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts` | Metadata, canonical URLs, Open Graph/Twitter, JSON-LD, sitemap, robots.txt |
| `content/policies/` | Full policy documents (Markdown), rendered by `lib/policy-document.ts` |
| `styles/site.css` | The original stylesheet, unchanged |
| `next.config.ts`, `proxy.ts` | Security headers, 301 redirects, lowercase-URL redirects |

## Contact form

Enquiries are validated in the browser and again on the server, appended to
`App_Data/enquiries/enquiries-YYYY-MM.jsonl` (same record format as before) and emailed to
`SMTP_ENQUIRY_RECIPIENT`. The form works without JavaScript. On hosts with an ephemeral disk (Railway),
mount a volume at `/app/App_Data` or the stored copies are lost on redeploy (email still arrives).

## Deploy

`Dockerfile` + `railway.json` mirror the old setup: Railway builds the image and passes `$PORT`.
Set the variables from `.env.example` on the service.
