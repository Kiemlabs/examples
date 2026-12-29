# Images · A responsive print

Resize the window and inspect the chosen image URL in your browser. A narrow portrait crop gives way to a wide landscape.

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

Try different widths in the picture source and compare currentSrc in the inspector. Only the lower print is lazy loaded. These original SVG variants illustrate art direction and sizing. They are hand-authored assets, with no image service or automatic Kiem optimizer.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
