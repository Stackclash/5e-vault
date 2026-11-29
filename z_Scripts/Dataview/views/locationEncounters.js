// Location At the Table: roll the region's random encounter tables (`encounter_tables`).
// On a region the list is edited here; other places use their region's tables.
const { regionOf } = await self.require.import("z_Scripts/Dataview/utils/weatherRoll.js")
const { rollTable, parseTableLink, partyLevel } = await self.require.import("z_Scripts/Dataview/utils/encounterRoll.js")

const current = input.current
const isRegion = (current.file.tags ?? []).includes("#region")
const region = isRegion ? current : regionOf(current.file.path)
const tables = Array.isArray(region?.encounter_tables) ? region.encounter_tables : []

if (isRegion) {
  dv.paragraph("**Encounter tables** `INPUT[inlineList:encounter_tables]`<br><small>Links to a table note, optionally a block: `[[note#^block|Label]]`. XGE environment tables follow the party's level band.</small>")
}
if (!region) {
  dv.paragraph("No region above this place.")
} else if (!tables.length) {
  if (!isRegion) dv.paragraph(`${region.file.link} has no encounter tables.`)
} else {
  const bar = dv.el("div", "")
  const out = dv.el("div", "")
  const level = partyLevel()
  for (const t of tables) {
    const label = parseTableLink(t)?.label || "Roll"
    const b = bar.createEl("button", { text: `Roll ${label}` })
    b.addEventListener("click", async () => {
      out.empty()
      try {
        const r = await rollTable(t, level)
        await dv.api.renderValue(`**${r.label}** (${r.formula} = ${r.roll}): ${r.result} <small>· ${r.source}</small>`, out, dv.component, current.file.path, false)
      } catch (e) {
        out.setText(e.message)
      }
    })
    bar.appendText(" ")
  }
  if (!isRegion) bar.appendText(`(${region.file.name})`)
}
