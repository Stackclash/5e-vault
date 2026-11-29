#!/usr/bin/env node
// Vault lint. Prints findings grouped by rule. Exit code 1 if any ERROR. Levels: ERROR, WARN, and INFO
// (fields still to fill in; the Configuration Fix Notes tab lists them). Reads the vault only; --write also
// saves every finding to <index>/lint.tsv (level, rule, path, message) for the Fix Notes tab.
// Usage: node lint.js [--root <vault>] [--index <dir>] [--rule <id>] [--max <n per rule>] [--summary] [--write]
const fs = require('fs')
const path = require('path')
const { load, arr, linkTargets } = require('./vaultModel')

const arg = k => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : null }
const has = k => process.argv.includes(k)
const model = load(arg('--root') || process.cwd())
const indexDir = arg('--index') || path.join(model.root, 'z_Extra', 'index')
const max = +(arg('--max') || 15)
const only = arg('--rule')
const party = model.party // the active campaign's party; reported in the header only
// Reveal checks run for every party (DM 2026-11-29: the site exports each party, not only the active one).
const parties = model.notes.filter(n => n.type === 'party').map(n => n.name)
const isParty = who => parties.includes(who)
const ofParty = who => parties.length > 1 ? ` [${who}]` : ''

const findings = {}
const rows = []
const add = (level, rule, file, msg) => { (findings[rule] ??= { level, items: [] }).items.push(`${file}${msg ? ' — ' + msg : ''}`); rows.push([level, rule, file, msg || '']) }
const E = (r, f, m) => add('ERROR', r, f, m), W = (r, f, m) => add('WARN', r, f, m), I = (r, f, m) => add('INFO', r, f, m)
const ent = new Map(model.entities.map(e => [e.path, e]))
// A PC is shown to its own party only.
const isRevealed = (p, who) => { const e = ent.get(p); return !e || e.type === 'party' || e.type === 'campaign' || e.type === 'world' || (e.type === 'player' ? e.party === who : e.revealed.includes(who)) }
const isJournal = p => { const n = model.noteByPath.get(p); return n && n.type === 'session-journal' }
const ENTITY_TYPES = ['npc', 'region', 'settlement', 'place-of-interest', 'shop', 'plane', 'faction', 'story-item', 'story-deity', 'story-creature', 'quest']
const LOCATION_TYPES = ['region', 'settlement', 'place-of-interest', 'shop', 'world', 'plane']

for (const n of model.notes) {
  if (n.error) E('yaml-parse', n.path, n.error)
  else if (!n.type) W('no-type-tag', n.path, 'no canonical type tag; queries will not find it')
  if (n.type && LOCATION_TYPES.includes(n.type) && !n.tags.includes('location')) E('location-cotag', n.path, 'missing the location co-tag')
  if (n.type && Object.keys(n.fm)[0] !== 'obsidianUIMode') W('uimode-first', n.path, 'obsidianUIMode is not the first key')
  const imgs = arr(n.fm.images).filter(i => typeof i === 'string')
  if (imgs.some(i => i.includes('\\') || /^Z_Assets/.test(i))) W('image-path', n.path, 'backslash or wrong-case image path')
}

// key-case: vault-owned frontmatter field names are snake_case (C5b). Scans every note outside the
// generated and source folders, since the model only loads entity folders.
const KEY_CASE = /^[a-z][a-z0-9]*(_[a-z0-9]+)*$/
const PLUGIN_KEYS = new Set(['tags', 'aliases', 'cssclasses', 'obsidianUIMode', 'obsidianEditingMode', 'aat-render-enabled'])
const VALUE_KEYED_MAPS = new Set(['revealed', 'reveal', 'standing', 'renown', 'party_relationships',
  'item_pricing.base_prices', 'item_pricing.recharge_modifiers', 'shop_types', 'active', 'completed', 'steps.completed',
  'facts.learned', 'relationships.learned', 'public_name', 'note_fields', 'weather'])
const KEY_CASE_SKIP = /^(5\. Mechanics|6\. Resources|z_Templates|z_Extra|node_modules|\.)/
function checkKeys(value, at, file) {
  if (Array.isArray(value)) return value.forEach(v => checkKeys(v, at, file))
  if (!value || typeof value !== 'object' || value instanceof Date || VALUE_KEYED_MAPS.has(at)) return
  for (const [k, v] of Object.entries(value)) {
    const p = at ? at + '.' + k : k
    if (!(at === '' && (PLUGIN_KEYS.has(k) || k.startsWith('fc-'))) && !KEY_CASE.test(k)) W('key-case', file, p)
    checkKeys(v, p, file)
  }
}
if (!only || only.startsWith('key-case')) {
  const YAML = require('yaml')
  const scan = rel => fs.readdirSync(path.join(model.root, rel), { withFileTypes: true }).forEach(e => {
    const r = rel ? rel + '/' + e.name : e.name
    if (KEY_CASE_SKIP.test(r)) return
    if (e.isDirectory()) return scan(r)
    if (!e.name.endsWith('.md')) return
    const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(fs.readFileSync(path.join(model.root, r), 'utf8'))
    if (!m) return
    try { checkKeys(YAML.parse(m[1]) || {}, '', r) } catch { /* yaml-parse reports entity notes */ }
  })
  scan('')
}

// note-fields: every Configuration.note_fields entry names a snake_case field the vault-note schema documents,
// and an enum that exists (Configuration.enums, or a Configuration list of {name}; dotted paths allowed).
if (!only || only.startsWith('note-fields')) {
  const YAML = require('yaml')
  const cfgRaw = fs.readFileSync(path.join(model.root, '1. DM Toolkit/Configuration.md'), 'utf8')
  const cfg = YAML.parse(/^---\r?\n([\s\S]*?)\r?\n---/.exec(cfgRaw)?.[1] ?? '') || {}
  const refDir = path.join(model.root, '.claude/skills/vault-note/references')
  const schemaText = fs.existsSync(refDir) ? fs.readdirSync(refDir).map(n => fs.readFileSync(path.join(refDir, n), 'utf8')).join('\n') : ''
  for (const [type, entries] of Object.entries(cfg.note_fields || {})) {
    for (const e of entries || []) {
      const where = `note_fields.${type}.${e?.field}`
      if (!e?.field || !KEY_CASE.test(e.field)) W('note-fields', 'Configuration', `${where}: field name is not snake_case`)
      else if (!new RegExp('(^|[\\s`({,])' + e.field + '(:|`)', 'm').test(schemaText)) W('note-fields', 'Configuration', `${where}: not in the vault-note schema references`)
      if (e?.enum && !Array.isArray(cfg.enums?.[e.enum]) && !Array.isArray(String(e.enum).split('.').reduce((o, k) => o?.[k], cfg))) W('note-fields', 'Configuration', `${where}: enum ${e.enum} does not exist`)
    }
  }
}

// enum-value: a note_fields field that names an enum holds a value from it (Configuration.enums, or a top-level
// list of {name}). Per-party fields check each party's value.
{
  const cfg = model.config
  const optionsFor = key => {
    if (Array.isArray(cfg.enums?.[key])) return cfg.enums[key].map(String)
    const list = String(key).split('.').reduce((o, k) => o?.[k], cfg)
    return Array.isArray(list) ? list.map(o => (o && typeof o === 'object' ? o.name : o)).filter(Boolean).map(String) : null
  }
  for (const n of model.notes) for (const f of arr(n.type && cfg.note_fields?.[n.type])) {
    if (!f?.enum || !(f.field in n.fm)) continue
    const opts = optionsFor(f.enum)
    if (!opts) continue
    const v = n.fm[f.field]
    const values = f.per_party && v && typeof v === 'object' && !Array.isArray(v) ? Object.values(v) : arr(v)
    for (const x of values) if (x !== null && x !== '' && !opts.includes(String(x))) W('enum-value', n.path, `${f.field}: "${x}" is not in ${f.enum}`)
  }
}

// climate-unknown: climate names a climate in Configuration.weather.climates.
{
  const climates = arr(model.config.weather?.climates)
  const names = new Set(climates.map(c => (c && typeof c === 'object' ? c.name : c)).filter(Boolean).map(String))
  if (names.size) for (const n of model.notes) {
    const c = n.fm.climate
    if (c !== undefined && c !== null && c !== '' && !names.has(String(c))) W('climate-unknown', n.path, `climate "${c}" is not in Configuration.weather.climates`)
  }
}

for (const n of model.notes) {
  if (n.type && n.type !== 'settlement' && 'wealth' in n.fm) W('wealth-not-settlement', n.path, 'wealth applies to settlements only')
  if (n.type === 'party' && 'location' in n.fm) W('party-location-field', n.path, 'party location is derived from active PCs; set each PC\'s location instead')
  if (n.type === 'shop') for (const v of arr(n.fm.pinned_items)) for (const t of linkTargets(v)) if (!model.resolve(t)) W('pinned-unresolved', n.path, `pinned_items: ${t}`)
  if (n.type === 'session-journal') {
    const present = new Set(arr(n.fm.party_present).flatMap(linkTargets).map(t => model.resolve(t)).filter(Boolean))
    for (const t of arr(n.fm.spotlight).flatMap(linkTargets)) if (!present.has(model.resolve(t))) W('spotlight-not-present', n.path, `${t} is in spotlight but not in party_present`)
  }
}

for (const u of model.unresolved) {
  const legacyString = ['groups', 'religions'].includes(u.field)
  if (legacyString) continue // reported under legacy
  E('unresolved-link', u.path, `${u.field}: ${u.target}`)
}

const legacyByWhat = {}
for (const l of model.legacy) (legacyByWhat[l.what] ??= new Set()).add(l.path)
for (const [what, set] of Object.entries(legacyByWhat)) for (const p of set) W('legacy: ' + what, p, '')

for (const e of model.entities) {
  if (ENTITY_TYPES.includes(e.type) && !e.gist) W('missing-gist', e.path, '')
  if (e.revealed.length && !e.summary && e.type !== 'player') E('revealed-no-summary', e.path, 'revealed to the party but summary is empty')
  // A PC's summary goes to its own party's site; anything else's to every party it is revealed to.
  for (const who of e.type === 'player' ? [e.party].filter(Boolean) : e.revealed)
    for (const t of linkTargets(e.summary)) { const p = model.resolve(t); if (p && !isRevealed(p, who)) E('public-text-links-unrevealed', e.path, `summary links ${t}${ofParty(who)}`) }
  for (const who of e.revealed) if (!isParty(who)) W('unknown-party', e.path, `revealed names "${who}", which is no party note`)
}

for (const f of model.facts) {
  for (const [who, v] of Object.entries(f.learned || {})) {
    if (!v) continue
    const p = model.resolve(linkTargets(v)[0] || '')
    if (!p || !isJournal(p)) E('learned-not-a-journal', f.path, `fact "${f.text.slice(0, 50)}" learned[${who}] = ${v}`)
    if (!isParty(who)) { W('unknown-party', f.path, `fact learned[${who}] names no party note`); continue }
    if (!isRevealed(f.path, who)) E('learned-on-unrevealed', f.path, `fact learned but the entity is not revealed${ofParty(who)}`)
    for (const t of linkTargets(f.text)) { const tp = model.resolve(t); if (tp && !isRevealed(tp, who)) E('public-text-links-unrevealed', f.path, `learned fact links ${t}${ofParty(who)}`) }
  }
}

const seenEdge = new Map()
for (const e of model.edges) {
  if (e.field === 'relationships') {
    if (model.relTypes.length && !model.relTypes.includes(e.type)) W('unknown-relationship-type', e.source, e.type)
    for (const [who, v] of Object.entries(e.learned || {})) {
      if (!v) continue
      const p = model.resolve(linkTargets(v)[0] || '')
      if (!p || !isJournal(p)) E('learned-not-a-journal', e.source, `edge ${e.type} → ${e.target}`)
      if (!isParty(who)) { W('unknown-party', e.source, `edge ${e.type} → ${e.target} learned[${who}] names no party note`); continue }
      if (e.resolved && !isRevealed(e.target, who)) E('learned-edge-to-unrevealed', e.source, `${e.type} → ${e.target}${ofParty(who)}`)
    }
    const k = [e.source, e.target].sort().join('|') + '|' + e.type
    if (seenEdge.has(k) && seenEdge.get(k) !== e.source) W('mirrored-edge', e.source, `${e.type} stored on both ends with ${e.target}`)
    seenEdge.set(k, e.source)
  }
  if (e.type === 'route') { const k = [e.source, e.target].sort().join('|'); if (seenEdge.has('r' + k) && seenEdge.get('r' + k) !== e.source) W('mirrored-route', e.source, e.target); seenEdge.set('r' + k, e.source) }
}

for (const s of model.sessions) {
  const n = model.noteByPath.get(s.path)
  if (/Session Journal/.test(s.title) || /Session Journal/.test(path.basename(s.path))) W('journal-untitled', s.path, '')
  if (!s.party && s.number !== 0) E('journal-no-party', s.path, 'no party: link')
  if (!s.summary) W('journal-no-summary', s.path, '')
  if (!s.fcEnd && s.number !== 0) W('journal-no-fc-end', s.path, '')
  if (s.number !== 0 && !arr(n.fm.prep_notes).filter(Boolean).length) W('journal-no-prep-link', s.path, '')
  if (s.number !== 0 && s.counts.npcs + s.counts.locations === 0) W('journal-empty-ledger', s.path, '')
  // Every journal, wrapped or not (DM, 2026-11-17): each ledger entity needs a reveal decision, revealed or held back.
  for (const e of model.edges.filter(x => x.source === s.path && x.type.startsWith('session-') && x.resolved)) {
    const t = ent.get(e.target)
    if (s.party && t && ENTITY_TYPES.includes(t.type) && !t.revealed.includes(s.party) && !t.heldBack.includes(s.party)) W('ledger-entity-undecided', s.path, `${t.name} is in the ledger but neither revealed nor held back (revealed: false)`)
  }
}

// Campaign folders (split plan S1): a journal's or prep's folder names a campaign note, and the journal's party is that campaign's.
const campaignByName = new Map(model.campaigns.map(c => [c.name, c]))
for (const s of model.sessions) {
  const c = s.campaign && campaignByName.get(s.campaign)
  if (!c) E('journal-folder-campaign', s.path, s.campaign ? `folder "${s.campaign}" names no campaign note` : 'not in a campaign folder')
  else if (s.number !== 0 && s.party && c.party !== s.party) E('journal-folder-campaign', s.path, `party ${s.party} is not ${c.name}'s party (${c.party})`)
}
for (const p of model.preps) {
  if (!p.campaign || !campaignByName.has(p.campaign)) { E('prep-folder-campaign', p.path, p.campaign ? `folder "${p.campaign}" names no campaign note` : 'not in a campaign folder'); continue }
  const j = p.journal && model.sessions.find(s => s.path === p.journal)
  if (j && j.campaign !== p.campaign) E('prep-folder-campaign', p.path, `links a journal in folder "${j.campaign}" but sits in folder "${p.campaign}"`)
}
// The site keys each party's section by the party's site_slug and each campaign by its own (DM 2026-11-29).
// Two parties running one module need two campaign notes, so no campaign is shared across parties.
{
  const seen = new Map()
  const slugs = [...model.campaigns.map(c => ['campaign', c.path, c.siteSlug]),
    ...model.notes.filter(n => n.type === 'party').map(n => ['party', n.path, String(n.fm.site_slug ?? '').trim()])]
  for (const [kind, p, slug] of slugs) {
    if (!slug) continue
    const k = kind + '|' + slug
    if (seen.has(k)) E('site-slug-duplicate', p, `${kind} site_slug "${slug}" is also ${seen.get(k)}`)
    else seen.set(k, p)
  }
  for (const c of model.campaigns) if (!c.party) E('campaign-no-party', c.path, 'no party: link')
}
// Session numbers restart per campaign: unique within a campaign folder, and the filename's S<n> matches.
const numbered = new Map()
for (const s of model.sessions) if (s.number !== null && s.number !== undefined) {
  const k = s.campaign + '|' + s.number
  if (numbered.has(k)) E('session-number-duplicate', s.path, `S${s.number} is also ${numbered.get(k)}`)
  else numbered.set(k, s.path)
  const m = path.posix.basename(s.path).match(/^S(\d+)\b/)
  if (m && +m[1] !== Number(s.number)) E('session-number-filename', s.path, `filename says S${m[1]}, session_number is ${s.number}`)
}

for (const n of model.notes.filter(x => x.type === 'quest')) for (const st of arr(n.fm.steps)) if (st && st.status === 'played' && !st.outcome) W('step-played-no-outcome', n.path, String(st.text || '').slice(0, 50))

// Canon drift: learned/locked fact text that changed or vanished since the last index build.
const canonFile = path.join(indexDir, 'canon.tsv')
if (fs.existsSync(canonFile)) {
  const now = new Set(model.facts.map(f => f.path + '\t' + f.hash))
  for (const line of fs.readFileSync(canonFile, 'utf8').split('\n').slice(1)) {
    const [p, h, text] = line.split('\t'); if (!p) continue
    if (!now.has(p + '\t' + h)) E('canon-changed', p, `canon fact edited or removed since last index: "${(text || '').slice(0, 70)}"`)
  }
  const stamp = fs.statSync(canonFile).mtimeMs
  const newest = Math.max(...model.sessions.map(s => fs.statSync(path.join(model.root, s.path)).mtimeMs))
  if (newest > stamp) W('index-stale', 'z_Extra/index', 'a journal changed after the last index build; run buildIndex.js')
} else W('index-missing', 'z_Extra/index', 'no index yet; run buildIndex.js')

// Fill-in checks (INFO), carried over from the Configuration Fix Notes tab (DM, 2026-11-28).
const PLACEHOLDER = 'z_Assets/PlaceholderImage.png'
for (const n of model.notes) {
  if (n.type === 'npc' && n.name !== 'Npc') {
    const missing = ['gender', 'alignment', 'location', 'age'].filter(f => !n.fm[f])
    if (missing.length) I('npc-missing-fields', n.path, missing.join(', ') + (n.fm.race ? '' : '; race also empty'))
  }
  if (n.type && LOCATION_TYPES.includes(n.type)) {
    if (!['world', 'plane'].includes(n.type) && !n.fm.location) I('location-no-parent', n.path, `${n.type} has no location (parent)`)
    if (n.type === 'shop' && !arr(n.fm.items).filter(Boolean).length && !arr(n.fm.pinned_items).filter(Boolean).length) I('shop-no-items', n.path, 'no items or pinned items')
    const imgs = arr(n.fm.images).filter(i => typeof i === 'string' && i && i !== PLACEHOLDER)
    if (!imgs.length) I('location-no-image', n.path, 'no image, or only the placeholder')
  }
}
for (const s of model.sessions) {
  if (s.number === 0) continue
  const n = model.noteByPath.get(s.path)
  if (!arr(n.fm.locations).filter(Boolean).length) I('journal-no-locations', s.path, '')
}

// ---- report
const LEVEL_ORDER = { ERROR: 0, WARN: 1, INFO: 2 }
const rules = Object.entries(findings).filter(([r]) => !only || r === only || r.startsWith(only)).sort((a, b) => LEVEL_ORDER[a[1].level] - LEVEL_ORDER[b[1].level] || b[1].items.length - a[1].items.length)
let errors = 0
console.log(`Vault lint — party: ${party}${parties.length > 1 ? ` (reveal checks: ${parties.join(', ')})` : ''}; ${model.notes.length} notes, ${model.entities.length} entities, ${model.edges.length} edges, ${model.facts.length} facts`)
for (const [rule, { level, items }] of rules) {
  if (level === 'ERROR') errors += items.length
  console.log(`\n${level} ${rule} (${items.length})`)
  if (!has('--summary')) { for (const i of items.slice(0, max)) console.log('  ' + i); if (items.length > max) console.log(`  … ${items.length - max} more (--rule "${rule}" --max 999)`) }
}
const count = lvl => rules.filter(r => r[1].level === lvl).reduce((a, r) => a + r[1].items.length, 0)
console.log(`\n${errors} errors, ${count('WARN')} warnings, ${count('INFO')} to fill in.`)
if (has('--write') && !only) {
  const clean = v => String(v).replace(/[\t\n]/g, ' ')
  fs.mkdirSync(indexDir, { recursive: true })
  fs.writeFileSync(path.join(indexDir, 'lint.tsv'), ['level\trule\tpath\tmessage', ...rows.map(r => r.map(clean).join('\t'))].join('\n') + '\n')
}
process.exit(errors ? 1 : 0)
