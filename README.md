# Md. Ashraful Alam — Portfolio

Personal portfolio website for **Md. Ashraful Alam**, a UI/UX designer in
Dhaka, Bangladesh, focused on e-commerce and brand landing pages.

Live site: https://ashraful-alam-uiux.github.io/my-portfolio/

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.5 (App Router, static export) |
| UI | React 19.3 |
| Language | TypeScript 7 |
| Styling | Tailwind CSS 4.3 |
| Animation | Motion 15 |
| Icons | Lucide React 1.x |
| Hosting | GitHub Pages (GitHub Actions) |
| Runtime | Node.js >= 20 (developed on Node 24; Node 26 LTS also works) |

Content lives in typed data files (`src/lib/data.ts`) rather than MDX, and
project visuals are hand-built CSS/SVG interface mockups — no stock photos,
no fake metrics. Optional items from the original tech list (Three.js /
React Three Fiber, Supabase, Resend, custom domain, Vercel) were intentionally
skipped: hosting is GitHub Pages static, and contact happens via
LinkedIn/Upwork.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build        # static export into out/
npm run typecheck    # tsc --noEmit
```

## Deployment (GitHub Pages)

Pushing to `main` triggers `.github/workflows/deploy.yml`, which:

1. Installs dependencies with `npm ci`
2. Builds with `NEXT_PUBLIC_BASE_PATH=/my-portfolio` so asset URLs resolve
   under the project-site path
3. Publishes the `out/` folder with `actions/deploy-pages`

One-time setup in the repository: **Settings → Pages → Build and deployment →
Source: GitHub Actions**.

The `basePath` is driven entirely by the `NEXT_PUBLIC_BASE_PATH` environment
variable (see `next.config.ts`), so local development serves from `/` while
the Pages build serves from `/my-portfolio/`.

## Structure

```
src/
  app/          layout, page, global styles (Tailwind v4 theme)
  components/   sections, motion helpers, CSS/SVG project mockups
  lib/data.ts   all site content (profile, projects, experience, skills)
public/         favicon, .nojekyll
.github/        Pages deploy workflow
```

## Contact

- LinkedIn: https://www.linkedin.com/in/md-ashraful-alam-2b9385329
- Upwork: https://www.upwork.com/freelancers/~01713dc951e7e4549d
- GitHub: https://github.com/ashraful-alam-uiux
