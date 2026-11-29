// Random encounter tables: roll a region's `encounter_tables` (links to a table note, optionally
// to a block: "[[note#^block|Label]]"). Reads 5. Mechanics/ and 6. Resources/, never writes.
// XGE "<Env> Encounters Levels N (XGE)" links follow the party's level band (DM, 2026-11-28).
// Table reading and dice rolling live in tableRoll.js (shared with lootRoll.js).
const { getLinkPath } = await self.require.import("z_Scripts/Dataview/utils/helpers.js")
const { rollFormula, rollOn, rollInline } = await self.require.import("z_Scripts/Dataview/utils/tableRoll.js")
export { rollFormula }

const BANDS = [[1, 4, "14"], [5, 10, "510"], [11, 16, "1116"], [17, 20, "1720"]]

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

/** Roll one table link. Returns {label, roll, formula, result (markdown), source, file}. */
export async function rollTable(value, level = partyLevel()) {
  const parsed = parseTableLink(value)
  if (!parsed) throw new Error(`Not a table link: ${value}`)
  const link = bandFor(parsed, level)
  const { file, formula, roll, row } = await rollOn(link.path, link.subpath)
  const result = rollInline(row.slice(1).join(" · "))
  // Compendium file names drop punctuation ("Levels 1116"); the note's first alias keeps it ("Levels 11—16").
  const aliases = app.metadataCache.getFileCache(file)?.frontmatter?.aliases
  let alias = Array.isArray(aliases) ? aliases[0] : aliases
  // An unquoted "Chapter 2: The Lands of Barovia" alias parses as {"Chapter 2": "The Lands of Barovia"}.
  if (alias && typeof alias === "object") alias = Object.entries(alias).map(([k, v]) => `${k}: ${v}`).join(", ")
  const title = typeof alias === "string" && alias.trim() ? alias : file.basename
  const label = parsed.label || title
  const source = `[[${file.path.replace(/\.md$/, "")}${link.subpath ? "#" + link.subpath : ""}|${title}]]`
  return { label, roll, formula, result, source, file }
}
