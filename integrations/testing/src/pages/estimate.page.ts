import type { RequestContext } from 'kiem/types'
import { price } from '../price'

export const render = 'request'

export function load({ request }: RequestContext) {
  const sides = new URL(request.url).searchParams.getAll('side')
  const side = sides.length === 1 && /^\d{2}$/.test(sides[0]) ? Number(sides[0]) : NaN
  const euros = price(side)
  if (euros === null) return new Response('Choose one whole number from 10 to 90.', { status: 422 })
  return { side, cost: '€' + euros }
}
