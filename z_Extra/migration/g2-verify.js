// G2 verify: for every changed or new .md, list the frontmatter keys that differ from HEAD and whether the body changed.
// Usage: node g2-verify.js   (exits 1 if a body changed outside the journals named by --body-ok "<substring>")
const { execFileSync } = require('child_process')
const fs = require('fs')
const path = require('path')
const { VAULT, split, YAML } = require('./fm')
const bodyOk = process.argv.filter((a, i, all) => all[i - 1] === '--body-ok')
const git = (...a) => execFileSync('git', ['-C', VAULT, ...a], { encoding: 'utf8', maxBuffer: 1 << 26 })
const files = git('status', '--porcelain', '-uall').split('\n').filter(Boolean)
  .map(l => l.slice(3).split(' -> ').pop().replace(/^"|"$/g, '')).filter(f => f.endsWith('.md') && !f.startsWith('z_Extra/'))
let bad = 0
for (const f of files) {
  const now = fs.readFileSync(path.join(VAULT, f), 'utf8')
  let old = null
  try { old = git('show', 'HEAD:' + f) } catch { }
  if (old === null) { console.log(`NEW   ${f}`); continue }
  const a = split(old), b = split(now)
  const fa = YAML.parse(a.fm) || {}, fb = YAML.parse(b.fm) || {}
  const keys = [...new Set([...Object.keys(fa), ...Object.keys(fb)])].filter(k => JSON.stringify(fa[k]) !== JSON.stringify(fb[k]))
  const bodyChanged = a.body !== b.body
  const allowed = bodyOk.some(s => f.includes(s))
  if (bodyChanged && !allowed) bad++
  console.log(`${bodyChanged ? (allowed ? 'BODY+' : 'BODY!') : '     '} ${f}: ${keys.join(', ')}`)
}
process.exit(bad ? 1 : 0)
