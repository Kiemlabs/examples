import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('A responsive print'))
assert.match(home,/loading="lazy"/)
for(const name of ['portrait','small','wide','night']){
  assert.ok(home.includes('/'+name+'.svg'))
  assert.match(read(name+'.svg'), /viewBox=/)
}
