---
obsidianUIMode: preview
date: 2024-10-05
summary: The party begins to make their way to Vallaki to plan their next move. Having arrived at Vallaki they find that they are no longer welcome. Though with the help of their old friend Urwin, who turns out is a wereraven a part of a secret organization fighting against Strahd in the shadows.
fc-date: 973-2-22
fc-end: 973-2-22
timelines:
  - COS
aat-render-enabled: true
fc-category: Session
calendar: Eldoria Calendar
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/Curse of Strahd/2024-10-05.md|2024-10-05]]"
tags:
  - session-journal
locations:
  - "[[4. World Almanac/Settlements/Vallaki.md|Vallaki]]"
session_number: 24
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Marin.md|Marin]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Seluvis Felo'melorn.md|Seluvis Felo'melorn]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
npcs:
  - "[[4. World Almanac/NPCs/Urwin Martikov (COS).md|Urwin Martikov (COS)]]"
quests: []
items: []
factions:
  - "[[4. World Almanac/Factions/Keepers of the Feather.md|Keepers of the Feather]]"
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
- [[Urwin Martikov]] is a member of the Keepers of the Feather

## Items Of Importance
- [[Tome of Strahd]]

## What Happened
- The party reads chapter The Corruption of Yester Hill of the Tome of Strahd
- The party returns to [[Vallaki]] and finds it no longer welcomes them
- [[Urwin Martikov]] helps them, revealing he is a wereraven and a member of the Keepers of the Feather, a secret order fighting Strahd

## Inventory
[[Seluvis Felo'melorn]]
- 4 [[Potion Of Invulnerability]]
- [[Eyes Of Minute Seeing]]
- Amber Temple Loot
- [[Amulet Of Health]]
[[Redgrave]]
- 
[[Marin]]
[[Faerah Duskrane]]
[[Yevelda Ovak ]]

## Errata
- 2026-12-05: Removed the Tome of Strahd and the Eyes of Minute Seeing, both acquired in S12, from `items`: the ledger lists only items newly acquired that session (DM).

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
