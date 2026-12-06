---
obsidianUIMode: preview
date: 2026-12-05
session_number: 16
party_level: 11
summary: |-
  With the pool boiling and two glyph-stones already shattered, the party and Mistress Lyssandra Veil helped Professor Gousse bleed off the overload before a third stone could break. The boil settled, the surviving stones cooled, and Gousse impounded the casks for the Council.

  Gousse teleported the party back to Bruokdon, where they took a long rest. The next morning, at the Umbral Athenaeum, Gousse explained what he'd learned about the distillate — what it is, how it pulls toward more of itself, and the danger of carrying too much of it at once. Lyssandra handed Roark his dragon amulet, upgraded by Lord Caldris Velmont with fire breath and wings. The party bought potions from Professor Alindra Quicksilver and took scrolls from Seer Ithildra Moonveil to prepare for the journey ahead.
fc-date: 973-2-31
fc-end: 973-2-32
timelines: 
  - HFV
aat-render-enabled: true
fc-category: Session
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2026-12-05.md|2026-12-05]]"
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Roark Battleborn.md|Roark Battleborn]]"
  - "[[3. The Party/Players/Wisp.md|Wisp]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
spotlight:
  - "[[3. The Party/Players/Roark Battleborn.md|Roark Battleborn]]"
  - "[[3. The Party/Players/Wisp.md|Wisp]]"
locations:
  - "[[4. World Almanac/Places of Interest/Greyfen Hollow.md|Greyfen Hollow]]"
  - "[[4. World Almanac/Places of Interest/The Umbral Athenaeum.md|The Umbral Athenaeum]]"
npcs:
  - "[[4. World Almanac/NPCs/Professor Gousse Windcaller.md|Professor Gousse Windcaller]]"
  - "[[4. World Almanac/NPCs/Mistress Lyssandra Veil.md|Mistress Lyssandra Veil]]"
  - "[[4. World Almanac/NPCs/Professor Alindra Quicksilver.md|Professor Alindra Quicksilver]]"
  - "[[4. World Almanac/NPCs/Seer Ithildra Moonveil.md|Seer Ithildra Moonveil]]"
quests:
  - "[[3. The Party/Quests/The Second Ledger.md|The Second Ledger]]"
items:
  - "[[5. Mechanics/Items/Potion Of Greater Healing.md|Potion Of Greater Healing]]"
  - "[[5. Mechanics/Items/Potion Of Invulnerability.md|Potion Of Invulnerability]]"
  - "[[5. Mechanics/Items/Spell Scroll 5th Level.md|Spell Scroll 5th Level]]"
  - "[[5. Mechanics/Items/Spell Scroll 2nd Level.md|Spell Scroll 2nd Level]]"
factions:
  - "[[4. World Almanac/Factions/Umbral Athenaeum Council.md|Umbral Athenaeum Council]]"
wrapped: true
publish: false
tags:
  - session-journal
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

## Recap
> [!player] Recap (read aloud)
> `INPUT[textArea:summary]`
> **Publish to the site** `INPUT[toggle:publish]`

## Learned this session
```dataviewjs
await dv.view('views/learnedThisSession', {current: dv.current()})
```

## What Happened
- The party ran the skill challenge to bleed off the overloading pool in [[Greyfen Hollow]]'s Reservoir, with [[Mistress Lyssandra Veil]] and [[Professor Gousse Windcaller|Gousse]] helping. They succeeded before a third glyph-stone could break: the boil settled, the four surviving stones cooled, and Gousse impounded the surviving casks for the Council.
- [[Izek Strazni (COS)|Izek]] came through it alive and free, traveling on with the party rather than staying behind or going into Council custody.
- Gousse teleported the party back to Bruokdon, where they took a long rest (in-world date advances to 973-2-32).
- [[Roark Battleborn]] got his amulet from [[Mistress Lyssandra Veil]] that was worked on by [[Lord Caldris Velmont|Velmont]] — a cosmetic dragonborn-transformation trinket from the HfV S7 warehouse raid, now upgraded with fire breath and wings. Velmont himself wasn't present.
- The next morning at [[The Umbral Athenaeum]], Gousse explained what he'd learned about the [[Greyfen Distillate]]: that it's magic melted out of stolen items and measured in "charge," that a vial pulls toward other distillate, and that a shock can set off every vial carried together.
- The party bought 6 [[Potion Of Greater Healing]] and 2 [[Potion Of Invulnerability]] from [[Professor Alindra Quicksilver]] for 400 gp.
- [[Wisp]] took a [[Spell Scroll 5th Level|scroll of scrying]] and a [[Spell Scroll 2nd Level|scroll of detect thoughts]] from [[Seer Ithildra Moonveil]].

> [!dm] DM only
> - Nothing in C1, C2, C3, D2, or D3 of Greyfen Hollow has been looted — the Potential Treasure from the 2026-12-05 prep is all still in place.
> - How many vials of distillate (if any) the party kept from the challenge is unresolved — flag for next prep.

## Errata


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
