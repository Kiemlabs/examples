import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('A planned outage'))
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
assert.match(await (await get('/missing/',404)).text(),/Missing shelf/)
const failure=await get('/outage/',500)
assert.equal(failure.headers.get('cache-control'),'no-store')
assert.equal(await failure.text(),read('500.html'))
assert.ok(!read('500.html').includes('Intentional demo failure'))
assert.equal((await get('/try/?case=missing',303)).headers.get('location'),'/missing/')
await get('/try/?case=unknown')
