import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('Choose a walk'))
for (const path of ['nl/gent','fr/gand','en/ghent']) {
  const page=read(path+'/index.html')
  assert.ok(page.includes('lang="'+path.split('/')[0]+'"'))
  for (const other of ['nl/gent','fr/gand','en/ghent']) assert.ok(page.includes('href="/'+other+'/"'))
}
assert.doesNotMatch(read('nl/brugge/index.html'),/href="\/(en|fr)\//)
