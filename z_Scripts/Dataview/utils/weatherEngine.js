// Weather engine: pure functions over Configuration.weather. No Obsidian or Node APIs,
// so the vault (self.require.import) and the Node CLI (z_Scripts/JS/weatherGenerator.js) share it.
// Dates inside the engine are "M-D" or "M-D-Y" strings (month 1-based).

// Fraction (0–1) by which the running temperature moves toward the seasonal target each day.
const TEMP_CONTINUITY_BLEND_RATE = 0.3
// Consecutive days in one precipitation event (year rolls only).
const MIN_PRECIP_EVENT_DAYS = 1
const MAX_PRECIP_EVENT_DAYS = 3

export function createWeatherEngine(weather) {
  const { temp_flux: tempFlux = 0, seasons = [], months = [], climates = [], states = [] } = weather ?? {}

  const climateOf = name => {
    const c = climates.find(x => x.name === name)
    if (!c) throw new Error(`Unknown climate "${name}"`)
    return c
  }

  const getDayInYear = date => {
    const [month, day] = String(date).split('-').map(Number)
    return months.slice(0, month - 1).reduce((acc, m) => acc + m.length, 0) + day
  }
  const getTotalDaysInYear = () => months.reduce((acc, m) => acc + m.length, 0)
  const getDuration = (start, end) => {
    const s = getDayInYear(start), e = getDayInYear(end)
    return e < s ? e + getTotalDaysInYear() - s + 1 : e - s + 1
  }

  const getDatesInRange = (startDate, endDate) => {
    const len = getDuration(startDate, endDate)
    const range = [startDate]
    for (let i = 1; i < len; i++) {
      const [pm, pd, py] = range[i - 1].split('-').map(Number)
      const rollMonth = pd + 1 > months[pm - 1].length
      const month = rollMonth ? (pm + 1 > months.length ? 1 : pm + 1) : pm
      const day = rollMonth ? 1 : pd + 1
      const year = py ? (pm === months.length && month === 1 ? py + 1 : py) : ''
      range.push(`${month}-${day}${year ? `-${year}` : ''}`)
    }
    return range
  }

  const getSeason = date => {
    const day = getDayInYear(date)
    let result = null
    for (const season of seasons) {
      const s = getDayInYear(season.start), e = getDayInYear(season.end)
      if (s > e ? s <= day || day <= e : s <= day && day <= e) result = season
    }
    if (!result) throw new Error(`No season covers ${date}`)
    return result
  }
  const seasonStep = (date, step) => {
    const i = seasons.findIndex(s => s.name === getSeason(date).name)
    return seasons[(i + step + seasons.length) % seasons.length]
  }

  const getTempBase = (climate, seasonName) => {
    const { temp_low, temp_high } = climateOf(climate)
    const { temp_mod } = seasons.find(s => s.name === seasonName)
    return (temp_high - temp_low) * temp_mod + temp_low
  }

  const getPercentThroughSeason = date => {
    const { start } = getSeason(date)
    const { end } = getSeason(date)
    const length = getDuration(start, end)
    const into = getDuration(start, date) - 1
    return length > 1 ? into / (length - 1) : 0.5
  }

  const getSeasonalTemp = (climate, date) => {
    const current = getTempBase(climate, getSeason(date).name)
    const toClosest = getPercentThroughSeason(date) - 0.5
    const prev = getTempBase(climate, seasonStep(date, -1).name)
    const next = getTempBase(climate, seasonStep(date, 1).name)
    return toClosest < 0 ? current + (prev - current) * -toClosest : current + (next - current) * toClosest
  }

  const getTempRange = (climate, date, prevTempMid = null) => {
    const seasonal = getSeasonalTemp(climate, date)
    const base = prevTempMid != null ? prevTempMid + (seasonal - prevTempMid) * TEMP_CONTINUITY_BLEND_RATE : seasonal
    const flux = Math.random() * tempFlux
    return { low: Number((base - flux).toFixed(1)), high: Number((base + flux).toFixed(1)) }
  }

  const getPrecipitation = (climate, date) => Math.random() < climateOf(climate).precip_prob * getSeason(date).precip_mod

  const getWind = (climate, date) => {
    const { wind_low, wind_high } = climateOf(climate)
    const { wind_mod } = getSeason(date)
    return Math.round(Math.random() * (wind_high - wind_low) * wind_mod + wind_low * wind_mod)
  }

  const evaluateCondition = (condition, vars) => {
    const t = String(condition).trim()
    const m = t.match(/^(.+?)\s*(<=|>=|!=|==|<|>)\s*(.+)$/)
    if (!m) return !!(Object.prototype.hasOwnProperty.call(vars, t) && vars[t])
    const resolve = tok => {
      const s = tok.trim()
      if (Object.prototype.hasOwnProperty.call(vars, s)) return Number(vars[s])
      const n = Number(s)
      return isNaN(n) ? undefined : n
    }
    const l = resolve(m[1]), r = resolve(m[3])
    if (l === undefined || r === undefined) return false
    return { '<': l < r, '>': l > r, '<=': l <= r, '>=': l >= r, '==': l === r, '!=': l !== r }[m[2]] ?? false
  }

  // Condition variables (tempLow, tempHigh, windSpeed, precipitation, random, season, date)
  // are the names used inside Configuration.weather.states[].conditions.
  const getStates = w => {
    const vars = { date: w.date, season: w.season, tempLow: w.low, tempHigh: w.high, precipitation: w.precipitation, windSpeed: w.wind, random: Math.random() * 100 }
    const out = {}
    for (const state of states) {
      const conditions = Array.isArray(state.conditions) ? state.conditions : []
      if (!conditions.every(c => evaluateCondition(c, vars))) continue
      const cat = (out[state.category] ??= { name: '', rules: [] })
      cat.name = cat.name ? `${cat.name}, ${state.name}` : state.name
      cat.rules.push(...(Array.isArray(state.rules) ? state.rules : []))
    }
    return out
  }

  /** One day's weather. date "M-D" or "M-D-Y"; prevTempMid continues from yesterday. */
  const rollDay = (climate, date, prevTempMid = null) => {
    const { low, high } = getTempRange(climate, date, prevTempMid)
    const w = { date, season: getSeason(date).name, low, high, precipitation: getPrecipitation(climate, date), wind: getWind(climate, date) }
    w.states = getStates(w)
    return w
  }

  const getRainDaysInSeason = (climate, seasonName) => {
    const { precip_prob } = climateOf(climate)
    const { precip_mod, start, end } = seasons.find(s => s.name === seasonName)
    const days = getDatesInRange(start, end)
    const total = Math.floor(precip_prob * precip_mod * days.length)
    const rain = new Set()
    while (rain.size < total) {
      const from = Math.floor(Math.random() * days.length)
      const len = Math.floor(Math.random() * MAX_PRECIP_EVENT_DAYS) + MIN_PRECIP_EVENT_DAYS
      for (let i = 0; i < len && rain.size < total && from + i < days.length; i++) rain.add(days[from + i])
    }
    return [...rain]
  }

  /** A whole year, with rain clustered into 1–3 day events. */
  const rollYear = (climate, year) => {
    const rainDays = new Set(seasons.flatMap(s => getRainDaysInSeason(climate, s.name)))
    let prev = null
    return getDatesInRange(`1-1-${year}`, `${months.length}-${months[months.length - 1].length}-${year}`).map(date => {
      const { low, high } = getTempRange(climate, date, prev)
      const w = { date, season: getSeason(date).name, low, high, precipitation: rainDays.has(date.split('-').slice(0, 2).join('-')), wind: getWind(climate, date) }
      w.states = getStates(w)
      prev = (low + high) / 2
      return w
    })
  }

  return { getSeason, getDayInYear, getTotalDaysInYear, getDatesInRange, rollDay, rollYear }
}

/** The region-note record for one rolled day (Configuration-free, flat, YAML-friendly). */
export function toRecord(w) {
  return {
    low: w.low,
    high: w.high,
    precipitation: w.precipitation,
    wind: w.wind,
    states: Object.values(w.states ?? {}).map(s => s.name).filter(Boolean).join(', '),
  }
}

/** One line for display: "48.2–61°F · rain · wind 14 mph · Light Rain, Breezy". */
export function describe(rec) {
  if (!rec) return ''
  return [`${rec.low}–${rec.high}°F`, rec.precipitation ? 'precipitation' : 'dry', `wind ${rec.wind} mph`, rec.states].filter(Boolean).join(' · ')
}
