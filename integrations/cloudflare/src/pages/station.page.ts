import type { RequestContext } from 'kiem/types'

export const render = 'request'
type Bindings = { SURF?: { get(key: string): Promise<string | null> } }
const stations = new Map([
  ['pier', ['East Pier', 'Low swell today. A blue fishing boat is anchored offshore.']],
  ['bay', ['Shell Bay', 'A line of foam runs the length of the beach.']],
])

export async function load({ request, env }: RequestContext<Bindings>) {
  const id = new URL(request.url).searchParams.get('id') ?? 'pier'
  const station = stations.get(id)
  if (!station) return new Response('Station not found', { status: 404 })
  const [name, fallback] = station
  const report = (await env?.SURF?.get(id))?.trim()
  return { name, note: report || fallback, origin: report ? 'Workers KV' : 'Local sample' }
}
