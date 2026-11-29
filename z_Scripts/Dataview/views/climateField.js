// Location infobox Climate row. Regions pick their climate (Configuration.weather.climates);
// settlements and places show their region's, read-only, since weather is rolled per region.
const { regionOf } = await self.require.import("z_Scripts/Dataview/utils/weatherRoll.js")
const { fieldsFor, inputMarkdown } = await self.require.import("z_Scripts/Dataview/utils/noteFields.js")

const current = input.current
if ((current.file.tags ?? []).includes("#region")) {
  const config = dv.page("Configuration")
  const entry = fieldsFor(config, "region").find(e => e.field === "climate")
  dv.span(entry ? inputMarkdown(config, entry, "") : "`INPUT[text:climate]`")
} else {
  const region = regionOf(current.file.path)
  dv.span(region ? `${region.climate || "not set"} (from ${region.file.link})` : "—")
}
