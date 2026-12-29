import assert from "node:assert/strict"
import test from "node:test"
import { createApp, handler } from "./dist/server/entry.mjs"
import { resolve } from "node:path"
import { lookup } from "./src/client.ts"
import { sampleFetch } from "./src/fixture.ts"

const app = createApp(resolve("dist/client"), handler)
const get = (path, init) => app(new Request(new URL(path, "https://example.test"), init))

test("the home page and artwork are served", async () => {
  const page = await get("/")
  assert.equal(page.status, 200)
  assert.match(await page.text(), /<h1>/)
  assert.equal((await get("/print.svg")).status, 200)
})

test("the built page shows the exact section and sample revision", async () => {
  const page = await (await get("/read/?query=data-show")).text()
  assert.match(page, /state#visibility/)
  assert.match(page, /Revision offline/)
  assert.equal((await get("/read/?query=invalid")).status, 404)
})

test("get_docs pins the search result", async () => {
  const result = await lookup("motion", sampleFetch)
  assert.equal(result.id, "cli#motion")
  await assert.rejects(lookup("missing", sampleFetch), /No matching section/)
})

test("the client rejects a changed revision", async () => {
  const changed = async (url, init) => {
    const res = await sampleFetch(url, init)
    if (JSON.parse(init.body).params.name !== "get_docs") return res
    const reply = await res.json()
    const block = reply.result.content[0]
    block.text = JSON.stringify({ ...JSON.parse(block.text), revision: "other" })
    return Response.json(reply)
  }
  await assert.rejects(lookup("motion", changed), /revision changed/)
})
