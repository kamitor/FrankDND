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

## Website
`index.html` links everything: the sheet, the lines page (`Lazaret_lines.html`) and the
**Combat & Spells** Quarto book (`lazaret-book/`, rendered to `book/`).

On GitHub, every push to `main` runs `.github/workflows/pages.yml`. It rebuilds the sheet and
token from `maptool/build_lazaret.py`, renders the book and publishes the site to GitHub Pages.
To edit from your phone, change a file in the GitHub app or on github.com and commit. The site
updates in about a minute.

- Voice lines: `Lazaret_lines.html`, the `LINES` block (every line shows a # on the page)
- Combos and spell notes: `lazaret-book/*.qmd`
- Stats: edit the CHARACTER DATA block in `maptool/build_lazaret.py` on your computer and run it.
  The MapTool template it needs is not on GitHub, because it holds another player's token.

Local preview of the book: `quarto preview lazaret-book`
