---
obsidianUIMode: preview
date: 2026-02-28
summary: |-
  The party arrived in the bustling city of Bruokdon — Redgrave's old hometown. A guard named Chaz escorted them to the register office, where they formally registered their company as the Midnight Covenant. Redgrave reconnected with the Artisan Guild and the Watchers over the Fallen, of which he was already a member, and settled back into a house in the city. At the Golden Hammer, a smithy run by his old friend the goliath Arnoth, the party outfitted themselves with an array of enchanted gear. Their true purpose in Bruokdon, however, was to seek out Professor Gousse — a council member at the Umbral Athenaeum, the city's magical school — in hopes its vast library might hold answers about Vecna.
fc-date: 973-2-24
fc-end: 973-2-25
timelines:
  - HFV
aat-render-enabled: true
fc-category: Session
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2026-02-28.md|2026-02-28]]"
tags:
  - session-journal
locations:
  - "[[4. World Almanac/Settlements/Bruokdon.md|Bruokdon]]"
  - "[[4. World Almanac/Shops/Golden Hammer.md|Golden Hammer]]"
session_number: 2
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Roark Battleborn.md|Roark Battleborn]]"
  - "[[3. The Party/Players/Wisp.md|Wisp]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
npcs:
  - "[[4. World Almanac/NPCs/Professor Gousse Windcaller.md|Professor Gousse Windcaller]]"
quests: []
items:
  - "[[5. Mechanics/Items/3 Weapon.md|3 Weapon]]"
  - "[[5. Mechanics/Items/Bracers Of Defense.md|Bracers Of Defense]]"
  - "[[5. Mechanics/Items/2 Weapon.md|2 Weapon]]"
  - "[[5. Mechanics/Items/Animated Shield.md|Animated Shield]]"
  - "[[5. Mechanics/Items/1 Shield.md|1 Shield]]"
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
## General Notes
Taverns - The Floating Flagon, Pheonix Diner (Fancy District)
The Fine Star, The Careful Tree Inn (Common District)
The Bored Hunter (Industry District)

Chaz the guard takes them to the register office

Midnight Covenant is groups name
Redgrave is a part of Artisan Guild and Watchers over the Fallen

Redgrave has a house in [[Bruokdon]].

Arnoth the [[Goliath (MPMM)]] is owner of the Golden Hammer
750gp for Dagger +3
500gp for Bracers of Defense
500gp for Longbow +2
750gp Animated Shield
500gp +1 Shield

Item cards to create:
- Bloodrage Axe
- Robe of Useful Items
- Boots of Sprinting and Jumping
- Animated Shield
- +1 Shield

Current Magic Item Inventory:
- Redgrave:
	- [[1 Shield]]
	- [[Animated Shield]]
	- [[Cloak Of Protection]]
	- [[Sunsword (COS)]]
	- [[Holy Symbol Of Ravenkind (COS)]]
- Faerah:
	- [[Winged Boots]]
	- [[Cloak Of Elvenkind]]
	- [[Pipes Of Haunting]]
	- +2 Longbow
- Roark:
	- +2 Sword
	- Amulet of the Drunkard
	- +3 Dagger
- Yevelda:
	- Bloodrage Axe
	- [[Boots Of Striding And Springing]]
	- [[Helm Of The Minotaur (HHHVI)]]
	- [[Javelin Of Lightning]]
	- [[Yester Hill Axe (COS)]]
- Wisp:
	- [[Eyes Of Minute Seeing]]
	- [[Amulet Of Health]]
	- [[Driftglobe]]

Wisp's owner Tim Darkmagic

Elder Goos meets with the party

## Key Learnings
- The party registered their company in [[Bruokdon]] as the Midnight Covenant
- [[Professor Gousse Windcaller]], a council member of [[The Umbral Athenaeum]], may hold answers about Vecna in its library

## Items Of Importance
- Bought at the [[Golden Hammer]]: Dagger +3, Bracers of Defense, Longbow +2, Animated Shield, +1 Shield

## What Happened
- The party arrives in [[Bruokdon]], Redgrave's old hometown; the guard Chaz takes them to the register office
- Redgrave reconnects with the Artisan Guild and the Watchers over the Fallen and settles back into his house
- The party outfits at the [[Golden Hammer]], run by Redgrave's old friend Arnoth
- [[Professor Gousse Windcaller|Professor Gousse]] meets with the party

## Errata
- 2026-11-29: Renumbered from S36 to S2: The Hunt for Vecna numbers its sessions from S1 (DM). Nothing about the session changed.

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
