---
obsidianUIMode: preview
date: 2026-04-11
summary: "Hurled through the corrupted teleport circle, the Midnight Covenant found themselves inside the kidnappers' own hideout. They fought their way through the main body of the enemy — a mix of assassins, thieves, and spellcasters — and pressed deeper into the complex, searching room after room and disarming the traps strung throughout. The trail led at last to an underground river port, where the captured old man was being held aboard a waiting boat. As battle broke out against his captors, one of the enemy conjured a wall of ice, cutting the party off from Redgrave and their quarry. Undaunted, Redgrave worked his magic upon the very boat, raising it into a towering giant of timber and hull — and set the old man safe inside it to weather the fight. Among the hideout they uncovered notes revealing the group's purpose: they were smuggling enchanted objects stolen from the Umbral Athenaeum and moving them across the city."
fc-date: 973-2-25
fc-end: 973-2-25
timelines:
  - HFV
aat-render-enabled: true
fc-category: Session
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2026-04-11.md|2026-04-11]]"
tags:
  - session-journal
locations:
  - "[[4. World Almanac/Settlements/Bruokdon.md|Bruokdon]]"
session_number: 4
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Roark Battleborn.md|Roark Battleborn]]"
  - "[[3. The Party/Players/Wisp.md|Wisp]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
npcs:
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
- The kidnappers were smuggling enchanted objects stolen from [[The Umbral Athenaeum]] across the city

## Items Of Importance
- Notes from the hideout describing the smuggling

## What Happened
- The party fights through the main body of the kidnappers (assassins, thieves, and spellcasters) and disarms the traps through the complex
- The trail leads to an underground river port, where the old man is held aboard a waiting boat
- A wall of ice cuts the party off from Redgrave and the old man; Redgrave raises the boat into a towering giant of timber and hull and sets the old man safe inside it

## Errata
- 2026-11-29: Renumbered from S38 to S4: The Hunt for Vecna numbers its sessions from S1 (DM). Nothing about the session changed.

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
