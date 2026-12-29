import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('Three times a day'))
for (const name of ['dawn','noon','dusk']) {
  assert.ok(home.includes('href="/' + name + '/"'))
  assert.ok(read(name + '/index.html').includes('print ' + name))
  assert.ok(read('style.css').includes('view-transition-name:' + name))
}
assert.doesNotMatch(home, /<script/)
