# Lazaret: MapTool token + sheet (D&D 2024)

| File | What |
|---|---|
| `Lazaret.rptok` | MapTool token for the **Melek's Simple 5e** framework (property type `Basic`, MapTool 1.18.6) |
| `Lazaret_sheet.html` | Printable character sheet |
| `art/lazaret_token.svg/.png` | Token art |
| `maptool/build_lazaret.py` | Generator. Edit the CHARACTER DATA block and run `python3 maptool/build_lazaret.py` |
| `maptool/template_token_simple5e.xml` | Framework macros copied from an existing PC token in the campaign |

## Import
Drag `Lazaret.rptok` from your file manager onto the map. As GM, set the owner
(Edit Token → Ownership). Every framework button still works (saves, skills, rests, Sheet, Take Damage...).

## New macro groups
- **Lazaret: Attacks**: Mace, Eldritch Blast (2 beams, Agonizing, optional Hex), Toll the Dead, Guiding Bolt, Inflict Wounds, Spirit Guardians, Hex, Hellish Rebuke, Armor of Agathys
- **Lazaret: Healing**: Cure Wounds / Healing Word / Mass Healing Word (Disciple of Life included), Preserve Life, Divine Spark, Turn/Sear Undead, Spare the Dying
- **Lazaret: Spells**: one dropdown for buffs, rituals and cantrips
- **Lazaret: Resources**: Magical Cunning, manual counter fix, and the `Spend Resource` helper
- **Adventuring → Codex**: full 2024 sheet in a frame, with live HP and resources

Spell macros ask which slot to use (Cleric L1–3 or Pact) and spend it from `CustomCounters`.
Concentration spells set the Concentration state. The framework's Concentration macro now rolls with
Advantage (Eldritch Mind).

**Short-rest caveat:** the framework refills *all* Short Rest counters, but in 2024 Channel Divinity
regains only **1** use on a Short Rest. Correct it with *Restore a Slot / Use* (−1).

## Website / app
Live at **https://kamitor.github.io/FrankDND/**. On a phone, use "Add to Home Screen" and it opens
like an app and works offline at the table.

| Tab | File | What to edit |
|---|---|---|
| Sheet | `Lazaret_sheet.html` | Generated. Change the CHARACTER DATA block in `maptool/build_lazaret.py` and run it on your computer (the MapTool template it needs is kept off GitHub because it holds another player's token). |
| Things he says | `Lazaret_lines.html` | The `LINES` block. Every line shows a # number on the page. |
| Spells | `app/spells.js` | One entry per spell: `look`, `rules`, `when`, `ideas`, `says`. |
| Combos / Rules & situations | `app/playbook.js` | Markdown text. |

The tab bar is in `app/nav.js`, and the shared look is in `app/app.css`. Every push to `main` republishes
the site (`.github/workflows/pages.yml`). To edit from your phone, open the file in the GitHub app or on
github.com, tap the pencil and commit. The site updates in about a minute.
