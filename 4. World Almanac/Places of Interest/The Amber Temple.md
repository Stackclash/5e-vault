---
obsidianUIMode: preview
location: "[[4. World Almanac/Regions/Barovia.md|Barovia]]"
gist: "Temple where the Eternal Watch imprisoned Vecna; the party repaired the amber prison there (S19-S20). Exethanter and Kasimir remain."
summary: "A vast, dark temple carved into Mount Ghakis that drains the life of those inside. Riddle-locked amber doors hide stones holding dark entities, and deep within, a lich lies imprisoned in amber."
revealed:
  Midnight Covenant: true
reveal: {}
facts:
  - text: A wave of evil overcomes those who approach the Amber Temple, and the temple drains the life force of those inside.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/Curse of Strahd/S19 Temple of Darkness.md|S19 Temple of Darkness]]"
  - text: A lich is imprisoned in amber deep in the temple, above a damaged arcane mechanism whose portal draws in souls for it to consume.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/Curse of Strahd/S19 Temple of Darkness.md|S19 Temple of Darkness]]"
  - text: Strahd once visited the Amber Temple.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/Curse of Strahd/S20 Escape the Darkness.md|S20 Escape the Darkness]]"
  - text: The amber stones behind the temple's riddle-locked doors each hold a dark entity or force.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/Curse of Strahd/S20 Escape the Darkness.md|S20 Escape the Darkness]]"
images:
  - z_Assets/Amber Temple.png
  - Z_Assets/Locations/Maps/Amber Temple 1
pronounced:
resources:
population:
terrain:
rulers:
government:
army:
imports:
exports:
aliases:
routes: []
tags:
  - place-of-interest
  - location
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
> > id: AmberTemple 
> > lock: true  
> > recenter: true  
> > noScrollZoom: true  
> > draw: true
> > image:
> >   - [[Locations/Maps/Amber Temple 1.webp|Level 2]]
> >   - [[Locations/Maps/Amber Temple 2.webp|Level 1]]
> > bounds: [[0,0], [160.00,160.00]]
> > height: 900px  
> > width: 100%  
> > lat: 80
> > long: 80  
> > minZoom: 3 
> > maxZoom: 4
> > defaultZoom: 3 
> > zoomDelta: 0.5  
> > unit: feet  
> > scale: 2.8  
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
> > ### Plot Hooks
> >
> >
> > ### Hidden Details
> >
> >
> > ### General Notes
> > #### X17
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X17. Upper West Hall]]
> > #### X18
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X18. Hallway]]
> > #### X19
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X19. Potion Storage]]
> > #### X20
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X20. Architect's Room]]
> > #### X21
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X21. West Staircase]]
> > #### X22
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X22. Northwest Annex]]
> > #### X23
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X23. Northwest Balcony]]
> > #### X24
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X24. West Shrine]]
> > #### X25
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X25. West Archer Post]]
> > #### X26
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X26. Secret Alcove]]
> > #### X27
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X27. Lich's Lair]]
> > #### X28
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X28. Hidden Phylactery]]
> > #### X29
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X29. Secret Room]]
> > #### X30
> > > [!div | no-t clean]
> > > ![[15 Chapter 13 The Amber Temple#X30. Preserved Library]]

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
