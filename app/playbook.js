// Edit freely (also from the GitHub app). Plain text inside the quotes; keep the commas.
// Markdown text. Tables use | pipes |. Headings start with #.
window.PLAYBOOK = {
  turn: String.raw`# Your turn

## The four rules that shape every turn

1. **One action, one Bonus Action, one spell slot.** Each turn you get one **action** and one **Bonus Action**. A spell with a casting time of "Action" uses your action (the *Magic action*). A spell with a casting time of "Bonus Action" (Healing Word, Hex, Sanctuary) uses your **Bonus Action**, not your action. On top of that, you can spend only **one spell slot** per turn (2024 rule).
   - **Allowed:** Healing Word (Bonus Action, 1 slot) + **Divine Spark**, **Turn Undead** or **Preserve Life** (Magic action, *not a spell*, no slot) or a **cantrip** (action, no slot). That's one slot in total.
   - **Not allowed:** Healing Word (Bonus Action, slot) + Guiding Bolt (action, slot). That's two slots.
   - Reactions on other creatures' turns (Hellish Rebuke) are separate.
2. **One Concentration spell at a time.** Spirit Guardians, Bless, Hex, Guidance, Friends and Detect Magic all use Concentration. Casting a new one ends the old one.
3. **Any slot casts any of your spells.** Pact slots can cast Cleric spells, and Cleric slots can cast Warlock spells. A level 3 Cleric slot makes Armor of Agathys 15/15.
4. **Pact slots come back on a Short Rest; Cleric slots don't.** Spend pact slots first, on Hex, Armor of Agathys, Healing Word or Hellish Rebuke.

## Warlock slot or Cleric slot?

| | Pact (Warlock) slots | Cleric slots |
|---|---|---|
| How many | 2 | 4 × level 1, 3 × level 2, 2 × level 3 |
| Slot level | **always level 1** (Warlock 2) | level 1, 2 or 3 |
| Comes back | **Short or Long Rest** | Long Rest only |
| Can cast | any level 1 spell you have, Cleric or Warlock | any spell you have, Cleric or Warlock, up to level 3 |

**What the slot does *not* change: your ability score, save DC and attack bonus.** These depend on the class you prepared the spell from, not on the slot. From the SRD 5.2.1 multiclassing rules:

> "Each spell you prepare is associated with one of your classes, and you use the spellcasting ability of that class when you cast the spell."

> "You can use the spell slots you gain from Pact Magic to cast spells you have prepared from classes with the Spellcasting feature, and you can use the spell slots you gain from the Spellcasting feature to cast Warlock spells you have prepared."

| Spell comes from | Ability | Save DC | Attack |
|---|---|---|---|
| Cleric (incl. Life Domain), Magic Initiate | Wisdom | 15 | +7 |
| Warlock (incl. Book of Shadows) | Charisma | 12 | +4 |

So **Healing Word from a pact slot** still adds your Wisdom (+4) and Disciple of Life (+3, because a pact slot is a spell slot). **Hellish Rebuke from a Cleric level 3 slot** does 4d10, but its save DC is still 12, because it's a Warlock spell.

**Rule of thumb:** for a level 1 spell, a pact slot and a level 1 Cleric slot give exactly the same result, so use the pact slot (it comes back on a Short Rest). Spend Cleric level 2–3 slots only to upcast, or on level 2–3 spells, which pact slots can't cast.

## Which Concentration spell?

| Situation | Concentrate on |
|---|---|
| 3+ enemies will be near you | **Spirit Guardians** |
| Party has several attackers, or big saves are coming | **Bless** |
| One target, long fight, you're at range | **Hex** + Eldritch Blast |
| Out of combat | Guidance, Detect Magic, Friends, Hex (to give an ability Disadvantage) |

## Slot budget for a normal adventuring day

- **Level 3 (2):** one for Spirit Guardians, one held back for Mass Healing Word or Revivify.
- **Level 2 (3):** Aid in the morning, Lesser Restoration when needed, an upcast Healing Word or Armor of Agathys.
- **Level 1 (4):** Bless, Guiding Bolt, Sanctuary, Cure Wounds.
- **Pact (2, back on Short Rest):** Armor of Agathys before a fight, Healing Word, Hex. Magical Cunning gets one back without resting.
- **Free:** Find Familiar once per Long Rest, and all rituals (Detect Magic, Identify, Comprehend Languages, Gentle Repose).

## Filling your Bonus Action

Plan the turn **from the Bonus Action first**. If your action spends a slot, your Bonus Action can't (one slot per turn).

| Bonus Action | Slot? | Use it when |
|---|---|---|
| **Command your undead** (Animate Dead) | **No** | Every turn you have undead within 60 ft |
| **Move Hex** to a new target | **No** | The hexed creature dropped to 0 HP |
| Healing Word | L1+ (pact OK) | Someone is down or about to drop |
| Mass Healing Word | L3 | Several allies hurt |
| Hex | L1 (pact) | Start of a fight (Concentration, so no Spirit Guardians) |
| Armor of Agathys | L1 (pact) | Before the fight (it lasts 1 hour) |
| Sanctuary | L1+ | Protect a downed or fragile ally |
| Lesser Restoration | L2 | Poisoned, Blinded, Deafened or Paralyzed |

**Turn plans that use both action and Bonus Action:**

- **Plan A (best):** morning Animate Dead. Before the fight, Armor of Agathys (pact). Round 1: **Spirit Guardians** (action) + **command undead** (BA, free). Round 2+: **Toll the Dead** (or Preserve Life / Divine Spark) + **command undead**, or Healing Word (pact) if someone drops.
- **Plan B (no undead):** Round 1: **Hex** (BA, pact) + **Eldritch Blast**. Later: Eldritch Blast, and **move Hex** (BA, free) when the target dies. Weaker: +4 to hit, and no Spirit Guardians.
- **Healing turn:** **Healing Word / Mass Healing Word** (BA) + **Preserve Life, Divine Spark or a cantrip** (action). Never Healing Word + Cure Wounds (two slots).

## Max healing: you + one ally

| Turn | Healing (average) |
|---|---|
| **Preserve Life** (action, Channel Divinity) + **Mass Healing Word L3** (BA) | 25 split + 14 each = **about 53** (both must be Bloodied; Preserve Life caps at half max HP, 29 for you) |
| Preserve Life + Healing Word with a **pact slot** | 25 + 12 = **about 37**, saves your L3 slots |
| Not Bloodied: **Healing Word L3** on yourself (BA) + **Divine Spark** on the ally (action) | 24 + 8.5 (Divine Spark can't target you) |
| One creature only: **Cure Wounds L3** (action) | **about 36** |
| Before the fight: **Aid L3** | +10 max and current HP to 3 creatures |

Channel Divinity: 2 uses, **one** comes back on a Short Rest, all on a Long Rest. Preserve Life, Divine Spark and Turn Undead share these uses.

**Spell to consider:** **Prayer of Healing** (Cleric L2, 10 minutes): up to 5 creatures regain 2d8 + 4 (Disciple of Life), about 13 each, and gain the benefits of a Short Rest, once per Long Rest each. Swapping it in means dropping one of your 9 Cleric picks (Inflict Wounds is the likely one). Not decided yet.

## Next level: Warlock 3 (planned)

Official multiclassing rules (SRD 5.2.1):

- You get the features of the class level you take. **Warlock 3 = your patron (subclass).**
- Pact slots come from the Warlock table only: **2 × level 2 slots** at Warlock 3, back on a Short Rest. They can cast your Cleric spells too (Aid, Lesser Restoration, upcast Healing Word at 4d4 + 4 + 4, about 18).
- Prepared Warlock spells go from 3 to **4**, of level 1–2. Invocations (3) and cantrips (2) stay the same.
- Warlock levels **don't** add to Cleric slots: those stay 4/3/2.
- Each spell uses its own class's ability: Cleric spells WIS (DC 15), Warlock spells CHA (DC 12).
- Proficiency Bonus and cantrip damage follow your **total** level (+3 at level 8).
- Warlock HP: d8 Hit Die, 5 + CON per level. Keep **Charisma at 13 or higher**, or you no longer qualify.
- Delayed until later: **Cleric 6** (Blessed Healer, a 3rd Channel Divinity use, a 3rd level 3 slot).

**Patron choice (not decided):** the 2024 PHB has Archfey, Celestial, Fiend and Great Old One. Only the **Fiend** is in the SRD: Dark One's Blessing (4 Temporary HP when you, or someone within 10 ft of you, drops an enemy to 0) plus Burning Hands, Command, Scorching Ray and Suggestion always prepared. **Celestial** (PHB only) adds Healing Light, a Bonus Action heal without a slot. Check its exact text in the PHB or D&D Beyond before choosing.

## What not to do

- Don't swing the mace. Strength 8 gives it a −1 to hit and damage. Use Toll the Dead.
- Don't use Eldritch Blast on high-AC targets. It's only +4 to hit, so use Toll the Dead (a save) instead.
- Don't put Spirit Guardians damage on undead you just turned. Damage ends Turn Undead.
- Don't cast Sanctuary on yourself if you plan to cast anything next turn.
`,
  combos: String.raw`# Combos

Every combo follows the 2024 rules: only one spell slot per turn, and one Concentration spell at a time. **BA** = bonus action.

## 1. The Ward Round (signature)

*Cost: 1 pact slot + 1 level 3 slot · Concentration: Spirit Guardians*

| When | Action | Bonus action | Move |
|---|---|---|---|
| Before the door | | Armor of Agathys (pact slot) | |
| Round 1 | **Spirit Guardians** | | Walk into the enemy group |
| Round 2+ | Toll the Dead on the most wounded | | Keep enemies in the 15 ft |

**Why it works.** Spirit Guardians triggers a save when the Emanation **enters a creature's space**, so walking through a group hits each of them. Their Speed is halved, and anyone who hits you in melee takes 5 Cold. Eldritch Mind gives you Advantage on Concentration saves.

## 2. Cold Reception (bodyguard)

*Cost: 2 level 3 slots (your whole level 3 budget) · Concentration: Spirit Guardians*

Armor of Agathys **at level 3** (15 Temp HP, 15 Cold per melee hit), then Spirit Guardians, then **Dodge** every turn. Enemies attack you with Disadvantage, take 15 Cold when they hit, and take the Spirit Guardians save every turn they stay near you. Use it when the party needs you to hold a doorway or a bridge.

## 3. Return to Sender

*Cost: 1-2 pact slots*

With Armor of Agathys up, when a melee attacker hits you, use **Hellish Rebuke** (reaction, pact slot). The attacker takes 5 Cold and 2d10 Fire on a failed Dexterity save. Your Warlock DC is only 12, so use it on clumsy brutes.

## 4. The Billing Department (single target)

*Cost: 1 pact slot · Concentration: Hex*

| When | Action | Bonus action |
|---|---|---|
| Round 1 | Eldritch Blast (cantrip, allowed) | **Hex** (pact slot) |
| Round 2+ | Eldritch Blast: 2 × (1d10 + 1 + 1d6) | (move Hex when the target drops) |

Use it against a single target at range with **low AC** (+4 to hit). Against armoured targets, Toll the Dead is better, and Hex doesn't add to it.

## 5. Mark for Surgery (team)

*Cost: 1 level 1 slot*

Cast **Guiding Bolt** right before your hardest-hitting ally's turn. 4d6 Radiant, and their next attack has **Advantage**. Agree on the order out loud: "Marking incision site. Everyone. Cut here."

## 6. Triage

*Cost: 1 pact slot + 1 Channel Divinity*

| Bonus Action | Action (Magic action) | Slots spent |
|---|---|---|
| **Healing Word** (pact slot) on the ally at 0 HP | **Divine Spark** (Channel Divinity, not a spell) to heal a second ally, or to hit an enemy for 1d8 + 4 | 1 |

Healing Word uses your Bonus Action and Divine Spark uses your action, so you heal twice in one turn while spending only one slot.

## 7. Code Blue (party collapsing)

*Cost: 1 level 3 slot + 1 Channel Divinity*

**Preserve Life** (action) spreads 25 HP among the Bloodied, then **Mass Healing Word** (BA, level 3) heals up to six for 2d4 + 4 + 5 each. That's about 25 + 6 × 14 HP in one turn. Only one slot is spent, so it's legal.

## 8. Grave Shift (undead horde)

*Cost: 1 Channel Divinity*

**Turn Undead** with **Sear Undead**: every undead that fails takes 4d8 Radiant and is still turned. Then focus whatever didn't fail. Don't hit the turned ones with Spirit Guardians unless you want them back: damage ends the Turn (Sear damage doesn't).

## 9. House Call (familiar)

*Cost: 1 slot · uses the familiar's Reaction*

Send the raven up to 100 ft away. Cast **Inflict Wounds** or **Cure Wounds**, and the familiar delivers the touch. You heal the fighter on the far side of the room, or put 4d10 Necrotic (level 3) into an enemy, without leaving the back line.

## 10. Do Not Disturb

*Cost: 1 slot*

An ally is at 0 HP and enemies keep hitting the body. **Sanctuary** (BA) on them makes attackers pass a Wisdom save (DC 15) or pick someone else, and **Spare the Dying** (action, cantrip, 30 ft) stops the death saves. Next turn, Healing Word them back up.

## 11. Morning Rounds (start of day)

*Cost: 1 level 2 or 3 slot*

**Aid** on three people (including yourself): +5 max and current HP for 8 hours, or +10 at level 3. Recast **Find Familiar** if needed (free once per Long Rest). Check **Animate Dead**: recasting keeps Gerald under control for another 24 hours.

## 12. Hex the Liar (interrogation)

*Cost: 1 pact slot · Concentration: Hex*

**Hex** the suspect and pick **Charisma**: their Deception checks have Disadvantage against your Insight. Add **Thaumaturgy** (booming voice, altered eyes) for the mood. If they died before talking: **Gentle Repose**, then **Speak with Dead**.

## 13. Quiet Ward (sneaking)

*Cost: 1 pact slot · Concentration: Hex*

**Hex** the guard and pick **Wisdom**, so its Perception checks have Disadvantage. Then **Minor Illusion** (a sound) somewhere else to pull its attention away. Guidance won't work here, because you're already concentrating on Hex.

## 14. Gerald Goes First (dungeon crawling)

*Cost: Animate Dead, already running*

Send the skeleton or zombie first down suspicious corridors. Use **Mage Hand** for levers and chests within 30 ft, and **Detect Magic** (ritual) on anything that glows.

## 15. The Night Shift (undead army)

*Cost: level 3 slots every day (see the Undead army section on Rules & situations) · Concentration: free*

| When | Action | Bonus action | Notes |
|---|---|---|---|
| Before the fight | | | Skeletons out front with shortbows, zombies next to you |
| Round 1 | **Spirit Guardians** | **Command all undead**: "attack whoever I attack" | One Bonus Action gives every undead the same order |
| Round 2+ | Toll the Dead | (no new order needed) | They keep following the last order until the task is done |

**Why it works.** Animate Dead needs no Concentration, so your undead and Spirit Guardians run together. You choose which creatures Spirit Guardians ignores, so it doesn't hurt your own undead. The skeletons shoot (+5, 1d6 + 3, range 80/320 ft) while the zombies block the way to you.

**Watch out.** Commanding takes your Bonus Action, so on that turn you can't cast Healing Word, Hex or Armor of Agathys. Give a lasting order before the fight so you don't have to re-command every round. Tell the table which tokens are yours, because an ally's Turn Undead or area spell can hit them.
`,
  situations: String.raw`# Situations

## Undead

Use **Turn Undead + Sear Undead** first (Grave Shift). Spirit Guardians does Radiant damage, which works against most undead. Use **Gentle Repose** on fresh bodies so the necromancer can't recruit them.

## A crowd of weak enemies

Use **The Ward Round**. Walk through them with Spirit Guardians up. Their halved Speed means they can't easily get past you to the back line.

## One big brute

Have **Armor of Agathys** up beforehand (upcast it if you can) and keep **Hellish Rebuke** ready. Bless the party if they're the damage dealers, or Hex + Eldritch Blast from range if the brute's AC is low. **Toll the Dead** after the first hit lands: 2d12.

## Casters and archers at range

**Toll the Dead** (60 ft) ignores their cover, because cover doesn't add to Wisdom saves. Use **Guiding Bolt** (120 ft) to set up an ally's Advantage, and **Eldritch Blast** (120 ft) if they're beyond 60 ft. Bless helps the whole party resist their spells.

## An ally is down

- One ally: **Healing Word** (pact slot), plus a cantrip or Divine Spark as your action.
- Two or more: **Mass Healing Word**, plus **Preserve Life** if they're all Bloodied (Code Blue).
- Enemies are hitting the body: **Sanctuary**, then Spare the Dying.
- Dead: **Revivify** within 1 minute (10 rounds). Carry the diamond.

## Poisoned, Paralyzed, Blinded or Deafened

**Lesser Restoration** (bonus action, touch). Paralysis first, because melee hits against a Paralyzed creature are automatic crits.

## You're out of slots

Use cantrips (**Toll the Dead**), **Divine Spark** if you have Channel Divinity left, and **Magical Cunning** for one pact slot after the fight. Ask the party for a Short Rest, which brings back both pact slots and 1 Channel Divinity.

## Building an undead army

Lazaret raises undead with **Animate Dead** (level 3, already prepared). The rules (2024):

- **Casting:** 1 minute, range 10 ft. Material: a drop of blood, a piece of flesh and a pinch of bone dust. A 1-minute casting means taking the Magic action every turn **while keeping Concentration**, so **casting it ends Spirit Guardians, Bless or Hex**. Raise your undead before or after a fight, not during one.
- **Target:** a pile of bones becomes a **Skeleton**; the corpse of a Small or Medium Humanoid becomes a **Zombie**. One per level 3 slot.
- **Commanding:** on each of your turns, use a **Bonus Action** to command any of them within **60 ft**. With several, you give them all the same order. You decide their action and movement, or give a general order such as "guard this corridor". **With no orders, they take the Dodge action and only move to avoid harm.** Once ordered, they keep at it until the task is done.
- **Control lasts 24 hours.** After that they **stop obeying**. To keep them, cast Animate Dead on them again before the 24 hours run out. That cast reasserts control over **up to four** instead of making a new one.

### The daily routine (2 level 3 slots)

| Day | Slot 1 | Slot 2 | Undead under control |
|---|---|---|---|
| 1 | New undead | New undead | 2 |
| 2 | Reassert the 2 | New undead | 3 |
| 3 | Reassert the 3 | New undead | 4 |
| 4+ | Reassert all 4 | free | 4 |

**The cost:** those are the same slots as **Spirit Guardians**, **Mass Healing Word** and **Revivify**. Building to four uses both level 3 slots for three days, and keeping four costs one level 3 slot every day. Each undead needs its own corpse or pile of bones.

### Skeleton or zombie? (2024 stat blocks)

| | Skeleton | Zombie |
|---|---|---|
| AC / HP / Speed | 14 / 13 / 30 ft | 8 / 15 / 20 ft |
| Attack | Shortsword +5 (1d6 + 3) or **Shortbow +5, 80/320 ft** (1d6 + 3) | Slam +3 (1d8 + 1) |
| Special | Vulnerable to Bludgeoning | **Undead Fortitude**: when dropped to 0 HP, CON save (DC 5 + damage) to stay at 1 HP, unless the damage is Radiant or a critical hit |
| Best for | Ranged damage, scouting | Blocking, carrying, soaking hits (Gerald) |

Both are immune to Poison damage and to the Exhaustion and Poisoned conditions, and have Darkvision 60 ft. They understand Common but can't speak.

### Tips

- Collect bones and bodies after fights. **Don't cast Gentle Repose on a body you want to animate later**, because that spell stops it becoming undead.
- Keep orders simple and lasting: "follow me", "attack whoever I attack", "guard the cart".
- Ask your DM before building a horde. Openly raising the dead is a story question: towns, temples and maybe the party will react.

### Later levels

- **Cleric 7** (level 4 slots): Animate Dead at level 4 makes or reasserts **2 more** undead per cast (3 new, or 6 reasserted).
- **Cleric 11** (level 6 slots): **Create Undead** can only be cast at night. It turns up to three Humanoid corpses into **Ghouls**, and needs a 150 gp black onyx per corpse. You command them within **120 ft**, and control again lasts 24 hours. Higher slots make more, and stronger, undead.

## Social scenes

Use **Guidance** before a skill check, **Friends** for a one-minute exchange you'll walk away from, **Hex (Charisma)** to catch a liar, **Message** to talk privately with allies, and **Comprehend Languages** to listen in.
`,
  sources: String.raw`# Sources

All rules summaries follow the **2024 D&D Player's Handbook** and cover only spells and features Lazaret actually has. No new or homebrew spells. The text was checked against D&D Beyond's free 2024 Basic Rules:

- Spell descriptions: <https://www.dndbeyond.com/sources/dnd/br-2024/spell-descriptions>
- Character classes (Cleric, Warlock, invocations): <https://www.dndbeyond.com/sources/dnd/br-2024/character-classes>
- Spellcasting rules (one slot per turn): <https://www.dndbeyond.com/sources/dnd/br-2024/spells>
- Multiclassing: <https://www.dndbeyond.com/sources/dnd/br-2024/creating-a-character>

The **full official text** on the Spells tab (29 spells and 6 class features) is copied verbatim from the **SRD 5.2.1**, Wizards of the Coast's free 2024 rules reference:

> This work includes material from the System Reference Document 5.2.1 ("SRD 5.2.1") by Wizards of the Coast LLC, available at <https://www.dndbeyond.com/srd>. The SRD 5.2.1 is licensed under the Creative Commons Attribution 4.0 International License, available at <https://creativecommons.org/licenses/by/4.0/legalcode>.

**Toll the Dead**, **Armor of Agathys** and **Friends** aren't in the SRD or the free Basic Rules, so their full text isn't on the site. They were checked against the 2024 Player's Handbook text as reproduced on the fan-run 2024 wiki:

- <http://dnd2024.wikidot.com/spell:toll-the-dead>
- <http://dnd2024.wikidot.com/spell:armor-of-agathys>
- <http://dnd2024.wikidot.com/spell:friends>

The undead army section uses the full 2024 text of **Animate Dead** and **Create Undead** (<http://dnd2024.wikidot.com/spell:animate-dead>, <http://dnd2024.wikidot.com/spell:create-undead>) and the 2024 **Skeleton** and **Zombie** stat blocks (<https://www.dndbeyond.com/sources/dnd/br-2024/creature-stat-blocks>).

**DM calls** are marked in the text, for example whether Gentle Repose extends Revivify's 1-minute window.

The "what it looks like" passages on the Spells tab are flavour written for Lazaret. They describe how *he* casts each spell and don't change the rules.
`
};
