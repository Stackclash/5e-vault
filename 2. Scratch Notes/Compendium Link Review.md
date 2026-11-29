---
obsidianUIMode: preview
---
# Compendium link review (2026-11-28)

What the new strict matcher (`z_Scripts/Templater/find_file.js`) links each PC's D&D Beyond race, class, subclass, item, and spell to, compared with what the note links today. Nothing has changed yet: click **Update From DnD Beyond** on a PC to apply its column. "Plain text" means no compendium note matched and the name stays unlinked.

Links show the name or alias that matched, so a generic magic-item note keeps the item: `[[2 Weapon|+2 Longbow]]`.

Match kinds: **exact** = the name or an alias matches after normalizing; **near** = the note adds one word (Arrows → Arrows (20)).

## Faerah Duskrane

| Field | D&D Beyond name | Linked today | After update |
|---|---|---|---|
| item | Studded Leather, +1 | Glamoured Studded Leather | [[1 Armor\|+1 Studded Leather Armor]] (exact) |
| item | Longbow, +2 | Longbow | [[2 Weapon\|+2 Longbow]] (exact) |
| item | String | Necklace String Of Small Pink Pearls | plain text |

Spells: 3 of 3 will link (none are linked today).
Plain text (no compendium note): String.

## Marin

| Field | D&D Beyond name | Linked today | After update |
|---|---|---|---|
| item | Little Bag of Sand | Bag Of Beans | plain text |
| item | Small Knife | Charming Knife (HHHVI) | plain text |

Spells: 13 of 13 will link (none are linked today).
Plain text (no compendium note): Little Bag of Sand, Small Knife.

## Redgrave

| Field | D&D Beyond name | Linked today | After update |
|---|---|---|---|
| item | Heavy Plating | Heavy Crossbow | plain text |

Spells: 21 of 21 will link (none are linked today).
Plain text (no compendium note): Warforged Envoy, Heavy Plating.

## Roark Battleborn

No link changes.

Spells: 0 of 0 will link (none are linked today).

## Seluvis Felo'melorn

| Field | D&D Beyond name | Linked today | After update |
|---|---|---|---|
| item | Plate | Dwarven Plate | [[Plate Armor]] (exact) |
| item | Studded Leather | Glamoured Studded Leather | [[Studded Leather Armor]] (exact) |

Spells: 16 of 16 will link (none are linked today).

## Wisp

| Field | D&D Beyond name | Linked today | After update |
|---|---|---|---|
| item | Little Bag of Sand | Bag Of Beans | plain text |
| item | Small Knife | Charming Knife (HHHVI) | plain text |

Spells: 45 of 45 will link (none are linked today).
Plain text (no compendium note): Awakened Cat, Little Bag of Sand, Small Knife.

## Yevelda Ovak

> [!note] Her vault inventory is one item behind D&D Beyond (a Spear, +1 was added there), so most rows below are a shift, not wrong links. The update replaces the list.

| Field | D&D Beyond name | Linked today | After update |
|---|---|---|---|
| item | Spear, +1 | Handaxe | [[1 Weapon\|+1 Spear]] (exact) |
| item | Handaxe | Javelin | [[Handaxe]] (exact) |
| item | Javelin | Greataxe | [[Javelin]] (exact) |
| item | Greataxe | Backpack | [[Greataxe]] (exact) |
| item | Backpack | Thieves Tools | [[Backpack]] (exact) |
| item | Thieves' Tools | Bedroll | [[Thieves Tools]] (exact) |
| item | Bedroll | Mess Kit | [[Bedroll]] (exact) |
| item | Mess Kit | Rations 1 Day | [[Mess Kit]] (exact) |
| item | Rations (1 day) | Hempen Rope 50 Feet | [[Rations 1 Day]] (exact) |
| item | Rope, Hempen (50 feet) | Tinderbox | [[Hempen Rope 50 Feet]] (near) |
| item | Tinderbox | Torch | [[Tinderbox]] (exact) |
| item | Torch | Waterskin | [[Torch]] (exact) |
| item | Waterskin | — | [[Waterskin]] (exact) |

Spells: 3 of 3 will link (none are linked today).

## NPC races

> [!done] Applied 2026-11-28 (DM): lines 1–7 and 13 linked to the Bestiary (13 → Animated Armor); lines 8–12 keep their text.

The 13 NPCs whose `race` is plain text, matched against `5. Mechanics/Races` first and then the Bestiary (DM, 2026-11-28: Bestiary links allowed). Accept, change, or reject each line; nothing is written until you do.

| # | NPC | race today | Proposed |
|---|---|---|---|
| 1 | [[Doru (COS)]] | Vampire Spawn | [[5. Mechanics/Bestiary/Undead/Vampire Spawn.md\|Vampire Spawn]] |
| 2 | [[Majesto (COS)]] | Imp (devil) | [[5. Mechanics/Bestiary/Fiend/Imp.md\|Imp]] |
| 3 | [[Morgantha (COS)]] | Night Hag | [[5. Mechanics/Bestiary/Fiend/Night Hag.md\|Night Hag]] |
| 4 | [[Piccolo (COS)]] | Baboon | [[5. Mechanics/Bestiary/Beast/Baboon.md\|Baboon]] |
| 5 | [[Sangzor (COS)]] | Giant Goat | [[5. Mechanics/Bestiary/Beast/Giant Goat.md\|Giant Goat]] |
| 6 | [[The Abbot (COS)]] | Deva (celestial) | [[5. Mechanics/Bestiary/Celestial/Deva.md\|Deva]] |
| 7 | [[Vasilka (COS)]] | Flesh Golem (Construct) | [[5. Mechanics/Bestiary/Construct/Flesh Golem.md\|Flesh Golem]] |
| 8 | [[Kasimir Velikov (COS)]] | Dusk Elf | no match: keep text, or Races [[5. Mechanics/Races/Elf.md\|Elf]]? |
| 9 | [[Patrina Velikovna (COS)]] | Dusk Elf | no match: keep text, or Races Elf? |
| 10 | [[Rahadin (COS)]] | Dusk Elf | no match: keep text, or Races Elf? |
| 11 | [[Baba Lysagas Creeping Hut (COS)]] | Animated Construct | no match: keep text |
| 12 | [[Pidlwick Ii (COS)]] | Animated Construct | no match: keep text |
| 13 | [[Strahds Animated Armor (COS)]] | Animated Construct | no match: keep text, or [[5. Mechanics/Bestiary/Construct/Animated Armor.md\|Animated Armor]]? |

Redgrave ("Warforged Envoy") and Wisp ("Awakened Cat") have no race note either; they stay text unless you want one created.

