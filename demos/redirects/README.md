# Redirects · Follow the move

Trace two older URLs to the current reading room. Compare permanent and temporary moves in your network panel.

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

Try /library?from=map and /pop-up. Check the Location header and the preserved query. Change a rule to target a missing page and run check. The Node adapter handles the redirects. The static files alone cannot.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
