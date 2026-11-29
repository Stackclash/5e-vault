# Phase 5: Campaign split (Curse of Strahd / The Hunt for Vecna)

Status: **done on branches, not merged** (2026-11-28). D1–D7 approved as the defaults below (DM, 2026-11-28). S0–S9 complete on vault `campaign-split` and site `campaign-parts`; merging both to `main` (vault first) and resuming Obsidian Git remain.

Splits the single campaign "The Hunt for Vecna" into two campaigns that share one party and one world:

| Campaign | Sessions | In-world | Status |
|---|---|---|---|
| **Curse of Strahd** | S0–S34 | to 973-2-24 | finished |
| **The Hunt for Vecna** | S35–S49 and on | from 973-2-24 | active |

For a model working without the design conversation. Run the batches in order. Batch markers, working rules 1–10, the round-trip gate, and the verification tools are the same as in `03 Migration Plan` §0: read that section first. `fm.js` (with `roundtrip.js` as its gate) is the frontmatter helper; never `editFrontmatter.js`.

---

## 0. Findings this plan rests on

Verified against the vault and the site repository on 2026-11-28.

1. **A journal's campaign is its folder.** Journals carry `party`, never `campaign` (`vaultModel.js` flags `campaign:` on a journal as legacy). The Session Journal and Session Prep templates already file into `<locations.journals>/<campaign name>/`, choosing the active campaign when the party belongs to more than one.
2. **Everything the party knows is keyed by party.** `revealed`, `public_name`, `reveal`, fact `learned`, relationship `learned`, and quest `active`/`completed` are maps keyed by the party note name. The split changes none of these values. Only the journal **paths** inside `learned` links change.
3. **Session numbering stays continuous.** The templates number from the latest journal in the campaign's folder, so the next journal is still S50. Hunt for Vecna is not renumbered: `learned` values, `sessionRef` in the exporter, and site session slugs all use the number. *(Reversed by the DM 2026-11-29: numbers restart per campaign, Hunt for Vecna S35–S49 became S1–S15. The tooling orders sessions by play date across campaigns, lint checks uniqueness per campaign folder, and the exporter references sessions by a campaign-prefixed slug.)*
4. **The party roster splits cleanly at S34.** Marin and Seluvis appear S1–S34. Roark and Wisp appear S36–S49. Faerah, Redgrave, and Yevelda appear throughout.
5. **`active_campaign` only finds the party.** It is read by `vaultModel.js`, `dmPanel`, `prepPanel`, and `learnedThisSession`, and stays on The Hunt for Vecna.
6. **The exporter scopes by party, not campaign.** `export.js --campaign X` exports every published journal and every revealed entity of X's party. As written, a Curse of Strahd export would be a full copy of the Hunt for Vecna one.
7. **The site is single-campaign.** One `campaign` node (from `meta.json`), root-level URLs (a locked decision in its `TODO.md`), one `CAMPAIGN`/`SITE_SLUG` in `scripts/export-vault.mjs`, and a sync workflow that exports from vault `main` (`VAULT_REF`).
8. **Hard-coded journal folder:** `z_Scripts/JS/e8-facts.js` sets `J = '1. DM Toolkit/Session Journals/The Hunt for Vecna'`.
9. **Timeline:** all 49 journals, the campaign note, and the party note use the Aurora timeline `COS`.

---

## 1. Decisions

**Outcome: all seven defaults approved by the DM, 2026-11-28.** The Alternative column is kept for the record only.

| # | Decision | Default | Alternative |
|---|---|---|---|
| D1 | Where the boundary falls | **After S34.** S34 "Farewell to Barovia" is set in Vallaki on S33's in-world day, its learned facts are Barovian, and Marin and Seluvis leave the party there. Shared entities drop from 9 to 4 (Izek and three generic consumables). | After S33, as first proposed. Every count in this plan shifts by one journal (S34) and one prep (2025-12-21). |
| D2 | Site model | **One export, sessions tagged by campaign.** One compendium, root URLs unchanged, sessions and overview grouped by campaign. | Two exports on one site (reopens the URL decision; slugs collide) or two sites (duplicate compendium; needs a learned-before cut to avoid spoilers). |
| D3 | Rewriting journal paths inside canon `learned` links | **Approved as a mechanical path rewrite.** Only the folder segment changes; text, session, and party stay the same. | Move in Obsidian instead (`alwaysUpdateLinks` is on) and verify with the lint. Same edit, harder to audit. |
| D4 | Curse of Strahd bible | **Short, finished-campaign bible.** Copies Lines & Veils and the gothic tone register; records power level and level range at the time; Locked Canon and threads that run into the hunt stay in Hunt for Vecna. | A full bible built from the module and the journals. |
| D5 | Timelines | **Split.** S0–S34 keep `COS`; S35–S49 move to `HFV`. Each campaign note renders its own timeline, and the party note renders both. | Leave `COS` on everything. |
| D6 | Site home campaign | **The Hunt for Vecna** stays the site's `--campaign` and `data/hunt-for-vecna/`. Curse of Strahd shows up as a campaign inside that export. | Rename the export to a party-level slug (changes `SITE_SLUG` and the data folder). |
| D7 | Prep 2025-10-25 | **Curse of Strahd.** It is dated between S33 (2025-04-19) and S34 (2025-12-21) and no journal links it. | Hunt for Vecna. |

Open questions for the DM (S2 stops on these):

- Curse of Strahd `level_range` (e.g. "1–10").
- Curse of Strahd `summary` (player-safe; agents may draft it, per the DM exception of 2026-11-16).

---

## S0 [DM] Decisions and preparation

1. The DM confirms D1–D7 and answers the two open questions. Update §1.
**Recorded 2026-11-28:** rollback SHA `275f90468e` (`main`, after PR #59). Lint: 0 errors, 57 warnings (`key-case` 49, `journal-no-prep-link` 6, `image-path` 1, `mirrored-edge` 1). Index: 191 entities, 1046 edges, 154 facts, 50 sessions. Export: 115 entities, 50 sessions, 119 facts, 36 images, byte-identical to the site's committed `data/hunt-for-vecna/` `entities.json` and `sessions.json`.

2. Working tree clean apart from `.obsidian/*`. Record `git rev-parse HEAD` as the rollback SHA. **`v2` was merged to `main` (PR #59) before this plan started**, and the site's sync workflow exports from `main`. Run the batches on a branch `campaign-split` cut from `main`, so that Obsidian Git's commits land there and the site keeps exporting the pre-split vault until the branch is merged.
3. The DM pauses Obsidian Git's auto-commit and closes all journals, prep notes, and the campaign and party notes in Obsidian (working rule 3).
4. Baseline: `node .claude/skills/vault-lint/scripts/lint.js --summary` (expect 0 errors), `buildIndex.js`, and `export.js --campaign "The Hunt for Vecna" --out <scratch>` for the diff in S7. Keep the scratch export.

---

## S1 [M] Tooling understands more than one campaign per party

Paths: `.claude/skills/vault-lint/scripts/{vaultModel,lint,buildIndex}.js`, `z_Scripts/JS/e8-facts.js`.

1. **`vaultModel.js`:** each session gets `campaign`, the folder name under `locations.journals` (null when the journal sits directly in that folder). Each campaign note in `model.notes` is reachable by name. `model.campaigns` lists every campaign note: `{ name, path, party, siteSlug, status, sessions: [numbers] }`, ordered by first session number.
2. **`lint.js`, new rules:**
   - `journal-folder-campaign` (error): the journal's folder does not name a campaign note, or that campaign's `party` is not the journal's `party`. S0 is exempt from the party half (it is exempt from `journal-no-party` today).
   - `prep-folder-campaign` (error): the prep's folder names a campaign note, and a prep that links a journal sits in that journal's campaign folder. (Prep notes carry no `party`, so there is no party check.)
   - `session-number-duplicate` (error): two journals of the same party share a `session_number`. This keeps continuous numbering honest across folders.
3. **`buildIndex.js`:** `sessions.tsv` gains a `campaign` column after `party`. `state.md` gains a line `campaigns (party): Curse of Strahd S0–S34 finished; The Hunt for Vecna S35–S49 active`.
4. **`e8-facts.js`:** resolve `learned` by journal file name across every subfolder of `locations.journals`. Stop if it matches zero files or more than one.

Verify: the lint summary is unchanged (all 50 journals are still in the Hunt for Vecna folder, which names a campaign with the right party). `sessions.tsv` shows `The Hunt for Vecna` for every row. `roundtrip.js` still passes.

Rollback: `git checkout <SHA> -- .claude/skills/vault-lint/scripts z_Scripts/JS/e8-facts.js z_Extra/index`.

**Done 2026-11-28.** Lint 0 errors, 57 warnings (unchanged). `entities`, `edges`, `facts`, `canon.tsv` byte-identical to the baseline; `sessions.tsv` differs only by the new column (50 × The Hunt for Vecna). Export `entities.json`/`sessions.json` byte-identical. `roundtrip.js`: 323 files, 0 differ. Each new rule was negative-tested on a scratch copy (journal outside a campaign folder, unknown folder, party mismatch, misfiled prep, duplicate number). `e8-facts.js` resolves `S46 Duskferry` and refuses an unknown journal. Note: The Hunt for Vecna's campaign note has no `status` or `level_range`; S4 proposes them.

---

## S2 [J] The Curse of Strahd campaign note

Path: `1. DM Toolkit/Campaigns/Curse of Strahd.md`. Load `vault-note` first.

1. Create from `z_Templates/Templater/Campaign/Campaign.md`, so the infobox, header, and sections match the Hunt for Vecna note. If the template cannot run headless, copy the Hunt for Vecna note's scaffolding (everything that is not bible prose) exactly.
2. Frontmatter: `obsidianUIMode: preview`; `party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"`; `world: "[[4. World Almanac/Worlds/Eldoria.md|Eldoria]]"`; `tags: [campaign]`; `summary` (DM answer); `site_slug: "curse-of-strahd"`; `status: finished`; `level_range` (DM answer).
3. Propose the bible (D4) as numbered lines: Premise (the mists, Barovia, Strahd, ended S34), Tone (the "gothic and ominous" register), Power Level (level range, roster Faerah, Marin, Redgrave, Seluvis, Yevelda), Lines & Veils (copied verbatim), Fortunes of Ravenloft (moved here; the Hunt for Vecna note keeps a one-line pointer, since the item notes track holders), and a Timelines block rendering `COS` (D5). Write only the accepted lines.
4. Add `## Plan Changelog` with `- 2026-11-28: Campaign created by splitting S0–S34 out of The Hunt for Vecna (DM).`

Verify: lint, plus the DM opens the note in Obsidian and confirms the infobox renders.

Rollback: delete the note.

**Progress 2026-11-28.** DM answers: `level_range` "1–10"; summary drafted by the agent. Note created from the template scaffold with the approved frontmatter and an empty bible; lint 0 errors. Added (not in the original plan): `z_Scripts/Dataview/views/campaignNow.js` now reads only the campaign's own journal folder and lists active quests only on the active campaign, because it picked the party's latest session (S49) on every campaign note. Bible lines proposed; waiting on the DM.

**Done 2026-11-28.** DM accepted all 11 bible lines; written. The Fortunes list is now in both notes until S4 replaces the Hunt for Vecna copy with a pointer. Lint 0 errors; link-check clean for the note. Not yet checked in Obsidian.

---

## S3 [M] Move journals and prep notes

Paths: `1. DM Toolkit/Session Journals/`, `1. DM Toolkit/Session Prep/`, and every `.md` file that links a moved file.

**Move list (D1 after S34, D7):**

- Journals: S0–S34, 35 files, from `Session Journals/The Hunt for Vecna/` to `Session Journals/Curse of Strahd/`.
- Preps: the 31 files dated 2023-09-17 to 2025-12-21, from `Session Prep/The Hunt for Vecna/` to `Session Prep/Curse of Strahd/`. 15 preps (2026-01-11 to 2026-11-14) stay, one for each of S35–S49.

**Script** (`z_Extra/migration/split-move.js`, `--dry-run` first):

1. `git mv` each file in the move list (keeps history).
2. For each moved file, replace the exact string `<old folder>/<file name>` with `<new folder>/<file name>` in every `.md` file outside `5. Mechanics/`, `6. Resources/`, and `node_modules/`, in frontmatter and body. Match on the full file name followed by `.md`, `|`, `#`, or `]`, so that `S3 ` never matches `S30`–`S34`. Plain string replacement keeps the body byte-identical apart from the replaced paths (working rule 6).
3. Print each changed file and a total count.

**Expected counts (dry run):** journal-path links: **122 in 58 files** (measured 2026-11-28 for S0–S34). Prep-path links: the dry run prints the count; it should equal the 18 `prep_notes` values on S16–S32 and S34, plus any `journal` back-links on the preps and any body links. Stop and ask if either count differs by more than a few (working rule 5).

Links by note name only (`[[S12 Sanctuary]]`) keep resolving and are not touched.

Verify:
- `lint.js --summary`: 0 errors. `unresolved-link` would mean a missed path; `journal-folder-campaign` would mean a misfiled journal.
- `buildIndex.js`: `sessions.tsv` shows Curse of Strahd for S0–S34 and The Hunt for Vecna for S35–S49. `facts.tsv` `learned_by` values are identical to the S0 baseline (compare the files).
- `git diff --stat -M` shows 66 renames and only link-line changes elsewhere.
- The DM opens S12, S34, and one NPC with a pre-S34 `learned` fact in Obsidian, and creates (then deletes) a test journal from the template, which should file into The Hunt for Vecna as S50.

Rollback: `git checkout <SHA> -- "1. DM Toolkit" "3. The Party" "4. World Almanac" z_Extra/index`, then `git clean -fd "1. DM Toolkit/Session Journals/Curse of Strahd" "1. DM Toolkit/Session Prep/Curse of Strahd"`.

**Done 2026-11-28** (rollback SHA `832b88988f`). Dry run and real run agreed: 35 journals and 31 preps moved with `git mv` (66 renames); 122 journal-path and 18 prep-path links rewritten in 76 files, exactly 140 lines changed (no other line touched; `2. Scratch Notes/ZZ FactsTable Test.md` was one of them). Folders now hold 35/15 journals and 31/15 preps. Lint 0 errors, 57 warnings. `facts.tsv` and `canon.tsv` byte-identical to the baseline; `edges.tsv` identical after mapping the moved paths, apart from Curse of Strahd's own `party` and `world` edges (from S2); `sessions.tsv` campaigns S0–S34 / S35–S49. Export byte-identical. Skipped by design: `.obsidian/`, `.claude/`, `z_Extra/Vault Design/`, `z_Extra/index/` (rebuilt). The Obsidian checks (three notes, test journal from the template) are the DM's.

**Obsidian follow-up (2026-11-28).** Moving files with `git mv` while Obsidian was open left Dataview's index without the 35 moved journals (the vault and metadata cache had them; `dv.pages("#session-journal")` returned 15). That emptied Curse of Strahd's Now panel. Fixed by reloading the Dataview and Datacore plugins (`obsidian plugin:reload id=dataview`, `id=datacore`): both then saw 50 journals and 46 preps. **Any later batch that moves or renames files outside Obsidian must reload both plugins (or restart Obsidian) afterwards.** The DM's test journal landed in The Hunt for Vecna even with `active_campaign` set to Curse of Strahd. Every link form resolves to Curse of Strahd in the rebuilt index, so the stale index is the likely cause, but this was not confirmed: the DM re-runs the test. **Re-test passed (DM).**

**Template follow-up (DM, 2026-11-28; added to S3).** The Session Journal and Session Prep modals now ask **Campaign** (pre-filled with the active campaign; the party comes from the campaign) and a **required Date**, replacing Party and an optional Date that defaulted to today. Session numbers are one past the party's latest journal in any campaign (they used to restart per campaign folder, which produced duplicates). The journal carries `fc-date` and `party_level` from the party's latest journal and `timelines` from the campaign's own latest journal. The prep-note lookup searches only the campaign's prep folder. Filing into a `finished` campaign asks first. Shared code: `templateInit.js` (`sessionContext`, `campaignChoices`, `confirmIfFinished`; `openForm` passes options such as `values` through) and `formFields.pageSelect`. The helpers were exercised in Obsidian against the live index; the modals themselves are the DM's to check.

---

## S4 [J] The Hunt for Vecna campaign note

Path: `1. DM Toolkit/Campaigns/The Hunt for Vecna.md`.

Propose, then write only the accepted lines:

1. `summary`: keep it (it bridges from Barovia and reads well as the opening of the second campaign), or trim the Barovia clause now that Curse of Strahd has its own summary. Default: keep it.
2. Premise: one sentence noting that the Barovia chapter is the Curse of Strahd campaign, linking `[[Curse of Strahd]]`. The S33 Locked Canon bullets stay; they are this campaign's premise.
3. Fortunes of Ravenloft: becomes a pointer to the Curse of Strahd note, if D4's move was accepted.
4. Active Threads: the Baba Lysaga line says "unresolved from the Curse of Strahd arc". Link it to the campaign note; no other wording change.
5. Timelines block: `COS` → `HFV` (D5).
6. Frontmatter it lacks today: `status: active`, and `level_range` (DM answer).
7. Plan Changelog: `- 2026-11-28: S0–S34 split out into the Curse of Strahd campaign; this campaign runs from S35 (DM).`

Rollback: `git checkout <SHA> -- "1. DM Toolkit/Campaigns/The Hunt for Vecna.md"`.

**Progress 2026-11-28.** Proposal sent to the DM. Item 5 (Timelines `COS` → `HFV`) is proposed for S5 instead, so the campaign note's timeline is not empty between batches. Flagged, not resolved: the bible's Power Level says level 10, and S49 (wrapped) records `party_level: 11`.

**Done 2026-11-28.** DM accepted lines 1–7 and resolved the flag: the party is level 11, so the Power Level line now says 11 (plan text; S49 unchanged). Written: `summary` kept; Premise sentence; Fortunes list replaced by a pointer; Baba Lysaga link; `status: active`; `level_range: "10–"` (open upper end, from the S34 end level, since the DM gave no upper bound); two Plan Changelog lines. Lint 0 errors.

---

## S5 [J then M] Timelines (D5)

Paths: S35–S49 journals, `3. The Party/Parties/Midnight Covenant.md`.

`timelines` is display metadata, not a recorded fact, but it sits on wrapped journals, so the DM approves the batch as a whole.

1. With `fm.js`: in S35–S49, `timelines: [COS]` → `timelines: [HFV]`. Expect 15 files.
2. Party note body, Timelines tab: render `COS` then `HFV` (two `aat-vertical` blocks under subheadings). Exact string replacement.
3. Update the `timelines: [COS]` example in `vault-note/references/campaign-schemas.md` to say a journal's timeline is its campaign's.

Verify: the DM opens both campaign notes and the party note in Obsidian and checks that each timeline shows the right sessions.

**Progress 2026-11-28.** Script `z_Extra/migration/split-timelines.js`; dry run: 15 journals, each output equal to the raw file with only `COS` → `HFV` under `timelines` (S47 and S48 also lose a trailing space after `timelines:`). Changed from the plan: the party note uses one block `COS,HFV` (the timeline plugin's block separator is `,`), which renders both campaigns as one chronology, instead of two blocks. The Hunt for Vecna campaign note's block `COS` → `HFV` moved here from S4. Not touched: `z_Templates/Templater/Party/Party Dashboard.md` renders a timeline named after the party, a separate convention no note uses. Waiting on the DM's approval.

**Done 2026-11-28 (DM approved).** 15 journals retagged; the diff is exactly 15 `COS` → `HFV` lines plus the two trailing-space lines. Campaign note block `HFV`; party note block `COS,HFV`; the schema example (session 48) now reads `timelines: [HFV]` with a comment naming both. Lint 0 errors, 57 warnings; `facts.tsv`/`canon.tsv` identical; roundtrip 0 differ; export byte-identical. Dataview and Datacore reloaded; Dataview counts 34 `COS` (S0 has no timeline, as before), 15 `HFV`. `entities.tsv` changes only by The Hunt for Vecna's new `status` (from S4). Rendering is the DM's to check.

Rollback: `git checkout <SHA> --` the 15 journals and the party note.

---

## S6 [M] Exporter: sessions carry their campaign (D2, D6)

Path: `.claude/skills/vault-lint/scripts/export.js`, `.claude/skills/vault-lint/SKILL.md`.

1. Each exported session gains `campaign: <site_slug of its campaign>`, taken from `model.campaigns`. Fail the export if a published session's campaign has no `site_slug`.
2. `meta.json` gains `campaigns: [{ name, slug, summary, status, levelRange, firstSession, lastSession }]` for every campaign of the party, ordered by first session. `summary` goes through `convertText`, like the existing top-level summary. The top-level `campaign`/`slug`/`summary` fields stay as they are (the home campaign, D6), so the current site keeps building.
3. No change to which entities, facts, relationships, or images are exported (one compendium, D2).
4. Dry run: add a `Campaigns` section listing each campaign and its session range.
5. `vault-lint/SKILL.md`: document `meta.campaigns` and `session.campaign`.

Verify: run the exporter into a scratch folder and diff against the S0 baseline. Expect `entities.json` unchanged, `sessions.json` changed only by the new `campaign` field, and `meta.json` changed only by `campaigns` (and `exportedAt`). Any other difference is a stop.

Rollback: `git checkout <SHA> -- .claude/skills/vault-lint`.

**Done 2026-11-28.** Against the S0 baseline: `entities.json` and `images/` byte-identical; `sessions.json` identical once `campaign` is removed (placed after `slug`; `curse-of-strahd` S0–S34, 35 sessions; `hunt-for-vecna` S35–S49, 15); `meta.json` identical apart from `campaigns` and `exportedAt`; no raw vault syntax in `campaigns`. Dry run: nothing new is visible, plus the new Campaigns section. The site's current `data-contract` and `export` tests pass on the new export (40 tests; `data/` restored afterwards, clean). Missing-`site_slug` guard tested on a scratch copy. `vault-lint/SKILL.md` documents `session.campaign` and `meta.campaigns`.

---

## S7 [M] Docs and agent guidance

Paths: `CLAUDE.md`, `.claude/skills/vault-note/references/campaign-schemas.md`, `.claude/skills/vault-note/references/folders-tags.md`, `.claude/skills/session-wrap/SKILL.md`, `.claude/skills/session-prep/SKILL.md` (only if they name the journal folder).

1. `CLAUDE.md` "Active campaign, world, party": add one sentence. A party can run through more than one campaign; a journal's campaign is its folder; session numbers continue across campaigns; `active_campaign` names the one being played.
2. `campaign-schemas.md`, session journal: "The campaign is the folder; never add a `campaign` field. Numbering continues across a party's campaigns." Campaign: "One note per campaign; several may share a party. The finished one has `status: finished`."
3. `folders-tags.md`: no path change; check that the `<Campaign>` placeholders read correctly.
4. `grep -rn "The Hunt for Vecna" .claude z_Scripts z_Templates`. Every remaining hit must be an example (S46 in `knowledge-model.md` and `relationships.md` stays valid) or the active-campaign value.

Rollback: `git checkout <SHA> --` the listed files.

**Done 2026-11-28.** `CLAUDE.md`: the multi-campaign sentence, and `sessions.tsv` row now names party and campaign. `campaign-schemas.md`: journal (folder is the campaign; numbering continues; duplicate rule) and campaign (one note per campaign; `finished`; folder lint rules). `folders-tags.md`: already correct, unchanged. `session-wrap`, `campaign-planner`, `dm-assistant`: no folder or numbering assumptions; unchanged. `session-prep/SKILL.md` and `agents/table-assistant.md`: placeholders now say the template asks for the campaign / the active campaign's folder. Remaining `The Hunt for Vecna` hits in `.claude`, `z_Scripts`, `z_Templates`: the S46 examples (still valid) and this split's own text.

---

## S8 [M] Site (5e-vault-site, separate repo)

Run as an OpenSpec change in that repo (`openspec/changes/`). Runs after S6 is merged to vault `main`, because the sync workflow exports from `VAULT_REF` (default `main`). The site must tolerate both the old and the new export until then.

1. `gatsby/export.ts`: `ExportSession.campaign?: string`; `ExportMeta.campaigns?: ExportCampaign[]`. `sessionNodeData` passes `campaign` through; `campaignNodeData` is unchanged.
2. `onCreateNode.ts`: emit one `CampaignPart` node per `meta.campaigns` entry (name, slug, summary, status, levelRange, firstSession, lastSession). Add `Session.campaignPart` in `createSchemaCustomization.ts`/`createResolvers.ts`, matching by slug.
3. `src/pages/sessions.tsx`: group sessions under each campaign's name and summary, newest campaign first. Session URLs (`/sessions/<slug>`) are unchanged.
4. `src/pages/index.tsx` / `campaign-overview.tsx`: the hero stays on the home campaign. Below it, a "Campaigns" strip shows each campaign's name, summary, status, and session range, linking to its group on the sessions page.
5. `gatsby/data-contract.test.ts`: when `meta.campaigns` exists, every session's `campaign` is a slug in it, every campaign has at least one session, and session ranges do not overlap.
6. `TODO.md`: append to the URL locked-decision row: "*(2026-11-28: two campaigns, one party, one compendium. Root URLs still hold; campaigns group sessions, they do not prefix routes.)*" Nothing else in the locked table changes.
7. `scripts/export-vault.mjs` and the workflow: no change (D6).

Verify: `yarn test`, `yarn build`, `yarn dev`. Check that the sessions page shows two groups (S0–S34 and S35–S49), that S12 and S46 detail pages still resolve at their old URLs, and that the entity count matches the S0 baseline.

Rollback: revert the change's commits in the site repo. The vault export stays compatible with the old site (S6 only adds fields).

**Progress 2026-11-28 (built before the vault merge, at the DM's request).** Site branch `campaign-parts`, OpenSpec change `openspec/changes/site-groups-sessions-by-campaign/` (proposal, tasks). Implemented as planned; `data/` refreshed from vault `campaign-split@daa1729b34` (only `meta.json` and `sessions.json` changed). Tests: 43 pass on the old export (campaign checks skipped), 45 on the new one. Build passes; no lint errors in the changed files (repo-wide lint noise comes from the untracked `vault/` folder). Checked in the browser on the production build: `/sessions` shows The Hunt for Vecna (S49–S35, 15) above Curse of Strahd (S34–S0, 35); the home strip links to `/sessions/#<slug>` and lands on the group; S0, S12, S46 resolve at their old URLs; no console errors. Not changed: the site title and description still name The Hunt for Vecna (DM's call). Order risk: if the site branch merges before the vault's `main` has the split, the daily sync replaces `data/` with an export without campaigns and `/sessions` falls back to the flat list until the vault merge. Not committed.

---

## S9 [M] Close

1. `lint.js --summary` (0 errors), `buildIndex.js`, and `export.js --dry-run` against the committed site data: no new entities, facts, or relationships, only the new session field.
2. Delete `z_Extra/migration/split-move.js` (and the folder if it is empty).
3. The DM resumes Obsidian Git. One commit per batch, messages in the existing style, e.g. `split(S3): Curse of Strahd journals and preps moved; learned paths rewritten (DM 2026-11-28)`.
4. Record the outcome in §1 and mark this plan **done**.

**Done 2026-11-28.** Deleted `split-move.js` and `split-timelines.js` (the folder is gone). Lint 0 errors, 57 warnings, the S0 baseline. `facts.tsv` and `canon.tsv` byte-identical to the S0 baseline: no fact text or learned value changed anywhere in the split. Roundtrip 0 differ. Export dry run against the site branch's `data/`: nothing new. A fresh export is byte-identical to the site branch's `entities.json`, `sessions.json` and `images/`, and to its `meta.json` apart from `exportedAt`.

**Commits.** Vault `campaign-split`: `832b88988f` (S1–S2), `6a6cc87a5d` and `28b136095e` (S3 and the template follow-up), `8e248d3406` (S4), `ad75ab637f` (S5), `daa1729b34` (S6), `6db209755e` (S7), and the S9 commit. Site `campaign-parts`: `6d6dabf` (data), `3561319` (feature).

**Remaining, outward-facing (DM):** merge vault `campaign-split` into `main` and push; then merge site `campaign-parts` into `main` and push (Vercel deploys); switch Obsidian back to `main` and resume Obsidian Git. The site title still names The Hunt for Vecna (DM's call).

---

## What does not change

- Any `revealed`, `public_name`, `reveal`, `summary`, fact text, `learned` session, `locked` flag, or `## Public` section.
- Quest notes: all six are Hunt for Vecna quests, and their state is keyed by party.
- PC notes and the party note, apart from the Timelines tab (S5).
- `Configuration.active_campaign`.
- Session numbers, and session and entity URLs on the site.
- `5. Mechanics/` and `6. Resources/`.

## Batch order

S0 → S1 → S2 → S3 → S4 → S5 → S6 → S7 → (vault `campaign-split` merged to `main`) → S8 → S9. S4 and S5 can swap. S8 cannot run before S6 is on vault `main`.
