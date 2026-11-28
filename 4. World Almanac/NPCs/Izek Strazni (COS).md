---
obsidianUIMode: preview
statblock: inline
tags:
  - npc
  - compendium/src/5e/cos
condition: healthy
images:
  - 4. World Almanac/NPCs/img/izek-strazni.webp
aliases:
  - Izek Strazni
alignment: Neutral Evil
relationships:
  - target: "[[4. World Almanac/Factions/House Vallakovich.md|House Vallakovich]]"
    type: former-member
    note: Baron Vallakovich's household
  - target: "[[4. World Almanac/NPCs/Vecna.md|Vecna]]"
    type: serves
    note: former; freed from Vecna's control (S49)
  - target: "[[4. World Almanac/NPCs/Ireena Kolyana (COS).md|Ireena Kolyana]]"
    type: sister
    note: both know
  - target: "[[4. World Almanac/NPCs/Baron Vargas Vallakovich (COS).md|Baron Vargas Vallakovich]]"
    type: employer
    note: former; the Baron pardoned him and took him in
  - target: "[[3. The Party/Players/Yevelda Ovak.md|Yevelda Ovak]]"
    type: friend
    note: she flirted with him in Vallaki (S9)
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/The Hunt for Vecna/S9 The Mob of Vallaki.md|S9 The Mob of Vallaki]]"
party_relationships:
  Midnight Covenant: Friendly
location: "[[4. World Almanac/Places of Interest/Greyfen Hollow.md|Greyfen Hollow]]"
gist: "Ireena's brother, his arm the Hand of Vecna; ran Vecna's works at Greyfen Hollow until the party freed him (S49)."
summary: "A man from Vallaki whom Yevelda flirted with during the mob; he fought beside the party in the werewolf siege at the tower. Long after Barovia they found him guarding a glowing green pool beneath Greyfen Hollow, with a fiendish arm, and fought him. Redgrave cut the arm away, and in Limbo he remade Izek fully human."
revealed:
  Midnight Covenant: true
reveal: {}
facts:
  - text: Izek survived the fall of Castle Ravenloft and was claimed by Vecna's power in that moment; the party freed him from Vecna's control (S49).
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/The Hunt for Vecna/S49 Willed Into Being.md|S49 Willed Into Being]]"
    locked: true
  - text: Izek's fiendish arm was a gift from Vecna, granted from inside the Amber Temple.
    learned: {}
  - text: Izek's arm is the Hand of Vecna, grafted onto the stump the dire wolf left.
    learned: {}
  - text: Vecna speaks to Izek through the Hand, and Izek obeys out of debt, not compulsion.
    learned: {}
  - text: The amber under Izek's skin is the same Eludrax soul-craft as the Amber Wardens' conduits and Marrow's graft.
    learned: {}
  - text: Izek knows what the casked distillate leaving Greyfen Hollow is for.
    learned: {}
  - text: Redgrave cut Izek's fiendish arm off with the Sunsword, and the severed arm carried Izek, Redgrave, and Yevelda into Limbo.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/The Hunt for Vecna/S49 Willed Into Being.md|S49 Willed Into Being]]"
  - text: In Limbo, Redgrave remade Izek's body and stripped away everything demonic; Izek is fully human.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/The Hunt for Vecna/S49 Willed Into Being.md|S49 Willed Into Being]]"
pronounced: EYE-zek STRAHZ-nee
race: '[[5. Mechanics/Races/Human.md|Human]]'
gender: male
age: 34
occupation:
  - Hand of the Whispered One (former)
  - Enforcer to Baron Vallakovich (former)
personality: >-
  Quieter than he was. The old volatility has gone somewhere colder — he no
  longer needs to raise his voice to be obeyed, and he knows it. Still capable of
  sudden, total violence; simply no longer interested in performing it.
ideal: Fear is a powerful weapon. I use it to get what I want.
bond: >-
  I am loyal to my master, for he saved me when I was dying and gave me the arm
  no one else would. I owe him my life. He isn't family either.
flaw: 'I would do anything, kill anything, to find my sister.'
goals: >-
  Undecided after S49. With the Hand gone, the debt to Vecna is broken; what he wants now, and what he owes the party, is still open.
likes: 'Wine, fire, the fear he inspires, carving badly'
dislikes: >-
  Being pitied, being thanked, being asked why — and above all, being made to
  explain himself to people who used to like him
description: >-
  Human again. In Limbo (S49) Redgrave rebuilt his body and stripped out everything demonic: the fiendish arm, the plated growth over the ribs, the lengthened jaw, the amber veining. He has a whole human left arm and stands at an ordinary man's height.
history: >-
  Izek lost his arm and his baby sister to a dire wolf attack as a boy, and grew
  up an orphaned sociopath in Vallaki until Baron Vallakovich pardoned his
  crimes and took him into his home. Loyal ever since, he awoke one morning
  years later to find a fiendish new arm had grown in place of the one he lost.
  He enforced the burgomaster's will, drank heavily, and secretly kept a room of
  dolls carved in the likeness of a woman from his dreams — Ireena Kolyana, his
  own long-lost sister, though neither of them knew it.

  He fought alongside the Midnight Covenant. When Strahd's werewolves stormed
  Van Richten's Tower (S15), Izek held the top floor with Faerah Duskrane and
  Seluvis Felo'melorn and did not break. He and Ireena were still sheltering
  there when the party left for Argynvostholt (S16). [[Yevelda Ovak]] flirted
  with him in Vallaki during the mob crisis (S9), and he has not forgotten it.

  He was somewhere in the chaos when Castle Ravenloft came down and Vecna's
  escaping power swept out through Barovia. It found him dying. It did not
  leave him that way. He has not been seen since — until Greyfen Hollow, where
  he now stands over the Silent Ascendency's works as the only thing there that
  answers directly to the Whispered One.
---
> [!infobox]
> ```dataviewjs
> await dv.view('views/imageCarousel', {current: dv.current()})
> ```
> ```meta-bind
> INPUT[imageListSuggester(optionQuery("/"),class(hide-image)):images]
> ```
> ###### Bio
>  |
>  ---|---|
> **Race** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'race'})` |
> **Gender** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'gender'})` |
> **Age** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'age'})` |
> **Alignment** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'alignment'})` |
> ###### Info
>  |
>  ---|---|
> **Alias(es)** | `INPUT[inlineList:aliases]` |
> **Occupation(s)** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'occupation'})` |
> **Current Location** | `$=await dv.view('utils/noteFieldInput', {current: dv.current(), field: 'location'})` |
> **Faction(s)** | `$= (dv.current().relationships ?? []).filter(r => r && ["member","leader","founder","agent","former-member"].includes(r.type)).map(r => r.target).join(", ")` |
> **Religion(s)** | `$= (dv.current().relationships ?? []).filter(r => r && ["worships","cleric-of"].includes(r.type)).map(r => r.target).join(", ")` |

```dataviewjs
await dv.view('views/entityHeader', {current: dv.current()})
```

> [!tabs]
> ```meta-bind
> INPUT[select(class(tabbed), option(At the Table), option(Lore), option(Player-Facing), option(Connections), option(Stats), option(DM)):memory^tab]
> ```
>
> > [!tab|no-t] At the Table
> > **Appearance** `INPUT[text:appearance]`
> >
> > **Voice** `BUTTON[pop-voice]`
> > `INPUT[textArea:voice]`
> >
> > **Goals** `BUTTON[pop-goals]`
> > `INPUT[textArea:goals]`
> >
> > **Personality** `BUTTON[pop-personality]`
> > `INPUT[textArea:personality]`
> >
> > **Ideal** `BUTTON[pop-ideal]`
> > `INPUT[textArea:ideal]`
> >
> > **Bond** `BUTTON[pop-bond]`
> > `INPUT[textArea:bond]`
> >
> > **Flaw** `BUTTON[pop-flaw]`
> > `INPUT[textArea:flaw]`
> >
> > **Likes** `BUTTON[pop-likes]`
> > `INPUT[textArea:likes]`
> >
> > **Dislikes** `BUTTON[pop-dislikes]`
> > `INPUT[textArea:dislikes]`
>
> > [!tab|no-t] Lore
> > **Description** `BUTTON[pop-description]`
> > `INPUT[textArea:description]`
> >
> > **History** `BUTTON[pop-history]`
> > `INPUT[textArea:history]`
>
> > [!player] Player-Facing
> > **Revealed to the party** `$=await dv.view('utils/metaBindInput', {type: 'toggle', field: ['revealed', dv.page(dv.page(dv.page('Configuration').active_campaign).party).file.name]})`
> >
> > **Public name** `$=await dv.view('utils/metaBindInput', {type: 'text', field: ['public_name', dv.page(dv.page(dv.page('Configuration').active_campaign).party).file.name]})` (optional: shown instead of the note name)
> >
> > **Also show** `$=await dv.view('utils/metaBindInput', {type: 'inlineList', field: ['reveal', dv.page(dv.page(dv.page('Configuration').active_campaign).party).file.name]})` (extra fields the site may show, e.g. images, occupation)
> >
> > **Summary** `BUTTON[pop-summary]`
> > `INPUT[textArea:summary]`
> >
> > **Facts**
> > ```datacorejsx
> > const { FactsTable } = await dc.require("z_Scripts/Datacore/FactsTable.tsx")
> > return function View() { return <FactsTable /> }
> > ```
>
> > [!tab|no-t] Connections
> > `BUTTON[add-relationship]` `BUTTON[remove-relationship]`
> >
> > ```dataviewjs
> > await dv.view("views/npcRelationships", { current: dv.current() })
> > ```
> >
> > **Quests**
> > ```dataview
> > LIST FROM #quest WHERE contains(npcs.name, this.file.link)
> > ```
> >
> > **Sessions**
> > ```dataview
> > LIST FROM #session-journal WHERE contains(npcs, this.file.link) SORT session_number ASC
> > ```
>
> > [!tab|no-t] Stats
> > ```statblock
> >
> > ```
>
> > [!dm] DM
> > ```dataviewjs
> > await dv.view("views/dmPanel", {current: dv.current()})
> > ```
> >
> > `BUTTON[edit-dm-notes]`
> > ## DM Notes
> > Group (from the old groups field): Vecna's claimed
> >
> > ### Plot Hooks
> > - He is the party's first proof that Vecna takes people *personally* — not as a distant cosmic threat but as someone who reached into Barovia, picked a specific dying man out of the rubble, and kept him.
> > - He is [[Yevelda Ovak]]'s thread. She flirted with him in Vallaki (S9); he held a tower door against werewolves alongside [[Faerah Duskrane]] (S15). Every person in the party has a reason to hesitate.
> > - The amber under his skin is the same craft as the [[Amber Warden]] conduits and [[Marrow]]'s graft. That connection is available *by sight*, with no roll, to anyone who looks at all three.
> >
> > ### Hidden Details
> >
> > S49 (2026-11-14): defeated; Redgrave severed the Hand with the Sunsword and remade him fully human in Limbo. The Hand returned to Vecna. He still carries the courier case.
> >
> > **Campaign-bible dependency.** The bible currently slots Izek into Act II, Arc 3 ("Claim a Vessel") as a rescue-or-mercy dilemma. This early reappearance changes that; the DM has said the bible will be revised but is not making that change yet, so the Act II text stands as written for now.
> >
> > STILL DM-ONLY — where the arm came from. Izek's fiendish arm was never a Barovian accident and never Strahd's doing. It was a gift, granted from inside the Amber Temple by Vecna himself, to a crippled, drunk, furious young man who wanted it badly enough to be heard. Izek did not know who had answered him then. He knows now. It is the single fact he will not say out loud.
> >
> > The arm is the Hand of Vecna (DM decision, 2026-11-13; a player guessed it at the table). Vecna's own severed left hand was sent out of the Amber Temple and grafted onto the stump the dire wolf left. The red, barbed fiend-flesh is what grew out of the Hand over the years, and since Ravenloft it has kept spreading up the shoulder and across the ribs. Vecna is not inside Izek. The Hand is a connection, and Vecna uses it to speak to him whenever he likes. No one else hears that voice; they only hear Izek answering it. When Vecna gives an order, Izek hesitates and then obeys, because he owes the debt. He is not compelled. The Hand also makes him a far stronger candidate for Act II's "Claim a Vessel" than anyone has realised.
> >
> > This makes him the prototype the Amber Wardens are imitating: the first successful graft of Eludrax's soul-craft onto a living frame, made by hand as a favour, decades before the Ascendency began mass-producing a cruder version in stone. The amber veining under his skin is the same substance as the Wardens' conduits and as the graft at the nape of [[Marrow]]'s neck. A party that looks properly can connect all three by sight alone — that is the intended reveal here, and it is a reveal about Vecna's reach, not about his plan.
> >
> > He is NOT controlled, charmed, or compelled. He is lucid, and he is choosing this. Vecna gave him the arm when he was nothing, and saved his life at Ravenloft when he was dying, and Izek pays what he owes — the same bond he had to Vallakovich, transplanted whole onto a worse master. He is not happy. He is not conflicted enough to stop.
> >
> > He knows what the casked distillate leaving Greyfen Hollow is for. He will not say, and he cannot be made to.
> >
> > ### General Notes
> > **Stat block redesign (2026-11-13).** Rebuilt again at the DM's direction. The CR 17 deterrent below was too weak to stand up to the whole party solo, and the scene is now a real fight. Changes: HP raised to 325. A Hand of Vecna trait adds +2d8 cold to every hit, *finger of death* and *teleport* from charges, and cold resistance. Spellcasting adds Deep Magic (KPDM) reality-bending spells (*alter time flow*, *chaotic world*, *time slippage*, *reset*, *swift exchange*) plus *synaptic static* and *counterspell*. **The Whispered Truth** replaces Pyre of the Whispered One: each target saves with its *lowest* modifier. Regeneration is 10 per round, and radiant damage switches it off. The guaranteed exit is now **Recalled by the Hand**.
> > - **Offense:** about 82 damage per round over three rounds (Whispered Truth ×2 targets at 54, then an attack plus *synaptic static* ×2 at about 80, then multiattack at 46, plus Grasp at 22 per round). That's the CR 13 row. Attack +12 against the row's +8 adds about 1.5 → **~14.5**. Control spells (*time slippage*, *chaotic world*, *alter time flow*) aren't counted in that number.
> > - **Defense:** 325 HP plus about 30 from regeneration is 355. Magic Resistance counts as +2 AC (effective 20), plus three Legendary Resistances → **~19.5**.
> > - **Verdict: CR 17.** In practice the party only has to burn through about half of that (to 162) before the recall.
> >
> > **His Barovia-era stat block**, for reference or flashback: Medium humanoid, AC 14 (studded leather), HP 112 (15d8 + 45), speed 30 ft., STR 18 DEX 15 CON 16 INT 10 WIS 9 CHA 15, Intimidation +8, Perception +2, passive Perception 12, CR 5. *Brute.* Multiattack: two battleaxe attacks, +7 to hit, 13 (2d8 + 4) slashing, or 15 (2d10 + 4) two-handed. *Hurl Flame:* ranged spell attack +5, range 60 ft., 10 (3d6) fire. Source: CoS p. 232.
> >
> > **Design intent on the sadness.** He is lucid and uncoerced, which is what makes him work. The temptation is to write him as a tragic puppet; resist it. He weighed a debt against people he liked, and the debt won, and he knows exactly what that makes him. Play him quiet, brief, and a little embarrassed — never anguished. The anguish belongs to the players.
> >
> > #### Source
> > *Source: Curse of Strahd p. 232*
> >
> > Izek and his sister were born in Vallaki. One morning, their father and their uncle took them fishing on Lake Zarovich. On the way back to town, a dire wolf attacked Izek and bit off his left arm. His father carried Izek back to town while his uncle distracted the beast. His sister ran and hid in the woods and was never seen again.
> >
> > Unlike his sister, Izek was born without a soul. As time wore on, he forgot his lost sister and learned to cope with his disability.
> >
> > #### Orphaned Killer
> >
> > Izek's parents succumbed to their grief, leaving him an orphan. He became a sociopath. Other children ruthlessly mocked him because of his dead family and his missing arm, but he was a large boy and had no trouble killing them and disposing of their bodies. He was eventually caught in the act and brought to the burgomaster. Instead of punishing the boy for his crimes, Baron Vallakovich pardoned Izek and took him into his home. Izek has been loyal to the burgomaster ever since, enjoying the power of his position and the comforts of his master's mansion. When he isn't enforcing the burgomaster's will, Izek drinks copious amounts of wine.
> >
> > #### Fiendish Gift
> >
> > After years of doing Baron Vallakovich's dirty work, Izek awakened from a drunken stupor one morning to find that he had grown a new arm to replace the one he had lost.
> >
> > The new appendage has barbed spines, elongated fingers, and long nails. He can create fire with the snap of his fiendish fingers and has used the flames to put the fear of the devil in every Vallakian.
> >
> > #### Doll Collector
> >
> > Perhaps more disturbing than his fiendish arm and his murderous nature is Izek's collection of dolls, which he keeps in his bedroom in the burgomaster's mansion. Izek often has dreams of a beautiful young woman, and for years he has forced a local toymaker named Gadof Blinsky to craft dolls in her likeness. The woman is Ireena Kolyana, although Izek doesn't know her name.
> >
> > #### Family Is Forever
> >
> > Izek has dreams of Ireena. If he spots her, he tries to take her by force to the burgomaster's mansion. If he succeeds, he holds her captive in his bedroom (chapter 5, area N3j). Unknown to Izek and Ireena, they are brother and sister. Ireena fled after Izek was attacked by the dire wolf and became lost in the woods. She wandered for days in shock until she was found and adopted by Kolyan Indirovich in the village of Barovia. Izek covets her in an unwholesome way and won't allow anyone or anything to come between them.
> >
> > - **Ideal.** "Fear is a powerful weapon. I use it to get what I want."  
> > - **Bond.** "I am loyal to my master, Baron Vallakovich, for he brought me into his home. I owe him my life, but he isn't family."  
> > - **Flaw.** "I would do anything, kill anything, to find my sister."  

```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Voice in a larger window
style: default
id: pop-voice
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: voice
      label: Voice
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Goals in a larger window
style: default
id: pop-goals
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: goals
      label: Goals
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Personality in a larger window
style: default
id: pop-personality
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: personality
      label: Personality
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Ideal in a larger window
style: default
id: pop-ideal
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: ideal
      label: Ideal
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Bond in a larger window
style: default
id: pop-bond
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: bond
      label: Bond
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Flaw in a larger window
style: default
id: pop-flaw
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: flaw
      label: Flaw
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Likes in a larger window
style: default
id: pop-likes
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: likes
      label: Likes
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Dislikes in a larger window
style: default
id: pop-dislikes
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: dislikes
      label: Dislikes
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Description in a larger window
style: default
id: pop-description
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: description
      label: Description
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit History in a larger window
style: default
id: pop-history
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: history
      label: History
```
```meta-bind-button
style: primary
label: Add Relationship
id: add-relationship
hidden: true
actions:
  - type: runTemplaterFile
    templateFile: "z_Templates/Templater/Functional/Add Relationship.md"
```
```meta-bind-button
style: destructive
label: Remove Relationship
id: remove-relationship
hidden: true
actions:
  - type: runTemplaterFile
    templateFile: "z_Templates/Templater/Functional/Remove Relationship.md"
```
```meta-bind-button
label: Edit DM Notes
icon: pencil
style: default
id: edit-dm-notes
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/editSection.js
    args:
      heading: DM Notes
      prefix: "> > "
```
```meta-bind-button
label: ""
icon: maximize-2
tooltip: Edit Summary in a larger window
style: default
id: pop-summary
hidden: true
actions:
  - type: js
    file: z_Scripts/Meta Bind/popOutEditor.js
    args:
      field: summary
      label: Summary
```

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
