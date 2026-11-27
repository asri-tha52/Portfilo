# Asritha Moyya — AI & Backend Software Engineer Portfolio

Production portfolio website for **Asritha Moyya** built with React, TypeScript, Vite, Tailwind CSS v4, and Three.js.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite 8
- **Styling**: Tailwind CSS v4 (Light & Dark themes with persistent preference)
- **3D & Graphics**: Three.js (`Scene3D`), interactive particle canvas (`BackgroundParticles`), Canvas Confetti
- **Icons**: Lucide React & custom social vector icons

## Repository Structure

```text
asritha-moyya-portfolio/
├── public/
│   ├── asritha-moyya.jpg          # Profile photograph
│   └── Asritha_Moyya_Resume.pdf   # Official downloadable resume PDF
├── src/
│   ├── components/                # Modular UI sections & interactive components
│   ├── data/
│   │   └── portfolio.ts           # Centralized content & link configuration
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.example                   # Environment variable template
├── .gitignore
├── index.html
├── package.json
├── vercel.json                    # Vercel build & SPA rewrite configuration
└── vite.config.ts
```

## Quick Start (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Copy environment template for local overrides
cp .env.example .env.local

# 3. Start development server
npm run dev

# 4. Run linter & production build check
npm run lint
npm run build
```

## Updating Portfolio Content

All personal information, links, skills, projects, internships, education, certifications, and leadership roles are centralized in `src/data/portfolio.ts`:

- Update text, projects, or URLs directly in `src/data/portfolio.ts` without modifying React components.
- Replace `public/asritha-moyya.jpg` to update the portrait photo.
- Replace `public/Asritha_Moyya_Resume.pdf` to update the downloadable resume PDF.

## Deployment (GitHub + Vercel CI/CD)

1. Push the `main` branch to your GitHub repository `asritha-moyya-portfolio`.
2. Import `asritha-moyya-portfolio` in [Vercel](https://vercel.com/new).
3. Vercel automatically detects Vite and `vercel.json`:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Production Branch**: `main`
4. (Optional) Add `VITE_CONTACT_ENDPOINT` (e.g., Formspree URL) under **Project Settings -> Environment Variables** in Vercel to enable direct form submissions without a mail client.
5. Every subsequent `git push origin main` automatically triggers a new Vercel production deployment.
