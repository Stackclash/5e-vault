// G2 line 68 (DM, 2026-11-27): create Tavish Ironwood from the NPC template. Usage: node g2-tavish.js [--dry-run]
const fs = require('fs')
const path = require('path')
const { VAULT, read, write } = require('./fm')
const dryRun = process.argv.includes('--dry-run')
const readRel = p => fs.readFileSync(path.join(VAULT, p), 'utf8')
const NAME = 'Tavish Ironwood'
const rel = `4. World Almanac/NPCs/${NAME}.md`
if (fs.existsSync(path.join(VAULT, rel))) throw new Error(rel + ' exists')
const include = src => src.replace(/^<% tp\.file\.include\("\[\[(z_Templates\/Partials\/[^\]]+)\]\]"\) %>$/gm, (_, p) => include(readRel(p + '.md')).trimEnd())
const src = readRel('z_Templates/Templater/World Building/NPC.md')
const start = src.indexOf('<%* if (!templateError) { -%>\n') + '<%* if (!templateError) { -%>\n'.length
const text = include(src.slice(start, src.lastIndexOf('<%* } else { -%>')))
  .replace('location: <% JSON.stringify(data.location ?? "") %>', 'location: ""')
  .replace('  - <% JSON.stringify(data.name) %>', `  - ${NAME}`)
  .replace('gist: <% JSON.stringify(data.gist ?? "") %>', 'gist: ""')
  .trimEnd() + '\n'
if (/<%/.test(text)) throw new Error('Templater syntax left')
if (dryRun) { console.log('[dry] would create ' + rel); process.exit(0) }
fs.writeFileSync(path.join(VAULT, rel), text)
const note = read(path.join(VAULT, rel))
const set = (k, v) => note.doc.set(k, v !== null && typeof v === 'object' ? note.doc.createNode(v) : v)
set('location', '[[4. World Almanac/Settlements/Bruokdon.md|Bruokdon]]')
set('condition', 'captured')
set('gist', 'Leader of the Bruokdon smugglers the party took in the warehouse raid (S41); a Feeblemind brand shattered his mind when he talked (S42).')
set('gender', 'male')
set('occupation', ['Leader of the Bruokdon smuggling crew'])
set('description', "The hard-handed leader of the thieves running stolen enchanted items out of Bruokdon's warehouses. Faerah ran him down when he tried to flee the warehouse raid, and one of his own bodyguards tried to kill him before he could be taken alive. Under questioning he named his backer as Lord Caldris Velmont (in truth Marrow wearing Velmont's face) and admitted the stolen items were drained for power, not fenced; then a hidden Feeblemind brand on his back triggered and shattered his mind.")
write(note)
console.log('created ' + rel)
