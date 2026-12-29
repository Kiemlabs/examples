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

test("the container health endpoint and quote route work", async () => {
  assert.deepEqual(await (await get("/api/health/")).json(), { ok: true })
  assert.match(await (await get("/quote/?count=5")).text(), /€64/)
  assert.equal((await get("/quote/?count=501")).status, 422)
})
