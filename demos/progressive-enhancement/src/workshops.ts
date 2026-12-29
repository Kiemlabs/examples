const workshops = ['Mixing ink','Paper marbling','Ink on linen','Wood engraving']
export function search(input = '') {
  const query = input.trim().slice(0,60)
  const results = workshops.filter(name => name.toLowerCase().includes(query.toLowerCase()))
  return {query, results, count:results.length, empty:!results.length}
}
