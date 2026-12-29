export interface Note { title: string; text: string }

export function readNotes(data: unknown): Note[] {
  if (!Array.isArray(data) || data.length === 0 || data.length > 20) {
    throw new Error('Expected 1–20 notes')
  }
  return data.map((item, index) => {
    const { title, text } = item ?? {}
    if (typeof title !== 'string' || !title.trim() || title.length > 100 ||
        typeof text !== 'string' || !text.trim() || text.length > 800) {
      throw new Error('Invalid note at index ' + index)
    }
    return { title: title.trim(), text: text.trim() }
  })
}

export async function fetchNotes(endpoint: string, send = fetch) {
  const url = new URL(endpoint)
  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new Error('Expected a public HTTPS feed URL')
  }
  const response = await send(url, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(5000),
    redirect: 'error',
  })
  if (!response.ok) throw new Error('Feed returned HTTP ' + response.status)
  return readNotes(await response.json())
}
