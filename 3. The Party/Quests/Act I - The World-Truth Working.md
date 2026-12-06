---
obsidianUIMode: preview
kind: arc
parent: "[[3. The Party/Quests/The Hunt.md|The Hunt]]"
world: "[[4. World Almanac/Worlds/Eldoria.md|Eldoria]]"
active:
  Midnight Covenant: true
completed:
  Midnight Covenant: false
gist: "Act I arc: the hunt toward Vecna's World-Truth Working, ending in the party's designed loss to him."
summary: ""
revealed: {}
facts: []
description: |-
  Ends with the party's first direct fight against Vecna — and they **lose**. He is functionally unstoppable while completing the ritual; the fight is a wall by design, not a balance failure.
stakes: ""
reward: ""
deadline: ""
giver: ""
npcs: []
locations: []
items: []
factions: []
pcs: []
steps:
  - text: "**Harvest Power — [[Bruokdon]]** *(complete, HfV S6–S10)* — unmasking [[Lord Caldris Velmont]] and the Umbral Athenaeum smuggling ring exposed the Silent Ascendency's item-energy pipeline. Closed out in HfV S10 with [[Marrow]] dead, its frame-man in custody, and the last Bruokdon shipment intercepted. Villain step 2."
    completed:
      Midnight Covenant: true
    status: played
    outcome: Closed out in HfV S10 with Marrow dead, its frame-man in custody, and the last Bruokdon shipment intercepted ([[1. DM Toolkit/Session Journals/The Hunt for Vecna/S10 The Other Roark.md|S10 The Other Roark]]).
  - text: "**The Second Ledger** *(unplanned extension of step 1, HfV S11–S16)* — [[The Second Ledger]]: Velmont resumes his own identity and the party follows the Ascendency pipeline upriver to its end."
    completed:
      Midnight Covenant: true
    status: played
    outcome: "The party took the Cinderworks and Hesper Crane (S11), worked the Tallyman at Duskferry (S12), broke into the caves beneath Greyfen Hollow, smashed the feed pipes to the green pool and the dormant Wardens, and freed Izek from Vecna; the severed Hand of Vecna escaped back to its master ([[1. DM Toolkit/Session Journals/The Hunt for Vecna/S15 Willed Into Being.md|S15 Willed Into Being]]). The party and Lyssandra Veil then stabilized the overloading pool before a third glyph-stone broke, and the Council secured the surviving casks, closing the thread out cleanly ([[1. DM Toolkit/Session Journals/The Hunt for Vecna/S16 Supplies for the Crossing.md|S16 Supplies for the Crossing]])."
  - text: "**Breather: Bruokdon aftermath** *(low stakes)* — fallout of unmasking Velmont, Council/city reaction, downtime. Candidate slot for a future Eilistraee-shrine side quest (see Active Threads) if the DM wants it here rather than saved for later."
    completed:
      Midnight Covenant: true
    status: played
    outcome: "Landed later than planned, as the Greyfen Hollow aftermath beat instead of the Bruokdon-unmasking one: a long rest back in Bruokdon, Gousse's findings on the distillate, and a supply run at the Umbral Athenaeum ([[1. DM Toolkit/Session Journals/The Hunt for Vecna/S16 Supplies for the Crossing.md|S16 Supplies for the Crossing]])."
  - text: "**The Great Library** *(next — [[The Well of Many Worlds]])* — via the Well of Many Worlds, using the rule [[Professor Gousse Windcaller]] gives them to find each crossing themselves (Plane of Water → Feywild → Mechanus → Library), the party catches Silent Ascendency agents mid-operation at the Library. **What exactly they're after there is an open thread — no specific artifact/McGuffin is locked yet.** Hinge point: the party gets the real shape of Vecna's plan."
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: "**Breather: processing the reveal** *(low stakes)* — a smaller personal beat — Roark/[[Martin Thricefold]], or a taste of [[Redgrave]]'s still-undefined Watchers over the Fallen. The bigger personal arcs are Act II's job."
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: "**Rising tremors** *(medium, investigative)* — a Thornmere-echo incident surfaces elsewhere, making the threat concrete again before the ramp-up. Not designed in detail yet — could be one scene or its own short arc."
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: "**The Convergence** *(escalating)* — piecing together where and when Vecna will perform the Working, using intel from the Library operation and the power-harvesting pipeline. **This is where the actual casting site — distinct from the Library — gets identified.**"
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: "**The World-Truth Working** *(climax)* — the losing battle. Villain step 3. The ritual's severity at completion is set by two levers: how well the party disrupted the Library operation, and how much of the power-harvesting/soul-vessel pipeline they'd already dismantled. This severity carries forward into Act II's opening state and into how contestable Vecna's claim is at the very end of the campaign (see Endings, below). Lever status as of HfV S15: the pipeline is heavily dismantled (Bruokdon cell broken, Cinderworks depot taken, Greyfen Hollow feed pipes and Wardens destroyed); the Library lever is untouched."
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
tags:
  - quest
---
> [!infobox]
> ```dataviewjs
> await dv.view('views/imageCarousel', {current: dv.current()})
> ```
> ```meta-bind
> INPUT[imageListSuggester(optionQuery("/"),class(hide-image)):images]
> ```
> ###### Hook
>  |
>  ---|---|
> **Kind** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'kind'})` |
> **Arc** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'parent'})` |
> **Giver** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'giver'})` |
> **Reward** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'reward'})` |

```dataviewjs
await dv.view('views/entityHeader', {current: dv.current()})
```

> [!tabs]
> ```meta-bind
> INPUT[select(class(tabbed), option(Steps), option(NPCs & Links), option(Description), option(Player-Facing), option(DM)):memory^tab]
> ```
>
> > [!tab|no-t] Steps
> > ```datacorejsx
> > const { QuestSteps } = await dc.require("z_Scripts/Datacore/QuestSteps.tsx")
> > return function View() { return <QuestSteps /> }
> > ```
>
> > [!tab|no-t] NPCs & Links
> > **Giver** `INPUT[suggester(optionQuery(#npc), optionQuery(#faction)):giver]`
> >
> > **Locations** `INPUT[inlineListSuggester(optionQuery(#location)):locations]`
> >
> > **Items** `INPUT[inlineListSuggester(optionQuery(#story-item), optionQuery("5. Mechanics/Items")):items]`
> >
> > **Factions** `INPUT[inlineListSuggester(optionQuery(#faction)):factions]`
> >
> > **PCs** `INPUT[inlineListSuggester(optionQuery(#player)):pcs]`
> >
> > **Sessions**
> > ```dataview
> > LIST FROM #session-journal WHERE contains(quests, this.file.link) SORT date ASC, session_number ASC
> > ```
>
> > [!tab|no-t] Description
> > **Description** `BUTTON[pop-description]`
> > `INPUT[textArea:description]`
> >
> > **Stakes** `BUTTON[pop-stakes]`
> > `INPUT[textArea:stakes]`
> >
> > **Reward** `INPUT[text:reward]`
> >
> > **Deadline** `INPUT[text:deadline]`
>
> > [!player] Player-Facing
> > **Revealed to the party** `$=await dv.view('utils/metaBindInput', {type: 'toggle', field: ['revealed', dv.page(dv.page(dv.page('Configuration').active_campaign).party).file.name]})`
> >
> > **Public name** `$=await dv.view('utils/metaBindInput', {type: 'text', field: ['public_name', dv.page(dv.page(dv.page('Configuration').active_campaign).party).file.name]})` (optional: shown instead of the note name)
> >
> > **Also show** `$=await dv.view('utils/metaBindInput', {type: 'inlineList', field: ['reveal', dv.page(dv.page(dv.page('Configuration').active_campaign).party).file.name]})` (extra fields the site may show, e.g. images, occupation)
> >
> > **Summary** `BUTTON[pop-summary]`
> > `INPUT[textArea:summary]`
> >
> > **Facts**
> > ```datacorejsx
> > const { FactsTable } = await dc.require("z_Scripts/Datacore/FactsTable.tsx")
> > return function View() { return <FactsTable /> }
> > ```
>
> > [!dm] DM
> > ```dataviewjs
> > await dv.view("views/dmPanel", {current: dv.current()})
> > ```
> >
> > `BUTTON[edit-dm-notes]`
> > ## DM Notes
> > > [!warning]- DM only — how the party survives the Working
> > > Three options are being kept live for the table; **do not pre-select** — pick whichever lands hardest when it happens:
> > > 1. Vecna's contempt — he's spent and doesn't bother finishing off mortals beneath his notice.
> > > 2. Ritual backlash — the Working's completion knocks the party out/scatters them, possibly with a lingering side effect echoing Thornmere's "too much truth" overflow.
> > > 3. A rescuer pulls them out at a cost, creating a debt.
> >
> > ## Plan Changelog
> > - 2026-12-05 (after S15): added played step "The Second Ledger" (HfV S11–S15) after step 1 — the party ran Velmont's pipeline play instead of the Library; it had no step behind it (DM review).
> > - 2026-12-05 (after S15): step "Breather: Bruokdon aftermath" marked skipped — the party went straight into The Second Ledger; reusable as the Greyfen aftermath beat (DM review).
> > - 2026-12-05 (after S15): step "The World-Truth Working" notes lever status — pipeline heavily dismantled, Library lever untouched (DM review).
> > - 2026-12-05: step "The Great Library" route changed from Limbo to Mechanus; the party finds each crossing itself under Gousse's rule. The Well of Many Worlds is now an arc with four child quests (DM).
> > - 2026-12-05 (after S16): step "The Second Ledger extension" range extended to S16 — the pool was stabilized and the casks secured. Step "Breather: Bruokdon aftermath" flipped from skipped to played — S16 absorbed it as the Greyfen Hollow aftermath beat (DM review).

```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Description in a larger window
style: default
id: pop-description
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: description
      label: Description
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Stakes in a larger window
style: default
id: pop-stakes
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: stakes
      label: Stakes
```
```meta-bind-button
label: Edit DM Notes
icon: pencil
style: default
id: edit-dm-notes
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/editSection.js
    args:
      heading: DM Notes
      prefix: "> > "
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Summary in a larger window
style: default
id: pop-summary
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: summary
      label: Summary
```

```meta-bind-button
label: Edit all
icon: pencil
style: default
id: edit-all
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/editAll.js
```
