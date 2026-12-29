import assert from "node:assert/strict"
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
  assert.match(readFileSync("dist/client/index.html", "utf8"), /\/_kiem\/tailwind.css/)
  const css = readFileSync("dist/client/_kiem/tailwind.css", "utf8")
  for (const token of ["mulberry", "blush", "lilac"]) {
    assert.ok(css.includes(".bg-" + token))
    assert.ok(css.includes("--color-" + token))
  }
})
