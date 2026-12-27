# Mutual Auto & Tire Service

Static website for Mutual Auto & Tire Service in Tukwila, WA.

## Development

Requires Node.js and npm.

```sh
npm install
npm run dev
```

## Scripts

- `npm run dev` — start the local development server
- `npm run build` — build the static site into `dist/`
- `npm run preview` — preview the production build locally
- `npm run typecheck` — run TypeScript type checking
- `npm run lint` — run ESLint
- `npm run test` — run unit tests with Vitest

## Hosting on GitHub Pages

The Vite build uses relative asset paths (`base: "./"`), so the contents of `dist/` can be hosted directly on GitHub Pages under either a custom domain or a repository subpath (`https://<username>.github.io/<repo>/`).
