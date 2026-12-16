# Brightlane Digital: customer website

Marketing site for Brightlane Digital: services, products, free tools and a project brief form.

Built with Next.js 16 (App Router), TypeScript and Tailwind CSS 4.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where to change things

- `src/lib/site.ts`: business name, contact details, services, products, tool categories, FAQ
- `src/app/globals.css`: brand colours (red #C8102E and white)
- `src/components/LogoMark.tsx` and `src/app/icon.svg`: logo and favicon
- `src/app/api/enquiry/route.ts`: form handler, emails each enquiry via Resend (set `RESEND_API_KEY` in Vercel; see `.env.example`)

## Pages

Home, About, Services (+4 detail pages), Products (+6 detail pages), Guides (+3 articles), Free tools (13 tools), Plan a project (4-step brief), Contact, Privacy, Terms, Disclaimer, sitemap.xml, robots.txt.
