// Rumor roll (location At the Table tab): a random fact the active party has not
// learned, with `rumor` not false, from this place, the places inside it, NPCs
// located there, and factions based there. Rolling never writes anything.
const { getLinkPath } = await self.require.import("z_Scripts/Dataview/utils/helpers.js")
const { getChildLocationPaths } = await self.require.import("z_Scripts/Dataview/data/locations.js")

const current = input.current
const config = dv.page("Configuration")
const campaign = dv.page(getLinkPath(config?.active_campaign) ?? "")
const party = dv.page(getLinkPath(campaign?.party) ?? "")?.file.name ?? ""

const places = new Set([current.file.path, ...getChildLocationPaths(current.file.path)])
const linkList = v => (Array.isArray(v) ? v : v ? [v] : [])

const sources = [
  ...[...places].map(p => dv.page(p)).filter(Boolean),
  ...dv.pages("#npc").where(n => places.has(getLinkPath(n.location))).array(),
  ...dv.pages("#faction").where(f => places.has(getLinkPath(f.location)) || linkList(f.bases).some(b => places.has(getLinkPath(b)))).array(),
]

const pool = []
for (const page of sources) {
  for (const fact of linkList(page.facts)) {
    if (!fact || typeof fact !== "object" || !fact.text) continue
    if (fact.rumor === false) continue
    if (party && fact.learned?.[party]) continue
    pool.push({ text: fact.text, source: page.file.link })
  }
}

const wrap = dv.el("div", "")
const out = document.createElement("div")
const button = document.createElement("button")
button.textContent = `Roll a rumor (${pool.length})`
button.disabled = pool.length === 0
button.addEventListener("click", () => {
  const pick = pool[Math.floor(Math.random() * pool.length)]
  out.empty()
  dv.api.renderValue(`"${pick.text}" — ${pick.source}`, out, dv.component, current.file.path, true)
})
wrap.appendChild(button)
wrap.appendChild(out)
if (pool.length === 0) out.textContent = "No unlearned rumor-eligible facts here."
