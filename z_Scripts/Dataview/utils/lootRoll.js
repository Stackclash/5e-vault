// DMG treasure (5. Mechanics/Tables): Individual Treasure (× creatures) or a Treasure Hoard by CR.
// Coins are rolled per coin; gems and art objects are rolled on their value tables; "Roll N times on
// Magic Item Table X" is rolled, following nested `dice: [[table#^block]]` rows. Reads only.
const { rollOn, readTable, rollInline, rollAmount } = await self.require.import("z_Scripts/Dataview/utils/tableRoll.js")

const T = "5. Mechanics/Tables/"
const COINS = ["cp", "sp", "ep", "gp", "pp"]
const GP = { cp: 0.01, sp: 0.1, ep: 0.5, gp: 1, pp: 10 }

/** DMG CR band suffix used in the table note names. */
export function crBand(cr) {
  const n = Number(cr) || 0
  return n <= 4 ? "04" : n <= 10 ? "510" : n <= 16 ? "1116" : "17"
}

const emptyCoins = () => Object.fromEntries(COINS.map(c => [c, 0]))
const coinIndex = header => COINS.map(c => header.findIndex(h => h.trim().toLowerCase() === c))

/** One magic item roll, following nested sub-tables. Returns markdown. */
async function rollItem(path, subpath = "", depth = 0) {
  const { row } = await rollOn(path, subpath)
  const cell = row.slice(1).join(" · ")
  const nested = cell.match(/`dice:\s*\[\[\/?([^#\]|]+)#(\^[^\]|]+)\]\]`/)
  if (nested && depth < 4) return rollItem(nested[1], nested[2], depth + 1)
  return rollInline(cell)
}

/** Gems or art objects: "`dice:2d4…` (`2d4`) (5) 25 gp art objects" → [{name, value}] per object. */
async function rollValuables(cell) {
  const m = String(cell).match(/([\d,]+)\s*gp\s+(gems|art objects)/i)
  if (!m) return []
  const value = Number(m[1].replace(/,/g, ""))
  const table = `${T}${value} Gp ${/gems/i.test(m[2]) ? "Gemstones" : "Art Objects"}`
  const count = rollAmount(cell)
  const out = []
  for (let i = 0; i < count; i++) {
    const { row } = await rollOn(table)
    out.push({ name: rollInline(row.slice(1).join(" · ")), value, kind: /gems/i.test(m[2]) ? "gem" : "art" })
  }
  return out
}

/** "Roll 1d4 times on [[A]] and once on [[B]]" → item markdown list. */
async function rollMagic(cell) {
  const items = []
  for (const part of String(cell).split(/\s+and\s+/)) {
    const link = part.match(/\[\[\/?([^\]\\|#]+)/)
    if (!link) continue
    const count = /\bonce\b/i.test(part) ? 1 : /\btwice\b/i.test(part) ? 2 : rollAmount(part)
    for (let i = 0; i < count; i++) items.push(await rollItem(link[1]))
  }
  return items
}

/**
 * Roll treasure. {type: "individual"|"hoard", cr, count} →
 * {band, coins, valuables: [{name, value, kind, count}], items: [markdown], coinGp, valuablesGp, totalGp}
 */
export async function rollLoot({ type = "individual", cr = 0, count = 1 } = {}) {
  const band = crBand(cr)
  const coins = emptyCoins()
  let valuables = [], items = []
  if (type === "hoard") {
    const path = `${T}Treasure Hoard Challenge ${band}`
    const { header, rows } = await readTable(path, `^treasure-hoard-challenge-${band}`)
    coinIndex(header).forEach((i, k) => { if (i >= 0) coins[COINS[k]] += rollAmount(rows[0][i]) })
    const { row } = await rollOn(path, "^gems-or-art-objects-magic-items")
    valuables = await rollValuables(row[1])
    items = await rollMagic(row[2])
  } else {
    const path = `${T}Individual Treasure Challenge ${band}`
    const block = `^individual-treasure-challenge-${band}`
    const cols = coinIndex((await readTable(path, block)).header)
    for (let n = 0; n < Math.max(1, Math.floor(count)); n++) {
      const { row } = await rollOn(path, block)
      cols.forEach((i, k) => { if (i >= 0) coins[COINS[k]] += rollAmount(row[i]) })
    }
  }
  const grouped = new Map()
  for (const v of valuables) {
    const key = `${v.kind}|${v.value}|${v.name}`
    grouped.set(key, { ...v, count: (grouped.get(key)?.count ?? 0) + 1 })
  }
  const coinGp = COINS.reduce((a, c) => a + coins[c] * GP[c], 0)
  const valuablesGp = valuables.reduce((a, v) => a + v.value, 0)
  return { type, band, coins, valuables: [...grouped.values()], items, coinGp, valuablesGp, totalGp: coinGp + valuablesGp }
}

/** The result as a markdown list (for the journal or a prep note). */
export function lootMarkdown(loot) {
  const lines = []
  const coinText = COINS.filter(c => loot.coins[c]).map(c => `${loot.coins[c].toLocaleString()} ${c}`).join(", ")
  lines.push(`- **Coins:** ${coinText || "none"}`)
  for (const v of loot.valuables) lines.push(`- ${v.count} × ${v.name} (${v.value} gp ${v.kind === "gem" ? "gem" : "art object"}${v.count > 1 ? "s" : ""})`)
  for (const i of loot.items) lines.push(`- ${i}`)
  lines.push(`- **Value:** ${Math.round(loot.totalGp).toLocaleString()} gp in coins, gems, and art${loot.items.length ? `, plus ${loot.items.length} magic item${loot.items.length > 1 ? "s" : ""}` : ""}`)
  return lines.join("\n")
}
