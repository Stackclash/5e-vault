---
obsidianUIMode: preview
statblock: inline
location: "[[4. World Almanac/Settlements/Bruokdon.md|Bruokdon]]"
condition: healthy
gist: Mad, drunken half-elf historian and the Trickster God's agent; unreliable but sometimes lucid. Protects Roark, tracks Vecna's erasure; met HfV S5. Off the Material he frays, and his coin dowses toward Lygarheim.
summary: A cloaked old man the party found poring over the Umbral Athenaeum's books behind an illusion, later freed from the kidnappers who took him. Roark had heard he might know where his father is. He is a rambling, half-mad drunk, though now and then he speaks with startling clarity.
revealed:
  Midnight Covenant: true
reveal: {}
facts:
  - text: Martin Thricefold is a follower of the god who is Roark's father.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/The Hunt for Vecna/S5 The Freeing of Martin Thricefold.md|S5 The Freeing of Martin Thricefold]]"
  - text: Martin's madness comes from what he learned studying the gods, especially the Trickster God.
    learned: {}
  - text: Off the Material Plane, Martin's madness deepens the longer he stays and the nearer he comes to Lygarheim.
    learned: {}
  - text: Off the Material Plane, Martin's two-faced coin turns to point toward Lygarheim, the Trickster God's realm.
    learned: {}
  - text: Only Vargrim, in Lygarheim, can heal the lasting scars on Martin's mind.
    learned: {}
    rumor: false
images:
  - z_Assets/NPCs/Martin Thricefold.png
relationships:
  - target: "[[3. The Party/Players/Roark Battleborn.md|Roark Battleborn]]"
    type: ally
    note: protects him until his lineage matters
  - target: "[[4. World Almanac/Deities/The Trickster God.md|The Trickster God]]"
    type: worships
    note: acts as the god's indirect agent
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/The Hunt for Vecna/S5 The Freeing of Martin Thricefold.md|S5 The Freeing of Martin Thricefold]]"
tags:
  - npc
aliases: []
pronounced:
race: "[[5. Mechanics/Races/Half Elf.md|Half Elf]]"
gender: male
age: 62
alignment: Chaotic Good
occupation: []
personality: Rambling, paranoid, and half-mad. He answers in riddles or nonsense, laughs at jokes no one else hears, and lurches from slurred despair to sudden, piercing clarity. When he is lucid his knowledge is sound and worth trusting, but no one, Martin included, can tell when that will be.
ideal: Truth must never become rigid. The world needs uncertainty, trickery, and mystery to remain free.
bond: Devoted to Roark’s father and believes protecting Roark is part of a divine task given to him years ago.
flaw: Decades spent studying the gods, the Trickster God above all, have worn his mind down. Drink is the only thing that quiets what he has learned. His paranoia makes him distrust institutions and anyone who tries to help.
goals: Discover why knowledge about Vecna is changing, Protect Roark until the truth of his lineage matters,Preserve forbidden knowledge before it disappears
likes: riddles and wordplay, hidden doors, forgotten libraries, clever lies
dislikes: authoritarian institutions, rigid rules, divination magic used for surveillance
party_relationships:
  Midnight Covenant: Ally
description: |-
  A gaunt half-elf with wild, prematurely silver hair, a scruff of silver stubble, and deep lines around bloodshot, red-rimmed eyes. His cloak is worn and patched in many places, stained with wine as well as ink, and he smells of cheap spirits. Ink stains mark his fingertips and the cuffs of his sleeves, small scraps of parchment poke from nearly every pocket of his cloak, and a battered flask is never out of reach.

  Around his neck hangs a simple bronze coin engraved with the laughing mask of Roark’s father — a face split in two: one smiling, one grimacing. Martin constantly flips the coin across his knuckles, muttering to no one in particular.

  His eyes dart and will not settle, flicking across shelves, shadows, and doorways as if expecting someone to arrive at any moment — until, without warning, they fix on a listener with unnerving lucidity.

  Several small scars on his hands suggest past encounters with magical traps or wards.
history: |-
  Martin was once a respected historian of divine conflicts who lectured at several magical academies across the continent. His career collapsed when he began publicly claiming that references to Vecna across ancient texts were inconsistent and being altered.

  Most scholars dismissed him as obsessive or unstable.

  Years ago, however, Martin received a dream from the Trickster God — Roark’s father. In the dream, a voice told him that if the Whispered One ever escaped his prison, the first sign would not be destruction or undead armies.

  It would be the corruption of knowledge itself.

  From that day forward, Martin quietly cataloged every reference to Vecna he could find across the world’s archives.

  After the magical surge in Barovia, he began noticing the changes he feared most: books that once described Vecna as history were now describing him as myth.

  Fearing the truth might vanish entirely, Martin infiltrated the Umbral Athenaeum to research before the knowledge disappeared forever.

  Every god he studied left a mark, but the Trickster God left the deepest. Knowledge of a deity built on contradiction and deception does not sit quietly in a mortal mind, and his thoughts have frayed around it. He drinks to dull it. Some days he is the brilliant scholar he once was; most days he is a raving drunk.
secrets: ""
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
> >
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
> > **Martin as dowsing rod.** Off the Material Plane his mind resonates with [[Lygarheim]], the realm of [[The Trickster God]] (Vargrim the Splitmask). His coin, [[The Splitmask Coin]], is the needle. The Well of Many Worlds reads him as a weak site, so its ripples drift toward him and away from the true crossing: an honest red herring, since he points at the realm, not the route. Following the pull is the players' choice, any time they are off the Material.
> >
> > **Fray (0–4).** +1 on each crossing to a new plane; +1 for each long rest off the Material. −1 for each week back on the Material.
> >
> > | Fray | Dowsing | Madness |
> > |---|---|---|
> > | 1 | The coin twitches toward seams | Sleepless, laughs at nothing |
> > | 2 | The coin points steadily; he names things he cannot know | Short-term madness effects (DMG) |
> > | 3 | He senses seams himself; the Well ripples toward him | Long-term madness; speaks in alternating true and false sentences |
> > | 4 | Strong enough to serve as a seam himself, at a terrible price | Vargrim's voice breaks through him |
> >
> > **Scars.** Each long rest he finishes at fray 3 or higher: roll a d6; on a 1–2 he gains a scar from the indefinite madness table (DMG). Lowering fray does not remove scars. Only Vargrim, in Lygarheim, removes them, at a price that falls on Roark.
> >
> > **On Mechanus.** If he fails the plane's Imposing Order save, the god's voice goes quiet: fray does not rise from that long rest, and the coin stops pointing until he is himself again.
> >
> > **If left behind.** He gives Roark the coin, which keeps a faint pull. His fray still rises with the party's crossings; [[Professor Gousse Windcaller]] reports over the sending stone that Martin raves the names of planes the party is standing in.
> >
> > **Mab.** In the Feywild she offers a second bargain for Martin or the coin; see [[The Unbroken Oath]].
> >
> > ### General Notes
> >
> > ## Plan Changelog
> > - 2026-12-05: Martin becomes a dowsing rod toward Lygarheim off the Material Plane, with a fray track; recoverable, but prolonged exposure leaves permanent scars (DM).
> > - 2026-12-05: His coin now has its own note, [[The Splitmask Coin]] (DM).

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
