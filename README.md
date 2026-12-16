# Talal Malik — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript and Tailwind CSS.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in your details. On Vercel, add the
same variables under **Project Settings → Environment Variables**.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_EMAIL` | Email shown and linked on `/contact` |
| `NEXT_PUBLIC_PHONE` | WhatsApp number (digits only, with country code) |

## Content

- Projects: `data/projects.ts` (add `liveUrl` to show a "Live Demo" button)
- Skills: `data/skills.ts`
- CV: replace `public/Talal-Malik-CV.pdf`
- Site URL used for SEO (sitemap, robots, Open Graph): `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new). No extra
build settings are needed (`npm run build`).
