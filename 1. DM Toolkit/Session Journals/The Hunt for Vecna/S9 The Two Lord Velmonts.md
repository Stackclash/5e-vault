---
obsidianUIMode: preview
date: 2026-07-11
summary: |-
  In the hidden basement of Velmont's house, Faerah, Wisp, and Roark battled the stone golem, shattering the four gems projecting the anti-magic field. Wisp got word to Redgrave: they had found a second Lord Caldris Velmont, chained beneath his own home. At the Athenaeum, Redgrave and Professor Gousse put their Velmont to the test, asking him to enchant a ring — he made excuse after excuse, and when Redgrave attempted a Geas, the spell slid off him entirely. The impostor stormed out: a doppelganger.

  Professor Gousse opened a portal, and Redgrave joined the fight just as the golem's blows broke the real Velmont's chains. The councilman tried to teleport away — Wisp counterspelled — then fled on foot, only for Wisp to Dimension Door himself and Faerah into his path and take him captive. After several more foiled escapes, Velmont relented, but he couldn't say much. He directed the party to papers and reagents that could reverse the Feeblemind trap branded on him; alongside them, they found a dagger of unknown power. He told the party that the Silent Ascendency had captured him and set up the magical-item smuggling operation, and just days ago the cult had grown excited, sharply increasing the flow of smuggled items — why, he couldn't say.

  Faerah returned to the institute to fetch Professor Gousse — and found the doppelganger wearing his face. Nyxia's detect magic exposed the impostor, but it slipped away into a crowd wearing a new form. That afternoon at the Boar's Head tavern, the party gathered with the real Professor Gousse, Mistress Lyssandra Veil, and a squad of guards, and laid their plan: every member of the Umbral Athenaeum would be required to cast magic, to flush the doppelganger out.
fc-date: 973-2-28
fc-end: 973-2-28
timelines:
  - HFV
aat-render-enabled: true
fc-category: Session
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2026-07-11.md|2026-07-11]]"
tags:
  - session-journal
locations:
  - "[[4. World Almanac/Settlements/Bruokdon.md|Bruokdon]]"
session_number: 9
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Roark Battleborn.md|Roark Battleborn]]"
  - "[[3. The Party/Players/Wisp.md|Wisp]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
npcs:
  - "[[4. World Almanac/NPCs/Professor Gousse Windcaller.md|Professor Gousse Windcaller]]"
  - "[[4. World Almanac/NPCs/Mistress Lyssandra Veil.md|Mistress Lyssandra Veil]]"
  - "[[4. World Almanac/NPCs/Lord Caldris Velmont.md|Lord Caldris Velmont]]"
  - "[[4. World Almanac/NPCs/Marrow.md|Marrow]]"
quests: []
items:
  - "[[5. Mechanics/Items/Dusk Dagger Rare (GRIFFONSSADDLEBAG2).md|Dusk Dagger Rare (GRIFFONSSADDLEBAG2)]]"
factions:
  - "[[4. World Almanac/Factions/Silent Ascendency.md|Silent Ascendency]]"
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
- Found the papers and reagents to reverse the [[Feeblemind]] trap on [[Lord Caldris Velmont]]
- Along with the papers they find [[Dusk Dagger Rare (GRIFFONSSADDLEBAG2)|Dusk Dagger]] (hasn't identified it yet)

## What Happened
- [[3. The Party/Players/Faerah Duskrane|Faerah Duskrane]], [[3. The Party/Players/Wisp|Wisp]], [[3. The Party/Players/Roark Battleborn|Roark Battleborn]] fought the [[Stone Golem]] and was able to destroy the 4 anti magic field gems in the room.
- [[3. The Party/Players/Wisp|Wisp]] was able to communicate to [[3. The Party/Players/Redgrave|Redgrave]] that they found another [[Lord Caldris Velmont]]
- [[3. The Party/Players/Redgrave|Redgrave]] and [[Professor Gousse Windcaller]] end up trying to test the fake [[Lord Caldris Velmont]] by asking him to enchant a ring. He made up excuses on why not to do it.
- [[3. The Party/Players/Redgrave|Redgrave]] then tries to cast [[Geas]] on the fake [[Lord Caldris Velmont]], but the [[Doppelganger]] was imune to it. The [[Doppelganger]] storms out of the office in anger.
- [[Professor Gousse Windcaller]] opens a portal for Redgrave to [[Lord Caldris Velmont|Lord Caldris Velmont's]] house. [[3. The Party/Players/Redgrave|Redgrave]] joins the battle against the [[Stone Golem]] after a couple of rounds
- During the battle with the [[Stone Golem]] [[Lord Caldris Velmont|Lord Caldris Velmont's]] chains were broken. He immediately tried to teleport away which [[3. The Party/Players/Wisp|Wisp]] counterspelled.
- [[Lord Caldris Velmont]] ran out of the basement to try to escape on foot, but Wisp used [[Dimension Door]] and teleported himself and [[3. The Party/Players/Faerah Duskrane|Faerah Duskrane]] in front of [[Lord Caldris Velmont]] and captured him
- The party tried to question [[Lord Caldris Velmont|Velmont]], but each time he would try to teleport away. He was stopped each time.
- [[Lord Caldris Velmont|Velmont]] finally relented and agreed to give them the information he had. He directed the players to the instructions on how to remove the [[Feeblemind]] trap from him and he told them the following:
	- The Silent Ascendency captured him and setup the magical items smuggling (it wasn't revealed that that the smuggling ring was his)
	- The cult got excited a couple of days ago and increased the amount of magical items being smuggled (because of Vecna's release, but Velmont didn't know the direct reason)
- [[3. The Party/Players/Faerah Duskrane|Faerah Duskrane]] went back to the institute to get [[Professor Gousse Windcaller]], but met the [[Doppelganger]] instead disguised as [[Professor Gousse Windcaller]]. [[3. The Party/Players/Redgrave|Redgrave's]] pet Nyxia had gone with [[3. The Party/Players/Faerah Duskrane|Faerah]] and was able to cast detect magic telling her it was the imposter.
- The [[Doppelganger]] figured out she was onto him, made an excuse to leave and quickly transformed into a different person in a crowd.
- The party met at the Boar's Head tavern along with the real [[Professor Gousse Windcaller]], [[Mistress Lyssandra Veil]], and several guards. They came up with a plan to test each member of [[The Umbral Athenaeum]] by requiring them to cast magic in order to find the [[Doppelganger]]

## Errata
- 2026-11-29: Renumbered from S43 to S9: The Hunt for Vecna numbers its sessions from S1 (DM). Nothing about the session changed.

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
