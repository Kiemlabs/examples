# Letterpress · Vercel

Publish a static type specimen with two print styles and a custom 404.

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

## Print and publish

Open either edition and view the browser print preview. The print stylesheet strips the navigation and illustration. Both pages use installed fonts so the exact rendering varies by device.

For a Vercel project, use this folder as its root, choose the Other preset and Node 24, and keep the settings from [vercel.json](./vercel.json). The build publishes only `dist/client`. Verify `/serif/`, `/sans/` and an unknown path in your preview deployment. The test only checks local files. This example does not provision serverless functions.

[Project configuration reference](https://vercel.com/docs/project-configuration/vercel-json)
