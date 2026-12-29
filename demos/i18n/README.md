# Languages · Choose a walk

Switch languages on a detail page. Each translation has its own public path. One walk exists only in Dutch.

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

In src/walks.ts add a French edition of the second walk. The route and language links come from the same object. Update the intentional missing-edition assertion. This example uses ordinary Kiem paths and local data, without a dedicated i18n API.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
