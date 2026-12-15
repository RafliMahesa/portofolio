# Muhammad Rafli Mahesa — Portfolio

Next.js 16 + Tailwind CSS 4.

## Develop

```bash
npm install
npm run dev
```

## Deploy on Vercel

Import the repo at [vercel.com/new](https://vercel.com/new). Next.js is detected automatically; no settings or env vars needed. Every push to `main` redeploys.

## Run with Docker (VPS)

```bash
docker compose up -d --build
```

The site is served on port 3000. Put a reverse proxy such as Caddy or Nginx in front for HTTPS.

## Updating content

- Text for each section: `src/data/` (`experience.ts`, `projects.ts`, `skills.ts`, `contact.ts`).
- Technology names and logos: `src/lib/tech.ts`. Add a key there, then use it in the data files.
- CV download: replace `public/cv-muhammad-rafli-mahesa.pdf`.
- Project screenshots: `public/projects/`. Organization logos: `public/logos/`.
- Favicon: `src/app/icon.svg`, `src/app/apple-icon.png`, `src/app/favicon.ico`.
