type Result = { version: string; revision: string }
type Search = Result & { results: { id: string }[] }
type Section = Result & { id: string; markdown: string }

// Kiem Docs uses stateless requests and JSON responses. This client is specific
// to this server and does not implement other MCP transports or sessions.
export async function lookup(query: string, send = fetch) {
  const protocol = '2025-06-18'
  let nextId = 0

  async function rpc(method: string, params: object, notify = false) {
    const id = notify ? undefined : ++nextId
    const response = await send('https://mcp.kiem.build/mcp', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        ...(method === 'initialize' ? {} : { 'MCP-Protocol-Version': protocol }),
      },
      body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
      signal: AbortSignal.timeout(8000),
      redirect: 'error',
    })
    if (!response.ok) throw new Error('Docs MCP returned HTTP ' + response.status)
    if (notify) return
    const message = await response.json()
    if (message.id !== id || message.error || !message.result) throw new Error('Unexpected MCP reply')
    return message.result
  }

  async function tool<T>(name: string, args: object): Promise<T> {
    const result = await rpc('tools/call', { name, arguments: args })
    if (result.isError || result.content?.[0]?.type !== 'text') throw new Error(name + ' failed')
    return JSON.parse(result.content[0].text)
  }

  const server = await rpc('initialize', {
    protocolVersion: protocol, capabilities: {},
    clientInfo: { name: 'kiem-index-cards', version: '1.0.0' },
  })
  if (server.protocolVersion !== protocol) throw new Error('Incompatible MCP server')
  await rpc('notifications/initialized', {}, true)
  const search = await tool<Search>('search_docs', { query, limit: 1 })
  const topic = search.results[0]?.id
  if (!topic) throw new Error('No matching section')
  const { version, revision } = search
  const section = await tool<Section>('get_docs', { topic, version, revision })
  if (section.id !== topic || section.revision !== revision || section.version !== version) {
    throw new Error('Section or revision changed')
  }
  return section
}
