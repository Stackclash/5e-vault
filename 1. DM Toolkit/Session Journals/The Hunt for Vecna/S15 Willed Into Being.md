---
obsidianUIMode: preview
date: 2026-11-14
session_number: 15
party_level: 11
summary: |-
  Izek fought the party across the glowing green pool, and they fought back hard. Redgrave smashed the feed pipes that ran into the pool while the battle raged. When Izek finally fell, the fiendish hand on his arm began a spell to carry him away, and Redgrave brought the Sunsword down and sheared the arm off. The severed arm rose into the air and seized Izek; Redgrave and Yevelda grabbed hold, and all four vanished.

  They came to in a place with no shape, which they later learned was Limbo, where nothing held together except by force of will. As their very selves began to drift apart, Redgrave prayed to Gond, and Gond answered: anything was possible here, if Redgrave would only exert his will. Redgrave built a road leading to a door, drew Yevelda and Izek to himself, and remade Izek's body, stripping away everything demonic until he was fully human again. The arm was gone. Then Redgrave willed a portal open and brought the three of them home.

  Back in the caves, Wisp, Faerah, and Roark had no way to follow. Roark smashed the dormant Wardens, then used the pendant Mistress Lyssandra Veil had given him to reach the Umbral Athenaeum. Redgrave, Yevelda, and Izek returned as members of the Athenaeum's Council arrived. The party told them everything, and Professor Gousse agreed to investigate the green pool.
fc-date: 973-2-31
fc-end: 973-2-31
timelines:
  - HFV
aat-render-enabled: true
fc-category: Session
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2026-11-14.md|2026-11-14]]"
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Roark Battleborn.md|Roark Battleborn]]"
  - "[[3. The Party/Players/Wisp.md|Wisp]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
spotlight:
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Roark Battleborn.md|Roark Battleborn]]"
locations:
  - "[[4. World Almanac/Places of Interest/Greyfen Hollow.md|Greyfen Hollow]]"
  - "[[4. World Almanac/Planes/Limbo.md|Limbo]]"
npcs:
  - "[[4. World Almanac/NPCs/Izek Strazni (COS).md|Izek Strazni (COS)]]"
  - "[[4. World Almanac/NPCs/Professor Gousse Windcaller.md|Professor Gousse Windcaller]]"
quests:
  - "[[3. The Party/Quests/The Second Ledger.md|The Second Ledger]]"
items: []
factions:
  - "[[4. World Almanac/Factions/Umbral Athenaeum Council.md|Umbral Athenaeum Council]]"
wrapped: true
publish: true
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
- The fight with [[Izek Strazni (COS)|Izek]] went on in the Reservoir beneath [[Greyfen Hollow]], across the glowing green pool.
- [[Redgrave]] destroyed the feed pipes running into the pool during the fight.
- The party defeated Izek. His fiendish hand began casting a spell to teleport him away, and Redgrave cut the arm off with the [[Sunsword]].
- The severed arm hovered and seized Izek. [[Yevelda Ovak]] and Redgrave grabbed on, and the arm teleported all four of them away.
- They arrived in a strange place they later learned was [[Limbo]], where reality exists only through force of will. Their very essence began to drift apart.
- Redgrave prayed to his god, [[Forgotten Realms Gond|Gond]]. Gond appeared and told him that anything is possible in this realm; he only had to exert his will.
- Redgrave built a road leading to a door and pulled Yevelda and Izek to himself.
- Redgrave reconstructed Izek's body, removed his demonic parts, and made him fully human.
- The arm was gone after dropping them in Limbo. The party does not know where it went.
- Redgrave willed a portal into existence that took the three of them back to their own realm.
- Meanwhile [[Wisp]], [[Faerah Duskrane]], and [[Roark Battleborn]] were at a loss for how to reach Redgrave and Yevelda. Roark destroyed the inactive [[Amber Warden|Amber Wardens]].
- Roark used the pendant [[Mistress Lyssandra Veil]] had given him ([[Lyssandra's Pendant]]) to contact [[The Umbral Athenaeum]].
- Izek, Yevelda, and Redgrave returned as members of the [[Umbral Athenaeum Council]] arrived. The party explained what had happened and asked [[Professor Gousse Windcaller]] to investigate the green pool, and he agreed.

> [!dm] DM only
> - The severed Hand teleported back to [[Vecna]] (DM, 2026-11-28).
> - Izek still carries the courier case from the prep; the party has not taken it.

## Errata
- 2026-11-29: Renumbered from S49 to S15: The Hunt for Vecna numbers its sessions from S1 (DM). Nothing about the session changed.
- 2026-12-05: Removed the Sunsword (acquired in CoS S20), Lyssandra's Pendant (given to Roark before this session), and the Hand of Vecna (not taken by the party) from `items`: the ledger lists only items newly acquired that session (DM).
- 2026-12-05: Two of the six containment glyph-stones around the pool were destroyed during the fight (DM).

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
