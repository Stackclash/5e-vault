// Configuration Fix Notes tab: the lint's findings (z_Extra/index/lint.tsv, written by
// `lint.js --write`). The NPC, location, and journal tables keep the old per-field columns;
// every other finding is listed by rule. "Rerun lint" runs the lint through mise.
const LINT_FILE = "z_Extra/index/lint.tsv"
const adapter = app.vault.adapter

const runLint = () => new Promise(resolve => {
  require("child_process").execFile("/bin/zsh",
    ["-lc", "mise exec -- node .claude/skills/vault-lint/scripts/lint.js --summary --write"],
    { cwd: adapter.basePath, timeout: 120000 },
    (err, out, errOut) => resolve((out.trim().split("\n").pop() || "") + (err && err.code !== 1 ? ` (${errOut.trim() || err.message})` : "")))
})

const bar = dv.el("div", "")
const button = document.createElement("button")
button.textContent = "Rerun lint"
const status = document.createElement("span")
button.addEventListener("click", async () => {
  button.disabled = true
  status.textContent = " running…"
  status.textContent = " " + (await runLint()) + " Reopen this note to refresh."
  button.disabled = false
})
bar.append(button, status)

if (!(await adapter.exists(LINT_FILE))) {
  dv.paragraph("No lint results yet. Click **Rerun lint**.")
} else {
  const stat = await adapter.stat(LINT_FILE)
  const rows = (await adapter.read(LINT_FILE)).trim().split("\n").slice(1).map(l => {
    const [level, rule, path, message] = l.split("\t")
    return { level, rule, path, message }
  })
  dv.paragraph(`*Lint run ${window.moment(stat.mtime).fromNow()} · ${rows.filter(r => r.level === "ERROR").length} errors, ${rows.filter(r => r.level === "WARN").length} warnings, ${rows.filter(r => r.level === "INFO").length} to fill in.*`)

  const byPath = rules => {
    const m = new Map()
    for (const r of rows.filter(r => rules.includes(r.rule))) (m.get(r.path) ?? m.set(r.path, []).get(r.path)).push(r)
    return m
  }
  const mark = ok => (ok ? "✅" : "✘")
  const link = p => dv.page(p)?.file.link ?? p
  const used = new Set()
  const table = (title, rules, headers, cells) => {
    rules.forEach(r => used.add(r))
    const m = byPath(rules)
    dv.header(3, `${title} (${m.size})`)
    if (!m.size) return dv.paragraph("Nothing to fix.")
    dv.table(headers, [...m.keys()].sort().map(p => cells(dv.page(p) ?? {}, m.get(p), p)))
  }
  const has = v => Array.isArray(v) ? v.filter(Boolean).length > 0 : !!v

  table("NPCs", ["npc-missing-fields"], ["NPC", "Race", "Gender", "Age", "Alignment", "Location"],
    (pg, _, p) => [link(p), mark(has(pg.race)), mark(has(pg.gender)), mark(has(pg.age)), mark(has(pg.alignment)), mark(has(pg.location))])

  table("Locations", ["location-no-parent", "location-no-image", "shop-no-items"], ["Location", "Type", "Parent", "Items", "Image"],
    (pg, found, p) => {
      const rule = r => found.some(f => f.rule === r)
      const type = (pg.file?.tags ?? []).map(t => t.slice(1)).find(t => ["shop", "region", "settlement", "place-of-interest", "world", "plane"].includes(t)) ?? ""
      return [link(p), type, mark(!rule("location-no-parent")), type === "shop" ? mark(!rule("shop-no-items")) : "—", mark(!rule("location-no-image"))]
    })

  table("Session journals", ["journal-untitled", "journal-no-summary", "journal-no-fc-end", "journal-no-locations"], ["Session", "Unique title", "Summary", "End date", "Locations"],
    (pg, found, p) => {
      const rule = r => found.some(f => f.rule === r)
      return [link(p), mark(!rule("journal-untitled")), mark(!rule("journal-no-summary")), mark(!rule("journal-no-fc-end")), mark(!rule("journal-no-locations"))]
    })

  const rest = rows.filter(r => !used.has(r.rule))
  dv.header(3, `Other lint findings (${rest.length})`)
  if (!rest.length) dv.paragraph("None.")
  const order = { ERROR: 0, WARN: 1, INFO: 2 }
  const rules = [...new Set(rest.map(r => r.rule))].sort((a, b) => order[rest.find(r => r.rule === a).level] - order[rest.find(r => r.rule === b).level] || a.localeCompare(b))
  for (const rule of rules) {
    const items = rest.filter(r => r.rule === rule)
    dv.header(4, `${items[0].level} ${rule} (${items.length})`)
    dv.table(["Note", "Detail"], items.map(r => [r.path.endsWith(".md") ? link(r.path) : r.path, r.message]))
  }
}
