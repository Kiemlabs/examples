import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('Set your studio hours'))
assert.match(home, /<script/)
assert.match(home, /data-model="hours"/)
assert.match(home, /data-on-click="proof = !proof"/)
assert.match(home, /hidden[^>]*>Darkroom 02/)
