import assert from "node:assert/strict"
import test from "node:test"
import { createApp, handler } from "./dist/server/entry.mjs"
import { resolve } from "node:path"
import { price } from "./src/price.ts"

const app = createApp(resolve("dist/client"), handler)
const get = (path, init) => app(new Request(new URL(path, "https://example.test"), init))

test("the home page and artwork are served", async () => {
  const page = await get("/")
  assert.equal(page.status, 200)
  assert.match(await page.text(), /<h1>/)
  assert.equal((await get("/print.svg")).status, 200)
})

test("pure pricing logic includes the limits", () => {
  assert.equal(price(10), 32)
  assert.equal(price(90), 192)
  for (const n of [9, 91, 12.5, NaN]) assert.equal(price(n), null)
})

test("the built form and receipt agree on the contract", async () => {
  const html = await (await get("/")).text()
  assert.match(html, /action="\/estimate\/"/)
  assert.match(html, /name="side"/)
  assert.doesNotMatch(html, /<script/)
  const res = await get("/estimate/?side=30")
  assert.equal(res.status, 200)
  const receipt = await res.text()
  assert.match(receipt, /30 × 30 cm/)
  assert.match(receipt, /<strong>€72<\/strong>/)
})

test("the handler rejects invalid or repeated input", async () => {
  for (const query of ["", "side=8", "side=99", "side=10.4", "side=30&side=50"]) {
    const res = await get("/estimate/?" + query)
    assert.equal(res.status, 422, query)
  }
})

test("HEAD omits the body and unknown routes are missing", async () => {
  const res = await get("/estimate/?side=30", { method: "HEAD" })
  assert.equal(res.status, 200)
  assert.equal(res.body, null)
  assert.equal((await get("/missing/")).status, 404)
})
