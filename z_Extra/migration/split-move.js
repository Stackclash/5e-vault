#!/usr/bin/env node
// Campaign split, batch S3 (z_Extra/Vault Design/05 Campaign Split.md). One-off; delete in S9.
// Moves S0–S34 journals and the preps dated up to 2025-12-21 from "The Hunt for Vecna" to "Curse of Strahd"
// (git mv), then rewrites full-path links to each moved file. Bodies change only at the replaced paths.
// Usage: node z_Extra/migration/split-move.js [--dry-run]
const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')

const VAULT = path.resolve(__dirname, '..', '..')
const dryRun = process.argv.includes('--dry-run')
const FROM = 'The Hunt for Vecna', TO = 'Curse of Strahd'
const JOURNALS = '1. DM Toolkit/Session Journals', PREPS = '1. DM Toolkit/Session Prep'
const LAST_SESSION = 34, LAST_PREP = '2025-12-21'
// Rewritten: every .md note. Skipped: generated/source content, the rebuilt index, design history, tool state.
const SKIP = /^(5\. Mechanics|6\. Resources|node_modules|\.git|\.obsidian|\.claude|z_Extra\/index|z_Extra\/Vault Design|z_Extra\/migration)(\/|$)/

const ls = dir => fs.readdirSync(path.join(VAULT, dir)).filter(f => f.endsWith('.md'))
const journals = ls(`${JOURNALS}/${FROM}`).filter(f => { const m = f.match(/^S(\d+)[ .]/); return m && +m[1] <= LAST_SESSION })
const preps = ls(`${PREPS}/${FROM}`).filter(f => /^\d{4}-\d{2}-\d{2}\.md$/.test(f) && f.slice(0, 10) <= LAST_PREP)
const moves = [
  ...journals.map(f => ({ from: `${JOURNALS}/${FROM}/${f}`, to: `${JOURNALS}/${TO}/${f}` })),
  ...preps.map(f => ({ from: `${PREPS}/${FROM}/${f}`, to: `${PREPS}/${TO}/${f}` })),
]
console.log(`journals to move: ${journals.length}; preps to move: ${preps.length}`)

// Replace "<from without .md>" only when followed by .md, |, #, or ]] so "S3 X" never matches inside a longer name.
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const rules = moves.map(m => ({ re: new RegExp(esc(m.from.replace(/\.md$/, '')) + '(?=\\.md|\\||#|\\]\\])', 'g'), to: m.to.replace(/\.md$/, ''), kind: m.from.startsWith(JOURNALS) ? 'journal' : 'prep' }))

const walk = (rel, out = []) => {
  for (const e of fs.readdirSync(path.join(VAULT, rel || '.'), { withFileTypes: true })) {
    const r = rel ? `${rel}/${e.name}` : e.name
    if (SKIP.test(r)) continue
    if (e.isDirectory()) walk(r, out)
    else if (e.name.endsWith('.md')) out.push(r)
  }
  return out
}

const counts = { journal: 0, prep: 0 }, changed = []
for (const rel of walk('')) {
  const abs = path.join(VAULT, rel)
  const before = fs.readFileSync(abs, 'utf8')
  let after = before, n = 0
  for (const r of rules) after = after.replace(r.re, () => { n++; counts[r.kind]++; return r.to })
  if (n) { changed.push(`${rel} (${n})`); if (!dryRun) fs.writeFileSync(abs, after) }
}
changed.forEach(c => console.log('  ' + c))
console.log(`links rewritten: journal ${counts.journal}, prep ${counts.prep}; files changed: ${changed.length}`)

if (dryRun) { console.log('dry run: nothing moved or written'); process.exit(0) }
for (const d of [`${JOURNALS}/${TO}`, `${PREPS}/${TO}`]) fs.mkdirSync(path.join(VAULT, d), { recursive: true })
for (const m of moves) execFileSync('git', ['mv', m.from, m.to], { cwd: VAULT })
console.log(`moved ${moves.length} files`)
