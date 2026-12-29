import type { RequestContext } from 'kiem/types'
export const render = 'request'
export function load({ request }: RequestContext) {
  const seats = new URL(request.url).searchParams.getAll('seats')
  if (seats.length !== 1 || !/^[1-4]$/.test(seats[0]))
    return new Response(null, {status: 303, headers: {Location: '/'}})
  return {seats: seats[0]}
}
