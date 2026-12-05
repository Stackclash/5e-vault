---
obsidianUIMode: preview
images:
  - z_Assets/PlaceholderImage.png
pronounced: ""
gist: Outer Plane of absolute law, endless interlocking gears run by the modrons; leg 3 of the Well route and the last step before the Great Library.
summary: ""
revealed: {}
reveal: {}
facts:
  - text: On Mechanus, every blow lands with exactly its measured force.
    learned: {}
  - text: Those who rest on Mechanus risk waking with their own will bent toward its order.
    learned: {}
  - text: The modrons keep the Index, a tally of every written work, on Mechanus.
    learned: {}
relationships: []
status: ""
atmosphere: Gears the size of countries turn in perfect measure, each engaged with its neighbors in a calculation no god has fathomed; the air ticks.
hazards: "Optional (DMG): every attack and spell deals its average damage (Law of Averages). At the end of each long rest, a visitor who is not lawful neutral makes a DC 10 Wisdom save or becomes lawful neutral until a day is spent off the plane (Imposing Order)."
aliases: []
tags:
  - location
  - plane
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
> INPUT[select(class(tabbed), option(At the Table), option(What’s Here), option(Player-Facing), option(DM)):memory^tab]
> ```
>
> > [!tab|no-t] At the Table
> > **Atmosphere** `BUTTON[pop-atmosphere]`
> > `INPUT[textArea:atmosphere]`
> >
> > **Hazards** `BUTTON[pop-hazards]`
> > `INPUT[textArea:hazards]`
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
> > [!dm] DM
> > ```dataviewjs
> > await dv.view("views/dmPanel", {current: dv.current()})
> > ```
> >
> > `BUTTON[edit-dm-notes]`
> > ## DM Notes
> > ### Role in the route
> > Leg 3 of [[The Well of Many Worlds]], replacing Limbo (the party went to Limbo in HfV S15). The party arrives from [[The Sentinel's Glade]] behind the returning marut and leaves through [[The Index]], whose last slot opens onto the Great Library. Quest: [[The Missing Entry]].
> >
> > ### Why Mechanus touches the Library
> > Both are complete records with everything in its place. The Library's sample volume *On the Existence of Libraries Outside Existence* (2026-08-22 prep) ends with the footnote "see also: here."
> >
> > ### Running it
> > Imposing Order is the clock: it pushes the party not to rest here. Law of Averages keeps fights tidy and is worth announcing.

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
