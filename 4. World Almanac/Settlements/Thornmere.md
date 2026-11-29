---
obsidianUIMode: preview
location: "[[4. World Almanac/Regions/Greenfall.md|Greenfall]]"
gist: "Greenfall farming village on the forest edge, Eamon's home; site of Vecna's truth-magic prototype (HfV S1)."
summary: "A small Greenfall town whose villagers had been magically made to forget one of their own, Eamon Morcant, until the party broke the rune buried beneath his home."
revealed:
  Midnight Covenant: true
reveal: {}
facts:
  - text: Thornmere was only a small-scale prototype of Vecna's truth-magic, not the Working itself.
    learned: {}
    locked: true
  - text: Thornmere's children knew of the party's exploits in Barovia, and intimate details about each of them.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/The Hunt for Vecna/S1 The Forgotten Man of Thornmere.md|S1 The Forgotten Man of Thornmere]]"
  - text: Breaking the rune beneath Eamon Morcant's home restored the villagers' memories.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/The Hunt for Vecna/S1 The Forgotten Man of Thornmere.md|S1 The Forgotten Man of Thornmere]]"
images:
  - z_Assets/Locations/Maps/thornmere.png
pronounced:
resources: []
population:
terrain:
rulers: []
government:
army:
imports: []
exports: []
aliases: []
tags:
  - location
  - settlement
---
> [!infobox]
> ```dataviewjs
> await dv.view('views/imageCarousel', {current: dv.current()})
> ```
> ```meta-bind
> INPUT[imageListSuggester(optionQuery("/"),class(hide-image)):images]
> ```
> ###### Overview
>  |
>  ---|---|
> **Parent** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'location'})` |
> **Population** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'population'})` |
> **Terrain** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'terrain'})` |
> **Climate** | `$=await dv.view('views/climateField', {current: dv.current()})` |
> **Resources** | `INPUT[inlineListSuggester(optionQuery("5. Mechanics/Items")):resources]` |
> ###### Politics
>  |
>  ---|---|
> **Ruler(s)** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'rulers'})` |
> **Government** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'government'})` |
> **Army** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'army'})` |
> ###### Trade
>  |
>  ---|---|
> **Wealth** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'wealth'})` |
> **Imports** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'imports'})` |
> **Exports** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'exports'})` |

```dataviewjs
await dv.view('views/entityHeader', {current: dv.current()})
```

> [!tabs]
> ```meta-bind
> INPUT[select(class(tabbed), option(At the Table), option(What’s Here), option(Player-Facing), option(Map), option(DM)):memory^tab]
> ```
>
> > [!tab|no-t] At the Table
> > **Atmosphere** `BUTTON[pop-atmosphere]`
> > `INPUT[textArea:atmosphere]`
> >
> > **Hazards** `BUTTON[pop-hazards]`
> > `INPUT[textArea:hazards]`
> >
> > **Weather**
> > ```dataviewjs
> > await dv.view('views/locationWeather', {current: dv.current()})
> > ```
> >
> > **Encounters**
> > ```dataviewjs
> > await dv.view('views/locationEncounters', {current: dv.current()})
> > ```
> >
> > **Rumor**
> > ```dataviewjs
> > await dv.view('views/rumorRoll', {current: dv.current()})
> > ```
> >
> > **Routes**
> > ```dataviewjs
> > await dv.view('views/travelTimes', {current: dv.current()})
> > ```
> > `BUTTON[addtravel]` `BUTTON[removetravel]`
>
> > [!tab|no-t] What’s Here
> > ```dataviewjs
> > await dv.view("views/locations", {current: dv.current()})
> > ```
> >
> > ```dataviewjs
> > await dv.view("views/npcsInLocation", {current: dv.current()})
> > ```
> >
> > **Factions based here**
> > ```dataview
> > LIST FROM #faction WHERE location = this.file.link OR contains(bases, this.file.link)
> > ```
> >
> > **Visits**
> > ```dataview
> > LIST FROM #session-journal WHERE contains(locations, this.file.link) SORT date ASC, session_number ASC
> > ```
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
> > [!tab|no-t] Map
> > ```leaflet   
> > id: Faerun_Map  
> > lock: true  
> > recenter: true  
> > noScrollZoom: true  
> > image: [[thornmere.png]]
> > bounds: [[0,0], [1815.07, 2805.48]]  
> > height: 900px  
> > width: 95%  
> > lat: 907.53  
> > long: 1402.74  
> > minZoom: -1.5  
> > maxZoom: 1.5  
> > defaultZoom: -1  
> > zoomDelta: 0.5  
> > unit: miles  
> > scale: 1  
> > darkMode: false  
> > ```
>
> > [!dm] DM
> > ```dataviewjs
> > await dv.view("views/dmPanel", {current: dv.current()})
> > ```
> >
> > `BUTTON[edit-dm-notes]`
> > ## DM Notes
> > ### Overview
> > Thornmere is a low-lying farming village pressed between open grasslands and the dark treeline of the Barovian forest. Its fields are orderly, its people quiet, and its boundaries carefully respected. Life here is intentionally small. The villagers survive by avoiding what lies beyond the tree line—and by pretending that history is stable if left unexamined.
> >
> > ### History
> > Thornmere was founded generations ago as a frontier farming outpost meant to supply grain and livestock to passing caravans skirting the forest road. Early settlers learned quickly that the forest was not merely dangerous but _attentive_. Entire families vanished during the first decade.
> >
> > Rather than abandon the land, the survivors adapted. Thornmere shifted inward—fewer roads, no expansion toward the woods, and strict communal rules about travel and nightfall. Old records suggest a shrine once stood near the forest edge, but its stones were dismantled after a calamity now remembered only as _the Long Harvest Night_.
> >
> > No one in Thornmere can fully recount what happened that year. They only know that remembering too closely brings unease.
> >
> > ### Plot Hooks
> >
> >
> > ### Hidden Details
> >
> >
> > ### General Notes

```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Atmosphere in a larger window
style: default
id: pop-atmosphere
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: atmosphere
      label: Atmosphere
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Hazards in a larger window
style: default
id: pop-hazards
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: hazards
      label: Hazards
```
```meta-bind-button
style: primary
label: Add Route
id: addtravel
hidden: true
actions:
  - type: runTemplaterFile
    templateFile: "z_Templates/Templater/Functional/Add Travel Distance.md"
```
```meta-bind-button
style: destructive
label: Remove Route
id: removetravel
hidden: true
actions:
  - type: runTemplaterFile
    templateFile: "z_Templates/Templater/Functional/Remove Travel Distance.md"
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
