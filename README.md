# Kiem examples

Start with a working page. Change one thing, run the checks and inspect what reaches the browser.

Each folder is an independent [Kiem](https://kiem.build/) project pinned to 0.0.1-alpha.8. Use Node.js 22.18+ and npm. No global installation, workspace, accounts or credentials are needed to try the local examples.

~~~sh
git clone https://github.com/Kiemlabs/examples.git
cd examples/demos/forms
npm ci
npm test
npm run preview
~~~

Open the address printed by the CLI. Ask for five seats, then two. Check the different status codes in the network panel. Stop the preview and use `npm run dev` to edit the project.

~~~sh
npm run kiem -- why / --js --server
npm run kiem -- check --links --max-js 0
~~~

The form needs a server even though the built page sends no browser JavaScript. For an example that can run entirely on a static host, try [zero JS](demos/zero-js).

## Feature demos

| Example | Try this | Target | JS / CSS (B) |
| --- | --- | --- | ---: |
| [Accessibility](demos/accessibility) | Use Tab, Shift + Tab, Space and Enter to explore opening times and select a visit. Try the skip link and zoom to 200%. | Static | 0 / 3195 |
| [API](demos/api) | Read the price list as JSON or submit a quantity to get a quote in cents. Try a number above 50. | Node | 0 / 2331 |
| [Content](demos/content) | Read a pair of workshop notes. The list and the detail pages come from one folder of Markdown files. | Static | 0 / 2331 |
| [Error pages](demos/errors) | Open a missing shelf or deliberately fail a request. Each path returns a custom HTML page with the original error status. | Node | 0 / 2331 |
| [Forms](demos/forms) | Choose up to four seats. Try five to see a server error, then send a valid request. No seat is reserved. | Node | 0 / 2331 |
| [Languages](demos/i18n) | Switch languages on a detail page. Each translation has its own public path. One walk exists only in Dutch. | Static | 0 / 2331 |
| [Images](demos/images) | Resize the window and inspect the chosen image URL in your browser. A narrow portrait crop gives way to a wide landscape. | Static | 0 / 2457 |
| [Motion](demos/motion) | Scroll down slowly, then reverse direction. Watch the line at the top and the three landscapes below. | Static | 0 / 5885 |
| [Progressive enhancement](demos/progressive-enhancement) | Search with JavaScript off, then turn it on. The server still owns matching, while the enhanced form updates results in place. | Node | 1040 / 2331 |
| [Redirects](demos/redirects) | Trace two older URLs to the current reading room. Compare permanent and temporary moves in your network panel. | Node | 0 / 2331 |
| [Rendering](demos/rendering) | Compare a timestamp fixed during the build with one generated for each request. Both show UTC. | Node | 0 / 2397 |
| [Search & sharing](demos/seo) | Inspect the canonical link, Open Graph card, structured data and sitemap for this one exhibition. | Static | 0 / 2331 |
| [Local state](demos/state) | Pick a workspace, filter by format and adjust your visit. Reload to reset the controls. | Static | 4758 / 2401 |
| [View transitions](demos/view-transitions) | Open a print, then use Back. Follow the same landscape from the small frame into the large one. | Static | 0 / 3335 |
| [Zero JS](demos/zero-js) | Explore the programme, inspect a room and navigate to a workshop. Every interaction here is native HTML. | Static | 0 / 2412 |

## Integrations

| Example | Try this | Target | JS / CSS (B) |
| --- | --- | --- | ---: |
| [Breakwater](integrations/cloudflare) | Read a tide note from a Worker with an optional KV binding. | Workers | 0 / 2305 |
| [Side B](integrations/database) | Search a small music catalogue with parameterised SQLite queries on Node. | Node | Request |
| [Inkshop](integrations/docker) | Run a print cost calculator in a small Node container with a health check. | Node | 0 / 2427 |
| [Marginalia](integrations/headless-cms) | Build a static journal from a fixture or a remote JSON feed. | Static | 0 / 2145 |
| [Index cards](integrations/mcp) | Search Kiem docs and retrieve one section at the same revision. | Node | 0 / 2643 |
| [Field trip](integrations/netlify) | Publish a static city walk and redirect its old URL on Netlify. | Static | 0 / 2478 |
| [Clockroom](integrations/node) | Compare the time in three cities on a request-rendered clock. | Node | 0 / 2396 |
| [Chroma](integrations/tailwind) | Build a utility-first colour palette using custom Tailwind theme tokens. | Static | 0 / 7376 |
| [Format](integrations/testing) | Test a frame quote from the pricing function through to the HTTP response. | Node | 0 / 2645 |
| [Letterpress](integrations/vercel) | Publish a static type specimen with two print styles and a custom 404. | Static | 0 / 2611 |

Byte counts are the uncompressed direct scripts and linked stylesheets on each static homepage in the alpha.8 build. They exclude imported resources and scripts loaded later. Request pages may vary. Inspect other routes with `npm run kiem -- why / --js --css`.

## Start a full site

[Loose Leaf](https://github.com/Kiemlabs/starter-blog) · [Trellis CSS](https://github.com/Kiemlabs/starter-docs) · [North Room](https://github.com/Kiemlabs/starter-portfolio) · [Day Return](https://github.com/Kiemlabs/starter-i18n) · [Maat](https://github.com/Kiemlabs/starter-business) · [Watchglass](https://github.com/Kiemlabs/starter-saas) · [Side B](https://github.com/Kiemlabs/starter-shop) · [Lichtlijn](https://github.com/Kiemlabs/starter-lichtlijn) · [Nachtlijn](https://github.com/Kiemlabs/starter-nachtlijn)

Use **Use this template** on GitHub or clone one of these repositories to keep its lockfile, tests and build scripts.

## Test this collection

From the repository root, `npm test` copies each example to a disposable directory, installs its locked dependencies, builds the project, executes assertions and checks local links and script budgets. To exercise one project, use `npm test -- demos/forms`. The errors demo deliberately triggers a server failure. A LOADER_FAILED line during that test is expected.

CI runs the same command on Node 22.18 and 24. Tests exercise local output and in-process requests. They do not deploy projects, create databases on hosted services or call a live MCP server. See each integration for the optional external setup.

## Contributing

Keep examples small and independently runnable. Include a README with a practical edit to try, a lockfile, a test and an honest description of what requires a server. Distinguish built-in Kiem features from application helpers and native browser features. Replace sample origins before deploying.

[MIT license](LICENSE)
