# G2 review: S31–S48 (sittings 7–10 in one pass)

Drafted 2026-11-27 from HEAD d9d3c28596. Sources: each journal's `summary` and body only. Prep, DM Notes, and DM-voice fields were not used as evidence.

**How to answer:** list exceptions by number (reject, or edit with new text). Lines not listed are accepted. Lines marked **Q** need a real answer, so they are not accepted by silence. Part A is contradictions: I stop on each one until you rule.

After you answer, I apply sitting by sitting (S31–35, S36–40, S41–45, S46–48), with one `migration(G2)` commit per sitting, the usual byte-identical body check, lint, and the index rebuild. `wrapped: true` is set on a journal only where its wrap line is accepted.

One mechanical change is needed first: `g2-apply.js` hard-codes the five original PCs for `party: true`. I'll add a `party_present: [paths]` option so it can take the S35+ rosters. This is script-only and touches no notes.

---

## A. Contradictions and gaps (I stop on each until you rule)

- **A1. Duskferry: upriver or downriver of Bruokdon?**
  - S45 summary: "the Ferrymen's Guild contact waiting **upriver** at Duskferry".
  - S46 summary: "The party pushed **downriver** from Bruokdon to Duskferry".
  - Duskferry's existing `summary` says "downstream of Bruokdon". Which is right? Whichever you pick, the other journal's text needs a fix before wrap.
- **A2. In-world dates run backwards at S44 → S45.**
  - S43 has `fc-date` 973-2-28, S44 has 973-2-31, S45 has 973-2-28 to 2-29, and S46 has 2-29 to 2-31.
  - S45 follows S44 in play, but its dates come earlier. Which is wrong?
- **A3. Roark's father.**
  - The Trickster God's `summary` (revealed) says "The god who is Roark Battleborn's father."
  - S37: "the same old man Roark had heard might know **the whereabouts of his father**".
  - S39: Martin is "a follower of **the same deity Roark's father served**."
  - The journals read as if the father is a mortal who served a god, while the Trickster God summary says the god is the father. Lines 50 and 51 wait on this.
- **A4. Ostwin Reyes is learned in S46, but S46 doesn't show it.**
  - F2-22r (yours) set "Ostwin Reyes is the Tallyman" as learned in S46 and revealed him.
  - The S46 journal never mentions the Tallyman, Reyes, or a meeting. Its only Duskferry business is the checkpoint, the unnotarized manifest, and the Guildhall Roost being closed.
  - That fact is canon and I won't touch it. Either the journal is missing a scene (tell me what happened and I'll draft it into the S46 body and summary), or the fact belongs to a later session (you reopen it).
- **A5. Naerissa's existing `summary` says more than S46 records.**
  - It says she was guided out of the Underdark by Faerah's sister, that she recognized the pendant as the twin of the sister's, and that she spoke of an older congregation in the wilds.
  - S46 says only that "the goddess herself answered — a message meant only for Faerah, tied to the pendant she's worn since Barovia."
  - Did the party hear Naerissa's story at the table? If not, line 100's shorter summary replaces it.
- **A6. Was S40 a reveal or a DM memo?**
  - The S40 body says "The silent ascendency - Vecna cult / The Eternal Watch - Group that captured Vecna / Revealed that Vecna needs a metaphysical truth to attain appotheosis".
  - The S40 summary says "two names surfaced… Little more than the names would reveal itself."
  - Which did the party learn? Lines 63–64 assume the summary is right (names only).
- **A7. Did the party learn in S45 that the smuggling ring was Velmont's own?**
  - S43 body: "(it wasn't revealed that the smuggling ring was his)".
  - S45 summary: "Velmont's window to walk back into **his own smuggling network**".
  - Velmont's unlearned fact "Velmont built the smuggling ring himself…" is the one at stake (line 93).

---

## B. All sessions: party present (Q)

The handoff gives S1–S30 as the five original PCs. From S31 on, the ledgers were name-matched (S32 and S48 are empty, and S33 lists Redgrave alone). From the journals:

1. **Q** S31–S34 `party_present` = Faerah, Marin, Redgrave, Seluvis, Yevelda. S34 has Seluvis and Marin "elected to stay".
2. **Q** S35 = Faerah, Redgrave, Yevelda. Roark and Wisp first appear in S36, per the handoff.
3. **Q** S36–S48 = Faerah, Redgrave, Roark, Wisp, Yevelda. S42 names all five, and S43–S47 already list all five.

---

## S31 Preparing for the End

4. Ledger: add `npcs` Gadof Blinsky (COS) and `locations` Blinsky Toys. Source: "visited Blinsky's toy shop".
5. **Q** Ledger: remove `locations` The Wizard of Wines. The journal doesn't say they were there; it looks name-matched.
6. Reveal **Blinsky Toys**. Summary: "Gadof Blinsky's toy shop in Vallaki, where the party bought a Music Box of Mind Shielding, a Cackling Skull Bomb, and a Jack-in-the-Dark before Strahd's wedding."
7. Fact on **The Abbot**, learned S31: "The Abbot was one of the allies expected to turn on Strahd once the wedding began." Source: "counted their hidden allies — Rictavio, Ezmerelda Davenir, and the Abbot — each expected to turn on Strahd".
8. Body fill (Key Learnings / Items / What Happened filler only; the existing What Happened bullets stay as they are):
   ```
   ## Key Learnings
   - [[Rictavio (COS)|Rictavio]], [[Ezmerelda Davenir (COS)|Ezmerelda Davenir]], and [[The Abbot (COS)|the Abbot]] are expected to turn on Strahd once the wedding begins
   - [[Drow Eilistraee (MTF)|Eilistraee]] charged Faerah to "seek out the heart that could grant a boon for the final battle"

   ## Items Of Importance
   - From [[Blinsky Toys]]: Music Box of Mind Shielding, Cackling Skull Bomb, Jack-in-the-Dark
   - Broaches that change color to pass silent signals
   ```
   (The template's What Happened header is already filled, so only the first two sections get replaced.)
9. Wrap S31.

## S32 Into the Lion's Den

10. Ledger: add `npcs` Strahd Von Zarovich (COS). Source: "Breaks up Strahd's wedding".
11. Rahadin summary, replacing the vision-only text: "Strahd's stern chamberlain, first seen in a vision from the Tome of Strahd sparring with the young Strahd. He caught the party sneaking into Castle Ravenloft and brought them to the wedding gathering."
12. Body fill:
    ```
    ## Key Learnings
    - [[Rahadin (COS)|Rahadin]] caught the party at a secret door and brought them to the wedding guests

    ## Items Of Importance
    N/A
    ```
13. **Q** Summary tidy (it is two fragments now): "The party teleported to Castle Ravenloft and tried to sneak in, but Rahadin caught them and brought them to the main chamber with the rest of the wedding guests. There they met Rictavio, and the wedding began." Should I drop "Breaks up Strahd's wedding" here, since S33 tells that part?
14. Wrap S32.

## S33 The Fall of Strahd

15. Ledger: add `locations` Castle Ravenloft; `npcs` Strahd Von Zarovich (COS), Ireena Kolyana (COS), Lady Fiona Wachter (COS), Vecna; `items` Holy Symbol of Ravenkind (story item). Sources: the summary ("Redgrave raised the Amulet of Ravenkind", "arresting Fiona Wachter", "gave its name — Vecna").
16. **Q** `items` Skull of Argynvost. The body lists "Skull of [[Argynvostholt]]" under Items of Importance, but the skull's `location` is Argynvostholt. Where did the party get it, and where is it now? Reveal draft once placed: "The skull of the silver dragon Argynvost."
17. Body link fix: `[[Fiona Wachter]]` → `[[Lady Fiona Wachter (COS)|Fiona Wachter]]` (link-check flags it).
18. Reveal **Holy Symbol of Ravenkind**. Summary: "A holy amulet whose light froze Strahd in place in his brother's tomb, so Redgrave could drive a stake through his heart." Fact, learned S33: "Its light froze Strahd in place."
19. **Castle Ravenloft** `status: ruined` (wrap state). Summary: "Strahd's castle, where a teleportation circle once sent the party by surprise. They broke up Strahd's wedding there and destroyed him in his crypts, and the castle collapsed behind them."
20. Fact on **Vecna**, learned S33: "As he broke free, Vecna's voice thanked the party for delivering the last piece he needed, and promised ruin and destruction upon the world." Source: "A booming voice thanked them… promised ruin and destruction upon the world".
21. Reveal **Nikolai Wachter (COS)**. Summary: "Lady Fiona Wachter's son, arrested by the party in Vallaki along with his mother and brother." This mirrors Karl's.
22. Fiona summary, appended: "The party arrested her and her sons Nikolai and Karl for turning Vallaki to Strahd's cause (S33)." Learned edges S33: Karl `mother` Fiona, Nikolai `mother` Fiona, Karl `brother` Nikolai. Source: "Fiona Wachter and her sons Nikolai and Karl".
23. Ezmerelda summary, appended: "She stood with the party at Strahd's wedding, and after his fall chose to stay in Barovia hunting the monsters that remain." (The second half comes from S34.)
24. Rictavio summary, replaced: "A traveling ringmaster whom Yan's severed head named as his killer. He joined the party's stand at Strahd's wedding, fought beside them as Castle Ravenloft fell, and stayed in Barovia to hunt the monsters that remain." He is not named as van Richten; S32 says "unknown to the party".
25. The four council elders (Haran Dista, Dom Besk, Aral Mesk, Nuzam Delu) have no notes. They stay plain text, and I'm not proposing notes for them.
26. Wrap S33.

## S34 Farewell to Barovia

27. Ledger: add `npcs` Ezmerelda Davenir (COS), Emil Toranescu (COS), Urwin Martikov (COS). Source: the summary.
28. **Q** `Vallaki ruler Urwin` edge, learned S34. The journal says "Urwin took a seat on the Vallaki council", and Vallaki's revealed summary already says he is head elder. Is "took a seat" enough to mark him ruler as learned, or do you want the S34 summary changed to "head elder"?
29. Urwin summary, replaced: "A Vallaki innkeeper and wereraven who gave the party Boots of Striding and Springing. After Strahd's fall he took a seat on Vallaki's new council of elders." (The wereraven fact was learned in S24.)
30. Fact on **Barovia**, learned S34: "With Strahd destroyed, the fog that had bound Barovia for centuries lifted."
31. Body fill (What Happened was left empty):
    ```
    ## What Happened
    - The fog over [[Barovia]] lifts with Strahd's death
    - [[Rictavio (COS)|Rictavio]] and [[Ezmerelda Davenir (COS)|Ezmerelda]] stay behind to hunt the monsters that remain
    - [[Emil Toranescu (COS)|Emil]] returns to lead his werewolves, vowing to be no threat to Barovia's people
    - [[Urwin Martikov (COS)|Urwin]] takes a seat on the [[Vallaki]] council
    - [[Seluvis Felo'melorn|Seluvis]] and [[Marin]] stay to help rebuild
    ```
32. Wrap S34.

## S35 The Forgotten Man of Thornmere

33. Ledger: add `quests` The Ones Who Were Forgotten.
34. Reveal **Greenfall**. Summary: "The land beyond Barovia's forests, where the party arrived after Strahd's fall."
35. Reveal **Thornmere**. Summary: "A small Greenfall town whose villagers had been magically made to forget one of their own, Eamon Morcant, until the party broke the rune buried beneath his home." Facts, learned S35:
    - "Thornmere's children knew of the party's exploits in Barovia, and intimate details about each of them."
    - "Breaking the rune beneath Eamon Morcant's home restored the villagers' memories."
36. Reveal **Eamon Morcant**. Summary: "A man who had lived in Thornmere all his life, yet was shunned as a stranger because the villagers had been made to forget him."
37. Reveal **The Ones Who Were Forgotten** (quest). Summary: "In Thornmere the party found a whole village made to forget Eamon Morcant, and broke the rune that caused it." **Q** Should `completed` be set? I'm not touching it without your word.
38. Fact on **Bruokdon**, learned S35: "Bruokdon lies a couple of days' travel northeast of Thornmere." The child Phillip (mother Sarah) has no note and stays plain text.
39. Body fill (What Happened only):
    ```
    ## What Happened
    - The party leaves Barovia's forests and reaches [[Thornmere]] in Greenfall
    - The town's children know the party's exploits and intimate details about each of them
    - The party finds [[Eamon Morcant]], a lifelong villager the town has been made to forget
    - A rune buried beneath Eamon's home is broken, restoring the villagers' memories; Redgrave cures the children
    ```
40. Wrap S35.

## S36 The Big City

41. Ledger: add `locations` Golden Hammer; `npcs` Professor Gousse Windcaller (source: "Elder Goos meets with the party"); `items` 3 Weapon (Dagger +3), Bracers Of Defense, 2 Weapon (Longbow +2), Animated Shield, 1 Shield. These are the Golden Hammer purchases; per the handoff, mechanics loot goes in the journal ledger.
42. Reveal **Bruokdon**. Summary: "A bustling Greenfall city and Redgrave's old hometown, home of the Umbral Athenaeum, where the party formally registered as the Midnight Covenant."
43. Reveal **Golden Hammer**. Summary: "A Bruokdon smithy run by Redgrave's old friend Arnoth, a goliath, where the party outfitted themselves with enchanted gear." Chaz, Arnoth, the Artisan Guild, and Watchers over the Fallen have no notes and stay plain text.
44. Reveal **Professor Gousse Windcaller**. Summary: "A council member of the Umbral Athenaeum who sensed the pulse of energy released from Barovia, granted the party the run of its library, and has worked with them against the Silent Ascendency in Bruokdon." Race is not given in any journal, so it's left out.
45. Spelling: S36–S40 summaries say "Umbral Aethenaeum", while the note and S43+ say "Athenaeum". Fix the S36, S37, S38, S39, and S40 summaries to "Athenaeum" (one word each).
46. Body fill (Key Learnings / Items filler; the General Notes section stays as it is; What Happened gets "Small description." replaced):
    ```
    ## Key Learnings
    - The party registered their company in [[Bruokdon]] as the Midnight Covenant
    - [[Professor Gousse Windcaller]], a council member of [[The Umbral Athenaeum]], may hold answers about Vecna in its library

    ## Items Of Importance
    - Bought at the [[Golden Hammer]]: Dagger +3, Bracers of Defense, Longbow +2, Animated Shield, +1 Shield

    ## What Happened
    - The party arrives in [[Bruokdon]], Redgrave's old hometown; the guard Chaz takes them to the register office
    - Redgrave reconnects with the Artisan Guild and the Watchers over the Fallen and settles back into his house
    - The party outfits at the [[Golden Hammer]], run by Redgrave's old friend Arnoth
    - [[Professor Gousse Windcaller|Professor Gousse]] meets with the party
    ```
47. Wrap S36.

## S37 The Vanishing Scholar

48. Ledger: add `locations` The Umbral Athenaeum; `npcs` Professor Gousse Windcaller, Martin Thricefold (the cloaked old man, named in S39).
49. Reveal **The Umbral Athenaeum**. Summary: "Bruokdon's school of magic, governed by a council of masters, whose vast library the party searched for answers about Vecna." Fact, learned S37: "A corrupted teleportation circle inside the Athenaeum threw the party into the kidnappers' headquarters instead of after them."
50. Reveal **Martin Thricefold**. No `public_name`: the site shows current state, and S39 gives his name. Summary: "A cloaked old man the party found poring over the Umbral Athenaeum's books behind an illusion. Kidnappers disguised as guards took him; the party freed him from their hideout. Roark had heard he might know where his father is." **Q** This depends on A3.
51. **Q** Fact on Martin, learned S39: "Martin Thricefold follows the same deity Roark's father served." This also depends on A3, and on whether the `Martin worships The Trickster God` edge is learned S39.
52. Body fill (Key Learnings / Items / What Happened filler) from the summary: Gousse's questions about the Barovian pulse, the illusion wall Wisp dispelled, the fake guards, and the corrupted circle. (I'll include the drafted text in the apply step only if you want to see it here first; it's four bullets taken directly from the summary.)
53. Wrap S37.

## S38 Into the Kidnappers' Den

54. Ledger: add `npcs` Martin Thricefold.
55. Fact on **The Umbral Athenaeum**, learned S38: "Enchanted objects stolen from the Umbral Athenaeum were being smuggled across Bruokdon." Source: "notes revealing the group's purpose: they were smuggling enchanted objects stolen from the Umbral Aethenaeum".
56. Body fill from the summary (fight, traps, the river port, Redgrave's boat-giant, the smuggling notes).
57. Wrap S38.

## S39 The Freeing of Martin Thricefold

58. Ledger: add `locations` The Umbral Athenaeum. Source: "delivered the prisoners to the Umbral Aethenaeum", "scoured the library".
59. Fact on **Vecna**, learned S39: "References to Vecna vanish from the page as soon as a reader draws near them." Source: "each time they drew near, the words would vanish from the page".
60. Body fill from the summary (prisoners taken, Martin freed and brought to Redgrave's house, an abandoned alchemist's lab, vanishing words).
61. Wrap S39.

## S40 Secrets of the Silent Ascendency

62. Ledger: add `locations` The Umbral Athenaeum; `factions` Silent Ascendency, Eternal Watch; `quests` The Well of Many Worlds; `items` Amulet Of Dragonkin (HHHVII), Necklace Of Adaptation, Spell Scroll Cantrip (poison spray), Spell Scroll 2nd Level (spider climb, levitate). The Jaded Necklace has no note and stays plain text.
63. Reveal **Eternal Watch**. Summary: "A name that surfaced again and again in the Umbral Athenaeum's library beside the Silent Ascendency's, whenever the party searched for Vecna." **Q** This depends on A6. If the party learned "the group that captured Vecna", I'll add it as a fact learned S40.
64. Fact on **Silent Ascendency**, learned S40: "The Silent Ascendency's name surfaced again and again in the Athenaeum's records on Vecna." (Its revealed summary already stands.)
65. Reveal **The Well of Many Worlds** (quest). Summary: "Professor Gousse agreed to let the party use the Well of Many Worlds for their coming journey into the planes." `active` stays false, as settled. **Q** Or hold it back until it's given?
66. Body fill (What Happened "Small description." only; the existing notes below it stay).
67. Wrap S40.

## S41 The Warehouse Raid

68. Tavish Ironwood has no note. **Q** Do you want one (he recurs in S42, and his Feeblemind brand matters)? If so, it would be a new NPC note rendered from the template. Otherwise he stays plain text.
69. **Q** Items: "kept a few choice pieces for themselves". Which items? If you don't name any, the ledger stays empty.
70. Body fill (Key Learnings / Items filler) from the summary.
71. Wrap S41.

## S42 Unmasking Lord Velmont

72. Ledger: add `npcs` Professor Gousse Windcaller; `factions` Silent Ascendency (already learned S42 via the draining fact).
73. Reveal **Umbral Athenaeum Council**. Summary: "The council of masters who govern Bruokdon's Umbral Athenaeum." Learned edges: Velmont `member` S42 ("a council member of the Umbral Aethenaeum"), Gousse `member` S36 ("a council member at the Umbral Aethenaeum").
74. Velmont summary, replaced: "A council member of the Umbral Athenaeum whom the Silent Ascendency held chained beneath his own home while a doppelganger wore his face. The party freed him, and he has worked with them against the Ascendency since."
75. Body fill (Key Learnings / Items filler): "the stolen enchanted items are drained for power, not fenced"; the Feeblemind brand; the plan to search Velmont's house.
76. Wrap S42.

## S43 The Two Lord Velmonts

77. Ledger: add `npcs` Marrow (the impostor Velmont and Gousse; its S43 fact is already learned); `factions` Silent Ascendency; `items` Dusk Dagger Rare (GRIFFONSSADDLEBAG2) (body: "hasn't identified it yet").
78. Reveal **Mistress Lyssandra Veil**. Summary: "A mistress of the Umbral Athenaeum who planned with the party and Professor Gousse to flush out the doppelganger hiding among its members. Ascendency agents later held her captive until the party freed her from a smuggling wagon (S44)."
79. Learned edge: Velmont `enemy` Silent Ascendency, S43. Source: "the Silent Ascendency had captured him".
80. Fact on **Silent Ascendency**, learned S43: "Days before Velmont's rescue, the Silent Ascendency grew excited and sharply increased the flow of smuggled magic items."
81. Wrap S43. (Its body is already filled.)

## S44 The Other Roark

82. Ledger: add `factions` Silent Ascendency.
83. Reveal **Corwin Vantor**. His existing summary is in DM voice ("The party now knows…"), so it's replaced: "A monster hunter who built a device to detect doppelgangers for Mistress Lyssandra Veil. He was killed at the handoff, and Wisp's familiar found his body with the real device crushed beneath it."
84. Learned edges, S44: Corwin `client` Lyssandra; Lyssandra `enemy` Silent Ascendency; Marrow `leader` Silent Ascendency (its fact is already learned S44); Marrow `enemy` Faerah; Velmont `enemy` Marrow.
85. Marrow summary, replaced (the current one is a DM-voice paragraph, and it is published): "A doppelganger, leader of the Silent Ascendency's cell in Bruokdon, that wore the faces of Lord Velmont, Professor Gousse, and Roark Battleborn. Faerah killed it in a Bruokdon street, and an amber gem was found lodged at the base of its neck."
86. Wrap S44. The S44 live-session log still gets its own G3 pass afterward ("propose only what is missing").

## S45 The Cinderworks Job

87. Ledger: add `factions` Silent Ascendency, Ferrymen's Guild.
88. Reveal **The Cinderworks**. Its summary is replaced (the current one reads as DM voice): "A disused foundry outside Bruokdon, the first waypoint for the Silent Ascendency's smuggled magic items leaving the city. The party took it and captured its workers."
89. Reveal **Professor Alindra Quicksilver**. Summary: "A professor at the Umbral Athenaeum who supplied the party with healing potions, Salamander Fire, and Dust of Disappearance before the Cinderworks job."
90. Reveal **The Second Ledger** (quest). Summary: "Following the Silent Ascendency's smuggled magic items out of Bruokdon: from the Cinderworks, to the Tallyman at Duskferry, and on."
91. Reveal **Ferrymen's Guild**. Summary: "The guild that works the river at Duskferry; the Silent Ascendency's contact there, the Tallyman, works within it."
92. Learned edges, S45: Hesper Crane `works-at` The Cinderworks; Hesper Crane `agent` Silent Ascendency.
93. **Q** Velmont fact "Velmont built the smuggling ring himself…", learned S45. This depends on A7.
94. Summary link fix: the S45 summary contains `[[Professor Alindra Quicksilver]]`. It's fine once line 89 is accepted; otherwise I'll change it to plain text.
95. Wrap S45.

## S46 (title Q)

96. **Q** Title: rename `S46 New Session Journal` → `S46 Duskferry`. Renaming is a move: I'd do it with a script that updates every link, or you rename in Obsidian.
97. Ledger: add `factions` Dusk Elves of Duskferry, Ferrymen's Guild; `npcs` Ostwin Reyes **only if** A4 says they met him here.
98. Reveal **Duskferry**. Its summary is replaced (text depends on A1): "A river town between Bruokdon and Greyfen Hollow, where a checkpoint inspects every manifest. A small community of dusk elves tends a shrine to Eilistraee at its edge."
99. Reveal **Nimrie**. Summary: "A drow woman at Duskferry who brought Faerah to Naerissa and the shrine of Eilistraee." Learned edge S46: Nimrie `worships` Eilistraee.
100. Reveal **Naerissa**. Summary (unless A5 says the party heard her story): "An elder of a small dusk elf community at Duskferry's edge and keeper of its weathered shrine to Eilistraee, where she and Faerah prayed together and the goddess answered." Learned edges S46: Naerissa `cleric-of` Eilistraee; Naerissa `leader` Dusk Elves of Duskferry.
101. Reveal **Dusk Elves of Duskferry**. Summary: "A small community of dusk elves at the edge of Duskferry who tend a shrine to Eilistraee."
102. Reveal **Greyfen Hollow**. Summary, replaced: "Grey trunks rising out of black water in the marsh beyond Duskferry, with no sound of anything living. An elevator beneath it leads down into caves where the Silent Ascendency melts down stolen magic items." The second sentence comes from S47–S48.
103. Body fill (Key Learnings / Items filler) from the summary. Guildhall Roost and The Dapper Helm have no notes and stay plain text.
104. Wrap S46.

## S47 (title Q)

105. **Q** Title: `S47 Beneath Greyfen Hollow`.
106. `fc-end`: 973-2-31 (same day as start). **Q** Correct?
107. Wrap S47. (Body already filled. Key Learnings says "presumably beneath Greyfen Hollow (to confirm)". Confirm, and I'll remove the parenthetical.)

## S48 (title Q)

108. **Q** Title: `S48 The Green Pool`.
109. `fc-end`: 973-2-31. **Q** Correct?
110. Ledger: add `factions` Silent Ascendency.
111. Fact on **Greyfen Hollow**, learned S48: "In the caves beneath Greyfen Hollow, the cult melts stolen magic items down in machines and pipes the result to a glowing green pool crackling with arcane energy."
112. Izek summary, appended: "Long after Barovia, the party found him standing before a glowing green pool in the caves beneath Greyfen Hollow." His facts stay deferred to the S49 wrap, per the handoff.
113. Wrap S48.

---

## C. Not proposed (for your awareness)

- **Sunsword:** `holder` is Redgrave, and it appears in S36's inventory list, but no journal records when he got it. Its ledger entry and reveal wait until you tell me the session.
- **Rahadin:** `condition: dead`, but no journal records his death. Left as is.
- **Vallaki's** `gist` still says "ruled by Baron Vargas Vallakovich". It's DM-facing, so I'll fix it to the council wording as part of the S31–35 commit unless you object.
- **S33** has an empty `## Info` section and a dangling "- " bullet. Left alone.
