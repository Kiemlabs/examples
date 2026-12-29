# Progressive enhancement · Find a workshop

Search with JavaScript off, then turn it on. The server still owns matching, while the enhanced form updates results in place.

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

Disable JavaScript and submit a search. Enable it and try a second query. Block the network once to force a normal navigation. Results are parsed from the same server response. Refresh, Back and direct links retain the query.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
