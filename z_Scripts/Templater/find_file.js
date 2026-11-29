// Strict compendium matcher (DM, 2026-11-28): turns a D&D Beyond or import name into a link to a note
// in `searchPath`, or returns the name as plain text when nothing matches well. A plain name is better
// than a confident wrong link. It never takes a loose top hit (the old MiniSearch matcher linked
// "Little Bag of Sand" to Bag of Beans and "Small Knife" to Charming Knife).
//
// 1. Exact: a normalized variant of the name equals a note's name or alias. Normalizing drops case,
//    apostrophes, punctuation, and a trailing source tag "(XGE)". Variants: the name as is; comma
//    inverted ("Crossbow, Light" -> light crossbow, "Longbow, +2" -> +2 longbow); without its
//    parenthetical; with " armor" added (Plate -> Plate Armor); two words swapped (High Elf -> elf high);
//    and, with opts.prefix, the prefix in front ("Forge Domain" -> cleric forge domain).
// 2. Near: the note's words contain all the name's words plus at most one more (Arrows -> Arrows (20)),
//    and no other note ties.
// Ties prefer a note whose file name (not just an alias) matches, then core notes (no source tag), then
// official sources (OFFICIAL, in order) over third-party ones; a tie that remains returns plain text.
//
// Usage: await find_file(text, "5. Mechanics/Items", {prefix}) -> "[[path|label]]" or text, where label is the
// name or alias that matched. find_file.match(text, searchPath, opts) -> {link, how, path, label}.

const INDEX_TTL_MS = 60000
const indexes = new Map()

const SOURCE_TAG = /\s*\([A-Z][A-Z0-9]{1,}\)\s*$/
const OFFICIAL = ['DMG', 'MM', 'XGE', 'TCE', 'MPMM', 'VGM', 'MTF', 'VRGR', 'COS', 'VEOR', 'BAM', 'TOA', 'ERLW', 'BGDIA']

function norm(s) {
  return String(s ?? "")
    .replace(SOURCE_TAG, "")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9+]+/g, " ")
    .trim()
}

// Variant tiers, tried in order: the full name first; without its parenthetical only if nothing matched.
function variants(text, prefix) {
  const raw = String(text ?? "").replace(SOURCE_TAG, "").trim()
  const paren = raw.match(/^(.*?)\s*\(([^)]*)\)\s*$/)
  const noParen = raw.replace(/\s*\([^)]*\)\s*/g, " ").trim()
  const tier = bases => {
    const out = new Set()
    const add = s => { const n = norm(s); if (n) { out.add(n); out.add(n + " armor") } }
    for (const base of bases) {
      add(base)
      const comma = base.match(/^([^,]+),\s*(.+)$/)
      if (comma) add(`${comma[2]} ${comma[1]}`)
      const words = norm(base).split(" ")
      if (words.length === 2) add(`${words[1]} ${words[0]}`)
    }
    if (prefix) for (const v of [...out]) out.add(`${norm(prefix)} ${v}`)
    return [...out]
  }
  // "Potion of Healing (Greater)" -> "Potion of Greater Healing": the parenthetical before the last word.
  const inserted = paren ? paren[1].replace(/(\S+)$/, `${paren[2]} $1`) : null
  const tiers = [tier([raw, ...(inserted ? [inserted] : [])])]
  if (noParen !== raw) tiers.push(tier([noParen]))
  return tiers
}

function buildIndex(searchPath) {
  const cached = indexes.get(searchPath)
  if (cached && Date.now() - cached.at < INDEX_TTL_MS) return cached.entries
  const dv = app.plugins.getPlugin("dataview").api
  // Empty notes (e.g. created by clicking an unresolved link) are never match targets.
  const entries = dv.pages(`"${searchPath}"`).array().filter(p => p.file.size > 0).map(p => {
    const aliases = (Array.isArray(p.aliases) ? p.aliases : p.aliases ? [p.aliases] : [])
      .map(a => (a && typeof a === "object" ? Object.entries(a).map(([k, v]) => `${k}: ${v}`).join(", ") : a))
      .filter(a => typeof a === "string")
    // display: normalized name -> its original text, so a link through an alias shows that alias.
    const display = new Map()
    for (const a of [...aliases, p.file.name]) { const n = norm(a); if (n && !display.has(n)) display.set(n, a) }
    const names = [...display.keys()]
    const tag = (p.file.name.match(/\(([A-Z][A-Z0-9]+)\)\s*$/) || [])[1]
    const rank = !tag ? 0 : OFFICIAL.includes(tag) ? 1 + OFFICIAL.indexOf(tag) : 100
    return { path: p.file.path, name: p.file.name, fileName: norm(p.file.name), rank, names, display, words: names.map(n => new Set(n.split(" "))) }
  })
  indexes.set(searchPath, { at: Date.now(), entries })
  return entries
}

function pick(candidates, vs = []) {
  const unique = [...new Map(candidates.map(c => [c.path, c])).values()]
  if (unique.length <= 1) return unique[0] ?? null
  const byFile = unique.filter(c => vs.includes(c.fileName))
  let pool = byFile.length ? byFile : unique
  // Bestiary "Legendary Group" notes (lair actions) share the creature's name; prefer the creature.
  const creatures = pool.filter(c => !c.path.includes('/Legendary Group/'))
  if (creatures.length) pool = creatures
  const best = Math.min(...pool.map(c => c.rank))
  const top = pool.filter(c => c.rank === best)
  return top.length === 1 ? top[0] : null
}

function nearest(entries, vs) {
  let best = [], bestExtra = Infinity
  const qs = vs.filter(v => !v.endsWith(" armor") || !vs.includes(v.slice(0, -6))).map(v => v.split(" "))
  for (const e of entries) {
    for (const words of e.words) {
      for (const q of qs) {
        if (!q.every(w => words.has(w))) continue
        const extra = words.size - new Set(q).size
        if (extra > 1) continue
        if (extra < bestExtra) { best = [e]; bestExtra = extra } else if (extra === bestExtra) best.push(e)
      }
    }
  }
  return best.length ? pick(best, vs) : null
}

function match(text, searchPath, opts = {}) {
  const name = String(text ?? "").trim()
  if (!name) return { link: "", how: "none", path: null }
  const entries = buildIndex(searchPath)
  const tiers = variants(name, opts.prefix)
  // The link text is the name or alias that matched, so a generic note keeps the specific item:
  // "Longbow, +2" -> [[…/2 Weapon.md|+2 Longbow]], not "2 Weapon" (DM, 2026-11-28).
  const hit = (e, how, label) => ({ link: `[[${e.path}|${label || e.name}]]`, how, path: e.path, label: label || e.name })
  for (const vs of tiers) {
    const exact = pick(entries.filter(e => e.names.some(n => vs.includes(n))), vs)
    if (exact) {
      const matched = vs.find(v => exact.names.includes(v))
      return hit(exact, "exact", exact.display.get(matched))
    }
  }
  for (const vs of tiers) {
    const near = nearest(entries, vs)
    if (near) return hit(near, "near")
  }
  return { link: name, how: "none", path: null }
}

async function findFile(text, searchPath, opts = {}) {
  return match(text, searchPath, opts).link
}
findFile.match = match
findFile.norm = norm

module.exports = findFile
