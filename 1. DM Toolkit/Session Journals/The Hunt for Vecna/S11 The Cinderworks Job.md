---
obsidianUIMode: preview
date: 2026-08-22
session_number: 11
summary: |-
  Two paths opened at once — Gousse's planar route to the Great Library, and Velmont's window to walk back into the smuggling network run in his name before anyone noticed his face hadn't changed. The party chose Velmont's play: find out where the rest of the smuggled shipment was actually going.

  Before leaving Bruokdon, the party stopped by [[Professor Alindra Quicksilver]] at the Umbral Athenaeum to stock up for the job — potions of healing, Salamander Fire, and a dose of Dust of Disappearance.

  Wisp worked through the papers recovered from the Bruokdon cell and traced the trail to The Cinderworks, a disused foundry outside the city — the first waypoint for the Ascendency's magic items leaving Bruokdon. The party built a plan around Velmont resuming the operation Marrow had been running in his name: Velmont went in with Roark Battleborn and Yevelda Ovak posing as his hired muscle, Faerah Duskrane and Wisp took the roof to ambush from above, and Redgrave hid in the wagon meant to carry the "recovered" shipment.

  Inside, Velmont's quartermaster contact Hesper Crane met them on the foundry floor, ledger in hand, already pressing about the missing shipment. A distraction from Velmont opened the fight, and the party overwhelmed and captured the workers before anyone could raise an alarm. Crane herself was taken alive and interrogated — she gave up the name of the Ferrymen's Guild contact waiting upriver at Duskferry, known only as "the Tallyman," along with the code phrase needed to approach him: "The day has been long, but the evening even longer."

  With the foundry secured, the party searched the loft office and turned up a small stockpile: a cloak of the manta ray, a pair of sending stones, a ring of protection, a second dose of dust of disappearance, and a locked crate holding a strange amber-cored device nobody could immediately identify.
fc-date: 973-2-31
fc-end: 973-2-31
timelines:
  - HFV
aat-render-enabled: true
fc-category: Session
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2026-08-22.md|2026-08-22]]"
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Roark Battleborn.md|Roark Battleborn]]"
  - "[[3. The Party/Players/Wisp.md|Wisp]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
locations:
  - "[[4. World Almanac/Settlements/Bruokdon.md|Bruokdon]]"
  - "[[4. World Almanac/Places of Interest/The Umbral Athenaeum.md|The Umbral Athenaeum]]"
  - "[[4. World Almanac/Places of Interest/The Cinderworks.md|The Cinderworks]]"
npcs:
  - "[[4. World Almanac/NPCs/Lord Caldris Velmont.md|Lord Caldris Velmont]]"
  - "[[4. World Almanac/NPCs/Hesper Crane.md|Hesper Crane]]"
  - "[[4. World Almanac/NPCs/Professor Alindra Quicksilver.md|Professor Alindra Quicksilver]]"
quests:
  - "[[3. The Party/Quests/The Second Ledger.md|The Second Ledger]]"
items:
  - "[[5. Mechanics/Items/Potion Of Healing.md|Potion Of Healing]]"
  - "[[5. Mechanics/Items/Potion Of Greater Healing.md|Potion Of Greater Healing]]"
  - "[[5. Mechanics/Items/Salamander Fire (HHHVI).md|Salamander Fire (HHHVI)]]"
  - "[[5. Mechanics/Items/Dust Of Disappearance.md|Dust Of Disappearance]]"
  - "[[5. Mechanics/Items/Cloak Of The Manta Ray.md|Cloak Of The Manta Ray]]"
  - "[[5. Mechanics/Items/Sending Stones.md|Sending Stones]]"
  - "[[5. Mechanics/Items/Ring Of Protection.md|Ring Of Protection]]"
tags:
  - session-journal
factions:
  - "[[4. World Almanac/Factions/Silent Ascendency.md|Silent Ascendency]]"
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
- The first stop for the Ascendency's smuggled magic items outside [[Bruokdon]] is [[The Cinderworks]] — now cleared out, its workers captured #remember
- [[Hesper Crane]] named the network's next contact upriver at [[Duskferry]]: a courier known only as "the Tallyman" #remember
- The code phrase to approach the Tallyman: "The day has been long, but the evening even longer" #remember

> [!dm]
> - The Tallyman's real identity is [[Ostwin Reyes]] — [[Hesper Crane]] never learned it herself, only the code name #remember #secret

- A locked crate in [[The Cinderworks]]' loft office held [[Cloak Of The Manta Ray]], a pair of [[Sending Stones]], a [[Ring Of Protection]], a second dose of [[Dust Of Disappearance]], and an unidentified amber-cored device #remember

> [!dm]
> - **DM-only:** the amber-cored device is an inert, half-formed soul-vessel core — the same Eludrax soul-craft behind the Amber Wardens motif and Marrow's own graft. The party has it in hand but hasn't identified what it is #remember #secret

## Items Of Importance
- Gotten from [[Professor Alindra Quicksilver]]
	- [[Potion Of Greater Healing]] x5
	- [[Potion Of Healing]] x3
	- [[Salamander Fire (HHHVI)]] x1
	- [[Dust Of Disappearance]] x1
- the party infiltrated [[The Cinderworks]]
	- Captured all the workers
	- Interrogated [[Hesper Crane]] and got the contact name, where she was to meet with the shipment and the code phrase: "The day has been long, but the evening even longer"
	- Found in the loft office: [[Cloak Of The Manta Ray]], [[Sending Stones]] (a pair), [[Ring Of Protection]], a second [[Dust Of Disappearance]], and an inert soul-vessel core (evidence, not a usable item — see Key Learnings)
## What Happened
- The party decides to follow the trail of the smuggled magic items.
- Before leaving [[Bruokdon]], the party visits [[Professor Alindra Quicksilver]] at [[The Umbral Athenaeum]] for supplies: 5x [[Potion Of Greater Healing]], 3x [[Potion Of Healing]], 1x [[Salamander Fire (HHHVI)]], and 1x [[Dust Of Disappearance]].
- [[Wisp]] investigates the various papers they have come across and found that the first stop for the magic items outside of [[Bruokdon]] is [[The Cinderworks]].
- The party takes [[Lord Caldris Velmont]] with them to pose as [[Marrow]]. They form a plan for [[Lord Caldris Velmont|Velmont]] to enter into [[The Cinderworks]] with [[Roark Battleborn]] and [[Yevelda Ovak]] as hired muscle, [[Faerah Duskrane]] and [[Wisp]] would be on the roof to ambush from above and [[Redgrave]] would hide in the wagon with the supposed smuggled magic items.
- Inside they meet [[Hesper Crane]] and after a short distraction from [[Lord Caldris Velmont|Velmont]] the party ambushes the group of workers inside [[The Cinderworks]]. The party interrogates [[Hesper Crane]] and get the name of their contact up river at [[Duskferry]] called "[[Ostwin Reyes|the Tallyman]]"
- The party searches [[Hesper Crane]]'s loft office and finds a locked crate: [[Cloak Of The Manta Ray]], a pair of [[Sending Stones]], a [[Ring Of Protection]], a second dose of [[Dust Of Disappearance]], and an inert, half-formed soul-vessel core nobody present can identify.

## Errata
- 2026-11-29: Renumbered from S45 to S11: The Hunt for Vecna numbers its sessions from S1 (DM). Nothing about the session changed.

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
