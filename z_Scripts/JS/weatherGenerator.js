// Node CLI for the weather engine (z_Scripts/Dataview/utils/weatherEngine.js), reading
// Configuration.weather. In the vault, weather is rolled from the Session Dashboard's
// Advance Time and the location At the Table tab; this CLI is for testing the tables.
// Usage: node z_Scripts/JS/weatherGenerator.js <climate> [year] [--out weather.json]
const matter = require('gray-matter')
const fs = require('fs')
const path = require('path')
const { pathToFileURL } = require('url')

const vaultRoot = path.resolve(__dirname, '../../')

async function main() {
  const [climate = 'Grassland', year = '213'] = process.argv.slice(2).filter(a => !a.startsWith('--'))
  const outIdx = process.argv.indexOf('--out')
  const { weather } = matter(fs.readFileSync(path.join(vaultRoot, '1. DM Toolkit/Configuration.md'), 'utf8')).data
  if (!weather) throw new Error('Configuration has no weather key')
  const { createWeatherEngine, toRecord, describe } = await import(pathToFileURL(path.join(vaultRoot, 'z_Scripts/Dataview/utils/weatherEngine.js')).href)
  const engine = createWeatherEngine(weather)
  const days = engine.rollYear(climate, year)
  const rainy = days.filter(d => d.precipitation).length
  console.log(`${climate}, year ${year}: ${days.length} days, ${rainy} with precipitation (${(rainy / days.length * 100).toFixed(0)}%)`)
  for (const d of days.filter((_, i) => i % Math.ceil(days.length / 8) === 0)) console.log(`${d.date} ${d.season}: ${describe(toRecord(d))}`)
  if (outIdx > -1) fs.writeFileSync(path.resolve(process.argv[outIdx + 1] ?? 'weather.json'), JSON.stringify(days, null, 2))
}

main().catch(e => { console.error(e.message); process.exit(1) })
