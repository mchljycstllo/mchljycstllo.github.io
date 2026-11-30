# Michael Jay Castillo — Developer Portfolio

A portfolio for Michael Jay Castillo, a full-stack software developer based in the Philippines. It includes six professional case studies, a career timeline, technical skills, contact links, and a downloadable résumé.

## Stack and architecture

The site uses Next.js App Router, TypeScript, and Tailwind CSS. Typed content records drive the project routes, homepage, sitemap, and metadata. Next.js exports the site to `out/` as static files, including the custom 404 and the approved résumé PDF. No server or database is required.

## Local development

Use Node.js 22.23.5 and npm 10.8.2.

```sh
npm ci
npm run dev
```

## Validation

```sh
npm run lint
npm run typecheck
npm run format:check
npm run test:unit
npm run build
npx playwright install chromium
npm run preview
```

With the static preview running, run `npm run test:e2e` in a second terminal.

## GitHub Pages

The workflow validates changes to `main` and pull requests. An authorized manual run builds and uploads the static export for GitHub Pages, with `main` as the source revision. The planned production URL is `https://mchljycstllo.github.io`.

## Accessibility and illustrations

The site supports keyboard navigation, a skip link, light and dark themes, and reduced-motion preferences. Project illustrations are original conceptual diagrams of engineering ideas. Each illustration is labeled, and employer product screenshots are excluded.
