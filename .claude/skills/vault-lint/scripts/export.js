#!/usr/bin/env node
// Site exporter (03 Migration Plan, batch I). Writes only player-facing content as JSON for the site:
// <out>/<site_slug>/entities.json, sessions.json, meta.json, images/. Reads the vault; never writes to it.
// Usage: node export.js (--party "<name>" | --campaign "<name>") --out <dir> [--dry-run] [--root <vault>]
// --party writes to the party's site_slug; --campaign to that campaign's. Either way the export is the
// whole party: every campaign of the party, and its player characters.
//
// Allowlist only: name (public_name or note name), pronounced, summary, the ## Public section, learned
// facts, learned relationships to revealed entities, fields named in reveal[party], the party's PCs with
// PLAYER_FIELDS, and published journals. DM-voice fields (description, history, goals, ## DM Notes,
// relationship notes) are never read.
const fs = require('fs')
const path = require('path')
const { spawnSync } = require('child_process')
const { load, arr, linkTargets, LEDGER } = require('./vaultModel')

const arg = k => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : null }
const dryRun = process.argv.includes('--dry-run')
const campaignName = arg('--campaign'), partyName = arg('--party'), outArg = arg('--out')
const fail = msg => { console.error('export: ' + msg); process.exit(1) }
if (!!campaignName === !!partyName || !outArg) fail('usage: node export.js (--party "<name>" | --campaign "<name>") --out <dir> [--dry-run]')

const model = load(arg('--root') || process.cwd())

// Gate: the lint must pass (it checks revealed-no-summary, public-text-links-unrevealed, learned-*).
const lint = spawnSync(process.execPath, [path.join(__dirname, 'lint.js'), '--summary'], { cwd: model.root, encoding: 'utf8' })
if (lint.status !== 0) fail('lint has errors; fix them before exporting.\n' + (lint.stdout || '') + (lint.stderr || ''))

let campaign, partyNote
if (partyName) {
  partyNote = model.notes.find(n => n.type === 'party' && n.name === partyName)
  if (!partyNote) fail(`party not found: ${partyName}`)
  // The home campaign (top-level meta campaign fields): the party's active campaign, else its latest played.
  const own = model.campaigns.filter(c => c.party === partyName)
  const home = own.find(c => c.status === 'active') || own[own.length - 1]
  if (!home) fail(`party "${partyName}" has no campaign`)
  campaign = model.noteByPath.get(home.path)
} else {
  campaign = model.notes.find(n => n.type === 'campaign' && n.name === campaignName)
  if (!campaign) fail(`campaign not found: ${campaignName}`)
  const partyPath = model.resolve(linkTargets(campaign.fm.party)[0] || '')
  if (!partyPath) fail(`campaign "${campaignName}" has no resolvable party`)
  partyNote = model.noteByPath.get(partyPath)
}
const party = partyNote.name
const partySlug = String(partyNote.fm.site_slug ?? '').trim()
const slugDir = partyName ? partySlug : String(campaign.fm.site_slug ?? '').trim()
if (!slugDir) fail(`${partyName ? `party "${partyName}"` : `campaign "${campaignName}"`} has no site_slug`)

const LOCATION_TYPES = ['world', 'region', 'settlement', 'place-of-interest', 'shop', 'plane']
const PLACEHOLDER = /PlaceholderImage\.png$/i
const truthy = (map) => !!(map && typeof map === 'object' && map[party])

// The party's own PCs are always exported, with these sheet fields (DM 2026-11-29: identity, D&D Beyond
// link, appearance, stats). Not exported: background, features, spells, inventory, currencies, location.
const PLAYER_FIELDS = ['active', 'race', 'classes', 'level', 'alignment', 'image', 'url', 'description',
  'ac', 'hp', 'speed', 'passives', 'proficiencies']
const ownPC = e => e.type === 'player' && e.party === party

// ---- revealed entities and their public names and slugs
const revealed = model.entities.filter(e => e.revealed.includes(party) || ownPC(e))
const revealedPath = new Set(revealed.map(e => e.path))
const publicName = e => {
  const pn = model.noteByPath.get(e.path).fm.public_name
  // Without a public name, drop the vault's source suffix ("Baba Lysaga (COS)" → "Baba Lysaga").
  return (pn && typeof pn === 'object' && typeof pn[party] === 'string' && pn[party].trim()) || e.name.replace(/\s*\([A-Z0-9]+\)$/, '')
}
const slugify = s => String(s).normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'entry'
const slugOf = new Map(), nameOf = new Map(), used = new Set()
for (const e of [...revealed].sort((a, b) => a.path.localeCompare(b.path))) {
  const name = publicName(e)
  let slug = slugify(name), i = 2
  while (used.has(slug)) slug = `${slugify(name)}-${i++}`
  used.add(slug); slugOf.set(e.path, slug); nameOf.set(e.path, name)
}

// ---- wikilinks in exported text: revealed → [text](entity:slug); otherwise plain text; embeds dropped
const plainName = p => path.posix.basename(p, '.md').replace(/\s*\([A-Z0-9]+\)$/, '')
function convertText(s) {
  return String(s ?? '').replace(/(!?)\[\[([^\]|#]+)(#[^\]|]*)?(?:\|([^\]]*))?\]\]/g, (_, bang, target, _h, alias) => {
    if (bang) return ''
    const p = model.resolve(target)
    if (p && revealedPath.has(p)) return `[${alias || nameOf.get(p)}](entity:${slugOf.get(p)})`
    return alias || plainName(p || target)
  }).replace(/[ \t]+\n/g, '\n').trim()
}
const convertValue = v => Array.isArray(v) ? v.map(convertValue).filter(x => x !== '')
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, convertValue(x)]))
  : typeof v === 'string' ? convertText(v) : v

const publicSection = body => {
  const m = String(body ?? '').match(/^## Public[ \t]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m)
  return m ? convertText(m[1]) : ''
}

// ---- published sessions
const published = model.sessions.filter(s => s.publish && s.party === party)
const sessionByPath = new Map(published.map(s => [s.path, s]))
// Session numbers restart per campaign, so sessions are referenced by slug: <campaign site_slug>-s<n>-<title>.
const campaignSlugOf = s => model.campaigns.find(c => c.name === s.campaign && c.party === party)?.siteSlug || slugify(s.campaign || '')
const sessionSlug = s => `${campaignSlugOf(s)}-s${s.number}-${slugify(s.title)}`
const sessionRef = v => { const p = model.resolve(linkTargets(v)[0] || ''); const s = p && sessionByPath.get(p); return s ? sessionSlug(s) : null }

// ---- images: copied under slug-based names (source filenames can carry private names)
const images = [] // { from, to }
function exportImages(e) {
  const out = []
  arr(model.noteByPath.get(e.path).fm.images).forEach(v => {
    const rel = (linkTargets(v)[0] || String(v ?? '')).trim().replace(/\\/g, '/')
    if (!rel || PLACEHOLDER.test(rel)) return
    const abs = path.join(model.root, rel)
    if (!fs.existsSync(abs)) return
    const to = `images/${slugOf.get(e.path)}-${out.length + 1}${path.extname(rel).toLowerCase()}`
    images.push({ from: abs, to }); out.push(to)
  })
  return out
}

// ---- entities
const ledgerTypes = new Set(Object.values(LEDGER).map(t => 'session-' + t))
const entities = revealed.map(e => {
  const note = model.noteByPath.get(e.path), fm = note.fm
  const revealFields = arr(fm.reveal && fm.reveal[party]).map(String)
  const relationships = []
  for (const ed of model.edges) {
    if (ed.source !== e.path || !ed.resolved || !revealedPath.has(ed.target)) continue
    const fieldRevealed = ed.field !== 'relationships' && revealFields.includes(ed.field)
    const autoLocation = ed.field === 'location' && LOCATION_TYPES.includes(e.type) // DM 2026-11-28: places show their revealed parent
    const learned = ed.field === 'relationships' && truthy(ed.learned)
    if (learned || fieldRevealed || autoLocation) relationships.push({ type: ed.type, target: slugOf.get(ed.target) })
  }
  const fields = {}
  for (const f of revealFields) if (f in fm) fields[f] = convertValue(fm[f]) // each field revealed by an approved line
  if (ownPC(e)) for (const f of PLAYER_FIELDS) if (f in fm && fm[f] !== null && fm[f] !== '') fields[f] = convertValue(fm[f])
  return {
    slug: slugOf.get(e.path), name: nameOf.get(e.path), type: e.type,
    // pronounced spells the note name, so it is withheld when a public_name hides that name (Rose: "…DURST").
    pronounced: nameOf.get(e.path) !== e.name.replace(/\s*\([A-Z0-9]+\)$/, '') ? '' : String(fm.pronounced ?? '').trim(),
    summary: convertText(e.summary),
    publicBody: publicSection(note.body),
    facts: model.facts.filter(f => f.path === e.path && truthy(f.learned))
      .map(f => ({ text: convertText(f.text), session: sessionRef(f.learned[party]) })),
    relationships: relationships.sort((a, b) => a.type.localeCompare(b.type) || a.target.localeCompare(b.target)),
    sessions: published.filter(s => model.edges.some(ed => ed.source === s.path && ed.target === e.path && ledgerTypes.has(ed.type))).map(sessionSlug),
    images: exportImages(e),
    fields,
  }
}).sort((a, b) => a.slug.localeCompare(b.slug))

// ---- campaigns: every campaign of the party; a published session belongs to the campaign its folder names
const campaignByName = new Map(model.campaigns.filter(c => c.party === party).map(c => [c.name, c]))
for (const s of published) {
  const c = campaignByName.get(s.campaign)
  if (!c) fail(`S${s.number} is in folder "${s.campaign}", which names no campaign of ${party}`)
  if (!c.siteSlug) fail(`campaign "${c.name}" has no site_slug (needed for its published sessions)`)
}

// ---- sessions
const sessions = published.map(s => {
  const note = model.noteByPath.get(s.path)
  const entityRefs = []
  for (const ed of model.edges) if (ed.source === s.path && ledgerTypes.has(ed.type) && revealedPath.has(ed.target))
    entityRefs.push({ role: ed.type.replace(/^session-/, ''), target: slugOf.get(ed.target) })
  return {
    number: s.number, slug: sessionSlug(s), campaign: campaignByName.get(s.campaign).siteSlug, title: s.title, date: s.date,
    fcDate: String(s.fcDate ?? ''), fcEnd: String(s.fcEnd ?? ''),
    summary: convertText(s.summary), publicBody: publicSection(note.body), entities: entityRefs,
  }
})

const meta = {
  campaign: campaign.name, slug: slugDir, party,
  summary: convertText(campaign.fm.summary),
  // The party's site_slug (null until set) and player-safe summary (DM 2026-11-29; for the site's party sections).
  partySlug: partySlug || null, partySummary: convertText(partyNote.fm.summary),
  latestSession: sessions.length ? sessions[sessions.length - 1].slug : null,
  // Ordered by first session played (model.campaigns). Numbers restart per campaign, so ranges may overlap. A campaign with no published session is listed with null session bounds.
  campaigns: [...campaignByName.values()].map(c => {
    const nums = sessions.filter(s => s.campaign === c.siteSlug).map(s => s.number)
    return { name: c.name, slug: c.siteSlug, summary: convertText(model.noteByPath.get(c.path).fm.summary), status: c.status,
      levelRange: c.levelRange, firstSession: nums.length ? Math.min(...nums) : null, lastSession: nums.length ? Math.max(...nums) : null }
  }),
  exportedAt: new Date().toISOString(),
  counts: { entities: entities.length, sessions: sessions.length, facts: entities.reduce((n, e) => n + e.facts.length, 0), images: images.length },
}

// ---- dry run: what is newly visible since the last export in --out
const dest = path.resolve(outArg, slugDir)
if (dryRun) {
  const prev = f => { try { return JSON.parse(fs.readFileSync(path.join(dest, f), 'utf8')) } catch { return null } }
  const pe = prev('entities.json') || [], ps = prev('sessions.json') || []
  const has = (list, key) => new Set(list.flatMap(key))
  const oldEnt = has(pe, e => [e.slug]), oldFact = has(pe, e => e.facts.map(f => e.slug + '|' + f.text))
  const oldEdge = has(pe, e => e.relationships.map(r => `${e.slug}|${r.type}|${r.target}`)), oldImg = has(pe, e => e.images)
  const oldSes = has(ps, s => [s.slug])
  const section = (title, items) => { console.log(`\n${title} (${items.length})`); items.forEach(i => console.log('  ' + i)) }
  console.log(`Dry run: ${campaign.name} → ${dest}${pe.length ? '' : ' (no previous export: everything is new)'}`)
  section('New entities', entities.filter(e => !oldEnt.has(e.slug)).map(e => `${e.type}: ${e.name}`))
  section('New facts', entities.flatMap(e => e.facts.filter(f => !oldFact.has(e.slug + '|' + f.text)).map(f => `${e.name}: ${f.text}`)))
  section('New relationships', entities.flatMap(e => e.relationships.filter(r => !oldEdge.has(`${e.slug}|${r.type}|${r.target}`)).map(r => `${e.slug} ${r.type} ${r.target}`)))
  section('New images', entities.flatMap(e => e.images.filter(i => !oldImg.has(i))))
  section('New sessions', sessions.filter(s => !oldSes.has(s.slug)).map(s => `${s.campaign} S${s.number} ${s.title}`))
  section('Campaigns', meta.campaigns.map(c => `${c.name} (${c.slug}): ${c.firstSession === null ? 'no published sessions' : `S${c.firstSession}–S${c.lastSession}`}${c.status ? ', ' + c.status : ''}`))
  process.exit(0)
}

// ---- write
fs.rmSync(dest, { recursive: true, force: true })
fs.mkdirSync(path.join(dest, 'images'), { recursive: true })
const json = (f, v) => fs.writeFileSync(path.join(dest, f), JSON.stringify(v, null, 2) + '\n')
json('entities.json', entities); json('sessions.json', sessions); json('meta.json', meta)
for (const i of images) fs.copyFileSync(i.from, path.join(dest, i.to))
console.log(`Exported ${campaign.name} to ${dest}: ${meta.counts.entities} entities, ${meta.counts.sessions} sessions, ${meta.counts.facts} facts, ${meta.counts.images} images.`)
