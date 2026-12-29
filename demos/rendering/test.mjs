import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('Two clocks'))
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
assert.equal(await (await get('/')).text(),home)
const first=await (await get('/live/')).text()
await new Promise(resolve => setTimeout(resolve,10))
assert.notEqual(first,await (await get('/live/')).text())
assert.match(first,/Request time/)
