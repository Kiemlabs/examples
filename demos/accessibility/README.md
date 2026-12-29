# Accessibility · Plan a quiet visit

Use Tab, Shift + Tab, Space and Enter to explore opening times and select a visit. Try the skip link and zoom to 200%.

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

Move through the page using only a keyboard. Press Escape to dismiss the native popover. Disable animations in the OS. Inspect the error for an empty selection. A manual screen reader review is still valuable.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
