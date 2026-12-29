import assert from "node:assert/strict"
import test from "node:test"
import { readFileSync } from "node:fs"
import { fetchNotes, readNotes } from "./src/feed.ts"

test("the print and CSS are linked in the static page", () => {
  const home = readFileSync("dist/client/index.html", "utf8")
  for (const path of ["/print.svg", "/styles.css"]) {
    assert.ok(home.includes(path))
    assert.ok(readFileSync("dist/client" + path).length > 100)
  }
})

test("a feed supplies only validated display fields", async () => {
  const send = async () => Response.json([{ title: " Evening ", text: "Blue.", draft: false }])
  const notes = await fetchNotes("https://example.test/notes", send)
  assert.deepEqual(notes, [{ title: "Evening", text: "Blue." }])
  assert.throws(() => readNotes([{ title: "", text: "empty" }]), /Invalid note/)
  assert.throws(() => readNotes([]), /Expected/)
})

test("a broken feed fails the build instead of switching sources", async () => {
  const send = async () => new Response(null, { status: 503 })
  await assert.rejects(fetchNotes("https://example.test/notes", send), /HTTP 503/)
})

test("HTML contains rendered notes", () => {
  const page = readFileSync("dist/client/index.html", "utf8")
  assert.match(page, /<summary>/)
  if (!process.env.KIEM_NOTES_URL) assert.match(page, /A quieter blue/)
})
