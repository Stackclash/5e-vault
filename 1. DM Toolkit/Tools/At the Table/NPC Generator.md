---
obsidianUIMode: preview
---
Quick rolls for an NPC at the table. To keep one, use Create NPC: its form's "Roll personality, voice and appearance" toggle rolls the same Looks, Mannerisms, Talents, Abilities, and Bond tables into the new note.

```meta-bind-button
style: default
label: Create NPC
actions:
  - type: templaterCreateNote
    templateFile: "z_Templates/Templater/World Building/NPC.md"
```
```meta-bind-button
style: primary
label: Reroll Dice
actions:
  - type: command
    command: obsidian-dice-roller:reroll
```

Name: `dice: [[NPC Names#^main]]`
Looks: `dice: [[Npc Appearance#^npc-appearance]]`
Ability: `dice: [[Npc Abilities#^npc-abilities]]`
Low Abilities: `dice: [[Npc Low Abilities#^npc-low-abilities]]`
Bond: `dice: [[Npc Bonds#^npc-bonds]]`
Mannerisms: `dice: [[Npc Mannerisms#^npc-mannerisms]]`
Talents: `dice: [[Npc Talents#^npc-talents]]`
Siblings: `dice: [[Number Of Siblings (XGE)#^number-of-siblings]]`