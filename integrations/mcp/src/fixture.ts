// Original sample copy, not a snapshot of the live docs.
const cards = new Map([
  ['data-show', { id: 'state#visibility', markdown: '## Visibility\n\nUse data-show to toggle an element when a local state value changes.' }],
  ['motion', { id: 'cli#motion', markdown: '## Motion\n\nRun npm run kiem -- add motion to enable experimental Motion in the project.' }],
])

export const sampleFetch = async (_url: unknown, init?: RequestInit): Promise<Response> => {
  const { id, method, params } = JSON.parse(String(init?.body))
  const reply = (result: object) => Response.json({ jsonrpc: '2.0', id, result })
  if (method === 'initialize') return reply({ protocolVersion: params.protocolVersion })
  if (method === 'notifications/initialized') return new Response(null, { status: 202 })
  const args = params.arguments
  const meta = { version: 'sample', revision: 'offline' }
  const text = (value: object) => reply({ content: [{ type: 'text', text: JSON.stringify(value) }] })
  if (params.name === 'search_docs') {
    const card = cards.get(args.query)
    return text({ ...meta, results: card ? [{ id: card.id }] : [] })
  }
  if (params.name === 'get_docs' && args.version === meta.version && args.revision === meta.revision) {
    const card = [...cards.values()].find(c => c.id === args.topic)
    if (card) return text({ ...meta, ...card })
  }
  return reply({ isError: true })
}
