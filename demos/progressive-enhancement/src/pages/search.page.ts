import type { RequestContext } from 'kiem/types'
import { search } from '../workshops'
export const render = 'request'
export function load({ request }: RequestContext) {
  return search(new URL(request.url).searchParams.get('q') ?? '')
}
