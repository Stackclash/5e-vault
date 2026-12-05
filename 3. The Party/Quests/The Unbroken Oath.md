---
obsidianUIMode: preview
active:
  Midnight Covenant: false
completed:
  Midnight Covenant: false
world: "[[4. World Almanac/Worlds/Eldoria.md|Eldoria]]"
description: |-
  On arrival, Baba Lysaga's ambush and Mab's offer run as prepped. The crossing to Mechanus is the Sentinel's Glade, where a marut has stood for three hundred years over an unkept bargain between Lord Thistlewane and Wenna Ashby, a miller's daughter of Greenfall.

  Terms: Thistlewane makes the Ashby land fertile "for as long as the river runs"; Wenna dances at his court each longest night. Thistlewane wrote himself an exception — "save what the Lord of the Glade names his own" — named the fertility his own, and took it back. Wenna stopped dancing. Both sides have been unkept ever since, and the marut cannot leave until the bargain is fulfilled or voided by its parties.

  Three ways to settle it:
  1. **Fulfil.** The bargain lets "her or one who carries her name" dance. Someone takes the Ashby name and dances on the longest night (fey law decides when that is). Mab's price of a name is a dangerous way to get one.
  2. **Void.** Both parties must agree. Wenna is dead; her heir could, if one can be found (the Ashby line may survive in Greenfall). Thistlewane will agree only if refusing costs him more face than agreeing: exposed before the court, or pressed by Mab.
  3. **Exact wording.** The exception binds only what he "names his own." Reading the stone closely shows something he cannot name his own without breaking another clause. Arcana or a fey-law reading (*The Arithmetic of Debts* gives advantage).

  When it is settled, the marut turns and walks home, and the Well opens in its wake.
steps:
  - text: Survive Baba Lysaga's trap and hear Mab's offer.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: Find the Sentinel's Glade, through Mab, local talk of the iron sentinel, or the Well's ripples.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: Read the bargain on the standing stone and meet Lord Thistlewane.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: "Settle the bargain: fulfil it, void it, or turn its exact wording."
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
  - text: Follow the marut home and cross into Mechanus.
    completed:
      Midnight Covenant: false
    status: planned
    outcome: ""
npcs:
  - name: "[[4. World Almanac/NPCs/Baba Lysaga (COS).md|Baba Lysaga (COS)]]"
    description: Ambushes the party in the guise of a fey bargain-broker.
  - name: "[[4. World Almanac/NPCs/Mab.md|Mab]]"
    description: Arrives after the ambush to settle a bargain struck in her name; her passage points to the glade.
  - name: "[[4. World Almanac/NPCs/Lord Thistlewane.md|Lord Thistlewane]]"
    description: The fey lord bound by the old bargain.
  - name: "[[4. World Almanac/NPCs/Martin Thricefold.md|Martin Thricefold]]"
    description: Optional companion (fray 2–3); the subject of Mab's second bargain, with his coin.
tags:
  - quest
kind: quest
parent: "[[3. The Party/Quests/The Well of Many Worlds.md|The Well of Many Worlds]]"
gist: "Leg 2: in the Feywild, survive Lysaga's trap and Mab's offer, then settle Lord Thistlewane's three-century bargain so the marut walks home to Mechanus."
summary: ""
revealed:
  Midnight Covenant: false
facts: []
giver: ""
locations:
  - "[[4. World Almanac/Planes/Feywild.md|Feywild]]"
  - "[[4. World Almanac/Places of Interest/The Sentinel's Glade.md|The Sentinel's Glade]]"
items:
  - "[[4. World Almanac/Items/The Splitmask Coin.md|The Splitmask Coin]]"
factions:
  - "[[4. World Almanac/Factions/Gloaming Court.md|Gloaming Court]]"
pcs: []
stakes: Without settling the bargain there is no thread to Mechanus. Fighting the marut (CR 25) is a mistake, not a route.
reward: Passage to Mechanus; possibly Mab's goodwill at Thistlewane's expense.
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
> > ### The theme, kept quiet
> > A contract that binds everyone but its author is exactly how the World-Truth Working cheats (the campaign bible, Endings). The party learns how a rigged clause works here before they learn Vecna is using one. Never draw the line for them.
> >
> > ### Encounter brief — the marut
> > ```
> > Purpose: warning
> > Site: [[The Sentinel's Glade]]
> > Feel: a wall; it should be obvious this is not a fight
> > Constraints: the marut acts only to enforce the bargain; it ignores anyone who does not break a term
> > Payload: the bargain's terms on the stone; the way to Mechanus once it walks
> > ```
> >
> > ### Depends on
> > Scene 2 of the 2026-08-22 prep (Lysaga, Mab). [[Baba Lysaga (COS)]]'s facts on her bargain with Mab. Ashby's Field in [[Where the Sea Comes Through]].
> >
> > ### Martin's pull and Mab's second bargain (optional)
> > Fray 2–3 here. Martin speaks in alternating faces: one sentence true, the next a lie. Fey find him fascinating: a mortal mind with a god inside it.
> >
> > Separate from her collection on Lysaga's bargain, [[Mab]] offers a second bargain: safe passage, or an answer the party needs, for **Martin** or for **the coin**.
> > - **Martin:** he becomes the Gloaming Court's oracle. His fray stops rising there; he is lost to the party.
> > - **The coin:** Mab gains a line to Vargrim; the party loses the dowsing, and Martin's fray falls without it.
> >
> > Either way the [[Gloaming Court]] gains leverage over a god, and that comes back later. The seam here is a glade with one shadow too many.
> >
> > ## Plan Changelog
> > - 2026-12-05: Optional Martin beat added: off the Material he frays and his coin dowses toward Lygarheim; following it is the players' choice (DM).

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
