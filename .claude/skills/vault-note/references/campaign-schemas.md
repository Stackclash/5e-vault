# Campaign, quest, session, and party schemas

## Quest, arc, thread — `3. The Party/Quests/` — `quest`

```yaml
obsidianUIMode: preview
kind: quest                   # Configuration.enums.quest_kinds: arc | quest | thread
parent: "[[arc|…]]"          # optional
world: "[[…|…]]"
active: {}                    # {Party: bool}
completed: {}                 # {Party: bool}
gist: ""
summary: ""                   # player-safe hook-level blurb
description: ""               # DM planning; may hold unrevealed beats
stakes: ""                    # what happens if the party ignores it
reward: ""                    # what is on offer, as the giver states it
deadline: ""                  # in-world date, optional
revealed: {}
facts: []
giver: "[[…]]"
npcs: []                      # [{name: "[[…]]", description: ""}]
locations: []
items: []
factions: []
pcs: []                       # PCs whose thread this is
steps: []                     # see below
tags: [quest]
```

Step shape:

```yaml
steps:
  - text: "Find the Tallyman in Duskferry."
    completed: { Midnight Covenant: false }
    status: planned           # planned | played | skipped (still usable) | void (made impossible)
    outcome: ""               # one line of what actually happened + journal link, when played
```

Arcs and acts are quest notes with `kind: arc`. An arc's body carries `## Plan Changelog`: one dated line per change (what, why, which session).

## Session journal — `session-journal`

```yaml
obsidianUIMode: preview
date: 2026-10-17              # real-world play date; never guess
session_number: 14
summary: ""                   # player-facing recap, read aloud
party: "[[3. The Party/Parties/….md|…]]"
prep_notes: "[[1. DM Toolkit/Session Prep/<Campaign>/<date>.md|<date>]]"
fc-date: 973-2-31
fc-end: 973-2-31
fc-category: Session
timelines: [HFV]              # the campaign's timeline (Curse of Strahd: COS, The Hunt for Vecna: HFV)
aat-render-enabled: true
party_present: []             # ledger arrays: links to what was actually encountered (items: newly acquired)
locations: []
npcs: []
quests: []
items: []                     # items newly acquired this session: story-item notes or 5. Mechanics items
factions: []
party_level: 5                # for encounter tuning and recaps
spotlight: []                 # links to PCs whose story moved
wrapped: false                # true once the DM approved the wrap; then canon
publish: false                # true = the recap may go to the site
tags: [session-journal]
```

Body headings: `## Session Overview`, `## Key Learnings`, `## Items Of Importance`, `## What Happened`, optional `## Public`, `## Errata`. DM-only asides use `> [!dm]`. The field is `party`, not `campaign`: the campaign is the journal's folder, so never add a `campaign` field. Session numbers restart in each campaign (Curse of Strahd S0–S34; The Hunt for Vecna from S1). No two journals in a campaign folder share a number (lint `session-number-duplicate`), and the filename's `S<N>` matches `session_number` (lint `session-number-filename`). Across campaigns, order by `date`. In prose outside a journal, write the campaign with the number: `HfV S12`, `CoS S12`.

## Session prep — `session-prep`

`date`, `session_number` (the session it targets), `journal` (link back once played). Body follows the Lazy DM headings in the template. Secrets and clues link to `facts` on the entity they concern. Prep notes are DM-only in whole and stage a session; lore goes in entity notes.

## Campaign — `campaign`

`party`, `world`, `summary` (player-safe premise), `site_slug`, `status` (Configuration.enums.campaign_statuses), `level_range` (e.g. "3–12"). `arc` links the campaign's root arc (a quest note, `kind: arc`, no `parent`); the roadmap on the campaign note and the Session Dashboard walk the arc tree down from it (DM, 2026-12-05). The body is the campaign bible and is DM-only in whole. Exception: agents may draft or edit the campaign `summary` without a proposal line when the work calls for it (DM, 2026-11-16); it stays player-safe. It carries `## Plan Changelog`.

One note per campaign; several may share a party. A finished campaign has `status: finished`; its journals and preps stay in its own folders. Lint `journal-folder-campaign` and `prep-folder-campaign` check that each folder names a campaign note with the journal's party. A campaign belongs to one party: two parties running the same module get two campaign notes (and folders, and `site_slug`s), e.g. `Curse of Strahd (<Party>)` (DM, 2026-11-29; lint `site-slug-duplicate`).

## Party — `party`

Travel fields (`travel_speed`, `travel_multiplier`, `travel_bonus`, `travel_hours_per_day`, `exhaustion_level`, `encumbered`, `horseshoes_of_speed`, `var_mins`, `travel_calc`, `hours_per_day`, `movement`, `speed`) and transport-cost inputs (`travel_distance`, `danger_level`, `familiar_route`, `party_members`, `lifestyle_cost_sp`, `include_meals`, `coach_cost`, `coach_cost_per_mile`, `messenger_cost_per_mile`, `ship_cost_per_mile`; moved from the retired Travel calculator in J4). Roster comes from player notes. `funds: {cp, sp, ep, gp, pp}` is the shared treasury (loot not yet split), edited on the party note's Treasury tab or with the Currency tool (`Calculators/Currency.md`); both add, spend with automatic change, and split per member.

`site_slug` names the party's section of the player site and its export folder (`export.js --party`); `summary` is the party's player-safe blurb for that section, written only from a DM-accepted proposal line (DM, 2026-11-29).

## Player character — `player`

Generated from D&D Beyond; never hand-author the sheet fields. "Update From DnD Beyond" overwrites the sheet keys and leaves others alone, so `tagline`, `gist`, `summary`, `facts`, and `revealed` are safe to add. `party` and `location` are links. Inventory lags play: confirm with the DM before relying on it. The player site shows each PC to its own party: `summary`, learned facts, and the sheet fields `active, race, classes, level, alignment, image, url, description, ac, hp, speed, passives, proficiencies` (DM, 2026-11-29). Everything else on the sheet stays off the site.
