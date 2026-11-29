// Shared roller for the compendium's markdown tables (5. Mechanics/Tables, module text in
// 6. Resources). Used by encounterRoll.js and lootRoll.js. Reads only; never writes.
// Rolls dice itself (the Dice Roller plugin is not required).

/** Roll "d100", "d12 + d8", "2d4+1", "3" → total. */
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

/** Cells of a markdown table row; "\|" inside a cell (wikilink aliases) is not a separator. */
export function splitRow(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split(/(?<!\\)\|/).map(c => c.trim())
}

/** The table lines directly above `^block`, else the note's first table. */
export function findTable(text, subpath = "") {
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
export function keyRange(key, max) {
  const n = s => (s === "00" && max >= 100 ? 100 : Number(s))
  const m = String(key).replace(/[–—]/g, "-").match(/^(\d+)(?:\s*-\s*(\d+))?$/)
  if (!m) return null
  return [n(m[1]), m[2] != null ? n(m[2]) : n(m[1])]
}

/** The note for a link path (with or without .md or a leading slash). */
export function tableFile(path) {
  const file = app.metadataCache.getFirstLinkpathDest(String(path).replace(/^\//, "").replace(/\.md$/, ""), "")
  if (!file) throw new Error(`Table note not found: ${path}`)
  return file
}

/** {header, rows} of a table note (rows are split cells, header excluded). */
export async function readTable(path, subpath = "") {
  const file = tableFile(path)
  const lines = findTable(await app.vault.cachedRead(file), subpath)
  return { file, header: splitRow(lines[0]), rows: lines.slice(2).map(splitRow) }
}

/** Roll a table's header formula and return {file, formula, roll, row}. */
export async function rollOn(path, subpath = "") {
  const { file, header, rows } = await readTable(path, subpath)
  const formula = header[0].replace(/^dice:\s*/i, "")
  const max = Number((formula.match(/^d(\d+)$/i) ?? [])[1]) || 0
  const roll = rollFormula(formula)
  const row = rows.find(r => { const k = keyRange(r[0], max); return k && roll >= k[0] && roll <= k[1] })
  if (!row) throw new Error(`No row for ${roll} on ${formula} (${file.basename})`)
  return { file, formula, roll, row }
}

/** Replace inline `dice:…` counts in a cell with rolled numbers, and unescape "\|". */
export function rollInline(cell) {
  return String(cell)
    .replace(/`dice:([^`]+?)(?:\\\|[^`]*)?`\s*\(`[^`]*`\)(?:\s*\([\d,]+\))?/g, (_, expr) => String(Math.max(1, rollFormula(expr.replace(/\\$/, "")))))
    .replace(/`dice:([^`\[]+?)(?:\\\|[^`]*)?`/g, (_, expr) => String(Math.max(1, rollFormula(expr.replace(/\\$/, "")))))
    .replace(/\\\|/g, "|")
}

/** Roll an amount cell: "`4d6 × 100` (1,400)", "`dice:3d6\|…` (`3d6`) (10)", "—" → number. */
export function rollAmount(cell) {
  const s = String(cell ?? "").trim()
  if (!s || s === "—" || s === "-") return 0
  const code = s.match(/`([^`]+)`/)
  if (!code) return Number(s.replace(/,/g, "")) || 0
  const expr = code[1].replace(/^dice:\s*/i, "").split("\\|")[0].split("|")[0]
  const [dice, mult] = expr.split(/\s*[×x*]\s*/)
  return rollFormula(dice) * (mult ? Number(mult.replace(/,/g, "")) : 1)
}
