---
obsidianUIMode: preview
---
**Tools** [[1. DM Toolkit/Tools/At the Table/Loot.md|Loot]] · [[1. DM Toolkit/Tools/At the Table/Sound Board.md|Sound Board]] · [[1. DM Toolkit/Tools/At the Table/DM Screen.md|DM Screen]] · [[1. DM Toolkit/Tools/At the Table/Critical Tables.md|Critical Tables]] · [[1. DM Toolkit/Tools/At the Table/NPC Generator.md|NPC Generator]]

```datacorejsx
const { RulesSearchBox } = await dc.require("z_Scripts/Datacore/RulesLookup.tsx")
return function View() { return <RulesSearchBox /> }
```

## Campaign
```dataviewjs
await dv.view("views/campaignRoadmap", {mode: "strip"})
```

```dataviewjs
await dv.view("views/sessionDashboard")
```
