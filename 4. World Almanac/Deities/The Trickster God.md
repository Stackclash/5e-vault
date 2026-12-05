---
obsidianUIMode: preview
worlds:
  - "[[4. World Almanac/Worlds/Eldoria.md|Eldoria]]"
mechanics: ""
title: "Vargrim the Splitmask"
symbol: ""
alignment: ""
domains: []
images: []
gist: "Vargrim the Splitmask, Roark Battleborn's father, bound by the gods' non-interference compact; he wants Roark as his mortal agent. Realm: Lygarheim."
summary: "The god who is Roark Battleborn's father."
revealed:
  Midnight Covenant: true
reveal: {}
facts:
  - text: The Trickster God is Roark Battleborn's father.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/The Hunt for Vecna/S6 Secrets of the Silent Ascendency.md|S6 Secrets of the Silent Ascendency]]"
    locked: true
  - text: Bound by the gods' ancient non-interference compact, the Trickster God seeks Roark Battleborn's help as his mortal agent.
    learned: {}
    locked: true
  - text: The Trickster God's name is Vargrim the Splitmask.
    learned: {}
    rumor: false
relationships:
  - target: "[[4. World Almanac/Planes/Lygarheim.md|Lygarheim]]"
    type: home
    note: his realm; no door into it opens on the Material Plane
aliases: []
tags:
  - story-deity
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
> > **Worlds** `INPUT[inlineListSuggester(optionQuery(#world)):worlds]`
> >
> > **Title** `INPUT[text:title]`
> >
> > **Symbol** `INPUT[text:symbol]`
> >
> > **Alignment** `INPUT[text:alignment]`
> >
> > **Domains** `INPUT[inlineList:domains]`
> >
> > **Mechanics** `INPUT[suggester(optionQuery("5. Mechanics/Deities")):mechanics]`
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
> > **Worshippers**
> > ```datacorejsx
> > return function View() {
> >   const here = dc.useCurrentFile()
> >   const pages = dc.useQuery(`@page and (#npc or #faction or #player) and connected(${here.$link})`)
> >   const rows = pages.flatMap(p => (p.value("relationships") ?? []).filter(r => r && typeof r === "object" && ["worships","cleric-of"].includes(r.type) && r.target?.path === here.$path).map(r => ({ p, r })))
> >   if (!rows.length) return <p>None recorded.</p>
> >   return <dc.Table rows={rows} columns={[{ id: "Who", value: x => x.p.$link }, { id: "Tie", value: x => x.r.type }, { id: "Note", value: x => x.r.note ?? "" }]} />
> > }
> > ```
>
> > [!dm] DM
> > ```dataviewjs
> > await dv.view("views/dmPanel", {current: dv.current()})
> > ```
> >
> > `BUTTON[edit-dm-notes]`
> > ## DM Notes
> > ### Vargrim and Martin
> > [[Martin Thricefold]]'s mind is so full of Vargrim that, off the Material Plane, it resonates with [[Lygarheim]] and his coin points there. It is the loophole the compact allows: Vargrim leads no one; a mortal chose to carry him. See Martin's fray track.
> >
> > ## Plan Changelog
> > - 2026-12-05: Named Vargrim the Splitmask, with his realm, Lygarheim (DM). The note's filename is unchanged.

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
