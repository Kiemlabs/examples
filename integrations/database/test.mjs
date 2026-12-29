import assert from "node:assert/strict"
import test from "node:test"
import { createApp, handler } from "./dist/server/entry.mjs"
import { resolve } from "node:path"

const app = createApp(resolve("dist/client"), handler)
const get = (path, init) => app(new Request(new URL(path, "https://example.test"), init))

test("the home page and artwork are served", async () => {
  const page = await get("/")
  assert.equal(page.status, 200)
  assert.match(await page.text(), /<h1>/)
  assert.equal((await get("/print.svg")).status, 200)
})

test("SQLite searches both fields, case-insensitively", async () => {
  const doc = await (await get("/?q=HALO")).text()
  assert.match(doc, /After Rain/)
  assert.match(doc, /Halo Light/)
  assert.doesNotMatch(doc, /Screen Test/)
})

test("wildcards and markup remain ordinary text", async () => {
  for (const q of ["%", "_", "<mark>"]) {
    const doc = await (await get("/?q=" + encodeURIComponent(q))).text()
    assert.match(doc, /No matching records/)
    assert.doesNotMatch(doc, /<mark>/)
  }
})
