import type { RequestContext } from 'kiem/types'

export async function POST({ request }: RequestContext) {
  const seats = (await request.formData()).getAll('seats')
  if (seats.length !== 1 || typeof seats[0] !== 'string' || !/^[1-4]$/.test(seats[0])) {
    return new Response(`<!doctype html><html lang="en"><meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Check seats</title><link rel="stylesheet" href="/style.css">
      <main><h1>Choose 1 to 4 seats.</h1><a href="/">Try again</a></main></html>`,
      { status: 422, headers: { 'Content-Type': 'text/html; charset=utf-8' } })
  }
  return new Response(null, {status: 303, headers: {Location: '/pass/?seats=' + seats[0]}})
}
