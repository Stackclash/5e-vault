// Campaign "Now" panel: latest session, in-world date, active quests for the campaign's party.
// Journals are this campaign's own (its folder under locations.journals); a party can run through several campaigns.
const { getLinkPath } = await self.require.import("z_Scripts/Dataview/utils/helpers.js")
const cur = input.current
const config = dv.page("Configuration")
const party = dv.page(getLinkPath(cur.party) ?? "")?.file.name ?? ""
const folder = `${String(config?.locations?.journals ?? "").replace(/\/+$/, "")}/${cur.file.name}/`
const journals = dv.pages("#session-journal").where(j => j.file.path.startsWith(folder) && getLinkPath(j.party) === getLinkPath(cur.party) && j.session_number != null)
  .sort(j => j.session_number, "desc").array()
const last = journals[0]
const isActive = getLinkPath(config?.active_campaign) === cur.file.path
const quests = !isActive ? [] : dv.pages("#quest").where(q => party && q.active?.[party] && !q.completed?.[party]).sort(q => q.file.name).array()
const lines = [
  `**${isActive ? "Latest" : "Last"} session** ${last ? last.file.link : "—"}`,
  `**In-world date** ${last ? (last["fc-end"] || last["fc-date"] || "—") : "—"}`,
  `**Active quests** ${quests.length ? quests.map(q => q.file.link).join(", ") : "—"}`,
]
dv.el("div", lines.join("<br>"))
