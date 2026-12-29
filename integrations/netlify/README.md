# Field trip · Netlify

Publish a static city walk and redirect its old URL on Netlify.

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

## Try the walk

The three stops use native HTML disclosures. The old route `/old-walk` lives only in [netlify.toml](./netlify.toml). The Kiem dev and preview servers do not read host-specific redirect rules.

Set the Netlify base directory to this folder if importing a monorepo. The config builds with Node 24 and publishes `dist/client`. On a Netlify preview, request `/old-walk` and check for a 301 to `/walk/`. The local test verifies the destination file exists. It does not call Netlify.

[Netlify file configuration](https://docs.netlify.com/build/configure-builds/file-based-configuration/)
