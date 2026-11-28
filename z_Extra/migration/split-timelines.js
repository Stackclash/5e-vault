#!/usr/bin/env node
// Campaign split, batch S5 (z_Extra/Vault Design/05 Campaign Split.md). One-off; delete in S9.
// In The Hunt for Vecna's journals, timelines [COS] -> [HFV]. Only that key changes; bodies are untouched.
// Usage: node z_Extra/migration/split-timelines.js [--dry-run]
const fs = require('fs')
const path = require('path')
const { VAULT, read, serialize } = require('../../z_Scripts/JS/fm')

const dryRun = process.argv.includes('--dry-run')
const DIR = '1. DM Toolkit/Session Journals/The Hunt for Vecna'
let changed = 0, skipped = [], mismatch = []
for (const f of fs.readdirSync(path.join(VAULT, DIR)).filter(f => f.endsWith('.md')).sort()) {
  const note = read(path.join(VAULT, DIR, f))
  const t = note.doc && note.doc.get('timelines')
  const items = t && t.items ? t.items.map(i => String(i.value ?? i)) : null
  if (!items || items.length !== 1 || items[0] !== 'COS') { skipped.push(`${f} (${JSON.stringify(items)})`); continue }
  t.items[0].value = 'HFV'
  const out = serialize(note)
  // The serializer drops a trailing space after "timelines:" (S47, S48); that is the only other change allowed.
  const expected = note.raw.replace(/^timelines:[ \t]*(\r?\n[ \t]*- )COS[ \t]*$/m, 'timelines:$1HFV')
  if (expected === note.raw) { skipped.push(`${f} (no "timelines:\\n  - COS" line in the raw text)`); continue }
  if (out !== expected) { mismatch.push(f); continue }
  if (!dryRun) fs.writeFileSync(note.file, out)
  changed++
  console.log(`  ${f}`)
}
mismatch.forEach(m => console.log(`  MISMATCH (serializer would change more than the timelines line; not written): ${m}`))
skipped.forEach(s => console.log(`  skipped: ${s}`))
console.log(`${dryRun ? 'would change' : 'changed'}: ${changed}; skipped: ${skipped.length}`)
