---
obsidianUIMode: preview
---
Roll a region's weather for the in-world date. The tables (seasons, climates, states) are in [[Configuration#Weather]]; the result is saved in the region's `weather` map. Advance Time on the [[Session Dashboard]] rolls each new day for the party's region.

```dataviewjs
const { today, regionOf, partyLocationPath, rollRegion } = await self.require.import("z_Scripts/Dataview/utils/weatherRoll.js")
const { describe } = await self.require.import("z_Scripts/Dataview/utils/weatherEngine.js")
const regions = dv.pages("#region").sort(r => r.file.name).array()
const partyRegion = regionOf(partyLocationPath())
const date = today()

const select = document.createElement("select")
for (const r of regions) {
  const o = document.createElement("option")
  o.value = r.file.path
  o.text = `${r.file.name}${r.climate ? ` (${r.climate})` : " (no climate)"}`
  o.selected = partyRegion?.file.path === r.file.path
  select.appendChild(o)
}
const button = document.createElement("button")
button.textContent = `Roll weather for ${date || "today"}`
button.disabled = !date
const status = document.createElement("span")
const history = dv.el("div", "")

function showHistory() {
  const r = dv.page(select.value)
  const entries = Object.entries(r?.weather ?? {}).sort(([a], [b]) => b.localeCompare(a, undefined, { numeric: true })).slice(0, 7)
  history.empty()
  dv.api.renderValue(entries.length ? entries.map(([d, w]) => `**${d}** ${describe(w)}`).join("<br>") : "No weather rolled for this region yet.", history, dv.component, dv.current().file.path, false)
}
select.addEventListener("change", showHistory)
button.addEventListener("click", async () => {
  try {
    const r = await rollRegion(select.value, [date])
    status.textContent = r.written ? ` Rolled ${date}.` : ` ${date} already has weather.`
    setTimeout(showHistory, 500)
  } catch (e) { status.textContent = " " + e.message }
})
const bar = dv.el("div", "")
bar.append(select, " ", button, status)
bar.after(history)
showHistory()
```

# To Do
- [x] Need a config table to determine beginning and end of seasons in the configured months
- [x] Need a config table to denote high and low temperatures for a climate

# Thoughts about how to calculate weather
1. Seasons determine how close temperature gets to the min and max of a climate
2. There needs to be a mechanic that weather doesn't switch from one extreme to the other day to day
3. Maybe create a table of wind and precipitation types with changeable rules (ie. snow when temp is below 32 degrees)
4. I'll need to create functions for the following:
	- calculate distance to end or beginning of season

# Resources
- [[06 Adventure Environments#Weather|Dungeon Master Guide - Weather]]
- [ ] Use [Weather Generator](https://docs.google.com/spreadsheets/d/1x9pTHiW0ldBiWTfGaOdjzVEl1QBbT2xh9rW1jo8LNIU/edit?usp=sharing),  [RPG Weather](https://docs.google.com/spreadsheets/d/1n8K_T7FIFEOTUkAmbnvb8ULmfnuKPj2fBKkad4k2k-g/edit?gid=1442896453#gid=1442896453), or [Dragon Magazine #137](https://annarchive.com/files/Drmg137.pdf#page=36) for inspiration on logic
- [ ] Script should save result to Session Log or another page to keep track of weather for that day
- [ ] Configuration page should take Fantasy Calendar into consideration for Months vs Seasons