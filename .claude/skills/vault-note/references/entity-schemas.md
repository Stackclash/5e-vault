# Entity schemas

**Common block** (every type below): `gist`, `summary`, `revealed`, `reveal`, `public_name` (optional), `facts`, `relationships`, `aliases`, `images`, `tags`. See `knowledge-model.md` and `relationships.md`. There is no `secrets` field (dropped 2026-11-16): anything the party could learn is a fact; other DM-only prose goes under `## DM Notes`. Creature notes omit `summary`, `revealed`, `reveal`, `public_name`, and `facts`, and have no Player-Facing tab: creatures are never published (DM, 2026-11-17).

Body scaffold: copy from the matching template in `z_Templates/Templater/World Building/`. DM-only prose goes under `## DM Notes` (`### Plot Hooks`, `### Hidden Details`, `### General Notes`); a DM aside elsewhere uses a `> [!dm]` callout.

## NPC — `4. World Almanac/NPCs/` — `npc`

```yaml
obsidianUIMode: preview
statblock: inline
location: "[[…|…]]"          # current whereabouts; null for the dead or placeless
condition: healthy            # Configuration.enums.npc_conditions: healthy | injured | captured | missing | dead | unknown
gist: ""
summary: ""
revealed: {}
reveal: {}
facts: []
relationships: []
images: [z_Assets/PlaceholderImage.png]
tags: [npc]
aliases: ["Bare Name"]
pronounced: ""
race: "[[5. Mechanics/Races/….md|…]]"
gender: male                  # Configuration.enums.genders
age: 40                       # number or null
alignment: "Neutral Good"
occupation: []                # role only, e.g. "Guildmaster"; the employer is an edge
appearance: ""                # one line, read aloud on first meeting
voice: ""                     # speech, cadence, mannerism, catchphrase
description: ""               # DM voice
history: ""
personality: ""
ideal: ""
bond: ""
flaw: ""
goals: ""                     # string
likes: ""
dislikes: ""
party_relationships: {}      # {Party: Acquaintance|Friendly|Ally|Disgruntled|Enemy}
```

Stat block: fill the `statblock` block under `## Stats` via the `statblock-creator` skill; `name` must equal the note name. No notes for nameless one-off characters; record them in the journal.

## Region, Settlement, Place of Interest — type tag + `location`

```yaml
location: "[[parent|…]]"     # world → region → settlement → place of interest
pronounced:
population:
terrain:
rulers: []                    # links to NPCs
government:
army:
imports: []
exports: []
resources: []                 # links into 6. Resources
status: ""                    # Configuration.enums.location_statuses
atmosphere: ""                # sights, sounds, smells: the read-aloud line
hazards: ""                   # environmental danger, checkpoints, closures
climate: ""                   # a Configuration.weather.climates name; set on regions (a dropdown there); weather is rolled from the region's climate only
weather: {}                   # regions only, written by Advance Time / Roll weather (DM, 2026-11-28):
                              # {"<fc-date>": {low, high, precipitation, wind, states}}; never overwrite a rolled date
encounter_tables: []          # regions only (DM, 2026-11-28): links to random encounter tables, optionally a block,
                              # "[[note#^block|Label]]"; XGE "<Env> Encounters Levels N (XGE)" follow the party's level band
wealth: ""                    # settlements only: a Configuration.settlement_wealth name
routes: []                    # [{to: "[[…]]", miles: 12, note: ""}]; stored on one end only; no mode (travel method is on the party)
```

## Shop — `shop`, `location`

```yaml
location: "[[parent|…]]"
owners: []                    # links to NPCs
staff: []
cost_modifier: 1
type: ""                      # a Configuration.shop_types name
size: ""                      # a Configuration.shop_sizes name
items: []                     # links into 5. Mechanics/Items
pinned_items: []              # kept when Generate Inventory replaces items
buy_rate: 0.5                 # what the shop pays; default Configuration.shop_defaults.buy_rate
last_stocked: ""              # in-world date, stamped by Generate Inventory
status: ""                    # Configuration.enums.location_statuses
atmosphere: ""
resources: []
```

The fields are `type` and `size` (that is what the inventory scripts read), not `shop_type`/`shop_size`.

Generate Inventory replaces `items` only: it fills around `pinned_items`, never removes a pin, and stamps `last_stocked` (fc-date text, `year-month-day`). Pin or unpin with the row's pin button, not by hand-moving links. A missing `buy_rate` reads as `Configuration.shop_defaults.buy_rate`; agents don't backfill it. Buy prices include the parent settlement's `wealth` multiplier (`Configuration.settlement_wealth`), found by walking up `location`.

## World — `world`, `location`

`economic_scale`, `calendar`. No parent.

## Plane — `4. World Almanac/Planes/` — `plane`, `location`

A plane of existence (DM, 2026-11-28). No parent: `location` stays empty, like a world. Places inside a plane name it as their `location`.

```yaml
pronounced:
status: ""                    # Configuration.enums.location_statuses
atmosphere: ""                # the read-aloud line
hazards: ""                   # what the plane does to visitors
relationships: []
```

Plus the common keys (`gist`, `summary`, `revealed`, `reveal`, `facts`, `images`, `aliases`). Unlike a world, a plane is revealed only by an accepted line.

## Faction — `4. World Almanac/Factions/` — `faction`

```yaml
kind: cult                    # guild | cult | order | house | court | family | company | other
status: active                # active | broken | dormant | destroyed
location: "[[base|…]]"       # optional: headquarters
bases: []                     # other bases: location links (DM, 2026-11-17). The faction belongs to every world its HQ or a base sits in.
goals: ""
resources: ""
clock: []                     # optional: [{step: "", done: false}] for a faction's own timeline, in order; edited on the Clock tab
standing: {}                  # {Party: Configuration.enums.party_standings}
renown: {}                    # {Party: number}, optional
symbol: ""
motto: ""
```

Leader and members are not stored here; they are inbound `leader`/`member` edges from NPC notes. Faction-to-faction ties go in this note's `relationships`.

## Story item — `4. World Almanac/Items/` — `story-item`

```yaml
base_item: "[[5. Mechanics/Items/….md|…]]"   # optional
holder: "[[PC, NPC, faction, or party]]"      # empty when not held
location: "[[…]]"                             # where it rests when not held
rarity: ""
attunement: false
charges: {}                   # optional {max, current, recharge}
curse: ""                     # DM-only; kept apart so a wrap can propose "curse discovered" as a fact
```

Mechanics go in the body. Update `holder` in the wrap when an item changes hands.

## Custom creature — `4. World Almanac/Creatures/` — `story-creature`

```yaml
statblock: inline
base_creature: "[[5. Mechanics/Bestiary/….md|…]]"   # optional: what it was reskinned from
cr: "8"
size: Large
type: construct
environments: []
```

For a *kind* of creature, not an individual: no `location`, `condition`, `party_relationships`, or personality fields. Its makers and users are `relationships` edges (e.g. `serves` → a faction). The stat block goes in a `statblock` block under `## Stats` with a `^statblock` anchor, and `name` equal to the note name, so encounter blocks can link `[[Note Name]]`. Add `monster/cr/…`, `monster/size/…`, `monster/type/…` facet tags; never the bare `monster` tag. Lore and tactics go in the body under `## DM Notes`.

A specific named member of the kind (a boss, a survivor) is an NPC note that links the creature note in its `description`.

## Deity — `4. World Almanac/Deities/` — `story-deity`

```yaml
worlds: []                    # world links where the deity is known; it is listed only on those worlds (DM, 2026-11-17)
mechanics: "[[5. Mechanics/Deities/….md|…]]"   # optional
title: ""
symbol: ""
alignment: ""                 # Configuration.enums.alignments
domains: []
```

Create a deity note only for gods that matter to the campaign. Otherwise link `worships` edges straight to the `5. Mechanics/Deities/` note.
