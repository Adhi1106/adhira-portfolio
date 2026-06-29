# Adhira Praveen — Portfolio

A premium, animated personal portfolio built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and hand-rolled **shadcn/ui**-style primitives.

The visual language (deep warm aubergine canvas, wine + denim accents, cream text) is derived directly from the colours in the hero illustration, so the whole site feels of a piece with the artwork rather than like a generic template.

## Run it locally

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

To build for production:

```bash
npm run build
npm run start
```

## Edit your content

**Everything you'll want to change lives in one file:** [`lib/content.ts`](lib/content.ts).

Names, copy, skills, projects, experience, hobbies, contact details, social links — all of it is plain data. Edit the text, save, and the page updates. You shouldn't need to touch the components for normal content changes.

A few specifics:
- **Add a real project / fill a placeholder:** find the `projects` array in `lib/content.ts`. Each project has `title`, `description`, `tech`, `status`, `github`, and `demo`. The four future projects (CareerOS, UniView, RevWiki, Bloopy-Boop) are already stubbed with `status: "Coming soon"` — just flesh them out when ready.
- **Live demo / repo links:** GenWebly's demo is set to `"#"` (update it once the live URL is handy). GitHub links point to your profile; swap in per-repo URLs as you publish them.
- **Resume:** replace `public/resume.pdf` with a newer file using the same name and the Download Resume buttons keep working.
- **Hero image:** `public/hero.png` is your illustration with the background removed. Drop in a new transparent PNG with the same name to swap it.

## Tech notes

- **Fonts** (Fraunces / Inter / JetBrains Mono) load via `<link>` in `app/layout.tsx` so the project builds in offline/sandboxed environments without fetching fonts at build time.
- **shadcn/ui primitives** (`button`, `badge`, `input`, `textarea`) are implemented by hand in `components/ui/` using `class-variance-authority` — no CLI/registry step required.
- **Contact form** has no backend; Send composes a `mailto:` link so it works anywhere with zero setup. Wire it to an API route or a service like Formspree later if you want server-side handling.
- **Images** are set to `unoptimized` in `next.config.mjs` for host portability (deploy to any static host or Vercel without extra config).
- Respects `prefers-reduced-motion` — animations gracefully tone down for users who ask for it.

## Project structure

```
app/
  layout.tsx      SEO metadata + font links
  page.tsx        assembles the sections in order
  globals.css     palette tokens, glass / glow / grain utilities
lib/
  content.ts      ← single source of all site copy & data
  utils.ts        cn() helper
components/
  Hero, Skills, Projects, Community, Beyond, Contact, Footer  (sections)
  Navbar, ScrollProgress, ScrollToTop, PageIntro, Background    (chrome)
  Reveal, SectionHeader, Icon                                   (helpers)
  ui/             button, badge, input, textarea
public/
  hero.png        illustration (background removed)
  resume.pdf      downloadable résumé
```

---

Designed & built for Adhira Praveen.
