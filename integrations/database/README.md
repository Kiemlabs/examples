# Side B · SQLite

Search a small music catalogue with parameterised SQLite queries on Node.

## Run locally

Use Node.js 22.18+ and npm in this folder. The project pins Kiem 0.0.1-alpha.8.

~~~sh
npm ci
npm run dev
~~~

Open the printed local URL. Stop the dev server before checking the production build.

~~~sh
npm run check
npm test
npm run preview
~~~

The test command builds the project and checks its output. Run `npm start` to serve the production bundle on Node.

## Search the archive

Visit `/?q=halo` and compare the two records with the full list at `/`. The request loader calls a prepared statement in `src/catalogue.ts` with the same bound value for both fields. The database never ships to the browser.

This example uses Node's built-in `node:sqlite`. Some Node releases print an experimental warning. Each server process creates a new in-memory collection on startup. It has no writes from visitors or persistent storage. SQLite's built-in lower() handles ASCII case folding. For real collections, choose a persistence layer, locale-aware search and pagination.
