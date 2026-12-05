---
obsidianUIMode: preview
active:
  Midnight Covenant: false
completed:
  Midnight Covenant: false
world: "[[4. World Almanac/Worlds/Eldoria.md|Eldoria]]"
description: |-
  Gousse, busy with the Greyfen Hollow pool, hands over the Well, the rule, and the survey he found the rule in, but not a route. The party has to find a Material site strong enough to open the first crossing. Only the Wreckwater Coast is strong enough now; fainter sites ripple but never open, which teaches how the Well reads.

  Meanwhile the Silent Ascendency's clock (step 2) can land: the party reaches Duskferry to find Ostwin Reyes, the Tallyman, gone.
steps:
  - text: Gousse gives the party the Well, the rule, and his survey, and stays to study the green pool.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: "Read the survey: plot the bleed incidents and test sites with the Well."
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: Learn the coast is the strong site, through the survey, the Ferrymen's Guild records, or the Well's ripples.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: Lay the Well on the Wreckwater Coast and cross into the Plane of Water.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
npcs:
  - name: "[[4. World Almanac/NPCs/Professor Gousse Windcaller.md|Professor Gousse Windcaller]]"
    description: Gives the rule, the Well, and his survey; stays in Bruokdon with the green pool.
  - name: "[[4. World Almanac/NPCs/Anselm Corrow.md|Anselm Corrow]]"
    description: Duskferry's honest Guildmaster; the Guild's loss records point to the coast.
  - name: "[[4. World Almanac/NPCs/Ostwin Reyes.md|Ostwin Reyes]]"
    description: The Tallyman; gone from Duskferry if the Ascendency has cut its losses.
  - name: "[[4. World Almanac/NPCs/Martin Thricefold.md|Martin Thricefold]]"
    description: Optional companion; insists on coming to keep his vow to protect Roark. Off the Material he frays and dowses toward Lygarheim.
tags:
  - quest
kind: quest
parent: "[[3. The Party/Quests/The Well of Many Worlds.md|The Well of Many Worlds]]"
gist: "Leg 0 of the Well route: Gousse gives the rule and his survey; the party finds the Wreckwater Coast themselves."
summary: ""
revealed:
  Midnight Covenant: false
facts:
  - text: The Well of Many Worlds opens only where a site already resonates with another plane.
    learned: {}
  - text: A site's reputation for strange losses is the evidence of its resonance.
    learned: {}
  - text: From inside a plane, the Well reaches only what that plane touches.
    learned: {}
giver: "[[4. World Almanac/NPCs/Professor Gousse Windcaller.md|Professor Gousse Windcaller]]"
locations:
  - "[[4. World Almanac/Places of Interest/Wreckwater Coast.md|Wreckwater Coast]]"
  - "[[4. World Almanac/Settlements/Duskferry.md|Duskferry]]"
items:
  - "[[4. World Almanac/Items/The Splitmask Coin.md|The Splitmask Coin]]"
factions:
  - "[[4. World Almanac/Factions/Ferrymen's Guild.md|Ferrymen's Guild]]"
  - "[[4. World Almanac/Factions/Silent Ascendency.md|Silent Ascendency]]"
pcs: []
stakes: Every day spent searching is a day the Ascendency spends at the Library.
reward: ""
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
> > ### Gousse's rule (read aloud)
> > > "The Well doesn't go where you ask. It goes where it's already been invited. Any place that sits too close to another world leaks — ships vanish, wells taste of salt, travelers come home remembering the wrong things. Find the leak, lay the Well on it, and it opens. Lay it somewhere quiet and it's just cloth — but watch the weave. It knows when it's close. And it only reaches what the ground under it touches: from the sea, you can only reach what the sea touches."
> > >
> > > "My source says the Library's door lies where everything is kept in its place — Mechanus, where the law runs the gears. Nobody wrote down the road there."
> >
> > ### The survey
> > Gousse's borrowed survey of bleed incidents (Secret #3 of the 2026-08-22 prep), with marginal notes in red ink. Entries worth placing:
> > - Ships lost without wreckage off the Wreckwater Coast, the *Grey Heron* among them. **The real site.**
> > - A farmhouse well near Duskferry that tastes of salt in storms. Ripples weakly (Water); points toward the coast.
> > - Ashby's Field, a barren field where fey lights dance on the longest night. Ripples weakly (Feywild); never opens. It was Wenna Ashby's land: foreshadows [[The Unbroken Oath]].
> > - The red-ink hand is the same as the margin note in the Library's *Principles of Sympathetic Resonance*. Who wrote it stays open.
> >
> > ### Guidance and backstop
> > See the Well's response rule in [[The Well of Many Worlds]]. If the party has missed twice, a fourth channel: a sending stone left with Gousse (they took a pair at the Cinderworks in HfV S11; check who holds them), one question a day.
> >
> > ### Martin's pull (optional)
> > [[Martin Thricefold]] asks to come: his vow is to protect Roark, and he will not let Roark leave the world without him. If the party refuses, he presses his two-faced coin into Roark's hand. On the coast he is only nervous and drunk (fray 0); the coin does nothing until they cross. Fray track and seams: his note and [[Lygarheim]].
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
