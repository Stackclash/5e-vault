# z_Scripts

Custom scripts and automation code for the D&D 5e Obsidian Vault. Organized by the Obsidian plugin or runtime that executes them.

## Directory Structure

### `Datacore/`
React (TSX) components for the [Datacore](https://github.com/blacksmithgu/datacore) plugin, loaded with `dc.require()`.
- **FactsTable.tsx** — Edits the current note's `facts` list in place (text, learned by the active party, locked, delete).
- **QuestSteps.tsx** — Edits the current quest's `steps` list in place (completed, text, status, outcome, reorder, delete).
- **ShopInventory.tsx** — Shop inventory table: pinned items then stock, buy and sell prices (world `economic_scale` × settlement `wealth` × `cost_modifier`; sell × `buy_rate`), pin and remove buttons per row, and an unsaved haggle % input.

### `Dataview/`
Scripts executed by the [Dataview](https://github.com/blacksmithgu/obsidian-dataview) plugin using `dv.view()`.
- **soundBoard.js** — Interactive music/audio player organized by category.

#### `Dataview/data/`
Vault queries that return plain objects and never render.
- **locations.js** — Location lists, child locations, and breadcrumb paths.
- **npcs.js** — NPCs at a location or its children.
- **players.js** — Player characters, filtered by party and active status.

#### `Dataview/render/`
- **tables.js** — Table and header rendering helpers; take a container and prepared data, never query the vault.

#### `Dataview/utils/`
Shared utility functions used across Dataview and Datacore scripts.
- **helpers.js** — Link path and text helpers, grouping, currency formatting, item price calculation.
- **weatherEngine.js** — Pure weather engine over `Configuration.weather` (seasons, climates, states); shared by the vault and the Node CLI.
- **weatherRoll.js** — Calendarium date math, the party's region, Advance Time, and rolling into a region's `weather` map (never overwrites a rolled date).
- **generateMetaBindInput.js** — Builds Meta Bind input markdown for a field path.
- **metaBindInput.js** — Renders a Meta Bind input for a nested frontmatter field.
- **noteFields.js** — Reads `Configuration.note_fields` (each note type's editable fields).
- **noteFieldInput.js** — Renders the Meta Bind input for one note field as `note_fields` defines it.
- **leafletConfig.js** — Leaflet map configuration helper.

#### `Dataview/views/`
Display-focused Dataview scripts, called via `dv.view("views/...")`.
- **campaignNow.js** — Campaign "Now" panel: latest session, in-world date, active quests.
- **dmPanel.js** — DM tab: facts the active party has not learned.
- **encounterBenchmark.js** — Encounter difficulty calculator.
- **entityHeader.js** — Shared note header: breadcrumb, images, name, state chips, knowledge badge.
- **imageCarousel.js** — Renders image carousels from frontmatter `images` field.
- **itemPrice.js** — Calculated price for an item from its rarity and Configuration pricing.
- **journalPicker.js** — Session prep's journal picker, limited to the prep's campaign and party.
- **learnedThisSession.js** — Facts and relationships whose `learned` link points at this journal.
- **listsGroupedByTag.js** — Groups and displays items by tag.
- **locationBreadcrumbs.js** — Location hierarchy breadcrumb trail.
- **locations.js** — Child location listing for a parent location.
- **monsterHarvesterTable.js** — Monster parts/harvesting table.
- **npcRelationships.js** — Relationship graph for the current note (outbound and inbound edges).
- **npcsInLocation.js** — Lists NPCs present at a location.
- **partyLocation.js** — Shows current party location.
- **prepPanel.js** — Session prep side panel: where we left off, plan in play, spotlight, live logs.
- **sessionDashboard.js** — Session Dashboard: party location, in-world date, climate, NPCs and shops there, a rumor roll for that place, active quests, the next prep's strong start and secrets, unfiled live-session logs.
- **rumorRoll.js** — Rumor roll on a location's At the Table tab and the Session Dashboard's Here section: a random unlearned fact (`rumor` not false) from the place, places inside it, NPCs there, and factions based there. Writes nothing.
- **locationWeather.js** — Weather on a location's At the Table tab: today's weather from its region, a Roll button when today is missing, and the region's last 7 rolled days.
- **climateField.js** — Climate row in a location's infobox Overview: a dropdown on regions (`Configuration.weather.climates`); settlements and places show their region's climate, read-only.
- **fixNotes.js** — Configuration's Fix Notes (Tools tab): the lint's findings from `z_Extra/index/lint.tsv` (NPC, location, and journal fill-in tables, then every other finding by rule), with a Rerun lint button (`mise exec -- node lint.js --summary --write`).
- **treasury.js** — Party treasury on the party note's Treasury tab (that party) and `Calculators/Currency.md` (the active party): `funds`, editable, converted to every coin, split per active member, with Add and Spend (Spend makes change).
- **factionClock.js** — Faction Clock tab: segment bar, next step, and the editable `clock` step list (add, move, delete via arrayActions.js).
- **clock.js** (utils) — Shared clock helpers: normalized steps, done/total/next, and the segment bar used by the Clock tab and the Session Dashboard.
- **tableRoll.js** (utils) — Shared compendium table roller: reads a table (note or `^block`), rolls its header formula and row, inline `dice:` counts, and amounts like `4d6 × 100`. No Dice Roller plugin needed.
- **encounterRoll.js** (utils) — Rolls a region's `encounter_tables` (table note or `#^block`) through tableRoll.js. XGE environment tables follow the party's level band.
- **lootRoll.js** (utils) — DMG Individual Treasure (× creatures) and Treasure Hoards by CR: coins, gems and art objects, magic items (nested sub-tables followed), and value.
- **loot.js** — The Loot tool (Tools/At the Table/Loot): roll, add coins to the party treasury, copy as a list.
- **locationEncounters.js** — Encounters on a location's At the Table tab: roll buttons for the region's tables; regions edit `encounter_tables` there.
- **sectionBar.js** — One line of links to the note's level-2 headings.
- **sessionNav.js** — Previous / next session links for a journal.
- **travelTimes.js** — Routes touching a location, with travel time at the active party's pace.
- **worldMembers.js** — Factions and deities present in a world.

### `JS/`
Standalone Node.js scripts run outside of Obsidian (from the command line).
- **generateTemplates.js** — Generates the entity templates in `z_Templates/Templater/World Building/`. `[--dry-run]`.
- **generatePartials.js** — Generates `z_Templates/Partials/` (tab boxes and the Player-Facing panel). `[--dry-run]`.
- **calendarDate.js** — Custom fantasy calendar date utilities.
- **addFacts.js** — Appends facts to notes from a sitting JSON (`<sitting.json> [--dry-run]`); `"locked": false` omits `locked`.
- **editFrontmatter.js** — Broken one-off bulk frontmatter editor. Do not run: it duplicates frontmatter.
- **fm.js** — Shared frontmatter helper (yaml v2 Document API); unchanged keys keep their source text and bodies stay byte-identical. Use it for every scripted frontmatter edit.
- **link-check.js** — Read-only check of body wikilinks in the vault's note folders.
- **roundtrip.js** — No-op gate for `fm.js`: parses and re-serializes every note and reports any that would change (`[--diff]`).
- **process_5etools_files.js** — Processes 5etools compendium data from ttrpg-convert-cli output, applying rename/move/link-update rules.
- **weatherGenerator.js** — Node CLI over the weather engine: `node z_Scripts/JS/weatherGenerator.js <climate> [year] [--out file]` rolls a test year from `Configuration.weather`. In the vault, weather is rolled from the Session Dashboard (Advance Time) and a location's At the Table tab.

### `Meta Bind/`
JavaScript actions for the [Meta Bind](https://github.com/mProjectsCode/obsidian-meta-bind-plugin) plugin buttons.
- **arrayActions.js** — **Unified dispatcher** for frontmatter array operations. Supports `add`, `remove`, `moveUp`, `moveDown`, and `transfer` (move an entry to the array named in `to`) actions via a single `action` argument. Replaces the need for separate per-action files.
- **addItem.js** — Adds items to frontmatter arrays. *(Legacy — use arrayActions.js for new buttons)*
- **removeItem.js** — Removes items from frontmatter arrays by index. *(Legacy)*
- **moveUp.js** / **moveDown.js** — Reorders items within frontmatter arrays. *(Legacy)*
- **addShopItem.js** — Adds one item to a frontmatter array from a fuzzy search of a folder.
- **generateShopInventory.js** — Generates a shop's `items` from its type, size, and Configuration settings, around its `pinned_items` (never removed or duplicated), and stamps `last_stocked` with the in-world date.
- **editAll.js** — "Edit all" pop-up for a note's flat fields, in `note_fields` order.
- **editSection.js** — Edits a body section inside a callout (e.g. DM Notes) as plain markdown in a modal.
- **popOutEditor.js** — Pop-out editor for long text fields.

### `Templater/`
Helper modules used by [Templater](https://github.com/SilentVoid13/Templater) templates.

#### Shared Modules (used across all templates)
- **templateInit.js** — **Shared initialization module.** Provides `getPlugins()` for plugin validation and config loading, `openForm()` for modal form handling with auto-cancel detection, and `moveFile()` for file placement. Eliminates ~20 lines of boilerplate per template.
- **formFields.js** — **Reusable form field builders.** Factory functions for common Modal Forms field types: `name()`, `alignment()`, `gender()`, `age()`, `textArea()`, `date()`, `tagSelect()`, `tagMultiSelect()`, `folderSelect()`. Each returns a ready-to-use field config object.

#### Other Modules
- **dndBeyondCharacter.js** — Imports character data from D&D Beyond.
- **find_file.js** — Fuzzy file search using minisearch.
- **get_all_files.js** — Recursive vault file listing.
- **startup.js** — Runs on vault startup to download external CSS snippets and JSON data.

## Adding New Scripts

1. Place the script in the folder matching the plugin/runtime that will execute it.
2. For shared utilities, use the `utils/` subfolder within the appropriate plugin folder.
3. For display-focused Dataview scripts, use `Dataview/views/`.
4. For standalone CLI tools, use `JS/`.

## Creating New Templates

When creating a new Templater template that uses modal forms:

```javascript
// 1. Import shared modules
const init = tp.user.templateInit()
const fields = tp.user.formFields()

// 2. Initialize plugins (validates and loads config)
const { dataview, modalForm, config, path } = init.getPlugins(tp, ['requiredConfigKey'])

// 3. Open form with reusable field builders
const data = await init.openForm(modalForm, {
  title: "My Template Setup",
  fields: [
    fields.name("Item Name"),
    fields.alignment(),
    fields.tagSelect(dataview, "location", "Location", '#location'),
  ]
})

// 4. Move the file
await init.moveFile(tp, config.locations.myPath, data.name)
```

## Using arrayActions.js

```yaml
# In a meta-bind-button block:
actions:
  - type: js
    file: z_Scripts/Meta Bind/arrayActions.js
    args:
      action: add      # or: remove, moveUp, moveDown
      field: items      # frontmatter array field name
      index: 0          # required for remove/moveUp/moveDown
```
