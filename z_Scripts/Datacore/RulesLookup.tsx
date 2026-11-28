// Rules & Spells lookup (04 Expansion §3.2, J1). Read-only: searches the compendium and books,
// renders the hit as an embed of the source. Never writes anywhere.
//
// Sources come from Configuration `rules_lookup.sources`, in order; the first source a file matches
// decides its kind. `sections: true` makes each ##–#### heading its own hit. `default_off` kinds are
// searched only when their chip is selected.
//
// Load from a note's `datacorejsx` block:
//   const { RulesLookup } = await dc.require("z_Scripts/Datacore/RulesLookup.tsx")
//   return function View() { return <RulesLookup /> }
// RulesSearchBox (for the DM Screen) opens the pinned lookup and runs a query there.

const RULES_NOTE = "1. DM Toolkit/Tools/At the Table/Rules & Spells.md"
const SEARCH_EVENT = "rules-lookup:search"
const KINDS = ["All", "Spell", "Condition", "Action", "Rule", "Item"]
const MAX_RESULTS = 50

// Heading text as Obsidian accepts it in a link: [ ] | # ^ break the link syntax.
const linkHeading = (h) => h.replace(/[\[\]|#^]/g, " ").replace(/\s+/g, " ").trim()
const norm = (s) => String(s ?? "").toLowerCase().trim()
const isConcentration = (fm) => /^concentration/i.test(String(fm?.duration ?? ""))
const baseClass = (c) => String(c).split(" (")[0]

function buildIndex(sources) {
  const files = app.vault.getMarkdownFiles()
  const claimed = new Set()
  const entries = []
  sources.forEach((src, order) => {
    const p = String(src?.path ?? "")
    if (!p) return
    const isFile = p.endsWith(".md")
    for (const f of files) {
      if (claimed.has(f.path)) continue
      if (isFile ? f.path !== p : !f.path.startsWith(p + "/")) continue
      claimed.add(f.path)
      const cache = app.metadataCache.getFileCache(f)
      const fm = cache?.frontmatter ?? {}
      const aliases = [].concat(fm.aliases ?? []).filter((a) => typeof a === "string")
      const base = { kind: src.kind, order, path: f.path, defaultOff: !!src.default_off }
      entries.push({ ...base, title: f.basename, names: [f.basename, ...aliases].map(norm), fm, heading: null })
      if (!src.sections) continue
      for (const h of cache?.headings ?? []) {
        if (h.level < 2 || h.level > 4) continue
        entries.push({ ...base, title: h.heading, names: [norm(h.heading)], fm: null, heading: h.heading, parent: f.basename })
      }
    }
  })
  return entries
}

// Lower is better: exact name, note-title prefix, heading prefix, then substring.
function matchLevel(entry, q) {
  if (entry.names.some((n) => n === q)) return 0
  if (entry.names.some((n) => n.startsWith(q))) return entry.heading ? 2 : 1
  if (entry.names.some((n) => n.includes(q))) return 3
  return -1
}

function spellLine(fm) {
  const level = Number(fm.level) === 0 ? "Cantrip" : `Level ${fm.level}`
  const flags = [isConcentration(fm) ? "Concentration" : "", fm.ritual === true ? "Ritual" : ""].filter(Boolean)
  return [`${level} ${fm.school ?? ""}`.trim(), fm.time, fm.range, fm.duration, ...flags].filter(Boolean).join(" · ")
}

const linkTarget = (e) => e.path.replace(/\.md$/, "") + (e.heading ? "#" + linkHeading(e.heading) : "")

async function openLookup(query) {
  window.rulesLookupQuery = query
  const file = app.vault.getAbstractFileByPath(RULES_NOTE)
  if (!file) {
    console.error(`Rules lookup note not found: ${RULES_NOTE}`)
    return
  }
  let leaf = app.workspace.getLeavesOfType("markdown").find((l) => l.view?.file?.path === RULES_NOTE)
  if (!leaf) {
    leaf = app.workspace.getRightLeaf(false)
    await leaf.setViewState({ type: "markdown", state: { file: file.path, mode: "preview" }, pinned: true })
  }
  app.workspace.revealLeaf(leaf)
  window.dispatchEvent(new CustomEvent(SEARCH_EVENT, { detail: query }))
}

function RulesLookup() {
  const config = dc.useQuery(`@page and $name = "Configuration"`)[0]
  const sources = config?.value("rules_lookup")?.sources ?? []
  const sourcesKey = JSON.stringify(sources)
  const index = dc.useMemo(() => buildIndex(sources), [sourcesKey])

  const [query, setQuery] = dc.useState(window.rulesLookupQuery ?? "")
  const [kind, setKind] = dc.useState("All")
  const [selected, setSelected] = dc.useState(null)
  const [spellClass, setSpellClass] = dc.useState("")
  const [spellLevel, setSpellLevel] = dc.useState("")
  const [onlyConc, setOnlyConc] = dc.useState(false)
  const [onlyRitual, setOnlyRitual] = dc.useState(false)
  const inputRef = dc.useRef(null)

  dc.useEffect(() => {
    inputRef.current?.focus()
    const onSearch = (ev) => {
      setQuery(String(ev.detail ?? ""))
      setKind("All")
      setSelected(null)
      inputRef.current?.focus()
    }
    window.addEventListener(SEARCH_EVENT, onSearch)
    return () => window.removeEventListener(SEARCH_EVENT, onSearch)
  }, [])

  const classes = dc.useMemo(() => {
    const set = new Set()
    for (const e of index) if (e.kind === "Spell" && !e.heading) for (const c of [].concat(e.fm.classes ?? [])) set.add(baseClass(c))
    return [...set].sort()
  }, [index])

  const spellFilters = kind === "Spell" && (spellClass || spellLevel !== "" || onlyConc || onlyRitual)
  const results = dc.useMemo(() => {
    const q = norm(query)
    if (!q && !spellFilters) return []
    const hits = []
    for (const e of index) {
      if (kind === "All" ? e.defaultOff : e.kind !== kind) continue
      if (kind === "Spell") {
        if (e.heading) continue
        if (spellClass && ![].concat(e.fm.classes ?? []).some((c) => baseClass(c) === spellClass)) continue
        if (spellLevel !== "" && String(e.fm.level) !== spellLevel) continue
        if (onlyConc && !isConcentration(e.fm)) continue
        if (onlyRitual && e.fm.ritual !== true) continue
      }
      const level = q ? matchLevel(e, q) : 0
      if (level >= 0) hits.push({ e, level })
    }
    hits.sort((a, b) => a.level - b.level || a.e.order - b.e.order || a.e.title.length - b.e.title.length || a.e.title.localeCompare(b.e.title))
    return hits.slice(0, MAX_RESULTS).map((h) => h.e)
  }, [index, query, kind, spellClass, spellLevel, onlyConc, onlyRitual])

  const current = selected && results.includes(selected) ? selected : results[0] ?? null
  const searchObsidian = () => app.internalPlugins.getPluginById("global-search")?.instance?.openGlobalSearch(query)
  const chip = (k) => (
    <button key={k} className={k === kind ? "mod-cta" : ""} onClick={() => { setKind(k); setSelected(null) }}
      style={{ padding: "2px 8px", fontSize: "var(--font-ui-small)" }}>{k}</button>
  )

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <input ref={inputRef} type="search" placeholder="Search rules, spells, conditions…" value={query}
        onInput={(ev) => { setQuery(ev.currentTarget.value); setSelected(null) }}
        style={{ width: "100%" }} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>{KINDS.map(chip)}</div>
      {kind === "Spell" && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", fontSize: "var(--font-ui-small)" }}>
          <select value={spellClass} onChange={(ev) => setSpellClass(ev.currentTarget.value)}>
            <option value="">Any class</option>
            {classes.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={spellLevel} onChange={(ev) => setSpellLevel(ev.currentTarget.value)}>
            <option value="">Any level</option>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((l) => <option key={l} value={String(l)}>{l === 0 ? "Cantrip" : `Level ${l}`}</option>)}
          </select>
          <label><input type="checkbox" checked={onlyConc} onChange={(ev) => setOnlyConc(ev.currentTarget.checked)} /> Concentration</label>
          <label><input type="checkbox" checked={onlyRitual} onChange={(ev) => setOnlyRitual(ev.currentTarget.checked)} /> Ritual</label>
        </div>
      )}
      {query && results.length === 0 && (
        <div style={{ fontSize: "var(--font-ui-small)", color: "var(--text-muted)" }}>
          No title or heading matches. <a href="#" onClick={(ev) => { ev.preventDefault(); searchObsidian() }}>Search the vault for “{query}”</a>
        </div>
      )}
      {results.length > 0 && (
        <div style={{ maxHeight: "30vh", overflowY: "auto", border: "1px solid var(--background-modifier-border)", borderRadius: "4px" }}>
          {results.map((e) => (
            <div key={e.path + "#" + (e.heading ?? "")} onClick={() => setSelected(e)}
              style={{ padding: "4px 8px", cursor: "pointer", background: e === current ? "var(--background-modifier-hover)" : "transparent" }}>
              <div><strong>{e.title}</strong> <span style={{ color: "var(--text-faint)", fontSize: "var(--font-ui-smaller)" }}>{e.kind}{e.heading ? ` · ${e.parent}` : ""}</span></div>
              {e.kind === "Spell" && !e.heading && <div style={{ color: "var(--text-muted)", fontSize: "var(--font-ui-smaller)" }}>{spellLine(e.fm)}</div>}
            </div>
          ))}
        </div>
      )}
      {current && (
        <div>
          <div style={{ textAlign: "right", fontSize: "var(--font-ui-small)" }}>
            <a href="#" onClick={(ev) => { ev.preventDefault(); app.workspace.openLinkText(linkTarget(current), RULES_NOTE, "tab") }}>Open in a tab</a>
          </div>
          <dc.Markdown key={linkTarget(current)} content={`![[${linkTarget(current)}]]`} sourcePath={RULES_NOTE} inline={false} />
        </div>
      )}
    </div>
  )
}

function RulesSearchBox() {
  const [query, setQuery] = dc.useState("")
  return (
    <input type="search" placeholder="Rules & Spells lookup (Enter)" value={query} style={{ width: "100%" }}
      onInput={(ev) => setQuery(ev.currentTarget.value)}
      onKeyDown={(ev) => { if (ev.key === "Enter" && query.trim()) openLookup(query.trim()) }} />
  )
}

return { RulesLookup, RulesSearchBox, openLookup, RULES_NOTE }
