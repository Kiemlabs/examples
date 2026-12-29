import type { RequestContext } from 'kiem/types'
const cents = 35
export function GET() {
  return Response.json({currency:'EUR', unitCents:cents, max:50})
}
export async function POST({ request }: RequestContext) {
  if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded'))
    return Response.json({error:'Expected a URL-encoded form'}, {status:415})
  const values = (await request.formData()).getAll('copies')
  if (values.length !== 1 || typeof values[0] !== 'string' || !/^(?:[1-9]|[1-4][0-9]|50)$/.test(values[0]))
    return Response.json({error:'Supply one quantity from 1 to 50'}, {status:422})
  return Response.json({currency:'EUR', totalCents:Number(values[0])*cents})
}
