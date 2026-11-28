Continue the vault migration in this repo (5e-vault, branch v2). Read CLAUDE.md and z_Extra/Vault Design/03 Migration Plan.md first; load the vault-note skill before any note write.

## Where things stand (2026-11-27)
Done and committed: everything through G1, and G2 for S1-S48 (one-pass review z_Extra/migration/g2-review-S31-S48.md; sittings 7-10, last commit 438c18b8e5). Wrapped: S1-S40, S43-S45, S47, S48. Lint 0 errors, 60 warnings (ledger-entity-undecided 2: Tavish). Check git status first; the tree should be clean apart from .obsidian/.

## Next
Finish G2 (S41, S42, S46 wraps, waiting on the DM), then G3.
- Tavish Ironwood (new note, line 68) needs a reveal decision and summary; then wrap S42.
- S41: the items the party kept are deferred (DM); wrap after.
- S46: the Tallyman scene and Naerissa's story were drafted into the summary and body from the DM's account; wrap once the DM has read them.
- S48 needs a title that covers meeting Izek again (rename with g2-rename.js "<old>" "<new>").
- Open: The Ones Who Were Forgotten `completed`?; Skull of Argynvost `location` still Argynvostholt (found in Ravenloft's rubble); Naerissa's two facts and her Unbroken Circle edge, and Reyes's route fact: learned S46?; Greyfen Hollow is downriver of Duskferry, which is upriver of Bruokdon: confirm the geography.

## How I work with you
- Proposal first: numbered lines, each with the quoted source passage. I answer by number; write only accepted lines. Silence on a line is not acceptance. If I only list exceptions, the rest are accepted.
- Flag contradictions between notes and stop; never pick a side. I sometimes misspeak; check the journals and confirm before writing.
- One commit per batch, prefix migration(<batch>). After writing, verify with a node script that only the intended frontmatter keys changed and bodies are byte-identical, then run lint.js and buildIndex.js. Commit the index with the change. No git stash or tree-wide git commands mid-batch.
- Node is managed by mise. Edit frontmatter through z_Extra/migration/fm.js. Facts via z_Extra/migration/e8-facts.js <sitting.json> ("locked": false omits locked). New notes: render the Templater template statically (see g1-houses.js for an NPC, e7-quests.js for quests).
- A learned fact needs its entity revealed with a summary, or lint errors (learned-on-unrevealed). Propose the reveal and summary with the fact.

## Settled this session
- Creatures live in 4. World Almanac/Creatures (story-creature). The Amber Wardens `serves` the Silent Ascendency.
- Arc notes: The Hunt (top arc), Act I - The World-Truth Working, Act II - The Ascension Rite. Quests keep `pcs` for personal threads only.
- Vallaki is run by a council of elders, Urwin Martikov head elder. The Vallakovichs are alive in the Village of Barovia. Fiona, Nikolai, and Karl Wachter are captured at Vallaki.
- House von Zarovich: Rahadin and Strahd's brides; only Anastrasya and Gertruda survive. Fiona is not a member.
- Emil leads the Children of Mother Night; Kiril (dead) is a former member.
- The Nameless God of Secrets may be Vecna; not decided.
- All Martikovs (incl. Danika) are wereravens; race links 5. Mechanics/Bestiary/Humanoid/Wereraven (VRGR).md.
- Savid is dead (S17), no location. Lydia and the Vallakovichs are in the Village of Barovia. Izek serves Vecna is former.
- The Well of Many Worlds is planned, not yet given (active false). Gadof no longer makes Izek dolls. Emil leads the pack; Zuleika stands with him.
- S23 party present: Redgrave, Seluvis, Yevelda, Marin, Faerah; Seluvis pulled the hut gem.
- G2 pattern: write a spec (see g2-s2/spec.json, g2-s9/spec.json) and run g2-apply.js <spec> (party_present: [PC names] for non-default rosters; replace_summary: true to overwrite), g2-extras.js <edits.json> for field sets and exact text edits, g2-verify.js to list changed keys, (ledgers, party, body fill, reveals, public_name, learned edges, wrap), then e8-facts.js <facts.json>. Every entity added to a ledger needs a reveal decision and summary in the same proposal. Many ledgers were name-matched from embedded prep: check each NPC against the record (summary, Events, New NPCs, End of Session Notes), never the Plan or Keep in Mind. Unfilled bodies get filled from the summary, drafted in the proposal. party_present S1-S30: all PCs but Wisp and Roark (DM); they first appear S36. Mechanics items (magic items, notable loot) go in journal items ledgers (DM). Izek travels with the party S12-S16; from S16 he stays with Ireena at Van Richten's Tower (DM), so he is not in S17+ ledgers unless a journal names him. e8-facts.js takes "rumor": false. In body links, Strahd needs [[Strahd Von Zarovich (COS)|...]]; run z_Scripts/JS/link-check.js on new text.
- S23: Strahd took Ireena from Van Richten's Tower and left it in ruin (fact only, no status field). Later the party waved Khazan's Wand of Secrets and the tower slowly began to rebuild itself (DM): file it in the session the journals record it.
- Yester Hill Axe: Yevelda bought it in Krezk (S26). The axe from the Gulthias Tree (S29) is the Blood Rage Axe (S36 "Bloodrage Axe"); it has no note, plain text only (DM).
- The wizard from the S27 portal is Mordenkainen (The Mad Mage Of Mount Baratok (COS)), improvised for a visiting player; revealed as public_name "The Portal Wizard" (DM). Remove the public name only when a journal shows the party learning who he is.
- The Martikovs at the Wizard of Wines (Davian, Elvir, Adrian, Stefania, Dag) were met S27; their Keepers membership edges are still unlearned.
- NPC notes have no Plan Changelog section; plan changes to NPCs are logged in the commit message.

## Deferred to the S49 wrap (raise each as a proposal line)
- Planes (Limbo etc.) should not be location notes; a new entity type may be needed. That is a schema change (folder, tag, template, note_fields) and needs my approval.
- 2. Scratch Notes/S49 Live Session - Improvised Facts.md lines 9-11 still say "Proposed" (Limbo landing, the Hand stabilizes Limbo, Izek loses the Hand's powers).
- Izek's locked fact "…the party freed him from Vecna's control (S49)" is written unlearned; I said the party knows it. Set learned to the S49 journal once it exists.
- Izek's DM text is out of date: Plot Hooks says Marrow's corpse is "still sitting uninvestigated" (Redgrave took the gem in S44); Hidden Details says flip partyRelationships from Friendly "after Greyfen Hollow"; Hidden Details (moved from secrets) ends "Yevelda Ovak does not know any of this yet."
- Izek facts F2-9 to F2-13 (arm is a gift from Vecna, the Hand of Vecna, Vecna speaks through it, amber soul-craft, knows what the distillate is for) are unlearned; decide in the wrap what the party learned.
