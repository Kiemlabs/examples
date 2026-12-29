# Content · Notes from the bindery

Read a pair of workshop notes. The list and the detail pages come from one folder of Markdown files.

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

Add a Markdown file in src/notes named after a URL slug. Start with a level-two heading. Rebuild to get the new link and page. This is a local collection built with import.meta.glob. Use trusted author content only.

Run `npm run kiem -- why / --js --server` to see which choices add browser code or require a server. This project pins Kiem 0.0.1-alpha.8. The example uses fictional sample data.
