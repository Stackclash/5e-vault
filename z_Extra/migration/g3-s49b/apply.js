// S49 follow-ups (DM 2026-11-28, lines 1-7): Hand ledger swap and hold-back; Izek DM text and stat block removal; S49 re-wrapped.
const path = require('path')
const { VAULT, read, write } = require('../fm')
const P = 'Midnight Covenant'
const open = rel => read(path.join(VAULT, rel))
const once = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('not once: ' + a.slice(0, 60)); return s.replace(a, () => b) }

// 1. S49 ledger: mechanics Hand -> story item. 
{
  const n = open('1. DM Toolkit/Session Journals/The Hunt for Vecna/S49 Willed Into Being.md')
  const items = n.doc.get('items')
  const i = items.items.findIndex(x => String(x.value ?? x).startsWith('[[5. Mechanics/Items/Hand Of Vecna.md'))
  if (i < 0) throw new Error('mechanics Hand not in ledger')
  items.set(i, '[[4. World Almanac/Items/The Hand of Vecna.md|The Hand of Vecna]]')
  n.doc.set('wrapped', true)
  console.log('S49:', write(n))
}
// 2. Hold the Hand back.
{
  const n = open('4. World Almanac/Items/The Hand of Vecna.md')
  n.doc.set('revealed', n.doc.createNode({ [P]: false }))
  console.log('Hand:', write(n))
}
// 3-7. Izek.
{
  const n = open('4. World Almanac/NPCs/Izek Strazni (COS).md')
  n.doc.set('description', 'Human again. In Limbo (S49) Redgrave rebuilt his body and stripped out everything demonic: the fiendish arm, the plated growth over the ribs, the lengthened jaw, the amber veining. He has a whole human left arm and stands at an ordinary man\'s height.')
  n.doc.set('goals', 'Undecided after S49. With the Hand gone, the debt to Vecna is broken; what he wants now, and what he owes the party, is still open.')
  const tags = n.doc.get('tags')
  for (const t of ['monster/cr/17', 'monster/size/large', 'monster/type/humanoid/human']) {
    const i = tags.items.findIndex(x => String(x.value ?? x) === t)
    if (i < 0) throw new Error('tag missing ' + t)
    tags.delete(i)
  }
  let b = n.body
  // Stat block: back to the template's empty block (keeps statblock: inline, as the NPC template does).
  const s = b.indexOf('> > [!tab|no-t] Stats\n')
  const e = b.indexOf('> > ```\n', b.indexOf('> > ```statblock\n', s)) + '> > ```\n'.length
  if (s < 0 || e < s) throw new Error('stats block not found')
  b = b.slice(0, s) + '> > [!tab|no-t] Stats\n> > ```statblock\n> >\n> > ```\n' + b.slice(e)
  b = once(b, ' — and Marrow\'s corpse is still sitting uninvestigated in Bruokdon custody, which makes this a reason to finally go look at it.', '.')
  const hs = b.indexOf('> > **How he plays the scene at [[Greyfen Hollow]]')
  const he = b.indexOf('> > **Campaign-bible dependency.**')
  if (hs < 0 || he < hs || !b.slice(hs, he).includes('> > **Party relationship.**')) throw new Error('Hidden Details span not found')
  b = b.slice(0, hs) + '> > S49 (2026-11-14): defeated; Redgrave severed the Hand with the Sunsword and remade him fully human in Limbo. The Hand returned to Vecna. He still carries the courier case.\n> >\n' + b.slice(he)
  b = once(b, '> > [[Yevelda Ovak]] does not know any of this yet.\n> >\n', '')
  n.body = b
  console.log('Izek:', write(n))
}
