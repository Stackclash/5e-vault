---
obsidianUIMode: preview
statblock: inline
location: "[[4. World Almanac/Places of Interest/The Sentinel's Glade.md|The Sentinel's Glade]]"
condition: healthy
gist: Gloaming Court lord bound by a three-century-old bargain with a Greenfall woman, written with an exception for himself; the marut won't leave until it is settled.
summary: ""
revealed: {}
reveal: {}
facts:
  - text: Lord Thistlewane struck a bargain with Wenna Ashby of Greenfall three hundred years ago.
    learned: {}
  - text: Lord Thistlewane's bargain holds an exception for whatever he names his own.
    learned: {}
    rumor: false
  - text: Lord Thistlewane cannot be rid of the iron sentinel until his old bargain is settled.
    learned: {}
relationships:
  - target: "[[4. World Almanac/Factions/Gloaming Court.md|Gloaming Court]]"
    type: member
  - target: "[[4. World Almanac/Places of Interest/The Sentinel's Glade.md|The Sentinel's Glade]]"
    type: home
images:
  - z_Assets/PlaceholderImage.png
tags:
  - npc
  - monster/cr/10
  - monster/size/medium
  - monster/type/fey
aliases: []
pronounced: ""
race: "[[5. Mechanics/Races/Eladrin (MPMM).md|Eladrin]]"
gender: male
age: null
alignment: Chaotic Neutral
occupation:
  - Fey lord
appearance: Tall, autumn-colored, crowned in thistle and bramble, smiling as though he has already won.
voice: Quotes his own contracts from memory; never answers a question he can answer with a clause.
description: "A lord of the Gloaming Court. Three hundred years ago he struck a bargain with Wenna Ashby, a miller's daughter of Greenfall: her family's land made fertile for as long as the river ran, in return for her dancing at his court each longest night. He wrote in an exception for 'what the Lord of the Glade names his own,' used it to take the fertility back when it suited him, and Wenna stopped dancing. The bargain has been unkept on both sides ever since, and the marut has stood in his glade the whole time. He finds this humiliating and will not be seen to give way."
history: ""
personality: ""
ideal: ""
bond: ""
flaw: ""
goals: Be rid of the marut without anyone being able to say he lost.
likes: ""
dislikes: ""
party_relationships: {}
---
> [!infobox]
> ```dataviewjs
> await dv.view('views/imageCarousel', {current: dv.current()})
> ```
> ```meta-bind
> INPUT[imageListSuggester(optionQuery("/"),class(hide-image)):images]
> ```
> ###### Bio
>  |
>  ---|---|
> **Race** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'race'})` |
> **Gender** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'gender'})` |
> **Age** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'age'})` |
> **Alignment** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'alignment'})` |
> ###### Info
>  |
>  ---|---|
> **Alias(es)** | `INPUT[inlineList:aliases]` |
> **Occupation(s)** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'occupation'})` |
> **Current Location** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'location'})` |
> **Faction(s)** | `$= (dv.current().relationships ?? []).filter(r => r && ["member","leader","founder","agent","former-member"].includes(r.type)).map(r => r.target).join(", ")` |
> **Religion(s)** | `$= (dv.current().relationships ?? []).filter(r => r && ["worships","cleric-of"].includes(r.type)).map(r => r.target).join(", ")` |

```dataviewjs
await dv.view('views/entityHeader', {current: dv.current()})
```

> [!tabs]
> ```meta-bind
> INPUT[select(class(tabbed), option(At the Table), option(Lore), option(Player-Facing), option(Connections), option(Stats), option(DM)):memory^tab]
> ```
>
> > [!tab|no-t] At the Table
> > **Appearance** `INPUT[text:appearance]`
> >
> > **Voice** `BUTTON[pop-voice]`
> > `INPUT[textArea:voice]`
> >
> > **Goals** `BUTTON[pop-goals]`
> > `INPUT[textArea:goals]`
> >
> > **Personality** `BUTTON[pop-personality]`
> > `INPUT[textArea:personality]`
> >
> > **Ideal** `BUTTON[pop-ideal]`
> > `INPUT[textArea:ideal]`
> >
> > **Bond** `BUTTON[pop-bond]`
> > `INPUT[textArea:bond]`
> >
> > **Flaw** `BUTTON[pop-flaw]`
> > `INPUT[textArea:flaw]`
> >
> > **Likes** `BUTTON[pop-likes]`
> > `INPUT[textArea:likes]`
> >
> > **Dislikes** `BUTTON[pop-dislikes]`
> > `INPUT[textArea:dislikes]`
>
> > [!tab|no-t] Lore
> > **Description** `BUTTON[pop-description]`
> > `INPUT[textArea:description]`
> >
> > **History** `BUTTON[pop-history]`
> > `INPUT[textArea:history]`
>
> > [!player] Player-Facing
> > **Revealed to the party** `$=await dv.view('utils/metaBindInput', {type: 'toggle', field: ['revealed', dv.page(dv.page(dv.page('Configuration').active_campaign).party).file.name]})`
> >
> > **Public name** `$=await dv.view('utils/metaBindInput', {type: 'text', field: ['public_name', dv.page(dv.page(dv.page('Configuration').active_campaign).party).file.name]})` (optional: shown instead of the note name)
> >
> > **Also show** `$=await dv.view('utils/metaBindInput', {type: 'inlineList', field: ['reveal', dv.page(dv.page(dv.page('Configuration').active_campaign).party).file.name]})` (extra fields the site may show, e.g. images, occupation)
> >
> > **Summary** `BUTTON[pop-summary]`
> > `INPUT[textArea:summary]`
> >
> > **Facts**
> > ```datacorejsx
> > const { FactsTable } = await dc.require("z_Scripts/Datacore/FactsTable.tsx")
> > return function View() { return <FactsTable /> }
> > ```
>
> > [!tab|no-t] Connections
> > `BUTTON[add-relationship]` `BUTTON[remove-relationship]`
> >
> > ```dataviewjs
> > await dv.view("views/npcRelationships", { current: dv.current() })
> > ```
> >
> > **Quests**
> > ```dataview
> > LIST FROM #quest WHERE contains(npcs.name, this.file.link)
> > ```
> >
> > **Sessions**
> > ```dataview
> > LIST FROM #session-journal WHERE contains(npcs, this.file.link) SORT date ASC, session_number ASC
> > ```
>
> > [!tab|no-t] Stats
> > *Reskinned [[5. Mechanics/Bestiary/Fey/Autumn Eladrin (MPMM).md|Autumn Eladrin]] (CR 10). Healing spells swapped for compulsion and bargain magic; Foster Peace renamed. Solo-boss features (legendary or lair actions) are an encounter-builder call.*
> >
> > ```statblock
> > name: Lord Thistlewane
> > size: Medium
> > type: fey
> > subtype: elf
> > alignment: Chaotic Neutral
> > ac: 19
> > ac_class: natural armor
> > hp: 165
> > hit_dice: 22d8 + 66
> > modifier: 3
> > speed: 30 ft.
> > stats:
> >   - 12
> >   - 16
> >   - 16
> >   - 14
> >   - 17
> >   - 18
> > skillsaves:
> >   - name: "[[/5. Mechanics/Rules/Skills.md#Deception|Deception]]"
> >     desc: "+8"
> >   - name: "[[/5. Mechanics/Rules/Skills.md#Insight|Insight]]"
> >     desc: "+7"
> > damage_resistances: psychic
> > gear:
> >   - "[[/5. Mechanics/Items/Longbow.md|longbow]]"
> >   - "[[/5. Mechanics/Items/Longsword.md|longsword]]"
> > senses: "[[/5. Mechanics/Rules/Senses.md#Darkvision|darkvision]] 60 ft., passive Perception 13"
> > languages: Common, Elvish, Sylvan
> > cr: "10"
> > traits:
> >   - name: Enchanting Presence
> >     desc: "Any non-eladrin creature that starts its turn within 60 feet of Thistlewane must make a DC 16 Wisdom saving throw. On a failed save, the creature becomes [[/5. Mechanics/Rules/Conditions.md#Charmed|charmed]] by him for 1 minute. On a successful save, the creature becomes immune to any eladrin's Enchanting Presence for 24 hours.\n\nWhenever Thistlewane deals damage to the charmed creature, it can repeat the saving throw, ending the effect on itself on a success."
> >   - name: Magic Resistance
> >     desc: "Thistlewane has advantage on saving throws against spells and other magical effects."
> > actions:
> >   - name: Multiattack
> >     desc: "Thistlewane makes two Longsword or Longbow attacks. He can replace one attack with a use of Spellcasting."
> >   - name: Longsword
> >     desc: "*Melee Weapon Attack:* +5 to hit, reach 5 ft., one target. *Hit:* 5 (1d8 + 1) slashing damage, or 6 (1d10 + 1) slashing damage if used with two hands, plus 22 (5d8) psychic damage."
> >   - name: Longbow
> >     desc: "*Ranged Weapon Attack:* +7 to hit, range 150/600 ft., one target. *Hit:* 7 (1d8 + 3) piercing damage plus 22 (5d8) psychic damage."
> >   - name: Spellcasting
> >     desc: "Thistlewane casts one of the following spells, requiring no material components and using Charisma as the spellcasting ability (spell save DC 16):\n\n**At will:** [[/5. Mechanics/Spells/Hold Person.md|hold person]], [[/5. Mechanics/Spells/Minor Illusion.md|minor illusion]]\n\n**2/day each:** [[/5. Mechanics/Spells/Suggestion.md|suggestion]], [[/5. Mechanics/Spells/Dispel Magic.md|dispel magic]]\n\n**1/day each:** [[/5. Mechanics/Spells/Geas.md|geas]], [[/5. Mechanics/Spells/Plane Shift.md|plane shift]] (self only)"
> > bonus_actions:
> >   - name: Fey Step (Recharge 4-6)
> >     desc: "Thistlewane teleports, along with any equipment he is wearing or carrying, up to 30 feet to an unoccupied space he can see."
> > reactions:
> >   - name: Except as Written
> >     desc: "If a creature [[/5. Mechanics/Rules/Conditions.md#Charmed|charmed]] by Thistlewane hits with an attack roll while within 60 feet of him, he magically causes the attack to miss, provided he can see the attacker."
> > source:
> >   - Homebrew
> > ```
>
> > [!dm] DM
> > ```dataviewjs
> > await dv.view("views/dmPanel", {current: dv.current()})
> > ```
> >
> > `BUTTON[edit-dm-notes]`
> > ## DM Notes
> > ### Hidden Details
> > The exception clause is the thematic heart of the leg: a contract that binds everyone but its author. It quietly mirrors how the World-Truth Working cheats (see the campaign bible's Endings). Never say so at the table.
> >
> > Mab would like him embarrassed. That is why her offer of passage points the party to his glade.

```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Voice in a larger window
style: default
id: pop-voice
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: voice
      label: Voice
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Goals in a larger window
style: default
id: pop-goals
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: goals
      label: Goals
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Personality in a larger window
style: default
id: pop-personality
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: personality
      label: Personality
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Ideal in a larger window
style: default
id: pop-ideal
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: ideal
      label: Ideal
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Bond in a larger window
style: default
id: pop-bond
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: bond
      label: Bond
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Flaw in a larger window
style: default
id: pop-flaw
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: flaw
      label: Flaw
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Likes in a larger window
style: default
id: pop-likes
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: likes
      label: Likes
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Dislikes in a larger window
style: default
id: pop-dislikes
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: dislikes
      label: Dislikes
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Description in a larger window
style: default
id: pop-description
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: description
      label: Description
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit History in a larger window
style: default
id: pop-history
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: history
      label: History
```
```meta-bind-button
style: primary
label: Add Relationship
id: add-relationship
hidden: true
actions:
  - type: runTemplaterFile
    templateFile: "z_Templates/Templater/Functional/Add Relationship.md"
```
```meta-bind-button
style: destructive
label: Remove Relationship
id: remove-relationship
hidden: true
actions:
  - type: runTemplaterFile
    templateFile: "z_Templates/Templater/Functional/Remove Relationship.md"
```
```meta-bind-button
label: Edit DM Notes
icon: pencil
style: default
id: edit-dm-notes
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/editSection.js
    args:
      heading: DM Notes
      prefix: "> > "
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Summary in a larger window
style: default
id: pop-summary
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: summary
      label: Summary
```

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
