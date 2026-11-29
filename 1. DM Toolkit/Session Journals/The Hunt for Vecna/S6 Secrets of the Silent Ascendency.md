---
obsidianUIMode: preview
date: 2026-05-16
summary: "Deep in research at the Umbral Athenaeum, the party combed the library for anything tied to Vecna. The pages fought them — words slipping away as they read — but two names surfaced again and again before vanishing: the Silent Ascendency and the Eternal Watch. Little more than the names would reveal itself. Professor Gousse agreed to let the party use the Well of Many Worlds for their coming journey into the planes of existence. Among their finds were several spell scrolls and a few curious magic items: the Jaded Necklace, an Amulet of Dragonkin, and a Necklace of Adaptation."
fc-date: 973-2-25
fc-end: 973-2-27
timelines:
  - HFV
aat-render-enabled: true
fc-category: Session
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2026-05-16.md|2026-05-16]]"
tags:
  - session-journal
locations:
  - "[[4. World Almanac/Settlements/Bruokdon.md|Bruokdon]]"
  - "[[4. World Almanac/Places of Interest/The Umbral Athenaeum.md|The Umbral Athenaeum]]"
session_number: 6
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Roark Battleborn.md|Roark Battleborn]]"
  - "[[3. The Party/Players/Wisp.md|Wisp]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
npcs:
  - "[[4. World Almanac/NPCs/Professor Gousse Windcaller.md|Professor Gousse Windcaller]]"
quests:
  - "[[3. The Party/Quests/The Well of Many Worlds.md|The Well of Many Worlds]]"
items:
  - "[[5. Mechanics/Items/Amulet Of Dragonkin (HHHVII).md|Amulet Of Dragonkin (HHHVII)]]"
  - "[[5. Mechanics/Items/Necklace Of Adaptation.md|Necklace Of Adaptation]]"
  - "[[5. Mechanics/Items/Spell Scroll Cantrip.md|Spell Scroll Cantrip]]"
  - "[[5. Mechanics/Items/Spell Scroll 2nd Level.md|Spell Scroll 2nd Level]]"
factions:
  - "[[4. World Almanac/Factions/Silent Ascendency.md|Silent Ascendency]]"
  - "[[4. World Almanac/Factions/Eternal Watch.md|Eternal Watch]]"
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
Description of any important information that the party learned.
Who Did They Meet?

## Items Of Importance
Description

## What Happened
- The party searches [[The Umbral Athenaeum]]'s library for anything tied to Vecna; two names surface again and again before vanishing: the Silent Ascendency and the Eternal Watch
- [[Professor Gousse Windcaller|Professor Gousse]] agrees to let the party use the Well of Many Worlds for their coming journey into the planes
- Finds: spell scrolls, the Jaded Necklace, an [[Amulet Of Dragonkin (HHHVII)|Amulet of Dragonkin]], and a [[Necklace Of Adaptation]]

The silent ascendency - Vecna cult
The Eternal Watch - Group that captured Vecna
Revealed that Vecna needs a metaphysical truth to attain appotheosis
Come up with what [[Roark Battleborn|Roark's]] sword does and comes from
Come up with pantheon

- Slept twice
- [[Professor Gousse Windcaller]] will give the [[Well Of Many Worlds]] to the party to travel to different planes

Found spell scrolls:
- Scroll of spider climb
- scroll of poison spray
- scroll of levitate

The Jaded Necklace:** a necklace made of precious green stone. Upon wearing this item, you instantly gain 1 point of exhaustion. However, you also now cannot be charmed, frightened, stunned, or attacked in a surprise round—nothing seems to faze you, anymore.

[[Amulet Of Dragonkin (HHHVII)]]
[[Necklace Of Adaptation]]

## Errata
- 2026-11-29: Renumbered from S40 to S6: The Hunt for Vecna numbers its sessions from S1 (DM). Nothing about the session changed.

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
