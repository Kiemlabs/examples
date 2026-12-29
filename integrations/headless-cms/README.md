# Marginalia · Headless CMS

Build a static journal from a fixture or a remote JSON feed.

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

The test command builds the project and checks its output.

## Connect a feed

Run with no configuration for the offline sample. To use your own public CMS, expose a trusted HTTPS endpoint returning the same array of objects as [src/notes.json](./src/notes.json). Each note needs a title of 1–100 characters and text of 1–800 characters. Provide 1–20 published notes. In a POSIX shell, replace the example URL before running the build.

~~~sh
KIEM_NOTES_URL=https://cms.example.org/notes.json npm run build
~~~

The static loader fetches on the build machine, validates plain text and lets Kiem escape it. A configured feed error fails the build. There is no browser request to the CMS and no webhook. Rebuild to publish changes. The test substitutes a local Fetch response for the remote data.
