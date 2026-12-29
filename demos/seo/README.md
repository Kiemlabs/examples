# Search & sharing · The paper archive

Inspect the canonical link, Open Graph card, structured data and sitemap for this one exhibition.

## Run

Use Node 22.18+ and npm in this directory.

```sh
npm ci
npm run check -- --links --static
npm test
npm run preview
```

Run `npm run dev` for live edits. Change `src/pages/index.kiem` first. Publish only dist/client on a static host.

## Try a change

Run npm run kiem -- check --seo --deny-warnings. Remove the canonical, repeat and inspect the diagnostic. Set your own site URL everywhere before deploying. JSON-LD here is literal author text. The SVG is a local illustration, replace it with a supported raster card before social sharing.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
