// E8 (DM, 2026-11-17): Locked Canon bullets as locked facts, written only from accepted lines.
// Appends to each note's facts; learned is set only where the DM accepted a session. "locked": false omits locked.
// Usage: node z_Scripts/JS/e8-facts.js <sitting.json> [--dry-run]
// sitting.json: { "<note path>": [{ "text": "...", "learned": "<journal file name without .md>" | null }] }
const fs = require('fs')
const path = require('path')
const { VAULT, read, write } = require('./fm')
const dryRun = process.argv.includes('--dry-run')
const sitting = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
const J = '1. DM Toolkit/Session Journals'
const PARTY = 'Midnight Covenant'
// Journals live in one folder per campaign; find the journal by file name across all of them.
const journalPath = name => {
  const hits = fs.readdirSync(path.join(VAULT, J), { withFileTypes: true }).filter(d => d.isDirectory())
    .map(d => `${J}/${d.name}/${name}.md`).filter(p => fs.existsSync(path.join(VAULT, p)))
  if (hits.length !== 1) throw new Error(`${hits.length ? 'ambiguous' : 'missing'} journal ${name}${hits.length ? ': ' + hits.join(', ') : ''}`)
  return hits[0]
}

for (const [rel, facts] of Object.entries(sitting)) {
  const note = read(path.join(VAULT, rel))
  let list = note.doc.get('facts')
  if (!list || !list.items) { note.doc.set('facts', note.doc.createNode([])); list = note.doc.get('facts') }
  list.flow = false
  for (const f of facts) {
    if (list.items.some(it => it.get && it.get('text') === f.text)) { console.log(`skip (exists): ${rel}: ${f.text.slice(0, 50)}`); continue }
    let learned = {}
    if (f.learned) {
      const jp = journalPath(f.learned)
      learned = { [PARTY]: `[[${jp}|${f.learned}]]` }
    }
    const fact = f.locked === false ? { text: f.text, learned } : { text: f.text, learned, locked: true }
    if (f.rumor === false) fact.rumor = false
    list.items.push(note.doc.createNode(fact))
  }
  write(note, { dryRun })
  console.log(`${dryRun ? '[dry] ' : ''}${rel}: +${facts.length}`)
}
