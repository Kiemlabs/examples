# View transitions · Three times a day

Open a print, then use Back. Follow the same landscape from the small frame into the large one.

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

Remove the view-transition-name on just one detail page and compare. These are native same-origin document transitions using CSS, independent of Kiem Motion. Reduced motion and unsupported browsers keep normal link navigation.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
