# Esraa Amaireh Portfolio

Modern CV and portfolio website for Esraa Amaireh, focused on PHP, Drupal, Laravel, website QA, React, Next.js, Kotlin, Spring Boot, and API integrations.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- React

## Features

- Responsive portfolio homepage with hero CTAs, freelance service cards, experience, skills, projects, and contact links.
- Redesigned resume page with structured CV sections, sticky download action, experience cards, grouped skill pills, education, and certifications.
- Data-driven content from `src/data/portfolio.ts`.
- SEO and Open Graph metadata using the configured canonical domain `https://esraa-amaireh.dev`.
- Downloadable CV PDF from `public/Esraa_Amaireh_CV.pdf`.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

Run production checks:

```bash
npm run lint
npm run build
```

## Deploy on Vercel

Import the GitHub repository into Vercel and use the default Next.js framework preset with `npm run build` as the build command. Confirm the `esraa-amaireh.dev` domain is assigned to the production deployment in Vercel before publishing; the repository alone cannot confirm the dashboard domain assignment or DNS status.
