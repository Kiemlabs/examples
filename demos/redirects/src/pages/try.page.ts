import type { RequestContext } from 'kiem/types'

// Limit the exercise to known local destinations. A visitor cannot supply a URL.
const cases = new Map([["permanent","/library?from=map"],["temporary","/pop-up"]])

export const render = 'request'
export function load({ request }: RequestContext) {
  const name = new URL(request.url).searchParams.get('case') ?? ''
  const location = cases.get(name)
  if (location) return new Response(null, {status:303, headers:{location}})
  return {}
}
