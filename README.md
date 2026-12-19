# Basavaraj Anil Chougale — Portfolio

Personal portfolio for **Basavaraj Anil Chougale** — Final-year BCA student (KLE's SSMS BCA College, Athani), IBM SkillsBuild Data Analytics with AI intern, and founder of the monetized YouTube channel **Basava Career Edu** (`@BasavaCareerEdu`).

## Highlights

- **Paper ↔ Screen dual-world design** driven by scroll position and a single-pass custom GLSL morphing 3D artifact (React Three Fiber + Three.js).
- **Directional color-slide box interactions** with synchronized foreground/background contrast transitions across KPIs, timeline, skills, projects, and certifications.
- **Pure YouTube thumbnail gallery** for **Basava Career Edu** with gentle click-to-play inline embeds and theatre expansion.
- **Circular dual-world portrait** blending seamlessly into both light Paper and dark Screen modes.
- **Interactive case studies** (`/work/[slug]`):
  - **IBM Data Analytics with AI** — live preprocessing explorer (mean imputation, IQR outlier capping, min-max normalization).
  - **RedBus & Instagram UI** — draggable `clip-path` comparison with Desktop / Mobile 375px viewport toggle.
  - **Python & ML Programs** — click-to-plot OLS linear regression sandbox (`R²` and MSE updated live).
- **13-credential filterable vault** with 1-click copy for IBM Credential ID `IBMACBHDAI0144`.
- **Interactive web CV** (`/resume`) plus downloadable original PDF resume.

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS 4 + CSS custom property themes
- **3D & Motion:** Three.js / React Three Fiber (custom GLSL shaders), GSAP (`ScrollTrigger`, `SplitText`), Lenis
- **APIs & Validation:** YouTube Data API v3 (`playlistItems.list` with 1h ISR fallback), Resend + Zod + rate limiting

## Local Development

```bash
pnpm install
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Optional Environment Variables

Copy `.env.example` to `.env.local` for live API integrations:

```env
YOUTUBE_API_KEY=
YOUTUBE_CHANNEL_ID=
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=onboarding@resend.dev
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

Without these keys, the portfolio renders all curated videos and validates contact submissions in preview mode cleanly.

## Build & Verify

```bash
pnpm run typecheck
pnpm run lint
pnpm run build
```

## Links

- **YouTube:** [Basava Career Edu](https://www.youtube.com/@BasavaCareerEdu)
- **Instagram:** [@basava_storylines](https://www.instagram.com/basava_storylines/)
- **LinkedIn:** [Basavaraj Chougale](https://www.linkedin.com/in/basavaraj-chougale-29969b326/)
