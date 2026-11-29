// Location At the Table: today's weather from the location's region (weather is rolled per
// region only), and the region's last 7 rolled days. The climate itself is set in the
// infobox (views/climateField.js).
const { regionOf, today, rollRegion } = await self.require.import("z_Scripts/Dataview/utils/weatherRoll.js")
const { describe } = await self.require.import("z_Scripts/Dataview/utils/weatherEngine.js")

const current = input.current
const isRegion = (current.file.tags ?? []).includes("#region")
const region = regionOf(current.file.path)
const date = today()
const rec = region && date ? region.weather?.[date] : null

const lines = []
if (!isRegion) {
  lines.push(`**Region** ${region ? `${region.file.link} · climate ${region.climate || "not set"}` : "— (no region above this place)"}`)
}
lines.push(`**Weather${date ? ` on ${date}` : ""}** ${rec ? describe(rec) : region?.climate ? "not rolled yet" : "set the region's climate to roll weather"}`)
dv.paragraph(lines.join("<br>"))

if (region?.climate && date && !rec) {
  const button = document.createElement("button")
  button.textContent = `Roll ${region.file.name}'s weather`
  const status = document.createElement("span")
  button.addEventListener("click", async () => {
    button.disabled = true
    try {
      const r = await rollRegion(region.file.path, [date])
      status.textContent = r.written ? " Rolled." : " Already rolled."
    } catch (e) {
      status.textContent = " " + e.message
      button.disabled = false
    }
  })
  dv.el("div", "").append(button, status)
}

const recent = Object.entries(region?.weather ?? {})
  .sort(([a], [b]) => b.localeCompare(a, undefined, { numeric: true })).slice(0, 7)
if (recent.length) {
  const box = dv.el("details", "")
  box.createEl("summary", { text: `Last ${recent.length} rolled day${recent.length === 1 ? "" : "s"}` })
  const list = box.createEl("div")
  await dv.api.renderValue(recent.map(([d, w]) => `**${d}** ${describe(w)}`).join("<br>"), list, dv.component, dv.currentFilePath, false)
}
