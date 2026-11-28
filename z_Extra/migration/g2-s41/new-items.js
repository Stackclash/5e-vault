// G2 S41 (DM 2026-11-28): the three custom items from the warehouse haul; all in the party's Bag of Holding.
const fs = require('fs')
const path = require('path')
const { VAULT, read, write } = require('../fm')
const readRel = rel => fs.readFileSync(path.join(VAULT, rel), 'utf8')
const include = src => src.replace(/^<% tp\.file\.include\("\[\[(z_Templates\/Partials\/[^\]]+)\]\]"\) %>$/gm, (_, p) => include(readRel(p + '.md')).trimEnd())
const P = 'Midnight Covenant'
const PARTY = '[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]'
const DMH = '> > ## DM Notes\n'

function render(rel, fields, dmNotes) {
  if (fs.existsSync(path.join(VAULT, rel))) throw new Error(rel + ' exists')
  const src = readRel('z_Templates/Templater/World Building/Item.md')
  const start = src.indexOf('<%* if (!templateError) { -%>\n') + '<%* if (!templateError) { -%>\n'.length
  let text = include(src.slice(start, src.lastIndexOf('<%* } else { -%>')))
    .replace('location: <% JSON.stringify(data.location ?? "") %>', 'location: ""')
    .replace('gist: <% JSON.stringify(data.gist ?? "") %>', 'gist: ""').trimEnd() + '\n'
  if (/<%/.test(text)) throw new Error('Templater syntax left')
  if (text.split(DMH).length !== 2) throw new Error('DM Notes heading not found once')
  text = text.replace(DMH, DMH + dmNotes.map(l => '> > - ' + l + '\n').join(''))
  fs.writeFileSync(path.join(VAULT, rel), text)
  const note = read(path.join(VAULT, rel))
  for (const [k, v] of Object.entries(fields)) note.doc.set(k, typeof v === 'object' ? note.doc.createNode(v) : v)
  write(note)
  console.log('created ' + rel)
}
const base = (gist, summary) => ({ holder: PARTY, gist, summary, revealed: { [P]: true } })
const BAG = "Kept in the party's Bag of Holding (DM, 2026-11-28)."
render('4. World Almanac/Items/Penguin Token.md',
  base('Wooden token from the S41 warehouse haul that summons an 80 lb emperor penguin for a minute.',
    'A penguin token the party kept from the smugglers\' haul in the Bruokdon warehouse (S41).'),
  ['Summons an 80 lb emperor penguin. On land it can do nothing but waddle where you direct. In water it can attack as a 1 HD creature.',
   'It is destroyed if it takes any damage, and reverts to a small (1") wooden token after 1 minute.', BAG])
render('4. World Almanac/Items/Trollwax.md',
  base('Tacky, foul-tasting wax from the S41 warehouse haul; whatever tastes it may never want to again.',
    'A pot of trollwax the party kept from the smugglers\' haul in the Bruokdon warehouse (S41).'),
  ['Tacky and unpalatable. Anything that tastes it must succeed on a check or be so disgusted that it cannot taste it again.',
   'The taste takes a week to fully leave the tongue.', BAG])
render('4. World Almanac/Items/Book of Epic Boredom.md',
  base('Book from the S41 warehouse haul so dull that reading it forces a save against sleep.',
    'A book of epic boredom the party kept from the smugglers\' haul in the Bruokdon warehouse (S41).'),
  ['When reading it, save vs sleep.', BAG])
