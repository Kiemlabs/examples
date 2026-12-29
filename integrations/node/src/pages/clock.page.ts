import type { RequestContext } from 'kiem/types'

export const render = 'request'
const cities = new Map([
  ['ghent', ['Ghent', 'Europe/Brussels']],
  ['singapore', ['Singapore', 'Asia/Singapore']],
  ['montreal', ['Montréal', 'America/Toronto']],
])

export function load({ request, headers }: RequestContext) {
  const key = new URL(request.url).searchParams.get('city') ?? 'ghent'
  const place = cities.get(key)
  if (!place) return new Response('City not found', { status: 404 })
  const [city, zone] = place
  const now = new Date()
  headers.set('Cache-Control', 'no-store')
  return {
    city, zone, stamp: now.toISOString(), refresh: '/clock/?city=' + key,
    time: now.toLocaleTimeString('en-GB', { timeZone: zone }),
    day: now.toLocaleDateString('en-GB', { timeZone: zone, dateStyle: 'full' }),
  }
}
