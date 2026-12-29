# Index cards · Docs MCP

Search Kiem docs and retrieve one section at the same revision.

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

## Two tools, one revision

The browser demo and default CLI use two local samples, not copies of live documentation. Follow a card to see how the first call chooses a section and how the second checks version, revision and section identity. The returned Markdown is displayed as escaped text.

~~~sh
npm run lookup -- data-show
npm run lookup -- motion
~~~

For a real read-only request to [Kiem Docs MCP](https://mcp.kiem.build/mcp), pass `--live` first. Only the CLI makes outbound requests. Use public search terms only.

~~~sh
npm run lookup -- --live data-show
~~~

The live command needs internet access. It searches the newest indexed release and prints the returned JSON. The client targets this stateless, JSON-only service. It is not a general MCP SDK. The fixture checks that `get_docs` receives both values from `search_docs`, and the test suite injects a mismatched revision to exercise the error path.
