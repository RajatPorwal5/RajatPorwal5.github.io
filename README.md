# Rajat Porwal — Professional Portfolio

Personal website for Rajat Porwal — Staff Site Reliability Engineer, CNCF speaker, and cloud-native platform engineer.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, static export) |
| UI | [React 19.2](https://react.dev/) with [React Compiler](https://react.dev/learn/react-compiler) |
| Language | [TypeScript 5.9](https://www.typescriptlang.org/) (strict mode) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| Bundler | [Turbopack](https://nextjs.org/docs/app/api-reference/turbopack) (Next.js 16 default) |
| Linting | [ESLint 9](https://eslint.org/) flat config + `eslint-config-next` |

## Features

- Professional profile with experience, skills, talks, and certifications
- Blog section linking to Medium articles (extensible for future posts)
- Resume PDF download
- Updated Cloudera experience (Jul 2024 — Present)
- Static export — deploy anywhere (Vercel, GitHub Pages, Netlify, S3)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality Checks

```bash
npm run lint       # ESLint 9 (flat config)
npm run typecheck  # TypeScript strict check
npm run build      # Production static export
```

```bash
npm run build
```

Static files are output to the `out/` directory.

## Deploy

### Vercel (recommended)

```bash
npx vercel
```

### GitHub Pages

This repo includes a GitHub Actions workflow (`.github/workflows/deploy-github-pages.yml`) that builds and deploys automatically on push to `main`.

1. Create a GitHub repository and push this project to the `main` branch.
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually). The site will be published at:
   - **Project site:** `https://<username>.github.io/<repo-name>/`
   - **User site** (if repo is `<username>.github.io`): `https://<username>.github.io/`

```bash
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/<username>/<repo-name>.git
git push -u origin main
```

## Customization

- **Profile data**: Edit `src/data/profile.ts` to update experience, skills, blogs, etc.
- **Resume PDF**: Edit `scripts/resume.html`, then run `npm run resume:pdf` to regenerate both PDFs:
  - `public/resume/RajatP_Devops.pdf` — light body + dark header (site download)
  - `scripts/resume/RajatP_Devops_Dark.pdf` — full dark theme (repo only, not deployed)
  - Use `npm run resume:pdf:light` or `npm run resume:pdf:dark` to rebuild one variant
- **Styling**: Theme colors are defined in `src/app/globals.css`

## Project Structure

```
src/
├── app/           # Next.js app router (layout, page, styles)
├── components/    # UI sections (Hero, Experience, Blog, etc.)
└── data/          # Profile content (single source of truth)
public/
└── resume/        # Light resume PDF (linked from the site)
scripts/
└── resume/        # Dark resume PDF (repo only)
```
