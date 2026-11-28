// G2 (DM-accepted lines only): mark existing facts or relationship edges learned. Usage: node g2-learn.js <learn.json> [--dry-run]
// learn.json: [{ "note": "<vault path>", "fact": "<exact text>" | "edge": { "type": "...", "target": "<vault path>" }, "learned": "<journal name>" }]
const fs = require('fs')
const path = require('path')
const { VAULT, read, write } = require('./fm')
const dryRun = process.argv.includes('--dry-run')
const J = '1. DM Toolkit/Session Journals/The Hunt for Vecna'
const P = 'Midnight Covenant'
const linkPath = l => (/^\[\[([^|\]]+)/.exec(l || '') || [])[1]
const notes = new Map()
for (const e of JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))) {
  if (!notes.has(e.note)) notes.set(e.note, read(path.join(VAULT, e.note)))
  const note = notes.get(e.note)
  const jp = `${J}/${e.learned}.md`
  if (!fs.existsSync(path.join(VAULT, jp))) throw new Error('missing journal ' + jp)
  const list = note.doc.get(e.fact ? 'facts' : 'relationships')
  const it = list.items.find(i => e.fact ? i.get('text') === e.fact : i.get('type') === e.edge.type && linkPath(i.get('target')) === e.edge.target)
  if (!it) throw new Error(`${e.note}: not found: ${e.fact || e.edge.type}`)
  const cur = it.get('learned')
  if (cur && cur.items && cur.items.length) throw new Error(`${e.note}: already learned: ${e.fact || e.edge.type}`)
  list.flow = false; it.flow = false
  it.set('learned', note.doc.createNode({ [P]: `[[${jp}|${e.learned}]]` }))
}
for (const [rel, note] of notes) console.log(`${dryRun ? '[dry] ' : ''}${rel}: ${write(note, { dryRun }) ? 'changed' : 'UNCHANGED'}`)
