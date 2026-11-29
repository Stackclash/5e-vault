---
name: vault-lint
description: Rebuild the agent index and run the vault health check for this D&D vault. Use after a session wrap, before a site export, after bulk edits or a migration batch, when the index looks stale, or when asked for a vault health check, schema drift report, broken links, or what is still in a legacy shape.
---

# Vault lint and index

Three scripts over note frontmatter. They share `scripts/vaultModel.js`. None edits a vault note; they write only under `z_Extra/index/` (and the export's `--out`).

```bash
node .claude/skills/vault-lint/scripts/buildIndex.js          # writes z_Extra/index/
node .claude/skills/vault-lint/scripts/lint.js --summary --write   # counts per rule; --write saves z_Extra/index/lint.tsv
node .claude/skills/vault-lint/scripts/lint.js --rule <id> --max 999   # every finding for one rule
node .claude/skills/vault-lint/scripts/export.js --party "<name>" --out <dir> [--dry-run]      # site JSON for one party
node .claude/skills/vault-lint/scripts/export.js --campaign "<name>" --out <dir> [--dry-run]   # same, foldered by the campaign's site_slug
```

`export.js` writes the player site's data to `<dir>/<site_slug>/` (`entities.json`, `sessions.json`, `meta.json`, `images/`), replacing that folder. It refuses to run while the lint has errors. It exports only revealed entities (name is `public_name` or the note name without its source suffix; `pronounced` is withheld behind a `public_name`), learned facts and relationships, `## Public` sections, fields listed in `reveal`, a place's `location` when both ends are revealed, the party's own PCs, and journals with `publish: true`. A PC is exported to its own party's site with its `summary`, learned facts, and the sheet fields `active, race, classes, level, alignment, image, url, description, ac, hp, speed, passives, proficiencies` (DM, 2026-11-29); never its background, features, spells, inventory, currencies, or location. Wikilinks become `[text](entity:<slug>)` for revealed targets and plain text otherwise. `--dry-run` prints what is newly visible since the last export in `<dir>` and writes nothing.

`--party` names the party; its `site_slug` is the output folder, and its active campaign (else its latest played) fills the top-level `meta` campaign fields. `--campaign` names that home campaign directly and folders by the campaign's `site_slug` (the older form). `meta` also carries `partySlug` (the party's `site_slug`, or null) and `partySummary`. The export covers every published journal of that campaign's party, across all of the party's campaigns, as one compendium. Each session carries `campaign` (its campaign's `site_slug`, from the journal's folder), and `meta.campaigns` lists the party's campaigns in order of first session: `name, slug, summary, status, levelRange, firstSession, lastSession` (session bounds are null when none is published). The export stops if a published journal's folder names no campaign of the party, or that campaign has no `site_slug`.

Node is managed by mise; if `node` is not on PATH, use `mise exec -- node …`. Both take `--root <vault>`; the lint takes `--index <dir>`, the index builder `--out <dir>`.

## Order

1. **Lint first** (with `--write`, so the Fix Notes tab is current), then build the index. The lint compares the vault to the last index's canon snapshot; building first would hide a changed canon fact.
2. Report errors before warnings. Group by rule; give counts, then the files.
3. Build the index only when there is no `canon-changed` error, or after the DM has accepted the change.

## Index files (`z_Extra/index/`)

| File | Use |
|---|---|
| `state.md` | Latest session, in-world date, location, party location (from active PCs), recent spotlight, active quests, unfiled live-session logs |
| `entities.tsv` | One row per entity: type, name, aliases, path, parent, status, revealed_to, gist |
| `edges.tsv` | Every link: source, type, target, learned_by, note |
| `sessions.tsv` | One row per journal with ledger counts and summary |
| `facts.tsv` | Every fact with who learned it and when |
| `canon.tsv` | Snapshot of learned and locked fact text, for drift detection |

## Rules that matter most

| Rule | Level | Meaning |
|---|---|---|
| `yaml-parse` | error | Frontmatter does not parse; the note is invisible to queries |
| `unresolved-link` | error | A frontmatter link points at nothing. Full-path links must match exactly |
| `canon-changed` | error | A learned or locked fact was edited or removed since the last index |
| `revealed-no-summary` | error | Would publish an empty page |
| `public-text-links-unrevealed` | error | Player-facing text links something the party has not been shown. Checked for every party, not only the active campaign's; a PC counts as shown to its own party only |
| `site-slug-duplicate`, `campaign-no-party` | error | Two parties or two campaigns share a `site_slug`, or a campaign has no party. Two parties running one module need two campaign notes |
| `unknown-party` | warn | A `revealed` or `learned` key names no party note |
| `learned-not-a-journal`, `learned-on-unrevealed`, `learned-edge-to-unrevealed` | error | Knowledge state is inconsistent |
| `journal-no-party`, `location-cotag` | error | Views and exports will miss the note |
| `ledger-entity-undecided` | warn | In any journal's ledger, neither revealed nor held back. Cleared by a DM decision either way (reveal with a `summary`, or `revealed: false`), never automatically; `reveal-review` backfill works through it |
| `legacy: …` | warn | A pre-migration shape; see `z_Extra/Vault Design/03 Migration Plan.md` |
| `enum-value` | warn | A `note_fields` field holds a value missing from its enum. Propose an enum addition or a corrected value; never change the enum silently |
| `climate-unknown` | warn | `climate` is not in `Configuration.weather.climates` |
| `wealth-not-settlement` | warn | `wealth` on a note that is not a settlement |
| `pinned-unresolved` | warn | A shop's `pinned_items` entry points at nothing |
| `spotlight-not-present` | warn | A journal's `spotlight` PC is missing from `party_present` |
| `party-location-field` | warn | A party note carries `location`; party location is derived from active PCs |
| `missing-gist`, `journal-untitled`, `journal-no-fc-end`, `journal-no-prep-link`, `mirrored-edge`, `image-path`, `step-played-no-outcome`, `key-case`, `note-fields` | warn | Housekeeping |
| `npc-missing-fields`, `location-no-parent`, `location-no-image`, `shop-no-items`, `journal-no-locations` | info | Fields still to fill in. Not counted as warnings; listed on Configuration's Fix Notes tab, which reads `lint.tsv` |

## What to do with findings

- Do not fix findings as a side effect of running the lint. Report them, then fix only what the DM asks for.
- Mechanical fixes (a link missing its "(COS)" suffix, a tag, key order) may be offered as a batch.
- Anything touching `revealed`, `learned`, `summary`, or a wrapped journal is a proposal for the DM, never an automatic fix.
- A contradiction between notes is reported with both sources and left alone.
