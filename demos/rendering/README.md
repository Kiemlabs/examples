# Rendering · Two clocks

Compare a timestamp fixed during the build with one generated for each request. Both show UTC.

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

Refresh the live page twice. Rebuild and compare the home page clock. Run npm run kiem -- why /live --server to see the request boundary. For live editing, dev can re-render static pages. Use preview for the comparison.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
