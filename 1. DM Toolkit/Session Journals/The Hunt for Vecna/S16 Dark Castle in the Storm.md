---
obsidianUIMode: preview
date: 2024-04-13T00:00:00.000Z
summary: |-
  As the rain began to pour and the party caught sight of a looming castle in the distance, they pressed onward, eventually arriving at Argynvostholt. The ancient castle stood shrouded in mist and mystery, beckoning them to explore its darkened halls.

  Inside, Redgrave's mind was haunted by fragmented memories of a past life—a life spent as a member of the Order of the Silver Dragon, now fleeting and elusive.

  Their exploration led them to Savid, a troubled soul searching for a missing Vistani girl and hiding from the relentless undead that plagued Argynvostholt's halls.

  Guided by the ethereal presence of Argynvost, manifesting as a spectral fire in the form of a dragon, the party received a solemn plea: to redeem the fallen knights of the Order and relight the beacon atop the high tower, restoring the Order's noble ideals to Barovia.

  Discovering the mournful revenants known as the Mournful Three, the party faced a tense confrontation. Through Redgrave's earnest diplomacy, they managed to convince one of the revenants that they sought peace, easing the immediate tension.

  Their path then led them to Vladimir Horngaard, another revenant who guarded the castle. Vladimir sternly informed them of Strahd Von Zarovich's unending suffering, implying a deeper understanding of the curse that bound Barovia.

  To earn passage and gain Vladimir's trust, the party agreed to undergo a trial. They boldly walked through a wall of fire, demonstrating their resolve and commitment to their mission in the land tormented by darkness.
fc-date: 973-2-19
timelines:
  - COS
aat-render-enabled: true
fc-category: Session
calendar: Eldoria Calendar
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2024-04-13.md|2024-04-13]]"
fc-end: 973-2-19
tags:
  - session-journal
locations:
  - "[[4. World Almanac/Places of Interest/Argynvostholt.md|Argynvostholt]]"
session_number: 16
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Marin.md|Marin]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Seluvis Felo'melorn.md|Seluvis Felo'melorn]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
npcs:
  - "[[4. World Almanac/NPCs/Vladimir Horngaard (COS).md|Vladimir Horngaard (COS)]]"
  - "[[4. World Almanac/NPCs/Ezmerelda Davenir (COS).md|Ezmerelda Davenir (COS)]]"
  - "[[4. World Almanac/NPCs/Ireena Kolyana (COS).md|Ireena Kolyana (COS)]]"
  - "[[4. World Almanac/NPCs/Izek Strazni (COS).md|Izek Strazni (COS)]]"
  - "[[4. World Almanac/NPCs/Savid (COS).md|Savid (COS)]]"
quests: []
items: []
factions:
  - "[[4. World Almanac/Factions/Order of the Silver Dragon.md|Order of the Silver Dragon]]"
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
- Hearts of werewolves can be used for the cure to lycanthropy and a healing potion
- Town of Zmei is right next to [[Argynvostholt]] #remember

## Items Of Importance
N/A

## What Happened
- [[Izek Strazni]] and [[Ireena Kolyana]] stay in [[Van Richten's Tower]] 
- [[Ezmerelda Davenir]] leaves going east to find Richten
- A rain storm begins as the party sees a castle in the distance
- The party discovers [[Argynvostholt]] and begin exploring
- [[Redgrave]] is plagued by half remembered memories of a previous life as a member of the order of the Silver Dragon
- The party finds Savid who was looking for a missing Vistani girl and was hiding from all of the undead
- Argynvost's spirit as a fire in the shape of a dragon says to the party, "My knights have fallen to darkness. Redeem them! Show them the light they have lost! Light the high tower’s beacon and let the ideals of the Order shine upon Barovia once again!"
- Argynvost was a silver dragon and the leader of the order of the Silver Dragon
- The party confronts and fights the mournful 3
- [[Redgrave]] is able to convince the [[5. Mechanics/Bestiary/Undead/Revenant|Revenant]] that they come in peace
- The party is brought before [[Vladimir Horngaard]] and was told that [[4. World Almanac/NPCs/Strahd Von Zarovich (COS)|Strahd Von Zarovich's]] suffering must not end
- [[Vladimir Horngaard]] agreed to let them go if they passed a trail. The party walks through a wall of fire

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
