// Party treasury: `funds` {cp, sp, ep, gp, pp} of the party note it is on (the party's
// Treasury tab), else of the active party (Calculators/Currency).
// Holdings are edited in place; Add and Spend change them, and Spend breaks larger coins
// (or gathers smaller ones) to make change. No log (DM, 2026-11-28).
const { getLinkPath } = await self.require.import("z_Scripts/Dataview/utils/helpers.js")

const COINS = ["cp", "sp", "ep", "gp", "pp"]
const VALUE = { cp: 1, sp: 10, ep: 50, gp: 100, pp: 1000 }
const NAMES = { cp: "Copper", sp: "Silver", ep: "Electrum", gp: "Gold", pp: "Platinum" }

const onParty = (input?.current?.file.tags ?? []).includes("#party")
const campaign = dv.page(getLinkPath(dv.page("Configuration")?.active_campaign) ?? "")
const partyPath = onParty ? input.current.file.path : getLinkPath(campaign?.party)
const party = dv.page(partyPath ?? "")
if (!party) {
  dv.paragraph("No active party: set Configuration's active campaign and its party.")
} else {
  const file = app.vault.getAbstractFileByPath(party.file.path)
  const funds = Object.fromEntries(COINS.map(c => [c, Number(party.funds?.[c]) || 0]))
  const members = dv.pages("#player").where(p => p.active && getLinkPath(p.party) === partyPath).length
  const totalCp = COINS.reduce((a, c) => a + funds[c] * VALUE[c], 0)
  const fmt = n => (Math.round(n * 100) / 100).toLocaleString()

  const write = next => app.fileManager.processFrontMatter(file, fm => {
    fm.funds = Object.fromEntries(COINS.map(c => [c, next[c]]))
  })

  /** Take `cost` coins out of `have`, breaking or gathering coins as needed. null if not enough. */
  function spend(have, cost) {
    const h = { ...have }
    const need = COINS.reduce((a, c) => a + cost[c] * VALUE[c], 0)
    if (need > COINS.reduce((a, c) => a + h[c] * VALUE[c], 0)) return null
    for (const c of COINS) h[c] -= cost[c]
    for (let i = 0; i < COINS.length; i++) {
      const d = COINS[i]
      // Break larger coins, nearest first.
      for (let j = i + 1; j < COINS.length && h[d] < 0; j++) {
        const L = COINS[j]
        if (h[L] <= 0) continue
        const take = Math.min(h[L], Math.ceil((-h[d] * VALUE[d]) / VALUE[L]))
        h[L] -= take
        h[d] += (take * VALUE[L]) / VALUE[d]
      }
      // Then gather smaller coins, largest first (each smaller value divides the larger).
      for (let j = i - 1; j >= 0 && h[d] < 0; j--) {
        const s = COINS[j]
        if (h[s] <= 0) continue
        const owed = -h[d] * VALUE[d]
        const take = Math.min(h[s], owed / VALUE[s])
        h[s] -= take
        h[d] += (take * VALUE[s]) / VALUE[d]
      }
    }
    return COINS.every(c => h[c] >= 0 && Number.isInteger(h[c])) ? h : null
  }

  dv.paragraph(`**Party** ${party.file.link} · ${members} active member${members === 1 ? "" : "s"}`)

  // Holdings: editable, with each row converted to every coin.
  const holdings = dv.el("table", "")
  holdings.createEl("thead").createEl("tr", {}, tr => ["Coin", "Held", ...COINS.map(c => `in ${c}`)].forEach(h => tr.createEl("th", { text: h })))
  const body = holdings.createEl("tbody")
  for (const c of COINS) {
    body.createEl("tr", {}, tr => {
      tr.createEl("td", { text: NAMES[c] })
      const input = tr.createEl("td").createEl("input", { type: "number", value: String(funds[c]) })
      input.min = "0"
      input.style.width = "7em"
      input.addEventListener("change", () => {
        const v = Math.max(0, Math.floor(Number(input.value) || 0))
        write({ ...funds, [c]: v })
      })
      for (const t of COINS) tr.createEl("td", { text: fmt((funds[c] * VALUE[c]) / VALUE[t]) })
    })
  }

  // Total and split.
  dv.table(["", "Total", `Per member (${members || "—"})`], COINS.slice().reverse().map(t => [
    `**${NAMES[t]}**`, fmt(totalCp / VALUE[t]), members ? fmt(totalCp / VALUE[t] / members) : "—",
  ]))

  // Add and Spend.
  dv.header(4, "Add or spend")
  const form = dv.el("div", "")
  const amounts = {}
  for (const c of COINS) {
    const label = form.createEl("label", { text: ` ${c} ` })
    amounts[c] = label.createEl("input", { type: "number", value: "0" })
    amounts[c].min = "0"
    amounts[c].style.width = "5em"
  }
  const add = form.createEl("button", { text: "Add" })
  const sub = form.createEl("button", { text: "Spend" })
  const status = form.createEl("span")
  const read = () => Object.fromEntries(COINS.map(c => [c, Math.max(0, Math.floor(Number(amounts[c].value) || 0))]))
  add.addEventListener("click", async () => {
    const a = read()
    await write(Object.fromEntries(COINS.map(c => [c, funds[c] + a[c]])))
    status.textContent = " Added."
  })
  sub.addEventListener("click", async () => {
    const after = spend(funds, read())
    if (!after) { status.textContent = " Not enough coin for that."; return }
    await write(after)
    status.textContent = " Spent."
  })
}
