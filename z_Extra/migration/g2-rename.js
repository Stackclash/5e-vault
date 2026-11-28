// G2 lines 96, 105 (DM, 2026-11-27): rename journals and rewrite every link to them. Usage: node g2-rename.js "<old name>" "<new name>" [--dry-run]
// Exact string replacement of the old basename in .md files outside 5. Mechanics, 6. Resources, z_Extra/migration, z_Extra/index; then git mv.
const fs = require('fs')
const path = require('path')
const { execFileSync } = require('child_process')
const { VAULT, walk } = require('./fm')
const [from, to] = process.argv.slice(2)
const dryRun = process.argv.includes('--dry-run')
const J = '1. DM Toolkit/Session Journals/The Hunt for Vecna'
if (!fs.existsSync(path.join(VAULT, J, from + '.md'))) throw new Error('missing ' + from)
if (fs.existsSync(path.join(VAULT, J, to + '.md'))) throw new Error('exists ' + to)
const skip = ['5. Mechanics', '6. Resources', 'z_Extra/migration', 'z_Extra/index', 'node_modules', '.git', '.obsidian'].map(p => path.join(VAULT, p) + path.sep)
for (const f of walk(VAULT)) {
  if (skip.some(s => f.startsWith(s))) continue
  const raw = fs.readFileSync(f, 'utf8')
  if (!raw.includes(from)) continue
  const n = raw.split(from).length - 1
  if (!dryRun) fs.writeFileSync(f, raw.split(from).join(to))
  console.log(`${dryRun ? '[dry] ' : ''}${path.relative(VAULT, f)}: ${n} link(s)`)
}
if (!dryRun) execFileSync('git', ['-C', VAULT, 'mv', `${J}/${from}.md`, `${J}/${to}.md`])
console.log(`${dryRun ? '[dry] ' : ''}renamed ${from} -> ${to}`)
