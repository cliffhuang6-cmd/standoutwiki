import type { Guide } from '../types';

export const guides: Guide[] = [
  {
    "slug": "beginner-guide",
    "title": "Stand Out Beginner Guide: Getting Started & First Stand",
    "category": "Starter",
    "description": "The definitive handbook for new players. Learn combat fundamentals, tutorial quests, getting your first Stand, and avoiding beginner traps.",
    "readingTime": "8 min read",
    "updatedDate": "2026-11-16",
    "tableOfContents": [
      {
        "id": "first-hour",
        "title": "The First 15 Minutes"
      },
      {
        "id": "first-stand",
        "title": "Awakening Your First Stand"
      },
      {
        "id": "combat-basics",
        "title": "Core Combat & Keybinds"
      },
      {
        "id": "phone-utility",
        "title": "Unlocking the Phone & Huber"
      },
      {
        "id": "leveling-path",
        "title": "Optimal Starter Leveling Route"
      }
    ],
    "sections": [
      {
        "id": "first-hour",
        "title": "The First 15 Minutes",
        "content": "When you first spawn into Roblox STAND OUT, you start as a Standless civilian in the Central Honolulu Plaza. Follow the glowing waypoint to speak with the Tutorial Instructor. Complete the fundamental combat training drills: perform light combos with LMB, guard with F, and dash with Q. Finishing this initial sequence awards you your first Mysterious Arrow and 500 Dalas to fund your early journey.",
        "steps": [
          "Talk to the Tutorial Instructor in the Central Plaza.",
          "Complete the 3 combat drills (LMB 4-hit combo, F guard, Q dash).",
          "Collect your completion reward: 1 Mysterious Arrow and 500 Dalas.",
          "Open your inventory with Backquote (`) to verify your items."
        ],
        "tips": [
          "Do not spend your starting 500 Dalas on food or cosmetics; save it for Huber taxi fares and subway passes.",
          "If you play on low-end hardware, disable shadows in Roblox settings to ensure stable 60 FPS parry timing."
        ]
      },
      {
        "id": "first-stand",
        "title": "Awakening Your First Stand",
        "content": "Equip the Mysterious Arrow to your hotbar and click to initiate the Stand awakening ritual. In STAND OUT, every arrow roll pulls from the standard drop pool: Common/Rare (82%), Epic (13.5%), Legendary (4%), Mythical (~0.50%), and Pinnacle (~0.50% tier chance). If you roll an early Rare like Yellow Temperance or Beach Boy, keep it! These Stands have exceptional early-game survivability and clear speed.",
        "tips": [
          "Never reset a Stand immediately if it has high farming utility (like Yellow Temperance or Harvest).",
          "Visit D'Arby at The Docks to store excess Stands on Stand Storage Chips before burning rare arrows."
        ],
        "warning": "Consuming a standard Rokakaka fruit completely resets your Stand, skill points, and combat masteries. Never eat one while holding valuable chips."
      },
      {
        "id": "combat-basics",
        "title": "Core Combat & Keybinds",
        "content": "Combat in STAND OUT is high-tempo and precision-oriented. Light attacks chain into a 4-hit sequence that stuns opponents. The fourth hit or a dedicated Heavy Attack (R) breaks opponent guards if they are holding block. Perfect Blocking (tapping F precisely when an incoming hitbox connects) completely negates damage and opens an unblockable counterattack window.",
        "table": {
          "headers": [
            "Action",
            "PC Keybind",
            "Combat Utility",
            "Frame Property"
          ],
          "rows": [
            [
              "Light Combo",
              "LMB (x4)",
              "Primary hit-confirm & combo starter",
              "Stuns on 1st-3rd hits"
            ],
            [
              "Heavy Finisher",
              "R",
              "Shatters blocking opponents",
              "Guardbreak on block"
            ],
            [
              "Perfect Block",
              "F (Tap on hit)",
              "Negates damage & reflects stagger",
              "Parry frames (0.2s)"
            ],
            [
              "Pilot Mode",
              "Left Ctrl",
              "Remotely steers Stand away from user",
              "Leaves player vulnerable"
            ],
            [
              "Awakening Posing",
              "P",
              "Recharges EX/Awakening meter",
              "1% per second regeneration"
            ]
          ]
        }
      },
      {
        "id": "phone-utility",
        "title": "Unlocking the Phone & Huber",
        "content": "Do not traverse the expansive city on foot. Immediately take Storyline Quest 1 and proceed to Storyline Quest 2 given by NPC Meryl Mei Qi. Completing her short driving errand rewards you with the permanent Smartphone. The phone unlocks Huber taxi fast travel to instantly teleport to discovered districts, real-time GPS navigation, and the Gifts app used to redeem active promo codes.",
        "steps": [
          "Navigate to Downtown and locate Meryl Mei Qi near the parking lot.",
          "Accept Quest 2: Deliver the packaged goods across the district.",
          "Return to Meryl Mei Qi to claim your permanent Smartphone item.",
          "Press Tab or open your inventory to equip the phone and access Huber apps."
        ]
      },
      {
        "id": "leveling-path",
        "title": "Optimal Starter Leveling Route",
        "content": "For rapid progression from Level 1 to 20, strictly chain Storyline Quests 1 through 5. Avoid open-world PvP skirmishes until Level 30. Whenever you defeat story NPCs, pick up the loose Dalas and crafting scrap they drop. If you reach a level lock on the next storyline chapter, accept repeatable NPC bounties from Billy in the alleyway to bridge the experience gap.",
        "tips": [
          "Always group 3 to 4 thugs together before unleashing AOE barrages to maximize EXP per minute.",
          "Check active promo codes on our Codes page to redeem free Dalas and EXP boost tokens."
        ]
      }
    ]
  },
  {
    "slug": "controls",
    "title": "Stand Out Controls: PC, Console (Xbox/PS) & Mobile Keybinds",
    "category": "Combat & Moves",
    "description": "Full Roblox STAND OUT controls for PC, Xbox/PS controller & Mobile. Includes Shift Lock (Left Alt), Inventory (Tab/Z), Universal Evasive (X), EX moves (T), and Nov 24 console D-pad layout.",
    "readingTime": "6 min read",
    "updatedDate": "2026-12-04",
    "tableOfContents": [
      {
        "id": "pc-keybinds",
        "title": "PC Keyboard & Mouse Keybinds (Shift Lock, Bag, Combat)"
      },
      {
        "id": "gamepad-layout",
        "title": "Console & Controller Controls (Xbox / PlayStation)"
      },
      {
        "id": "mobile-layout",
        "title": "Mobile Touch Controls, Camera Swipe & Block Toggle"
      },
      {
        "id": "rebinding-combos",
        "title": "How to Rebind Keys, Universal Evasive & EX Combos"
      },
      {
        "id": "troubleshooting",
        "title": "Beginner Mistakes & Input Glitches Fixes"
      }
    ],
    "sections": [
      {
        "id": "pc-keybinds",
        "title": "PC Keyboard & Mouse Keybinds (Shift Lock, Bag, Combat)",
        "content": "Per official STAND OUT developer controls, Camera Shift Lock on PC is Left Alt (whereas Left Shift is dedicated to Sprinting, alongside W+W). Equip your Smartphone from Meryl Mei Qi with Z, open your Backpack Inventory with Tab or `, summon/recall your Stand with E, activate Awakening EX Skills by holding T, and open the Menu/Keybind Editor with M.",
        "tips": [
          "Left Shift is Sprint—always press Left Alt if your crosshair is not locking behind your character.",
          "Press Z to open and close your Smartphone (Gifts Codes, Huber Fast Travel, Gangs, Map); press Tab or ` for Inventory & items."
        ]
      },
      {
        "id": "gamepad-layout",
        "title": "Xbox, PlayStation & Controller Support (Nov 24 D-Pad Layout)",
        "content": "STAND OUT includes full native support for Xbox, PlayStation, and PC USB gamepads. Following the Nov 22 and Nov 24, 2026 updates, D-Pad Left handles Universal Evasive (or Hold RT + D-Pad Left to toggle cards), D-Pad Right uses/cycles your toolbar items, R2 taps Pose, R3 toggles target Lock-On, Touchpad/View toggles the Menu cursor, and console players can even rebind KBM controls inside Settings.",
        "tips": [
          "Use R3 Lock-On during ranged Stand fights (Mandom, Catch The Rainbow, Emperor) so aim-assisted skills track jumping targets.",
          "Karaoke and Story QTE minigames automatically map to your controller face buttons on Xbox and PlayStation."
        ]
      },
      {
        "id": "mobile-layout",
        "title": "Mobile Touch Controls, Camera Swipe & Block Toggle",
        "content": "The mobile layout places a virtual movement stick on the left and a customizable radial combat pad on the right. Following the Nov 15 combat update, mobile players can swipe the camera freely while tapping Light or Heavy attacks, resize and drag individual touch buttons in Settings, adjust opacity, and switch Block Input from Hold to Toggle.",
        "tips": [
          "Turn on 'Block Input: Toggle' in Settings if holding Block while swiping your mobile camera feels cramped—one tap holds guard, a second tap releases.",
          "Slightly enlarge the Dash and Universal Evasive icons in the mobile HUD editor so you can break combo stuns reliably."
        ]
      },
      {
        "id": "rebinding-combos",
        "title": "How to Change/Reset Keybinds, EX Moves & Essential Combos",
        "content": "Press M (or tap the top-left Menu icon) and open Settings to remap combat abilities, movement actions, or unbind Right-Click Heavy Attack (added Nov 22 so M2 never conflicts with camera dragging). Mastering STAND OUT combat combines M1 strings with Guardbreaks, EX extensions, and Evasive defense.",
        "steps": [
          "Standard Guardbreak Confirm: 3x Light Attack (LMB) -> Dash Cancel (Q) -> Heavy Attack (R / RMB) to punish holding Block.",
          "Awakening EX Extension: Summon (E) -> Build EX via damage or Pose (P) -> Land stun skill -> Hold T + EX Ability (1–5 EX Bars) -> Finish with Light string.",
          "Defensive Reset: Hold F (or tap F within 0.12s for Perfect Block Parry) -> If caught in a combo, press X (D-Pad Left on controller) for Universal Evasive (1 EX Bar, 10 DMG burst)."
        ]
      },
      {
        "id": "troubleshooting",
        "title": "Common Beginner Input Mistakes & Fixes",
        "content": "Most new player control issues come from Roblox muscle memory conflicting with STAND OUT defaults. If a skill stops responding after a cutscene or ragdoll, press Esc twice or recall and resummon your Stand with E (or unequip items with Tab/Z).",
        "warning": "Do not press Left Shift expecting Shiftlock—it triggers Sprint. Use Left Alt on PC or R3 on controller. Also note UPDATE 1.5 raised Universal Evasive to a standardized 50-second cooldown (1 EX Bar), enabled EX gain when taking hits, and allowed NPCs to trigger Universal Evasive too.",
        "tips": [
          "Always unlock your Smartphone from Meryl Mei Qi Quest 2 first so Z-key Fast Travel, Map, and Code Redemption work properly.",
          "Crouch (C) whenever infiltrating Rohan's villa or camera-guarded rooms so you can see and avoid red CCTV vision cones."
        ]
      }
    ]
  },
  {
    "slug": "level-up-fast",
    "title": "How to Level Up Fast in Stand Out: Level 1 to 100 EXP Route",
    "category": "Progression",
    "description": "Fastest verified leveling methods in STAND OUT through Level 100 (300 SP): storyline rush, Tropical Underworld (50+), Dio's Castle (65+), 2x Ranked Win EXP, and WEATHERREPORT code boosters.",
    "readingTime": "7 min read",
    "updatedDate": "2026-12-10",
    "tableOfContents": [
      {
        "id": "level-cap",
        "title": "Level Cap & Stat Point Breakdown"
      },
      {
        "id": "early-levels",
        "title": "Levels 1 - 15: Storyline Rush"
      },
      {
        "id": "mid-levels",
        "title": "Levels 16 - 35: Mob Loops & Bounties"
      },
      {
        "id": "endgame-grind",
        "title": "Levels 36 - 100: Raids, SWAT Captain & Endgame Push"
      },
      {
        "id": "boosters",
        "title": "EXP Boosters & Server Multipliers"
      }
    ],
    "sections": [
      {
        "id": "level-cap",
        "title": "Level Cap & Stat Point Breakdown",
        "content": "Per the official Trello Stats card (updated Dec 6, 2026), the current live maximum level in STAND OUT is Level 100 (awarding 3 Stat Points per level for 300 total Stat Points; raised from the Nov–early Dec Level 75 / 225 SP cap). Health scales maximum HP and regen; Strength scales physical/M1/weapon damage; Ability scales cooldowns, signature skills, and EX scaling. Single-stat allocation soft caps remain centered around 166 Stat Points per tree—check the updated in-game Archive for granular diminishing thresholds.",
        "table": {
          "headers": [
            "Level Range",
            "Primary Activity",
            "Average EXP / Hour",
            "Milestone Unlocks"
          ],
          "rows": [
            [
              "Levels 1 - 15",
              "Tutorial & Story Quests 1 - 4",
              "12,000 EXP/hr",
              "Smartphone, Huber Taxi, First Stand"
            ],
            [
              "Levels 16 - 30",
              "Nijimura House Raid (25+) & Bounties",
              "32,000 EXP/hr",
              "Sub-Ability Trial & Part 4 Shop"
            ],
            [
              "Levels 31 - 49",
              "Passione Train Raid (40+) & 77 Rings (45+)",
              "75,000 EXP/hr",
              "All Raids Normal +15% / Hard +5% EXP"
            ],
            [
              "Levels 50 - 64",
              "Tropical Underworld (50+), Stand Evolutions & Ranked",
              "115,000 EXP/hr",
              "Stand Proud Pure EX, Evolutions & Ihe"
            ],
            [
              "Levels 65 - 100",
              "Dio's Castle Raid (65+) & Weather Report Boss",
              "165,000 EXP/hr",
              "Level 100 Cap (300 SP Builds)"
            ]
          ]
        }
      },
      {
        "id": "early-levels",
        "title": "Levels 1 - 15: Storyline Rush",
        "content": "Do not grind random street thugs in early levels. The storyline quests provide 5x more EXP per objective than manual mob kills. Follow the yellow marker from Meryl Mei Qi to Billy and Guido Mista. Complete every dialog objective immediately to jump 2 to 3 levels per quest completion.",
        "tips": [
          "Equip gear pieces with bonus EXP attributes as soon as they drop from story bosses."
        ]
      },
      {
        "id": "mid-levels",
        "title": "Levels 16 - 35: Mob Loops & Bounties",
        "content": "Once you hit Level 16, head to the Industrial District. Gather the 5 Passione Grunts into a tight cluster around the shipping containers. Use wide-radius AOE attacks (like Magician's Red Crossfire Hurricane or Yellow Temperance Ravenous Flurry) to clear all 5 simultaneously. Combine this rotation with Billy's repeatable bounty quests for double rewards.",
        "steps": [
          "Accept the Passione Grunt bounty from Billy via your Smartphone.",
          "Lure all 5 grunts using a ranged projectile or light attack.",
          "Execute your AOE barrage and heavy finisher to clear the pack.",
          "Turn in the bounty remotely from your phone and repeat."
        ]
      },
      {
        "id": "endgame-grind",
        "title": "Levels 36 - 100: Raids, SWAT Captain & Endgame Push",
        "content": "From Level 36 onward, chain SWAT Captain world boss spawns in Downtown (18,500 EXP) and Passione Train Raid parties (40+) before transitioning directly into Tropical Underworld (Level 50+) and Dio's Castle (Level 65+)—all benefiting from UPDATE 2's global Raid EXP buffs (+15% Normal / +5% Hard)—plus Ranked wins awarding 2x EXP and double 2v2 ELO.",
        "warning": "Entering the Passione Train Raid below Level 35 results in severe incoming damage penalties, and Tropical Underworld (50+) / Dio's Castle (65+) recommend 60–100+ Health investment as you climb toward Level 100 (300 SP)."
      },
      {
        "id": "boosters",
        "title": "EXP Boosters & Server Multipliers",
        "content": "EXP Boosters stack multiplicatively with weekend server events. Former UPDATE 2 code WEATHERREPORT (30m 2x EXP) expired on Dec 25, 2026 (and farm Raids benefiting from UPDATE 2's +15% Normal / +5% Hard EXP buffs, or 2x Ranked Win EXP) to accelerate the climb to Level 100.",
        "tips": [
          "Joining a recognized Gang provides an additional standing 10% guild EXP buff on all mob eliminations."
        ]
      }
    ]
  },
  {
    "slug": "farm-dalas",
    "title": "Stand Out Dalas Farming Guide: Fast Money & Produce Routes",
    "category": "Economy",
    "description": "Master the Dalas economy in Stand Out. Compare hourly farming rates across gardening crates, Shigechi Harvest bonuses, casino chips, and delivery routes.",
    "readingTime": "6 min read",
    "updatedDate": "2026-11-16",
    "tableOfContents": [
      {
        "id": "lettuce-trading",
        "title": "Lettuce Box Farming & Produce Stalls"
      },
      {
        "id": "gardening-yields",
        "title": "Greenhouse Crop Yields & Delivery Routes"
      },
      {
        "id": "shigechi-bonus",
        "title": "Shigechi Harvest Synergy & Dalas Scaling"
      },
      {
        "id": "darby-chips",
        "title": "D'Arby Casino Chips & Secondary Income"
      },
      {
        "id": "hourly-comparison",
        "title": "Hourly Earning Rates Breakdown"
      }
    ],
    "sections": [
      {
        "id": "lettuce-trading",
        "title": "Lettuce Box Farming & Produce Stalls",
        "content": "Agricultural trading is the most consistent and reliable money-maker in STAND OUT. Players can purchase Lettuce Seeds from the Market Florist for 50 Dalas each. Lettuce has the fastest growth cycle in the game (only 8 minutes). Harvesting mature lettuce heads and packaging them into Produce Delivery Crates yields between $350 and $420 Dalas per box when sold at the Beachside Harbor export stalls.",
        "steps": [
          "Purchase 10 Lettuce Seeds and 1 Dirt Bag from the Market Florist.",
          "Plant seeds in your personal plot or Gang Base Greenhouse.",
          "Water crops every 3 minutes using Ice Water buckets.",
          "Package harvested crops into wooden crates at the packaging station.",
          "Deliver crates to the Harbor Merchant for instant cash payout."
        ]
      },
      {
        "id": "gardening-yields",
        "title": "Greenhouse Crop Yields & Delivery Routes",
        "content": "Upgrading from solo plot farming to a Gang Greenhouse provides a massive 3x growth acceleration modifier. High-tier crops like Apples (18m base) and Tomatoes (12m base) yield higher raw Dalas, but Lettuce remains optimal for active farming due to near-zero downtime. Utilizing a vehicle like the Hatchback allows transporting up to 6 delivery crates simultaneously.",
        "tips": [
          "Never transport crates on foot across district borders; drive a car or call Huber cargo dispatch to protect goods from highway robbers.",
          "Applying Mysterious Fertilizer reduces crop growth cycles by an additional 25%."
        ]
      },
      {
        "id": "shigechi-bonus",
        "title": "Shigechi Harvest Synergy & Dalas Scaling",
        "content": "The Stand Harvest (wielded canonically by Shigekiyo Yangu) possesses unique passive economy abilities. Harvest's passive \"Scrap Collection\" automatically gathers loose coins, dropped soda cans, and cash envelopes across a 150-stud radius. Furthermore, selling items while Harvest is active awards a permanent 20% trade premium.",
        "table": {
          "headers": [
            "Stand Equipped",
            "Passive Bonus",
            "Crate Payout",
            "Effective Hourly Income"
          ],
          "rows": [
            [
              "Standard Stand",
              "None",
              "$380 / crate",
              "$18,500 / hr"
            ],
            [
              "Harvest Active",
              "+20% Merchant Bonus",
              "$456 / crate",
              "$27,800 / hr"
            ],
            [
              "Harvest + Gang Greenhouse",
              "+20% & 3x Growth Speed",
              "$456 / crate",
              "$42,500 / hr"
            ]
          ]
        }
      },
      {
        "id": "darby-chips",
        "title": "D'Arby Casino Chips & Secondary Income",
        "content": "Daniel J. D'Arby runs the underground parlor in the Downtown entertainment district. Players can wager Dalas in mini-games like Poker and Coin Flip, or exchange high-value casino chips earned from bounty targets. While gambling carries inherent variance, trading Soul Chips provides guaranteed cashouts of $2,500 per chip.",
        "warning": "Do not wager more than 20% of your liquid Dalas balance on casino games. Loss streaks can leave you unable to pay taxi fares or purchase necessary arrows."
      },
      {
        "id": "hourly-comparison",
        "title": "Hourly Earning Rates Breakdown",
        "content": "Comparing the four primary money-making methods in STAND OUT: Greenhouse Lettuce Farming ($42k/hr) ranks as the overall king of active economy, followed by SWAT Captain Boss loops ($31k/hr in loot and cash), repeatable Thug Bounties ($19k/hr), and solo questing ($12k/hr). Combine greenhouse cycles during boss cooldown windows for maximum profit.",
        "tips": [
          "Deposit excess Dalas into the Central Bank ATM to protect liquid cash from death penalty losses during open-world PvP."
        ]
      }
    ]
  },
  {
    "slug": "lucky-arrows",
    "title": "Stand Out Lucky Arrows Guide: Crafting, Rates & Odds Math",
    "category": "Starter",
    "description": "Complete Lucky Arrow guide for Roblox STAND OUT (UPDATE 1.5): verified 42.5% Epic / 34.0% Legendary / 22.1% Mythical / 1.5% Pinnacle odds, Workbench recipe (3x Mysterious), and Raid Shop token prices.",
    "readingTime": "6 min read",
    "updatedDate": "2026-12-04",
    "tableOfContents": [
      {
        "id": "lucky-rates",
        "title": "Drop Probabilities & 1.5% Pinnacle Math"
      },
      {
        "id": "crafting-recipe",
        "title": "Crafting Bench Materials & Recipes"
      },
      {
        "id": "map-spawns",
        "title": "Fixed World Spawn Coordinates & Timers"
      },
      {
        "id": "pity-system",
        "title": "Arrow Pity Counter & Guaranteed Rarity"
      },
      {
        "id": "when-to-use",
        "title": "When to Consume Your First Lucky Arrow"
      }
    ],
    "sections": [
      {
        "id": "lucky-rates",
        "title": "Drop Probabilities & 1.5% Pinnacle Math",
        "content": "The Lucky Arrow eliminates Rare Stands entirely while matching the cumulative Pinnacle probability of rolling 3 standard Mysterious Arrows (1 - 0.995^3 = 1.50%). There is no Common tier in STAND OUT; lowest natural arrow rarity is Rare, and UPDATE 1.5 displays in-game RNG percentages to two decimal places.",
        "table": {
          "headers": [
            "Stand Rarity",
            "Mysterious Arrow (Est.)",
            "Lucky Arrow (Official)",
            "Pool Advantage"
          ],
          "rows": [
            [
              "Pinnacle (SP, TW, KC, CD)",
              "~0.50%",
              "1.50%",
              "3x baseline rate"
            ],
            [
              "Mythical (White Album, Bad Co, etc.)",
              "~5.00%",
              "22.10%",
              "High-tier focus"
            ],
            [
              "Legendary (Silver Chariot, Emperor, etc.)",
              "~14.50%",
              "34.00%",
              "More than double baseline"
            ],
            [
              "Epic (Six Pistols, Kraft Work, etc.)",
              "~35.00%",
              "42.50%",
              "Most common floor"
            ],
            [
              "Rare (Tower of Gray, Beach Boy, etc.)",
              "~45.00%",
              "0.00% (Excluded)",
              "Completely eliminated"
            ]
          ]
        }
      },
      {
        "id": "crafting-recipe",
        "title": "Workbench Recipe & Raid Token Prices",
        "content": "You can craft Lucky Arrows directly at Big Chop's Garden Workbench using 3x Mysterious Arrows (no extra scrap or gold ingots needed per official Workbench recipes), or buy them cleanly using raid tokens.",
        "steps": [
          "Craft at Big Chop's Workbench: Combine 3x Mysterious Arrows = 1x Lucky Arrow.",
          "Train Raid Shop & Highway Star Shop: Purchase 1x Lucky Arrow for 17 Raid Tokens.",
          "Nijimura House Shop (25+): Purchase 1x Lucky Arrow for 21 Tokens.",
          "77 Rings Shop (45+): Purchase 1x Lucky Arrow for 40 Tokens.",
          "Free Quests & Codes: Claim +1 Lucky Arrow from Side Quest 'Number One' (Bricky) note: UPDATE 2 code 300KLIKESWOW (+4 Lucky Arrows) expired on Dec 25, 2026."
        ]
      },
      {
        "id": "map-spawns",
        "title": "World Drops, Trader & Bounties",
        "content": "Beyond crafting and raid shops, Lucky Arrows can drop from overworld spawn tables, event encounters, and quests. Once you accumulate 10 identical Lucky Arrows, you can even gamble all 10 with the Docks Wandering Trader for a randomized pool item.",
        "tips": [
          "Complete Distressed Designer's 'Affordable Bamboozle' (+5 Mysterious Arrows + First Clear +3) and feed leftover Mysterious Arrows directly into Lucky Arrow crafting."
        ]
      },
      {
        "id": "pity-system",
        "title": "Does Stand Out Have an Arrow Pity System?",
        "content": "No. Per official Studio Umbra probability documentation, STAND OUT uses independent Bernoulli trials with zero hidden pity counter—no roll guarantees a Pinnacle drop after X failed attempts. Lucky Arrows match 3 standard arrows specifically because 1 - (1 - 0.005)^3 = 1.49%, matching the published 1.50% odds.",
        "warning": "Before spending Lucky Arrows hunting Story-Locked Stands (Catch The Rainbow, Burning Down the House, Strength, Cinderella, Rolling Stones, Super Fly, Lyin' Eyes), complete Storyline Chapter 10 first or use Part Focus Arrows (Part 3 / Part 4 / Part 5)."
      },
      {
        "id": "when-to-use",
        "title": "When to Consume Your First Lucky Arrow",
        "content": "Never consume a Lucky Arrow when you do not possess an empty Stand Storage Slot. If you roll an exceptional Legendary like Magician's Red or Silver Chariot while aiming for a Pinnacle, you will want the option to store it at D'Arby's rather than being forced to discard it.",
        "tips": [
          "Stack a Part-specific Focus Item (like Part 3 Arrow Tip) with your Lucky Arrow to guarantee that any high-rarity pull matches your target JoJo part."
        ]
      }
    ]
  },
  {
    "slug": "bizarre-arrows",
    "title": "Bizarre Arrow Farming Guide: Train Raids & 4.4% Pinnacle Strategy",
    "category": "Endgame & Raids",
    "description": "Complete Bizarre Arrow guide for UPDATE 1.5: official 57.9% Legendary / 37.7% Mythical / 4.4% Pinnacle rates, 9x Mysterious Workbench craft, and Raid Shop prices.",
    "readingTime": "5 min read",
    "updatedDate": "2026-12-04",
    "tableOfContents": [
      {
        "id": "bizarre-rates",
        "title": "4.4% Pinnacle Rate & Rare Pool Elimination"
      },
      {
        "id": "raid-obtainment",
        "title": "Passione Train Raid Drop Conditions"
      },
      {
        "id": "crafting-formula",
        "title": "High-Tier Crafting Bench Blueprint"
      },
      {
        "id": "focus-rolling",
        "title": "Stacking Focus Items with Bizarre Arrows"
      },
      {
        "id": "cost-efficiency",
        "title": "Cost vs Probability Comparison"
      }
    ],
    "sections": [
      {
        "id": "bizarre-rates",
        "title": "4.4% Pinnacle Rate & Rare Pool Elimination",
        "content": "The Bizarre Arrow is the highest-tier general arrow in STAND OUT, matching 9 standard Mysterious Arrows for Pinnacle odds (4.40%) while excluding all Rare and Epic Stands completely. With White Album (Mythical) added in UPDATE 1.5 alongside Bad Company and The Hand, a 37.70% Mythical chance makes Bizarre Arrows devastating value.",
        "table": {
          "headers": [
            "Rarity Tier",
            "Bizarre Arrow Rate",
            "Included Highlights",
            "Comparison"
          ],
          "rows": [
            [
              "Pinnacle",
              "4.40%",
              "Star Platinum, The World, King Crimson, Crazy Diamond, Weather Report",
              "Matches 9 Mysterious Arrows"
            ],
            [
              "Mythical",
              "37.70%",
              "White Album, Bad Company, The Hand, Mandom, Highway Star",
              "Top chance for Mythicals"
            ],
            [
              "Legendary",
              "57.90%",
              "Silver Chariot, Emperor, Magician's Red, Death 13",
              "Floor outcome"
            ],
            [
              "Rare & Epic",
              "0.00%",
              "Completely Excluded",
              "Zero Rare/Six Pistols/Harvest rolls"
            ]
          ]
        }
      },
      {
        "id": "raid-obtainment",
        "title": "Raid Shops, Quests & Active Codes",
        "content": "Bizarre Arrows drop across major Raid token vendors (Level 25+ Nijimura House through Level 45+ 77 Rings) and side quests. You can currently claim +5 free Bizarre Arrows and 5,000 Dalas via active SBR UPDATE code ITSCHRISTMAS (WEATHERREPORT expired Dec 25, 2026).",
        "steps": [
          "Passione Train Raid (40+) & Highway Star Shop: Purchase for 33 Raid Tokens (cheapest shop price).",
          "Nijimura House Raid Shop (25+): Purchase for 63 Tokens while farming Part 4 materials.",
          "77 Rings Raid Shop (45+): Purchase for 80 Tokens alongside Pluck Sword components.",
          "Quests: Claim from Bricky's 'Number One' (+1), Old Lady's 'The Statue of Sorrow' (+1), and Angelo's 'Big Business' (+1)."
        ]
      },
      {
        "id": "crafting-formula",
        "title": "Workbench Recipe (9x Mysterious Arrows)",
        "content": "You can forge a Bizarre Arrow reliably at Big Chop's Garden Workbench using 9x Mysterious Arrows (or chain 3x Mysterious -> 1x Lucky if hunting Epics too). There is zero crafting failure RNG.",
        "warning": "Bizarre Arrows exclude Epics—if you want UPDATE 1.5's new Epic Stand Six Pistols, use Mysterious Arrow [Part 5] (11.88%) or a Lucky Arrow (42.5% Epic tier) instead!"
      },
      {
        "id": "focus-rolling",
        "title": "Choosing Between Bizarre Arrows & Part Focus Arrows",
        "content": "Focus items (Mysterious Arrow [Part 3], [Part 4], and [Part 5]) are separate arrows rather than modifiers stacked onto Bizarre Arrows. If you only want Star Platinum / TW (5% each on Part 3), Crazy Diamond (5% on Part 4), or King Crimson / White Album (5% KC / 11.88% WA on Part 5), craft Part Focus Arrows (15x Arrow Parts + 2x Steel + 1x Wood) instead of burning general Bizarre Arrows.",
        "tips": [
          "Bank any duplicate Pinnacle onto a Stand Storage Chip at D'Arby before rolling Bizarre Arrows."
        ]
      },
      {
        "id": "cost-efficiency",
        "title": "Cost vs Probability Comparison",
        "content": "From an economic standpoint, rolling 1 Bizarre Arrow ($50k + 3 Lucky Arrows) yields an expected Pinnacle rate equivalent to burning over 62 standard Mysterious Arrows. Factoring in the total exclusion of trash rolls, Bizarre Arrows represent the most time-efficient method for serious competitive PvP players.",
        "tips": [
          "Save your Bizarre Arrows for newly released Stand update patches when new Mythical and Pinnacle Stands are introduced to the banner."
        ]
      }
    ]
  },
  {
    "slug": "star-platinum",
    "title": "Star Platinum Stand Guide: Combos, Timestop & Rage Tech",
    "category": "Combat & Moves",
    "description": "Master Jotaro's Star Platinum in Stand Out. In-depth combo breakdown, Star Finger hit-confirms, Rage meter mechanics, and Time Stop damage caps.",
    "readingTime": "7 min read",
    "updatedDate": "2026-11-16",
    "tableOfContents": [
      {
        "id": "sp-overview",
        "title": "Star Platinum Role & Strengths"
      },
      {
        "id": "combo-routes",
        "title": "Optimal M1, Star Finger & Heavy Chains"
      },
      {
        "id": "rage-mechanic",
        "title": "Building & Expending the Rage Gauge"
      },
      {
        "id": "timestop-rules",
        "title": "Time Stop Activation, Damage Cap & Cooldown"
      },
      {
        "id": "sp-builds",
        "title": "Stat Allocation (Damage vs Ability Points)"
      }
    ],
    "sections": [
      {
        "id": "sp-overview",
        "title": "Star Platinum Role & Strengths",
        "content": "Star Platinum represents the gold standard of offensive close-range Stands in STAND OUT. Possessing superior baseline M1 light attack speed, heavy guardbreak power, mid-range projectile disruption via Star Finger, and game-deciding Time Stop capabilities, Jotaro's Stand dominates both 1v1 Ranked Duels and pass-through Raid burst rotations.",
        "tips": [
          "Star Platinum has the shortest startup recovery frames on standard light attacks, allowing you to win M1 trades against 90% of the roster."
        ]
      },
      {
        "id": "combo-routes",
        "title": "Optimal M1, Star Finger & Heavy Chains",
        "content": "Star Platinum's bread-and-butter combo relies on utilizing Star Finger (35s cooldown) as an unblockable combo extender. Chain 3 light attacks, cancel into Star Finger to stagger the enemy, dash forward, execute your full Ora Barrage (23s cooldown), and finish with an RMB Heavy strike to send opponents into wall-splat ragdoll.",
        "table": {
          "headers": [
            "Combo Sequence",
            "Input Keys",
            "Stun Window",
            "Damage Output"
          ],
          "rows": [
            [
              "Starter Hit-Confirm",
              "LMB -> LMB -> LMB",
              "0.8s Stun",
              "36 Base DMG"
            ],
            [
              "Mid-Combo Extender",
              "T (Star Finger)",
              "1.4s Stagger",
              "28 Base DMG + Extends"
            ],
            [
              "Sustained Barrage",
              "E (Ora Barrage)",
              "2.2s Lockout",
              "65 Multi-hit DMG"
            ],
            [
              "Guardbreak Finisher",
              "R (Heavy Slam)",
              "Wall Splat",
              "34 Guardbreak DMG"
            ]
          ]
        }
      },
      {
        "id": "rage-mechanic",
        "title": "Building & Expending the Rage Gauge",
        "content": "Taking sustained damage and landing heavy strikes fills Star Platinum's red Rage Meter. At 100% capacity, holding your Heavy Finisher unlocks the devastating Rage Finish, dealing 45 true damage that ignores physical armor and temporarily blinds the opponent's screen.",
        "warning": "The Rage Meter slowly decays after 8 seconds out of combat. Maintain aggression against blocking targets to preserve your full gauge."
      },
      {
        "id": "timestop-rules",
        "title": "Time Stop Activation, Damage Cap & Cooldown",
        "content": "Star Platinum awakens Time Stop (45s cooldown) upon reaching Level 50. Activating Time Stop freezes all entities, projectiles, and environmental timers within a 120-stud sphere for 4.5 seconds. STAND OUT implements a strict 50% max HP damage cap during frozen time to prevent one-shot kills, requiring players to set up positional traps rather than spamming raw attacks.",
        "steps": [
          "Position within 20 studs of your target.",
          "Press the Time Stop hotkey (H) to initiate the temporal freeze.",
          "Execute your combo up to the damage cap indicator.",
          "Position directly behind the target and queue a heavy finisher for the exact millisecond time resumes."
        ]
      },
      {
        "id": "sp-builds",
        "title": "Stat Allocation (Damage vs Ability Points)",
        "content": "For competitive PvP, allocate 80 points into Health, 85 points into Damage, and 60 points into Ability. The 60 Ability threshold reduces Star Finger and Barrage cooldowns significantly while maximizing Time Stop duration. Pair with Hamon (Jonathan Path) for enhanced physical strike multipliers.",
        "tips": [
          "Equip Jotaro's Trench Coat to gain an additional +10% Barrage damage and +5% sprint speed."
        ]
      }
    ]
  },
  {
    "slug": "the-world",
    "title": "The World Stand Guide: DIO Combos, Knife Volleys & Road Roller",
    "category": "Combat & Moves",
    "description": "Dominate with DIO's The World in Stand Out. Master knife throw trajectories, Road Roller guardbreaks, Muda barrage pressure, and vampire synergies.",
    "readingTime": "7 min read",
    "updatedDate": "2026-11-16",
    "tableOfContents": [
      {
        "id": "tw-overview",
        "title": "The World Combative Profile & Range"
      },
      {
        "id": "knife-volleys",
        "title": "Knife Throw Positioning & Trajectory"
      },
      {
        "id": "road-roller",
        "title": "Road Roller Landing Frames & Guardbreak"
      },
      {
        "id": "muda-barrage",
        "title": "Muda Barrage Pressure & Counter-Parry"
      },
      {
        "id": "dio-gear",
        "title": "Synergizing with DIO's Jacket & Boots"
      }
    ],
    "sections": [
      {
        "id": "tw-overview",
        "title": "The World Combative Profile & Range",
        "content": "The World is DIO's signature Close-to-Mid-Range offensive juggernaut. Mirroring Star Platinum in raw physical power, The World trades Star Finger's precision stun for devastating ranged Knife Volleys, aerial Stand Jump mobility, and the iconic Road Roller area-of-effect finisher.",
        "tips": [
          "The World possesses higher base sprint velocity and jump height than Star Platinum, excelling at aggressive dive-bomb engagements."
        ]
      },
      {
        "id": "knife-volleys",
        "title": "Knife Throw Positioning & Trajectory",
        "content": "Pressing Knife Throw (9s cooldown) fires a fan of 5 throwing daggers towards the player's crosshair. When activated during Time Stop, knives suspend themselves in midair around the target, homing inward simultaneously the instant time resumes to deal massive burst damage.",
        "table": {
          "headers": [
            "Skill Variant",
            "Cooldown",
            "Damage Output",
            "Special Properties"
          ],
          "rows": [
            [
              "Normal Knife Throw",
              "9s",
              "5x 6 DMG (30 total)",
              "Fast ranged poke & combo interrupt"
            ],
            [
              "Timestop Knife Volley",
              "Inside TS",
              "5x 10 DMG (50 total)",
              "Suspends in time, hits on resume"
            ],
            [
              "Muda Barrage",
              "23s",
              "68 Multi-hit DMG",
              "Heavy shield drain & clash superiority"
            ],
            [
              "Road Roller (3 Bars)",
              "40s",
              "85 Burst AOE DMG",
              "Guaranteed guardbreak on direct hit"
            ]
          ]
        }
      },
      {
        "id": "road-roller",
        "title": "Road Roller Landing Frames & Guardbreak",
        "content": "Road Roller is The World's 3-Bar EX ultimate. DIO leaps into the sky, summons a heavy industrial road roller, and slams it onto the ground with repeated punches. This move completely bypasses normal blocking shields, forcing opponents to use their Q-dash iframes at the precise moment of impact.",
        "warning": "Whiffing a Road Roller leaves DIO in 1.2 seconds of ground recovery frames, during which enemies can punish with unblockable heavy attacks."
      },
      {
        "id": "muda-barrage",
        "title": "Muda Barrage Pressure & Counter-Parry",
        "content": "The Muda Barrage deals rapid multi-hit damage that depletes enemy guard stamina within 1.5 seconds. If an opponent attempts to counter-barrage, The World's superior priority wins the clash if activated second, locking the enemy into hitstun.",
        "tips": [
          "Cancel your light attack combo immediately into Muda Barrage if the enemy blocks the first hit to force an instant guardbreak."
        ]
      },
      {
        "id": "dio-gear",
        "title": "Synergizing with DIO's Jacket & Boots",
        "content": "Equipping the complete DIO Gear Set (DIO's Jacket and DIO's Yellow Boots) grants a +15% damage bonus to all Knife Volleys and increases Time Stop duration by +1.0 second. Pair The World with the Vampire Sub-Ability to unlock blood healing and hyper-regeneration during combat.",
        "tips": [
          "Vampire users taking daylight damage can equip the Shadow Cloak to maintain full regeneration without environmental burning."
        ]
      }
    ]
  },
  {
    "slug": "king-crimson",
    "title": "King Crimson Stand Guide: Doppio Mode, Time Erase & Epitaph",
    "category": "Combat & Moves",
    "description": "Unleash Diavolo's King Crimson in Stand Out. Master Doppio phone stages, Time Erase invulnerability, Epitaph frame traps, and Donut heavy finishers.",
    "readingTime": "8 min read",
    "updatedDate": "2026-11-16",
    "tableOfContents": [
      {
        "id": "doppio-transition",
        "title": "Frog Phone Stages (1, 2, 3) to Boss Form"
      },
      {
        "id": "time-erase",
        "title": "Time Erase Iframes & Teleport Positioning"
      },
      {
        "id": "epitaph-counters",
        "title": "Epitaph Reading & Frame Trap Execution"
      },
      {
        "id": "donut-finisher",
        "title": "Donut Heavy Finisher Damage Scaling"
      },
      {
        "id": "raid-utility",
        "title": "Dodging World Boss Wipes with Time Erase"
      }
    ],
    "sections": [
      {
        "id": "doppio-transition",
        "title": "Frog Phone Stages (1, 2, 3) to Boss Form",
        "content": "King Crimson features a unique two-stage progression system. Players begin in Doppio Mode with a compact, hit-and-run moveset. By answering incoming Frog Phone calls during battle, Doppio progresses through Stage 1 (single Stand arm, pocket projectiles), Stage 2 (dual arms, desperate barrage), and Stage 3. Completing three calls awakens the Boss Form (Diavolo / King Crimson Alter Ego), unlocking the full power of Time Erase.",
        "table": {
          "headers": [
            "Form / Stage",
            "Prerequisites",
            "Key Abilities Unlocked",
            "Combat Stat Buff"
          ],
          "rows": [
            [
              "Doppio Stage 1",
              "Base spawn",
              "Pocket Projectiles, Epitaph Peek",
              "Standard baseline stats"
            ],
            [
              "Doppio Stage 2",
              "1 Phone Call",
              "Desperate Barrage, Double Arm Heavy",
              "+10% Melee Speed"
            ],
            [
              "Doppio Stage 3",
              "2 Phone Calls",
              "Tantrum Knockback, Extended Stun",
              "+15% Damage Scaling"
            ],
            [
              "Boss King Crimson",
              "3 Calls Complete",
              "Time Erase, Donut Strike, Court Awakening",
              "+25% All Stats & Full Moveset"
            ]
          ]
        }
      },
      {
        "id": "time-erase",
        "title": "Time Erase Iframes & Teleport Positioning",
        "content": "Time Erase (25s cooldown) is King Crimson's signature ability. Upon activation, the screen fractures into red temporal space for 4 seconds. During this window, Diavolo becomes completely untargetable, intangible, and immune to all incoming attacks (including Time Stop and raid wipes). Reposition directly behind your opponent and prepare an unblockable strike.",
        "steps": [
          "Activate Time Erase as the opponent commits to a heavy move or barrage.",
          "Sprint through the intangible space to position behind the enemy.",
          "Begin holding your LMB or Donut Finisher input before Time Erase expires.",
          "Land the back-attack the exact millisecond normal time resumes."
        ]
      },
      {
        "id": "epitaph-counters",
        "title": "Epitaph Reading & Frame Trap Execution",
        "content": "Epitaph (18s cooldown) activates a 2-second precognitive counter stance. If struck during this stance, Diavolo dodges behind the attacker with zero damage taken, leaving the opponent stuck in whiff recovery frames. This is the premier defensive counter in competitive STAND OUT.",
        "warning": "Epitaph cannot counter multi-directional environmental hazards or certain grab-type ultimate abilities. Time your stance carefully."
      },
      {
        "id": "donut-finisher",
        "title": "Donut Heavy Finisher Damage Scaling",
        "content": "The iconic Donut Finisher (R Heavy) thrusts King Crimson's arm completely through the opponent's torso. This attack deals 42 base physical damage, causes severe bleeding over 6 seconds, and shatters opponent guard shields on contact.",
        "tips": [
          "Pair the Donut Finisher with high Damage stat investment (85+ points) to execute low-health opponents below 25% HP instantly."
        ]
      },
      {
        "id": "raid-utility",
        "title": "Dodging World Boss Wipes with Time Erase",
        "content": "In endgame raid content like the Passione Train Raid, bosses execute full-screen instant-death mechanics. While other players must scramble for bunker cover, King Crimson users can simply pop Time Erase to ignore the wipe mechanic entirely, maintaining maximum boss DPS uptime.",
        "tips": [
          "Keep your Frog Phone calls topped off before initiating raid boss encounters to ensure immediate Boss Form availability."
        ]
      }
    ]
  },
  {
    "slug": "evolve-stands",
    "title": "Stand Evolution Guide: How to Get SPTW & TWAU in Stand Out",
    "category": "Progression",
    "description": "Complete guide on how to get SPTW (Star Platinum: The World) and TWAU in Roblox STAND OUT. View Level 50 requirements, Opal Rokakaka farming, moveset changes, and failure safeguards.",
    "readingTime": "6 min read",
    "updatedDate": "2026-11-19",
    "tableOfContents": [
      {
        "id": "evolution-overview",
        "title": "Evolution Requirements & Level 50 Cap"
      },
      {
        "id": "sp-to-sptw",
        "title": "How to Get SPTW: Star Platinum Awakening Ritual"
      },
      {
        "id": "tw-to-twau",
        "title": "How to Get TWAU: Diego Brando Transition"
      },
      {
        "id": "opal-roka",
        "title": "Finding and Consuming Opal Rokakaka (Opal Roka)"
      },
      {
        "id": "stat-preservation",
        "title": "Retaining Skill Mastery & Sub-Abilities"
      }
    ],
    "sections": [
      {
        "id": "evolution-overview",
        "title": "Evolution Requirements & Level 50 Cap",
        "content": "Evolving a base Stand into its pinnacle Evolution or Alternative Universe variant is the ultimate progression milestone in STAND OUT. To evolve your Stand, you must fulfill three non-negotiable requirements: 1. Reach the maximum character Level 50 cap; 2. Possess the base Stand (Star Platinum or The World); 3. Acquire 1x Opal Rokakaka mutation fruit. Consuming an Opal Rokakaka triggers an equivalent exchange awakening cutscene, permanently upgrading your moveset.",
        "table": {
          "headers": [
            "Base Stand",
            "Target Evolution",
            "Required Catalyst",
            "Level Prerequisite"
          ],
          "rows": [
            [
              "Star Platinum",
              "Star Platinum: The World (SPTW)",
              "1x Opal Rokakaka",
              "Level 50 Cap"
            ],
            [
              "The World",
              "The World: Alternative Universe (TWAU)",
              "1x Opal Rokakaka",
              "Level 50 Cap"
            ],
            [
              "Standless Human",
              "Jojosapiens",
              "Major Tom Research Quest",
              "Level 40 + 7,500 Catalog Sales"
            ]
          ]
        }
      },
      {
        "id": "sp-to-sptw",
        "title": "How to Get SPTW: Star Platinum Awakening Ritual",
        "content": "To get SPTW (Star Platinum: The World) in STAND OUT: 1. Reach at least character Level 50 (up to the current Level 100 cap); 2. Summon Star Platinum (press Q); 3. Hold an Opal Rokakaka in your active hotbar slot; 4. Click to eat the Opal Rokakaka. You will enter a 10-second awakening cutscene during which your Stand permanently transforms into SPTW.",
        "steps": [
          "Ensure your character has reached at least Level 50 (Level 100 cap gives 300 SP).",
          "Press Q to summon your base Star Platinum Stand.",
          "Select the Opal Rokakaka (Opal Roka) from your hotbar inventory.",
          "Click LMB to consume the fruit; your character will freeze in a 10-second stone petrification cutscene.",
          "Verify your new SPTW moveset in the ability menu and allocate your skill points (up to 300 SP at Level 100)."
        ]
      },
      {
        "id": "tw-to-twau",
        "title": "How to Get TWAU: Diego Brando Transition",
        "content": "To get TWAU (The World: Alternative Universe): 1. Reach at least Level 50 (up to Level 100 cap); 2. Summon The World; 3. Consume an Opal Rokakaka for a chance to morph into Diego Brando's Alternative Universe variant (TWAU).",
        "tips": [
          "TWAU excels at mid-range zoning and kiting, making it significantly stronger than base The World in open-world Gang Wars and territorial skirmishes."
        ]
      },
      {
        "id": "opal-roka",
        "title": "Finding and Consuming Opal Rokakaka (Opal Roka)",
        "content": "Opal Rokakaka (Opal Roka) is a mythical agricultural mutation fruit. It has a base 3.0%–3.5% mutation chance when harvesting standard Rokakaka seeds planted in a greenhouse pot with High-Grade Mineral Fertilizer, and drops from endgame raids.",
        "warning": "Do not eat an Opal Roka below Level 50 or while holding an ineligible Stand (like Beach Boy or Cinderella)."
      },
      {
        "id": "stat-preservation",
        "title": "Retaining Skill Mastery & Sub-Abilities",
        "content": "Unlike standard Rokakakas which reset your Stand or Sub-Ability, Stand Evolution preserves your Hamon or Vampire mastery and allocated stat points (up to 300 SP at Level 100) completely intact.",
        "tips": [
          "Visit the cosmetic boutique in downtown Honolulu to refine your facial enhancements after evolution to optimize your secondary passive stats."
        ]
      }
    ]
  },
  {
    "slug": "hamon",
    "title": "Hamon Mastery Guide: Lisa Lisa Quest, Breathing & Path Branches",
    "category": "Progression",
    "description": "Master Hamon in UPDATE 1.5: Lisa Lisa's 300-breath trial, new +10% breathing DR, 50% hybrid Stand scaling, Zeppeli Sendo Hamon Overdrive swap & Pluck synergy.",
    "readingTime": "6 min read",
    "updatedDate": "2026-12-19",
    "tableOfContents": [
      {
        "id": "hamon-obtainment",
        "title": "Lisa Lisa Mountain Trial & Questline"
      },
      {
        "id": "breathing-rhythm",
        "title": "Ripple Bar Management & Overdrive Breath"
      },
      {
        "id": "path-branches",
        "title": "Jonathan vs Caesar vs Zeppeli Specializations"
      },
      {
        "id": "vampire-killer",
        "title": "1.35x Damage Multiplier vs Vampire Users"
      },
      {
        "id": "hamon-combos",
        "title": "Chaining Zoom Punch into Stand Movesets"
      }
    ],
    "sections": [
      {
        "id": "hamon-obtainment",
        "title": "Lisa Lisa Mountain Trial & Questline",
        "content": "Hamon is the premier physical Sub-Ability in STAND OUT. To learn Hamon, your character must reach Level 25 and travel to the Highland Training Retreat on the O'ahu ridgeline. Speak with Master Lisa Lisa to begin the Hamon Trial: complete the breathing endurance trial and defeat the 3 Ripple Acolytes without using Stand abilities.",
        "steps": [
          "Reach Level 25 and bring 5,000 Dalas to the Mountain Monastery.",
          "Talk to Lisa Lisa to accept the \"Way of the Sun\" initiation quest.",
          "Maintain your breathing meter during the waterfall meditation minigame.",
          "Defeat the 3 Acolytes using basic martial arts strikes.",
          "Drink the Hamon Breathing Oil to permanently unlock the Ripple Bar."
        ]
      },
      {
        "id": "breathing-rhythm",
        "title": "Ripple Bar Management & Overdrive Breath",
        "content": "Hamon charges a golden Ripple gauge below your HP bar. In UPDATE 1.5 (November 29, 2026), Hamon breathing now also grants a +10% Damage Resistance boost—however, Stand users only gain HALF (50%) of breathing benefits (5% DR) and half of Hamon dash buffs compared to pure Hamon fighters.",
        "table": {
          "headers": [
            "Path Specialization",
            "Signature Move",
            "Combat Focus",
            "Best Stand Synergy"
          ],
          "rows": [
            [
              "Jonathan Path",
              "Sunlight Yellow Overdrive",
              "Raw physical burst & guardbreak",
              "Star Platinum, Kraft Work"
            ],
            [
              "Caesar Path",
              "Bubble Launcher & Cutter",
              "Ranged zoning & trap setup",
              "The World, November Rain"
            ],
            [
              "Zeppeli Path",
              "Zoom Punch & Sendo Wave",
              "Mid-range stun & combo extension",
              "Silver Chariot, Hermit Purple"
            ]
          ]
        }
      },
      {
        "id": "path-branches",
        "title": "Jonathan vs Caesar vs Zeppeli Specializations",
        "content": "Choose Jonathan (raw overdrive burst), Caesar (bubbles & lenses), or Zeppeli (mobility & spin). Following UPDATE 1.5: Jonathan Hamon no longer applies Hamon ripple procs onto Stand M1 swings, and Zeppeli Hamon Stand hybrids receive Sendo Hamon Overdrive instead of Sendo Wave Kick (whereas pure Zeppeli fighters retain Wave Kick). Additionally, sub-abilities deal 50% damage if cast mid-Stand barrage. Dec 8–10 updates: Zeppeli Hamon wall climb toggles with Ctrl while charged, and per the Dec 10 late hotfix Zeppeli's Kick only guard breaks while Hamon is charged.",
        "tips": [
          "Pure (Standless) Hamon builds keep the full +10% breathing damage resistance and full dash bonuses after UPDATE 1.5."
        ]
      },
      {
        "id": "vampire-killer",
        "title": "1.35x Damage Multiplier vs Vampire Users",
        "content": "Hamon channels the energy of the sun, making it the hard counter to Vampire players and undead raid bosses. All Hamon strikes inflict a massive 1.35x damage multiplier against Vampires, inflict burning sunlight DoT, and disable Vampire health siphon for 4 seconds.",
        "warning": "Missing your Hamon strikes leaves you drained of Ripple energy, leaving you vulnerable to Vampire ice freeze counters."
      },
      {
        "id": "hamon-combos",
        "title": "Chaining Zoom Punch into Stand Movesets",
        "content": "Zoom Punch (Zeppeli Path) extends your arm by 15 studs to deliver an instant stun. Use Zoom Punch as a surprise opener from outside enemy melee range, then immediately summon your Stand and chain into an Ora Barrage before the enemy recovers from hitstun.",
        "tips": [
          "Practice charging your Ripple bar during knockback recovery frames to keep your passive damage bonus active at all times."
        ]
      }
    ]
  },
  {
    "slug": "vampire",
    "title": "Vampire Sub-Ability Guide: Stone Mask, Blood Bar & Sunlight Gear",
    "category": "Progression",
    "description": "Master Vampire in UPDATE 1.5: Ancient Stone Mask (Train Shop/DIO), hybrid regen & dash nerfs, Vampiric Retaliation change, Vaporization Freeze execute & Shadow Cloak.",
    "readingTime": "6 min read",
    "updatedDate": "2026-12-19",
    "tableOfContents": [
      {
        "id": "stone-mask",
        "title": "Obtaining & Activating the Ancient Stone Mask"
      },
      {
        "id": "blood-meter",
        "title": "Blood Bar Drain Rate & M2 Siphon Mechanics"
      },
      {
        "id": "vampire-skills",
        "title": "Space Ripper Stingy Eyes & Vaporizing Freeze"
      },
      {
        "id": "sunlight-penalty",
        "title": "Surviving Daylight with the Shadow Cloak"
      },
      {
        "id": "vampire-synergies",
        "title": "Best Stand Pairings (The World, Death 13)"
      }
    ],
    "sections": [
      {
        "id": "stone-mask",
        "title": "Obtaining & Activating the Ancient Stone Mask",
        "content": "The Vampire Sub-Ability grants superhuman physical durability, passive health regeneration, and lethal blood-based techniques. To become a Vampire, obtain an Ancient Stone Mask from the Catacombs raid or purchase one from the Black Market Dealer for 15,000 Dalas. Equip the mask at night and click to trigger the bloody transformation cutscene.",
        "steps": [
          "Acquire an Ancient Stone Mask (Catacombs drop or Black Market purchase).",
          "Wait until in-game night time (between 20:00 and 06:00).",
          "Ensure your character has at least 50% health and no active Sub-Ability.",
          "Equip and activate the Stone Mask to transform into a Vampire."
        ]
      },
      {
        "id": "blood-meter",
        "title": "Blood Bar Drain Rate & M2 Siphon Mechanics",
        "content": "Vampires manage a Blood Reserve scaling up to 250 with Ability. In UPDATE 1.5 (Nov 29), Vampire regeneration and dash buffs were reduced/halved while using an active Stand, Vampiric Retaliation no longer breaks guard, and Vaporization Freezing Technique received updated visuals/audio alongside a 10% slower startup and the ability to execute low-HP opponents if knocked back during the freeze. [Ranked Only / Experimental — Dec 10]: Feeding from corpses in Ranked Mode still grants Blood, but no longer restores HP (open-world behavior remains unchanged).",
        "table": {
          "headers": [
            "Vampire Ability",
            "Resource / Mechanic",
            "Cooldown",
            "UPDATE 1.5 Effect"
          ],
          "rows": [
            [
              "Blood Drain",
              "Refills Blood + Heals",
              "18s",
              "Throws target & executes downed enemies cleanly"
            ],
            [
              "Space Ripper Stingy Eyes",
              "2 HP Cost",
              "12s",
              "Pressurized eye lasers (usable safely in ranged pokes)"
            ],
            [
              "Vaporization Freezing Technique",
              "Slowed 10% + Visual Rework",
              "18s",
              "Freezes target; executes low-HP foes when knocked back mid-freeze"
            ],
            [
              "Hypnosis",
              "Hold Command",
              "16s",
              "Follow/flee/drop/dance (blocked partially by Doom Repeller)"
            ],
            [
              "Vampiric Retaliation (2 EX)",
              "No Longer Guard Breaks",
              "60s",
              "Usable out of hitstun; no longer breaks blocking enemies post-1.5"
            ],
            [
              "Zombie Transformation (1 EX)",
              "Up to 3 Zombies",
              "—",
              "Raises nearby corpses at 30% HP/DMG"
            ]
          ]
        }
      },
      {
        "id": "vampire-skills",
        "title": "Space Ripper Stingy Eyes & Vaporizing Freeze",
        "content": "Space Ripper Stingy Eyes fires twin pressurized fluid beams from your eyes with near-instant projectile travel time, capable of sniping fleeing opponents across the district. Vaporizing Freeze acts as a counter-parry: when struck by physical attacks, your body instantly freezes the attacker's limbs, nullifying their combo.",
        "tips": [
          "Use Space Ripper Stingy Eyes to finish off low-health players who attempt to flee on rooftops or in cars."
        ]
      },
      {
        "id": "sunlight-penalty",
        "title": "Surviving Daylight with the Shadow Cloak",
        "content": "Direct sunlight is fatal to Vampires, dealing 5% max HP damage every second during daytime. To survive daylight, players must equip the protective Vampire Cloak (or Shadow Cloak). Following the Nov 16 update, your protective cloak stays securely equipped until you lose 25% of your HP in combat, followed by a 20-second grace window upon re-equipping during which the cloak cannot be knocked off by enemy hits. Wall-walking has also been officially restored for pure Vampires.",
        "warning": "Taking off your Shadow Cloak during broad daylight will cause your character to burst into flames within 2 seconds. Never unequip it outside."
      },
      {
        "id": "vampire-synergies",
        "title": "Best Stand Pairings (The World, Death 13)",
        "content": "The Vampire Sub-Ability synergizes exceptionally with DIO's The World (canonically mirroring DIO's vampiric biology) and Death 13. The combination of The World's Time Stop with Vampire Blood Drain allows guaranteed, risk-free health replenishment during frozen time.",
        "tips": [
          "Vampire health regeneration continues even while blocking, allowing you to turtle against barrages and out-sustain opponents."
        ]
      }
    ]
  },
  {
    "slug": "raids",
    "title": "Stand Out Raids Guide: All 6 Raids, Shops, Drops & EXP Buffs (UPDATE 2)",
    "category": "Endgame & Raids",
    "description": "Master all 6 Raids in STAND OUT (UPDATE 2): Nijimura House (25+), Highway Star (35+), Passione Train (40+), 77 Rings (45+ w/ Part 1 Dio), Tropical Underworld (50+), and Dio's Castle (65+).",
    "readingTime": "10 min read",
    "updatedDate": "2026-12-07",
    "tableOfContents": [
      {
        "id": "raid-entry",
        "title": "All 6 Raids Compared (Entry Levels & Shops)"
      },
      {
        "id": "party-composition",
        "title": "Ideal Team Roles (Tank, DPS, Support)"
      },
      {
        "id": "boss-phases",
        "title": "Train & New UPDATE 2 Raid Mechanics"
      },
      {
        "id": "exclusive-drops",
        "title": "DIO's Diary, Ihe Spear, Pure Mode & Stand Chips"
      },
      {
        "id": "wipe-prevention",
        "title": "Revives, Invasions & EXP Multiplier Buffs"
      }
    ],
    "sections": [
      {
        "id": "raid-entry",
        "title": "All 6 Raids: Nijimura House (25+) Through Dio's Castle (65+)",
        "content": "Speak with Donatello near the Museum of Oahu park to queue Bizarre Adventure Raids. UPDATE 2 (Dec 5–6, 2026) added two endgame raids—Tropical Underworld / Tropic Underworld (50+) and Dio's Castle (65+)—boosted ALL raids' Normal mode EXP by +15% and Hard mode EXP by +5%, replaced 77 Rings Stage 5's boss with Part 1 Dio (+ DIO's Diary), and added new raid drops including Ghiaccio's Glasses, Prosciutto's Necklace, and Okuyasu's Money Sign. Remember Normal raids carry a 25m cooldown and Hard raids 20m (losses never trigger cooldowns).",
        "table": {
          "headers": [
            "Raid Name",
            "Rec. Level",
            "Notable Bosses / Content",
            "Confirmed Drops & Shop Highlights"
          ],
          "rows": [
            [
              "Nijimura House Raid",
              "Level 25+",
              "Okuyasu (Exterior) & Keicho Nijimura (Attic)",
              "Okuyasu's Money Sign (UPDATE 2), Part 4 Arrow (57T), Keicho's Bow/Earrings (100T), CD Chip (200T)"
            ],
            [
              "Highway Star Raid",
              "Level 35+",
              "Yuya Fungami / Highway Star + Nurse NPCs",
              "Part 5 Arrow (40T), Lucky (17T), Bizarre (33T), Highway Star Chip (200T)"
            ],
            [
              "Passione Train Raid",
              "Level 40+",
              "Prosciutto (The Grateful Dead) & Pesci",
              "Prosciutto's Necklace & Ghiaccio's Glasses (UPDATE 2), Pesci's Jacket (25T), KC Chip (200T)"
            ],
            [
              "77 Rings Raid",
              "Level 45+",
              "Tarkus (Stage 3) & Part 1 Dio (Stage 5 Shrine)",
              "DIO's Diary & Part 1 Dio Brando Jacket/Pants (UPDATE 2), Tarkus's Helmet (+12% DR), Shadow Cloak, Stone Mask"
            ],
            [
              "Tropical Underworld (Tropic Underworld)",
              "Level 50+",
              "UPDATE 2 50+ Raid (Donatello queue)",
              "Pure Stand Mode drops, Ihe spear weapon, Mysterious Doctor Gear (Shop stock/rates: Not officially published)"
            ],
            [
              "Dio's Castle",
              "Level 65+",
              "Part 1 Castle Gauntlet (Dec 6: fewer waves, knife/vamp NPCs, buffed Dio / nerfed solo)",
              "12 Accessories incl. Bruford Set, Eijkman Pieces, Doobie Pieces, Part 1 Dio Jacket/Pants & Sinful Hat (Shop: Not officially published)"
            ]
          ]
        }
      },
      {
        "id": "party-composition",
        "title": "Ideal Team Roles (Tank, DPS, Support)",
        "content": "Attempting Lv50–65+ raids with 4 glassy DPS builds leads to fast wipes. Ideal squads balance frontline mitigation, burst damage, and sustain: 1 Tank (White Album or Yellow Temperance), 2 DPS (Weather Report, Star Platinum, The World, or King Crimson), and 1 Support (Crazy Diamond or Mysterious Doctor Gear healer).",
        "tips": [
          "For Deep Dive Walkthroughs, read our dedicated Tropic / Tropical Underworld (50+) and Dio's Castle (65+) raid guides."
        ]
      },
      {
        "id": "boss-phases",
        "title": "Train & New UPDATE 2 Raid Mechanics",
        "content": "In Passione Train, climb luggage racks during Prosciutto's Withering Mist and hide behind bulkheads during Pesci's hook. In Dio's Castle (65+), December 6 hotfixes streamlined some encounters into fewer waves (mixing in knife and vampire NPCs), gave the Dio boss more multi-hit combos while lowering solo difficulty so solo clears stay viable, and fixed Invader wins.",
        "steps": [
          "Train Phase: Douse teammates with Ice Water buckets during Withering Mist and grab Ghiaccio's Glasses / Prosciutto's Necklace.",
          "77 Rings Phase: Beware Stage 5 Part 1 Dio's vampiric pressure; bring Jonathan/Zeppeli Hamon for bonus undead damage (Tarkus floor bug fixed Dec 6).",
          "Dio's Castle Phase: Bring Flashlight for dark rooms, watch thunder/blade threats from Eijkman & Bruford sets, and respect buffed Dio combos."
        ]
      },
      {
        "id": "exclusive-drops",
        "title": "DIO's Diary, Ihe Spear, Pure Mode & Stand Chips",
        "content": "UPDATE 2 dramatically expanded raid chase rewards: 77 Rings gained DIO's Diary (+5 Ability, +2 Strength, +2 Health, Menacing Pose +15%) plus separate Part 1 Dio Brando Jacket/Pants drops and shop entries; Tropical Underworld drops Pure Stand Mode, the Strength-scaling Ihe spear, and Mysterious Doctor Gear; and Dio's Castle drops 12 documented accessories. Exact drop percentages for UPDATE 2 items and Tropical Underworld / Dio's Castle Shop prices remain Not officially published.",
        "warning": "Players who lose all lives before the boss falls forfeit full clear payout—play carefully and use Universal Evasive defensively."
      },
      {
        "id": "wipe-prevention",
        "title": "Revive Stations & Squad Positioning",
        "content": "Each raid instance provides a shared pool of 3 Squad Revives. If a teammate is downed, approach their avatar and hold E for 5 seconds to revive them without consuming a team life. Designate the Support player as the primary combat medic.",
        "tips": [
          "Never stack all 4 players in one corner of the train car; wide AOE sweeps can wipe the entire team in a single blow."
        ]
      }
    ]
  },
  {
    "slug": "bosses",
    "title": "Stand Out Bosses Guide: Weather Report, Part 1 Dio, Bruford & Drops",
    "category": "Progression",
    "description": "Defeat every Boss in Stand Out (UPDATE 2): Weather Report World Boss, Part 1 Dio Brando, Bruford, Eijkman, Donatello, Hawaii Warrior, Wandering Trader, Jotaro & DIO.",
    "readingTime": "8 min read",
    "updatedDate": "2026-12-07",
    "tableOfContents": [
      {
        "id": "world-boss-timers",
        "title": "Boss Roster, World Bosses & UPDATE 2 Foes"
      },
      {
        "id": "telegraph-counters",
        "title": "Recognizing Red AOE Indicators & Parries"
      },
      {
        "id": "solo-vs-squad",
        "title": "Solo Kite Tactics vs Group Burst Strategies"
      },
      {
        "id": "boss-loot-tables",
        "title": "Rare Accessory & Material Drop Rates"
      },
      {
        "id": "bounty-stacking",
        "title": "Stacking Daily Phone Bounties with Bosses"
      }
    ],
    "sections": [
      {
        "id": "world-boss-timers",
        "title": "Boss Roster, Event Bosses & UPDATE 2 Additions",
        "content": "UPDATE 2 added the overworld Weather Report World Boss alongside five new Trello Enemy/Boss cards tied to 77 Rings and the new raids: Dio Brando (Part 1 Vampire), Bruford (Pluck + Vampire), Eijkman (Spear + Vampire), Donatello (Under World), and Hawaii Warrior (Ihe spear). Like Jotaro (Day, 800 HP) and DIO (Night, 1000 HP), Weather Report World Boss drops scale directly with the damage you deal (spawn chance/cooldowns remain Not officially published).",
        "table": {
          "headers": [
            "Boss / Encounter",
            "Trigger / Location",
            "Recommended Lv",
            "Confirmed Drops / Purpose"
          ],
          "rows": [
            [
              "Weather Report (World Boss)",
              "World Event Spawn (timer/condition: Not officially published; Dec 6 personal rainbow FPS fix)",
              "Level 50+",
              "Damage-scaled: Weather Report's Jacket, Pants & Stand Chip"
            ],
            [
              "Dio Brando (Part 1 Vampire)",
              "77 Rings Stage 5 Shrine (replaces old shrine boss) & Dio's Castle (65+)",
              "Level 45–65+",
              "Dio Brando's Jacket/Pants (Part 1) & DIO's Diary (77 Rings)"
            ],
            [
              "Bruford & Eijkman",
              "Dio's Castle Raid (Bruford: Pluck + Vamp; Eijkman: Spear + Vamp)",
              "Level 65+",
              "Bruford Set & Diadem; Eijkman's Armor & Leggings"
            ],
            [
              "Donatello & Hawaii Warrior",
              "Tropical Underworld (50+) — Under World & Ihe Spear",
              "Level 50+",
              "Pure Stand Mode, Ihe weapon spear & Mysterious Doctor Gear"
            ],
            [
              "Wandering Trader",
              "Docks World Event ('I WANNA TALK TO THE MANAGER')",
              "Level 35+",
              "Merchant Hat, Merchant Pants & Merchant Jacket (Merchant Set)"
            ],
            [
              "Okuyasu & Keicho Nijimura",
              "Nijimura House Raid (Donatello Queue)",
              "Level 25+",
              "Okuyasu's Money Sign + Raid Tokens for Part 4 Arrow (57) & Keicho Set"
            ],
            [
              "Crazy Theorist (Mandom)",
              "The Honored One Quest Climax (Clock Tower)",
              "Level 40+",
              "Progression fight unlocking Docks dumpster -> Six Eyes & Tinfoil Hat"
            ],
            [
              "Jotaro (800 HP) / DIO (1000 HP)",
              "Day (Jotaro) / Night (DIO) World Spawns (timers: Not officially published)",
              "Level 40+",
              "Damage-scaled: Jotaro Set / SP Chip · DIO Set / Stone Mask / TW Chip"
            ],
            [
              "Tarkus & Prosciutto",
              "77 Rings Stage 3 / Passione Train Raid (40+)",
              "Level 40–45+",
              "Tarkus's Helmet (+12% DR), Pluck parts · Prosciutto's Necklace & Ghiaccio's Glasses"
            ]
          ]
        }
      },
      {
        "id": "telegraph-counters",
        "title": "Recognizing Red AOE Indicators & Parries",
        "content": "All world boss heavy attacks display bright red telegraph markers on the ground 1.5 seconds before impact. Never attempt to standard block red telegraph attacks; they are guaranteed guardbreaks that stagger your character for 3 seconds. Following the Nov 15 combat balance update, the evasive skill cooldown on EVERY boss in the game was increased by 6.0 seconds, opening up much larger punish windows after dodging. Slaying any world boss also immediately restores 100% of your maximum health.",
        "tips": [
          "The SWAT Captain's Riot Shield slam can be Perfect Blocked by tapping F the millisecond his shield flashes yellow."
        ]
      },
      {
        "id": "solo-vs-squad",
        "title": "Solo Kite Tactics vs Group Burst Strategies",
        "content": "Soloing world bosses requires long-range projectile kiting with Stands like Emperor, The Sun, or Beyond the Sea. Maintain a 40-stud gap, fire your ranged volleys, and jump over ground shockwaves. For groups, have a tank pull the boss against a wall while DPS players unleash continuous heavy combos into the boss's back.",
        "steps": [
          "Tank initiates aggro with a heavy strike and backs into a corner.",
          "DPS players position behind the boss to trigger back-attack damage bonuses (+20%).",
          "When red telegraph appears, all players dash backward simultaneously.",
          "Re-engage as soon as the boss's attack animation completes."
        ]
      },
      {
        "id": "boss-loot-tables",
        "title": "Rare Accessory & Material Drop Rates",
        "content": "Boss loot drops directly into the inventory of every player who contributes at least 5% total damage. Drop rates for signature accessories average 15%, while Meteorite Scrap and Mysterious Arrows have a 100% drop rate.",
        "warning": "Dealing less than 5% damage will disqualify you from receiving boss drops, even if you are in the same party."
      },
      {
        "id": "bounty-stacking",
        "title": "Stacking Daily Phone Bounties with Bosses",
        "content": "Before engaging any world boss, check the Bounties App on your Smartphone. If the SWAT Captain or Bobby Jean appears on the daily target list, accepting the bounty prior to the kill awards an additional $10,000 Dalas and 15,000 EXP upon boss defeat.",
        "tips": [
          "Coordinate server hops with your Gang to kill multiple world bosses back-to-back across different instances."
        ]
      }
    ]
  },
  {
    "slug": "storyline",
    "title": "Stand Out Storyline Walkthrough: Full 54-Chapter Campaign Guide",
    "category": "Progression",
    "description": "Complete walkthrough for all 54 Storyline chapters in Roblox STAND OUT. Rohan Villa Heist, Diamotch watch theft, hospital MRI infiltration, megayacht raid, and Lava Rock mystery.",
    "readingTime": "14 min read",
    "updatedDate": "2026-11-24",
    "tableOfContents": [
      {
        "id": "campaign-overview",
        "title": "Main Campaign Overview & Act Structure"
      },
      {
        "id": "act-1-rohan-villa",
        "title": "Act I: Honolulu Streets & Rohan Villa Heist (Ch. 1-14)"
      },
      {
        "id": "act-2-diamotch-howler",
        "title": "Act II: Diamotch Watch & HOWLER Land Deeds (Ch. 15-28)"
      },
      {
        "id": "act-3-hospital-mri",
        "title": "Act III: Hospital Infiltration & Bobby Jean (Ch. 29-41)"
      },
      {
        "id": "act-4-megayacht-climax",
        "title": "Act IV: Megayacht Raid & Key West Finale (Ch. 42-54)"
      },
      {
        "id": "storyline-bosses",
        "title": "Storyline Boss Tactics & Evasion Strategies"
      },
      {
        "id": "campaign-rewards",
        "title": "Campaign Completion Rewards & Endgame Transition"
      }
    ],
    "sections": [
      {
        "id": "campaign-overview",
        "title": "Main Campaign Overview & Act Structure",
        "content": "Roblox STAND OUT's primary narrative campaign spans 54 core storyline chapters structured across four dramatic Acts set in modern Hawaii (Part 9 inspired). Progressing through the main storyline is the fastest method to level up from Level 1 to Level 50+, unlocking essential quality-of-life systems including the Huber Taxi Travel app on your smartphone, Stand Storage Chips, Sub-Ability slots, and access to endgame Raids (Highway Star, Train, and 77 Rings). You can inspect every individual quest requirement, objective, and reward in our comprehensive Quests Database at /quests/.",
        "tips": [
          "Always activate the local Payphone or Fast Travel station near each quest hub to cut down cross-city running time.",
          "If you ever get separated from your quest objective, open your Phone (P) or Quest Log (L) to track the active gold waypoint beacon."
        ]
      },
      {
        "id": "act-1-rohan-villa",
        "title": "Act I: Honolulu Streets & Rohan Villa Heist (Ch. 1-14)",
        "content": "Act I introduces Jodio Joestar, Dragona, Paco, and team coordinator Meryl Mei Qi at the high school. After proving your street combat abilities against local corrupt police officers and gang thugs in Chapters 1-6, Meryl briefs the squad on the primary objective: infiltrating the secluded luxury villa belonging to the renowned Japanese mangaka Rohan Kishibe. Chapters 7-14 guide players through scaling the villa cliffs, disabling exterior security cameras, evading robotic patrol hounds, and securing the 24-carat natural raw diamond from the villa's reinforced display safe.",
        "steps": [
          "Chapter 1-3: Complete the Hey Ya! tutorial and defeat the corrupt precinct cops in Downtown Honolulu.",
          "Chapter 4-6: Meet Meryl Mei Qi at the high school guidance office to accept the crew initiation assignment.",
          "Chapter 7-10: Drive to the Diamond Head cliffside estate and bypass the estate's motion-sensor floodlights.",
          "Chapter 11-14: Infiltrate the master studio, defeat the Heavens Door automated defense manifestations, and extract the raw diamond."
        ],
        "tips": [
          "During the villa stealth segment, use crouch (C) behind display counters to avoid triggering the laser alarm grid.",
          "Completing Chapter 14 awards 3,500 Dalas, 1 Lucky Arrow, and the Pink Dark Boy Sketchbook accessory."
        ]
      },
      {
        "id": "act-2-diamotch-howler",
        "title": "Act II: Diamotch Watch & HOWLER Land Deeds (Ch. 15-28)",
        "content": "Following the villa extraction, Act II shifts focus to tracing the origins of the mysterious Lava Rock acquired alongside the diamond. The crew must appraise the high-end Diamotch luxury watch at the Waikiki jewelry boutique (Chapters 15-18). However, Charming Man ambushes the boutique, utilizing sand-camouflage mimicry that tests your parry and aerial evasion skills. After neutralizing Charming Man and bringing him into the alliance, Chapters 19-28 lead into investigating HOWLER Company's fraudulent infrastructure land deeds across Oahu.",
        "steps": [
          "Chapter 15-18: Deliver the Diamotch watch to the appraisal boutique in Waikiki Shopping Plaza.",
          "Chapter 19-21: Defeat Charming Man in the rooftop alley shootout by timing parries against his dagger burst flurry.",
          "Chapter 22-25: Infiltrate the HOWLER Land Registry office in Honolulu Civic Center to retrieve cadastral survey maps.",
          "Chapter 26-28: Ambush HOWLER enforcers in the mountain industrial quarry to intercept land development documents."
        ],
        "warning": "Charming Man's sand dash leaves invisible slivers that blind your screen for 2.5 seconds if hit without blocking."
      },
      {
        "id": "act-3-hospital-mri",
        "title": "Act III: Hospital Infiltration & Bobby Jean (Ch. 29-41)",
        "content": "In Act III, Usagi Arakaki falls severely ill after exposure to microscopic enemy Stand vectors, forcing the team to infiltrate Honolulu Memorial Hospital. Chapters 29-34 involve stealthily navigating patient wings, retrieving sterile diagnostic medical equipment, and securing the MRI scanning room. Chapters 35-41 escalate into one of the campaign's most demanding boss encounters against Bobby Jean and his Stand 'Glory Days', who manipulates bullet velocities inside the enclosed magnetic MRI chamber.",
        "steps": [
          "Chapter 29-32: Escort Usagi into Honolulu Memorial Hospital triage and obtain pharmacy clearance codes.",
          "Chapter 33-36: Secure the diagnostic radiological suite while fending off automated medical drones.",
          "Chapter 37-41: Defeat Bobby Jean inside the MRI chamber by utilizing magnetic line-of-sight columns and exploiting reload windows."
        ],
        "tips": [
          "Bobby Jean's slowed bullets can be guardbroken or dodged with Stand Jump (T); never stand still when he fires his magnum.",
          "Defeating Bobby Jean drops the Glory Days Holster accessory and 18,000 EXP."
        ]
      },
      {
        "id": "act-4-megayacht-climax",
        "title": "Act IV: Megayacht Raid & Key West Finale (Ch. 42-54)",
        "content": "The climactic fourth Act moves the battle offshore. The crew commandeers high-speed offshore powerboats to intercept HOWLER's fortified megayacht cruising through territorial waters (Chapters 42-47). Players must clear multi-deck security squads, disable the ship's dual engine turbines, and survive Bags Groove's internal organ attacks. Chapters 48-54 culminate in the dramatic confrontation at the offshore Key West lighthouse sanctuary, unlocking the true resonance mechanism of the Lava Rock.",
        "steps": [
          "Chapter 42-45: Board the megayacht lower hull, disable engine room coolant pumps, and secure the lower bilge.",
          "Chapter 46-49: Ascend the upper staterooms, neutralize heavy bodyguards, and destroy Bags Groove injection nodes.",
          "Chapter 50-54: Final boss confrontation at the Key West cliffside lighthouse; unlock the Lava Rock resonance."
        ],
        "tips": [
          "Equip high AoE stands like Star Platinum, Magician's Red, or King Crimson to clear the crowded yacht corridors quickly.",
          "Finishing Chapter 54 rewards the permanent Lava Rock item, 1 Stand Storage Chip, and unlocks the 77 Rings Raid."
        ]
      },
      {
        "id": "storyline-bosses",
        "title": "Storyline Boss Tactics & Evasion Strategies",
        "content": "Storyline bosses possess hyper-armor phases and specialized guardbreak mechanics that punish standard combo spam. For Rohan (Ch. 14), avoid his direct line-of-sight to prevent Heaven's Door page immobilizations. For Charming Man (Ch. 21), hold guard against his triple slash and punish the 1.2s recovery delay with heavy knockbacks. For Bobby Jean (Ch. 41), memorize his bullet velocity changes: when purple distortion halos appear, bullets travel at 30% speed and detonate upon proximity—use Q-dash invulnerability frames to cross hazard zones safely.",
        "steps": [
          "Recognize boss telegraph animations (red ground circles and blue eye flashes).",
          "Do not waste your Universal Evasive (Space during hitstun) on light combo openers; save it for boss ultimate strings.",
          "Use high-scaling ranged projectiles or parry-counters to interrupt long channel animations."
        ]
      },
      {
        "id": "campaign-rewards",
        "title": "Campaign Completion Rewards & Endgame Transition",
        "content": "Clearing all 54 storyline chapters provides over 120,000 total EXP (taking a fresh character from Level 1 straight to the Level 50+ threshold), approximately 35,000 Dalas, 3 Mysterious Arrows, 1 Lucky Arrow, 2 Stand Storage Expansion Chips, and the essential Lava Rock quest item. Once completed, your character is fully equipped with 150+ Stat Points, unlocking immediate entry into Highway Star Raid (Level 35+), 77 Rings Raid (Level 50+), and Ranked 1v1 PvP Arena matchmaking at /best-stands/.",
        "tips": [
          "Allocate your newly earned 150+ stat points into your Stand's primary scaling attribute (Damage or Ability) using our Stats Guide at /stats/.",
          "Visit Daniel J. D'Arby in the Royal Palm Casino cellar with your new Dalas to unlock additional Stand storage slots."
        ]
      }
    ]
  },
  {
    "slug": "crafting",
    "title": "Stand Out Crafting Guide: Workbenches, Recipes & Materials",
    "category": "Economy",
    "description": "Complete Workbench crafting recipes in STAND OUT (UPDATE 1.5): Mysterious/Lucky/Bizarre Arrows, Part 3/4/5 Focus Arrows, Mysterious Rock, Pluck Sword, and Doom Repeller.",
    "readingTime": "6 min read",
    "updatedDate": "2026-12-04",
    "tableOfContents": [
      {
        "id": "crafting-benches",
        "title": "Workbench Locations Across the City"
      },
      {
        "id": "resource-nodes",
        "title": "Gathering Steel Ingot, Scrap & Refined Glass"
      },
      {
        "id": "arrow-recipes",
        "title": "Crafting Lucky Arrows & Bizarre Arrows"
      },
      {
        "id": "accessory-crafting",
        "title": "Shadow Cloak, Heavy Boots & Garden Pots"
      },
      {
        "id": "crafting-economy",
        "title": "Profit Margins on Crafting vs Selling Raw Mats"
      }
    ],
    "sections": [
      {
        "id": "crafting-benches",
        "title": "Workbench Locations Across the City",
        "content": "Workbenches (such as Big Chop's Garden Workbench) handle every Stand Arrow, Part Focus Arrow, weapon, and accessory recipe. Per UPDATE 1.5, crafting now automatically consumes your lowest-tier Rokakaka fruit first so valuable S/SSS fruits aren't wasted.",
        "table": {
          "headers": [
            "Crafted Item",
            "Exact Workbench Recipe",
            "Notes & Tips"
          ],
          "rows": [
            [
              "Mysterious Arrow",
              "3x Arrow Parts + 2x Steel Ingots + 1x Wood",
              "Baseline Stand summoning arrow"
            ],
            [
              "Lucky Arrow",
              "3x Mysterious Arrows",
              "Excludes Rare tier (1.50% Pinnacle)"
            ],
            [
              "Bizarre Arrow",
              "9x Mysterious Arrows",
              "Excludes Rare & Epic (4.40% Pinnacle / 37.70% Mythical)"
            ],
            [
              "Mysterious Arrow [Part 3]",
              "15x Arrow Parts + 2x Steel Ingots + 1x Wood",
              "5% SP / 5% TW; 11.25% other 8 Part 3 Arrow Stands"
            ],
            [
              "Mysterious Arrow [Part 4]",
              "15x Arrow Parts + 2x Steel Ingots + 1x Wood",
              "5% Crazy Diamond; 11.88% other 8 Part 4 Arrow Stands"
            ],
            [
              "Mysterious Arrow [Part 5]",
              "15x Arrow Parts + 2x Steel Ingots + 1x Wood",
              "5% King Crimson; 11.88% other 8 Part 5 Stands (incl. Six Pistols & White Album)"
            ],
            [
              "Mysterious Rock (Part 9)",
              "15x Arrow Parts",
              "11.11% equal chance across all 9 Part 9 Stands"
            ],
            [
              "Doom Repeller (Accessory)",
              "10x Steel Ingot + 5x Arrow Part + 1x Poop + 1x Rokaka + 1x Crumpled Tinfoil Hat",
              "+6 Abil, +4 Str, Aware, 40s Repel, Uninterested (uses lowest-tier Roka first!)"
            ],
            [
              "Pluck Sword",
              "Pluck Blade + Pluck Guard + Pluck Handle",
              "Materials farmed in 77 Rings Raid (45+)"
            ]
          ]
        }
      },
      {
        "id": "resource-nodes",
        "title": "Gathering Steel Ingot, Scrap & Refined Glass",
        "content": "Materials spawn naturally throughout the city and drop from defeated hostile mobs. Scrap Metal is harvested by striking abandoned vehicles in the Industrial District with heavy attacks. Steel Ingots and Gold Ingots drop from mineral nodes in the Mountain Caves. Silk Cloth and Refined Glass are sold by the Harbor Merchant.",
        "steps": [
          "Equip a pickaxe or heavy Stand (like Kraft Work or Star Platinum).",
          "Travel to the Industrial Scrap Yard to harvest 10 Scrap Metal.",
          "Mine the gold-veined ore rocks inside the Mountain Caves for 3 Gold Ingots.",
          "Bring materials to the Advanced Workbench to begin crafting."
        ]
      },
      {
        "id": "arrow-recipes",
        "title": "Crafting Lucky, Bizarre & Focus Arrows Efficiently",
        "content": "Farm Arrow Parts from Meteorites, Metal Detecting along beaches, Money Transport SWAT vans (+6 Arrow Parts + $10,000), and Raid Token Shops (8 Tokens for 4x Parts). Combine every 3 Mysterious Arrows into 1 Lucky Arrow, or save 15 Arrow Parts + 2 Steel + 1 Wood to guarantee your preferred JoJo Part focus arrow!",
        "tips": [
          "Check Wandering Trader at The Docks if you have 10 surplus Mysterious, Lucky, or Bizarre Arrows to trade for rare rolled items."
        ]
      },
      {
        "id": "accessory-crafting",
        "title": "Shadow Cloak, Heavy Boots & Garden Pots",
        "content": "Craftable accessories provide essential gameplay utility. The Shadow Cloak is mandatory for Vampire players to avoid sunlight burning, while Heavy Boots provide +15% knockback resistance against barrage clashing. High-Yield Garden Pots increase crop mutation rates by +1.5%.",
        "warning": "Failing to maintain durability on crafted accessories causes them to break during combat. Repair gear regularly using Steel Ingots."
      },
      {
        "id": "crafting-economy",
        "title": "Profit Margins on Crafting vs Selling Raw Mats",
        "content": "Selling raw Scrap Metal to merchants yields only $50 Dalas per piece. However, crafting that scrap into Lucky Arrows and selling them to other players via the Player Trade Hub nets upwards of $35,000 Dalas per arrow—a 700% value markup.",
        "tips": [
          "Always craft raw materials into finished goods before trading on the player market."
        ]
      }
    ]
  },
  {
    "slug": "gardening",
    "title": "Gardening Profit Strategy: Jar Packaging, Rain Boost & Night Roka Sales",
    "category": "Economy",
    "description": "Maximize Dalas farming profits in STAND OUT: +20% Jar Packaging math, Texts Garden Delivery haggling, +20% Rain speed timing, Fruit Company bases, and surviving Big Chop night sales.",
    "readingTime": "7 min read",
    "updatedDate": "2026-11-26",
    "tableOfContents": [
      {
        "id": "gardening-setup",
        "title": "Garden Pots, Dirt Bags & Ice Water Basics"
      },
      {
        "id": "crop-directory",
        "title": "Growth Timers & Yields (Lettuce, Tomato, Apple, Roka)"
      },
      {
        "id": "greenhouse-buff",
        "title": "3x Gang Greenhouse Speed Multipliers"
      },
      {
        "id": "roka-mutations",
        "title": "Cultivating 33 Rokakaka Strains with 3% Base Odds"
      },
      {
        "id": "produce-packaging",
        "title": "Packaging Crops into Jars for 2.5x Retail Value"
      }
    ],
    "sections": [
      {
        "id": "gardening-setup",
        "title": "Garden Pots, Dirt Bags & Ice Water Basics",
        "content": "Gardening is both the financial backbone of STAND OUT and the sole method for acquiring the 33 verified Rokakaka fruit mutation strains. To begin gardening, purchase a Garden Pot and a Dirt Bag from the Market Florist. Place the pot in your personal plot, fill it with rich soil, plant your chosen seed, and keep it hydrated with Ice Water.",
        "steps": [
          "Purchase 1 Garden Pot (200 Dalas) and 1 Dirt Bag (100 Dalas).",
          "Deploy the pot on your assigned garden plot.",
          "Equip your seed and click the pot to plant.",
          "Water the crop every 3 minutes using Ice Water buckets until harvest."
        ]
      },
      {
        "id": "crop-directory",
        "title": "Growth Timers & Yields (Lettuce, Tomato, Apple, Roka)",
        "content": "Different crops feature varying growth cycles and economic yields. Lettuce matures in 8 minutes and yields fast trading cash; Tomatoes mature in 12 minutes; Apples take 18 minutes; standard Rokakaka seeds take 25 minutes to produce harvestable fruit.",
        "table": {
          "headers": [
            "Crop Name",
            "Growth Time (Solo)",
            "Greenhouse Time (3x)",
            "Base Sale Value",
            "Primary Utility"
          ],
          "rows": [
            [
              "Lettuce",
              "8 mins",
              "2.6 mins",
              "$120 / head",
              "Rapid crate trading"
            ],
            [
              "Tomato",
              "12 mins",
              "4.0 mins",
              "$210 / basket",
              "Cooking & stamina food"
            ],
            [
              "Apple",
              "18 mins",
              "6.0 mins",
              "$350 / bushel",
              "Health restoration cider"
            ],
            [
              "Rokakaka",
              "25 mins",
              "8.3 mins",
              "$1,200 / fruit",
              "Stand reset & mutation catalyst"
            ]
          ]
        }
      },
      {
        "id": "greenhouse-buff",
        "title": "3x Gang Greenhouse Speed Multipliers",
        "content": "Joining a Gang with an upgraded Base Greenhouse accelerates all crop growth timers by 300% (3x speed). A standard Rokakaka crop that normally requires 25 minutes to grow matures in just 8 minutes and 20 seconds inside a greenhouse, allowing mass mutation farming.",
        "tips": [
          "Coordinate greenhouse watering rotations with guild members to ensure crops never suffer moisture decay penalties."
        ]
      },
      {
        "id": "roka-mutations",
        "title": "Cultivating 33 Rokakaka Strains with 3% Base Odds",
        "content": "Every harvested Rokakaka has a base 3% probability of mutating into one of 33 specialized strains (such as Emerald Roka, Sapphire Roka, Amethyst Roka, or Opal Roka). Each mutated strain possesses unique equivalent exchange mechanics, removing specific sub-abilities or triggering Stand evolution without resetting player level.",
        "table": {
          "headers": [
            "Mutated Strain",
            "Base Odds",
            "Exchange Effect",
            "Stone Limb Penalty"
          ],
          "rows": [
            [
              "Opal Roka",
              "3% (Rare Roll)",
              "Triggers Stand Evolution (SPTW / TWAU)",
              "Petrifies left arm for 60s"
            ],
            [
              "Emerald Roka",
              "3% (Standard Roll)",
              "Removes Sub-Ability, keeps Stand",
              "None"
            ],
            [
              "Amethyst Roka",
              "3% (Standard Roll)",
              "Refills EX Awakening meter to 100%",
              "Petrifies right leg for 30s"
            ],
            [
              "Sapphire Roka",
              "3% (Standard Roll)",
              "Re-rolls Stand stat point distribution",
              "Temporary -15% movement speed"
            ]
          ]
        }
      },
      {
        "id": "produce-packaging",
        "title": "Packaging (+20% Value), Rain Bonus & Night Rokakaka Sales",
        "content": "Update 1 and November patches introduced major agricultural quality-of-life changes: packaging a plant adds +20% to its sale value, plants at Big Chop's Garden grow 20% faster during natural rain or November Rain, private server growth speed was doubled from 0.25x to 0.5x, and you can now sell excess Rokakakas directly to Big Chop at night (though the Food Safety Agency may ambush the transaction!).",
        "tips": [
          "Purchase empty glass jars in bulk from the Harbor Merchant to minimize packaging overhead costs."
        ]
      }
    ]
  },
  {
    "slug": "first-stand",
    "title": "Stand Out First Stand Tier List & Starter Selection Guide",
    "category": "Starter",
    "description": "Which first Stand should you keep in Stand Out? Comprehensive beginner tiering, why Rare beats Mythical early, and when to spend your first Lucky Arrow.",
    "readingTime": "6 min read",
    "updatedDate": "2026-11-16",
    "tableOfContents": [
      {
        "id": "starter-tier-list",
        "title": "Best Early Game Stands (Yellow Temperance, Beach Boy)"
      },
      {
        "id": "why-rarity-tricks",
        "title": "Why Rare Stands Often Beat Mythicals for Leveling"
      },
      {
        "id": "when-to-reset",
        "title": "Rules for When to Eat a Standard Rokakaka"
      },
      {
        "id": "storage-first",
        "title": "Storing Valuable Rolls with D'Arby Before Resets"
      },
      {
        "id": "starter-progression",
        "title": "Upgrading Your First Stand to Mid-Game Viability"
      }
    ],
    "sections": [
      {
        "id": "starter-tier-list",
        "title": "Best Early Game Stands (Yellow Temperance, Beach Boy)",
        "content": "When new players awaken their first Stand, they often chase flashy Pinnacle or Mythical rolls. However, in STAND OUT, several Rare tier Stands are vastly superior for early-game leveling and survival. Yellow Temperance provides passive 65% damage reduction via Living Armor and self-healing slime; Beach Boy offers unblockable long-range hook pulls that trivialize story bosses; Kraft Work allows complete immunity to projectile attacks.",
        "table": {
          "headers": [
            "Stand Name",
            "Rarity",
            "Starter Tier",
            "Primary Early Strength",
            "Recommendation"
          ],
          "rows": [
            [
              "Yellow Temperance",
              "Rare",
              "S Tier",
              "65% Damage Reduction & Slime DoT",
              "Must-Keep for starter leveling"
            ],
            [
              "Beach Boy",
              "Rare",
              "S Tier",
              "Safe long-range hook pulls through walls",
              "Must-Keep for boss cheesing"
            ],
            [
              "Kraft Work",
              "Epic",
              "A+ Tier",
              "Freezes incoming bullets & rocks",
              "Exceptional against SWAT mobs"
            ],
            [
              "Harvest",
              "Epic",
              "A Tier",
              "20% bonus Dalas & auto coin pickup",
              "Ideal for economic rush"
            ],
            [
              "The Sun",
              "Rare",
              "B Tier",
              "AOE heat aura and long-range snipes",
              "Good open-world mob clearing"
            ]
          ]
        }
      },
      {
        "id": "why-rarity-tricks",
        "title": "Why Rare Stands Often Beat Mythicals for Leveling",
        "content": "High-rarity Mythicals (like Mandom or Highway Star) require heavy Ability stat investment (60+ points) and precise combo execution to become effective. In contrast, Rare Stands have high base damage scaling that functions immediately with zero specialized gear, allowing new players to clear early storyline chapters twice as fast.",
        "tips": [
          "Do not feel pressured to reroll a Rare Stand until you reach Level 45+ and have acquired multiple Lucky Arrows."
        ]
      },
      {
        "id": "when-to-reset",
        "title": "Rules for When to Eat a Standard Rokakaka",
        "content": "Only reset your Stand if you roll a low-tier Stand that actively hinders your progression (such as Hey Ya! or Super Fly, which lack reliable offensive mob clearing). Even then, ensure you have at least 2 replacement Mysterious Arrows in your inventory before eating the fruit.",
        "warning": "Eating a Rokakaka resets your Stand immediately. If you have no arrows left, you will be stuck Standless until you can purchase another arrow."
      },
      {
        "id": "storage-first",
        "title": "Storing Valuable Rolls with D'Arby Before Resets",
        "content": "If you roll a high-tier Stand that you do not currently want to level (e.g. rolling The World when you prefer ranged zoning), never eat a Rokakaka to discard it! Visit Daniel J. D'Arby in the Casino and store the Stand in a Stand Storage Slot for 2,500 Dalas.",
        "steps": [
          "Travel to D'Arby's Casino parlor in Downtown.",
          "Speak to D'Arby and select \"Stand Storage\".",
          "Pay 2,500 Dalas to deposit your current Stand into an open slot.",
          "Awaken your new arrow while retaining safe access to your stored Stand."
        ]
      },
      {
        "id": "starter-progression",
        "title": "Upgrading Your First Stand to Mid-Game Viability",
        "content": "By pairing your starter Stand with the Hamon Sub-Ability and acquiring early accessories like the Student Uniform or Leather Gloves, a Rare Stand like Yellow Temperance can comfortably carry you all the way to Level 50 endgame raid content.",
        "tips": [
          "Focus stat points evenly into Health (50) and Damage (50) during your first 35 levels for maximum survivability."
        ]
      }
    ]
  },
  {
    "slug": "combat-mechanics",
    "title": "Stand Out Combat Mechanics Guide: Perfect Block, Posture & UPDATE 2 Rules",
    "category": "Combat & Moves",
    "description": "Master UPDATE 2 combat mechanics in STAND OUT: M2 brief hyperarmor punishable on whiff, anti-backpedaling sprint slow, Pure Stand Weapon Slot, Parry rewards, and 40s Universal Evasive.",
    "readingTime": "10 min read",
    "updatedDate": "2026-12-19",
    "tableOfContents": [
      {
        "id": "perfect-block",
        "title": "Perfect Block & Parry Timing (0.12s Window)"
      },
      {
        "id": "block-posture",
        "title": "Block Posture HP & Guard Break Mechanics"
      },
      {
        "id": "barrage-clashes",
        "title": "Barrage Clash Chip Damage (25% Rate)"
      },
      {
        "id": "combo-scaling",
        "title": "Combo Damage Scaling & Anti-Teaming i-Frames"
      },
      {
        "id": "hp-movement-scaling",
        "title": "Movement Speed Scaling by Current HP"
      },
      {
        "id": "dash-m1-links",
        "title": "Dash Cooldown (1.2s) & M1 Combo Chains"
      },
      {
        "id": "time-stop-mechanics",
        "title": "Time Stop Durations & Overwriting Tech"
      },
      {
        "id": "universal-evasive",
        "title": "Universal Evasive (Burst Break Mechanic)"
      },
      {
        "id": "dec-8-10-combat-hotfixes",
        "title": "Dec 8–10 Combat, Weapon Swap, Spawn Protection & Pilot AI Rules"
      },
      {
        "id": "dec-10-12-late-hotfixes",
        "title": "Dec 10–12 Late Balance & Bug Fixes (NR Tilt, Zeppeli Kick, Yo-Yo Ma)"
      }
    ],
    "sections": [
      {
        "id": "perfect-block",
        "title": "Perfect Block & Parry Timing (0.12s Window)",
        "content": "Perfect Blocking is the core defensive skill separating intermediate players from elite duelists. By pressing Block (F) just as an incoming guardbreak attack connects within a precise 0.12-second window (buffed from 0.10s in the Nov 15 update), you completely negate the attack, inflict 0.20 seconds of severe endlag on the attacker, and instantly restore 20% of your maximum Block Posture HP up to full.",
        "tips": [
          "Watch opponent startup animations rather than projectile trails to time your 0.12s parry window.",
          "A successful parry leaves the attacker vulnerable to an unblockable M1 combo or heavy M2 counter.",
          "Multi-hit guardbreaks can be parried on their initial contact frame to stop the entire attack sequence."
        ],
        "table": {
          "headers": [
            "Combat Metric",
            "Current Value",
            "Pre-Patch Value",
            "Tactical Impact"
          ],
          "rows": [
            [
              "Parry Window",
              "0.12 seconds",
              "0.10 seconds",
              "+20% easier timing window to punish predictable guardbreaks"
            ],
            [
              "Attacker Endlag",
              "0.20 seconds",
              "0.00 seconds",
              "Guarantees free counter-attack before opponent can dodge"
            ],
            [
              "Block HP Restored",
              "20% Max Posture",
              "0%",
              "Allows defensive resets even under sustained pressure"
            ]
          ]
        }
      },
      {
        "id": "block-posture",
        "title": "Block Posture HP & Guard Break Mechanics",
        "content": "Blocking in Stand Out relies on an internal Posture gauge. Guard capacity starts at 35 Block HP at Level 1 and scales up to 50 Block HP at max level. Block HP regeneration begins 2.5 seconds after your last blocked hit and regenerates at 1.25 to 2.5 HP per second based on level. At 166 effective Health, both guard capacity and regeneration rate are boosted by 30%.",
        "steps": [
          "Blocked hits drain Posture based on the incoming raw damage of the attack.",
          "An M1 combo finisher inflicts twice its normal damage against enemy guard posture.",
          "The opening hit of a blockable grab drains 50% of the full grab sequence damage against guard.",
          "Guard sparks fade from bright white toward deep red as Posture diminishes.",
          "The hit that completely drains guard Posture is safely absorbed; the immediate next hit breaks guard.",
          "Shattering an enemy guard leaves them stunned and immediately restores 50% of their base guard HP."
        ],
        "warning": "Guard-breaking moves (such as Star Platinum's Ora Smash or Heaven's Door Prime's Book Rush) shatter guard immediately regardless of current Posture HP."
      },
      {
        "id": "barrage-clashes",
        "title": "Barrage Rework, 50% Sub-Abilities & Tandem Hold Variants",
        "content": "UPDATE 1.5 fundamentally reshaped Stand barrages and team attacks. Barrage clashes still deal 25% chip damage, but all standard barrages now ragdoll cleanly on finisher knockback—eliminating effortless infinite exit-camping. Furthermore, firing sub-ability skills during active Stand barrages (like SPTW + Caesar Bubbles) halves sub-ability damage (50%). Meanwhile, Tandem barrages track much tighter but are now blockable unless you hold the input down for a guard-breaking M2 variant.",
        "tips": [
          "Tap vs. Hold Tandem skills: tap for reliable tracking pressure or hold down cleanly to crack blocking turtles with the guard-break M2 variant.",
          "Stat buffs and debuffs now suffer diminishing falloff when stacked—nerfing extreme Cinderella / Yellow Temperance resistance stacking.",
          "[Ranked Only / Experimental — Dec 11–12] Barrage pilot tech: in Ranked Mode, when a barrage hits only ONE target, your other moves cannot hit that target during the barrage. Multi-target barrages retain original behavior."
        ]
      },
      {
        "id": "combo-scaling",
        "title": "Combo Damage Scaling & Anti-Teaming i-Frames",
        "content": "To prevent unfair infinite true combos, Stand Out implements dynamic Combo Damage Scaling. Against other players, each attacker builds a separate combo tracking the percentage of your max HP dealt. After dealing 50% of your max HP, their next hit deals 25% less damage. Once they reach 99% HP dealt, maximum combo damage reduction rises to 40% (raised from 30% in the Update 1 evening hotfix).",
        "steps": [
          "Direct physical and Stand hits refresh the 2.5-second combo tracking window.",
          "Chip damage and Damage Over Time (DOT) count toward active combo totals but do not refresh the window.",
          "Anti-Teaming Protection: When 2 or more players hit the same target in rapid succession, the defender receives approximately 1.0 second of complete invulnerability frames (i-frames)."
        ],
        "tips": [
          "Reset your combo strings every 2.5 seconds in PvP to ensure attacks deal 100% unscaled damage.",
          "In Gang Wars or multi-man battles, stagger attacks with allies to prevent triggering enemy Anti-Teaming i-frames."
        ]
      },
      {
        "id": "hp-movement-scaling",
        "title": "Movement Speed Scaling by Current HP",
        "content": "Your character's movement agility is directly tied to your remaining health pool. At full HP (100%), you move at 100% of baseline sprinting speed. When reduced to 50% HP, your walkspeed slows to 82%. At critical health (1% HP or below), movement drops to 65% of normal speed. Healing through sub-abilities, items, or Crazy Diamond moves restores your speed along this exact curve.",
        "tips": [
          "High Health builds (166 Health = 300 HP) stay above the 50% HP threshold longer, preserving optimal movement speed.",
          "Use mobility tools like Kiss's Double Trouble (+50% leg speed) or Enrico's Gear (+15% walkspeed) to offset low-HP slowdown."
        ]
      },
      {
        "id": "dash-m1-links",
        "title": "Dash Cooldown (1.2s), M2 Hyperarmor & Anti-Run Rules (UPDATE 2)",
        "content": "Mobility and neutral rules received major UPDATE 2 upgrades on December 5–6: M2 heavy attacks now only carry brief hyperarmor tightly timed around the active impact (ending immediately on miss so opponents can cleanly punish whiffed M2s), parrying rewards sharper counter windows across many skills/M2s, an Anti-Run mechanic slows players sprinting backwards away from engagements, and Rage Finishers gained extra end i-frames. Additionally, weapons (Pluck, Ihe) now occupy a dedicated Weapon Slot and work alongside Pure Stands (plus Lv50+ Stand Proud).",
        "steps": [
          "Punish Whiffed M2s: Because UPDATE 2 removes lingering hyperarmor on missed M2s, spacing a whiff gives a reliable punish opening.",
          "Anti-Run Backward Slow: Backpedaling while sprinting slows your retreat speed—angle side dashes or block/parry instead of blindly running backwards.",
          "Weapon Slot + Pure Stand Mode: Equip Pluck or Ihe independently of Vampire/Hamon; see our Pure Stand Mode guide for Lv50+ Stand Proud."
        ]
      },
      {
        "id": "time-stop-mechanics",
        "title": "UPDATE 1.5 Time Stop Rework & Overwriting",
        "content": "UPDATE 1.5 reworked how Time Stop resolves damage and knockbacks so freeze frames no longer guarantee effortless zero-counterplay 100-0 starts. Abilities with knockback or ragdoll now trigger knockback directly inside frozen time. If you only land M1s or non-knockback skills during Time Stop, the victim gains post-Time-Stop hit protection—meaning TIME STOP NO LONGER COMBO STARTS!",
        "steps": [
          "No Combo Start Off M1s: Using M1s or non-knockback moves in Time Stop applies protective recovery frames afterward so true infinite confirms break.",
          "Bypass Finishers: Moves with built-in finishers (such as Barrages or Zeppeli's Tornado Overdrive spin) bypass post-TS i-frames and keep connecting until their animation completes—even after TS ends!",
          "Overwriting Time Stop: Any opposing Time Stop Stand user can press their TS key inside an enemy's freeze to hijack control.",
          "White Album Counter & Anti-Stall: Time-Stop knives were fixed passing through targets in TS, while combat-tagged swimmers trying to stall out in deep water face Clash (renamed from Bizarre Shark)."
        ]
      },
      {
        "id": "universal-evasive",
        "title": "Universal Evasive (40s Live Cooldown) & Damage-Taken EX Gain",
        "content": "Universal Evasive (default X key / D-Pad Left) spends 1 EX Bar to break hitstun or ragdoll. Initially raised to 50s in UPDATE 1.5, a same-night follow-up lowered it to 40 seconds while keeping EX generation on incoming damage (and Dec 1 standardized parry endlag to 0.25s). NPCs and Bosses actively trigger Universal Evasive too, and UPDATE 2 cleaned up duplicate mobile Evasive buttons.",
        "steps": [
          "Keybind & Cost: Press X (D-Pad Left on Console) while in hitstun, ragdoll, or neutral to spend 1 EX Bar and knock attackers away.",
          "Current Cooldown: 40 seconds globally across open world, Ranked, and NPCs (following UPDATE 1.5 follow-up tuning).",
          "EX Economy Rebalance: Getting comboed fills EX gradually toward your 1-Bar Evasive threshold, shifting neutral toward baiting and punishing opponent Evasive windows.",
          "Ranked Mode Difference [Ranked Only / Experimental — Dec 10–12]: Ranked is testing an EXP-bar-based Evasive with a slightly longer cooldown, reset on death, and proper full-bar consumption. Main-game open-world Evasive remains on the standard 40s / 1 EX Bar cooldown."
        ],
        "tips": [
          "Wait out an opponent's Evasive cooldown—and watch NPC bosses carefully so your heavy combo doesn't get burst mid-string!"
        ]
      },
      {
        "id": "dec-8-10-combat-hotfixes",
        "title": "Dec 8–10 Combat, Weapon Swap, Spawn Protection & Pilot AI Rules",
        "content": "Five rapid post-UPDATE 2 hotfix batches (Dec 8–10 CST) refined competitive combat, gun controls, and NPC targeting across Stand Out:",
        "steps": [
          "No In-Combat Weapon Swapping: You can no longer swap equipped Weapon Slot weapons (Pluck / Ihe) while tagged in combat—though unequipping your weapon cleanly remains allowed.",
          "Unreloaded Gun M1 Toggle: A new game setting lets gun Stand users (Six Pistols, Emperor, Manhattan Transfer, Glory Days) choose whether pressing M1 still attacks when the gun is not reloaded.",
          "Spawn Protection Fix: Respawn protection no longer expires prematurely before you move or attack—being shoved or pushed by nearby hits no longer breaks your protection window early.",
          "NPC User-Targeting Priority: Enemy NPCs and bosses now track and attack the Stand User directly rather than fruitlessly chasing an overhead piloted Stand (such as Tower of Gray or Tubular Bells)."
        ],
        "tips": [
          "Explore all 81 verified buffs, debuffs, elemental effects, and limb injury thresholds in our new Status Effects Wiki (/status-effects/)."
        ]
      },
      {
        "id": "dec-10-12-late-hotfixes",
        "title": "Dec 10–12 Late Balance & Bug Fixes",
        "content": "Before shifting development focus toward the upcoming Steel Block Run & Christmas Event (/steel-block-run/), Studio Umbra shipped additional UPDATE 2 late hotfixes and Dec 11–12 balance changes:",
        "steps": [
          "November Rain Tilt (F): Now blockable (Dec 10 late hotfix).",
          "Zeppeli's Kick: Only guard breaks when Hamon is charged (Dec 10 late hotfix).",
          "Yo-Yo Ma Throwable Stun: Hitting Yo-Yo Ma with throwables knocks it out/stuns it for 5–15 seconds depending on the throwable size (Dec 11–12).",
          "Fixes & QoL: Fixed lingering IHE M2, Mandom causing Death 13 invisibility, MATTEKUDASAI throwable bug, multiplayer Angelo quest conflict, and enabled Freecam during emotes."
        ]
      }
    ]
  },
  {
    "slug": "bad-company-rework",
    "title": "Bad Company Rework Guide (Nov 24): New Moves, Unit HP, Combos & Counters",
    "category": "Combat & Moves",
    "description": "Complete guide to the November 24 Bad Company rework in Roblox STAND OUT. Covers tripled pilot range, 180-stud Maneuver, Flanking, Landmine, Airstrike (2 EX), unit HP nerfs, optimal builds, and counters.",
    "readingTime": "10 min read",
    "updatedDate": "2026-12-04",
    "tableOfContents": [
      {
        "id": "before-after",
        "title": "Rework Breakdown: Before vs. After (Nov 24)"
      },
      {
        "id": "updated-kit",
        "title": "Complete Reworked Moveset & Unit Stats"
      },
      {
        "id": "optimal-build",
        "title": "Best Playstyle & Level 100 Stat Build (300 SP)"
      },
      {
        "id": "combos-micro",
        "title": "Recommended Combos & Squad Micro"
      },
      {
        "id": "pvp-pve",
        "title": "PvP Ranked vs. PvE Raid Performance"
      },
      {
        "id": "pros-cons-counters",
        "title": "Pros, Cons & How to Counter Bad Company"
      },
      {
        "id": "faq",
        "title": "Bad Company Rework FAQ"
      }
    ],
    "sections": [
      {
        "id": "before-after",
        "title": "Rework Breakdown: Before vs. After (Nov 24)",
        "content": "On November 24, 2026, Studio Umbra: Europa overhauled Bad Company from a passive turret-camping Stand into a high-mobility, micro-intensive tactical army. While every unit took steep HP nerfs and per-type replacement timers, Bad Company gained tripled pilot range, 180-stud deployment reach, two new base moves (Flanking & Landmine), a new 2-EX Airstrike, and universal Paratroopers.",
        "table": {
          "headers": [
            "Mechanic / Stat",
            "Pre-Rework (Nov 22)",
            "Post-Rework (Nov 24)",
            "Gameplay Impact"
          ],
          "rows": [
            [
              "Pilot Range",
              "1x Baseline",
              "3x Tripled Range",
              "Scout & pressure across entire districts"
            ],
            [
              "Maneuver Distance",
              "60 Studs",
              "180 Studs (+Hold Recall)",
              "Absorbed ATTENTIONNN; 3x perimeter reach"
            ],
            [
              "New Base Moves",
              "Focus Fire, Maneuver, ATTENTIONNN",
              "+Flanking (3s) & +Landmine (2s)",
              "Adds orbiting pressure & 3-charge knockdown traps"
            ],
            [
              "Paratroopers",
              "Base Move (Infantry only, 18s)",
              "1 EX Bar (21s, ANY unit type)",
              "Air-drop Tanks, Helis, or Berets up to 180 studs"
            ],
            [
              "Airstrike",
              "Not in kit",
              "2 EX Bars (32s CD)",
              "3-missile guardbreaking jet strike in pilot range"
            ],
            [
              "Infantry / Beret HP",
              "30 HP / 24 HP",
              "10 HP / 5 HP",
              "Fragile; wiped easily if left unguarded"
            ],
            [
              "Tank / Helicopter HP",
              "60 HP / 36 HP",
              "45 HP / 15 HP",
              "Tanks absorb 50% projectiles; Helis very fragile"
            ],
            [
              "Replacement Cooldowns",
              "Flat 25s for all units",
              "10s Inf / 16s Beret / 25s Tank / 30s Heli",
              "Recall wounded units manually to bypass timers"
            ],
            [
              "Piloted Unit Speed",
              "1x Baseline",
              "Inf/Beret +50%, Heli +100% (2x)",
              "Massive chase and hit-and-run speed"
            ],
            [
              "Alternate Skins",
              "Legacy recolors",
              "Urban, Special Forces, Desert",
              "Every unit model & color scheme redone"
            ]
          ]
        }
      },
      {
        "id": "updated-kit",
        "title": "Complete Reworked Moveset & Unit Stats",
        "content": "Bad Company now runs 8 base abilities/passives and 4 EX awakening moves on a strict 14-point Military Might budget (3 Infantry at 2 Might each, 1 Green Beret at 2, 1 Tank at 3, 1 Helicopter at 3). Tap G to cycle unit types (+25% damage bonus for the selected type) or hold G to command the whole army.",
        "table": {
          "headers": [
            "Move / Key",
            "Cost / Cooldown",
            "Scaling / Rules",
            "Tactical Function"
          ],
          "rows": [
            [
              "Focus Fire (E)",
              "10s CD (6s mark)",
              "100% Ability (1.75x at 166)",
              "All units fire on marked target; ends on sub-ability cast"
            ],
            [
              "Maneuver (R)",
              "1s CD (180 studs)",
              "Tap: Hold Spot / Hold: Recall",
              "Position squads up to 180 studs away or call them back"
            ],
            [
              "Flanking (T)",
              "3s CD",
              "50% Ability Bonus",
              "Single unit type orbits enemy; fires on Focus Fire or Pilot M1"
            ],
            [
              "Landmine (Y)",
              "2s CD (3 charges)",
              "100% Ability",
              "Knockdown mine (22s recharge on hit, 1s on expire)"
            ],
            [
              "Paratroopers (1 EX)",
              "1 Bar / 21s CD",
              "Up to 180 studs",
              "Drops selected unit type (requires open slot & Might)"
            ],
            [
              "Airstrike (2 EX)",
              "2 Bars / 32s CD",
              "100% Ability (Guardbreak)",
              "Jet drops 3 guardbreaking missiles (perfect blockable)"
            ],
            [
              "Full Scale Warfare (3 EX)",
              "3 Bars / 48s CD",
              "6s Reinforcements",
              "Fills all empty squad slots temporarily"
            ],
            [
              "Atomic Strike (4 EX)",
              "4 Bars / 75s CD",
              "100% Ability (42 Base + Burn)",
              "14-stud nuke with 3-second air target window"
            ]
          ]
        },
        "tips": [
          "Tank shells and Helicopter missiles now flash a visual warning before firing—Tank shells break guard (perfect blockable) and Helicopter missiles can be blocked normally.",
          "You can reposition the Bad Company unit status HUD anywhere on your screen via the HUD layout editor."
        ]
      },
      {
        "id": "optimal-build",
        "title": "Best Playstyle & Level 100 Stat Build (300 SP)",
        "content": "Because Focus Fire, Landmine, Airstrike, and Atomic Strike all scale with Ability—while your fragile 5–15 HP squads force you to stay alive manually—the updated Level 100 (300 SP) allocation maximizes Ability alongside deep Health.",
        "steps": [
          "Recommended Level 100 Stats (300 SP): 134 Ability / 120 Health / 46 Damage (or 140 Ability / 120 Health / 40 Damage for Ranked 1v1 survival, staying within the 166 single-stat cap).",
          "Best Sub-Ability: Caesar Hamon — Bubble Launcher and Bubble Barrier lock melee rushers away from your body while your army pelts them from range.",
          "Key Accessories: Equip Keicho's Bow + Earrings, Metallica Hat (+10% Colony Stand DMG), or Weather Report pieces to amplify ranged burst."
        ]
      },
      {
        "id": "combos-micro",
        "title": "Recommended Combos & Squad Micro",
        "content": "Post-rework Bad Company rewards proactive unit placement and manual recalls rather than dumping all 14 Might into melee range.",
        "steps": [
          "1. Standard Zoning Loop: Tap G to select Infantry (+25% dmg) → Flanking (T) onto enemy → Focus Fire (E) → Plant Landmine (Y) at your feet to punish anyone dashing in.",
          "2. Airstrike Guardbreak Confirm: Bait a block with Helicopter gunfire → Cast Airstrike (2 EX) behind their guard → Follow with Maneuver-recalled Tanks or Paratroopers Tank drop.",
          "3. Green Beret Stealth Ambush: Select Green Berets → Pilot (Ctrl) within 10 studs to trigger automatic 4s ambush stabs → Immediately place a Landmine under the piloted Beret before it expires.",
          "4. Might Conservation Rule: Always Hold R (Maneuver Recall) before a 10 HP Infantry squad or 15 HP Helicopter dies to AoE—recalling frees Military Might instantly instead of waiting 10–30 seconds."
        ]
      },
      {
        "id": "pvp-pve",
        "title": "PvP Ranked vs. PvE Raid Performance",
        "content": "In PvP (S Tier), Bad Company dominates open arenas and Gang Wars where tripled Pilot Range and 180-stud Maneuvers let you control territory safely, though sharp duelists can snipe your 15 HP Helicopter out of the air. In PvE Raids like 77 Rings and Highway Star (S+ Tier), Tanks soak boss projectiles at 50% damage reduction while Landmines, Airstrike, and Atomic Strike shred clustered undead waves.",
        "tips": [
          "In 77 Rings Stage 1 & 3, station Tanks at choke doorways with Maneuver (R) and save Atomic Strike (4 EX) for Tarkus and DIO.",
          "Remember: casting a Sub-Ability move cancels an active Focus Fire mark, so finish your Focus Fire window before throwing Hamon bubbles."
        ]
      },
      {
        "id": "pros-cons-counters",
        "title": "Pros, Cons & How to Counter Bad Company",
        "content": "Knowing both Bad Company's strengths and its post-rework vulnerabilities is essential whether you main Keicho's army or fight against it in Ranked.",
        "table": {
          "headers": [
            "Strengths (Pros)",
            "Weaknesses (Cons)",
            "How to Counter It"
          ],
          "rows": [
            [
              "3x Pilot Range & 180-stud Maneuver/Paratroopers",
              "Paper-thin unit HP (Infantry 10, Berets 5, Heli 15)",
              "Snipe Helicopters & Infantry first to lock Might for 10–30s"
            ],
            [
              "Flanking + 3-charge Landmines control melee space",
              "10s Focus Fire cancels if user casts a Sub-Ability (Nov 29 fixed targeting bugs)",
              "Dash twice immediately to shake off Green Beret ambushes"
            ],
            [
              "2-EX Airstrike & 4-EX Atomic Strike huge AoE burst",
              "Tank (25s) & Heli (30s) replacement cooldowns are punishing",
              "Watch flash warnings to Perfect Block Tank shells & Airstrike missiles"
            ]
          ]
        }
      },
      {
        "id": "faq",
        "title": "Bad Company Rework FAQ",
        "content": "Quick answers to the most common post-rework questions. Visit our main Bad Company Stand page, Tier List, or Best Stands guide for full roster comparisons.",
        "steps": [
          "Where did ATTENTIONNN go? ATTENTIONNN was merged into Maneuver (R)—hold R to recall stationed or flanking units.",
          "Why do my units deal half fire rate when I swing M1? Update 1 reduced unit firing frequency during player M1 swings so Keicho cannot stack full melee + full army DPS simultaneously.",
          "What are the new Bad Company skins? Urban, Special Forces, and Desert—unlocked and swappable via the Alt Colors Phone app."
        ]
      }
    ]
  },
  {
    "slug": "77-rings-raid",
    "title": "77 Rings Raid Guide: Stages, Tarkus & Part 1 Dio Strategy (UPDATE 2)",
    "category": "Endgame & Raids",
    "description": "Complete dungeon guide for the 77 Rings Raid (45+) in UPDATE 2: Part 1 Dio Brando Shrine Boss, DIO's Diary, Part 1 Dio Jacket/Pants, Tarkus encounter, and Shop prices.",
    "readingTime": "11 min read",
    "updatedDate": "2026-12-07",
    "tableOfContents": [
      {
        "id": "entry-reqs",
        "title": "Raid Entry & Party Requirements"
      },
      {
        "id": "stage-1",
        "title": "Stage 1: Graveyard Undead Gauntlet"
      },
      {
        "id": "stage-2",
        "title": "Stage 2: Broken Bridge Parkour & Trainee Knights"
      },
      {
        "id": "stage-3",
        "title": "Stage 3: Training Hall & Tarkus Boss Encounter"
      },
      {
        "id": "stage-4",
        "title": "Stage 4: Frozen Mountain Ascent & Hypothermia"
      },
      {
        "id": "stage-5",
        "title": "Stage 5: Shrine of Part 1 Dio Boss Battle"
      },
      {
        "id": "rewards-shop",
        "title": "77 Rings Drops, DIO's Diary & Token Shop"
      }
    ],
    "sections": [
      {
        "id": "entry-reqs",
        "title": "Raid Entry & Party Requirements",
        "content": "The 77 Rings Bizarre Adventure is an endgame dungeon challenge set in an ancient, brutal knights' training ground. Players enter the raid by speaking to Donatello in the Honolulu underground. While solo runs are viable for high-damage Pinnacle Stand builds, running in a coordinated party of 2 to 4 players is strongly recommended for consistent clears.",
        "steps": [
          "Location: Speak to Donatello in the Honolulu sewer catacombs.",
          "Recommended Level: Level 45+ (up to Level 100 / 300 SP cap for comfortable Hard clears; UPDATE 2 buffed Normal EXP +15% & Hard +5%).",
          "Team Size: 1 to 4 players (scaling mob health based on party headcount).",
          "No Cooldown Penalty: Failing or dying inside the raid no longer triggers a cooldown timer.",
          "Boss Kill Full Heal: Defeating any raid boss instantly heals your character to 100% HP."
        ],
        "tips": [
          "Equip Hamon (Jonathan or Zeppeli Path) for passive +25% bonus damage against undead knights and DIO.",
          "Carry at least 2 Hot Cocoa or Warm Broth consumables to counter cold stacks during mountain scaling."
        ]
      },
      {
        "id": "stage-1",
        "title": "Stage 1: Graveyard Undead Gauntlet",
        "content": "Upon spawning into the ancient graveyard, the iron gates slam shut behind you. You must survive 3 consecutive waves of undead knights emerging from tombs. Each wave consists of 4 to 8 undead enemies with aggressive gap-closers and sweeping blade swings.",
        "steps": [
          "Wave 1: Basic Skeleton Knights (low HP, vulnerable to AoE barrages).",
          "Wave 2: Armored Husk Knights with shields (require heavy M2 attacks or guardbreaks to crack).",
          "Wave 3: Undead Berserkers with high movement speed and lunging cleaves.",
          "Gather near the center crypt so mob spawns funnel together into your Stand's AoE attacks."
        ],
        "warning": "The Nov 16 patch resolved a bug where players were permanently locked out if the cemetery gate closed. All party members now spawn inside the combat arena automatically."
      },
      {
        "id": "stage-2",
        "title": "Stage 2: Broken Bridge Parkour & Trainee Knights",
        "content": "Stage 2 begins with a challenging platforming sequence across a crumbling mountain chasm. Spikes jut periodically from broken bridge platforms, and freezing winds apply early hypothermia stacks if you linger too long.",
        "steps": [
          "Time your jumps between stone bridge fragments to avoid retractable spike floor traps.",
          "Use double jump and ledge climbing to scramble up sheer cliffs without tumbling into the abyss.",
          "At the foot of the mountain, defeat a wave of unarmed Trainee Knights using heavy fist strikes.",
          "Ascend the spiraling mountain trail to reach the iron door of the Training Hall."
        ],
        "tips": [
          "Stands with vertical mobility (such as Kiss's Return Trip, Super Fly, or The Hustle) can bypass tricky bridge gaps.",
          "Trainee Knights have no ranged attacks; maintain distance and pick them off with projectiles."
        ]
      },
      {
        "id": "stage-3",
        "title": "Stage 3: Training Hall & Tarkus Boss Encounter",
        "content": "Enter the subterranean Training Hall and fight through armored Hall Guards while dodging floor spikes and collapsing tile traps. Once past the gauntlet, you are locked into the arena chamber of Tarkus, a towering knight boss empowered by vampiric strength.",
        "steps": [
          "Dodge Tarkus's Chain Crush: Tarkus winds up an enormous chain that deals devastating guardbreak damage in a 30-stud cone.",
          "Parry his Heavy Stomp: The stomp has a distinct 0.5s telegraph that matches the 0.12s Perfect Block window.",
          "Avoid the Vampiric Slam: When Tarkus roars and leaps into the ceiling, dash away to avoid the AoE ground impact.",
          "After Tarkus falls (Dec 6 fixed his room floor geometry), navigate the miniature escape labyrinth to emerge onto the upper frozen ridge."
        ],
        "tips": [
          "Tarkus has high physical armor but takes 30% increased damage from Hamon Overdrive strikes.",
          "His evasive skill cooldown was increased by 6 seconds in the Nov 15 update, giving larger punish windows."
        ]
      },
      {
        "id": "stage-4",
        "title": "Stage 4: Frozen Mountain Ascent & Hypothermia",
        "content": "The most punishing environmental hazard in the raid is the frozen mountain climb. A severe blizzard constantly builds hypothermia stacks on your character. If your cold meter reaches 100%, you suffer rapid damage over time and an 80% walkspeed penalty.",
        "steps": [
          "Monitor your Cold Gauge on the right side of the screen.",
          "Stand near burning Campfires along the climb path to instantly warm up and purge cold stacks.",
          "Watch for falling icicle shadows on the ground; getting hit inflicts heavy stagger and freezing.",
          "Leap across narrow ice bridges and scale the final rock wall to reach DIO's mountain shrine."
        ]
      },
      {
        "id": "stage-5",
        "title": "Stage 5: Shrine of Part 1 Dio Boss Battle (UPDATE 2)",
        "content": "In UPDATE 2 (Dec 5, 2026), the 77 Rings Stage 5 shrine boss was officially changed to Part 1 Dio Brando (replacing the previous shrine encounter). Expect aggressive Phantom Blood Vampire pressure—Space Ripper Stingy Eyes beams, Vaporization Freezing contact chills (50 Chilled stacks), and blood siphon sustain.",
        "steps": [
          "Watch for Space Ripper Stingy Eyes: Part 1 Dio raises his hands toward his eyes; dash sideways or guardbreak counter cleanly.",
          "Clear Undead / Knight backup quickly before he chains freeze touches into team wipes.",
          "Respect Freezing Touch / VFT: Keep distance with projectiles or Hamon super armor during his freeze startup.",
          "Slay Part 1 Dio to complete the raid, trigger your 100% full heal, and roll for DIO's Diary & Part 1 Dio Jacket/Pants."
        ],
        "tips": [
          "Hamon paths deal strong pressure against Part 1 Vampire bosses; White Album also shrugs off extreme chill buildup."
        ]
      },
      {
        "id": "rewards-shop",
        "title": "77 Rings Drops, DIO's Diary & Token Shop",
        "content": "UPDATE 2 added DIO's Diary (+5 Ability, +2 Strength, +2 Health, Menacing Pose +15%) plus separate Dio Brando's Jacket (Part 1) and Dio Brando's Pants (Part 1) as 77 Rings drops and shop rewards alongside Shadow Cloak, Tarkus's Helmet (+12% DR), and Pluck forging components:",
        "table": {
          "headers": [
            "Shop Item",
            "Token Price",
            "Usage & Value"
          ],
          "rows": [
            [
              "Mysterious Arrow",
              "7 Tokens",
              "Standard Stand summoning arrow (~0.50% Pinnacle chance)"
            ],
            [
              "4x Arrow Parts",
              "8 Tokens",
              "Essential crafting component for Lucky and Bizarre Arrows"
            ],
            [
              "Stone Mask",
              "10 Tokens",
              "Required consumable to awaken the Vampire Sub-Ability"
            ],
            [
              "Lucky Arrow",
              "40 Tokens",
              "Guarantees Rare or higher Stand with 1.5% Pinnacle rate"
            ],
            [
              "Bizarre Arrow",
              "80 Tokens",
              "Premier crafting arrow with 4.4% Pinnacle rate (excludes low tiers)"
            ]
          ]
        },
        "tips": [
          "Weekly Leaderboard Rewards: Finishing in the Top 3 of the weekly 77 Rings clear time leaderboard awards the exclusive Heaven's Door Prime Stand Chip!",
          "Hard difficulty mode yields double token drops and higher Pluck fragment drop rates."
        ]
      }
    ]
  },
  {
    "slug": "stand-out-skins",
    "title": "Stand Out Skins & Alt Colors Guide: Unlocks, Customizer & Catalog",
    "category": "Progression",
    "description": "Comprehensive guide to Stand Skins and Alternative Color Schemes in Roblox STAND OUT. Covers the revamped Alt Colors phone app, Bad Company's reworked Urban/Special Forces/Desert skins, and new SPTW, The Hand, Crazy Diamond, and Kiss palettes.",
    "readingTime": "8 min read",
    "updatedDate": "2026-11-26",
    "tableOfContents": [
      {
        "id": "how-skins-work",
        "title": "How Alt Stand Colors Work in Stand Out"
      },
      {
        "id": "prerequisites",
        "title": "Prerequisites: Phone (Z) & Meryl Mei Qi"
      },
      {
        "id": "how-to-equip",
        "title": "Step-by-Step: Equipping & Swapping Alt Skins"
      },
      {
        "id": "roster-availability",
        "title": "Full Stand Roster Skin Availability (36 Stands)"
      },
      {
        "id": "catalog-supporters",
        "title": "Catalog Supporter Ranks & Exclusive Rewards"
      },
      {
        "id": "customizer-settings",
        "title": "Customizer Settings, Poses & Emote Wheel"
      }
    ],
    "sections": [
      {
        "id": "how-skins-work",
        "title": "How Alt Stand Colors Work in Stand Out",
        "content": "Unlike many JoJo Roblox games that lock alternate Stand skins behind 0.01% lucky arrow rolls, Studio Umbra: Europa designed Stand Out's Alternative Color Schemes as quest-obtainable cosmetic palettes. Every player who unlocks a Stand can earn its Alt 1, Alt 2, and Alt 3 color schemes through gameplay milestones. Alt skins are strictly cosmetic and carry zero combat stat buffs or hidden damage multipliers.",
        "tips": [
          "Official Trello notes: If an alt color appears slightly untextured or off in-game, it is a developer placeholder while textures are refined.",
          "Equipping an Alt skin does not consume arrows or risk rerolling your current Stand."
        ]
      },
      {
        "id": "prerequisites",
        "title": "Prerequisites: Phone (Z) & Meryl Mei Qi",
        "content": "To access the skin customization interface, you must complete the early storyline prerequisites to unlock your in-game Smartphone.",
        "steps": [
          "Complete Hey Ya!'s introductory beach tutorial on starting the game.",
          "Travel to the Iko Iko boutique shop in Downtown Honolulu.",
          "Speak with NPC Meryl Mei Qi to receive your in-game Phone.",
          "Press Z (or tap the Phone icon on mobile) to bring up the device application menu."
        ]
      },
      {
        "id": "how-to-equip",
        "title": "Step-by-Step: Equipping & Swapping Alt Skins",
        "content": "Once your Phone is unlocked, swapping between unlocked color palettes can be done anytime outside active combat.",
        "steps": [
          "Ensure your desired Stand is currently equipped (Stands stored with D'Arby cannot have skins modified until withdrawn).",
          "Open your Phone by pressing Z on PC or tapping the Phone widget on mobile.",
          "Tap the 'Alt Stand Colors' application on the home screen.",
          "Select your active Stand from the roster list.",
          "Choose between Default, Alt 1, Alt 2, or Alt 3 palettes and confirm.",
          "Summon your Stand (E) to view the freshly applied color scheme."
        ],
        "warning": "You cannot swap skins while in combat or during an active gang war match."
      },
      {
        "id": "roster-availability",
        "title": "Stand Skin Updates: Bad Company, SPTW, The Hand & Crazy Diamond",
        "content": "Update 1 (Nov 22) revamped the Alt Colors Phone App and restored/added alternate palettes across key Stands, followed by the November 24 Bad Company rework which completely rebuilt every miniature unit's alternate color schemes into Urban, Special Forces, and Desert variants.",
        "tips": [
          "Bad Company (Nov 24 Rework): All unit alt colors completely redone as Urban, Special Forces, and Desert.",
          "Star Platinum: The World & The Hand (Nov 22): Alternate color palettes restored and updated in the revamped Alt Colors app.",
          "Crazy Diamond & Kiss (Nov 24): New alternate color schemes added for both Stands.",
          "Big Mouth Strikes Again & The MATTEKUDASAI: Fixed BMSA alt color tab sizing and MATTEKUDASAI net/structure tracking."
        ]
      },
      {
        "id": "catalog-supporters",
        "title": "Catalog Supporter Ranks & Exclusive Rewards",
        "content": "The in-game Catalog allows players to publish custom outfits, accessories, and builds. When other players save or purchase your public creations, they become your supporters. Earning supporters unlocks prestigious ranks, cosmetic gear, and exclusive Stand chips.",
        "table": {
          "headers": [
            "Supporter Rank",
            "Supporters Required",
            "Unlocked Rewards"
          ],
          "rows": [
            [
              "ROUGH SKETCH",
              "10 Supporters",
              "Rohan's Earrings accessory"
            ],
            [
              "STORYBOARD",
              "25 Supporters",
              "Rohan's G-Pen accessory"
            ],
            [
              "INKED",
              "100 Supporters",
              "Heaven's Door Hat + 2,500 Dalas"
            ],
            [
              "SERIALIZED",
              "500 Supporters",
              "Rohan's Pants accessory"
            ],
            [
              "BESTSELLER",
              "2,000 Supporters",
              "Rohan's Jacket + 10,000 Dalas"
            ],
            [
              "MASTERPIECE",
              "4,000 Supporters",
              "Gradient Name chat styling"
            ],
            [
              "HEAVEN'S DOOR",
              "8,000 Supporters",
              "Builder+ Title & Heaven's Door Prime Stand Chip"
            ]
          ]
        }
      },
      {
        "id": "customizer-settings",
        "title": "Customizer Settings, Poses & Emote Wheel",
        "content": "Beyond color palettes, players can customize their character's presence using the expanded pose and emote system.",
        "steps": [
          "Press P to execute your Stand's signature JoJo pose (charges EX gauge at 1%/sec).",
          "Press L to open the 67-Emote Wheel; players can rotate freely during emote animations.",
          "Visit the Photography Room in Lenny's garage to capture high-res screenshots for the in-game Gallery app.",
          "Toggle 'Map Clutter' in settings to remove ambient debris and maximize performance in 60 FPS combat."
        ]
      }
    ]
  },
  {
    "slug": "ranked-mode",
    "title": "Stand Out 1v1 Ranked Mode Guide: UPDATE 2 ELO, Shop & Dolly Dagger",
    "category": "Endgame & Raids",
    "description": "Competitive Ranked Mode in UPDATE 2 (updated Dec 19, 2026): 300 ELO range, 2v2 double win ELO, Dec 10–12 Ranked-only experimental tests (EXP-bar Evasive, Barrage pilot, Beach Boy, Dolly Dagger, Vampire corpses, HDP), and restored Dolly Dagger.",
    "readingTime": "8 min read",
    "updatedDate": "2026-12-19",
    "tableOfContents": [
      {
        "id": "entry-requirements",
        "title": "Entry Requirements & Matchmaking Format"
      },
      {
        "id": "competitive-rules",
        "title": "Competitive Rules & Arena Mechanics"
      },
      {
        "id": "elo-tier-structure",
        "title": "ELO Rating Tiers & Division Thresholds"
      },
      {
        "id": "dolly-dagger-unlock",
        "title": "1,850 ELO Milestone: Unlocking Dolly Dagger"
      },
      {
        "id": "top-meta-picks",
        "title": "Ranked Meta Stand Tier Picks & Matchups"
      },
      {
        "id": "penalty-system",
        "title": "Combat Tag Leaver Penalties & Anti-Disconnect"
      },
      {
        "id": "ranked-2v2-hotfixes",
        "title": "Dec 8–10 Ranked 2v2 ELO & Matchmaking Hotfixes"
      },
      {
        "id": "dec-10-12-ranked-experiments",
        "title": "Dec 10–12 Ranked-Only Experimental Tests & Fixes"
      }
    ],
    "sections": [
      {
        "id": "entry-requirements",
        "title": "Entry Requirements & Matchmaking Format",
        "content": "Ranked Mode Beta is the premier competitive 1v1 arena experience in STAND OUT. Designed for endgame players who have perfected their parry timings and builds, the queue matches combatants worldwide based on hidden MMR and visible ELO score.",
        "steps": [
          "Level Gate: Requires Level 60 minimum. Standless characters and players below Level 60 cannot enter the queue.",
          "Queue Access: Enter matchmaking via the in-game Phone app under the Ranked icon, or speak to the Arena Gatekeeper at the Stadium.",
          "Format: Best-of-3 round format inside enclosed gladiator arenas (no environmental out-of-bounds stalling).",
          "Match Clock: 3 minutes per round. If the timer expires, the duelist with higher remaining HP percentage wins the round."
        ],
        "tips": [
          "Reach max Level 100 (300 Stat Points) before grinding high ELO, as HP and Power scaling directly affect combo survival.",
          "Warm up parry timings in free-for-all public servers first to calibrate your 0.12s reaction window."
        ]
      },
      {
        "id": "competitive-rules",
        "title": "UPDATE 2 Matchmaking, ELO Scaling & Ranked Shop",
        "content": "UPDATE 2 (Dec 5, 2026) overhauled Ranked queues and rewards: matchmaking ELO range expanded from 200 to 300 ELO for faster games, ELO gain jumped ~40% while ELO loss was halved (-50%), Ranked wins now award double EXP and +25% Dalas, Heavy Hitters leaderboard was replaced by the Ranked Leaderboard, and the Ranked Shop added Rokakakas with lower Arrow prices.",
        "steps": [
          "UPDATE 2 ELO Tuning: 300-point ELO queue spread (up from 200), ~40% higher ELO gains, 50% lower ELO losses, 2x Ranked Win EXP, and +25% Dalas.",
          "Ranked Shop Buff: Rokakakas were added directly to the Ranked Shop and Arrow costs were reduced.",
          "CTR Ranked Rain Cycle & Mode Safeguards: Every Ranked match cycles 30–60s dry into 60s active rain (buffed 3-EX Ocarina helps CTR), health packs remain disabled, and Rolling Stones cannot one-tap.",
          "UPDATE 2 Combat Meta: Brief M2 hyperarmor (punishable on whiff), anti-backpedal run slow, 40s Universal Evasive, and Time Stop non-combo-start protection."
        ],
        "warning": "Disabling player shadows or using uncapped FPS external injectors that tamper with physics ticks is monitored and subject to competitive matchmaking bans."
      },
      {
        "id": "elo-tier-structure",
        "title": "ELO Rating Tiers & Division Thresholds",
        "content": "All players begin their competitive journey at 1,000 baseline ELO. Winning matches earns between +18 and +32 ELO depending on the opponent's rating differential, while defeats deduct a similar amount.",
        "table": {
          "headers": [
            "Rank Tier",
            "ELO Range",
            "Division Badge",
            "Seasonal Rewards"
          ],
          "rows": [
            [
              "Bronze",
              "1,000 – 1,199 ELO",
              "Bronze Crest",
              "5,000 Dalas + 1 Lucky Arrow"
            ],
            [
              "Silver",
              "1,200 – 1,399 ELO",
              "Silver Crest",
              "15,000 Dalas + 2 Lucky Arrows"
            ],
            [
              "Gold",
              "1,400 – 1,599 ELO",
              "Gold Crest",
              "30,000 Dalas + Bizarre Arrow"
            ],
            [
              "Platinum",
              "1,600 – 1,749 ELO",
              "Platinum Crest",
              "50,000 Dalas + Platinum Nameplate"
            ],
            [
              "Diamond",
              "1,750 – 1,849 ELO",
              "Diamond Crest",
              "75,000 Dalas + Glowing Diamond Aura"
            ],
            [
              "Master",
              "1,850 – 2,099 ELO",
              "Master Crest",
              "Dolly Dagger Stand Chip + Exclusive Ranked Title"
            ],
            [
              "Pinnacle (Top 50)",
              "2,100+ ELO",
              "Grandmaster Crest",
              "Golden Stand Aura + Top 50 Leaderboard Badge"
            ]
          ]
        }
      },
      {
        "id": "dolly-dagger-unlock",
        "title": "Unlocking Dolly Dagger (Restored Live in UPDATE 2)",
        "content": "After temporarily testing its Phantasmagoria Burst rework (Nov 30), Dolly Dagger was restored back into Exclusive Stands on December 5, 2026 ('Obtainable by getting elo in ranked'). Climb Ranked ELO to unlock Dolly Dagger—and use Phantasmagoria Burst to force self-damage reflection onto burst duelists.",
        "steps": [
          "Reach 1,850 ELO in standard 1v1 Ranked ladder.",
          "Collect your Dolly Dagger Chip directly from the ranked rewards tab in your Phone.",
          "Even if your rating subsequently drops below 1,850 later in the season, your unlocked Dolly Dagger chip is permanent."
        ],
        "tips": [
          "Dolly Dagger excels against burst brawlers like Star Platinum, The Hand, and Crazy Diamond by turning their high-damage swings back onto themselves."
        ]
      },
      {
        "id": "top-meta-picks",
        "title": "Ranked Meta Stand Tier Picks & Matchups",
        "content": "Following UPDATE 2 (Level 100 / 300 SP), Weather Report, Manhattan Transfer, Highway Star's 2-EX Footprint Storm, and updated Six Pistols join established tournament threats.",
        "steps": [
          "Weather Report (Z / Pinnacle): 4-element stance swapping mid-action (Dec 6), 3-EX Heavy Weather with full set, and lightning stun pressure.",
          "White Album (S+ Tier): Buffed barrage damage (Dec 5) + Ice Armor's +10% DR + 1-EX Gently Weeps still walls projectile zoners.",
          "Manhattan Transfer (A+ Tier, Buffed Dec 6): 2.5x longer sniper lock-on range (including out-of-combat targets) forces constant cover respect.",
          "King Crimson, SPTW & Highway Star: Time Erase & 2-EX Footprint Storm dominate neutral when paired with anti-run punishers.",
          "Six Pistols & Silver Chariot: Six Pistols gains M1 damage, M2 hyperarmor/cue, aim-assist redirects, healing Salami, and a Pistol Whip EX grab."
        ]
      },
      {
        "id": "penalty-system",
        "title": "Combat Tag Leaver Penalties & Anti-Disconnect",
        "content": "Quitting or disconnecting during an active Ranked match triggers automatic forfeiture.",
        "steps": [
          "Leaving during an active match counts as an immediate 0-2 match loss.",
          "The leaver loses 40 ELO flat (double normal loss penalty).",
          "Repeated combat disconnects within 24 hours incur an escalating 15-minute to 2-hour queue timeout."
        ]
      },
      {
        "id": "ranked-2v2-hotfixes",
        "title": "Dec 8–10 Ranked 2v2 ELO & Matchmaking Hotfixes",
        "content": "Follow-up hotfixes on December 8–10 adjusted 2v2 team Ranked progression alongside UPDATE 2's 300-ELO solo tuning:",
        "steps": [
          "2v2 Double Win ELO: Winning a Ranked 2v2 match now awards double ELO to accelerate duo team climbing.",
          "2v2 Loss Scaling & Range: Defeats in Ranked 2v2 deduct slightly more ELO than before, while the 2v2 matchmaking ELO spread was widened so high-ranked duos find matches faster."
        ]
      },
      {
        "id": "dec-10-12-ranked-experiments",
        "title": "Dec 10–12 Ranked-Only Experimental Tests & Fixes",
        "content": "Following the Dec 8–10 hotfixes, Studio Umbra rolled out a set of [Ranked Only / Experimental] balance tests on Dec 10–12 UTC. Developers noted these apply strictly to Ranked Mode for testing and feedback—not automatically as permanent open-world rules:",
        "steps": [
          "EXP-Bar Ranked Evasive [Ranked Only / Experimental]: Evasive runs off the EXP bar with a slightly increased cooldown (Dec 10). Dec 11–12 fixed it failing to reset on death and ensured it consumes the full bar.",
          "Ranked Vampire Corpses [Ranked Only / Experimental]: Feeding from corpses in Ranked still grants Blood, but no longer restores HP (Dec 10).",
          "Barrage Pilot Tech [Ranked Only / Experimental]: If your barrage hits only a single target in Ranked, your other moves can no longer hit that target during the barrage. Multi-target barrages keep their original behavior (Dec 11–12).",
          "Beach Boy Line Limit [Ranked Only / Experimental]: Beach Boy users can no longer hit their own fishing line inside Ranked Mode (Dec 11–12).",
          "Dolly Dagger Reflection Cooldown [Ranked Only / Experimental]: Reflection cooldown was increased in Ranked Mode (exact new second count not published) (Dec 11–12).",
          "Heaven's Door Prime Self-Write Cooldown [Ranked Only / Experimental]: Self-write cooldown now starts after the write finishes instead of on initial press (Dec 11–12).",
          "Bug Fixes: Fixed an infinite forcefield bug in Ranked and applied a tentative fix for the mobile Ranked UI (Dec 10 late)."
        ],
        "warning": "Do not assume Ranked-only tests apply in open-world servers unless confirmed in a future global patch note."
      }
    ]
  },
  {
    "slug": "car-tuning",
    "title": "Stand Out Car Tuning Guide: Upgrades, Parts & Customization",
    "category": "Progression",
    "description": "Master vehicle mechanics and car tuning in Roblox STAND OUT. In-depth guide to using the Gang Car Lift, installing V6/V8/Twin Turbo engines, defensive armor plating, security alarms, and self-destruct devices.",
    "readingTime": "7 min read",
    "updatedDate": "2026-11-22",
    "tableOfContents": [
      {
        "id": "car-lift-access",
        "title": "Accessing the Car Lift (Gang Garage & Lenny's)"
      },
      {
        "id": "engine-tuning",
        "title": "Engine & Transmission Upgrades (Speed & Acceleration)"
      },
      {
        "id": "armor-reinforcement",
        "title": "Armor Plating, Reinforced Windows & Bumpers"
      },
      {
        "id": "utility-electronics",
        "title": "Utility Systems: Alarms, Radar Jammer & Self-Destruct"
      },
      {
        "id": "costs-rep-requirements",
        "title": "Upgrade Costs & Gang Reputation Requirements"
      },
      {
        "id": "tactical-vehicle-combat",
        "title": "Vehicle Combat Tactics & Stand Synergy"
      }
    ],
    "sections": [
      {
        "id": "car-lift-access",
        "title": "Accessing the Car Lift (Gang Garage & Lenny's)",
        "content": "Update 1 overhauled vehicle mechanics in STAND OUT, converting standard street cars into customizable tactical assets. To tune your vehicle, you must drive onto a specialized hydraulic Car Lift.",
        "steps": [
          "Public Car Lift: Located inside Lenny's Auto Repair shop downtown. Accessible by all players for standard Dalas fees.",
          "Gang Car Lift: Gangs that capture territory or purchase a Gang Garage unlock private car lifts offering 20% discount on all tuning parts.",
          "Activation: Drive your vehicle onto the yellow boundary markers on the lift, exit the driver seat, and interact with the wall control console."
        ],
        "tips": [
          "Always repair vehicle body health at Lenny's before applying performance mods, as wrecked chassis cannot support high-tier engines."
        ]
      },
      {
        "id": "engine-tuning",
        "title": "Engine & Transmission Upgrades (Speed & Acceleration)",
        "content": "Upgrading your vehicle's powerplant determines top speed, acceleration curves, and hill-climbing torque across Honolulu.",
        "table": {
          "headers": [
            "Engine Tier",
            "Top Speed",
            "Acceleration Bonus",
            "Cost (Dalas)",
            "Reqs"
          ],
          "rows": [
            [
              "Stock Inline-4",
              "45 studs/sec",
              "Baseline (1.0x)",
              "Free / Default",
              "None"
            ],
            [
              "Tuned V6 Engine",
              "65 studs/sec",
              "+30% Acceleration",
              "12,500 Dalas",
              "Level 20"
            ],
            [
              "High-Torque V8",
              "85 studs/sec",
              "+65% Acceleration",
              "35,000 Dalas",
              "Level 40"
            ],
            [
              "Twin Turbo Supercharger",
              "110 studs/sec",
              "+110% Acceleration",
              "80,000 Dalas",
              "Level 60 + Gang Rep 3"
            ]
          ]
        }
      },
      {
        "id": "armor-reinforcement",
        "title": "Armor Plating, Reinforced Windows & Bumpers",
        "content": "Vehicles are frequently targeted by enemy Stand barrages, Highway Star traps, and projectile fire during gang cargo transport. Defensive upgrades increase vehicle hit points and shield occupants from stray bullets.",
        "steps": [
          "Heavy Plating: Increases car base HP from 250 up to 750 HP, absorbing significant explosive and barrage damage.",
          "Reinforced Bumper: Transforms your front grill into a battering ram, dealing up to 45 crash damage to enemies on foot.",
          "Bulletproof Glass: Prevents snipers and pistol users from shooting the driver through front and side windows.",
          "Offroad Tires: Eliminates traction loss when driving across sand dunes, grass verges, and mountainous slopes."
        ]
      },
      {
        "id": "utility-electronics",
        "title": "Utility Systems: Alarms, Radar Jammer & Self-Destruct",
        "content": "Advanced electronics turn your car into a high-tech fortress or a devastating ambush weapon.",
        "steps": [
          "Security Alarm: Sounds a loud klaxon and triggers a localized 5-second stun if an unauthorized player attempts to hotwire your car.",
          "Radar Jammer: Hides your vehicle icon and passengers from enemy Huber and minimap tracking.",
          "Self-Destruct Module: Installed in the glove compartment. The driver can trigger a 3-second countdown that detonates the vehicle for 120 massive AOE damage to surrounding enemies."
        ],
        "warning": "Triggering Self-Destruct destroys your car chassis, requiring a tow retrieval fee at Lenny's to respawn the vehicle."
      },
      {
        "id": "costs-rep-requirements",
        "title": "Upgrade Costs & Gang Reputation Requirements",
        "content": "Top-tier vehicle parts require both financial investment in Dalas and standing within your Gang syndicate.",
        "steps": [
          "Complete Gang Cargo Deliveries to accumulate Gang Reputation tokens.",
          "Gang members holding rank of Lieutenant or higher can authorize communal garage funds for vehicle fleet tuning.",
          "Discounts: Upgrades purchased at a territory-controlled Gang Garage are discounted by 20% compared to Lenny's public garage."
        ]
      },
      {
        "id": "tactical-vehicle-combat",
        "title": "Vehicle Combat Tactics & Stand Synergy",
        "content": "Certain Stands synergize extraordinarily well with tuned vehicles.",
        "tips": [
          "Crazy Diamond Synergy: Crazy Diamond's Reconstruction (H) can instantly repair wrecked or smoking vehicles back to 100% HP during high-speed chases.",
          "Bad Company Synergy: Soldiers and Tanks can fire from the back of an armored flatbed truck, creating a mobile artillery fortress.",
          "The Hand Synergy: The Hand can use Bring to Me (E) while riding shotgun to pull fleeing enemy drivers straight out of their cockpits."
        ]
      }
    ]
  },
  {
    "slug": "highway-star-raid",
    "title": "Highway Star Raid Guide: Mechanics, Yuya Boss & Drops",
    "category": "Endgame & Raids",
    "description": "Complete strategy guide for the Highway Star Raid in STAND OUT. Start via Donatello outside the Museum of Oahu, master the traffic chase and Yuya Fungami fight, and farm the fixed Part 4 Arrow & Highway Star Chip drops.",
    "readingTime": "9 min read",
    "updatedDate": "2026-11-26",
    "tableOfContents": [
      {
        "id": "entry-reqs",
        "title": "Raid Entry & Level Requirements"
      },
      {
        "id": "tunnel-chase",
        "title": "Stage 1: High-Speed Tunnel Chase (60 km/h)"
      },
      {
        "id": "trap-room",
        "title": "Stage 2: Scent Trap & Flesh Room"
      },
      {
        "id": "yuya-boss",
        "title": "Boss Fight: Yuya Fungami"
      },
      {
        "id": "loot-table",
        "title": "Drop Rates & Raid Shop Tokens"
      }
    ],
    "sections": [
      {
        "id": "entry-reqs",
        "title": "Raid Entry & Level Requirements",
        "content": "The Highway Star Bizarre Adventure raid is entered by speaking to Donatello in the park outside the Museum of Oahu (using the generic raid lobby system). Bring a vehicle—Stage 2 requires driving into oncoming traffic while Hey Ya! locates Yuya Fungami. Solo and party runs (1–4 players) are supported on Regular and Hard difficulties.",
        "steps": [
          "Visit Donatello in the park outside the Museum of Oahu to open the Raid selector.",
          "Select Highway Star Raid and choose Regular or Hard difficulty.",
          "Ensure you have a vehicle ready for the traffic pursuit objective.",
          "Note: Hard raids carry a 20-minute cooldown on clear (25 minutes for Regular); losing a raid incurs zero cooldown."
        ],
        "tips": [
          "Equip stamina and walkspeed accessories like Enrico's Pants or Stardust Crusader gear to maintain sprint velocity during tunnel obstacles.",
          "Avoid heavy low-mobility Stands unless paired with high-mobility Sub-Abilities like Caesar Hamon."
        ]
      },
      {
        "id": "tunnel-chase",
        "title": "Stage 1: High-Speed Tunnel Chase (60 km/h)",
        "content": "Highway Star consists of three core objectives: (1) Get Highway Star to half HP, (2) Drive into oncoming traffic while Hey Ya! tracks down where the dead Highway Star user is, and (3) Kill Highway Star. Nurse NPCs also spawn inside the raid instance.",
        "steps": [
          "Phase 1: Burst Highway Star down to 50% HP while avoiding Scent Traps and Nutrient Siphon.",
          "Phase 2: Spawn your vehicle and drive into oncoming traffic while Hey Ya! pinpoints the user's location.",
          "Phase 3: Finish off Highway Star; remember that killing a raid boss grants an instant full HP heal.",
          "Tip: Use Universal Evasive (X, 30s CD) if trapped in Footprint Storm."
        ],
        "warning": "Getting caught by the pursuit footsteps inflicts Nutrient Drain, siphoning 25% of your total health and converting it into a boss heal."
      },
      {
        "id": "trap-room",
        "title": "Stage 2: Scent Trap & Flesh Room",
        "content": "Inside the ruined diagnostic clinic, the team enters an illusory flesh room where disembodied hands emerge from walls and floors. Squad members must eliminate 12 room apparitions while managing rapidly draining oxygen. Breaking 3 ventilation grates across the ceiling clears the miasma.",
        "tips": [
          "Use wide-clearing AoE attacks like Star Finger or November Rain's Heavy Downpour to clear apparitions quickly.",
          "Designate one fast player to break the high wall grates using ranged projectiles."
        ]
      },
      {
        "id": "yuya-boss",
        "title": "Boss Fight: Yuya Fungami",
        "content": "Yuya Fungami fights from hospital bed traction before breaking free in Phase 2. In Phase 1, he commands Highway Star clones to execute multi-directional pounces. In Phase 2 (below 50% HP), Yuya gains high-speed motor gliding, creating scent traps and delivering rapid 30-hit nutrient-draining barrages.",
        "steps": [
          "Phase 1 (100%-50% HP): Focus DPS on the central bed while parrying incoming clone dashes with F.",
          "Watch for the 'Scent Lock' prompt: execute a Universal Evasive (X) immediately to break free.",
          "Phase 2 (50%-0% HP): Bait Yuya's high-speed motor charge into tunnel walls to trigger a 3-second stun window.",
          "Unload high-damage awakenings (Time Stop or Heavy Overdrives) during his wall collision recovery."
        ]
      },
      {
        "id": "loot-table",
        "title": "Drop Rates & Raid Shop Tokens",
        "content": "Clearing the Highway Star Raid awards Coins, EXP, Highway Star Tokens, and item drops. Crucially, the November 22–23 patch fixed a bug where the raid dropped Part 5 Focus Arrows—it now properly drops Mysterious Arrow [Part 4]!",
        "table": {
          "headers": [
            "Reward Item",
            "Regular Difficulty",
            "Hard Difficulty",
            "Highway Star Shop"
          ],
          "rows": [
            [
              "Coins (Dalas)",
              "2,500 – 3,500",
              "5,000 – 7,000",
              "—"
            ],
            [
              "EXP",
              "1,800 – 2,200 (+15% buff)",
              "4,000 – 5,000",
              "—"
            ],
            [
              "Highway Star Stand Chip",
              "Not Listed",
              "1.0% Drop",
              "200 Tokens"
            ],
            [
              "Mysterious Arrow [Part 4] (Fixed!)",
              "3.0% Drop",
              "5.0% Drop",
              "40 Tokens"
            ],
            [
              "Mysterious Arrow",
              "62% Drop",
              "86% Drop",
              "7 Tokens"
            ],
            [
              "Lucky Arrow",
              "16% Drop",
              "49% Drop",
              "17 Tokens"
            ],
            [
              "Bizarre Arrow",
              "9.6% Drop",
              "27% Drop",
              "33 Tokens"
            ],
            [
              "Arrow Part",
              "x2–4 (80%)",
              "x3–5 (79%)",
              "4x for 8 Tokens"
            ],
            [
              "Steel Ingot",
              "x3–5 (53%)",
              "Not Listed",
              "4x for 10 Tokens"
            ],
            [
              "Stone Mask",
              "Not Listed",
              "23% Drop",
              "40 Tokens"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "side-quests",
    "title": "Stand Out Side & Repeatable Quests Guide: All 16 Quests, NPCs & Rewards",
    "category": "Progression",
    "description": "Complete guide to all 16 Side & Repeatable Quests in UPDATE 1.5: Number One (Angelo's Eye), Affordable Bamboozle (Part 4 Arrow), Seal The Deal (Joseal Badge), The Honored One (Six Eyes), and Bandit Problem fix.",
    "readingTime": "11 min read",
    "updatedDate": "2026-12-10",
    "tableOfContents": [
      {
        "id": "overview",
        "title": "Side Quests Overview & Mechanics"
      },
      {
        "id": "weather-quests",
        "title": "Weather-Dependent Quests (Rain & Fog)"
      },
      {
        "id": "school-quests",
        "title": "McKinley High School Quests"
      },
      {
        "id": "museum-quests",
        "title": "Museum & Lore Quests"
      },
      {
        "id": "rewards-summary",
        "title": "Exclusive Accessory Rewards Summary"
      }
    ],
    "sections": [
      {
        "id": "overview",
        "title": "Side Quests Overview & Mechanics",
        "content": "Side quests and repeatable errands reward vital Progression arrows and unique combat Accessories that never drop from standard mobs. UPDATE 1.5 and follow-up December 1–3 updates added 4 major Side Quests (Number One, Affordable Bamboozle, Seal The Deal, The Honored One), added proper turn-in rewards to Bandit Problem (+ promo code IMSORRYBANDITS), and categorized repeatable tasks separately under Repeatable Quests.",
        "tips": [
          "Check the in-game weather icon before seeking out weather-dependent quest givers like Blackmore or the Old Lady.",
          "Many side quests require specific story chapters completed before the NPC will offer dialogue."
        ]
      },
      {
        "id": "weather-quests",
        "title": "Weather-Dependent Quests (Rain, Fog & Thunderstorm)",
        "content": "Three major side quests now require dynamic server weather: Catch The Rainbow (Rain), The Statue of Sorrow (Fog), and The Honored One (Thunderstorm).",
        "steps": [
          "The Honored One (Thunderstorm Only): Wait for a Thunderstorm and find Homeless Magician at the 2nd construction zone near Bobby. Gather 3 artifacts (Construction zones, Sketchy Man, Donatello), beat his Arm Wrestling & Go Fish Docks challenges, breathe on the beach, look up at the Clock Tower, defeat Crazy Theorist (Mandom), and open the Docks dumpster for +3,000 Dalas, Crumpled Tinfoil Hat, and Six Eyes.",
          "Catch The Rainbow (Rain Only): Speak with Blackmore behind McKinley High School during rain and secure the cauldron.",
          "The Statue of Sorrow (Fog Only): Speak with Old Lady behind IKO IKO during fog to hunt Rolling Stones."
        ],
        "warning": "During The Statue of Sorrow, if Rolling Stones makes physical contact with your character, you receive the Slave of Fate accessory instead of the Hand of Fate."
      },
      {
        "id": "school-quests",
        "title": "High School, Morioh & Beachfront Quests (UPDATE 1.5)",
        "content": "Usagi's Bandit Problem outside McKinley High (defeat 5 bandits) now properly grants turn-in rewards after UPDATE 1.5 (with code IMSORRYBANDITS granting 1 Bizarre Arrow compensation). Elsewhere in town, tackle Bricky's Number One beside Big Chop's Garden (15 Rokakas -> Angelo's Eye + Lucky/Bizarre Arrows), Distressed Designer's Affordable Bamboozle behind Rohan's Villa (villa sketchbook stealth -> +5 Mysterious Arrows + First Clear Part 4 Arrow!), and Lazy Landscaper's Seal The Deal at The Shore (defeat 3 seals, Sealsar Zeppeli, ride Josef Joseal offshore & beat Clash with basic attacks -> $5,000 + Joseal Badge). Downtown at IKO IKO Boutique, Meryl Mei Qi also offers the 13-step To Become A Fashionista Builder/accessory quest (/guides/to-become-a-fashionista/), while Sketchy Man's Clean Business quest awards 4,000 Dalas on completion plus an extra 500 Dalas, This Coat is on Fire, and Magnus Lighter if you speak to Sketchy Man after the explosion. Note Dec 8–10 hotfixes also fixed Seal The Deal's completion GUI and zombie seals."
      },
      {
        "id": "museum-quests",
        "title": "Museum & Lore Quests",
        "content": "The Honolulu Museum of History houses two critical end-game side quests: Museum Errands and Space Oddity.",
        "steps": [
          "Museum Errands: Speak with the Receptionist, inspect 4 historical exhibits, retrieve land records, and obtain a signature from Meryl, Big Chop, Lettuce Trader, or Jodio to claim the Record Keeper's Monocle.",
          "Space Oddity: Unlocked only after indexing 45+ Stands. Meet Major Tom behind the grand staircase, collect 16 academic surveys across Oahu, deliver papers to D'Arby, and craft 1 Bizarre Arrow to unlock the exclusive Jojosapiens Stand Chip."
        ]
      },
      {
        "id": "rewards-summary",
        "title": "Exclusive Accessory Rewards Summary",
        "content": "Key accessories exclusive to side quest completions:",
        "table": {
          "headers": [
            "Quest Name",
            "NPC Giver",
            "Primary Reward",
            "Key Effect / Value"
          ],
          "rows": [
            [
              "Number One",
              "Bricky",
              "Angelo's Eye + Lucky & Bizarre Arrow",
              "+10 Abil, +5 Str, +3% DR & Mark Execute"
            ],
            [
              "Affordable Bamboozle",
              "Distressed Designer",
              "5x Arrows (+3 & 1 Part 4 First Clear)",
              "+2,500 Dalas & Part 4 Arrow access"
            ],
            [
              "Seal The Deal",
              "Lazy Landscaper",
              "Joseal Badge + $5,000 Dalas",
              "+8 Abil, -5 HP, +15% Detector rare weight"
            ],
            [
              "The Honored One (Storm)",
              "Homeless Magician",
              "Six Eyes + Crumpled Tinfoil Hat",
              "+6 Abil, +6 HP, Limitless Pose & Tinfoil catalyst"
            ],
            [
              "Bandit Problem (Fixed)",
              "Usagi",
              "Fixed UPDATE 1.5 Quest Payouts",
              "Defeat 5 Bandits (+ code IMSORRYBANDITS)"
            ],
            [
              "Yo-Yo, What the hell, Ma?!",
              "Lettuce Trader",
              "Trader's Sticky Hat (1st Clear)",
              "+6 Abil, +3 Str, +10% Crouch"
            ],
            [
              "To Become A Fashionista",
              "Meryl Mei Qi (IKO IKO)",
              "Original Saved Accessory (Builder Path)",
              "13 objectives w/ Jodio & Rohan (Dalas/EXP unpublished)"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "bounties",
    "title": "Stand Out Bounties Guide: All 13 Contracts, Timers & Rewards",
    "category": "Economy",
    "description": "Complete guide to all 13 daily bounty contracts in Roblox STAND OUT. Contract requirements, fail conditions, death limits, and clothing drop tables.",
    "readingTime": "10 min read",
    "updatedDate": "2026-12-10",
    "tableOfContents": [
      {
        "id": "bounty-system",
        "title": "How Bounties Work & Phone App"
      },
      {
        "id": "contract-table",
        "title": "All 13 Bounty Contracts Breakdown"
      },
      {
        "id": "timer-rules",
        "title": "Timers, Death Limits & Failure Rules"
      },
      {
        "id": "loot-pools",
        "title": "Exclusive Outfit & Stand Chip Drops"
      }
    ],
    "sections": [
      {
        "id": "bounty-system",
        "title": "How Bounties Work & Phone App",
        "content": "Bounties are repeatable, timed combat contracts that serve as the primary source of Dalas currency, Mysterious Arrows, and exclusive character accessories (Jodio's, Paco's, Rohan's, and Usagi's clothing lines). Once you receive the Smartphone from Meryl Mei Qi in Storyline Chapter 4, you can accept bounties remotely anywhere on the map or visit Bounty Officer Petyr downtown.",
        "tips": [
          "Always activate the Phone contract interface immediately upon joining a server to check high-tier rewards.",
          "Bounties with death limits (like 4-death or 8-death limits) fail instantly if your party wipes; play cautiously."
        ]
      },
      {
        "id": "contract-table",
        "title": "All 13 Bounty Contracts Breakdown",
        "content": "Verified specifications for all 13 official bounty contracts in STAND OUT:",
        "table": {
          "headers": [
            "Contract Title",
            "Time Limit",
            "Death Limit",
            "Target Location",
            "Key Outfit / Reward"
          ],
          "rows": [
            [
              "Dispose of the Vampires",
              "12:00",
              "None",
              "Cemetery District",
              "Stone Mask / Mysterious Arrow"
            ],
            [
              "Cheap Jewelry, Expensive Problem",
              "10:00",
              "4 Deaths",
              "Galleria Arcade",
              "Dragona's Set"
            ],
            [
              "Save Chubby Baby",
              "10:00",
              "8 Deaths",
              "Waikiki Reef",
              "Mysterious Arrows"
            ],
            [
              "Trust me on This One",
              "09:36",
              "None",
              "Warehouse Vents",
              "Usagi Set + Pet Treats & Back Ointment (UPDATE 2)"
            ],
            [
              "Your Personal Helper Friend",
              "09:36",
              "8 Deaths",
              "Construction Site",
              "Jodio's Outfit Set"
            ],
            [
              "Three Wishes",
              "12:00",
              "None",
              "Bazaar Courtyard",
              "Rohan's Clothing Set"
            ],
            [
              "Small Change, Big Problem",
              "10:00",
              "None",
              "Central Park",
              "Shigechi's Set"
            ],
            [
              "Missing Frog",
              "09:00",
              "4 Deaths",
              "Waterfall Basin",
              "Rokaka Seed (Dec 8–10 fixed Hubert spawn)"
            ],
            [
              "Paco's Challenge",
              "09:00",
              "None",
              "Muscle Beach",
              "Paco's Jacket & Pants"
            ],
            [
              "Rohan's Drawing Contest",
              "09:00",
              "None",
              "Rohan's Villa",
              "Rohan's G-Pen & Earrings"
            ],
            [
              "Usagi's Karaoke Night",
              "10:00",
              "None",
              "Neon Karaoke",
              "Usagi's Accessories"
            ],
            [
              "Four Iced Teas / Iced Tea Run",
              "10:00",
              "None",
              "Seaside Drink Stand",
              "Lucky Arrow + Joseph's Hat (UPDATE 2)"
            ],
            [
              "Merchant Manager & Clean Business",
              "Varies",
              "None",
              "Docks / Cargo Run",
              "This Coat is on Fire + Magnus Lighter (UPDATE 2)"
            ],
            [
              "D'Arby's Rematch",
              "10:00",
              "None",
              "Casino VIP Table",
              "D'Arby's Set & Stand Chip"
            ]
          ]
        }
      },
      {
        "id": "timer-rules",
        "title": "Timers, Death Limits & Failure Rules",
        "content": "Every bounty contract operates on strict mission constraints. If the timer reaches 00:00 or your party exceeds the allotted death count, the contract terminates immediately with zero payout. Additionally, logging out or switching servers while a bounty is active forfeits the contract fee.",
        "steps": [
          "Check the death limit badge on the top-right HUD before engaging the target.",
          "Use crowd control moves (such as Star Finger or String Entangle) to isolate elite targets.",
          "In 4-death contracts like Missing Frog, do not attempt solo melee rushing if health is below 50%."
        ]
      },
      {
        "id": "loot-pools",
        "title": "Exclusive Outfit & Stand Chip Drops",
        "content": "Bounty rewards now double as your key farm for Elimination Tickets (cap 5) alongside UPDATE 2 accessory drops: Joseph's Hat (+8% Hamon charge, from Iced Tea Run), Pet Treats (+10% Animal Stand dmg) & Back Ointment (from Hey Ya's Trust Me on This One), and Magnus Lighter (+6% Burn DMG, from Merchant Manager & Clean Business). Standard contracts also pay 1,500–3,500 Dalas and arrows, while Dec 6 fixed bounty tracking so Elimination Tickets no longer count as blocking items and Petyr's board stops snapping to top."
      }
    ]
  },
  {
    "slug": "secret-stands",
    "title": "Secret Stands Guide: How to Get Jojosapiens, SPTW, TWAU & Exclusive Kits",
    "category": "Progression",
    "description": "Unlock every non-arrow secret Stand in STAND OUT: Jojosapiens (2 forms, 14 upgrades, regular arrow re-rolls after unlock), SPTW, TWAU, Dolly Dagger, and Heaven's Door Prime.",
    "readingTime": "12 min read",
    "updatedDate": "2026-11-26",
    "tableOfContents": [
      {
        "id": "overview",
        "title": "Secret & Non-Arrow Stands Overview"
      },
      {
        "id": "jojosapiens",
        "title": "Jojosapiens: Space Oddity Questline"
      },
      {
        "id": "sptw-evolution",
        "title": "Star Platinum: The World (SPTW)"
      },
      {
        "id": "twau-swap",
        "title": "The World: Alternative Universe (TWAU)"
      },
      {
        "id": "exclusive-ranked",
        "title": "Ranked & Supporter Stands (Dolly Dagger & HP Prime)"
      }
    ],
    "sections": [
      {
        "id": "overview",
        "title": "Secret & Non-Arrow Stands Overview",
        "content": "While most Stands in STAND OUT can be rolled from Mysterious Arrows, several elite Stands are completely excluded from the arrow table. These secret Stands require specialized evolution items, high-tier competitive rankings, or extensive multi-step questlines to unlock.",
        "tips": [
          "Do not waste Lucky or Bizarre Arrows trying to roll SPTW, TWAU, or Jojosapiens; their probability on arrows is strictly 0.00%.",
          "Ensure your character reaches Level 50+ (up to the Level 100 cap / 300 SP) before attempting secret Stand evolutions."
        ]
      },
      {
        "id": "jojosapiens",
        "title": "Jojosapiens: Space Oddity Questline",
        "content": "Jojosapiens is unlocked through Major Tom's Space Oddity questline inside the Museum of Oahu (requires 45 Stands unlocked). Update 1 doubled Data gain to 4 Data per correct Questionnaire answer and 2 Data per full combo (every 8s), powering 2 transformation forms (Imperfect JoJo at 1 EX Bar and Ultimate JoJo at 3 EX Bars / 42 Data) and 14 Survey Upgrades. Once unlocked, Jojosapiens can also be pulled again from regular arrows (Nov 23).",
        "steps": [
          "Index 45+ Stands using arrows and storage chips.",
          "Speak with Major Tom beneath the Museum staircase to accept Space Oddity.",
          "Search Oahu for all 16 academic field survey scrolls.",
          "Bring the survey papers to Daniel J. D'Arby at The Docks.",
          "Craft 1 Bizarre Arrow at a Master Workbench (9 Mysterious Arrows or 3 Lucky Arrows + Shard).",
          "Deliver the Bizarre Arrow to Major Tom to receive the permanent Jojosapiens Stand Chip."
        ]
      },
      {
        "id": "sptw-evolution",
        "title": "Star Platinum: The World (SPTW)",
        "content": "Star Platinum: The World is the premier direct combat evolution in the game. To evolve base Star Platinum into SPTW, reach at least Level 50 (up to Level 100 / 300 SP cap) and consume an Opal Rokakaka while holding Star Platinum.",
        "steps": [
          "Obtain Star Platinum from Mysterious Arrows (~0.50%) or Part 3 Focus Arrows (5.0%).",
          "Level up to at least Level 50 (Level 100 max cap = 300 SP).",
          "Acquire an Opal Rokakaka via gardening mutation (3.0% base) or raid drop.",
          "Equip Star Platinum, consume the Opal Rokakaka, and confirm the evolution prompt."
        ]
      },
      {
        "id": "twau-swap",
        "title": "The World: Alternative Universe (TWAU)",
        "content": "The World: Alternative Universe is an alternate universe variant armed with revolvers, wire tripmines, and compact Time Stop. Using an Opal Rokakaka on a Level 50+ The World provides a documented 10% swap chance to morph the Stand into TWAU.",
        "steps": [
          "Reach Level 50+ (up to Level 100) with The World equipped.",
          "Obtain an Opal Rokakaka.",
          "Consume the Opal Roka. If the 10% swap triggers, The World transforms permanently into TWAU.",
          "If the swap fails, the Opal Roka functions as a safe stat clean without petrification."
        ]
      },
      {
        "id": "exclusive-ranked",
        "title": "Ranked & Supporter Stands (Dolly Dagger Restored + HP Prime)",
        "content": "Two Stands hold the Exclusive tier: Dolly Dagger (restored back to live Exclusive Stands in UPDATE 2 after its Nov 30 Phantasmagoria Burst rework: obtained by earning ELO in Ranked) and Heaven's Door Prime (8,000 Catalog sales / Rank 7 or Top 3 weekly leaderboards). Players who unlock Heaven's Door Prime can re-roll it from regular arrows."
      }
    ]
  },
  {
    "slug": "locations-and-npcs",
    "title": "Stand Out Locations & NPCs Guide: Full World Map & Merchant Spots",
    "category": "Progression",
    "description": "Navigate the entire STAND OUT map. Find all NPC trainers, black market dealers, crafting workbenches, raid portals, and safe zones across Honolulu.",
    "readingTime": "11 min read",
    "updatedDate": "2026-12-04",
    "tableOfContents": [
      {
        "id": "honolulu-map",
        "title": "World Map & Districts Overview"
      },
      {
        "id": "merchants-trainers",
        "title": "Key Merchants & Ability Trainers"
      },
      {
        "id": "benches-storage",
        "title": "Crafting Benches & Storage Locations"
      },
      {
        "id": "raid-portals",
        "title": "Raid Entrances & Dungeon Waypoints"
      }
    ],
    "sections": [
      {
        "id": "honolulu-map",
        "title": "World Map & Districts Overview",
        "content": "Roblox STAND OUT takes place across an expansive urban recreation of Oahu, Hawaii. The map is divided into 5 distinct zones: Central Honolulu Plaza (safe zone & tutorial), Downtown Commercial Galleria (IKO IKO & Diamotch), Harbor Marina Docks (ferry & shipping crates), Kailua Hilltop (Rohan's luxury villa), and the North Mountain Pass (High school & Raid tunnels).",
        "tips": [
          "Use the Smartphone Huber app to fast travel between unlocked district taxi stands for 50 Dalas.",
          "Combat zones outside Central Plaza permit open PvP; stay alert near dark alleyways."
        ]
      },
      {
        "id": "merchants-trainers",
        "title": "Key Merchants, Valentine NPC & Ability Trainers",
        "content": "Notable NPCs, Trainers, UPDATE 2 Valentine transfers, and Quest Givers across Oahu:",
        "table": {
          "headers": [
            "NPC Name",
            "Role / Quest",
            "Zone / Location",
            "Condition / Reward"
          ],
          "rows": [
            [
              "Valentine (NEW UPDATE 2)",
              "Cross-Slot Item Transfers",
              "Behind Clocktower near The Docks",
              "Sends items to another character slot's Gifts tab (1,000 Dalas)"
            ],
            [
              "Meryl Mei Qi & D'Arby",
              "Storyline & Stand Storage Chips",
              "Downtown / The Docks",
              "Smartphone (Z) & expanded D'Arby Stand Storage Slots"
            ],
            [
              "Donatello",
              "Bizarre Adventure Raid Queue",
              "Park near Museum of Oahu",
              "Nijimura (25+), HS (35+), Train (40+), 77 Rings (45+), Underworld (50+), Dio's Castle (65+)"
            ],
            [
              "Wandering Trader",
              "10-Arrow Trades & Manager Boss",
              "The Docks / Overworld Roam",
              "Trade 10 identical arrows or battle for Merchant Set"
            ],
            [
              "Homeless Magician",
              "The Honored One Quest",
              "2nd Construction Site (near Bobby)",
              "Thunderstorm Only -> Six Eyes & Tinfoil Hat"
            ],
            [
              "Bricky",
              "Number One Quest",
              "Beside Big Chop's Garden (Volcano Side)",
              "15 Rokakas -> Angelo's Eye & Lucky/Bizarre Arrows"
            ],
            [
              "Distressed Designer",
              "Affordable Bamboozle Quest",
              "Behind Rohan's Villa",
              "+5 Mysterious Arrows + First Clear Part 4 Arrow"
            ],
            [
              "Lazy Landscaper",
              "Seal The Deal Quest",
              "The Shore / Beachfront",
              "Leads into Sealsar Zeppeli & Josef Joseal -> Joseal Badge"
            ],
            [
              "Turkey-Clad NPC",
              "Post-Event Mount Exchange",
              "Near Lenny's Mechanic",
              "Trades Turkey Dinners for permanent Turkey Call mount"
            ],
            [
              "Lisa Lisa / Big Chop",
              "Hamon / Gardening & Workbench",
              "Volcano / Botanical Park",
              "Hamon Paths & ALL 8 Workbench Crafting Recipes"
            ]
          ]
        }
      },
      {
        "id": "benches-storage",
        "title": "Crafting Benches & Storage Locations",
        "content": "Crafting workbenches are situated near major transit hubs. The Central Workshop bench crafts basic Mysterious Arrows and Steel Ingots. The Advanced Master Forge is located in the industrial foundry district near Lenny's garage, required for crafting Lucky and Bizarre Arrows."
      },
      {
        "id": "raid-portals",
        "title": "Raid Entrances & Dungeon Waypoints",
        "content": "Speak with Donatello in the park near the Museum of Oahu to launch all 6 Bizarre Adventure Raids: Nijimura House (25+), Highway Star (35+), Passione Train (40+), 77 Rings (45+), Tropical Underworld (50+), and Dio's Castle (65+)."
      }
    ]
  },
  {
    "slug": "enemy-drops",
    "title": "Stand Out Enemies & Drops Guide: Mobs, Elites, Bosses & Rates",
    "category": "Combat & Moves",
    "description": "Complete drop tables for all enemies in Roblox STAND OUT. Street thugs, police officers, syndicate elites, world bosses, and guaranteed material drops.",
    "readingTime": "10 min read",
    "updatedDate": "2026-11-23",
    "tableOfContents": [
      {
        "id": "common-mobs",
        "title": "Street Thugs & Common Enemies"
      },
      {
        "id": "elite-enemies",
        "title": "Syndicate Enforcers & Police Officers"
      },
      {
        "id": "world-bosses",
        "title": "World Bosses & Special Drop Pools"
      },
      {
        "id": "drop-multipliers",
        "title": "Farming Multipliers & Shigechi Harvest"
      }
    ],
    "sections": [
      {
        "id": "common-mobs",
        "title": "Street Thugs & Common Enemies",
        "content": "Common street enemies spawn continuously throughout alleyways and industrial sectors. Defeating them provides reliable baseline EXP, Dalas currency, and foundational crafting materials like Scrap Metal and Arrow Parts.",
        "table": {
          "headers": [
            "Enemy Type",
            "Health (HP)",
            "Level Range",
            "Guaranteed Drops",
            "Rare Drops"
          ],
          "rows": [
            [
              "Street Thug",
              "80 HP",
              "Lv 1-10",
              "15-30 Dalas, 50 EXP",
              "Scrap Metal (15%)"
            ],
            [
              "Delinquent Brawler",
              "150 HP",
              "Lv 10-20",
              "35-60 Dalas, 120 EXP",
              "Arrow Part (10%)"
            ],
            [
              "Harbor Smuggler",
              "220 HP",
              "Lv 20-35",
              "75-120 Dalas, 250 EXP",
              "Steel Ingot (8%)"
            ],
            [
              "Graveyard Undead",
              "180 HP",
              "Lv 25-40",
              "50 Dalas, 200 EXP",
              "Human Blood Vial (12%)"
            ]
          ]
        }
      },
      {
        "id": "elite-enemies",
        "title": "Syndicate Enforcers & Police Officers",
        "content": "Elite enemies feature super armor, blocking capabilities, and telegraphed guardbreak attacks. Corrupt Police Officers drop Civilian IDs and police car keys, while Passione Syndicate Enforcers drop high-tier forging ores and focus items.",
        "tips": [
          "Use a heavy attack (R) immediately when an elite enemy initiates their block posture to trigger a guardbreak.",
          "Elite enemies have a 0.25s parry cooldown; bait their swings before unleashing full 4-hit light combos."
        ]
      },
      {
        "id": "world-bosses",
        "title": "World Bosses & UPDATE 2 Raid Elites",
        "content": "Official Trello World Boss cards (DIO, Jotaro, and the UPDATE 2 Weather Report World Boss) specify damage-scaled drops—spawn timers and exact % drop rates are Not officially published. UPDATE 2 also added Enemy/Boss cards for Part 1 Dio Brando, Bruford, Eijkman, Donatello, and Hawaii Warrior:",
        "table": {
          "headers": [
            "Boss Name",
            "Spawn Condition",
            "Health / Kit",
            "Location",
            "Official Drops"
          ],
          "rows": [
            [
              "Weather Report (UPDATE 2)",
              "Not officially published",
              "Weather Report (4 Elements)",
              "World Event",
              "Damage-scaled: Weather Report's Jacket, Pants & Stand Chip"
            ],
            [
              "Jotaro",
              "Spawns during the day (timer Not published)",
              "800 HP · Star Platinum",
              "World Event",
              "Damage-scaled: Mysterious Arrow, Jotaro Set & SP Chip"
            ],
            [
              "DIO",
              "Spawns during the night (timer Not published)",
              "1,000 HP · The World + Vamp",
              "World Event",
              "Damage-scaled: Stone Mask, Mysterious Arrow, DIO Set & TW Chip"
            ],
            [
              "Dio Brando (Part 1), Bruford & Eijkman",
              "Raid Encounters",
              "Vampire / Pluck / Spear",
              "77 Rings (45+) & Dio's Castle (65+)",
              "Part 1 Dio Set, DIO's Diary (77 Rings), Bruford/Eijkman/Doobie gear"
            ],
            [
              "Donatello & Hawaii Warrior",
              "Raid Encounters",
              "Under World & Ihe Spear",
              "Tropical Underworld (50+)",
              "Ihe spear weapon, Mysterious Doctor Gear & Pure Stand Mode"
            ]
          ]
        }
      },
      {
        "id": "drop-multipliers",
        "title": "Farming Multipliers & Shigechi Harvest",
        "content": "Equipping Shigechi's Stand (Harvest) grants a passive +25% item drop rate from all common and elite mobs. Pairing Harvest with the 2x Dalas Coin Booster consumable and D'Arby's Set increases net currency gain by over 140%."
      }
    ]
  },
  {
    "slug": "world-events",
    "title": "Stand Out World Events Guide: Weather Report Boss, Trader, Money Van & Weather",
    "category": "Progression",
    "description": "Complete World Events guide for UPDATE 2: new Weather Report World Boss (Jacket, Pants & Stand Chip), DIO (Night), Jotaro (Day), Wandering Trader, Money Transport & beach seal petting.",
    "readingTime": "10 min read",
    "updatedDate": "2026-12-07",
    "tableOfContents": [
      {
        "id": "event-types",
        "title": "Dynamic World Events Overview"
      },
      {
        "id": "meteor-crashes",
        "title": "Meteorite Crash Sites (Stand Materials)"
      },
      {
        "id": "supply-airdrops",
        "title": "Supply Crate Airdrops"
      },
      {
        "id": "weather-cycles",
        "title": "Weather Cycles: Sunny, Rain & Fog"
      }
    ],
    "sections": [
      {
        "id": "event-types",
        "title": "Dynamic World Events Overview",
        "content": "World events in STAND OUT occur dynamically on global server timers. When an event triggers, a server-wide audio cue and chat banner alert all active players. Competing for these events yields the highest concentration of Bizarre Arrows, rare crafting minerals, and exclusive weather-locked quest access."
      },
      {
        "id": "meteor-crashes",
        "title": "Meteorite Crash Sites (Stand Materials)",
        "content": "Every 60 to 90 minutes, a glowing golden meteor crashes into an exterior district (Waikiki Beach, Kailua Ridge, or North Forest). The impact crater produces high heat and spawns 3 to 5 harvestable Meteorite Shards and Mysterious Rocks.",
        "steps": [
          "Watch for the fiery atmospheric trail crossing the sky.",
          "Rush to the impact coordinates marked by a rising smoke plume.",
          "Use a pickaxe or heavy Stand punch to extract Meteorite Shards from the central rock.",
          "Prepare for open PvP combat; meteor sites disable safe zone protections."
        ],
        "tips": [
          "Meteorite Shards are mandatory ingredients for forging Bizarre Arrows at Master Forges."
        ]
      },
      {
        "id": "supply-airdrops",
        "title": "Weather Report World Boss, DIO, Jotaro, Trader & Money Van",
        "content": "UPDATE 2 added the overworld Weather Report World Boss alongside classic World Bosses DIO (Night, 1,000 HP) and Jotaro (Day, 800 HP). All three use damage-scaled drop rolls—contributing high damage counts even without landing the final hit (Dec 6 hotfix also renders only your own rainbow on Weather Report Boss to save FPS). Weather Report can drop Weather Report's Jacket, Weather Report's Pants (-1 Heavy Weather EX as a set + 10% Elemental DMG), and a Weather Report Stand Chip. Note: official Trello cards list neither exact spawn timers nor % drop rates (Not officially published). Meanwhile, hitting the Money Transport SWAT van spawns 4 Cops and drops 6 Arrow Parts + 10,000 Coins, and the Docks Wandering Trader lets you trade 10 identical arrows or fight 'I WANNA TALK TO THE MANAGER' for the Merchant Set.",
        "warning": "Combat-tagged players fleeing into open ocean trigger Clash (formerly Bizarre Shark). Do not mistake beach seals for hostile targets in UPDATE 2: each player can 'pet' a living beach seal once for a 1% chance at Sailor Hat or Sailor Scarf!"
      },
      {
        "id": "weather-cycles",
        "title": "Weather Cycles (Rain, Fog, Thunderstorm, Lāhainā Noon) & Turkey Wrap-Up",
        "content": "Server weather unlocks key quests: Rain enables Blackmore (and CTR abilities), Fog spawns Old Lady behind IKO IKO, Lāhainā Noon accelerates crop growth 5x, and Thunderstorms summon Homeless Magician at the 2nd construction zone for 'The Honored One' (Six Eyes). Meanwhile, Thanksgiving's 'Turkey Tendency' event ended on November 29—look for a strange man dressed as a turkey hiding near Lenny's Mechanic to exchange leftover Turkey Dinners for a bound Turkey Call mount permanently."
      }
    ]
  },
  {
    "slug": "phone-and-travel",
    "title": "Stand Out Phone & Fast Travel Guide: Huber, Contacts & Bounties",
    "category": "Starter",
    "description": "How to unlock and use the Smartphone in STAND OUT. Huber taxi travel, remote bounty acceptance, gift codes, and contact management.",
    "readingTime": "8 min read",
    "updatedDate": "2026-11-23",
    "tableOfContents": [
      {
        "id": "unlock-phone",
        "title": "How to Unlock the Smartphone"
      },
      {
        "id": "huber-travel",
        "title": "Huber Fast Travel System & Taxi Stands"
      },
      {
        "id": "phone-apps",
        "title": "Phone Applications: Bounties, Bank & Gifts"
      },
      {
        "id": "tips-shortcuts",
        "title": "Keybind Shortcuts & Efficiency Tips"
      }
    ],
    "sections": [
      {
        "id": "unlock-phone",
        "title": "How to Unlock the Smartphone",
        "content": "The Smartphone is the single most important utility item in STAND OUT. You receive it permanently from Meryl Mei Qi upon completing Storyline Chapter 4 ('Meet Meryl Mei Qi') at IKO IKO. Once unlocked, pressing the P key opens your phone interface anywhere outside active combat.",
        "steps": [
          "Complete Storyline Chapters 1 through 3.",
          "Report to Meryl Mei Qi at the IKO IKO boutique.",
          "Receive the Smartphone as an essential campaign completion reward.",
          "Press P on PC or tap the Phone HUD icon on mobile to launch the interface."
        ]
      },
      {
        "id": "huber-travel",
        "title": "Huber Fast Travel System & Taxi Stands",
        "content": "The Huber taxi app allows instant teleportation between unlocked district taxi stations across Oahu. Teleporting costs a nominal fee of $50 to $100 Dalas, eliminating tedious cross-map walking during delivery missions.",
        "table": {
          "headers": [
            "Taxi Stand Destination",
            "Zone",
            "Fare Cost",
            "Nearby Landmark"
          ],
          "rows": [
            [
              "Central Plaza Station",
              "Central District",
              "$50 Dalas",
              "Tutorial Plaza & Fountain"
            ],
            [
              "IKO IKO Downtown",
              "Commercial District",
              "$50 Dalas",
              "Boutique & Diamotch Jewelers"
            ],
            [
              "Harbor Marina Docks",
              "Waterfront District",
              "$75 Dalas",
              "Ferry Terminal & Cargo Storage"
            ],
            [
              "Kailua Hilltop",
              "Residential Ridge",
              "$100 Dalas",
              "Rohan Kishibe's Villa"
            ],
            [
              "North Bypass Tunnel",
              "Mountain Pass",
              "$100 Dalas",
              "Highway Star Raid Entrance"
            ]
          ]
        }
      },
      {
        "id": "phone-apps",
        "title": "Phone Applications: Bounties, Bank & Gifts",
        "content": "The phone operating system includes several built-in apps: Bounties (accept contracts remotely without visiting Petyr), Bank (view cash balance and transfer Dalas to gang vaults), and Gifts (redeem promotional codes directly from the screen)."
      },
      {
        "id": "tips-shortcuts",
        "title": "Keybind Shortcuts & Efficiency Tips",
        "content": "Pressing P while driving a car automatically engages the GPS waypoint to your nearest active storyline marker. Note: The phone cannot be pulled up while you are ragdolled, guardbroken, or during active Raid boss phases."
      }
    ]
  },
  {
    "slug": "eliminations-and-parties",
    "title": "Stand Out Eliminations & Parties Guide: UPDATE 2 Tickets, Risotto Drops & Squads",
    "category": "Combat & Moves",
    "description": "Master Ticket Eliminations & Squad Parties in UPDATE 2: 5-ticket cap, level-scaled EXP, 200 Dalas wins, entrance fee refunds, Risotto (Metallica) & Johngalli A outfit drops.",
    "readingTime": "9 min read",
    "updatedDate": "2026-12-10",
    "tableOfContents": [
      {
        "id": "party-system",
        "title": "Creating & Managing Squad Parties"
      },
      {
        "id": "exp-sharing",
        "title": "Party EXP & Dalas Sharing Rules"
      },
      {
        "id": "eliminations",
        "title": "Player Eliminations & Bounty Points"
      },
      {
        "id": "synergies",
        "title": "Ideal Squad Compositions"
      },
      {
        "id": "invasion-tickets-and-ai",
        "title": "Invasion Ticket Guarantee & Pilot AI Hotfix (Dec 8–10)"
      }
    ],
    "sections": [
      {
        "id": "party-system",
        "title": "Creating & Managing Squad Parties",
        "content": "STAND OUT supports squad parties of up to 4 players. Inviting friends to your party prevents friendly fire during chaotic AoE attacks and shares quest progress for mob-clearing objectives.",
        "steps": [
          "Open your player roster list in the game menu.",
          "Click the '+' invite button next to a player's username.",
          "Once accepted, squad members gain green health bars above their avatars and shared radar markers."
        ]
      },
      {
        "id": "exp-sharing",
        "title": "Party EXP & Dalas Sharing Rules",
        "content": "When members are within 150 studs of each other, all mob kill EXP and Dalas currency are shared equally with a +15% squad bonus. This makes 4-player grinding at the Graveyard or Harbor Docks substantially faster than solo leveling.",
        "tips": [
          "Ensure squad members remain within visual range; straying past 150 studs disables EXP sharing.",
          "Storyline boss kills register for all party members simultaneously if everyone lands at least 1 hit."
        ]
      },
      {
        "id": "eliminations",
        "title": "UPDATE 2 Ticket Eliminations, 200 Dalas Wins & Risotto Drops",
        "content": "UPDATE 2 (Dec 5, 2026) reworked Player Eliminations around a new Ticket System: every player starts with 5 Elimination Tickets (max capacity 5) and earns additional tickets simply by playing (completing bounties, winning invasions, etc.—Dec 6 hotfix stopped tickets from blocking item-count bounties). Elimination EXP now scales directly with your character level, wins pay 200 Dalas plus refund your entrance fee, and player eliminations can drop the Risotto (Metallica Hat, Jacket, Pants) and Johngalli A outfits!",
        "warning": "Passione faction gangs still enjoy +20% Coins & EXP on Eliminations and Invasions; pair that with Metallica Jacket/Pants for +15% Bleed DMG, +10% Hunter's Pay & +1 Invader's Token."
      },
      {
        "id": "synergies",
        "title": "Ideal Squad Compositions",
        "content": "For high-tier Lv50–65+ raids and gang wars, optimal 4-player squads pair 1 Tank (White Album or Yellow Temperance), 2 Burst/Elemental DPS (Weather Report, Star Platinum, or King Crimson), and 1 Zoner/Support (Manhattan Transfer, Crazy Diamond, or Mysterious Doctor Gear healer)."
      },
      {
        "id": "invasion-tickets-and-ai",
        "title": "Invasion Ticket Guarantee & Pilot AI Hotfix (Dec 8–10)",
        "content": "Dec 8–10 hotfix batches locked in consistent ticket rewards for raid invaders alongside party combat fixes:",
        "steps": [
          "Guaranteed 2 Tickets per Invasion Win: Successfully winning a Raid Invasion now always grants 2 Elimination Tickets toward your 5-ticket cap.",
          "NPC Pilot Aggro Rule: Raid and street NPCs now target the Stand User instead of chasing overhead piloted Stands during group encounters."
        ]
      }
    ]
  },
  {
    "slug": "customizer",
    "title": "Stand Out Customizer & Builder Guide: Outfits, Colors & Pose Styles",
    "category": "Starter",
    "description": "Customize your Stand, outfit, Builder accessories, and Emojis in STAND OUT: Alt 1–3 skins (incl. Pluck), Meryl's To Become A Fashionista quest, Builder publishing rules & 68 Emojis.",
    "readingTime": "8 min read",
    "updatedDate": "2026-12-10",
    "tableOfContents": [
      {
        "id": "customizer-basics",
        "title": "Accessing the Customizer Station"
      },
      {
        "id": "alt-palettes",
        "title": "Stand Alt Colors & Palette Swaps"
      },
      {
        "id": "avatar-clothing",
        "title": "Equipping Accessories & Outfits"
      },
      {
        "id": "pose-animations",
        "title": "Custom Summon Poses & Taunts"
      },
      {
        "id": "fashionista-and-emojis",
        "title": "Meryl's Fashionista Builder Quest & Dec 8 New Emojis (68 Total)"
      }
    ],
    "sections": [
      {
        "id": "customizer-basics",
        "title": "Accessing the Customizer Station",
        "content": "The Customizer is located inside the IKO IKO fashion boutique downtown and the Central Plaza salon. Interacting with the full-length dressing mirror opens the customization interface, allowing you to recolor Stand auras, adjust clothing layers, and set signature summon poses.",
        "steps": [
          "Visit IKO IKO boutique in Downtown Honolulu.",
          "Interact with the dressing mirror station (Press E).",
          "Select between Stand Appearance, Character Apparel, and Pose Animations."
        ]
      },
      {
        "id": "alt-palettes",
        "title": "Stand Alt Colors & Palette Swaps",
        "content": "Every Stand has 3 alternative colorway palettes (Alt 1, Alt 2, and Alt 3) inspired by official JoJo manga color spreads and anime color transitions. Unlocking alt skins requires either reaching Master Level 50 with that Stand or redeeming Catalog Supporter cosmetics.",
        "table": {
          "headers": [
            "Stand",
            "Default Color",
            "Alt 1 Colorway",
            "Alt 2 Colorway",
            "Alt 3 Colorway"
          ],
          "rows": [
            [
              "Star Platinum",
              "Classic Violet / Teal",
              "Manga Emerald Green",
              "Ova Platinum White",
              "All-Star Blue"
            ],
            [
              "The World",
              "Golden Yellow",
              "Shadow DIO Charcoal",
              "Awakened Blood Red",
              "Diego Turquoise"
            ],
            [
              "King Crimson",
              "Crimson Red / White",
              "Anime Lavender Blue",
              "Diavolo Monochrome",
              "Epitaph Green"
            ],
            [
              "November Rain",
              "Navy Blue / Silver",
              "Golden Wind Gold",
              "Tropical Sunset Pink",
              "Slate Charcoal"
            ]
          ]
        }
      },
      {
        "id": "avatar-clothing",
        "title": "Equipping Accessories & Outfits",
        "content": "Unlike standard Roblox avatar customization, accessories in STAND OUT attach directly over your character model and confer active stat buffs. Note that UPDATE 2 enforces Builder ownership for publishing custom outfits (only players with Accessory Builder unlocked can publish outfits)."
      },
      {
        "id": "pose-animations",
        "title": "Custom Summon Poses & Taunts",
        "content": "Pressing B triggers your character's equipped Stand Summon Pose. You can unlock dynamic poses (such as Jotaro's Point, DIO's Wryyy, and Jodio's Finger Rain) through catalog rank achievements or story milestone badges."
      },
      {
        "id": "fashionista-and-emojis",
        "title": "Meryl's Fashionista Builder Quest & Dec 8 New Emojis (68 Total)",
        "content": "UPDATE 2 now requires Builder permission to publish custom outfits in the Catalog, directly tying outfit creators to Meryl Mei Qi's To Become A Fashionista quest (/guides/to-become-a-fashionista/) inside IKO IKO Boutique. Separately, official Trello added Pluck Alt 1–3 weapon color schemes and 10 new facial Emojis on December 8 (bringing the non-header Trello Emoji count to 68 across 69 cards).",
        "steps": [
          "Fashionista Builder Path: Complete all 13 objectives with Meryl Mei Qi (plus Jodio & Rohan's Pink Dark Boy commission) to name and save your original accessory; Dec 6 added exact color labels to Meryl's Builder quest and Dec 9/10 fixed Builder gifting.",
          "10 New Dec 8 Emojis: Disapproving, Shushing, Leering, Golden Mask, Gloating, Guffaw, Giggle, Skeptical, Cheesy Grin, and Deadpan joined the Emojis roster (68 non-header Emojis total on Trello).",
          "Pluck Alt Colors (Dec 8): The newly split Weapons category now displays Alt 1, Alt 2, and Alt 3 Alternative Color Schemes for Pluck alongside 47 Stands."
        ]
      }
    ]
  },
  {
    "slug": "metal-detecting",
    "title": "Stand Out Metal Detecting Guide: Beach Digging, Scrap & Loot Table",
    "category": "Economy",
    "description": "How to get and use the Metal Detector in STAND OUT. Best treasure digging spots, beeping radar cues, and rare accessory salvage.",
    "readingTime": "8 min read",
    "updatedDate": "2026-11-23",
    "tableOfContents": [
      {
        "id": "how-to-get",
        "title": "How to Get the Metal Detector"
      },
      {
        "id": "detecting-mechanics",
        "title": "How Metal Detecting Works (Radar Cues)"
      },
      {
        "id": "best-spots",
        "title": "Best Digging Locations Across Oahu"
      },
      {
        "id": "loot-table",
        "title": "Metal Detecting Loot Table & Rates"
      }
    ],
    "sections": [
      {
        "id": "how-to-get",
        "title": "How to Get the Metal Detector",
        "content": "The Handheld Metal Detector is a specialized salvage tool purchased from the Harbor Tool Merchant for $3,500 Dalas, or crafted at a Crafting Bench using 3x Steel Ingots, 5x Scrap Metal, and 1x Electrical Wire.",
        "steps": [
          "Earn $3,500 Dalas through initial storyline missions or daily bounties.",
          "Visit the Harbor Marina and speak with Tool Merchant Kai.",
          "Purchase the Handheld Metal Detector and place it on your hotbar (Key 4 or 5)."
        ]
      },
      {
        "id": "detecting-mechanics",
        "title": "How Metal Detecting Works (Radar Cues)",
        "content": "Equip the Metal Detector and walk slowly across sand or soft dirt terrain. As you approach buried metallic loot, the detector emits increasingly rapid audio beeps and a circular radar HUD pulses from yellow to glowing red. When directly over the treasure node, press LMB to unearth the cache.",
        "tips": [
          "Wear headphones to accurately distinguish high-frequency rapid beeps indicating high-tier loot nodes.",
          "Digging nodes despawn if left unexcavated for more than 45 seconds after activation."
        ]
      },
      {
        "id": "best-spots",
        "title": "Best Digging Locations Across Oahu",
        "content": "Top metal detecting routes include: Waikiki Beach shoreline (high coin & watch drops), Harbor Sand Spit (scrap metal & steel ingots), and the Riverbank Delta near the waterfall (Laem Chabang accessories & rare arrow parts)."
      },
      {
        "id": "loot-table",
        "title": "Metal Detecting Loot Table & Rates",
        "content": "Verified salvage rates from metal detecting nodes:",
        "table": {
          "headers": [
            "Salvaged Item",
            "Tier Category",
            "Drop Chance",
            "Average Value"
          ],
          "rows": [
            [
              "Scrap Metal (x3-x5)",
              "Common Material",
              "45.0%",
              "$500 Dalas Crafting Value"
            ],
            [
              "Steel Ingot (x1-x2)",
              "Uncommon Material",
              "25.0%",
              "$1,500 Dalas"
            ],
            [
              "Arrow Part (x1)",
              "Rare Crafting",
              "15.0%",
              "Essential for Arrows"
            ],
            [
              "Dalas Cash Cache ($1k-$3k)",
              "Currency",
              "10.0%",
              "Instant Cash"
            ],
            [
              "Laem Chabang's Holster",
              "Epic Accessory",
              "3.5%",
              "+6 Ability / +5% Bullet Dmg"
            ],
            [
              "Mysterious Arrow (Intact)",
              "Summon Item",
              "1.5%",
              "Instant Stand Summon"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "minigames",
    "title": "Stand Out Minigames Guide: Casino Card Games, Batting & Dalas Payouts",
    "category": "Economy",
    "description": "Complete guide to all minigames in Roblox STAND OUT. Royal Palm Casino games, batting cages, training drills, and maximizing payouts.",
    "readingTime": "9 min read",
    "updatedDate": "2026-11-23",
    "tableOfContents": [
      {
        "id": "casino-games",
        "title": "Royal Palm Casino: Poker & Go Fish"
      },
      {
        "id": "batting-cages",
        "title": "Batting Cages & Precision Training"
      },
      {
        "id": "speed-trials",
        "title": "Vehicle Street Rallies & Delivery Runs"
      },
      {
        "id": "payout-strategies",
        "title": "Maximizing Minigame Currency Payouts"
      }
    ],
    "sections": [
      {
        "id": "casino-games",
        "title": "Royal Palm Casino: Poker & Go Fish",
        "content": "Located in the Entertainment District, the Royal Palm Casino is the premier recreational hub in STAND OUT. Inside, players can wager Dalas at high-stakes tables. The cellar hosts Daniel J. D'Arby, where winning his Go Fish duel unlocks permanent Stand Storage slots and the D'Arby Outfit Set.",
        "tips": [
          "Never wager more than 25% of your total Dalas on a single round of casino games.",
          "Wear D'Arby's Jacket and Pants to receive a permanent +10% bonus payout on all casino winnings."
        ]
      },
      {
        "id": "batting-cages",
        "title": "Batting Cages & Precision Training",
        "content": "The Honolulu Batting Cages test timing and parry precision. Pitching machines launch high-speed baseballs that require exact 0.12s melee swings or F-blocks to reflect. Achieving a Perfect 20 streak awards the Slugger Title and 1,500 Dalas.",
        "steps": [
          "Enter the batting cage enclosure and pay the 50 Dalas machine fee.",
          "Time your LMB swing when the incoming ball passes the red target circle.",
          "Chain 10 consecutive home runs to unlock double score multipliers."
        ]
      },
      {
        "id": "speed-trials",
        "title": "Vehicle Street Rallies & Delivery Runs",
        "content": "Street vehicle rallies challenge players to race customized tuner hatchbacks through checkpoint gates across Honolulu without crashing. Completing gold-medal time trials awards engine modification parts and heavy vehicle armor plates."
      },
      {
        "id": "payout-strategies",
        "title": "Maximizing Minigame Currency Payouts",
        "content": "To maximize Dalas generation, cycle between high-yield minigames during server cooldowns: complete 1 batting streak, run 1 casino table round with D'Arby gear equipped, and finish with a timed food delivery route for optimal hourly currency yield."
      }
    ]
  },
  {
    "slug": "nijimura-house-raid",
    "title": "Nijimura House Raid Guide (25+): Walkthrough, Okuyasu, Keicho & Token Shop",
    "category": "Endgame & Raids",
    "description": "Complete walkthrough for STAND OUT's UPDATE 1.5 Nijimura House Raid (Level 25+): finding the gas can & house key, Okuyasu outside fight rules, attic stealth sightlines, Keicho Bad Company boss, and all 8 Nijimura Shop prices.",
    "readingTime": "7 min read",
    "updatedDate": "2026-12-04",
    "tableOfContents": [
      {
        "id": "entry-req",
        "title": "Entry Requirements & Raid Overview (Level 25+)"
      },
      {
        "id": "step-by-step",
        "title": "Full 6-Step Nijimura House Walkthrough"
      },
      {
        "id": "boss-strats",
        "title": "Beating Okuyasu (The Hand) & Keicho (Bad Company)"
      },
      {
        "id": "nijimura-shop",
        "title": "Nijimura House Shop Token Prices (Part 4 Arrow & Gear)"
      }
    ],
    "sections": [
      {
        "id": "entry-req",
        "title": "Entry Requirements & Raid Overview (Level 25+)",
        "content": "Introduced in UPDATE 1.5 (November 29, 2026), the Nijimura Household Raid is designed specifically as the accessible entry raid for mid-level players (Recommended Level 25+) now that the Passione Train Raid moved up to Level 40+. Speak with Donatello in the park near the Museum of Oahu to queue solo or with a party.",
        "tips": [
          "You get both combat stages and an optional stealth key-hunt phase inside the estate that awards bonus EXP if you stay outside patrol cones.",
          "Invaders can now track exact remaining raid time live on-screen per UPDATE 1.5."
        ]
      },
      {
        "id": "step-by-step",
        "title": "Full 6-Step Nijimura House Walkthrough",
        "content": "Unlike endless combat corridors, Nijimura House mixes street exploration, mandatory exterior boss triggers, and attic key retrieval.",
        "steps": [
          "1. Street Gasoline Can: Search the street outside the property for a spawned Gasoline Can and haul it straight back to the front entrance of the Nijimura House.",
          "2. Ground-Floor House Key: Once inside, sweep the bottom rooms carefully—the House Key spawns at randomized interior locations on the ground floor.",
          "3. Fight Okuyasu Outside: Confront Okuyasu Nijimura and The Hand. Crucial rule: you MUST fight Okuyasu outdoors—he will not engage you inside the house.",
          "4. Crouch Stealth Key Hunt (Bonus EXP): Hold C (Crouch) to visualize NPC patrol sightlines while collecting the Attic Key, Handcuff Key, and Bow. Avoid enemy cones completely to trigger bonus clear EXP.",
          "5. Attic Showdown vs. Keicho: Unlock the attic stairs, climb up, and defeat Keicho Nijimura commanding Bad Company.",
          "6. Free the Nijimura Father: Interact using the Handcuff Key to release the Nijimura Father and secure clear Tokens!"
        ]
      },
      {
        "id": "boss-strats",
        "title": "Beating Okuyasu (The Hand) & Keicho (Bad Company)",
        "content": "Remember that NPCs actively trigger Universal Evasive—do not burn your entire cooldown burst blindly when Okuyasu or Keicho still have Evasive ready. UPDATE 2 also added Okuyasu's Money Sign (+3 Ability, +2 Health, +2% Money earned) to Nijimura House plus +15% Normal / +5% Hard raid EXP!",
        "tips": [
          "White Album (+10% Suit DR), Six Pistols (Crossfire corners), and Crazy Diamond co-op heals make farming Nijimura House effortless from Level 25 onward."
        ]
      },
      {
        "id": "nijimura-shop",
        "title": "Nijimura House Shop Token Prices (Part 4 Arrow & Gear)",
        "content": "Spend earned Nijimura Tokens at the dedicated raid vendor for targeted Diamond is Unbreakable (Part 4) drops:",
        "table": {
          "headers": [
            "Shop Item",
            "Token Cost",
            "Notes / Value"
          ],
          "rows": [
            [
              "Mysterious Arrow",
              "7 Tokens",
              "Matches Train & 77 Rings baseline arrow price"
            ],
            [
              "4x Arrow Parts",
              "8 Tokens",
              "Great filler for Workbench crafting recipes"
            ],
            [
              "Lucky Arrow",
              "21 Tokens",
              "Excludes Rare tier (42.5% Epic / 22.1% Mythical)"
            ],
            [
              "Mysterious Arrow [Part 4]",
              "57 Tokens",
              "5.0% Crazy Diamond; 11.88% The Hand / Bad Co / Harvest"
            ],
            [
              "Bizarre Arrow",
              "63 Tokens",
              "Excludes Rare & Epic (4.4% Pinnacle / 37.7% Mythical)"
            ],
            [
              "Keicho's Bow",
              "100 Tokens",
              "+4 Abil, +10% Projectile Speed, +15% Grounded Pilot Speed"
            ],
            [
              "Keicho's Earrings",
              "100 Tokens",
              "+2 Abil, +5% Explosion Damage, +5% Bullet Damage"
            ],
            [
              "Crazy Diamond Stand Chip",
              "200 Tokens",
              "Guaranteed stored unlock of Part 4's Pinnacle Stand"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "part-4-arrow",
    "title": "Stand Out Mysterious Arrow [Part 4] Guide: Crafting, 5% Crazy Diamond Odds & Pool",
    "category": "Progression",
    "description": "Everything about Mysterious Arrow [Part 4] added in UPDATE 1.5: Workbench crafting recipe (15 Arrow Parts + 2 Steel + 1 Wood), 57-Token Nijimura Shop price, Affordable Bamboozle First Clear, and exact per-Stand probabilities.",
    "readingTime": "5 min read",
    "updatedDate": "2026-12-04",
    "tableOfContents": [
      {
        "id": "how-to-get",
        "title": "All 3 Ways to Obtain Mysterious Arrow [Part 4]"
      },
      {
        "id": "part-4-pool",
        "title": "Complete Part 4 Arrow Pool & Individual Odds"
      },
      {
        "id": "vs-arrows",
        "title": "Part 4 Arrow vs. Bizarre & Lucky Arrows"
      }
    ],
    "sections": [
      {
        "id": "how-to-get",
        "title": "All 3 Ways to Obtain Mysterious Arrow [Part 4]",
        "content": "Previously unavailable at launch, the official Diamond is Unbreakable Focus Arrow — Mysterious Arrow [Part 4] — went live across multiple F2P sources in UPDATE 1.5.",
        "steps": [
          "1. Fastest Guaranteed Copy (First Clear): Talk to Distressed Designer behind Rohan's Villa for 'Affordable Bamboozle'. Finishing it the first time awards +1 Mysterious Arrow [Part 4] on top of +8 total Mysterious Arrows and $2,500 Dalas!",
          "2. Big Chop's Workbench (Craftable): Combine 15x Arrow Parts + 2x Steel Ingots + 1x Wood—the exact same material recipe used by Part 3 and Part 5 Focus Arrows.",
          "3. Nijimura House Raid Shop: Queue the Level 25+ raid with Donatello and buy repeatable copies for 57 Raid Tokens each."
        ]
      },
      {
        "id": "part-4-pool",
        "title": "Complete Part 4 Arrow Pool & Individual Odds",
        "content": "Per the official Trello card: 'It only awakens Part 4 Stands, each at the same chance, except Crazy Diamond at 5%.' Across all 9 active Part 4 Arrow Stands, Crazy Diamond sits at 5.00% while the other 8 split 95% equally (~11.88% per Stand).",
        "table": {
          "headers": [
            "Part 4 Stand",
            "Rarity",
            "Individual Pull Rate",
            "Prerequisite Note"
          ],
          "rows": [
            [
              "Crazy Diamond",
              "Pinnacle",
              "5.00% (Fixed)",
              "Target Pinnacle jackpot (or 200 Nijimura Tokens Chip)"
            ],
            [
              "The Hand",
              "Mythical",
              "11.88% (95% / 8)",
              "Erases Train & objects in UPDATE 1.5"
            ],
            [
              "Bad Company",
              "Mythical",
              "11.88% (95% / 8)",
              "Full Nov 24 tactical squad rework"
            ],
            [
              "Highway Star",
              "Mythical",
              "11.88% (95% / 8)",
              "Must beat Highway Star (Story Quest 8) first!"
            ],
            [
              "The Lock",
              "Legendary",
              "11.88% (95% / 8)",
              "Note Mandom can rewind Lock stacks post-1.5"
            ],
            [
              "Cheap Trick",
              "Epic",
              "11.88% (95% / 8)",
              "Buffed in UPDATE 1.5"
            ],
            [
              "Harvest",
              "Epic",
              "11.88% (95% / 8)",
              "Top economy farming Stand"
            ],
            [
              "Super Fly",
              "Epic",
              "11.88% (95% / 8)",
              "Unlocked post-Story Quest 10"
            ],
            [
              "Cinderella",
              "Rare",
              "11.88% (95% / 8)",
              "Unlocked post-Story Quest 10"
            ]
          ]
        },
        "warning": "Hermit Purple / Heaven's Door (Quest/Part 9) are NOT in the Part 4 Arrow pool, and Highway Star requires beating Storyline Quest 8 before arrows can roll it!"
      },
      {
        "id": "vs-arrows",
        "title": "Part 4 Arrow vs. Bizarre & Lucky Arrows",
        "content": "If you specifically want Crazy Diamond (5.00% vs. Bizarre Arrow's 4.40% shared across 4 Pinnacles = ~1.1% specific CD!) or Bad Company / The Hand / Harvest (11.88% each), crafting Mysterious Arrow [Part 4] is dramatically better odds than rolling general Lucky or Bizarre Arrows. Use our interactive calculator below to simulate pull budgets."
      }
    ]
  },
  {
    "slug": "wandering-trader",
    "title": "Stand Out Wandering Trader Guide: Docks Spawns, Arrow Trades & Merchant Set Drops",
    "category": "Economy",
    "description": "Find and defeat the Wandering Trader world event in STAND OUT UPDATE 1.5: Docks spawn behavior, trading 10 identical arrows for random loot, 'I WANNA TALK TO THE MANAGER' boss trigger, and full Merchant Set bonuses.",
    "readingTime": "5 min read",
    "updatedDate": "2026-12-04",
    "tableOfContents": [
      {
        "id": "spawn-mechanics",
        "title": "Where Wandering Trader Spawns & Trading Rules"
      },
      {
        "id": "boss-fight",
        "title": "Triggering 'I WANNA TALK TO THE MANAGER' Boss"
      },
      {
        "id": "merchant-set",
        "title": "Merchant Set Stats & Trader's Eye Aura (80–240 Studs)"
      }
    ],
    "sections": [
      {
        "id": "spawn-mechanics",
        "title": "Where Wandering Trader Spawns & Trading Rules",
        "content": "Added in UPDATE 1.5 as a dynamic World Event, the Wandering Trader strolls around The Docks (and nearby map routes) holding a randomized rotating pool of tradeable items generated per spawn.",
        "steps": [
          "Check your audio/event alerts for World Event spawns and check around The Docks boardwalks.",
          "Inspect the Wandering Trader's current randomized pool before trading.",
          "Hand over 10 identical Mysterious Arrows, 10 Lucky Arrows, OR 10 Bizarre Arrows (all 10 must be the same type) to receive one randomly pulled item from their active stock."
        ],
        "tips": [
          "Do not dump 10 Lucky or Bizarre Arrows if the Trader's randomly rolled table doesn't hold drops you actually need!"
        ]
      },
      {
        "id": "boss-fight",
        "title": "Triggering 'I WANNA TALK TO THE MANAGER' Boss",
        "content": "After the Wandering Trader spends a few minutes wandering during his World Event window, a special prompt unlocks: 'I WANNA TALK TO THE MANAGER'. Selecting it provokes the Wandering Trader into a full Stand-User boss fight.",
        "tips": [
          "Like all NPCs after UPDATE 1.5, expect him to pop the 50s Universal Evasive when caught in extended strings.",
          "Landing solid damage earns rolls at his three exclusive drop pieces—none of which drop elsewhere in town."
        ]
      },
      {
        "id": "merchant-set",
        "title": "Merchant Set Stats & Trader's Eye Aura (80–240 Studs)",
        "content": "The Wandering Trader drops the complete 3-piece Merchant Set, which reveals overworld dropped items by rarity glow color—indispensable for scavenging Arrow Parts, Steel, and random spawns!",
        "table": {
          "headers": [
            "Piece",
            "Stat Bonuses",
            "Passive / Set Effect"
          ],
          "rows": [
            [
              "Merchant Hat",
              "+5 Ability · +2 Health",
              "Trader's Eye: 80 studs base rarity item glow"
            ],
            [
              "Merchant Pants",
              "+2 Ability · +3 Strength · +4 Health",
              "+80 studs Trader's Eye range"
            ],
            [
              "Merchant Jacket",
              "+2 Ability · +4 Strength · +6 Health",
              "+80 studs Trader's Eye range (Total 240 studs with all 3 pieces!)"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "six-eyes",
    "title": "How to Get Six Eyes & Doom Repeller in Stand Out (The Honored One Quest Guide)",
    "category": "Progression",
    "description": "Complete walkthrough for 'The Honored One' post-1.5 secret quest in Roblox STAND OUT: spawning Homeless Magician during Thunderstorms, artifact locations, beating Crazy Theorist (Mandom), Six Eyes stats & Doom Repeller crafting recipe.",
    "readingTime": "6 min read",
    "updatedDate": "2026-12-04",
    "tableOfContents": [
      {
        "id": "prerequisites",
        "title": "Thunderstorm Requirement & Quest Start"
      },
      {
        "id": "walkthrough",
        "title": "Step-by-Step: Artifacts, Minigames & Crazy Theorist"
      },
      {
        "id": "rewards-doom",
        "title": "Six Eyes Stats, Crumpled Tinfoil Hat & Doom Repeller Recipe"
      }
    ],
    "sections": [
      {
        "id": "prerequisites",
        "title": "Thunderstorm Requirement & Quest Start",
        "content": "Added between December 1 and December 3, 2026, 'The Honored One' is one of STAND OUT's most elaborate multi-stage secret quests. Its quest giver, Homeless Magician, ONLY spawns during an active Thunderstorm weather event at the second construction zone near Bobby.",
        "warning": "Wait until Thunderstorm clouds & lightning start naturally (avoid getting struck outside!) before traveling near Bobby's construction site."
      },
      {
        "id": "walkthrough",
        "title": "Step-by-Step: Artifacts, Minigames & Crazy Theorist",
        "content": "Follow the exact sequence logged from Homeless Magician's Trello quest chain:",
        "steps": [
          "1. Collect 3 Artifacts: Search construction zones for the Rod of Eldritch Powers, ask Sketchy Man for the Lens of Eternal Horizons, and visit Donatello (near Museum) for the Cap of Repelling Doom.",
          "2. Deliver Artifacts: Return all 3 items to Homeless Magician beside the construction site's trash can.",
          "3. Docks Duels: Defeat Homeless Magician at Arm Wrestling by the Docks, then beat the one-armed Homeless Magician at Go Fish by the Docks.",
          "4. Beach & Clock Tower: Practice breathing alongside Homeless Magician on the beach, then stand directly in front of the Clock Tower and look up.",
          "5. Crazy Theorist & Docks Dumpster: Investigate where Homeless Magician landed—defeating Crazy Theorist (who wields Mandom!)—then unlock the Docks dumpster to finish."
        ]
      },
      {
        "id": "rewards-doom",
        "title": "Six Eyes Stats, Crumpled Tinfoil Hat & Doom Repeller Recipe",
        "content": "Finishing The Honored One grants +3,000 Dalas alongside two unique Accessories—one immediately competitive for aerial/dash builds, and the other acting as the core catalyst for Doom Repeller:",
        "table": {
          "headers": [
            "Accessory",
            "Stats & Effects",
            "Obtainment / Recipe"
          ],
          "rows": [
            [
              "Six Eyes",
              "+6 Ability · +6 Health · +6 Cursed Energy · Limitless Style (pose above target for damage; grounded pose extends dashes 10s on 30s CD)",
              "Direct quest reward from The Honored One"
            ],
            [
              "Crumpled Tinfoil Hat",
              "+1 Ability · +1 Strength · +1 Health",
              "Direct quest reward (Crafting catalyst)"
            ],
            [
              "Doom Repeller",
              "+6 Ability · +4 Strength · Aware (Ghost Research & faster Lyin' Eyes; Rolling Stones contact kills you & crumbles it) · Repel (40s CD debuff reduction) · Uninterested (cannot dance on Hypnosis)",
              "Craft at Workbench: 10 Steel Ingot + 5 Arrow Part + 1 Poop + 1 Rokaka + 1 Crumpled Tinfoil Hat"
            ]
          ]
        }
      }
    ]
  },
  {
    "slug": "update-1-5",
    "title": "Stand Out UPDATE 1.5 Patch Guide: Time Stop Rework, 50s Evasive & Meta Checklist",
    "category": "Combat & Moves",
    "description": "Everything changed in Roblox STAND OUT UPDATE 1.5 (Nov 29) and Dec 1–3 follow-ups: Six Pistols, White Album, Tower of Gray, Time Stop & Barrage rework, Hamon/Vampire hybrid changes, codes, and action checklist.",
    "readingTime": "8 min read",
    "updatedDate": "2026-12-04",
    "tableOfContents": [
      {
        "id": "new-stands",
        "title": "Six Pistols, White Album, Tower of Gray & Emperor EX"
      },
      {
        "id": "combat-overhaul",
        "title": "Combat Rework: Time Stop, Barrage, Tandem & 50s Evasive"
      },
      {
        "id": "progression-shift",
        "title": "Nijimura House Raid (25+), Train Raid (40+) & Part 4 Arrow"
      },
      {
        "id": "player-checklist",
        "title": "Day-One Action Checklist & Working Codes"
      }
    ],
    "sections": [
      {
        "id": "new-stands",
        "title": "Six Pistols, White Album, Tower of Gray & Emperor EX",
        "content": "UPDATE 1.5 dramatically expanded Part 3 and Part 5 options while rebalancing top counters. White Album (Mythical, Part 5) brings +15% dash/+15% M1/+10% DR Ice Armor and Gently Weeps projectile reflection; Six Pistols (Epic, Part 5) brings 0.16s Bullet Control ricochets; Tower of Gray returned completely reworked with Ripped Tongues EX steals; Silver Chariot's Dec 2 card formalizes 1-EX Rapier Uppercut & 2-EX Chariot Barrage; and Emperor received 3 new EX moves (awaiting individual card specs). Meanwhile, Dolly Dagger moved to Reworking on Nov 30 after Phantasmagoria Burst.",
        "tips": [
          "White Album completely counters Ages-inducing Grateful Dead, 77 Rings cold/heat, AND zoner projectiles via 1-EX Gently Weeps."
        ]
      },
      {
        "id": "combat-overhaul",
        "title": "Combat Rework: Time Stop, Barrage, Tandem & 50s Evasive",
        "content": "PvP fundamentals shifted permanently on November 29:",
        "steps": [
          "Time Stop No Longer Combo Starts: Knockbacks trigger inside TS while M1s apply post-TS protection. Only true finisher moves bypass i-frames and finish post-TS.",
          "Barrages Ragdoll & Halve Sub-Abilities: Standard barrages ragdoll cleanly at the end, and casting sub-ability skills during barrages cuts sub-ability damage by 50%.",
          "50s Universal Evasive & Hit-Taken EX: Universal Evasive cooldown rose to 50s (and NPCs use it now!), while getting hit fills EX bar so 100-0 lockdowns are harder.",
          "Hybrid Nerfs & Pluck: Stand hybrids receive 50% Hamon/Vampire dash & breathing perks; Hamon breathing gives +10% DR; Pluck gains faster 1st M1, posture dmg & alt colors."
        ]
      },
      {
        "id": "progression-shift",
        "title": "Nijimura House Raid (25+), Train Raid (40+) & Part 4 Arrow",
        "content": "Leveling routes also evolved: queue Nijimura House Raid at Level 25+ for Keicho's Bow/Earrings and 57-Token Part 4 Focus Arrows, wait until Level 40+ for the buffed Passione Train Raid (+25% EXP/Dalas, +20% NPC HP), or clear Distressed Designer's 'Affordable Bamboozle' for a guaranteed First Clear Part 4 Arrow."
      },
      {
        "id": "player-checklist",
        "title": "Day-One Action Checklist & Working Codes",
        "content": "Historical Note: UPDATE 1.5 launched Nov 29 (now superseded by Dec 5–6 UPDATE 2, though Time Stop, Barrage & Hybrid foundations still apply). Follow this reference checklist while noting that UPDATE 1.5 codes listed below expired in UPDATE 2:",
        "steps": [
          "[EXPIRED IN UPDATE 2] Historical Nov 29 Codes were IMSORRYBANDITS, 300KMEMBERS!, and COOLPATCHBRO — both 300KLIKESWOW and WEATHERREPORT also expired on Dec 25, 2026—redeem ITSCHRISTMAS and STEELBLOCKRUN instead.",
          "Clear 'Affordable Bamboozle' (behind Rohan's Villa) for +8 First Clear Mysterious Arrows + 1 free Part 4 Focus Arrow, and 'Number One' (Bricky) for Angelo's Eye + Lucky & Bizarre Arrows.",
          "Wait for a Thunderstorm to complete 'The Honored One' near Bobby for Six Eyes + Crumpled Tinfoil Hat (and craft Doom Repeller), and clear 'Seal The Deal' at The Shore for Joseal Badge.",
          "Farm Nijimura House Raid (25+) tokens for Part 4 Focus Arrows, or spend Tarkus's Helmet (+12% DR buff!) in 77 Rings Raid (45+)."
        ]
      }
    ]
  },
  {
    "slug": "update-2",
    "title": "Stand Out UPDATE 2 Patch Guide (Dec 5–6): Weather Report, Level 100 & Raids",
    "category": "Combat & Moves",
    "description": "Everything released in Roblox STAND OUT UPDATE 2 (Dec 5) and December 6 hotfixes: Weather Report, Manhattan Transfer, Level 100 (300 SP), Tropical Underworld, Dio's Castle, Part 6 Arrow & Codes.",
    "readingTime": "10 min read",
    "updatedDate": "2026-12-19",
    "tableOfContents": [
      {
        "id": "headline-content",
        "title": "Weather Report, Manhattan Transfer, Level 100 & Part 6 Arrow"
      },
      {
        "id": "raids-and-world-boss",
        "title": "Two New Raids (50+/65+), 77 Rings Part 1 Dio & Weather Report Boss"
      },
      {
        "id": "dec-6-hotfixes",
        "title": "December 6 Hotfixes & Balance Adjustments"
      },
      {
        "id": "update-2-checklist",
        "title": "Day-One UPDATE 2 Checklist & Active Codes"
      },
      {
        "id": "dec-8-10-hotfixes",
        "title": "Dec 8–10 Post-UPDATE 2 Hotfix Batches (Ongoing Tuning)"
      },
      {
        "id": "dec-10-12-and-sbr-preview",
        "title": "Dec 10–12 Late Hotfixes & Upcoming Steel Block Run Preview"
      }
    ],
    "sections": [
      {
        "id": "headline-content",
        "title": "Weather Report, Manhattan Transfer, Level 100 & Part 6 Arrow",
        "content": "UPDATE 2 launched on December 5, 2026 (23:26 UTC / Dec 6 CST) and pushed STAND OUT's maximum level cap from 75 to Level 100 (300 Stat Points at 3 SP/level), added Pinnacle Stand Weather Report (4 elements) and Legendary Stand Manhattan Transfer alongside Mysterious Arrow [Part 6], restored Dolly Dagger back into Exclusive Stands, separated weapons (Pluck + new Ihe spear) into a dedicated Weapon Slot, and introduced Pure Stand Mode (Universal Stand Mode + Lv50+ Stand Proud).",
        "steps": [
          "Level 100 Cap (300 SP): Official Stats card now confirms Level 100 max (300 points; keep checking Archive for soft caps centered around 166 per stat).",
          "Weather Report (Pinnacle, Part 6): 4 elemental stances (Wind, Rain, Storm, Hail), elemental reactions, 4-EX Heavy Weather (3 EX with full Weather Report Set), and Dec 6 mid-action stance swapping.",
          "Manhattan Transfer (Legendary, Part 6): Long-range wind sniper Stand with Pilot Mode, Drift/Assemble/Boom Headshot, Dec 6 2.5x sniper lock-on buff + out-of-combat lock, and Cane hyperarmor.",
          "Dolly Dagger Restored: Returned to live Exclusive Stands after its Nov 30 Phantasmagoria Burst rework; unlocked via Ranked ELO."
        ]
      },
      {
        "id": "raids-and-world-boss",
        "title": "Two New Raids (50+/65+), 77 Rings Part 1 Dio & Weather Report Boss",
        "content": "PvE endgame expanded dramatically alongside Ranked and Eliminations reworks:",
        "steps": [
          "Tropical Underworld / Tropic Underworld (50+): Drops Pure Stand Mode, Strength-scaling Ihe spear, and Mysterious Doctor Gear.",
          "Dio's Castle (65+): Drops 12 accessories (Bruford, Eijkman, Doobie, Part 1 Dio Brando & Sinful Hat); Dec 6 added knife/vamp waves, buffed Dio combos, nerfed solo Dio, and enabled invader wins.",
          "77 Rings & World Events: Stage 5 shrine boss became Part 1 Dio (+ DIO's Diary & Part 1 Dio Set); Weather Report World Boss drops damage-scaled Jacket, Pants & Stand Chip; ALL raids give +15% Normal / +5% Hard EXP.",
          "Systems & QoL: Valentine NPC transfers items across slots for 1,000 Dalas; 2 new Stand slots (Dalas + Robux) & D'Arby slots; 5-Ticket Eliminations (Risotto drops); 300-ELO Ranked (+40% gain / -50% loss / 2x EXP / Rokakakas in Shop); Passione Shotgun Traps; 1% Sailor Hat/Scarf from petting beach seals once."
        ]
      },
      {
        "id": "dec-6-hotfixes",
        "title": "December 6 Hotfixes & Balance Adjustments",
        "content": "Follow-up patches on December 6 refined multiple UPDATE 2 systems (new servers only):",
        "steps": [
          "Weather Report can swap elements mid-action; Weather Report Boss displays only your personal rainbow for FPS.",
          "Manhattan Transfer sniper range increased 2.5x and can lock onto out-of-combat targets; Cane skills gained hyperarmor.",
          "Dio's Castle encounters tuned with fewer waves + knife/vamp NPCs, buffed Dio moveset / nerfed solo difficulty, and working invasions/invader wins.",
          "In-game Archive updated with deeper stat-cap details (developers confirmed Mandom shovel was NOT nerfed), BDTH gained 3 total trap slots, Valentine gained clarifying Gifts dialogue, and Tarkus room floor bugs / Under World Hawaii Warrior / Donatello softlock were fixed."
        ]
      },
      {
        "id": "update-2-checklist",
        "title": "Day-One UPDATE 2 Checklist & Active Codes",
        "content": "Complete these priority actions first in any fresh UPDATE 2 server:",
        "steps": [
          "[EXPIRED Dec 25, 2026] UPDATE 2 codes 300KLIKESWOW and WEATHERREPORT are now expired. Redeem SBR UPDATE codes ITSCHRISTMAS and STEELBLOCKRUN instead. Legacy IMSORRYBANDITS, 300KMEMBERS!, and COOLPATCHBRO are now expired.",
          "Push past Level 75 toward Level 100 using Weather Report's 2x EXP timer + buffed Raids (+15% Normal / +5% Hard) or 2x Ranked Win EXP.",
          "Farm Tropical Underworld (50+) for Pure Stand Mode & Ihe spear, challenge Dio's Castle (65+) with a squad or solo, and hunt Weather Report World Boss for your 3-EX Heavy Weather set.",
          "Visit beach seals once to test your 1% Sailor Hat / Sailor Scarf roll, and visit Valentine behind the Docks clocktower to shuttle loot between slots for 1,000 Dalas."
        ]
      },
      {
        "id": "dec-8-10-hotfixes",
        "title": "Dec 8–10 Post-UPDATE 2 Hotfix Batches (Ongoing Tuning)",
        "content": "Between December 8 and December 10 CST, Studio Umbra rolled out five additional batches of post-UPDATE 2 hotfixes (these remain ongoing UPDATE 2 hotfixes—NOT UPDATE 2.5 or UPDATE 3):",
        "steps": [
          "Weather Report & Cloud Suit: Lowered Frog Rain damage, lengthened Dense Air cooldown slightly, added lightning/water audio cues to Atmospheric Propulsion, extended Heavy Weather Snail duration (+ Evasive allowed while Snail), fixed KC Time Skip canceling Disperse, and fixed Cloud Suit scope/Time Erase/Mandom clothing bugs.",
          "Ranked 2v2, Invasions & Combat: Ranked 2v2 wins give double ELO (widened range, slightly higher loss penalty); Invasion wins always pay 2 Elimination Tickets; combat locks weapon swapping (unequipping still works); added M1 unreloaded gun setting; fixed early Spawn Protection expiry; NPCs target Stand Users over overhead piloted Stands.",
          "Ghost Research & Stand Fixes: Added Yellow Temperance, Tubular Bells, and Smoke on the Water to Ghost Research; Zeppeli Hamon wall climb toggles via Ctrl (+50% pose/cam fix); MATTEKUDASAI uses spec moves on netted foes; Kizz stickers work on unlimited targets; applied ~10 Death 13 fixes and resolved Crazy Diamond, Manhattan Transfer, The Hand, Bankey, World quick-TS knives, Six Pistols, Big Mouth, Tower of Gray, Notorious B.I.G, CTR Ocarina, JoJosapiens, Pluck/Ihe, Valentine, and Dio's Castle issues."
        ]
      },
      {
        "id": "dec-10-12-and-sbr-preview",
        "title": "Dec 10–12 Late Hotfixes & Upcoming Steel Block Run Preview",
        "content": "Historical note: as of December 24–26, 2026, the game has upgraded to [SBR] STAND OUT (UPDATE 3 / Steel Block Run). Final Dec 10–12 hotfixes wrapped up balance tweaks (November Rain Tilt blockable, Zeppeli Kick charged guard break, Yo-Yo Ma 5–15s throwable stun, Ranked-only experimental tests, Freecam during emotes, and Angelo/MATTEKUDASAI/IHE/Death 13 fixes).",
        "steps": [
          "Next Content Drop (Preview — Not Live Yet): Official Roblox event \"STEEL BLOCK RUN — AND CHRISTMAS EVENT!\" is expected around Christmas 2026 (description reads DATE TBA; tentative listing Dec 25, 2026 00:05 UTC).",
          "Dec 14 Trello Additions (In Development): Tusk, D4C, Wrecking Ball, and Spin were added as name-only cards under Unfinished / In Testing / Reworking. Full preview at /steel-block-run/."
        ]
      }
    ]
  },
  {
    "slug": "tropic-underworld-raid",
    "title": "Tropic Underworld (Tropical Underworld) Raid Guide (50+): Walkthrough & Shop",
    "category": "Endgame & Raids",
    "description": "Full Tropical Underworld (50+) walkthrough & Token Shop updated Dec 8–10: Donatello airplane/seat mechanic, lava finale, Stand Proud (5%/10%/90 Tokens), Ihe (75), Weather Report Chip (200) & Doctor Gear (40).",
    "readingTime": "7 min read",
    "updatedDate": "2026-12-10",
    "tableOfContents": [
      {
        "id": "entry-naming",
        "title": "Official Naming, Level 50+ Gate & Donatello Queue"
      },
      {
        "id": "stages-and-foes",
        "title": "Known Enemies (Donatello, Hawaii Warrior) & Unpublished Stage Info"
      },
      {
        "id": "drops-and-shop",
        "title": "Confirmed Drops (Ihe, Doctor Gear, Pure Mode) & Shop Notice"
      },
      {
        "id": "builds-and-tips",
        "title": "Recommended Level 50–100 Strategy & Normal/Hard EXP"
      }
    ],
    "sections": [
      {
        "id": "entry-naming",
        "title": "Official Naming, Level 50+ Gate & Donatello Queue",
        "content": "Added in UPDATE 2 (December 5, 2026), the 50+ raid goes by two official Studio Umbra spellings: the changelog calls it Tropic Underworld while the official Trello Bizarre Adventures card titles it Tropical Underworld (50+). Like every raid in STAND OUT, you queue by speaking to Donatello in the park near the Museum of Oahu (requires Level 50+ recommended).",
        "steps": [
          "Official Gate: Level 50+ (no separate ticket cost or storyline prerequisite is published on Trello).",
          "Queue NPC: Speak with Donatello near the Museum of Oahu; both Normal (+15% UPDATE 2 EXP) and Hard (+5% EXP) raid modes follow standard 25m/20m win cooldowns (losses incur no cooldown).",
          "Dec 6 Stability Fixes: December 6 hotfixes enabled PvP invasions on the new UPDATE 2 raids and resolved a Donatello raid softlock."
        ]
      },
      {
        "id": "stages-and-foes",
        "title": "Official 7-Stage Walkthrough (Seat Puzzle & Lava Finish)",
        "content": "The December 8 Trello update published the full room-by-room objective sequence inside Tropical Underworld (50+):",
        "steps": [
          "Follow the geysers through the hospital and jump down into the crater hole.",
          "Bring Donatello down to half health inside the sunken cabin.",
          "While Flight Attendants attack, search an empty seat cushion for a Kizz sticker.",
          "Defeat the Flight Attendants and read their newspaper to check which seat is safe (e.g., \"4L\")—NOT sitting in the matching safe seat ends the raid immediately and triggers your raid cooldown!",
          "Survive 2 waves of warriors rising from the crater.",
          "Climb the rocky terraces up to the lava lake and defeat Donatello on the central rock.",
          "Break Donatello's guard at close range, grab him, and throw him directly into the lava to clear the raid."
        ]
      },
      {
        "id": "drops-and-shop",
        "title": "Tropical Underworld Drops & Official Token Shop Prices",
        "content": "Updated Dec 8 from Tropical Underworld Shop (lUVlY7td) and Stand Proud (ZXRcFQ61) Trello cards:",
        "table": {
          "headers": [
            "Item / Unlock",
            "Token Cost",
            "Direct Drop / Stats & Notes"
          ],
          "rows": [
            [
              "Mysterious Arrow",
              "7 Tokens",
              "Standard Stand summon arrow"
            ],
            [
              "4x Arrow Part",
              "8 Tokens",
              "Crafting bundle for Arrow synthesis"
            ],
            [
              "Lucky Arrow",
              "21 Tokens",
              "Filters out Rare Stands (1.5% Pinnacle)"
            ],
            [
              "Mysterious Doctor Gear",
              "40 Tokens",
              "+4 Abil, -3 STR, +14 HP · +20% outgoing heal / +50% incoming heal penalty"
            ],
            [
              "Bizarre Arrow",
              "63 Tokens",
              "Filters Rare & Epic Stands (4.4% Pinnacle)"
            ],
            [
              "Ihe (Weapon Spear)",
              "75 Tokens",
              "Also drops from raid; 100% Strength spear usable on Pure Stands"
            ],
            [
              "Stand Proud (Pure EX)",
              "90 Tokens",
              "5% Normal / 10% Hard Mode drop; Pure Stand Lv50+ EX awakening"
            ],
            [
              "Weather Report Stand Chip",
              "200 Tokens",
              "Direct unlock chip for UPDATE 2 Pinnacle Weather Report"
            ]
          ]
        }
      },
      {
        "id": "builds-and-tips",
        "title": "Recommended Level 50–100 Strategy & Normal/Hard EXP",
        "content": "Approach Tropical Underworld at Level 50+ with at least 60–80 Health invested (working toward Level 100 / 300 SP caps). Use Normal mode first (+15% UPDATE 2 EXP buff, 25m cooldown on clear) to learn Hawaii Warrior spear timings before tackling Hard mode (+5% EXP buff) or bracing for UPDATE 2's active PvP invasions.",
        "tips": [
          "Block or Parry Ihe thrusts carefully—both Ihe Stab and Ihe Throw can be blocked or parried, though an impaled spear can be ripped out for heavy ragdoll damage.",
          "Bring Crazy Diamond, Weather Report, or White Album to stabilize volcanic attrition and keep fragile DPS alive."
        ]
      }
    ]
  },
  {
    "slug": "dios-castle-raid",
    "title": "Dio's Castle Raid Guide (65+): Full Walkthrough, Token Shop & 12 Drops",
    "category": "Endgame & Raids",
    "description": "Full Dio's Castle (65+) raid guide synced Dec 8–10: complete Bruford/Tarkus/Doobie/DIO route, Token Shop prices (7–95 Tokens), Dec 8–10 hole & Tarkus fixes, and all 12 accessories.",
    "readingTime": "9 min read",
    "updatedDate": "2026-12-10",
    "tableOfContents": [
      {
        "id": "castle-entry",
        "title": "Level 65+ Requirement, Donatello Entry & Dec 6 Hotfixes"
      },
      {
        "id": "castle-bosses",
        "title": "Enemy Roster (Part 1 Dio, Bruford, Eijkman) & Dark Rooms"
      },
      {
        "id": "castle-drops",
        "title": "All 12 Sourced Dio's Castle Accessories (And DIO's Diary Note)"
      },
      {
        "id": "castle-strategy",
        "title": "Solo vs. Squad Tactics, Invasions & Shop Notice"
      }
    ],
    "sections": [
      {
        "id": "castle-entry",
        "title": "Level 65+ Requirement, Donatello Entry & Dec 6 Hotfixes",
        "content": "Dio's Castle (65+) is STAND OUT's premier endgame raid added in UPDATE 2 (December 5, 2026) to leverage the new Level 100 cap (300 SP). Queue through Donatello near the Museum of Oahu park. While Trello's Dio's Castle (65+) card publishes only the level tag and castle banner, December 6 Discord patch notes documented several critical live gameplay updates.",
        "steps": [
          "Dec 6 Wave Streamlining: Some encounters now feature fewer overall waves, with selected waves replaced by knife-wielding and Vampire NPCs.",
          "Dec 6 Dio Boss & Solo Balance: The Dio boss received expanded moves and combos overall, while receiving a dedicated solo-mode nerf so solo clears remain achievable.",
          "Dec 6 Invasions Enabled & Fixed: Invasions now function properly inside Dio's Castle and invaders can legitimately claim raid wins.",
          "Normal vs. Hard EXP: Benefits from UPDATE 2's global raid EXP boost (+15% Normal / +5% Hard)."
        ]
      },
      {
        "id": "castle-bosses",
        "title": "Full Step-by-Step Castle Route (Bruford, Tarkus, Doobie & DIO)",
        "content": "The December 8 Trello card published the complete progression sequence inside Dio's Castle (65+), alongside Dec 8–10 hotfixes fixing a map hole and Tarkus pit-spiking twice on grab:",
        "steps": [
          "Cross the graveyard to the castle gate and defeat 2 waves of risen dead.",
          "Defeat Bruford, then smash through the cracked wall (undead keep rising while breaking it) and pull the lever in the north corridor.",
          "Clear 3 NPCs in the dungeon hall, dodge the rolling boulder past the cells, loot the Chamber key from a cell, and unlock & defeat Tarkus (Dec 8–10 fixed Tarkus pit-spiking twice on grab).",
          "Climb the long staircase (watch for rolling barrels), break the plaster panel, fight up 2 terrace waves, clear 3 NPCs on the plateau, loot the Hall key on the side terrace, and unlock the Great Hall to defeat Doobie.",
          "Grab the Throne key, clear 4 Keep NPCs, climb the tower to unlock the Throne Room, and defeat Part 1 DIO."
        ]
      },
      {
        "id": "castle-drops",
        "title": "All 12 Sourced Dio's Castle Accessories (And DIO's Diary Note)",
        "content": "Every Accessory below links directly to Dio's Castle (65+) on Trello (individual % drop rates and Dio's Castle Shop items/prices remain Not officially published):",
        "table": {
          "headers": [
            "Accessory",
            "Flat Stat Bonuses",
            "Passives & Set Bonus"
          ],
          "rows": [
            [
              "Bruford's Armor / Leggings",
              "Armor: +3 Abil, +10 Str, +7 HP · Leggings: +3 Abil, +7 Str, +7 HP",
              "+5% Blade DMG each · 2-Piece Set: +15% Pluck M1 speed"
            ],
            [
              "Bruford's Diadem",
              "+10 Abil, +3 Str, -2 HP",
              "Champion Swimmer +25%"
            ],
            [
              "Dio Brando's Jacket / Pants (Part 1)",
              "Jacket: +10 Abil, +7 Str, +3 HP · Pants: +10 Abil, +3 Str, +3 HP",
              "+5% Blood gain each · 2-Piece Set: +13 Abil, Blood Bank +15 (also 77 Rings)"
            ],
            [
              "Eijkman's Armor / Leggings",
              "Armor: +8 Abil, +3 Str, +12 HP · Leggings: +3 Abil, +4 Str, +6 HP",
              "+3% Blade DMG each · +23% Thunder DR · 37% Absorbing Leggings proc"
            ],
            [
              "Doobie's Jacket / Pants",
              "Jacket: +4 Abil, +8 Str, +6 HP · Pants: +4 Abil, +5 Str, +6 HP",
              "+5% Knockback Res / -5% Status Duration · 2-Piece Set: Snake Bite"
            ],
            [
              "Doobie's Hat / Doobie Scarf",
              "Hat: +6 Abil, +2 Str, +4 HP · Scarf: +6 Abil, +1 Str, +8 HP",
              "+5% Blood gain (Hat) · +10% Cold resistance (Scarf)"
            ],
            [
              "Sinful Hat",
              "+5 Abil, +5 Str, +3 HP",
              "Standalone high-stat headwear"
            ]
          ]
        },
        "warning": "Important Clarification: DIO's Diary (+5 Abil, +2 Str, +2 HP, +15% Menacing Pose) officially drops from the 77 Rings Raid (45+), NOT Dio's Castle—and Dio's Castle Shop stock/currency/prices remain Not officially published on Trello."
      },
      {
        "id": "castle-strategy",
        "title": "Solo vs. Squad Tactics, Invasions & Shop Notice",
        "content": "Before stepping into Dio's Castle (65+), push toward Level 80–100 (240–300 SP) and check the verified Dec 8 Dio's Castle Token Shop lineup: Mysterious Arrow (7 Tokens), 4x Arrow Part (8 Tokens), Stone Mask (10 Tokens), Lucky Arrow (21 Tokens), Part 1 Dio Brando Jacket/Pants (75 Tokens each), Eijkman's Armor/Leggings (93 Tokens each), and Bruford's Diadem/Armor/Leggings plus Doobie's Hat/Jacket/Pants (95 Tokens each).",
        "tips": [
          "Dec 8–10 hotfixes sealed an accidental hole in Dio's Castle and fixed Tarkus pit-spiking twice on grab.",
          "Shop tokens buy every signature set (75–95 Tokens) directly if RNG boss drops miss your needed slot."
        ]
      }
    ]
  },
  {
    "slug": "part-6-arrow",
    "title": "Mysterious Arrow [Part 6] Guide: Stone Ocean Pool, Bundle & Drop Odds Notice",
    "category": "Progression",
    "description": "Everything verified about UPDATE 2's Mysterious Arrow [Part 6]: how to obtain it (Part 6 Bundle & drops), Stone Ocean Stands inside Part 6 (Weather Report & Manhattan Transfer), and transparent Not officially published rate disclaimers.",
    "readingTime": "6 min read",
    "updatedDate": "2026-12-07",
    "tableOfContents": [
      {
        "id": "part6-overview",
        "title": "How to Get Mysterious Arrow [Part 6] & Bundle Changes"
      },
      {
        "id": "part6-pool",
        "title": "Stone Ocean (Part 6) Stand Pool Compatibility"
      },
      {
        "id": "part6-rates",
        "title": "Drop Rates & Crafting Status (Not Officially Published)"
      },
      {
        "id": "lucky-bizarre-vs-part6",
        "title": "Part 6 Arrow vs. Lucky & Bizarre Arrows"
      }
    ],
    "sections": [
      {
        "id": "part6-overview",
        "title": "How to Get Mysterious Arrow [Part 6] & Bundle Changes",
        "content": "UPDATE 2 (December 5, 2026) introduced the Part 6 Arrow (Mysterious Arrow [Part 6]) alongside the new Part 6 Bundle in the Robux store—which replaced the legacy Deluxe Bundle (Dec 5–6 hotfixes ensured the Part 6 pack is purchasable in supported regions, alongside non-gambling regional alternative bundles).",
        "steps": [
          "Part 6 Bundle: Direct purchase source verified in the UPDATE 2 shop changelog replacing the Deluxe Bundle.",
          "In-Game Drops / Token Shops: Official Trello Item and new Raid Shop cards (Tropical Underworld & Dio's Castle) do not yet list a Part 6 Arrow crafting formula or fixed token price."
        ]
      },
      {
        "id": "part6-pool",
        "title": "Stone Ocean (Part 6) Stand Pool Compatibility",
        "content": "Mysterious Arrow [Part 6] restricts summons strictly to JoJo Part 6: Stone Ocean Arrow Stands, excluding Part 3, 4, 5, 7, 8, and 9 rolls. Note which Part 6 Stands are actually live in the Arrow pool versus unreleased dev cards:",
        "table": {
          "headers": [
            "Part 6 Stand",
            "Rarity & Type",
            "Status in Arrow Pool",
            "Notes"
          ],
          "rows": [
            [
              "Weather Report",
              "Pinnacle (Physical / Element)",
              "Released in UPDATE 2",
              "4-element stance switcher; also drops as Stand Chip from Weather Report World Boss"
            ],
            [
              "Manhattan Transfer",
              "Legendary",
              "Released in UPDATE 2",
              "Sniper pilot Stand (2.5x Dec 6 range buff + Cane hyperarmor)"
            ],
            [
              "Burning Down The House",
              "Legendary (Space)",
              "Live Part 6 (Storyline-locked check)",
              "Check Storyline Ch. 10 unlock prerequisite"
            ],
            [
              "Under World & Smoke On The Water",
              "Epic",
              "Live Part 6",
              "Under World spawns Donatello/Hawaiian warrior; Smoke zones w/ mist"
            ],
            [
              "Yo-Yo Ma",
              "Rare",
              "Live Part 6",
              "Acidic saliva trap bruiser (avoid quest lock mistakes)"
            ],
            [
              "Kiss (Kizz)",
              "Legendary (Physical)",
              "Live Part 6 (Check Quest Lock)",
              "Check Ermes/story requirements if excluded from standard Part rolls"
            ],
            [
              "Whitesnake / C-Moon / Made in Heaven",
              "Part 6 Unfinished",
              "NOT LIVE / Unreleased",
              "Trello Unfinished / In Testing list only ('MIH NOT GETTING ADDED ANYTIME SOON')"
            ]
          ]
        }
      },
      {
        "id": "part6-rates",
        "title": "Drop Rates & Crafting Status (Not Officially Published)",
        "content": "CRITICAL TRANSPARENCY NOTICE: Unlike Part 3, Part 4, and Part 5 Arrows (whose Trello cards explicitly document a 5.0% Pinnacle weight and 15x Arrow Parts + 2x Steel Ingots + 1x Wood crafting recipes), Studio Umbra has NOT yet published a dedicated Part 6 Arrow card, Workbench crafting recipe, exact rarity percentages, or individual Stand drop weights.",
        "warning": "Never copy Part 3/4/5's 5% Pinnacle weight onto Mysterious Arrow [Part 6] or assume equal probabilities across Part 6 stands—all individual Part 6 Arrow rates and crafting formulas remain Not officially published."
      },
      {
        "id": "lucky-bizarre-vs-part6",
        "title": "Part 6 Arrow vs. Lucky & Bizarre Arrows",
        "content": "Both Weather Report (Pinnacle) and Manhattan Transfer (Legendary) also live inside the standard general Arrow pool—meaning Mysterious Arrows, Lucky Arrows (34.0% Legendary / 22.1% Mythical / 1.5% Pinnacle across the full pool), and Bizarre Arrows (57.9% Legendary / 37.7% Mythical / 4.4% Pinnacle—such as +5 free from active code ITSCHRISTMAS; WEATHERREPORT expired Dec 25!) can roll them too. Remember that Arrow tables distinguish disclosed rarity-tier totals (1.5% / 4.4% Pinnacle) from individual Stand odds.",
        "tips": [
          "Test expected multi-roll odds cleanly inside our Arrow Odds Calculator (includes a Part 6 transparency panel!)."
        ]
      }
    ]
  },
  {
    "slug": "pure-stand-mode",
    "title": "Pure Stand Mode Guide: Universal Stand Mode, Stand Proud (50+) & Weapon Slot",
    "category": "Combat & Moves",
    "description": "Everything about Pure Stand combat in STAND OUT UPDATE 2: Universal Stand Mode, Level 50+ Stand Proud EX move, Tropical Underworld (50+) drops, and wielding Pluck or Ihe without a Sub-Ability.",
    "readingTime": "6 min read",
    "updatedDate": "2026-12-10",
    "tableOfContents": [
      {
        "id": "pure-mode-basics",
        "title": "What Is Pure Stand Mode (Universal Stand Mode)?"
      },
      {
        "id": "stand-proud",
        "title": "Stand Proud EX Move (Level 50+ Requirement)"
      },
      {
        "id": "weapon-slot",
        "title": "UPDATE 2 Weapon Slot: Using Pluck & Ihe on Pure Stands"
      },
      {
        "id": "pure-vs-hybrid",
        "title": "Pure Stand vs. Hamon/Vampire Hybrids (Lv100 Builds)"
      }
    ],
    "sections": [
      {
        "id": "pure-mode-basics",
        "title": "What Is Pure Stand Mode (Universal Stand Mode)?",
        "content": "Introduced in UPDATE 2 (December 5, 2026), Pure Stand Mode rewards players who commit to a Pure Stand build (holding NO Hamon or Vampire sub-ability). Per official UPDATE 2 patch notes: 'Universal stand mode added to pure stand' and 'Pure stand mode drops from underworld raid' (Tropical Underworld / Tropic Underworld 50+). To purge an unwanted Sub-Ability safely without touching your Stand, eat a mature Apple or consume a Sapphire Rokakaka.",
        "tips": [
          "Remember UPDATE 2 expanded Tropical Underworld (50+) as the confirmed drop source for Pure Stand Mode—check out our Tropical Underworld Raid guide for details."
        ]
      },
      {
        "id": "stand-proud",
        "title": "Stand Proud EX Move (Stats, 5%/10% Drop & 90 Tokens)",
        "content": "Per the updated December 8 Trello card, Stand Proud is an EX power-up strictly locked to Pure Stand users (No Sub-Ability). Activating it spends 1 EX Bar for 30 seconds (draining another EX bar every 25 seconds after) and grants: 30 HP Heal, +20% Damage Boost, +15% Damage Resistance, 13% Cooldown Reduction, and +15% Dash Length Boost.",
        "steps": [
          "Unlock Method: Drops from Tropical Underworld (50+) at a 5% chance (10% Hard Mode), or purchase directly from the Tropical Underworld Token Shop for 90 Tokens.",
          "Requirement: Must have NO Hamon or Vampire sub-ability equipped and reach Level 50+ (Dec 8–10 hotfix also resolved Stand Proud bugs on Notorious B.I.G.)."
        ]
      },
      {
        "id": "weapon-slot",
        "title": "UPDATE 2 Weapon Slot: Using Pluck & Ihe on Pure Stands",
        "content": "Before UPDATE 2, wielding swords locked you into Martial/Hamon/Vampire sub-ability frameworks. UPDATE 2 converted weapons to a dedicated 'Weapon' slot—officially letting Pure Stand users equip Pluck Sword or the new Strength-scaling Ihe spear directly alongside their Pure Stand (using core weapon attacks without needing Hamon or Vampire skills!).",
        "steps": [
          "Pluck Sword (77 Rings + Blacksmith): Pairs with Pure Stands and spikes even higher with Dio's Castle's Bruford Set (+15% Pluck M1 speed & +10% Blade DMG).",
          "Ihe Spear (Tropical Underworld 50+): Pure Strength weapon (3/3/4 base M1s -> 7.2/7.2/9.6 max; Ihe Stab & Throw + Rip-out) built cleanly for melee Pure Stand Strength hybrids."
        ]
      },
      {
        "id": "pure-vs-hybrid",
        "title": "Pure Stand vs. Hamon/Vampire Hybrids (Lv100 Builds)",
        "content": "Since UPDATE 1.5 cut Hamon and Vampire breathing/dash perks in half (50%) whenever paired with a Stand—and halved sub-ability damage fired during barrages—running Pure Stand Mode lets you dodge hybrid penalties, capture Stand Proud's EX utility + Universal Stand Mode, equip Ihe or Pluck in your Weapon Slot, and pour all 300 Stat Points cleanly into HP, Ability, and Damage."
      }
    ]
  },
  {
    "slug": "valentine-npc",
    "title": "Valentine NPC Guide: Cross-Slot Item Transfers (1,000 Dalas) & Gifts Tab",
    "category": "Economy",
    "description": "Where to find the UPDATE 2 Valentine NPC (behind the clocktower near The Docks), how cross-slot item transfers work for 1,000 Dalas, and where transferred items appear (Gifts tab).",
    "readingTime": "4 min read",
    "updatedDate": "2026-12-10",
    "tableOfContents": [
      {
        "id": "valentine-location",
        "title": "Exact Valentine NPC Location (The Docks Clocktower)"
      },
      {
        "id": "transfer-steps",
        "title": "How Cross-Slot Item Transfers Work (1,000 Dalas -> Gifts Tab)"
      },
      {
        "id": "slot-synergy",
        "title": "Combining Valentine with UPDATE 2's 2 New Stand Slots"
      }
    ],
    "sections": [
      {
        "id": "valentine-location",
        "title": "Exact Valentine NPC Location (The Docks Clocktower)",
        "content": "Added in UPDATE 2 (December 5, 2026), the Valentine NPC stands directly behind the clocktower near The Docks (confirmed by the official Trello NPCs card). Developers also added extra explanatory dialogue on December 6 because early players mistook Valentine for an Arrow shop!"
      },
      {
        "id": "transfer-steps",
        "title": "How Cross-Slot Item Transfers Work (1,000 Dalas -> Gifts Tab)",
        "content": "Valentine lets you transfer eligible inventory items from your current character slot to another character slot on your account:",
        "steps": [
          "Prepare 1,000 Dalas per transfer on the sending character slot.",
          "Travel to The Docks and walk behind the tall clocktower to speak with Valentine.",
          "Select the item and target character slot—per December 6 developer clarification, sent items arrive directly in the recipient slot's Smartphone Gifts tab.",
          "Switch character slots from the main menu, open your Phone -> Gifts tab, and claim your transferred item."
        ],
        "tips": [
          "Ideal for moving Lucky Arrows, Bizarre Arrows, Opal Rokakakas, duplicate raid Accessories, and unique wearables like Shadow Cloak (fixed in the Dec 8–10 hotfixes) across character slots!"
        ]
      },
      {
        "id": "slot-synergy",
        "title": "Combining Valentine with UPDATE 2's 2 New Stand Slots",
        "content": "Alongside Valentine, UPDATE 2 added 2 new Stand slots (1 purchasable with Dalas and 1 with Robux—fixed to be purchasable on Dec 5) plus new D'Arby Stand Storage slots (and slot gifting support). Check our Stand Storage Guide to map D'Arby at The Docks alongside multi-slot progression."
      }
    ]
  },
  {
    "slug": "to-become-a-fashionista",
    "title": "To Become A Fashionista Quest Guide (Meryl Mei Qi & Builder)",
    "seoTitle": "Stand Out To Become A Fashionista Quest Guide – Builder & Accessories",
    "h1": "How to Complete To Become A Fashionista in Stand Out",
    "image": "/images/guides/to-become-a-fashionista.webp",
    "imageAlt": "Meryl Mei Qi behind the counter inside IKO IKO Boutique in Downtown Honolulu, STAND OUT",
    "category": "Progression",
    "description": "Complete To Become A Fashionista quest walkthrough in Roblox STAND OUT: Meryl Mei Qi location at IKO IKO, all 13 objectives, Jodio & Rohan's Pink Dark Boy commission, Builder outfit rules & FAQ.",
    "readingTime": "7 min read",
    "updatedDate": "2026-12-10",
    "tableOfContents": [
      {
        "id": "quest-overview",
        "title": "Quest Status, NPC Location & Builder Rules"
      },
      {
        "id": "all-13-objectives",
        "title": "All 13 Official Quest Objectives (Step-by-Step)"
      },
      {
        "id": "pink-dark-boy-commission",
        "title": "Jodio, Rohan's Pink Dark Boy Commission & Saving Accessories"
      },
      {
        "id": "rewards-and-faq",
        "title": "Rewards Verification & Frequently Asked Questions"
      }
    ],
    "sections": [
      {
        "id": "quest-overview",
        "title": "Quest Status, NPC Location & Builder Rules",
        "content": "To Become A Fashionista is Meryl Mei Qi's 13-stage Builder and accessory-crafting quest inside IKO IKO Boutique (Downtown Honolulu). While its formal quest card was posted on official Trello on December 8, 2026 (ILtUeWY9), December 6 UPDATE 2 patch logs explicitly referenced fixing Meryl's Builder quest (\"add exact color labels to Meryl's builder quest\") and December 9–10 hotfixes fixed Builder gifting—confirming Meryl's fashion Builder progression is live in-game.",
        "steps": [
          "Quest Status: LIVE in-game (referenced by UPDATE 2 Builder checks & Dec 6 color-label hotfix; Trello quest card added Dec 8).",
          "Quest Giver & Location: Meryl Mei Qi behind the front counter inside IKO IKO Boutique in Downtown Honolulu (key NPCs also include Jodio at McKinley Highschool and Rohan Kishibe for the commission steps).",
          "UPDATE 2 Builder Requirement: UPDATE 2 enforces owning Builder permission to publish custom outfits in the Catalog/Customizer, making Meryl's fashion crafting path essential for outfit creators. Exact player level gates, optional Dalas costs, and exact material item quantities are Not officially published on Trello."
        ],
        "tips": [
          "Look closely at the Dec 6 exact color labels inside Meryl's building interface when reconstructing each accessory piece."
        ]
      },
      {
        "id": "all-13-objectives",
        "title": "All 13 Official Quest Objectives (Step-by-Step)",
        "content": "Below are all 13 verified objectives listed verbatim on the official To Become A Fashionista Trello card (all tracked 0/1 in-game):",
        "table": {
          "headers": [
            "Step",
            "Official Objective",
            "NPC / Action Focus",
            "Counter"
          ],
          "rows": [
            [
              "1",
              "Rebuild Meryl's two-tone hat",
              "Construct two-color hat inside Meryl's accessory crafting flow",
              "0/1"
            ],
            [
              "2",
              "Fit a pair of glasses",
              "Fit eyewear geometry / alignment in the builder step",
              "0/1"
            ],
            [
              "3",
              "Make a matched pair of earrings",
              "Assemble symmetric left/right earring accessories",
              "0/1"
            ],
            [
              "4",
              "Ask Meryl about the pendant materials",
              "Speak with Meryl Mei Qi at IKO IKO for the material prompt",
              "0/1"
            ],
            [
              "5",
              "Collect the late shipment from Jodio",
              "Locate Jodio (McKinley Highschool / crew route) for the shipment",
              "0/1"
            ],
            [
              "6",
              "Bring Meryl the materials and build the pendant",
              "Return shipment materials to Meryl and assemble the pendant",
              "0/1"
            ],
            [
              "7",
              "Make a chest brooch",
              "Craft a chest-mounted brooch piece in the accessory station",
              "0/1"
            ],
            [
              "8",
              "Build Meryl's back accessory",
              "Construct the final back-slot showcase piece for Meryl",
              "0/1"
            ],
            [
              "9",
              "Ask Meryl about Jodio's surprise",
              "Check back with Meryl Mei Qi to advance the storyline beat",
              "0/1"
            ],
            [
              "10",
              "Talk to Jodio about Rohan's commission",
              "Speak with Jodio to receive details on Rohan Kishibe's order",
              "0/1"
            ],
            [
              "11",
              "Complete Rohan's Pink Dark Boy commission",
              "Fulfill the Pink Dark Boy manga-themed design request",
              "0/1"
            ],
            [
              "12",
              "Tell Meryl how the commission went",
              "Report completion results back to Meryl at IKO IKO Boutique",
              "0/1"
            ],
            [
              "13",
              "Name and save your original accessory with Meryl",
              "Finalize, name, and save your own custom original accessory",
              "0/1"
            ]
          ]
        }
      },
      {
        "id": "pink-dark-boy-commission",
        "title": "Jodio, Rohan's Pink Dark Boy Commission & Saving Accessories",
        "content": "The final third of To Become A Fashionista transitions from replicating Meryl's wardrobe templates into handling client commission work and saving your own original accessory. After Meryl mentions Jodio's surprise (Step 9), follow Jodio's lead on Rohan's Pink Dark Boy commission (Steps 10–11) before returning to Meryl in IKO IKO Boutique to name and save your original accessory (Steps 12–13). Note that exact visual build tolerances, ingredient lists, and dialog branch requirements for Pink Dark Boy are Not officially published on Trello.",
        "steps": [
          "Pay attention to exact color labels (updated Dec 6) during both Meryl's studio steps and Rohan's commission.",
          "Keep a clean name ready for Step 13 when Meryl prompts you to name and save your original accessory.",
          "If you plan to upload public outfits to Rohan's Catalog later, remember UPDATE 2 requires unlocked Builder access to publish outfits."
        ]
      },
      {
        "id": "rewards-and-faq",
        "title": "Rewards Verification & Frequently Asked Questions",
        "content": "Studio Umbra has not published fixed Dalas or EXP payout numbers on the To Become A Fashionista Trello card—only the verified progression milestone of naming and saving your original accessory alongside Meryl's Builder questline. Here are quick factual answers to common player questions:",
        "steps": [
          "FAQ — Is To Become A Fashionista currently live in STAND OUT? Yes. Meryl's Builder quest received exact color-label fixes on Dec 6 before its full 13-objective Trello card was documented on Dec 8, and Builder gifting was patched Dec 9–10.",
          "FAQ — Does completing it give Builder or publish permissions? UPDATE 2 changelog requires Builder access to publish outfits, and Dec 6 patch notes specifically refer to Meryl's quest as \"Meryl's builder quest\"; check your in-game Customizer/Builder status alongside Catalog ranks.",
          "FAQ — What are the exact Dalas, EXP, or craft ingredient numbers? Exact Dalas, EXP, level prerequisites, and material drop quantities are Not officially published on Trello—we will never fabricate unverified numbers."
        ],
        "warning": "Avoid fake third-party claims quoting arbitrary Dalas/EXP rewards or hidden level 80 prerequisites; neither figure appears in official Trello documentation."
      }
    ]
  },
  {
    "slug": "ghost-research",
    "title": "Ghost Research Guide: Burning Down The House Targets, Researched Buff & Counterplay",
    "seoTitle": "Stand Out Ghost Research Guide – Targets & +10% Buff | Stand Out Wiki",
    "h1": "How Ghost Research Works in Stand Out (Targets & Buff)",
    "category": "Combat & Moves",
    "description": "Master Ghost Research in STAND OUT: Burning Down The House 3-EX computer buff (+10% DMG dealt / -10% taken), Doom Repeller accessory synergy & Dec 8–10 additions (Yellow Temperance, Tubular Bells, Smoke on the Water).",
    "readingTime": "5 min read",
    "updatedDate": "2026-12-10",
    "tableOfContents": [
      {
        "id": "how-ghost-research-works",
        "title": "Burning Down The House & Researched Status Effect"
      },
      {
        "id": "dec-8-10-new-targets",
        "title": "Dec 8–10 Newly Added Ghost Research Targets"
      },
      {
        "id": "doom-repeller-synergy",
        "title": "Doom Repeller Synergy & Ghost Room Tactics"
      }
    ],
    "sections": [
      {
        "id": "how-ghost-research-works",
        "title": "Burning Down The House & Researched Status Effect",
        "content": "Ghost Research is a 3-EX Awakening move on Emporio Alnino's Stand, Burning Down The House (10s base cooldown). By walking up to the computer inside your persistent Ghost Room and selecting an enemy Stand, you receive the Researched status effect until you die or research a different Stand.",
        "steps": [
          "Researched Buff Value: Deal +10% more damage to users of the researched Stand and take 10% less damage from their attacks.",
          "Persistence & Overwriting: The Researched status stays active even after exiting the Ghost Room and lasts until death or re-casting Ghost Research on another Stand.",
          "No Multi-Stand Stacking: Only one Stand matchup can be actively researched at a time."
        ]
      },
      {
        "id": "dec-8-10-new-targets",
        "title": "Dec 8–10 Newly Added Ghost Research Targets",
        "content": "In the December 8–10 UPDATE 2 hotfix cycle (Batch 2, Dec 8 EST / Dec 9 CST), Studio Umbra expanded Ghost Research's target roster to include three dangerous utility/zoner Stands:",
        "table": {
          "headers": [
            "Newly Added Stand",
            "Rarity & Style",
            "Why Researching It Helps",
            "Matchup Impact"
          ],
          "rows": [
            [
              "Yellow Temperance",
              "Rare · Damage Reduction & Slime DoT",
              "+10% DMG helps punch through 65% Living Armor tankiness while reducing Assimilation threat",
              "Strong counter in melee trades"
            ],
            [
              "Tubular Bells",
              "Epic · Scent-Tracking Balloon Summons",
              "-10% DMG mitigation softens burst from Inflated metal animals, Swarms & Balloon Beast",
              "Reduces ambush & Execute burst"
            ],
            [
              "Smoke on the Water",
              "Epic · Integrated Boiling & Steam DoT",
              "Mitigates Flash Boil (<15% HP execute) and high-Heat boiling setups in prolonged fights",
              "Survival buffer vs Steam pressure"
            ]
          ]
        }
      },
      {
        "id": "doom-repeller-synergy",
        "title": "Doom Repeller Synergy & Ghost Room Tactics",
        "content": "If you main Burning Down The House in Gang Wars, Eliminations, or open-world bounty defense, combine Ghost Research with Ghost Room's Dec 6 upgrades (3 Passione Shotgun Trap slots + Ghost Refreshments chocolates/orange juice + Grand Piano +30% 60s Inspired damage buff) and the Doom Repeller accessory (+6 Ability, +4 Strength, Aware — directly improves Ghost Research and shortens opponents' answer time on Lyin' Eyes).",
        "tips": [
          "Before pushing a Gang War or Raid invasion, sit in your Ghost Room, eat chocolates/juice, finish Giorno's Theme on the Grand Piano (+30% DMG for 60s), and research your rival squad's carry Stand."
        ]
      }
    ]
  }
];

export const guidesBySlug = new Map(guides.map((g) => [g.slug, g]));

export const guidesByCategory = guides.reduce((acc, guide) => {
  if (!acc[guide.category]) {
    acc[guide.category] = [];
  }
  acc[guide.category].push(guide);
  return acc;
}, {} as Record<string, Guide[]>);
