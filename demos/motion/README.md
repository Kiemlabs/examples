# Motion · A changing horizon

Scroll down slowly, then reverse direction. Watch the line at the top and the three landscapes below.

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

Change fade-up to zoom-in. Run `npm run kiem -- why / --motion --source` to inspect the generated CSS. Motion is experimental. The last reveal needs CSS animation-trigger support. Try reduced motion. All three works stay visible.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
