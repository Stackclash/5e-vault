---
obsidianUIMode: preview
location: "[[4. World Almanac/Planes/Mechanus.md|Mechanus]]"
gist: Modron gear-hall that tallies every written work; one entry has been cut out and it has frozen. Its last slot is the Great Library door (leg 3 exit).
summary: ""
revealed: {}
reveal: {}
facts:
  - text: The Index keeps a brass plate for every written work.
    learned: {}
  - text: An entry in the Index has been cut out, and the hall has frozen around the gap.
    learned: {}
  - text: The last slot in the Index points to a place outside every plane.
    learned: {}
  - text: A robed figure whose face no modron recorded correctly was the last visitor before the Index froze.
    learned: {}
    rumor: false
images:
  - z_Assets/PlaceholderImage.png
pronounced: ""
resources: []
population: null
terrain: gear-hall of record
rulers: []
government: null
army: null
imports: []
exports: []
status: wary
atmosphere: Shelves of brass plates turning on endless gears, every plate stamped with a title, and somewhere a single empty slot that makes the whole hall stutter.
hazards: Modron squads in error-lock attack anything out of place.
routes: []
relationships: []
aliases: []
tags:
  - location
  - place-of-interest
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
> > id: TheIndex
> > image: [[z_Assets/PlaceholderImage.png]]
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
> > lock: true
> > recenter: true
> > noScrollZoom: true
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
> > The modrons' tally of every written work. Its final slot points outside the cosmos, and that slot is the Great Library's door. Quest: [[The Missing Entry]].
> >
> > ### The freeze
> > An entry was cut out. The modrons cannot act on an inconsistency, so the Index has stopped, and squads in error-lock ("rogue" modrons) treat anything out of place as the fault. Only a creature not bound by law can enter a ruling that lets the Index run again.
> >
> > ### What was cut
> > Deliberately open. The gap marks the place; the Great Library answers what was there.
> >
> > ### Finding it (three clues)
> > 1. The marut, who knows where contracts are filed.
> > 2. [[Quintal]], a pentadrone auditor.
> > 3. The Well's ripples.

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
