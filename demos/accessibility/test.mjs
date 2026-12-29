import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('Plan a quiet visit'))
assert.ok(home.indexOf('Skip to visit') < home.indexOf('<header>'))
for(const id of ['main','route']) assert.ok(home.includes('id="'+id+'"'))
assert.equal(home.match(/type="radio"/g).length,3)
assert.match(home, /<legend>/)
assert.doesNotMatch(home, /<script/)
