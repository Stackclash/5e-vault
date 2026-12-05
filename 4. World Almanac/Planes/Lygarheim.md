---
obsidianUIMode: preview
images:
  - z_Assets/PlaceholderImage.png
pronounced: "LIG-ar-hime"
gist: "Vargrim the Splitmask's realm, a mead-hall behind every plane; its doors open on seams where something is not what it seems, never on the Material. Martin's coin points here."
summary: ""
revealed: {}
reveal: {}
facts:
  - text: Lygarheim is the realm of the Trickster God, Vargrim the Splitmask.
    learned: {}
  - text: A door into Lygarheim opens wherever something on a plane is not what it seems, but never on the Material Plane.
    learned: {}
  - text: Vargrim can open a door out of Lygarheim to any place, the Material Plane included.
    learned: {}
    rumor: false
  - text: In Lygarheim, Vargrim can speak and bargain freely, but he still cannot act against Vecna himself.
    learned: {}
    rumor: false
relationships: []
status: ""
atmosphere: "A mead-hall too long to see the end of, its roof shingled with shields turned face-inward, its long fires burning cold. Every bench is full, every guest is lying, and the laughter arrives a heartbeat before anyone laughs."
hazards: "Truth runs backwards: Wisdom (Insight) checks to detect a lie have disadvantage, and a creature that tells a deliberate lie has advantage on its next Charisma check. A visitor who wanders the hall without Vargrim's leave makes a DC 15 Wisdom save each hour or forgets one true thing until the end of its next long rest."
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
> > ### What it is
> > The realm of [[The Trickster God]], Vargrim the Splitmask, Roark's father. It stands behind every plane and belongs to none. The non-interference compact keeps its doors shut on the Material Plane: Vargrim may not reach into the mortal world, though he may let mortals walk out of his hall into it.
> >
> > ### Getting in
> > Following the pull is always the players' choice, at any time they are off the Material Plane. [[Martin Thricefold]]'s two-faced coin points toward the nearest seam once his fray reaches 1 (track on his note). A seam is a lie in the landscape: a current that runs uphill in the Plane of Water, a fey glade with one shadow too many, a gear on Mechanus that turns backwards. Martin's resonance and the seam's add together, so the Well of Many Worlds opens there as on any strong site. Without Martin, the coin alone gives a faint pull.
> >
> > ### What following costs
> > Time off the route. Each detour moves the [[Silent Ascendency]]'s Library operation forward (its clock step 4; the stakes of [[The Well of Many Worlds]]).
> >
> > ### What it pays
> > - **Martin restored.** Vargrim can lower Martin's fray to 0 and remove his scars. The price falls on Roark: a favor owed, a task, or a truth Roark must carry. Pick what lands at the table.
> > - **The offer.** Vargrim asks Roark to be his hands in the mortal world, and explains the compact that binds him (a locked fact on the god's note, not yet learned).
> > - **A door home.** Vargrim can open a door out to anywhere, so Lygarheim answers "getting home from the Library" if the party takes it.
> >
> > ### Running it
> > Vargrim is a host, not a combatant. Everything he says is true when it is phrased as a lie, and every promise has a second face. He never lies about the compact.
> >
> > ## Plan Changelog
> > - 2026-12-05: Created (DM). Roark's father named Vargrim the Splitmask; his realm is reachable from any plane but the Material, by following Martin's pull, at the players' choice.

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
