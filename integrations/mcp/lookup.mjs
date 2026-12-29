import { lookup } from './src/client.ts'
import { sampleFetch } from './src/fixture.ts'

const args = process.argv.slice(2)
const live = args[0] === '--live'
const query = args.slice(live ? 1 : 0).join(' ').trim() || 'data-show'
if (query.length > 200) throw new Error('Use up to 200 characters')
const result = await lookup(query, live ? fetch : sampleFetch)
console.log(JSON.stringify(result, null, 2))
