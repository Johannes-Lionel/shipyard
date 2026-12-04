# ShipYard

A product catalog storefront built with Next.js and TypeScript.

- Repository: https://github.com/Johannes-Lionel/shipyard
- GitHub Pages URL (after the first successful deployment): https://johannes-lionel.github.io/shipyard/
- Lighthouse Performance (Mobile): 100 (production static export, local Lighthouse 13.7.0 audit; deployed audit pending).

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000/shipyard/](http://localhost:3000/shipyard/). Run `npm run build` to create the static site in `out/`.

## Deploy

The GitHub Actions workflow deploys `out/` to GitHub Pages when changes are pushed to `main`. Enable **Settings > Pages > Source > GitHub Actions** in the repository.

Products live in `app/data/products.ts`. Add a product there and it will appear in the catalog and get a detail page at `/products/[id]`.
