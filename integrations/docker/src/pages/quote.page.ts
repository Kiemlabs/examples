import type { RequestContext } from 'kiem/types'
export const render = 'request'

export function load({ request }: RequestContext) {
  const input = new URL(request.url).searchParams.get('count') ?? ''
  if (!/^[1-9]\d{0,2}$/.test(input) || Number(input) > 500) {
    return new Response('Choose between 1 and 500 sheets.', { status: 422 })
  }
  const count = Number(input)
  return { count, total: '€' + (24 + 8 * count) }
}
