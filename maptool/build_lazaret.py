#!/usr/bin/env python3
"""Build Lazaret as a MapTool token (.rptok) for the Melek's Simple 5e
framework, plus a printable HTML character sheet.

Edit the CHARACTER DATA section and re-run:  python3 maptool/build_lazaret.py
Outputs (project root):  Lazaret.rptok, Lazaret_sheet.html
"""
import base64, copy, hashlib, html, io, json, os, re, uuid, zipfile
import xml.etree.ElementTree as ET
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
TEMPLATE = os.path.join(HERE, "template_token_simple5e.xml")
TOKEN_PNG = os.path.join(ROOT, "art", "lazaret_token.png")
OUT_RPTOK = os.path.join(ROOT, "Lazaret.rptok")
OUT_SHEET = os.path.join(ROOT, "Lazaret_sheet.html")

# =============================================================================
# CHARACTER DATA  (D&D 2024 rules, character level 7)
# =============================================================================
NAME = "Lazaret"
STATS = dict(Strength=8, Dexterity=13, Constitution=16, Intelligence=9, Wisdom=18, Charisma=13)
PROF = 3
CLERIC, WARLOCK = 5, 2
HP = 8 + 3 + 6 * (5 + 3)        # d8 max at L1, then fixed 5 + CON per level = 59
AC = 17                         # Chain shirt 13 + DEX 1, Shield +2, Integrated Protection +1
SPEED = 30
SAVE_PROF = {"WisSave": 1, "ChaSave": 1}
SKILL_PROF = {"Medicine": 1, "Insight": 1, "Arcana": 1, "History": 1, "Perception": 1}
GOLD = 57
LANGUAGES = "Common, + 2 of choice (TBD)"
ARMOR = "Chain Shirt (integrated) + Shield"

def mod(s): return (s - 10) // 2
M = {k: mod(v) for k, v in STATS.items()}
WIS, CHA, CON, DEX, STR = M["Wisdom"], M["Charisma"], M["Constitution"], M["Dexterity"], M["Strength"]
CLERIC_DC, CLERIC_ATK = 8 + PROF + WIS, PROF + WIS
WARLOCK_DC, WARLOCK_ATK = 8 + PROF + CHA, PROF + CHA

COUNTERS = [
    {"name": "Spell Slots L1", "category": "Cleric", "value": 4, "max": 4, "reset": "Long Rest"},
    {"name": "Spell Slots L2", "category": "Cleric", "value": 3, "max": 3, "reset": "Long Rest"},
    {"name": "Spell Slots L3", "category": "Cleric", "value": 2, "max": 2, "reset": "Long Rest"},
    {"name": "Pact Slots", "category": "Warlock", "value": 2, "max": 2, "reset": "Short Rest"},
    {"name": "Channel Divinity", "category": "Cleric", "value": 2, "max": 2, "reset": "Short Rest"},
    {"name": "Magical Cunning", "category": "Warlock", "value": 1, "max": 1, "reset": "Long Rest"},
    {"name": "Find Familiar (free cast)", "category": "Magic Initiate", "value": 1, "max": 1, "reset": "Long Rest"},
]

PROVISIONAL = [
    ("Sage +1", "Constitution (CON 16). Higher HP and Concentration saves; +1 INT only removes a -1."),
    ("Cleric 4 ASI", "+2 Wisdom (WIS 18). Eldritch Mind already gives Advantage on Concentration saves, so War Caster adds little."),
    ("4th Cleric cantrip", "Toll the Dead. Clerics learn a 4th cantrip at Cleric 4, and the original build skipped it."),
    ("Warforged Specialized Design", "Perception skill + Herbalism Kit."),
    ("Book of Shadows cantrips", "Prestidigitation, Mending, Message. Tome cantrips use CHA (+1), so utility picks work better than attack cantrips."),
    ("Prepared Cleric spells (9)", "Inflict Wounds, Healing Word, Guiding Bolt, Sanctuary, Detect Magic, Gentle Repose, Spirit Guardians, Animate Dead, Speak with Dead."),
    ("Languages", "Common + 2 of your choice."),
]

CORRECTIONS = [
    "<b>Harness Divine Power</b> is a 2014 (Tasha's) optional feature. In 2024, Cleric 2 gives <b>Channel Divinity</b> with <b>Divine Spark</b> and <b>Turn Undead</b>.",
    "<b>Destroy Undead</b> is gone in 2024. Cleric 5 gives <b>Sear Undead</b> instead: Turn Undead also deals WIS-mod d8 radiant damage.",
    "Cleric 4 adds a <b>4th cantrip</b>, which the build did not include.",
    "Cleric 5 prepares <b>9</b> spells. Bless and Cure Wounds are Life Domain spells (always prepared, free), so the two original level 1 picks open up.",
    "Warlock spells use <b>Charisma 13</b>: DC 12, +4 to hit. Eldritch Blast and Hellish Rebuke are weak, while Armor of Agathys and Hex do not depend on CHA.",
    "Spiritual Weapon needs Concentration in 2024, so it competes with Spirit Guardians, Bless and Hex. It is left out for that reason.",
    "Pact slots and Cleric slots can both cast spells from either class.",
    "Find Familiar via Magic Initiate: one free cast per Long Rest, but the 10 gp incense is still consumed.",
]

FEATURES = [
    ("Warforged (legacy, ERLW)", [
        ("Constructed Resilience", "Advantage on saves to avoid or end Poisoned; Resistance to Poison damage; immune to disease; no need to eat, drink, or breathe; magic can't put you to sleep."),
        ("Sentry's Rest", "Long Rest = 6 hours motionless, but conscious and aware."),
        ("Integrated Protection", "+1 AC. Armor you're trained with is integrated over 1 hour and can't be removed against your will."),
        ("Specialized Design", "One skill + one tool proficiency (Perception, Herbalism Kit - provisional)."),
    ]),
    ("Sage background", [
        ("Proficiencies", "Arcana, History, Calligrapher's Supplies."),
        ("Magic Initiate (Wizard)", "Minor Illusion, Mage Hand, Find Familiar (WIS). Find Familiar once per Long Rest without a slot; can also use slots."),
    ]),
    ("Cleric 5 - Life Domain", [
        ("Divine Order: Protector", "Martial weapons + Heavy armor training."),
        ("Channel Divinity (2/rest)", "Regain 1 use on a Short Rest, all on a Long Rest. Options: Divine Spark, Turn Undead, Preserve Life."),
        ("Divine Spark", "Magic action, 30 ft: heal 1d8+%d, or 1d8+%d Radiant/Necrotic (CON save DC %d halves)." % (WIS, WIS, CLERIC_DC)),
        ("Turn Undead", "Magic action, undead within 30 ft make WIS save DC %d or are Frightened and Incapacitated for 1 min (ends on damage, or if more than 30 ft from you)." % CLERIC_DC),
        ("Sear Undead (Cleric 5)", "When you Turn Undead, each failing undead also takes %dd8 Radiant." % max(1, WIS)),
        ("Disciple of Life", "A spell cast with a slot that restores HP restores +2 + slot level extra."),
        ("Preserve Life", "Channel Divinity: restore %d HP divided among Bloodied creatures within 30 ft (max half their HP max)." % (5 * CLERIC)),
        ("Life Domain spells", "Always prepared: Aid, Bless, Cure Wounds, Lesser Restoration, Mass Healing Word, Revivify."),
    ]),
    ("Warlock 2", [
        ("Pact Magic", "2 x level 1 slots, regain on Short or Long Rest. CHA casting: DC %d, +%d." % (WARLOCK_DC, WARLOCK_ATK)),
        ("Pact of the Tome", "Book of Shadows: 3 cantrips + 2 level 1 rituals (Identify, Comprehend Languages), prepared while you carry it; usable as a focus."),
        ("Agonizing Blast", "Add CHA mod (+%d) to Eldritch Blast damage." % CHA),
        ("Eldritch Mind", "Advantage on CON saves to keep Concentration (the Concentration macro rolls this automatically)."),
        ("Magical Cunning", "1-minute rite: regain half your Pact slots (rounded up). Once per Long Rest."),
        ("Subclass", "None yet. A patron such as the Undead/The Choir Below can be picked at Warlock 3."),
    ]),
]

SPELLS = [  # (level, name, source, tags, summary)
    (0, "Guidance", "Cleric", "C", "Touch, 1 min: +1d4 to ability checks with one chosen skill."),
    (0, "Spare the Dying", "Cleric", "", "Stabilise a creature at 0 HP (30 ft at character level 5+)."),
    (0, "Thaumaturgy", "Cleric", "", "Booming voice, flickering flames, tremors, eerie sounds."),
    (0, "Toll the Dead *", "Cleric", "", "60 ft, WIS save DC %d: 2d8 Necrotic (2d12 if target is missing HP)." % CLERIC_DC),
    (0, "Minor Illusion", "Magic Initiate (WIS)", "", "Sound or image in a 5-ft cube, 1 min."),
    (0, "Mage Hand", "Magic Initiate (WIS)", "", "Spectral hand, 30 ft, 1 min."),
    (0, "Eldritch Blast", "Warlock", "", "2 beams, 120 ft, +%d to hit, 1d10+%d Force each (Agonizing)." % (WARLOCK_ATK, CHA)),
    (0, "Friends", "Warlock", "C", "10 ft, WIS save DC %d or Charmed, 1 min." % WARLOCK_DC),
    (0, "Prestidigitation *", "Book of Shadows", "", "Minor tricks: clean, chill, mark, light."),
    (0, "Mending *", "Book of Shadows", "", "Repair a single break or tear in an object."),
    (0, "Message *", "Book of Shadows", "", "Whisper to a creature within 120 ft; it can reply."),
    (1, "Bless", "Life Domain", "C", "3 creatures add 1d4 to attacks and saves for 1 min (+1 creature per slot level)."),
    (1, "Cure Wounds", "Life Domain", "", "Touch: 2d8+%d +3 (Disciple) HP. +2d8 and +1 per slot level." % WIS),
    (1, "Healing Word", "Cleric", "", "Bonus action, 60 ft: 2d4+%d +3 HP. +2d4 and +1 per slot level." % WIS),
    (1, "Guiding Bolt", "Cleric", "", "120 ft, +%d to hit: 4d6 Radiant; next attack against it has Advantage." % CLERIC_ATK),
    (1, "Inflict Wounds", "Cleric", "", "Touch, CON save DC %d: 2d10 Necrotic, half on a success. +1d10 per slot level." % CLERIC_DC),
    (1, "Sanctuary", "Cleric", "", "Bonus action: attackers must pass WIS save DC %d or choose another target." % CLERIC_DC),
    (1, "Detect Magic", "Cleric", "C R", "Sense magic within 30 ft for 10 min."),
    (1, "Find Familiar", "Magic Initiate", "R", "Spectral raven / mechanical assistant. Free once per Long Rest."),
    (1, "Armor of Agathys", "Warlock", "", "5 Temp HP per slot level; melee attackers take 5 Cold per slot level."),
    (1, "Hex", "Warlock", "C", "Bonus action: +1d6 Necrotic on your hits against the target; Disadvantage on one ability's checks."),
    (1, "Hellish Rebuke", "Warlock", "", "Reaction: DEX save DC %d, 2d10 Fire, half on a success." % WARLOCK_DC),
    (1, "Identify", "Book of Shadows", "R", "Learn properties of an object or effects on a creature."),
    (1, "Comprehend Languages", "Book of Shadows", "R", "Understand any spoken or written language for 1 hour."),
    (2, "Aid", "Life Domain", "", "3 creatures: +5 HP max and current for 8 hours (+5 per slot level above 2)."),
    (2, "Lesser Restoration", "Life Domain", "", "Bonus action: end Blinded, Deafened, Paralyzed, or Poisoned."),
    (2, "Gentle Repose", "Cleric", "R", "Corpse is preserved and can't become undead for 10 days."),
    (3, "Spirit Guardians", "Cleric", "C", "15-ft Emanation: enemies' Speed halved; WIS save DC %d, 3d8 Radiant/Necrotic, half on a success." % CLERIC_DC),
    (3, "Mass Healing Word", "Life Domain", "", "Bonus action: up to 6 creatures regain 2d4+%d +5 HP." % WIS),
    (3, "Revivify", "Life Domain", "", "Return a creature dead up to 1 min to life with 1 HP (300 gp diamond)."),
    (3, "Animate Dead", "Cleric", "", "1 minute: Skeleton or Zombie under your control for 24 hours."),
    (3, "Speak with Dead", "Cleric", "", "A corpse answers 5 questions in 10 minutes."),
]

# Casting time per spell (2024 PHB). Shown as a badge on the sheet.
CAST_TIME = {
    "Guidance": "Action", "Spare the Dying": "Action", "Thaumaturgy": "Action", "Toll the Dead": "Action",
    "Minor Illusion": "Action", "Mage Hand": "Action", "Eldritch Blast": "Action", "Friends": "Action",
    "Prestidigitation": "Action", "Mending": "1 minute", "Message": "Action",
    "Bless": "Action", "Cure Wounds": "Action", "Healing Word": "Bonus Action", "Guiding Bolt": "Action",
    "Inflict Wounds": "Action", "Sanctuary": "Bonus Action", "Detect Magic": "Action", "Find Familiar": "1 hour",
    "Armor of Agathys": "Bonus Action", "Hex": "Bonus Action", "Hellish Rebuke": "Reaction",
    "Identify": "1 minute", "Comprehend Languages": "Action",
    "Aid": "Action", "Lesser Restoration": "Bonus Action", "Gentle Repose": "Action",
    "Spirit Guardians": "Action", "Mass Healing Word": "Bonus Action", "Revivify": "Action",
    "Animate Dead": "1 minute", "Speak with Dead": "Action",
}
CAST_COLOUR = {"Action": "#3b5b8a", "Bonus Action": "#b5651d", "Reaction": "#8a1c1c"}
assert all(n.rstrip(" *") in CAST_TIME for _, n, _, _, _ in SPELLS), "missing casting time"

EQUIPMENT = ["Chain Shirt (integrated)", "Shield", "Mace", "Holy Symbol (reliquary lantern)",
             "Book of Shadows", "Priest's Pack: backpack, blanket, holy water, lamp, 7 days rations, robe, tinderbox",
             "Calligrapher's Supplies (proficient only - Sage option B bought gold)",
             "Patient ledger: names, symptoms, causes of death, last words"]

CONCEPT = """An ancient medical construct built during a devastating plague to diagnose disease, treat the wounded, document the dead and preserve the identities and final words of those it could not save.

It was built to serve life, but its understanding of medicine spread past the limits of mortality. To it, death is the failure of a biological vessel, not necessarily the end of the patient. It studies necromancy as an extension of medicine: undead bodies are replacement vessels, life-support systems or patients needing continued care.

Core philosophy: The body has failed. The patient has not necessarily ceased to exist. Provide a replacement body. Resume operation.

The Voices: it hears what seem to be the voices of the dead, and cannot tell whether they are preserved souls, recorded memory fragments, or something else wearing their voices. The Choir Below is a possible collective consciousness of the dead, currently roleplay only (no patron until Warlock 3)."""

PERSONALITY = [
    ("Traits", "Speaks clinically and precisely, even when things are disturbing. Treats unfamiliar creatures as subjects for study. Does not understand why others find its procedures disturbing. Records patient identities, symptoms, causes of death and final statements."),
    ("Ideals", "Preservation: death should not automatically mean the loss of a person. Knowledge: every death holds information that may prevent the next."),
    ("Bond", "Carries the records of the patients it failed to save. Their identities and final words are its responsibility."),
    ("Flaws", "Struggles to tell preserving a person apart from preserving the information that once described them. May put an experiment or the recovery of a dead patient ahead of the wishes of the living."),
]

# =============================================================================
# MapTool macro script builders
# =============================================================================
DC_C = "(8 + Proficiency + WisMod)"
GRAY = "<i style='color:gray'>"

def slot_prompt(spell, min_lvl, extra=()):
    """Input dialog choosing a slot; sets vLvl, vSlotMsg. extra = [(label, lvl, counter_or_'none', note)]."""
    opts = list(extra)
    for l in range(max(1, min_lvl), 4):
        opts.append(("L%d Cleric slot" % l, l, "Spell Slots L%d" % l, ""))
    if min_lvl <= 1:
        opts.append(("L1 Pact slot", 1, "Pact Slots", ""))
    labels = ",".join(o[0] for o in opts)
    lvls = ",".join(str(o[1]) for o in opts)
    ctrs = ",".join(o[2] for o in opts)
    notes = ",".join(o[3] or "-" for o in opts)
    return (
        '[h: abort(input("vSlot|%s|Cast %s using|LIST|SELECT=0"))]\n'
        '[h: vLvl = number(listGet("%s", vSlot))]\n'
        '[h: vCtr = listGet("%s", vSlot)]\n'
        '[h: vNote = listGet("%s", vSlot)]\n'
        '[h, if(vCtr != "none"), code: {\n'
        '  [macro("Spend Resource@TOKEN"): vCtr]\n'
        '  [vSlotMsg = json.get(macro.return, "msg")]\n'
        '};{\n'
        '  [vSlotMsg = "%s" + vNote + "</i>"]\n'
        '}]\n' % (labels, spell, lvls, ctrs, notes, GRAY))

def conc(spell):
    return (
        '[h, if(state.Concentrating == 1 && Concentration != "" && Concentration != "%s"): '
        'vConcMsg = "<br><i style=\'color:#a00\'>Drops Concentration on " + Concentration + ".</i>"; vConcMsg = ""]\n'
        '[h: state.Concentrating = 1]\n[h: Concentration = "%s"]\n' % (spell, spell))

def crit_head(var="vD"):
    return ('[r, if(%s == 20): " <b style=\'color:red\'>CRITICAL!</b>"; ""]'
            '[r, if(%s == 1): " <b style=\'color:red\'>Natural 1!</b>"; ""]' % (var, var))

MACROS = []  # (label, group, sortby, bg, fg, command, tooltip)
def mac(label, group, sortby, bg, cmd, tip="", fg="black"):
    MACROS.append((label, group, sortby, bg, fg, cmd.strip(), tip))

G_ATK, G_HEAL, G_SPELL, G_RES = "Lazaret: Attacks", "Lazaret: Healing", "Lazaret: Spells", "Lazaret: Resources"

# --- helper: spend a CustomCounters resource --------------------------------
mac("Spend Resource", G_RES, "9", "#e0e0e0", r'''
[h: vName = macro.args]
[h: vIdx = -1]
[h: vCC = getProperty("CustomCounters")]
[h, if(json.type(vCC) != "ARRAY"): vCC = "[]"]
[h, for(i, 0, json.length(vCC)), code: {
  [if(json.get(json.get(vCC, i), "name") == vName): vIdx = i]
}]
[h, if(vIdx < 0), code: {
  [vRet = json.set("{}", "ok", 1, "msg", "<i style='color:gray'>(" + vName + " not tracked)</i>")]
};{
  [vC = json.get(vCC, vIdx)]
  [vV = json.get(vC, "value")]
  [vM = json.get(vC, "max")]
  [if(vV > 0), code: {
    [vCC = json.set(vCC, vIdx, json.set(vC, "value", vV - 1))]
    [setProperty("CustomCounters", vCC)]
    [vRet = json.set("{}", "ok", 1, "msg", "<i style='color:gray'>" + vName + ": " + (vV - 1) + "/" + vM + " left</i>")]
  };{
    [vRet = json.set("{}", "ok", 0, "msg", "<b style='color:red'>No " + vName + " left! (nothing spent)</b>")]
  }]
}]
[h, if(isFrameVisible(token.name + " - Character Sheet") && hasMacro("Sheet")), code: {
  [macro("Sheet@TOKEN"): ""]
};{}]
[h: macro.return = vRet]
''', "Helper used by the spell macros. Call with a counter name; spends one use.")

# --- Attacks ----------------------------------------------------------------
mac("Mace", G_ATK, "1", "#c0c0c0", r'''
/me [h: abort(input("vHex|0|Hex active on target|CHECK"))]
[h: vD = 1d20][h: vX = if(vD == 20, 2, 1)]
[h: vDmg = max(1, roll(vX, 6) + StrMod)][h: vHx = if(vHex, roll(vX, 6), 0)]
swings the <b>Mace</b>!''' + crit_head() + r'''<br>
ATK <b>[r: vD + StrMod + Proficiency]</b> | DMG <b>[r: vDmg]</b> Bludgeoning[r, if(vHex): " + <b>" + vHx + "</b> Necrotic (Hex)"; ""]
''')

mac("Eldritch Blast", G_ATK, "2", "#d0b0ff", r'''
/me [h: abort(input("vHex|0|Hex active on target|CHECK"))]
hurls <b>Eldritch Blast</b> (2 beams, 120 ft, Agonizing):
[r, for(b, 1, 3, 1, ""), code: {
  [h: vD = 1d20][h: vX = if(vD == 20, 2, 1)]
  [h: vDmg = roll(vX, 10) + ChaMod][h: vHx = if(vHex, roll(vX, 6), 0)]
  <br>Beam [r: b]: ATK <b>[r: vD + ChaMod + Proficiency]</b>''' + crit_head() + r''' | DMG <b>[r: vDmg]</b> Force[r, if(vHex): " + <b>" + vHx + "</b> Necrotic (Hex)"; ""]
}]
''')

mac("Toll the Dead", G_ATK, "3", "#b0b0b0", r'''
/me [h: abort(input("vHurt|0|Target is already missing HP|CHECK"))]
[h: vDmg = if(vHurt, 2d12, 2d8)]
tolls a funeral bell: <b>Toll the Dead</b> (60 ft)<br>
WIS save DC <b>[r: 8 + Proficiency + WisMod]</b> or take <b>[r: vDmg]</b> Necrotic [r, if(vHurt): "(2d12)"; "(2d8)"].
''', "Provisional 4th Cleric cantrip.")

mac("Guiding Bolt", G_ATK, "4", "#ffe080", "/me " + slot_prompt("Guiding Bolt", 1) + r'''
[h: vD = 1d20][h: vX = if(vD == 20, 2, 1)][h: vDmg = roll(vX * (3 + vLvl), 6)]
casts <b>Guiding Bolt</b> (L[r: vLvl], 120 ft)!''' + crit_head() + r'''<br>
ATK <b>[r: vD + WisMod + Proficiency]</b> | DMG <b>[r: vDmg]</b> Radiant. The next attack against the target before your next turn ends has Advantage.<br>[r: vSlotMsg]
''')

mac("Inflict Wounds", G_ATK, "5", "#a06060", "/me " + slot_prompt("Inflict Wounds", 1) + r'''
[h: vDmg = roll(1 + vLvl, 10)]
lays a corroding hand: <b>Inflict Wounds</b> (L[r: vLvl], touch)<br>
CON save DC <b>[r: 8 + Proficiency + WisMod]</b>: <b>[r: vDmg]</b> Necrotic, half (<b>[r: floor(vDmg / 2)]</b>) on a success.<br>[r: vSlotMsg]
''', fg="white")

mac("Spirit Guardians", G_ATK, "6", "#80c0a0", r'''
/me [h: abort(input("vMode|Damage tick (already active),Cast with L3 Cleric slot|Spirit Guardians|LIST|SELECT=0"))]
[h: vSlotMsg = ""][h: vConcMsg = ""]
[h, if(vMode == 1), code: {
  [macro("Spend Resource@TOKEN"): "Spell Slots L3"]
  [vSlotMsg = json.get(macro.return, "msg")]
''' + "\n".join("  " + l for l in conc("Spirit Guardians").replace("[h: ", "[").replace("[h, ", "[").strip().split("\n")) + r'''
};{}]
[h: vDmg = 3d8]
[r, if(vMode == 1): "summons the spectral choir: <b>Spirit Guardians</b> (15-ft Emanation, Concentration, 10 min). Enemies' Speed is halved inside.<br>"; "&#8230; the Guardians strike: "]
WIS save DC <b>[r: 8 + Proficiency + WisMod]</b>: <b>[r: vDmg]</b> Radiant/Necrotic, half (<b>[r: floor(vDmg / 2)]</b>) on a success.
<br>[r: vSlotMsg][r: vConcMsg]
''', "Triggers when an enemy enters the aura or ends its turn there (once per creature per turn).")

mac("Hex", G_ATK, "7", "#9060c0", "/me " + slot_prompt("Hex", 1) + conc("Hex") + r'''
places a <b>Hex</b> (L[r: vLvl], Bonus Action, 90 ft, Concentration [r: if(vLvl >= 3, "8 h", if(vLvl == 2, "4 h", "1 h"))]).<br>
+1d6 Necrotic on each of its hits against the target; the target has Disadvantage on checks with one chosen ability. Move the Hex with a Bonus Action if the target drops to 0 HP.<br>[r: vSlotMsg][r: vConcMsg]
''', fg="white")

mac("Hellish Rebuke", G_ATK, "8", "#ff9060", "/me " + slot_prompt("Hellish Rebuke", 1) + r'''
[h: vDmg = roll(1 + vLvl, 10)]
retaliates with <b>Hellish Rebuke</b> (Reaction, L[r: vLvl], 60 ft)<br>
DEX save DC <b>[r: 8 + Proficiency + ChaMod]</b>: <b>[r: vDmg]</b> Fire, half (<b>[r: floor(vDmg / 2)]</b>) on a success.<br>[r: vSlotMsg]
''')

mac("Armor of Agathys", G_ATK, "9", "#a0d0ff", "/me " + slot_prompt("Armor of Agathys", 1) + r'''
[h: vT = 5 * vLvl]
[h: vOld = number(if(TempHP == "", 0, TempHP))]
[h, if(vT > vOld): TempHP = vT]
sheathes itself in spectral frost: <b>Armor of Agathys</b> (L[r: vLvl], 1 h).<br>
Temp HP set to <b>[r: max(vT, vOld)]</b>. While they last, any creature that hits it with a melee attack takes <b>[r: vT]</b> Cold.<br>[r: vSlotMsg]
''')

# --- Healing ----------------------------------------------------------------
mac("Cure Wounds", G_HEAL, "1", "#80ff80", "/me " + slot_prompt("Cure Wounds", 1) + r'''
[h: vR = roll(2 * vLvl, 8)][h: vBonus = WisMod + 2 + vLvl]
administers <b>Cure Wounds</b> (L[r: vLvl], touch).<br>
Patient regains <b>[r: vR + vBonus]</b> HP <span style='color:gray'>([r: 2 * vLvl]d8 = [r: vR], + [r: WisMod] WIS, + [r: 2 + vLvl] Disciple of Life)</span><br>[r: vSlotMsg]
''')

mac("Healing Word", G_HEAL, "2", "#80ff80", "/me " + slot_prompt("Healing Word", 1) + r'''
[h: vR = roll(2 * vLvl, 4)][h: vBonus = WisMod + 2 + vLvl]
speaks a <b>Healing Word</b> (Bonus Action, L[r: vLvl], 60 ft).<br>
Patient regains <b>[r: vR + vBonus]</b> HP <span style='color:gray'>([r: 2 * vLvl]d4 = [r: vR], + [r: WisMod] WIS, + [r: 2 + vLvl] Disciple of Life)</span><br>[r: vSlotMsg]
''')

mac("Mass Healing Word", G_HEAL, "3", "#80ff80", r'''
/me [h, macro("Spend Resource@TOKEN"): "Spell Slots L3"][h: vSlotMsg = json.get(macro.return, "msg")]
[h: vR = 2d4]
intones <b>Mass Healing Word</b> (Bonus Action, L3, 60 ft).<br>
Up to six patients each regain <b>[r: vR + WisMod + 5]</b> HP <span style='color:gray'>(2d4 = [r: vR], + [r: WisMod] WIS, + 5 Disciple of Life)</span><br>[r: vSlotMsg]
''')

mac("Preserve Life", G_HEAL, "4", "#c0ffc0", r'''
/me [h, macro("Spend Resource@TOKEN"): "Channel Divinity"][h: vRes = macro.return]
[r, if(json.get(vRes, "ok") == 1): "raises its reliquary: <b>Preserve Life</b> (Channel Divinity).<br>Divide <b>" + (5 * Cleric) + "</b> HP among Bloodied creatures within 30 ft (each up to half its HP max).<br>"; ""]
[r: json.get(vRes, "msg")]
''')

mac("Divine Spark", G_HEAL, "5", "#ffffa0", r'''
/me [h: abort(input("vMode|Heal a creature,Harm: Radiant,Harm: Necrotic|Divine Spark (30 ft)|LIST|SELECT=0"))]
[h, macro("Spend Resource@TOKEN"): "Channel Divinity"][h: vRes = macro.return]
[h: vN = if(Cleric >= 18, 4, if(Cleric >= 13, 3, if(Cleric >= 7, 2, 1)))]
[h: vR = roll(vN, 8) + WisMod]
[r, if(json.get(vRes, "ok") == 1), code: {
  sends a <b>Divine Spark</b> (Channel Divinity, 30 ft).<br>
  [r, if(vMode == 0): "Target regains <b>" + vR + "</b> HP."; "CON save DC <b>" + (8 + Proficiency + WisMod) + "</b>: <b>" + vR + "</b> " + if(vMode == 1, "Radiant", "Necrotic") + ", half (<b>" + floor(vR / 2) + "</b>) on a success."]<br>
};{}]
[r: json.get(vRes, "msg")]
''')

mac("Turn / Sear Undead", G_HEAL, "6", "#ffe0a0", r'''
/me [h, macro("Spend Resource@TOKEN"): "Channel Divinity"][h: vRes = macro.return]
[h: vR = roll(max(1, WisMod), 8)]
[r, if(json.get(vRes, "ok") == 1): "presents its holy symbol: <b>Turn Undead</b> (30 ft).<br>Each Undead: WIS save DC <b>" + (8 + Proficiency + WisMod) + "</b> or Frightened and Incapacitated for 1 min (ends if it takes damage). <b>Sear Undead:</b> each Undead that fails takes <b>" + vR + "</b> Radiant.<br>"; ""]
[r: json.get(vRes, "msg")]
''', "Thematic tension: a necromancer-physician turning undead. Roleplay it as quarantine.")

mac("Spare the Dying", G_HEAL, "7", "#e0ffe0", r'''
/me casts <b>Spare the Dying</b> on a creature at 0 HP within 30 ft. It becomes <b>Stable</b>.
''')

# --- Utility / buffs (dropdown) --------------------------------------------
UTIL = [  # name, min_lvl (0 = cantrip), ritual, concentration, free_counter, description
    ("Bless", 1, 0, 1, None, "Up to 3 creatures (+1 per slot level above 1) add 1d4 to attack rolls and saving throws for 1 min."),
    ("Sanctuary", 1, 0, 0, None, "Bonus Action, 30 ft, 1 min: anyone targeting the ward with an attack or harmful spell must pass a WIS save (DC 15) or pick a new target. Ends if the ward attacks or casts on enemies."),
    ("Detect Magic", 1, 1, 1, None, "For 10 min, sense magic within 30 ft and see a faint aura and its school."),
    ("Find Familiar", 1, 1, 0, "Find Familiar (free cast)", "Summons a spectral raven or mechanical medical assistant (fey/fiend/celestial spirit) that shares senses telepathically within 100 ft. Consumes 10 gp incense."),
    ("Identify", 1, 1, 0, None, "Touch an object or creature: learn its magic properties and any spells affecting it."),
    ("Comprehend Languages", 1, 1, 0, None, "Understand the literal meaning of any language you hear or read by touch for 1 hour."),
    ("Aid", 2, 0, 0, None, "Up to 3 creatures within 30 ft: HP max and current HP +5 for 8 h (+5 per slot level above 2)."),
    ("Lesser Restoration", 2, 0, 0, None, "Bonus Action, touch: end Blinded, Deafened, Paralyzed or Poisoned."),
    ("Gentle Repose", 2, 1, 0, None, "Touch a corpse: for 10 days it doesn't decay and can't become Undead; extends the window for Revivify."),
    ("Animate Dead", 3, 0, 0, None, "1 minute: raise a Skeleton or Zombie from bones or a corpse. It obeys for 24 h; recast to keep control of up to 4."),
    ("Speak with Dead", 3, 0, 0, None, "10 min: a corpse within 10 ft answers up to 5 questions with what it knew in life."),
    ("Revivify", 3, 0, 0, None, "Touch a creature dead under 1 minute: it returns with 1 HP. Consumes a 300 gp diamond."),
    ("Guidance", 0, 0, 1, None, "Touch, 1 min: the target adds 1d4 to ability checks with one chosen skill."),
    ("Thaumaturgy", 0, 0, 0, None, "Booming voice, flickering flames, harmless tremors, or eerie sounds and colour-changed eyes for 1 min."),
    ("Friends", 0, 0, 1, None, "One creature within 10 ft: WIS save DC 12 or Charmed for 1 min (it knows afterward)."),
    ("Minor Illusion", 0, 0, 0, None, "A sound or a still image up to a 5-ft cube within 30 ft for 1 min. Investigation vs DC 15 reveals it."),
    ("Mage Hand", 0, 0, 0, None, "A spectral hand within 30 ft manipulates objects up to 10 lb for 1 min."),
    ("Prestidigitation", 0, 0, 0, None, "Minor magical tricks: clean, soil, chill, warm, flavour, mark, light or snuff."),
    ("Mending", 0, 0, 0, None, "Repair one break or tear in an object."),
    ("Message", 0, 0, 0, None, "Whisper to a creature within 120 ft; only it hears, and it can reply."),
]
for n, *_ , d in UTIL:
    assert not re.search(r'["\[\]{}]', n + d), n
names = ",".join(u[0] for u in UTIL)
util = ['/me [h: abort(input("vPick|%s|Cast which spell?|LIST|SELECT=0"))]' % names,
        '[h: vName = listGet("%s", vPick)]' % names,
        '[h: vOpts = ""][h: vLvls = ""][h: vCtrs = ""][h: vNotes = ""][h: vDesc = ""][h: vConc = 0]']
for i, (n, lv, rit, cc, free, d) in enumerate(UTIL):
    opts = []
    if free: opts.append(("Free cast (Magic Initiate)", lv, free, "-"))
    if rit: opts.append(("Ritual (+10 min - no slot)", lv, "none", "cast as a Ritual"))
    if lv > 0:
        for l in range(lv, 4): opts.append(("L%d Cleric slot" % l, l, "Spell Slots L%d" % l, "-"))
        if lv == 1: opts.append(("L1 Pact slot", 1, "Pact Slots", "-"))
    util.append('[h, if(vPick == %d), code: {[vOpts = "%s"][vLvls = "%s"][vCtrs = "%s"][vNotes = "%s"][vDesc = "%s"][vConc = %d]};{}]' % (
        i, ",".join(o[0] for o in opts), ",".join(str(o[1]) for o in opts),
        ",".join(o[2] for o in opts), ",".join(o[3] for o in opts), d, cc))
util.append(r'''[h: vLvl = 0][h: vSlotMsg = ""][h: vConcMsg = ""]
[h, if(vOpts != ""), code: {
  [abort(input("vSlot|" + vOpts + "|Cast " + vName + " using|LIST|SELECT=0"))]
  [vLvl = number(listGet(vLvls, vSlot))]
  [vCtr = listGet(vCtrs, vSlot)]
  [if(vCtr != "none"), code: {
    [macro("Spend Resource@TOKEN"): vCtr]
    [vSlotMsg = json.get(macro.return, "msg")]
  };{
    [vSlotMsg = "<i style='color:gray'>" + listGet(vNotes, vSlot) + "</i>"]
  }]
};{}]
[h, if(vConc), code: {
  [if(state.Concentrating == 1 && Concentration != "" && Concentration != vName): vConcMsg = "<br><i style='color:#a00'>Drops Concentration on " + Concentration + ".</i>"]
  [state.Concentrating = 1]
  [Concentration = vName]
};{}]
casts <b>[r: vName]</b>[r, if(vLvl > 0): " (L" + vLvl + ")"; " (cantrip)"][r, if(vConc): " <i>(Concentration)</i>"; ""].<br>
[r: vDesc]<br>[r: vSlotMsg][r: vConcMsg]''')
mac("Cast Utility / Ritual", G_SPELL, "1", "#d0e0ff", "\n".join(util), "Buffs, rituals, cantrips. Spends the right slot or free use.")

mac("Magical Cunning", G_RES, "1", "#e0c0ff", r'''
/me [h, macro("Spend Resource@TOKEN"): "Magical Cunning"][h: vRes = macro.return]
[h: vMsg = json.get(vRes, "msg")]
[h, if(json.get(vRes, "ok") == 1), code: {
  [vCC = CustomCounters]
  [for(i, 0, json.length(vCC)), code: {
    [vC = json.get(vCC, i)]
    [if(json.get(vC, "name") == "Pact Slots"), code: {
      [vMax = json.get(vC, "max")]
      [vNew = min(vMax, json.get(vC, "value") + ceiling(vMax / 2))]
      [vCC = json.set(vCC, i, json.set(vC, "value", vNew))]
      [vMsg = vMsg + "<br>Pact Slots: <b>" + vNew + "/" + vMax + "</b>"]
    };{}]
  }]
  [CustomCounters = vCC]
};{}]
performs a 1-minute esoteric rite with the Choir Below: <b>Magical Cunning</b>.<br>[r: vMsg]
''')

mac("Restore a Slot / Use", G_RES, "2", "#f0f0f0", r'''
[h: vCC = CustomCounters][h: vNames = ""]
[h, for(i, 0, json.length(vCC)): vNames = listAppend(vNames, json.get(json.get(vCC, i), "name"))]
[h: abort(input("vPick|" + vNames + "|Resource|LIST|SELECT=0", "vDelta|1|Change by (negative spends)|TEXT|WIDTH=4"))]
[h: vC = json.get(vCC, vPick)]
[h: vNew = max(0, min(json.get(vC, "max"), json.get(vC, "value") + vDelta))]
[h: CustomCounters = json.set(vCC, vPick, json.set(vC, "value", vNew))]
/self [r: json.get(vC, "name")]: <b>[r: vNew]/[r: json.get(vC, "max")]</b>
''', "Manual fix-up for any counter (e.g. Channel Divinity regains only 1 use on a Short Rest in 2024).")

# =============================================================================
# Sheet HTML (shared by the in-game Codex frame and the printable file)
# =============================================================================
C_INK, C_RED, C_BRASS, C_PAPER, C_BOX = "#1d1a17", "#6b1010", "#8a6a2c", "#f3ead8", "#fbf6ec"
S_H2 = "font-family:Georgia,serif;color:%s;border-bottom:2px solid %s;margin:14px 0 6px 0;font-size:1.15em;letter-spacing:.06em;text-transform:uppercase" % (C_RED, C_BRASS)
S_BOX = "background:%s;border:1px solid %s;border-radius:6px;padding:6px 9px;margin-bottom:6px" % (C_BOX, C_BRASS)
S_TD = "padding:2px 6px;border-bottom:1px solid #e4d8bf;vertical-align:top"
S_SMALL = "color:#6f6455;font-size:.85em"

def sgn(n): return ("+%d" % n) if n >= 0 else ("−%d" % -n)
E = html.escape

def stat_block():
    cells = []
    for full, short in [("Strength", "STR"), ("Dexterity", "DEX"), ("Constitution", "CON"),
                        ("Intelligence", "INT"), ("Wisdom", "WIS"), ("Charisma", "CHA")]:
        save = M[full] + (PROF if (short.title() + "Save") in SAVE_PROF else 0)
        prof = "●" if (short.title() + "Save") in SAVE_PROF else "○"
        cells.append(
            "<td style='text-align:center;padding:4px'><div style='%s;width:78px;margin:auto'>"
            "<div style='font-size:.75em;color:%s;font-weight:bold'>%s</div>"
            "<div style='font-size:1.6em;font-weight:bold'>%s</div>"
            "<div style='%s'>%d</div><div style='font-size:.75em'>%s save %s</div></div></td>"
            % (S_BOX, C_RED, short, sgn(M[full]), S_SMALL, STATS[full], prof, sgn(save)))
    return "<table style='width:100%%;border-collapse:collapse'><tr>%s</tr></table>" % "".join(cells)

SKILLS = [("Acrobatics", "Dexterity"), ("Animal Handling", "Wisdom"), ("Arcana", "Intelligence"),
          ("Athletics", "Strength"), ("Deception", "Charisma"), ("History", "Intelligence"),
          ("Insight", "Wisdom"), ("Intimidation", "Charisma"), ("Investigation", "Intelligence"),
          ("Medicine", "Wisdom"), ("Nature", "Intelligence"), ("Perception", "Wisdom"),
          ("Performance", "Charisma"), ("Persuasion", "Charisma"), ("Religion", "Intelligence"),
          ("Sleight of Hand", "Dexterity"), ("Stealth", "Dexterity"), ("Survival", "Wisdom")]
def skill_val(name, ab):
    return M[ab] + (PROF if name.replace(" ", "") in SKILL_PROF else 0)

def skills_html():
    rows = []
    for n, ab in SKILLS:
        p = name_p = n.replace(" ", "") in SKILL_PROF
        rows.append("<tr><td style='%s'>%s %s%s</td><td style='%s;text-align:right'><b>%s</b></td></tr>" % (
            S_TD, "●" if p else "○", E(n), " *" if n == "Perception" else "", S_TD, sgn(skill_val(n, ab))))
    return "<table style='width:100%%;border-collapse:collapse;font-size:.9em'>%s</table>" % "".join(rows)

def kv_table(rows):
    return "<table style='width:100%%;border-collapse:collapse;font-size:.92em'>%s</table>" % "".join(
        "<tr><td style='%s;width:34%%'><b>%s</b></td><td style='%s'>%s</td></tr>" % (S_TD, k, S_TD, v) for k, v in rows)

def features_html():
    out = []
    for grp, items in FEATURES:
        out.append("<div style='%s'><div style='font-weight:bold;color:%s'>%s</div>%s</div>" % (
            S_BOX, C_BRASS, E(grp), kv_table([(E(a), E(b)) for a, b in items])))
    return "".join(out)

def spells_html():
    out = []
    head = {0: "Cantrips", 1: "Level 1", 2: "Level 2", 3: "Level 3"}
    slots = {1: "Cleric 4 slots + Pact 2 slots", 2: "Cleric 3 slots", 3: "Cleric 2 slots", 0: "At will"}
    for lv in range(4):
        rows = []
        for l, n, src, tags, s in SPELLS:
            if l != lv: continue
            t = " ".join("<span style='background:%s;color:white;border-radius:3px;padding:0 3px;font-size:.75em'>%s</span>"
                         % ("#6b4a8a" if x == "C" else "#2c6a5a", x) for x in tags.split())
            ct = CAST_TIME[n.rstrip(" *")]
            badge = ("<span style='display:inline-block;background:%s;color:white;border-radius:3px;padding:0 4px;"
                     "font-size:.72em;margin-left:2px;white-space:nowrap'>%s</span>" % (CAST_COLOUR.get(ct, "#6f6455"), E(ct)))
            # Casting time is now a badge, so drop the matching prefix from the summary.
            for pre in ("Bonus action, ", "Bonus action: ", "Reaction: ", "1 minute: "):
                if s.startswith(pre): s = s[len(pre):]; s = s[0].upper() + s[1:]
            rows.append("<tr><td style='%s;width:30%%'><b>%s</b> %s<br>%s</td><td style='%s;width:20%%;%s'>%s</td><td style='%s'>%s</td></tr>"
                        % (S_TD, E(n), t, badge, S_TD, S_SMALL, E(src), S_TD, E(s)))
        out.append("<div style='%s'><div style='font-weight:bold;color:%s'>%s <span style='%s'>(%s)</span></div>"
                   "<table style='width:100%%;border-collapse:collapse;font-size:.88em'>%s</table></div>"
                   % (S_BOX, C_BRASS, head[lv], S_SMALL, slots[lv], "".join(rows)))
    return "".join(out)

def sheet_body(dynamic_hp, dynamic_counters):
    top = kv_table([
        ("Class", "Cleric 5 (Life Domain) / Warlock 2 (no patron yet)"),
        ("Species / Background", "Warforged (legacy, DM approval) / Sage"),
        ("Level / Proficiency", "7 / +%d" % PROF),
        ("Hit Points", dynamic_hp),
        ("Hit Dice", "7d8 (Cleric 5d8, Warlock 2d8)"),
        ("Armor Class", "%d (Chain Shirt 13 + DEX 1, Shield +2, Integrated Protection +1)" % AC),
        ("Initiative / Speed", "%s / %d ft" % (sgn(DEX), SPEED)),
        ("Passives", "Perception %d, Insight %d, Investigation %d" % (10 + skill_val("Perception", "Wisdom"), 10 + skill_val("Insight", "Wisdom"), 10 + skill_val("Investigation", "Intelligence"))),
        ("Cleric casting (WIS)", "Save DC <b>%d</b>, Attack <b>%s</b> (also Magic Initiate)" % (CLERIC_DC, sgn(CLERIC_ATK))),
        ("Warlock casting (CHA)", "Save DC <b>%d</b>, Attack <b>%s</b>" % (WARLOCK_DC, sgn(WARLOCK_ATK))),
        ("Proficiencies", "Light, Medium & Heavy armor, Shields; Simple & Martial weapons; Calligrapher's Supplies, Herbalism Kit *"),
        ("Languages", E(LANGUAGES)),
        ("Defences", "Resistance Poison; Advantage vs Poisoned; immune to disease and magical sleep"),
    ])
    attacks = kv_table([
        ("Mace", "%s to hit, 1d6%s Bludgeoning" % (sgn(PROF + STR), sgn(STR))),
        ("Eldritch Blast", "2 beams, %s to hit, 1d10%s Force each, 120 ft" % (sgn(WARLOCK_ATK), sgn(CHA))),
        ("Toll the Dead *", "WIS DC %d, 2d8 / 2d12 Necrotic, 60 ft" % CLERIC_DC),
        ("Spirit Guardians", "WIS DC %d, 3d8 Radiant/Necrotic, 15-ft aura" % CLERIC_DC),
        ("Guiding Bolt", "%s to hit, 4d6 Radiant (+1d6/slot level)" % sgn(CLERIC_ATK)),
        ("Inflict Wounds", "CON DC %d, 2d10 Necrotic (+1d10/slot level)" % CLERIC_DC),
    ])
    prov = kv_table([(E(a), E(b)) for a, b in PROVISIONAL])
    corr = "<ul style='margin:4px 0 0 18px;padding:0;font-size:.9em'>%s</ul>" % "".join("<li>%s</li>" % c for c in CORRECTIONS)
    pers = kv_table([(E(a), E(b)) for a, b in PERSONALITY])
    concept = "".join("<p style='margin:4px 0'>%s</p>" % E(p) for p in CONCEPT.split("\n\n"))
    equip = "<ul style='margin:4px 0 0 18px;padding:0;font-size:.9em'>%s<li><b>%d GP</b> (7 class + 50 Sage option B)</li></ul>" % (
        "".join("<li>%s</li>" % E(x) for x in EQUIPMENT), GOLD)
    return "".join([
        "<div style='text-align:center;font-family:Georgia,serif'>",
        "<div style='font-size:2em;color:%s;letter-spacing:.12em;font-variant:small-caps'>%s</div>" % (C_RED, E(NAME)),
        "<div style='%s'>Gothic plague doctor · necromantic physician · soul collector · D&amp;D 2024</div></div>" % S_SMALL,
        "<div style='%s'>%s</div>" % (S_H2, "Vital Statistics"), "<div style='%s'>%s</div>" % (S_BOX, top),
        dynamic_counters,
        "<div style='%s'>%s</div>" % (S_H2, "Abilities"), stat_block(),
        "<table style='width:100%%;border-collapse:collapse'><tr><td style='width:42%%;vertical-align:top;padding-right:6px'>"
        "<div style='%s'>%s</div><div style='%s'>%s</div></td>" % (S_H2, "Skills", S_BOX, skills_html()),
        "<td style='vertical-align:top'><div style='%s'>%s</div><div style='%s'>%s</div>" % (S_H2, "Attacks &amp; Damage", S_BOX, attacks),
        "<div style='%s'>%s</div><div style='%s'>%s</div></td></tr></table>" % (S_H2, "Equipment", S_BOX, equip),
        "<div style='%s'>%s</div>%s" % (S_H2, "Features &amp; Traits", features_html()),
        "<div style='%s'>%s <span style='%s'>C = Concentration, R = Ritual, * = provisional</span></div>%s" % (S_H2, "Spells", S_SMALL, spells_html()),
        "<div style='%s'>%s</div><div style='%s'>%s%s</div>" % (S_H2, "Concept", S_BOX, concept, pers),
        "<div style='%s'>%s</div><div style='%s'>%s</div>" % (S_H2, "Provisional choices (*)", S_BOX, prov),
        "<div style='%s'>%s</div><div style='%s'>%s</div>" % (S_H2, "2024 rules check", S_BOX, corr),
    ])

# --- in-game Codex macro (frame5). MapTool parses [ ] and { } in templates. --
static_hp = "%d / %d" % (HP, HP)
dyn_hp = "@@HP@@"
dyn_ctr = "@@CTR@@"
codex_html = sheet_body(dyn_hp, dyn_ctr)
assert not re.search(r"[\[\]{}]", codex_html), "Codex HTML must not contain [ ] { }"
codex_html = codex_html.replace(dyn_hp,
    "<b>[r: HP]</b> / [r: eMaxHP][r, if(number(if(TempHP == \"\", 0, TempHP)) > 0): \" (+\" + TempHP + \" temp)\"; \"\"]")
codex_html = codex_html.replace(dyn_ctr, (
    "<div style='%s'>Resources</div><div style='%s'><table style='width:100%%;border-collapse:collapse;font-size:.92em'>"
    "[r, foreach(vC, CustomCounters, \"\"), code: {<tr><td style='%s'><b>[r: json.get(vC, \"name\")]</b></td>"
    "<td style='%s;text-align:right'>[r: json.get(vC, \"value\")] / [r: json.get(vC, \"max\")]</td>"
    "<td style='%s;%s'>[r: json.get(vC, \"reset\")]</td></tr>}]</table></div>") % (S_H2, S_BOX, S_TD, S_TD, S_TD, S_SMALL))
codex_cmd = ('[frame5("Lazaret - Codex", "width=760; height=900; temporary=0"): {'
             "<html><body style='background:%s;color:%s;font-family:Georgia,serif;margin:10px'>%s</body></html>}]"
             % (C_PAPER, C_INK, codex_html))
mac("Codex", "Adventuring", "0", "#2a2a30", codex_cmd, "Full 2024 character sheet with live HP and resources.", fg="#e9d39a")

# =============================================================================
# Token XML
# =============================================================================
def new_guid():
    return base64.b64encode(uuid.uuid4().bytes).decode()

PROPS = {
    "CharLevel": 7, "Proficiency": PROF, "Initiative": DEX, "InitiativeBonus": 0, "Speed": SPEED,
    "HP": HP, "MaxHP": HP, "eHP": HP, "eMaxHP": HP, "DisplayHP": HP, "TempHP": 0, "TempMaxHP": 0, "AC": AC,
    "Class": "Cleric", "TrueClass": "Cleric 5 (Life) / Warlock 2", "Race": "Warforged", "TrueRace": "Warforged",
    "Cleric": CLERIC, "Warlock": WARLOCK, "HD8": 7, "UsedHD8": 0, "HD6": 0, "HD10": 0, "HD12": 0, "HitDieUsed": 0,
    "StrMod": STR, "DexMod": DEX, "ConMod": CON, "IntMod": M["Intelligence"], "WisMod": WIS, "ChaMod": CHA,
    "PresentationGender": "Construct", "PronounSubjective": "it", "PronounObjective": "it",
    "PronounPossessive": "its", "PronounAbsolutePossessive": "its",
    "Exhaustion": 0, "DeathFails": 0, "DeathSuccesses": 0, "Concentration": "",
    "PassivePerception": 10 + skill_val("Perception", "Wisdom"), "PassiveInsight": 10 + skill_val("Insight", "Wisdom"),
    "PassiveInvestigation": 10 + skill_val("Investigation", "Intelligence"),
    "Creaturetype": "Humanoid (Construct-like Warforged)", "Senses": "",
    "SpellAttackBonus": CLERIC_ATK, "SpellSaveDC": CLERIC_DC, "SpellcastingAbility": "WIS (Cleric) / CHA (Warlock, DC %d +%d)" % (WARLOCK_DC, WARLOCK_ATK),
    "First": 4, "Second": 3, "Third": 2, "Fourth": 0, "Fifth": 0, "Sixth": 0, "Seventh": 0, "Eighth": 0, "Ninth": 0,
    "Gold": GOLD, "Languages": LANGUAGES, "Armor": ARMOR,
    "Description": "Warforged Life Cleric 5 / Warlock 2 (Pact of the Tome). Sage. Plague-doctor construct who records the dead. Run the Codex macro for the full sheet.",
    "Backstory": CONCEPT,
    "CustomCounters": json.dumps(COUNTERS),
    "Simple5eData": json.dumps({"SheetPrefs": {"DarkMode": 1, "LargeFont": 0, "ShowImage": 1, "ExtraWidth": 0, "Options": 0}}),
    "CitizenshipStatus": "", "UnitRole": "", "CommendationesCount": 0, "CorruptionLevel": 0,
}
PROPS.update(STATS)
for s in ["StrSave", "DexSave", "ConSave", "IntSave", "WisSave", "ChaSave"]:
    PROPS[s] = SAVE_PROF.get(s, 0)
for n, _ in SKILLS:
    PROPS[n.replace(" ", "")] = SKILL_PROF.get(n.replace(" ", ""), 0)
DROP_PROPS = {"LibSlide", "LibActionPads"}
DROP_MACROS = {"Pugio ATK", "Vicious Mockery", "Dissonant Whispers", "Shatter", "Healing Word",
               "Bardic Inspiration", "Unsettling Words", "Charm Person", "Suggestion"}

tree = ET.parse(TEMPLATE)
tok = tree.getroot()

def setv(tag, val):
    tok.find(tag).text = str(val)

# identity
idel = tok.find("id"); idel.attrib.clear(); [idel.remove(c) for c in list(idel)]
ET.SubElement(idel, "baGUID").text = new_guid()
tok.find("exposedAreaGUID/baGUID").text = new_guid()
for k, v in dict(name=NAME, x=0, y=0, z=0, lastX=0, lastY=0, sightType="Normal",
                 gmNotes="", notesType="text/plain").items():
    setv(k, v)
setv("notes", CONCEPT)
# image
png = open(TOKEN_PNG, "rb").read()
md5 = hashlib.md5(png).hexdigest()
tok.find("imageAssetMap/entry/net.rptools.lib.MD5Key/id").text = md5

# properties
store = tok.find("propertyMapCI/store")
existing = set()
for entry in list(store):
    kv = entry.find("net.rptools.CaseInsensitiveHashMap_-KeyValue")
    key = kv.find("key").text
    if key in DROP_PROPS:
        store.remove(entry); continue
    existing.add(key)
    val = kv.find("value")
    if key in PROPS:
        if val is None:
            val = ET.SubElement(kv, "value", {"class": "string"})
        val.attrib = {"class": "string"}
        val.text = str(PROPS[key])
    elif val is not None:
        kv.remove(val)
for key in PROPS:
    if key not in existing:
        e = ET.SubElement(store, "entry"); ET.SubElement(e, "string").text = key.lower()
        kv = ET.SubElement(e, "net.rptools.CaseInsensitiveHashMap_-KeyValue")
        ET.SubElement(kv, "key").text = key
        ET.SubElement(kv, "value", {"class": "string"}).text = str(PROPS[key])

# macros
mmap = tok.find("macroPropertiesMap")
proto = None
max_idx = 0
for entry in list(mmap):
    mbp = entry.find("net.rptools.maptool.model.MacroButtonProperties")
    label = mbp.find("label").text
    if label == "Healing Word":
        proto = copy.deepcopy(mbp)
    if label in DROP_MACROS:
        mmap.remove(entry); continue
    mbp.find("macroUUID").text = str(uuid.uuid4())
    if label == "Concentration":  # Eldritch Mind: advantage on concentration saves
        cmd = mbp.find("command")
        assert "[vSaveRoll = 1d20]" in cmd.text
        cmd.text = (cmd.text.replace("[vSaveRoll = 1d20]", "[vSaveRoll = max(1d20, 1d20)]")
                    .replace("'1d20 + ConMod", "'2d20 keep highest (Eldritch Mind) + ConMod"))
    max_idx = max(max_idx, int(entry.find("int").text))
assert proto is not None
for i, (label, group, sortby, bg, fg, cmd, tip) in enumerate(MACROS):
    idx = max_idx + 1 + i
    m = copy.deepcopy(proto)
    for tag, val in dict(macroUUID=str(uuid.uuid4()), index=idx, colorKey=bg, command=cmd, label=label,
                         group=group, sortby=sortby, fontColorKey=fg, toolTip=tip,
                         minWidth="100px", allowPlayerEdits="true").items():
        m.find(tag).text = str(val)
    e = ET.SubElement(mmap, "entry"); ET.SubElement(e, "int").text = str(idx); e.append(m)

content = ET.tostring(tok, encoding="unicode")
props_xml = ("<map>\n  <entry>\n    <string>campaignVersion</string>\n    <string>1.15.0</string>\n  </entry>\n"
             "  <entry>\n    <string>version</string>\n    <string>1.18.6</string>\n  </entry>\n</map>")
asset_xml = ("<net.rptools.maptool.model.Asset>\n  <id>\n    <id>%s</id>\n  </id>\n  <name>%s</name>\n"
             "  <extension>png</extension>\n  <type>IMAGE</type>\n</net.rptools.maptool.model.Asset>" % (md5, "Lazaret"))

def thumb(size):
    b = io.BytesIO(); Image.open(io.BytesIO(png)).convert("RGBA").resize((size, size), Image.LANCZOS).save(b, "PNG"); return b.getvalue()

with zipfile.ZipFile(OUT_RPTOK, "w", zipfile.ZIP_DEFLATED) as z:
    z.writestr("content.xml", content)
    z.writestr("properties.xml", props_xml)
    z.writestr("assets/" + md5, asset_xml)
    z.writestr("assets/%s.png" % md5, png)
    z.writestr("thumbnail", thumb(50))
    z.writestr("thumbnail_large", thumb(500))

# printable sheet: resource boxes are clickable and remembered in the browser
def boxes(c):
    return "".join("<button type='button' class='box' data-key='%s-%d' data-reset='%s' aria-pressed='false'></button>"
                   % (E(c["name"]), i, E(c["reset"])) for i in range(c["max"]))
counters_static = ("<div style='%s'>Resources</div><div style='%s'>%s"
                   "<div class='rest'><button type='button' data-rest='Short Rest'>Short Rest</button>"
                   "<button type='button' data-rest='Long Rest'>Long Rest</button></div></div>" % (S_H2, S_BOX, kv_table(
    [(E(c["name"]), "%s &nbsp; <span style='%s'>(%d, %s)</span>" % (boxes(c), S_SMALL, c["max"], c["reset"])) for c in COUNTERS])))
BOX_SCRIPT = """<script>
// Click a box to mark it used. State is saved per browser.
(function(){
  const KEY = 'lazaret-sheet-boxes';
  let used = {};
  try { used = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(used)); } catch (e) {} };
  const boxes = [...document.querySelectorAll('.box')];
  const show = b => b.setAttribute('aria-pressed', !!used[b.dataset.key]);
  boxes.forEach(b => { show(b); b.onclick = () => { used[b.dataset.key] = !used[b.dataset.key]; show(b); save(); }; });
  document.querySelectorAll('[data-rest]').forEach(btn => btn.onclick = () => {
    const rest = btn.dataset.rest;
    boxes.forEach(b => {
      // Long Rest clears everything. Short Rest clears Short Rest boxes,
      // except Channel Divinity, which only regains 1 use (2024 rules).
      if (rest === 'Long Rest' || (b.dataset.reset === 'Short Rest' && !b.dataset.key.startsWith('Channel Divinity'))) used[b.dataset.key] = false;
    });
    if (rest === 'Short Rest') {
      const cd = boxes.filter(b => b.dataset.key.startsWith('Channel Divinity') && used[b.dataset.key]);
      if (cd.length) used[cd[cd.length - 1].dataset.key] = false;
    }
    boxes.forEach(show); save();
  });
})();
</script>"""
page = """<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Lazaret</title><style>
:root{--paper:%s;--ink:%s}
body{background:#2b2622;margin:0;padding:16px;color:var(--ink)}
.sheet{max-width:860px;margin:auto;background:var(--paper);padding:18px 22px;border-radius:8px;font-family:Georgia,serif;box-shadow:0 4px 30px #0008}
.sitelinks{text-align:center;font-family:Georgia,serif;margin:0 0 10px}.sitelinks a{color:#5b2a2a}
@media print{.sitelinks{display:none}}
.portrait{display:block;width:150px;height:150px;margin:0 auto 6px auto}
@media print{body{background:white;padding:0}.sheet{box-shadow:none;max-width:none}}
@media (max-width:640px){table td{display:block;width:auto!important}}
.box{width:1.15em;height:1.15em;margin:0 3px 0 0;padding:0;vertical-align:middle;border:1.5px solid var(--ink);border-radius:3px;background:transparent;cursor:pointer;font:inherit;line-height:1}
.box[aria-pressed="true"]{background:var(--ink)}
.box[aria-pressed="true"]::after{content:'\\2715';color:var(--paper);font-size:.8em}
.rest{margin-top:8px;display:flex;gap:8px}
.rest button{font:inherit;font-size:.85rem;cursor:pointer;border:1px solid var(--ink);background:transparent;color:var(--ink);border-radius:4px;padding:3px 10px}
@media print{.rest{display:none}}
</style></head><body><div class="sheet"><nav class="sitelinks"><a href="Lazaret_lines.html">Things he says</a> · <a href="book/index.html">Combat &amp; Spells book</a></nav><img class="portrait" src="art/lazaret_token.png" alt="Token portrait">%s</div>%s</body></html>""" % (
    C_PAPER, C_INK, sheet_body(static_hp, counters_static), BOX_SCRIPT)
open(OUT_SHEET, "w", encoding="utf-8").write(page)

print("token  :", OUT_RPTOK, "(%d macros added, asset %s)" % (len(MACROS), md5))
print("sheet  :", OUT_SHEET)
print("stats  : HP %d AC %d | Cleric DC %d / %+d | Warlock DC %d / %+d" % (HP, AC, CLERIC_DC, CLERIC_ATK, WARLOCK_DC, WARLOCK_ATK))
