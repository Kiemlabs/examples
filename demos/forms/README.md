# Forms · Make a reading pass

Choose up to four seats. Try five to see a server error, then send a valid request. No seat is reserved.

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

Remove the 303 response in src/pages/index.page.ts to explore returning HTML directly. Compare the 422 for invalid seats with the redirect to a printable pass. Turn JavaScript off and submit again.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
