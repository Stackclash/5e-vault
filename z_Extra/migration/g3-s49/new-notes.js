// G3 S49 (DM-accepted lines 21, 22, 31): render the Plane and Item templates statically, then set fields.
const fs = require('fs')
const path = require('path')
const { VAULT, read, write } = require('../fm')
const readRel = rel => fs.readFileSync(path.join(VAULT, rel), 'utf8')
const include = src => src.replace(/^<% tp\.file\.include\("\[\[(z_Templates\/Partials\/[^\]]+)\]\]"\) %>$/gm, (_, p) => include(readRel(p + '.md')).trimEnd())
const P = 'Midnight Covenant'
const J = '1. DM Toolkit/Session Journals/The Hunt for Vecna/S49 Willed Into Being.md'

function render(tpl, rel, fields) {
  if (fs.existsSync(path.join(VAULT, rel))) throw new Error(rel + ' exists')
  const src = readRel(tpl)
  const start = src.indexOf('<%* if (!templateError) { -%>\n') + '<%* if (!templateError) { -%>\n'.length
  const text = include(src.slice(start, src.lastIndexOf('<%* } else { -%>')))
    .replace('location: <% JSON.stringify(data.location ?? "") %>', 'location: ""')
    .replace('gist: <% JSON.stringify(data.gist ?? "") %>', 'gist: ""').trimEnd() + '\n'
  if (/<%/.test(text)) throw new Error('Templater syntax left in ' + rel)
  fs.writeFileSync(path.join(VAULT, rel), text)
  const note = read(path.join(VAULT, rel))
  for (const [k, v] of Object.entries(fields)) note.doc.set(k, typeof v === 'object' ? note.doc.createNode(v) : v)
  const f = note.doc.get('facts'); if (f && f.items) f.flow = false
  write(note)
  console.log('created ' + rel)
}

render('z_Templates/Templater/World Building/Plane.md', '4. World Almanac/Planes/Limbo.md', {
  gist: "Plane of raw, unformed matter where reality holds only by will; the severed Hand dropped Redgrave, Yevelda, and Izek there (S49).",
  summary: "A plane of raw, unformed matter where reality holds only by force of will. Redgrave, Yevelda, and Izek were carried there by Izek's severed arm (S49).",
  revealed: { [P]: true },
  facts: [{ text: 'In Limbo, reality exists only through force of will.', learned: { [P]: `[[${J}|S49 Willed Into Being]]` } }],
})
render('z_Templates/Templater/World Building/Item.md', "4. World Almanac/Items/Lyssandra's Pendant.md", {
  base_item: '[[5. Mechanics/Items/Sending Stones.md|Sending Stones]]',
  holder: '[[3. The Party/Players/Roark Battleborn.md|Roark Battleborn]]',
  rarity: 'uncommon',
  gist: 'A pendant from Lyssandra Veil that works like a sending stone, linking Roark to the Umbral Athenaeum.',
  summary: 'A pendant Mistress Lyssandra Veil gave Roark. Through it he can send word to the Umbral Athenaeum, as he did from Greyfen Hollow (S49).',
  revealed: { [P]: true },
})
