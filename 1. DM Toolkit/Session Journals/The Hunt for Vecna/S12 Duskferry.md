---
obsidianUIMode: preview
date: 2026-09-05
session_number: 12
summary: |-
  The party pushed upriver from Bruokdon to Duskferry, carrying Hesper Crane's ledger as their cover story. Getting into town wasn't as quiet as planned — a checkpoint flagged their manifest, and Wisp's illusion made it look like it had blown away in the wind, buying the dock workers time to draw up a fresh one instead. With the Guildhall Roost already closed for the night, getting it notarized had to wait until morning, so the party settled in at The Dapper Helm to wait out the fog.

  The layover became its own kind of night. Faerah Duskrane crossed paths with Nimrie, a drow woman, who brought her to Naerissa, an elder of a small dusk elf community tending a weathered stone shrine to Eilistraee at the edge of town. Faerah and Naerissa prayed together before the shrine, and the goddess herself answered — a message meant only for Faerah, tied to the pendant she's worn since Barovia.

  In the morning, still without a proper manifest, the party was sent to the Guildhall Roost. They tried Hesper Crane's code phrase on clerk after clerk, earning only strange looks, until at last they found the Tallyman. They talked him into giving them a manifest, and he pointed them to where the Silent Ascendency's goods are taken.

  With the fog thinning, the party took to the water again, poling upriver through marsh and dead trees toward Greyfen Hollow. A second night passed on the boat before the trees finally closed in — grey trunks rising out of black water, and no sound of anything living. The session ends with the party on the threshold of Greyfen Hollow itself.
fc-date: 973-2-31
fc-end: 973-2-31
timelines:
  - HFV
aat-render-enabled: true
fc-category: Session
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2026-09-05.md|2026-09-05]]"
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Roark Battleborn.md|Roark Battleborn]]"
  - "[[3. The Party/Players/Wisp.md|Wisp]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
locations:
  - "[[4. World Almanac/Settlements/Duskferry.md|Duskferry]]"
  - "[[4. World Almanac/Places of Interest/Greyfen Hollow.md|Greyfen Hollow]]"
npcs:
  - "[[4. World Almanac/NPCs/Nimrie.md|Nimrie]]"
  - "[[4. World Almanac/NPCs/Naerissa.md|Naerissa]]"
  - "[[4. World Almanac/NPCs/Ostwin Reyes.md|Ostwin Reyes]]"
quests:
  - "[[3. The Party/Quests/The Second Ledger.md|The Second Ledger]]"
items: []
tags:
  - session-journal
factions:
  - "[[4. World Almanac/Factions/Dusk Elves of Duskferry.md|Dusk Elves of Duskferry]]"
  - "[[4. World Almanac/Factions/Ferrymen's Guild.md|Ferrymen's Guild]]"
wrapped: true
publish: true
---
> [!infobox]
> ###### Prep
>  |
>  ---|---|
> **Session #** | `INPUT[number:session_number]` |
> **Party** | `INPUT[suggester(optionQuery(#party)):party]` |
> **Played on** | `INPUT[datePicker:date]` |
> **Prep notes** | `INPUT[suggester(optionQuery(#session-prep)):prep_notes]` |
> **In-world start** | `INPUT[text:fc-date]` |
> **In-world end** | `INPUT[text:fc-end]` |
> **Timelines** | `INPUT[inlineList:timelines]` |
> ###### Ledger
>  |
>  ---|---|
> **Party present** | `INPUT[inlineListSuggester(optionQuery(#player)):party_present]` |
> **Spotlight** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'spotlight'})` |
> **Locations** | `INPUT[inlineListSuggester(optionQuery(#location)):locations]` |
> **NPCs met** | `INPUT[inlineListSuggester(optionQuery(#npc)):npcs]` |
> **Quests touched** | `INPUT[inlineListSuggester(optionQuery(#quest)):quests]` |
> **Items** | `INPUT[inlineListSuggester(optionQuery(#story-item), optionQuery("5. Mechanics/Items")):items]` |
> **Factions** | `INPUT[inlineListSuggester(optionQuery(#faction)):factions]` |
`$=await dv.view('views/sessionNav', {current: dv.current()})`
```dataviewjs
await dv.view('views/entityHeader', {current: dv.current(), pronounced: false})
```
`BUTTON[wrap-session]`
`$=await dv.view('views/sectionBar', {current: dv.current()})`

## Session Overview
> [!div|no-t clean]
> `INPUT[textArea:summary]`

## Key Learnings
- Without a proper manifest, the party was sent to the Guildhall Roost; after trying Hesper Crane's code phrase on several clerks and getting strange looks, they found the Tallyman, [[Ostwin Reyes]]
- The Tallyman gave the party a manifest and pointed them to where the goods are taken for the Silent Ascendency
- [[Nimrie]] brought Faerah to [[Naerissa]], an elder of a small dusk elf community tending a shrine to [[Drow Eilistraee (MTF)|Eilistraee]]
- Naerissa was guided out of the Underdark years ago by a group led by Faerah's sister, and recognized Faerah's pendant as the twin of the one her sister wore
- Naerissa spoke of a bigger, older congregation of the same order somewhere in the Greenfall wilds, but would say no more
- Eilistraee answered Faerah and Naerissa's prayer with a message meant only for Faerah, tied to her pendant

## Items Of Importance
- A manifest from the Tallyman

## What Happened
Tries to get through the town with the ledger and gets stopped. Wisp creates an illusion of their manifest blowing away. The dock workers have to create a new manifest. The party has to get it notarized, but the Guild Hall was closed. So they went to a tavern to sleep for the night.
The Dapper Helm - Inn
- sleeps for the night
[[Faerah Duskrane]] meets Nimrie a Drow woman. Nimrie meets Naerissa. They say a prayer together in front the [[Drow Eilistraee (MTF)|Eilistraee]] shrine and she delivers her message.
In the morning at the Guildhall Roost, the party tries the code phrase on several clerks and gets strange looks, until they find the Tallyman, [[Ostwin Reyes]]. They convince him to give them a manifest, and he points them to where the goods are taken for the Silent Ascendency.
They get in the boat and travel for The [[Greyfen Hollow]]
- sleeps for another night on the boat on their way there
- The session ends with the party about to enter [[Greyfen Hollow]]

## Errata
- 2026-11-29: Renumbered from S46 to S12: The Hunt for Vecna numbers its sessions from S1 (DM). Nothing about the session changed.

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
```meta-bind-button
label: Wrap this session
icon: clipboard-copy
style: primary
id: wrap-session
hidden: true
actions:
  - type: inlineJS
    code: |-
      const name = app.workspace.getActiveFile()?.basename ?? ''
      await navigator.clipboard.writeText(`/wrap ${name}`)
      new Notice(`Copied "/wrap ${name}": paste it into Claude Code to wrap this session`)
```
