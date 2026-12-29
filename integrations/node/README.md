# Clockroom · Node.js

Compare the time in three cities on a request-rendered clock.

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

## From static to dynamic

The home page is static. Follow a link to `/clock/?city=ghent` and refresh the reading. The loader in `src/pages/clock.page.ts` takes the time from the server at request time. A fixed map constrains the available time zones. Unknown city keys return 404.

Run `npm run kiem -- why /clock/ --server` to see why this route needs Node. Keep the entire dist directory together for production. The clock is a snapshot and never polls the server.
