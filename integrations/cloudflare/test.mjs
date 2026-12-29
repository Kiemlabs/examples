import assert from "node:assert/strict"
import test from "node:test"
import { readFileSync } from "node:fs"
import worker from "./dist/worker.mjs"

test("the print and CSS are linked in the static page", () => {
  const home = readFileSync("dist/client/index.html", "utf8")
  for (const path of ["/print.svg", "/styles.css"]) {
    assert.ok(home.includes(path))
    assert.ok(readFileSync("dist/client" + path).length > 100)
  }
})

test("Workers KV overrides the fixture without changing the route", async () => {
  const request = id => new Request("https://example.test/station/?id=" + id)
  const env = { SURF: { async get(key) { return key === "pier" ? "Amber sky" : null } } }
  assert.match(await (await worker.fetch(request("pier"), env)).text(), /Amber sky/)
  assert.match(await (await worker.fetch(request("bay"), env)).text(), /Local sample/)
  assert.equal((await worker.fetch(request("missing"), env)).status, 404)
})
