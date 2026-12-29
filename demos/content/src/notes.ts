const files = import.meta.glob<string>('./notes/*.md', { eager:true, query:'?raw', import:'default' })
export const notes = Object.entries(files).sort(([a],[b]) => a.localeCompare(b)).map(([file, body]) => {
  const slug = file.slice('./notes/'.length, -3)
  const title = body.match(/^## (.+)/)?.[1]
  if (!title || !/^[a-z0-9-]+$/.test(slug)) throw Error('Check title or slug in ' + file)
  return { title, slug, body, href:'/notes/'+slug+'/' }
})
