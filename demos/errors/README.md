# Error pages · A planned outage

Open a missing shelf or deliberately fail a request. Each path returns a custom HTML page with the original error status.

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

Open the built preview. The failure on /outage/ is intentional and should log a diagnostic on the server. Compare dev diagnostics with the visitor-facing production page. The 500 test also verifies no-store and the absence of the exception detail.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
