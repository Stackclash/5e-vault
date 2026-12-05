---
obsidianUIMode: preview
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
world: "[[4. World Almanac/Worlds/Eldoria.md|Eldoria]]"
status: active
level_range: "10–"
arc: "[[3. The Party/Quests/The Hunt.md|The Hunt]]"
tags:
  - campaign
summary: "Drawn into the mists of Barovia, the Midnight Covenant destroyed Strahd von Zarovich, only to learn that his fall was the last thing Vecna needed to break free of his amber prison. Now, in the lands beyond the mists, they hunt Vecna and the followers working in his shadow before he can bring the ruin he promised upon the world."
site_slug: "hunt-for-vecna"
---
> [!infobox]
> ###### Summary (player-safe)
> `INPUT[textArea:summary]`
> ###### Setup
>  |
>  ---|---|
> **Party** | `INPUT[suggester(optionQuery(#party)):party]` |
> **World** | `INPUT[suggester(optionQuery(#world)):world]` |
> **Status** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'status'})` |
> **Level range** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'level_range'})` |
> **Arc** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'arc'})` |
> **Site slug** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'site_slug'})` |
> ###### Now
> `$=await dv.view('views/campaignNow', {current: dv.current()})`
```dataviewjs
await dv.view('views/entityHeader', {current: dv.current(), pronounced: false})
```
`$=await dv.view('views/sectionBar', {current: dv.current(), level: 1})`

## Public Premise
> [!div|no-t clean]
> `INPUT[textArea:summary]`

> [!abstract] Campaign Bible
> This note is the campaign bible. Agents (`dm-assistant`, `world-builder`, `story-creator`, `encounter-builder`) read it for tone, power level, and content boundaries before generating anything. Locked canon here is fixed unless the DM reopens it. Where a section is marked *(TODO)* or is silent, agents ask rather than assume.

# Story Path
```dataviewjs
await dv.view('views/campaignRoadmap', {current: dv.current(), mode: 'path'})
```

# Premise

The **[[Midnight Covenant]]** unknowingly freed **[[Vecna]]**, the Whispered One. In the halls of Castle Ravenloft, [[Redgrave]] drove the final blow into Strahd von Zarovich, drawing his soul out with the Amulet of Ravenkind and a stake through the heart. As the castle fell, a beam of purple energy erupted from Mount Ghakis, where the Amber Temple lies — Strahd's death was "the final piece," a voice told them, that broke the seal binding Vecna inside. It promised ruin to come, and named itself (S33). The party knows this; it's the reason the hunt bears his name.

The campaign is set in the world of **[[Eldoria]]**. Barovia's mists are behind them — the current arc centers on **[[Bruokdon]]**, where the party researches Vecna at the Umbral Athenaeum and closes in on the **Silent Ascendency**, his mortal network, while Vecna works to force his ascension into the **God of Truth** and rewrite reality itself. The Barovia chapter (S0–S34) is the [[Curse of Strahd]] campaign; this one runs from HfV S1.

> [!note] See **The Hunt — Campaign Arc** below for the full stage-by-stage roadmap, and **Character Tie-Ins** for how each PC's thread intersects it.

# Tone

**Epic, high-stakes, and gritty — with room to breathe.**

- **Epic & high-stakes.** The endgame is cosmic: a god-tier villain reshaping reality. Choices carry weight far beyond the party. Play up scale, dread, and the sense that the world itself is at risk.
- **Gritty & grounded.** Consequences stick. Resources, wounds, and losses matter; victories cost something. Avoid tidy, consequence-free resolutions.
- **Mixed with levity.** The core is serious, but leave space for banter, character moments, and lighter beats between the dark ones. Humor punctuates the tension — it doesn't undercut it.

Register: gothic and ominous in Barovia; grander and more mythic as the Vecna arc surfaces.

# Power Level

- **Party:** 5 active PCs at **level 11** (tier 3). Roster: [[Faerah Duskrane]] (Drow), [[Redgrave]] (Warforged Envoy), [[Roark Battleborn]] (Human), [[Wisp]] (Awakened Cat), [[Yevelda Ovak]] (Human). [[Marin]] and [[Seluvis Felo'melorn]] are currently inactive.
- **Lethality: hard but survivable.** Encounters should genuinely threaten the party, but rarely kill outright without bad luck or bad decisions. Player death is on the table as a consequence, not a baseline expectation.
- **Encounter budgeting:** use the Lazy DM (Sly Flourish) encounter benchmark — the same method surfaced in the [[Midnight Covenant]] infobox. Verify current level and active roster from the party note before building fights.
- **Magic / rewards:** significant artifacts are in play via the Fortunes of Ravenloft ([[Tome of Strahd]], [[Sunsword]], [[Holy Symbol of Ravenkind]]). Treat major magic items as story-weighted rewards, not routine loot.

# Lines & Veils

Content-safety boundaries every agent must respect.

**Lines (never depicted or used as a plot element):**
- Sexual violence.

**Veils (may exist in the fiction, kept off-screen — fade to black):**
- Romance and intimacy: relationships can develop, but intimate scenes are not depicted.

> [!note] Revisit this list with the table as the campaign continues; add lines/veils as needed.

# The Villain: Vecna

### End Goal: become the God of Truth and dominate reality itself

Vecna's endgame isn't just a spell — it's staking a claim on a cosmic domain-slot that doesn't exist yet.

1. **Prove the concept** — *done.* [[Thornmere]] (see DM-only note below) was a small-scale prototype — proof his truth-magic works at village scale. The party doesn't know he caused it, and doesn't know it was only a test run.
2. **Harvest raw power** — *active.* The Silent Ascendency, his mortal network, is buying up far more stolen magic items than [[Lord Caldris Velmont]]'s smuggling ring normally moves, siphoning their magical energy toward the ascension — and, per HfV S8, has escalated to targeting the party's own accumulated magical power directly.
3. **The World-Truth Working** *(Act I climax)* — force a compulsion to truth onto most or all of the world. At that scale and permanence, Truth stops being "a thing that happens" and becomes a metaphysical constant — a cosmic domain-slot on par with Death or Time. Reality "needs" a God of Truth once that domain exists. The Working's own wording carries a built-in exception letting Vecna alone define what "true" means while everyone else is bound to it — that hypocrisy is both the point and the mechanism by which he stakes his claim on the vacancy the ritual creates.
4. **Claim a vessel** — *upcoming.* Weakened and newly escaped, Vecna needs a physical anchor or champion to act fully in the material world. As of HfV S15 he has [[The Hand of Vecna]] back: Redgrave cut it from Izek and it escaped to its master, so Izek is no longer his instrument and the Hand is free to seek a new bearer (see the open Plan Changelog item on Act II Arc 3).
5. **The Ascension Rite** *(Act II climax, the endgame)* — Vecna formally executes and validates his claim on the Truth-domain, becoming its god. Because the claim isn't honestly won — it rests on an exception to his own law — it's contestable: see **The Hunt — Campaign Arc → Endings**.

> [!warning]- DM only — Vecna's methods (party unaware)
> As Vecna departed [[Barovia]], he tested his truth-manipulating magic on the town of [[Thornmere]] in [[Greenfall]] — a small-scale prototype for the World-Truth Working, not the working itself:
> - He erased [[Eamon Morcant]] from the villagers' memories, making a man who had lived there his whole life into a shunned "stranger." The spell succeeded.
> - The town's children instead "knew too much truth" — retaining impossible knowledge of the party's deeds in Barovia, an unintended overflow of the same magic that likely echoes at civilizational scale when the World-Truth Working completes.
>
> The party broke the rune beneath Eamon's house (HfV S1), restoring the villagers' memories and curing the children — but **they do not know Vecna was responsible, or that Thornmere was only a test.**

# The Hunt — Campaign Arc

The party's journey to stop Vecna unfolds across **two acts, each built around one of Vecna's two rituals** (see The Villain: Vecna, above). Vecna's plan keeps advancing on its own timeline regardless of which stage the party is in — these are the party's moves, not his. Stage numbers are pacing scaffolding, not a railroad — treat each as a situation, not a fixed scene order. Arcs marked *Breather* are deliberately low-stakes: room to explore consequences, spotlight a PC, and let tension recover before the next climb.

## Act I — The World-Truth Working

Ends with the party's first direct fight against Vecna — and they **lose**. He is functionally unstoppable while completing the ritual; the fight is a wall by design, not a balance failure.

1. **Harvest Power — [[Bruokdon]]** *(complete, HfV S6–S10)* — unmasking [[Lord Caldris Velmont]] and the Umbral Athenaeum smuggling ring exposed the Silent Ascendency's item-energy pipeline. Closed out in HfV S10 with [[Marrow]] dead, its frame-man in custody, and the last Bruokdon shipment intercepted. Villain step 2. **Extended unplanned through HfV S11–S15** as [[The Second Ledger]]: the party followed the pipeline to the Cinderworks, Duskferry, and Greyfen Hollow, broke its endpoint, and freed Izek.
2. **Breather: Bruokdon aftermath** *(skipped — reusable as the Greyfen Hollow aftermath beat)* *(low stakes)* — fallout of unmasking Velmont, Council/city reaction, downtime. Candidate slot for a future Eilistraee-shrine side quest (see Active Threads) if the DM wants it here rather than saved for later.
3. **The Great Library** *(next — [[The Well of Many Worlds]])* — via the Well of Many Worlds, using the rule [[Professor Gousse Windcaller]] gives them to find each crossing themselves (Plane of Water → Feywild → Mechanus → Library), the party catches Silent Ascendency agents mid-operation at the Library. **What exactly they're after there is an open thread — no specific artifact/McGuffin is locked yet.** Hinge point: the party gets the real shape of Vecna's plan.
4. **Breather: processing the reveal** *(low stakes)* — a smaller personal beat — Roark/[[Martin Thricefold]], or a taste of [[Redgrave]]'s still-undefined Watchers over the Fallen. The bigger personal arcs are Act II's job. If the party followed Martin's pull to [[Lygarheim]] during the Well legs, the Roark beat has happened; otherwise it is Martin's recovery or the visit itself.
5. **Rising tremors** *(medium, investigative)* — a Thornmere-echo incident surfaces elsewhere, making the threat concrete again before the ramp-up. Not designed in detail yet — could be one scene or its own short arc.
6. **The Convergence** *(escalating)* — piecing together where and when Vecna will perform the Working, using intel from the Library operation and the power-harvesting pipeline. **This is where the actual casting site — distinct from the Library — gets identified.**
7. **The World-Truth Working** *(climax)* — the losing battle. Villain step 3. The ritual's severity at completion is set by two levers: how well the party disrupted the Library operation, and how much of the power-harvesting/soul-vessel pipeline they'd already dismantled. This severity carries forward into Act II's opening state and into how contestable Vecna's claim is at the very end of the campaign (see Endings, below).

> [!warning]- DM only — how the party survives the Working
> Three options are being kept live for the table; **do not pre-select** — pick whichever lands hardest when it happens:
> 1. Vecna's contempt — he's spent and doesn't bother finishing off mortals beneath his notice.
> 2. Ritual backlash — the Working's completion knocks the party out/scatters them, possibly with a lingering side effect echoing Thornmere's "too much truth" overflow.
> 3. A rescuer pulls them out at a cost, creating a debt.

## Act II — The Ascension Rite

Opens low-stakes: the post-Working world, and room to explore how it changed. Climaxes with the true, decisive final battle.

1. **Aftermath** *(low stakes)* — the post-Working world; its severity depends on how Act I's climax landed. Side-story room here.
2. **Breather/personal arc: The Underdark** *(low–medium)* — [[Faerah Duskrane]]'s sister resurfaces. Answers Eilistraee's stance on Vecna in the fiction rather than in advance.
3. **Claim a Vessel** *(rising)* — [[Izek Strazni (COS)|Izek Strazni]] and [[Anastrasya Karelova (COS)|Anastrasya Karelova]] as candidates. Personal stakes for [[Yevelda Ovak]] (rescue-or-mercy) and [[Redgrave]] (the Order of the Silver Dragon resurfaces here, recognizing the soul-craft in both him and the vessel network). Villain step 4.
4. **Breather/personal arc: The Eternal Watch** *(low–medium)* — [[Wisp]]'s master. Also where the Watch explains how domain-claiming actually works — this sets the rules for the finale.
5. **Rising tremors, part 2** *(medium, optional)* — signs Vecna is closing in on the Rite: vessel-binding side effects, the world reacting to an almost-god's presence.
6. **The Convergence** *(escalating)* — locating and racing to the Rite's nexus, using intel from the Eternal Watch and the vessel hunt.
7. **The Ascension Rite — Finale** *(climax)* — the true final battle. Villain step 5. Multiple possible endings — see below.

## Endings

Ritual 1 forces a global compulsion to truth and creates a vacant cosmic Truth-domain — and in the same act, stakes Vecna's claim to it, because the ritual's own wording exempts him alone from the truth it compels everyone else to. That asymmetry reads to the cosmos as the strongest available claim on the vacancy, even though it's a rigged cheat rather than an honestly total relationship to Truth. Ritual 2 is where Vecna formally executes and validates that claim.

**Because the claim isn't honestly won, it's contestable** — a rival claimant with a genuinely total, unhedged relationship to Truth could override Vecna's reservation at the Rite. How cleanly the World-Truth Working landed in Act I (a patchy, disrupted casting vs. a clean, near-total one) determines which of these are realistically on the table:

1. **Stop Vecna outright** — kill or banish him before the Rite completes; the vacancy dissolves unclaimed. Always available, regardless of Act I's outcome — the baseline win.
2. **Redirect the vacancy to a worthier claimant** — candidate: [[Wisp]]'s master, if the Eternal Watch have groomed a contingency candidate for exactly this scenario. Gated behind Act II prep — keeping him alive/stable and completing the Eternal Watch arc (Act II, Arc 4).
3. **Collapse the domain entirely** — destroy the vacancy so nothing can ever fill it. Cost: Truth-magic (Zone of Truth, Discern Lies, binding oaths, etc.) becomes permanently unreliable in the world. Requires specific knowledge from the Eternal Watch to even be an option.

# The Gods and the Hunt

How the gods are reacting to Vecna's plan. Plan, not canon: nothing here is locked, and the party knows none of it beyond what the PC tie-ins and their learned facts say. Eldoria's pantheon mixes custom gods (such as [[The Trickster God|Vargrim the Splitmask]]) with Forgotten Realms gods.

### Why the gods are afraid
- **The compact is an oath, and Vecna would judge oaths.** The non-interference compact is a binding promise among gods. Once a God of Truth exists, it rules on what is true, including whether an oath has been kept. Vecna would not just join the pantheon; he would sit in judgment over the compact itself, and his built-in exception means he alone would be exempt from it. Every other god bound, and only he can say what "bound" means.
- **They cannot simply stop him.** Vecna is not yet a god, so the compact does not bind him, and he works only through mortals, which is exactly where the gods may not tread. The first god to strike him directly breaks the compact for everyone, and that precedent frightens them more than he does.
- **Collapse frightens them too.** Ending 3 (collapse the domain) makes binding oaths unreliable, and the compact is a binding oath. Most gods want ending 1 or 2. Some want ending 2 with *their own* claimant, which turns "a worthier claimant" into a contest rather than a gift.
- **Domains are borders.** A new Truth domain takes ground from its neighbours: trickery, secrets, knowledge, justice, oaths. A god's reaction scales with how much of its ground it stands to lose.

### How the gods split
1. **The Abiders.** Keep the compact to the letter, even if Vecna rises. A broken compact is worse than one bad god.
2. **The Loophole-Workers.** Act only through mortals who *choose* to carry them. Vargrim (through [[Martin Thricefold]]), Gond (Limbo, HfV S15), and Eilistraee (Duskferry, HfV S12) have already done this to the party: this is the gods' war, happening on screen.
3. **The Tempted.** Gods of justice and order (Tyr is the obvious one) who see a world that cannot lie as no bad thing, and who hesitate or bargain. Divine friction without a divine villain.
4. **The Backers.** Gods quietly grooming their own claimant for the vacancy, competing with the Eternal Watch and [[Wisp]]'s master at the Rite.

### The PCs' gods
- **Vargrim the Splitmask ([[Roark Battleborn]]): most afraid, most active.** A world compelled to truth leaves a trickster no room to work. He also sees what the others miss: a liar crowned god of truth is a con, and cons can be called. He wants Roark at the Ascension Rite to expose the exception for what it is, which is how a genuinely total claimant gets its opening (see Endings) and how Roark becomes his father's hands.
- **Gond ([[Redgrave]]): insulted more than afraid.** The soul-vessels are stolen craft, and Redgrave was built from the same craft. Gond sees the Working as a machine, and machines can be taken apart. His answer in Limbo was itself a loophole: Gond did not act, Redgrave willed it. He may be testing whether Redgrave can *make* the counter, which feeds the open Act II Arc 3 option C (Redgrave as counter-vessel). *Proposed, not committed:* Gond keeps a presence or agent in Mechanus on the Well route ([[The Well of Many Worlds]]), a hook for that leg.
- **Helm (Redgrave's secondary, through the Watchers over the Fallen): shame.** *Proposed, not committed:* Helm is patron of the Eternal Watch, guardians whose watch failed, and the Watchers over the Fallen are Helm's lay offshoot. This would give Redgrave's undefined faction a purpose and tie it to Wisp's arc. Needs the DM's call, since it shapes what the Eternal Watch is.
- **Eilistraee ([[Faerah Duskrane]]): a dilemma, not a decided stance.** Her stance is still answered in the fiction at Act II Arc 2. Her temptation is that a world compelled to truth would strip Lolth's lies away before every drow, freeing her people at a terrible price. Lolth, a goddess of lies, stands to lose more ground than almost anyone and is enraged. Candidate answers to choose between in play: (a) she refuses, because truth that is compelled is not freedom; (b) she wavers, and Faerah's choices decide her; (c) she seeks a claimant of her own (a Backer).
- **[[Yevelda Ovak]] and [[Wisp]]** have no god. They meet this through others: Wisp through the Eternal Watch (and Helm, if that proposal is taken); Yevelda through [[Izek Strazni (COS)|Izek]], whose memory of serving Vecna is something both Backers and Abiders would want.

### Open
- [[The Nameless God of Secrets]] may or may not be Vecna (undecided; not settled here). If it is not, it is the god with the most ground to lose.
- Which gods, custom or Forgotten Realms, fill the Abiders, the Tempted, and the Backers, beyond those named above.

### Signs the party could notice (Act I Arc 5, Rising tremors)
- Divine answers come quieter or later; the gods are spending themselves holding their borders.
- Oath and truth magic misbehaves near Silent Ascendency sites.
- Rival clergies argue in public over whether a "God of Truth" would be so bad.

# Character Tie-Ins

How each PC's story hooks into the campaign. These are threads and open questions, not locked outcomes — develop them with the DM.

### [[Redgrave]]
- The soul within belongs to a member of the Order of the Silver Dragon — likely captured mid-investigation into Eludrax's soul-vessel experiments, the same forbidden soul-craft that (unknown to Strahd) fed the seal binding Vecna at the Amber Temple. Redgrave's own killing blow on Strahd was the "final piece" that broke that seal (S33) — he freed Vecna without knowing it.
- The Silent Ascendency's current power-harvesting pipeline reuses that same craft: smuggled magic items are drained into constructed soul-vessels grown from stolen fragments of Eludrax's soul-craft (see Active Threads — Amber Wardens) — a closed-loop irony, and exactly why the Order would take notice.
- What remains of the Order of the Silver Dragon is undefined but expected to resurface at **Act II, Arc 3 (Claim a Vessel)**, recognizing the soul-craft in both Redgrave and the vessel network.
- His Artisan Guild and membership in the **Watchers over the Fallen**, a faction in his hometown of [[Bruokdon]], remain *(TODO — undefined; develop purpose, structure, and any tie to the hunt.)* Candidate slot for a smaller beat: **Act I, Arc 4 (Breather: processing the reveal)**.
- In Limbo (HfV S15) Redgrave prayed to Gond and Gond answered; by force of will he built a road and a door, drew Yevelda and Izek to him, remade Izek's body fully human, and opened a portal home. What this means for Redgrave (and whether the Order notices his remaking) feeds the open Act II Arc 3 decision (option C, Redgrave as counter-vessel).

### [[Faerah Duskrane]]
- Patron is [[Drow Eilistraee (MTF)|Eilistraee]].
- Her sister — believed killed fleeing the Underdark — may actually be alive, having escaped it independently. Surfaces at **Act II, Arc 2 (The Underdark)**; exact location and circumstances of the reunion are still open.
- Eilistraee's stance on Vecna's ascension will be answered in the fiction during that stage rather than decided in advance.
- A separate future side quest has been floated at her player's request: a hidden surface congregation of Eilistraee worshippers in the wilds of Greenfall near [[Bruokdon]], with a corrupted-convert infiltrator. Confirmed strong interest, but not yet built or scheduled — see Active Threads.

### [[Yevelda Ovak]]
- Parents were killed defending [[Barovia]].
- [[Izek Strazni (COS)|Izek Strazni]] — last seen alive in Van Richten's Tower (S16), never found after Castle Ravenloft's fall — was claimed by Vecna's power in the moment of his escape and bound to serve him. ~~Surfaces at **Act II, Arc 3 (Claim a Vessel)** as a personal rescue-or-mercy dilemma.~~ *Overtaken by play:* the party met him running the works at Greyfen Hollow in Act I (HfV S14), and it ended in rescue — Redgrave cut off the Hand and remade him human in Limbo, with Yevelda there (HfV S15). Yevelda's next beat is open, pending the Act II Arc 3 rework.

### [[Wisp]]
- A cat familiar carrying spellcasting power that actually belongs to their master — a member of the Eternal Watch, the order that originally imprisoned Vecna at the Amber Temple and has watched over the seal ever since. An Eternal Watch seal binds a living thread of its Watcher's own mind into it — lock and lookout at once — so when Vecna broke it, the backlash tore back up that thread and hit the master's mind directly rather than just draining him. His coma is that mind folded shut around whatever he perceived in that instant, not ordinary damage; Greater Restoration, Remove Curse, and similar mundane fixes don't touch it. Wisp's borrowed power is fraying as a result.
- Finding the Eternal Watch (**Act II, Arc 4**) to save him is Wisp's throughline — this is also where the Watch explains how domain-claiming actually works, setting the rules for the finale (see The Hunt — Campaign Arc → Endings). Getting at what's buried in the master's mind will require some way to actually enter it — the Eternal Watch is expected to hold the method (DM-only working name: **the Hollow Vigil**, unrevealed) when the party finds them. Whatever's recovered there is a strong candidate for the "specific knowledge from the Eternal Watch" the Endings section gates both the worthier-claimant and domain-collapse options behind — not yet committed to which, or both.

### [[Roark Battleborn]]
- His father is a Trickster God, bound — like all gods — by an ancient compact never to act in ways that would strip mortals of their own agency. He cannot move against Vecna directly; He seeks to use Roark as a mortal loophole.
- [[Martin Thricefold]] is bonded to protect Roark on the god's behalf, having received a warning years ago that the corruption of knowledge would be Vecna's first sign of return — a warning that's already proven true at the Umbral Athenaeum.
- Roark's arc is growing into the role of his father's hands in the mortal world.
- His father's name is Vargrim the Splitmask; his realm is [[Lygarheim]], reachable from any plane but the Material. Off the Material, [[Martin Thricefold]]'s madness deepens and his two-faced coin dowses toward it. Following the pull is the players' choice, any time they are off the Material. Martin is recoverable, but prolonged exposure leaves permanent scars only Vargrim can heal (DM, 2026-12-05).

# Active Threads

Open questions and hooks the agents should track for continuity:

- **The Silent Ascendency** — Vecna's mortal network. Buying up far more stolen magic items than [[Lord Caldris Velmont]]'s ring normally moves, to siphon their energy toward the ascension (Act I, Arc 1) — and, per HfV S8, escalating to target the party's own magical power directly. The items are drained into constructed **soul-vessels** built from stolen fragments of Eludrax's forbidden soul-craft (see Amber Wardens, below). Velmont's doppelganger impersonator was **[[Marrow]]**, the Ascendency's Bruokdon cell leader, killed in HfV S10 — see below. **The Bruokdon cell is broken:** leader dead, a cell member in custody, the last outbound shipment taken. Nobody caught in Bruokdon knew who ran it. The pipeline beyond the city was then followed and broken (HfV S11–S15, [[The Second Ledger]]): the Cinderworks depot taken, the Tallyman at Duskferry worked for a manifest, and the Greyfen Hollow endpoint's feed pipes and Wardens destroyed. The leadership above the pipeline is still unknown. What the Ascendency is after at the Great Library (Act I, Arc 3) is a separate, still-undefined open thread — no artifact/McGuffin is locked yet.
- **The Eternal Watch** — the order that originally imprisoned Vecna at the Amber Temple, and has watched over the seal ever since. [[Wisp]]'s master is a member; the ward he maintained broke the instant Vecna escaped, dropping him into a coma. Surfaces at Act II, Arc 4 — also where they explain how domain-claiming works, setting the rules for the finale (see The Hunt — Campaign Arc → Endings). The 2026-08-22 Great Library prep surfaces the "originally imprisoned him" half of this as a discoverable clue (a founding-era text, restricted three years before Vecna's escape for reasons not yet explained) — the party doesn't know it yet as of this writing.
- **Amber Wardens** *(working name, not yet confirmed)* — a recurring monster motif: some soul-vessels are grown into large mechanical guardian constructs, amber conduits threaded through the frame carrying bound souls of cult victims as a power source. Echoes the Stone Golem fight (HfV S9) and pulls Amber Temple imagery through the whole hunt; expected to recur guarding anchors/vessel caches across both acts. Now built as [[Amber Warden]] (reskinned Stone Golem) and [[Unfinished Amber Warden]]. **As of HfV S11, the party possesses a physical sample** — an inert, half-formed soul-vessel core found in a locked crate at [[The Cinderworks]] — though they haven't identified what it is yet. At Greyfen Hollow (HfV S15) Roark smashed the dormant Wardens.
- **[[Marrow]] and the Marrow-rite** — Marrow is a doppelganger grafted with a sliver of the same stolen Eludrax soul-craft that builds the Amber Wardens: a rare, individually-made augmentation (not a mass-produced template) that lets it draw on a whisper of a disguise target's soul-print — trained reflexes, muscle memory, a taste of talent — layered over its own shapeshifting, given prior contact with that target. It captured [[Lord Caldris Velmont]], ran Bruokdon's smuggling ring under his stolen identity, was unmasked by Redgrave's Geas (HfV S9), burned a second identity (Professor Gousse Windcaller) within the hour, and then ambushed and captured Roark Battleborn and Mistress Lyssandra Veil, taking Roark's identity to salvage its cover and stay embedded with the party hunting it. **[[Faerah Duskrane]] killed it in a Bruokdon street in HfV S10**, and the corpse reverted to its true form with the graft plainly visible at the nape of the neck. **The live piece of this thread is now the graft itself:** [[Redgrave]] examined the body and took the amber gem ([[Marrow's Amber Gem]], HfV S10), physical evidence tying the Marrow-rite to the Amber Wardens and Eludrax's soul-craft — and a natural way into [[Redgrave]]'s Order of the Silver Dragon tie-in whenever it's wanted. The party knows the gem can hold a creature's essence and that it held Roark's (DM, 2026-11-17). The dwarf who falsely confessed to leading the cell is in custody and has not been re-questioned.
- **The Great Unveiling** — Silent Ascendency doctrine, sincerely held by rank-and-file cultists: all hidden truths will one day surface in a promised revelation, and their secrecy now is preparation for it. They refer to their god only by title — the Whispered One, God of Secrets, the Undying King — never by name, and don't know who sits above their own cell leadership. Unbeknownst to them, this is devotional language for the World-Truth Working (Act I climax) — the party already knows the name Vecna (S33), so this is confirmation and tone, not new intel.
- The fate and activity of the Order of the Silver Dragon *([[Redgrave]])* — expected to resurface at Act II, Arc 3, tied to Eludrax's soul-vessel craft.
- Vecna's truth-magic loose in [[Greenfall]] — the Thornmere incident and its ripples; the party is unaware of his hand in it, or that it was only a small-scale prototype for the World-Truth Working *(see The Villain: Vecna)*.
- The **Watchers over the Fallen** faction and Redgrave's ties to it *([[Redgrave]])* — undefined, needs developing. Candidate breather slot: Act I, Arc 4.
- The Underdark / Eilistraee connection, and whether [[Faerah Duskrane]]'s sister survived and escaped it *(Act II, Arc 2)*.
- **Eilistraee shrine** *(future side quest, not yet built)* — a hidden surface congregation of Eilistraee worshippers in the wilds of Greenfall near [[Bruokdon]], with a corrupted-convert infiltrator. Ties to [[Faerah Duskrane]]'s patron; her player has asked for this in-fiction, so it's confirmed real interest. **Partly used in HfV S12:** at Duskferry Faerah met Nimrie and Naerissa's small dusk elf community at a weathered shrine to Eilistraee, and the goddess answered her there. The corrupted-convert infiltrator is unused and still available — at that shrine or at a separate hidden congregation in the wilds.
- [[Izek Strazni (COS)|Izek Strazni]] — claimed by Vecna's power at Castle Ravenloft's fall, he ran the works at Greyfen Hollow until the party freed him and Redgrave remade him human (HfV S15). Open: what he knows from serving Vecna, and his role now — the Act II Arc 3 rework (option A) floats him as an informant *([[Yevelda Ovak]])*.
- **[[The Hand of Vecna]]** — cut from Izek by Redgrave (HfV S15), it escaped back to Vecna. Where it goes next is the open Act II Arc 3 question.
- [[Anastrasya Karelova (COS)|Anastrasya Karelova]] — fled Strahd's wedding battle and survived; a candidate for Vecna's forces to recruit as vessel or enforcer *(Act II, Arc 3)*.
- The Great Library, reached via the Well of Many Worlds with [[Professor Gousse Windcaller]]'s help — deferred when the party chose The Second Ledger (HfV S11) and still ahead; expect Silent Ascendency agents already at work there *(Act I, Arc 3)*. Gousse's investigation of the Greyfen Hollow green pool is a natural carrier for what the Ascendency is after there. The actual World-Truth Working casting site is separate from the Library and gets identified later, at The Convergence (Act I, Arc 6).
- **[[Baba Lysaga (COS)|Baba Lysaga]]'s vendetta** — unresolved from [[Curse of Strahd]]. She has not forgiven Strahd's death or the theft of her hut's gem, and (barely a week removed from the loss, by her own reckoning) has struck a bargain with [[Mab]], Queen of Air and Darkness and ruler of the Gloaming Court, to intercept the party the moment they cross into fey territory. Mab now holds a debt over the party from however that confrontation resolves — a hook, not a one-off fight.
- The gods' non-interference compact and Roark's father, the Trickster God — background force shaping [[Roark Battleborn]]'s arc; [[Martin Thricefold]] acts as the god's indirect agent. How the wider pantheon is reacting: see **The Gods and the Hunt**.
- The Fortunes of Ravenloft — where each was found is in [[Curse of Strahd]]; the item notes track who holds them.

## Fortunes of Ravenloft
Listed in [[Curse of Strahd]]; the item notes track who holds them.

# Locked Canon

Facts the DM has finalized. Agents treat these as fixed unless the DM explicitly reopens them.

- Vecna's end goal is to become the God of Truth and dominate reality.
- [[Redgrave]] carries the soul of an Order of the Silver Dragon member.
- [[Faerah Duskrane]] is a servant of [[Drow Eilistraee (MTF)|Eilistraee]].
- [[Yevelda Ovak]]'s parents died defending [[Barovia]].
- Killing Strahd (S33) — specifically Redgrave's final blow, drawing out Strahd's soul — delivered "the final piece" that freed Vecna from the Amber Temple. The party witnessed this and knows it.
- Roark's father is a Trickster God, bound by the gods' ancient non-interference compact; he seeks Roark's help as his mortal agent.
- [[Wisp]]'s master is a member of the Eternal Watch and fell into a coma the instant Vecna's escape broke the ward he maintained.
- [[Izek Strazni (COS)|Izek Strazni]] survived the fall of Castle Ravenloft and was claimed by Vecna's power in that moment; he served him until the party freed him from Vecna's control (HfV S15).
- [[Anastrasya Karelova (COS)|Anastrasya Karelova]] survived Strahd's wedding-night battle and fled; she is being courted by Vecna's forces.
- The Silent Ascendency is buying up stolen magic items from [[Lord Caldris Velmont]]'s ring — and, per HfV S8, targeting the party's own magical power — to siphon energy toward Vecna's ascension, draining them into constructed soul-vessels built from stolen fragments of Eludrax's forbidden soul-craft — the same craft that fed the original seal binding Vecna and produced [[Redgrave]]'s bound soul.
- [[Marrow]] is the Silent Ascendency's cell leader in Bruokdon — the doppelganger who captured and impersonated [[Lord Caldris Velmont]], then briefly [[Professor Gousse Windcaller]], before escaping into a crowd (HfV S9). It carries a rare soul-graft (the Marrow-rite) built from the same Eludrax soul-craft as the Amber Wardens, letting it borrow a disguise target's trained reflexes and muscle memory, not just their appearance. In the session after HfV S9, it ambushed and captured Roark Battleborn and Mistress Lyssandra Veil (opportunistic, not premeditated — the Ascendency had no advance knowledge of the doppelganger-detection device [[Corwin Vantor]] built, and Vantor was killed defending it) and took Roark's identity to salvage its cover. In HfV S10 Faerah saw through the Roark disguise and killed it. **The party knows** it was the cell leader, that it wore Velmont, Gousse, and then Roark, and that it is dead; the Marrow-rite and the opportunism of the ambush are still DM-only.
- [[Faerah Duskrane]]'s sister may have survived and escaped the Underdark.
- [[Thornmere]] (HfV S1) was only a small-scale prototype of Vecna's truth-magic, not the working itself. The party doesn't know this.
- Vecna's ascension is a two-ritual structure: **the World-Truth Working** (Act I climax) forces a global truth-compulsion, creates a vacant cosmic Truth-domain, and stakes Vecna's claim to it via a built-in hypocritical exception; **the Ascension Rite** (Act II climax) formally executes that claim. The party doesn't know this structure yet.
- Vecna's claim on the Truth-domain is contestable because it's dishonestly won — a genuinely total, unhedged claimant could override it at the Rite. Three endings remain live: stop Vecna outright (always available), redirect the vacancy to a worthier claimant (gated behind Act II's Eternal Watch arc; candidate is [[Wisp]]'s master), or collapse the domain entirely (requires Eternal Watch knowledge; permanently costs all Truth-magic reliability in the world).

# Timelines
```aat-vertical
HFV
```

## Plan Changelog
- 2026-11-17: Active Threads, Marrow bullet: the amber gem is no longer unexamined. Redgrave examined Marrow's body and took the gem in HfV S10, and the party knows it can hold a creature's essence and held Roark's (DM correction, E6 follow-up).
- 2026-11-17: Locked Canon reopened by the DM (E8): the Izek bullet no longer says he serves Vecna (freed in HfV S15); the Marrow bullet records its death in HfV S10 and what the party knows.
- 2026-11-28 (open): Act II Arc 3 "Claim a Vessel" needs rework. Izek is no longer a candidate (freed in HfV S15, no veining left) and Vecna has the Hand back. Options: A, the Hand seeks a new bearer (Anastrasya) with Izek as informant; C, Redgrave as counter-vessel, with the Order noticing his Limbo remaking. B is ruled out. Touches Act II Arc 3, the Yevelda and Redgrave tie-ins, and the Act II quest step. Not decided.
- 2026-11-28 (open): The Well of Many Worlds' Limbo leg needs rethinking now that the party has been to Limbo (HfV S15); see that quest's Plan Changelog. Not decided.
- 2026-11-28: S0–S34 split out into the Curse of Strahd campaign; this campaign runs from S35 (DM).
- 2026-11-29: Sessions renumbered per campaign: S35–S49 are now S1–S15, and plain-text mentions read `HfV S<n>` (DM).
- 2026-11-28: Power Level: the party is level 11, not 10 (DM; matches HfV S15's `party_level`).
- 2026-12-05 (after S15): plan reconciled with HfV S11–S15 (DM review). Act I gains a played step for The Second Ledger and its aftermath breather is skipped; The Second Ledger's steps backfilled.
- 2026-12-05 (after S15): Villain step 4 notes Vecna has the Hand back — it escaped when Redgrave cut it from Izek (HfV S15).
- 2026-12-05 (after S15): Yevelda tie-in marked overtaken (Izek rescued in Act I); Redgrave tie-in records Gond's answer and the Limbo remaking. Her next beat waits on the open Act II Arc 3 rework.
- 2026-12-05 (after S15): Active Threads updated — Silent Ascendency pipeline broken beyond Bruokdon, Amber Wardens built and smashed, Eilistraee shrine partly used in HfV S12, Izek freed, Hand of Vecna added, Great Library no longer "next session".
- 2026-12-05 (after S15): Silent Ascendency given `goals` and a `clock` (what it does if nobody interferes, after losing Greyfen Hollow) — it had none, so nothing tracked Vecna's side of the timeline.
- 2026-12-05: The Well of Many Worlds reworked (DM): Limbo leg replaced by Mechanus, resolving the 2026-11-28 open item; Gousse gives the rule and his survey, not the sites; the Well is now an arc with four child quests and new plane, place, and NPC notes. Act I step 3 route updated to match.
- 2026-12-05 (HfV S16 prep): Greyfen Hollow's green pool becomes [[Greyfen Distillate]], volatile but versatile (DM). Its passive Pull leans toward the casks already shipped, giving the party their own lead toward The Convergence (Act I, Arc 6); its Force use can open the Well at a weak site, at the cost of a signature the Ascendency can follow. Izek remembers Vecna sending agents ahead to the Great Library (new unlearned fact), backing Gousse's route. The courier case from the 2026-11-14 prep is dropped (DM).
- 2026-12-05: Roark tie-in extended (DM): the Trickster God named Vargrim the Splitmask, realm Lygarheim; Martin as a dowsing rod with a fray track across the Well legs; Mab's second bargain for Martin or the coin. Act I step 4 now depends on whether the party followed the pull.
- 2026-12-05: Added **The Gods and the Hunt** (DM): the compact as an oath Vecna would judge, four divine camps, and each PC's god. Pantheon is mixed custom and Forgotten Realms; Yevelda and Wisp have no god. Helm as Eternal Watch patron and Gond in Mechanus are proposals; Eilistraee's stance stays open for Act II Arc 2.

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
