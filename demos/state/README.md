# Local state · Set your studio hours

Pick a workspace, filter by format and adjust your visit. Reload to reset the controls.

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

Change the initial number in data-state, the matching output and the slider together. Compare the JS trace before and after removing the select and both filter panels. These controls are local to the page.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
