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

test("the deployment directory contains both editions and the 404 page", () => {
  const { outputDirectory } = JSON.parse(readFileSync("vercel.json", "utf8"))
  for (const edition of ["sans", "serif"]) {
    assert.match(readFileSync(outputDirectory + "/" + edition + "/index.html", "utf8"), /Quiet rivers/)
  }
  assert.match(readFileSync(outputDirectory + "/404.html", "utf8"), /Type missing/)
})
