// Edit freely (also from the GitHub app). Plain text inside the quotes; keep the commas.
// Quick-overview fields: cast (Action / Magic action / Bonus Action / Reaction / 1 minute / 1 hour / Passive), save, conc (true/false),
// kind (only for things that are NOT spells: Channel Divinity, Warlock feature, Invocation),
// ritual (true/false), range, effect (one line), tags (heal, damage, buff, control, utility).
// numbers: [{slot, value, average}] = Lazaret's own numbers with class bonuses; numbersNote = rule caveat.
// full = verbatim SRD 5.2.1 text (CC-BY-4.0, see attribution on the page); fullMissing = not in the free SRD.
// castsAs = class the spell is prepared from (decides ability/DC/attack); slots = {tag, text} which slots can cast it.
// Each spell: name, group, meta, look (what it looks like), rules, when, ideas[], says.
window.SPELL_GROUPS = {
 "Cantrips": "Unlimited casts. They need no slot, so you can always cast one on the same turn as a bonus-action spell.",
 "Level 1": "Cleric slots: 4 × level 1. Pact slots: 2 × level 1, which come back on a Short Rest. Spend pact slots first.",
 "Level 2": "Cleric slots: 3 × level 2.",
 "Level 3": "Cleric slots: 2 × level 3. These are your most precious resource: Spirit Guardians, Mass Healing Word, Revivify and Animate Dead all compete for them.",
 "Class features & rules (not spells)": "These are not spells. Channel Divinity options use a Magic action and a Channel Divinity use, not a spell slot, so they never count toward the one-slot-per-turn rule and need no components. Warlock features, invocations, Magic Initiate and the Ritual rule are listed here too, with their official text."
};
window.SPELLS = [
 {
  "name": "Toll the Dead",
  "group": "Cantrips",
  "cast": "Action",
  "save": "WIS save DC 15",
  "conc": false,
  "ritual": false,
  "range": "60 ft",
  "effect": "2d8 Necrotic (2d12 if wounded)",
  "tags": [
   "damage"
  ],
  "meta": "Cleric cantrip · Action · 60 ft · Instantaneous · WIS save DC 15",
  "look": "The lantern's shutter clicks open a finger's width. A single bell note rings from somewhere beneath the floor, and every candle in the room leans toward the target. A grey handprint of frost blooms over their heart.",
  "rules": "Point at one creature you can see within range. A single chime of a dolorous bell sounds within 10 ft of it. Wisdom save, or it takes 2d8 Necrotic. If it is missing any of its hit points, it takes 2d12 instead. No damage on a success. (Two dice from character level 5, three at level 11.)",
  "when": "Most turns. This is your best damage cantrip: it uses Wisdom, while Eldritch Blast only uses Charisma 13.",
  "says": "Appointment reminder. Your time slot is now.",
  "ideas": [
   "Aim it at whoever got hit last. Any missing hit points turn the d8s into d12s.",
   "It's a saving throw, so a high Armor Class doesn't matter. Use it on the knight in plate.",
   "Cover adds to AC and Dexterity saves only. A Wisdom save ignores half and three-quarters cover, so the archer behind the wall still has to roll.",
   "It has no attack roll, so you don't get Disadvantage for casting it while an enemy is next to you."
  ],
  "numbers": [
   {
    "slot": "Target unhurt",
    "value": "2d8 Necrotic (WIS save DC 15, none on success)",
    "average": "avg 9"
   },
   {
    "slot": "Target missing HP",
    "value": "2d12 Necrotic",
    "average": "avg 13"
   }
  ],
  "fullMissing": true,
  "castsAs": "Cleric spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "No slot",
   "text": "Cantrip: no slot needed."
  }
 },
 {
  "name": "Eldritch Blast",
  "group": "Cantrips",
  "cast": "Action",
  "save": "Attack +4",
  "conc": false,
  "ritual": false,
  "range": "120 ft",
  "effect": "2 beams × 1d10+1 Force",
  "tags": [
   "damage"
  ],
  "meta": "Warlock cantrip · Action · 120 ft · Instantaneous · ranged spell attack +4",
  "look": "The Book of Shadows flips open on its own, pages rattling like teeth. Two beams of violet-black force crawl out of the brass grille where a mouth should be, each one whispering a different name as it flies.",
  "rules": "Two beams at character level 7, each with its own attack roll. 1d10 + 1 Force each (Agonizing Blast adds your Charisma modifier).",
  "when": "The target is more than 60 ft away (out of Toll the Dead range), you have Hex running, or the target has low AC and high Wisdom.",
  "says": "Dosage: two. Route of administration: face.",
  "ideas": [
   "Split the beams: finish one wounded enemy with the first and hit another with the second.",
   "With Hex up, each beam that hits adds 1d6 Necrotic. That's two Hex dice per turn.",
   "120 ft range lets you hit flyers and casters at the back of a large room."
  ],
  "numbers": [
   {
    "slot": "Per beam (2 beams, +4 to hit each)",
    "value": "1d10 + 1 (Agonizing Blast) Force",
    "average": "avg 6.5"
   },
   {
    "slot": "Both beams hit",
    "value": "2 × (1d10 + 1)",
    "average": "avg 13"
   },
   {
    "slot": "Both hit, with Hex",
    "value": "2 × (1d10 + 1 + 1d6 Necrotic)",
    "average": "avg 20"
   }
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Evocation Cantrip (Warlock)",
   "casting": "Action",
   "range": "120 feet",
   "components": "V, S",
   "duration": "Instantaneous",
   "text": [
    "You hurl a beam of crackling energy. Make a ranged spell attack against one creature or object in range. On a hit, the target takes 1d10 Force damage.",
    "**Cantrip Upgrade.** The spell creates two beams at level 5, three beams at level 11, and four beams at level 17. You can direct the beams at the same target or at different ones. Make a separate attack roll for each beam."
   ]
  },
  "castsAs": "Warlock spell: Charisma (save DC 12, attack +4)",
  "slots": {
   "tag": "No slot",
   "text": "Cantrip: no slot needed."
  }
 },
 {
  "name": "Spare the Dying",
  "group": "Cantrips",
  "cast": "Action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "30 ft",
  "effect": "Stabilise a creature at 0 HP",
  "tags": [
   "heal"
  ],
  "meta": "Cleric cantrip · Action · 30 ft (level 5+) · Instantaneous",
  "look": "Lazaret kneels and presses two cold brass fingers to the throat. A faint ticking starts inside the patient's chest, like a clock someone forgot to wind, and the bleeding slows to a polite drip.",
  "rules": "A creature at 0 hit points becomes Stable.",
  "when": "You have no spell slots left, or you need your bonus action for something else.",
  "says": "Patient on hold. Please stay on the line. Your death is important to us.",
  "ideas": [
   "Stabilise a dying enemy so you can question it after the fight.",
   "30 ft range: you don't have to walk into the fight to stop death saves.",
   "Use it on a downed ally, then put Sanctuary on them (see Do Not Disturb in Combos)."
  ],
  "numbersNote": "Spare the Dying makes the creature Stable but restores no HP, so Disciple of Life doesn't apply (and it's a cantrip, with no slot).",
  "full": {
   "source": "SRD 5.2.1",
   "type": "Necromancy Cantrip (Cleric, Druid)",
   "casting": "Action",
   "range": "15 feet",
   "components": "V, S",
   "duration": "Instantaneous",
   "text": [
    "Choose a creature within range that has 0 Hit Points and isn’t dead. The creature becomes Stable.",
    "**Cantrip Upgrade.** The range doubles when you reach levels 5 (30 feet), 11 (60 feet), and 17 (120 feet)."
   ]
  },
  "castsAs": "Cleric spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "No slot",
   "text": "Cantrip: no slot needed."
  }
 },
 {
  "name": "Guidance",
  "group": "Cantrips",
  "cast": "Action",
  "save": "",
  "conc": true,
  "ritual": false,
  "range": "Touch",
  "effect": "+1d4 to checks with one skill",
  "tags": [
   "buff"
  ],
  "meta": "Cleric cantrip · Action · Touch · Concentration, up to 1 minute",
  "look": "Lazaret taps the patient once on the temple. A thin silver thread unspools from his finger into their ear, and for a moment they hear a calm voice counting backwards from ten.",
  "rules": "Choose a skill. Until the spell ends, the creature adds 1d4 to any ability check using that skill.",
  "when": "Before a skill check that matters, outside combat.",
  "says": "Installing competence. Temporary. Use it quickly.",
  "ideas": [
   "Pick the skill when you cast it, so ask what's about to be rolled first (Persuasion before the talk, Athletics before the climb).",
   "It counts toward your Concentration, so drop it before a fight starts.",
   "It only covers skills, not tool checks."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Divination Cantrip (Cleric, Druid)",
   "casting": "Action",
   "range": "Touch",
   "components": "",
   "duration": "Concentration, up to 1 minute",
   "text": [
    "You touch a willing creature and choose a skill. Until the spell ends, the creature adds 1d4 to any ability check using the chosen skill."
   ]
  },
  "castsAs": "Cleric spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "No slot",
   "text": "Cantrip: no slot needed."
  }
 },
 {
  "name": "Thaumaturgy",
  "group": "Cantrips",
  "cast": "Action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "30 ft",
  "effect": "Booming voice, tremors, doors, eyes",
  "tags": [
   "utility"
  ],
  "meta": "Cleric cantrip · Action · 30 ft · Up to 1 minute",
  "look": "The lenses of the plague mask flare white. His voice drops an octave and comes from every direction at once, and somewhere inside the walls, something old knocks back.",
  "rules": "Minor wonders such as a booming voice, flickering flames, harmless tremors, sudden sounds, doors or windows flying open or slamming shut, or altered eyes. Up to three 1-minute effects at a time.",
  "when": "Intimidation scenes, drama, distraction.",
  "says": "Volume: cathedral. THIS IS A MEDICAL ANNOUNCEMENT.",
  "ideas": [
   "Slam a door shut behind fleeing enemies, or make a door fly open to fake a draft.",
   "Booming voice from the lantern before Speak with Dead. The table will love it.",
   "Booming Voice gives you Advantage on Charisma (Intimidation) checks for 1 minute. Use it before you interrogate someone, and change your eyes (Altered Eyes) for the look.",
   "Make tremors or eerie sounds in another room to draw guards away."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Transmutation Cantrip (Cleric)",
   "casting": "Action",
   "range": "30 feet",
   "components": "V",
   "duration": "Up to 1 minute",
   "text": [
    "You manifest a minor wonder within range. You create one of the effects below within range. If you cast this spell multiple times, you can have up to three of its 1-minute effects active at a time.",
    "**Altered Eyes.** You alter the appearance of your eyes for 1 minute.",
    "**Booming Voice.** Your voice booms up to three times as loud as normal for 1 minute. For the duration, you have Advantage on Charisma (Intimidation) checks.",
    "**Fire Play.** You cause flames to flicker, brighten, dim, or change color for 1 minute.",
    "**Invisible Hand.** You instantaneously cause an unlocked door or window to fly open or slam shut.",
    "**Phantom Sound.** You create an instantaneous sound that originates from a point of your choice within range, such as a rumble of thunder, the cry of a raven, or ominous whispers.",
    "**Tremors.** You cause harmless tremors in the ground for 1 minute."
   ]
  },
  "castsAs": "Cleric spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "No slot",
   "text": "Cantrip: no slot needed."
  }
 },
 {
  "name": "Minor Illusion",
  "group": "Cantrips",
  "cast": "Action",
  "save": "Investigation DC 15",
  "conc": false,
  "ritual": false,
  "range": "30 ft",
  "effect": "Sound or 5-ft image",
  "tags": [
   "utility"
  ],
  "meta": "Wizard cantrip (Magic Initiate, WIS) · Action · 30 ft · 1 minute",
  "look": "A shimmer rises from the lantern like heat off a summer road and folds itself into a shape: a smiling human face, slightly wrong. The teeth are too even. It blinks one eye at a time.",
  "rules": "Create either a sound or an image of an object. An image fits in a 5-ft Cube and can't make sound, light, smell or any other sensory effect. Physical contact reveals it, and a creature can study it with an Investigation check against your DC 15.",
  "when": "Stealth, escape, misdirection.",
  "says": "Rendering face. Smile included. Error fourteen-oh-four, temporarily resolved.",
  "ideas": [
   "A crate or barrel image to crouch behind. It blocks sight but gives no real cover.",
   "Footsteps or voices around the corner to pull guards away.",
   "A fake wall or pile of rubble over a corridor you just ran down.",
   "A patient-shaped lump under a blanket in the cart, so someone thinks Gerald has company."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Illusion Cantrip (Bard, Sorcerer, Warlock, Wizard)",
   "casting": "Action",
   "range": "30 feet",
   "components": "S, M (a bit of fleece)",
   "duration": "1 minute",
   "text": [
    "You create a sound or an image of an object within range that lasts for the duration. See the descriptions below for the effects of each. The illusion ends if you cast this spell again. If a creature takes a Study action to examine the sound or image, the creature can determine that it is an illusion with a successful Intelligence (Investigation) check against your spell save DC. If a creature discerns the illusion for what it is, the illusion becomes faint to the creature.",
    "**Sound.** If you create a sound, its volume can range from a whisper to a scream. It can be your voice, someone else’s voice, a lion’s roar, a beating of drums, or any other sound you choose. The sound continues unabated throughout the duration, or you can make discrete sounds at different times before the spell ends.",
    "**Image.** If you create an image of an object—such as a chair, muddy footprints, or a small chest—it must be no larger than a 5-foot Cube. The image can’t create sound, light, smell, or any other sensory effect. Physical interaction with the image reveals it to be an illusion, since things can pass through it."
   ]
  },
  "castsAs": "Magic Initiate spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "No slot",
   "text": "Cantrip: no slot needed."
  }
 },
 {
  "name": "Mage Hand",
  "group": "Cantrips",
  "cast": "Action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "30 ft",
  "effect": "Spectral hand, 10 lb",
  "tags": [
   "utility"
  ],
  "meta": "Wizard cantrip (Magic Initiate, WIS) · Action · 30 ft · 1 minute",
  "look": "A pale, skinless hand assembles itself in mid-air, tendons first, then knuckles, then fingernails. It is exactly the size of a human hand. It waves.",
  "rules": "A spectral hand that manipulates objects. It can't attack, activate magic items or carry more than 10 pounds, and it vanishes more than 30 ft from you.",
  "when": "Anything you don't want to touch: traps, levers, suspicious chests.",
  "says": "Deploying spare hand. The previous owner did not need it.",
  "ideas": [
   "Open a suspicious chest from 30 ft away (mimic test).",
   "Pull a lever, or press a pressure plate you'd rather not stand next to.",
   "Pass a vial or small item to an ally across a gap.",
   "Hold the lantern up high to light a ledge you're not on."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Conjuration Cantrip (Bard, Sorcerer, Warlock, Wizard)",
   "casting": "Action",
   "range": "30 feet",
   "components": "V, S",
   "duration": "1 minute",
   "text": [
    "A spectral, floating hand appears at a point you choose within range. The hand lasts for the duration. The hand vanishes if it is ever more than 30 feet away from you or if you cast this spell again. When you cast the spell, you can use the hand to manipulate an object, open an unlocked door or container, stow or retrieve an item from an open container, or pour the contents out of a vial. As a Magic action on your later turns, you can control the hand thus again. As part of that action, you can move the hand up to 30 feet. The hand can’t attack, activate magic items, or carry more than 10 pounds."
   ]
  },
  "castsAs": "Magic Initiate spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "No slot",
   "text": "Cantrip: no slot needed."
  }
 },
 {
  "name": "Friends",
  "group": "Cantrips",
  "cast": "Action",
  "save": "WIS save DC 12",
  "conc": true,
  "ritual": false,
  "range": "10 ft",
  "effect": "Charm a Humanoid you're not fighting",
  "tags": [
   "control"
  ],
  "meta": "Warlock cantrip · Action · 10 ft · Concentration, up to 1 minute · WIS save DC 12 · S, M (some makeup)",
  "look": "Lazaret's mask tilts. A low hum, like a cat purring through a rusted pipe, settles over the target, and their pupils widen until they look almost happy to see him.",
  "rules": "One creature you can see within range makes a Wisdom save or has the Charmed condition for the duration. It succeeds automatically if it isn't a Humanoid, if you're fighting it, or if you cast this spell on it in the past 24 hours. The spell ends early if the target takes damage, or if you make an attack roll, deal damage or force anyone to make a saving throw. When it ends, the target knows you charmed it.",
  "when": "A short talk with a Humanoid you're not fighting and will walk away from: a bored guard, a merchant you won't see again.",
  "says": "Friendship protocol initiated. You like me now. Duration: one minute. Then you will remember.",
  "ideas": [
   "Get one question answered, then leave before the minute runs out.",
   "Never cast it on someone you'll see tomorrow. They'll know you charmed them.",
   "It does nothing on animals, undead or monsters (Humanoids only), and nothing once a fight has started.",
   "One try per target per day. If they make the save, you can't cast it on them again for 24 hours.",
   "Any damage, attack roll or saving throw you cause ends it, so keep Armor of Agathys and Toll the Dead out of the conversation.",
   "It uses Concentration, so casting it ends Spirit Guardians, Bless or Hex."
  ],
  "fullMissing": true,
  "castsAs": "Warlock spell: Charisma (save DC 12, attack +4)",
  "slots": {
   "tag": "No slot",
   "text": "Cantrip: no slot needed."
  }
 },
 {
  "name": "Prestidigitation",
  "group": "Cantrips",
  "cast": "Action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "10 ft",
  "effect": "Minor tricks: clean, mark, chill",
  "tags": [
   "utility"
  ],
  "meta": "Book of Shadows cantrip · Action · 10 ft · Up to 1 hour",
  "look": "A flick of brass fingers. Dust lifts off a coat in one neat sheet and folds itself into a square. A candle lights. A stain disappears. Somewhere, evidence ceases to exist.",
  "rules": "Minor tricks: a sensory effect, light or snuff a candle, clean or soil an object, chill, warm or flavour food, mark a symbol on a surface for 1 hour, make a small trinket appear in your hand. Up to three non-instantaneous effects at a time.",
  "when": "Roleplay, clean-up and small utility.",
  "says": "Sanitising. Cleanliness is next to embalming.",
  "ideas": [
   "Clean the blood off the party before walking into town.",
   "Mark a symbol on each door you've already checked in a dungeon. It lasts 1 hour.",
   "Make bad tavern food taste like whatever Lazaret thinks food should taste like.",
   "Snuff the candles in a room before an ambush."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Transmutation Cantrip (Bard, Sorcerer, Warlock, Wizard)",
   "casting": "Action",
   "range": "10 feet",
   "components": "V, S",
   "duration": "Up to 1 hour",
   "text": [
    "You create a magical effect within range. Choose the effect from the options below. If you cast this spell multiple times, you can have up to three of its non-instantaneous effects active at a time.",
    "**Sensory Effect.** You create an instantaneous, harmless sensory effect, such as a shower of sparks, a puff of wind, faint musical notes, or an odd odor.",
    "**Fire Play.** You instantaneously light or snuff out a candle, a torch, or a small campfire.",
    "**Clean or Soil.** You instantaneously clean or soil an object no larger than 1 cubic foot.",
    "**Minor Sensation.** You chill, warm, or flavor up to 1 cubic foot of nonliving material for 1 hour.",
    "**Magic Mark.** You make a color, a small mark, or a symbol appear on an object or a surface for 1 hour.",
    "**Minor Creation.** You create a nonmagical trinket or an illusory image that can fit in your hand. It lasts until the end of your next turn. A trinket can deal no damage and has no monetary worth."
   ]
  },
  "castsAs": "Warlock spell (Book of Shadows): Charisma (save DC 12, attack +4)",
  "slots": {
   "tag": "No slot",
   "text": "Cantrip: no slot needed."
  }
 },
 {
  "name": "Mending",
  "group": "Cantrips",
  "cast": "1 minute",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "Touch",
  "effect": "Repair a break or tear",
  "tags": [
   "utility"
  ],
  "meta": "Book of Shadows cantrip · 1 minute · Touch · Instantaneous",
  "look": "Lazaret holds the broken halves together. Fine copper threads crawl out of his palm, stitch the crack shut with tiny surgical knots, and snip themselves off.",
  "rules": "Repair a single break or tear up to 1 ft long, such as a broken chain link, two halves of a key, a torn cloak or a leaking wineskin.",
  "when": "Between fights. One minute is too slow for combat.",
  "says": "Sutures applied. If only you were this easy to repair.",
  "ideas": [
   "Fix a broken key so you can use it.",
   "Repair a torn map or a ripped letter so you can read it, then use Comprehend Languages on it.",
   "Patch the lantern or your shield strap after a rough fight.",
   "Casting it takes 1 minute or longer, so you take the Magic action every turn and must keep Concentration while casting. It ends Spirit Guardians, Bless or Hex."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Transmutation Cantrip (Bard, Cleric, Druid, Sorcerer, Wizard)",
   "casting": "1 minute",
   "range": "Touch",
   "components": "V, S, M (two lodestones)",
   "duration": "Instantaneous",
   "text": [
    "This spell repairs a single break or tear in an object you touch, such as a broken chain link, two halves of a broken key, a torn cloak, or a leaking wineskin. As long as the break or tear is no larger than 1 foot in any dimension, you mend it, leaving no trace of the former damage. This spell can physically repair a magic item, but it can’t restore magic to such an object."
   ]
  },
  "castsAs": "Warlock spell (Book of Shadows): Charisma (save DC 12, attack +4)",
  "slots": {
   "tag": "No slot",
   "text": "Cantrip: no slot needed."
  }
 },
 {
  "name": "Message",
  "group": "Cantrips",
  "cast": "Action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "120 ft",
  "effect": "Whisper, they can reply",
  "tags": [
   "utility"
  ],
  "meta": "Book of Shadows cantrip · Action · 120 ft · 1 round",
  "look": "Lazaret whispers into the lantern. Far away, the target hears it from inside their own ear, close and cold, as if he were standing right behind them.",
  "rules": "Whisper to a creature within range. Only it hears you, and it can whisper a reply.",
  "when": "Silent coordination.",
  "says": "Transmitting. Hello. This is your physician. I can hear you breathing.",
  "ideas": [
   "Tell the scout to come back without shouting across the dungeon.",
   "Warn an ally during a negotiation (\"He is lying. Pulse elevated.\").",
   "Check whether someone behind a door is still alive."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Transmutation Cantrip (Bard, Druid, Sorcerer, Wizard)",
   "casting": "Action",
   "range": "120 feet",
   "components": "S, M (a copper wire)",
   "duration": "1 round",
   "text": [
    "You point toward a creature within range and whisper a message. The target (and only the target) hears the message and can reply in a whisper that only you can hear. You can cast this spell through solid objects if you are familiar with the target and know it is beyond the barrier. Magical silence; 1 foot of stone, metal, or wood; or a thin sheet of lead blocks the spell."
   ]
  },
  "castsAs": "Warlock spell (Book of Shadows): Charisma (save DC 12, attack +4)",
  "slots": {
   "tag": "No slot",
   "text": "Cantrip: no slot needed."
  }
 },
 {
  "name": "Bless",
  "group": "Level 1",
  "cast": "Action",
  "save": "",
  "conc": true,
  "ritual": false,
  "range": "30 ft",
  "effect": "3 creatures +1d4 attacks & saves",
  "tags": [
   "buff"
  ],
  "meta": "Level 1 · Life Domain (always prepared) · Action · 30 ft · Concentration, up to 1 minute",
  "look": "Three grey moths crawl out of the lantern's grille and land on three foreheads. Where they settle, a cool weight presses down, like a hand on the shoulder from someone who is not there.",
  "rules": "Up to three creatures add 1d4 to attack rolls and saving throws. One more creature per slot level above 1.",
  "when": "The party makes lots of attack rolls (several martials), or you expect big saving throws (a caster or dragon).",
  "says": "Applying statistical advantage. I do not believe in luck. Installing anyway.",
  "ideas": [
   "Choose Bless or Spirit Guardians as your Concentration, not both. Bless wins when the party does the damage. Spirit Guardians wins when you're in the middle of the fight.",
   "Cast it from a pact slot when the fight is likely to be short. Pact slots come back on a Short Rest.",
   "The d4 also applies to death saving throws, because those are saving throws."
  ],
  "numbers": [
   {
    "slot": "Level 1 (Cleric or Pact slot)",
    "value": "3 creatures, +1d4 to attacks & saves",
    "average": "–"
   },
   {
    "slot": "Level 2 (Cleric slot)",
    "value": "4 creatures",
    "average": "–"
   },
   {
    "slot": "Level 3 (Cleric slot)",
    "value": "5 creatures",
    "average": "–"
   }
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 1 Enchantment (Cleric, Paladin)",
   "casting": "Action",
   "range": "30 feet",
   "components": "V, S, M (a Holy Symbol worth 5+ GP)",
   "duration": "Concentration, up to 1 minute",
   "text": [
    "You bless up to three creatures within range. Whenever a target makes an attack roll or a saving throw before the spell ends, the target adds 1d4 to the attack roll or save.",
    "**Using a Higher-Level Spell Slot.** You can target one additional creature for each spell slot level above 1."
   ]
  },
  "castsAs": "Cleric spell (Life Domain, always prepared): Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Pact or Cleric",
   "text": "Pact slot (level 1, back on a Short Rest) or Cleric slot (level 1–3). A pact slot casts it at level 1, the same as a level 1 Cleric slot, so spend pact slots first. Use a Cleric level 2–3 slot only to upcast."
  }
 },
 {
  "name": "Cure Wounds",
  "group": "Level 1",
  "cast": "Action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "Touch",
  "effect": "Heal 2d8+7 (L1) · avg 16 / 26 / 36 at L1/L2/L3",
  "tags": [
   "heal"
  ],
  "meta": "Level 1 · Life Domain (always prepared) · Action · Touch · Instantaneous",
  "look": "Lazaret lays a hand on the wound. Thin brass filaments slide under the skin, stitch muscle to muscle, and pull themselves back out. The patient feels warmth, then cold, then nothing at all.",
  "rules": "2d8 + 4 hit points, +3 from Disciple of Life at level 1 (+2d8 and +1 per slot level above 1).",
  "when": "Out of combat, or when you're already next to the ally and Healing Word isn't enough.",
  "says": "Stimulating fibroblasts. Hold still. This will feel warm, then wrong, then correct.",
  "ideas": [
   "Your familiar can deliver it: it flies up to 100 ft away, and you cast as if touching through it (it uses its Reaction).",
   "Disciple of Life adds a flat 2 + slot level, so low-level slots are the most efficient.",
   "It costs your action. When someone is at 0 HP mid-combat, Healing Word usually does the same job for a bonus action."
  ],
  "numbers": [
   {
    "slot": "Level 1 (Cleric or Pact slot)",
    "value": "2d8 + 4 (WIS) + 3 (Disciple of Life)",
    "average": "avg 16"
   },
   {
    "slot": "Level 2 (Cleric slot)",
    "value": "4d8 + 4 (WIS) + 4 (Disciple of Life)",
    "average": "avg 26"
   },
   {
    "slot": "Level 3 (Cleric slot)",
    "value": "6d8 + 4 (WIS) + 5 (Disciple of Life)",
    "average": "avg 36"
   }
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 1 Abjuration (Bard, Cleric, Druid, Paladin, Ranger)",
   "casting": "Action",
   "range": "Touch",
   "components": "V, S",
   "duration": "Instantaneous",
   "text": [
    "A creature you touch regains a number of Hit Points equal to 2d8 plus your spellcasting ability modifier.",
    "**Using a Higher-Level Spell Slot.** The healing increases by 2d8 for each spell slot level above 1."
   ]
  },
  "castsAs": "Cleric spell (Life Domain, always prepared): Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Pact or Cleric",
   "text": "Pact slot (level 1, back on a Short Rest) or Cleric slot (level 1–3). A pact slot casts it at level 1, the same as a level 1 Cleric slot, so spend pact slots first. Use a Cleric level 2–3 slot only to upcast."
  }
 },
 {
  "name": "Healing Word",
  "group": "Level 1",
  "cast": "Bonus Action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "60 ft",
  "effect": "Heal 2d4+7 (L1) · avg 12 / 18 / 24 at L1/L2/L3",
  "tags": [
   "heal"
  ],
  "meta": "Level 1 · Cleric · Bonus Action · 60 ft · Instantaneous",
  "look": "He says the patient's full name, flat and precise. The word lands on them like a stamp on a form, and torn flesh pulls itself closed with a sound like paper being folded.",
  "rules": "2d4 + 4 hit points, +3 from Disciple of Life at level 1 (+2d4 and +1 per slot level above 1).",
  "when": "An ally is at 0 HP. Getting them up again matters more than the exact amount healed.",
  "says": "Name confirmed. Patient on record. You are not permitted to stop.",
  "ideas": [
   "Cast it from a pact slot first. Those come back on a Short Rest.",
   "Use your action for a cantrip or Divine Spark on the same turn. Neither uses a slot, so the one-slot-per-turn rule doesn't stop it.",
   "You only need to see them within 60 ft, so you can stay out of melee."
  ],
  "numbers": [
   {
    "slot": "Level 1 (Cleric or Pact slot)",
    "value": "2d4 + 4 (WIS) + 3 (Disciple of Life)",
    "average": "avg 12"
   },
   {
    "slot": "Level 2 (Cleric slot)",
    "value": "4d4 + 4 (WIS) + 4 (Disciple of Life)",
    "average": "avg 18"
   },
   {
    "slot": "Level 3 (Cleric slot)",
    "value": "6d4 + 4 (WIS) + 5 (Disciple of Life)",
    "average": "avg 24"
   }
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 1 Abjuration (Bard, Cleric, Druid)",
   "casting": "Bonus Action",
   "range": "60 feet",
   "components": "V",
   "duration": "Instantaneous",
   "text": [
    "A creature of your choice that you can see within range regains Hit Points equal to 2d4 plus your spellcasting ability modifier.",
    "**Using a Higher-Level Spell Slot.** The healing increases by 2d4 for each spell slot level above 1."
   ]
  },
  "castsAs": "Cleric spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Pact or Cleric",
   "text": "Pact slot (level 1, back on a Short Rest) or Cleric slot (level 1–3). A pact slot casts it at level 1, the same as a level 1 Cleric slot, so spend pact slots first. Use a Cleric level 2–3 slot only to upcast."
  }
 },
 {
  "name": "Guiding Bolt",
  "group": "Level 1",
  "cast": "Action",
  "save": "Attack +7",
  "conc": false,
  "ritual": false,
  "range": "120 ft",
  "effect": "4d6 Radiant + Advantage on next attack",
  "tags": [
   "damage"
  ],
  "meta": "Level 1 · Cleric · Action · 120 ft · 1 round · ranged spell attack +7",
  "look": "The lantern swings once. A needle of white light shoots out and pins the target like an insect to a board. Where it hits, a glowing surgical cross remains, marking the spot for everyone else.",
  "rules": "4d6 Radiant on a hit, and the next attack roll against the target before the end of your next turn has Advantage. +1d6 per slot level above 1.",
  "when": "Your hardest-hitting ally acts soon after you, or the target is far away.",
  "says": "Marking incision site. Everyone. Cut here.",
  "ideas": [
   "Cast it right before the rogue's or the fighter's turn so their Advantage counts.",
   "It doesn't need to be your attack that benefits. Anyone's next attack roll gets Advantage.",
   "With Hex on the target, the hit adds 1d6 Necrotic."
  ],
  "numbers": [
   {
    "slot": "Level 1 (Cleric or Pact slot)",
    "value": "4d6 Radiant (+7 to hit)",
    "average": "avg 14"
   },
   {
    "slot": "Level 2 (Cleric slot)",
    "value": "5d6 Radiant",
    "average": "avg 17.5"
   },
   {
    "slot": "Level 3 (Cleric slot)",
    "value": "6d6 Radiant",
    "average": "avg 21"
   }
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 1 Evocation (Cleric)",
   "casting": "Action",
   "range": "120 feet",
   "components": "V, S",
   "duration": "1 round",
   "text": [
    "You hurl a bolt of light toward a creature within range. Make a ranged spell attack against the target. On a hit, it takes 4d6 Radiant damage, and the next attack roll made against it before the end of your next turn has Advantage.",
    "**Using a Higher-Level Spell Slot.** The damage increases by 1d6 for each spell slot level above 1."
   ]
  },
  "castsAs": "Cleric spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Pact or Cleric",
   "text": "Pact slot (level 1, back on a Short Rest) or Cleric slot (level 1–3). A pact slot casts it at level 1, the same as a level 1 Cleric slot, so spend pact slots first. Use a Cleric level 2–3 slot only to upcast."
  }
 },
 {
  "name": "Inflict Wounds",
  "group": "Level 1",
  "cast": "Action",
  "save": "CON save DC 15 (half)",
  "conc": false,
  "ritual": false,
  "range": "Touch",
  "effect": "2d10 Necrotic (L1)",
  "tags": [
   "damage"
  ],
  "meta": "Level 1 · Cleric · Action · Touch · Instantaneous",
  "look": "Lazaret touches the target almost gently. Under his fingers the skin greys and puckers, the veins blacken like ink spreading in water, and his healing magic runs backwards.",
  "rules": "Constitution save. 2d10 Necrotic on a fail, half on a success. +1d10 per slot level above 1.",
  "when": "You're already in melee, or your familiar is next to the enemy.",
  "says": "Healing protocol. Reversing polarity. Unhealing.",
  "ideas": [
   "Have your familiar fly next to the enemy and deliver it within 100 ft (it uses its Reaction), and you don't have to walk up yourself.",
   "Cast at level 3: 4d10, half even on a success.",
   "It's a save, not an attack, so being next to the enemy doesn't give you Disadvantage."
  ],
  "numbers": [
   {
    "slot": "Level 1 (Cleric or Pact slot)",
    "value": "2d10 Necrotic (CON save DC 15, half on success)",
    "average": "avg 11"
   },
   {
    "slot": "Level 2 (Cleric slot)",
    "value": "3d10 Necrotic",
    "average": "avg 16.5"
   },
   {
    "slot": "Level 3 (Cleric slot)",
    "value": "4d10 Necrotic",
    "average": "avg 22"
   }
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 1 Necromancy (Cleric)",
   "casting": "Action",
   "range": "Touch",
   "components": "V, S",
   "duration": "Instantaneous",
   "text": [
    "A creature you touch makes a Constitution saving throw, taking 2d10 Necrotic damage on a failed save or half as much damage on a successful one.",
    "**Using a Higher-Level Spell Slot.** The damage increases by 1d10 for each spell slot level above 1."
   ]
  },
  "castsAs": "Cleric spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Pact or Cleric",
   "text": "Pact slot (level 1, back on a Short Rest) or Cleric slot (level 1–3). A pact slot casts it at level 1, the same as a level 1 Cleric slot, so spend pact slots first. Use a Cleric level 2–3 slot only to upcast."
  }
 },
 {
  "name": "Sanctuary",
  "group": "Level 1",
  "cast": "Bonus Action",
  "save": "Attackers: WIS DC 15",
  "conc": false,
  "ritual": false,
  "range": "30 ft",
  "effect": "Attackers must pick another target",
  "tags": [
   "buff"
  ],
  "meta": "Level 1 · Cleric · Bonus Action · 30 ft · 1 minute",
  "look": "Faint chalk lines draw themselves around the patient, like the outline at a crime scene. Anyone who comes close feels a sudden, deep certainty that they should not touch hospital property.",
  "rules": "An attacker targeting the warded creature must succeed on a Wisdom save (DC 15) or choose a new target. It ends if the warded creature attacks, casts a spell or deals damage, and it doesn't protect against area effects.",
  "when": "An ally is down or nearly down and enemies keep swinging at them.",
  "says": "This patient is under my care. Do not damage the property.",
  "ideas": [
   "Ward the downed ally, then use your action on Spare the Dying.",
   "Ward the party's non-fighter (the bard?) during an escape.",
   "Don't use it on yourself if you plan to cast anything. It ends the moment you do."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 1 Abjuration (Cleric)",
   "casting": "Bonus Action",
   "range": "30 feet",
   "components": "V, S, M (a shard of glass from a mirror)",
   "duration": "1 minute",
   "text": [
    "You ward a creature within range. Until the spell ends, any creature who targets the warded creature with an attack roll or a damaging spell must succeed on a Wisdom saving throw or either choose a new target or lose the attack or spell. This spell doesn’t protect the warded creature from areas of effect. The spell ends if the warded creature makes an attack roll, casts a spell, or deals damage."
   ]
  },
  "castsAs": "Cleric spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Pact or Cleric",
   "text": "Pact slot (level 1, back on a Short Rest) or Cleric slot (level 1–3). A pact slot casts it at level 1, the same as a level 1 Cleric slot, so spend pact slots first. Use a Cleric level 2–3 slot only to upcast."
  }
 },
 {
  "name": "Detect Magic",
  "group": "Level 1",
  "cast": "Action",
  "save": "",
  "conc": true,
  "ritual": true,
  "range": "Self",
  "effect": "Sense magic within 30 ft",
  "tags": [
   "utility"
  ],
  "meta": "Level 1 · Cleric · Action or Ritual · Self · Concentration, up to 10 minutes",
  "look": "The lenses of his mask click through three filters. The world turns transparent: bones, organs, and threaded between them, glowing veins of magic, pulsing in time with nothing.",
  "rules": "Sense magic within 30 ft. With a Magic action, you see a faint aura around a visible creature or object that carries magic, and learn the school of any spell effect.",
  "when": "Checking loot, doors, wards and suspicious rooms. Cast it as a ritual so it costs no slot.",
  "says": "Scanning. Magic detected. Source: everywhere. Unhelpful.",
  "ideas": [
   "Sweep a room before anyone touches anything.",
   "Spot which of five identical items is the magic one, then use Identify on it.",
   "Check whether the friendly noble is under an Enchantment effect."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 1 Divination (Bard, Cleric, Druid, Paladin, Ranger, Sorcerer, Warlock, Wizard)",
   "casting": "Action or Ritual",
   "range": "Self",
   "components": "V, S",
   "duration": "Concentration, up to 10 minutes",
   "text": [
    "For the duration, you sense the presence of magical effects within 30 feet of yourself. If you sense such effects, you can take the Magic action to see a faint aura around any visible creature or object in the area that bears the magic, and if an effect was created by a spell, you learn the spell’s school of magic. The spell is blocked by 1 foot of stone, dirt, or wood; 1 inch of metal; or a thin sheet of lead."
   ]
  },
  "castsAs": "Cleric spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Pact or Cleric",
   "text": "Pact slot (level 1, back on a Short Rest) or Cleric slot (level 1–3). A pact slot casts it at level 1, the same as a level 1 Cleric slot, so spend pact slots first. Use a Cleric level 2–3 slot only to upcast. Or cast it as a Ritual (+10 minutes, no slot)."
  }
 },
 {
  "name": "Find Familiar",
  "group": "Level 1",
  "cast": "1 hour",
  "save": "",
  "conc": false,
  "ritual": true,
  "range": "10 ft",
  "effect": "Raven familiar, delivers touch spells",
  "tags": [
   "utility"
  ],
  "meta": "Level 1 · Magic Initiate · 1 hour or Ritual · 10 ft · free once per Long Rest",
  "look": "Lazaret burns the incense inside the open lantern. The smoke forms ribs first, then wings, then a raven of black feathers and polished bone, which immediately begins taking notes.",
  "rules": "A spirit animal familiar (Lazaret's is a raven). Telepathic link within 100 ft. It can't attack, but it can take other actions such as Help. It can deliver your touch spells within 100 ft using its Reaction. The 10 gp incense is used up even on the free cast.",
  "when": "Always have one up. Recasting it brings back a dismissed or killed familiar.",
  "says": "Summoning assistant. Assistant, take notes. Assistant is a raven. Adequate.",
  "ideas": [
   "House call: deliver Cure Wounds or Inflict Wounds from up to 100 ft away.",
   "Scout ahead: share its senses and look down the corridor before the party walks in.",
   "Help action: it can give an ally Advantage on an attack.",
   "Dismiss it into its pocket dimension before area attacks hit it.",
   "Casting it takes 1 minute or longer, so you take the Magic action every turn and must keep Concentration while casting. It ends Spirit Guardians, Bless or Hex."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 1 Conjuration (Wizard)",
   "casting": "1 hour or Ritual",
   "range": "10 feet",
   "components": "V, S, M (burning incense worth 10+ GP, which the spell consumes)",
   "duration": "Instantaneous",
   "text": [
    "You gain the service of a familiar, a spirit that takes an animal form you choose: Bat, Cat, Frog, Hawk, Lizard, Octopus, Owl, Rat, Raven, Spider, Weasel, or another Beast that has a Challenge Rating of 0. Appearing in an unoccupied space within range, the familiar has the statistics of the chosen form (see “Monsters”), though it is a Celestial, Fey, or Fiend (your choice) instead of a Beast. Your familiar acts independently of you, but it obeys your commands.",
    "**Telepathic Connection.** While your familiar is within 100 feet of you, you can communicate with it telepathically. Additionally, as a Bonus Action, you can see through the familiar’s eyes and hear what it hears until the start of your next turn, gaining the benefits of any special senses it has. Finally, when you cast a spell with a range of touch, your familiar can deliver the touch. Your familiar must be within 100 feet of you, and it must take a Reaction to deliver the touch when you cast the spell.",
    "**Combat.** The familiar is an ally to you and your allies. It rolls its own Initiative and acts on its own turn. A familiar can’t attack, but it can take other actions as normal.",
    "**Disappearance of the Familiar.** When the familiar drops to 0 Hit Points, it disappears. It reappears after you cast this spell again. As a Magic action, you can temporarily dismiss the familiar to a pocket dimension. Alternatively, you can dismiss it forever. As a Magic action while it is temporarily dismissed, you can cause it to reappear in an unoccupied space within 30 feet of you. Whenever the familiar drops to 0 Hit Points or disappears into the pocket dimension, it leaves behind in its space anything it was wearing or carrying.",
    "**One Familiar Only.** You can’t have more than one familiar at a time. If you cast this spell while you have a familiar, you instead cause it to adopt a new eligible form."
   ]
  },
  "castsAs": "Magic Initiate spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Free 1/day",
   "text": "Free once per Long Rest (Magic Initiate), or any slot. As a Ritual it costs no slot."
  }
 },
 {
  "name": "Armor of Agathys",
  "group": "Level 1",
  "cast": "Bonus Action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "Self",
  "effect": "5 Temp HP, 5 Cold to melee hitters (per slot lvl)",
  "tags": [
   "buff"
  ],
  "meta": "Level 1 · Warlock · Bonus Action · Self · 1 hour · V, S, M (a shard of blue glass)",
  "look": "Frost spreads from the lantern across his chassis in branching patterns like veins under skin. The air around him mists. Anyone who strikes him will leave a layer of their own skin behind.",
  "rules": "You gain 5 Temporary Hit Points. If a creature hits you with a melee attack roll before the spell ends, it takes 5 Cold damage. The spell ends early once you have no Temporary Hit Points left. Both increase by 5 for each slot level above 1.",
  "when": "Before a fight you know is coming. It lasts an hour and doesn't use Concentration.",
  "says": "Chassis temperature: minus forty. Please do not touch the doctor. Or do.",
  "ideas": [
   "Cast it from a pact slot before you open the door. The slot is back after a Short Rest.",
   "Upcast it with a Cleric level 3 slot: 15 Temp HP and 15 Cold per melee hit.",
   "Pairs well with Spirit Guardians and the Dodge action. Enemies have to come close, and hitting you hurts them.",
   "The Cold damage stops once the Temp HP run out, so later attackers take nothing. Whether the hit that removes the last Temp HP still takes the Cold is a DM call. Ask before it comes up.",
   "Ranged attacks and spells don't trigger it. Only melee attack rolls do."
  ],
  "numbers": [
   {
    "slot": "Level 1 (Cleric or Pact slot)",
    "value": "5 Temp HP, 5 Cold to melee attackers",
    "average": "–"
   },
   {
    "slot": "Level 2 (Cleric slot)",
    "value": "10 Temp HP, 10 Cold",
    "average": "–"
   },
   {
    "slot": "Level 3 (Cleric slot)",
    "value": "15 Temp HP, 15 Cold",
    "average": "–"
   }
  ],
  "fullMissing": true,
  "castsAs": "Warlock spell: Charisma (save DC 12, attack +4)",
  "slots": {
   "tag": "Pact or Cleric",
   "text": "Pact slot (level 1, back on a Short Rest) or Cleric slot (level 1–3). A pact slot casts it at level 1, the same as a level 1 Cleric slot, so spend pact slots first. Use a Cleric level 2–3 slot only to upcast."
  }
 },
 {
  "name": "Hex",
  "group": "Level 1",
  "cast": "Bonus Action",
  "save": "",
  "conc": true,
  "ritual": false,
  "range": "90 ft",
  "effect": "+1d6 Necrotic on hits, Disadv. on one ability",
  "tags": [
   "damage"
  ],
  "meta": "Level 1 · Warlock · Bonus Action · 90 ft · Concentration, up to 1 hour",
  "look": "Lazaret opens the ledger and writes the target's name. A red line draws itself underneath. The target feels a sudden itch behind the eyes, as if someone has started reading their file.",
  "rules": "+1d6 Necrotic each time you hit the target with an attack roll. It also has Disadvantage on ability checks with one ability you choose. If the target drops to 0 HP, you can move the curse with a Bonus Action on a later turn.",
  "when": "One long fight against a single big target, at range, with Eldritch Blast.",
  "says": "File opened. All future injuries will be billed to this account.",
  "ideas": [
   "Outside combat: Hex a guard and pick Wisdom, and their Perception checks have Disadvantage while the party sneaks past.",
   "Pick Charisma while interrogating someone: their Deception checks have Disadvantage against your Insight.",
   "Pick Strength before an ally grapples it, or Dexterity before it tries to escape.",
   "It only adds damage to attack rolls, so it does nothing for Toll the Dead, Inflict Wounds or Spirit Guardians."
  ],
  "numbers": [
   {
    "slot": "Level 1 (Cleric or Pact slot)",
    "value": "+1d6 Necrotic per hit, up to 1 hour",
    "average": "avg 3.5 per hit"
   },
   {
    "slot": "Level 2 (Cleric slot)",
    "value": "Same, up to 4 hours",
    "average": "–"
   },
   {
    "slot": "Level 3 (Cleric slot)",
    "value": "Same, up to 8 hours",
    "average": "–"
   }
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 1 Enchantment (Warlock)",
   "casting": "Bonus Action",
   "range": "90 feet",
   "components": "V, S, M (the petrified eye of a newt)",
   "duration": "Concentration, up to 1 hour",
   "text": [
    "You place a curse on a creature that you can see within range. Until the spell ends, you deal an extra 1d6 Necrotic damage to the target whenever you hit it with an attack roll. Also, choose one ability when you cast the spell. The target has Disadvantage on ability checks made with the chosen ability. If the target drops to 0 Hit Points before this spell ends, you can take a Bonus Action on a later turn to curse a new creature.",
    "**Using a Higher-Level Spell Slot.** Your Concentration can last longer with a spell slot of level 2 (up to 4 hours), 3–4 (up to 8 hours), or 5+ (24 hours)."
   ]
  },
  "castsAs": "Warlock spell: Charisma (save DC 12, attack +4)",
  "slots": {
   "tag": "Pact or Cleric",
   "text": "Pact slot (level 1, back on a Short Rest) or Cleric slot (level 1–3). A pact slot casts it at level 1, the same as a level 1 Cleric slot, so spend pact slots first. Use a Cleric level 2–3 slot only to upcast."
  }
 },
 {
  "name": "Hellish Rebuke",
  "group": "Level 1",
  "cast": "Reaction",
  "save": "DEX save DC 12 (half)",
  "conc": false,
  "ritual": false,
  "range": "60 ft",
  "effect": "2d10 Fire when you take damage",
  "tags": [
   "damage"
  ],
  "meta": "Level 1 · Warlock · Reaction (when damaged by a creature within 60 ft) · 60 ft",
  "look": "The moment the blow lands, the lantern's door bangs open. A jet of hellfire coughs out, and for one second a dozen screaming faces are visible inside the flame, every one of them pointing at the attacker.",
  "rules": "Dexterity save (DC 12). 2d10 Fire on a fail, half on a success. +1d10 per slot level above 1.",
  "when": "A slow, low-Dexterity brute hits you, and you have a pact slot to spare.",
  "says": "Pain received. Returning to sender. Shipping method: fire.",
  "ideas": [
   "With Armor of Agathys up, the attacker takes Cold and Fire.",
   "Your Warlock DC is only 12, so save it for clumsy enemies like ogres and zombies."
  ],
  "numbers": [
   {
    "slot": "Level 1 (Cleric or Pact slot)",
    "value": "2d10 Fire (DEX save DC 12, half on success)",
    "average": "avg 11"
   },
   {
    "slot": "Level 2 (Cleric slot)",
    "value": "3d10 Fire",
    "average": "avg 16.5"
   },
   {
    "slot": "Level 3 (Cleric slot)",
    "value": "4d10 Fire",
    "average": "avg 22"
   }
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 1 Evocation (Warlock)",
   "casting": "Reaction, which you take in response to taking damage from a creature that you can see within 60 feet of yourself",
   "range": "60 feet",
   "components": "V, S",
   "duration": "Instantaneous",
   "text": [
    "The creature that damaged you is momentarily surrounded by green flames. It makes a Dexterity saving throw, taking 2d10 Fire damage on a failed save or half as much damage on a successful one.",
    "**Using a Higher-Level Spell Slot.** The damage increases by 1d10 for each spell slot level above 1."
   ]
  },
  "castsAs": "Warlock spell: Charisma (save DC 12, attack +4)",
  "slots": {
   "tag": "Pact or Cleric",
   "text": "Pact slot (level 1, back on a Short Rest) or Cleric slot (level 1–3). A pact slot casts it at level 1, the same as a level 1 Cleric slot, so spend pact slots first. Use a Cleric level 2–3 slot only to upcast."
  }
 },
 {
  "name": "Identify",
  "group": "Level 1",
  "cast": "1 minute",
  "save": "",
  "conc": false,
  "ritual": true,
  "range": "Touch",
  "effect": "Learn an item's properties",
  "tags": [
   "utility"
  ],
  "meta": "Level 1 · Book of Shadows · 1 minute or Ritual · Touch · needs a 100 gp pearl (not consumed)",
  "look": "Lazaret holds the object up to his mask and the lenses rotate. A bead of light runs across it and pauses at every flaw, like a doctor's finger moving down a chart.",
  "rules": "Learn a magic item's properties, how to use it, whether it needs Attunement and how many charges it has. Or learn which spells are affecting a creature.",
  "when": "After loot drops. Always cast it as a ritual.",
  "says": "Diagnosing object. Cursed. Do not put it on. You put it on.",
  "ideas": [
   "Touch a person to see which spells are on them, such as a charm or a curse.",
   "Combine it with Detect Magic: find the magic item, then identify it.",
   "Casting it takes 1 minute or longer, so you take the Magic action every turn and must keep Concentration while casting. It ends Spirit Guardians, Bless or Hex."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 1 Divination (Bard, Wizard)",
   "casting": "1 minute or Ritual",
   "range": "Touch",
   "components": "V, S, M (a pearl worth 100+ GP)",
   "duration": "Instantaneous",
   "text": [
    "You touch an object throughout the spell’s casting. If the object is a magic item or some other magical object, you learn its properties and how to use them, whether it requires Attunement, and how many charges it has, if any. You learn whether any ongoing spells are affecting the item and what they are. If the item was created by a spell, you learn that spell’s name. If you instead touch a creature throughout the casting, you learn which ongoing spells, if any, are currently affecting it."
   ]
  },
  "castsAs": "Warlock spell (Book of Shadows): Charisma (save DC 12, attack +4)",
  "slots": {
   "tag": "Pact or Cleric",
   "text": "Pact slot (level 1, back on a Short Rest) or Cleric slot (level 1–3). A pact slot casts it at level 1, the same as a level 1 Cleric slot, so spend pact slots first. Use a Cleric level 2–3 slot only to upcast. Or cast it as a Ritual (+10 minutes, no slot)."
  }
 },
 {
  "name": "Comprehend Languages",
  "group": "Level 1",
  "cast": "Action",
  "save": "",
  "conc": false,
  "ritual": true,
  "range": "Self",
  "effect": "Understand any language, 1 hour",
  "tags": [
   "utility"
  ],
  "meta": "Level 1 · Book of Shadows · Action or Ritual · Self · 1 hour",
  "look": "The Book of Shadows flips to a blank page, and ink rises through the paper, translating every word spoken nearby in neat, cold handwriting. The rude words are underlined.",
  "rules": "Understand any spoken or signed language you hear, and written language you touch. It doesn't decode symbols or secret messages.",
  "when": "Foreign texts, listening in, and talking to the dead (see Speak with Dead).",
  "says": "Translating. He says: please. He says: I have children. Noted.",
  "ideas": [
   "Listen to enemies who think nobody understands them.",
   "Read a letter found on a body, after Mending fixes it.",
   "It lets you understand a language, not speak it."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 1 Divination (Bard, Sorcerer, Warlock, Wizard)",
   "casting": "Action or Ritual",
   "range": "Self",
   "components": "V, S, M (a pinch of soot and salt)",
   "duration": "1 hour",
   "text": [
    "For the duration, you understand the literal meaning of any language that you hear or see signed. You also understand any written language that you see, but you must be touching the surface on which the words are written. It takes about 1 minute to read one page of text. This spell doesn’t decode symbols or secret messages."
   ]
  },
  "castsAs": "Warlock spell (Book of Shadows): Charisma (save DC 12, attack +4)",
  "slots": {
   "tag": "Pact or Cleric",
   "text": "Pact slot (level 1, back on a Short Rest) or Cleric slot (level 1–3). A pact slot casts it at level 1, the same as a level 1 Cleric slot, so spend pact slots first. Use a Cleric level 2–3 slot only to upcast. Or cast it as a Ritual (+10 minutes, no slot)."
  }
 },
 {
  "name": "Aid",
  "group": "Level 2",
  "cast": "Action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "30 ft",
  "effect": "3 creatures +5 max & current HP, 8 h",
  "tags": [
   "heal"
  ],
  "meta": "Level 2 · Life Domain (always prepared) · Action · 30 ft · 8 hours",
  "look": "A pale brass light threads between three patients like a drip line. Their skin warms, their heartbeats grow louder, and each of them feels slightly harder to kill.",
  "rules": "Up to three creatures: maximum and current hit points +5. +5 more per slot level above 2.",
  "when": "At the start of an adventuring day. It needs no Concentration and lasts 8 hours.",
  "says": "Maximum health increased. Your cardiopulmonary systems will now take slightly longer to stop.",
  "ideas": [
   "It raises current HP as well, so it can pick up three allies at 0 HP at once.",
   "Cast at level 3: +10 to three people for 8 hours.",
   "Include yourself as one of the three. Your HP is your Concentration buffer for Spirit Guardians."
  ],
  "numbers": [
   {
    "slot": "Level 2 (Cleric slot)",
    "value": "+5 max & current HP to 3 creatures",
    "average": "–"
   },
   {
    "slot": "Level 3 (Cleric slot)",
    "value": "+10 max & current HP to 3 creatures",
    "average": "–"
   }
  ],
  "numbersNote": "Disciple of Life applies when a spell \"restores Hit Points\". Aid raises maximum and current HP instead, so whether Disciple of Life adds to it is a DM call. The numbers above don't include it.",
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 2 Abjuration (Bard, Cleric, Druid, Paladin, Ranger)",
   "casting": "Action",
   "range": "30 feet",
   "components": "V, S, M (a strip of white cloth)",
   "duration": "8 hours",
   "text": [
    "Choose up to three creatures within range. Each target’s Hit Point maximum and current Hit Points increase by 5 for the duration.",
    "**Using a Higher-Level Spell Slot.** Each target’s Hit Points increase by 5 for each spell slot level above 2."
   ]
  },
  "castsAs": "Cleric spell (Life Domain, always prepared): Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Cleric slot",
   "text": "Cleric slot only (level 2 or 3). Your pact slots are level 1, too low for this spell."
  }
 },
 {
  "name": "Lesser Restoration",
  "group": "Level 2",
  "cast": "Bonus Action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "Touch",
  "effect": "End Blinded/Deafened/Paralyzed/Poisoned",
  "tags": [
   "heal"
  ],
  "meta": "Level 2 · Life Domain (always prepared) · Bonus Action · Touch",
  "look": "Lazaret pinches the air above the patient and pulls. A thin black thread of sickness slides out of their mouth like a magician's scarf. He coils it neatly and puts it in a vial.",
  "rules": "End one condition on a creature: Blinded, Deafened, Paralyzed or Poisoned.",
  "when": "Ghoul paralysis, poison, blindness spells.",
  "says": "Contaminant extracted. Saving for later. No reason.",
  "ideas": [
   "A Paralyzed ally gets automatically critted in melee. Fix it immediately.",
   "It's a bonus action, but it uses a slot. That turn your action can only be a cantrip or Divine Spark."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 2 Abjuration (Bard, Cleric, Druid, Paladin, Ranger)",
   "casting": "Bonus Action",
   "range": "Touch",
   "components": "V, S",
   "duration": "Instantaneous",
   "text": [
    "You touch a creature and end one condition on it: Blinded, Deafened, Paralyzed, or Poisoned."
   ]
  },
  "castsAs": "Cleric spell (Life Domain, always prepared): Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Cleric slot",
   "text": "Cleric slot only (level 2 or 3). Your pact slots are level 1, too low for this spell."
  }
 },
 {
  "name": "Gentle Repose",
  "group": "Level 2",
  "cast": "Action",
  "save": "",
  "conc": false,
  "ritual": true,
  "range": "Touch",
  "effect": "Preserve a corpse, 10 days",
  "tags": [
   "utility"
  ],
  "meta": "Level 2 · Cleric · Action or Ritual · Touch · 10 days",
  "look": "A thin layer of frost settles over the body, then a sheen like wax. The skin stops changing colour. The face sets in its last expression, and will stay exactly like that for ten days.",
  "rules": "A corpse is protected from decay and can't become Undead. Days under the spell don't count against the time limit of spells such as Raise Dead.",
  "when": "A body you want to keep: evidence, a fallen friend, a future patient.",
  "says": "Preserving. Freshness guaranteed for ten days. Do not leave him in the sun.",
  "ideas": [
   "Preserve a body so you can question it later with Speak with Dead.",
   "Keep a fallen ally fresh until you can pay a temple for Raise Dead.",
   "Stop the necromancer from raising the village dead.",
   "The spell names Raise Dead. Whether it also extends Revivify's 1-minute window is up to your DM, so ask first."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 2 Necromancy (Cleric, Paladin, Wizard)",
   "casting": "Action or Ritual",
   "range": "Touch",
   "components": "V, S, M (2 Copper Pieces, which the spell consumes)",
   "duration": "10 days",
   "text": [
    "You touch a corpse or other remains. For the duration, the target is protected from decay and can’t become Undead. The spell also effectively extends the time limit on raising the target from the dead, since days spent under the influence of this spell don’t count against the time limit of spells such as Raise Dead."
   ]
  },
  "castsAs": "Cleric spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Cleric slot",
   "text": "Cleric slot only (level 2 or 3). Your pact slots are level 1, too low for this spell. Or cast it as a Ritual (+10 minutes, no slot)."
  }
 },
 {
  "name": "Spirit Guardians",
  "group": "Level 3",
  "cast": "Action",
  "save": "WIS save DC 15 (half)",
  "conc": true,
  "ritual": false,
  "range": "Self (15 ft)",
  "effect": "3d8 Radiant/Necrotic, enemy Speed halved",
  "tags": [
   "damage"
  ],
  "meta": "Level 3 · Cleric · Action · Self (15-ft Emanation) · Concentration, up to 10 minutes",
  "look": "The lantern swings wide open and the temperature drops. Out pour a dozen figures in tattered plague doctor robes, half grey light and half bone, each wearing a beaked mask and carrying a ledger of its own. They circle Lazaret in a slow ward round, fifteen feet out. Enemies who step inside feel cold hands at their wrist, checking a pulse, and their legs turn heavy as if wading through a flooded infirmary. Every six seconds the guardians lean in together and whisper a diagnosis, and the wounds open on their own, glowing white or rotting black.",
  "rules": "Creatures you choose aren't affected. Other creatures' Speed is halved in the area. A creature makes a Wisdom save (DC 15) when the Emanation enters its space, or when it enters the Emanation or ends its turn there, but only once per turn. 3d8 Radiant (or Necrotic) on a fail, half on a success. +1d8 per slot level above 3.",
  "when": "Three or more enemies will be near you, and the fight will last more than two rounds.",
  "says": "Deploying staff. Former patients have agreed to one more shift. Overtime: unpaid. Staff, begin rounds. Visitors are not permitted on the ward.",
  "ideas": [
   "Walk into them. The Emanation entering an enemy's space triggers the save, so moving through a group hits everyone on your path.",
   "Their Speed is halved, so they struggle to get away from you and to reach the back line.",
   "Eldritch Mind gives you Advantage on Concentration saves. Pair it with Armor of Agathys and Dodge and you're very hard to shut down.",
   "It lasts 10 minutes, so you can cast it before the door and walk in already running."
  ],
  "numbers": [
   {
    "slot": "Level 3 (Cleric slot)",
    "value": "3d8 Radiant (WIS save DC 15, half on success), once per creature per turn",
    "average": "avg 13.5"
   }
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 3 Conjuration (Cleric)",
   "casting": "Action",
   "range": "Self",
   "components": "V, S, M (a prayer scroll)",
   "duration": "Concentration, up to 10 minutes",
   "text": [
    "Protective spirits flit around you in a 15-foot Emanation for the duration. If you are good or neutral, their spectral form appears angelic or fey (your choice). If you are evil, they appear fiendish. When you cast this spell, you can designate creatures to be unaffected by it. Any other creature’s Speed is halved in the Emanation, and whenever the Emanation enters a creature’s space and whenever a creature enters the Emanation or ends its turn there, the creature must make a Wisdom saving throw. On a failed save, the creature takes 3d8 Radiant damage (if you are good or neutral) or 3d8 Necrotic damage (if you are evil). On a successful save, the creature takes half as much damage. A creature makes this save only once per turn.",
    "**Using a Higher-Level Spell Slot.** The damage increases by 1d8 for each spell slot level above 3."
   ]
  },
  "castsAs": "Cleric spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Cleric L3",
   "text": "Cleric level 3 slot only (you have 2). Your pact slots are level 1, too low for this spell."
  }
 },
 {
  "name": "Mass Healing Word",
  "group": "Level 3",
  "cast": "Bonus Action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "60 ft",
  "effect": "Up to 6 heal 2d4+9 · avg 14 each",
  "tags": [
   "heal"
  ],
  "meta": "Level 3 · Life Domain (always prepared) · Bonus Action · 60 ft",
  "look": "Lazaret reads six names from the ledger in a flat, fast list, like a nurse calling a waiting room. Each name jerks its owner upright, as if yanked by a string.",
  "rules": "Up to six creatures you can see regain 2d4 + 4, +5 from Disciple of Life at level 3.",
  "when": "Two or more allies are down or nearly down. This is the comeback button.",
  "says": "Broadcasting to all patients. Cease all organ failure. End of broadcast.",
  "ideas": [
   "Keep one level 3 slot back for it in long fights.",
   "Use your action for Preserve Life on the same turn (see Code Blue in Combos)."
  ],
  "numbers": [
   {
    "slot": "Level 3 (Cleric slot), up to 6 creatures",
    "value": "2d4 + 4 (WIS) + 5 (Disciple of Life) each",
    "average": "avg 14 each"
   }
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 3 Abjuration (Bard, Cleric)",
   "casting": "Bonus Action",
   "range": "60 feet",
   "components": "V",
   "duration": "Instantaneous",
   "text": [
    "Up to six creatures of your choice that you can see within range regain Hit Points equal to 2d4 plus your spellcasting ability modifier.",
    "**Using a Higher-Level Spell Slot.** The healing increases by 1d4 for each spell slot level above 3."
   ]
  },
  "castsAs": "Cleric spell (Life Domain, always prepared): Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Cleric L3",
   "text": "Cleric level 3 slot only (you have 2). Your pact slots are level 1, too low for this spell."
  }
 },
 {
  "name": "Revivify",
  "group": "Level 3",
  "cast": "Action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "Touch",
  "effect": "Raise someone dead < 1 min (300 gp diamond)",
  "tags": [
   "heal"
  ],
  "meta": "Level 3 · Life Domain (always prepared) · Action · Touch · 300 gp diamond (consumed)",
  "look": "Lazaret crushes the diamond in his fist and presses the glittering dust into the chest. Lightning crawls across the body. The heart kicks once, twice, and the patient gasps like someone surfacing from deep water.",
  "rules": "A creature that died within the last minute returns with 1 HP. It doesn't work on death from old age.",
  "when": "Someone has died. You have 10 rounds.",
  "says": "Defibrillator not found. Using diamond. Resume atrial contraction. Resume. Thank you.",
  "ideas": [
   "Carry a diamond at all times. Without one, the spell can't be cast.",
   "If the fight is still going, kill or drive off the threat first. A 1 HP ally in melee won't stay up long.",
   "Once the diamond is used, buying a new one is the first stop in town."
  ],
  "numbersNote": "Revivify returns the creature with 1 HP. Whether Disciple of Life adds 2 + slot level to that is a DM call, because the text says the creature \"returns to life with 1 Hit Point\".",
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 3 Necromancy (Cleric, Druid, Paladin, Ranger)",
   "casting": "Action",
   "range": "Touch",
   "components": "V, S, M (a diamond worth 300+ GP, which the spell consumes)",
   "duration": "Instantaneous",
   "text": [
    "You touch a creature that has died within the last minute. That creature revives with 1 Hit Point. This spell can’t revive a creature that has died of old age, nor does it restore any missing body parts."
   ]
  },
  "castsAs": "Cleric spell (Life Domain, always prepared): Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Cleric L3",
   "text": "Cleric level 3 slot only (you have 2). Your pact slots are level 1, too low for this spell."
  }
 },
 {
  "name": "Animate Dead",
  "group": "Level 3",
  "cast": "1 minute",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "10 ft",
  "effect": "1 Skeleton or Zombie, 24 h control",
  "tags": [
   "utility"
  ],
  "meta": "Level 3 · Cleric · 1 minute · 10 ft · Instantaneous",
  "look": "For one full minute, Lazaret stitches, measures, and whispers. Then he opens the lantern. A thin grey thread drifts into the corpse's mouth. The fingers twitch first. Then the jaw clicks. Then it sits up, slowly, like someone waking on a cold morning, turns its face toward him, and waits for instructions.",
  "rules": "Turns a pile of bones or a corpse into a Skeleton or Zombie (one at level 3, two more per slot level above). You command it with a Bonus Action. Control lasts 24 hours, and recasting before then reasserts control over up to four.",
  "when": "Downtime and dungeon crawling. The 1-minute cast is too slow mid-fight.",
  "says": "The body has failed. The patient has not. Rebooting patient. Good morning, Gerald.",
  "ideas": [
   "Gerald, the pack mule: carries loot, the cart, the patients.",
   "Send the skeleton first down trapped corridors.",
   "A sentry at camp while the living sleep (Lazaret doesn't need to, but the others do).",
   "Recasting every 24 hours costs a level 3 slot. Decide each morning whether Gerald is worth it.",
   "Casting it takes 1 minute or longer, so you take the Magic action every turn and must keep Concentration while casting. It ends Spirit Guardians, Bless or Hex."
  ],
  "numbers": [
   {
    "slot": "Level 3 (Cleric slot)",
    "value": "1 new undead, or reassert control of up to 4",
    "average": "–"
   }
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 3 Necromancy (Cleric, Wizard)",
   "casting": "1 minute",
   "range": "10 feet",
   "components": "V, S, M (a drop of blood, a piece of flesh, and a pinch of bone dust)",
   "duration": "Instantaneous",
   "text": [
    "Choose a pile of bones or a corpse of a Medium or Small Humanoid within range. The target becomes an Undead creature: a Skeleton if you chose bones or a Zombie if you chose a corpse (see “Monsters” for the stat blocks). On each of your turns, you can take a Bonus Action to mentally command any creature you made with this spell if the creature is within 60 feet of you (if you control multiple creatures, you can command any of them at the same time, issuing the same command to each one). You decide what action the creature will take and where it will move on its next turn, or you can issue a general command, such as to guard a chamber or corridor. If you issue no commands, the creature takes the Dodge action and moves only to avoid harm. Once given an order, the creature continues to follow it until its task is complete. The creature is under your control for 24 hours, after which it stops obeying any command you’ve given it. To maintain control of the creature for another 24 hours, you must cast this spell on the creature again before the current 24-hour period ends. This use of the spell reasserts your control over up to four creatures you have animated with this spell rather than animating a new creature.",
    "**Using a Higher-Level Spell Slot.** You animate or reassert control over two additional Undead creatures for each spell slot level above 3. Each of the creatures must come from a different corpse or pile of bones."
   ]
  },
  "castsAs": "Cleric spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Cleric L3",
   "text": "Cleric level 3 slot only (you have 2). Your pact slots are level 1, too low for this spell."
  }
 },
 {
  "name": "Speak with Dead",
  "group": "Level 3",
  "cast": "Action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "10 ft",
  "effect": "A corpse answers 5 questions",
  "tags": [
   "utility"
  ],
  "meta": "Level 3 · Cleric · Action · 10 ft · 10 minutes",
  "look": "Lazaret places a brass funnel against the corpse's lips. Dust rises from the throat. The jaw moves out of time with the voice, which sounds like it is coming from very far below, through a great deal of earth.",
  "rules": "A corpse answers up to five questions. It knows only what it knew in life, and answers can be brief, cryptic or untruthful. It fails if the corpse was Undead when it died, has no mouth, or was the target of this spell in the past 10 days.",
  "when": "Murder scenes, enemy commanders, the last guard before the vault.",
  "says": "Five questions. Question one. Please answer clearly. You are being recorded.",
  "ideas": [
   "Plan the five questions with the party before casting.",
   "Use Comprehend Languages first if the corpse spoke a language you don't know. It lets you understand the answers, and you still need a shared language to ask.",
   "Use Gentle Repose on the body to keep its mouth intact for a later conversation."
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Level 3 Necromancy (Bard, Cleric, Wizard)",
   "casting": "Action",
   "range": "10 feet",
   "components": "V, S, M (burning incense)",
   "duration": "10 minutes",
   "text": [
    "You grant the semblance of life to a corpse of your choice within range, allowing it to answer questions you pose. The corpse must have a mouth, and this spell fails if the deceased creature was Undead when it died. The spell also fails if the corpse was the target of this spell within the past 10 days. Until the spell ends, you can ask the corpse up to five questions. The corpse knows only what it knew in life, including the languages it knew. Answers are usually brief, cryptic, or repetitive, and the corpse is under no compulsion to offer a truthful answer if you are antagonistic toward it or it recognizes you as an enemy. This spell doesn’t return the creature’s soul to its body, only its animating spirit. Thus, the corpse can’t learn new information, doesn’t comprehend anything that has happened since it died, and can’t speculate about future events."
   ]
  },
  "castsAs": "Cleric spell: Wisdom (save DC 15, attack +7)",
  "slots": {
   "tag": "Cleric L3",
   "text": "Cleric level 3 slot only (you have 2). Your pact slots are level 1, too low for this spell."
  }
 },
 {
  "name": "Divine Spark",
  "group": "Class features & rules (not spells)",
  "cast": "Magic action",
  "save": "CON save DC 15 (half) to harm",
  "conc": false,
  "ritual": false,
  "range": "30 ft",
  "effect": "Heal or harm another creature 1d8+4",
  "tags": [
   "heal",
   "damage"
  ],
  "meta": "Channel Divinity · Magic action · 30 ft",
  "look": "Lazaret opens his palm. A single spark leaps out of the lantern, white or black depending on what the patient's file says, and either knits the wound shut or burns it deeper.",
  "rules": "Roll 1d8 + 4. Either another creature (not you) regains that many hit points, or it makes a Constitution save (DC 15) and takes that much Radiant or Necrotic damage on a fail, half on a success. It becomes 2d8 at Cleric level 7.",
  "when": "You need a second heal on the same turn as Healing Word, or a bit of guaranteed damage.",
  "says": "Dispensing spark. Heal or harm. I will decide after reading your chart.",
  "ideas": [
   "Healing Word (bonus action, slot) on one ally plus Divine Spark (Magic action, not a spell) on another: two heals in one turn without breaking the slot rule.",
   "Damage a target with a high Armor Class. It's a Constitution save, so armour doesn't help.",
   "You can't target yourself: the feature says \"another creature\". To heal yourself, use Healing Word, Mass Healing Word, Cure Wounds or Preserve Life."
  ],
  "kind": "Channel Divinity",
  "numbers": [
   {
    "slot": "Channel Divinity (no slot, no Disciple of Life)",
    "value": "1d8 + 4 (WIS) heal, or damage (CON save DC 15, half)",
    "average": "avg 8.5"
   }
  ],
  "numbersNote": "Divine Spark and Preserve Life are not spells, so Disciple of Life (spells cast with a slot only) doesn't add to them.",
  "full": {
   "source": "SRD 5.2.1",
   "type": "Cleric level 2: Channel Divinity option",
   "text": [
    "As a Magic action, you point your Holy Symbol at another creature you can see within 30 feet of yourself and focus divine energy at it. Roll 1d8 and add your Wisdom modifier. You either restore Hit Points to the creature equal to that total or force the creature to make a Constitution saving throw. On a failed save, the creature takes Necrotic or Radiant damage (your choice) equal to that total. On a successful save, the creature takes half as much damage (round down).",
    "You roll an additional d8 when you reach Cleric levels 7 (2d8), 13 (3d8), and 18 (4d8).",
    "**Channel Divinity.** You can use this class’s Channel Divinity twice. You regain one of its expended uses when you finish a Short Rest, and you regain all expended uses when you finish a Long Rest. You gain additional uses when you reach certain Cleric levels, as shown in the Channel Divinity column of the Cleric Features table. If a Channel Divinity effect requires a saving throw, the DC equals the spell save DC from this class’s Spellcasting feature."
   ]
  },
  "slots": {
   "tag": "Channel Divinity",
   "text": "No spell slot: spends 1 Channel Divinity use (2 per Long Rest, 1 back on a Short Rest)."
  }
 },
 {
  "name": "Turn Undead",
  "group": "Class features & rules (not spells)",
  "cast": "Magic action",
  "save": "WIS save DC 15",
  "conc": false,
  "ritual": false,
  "range": "30 ft",
  "effect": "Undead Frightened & Incapacitated, 1 min",
  "tags": [
   "control"
  ],
  "meta": "Channel Divinity · Magic action · 30 ft · 1 minute",
  "look": "Lazaret raises the lantern high. The light that pours out is the cold, flat white of an examination room, and every undead creature in reach suddenly feels like a patient who has wandered out of bed.",
  "rules": "Each Undead of your choice within 30 ft makes a Wisdom save (DC 15). On a fail it has the Frightened and Incapacitated conditions for 1 minute and tries to move away from you. **The effect ends early on a creature if it takes any damage.**",
  "when": "There are more undead than you want to fight at once.",
  "says": "Unauthorised ambulatory remains. Return to storage. Now.",
  "ideas": [
   "Take the minions out of the fight, then focus the necromancer or the big one.",
   "Turned undead flee. Turn them out of a doorway, then close it (Thaumaturgy can slam it).",
   "Watch out: Spirit Guardians, area spells and your allies' attacks end the Turn on a creature they damage."
  ],
  "kind": "Channel Divinity",
  "full": {
   "source": "SRD 5.2.1",
   "type": "Cleric level 2: Channel Divinity option",
   "text": [
    "As a Magic action, you present your Holy Symbol and censure Undead creatures. Each Undead of your choice within 30 feet of you must make a Wisdom saving throw. If the creature fails its save, it has the Frightened and Incapacitated conditions for 1 minute. For that duration, it tries to move as far from you as it can on its turns. This effect ends early on the creature if it takes any damage, if you have the Incapacitated condition, or if you die.",
    "**Channel Divinity.** You can use this class’s Channel Divinity twice. You regain one of its expended uses when you finish a Short Rest, and you regain all expended uses when you finish a Long Rest. You gain additional uses when you reach certain Cleric levels, as shown in the Channel Divinity column of the Cleric Features table. If a Channel Divinity effect requires a saving throw, the DC equals the spell save DC from this class’s Spellcasting feature."
   ]
  },
  "slots": {
   "tag": "Channel Divinity",
   "text": "No spell slot: spends 1 Channel Divinity use (2 per Long Rest, 1 back on a Short Rest)."
  }
 },
 {
  "name": "Sear Undead",
  "group": "Class features & rules (not spells)",
  "cast": "Magic action",
  "save": "WIS save DC 15 (part of Turn Undead)",
  "conc": false,
  "ritual": false,
  "range": "30 ft",
  "effect": "4d8 Radiant to turned undead",
  "tags": [
   "damage"
  ],
  "meta": "Cleric 5 · part of Turn Undead",
  "look": "The examination light sharpens into a surgical lamp. Undead that fail to flee begin to smoke, then crackle, then burn from the inside out, still trying to obey.",
  "rules": "When you use Turn Undead, roll **4d8** (one d8 per point of Wisdom modifier). Each Undead that fails its save takes that much Radiant damage. **This damage doesn't end the Turn effect.**",
  "when": "",
  "says": "Your warranty has expired. Incinerating.",
  "ideas": [
   "Every failed save takes about 18 damage and is still out of the fight. Against a horde of zombies and skeletons, that alone can finish many of them."
  ],
  "kind": "Channel Divinity",
  "numbers": [
   {
    "slot": "With Turn Undead",
    "value": "4d8 Radiant (one d8 per point of WIS modifier) to each undead that fails",
    "average": "avg 18"
   }
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Cleric level 5 feature",
   "text": [
    "Whenever you use Turn Undead, you can roll a number of d8s equal to your Wisdom modifier (minimum of 1d8) and add the rolls together. Each Undead that fails its saving throw against that use of Turn Undead takes Radiant damage equal to the roll’s total. This damage doesn’t end the turn effect."
   ]
  },
  "slots": {
   "tag": "Channel Divinity",
   "text": "No spell slot: spends 1 Channel Divinity use (2 per Long Rest, 1 back on a Short Rest)."
  }
 },
 {
  "name": "Preserve Life",
  "group": "Class features & rules (not spells)",
  "cast": "Magic action",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "30 ft",
  "effect": "25 HP split among Bloodied",
  "tags": [
   "heal"
  ],
  "meta": "Channel Divinity (Life Domain) · Magic action · 30 ft",
  "look": "Lazaret tears a blank page from the ledger. It splits into ribbons of light that wrap the wounded like bandages, each ribbon carrying a carefully measured dose.",
  "rules": "Restore up to **25** hit points, divided as you choose among Bloodied creatures (at or below half HP) within 30 ft, yourself included. It can't raise anyone above half their maximum HP.",
  "when": "Three or more people are Bloodied, especially ones at 0 HP.",
  "says": "Distributing twenty-five health. Portions are based on need. Not on volume of screaming.",
  "ideas": [
   "Pair it with Mass Healing Word on the same turn (Code Blue). Preserve Life tops everyone up to about half, and Mass Healing Word adds about 14 each on top."
  ],
  "kind": "Channel Divinity",
  "numbers": [
   {
    "slot": "Channel Divinity (no slot, no Disciple of Life)",
    "value": "25 HP (5 × Cleric level) split among Bloodied, max half their HP",
    "average": "–"
   }
  ],
  "full": {
   "source": "SRD 5.2.1",
   "type": "Life Domain level 3 feature (Channel Divinity)",
   "text": [
    "As a Magic action, you present your Holy Symbol and expend a use of your Channel Divinity to evoke healing energy that can restore a number of Hit Points equal to five times your Cleric level. Choose Bloodied creatures within 30 feet of yourself (which can include you), and divide those Hit Points among them. This feature can restore a creature to no more than half its Hit Point maximum."
   ]
  },
  "slots": {
   "tag": "Channel Divinity",
   "text": "No spell slot: spends 1 Channel Divinity use (2 per Long Rest, 1 back on a Short Rest)."
  }
 },
 {
  "name": "Magical Cunning",
  "group": "Class features & rules (not spells)",
  "cast": "1 minute",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "Self",
  "effect": "Regain 1 pact slot (1/Long Rest)",
  "tags": [
   "utility"
  ],
  "meta": "Warlock 2 · 1-minute rite · once per Long Rest",
  "look": "Lazaret kneels with the Book of Shadows open on the floor. For one minute every voice in the lantern talks at once, and he answers them one by one, politely, until something clicks back into place.",
  "rules": "Regain expended Pact Magic slots up to half your maximum, rounded up. That's **1 pact slot**.",
  "when": "After a fight, when there's no time for a Short Rest. One minute is enough to get Armor of Agathys back for the next door.",
  "says": "Recharging. One minute. Do not unplug me. The Choir is negotiating.",
  "ideas": [],
  "kind": "Warlock feature",
  "full": {
   "source": "SRD 5.2.1",
   "type": "Warlock level 2 feature",
   "text": [
    "You can perform an esoteric rite for 1 minute. At the end of it, you regain expended Pact Magic spell slots but no more than a number equal to half your maximum (round up). Once you use this feature, you can’t do so again until you finish a Long Rest."
   ]
  }
 },
 {
  "name": "Eldritch Mind",
  "group": "Class features & rules (not spells)",
  "cast": "Passive",
  "save": "",
  "conc": false,
  "ritual": false,
  "range": "Self",
  "effect": "Advantage on Concentration saves",
  "tags": [
   "buff"
  ],
  "meta": "Warlock invocation · passive",
  "look": "",
  "rules": "You have **Advantage on Constitution saves to keep Concentration**. Together with Constitution 16 (+3), your Spirit Guardians, Bless or Hex will rarely drop.",
  "when": "",
  "says": "",
  "ideas": [],
  "kind": "Invocation",
  "full": {
   "source": "SRD 5.2.1",
   "type": "Eldritch Invocation",
   "text": [
    "You have Advantage on Constitution saving throws that you make to maintain Concentration."
   ]
  }
 },
 {
  "group": "Class features & rules (not spells)",
  "conc": false,
  "ritual": false,
  "save": "",
  "range": "Self",
  "tags": [
   "utility"
  ],
  "ideas": [
   "Pact slots can also cast your Cleric spells (see the slot rules on the Rules tab), so a pact slot is a free level 1 Healing Word, Bless or Guiding Bolt every Short Rest.",
   "Whenever you gain a Warlock level, you can swap one prepared Warlock spell for another.",
   "A Book of Shadows or an Arcane Focus works as your Warlock spellcasting focus."
  ],
  "name": "Pact Magic",
  "kind": "Warlock feature",
  "cast": "Passive",
  "effect": "2 level 1 slots (Short Rest), 2 cantrips, 3 prepared spells, Charisma",
  "meta": "Warlock level 1 feature",
  "rules": "Your Warlock spellcasting. At Warlock 2 you have 2 Warlock cantrips (Eldritch Blast, Friends), 3 prepared Warlock spells (Armor of Agathys, Hex, Hellish Rebuke) and 2 spell slots, all level 1, which come back on a Short or Long Rest. Warlock spells use Charisma: save DC 12, attack +4.",
  "when": "Every Short Rest: your pact slots refill, so spend them freely before one.",
  "full": {
   "source": "SRD 5.2.1",
   "type": "Warlock level 1 feature",
   "text": [
    "Through occult ceremony, you have formed a pact with a mysterious entity to gain magical powers. The entity is a voice in the shadows—its identity unclear—but its boon to you is concrete: the ability to cast spells. See “Spells” for the rules on spellcasting. The information below details how you use those rules with Warlock spells, which appear in the Warlock spell list later in the class’s description.",
    "**Cantrips.** You know two Warlock cantrips of your choice. Eldritch Blast and Prestidigitation are recommended. Whenever you gain a Warlock level, you can replace one of your cantrips from this feature with another Warlock cantrip of your choice.",
    "When you reach Warlock levels 4 and 10, you learn another Warlock cantrip of your choice, as shown in the Cantrips column of the Warlock Features table.",
    "**Spell Slots.** The Warlock Features table shows how many spell slots you have to cast your Warlock spells of levels 1–5. The table also shows the level of those slots, all of which are the same level. You regain all expended Pact Magic spell slots when you finish a Short or Long Rest.",
    "For example, when you’re a level 5 Warlock, you have two level 3 spell slots. To cast the level 1 spell Charm Person, you must spend one of those slots, and you cast it as a level 3 spell.",
    "**Prepared Spells of Level 1+.** You prepare the list of level 1+ spells that are available for you to cast with this feature. To start, choose two level 1 Warlock spells. Charm Person and Hex are recommended.",
    "The number of spells on your list increases as you gain Warlock levels, as shown in the Prepared Spells column of the Warlock Features table. Whenever that number increases, choose additional Warlock spells until the number of spells on your list matches the number in the table. The chosen spells must be of a level no higher than what’s shown in the table’s Slot Level column for your level. When you reach level 6, for example, you learn a new Warlock spell, which can be of levels 1–3.",
    "If another Warlock feature gives you spells that you always have prepared, those spells don’t count against the number of spells you can prepare with this feature, but those spells otherwise count as Warlock spells for you.",
    "**Changing Your Prepared Spells.** Whenever you gain a Warlock level, you can replace one spell on your list with another Warlock spell of an eligible level.",
    "**Spellcasting Ability.** Charisma is the spellcasting ability for your Warlock spells.",
    "**Spellcasting Focus.** You can use an Arcane Focus as a Spellcasting Focus for your Warlock spells."
   ]
  }
 },
 {
  "group": "Class features & rules (not spells)",
  "conc": false,
  "ritual": false,
  "save": "",
  "range": "Self",
  "tags": [
   "utility"
  ],
  "ideas": [
   "Eldritch Mind is the one that keeps Spirit Guardians up (Advantage on Concentration saves).",
   "Agonizing Blast only adds +1 because your Charisma is 13. It adds 2 damage per turn when both beams hit."
  ],
  "name": "Eldritch Invocations",
  "kind": "Warlock feature",
  "cast": "Passive",
  "effect": "3 invocations: Pact of the Tome, Agonizing Blast, Eldritch Mind",
  "meta": "Warlock level 1 feature (3 invocations at Warlock 2)",
  "rules": "You get 3 invocations at Warlock 2. Lazaret has Pact of the Tome, Agonizing Blast and Eldritch Mind. Whenever you gain a Warlock level, you can swap one for another you qualify for.",
  "when": "At level-up: check whether a different invocation suits the party better.",
  "full": {
   "source": "SRD 5.2.1",
   "type": "Warlock level 1 feature",
   "text": [
    "You have unearthed Eldritch Invocations, pieces of forbidden knowledge that imbue you with an abiding magical ability or other lessons. You gain one invocation of your choice, such as Pact of the Tome. Invocations are described in the “Eldritch Invocation Options” section later in this class’s description.",
    "**Prerequisites.** If an invocation has a prerequisite, you must meet it to learn that invocation. For example, if an invocation requires you to be a level 5+ Warlock, you can select the invocation once you reach Warlock level 5.",
    "**Replacing and Gaining Invocations.** Whenever you gain a Warlock level, you can replace one of your invocations with another one for which you qualify. You can’t replace an invocation if it’s a prerequisite for another invocation that you have.",
    "When you gain certain Warlock levels, you gain more invocations of your choice, as shown in the Invocations column of the Warlock Features table. You can’t pick the same invocation more than once unless its description says otherwise."
   ]
  }
 },
 {
  "group": "Class features & rules (not spells)",
  "conc": false,
  "ritual": false,
  "save": "",
  "range": "Self",
  "tags": [
   "utility"
  ],
  "ideas": [
   "The spells are chosen \"when the book appears\", and a new book can be conjured at the end of any Short or Long Rest. Read literally, that lets you swap the book's spells on a rest. Confirm with your DM.",
   "The rituals can come from any class's list but must be level 1 Ritual spells you don't already have prepared. In the SRD: Alarm, Comprehend Languages, Detect Poison and Disease, Floating Disk, Identify, Illusory Script, Purify Food and Drink, Speak with Animals, Unseen Servant. Not Detect Magic or Find Familiar, which you already have prepared.",
   "Unseen Servant (a ritual) is a free invisible orderly to fetch, carry and clean for the clinic.",
   "Don't lose the book: its spells are only prepared while it's on your person."
  ],
  "name": "Pact of the Tome",
  "kind": "Invocation",
  "cast": "Passive",
  "effect": "Book of Shadows: 3 cantrips + 2 level 1 rituals, as Warlock spells",
  "meta": "Eldritch Invocation",
  "rules": "At the end of a Short or Long Rest you conjure a Book of Shadows. While it is on you, its 3 cantrips and 2 level 1 Ritual spells are prepared and count as Warlock spells (Charisma). Lazaret's book: Prestidigitation, Mending, Message, plus Identify and Comprehend Languages. The book is also a spellcasting focus.",
  "when": "Out of combat: the two rituals cost no slot when cast as Rituals.",
  "full": {
   "source": "SRD 5.2.1",
   "type": "Eldritch Invocation",
   "text": [
    "Stitching together strands of shadow, you conjure forth a book in your hand at the end of a Short or Long Rest. This Book of Shadows (you determine its appearance) contains eldritch magic that only you can access, granting you the benefits below. The book disappears if you conjure another book with this feature or if you die.",
    "**Cantrips and Rituals.** When the book appears, choose three cantrips, and choose two level 1 spells that have the Ritual tag. The spells can be from any class’s spell list, and they must be spells you don’t already have prepared. While the book is on your person, you have the chosen spells prepared, and they function as Warlock spells for you.",
    "**Spellcasting Focus.** You can use the book as a Spellcasting Focus."
   ]
  }
 },
 {
  "group": "Class features & rules (not spells)",
  "conc": false,
  "ritual": false,
  "save": "",
  "range": "Self",
  "tags": [
   "damage"
  ],
  "ideas": [
   "It's already included in the Eldritch Blast numbers on this page.",
   "If your Charisma ever rises, this grows with it. Wisdom doesn't affect it."
  ],
  "name": "Agonizing Blast",
  "kind": "Invocation",
  "cast": "Passive",
  "effect": "+1 (Charisma) to each Eldritch Blast beam",
  "meta": "Eldritch Invocation · Prerequisite: Level 2+ Warlock, a Warlock cantrip that deals damage",
  "rules": "Chosen cantrip: Eldritch Blast. Add your Charisma modifier (+1) to its damage rolls, so each beam deals 1d10 + 1.",
  "when": "Every Eldritch Blast.",
  "full": {
   "source": "SRD 5.2.1",
   "type": "Eldritch Invocation · Prerequisite: Level 2+ Warlock, a Warlock Cantrip That Deals Damage",
   "text": [
    "Choose one of your known Warlock cantrips that deals damage. You can add your Charisma modifier to that spell’s damage rolls.",
    "**Repeatable.** You can gain this invocation more than once. Each time you do so, choose a different eligible cantrip."
   ]
  }
 },
 {
  "group": "Class features & rules (not spells)",
  "conc": false,
  "ritual": false,
  "save": "",
  "range": "Self",
  "tags": [
   "utility"
  ],
  "ideas": [
   "Because Find Familiar is always prepared, you can cast it as a Ritual (1 hour + 10 minutes) whenever the free cast is used up."
  ],
  "name": "Magic Initiate",
  "kind": "Feat (Sage background)",
  "cast": "Passive",
  "effect": "Minor Illusion, Mage Hand, Find Familiar (free 1/Long Rest), Wisdom",
  "meta": "Origin feat · Wizard list · Wisdom",
  "rules": "From the Sage background. Lazaret chose the Wizard list and Wisdom: the cantrips Minor Illusion and Mage Hand, and Find Familiar, which is always prepared and can be cast once per Long Rest without a slot (or with any slot). These spells use Wisdom: DC 15, +7.",
  "when": "Find Familiar: use the free cast first, then cast it as a Ritual so it costs no slot.",
  "full": {
   "source": "SRD 5.2.1",
   "type": "Origin Feat",
   "text": [
    "You gain the following benefits.",
    "**Two Cantrips.** You learn two cantrips of your choice from the Cleric, Druid, or Wizard spell list. Intelligence, Wisdom, or Charisma is your spellcasting ability for this feat’s spells (choose when you select this feat).",
    "**Level 1 Spell.** Choose a level 1 spell from the same list you selected for this feat’s cantrips. You always have that spell prepared. You can cast it once without a spell slot, and you regain the ability to cast it in that way when you finish a Long Rest. You can also cast the spell using any spell slots you have.",
    "**Spell Change.** Whenever you gain a new level, you can replace one of the spells you chose for this feat with a different spell of the same level from the chosen spell list.",
    "**Repeatable.** You can take this feat more than once, but you must choose a different spell list each time."
   ]
  }
 },
 {
  "group": "Class features & rules (not spells)",
  "conc": false,
  "ritual": true,
  "save": "",
  "range": "Self",
  "tags": [
   "utility"
  ],
  "ideas": [
   "A Ritual takes 10 minutes or more to cast, and the long-casting rule means you must keep Concentration the whole time. Ritual casting ends Spirit Guardians, Bless or Hex.",
   "Gentle Repose as a Ritual is too slow to save a body mid-fight, but fine afterwards: the corpse doesn't rot while you cast.",
   "Identify still needs its 100 gp pearl as a Ritual (it isn't consumed). Gentle Repose still uses up 2 copper pieces.",
   "Cast Detect Magic as a Ritual before entering a room. Its 10-minute duration starts when the ritual finishes."
  ],
  "name": "Ritual casting",
  "kind": "Rule",
  "cast": "Passive",
  "effect": "+10 minutes, no slot: Detect Magic, Find Familiar, Identify, Comprehend Languages, Gentle Repose",
  "meta": "Spellcasting rule",
  "rules": "A prepared spell with the Ritual tag can be cast as a Ritual: it takes 10 minutes longer and costs no spell slot, but can't be upcast. Lazaret's rituals: Detect Magic and Gentle Repose (Cleric), Find Familiar (Magic Initiate), Identify and Comprehend Languages (Book of Shadows). Speak with Dead, Animate Dead and Revivify are not rituals.",
  "when": "Any time you have 10 spare minutes and the spell doesn't need to be upcast.",
  "full": {
   "source": "SRD 5.2.1",
   "type": "Rules Glossary: Ritual · Spells: Casting without Slots",
   "text": [
    "If you have a spell prepared that has the Ritual tag, you can cast that spell as a Ritual. The Ritual version of a spell takes 10 minutes longer to cast than normal. It also doesn’t expend a spell slot, which means the ritual version of a spell can’t be cast at a higher level. See also “Spells.”",
    "**Rituals.** Certain spells have the Ritual tag in the Casting Time entry. Such a spell can be cast following the normal rules for spellcasting, or it can be cast as a Ritual. The Ritual version of a spell takes 10 minutes longer to cast than normal, but it doesn’t expend a spell slot. To cast a spell as a Ritual, a spellcaster must have it prepared."
   ]
  }
 }
];
