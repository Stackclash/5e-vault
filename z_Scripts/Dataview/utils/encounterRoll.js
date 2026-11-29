// Random encounter tables: roll a region's `encounter_tables` (links to a table note, optionally
// to a block: "[[note#^block|Label]]"). Reads 5. Mechanics/ and 6. Resources/, never writes.
// XGE "<Env> Encounters Levels N (XGE)" links follow the party's level band (DM, 2026-11-28).
// Rolls the table's header formula (d100, d12 + d8, …) and every inline `dice:` count in the row,
// without the Dice Roller plugin.
const { getLinkPath } = await self.require.import("z_Scripts/Dataview/utils/helpers.js")

const BANDS = [[1, 4, "14"], [5, 10, "510"], [11, 16, "1116"], [17, 20, "1720"]]

/** Roll "d100", "d12 + d8", "2d4+1", "3" → {total, text}. */
export function rollFormula(formula) {
  const terms = String(formula).replace(/\s+/g, "").replace(/-/g, "+-").split("+").filter(Boolean)
  let total = 0
  for (const t of terms) {
    const m = t.match(/^(-?)(\d*)d(\d+)$/i)
    if (m) {
      const sign = m[1] ? -1 : 1
      for (let i = 0; i < (Number(m[2]) || 1); i++) total += sign * (Math.floor(Math.random() * Number(m[3])) + 1)
    } else if (/^-?\d+$/.test(t)) total += Number(t)
    else throw new Error(`Can't roll "${formula}"`)
  }
  return total
}

/** {path, subpath, label} from a frontmatter link string or a Dataview Link. */
export function parseTableLink(value) {
  if (value && typeof value === "object" && value.path) {
    // Dataview Links store a block id without its "^" (type "block"); put it back.
    const sub = value.subpath ? String(value.subpath).replace(/^#/, "") : ""
    return { path: value.path, subpath: sub && value.type === "block" && !sub.startsWith("^") ? "^" + sub : sub, label: value.display || "" }
  }
  const m = String(value ?? "").match(/^\[\[([^#|\]]+)(?:#([^|\]]+))?(?:\|([^\]]+))?\]\]$/)
  if (!m) return null
  return { path: m[1], subpath: m[2] ?? "", label: m[3] ?? "" }
}

/** The party's level: latest journal's party_level for the active party (null if none). */
export function partyLevel() {
  const dv = app.plugins.getPlugin("dataview").api
  const campaign = dv.page(getLinkPath(dv.page("Configuration")?.active_campaign) ?? "")
  const partyPath = getLinkPath(campaign?.party)
  const last = dv.pages("#session-journal").where(j => getLinkPath(j.party) === partyPath && j.party_level != null)
    .sort(j => j.session_number, "desc").array()[0]
  return last ? Number(last.party_level) : null
}

/** Swap an XGE level-band table for the band matching `level`. */
function bandFor(link, level) {
  const m = link.path.match(/^(.*Encounters Levels )(\d+)( \(XGE\)(?:\.md)?)$/)
  if (!m || level == null) return link
  const band = BANDS.find(([lo, hi]) => level >= lo && level <= hi)?.[2]
  if (!band || band === m[2]) return link
  const path = `${m[1]}${band}${m[3]}`
  const subpath = link.subpath.replace(/-\d+$/, `-${band}`)
  return { ...link, path, subpath, band: true }
}

function splitRow(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map(c => c.trim())
}

/** Find the table: the one directly above `^block`, else the note's first table. */
function findTable(text, subpath) {
  const lines = text.split("\n")
  let end = -1
  if (subpath.startsWith("^")) {
    const i = lines.findIndex(l => l.trim() === subpath)
    if (i < 0) throw new Error(`No block ${subpath}`)
    end = i - 1
    while (end >= 0 && !lines[end].trim().startsWith("|")) end--
  } else if (subpath) {
    throw new Error(`Link to "${subpath}" is not a block (^id); link the table's block`)
  } else {
    end = lines.findIndex(l => l.trim().startsWith("|"))
    while (end + 1 < lines.length && lines[end + 1].trim().startsWith("|")) end++
  }
  let start = end
  while (start - 1 >= 0 && lines[start - 1].trim().startsWith("|")) start--
  if (end < 0 || end - start < 2) throw new Error("No table found")
  return lines.slice(start, end + 1)
}

/** Resolve a row key ("07", "11-13", "00", "96–00") to [lo, hi]. */
function keyRange(key, max) {
  const n = s => (s === "00" && max >= 100 ? 100 : Number(s))
  const m = key.replace(/[–—]/g, "-").match(/^(\d+)(?:\s*-\s*(\d+))?$/)
  if (!m) return null
  return [n(m[1]), m[2] != null ? n(m[2]) : n(m[1])]
}

/** Roll one table link. Returns {label, roll, formula, result (markdown), source, file}. */
export async function rollTable(value, level = partyLevel()) {
  const parsed = parseTableLink(value)
  if (!parsed) throw new Error(`Not a table link: ${value}`)
  const link = bandFor(parsed, level)
  const file = app.metadataCache.getFirstLinkpathDest(link.path.replace(/\.md$/, ""), "")
  if (!file) throw new Error(`Table note not found: ${link.path}`)
  const rows = findTable(await app.vault.cachedRead(file), link.subpath)
  const header = splitRow(rows[0])
  const formula = header[0].replace(/^dice:\s*/i, "")
  const max = Number((formula.match(/^d(\d+)$/i) ?? [])[1]) || 0
  const roll = rollFormula(formula)
  const body = rows.slice(2).map(splitRow)
  const hit = body.find(r => { const k = keyRange(r[0], max); return k && roll >= k[0] && roll <= k[1] })
  if (!hit) throw new Error(`No row for ${roll} on ${formula}`)
  const result = hit.slice(1).join(" · ")
    .replace(/`dice:([^`]+?)(?:\\\|[^`]*)?`\s*\(`[^`]*`\)/g, (_, expr) => String(Math.max(1, rollFormula(expr.replace(/\\$/, "")))))
    .replace(/`dice:([^`]+?)(?:\\\|[^`]*)?`/g, (_, expr) => String(Math.max(1, rollFormula(expr.replace(/\\$/, "")))))
    .replace(/\\\|/g, "|")
  const label = parsed.label || file.basename
  const source = `[[${file.path.replace(/\.md$/, "")}${link.subpath ? "#" + link.subpath : ""}|${file.basename}]]`
  return { label, roll, formula, result, source, file }
}
