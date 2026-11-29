// Loot tool (Tools/At the Table/Loot): roll DMG Individual Treasure (× creatures) or a Treasure
// Hoard by CR. Shows coins, gems and art, magic items, and value; "Add coins to party treasury"
// adds the coins to the active party's `funds`; "Copy as list" copies markdown. No story items.
const { rollLoot, lootMarkdown, crBand } = await self.require.import("z_Scripts/Dataview/utils/lootRoll.js")
const { partyLevel } = await self.require.import("z_Scripts/Dataview/utils/encounterRoll.js")
const { getLinkPath } = await self.require.import("z_Scripts/Dataview/utils/helpers.js")

const COINS = ["cp", "sp", "ep", "gp", "pp"]
const form = dv.el("div", "")
const type = form.createEl("select")
for (const [v, t] of [["individual", "Individual treasure"], ["hoard", "Treasure hoard"]]) type.createEl("option", { value: v, text: t })
form.appendText(" CR ")
const cr = form.createEl("input", { type: "number", value: String(partyLevel() ?? 1) })
cr.min = "0"; cr.style.width = "4em"
const countLabel = form.createEl("span", { text: " creatures " })
const count = countLabel.createEl("input", { type: "number", value: "1" })
count.min = "1"; count.style.width = "4em"
const band = form.createEl("small")
const roll = form.createEl("button", { text: "Roll loot" })
const showBand = () => { band.setText(` (table: Challenge ${{ "04": "0–4", "510": "5–10", "1116": "11–16", "17": "17+" }[crBand(cr.value)]}) `); countLabel.style.display = type.value === "hoard" ? "none" : "" }
type.addEventListener("change", showBand); cr.addEventListener("input", showBand); showBand()

const out = dv.el("div", "")
const actions = dv.el("div", "")
const status = dv.el("div", "")

roll.addEventListener("click", async () => {
  out.empty(); actions.empty(); status.empty()
  out.setText("Rolling…")
  let loot
  try {
    loot = await rollLoot({ type: type.value, cr: Number(cr.value), count: Number(count.value) })
  } catch (e) { out.setText(e.message); return }
  const md = lootMarkdown(loot)
  out.empty()
  await require("obsidian").MarkdownRenderer.render(app, md, out, dv.currentFilePath, dv.component)

  const anyCoins = COINS.some(c => loot.coins[c])
  const add = actions.createEl("button", { text: "Add coins to party treasury" })
  add.disabled = !anyCoins
  add.addEventListener("click", async () => {
    const dvApi = app.plugins.getPlugin("dataview").api
    const campaign = dvApi.page(getLinkPath(dvApi.page("Configuration")?.active_campaign) ?? "")
    const partyPath = getLinkPath(campaign?.party)
    const file = partyPath && app.vault.getAbstractFileByPath(partyPath)
    if (!file) { status.setText("No active party."); return }
    await app.fileManager.processFrontMatter(file, fm => {
      const f = fm.funds && typeof fm.funds === "object" ? fm.funds : {}
      fm.funds = Object.fromEntries(COINS.map(c => [c, (Number(f[c]) || 0) + loot.coins[c]]))
    })
    add.disabled = true
    status.setText(`Added to ${file.basename}'s treasury.`)
  })
  actions.appendText(" ")
  const copy = actions.createEl("button", { text: "Copy as list" })
  copy.addEventListener("click", async () => {
    await navigator.clipboard.writeText(md)
    status.setText("Copied.")
  })
})
