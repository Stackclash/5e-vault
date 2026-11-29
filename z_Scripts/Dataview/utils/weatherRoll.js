// Weather in the vault: Calendarium date math, the party's region, and rolling into a
// region note's `weather` map ({"<fc-date>": {low, high, precipitation, wind, states}}).
// Rolls use the region's own `climate` (regions only; DM 2026-11-28) and never overwrite
// a date that already has weather. Used by the Session Dashboard and views/locationWeather.js.
const { getLinkPath } = await self.require.import("z_Scripts/Dataview/utils/helpers.js")
const { createWeatherEngine, toRecord } = await self.require.import("z_Scripts/Dataview/utils/weatherEngine.js")

const dvApi = () => app.plugins.getPlugin("dataview").api
const CONFIG_PATH = "1. DM Toolkit/Configuration.md"

function calendar() {
  const dv = dvApi()
  const name = dv.page(dv.page(dv.page("Configuration").active_campaign).world)?.calendar
  const plugin = app.plugins.getPlugin("calendarium")?.api
  const api = plugin?.getAPI(name)
  const stat = plugin?.plugin?.calendars?.find(c => c.name === name)?.static
  if (!api || !stat) throw new Error(`Calendarium calendar "${name}" not found`)
  return { api, months: stat.months }
}

/** fc-date text ("973-2-31", month 1-based) for a Calendarium date (month 0-based). */
export const toFcDate = d => `${d.year}-${d.month + 1}-${d.day}`

/** Calendarium's current date as fc-date text, or "" if unavailable. */
export function today() {
  try { return toFcDate(calendar().api.getCurrentDate()) } catch { return "" }
}

/** The next `n` days after Calendarium's current date, as Calendarium dates. */
function nextDays(n) {
  const { api, months } = calendar()
  let { year, month, day } = api.getCurrentDate()
  const out = []
  for (let i = 0; i < n; i++) {
    day += 1
    if (day > months[month].length) { day = 1; month += 1 }
    if (month >= months.length) { month = 0; year += 1 }
    out.push({ year, month, day })
  }
  return out
}

/** The first #region page at or above `path`, walking `location`. */
export function regionOf(path) {
  const dv = dvApi()
  for (let p = dv.page(path ?? ""), hops = 0; p && hops < 12; hops++) {
    if ((p.file.tags ?? []).some(t => t === "#region")) return p
    p = dv.page(getLinkPath(p.location) ?? "")
  }
  return null
}

/** The active party's shared location path, or null when unset or split. */
export function partyLocationPath() {
  const dv = dvApi()
  const campaign = dv.page(getLinkPath(dv.page("Configuration")?.active_campaign) ?? "")
  const partyPath = getLinkPath(campaign?.party)
  const paths = [...new Set(dv.pages("#player").where(p => p.active && getLinkPath(p.party) === partyPath)
    .map(p => getLinkPath(p.location)).array().filter(Boolean))]
  return paths.length === 1 ? paths[0] : null
}

const fcToEngine = fc => { const [y, m, d] = String(fc).split("-"); return `${Number(m)}-${Number(d)}-${y}` }
const mid = rec => (rec && rec.low != null && rec.high != null ? (Number(rec.low) + Number(rec.high)) / 2 : null)

/** The fc-date of the day before `fc` (for temperature continuity). */
function dayBefore(fc) {
  const { months } = calendar()
  let [year, month, day] = String(fc).split("-").map(Number)
  day -= 1
  if (day < 1) { month -= 1; if (month < 1) { month = months.length; year -= 1 } day = months[month - 1].length }
  return `${year}-${month}-${day}`
}

/**
 * Roll weather for each fc-date in `dates` (in order) on the region note at `regionPath`.
 * Dates that already have weather are kept. Returns {written, kept, climate}.
 */
export async function rollRegion(regionPath, dates) {
  const dv = dvApi()
  const region = dv.page(regionPath)
  if (!region) throw new Error(`No region note at ${regionPath}`)
  const climate = region.climate
  if (!climate) throw new Error(`${region.file.name} has no climate; set one from Configuration.weather.climates`)
  const config = dv.page("Configuration")?.weather
  const engine = createWeatherEngine(config)
  const existing = region.weather && typeof region.weather === "object" ? region.weather : {}
  const added = {}
  let kept = 0
  let prev = mid(existing[dayBefore(dates[0])])
  for (const fc of dates) {
    if (existing[fc]) { kept++; prev = mid(existing[fc]); continue }
    const rec = toRecord(engine.rollDay(climate, fcToEngine(fc), prev))
    added[fc] = rec
    prev = mid(rec)
  }
  if (Object.keys(added).length) {
    const file = app.vault.getAbstractFileByPath(regionPath)
    await app.fileManager.processFrontMatter(file, fm => {
      if (!fm.weather || typeof fm.weather !== "object" || Array.isArray(fm.weather)) fm.weather = {}
      for (const [k, v] of Object.entries(added)) if (!fm.weather[k]) fm.weather[k] = v
    })
  }
  return { written: Object.keys(added).length, kept, climate }
}

/**
 * Advance Calendarium by `n` days and roll weather for each new day in the party's region.
 * The date moves even if weather can't be rolled; the result says why.
 */
export async function advanceTime(n) {
  const days = Math.max(1, Math.floor(Number(n) || 1))
  const steps = nextDays(days)
  const { api } = calendar()
  const target = steps[steps.length - 1]
  await api.getStore().setCurrentDate({ day: target.day, month: target.month, year: target.year })
  const date = toFcDate(target)
  const region = regionOf(partyLocationPath())
  if (!region) return { date, weather: "no single party region (location unset or split); weather not rolled" }
  try {
    const r = await rollRegion(region.file.path, steps.map(toFcDate))
    return { date, region: region.file.name, weather: `rolled ${r.written} day(s) for ${region.file.name} (${r.climate})` }
  } catch (e) {
    return { date, region: region.file.name, weather: e.message }
  }
}

export { CONFIG_PATH }
