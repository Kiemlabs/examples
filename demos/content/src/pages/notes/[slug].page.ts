import { notes } from '../../notes'
import type { LoadContext } from 'kiem/types'
export const paths = () => notes.map(({slug}) => ({slug}))
export function load({ params, markdown }: LoadContext) {
  const note = notes.find(n => n.slug === params.slug)
  if (!note || !markdown) throw Error('Check note and Markdown configuration')
  return { title:note.title, html:markdown(note.body) }
}
