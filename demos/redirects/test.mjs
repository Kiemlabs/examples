import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('Follow the move'))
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
for (const [path,status,to] of [['/library?from=map',301,'/room/?from=map'],['/pop-up',302,'/room/'],['/room',301,'/room/']]) {
  const res=await get(path,status)
  const location=new URL(res.headers.get('location'),origin)
  assert.equal(location.href,origin+to)
  await get(to)
}
assert.equal((await get('/try/?case=permanent',303)).headers.get('location'),'/library?from=map')
assert.equal((await get('/try/?case=temporary',303)).headers.get('location'),'/pop-up')
await get('/try/?case=unknown')
