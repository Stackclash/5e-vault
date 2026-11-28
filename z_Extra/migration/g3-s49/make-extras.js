const fs = require('fs')
const J = "1. DM Toolkit/Session Journals/The Hunt for Vecna/S49 Willed Into Being.md"
const GH = "[[4. World Almanac/Places of Interest/Greyfen Hollow.md|Greyfen Hollow]]"
const PREP = "1. DM Toolkit/Session Prep/The Hunt for Vecna/2026-11-14.md"
const summary = `Izek fought the party across the glowing green pool, and they fought back hard. Redgrave smashed the feed pipes that ran into the pool while the battle raged. When Izek finally fell, the fiendish hand on his arm began a spell to carry him away, and Redgrave brought the Sunsword down and sheared the arm off. The severed arm rose into the air and seized Izek; Redgrave and Yevelda grabbed hold, and all four vanished.

They came to in a place with no shape, which they later learned was Limbo, where nothing held together except by force of will. As their very selves began to drift apart, Redgrave prayed to Gond, and Gond answered: anything was possible here, if Redgrave would only exert his will. Redgrave built a road leading to a door, drew Yevelda and Izek to himself, and remade Izek's body, stripping away everything demonic until he was fully human again. The arm was gone. Then Redgrave willed a portal open and brought the three of them home.

Back in the caves, Wisp, Faerah, and Roark had no way to follow. Roark smashed the dormant Wardens, then used the pendant Mistress Lyssandra Veil had given him to reach the Umbral Athenaeum. Redgrave, Yevelda, and Izek returned as members of the Athenaeum's Council arrived. The party told them everything, and Professor Gousse agreed to investigate the green pool.`
const e = [
  [J, "summary", null, summary], [J, "fc-end", null, "973-2-31"],
  [J, "prep_notes", null, "[[1. DM Toolkit/Session Prep/The Hunt for Vecna/2026-11-14.md|2026-11-14]]"],
  [PREP, "session_number", null, 49],
  [PREP, "journal", null, `[[${J}|S49 Willed Into Being]]`],
  ...["Faerah Duskrane", "Redgrave", "Roark Battleborn", "Wisp", "Yevelda Ovak"].map(n => [`3. The Party/Players/${n}.md`, "location", null, GH]),
  ["4. World Almanac/Places of Interest/Greyfen Hollow.md", "__body__", "> >\n> > #### D2 — Izek's Watch",
    "> >\n> > **State after S49 (2026-11-14):** Redgrave destroyed the feed lines into the pool, and Roark destroyed the dormant Wardens. The pool is still active; Professor Gousse has agreed to investigate it.\n> >\n> > #### D2 — Izek's Watch"],
  ["3. The Party/Quests/The Well of Many Worlds.md", "__body__", "> > - Baba Lysaga's unresolved vendetta from the Curse of Strahd arc.\n",
    "> > - Baba Lysaga's unresolved vendetta from the Curse of Strahd arc.\n> >\n> > ## Plan Changelog\n> > - 2026-11-28: The party has already been to Limbo (S49), and Redgrave reshaped it by will after Gond answered him. The Limbo leg of the route needs rethinking; the route itself is unchanged until the DM decides.\n"],
]
fs.writeFileSync(__dirname + '/extras.json', JSON.stringify(e, null, 1))
