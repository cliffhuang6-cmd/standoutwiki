import type { Stand } from "../types";

export const stands: Stand[] = [
  {
    "slug": "star-platinum",
    "name": "Star Platinum",
    "canonicalUser": "Jotaro Kujo",
    "jojoPart": "Part 3: Stardust Crusaders",
    "rarity": "Pinnacle",
    "tier": {
      "pvp": "Z",
      "raid": "S+",
      "farming": "S"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows (~0.50% tier chance), Lucky Arrows (1.5%), or Bizarre Arrows (4.4%). Focus rollable via Part 3 focus items (~5.0%).",
    "lore": "Star Platinum is a powerful Stand possessed by Jotaro Kujo in Part 3: Stardust Crusaders.",
    "image": "/images/stands/star-platinum.webp",
    "combatRole": "Offense",
    "passives": [
      {
        "name": "Platinum Parry",
        "description": "Hold F. Press M1 to try to catch a projectile, or R/M2 to deflect it. [R/M2 (Deflect): ‌] [M1 (Catch): (Caught and thrown) EX [Awakening Moves]]"
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Star Finger",
        "type": "Attack",
        "cooldown": "35s",
        "damage": "Combative Strike",
        "description": "Extend Star Platinum’s finger to strike from mid-range. Tap:"
      },
      {
        "key": "E",
        "name": "Ora Smash",
        "type": "Heavy",
        "cooldown": "32s",
        "damage": "Heavy Guardbreak",
        "description": "Wind up a heavy ORA punch that sends enemies flying. (Can be held to extend its range.)"
      },
      {
        "key": "R",
        "name": "Inhale",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Hold to draw enemies, loose objects and cars toward Star Platinum. The pull stuns without dealing damage, grounds flying enemies, and shakes ripe fruit from trees."
      },
      {
        "key": "T",
        "name": "Stand Jump [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "2s",
        "damage": "High Impact / EX",
        "description": "Use your Stand’s power to launch high into the air."
      },
      {
        "key": "Y",
        "name": "Time Stop In-Air Variant",
        "type": "Attack",
        "cooldown": "45s",
        "damage": "Combative Strike",
        "description": "Executes Time Stop In-Air Variant dealing decisive Combative Strike with tactical combat utility."
      },
      {
        "key": "F",
        "name": "Tandem Flank [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "45s",
        "damage": "High Impact / EX",
        "description": "You and your stand attack from both sides. [Time Stop / Quick Time Stop [HOLD]: Freeze time. Higher ability makes it last longer; 100 Ability doubles the base duration. (CAN BE OVERWRITEN BY OTHER TIME STOP STANDS.) ]"
      },
      {
        "key": "G",
        "name": "Quick Time Stop (Held)",
        "type": "Attack",
        "cooldown": "45s",
        "damage": "Combative Strike",
        "description": "Using Quick Time Stop cuts half your original timestop duration in exchange for no startup."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 130,
        "ability": 80
      },
      "subAbility": "Hamon (Jonathan Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Star Platinum in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows (~0.50% tier chance), Lucky Arrows (1.5%), or Bizarre Arrows (4.4%). Focus rollable via Part 3 focus items (~5.0%)."
      },
      {
        "q": "What combat role does Star Platinum fulfill?",
        "a": "Star Platinum functions primarily as an authentic Offense Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-11-16"
  },
  {
    "slug": "the-world",
    "name": "The World",
    "canonicalUser": "DIO",
    "jojoPart": "Part 3: Stardust Crusaders",
    "rarity": "Pinnacle",
    "tier": {
      "pvp": "Z",
      "raid": "S+",
      "farming": "S"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows (~0.50% tier chance), Lucky Arrows (1.5%), or Bizarre Arrows (4.4%). Focus rollable via Part 3 focus items (~5.0%).",
    "lore": "The World is a powerful Stand possessed by DIO in Part 3: Stardust Crusaders.",
    "image": "/images/stands/the-world.webp",
    "combatRole": "Offense",
    "passives": [
      {
        "name": "Time Perception",
        "description": "Enhanced temporal perception grants awareness within stopped time and accelerates movement towards frozen targets."
      },
      {
        "name": "Predator Instinct",
        "description": "Consecutive heavy attacks against staggered foes deal 15% increased physical damage."
      },
      {
        "name": "UPDATE 1.5 Timestop & Knife Fixes",
        "description": "Fixed knives clipping straight through targets during Time Stop. Note that Time Stop can no longer initiate combos from M1s or non-knockback skills—use knockback/ragdoll finishers or Tandem Flank (blockable unless held for M2 GB) carefully."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Barrage",
        "type": "Barrage",
        "cooldown": "23s",
        "damage": "Multi-Hit Rapid DMG",
        "description": "Unleash a rapid flurry of punches on your opponent."
      },
      {
        "key": "E",
        "name": "Knife Throw [HOLD IN TIMESTOP]",
        "type": "Awakening / EX",
        "cooldown": "25s",
        "damage": "High Impact / EX",
        "description": "Throw a volley of knives at your cursor’s position. (Useable with unsummoned stand.) Dec 8–10 hotfix fixed knives dealing zero damage during Quick Time Stop (G)."
      },
      {
        "key": "R",
        "name": "Hole Puncher",
        "type": "Attack",
        "cooldown": "30s",
        "damage": "Combative Strike",
        "description": "Time-skip forward and punch a hole clean through your opponent’s guard."
      },
      {
        "key": "T",
        "name": "Head Slam",
        "type": "Heavy",
        "cooldown": "15s",
        "damage": "Heavy Guardbreak",
        "description": "Slam the opponent’s head down, leaving an opening for a follow-up."
      },
      {
        "key": "Y",
        "name": "Tandem Flank [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "45s",
        "damage": "High Impact / EX",
        "description": "You and your Stand barrage from both sides. (Heavy isnt part of the move)"
      },
      {
        "key": "F",
        "name": "Stand Jump [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "2s",
        "damage": "High Impact / EX",
        "description": "Use your Stand’s power to launch high into the air. [Time Stop / Road Roller [TAP AGAIN] / Quick Time Stop [HOLD] [4 Bars]: Freeze time. Higher ability makes it last longer; 100 Ability doubles the base duration. (CAN BE OVERWRITTEN BY OTHER TIME STOP STANDS.) ]"
      },
      {
        "key": "G",
        "name": "Quick Time Stop (Held)",
        "type": "Attack",
        "cooldown": "45s",
        "damage": "Combative Strike",
        "description": "Using Quick Time Stop cuts half your original timestop duration in exchange for no startup."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 130,
        "ability": 80
      },
      "subAbility": "Hamon (Jonathan Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain The World in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows (~0.50% tier chance), Lucky Arrows (1.5%), or Bizarre Arrows (4.4%). Focus rollable via Part 3 focus items (~5.0%)."
      },
      {
        "q": "What combat role does The World fulfill?",
        "a": "The World functions primarily as an authentic Offense Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-10"
  },
  {
    "slug": "king-crimson",
    "name": "King Crimson",
    "canonicalUser": "Diavolo / Vinegar Doppio",
    "jojoPart": "Part 5: Golden Wind",
    "rarity": "Pinnacle",
    "tier": {
      "pvp": "Z",
      "raid": "S",
      "farming": "A+"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows (~0.50% Pinnacle tier), Lucky Arrows (1.5%), Bizarre Arrows (4.4%), or Mysterious Arrow [Part 5] (5.0% Pinnacle rate).",
    "lore": "King Crimson is a powerful Stand possessed by Diavolo / Vinegar Doppio in Part 5: Golden Wind.",
    "image": "/images/stands/king-crimson.webp",
    "combatRole": "Offense",
    "passives": [
      {
        "name": "Epitaph",
        "description": "Dodge up to two hits over two seconds, or three once both arms are out. Move left or right to choose your dodge direction. Red outlines show where nearby enemies and projectiles are heading. Base cooldown: 18s (Works the same in full body) EX: [Aw..."
      },
      {
        "name": "Doppio’s stages",
        "description": "Finish calls to unlock King Crimson. Each call gives you one stage. Stage 1: One arm, Pocket Projectiles and Epitaph. The arm helps with heavy attacks and your first and third punches."
      },
      {
        "name": "Dec 8–10 Weather Report & Advised Sync",
        "description": "Dec 8–10 hotfixes fixed King Crimson Time Skip accidentally canceling Weather Report’s Disperse and fixed Cloud Suit revealing King Crimson users inside Time Erase. Official Status Effects also document Advised (+30% DMG for 20s to Doppio Tuurururu call target) and 1.5s Blood Blind."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "King Of The Court (Alter Ego)",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "After three Frog Phone calls, the user unleashes King Crimson in its full potential. This switches the users avatar to their ALTER EGO avatar."
      },
      {
        "key": "E",
        "name": "Two Identities",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Use ALTER EGO in the character customizer to change your other form’s appearance. At stage 3, hold E to become that form. Hold it out of combat to return to Doppio at stage 0. (In character customizer) Moveset:"
      },
      {
        "key": "R",
        "name": "Barrage",
        "type": "Barrage",
        "cooldown": "23s",
        "damage": "Multi-Hit Rapid DMG",
        "description": "Hammer the enemy with a two-second barrage of punches."
      },
      {
        "key": "T",
        "name": "Chop",
        "type": "Attack",
        "cooldown": "14s",
        "damage": "Combative Strike",
        "description": "Stun the enemy with a blockable chop to extend a combo. A successful hit recovers twice as fast. Has a 25% chance to cut off their left arm and deal bonus damage. Ends Time Erase."
      },
      {
        "key": "Y",
        "name": "Decree",
        "type": "Attack",
        "cooldown": "22s",
        "damage": "Combative Strike",
        "description": "An armored, guard-breaking strike that can be parried. Hit from behind to impale the enemy for double damage. Misses recover more slowly. Ends Time Erase."
      },
      {
        "key": "F",
        "name": "Tandem Combo [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "45s",
        "damage": "High Impact / EX",
        "description": "Send King Crimson behind an enemy for three hits. The last knocks them away. You can move and attack during the combo. [Time Skip [1 Bar] / HOLD: PREVIEW / RELEASE: SKIP: Skip 2 seconds within 100 studs. Moves people, projectiles and cars forward. Also advances ongoing attacks , cooldowns, bleeding,"
      },
      {
        "key": "G",
        "name": "Blood Blind [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "12s",
        "damage": "High Impact / EX",
        "description": "Spend 5 health to fling blood into an enemy’s eyes, blinding them for 3 seconds. During Time Erase, the blood stays on their face and blinds them when erasure ends. THIS IS A PART OF THE ACTUAL KING CRIMSON, I HAD TO SPLIT THE CARD CUZ TOO MANY ATTACHMENTS. Doppio Mode:"
      },
      {
        "key": "H",
        "name": "Stage 1",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Stage 2: Two arms, Desperate barrage and Tantrum. Your light attacks become a four-punch combo. The middle punches stun longer and the last knocks enemies back. Your heavy sends them upward."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 130,
        "ability": 80
      },
      "subAbility": "Hamon (Jonathan Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain King Crimson in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows (~0.50% tier chance), Lucky Arrows (1.5%), or Bizarre Arrows (4.4%). Focus rollable via Part 5 focus items (~5.0%)."
      },
      {
        "q": "What combat role does King Crimson fulfill?",
        "a": "King Crimson functions primarily as an authentic Offense Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-10"
  },
  {
    "slug": "weather-report",
    "name": "Weather Report",
    "canonicalUser": "Wes Bluemarine (Weather Report)",
    "jojoPart": "Part 6: Stone Ocean",
    "rarity": "Pinnacle",
    "tier": {
      "pvp": "Z",
      "raid": "S+",
      "farming": "S+"
    },
    "status": "Playable",
    "obtainMethod": "Released in UPDATE 2 (Dec 5/6, 2026) alongside the Part 6 Arrow (exact Part 6 Arrow pull rates and full pool weights are Not officially published) and the Weather Report World Boss Stand Chip (drops scale with damage dealt; exact chip drop rate Not officially published).",
    "lore": "I'm a curse on my own existence... Wes Bluemarine's Pinnacle Part 6 Stand commands four climates—Wind, Rain, Storm, and Hail—to trigger elemental status reactions and transform opponents into slow snails beneath Heavy Weather's rainbows.",
    "image": "/images/stands/weather-report.webp",
    "poseImage": "/images/stands/weather-report-showcase-1.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Four Climates & Elemental Reactions (60% ABIL / 40% STR | 100% ABIL Reactions)",
        "description": "Cycles between Wind, Rain (Soaked), Storm (Charged), and Hail (Cold); two Wind marks apply Burning. Combining climates triggers reactions scaling 100% Ability: Soaked+Storm stuns & arcs to 2 Soaked foes; Soaked+Hail or Cold+Rain freezes; Wind+Soaked or Rain+Burning creates blinding Steam; Wind+Cold knocks down; Storm+Hail inflicts Brittle (+15% damage taken for 4s); Wind+Charged or Storm+Burning triggers an explosive blast."
      },
      {
        "name": "Cloud Form Piloting (Hold E) & Dec 6 Mid-Action Element Swap",
        "description": "Hold Summon (E) to transform into Cloud Form with massively expanded pilot range while casting skills cleanly (blocking disabled; hits over 3 damage scatter clouds back to you). Elemental Barrage reforms Stand Form. Per the Dec 6 hotfix, Climate Change (G) allows swapping elements mid-action."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Elemental Barrage (Dec 6 Mid-Barrage Swap)",
        "type": "Barrage",
        "cooldown": "Shared Climate Kit",
        "damage": "60% Ability / 40% Strength (+100% ABIL Reactions)",
        "specialEffects": "Takes 25% guard vs Brittle | Triggers Forecast cloud underneath | Leaves Blood puddle for Hail",
        "description": "Unleash a punch barrage finishing in an elemental shove matching your active climate—thanks to the Dec 6 hotfix, switching elements mid-action dynamically changes the finisher. Today's Forecast can also be triggered mid-barrage."
      },
      {
        "key": "E",
        "name": "Today's Forecast",
        "type": "Utility",
        "cooldown": "Up to 12s Cloud Lifespan",
        "damage": "60% Ability / 40% Strength (+100% ABIL DoT/Reactions)",
        "specialEffects": "Follows cursor target (tap) or user (hold) | Only caster stands atop clouds | Piano Rain +1% DMG aura",
        "description": "Place a climate cloud up to 12s and reactivate to fire before it fades. Rain clouds cover 2x width and drop 8 soaking/slowing puddles; Wind triggers burning gusts; Hail builds Cold until Freeze; Storm drops lightning that ignites trees. Shelters from The Sun, casts globally on the globe during rain/fog/storms, and Rain clouds finishing a gang-base piano grant +1% damage for 5m (once per 15m per player)."
      },
      {
        "key": "R",
        "name": "Atmospheric Propulsion",
        "type": "Attack",
        "cooldown": "Independent Per-Element Cooldowns",
        "damage": "60% Ability / 40% Strength (-20% Auto-Track Penalty)",
        "specialEffects": "Rain Whip 72/144 studs pull | Wind self-launch/knockback | Hail 7 shards (4 blocked = GB) | Storm 0.4s follow-up dash",
        "description": "Fires one of four ranged attacks based on active element (each climate runs an independent cooldown): Rain Whip bends & pulls up to 72 studs (144 in rain); Turbulent Winds flings enemies/throwables or launches you in Cloud Form; Hail fires 7 ice shards (4 blocked break guard); Storm blasts unguarded targets away and electrifies connected water. Aiming within 50 studs of stunned/marked enemies auto-tracks for 20% less damage; outside pilot, pressing again flies toward hit foes (up to 1.85s) for a 0.4s downslam stun. Dec 8–10 hotfixes added distinct lightning and water audio cues to help opponents and users read incoming casts."
      },
      {
        "key": "T",
        "name": "Dense Air",
        "type": "Utility",
        "cooldown": "5s Base Field (CD slightly lengthened Dec 8–10; Duration scales w/ Ability)",
        "damage": "Zone Control / Debuff Aura",
        "specialEffects": "Slows projectiles + 30% slower punches | -35% Physical Shot DMG | Pushes aerial dashes",
        "description": "Thicken air around you for 5 seconds (extended by Ability): incoming projectiles decelerate sharply near you, physical ranged shots lose up to 35% direct impact damage, enemies inside throw light and heavy punches 30% slower, and dashes entering mid-air are repelled. Dec 8–10 hotfix slightly increased Dense Air cooldown."
      },
      {
        "key": "G",
        "name": "Climate Change (Dec 6 Mid-Action Swap)",
        "type": "Utility",
        "cooldown": "Tap / Hold Selector",
        "damage": "+20% Windup Speed for 1.5s",
        "description": "Tap to cycle Wind -> Hail -> Storm -> Rain, or hold for direct radial selection (visible via four orbiting clouds). Per the Dec 6 hotfix, elements can swap mid-action, and the next Rain/Wind/Hail Propulsion or Forecast cast within 1.5s winds up 20% faster."
      },
      {
        "key": "V",
        "name": "Cloud Suit [1 Bar]",
        "type": "Awakening / EX",
        "exCost": "1 EX Bar",
        "damage": "25+ Base Shield (Scales w/ Ability)",
        "specialEffects": "+40% Jump | -10% Direct DMG | Anti-Grateful Dead / Drowsiness / Chilled | Hold for Allies",
        "description": "Wraps you (or an ally within 18 studs when held) in protective clouds (+40% jump height, blocks Grateful Dead mist, halves Drowsiness & Chilled buildup, shortens Cold & Soaked, -10% direct attack damage) until 25+ Ability-scaled shield HP breaks. Dec 6 hotfix fixed Cloud Suit hiding head accessories. Dec 8–10 hotfixes resolved Cloud Suit covering Manhattan Transfer’s sniper scope, revealing King Crimson users inside Time Erase, and removing clothes after Mandom rewinds."
      },
      {
        "key": "H",
        "name": "Frog Rain [2 Bars]",
        "type": "Awakening / EX",
        "exCost": "2 EX Bars",
        "cooldown": "6s Rain over 110-Stud Square",
        "damage": "Poison DoT + 4-Stack Stun Throws (Damage reduced Dec 8–10)",
        "specialEffects": "Bypasses Block & Still Guard | Traps Doppio Phone | Weather Report Immune",
        "description": "Summon four clouds raining poison dart frogs across a 110-stud square for 6s, dealing damage and Poison even to blocking foes while leaving teal puddles. Pick up surviving frogs to throw for stuns + 4 Poison stacks (and Doppio mistakes frogs for phones!). Dec 8–10 hotfix lowered Frog Rain damage."
      },
      {
        "key": "B",
        "name": "Disperse [3 Bars]",
        "type": "Awakening / EX",
        "exCost": "3 EX Bars",
        "cooldown": "90s Map Weather Duration",
        "damage": "Map-Wide Climate Control",
        "description": "Send Weather Report skyward to shift server weather for 90 seconds (Wind=Clear, Hail=Fog, Storm=Thunderstorm, Rain=Downpour). Higher Ability overrides competing casts (ties favor the earlier caster). Dec 8–10 hotfix fixed King Crimson Time Skip unintentionally canceling an active Disperse."
      },
      {
        "key": "N",
        "name": "Heavy Weather [4 Bars / 3 Bars w/ Full Set]",
        "type": "Awakening / EX",
        "exCost": "4 EX Bars (3 EX Bars with Full Weather Report Set)",
        "damage": "Extended Snail Transformation (Longer Snail duration + Evasive enabled Dec 8–10)",
        "specialEffects": "Disables Stand Skills | Evasive Allowed While Snail (Dec 8–10) | Dec 6 Self-Rainbow FPS Optimization",
        "description": "After a 0.7s windup, open three widening rainbow lanes for 3 seconds (Dec 6 hotfix hides non-user boss rainbows to preserve FPS). Any enemy touching a rainbow turns into a sluggish snail for 5–15s (scaling with Ability), disabling Stand skills and shrinking eligible Stands into snails alongside users. Dec 8–10 hotfix increased Snail transformation duration and allowed Universal Evasive while transformed into a snail."
      }
    ],
    "abilityScaling": [
      "Direct combat hits scale 60% Ability / 40% Strength; all elemental status reactions, puddles, and DoTs scale 100% with Ability.",
      "Dense Air field duration, Cloud Suit shield health (25+ base), and Heavy Weather snail duration (5s up to 15s) all scale upward with invested Ability points.",
      "Disperse map-weather conflicts resolve strictly in favor of whichever Weather Report user invested higher Ability points.",
      "Equipping both Weather Report's Jacket (+15 Abil / +5 STR / +10 HP) and Weather Report's Pants (+10 Abil / +5 STR / +5 HP) grants +10% combined Elemental Damage and lowers Heavy Weather cost from 4 EX Bars to 3 EX Bars."
    ],
    "recommendedBuild": {
      "points": {
        "health": 84,
        "damage": 50,
        "ability": 166
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Push Ability straight to the 166 single-stat cap for 100%-Ability reaction damage, 15s Heavy Weather snails, longest Dense Air projectile slow, and guaranteed Disperse overrides, while pairing with Weather Report's Jacket & Pants (lowering Heavy Weather to 3 EX Bars +10% elemental damage) or Sailor Set (+7% Water damage / +15% Soaked)."
    },
    "pros": [
      "Unmatched 4-climate elemental reaction toolkit triggering stuns, Freezes, Brittle (+15% DMG), Steam blinds, and Burning",
      "Weather Report's Jacket & Pants reduce Heavy Weather from 4 EX to 3 EX while amplifying all elemental hits by +10%",
      "Dense Air + Cloud Form + Rain Whip (144 studs in rain) control both neutral spacing and aerial/team fights",
      "Dec 6 hotfix enabled fluid mid-action Climate Change swapping across barrages and combos"
    ],
    "cons": [
      "Steep learning curve managing 4 separate Atmospheric Propulsion cooldowns and elemental combo chains",
      "Exact Part 6 Arrow pull probabilities and Weather Report World Boss chip/drop rates are Not officially published",
      "Cloud Form disables blocking and collapses back to body if hit for more than 3 damage; Heavy Weather ignores Blind/Manhattan Transfer/sludge B.I.G"
    ],
    "faqs": [
      {
        "q": "How do you get Weather Report in Stand Out UPDATE 2?",
        "a": "Weather Report arrived with UPDATE 2 alongside the Part 6 Arrow and the Weather Report World Boss (which drops Weather Report's Jacket, Pants, and a Weather Report Stand Chip scaled by damage dealt). Note that exact Part 6 Arrow probabilities and boss drop rates are Not officially published."
      },
      {
        "q": "How does Heavy Weather EX cost drop from 4 EX Bars to 3 EX Bars?",
        "a": "Equipping both pieces of the Weather Report Set—Weather Report's Jacket (+15 Abil, +5 STR, +10 HP) and Weather Report's Pants (+10 Abil, +5 STR, +5 HP)—activates the 2-piece set bonus reducing Heavy Weather from 4 EX Bars to 3 EX Bars while granting +10% total Elemental Damage."
      },
      {
        "q": "What did the December 6–10 UPDATE 2 hotfixes change on Weather Report?",
        "a": "Dec 6 enabled mid-action Climate Change swapping and FPS-safe personal rainbows. Subsequent Dec 8–10 hotfix batches lowered Frog Rain damage, slightly lengthened Dense Air cooldown, added lightning and water audio cues to Atmospheric Propulsion, extended Heavy Weather Snail duration while allowing Evasive in Snail form, and fixed Disperse vs. King Crimson Time Skip plus Cloud Suit scope/Time Erase/Mandom clothing bugs."
      }
    ],
    "verifiedDate": "2026-12-10",
    "seoTitle": "Weather Report Stand Out – Pinnacle Part 6 Moveset, Reactions & 3-EX Build",
    "seoDescription": "Complete Weather Report (Pinnacle Part 6) guide for Roblox STAND OUT UPDATE 2: 4 climates & reactions, Dec 6 mid-action swap hotfix, 3-EX Heavy Weather Jacket/Pants set, World Boss drops & Lv100 (300 SP) Ability build.",
    "showcaseImages": [
      {
        "src": "/images/stands/weather-report-showcase-1.webp",
        "alt": "Weather Report Elemental Barrage and cloud stance in STAND OUT UPDATE 2",
        "title": "Weather Report Stance & Clouds",
        "caption": "Pinnacle Part 6 control Stand commanding Wind, Rain, Storm, and Hail climates.",
        "width": 760,
        "height": 427
      },
      {
        "src": "/images/stands/weather-report-showcase-2.webp",
        "alt": "Weather Report Heavy Weather rainbows and elemental reactions preview",
        "title": "Climate Control & Reactions",
        "caption": "Applies Soaked, Cold, Charged, Burning, Brittle, and Steam status effects.",
        "width": 385,
        "height": 326
      },
      {
        "src": "/images/stands/weather-report-showcase-3.webp",
        "alt": "Weather Report Jacket and Pants 3-EX Heavy Weather bonus overview",
        "title": "3-EX Heavy Weather & World Boss",
        "caption": "Wearing both Jacket & Pants drops Heavy Weather from 4 EX Bars down to 3 EX.",
        "width": 709,
        "height": 264
      }
    ]
  },
  {
    "slug": "manhattan-transfer",
    "name": "Manhattan Transfer",
    "canonicalUser": "Johngalli A.",
    "jojoPart": "Part 6: Stone Ocean",
    "rarity": "Legendary",
    "tier": {
      "pvp": "S",
      "raid": "A+",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Released in UPDATE 2 (Dec 5/6, 2026) as a Part 6 Legendary Stand. Rollable from standard Mysterious Arrows (~14.5% Legendary pool), Lucky Arrows (34.0% Legendary), Bizarre Arrows (57.9% Legendary), or the Part 6 Arrow (specific Part 6 Arrow rates Not officially published).",
    "lore": "Meteorologists say the wind's movements are unpredictable... Johngalli A.'s blind-sniper satellite Stand reads air currents up to 300 studs away, redirecting pistol and rifle rounds around corners to finish targets unseen—now supercharged by Dec 6's 2.5x sniper range buff.",
    "image": "/images/stands/manhattan-transfer.webp",
    "poseImage": "/images/stands/manhattan-transfer-showcase-1.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Genetically Predisposed (300-Stud Wind Sense)",
        "description": "While Manhattan Transfer is not piloted, fog obscures vision beyond 96 studs and hides distant names/HP bars. Press Left Ctrl to fly Manhattan Transfer up to 300 studs away and 70 studs high—clearing fog, revealing wind outlines of moving targets, glowing purple while piloted and staying parked glowing green afterward."
      },
      {
        "name": "Experienced Hands (150/300-Stud Bullet Redirect + Out-of-Combat Lock)",
        "description": "When summoned away from you (piloted, parked, or Drifted), bullets from you or allies passing within 7 studs bounce toward outlined targets (moving or stopped <1s, or 5s if Marked). Redirects up to 150 studs vs slow targets and 300 studs vs fast targets / Notorious B.I.G (+25% turned pistol DMG). Dec 6 hotfix enabled aiming/targeting out-of-combat players!"
      },
      {
        "name": "Knocked Down Vulnerability (20 DMG in 8s)",
        "description": "Dealing 20 direct damage to the floating Manhattan Transfer satellite within 8 seconds knocks it down for 4 seconds, canceling pilot and halting bullet redirection until it rises."
      },
      {
        "name": "Dec 8–10 Sniper, Scope & Satellite Fixes",
        "description": "Dec 8–10 hotfixes fixed console zoom controls, satellite grab interactions, Boom Headshot target prioritization toward marked foes, the block indicator while holding the rifle, and Weather Report Cloud Suit covering the sniper scope."
      }
    ],
    "moveset": [
      {
        "key": "E / M1",
        "name": "Suppressed Pistol & Reload (G / Hold R)",
        "type": "Attack",
        "cooldown": "0.8s–1.5s Proximity Reload",
        "damage": "24 Scoped Close -> 16 @ 400 Studs (-30% Hip) | 2.5x Sniper Buff",
        "specialEffects": "Pistol: 7 rounds, 125 hip / 250 ADS | Turned shots +25% DMG | Dec 6: 2.5x Sniper Range",
        "description": "Press E to draw your 7-round suppressed pistol and summon Manhattan Transfer; hold R/G to ADS and tap G to reload (0.8–1.5s scaling faster near targets). With Dec 6 hotfixes, sniper range increased 2.5x, Xbox camera/Archive pages were fixed, and unarmed melee returns when holstered."
      },
      {
        "key": "Primary",
        "name": "Mark Target",
        "type": "Utility",
        "cooldown": "1s",
        "specialEffects": "5s Outline Persistence | Green Box Tracker | Dec 6: Targets Out-of-Combat Players",
        "description": "Locks a green tracking box onto an outlined enemy (whether piloting or parked, now including out-of-combat players after Dec 6). Every turned round prioritizes your Marked target while in reach and outlined (extending fade delay from 1s to 5s after stopping). Cast over empty space to clear lock."
      },
      {
        "key": "Secondary",
        "name": "Drift",
        "type": "Movement",
        "cooldown": "1s",
        "specialEffects": "Auto-Follows Marked Target | Usable Mid-Pilot | 0.3s Hold Recall",
        "description": "Send Manhattan Transfer gliding horizontally at its parked altitude toward your cursor. Tap while aiming at your Marked Target to trail behind them, tap again to freeze station, tap ground to relocate, or hold 0.3s to recall. Works cleanly while piloting."
      },
      {
        "key": "T",
        "name": "Assemble (Pistol <-> Cane Sniper Rifle)",
        "type": "Utility",
        "cooldown": "1s",
        "specialEffects": "Scoped Hitscan | 2 Blocked Rifle Shots Break Full Guard | Headshot Finish",
        "description": "Unfold your left-hand cane into a single-shot scoped rifle (Dec 6 multiplied sniper range 2.5x!). Scoped rounds hit instantaneously after muzzle glint while hipfire shots travel physically; two blocked rifle hits shatter full guard, body hits knock foes down, headshots execute downed targets, and each weapon retains independent ammo."
      },
      {
        "key": "Y",
        "name": "Cane Hook (Dec 6 Hyperarmor Buff)",
        "type": "Heavy",
        "cooldown": "8s",
        "damage": "Guard-Bypass Pull + Push Follow-up",
        "specialEffects": "Pulls 17 Studs Through Guard | Hyperarmor Added Dec 6",
        "description": "Hook an enemy up to 17 studs away straight into melee range even through a held block (Dec 6 hotfix added Hyperarmor to Cane skills!). Press again within 3 seconds—or hold on initial cast—to slam/push them away immediately."
      },
      {
        "key": "V",
        "name": "Boom Headshot [4 Bars]",
        "type": "Awakening / EX",
        "exCost": "4 EX Bars",
        "cooldown": "40s",
        "damage": "Extreme Armor-Piercing Sniper Blast",
        "specialEffects": "Tears Through Walls & Props | Redirects via Satellite | Headshot Decapitation",
        "description": "With your rifle chambered, kneel and charge a 2-second sniper shot at your target—or aim straight at parked Manhattan Transfer to bounce the lethal beam at its nearest outlined foe. Breaks blocking guards with chip damage, pierces walls/cover cleanly, destroys heads on lethal headshots, and knocks you down 1s from recoil (heavy hits interrupt charge). Dec 8–10 hotfixes improved Boom Headshot targeting to prioritize marked players and resolved sniper/satellite targeting issues."
      }
    ],
    "abilityScaling": [
      "Bullet velocity, rifle close-range scaling, and Mark Target outline utility pair directly with Strength/Damage + Johngalli A Shirt (+5 Abil, +5% Bullet DMG) & Pants (+3 Abil, +8% Bullet Resist).",
      "Equipping both Johngalli A pieces activates the 2-piece set bonus granting +20% Stand Pilot Range (stacking past 300 studs)."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 140,
        "ability": 80
      },
      "subAbility": "Vampire",
      "synergyNotes": "Invest heavily into Damage (140 pts) for boosted pistol, cane, and sniper rifle damage while keeping 80 Ability and 80 Health for pilot pressure and Cane Hook trades. Pair with Johngalli A Shirt & Pants (+20% Stand Pilot Range +5% Bullet DMG +8% Bullet Resist) plus Bobby Jean's Hat (+5% Bullet DMG)."
    },
    "pros": [
      "Dec 6 hotfix boosted sniper range by 2.5x, enabled targeting out-of-combat players, and gave Cane skills Hyperarmor",
      "Immune to Weather Report's Heavy Weather snail transformation!",
      "Unmatched wall-bouncing sniper angle control via Drift + Mark Target + 4-EX Boom Headshot",
      "Two blocked rifle rounds shred full guard, and Cane Hook pulls turtles through block within 17 studs"
    ],
    "cons": [
      "Genetically Predisposed blurs everything past 96 studs while un-piloted",
      "Taking 20 DMG directly onto the floating Stand drops it for 4 seconds",
      "Heavy hits interrupt Boom Headshot's 2-second charge and recoil self-knocks for 1 second"
    ],
    "faqs": [
      {
        "q": "What rarity is Manhattan Transfer and how do you get it?",
        "a": "Manhattan Transfer is a Legendary Part 6 Stand released in UPDATE 2. Roll it via Mysterious Arrows (~14.5% Legendary), Lucky Arrows (34.0%), Bizarre Arrows (57.9%), or the Part 6 Arrow (whose specific pull rates are Not officially published)."
      },
      {
        "q": "What did the December 6 hotfixes buff on Manhattan Transfer?",
        "a": "December 6 hotfixes increased Manhattan Transfer's sniper range to 2.5x, allowed aiming at and targeting players outside active combat, gave Cane Hook Hyperarmor, and fixed its Xbox camera & Archive pages."
      },
      {
        "q": "Can Manhattan Transfer still turn allies' bullets and dodge Heavy Weather?",
        "a": "Yes! Friendly and self-fired bullets passing within 7 studs of parked/Drifted Manhattan Transfer bounce cleanly at outlined foes for +25% turned pistol damage, and Manhattan Transfer users are explicitly immune to Weather Report's Heavy Weather snail curse."
      }
    ],
    "verifiedDate": "2026-12-10",
    "seoTitle": "Manhattan Transfer Stand Out – 2.5x Sniper Buff, Moveset & Lv100 Build",
    "seoDescription": "Complete Manhattan Transfer (Legendary Part 6) guide in Roblox STAND OUT UPDATE 2: Dec 6 2.5x sniper range buff, Cane Hook hyperarmor, Drift bullet redirection, Johngalli A set & Lv100 (300 SP) build.",
    "showcaseImages": [
      {
        "src": "/images/stands/manhattan-transfer-showcase-1.webp",
        "alt": "Johngalli A Manhattan Transfer cane sniper & pistol stance in STAND OUT",
        "title": "Manhattan Transfer Pose & Cane Rifle",
        "caption": "Part 6 blind sniper Stand pairing suppressed pistol, Cane Hook, and foldable rifle.",
        "width": 414,
        "height": 533
      },
      {
        "src": "/images/stands/manhattan-transfer-showcase-2.webp",
        "alt": "Manhattan Transfer scoped rifle & bullet redirection view in STAND OUT UPDATE 2",
        "title": "Scoped Sniper & Wind Redirection",
        "caption": "Dec 6 hotfix boosted sniper range 2.5x and enabled targeting out-of-combat players.",
        "width": 760,
        "height": 567
      },
      {
        "src": "/images/stands/manhattan-transfer-showcase-3.webp",
        "alt": "Manhattan Transfer moveset controls & Mark Target summary",
        "title": "Experienced Hands & Cane Hook",
        "caption": "Turns rounds within 7 studs up to 300 studs away while Cane Hook pulls through block.",
        "width": 710,
        "height": 270
      }
    ]
  },
  {
    "slug": "star-platinum-the-world",
    "name": "Star Platinum: The World",
    "canonicalUser": "Jotaro Kujo",
    "jojoPart": "Part 4: Diamond is Unbreakable",
    "rarity": "Evolution",
    "tier": {
      "pvp": "Z",
      "raid": "Z",
      "farming": "S"
    },
    "status": "Evolution",
    "obtainMethod": "Obtainable by consuming an Opal Roka while having base Star Platinum active (requires Level 50+).",
    "lore": "Star Platinum: The World is a powerful Stand possessed by Jotaro Kujo in Part 4: Diamond is Unbreakable.",
    "image": "/images/stands/star-platinum-the-world.webp",
    "combatRole": "Offense",
    "passives": [
      {
        "name": "Bane of Rats",
        "description": "Use H to send your Stand to collect a frozen knife, nail, bullet or throwable. Aim and attack to throw a caught projectile back. Click an unheld frozen projectile to punch it in your aiming direction instead."
      },
      {
        "name": "Platinum Parry",
        "description": "With your stand summoned, hold F. Press m1 to try to catch a projectile or R to deflect it."
      },
      {
        "name": "UPDATE 1.5 Timestop & Tandem Rework",
        "description": "Fixed Tandem Rushdown pushing targets out of its own hits, though Tandem barrages are now blockable unless held for a guard-break M2. Sub-ability attacks used mid-barrage deal 50% damage, and Timestop no longer starts combos off M1s or non-knockback hits due to post-hit protection."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "M1 Light Combo & Bane of Rats",
        "type": "Attack",
        "description": "Fast close-range Stand punches (overall SPTW damage raised +15% in Nov 22 balance pass after Update 1 tuning). Use H (Bane of Rats) to collect or punch frozen projectiles."
      },
      {
        "key": "E",
        "name": "Ora Blitz",
        "type": "Barrage",
        "cooldown": "19s",
        "description": "Send Star Platinum forward in a rushing barrage that carries enemies along and deflects incoming projectiles. Usable while piloting."
      },
      {
        "key": "R",
        "name": "Bearing Toss",
        "type": "Attack",
        "cooldown": "9s",
        "damage": "250-Stud Headshot Knockdown",
        "description": "Flick a steel bearing up to 250 studs that stuns and knocks back; headshots knock down and blur vision. Blockable and usable while piloting."
      },
      {
        "key": "T",
        "name": "I'm Wide Open",
        "type": "Counter",
        "cooldown": "24s",
        "description": "Counter an attack by appearing behind the attacker and throwing a heavy knockdown punch (defenders can turn and block it)."
      },
      {
        "key": "Y",
        "name": "Time Jump",
        "type": "Movement",
        "description": "Hold to preview and release to teleport instantly up to 64+ studs (scales with Ability), keeping momentum and breaking NPC targeting. Works summoned or dismissed."
      },
      {
        "key": "T (Hold) + E",
        "name": "Campfire",
        "type": "Awakening / EX",
        "exCost": "0 Bars",
        "cooldown": "20s",
        "description": "Build a 10s campfire (even in combat or while piloting) that restores 3 HP/s when seated and dries wet status; flames burn and stumble anyone stepping inside."
      },
      {
        "key": "T (Hold) + R",
        "name": "Tandem Rushdown",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "cooldown": "45s",
        "description": "Star Platinum rushes an enemy within 40 studs, barrages, and slams them down while you remain free to move and attack. Blockable and parriable."
      },
      {
        "key": "T (Hold) + T",
        "name": "Panic Time Stop (Short Tap / Full Hold)",
        "type": "Awakening / EX",
        "exCost": "1 Bar (Tap) / 4 Bars (Hold)",
        "cooldown": "20s (Short) / 60s (Full)",
        "description": "Tap for a 1-EX instant Time Stop (2s at 1 Ability, 4s at 100 Ability, works dismissed) or hold with Stand out for a 4-EX full Time Stop (3.5s base, 7s at 100 Ability). Both reach 150 studs and can counter/overwrite enemy Time Stops."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 130,
        "ability": 80
      },
      "subAbility": "Hamon (Jonathan Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Star Platinum: The World in STAND OUT?",
        "a": "Obtainable by consuming an Opal Roka while having base Star Platinum active (requires Level 50+)."
      },
      {
        "q": "What combat role does Star Platinum: The World fulfill?",
        "a": "Star Platinum: The World functions primarily as an authentic Offense Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "the-world-alternative-universe",
    "name": "The World: Alternative Universe",
    "canonicalUser": "Diego Brando (AU)",
    "jojoPart": "Part 7: Steel Ball Run",
    "rarity": "Evolution",
    "tier": {
      "pvp": "S+",
      "raid": "S",
      "farming": "A+"
    },
    "status": "Evolution",
    "obtainMethod": "Alternate Universe evolution of The World. Obtained by using an Opal Rokakaka on a max-level The World for a 10% swap chance, or through specialized Part 7 Diego quests.",
    "lore": "The World: Alternative Universe is a powerful Stand possessed by Diego Brando (AU) in Part 7: Steel Ball Run.",
    "image": "/images/stands/the-world-alternative-universe.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Stand Aura",
        "description": "Intrinsically manifests user Stand power, scaling combat effectiveness with Ability stat points."
      },
      {
        "name": "Combat Resilience",
        "description": "Mastery over Stand manifestation grants increased resistance to stun and knockback."
      },
      {
        "name": "UPDATE 1.5 Combat Adjustments",
        "description": "Deadly Shots no longer combo extends; Arsenal can now be cast mid-Tandem Flank; grounded Barbed Wire halves its cooldown, stacks wider/larger, stops vehicles, and ignites into fire when struck by Arsenal. Tandem Flank also reflects the global Tandem rework (improved tracking, blockable unless held for a guard-break M2 variant)."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Barrage",
        "type": "Barrage",
        "cooldown": "23s",
        "damage": "Multi-Hit Rapid DMG",
        "description": "Unleash a rapid flurry of punches on your opponent."
      },
      {
        "key": "E",
        "name": "Knife Throw",
        "type": "Attack",
        "cooldown": "25s",
        "damage": "Ranged Projectile",
        "description": "Throw two knife volleys toward your cursor, following aim through wind-up and between volleys even while unsummoned. Ability scaling: Damage scales 80% with Strength and 20% with Ability."
      },
      {
        "key": "R",
        "name": "Hole Puncher",
        "type": "Attack",
        "cooldown": "30s",
        "damage": "Combative Strike",
        "description": "Time-skip forward and punch a hole clean through your opponent’s guard."
      },
      {
        "key": "T",
        "name": "Arsenal",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Tap to step back and toss a handful of firecrackers that burst together in the air with a blinding flash, burning enemies and setting off gasoline, or hold with your Stand out to have it throw barbed wire that binds the enemy in front of it or lies on the ground to trip whoever walks into it. UPDATE 1.5: Now usable during Tandem Flank and can ignite Barbed Wire on fire."
      },
      {
        "key": "Y",
        "name": "Hold",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "EX [Awakening Moves]"
      },
      {
        "key": "F",
        "name": "Tandem Flank [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "45s",
        "damage": "High Impact / EX",
        "description": "You and your Stand barrage together from both sides."
      },
      {
        "key": "G",
        "name": "Stand Jump [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "2s",
        "damage": "High Impact / EX",
        "description": "Use your Stand’s power to launch high into the air."
      },
      {
        "key": "H",
        "name": "Deadly Shots",
        "type": "Attack",
        "cooldown": "7s",
        "damage": "Ranged Projectile",
        "description": "Draw your revolver for 1 EX bar and fire one heavy round at your cursor, then tap the move again after it hits while your Stand is out to have The World smack the target down for X damage at the cost of another bar and a 26 second cooldown. Ability Scaling: Damage scales 40% with Strength and 60% wi UPDATE 1.5: No longer combo extends."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 110,
        "ability": 110
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain The World: Alternative Universe in STAND OUT?",
        "a": "Obtainable by using an Opal Roka while having base The World active."
      },
      {
        "q": "What combat role does The World: Alternative Universe fulfill?",
        "a": "The World: Alternative Universe functions primarily as an authentic Zoner Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "jojosapiens",
    "name": "Jojosapiens",
    "canonicalUser": "Rohan / Jojo Historian",
    "jojoPart": "Part 9: The JOJOLands",
    "rarity": "Quest",
    "tier": {
      "pvp": "S",
      "raid": "A+",
      "farming": "S+"
    },
    "status": "Quest",
    "obtainMethod": "Unlocked exclusively by completing Major Tom's Space Oddity questline inside the Museum of Oahu (requires 45 unique Stands unlocked). Rewards the Jojosapiens Stand Chip; once unlocked, it can also be re-obtained from regular arrows (Nov 23 update).",
    "lore": "Jojosapiens is a powerful Stand possessed by Rohan / Jojo Historian in Part 9: The JOJOLands.",
    "image": "/images/stands/jojosapiens.webp",
    "combatRole": "Support",
    "passives": [
      {
        "name": "Unformed State & Two Transformation Forms",
        "description": "Starts in Unformed state taking +15% incoming damage and returning to Unformed upon death. Transform early via Imperfect JoJo (1 EX Bar, 8s CD: +5% damage, enables Survey Upgrades, continuous EX drain) or permanently until death at 42 Data via Ultimate JoJo (3 EX Bars, 45s CD: +15% damage, +10% speed, activates all 14 Survey Upgrades)."
      },
      {
        "name": "Doubled Data & 14 Survey Upgrades",
        "description": "Earn 4 Data per correct Questionnaire answer or 2 Data per full combo every 8s (doubled in Update 1). Every 3 Data grants 1 of 14 Survey Upgrades (up to 14 total; repeated picks upgrade Tiers I→III): Clean Copy, Second Draft, Open Book I-III, Bizarre Strength I-III, Land Survey I-III, Trick Question I-III, Flanking I-III, Cardboard Surveys I-III, Sticky Notes I-III, Rush Order, Blackout I-III, Paper Cut I-III, Carbon Paper I-III, and Paper Planes I-III."
      },
      {
        "name": "Dec 8–10 Form Swap Combat Tag Fix",
        "description": "Dec 8–10 hotfix prevented transforming between Unformed, Imperfect JoJo, and Ultimate JoJo from clearing active PvP combat tags."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Unformed / Manifested Combo",
        "type": "Attack",
        "description": "Fight alongside your unformed self (taking +15% incoming damage) until transforming via Imperfect JoJo or Ultimate JoJo. Full combo awards 2 Data (8s per target CD)."
      },
      {
        "key": "E",
        "name": "Survey Rush",
        "type": "Barrage",
        "cooldown": "9s",
        "description": "Barrage ahead with blockable arcing survey papers that cover hit opponents' screens in survey popups (upgradable with Cardboard Surveys, Sticky Notes, Paper Cut, and Paper Planes)."
      },
      {
        "key": "R",
        "name": "Final Answer",
        "type": "Heavy",
        "cooldown": "11s",
        "damage": "Guardbreak + Scenery",
        "description": "Dash forward and punch the target away, breaking guard and scenery (upgradable with Open Book, Bizarre Strength, Land Survey, Trick Question, Flanking, and Blackout)."
      },
      {
        "key": "T",
        "name": "Loose Papers",
        "type": "Utility",
        "cooldown": "6s",
        "description": "Throw up to 2 paper bundles lasting 15s each that trip and knock down the first enemy stepping on them (upgradable with Carbon Paper I-III)."
      },
      {
        "key": "Y",
        "name": "Questionnaire (In Combat)",
        "type": "Utility",
        "cooldown": "20s",
        "description": "Answer a JoJo trivia question within 8s for 4 Data (doubled from 2). Starts with 3 skips, recovering 1 skip per 3 correct answers."
      },
      {
        "key": "T (Hold) + E",
        "name": "Imperfect JoJo (Form 1)",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "cooldown": "8s",
        "description": "Manifest human form early with +5% damage and active Survey Upgrades until continuous EX drain empties your gauge or you cancel."
      },
      {
        "key": "T (Hold) + R",
        "name": "Ultimate JoJo (Form 2)",
        "type": "Awakening / EX",
        "exCost": "3 Bars",
        "cooldown": "45s",
        "description": "At 42 Data, transform into the Ultimate JoJo Human until death with +15% damage, +10% movement speed, and all 14 Survey Upgrades active simultaneously."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 100,
        "damage": 100,
        "ability": 100
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Jojosapiens in STAND OUT?",
        "a": "Awarded upon completing the dedicated research questline from Major Tom and town NPCs."
      },
      {
        "q": "What combat role does Jojosapiens fulfill?",
        "a": "Jojosapiens functions primarily as an authentic Support Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-10"
  },
  {
    "slug": "november-rain",
    "name": "November Rain",
    "canonicalUser": "Jodio Joestar",
    "jojoPart": "Part 9: The JOJOLands",
    "rarity": "Mythical",
    "tier": {
      "pvp": "S+",
      "raid": "S+",
      "farming": "S+"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items.",
    "lore": "November Rain is a powerful Stand possessed by Jodio Joestar in Part 9: The JOJOLands.",
    "image": "/images/stands/november-rain.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Heavy Droplets",
        "description": "Produces localized precipitation directly beneath its chassis with controllable gravitational mass, crushing grounded opponents."
      },
      {
        "name": "Crushing Downpour",
        "description": "Enemies caught within continuous rainfall suffer cumulative slowdown and lose jump height."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Hidden Piloting",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Use Ctrl while November Rain is unsummoned to move it quickly and leave it in position. You can use Make It Rain to summon it and start the downpour instantly. Taking a hit forces it to appear. If it is left beyond your range, it walks back to you."
      },
      {
        "key": "E",
        "name": "Pressure",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Enemies gain one stack of Pressure per second in your rain. At one stack, attacks are slowed. At two stacks, movement slows too. At three, the enemy is crushed and the stacks clear. Outside the rain, they lose one stack per second. Multiple rain sources do not stack quicker. ‌"
      },
      {
        "key": "R",
        "name": "Make It Rain",
        "type": "Attack",
        "cooldown": "8s",
        "damage": "Combative Strike",
        "description": "Toggle a downpour beneath November Rain. Enemies caught in it take steady damage, become Soaked and build Pressure. The rain passes through roofs and floors. Press again to stop. While piloting the unsummoned Stand, this summons it at that spot and starts the rain."
      },
      {
        "key": "T",
        "name": "Catch The Rainbow",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "users in your party, or players you have spared, can use your active downpour as a water source from up to 8 studs away, or 16 when the stand is larger."
      },
      {
        "key": "Y",
        "name": "Rainfall",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Rain falls beneath November Rain, passing through roofs and floors for up to 60 studs below its feet. It applies Soaked without Cold, puts out fires and enlarges puddles it lands in."
      },
      {
        "key": "F",
        "name": "Tilt",
        "type": "Attack",
        "cooldown": "12s",
        "damage": "Combative Strike",
        "description": "Only the stand tilts and fires a stream of rain; aiming does not turn the user’s body. Hold the skill to keep firing. The direction of the drops is aimable. Each drop briefly stuns, pushes enemies back, applies Soaked and builds Pressure. Rain that hits a flat ceiling leaves a puddle there for one minute. [Dec 10 Late Hotfix] Tilt can now be blocked.",
        "blockable": true
      },
      {
        "key": "G",
        "name": "Skewer",
        "type": "Attack",
        "cooldown": "10s",
        "damage": "Combative Strike",
        "description": "Stab the nearest enemy in reach with November Rain’s closest leg, koncking them down. Breaks guards, but can be perfect blocked. Deals 150% more damage while the Stand is enlarged. Deals bonus damage when the target is crushed by Pressure."
      },
      {
        "key": "H",
        "name": "Isolation Veil",
        "type": "Attack",
        "cooldown": "18s",
        "damage": "Combative Strike",
        "description": "Surround November Rain with a curtain of rain for 5 seconds. The rain stops all projectiles and forces thrown props straight down. While inside, you are also protected from two light melee attacks or one heavy hit before the curtain breaks. Higher ability extends the duration."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 110,
        "ability": 110
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Tilt (F) can now be blocked following the Dec 10 late hotfix, reducing free pressure against blocking opponents",
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain November Rain in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items."
      },
      {
        "q": "Can November Rain's Tilt be blocked?",
        "a": "Yes. Per the December 10 late UPDATE 2 hotfix, November Rain's Tilt (F) is now blockable."
      },
      {
        "q": "What combat role does November Rain fulfill?",
        "a": "November Rain functions primarily as an authentic Zoner Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-19"
  },
  {
    "slug": "highway-star",
    "name": "Highway Star",
    "canonicalUser": "Yuya Fungami",
    "jojoPart": "Part 4: Diamond is Unbreakable",
    "rarity": "Mythical",
    "tier": {
      "pvp": "S+",
      "raid": "S",
      "farming": "S"
    },
    "status": "Playable",
    "obtainMethod": "Story-Locked Arrow Stand: Defeat Highway Star in Storyline Quest Chapter 8 first to unlock rolls. Once unlocked, roll via Mysterious Arrows (~5.0% Mythical), Lucky Arrows (22.1%), Bizarre Arrows (37.7%), or Mysterious Arrow [Part 4] (~11.88% equal chance among 8 non-Pinnacle Part 4 Arrow Stands).",
    "lore": "Yuya Fungami's long-range pursuit Stand tracks foes by scent across 600 studs, splits into a wall-climbing pack of feet, and drains enemies' life Nutrients to heal its user.",
    "image": "/images/stands/highway-star.webp",
    "combatRole": "Speed / Hit-and-Run",
    "passives": [
      {
        "name": "Scent Tracking (600 Studs)",
        "description": "Enemies tagged by Scent Trap, Footprint Flurry, or DEEEEP SNIFF appear on your Scent List and glow through walls. Pursuit chases marked targets anywhere within 600 studs. Becoming Soaked (rain/hydrant/November Rain) washes Scent off!"
      },
      {
        "name": "Nutrients Gauge (0–100)",
        "description": "Attacking and draining fills Nutrients up to 100, passively healing you while summoned (fades after 6s out of combat). Warning: below 60 Nutrients you take +20% damage and move -15% slower! At 100 Nutrients, your next Scent Trap or Nutrient Siphon empowers and resets gauge to 60."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Barrage (Nov 22 Combo Extender)",
        "type": "Barrage",
        "cooldown": "14s",
        "damage": "Multi-Hit + Combo Extend",
        "description": "Unleashes a rapid flurry of punches. Per the Nov 22 Update 1 patch, Highway Star's Barrage now cleanly combo-extends into M1 strings and Nutrient Siphon!"
      },
      {
        "key": "E",
        "name": "Scent Trap (Fake Arrow / Coated Prop)",
        "type": "Utility",
        "cooldown": "30s",
        "damage": "Trap Drain + 3-Min Scent",
        "description": "Coat a throwable in scent (up to 2 props) or drop a fake Mysterious Arrow on the ground (1 at a time, lasts 1 min). Any player touching the trap takes drain/slow and is Scented for 3 minutes."
      },
      {
        "key": "R",
        "name": "Pursuit (600-Stud Homing Chase)",
        "type": "Attack",
        "cooldown": "28s",
        "range": "600 Studs",
        "parriable": true,
        "description": "Tap to send Highway Star chasing your selected Scented target within 600 studs, draining HP & Nutrients on contact (Hold to cycle scents/recall). Only a Perfect Block right as the feet land turns them away—cast from Pilot Mode (-15% pilot speed Nov 22) to send the pack hunting while you roam!"
      },
      {
        "key": "T",
        "name": "Nutrient Siphon",
        "type": "Heavy",
        "cooldown": "18s",
        "damage": "Drain Grab + 30% Execute Heal",
        "description": "Grab an enemy to siphon HP and stack Withered (held longer on Scented foes). Using Nutrient Siphon on a downed enemy executes them and restores 30% of your max HP."
      },
      {
        "key": "Hold E",
        "name": "Foot Form & Wall Climb",
        "type": "Movement",
        "cooldown": "3s",
        "description": "Hold Summon (E) to split into a pack of feet moving 75% faster in Pilot and climbing any wall automatically. Hold again to reform. (Mobile Highway Star bug fixed Nov 22.)"
      },
      {
        "key": "H (Foot Form)",
        "name": "Footprint Flurry",
        "type": "Barrage",
        "cooldown": "14s",
        "damage": "Life-Drain Flurry + Knockback",
        "description": "While split into Foot Form, unleashes a flurry of feet that applies Scented, occasionally heals you, and knocks targets back on the last hit."
      },
      {
        "key": "Hold T + G",
        "name": "I'm so Handsome [2 Bars] (Nov 22 Tuned)",
        "type": "Awakening / EX",
        "cooldown": "70s",
        "exCost": "2 EX Bars",
        "description": "Strike a pose to restore 18% of your maximum HP (adjusted from 25% in Nov 22 Update 1) and instantly gain +40 Nutrients to escape the sub-60 penalty. Getting hit mid-pose cancels both rewards."
      },
      {
        "key": "Hold T + H",
        "name": "DEEEEP SNIFF [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "120s",
        "exCost": "3 EX Bars",
        "range": "1,000 Studs (Out of Combat)",
        "description": "Marks all player enemies within 1,000 studs as Scented for 6 full minutes (ignores wild seals/animals per Oct 26 patch). Only usable outside active combat."
      },
      {
        "key": "Hold T + V",
        "name": "Footprint Storm [2 Bars] (UPDATE 2 Buff)",
        "type": "Awakening / EX",
        "cooldown": "40s",
        "exCost": "2 EX Bars",
        "damage": "Slightly Reduced Trapping Wave",
        "description": "Sweeps a tidal wave of feet forward that traps, drains, and hurls enemies (more hits on Scented targets), leaving draining/slowing feet for 4 seconds. UPDATE 2 lowered the cost from 3 EX Bars down to 2 EX Bars with slightly reduced damage, while Scent Trap deals significantly higher drain damage."
      }
    ],
    "abilityScaling": [
      "Ability points improve Pursuit tracking chase pressure, Footprint Storm drain ticks, and Nutrient regeneration sustain.",
      "High Health investment leverages percentage max-HP heals (30% on Siphon execute, 18% on I'm so Handsome).",
      "Damage/Strength amplifies Nov 22's combo-extending Barrage strings."
    ],
    "recommendedBuild": {
      "points": {
        "health": 113,
        "damage": 87,
        "ability": 100
      },
      "subAbility": "Hamon (Caesar Path) or Vampire",
      "synergyNotes": "113 Health maximizes percentage healing from Nutrient Siphon executes (30% Max HP) and I'm so Handsome (18% Max HP), while 87 Damage / 100 Ability capitalizes on combo-extending Barrage, boosted Scent Trap damage, and 2-EX Footprint Storm (UPDATE 2)."
    },
    "pros": [
      "Relentless 600-stud Pursuit & 1,000-stud DEEEEP SNIFF make escaping impossible in open worlds",
      "Nov 22 Barrage combo-extension makes close-range 1v1 duels vastly stronger",
      "High sustain via Nutrient Siphon (30% downed execute heal) and I'm so Handsome (+40 Nutrients)",
      "Drop-farmable directly via Highway Star Stand Chip in the Highway Star Raid"
    ],
    "cons": [
      "Below 60 Nutrients triggers a punishing +20% damage taken / -15% speed vulnerability",
      "Becoming Soaked (Catch The Rainbow / November Rain / Hydrants) completely washes Scent marks away",
      "Taking a hit mid-pose cancels I'm so Handsome's 18% heal and 40 Nutrients"
    ],
    "faqs": [
      {
        "q": "What rarity is Highway Star and how do you unlock it in STAND OUT?",
        "a": "Highway Star is a Mythical Stand (Part 4). Roll it from Mysterious Arrows (~13.9% Mythic tier), Lucky Arrows (22.1%), Bizarre Arrows (37.7%), Part 4 Focus Arrows, or farm its Stand Chip from the Highway Star Raid (started outside Museum of Oahu)."
      },
      {
        "q": "Did Highway Star change in Update 1 (Nov 22)?",
        "a": "Yes: Barrage now combo extends cleanly, I'm so Handsome healing adjusted from 25% to 18% max HP (+40 Nutrients), Pilot movement speed decreased by 15%, and mobile bugs were fixed."
      },
      {
        "q": "How do you stop Highway Star's Pursuit feet?",
        "a": "Perfect Block (F) right at the moment the Pursuit feet touch you to deflect them, or wash off Scent/Pursuit feet using Soaked status (fire hydrants, Rain, November Rain) or a fast-moving vehicle."
      }
    ],
    "verifiedDate": "2026-12-04",
    "seoTitle": "Highway Star Stand Out – Mythical Rarity, Pursuit Chase & 300 SP Build",
    "seoDescription": "Highway Star (Mythical Stand) guide in Roblox STAND OUT: 600-stud Scent Pursuit, Nutrient heal thresholds, Nov 22 Barrage combo-extend & 18% EX heal, Foot Form climb & Raid Chip guide.",
    "showcaseImages": [
      {
        "src": "/images/stands/highway-star-pose.webp",
        "alt": "Yuya Fungami Highway Star pose in Roblox STAND OUT",
        "title": "Highway Star Pose",
        "caption": "Mythical Part 4 pursuit Stand with 600-stud Scent chase and Nutrient drain.",
        "width": 262,
        "height": 371
      },
      {
        "src": "/images/stands/highway-star-pursuit-feet.webp",
        "alt": "Highway Star Pursuit homing feet chasing a Scented enemy in STAND OUT",
        "title": "Pursuit Homing Chase",
        "caption": "Autonomously tracks marked targets up to 600 studs until Perfect Blocked.",
        "width": 269,
        "height": 257
      },
      {
        "src": "/images/stands/highway-star-nutrient-siphon.webp",
        "alt": "Highway Star Nutrient Siphon drain & execute heal in STAND OUT",
        "title": "Nutrient Siphon & Gauge",
        "caption": "Keeps Nutrients above 60 to avoid vulnerability and executes downed foes for 30% HP.",
        "width": 359,
        "height": 122
      },
      {
        "src": "/images/stands/highway-star-foot-form.webp",
        "alt": "Highway Star Foot Form wall climbing & Footprint Flurry in STAND OUT",
        "title": "Foot Form (Wall Climb)",
        "caption": "Hold E to split into 75%-faster wall-climbing feet with Footprint Flurry.",
        "width": 289,
        "height": 212
      }
    ],
    "combatGuide": {
      "quickSummary": "Never summon Highway Star blindly into a brawl below 60 Nutrients—charge Nutrients with quick Barrage -> Nutrient Siphon combos or safe I'm so Handsome poses, tag victims with Scent Traps, and let Pursuit + Footprint Storm wear runners down.",
      "bestCombos": [
        {
          "name": "Nov 22 Barrage Sustain Chain",
          "sequence": "M1 x3 → LMB Barrage (Combo Extends!) → M1 x2 → T (Nutrient Siphon) → E (Scent Trap Follow)",
          "notes": "Takes full advantage of Nov 22's Barrage combo-extension buff to rapidly top off Nutrients past 60+."
        },
        {
          "name": "600-Stud Bounty Hunter Loop",
          "sequence": "Hold T + H (DEEEEP SNIFF Out of Combat) → Ctrl Pilot / R (Pursuit Chase) → Hold T + V (Footprint Storm)",
          "notes": "Marks entire districts for 6 minutes so Pursuit hunts hiding Gang enemies cleanly."
        }
      ],
      "pvpStrategy": "Watch your Nutrient bar! Stay above 60 Nutrients at all times; if trapped below 60 in a bad trade, disengage briefly with Foot Form wall-climbing (Hold E) and recover +40 Nutrients with I'm so Handsome safely behind cover.",
      "pveStrategy": "Incredible for Gang Wars and Raid sustain—executing downed enemies with Nutrient Siphon refunds 30% Max HP without touching healing items.",
      "howToCounter": [
        "Trigger Soaked status (walk into Catch The Rainbow/November Rain water or open fire hydrants) to wash off Scent immediately!",
        "Perfect Block (`F`) right as Pursuit's homing feet reach you—that is the only way to bounce them off cleanly.",
        "Rush Highway Star whenever its Nutrients drop below 60 (+20% extra damage taken!) or hit it mid-pose to cancel I'm so Handsome."
      ],
      "recommendedItems": [
        "Highway Star Stand Chip (Guaranteed unlock source from Highway Star Raid)",
        "High-HP Set Pieces (scales 30% execute & 18% pose heal thresholds)"
      ],
      "commonMistakes": [
        "Fighting at 0–50 Nutrients with your Stand out—you suffer +20% damage taken and -15% speed.",
        "Posing for I'm so Handsome within enemy dash range (1 hit cancels both heal and Nutrients).",
        "Chasing Catch The Rainbow / November Rain with Scent when water abilities instantly wash your Scent tag off."
      ]
    }
  },
  {
    "slug": "mandom",
    "name": "Mandom",
    "canonicalUser": "Ringo Roadagain",
    "jojoPart": "Part 7: Steel Ball Run",
    "rarity": "Mythical",
    "tier": {
      "pvp": "S+",
      "raid": "A",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Rollable from Mysterious Arrows (Mythical tier), Lucky Arrows (22.1% Mythical tier), or Bizarre Arrows (37.7% Mythical tier).",
    "lore": "“Welcome… to the 'True Man's World.'” Ringo Roadagain rewinds time by exactly six seconds to reset fatal mistakes, reposition behind attackers, and trade deadly close- and long-range revolver shots.",
    "image": "/images/stands/mandom.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Six-Second Temporal Undo (Combat Rewind)",
        "description": "Rewind restores your exact HP and physical location from 6 seconds prior (cannot rewind held throwables per Oct 26 patch; Watch Set is cancelable early). Note: Vampire Nov 22 execution drain permanently finishes downed targets so Mandom/CD cannot revive them."
      },
      {
        "name": "Dual Revolver + Up-Close Shovel Kit",
        "description": "Combines long-range hitscan Deadeye/Ol' Reliable revolver pokes with Update 1 close-range EX brawling (Shovel Slam & Point Blank, usable even with Stand off as of Nov 22!)."
      },
      {
        "name": "UPDATE 1.5 Lock Synergy",
        "description": "Mandom's 6-second Rewind now successfully cleanses and rewinds accumulated stacks inflicted by Tamami Kobayashi's The Lock."
      }
    ],
    "moveset": [
      {
        "key": "LMB / M2",
        "name": "Revolver Strikes / Melee",
        "type": "Attack",
        "damage": "Hybrid Gun/Melee Strikes",
        "description": "Standard combo sequence while spacing for revolver shots or close-range shovel punishes."
      },
      {
        "key": "E",
        "name": "Rewind (6 Seconds)",
        "type": "Utility",
        "cooldown": "45s",
        "specialEffects": "Restores HP & Position",
        "description": "Turns back the wristwatch dial by 6 seconds, instantly restoring your health and position from 6 seconds earlier—perfect for undoing heavy beatdowns or resetting off edges."
      },
      {
        "key": "R",
        "name": "Ol' Reliable [BASIC ATTACK]",
        "type": "Attack",
        "cooldown": "28s",
        "damage": "Fast Revolver Shot",
        "description": "Draws Ringo's revolver and fires a crisp mid-to-long-range projectile at your cursor."
      },
      {
        "key": "T",
        "name": "Deadeye",
        "type": "Attack",
        "cooldown": "35s",
        "damage": "High-Burst Aimed Shot",
        "description": "Takes careful aim before firing a devastating revolver round to punish healing, posing, or distant zoners."
      },
      {
        "key": "Y",
        "name": "Watch Set (Cancelable)",
        "type": "Utility",
        "cooldown": "70s",
        "specialEffects": "Forced AoE Rewind",
        "description": "Starts a countdown timer while letting you move and fight freely. When the watch expires, both you and nearby enemies rewind cleanly back 6 seconds (cancelable early per Oct 24 patch)."
      },
      {
        "key": "Hold T + G",
        "name": "Shovel Slam [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "18s",
        "exCost": "1 EX Bar",
        "blockable": false,
        "parriable": true,
        "damage": "10–22 DMG (80% STR / 20% ABL)",
        "description": "Added in Update 1 (usable without Stand out per Nov 22!). Slams a heavy shovel downward to break guard and send opponents tumbling forward. Can be Perfect Blocked."
      },
      {
        "key": "Hold T + H",
        "name": "Point Blank [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "22s",
        "exCost": "2 EX Bars",
        "blockable": false,
        "parriable": true,
        "damage": "8–18 DMG (80% STR / 20% ABL)",
        "description": "Added in Update 1 (usable without Stand out per Nov 22!). Grabs an opponent straight through guard and fires at point-blank range, leaving them stunned right within M1 follow-up distance. Can be Perfect Blocked."
      },
      {
        "key": "Hold T + V",
        "name": "TRUE MAN'S WORLD [5 Bars]",
        "type": "Awakening / EX",
        "cooldown": "90s",
        "exCost": "5 EX Bars",
        "specialEffects": "30s Anti-Death / Instant Bleedout Revive",
        "description": "Spends all 5 EX bars to cheat death for 30 seconds: taking lethal damage triggers an automatic 6-second rewind (repositioning nearby foes too), or cast during bleedout for an instant revive!"
      }
    ],
    "abilityScaling": [
      "Both Update 1 EX moves (Point Blank 8–18 DMG and Shovel Slam 10–22 DMG at 166 STR) scale 80% with Strength (Damage) and 20% with Ability.",
      "Ability points improve rewind/gun utility scaling while Strength carries lethal pistol + shovel combos."
    ],
    "recommendedBuild": {
      "points": {
        "health": 106,
        "damage": 107,
        "ability": 87
      },
      "subAbility": "Hamon (Caesar Path) or Vampire",
      "synergyNotes": "Because Update 1's Point Blank and Shovel Slam scale 80% with Strength and 20% with Ability, split stats across 80 Health, 80 Damage, and 65 Ability. High Health maximizes how much HP Rewind recovers after eating an enemy's 5-EX ultimate!"
    },
    "pros": [
      "S+ Ranked PvP mindgames: 6s Rewind resets opponent ultimates and restores lost HP",
      "TRUE MAN'S WORLD (5 EX) prevents lethal executions and revives out of bleedout",
      "Update 1 Shovel Slam (1 EX) and Point Blank (2 EX) give Mandom true guardbreak & grab pressure even Standless",
      "Deadeye + Ol' Reliable threaten from long range with Left Alt Shiftlock"
    ],
    "cons": [
      "Long base cooldowns across Rewind (45s), Deadeye (35s), and Watch Set (70s)",
      "Vampire blood drain execution (Nov 22) permanently kills downed enemies before Mandom can rewind-revive",
      "Shovel Slam and Point Blank can both be Perfect Blocked by sharp defenders"
    ],
    "faqs": [
      {
        "q": "What rarity is Mandom and how do you get it in STAND OUT?",
        "a": "Mandom is a Mythical Stand (Part 7), obtainable from Mysterious Arrows (~13.9% Mythic pool), Lucky Arrows (22.1% Mythical rate), or Bizarre Arrows (37.7% Mythical rate)."
      },
      {
        "q": "How does Mandom's Rewind work in STAND OUT?",
        "a": "Pressing E (Rewind, 45s CD) snaps you back to the exact health total and physical coordinates you held 6 seconds earlier. Watch Set (Y, 70s) rewinds both you and nearby foes after a countdown, while TRUE MAN'S WORLD (5 EX) automatically rewinds lethal hits for 30s."
      },
      {
        "q": "What new moves did Mandom get in Update 1?",
        "a": "Studio Umbra added two EX melee moves: Shovel Slam (1 EX Bar, 18s CD, guardbreak, 10–22 DMG) and Point Blank (2 EX Bars, 22s CD, grab through block, 8–18 DMG)—both fixed on Nov 22 to work even while Standless!"
      }
    ],
    "verifiedDate": "2026-12-04",
    "seoTitle": "Mandom Stand Out – Mythical Rarity, 6s Rewind, EX Moves & Build",
    "seoDescription": "Complete Mandom guide (Mythical Stand) in Roblox STAND OUT: 6-second Rewind & Watch Set mechanics, Deadeye sniping, Update 1 Point Blank (2 EX) & Shovel Slam (1 EX), True Man's World (5 EX) & 300 SP build.",
    "showcaseImages": [
      {
        "src": "/images/stands/mandom-pose.webp",
        "alt": "Ringo Roadagain Mandom pose in Roblox STAND OUT",
        "title": "Mandom Pose",
        "caption": "Mythical Part 7 time-rewinding Stand of Ringo Roadagain.",
        "width": 720,
        "height": 276
      },
      {
        "src": "/images/stands/mandom-rewind.webp",
        "alt": "Mandom 6-second Rewind restoring HP and position in STAND OUT",
        "title": "Rewind (45s CD)",
        "caption": "Rewinds 6 seconds back in time, undoing heavy burst damage and bad trades.",
        "width": 252,
        "height": 315
      },
      {
        "src": "/images/stands/mandom-deadeye.webp",
        "alt": "Mandom Deadeye revolver snipe shot in STAND OUT",
        "title": "Deadeye & Ol' Reliable",
        "caption": "High-impact revolver poke forcing opponents to block or close distance.",
        "width": 314,
        "height": 287
      },
      {
        "src": "/images/stands/mandom-shovel-slam.webp",
        "alt": "Mandom Shovel Slam 1 EX Bar guardbreak move in STAND OUT",
        "title": "Shovel Slam (1 EX)",
        "caption": "Nov 22 Update 1 guardbreak usable even without summoning Stand.",
        "width": 235,
        "height": 262
      }
    ],
    "combatGuide": {
      "quickSummary": "Mandom turns every duel into two fights per healthbar: bait enemy high-cooldown bursts, hit Rewind (E) 5 seconds later to return to full HP, and punish defensive turtling with Update 1's Shovel Slam (1 EX) and Point Blank (2 EX).",
      "bestCombos": [
        {
          "name": "Update 1 Guardbreak Grab",
          "sequence": "Deadeye (Force Block) → Hold T + G (Shovel Slam GB) → M1 x3 → Hold T + H (Point Blank 2 EX)",
          "notes": "Punishes opponents trying to block Deadeye; Point Blank grabs through any lingering guard for a clean reset."
        },
        {
          "name": "True Man's Second Life Bait",
          "sequence": "Activate Watch Set (Y) → Trade Heavies → E (Rewind) or Hold T + V (True Man's World at Low HP)",
          "notes": "Stacks Watch Set positioning mindgames with full-HP Rewind recovery to drain opponent cooldowns."
        }
      ],
      "pvpStrategy": "Count 4–5 seconds in your head whenever you engage. If you eat a Time Stop or Beatdown at high HP, immediately hit Rewind (E) the moment stun ends to snap back to healthy HP. Never rewind at low HP if you were ALREADY low HP 6 seconds earlier!",
      "pveStrategy": "Deadeye pokes bosses safely from rooftops while Shovel Slam breaks blocking Raid NPCs cleanly.",
      "howToCounter": [
        "Press `F` accurately to Perfect Block Shovel Slam and Point Blank—both are PB-able!",
        "In Vampire matchups, drain downed Mandom users immediately (Nov 22 mechanic) so TRUE MAN'S WORLD cannot revive them.",
        "Wait for Rewind (45s cooldown!) to be spent before committing 4–5 EX Bar ultimates like Star Platinum/King Crimson Time Erase."
      ],
      "recommendedItems": [
        "Caesar Hamon or Vampire Sub-Ability",
        "Jotaro / High-Damage Set (80% Strength scaling on EX shovel/pistol moves)"
      ],
      "commonMistakes": [
        "Rewinding AFTER spending 6 seconds running away already low HP—Rewind restores whatever HP you had 6 seconds ago!",
        "Standing motionless after setting Watch Set instead of actively flanking.",
        "Trying to pick up throwables mid-Rewind (auto-drops at arrival per Oct 26 patch)."
      ]
    }
  },
  {
    "slug": "white-album",
    "name": "White Album",
    "canonicalUser": "Ghiaccio",
    "jojoPart": "Part 5: Golden Wind",
    "rarity": "Mythical",
    "tier": {
      "pvp": "S+",
      "raid": "S",
      "farming": "S"
    },
    "status": "Playable",
    "obtainMethod": "Released in UPDATE 1.5 (November 29, 2026) inside the Part 5 Arrow Pool. Rollable via Mysterious Arrows (~5.0% Mythical tier), Lucky Arrows (22.1% Mythical tier), Bizarre Arrows (37.7% Mythical tier), or Mysterious Arrow [Part 5] (~11.88% equal chance among the 8 non-Pinnacle Part 5 Arrow Stands).",
    "lore": "Break apart! Ghiaccio of La Squadra fights inside a cryokinetic suit of armor, skating across frozen pavement—and even freezing the air itself with Gently Weeps to bounce bullets back.",
    "image": "/images/stands/white-album.webp",
    "poseImage": "/images/stands/white-album-pose.webp",
    "combatRole": "Offense",
    "passives": [
      {
        "name": "Ice Armor (+15% Dash / +15% M1 / +10% DR / +20% Guard & Hazard Immunity)",
        "description": "Wearing White Album's ice suit grants +15% dash power, +15% M1 damage, +10% damage resistance, and +20% guard capacity. It also regulates body temperature—preventing The Grateful Dead's Aging buildup and blocking extreme heat/cold temperature swings inside the 77 Rings Raid."
      },
      {
        "name": "Chilled & Deep Freeze (225 Stacks)",
        "description": "Cryokinetic attacks build Chilled stacks on enemies, progressively slowing movement, attack speed, and health regeneration. Reaching 225 Chilled freezes the target solid. Hitting Frozen/leg-frozen enemies with a knockback shatters the ice for +2.375 bonus damage and executes low-HP foes on lethal knockbacks."
      },
      {
        "name": "Skates & Frozen Vehicles",
        "description": "Walk and dash over ice trails without slipping while gliding across water with Ice Skating. Skating over or leaving ice ahead of vehicles applies frost buildup until they freeze to a complete stop."
      }
    ],
    "moveset": [
      {
        "key": "LMB / M2",
        "name": "Armored Ice Strikes",
        "type": "Attack",
        "damage": "+15% M1 damage via Ice Armor passive",
        "description": "Close-range punches reinforced by White Album's +15% M1 passive damage bonus, chaining smoothly after leg freezes from Sub Zero."
      },
      {
        "key": "Barrage",
        "name": "Ice Barrage (UPDATE 2 Buff)",
        "type": "Barrage",
        "cooldown": "23s",
        "specialEffects": "+1 Chilled stack per hit; finisher ragdolls | Blockable until finisher",
        "description": "Unleash a flurry of freezing punches that stack +1 Chilled per hit. Following UPDATE 1.5's barrage rework, hits are blockable until the ragdoll knockback finisher, and UPDATE 2 buffed Ice Barrage's overall damage output."
      },
      {
        "key": "Primary",
        "name": "Shattering Cold",
        "type": "Heavy",
        "cooldown": "18s",
        "damage": "11.4–20.9 (80% Ability / 20% Strength)",
        "specialEffects": "Hyperarmor throughout the hook",
        "description": "Surge forward with hyperarmor to land a devastating icy hook dealing 11.4–20.9 damage and slamming opponents off their feet. Shatters frozen legs or triggers execute on lethal knockback."
      },
      {
        "key": "Secondary",
        "name": "Arabesque Chill",
        "type": "Attack",
        "cooldown": "18s",
        "damage": "13.11–24.04 total (80% Ability / 20% Strength)",
        "specialEffects": "+20 Chilled total (8 on punch + 12 on kick)",
        "description": "Stagger an opponent with a crisp punch (+8 Chilled) followed immediately by a launching kick (+12 Chilled), dealing 13.11–24.04 combined damage and resetting space."
      },
      {
        "key": "Area Control",
        "name": "Sub Zero",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "5.7–15.2 (+2.375 Shatter bonus; executes lethal knockbacks)",
        "specialEffects": "Leg Freeze + +20 Chilled",
        "description": "Stomp the ground to launch a floor wave of jagged ice that freezes an enemy's legs (+20 Chilled). Knocking back frozen targets adds 2.375 shatter damage and executes enemies when the knockback hit would be lethal."
      },
      {
        "key": "Mobility",
        "name": "Ice Skating (Tap / Hold Ramp)",
        "type": "Movement",
        "cooldown": "Tap / Hold",
        "damage": "Ramp deals 7.6–20.9 (80% Ability / 20% Strength)",
        "specialEffects": "Crosses water, freezes vehicles",
        "description": "Tap to glide quickly along an ice path—even straight across open water—or hold to skate up an ascending ice ramp (7.6–20.9 damage). Landing any direct hit dealing more than 1 damage ends the glide."
      },
      {
        "key": "EX [3 Bars]",
        "name": "Titanic",
        "type": "Awakening / EX",
        "exCost": "3 Bars",
        "cooldown": "30s",
        "damage": "15.2–36.1 (80% Ability / 20% Strength)",
        "description": "Smash the ground to unleash a surging wave of towering ice blocks straight ahead, punishing linear lanes for 15.2–36.1 damage."
      },
      {
        "key": "EX [1 Bar]",
        "name": "Gently Weeps",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "cooldown": "30s",
        "specialEffects": "Redirects almost ANY projectile + AoE Chilling Fog",
        "description": "Supercool the surrounding air to redirect almost any incoming projectile—turning zoner barrages like Six Pistols, Emperor, or knife throws right back—while surrounding enemies accumulate Chilled inside the frost fog."
      }
    ],
    "abilityScaling": [
      "All primary ice skills scale 80% Ability / 20% Strength: Sub Zero (5.7–15.2), Ice Skating Ramp (7.6–20.9), Shattering Cold (11.4–20.9), Arabesque Chill (13.11–24.04), and Titanic (15.2–36.1).",
      "Ice Armor provides passive +15% M1 damage, +15% dash power, +10% damage resistance, and +20% guard capacity independent of point allocation.",
      "Shatter bonus deals +2.375 extra damage when knocking back enemies with Sub Zero leg-freeze."
    ],
    "recommendedBuild": {
      "points": {
        "health": 107,
        "damage": 47,
        "ability": 146
      },
      "subAbility": "Vampire (or Caesar / Zeppeli Hamon)",
      "synergyNotes": "Because Shattering Cold, Arabesque Chill, Sub Zero, Ice Skating ramps, and Titanic all scale 80% Ability / 20% Strength, push Ability to 100–115 at Level 100 (300 SP) while letting Ice Armor's passive +15% M1 / +10% DR / +20% Guard anchor your close-range brawls."
    },
    "pros": [
      "Loaded passive suit bonuses (+15% dash power, +15% M1 damage, +10% damage resistance, +20% guard capacity)",
      "Gently Weeps (1 EX) completely invalidates projectile zoners like Emperor, Six Pistols, and TW knives",
      "Complete immunity to Aging (Grateful Dead) and 77 Rings Raid thermal hazards",
      "Unmatched arena mobility via water-crossing Ice Skating + strong hyperarmor trading on Shattering Cold"
    ],
    "cons": [
      "Only 2 EX moves total, leaving burst awakenings heavily tied to Titanic's 3-Bar cost and 30s cooldown",
      "Sub Zero's execute and Chilled stacks reward multi-hit setup; direct hits exceeding 1 damage cancel Ice Skating glides",
      "After UPDATE 1.5 buff-stacking falloff, stacking extra DR accessories gives diminishing returns on top of Ice Armor"
    ],
    "faqs": [
      {
        "q": "Can Gently Weeps reflect Six Pistols and Emperor bullets?",
        "a": "Yes! Officially, Gently Weeps freezes the surrounding air for 1 EX Bar (30s cooldown) to redirect almost any projectile thrown at you while applying Chilled stacks inside its fog—making White Album a premier counterpick against ranged Stands."
      },
      {
        "q": "Does White Album actually counter Aging and 77 Rings Raid temperature?",
        "a": "Yes. White Album's Ice Armor passive explicitly regulates your body temperature, protecting you from The Grateful Dead's Aging buildup and stopping heat or cold from shifting your temperature bar in the 77 Rings Raid."
      },
      {
        "q": "Should I invest SP into Strength or Ability for White Album?",
        "a": "Invest heavily in Ability. Every major cryokinetic move—Shattering Cold, Arabesque Chill, Sub Zero, Ice Skating ramp, and Titanic—scales 80% Ability / 20% Strength, while Ice Armor already boosts M1 punches passively by +15%."
      }
    ],
    "verifiedDate": "2026-12-04",
    "seoTitle": "White Album Stand Out – Mythical Part 5 Moveset, Gently Weeps & Odds",
    "seoDescription": "Complete White Album guide for Roblox STAND OUT UPDATE 1.5: Ice Armor passives, Gently Weeps projectile reflection, Titanic (3 EX), 77 Rings immunity, 37.7% Bizarre / 11.88% Part 5 odds & Ability build.",
    "showcaseImages": [
      {
        "src": "/images/stands/white-album-pose.webp",
        "alt": "Ghiaccio White Album Stand pose in Roblox STAND OUT",
        "title": "White Album Ice Armor",
        "caption": "Passive +15% dash, +15% M1 damage, +10% DR, +20% guard, and 77 Rings temperature immunity.",
        "width": 307,
        "height": 409
      },
      {
        "src": "/images/stands/white-album-shattering-cold.webp",
        "alt": "White Album Shattering Cold hyperarmor hook in STAND OUT",
        "title": "Shattering Cold (18s CD)",
        "caption": "Hyperarmor ice hook dealing 11.4–20.9 damage (80% Ability / 20% Strength).",
        "width": 323,
        "height": 221
      },
      {
        "src": "/images/stands/white-album-ice-skating.webp",
        "alt": "White Album Ice Skating water glide and ramp in STAND OUT",
        "title": "Ice Skating & Sub Zero",
        "caption": "Skate across water, freeze vehicles, and stomp legs for Sub Zero shatter executes.",
        "width": 304,
        "height": 336
      },
      {
        "src": "/images/stands/white-album-gently-weeps.webp",
        "alt": "White Album Gently Weeps 1 EX projectile redirect in STAND OUT",
        "title": "Gently Weeps (1 EX Bar)",
        "caption": "Freeze the air for 30s cooldown to redirect incoming projectiles back at zoners.",
        "width": 287,
        "height": 217
      }
    ],
    "combatGuide": {
      "quickSummary": "Use Ice Skating + Ice Armor's +15% dash power to force close-range trades, trap legs with Sub Zero, armor through counter-pokes with Shattering Cold, and pop 1-EX Gently Weeps on command whenever zoners load bullets or knives.",
      "bestCombos": [
        {
          "name": "Sub Zero Leg Shatter",
          "sequence": "Sub Zero (+20 Chilled leg freeze) -> M1 x3 -> Shattering Cold OR Arabesque Chill",
          "notes": "Knockback shatters frozen legs for +2.375 bonus damage and triggers automatic execution on lethal hits."
        },
        {
          "name": "Zoner Shutdown Push",
          "sequence": "Gently Weeps (1 EX) -> Hold Ice Skating toward ranged target -> Arabesque Chill -> Ice Barrage",
          "notes": "Redirects gunfire/knives mid-chase while layering massive Chilled slowdown inside the fog."
        },
        {
          "name": "Mid-Range Wall Punish",
          "sequence": "Sub Zero -> Titanic (3 EX, 15.2–36.1 dmg) -> Follow-up Ice Skating Ramp",
          "notes": "Locks movement speed down with Chilled before dropping maximum Ability-scaled wave damage."
        }
      ],
      "pvpStrategy": "Leverage Ice Armor's +20% higher guard capacity to bait reckless guard-pressure, armor straight through slow starters with Shattering Cold, and remember Gently Weeps costs just 1 EX Bar—making White Album miserable for Hol Horse (Emperor), Mista (Six Pistols), and TW/TWAU knife spam.",
      "pveStrategy": "Because Ice Armor nullifies extreme heat and cold inside the 77 Rings Raid and ignores Aging, White Album is one of the safest solo-raid Mythicals. Skate past slow melee packs, group NPCs inside Gently Weeps fog, and cleave lines with Titanic.",
      "howToCounter": [
        "Do not fire projectiles while Gently Weeps fog is active—bait the 30s cooldown first or switch to melee sub-abilities.",
        "Respect Shattering Cold's hyperarmor during exchanges; block or space back rather than trading M1s inside its hook frames.",
        "Watch your Chilled stack buildup (225 = full freeze) and avoid eating knockback at low HP while leg-frozen from Sub Zero."
      ],
      "recommendedItems": [
        "Mysterious Arrow [Part 5]",
        "Bizarre Arrow (37.7% Mythical)",
        "White Album Armor Set",
        "Sub Zero / Frozen Utility"
      ],
      "commonMistakes": [
        "Pouring 100+ SP into Strength—all of White Album's active skills are 80% Ability / 20% Strength.",
        "Wasting Gently Weeps at zero threat distance instead of saving it as a 1-EX counter against gunfire or knives.",
        "Over-stacking defensive accessories expecting uncapped immortality after UPDATE 1.5's buff-stacking falloff."
      ]
    }
  },
  {
    "slug": "heavens-door",
    "name": "Heaven's Door",
    "canonicalUser": "Rohan Kishibe",
    "jojoPart": "Part 4: Diamond is Unbreakable",
    "rarity": "Mythical",
    "tier": {
      "pvp": "S",
      "raid": "S",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 4 focus items.",
    "lore": "Heaven's Door is a powerful Stand possessed by Rohan Kishibe in Part 4: Diamond is Unbreakable.",
    "image": "/images/stands/heavens-door.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Stand Aura",
        "description": "Intrinsically manifests user Stand power, scaling combat effectiveness with Ability stat points."
      },
      {
        "name": "Combat Resilience",
        "description": "Mastery over Stand manifestation grants increased resistance to stun and knockback."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Book Transmutation",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Turn an enemy’s face into a book for 1.5-2 seconds based on Ability, allowing blocks but not perfect blocks and closing when either participant is hit. Ability Scaling: At 166 Ability; 17.5 stud range and 2 second book, with damage scaling 80% Ability / 20% Strength. ‌"
      },
      {
        "key": "E",
        "name": "Written Command",
        "type": "Attack",
        "cooldown": "15s",
        "damage": "Combative Strike",
        "description": "Write a command on a book target, with Ability extending Forget Motion from 2 to 2.5 seconds, Sleep from 2 to 3, Forget Me from 6 to 10 and Lower Your Guard from 8 to 10, while Fly Away keeps its 4x wall-splat multiplier. Ability Scaling: At 166 Ability: 25-stud range, Forget Motion 2.5s, Sleep 3s, "
      },
      {
        "key": "R",
        "name": "Page Rip",
        "type": "Attack",
        "cooldown": "28s",
        "damage": "Combative Strike",
        "description": "Tear a page from a grabbed book target for 16 base damage. Ability Scaling: Damage scales 70% Strength / 30% Ability, with 4-6 seconds of knockback vulnerability at an unchanged 1.45x multiplier."
      },
      {
        "key": "T",
        "name": "Safety Lock",
        "type": "Attack",
        "cooldown": "34s",
        "damage": "Combative Strike",
        "description": "Write on an enemy’s open face to refuse their next two direct attacks against you within 15 seconds. EX [Awakening Moves]"
      },
      {
        "key": "Y",
        "name": "Manga [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "45s",
        "damage": "High Impact / EX",
        "description": "Hold up Heaven’s Door’s manga panel to do 15 base damage and turn nearby viewers into books for 3-3.5 seconds based on Ability, without allowing perfect blocks. Ability Scaling: 80% Ability / 20% Strength damage; 32-40 stud radius; 3-3.5 second books."
      },
      {
        "key": "F",
        "name": "Become My Character [4 Bars]",
        "type": "Awakening / EX",
        "cooldown": "120s",
        "damage": "High Impact / EX",
        "description": "Command someone you’ve turned into a book to fight for you with their Stand. Ability Scaling: At 166 Ability: control rises from 12s to 20 seconds, application range from 15 to 22 studs and guard detection from 65 to 85 studs."
      },
      {
        "key": "G",
        "name": "Chapter Counter [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "35s",
        "damage": "High Impact / EX",
        "description": "Spend 2 EX bars to counter an attack and book the attacker for 3.5-4 seconds based on Ability, with stun ending alongside ragdoll. Ability Scaling: Book duration scales from 3-4 seconds by 166 Ability without changing the counter activation window."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Heaven's Door in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 4 focus items."
      },
      {
        "q": "What combat role does Heaven's Door fulfill?",
        "a": "Heaven's Door functions primarily as an authentic Disruption Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-11-16"
  },
  {
    "slug": "big-mouth-strikes-again",
    "name": "Big Mouth Strikes Again",
    "canonicalUser": "Charming Man",
    "jojoPart": "Part 9: The JOJOLands",
    "rarity": "Mythical",
    "tier": {
      "pvp": "S",
      "raid": "A+",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items.",
    "lore": "Big Mouth Strikes Again is a powerful Stand possessed by Charming Man in Part 9: The JOJOLands.",
    "image": "/images/stands/big-mouth-strikes-again.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Sandy Camouflage",
        "description": "User's skin breaks into fine particles, blending seamlessly into terrain textures and breaking enemy target lock. Note: UPDATE 2 fixed Shank Barrage cancel/extension exploits and slightly slowed the opening M1 swing."
      },
      {
        "name": "Flesh Separation",
        "description": "Detach body parts to set remote ambush traps while retaining full motor control from safety."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Chameleon",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Crouch near walls at any time to gain stealth. Uncrouching or attacking reveals you."
      },
      {
        "key": "E",
        "name": "Hand-Eye Coordination",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Tap Ctrl to detach your dagger hand, or hold it to detach an eye. The hand has short range but can use basic attacks and dagger skills. The eye can be used to scout at a much larger range. Press ctrl again or take a hit to stop controlling them. Using M1 while piloting the eye marks enemies in sight"
      },
      {
        "key": "R",
        "name": "Blend In",
        "type": "Attack",
        "cooldown": "20s",
        "damage": "Combative Strike",
        "description": "Hide for up to six seconds. Attacking reveals you and gives your next hit 50% more damage. Taking damage or pressing again also ends it. Enemies can still hit you and hear your footsteps. Dec 8–10 hotfix resolved a bug causing permanent invisibility."
      },
      {
        "key": "T",
        "name": "Shank Barrage",
        "type": "Barrage",
        "cooldown": "14s",
        "damage": "Multi-Hit Rapid DMG",
        "description": "Slash repeatedly in front of you. Then finish with a heavier slice that knocks targets away and causes Bleed for four seconds. Can be blocked or perfect blocked."
      },
      {
        "key": "Y",
        "name": "Fragmented",
        "type": "Attack",
        "cooldown": "20s",
        "damage": "Combative Strike",
        "description": "Avoid the next direct hit for 1.25 seconds, leaving a copy behind. You become hidden, invulnerable and much faster for one second. Press again to end the movement early, or attack to return with 50% more damage on your next hit."
      },
      {
        "key": "F",
        "name": "Go For The Throat",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Lunge forward with your dagger. A hit causes Bleed and stops the enemy from speaking for six seconds. Breaks guard instead if they are blocking. Can be perfect blocked."
      },
      {
        "key": "G",
        "name": "Eye Slash [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "18s",
        "damage": "High Impact / EX",
        "description": "Cut across nearby enemies, blinding them for 3.5 seconds. Can be blocked or perfect blocked."
      },
      {
        "key": "H",
        "name": "Identity Theft [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "12s",
        "damage": "High Impact / EX",
        "description": "Steal the nearest person’s ID in front of you without breaking camouflage, Hold to open your wallet and copy a stolen name and appearance from your collected IDs. Attacking or taking damage ends the disguise; hold to change back. Keep up to three IDs until you die."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Big Mouth Strikes Again in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items."
      },
      {
        "q": "What combat role does Big Mouth Strikes Again fulfill?",
        "a": "Big Mouth Strikes Again functions primarily as an authentic Disruption Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-10"
  },
  {
    "slug": "kraft-work",
    "name": "Kraft Work",
    "canonicalUser": "Sale",
    "jojoPart": "Part 5: Golden Wind",
    "rarity": "Epic",
    "tier": {
      "pvp": "S",
      "raid": "S",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Mysterious Arrow [Part 5] (~11.88% equal chance across the 8 non-Pinnacle Part 5 Arrow Stands).",
    "lore": "Kraft Work is a powerful Stand possessed by Sale in Part 5: Golden Wind.",
    "image": "/images/stands/kraft-work.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Krafted",
        "description": "Kraft Work’s heavy attacks, hits from projectiles you froze, Fixation and Kinetic Field leave enemies Krafted for 10 seconds. Contact Fixation and touching your frozen objects also mark enemies. A heavy attack that releases a Kinetized enemy does ..."
      },
      {
        "name": "Kinetic Control",
        "description": "With Kraft Work summoned, block just before a projectile reaches its front to freeze it. While blocking, use R just before a projectile hits to deflect and freeze it. You can freeze 15 objects at once. They unfreeze when you dismiss Kraft Work or ..."
      },
      {
        "name": "UPDATE 1.5 Vehicle & VFX Fixes",
        "description": "Kinetic-locked vehicles no longer explode prematurely as quickly, and Kraft Work VFX now render properly even with low-effects settings enabled."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Kinetic Throw",
        "type": "Attack",
        "cooldown": "9s",
        "damage": "Ranged Projectile",
        "description": "When throwing an object, then use R during the windup to lift it and kinetically lock it."
      },
      {
        "key": "E",
        "name": "Fixation",
        "type": "Attack",
        "cooldown": "12s",
        "damage": "Combative Strike",
        "description": "Freeze projectiles, loose throwables, vehicles and piloted Stands around Kraft Work, and mark enemies Krafted. Enemies caught in the burst become Krafted for 10 seconds. The burst freezes projectiles from any direction and loose throwables, and stops vehicles, trains and piloted Stands for 4 seconds"
      },
      {
        "key": "R",
        "name": "Contact Fixation",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Touch an enemy with Kraft Work to leave them Kineticized, or freeze a loose throwable to charge and launch. Kineticized lasts 4 seconds. Light attacks build up to 6 charges and change the enemy’s launch direction. Charged enemies launch them when the hold ends. Use R or Werk to throw them early. The"
      },
      {
        "key": "T",
        "name": "Rock Throw",
        "type": "Attack",
        "cooldown": "10s",
        "damage": "Ranged Projectile",
        "description": "Throw three rocks in a small fan. Press again at any point in their flight to freeze the rocks."
      },
      {
        "key": "Y",
        "name": "Press again",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "(Fixating the rocks, M1ng then and then using Werk to launch them.)"
      },
      {
        "key": "F",
        "name": "Werk",
        "type": "Attack",
        "cooldown": "1.25s",
        "damage": "Combative Strike",
        "description": "Tap to release your frozen objects and enemies. Hold to turn nearby Krafted enemies Kineticized. Hold until the snap to leave nearby enemies you marked Krafted Kineticized for 4 seconds. If an enemy is piloting, the snap freezes their Stand instead. The snap can be perfect blocked. The held version "
      },
      {
        "key": "G",
        "name": "Hold",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "(Using the held variant of Werk to turn a marked enemy (Krafted) Kineticized to then M1 them and launch them.)"
      },
      {
        "key": "H",
        "name": "Stepping Stones",
        "type": "Attack",
        "cooldown": "5s",
        "damage": "Combative Strike",
        "description": "Throw three floating stones to cross gaps or climb higher. Aim in a direction to throw out three stone slabs. Enemies can break them. Stepping on your own stones resets your jump cooldown. Placing more keeps the stone you are standing on. You can charge and launch the stones like other frozen object"
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Kraft Work in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 5 focus items."
      },
      {
        "q": "What combat role does Kraft Work fulfill?",
        "a": "Kraft Work functions primarily as an authentic Disruption Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "six-pistols",
    "name": "Six Pistols",
    "canonicalUser": "Guido Mista",
    "jojoPart": "Part 5: Golden Wind",
    "rarity": "Epic",
    "tier": {
      "pvp": "A+",
      "raid": "A+",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Released in UPDATE 1.5 (November 29, 2026) inside the Part 5 Arrow Pool. Rollable via Mysterious Arrows (~10.0% Epic tier), Lucky Arrows (42.5% Epic tier), or Mysterious Arrow [Part 5] (~11.88% equal chance among the 8 non-Pinnacle Part 5 Arrow Stands). Bizarre Arrows exclude Epic Stands and cannot roll Six Pistols.",
    "lore": "Assassination's the surer bet... as long as we're using my Six Pistols... Guido Mista's six tiny Stands ride the bullets from his revolver and kick rounds around cover to strike from blind angles.",
    "image": "/images/stands/six-pistols.webp",
    "poseImage": "/images/stands/six-pistols-pose.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Six Living Units & Ricochet Chain (+17.5% Per Kick)",
        "description": "Six Pistols deploys six numbered miniature units alongside Guido Mista's revolver. Firing near any floating Pistol passes the round down placed Pistols before the last unit kicks it toward a visible enemy within 105 studs—including behind them. Every kick adds +17.5% damage, stacking up to +105% across all six kicks (multiplied 1.5x when empowered with Salami)."
      },
      {
        "name": "Exposed Floating Vulnerability & Reload Recall",
        "description": "Floating Pistols remain positioned after standard Revolver Shots and Rapid Fire. However, if an enemy melee-strikes an unfed floating Pistol, it snaps back to you, causing a brief self-flinch and chip self-damage. Hold Reload to immediately call all placed Pistols back—even on a full cylinder."
      },
      {
        "name": "Dec 8–10 Ammo Crit Lock Fix",
        "description": "Dec 8–10 hotfix fixed Six Pistols critical attacks getting locked out at 0 ammo when the auto-reload-on-empty setting is toggled off (plus Dec 8–10 new setting for M1s with an unreloaded gun)."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Revolver Shot (UPDATE 2 Buff)",
        "type": "Attack",
        "cooldown": "Ammo / Cylinder",
        "damage": "Headshots deal +50% damage",
        "description": "Fire a revolver round straight ahead. Shooting near a floating Pistol triggers an automatic ricochet chain down your placed network. Headshots deal 50% bonus damage, and UPDATE 2 raised M1 damage.",
        "specialEffects": "Blockable; angled behind guard via Bullet Control / Crossfire"
      },
      {
        "key": "R / M2",
        "name": "Pistol Whip (UPDATE 2 Hyperarmor)",
        "type": "Heavy",
        "cooldown": "3s",
        "damage": "100% Strength scaling",
        "description": "With the revolver drawn, swing the grip into a close-range target to break blocking guards and knock enemies away to your left. UPDATE 2 enlarged the M2 hitbox, added Hyperarmor during active hit frames, and added an EX Pistol Whip Grab finisher.",
        "specialEffects": "Breaks Block (Parryable) • Hyperarmor"
      },
      {
        "key": "Reload",
        "name": "Reload / Recall Pistols",
        "type": "Utility",
        "cooldown": "None",
        "description": "Tap to load one revolver round into the cylinder at a time. Hold to recall all deployed Pistols back to you immediately—even if your cylinder is already full."
      },
      {
        "key": "Primary",
        "name": "Bullet Control",
        "type": "Attack",
        "cooldown": "0.16s",
        "damage": "+17.5% per kick (up to +105% across 6 kicks)",
        "description": "Send a Pistol 20 studs toward your aim; reactivate rapidly (0.16s CD) to chain a custom multi-angle bounce line. Pulls a unit from Crossfire if all six are active. UPDATE 2 increased bullet redirection range and aim assist toward visible enemies."
      },
      {
        "key": "Secondary",
        "name": "Crossfire Formation",
        "type": "Utility",
        "cooldown": "8s",
        "description": "Spread all available Pistols evenly around your targeted location (including previously placed units); reactivate to relocate the ring. Shooting any Pistol bounces the bullet around the perimeter. If a Bullet Control chain is also out, the shot travels the first triggered group, switches through the other, then kicks at a nearby target."
      },
      {
        "key": "Mobility",
        "name": "Bullet Ride",
        "type": "Movement",
        "cooldown": "13s",
        "specialEffects": "Knockdown + Camera Steering (0.3s per rider)",
        "description": "Hold to load one riding Pistol every 0.3 seconds, then release to fly atop your bullet. Steer by looking around and clicking—each sharp turn drops one Pistol that stays on the field. Colliding with a placed Pistol ricochets mid-flight, or press again with a rider aboard to kick down an enemy ahead and launch them."
      },
      {
        "key": "Finisher",
        "name": "Rapid Fire",
        "type": "Attack",
        "damage": "Fires all remaining cylinder rounds",
        "description": "Unload every remaining round in your revolver cylinder continuously toward your cursor. Floating Pistols along the line redirect every shot down the same route without despawning, though kicked Rapid Fire shots receive a smaller bonus per kick than single shots."
      },
      {
        "key": "EX [1 Bar]",
        "name": "A Little Salami as a Treat (UPDATE 2 Self-Heal)",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "cooldown": "18s",
        "specialEffects": "30s Pistol Armor + 1.5x Kick Multiplier + Self-Heal",
        "description": "Feed salami slices to every Pistol beside you. For 30 seconds, incoming hits against floating Pistols only knock them aside instead of recalling them, fed Pistols gain 1.5x kick damage scaling, and UPDATE 2 added self-healing when activating Salami."
      },
      {
        "key": "EX [Grab]",
        "name": "Pistol Whip Grab (UPDATE 2 EX)",
        "type": "Awakening / EX",
        "exCost": "EX Bar",
        "description": "Close-range EX grab added in UPDATE 2 allowing Guido Mista to punish blocking or rushing attackers up close with his revolver grip before creating distance."
      },
      {
        "key": "EX [1 Bar]",
        "name": "RELOAD",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "description": "Every unplaced Pistol hovering beside you rapidly tosses rounds directly into the revolver cylinder—reload speed scales with how many Pistols are available to help."
      }
    ],
    "abilityScaling": [
      "Revolver Shot & Kicked Ricochets: 80% Strength / 20% Ability (headshots add +50% damage; each kick adds +17.5%, up to +105% across 6 kicks).",
      "Bullet Control & Crossfire Formation: Ricochets preserve the damage scaling of the shot that entered them.",
      "Rapid Fire: Rounds scale 70% Strength / 30% Ability (reduced per-kick bonus compared to single rounds).",
      "Bullet Ride: Collision and kick-off damage scales 65% Ability / 35% Strength.",
      "Pistol Whip: Scales 100% Strength (0% Ability).",
      "Equipped Accessory Ability bonuses contribute directly to Ability scaling percentages."
    ],
    "recommendedBuild": {
      "points": {
        "health": 107,
        "damage": 126,
        "ability": 67
      },
      "subAbility": "Spin (or Vampire / Pluck Hybrid)",
      "synergyNotes": "At Level 100 (300 SP), Six Pistols leans primarily on Strength (80% scaling on Revolver Shot/ricochets, 70% on Rapid Fire, 100% on Pistol Whip) with 50 Ability to empower ricochet chips and Bullet Ride mobility. Spend 1 EX early on Salami before setting Crossfire rings."
    },
    "pros": [
      "0.16s Bullet Control cooldown enables rapid mid-fight trick shots around corners and blocks",
      "Up to +105% six-kick damage amplification turns single revolver rounds into heavy burst punishes",
      "105-stud final-kick auto-aim bypasses frontal guarding when angles are placed behind targets",
      "A Little Salami (1 EX) prevents flinch punish and increases kick bonus by 1.5x for 30s"
    ],
    "cons": [
      "Unfed floating Pistols inflict self-flinch and chip self-damage if struck by enemies",
      "Manual tap Reload pauses pressure unless 1 EX RELOAD or recall management is timed well",
      "Pistol Whip can be Perfect Blocked at close range, and Bizarre Arrows cannot roll Epic Stands"
    ],
    "faqs": [
      {
        "q": "What is the best Arrow to roll Six Pistols in Stand Out?",
        "a": "Use Mysterious Arrow [Part 5] (crafted with 15 Arrow Parts + 2 Steel + 1 Wood or farmed via Train Raid) for an ~11.88% chance among the 8 non-Pinnacle Part 5 Arrow Stands, or a Lucky Arrow (42.5% Epic pool). Avoid Bizarre Arrows since Epic Stands are excluded."
      },
      {
        "q": "Why do I sometimes take self-damage and flinch with Six Pistols?",
        "a": "When unfed Pistols float out on the map from Bullet Control or Crossfire Formation, an opponent who hits one sends it flying back into you with a flinch and small self-damage. Activate A Little Salami as a Treat (1 EX, 30s duration) so the first hit only knocks Pistols away harmlessly."
      },
      {
        "q": "Does Six Pistols scale better with Strength or Ability?",
        "a": "Strength is the primary offensive stat: Revolver Shot (and kicked ricochets) scale 80% Strength / 20% Ability, Rapid Fire scales 70% Strength / 30% Ability, and Pistol Whip is 100% Strength. Bullet Ride is the only skill weighted toward Ability (65% Ability / 35% Strength)."
      }
    ],
    "verifiedDate": "2026-12-10",
    "seoTitle": "Six Pistols Stand Out – Epic Part 5 Moveset, 6-Kick Ricochet Odds & Build",
    "seoDescription": "Complete Six Pistols guide for Roblox STAND OUT UPDATE 1.5: Bullet Control (0.16s CD), Crossfire Formation, Bullet Ride, A Little Salami (1 EX), 11.88% Part 5 Arrow odds & 300 SP build.",
    "showcaseImages": [
      {
        "src": "/images/stands/six-pistols-pose.webp",
        "alt": "Guido Mista Six Pistols Stand pose in Roblox STAND OUT",
        "title": "Guido Mista & Six Pistols",
        "caption": "Epic Part 5 zoner summoning six numbered units alongside Mista's revolver.",
        "width": 500,
        "height": 496
      },
      {
        "src": "/images/stands/six-pistols-bullet-control.webp",
        "alt": "Six Pistols Bullet Control 0.16s ricochet line in STAND OUT",
        "title": "Bullet Control (0.16s CD)",
        "caption": "Chain up to 6 kicks (+17.5% damage each, auto-aim within 105 studs).",
        "width": 218,
        "height": 208
      },
      {
        "src": "/images/stands/six-pistols-crossfire.webp",
        "alt": "Six Pistols Crossfire Formation surround ring in STAND OUT",
        "title": "Crossfire Formation (8s CD)",
        "caption": "Ring target areas with floating Pistols to bounce bullets around enemy blocks.",
        "width": 276,
        "height": 164
      },
      {
        "src": "/images/stands/six-pistols-bullet-ride.webp",
        "alt": "Six Pistols Bullet Ride directional flight in STAND OUT",
        "title": "Bullet Ride & Salami EX",
        "caption": "Steer across arenas on your shot and empower kicks 1.5x with 1 EX Salami.",
        "width": 188,
        "height": 238
      }
    ],
    "combatGuide": {
      "quickSummary": "Set Crossfire or 2–3 Bullet Control kicks before peaking, buff with A Little Salami (1 EX) so melee rushdowns cannot flinch you off your floating Pistols, and finish open targets with Rapid Fire into a bounce line.",
      "bestCombos": [
        {
          "name": "Angled Crossfire Guard Bypass",
          "sequence": "A Little Salami (1 EX) -> Crossfire Formation behind enemy -> Revolver Shot into Pistol 1 -> Rapid Fire",
          "notes": "Kicks curve behind directional blocks while Salami boosts every kick by 1.5x and protects your floating units."
        },
        {
          "name": "Close-Range Grip Punish",
          "sequence": "Pistol Whip (Guard Break) -> Bullet Control x2 -> Revolver Headshot -> Hold Reload",
          "notes": "Converts close rushdowns into instant ricochet chains, then recalls units before they get swatted."
        },
        {
          "name": "Airborne Bullet Chase",
          "sequence": "Hold Bullet Ride (load riders) -> Click to drop Pistols around target -> Reactivate Kick Off -> Rapid Fire",
          "notes": "Chases evasive runners across large arena geometry while dropping live ricochet relays behind you."
        }
      ],
      "pvpStrategy": "Never leave unfed Pistols hovering near aggressive rushdown Stands (like SPTW or White Album) without Salami active, or enemies will purposefully hit your floating units to trigger self-flinch. Hold Reload to reset your cylinder and pull Pistols home whenever an opponent dives inside 20 studs.",
      "pveStrategy": "In Train Raid and Nijimura House Raid, deploy Crossfire Formation across bottlenecks and use Revolver Shot + Rapid Fire down the bounce network to shred clustered NPCs with 50% headshot bonuses and stacked kick multipliers.",
      "howToCounter": [
        "Rush and punch exposed floating Pistols before Mista activates A Little Salami to trigger self-flinch and recall his setup.",
        "Perfect Block the 3s Pistol Whip at close range to halt guard-break extensions.",
        "Respect 105-stud final-kick auto-aim—reposition behind hard walls rather than holding directional block facing Mista."
      ],
      "recommendedItems": [
        "Mysterious Arrow [Part 5]",
        "Six Eyes (Accessory)",
        "Mista's Hat / Outfit",
        "Generic Unbranded Ocarina"
      ],
      "commonMistakes": [
        "Leaving Bullet Control units next to NPC bosses or rushdown players without Salami active.",
        "Opening with Rapid Fire before placing Pistols or aiming headshots on stunned targets.",
        "Pouring all 300 SP into Ability instead of Strength—Revolver Shot and Rapid Fire are Strength-primary."
      ]
    }
  },
  {
    "slug": "the-hustle",
    "name": "The Hustle",
    "canonicalUser": "Paco Laburante",
    "jojoPart": "Part 9: The JOJOLands",
    "rarity": "Epic",
    "tier": {
      "pvp": "A+",
      "raid": "A",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Rollable from Mysterious Arrows (~35% Epic tier), Lucky Arrows (42.5% Epic tier), or Part 9 focus items once unlocked. Note: Not Story-locked.",
    "lore": "“The Hustle! Time to do your stuff!” Paco Laburante's body-bound Stand lives inside his muscles, allowing wall crawling, throwable body armor plates, throat slams, and kinetic HUSTLE damage scaling.",
    "image": "/images/stands/the-hustle.webp",
    "combatRole": "Offense",
    "passives": [
      {
        "name": "Chiseled Like A Rock (Nov 22 Balanced)",
        "description": "While summoned, muscles grow across your avatar granting 8% flat damage reduction (adjusted from 10% on Nov 22), +5% melee damage, and +50% bonus damage against piloted Stands. Press R while blocking to knock incoming bullets away."
      },
      {
        "name": "HUSTLE Resource Meter",
        "description": "Taking hits, blocking attacks (scales off damage blocked per Nov 22, not hit count), softening blows with Tense Up, and tanking hits with your Muscle Plate build HUSTLE. Used to fuel DO the HUSTLE mode; drains slowly after 10s out of combat."
      }
    ],
    "moveset": [
      {
        "key": "Left Ctrl",
        "name": "Bizarre Physique (Flex & Climb + Muscle Plate)",
        "type": "Movement",
        "cooldown": "None",
        "description": "The Hustle cannot be piloted. Pressing Ctrl enters flex mode so you can crawl and climb up any wall or ceiling (disables sprinting until cancelled or ended via Leap). Walking over any throwable attaches it to your back to absorb the next incoming hit; press H to detach."
      },
      {
        "key": "E",
        "name": "Throat Grab / DO IT Throw",
        "type": "Heavy",
        "cooldown": "16s",
        "blockable": false,
        "description": "Grab an enemy by the throat and choke them for 5 seconds while still able to walk and climb walls. Press again to hurl them (DO IT), aimable upward in Left Alt Shiftlock (fixed Nov 22) for wall/player collision bonus damage. Hold E instead to carry safely without damage."
      },
      {
        "key": "R",
        "name": "The Path Of Violence",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combo Starter + Beatdown",
        "description": "Lunge forward with a flying elbow (deals chip damage) that dashes in for a beatdown slam and knockback. Base cooldown increased by +2s (14s -> 16s) in the Nov 22 Update 1 patch."
      },
      {
        "key": "T",
        "name": "Tense Up",
        "type": "Counter",
        "cooldown": "18s",
        "specialEffects": "Unstoppable (1s) + 0.3s Parry Lock",
        "description": "Flex for 1 second gaining Unstoppable status, 75% damage reduction, and reflecting 25% of damage taken. Hits arriving in the first 0.3 seconds are parried, sticking the attacker to you for 2 seconds and slashing Tense Up cooldown. During DO the HUSTLE, 100% of damage reflects back!"
      },
      {
        "key": "Y",
        "name": "DO the HUSTLE (25 HUSTLE Mode)",
        "type": "Utility",
        "cooldown": "30s",
        "specialEffects": "+30% Melee DMG & +20% Move Speed",
        "description": "Spends 25+ HUSTLE to grow larger and knock back nearby enemies. Drains HUSTLE over time for +30% melee damage, +20% movement speed, harder throws, vibrating hitstun, and Guardbreak on M1 finishers. Taking or blocking hits extends mode duration."
      },
      {
        "key": "Hold T + G",
        "name": "Weapon Disarm / Pickpocket [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "18s",
        "exCost": "1 EX Bar",
        "description": "Tap to disarm a throwable or knock an opponent's held item onto the ground. Hold to pickpocket Dalas directly from targets instead."
      },
      {
        "key": "Hold T + H",
        "name": "Muscle Spasm [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "20s",
        "exCost": "1 EX Bar",
        "description": "Primes your next Heavy attack to inject an 8-second Muscle Spasm debuff. The next time that enemy fires a gun, throws an object, or casts a Heavy attack, it backfires and stuns them."
      },
      {
        "key": "Hold T + Z",
        "name": "Leap [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "10s",
        "exCost": "1 EX Bar",
        "description": "Explosive upward/forward vault that clings immediately onto whatever wall or roof you touch. Casting while flexed cleanly cancels flex state."
      },
      {
        "key": "Hold T + V",
        "name": "Brutal Beatdown [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "25s",
        "exCost": "2 EX Bars",
        "damage": "90% Strength / 10% Ability",
        "description": "Sprint forward with a flying knee grab into a heavy multi-hit pummel and headbutt launcher (Nov 15 tuned EX barrage damage by -35% and improved forward tracking)."
      }
    ],
    "abilityScaling": [
      "Brutal Beatdown damage scales 90% with Strength (Damage stat) and 10% with Ability.",
      "High Health directly multiplies effective value of your 8% Chiseled passive mitigation, 75% Tense Up armor, and Muscle Plate shield.",
      "Throwables (especially heavy street props) gain noticeably higher launch velocity and collision impact while DO the HUSTLE is active."
    ],
    "recommendedBuild": {
      "points": {
        "health": 113,
        "damage": 134,
        "ability": 53
      },
      "subAbility": "Hamon (Jonathan Path)",
      "synergyNotes": "Maximize Damage (100+) and Health (85+) since Brutal Beatdown scales 90% with Strength and close-range M1 brawling relies on trading with DO the HUSTLE. Pair with Meryl Mei Qi or DIO Strength pieces and Jonathan Hamon for brutal melee bursts."
    },
    "pros": [
      "High close-range brawler DPS with +30% DO the HUSTLE boost & Guardbreak M1 finishers",
      "Unique Ctrl wall-climbing + Leap mobility & throwable back armor (Muscle Plate)",
      "Tense Up shuts down reckless rushdown with 0.3s sticky parry and 100% reflect in mode",
      "Deals +50% bonus damage directly against piloted Stands"
    ],
    "cons": [
      "No remote Pilot mode or long-range projectile neutral without scavenging props",
      "DO the HUSTLE charge rate nerfed on Nov 22 (now checks block damage, not hit count)",
      "Tense Up parry window HP scaling was tuned down in Update 1, requiring tighter 0.3s timing"
    ],
    "faqs": [
      {
        "q": "How do you get The Hustle in Roblox STAND OUT?",
        "a": "Roll The Hustle from Mysterious Arrows (~35% Epic pool), Lucky Arrows (42.5% Epic pool), or Part 9 focus items. It is an Epic Stand and is not locked behind Storyline completion."
      },
      {
        "q": "How do you climb walls and use DO the HUSTLE?",
        "a": "Press Left Ctrl (Pilot key) with The Hustle summoned to enter Flex Mode and climb walls/ceilings (press Space + Leap to disengage cleanly). Blocking and taking hits builds the HUSTLE bar; once you reach 25 HUSTLE, press Y to activate DO the HUSTLE (+30% melee damage, +20% speed, guardbreaking M1 finishers)."
      },
      {
        "q": "What is the best Lv100 (300 SP) stat build for The Hustle?",
        "a": "Run 85 Health, 100 Damage, and 40 Ability paired with Jonathan Hamon. Brutal Beatdown scales 90% with Strength/Damage, and high Health synergizes with Chiseled (8% DMG reduction) and Tense Up (75% reduction)."
      },
      {
        "q": "Did Update 1 nerf The Hustle?",
        "a": "Yes—on Nov 22, Chiseled reduction tuned from 10% to 8%, Path of Violence gained +2s CD (16s), Tense Up can no longer parry Time Stop, and DO the HUSTLE now fills based on actual damage blocked rather than raw barrage hit count."
      }
    ],
    "verifiedDate": "2026-11-27",
    "seoTitle": "The Hustle Stand Out – Best 300 SP Build, Wall Climb & Moveset",
    "seoDescription": "Complete The Hustle guide in Roblox STAND OUT (Epic Part 9 brawler). Covers Ctrl surface climbing, DO the HUSTLE meter (Nov 22 scaling), Tense Up parry, Brutal Beatdown EX & Lv75 300 SP build.",
    "showcaseImages": [
      {
        "src": "/images/stands/the-hustle-climb.webp",
        "alt": "The Hustle wall climbing with Bizarre Physique Ctrl toggle in STAND OUT",
        "title": "Wall Climbing (Ctrl Flex)",
        "caption": "Press Left Ctrl to crawl walls and ceilings; walk into props to attach Muscle Plate.",
        "width": 286,
        "height": 217
      },
      {
        "src": "/images/stands/the-hustle-throat-grab.webp",
        "alt": "The Hustle Throat Grab & DO IT throw in Roblox STAND OUT",
        "title": "Throat Grab & DO IT",
        "caption": "Choke enemies for 5s and throw toward walls/players using Left Alt Shiftlock.",
        "width": 228,
        "height": 229
      },
      {
        "src": "/images/stands/the-hustle-tense-up-parry.webp",
        "alt": "The Hustle Tense Up parry counter & Path of Violence in STAND OUT",
        "title": "Path of Violence & Tense Up",
        "caption": "Parry within 0.3s to stick attackers for 2s or lunge in with Path of Violence.",
        "width": 272,
        "height": 265
      },
      {
        "src": "/images/stands/the-hustle-brutal-beatdown.webp",
        "alt": "The Hustle Brutal Beatdown 2 EX Bar move in STAND OUT",
        "title": "Brutal Beatdown (2 EX)",
        "caption": "90% Strength scaling knee rush into full beatdown finisher.",
        "width": 357,
        "height": 228
      }
    ],
    "combatGuide": {
      "quickSummary": "The Hustle dominates close-quarters brawls by baiting Heavy moves into Tense Up, locking ranged foes down with Muscle Spasm, and building 25 HUSTLE for +30% melee damage.",
      "bestCombos": [
        {
          "name": "Wall-Slam Opener",
          "sequence": "M1 x3 → E (Throat Grab) → Left Alt Aim → E (DO IT into Wall) → R (Path Of Violence)",
          "notes": "Angles the throat throw into nearby buildings for extra collision damage while closing distance with the elbow dash."
        },
        {
          "name": "EX Trap Punish",
          "sequence": "Parry (0.3s Tense Up) → Hold T + H (Muscle Spasm Heavy) → Hold T + V (Brutal Beatdown)",
          "notes": "Punishes sticky-parried enemies with heavy Burst and leaves Muscle Spasm primed if they try to retaliate with a Heavy."
        },
        {
          "name": "Piloted Stand Shredder",
          "sequence": "Ctrl (Wall Climb Ambush) → Hold T + Z (Leap) → Y (DO the HUSTLE) → M1 Finisher GB",
          "notes": "Capitalizes on +50% bonus damage against remote-piloted enemies like Hierophant/Bad Company/Highway Star."
        }
      ],
      "pvpStrategy": "Always start fights by picking up any street prop onto your back (Muscle Plate eats the first surprise hit). Hold F to block single strong hits (building HUSTLE cleanly via Nov 22 damage scaling), deflect bullets with R while blocking, and pop DO the HUSTLE as soon as you hit 25+ meter so your M1 finishers break guard.",
      "pveStrategy": "Excellent solo boss brawler—sticking a Muscle Plate onto your back absorbs big Raid boss hits while Jonathan Hamon + DO the HUSTLE melts stationary NPCs.",
      "howToCounter": [
        "Wait out the 1-second Tense Up pose instead of hitting into the 0.3s sticky-parry window.",
        "Avoid firing projectiles or raw Heavy moves for 8s after getting tagged by Muscle Spasm.",
        "Fight in wide open plazas without nearby walls/props so The Hustle cannot grab throwables or wall-bounce Throat Grab."
      ],
      "recommendedItems": [
        "Street Signs, Chairs & Gas Cans (auto-attach to back as Muscle Plate shield)",
        "Strength & Health Accessory Sets (DIO's / Big Chop / Meryl Mei Qi pieces)",
        "Jonathan Hamon Sub-Ability (stacks melee overdrive with Chiseled buff)"
      ],
      "commonMistakes": [
        "Spamming F block against light taps expecting instant HUSTLE—Nov 22 changed HUSTLE buildup to scale by damage blocked, not hit count.",
        "Forgetting to turn on Left Alt Camera Lock before pressing E (DO IT), wasting the upward wall-slam bonus.",
        "Trying to sprint while flexed (Ctrl) instead of cancelling flex with Leap or toggling Ctrl off."
      ]
    }
  },
  {
    "slug": "notorious-big",
    "name": "Notorious B.I.G",
    "canonicalUser": "Carne",
    "jojoPart": "Part 5: Golden Wind",
    "rarity": "Epic",
    "tier": {
      "pvp": "S",
      "raid": "S+",
      "farming": "A+"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Mysterious Arrow [Part 5] (~11.88% equal chance across the 8 non-Pinnacle Part 5 Arrow Stands).",
    "lore": "Notorious B.I.G is a powerful Stand possessed by Carne in Part 5: Golden Wind.",
    "image": "/images/stands/notorious-big.webp",
    "combatRole": "Tank",
    "passives": [
      {
        "name": "Death Wish",
        "description": "While Notorious B.I.G’s user is alive, every hit against them does 50% more damage."
      },
      {
        "name": "Hate",
        "description": "Landing hits, getting hurt, Stalking and insulting people all build Hate, up to 250. It slowly fades when you haven’t added any for a few seconds. The more Hate you die with, the more Mass Notorious B.I.G rises with, and at full Hate it rises bigger."
      },
      {
        "name": "Grudge",
        "description": "Anyone who hurts you builds a Grudge against you, more the harder they hit, and whoever kills you gets a full one. It shows as a red bar over their head that only you can see. The dead Notorious B.I.G deals up to 50% more damage to enemies with a ..."
      },
      {
        "name": "Vengeful Life",
        "description": "the moment you would start Bleeding out, Notorious B.I.G emerges and you become it in the same life. Your health becomes Mass. It drains all the time and only eating brings it back, so you have to keep feeding. When your Mass runs out, you die for..."
      },
      {
        "name": "UPDATE 1.5 Utility Buff",
        "description": "Notorious B.I.G. can now lockpick locked doors (useful around raid objectives), and can be focus-rolled via Mysterious Arrow [Part 5] at ~11.88%."
      },
      {
        "name": "Dec 8–10 Stand Proud Interaction Fix",
        "description": "Dec 8–10 hotfix resolved compatibility issues when activating Lv50+ Pure Stand Mode EX (Stand Proud) alongside Notorious B.I.G."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Hateful Punches",
        "type": "Attack",
        "cooldown": "14s",
        "damage": "Combative Strike",
        "description": "Notorious B.I.G throws a slow barrage of hateful punches. Every hit builds Hate, and the last one staggers. Taking a hit interrupts it."
      },
      {
        "key": "E",
        "name": "Insult",
        "type": "Attack",
        "cooldown": "14s",
        "damage": "Combative Strike",
        "description": "Hiss and scream insults at everyone around you. Each enemy in range takes 20% more damage for 8 seconds, gives you Hate, and loses any Grudge they had against you."
      },
      {
        "key": "R",
        "name": "Tumorous Pulse",
        "type": "Attack",
        "cooldown": "12s",
        "damage": "Combative Strike",
        "description": "Notorious B.I.G steps out in front of you and smashes the ground, sending a wave of tumors bursting forward through it. Anyone it catches is thrown far forward and knocked down. Blocking it keeps you on your feet."
      },
      {
        "key": "T",
        "name": "Stalk (HOLD)",
        "type": "Attack",
        "cooldown": "6s",
        "damage": "Combative Strike",
        "description": "Hold to stare down an enemy in front of you. While they aren’t looking at you, or you’re too far away for them to notice, you build Hate. If anyone close by looks at you, you’re spotted and the stalk ends. It also ends once your Hate is full."
      },
      {
        "key": "Y",
        "name": "Good Luck (3 Bars)",
        "type": "Attack",
        "cooldown": "30s",
        "damage": "Combative Strike",
        "description": "Costs 3 EX bars and all of your Hate. Your stand is put away and you burst into Notorious B.I.G on the spot, starting with 40 extra Mass. Works even while your next transformation is on cooldown."
      },
      {
        "key": "F",
        "name": "Blind",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "As Notorious B.I.G you only see a short way through a dark fog. Past that, anyone walking shows up as a faint pink square, and anyone running or driving shows up as a bright one from much farther away, even through walls. While you’re eating or riding someone, you see through their eyes."
      },
      {
        "key": "G",
        "name": "Can’t swim",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "As Notorious B.I.G, deep water (the sea, lakes and pools, not puddles) kills you on the spot; the body sinks to the bottom and you respawn a few seconds later. Riding a boat is safe. While you’re still alive you swim like anyone else."
      },
      {
        "key": "H",
        "name": "Mouthful",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "As Notorious B.I.G, picking up an object swallows it instead of carrying it. Attack or press the pick-up key again to spit it back out in front of you. It can’t throw things, and cars are too big to pick up."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 130,
        "damage": 90,
        "ability": 80
      },
      "subAbility": "Hamon (Jonathan Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Notorious B.I.G in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 5 focus items."
      },
      {
        "q": "What combat role does Notorious B.I.G fulfill?",
        "a": "Notorious B.I.G functions primarily as an authentic Tank Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-10"
  },
  {
    "slug": "rolling-stones",
    "name": "Rolling Stones",
    "canonicalUser": "Scolippi",
    "jojoPart": "Part 5: Golden Wind",
    "rarity": "Epic",
    "tier": {
      "pvp": "A",
      "raid": "B",
      "farming": "C"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Mysterious Arrow [Part 5] (~11.88% equal chance across the 8 non-Pinnacle Part 5 Arrow Stands).",
    "lore": "Rolling Stones is a powerful Stand possessed by Scolippi in Part 5: Golden Wind.",
    "image": "/images/stands/rolling-stones.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Stone Deity",
        "description": "Use E to release Rolling Stones. It follows its own targets and cannot be recalled."
      },
      {
        "name": "Spiritual Connection",
        "description": "use Ctrl to watch from the stone. This only changes your view. If you die, the stone remains, removes its current target, and moves to the next."
      },
      {
        "name": "We Are All Slaves Of Fate",
        "description": "Eight seconds after summon, a random player or NPC becomes Roling Stone’s target and receives a hidden timer of 120 seconds. The user cannot be the first target, Rolling and leaping begin after the first 10% of the timer; until then the stone can ..."
      },
      {
        "name": "Ruthlessness Is Mercy",
        "description": "If the stone touches its current target, that target dies immediately and painlessly. Contact with anyone else is harmless."
      },
      {
        "name": "UPDATE 1.5 Mode Safeguard",
        "description": "Rolling Stones' lethal fate execution can no longer one-tap opponents inside competitive 1v1 Ranked matches or Gang Wars."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Forbidden Throwable",
        "type": "Attack",
        "cooldown": "9s",
        "damage": "Ranged Projectile",
        "description": "Pick up the stone with the normal throwable controls."
      },
      {
        "key": "E",
        "name": "It’s Not My Time Yet",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "While someone else is the stone’s current target, damage to someone holding the stone is absorbed by the stone instead. Carrying the stone prevents the holder from attacking or healing, and moving too far away from the stone’s target will cause it to melt through their hands to escape."
      },
      {
        "key": "R",
        "name": "Within Death’s Reach",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "The stone rolls after its target and leaps when close."
      },
      {
        "key": "T",
        "name": "Unearthed Insight",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "The stone changes form as it loses health."
      },
      {
        "key": "Y",
        "name": "Steintossen",
        "type": "Attack",
        "cooldown": "10s",
        "damage": "Combative Strike",
        "description": "While holding Rolling Stones as a throwable, launch it in a stronger aimed arc. The impact damages and knocks back nearby enemies, breaking fragile scenery."
      },
      {
        "key": "F",
        "name": "Sculpted Destruction",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Strike nearby Rolling Stones with a sledgehammer, sending stone fragments forward. Each strike advances the stone one health stage: regular to damaged, then destroyed."
      },
      {
        "key": "G",
        "name": "Written in Stone",
        "type": "Attack",
        "cooldown": "8s",
        "damage": "Combative Strike",
        "description": "Carve a short message into the top of nearby Rolling Stones. Enter up to 48 characters, then confirm. Taking damage interrupts carving. A new inscription replaces the old one."
      },
      {
        "key": "H",
        "name": "Super Glue",
        "type": "Utility",
        "cooldown": "12s",
        "damage": "Combative Strike",
        "description": "Hold beside Rolling Stones to kneel and repair 5% of its maximum health every half second, for up to 10 seconds. Can rebuild rubble. Release to stop; damageto you or the stone interrupts the repair. EX [Awakening Moves]"
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Rolling Stones in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 5 focus items."
      },
      {
        "q": "What combat role does Rolling Stones fulfill?",
        "a": "Rolling Stones functions primarily as an authentic Disruption Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "harvest",
    "name": "Harvest",
    "canonicalUser": "Shigekiyo Yangu",
    "jojoPart": "Part 4: Diamond is Unbreakable",
    "rarity": "Epic",
    "tier": {
      "pvp": "B",
      "raid": "B",
      "farming": "Z"
    },
    "status": "Playable",
    "obtainMethod": "Rollable from Mysterious Arrows (~10.0% Epic pool), Lucky Arrows (42.5% Epic pool), or Mysterious Arrow [Part 4] (~11.88% equal chance across the 8 non-Pinnacle Part 4 Arrow Stands).",
    "lore": "“They're my friends… my precious Harvest!” Shigekiyo Yangu commands roughly 500 miniature colony units that scour whole cities for loose items/arrows and overwhelm foes with Poison.",
    "image": "/images/stands/harvest.webp",
    "combatRole": "Support",
    "passives": [
      {
        "name": "9-Squad Autonomous Colony & Item Scanner",
        "description": "Deploys up to 9 independent Harvest squads across the map. Scout squads actively highlight Enemies, Interactive Objects, and ground Items (including Mysterious Arrows, Arrow Parts & drops) through walls until recalled."
      },
      {
        "name": "Wall-Climbing Colony & Poison Procs",
        "description": "Ambush squads latch onto floors, walls, or ceilings and inflict lingering Poison damage when triggered (must recall active ambush squads before regular unsummon)."
      }
    ],
    "moveset": [
      {
        "key": "LMB / M2",
        "name": "Colony Swipes",
        "type": "Attack",
        "damage": "Fast Colony Strikes",
        "description": "Command your surrounding Harvest drones for close-range light and heavy punches."
      },
      {
        "key": "E",
        "name": "Colony Carry [Tap Again to Stop]",
        "type": "Movement",
        "cooldown": "25s",
        "description": "Hundreds of Harvest units scoop you up and haul you rapidly up walls and across streets (Nov 22 improved ledge/window climbing so you get stuck far less!). Tap again to dismount early."
      },
      {
        "key": "R",
        "name": "Harvest Ambush / Recall [Hold]",
        "type": "Utility",
        "cooldown": "0.45s",
        "specialEffects": "Inflicts Poison",
        "description": "Tap to plant a concealed Harvest squad on any floor, wall, or ceiling (also displays which squads are resting per Nov 22). Hold to recall planted squads back to you."
      },
      {
        "key": "T",
        "name": "Harvest Tornado",
        "type": "Attack",
        "cooldown": "23s",
        "damage": "360° Multi-Hit AoE",
        "description": "Harvest spins around you at blinding speed, shredding all nearby enemies in every direction—great anti-rushdown peel."
      },
      {
        "key": "Y",
        "name": "Search Party / Command [M1] / Cycle [Tap] / Recall [Hold]",
        "type": "Utility",
        "description": "Sends all 9 Harvest squads scouring outward. Any players, throwable objects, and loose world items (like Mysterious Arrows!) remain highlighted on your HUD until you Hold to Recall."
      },
      {
        "key": "Hold T + G",
        "name": "Snatch [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "18s",
        "exCost": "2 EX Bars",
        "description": "Dispatches Harvest to rip a consumable (Rokakakas, Apples, Boosters) straight out of an enemy's hand and deliver it back to you (interrupted if Harvest takes damage en route; fixed Nov 22)."
      },
      {
        "key": "Hold T + H",
        "name": "Poured Into Veins [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "16s",
        "exCost": "3 EX Bars",
        "specialEffects": "Heavy Poison Trap",
        "description": "All 9 Harvest fuse into a concealed floor trap that erupts on contact with severe venomous stings."
      },
      {
        "key": "Hold T + V",
        "name": "You want proof?! [4 Bars]",
        "type": "Awakening / EX",
        "cooldown": "35s",
        "exCost": "4 EX Bars",
        "damage": "Massive Marked Swarm",
        "description": "Harvest quadruples its colony ranks and dogpiles a single Search-marked enemy from afar."
      }
    ],
    "abilityScaling": [
      "Ability points directly enhance Poison tick efficiency, Search/Ambush swarm reliability, and EX burst damage.",
      "Health investment helps you survive while Recall / Colony Carry cools down in open lobbies."
    ],
    "recommendedBuild": {
      "points": {
        "health": 107,
        "damage": 73,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Z-Tier Utility & Farming build: 90 Ability & 80 Health keeps Search Party scouters and Poison Ambush traps oppressive while Caesar Hamon traps punish anyone diving inside Harvest Tornado."
    },
    "pros": [
      "Undisputed Z-Tier Farming Stand (Search Party reveals world Mysterious Arrows, Items & Bounties across the map)",
      "Colony Carry scales skyscraper walls in seconds (improved Nov 22 navigation)",
      "Snatch (2 EX) steals opposing Rokakakas and healing items right out of enemies' hands",
      "Wall/ceiling Ambush mines + Harvest Tornado create strong area denial"
    ],
    "cons": [
      "Below-average 1v1 Ranked burst without setup marks and 3–4 EX bars",
      "Cannot normal-unsummon while ambush squads are still planted (must Hold R Recall first)",
      "Snatch drones can be knocked out of mid-air if intercepted"
    ],
    "faqs": [
      {
        "q": "What can Harvest find in Roblox STAND OUT?",
        "a": "Search Party (Y) dispatches all 9 Harvest squads across the map to detect and mark loose ground Items (such as spawned Mysterious Arrows & items), interactive Objects, and enemy Players until you Hold to Recall them."
      },
      {
        "q": "What rarity is Harvest and how do you get it?",
        "a": "Harvest is an Epic rarity Stand (Part 4), obtainable via standard Mysterious Arrows, Lucky Arrows (42.5% Epic tier), or Part 4 Focus Arrows."
      },
      {
        "q": "Why won't my Harvest unsummon?",
        "a": "Active Ambush squads planted on floors/walls prevent regular unsummon. Hold R to recall all planted squads first, then dismiss your Stand."
      }
    ],
    "verifiedDate": "2026-12-04",
    "seoTitle": "Harvest Stand Out – Epic Rarity, Item Finder Pool & Poison Moveset",
    "seoDescription": "Complete Harvest (Epic Stand) guide in Roblox STAND OUT: what Harvest Search Party finds (Arrows, Items & Players), Colony Carry wall hauling, Poison Ambush traps, Snatch steal (2 EX) & builds.",
    "showcaseImages": [
      {
        "src": "/images/stands/harvest-pose.webp",
        "alt": "Shigechi Harvest swarm pose in Roblox STAND OUT",
        "title": "Harvest Swarm Pose",
        "caption": "Epic colony Stand of 500+ autonomous item-hunting & poison drones.",
        "width": 720,
        "height": 274
      },
      {
        "src": "/images/stands/harvest-colony-carry.webp",
        "alt": "Harvest Colony Carry hauling user across walls in STAND OUT",
        "title": "Colony Carry (25s)",
        "caption": "Carries you rapidly up walls and buildings (Nov 22 anti-stuck navigation upgrade).",
        "width": 720,
        "height": 576
      },
      {
        "src": "/images/stands/harvest-harvest-ambush.webp",
        "alt": "Harvest Ambush poison drone traps on surfaces in STAND OUT",
        "title": "Harvest Ambush (Poison)",
        "caption": "Plant squads on walls or floors to ambush approaching foes with Poison.",
        "width": 338,
        "height": 350
      },
      {
        "src": "/images/stands/harvest-harvest-tornado.webp",
        "alt": "Harvest Tornado spinning AoE shred and Search Party in STAND OUT",
        "title": "Harvest Tornado & Search",
        "caption": "Shreds close rushers 360° while Search Party marks Items, Arrows & Players.",
        "width": 291,
        "height": 300
      }
    ],
    "combatGuide": {
      "quickSummary": "Harvest is Stand Out's #1 Farming Stand (Z-Tier) thanks to Search Party spotting loose Mysterious Arrows, items, and enemies citywide, while in combat it plays guerrilla warfare with wall traps, Poison, Tornado peel, and item-stealing Snatch.",
      "bestCombos": [
        {
          "name": "Marked Swarm Burst",
          "sequence": "Y (Search Party Mark) → R (Plant Ambush Poison) → T (Harvest Tornado) → Hold T + V (You want proof?!)",
          "notes": "Marks targets first so your 4-EX dogpile locks onto them cleanly while Tornado + Poison stack chip damage."
        },
        {
          "name": "Rokakaka Thief Combo",
          "sequence": "Observe low-HP opponent holding Roka → Hold T + G (Snatch 2 EX) → E (Colony Carry Wall Escape)",
          "notes": "Steals an opponent's emergency healing/reset fruit and carries you straight up a building."
        }
      ],
      "pvpStrategy": "Do not try to M1 trade against Star Platinum or The Hustle. Pre-plant 3–4 Ambush traps near chokepoints, keep Search Party active to track flanks, spin Harvest Tornado whenever someone dashes in, and punish anyone trying to eat a Rokakaka mid-fight with Snatch (2 EX).",
      "pveStrategy": "Pair Search Party with a Metal Detector / Huber taxi to scoop spawned Mysterious Arrows and Dalas items faster than any other Stand in public servers.",
      "howToCounter": [
        "Equip a AoE/projectile Stand or rush Harvest before it stacks Poured Into Veins (3 EX) & Ambush traps.",
        "Attack Snatch drones en route—getting hit interrupts Snatch and drops stolen consumables.",
        "Hold Block against Harvest Tornado and use Universal Evasive (`X`) if caught inside You want proof?!."
      ],
      "recommendedItems": [
        "Metal Detector (stacks with Search Party item highlights for maximum Arrow farming)",
        "Caesar Hamon Sub-Ability (bubble traps layer cleanly onto Harvest Ambush walls)"
      ],
      "commonMistakes": [
        "Forgetting what Harvest Search Party can find—use Y in fresh servers to locate spawned Mysterious Arrows & objects instantly.",
        "Panicking when E (Unsummon) won't work—Hold R to Recall your planted Ambush squads first.",
        "Trading raw M1s instead of letting Colony Carry, Poison, and Tornado kite enemies."
      ]
    }
  },
  {
    "slug": "tubular-bells",
    "name": "Tubular Bells",
    "canonicalUser": "Mike O.",
    "jojoPart": "Part 7: Steel Ball Run",
    "rarity": "Epic",
    "tier": {
      "pvp": "A+",
      "raid": "A",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 7 focus items.",
    "lore": "Tubular Bells is a powerful Stand possessed by Mike O. in Part 7: Steel Ball Run.",
    "image": "/images/stands/tubular-bells.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Five Animals",
        "description": "Nails and gas cans make dogs, hydrants make swans, trash cans make turtles, signs make snakes, and metal benches or empty cars make lions. Holding Inflate longer increases size, damage and knockback. [Fire hydrants (Swan): (The swan is faster than..."
      },
      {
        "name": "Balloon Control",
        "description": "Tap Ctrl to cycle through your balloon animals and back to your body. Move toward your camera; aim up or down to change height. Hold Ctrl to return immediately."
      },
      {
        "name": "Ghost Research Target & Pilot AI Rule (Dec 8–10)",
        "description": "Added to Burning Down The House’s Ghost Research database on Dec 8–10 (+10% DMG dealt / -10% taken vs Tubular Bells users). NPCs now also target Stand Users directly instead of chasing overhead piloted balloons."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Nails and gas cans (Dog)",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "(The dog is faster when scent tracking)"
      },
      {
        "key": "E",
        "name": "Early Pop",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Press E while piloting to pop the balloon and drop its original object."
      },
      {
        "key": "R",
        "name": "Inflate Balloon",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Hold while aiming at a metal object to blow it into a balloon animal. Blow longer to make it bigger and hit harder. Tap to send an animal forward; it returns if it misses. Keep up to five, including duplicates. (Cursor over object)"
      },
      {
        "key": "T",
        "name": "Pick Up Scent",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Hold while aiming at a throwable to collect the scent of its last owner, or someone nearby. Tap to send your animals after that person, even through walls. Tap again to recall them. The scent lasts 45 seconds."
      },
      {
        "key": "Y",
        "name": "Balloon Flower",
        "type": "Attack",
        "cooldown": "6s",
        "damage": "Combative Strike",
        "description": "Plant a flower in front of you. It takes one second to grow, then blasts enemies who approach from the front. The burst knocks them down; enemies behind it are safe. Keep up to three flowers, each lasting 25 seconds."
      },
      {
        "key": "F",
        "name": "Spiked Balloon Swarm",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Inflate nearby metal into a swarm of small balloons, some covered in spikes. Bigger objects make larger swarms. They drift toward enemies ahead, stick to them, then burst. Each enemy can take up to five hits. (Cursor over object)"
      },
      {
        "key": "G",
        "name": "Balloon Beast [4 Bars]",
        "type": "Awakening / EX",
        "cooldown": "40s",
        "damage": "High Impact / EX",
        "description": "Combine one of each animal into a T-rex, or five of the same animal into a weaker giant. Pilot it, send it with Inflate or have it follow a scent. It swallows an enemy on contact and bursts inside them. Lasts up to 50 seconds and uses all five balloons."
      },
      {
        "key": "H",
        "name": "Babylonian Balloons [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "22s",
        "damage": "High Impact / EX",
        "description": "Turn your balloons into swords and fire them forward one after another. They stick into enemies, then burst and cause Bleed."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 110,
        "ability": 110
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Tubular Bells in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 7 focus items."
      },
      {
        "q": "What combat role does Tubular Bells fulfill?",
        "a": "Tubular Bells functions primarily as an authentic Zoner Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-10"
  },
  {
    "slug": "super-fly",
    "name": "Super Fly",
    "canonicalUser": "Toyohiro Kanedaichi",
    "jojoPart": "Part 4: Diamond is Unbreakable",
    "rarity": "Epic",
    "tier": {
      "pvp": "B",
      "raid": "C",
      "farming": "C"
    },
    "status": "Playable",
    "obtainMethod": "Rollable from Mysterious Arrows (~10.0% Epic pool), Lucky Arrows (42.5% Epic pool), or Mysterious Arrow [Part 4] (~11.88% equal chance across the 8 non-Pinnacle Part 4 Arrow Stands).",
    "lore": "Super Fly is a powerful Stand possessed by Toyohiro Kanedaichi in Part 4: Diamond is Unbreakable.",
    "image": "/images/stands/super-fly.webp",
    "combatRole": "Tank",
    "passives": [
      {
        "name": "Tower Boundary",
        "description": "User is tethered to the electrical transmission tower; leaving the boundary petrifies the occupant into metal."
      },
      {
        "name": "Kinetic Retaliation",
        "description": "Attacks striking the tower frame absorb kinetic energy and reflect back at 100% velocity."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "## Prisoner Boundary",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "If you are the tower’s lone prisoner, crossing outside its boundary turns you to metal. Another occupant is needed before the prisoner can leave normally. Attacking the tower feeds Damage Redirection. ‌"
      },
      {
        "key": "E",
        "name": "Deploy Power Line",
        "type": "Attack",
        "cooldown": "12s",
        "damage": "Combative Strike",
        "description": "Throw a power line where you aim. Anyone can click near the top to zip down, or near the landed hook to climb back up. Click again to let go. Tap to deploy a line. Any player can aim at the top and press M1 nearby to ride down, or do the same at the bottom to climb up more slowly. Press M1 again whi"
      },
      {
        "key": "R",
        "name": "Screw Volley",
        "type": "Attack",
        "cooldown": "23s",
        "damage": "Combative Strike",
        "description": "Fire three screws from the tower. Shiftlock aims them at the target closest to your mouse. Screws stick into whatever they hit."
      },
      {
        "key": "T",
        "name": "Damage Redirection",
        "type": "Attack",
        "cooldown": "15s",
        "damage": "Combative Strike",
        "description": "Super Fly stores damage from attacks against it. Tap to fire it at your target, or hold to send each attacker their share back. You can hit the tower to charge it yourself. While someone else is trapped, it fires back automatically. ‌"
      },
      {
        "key": "Y",
        "name": "Super Leap",
        "type": "Movement",
        "cooldown": "35s",
        "damage": "Combative Strike",
        "description": "Hold to pick a ledge on your tower, then release to jump there. EX [Awakening Moves]"
      },
      {
        "key": "F",
        "name": "Tower Reposition",
        "type": "Attack",
        "cooldown": "75s",
        "damage": "Combative Strike",
        "description": "Send the whole tower spinning into the sky, then bring it down where you’re standing. The landing sends nearby enemies flying and plants Super Fly in its new spot."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 130,
        "damage": 90,
        "ability": 80
      },
      "subAbility": "Hamon (Jonathan Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Super Fly in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 4 focus items."
      },
      {
        "q": "What combat role does Super Fly fulfill?",
        "a": "Super Fly functions primarily as an authentic Tank Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "under-world",
    "name": "Under World",
    "canonicalUser": "Donatello Versus",
    "jojoPart": "Part 6: Stone Ocean",
    "rarity": "Epic",
    "tier": {
      "pvp": "A+",
      "raid": "A+",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 6 focus items.",
    "lore": "Under World is a powerful Stand possessed by Donatello Versus in Part 6: Stone Ocean.",
    "image": "/images/stands/under-world.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Excavated Memory",
        "description": "Unearths historical terrain memories from the earth, manifesting past airplane crashes and buried hazards."
      },
      {
        "name": "Fated Catastrophe",
        "description": "Enemies dragged into excavated memories are locked into unavoidable historical outcomes."
      }
    ],
    "moveset": [
      {
        "key": "Hold",
        "name": "Burrow [HOLD]",
        "type": "Movement",
        "cooldown": "28s",
        "description": "Dive into the earth and tunnel through the ground. Release to erupt out of the ground."
      },
      {
        "key": "Skill",
        "name": "Unearth",
        "type": "Attack",
        "cooldown": "45s",
        "description": "Dig a warrior from the ground’s memory to guard you and attack nearby enemies. (Dec 6 hotfix fixed summoning the updated Hawaiian Volcano Warrior NPC.)"
      },
      {
        "key": "Skill",
        "name": "Prop Memory",
        "type": "Utility",
        "cooldown": "29s",
        "description": "Dig up a random usable object from the ground’s memory (Gasoline, Table, Chair, or Sign)."
      },
      {
        "key": "Skill",
        "name": "Tora! Tora! Tora! / Aim Drop [HOLD]",
        "type": "Attack",
        "cooldown": "23s",
        "description": "Tap to dig up an Aichi D3A, steer by turning, and tap again to drop 3 incendiary bombs. Hold to send it bombing where you aim."
      },
      {
        "key": "Ctrl",
        "name": "Pilot Mode",
        "type": "Utility",
        "description": "Summon Under World, then press Ctrl to enter or exit pilot control."
      },
      {
        "key": "EX",
        "name": "Underground Illusion Chamber",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "cooldown": "75s",
        "description": "Dig a chamber beneath the battlefield. Use again while nearby to recreate a volcanic eruption inside."
      },
      {
        "key": "EX",
        "name": "Zero Hour",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "cooldown": "24s",
        "description": "Dig up an A6M Zero for a strafing run, firing its machine guns across a long strip of ground. (Verified 2 EX Bars / 24s base cooldown on Dec 27 official Trello.)"
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 110,
        "ability": 110
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Under World in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 6 focus items."
      },
      {
        "q": "What combat role does Under World fulfill?",
        "a": "Under World functions primarily as an authentic Zoner Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-29"
  },
  {
    "slug": "walking-heart",
    "name": "Walking Heart",
    "canonicalUser": "Hato Higashikata",
    "jojoPart": "Part 8: JoJolion",
    "rarity": "Epic",
    "tier": {
      "pvp": "A",
      "raid": "A",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 8 focus items.",
    "lore": "Walking Heart is a powerful Stand possessed by Hato Higashikata in Part 8: JoJolion.",
    "image": "/images/stands/walking-heart.webp",
    "combatRole": "Offense",
    "passives": [
      {
        "name": "Heel Spikes",
        "description": "Extends hardened heel spikes up to 4 meters into walls, floors, and ceilings for vertical mobility."
      },
      {
        "name": "Surface Grip",
        "description": "Can scale sheer vertical surfaces and hang inverted to execute downward heel drive ambushes."
      }
    ],
    "moveset": [
      {
        "key": "Skill",
        "name": "Spike Extension",
        "type": "Movement",
        "cooldown": "2s",
        "description": "Extend your heels to reach higher surfaces and enable wall and ceiling movement. Watch which way you face around edges."
      },
      {
        "key": "Skill",
        "name": "Heel Barrage",
        "type": "Barrage",
        "cooldown": "23s",
        "description": "Rapid-fire kicks with spiked heels."
      },
      {
        "key": "Hold",
        "name": "Spike Creation / Charge Stomp [HOLD]",
        "type": "Attack",
        "cooldown": "28s",
        "description": "Stomp the ground to create a field of deadly spikes (which can be grabbed and thrown). Hold for Charge Stomp variation."
      },
      {
        "key": "Skill",
        "name": "Ground Impale",
        "type": "Attack",
        "cooldown": "12s",
        "blockable": false,
        "parriable": true,
        "range": "14 studs of cursor / 10 studs nearest",
        "description": "Raise a ground spike to impale a target (fixed strike position during startup; jump or dash to evade). Breaks guards, but can be perfect blocked by facing the incoming spike."
      },
      {
        "key": "EX",
        "name": "Spike Creation EX",
        "type": "Awakening / EX",
        "exCost": "3 Bars",
        "cooldown": "45s",
        "description": "Stomp the ground and erupt a field of spikes in front of you (all erupted spikes can be thrown). Verified 3 EX Bars / 45s base cooldown on Dec 27 official Trello."
      },
      {
        "key": "EX",
        "name": "Impale EX",
        "type": "Awakening / EX",
        "exCost": "3 Bars",
        "cooldown": "28s",
        "blockable": false,
        "parriable": true,
        "specialEffects": "4s Bleed, up to 3 targets",
        "description": "Extend your heel to impale up to three opponents, carry them outward, and pull them back. Inflicts bleed for 4 seconds. Breaks guard, but can be parried. A miss retracts faster."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 130,
        "ability": 80
      },
      "subAbility": "Hamon (Jonathan Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Walking Heart in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 8 focus items."
      },
      {
        "q": "What combat role does Walking Heart fulfill?",
        "a": "Walking Heart functions primarily as an authentic Offense Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-29"
  },
  {
    "slug": "glory-days",
    "name": "Glory Days",
    "canonicalUser": "Bobby Jean",
    "jojoPart": "Part 9: The JOJOLands",
    "rarity": "Epic",
    "tier": {
      "pvp": "A",
      "raid": "B",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items.",
    "lore": "Glory Days is a powerful Stand possessed by Bobby Jean in Part 9: The JOJOLands.",
    "image": "/images/stands/glory-days.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Bullet Deceleration",
        "description": "Slows the velocity of fired bullets in midair, allowing calculated tactical bullet traps."
      },
      {
        "name": "Delayed Impact",
        "description": "Decelerated bullets store kinetic force, accelerating into sudden lethal volleys on command."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Glory",
        "type": "Attack",
        "cooldown": "0.3s",
        "damage": "Combative Strike",
        "description": "Toggle Glory to suspend newly fired rounds in midair."
      },
      {
        "key": "E",
        "name": "Reload",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Reload your gun Stand’s magazine."
      },
      {
        "key": "R",
        "name": "Knock Knock",
        "type": "Attack",
        "cooldown": "28s",
        "damage": "Combative Strike",
        "description": "Kick forward, striking enemies in front of you."
      },
      {
        "key": "T",
        "name": "Elevator Trap",
        "type": "Attack",
        "cooldown": "23s",
        "damage": "Combative Strike",
        "description": "Set a hidden crossfire with Glory Days. The bullets close in when an enemy enters."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 110,
        "ability": 110
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Glory Days in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items."
      },
      {
        "q": "What combat role does Glory Days fulfill?",
        "a": "Glory Days functions primarily as an authentic Zoner Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-11-16"
  },
  {
    "slug": "smoke-on-the-water",
    "name": "Smoke On The Water",
    "canonicalUser": "Unknown Disc User",
    "jojoPart": "Part 5 Spin-Off",
    "rarity": "Epic",
    "tier": {
      "pvp": "A+",
      "raid": "S",
      "farming": "A+"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 5 focus items.",
    "lore": "Smoke On The Water is a powerful Stand possessed by Unknown Disc User in Part 5 Spin-Off.",
    "image": "/images/stands/smoke-on-the-water.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Integrated Stand",
        "description": "Press E to activate Boiling Water, You can still use your usual weapon attacks."
      },
      {
        "name": "Heat",
        "description": "Heat rises while the Stand is active and when you use its boiling attacks. Above 70 Heat, you lose health each second. The hotter you get, the more health you lose. Hold Let Off Steam to cool down. Cold or dismissing the stand Stand also lowers He..."
      },
      {
        "name": "Ghost Research Target & Elemental Interaction (Dec 8–10)",
        "description": "Added to Burning Down The House’s Ghost Research target list on Dec 8–10 (+10% DMG dealt / -10% taken against Smoke On The Water users). Inflicts Soaked & Burning reactions tracked in our Status Effects database."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Bring to a Boil",
        "type": "Attack",
        "cooldown": "8s",
        "damage": "Combative Strike",
        "description": "Boil the water you’re aiming at, including any puddles touching it. The steam repeatedly damages and stuns enemies. Boiling a soaked enemy burns them repeatedly for 6 seconds. Hold to highlight water and targets. Cold protects against this move."
      },
      {
        "key": "E",
        "name": "Person",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "(Ignore the puddle below, Super Soaker and Hot Potato proc soaked making them boil.)"
      },
      {
        "key": "R",
        "name": "Super Soaker",
        "type": "Attack",
        "cooldown": "5s",
        "damage": "Combative Strike",
        "description": "Fire four arcing shots of water, Each hit leaves a puddle, and enemies hit directly become Soaked, blocking stops the damage and keeps them dry."
      },
      {
        "key": "T",
        "name": "Hot Potato",
        "type": "Attack",
        "cooldown": "8s",
        "damage": "Combative Strike",
        "description": "Throw a water balloon that bursts on impact, soaking nearby enemies and leaving a large puddle. Hitting someone directly also knocks them back and briefly stuns them. [Let Off Steam / Vent [HOLD]: Hold to cool yourself with a growing cloud of steam. Nearby enemies take damage and are stunned. You ca"
      },
      {
        "key": "Y",
        "name": "Venting near enemy",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "EX [Awakening Moves]"
      },
      {
        "key": "F",
        "name": "Flash Boil [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "24s",
        "damage": "High Impact / EX",
        "description": "Heat the water on a Soaked enemy, then make it burst. If the hit leaves them below 15% health, they explode. Cold protects them, and taking cover or getting out of range stops the move. Adds 25 Heat on hit."
      },
      {
        "key": "G",
        "name": "Pressure Cooker [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "22s",
        "damage": "High Impact / EX",
        "description": "Build pressure in a fire hydrant or your flying water balloon until it bursts, launching nearby enemies. Hydrants leave scalding water for five seconds. Cold protects against the scalding water. Adds 20 Heat. [Boil Dry / Find Water [HOLD]: Boil away a puddle and any puddles touching it. As the water"
      },
      {
        "key": "H",
        "name": "Superheated Steam [4 Bars]",
        "type": "Awakening / EX",
        "cooldown": "28s",
        "damage": "High Impact / EX",
        "description": "Bring your hands together and fire a narrow beam of steam. Turn to aim as it burns through enemies, repeatedly pushing them back and setting them on fire. Walls stop the beam. Adds 30 Heat."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Smoke On The Water in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 5 focus items."
      },
      {
        "q": "What combat role does Smoke On The Water fulfill?",
        "a": "Smoke On The Water functions primarily as an authentic Disruption Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-10"
  },
  {
    "slug": "the-grateful-dead",
    "name": "The Grateful Dead",
    "canonicalUser": "Prosciutto",
    "jojoPart": "Part 5: Golden Wind",
    "rarity": "Epic",
    "tier": {
      "pvp": "S",
      "raid": "S",
      "farming": "S+"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Mysterious Arrow [Part 5] (~11.88% equal chance across the 8 non-Pinnacle Part 5 Arrow Stands).",
    "lore": "The Grateful Dead is a powerful Stand possessed by Prosciutto in Part 5: Golden Wind.",
    "image": "/images/stands/the-grateful-dead.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Ungraceful Aging",
        "description": "Aging affects allies and enemies. Your neck and shoulders droop as stacks rise, and your attacks and dashes steadily weaken. Near 100 stacks, attack speed is reduced by up to 60% and dash power by up to 80%. At 100 stacks, players die immediately;..."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Withering Mist [TOGGLE]",
        "type": "Attack",
        "cooldown": "1.5s",
        "damage": "Combative Strike",
        "description": "Surround Grateful Dead with aging mist, Everyone nearby except you gains Aging and takes a little damage, including allies. Use again to stop"
      },
      {
        "key": "E",
        "name": "Rotten Grasp",
        "type": "Attack",
        "cooldown": "12s",
        "damage": "Combative Strike",
        "description": "When piloting, Grateful Dead holds an enemy for 4 seconds, applies up to 8 Aging stacks, then throws them left. You can still turn or leave pilot mode while it holds them. Otherwise, you grab them yourself for 2 seconds, apply up to 16 stacks, and drop them. Use again during either hold to release e"
      },
      {
        "key": "R",
        "name": "One-Armed Barrage",
        "type": "Barrage",
        "cooldown": "23s",
        "damage": "Multi-Hit Rapid DMG",
        "description": "Balance on one arm and pummel anyone in front of you with the other. You can turn, but cannot move during the barrage. Every third hit on the same target adds 1 Aging stack."
      },
      {
        "key": "T",
        "name": "Senior Citizen [TOGGLE]",
        "type": "Attack",
        "cooldown": "1s",
        "damage": "Combative Strike",
        "description": "Age yourself to gain EX over time. Your attacks become 60% slower and your dashes lose 80% of their power. Use again to return to normal. This form cannot kill you; Aging from enemies still builds up seperately EX [Awakening Moves]"
      },
      {
        "key": "Y",
        "name": "On The Train [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "30s",
        "damage": "High Impact / EX",
        "description": "Spread Withering Mist much farther for 20 seconds. Activates the mist if not already running."
      },
      {
        "key": "F",
        "name": "Ice Pack [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "40s",
        "damage": "High Impact / EX",
        "description": "Toss a bag of ice for someone else. Touching it clears Aging and protects them from Aging and Withering Mist for 30 seconds. Ragdolling knocks it off. Unclaimed bags disappear after 5 seconds."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain The Grateful Dead in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 5 focus items."
      },
      {
        "q": "What combat role does The Grateful Dead fulfill?",
        "a": "The Grateful Dead functions primarily as an authentic Disruption Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "mr-president",
    "name": "Mr. President",
    "canonicalUser": "Coco Jumbo",
    "jojoPart": "Part 5: Golden Wind",
    "rarity": "Epic",
    "tier": {
      "pvp": "B",
      "raid": "S",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Mysterious Arrow [Part 5] (~11.88% equal chance across the 8 non-Pinnacle Part 5 Arrow Stands).",
    "lore": "Mr. President is a powerful Stand possessed by Coco Jumbo in Part 5: Golden Wind.",
    "image": "/images/stands/mr-president.webp",
    "combatRole": "Support",
    "passives": [
      {
        "name": "Stand Aura",
        "description": "Intrinsically manifests user Stand power, scaling combat effectiveness with Ability stat points."
      },
      {
        "name": "Combat Resilience",
        "description": "Mastery over Stand manifestation grants increased resistance to stun and knockback."
      },
      {
        "name": "UPDATE 2 Customization & Pocket Dimension",
        "description": "Coco Jumbo's key room gained interior Gang/Pocket Dimension customization in UPDATE 2 alongside expanded BANKEY Strength-scaling EX finishers (Lockbreaker & Through The Keyhole)."
      },
      {
        "name": "Bankey Dash, M2 Parry & Room Fixes (Dec 8–10)",
        "description": "Dec 8–10 hotfixes unified normal and empowered Bankey dash cooldowns, added proper M2 parry timing and whiff endlag, and fixed the Coco Jumbo room camera zoom bug when dying inside."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Tap Variant",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Executes Tap Variant dealing decisive Combative Strike with tactical combat utility."
      },
      {
        "key": "E",
        "name": "Held Variant",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Executes Held Variant dealing decisive Combative Strike with tactical combat utility."
      },
      {
        "key": "R",
        "name": "Room Eject",
        "type": "Utility",
        "cooldown": "12s",
        "damage": "Combative Strike",
        "description": "Forcefully eject everyone from the turtle room. ( )"
      },
      {
        "key": "T",
        "name": "Shell Defense",
        "type": "Attack",
        "cooldown": "45s",
        "damage": "Combative Strike",
        "description": "Retreat into the shell for a sturdy defensive stance."
      },
      {
        "key": "Y",
        "name": "BANKEY",
        "type": "Attack",
        "cooldown": "45s",
        "damage": "Stance Toggle",
        "description": "Activate the turtle's key near Coco Jumbo while outside its shell and not piloting. Changes your melee style into key slashes and unlocks Key Dash & Lockbreaker. Use again to toggle off."
      },
      {
        "key": "F",
        "name": "Key Dash",
        "type": "Movement",
        "cooldown": "15s",
        "damage": "Special Forward Dash",
        "description": "Activate BANKEY, then press Q forward for the Key's special dash. Side and backward dashes behave normally without requiring Shift Lock. Per the Dec 8–10 hotfix batch, Bankey’s normal and empowered dashes now share a single cooldown."
      },
      {
        "key": "C",
        "name": "Triple Tumbler",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "9–22.4 (Strength scaling)",
        "description": "Perform three key slashes in front of you; each stuns for 0.65 seconds so you can link straight into light M1 attacks."
      },
      {
        "key": "G",
        "name": "Pilot Mode (LCTRL)",
        "type": "Utility",
        "cooldown": "16s",
        "description": "Summon Coco Jumbo and press Ctrl to enter or exit ground pilot control."
      },
      {
        "key": "H",
        "name": "Tortoise Toss [2 Bars]",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "cooldown": "20s",
        "damage": "High Impact / EX",
        "description": "Throw Coco Jumbo at an enemy to pull them inside the pocket room, transferring control upon landing."
      },
      {
        "key": "V",
        "name": "Lockbreaker [1 Bar]",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "cooldown": "20s",
        "damage": "6–32.8 (Strength scaling)",
        "description": "Wind up the Key for 0.5s, then sweep forward to break blocking guards and knock away all enemies caught (parriable)."
      },
      {
        "key": "B",
        "name": "Through The Keyhole [2 Bars]",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "cooldown": "30s",
        "damage": "12–43.6 over 9 cuts (Strength scaling)",
        "description": "Lunge forward with the Key and unleash a 9-cut flurry into a heavy finisher. Bypasses regular blocks but can be Perfect Blocked."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 100,
        "damage": 100,
        "ability": 100
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Mr. President in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 5 focus items."
      },
      {
        "q": "What combat role does Mr. President fulfill?",
        "a": "Mr. President functions primarily as an authentic Support Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-10"
  },
  {
    "slug": "emperor",
    "name": "Emperor",
    "canonicalUser": "Hol Horse",
    "jojoPart": "Part 3: Stardust Crusaders",
    "rarity": "Legendary",
    "tier": {
      "pvp": "A+",
      "raid": "A",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Rollable from Mysterious Arrows (~14.5% Legendary pool), Lucky Arrows (34.0% Legendary), Bizarre Arrows (57.9% Legendary), or Mysterious Arrow [Part 3] (~11.25% equal chance across the 8 non-Pinnacle Part 3 Stands).",
    "lore": "Emperor is a powerful Stand possessed by Hol Horse in Part 3: Stardust Crusaders.",
    "image": "/images/stands/emperor.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "UPDATE 1.5 & UPDATE 2 Tuning",
        "description": "UPDATE 1.5 added 3 new EX skills pending official card specs. In UPDATE 2, Emperor's M1 melee damage and Pilot Mode damage were both reduced."
      }
    ],
    "moveset": [
      {
        "key": "Skill 1",
        "name": "Hol Horse Philosophy [HOLD]",
        "type": "Movement",
        "cooldown": "55s",
        "description": "Hold to sprint swiftly in the direction you face, then release to stop. Taking stun or reaching the max run duration interrupts the sprint."
      },
      {
        "key": "Skill 2",
        "name": "Blind Shots",
        "type": "Attack",
        "cooldown": "35s",
        "description": "Fire a cluster of bullets and steer their flight path mid-air by turning your camera while standing in place. Ends after 6 seconds, wall collision, or when all bullets connect."
      },
      {
        "key": "Skill 3",
        "name": "Fan The Hammer [TAP / HOLD]",
        "type": "Attack",
        "cooldown": "23s",
        "description": "Tap to launch bullets that ricochet off surfaces, or hold through startup to unleash a slower close-range instant-hit volley."
      },
      {
        "key": "Skill 4",
        "name": "Emperor Shot [HOLD]",
        "type": "Attack",
        "cooldown": "28s",
        "description": "Charge a heavy Stand gunshot up to 2 seconds; full charge doubles blast size, damage, and knockback while pushing Hol Horse backward. Movement slows and jumping is disabled while charging."
      },
      {
        "key": "EX [4 Bars]",
        "name": "Emperor Pulemet",
        "type": "Awakening / EX",
        "exCost": "4 EX Bars",
        "cooldown": "120s",
        "description": "Charge briefly, then unleash nearly 4 seconds of continuous automatic gunfire across a wide frontal cone—you stay stationary but can turn to aim while shredding guard. Note: UPDATE 1.5 also added 3 new EX skills pending official Trello card documentation."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 110,
        "ability": 110
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Emperor in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 3 focus items."
      },
      {
        "q": "What combat role does Emperor fulfill?",
        "a": "Emperor functions primarily as an authentic Zoner Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "burning-down-the-house",
    "name": "Burning Down The House",
    "canonicalUser": "Emporio Alniño",
    "jojoPart": "Part 6: Stone Ocean",
    "rarity": "Legendary",
    "tier": {
      "pvp": "B",
      "raid": "A",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 6 focus items.",
    "lore": "Burning Down The House is a powerful Stand possessed by Emporio Alniño in Part 6: Stone Ocean.",
    "image": "/images/stands/burning-down-the-house.webp",
    "combatRole": "Utility",
    "passives": [
      {
        "name": "Ghost Object Permeation",
        "description": "Interacts with phantom objects from destroyed historical structures, including ghost weapons and pianos."
      },
      {
        "name": "Ghost Room Sanctuary",
        "description": "Can enter an invisible ghost room hidden between walls, becoming completely untargetable."
      },
      {
        "name": "Dec 6 & Dec 8–10 Room / Ghost Research Updates",
        "description": "Dec 6 enabled up to 3 Passione Shotgun Traps per Ghost Room, while Dec 8–10 hotfixes expanded Ghost Research with Yellow Temperance, Tubular Bells, and Smoke on the Water (and fixed unreachable gang base cores)."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Ghost Piano",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "There is a working piano in the room."
      },
      {
        "key": "E",
        "name": "Grand Piano",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Use the piano’s prompt to sit down. Play Giorno’s Theme without a wrong note to give everyone in the room 30% more damage for 60 seconds. Inspired does not stack. (You can use the sheet)"
      },
      {
        "key": "R",
        "name": "Ghost Room",
        "type": "Utility",
        "cooldown": "8s",
        "damage": "Combative Strike",
        "description": "Hold to choose a wall, then release to open a crack. Keep your hand against the wall for 3 seconds. Use again to close it when nobody is inside. Your room and stored items stay until you die."
      },
      {
        "key": "T",
        "name": "Ghost Storage",
        "type": "Awakening / EX",
        "cooldown": "0.5s",
        "damage": "High Impact / EX",
        "description": "Set down a throwable inside a ghost room to keep it. Each room holds up to 15. Pick them up later."
      },
      {
        "key": "Y",
        "name": "Ghost Refreshments",
        "type": "Attack",
        "cooldown": "0.5s",
        "damage": "Combative Strike",
        "description": "Make the table snacks vanish or bring them back. Eat chocolates for 15% faster movement, or drink orange juice for 15% faster basic attacks. Each buff lasts 20 seconds."
      },
      {
        "key": "F",
        "name": "Ghost Revolver",
        "type": "Attack",
        "cooldown": "3s",
        "damage": "Combative Strike",
        "description": "Form a ghost revolver and fire once. The shot makes an enemy dodge sideways and briefly stuns them. It deals no damage. EX [Awakening Moves]"
      },
      {
        "key": "G",
        "name": "Temporary Doorway [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "25s",
        "damage": "High Impact / EX",
        "description": "Open a smaller doorway into your room without charging, It lasts 5 seconds. Your original entrance closes while it is open, then reopens. Create your room first."
      },
      {
        "key": "H",
        "name": "Ghost Pallet",
        "type": "Attack",
        "cooldown": "6s",
        "damage": "Combative Strike",
        "description": "Place a wooden pallet to climb on or cross a gap. Keep up to 3 at once. Each lasts 12 seconds and can be broken."
      },
      {
        "key": "J",
        "name": "Ghost Research [3 Bars]",
        "type": "Awakening / EX",
        "exCost": "3 EX Bars",
        "cooldown": "10s Base CD",
        "damage": "+10% DMG Dealt / -10% DMG Taken (Researched)",
        "specialEffects": "Applies Researched Until Death or Re-Cast | Dec 8–10 Added Yellow Temperance, Tubular Bells & Smoke on the Water",
        "description": "Interact with the computer inside your Ghost Room to look up a target Stand. Grants the Researched status effect (+10% damage dealt against users of that Stand and 10% damage reduction against their attacks) until you die or research a new Stand (further enhanced by Doom Repeller). Dec 8–10 hotfixes added Yellow Temperance, Tubular Bells, and Smoke on the Water to the Ghost Research database."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Burning Down The House in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 6 focus items."
      },
      {
        "q": "What combat role does Burning Down The House fulfill?",
        "a": "Burning Down The House functions primarily as an authentic Utility Stand with dedicated tools for competitive battles."
      },
      {
        "q": "Which Stands were added to Ghost Research in December 2026?",
        "a": "The Dec 8–10 UPDATE 2 hotfixes added Yellow Temperance, Tubular Bells, and Smoke on the Water to Ghost Research (+10% damage dealt / -10% damage taken until death or re-researching)."
      }
    ],
    "verifiedDate": "2026-12-10"
  },
  {
    "slug": "beyond-the-sea",
    "name": "Beyond the Sea",
    "canonicalUser": "Charming Man",
    "jojoPart": "Part 9: The JOJOLands",
    "rarity": "Legendary",
    "tier": {
      "pvp": "A+",
      "raid": "A",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items.",
    "lore": "Beyond the Sea is a powerful Stand possessed by Charming Man in Part 9: The JOJOLands.",
    "image": "/images/stands/beyond-the-sea.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Skin Camouflage",
        "description": "Alters skin texture to mimic stone, bark, and ocean water, granting near total visual transparency."
      },
      {
        "name": "Maelstrom Sense",
        "description": "Detects vibrations in wet surfaces, boosting dodge window during rain weather."
      },
      {
        "name": "UPDATE 1.5 Nerfs",
        "description": "Chip damage was reduced across Beyond the Sea's kit alongside shorter summon lifetimes. Crosscurrent deals lower damage, is now blockable, and no longer applies a true stun."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Tap Variant",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Executes Tap Variant dealing decisive Combative Strike with tactical combat utility."
      },
      {
        "key": "E",
        "name": "Held Variant",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Executes Held Variant dealing decisive Combative Strike with tactical combat utility."
      },
      {
        "key": "R",
        "name": "Jellyfish Summon",
        "type": "Attack",
        "cooldown": "45s",
        "damage": "Combative Strike",
        "description": "Summon a jellyfish that follows you and retaliates when either of you is attacked. ‌"
      },
      {
        "key": "T",
        "name": "Maelstrom",
        "type": "Attack",
        "cooldown": "23s",
        "damage": "Combative Strike",
        "description": "Circle a growing whirlpool at high speed and drag nearby enemies into its center ‌"
      },
      {
        "key": "Y",
        "name": "Riptide",
        "type": "Attack",
        "cooldown": "28s",
        "damage": "Combative Strike",
        "description": "Mark where a current begins, then choose its destination to carry enemies with the flow. VARIATION: Place Point [TAP AGAIN] Choose the starting point, then press the move again to place the destination. The current carries enemies along that route."
      },
      {
        "key": "F",
        "name": "Pilot Mode",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Summon your stand, then use Ctrl to enter or leave pilot control, Your camera and movement follow the stand ‌"
      },
      {
        "key": "G",
        "name": "Sunfish Sail",
        "type": "Attack",
        "cooldown": "55s",
        "damage": "Combative Strike",
        "description": "M1 while piloting Ride the ocean sunfish and sail across the water. EX [Awakening Moves]"
      },
      {
        "key": "H",
        "name": "Humu Summon [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "34s",
        "damage": "High Impact / EX",
        "description": "Summon a faster, stronger flying triggerfish that retaliates when either of you is attacked."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Beyond the Sea in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items."
      },
      {
        "q": "What combat role does Beyond the Sea fulfill?",
        "a": "Beyond the Sea functions primarily as an authentic Disruption Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "magicians-red",
    "name": "Magician's Red",
    "canonicalUser": "Muhammad Avdol",
    "jojoPart": "Part 3: Stardust Crusaders",
    "rarity": "Legendary",
    "tier": {
      "pvp": "S",
      "raid": "S",
      "farming": "S"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Mysterious Arrow [Part 3] (~11.25% equal chance across the 8 non-Pinnacle Part 3 Arrow Stands).",
    "lore": "Magician's Red is a powerful Stand possessed by Muhammad Avdol in Part 3: Stardust Crusaders.",
    "image": "/images/stands/magicians-red.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Crossfire Combustion",
        "description": "Spiritual flame ankhs burn hot enough to melt iron bars and ignite flammable props on contact."
      },
      {
        "name": "Heat Sensor",
        "description": "Detects ambient body temperature changes, revealing concealed or invisible players."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Red Pull",
        "type": "Attack",
        "cooldown": "28s",
        "damage": "Combative Strike",
        "description": "Yank an enemy toward you with a fiery tendril."
      },
      {
        "key": "E",
        "name": "Flaming Grasp",
        "type": "Attack",
        "cooldown": "35s",
        "damage": "Combative Strike",
        "description": "Grab an enemy and set them on fire. Burns them to ashes if their health is low enough."
      },
      {
        "key": "R",
        "name": "Barrage",
        "type": "Barrage",
        "cooldown": "23s",
        "damage": "Multi-Hit Rapid DMG",
        "description": "Pummel enemies with a measured barrage of punches, then knock them away. EX [Awakening Moves]"
      },
      {
        "key": "T",
        "name": "Red Bind [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "30s",
        "damage": "High Impact / EX",
        "description": "Your stand catches enemies, lifts them into the air, then slams them toward you. You can still move and attack. While piloting, enemies are thrown toward your Stand instead."
      },
      {
        "key": "Y",
        "name": "Life Detector [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "25s",
        "damage": "High Impact / EX",
        "description": "Mark nearby living enemies within 80 studs so Crossfire Hurricane can track them. Place the detector to mark nearby living enemies. While you are near it, Crossfire Hurricane can track the marked target closest to your aim."
      },
      {
        "key": "F",
        "name": "Flame Breath [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "25s",
        "damage": "High Impact / EX",
        "description": "Hold: breathe fire while walking for 1 EX bar upfront and 0.75 EX bars per second, ending on release or empty EX Hits: every 0.5 seconds, including ragdolled enemies, refreshing a 1-second knockdown with half damage on follow-up hits against ragdolled enemies. Blocking: greatly reduces damage and st"
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 110,
        "ability": 110
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Magician's Red in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 3 focus items."
      },
      {
        "q": "What combat role does Magician's Red fulfill?",
        "a": "Magician's Red functions primarily as an authentic Zoner Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "death-13",
    "name": "Death 13",
    "canonicalUser": "Mannish Boy",
    "jojoPart": "Part 3: Stardust Crusaders",
    "rarity": "Legendary",
    "tier": {
      "pvp": "S",
      "raid": "A",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Mysterious Arrow [Part 3] (~11.25% equal chance across the 8 non-Pinnacle Part 3 Arrow Stands).",
    "lore": "Death 13 is a powerful Stand possessed by Mannish Boy in Part 3: Stardust Crusaders.",
    "image": "/images/stands/death-13.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Drowsiness",
        "description": "Your light and heavy attacks and certain skills add Drowsiness. At 3 stacks, enemies become Tired. At 10, they can see Death 13 and be hurt by its attacks. At 30, they fall into Slumber. Stacks decay after 12 seconds without another hit."
      },
      {
        "name": "Slumber",
        "description": "Slumber lasts 6 seconds, up to 12 with more Ability. Taking damage shortens it by 1 second. Damage over 4 wakes sleeping targets instantly. After waking, the target resists Drowsiness and Slumber for 3 seconds."
      },
      {
        "name": "UPDATE 1.5 Sleep Realm & Scythe Buffs",
        "description": "Scythe M1 attacks were slightly sped up, Pan Smack now links smoothly into fist M1s, Sleep Realm damage increased across the board, and several Universal Evasive (50s CD) bugs against Death 13 moves were resolved."
      },
      {
        "name": "Dec 8–10 Stability Overhaul (~10 Dream & Scythe Fixes)",
        "description": "Dec 8–10 hotfixes delivered roughly ten targeted bug fixes across Death 13’s Nightmare realm, Drowsiness buildup (3 Tired / 8 Vulnerable / 35 Slumber stacks), and dream exit states."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Sleeping Powder",
        "type": "Attack",
        "cooldown": "14s",
        "damage": "Combative Strike",
        "description": "Blow out a cloud of sleeping powder that grows in size and slowly drifts forward. Anyone inside is briefly stunned, has their vision blurred, and gains 5 Drowsiness for every second they stay in it. it does no damage."
      },
      {
        "key": "E",
        "name": "Sleepwalk",
        "type": "Attack",
        "cooldown": "28s",
        "damage": "Combative Strike",
        "description": "Recover health while sleepwalking for 10 seconds. Hits during the first 2 seconds trigger a scythe counter that raises the attacker to 10 Drowsiness, or adds 5 if they already have 10 or more. Later hits wake you. Use again to wake early."
      },
      {
        "key": "R",
        "name": "Pan Smack",
        "type": "Attack",
        "cooldown": "14s",
        "damage": "Combative Strike",
        "description": "Whack the nearest enemy over the head with a frying pan. It knocks them forward and down and adds 5 Drowsiness. Small props in the swing go flying."
      },
      {
        "key": "T",
        "name": "Nightmare",
        "type": "Attack",
        "cooldown": "40s",
        "damage": "Combative Strike",
        "description": "Kneel and touch a sleeping enemy to take them into a dream for 30 seconds, where Death 13 fights them on its own. Use it beside any other sleeper to bring them into the same dream, or use it again to wake everyone. use Pilot to take control of Death 13, and again to return to your body at any time."
      },
      {
        "key": "Y",
        "name": "Taking control of Death 13: (LCtrl)",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Executes Taking control of Death 13: (LCtrl) dealing decisive Combative Strike with tactical combat utility."
      },
      {
        "key": "F",
        "name": "Lali Ho",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Kneel and touch a sleeping enemy with Nightmare to take them into a dream for 30 seconds. Use Nightmare beside any other sleeper to bring them into the same dream. Nightmare can be reused to wake everyone. Death 13 automatically fights targets inside the nightmare on its own. You are able to persona"
      },
      {
        "key": "G",
        "name": "Living Weapon",
        "type": "Attack",
        "cooldown": "18s",
        "damage": "Combative Strike",
        "description": "Three random pieces of furniture rise around Death 13, hang high for a moment, then fly at a target. Each one that lands stuns briefly, and the last one sends them flying. They can be blocked or broken. [Scary Box: Drop a cage where you aim, trapping the dreamer for 5 seconds. Death 13 can pass thro"
      },
      {
        "key": "H",
        "name": "Vanishing Reap",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Death 13 vanishes, appears infront of the opponent and slashes with its scythe."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Death 13 in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 3 focus items."
      },
      {
        "q": "What combat role does Death 13 fulfill?",
        "a": "Death 13 functions primarily as an authentic Disruption Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-10"
  },
  {
    "slug": "catch-the-rainbow",
    "name": "Catch The Rainbow",
    "canonicalUser": "Blackmore",
    "jojoPart": "Part 7: Steel Ball Run",
    "rarity": "Legendary",
    "tier": {
      "pvp": "A+",
      "raid": "A",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Story-Locked Arrow Stand: Complete Storyline Quest Chapter 10 first (until you finish the Storyline, Catch The Rainbow is locked out of all Arrows!). Then roll from Mysterious, Lucky (34.0% Legendary), or Bizarre Arrows (57.9% Legendary). Note: Blackmore's side quest rewards a Mysterious Arrow & Blackmore's Outfit, NOT the Stand itself.",
    "lore": "“I… have the ability to catch the rainbow.” The mask-like Stand of Blackmore grants control over rain, letting him walk on suspended raindrops or slice enemies with razor-sharp water projectiles.",
    "image": "/images/stands/catch-the-rainbow.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Weather Requirement & Ocarina Rain",
        "description": "Catch The Rainbow requires fog, natural rain, an active fire hydrant within 30 studs, or rain summoned via Generic Unbranded Ocarina (5 EX Bars, usable with mask off) to activate its Stand abilities."
      },
      {
        "name": "Rain Walking / Floating",
        "description": "Summon your Stand and hold Space briefly to rise; release Jump to maintain altitude and float horizontally (sprint for faster air travel). Hold Z to descend. As of Update 1, walking down to the ground no longer inflicts fall damage, and Rain Walk is capped in Ranked Mode."
      },
      {
        "name": "Hidden Aerial Controls (Rain Transport)",
        "description": "While floating in Rain Walk, press E to activate Rain Transport and hide inside the rain; aim at an enemy and press M1 for a teleport ambush follow-up. With the mask on, Left Ctrl launches Body Projectile."
      },
      {
        "name": "UPDATE 1.5 Ranked Weather Cycle (30–60s Dry / 60s Rain)",
        "description": "Ranked arenas no longer spawn permanent rain. Instead, matches begin dry for 30–60 seconds before transitioning into 60 seconds of active rain on a repeating cycle—making the newly buffed 3-EX Generic Unbranded Ocarina essential for dry-phase offense."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "M1 Strikes / Frozen Dagger Slashes",
        "type": "Attack",
        "damage": "Buffed Frozen Knife DMG",
        "description": "Standard M1 rushes and frozen rain-blade slashes. UPDATE 1.5 nerfed dagger M1 damage and reduced overly frequent limb-severing procs."
      },
      {
        "key": "E",
        "name": "Weapons Of Rain",
        "type": "Attack",
        "cooldown": "23s",
        "damage": "7 Water Shots + Soaked",
        "description": "Fires seven water projectiles toward your aim that apply Soaked on impact and douse fire/gasoline. Hitbox size, range, and projectile speed were buffed in Update 1."
      },
      {
        "key": "R",
        "name": "Motionless Rain",
        "type": "Utility",
        "cooldown": "45s",
        "description": "Surround yourself with suspended raindrops for projectile defense (mask must be worn). Drops remain until consumed; scales +1 extra drop per arm for every 50 Ability points."
      },
      {
        "key": "T",
        "name": "Triple Shot",
        "type": "Attack",
        "cooldown": "27s",
        "damage": "3 Ranged Shots",
        "description": "Fire three razor-sharp raindrops toward your cursor."
      },
      {
        "key": "Y",
        "name": "Rain Catch",
        "type": "Attack",
        "cooldown": "32s",
        "damage": "Guard-Bypass Dive & Execute",
        "blockable": false,
        "parriable": true,
        "description": "Leap up and press again midair to dive (or dive immediately while airborne), catching an enemy through ordinary guard and executing weakened targets. Update 1 increased aim range, made the dive steerable, and fixed post-grab jitter. Can be perfect blocked."
      },
      {
        "key": "Ctrl",
        "name": "Body Projectile",
        "type": "Attack",
        "cooldown": "28s",
        "damage": "Steerable Arm Grab",
        "description": "Requires mask worn. Detach your arm and steer it with your camera to grab distant targets."
      },
      {
        "key": "T (Hold) + E",
        "name": "Frozen Rain",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "cooldown": "35s",
        "damage": "20s Bleed Dagger / Limb Sever",
        "description": "Forms a frozen rain dagger for 20 seconds, replacing light and heavy attacks with high-damage bleeding slashes capable of severing limbs."
      },
      {
        "key": "T (Hold) + R",
        "name": "Generic Unbranded Ocarina",
        "type": "Awakening / EX",
        "exCost": "3 Bars",
        "cooldown": "90s",
        "damage": "30s Summoned Rain",
        "description": "UPDATE 1.5 Buff: Spend 3 EX Bars (down from 5 EX Bars) to summon artificial rain around the battlefield for an extended duration (90s base cooldown), letting Blackmore trigger Motionless Rain and Weapons of Rain without waiting for server weather or Ranked rain phases. Dec 8–10 hotfix fixed Generic Unbranded Ocarina triggering improperly right after Weather Report’s rain ended."
      }
    ],
    "abilityScaling": [
      "Motionless Rain creates 1 additional defensive drop per arm for every 50 Ability points invested.",
      "Higher Ability builds enable faster EX generation for Frozen Rain (2 Bars) and Generic Unbranded Ocarina (5 Bars)."
    ],
    "recommendedBuild": {
      "points": {
        "health": 107,
        "damage": 93,
        "ability": 100
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Caesar Hamon bubbles complement Catch The Rainbow ranged zoning, while 93 Damage boosts Frozen Rain dagger M1s and 100 Ability adds defensive Motionless Rain droplets (+2 per arm at 100 Abil)."
    },
    "pros": [
      "Generic Unbranded Ocarina lets you summon 30s of rain on demand—even with the mask off",
      "Rain Walk offers unmatched aerial positioning with zero fall damage when descending",
      "Steerable Rain Catch bypasses ordinary guard and executes low-HP targets",
      "Buffed Weapons Of Rain and Frozen Rain M1/M2 damage in Update 1"
    ],
    "cons": [
      "Generic Unbranded Ocarina requires 5 EX Bars and a long 90s cooldown",
      "Completely reliant on rain, fog, or hydrants within 30 studs when Ocarina is on cooldown",
      "Cannot be rolled from arrows until the main storyline is beaten"
    ],
    "faqs": [
      {
        "q": "How do you get Catch The Rainbow in Roblox STAND OUT?",
        "a": "Complete Storyline Chapter 10 first to unlock Catch The Rainbow inside the Arrow summon pool, then roll Mysterious Arrows, Lucky Arrows (34.0% Legendary tier), or Bizarre Arrows (57.9% Legendary tier). Blackmore's Leprechaun side quest awards a Mysterious Arrow and his cosmetic outfit rather than the Stand directly."
      },
      {
        "q": "Why won't Catch The Rainbow work when it isn't raining?",
        "a": "Catch The Rainbow requires active Rain, Fog, or an open Fire Hydrant within 30 studs to cast Stand abilities. However, Update 1 added 'Generic Unbranded Ocarina' (5 EX Bars, 90s CD, usable mask-off) which summons 30 seconds of rain anywhere once you play the song."
      },
      {
        "q": "What rarity is Catch The Rainbow and what Part is it from?",
        "a": "Catch The Rainbow is a Legendary Stand wielded by Blackmore from JoJo Part 7: Steel Ball Run."
      }
    ],
    "verifiedDate": "2026-12-10",
    "seoTitle": "Catch The Rainbow Stand Out – Story Unlock, Rain Ocarina & Moveset",
    "seoDescription": "How to get Catch The Rainbow (Legendary) in Roblox STAND OUT: requires beating Storyline Chapter 10 first to unlock in Stand Arrows (Blackmore quest gives outfit/arrow). Includes Update 1 Rain Ocarina (5 EX), Rain Walk & Lv100 build.",
    "showcaseImages": [
      {
        "src": "/images/stands/catch-the-rainbow-pose.webp",
        "alt": "Blackmore Catch The Rainbow rain walking pose in Roblox STAND OUT",
        "title": "Rain Walk / Float",
        "caption": "Hold Space to ascend on suspended raindrops and traverse midair effortlessly.",
        "width": 393,
        "height": 272
      },
      {
        "src": "/images/stands/catch-the-rainbow-rain-transport.webp",
        "alt": "Catch The Rainbow Rain Transport ambush teleport in STAND OUT",
        "title": "Rain Transport (Air E → M1)",
        "caption": "Hide inside rain mid-float and teleport directly behind aimed opponents.",
        "width": 400,
        "height": 387
      },
      {
        "src": "/images/stands/catch-the-rainbow-weapons-of-rain.webp",
        "alt": "Catch The Rainbow Motionless Rain projectile shield & Water shots in STAND OUT",
        "title": "Weapons & Motionless Rain",
        "caption": "Suspended raindrop barrier (scales +1 drop per 50 Ability) + 7 Soaked shots.",
        "width": 260,
        "height": 273
      },
      {
        "src": "/images/stands/catch-the-rainbow-rain-ocarina.webp",
        "alt": "Catch The Rainbow Generic Unbranded Ocarina 5 EX Bar rain summon in STAND OUT",
        "title": "Rain Ocarina (5 EX Bars)",
        "caption": "Update 1 move: play Rhapsody of Rain (D, F, high D x2) for 30s of rain anywhere!",
        "width": 234,
        "height": 249
      }
    ],
    "combatGuide": {
      "quickSummary": "Most players get stuck trying to unlock or activate Catch The Rainbow: you MUST beat Storyline Chapter 10 before rolling it from Arrows, and in dry weather you can either fight near a bursting fire hydrant (30 studs) or play Update 1's Generic Unbranded Ocarina (5 EX Bars) to summon 30 seconds of rain on command.",
      "bestCombos": [
        {
          "name": "Dry-Arena Ocarina Lock",
          "sequence": "Charge 5 EX (Pose P) → Hold T + Ocarina (Low D, F, High D x2) → Rain Walk (Hold Space) → E (Rain Transport → M1) → R (Weapons of Rain)",
          "notes": "Creates your own 30-second rainstorm in Ranked/dry plazas so your full ranged + teleport kit unlocks immediately."
        },
        {
          "name": "Bleed Sever Pressure",
          "sequence": "Frozen Rain (2 EX Dagger) → M1 x3 (Bleed) → Rain Catch Dive (Leap + Catch GB) → Triple Shot",
          "notes": "Stacks Update 1 buffed Frozen Knife damage with limb-severing Bleed and a guard-piercing aerial dive execute."
        }
      ],
      "pvpStrategy": "Wear the Mask whenever fighting to enable Motionless Rain projectile shields and Ctrl Body Projectile grabs. In dry servers, hover near city fire hydrants (hit them open to create a 30-stud water aura) or charge 5 EX for Ocarina. Note that Rain Walk mobility is balanced/capped inside 1v1 Ranked Arena.",
      "pveStrategy": "Awesome Raid kiter: Rain Walk elevates you cleanly above ground melee bosses while Triple Shot and Weapons of Rain safely whittle down boss HP and wash Highway Star's Scent off.",
      "howToCounter": [
        "Wait out the 30-second Ocarina / natural rain window and fight far away from broken fire hydrants—without fog/rain within 30 studs, Catch The Rainbow cannot cast Stand skills.",
        "Perfect Block (`F`) Rain Catch's aerial dive (it pierces normal guard, but is PB-able!).",
        "Force Blackmore out of the air using anti-flight moves like Hermit Purple's Hermit Grasp EX or The Hand's Bring to Me."
      ],
      "recommendedItems": [
        "Blackmore's Outfit / Caesar Hamon (bubbles synergize with Soaked status from Weapons of Rain!)",
        "Fire Hydrant Map Awareness + Ability Investment (every 50 Ability adds 1 extra Motionless Rain shield drop per arm)"
      ],
      "commonMistakes": [
        "Wasting Lucky or Bizarre Arrows BEFORE beating Storyline Chapter 10—CTR stays locked out of your arrow pool until you beat the story!",
        "Confusing Blackmore's Rainbow side quest for the Stand unlock (that quest gives a Mysterious Arrow + Blackmore Jacket/Pants).",
        "Summoning without natural Rain/Fog/Hydrant and wondering why moves don't fire—use Ocarina (5 EX) even with the Mask off!"
      ]
    }
  },
  {
    "slug": "silver-chariot",
    "name": "Silver Chariot",
    "canonicalUser": "Jean Pierre Polnareff",
    "jojoPart": "Part 3: Stardust Crusaders",
    "rarity": "Legendary",
    "tier": {
      "pvp": "S",
      "raid": "A+",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Rollable from Mysterious Arrows (~14.5% Legendary pool), Lucky Arrows (34.0% Legendary), Bizarre Arrows (57.9% Legendary), or Mysterious Arrow [Part 3] (~11.25% equal chance across the 8 non-Pinnacle Part 3 Stands).",
    "lore": "“I'm going to turn you into a pin-cushion!” Jean Pierre Polnareff's armored rapier Stand delivers blistering thrust speed and can shed its silver armor for larger hitboxes and faster swings.",
    "image": "/images/stands/silver-chariot.webp",
    "combatRole": "Speed / Hit-and-Run",
    "passives": [
      {
        "name": "Armor On vs Armor Off Stance (Update 1 Tuned)",
        "description": "Default Armored stance grants extra protection (slightly faster Armor-On speed as of Nov 22). Activating Armor Toggle (1 EX Bar, slows EX drain) sheds armor for larger hitboxes and faster rapid thrusts (Armor-Off speed tuned slightly on Nov 22)."
      },
      {
        "name": "Disarmed Rapier Rule",
        "description": "Firing Blade Eject leaves Chariot without its rapier, disabling Stand moves until the blade returns or you manually walk up and pick it back up."
      }
    ],
    "moveset": [
      {
        "key": "LMB / M2",
        "name": "Rapier Thrust Combo & Heavy",
        "type": "Attack",
        "cooldown": "None",
        "description": "Fast piercing rapier M1 string capped by an M2 thrust. Shedding armor via Armor Toggle increases attack speed and expands rapier hitboxes."
      },
      {
        "key": "E",
        "name": "Rapier Rush",
        "type": "Barrage",
        "cooldown": "23s",
        "description": "Unleash a lightning-fast flurry of rapier thrusts. Following UPDATE 1.5's barrage rework, normal barrages ragdoll cleanly on knockback so opponents can no longer be camped effortlessly post-barrage.",
        "specialEffects": "Blockable until ragdoll finisher"
      },
      {
        "key": "Base Skill",
        "name": "French Rotation",
        "type": "Attack",
        "cooldown": "20s",
        "damage": "Bleed AoE (80% Strength / 20% Ability)",
        "description": "Silver Chariot spins cleanly and slices all nearby targets, applying Bleed, knocking enemies back, and breaking blocking guards unless Perfect Blocked.",
        "specialEffects": "Breaks Block (Parryable)"
      },
      {
        "key": "Y",
        "name": "Blade Eject (Ricochet)",
        "type": "Attack",
        "cooldown": "30s",
        "description": "Launch the rapier blade off its hilt as a high-speed ricocheting projectile. You cannot use any Stand skills until retrieving or recalling the blade."
      },
      {
        "key": "V",
        "name": "Your Last Moments",
        "type": "Heavy",
        "cooldown": "34s",
        "description": "Deliver a heavy rapier thrust engineered to execute weakened opponents cleanly."
      },
      {
        "key": "EX [1 Bar]",
        "name": "Rapier Uppercut",
        "type": "Awakening / EX",
        "exCost": "1 EX Bar",
        "cooldown": "16s",
        "damage": "11 base (22.44 at max Strength; 80% STR / 20% ABIL)",
        "description": "Added to EX Awakening (Trello-updated Dec 2, 2026). Sweep the rapier upward (armor on or off) to break guard and launch the opponent slightly forward. Catch falling foes with M2 or follow-ups before they touch the ground.",
        "specialEffects": "Breaks Block (Parryable — red flash & chime telegraph)"
      },
      {
        "key": "EX [1 Bar]",
        "name": "Armor Toggle",
        "type": "Awakening / EX",
        "exCost": "1 EX Bar + Drain",
        "cooldown": "20s",
        "description": "Spend 1 EX Bar to shed Silver Chariot's silver armor for faster swings, enhanced agility, and expanded hitboxes (drains EX slowly while active). Toggle again to re-equip armor."
      },
      {
        "key": "EX [2 Bars]",
        "name": "Chariot Barrage",
        "type": "Awakening / EX",
        "exCost": "2 EX Bars",
        "cooldown": "22s",
        "damage": "4x3 base + 7 finisher (6.12x4 + 14.28 at max STR; 80% STR / 20% ABIL)",
        "specialEffects": "Requires Armor Off + Rapier equipped; moves at 80% walk speed | First 4 hits blockable; 5th breaks guard (Parryable)",
        "description": "Updated Dec 2, 2026: With Silver Chariot's armor shed, execute five linked rapier lunges while walking at 80% speed. The first four hits link cleanly (blockable), and the telegraphed fifth strike breaks guard, knocks back, and ragdolls."
      }
    ],
    "abilityScaling": [
      "French Rotation: Scales 80% Strength / 20% Ability with Bleed DoT.",
      "Rapier Uppercut [1 EX]: 11 base damage (up to 22.44 at full Strength before combo scaling), scaling 80% Strength / 20% Ability.",
      "Chariot Barrage [2 EX]: Four linking strikes deal 3 base damage (up to 6.12 max STR) and the guard-breaking finisher deals 7 base damage (up to 14.28 max STR), scaling 80% Strength / 20% Ability."
    ],
    "recommendedBuild": {
      "points": {
        "health": 100,
        "damage": 127,
        "ability": 73
      },
      "subAbility": "Hamon (Caesar Path) or Vampire",
      "synergyNotes": "Invest heavily into Damage (127) and Health (100) with 73 Ability since French Rotation and core rapier thrusts scale overwhelmingly off Strength. Dec 6 hotfixes also fixed Silver Chariot turning invisible; Caesar Hamon adds bubble pressure into Rapier Uppercut."
    },
    "pros": [
      "Blistering M1 speed and enlarged Armor-Off hitboxes dominate neutral spacing",
      "French Rotation acts as a built-in emergency stun-breaker with Bleed pressure",
      "New Update 1 Rapier Uppercut restores crisp Guardbreak threat",
      "High roll accessibility (34% in Lucky / 57.9% in Bizarre / Part 3 Focus Arrow)"
    ],
    "cons": [
      "Missing Blade Eject disarms Silver Chariot and locks all Stand skills until retrieved",
      "French Rotation no longer guardbreaks after Update 1 (players can hold F through the spin)",
      "Armor Toggle steadily drains your EX meter, requiring careful bar management"
    ],
    "faqs": [
      {
        "q": "What rarity is Silver Chariot in STAND OUT?",
        "a": "Silver Chariot is a Legendary Stand (Part 3), rollable at ~21.4% total Legendary tier via standard Mysterious Arrows, 34.0% via Lucky Arrows, 57.9% via Bizarre Arrows, or crafted Part 3 Focus Arrows."
      },
      {
        "q": "What changed in the Silver Chariot Update 1 Rework?",
        "a": "Studio Umbra added two new abilities—Rapier Uppercut (now Silver Chariot's Guardbreak) and Chariot Barrage—removed the guardbreak property from French Rotation, updated hit effects, and rebalanced Armor-On vs Armor-Off speeds."
      },
      {
        "q": "What are the best stats for Silver Chariot (Level 100)?",
        "a": "100 Health, 127 Damage, and 73 Ability with Caesar Hamon or Vampire maximizes rapid rapier burst while keeping enough Ability for French Rotation (20% Ability) and EX upkeep."
      }
    ],
    "verifiedDate": "2026-12-04",
    "seoTitle": "Silver Chariot Stand Out – Legendary Rarity, Rework Moveset & Best Build",
    "seoDescription": "Silver Chariot (Legendary Stand) guide in Roblox STAND OUT: Update 1 Rapier Uppercut guardbreak, Chariot Barrage, Armor Toggle (1 EX) hitbox boost, Blade Eject ricochet & Lv100 build.",
    "showcaseImages": [
      {
        "src": "/images/stands/silver-chariot-pose.webp",
        "alt": "Jean Pierre Polnareff Silver Chariot pose in Roblox STAND OUT",
        "title": "Silver Chariot Pose (Legendary)",
        "caption": "Part 3 Legendary duelist balancing Armor defense vs EX speed modes.",
        "width": 720,
        "height": 274
      },
      {
        "src": "/images/stands/silver-chariot-uppercut.webp",
        "alt": "Silver Chariot 1 EX Rapier Uppercut guard break in STAND OUT",
        "title": "Rapier Uppercut (1 EX Bar)",
        "caption": "Updated Dec 2: 16s CD guard break dealing 11–22.44 damage for airborne M2 extensions.",
        "width": 227,
        "height": 218
      },
      {
        "src": "/images/stands/silver-chariot-barrage.webp",
        "alt": "Silver Chariot 2 EX Armor-Off Chariot Barrage in STAND OUT",
        "title": "Chariot Barrage (2 EX Bars)",
        "caption": "Requires Armor Toggle off: 5-hit moving rapier chain ending in a telegraphed guard break.",
        "width": 270,
        "height": 215
      },
      {
        "src": "/images/stands/silver-chariot-blade-eject.webp",
        "alt": "Silver Chariot Blade Eject projectile in STAND OUT",
        "title": "Blade Eject & Armor Off",
        "caption": "Fire a ricocheting blade at long range, trading skill access until retrieved.",
        "width": 397,
        "height": 283
      }
    ],
    "combatGuide": {
      "quickSummary": "Silver Chariot got two major Update 1 tools—Rapier Uppercut (new Guardbreak) and Chariot Barrage—while French Rotation shifted purely into a Bleed spin/stun-escape. Play tight footsies, shed armor when confirming bursts, and pick up your blade quickly after Blade Eject.",
      "bestCombos": [
        {
          "name": "Update 1 Guardbreak Confirm",
          "sequence": "M1 x3 → Rapier Uppercut (Guardbreak) → Dash Q → Rapier Rush (E) → Your Last Moments (V)",
          "notes": "Punishes anyone holding F expecting French Rotation; launches and chains straight into execution."
        },
        {
          "name": "Armor-Off Blitz",
          "sequence": "Armor Toggle (1 EX) → Dash Q → M1 x4 → French Rotation (Bleed) → Blade Eject (close range pick-up)",
          "notes": "Expanded Armor-Off hitboxes catch back-dashes easily, and shooting Blade Eject point-blank lets you grab the sword back instantly."
        }
      ],
      "pvpStrategy": "Force opponents to respect Rapier Uppercut whenever they turtle against M1s. Save French Rotation either as a stun-break defensive panic tool or to stack Bleed at the end of strings—never expect it to crack a full guard anymore.",
      "pveStrategy": "Solid boss DPS with Armor Off active + Hamon Damage boosts; Blade Eject snipes fleeing raid NPCs across long Train cars.",
      "howToCounter": [
        "Hold Block against French Rotation post-Update 1—it no longer guardbreaks!",
        "Punish Silver Chariot aggressively the moment it whiffs Blade Eject and is disarmed.",
        "Watch for Rapier Uppercut startups and Perfect Block (`F`) to trigger +0.2s endlag."
      ],
      "recommendedItems": [
        "Caesar Hamon or Vampire Sub-Ability",
        "Jotaro / Polnareff-style Strength & Cooldown Accessories",
        "Part 3 Mysterious Arrow (fastest craftable focus roll)"
      ],
      "commonMistakes": [
        "Using French Rotation as a guardbreaker—only Rapier Uppercut breaks block after Update 1.",
        "Firing Blade Eject off rooftops into oceans where you cannot walk over the sword to retrieve it.",
        "Leaving Armor Off active while running across the map, draining EX bars for zero value."
      ]
    }
  },
  {
    "slug": "strength",
    "name": "Strength",
    "canonicalUser": "Forever",
    "jojoPart": "Part 3: Stardust Crusaders",
    "rarity": "Legendary",
    "tier": {
      "pvp": "B",
      "raid": "A",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Mysterious Arrow [Part 3] (~11.25% equal chance across the 8 non-Pinnacle Part 3 Arrow Stands).",
    "lore": "Strength is a powerful Stand possessed by Forever in Part 3: Stardust Crusaders.",
    "image": "/images/stands/strength.webp",
    "combatRole": "Tank",
    "passives": [
      {
        "name": "Ship Metamorphosis",
        "description": "Binds with marine vessels, controlling propellers, winches, and steel bulkheads as bodily extensions."
      },
      {
        "name": "Hull Trap",
        "description": "Manipulates mechanical structures to entrap boarders within pressurized holds and pipes."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Pilot Mode",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Summon your stand, then use Ctrl to enter or leave pilot control. Your camera and movement follow the stand. This stand stays on the ground while you pilot it. [Building Strength / Speed Mode [HOLD]: Toggle between power mode and speed mode. ]"
      },
      {
        "key": "E",
        "name": "Ship Scraps",
        "type": "Attack",
        "cooldown": "23s",
        "damage": "Combative Strike",
        "description": "Lob ship debris high into the air to land where you’re aiming."
      },
      {
        "key": "R",
        "name": "Hooked",
        "type": "Attack",
        "cooldown": "5s",
        "damage": "Combative Strike",
        "description": "Snag an enemy with a chain hook and reel them in."
      },
      {
        "key": "T",
        "name": "Hull Trap",
        "type": "Attack",
        "cooldown": "5s",
        "damage": "Combative Strike",
        "description": "Set a hidden hull plate trap that snares anyone who sets on it."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 130,
        "damage": 90,
        "ability": 80
      },
      "subAbility": "Hamon (Jonathan Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Strength in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 3 focus items."
      },
      {
        "q": "What combat role does Strength fulfill?",
        "a": "Strength functions primarily as an authentic Tank Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "yellow-temperance",
    "name": "Yellow Temperance",
    "canonicalUser": "Rubber Soul",
    "jojoPart": "Part 3: Stardust Crusaders",
    "rarity": "Rare",
    "tier": {
      "pvp": "A",
      "raid": "A",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Mysterious Arrow [Part 3] (~11.25% equal chance across the 8 non-Pinnacle Part 3 Arrow Stands).",
    "lore": "Yellow Temperance is a powerful Stand possessed by Rubber Soul in Part 3: Stardust Crusaders.",
    "image": "/images/stands/yellow-temperance.webp",
    "combatRole": "Tank",
    "passives": [
      {
        "name": "SBR UPDATE Rework (Dec 24, 2026)",
        "description": "Official 12/24/26 (SBR UPDATE) changelog confirms Yellow Temperance was reworked. Studio Umbra’s official Trello currently holds a placeholder \"Yellow Temperance Revamp\" card with no published move text yet—legacy skills below remain documented for reference until updated Trello stats post."
      },
      {
        "name": "Trapped Breath",
        "description": "Living Armor holds 100 air and uses 5 each second. Hits cost another 1.25 air for each point of damage taken. With no air left you lose 12% of your max health each second. Hold Living Armor to open or close the mask; tap to remove the suit. Taking..."
      },
      {
        "name": "Assimilation",
        "description": "Repeated hits and contact with slime build up to 10 stacks per enemy. Damage rises from 0.25 each second at one stack to 2.5 at ten, before bonuses and protection. Fresh slime adds stacks and refreshes the effect. Overlapping puddles still apply o..."
      },
      {
        "name": "Feeding Slime",
        "description": "Your damage bonus counts your own Assimilation stacks across every enemy, Ten stacks on one enemy and five on another give you 15% more damage. When their slime wears off or is cleansed, you lose that part of the bonus. Dying or changing Stands cl..."
      },
      {
        "name": "Assimilation",
        "description": "Spread slime in front of you to consume loose props or finish downed enemies, filling your yellow bar. Hold to empty the bar into a puddle beneath you. More stored slime makes a larger puddle. Base cooldown: 8s"
      },
      {
        "name": "UPDATE 1.5 Resistance Nerf & Fixes",
        "description": "Living Armor resistance values were nerfed alongside global stat buff/debuff stacking falloff. Fixed ability timing bugs, pose lockouts, and jump-stuck states after interrupted casts."
      },
      {
        "name": "Ghost Research Target (Dec 8–10)",
        "description": "Added to Burning Down The House’s Ghost Research computer on Dec 8–10—Emporio users can research Yellow Temperance for +10% damage dealt and 10% damage reduction against you."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Ravenous Flurry",
        "type": "Barrage",
        "cooldown": "18s",
        "damage": "Multi-Hit Rapid DMG",
        "description": "Sweep enemies left, then right, before all four tentacles slam them forward and knock them down. Each blow adds assimilation"
      },
      {
        "key": "E",
        "name": "Borrowed Face (UPDATE 2 Disguises)",
        "type": "Utility",
        "cooldown": "16s",
        "damage": "Disguise / Stealth",
        "description": "Aim near a player, NPC, wild Beach Seal, Turkey, or world Prop within 300 studs to copy their appearance (Seal, Turkey & Prop disguises added in UPDATE 2). Usable behind cover; tap again to revert. Dec 8–10 hotfix resolved Borrowed Face incorrectly copying distant NPCs beyond its intended range."
      },
      {
        "key": "R",
        "name": "Living Armor",
        "type": "Attack",
        "cooldown": "8s",
        "damage": "Combative Strike",
        "description": "Wrap yourself in slime to take 65% less damage and coat nearby players in Assimilation. Air drains over time and when hit; at zero lose 12% of your max health each second. Tap again to remove the suit. Hold to open or close its mask; an open mask restores air, but body protection falls to 35%."
      },
      {
        "key": "T",
        "name": "Crawling Temperance [1 Bar] (Wall Climb)",
        "type": "Awakening / EX",
        "cooldown": "20s",
        "damage": "High Impact / EX",
        "description": "Grow four tentacles that lift you off the ground and carry you quickly for 6 seconds—updated in UPDATE 2 so Crawling Temperance can climb walls smoothly. Steer with movement controls; tap again to retract."
      },
      {
        "key": "Y",
        "name": "Borrowed Stand [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "20s",
        "damage": "High Impact / EX",
        "description": "While disguised, shape your slime into their Stand. You can pilot the imitation and throw punches, but cannot use its skills. Use again to dissolve it. (Posing with the imitated stand)"
      },
      {
        "key": "F",
        "name": "Play Dead [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "25s",
        "damage": "High Impact / EX",
        "description": "While disguised, prepare to fake your death. The next enemy blow within 8 seconds deals no damage and makes you fall like a corpse. After 3 seconds, Burst out of the disguise and reveal your real health."
      },
      {
        "key": "G",
        "name": "Assimilation Trail [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "18s",
        "damage": "High Impact / EX",
        "description": "For 6 seconds, leave slime puddles as you move. Enemies touching them gain Assimilation, and the puddles grow as they feed. Each puddle lasts 12 seconds. Use again to stop early."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 130,
        "damage": 90,
        "ability": 80
      },
      "subAbility": "Hamon (Jonathan Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "Was Yellow Temperance reworked in the SBR UPDATE?",
        "a": "Yes. The official 12/24/26 (SBR UPDATE) changelog confirms Yellow Temperance was reworked. However, the developer Trello \"Yellow Temperance Revamp\" card does not yet publish updated numerical values or full ability text, so this page marks exact new figures as pending official documentation."
      },
      {
        "q": "How do I obtain Yellow Temperance in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 3 focus items."
      },
      {
        "q": "What combat role does Yellow Temperance fulfill?",
        "a": "Yellow Temperance functions primarily as an authentic Tank Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-26",
    "seoTitle": "Yellow Temperance Stand Out – Dec 24 Rework, Moveset & Build",
    "seoDescription": "Yellow Temperance guide for Roblox STAND OUT (SBR UPDATE / Update 3): confirmed Dec 24, 2026 rework status, legacy Assimilation & Living Armor reference kit, and Ghost Research target notes."
  },
  {
    "slug": "yo-yo-ma",
    "name": "Yo-Yo Ma",
    "canonicalUser": "D an G",
    "jojoPart": "Part 6: Stone Ocean",
    "rarity": "Rare",
    "tier": {
      "pvp": "B",
      "raid": "B",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 6 focus items.",
    "lore": "Yo-Yo Ma is a powerful Stand possessed by D an G in Part 6: Stone Ocean.",
    "image": "/images/stands/yo-yo-ma.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Stand Aura",
        "description": "Intrinsically manifests user Stand power, scaling combat effectiveness with Ability stat points."
      },
      {
        "name": "Throwable Knockout Vulnerability (Dec 11–12)",
        "description": "Yo-Yo Ma takes no direct damage while active, but per the December 11–12 UPDATE 2 update it can be stunned / knocked out for 5–15 seconds when hit by throwable items—duration scales with the size of the throwable."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "A Devil in Disguise/Automatic Stand",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Hold E while aiming at someone within 100 studs of the stand to follow them. It follows from behind and stops when watched. Yo-Yo Ma sends mosquitos after its chosen target, Acidic Saliva leaves them Muted."
      },
      {
        "key": "E",
        "name": "Repulsive",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Yo-Yo Ma takes no damage, but can be stunned or knocked away—including a 5–15 second knockout stun from throwable items depending on the throwable size (Dec 11–12 update). Close hits splash saliva onto the attacker and makes them Stinky. Sending it flying splashes nearby enemies too."
      },
      {
        "key": "R",
        "name": "Crybaby",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "If the user is attacked while piloting the stand, they will cry out and be stunned for a few seconds."
      },
      {
        "key": "T",
        "name": "An Expert Craftsman",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Talk to Yo-Yo Ma while it is parked or following someone else. It can craft using your materials, heal 30 health, or shine your boots to grant Encouraged, giving 10% more damage for 40 seconds. Collect finished crafts within five seconds before someone else does. Your materials are only spent when t"
      },
      {
        "key": "Y",
        "name": "Tainted Item",
        "type": "Attack",
        "cooldown": "15s",
        "damage": "Combative Strike",
        "description": "Hold to cycle through items, then tap to make one in Yo-Yo Ma’s empty stomach. Use Treacherous Hoarder to spit it out. Real Mysterious Arrows and Rokakas take 60 to 30 minutes to make again. SSSS Rokakas and Over Heaven Arrows are fakes that deal delayed acid damage when used."
      },
      {
        "key": "F",
        "name": "Tap",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "(Eating the selected object)"
      },
      {
        "key": "G",
        "name": "Drooling Menace",
        "type": "Attack",
        "cooldown": "12s",
        "damage": "Combative Strike",
        "description": "Coat the ground and nearby objects in Acidic Saliva, damaging enemies and leaving them Muted. It also contaminates connected water. ABILITY SCALING: Ability makes the pool up to 30% wider."
      },
      {
        "key": "H",
        "name": "Treacherous Hoarder",
        "type": "Attack",
        "cooldown": "3s",
        "damage": "Combative Strike",
        "description": "Swallow nearby items to carry them back to you, then interact to collect them. Use the move again to spit out items or launch swallowed throwables, leaving a trail of saliva. Heavy hits force them out."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Vulnerable to throwable items: hitting Yo-Yo Ma with a throwable stuns/knocks it out for 5–15 seconds depending on the throwable size (Dec 11–12 update)",
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Yo-Yo Ma in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 6 focus items."
      },
      {
        "q": "How do you stun or counter Yo-Yo Ma with throwables?",
        "a": "Added in the December 11–12 UPDATE 2 update, hitting Yo-Yo Ma with a throwable item knocks it out/stuns it for 5–15 seconds depending on the throwable size—larger throwables produce longer stuns."
      },
      {
        "q": "What combat role does Yo-Yo Ma fulfill?",
        "a": "Yo-Yo Ma functions primarily as an authentic Disruption Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-19",
    "combatGuide": {
      "quickSummary": "Yo-Yo Ma pressures targets automatically with Acidic Saliva, Mute, and utility crafting—but must watch out for throwable items that stun it for 5–15 seconds.",
      "bestCombos": [
        {
          "name": "Acidic Saliva Pressure",
          "sequence": "Hold E (Mark Target) → G (Drooling Menace) → H (Treacherous Hoarder)",
          "notes": "Keep pressure on targets from behind while denying cover and contaminating nearby water."
        }
      ],
      "pvpStrategy": "Reposition constantly when piloting or marking players, and watch whether opponents are carrying throwables—large thrown props will knock Yo-Yo Ma out for up to 15 seconds.",
      "pveStrategy": "Use An Expert Craftsman and Treacherous Hoarder to support party members and ferry loot safely outside direct boss aggro.",
      "howToCounter": [
        "Hit Yo-Yo Ma with throwable items to stun/knock it out for 5–15 seconds (larger throwables inflict longer stuns, added Dec 11–12).",
        "Keep Yo-Yo Ma in your line of sight so its automatic follow pauses.",
        "Attack the Stand user directly while they pilot to trigger Crybaby stun."
      ],
      "recommendedItems": [
        "Ability-boosting Accessories (expands Drooling Menace saliva pool up to 30%)",
        "Throwable awareness (keep spacing from loose map props in PvP)"
      ],
      "commonMistakes": [
        "Leaving Yo-Yo Ma parked near large loose throwables where enemies can easily stun it for up to 15 seconds.",
        "Tunneling in pilot mode without watching for ambushers triggering Crybaby."
      ]
    }
  },
  {
    "slug": "cinderella",
    "name": "Cinderella",
    "canonicalUser": "Aya Tsuji",
    "jojoPart": "Part 4: Diamond is Unbreakable",
    "rarity": "Rare",
    "tier": {
      "pvp": "C",
      "raid": "C",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Rollable from Mysterious Arrows (~75% Rare pool) or Mysterious Arrow [Part 4] (~11.88% equal chance across the 8 non-Pinnacle Part 4 Arrow Stands). Excluded from Lucky and Bizarre Arrows.",
    "lore": "Cinderella is a powerful Stand possessed by Aya Tsuji in Part 4: Diamond is Unbreakable.",
    "image": "/images/stands/cinderella.webp",
    "combatRole": "Support",
    "passives": [
      {
        "name": "Ability Scaling",
        "description": "Change of Face: Misfortune lasts up to 50% longer (90 seconds) and treatment is up to 30% faster with Ability."
      },
      {
        "name": "Faces and fate",
        "description": "Choose one of five faces with Enhancement Selector, then apply it with Change of Face; hold to treat yourself. Miracle lasts until death. Botching the treatment on yourself or a non-user gives Misfortune for 60 seconds, up to 90 with Ability, and ..."
      },
      {
        "name": "UPDATE 1.5 Resistance Nerf",
        "description": "Resistance enhancement buffs were tuned down alongside UPDATE 1.5's global stat buff/debuff stacking falloff so stacked buffs no longer make targets unkillable."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Hair Cut",
        "type": "Attack",
        "cooldown": "18s",
        "damage": "Combative Strike",
        "description": "Grab an opponent and give them a messy haircut, acting as a powerful extender. You both heal a little and gain 2 EX bars. Their hair returns after combat. Hold to cut your own hair."
      },
      {
        "key": "E",
        "name": "Enhancement Selector",
        "type": "Utility",
        "cooldown": "0.3s",
        "damage": "Combative Strike",
        "description": "Cycle through the faces Cinderella can apply. Hold to go back."
      },
      {
        "key": "R",
        "name": "Existing Faces",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Angry Face - 25% Damage, 30% Attack Speed Lucky Face - Enemy projectiles veer away. 25% of enemy hits miss you. Gentle Face - -25% Damage taken Pretty Face - Enemies go after others first, Shop prices -15%, Anyone who hits you attacks 25% slower for 3s, Damage taken -10% Fated Face - Damage +10%, Su"
      },
      {
        "key": "T",
        "name": "Botched Faces: (Lasts 60 seconds)",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Angry Face - -15% Attack Speed, -25% Damage. Lucky Face - +25% Damage Taken Gentle Face - Damage Taken +10%, Healing received -50%. Pretty Face - Damage taken +10%, Nobody wants to talk to you, Shop prices +25%, Enemies go after you first. Fated Face - Below 30% health, damage taken +30%"
      },
      {
        "key": "Y",
        "name": "Change of Face",
        "type": "Attack",
        "cooldown": "8s",
        "damage": "Combative Strike",
        "description": "Apply a face and its blessing, which lasts until death. Hold to treat yourself; press again during treatment to botch it on purpose. A botched treatment gives misfortune for 60 seconds instead. [Special Lipstick / [HOLD: TOGGLE SALES]: Throw lipstick to cure a Misfortune you caused. Hold to sell cur"
      },
      {
        "key": "F",
        "name": "Limb Replacement [4 Bars]",
        "type": "Awakening / EX",
        "cooldown": "40s",
        "damage": "High Impact / EX",
        "description": "Mark two people to swap their arms and Strength for the rest of their lives. Hold to choose yourself. Both are briefly stunned by the exchange."
      },
      {
        "key": "G",
        "name": "Moral of The Story [3 Bars]",
        "type": "Awakening / EX",
        "cooldown": "20s",
        "damage": "High Impact / EX",
        "description": "Replace someone’s face and hair until they die. Hold to enter a customization code."
      },
      {
        "key": "H",
        "name": "Miracle [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "5s",
        "damage": "High Impact / EX",
        "description": "Let another player permanently change their body, hair, face and markings. Stay nearby and out of combat. Use near another player to let them change their appearance. Both of you must stay nearby and out of combat."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 100,
        "damage": 100,
        "ability": 100
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Cinderella in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 4 focus items."
      },
      {
        "q": "What combat role does Cinderella fulfill?",
        "a": "Cinderella functions primarily as an authentic Support Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "smooth-operators",
    "name": "Smooth Operators",
    "canonicalUser": "Dragona Joestar",
    "jojoPart": "Part 9: The JOJOLands",
    "rarity": "Rare",
    "tier": {
      "pvp": "A",
      "raid": "A",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items.",
    "lore": "Smooth Operators is a powerful Stand possessed by Dragona Joestar in Part 9: The JOJOLands.",
    "image": "/images/stands/smooth-operators.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Stand Aura",
        "description": "Intrinsically manifests user Stand power, scaling combat effectiveness with Ability stat points."
      },
      {
        "name": "Combat Resilience",
        "description": "Mastery over Stand manifestation grants increased resistance to stun and knockback."
      },
      {
        "name": "UPDATE 1.5 Visual Refresh",
        "description": "Smooth Operators received a completely redone Alternate Color Scheme 1 alongside the UPDATE 1.5 global 50s Universal Evasive cooldown shift."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Rearrange",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Shift an enemy' body for 8 seconds. One operator targets a leg, two the eyes, three both, and four add an arm. Legs slow movement, eyes blur vision, and arms weaken damage."
      },
      {
        "key": "E",
        "name": "Anyone’s Weakness",
        "type": "Attack",
        "cooldown": "24s",
        "damage": "Combative Strike",
        "description": "A low kick that breaks guard and briefly blurs the target’s vision."
      },
      {
        "key": "R",
        "name": "Internal Pain",
        "type": "Attack",
        "cooldown": "22s",
        "damage": "Combative Strike",
        "description": "Send your deployed operators inside an enemy, More operators deal stronger, faster damage ticks and stay longer. Moving more than 30 studs apart brings them back."
      },
      {
        "key": "T",
        "name": "Colony Formation",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Deploy/Return Operators"
      },
      {
        "key": "Y",
        "name": "Pilot Mode",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Summon your stand, Then use ctrl to enter or leave pilot mode. (Can travel on walls/ceilings) EX [Awakening Moves]"
      },
      {
        "key": "F",
        "name": "Face Lift [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "18s",
        "damage": "High Impact / EX",
        "description": "Lift someone’s face markings for this life. Use again on another person to apply them, hold either use to target yourself, or aim at empty ground to discard them. Carried markings disappear after 20 seconds."
      },
      {
        "key": "G",
        "name": "Zip It [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "24s",
        "damage": "High Impact / EX",
        "description": "Slide an enemy’s mouth shut, preventing them from chatting for 25 seconds."
      },
      {
        "key": "H",
        "name": "Lock Up [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "25s",
        "damage": "High Impact / EX",
        "description": "Send Smooth Operators to seal a nearby door shut for 15 seconds."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Smooth Operators in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items."
      },
      {
        "q": "What combat role does Smooth Operators fulfill?",
        "a": "Smooth Operators functions primarily as an authentic Disruption Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "beach-boy",
    "name": "Beach Boy",
    "canonicalUser": "Pesci",
    "jojoPart": "Part 5: Golden Wind",
    "rarity": "Rare",
    "tier": {
      "pvp": "A",
      "raid": "A",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Mysterious Arrow [Part 5] (~11.88% equal chance across the 8 non-Pinnacle Part 5 Arrow Stands).",
    "lore": "Beach Boy is a powerful Stand possessed by Pesci in Part 5: Golden Wind.",
    "image": "/images/stands/beach-boy.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Ability Scaling",
        "description": "Ability makes your line longer and your reel stronger. The line can reach up to 225 studs."
      },
      {
        "name": "An Angler’s Hold",
        "description": "Being ragdolled or hit with heavy knockback releases whoever you have hooked, including during Focused Fishing."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "For My Bro!",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Anyone who kills a member of your party is marked for 20 seconds. Your hook sinks into them 50% faster."
      },
      {
        "key": "E",
        "name": "Cast Out (Ctrl)",
        "type": "Attack",
        "cooldown": "1s",
        "damage": "Combative Strike",
        "description": "Steer your hook through walls and floors to catch someone. Use again to stop steering, then again to resume. Heavy attacks reels it back. [The Line Carries: In open-world modes, you and your allies can hit the line to damage whoever is hooked. Hamon also travels through it. Ranked Only / Experimental (Dec 11–12): Beach Boy users can no longer hit their own line in Ranked Mode.]"
      },
      {
        "key": "R",
        "name": "Big Catches",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Hook a large object, such as a car. Hold M1 to reel yourself toward it, or press R for a quick pull."
      },
      {
        "key": "T",
        "name": "Good Vibrations",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "While steering the hook inside a wall or underground, nearby people appear as pink squares and loose objects appear as pale squares."
      },
      {
        "key": "Y",
        "name": "Quickcast",
        "type": "Attack",
        "cooldown": "6s",
        "damage": "Combative Strike",
        "description": "Cast your hook toward your aim in a shallow arc. It catches people, sticks into large objects, or stays where it lands."
      },
      {
        "key": "F",
        "name": "Hook Depth",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Hold M1 to reel someone in and build depth. More Strength makes the hook sink faster. Deeper hooks slow them more and deal more damage when pulled out. At 25% depth or more, R tears the hook out. They escape if they get too far beyond your line's reach."
      },
      {
        "key": "G",
        "name": "Double Snag",
        "type": "Attack",
        "cooldown": "12s",
        "damage": "Combative Strike",
        "description": "Whip the hook twice. Landing both hits causes bleeding. If someone is already hooked, tear it out and try to hook them again at half depth."
      },
      {
        "key": "H",
        "name": "If hooked",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "(Tearing heart out and proccing bleed, then re-entering with half the depth: 77% to 39%.)"
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 110,
        "ability": 110
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "[Ranked Only / Experimental] Cannot hit your own fishing line in Ranked Mode (Dec 11–12 test), limiting solo self-line damage pressure",
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Beach Boy in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 5 focus items."
      },
      {
        "q": "Can Beach Boy hit its own fishing line in Ranked?",
        "a": "No—under the December 11–12 Ranked Only / Experimental test, Beach Boy users cannot hit their own line inside Ranked Mode. Open-world/main-game behavior remains unchanged unless promoted globally later."
      },
      {
        "q": "What combat role does Beach Boy fulfill?",
        "a": "Beach Boy functions primarily as an authentic Zoner Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-19"
  },
  {
    "slug": "hey-ya",
    "name": "Hey Ya!",
    "canonicalUser": "Pocoloco",
    "jojoPart": "Part 7: Steel Ball Run",
    "rarity": "Rare",
    "tier": {
      "pvp": "C",
      "raid": "B",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 7 focus items.",
    "lore": "Hey Ya! is a powerful Stand possessed by Pocoloco in Part 7: Steel Ball Run.",
    "image": "/images/stands/hey-ya.webp",
    "combatRole": "Support",
    "passives": [
      {
        "name": "Lucky Observation",
        "description": "Reveal a nearby throwable object and empower it for your next throw. Look for the highlighted object, pick it up with H, then throw it. [Premonition / Believe in Yourself! [HOLD]: Tap for a brief counter window, or hold to toggle your lucky dodge...."
      },
      {
        "name": "Whispers From Hey Ya!",
        "description": "Follow Hey Ya!'s advice in time to gain luck and recover a little health. Follow the advice above Hey Ya! before it expires. You may be asked to jump, pose, block, turn, or dash in a certain direction. Base cooldown: 2s"
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Lucky Uppercut",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Using 8 stacks of luck with Build Luck will result in you getting the ability to use a Lucky Uppercut. (Replaces your M2/R)"
      },
      {
        "key": "E",
        "name": "Pilot Mode",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Summon your stand, then use Ctrl to enter or leave pilot control. Your camera and movement follow the stand. This stand stays on the ground while you pilot it."
      },
      {
        "key": "R",
        "name": "Ride Along",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "While piloting, touch another player with Hey Ya! to attach to them and share its advice. (Applies to moves)"
      },
      {
        "key": "T",
        "name": "Signature Strike",
        "type": "Attack",
        "cooldown": "18s",
        "damage": "Combative Strike",
        "description": "Harnesses unique Stand ability to pressure opposing defenses and control spacing."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 100,
        "damage": 100,
        "ability": 100
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Hey Ya! in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 7 focus items."
      },
      {
        "q": "What combat role does Hey Ya! fulfill?",
        "a": "Hey Ya! functions primarily as an authentic Support Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-11-16"
  },
  {
    "slug": "200-balloons",
    "name": "200 Balloons",
    "canonicalUser": "Ningbo",
    "jojoPart": "Part 9: The JOJOLands",
    "rarity": "Rare",
    "tier": {
      "pvp": "B",
      "raid": "B",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items.",
    "lore": "200 Balloons is a powerful Stand possessed by Ningbo in Part 9: The JOJOLands.",
    "image": "/images/stands/200-balloons.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Inflating Attacks",
        "description": "Your own light attacks apply inflations. TOTAL BALLOONS doubles their inflations while active."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Sudden Balloons",
        "type": "Attack",
        "cooldown": "20s",
        "damage": "Combative Strike",
        "description": "Grab an enemy and rapidly inflate their body before dropping them. Your character performs the grab. The hit lands partway through the opening animation and can be blocked. A caught enemy is inflated repeatedly, then released and ragdolled."
      },
      {
        "key": "E",
        "name": "Inflate",
        "type": "Attack",
        "cooldown": "14s",
        "damage": "Combative Strike",
        "description": "Inflate an enemy or turn a loose/breakable object (UPDATE 2 M2 support) into an exploding/throwable balloon. Hold to slam the ground—UPDATE 2 made the slam deal direct damage, break guard, shatter walls, and turn debris into balloons."
      },
      {
        "key": "R",
        "name": "MAC-10 (UPDATE 2 Combo Extender)",
        "type": "Attack",
        "cooldown": "18s",
        "damage": "Ranged Burst + Combo Extend",
        "description": "Fire a rapid burst of silenced bullets toward your cursor (even while Stand is dismissed). UPDATE 2 upgraded MAC-10 to cleanly combo-extend."
      },
      {
        "key": "T",
        "name": "Relentless Counter",
        "type": "Counter",
        "cooldown": "28s",
        "damage": "Combative Strike",
        "description": "Counter an attack, grab the attacker by their face, and repeatedly inflate their head. Bursts their head if they finish below 20% health. Incoming projectiles become balloons while you hold the counter pose. A succesful counter holds the ragdolled attacker by their face and repeatedly inflates their"
      },
      {
        "key": "Y",
        "name": "Deflect",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Executes Deflect dealing decisive Combative Strike with tactical combat utility."
      },
      {
        "key": "F",
        "name": "TOTAL BALLOONS [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "3s",
        "damage": "High Impact / EX",
        "description": "Spend 1 EX bar to surround yourself with balloons. Attackers receive an inflation, M1S cause twice as many inflations, and incoming projectiles become balloons without blocking. Drains 5% of your full EX meter each second."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain 200 Balloons in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items."
      },
      {
        "q": "What combat role does 200 Balloons fulfill?",
        "a": "200 Balloons functions primarily as an authentic Disruption Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-11-16"
  },
  {
    "slug": "the-sun",
    "name": "The Sun",
    "canonicalUser": "Arabia Fats",
    "jojoPart": "Part 3: Stardust Crusaders",
    "rarity": "Rare",
    "tier": {
      "pvp": "B",
      "raid": "A",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Mysterious Arrow [Part 3] (~11.25% equal chance across the 8 non-Pinnacle Part 3 Arrow Stands).",
    "lore": "The Sun is a powerful Stand possessed by Arabia Fats in Part 3: Stardust Crusaders.",
    "image": "/images/stands/the-sun.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Stand Aura",
        "description": "Intrinsically manifests user Stand power, scaling combat effectiveness with Ability stat points."
      },
      {
        "name": "Combat Resilience",
        "description": "Mastery over Stand manifestation grants increased resistance to stun and knockback."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Solar Onslaught",
        "type": "Attack",
        "cooldown": "28s",
        "damage": "Combative Strike",
        "description": "Bombard your target with concentrated solar rays."
      },
      {
        "key": "E",
        "name": "Solar Snipe",
        "type": "Attack",
        "cooldown": "23s",
        "damage": "Ranged Projectile",
        "description": "Focus the sun’s energy into a long-range beam. (Procs burn on hit)"
      },
      {
        "key": "R",
        "name": "Disguise",
        "type": "Attack",
        "cooldown": "15s",
        "damage": "Combative Strike",
        "description": "Hide inside a trashcan to become invisible. (Requires Trashcan) Prevents burning from The Sun"
      },
      {
        "key": "T",
        "name": "Pilot Mode",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Summon your stand, then use Ctrl to enter or leave pilot control. Your camera and movement follow the stand. EX [Awakening Moves]"
      },
      {
        "key": "Y",
        "name": "Solar Flare [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "28s",
        "damage": "High Impact / EX",
        "description": "Release a flash of sunlight that burns and blinds nearby enemies."
      },
      {
        "key": "F",
        "name": "Callous Sol [4 Bars]",
        "type": "Awakening / EX",
        "cooldown": "45s",
        "damage": "High Impact / EX",
        "description": "Gather the sun’s light into a growing sphere, then hurl it down. The longer it charges, the bigger it lands, leaving molten ground that burns anyone who walks on it."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 110,
        "ability": 110
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain The Sun in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 3 focus items."
      },
      {
        "q": "What combat role does The Sun fulfill?",
        "a": "The Sun functions primarily as an authentic Zoner Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "lyin-eyes",
    "name": "Lyin' Eyes",
    "canonicalUser": "Laem Chabang",
    "jojoPart": "Part 9: The JOJOLands",
    "rarity": "Rare",
    "tier": {
      "pvp": "B",
      "raid": "B",
      "farming": "C"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items.",
    "lore": "Lyin' Eyes is a powerful Stand possessed by Laem Chabang in Part 9: The JOJOLands.",
    "image": "/images/stands/lyin-eyes.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Piling Nematodes",
        "description": "Attacks and Stress, up to 20 stacks. Each stack gives the next damaging skill 3% more damage, up to 60%, or 5% per stack for a skill. That skill spends the Stress and keeps the bonus for all its hits. Those hits do not add Stress. After 15 seconds..."
      },
      {
        "name": "UPDATE 1.5 PvE Buff",
        "description": "Buffed in PvE encounters—NPC opponents no longer guess Lyin' Eyes prompts correctly 100% of the time."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Yes Or No?",
        "type": "Attack",
        "cooldown": "25s",
        "damage": "Combative Strike",
        "description": "While wearing your glasses, give a nearby player 5 seconds to answer a yes-or-no question. Per UPDATE 2, Yes Or No can no longer be Perfect Blocked or countered. Correct answers add 3 Stress; wrong or timed-out answers shoot their leg for Fury DMG & Crippled."
      },
      {
        "key": "E",
        "name": "Fear Sense (UPDATE 2 Rework)",
        "type": "Utility",
        "cooldown": "45s",
        "damage": "+10% DR / Steals 1 EX Bar",
        "description": "Rebalanced in UPDATE 2 into a 15-second +10% Defense buff on a 45s cooldown that strips 1 EX bar from the target."
      },
      {
        "key": "R",
        "name": "Fury (UPDATE 2 Headshots)",
        "type": "Attack",
        "cooldown": "0.35s",
        "damage": "Faster M1s + Headshot Crit",
        "description": "Draw your 10-round pistol and fire with light attacks (UPDATE 2 increased Fury M1 speed/damage and added Headshot multipliers). Cannot sprint while drawn; hold to reload."
      },
      {
        "key": "T",
        "name": "Stress Test",
        "type": "Attack",
        "cooldown": "24s",
        "damage": "Combative Strike",
        "description": "Hold an enemy at gunpoint for up to 4 seconds. You can walk with them, and they take the hits coming from in front of you instead of you. A hit from behind makes you let them go. Click to shoot if they have less EX than you, spending one Fury round. Otherwise you choke them and drop them. Running ou"
      },
      {
        "key": "Y",
        "name": "Target",
        "type": "Attack",
        "cooldown": "1s",
        "damage": "Combative Strike",
        "description": "Lock onto a nearby person. Your skills prefer them while they are in range. Hold to clear the target. (Hold to clear target.) EX Moves [Awakening Moveset]"
      },
      {
        "key": "F",
        "name": "Locate [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "30s",
        "damage": "High Impact / EX",
        "description": "Choose a player to track for 60 seconds. Lock onto them with Target to end the search and add 5 Stress."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain Lyin' Eyes in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items."
      },
      {
        "q": "What combat role does Lyin' Eyes fulfill?",
        "a": "Lyin' Eyes functions primarily as an authentic Disruption Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "the-mattekudasai",
    "name": "The MATTEKUDASAI",
    "canonicalUser": "Usagi Alohaoe",
    "jojoPart": "Part 9: The JOJOLands",
    "rarity": "Rare",
    "tier": {
      "pvp": "A",
      "raid": "B",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items.",
    "lore": "The MATTEKUDASAI is a powerful Stand possessed by Usagi Alohaoe in Part 9: The JOJOLands.",
    "image": "/images/stands/the-mattekudasai.webp",
    "combatRole": "Utility",
    "passives": [
      {
        "name": "Request Fulfillment",
        "description": "Mechanical bird hops forward to transform into exact utility tools or weapons requested by allies."
      },
      {
        "name": "Big Jump",
        "description": "Performs a secondary aerial leap before touching the floor, clearing wide chasms and evasion traps."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Big Jump",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "The bird can make a second leap before landing. Use it to clear gaps and reach higher ground."
      },
      {
        "key": "E",
        "name": "False Structure",
        "type": "Attack",
        "cooldown": "11s",
        "damage": "Combative Strike",
        "description": "Scan a prop, then turn the Stand into a copy. Hold to switch between learned props. Pilot the copy to move and swing it, or stop piloting to leave it in place. Tap again to recall it."
      },
      {
        "key": "R",
        "name": "Recall",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "False Structure, The Gift, Weapon Wish, Not Licensed and Fake Camera can be recalled with another tap. The net and wire fence stay until they finish or break. A form’s cooldown starts when it returns."
      },
      {
        "key": "T",
        "name": "Net",
        "type": "Attack",
        "cooldown": "14s",
        "damage": "Combative Strike",
        "description": "Throw the stand as a net to slam and pin an enemy. Close catches hold them longer. Hold to stretch it into a wire fence that knocks enemies back. Both bypass blocking, can be parried, and can be broken. Dec 8–10 hotfix allows MATTEKUDASAI users to follow up with Sub-Ability (spec) moves while an opponent is trapped inside the Net."
      },
      {
        "key": "Y",
        "name": "The Gift",
        "type": "Attack",
        "cooldown": "17s",
        "damage": "Combative Strike",
        "description": "Offer a gift for another player to choose, or answer an NPC’s request. Tap again to recall it safely. Hold while an enemy carries it to make it stab or bonk them; the hit can’t be blocked or dodged."
      },
      {
        "key": "F",
        "name": "Weapon Wish (UPDATE 2 6-Weapon Rework)",
        "type": "Utility",
        "cooldown": "25s",
        "damage": "Summons MAC-10 / Revolvers / Pluck / Knife / Scythe",
        "description": "Call Meryl for help and pick 1 of 6 weapons from the reworked menu (MAC-10, Glory Days pistol, Ringo's revolver, Pluck, Big Mouth's knife, or Death 13's scythe). Weapons last 40s with original scaling/cooldowns. Tap again to recall or hold to turn the wished weapon against an enemy holder. Dec 8–10 hotfix resolved Weapon Wish failing when visual effects were toggled off."
      },
      {
        "key": "G",
        "name": "Real Damage",
        "type": "Attack",
        "cooldown": "16s",
        "damage": "Combative Strike",
        "description": "Attacks on copied props, the net, the fence and gifts left on the ground pass some damage to you. Crashes and attacks on the car hurt you too. The camera breaks in one hostile hit and deals a small amount of damage to you. EX Moves [Awakening Moves]"
      },
      {
        "key": "H",
        "name": "Not Licensed [2 Bars]",
        "type": "Awakening / EX",
        "cooldown": "38s",
        "damage": "High Impact / EX",
        "description": "Turn the Stand into a tougher, faster sports car you or an ally can drive. Pilot it to steer slowly without sitting inside. Damage to the car hurts you too. Tap again to turn it back."
      }
    ],
    "abilityScaling": [
      "Every 20 Ability points increases signature skill effectiveness and duration.",
      "Ability points scale projectile velocity and hitbox detection radius."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 90,
        "ability": 120
      },
      "subAbility": "Hamon (Caesar Path)",
      "synergyNotes": "Pair with DIO or Jotaro gear sets for maximum damage scaling and ability cooldown reduction."
    },
    "pros": [
      "Authentic JoJo moveset matching official game mechanics",
      "Strong competitive versatility across PvP and Raid encounters",
      "Reliable guardbreak options and combo starters"
    ],
    "cons": [
      "Requires strict Ability point investment to optimize scaling",
      "Punishable recovery frames on whiffed heavy finishers",
      "Dependent on situational spacing and cooldown pacing"
    ],
    "faqs": [
      {
        "q": "How do I obtain The MATTEKUDASAI in STAND OUT?",
        "a": "Can be awakened using Mysterious Arrows, Lucky Arrows, or Bizarre Arrows. Focus rollable via Part 9 focus items."
      },
      {
        "q": "Was The MATTEKUDASAI throwable bug fixed?",
        "a": "Yes. The December 10 late UPDATE 2 hotfix resolved The MATTEKUDASAI throwable issue (alongside earlier Dec 8–10 fixes for Weapon Wish with effects disabled and Net spec follow-ups)."
      },
      {
        "q": "What combat role does The MATTEKUDASAI fulfill?",
        "a": "The MATTEKUDASAI functions primarily as an authentic Utility Stand with dedicated tools for competitive battles."
      }
    ],
    "verifiedDate": "2026-12-19"
  },
  {
    "slug": "hermit-purple",
    "name": "Hermit Purple",
    "canonicalUser": "Joseph Joestar",
    "jojoPart": "Part 3: Stardust Crusaders",
    "rarity": "Rare",
    "tier": {
      "pvp": "A",
      "raid": "A",
      "farming": "A+"
    },
    "status": "Playable",
    "obtainMethod": "Quest Stand (Cannot be rolled normally): Complete Billy's 'Obtain Hermit Purple!' quest. Requires being STANDLESS (use an Emerald Roka after banking Stands with D'Arby) and having Jonathan Hamon equipped, then Defeat DIO (0/1) and use Life-Giving Overdrive on Garden plants (0/15).",
    "lore": "“Did you see it? The thorns from my hand? That is my Stand!” Joseph Joestar's thorny purple vines let him swing across buildings, conduct Hamon ripples, bind targets through block, and snap Spirit Photographs.",
    "image": "/images/stands/hermit-purple.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Hamon Conduction",
        "description": "Thorny vines naturally pair with Jonathan Hamon Overdrive, melting Vampires and boosting close-range Ripple bursts across grabs and throws."
      },
      {
        "name": "Spirit Photography Scouting",
        "description": "Pick any player on the leaderboard and smash a camera to develop a live location snapshot of them and their surroundings for bounties or Gang Wars."
      }
    ],
    "moveset": [
      {
        "key": "LMB / M2",
        "name": "Vine Lash Light & Heavy Combo",
        "type": "Attack",
        "damage": "Fast Mid-Range Strikes",
        "description": "Standard light and heavy vine punches extending slightly farther than bare fists."
      },
      {
        "key": "E",
        "name": "Hermit's Sling [Tap Swing / Hold Pull]",
        "type": "Movement",
        "cooldown": "5s (0s out of combat)",
        "description": "Tap E near high structures to swing Spider-Man style through open air (alternating sides; press Jump for lift). Hold E to zip straight toward your aim and release anytime. Zero cooldown outside combat!"
      },
      {
        "key": "R",
        "name": "Boulder Hold / Pull Rock / Throw",
        "type": "Heavy",
        "cooldown": "24s",
        "damage": "AoE Impact Rock Burst",
        "specialEffects": "Hyperarmor Spin",
        "description": "Rip a massive boulder from the earth. While held, basic attacks turn into heavier high-stun slams. Press again to spin with hyperarmor, knocking nearby foes back before hurling an AoE explosive rock."
      },
      {
        "key": "T",
        "name": "Spirit Photography",
        "type": "Utility",
        "cooldown": "15s",
        "description": "Open the player selector and smash a camera to reveal an active enemy's exact location and surroundings anywhere on the map."
      },
      {
        "key": "Y",
        "name": "Hermit Grasp",
        "type": "Utility",
        "cooldown": "8s",
        "blockable": false,
        "specialEffects": "Guard Bypass + Anti-Block",
        "description": "Lashes thorny vines outward to push nearby enemies away, then yanks them straight into melee range. Bypasses guard and briefly disables blocking (deals 0 raw damage to set up guaranteed combos)."
      },
      {
        "key": "Hold T + G",
        "name": "Hermit Grasp EX [1 Bar]",
        "type": "Awakening / EX",
        "cooldown": "16s",
        "exCost": "1 EX Bar",
        "blockable": false,
        "specialEffects": "Interrupts Flight + Pull",
        "description": "Long-range aimed vine snag that binds distant or airborne opponents (canceling flight like Catch The Rainbow / Beyond The Sea!) and reels them straight into your Hamon follow-up while bypassing guard."
      }
    ],
    "abilityScaling": [
      "Ability points improve Spirit Photography tracking responsiveness, vine pull velocity, and Hamon-conducted boulder burst potential.",
      "Jonathan Hamon scaling multiplies close-range sunlight damage after Hermit Grasp reels victims into Sunlight Yellow Overdrive.",
      "Strength/Damage boosts M1 vine strings and Boulder Hold rock melee hits."
    ],
    "recommendedBuild": {
      "points": {
        "health": 100,
        "damage": 100,
        "ability": 100
      },
      "subAbility": "Jonathan Hamon (Required for Unlock & Synergy)",
      "synergyNotes": "Because unlocking Hermit Purple already requires Jonathan Hamon at the Volcano, lean into a balanced 100 Health / 100 Damage / 100 Ability hybrid at Level 100 (and equip Joseph's Hat for +20% out-of-combat Sling reach and +8% Hamon charge)."
    },
    "pros": [
      "Best free-roam aerial mobility in the game (0s CD Sling outside combat!)",
      "Two guard-bypassing vine pulls (Hermit Grasp & 1-EX Grasp EX that cancels flight)",
      "Spirit Photography makes Hunter Bounties, Eliminations, and Gang scouting effortless",
      "Hyperarmor spin on Boulder Hold counters reckless M1 rushers"
    ],
    "cons": [
      "Low raw Stand damage compared to Pinnacle beatdowns—relies heavily on Jonathan Hamon sub-skills",
      "Hermit Grasp deals zero raw damage on hit (purely setup/anti-block)",
      "Unlock quest requires clearing your Stand slot first (use D'Arby Storage so you don't lose your current Stand!)"
    ],
    "faqs": [
      {
        "q": "How do I complete Billy's Obtain Hermit Purple Quest in STAND OUT?",
        "a": "1) Bank your current Stand at D'Arby Stand Storage, then use an Emerald Roka to become Standless. 2) Unlock Jonathan Hamon from Lisa Lisa at the Volcano. 3) Talk to Billy to accept 'Obtain Hermit Purple!'. 4) Defeat DIO once (0/1) and cast Jonathan Hamon's Life-Giving Overdrive on Garden plants 15 times (0/15)."
      },
      {
        "q": "Can I get Hermit Purple from a Stand Arrow?",
        "a": "No. Despite its Rare classification, Hermit Purple is an exclusive Quest Stand obtained solely through Billy's quest while Standless with Jonathan Hamon."
      },
      {
        "q": "Does Hermit Purple work best with Hamon?",
        "a": "Yes! Both lore and mechanics favor Jonathan Hamon: Life-Giving Overdrive is required for the unlock quest, and Hermit Grasp's guard-bypass + anti-block window guarantees Sunlight Yellow Overdrive hits."
      }
    ],
    "verifiedDate": "2026-11-27",
    "seoTitle": "Hermit Purple Stand Out – Billy Quest Guide, Hamon Synergy & Moveset",
    "seoDescription": "How to get Hermit Purple in Roblox STAND OUT: step-by-step Billy Quest guide (Standless + Jonathan Hamon, defeat DIO, buff 15 plants), Vine Swing, Spirit Photography & Lv75 Hamon build.",
    "showcaseImages": [
      {
        "src": "/images/stands/hermit-purple-pose.webp",
        "alt": "Joseph Joestar Hermit Purple pose in Roblox STAND OUT",
        "title": "Hermit Purple Pose",
        "caption": "Unlockable via Billy's Quest while Standless + Jonathan Hamon.",
        "width": 716,
        "height": 271
      },
      {
        "src": "/images/stands/hermit-purple-vine-swing.webp",
        "alt": "Hermit Purple Hermit's Sling rooftop vine swinging in STAND OUT",
        "title": "Hermit's Sling / Swing (5s)",
        "caption": "Tap to swing rooftops (0s CD out of combat); Hold to grapple-pull.",
        "width": 440,
        "height": 337
      },
      {
        "src": "/images/stands/hermit-purple-boulder-hold.webp",
        "alt": "Hermit Purple Boulder Hold hyperarmor rock throw in STAND OUT",
        "title": "Boulder Hold & Spin",
        "caption": "Pulls a heavy boulder granting hyperarmor spin knockbacks and AoE burst.",
        "width": 322,
        "height": 286
      },
      {
        "src": "/images/stands/hermit-purple-hermit-grasp.webp",
        "alt": "Hermit Purple Hermit Grasp guard-bypassing pull in STAND OUT",
        "title": "Hermit Grasp (8s)",
        "caption": "Bypasses block, prevents re-blocking, and reels opponents into Hamon punches.",
        "width": 315,
        "height": 234
      }
    ],
    "combatGuide": {
      "quickSummary": "Unlock Hermit Purple cleanly by storing your active Stand at D'Arby, training Jonathan Hamon at Lisa Lisa, beating DIO, and boosting 15 Garden plants. In fights, use Zero-Block Grasp to lock enemies inside Hamon Sunlight Yellow Overdrive.",
      "bestCombos": [
        {
          "name": "Zero-Block Hamon Burst",
          "sequence": "Y (Hermit Grasp) → Jonathan Hamon Sunlight Yellow Overdrive → M1 x3 → Heavy R",
          "notes": "Since Hermit Grasp briefly disables blocking, your entire Sunlight Yellow Overdrive barrage connects cleanly without getting parried."
        },
        {
          "name": "Anti-Flight Snipe",
          "sequence": "Hold T + G (Hermit Grasp EX) → E Pull → R (Boulder Hold Spin) → Throw Rock",
          "notes": "Knocks aerial Stand users (Catch The Rainbow, Bad Company helis, Beyond The Sea) out of the sky straight into hyperarmor rock slams."
        }
      ],
      "pvpStrategy": "Hermit Purple excels at hit-and-run verticality and isolating runners. Use Spirit Photography in open servers to hunt high-value Bounties, grapple across roofs with zero out-of-combat cooldown, and punish defensive blockers with Y -> Sunlight Yellow Overdrive.",
      "pveStrategy": "For Billy's Quest step ('Use Life-Giving Overdrive on plants 0/15'), plant fast-growing seeds at Big Chop's Garden or a Gang Greenhouse so one Overdrive cycle knocks out the objective cleanly without wasting Rokas.",
      "howToCounter": [
        "Dash laterally (`Q`) rather than holding `F` Block when fighting Hermit Purple—both Grasp versions ignore block.",
        "Punish the startup animation when Hermit Purple bends down to rip up a Boulder.",
        "In Gang/Open-world chases, fight indoors or in tight alleys to neutralize Hermit's Sling height advantage."
      ],
      "recommendedItems": [
        "Jonathan Hamon Training (Volcano Lisa Lisa)",
        "Gasoline Cans / Heavy Throwables (Hamon infuses throwables & gas puddles)",
        "Extra Garden Pots (for fast completion of the 15-plant Life-Giving Overdrive quest objective)"
      ],
      "commonMistakes": [
        "Eating an Emerald Roka BEFORE storing your favorite Stand in D'Arby Stand Storage.",
        "Using Caesar or Zeppeli Hamon—Billy's quest checks for Jonathan Hamon and Life-Giving Overdrive on plants.",
        "Trying to swing without aiming high enough—Hermit's Sling needs elevated rooftops, trees, or poles to latch cleanly."
      ]
    }
  },
  {
    "slug": "kiss",
    "name": "Kiss",
    "canonicalUser": "Ermes Costello",
    "jojoPart": "Part 6: Stone Ocean",
    "rarity": "Legendary",
    "tier": {
      "pvp": "A+",
      "raid": "S",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Awakened using Mysterious Arrows (Legendary tier ~2.5% pool), Lucky Arrows (34.0%), or Bizarre Arrows (57.9%).",
    "lore": "Ermes Costello's Stand creates stickers that duplicate whatever they touch. Removing a sticker forces the two copies violently back together, damaging them as they merge. She uses this power to duplicate limbs, turn objects into traps, and pull herself toward distant targets.",
    "image": "/images/stands/kiss.webp",
    "combatRole": "Utility",
    "passives": [
      {
        "name": "Sticker Replication & Merge Physics",
        "description": "Kiss can deploy up to 6 stickers on enemies, objects, or limbs. Spent stickers regenerate every 4 seconds. Peeling stickers via Sticker Rip (G) reunites duplicates, dealing collision damage to enemies caught between them. Peeling enemy limbs applies specialized debuffs: arm deals 8 damage and slows attacks for 4s, leg deals 7 damage and slows movement for 4s, and head deals 13 damage with extended stun and 3s vision blur."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Sticker Placement / Throw",
        "type": "Utility",
        "cooldown": "4s",
        "damage": "Variable Debuff",
        "description": "Tap to place a sticker on an enemy or throwable within reach. Hold to throw a sticker up to 120 studs. You can maintain up to six stickers simultaneously. Placing on enemies can be blocked or perfect blocked. Dec 8–10 hotfixes removed the multi-target restriction so Kizz can place stickers on as many enemies as you currently hold, and updated the Kizz sticker bar to show every active sticker."
      },
      {
        "key": "E",
        "name": "Kizz Olala",
        "type": "Barrage",
        "cooldown": "14s",
        "damage": "Rapid Multi-Kick",
        "description": "Deliver a rapid kick barrage. The final kick strains opponent guards (can be perfect blocked), knocks them back, and automatically places an arm sticker on anyone who lacks one. Follow up with G to peel for bonus damage and attack slow."
      },
      {
        "key": "R",
        "name": "Yeet",
        "type": "Attack",
        "cooldown": "12s",
        "damage": "8 Dmg + Ragdoll",
        "description": "Kiss flies to the enemy or throwable nearest your cursor within 22 studs, lifts them overhead, and violently heaves them in camera direction. Enemies take 8 damage and ragdoll for 1 second. Stickered prop copies fly three times farther and hurt anyone they hit."
      },
      {
        "key": "F",
        "name": "Double Trouble",
        "type": "Utility",
        "cooldown": "16s",
        "damage": "+50% Buff",
        "description": "Spend two stickers to duplicate your limbs for 12 seconds: aim cursor above screen center for arms (+50% light attack damage) or below center for legs (+50% movement speed and jump power). Hold while aiming at another player to apply to them instead."
      },
      {
        "key": "G",
        "name": "Sticker Rip",
        "type": "Attack",
        "cooldown": "1s",
        "damage": "7-13 Dmg / Collision",
        "description": "Command Kiss to fly to an active sticker within 50 studs and rip it off, forcing copies to snap back together. Merging objects deal high damage to intervening players. Peeling limb stickers applies devastating slow and vision blur."
      },
      {
        "key": "T (Hold) + LMB",
        "name": "Body Double",
        "type": "Awakening / EX",
        "cooldown": "30s",
        "exCost": "3 EX Bars",
        "damage": "50% Banked Dmg",
        "description": "Slap a sticker on an enemy to tear off a full body double that anyone can hit, carry, or throw. The double banks 50% of all damage it takes. Press G to rip the sticker and snap the double back into the target, dealing all banked damage at once, or carry it to drag them to you."
      },
      {
        "key": "T (Hold) + E",
        "name": "Thread Recall",
        "type": "Awakening / EX",
        "cooldown": "22s",
        "exCost": "2 EX Bars",
        "damage": "12 Dmg + Pull",
        "description": "Kiss flies up to 32 studs to latch on and swipe a copy of enemy clothing. Hold for up to 60 seconds. Tap again to yank the enemy right to your feet, or hold to launch the copy back into them for 12 damage."
      },
      {
        "key": "T (Hold) + R",
        "name": "Return Trip",
        "type": "Movement",
        "cooldown": "18s",
        "exCost": "1 EX Bar",
        "damage": "Prop Flight",
        "description": "Grab a stickered object and ride the magnetic pull toward its original counterpart. Press jump mid-transit to dismount early while retaining high directional momentum."
      }
    ],
    "abilityScaling": [
      "Ability points extend the duration and magnet pull range of Double Trouble and Return Trip.",
      "Higher Ability stat shortens sticker replenishment cooldown down to 2.5s."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 73,
        "ability": 147
      },
      "subAbility": "Hamon (Zeppeli Path)",
      "synergyNotes": "Double Trouble arm duplication stacks with Zeppeli Hamon light attacks for insane DPS, while leg duplication enables untouchable zoning and gap-closing."
    },
    "pros": [
      "Extreme tactical versatility with sticker props, limb duplication, and body doubles",
      "Body Double (3 EX) banks 50% damage for burst one-shot setups in team fights",
      "Short 1s cooldown on Sticker Rip allows continuous pressure and movement disruption"
    ],
    "cons": [
      "Sticker placement requires accurate cursor aiming and can be blocked or parried",
      "Requires tracking up to 6 active stickers and 12 object duplicates",
      "Lower baseline raw punch damage without Double Trouble active"
    ],
    "faqs": [
      {
        "q": "How do you get Kiss (Kizz) in Stand Out?",
        "a": "Kiss was officially released in the November 10, 2026 update and can be awakened with standard Mysterious Arrows (~50% tier share in the Rare pool) or Lucky/Bizarre Arrows."
      },
      {
        "q": "How does Body Double work?",
        "a": "Place a sticker on an enemy to rip off a double. Any damage dealt to the double is banked at 50% value. When you press G, the double snaps back into the enemy, instantly delivering all accumulated damage."
      }
    ],
    "verifiedDate": "2026-12-10"
  },
  {
    "slug": "heavens-door-prime",
    "name": "Heaven's Door Prime",
    "canonicalUser": "Rohan Kishibe",
    "jojoPart": "Part 4: Diamond is Unbreakable",
    "rarity": "Exclusive",
    "tier": {
      "pvp": "Z",
      "raid": "S+",
      "farming": "S"
    },
    "status": "Playable",
    "obtainMethod": "Unlocked via Catalog Supporter Rank 7 (Heaven's Door tier at 8,000 sales/supporters) or Top 3 weekly resets on Raid, Bounty Hunters, Raid Champions, or Fortune leaderboards. Once unlocked, Heaven's Door Prime can be re-obtained from regular arrows (Nov 23 update).",
    "lore": "The ascended, ultimate form of Rohan Kishibe's Stand encountered in Hawaii. While physically elegant, it wields absolute authority over human biology and consciousness—transmuting opponents into living manuscripts, inscribing binding commands, and commandeering enemies to fight as obedient pawns.",
    "image": "/images/stands/heavens-door-prime.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Manuscript Authority & 166 Stat Scaling",
        "description": "Heaven's Door Prime possesses unmatched Ability scaling. At 166 Ability, Book Transmutation reaches 17.5 stud range with a full 2-second book duration, Written Command range extends from 18 to 25 studs with 50% boosted healing and burn damage, and Become My Character extends mind control duration to 20 seconds with 85-stud guard detection."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Pen Barrage",
        "type": "Barrage",
        "cooldown": "20s",
        "damage": "Rapid Slashing",
        "description": "Sweep your Stand's G-Pen through a rapid, blockable barrage of artistic slashes. Damage scales 70% with Strength and 30% with Ability."
      },
      {
        "key": "E",
        "name": "Book Transmutation",
        "type": "Attack",
        "cooldown": "22s",
        "damage": "Face Unfold / Stun",
        "description": "Turn an enemy's face into an open manuscript for 1.5–2 seconds (scales with Ability). Travels faster than base Heaven's Door with longer reach. Allows regular blocks but cannot be perfect blocked. Closes prematurely if either player takes damage."
      },
      {
        "key": "R",
        "name": "Written Command",
        "type": "Utility",
        "cooldown": "15s",
        "damage": "Multi-Command Effect",
        "description": "Write on a book target, or hold to write on yourself. Commands: Burn (2.5s fire), Blind (5s vision blur), Reveal Cooldowns (12s insight), Restore 30 Health, or Grant Unstoppable (5s super armor). At 166 Ability, command durations, healing, and damage rise by 50%. [Ranked Only / Experimental — Dec 11–12]: Self-write cooldown now starts after the write finishes rather than on initial skill press."
      },
      {
        "key": "G",
        "name": "Book Rush",
        "type": "Heavy",
        "cooldown": "25s",
        "damage": "3s Unblockable Book",
        "description": "Rush Heaven's Door forward to turn touched enemies into books for 3 full seconds. Bypasses both standard blocks and perfect blocks (Nov 23 fix: no longer instant-kills when snapping a neck)."
      },
      {
        "key": "T (Hold) + E",
        "name": "Manga",
        "type": "Awakening / EX",
        "cooldown": "45s",
        "exCost": "3 EX Bars",
        "damage": "15 Base + AoE Book",
        "description": "Hold up Heaven's Door's original manga manuscript. Deals 15 base damage and turns all nearby players within a 32–40 stud radius into books for 3–3.5s based on Ability. Bypasses perfect blocks completely."
      },
      {
        "key": "T (Hold) + R",
        "name": "Become My Character",
        "type": "Awakening / EX",
        "cooldown": "120s",
        "exCost": "4 EX Bars",
        "damage": "Puppet Control",
        "description": "Command someone you have turned into a book to fight for you with their Stand! At 166 Ability, puppet duration rises from 12s to 20s, application range from 15 to 22 studs, and automated enemy guard detection to 85 studs."
      }
    ],
    "abilityScaling": [
      "At 166 Ability: Book Transmutation reaches 17.5 studs and 2s duration (80% Ability / 20% Strength scaling).",
      "At 166 Ability: Written Command range increases to 25 studs, with 50% stronger healing, burning, and buffs.",
      "At 166 Ability: Become My Character puppet duration extends to 20 seconds."
    ],
    "recommendedBuild": {
      "points": {
        "health": 106,
        "damage": 28,
        "ability": 166
      },
      "subAbility": "Vampire (Stone Mask)",
      "synergyNotes": "Maximize Ability to the hard 166 cap for 20-second mind control and max book range, paired with Vampire for passive night regeneration and Space Ripper Stingy Eyes."
    },
    "pros": [
      "Top-tier crowd control with unblockable Book Rush and 40-stud AoE Manga EX",
      "Become My Character mind control turns enemy players into combat allies for up to 20 seconds",
      "Written Command offers self-healing, super armor, vision blur, and burning versatility"
    ],
    "cons": [
      "Extreme obtainment difficulty: requires Top 3 weekly raid/bounty leaderboards or 8,000 Catalog supporters",
      "High cooldowns on major skills (Book Rush 25s, Manga 45s, Become My Character 120s)",
      "[Ranked Only / Experimental] Self-write cooldown starts only after the write completes (Dec 11–12 Ranked test)",
      "Book Transmutation closes immediately if Rohan takes incoming damage"
    ],
    "faqs": [
      {
        "q": "How do you get Heaven's Door Prime?",
        "a": "Unlock its Stand Chip by placing Top 3 at the weekly reset on Raid leaderboards, Bounty Hunters, Raid Champions, or the Fortune leaderboard, or by reaching 8,000 Catalog sales/supporters. Once unlocked on your account, you can also pull it again from regular arrows."
      },
      {
        "q": "Can you get Heaven's Door Prime from arrows?",
        "a": "Not initially—it is locked behind Exclusive milestones. However, as of the November 23 patch, players who have already unlocked Heaven's Door Prime can re-obtain it from regular arrows."
      },
      {
        "q": "How did Heaven's Door Prime's self-write cooldown change in Ranked?",
        "a": "Under the December 11–12 Ranked Only / Experimental test, Heaven's Door Prime's self-write cooldown starts when the write finishes instead of when the skill is first pressed."
      },
      {
        "q": "What is the difference between Heaven's Door and Heaven's Door Prime?",
        "a": "Heaven's Door Prime features faster Book Transmutation travel, unblockable Book Rush (G), higher Ability scaling up to 166 SP, and Become My Character (4 EX) to mind-control enemies."
      }
    ],
    "verifiedDate": "2026-12-19"
  },
  {
    "slug": "crazy-diamond",
    "name": "Crazy Diamond",
    "canonicalUser": "Josuke Higashikata",
    "jojoPart": "Part 4: Diamond is Unbreakable",
    "rarity": "Pinnacle",
    "tier": {
      "pvp": "S+",
      "raid": "S+",
      "farming": "S"
    },
    "status": "Playable",
    "obtainMethod": "Awakened from the Arrow Pool as a Pinnacle Stand: Mysterious Arrows (~0.5% Pinnacle tier), Lucky Arrows (1.5% Pinnacle), Bizarre Arrows (4.4% Pinnacle), or Mysterious Arrow [Part 4] (5.0% Pinnacle rate). Cannot be rolled by Part 3 or Part 5 Focus Arrows.",
    "lore": "Josuke Higashikata’s Crazy Diamond can punch a wall to pieces and put it back together. It can mend someone else’s wounds the same way. Josuke can’t use it on himself or bring anyone back from the dead.",
    "image": "/images/stands/crazy-diamond.webp",
    "combatRole": "Support",
    "passives": [
      {
        "name": "Restoration Mode (G)",
        "description": "Tap G to heal enemies and allies. A full light combo restores up to 20 health before bonuses; a heavy restores 8. Healing can still stagger or push the target. Enough healing during bleedout gets allies back on their feet. Crazy Diamond cannot heal its own user or bring back the dead."
      },
      {
        "name": "Reconstruction",
        "description": "Release over damaged scenery or a vehicle to repair it. Broken prop pieces rebuild in front of the user, and deconstructed cubes rebuild the original prop or vehicle. Aim at a standing wall, staircase, or pillar to lower it, or use wall rubble to raise it again."
      },
      {
        "name": "Hair Rage (WHAT DID YOU SAY?)",
        "description": "With 5 EX bars and Crazy Diamond summoned, nearby opponents (within 24 studs) insulting your hair—or activating the 5-EX skill—triggers Rage. Light attacks deal double damage/healing, heavy Stand punches and eligible base moves deal +15% damage, base cooldowns run 20% faster on foot, and Heaven's Door cannot turn you into a book or write new commands."
      },
      {
        "name": "Nov 24 / UPDATE 1.5 Polish",
        "description": "Crazy Diamond's Wall Creation is no longer interrupted or cancelled by stun, and Crazy Diamond is now target-rollable at 5.0% Pinnacle odds via the new Mysterious Arrow [Part 4]."
      },
      {
        "name": "Dec 24 SBR Balance Adjustments",
        "description": "SBR UPDATE (Update 3) lowered the scaling on holding down Shining Kick (base damage stays the same; only charged damage was reduced) and slightly lowered Rage M1 damage."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Dora Light Combo",
        "type": "Attack",
        "damage": "4-Hit / 20 HP Heal (Restore)",
        "description": "Four-strike punch combo. In Restoration Mode, restores up to 20 health before bonuses (8 HP on Heavy) and can revive downed allies during bleedout."
      },
      {
        "key": "E",
        "name": "Dora Barrage",
        "type": "Barrage",
        "cooldown": "23s",
        "damage": "Guardbreak Finisher / 30-45 Heal",
        "blockable": true,
        "parriable": true,
        "description": "Punch in quick succession and finish with a guard-breaking blow (final punch can be perfect blocked). In Restoration Mode, restores 30 HP (45 HP at 151 Ability). During Rage, the barrage lasts longer, allows walking, and leaves the enemy's face crooked until respawn."
      },
      {
        "key": "R",
        "name": "Crazy Uppercut / Fixed Donut / Fresh Pair Of Underwear",
        "type": "Heavy",
        "cooldown": "18s",
        "damage": "Buffed Launcher / 20-30 Heal",
        "description": "Launch the target with a rising punch (damage buffed in Update 1). In Restoration Mode, becomes Fixed Donut, grabbing targets, healing 20-30 HP (30 at 151 Ability), and clearing harmful effects. In Rage with Restoration off, becomes Fresh Pair Of Underwear: grabs through block, heals on contact, and triggers a delayed barrage 3 seconds later that scales with health restored (beatdown healing fixed Nov 22). Dec 8–10 hotfix corrected Fixed Donut positioning."
      },
      {
        "key": "T",
        "name": "Shining Kick",
        "type": "Attack",
        "cooldown": "28s",
        "damage": "Buffed Leg-Break Kick",
        "description": "Hold to kick farther, increasing leg-break chance; a 1-second hold knocks enemies off their feet (damage buffed in Update 1). Aim at airborne enemies to chase and launch them. Tracks nearby foes during Rage and shatters Diamond Walls into shorter-range shards. [Dec 24 SBR Balance]: Reduced scaling on holding down Shining Kick—base damage stays the same, only charged-up damage was lowered."
      },
      {
        "key": "Y",
        "name": "Diamond Wall / Bearing Shot (Restore) / Yo Angelo (Rage)",
        "type": "Utility",
        "cooldown": "20s (Wall) / 14s (Bearing)",
        "description": "Barrage the ground to raise an 80-HP protective wall for 6 seconds that blocks projectiles (Nov 24 update: wall creation is NO LONGER cancelled by stun). Enemy punches tip it back; 3 lights topple it, heavies scatter shards, uppercuts rain rocks. With Restoration on, swaps to Bearing Shot (390-stud projectile, +15% headshot damage, tracks Blood Knife marks). With Rage on (Restore off), swaps to Yo Angelo, turning <10% HP or downed targets into throwable rock statues. (Wall creation is no longer cancelled if stunned mid-cast.)"
      },
      {
        "key": "H",
        "name": "Blood Knife (Restore Variant)",
        "type": "Attack",
        "cooldown": "14s",
        "damage": "80% Str / 20% Abil",
        "description": "Send a slash of blood forward. Anyone hit by the slash, trail, or splash is marked for 10 seconds, allowing Bearing Shot to fire homing shards after them."
      },
      {
        "key": "G",
        "name": "Toggle Restoration Mode",
        "type": "Utility",
        "cooldown": "1s",
        "description": "Toggle between offensive combat mode and Restoration healing mode (swapping Diamond Wall for Bearing Shot and Crazy Uppercut for Fixed Donut). Dec 8–10 hotfix removed unintended stun from Crazy Diamond Healing Mode hits."
      },
      {
        "key": "T (Hold) + E",
        "name": "Rock Staircase",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "cooldown": "6s",
        "description": "Stand still to raise steps launching enemies up and forward; move forward to ride a slanted pillar knocking foes ahead; cast midair to rise on a straight pillar. 3 light hits topple a pillar; heavy sends it flying."
      },
      {
        "key": "T (Hold) + R",
        "name": "Tandem Uppercut",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "cooldown": "45s",
        "damage": "Buffed EX Launcher",
        "description": "Send Crazy Diamond behind an enemy to uppercut them back toward you for extended combos (damage increased in Update 1)."
      },
      {
        "key": "T (Hold) + T",
        "name": "Deconstruction",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "cooldown": "16s",
        "description": "Hold to aim and punch a vehicle, prop, or streetlight into a throwable cube; breaks dropped crafted items into ingredients. Restoring a cube beside an enemy coats them in scrap and slows their attacks for 4s. On a motorcycle, vaults you upward and forward while rebuilding."
      },
      {
        "key": "T (Hold) + Y",
        "name": "WHAT DID YOU SAY?",
        "type": "Awakening / EX",
        "exCost": "5 Bars",
        "cooldown": "12s",
        "description": "Forces the nearest opponent within 24 studs to insult your hair and triggers Rage Mode (1 EX bar drained every 12s). Doubles light attack damage/healing, boosts heavy Stand punches and eligible base moves by 15%, speeds up base cooldowns by 20% on foot, and grants immunity to Heaven's Door book transmutation. [Dec 24 SBR Balance]: Rage M1 damage was lowered slightly."
      }
    ],
    "abilityScaling": [
      "Ability increases Healing Barrage (Dora Barrage in Restore) from 30 up to 45 HP at 151 Ability.",
      "Ability increases Crazy Uppercut / Fixed Donut healing from 20 up to 30 HP at 151 Ability.",
      "Blood Knife and Bearing Shot scale 80% with Strength and 20% with Ability.",
      "Dora Barrage, Crazy Uppercut, Shining Kick, and Diamond Wall damage scale with Strength."
    ],
    "recommendedBuild": {
      "points": {
        "health": 133,
        "damage": 100,
        "ability": 67
      },
      "subAbility": "Zeppeli Hamon",
      "synergyNotes": "133 Health maximizes survival (since Crazy Diamond cannot heal itself), 100 Damage amplifies Dora Barrage, Uppercut, and Shard shots, and 67 Ability boosts Blood Knife/Bearing Shot and healing scaling at Level 100."
    },
    "pros": [
      "Unmatched hybrid team healer and close-range Pinnacle brawler",
      "Diamond Wall creation is no longer cancelled by stun (Nov 24 buff)",
      "Can revive allies during bleedout and repair vehicles/scenery via Reconstruction",
      "Rage Mode doubles light damage/healing and blocks Heaven's Door transmutation"
    ],
    "cons": [
      "Cannot heal its own user with Restoration Mode",
      "Toggling Restoration swaps out Diamond Wall for Bearing Shot",
      "Rage drains 1 EX bar every 12 seconds and requires full 5 EX bars to start"
    ],
    "faqs": [
      {
        "q": "Is Crazy Diamond Pinnacle or Exclusive rarity?",
        "a": "Crazy Diamond is officially Pinnacle rarity (listed under Stands (Arrow) on the official Trello). It is rolled from Mysterious (0.5%), Lucky (1.5%), and Bizarre (4.4%) Arrows—not Exclusive."
      },
      {
        "q": "Can Diamond Wall be interrupted anymore?",
        "a": "No. The November 24, 2026 patch updated Crazy Diamond so Diamond Wall creation is no longer cancelled by stun."
      },
      {
        "q": "How do you revive players with Crazy Diamond?",
        "a": "Toggle Restoration Mode with G and hit a downed ally who is bleeding out using light attacks or Dora Barrage to bring them back onto their feet."
      },
      {
        "q": "Was Crazy Diamond nerfed in the SBR UPDATE (Dec 24, 2026)?",
        "a": "Yes, slightly: Studio Umbra reduced the scaling on holding down Shining Kick (base damage stayed unchanged; only the charged-up damage was lowered) and lowered Rage M1 damage slightly."
      }
    ],
    "verifiedDate": "2026-12-26",
    "seoTitle": "Crazy Diamond Stand Out – Pinnacle Rarity, Moveset, Rage & 300 SP Build",
    "seoDescription": "Crazy Diamond (Pinnacle Stand) guide in Roblox STAND OUT: 0.5%–4.4% arrow rates, Restoration ally/bleedout healing, Nov 24 Diamond Wall stun fix, Yo Angelo & Rage mode + Lv100 build.",
    "showcaseImages": [
      {
        "src": "/images/stands/crazy-diamond-pose.webp",
        "alt": "Josuke Higashikata Crazy Diamond pose in Roblox STAND OUT",
        "title": "Crazy Diamond (Pinnacle)",
        "caption": "Update 1 Pinnacle Stand blending burst brawler DPS with ally bleedout revives.",
        "width": 353,
        "height": 519
      },
      {
        "src": "/images/stands/crazy-diamond-dora-barrage.webp",
        "alt": "Crazy Diamond Dora Barrage and Restore Barrage in STAND OUT",
        "title": "Dora / Restore Barrage",
        "caption": "Guardbreak barrage in Combat; heals 30–45 HP or walks freely during Rage.",
        "width": 331,
        "height": 195
      },
      {
        "src": "/images/stands/crazy-diamond-diamond-wall.webp",
        "alt": "Crazy Diamond Diamond Wall projectile barrier and shard shatter in STAND OUT",
        "title": "Diamond Wall (Nov 24 Fixed)",
        "caption": "Creation is no longer cancelled by stun; breaks projectiles or shatters into shards.",
        "width": 305,
        "height": 209
      },
      {
        "src": "/images/stands/crazy-diamond-bearing-shot.webp",
        "alt": "Crazy Diamond Bearing Shot and Fixed Donut Restore variant in STAND OUT",
        "title": "Bearing Shot & Fixed Donut",
        "caption": "390-stud snipe tracking Blood Knife marks (or healing & cleansing allies).",
        "width": 231,
        "height": 200
      }
    ],
    "combatGuide": {
      "quickSummary": "Crazy Diamond is an S+ all-rounder that switches seamlessly between ruthless guardbreaking combos, un-cancellable Diamond Wall traps (Nov 24 fix), and team-saving bleedout revives—remember Josuke can NEVER heal himself. Adjusted slightly in Dec 24 SBR UPDATE (lower charged Shining Kick scaling and Rage M1 damage) while keeping its S+ brawler/healer identity.",
      "bestCombos": [
        {
          "name": "Wall-Shatter Guardbreak",
          "sequence": "M1 x3 → Diamond Wall (Y) → Shining Kick / Heavy → R (Crazy Uppercut)",
          "notes": "Raising Diamond Wall mid-combo blocks counter projectiles while kicking/punching it sprays high-damage shards."
        },
        {
          "name": "Blood Mark Tracking Snipe",
          "sequence": "Tap G (Restore Mode) → Blood Knife → Bearing Shot (tracks marked target up to 390 studs) → Tap G Off → Shining Kick",
          "notes": "Blood Knife marks targets for 10 seconds so your Bearing Shot bends onto escaping opponents."
        }
      ],
      "pvpStrategy": "Sit on 5 EX Bars when low HP—if an opponent insults your hair or uses Rage trigger within 24 studs, WHAT DID YOU SAY? doubles M1 damage, cuts on-foot cooldowns by 20%, makes Heaven's Door unable to book you, and unlocks Yo Angelo / Fresh Pair Of Underwear block-bypass grabs.",
      "pveStrategy": "Must-have Raid support & carry: Restore Mode revives teammates out of bleedout without dying, while Yo Angelo turns sub-10% mobs into throwable statues and Zeppeli Hamon compounds burst.",
      "howToCounter": [
        "Avoid typing Josuke hair insults ('ugly hair', 'your hair sucks') near a 5-EX Crazy Diamond unless you want to trigger his Rage buff.",
        "Pressure Josuke directly—Crazy Diamond cannot heal itself, so chip damage sticks permanently without consumables/Vampire drain.",
        "Perfect Block the final punch of Dora Barrage or punish Shining Kick charge frames."
      ],
      "recommendedItems": [
        "Zeppeli Hamon (pairs cleanly with heavy punch/barrage aggression)",
        "133 Health / 100 Damage / 67 Ability balanced Lv100 stat split"
      ],
      "commonMistakes": [
        "Forgetting to toggle Restoration Mode (G) OFF when attacking—accidentally healing enemies during a kill combo.",
        "Standing too close when punching your own Diamond Wall without aiming toward the opponent.",
        "Assuming Crazy Diamond evolves—it is already a terminal Pinnacle Stand with no evolution."
      ]
    }
  },
  {
    "slug": "the-hand",
    "name": "The Hand",
    "canonicalUser": "Okuyasu Nijimura",
    "jojoPart": "Part 4: Diamond is Unbreakable",
    "rarity": "Mythical",
    "tier": {
      "pvp": "S",
      "raid": "S",
      "farming": "A+"
    },
    "status": "Playable",
    "obtainMethod": "Rollable from Mysterious Arrows (~5.0% Mythical pool), Lucky Arrows (22.1% Mythical), Bizarre Arrows (37.7% Mythical), or Mysterious Arrow [Part 4] (~11.88% equal chance across the 8 non-Pinnacle Part 4 Arrow Stands).",
    "lore": "Okuyasu Nijimura’s The Hand erases whatever its right palm scrapes away. The space on either side closes the gap instantly.",
    "image": "/images/stands/the-hand.webp",
    "combatRole": "Offense",
    "passives": [
      {
        "name": "Erased Limbs",
        "description": "Erasure, Erasure Leap, Bring to Me, Rib Breaker’s grab and Erasure Combo each have a 10% chance to erase an enemy arm and a separate 5% chance to erase a leg. Damaged limbs heavily penalize enemy speed and combat capabilities."
      },
      {
        "name": "Projectile Erasure",
        "description": "Right-palm scraping swipes automatically erase incoming projectiles directly in front of The Hand."
      },
      {
        "name": "UPDATE 1.5 Train Raid & Balance Fixes",
        "description": "The Hand can now erase far more map objects—including the moving train, couches, and benches inside the Train Raid—while Bring to Me received improved aim, larger area, and stronger slow. Rib Breaker now carries proper endlag if Perfect Blocked."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Right Palm Scrapes",
        "type": "Attack",
        "damage": "Heavy Strikes",
        "description": "Heavy punches scaling equally with Strength and Ability."
      },
      {
        "key": "E",
        "name": "Barrage",
        "type": "Barrage",
        "cooldown": "23s",
        "damage": "Heavy Guardbreak",
        "description": "A slower flurry of heavy punches, ending in a guardbreak palm scrape that can be perfect blocked."
      },
      {
        "key": "R",
        "name": "Erasure",
        "type": "Heavy",
        "cooldown": "22s",
        "damage": "20–42 Erasure Damage",
        "description": "Suck nearby enemies into your erasure, then swipe with The Hand’s right palm. Deals 20-42 damage, breaks guard, stuns for 0.75s, destroys terrain and walls, and grants hyperarmor from windup through the swipe (Update 1)."
      },
      {
        "key": "T",
        "name": "Rib Breaker",
        "type": "Heavy",
        "cooldown": "20s",
        "damage": "Grab / 10-24 Damage",
        "description": "Grab an enemy through their guard and drive a knee into their ribs, dealing 10-24 damage and stunning for 1.4 seconds for guaranteed follow-up. UPDATE 1.5 added missing endlag when parried. Dec 8–10 hotfix corrected Rib Breaker grab target placement."
      },
      {
        "key": "Y",
        "name": "Erasure Leap",
        "type": "Movement",
        "cooldown": "12s",
        "damage": "10-24 Damage",
        "description": "Erase space ahead to dash 47 to 141 studs toward your cursor, taking nearby characters along. Strikes for 10-24 damage on arrival. Dec 8–10 hotfix improved Erasure Leap hit detection and added first-fall damage protection after aerial traversal."
      },
      {
        "key": "G",
        "name": "Pilot Mode",
        "type": "Utility",
        "cooldown": "5s",
        "description": "Release The Hand to pilot it independently within range."
      },
      {
        "key": "V",
        "name": "Bring to Me",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "cooldown": "20s",
        "damage": "4-12 Damage",
        "description": "Erase space to pull enemies from up to 87.36 studs into punching range. Marked enemies move 30% slower (buffed from 20% in Update 1) and are stunned for 0.3s. Can also catch one loose throwable. UPDATE 1.5 buffed pull area, slow strength, and aim reliability."
      },
      {
        "key": "B",
        "name": "Erasure Combo",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "cooldown": "28s",
        "damage": "28-60 Damage",
        "description": "Swipe with right palm, followed by two punches dealing 28-60 damage, ragdolling enemies for 1.2s."
      },
      {
        "key": "H",
        "name": "ZA HANDO... ZA WARUDO!",
        "type": "Awakening / EX",
        "exCost": "5 Bars",
        "cooldown": "60s",
        "damage": "Catastrophic Space Collapse",
        "description": "Massive arena-wide erasure that collapses space around all enemies in range."
      }
    ],
    "abilityScaling": [
      "Ability increases Erasure Leap travel distance from 47 studs up to 141 studs at 166 Ability.",
      "Ability increases Bring to Me range from 67.2 studs up to 87.36 studs.",
      "Strength and Ability contribute equally to Erasure and Barrage damage."
    ],
    "recommendedBuild": {
      "points": {
        "health": 133,
        "damage": 87,
        "ability": 80
      },
      "subAbility": "Vampire",
      "synergyNotes": "Vampire blood drain and dash synergize with The Hand devastating grab stuns and space-erasing pulls."
    },
    "pros": [
      "High-damage true guardbreak with Erasure",
      "Long-range space pull with Bring to Me",
      "Incredible mobility via Erasure Leap (up to 141 studs)",
      "Chance to sever limbs, permanently debuffing opponents during battle"
    ],
    "cons": [
      "Relatively slow barrage startup compared to Star Platinum",
      "Requires precise cursor aiming for Erasure Leap and Bring to Me",
      "High EX cost for ultimate awakening moves"
    ],
    "faqs": [
      {
        "q": "Can The Hand erase walls and scenery?",
        "a": "Yes, Erasure physically deletes destructible obstacles and breakable walls, allowing bypass of buildings."
      },
      {
        "q": "What triggers the limb erasure passive?",
        "a": "Erasure, Erasure Leap, Bring to Me, and Rib Breaker each roll a 10% chance to sever an arm and 5% chance to sever a leg."
      }
    ],
    "verifiedDate": "2026-12-10",
    "seoTitle": "The Hand (Za Hando) Stand Out – Mythical Rarity, Limb Erase & Build",
    "seoDescription": "Complete The Hand (Za Hando) guide for Roblox STAND OUT (Mythical Stand): 20–42 DMG Erasure + wall destruction, 10% limb erase passive, Bring to Me pull, Za Hando Za Warudo (5 EX) & 300 SP Vampire build.",
    "showcaseImages": [
      {
        "src": "/images/stands/the-hand-pose.webp",
        "alt": "Okuyasu Nijimura The Hand pose in Roblox STAND OUT",
        "title": "The Hand (Za Hando)",
        "caption": "Update 1 Mythical close-range obliteration Stand with spatial pull & limb erasure.",
        "width": 344,
        "height": 475
      },
      {
        "src": "/images/stands/the-hand-erasure.webp",
        "alt": "The Hand right palm Erasure guardbreak swipe in STAND OUT",
        "title": "Erasure (20–42 DMG)",
        "caption": "Sucks targets in, destroys walls/props, and deletes limbs (10% arm / 5% leg).",
        "width": 283,
        "height": 221
      },
      {
        "src": "/images/stands/the-hand-erasure-leap.webp",
        "alt": "The Hand Erasure Leap 141-stud dash in STAND OUT",
        "title": "Erasure Leap (Up to 141 Studs)",
        "caption": "Erases space forward toward cursor while dragging nearby enemies along.",
        "width": 260,
        "height": 195
      },
      {
        "src": "/images/stands/the-hand-za-hando-za-warudo.webp",
        "alt": "The Hand Za Hando Za Warudo 5 EX Bar time-space swipe in STAND OUT",
        "title": "ZA HANDO... ZA WARUDO!",
        "caption": "5-EX ultimate combo stopper that obliterates caught targets.",
        "width": 211,
        "height": 375
      }
    ],
    "combatGuide": {
      "quickSummary": "The Hand (Za Hando) punishes sloppy spacing harder than almost any Stand in the game: pull victims from up to 87 studs with Bring to Me, break guard with a 20–42 DMG Erasure swipe, and cripple opponents via 10% arm / 5% leg permanent limb erasure.",
      "bestCombos": [
        {
          "name": "Space-Erase One-Two",
          "sequence": "Hold T + G (Bring to Me 1 EX) → E (Erasure Swipe GB) → M1 x3 → R (Rib Breaker Grab)",
          "notes": "Pulls enemies to 4 studs in front of you into a devastating limb-erasing palm swipe and 1.4s Rib Breaker knee stun."
        },
        {
          "name": "Leap Ambush Finisher",
          "sequence": "T (Erasure Leap toward cursor) → Hold T + H (Erasure Combo 2 EX) → Barrage (LMB)",
          "notes": "Closes 47–141 studs instantaneously and opens Erasure Combo with another 10% arm-erase roll."
        }
      ],
      "pvpStrategy": "Always pressure ranged zoners with Bring to Me (especially if props/walls sit between you, triggering bonus wall-drag collision damage) and Projectile Erasure passively deleting incoming shots in front of your right palm. Stay aggressive with Vampire drain after landing Rib Breaker's 1.4s stun.",
      "pveStrategy": "Equally strong Strength + Ability investment shreds Raid bosses cleanly while Erasure clears destructible props/walls blocking shortcuts.",
      "howToCounter": [
        "Sidestep out of Bring to Me's 6.6-stud pull cone before The Hand swings down.",
        "Perfect Block (`F`) Rib Breaker's grab, Erasure's palm swipe, or the final punch of Barrage.",
        "Keep distance beyond 30 studs and attack from behind since Projectile Erasure only clears frontal shots."
      ],
      "recommendedItems": [
        "Vampire Sub-Ability (blood drain + mobility complements Rib Breaker & limb crippling)",
        "Equal Strength & Ability Accessories (Barrage, Erasure, and Bring to Me split 50/50 STR & ABL scaling)"
      ],
      "commonMistakes": [
        "Wasting Erasure Leap without holding aim until The Hand launches—aim determines your 141-stud gap-close.",
        "Letting targets run 6.6 studs laterally out of Bring to Me instead of pairing it with walls/slows.",
        "Neglecting Ability points—Ability nearly triples Erasure Leap distance (47 studs -> 141.12 studs!)."
      ]
    }
  },
  {
    "slug": "bad-company",
    "name": "Bad Company",
    "canonicalUser": "Keicho Nijimura",
    "jojoPart": "Part 4: Diamond is Unbreakable",
    "rarity": "Mythical",
    "tier": {
      "pvp": "S",
      "raid": "S+",
      "farming": "S"
    },
    "status": "Playable",
    "obtainMethod": "Rollable from Mysterious Arrows (~5.0% Mythical pool), Lucky Arrows (22.1% Mythical), Bizarre Arrows (37.7% Mythical), or Mysterious Arrow [Part 4] (~11.88% equal chance across the 8 non-Pinnacle Part 4 Arrow Stands).",
    "lore": "Keicho Nijimura commands Bad Company, a miniature army of riflemen, Green Berets, tanks and attack helicopters. Their weapons fire live rounds.",
    "image": "/images/stands/bad-company.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Military Might (14-Point Budget & Per-Unit Cooldowns)",
        "description": "You deploy with 3 Infantry (2 Might each), 1 Green Beret (2 Might), 1 Tank (3 Might), and 1 Attack Helicopter (3 Might), consuming all 14 Military Might. Recalling a unit frees its Might immediately. Destroyed units lock their Might on per-type replacement timers: Infantry 10s, Green Berets 16s, Tanks 25s, and Helicopters 30s."
      },
      {
        "name": "Unit Health & Armor Rules (Nov 24 Rework)",
        "description": "Following the November 24 rework, unit health pools were reduced across the board: Infantry 10 HP (was 30), Green Berets 5 HP (was 24), Tanks 45 HP (was 60), and Helicopters 15 HP (was 36). Tanks take 50% reduced projectile damage and fire perfect-blockable guardbreaking shells with a flash warning; Helicopters fly lower, take bonus projectile damage, and fire blockable missiles with a flash warning."
      },
      {
        "name": "Green Beret Ambush & Pilot Mobility",
        "description": "Green Berets stay hidden while piloted; approaching within 10 studs of an enemy makes them leap onto the target for up to 4s of stabbing (1.6 dmg/hit), expending the unit. Enemies can dash twice to throw off attached Green Berets. Piloted Infantry and Green Berets move +50% faster, and piloted Helicopters move +100% faster (2x speed)."
      },
      {
        "name": "Reworked Alt Colors & HUD Layout",
        "description": "All unit alternate color skins were completely redesigned on November 24 into Urban, Special Forces, and Desert palettes. The Bad Company unit menu can also be repositioned freely via the in-game HUD layout editor."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Squad Volley / Pilot Attack Order",
        "type": "Attack",
        "damage": "0.5 Rifle / 0.33 Heli Burst",
        "description": "Aim at an enemy and click M1 while piloting to order piloted units to attack. During your own player M1 swings, active units fire at half rate."
      },
      {
        "key": "G",
        "name": "Unit Type / Select All (Hold)",
        "type": "Utility",
        "cooldown": "1s",
        "description": "Tap G to cycle through deployed unit types; the selected type deals +25% bonus damage. Hold G to select the entire army for unified movement or recall (no type bonus)."
      },
      {
        "key": "Ctrl",
        "name": "Pilot Mode (3x Range)",
        "type": "Movement",
        "description": "Press Left Ctrl to directly pilot selected units at 3x pre-rework Pilot Range. Select Helicopters to fly (+100% speed), or Infantry/Green Berets (+50% speed). With All Units selected, you can lead up to 3 units simultaneously."
      },
      {
        "key": "E",
        "name": "Focus Fire",
        "type": "Attack",
        "cooldown": "10s",
        "damage": "100% Ability Scaling (1.75x at 166)",
        "description": "Mark an enemy for 6 seconds so Infantry, Tanks, and Helicopters engage automatically on sight (fixed target-tracking bugs on November 29 in UPDATE 1.5). Reactivate cleanly on a 10s base cooldown to switch targets."
      },
      {
        "key": "R",
        "name": "Maneuver / Recall (Hold)",
        "type": "Movement",
        "cooldown": "1s",
        "description": "Tap to send selected units to hold a position up to 180 studs away (tripled from 60 studs). Hold to call back selected units that are holding a spot or flanking (merged former ATTENTIONNN skill). Units you are piloting stay with you."
      },
      {
        "key": "T",
        "name": "Flanking",
        "type": "Attack",
        "cooldown": "3s",
        "damage": "50% Ability Bonus",
        "description": "Select one specific unit type and cast on an enemy to make those units circle the target at close range until toggled again. Flanking units fire during Focus Fire or piloted M1 commands. Piloting a flanking type locks your camera onto it as it orbits. Cannot be used with All Units selected."
      },
      {
        "key": "Y",
        "name": "Landmine",
        "type": "Utility",
        "cooldown": "2s",
        "damage": "100% Ability Scaling",
        "description": "Plant an armed mine a step in front of you or beneath your piloted unit (3 charges max). Detonates on contact, knocking down and throwing nearby enemies away. Triggered mines recharge in 22s; expired mines recharge in 1s."
      },
      {
        "key": "T (Hold) + E",
        "name": "Paratroopers",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "cooldown": "21s",
        "description": "Deploy a unit of the selected type anywhere up to 180 studs away (requires an open slot and Military Might). Infantry and Green Berets parachute in, Tanks drop under a heavy parachute, and Helicopters fly down. Drops Infantry if All Units are selected."
      },
      {
        "key": "T (Hold) + R",
        "name": "Airstrike",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "cooldown": "32s",
        "damage": "Guardbreak (100% Ability)",
        "blockable": false,
        "parriable": true,
        "description": "A fighter jet dives in from behind and flies to your cursor within pilot range, dropping three missiles in sequence. Each blast breaks guard, can be perfect blocked, and scales 100% with Ability."
      },
      {
        "key": "T (Hold) + T",
        "name": "Full Scale Warfare",
        "type": "Awakening / EX",
        "exCost": "3 Bars",
        "cooldown": "48s",
        "damage": "All-Out Reinforcements",
        "description": "Summons temporary reinforcements to fill every empty slot in your army for 6 seconds. Units holding a position fall back to you."
      },
      {
        "key": "T (Hold) + Y",
        "name": "Atomic Strike",
        "type": "Awakening / EX",
        "exCost": "4 Bars",
        "cooldown": "75s",
        "damage": "42 Base + Burn (100% Ability)",
        "description": "Launches a silo warhead with a 3-second aiming window. Strikes enemies within 14 studs of impact and sets survivors on fire. Scales 100% with Ability."
      }
    ],
    "abilityScaling": [
      "Focus Fire scales 100% with Ability (up to 1.75x base damage at 166 Ability).",
      "Landmine and Airstrike blasts scale 100% with Ability.",
      "Atomic Strike impact damage and burn damage scale 100% with Ability.",
      "Flanking gains half the normal Ability damage bonus."
    ],
    "recommendedBuild": {
      "points": {
        "health": 113,
        "damage": 53,
        "ability": 134
      },
      "subAbility": "Caesar Hamon",
      "synergyNotes": "Prioritize Ability to maximize Focus Fire, Landmine, Airstrike, and Atomic Strike damage while maintaining enough Health (85+) to survive rushes if your fragile post-rework squads are wiped."
    },
    "pros": [
      "Tripled pilot range and 180-stud Maneuver/Paratroopers enable massive map control",
      "New Flanking and 3-charge Landmine tools create inescapable close-range zoning traps",
      "2-EX Airstrike provides fast guardbreaking pressure from safe distance",
      "Piloted Helicopters move 2x faster and Infantry/Green Berets move 50% faster"
    ],
    "cons": [
      "Drastically reduced unit HP (Infantry 10, Green Berets 5, Helicopters 15) makes squads easy to wipe with AoE",
      "Destroyed Tanks (25s) and Helicopters (30s) lock Military Might for long periods if not recalled manually",
      "10s Focus Fire pauses cleanly into tactical resets, and UPDATE 1.5 reduced hit-dealt EX gain overall"
    ],
    "faqs": [
      {
        "q": "What changed in the November 24 Bad Company Rework?",
        "a": "Pilot range tripled, Maneuver reach increased from 60 to 180 studs (absorbing ATTENTIONNN as its hold action), Flanking and Landmine were added as base moves, Airstrike (2 EX) was added, Paratroopers moved to 1 EX and can drop any unit type, unit HP was heavily nerfed across all units with per-type replacement cooldowns (10/16/25/30s), piloted speeds increased, and Urban/Special Forces/Desert skins were completely redone."
      },
      {
        "q": "How do you recall Bad Company units after the rework?",
        "a": "ATTENTIONNN is no longer a separate keybind. Hold the Maneuver key (R) to recall selected units that are holding a position or flanking back to your side."
      },
      {
        "q": "How do you counter Bad Company in PvP?",
        "a": "Snipe low-HP Helicopters (15 HP) and Infantry (10 HP) with projectiles to lock their Military Might for 10-30s, dash twice to shake off Green Berets, perfect block Tank shells and Airstrike missiles on their flash warning, and break Focus Fire line of sight."
      }
    ],
    "verifiedDate": "2026-12-04",
    "seoTitle": "Bad Company Stand Out – Mythical Rarity, Nov 24 Rework & 300 SP Build",
    "seoDescription": "Complete Bad Company guide (Mythical Stand) updated for the Nov 24 rework: 180-stud Maneuver, Flanking, Landmine, Airstrike (2 EX), Paratroopers (1 EX), unit cooldowns & Lv75 300 SP build.",
    "showcaseImages": [
      {
        "src": "/images/stands/bad-company-pose.webp",
        "alt": "Keicho Nijimura Bad Company pose in Roblox STAND OUT",
        "title": "Bad Company Squad",
        "caption": "Mythical 14-Might miniature army: 3 Infantry, 1 Green Beret, 1 Tank, 1 Helicopter.",
        "width": 672,
        "height": 668
      },
      {
        "src": "/images/stands/bad-company-pilot-squad.webp",
        "alt": "Bad Company 3x Pilot Range commanding tanks and helicopters in STAND OUT",
        "title": "Tripled Pilot Range (Ctrl)",
        "caption": "Lead up to 3 squad types remotely and fire targeted volleys on M1.",
        "width": 316,
        "height": 304
      },
      {
        "src": "/images/stands/bad-company-maneuver.webp",
        "alt": "Bad Company Maneuver 180-stud tactical positioning in STAND OUT",
        "title": "180-Stud Maneuver & Flank",
        "caption": "Deploy squads up to 180 studs out or order single-type flanking circles.",
        "width": 265,
        "height": 207
      },
      {
        "src": "/images/stands/bad-company-airstrike.webp",
        "alt": "Bad Company Nov 24 Airstrike 2 EX Bar jet missile barrage in STAND OUT",
        "title": "Airstrike (2 EX Bars)",
        "caption": "Nov 24 rework move: fighter jet drops 3 guardbreaking missiles inside pilot range.",
        "width": 360,
        "height": 325
      }
    ],
    "combatGuide": {
      "quickSummary": "After the Nov 24 rework tripled Pilot range and added Flanking, Landmine, Airstrike, and multi-unit Paratroopers, Bad Company plays like a tactical RTS army rather than mindless turret spam.",
      "bestCombos": [
        {
          "name": "Mark & Surround Pin",
          "sequence": "E (Focus Fire Mark) → Tap G (Select Helicopter/Infantry +25% DMG) → Flanking → Hold T + Paratroopers",
          "notes": "Single-type selection grants +25% squad DPS while Flanking circles enemies within Focus Fire firing arcs."
        },
        {
          "name": "Anti-Rushdown Minefield",
          "sequence": "Landmine (3 charges) → Retreat / Pilot Mode (Ctrl) → Airstrike (2 EX Bars)",
          "notes": "Drops an armed mine beneath aggressive divers; explosion knockdown sets up all 3 Airstrike jet missiles."
        }
      ],
      "pvpStrategy": "Because Nov 24 dropped unit HP sharply (Infantry 10, Green Berets 5, Tanks 45, Helicopters 15), do not leave troops idling on top of AoE stands. Tap G for the +25% single-type damage bonus, hold positions out to 180 studs with Maneuver, and remember Green Berets turn invisible while piloted and ambush within 10 studs.",
      "pveStrategy": "Still S+ in Raids and Horde farming—send Infantry forward to chip bosses from 180 studs, save Airstrike (2 EX) and Atomic Strike (4 EX) for grouped Train/Raid waves, and use HUD Layout Editor to move the Unit Menu to a comfortable spot.",
      "howToCounter": [
        "Destroy fragile post-rework squads quickly with AoE moves (Infantry only have 10 HP and Green Berets 5 HP, putting them on 10–30s respawn timers).",
        "Nov 24 made Tank shells Perfect Blockable (Parryable) and Helicopter missiles regular-blockable—watch the warning flash right before launch.",
        "Dash twice rapidly to shake off Green Beret stealth ambushes."
      ],
      "recommendedItems": [
        "Caesar Hamon Sub-Ability (protects close-range gaps while squads zone at 180 studs)",
        "100+ Ability Accessories (Focus Fire, Landmine, Airstrike & Atomic Strike scale 100% with Ability)"
      ],
      "commonMistakes": [
        "Leaving 'All Units' selected permanently with Hold G—you lose the huge +25% single-type damage buff.",
        "Letting enemies pop your Tank/Helicopter early (25s–30s replacement cooldowns lock up your Military Might).",
        "Standing still inside Green Beret ambush range instead of dashing twice when you hear squad alerts."
      ]
    }
  },
  {
    "slug": "the-lock",
    "name": "The Lock",
    "canonicalUser": "Tamami Kobayashi",
    "jojoPart": "Part 4: Diamond is Unbreakable",
    "rarity": "Legendary",
    "tier": {
      "pvp": "A+",
      "raid": "B",
      "farming": "A"
    },
    "status": "Playable",
    "obtainMethod": "Rollable from Mysterious Arrows (~14.5% Legendary pool), Lucky Arrows (34.0% Legendary), Bizarre Arrows (57.9% Legendary), or Mysterious Arrow [Part 4] (~11.88% equal chance across the 8 non-Pinnacle Part 4 Arrow Stands).",
    "lore": "Tamami Kobayashi manifests The Lock upon anyone burdened by guilt. As guilt grows in the victim heart, the lock expands and weighs them down.",
    "image": "/images/stands/the-lock.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Weight of Guilt & Crushing Guilt",
        "description": "Lock gauntlets deal +20% light and +12% heavy damage with +12% reach. Taking direct damage from the same enemy (8 initial / 16 after Nov 22 hotfix) places a padlock on them. The lock grows at 30, 50, 80, and 100 Guilt, slowing them and reflecting incoming hit damage back at them. At 100 Guilt, Crushing Guilt disables their dash and fills over 25s (60s for bosses), triggering a 1.3s stun and breaking the lock (hotfixed from instant collapse)."
      },
      {
        "name": "Pardon & Decay",
        "description": "Aim at a wearer within 35 studs and press G to pardon them. Hitting a locked target removes 2 Guilt on light punches, 8 on heavies, and 4-8 on other hits. Out of combat for 13s, Guilt decays at 9/sec."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Gauntlet Strikes",
        "type": "Attack",
        "damage": "+20% LMB / +12% RMB",
        "description": "Heavy brass gauntlet punches with 12% extended reach that reduce target Guilt on hit."
      },
      {
        "key": "E",
        "name": "Iron Lock Barrage",
        "type": "Barrage",
        "cooldown": "16s",
        "damage": "70% Str / 30% Abil",
        "description": "Rapidly barrage forward with hand locks, lunging on the final punch to knock the target away."
      },
      {
        "key": "R",
        "name": "Lock Spin",
        "type": "Heavy",
        "cooldown": "10s",
        "damage": "Directional Knockback",
        "description": "Wind up and swing both locks around you, launching enemies in the direction you are facing."
      },
      {
        "key": "T",
        "name": "Sob Story",
        "type": "Utility",
        "cooldown": "14s",
        "damage": "+15 Guilt (Unblockable)",
        "description": "Tell a sad story to stagger enemies within 30 studs even through block, inflicting +15 Guilt to every enemy hit."
      },
      {
        "key": "Y",
        "name": "Guilt Trip",
        "type": "Counter",
        "cooldown": "10s",
        "description": "Tense up in fear for 0.85s. Catching a direct hit negates all damage, launches Tamami backward, halves cooldown, and inflicts Guilt equal to the damage negated (minimum 10). Whiffing leaves you open for 0.22s."
      },
      {
        "key": "F",
        "name": "Lock Toss",
        "type": "Attack",
        "cooldown": "12s",
        "damage": "Ragdoll & Concussion",
        "description": "Lift a giant padlock overhead and throw it forward. Direct hits knock back, ragdoll, and concuss the target."
      },
      {
        "key": "G",
        "name": "Pardon",
        "type": "Utility",
        "cooldown": "1s",
        "description": "Aim at a lock wearer within 35 studs and press G to open their lock. Putting your gauntlets away opens all active locks."
      },
      {
        "key": "T (Hold) + E",
        "name": "Schrodinger's Cat",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "cooldown": "20s",
        "description": "Place a box lasting 2 minutes. The first enemy to damage or drive over it instantly gains 50 Guilt."
      },
      {
        "key": "T (Hold) + R",
        "name": "Settlement",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "cooldown": "24s",
        "damage": "20-100 Dalas",
        "description": "Force a locked target to pay 20 Dalas per lock size (up to 100), removing their lock and resetting Guilt to 0."
      },
      {
        "key": "T (Hold) + T",
        "name": "Heavy Conscience",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "cooldown": "20s",
        "damage": "Slam & 1-3s Hold",
        "description": "Slam any locked enemy into the ground for 1s to 3s (+0.5s and +6 damage per lock size). Perfect block stops the slam."
      },
      {
        "key": "T (Hold) + Y",
        "name": "Lock and Roll",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "cooldown": "25s",
        "damage": "3.5-14s Pin",
        "description": "At 30+ Guilt, pin the target to a nearby prop, lamp post, or vehicle for 3.5s per lock tier (scales with Ability) while halting Guilt decay. You can drive away with them pinned."
      }
    ],
    "abilityScaling": [
      "Ability increases Lock and Roll pin duration.",
      "Ability increases Heavy Conscience slam damage."
    ],
    "recommendedBuild": {
      "points": {
        "health": 160,
        "damage": 53,
        "ability": 87
      },
      "subAbility": "Vampire",
      "synergyNotes": "Vampire survivability and passive regen complement The Lock defensive counter-play and guilt buildup."
    },
    "pros": [
      "Punishes aggressive players heavily via Tense Up counter",
      "Guilt slows down enemies and sets up guaranteed crowd-control",
      "Can pin enemies to moving vehicles with Lock and Roll",
      "Settlement generates easy cash from NPCs in PvE"
    ],
    "cons": [
      "Low offensive burst damage on standard moves",
      "Guilt naturally decays after 13 seconds without combat",
      "Requires opponents to attack or step on traps to build Guilt"
    ],
    "faqs": [
      {
        "q": "How do you give opponents a Lock?",
        "a": "Catch an opponent attack with Tense Up or have them step on or run over Schrodinger Cat to inflict Guilt, which manifests the Lock."
      },
      {
        "q": "What does Settlement do?",
        "a": "Settlement extorts 20 to 100 Dalas from a locked enemy, resetting their Guilt while putting coins directly into your pocket."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "cheap-trick",
    "name": "Cheap Trick",
    "canonicalUser": "Masazo Kinoto",
    "jojoPart": "Part 4: Diamond is Unbreakable",
    "rarity": "Epic",
    "tier": {
      "pvp": "A",
      "raid": "C",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Rollable from Mysterious Arrows (~10.0% Epic pool), Lucky Arrows (42.5% Epic pool), or Mysterious Arrow [Part 4] (~11.88% equal chance across the 8 non-Pinnacle Part 4 Arrow Stands).",
    "lore": "A Stand that clings to its host back and turns attention against them. Cheap Trick cannot be directly unsummoned by its host and seeks to trick enemies into viewing the host back.",
    "image": "/images/stands/cheap-trick.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Back Clinger",
        "description": "Cheap Trick permanently clings to the user spine. Host cannot put Cheap Trick away. Any player who looks directly at the host exposed back causes heavy mental damage and triggers host death, transferring the Stand."
      },
      {
        "name": "Host Vulnerability",
        "description": "Host permanently takes 10% increased damage from behind and attracts NPC aggression from double the normal radius."
      },
      {
        "name": "UPDATE 1.5 Stand Buff",
        "description": "Received overall combat buffs in UPDATE 1.5 alongside Part 4 Arrow Focus accessibility (~11.88% via Mysterious Arrow [Part 4])."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Parasitic Scratch",
        "type": "Attack",
        "damage": "Fast Chip Damage",
        "description": "Quick parasitic claw swipes from the host shoulder."
      },
      {
        "key": "E",
        "name": "Cry For Help",
        "type": "Utility",
        "cooldown": "12s",
        "description": "Shriek loudly, forcing nearby enemies and NPCs to turn their camera perspective directly toward the host."
      },
      {
        "key": "R",
        "name": "Insult!",
        "type": "Attack",
        "cooldown": "10s",
        "damage": "Provocation / EX Gain",
        "description": "Gain 15% EX meter while insulting opponents, provoking nearby enemy NPCs and forcing enemy players to rush the host with a light attack."
      },
      {
        "key": "T",
        "name": "Taunt",
        "type": "Utility",
        "cooldown": "12s",
        "description": "Lower the host or target damage resistance by 15% for 5 seconds."
      },
      {
        "key": "Y",
        "name": "SCREAM!",
        "type": "Attack",
        "cooldown": "20s",
        "damage": "Stun & Deafen",
        "description": "Screams directly into the ear of the target or host, stunning them for the duration of the animation and deafening them for 10 seconds."
      },
      {
        "key": "V",
        "name": "Powerful Grip",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "cooldown": "14s",
        "damage": "True Spinal Damage",
        "description": "Violently squeezes the host spine, dealing true damage and stunning them for 1 second."
      }
    ],
    "abilityScaling": [
      "Ability increases Insult EX meter gain from 15% up to 25%.",
      "Ability extends SCREAM stun duration."
    ],
    "recommendedBuild": {
      "points": {
        "health": 160,
        "damage": 33,
        "ability": 107
      },
      "subAbility": "Jonathan Hamon",
      "synergyNotes": "High Health helps withstand Cheap Trick self-damage while Jonathan Hamon defense mitigates back-stab vulnerabilities."
    },
    "pros": [
      "Forces enemy players to look at your back, triggering instant defeat conditions in PvP",
      "Generates rapid EX meter via Insult!",
      "SCREAM provides a reliable point-blank stun and deafen",
      "Extremely chaotic and disruptive in team battles"
    ],
    "cons": [
      "Permanently active and cannot be unsummoned",
      "Host suffers defensive debuffs and increased NPC aggression",
      "Difficult to play in solo raids"
    ],
    "faqs": [
      {
        "q": "Can you unsummon Cheap Trick?",
        "a": "No, Cheap Trick cannot be unsummoned normally. You must use a Rokakaka fruit or have someone look at your back while you die to transfer it."
      },
      {
        "q": "What happens when an enemy looks at your back?",
        "a": "Viewing Cheap Trick on someone back rips off the host back, killing the host and transferring Cheap Trick to the viewer."
      }
    ],
    "verifiedDate": "2026-12-04"
  },
  {
    "slug": "dolly-dagger",
    "name": "Dolly Dagger",
    "canonicalUser": "Vittorio Cataldi",
    "jojoPart": "Part 5: Golden Wind (Purple Haze Feedback)",
    "rarity": "Exclusive",
    "tier": {
      "pvp": "A+",
      "raid": "A",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Unlocked via Ranked Mode ELO milestones (historically 1,850 ELO in 1v1 Ranked Arena, Level 60+). Following its November 30 rework test phase, Dolly Dagger completed rework updates and returned to Exclusive Stands in UPDATE 2 (Dec 5/6, 2026) with Xbox attack fixes and lethal shark tether fixes.",
    "lore": "Come on. Your Stand... and my Dolly Dagger... which one has the right to exist? Let's find out! Vittorio Cataldi fights with a blade bound to Dolly Dagger, passing 70% of incoming damage onto whoever is reflected inside the steel.",
    "image": "/images/stands/dolly-dagger.webp",
    "combatRole": "Speed / Hit-and-Run",
    "passives": [
      {
        "name": "Reflective Dagger",
        "description": "With Dolly Dagger equipped, landing your 5th M1 inflicts 3 seconds of Bleed. While the dagger is stuck in an opponent or planted into the ground, you fight with unarmed fists until retrieving it with Pull Free."
      },
      {
        "name": "Damage Redirection",
        "description": "While an enemy face is captured in the blade via Capture Reflection or Shed the Blame, 70% of all incoming damage suffered by Vittorio is instantly transferred to that enemy."
      },
      {
        "name": "Dec 24 SBR Counter & M1 Nerf",
        "description": "M1 damage reduced. Counter is no longer frame 1, no longer has 0 endlag, and counter cooldown is now always 25 seconds (previously 15s on miss, 40s on hit)."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Dagger Combo",
        "type": "Attack",
        "damage": "5-Hit Bleed Combo",
        "description": "With the dagger in hand, land your 5th M1 to inflict 3 seconds of Bleed. When unarmed, attacks become rapid fist strikes. [Dec 24 SBR Balance]: M1 damage was reduced."
      },
      {
        "key": "E",
        "name": "Swift Stabs",
        "type": "Attack",
        "cooldown": "9s",
        "damage": "Bleed & Knockdown",
        "description": "Stab twice in rapid succession. The second stab makes your opponent bleed and knocks them off their feet."
      },
      {
        "key": "R",
        "name": "Sinking Suspicion",
        "type": "Heavy",
        "cooldown": "12s",
        "damage": "Guardbreak Grab",
        "description": "Grab an opponent through their guard and drive Dolly Dagger into them. Press again up close to pull it free, knocking them down and inflicting severe bleed."
      },
      {
        "key": "T",
        "name": "Disregard",
        "type": "Attack",
        "cooldown": "13s",
        "damage": "Thrown Dagger / Headshot",
        "description": "Throw Dolly Dagger where aiming. Headshots deal massive bonus damage. A clean hit leaves the dagger stuck in the target. On a miss, it boomerangs back, cutting enemies in its path."
      },
      {
        "key": "Y",
        "name": "Steadier Than Hands",
        "type": "Utility",
        "cooldown": "25s (flat)",
        "description": "Drive Dolly Dagger into the ground below your right arm. While within 12 studs, incoming attack damage is returned to whoever dealt it (leaving attackers at least 1 HP). Press again within 45 studs to trigger Phantasmagoria Burst: a bright flash strikes and briefly blinds nearby enemies while the returning dagger slices everyone in its path. Enemies can kick the planted dagger loose before the flash. [Ranked Only / Experimental — Dec 11–12]: Reflection cooldown is increased in Ranked Mode (exact new second count not published). [Dec 24 SBR Balance]: Counter is no longer frame 1, no longer has 0 endlag, and counter cooldown is now a flat 25 seconds always (previously 15s on miss and 40s on hit).",
        "specialEffects": "12-stud melee reflect + Phantasmagoria Burst reactivation (45-stud blind & slash)"
      },
      {
        "key": "G",
        "name": "Capture Reflection",
        "type": "Utility",
        "cooldown": "5s",
        "description": "Hold G and aim at an enemy within 30 studs for 1.5 seconds. Their face stays reflected in the blade for 15 seconds, enabling Shed the Blame damage transfer."
      },
      {
        "key": "V",
        "name": "Shed the Blame",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "cooldown": "20s",
        "damage": "70% Damage Reflection",
        "description": "Capture a face first, then spend 2 EX bars. For 12 seconds, the reflected enemy suffers 70% of each combat hit meant for Vittorio. [Ranked Only / Experimental — Dec 11–12]: Reflection cooldown is increased in Ranked Mode (exact new second count not published). [Dec 24 SBR Balance]: Dolly Dagger M1 damage was reduced and its counter was changed to a flat 25s cooldown without frame-1 or 0-endlag properties."
      }
    ],
    "abilityScaling": [
      "Ability extends Steadier Than Hands reflection duration and Phantasmagoria Burst blind time.",
      "Strength increases Dagger Combo and Swift Stabs bleed ticks."
    ],
    "recommendedBuild": {
      "points": {
        "health": 160,
        "damage": 73,
        "ability": 67
      },
      "subAbility": "Vampire",
      "synergyNotes": "Vampire night regeneration and blood pool allow Vittorio to survive incoming blows while reflecting 70% of all damage directly back to opponents."
    },
    "pros": [
      "Devastating 70% damage reflection with Shed the Blame",
      "100% ground reflection zone with Steadier Than Hands",
      "Unblockable grab and dagger planting with Sinking Suspicion",
      "High-mobility ranged poke with boomerang Disregard throw"
    ],
    "cons": [
      "Requires reaching 1850 ELO in Ranked Mode Beta to unlock",
      "[Ranked Only / Experimental] Reflection cooldown increased inside Ranked Mode (Dec 11–12 test; exact seconds unpublished)",
      "Fighting unarmed while dagger is planted or embedded removes dagger skills",
      "Reflected damage cannot directly deliver the final finishing blow",
      "[Dec 24 SBR Balance] Reduced M1 damage; counter is no longer frame 1 or 0-endlag and uses a flat 25s cooldown."
    ],
    "faqs": [
      {
        "q": "Can you unlock Dolly Dagger in 1v1 Ranked in UPDATE 2?",
        "a": "Yes! After briefly entering the Rework queue on Nov 30, Dolly Dagger completed its rework and returned to the Exclusive Stands list in UPDATE 2 (Dec 5/6), which also expanded Ranked queue ELO range to 300, boosted ELO gains by ~40%, and halved ELO losses."
      },
      {
        "q": "Did Dolly Dagger's reflection cooldown change in Ranked?",
        "a": "Yes. Under the December 11–12 Ranked Only / Experimental patch, Dolly Dagger's reflection cooldown was increased in Ranked Mode. Official patch notes do not specify an exact second count yet."
      },
      {
        "q": "What is Phantasmagoria Burst on Dolly Dagger?",
        "a": "Added alongside the latest Dolly Dagger rework card: reactivating Steadier Than Hands within 45 studs triggers Phantasmagoria Burst, unleashing a blinding flash and calling the blade back through any opponent in its path (unless an enemy kicks the planted blade loose beforehand)."
      },
      {
        "q": "Does Capture Reflection + Shed the Blame (2 EX) kill opponents from reflect alone?",
        "a": "No—both Steadier Than Hands and Shed the Blame pass 70% of incoming combat hits to the captured target (leaving at least 1 HP), so you still need to land a dagger poke or Swift Stabs bleed to finish them off."
      },
      {
        "q": "How was Dolly Dagger changed in the SBR UPDATE (Dec 24, 2026)?",
        "a": "Official 12/24/26 patch notes reduced Dolly Dagger’s M1 damage, removed frame-1 activation and 0 endlag from its counter, and changed the counter cooldown to a flat 25 seconds always (down from 40s on hit, up from 15s on miss)."
      }
    ],
    "verifiedDate": "2026-12-26",
    "seoTitle": "Dolly Dagger Stand Out – Dec 24 Counter Nerf, 1,850 ELO & Build",
    "seoDescription": "Updated Dolly Dagger guide for Roblox STAND OUT (SBR UPDATE): Dec 24 counter nerf (no longer frame 1 / 0 endlag, flat 25s CD), lower M1 damage, 1,850 ELO unlock & build.",
    "showcaseImages": [
      {
        "src": "/images/stands/dolly-dagger-pose.webp",
        "alt": "Dolly Dagger Vittorio Cataldi Stand pose in Roblox STAND OUT",
        "title": "Dolly Dagger Pose",
        "caption": "1,850 Ranked ELO exclusive knife-bound Stand of Vittorio Cataldi.",
        "width": 320,
        "height": 442
      },
      {
        "src": "/images/stands/dolly-dagger-sinking-suspicion.webp",
        "alt": "Dolly Dagger Sinking Suspicion guardbreak stab in STAND OUT",
        "title": "Sinking Suspicion & Pull",
        "caption": "Guardbreaks and lodges the dagger inside opponents until you rip it free.",
        "width": 233,
        "height": 239
      },
      {
        "src": "/images/stands/dolly-dagger-steadier-than-hands.webp",
        "alt": "Dolly Dagger Steadier Than Hands planted dagger reflection zone in STAND OUT",
        "title": "Steadier Than Hands",
        "caption": "Drives the knife into the ground for a 12-stud damage-reflection zone & flash burst.",
        "width": 315,
        "height": 178
      },
      {
        "src": "/images/stands/dolly-dagger-shed-the-blame-reflect.webp",
        "alt": "Dolly Dagger Shed the Blame 70% damage reflection EX move in STAND OUT",
        "title": "Shed the Blame (2 EX)",
        "caption": "Passes 70% of incoming combat damage onto the captured reflection target for 12s.",
        "width": 425,
        "height": 252
      }
    ],
    "combatGuide": {
      "quickSummary": "Dolly Dagger thrives in 1v1 duels by landing Capture Reflection, popping Shed the Blame to pass 70% of incoming bursts back at the attacker, and cycling bleed-heavy unarmed/knife mixups.",
      "bestCombos": [
        {
          "name": "Reflection Trap Setup",
          "sequence": "Hold G (1.5s Capture Reflection) → Y (Steadier Than Hands) → Hold T + V (Shed the Blame)",
          "notes": "Forces opponents into a lose-lose trade: attacking you reflects 70% onto them and triggers planted blade reflection."
        },
        {
          "name": "Dagger Stick & Tear Bleed",
          "sequence": "M1 x4 → E (Sinking Suspicion GB) → Unarmed Pressure → E (Pull Free Knockdown)",
          "notes": "Leaves the knife embedded for massive bleed pressure and uses Pull Free to catch dashes."
        },
        {
          "name": "Phantasmagoria Flash Mixup",
          "sequence": "T (Swift Stabs) → Dash Q → Y (Plant Steadier) → Y (Phantasmagoria Burst Flash)",
          "notes": "Recalls the planted blade from up to 45 studs away for a blind flash and slicing return hitbox."
        }
      ],
      "pvpStrategy": "Dolly Dagger is tailor-made for high-ELO Ranked. Always manage your knife state carefully: when your dagger is stuck inside an opponent (Sinking Suspicion / Disregard), your knife-based specials lock out until Pull Free or automatic return—use Vampire mobility/sub-skills during unarmed gaps and aim Disregard at head height for extra headshot damage. Note [Ranked Only / Experimental — Dec 11–12]: reflection cooldown is longer in Ranked, so avoid wasting Steadier Than Hands / Shed the Blame carelessly.",
      "pveStrategy": "Because reflection leaves opponents at a minimum of 1 HP (cannot execute strictly through transferred ticks), finish Raid bosses and tough NPCs directly with Swift Stabs bleed and 5th-M1 slashes.",
      "howToCounter": [
        "Break line of sight or step outside 30 studs during the 1.5-second Capture Reflection gaze beam.",
        "Kick Dolly Dagger's planted knife out of the ground when Steadier Than Hands is placed before Phantasmagoria Burst detonates.",
        "Stall out Shed the Blame's 12-second reflection timer with dashes/blocking instead of dumping 5-EX ultimates into Vittorio."
      ],
      "recommendedItems": [
        "Vampire Mask / Sub-Ability (night regeneration sustains HP while Shed the Blame transfers 70% dmg)",
        "High-Health Accessory Sets (maximizes reflected damage trades)",
        "1,850 Ranked ELO Unlock (must play Lv60+ Ranked Arena)"
      ],
      "commonMistakes": [
        "Throwing Disregard blindly and accidentally locking your knife specials while far away from the target.",
        "Thinking Shed the Blame can kill an enemy outright—reflected hits always leave at least 1 HP and require a finishing blow.",
        "Standing outside Steadier Than Hands' 12-stud radius when trying to reflect incoming projectiles."
      ]
    }
  },
  {
    "slug": "cat-size",
    "name": "Cat Size",
    "canonicalUser": "Wild Cats",
    "jojoPart": "Part 9: The JOJOLands",
    "rarity": "Historical",
    "tier": {
      "pvp": "B",
      "raid": "C",
      "farming": "B"
    },
    "status": "Historical",
    "obtainMethod": "Historical Kit (Pre-rework reference). Temporarily removed from the active Arrow summon pool pending an official ability rework.",
    "lore": "Cat Size is an elusive feline Stand from Part 9: The JOJOLands. In STAND OUT, it previously served as a pre-rework arrow kit featuring pounce attacks and string-based crowd control traps.",
    "image": "/images/stands/cat-size.webp",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Feline Agility",
        "description": "Reduces fall damage by 50% and provides silent footsteps when crouched."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Cat Claw Pounce",
        "type": "Attack",
        "cooldown": "25s",
        "damage": "Combative Strike",
        "description": "Leap forward with razor claws, dealing rapid slashing damage on contact."
      },
      {
        "key": "E",
        "name": "String Entangle",
        "type": "Heavy",
        "cooldown": "30s",
        "damage": "Guardbreak Trap",
        "description": "Cast microscopic string wires across the terrain that snare passing targets, disabling movement for 2.5s."
      },
      {
        "key": "R",
        "name": "Camouflage Hiss",
        "type": "Utility",
        "cooldown": "20s",
        "damage": "Debuff / Blind",
        "description": "Emit a startling hiss that briefly blinds nearby opponents and grants a temporary burst of walk speed."
      }
    ],
    "abilityScaling": [
      "String Entangle snare duration scales up to 3.5s with Ability stat.",
      "Cat Claw Pounce slash damage scales with Physical Strength."
    ],
    "recommendedBuild": {
      "points": {
        "health": 100,
        "damage": 67,
        "ability": 133
      },
      "subAbility": "Jonathan Hamon",
      "synergyNotes": "Utilize string trap setups to guarantee heavy Hamon overdrives on immobilized targets."
    },
    "pros": [
      "Exceptional ambush potential with string traps",
      "Strong vertical mobility with pounce jumps",
      "Silent movement facilitates unexpected ganks"
    ],
    "cons": [
      "Removed from current arrow summon pools pending rework",
      "Lower baseline health pool compared to Pinnacle stands",
      "Ineffective in large multi-target Raid boss encounters"
    ],
    "faqs": [
      {
        "q": "Can Cat Size still be rolled from Mysterious Arrows?",
        "a": "No. Cat Size was officially removed from active summon banners and is currently classified as a historical pre-rework reference kit."
      },
      {
        "q": "When will Cat Size return to the game?",
        "a": "Developers have confirmed Cat Size is slated for a complete mechanical rework in a future post-Update 1 patch."
      }
    ],
    "verifiedDate": "2026-11-23"
  },
  {
    "slug": "john-rod",
    "name": "John Rod",
    "canonicalUser": "Cryptid Organism",
    "jojoPart": "Part 9: The JOJOLands",
    "rarity": "Historical",
    "tier": {
      "pvp": "A",
      "raid": "B",
      "farming": "B"
    },
    "status": "Historical",
    "obtainMethod": "Historical Kit (Pre-rework reference). Removed from active summon tables pending an official mechanics revamp.",
    "lore": "John Rod is an aerial atmospheric Stand inspired by cryptid rod phenomena. It previously featured airborne mode shifting and high-velocity flight charges before being archived for balance redesign.",
    "image": "/images/stands/john-rod.webp",
    "combatRole": "Speed / Hit-and-Run",
    "passives": [
      {
        "name": "Atmospheric Glide",
        "description": "Holding Space mid-air activates a high-speed thermal glide with reduced gravity."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Sky Piercing Rod",
        "type": "Attack",
        "cooldown": "22s",
        "damage": "Combative Strike",
        "description": "Hurl high-velocity biological rods that pierce straight through enemy guard frames."
      },
      {
        "key": "E",
        "name": "Sky Shift",
        "type": "Movement",
        "cooldown": "35s",
        "damage": "Reposition / Flight",
        "description": "Transform into high-altitude flight mode, evading ground hazards and re-engaging from above."
      },
      {
        "key": "R",
        "name": "Atmospheric Shock",
        "type": "Heavy",
        "cooldown": "28s",
        "damage": "Shockwave AoE",
        "description": "Divebomb into the earth, creating an atmospheric pressure wave that knocks back surrounding foes."
      }
    ],
    "abilityScaling": [
      "Atmospheric Shock divebomb radius and stun scale with Ability.",
      "Sky Piercing Rod projectile speed scales with Damage."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 87,
        "ability": 133
      },
      "subAbility": "Vampire",
      "synergyNotes": "Aerial flight allows daytime sunlight avoidance when paired with roof and cave navigation."
    },
    "pros": [
      "Top-tier vertical movement and escape routes",
      "Piercing projectiles bypass basic guard",
      "Strong hit-and-run harassment in open arenas"
    ],
    "cons": [
      "Currently unrollable in live arrow pools",
      "Long cooldown on flight transform",
      "Vulnerable to long-range projectile snipers while hovering"
    ],
    "faqs": [
      {
        "q": "How do I get John Rod right now?",
        "a": "John Rod is currently vaulted in the pre-rework archive and cannot be obtained through standard gameplay or arrows until its official revamp lands."
      }
    ],
    "verifiedDate": "2026-11-23"
  },
  {
    "slug": "tower-of-gray",
    "name": "Tower of Gray",
    "canonicalUser": "Gray Fly",
    "jojoPart": "Part 3: Stardust Crusaders",
    "rarity": "Rare",
    "tier": {
      "pvp": "A",
      "raid": "B",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Reworked and returned to the live Arrow Pool in UPDATE 1.5 (November 29, 2026) as a Rare Part 3 Stand. Rollable from Mysterious Arrows (~75% Rare tier) or Mysterious Arrow [Part 3] (~11.25% equal chance across the 8 non-Pinnacle Part 3 Stands). Excluded from Lucky and Bizarre Arrows.",
    "lore": "It is a Stand that enjoys massacres. Gray Fly's supersonic stag beetle strikes faster than the human eye can follow, tearing out tongues to feed amplified acid and high-speed pass attacks.",
    "image": "/images/stands/tower-of-gray.webp",
    "poseImage": "/images/stands/tower-of-gray-pose.webp",
    "combatRole": "Speed / Hit-and-Run",
    "passives": [
      {
        "name": "Ripped Tongues Resource (Up to 3 Held)",
        "description": "Every enemy stabbed by Tower Needle loses their tongue to Tower of Gray (holding up to 3 max). Each held tongue adds +15% reach to Tower Needle. Acid Spit and Gray Blitz burn 1 tongue on tap plus 1 extra every 0.5s held for massive AoE scaling, MASSACRE spends tongues for up to 4 passes, and Devour converts a tongue into 1 full EX Bar."
      },
      {
        "name": "Remote Beetle Piloting (Ctrl)",
        "description": "Press Ctrl to take direct control of Tower of Gray. While piloting, Gray Blitz slashes from the beetle's current remote position, and M1 beside your own body triggers Devour (0.5s CD) to eat a held tongue for instant +1 EX Bar."
      },
      {
        "name": "Dec 8–10 Pilot Drift & NPC Aggro Rules",
        "description": "Dec 8–10 hotfixes prevented Tower of Gray from drifting awkwardly in front of the user and updated NPC AI to prioritize the Stand User instead of chasing an overhead piloted Stand."
      }
    ],
    "moveset": [
      {
        "key": "Primary",
        "name": "Acid Spit",
        "type": "Attack",
        "cooldown": "26s",
        "damage": "11.25 direct (70% ABIL / 30% STR) + 0.75/0.5s puddle (100% ABIL)",
        "specialEffects": "Melts breakable walls; dissolves loose props/cars/corpses",
        "description": "Spit corrosive acid ahead leaving a wide puddle (burns 1-3 ripped tongues). Per UPDATE 2, Acid Spit can no longer be used to extend combos."
      },
      {
        "key": "Heavy / Hold",
        "name": "Tower Needle",
        "type": "Heavy",
        "cooldown": "20s",
        "damage": "16.5 damage (80% Strength / 20% Ability)",
        "specialEffects": "Steals tongue (up to 3) + applies Mute | Tap is Blockable; 1s Full Hold Breaks Guard",
        "description": "Charge in front of you and dart forward—holding for 1 second grants 4x reach and Guard Break. Carries hit targets along the needle before dropping them, inflicts Mute, and rips a tongue (+15% reach per held tongue up to +45%)."
      },
      {
        "key": "Area Control",
        "name": "Gray Blitz",
        "type": "Attack",
        "cooldown": "23s",
        "damage": "60% Ability / 40% Strength",
        "specialEffects": "User retains full combat/sub-ability action while beetle slashes",
        "description": "Send Tower of Gray above your cursor (or slash directly from its piloted position) while your character remains free to attack and cast sub-abilities. Burns 1 tongue + 1 per 0.5s held, widening the slash radius by +50% per tongue spent."
      },
      {
        "key": "Finisher",
        "name": "MASSACRE",
        "type": "Attack",
        "cooldown": "22s",
        "damage": "7.5 per pass (60% Strength / 40% Ability; reduced repeat damage)",
        "specialEffects": "Targets lowest-HP nearby foe + Mutes + Up to 4 Passes via tongues",
        "description": "Flashes red before darting through the lowest-HP enemy nearby for 7.5 damage, knockback, and Mute. Each held ripped tongue triggers an extra pass (up to 4 total), rotating targets when multiple foes are in range while you fight freely."
      },
      {
        "key": "Ctrl + M1",
        "name": "Devour",
        "type": "Utility",
        "cooldown": "0.5s",
        "specialEffects": "Converts 1 Ripped Tongue -> +1 EX Bar",
        "description": "Pilot Tower of Gray right beside your character and press M1 to consume one stored Ripped Tongue, instantly granting 1 full EX Bar on a 0.5s cooldown."
      },
      {
        "key": "EX [1 Bar+]",
        "name": "Gray Fly",
        "type": "Awakening / EX",
        "exCost": "1 Bar + 10%/s drain",
        "cooldown": "0.5s",
        "specialEffects": "Up to 10s aerial flight while riding Tower of Gray",
        "description": "Take off riding your Stand for up to 10 seconds of true aerial flight. Costs 1 EX Bar on takeoff and drains 10% of your EX gauge per second until released or empty."
      }
    ],
    "abilityScaling": [
      "Tower Needle: 16.5 base damage scaling 80% Strength / 20% Ability (+15% reach per held Ripped Tongue; 4x reach & Guard Break at 1s full hold).",
      "Acid Spit: 11.25 direct impact scales 70% Ability / 30% Strength; 0.75 per 0.5s puddle tick scales 100% Ability.",
      "Gray Blitz: Scales 60% Ability / 40% Strength (+50% slash AoE per burned tongue).",
      "MASSACRE: 7.5 per pass scales 60% Strength / 40% Ability (repeat passes on the same enemy deal reduced damage)."
    ],
    "recommendedBuild": {
      "points": {
        "health": 100,
        "damage": 100,
        "ability": 100
      },
      "subAbility": "Jonathan / Zeppeli Hamon or Pluck",
      "synergyNotes": "Because Tower Needle (80% STR) and MASSACRE (60% STR) lean Strength while Acid Spit (70–100% ABIL) and Gray Blitz (60% ABIL) lean Ability, a balanced 100/100/100 Lv100 spread lets every tongue spend hit cleanly while Hamon/Pluck sub-abilities overlap during Gray Blitz & MASSACRE."
    },
    "pros": [
      "Unique Ripped Tongues economy fuels either massive +50%/+150% AoE clears, 4-pass MASSACRE executes, or instant +1 EX via Devour",
      "Independent autonomy during Gray Blitz and MASSACRE allows simultaneous Stand + Sub-Ability/M1 pressure",
      "1-second charged Tower Needle reaches 4x farther and breaks guard while inflicting Mute",
      "Gray Fly provides 10-second controllable air traversal and Acid Spit melts destructible raid walls"
    ],
    "cons": [
      "Reliant on landing Tower Needle to build tongues before Acid Spit, Gray Blitz, and MASSACRE peak",
      "Base cooldowns across Acid Spit (26s), Gray Blitz (23s), MASSACRE (22s), and Needle (20s) punish sloppy whiffs",
      "MASSACRE flashes a clear red telegraph before every pass, giving experienced duelists time to block or dash"
    ],
    "faqs": [
      {
        "q": "Is Tower of Gray back in Stand Arrows in UPDATE 1.5?",
        "a": "Yes! After spending months archived for a full overhaul, Tower of Gray officially returned to active Mysterious Arrows and Mysterious Arrow [Part 3] (~11.25% Part 3 roll rate) as a Rare Stand on November 29, 2026."
      },
      {
        "q": "How do you earn extra EX Bars with Tower of Gray's Ripped Tongues?",
        "a": "Land Tower Needle to steal up to 3 tongues, press Ctrl to pilot Tower of Gray next to your own avatar, and press M1 (Devour, 0.5s CD) to eat a tongue for an immediate +1 EX Bar—perfect for fueling Gray Fly flights or Universal Evasives."
      },
      {
        "q": "What does Mute from Tower Needle and MASSACRE do?",
        "a": "Both Tower Needle stabs and MASSACRE passes inflict Mute on targets while ripping tongues (on Needle), disrupting enemy counterplay while you stack sub-ability or M1 extensions alongside autonomous beetle passes."
      }
    ],
    "verifiedDate": "2026-12-10",
    "seoTitle": "Tower of Gray Stand Out – Reworked Moveset, Ripped Tongues & Build",
    "seoDescription": "Complete reworked Tower of Gray guide for Roblox STAND OUT UPDATE 1.5: Ripped Tongues passive, Tower Needle (4x GB), Acid Spit fan, MASSACRE 4-pass finisher, Devour EX & Gray Fly.",
    "showcaseImages": [
      {
        "src": "/images/stands/tower-of-gray-pose.webp",
        "alt": "Gray Fly Tower of Gray reworked pose in Roblox STAND OUT",
        "title": "Tower of Gray Rework (Rare)",
        "caption": "Overhauled in UPDATE 1.5 around the 3-stack Ripped Tongues combat resource.",
        "width": 270,
        "height": 370
      },
      {
        "src": "/images/stands/tower-of-gray-needle.webp",
        "alt": "Tower of Gray charged Tower Needle stab stealing tongues in STAND OUT",
        "title": "Tower Needle (20s CD)",
        "caption": "Hold 1s for 4x reach and Guard Break, Muting targets and ripping up to 3 tongues.",
        "width": 247,
        "height": 226
      },
      {
        "src": "/images/stands/tower-of-gray-acid-spit.webp",
        "alt": "Tower of Gray Acid Spit wall melt and fan globs in STAND OUT",
        "title": "Acid Spit & Gray Blitz",
        "caption": "Burn up to 3 tongues while holding to split spit into 4 globs or expand Gray Blitz AoE +150%.",
        "width": 269,
        "height": 207
      },
      {
        "src": "/images/stands/tower-of-gray-massacre.webp",
        "alt": "Tower of Gray MASSACRE multi-pass autonomous strike in STAND OUT",
        "title": "MASSACRE & Gray Fly (1 EX)",
        "caption": "Spend tongues for up to 4 low-HP hunter passes or Devour tongues to fly with Gray Fly.",
        "width": 294,
        "height": 218
      }
    ],
    "combatGuide": {
      "quickSummary": "Your opening priority in every fight is landing Tower Needle (hold 1s for 4x reach + Guard Break) to rip a tongue, then spending stacks to charge Acid Spit/Gray Blitz AoE, stack Mutes via MASSACRE, or Devour adjacent tongues for free EX Bars.",
      "bestCombos": [
        {
          "name": "Tongue-Steal Setup",
          "sequence": "M1 x3 -> Charged Tower Needle (1s Hold) -> Acid Spit (Tap) -> Sub-Ability Rush",
          "notes": "1s Needle breaks blocking opponents, steals a tongue, and immediately drops a burned-tongue puddle underneath them."
        },
        {
          "name": "Autonomous Pincer Pressure",
          "sequence": "Cast Gray Blitz -> MASSACRE -> Follow with Pluck/Hamon M1s",
          "notes": "Both Gray Blitz and MASSACRE attack independently while your avatar pressures with sub-abilities."
        },
        {
          "name": "Emergency EX Battery",
          "sequence": "Tower Needle stab -> Ctrl Pilot beside avatar -> M1 Devour -> Gray Fly / Evasive",
          "notes": "Turns stored tongues into instant EX gauge on a 0.5s Devour cooldown."
        }
      ],
      "pvpStrategy": "Play hit-and-run around walls and spacing: hold Tower Needle around corners for surprise 4x-reach Guard Breaks, melt blocking terrain in destructible stages with Acid Spit, and eat spare tongues mid-reset so you always have 1 EX for Gray Fly retreats or Universal Evasive protection.",
      "pveStrategy": "In Nijimura House Raid and open mobs, steal 3 tongues from weaker spawns first, then hold Acid Spit into a 4-glob fan or multi-pass MASSACRE to clear wave rooms while keeping Acid puddles ticking across props and chokepoints.",
      "howToCounter": [
        "Watch Tower of Gray flashing red before every MASSACRE pass and time dashes or blocks cleanly.",
        "Bait out the 1s hold on Tower Needle—at 20s CD without tongues, Tower of Gray's AoE shrinks dramatically.",
        "Keep moving out of single Acid Spit puddles; non-overlapping direct globs hurt, while multiple puddles don't stack."
      ],
      "recommendedItems": [
        "Mysterious Arrow [Part 3]",
        "Crumpled Tinfoil Hat (Accessory)",
        "Vampire / Hamon Sub-Ability",
        "Steel / Craft Materials"
      ],
      "commonMistakes": [
        "Spending Gray Blitz and Acid Spit before landing Tower Needle to secure Ripped Tongues.",
        "Expecting overlapping Acid Spit puddles to stack DoT damage on stationary targets (they do not stack).",
        "Forgetting Devour exists—Ctrl + M1 beside yourself turns extra tongues directly into free EX Bars."
      ]
    }
  },
  {
    "slug": "west-end-girl",
    "name": "West End Girl",
    "canonicalUser": "Unknown Syndicate",
    "jojoPart": "Part 9: The JOJOLands",
    "rarity": "Historical",
    "tier": {
      "pvp": "A",
      "raid": "B",
      "farming": "B"
    },
    "status": "Historical",
    "obtainMethod": "Historical Kit (Pre-rework reference). Removed from active summon tables pending developer redesign.",
    "lore": "West End Girl is an environmental spatial Stand that creates physical voids and gap traps for movement and ambush tactics. Archived as a historical reference pending full gameplay polish.",
    "image": "/images/stands/west-end-girl.webp",
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Void Sense",
        "description": "Detects enemies moving near created gaps and displays a proximity alert on your screen."
      }
    ],
    "moveset": [
      {
        "key": "LMB",
        "name": "Gap Trap",
        "type": "Utility",
        "cooldown": "24s",
        "damage": "Entrapment",
        "description": "Open a dimensional gap in the surface that pulls in enemies and prevents sprinting."
      },
      {
        "key": "E",
        "name": "Spatial Traverse",
        "type": "Movement",
        "cooldown": "32s",
        "damage": "Teleportation",
        "description": "Step into an open gap to instantly emerge at a linked location up to 40 studs away."
      },
      {
        "key": "R",
        "name": "Void Collapse",
        "type": "Heavy",
        "cooldown": "35s",
        "damage": "Heavy Implosion",
        "description": "Forcefully slam all open gaps shut, crushing enemies trapped inside with immense spatial pressure."
      }
    ],
    "abilityScaling": [
      "Void Collapse implosion damage scales directly with Ability.",
      "Gap Trap snare duration increases with higher Ability points."
    ],
    "recommendedBuild": {
      "points": {
        "health": 93,
        "damage": 73,
        "ability": 134
      },
      "subAbility": "Jonathan Hamon",
      "synergyNotes": "Position gap traps to funnel enemies directly into charged Sunlight Yellow Overdrives."
    },
    "pros": [
      "Superior territory control and positional denial",
      "Fast instant-traverse between linked spatial gaps",
      "High burst damage upon collapsing multiple traps"
    ],
    "cons": [
      "Currently vaulted as a historical pre-rework entry",
      "Requires high setup time in fast-paced 1v1 arenas",
      "Gaps are visible to attentive opponents who can sidestep them"
    ],
    "faqs": [
      {
        "q": "Is West End Girl rollable with Bizarre Arrows?",
        "a": "No. Like Cat Size and Tower of Gray, West End Girl is archived in the pre-rework historical category and cannot be rolled."
      }
    ],
    "verifiedDate": "2026-11-23"
  },
  {
    "slug": "tusk",
    "name": "Tusk",
    "canonicalUser": "Johnny Joestar",
    "jojoPart": "Part 7: Steel Ball Run",
    "rarity": "Pinnacle",
    "tier": {
      "pvp": "Z",
      "raid": "S+",
      "farming": "S"
    },
    "status": "Playable",
    "obtainMethod": "Added in the SBR UPDATE (Update 3, Dec 24, 2026). Rolled via Corpse Parts used in main-game—official Trello Corpse Part card confirms a 10% combined chance for Pinnacle Stands Tusk or D4C (Corpse Parts: win SBR, Santa Hubert presents, packs, 3,500 SBR Bucks at Lucy Steel, or 1x free via code STEELBLOCKRUN). Acts 2–4 are quest-locked through Gyro Zeppeli in San Diego.",
    "lore": "Movere crus. Tusk is the Stand of Johnny Joestar. In its first act, it gives Johnny the ability to spin his nails and fire them like bullets, regrowing them soon after. Complete Gyro Zeppeli’s quests across the Steel Block Run to unlock Acts 2, 3, and the Infinite Spin power of Act 4.",
    "image": "/images/stands/tusk.webp",
    "poseImage": "/images/stands/tusk-act-4.webp",
    "seoTitle": "Tusk Act 1–4 Stand Out – Moveset, Gyro Questline & Build | Stand Out Wiki",
    "seoDescription": "Complete Tusk (Acts 1–4, Pinnacle) guide in Roblox STAND OUT SBR UPDATE: Wheelchair & Nail mechanics, full official Trello moveset, Infinite Spin, Dimension Breaker & Gyro Zeppeli evolution quests.",
    "showcaseImages": [
      {
        "src": "/images/stands/tusk-act-1.webp",
        "alt": "Tusk Act 1 pose in Roblox STAND OUT",
        "title": "Tusk Act 1",
        "caption": "Starting Act: spinning nail shots, Nail Glide, and Nail Fissure (3 EX).",
        "width": 597,
        "height": 487
      },
      {
        "src": "/images/stands/tusk-act-2.webp",
        "alt": "Tusk Act 2 pose in Roblox STAND OUT",
        "title": "Tusk Act 2",
        "caption": "Unlocks Golden Rectangle charge shots, sliding Wormholes, Nail Slicers & Nail Barrage.",
        "width": 600,
        "height": 556
      },
      {
        "src": "/images/stands/tusk-act-3.webp",
        "alt": "Tusk Act 3 pose in Roblox STAND OUT",
        "title": "Tusk Act 3",
        "caption": "Adds Wormhole Ambush, Wormhole Arm, Wormhole Travel & Slow Dancer horse awakening.",
        "width": 639,
        "height": 462
      },
      {
        "src": "/images/stands/tusk-act-4.webp",
        "alt": "Tusk Act 4 pose in Roblox STAND OUT",
        "title": "Tusk Act 4",
        "caption": "60s awakened form ignoring damage resistance, piercing Love Train & moving in Time Stop.",
        "width": 720,
        "height": 510
      }
    ],
    "combatRole": "Zoner",
    "passives": [
      {
        "name": "Wheelchair (Paraplegia)",
        "description": "You start each life unable to walk (low jump, no crouch/swim). Use the wheelchair item from your inventory (no skills while seated) or fight on horseback. Recover by letting a healing Stand restore half your max HP in one life or filling blood to 100+ as a Vampire. After recovery, each unblocked gunshot has a 5% chance to re-inflict Paraplegia (shotgun counts once). You can walk freely while the Act 4 timer is active."
      },
      {
        "name": "Fingernails Resource",
        "description": "Check the bar under Nail Shot for remaining nails (up to 5). After 1.9s without spending a nail, one regrows; the rest regrow every 1.3 seconds. Switching Acts does not reset the timer."
      },
      {
        "name": "Act Change & Gyro Questline",
        "description": "Switch between Tusk Acts 1–4. To use Acts 2, 3, and 4 in the main game, complete Gyro Zeppeli’s respective Steel Block Run questlines in San Diego."
      },
      {
        "name": "Act 4 Awakening (60s)",
        "description": "With Act 3 equipped and your horse at maximum momentum (golden rectangles), awaken Act 4 for 60 seconds (walk freely with any Act during the timer). Act 4 ignores damage resistance and can pilot-move inside Time Stop for 2s (3s at 301 Ability)."
      }
    ],
    "moveset": [
      {
        "key": "LMB / Skill",
        "name": "Nail Shot (Act 1)",
        "type": "Attack",
        "damage": "Spinning Nails (up to 5 spread)",
        "description": "Raise your arm and fire spinning nails with light attack. Hold to shoot up to 5 nails in a spread (longer hold fires more nails). Tap again to lower your arm."
      },
      {
        "key": "LMB / Skill",
        "name": "Nail Shot / Golden Rectangle (Acts 2 & 3)",
        "type": "Attack",
        "blockable": false,
        "description": "Hold up to 10s to charge the Golden Rectangle—goes through block and breaks through walls. Nails mark targets for 4s (5s re-shoot delay). Missed nails hitting surfaces become sliding wormholes (5s duration, 3 hits, damage bypasses block, chase marked foes)."
      },
      {
        "key": "Skill",
        "name": "Nail Sever",
        "type": "Heavy",
        "blockable": false,
        "specialEffects": "Superarmor, Bleed, Leg-break chance",
        "description": "Spend 1 nail on a heavy block-breaking slash with superarmor. Launches enemies away, inflicts bleed, and may break a leg."
      },
      {
        "key": "Skill",
        "name": "Nail Slicers (Act 2)",
        "type": "Attack",
        "description": "Slash eight times in front of you (usable even at 0 nails). The final hit marks your opponent for 4 seconds."
      },
      {
        "key": "Skill",
        "name": "Nail Ripple",
        "type": "Attack",
        "blockable": false,
        "parriable": true,
        "range": "40 studs",
        "specialEffects": "3s Bleed, Airborne Knockup",
        "description": "Slam the ground to send three ripples in a fan (0 nail cost). Bypasses block (perfect blockable), knocks enemies airborne, and inflicts 3s of bleed."
      },
      {
        "key": "Skill",
        "name": "Nail Barrage (Act 2)",
        "type": "Barrage",
        "blockable": true,
        "description": "Rapidly fire all remaining nails. Blockable and does not create wormholes."
      },
      {
        "key": "Skill",
        "name": "Nail Glide (Acts 1 & 2)",
        "type": "Movement",
        "description": "Glide across the ground (requires 1+ nail). Fire Nail Shot while gliding and cross wormholes for a speed boost."
      },
      {
        "key": "Skill",
        "name": "Wormhole Ambush (Act 3 / 1 EX in Act 4)",
        "type": "Movement",
        "specialEffects": "5s Bleed, 5% limb-loss chance",
        "description": "Open a wormhole underfoot and emerge where aimed (hold to preview). One enemy caught at the entrance travels with you for heavy damage, 5s bleed, and a 5% limb-loss chance (costs 1 nail)."
      },
      {
        "key": "Skill",
        "name": "Wormhole Arm (Act 3)",
        "type": "Utility",
        "description": "Send your arm through a wormhole for up to 6 seconds to shoot from afar, punch an enemy directly 3 times, or shoot yourself to teleport to the arm. Enemies can hit the arm to hurt and recall you."
      },
      {
        "key": "Skill",
        "name": "Wormhole Travel (Act 3)",
        "type": "Movement",
        "range": "60 studs vertical climb",
        "description": "Spend 1 nail to sink into a wormhole and move safely for up to 5 seconds. Climb walls up to 60 studs, shred enemies standing on the hole, and pull loose objects or corpses."
      },
      {
        "key": "LMB (Act 4)",
        "name": "Nail Shot (Act 4)",
        "type": "Attack",
        "damage": "15 base damage per nail",
        "blockable": false,
        "description": "Fire Golden Rectangle nails instantly without charging. Each nail deals 15 base damage, travels 35% faster, and bypasses block. Pilot Tusk to fire from the Stand’s own hand."
      },
      {
        "key": "Skill (Act 4)",
        "name": "ORA Barrage",
        "type": "Barrage",
        "range": "60 studs",
        "blockable": true,
        "description": "Send Tusk after a target within 60 studs for a rapid barrage ending in a launching uppercut. You stay free to move and fight."
      },
      {
        "key": "Skill (Act 4)",
        "name": "Dimension Breaker",
        "type": "Attack",
        "range": "35 studs",
        "blockable": false,
        "parriable": true,
        "specialEffects": "Ends Love Train, Time Erase & Turtle room",
        "description": "Drop into a wormhole behind an enemy within 35 studs, spinning them for 2.5s (1.25s if turned and blocked; stoppable with Perfect Block). Tears straight through Love Train, counters, dodges, Fixation, King Crimson’s TE double, Mr. President’s turtle, and open Ghost Room doors."
      },
      {
        "key": "Skill (Act 4)",
        "name": "Infinite Spin",
        "type": "Attack",
        "blockable": false,
        "parriable": true,
        "specialEffects": "30s DoT, Executes <8% HP",
        "description": "Grab and inflict Infinite Spin for 30 seconds (escalating damage over time; executes anyone below 8% HP). Uncleanseable, though Spin Rejuvenation cuts 10s off the duration."
      },
      {
        "key": "EX",
        "name": "Herbal Tea",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "description": "Regrow all 5 nails and heal 15 HP over 8 seconds, doubling nail regrowth speed for 6 seconds. Interrupted if taking 5% max HP damage."
      },
      {
        "key": "EX",
        "name": "Slow Dancer & Equine Memory",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "description": "Whistle for your Slot 1 SBR horse Slow Dancer to build golden-rectangle momentum for Act 4. Equine Memory (second EX slot) lets your horse auto-gallop to a pinned map location."
      },
      {
        "key": "EX",
        "name": "Nail Fissure (Act 1)",
        "type": "Awakening / EX",
        "exCost": "3 Bars",
        "range": "120 studs",
        "blockable": false,
        "description": "Slam the floor to tear a massive block-breaking ripple 120 studs ahead, launching enemies and inflicting 5s bleed."
      },
      {
        "key": "EX",
        "name": "Wormhole Bullets (Act 3)",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "description": "Requires 2 nails. Fire a nail beside an enemy to open a wormhole; tap for auto-tracking second shot or hold to aim manually."
      },
      {
        "key": "EX",
        "name": "Nail of Destiny (Act 4)",
        "type": "Awakening / EX",
        "exCost": "4 Bars",
        "range": "100 studs",
        "blockable": false,
        "description": "Hold to rise up to 15 studs and fire a block-ignoring golden nail up to 100 studs (drills breakable walls/props). On hit, Tusk triggers a full aerial beatdown slamming the opponent to the ground."
      }
    ],
    "abilityScaling": [
      "Time Stop movement in Act 4 pilot increases from 2 seconds to 3 seconds at 301 Ability (official Trello).",
      "Exact per-skill damage ratios beyond Nail Shot Act 4 (15 base damage) are not yet published on the official Trello card."
    ],
    "recommendedBuild": {
      "points": {
        "health": 100,
        "damage": 80,
        "ability": 120
      },
      "subAbility": "Spin (Gyro Zeppeli)",
      "synergyNotes": "Pair Tusk with Spin for thematic Steel Ball Run synergy and Spin Rejuvenation/infusion pressure. Balance Health and Ability to sustain Act 4 Time Stop movement windows."
    },
    "pros": [
      "Four evolving Acts with unmatched versatility from Act 1 zoning to Act 4 boss execution",
      "Dimension Breaker directly hard-counters Love Train, Time Erase, and turtle/room camping",
      "Infinite Spin executes below 8% HP and ignores standard cleansing",
      "Act 4 ignores damage resistance and can pilot-move briefly inside Time Stop"
    ],
    "cons": [
      "Starts every life paraplegic until healed by a Stand (50% max HP) or Vampire blood (100+)",
      "Acts 2, 3, and 4 require completing Gyro Zeppeli’s Steel Block Run questline",
      "Act 4 lasts 60 seconds and requires Slow Dancer max momentum to activate"
    ],
    "faqs": [
      {
        "q": "How do you evolve Tusk from Act 1 to Act 4 in Stand Out?",
        "a": "Talk to Gyro Zeppeli in San Diego (Steel Block Run hub). Act 1 starts with defeating Andre, Benjamin, and L.A. Boom Boom; Act 2 requires merging a Corpse Part, surviving 5 min in SBR, dealing 15 damage with wormhole holes, and tracing 5 golden shapes; Act 3 requires riding with a Corpse Part until someone speaks and shooting your feet; Act 4 requires defeating Funny Valentine in New York (final SBR stage)."
      },
      {
        "q": "Does Tusk Act 4 bypass D4C Love Train?",
        "a": "Yes! According to the official Trello, Dimension Breaker tears straight through Love Train (ending it), ignores counters, dodges, and Fixation, and can also eject players from Mr. President’s turtle."
      },
      {
        "q": "How do you stop Infinite Spin?",
        "a": "Standard cleansing does not remove Infinite Spin. Only Spin Rejuvenation reduces its 30-second timer by 10 seconds."
      }
    ],
    "verifiedDate": "2026-12-27"
  },
  {
    "slug": "d4c",
    "name": "D4C",
    "canonicalUser": "Funny Valentine",
    "jojoPart": "Part 7: Steel Ball Run",
    "rarity": "Pinnacle",
    "tier": {
      "pvp": "Z",
      "raid": "S",
      "farming": "A+"
    },
    "status": "Playable",
    "obtainMethod": "Released live in the SBR UPDATE (Update 3, Dec 24, 2026) under Stands (Arrow) with Pinnacle / Part 7 / PHYSICAL / SPACE labels. Rolled via Corpse Parts (official Trello confirms a 10% chance to awaken Pinnacle Stands Tusk or D4C; Corpse Parts cost 3,500 SBR Bucks from Lucy Steel, drop from winning SBR, Santa Hubert presents, packs, or free code STEELBLOCKRUN). To unlock the 3rd EX skill LOVE TRAIN!, trade Corpse Parts (2 each) at Lucy Steel for all 13 Saint’s Corpse accessories.",
    "lore": "The Stand of Funny Valentine. Caught between his flag and the ground, Valentine can slip into a parallel world and bring people or objects back with him. There are countless Valentines, but only one Dirty Deeds Done Dirt Cheap.",
    "image": "/images/stands/d4c.webp",
    "seoTitle": "D4C Stand Out – Full Moveset, Love Train (5 EX) & 13 Saint’s Corpse | Stand Out Wiki",
    "seoDescription": "Complete official Dec 27 Trello guide for D4C (Pinnacle, Part 7) in Roblox STAND OUT: Parallel Worlds, Self & Enemy Clones, Barrage (44 hits), Quick Draw, Flag Grab, Love Train 172.8-stud sheet & Lucy Steel unlock.",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Parallel Worlds",
        "description": "Dimension Dive and Flag Grab drop you into an empty copy of the street; only people who came with you can touch you there. Deal +10% damage, take -10% damage, and earn +20% EX faster (posing gives no EX). Ends when someone dies or gets >360 studs away. Love Train ends when crossing over; Tusk Act 4 can pull you out of a dive."
      },
      {
        "name": "Self Clones (Clone Mode: Self)",
        "description": "Summoned via Clone Summon: targets whoever hits you (or aimed foe), carries your revolver for Quick Draw (~50% headshots), and emotes with you out of combat. Has 25 HP / 40s duration (scales to 35 HP / 80s at 266 Ability). Holds back last M1/M2 during your combo."
      },
      {
        "name": "Enemy Clones (Clone Mode: Enemy)",
        "description": "Copy an aimed enemy within 80 studs. Follows you until the target comes within 24 studs, then lunges and explodes (12 base damage, scales with Strength, perfect blockable). Leaves after 40–80s (with Ability) if no opening."
      },
      {
        "name": "Clone Mode Toggle",
        "description": "Switch between copying yourself (default on every life) or copying an aimed enemy."
      }
    ],
    "moveset": [
      {
        "key": "E",
        "name": "Barrage",
        "type": "Barrage",
        "damage": "44 punches (~Star Platinum dmg) | 80% Str / 20% Abil",
        "blockable": true,
        "parriable": true,
        "description": "Throws 44 punches in just under 3 seconds. Final hit breaks guard (only Perfect Block stops it). Only move usable while piloting D4C."
      },
      {
        "key": "Skill",
        "name": "Quick Draw",
        "type": "Attack",
        "damage": "8 base / 12 headshot | 80% Str / 20% Abil",
        "range": "120 studs",
        "specialEffects": "0.85s unblocked stun, half walkspeed while aiming",
        "description": "Draw your revolver and fire one shot up to 120 studs. Tap to shoot instantly or hold up to 4 seconds to aim (no jumping while aiming)."
      },
      {
        "key": "Skill [3]",
        "name": "Clone Summon",
        "type": "Utility",
        "range": "80 studs (Enemy clone)",
        "description": "Summon a Self Clone or Enemy Clone (up to 2 clones active at once, any mix). Takes ~2.5s before moving. Clones follow you into Dimension Dive / Flag Grab and remain out when D4C is stowed."
      },
      {
        "key": "Skill",
        "name": "Dimension Dive",
        "type": "Movement",
        "description": "Wrap yourself in the flag and enter a parallel world for 10s (0.75s startup, interruptible; anyone touching you comes along). Tap again to return early. Hold to peek into the normal world—head hits deal 3x damage!"
      },
      {
        "key": "EX",
        "name": "Parallel Assault",
        "type": "Counter",
        "exCost": "2 Bars",
        "range": "18 studs",
        "damage": "28 base | 80% Str / 20% Abil",
        "description": "0.6s counter window (catches piloted Stands; ranged shots still hit). Drags attacker down, spawns two doubles to beat them, then launches. Invincible during attack; steps out at 1 of 3 random spots with 0.35s endlag."
      },
      {
        "key": "EX",
        "name": "Flag Grab",
        "type": "Attack",
        "exCost": "2 Bars",
        "range": "13 studs",
        "damage": "5 base | 80% Str / 20% Abil",
        "blockable": false,
        "parriable": true,
        "description": "Throw the flag over an enemy up to 13 studs, pulling them into a 10s parallel world duel (up to 30 studs apart, no outside interference). Goes through guard (Perfect Block or dodge to stop). Hold to peek, tap to exit early."
      },
      {
        "key": "EX (3rd / Quest)",
        "name": "LOVE TRAIN! (Unlock via Lucy Steel — All 13 Saint’s Corpse)",
        "type": "Awakening / EX",
        "exCost": "5 Bars",
        "range": "100-stud redirect / 172.8-stud sheet",
        "damage": "20 direct cut / 6 bounce (every 0.8s)",
        "description": "30s golden light barrier (1.2s startup, interruptible). Incoming attacks redirect 50% to attacker / 50% to random player or NPC within 100 studs (never party/clones). Must step out to attack; stowing D4C ends it. Recast to deploy a 172.8-stud bendable (1.4x once), rideable sheet for 30s that reflects attacks & blocks projectiles (Perfect Block stops sheet). Golden Spin / Tusk Act 4 bypasses both light & sheet!"
      }
    ],
    "abilityScaling": [
      "Barrage, Quick Draw, Parallel Assault & Flag Grab all scale 80% Strength / 20% Ability.",
      "Self Clones scale from 25 HP / 40s duration up to 35 HP / 80s duration at 266 Ability.",
      "Enemy Clones wait 40–80s (with Ability) and deal 12 base explosion damage scaling with Strength."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 120,
        "ability": 100
      },
      "subAbility": "Spin or Hamon (Flexible)",
      "synergyNotes": "Strength maximizes D4C’s 80/20 moveset (Barrage, Quick Draw, Parallel Assault, Flag Grab & Enemy Clone blasts), while Ability pushes clone HP/lifetime toward 35 HP / 80s."
    },
    "pros": [
      "Full Parallel World 1v1 isolation (+10% DMG, -10% taken, +20% EX gain)",
      "Autonomous Self & Enemy Clones (up to 2 active simultaneously)",
      "Love Train! (5 EX) redirects hits, statuses, knockback & stuns plus deploys a 172.8-stud rideable barrier sheet",
      "Parallel Assault (2 EX) invincible counter dealing 28 base damage"
    ],
    "cons": [
      "Love Train! requires buying/collecting all 13 Saint’s Corpse accessories via Lucy Steel (2 Corpse Parts each)",
      "Golden Spin & Tusk Act 4 explicitly bypass Love Train light and barrier sheet",
      "Peeking during Dimension Dive exposes your head to 3x damage"
    ],
    "faqs": [
      {
        "q": "How do you unlock D4C’s Love Train! (3rd EX move)?",
        "a": "Official Trello (Lucy Steel card): Spend 2 Corpse Parts per accessory at Lucy Steel in the SBR hub to collect all 13 Saint’s Corpse accessories. Having all 13 unlocks D4C’s hidden Love Train! 5-EX ability."
      },
      {
        "q": "What is the chance of rolling D4C or Tusk from a Corpse Part?",
        "a": "Per the official Trello Corpse Part card (Dec 26, 2026): using a Corpse Part in the main game gives a 10% combined chance to awaken the Pinnacle Stands Tusk or D4C."
      },
      {
        "q": "What counters Love Train?",
        "a": "Golden Spin—including Tusk Act 4—goes straight through Love Train’s light barrier and dimensional sheet, and can pull D4C out of a Dimension Dive."
      }
    ],
    "verifiedDate": "2026-12-27",
    "showcaseImages": [
      {
        "src": "/images/stands/d4c.webp",
        "alt": "D4C Dirty Deeds Done Dirt Cheap pose in Roblox STAND OUT",
        "title": "D4C Pose (Pinnacle)",
        "caption": "Official Trello pose for D4C — Pinnacle / Part 7 / PHYSICAL / SPACE.",
        "width": 564,
        "height": 574
      },
      {
        "src": "/images/stands/d4c-render.webp",
        "alt": "D4C in-game model render in Roblox STAND OUT",
        "title": "D4C Model & Parallel Worlds",
        "caption": "Full Dec 27 Trello card includes Clones, Dimension Dive, and 5-EX Love Train!",
        "width": 650,
        "height": 242
      }
    ]
  },
  {
    "slug": "20th-century-boy",
    "name": "20th Century Boy",
    "canonicalUser": "Magent Magent",
    "jojoPart": "Part 7: Steel Ball Run",
    "rarity": "Unconfirmed",
    "tier": {
      "pvp": "A+",
      "raid": "A",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Released live in the SBR UPDATE (Update 3, Dec 24, 2026) and listed on the official Trello under Stands (Arrow) with Part 7 label (no rarity label posted yet on Trello). Available through SBR/Corpse Part Part 7 content.",
    "lore": "Once I decide to settle a grudge, I make sure it’s settled. The Stand of Magent Magent, an assassin working for President Funny Valentine. When Magent kneels and plants his hands on the ground, his suit diverts the force of attacks into the earth or air.",
    "image": "/images/stands/20th-century-boy.webp",
    "seoTitle": "20th Century Boy Stand Out – Moveset, Stances, Dynamite & Build | Stand Out Wiki",
    "seoDescription": "Official Trello moveset guide for 20th Century Boy in Roblox STAND OUT SBR UPDATE: Hit Me!, Dynamite/Scatter, Quickdraw, Too Reliable shotgun, Absolute Defense, Force Release & Nothing to Lose.",
    "combatRole": "Tank",
    "passives": [
      {
        "name": "Force Stances (Neutral / Ground / Knockback)",
        "description": "Switch between Neutral (the ONLY stance that stores Force), Ground (farther blast reach), and Knockback (heavier knockback), even while kneeling."
      },
      {
        "name": "Rarity Label Pending on Trello",
        "description": "Listed under Stands (Arrow) with the Part 7 label on Dec 25, 2026, with no official rarity label assigned on Trello yet."
      }
    ],
    "moveset": [
      {
        "key": "Skill",
        "name": "Hit Me!",
        "type": "Counter",
        "description": "Kneel and take zero damage from hits without spending EX. Absorbed hits grant EX; rapid hits like barrages keep you down longer (except in Knockback stance). Catch a direct hit while kneeling to counter it. Light finishers and guard breaks shorten the kneel."
      },
      {
        "key": "Skill",
        "name": "Dynamite (Hold: Scatter)",
        "type": "Attack",
        "damage": "12–24 per blast (80% Abil / 20% Str)",
        "range": "10-stud (tap) / 15-stud x3 (hold 0.16s)",
        "description": "Throw a dynamite bundle (4s fuse after landing) or hold 0.16s to scatter 3 bundles in a triangle (5s fuse). Shoot your own bundles with Quickdraw or Too Reliable to detonate early—your own blasts can launch you and break terrain."
      },
      {
        "key": "Skill",
        "name": "Quickdraw",
        "type": "Attack",
        "damage": "8–16 (80% Str / 20% Abil)",
        "description": "Fire a single pistol shot pushing targets back. Tracks your dynamite bundles in air, on ground, or on walls—shoot through enemies to detonate bundles behind them toward you."
      },
      {
        "key": "Skill",
        "name": "Too Reliable",
        "type": "Attack",
        "damage": "7–12 (one shell) / 14–24 (both) | +35% within 9 studs",
        "specialEffects": "Bleeding, Self-recoil launch",
        "description": "Draw a double-barrel shotgun (8s timer; 80% Str / 20% Abil). Tap M1 twice to fire sequentially or R/M2 for both barrels at once (knocks foes down & launches you backward; aim down to launch higher). Up close, press M1 again to punch. Detonates dynamite."
      },
      {
        "key": "Skill",
        "name": "Change Stance",
        "type": "Utility",
        "description": "Toggle between Neutral (stores Force), Ground, and Knockback stances at any time—even while kneeling."
      },
      {
        "key": "EX",
        "name": "Absolute Defense [TOGGLE]",
        "type": "Awakening / EX",
        "exCost": "EX drain (16–24s w/ Ability)",
        "description": "Stay kneeling while you have EX. EX only drains in combat (never underwater; always drains in Ranked). Absorbed hits grant EX; light finishers and guard breaks cost a quarter bar. Full EX duration scales from 16s to 24s with Ability."
      },
      {
        "key": "EX",
        "name": "Force Release",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "damage": "8–30 (by stored Force)",
        "range": "10–22 studs",
        "description": "While defending, spend all stored Force (built in Neutral from enemy hits or own dynamite) to release a terrain-breaking shockwave. Usable while carried or thrown before landing."
      },
      {
        "key": "EX",
        "name": "Nothing to Lose",
        "type": "Awakening / EX",
        "exCost": "3 Bars",
        "damage": "25–45 in Neutral (scales w/ Ability)",
        "range": "20 (Neutral) / 32 (Ground) / 24 (Knockback) studs",
        "description": "Light a belt of dynamite. Kneel within 2 seconds or take 25% of the blast and launch upward. Tears through tall walls and overhead props."
      }
    ],
    "abilityScaling": [
      "Dynamite / Scatter: 12–24 damage, 80% Ability / 20% Strength.",
      "Quickdraw: 8–16 damage, 80% Strength / 20% Ability.",
      "Too Reliable: 7–12 single / 14–24 double shell (+35% within 9 studs), 80% Strength / 20% Ability.",
      "Absolute Defense duration scales from 16s to 24s with Ability.",
      "Nothing to Lose deals 25–45 damage in Neutral, scaling with Ability."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 70,
        "ability": 140
      },
      "subAbility": "Spin (Gyro Zeppeli)",
      "synergyNotes": "Ability maximizes Dynamite, Absolute Defense duration (up to 24s), and Nothing to Lose blast damage."
    },
    "pros": [
      "Exceptional tanking and counter-play via zero-EX Hit Me! and Absolute Defense",
      "Explosive Dynamite + Quickdraw/Too Reliable self-detonation combos",
      "Force Release breaks out of carries and throws mid-air"
    ],
    "cons": [
      "Mis-timing Nothing to Lose without kneeling hits yourself for 25% damage",
      "Ranked Mode causes Absolute Defense EX to drain continuously",
      "Official rarity label is not yet posted on Trello"
    ],
    "faqs": [
      {
        "q": "Which stance stores Force for Force Release?",
        "a": "Only Neutral stance stores Force from enemy hits or your own dynamite blasts. Ground increases blast reach (32 studs on Nothing to Lose), and Knockback emphasizes launch distance."
      },
      {
        "q": "What is 20th Century Boy’s rarity in Stand Out?",
        "a": "As of December 26, 2026, the official Trello card lists 20th Century Boy under Stands (Arrow) with the Part 7 tag, without an official rarity label posted yet."
      }
    ],
    "verifiedDate": "2026-12-26"
  },
  {
    "slug": "civil-war",
    "name": "Civil War",
    "canonicalUser": "Axl RO",
    "jojoPart": "Part 7: Steel Ball Run",
    "rarity": "Legendary",
    "tier": {
      "pvp": "A",
      "raid": "A",
      "farming": "B"
    },
    "status": "Playable",
    "obtainMethod": "Released live in the SBR UPDATE (Update 3, Dec 24, 2026). Officially moved to Stands (Arrow) on December 28, 2026 with Legendary / Part 7 / SOUL labels. Obtainable via SBR Part 7 pools and Corpse Parts.",
    "lore": "People must sacrifice something in order to advance. Axl RO was a lookout in the war who hid when the enemy came instead of warning the town. His Stand brings back what people threw away and wraps them in it—hoping someone else will carry his sins.",
    "image": "/images/stands/civil-war.webp",
    "seoTitle": "Civil War Stand Out – Legendary Moveset, 66-Stud Yard & Sin You Took On | Stand Out Wiki",
    "seoDescription": "Complete official Dec 28 Trello guide for Civil War (Legendary, Part 7) in Roblox STAND OUT: Film, Falling apart, 66-stud Yard, Membrane Crush, The Unlit Lamp (3 EX) & The Sin You Took On (3 EX).",
    "combatRole": "Disruption",
    "passives": [
      {
        "name": "Film",
        "description": "Lost things, dug trash, and the dead leave up to 3 pieces of Film on enemies. Each piece slows by 8%, obscures sight, and grants a little EX. Deals no damage until crushed."
      },
      {
        "name": "Falling Apart",
        "description": "Any close-range attack breaks Civil War apart for 3 seconds (you lose no HP; shots pass straight through). While broken, no trash rises and no new Film lands. Once reformed, cannot be broken again for 7 seconds."
      },
      {
        "name": "What They Left Behind",
        "description": "Civil War remembers server actions: props picked up, kicked, or thrown (and items used/discarded) return as lost things, plus graves for killed fighters. They Come Back raises enemies’ kills (players before NPCs) or your own last kills if they have none."
      },
      {
        "name": "The Yard (66 Studs Wide)",
        "description": "66-stud-wide zone growing with Ability. Enemies inside cause lost things to rise (every 2nd is something they held; every 4th is large and deals +3 dmg). Called lost things rattle 0.6s and pierce up to 3 enemies (blockable without breaking guard; smashable with a punch; big ones are throwable). Film stays on inside the Yard and traps wearers until Civil War breaks or 30s pass out of combat (outside, 1 piece falls off every 2.5s)."
      }
    ],
    "moveset": [
      {
        "key": "1",
        "name": "Left Behind",
        "type": "Utility",
        "description": "Raise a lost thing behind an enemy or at your aim (recalls items they used/threw this server). Keep up to 3 out at once; the next replaces the farthest."
      },
      {
        "key": "2",
        "name": "It Comes Back",
        "type": "Attack",
        "damage": "100% Strength scaling",
        "description": "Call a lost thing to fly through an enemy toward you. Inside your Yard, 2+ can strike other enemies simultaneously. With no enemy near, it lands at your feet."
      },
      {
        "key": "3",
        "name": "Membrane Crush",
        "type": "Attack",
        "damage": "7 / 15 / 24 (for 1 / 2 / 3 Film pieces)",
        "range": "40 studs (Hold: entire Yard)",
        "blockable": true,
        "specialEffects": "3 pieces knock down",
        "description": "Crush Film around an enemy within 40 studs (blocking preserves their Film). Hold to crush every enemy wearing Film inside your Yard."
      },
      {
        "key": "4",
        "name": "Out Of The Trash",
        "type": "Movement",
        "damage": "9 damage",
        "range": "Anywhere in Yard / 40 studs forward",
        "specialEffects": "Applies Film & stun",
        "description": "Dive underground and emerge at a targeted lost thing inside your Yard (or 40 studs forward with nothing targeted). Trash trailing you deals 9 dmg, applies Film, and stuns. Interrupted if hit during dive."
      },
      {
        "key": "EX1",
        "name": "Sacrifice",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "range": "90 studs",
        "damage": "Knife (100% Abil) + 5 lost things (100% Str)",
        "blockable": true,
        "description": "Throw your knife up to 90 studs. On hit, 5 lost things fly from across your Yard to strike sequentially. Fight with weak fists until retrieving the knife or 10 seconds pass."
      },
      {
        "key": "EX2",
        "name": "They Come Back",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "damage": "6 per grab",
        "blockable": true,
        "specialEffects": "Up to 6 raised attackers (10s), applies Film",
        "description": "Raise the last people your enemies killed this server for 10s (2 chase your aimed target, 1 chases each other enemy in Yard, up to 6). Each grabs once for 6 dmg, knocks back, and applies Film. Stopped by blocking or any hit."
      },
      {
        "key": "EX3",
        "name": "The Unlit Lamp",
        "type": "Awakening / EX",
        "exCost": "3 Bars",
        "damage": "17.5 + 5 per Film piece (consumes Film)",
        "blockable": false,
        "specialEffects": "Darkens screen, applies Weakness",
        "description": "Raise a dark lamp anywhere in your Yard that darkens enemy screens and detonates after 4s—unblockable, hitting everyone inside and applying Weakness. Enemies can light it for 1s or deal 19 damage within 2s to stop it."
      },
      {
        "key": "EX4",
        "name": "The Sin You Took On",
        "type": "Awakening / EX",
        "exCost": "3 Bars",
        "specialEffects": "Cleanse self, 20% reflect (10s), Self/Ally/Enemy Revive (40% HP)",
        "description": "Pour sin into every enemy in your Yard and clear all your own status effects. Enemies gain 1 Film and take back 20% of damage dealt to you for 10s (you cannot guard). Everyone downed in your Yard stands up at 40% HP (anyone raised or who downs you gets 3 Film and cannot hurt that target for 10s). Getting killed during the 10s revives you! Refunds 2 EX if no enemy takes your sin."
      }
    ],
    "abilityScaling": [
      "The Yard (66 studs wide base) expands with Ability.",
      "It Comes Back & Sacrifice lost things scale 100% with Strength.",
      "Sacrifice knife scales 100% with Ability.",
      "Membrane Crush: 7 / 15 / 24 damage (1/2/3 Film). The Unlit Lamp: 17.5 + 5 per Film."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 110,
        "ability": 100
      },
      "subAbility": "Spin (Gyro Zeppeli)",
      "synergyNotes": "100+ Ability expands the 66-stud Yard and boosts Sacrifice’s knife, while 110 Strength boosts It Comes Back and thrown lost-thing damage."
    },
    "pros": [
      "66-stud Yard traps Film-marked enemies inside and spawns endless projectiles",
      "The Sin You Took On (3 EX) cleanses all debuffs, reflects 20% DMG, and revives yourself or downed fighters at 40% HP",
      "The Unlit Lamp (3 EX) is unblockable and scales with Film (up to 32.5 DMG at 3 Film) + Weakness"
    ],
    "cons": [
      "Close-range hits break Civil War apart for 3 seconds (halting trash & Film)",
      "Cannot guard during The Sin You Took On’s 10-second duration",
      "Enemies can disarm The Unlit Lamp by lighting it (1s) or dealing 19 damage within 2s"
    ],
    "faqs": [
      {
        "q": "What rarity is Civil War in Stand Out?",
        "a": "Official Trello updated December 28, 2026 moved Civil War to Stands (Arrow) with Legendary / Part 7 / SOUL labels."
      },
      {
        "q": "How big is Civil War’s Yard and how do enemies escape?",
        "a": "The Yard is 66 studs wide at base and expands with Ability. Enemies wearing Film cannot walk out unless Civil War is broken apart (3s) or 30 seconds pass without a fight."
      },
      {
        "q": "How does The Sin You Took On revive work?",
        "a": "Any downed fighter inside your Yard stands up at 40% HP when cast, and if an enemy in your Yard downs you during the 10-second active window, you revive automatically (getting 2 EX back if no enemy received your sin)."
      }
    ],
    "verifiedDate": "2026-12-29"
  },
  {
    "slug": "scary-monsters-prime",
    "name": "Scary Monsters: Prime",
    "canonicalUser": "Diego Brando",
    "jojoPart": "Part 7: Steel Ball Run",
    "rarity": "Unconfirmed",
    "tier": {
      "pvp": "S",
      "raid": "S",
      "farming": "S"
    },
    "status": "Playable",
    "obtainMethod": "Released live in the SBR UPDATE (Update 3, Dec 24, 2026). Use an Opal Roka to swap bidirectionally between Scary Monsters: Prime and Scary Monsters: Super Creeps (10% chance at F grade rising with grade; failure keeps your Stand).",
    "lore": "Diego Brando’s base dinosaur-infection Stand released in the December 24, 2026 SBR UPDATE. Can be swapped into Scary Monsters: Super Creeps using an Opal Rokakaka.",
    "image": "/images/stands/scary-monsters-prime.webp",
    "seoTitle": "Scary Monsters: Prime Stand Out – Opal Roka to Super Creeps | Stand Out Wiki",
    "seoDescription": "Scary Monsters: Prime guide for Roblox STAND OUT (SBR UPDATE): confirmed live status, Opal Roka evolution path into Scary Monsters: Super Creeps, and official Trello status.",
    "combatRole": "Offense",
    "passives": [
      {
        "name": "Opal Roka Path → Super Creeps",
        "description": "Official Scary Monsters: Super Creeps Trello card explicitly states: \"Obtained from using a Opal Roka on Scary Monsters: Prime.\""
      },
      {
        "name": "Official Trello Kit Pending",
        "description": "Confirmed live in the 12/24/26 SBR UPDATE changelog. Studio Umbra’s \"Scary Monsters\" Trello card currently has only a Part 7 label and 1 preview image (0 description)."
      }
    ],
    "moveset": [
      {
        "key": "TBA",
        "name": "Official Moveset Documentation Pending",
        "type": "Utility",
        "description": "Confirmed live in the 12/24/26 SBR UPDATE changelog. Exact Prime-variant keybinds, damage values, and cooldowns are pending official Trello publication. See Scary Monsters: Super Creeps for the fully documented Opal variant."
      }
    ],
    "abilityScaling": [
      "Official Prime-variant scaling values are not yet published on Studio Umbra’s Trello board."
    ],
    "recommendedBuild": {
      "points": {
        "health": 90,
        "damage": 120,
        "ability": 90
      },
      "subAbility": "Spin or Hamon (Provisional)",
      "synergyNotes": "Provisional melee-leaning 300 SP split pending official Prime card documentation."
    },
    "pros": [
      "Confirmed playable Part 7 Stand in SBR UPDATE (Update 3)",
      "Unlocks Scary Monsters: Super Creeps (Mythical) via an Opal Rokakaka"
    ],
    "cons": [
      "Official Trello card lacks rarity label and full Prime moveset text as of Dec 26, 2026"
    ],
    "faqs": [
      {
        "q": "How do you get Scary Monsters: Super Creeps from Prime?",
        "a": "Use an Opal Rokakaka while Scary Monsters: Prime is equipped, as confirmed verbatim on the official Scary Monsters: Super Creeps Trello card."
      }
    ],
    "verifiedDate": "2026-12-29"
  },
  {
    "slug": "scary-monsters-super-creeps",
    "name": "Scary Monsters: Super Creeps",
    "canonicalUser": "Diego Brando",
    "jojoPart": "Part 7: Steel Ball Run",
    "rarity": "Mythical",
    "tier": {
      "pvp": "Z",
      "raid": "S+",
      "farming": "S+"
    },
    "status": "Playable",
    "obtainMethod": "Obtained by using an Opal Rokakaka on Scary Monsters: Prime—official Dec 27 Trello confirms the swap is BIDIRECTIONAL (Prime ↔ Super Creeps, 10% chance at F grade rising with grade; nothing happens on failure). Listed under Evolution/Quest/AU Stands (Mythical / Part 7 / PHYSICAL).",
    "lore": "Everything will belong to me, Dio! Scary Monsters: Super Creeps is the Mythical Opal variant of Diego Brando’s dinosaur Stand, featuring Base claw moves, Missing Link half-dinosaur form, Silver Bullet mounted dinosaur combat, and Full Transformations (Raptor, Triceratops, and Pterodactyl).",
    "image": "/images/stands/scary-monsters-super-creeps.webp",
    "seoTitle": "Scary Monsters: Super Creeps Stand Out – Mythical Moveset & Forms | Stand Out Wiki",
    "seoDescription": "Complete official Trello guide for Scary Monsters: Super Creeps (Mythical, Opal Roka) in Roblox STAND OUT: Missing Link, Silver Bullet Unbridled, Raptor, Triceratops & Pterodactyl movesets.",
    "combatRole": "Offense",
    "passives": [
      {
        "name": "Opal Roka Variant (Mythical)",
        "description": "Obtained by using an Opal Roka on Scary Monsters: Prime. Officially labeled Mythical / Part 7 / PHYSICAL on Trello."
      },
      {
        "name": "Missing Link & Full Transformation",
        "description": "Missing Link (2 EX to start, spends 1 then drains) shifts into half-dinosaur (+10% damage, faster movement, swaps Predator’s Tail -> Snapping Leap and Hunting Pounce -> Jaw Lock). Full Transformation offers 5 dinosaur forms (size grows up to 1.6x at 226 Ability)."
      }
    ],
    "moveset": [
      {
        "key": "Skill",
        "name": "Rending Assault",
        "type": "Attack",
        "damage": "70% Str / 30% Abil",
        "blockable": true,
        "parriable": true,
        "description": "Slash 7 times with claws, then launch enemies. First 7 slashes are blockable; final hit breaks guard (only Perfect Block stops it)."
      },
      {
        "key": "Skill",
        "name": "Predator’s Tail / Crushing Sweep (Hold)",
        "type": "Attack",
        "damage": "70% Str / 30% Abil",
        "parriable": true,
        "description": "Swing tail forward (leaves open for follow-up). Hold to spin full tail around front/sides—breaks guard and knocks down (only Perfect Block stops it)."
      },
      {
        "key": "Skill",
        "name": "Hunting Pounce",
        "type": "Attack",
        "damage": "70% Str / 30% Abil",
        "blockable": true,
        "description": "Leap at your target with raptor claws, stabbing, slashing, and throwing them away. Stopped by blocking the leap or interrupting."
      },
      {
        "key": "Skill",
        "name": "Call of The Pack",
        "type": "Utility",
        "damage": "70% Str / 30% Abil (Raptor HP: 10% user HP)",
        "description": "Summon 2 small raptors for 10 seconds to hunt your aimed target (then last-hit enemy). Raptors can be killed."
      },
      {
        "key": "Missing Link",
        "name": "Snapping Leap (replaces Predator’s Tail)",
        "type": "Attack",
        "damage": "70% Str / 30% Abil",
        "blockable": true,
        "parriable": true,
        "specialEffects": "Bleed, Multi-target chain",
        "description": "Dash from enemy to enemy biting each closest unbitten target. Every bite is blockable; Perfect Block ends the chain."
      },
      {
        "key": "Missing Link",
        "name": "Jaw Lock (replaces Hunting Pounce)",
        "type": "Attack",
        "damage": "70% Str / 30% Abil",
        "blockable": false,
        "parriable": true,
        "specialEffects": "Bleed, Stands target upright",
        "description": "Grab the first enemy ahead through block, yank and bite their shoulder leaving them bleeding and open."
      },
      {
        "key": "EX",
        "name": "Predatory Instinct",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "range": "60–150 studs (with Ability)",
        "description": "Sense players (yellow) and NPCs (blue) through walls for 8s. Usable in half-dinosaur form or on Silver Bullet."
      },
      {
        "key": "EX",
        "name": "Silver Bullet & Equine Memory",
        "type": "Awakening / EX",
        "exCost": "1 Bar",
        "description": "Whistle for Silver Bullet (uses Slot 2 SBR horse appearance). Gallop 10s to fill momentum. Equine Memory auto-gallops to map pins for free."
      },
      {
        "key": "EX",
        "name": "Missing Link [TOGGLE]",
        "type": "Awakening / EX",
        "exCost": "1 Bar (requires 2 EX to start)",
        "description": "Half-dinosaur form: +10% damage, faster speed, upgraded M1/heavy/throw speed, and swaps skills 2 & 3. EX drain scales with Ability."
      },
      {
        "key": "Silver Bullet EX",
        "name": "Unbridled",
        "type": "Awakening / EX",
        "exCost": "2 Bars",
        "damage": "70% Str / 30% Abil",
        "description": "Turn Silver Bullet into a dinosaur for 20s! Charged leap 16–32 studs high, 1.2s wall-claw grip (45-stud wall jump / 22-stud climb), and M1 lunge bite every 2.5s (no fall damage). Perfect Block throws you off."
      },
      {
        "key": "Raptor Form",
        "name": "Ravaging Assault / Above You / Tailspin / Primal Uppercut",
        "type": "Attack",
        "damage": "60% Str / 40% Abil",
        "description": "Full Transformation Raptor kit: Ravaging Assault (block-bypass bite grab), Above You (unblockable/un-PBlockable ground slam), Tailspin (4-hit spin stun), and Primal Uppercut (guard-breaking tail launch into Tailspin)."
      },
      {
        "key": "Triceratops Form",
        "name": "Stampede",
        "type": "Attack",
        "damage": "60% Str / 40% Abil",
        "blockable": false,
        "parriable": true,
        "description": "Lower horns and charge straight ahead, throwing everyone aside. Flashes red and breaks guards (Perfect Block stops it)."
      },
      {
        "key": "Pterodactyl Form",
        "name": "Take Wing (replaces Above You)",
        "type": "Movement",
        "damage": "60% Str / 40% Abil",
        "blockable": false,
        "description": "Fly for up to 6 seconds (hold jump to climb). Press again to dive-bomb a marked square bypassing both blocks and Perfect Blocks."
      }
    ],
    "abilityScaling": [
      "Base & Missing Link moves scale 70% Strength / 30% Ability.",
      "Raptor, Triceratops & Pterodactyl Full Transformation moves scale 60% Strength / 40% Ability.",
      "Full Transformation size grows up to 1.6x at 226 Ability; EX drain scales with Ability.",
      "Predatory Instinct detection range scales from 60 to 150 studs with Ability.",
      "Call of The Pack raptor HP equals 10% of user’s max HP."
    ],
    "recommendedBuild": {
      "points": {
        "health": 80,
        "damage": 130,
        "ability": 90
      },
      "subAbility": "Spin (Gyro Zeppeli)",
      "synergyNotes": "70/30 Strength-favored scaling rewards high Damage while Ability grows dinosaur size, Predatory Instinct range, and EX duration."
    },
    "pros": [
      "Massive kit depth with Base, Missing Link, Silver Bullet Unbridled & 5 Full Transformations",
      "Unblockable / un-PBlockable dive threats via Above You & Pterodactyl Take Wing",
      "Wall-clinging mounted chase mobility with Unbridled"
    ],
    "cons": [
      "Requires obtaining Scary Monsters: Prime AND spending an Opal Rokakaka",
      "EX-hungry toggles (Missing Link & Full Transformation require 2 EX to start)",
      "Getting Perfect Blocked on Unbridled throws you off your mount"
    ],
    "faqs": [
      {
        "q": "How do you get Scary Monsters: Super Creeps?",
        "a": "Use an Opal Rokakaka while Scary Monsters: Prime is equipped. Official Trello labels Super Creeps as Mythical / Part 7 / PHYSICAL."
      },
      {
        "q": "What forms does Full Transformation have?",
        "a": "Official Trello notes 5 dinosaur transformations, highlighting unique abilities for Raptor (Ravaging Assault, Above You, Tailspin, Primal Uppercut), Triceratops (Stampede), and Pterodactyl (Take Wing)."
      }
    ],
    "verifiedDate": "2026-12-29"
  }
];

export const standsBySlug = new Map(stands.map((s) => [s.slug, s]));

export const standsByRarity = stands.reduce((acc, stand) => {
  if (!acc[stand.rarity]) {
    acc[stand.rarity] = [];
  }
  acc[stand.rarity].push(stand);
  return acc;
}, {} as Record<string, Stand[]>);

export const standsByTier = stands.reduce((acc, stand) => {
  const pvpTier = stand.tier.pvp;
  if (!acc[pvpTier]) {
    acc[pvpTier] = [];
  }
  acc[pvpTier].push(stand);
  return acc;
}, {} as Record<string, Stand[]>);