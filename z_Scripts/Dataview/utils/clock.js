// Faction clocks: `clock: [{step, done}]` in order. Shared by the faction Clock tab
// (views/factionClock.js) and the Session Dashboard. ESM: self.require.import.

/** Normalized steps: [{step, done}] with only object entries. */
export function clockSteps(clock) {
  return (Array.isArray(clock) ? clock : []).filter(s => s && typeof s === "object").map(s => ({ step: String(s.step ?? ""), done: !!s.done }))
}

/** {done, total, next} for a clock; next is the first step not done ("" when full). */
export function clockState(clock) {
  const steps = clockSteps(clock)
  const done = steps.filter(s => s.done).length
  return { done, total: steps.length, next: steps.find(s => !s.done)?.step ?? "" }
}

/** Append a segment bar (one segment per step, filled when done) and "done / total" to `container`. */
export function renderClockBar(container, clock) {
  const steps = clockSteps(clock)
  const { done, total } = clockState(clock)
  const wrap = container.createEl("span")
  wrap.style.cssText = "display:inline-flex;align-items:center;gap:0.5em;vertical-align:middle"
  const bar = wrap.createEl("span")
  bar.style.cssText = "display:inline-flex;gap:2px"
  for (const s of steps) {
    const seg = bar.createEl("span", { attr: { title: s.step } })
    seg.style.cssText = `display:inline-block;width:1.1em;height:0.9em;border-radius:2px;border:1px solid var(--text-muted);background:${s.done ? "var(--interactive-accent)" : "transparent"}`
  }
  wrap.createEl("span", { text: `${done} / ${total}` })
  return wrap
}
