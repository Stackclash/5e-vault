// Campaign roadmap: walks the arc tree down from the campaign's `arc` (quest notes linked upward by `parent`)
// and shows where the party stands. A child quest sits under the step whose text wikilinks it; others are
// listed after the steps. The current step is the first planned step, descending into its linked children.
// Read-only; steps are edited on each arc's QuestSteps table.
// Usage: await dv.view("views/campaignRoadmap", {mode: "strip"})            (Session Dashboard; active campaign)
//        await dv.view("views/campaignRoadmap", {current: dv.current(), mode: "path"})   (campaign note)
const { getLinkPath } = await self.require.import("z_Scripts/Dataview/utils/helpers.js")

const mode = input?.mode === "path" ? "path" : "strip"
const config = dv.page("Configuration")
const campaign = input?.current ?? dv.page(getLinkPath(config?.active_campaign) ?? "")
const partyPath = getLinkPath(campaign?.party)
const party = dv.page(partyPath ?? "")?.file.name ?? ""
const root = dv.page(getLinkPath(campaign?.arc) ?? "")

const quests = dv.pages("#quest").array()
const byName = (a, b) => a.file.name.localeCompare(b.file.name, undefined, { numeric: true })
const childrenOf = path => quests.filter(q => getLinkPath(q.parent) === path).sort(byName)
const linksTo = (text, q) => {
  const p = q.file.path, n = q.file.name
  return [`[[${n}]]`, `[[${n}|`, `[[${p}`, `[[${p.replace(/\.md$/, "")}|`, `[[${p.replace(/\.md$/, "")}]]`].some(s => text.includes(s))
}

function stepState(s) {
  if (s.status === "void") return "void"
  if (s.status === "played" || s.completed?.[party]) return "played"
  if (s.status === "skipped") return "skipped"
  return "planned"
}

function build(page, seen = new Set()) {
  seen.add(page.file.path)
  const steps = (Array.isArray(page.steps) ? page.steps : []).filter(s => s && typeof s === "object")
    .map(s => ({ text: String(s.text ?? ""), outcome: String(s.outcome ?? ""), state: stepState(s), children: [] }))
  const loose = []
  for (const k of childrenOf(page.file.path)) {
    if (seen.has(k.file.path)) continue
    const node = build(k, seen)
    const owner = steps.find(s => linksTo(s.text, k))
    ;(owner ? owner.children : loose).push(node)
  }
  return { page, steps, loose, complete: !!page.completed?.[party], active: !!page.active?.[party] }
}

// [{node, step}] from the root down to the deepest pending step.
function findCurrent(node) {
  if (node.complete) return null
  for (const step of node.steps) {
    if (step.state !== "planned") continue
    for (const c of step.children) {
      const sub = findCurrent(c)
      if (sub) return [{ node, step }, ...sub]
    }
    return [{ node, step }]
  }
  for (const c of node.loose) {
    const sub = findCurrent(c)
    if (sub) return [{ node, step: null }, ...sub]
  }
  return null
}

function walk(node, fn) {
  fn(node)
  for (const s of node.steps) s.children.forEach(c => walk(c, fn))
  node.loose.forEach(c => walk(c, fn))
}

// "**Title.** *(note)* — rest" → {title, note, rest}
function split(text) {
  const m = text.match(/^\s*\*\*(.+?)\*\*\s*([\s\S]*)$/)
  let title = m ? m[1] : text.split(/ — |\. /)[0]
  let rest = m ? m[2] : text.slice(title.length)
  title = title.replace(/[.:]\s*$/, "").trim()
  const n = rest.match(/^\s*\*\(([^)]*)\)\*\s*/)
  const note = n ? n[1] : ""
  if (n) rest = rest.slice(n[0].length)
  rest = rest.replace(/^\s*[—–-]\s*/, "").trim()
  return { title, note, rest }
}
const firstSentence = t => {
  const m = t.match(/^[\s\S]*?[.!?](?=\s|$)/)
  const s = (m ? m[0] : t).trim()
  return s.length > 220 ? s.slice(0, 217).trimEnd() + "…" : s
}

const sessionsIn = text => [...text.matchAll(/Session Journals\/[^|\]]*?\/S(\d+)\b/g)].map(m => Number(m[1]))
function sessionsOf(step) {
  const out = sessionsIn(step.outcome)
  for (const c of step.children) walk(c, n => n.steps.forEach(s => out.push(...sessionsIn(s.outcome))))
  return [...new Set(out)].sort((a, b) => a - b)
}
const sessionRange = nums => !nums.length ? "" : nums.length === 1 ? `S${nums[0]}` : `S${nums[0]}–S${nums[nums.length - 1]}`

function counts(node) {
  const c = { played: 0, skipped: 0, void: 0, planned: 0 }
  node.steps.forEach(s => c[s.state]++)
  return c
}
function countText(node) {
  const c = counts(node), total = node.steps.length
  if (node.complete) return "complete"
  if (!total) return node.loose.length ? `${node.loose.length} part${node.loose.length > 1 ? "s" : ""}` : "no steps"
  if (!c.played && !c.skipped && !c.void) return `${total} steps, not started`
  return [c.played && `${c.played} played`, c.skipped && `${c.skipped} skipped`, c.void && `${c.void} void`, c.planned && `${c.planned} to go`]
    .filter(Boolean).join(" · ")
}

const STATE_STYLE = {
  played: "background:var(--color-green);border-color:var(--color-green)",
  skipped: "background:repeating-linear-gradient(45deg,var(--color-yellow) 0 2px,transparent 2px 5px);border-color:var(--color-yellow)",
  void: "background:linear-gradient(to top right,transparent 45%,var(--color-red) 45% 55%,transparent 55%);border-color:var(--color-red)",
  planned: "background:transparent;border-color:var(--text-muted)",
}
const BADGE = {
  played: ["played", "var(--color-green)"],
  skipped: ["skipped", "var(--color-yellow)"],
  void: ["void", "var(--color-red)"],
  planned: ["planned", "var(--text-muted)"],
  now: ["next", "var(--interactive-accent)"],
}

function bar(container, node, currentStep) {
  const wrap = container.createEl("span")
  wrap.style.cssText = "display:inline-flex;gap:2px;vertical-align:middle;margin:0 0.5em"
  for (const s of node.steps) {
    const seg = wrap.createEl("span", { attr: { title: `${split(s.text).title} (${s === currentStep ? "next" : s.state})` } })
    seg.style.cssText = `display:inline-block;width:1.1em;height:0.9em;border-radius:2px;border:1px solid;${STATE_STYLE[s.state]}` +
      (s === currentStep ? ";outline:2px solid var(--interactive-accent);outline-offset:1px" : "")
  }
  return wrap
}
function badge(container, key) {
  const [label, color] = BADGE[key]
  const b = container.createEl("span", { text: label })
  b.style.cssText = `display:inline-block;min-width:4.2em;text-align:center;font-size:0.75em;padding:0 0.4em;margin-right:0.5em;border-radius:3px;border:1px solid ${color};color:${color}`
  return b
}
const md = (el, text, inline = true) => dv.api.renderValue(text, el, dv.component, dv.currentFilePath, inline)

const journalFolder = `${String(config?.locations?.journals ?? "1. DM Toolkit/Session Journals").replace(/\/+$/, "")}/${campaign?.file.name ?? ""}/`
const journals = dv.pages("#session-journal").where(j => j.file.path.startsWith(journalFolder) && j.session_number != null)
  .sort(j => j.session_number).array()

if (!campaign) {
  dv.paragraph("*No active campaign in Configuration.*")
} else if (!root) {
  dv.paragraph(`*${campaign.file.link} has no \`arc\`; set it to the campaign's root arc to see the roadmap.*`)
} else {
  const tree = build(root)
  const chain = findCurrent(tree) ?? []
  const onChain = new Set(chain.map(c => c.node))
  const currentSteps = new Set(chain.map(c => c.step).filter(Boolean))
  const deepest = chain[chain.length - 1]
  const top = tree.steps.length ? [tree] : tree.loose
  const topIdx = top.findIndex(n => onChain.has(n))

  const crumbs = []
  for (const c of chain) {
    if (c.node !== tree) crumbs.push(c.node.page.file.link)
    if (c.step) crumbs.push(split(c.step.text).title)
  }
  const crumbText = crumbs.length ? crumbs.map(String).join(" › ") : "nothing planned"
  const sessionText = journals.length ? `${journals.length} session${journals.length > 1 ? "s" : ""} (S${journals[0].session_number}–S${journals[journals.length - 1].session_number})` : "no sessions yet"

  // One row per top-level part (act): link, bar, counts.
  async function partRows(container) {
    for (const n of top) {
      const row = container.createEl("div")
      await md(row.createEl("span"), n.page.file.link)
      const cur = chain.find(c => c.node === n)?.step
      if (n.steps.length) bar(row, n, cur)
      row.createEl("span", { text: ` ${countText(n)}` }).style.color = "var(--text-muted)"
    }
  }

  if (mode === "strip") {
    const head = dv.el("div", "")
    const name = topIdx >= 0 ? top[topIdx].page.file.name : ""
    const pos = topIdx >= 0 && top.length > 1 ? ` · ${name.includes(" - ") ? name.split(" - ")[0] : `part ${topIdx + 1}`} of ${top.length}` : ""
    const at = chain.find(c => top.includes(c.node))
    const stepPos = at?.step ? ` · step ${at.node.steps.indexOf(at.step) + 1} of ${at.node.steps.length}` : ""
    await md(head, `**${campaign.file.link}**${pos}${stepPos} · ${sessionText} · [[${campaign.file.path}#Story Path|full story path]]`)
    await partRows(dv.el("div", ""))
    await md(dv.el("div", ""), `**Now** ${crumbText}`)
    if (deepest?.step) {
      const { note, rest } = split(deepest.step.text)
      const line = [note && `*(${note})*`, rest && firstSentence(rest)].filter(Boolean).join(" ")
      if (line) await md(dv.el("div", ""), line)
    }
  } else {
    const summary = dv.el("div", "")
    const playedSteps = []
    walk(tree, n => n.steps.forEach(s => s.state === "played" && playedSteps.push(s)))
    await md(summary, `${sessionText} · ${playedSteps.length} steps played · **Now** ${crumbText}`)

    async function renderStep(container, node, step, depth) {
      const isNow = currentSteps.has(step)
      const row = container.createEl("div")
      row.style.cssText = `margin:0.35em 0;padding:0.2em 0.5em;border-left:3px solid ${isNow ? "var(--interactive-accent)" : "transparent"}` +
        (isNow ? ";background:var(--background-modifier-hover)" : "")
      const line = row.createEl("div")
      badge(line, isNow ? "now" : step.state)
      const { title, note, rest } = split(step.text)
      const sess = sessionRange(sessionsOf(step))
      await md(line.createEl("span"), `**${title}**${note ? ` *(${note})*` : ""}${sess ? ` · ${sess}` : ""}`)
      const body = row.createEl("div")
      body.style.cssText = "margin-left:5em;color:var(--text-muted)"
      // The story so far reads from outcomes; the road ahead from the plan text.
      const told = (step.state === "played" || step.state === "skipped" || step.state === "void") && step.outcome
        ? step.outcome : isNow ? rest : firstSentence(rest)
      if (told) await md(body, told)
      if (!isNow && rest && told !== rest && step.state === "planned" && rest.length > told.length) {
        const more = body.createEl("details")
        more.createEl("summary", { text: "plan" })
        await md(more.createEl("div"), rest)
      }
      for (const c of step.children) await renderNode(row, c, depth + 1)
    }

    async function renderNode(container, node, depth) {
      const det = container.createEl("details")
      det.open = depth === 0 || onChain.has(node)
      det.style.cssText = depth === 0 ? "margin:0.8em 0" : "margin:0.3em 0 0.3em 5em"
      const sum = det.createEl("summary")
      if (depth === 0) sum.style.cssText = "font-size:1.1em;font-weight:600"
      await md(sum.createEl("span"), node.page.file.link)
      if (node.steps.length) bar(sum, node, chain.find(c => c.node === node)?.step)
      sum.createEl("span", { text: ` ${countText(node)}` }).style.cssText = "color:var(--text-muted);font-weight:normal;font-size:0.9em"
      if (node.page.gist) {
        const g = det.createEl("div")
        g.style.cssText = "color:var(--text-muted);font-style:italic;margin:0.2em 0 0.4em"
        await md(g, node.page.gist)
      }
      for (const s of node.steps) await renderStep(det, node, s, depth)
      for (const c of node.loose) await renderNode(det, c, node.steps.length ? depth + 1 : depth)
    }

    const host = dv.el("div", "")
    if (tree.steps.length) await renderNode(host, tree, 0)
    else for (const n of tree.loose) await renderNode(host, n, 0)

    // Active quests outside this campaign's arc tree.
    const inTree = new Set()
    walk(tree, n => inTree.add(n.page.file.path))
    const off = quests.filter(q => party && q.active?.[party] && !q.completed?.[party] && !inTree.has(q.file.path)).sort(byName)
    if (off.length) {
      dv.header(3, "Off the arc")
      dv.el("div", off.map(q => `${q.file.link}${q.gist ? ` — ${q.gist}` : ""}`).join("<br>"))
    }
  }
}
