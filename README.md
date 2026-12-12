# paranietharan.github.io

Personal profile hub built with Next.js (static export), Tailwind CSS, and deployed automatically to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Generate static export in `out/` |
| `npm run preview` | Serve the static `out/` build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checks |

## Updating Links & Profile Info

Edit [`lib/profile.ts`](./lib/profile.ts) to update your name, handle, tagline, avatar URL, or social links.

## Deployment

Pushes to `main` automatically run lint, typecheck, build `out/`, and deploy via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).
