import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('Print room quotes'))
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
const url='/api/quote/'
const unit=(await (await get(url)).json()).unitCents
const post=(query,status,from=origin)=>get(url,status,{method:'POST',headers:{origin:from},body:new URLSearchParams(query)})
assert.equal((await (await post('copies=50',200)).json()).totalCents,50*unit)
await post('copies=3&copies=2',422)
await post('copies=51',422)
await post('copies=5',403,'https://other.example')
await get(url,415,{method:'POST',headers:{origin},body:'bad'})
await get(url,405,{method:'DELETE',headers:{origin}})
