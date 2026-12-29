import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const read = file => readFileSync('dist/client/' + file, 'utf8')
const home = read('index.html')
assert.ok(home.includes('The paper archive'))
const ld=JSON.parse(home.split('application/ld+json">')[1].split('</script>')[0])
assert.ok(home.includes('rel="canonical" href="'+ld.url+'"'))
assert.ok(read('sitemap.xml').includes('<loc>'+ld.url+'</loc>'))
assert.equal(ld['@type'],'CollectionPage')
