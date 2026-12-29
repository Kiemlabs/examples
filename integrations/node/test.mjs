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

test("the server selects the clock and disables caching", async () => {
  const res = await get("/clock/?city=singapore")
  assert.equal(res.headers.get("cache-control"), "no-store")
  assert.match(await res.text(), /Asia\/Singapore/)
  assert.equal((await get("/clock/?city=unknown")).status, 404)
})
