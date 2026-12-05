---
obsidianUIMode: preview
active:
  Midnight Covenant: false
completed:
  Midnight Covenant: false
world: "[[4. World Almanac/Worlds/Eldoria.md|Eldoria]]"
description: |-
  The party follows the marut into Mechanus. The way to the Great Library is the last slot of the Index, the modrons' tally of every written work. The Index has frozen: an entry has been cut out, and the modrons cannot act on an inconsistency. Squads in error-lock attack anything out of place.

  The last visitor before the freeze was a robed figure whose face no modron recorded correctly: the Silent Ascendency, erasing ahead of the party. A law-bound modron cannot rule on an exception; a creature not bound by law can. The party enters the ruling that lets the Index run, and the last slot opens.

  Imposing Order (DC 10 Wisdom at the end of each long rest) is the clock. What was cut out stays open until the Library.
steps:
  - text: Arrive behind the marut and find the Index, through the marut, Quintal, or the Well's ripples.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: Get past the error-locked modron squads.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: Find the gap and the trace of the robed visitor.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: Enter a ruling on the missing entry so the Index runs again.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: Open the last slot and step into the Great Library.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
npcs:
  - name: "[[4. World Almanac/NPCs/Quintal.md|Quintal]]"
    description: Pentadrone auditor; guides outsiders to the gap and explains the rule.
  - name: "[[4. World Almanac/NPCs/Martin Thricefold.md|Martin Thricefold]]"
    description: Optional companion (fray 3+); the modrons log him as an error.
tags:
  - quest
kind: quest
parent: "[[3. The Party/Quests/The Well of Many Worlds.md|The Well of Many Worlds]]"
gist: "Leg 3: on Mechanus, unfreeze the modrons' Index, where a cut-out entry has stopped everything, to open its last slot onto the Great Library."
summary: ""
revealed:
  Midnight Covenant: false
facts: []
giver: ""
locations:
  - "[[4. World Almanac/Planes/Mechanus.md|Mechanus]]"
  - "[[4. World Almanac/Places of Interest/The Index.md|The Index]]"
items:
  - "[[4. World Almanac/Items/The Splitmask Coin.md|The Splitmask Coin]]"
factions:
  - "[[4. World Almanac/Factions/Silent Ascendency.md|Silent Ascendency]]"
pcs: []
stakes: The Ascendency is already ahead; every rest here risks the party's own will.
reward: The door to the Great Library.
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
> > ### The ruling, kept quiet
> > To make law run again, the party writes an exception into it. It mirrors what Vecna does, in miniature and for good reasons. Let a player notice it, or not.
> >
> > ### Encounter brief — the error-lock squads
> > ```
> > Purpose: attrition
> > Site: [[The Index]]
> > Feel: relentless and orderly; tidy because of Law of Averages
> > Constraints: modrons in error-lock attack only what is out of place; standing still and orderly can avoid them
> > Payload: the trace of the robed visitor; access to the gap
> > ```
> > Use the bestiary's rogue modrons (Monodrone Rogue through Pentadrone Rogue).
> >
> > ### Depends on
> > [[Silent Ascendency]] (clock step 4). The Library's warning about a faceless visitor (Scene 4 of the 2026-08-22 prep).
> >
> > ### Martin's pull (optional)
> > Fray 3 or more. The modrons log Martin as an error, a contradiction walking through a lawful plane, and [[Quintal]] wants him filed, much as the Index wants its missing entry. If Martin fails the Imposing Order save, the god's voice goes quiet and the coin stops pointing (his note). The seam here is a gear that turns backwards. At fray 4, Martin can be opened as a seam himself, at a terrible price.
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
