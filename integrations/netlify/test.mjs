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

test("the legacy URL targets a built walk page", () => {
  const config = readFileSync("netlify.toml", "utf8")
  const dir = config.match(/publish = "([^"]+)"/)[1]
  const target = config.match(/to = "([^"]+)"/)[1]
  assert.match(config, /from = "\/old-walk"/)
  assert.match(config, /status = 301/)
  assert.match(readFileSync(dir + target + "index.html", "utf8"), /Juniper bridge/)
})
