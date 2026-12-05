---
obsidianUIMode: preview
active:
  Midnight Covenant: false
completed:
  Midnight Covenant: false
world: "[[4. World Almanac/Worlds/Eldoria.md|Eldoria]]"
description: |-
  Hunt Stage 3. [[Professor Gousse Windcaller]] gives the party the Well of Many Worlds, the rule for using it, and the survey he found the rule in, then stays in Bruokdon to study the green pool from Greyfen Hollow. He does not give them a route. The Well opens only where a site already resonates with another plane, and from inside a plane it reaches only what that plane touches. The party knows the destination: the Great Library's door lies in Mechanus. They find each crossing themselves.

  Route: Material Plane (the Wreckwater Coast) → Plane of Water (the Drowned Grove) → Feywild (the Sentinel's Glade) → Mechanus (the Index) → the Great Library. Each plane has its own small quest, and each quest's payoff is the way to the next crossing.

  Unresolved from the Curse of Strahd arc: [[Baba Lysaga (COS)|Baba Lysaga]] has not forgiven the party for Strahd's death or the theft of her hut's animating gem, and waits for them the moment they enter fey territory.
steps:
  - text: "**Leg 0, the Material Plane.** Gousse gives the rule and his survey; the party finds the Wreckwater Coast and crosses — [[Where the Sea Comes Through]]"
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: "**Leg 1, the Plane of Water.** Reach the Coral Spire, earn the marid Saffir's Drowned Grove, decide Hollis Varre's fate, cross — [[The Marid's Curiosity]]"
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: "**Leg 2, the Feywild.** Lysaga's trap and Mab's offer; settle Lord Thistlewane's old bargain so the marut walks home, and follow it — [[The Unbroken Oath]]"
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: "**Leg 3, Mechanus.** Unfreeze the Index, where the Ascendency cut out an entry, and open its last slot — [[The Missing Entry]]"
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: "**Arrival at the Great Library.** Scene 4 of the 2026-08-22 prep as written: the Nothics, the Servitor, the Eternal Watch founding text, the warning that someone came first."
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
npcs:
  - name: "[[4. World Almanac/NPCs/Professor Gousse Windcaller.md|Professor Gousse Windcaller]]"
    description: Gives the Well, the rule, and his survey; stays in Bruokdon to study the green pool.
  - name: "[[4. World Almanac/NPCs/Baba Lysaga (COS).md|Baba Lysaga (COS)]]"
    description: Ambushes the party in the Feywild, disguised as a fey bargain-broker, in revenge for Strahd's death.
  - name: "[[4. World Almanac/NPCs/Mab.md|Mab]]"
    description: Ruler of the Gloaming Court; arrives once Lysaga flees to collect on the bargain that made the ambush possible.
  - name: "[[4. World Almanac/NPCs/Martin Thricefold.md|Martin Thricefold]]"
    description: Optional companion; off the Material he frays and his coin dowses toward Lygarheim, the Trickster God's realm.
tags:
  - quest
kind: arc
parent: "[[3. The Party/Quests/Act I - The World-Truth Working.md|Act I - The World-Truth Working]]"
gist: "Gousse's Well route to the Great Library: the party finds each resonant crossing themselves, through the Plane of Water, the Feywild, and Mechanus."
summary: ""
revealed:
  Midnight Covenant: false
facts: []
giver: "[[4. World Almanac/NPCs/Professor Gousse Windcaller.md|Professor Gousse Windcaller]]"
locations:
  - "[[4. World Almanac/Places of Interest/Wreckwater Coast.md|Wreckwater Coast]]"
  - "[[4. World Almanac/Planes/Plane of Water.md|Plane of Water]]"
  - "[[4. World Almanac/Planes/Feywild.md|Feywild]]"
  - "[[4. World Almanac/Planes/Mechanus.md|Mechanus]]"
items:
  - "[[4. World Almanac/Items/The Splitmask Coin.md|The Splitmask Coin]]"
factions:
  - "[[4. World Almanac/Factions/Silent Ascendency.md|Silent Ascendency]]"
  - "[[4. World Almanac/Factions/Gloaming Court.md|Gloaming Court]]"
pcs: []
stakes: The Silent Ascendency reaches the Library first and takes or erases what it holds; its clock step 4 moves the Library operation forward.
reward: ""
deadline: ""
---
> [!infobox]
> ```dataviewjs
> await dv.view('views/imageCarousel', {current: dv.current()})
> ```
> ```meta-bind
> INPUT[imageListSuggester(optionQuery("/"),class(hide-image)):images]
> ```
> ###### Hook
>  |
>  ---|---|
> **Kind** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'kind'})` |
> **Arc** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'parent'})` |
> **Giver** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'giver'})` |
> **Reward** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'reward'})` |

```dataviewjs
await dv.view('views/entityHeader', {current: dv.current()})
```

> [!tabs]
> ```meta-bind
> INPUT[select(class(tabbed), option(Steps), option(NPCs & Links), option(Description), option(Player-Facing), option(DM)):memory^tab]
> ```
>
> > [!tab|no-t] Steps
> > ```datacorejsx
> > const { QuestSteps } = await dc.require("z_Scripts/Datacore/QuestSteps.tsx")
> > return function View() { return <QuestSteps /> }
> > ```
>
> > [!tab|no-t] NPCs & Links
> > **Giver** `INPUT[suggester(optionQuery(#npc), optionQuery(#faction)):giver]`
> >
> > **Locations** `INPUT[inlineListSuggester(optionQuery(#location)):locations]`
> >
> > **Items** `INPUT[inlineListSuggester(optionQuery(#story-item), optionQuery("5. Mechanics/Items")):items]`
> >
> > **Factions** `INPUT[inlineListSuggester(optionQuery(#faction)):factions]`
> >
> > **PCs** `INPUT[inlineListSuggester(optionQuery(#player)):pcs]`
> >
> > **Sessions**
> > ```dataview
> > LIST FROM #session-journal WHERE contains(quests, this.file.link) SORT date ASC, session_number ASC
> > ```
>
> > [!tab|no-t] Description
> > **Description** `BUTTON[pop-description]`
> > `INPUT[textArea:description]`
> >
> > **Stakes** `BUTTON[pop-stakes]`
> > `INPUT[textArea:stakes]`
> >
> > **Reward** `INPUT[text:reward]`
> >
> > **Deadline** `INPUT[text:deadline]`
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
> > [!dm] DM
> > ```dataviewjs
> > await dv.view("views/dmPanel", {current: dv.current()})
> > ```
> >
> > `BUTTON[edit-dm-notes]`
> > ## DM Notes
> > ### Quest Hooks
> > - Gousse needs records the Great Library holds to understand Vecna's Metaphysical Truth and what "becoming the Truth of Ending" actually requires.
> > - Baba Lysaga's unresolved vendetta from the Curse of Strahd arc.
> >
> > ### The Well's response (DM-side rule)
> > Laid flat at a site, the black cloth reads the resonance:
> > - **Quiet site:** it lies flat.
> > - **Weak site:** the weave ripples and gives off something of the plane (salt, birdsong, a ticking). The ripples drift toward the stronger source.
> > - **Strong site:** the portal opens.
> >
> > Only an opened portal starts the Well's 1d8-hour recharge. A miss costs travel time, not a use, and still points a direction.
> >
> > ### Guidance layers
> > 1. The Well's response, above.
> > 2. Gousse's survey, which teaches the method: a place's reputation is the evidence.
> > 3. Each plane's quest, whose payoff is local knowledge of the next crossing. Every crossing has three ways to find it.
> > 4. Backstop: a sending stone left with Gousse (the pair from the Cinderworks, HfV S11), one question a day across planes.
> > 5. Counter-pull: [[Martin Thricefold]], if he comes. Off the Material his coin and the Well's ripples drift toward [[Lygarheim]], not the next crossing. True, and misleading. Following it is the players' choice, any time they are off the Material; it costs time against the Ascendency's clock.
> >
> > ### Why the chain
> > Material sites are faint except the Wreckwater Coast. Strong threads run between planes: the sea touches a sunken fey grove; fey law touches Mechanus's law through the marut; Mechanus's complete record touches the Library, a complete record outside every plane.
> >
> > ### Open
> > - Getting home from the Library. One answer: [[Lygarheim]], whose god can open a door to anywhere.
> > - Who wrote the red-ink notes in Gousse's survey.
> > - What the Ascendency cut from the Index (answered in the Library).
> >
> > ### Source material
> > The 2026-08-22 prep, Path A: Scenes 1 (Plane of Water), 2 (Feywild), and 4 (Great Library) are reused. Scene 3 (Limbo) and Gousse's three-site speech are void.
> >
> > ## Plan Changelog
> > - 2026-11-28: The party has already been to Limbo (HfV S15), and Redgrave reshaped it by will after Gond answered him. The Limbo leg of the route needs rethinking; the route itself is unchanged until the DM decides.
> > - 2026-12-05: Limbo leg removed and replaced by Mechanus (DM decision) — the party has already been to Limbo. Resolves the 2026-11-28 item.
> > - 2026-12-05: Gousse no longer names the sites; he gives the rule and his survey, and the party finds each crossing, with the Well's response, three clues per crossing, and a sending-stone backstop as guidance (DM).
> > - 2026-12-05: Converted to `kind: arc` with four child quests, one per leg: Where the Sea Comes Through, The Marid's Curiosity, The Unbroken Oath, The Missing Entry (DM).
> > - 2026-12-05: The Feywild crossing is now the Sentinel's Glade (the marut's bargain); the Plane of Water crossing is now the Drowned Grove, not the Coral Spire (DM).
> > - 2026-12-05: [[Greyfen Distillate]] added (DM): its Force use opens the Well at a weak site or skips its recharge, and leaves a signature the Ascendency can follow. A shortcut, not a replacement for finding the crossings.
> > - 2026-12-05: Roark tie-in (DM): Martin can come along as a dowsing rod toward Lygarheim, the realm of Vargrim the Splitmask (the Trickster God); following the pull is the players' choice off the Material; his madness is recoverable but prolonged exposure scars; Mab offers a second bargain for Martin or the coin.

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
tooltip: Edit Stakes in a larger window
style: default
id: pop-stakes
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: stakes
      label: Stakes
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
