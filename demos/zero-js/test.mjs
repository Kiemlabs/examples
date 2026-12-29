import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('An evening of type'))
for(const html of [home,read('press/index.html')]) assert.doesNotMatch(html,/<script/)
assert.match(home, /popovertarget="room"/)
assert.match(home, /<details/)
