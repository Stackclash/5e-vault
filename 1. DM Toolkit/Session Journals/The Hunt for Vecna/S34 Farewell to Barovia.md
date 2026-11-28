---
obsidianUIMode: preview
date: 2025-12-21
summary: With Strahd destroyed, the fog that had bound Barovia for centuries at last lifted. The party gathered their allies to look to the future. Rictavio and Ezmerelda chose to remain behind, hunting the monsters that still lurked so the villages could finally know peace. Emil returned to his den to reclaim leadership of his werewolves, vowing to be no threat to the people of Barovia. Urwin became head elder of the Vallaki council, pledging to help the town prosper. Seluvis and Marin also elected to stay and help rebuild. Their work in Barovia complete, the Midnight Covenant prepared to move on — closing the book on the horrors of Barovia.
fc-date: 973-2-24
fc-end: 973-2-24
timelines:
  - COS
aat-render-enabled: true
fc-category: Session
calendar: Eldoria Calendar
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2025-12-21.md|2025-12-21]]"
tags:
  - session-journal
locations:
  - "[[4. World Almanac/Settlements/Vallaki.md|Vallaki]]"
session_number: 34
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Marin.md|Marin]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Seluvis Felo'melorn.md|Seluvis Felo'melorn]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
npcs:
  - "[[4. World Almanac/NPCs/Rictavio (COS).md|Rictavio (COS)]]"
  - "[[4. World Almanac/NPCs/Ezmerelda Davenir (COS).md|Ezmerelda Davenir (COS)]]"
  - "[[4. World Almanac/NPCs/Emil Toranescu (COS).md|Emil Toranescu (COS)]]"
  - "[[4. World Almanac/NPCs/Urwin Martikov (COS).md|Urwin Martikov (COS)]]"
quests: []
items: []
factions: []
wrapped: true
publish: false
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
- The fog that bound [[Barovia]] for centuries lifted with Strahd's death

## Items Of Importance
N/A

## What Happened
- The fog over [[Barovia]] lifts with Strahd's death
- [[Rictavio (COS)|Rictavio]] and [[Ezmerelda Davenir (COS)|Ezmerelda]] stay behind to hunt the monsters that remain
- [[Emil Toranescu (COS)|Emil]] returns to lead his werewolves, vowing to be no threat to Barovia's people
- [[Urwin Martikov (COS)|Urwin]] becomes head elder of the [[Vallaki]] council
- [[Seluvis Felo'melorn|Seluvis]] and [[Marin]] stay to help rebuild

## Errata
- 2026-11-27: The party returned the [[Skull of Argynvost]] to [[Argynvostholt]] in this session (DM).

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
