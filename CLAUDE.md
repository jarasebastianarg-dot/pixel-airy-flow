@AGENTS.md

# Commands
- Install. The lockfile points to a mirror that cloud sessions can't reach; the same files are on npm:
  `sed -i -E 's#https://europe-west[0-9]+-npm\.pkg\.dev/lovable-core-prod/sandbox-npm-cache/#https://registry.npmjs.org/#' bun.lock && bun install --frozen-lockfile; git checkout -- bun.lock`
  Run it before editing dependencies: the last step restores bun.lock. Never commit the rewritten lockfile or add package-lock.json.
- Check every change: `bunx tsc --noEmit`, then `bun run build`.
- See the pages: `bun run dev --host 127.0.0.1 --port 4200`. Take screenshots at desktop width and at 390px, in English (`/...`) and Spanish (`/es/...`). `bun run preview` returns a 500.
- `bun run lint` already fails on main with formatting errors. Don't fix those inside an unrelated change.

# Conventions
- Every page exists in English at `/...` and in Spanish at `/es/...`. Change both together.
- Case studies: `src/i18n/es/*.ts` is keyed by the exact English string passed to `tr()`. If you change the English text, change its key too, or the Spanish page silently shows English.
- Use `LocalLink` for internal links, so visitors stay in their language.
- New page: add it to `public/sitemap.xml` with its language pair, and to `public/llms.txt`.
- Keep the `contact_click` and `cta_click` events working (`src/lib/analytics.ts`).

# Gotchas
- Production is `main` on Vercel. The build picks the Vercel preset by itself: don't change `vite.config.ts` for that.
- Most large PNG and JPG files in `public/media` are not used by any page; pages load the `.webp` versions.

# Rules
- Every change goes through a pull request to `main`. Never merge, force-push or rewrite pushed history.
- This repository is public: no personal data, and no Claude session or project links in commits, pull requests or comments.
- Never invent facts, prices, results or testimonials. Ask for them.
