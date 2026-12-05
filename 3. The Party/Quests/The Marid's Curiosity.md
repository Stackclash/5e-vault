---
obsidianUIMode: preview
active:
  Midnight Covenant: false
completed:
  Midnight Covenant: false
world: "[[4. World Almanac/Worlds/Eldoria.md|Eldoria]]"
description: |-
  The party arrives in open water under the pressure clock. The Coralkin lead them to the Coral Spire. The crossing to the Feywild is the Drowned Grove inside the marid Saffir's estate, beside the wreck of the *Grey Heron* and its last survivor, Hollis Varre, kept as an exhibit.

  Saffir won't open his grove for nothing. Routes in: open the *Grey Heron*'s sealed hold for him (it holds sixty-year-old Greenfall cargo he has never been able to reach without breaking), give him a curiosity stranger than Hollis, out-boast him fairly, or slip Hollis and themselves into the grove without asking.
steps:
  - text: Reach the Coral Spire before the pressure clock wears the party down; Ondrel and the Coralkin can guide.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: Meet Saffir and find Hollis Varre beside the wreck of the Grey Heron.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: "Earn or take access to the Drowned Grove: open the Heron's hold, trade a curiosity, or out-boast the marid."
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: Decide whether Hollis comes with them, goes home, or stays.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: Lay the Well in the Drowned Grove and cross into the Feywild.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
npcs:
  - name: "[[4. World Almanac/NPCs/Ondrel.md|Ondrel]]"
    description: Coralkin scout; guides for novelty and knows the singing current.
  - name: "[[4. World Almanac/NPCs/Saffir of the Tenfold Tide.md|Saffir of the Tenfold Tide]]"
    description: Marid collector who owns the Drowned Grove.
  - name: "[[4. World Almanac/NPCs/Hollis Varre.md|Hollis Varre]]"
    description: Survivor of the Grey Heron; his log describes the grove.
  - name: "[[4. World Almanac/NPCs/Martin Thricefold.md|Martin Thricefold]]"
    description: Optional companion (fray 1 on arrival); Saffir covets his coin as a curiosity.
tags:
  - quest
kind: quest
parent: "[[3. The Party/Quests/The Well of Many Worlds.md|The Well of Many Worlds]]"
gist: "Leg 1: in the Plane of Water, earn access to Saffir's Drowned Grove, where the sea touches the Feywild, and decide Hollis Varre's fate."
summary: ""
revealed:
  Midnight Covenant: false
facts: []
giver: ""
locations:
  - "[[4. World Almanac/Planes/Plane of Water.md|Plane of Water]]"
  - "[[4. World Almanac/Places of Interest/The Coral Spire.md|The Coral Spire]]"
  - "[[4. World Almanac/Places of Interest/The Drowned Grove.md|The Drowned Grove]]"
items:
  - "[[4. World Almanac/Items/The Splitmask Coin.md|The Splitmask Coin]]"
factions: []
pcs: []
stakes: Without the grove, the only way on is back to the Material and a new search.
reward: Passage to the Feywild; whatever lies in the Heron's hold.
deadline: ""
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
> > ### Encounter brief — the Heron's hold
> > ```
> > Purpose: setpiece
> > Site: [[The Drowned Grove]] (the wreck field)
> > Feel: eerie, then tense; a sealed hold sixty years under pressure
> > Constraints: Saffir watches and must be impressed, not offended; the cargo must survive
> > Payload: the hold's cargo, Hollis's trust, Saffir's leave to use the grove
> > ```
> >
> > ### Depends on
> > Scene 1 of the 2026-08-22 prep (arrival, exhaustion clock, Coralkin). [[Wreckwater Coast]] (the Heron's loss).
> >
> > ### Martin's pull (optional)
> > Fray 1 on arrival, likely 2 before they leave. He hums, cannot sleep, and names things he cannot know: the Grey Heron's dead crew, one by one. Saffir collects curiosities and notices the coin turning on its own; he will want it, or Martin, in his collection. The seam here is a current that flows uphill, away from the Drowned Grove. Following it leads to [[Lygarheim]], not the Feywild.
> >
> > ## Plan Changelog
> > - 2026-12-05: Optional Martin beat added: off the Material he frays and his coin dowses toward Lygarheim; following it is the players' choice (DM).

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
