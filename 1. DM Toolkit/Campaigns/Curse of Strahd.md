---
obsidianUIMode: preview
party: "[[3. The Party/Parties/Midnight Covenant.md|Midnight Covenant]]"
world: "[[4. World Almanac/Worlds/Eldoria.md|Eldoria]]"
status: finished
level_range: "1–10"
arc: ""
summary: "Swallowed by a sinister fog, the Midnight Covenant found themselves trapped in Barovia, a land of endless mist ruled by the vampire lord Strahd von Zarovich. From the haunted halls of the Death House to the streets of Vallaki and the towers of Castle Ravenloft, they gathered the treasures a Vistani reading foretold, stood with the folk who still resisted, and struck Strahd down on his own wedding day. With his death the mists that had bound Barovia for centuries finally lifted, but as Ravenloft fell, a voice from distant Mount Ghakis thanked them for setting it free, and gave its name: Vecna."
site_slug: "curse-of-strahd"
tags:
  - campaign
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

> [!dm] Lines & Veils
> **Lines** (never in the game):
> - Sexual violence.
>
> **Veils** (happens off-screen):
> - Romance and intimacy: relationships can develop, but intimate scenes are not depicted.

# Premise

The **[[Midnight Covenant]]** are drawn by the mists into **[[Barovia]]**, Strahd von Zarovich's domain on [[Eldoria]]. The campaign ends with Strahd's destruction (S33) and the party's farewell to Barovia (S34). It continues as **[[The Hunt for Vecna]]**.

# Tone

Gothic horror: ominous, dread-heavy, and gritty, with room for banter between the dark beats. Consequences stick.

# Power Level

- **Levels 1–10.** Roster: [[Faerah Duskrane]], [[Marin]], [[Redgrave]], [[Seluvis Felo'melorn]], [[Yevelda Ovak]].
- **Lethality: hard but survivable.**

# The Villain

**[[Strahd Von Zarovich (COS)|Strahd von Zarovich]]**, destroyed in S33. [[Redgrave]]'s final blow drew out his soul, and that freed Vecna from the Amber Temple.

# Campaign Arc

Ran the published *Curse of Strahd* module. Climax: the wedding at Castle Ravenloft (S33). Epilogue: Farewell to Barovia (S34).

## Endings

Strahd destroyed; the mists lifted; Barovia's allies stayed to rebuild (S34).

# Character Tie-Ins

- [[Yevelda Ovak]]'s parents died defending [[Barovia]].
- [[Marin]] and [[Seluvis Felo'melorn]] stayed in Barovia to help rebuild (S34).
- Each PC's ongoing thread lives in [[The Hunt for Vecna]].

# Active Threads

None. Threads that run on ([[Baba Lysaga (COS)|Baba Lysaga]]'s vendetta, [[Izek Strazni (COS)|Izek Strazni]], [[Anastrasya Karelova (COS)|Anastrasya Karelova]], the Fortunes of Ravenloft) are tracked in [[The Hunt for Vecna]].

## Fortunes of Ravenloft
- [[Tome of Strahd]] — found in Van Richten's Tower (S12)
- [[Sunsword]] — found with one of the Wizard of Wines gems in Baba Lysaga's Creeping Hut
- [[Holy Symbol of Ravenkind]] — found in a treasure hoard in the Amber Temple

# Locked Canon

None of its own. The S33 canon is The Hunt for Vecna's premise and stays there.

# Timelines
```aat-vertical
COS
```

# Plan Changelog
- 2026-11-28: Campaign created by splitting S0–S34 out of The Hunt for Vecna (DM). Bible written from the DM's accepted lines 1–11 (split plan S2).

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
