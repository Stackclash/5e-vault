---
obsidianUIMode: preview
statblock: inline
tags:
  - npc
  - compendium/src/5e/cos
  - monster/cr/7
  - monster/size/medium
  - monster/type/undead
condition: healthy
images:
  - 4. World Almanac/NPCs/img/vladimir-horngaard.webp
aliases:
  - Vladimir Horngaard
alignment: Lawful Neutral
relationships:
  - { target: "[[4. World Almanac/Factions/Order of the Silver Dragon.md|Order of the Silver Dragon]]", type: leader, note: field commander }
  - { target: "[[4. World Almanac/NPCs/Strahd Von Zarovich (COS).md|Strahd Von Zarovich]]", type: enemy }
  - target: "[[4. World Almanac/Places of Interest/Argynvostholt.md|Argynvostholt]]"
    type: home
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/Curse of Strahd/S16 Dark Castle in the Storm.md|S16 Dark Castle in the Storm]]"
party_relationships:
  Midnight Covenant: Ally
location: null
gist: "Revenant commander of the Order of the Silver Dragon at Argynvostholt, Godfrey's beloved, wanting Strahd to suffer forever; met S16."
summary: "A revenant knight at Argynvostholt who told the party Strahd's suffering must never end, and let them go once they had walked through a wall of fire."
revealed:
  Midnight Covenant: true
reveal: {}
facts:
  - text: Vladimir Horngaard believes Strahd's suffering must never end.
    learned:
      Midnight Covenant: "[[1. DM Toolkit/Session Journals/Curse of Strahd/S16 Dark Castle in the Storm.md|S16 Dark Castle in the Storm]]"
pronounced: null
race: '[[5. Mechanics/Bestiary/Undead/Revenant.md|Revenant]]'
gender: male
age: 34
occupation:
  - 'Field commander, Order of the Silver Dragon'
personality: >-
  Grim and singularly focused on vengeance, mourning a love he no longer lets
  himself feel.
ideal: Vengeance is all I have left.
bond: >-
  I have sworn oaths of allegiance to the Order of the Silver Dragon. Broken
  though the order may be, my allegiance never dies.
flaw: >-
  Destroying Strahd would end the vampire's torment, and that is something I
  will never allow.
goals: >-
  To keep Strahd trapped and suffering in Barovia forever — never to see him
  destroyed or freed.
likes: 'Combat with Strahd, the memory of honor now lost to hate'
dislikes: 'Weakness, mercy shown to Strahd, being reminded of Godfrey'
description: >-
  A revenant knight in dented half-plate, eyes burning with resolve that flares
  whenever Strahd is near.
history: >-
  Vladimir joined the Order of the Silver Dragon young and became a trusted
  field commander under its founder, the silver dragon Argynvost. When Strahd's
  armies swept the land, the order gave refuge to hundreds at Argynvost's valley
  — but Strahd hunted them down, and Vladimir watched him personally slay his
  beloved fellow knight, Sir Godfrey Gwilym, before the order and its dragon
  fell. Unwilling to accept defeat, Vladimir returned as a revenant, and his
  hatred was strong enough to drag Godfrey and other fallen knights back as
  well. He has waged a hopeless war against Strahd ever since, trapped in
  Barovia's mists along with the vampire he despises.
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
> > LIST FROM #session-journal WHERE contains(npcs, this.file.link) SORT date ASC, session_number ASC
> > ```
>
> > [!tab|no-t] Stats
> > ```statblock
> > "name": "Vladimir Horngaard (COS)"
> > "size": "Medium"
> > "type": "undead"
> > "alignment": "Lawful Evil"
> > "ac": !!int "17"
> > "ac_class": "[[/5. Mechanics/Items/Half Plate Armor.md|half plate armor]]"
> > "hp": !!int "192"
> > "hit_dice": "16d8 + 64"
> > "modifier": !!int "2"
> > "stats":
> >   - !!int "18"
> >   - !!int "14"
> >   - !!int "18"
> >   - !!int "13"
> >   - !!int "16"
> >   - !!int "18"
> > "speed": "30 ft."
> > "saves":
> >   - "strength": !!int "7"
> >   - "constitution": !!int "7"
> >   - "wisdom": !!int "6"
> >   - "charisma": !!int "7"
> > "damage_resistances": "necrotic, psychic"
> > "damage_immunities": "poison"
> > "condition_immunities": "[[/5. Mechanics/Rules/Conditions.md#Charmed|charmed]], [[/5. Mechanics/Rules/Conditions.md#Exhaustion|exhaustion]],\
> >   \ [[/5. Mechanics/Rules/Conditions.md#Frightened|frightened]], [[/5. Mechanics/Rules/Conditions.md#Paralyzed|paralyzed]],\
> >   \ [[/5. Mechanics/Rules/Conditions.md#Poisoned|poisoned]], [[/5. Mechanics/Rules/Conditions.md#Stunned|stunned]]"
> > "gear":
> >   - "[[/5. Mechanics/Items/2 Weapon.md|+2 greatsword]]"
> > "senses": "[[/5. Mechanics/Rules/Senses.md#Darkvision|darkvision]] 60 ft., passive Perception\
> >   \ 13"
> > "languages": "Common, Draconic"
> > "cr": "7"
> > "traits":
> >   - "desc": "Vladimir regains 10 hit points at the start of his turn. If he takes\
> >       \ fire or radiant damage, this trait doesn't function at the start of his next\
> >       \ turn. Vladimir's body is destroyed only if he starts his turn with 0 hit points\
> >       \ and doesn't regenerate."
> >     "name": "Regeneration"
> >   - "desc": "When Vladimir's body is destroyed, his soul lingers. After 24 hours,\
> >       \ the soul inhabits and animates another corpse on the same plane of existence\
> >       \ and regains all its hit points. While the soul is bodiless, a [[/5. Mechanics/Spells/Wish.md|wish]]\
> >       \ spell can be used to force the soul to go to the afterlife and not return."
> >     "name": "Rejuvenation"
> >   - "desc": "Vladimir wields a [[/5. Mechanics/Items/2 Weapon.md|+2 greatsword]] with\
> >       \ a hilt sculpted to resemble silver dragon wings and a pommel shaped like a\
> >       \ silver dragon's head clutching a black opal between its teeth. "
> >     "name": "Special Equipment"
> >   - "desc": "Vladimir is immune to effects that turn undead."
> >     "name": "Turn Immunity"
> >   - "desc": "Vladimir knows the distance to and direction of Strahd, even if Strahd\
> >       \ and Vladimir are on different planes of existence. If Strahd is destroyed,\
> >       \ Vladimir knows."
> >     "name": "Vengeful Tracker"
> > "actions":
> >   - "desc": "Vladimir makes two fist attacks or two attacks with his +2 Greatsword."
> >     "name": "Multiattack"
> >   - "desc": "*Melee Weapon Attack:* +7 to hit, reach 5 ft., one target. *Hit:* 11\
> >       \ (2d6 + 4) bludgeoning damage. Strahd, the target of Vladimir's sworn vengeance,\
> >       \ takes an extra 14 (4d6) bludgeoning damage. Instead of dealing damage, Vladimir\
> >       \ can grapple the target (escape DC 14) provided the target is Large or smaller."
> >     "name": "Fist"
> >   - "desc": "*Melee Weapon Attack:* +9 to hit, reach 5 ft., one target. *Hit:* 20\
> >       \ (4d6 + 6) slashing damage. Against Strahd, Vladimir deals an extra 14 (4d6)\
> >       \ slashing damage with this weapon."
> >     "name": "Greatsword +2"
> >   - "desc": "Vladimir can target Strahd within 30 feet provided he can see Strahd.\
> >       \ Strahd must make a DC 15 Wisdom saving throw. On a failure, Strahd is [[/5. Mechanics/Rules/Conditions.md#Paralyzed|paralyzed]]\
> >       \ until Vladimir deals damage to him, or until the end of Vladimir's next turn.\
> >       \ When the paralysis ends, Strahd is [[/5. Mechanics/Rules/Conditions.md#Frightened|frightened]]\
> >       \ of Vladimir for 1 minute. Strahd can repeat the saving throw at the end of\
> >       \ each of his turns, with disadvantage if he can see Vladimir, ending the [[/5. Mechanics/Rules/Conditions.md#Frightened|frightened]]\
> >       \ condition on itself on a success."
> >     "name": "Vengeful Glare"
> > "source":
> >   - "CoS"
> > "image": "/4. World Almanac/NPCs/token/vladimir-horngaard-cos.webp"
> > ```
>
> > [!dm] DM
> > ```dataviewjs
> > await dv.view("views/dmPanel", {current: dv.current()})
> > ```
> >
> > `BUTTON[edit-dm-notes]`
> > ## DM Notes
> > ### Plot Hooks
> >
> >
> > ### Hidden Details
> >
> >
> > ### General Notes
> >
> > #### Source
> > *Source: Curse of Strahd p. 241*
> >
> > Vladimir Horngaard joined the Order of the Silver Dragon at a young age and quickly earned the friendship of its founder, the silver dragon Argynvost. When he became a knight of the order, he traveled to distant lands to wage war against the forces of evil. The dragon stayed home and, in the guise of a human noble named Lord Argynvost, brought new initiates into the order.
> >
> > #### Enemies of Strahd
> >
> > Vladimir found himself fighting Strahd's armies time and again as they swept across the land. When it became clear that Strahd couldn't be stopped, the knights of the order led hundreds of refugees to Argynvost's valley, but Strahd tracked them to their sanctuary and overwhelmed them with a vast force. Vladimir, whom Argynvost had made a field commander, couldn't hold back the evil tide and was killed, only after the heartbreak of witnessing Strahd himself slay Vladimir's beloved, his fellow knight Sir Godfrey Gwilym. With the battle won, Strahd surrounded Argynvostholt. Rather than cower in his lair, Argynvost emerged and battled Strahd's armies to the bitter end.
> >
> > #### Deadly Vengeance
> >
> > Unwilling to accept his failure, Vladimir returned as a revenant. So great was his hatred of Strahd and his thirst for vengeance that those feelings fueled the spirits of many of his fellow knights - including Godfrey - to come back as revenants as well. Vladimir continued to wage the hopeless war, even as Strahd tightened his grip on the valley.
> >
> > When Strahd became a vampire, Vladimir and his revenants should have gone to their eternal rest. But Strahd's deeds were so heinous that Barovia and the knight's spirits became trapped behind curtains of mist.
> >
> > ##### Blinded by Hatred
> >
> > Vladimir hates Strahd but doesn't want to see the vampire given his final rest. Vladimir wants Strahd to suffer forever for the deaths of Godfrey and Argynvost, the destruction of their order, and all the other crimes of which the vampire is guilty. Vladimir believes that all of Barovia has been swept into hell, and he wants to make sure that Strahd stays trapped in it forever. It angers Vladimir that he and his fellow knights are also trapped, but in Vladimir's mind, such is the price of keeping the vampire confined. Even his love for Godfrey is now just a dim memory shrouded by his hate.
> >
> > Were Vladimir to let go of his hatred, his spirit would find peace and could remember the warmth of love. Were Strahd to be defeated, even temporarily, the mists surrounding Barovia would fade, allowing the spirits of Vladimir and his knights to enter the afterlife. Nevertheless, Vladimir would rather savor Strahd's torment than bring peace to his fallen order or peace to the land of Barovia. Gone are the days of honor and valor.
> >
> > #### Statistics
> >
> > Vladimir Horngaard has the statistics of a revenant with the following modifications:
> >
> > - Vladimir's alignment is lawful evil.  
> > - His Armor Class is 17 (half plate).  
> > - He has 192 hit points.  
> > - He speaks Common and Draconic.  
> > - Vladimir wields a +2 greatsword with a hilt sculpted to resemble silver dragon wings and a pommel shaped like a silver dragon's head clutching a black opal between its teeth. As an action, he can make two attacks with the sword (`dice:1d20+9|noform|noparens|text(+9)` to hit). It deals `dice:4d6+6|noform|noparens|avg|text(20)` (`4d6 + 6`) slashing damage on a hit. Against Strahd, Vladimir deals an extra `dice:4d6|noform|noparens|avg|text(14)` (`4d6`) slashing damage with the weapon.  
> > - Vladimir has a challenge rating of 7 (2,900 XP).  
> >
> > #### Revenant
> >
> > A revenant forms from the soul of a mortal who met a cruel and undeserving fate. It claws its way back into the world to seek revenge against the one who wronged it. The revenant reclaims its mortal body and superficially resembles a zombie. However, instead of lifeless eyes, a revenant's eyes burn with resolve and flare in the presence of its adversary. If the revenant's original body was destroyed or is otherwise unavailable, the spirit of the revenant enters another humanoid corpse. Regardless of the body the revenant uses as a vessel, its adversary always recognizes the revenant for what it truly is.
> >
> > ##### Hunger for Revenge
> >
> > A revenant has only one year to exact revenge. When its adversary dies, or if the revenant fails to kill its adversary before its time runs out, it crumbles to dust and its soul fades into the afterlife. If its foe is too powerful for the revenant to destroy on its own, it seeks worthy allies to help it fulfill its quest.
> >
> > ##### Divine Justice
> >
> > No magic can hide a creature pursued by a revenant, which always knows the direction and distance between it and the target of its vengeance. In cases where the revenant seeks revenge against more than one adversary, it pursues them one at a time, starting with the creature that dealt it the killing blow. If the revenant's body is destroyed, its soul flies forth to seek out a new corpse in which to resume its hunt.
> >
> > ##### Undead Nature
> >
> > A revenant doesn't require air, food, drink, or sleep.
> >
> > - **Ideal.** "Vengeance is all I have left."  
> > - **Bond.** "I have sworn oaths of allegiance to the Order of the Silver Dragon. Broken though the order may be, my allegiance never dies."  
> > - **Flaw.** "Destroying Strahd would end the vampire's torment, and that is something I will never allow."  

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
