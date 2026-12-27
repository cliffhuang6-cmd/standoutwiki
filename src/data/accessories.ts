import type { Accessory } from '../types';

export const accessories: Accessory[] = [
  {
    "slug": "blackmore-s-jacket",
    "name": "Blackmore's Jacket",
    "bonuses": {
      "health": 4,
      "damage": 2,
      "ability": 2
    },
    "setBonus": {
      "setName": "Blackmore Set",
      "requiredPieces": [
        "Blackmore's Jacket",
        "Blackmore's Pants"
      ],
      "effect": "+10% Stand water damage & +5% Soaked duration on you."
    },
    "dropsFrom": "Not published",
    "image": "/images/accessories/blackmore-s-jacket.webp"
  },
  {
    "slug": "blackmore-s-mask",
    "name": "Blackmore's Mask",
    "bonuses": {
      "special": "Archived on Trello (Dec 9, 2026) — No active bonuses"
    },
    "setBonus": null,
    "dropsFrom": "Archived / Removed from active Trello Rewards (Dec 9, 2026)",
    "image": "/images/accessories/blackmore-s-mask.webp"
  },
  {
    "slug": "blackmore-s-pants",
    "name": "Blackmore's Pants",
    "bonuses": {
      "health": 1,
      "damage": 2,
      "ability": 1
    },
    "setBonus": {
      "setName": "Blackmore Set",
      "requiredPieces": [
        "Blackmore's Jacket",
        "Blackmore's Pants"
      ],
      "effect": "+10% Stand water damage & +5% Soaked duration on you."
    },
    "dropsFrom": "Not published",
    "image": "/images/accessories/blackmore-s-pants.webp"
  },
  {
    "slug": "bobby-jean-s-hat",
    "name": "Bobby Jean's Hat",
    "bonuses": {
      "damage": 2,
      "ability": 2,
      "special": "+15% Bullet Damage"
    },
    "setBonus": null,
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/bobby-jean-s-hat.webp"
  },
  {
    "slug": "charming-man-s-jacket",
    "name": "Charming Man's Jacket",
    "bonuses": {
      "health": 3,
      "damage": 2,
      "ability": 2
    },
    "setBonus": {
      "setName": "Charming Man Set",
      "requiredPieces": [
        "Charming Man's Jacket",
        "Charming Man's Pants"
      ],
      "effect": "Parry window +8%, Blade damage +10%, Ability attack speed +2%."
    },
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/charming-man-s-jacket.webp"
  },
  {
    "slug": "charming-man-s-pants",
    "name": "Charming Man's Pants",
    "bonuses": {
      "health": 4,
      "damage": 2,
      "ability": 2
    },
    "setBonus": {
      "setName": "Charming Man Set",
      "requiredPieces": [
        "Charming Man's Jacket",
        "Charming Man's Pants"
      ],
      "effect": "Parry window +8%, Blade damage +10%, Ability attack speed +2%."
    },
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/charming-man-s-pants.webp"
  },
  {
    "slug": "cloak",
    "name": "Cloak",
    "bonuses": {
      "special": "No stat line. Protects vampires from sunlight until enemies deal a quarter of your health, and it cannot be knocked off for 20 seconds after you put it back on"
    },
    "setBonus": null,
    "dropsFrom": "the 77 Rings raid",
    "image": "/images/accessories/cloak.webp"
  },
  {
    "slug": "coat-of-a-dedicated-bodyguard",
    "name": "Coat of a Dedicated Bodyguard",
    "bonuses": {
      "health": 5,
      "damage": 10,
      "special": "+10 Strength · +5% Guard · -5% Walk speed · +5% Damage resistance"
    },
    "setBonus": null,
    "dropsFrom": "Yo-Yo, What the hell, Ma?! (Exclusive to the fifth clear)",
    "image": "/images/accessories/coat-of-a-dedicated-bodyguard.webp"
  },
  {
    "slug": "d-arby-s-jacket",
    "name": "D'Arby's Jacket",
    "bonuses": {
      "health": 3,
      "damage": 2,
      "ability": 3
    },
    "setBonus": {
      "setName": "D'Arby Set",
      "requiredPieces": [
        "D'Arby's Jacket",
        "D'Arby's Pants"
      ],
      "effect": "+5% Money earned & Purchase discount +5%."
    },
    "dropsFrom": "Obtained from D'arby's Rematch",
    "image": "/images/accessories/d-arby-s-jacket.webp"
  },
  {
    "slug": "d-arby-s-pants",
    "name": "D'Arby's Pants",
    "bonuses": {
      "health": 3,
      "damage": 1,
      "ability": 2
    },
    "setBonus": {
      "setName": "D'Arby Set",
      "requiredPieces": [
        "D'Arby's Jacket",
        "D'Arby's Pants"
      ],
      "effect": "+5% Money earned & Purchase discount +5%."
    },
    "dropsFrom": "Obtained from D'arby's Rematch",
    "image": "/images/accessories/d-arby-s-pants.webp"
  },
  {
    "slug": "dio-s-jacket",
    "name": "DIO's Jacket",
    "bonuses": {
      "health": 3,
      "damage": 7,
      "ability": 10
    },
    "setBonus": {
      "setName": "DIO's World Set",
      "requiredPieces": [
        "DIO's Jacket",
        "DIO's Pants"
      ],
      "effect": "+13 Ability, +2 seconds on full Time Stop duration & +25% Vampire Regen."
    },
    "dropsFrom": "Drops from DIO",
    "image": "/images/accessories/dio-s-jacket.webp"
  },
  {
    "slug": "dio-s-pants",
    "name": "DIO's Pants",
    "bonuses": {
      "health": 3,
      "damage": 3,
      "ability": 10
    },
    "setBonus": {
      "setName": "DIO's World Set",
      "requiredPieces": [
        "DIO's Jacket",
        "DIO's Pants"
      ],
      "effect": "+13 Ability, +2 seconds on full Time Stop duration & +25% Vampire Regen."
    },
    "dropsFrom": "Drops from DIO",
    "image": "/images/accessories/dio-s-pants.webp"
  },
  {
    "slug": "dragona-s-jacket",
    "name": "Dragona's Jacket",
    "bonuses": {
      "health": 4,
      "damage": 3,
      "ability": 2
    },
    "setBonus": {
      "setName": "Dragona Set",
      "requiredPieces": [
        "Dragona's Jacket",
        "Dragona's Pants"
      ],
      "effect": "Colony cooldown reduction +10% & Experience gain +5%."
    },
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/dragona-s-jacket.webp"
  },
  {
    "slug": "dragona-s-pants",
    "name": "Dragona's Pants",
    "bonuses": {
      "health": 2,
      "damage": 2,
      "ability": 1
    },
    "setBonus": {
      "setName": "Dragona Set",
      "requiredPieces": [
        "Dragona's Jacket",
        "Dragona's Pants"
      ],
      "effect": "Colony cooldown reduction +10% & Experience gain +5%."
    },
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/dragona-s-pants.webp"
  },
  {
    "slug": "enrico-s-jacket",
    "name": "Enrico's Jacket",
    "bonuses": {
      "health": 7,
      "damage": 10,
      "ability": 6
    },
    "setBonus": {
      "setName": "Pucci's Disciple Set",
      "requiredPieces": [
        "Enrico's Jacket",
        "Enrico's Pants"
      ],
      "effect": "+15% Walkspeed & sprint agility."
    },
    "dropsFrom": "Not published",
    "image": "/images/accessories/enrico-s-jacket.webp"
  },
  {
    "slug": "enrico-s-pants",
    "name": "Enrico's Pants",
    "bonuses": {
      "health": 6,
      "damage": 10,
      "ability": 6
    },
    "setBonus": {
      "setName": "Pucci's Disciple Set",
      "requiredPieces": [
        "Enrico's Jacket",
        "Enrico's Pants"
      ],
      "effect": "+15% Walkspeed & sprint agility."
    },
    "dropsFrom": "Not published",
    "image": "/images/accessories/enrico-s-pants.webp"
  },
  {
    "slug": "fsa-hat",
    "name": "FSA Hat",
    "bonuses": {
      "health": 2,
      "special": "+10% Growth Speed"
    },
    "setBonus": null,
    "dropsFrom": "Food Safety Agency",
    "image": "/images/accessories/fsa-hat.webp"
  },
  {
    "slug": "hand-of-fate",
    "name": "Hand Of Fate",
    "bonuses": {
      "health": 3,
      "damage": 7,
      "ability": 3,
      "special": "+7 Strength · Time Skip Reach +25% · Fate's Spared (Rolling Stones picks you half as often) · Stone Haste +15% (faster Rolling Stones CDs) · Fate's Fury (after 10 hits taken, deal more damage for 10s)"
    },
    "setBonus": null,
    "dropsFrom": "The Statue of Sorrow (if Rolling Stones lured)",
    "image": "/images/accessories/hand-of-fate.webp"
  },
  {
    "slug": "hawaii-warrior-s-jacket",
    "name": "Hawaii Warrior's Jacket",
    "bonuses": {
      "health": 1,
      "damage": 4,
      "ability": 1,
      "special": "Guard +2% · Perfect block fury +10% (deal more damage for 5s after a perfect block)"
    },
    "setBonus": null,
    "dropsFrom": "Drops from Bubble Practice",
    "image": "/images/accessories/hawaii-warrior-s-jacket.webp"
  },
  {
    "slug": "heaven-s-door-hat",
    "name": "Heaven's Door Hat",
    "bonuses": {
      "health": 4,
      "ability": 5,
      "special": "+2 Strength · +3% Guard"
    },
    "setBonus": null,
    "dropsFrom": "Obtained by reaching INKED in the Catalog tab",
    "image": "/images/accessories/heaven-s-door-hat.webp"
  },
  {
    "slug": "howler-s-jacket",
    "name": "Howler's Jacket",
    "bonuses": {
      "health": 5,
      "damage": 3,
      "ability": 3
    },
    "setBonus": {
      "setName": "Howler Set",
      "requiredPieces": [
        "Howler's Jacket",
        "Howler's Pants"
      ],
      "effect": "Fog damage +10%."
    },
    "dropsFrom": "Obtainable from HOWLER Crates",
    "image": "/images/accessories/howler-s-jacket.webp"
  },
  {
    "slug": "howler-s-pants",
    "name": "Howler's Pants",
    "bonuses": {
      "health": 4,
      "damage": 3,
      "ability": 2
    },
    "setBonus": {
      "setName": "Howler Set",
      "requiredPieces": [
        "Howler's Jacket",
        "Howler's Pants"
      ],
      "effect": "Fog damage +10%."
    },
    "dropsFrom": "Obtainable from HOWLER Crates",
    "image": "/images/accessories/howler-s-pants.webp"
  },
  {
    "slug": "jodio-s-earrings",
    "name": "Jodio's Earrings",
    "bonuses": {
      "health": 3,
      "ability": 3,
      "special": "Water projectile damage +5% (your water projectiles deal more damage)"
    },
    "setBonus": null,
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/jodio-s-earrings.webp"
  },
  {
    "slug": "jodio-s-jacket",
    "name": "Jodio's Jacket",
    "bonuses": {
      "health": 7,
      "ability": 3
    },
    "setBonus": null,
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/jodio-s-jacket.webp"
  },
  {
    "slug": "jodio-s-pants",
    "name": "Jodio's Pants",
    "bonuses": {
      "health": 6,
      "ability": 2
    },
    "setBonus": null,
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/jodio-s-pants.webp"
  },
  {
    "slug": "jotaro-s-jacket",
    "name": "Jotaro's Jacket",
    "bonuses": {
      "health": 3,
      "damage": 10,
      "ability": 3
    },
    "setBonus": {
      "setName": "Stardust Crusader Set",
      "requiredPieces": [
        "Jotaro's Jacket",
        "Jotaro's Pants"
      ],
      "effect": "+10 Ability, +10% Rage Finish damage, +15% EX Gain & +1 second Time Stop duration."
    },
    "dropsFrom": "Drops from Jotaro",
    "image": "/images/accessories/jotaro-s-jacket.webp"
  },
  {
    "slug": "jotaro-s-pants",
    "name": "Jotaro's Pants",
    "bonuses": {
      "health": 3,
      "damage": 10,
      "ability": 3
    },
    "setBonus": {
      "setName": "Stardust Crusader Set",
      "requiredPieces": [
        "Jotaro's Jacket",
        "Jotaro's Pants"
      ],
      "effect": "+10 Ability, +10% Rage Finish damage, +15% EX Gain & +1 second Time Stop duration."
    },
    "dropsFrom": "Drops from Jotaro",
    "image": "/images/accessories/jotaro-s-pants.webp"
  },
  {
    "slug": "key-west-s-jacket",
    "name": "Key West's Jacket",
    "bonuses": {
      "health": 4,
      "damage": 2,
      "ability": 3
    },
    "setBonus": null,
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/key-west-s-jacket.webp"
  },
  {
    "slug": "key-west-s-pants",
    "name": "Key West's Pants",
    "bonuses": {
      "health": 3,
      "damage": 4,
      "ability": 2
    },
    "setBonus": null,
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/key-west-s-pants.webp"
  },
  {
    "slug": "laem-chabang-s-holster",
    "name": "Laem Chabang's Holster",
    "bonuses": {
      "ability": 6,
      "special": "+5% Bullet Damage"
    },
    "setBonus": null,
    "dropsFrom": "Drops from Ocean Crates and Sand (Metal Detecting)",
    "image": "/images/accessories/laem-chabang-s-holster.webp"
  },
  {
    "slug": "laem-chabang-s-jacket",
    "name": "Laem Chabang's Jacket",
    "bonuses": {
      "health": 4,
      "damage": 1,
      "ability": 4
    },
    "setBonus": {
      "setName": "Laem Chabang Set",
      "requiredPieces": [
        "Laem Chabang's Jacket",
        "Laem Chabang's Pants"
      ],
      "effect": "Projectile speed +10%."
    },
    "dropsFrom": "Drops from Ocean Crates and Sand (Metal Detecting)",
    "image": "/images/accessories/laem-chabang-s-jacket.webp"
  },
  {
    "slug": "laem-chabang-s-pants",
    "name": "Laem Chabang's Pants",
    "bonuses": {
      "health": 2,
      "damage": 2,
      "ability": 2
    },
    "setBonus": {
      "setName": "Laem Chabang Set",
      "requiredPieces": [
        "Laem Chabang's Jacket",
        "Laem Chabang's Pants"
      ],
      "effect": "Projectile speed +10%."
    },
    "dropsFrom": "Drops from Ocean Crates and Sand (Metal Detecting)",
    "image": "/images/accessories/laem-chabang-s-pants.webp"
  },
  {
    "slug": "meryl-mei-qi-s-jacket",
    "name": "Meryl Mei Qi's Jacket",
    "bonuses": {
      "health": 2,
      "damage": 1
    },
    "setBonus": {
      "setName": "Meryl Mei Qi Set",
      "requiredPieces": [
        "Meryl Mei Qi's Jacket",
        "Meryl Mei Qi's Pants"
      ],
      "effect": "Gang job reputation +10%."
    },
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/meryl-mei-qi-s-jacket.webp"
  },
  {
    "slug": "meryl-mei-qi-s-necklace",
    "name": "Meryl Mei Qi's Necklace",
    "bonuses": {
      "ability": 3
    },
    "setBonus": null,
    "dropsFrom": "Drops from Crash Course",
    "image": "/images/accessories/meryl-mei-qi-s-necklace.webp"
  },
  {
    "slug": "meryl-mei-qi-s-pants",
    "name": "Meryl Mei Qi's Pants",
    "bonuses": {
      "health": 1,
      "damage": 3
    },
    "setBonus": {
      "setName": "Meryl Mei Qi Set",
      "requiredPieces": [
        "Meryl Mei Qi's Jacket",
        "Meryl Mei Qi's Pants"
      ],
      "effect": "Gang job reputation +10%."
    },
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/meryl-mei-qi-s-pants.webp"
  },
  {
    "slug": "meryl-mei-qi-s-shoulder-bows",
    "name": "Meryl Mei Qi's Shoulder Bows",
    "bonuses": {
      "health": 4
    },
    "setBonus": null,
    "dropsFrom": "Drops from Crash Course",
    "image": "/images/accessories/meryl-mei-qi-s-shoulder-bows.webp"
  },
  {
    "slug": "ningbo-s-hat",
    "name": "Ningbo's Hat",
    "bonuses": {
      "health": 5,
      "damage": 1,
      "special": "+5% Fire Resistance"
    },
    "setBonus": null,
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/ningbo-s-hat.webp"
  },
  {
    "slug": "ningbo-s-jacket",
    "name": "Ningbo's Jacket",
    "bonuses": {
      "health": 3,
      "damage": 6,
      "ability": 1
    },
    "setBonus": {
      "setName": "Ningbo Set",
      "requiredPieces": [
        "Ningbo's Jacket",
        "Ningbo's Pants"
      ],
      "effect": "+15% Fire resistance & +10% Damage Resistance."
    },
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/ningbo-s-jacket.webp"
  },
  {
    "slug": "ningbo-s-pants",
    "name": "Ningbo's Pants",
    "bonuses": {
      "health": 3,
      "damage": 3,
      "ability": 1
    },
    "setBonus": {
      "setName": "Ningbo Set",
      "requiredPieces": [
        "Ningbo's Jacket",
        "Ningbo's Pants"
      ],
      "effect": "+15% Fire resistance & +10% Damage Resistance."
    },
    "dropsFrom": "Not published",
    "image": "/images/accessories/ningbo-s-pants.webp"
  },
  {
    "slug": "paco-s-hat",
    "name": "Paco's Hat",
    "bonuses": {
      "health": 2,
      "damage": 2,
      "special": "+2 Strength · Parry damage +10% (deal more damage for 2s after a perfect block)"
    },
    "setBonus": null,
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/paco-s-hat.webp"
  },
  {
    "slug": "paco-s-jacket",
    "name": "Paco's Jacket",
    "bonuses": {
      "health": 6,
      "damage": 4
    },
    "setBonus": {
      "setName": "Paco Set",
      "requiredPieces": [
        "Paco's Jacket",
        "Paco's Pants"
      ],
      "effect": "EX gain +5%, Parry window +25%, Fist damage +8%, Hustle drain reduction +5%."
    },
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/paco-s-jacket.webp"
  },
  {
    "slug": "paco-s-pants",
    "name": "Paco's Pants",
    "bonuses": {
      "health": 3,
      "damage": 4,
      "ability": 1
    },
    "setBonus": {
      "setName": "Paco Set",
      "requiredPieces": [
        "Paco's Jacket",
        "Paco's Pants"
      ],
      "effect": "EX gain +5%, Parry window +25%, Fist damage +8%, Hustle drain reduction +5%."
    },
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/paco-s-pants.webp"
  },
  {
    "slug": "pesci-s-jacket",
    "name": "Pesci's Jacket",
    "bonuses": {
      "health": 8,
      "damage": 8,
      "ability": 6,
      "special": "+10% Water Stand Damage"
    },
    "setBonus": null,
    "dropsFrom": "Train Raid or Train Shop",
    "image": "/images/accessories/pesci-s-jacket.webp"
  },
  {
    "slug": "record-keeper-s-monocle",
    "name": "Record Keeper's Monocle",
    "bonuses": {
      "health": 1,
      "ability": 13,
      "special": "Jodio (-5 Strength, +15% Trail Speed) · Big Chop (-2 Abil, -2 Strength, +9 HP, +15% Trail Speed) · Lettuce Trader (+7 Abil, -5 Strength, +6 HP, +25% Trail Speed) · Meryl Mei Qi (+5 Abil, +5 Strength, +3 HP, +15% Trail Speed). All 4 carry Keeper's Instinct (crouch to see last 20s footsteps; stand out of combat for +25% first-hit DMG within 2s)"
    },
    "setBonus": null,
    "dropsFrom": "Museum Errands",
    "image": "/images/accessories/record-keeper-s-monocle.webp"
  },
  {
    "slug": "ripple-training-mask",
    "name": "Ripple Training Mask",
    "bonuses": {
      "ability": 3,
      "special": "+5% Ripple breathing"
    },
    "setBonus": null,
    "dropsFrom": "Bought from Lisa Lisa",
    "image": "/images/accessories/ripple-training-mask.webp"
  },
  {
    "slug": "rohan-s-earrings",
    "name": "Rohan's Earrings",
    "bonuses": {
      "health": 2,
      "ability": 3,
      "special": "+1 Strength · +3% Recovery"
    },
    "setBonus": null,
    "dropsFrom": "Obtained by reaching ROUGH SKETCH in the Catalog tab",
    "image": "/images/accessories/rohan-s-earrings.webp"
  },
  {
    "slug": "rohan-s-g-pen",
    "name": "Rohan's G-Pen",
    "bonuses": {
      "ability": 5,
      "special": "+3 Strength · +3% Money Earned"
    },
    "setBonus": null,
    "dropsFrom": "Obtained by reaching STORYBOARD in the Catalog tab",
    "image": "/images/accessories/rohan-s-g-pen.webp"
  },
  {
    "slug": "rohan-s-jacket",
    "name": "Rohan's Jacket",
    "bonuses": {
      "health": 8,
      "damage": 8,
      "ability": 12,
      "special": "+8 Strength · +8% Recovery"
    },
    "setBonus": {
      "setName": "Mangaka Elite Set",
      "requiredPieces": [
        "Rohan's Jacket",
        "Rohan's Pants"
      ],
      "effect": "+10 Ability, +12% Recovery, +5% Money earned & Daga Kotowaru +10%."
    },
    "dropsFrom": "Obtained by reaching BESTSELLER in the Catalog tab",
    "image": "/images/accessories/rohan-s-jacket.webp"
  },
  {
    "slug": "rohan-s-pants",
    "name": "Rohan's Pants",
    "bonuses": {
      "health": 6,
      "damage": 6,
      "ability": 8,
      "special": "+6 Strength · +5% Walkspeed"
    },
    "setBonus": {
      "setName": "Mangaka Elite Set",
      "requiredPieces": [
        "Rohan's Jacket",
        "Rohan's Pants"
      ],
      "effect": "+10 Ability, +12% Recovery, +5% Money earned & Daga Kotowaru +10%."
    },
    "dropsFrom": "Obtained by reaching SERIALIZED in the Catalog tab",
    "image": "/images/accessories/rohan-s-pants.webp"
  },
  {
    "slug": "shigechi-s-jacket",
    "name": "Shigechi's Jacket",
    "bonuses": {
      "special": "No bonuses"
    },
    "setBonus": {
      "setName": "Harvest Greed Set",
      "requiredPieces": [
        "Shigechi's Jacket",
        "Shigechi's Pants"
      ],
      "effect": "+10% Money and loot yield."
    },
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/shigechi-s-jacket.webp"
  },
  {
    "slug": "shigechi-s-pants",
    "name": "Shigechi's Pants",
    "bonuses": {
      "special": "No bonuses"
    },
    "setBonus": {
      "setName": "Harvest Greed Set",
      "requiredPieces": [
        "Shigechi's Jacket",
        "Shigechi's Pants"
      ],
      "effect": "+10% Money and loot yield."
    },
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/shigechi-s-pants.webp"
  },
  {
    "slug": "slave-of-fate",
    "name": "Slave Of Fate",
    "bonuses": {
      "health": 5,
      "damage": 3,
      "ability": 5,
      "special": "+3 Strength · Fate's Chosen (Rolling Stones targets you more often and chases faster) · Crimson's Mark +20% (10s vulnerability vs King Crimson after Time Skip/Erase/Epitaph) · Fate's Guard +10% (every 10 hits taken grants DR for 20s; refreshed per 10 hits)"
    },
    "setBonus": null,
    "dropsFrom": "The Statue of Sorrow (if caught by Rolling Stones)",
    "image": "/images/accessories/slave-of-fate.webp"
  },
  {
    "slug": "stand-out-badge",
    "name": "STAND OUT Badge",
    "bonuses": {
      "health": 1,
      "ability": 1,
      "special": "+1 Strength"
    },
    "setBonus": null,
    "dropsFrom": "Given to players who finished the storyline, or who joined in the first 24 hours and finished the tutorial",
    "image": "/images/accessories/stand-out-badge.webp"
  },
  {
    "slug": "swat-backpack",
    "name": "SWAT Backpack",
    "bonuses": {
      "health": 6
    },
    "setBonus": null,
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/swat-backpack.webp"
  },
  {
    "slug": "swat-jacket",
    "name": "SWAT Jacket",
    "bonuses": {
      "health": 5,
      "damage": 2
    },
    "setBonus": {
      "setName": "SWAT Tactical Set",
      "requiredPieces": [
        "SWAT Jacket",
        "SWAT Pants"
      ],
      "effect": "+5% Flat Damage Resistance from all incoming strikes."
    },
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/swat-jacket.webp"
  },
  {
    "slug": "swat-pants",
    "name": "SWAT Pants",
    "bonuses": {
      "health": 3,
      "damage": 2
    },
    "setBonus": {
      "setName": "SWAT Tactical Set",
      "requiredPieces": [
        "SWAT Jacket",
        "SWAT Pants"
      ],
      "effect": "+5% Flat Damage Resistance from all incoming strikes."
    },
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/swat-pants.webp"
  },
  {
    "slug": "tarkus-s-helmet",
    "name": "Tarkus's Helmet",
    "bonuses": {
      "health": 3,
      "special": "+1 Strength · -10% Walk Speed · +12% Damage Resistance (UPDATE 1.5 Buff)"
    },
    "setBonus": null,
    "dropsFrom": "the 77 Rings raid",
    "image": "/images/accessories/tarkus-s-helmet.webp"
  },
  {
    "slug": "this-coat-is-on-fire",
    "name": "This Coat is on Fire",
    "bonuses": {
      "health": 5,
      "special": "+10 Strength · +10% Fire Resistance"
    },
    "setBonus": null,
    "dropsFrom": "Clean Business",
    "image": "/images/accessories/this-coat-is-on-fire.webp"
  },
  {
    "slug": "trader-s-sticky-hat",
    "name": "Trader's Sticky Hat",
    "bonuses": {
      "ability": 6,
      "special": "+3 Strength · +10% Crouch Speed · +20% Search Party luck · Yo-Yo Ma's favourite"
    },
    "setBonus": null,
    "dropsFrom": "Yo-Yo, What the hell, Ma?! (Exclusive to the first clear)",
    "image": "/images/accessories/trader-s-sticky-hat.webp"
  },
  {
    "slug": "treasure-of-the-lettuce-dealer",
    "name": "Treasure of the Lettuce Dealer",
    "bonuses": {
      "health": -5,
      "ability": -6,
      "special": "-15 Strength · -5% Walk speed · +15% Crop sale price · +5% Seed discount · Marked (increases appearance frequency in Eliminations)"
    },
    "setBonus": null,
    "dropsFrom": "Yo-Yo, What the hell, Ma?! (Exclusive to the tenth clear)",
    "image": "/images/accessories/treasure-of-the-lettuce-dealer.webp"
  },
  {
    "slug": "usagi-s-backpack",
    "name": "Usagi's Backpack",
    "bonuses": {
      "health": 2,
      "ability": 3
    },
    "setBonus": null,
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/usagi-s-backpack.webp"
  },
  {
    "slug": "usagi-s-pants",
    "name": "Usagi's Pants",
    "bonuses": {
      "damage": 2,
      "ability": 4
    },
    "setBonus": null,
    "dropsFrom": "Drops from Bounties",
    "image": "/images/accessories/usagi-s-pants.webp"
  },
  {
    "slug": "angelo-s-eye",
    "name": "Angelo's Eye",
    "bonuses": {
      "ability": 10,
      "damage": 5,
      "special": "+3% Damage resistance · Angelo's Mark (Heavy hits mark 1 enemy +1 stack; every 10th skill projectile adds 1 stack [1s per-target CD, 10s duration]; 5 active stacks petrify a random arm/leg and clear stacks; Gun Stands deal +5% damage to marked targets instead)"
    },
    "setBonus": null,
    "dropsFrom": "Side Quest: Number One (Bricky — Volcano / Big Chop's Garden)",
    "image": "/images/accessories/angelo-s-eye.webp"
  },
  {
    "slug": "crumpled-tinfoil-hat",
    "name": "Crumpled Tinfoil Hat",
    "bonuses": {
      "health": 1,
      "damage": 1,
      "ability": 1,
      "special": "Core crafting ingredient required to forge the Doom Repeller accessory at a Workbench"
    },
    "setBonus": null,
    "dropsFrom": "Side Quest: The Honored One (Homeless Magician)",
    "image": "/images/accessories/crumpled-tinfoil-hat.webp"
  },
  {
    "slug": "doom-repeller",
    "name": "Doom Repeller",
    "bonuses": {
      "damage": 4,
      "ability": 6,
      "special": "Aware (improves Ghost Research & shortens Lyin' Eyes timer; touching Rolling Stones kills & crumbles it) · Repel (every 40s weakens incoming debuff) · Uninterested (cannot dance under hypnosis)"
    },
    "setBonus": null,
    "dropsFrom": "Crafted at Workbench (10 Steel Ingot + 5 Arrow Part + 1 Poop + 1 Rokaka + 1 Crumpled Tinfoil Hat)",
    "image": "/images/accessories/doom-repeller.webp"
  },
  {
    "slug": "joseal-badge",
    "name": "Joseal Badge",
    "bonuses": {
      "health": -5,
      "ability": 8,
      "special": "Sand-Seeker (greet a living beach seal for +15% metal detector rare weight for 5m) · Marked (2x more likely to be selected as an elimination target)"
    },
    "setBonus": null,
    "dropsFrom": "Side Quest: Seal The Deal (Lazy Landscaper / Josef Joseal)",
    "image": "/images/accessories/joseal-badge.webp"
  },
  {
    "slug": "keicho-s-bow",
    "name": "Keicho's Bow",
    "bonuses": {
      "ability": 4,
      "special": "+10% Projectile Speed · +15% Grounded Pilot Speed"
    },
    "setBonus": null,
    "dropsFrom": "Nijimura House Raid (25+) / Nijimura House Shop (100 Tokens)",
    "image": "/images/accessories/keicho-s-bow.webp"
  },
  {
    "slug": "keicho-s-earrings",
    "name": "Keicho's Earrings",
    "bonuses": {
      "ability": 2,
      "special": "+5% Explosion Damage · +5% Bullet Damage"
    },
    "setBonus": null,
    "dropsFrom": "Nijimura House Raid (25+) / Nijimura House Shop (100 Tokens)",
    "image": "/images/accessories/keicho-s-earrings.webp"
  },
  {
    "slug": "merchant-hat",
    "name": "Merchant Hat",
    "bonuses": {
      "health": 2,
      "ability": 5,
      "special": "Trader's Eye (80 studs base rarity item aura; +80 studs per Merchant piece)"
    },
    "setBonus": {
      "setName": "Merchant Set",
      "requiredPieces": [
        "Merchant Hat",
        "Merchant Pants",
        "Merchant Jacket"
      ],
      "effect": "Trader's Eye: Spot dropped items by their rarity glow color starting at 80 studs; each equipped Merchant piece adds +80 studs (up to 240 studs with all 3 pieces)."
    },
    "dropsFrom": "Wandering Trader World Event Boss ('I WANNA TALK TO THE MANAGER')",
    "image": "/images/accessories/merchant-hat.webp"
  },
  {
    "slug": "merchant-pants",
    "name": "Merchant Pants",
    "bonuses": {
      "health": 4,
      "damage": 3,
      "ability": 2,
      "special": "Trader's Eye (+80 studs rarity item aura)"
    },
    "setBonus": {
      "setName": "Merchant Set",
      "requiredPieces": [
        "Merchant Hat",
        "Merchant Pants",
        "Merchant Jacket"
      ],
      "effect": "Trader's Eye: Spot dropped items by their rarity glow color starting at 80 studs; each equipped Merchant piece adds +80 studs (up to 240 studs with all 3 pieces)."
    },
    "dropsFrom": "Wandering Trader World Event Boss ('I WANNA TALK TO THE MANAGER')",
    "image": "/images/accessories/merchant-pants.webp"
  },
  {
    "slug": "merchant-jacket",
    "name": "Merchant Jacket",
    "bonuses": {
      "health": 6,
      "damage": 4,
      "ability": 2,
      "special": "Trader's Eye (+80 studs rarity item aura)"
    },
    "setBonus": {
      "setName": "Merchant Set",
      "requiredPieces": [
        "Merchant Hat",
        "Merchant Pants",
        "Merchant Jacket"
      ],
      "effect": "Trader's Eye: Spot dropped items by their rarity glow color starting at 80 studs; each equipped Merchant piece adds +80 studs (up to 240 studs with all 3 pieces)."
    },
    "dropsFrom": "Wandering Trader World Event Boss ('I WANNA TALK TO THE MANAGER')",
    "image": "/images/accessories/merchant-jacket.webp"
  },
  {
    "slug": "six-eyes",
    "name": "Six Eyes",
    "bonuses": {
      "health": 6,
      "ability": 6,
      "special": "Limitless Style (pose above opponent for damage buff; grounded pose extends dashes 10s, 30s CD) · +6 Cursed Energy"
    },
    "setBonus": null,
    "dropsFrom": "Side Quest: The Honored One (Homeless Magician / Crazy Theorist)",
    "image": "/images/accessories/six-eyes.webp"
  },
  {
    "slug": "weather-report-s-jacket",
    "name": "Weather Report's Jacket",
    "bonuses": {
      "health": 10,
      "damage": 5,
      "ability": 15,
      "special": "Elemental damage +5% (fire, ice, water, thunder, acid & poison with any Stand)"
    },
    "setBonus": {
      "setName": "Weather Report Set",
      "requiredPieces": [
        "Weather Report's Jacket",
        "Weather Report's Pants"
      ],
      "effect": "Reduces Heavy Weather EX cost from 4 EX Bars to 3 EX Bars (+10% total Elemental Damage across both pieces)."
    },
    "dropsFrom": "Weather Report World Boss (damage-scaled drop)",
    "image": "/images/accessories/weather-report-s-jacket.webp"
  },
  {
    "slug": "weather-report-s-pants",
    "name": "Weather Report's Pants",
    "bonuses": {
      "health": 5,
      "damage": 5,
      "ability": 10,
      "special": "Elemental damage +5% (fire, ice, water, thunder, acid & poison with any Stand)"
    },
    "setBonus": {
      "setName": "Weather Report Set",
      "requiredPieces": [
        "Weather Report's Jacket",
        "Weather Report's Pants"
      ],
      "effect": "Reduces Heavy Weather EX cost from 4 EX Bars to 3 EX Bars (+10% total Elemental Damage across both pieces)."
    },
    "dropsFrom": "Weather Report World Boss (damage-scaled drop)",
    "image": "/images/accessories/weather-report-s-pants.webp"
  },
  {
    "slug": "dio-brando-s-jacket-part-1",
    "name": "Dio Brando's Jacket (Part 1)",
    "bonuses": {
      "health": 3,
      "damage": 7,
      "ability": 10,
      "special": "Blood gain +5% (eligible hits and Blood Drain)"
    },
    "setBonus": {
      "setName": "Dio Brando (Part 1) Set",
      "requiredPieces": [
        "Dio Brando's Jacket (Part 1)",
        "Dio Brando's Pants (Part 1)"
      ],
      "effect": "+13 Ability, Blood Bank +15."
    },
    "dropsFrom": "77 Rings Raid (45+) & Dio's Castle Raid (65+)",
    "image": "/images/accessories/dio-brando-s-jacket-part-1.webp"
  },
  {
    "slug": "dio-brando-s-pants-part-1",
    "name": "Dio Brando's Pants (Part 1)",
    "bonuses": {
      "health": 3,
      "damage": 3,
      "ability": 10,
      "special": "Blood gain +5% (eligible hits and Blood Drain)"
    },
    "setBonus": {
      "setName": "Dio Brando (Part 1) Set",
      "requiredPieces": [
        "Dio Brando's Jacket (Part 1)",
        "Dio Brando's Pants (Part 1)"
      ],
      "effect": "+13 Ability, Blood Bank +15."
    },
    "dropsFrom": "77 Rings Raid (45+) & Dio's Castle Raid (65+)",
    "image": "/images/accessories/dio-brando-s-pants-part-1.webp"
  },
  {
    "slug": "dio-s-diary",
    "name": "DIO's Diary",
    "bonuses": {
      "health": 2,
      "damage": 2,
      "ability": 5,
      "special": "Menacing Pose +15%: Posing fills EX bar faster and wraps your torso in a menacing aura."
    },
    "setBonus": null,
    "dropsFrom": "77 Rings Raid (45+)",
    "image": "/images/accessories/dio-s-diary.webp"
  },
  {
    "slug": "bruford-s-armor",
    "name": "Bruford's Armor",
    "bonuses": {
      "health": 7,
      "damage": 10,
      "ability": 3,
      "special": "Blade damage +5% (slashing hits from swords, spears & other blades)"
    },
    "setBonus": {
      "setName": "Bruford Set",
      "requiredPieces": [
        "Bruford's Armor",
        "Bruford's Leggings"
      ],
      "effect": "Pluck M1 speed +15%."
    },
    "dropsFrom": "Dio's Castle Raid (65+)",
    "image": "/images/accessories/bruford-s-armor.webp"
  },
  {
    "slug": "bruford-s-leggings",
    "name": "Bruford's Leggings",
    "bonuses": {
      "health": 7,
      "damage": 7,
      "ability": 3,
      "special": "Blade damage +5% (slashing hits from swords, spears & other blades)"
    },
    "setBonus": {
      "setName": "Bruford Set",
      "requiredPieces": [
        "Bruford's Armor",
        "Bruford's Leggings"
      ],
      "effect": "Pluck M1 speed +15%."
    },
    "dropsFrom": "Dio's Castle Raid (65+)",
    "image": "/images/accessories/bruford-s-leggings.webp"
  },
  {
    "slug": "bruford-s-diadem",
    "name": "Bruford's Diadem",
    "bonuses": {
      "health": -2,
      "damage": 3,
      "ability": 10,
      "special": "Champion Swimmer +25% (swim faster)"
    },
    "setBonus": null,
    "dropsFrom": "Dio's Castle Raid (65+)",
    "image": "/images/accessories/bruford-s-diadem.webp"
  },
  {
    "slug": "eijkman-s-armor",
    "name": "Eijkman's Armor",
    "bonuses": {
      "health": 12,
      "damage": 3,
      "ability": 8,
      "special": "Blade damage +3% · Thunder-Borne Forge +23% (reduces thunder & lightning damage taken)"
    },
    "setBonus": null,
    "dropsFrom": "Dio's Castle Raid (65+)",
    "image": "/images/accessories/eijkman-s-armor.webp"
  },
  {
    "slug": "eijkman-s-leggings",
    "name": "Eijkman's Leggings",
    "bonuses": {
      "health": 6,
      "damage": 4,
      "ability": 3,
      "special": "Blade damage +3% · Absorbing Leggings +37% (thunder/lightning hits can sink into boots: 68% damage taken, 40% slower, 20% less damage taken for 5s)"
    },
    "setBonus": null,
    "dropsFrom": "Dio's Castle Raid (65+)",
    "image": "/images/accessories/eijkman-s-leggings.webp"
  },
  {
    "slug": "doobie-s-hat",
    "name": "Doobie's Hat",
    "bonuses": {
      "health": 4,
      "damage": 2,
      "ability": 6,
      "special": "Blood gain +5% (eligible hits and Blood Drain)"
    },
    "setBonus": null,
    "dropsFrom": "Dio's Castle Raid (65+)",
    "image": "/images/accessories/doobie-s-hat.webp"
  },
  {
    "slug": "doobie-scarf",
    "name": "Doobie Scarf",
    "bonuses": {
      "health": 8,
      "damage": 1,
      "ability": 6,
      "special": "Cold resistance +10%"
    },
    "setBonus": null,
    "dropsFrom": "Dio's Castle Raid (65+)",
    "image": "/images/accessories/doobie-scarf.webp"
  },
  {
    "slug": "doobie-s-jacket",
    "name": "Doobie's Jacket",
    "bonuses": {
      "health": 6,
      "damage": 8,
      "ability": 4,
      "special": "Knockback resistance +5%"
    },
    "setBonus": {
      "setName": "Doobie Set",
      "requiredPieces": [
        "Doobie's Jacket",
        "Doobie's Pants"
      ],
      "effect": "Snake Bite (Full Doobie set effect)."
    },
    "dropsFrom": "Dio's Castle Raid (65+)",
    "image": "/images/accessories/doobie-s-jacket.webp"
  },
  {
    "slug": "doobie-s-pants",
    "name": "Doobie's Pants",
    "bonuses": {
      "health": 6,
      "damage": 5,
      "ability": 4,
      "special": "Status effect duration reduction +5%"
    },
    "setBonus": {
      "setName": "Doobie Set",
      "requiredPieces": [
        "Doobie's Jacket",
        "Doobie's Pants"
      ],
      "effect": "Snake Bite (Full Doobie set effect)."
    },
    "dropsFrom": "Dio's Castle Raid (65+)",
    "image": "/images/accessories/doobie-s-pants.webp"
  },
  {
    "slug": "sinful-hat",
    "name": "Sinful Hat",
    "bonuses": {
      "health": 3,
      "damage": 5,
      "ability": 5
    },
    "setBonus": null,
    "dropsFrom": "Dio's Castle Raid (65+)",
    "image": "/images/accessories/sinful-hat.webp"
  },
  {
    "slug": "flashlight",
    "name": "Flashlight",
    "bonuses": {
      "special": "Clip-on light that illuminates dark zones (such as Dio's Castle); knocked loose when enemies deal 25% of max HP."
    },
    "setBonus": null,
    "dropsFrom": "UPDATE 2 Utility Accessory (exact drop/vendor source: Not officially published on Trello)",
    "image": "/images/accessories/flashlight.webp"
  },
  {
    "slug": "mysterious-doctor-gear",
    "name": "Mysterious Doctor Gear",
    "bonuses": {
      "health": 14,
      "damage": -3,
      "ability": 4,
      "special": "Bond to Save The Others: +50% incoming healing penalty (less self-healing) · +20% outgoing healing to teammates"
    },
    "setBonus": null,
    "dropsFrom": "Tropical Underworld (Tropic Underworld 50+) Raid",
    "image": "/images/accessories/mysterious-doctor-gear.webp"
  },
  {
    "slug": "ungalo-hat",
    "name": "Ungalo Hat",
    "bonuses": {
      "special": "No flat stat bonuses (UPDATE 2 accessory piece)"
    },
    "setBonus": null,
    "dropsFrom": "UPDATE 2 Content (exact drop source: Not officially published on Trello)",
    "image": "/images/accessories/ungalo-hat.webp"
  },
  {
    "slug": "ungalo-shirt",
    "name": "Ungalo Shirt",
    "bonuses": {
      "damage": 5,
      "special": "Knockback resistance +5% · Status effect duration reduction +3%"
    },
    "setBonus": {
      "setName": "Ungalo Set",
      "requiredPieces": [
        "Ungalo Shirt",
        "Ungalo Pants"
      ],
      "effect": "Status effect avoid chance +3%."
    },
    "dropsFrom": "UPDATE 2 Content (exact drop source: Not officially published on Trello)",
    "image": "/images/accessories/ungalo-shirt.webp"
  },
  {
    "slug": "ungalo-pants",
    "name": "Ungalo Pants",
    "bonuses": {
      "ability": 5,
      "special": "Walk speed +5% · Jump boost +5%"
    },
    "setBonus": {
      "setName": "Ungalo Set",
      "requiredPieces": [
        "Ungalo Shirt",
        "Ungalo Pants"
      ],
      "effect": "Status effect avoid chance +3%."
    },
    "dropsFrom": "UPDATE 2 Content (exact drop source: Not officially published on Trello)",
    "image": "/images/accessories/ungalo-pants.webp"
  },
  {
    "slug": "johngalli-a-shirt",
    "name": "Johngalli A Shirt",
    "bonuses": {
      "health": 4,
      "damage": 9,
      "ability": 8,
      "special": "+9 Strength · Bullet damage +5% (excludes knives, other projectiles & melee)"
    },
    "setBonus": {
      "setName": "Johngalli A Set",
      "requiredPieces": [
        "Johngalli A Shirt",
        "Johngalli A Pants"
      ],
      "effect": "Stand pilot range +20%."
    },
    "dropsFrom": "Eliminations Mode",
    "image": "/images/accessories/johngalli-a-shirt.webp"
  },
  {
    "slug": "johngalli-a-pants",
    "name": "Johngalli A Pants",
    "bonuses": {
      "health": 2,
      "damage": 9,
      "ability": 6,
      "special": "+9 Strength · Bullet resistance +8% · Bullet damage +5%"
    },
    "setBonus": {
      "setName": "Johngalli A Set",
      "requiredPieces": [
        "Johngalli A Shirt",
        "Johngalli A Pants"
      ],
      "effect": "Stand pilot range +20%."
    },
    "dropsFrom": "Eliminations Mode",
    "image": "/images/accessories/johngalli-a-pants.webp"
  },
  {
    "slug": "metallica-hat",
    "name": "Metallica Hat",
    "bonuses": {
      "damage": 4,
      "ability": 3,
      "special": "Colony Stand damage +10% (Bad Company, Smooth Operators, Harvest)"
    },
    "setBonus": null,
    "dropsFrom": "Player Eliminations Mode (UPDATE 2)",
    "image": "/images/accessories/metallica-hat.webp"
  },
  {
    "slug": "metallica-jacket",
    "name": "Metallica Jacket",
    "bonuses": {
      "health": 4,
      "damage": 8,
      "ability": 5
    },
    "setBonus": {
      "setName": "Risotto / Metallica Set",
      "requiredPieces": [
        "Metallica Jacket",
        "Metallica Pants"
      ],
      "effect": "Bleed damage +15%, Hunter's pay +10%, Invader's token +1 token."
    },
    "dropsFrom": "Player Eliminations Mode (UPDATE 2)",
    "image": "/images/accessories/metallica-jacket.webp"
  },
  {
    "slug": "metallica-pants",
    "name": "Metallica Pants",
    "bonuses": {
      "health": 2,
      "damage": 8,
      "ability": 3
    },
    "setBonus": {
      "setName": "Risotto / Metallica Set",
      "requiredPieces": [
        "Metallica Jacket",
        "Metallica Pants"
      ],
      "effect": "Bleed damage +15%, Hunter's pay +10%, Invader's token +1 token."
    },
    "dropsFrom": "Player Eliminations Mode (UPDATE 2)",
    "image": "/images/accessories/metallica-pants.webp"
  },
  {
    "slug": "sailor-hat",
    "name": "Sailor Hat",
    "bonuses": {
      "health": 3,
      "ability": 5
    },
    "setBonus": {
      "setName": "Sailor Set",
      "requiredPieces": [
        "Sailor Hat",
        "Sailor Scarf"
      ],
      "effect": "Water attack damage +7%, Soaked duration +15%."
    },
    "dropsFrom": "Beach Seal Petting (1% drop chance; 1 pet per player)",
    "image": "/images/accessories/sailor-hat.webp"
  },
  {
    "slug": "sailor-scarf",
    "name": "Sailor Scarf",
    "bonuses": {
      "health": 3,
      "ability": 5
    },
    "setBonus": {
      "setName": "Sailor Set",
      "requiredPieces": [
        "Sailor Hat",
        "Sailor Scarf"
      ],
      "effect": "Water attack damage +7%, Soaked duration +15%."
    },
    "dropsFrom": "Beach Seal Petting (1% drop chance; 1 pet per player)",
    "image": "/images/accessories/sailor-scarf.webp"
  },
  {
    "slug": "ghiaccio-s-glasses",
    "name": "Ghiaccio's Glasses",
    "bonuses": {
      "health": 4,
      "ability": 3,
      "special": "Fire resistance +5% (hits, burns & environmental fire) · Chilled buildup +15%"
    },
    "setBonus": null,
    "dropsFrom": "Passione Train Raid (40+) & Train Shop",
    "image": "/images/accessories/ghiaccio-s-glasses.webp"
  },
  {
    "slug": "prosciutto-s-necklace",
    "name": "Prosciutto's Necklace",
    "bonuses": {
      "damage": 5,
      "ability": 8,
      "special": "EX gain +5% (attacks, damage taken, posing & skill rewards; excludes refunds) · Aging mist radius +10%"
    },
    "setBonus": null,
    "dropsFrom": "Passione Train Raid (40+) — Prosciutto Boss",
    "image": "/images/accessories/prosciutto-s-necklace.webp"
  },
  {
    "slug": "okuyasu-s-money-sign",
    "name": "Okuyasu's Money Sign",
    "bonuses": {
      "health": 2,
      "ability": 3,
      "special": "Money earned +2% (rewards & beach finds; excludes crop sales, purchases, refunds & transfers)"
    },
    "setBonus": null,
    "dropsFrom": "Nijimura House Raid (25+)",
    "image": "/images/accessories/okuyasu-s-money-sign.webp"
  },
  {
    "slug": "joseph-s-hat",
    "name": "Joseph's Hat",
    "bonuses": {
      "ability": 5,
      "special": "Hamon charge rate +8% (while breathing) · Sling reach +20% (Hermit's Sling out of combat)"
    },
    "setBonus": null,
    "dropsFrom": "Bounty: Iced Tea Run (UPDATE 2)",
    "image": "/images/accessories/joseph-s-hat.webp"
  },
  {
    "slug": "magnus-lighter",
    "name": "Magnus Lighter",
    "bonuses": {
      "damage": -4,
      "ability": 6,
      "special": "Burn damage +6% · Drowsiness buildup +10% · Withered buildup +10%"
    },
    "setBonus": null,
    "dropsFrom": "Side Quest: Clean Business (Sketchy Man, post-explosion) & Merchant Manager bounty",
    "image": "/images/accessories/magnus-lighter.webp"
  },
  {
    "slug": "pet-treats",
    "name": "Pet Treats",
    "bonuses": {
      "health": 2,
      "damage": 4,
      "ability": 7,
      "special": "Animal Stand damage +10% (Stands originally used by animals)"
    },
    "setBonus": null,
    "dropsFrom": "Bounty: Trust Me on This One (Hey Ya, UPDATE 2)",
    "image": "/images/accessories/pet-treats.webp"
  },
  {
    "slug": "back-ointment",
    "name": "Back Ointment",
    "bonuses": {
      "special": "Listed in UPDATE 2 Changelog ('Trust Me on This One' Hey Ya bounty reward); no Trello card published yet — exact stats Not officially published (check in-game Archive)."
    },
    "setBonus": null,
    "dropsFrom": "Bounty: Trust Me on This One (Hey Ya, UPDATE 2)"
  },
  {
    "slug": "saint-s-head",
    "name": "Saint's Head",
    "bonuses": {
      "special": "Main-Game: Ticket to Ride: Prevent the extra impact of a wall splat once every 60 seconds | SBR Merged: Ticket to Ride: Glance off a tree/rock without falling"
    },
    "setBonus": {
      "setName": "Saint's Corpse (All 13)",
      "requiredPieces": [
        "All 13 Saint's Corpse accessories"
      ],
      "effect": "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
    },
    "dropsFrom": "Lucy Steel (2 Corpse Parts each in SBR hub) or low chance from winning Steel Block Run",
    "image": "/images/accessories/saint-s-head.webp"
  },
  {
    "slug": "saint-s-heart",
    "name": "Saint's Heart",
    "bonuses": {
      "special": "Main-Game: Second Heart: Once per life, refill your guard temporarily when an ordinary hit empties it | SBR Merged: Second Heart: Exhausting a sprint refills your stamina, once every 90 seconds"
    },
    "setBonus": {
      "setName": "Saint's Corpse (All 13)",
      "requiredPieces": [
        "All 13 Saint's Corpse accessories"
      ],
      "effect": "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
    },
    "dropsFrom": "Lucy Steel (2 Corpse Parts each in SBR hub) or low chance from winning Steel Block Run",
    "image": "/images/accessories/saint-s-heart.webp"
  },
  {
    "slug": "saint-s-left-arm",
    "name": "Saint's Left Arm",
    "bonuses": {
      "special": "Main-Game: Hold Fast: Your M1s to someone’s back slows them by 25% for 2 seconds, so they can’t run from you | SBR Merged: Golden Rotation: Reverse a drift once without losing charge"
    },
    "setBonus": {
      "setName": "Saint's Corpse (All 13)",
      "requiredPieces": [
        "All 13 Saint's Corpse accessories"
      ],
      "effect": "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
    },
    "dropsFrom": "Lucy Steel (2 Corpse Parts each in SBR hub) or low chance from winning Steel Block Run",
    "image": "/images/accessories/saint-s-left-arm.webp"
  },
  {
    "slug": "saint-s-left-ear",
    "name": "Saint's Left Ear",
    "bonuses": {
      "special": "Main-Game: Ear to the Ground: See rivals who walk/run within 600 studs on your phone’s map | SBR Merged: Ear to the Ground: See rivals on the move within 2,000 studs on your Course Map"
    },
    "setBonus": {
      "setName": "Saint's Corpse (All 13)",
      "requiredPieces": [
        "All 13 Saint's Corpse accessories"
      ],
      "effect": "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
    },
    "dropsFrom": "Lucy Steel (2 Corpse Parts each in SBR hub) or low chance from winning Steel Block Run",
    "image": "/images/accessories/saint-s-left-ear.webp"
  },
  {
    "slug": "saint-s-left-eye",
    "name": "Saint's Left Eye",
    "bonuses": {
      "special": "Main-Game: Read the Rival: See the guard meters above the two nearest, visible enemies within 80 studs | SBR Merged: Read the Rival: Read the stamina of the two closest, visible rivals within 120 studs"
    },
    "setBonus": {
      "setName": "Saint's Corpse (All 13)",
      "requiredPieces": [
        "All 13 Saint's Corpse accessories"
      ],
      "effect": "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
    },
    "dropsFrom": "Lucy Steel (2 Corpse Parts each in SBR hub) or low chance from winning Steel Block Run",
    "image": "/images/accessories/saint-s-left-eye.webp"
  },
  {
    "slug": "saint-s-left-leg",
    "name": "Saint's Left Leg",
    "bonuses": {
      "special": "Main-Game: Approaching You: Sprint 15% faster towards an enemy in sight within 60 studs whose back is turned to you | SBR Merged: Walk on Water: Sprint onto water and walk on it for 12 seconds"
    },
    "setBonus": {
      "setName": "Saint's Corpse (All 13)",
      "requiredPieces": [
        "All 13 Saint's Corpse accessories"
      ],
      "effect": "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
    },
    "dropsFrom": "Lucy Steel (2 Corpse Parts each in SBR hub) or low chance from winning Steel Block Run",
    "image": "/images/accessories/saint-s-left-leg.webp"
  },
  {
    "slug": "saint-s-pelvis",
    "name": "Saint's Pelvis",
    "bonuses": {
      "special": "Main-Game: Perfect Balance: Take no damage from a hard landing and stay on your feet, once every 30 seconds | SBR Merged: Perfect Balance: Steer during slides and take no damage from a fall, once every 30 seconds"
    },
    "setBonus": {
      "setName": "Saint's Corpse (All 13)",
      "requiredPieces": [
        "All 13 Saint's Corpse accessories"
      ],
      "effect": "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
    },
    "dropsFrom": "Lucy Steel (2 Corpse Parts each in SBR hub) or low chance from winning Steel Block Run",
    "image": "/images/accessories/saint-s-pelvis.webp"
  },
  {
    "slug": "saint-s-ribcage",
    "name": "Saint's Ribcage",
    "bonuses": {
      "special": "Main-Game: Sacred Guard: Stop three shots to your back per life, spending one charge per volley of torso hits | SBR Merged: Sacred Guard: Stop three body shots from behind per stage"
    },
    "setBonus": {
      "setName": "Saint's Corpse (All 13)",
      "requiredPieces": [
        "All 13 Saint's Corpse accessories"
      ],
      "effect": "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
    },
    "dropsFrom": "Lucy Steel (2 Corpse Parts each in SBR hub) or low chance from winning Steel Block Run",
    "image": "/images/accessories/saint-s-ribcage.webp"
  },
  {
    "slug": "saint-s-right-arm",
    "name": "Saint's Right Arm",
    "bonuses": {
      "special": "Main-Game: Haymaker: Your M2 sends people flying 50% further | SBR Merged: Echo: Sprint to repeat a rival’s orange or purple boost"
    },
    "setBonus": {
      "setName": "Saint's Corpse (All 13)",
      "requiredPieces": [
        "All 13 Saint's Corpse accessories"
      ],
      "effect": "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
    },
    "dropsFrom": "Lucy Steel (2 Corpse Parts each in SBR hub) or low chance from winning Steel Block Run",
    "image": "/images/accessories/saint-s-right-arm.webp"
  },
  {
    "slug": "saint-s-right-ear",
    "name": "Saint's Right Ear",
    "bonuses": {
      "special": "Main-Game: I Heard That: Whoever hurts you glows red through walls and on your map for 8 seconds | SBR Merged: I Heard That: The last two to hurt or shoot at you glow red through walls and on your map"
    },
    "setBonus": {
      "setName": "Saint's Corpse (All 13)",
      "requiredPieces": [
        "All 13 Saint's Corpse accessories"
      ],
      "effect": "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
    },
    "dropsFrom": "Lucy Steel (2 Corpse Parts each in SBR hub) or low chance from winning Steel Block Run",
    "image": "/images/accessories/saint-s-right-ear.webp"
  },
  {
    "slug": "saint-s-right-eye",
    "name": "Saint's Right Eye",
    "bonuses": {
      "special": "Main-Game: Nowhere to Hide: See the nearest three rivals within 150 studs glow through walls | SBR Merged: Nowhere to Hide: See the nearest three rivals within 600 studs glow through walls"
    },
    "setBonus": {
      "setName": "Saint's Corpse (All 13)",
      "requiredPieces": [
        "All 13 Saint's Corpse accessories"
      ],
      "effect": "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
    },
    "dropsFrom": "Lucy Steel (2 Corpse Parts each in SBR hub) or low chance from winning Steel Block Run",
    "image": "/images/accessories/saint-s-right-eye.webp"
  },
  {
    "slug": "saint-s-right-leg",
    "name": "Saint's Right Leg",
    "bonuses": {
      "special": "Main-Game: Don’t Look Back: Dash 30% farther to reach an enemy in sight of 60 studs whose back is turned to you | SBR Merged: Breakaway: Pass a rival for three seconds of free sprint"
    },
    "setBonus": {
      "setName": "Saint's Corpse (All 13)",
      "requiredPieces": [
        "All 13 Saint's Corpse accessories"
      ],
      "effect": "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
    },
    "dropsFrom": "Lucy Steel (2 Corpse Parts each in SBR hub) or low chance from winning Steel Block Run",
    "image": "/images/accessories/saint-s-right-leg.webp"
  },
  {
    "slug": "saint-s-spine",
    "name": "Saint's Spine",
    "bonuses": {
      "special": "Main-Game: Stand Tall: Get back on your feet the momenta knockdown drops you, once every 30 seconds | SBR Merged: Iron Seat: Stay in the saddle when a shot, bite, or a cactus would throw you off"
    },
    "setBonus": {
      "setName": "Saint's Corpse (All 13)",
      "requiredPieces": [
        "All 13 Saint's Corpse accessories"
      ],
      "effect": "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
    },
    "dropsFrom": "Lucy Steel (2 Corpse Parts each in SBR hub) or low chance from winning Steel Block Run",
    "image": "/images/accessories/saint-s-spine.webp"
  },
  {
    "slug": "ringo-roadagain-jacket",
    "name": "Ringo Roadagain Jacket",
    "bonuses": {
      "health": 7,
      "damage": 13,
      "ability": 6
    },
    "setBonus": {
      "setName": "Ringo Roadagain Set",
      "requiredPieces": [
        "Ringo Roadagain Jacket",
        "Ringo Roadagain Pants"
      ],
      "effect": "+7 Strength, +7% Rewind cooldown reduction, +10% Bullet damage, -1 Mandom EX cost (1 bar)."
    },
    "dropsFrom": "San Diego OUTFITTER ($1,000 for the Ringo Roadagain set, official Trello)",
    "image": "/images/accessories/ringo-roadagain-jacket.webp"
  },
  {
    "slug": "ringo-roadagain-pants",
    "name": "Ringo Roadagain Pants",
    "bonuses": {
      "health": 5,
      "damage": 10,
      "ability": 3
    },
    "setBonus": {
      "setName": "Ringo Roadagain Set",
      "requiredPieces": [
        "Ringo Roadagain Jacket",
        "Ringo Roadagain Pants"
      ],
      "effect": "+7 Strength, +7% Rewind cooldown reduction, +10% Bullet damage, -1 Mandom EX cost (1 bar)."
    },
    "dropsFrom": "San Diego OUTFITTER ($1,000 for the Ringo Roadagain set, official Trello)",
    "image": "/images/accessories/ringo-roadagain-pants.webp"
  }
];

export const accessoriesBySlug = new Map(accessories.map((a) => [a.slug, a]));

export const accessorySets = [
  {
    setName: "Weather Report Set",
    pieces: ["Weather Report's Jacket", "Weather Report's Pants"],
    effect: "Reduces Heavy Weather EX cost from 4 EX Bars to 3 EX Bars (+10% total Elemental Damage across both pieces)."
  },
  {
    setName: "Dio Brando (Part 1) Set",
    pieces: ["Dio Brando's Jacket (Part 1)", "Dio Brando's Pants (Part 1)"],
    effect: "+13 Ability, Blood Bank +15 (doubles as 77 Rings & Dio's Castle Part 1 drops)."
  },
  {
    setName: "Johngalli A Set",
    pieces: ["Johngalli A Shirt", "Johngalli A Pants"],
    effect: "Stand pilot range +20% (pairs naturally with Manhattan Transfer)."
  },
  {
    setName: "Risotto / Metallica Set",
    pieces: ["Metallica Jacket", "Metallica Pants"],
    effect: "Bleed damage +15%, Hunter's pay +10%, Invader's token +1 token."
  },
  {
    setName: "Bruford Set",
    pieces: ["Bruford's Armor", "Bruford's Leggings"],
    effect: "Pluck M1 swing speed +15% (+10% total Blade Damage across pieces)."
  },
  {
    setName: "Doobie Set",
    pieces: ["Doobie's Jacket", "Doobie's Pants"],
    effect: "Snake Bite set bonus (Full Doobie set from Dio's Castle)."
  },
  {
    setName: "Sailor Set",
    pieces: ["Sailor Hat", "Sailor Scarf"],
    effect: "Water attack damage +7%, Soaked duration +15% (1% seal-petting drops)."
  },
  {
    setName: "Ungalo Set",
    pieces: ["Ungalo Shirt", "Ungalo Pants"],
    effect: "Status effect avoid chance +3%."
  },
  {
    setName: "Stardust Crusader Set",
    pieces: ["Jotaro's Jacket", "Jotaro's Pants"],
    effect: "+15 Ability, +10% EX Charge Rate, and +1 second of Time Stop (note Part 3 Jotaro stats nerfed 35% in UPDATE 2)."
  },
  {
    setName: "DIO's World Set",
    pieces: ["DIO's Jacket", "DIO's Pants"],
    effect: "+20 Ability points (Extends Time-Stop duration) — note Part 3 DIO stats nerfed 35% in UPDATE 2."
  },
  {
    setName: "D'Arby Set",
    pieces: ["D'Arby's Jacket", "D'Arby's Pants"],
    effect: "+10% Money and Dalas earned."
  },
  {
    setName: "SWAT Tactical Set",
    pieces: ["SWAT Jacket", "SWAT Pants"],
    effect: "+5% Flat Damage Resistance from all incoming strikes."
  },
  {
    setName: "Mangaka Elite Set",
    pieces: ["Rohan's Jacket", "Rohan's Pants"],
    effect: "+10 Ability and +5% Dalas earned."
  },
  {
    setName: "Pucci's Disciple Set",
    pieces: ["Enrico's Jacket", "Enrico's Pants"],
    effect: "+15% Walkspeed & sprint agility."
  },
  {
    setName: "Harvest Greed Set",
    pieces: ["Shigechi's Jacket", "Shigechi's Pants"],
    effect: "+10% Money and loot yield."
  },
  {
    setName: "Ningbo Set",
    pieces: ["Ningbo's Jacket", "Ningbo's Pants"],
    effect: "+15% Fire and thermal burn resistance."
  },
  {
    setName: "Merchant Set",
    pieces: ["Merchant Hat", "Merchant Pants", "Merchant Jacket"],
    effect: "Trader's Eye: Reveal dropped items by rarity glow starting at 80 studs (+80 studs per Merchant piece, up to 240 studs)."
  },
  {
    setName: "Saint's Corpse (All 13)",
    pieces: ["All 13 Saint's Corpse accessories"],
    effect: "Unlocks D4C's hidden 3rd EX skill: LOVE TRAIN! (confirmed on official Lucy Steel Trello card)."
  },
  {
    setName: "Ringo Roadagain Set",
    pieces: ["Ringo Roadagain Jacket", "Ringo Roadagain Pants"],
    effect: "+7 Strength, +7% Rewind cooldown reduction, +10% Bullet damage, -1 Mandom EX cost (1 bar)."
  }
];
