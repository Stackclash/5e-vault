<%*
let templateError = false
try {
  const path = require('path')
  const dataview = app.plugins.getPlugin('dataview')
  const modalForm = app.plugins.getPlugin('modalforms')

  if (tp.config.run_mode !== 0) {
    throw new Error('This template can only be used to create new files.')
  }

  if (!modalForm || !modalForm.api) {
    throw new Error('Modal Forms plugin is not available')
  }

  if (!dataview || !dataview.api) {
    throw new Error('Dataview plugin is not available')
  }
  
  const config = dataview.api.page('Configuration')

  if (!config || !config.locations || !config.locations.parties) {
    throw new Error('Configuration for file locations is not set up correctly')
  }

  const result = await modalForm.api.openForm({
    title: 'Adventuring Party',
    fields: [
      {
        name: 'party',
        label: 'Party Name',
        description: 'What is the name of the party?',
        isRequired: true,
        input: {
          type: 'text'
        }
      }
    ]
  })
  const { party: title } = result.getData()

  await tp.file.move(path.join(config.locations.parties, title))
} catch (e) {
  templateError = e.message
  console.error(e)
  new tp.obsidian.Notice(e.message, 5000)
}
-%>
<%* if (!templateError) { -%>
---
obsidianUIMode: preview
hours_per_day: 8
exhaustion_level: 0
movement: walking
speed: normal
travel_multiplier: 1
travel_speed: 30.001
encumbered: false
horseshoes_of_speed: false
travel_hours_per_day: 8
travel_bonus: 0
var_mins: 60
travel_calc: 19.999333355554814
travel_distance: 12
danger_level: 3
familiar_route: true
party_members: 6
lifestyle_cost_sp: 10
include_meals: true
coach_cost: 2
coach_cost_per_mile: 100
messenger_cost_per_mile: 5
ship_cost_per_mile: 5
tags:
  - party
funds: {cp: 0, sp: 0, ep: 0, gp: 0, pp: 0}
site_slug: ""
summary: ""
---
> [!infobox]
> ###### Summary (player-safe)
> `INPUT[textArea:summary]`
> ###### Site
>  |
>  ---|---|
> **Site slug** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'site_slug'})` |
> ###### Travel
>  |
>  ---|---|
> **Party Location** | `$= await dv.view('partyLocation', { current: dv.current() })` |
> **Method** | `INPUT[inlineSelect(class(mb-35), option(30.001, Walking), option(50.001, Camel), option(40.001, Donkey), option(40.002, Mule), option(40.003, Draft Horse), option(40.004, Elephant), option(40.005, Mastiff), option(40.006, Moorbounder), option(40.007, Pony), option(40.008, Rhinoceros), option(60.001, Riding Horse), option(40.009, Saber-Toothed Tiger), option(60.002, Warhorse), option(20.001, Griffon [walking]), option(80.001, Griffon [flying]), option(40.010, Hippogriff [walking]), option(60.003, Hippogriff [flying]), option(60.004, Pegasus [walking]), option(90.001, Pegasus [flying]), option(20.002, Peryton [walking]), option(60.005, Peryton [flyingg]), option(50.002, Unicorn), option(60.006, Peryton [flying]), option(50.003, Unicorn), option(50.004, Broom of Flying), option(30.002, Broom of Flying [over  200 lbs]), option(80.002, Carpet of Flying [3ft x 5ft]), option(60.007, Carpet of Flying [4ft x 6ft]), option(40.011, Carpet of Flying [5ft x 7ft]), option(30.003, Carpet of Flying [6ft x 9ft]), option(300.001, Wind Walk), option(50.005, Cauldron of Flying), option(30.004, Cart pulled by Horses), option(30.005, Cart pulled by PCs), option(40.012, PHB Galley), option(10.001, PHB Keelboat), option(30.006, PHB Longship), option(15.001, PHB Rowboat), option(20.003, PHB Sailing Ship), option(25.001, PHB Warship), option(50.006, GOS Sailing Ship), option(45.001, Aquisions Inc Battle Balloon), option(15.003, Aquisions Inc Mechanical Beholder), option(200.001, Ebberon Lyrandar Airship), option(100.001, Ebberon Lyrandar Galleon), option(300.002, Ebberon Orien Lightning Rail)):travel_speed]` |
> **Speed** | `INPUT[inlineSelect(class(mb-35), option(1, Normal Pace), option(1.333333, Slow Pace), option(0.666667, Fast Pace), showcase):travel_multiplier]` |
> **Bonus** | `INPUT[number(class(mb-25)):travel_bonus]` |
> **Encumbered** | `INPUT[toggle:encumbered]` (`VIEW[{encumbered} ? -10: 0]`) |
> **Horseshoes of Speed** | `INPUT[toggle:horseshoes_of_speed]` (`VIEW[{horseshoes_of_speed} ? 30: 0]`) |
> **Travel Hours Per Day** | `INPUT[number(class(mb-35)):travel_hours_per_day]` |
> **Exhaustion Level** | `INPUT[inlineSelect(class(mb-35), option(0, 0 No exhaustion), option(1, 1 Disadvantage on ability checks), option(2, 2 Speed halved), option(3, 3 Disadvantage on attack rolls and saving throws), option(4, 4 Hit point maximum halved), option(5, 5 Speed reduced to 0), option(6, 6 Death)):exhaustion_level]` |
> **Travel Calc** | `VIEW[({var_mins}/(({travel_speed} / ({exhaustion_level} > 1 ? 2 : 1) + ({encumbered} ? -10 : 0) + ({horseshoes_of_speed} ? 30 : 0) + {travel_bonus}) / 10) * {travel_multiplier})][math:travel_calc]` |
> ###### Treasury
>  |
>  ---|---|
> **cp** | `INPUT[number:funds.cp]` |
> **sp** | `INPUT[number:funds.sp]` |
> **ep** | `INPUT[number:funds.ep]` |
> **gp** | `INPUT[number:funds.gp]` |
> **pp** | `INPUT[number:funds.pp]` |
> **Total (gp)** | `VIEW[({funds.cp} + {funds.sp} * 10 + {funds.ep} * 50 + {funds.gp} * 100 + {funds.pp} * 1000) / 100]` |

```dataviewjs
await dv.view('views/entityHeader', {current: dv.current(), pronounced: false, editAll: false})
```

> [!tabs]
> ```meta-bind
> INPUT[select(class(tabbed), option(Overview), option(Travel), option(Treasury), option(Quests), option(Standing), option(Session Log), option(Timelines)):memory^tab]
> ```
>
> > [!tab|no-t] Overview
> > > [!cards|dataview 3]
> > >```dataview
> > > TABLE WITHOUT ID
> > >	link(file.path, name) AS "Name",
> > >	"![|150x250](" + image + ")" AS "Image",
> > >	race AS "Race",
> > >	"`INPUT[inlineSelect(option(healthy),option(injured),option(dead)):" + file.path + "#condition]`" AS "Condition",
> > >	"`INPUT[suggester(optionQuery(#location)):" + file.path + "#location]`" AS "Location"
> > >	FROM #player
> > > WHERE party = this.file.link AND active
> > > SORT file.name asc
> > >```
> >
> >
> > **Encounter benchmark**
> > ###### Lazy DM Encounter Benchmark
> > ```dataviewjs
> > await dv.view('views/encounterBenchmark', { current: dv.current() })
> > ```
>
> > [!tab|no-t] Travel
> > > [!info] Travel time and transport costs
> > > Uses the party's Method, pace, and hours above.
> > >
> > > | | |
> > > | --- | --- |
> > > | **Miles to travel** | `INPUT[number:travel_distance]` |
> > > | **Travel time** | `VIEW[round({travel_distance} * {travel_calc} / 60, 1)]` hours · `VIEW[round({travel_distance} * {travel_calc} / 60 / {travel_hours_per_day}, 1)]` days |
> > > | **Danger level** | `INPUT[inlineSelect(option(1.5, Safe Route), option(2, Chance of Bandits), option(3, Hostile Lands), option(5, Warzone)):danger_level]` |
> > > | **Familiar route** | `INPUT[toggle:familiar_route]` |
> > > | **Party members** | `INPUT[number:party_members]` |
> > > | **Lifestyle** | `INPUT[inlineSelect(option(0, Wretched), option(1, Squalid), option(2, Poor), option(10, Modest), option(20, Comfortable), option(40, Wealthy), option(100, Aristocratic)):lifestyle_cost_sp]` |
> > > | **Include meals** | `INPUT[toggle:include_meals]` `VIEW[round(({include_meals} ? 1 : 0) * (({lifestyle_cost_sp} / 10) * {party_members}) * round({travel_distance} * {travel_calc} / 60 / {travel_hours_per_day}), 1)]` gp |
> > >
> > > | Service | Cost per mile (cp) | Total (gp) |
> > > | --- | --- | --- |
> > > | Coach (between towns) | `INPUT[number:coach_cost_per_mile]` | `VIEW[round({travel_distance} * ({coach_cost_per_mile} * ({danger_level} + ({familiar_route} ? -0.5 : 0)) * {party_members}), 0) / 100 + (({include_meals} ? 1 : 0) * (({lifestyle_cost_sp} / 10) * {party_members}) * round({travel_distance} * {travel_calc} / 60 / {travel_hours_per_day}))]` |
> > > | Coach (within city) | `INPUT[number:coach_cost]` | `VIEW[round(({coach_cost} * ({danger_level} + ({familiar_route} ? -0.5 : 0)) * {party_members}), 0) / 100]` |
> > > | Send messenger | `INPUT[number:messenger_cost_per_mile]` | `VIEW[round({travel_distance} * ({messenger_cost_per_mile} * ({danger_level} + ({familiar_route} ? -0.5 : 0))), 0) / 100]` |
> > > | Ship's passage | `INPUT[number:ship_cost_per_mile]` | `VIEW[round({travel_distance} * ({ship_cost_per_mile} * ({danger_level} + ({familiar_route} ? -0.5 : 0)) * {party_members}), 0) / 100 + (({include_meals} ? 1 : 0) * (({lifestyle_cost_sp} / 10) * {party_members}) * round({travel_distance} * {travel_calc} / 60 / {travel_hours_per_day}))]` |
> > >
> > > **Travelling more than 8 hours a day** requires a [[08 Using Ability Scores#Constitution Checks|Constitution check]] each hour after 8: DC 11 at hour 9, DC 12 at hour 10, and so on. Each failure adds a level of [[Conditions#Exhaustion|Exhaustion]].
>
> > [!tab|no-t] Treasury
> > ```dataviewjs
> > await dv.view('views/treasury', { current: dv.current() })
> > ```
>
> > [!tab|no-t] Quests
> > ```datacorejsx
> > return function View() {
> >   const currentPage = dc.useCurrentFile()
> >   const quests = dc.useQuery("#quest and @page")
> >   const activeQuests = quests.filter(q => q.value('active') && q.value('active')[currentPage.$name])
> >   const questsGrouped = dc.useArray(quests, array => array.groupBy(quest => {
> >     const active = quest.value('active')
> >     const completed = quest.value('completed')
> >     if (!!completed && completed[currentPage.$name]) {
> >       return 'Completed'
> >     } else if ((active && active[currentPage.$name])) {
> >       return 'Active'
> >     } else {
> >       return 'Inactive'
> >     }
> >   })).sort((a, b) => {
> >     const order = ['Inactive', 'Active', 'Completed']
> >     return order.indexOf(a.key) - order.indexOf(b.key)
> >   })
> >   const columns = [
> >     {id: 'Name', value: (row) => row.$path, render: (value, row) => dc.fileLink(value)},
> >     {id: 'Active', value: (row) => row.$path, render: (value, row) => `\`$=await dv.view('utils/metaBindInput', {type: 'toggle', path:'${value}', field: ['active', '${currentPage.$name}']})\``},
> >     {id: 'Complete', value: (row) => row.$path, render: (value, row) => `\`$=await dv.view('utils/metaBindInput', {type: 'toggle', path: '${value}', field: ['completed', '${currentPage.$name}']})\``},
> >     {id: 'Completed Steps', value: (row) => ({completed: row.value('steps').filter(s => !!s.completed && !!s.completed[currentPage.$name]).length, total: row.value('steps').length}), render: (value, row) => `${value.completed}/${value.total}`}
> >   ]
> >
> >   return <dc.Table rows={questsGrouped} columns={columns} groupings={(key) => <h3>{key}</h3>} />
> > }
> > ```
>
> > [!tab|no-t] Standing
> > ```dataview
> > TABLE WITHOUT ID
> >   link(file.path, file.name) AS "Name",
> >   party_relationships[this.file.name] AS "Relationship"
> > FROM #npc
> > WHERE contains(party_relationships, this.file.name)
> > ```
>
> > [!tab|no-t] Session Log
> > > [!cards|dataview 3]
> > >```dataview
> > > TABLE WITHOUT ID
> > >	link(file.path, name) AS "Name",
> > >	summary
> > > FROM #session-journal
> > > WHERE party = this.file.link
> > > SORT file.frontmatter.date DESC
> > >```
>
> > [!tab|no-t] Timelines
> > ```aat-vertical
> > <% tp.file.title %>
> > ```

# Notes

<%* } else { -%>


> [!Error] Error Executing Template
> <% templateError %>


<%* } -%>