# Inkshop · Docker

Run a print cost calculator in a small Node container with a health check.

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

## Run in Docker

From this directory with Docker running, build and start the two-stage image.

~~~sh
docker build -t kiem-inkshop .
docker run --rm -p 127.0.0.1:3000:3000 kiem-inkshop
~~~

Open http://127.0.0.1:3000/ and enter a run size. The second stage runs the built server as the node user with only the dist directory. The image health check calls `/api/health/`. The calculator stores nothing. These in-process tests cover the same endpoints but do not start a container.
