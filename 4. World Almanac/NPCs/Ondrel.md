---
obsidianUIMode: preview
statblock: inline
location: "[[4. World Almanac/Places of Interest/The Coral Spire.md|The Coral Spire]]"
condition: healthy
gist: Coralkin scout at the Coral Spire; guides 'sky-fallen' travelers for anything new from the surface.
summary: ""
revealed: {}
reveal: {}
facts:
  - text: Ondrel will trade guidance for anything she has never seen before.
    learned: {}
  - text: Ondrel knows the singing current that leads to Saffir's Drowned Grove.
    learned: {}
relationships:
  - target: "[[4. World Almanac/NPCs/Saffir of the Tenfold Tide.md|Saffir of the Tenfold Tide]]"
    type: serves
  - target: "[[4. World Almanac/Places of Interest/The Coral Spire.md|The Coral Spire]]"
    type: works-at
images:
  - z_Assets/PlaceholderImage.png
tags:
  - npc
  - monster/cr/1-2
  - monster/size/medium
  - monster/type/humanoid
aliases: []
pronounced: ""
race: "[[5. Mechanics/Races/Triton (MPMM).md|Triton]]"
gender: female
age: null
alignment: Neutral Good
occupation:
  - Coralkin scout
appearance: Skin like polished nautilus shell, hair that drifts against the current, eyes that never blink.
voice: Asks three questions for every answer; delighted by anything she has never seen.
description: "A Coralkin scout loyal to the marid Saffir. Curious, not hostile. Will lead the party from open water to the Coral Spire (ending the pressure clock) and on to the Drowned Grove for something novel from the surface: a story, a trick, a plant."
history: ""
personality: ""
ideal: ""
bond: ""
flaw: ""
goals: Bring Saffir something he has never seen, and see it first herself.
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
> > *Reskinned [[5. Mechanics/Bestiary/Humanoid/Scout.md|Scout]] (CR 1/2): triton traits, swim speed, spear in place of the longbow so she fights at full strength underwater. A guide, not a fighter.*
> >
> > ```statblock
> > name: Ondrel
> > size: Medium
> > type: humanoid
> > subtype: triton
> > alignment: Neutral Good
> > ac: 13
> > ac_class: "[[/5. Mechanics/Items/Leather Armor.md|leather armor]]"
> > hp: 16
> > hit_dice: 3d8 + 3
> > modifier: 2
> > speed: 30 ft., swim 30 ft.
> > stats:
> >   - 11
> >   - 14
> >   - 12
> >   - 11
> >   - 13
> >   - 12
> > skillsaves:
> >   - name: "[[/5. Mechanics/Rules/Skills.md#Nature|Nature]]"
> >     desc: "+4"
> >   - name: "[[/5. Mechanics/Rules/Skills.md#Perception|Perception]]"
> >     desc: "+5"
> >   - name: "[[/5. Mechanics/Rules/Skills.md#Stealth|Stealth]]"
> >     desc: "+6"
> >   - name: "[[/5. Mechanics/Rules/Skills.md#Survival|Survival]]"
> >     desc: "+5"
> > damage_resistances: cold
> > gear:
> >   - "[[/5. Mechanics/Items/Leather Armor.md|leather armor]]"
> >   - "[[/5. Mechanics/Items/Spear.md|spear]]"
> > senses: "[[/5. Mechanics/Rules/Senses.md#Darkvision|darkvision]] 60 ft., passive Perception 15"
> > languages: Common, Primordial
> > cr: "1/2"
> > traits:
> >   - name: Amphibious
> >     desc: "Ondrel can breathe air and water."
> >   - name: Keen Hearing and Sight
> >     desc: "Ondrel has advantage on Wisdom ([[/5. Mechanics/Rules/Skills.md#Perception|Perception]]) checks that rely on hearing or sight."
> >   - name: Current-Reader
> >     desc: "Ondrel can't become lost in open water, and she knows the direction and strength of every current within 1 mile of her."
> > actions:
> >   - name: Multiattack
> >     desc: "Ondrel makes two Spear attacks."
> >   - name: Spear
> >     desc: "*Melee or Ranged Weapon Attack:* +4 to hit, reach 5 ft. or range 20/60 ft., one target. *Hit:* 5 (1d6 + 2) piercing damage."
> >   - name: Control Water (1/Day)
> >     desc: "Ondrel casts [[/5. Mechanics/Spells/Fog Cloud.md|fog cloud]], [[/5. Mechanics/Spells/Gust Of Wind.md|gust of wind]], or [[/5. Mechanics/Spells/Wall Of Water (XGE).md|wall of water]] (spell save DC 11), using Charisma as the spellcasting ability."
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
> > She is one of the three ways to the Drowned Grove. She also knows Saffir keeps a living surface man in a bubble beside a wreck, and thinks it is the most wonderful thing in the sea.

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
