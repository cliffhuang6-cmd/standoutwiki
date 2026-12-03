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
          "Visit D'Arby's casino parlor downtown to purchase Stand Storage Chips before rolling arrows with high pity."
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
    "title": "How to Level Up Fast in Stand Out: 1 to 75 EXP Route",
    "category": "Progression",
    "description": "Fastest verified leveling methods in Stand Out. Optimize storyline progression, mob farming loops, daily bounties, and EXP booster usage.",
    "readingTime": "7 min read",
    "updatedDate": "2026-11-16",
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
        "title": "Levels 36 - 50: SWAT Captain & Train Raids"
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
        "content": "Per the updated official Trello Stats card, the current live maximum level in STAND OUT is Level 75 (awarding 3 Stat Points per level for 225 total Stat Points, with a 166 single-stat cap verified in the Nov 16 combat update; legacy cards previously listed Level 50 / 150 points). Health scales maximum HP pool (up to 300 HP at 166 Health) and natural regeneration; Damage increases baseline M1 light combos and physical heavy strikes (up to 2.3x at 166 Strength); Ability boosts cooldown recovery speed, signature skill scaling, and Time Stop duration (doubled at 100 Ability).",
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
              "Story Quests 5 - 8 & Billy Bounties",
              "28,000 EXP/hr",
              "Sub-Ability Trial (Hamon / Vampire)"
            ],
            [
              "Levels 31 - 40",
              "Downtown Thug Mob Loops",
              "52,000 EXP/hr",
              "Tier 2 Accessories & Crafting Bench"
            ],
            [
              "Levels 41 - 55",
              "Passione Train Raid & Highway Star",
              "95,000 EXP/hr",
              "Stand Evolution & Tier 3 Gear"
            ],
            [
              "Levels 56 - 75",
              "77 Rings Raid & DIO Shrine Boss",
              "145,000 EXP/hr",
              "Level 75 Cap & 166 Stat Cap Builds"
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
        "title": "Levels 36 - 50: SWAT Captain & Train Raids",
        "content": "The fastest endgame route is farming the SWAT Captain world boss in Downtown (spawns every 30 minutes) and joining Passione Train Raid parties. Defeating the SWAT Captain rewards 18,500 EXP and high-tier drops, while a successful 3-phase train raid grants over 45,000 EXP per run.",
        "warning": "Entering the Passione Train Raid below Level 35 will result in severe incoming damage penalties. Ensure you have at least 45 Health points allocated."
      },
      {
        "id": "boosters",
        "title": "EXP Boosters & Server Multipliers",
        "content": "EXP Boosters stack multiplicatively with weekend server events. A 2x EXP token combined with a 1.5x community weekend event yields 3x total experience gain. Save your promo code boosters specifically for the Level 35 to 50 final stretch to minimize grinding time.",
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
          "Free Quests & Codes: Claim +1 Lucky Arrow from Side Quest 'Number One' (Bricky) and active promo code 300KMEMBERS!."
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
              "Star Platinum, The World, King Crimson, Crazy Diamond",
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
        "content": "Bizarre Arrows drop across all major Raid token vendors (Level 25+ Nijimura House through Level 45+ 77 Rings) and side quests. You can currently claim free Bizarre Arrows directly via promo codes IMSORRYBANDITS (+1) and 300KMEMBERS! (+1).",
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
        "content": "To get SPTW (Star Platinum: The World) in STAND OUT: 1. Reach character Level 50; 2. Summon Star Platinum (press Q); 3. Hold an Opal Rokakaka in your active hotbar slot; 4. Click to eat the Opal Rokakaka. You will enter a 10-second awakening cutscene during which your Stand permanently transforms into SPTW. SPTW gains Bane of Rats (catching/redirecting frozen projectiles), Platinum Parry (countering physical rushes), and an extended 5-second Time Stop dimension with devastating Beatdown strings.",
        "steps": [
          "Ensure your character has reached the Level 50 maximum cap before starting.",
          "Press Q to summon your base Star Platinum Stand.",
          "Select the Opal Rokakaka (Opal Roka) from your hotbar inventory.",
          "Click LMB to consume the fruit; your character will freeze in a 10-second stone petrification cutscene.",
          "Verify your new SPTW moveset in the ability menu and allocate your 150 skill points."
        ]
      },
      {
        "id": "tw-to-twau",
        "title": "How to Get TWAU: Diego Brando Transition",
        "content": "To get TWAU (The World: Alternative Universe): 1. Reach Level 50; 2. Summon The World; 3. Consume an Opal Rokakaka. Consuming an Opal Roka with base The World transforms the Stand into Diego Brando's Alternative Universe variant (TWAU). TWAU trades base The World's pure physical brawl for superior mid-range agility, revolving firearm shots, razor wire explosive traps, and a fast 3.5s Time Stop with rapid cooldown rotation.",
        "tips": [
          "TWAU excels at mid-range zoning and kiting, making it significantly stronger than base The World in open-world Gang Wars and territorial skirmishes."
        ]
      },
      {
        "id": "opal-roka",
        "title": "Finding and Consuming Opal Rokakaka (Opal Roka)",
        "content": "Opal Rokakaka (Opal Roka) is a mythical agricultural mutation fruit. It has a base 3.5% mutation chance when harvesting standard Rokakaka seeds planted in a greenhouse pot with High-Grade Mineral Fertilizer. It can also drop from Endgame Raid MVP chests (Passione Train or 77 Rings) on Nightmare difficulty, or purchased from the underground midnight dealer for $50,000 Dalas.",
        "warning": "Do not eat an Opal Roka below Level 50 or while holding an ineligible Stand (like Beach Boy or Cinderella); eating it on an ineligible Stand will reset your Stand without evolving!"
      },
      {
        "id": "stat-preservation",
        "title": "Retaining Skill Mastery & Sub-Abilities",
        "content": "Unlike standard Rokakakas which reset your Sub-Ability and player level, Stand Evolution preserves your Hamon or Vampire mastery completely intact. Your 150 allocated stat points remain assigned, allowing immediate competitive deployment in PvP Colosseum or high-tier raids.",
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
    "updatedDate": "2026-12-04",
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
        "content": "Choose Jonathan (raw overdrive burst), Caesar (bubbles & lenses), or Zeppeli (mobility & spin). Following UPDATE 1.5: Jonathan Hamon no longer applies Hamon ripple procs onto Stand M1 swings, and Zeppeli Hamon Stand hybrids receive Sendo Hamon Overdrive instead of Sendo Wave Kick (whereas pure Zeppeli fighters retain Wave Kick). Additionally, sub-abilities deal 50% damage if cast mid-Stand barrage.",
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
    "updatedDate": "2026-12-04",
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
        "content": "Vampires manage a Blood Reserve scaling up to 250 with Ability. In UPDATE 1.5 (Nov 29), Vampire regeneration and dash buffs were reduced/halved while using an active Stand, Vampiric Retaliation no longer breaks guard, and Vaporization Freezing Technique received updated visuals/audio alongside a 10% slower startup and the ability to execute low-HP opponents if knocked back during the freeze.",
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
    "title": "Stand Out Raids Guide: Nijimura House (25+), Passione Train (40+) & 77 Rings (45+)",
    "category": "Endgame & Raids",
    "description": "Master all 3 Raids in UPDATE 1.5: new Level 25+ Nijimura House Raid & Token Shop, Level 40+ buffed Passione Train Raid (+25% rewards), and 77 Rings Tarkus/DIO raid.",
    "readingTime": "8 min read",
    "updatedDate": "2026-12-04",
    "tableOfContents": [
      {
        "id": "raid-entry",
        "title": "Passione Train & 77 Rings Requirements"
      },
      {
        "id": "party-composition",
        "title": "Ideal Team Roles (Tank, DPS, Support)"
      },
      {
        "id": "boss-phases",
        "title": "Encounter Mechanics & Telegraph Dodgers"
      },
      {
        "id": "exclusive-drops",
        "title": "Bizarre Arrows, DIO's Diary & Stand Chips"
      },
      {
        "id": "wipe-prevention",
        "title": "Revive Stations & Squad Positioning"
      }
    ],
    "sections": [
      {
        "id": "raid-entry",
        "title": "All 3 Raids: Nijimura House (25+), Train (40+) & 77 Rings (45+)",
        "content": "TALK to Donatello near the Museum of Oahu park to queue Bizarre Adventure Raids. UPDATE 1.5 introduced the lower-level Nijimura House Raid (Recommended Level 25+), pushed the Passione Train Raid up from Level 25 to 40+ with +25% more EXP/Dalas and +20% NPC HP (+10% NPC damage excluding Pesci), added a visible raid timer for invaders, shortened Coco Jumbo defense with denser enemy waves, and fixed vault-interruption softlocks (benefiting both Train and 77 Rings).",
        "table": {
          "headers": [
            "Raid Name",
            "Rec. Level",
            "Boss Encounters",
            "Notable Shop & Drops"
          ],
          "rows": [
            [
              "Nijimura House Raid",
              "Level 25+",
              "Okuyasu (Exterior) & Keicho Nijimura (Attic)",
              "Part 4 Arrow (57 Tokens), Keicho's Bow & Earrings (100), Crazy Diamond Chip (200)"
            ],
            [
              "Passione Train Raid",
              "Level 40+ (was 25)",
              "Prosciutto (Grateful Dead) & Pesci",
              "+25% EXP/Dalas buff, Part 5 Arrow (40), Pesci's Jacket (25), King Crimson Chip (200)"
            ],
            [
              "77 Rings Raid",
              "Level 45+",
              "Tarkus & Dio Brando (Shrine)",
              "Pluck Sword parts, Tarkus's Helmet (+12% DR), Stone Mask (10 Tokens), Bizarre Arrow (80)"
            ]
          ]
        }
      },
      {
        "id": "party-composition",
        "title": "Ideal Team Roles (Tank, DPS, Support)",
        "content": "Attempting raids with 4 pure DPS characters frequently leads to wipes. The optimal team composition consists of: 1 Tank (Yellow Temperance with Living Armor or Notorious B.I.G), 2 Burst DPS (Star Platinum / The World for barrage pressure), and 1 Support (Cinderella for face healing and stat buffs, or Harvest for item retrieval).",
        "tips": [
          "Yellow Temperance tanks can absorb up to 65% of incoming boss damage while holding aggro in the center of the car."
        ]
      },
      {
        "id": "boss-phases",
        "title": "Encounter Mechanics & Telegraph Dodgers",
        "content": "Boss encounters feature 3 distinct phases. When Prosciutto casts Withering Mist, red visual rings appear on the floor. Players must immediately climb to the upper luggage racks or consume Ice Water buckets to lower their body temperature. In Phase 3, Pesci casts Beach Boy Hook from across the train, requiring players to hide behind metal bulkheads.",
        "steps": [
          "Phase 1 (100% - 70% HP): Focus Prosciutto while tank pulls Pesci away.",
          "Phase 2 (70% - 30% HP): Douse teammates with Ice Water to cleanse Withering Mist aging.",
          "Phase 3 (30% - 0% HP): Execute combined Time Stop and Barrage burst rotations to melt Pesci before he executes hooked allies."
        ]
      },
      {
        "id": "exclusive-drops",
        "title": "Bizarre Arrows, DIO's Diary & Stand Chips",
        "content": "Clearing raids on Nightmare difficulty provides guaranteed high-tier rewards. The conductor's vault drops Bizarre Arrows (4.4% Pinnacle summon item), DIO's Diary (required for Heaven ascension storylines), and Tier 4 Stand Storage Chips.",
        "warning": "Players who die and run out of team lives before the boss dies will receive only 20% of the final raid chest rewards. Stay alive and prioritize dodging over DPS."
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
    "title": "Stand Out Bosses Guide: World Spawn Timers, Movesets & Drops",
    "category": "Progression",
    "description": "Defeat every Boss in Stand Out (UPDATE 1.5): Wandering Trader boss (Merchant Set), Okuyasu & Keicho, Crazy Theorist (Mandom), Clash, Prosciutto, Tarkus & DIO.",
    "readingTime": "7 min read",
    "updatedDate": "2026-12-04",
    "tableOfContents": [
      {
        "id": "world-boss-timers",
        "title": "World Boss Spawn Timers & Locations"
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
        "title": "Boss Roster, Event Bosses & Quest Fights (UPDATE 1.5)",
        "content": "Beyond regular overworld spawns (Jotaro [Day, 800 HP, SP Chip] and DIO [Night, 1000 HP, Stone Mask / TW Chip]), UPDATE 1.5 added several notable Boss encounters and adjusted Universal Evasive—every NPC and Boss now uses the 50-second Universal Evasive to break long combos! Note that Josef Joseal's standalone Enemy/Boss card was retired on Trello as he now operates purely as an interactive NPC in Seal The Deal, while Bizarre Shark was officially renamed Clash.",
        "table": {
          "headers": [
            "Boss / Encounter",
            "Trigger / Location",
            "Recommended Lv",
            "Signature Drops / Purpose"
          ],
          "rows": [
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
              "Raid Tokens for Part 4 Arrow (57) & Keicho's Bow/Earrings (100)"
            ],
            [
              "Crazy Theorist (Mandom)",
              "The Honored One Quest Climax (Clock Tower)",
              "Level 40+",
              "Progression fight unlocking Docks dumpster -> Six Eyes & Tinfoil Hat"
            ],
            [
              "Sealsar Zeppeli & Clash",
              "Seal The Deal Side Quest / Deep Sea Combat-Escape",
              "Level 25+",
              "Clash (formerly Bizarre Shark) must be defeated with basic attacks offshore"
            ],
            [
              "Jotaro (800 HP) / DIO (1000 HP)",
              "Day / Night World Spawns",
              "Level 40+",
              "Jotaro Set / SP Chip · DIO Set / Stone Mask / TW Chip"
            ],
            [
              "Tarkus & Dio Brando",
              "77 Rings Raid Stages 3 & 5",
              "Level 45+",
              "Tarkus's Helmet (+12% DR), Pluck Sword parts & Bizarre Tokens"
            ],
            [
              "Prosciutto & Highway Star",
              "Passione Train Raid (40+) / HS Raid (35+)",
              "Level 35–40+",
              "Part 5 Tokens, Pesci's Jacket, HS Stand Chip & KC Chip (Headshot Bearing Toss ragdolls HS!)"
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
    "title": "Stand Out Combat Mechanics Guide: Perfect Block, Posture & Combos",
    "category": "Combat & Moves",
    "description": "Master UPDATE 1.5 combat mechanics in STAND OUT: Time Stop non-combo-start rework, Barrage finisher ragdoll, 50% sub-ability barrage scaling, Tandem hold-GB, 50s Universal Evasive & EX gain on hit.",
    "readingTime": "9 min read",
    "updatedDate": "2026-12-04",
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
          "Stat buffs and debuffs now suffer diminishing falloff when stacked—nerfing extreme Cinderella / Yellow Temperance resistance stacking."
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
        "title": "Dash Cooldown (1.2s) & M1 Combo Chains",
        "content": "Mobility and basic attacks received substantial overhauls in mid-November. Dash cooldown is now standardized at 1.20 seconds for all characters (reduced from ~1.7s previously), calculated the moment you initiate the dash. Stand M1 hitboxes are 5% wider and reach slightly behind the Stand to prevent close-range whiffs. The recovery endlag after the final M1 in a string is 0.85s on miss/block and 0.70s on hit, with every M1 link stunning the target 0.16s past the next blow.",
        "steps": [
          "M2 Recovery De-linked: You can now execute a heavy M2 attack immediately following an M1 combo without cooldown delay.",
          "Dash Cancelling: Initiating a normal dash near the conclusion of a light attack preserves the next punch in the string.",
          "Mobile Blocking Toggle: Mobile players can enable toggle blocking in settings, allowing single-tap guard and fluid camera swiping."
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
        "title": "Universal Evasive (50s Cooldown) & Damage-Taken EX Gain",
        "content": "In UPDATE 1.5 (November 29, 2026), Universal Evasive (default X key / D-Pad Left) received major pacing adjustments: taking damage now builds your EX gauge (so you cannot easily get 100-0 combo'd before earning 1 EX Bar), while EX gain from hitting enemies was tuned down slightly to compensate. Universal Evasive cooldown increased to 50 seconds globally—and NPCs/Bosses now actively use Universal Evasive too!",
        "steps": [
          "Keybind & Cost: Press X (D-Pad Left on Console) while in hitstun, ragdoll, or neutral to spend 1 EX Bar and knock attackers away.",
          "UPDATE 1.5 Cooldown: Standardized 50.0 seconds across open world, Ranked, and NPCs.",
          "EX Economy Rebalance: Getting comboed fills EX gradually toward your 1-Bar Evasive threshold, shifting neutral toward baiting and punishing opponent Evasive windows."
        ],
        "tips": [
          "Wait out an opponent's 50-second Evasive cooldown—and watch NPC bosses carefully so your heavy combo doesn't get burst mid-string!"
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
        "title": "Best Playstyle & Level 75 Stat Build (225 SP)"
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
        "title": "Best Playstyle & Level 75 Stat Build (225 SP)",
        "content": "Because Focus Fire, Landmine, Airstrike, and Atomic Strike all scale 100% with Ability—while your fragile 5–15 HP squads force you to stay alive manually—the optimal Level 75 (225 SP) allocation balances maximum Ability with durable Health.",
        "steps": [
          "Recommended Stats (225 SP): 100 Ability / 85 Health / 40 Damage (or 100 Ability / 100 Health / 25 Damage for Ranked 1v1 survival).",
          "Best Sub-Ability: Caesar Hamon — Bubble Launcher and Bubble Barrier lock melee rushers away from your body while your army pelts them from range. Avoid Vampire if you rely on long-range daylight zoning without Shadow Cloak.",
          "Key Accessories: Equip Jotaro's Set (+15 Ability, +10% DMG) or Mangaka Elite Set (+10 Ability) to push Ability past 115–120 for boosted Landmine and Airstrike bursts."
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
    "title": "77 Rings Raid Guide: Stages, Tarkus & DIO Boss Strategy",
    "category": "Endgame & Raids",
    "description": "Complete dungeon guide for the 77 Rings Bizarre Adventure raid in Roblox STAND OUT. Wave-by-wave walkthrough covering Donatello entry, graveyard undead waves, broken bridge parkour, hypothermia campfires, Tarkus & DIO boss strategies, and Raid Shop token rewards.",
    "readingTime": "11 min read",
    "updatedDate": "2026-11-22",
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
        "title": "Stage 5: Shrine of DIO Boss Battle"
      },
      {
        "id": "rewards-shop",
        "title": "77 Rings Drops, Token Shop & Leaderboard Chips"
      }
    ],
    "sections": [
      {
        "id": "entry-reqs",
        "title": "Raid Entry & Party Requirements",
        "content": "The 77 Rings Bizarre Adventure is an endgame dungeon challenge set in an ancient, brutal knights' training ground. Players enter the raid by speaking to Donatello in the Honolulu underground. While solo runs are viable for high-damage Pinnacle Stand builds, running in a coordinated party of 2 to 4 players is strongly recommended for consistent clears.",
        "steps": [
          "Location: Speak to Donatello in the Honolulu sewer catacombs.",
          "Recommended Level: Level 35 to 75 (max stat allocation recommended for survivability).",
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
          "After Tarkus falls, navigate the miniature escape labyrinth to emerge onto the upper frozen ridge."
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
        "title": "Stage 5: Shrine of DIO Boss Battle",
        "content": "The climax of the 77 Rings Raid pits your party against an empowered boss incarnation of DIO. DIO possesses enhanced Vampiric abilities, rapid teleportation dashes, Space Ripper Stingy Eyes eye lasers, and the ability to summon elite zombie knights.",
        "steps": [
          "Watch for Space Ripper Stingy Eyes: DIO raises both hands to his brow; dodge horizontally or parry.",
          "Clear Knight Summons: When DIO channels his summon at 66% and 33% HP, focus down the 3 minion knights immediately.",
          "Beware Contact Freeze: If DIO's hands glow cyan, do not engage in close M1 trades or your Stand will be frozen.",
          "Slay DIO to complete the raid: Defeating DIO triggers an instant 100% full heal and spawns the reward chest."
        ],
        "tips": [
          "Hamon users can nullify DIO's contact freeze using Sunlight Yellow Overdrive super armor.",
          "Time Stop stands can freeze DIO during his minion summoning phase to interrupt the cast."
        ]
      },
      {
        "id": "rewards-shop",
        "title": "77 Rings Drops, Token Shop & Leaderboard Chips",
        "content": "Completing the 77 Rings Raid rewards Raid Tokens, Dalas cash, EXP, and rolls for rare crafting materials including Pluck sword parts and Stone Masks. Tokens can be redeemed at the 77 Rings Shop NPC outside the entrance.",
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
    "title": "Stand Out 1v1 Ranked Mode Guide: ELO Rules, Combat & Rewards",
    "category": "Endgame & Raids",
    "description": "Competitive 1v1 Ranked Mode in UPDATE 1.5: ELO reset & region selector, fixed maps, 50s Universal Evasive, CTR rain cycle, Time Stop rework, and Dolly Dagger's Nov 30 Rework Pending status.",
    "readingTime": "8 min read",
    "updatedDate": "2026-12-04",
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
          "Reach max Level 75 and allocate all 225 stat points before entering Ranked, as raw HP and Power stats directly affect combo survival.",
          "Warm up parry timings in free-for-all public servers first to calibrate your 0.12s reaction window."
        ]
      },
      {
        "id": "competitive-rules",
        "title": "Competitive Rules & Arena Mechanics",
        "content": "Ranked Mode officially returned in UPDATE 1.5 (November 29, 2026) with wiped prior ELO, tuned ELO adjustments, new Region Selection before queuing, and fixed Ranked arena geometry. Inside the ring: health packs remain removed, Catch The Rainbow no longer enjoys permanent rain (cycles 30–60s dry -> 60s rain), Rolling Stones cannot one-tap execute, and Universal Evasive sits on a 50-second cooldown.",
        "steps": [
          "Region Selection & Adjusted ELO (Nov 29): All historical Ranked ELO was wiped on UPDATE 1.5 launch alongside adjusted gain tuning and preferred server region selection.",
          "CTR Ranked Rain Cycle: Every Ranked match begins dry for 30–60 seconds before transitioning into 60 seconds of active rain on a repeating loop (buffed 3-EX Ocarina is vital for Catch The Rainbow players).",
          "No Health Packs & Mode Safeguards: Rolling Stones cannot one-tap in Ranked/Gang Wars, and 5-second respawns retain persistent combat tags.",
          "UPDATE 1.5 Combat Rules: 50s Universal Evasive, EX gain when getting hit, Time Stop non-combo-start protection, and Barrage finisher ragdolls."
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
        "title": "1,850 ELO History & Dolly Dagger Rework Status (Nov 30)",
        "content": "Historically, reaching 1,850 ELO in Ranked Arena unlocked Dolly Dagger. However, following Ranked Mode's ELO wipe on November 29, Dolly Dagger's official Trello card was moved into 'Unfinished / In Testing / Reworking' on November 30, 2026 (introducing Phantasmagoria Burst on Steadier Than Hands). Check the live in-game Ranked rewards panel before grinding solely for a Dolly Dagger unlock chip while its rework finishes.",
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
        "content": "Following UPDATE 1.5's Time Stop non-combo-start protection and Barrage ragdoll finisher rework, projectile counterplay, sustained trades, and Evasive baits dominate high-ELO queues.",
        "steps": [
          "White Album (S+ Tier): Ice Armor's +10% DR / +15% dash / +20% guard + 1-EX Gently Weeps shuts down Emperor, Six Pistols, and knife zoners cold.",
          "King Crimson & SPTW (Z / S+ Tier): Time Erase evades traps while SPTW adapts with bearing confirms and 50% sub-ability barrage trades.",
          "Six Pistols (A+ Tier): A Little Salami (1 EX) + Crossfire rings curve ricochets behind opponent guards with 105-stud final kick lock-on.",
          "Catch The Rainbow (A+ Adjusted): Must survive 30–60s dry phases and pop the buffed 3-EX Ocarina after dagger M1 nerfs.",
          "Silver Chariot (S Tier Dec 2): Armor-off 2-EX Chariot Barrage & 1-EX Rapier Uppercut give sharp frame traps off guard breaks."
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
    "updatedDate": "2026-12-04",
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
        "content": "Usagi's Bandit Problem outside McKinley High (defeat 5 bandits) now properly grants turn-in rewards after UPDATE 1.5 (with code IMSORRYBANDITS granting 1 Bizarre Arrow compensation). Elsewhere in town, tackle Bricky's Number One beside Big Chop's Garden (15 Rokakas -> Angelo's Eye + Lucky/Bizarre Arrows), Distressed Designer's Affordable Bamboozle behind Rohan's Villa (villa sketchbook stealth -> +5 Mysterious Arrows + First Clear Part 4 Arrow!), and Lazy Landscaper's Seal The Deal at The Shore (defeat 3 seals, Sealsar Zeppeli, ride Josef Joseal offshore & beat Clash with basic attacks -> $5,000 + Joseal Badge)."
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
    "updatedDate": "2026-11-23",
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
              "Usagi's Backpack & Pants"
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
              "Rokaka Seed"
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
              "Four Iced Teas",
              "10:00",
              "None",
              "Seaside Drink Stand",
              "Lucky Arrow"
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
        "content": "Bounty rewards roll from specific loot pools upon completion. Standard contracts award 1,500 to 3,500 Dalas and 1x Mysterious Arrow. Elite bounties (like D'Arby's Rematch) offer rare Stand Storage Chips and the complete D'Arby Outfit Set (+10% permanent Dalas boost)."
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
          "Ensure your character is at least Level 60-75 before attempting secret Stand evolutions."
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
          "Bring the survey papers to Daniel J. D'Arby in the Royal Palm Casino cellar.",
          "Craft 1 Bizarre Arrow at a Master Workbench (9 Mysterious Arrows or 3 Lucky Arrows + Shard).",
          "Deliver the Bizarre Arrow to Major Tom to receive the permanent Jojosapiens Stand Chip."
        ]
      },
      {
        "id": "sptw-evolution",
        "title": "Star Platinum: The World (SPTW)",
        "content": "Star Platinum: The World is the premier direct combat evolution in the game. To evolve your base Star Platinum into SPTW, your character must reach Level 75 with maxed 100 Ability points. Consuming an Opal Rokakaka while holding Star Platinum triggers the evolution sequence.",
        "steps": [
          "Obtain Star Platinum from Mysterious Arrows (~0.50%) or Part 3 Focus Arrows (5.0%).",
          "Level up your character to Level 75 (max level cap) and allocate at least 100 points into Ability.",
          "Acquire an Opal Rokakaka via gardening mutation (3.0% base) or 77 Rings raid drop.",
          "Equip Star Platinum, consume the Opal Rokakaka, and confirm the evolution prompt."
        ]
      },
      {
        "id": "twau-swap",
        "title": "The World: Alternative Universe (TWAU)",
        "content": "The World: Alternative Universe is an alternate universe variant armed with revolvers, wire tripmines, and compact Time Stop. Using an Opal Rokakaka on a Level 75 The World provides a documented 10% swap chance to morph the Stand into TWAU.",
        "steps": [
          "Reach Level 75 with The World equipped.",
          "Obtain an Opal Rokakaka.",
          "Consume the Opal Roka. If the 10% swap triggers, The World transforms permanently into TWAU.",
          "If the swap fails, the Opal Roka functions as a safe stat clean without petrification."
        ]
      },
      {
        "id": "exclusive-ranked",
        "title": "Ranked & Supporter Stands (Dolly Dagger & HP Prime)",
        "content": "Two Stands hold the Exclusive tier: Dolly Dagger (unlock at 1,850 ELO in Ranked Mode Beta) and Heaven's Door Prime (unlock via 8,000 Catalog sales/supporters at Rank 7 or Top 3 weekly resets on Raid, Bounty Hunters, Raid Champions, or Fortune leaderboards). As of November 23, players who have already unlocked Heaven's Door Prime can re-obtain it from regular arrows."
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
        "title": "Key Merchants & Ability Trainers",
        "content": "Notable NPCs, Trainers, and UPDATE 1.5 Quest Givers across the map (note: Josef Joseal's standalone Enemy/Boss card was archived as he now appears exclusively during the Seal The Deal NPC quest sequence):",
        "table": {
          "headers": [
            "NPC Name",
            "Role / Quest",
            "Zone / Location",
            "Condition / Reward"
          ],
          "rows": [
            [
              "Meryl Mei Qi & D'Arby",
              "Storyline & Stand Chip Vault",
              "Downtown / Royal Palm Casino",
              "Smartphone (Z) & Stand Storage"
            ],
            [
              "Donatello",
              "Raid Queue NPC",
              "Park near Museum of Oahu",
              "Nijimura House (25+), Train (40+), 77 Rings (45+)"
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
        "content": "Speak with Donatello in the park near the Museum of Oahu to launch any Raid (Nijimura House 25+, Highway Star 35+, Passione Train 40+, or 77 Rings 45+). Each Raid carries its own dedicated Token Shop vendor featuring exclusive Arrows, Accessories, and Pinnacle Stand Chips."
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
        "title": "World Bosses & Special Drop Pools",
        "content": "World Bosses spawn on fixed timers across Honolulu. Defeating them grants massive server-wide bounties and exclusive gear:",
        "table": {
          "headers": [
            "Boss Name",
            "Spawn Timer",
            "Health (HP)",
            "Location",
            "Exclusive Drops"
          ],
          "rows": [
            [
              "Rohan Kishibe",
              "30 Minutes",
              "350 HP",
              "Rohan's Villa Study",
              "Heaven's Door Hat / G-Pen"
            ],
            [
              "Ningbo (200 Balloons)",
              "45 Minutes",
              "280 HP",
              "Shopping Promenade",
              "Ningbo's Hat & Pants"
            ],
            [
              "Charming Man",
              "45 Minutes",
              "225 HP",
              "Harbor Pier 4",
              "Charming Man's Outfit"
            ],
            [
              "Hubert (The World)",
              "60 Minutes",
              "550 HP",
              "Construction Top",
              "1x Lucky Arrow / The World Chip"
            ],
            [
              "DIO Phantom",
              "90 Minutes",
              "1,200 HP",
              "Ancient Shrine Crypt",
              "Stone Mask / DIO's Set"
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
    "title": "Stand Out World Events Guide: Wandering Trader, Money Transport & Weather",
    "category": "Progression",
    "description": "Complete World Events guide for UPDATE 1.5: Docks Wandering Trader trades & boss drops, Money Transport ($10k + 6 Arrow Parts), Turkey Tendency wrap-up, Meteors, and Thunderstorms.",
    "readingTime": "9 min read",
    "updatedDate": "2026-12-04",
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
        "title": "Wandering Trader (Docks) & Money Transport SWAT Van",
        "content": "UPDATE 1.5 replaced static event downtime with the Docks Wandering Trader while Money Transport continues patrolling city roads. Hitting the Money Transport SWAT van detonates it, ejects 4 Cop NPCs, and drops 6 Arrow Parts plus 10,000 Coins. Meanwhile, the Wandering Trader spawns near The Docks carrying a randomized item pool—exchange 10 Mysterious, Lucky, or Bizarre Arrows of the same type for a random reward, or wait a few minutes for 'I WANNA TALK TO THE MANAGER' to trigger his Stand-user Boss fight for the Merchant Set (Hat, Pants, Jacket).",
        "warning": "Combat-tagged players fleeing into open ocean trigger Clash (formerly Bizarre Shark), who leaps from the water if it smells blood."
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
    "title": "Stand Out Eliminations & Parties Guide: Squad Combat & Bounty XP",
    "category": "Combat & Moves",
    "description": "Master squad dynamics and player eliminations in STAND OUT. Group EXP sharing, party buffs, bounty hunting, and PvP combat rewards.",
    "readingTime": "9 min read",
    "updatedDate": "2026-11-23",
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
        "title": "Player Eliminations & Bounty Points",
        "content": "Registering player eliminations in open PvP zones or the 1v1 Ranked Arena grants Bounty Points. High bounty players appear on the public board with red name tags; hunting them down awards up to $10,000 Dalas per takedown.",
        "warning": "Killing passive civilian players repeatedly flags you as a Notorious Outlaw, allowing anyone to attack you without reputation loss."
      },
      {
        "id": "synergies",
        "title": "Ideal Squad Compositions",
        "content": "For 77 Rings raids and gang wars, the optimal party composition consists of: 1 Main Tank / Disrupter (The Hustle or White Snake), 1 Time Stop Burst DPS (Star Platinum or The World), 1 Long-Range Zoner (November Rain or Emperor), and 1 Support Healer (Crazy Diamond or Cinderella)."
      }
    ]
  },
  {
    "slug": "customizer",
    "title": "Stand Out Customizer & Builder Guide: Outfits, Colors & Pose Styles",
    "category": "Starter",
    "description": "How to customize your Stand and avatar in STAND OUT. Color palettes, Alt 1-3 skins, customizer tools, and builder perks.",
    "readingTime": "8 min read",
    "updatedDate": "2026-11-23",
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
        "content": "Unlike standard Roblox avatar customization, accessories in STAND OUT (like DIO's Jacket or Blackmore's Mask) attach directly over your character model and confer active gameplay stat buffs alongside their visual design."
      },
      {
        "id": "pose-animations",
        "title": "Custom Summon Poses & Taunts",
        "content": "Pressing B triggers your character's equipped Stand Summon Pose. You can unlock dynamic poses (such as Jotaro's Point, DIO's Wryyy, and Jodio's Finger Rain) through catalog rank achievements or story milestone badges."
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
        "content": "Remember that UPDATE 1.5 enabled NPCs to trigger the 50-second Universal Evasive—do not burn your entire cooldown burst blindly when Okuyasu or Keicho still have Evasive ready. Lure Okuyasu smoothly onto the front lawn where his Erasure leaps have room to dodge, then watch visual flash warnings in the cramped attic when Keicho fires Tank shells and Helicopter missiles.",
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
        "content": "Follow this quick checklist to capture every UPDATE 1.5 & December 1–3 upgrade immediately:",
        "steps": [
          "Redeem all 3 live Codes (Z key Phone -> Gifts): IMSORRYBANDITS (1 Bizarre Arrow), 300KMEMBERS! (1 Bizarre, 1 Lucky, 3,000 Dalas, 30m 2x Dalas & 2x EXP), and COOLPATCHBRO (10 Mysterious Arrows).",
          "Clear 'Affordable Bamboozle' (behind Rohan's Villa) for +8 First Clear Mysterious Arrows + 1 free Part 4 Focus Arrow, and 'Number One' (Bricky) for Angelo's Eye + Lucky & Bizarre Arrows.",
          "Wait for a Thunderstorm to complete 'The Honored One' near Bobby for Six Eyes + Crumpled Tinfoil Hat (and craft Doom Repeller), and clear 'Seal The Deal' at The Shore for Joseal Badge.",
          "Farm Nijimura House Raid (25+) tokens for Part 4 Focus Arrows, or spend Tarkus's Helmet (+12% DR buff!) in 77 Rings Raid (45+)."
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
