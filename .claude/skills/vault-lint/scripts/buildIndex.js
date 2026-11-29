#!/usr/bin/env node
// Builds the agent index from frontmatter. Writes only to <vault>/z_Extra/index (or --out <dir>).
// Usage: node buildIndex.js [--root <vault>] [--out <dir>]
const fs = require('fs')
const path = require('path')
const { load, arr, linkTargets } = require('./vaultModel')

const arg = k => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : null }
const model = load(arg('--root') || process.cwd())
const out = arg('--out') || path.join(model.root, 'z_Extra', 'index')
fs.mkdirSync(out, { recursive: true })

const clean = v => String(v ?? '').replace(/[\t\r\n]+/g, ' ').trim()
const tsv = (file, header, rows) => fs.writeFileSync(path.join(out, file), [header, ...rows].map(r => r.map(clean).join('\t')).join('\n') + '\n')
const parties = l => Object.entries(l || {}).filter(([, v]) => v).map(([k]) => k).join(',')
// A learned value names its journal as <campaign>/S<n>: numbers restart per campaign.
const sessionOf = v => { const p = model.resolve(linkTargets(v)[0] || ''); const s = p && model.sessions.find(x => x.path === p)
  if (s) return `${s.campaign}/S${s.number}`
  const m = String(v ?? '').match(/S(\d+)/); return m ? 'S' + m[1] : '' }
const learnedIn = l => Object.entries(l || {}).filter(([, v]) => v).map(([k, v]) => `${k}:${sessionOf(v) || 'yes'}`).join(',')

tsv('entities.tsv', ['type', 'name', 'aliases', 'path', 'parent', 'status', 'revealed_to', 'gist'],
  model.entities.sort((a, b) => a.type.localeCompare(b.type) || a.name.localeCompare(b.name))
    .map(e => [e.type + (e.kind ? ':' + e.kind : ''), e.name, e.aliases.join('; '), e.path, e.parent, e.status, e.revealed.join(','), e.gist || e.summary.slice(0, 160)]))

tsv('edges.tsv', ['source', 'type', 'target', 'learned_by', 'note'],
  model.edges.map(e => [e.source, e.type, e.target + (e.resolved ? '' : ' (UNRESOLVED)'), learnedIn(e.learned), e.note]))

tsv('sessions.tsv', ['number', 'title', 'date', 'fc_date', 'fc_end', 'party', 'campaign', 'wrapped', 'publish', 'path', 'ledger_counts', 'summary'],
  model.sessions.map(s => [s.number, s.title, s.date, s.fcDate, s.fcEnd, s.party || '', s.campaign || '', s.wrapped, s.publish, s.path,
    Object.entries(s.counts).map(([k, v]) => `${k}=${v}`).join(' '), s.summary]))

tsv('facts.tsv', ['entity', 'learned_by', 'locked', 'text'], model.facts.map(f => [f.path, learnedIn(f.learned), f.locked, f.text]))

// Canon snapshot: learned or locked fact text. lint.js diffs the vault against this file.
tsv('canon.tsv', ['entity', 'hash', 'text'], model.facts.filter(f => f.locked || parties(f.learned)).map(f => [f.path, f.hash, f.text]))

// state.md
const last = model.sessions.filter(s => s.party === model.party).pop()
const lastNote = last && model.noteByPath.get(last.path)
const quests = model.entities.filter(e => e.type === 'quest' && e.status === 'active')
const scratch = fs.existsSync(path.join(model.root, '2. Scratch Notes'))
  ? fs.readdirSync(path.join(model.root, '2. Scratch Notes')).filter(f => /Live Session/i.test(f) && !/filed:\s*true/.test(fs.readFileSync(path.join(model.root, '2. Scratch Notes', f), 'utf8').slice(0, 400))) : []
// Party location is derived from the active PCs in the active party; "split" when they differ.
const linkName = l => String(l ?? '').replace(/^\[\[|\]\]$/g, '').split('|').pop().replace(/\.md$/, '').split('/').pop()
const resolveFirst = v => { const t = linkTargets(v)[0]; return t ? model.resolve(t) : null }
const pcs = model.notes.filter(n => n.type === 'player' && n.fm.active === true && resolveFirst(n.fm.party)
  && path.posix.basename(resolveFirst(n.fm.party), '.md') === model.party)
const pcPlaces = new Map()
for (const pc of pcs) { const at = linkName(arr(pc.fm.location)[0]) || 'unknown'; pcPlaces.set(at, [...(pcPlaces.get(at) || []), pc.name]) }
const partyWhere = !pcs.length ? 'unknown (no active PCs)' : pcPlaces.size === 1 ? [...pcPlaces.keys()][0]
  : 'split: ' + [...pcPlaces].map(([at, who]) => `${at} (${who.join(', ')})`).join('; ')
const recent = model.sessions.filter(s => s.party === model.party).slice(-3).reverse()
const spotlight = recent.map(s => `${s.campaign} S${s.number}: ${arr(model.noteByPath.get(s.path)?.fm.spotlight).map(linkName).join(', ') || '—'}`).join('; ')
const where = lastNote ?[].concat(lastNote.fm.locations || []).map(l => String(l).replace(/^\[\[|\]\]$/g, '').split('|').pop().replace(/\.md$/, '')).join(', ') : ''
fs.writeFileSync(path.join(out, 'state.md'), [
  `built: ${new Date().toISOString()}`,
  `campaign: ${model.campaign}`, `party: ${model.party}`,
  `campaigns (party): ${model.campaigns.filter(c => c.party === model.party).map(c => `${c.name} ${c.sessions.length ? `S${Math.min(...c.sessions)}–S${Math.max(...c.sessions)}` : 'no sessions'}${c.status ? ' ' + c.status : ''}`).join('; ') || 'none'}`,
  last ? `latest session: ${last.campaign} S${last.number} ${last.title} (played ${last.date}; in-world ${last.fcDate}${last.fcEnd ? ' to ' + last.fcEnd : ''}; wrapped: ${last.wrapped})` : 'latest session: none',
  `latest session locations: ${where}`,
  `latest session path: ${last ? last.path : ''}`,
  `party location (from active PCs): ${partyWhere}`,
  `recent spotlight: ${spotlight || 'none'}`,
  `active quests: ${quests.map(q => q.name).join('; ') || 'none'}`,
  `unfiled live-session logs: ${scratch.join('; ') || 'none'}`,
  `counts: ${model.entities.length} entities, ${model.edges.length} edges, ${model.facts.length} facts, ${model.sessions.length} sessions`,
  `legacy shapes still present: ${model.legacy.length} (run lint.js for detail)`,
].join('\n') + '\n')

console.log(`Index written to ${out}: ${model.entities.length} entities, ${model.edges.length} edges, ${model.facts.length} facts, ${model.sessions.length} sessions.`)
