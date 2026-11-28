---
obsidianUIMode: preview
---
```datacorejsx
const { RulesSearchBox } = await dc.require("z_Scripts/Datacore/RulesLookup.tsx")
return function View() { return <RulesSearchBox /> }
```

> [!tip]- Actions
> ![[Actions#Attack]]
> ![[Actions#Dash]]
> ![[Actions#Disarm]]
> ![[Actions#Disengage]]
> ![[Actions#Dodge]]
> ![[Actions#Grapple]]
> ![[Actions#Escape a Grapple]]
> ![[Actions#Help]]
> ![[Actions#Hide]]
> ![[Actions#Mark]]
> ![[Actions#Opportunity Attack]]
> ![[Actions#Shove]]

> [!warning]- Conditions
> ![[Conditions#Blinded]]
> ![[Conditions#Charmed]]
> ![[Conditions#Deafened]]
> ![[Conditions#Frightened]]
> ![[Conditions#Grappled]]
> ![[Conditions#Incapacitated]]
> ![[Conditions#Invisible]]
> ![[Conditions#Paralyzed]]
> ![[Conditions#Petrified]]
> ![[Conditions#Poisoned]]
> ![[Conditions#Prone]]
> ![[Conditions#Restrained]]
> ![[Conditions#Stunned]]

> [!abstract]- Skill Check DCs
> | Difficulty | DC |
> |---|---|
> | Very Easy | 5 |
> | Easy | 10 |
> | Medium | 15 |
> | Hard | 20 |
> | Very Hard | 25 |
> | Nearly Impossible | 30 |

> [!abstract]- Cover
> | Cover | AC/DEX Bonus | Description |
> |---|---|---|
> | Half | +2 | Low wall, furniture, another creature |
> | Three-Quarters | +5 | Portcullis, arrow slit |
> | Total | Can't be targeted | Completely concealed |

> [!abstract]- Light & Vision
> | Condition | Effect |
> |---|---|
> | **Bright Light** | Normal vision |
> | **Dim Light** | Lightly obscured; disadvantage on Perception (sight) |
> | **Darkness** | Heavily obscured; effectively blinded |
> | **Darkvision** | Dim light → bright; darkness → dim (no color) |
> | **Lightly Obscured** | Disadvantage on Wisdom (Perception) relying on sight |
> | **Heavily Obscured** | Effectively blinded |

> [!abstract]- Travel Pace
> | Pace | Per Minute | Per Hour | Per Day | Effect |
> |---|---|---|---|---|
> | Fast | 400 ft | 4 miles | 30 miles | −5 passive Perception |
> | Normal | 300 ft | 3 miles | 24 miles | — |
> | Slow | 200 ft | 2 miles | 18 miles | Can use Stealth |
>
> **Forced March:** After 8 hours, DC 10 + 1 per hour CON save or gain exhaustion.
> **Difficult Terrain:** Halves travel speed.

> [!abstract]- Exhaustion Levels
> | Level | Effect |
> |---|---|
> | 1 | Disadvantage on ability checks |
> | 2 | Speed halved |
> | 3 | Disadvantage on attack rolls and saving throws |
> | 4 | Hit point maximum halved |
> | 5 | Speed reduced to 0 |
> | 6 | Death |
>
> Long rest reduces exhaustion by 1 (with food & drink).

> [!abstract]- Object AC & HP
> | Material | AC | HP (per inch) |
> |---|---|---|
> | Cloth, paper | 11 | 1d4 (2) |
> | Crystal, glass, ice | 13 | 1d6 (3) |
> | Wood, bone | 15 | 1d6 (3) |
> | Stone | 17 | 1d8 (4) |
> | Iron, steel | 19 | 1d8 (4) |
> | Mithral | 21 | 1d10 (5) |
> | Adamantine | 23 | 1d10 (5) |

> [!abstract]- Concentration
> A caster maintaining concentration must make a CON save when:
> - Taking damage (DC = 10 or half damage taken, whichever is higher)
> - Incapacitated or killed
> - Environmental effects (DM discretion, DC 10)
>
> Only **one** concentration spell at a time.

> [!abstract]- Setting DCs for Traps & Hazards
> | Trap Danger | Save DC | Attack Bonus |
> |---|---|---|
> | Setback | 10–11 | +3 to +5 |
> | Dangerous | 12–15 | +6 to +8 |
> | Deadly | 16–20 | +9 to +12 |
>
> | Character Level | Setback | Dangerous | Deadly |
> |---|---|---|---|
> | 1–4 | 1d10 | 2d10 | 4d10 |
> | 5–10 | 2d10 | 4d10 | 10d10 |
> | 11–16 | 4d10 | 10d10 | 18d10 |
> | 17–20 | 10d10 | 18d10 | 24d10 |

> [!abstract]- Improvised Damage
> | Dice | Examples |
> |---|---|
> | 1d10 | Burned by coals, hit by falling bookcase, pricked by poison needle |
> | 2d10 | Struck by lightning, stumble into fire pit |
> | 4d10 | Hit by falling rubble, tumbling down a steep slope |
> | 10d10 | Crushed by compacting walls, hit by whirling steel blades |
> | 18d10 | Submerged in lava, hit by a crashing flying fortress |
> | 24d10 | Tumbling into a vortex on the Elemental Plane of Fire |