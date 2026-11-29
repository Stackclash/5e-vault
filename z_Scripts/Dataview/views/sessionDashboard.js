// Session Dashboard: where the party is, who and what is there (with a rumor roll), active quests,
// tonight's prep (strong start, secrets), and live-session logs. The only writes are
// Advance Time and Roll today (Calendarium's date; the region's `weather` map).
const { getLinkPath, byPlayedDesc } = await self.require.import("z_Scripts/Dataview/utils/helpers.js")
const { getPlayers } = await self.require.import("z_Scripts/Dataview/data/players.js")
const { getChildLocationPaths, getLocationBreadcrumbs } = await self.require.import("z_Scripts/Dataview/data/locations.js")
const { getNPCsInLocation } = await self.require.import("z_Scripts/Dataview/data/npcs.js")
const { regionOf, rollRegion, advanceTime } = await self.require.import("z_Scripts/Dataview/utils/weatherRoll.js")
const { describe } = await self.require.import("z_Scripts/Dataview/utils/weatherEngine.js")

const config = dv.page("Configuration")
const campaign = dv.page(getLinkPath(config?.active_campaign) ?? "")
const partyPath = getLinkPath(campaign?.party)
const party = dv.page(partyPath ?? "")?.file.name ?? ""
const world = dv.page(getLinkPath(campaign?.world) ?? "")

// Party location: the active PCs' shared location, or "split".
const players = getPlayers({ partyPath, activeOnly: true })
const pcPaths = [...new Set(players.map(p => getLinkPath(p.location)).filter(Boolean))]
const here = pcPaths.length === 1 ? dv.page(pcPaths[0]) : null

// The party's latest journal by play date (any campaign) gives the in-world date; numbers restart per campaign,
// so the prep lookup below uses this campaign's latest journal.
const journals = dv.pages("#session-journal").where(j => getLinkPath(j.party) === partyPath && j.session_number != null)
  .array().sort(byPlayedDesc)
const last = journals[0]
const journalFolder = `${String(config?.locations?.journals ?? "1. DM Toolkit/Session Journals").replace(/\/+$/, "")}/${campaign?.file.name ?? ""}/`
const campaignLast = journals.filter(j => j.file.path.startsWith(journalFolder)).sort((a, b) => b.session_number - a.session_number)[0]
const journalDate = last ? (last["fc-end"] || last["fc-date"] || "") : ""

// Calendarium's current date as fc-date text; its API months are 0-based.
function calendarToday() {
  try {
    const cal = app.plugins.getPlugin("calendarium")?.api?.getAPI(world?.calendar)
    const d = cal?.getCurrentDate()
    return d && d.year != null ? `${d.year}-${d.month + 1}-${d.day}` : ""
  } catch (e) {
    return ""
  }
}
const today = calendarToday()

dv.header(2, "Where the party is")
const lines = []
if (here) {
  lines.push(`**Location** ${getLocationBreadcrumbs(here.file.path).map(b => b.link).join(" › ")}`)
} else if (pcPaths.length > 1) {
  lines.push(`**Location** split: ${players.map(p => `${p.link} (${p.location ?? "—"})`).join(", ")}`)
} else {
  lines.push("**Location** — (no active PC has a location)")
}
const dateText = today || journalDate || "—"
const dateNote = today && journalDate && today !== journalDate ? ` (latest journal ${last.file.link} ends ${journalDate})` : ""
lines.push(`**In-world date** ${dateText}${dateNote}`)
const region = here ? regionOf(here.file.path) : null
const todayWeather = region && today ? region.weather?.[today] : null
lines.push(`**Region** ${region ? `${region.file.link} · climate ${region.climate || "not set"}` : "—"}`)
lines.push(`**Weather** ${todayWeather ? describe(todayWeather) : region ? "not rolled for today" : "—"}`)
dv.el("div", lines.join("<br>"))

// Random encounter: one button per region table.
if (region && Array.isArray(region.encounter_tables) && region.encounter_tables.length) {
  const { rollTable, parseTableLink, partyLevel } = await self.require.import("z_Scripts/Dataview/utils/encounterRoll.js")
  const bar = dv.el("div", "**Random encounter** ")
  const out = dv.el("div", "")
  const level = partyLevel()
  for (const t of region.encounter_tables) {
    const b = bar.createEl("button", { text: parseTableLink(t)?.label || "Roll" })
    b.addEventListener("click", async () => {
      out.empty()
      try {
        const r = await rollTable(t, level)
        await dv.api.renderValue(`**${r.label}** (${r.formula} = ${r.roll}): ${r.result} <small>· ${r.source}</small>`, out, dv.component, dv.currentFilePath, false)
      } catch (e) { out.setText(e.message) }
    })
    bar.appendText(" ")
  }
}

// Advance Time: move Calendarium forward N days and roll each new day's weather
// for the party's region; Roll today fills today if it is missing.
{
  const bar = dv.el("div", "")
  const days = document.createElement("input")
  Object.assign(days, { type: "number", min: "1", value: "1" })
  days.style.width = "4em"
  const advance = document.createElement("button")
  advance.textContent = "Advance time"
  const roll = document.createElement("button")
  roll.textContent = "Roll today's weather"
  roll.disabled = !region || !today || !!todayWeather
  const status = document.createElement("span")
  const run = async (fn) => {
    advance.disabled = roll.disabled = true
    try { status.textContent = " " + (await fn()) } catch (e) { status.textContent = " " + e.message }
    advance.disabled = false
  }
  advance.addEventListener("click", () => run(async () => {
    const r = await advanceTime(days.value)
    return `Date is now ${r.date}; ${r.weather}. Reopen the dashboard to refresh.`
  }))
  roll.addEventListener("click", () => run(async () => {
    const r = await rollRegion(region.file.path, [today])
    return r.written ? `Rolled ${today} for ${region.file.name}.` : `${today} already has weather.`
  }))
  bar.append(days, " days ", advance, " ", roll, status)
}

if (here) {
  const childPaths = getChildLocationPaths(here.file.path)
  const allPaths = new Set([here.file.path, ...childPaths])
  const npcs = getNPCsInLocation(here.file.path, childPaths)
    .filter(n => { const p = dv.page(n.path); return !p?.dead && p?.condition !== "dead" })
  dv.header(2, "Here")
  if (npcs.length) {
    dv.table(["NPC", "Occupation", "Where", "Gist"], npcs.map(n => [n.link, n.occupation ?? "", n.location ?? "", dv.page(n.path)?.gist ?? ""]))
  } else {
    dv.paragraph("No NPCs recorded here.")
  }
  const shops = dv.pages("#shop").where(s => allPaths.has(getLinkPath(s.location))).sort(s => s.file.name).array()
  if (shops.length) {
    dv.table(["Shop", "Type", "Where", "Last stocked"], shops.map(s => [s.file.link, s.type ?? "", s.location ?? "", s.last_stocked || "—"]))
  }
  dv.paragraph("**Rumor**")
  await dv.view("views/rumorRoll", { current: here })
}

dv.header(2, "Active quests")
const quests = dv.pages("#quest").where(q => party && q.active?.[party] && !q.completed?.[party]).sort(q => q.file.name).array()
dv.el("div", quests.length ? quests.map(q => `${q.file.link}${q.gist ? ` — ${q.gist}` : ""}`).join("<br>") : "—")

// Faction clocks: every faction with steps, not destroyed, closest to full first.
{
  const { clockState, renderClockBar } = await self.require.import("z_Scripts/Dataview/utils/clock.js")
  const clocks = dv.pages("#faction").where(f => f.status !== "destroyed").array()
    .map(f => ({ f, st: clockState(f.clock) })).filter(x => x.st.total > 0)
    .sort((a, b) => b.st.done / b.st.total - a.st.done / a.st.total || a.f.file.name.localeCompare(b.f.file.name))
  dv.header(2, "Faction clocks")
  if (!clocks.length) dv.paragraph("No faction has clock steps yet.")
  for (const { f, st } of clocks) {
    const row = dv.el("div", "")
    await dv.api.renderValue(f.file.link, row.createEl("span"), dv.component, dv.currentFilePath, true)
    row.appendText(" ")
    renderClockBar(row, f.clock)
    row.createEl("span", { text: st.next ? ` · next: ${st.next}` : " · full" })
  }
}

// Tonight's prep: the first prep past the latest journal, else the newest prep.
const prepFolder = `${String(config?.locations?.preps ?? "1. DM Toolkit/Session Prep").replace(/\/+$/, "")}/${campaign?.file.name ?? ""}/`
const preps = dv.pages("#session-prep").where(p => p.file.path.startsWith(prepFolder)).array()
const lastNumber = campaignLast?.session_number ?? -1
const prep = preps.filter(p => (p.session_number ?? -1) > lastNumber).sort((a, b) => a.session_number - b.session_number)[0]
  ?? preps.sort((a, b) => String(b.date ?? b.file.name).localeCompare(String(a.date ?? a.file.name)))[0]

async function section(file, prefix) {
  const cache = app.metadataCache.getFileCache(file)
  const heads = cache?.headings ?? []
  const i = heads.findIndex(h => h.heading.toLowerCase().startsWith(prefix.toLowerCase()))
  if (i < 0) return null
  const h = heads[i]
  const next = heads.slice(i + 1).find(n => n.level <= h.level)
  const text = await app.vault.cachedRead(file)
  const lines = text.split("\n")
  return lines.slice(h.position.start.line + 1, next ? next.position.start.line : lines.length).join("\n").trim()
}

dv.header(2, `Tonight's prep${prep ? `: ${prep.file.link}` : ""}`)
if (!prep) {
  dv.paragraph("No prep note for this campaign.")
} else {
  if (prep.session_number != null && prep.session_number <= lastNumber) {
    dv.paragraph(`*No prep past S${lastNumber} yet; showing the newest.*`)
  }
  const file = app.vault.getAbstractFileByPath(prep.file.path)
  for (const [label, prefix] of [["Strong start", "Strong Start"], ["Secrets and clues", "Secrets and Clues"]]) {
    const body = await section(file, prefix)
    dv.header(3, label)
    dv.paragraph(body || `— (no "${prefix}" heading in the prep)`)
  }
}

dv.header(2, "Live-session log")
const logs = dv.pages('"2. Scratch Notes"').where(p => /Live Session/i.test(p.file.name) && p.filed !== true)
  .sort(p => p.file.name, "desc").array()
dv.el("div", logs.length ? logs.map(l => l.file.link).join("<br>") : "No unfiled live-session log.")
