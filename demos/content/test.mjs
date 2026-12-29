import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('Notes from the bindery'))
assert.match(read('notes/thread/index.html'),/<strong>waxed linen<\/strong>/)
assert.ok(home.includes('/notes/grain/'))
assert.doesNotMatch(read('notes/grain/index.html'),/<script/)
