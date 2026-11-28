Continue the vault migration in this repo (5e-vault, branch v2). Read CLAUDE.md and z_Extra/Vault Design/03 Migration Plan.md first; load the vault-note skill before any note write.

## Where things stand (2026-11-28)
Done and committed: everything through G3. G2 closed (S41 wrapped, 2546696f8f); G3 closed (S44 log filed, S49 wrapped as "S49 Willed Into Being", cc2b6c6599). Every played journal is wrapped; state.md shows no unfiled logs. New location type `plane` (00946eeb4d): 4. World Almanac/Planes, tags plane + location, template World Building/Plane.md; Limbo is the first note. Lint 0 errors, 57 warnings. Check git status first; the tree should be clean apart from .obsidian/.

## Next
1. Open S49 follow-ups (below), then H1-H7.

## Open S49 follow-ups (raise each as a proposal line)
- S49 ledger links 5. Mechanics/Items/Hand Of Vecna.md; the story item 4. World Almanac/Items/The Hand of Vecna.md already exists (holder Vecna, unrevealed). Proposal: swap the ledger entry (wrapped journal: DM must reopen it, or note under Errata) and hold the story item back (revealed: false).
- Izek DM text (line 26 of the S49 wrap): DM gave the facts (left arm intact, no amber veining, fully human); final wording not yet approved. Drafts: description, goals, Plot Hooks (strike the Marrow's-corpse clause), Hidden Details (replace the scene block, Party relationship paragraph, and "Yevelda does not know" line with one dated S49 line; keep the arm's-origin paragraphs and the bible-dependency note).
- Izek stat block: the CR 17 block was for the Hand; DM said "maybe it is no longer needed". Propose removing the statblock and monster/cr, monster/size, monster/type facet tags, or replacing it with a plain human block.
- Izek facts F2-9 to F2-13 stay unlearned (DM accepted).

## Deferred to a later session (DM, 2026-11-28)
- Campaign updates: rework Act II Arc 3 "Claim a Vessel" (Izek is no longer a candidate; Vecna has the Hand back). Options offered: A the Hand seeks a new bearer (Anastrasya), Izek as informant; B Vecna reclaims a trace in Izek (now ruled out: no veining left); C Redgrave as counter-vessel / the Order notices his Limbo remaking. Recommended A+C. Touches the bible's Act II Arc 3, Yevelda and Redgrave tie-ins, the Act II quest step; each change gets a Plan Changelog line.
- The Well of Many Worlds: Limbo leg needs rethinking (Plan Changelog note written).

## How I work with you
- Proposal first: numbered lines, each with the quoted source passage. I answer by number; write only accepted lines. Silence on a line is not acceptance. If I only list exceptions, the rest are accepted.
- Flag contradictions between notes and stop; never pick a side. I sometimes misspeak; check the journals and confirm before writing.
- One commit per batch, prefix migration(<batch>). After writing, verify with a node script that only the intended frontmatter keys changed and bodies are byte-identical, then run lint.js and buildIndex.js. Commit the index with the change. No git stash or tree-wide git commands mid-batch.
- Node is managed by mise. Edit frontmatter through z_Extra/migration/fm.js. Facts via z_Extra/migration/e8-facts.js <sitting.json> ("locked": false omits locked). New notes: render the Templater template statically (g3-s49/new-notes.js for a plane or item, g2-s41/new-items.js for items with DM Notes, g1-houses.js for an NPC, e7-quests.js for quests).
- A learned fact needs its entity revealed with a summary, or lint errors (learned-on-unrevealed). Propose the reveal and summary with the fact.
- Search entities.tsv by substring, not exact name: story items may carry "The" (The Hand of Vecna).

## Settled (still relevant)
- Creatures live in 4. World Almanac/Creatures (story-creature). Planes live in 4. World Almanac/Planes (plane).
- Arc notes: The Hunt (top arc), Act I - The World-Truth Working, Act II - The Ascension Rite. Quests keep `pcs` for personal threads only.
- The Nameless God of Secrets may be Vecna; not decided.
- Redgrave's god is Gond (5. Mechanics/Deities/Forgotten Realms Gond.md); no PC → deity edge convention exists, so it is plain text and a learned fact on Redgrave.
- The Cinderworks sits in Greenfall (location), not Bruokdon. Ashcombe was never mentioned at the table; the S44 wagon was bound for The Cinderworks.
- Lyssandra's Pendant: works like a sending stone; Roark holds it, Lyssandra the other half; given on the trip to Corwin Vantor (learned S44).
- S41 items (Penguin Token, Trollwax, Book of Epic Boredom) are in the party's Bag of Holding; holder is the party note.
- NPC notes have no Plan Changelog section; plan changes to NPCs are logged in the commit message.
- In body links, Strahd needs [[Strahd Von Zarovich (COS)|...]]; run z_Scripts/JS/link-check.js on new text.
