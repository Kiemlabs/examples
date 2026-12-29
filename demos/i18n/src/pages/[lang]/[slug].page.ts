import type { LoadContext } from 'kiem/types'
import { walks } from '../../walks'

export const paths = () => walks.flat().map(({lang,slug}) => ({lang,slug}))
export function load({params}: LoadContext) {
  const match = (item: {lang:string,slug:string}) => item.lang === params.lang && item.slug === params.slug
  const group = walks.find(items => items.some(match))
  const current = group?.find(match)
  if (!group || !current) throw Error('Unknown walk')
  return {
    ...current,
    links:group.map(item => ({...item, url:'/'+item.lang+'/'+item.slug+'/'}))
  }
}
