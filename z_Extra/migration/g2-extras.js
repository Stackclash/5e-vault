// G2 (DM-accepted lines only): field sets and exact text replacements. Usage: node g2-extras.js <edits.json> [--dry-run]
// edits.json: [[vault path, key | "__body__", from | null, to]]. from null sets the key to `to`; otherwise `from` must occur exactly once.
const fs = require('fs')
const path = require('path')
const { VAULT, read, write } = require('./fm')
const dryRun = process.argv.includes('--dry-run')
const edits = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
const notes = new Map()
for (const [rel, key, from, to] of edits) {
  if (!notes.has(rel)) notes.set(rel, read(path.join(VAULT, rel)))
  const note = notes.get(rel)
  const cur = key === '__body__' ? note.body : String(note.doc.get(key) ?? '')
  if (from !== null && cur.split(from).length !== 2) throw new Error(`${rel}: ${key} lacks the text once: ${from}`)
  const next = from === null ? to : cur.replace(from, () => to)
  if (key === '__body__') note.body = next; else note.doc.set(key, next)
}
for (const [rel, note] of notes) console.log(`${dryRun ? '[dry] ' : ''}${rel}: ${write(note, { dryRun }) ? 'changed' : 'UNCHANGED'}`)
