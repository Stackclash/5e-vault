---
obsidianUIMode: preview
date: 2024-12-06
summary: The party goes to the Wizard of Wines and finds the Martikov family hold up in a small cottage away from the winery beaten and bruised. They agree to clear out the dark druids that have taken over the winery. When they arrive tons of twig blights and needle blights come out of the ground surrounding the winery. There are also several dark druids that fight against the party. As the party fights a flickering portal appears in the field and a wizard appears and immediately joins the fight. After a short scuffle the party clears out the winery and barricades the winery doors.
fc-date: 973-2-23
fc-end: 973-2-23
timelines:
  - COS
aat-render-enabled: true
fc-category: Session
calendar: Eldoria Calendar
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2024-12-06.md|2024-12-06]]"
tags:
  - session-journal
locations:
  - "[[4. World Almanac/Settlements/Krezk.md|Krezk]]"
  - "[[4. World Almanac/Places of Interest/The Wizard of Wines.md|The Wizard of Wines]]"
session_number: 27
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Marin.md|Marin]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Seluvis Felo'melorn.md|Seluvis Felo'melorn]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
npcs:
  - "[[4. World Almanac/NPCs/Davian Martikov (COS).md|Davian Martikov (COS)]]"
  - "[[4. World Almanac/NPCs/Elvir Martikov.md|Elvir Martikov]]"
  - "[[4. World Almanac/NPCs/Adrian Martikov.md|Adrian Martikov]]"
  - "[[4. World Almanac/NPCs/Stefania Martikov.md|Stefania Martikov]]"
  - "[[4. World Almanac/NPCs/Dag Tomescu.md|Dag Tomescu]]"
  - "[[4. World Almanac/NPCs/The Mad Mage Of Mount Baratok (COS).md|The Mad Mage Of Mount Baratok (COS)]]"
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
- Dark druids have taken over [[The Wizard of Wines]], and the Martikov family is hiding in a nearby cottage

## Items Of Importance
N/A

## What Happened
- The party finds the Martikov family holed up in a small cottage away from [[The Wizard of Wines]], beaten and bruised
- They agree to clear the dark druids out of the winery
- Twig blights and needle blights rise from the ground around the winery, and dark druids join the fight
- A flickering portal opens in the field, and a wizard steps through and joins the fight
- The party clears out the winery and barricades its doors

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
