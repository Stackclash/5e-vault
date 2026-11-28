// G2 sitting 6 (DM-accepted lines 16, 21, 22): text replacements in existing fields. Usage: node extras.js [--dry-run]
const path = require('path')
const { VAULT, read, write } = require('../fm')
const dryRun = process.argv.includes('--dry-run')
const edits = [
  ['1. DM Toolkit/Session Journals/The Hunt for Vecna/S29 Yester Hill Ritual.md', 'summary', 'along with the Yester Hill Axe and the Gulthias Staff.', 'along with the Blood Rage Axe and the Gulthias Staff.'],
  ['4. World Almanac/Items/Yester Hill Axe.md', 'gist', null, 'The thorn-handled hand axe Yevelda bought at Grate Axpectations in Krezk (S26).'],
  ['4. World Almanac/Places of Interest/Yester Hill.md', 'summary', null, 'A hill crowned by standing stones and the blighted Gulthias Tree, where the party broke the dark druids\' ritual and felled the Gulthias Avatar.'],
]
for (const [rel, key, from, to] of edits) {
  const note = read(path.join(VAULT, rel))
  const cur = String(note.doc.get(key) ?? '')
  let next
  if (from) { if (cur.split(from).length !== 2) throw new Error(`${rel}: ${key} lacks the text once`); next = cur.replace(from, to) } else next = to
  note.doc.set(key, next)
  console.log(`${dryRun ? '[dry] ' : ''}${rel} ${key}: ${write(note, { dryRun }) ? 'changed' : 'UNCHANGED'}`)
}
