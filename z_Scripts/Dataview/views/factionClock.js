// Faction Clock tab: segment bar, next step, and an editable step list (`clock: [{step, done}]`).
// Edits go through Meta Bind inputs and arrayActions.js; the clock is plan, changed by the DM.
const { clockSteps, clockState, renderClockBar } = await self.require.import("z_Scripts/Dataview/utils/clock.js")

const current = input.current
const raw = Array.isArray(current.clock) ? current.clock : []
const steps = clockSteps(raw)
const { next } = clockState(raw)

if (steps.length) {
  renderClockBar(dv.el("div", ""), raw)
  dv.paragraph(next ? `**Next:** ${next}` : "**Clock full.**")
} else {
  dv.paragraph("No clock steps yet. Add the faction's own timeline in order; each step is ticked when it happens.")
}

const btn = (action, i, icon, tooltip, style = "default") =>
  "```meta-bind-button\n" + `icon: ${icon}\ntooltip: ${tooltip}\nlabel: ""\nstyle: ${style}\nactions:\n  - type: js\n    file: z_Scripts/Meta Bind/arrayActions.js\n    args:\n      action: ${action}\n      field: clock\n      index: ${i}\n` + "```"

if (raw.length) {
  dv.table(["#", "Step", "Done", ""], raw.map((_, i) => [
    String(i + 1),
    `\`INPUT[text:clock[${i}].step]\``,
    `\`INPUT[toggle:clock[${i}].done]\``,
    [btn("moveUp", i, "arrow-up", "Move up"), btn("moveDown", i, "arrow-down", "Move down"), btn("remove", i, "x", "Delete step", "destructive")].join("\n"),
  ]))
}

dv.paragraph("```meta-bind-button\nlabel: Add step\nicon: plus\nstyle: primary\nactions:\n  - type: js\n    file: z_Scripts/Meta Bind/arrayActions.js\n    args:\n      action: add\n      field: clock\n      template: {step: \"\", done: false}\n```")
