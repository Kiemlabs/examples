# Zero JS · An evening of type

Explore the programme, inspect a room and navigate to a workshop. Every interaction here is native HTML.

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

Run npm run kiem -- check --static --max-js 0. Add a Kiem counter, rebuild and see the JS budget catch the change. The tests reject script tags on both pages.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
