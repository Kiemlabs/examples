import sample from '../notes.json'
import { fetchNotes, readNotes } from '../feed'

export async function load() {
  const url = process.env.KIEM_NOTES_URL
  const notes = url ? await fetchNotes(url) : readNotes(sample)
  return { notes, total: notes.length, origin: url ? 'Remote feed' : 'Local sample' }
}
