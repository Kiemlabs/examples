# Chroma · Tailwind CSS

Build a utility-first colour palette using custom Tailwind theme tokens.

## Run locally

Use Node.js 22.18+ and npm in this folder. The project pins Kiem in `package.json`.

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

## Change a swatch

Edit a token in `src/styles/tailwind.css`, then change its printed hex value in `src/pages/index.kiem`. Add a new strip by writing complete class names in the markup. Kiem supplies the import and links the compiled stylesheet automatically.

The colour strips use Tailwind utilities and native disclosures. The surrounding layout still uses ordinary CSS. The test follows the stylesheet link in the built HTML and checks the generated utilities. From Kiem alpha.12 it also checks that the filename contains the first 12 hexadecimal characters of the compiled CSS’s SHA-256 digest. Earlier builds use `/_kiem/tailwind.css`. No separate Tailwind CLI runs.
