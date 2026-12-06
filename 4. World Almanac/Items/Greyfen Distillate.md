---
obsidianUIMode: preview
base_item: ""
holder: ""
location: "[[4. World Almanac/Places of Interest/Greyfen Hollow.md|Greyfen Hollow]]"
rarity: ""
attunement: false
curse: "Volatile. After any use, and whenever the carrier takes lightning or force damage or drops to 0 hit points, roll a d6; on a 1, every vial the carrier holds detonates (4d10 force within 10 ft.; each magic item within 10 ft. goes dark until dawn unless its holder succeeds on a DC 16 Constitution save). Every use except Pull leaves a 'charge' signature the Silent Ascendency can sense."
images:
  - z_Assets/Items/Greyfen Distillate.png
gist: "Raw magic melted out of stolen items in Greyfen Hollow's pool, bottled before the pool died: volatile, versatile, and still pulling toward the rest of the charge."
summary: "A volatile distillate of raw magic, melted out of stolen items. A still vial pulls toward more of its kind."
revealed:
  Midnight Covenant: true
reveal: {}
facts:
  - text: The distillate is magic melted out of stolen items, and the Silent Ascendency measures it in 'charge'.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/The Hunt for Vecna/S16 Supplies for the Crossing.md|S16]]"
  - text: A still vial of distillate tilts toward other distillate, and the pull grows stronger as it gets closer.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/The Hunt for Vecna/S16 Supplies for the Crossing.md|S16]]"
  - text: A shock can set off every vial of distillate carried together.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/The Hunt for Vecna/S16 Supplies for the Crossing.md|S16]]"
relationships: []
aliases:
  - Distillate
  - Greyfen distillate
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
> > Created for the HfV S16 prep (DM, 2026-12-05): "volatile but versatile." What the green pool beneath [[Greyfen Hollow]] becomes after HfV S15: two glyph-stones broken in the fight left the other four carrying the load, and the strain built until the pool began to overload. [[Professor Gousse Windcaller]] works out its properties within the hour while the party saves what it can.
> >
> > ### Supply
> > Up to **6 vials**, set by the overloading-pool skill challenge in the HfV S16 prep: one vial bled off per success, until three failures break a third glyph-stone and the Reservoir blows. No more is made: the feed lines are cut. The Council impounds any surviving casks.
> >
> > ### Uses (one vial, an action)
> > | Use | Effect |
> > |---|---|
> > | **Surge** | Drink it: regain one expended spell slot of 5th level or lower, or a magic item regains 1d4 charges. |
> > | **Force** | Pour it on the [[Well Of Many Worlds]]: it opens at a weak site, or skips its 1d8-hour recharge. |
> > | **Edge** | Coat a weapon: for 1 minute, each hit ends one spell of 5th level or lower on the target. |
> > | **Burst** | Throw it (range 30 ft.): 4d10 force in a 10-ft. radius, DC 16 Dex for half. |
> > | **Pull** *(passive, not used up)* | A vial left still tilts toward other distillate: the casks already shipped, and wherever they are being gathered. Faint at a distance, stronger as they close in. |
> >
> > ### Volatility
> > See **Curse**. The d6 roll comes after every use, and when the carrier takes lightning or force damage or drops to 0 HP. Every use except Pull is a beacon to the [[Silent Ascendency]].
> >
> > ### Story
> > - **Pull** is the party's own lead toward **The Convergence** (Act I, Arc 6): the casks that left Greyfen are gathering where the Working will be cast.
> > - **Force** makes the [[The Well of Many Worlds|Well route]] faster at a price: each forced crossing leaves a signature the Ascendency can follow.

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
