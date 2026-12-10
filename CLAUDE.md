# Sebastián Jara · Portfolio (jarasebastian.online)

Personal portfolio of a freelance brand designer and strategist. Its job is to bring
freelance clients and job contacts, and to be found in Google and in AI search
(ChatGPT, Perplexity, Gemini, Copilot). Read AGENTS.md too.

## Working with the owner
- The owner is not technical. Explain in plain Spanish (Argentina, "vos"), step by step.
- Every change goes through a pull request to `main`; the owner approves and merges it.
  Never merge, never force-push, never rewrite pushed history (the repo is still linked to Lovable).
- The repo is public: no personal data and no Claude session links in commits or PRs.
  PR descriptions: one short line.
- Never invent facts, prices, results or testimonials. Ask for them.
- Ask before changing anything outside the repo (DNS in IONOS, Vercel settings, Google accounts).

## Stack and deploy
- TanStack Start (React, SSR) + Vite + Tailwind, built with bun. Hosted on Vercel
  (production = `main`, the build picks the `vercel` preset by itself; do not change vite.config.ts).
- Domain at IONOS. Google Search Console (domain property) and GA4 (G-NHX7CSFHDW) are set up.
- `bun.lock` references a private Lovable npm cache; if `bun install --frozen-lockfile` fails,
  install without the lockfile in a scratch copy to build and test. Never add package-lock.json.
- Check a change: `bunx tsc --noEmit`, then `bun run build`.

## Where things live
- Pages: `src/pages/*` (home, service, landing, projects/*). Route files in `src/routes/*` are thin
  wrappers; every page exists in English at `/...` and in Spanish at `/es/...`.
- Language comes from the URL (`src/i18n/locale.ts`, `LanguageContext.tsx`). Use `LocalLink`
  for internal links so they stay in the current language.
- Copy: home in `src/i18n/dictionary.ts`; case studies use English strings in the page plus
  Spanish in `src/i18n/es/*.ts` (`tr()`); services in `src/lib/services.ts`; keyword landing pages
  (one page per real search, EN/ES pairs) in `src/lib/landings.ts`.
- SEO: `src/lib/seo.ts` (meta, canonical, hreflang, JSON-LD), `src/lib/caseMeta.ts` (case study heads),
  `public/sitemap.xml`, `public/robots.txt`, `public/llms.txt`. When adding a page, add it to the
  sitemap (with hreflang pair) and to llms.txt.
- Images: `public/media/*` (WebP), social images in `public/og/*` (1200×630).
- Analytics: `src/lib/analytics.ts` sends `contact_click` (email, LinkedIn, copy email) to GA4.

## SEO approach (agreed with the owner)
- One short page per real buyer search ("compact keywords"); keywords come from Google
  suggestions and, later, from Search Console queries.
- Write citable answers: direct questions and answers, real numbers, no hidden content in
  accordions/tabs, structured data that matches the visible text.
- Pending ideas: price guide pages (needs the owner's price ranges), testimonials,
  mobile LCP (entry animations hide content until hydration).
