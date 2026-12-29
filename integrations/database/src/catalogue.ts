import { DatabaseSync } from 'node:sqlite'

const db = new DatabaseSync(':memory:')
db.exec('CREATE TABLE records (title TEXT, artist TEXT, year INTEGER) STRICT')
const insert = db.prepare('INSERT INTO records VALUES (?,?,?)')
insert.run('After Rain', 'Halo Park', 1991)
insert.run('Cloud Study', 'June Kelp', 1993)
insert.run('Halo Light', 'Field Unit', 1996)
insert.run('Last Ferry', 'June Kelp', 1998)
insert.run('First Floor', 'Nora Ash', 2001)
insert.run('Screen Test', 'Field Unit', 2005)

// instr performs a literal substring search, so % and _ have no wildcard meaning.
const statement = db.prepare(`
  SELECT title, artist, year FROM records
  WHERE instr(lower(artist), lower(?)) > 0 OR instr(lower(title), lower(?)) > 0
  ORDER BY year, title
`)

export function findRecords(query: string) {
  return statement.all(query, query).map(row => ({ ...row }))
}
