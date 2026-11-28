---
obsidianUIMode: preview
date: 2024-09-14
summary: |-
  Under the cover of night, the party executed their daring plan to infiltrate Baba Lysaga’s creeping hut, its twisted branches looming like a dark sentinel in the murky swamps of Berez. With Redgrave’s silence spell masking their approach, they disarmed the magical alarms guarding the treehouse, slipping inside undetected. As they scoured the mystical hut, they discovered a strange crystal, pulsing with dark energy, appearing to be the very heart of the magical tree. Yet another mystery lay in the ethereal chest, unreachable by their mortal hands. Seizing what they could, they fled north, eager to return to the safety of their home base in the wizard’s tower.

  However, when they arrived, a scene of devastation awaited them. The tower, once a sanctuary, now lay in smoking ruin, its stones scattered like the aftermath of some great force. Among the debris, an envelope, once ornate, pinned to a fallen stone, contained a chilling message—an invitation to Strahd’s wedding. The groom: Strahd von Zarovich. The bride: Tatiana. In the party’s absence, Strahd had taken Tatiana, and now, with the looming wedding, the stakes were higher than ever. The final battle with the vampire lord felt closer than ever, his sinister hand already in motion.
fc-date: 973-2-22
fc-end: 973-2-22
timelines:
  - COS
aat-render-enabled: true
fc-category: Session
calendar: Eldoria Calendar
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
prep_notes: "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2024-09-14.md|2024-09-14]]"
tags:
  - session-journal
locations:
  - "[[4. World Almanac/Places of Interest/Ruins of Berez.md|Ruins of Berez]]"
  - "[[4. World Almanac/Places of Interest/Van Richten's Tower.md|Van Richten's Tower]]"
session_number: 23
party_present:
  - "[[3. The Party/Players/Faerah Duskrane.md|Faerah Duskrane]]"
  - "[[3. The Party/Players/Marin.md|Marin]]"
  - "[[3. The Party/Players/Redgrave.md|Redgrave]]"
  - "[[3. The Party/Players/Seluvis Felo'melorn.md|Seluvis Felo'melorn]]"
  - "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
npcs:
  - "[[4. World Almanac/NPCs/Baba Lysagas Creeping Hut (COS).md|Baba Lysagas Creeping Hut (COS)]]"
  - "[[4. World Almanac/NPCs/Baba Lysaga (COS).md|Baba Lysaga (COS)]]"
quests: []
items:
  - "[[4. World Almanac/Items/Wizard of Wines Gems.md|Wizard of Wines Gems]]"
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
- A crystal pulsing with dark energy was the heart of [[Baba Lysagas Creeping Hut (COS)|Baba Lysaga's creeping hut]]
- Strahd has invited the party to his wedding to Tatiana

## Items Of Importance
- The crystal from the heart of the hut

## What Happened
- The party plans to sneak into [[Baba Lysagas Creeping Hut (COS)|Baba Lysagas Creeping Hut]] when [[Baba Lysaga]] is talking to shadow Strahd
- Under [[Redgrave]]'s silence spell, the party disarms the hut's magical alarms and slips inside
- They find a crystal pulsing with dark energy at the heart of the tree, and an ethereal chest they cannot reach
- [[Seluvis Felo'melorn]] pulls the crystal, and the party flees north to [[Van Richten's Tower]]
- The tower lies in smoking ruin; pinned among the debris is an invitation to Strahd's wedding to Tatiana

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
