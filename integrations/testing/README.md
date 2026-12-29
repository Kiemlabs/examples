# Format · Node test runner

Test a frame quote from the pricing function through to the HTTP response.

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

## What the tests cover

1. Import the small TypeScript pricing function using Node's built-in type stripping.
2. Build the two pages, load the Node handler and make real Fetch requests in process.
3. Check how the receipt component renders, including invalid query strings and HEAD semantics.

Change the setup fee in `src/price.ts` and rerun `npm test` to see which assertions detect the change. To isolate one test after a build, run `node --test --test-name-pattern=receipt test.mjs`.

The test imports the generated `dist/server/entry.mjs` from the pinned Kiem build. This is a version-specific testing technique. It does not check TCP, browser interaction or deployment.
