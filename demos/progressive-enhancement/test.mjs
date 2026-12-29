import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('Find a workshop'))
import { createApp, handler } from './dist/server/entry.mjs'
import { resolve } from 'node:path'
const app = createApp(resolve('dist/client'), handler)
const origin = 'http://localhost:3000'
async function get(path, status = 200, options = {}) {
  const response = await app(new Request(new URL(path, origin), options))
  assert.equal(response.status, status, path)
  return response
}
await get('/')
assert.match(home,/action="\/search\/"/)
const ink=await (await get('/search/?q=ink')).text()
assert.match(ink,/Mixing ink/)
assert.doesNotMatch(ink,/Paper marbling/)
const empty=await (await get('/search/?q=%3Cexample%3E')).text()
assert.match(empty,/No results/)
assert.doesNotMatch(empty,/<example>/)
assert.ok(read('enhance.js').includes('location.assign(url)'))
