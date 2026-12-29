import type { RequestContext } from 'kiem/types'
import { lookup } from '../client'
import { sampleFetch } from '../fixture'

export const render = 'request'

export async function load({ request }: RequestContext) {
  const query = new URL(request.url).searchParams.get('query')
  if (query !== 'data-show' && query !== 'motion') {
    return new Response('Choose data-show or motion.', { status: 404 })
  }
  const section = await lookup(query, sampleFetch)
  return { query, ...section }
}
