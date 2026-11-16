# Akateeminen yhteiskunta ry – verkkosivut

Built with [Next.js](https://nextjs.org) (App Router) and [Tailwind CSS](https://tailwindcss.com) v4. Every page is prerendered as static HTML at build time.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Structure

- `src/app/` – pages (`/`, `/tapahtumat`, `/toimijat`), root layout, global styles and theme tokens (`globals.css`)
- `src/components/` – shared nav, footer and the `Reveal` fade-in wrapper
- `src/lib/site.ts` – contact email and Instagram link
- `public/` – logo and photos

The old `*.html` URLs redirect permanently to the new paths (see `next.config.ts`).

## Hosting

Deployed on Vercel from the GitHub repository: pushes to `main` go to production, and other branches and pull requests get preview deployments. No extra configuration is needed; Vercel detects Next.js automatically.
