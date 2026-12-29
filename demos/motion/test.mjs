import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('A changing horizon'))
assert.doesNotMatch(home, /<script/)
const href = home.match(/href="([^"]*motion[^"]*.css)"/)?.[1]
assert.ok(href)
const sheet = read(href.slice(1))
assert.match(sheet, /prefers-reduced-motion/)
assert.match(sheet, /animation-timeline/)
assert.match(sheet, /zoom-in/)
