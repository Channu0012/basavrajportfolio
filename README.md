# Basavaraj Anil Chougale — Portfolio

Clean multi-page portfolio for **Basavaraj Anil Chougale** — Final-year BCA student (KLE's SSMS BCA College, Athani), IBM SkillsBuild Data Analytics with AI intern, and founder of **Basava Career Edu** (monetized) and **Basava Tech**.

## Pages

- **`/`** — Overview with portrait, verified metrics, selected projects, both YouTube channels, pure click-to-play video gallery, and featured certifications.
- **`/about`** — Education timeline (SSLC 91.68%, PUC Science 77.83%, KLE's SSMS BCA), IBM SkillsBuild internship, categorized technical skills, languages, and achievements.
- **`/work` & `/work/[slug]`** — Case studies with interactive browser demos:
  - **IBM Data Analytics with AI** — missing-value imputation, IQR outlier capping, and normalization explorer.
  - **RedBus & Instagram UI** — draggable comparison slider with Desktop / Mobile 375px toggle.
  - **Python & ML Programs** — click-to-plot OLS linear regression sandbox (`R²` & MSE).
- **`/creator`** — **Basava Career Edu** (`@BasavaCareerEdu`), **Basava Tech** (`@basavatech`), and **`@basava_storylines`** with channel filter tabs and pure 16:9 click-to-play thumbnails.
- **`/credentials`** — Searchable, filterable vault of all 13 verified certifications and honors with 1-click copy for `IBMACBHDAI0144`.
- **`/contact`** — Direct contact cards and rate-limited Zod-validated form.
- **`/resume`** — Printable interactive CV and downloadable original PDF resume.

## Tech Stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS 4 + Light/Dark design tokens (`Plus Jakarta Sans` + `JetBrains Mono`)
- Lucide React + custom minimal brand SVG marks
- Resend + Zod + rate limiting, YouTube Data API v3 (`1h` ISR fallback)

## Local Development

```bash
pnpm install
pnpm run dev
```

## Verify

```bash
pnpm run typecheck
pnpm run lint
pnpm run build
```

## Links

- **YouTube (Monetized):** [Basava Career Edu](https://www.youtube.com/@BasavaCareerEdu)
- **YouTube (Tech):** [Basava Tech](https://youtube.com/@basavatech)
- **Instagram:** [@basava_storylines](https://www.instagram.com/basava_storylines/)
- **LinkedIn:** [Basavaraj Chougale](https://www.linkedin.com/in/basavaraj-chougale-29969b326/)
