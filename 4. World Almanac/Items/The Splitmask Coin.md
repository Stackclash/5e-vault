---
obsidianUIMode: preview
base_item: ""
holder: "[[4. World Almanac/NPCs/Martin Thricefold.md|Martin Thricefold]]"
location: ""
rarity: ""
attunement: false
curse: ""
images:
  - z_Assets/Items/The Splitmask Coin.png
gist: "Martin's bronze coin with Vargrim's split laughing-and-grimacing mask; off the Material Plane it turns toward Lygarheim, and Mab will bargain for it."
summary: ""
revealed: {}
reveal: {}
facts:
  - text: Off the Material Plane, the Splitmask Coin turns on its own to point toward Lygarheim, the Trickster God's realm.
    learned: {}
  - text: Whoever holds the Splitmask Coin holds a line to the Trickster God; Mab wants it for that reason.
    learned: {}
    rumor: false
  - text: Without Martin, the coin's pull is faint; with him, his madness and the coin's pull grow together.
    learned: {}
relationships: []
aliases:
  - Martin's coin
tags:
  - story-item
---
> [!infobox]
> ```dataviewjs
> await dv.view('views/imageCarousel', {current: dv.current()})
> ```
> ```meta-bind
> INPUT[imageListSuggester(optionQuery("/"),class(hide-image)):images]
> ```

```dataviewjs
await dv.view('views/entityHeader', {current: dv.current()})
```

> [!tabs]
> ```meta-bind
> INPUT[select(class(tabbed), option(Overview), option(Player-Facing), option(Connections), option(DM)):memory^tab]
> ```
>
> > [!tab|no-t] Overview
> > **Holder** `INPUT[suggester(optionQuery(#player), optionQuery(#npc), optionQuery(#faction), optionQuery(#party)):holder]`
> >
> > **Rests at** `INPUT[suggester(optionQuery(#location)):location]`
> >
> > **Base item** `INPUT[suggester(optionQuery("5. Mechanics/Items")):base_item]`
> >
> > **Rarity** `INPUT[text:rarity]` **Attunement** `INPUT[toggle:attunement]`
> >
> > **Charges** `INPUT[number:charges.current]` of `INPUT[number:charges.max]` · recharge `INPUT[text:charges.recharge]`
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
> > **Sessions**
> > ```dataview
> > LIST FROM #session-journal WHERE contains(items, this.file.link) SORT date ASC, session_number ASC
> > ```
>
> > [!dm] DM
> > **Curse** `BUTTON[pop-curse]`
> > `INPUT[textArea:curse]`
> >
> > ```dataviewjs
> > await dv.view("views/dmPanel", {current: dv.current()})
> > ```
> >
> > `BUTTON[edit-dm-notes]`
> > ## DM Notes
> > ### What it does
> > - **The needle.** Off the Material Plane it points toward the nearest seam into [[Lygarheim]]. Its strength follows [[Martin Thricefold]]'s fray (track on his note): it twitches at fray 1 and points steadily from fray 2. Held by anyone else, or with Martin left behind, it gives a faint pull only.
> > - **On the Material** it is an ordinary bronze coin. Martin flips it across his knuckles constantly.
> > - **On Mechanus**, if Martin fails Imposing Order, it stops pointing until he is himself again.
> >
> > ### Who wants it
> > - [[Saffir of the Tenfold Tide]] covets it as a curiosity ([[The Marid's Curiosity]]).
> > - [[Mab]] offers a second bargain for it or for Martin ([[The Unbroken Oath]]). If she gets it, the [[Gloaming Court]] gains a line to Vargrim, the party loses the dowsing, and Martin's fray falls without it.
> >
> > ### If Martin stays behind
> > He gives it to Roark before the party crosses ([[Where the Sea Comes Through]]). Change `holder` when that happens in play.
> >
> > ## Plan Changelog
> > - 2026-12-05: Created (DM) from the Martin dowsing-rod tie-in; the coin was described only on Martin's note before.

```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Curse in a larger window
style: default
id: pop-curse
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: curse
      label: Curse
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
