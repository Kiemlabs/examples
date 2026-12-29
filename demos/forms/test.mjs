import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('Make a reading pass'))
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
const send = (body,status,from=origin) => get('/',status,{
  method:'POST', headers:{origin:from}, body:new URLSearchParams(body)
})
for (const bad of ['', 'seats=0', 'seats=5', 'seats=1&seats=2', 'seats=01']) await send(bad,422)
await send('seats=1',403,'https://other.example')
for (let n=1;n<=4;n++) {
  const pass=(await send('seats='+n,303)).headers.get('location')
  assert.equal(pass,'/pass/?seats='+n)
  assert.ok((await (await get(pass)).text()).includes('<strong>'+n+'</strong>'))
}
await get('/pass/?seats=10',303)
assert.doesNotMatch(home, /<script/)
