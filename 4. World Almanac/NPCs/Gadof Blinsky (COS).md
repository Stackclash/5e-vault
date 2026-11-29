---
obsidianUIMode: preview
statblock: inline
tags:
  - npc
  - compendium/src/5e/cos
  - monster/cr/0
  - monster/size/medium
  - monster/type/humanoid/human
condition: healthy
images:
  - 4. World Almanac/NPCs/img/gadof-blinsky.webp
aliases:
  - Gadof Blinsky
alignment: Chaotic Good
description: >-
  Gadof Blinsky is Vallaki's beleaguered toymaker, a heavyset man who calls
  himself "a wizard of tiny wonders" and dresses the part in a moth-eaten
  jester's cap. His shop sells cheerful trinkets alongside disturbingly morbid
  ones, and business has all but dried up.
history: >-
  Blinsky considers himself a student of the legendary inventor Fritz von Weerg, and has spent years perfecting his craft in a shop most of Vallaki now avoids — his fondness for macabre playthings unsettles as many customers as it charms. For six months only one paying customer crossed his threshold: a foreign traveler named [[Rictavio (COS)|Rictavio]], who bought a stuffed Vistana doll and, sensing the toymaker's loneliness, gave him a pet monkey named [[Piccolo (COS)|Piccolo]]. Overjoyed, Blinsky has been training Piccolo to fetch stock from high shelves and dressed him in a tailored ballerina tutu.

  Behind his cheerful patter lies a darker secret: for months, [[Izek Strazni (COS)|Izek Strazni]] — the burgomaster's fire-armed henchman — has forced Blinsky to craft an increasingly lifelike doll of a woman he's never met every month, threatening to burn down the shop if he refuses. Izek pays nothing for the dolls and has never told Blinsky who they're modeled after; Blinsky quietly obeys out of fear, never suspecting the cruelty behind the commission. The burgomaster, [[Baron Vargas Vallakovich (COS)|Baron Vargas Vallakovich]], keeps him afloat with a small monthly stipend for festival decorations, and Blinsky, ever hopeful, believes that if he can just make enough people smile — starting with Barovia's children — the town's suffering might finally lift.


  The commission has since ended: once Izek began working with the party and learned that Ireena, the woman in the dolls, is his long-lost sister, he stopped having them made.
relationships:
  - target: "[[4. World Almanac/NPCs/Izek Strazni (COS).md|Izek Strazni]]"
    type: client
    note: formerly forced to carve dolls of Ireena
  - target: "[[4. World Almanac/Shops/Blinsky Toys.md|Blinsky Toys]]"
    type: works-at
  - target: "[[4. World Almanac/NPCs/Rictavio (COS).md|Rictavio]]"
    type: client
  - target: "[[4. World Almanac/NPCs/Baron Vargas Vallakovich (COS).md|Baron Vargas Vallakovich]]"
    type: patron
    note: monthly stipend for festival toys
party_relationships:
  Midnight Covenant: Ally
location: '[[4. World Almanac/Shops/Blinsky Toys.md|Blinsky Toys]]'
gist: "Vallaki's lonely, eccentric toymaker at Blinsky Toys; upgraded Nyxia and gave the party Eyes of Minute Seeing (S12)."
summary: "A Vallaki tinkerer who upgraded Nyxia with Docent qualities and gave the party his Eyes of Minute Seeing."
revealed:
  Midnight Covenant: true
reveal: {}
facts: []
pronounced: GAD-off BLIN-skee
race: '[[5. Mechanics/Races/Human.md|Human]]'
gender: male
age: 54
occupation:
  - Toymaker
personality: >-
  Eccentric, lonely, desperate for approval; hides real fear behind a sing-song
  showman's patter
ideal: 'Everyone deserves a little joy, even in a place like this.'
bond: >-
  Piccolo, the monkey companion Rictavio gave him, is the only real friend he
  has left.
flaw: >-
  His fixation on eerie, morbid toys drives away the very customers he's
  desperate to please.
goals: >-
  To find happiness for the children of Barovia (and himself) through his toys,
  and to recover Fritz von Weerg's lost clockwork masterpiece from Castle
  Ravenloft.
likes: >-
  Cheerful company, Piccolo, praise for his craftsmanship, stories about the
  legendary toymaker Fritz von Weerg
dislikes: 'Being laughed at, empty shelves, silence in the shop'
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
> > ```statblock
> > "name": "Gadof Blinsky (COS)"
> > "size": "Medium"
> > "type": "humanoid"
> > "subtype": "human"
> > "alignment": "Chaotic Good"
> > "ac": !!int "10"
> > "hp": !!int "4"
> > "hit_dice": "1d8"
> > "modifier": !!int "0"
> > "stats":
> >   - !!int "10"
> >   - !!int "10"
> >   - !!int "10"
> >   - !!int "10"
> >   - !!int "10"
> >   - !!int "10"
> > "speed": "30 ft."
> > "gear":
> >   - "[[/5. Mechanics/Items/Club.md|club]]"
> > "senses": "passive Perception 10"
> > "languages": "any one language (usually Common)"
> > "cr": "0"
> > "actions":
> >   - "desc": "*Melee Weapon Attack:* +2 to hit, reach 5 ft., one target. *Hit:* 2 (1d4)\
> >       \ bludgeoning damage."
> >     "name": "Club"
> > "source":
> >   - "CoS"
> > "image": "/4. World Almanac/NPCs/token/gadof-blinsky-cos.webp"
> > ```
>
> > [!dm] DM
> > ```dataviewjs
> > await dv.view("views/dmPanel", {current: dv.current()})
> > ```
> >
> > `BUTTON[edit-dm-notes]`
> > ## DM Notes
> > ### Plot Hooks
> >
> >
> > ### Hidden Details
> >
> >
> > ### General Notes
> >
> > #### Source
> > *Source: Curse of Strahd p. 118*
> >
> > TBD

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
