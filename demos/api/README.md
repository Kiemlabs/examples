# API · Print room quotes

Read the price list as JSON or submit a quantity to get a quote in cents. Try a number above 50.

## Run

Use Node 22.18+ and npm in this directory.

```sh
npm ci
npm run check -- --links
npm test
npm run preview
```

Run `npm run dev` for live edits. Change `src/pages/index.kiem` first. Keep the complete dist directory for Node and run node dist/server.mjs.

## Try a change

Edit the unit price in src/pages/api/quote.ts. Both methods share one value. GET returns JSON, POST accepts form data, and unsupported methods return 405. The test also checks duplicate and cross-origin requests.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
