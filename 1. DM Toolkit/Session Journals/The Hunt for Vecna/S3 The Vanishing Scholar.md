---
obsidianUIMode: edit
date: 2026-03-22
summary: Professor Gousse had sensed a great pulse of energy released from Barovia — to him, a strange new land — and pressed the party with questions. They answered every one, telling him of Vecna, and in return Gousse granted them access to the Umbral Athenaeum. Led to the section that might hold what they sought, they found only a blank wall where the shelves should be. Wisp dispelled the illusion, revealing a cloaked old man poring over the books — the same old man Roark had heard might know the whereabouts of his father. Before they could speak with him, guards arrived and hauled the man away. Moments later a second group of guards appeared, and the party realized the first had been imposters. Giving chase, they followed the kidnappers into a teleportation circle within the Academy — but the corrupted circle flung them instead into the kidnappers' own headquarters.
fc-date: 973-2-25
fc-end: 973-2-25
timelines:
  - HFV
aat-render-enabled: true
fc-category: Session
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2026-03-22.md|2026-03-22]]"
tags:
  - session-journal
locations:
  - "[[4. World Almanac/Settlements/Bruokdon.md|Bruokdon]]"
  - "[[4. World Almanac/Places of Interest/The Umbral Athenaeum.md|The Umbral Athenaeum]]"
session_number: 3
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Roark Battleborn.md|Roark Battleborn]]"
  - "[[3. The Party/Players/Wisp.md|Wisp]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
npcs:
  - "[[4. World Almanac/NPCs/Professor Gousse Windcaller.md|Professor Gousse Windcaller]]"
  - "[[4. World Almanac/NPCs/Martin Thricefold.md|Martin Thricefold]]"
quests: []
items: []
factions: []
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
- [[Professor Gousse Windcaller|Professor Gousse]] sensed a great pulse of energy released from [[Barovia]]; the party told him of Vecna
- The teleportation circle inside [[The Umbral Athenaeum]] was corrupted, and sent the party into the kidnappers' headquarters

## Items Of Importance
N/A

## What Happened
- [[Professor Gousse Windcaller|Professor Gousse]] questions the party and grants them access to [[The Umbral Athenaeum]]
- Where the shelves should be, they find a blank wall; Wisp dispels the illusion and reveals a cloaked old man poring over the books, the man Roark had heard might know where his father is
- Guards arrive and haul the old man away; a second group of guards follows, and the party realizes the first were imposters
- The party chases the kidnappers into a teleportation circle in the Academy, and the corrupted circle throws them into the kidnappers' headquarters

## Errata
- 2026-11-29: Renumbered from S37 to S3: The Hunt for Vecna numbers its sessions from S1 (DM). Nothing about the session changed.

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
