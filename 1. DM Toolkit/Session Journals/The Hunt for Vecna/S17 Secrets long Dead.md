---
obsidianUIMode: preview
date: 2024-05-11T00:00:00.000Z
summary: |-
  Redgrave discovered the diary of Godfrey Gwilym, a significant find as it unveiled the identity of the man he used to be. Meanwhile, the party faced a somber moment upon learning that Savid had been killed by a ghost during their absence. To uncover the circumstances of his death, Marin cast Speak With Dead on Savid and asked several questions. They learned that a ghost had killed him while he was searching for a lost Vistani girl. Savid also revealed that the Vistani could leave Barovia due to a special ability granted by Strahd and mentioned a legend about a dark power imprisoning Strahd in Barovia.

  The party debated whether to bring Savid's remains with them in their Bag of Holding and ultimately decided to take him along. Their exploration continued as they found Redgrave's, or rather Godfrey Gwilym's, grave. Marin dug up the grave and found a silver dragon made from silver wire. Upon touching the silver dragon, Redgrave experienced a vivid flashback of a close friend named Emeric. The vision revealed that Emeric had left to investigate a danger, which turned out to be Eludrax, the being responsible for Redgrave's creation. Godfrey had followed his friend, leading to an eventual battle with Eludrax.

  Their journey took a tense turn when Strahd intercepted the party, grappling Seluvis and threatening to kill him while demanding to know Ireena Kolyana's whereabouts. The party managed to feign ignorance regarding Ireena's location, avoiding immediate conflict with Strahd.

  Continuing south, they arrived in the ruined town of Berez. Here, they encountered the ghosts of long-dead villagers who seemed oblivious to the living. The party met the Burgomaster Ulrich, the only one aware of their presence. Ulrich warned them of the dangers in Berez, particularly cautioning them about a witch who resided there.
fc-date: 973-2-19
timelines:
  - COS
aat-render-enabled: true
fc-category: Session
calendar: Eldoria Calendar
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2024-05-11.md|2024-05-11]]"
fc-end: 973-2-20
tags:
  - session-journal
locations:
  - "[[4. World Almanac/Places of Interest/Argynvostholt.md|Argynvostholt]]"
  - "[[4. World Almanac/Places of Interest/Ruins of Berez.md|Ruins of Berez]]"
session_number: 17
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Marin.md|Marin]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Seluvis Felo'melorn.md|Seluvis Felo'melorn]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
npcs:
  - "[[4. World Almanac/NPCs/Savid (COS).md|Savid (COS)]]"
  - "[[4. World Almanac/NPCs/Strahd Von Zarovich (COS).md|Strahd Von Zarovich (COS)]]"
quests: []
items:
  - "[[5. Mechanics/Items/Potion Of Invulnerability.md|Potion Of Invulnerability]]"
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
- It is late summer #remember
- Magic works in [[Bag Of Holding]] #remember 
- There is no oxygen in [[Bag Of Holding]] #remember 
- Time passes by much faster in [[Bag Of Holding]] (20 seconds = 20 minutes) #remember 
- 

## Items Of Importance
- 4 [[Potion Of Invulnerability|potion of Invulnerability]]

## What Happened
- [[Redgrave]] finds a diary of Godfrey Gwilym
- Savid was killed by something while the party was away
- [[Marin]] casts [[Speak With Dead]] on Savid and asks the following questions:
	1. What killed you? A ghost killed me
	2. What were you doing here? Looking for a lost Vistani girl
	3. Why can the Vistani leave? It is an ability given to them by Strahd
	4. Who imprisoned Strahd here? There a legend of a dark power that keeps him here
- The party discusses whether to bring Savid with them in the [[Bag Of Holding]]
- They decide to take Savid
- The party finds [[Redgrave]]/Godfry Gwilym's grave
- [[Marin]] digs up [[Redgrave|Redgrave's]] grave and finds a silver dragon made from silver wire
- [[Redgrave]] has a flashback when he touched the silver dragon. He had a vision of a really good friend (Emeric). Emeric was leaving to investigate a danger which turned out to be Eludrax, [[Redgrave|Redgrave's]] creator. Godfrey followed his friend and eventually battles Eludrax.
- Strahd intercepted the party and questioned them on whereabouts of [[Ireena Kolyana]]
- The party travels farther south and ends up in the ruined town Berez. There they see ghosts of long dead villagers who pay no attention to them.
- They meet the Burgomaster Ulrich who is the only one that seems to notice what is happening. He warns the party that it is not safe here and warn them of the witch that lives here.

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
