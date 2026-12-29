import type { RequestContext } from 'kiem/types'
import { findRecords } from '../catalogue'

export const render = 'request'

export function load({ request }: RequestContext) {
  const query = (new URL(request.url).searchParams.get('q') ?? '').trim().slice(0, 70)
  const matches = findRecords(query)
  return { query, matches, empty: !matches.length, filtered: query.length > 0 && matches.length > 0 }
}
