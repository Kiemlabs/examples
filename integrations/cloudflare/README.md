# Breakwater · Cloudflare Workers

Read a tide note from a Worker with an optional KV binding.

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

## Run the Worker without an account

Open a station. The embedded bulletin appears if the optional KV namespace is absent or the key is empty. The home page is a static asset and the station loader executes in the Worker. Tests call the built Worker with a fake KV binding.

For a real namespace, add this property alongside `cloudflare` in `kiem.config.json`, with your own namespace ID. Set a short text value for `pier` or `bay`. The loader reads only those keys.

~~~json
"cloudflareBindings": {
  "kv_namespaces": [{ "binding": "SURF", "id": "YOUR_NAMESPACE_ID" }]
}
~~~

Rebuild, then use an installed Wrangler CLI with `wrangler dev --config dist/wrangler.jsonc`. Local Wrangler storage is separate from production. Kiem preview does not provision KV. Review the generated name and bindings before any deployment.
