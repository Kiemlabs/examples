import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import test from "node:test"
import { readFileSync } from "node:fs"

test("the print and CSS are linked in the static page", () => {
  const home = readFileSync("dist/client/index.html", "utf8")
  for (const path of ["/print.svg", "/styles.css"]) {
    assert.ok(home.includes(path))
    assert.ok(readFileSync("dist/client" + path).length > 100)
  }
})

test("the HTML links compiled utilities for each theme colour", () => {
  const home = readFileSync("dist/client/index.html", "utf8")
  const links = [...home.matchAll(/<link rel="stylesheet" href="(\/_kiem\/tailwind[^"]*)">/g)]
  assert.equal(links.length, 1, "Expected one compiled Tailwind stylesheet")
  const href = links[0][1]
  assert.match(href, /^\/_kiem\/tailwind(?:-[0-9a-f]{12})?\.css$/)
  const bytes = readFileSync("dist/client" + href)
  // Older releases used a stable path. From alpha.12 the URL identifies the final CSS bytes.
  const { version } = JSON.parse(readFileSync("node_modules/kiem/package.json", "utf8"))
  const legacy = /^0\.0\.1-alpha\.(?:[1-9]|10|11)$/.test(version)
  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 12)
  assert.equal(href, legacy ? "/_kiem/tailwind.css" : `/_kiem/tailwind-${hash}.css`)

  const css = bytes.toString("utf8")
  for (const token of ["mulberry", "blush", "lilac"]) {
    assert.ok(css.includes(".bg-" + token))
    assert.ok(css.includes("--color-" + token))
  }
})
