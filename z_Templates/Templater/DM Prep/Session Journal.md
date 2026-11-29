<%*
let templateError = false
let formattedDate = ''
let selectedParty = null
let selectedCampaign = null
let latestJournal = null
let campaignJournal = null
let newSessionNumber = 0
let prepNote = null
try {
  const init = tp.user.templateInit()
  const fields = tp.user.formFields()
  const { dataview, modalForm, config, path } = init.getPlugins(tp, ['journals', 'preps', 'campaigns'])

  // The campaign decides the folder and the party; it defaults to the active campaign.
  const choices = init.campaignChoices(dataview, config)
  const data = await init.openForm(modalForm, {
    title: "Session Journal Setup",
    name: "session-setup",
    fields: [
      fields.pageSelect("campaign", "Campaign", choices.pages, "Campaign this session belongs to"),
      fields.date("Date", "Date the session was played", true),
    ],
    version: "2"
  }, { values: { campaign: choices.active } })

  formattedDate = moment(data.date).format("YYYY-MM-DD")
  const ctx = init.sessionContext(dataview, config, data.campaign)
  await init.confirmIfFinished(tp, ctx.campaign)
  selectedCampaign = ctx.campaign
  selectedParty = ctx.party

  // Numbers restart per campaign: one after this campaign's latest journal. The in-world date and level carry
  // over from the party's latest journal by play date (any campaign); the timeline from this campaign's latest.
  latestJournal = ctx.partyLatest
  campaignJournal = ctx.campaignLatest
  newSessionNumber = ctx.nextNumber

  const prepFolder = path.posix.join(config.locations.preps, selectedCampaign.file.name)
  const sessionNotes = dataview.pages(`"${prepFolder}"`).filter(p => p.file.name === formattedDate)

  if (sessionNotes.length > 0) {
    prepNote = sessionNotes[0].file.link
  } 
  //else {
  //  const newPrepNote = await tp.file.create_new(tp.file.find_tfile("Session Prep"), 'Session Prep', false)
  //  if (!newPrepNote) {
  //    throw new Error('Failed to create new prep note')
  //  }
  //  prepNote = dataview.fileLink(newPrepNote.path, false, newPrepNote.basename)
  // }
  await init.moveFile(tp, path.posix.join(config.locations.journals, selectedCampaign.file.name), `S${newSessionNumber} New Session Journal`)
} catch (e) {
  templateError = e.message
  console.error(e)
  new tp.obsidian.Notice(e.message, 5000)
}
-%>
<%* if (!templateError) { -%>
---
obsidianUIMode: preview
date: <% formattedDate %>
session_number: <% newSessionNumber %>
party_level: <% latestJournal?.party_level ?? '""' %>
summary: ""
fc-date: <% latestJournal ? latestJournal['fc-end'] || latestJournal['fc-date'] : '' %>
fc-end: 
timelines: <% campaignJournal?.timelines?.[0] ? `\n  - ${campaignJournal.timelines[0]}` : '[]' %>
aat-render-enabled: true
fc-category: Session
party: "<% selectedParty ? selectedParty.file.link : '' %>"
prep_notes: "<% prepNote ? prepNote : '' %>"
party_present: []
spotlight: []
locations: []
npcs: []
quests: []
items: []
factions: []
wrapped: false
publish: false
tags:
  - session-journal
---
> [!infobox]
> ###### Prep
>  |
>  ---|---|
> **Session #** | `INPUT[number:session_number]` |
> **Party** | `INPUT[suggester(optionQuery(#party)):party]` |
> **Played on** | `INPUT[datePicker:date]` |
> **Prep notes** | `INPUT[suggester(optionQuery(#session-prep)):prep_notes]` |
> **In-world start** | `INPUT[text:fc-date]` |
> **In-world end** | `INPUT[text:fc-end]` |
> **Timelines** | `INPUT[inlineList:timelines]` |
> ###### Ledger
>  |
>  ---|---|
> **Party present** | `INPUT[inlineListSuggester(optionQuery(#player)):party_present]` |
> **Spotlight** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'spotlight'})` |
> **Locations** | `INPUT[inlineListSuggester(optionQuery(#location)):locations]` |
> **NPCs met** | `INPUT[inlineListSuggester(optionQuery(#npc)):npcs]` |
> **Quests touched** | `INPUT[inlineListSuggester(optionQuery(#quest)):quests]` |
> **Items** | `INPUT[inlineListSuggester(optionQuery(#story-item), optionQuery("5. Mechanics/Items")):items]` |
> **Factions** | `INPUT[inlineListSuggester(optionQuery(#faction)):factions]` |

`$=await dv.view('views/sessionNav', {current: dv.current()})`
```dataviewjs
await dv.view('views/entityHeader', {current: dv.current(), pronounced: false})
```
`BUTTON[wrap-session]`
`$=await dv.view('views/sectionBar', {current: dv.current()})`

## Recap
> [!player] Recap (read aloud)
> `INPUT[textArea:summary]`
> **Publish to the site** `INPUT[toggle:publish]`

## Learned this session
```dataviewjs
await dv.view('views/learnedThisSession', {current: dv.current()})
```

## What Happened


## Errata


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
```meta-bind-button
label: Wrap this session
icon: clipboard-copy
style: primary
id: wrap-session
hidden: true
actions:
  - type: inlineJS
    code: |-
      const name = app.workspace.getActiveFile()?.basename ?? ''
      await navigator.clipboard.writeText(`/wrap ${name}`)
      new Notice(`Copied "/wrap ${name}": paste it into Claude Code to wrap this session`)
```
<%* } else { -%>


> [!Error] Error Executing Template
> <% templateError %>


<%* } -%>