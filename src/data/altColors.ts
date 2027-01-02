export interface AltColorVariant {
  slot: string;
  index: number;
  updated: string;
  attachmentCount: number;
  unlockTask?: string;
  previewNote?: string;
}

export interface AltColorEntity {
  name: string;
  category: 'Stand' | 'Weapon';
  href?: string;
  count: number;
  updated: string;
  hasUnlockTasks: boolean;
  note?: string;
  alts: AltColorVariant[];
}

export const altColorSummary = {
  totalEntities: 52,
  standEntities: 50,
  weaponEntities: 2,
  totalSchemes: 157,
  syncedDate: '2026-12-30',
  verifiedDate: '2027-01-02',
};

/**
 * Synced directly from Studio Umbra's official Trello ("Alternative Color Schemes" list).
 * Only exact quoted unlock quests published on official Trello are populated in unlockTask.
 * Trello's Dec 30, 2026 header updates for Tusk, D4C, Scary Monsters: Super Creeps, and
 * November Rain publish visual previews without unlock task text yet.
 */
export const altColorEntities: AltColorEntity[] = [
  {
    "name": "Tusk",
    "category": "Stand",
    "href": "/stands/tusk/",
    "count": 3,
    "updated": "2026-12-30",
    "hasUnlockTasks": false,
    "note": "Dec 30 Trello update adds Acts 1–4 preview galleries across Alt 1–3. Unlock task text is not published on official Trello yet.",
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-30",
        "attachmentCount": 4,
        "previewNote": "Acts 2 - 4"
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-30",
        "attachmentCount": 4,
        "previewNote": "Acts 2 - 4"
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-30",
        "attachmentCount": 4,
        "previewNote": "Acts 2 - 4"
      }
    ]
  },
  {
    "name": "D4C",
    "category": "Stand",
    "href": "/stands/d4c/",
    "count": 3,
    "updated": "2026-12-30",
    "hasUnlockTasks": false,
    "note": "Dec 30 Trello update adds Alt 1–3 previews including Alt 3 Special Love Train VFX. Unlock task text is not published on official Trello yet.",
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-30",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-30",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-30",
        "attachmentCount": 3,
        "previewNote": "Special Love Train VFX"
      }
    ]
  },
  {
    "name": "Weather Report",
    "category": "Stand",
    "href": "/stands/weather-report/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "The World",
    "category": "Stand",
    "href": "/stands/the-world/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Star Platinum",
    "category": "Stand",
    "href": "/stands/star-platinum/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "King Crimson",
    "category": "Stand",
    "href": "/stands/king-crimson/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 3
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 2
      }
    ]
  },
  {
    "name": "Crazy Diamond",
    "category": "Stand",
    "href": "/stands/crazy-diamond/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 2
      }
    ]
  },
  {
    "name": "Lyin' Eyes",
    "category": "Stand",
    "href": "/stands/lyin-eyes/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Scary Monsters: Super Creeps",
    "category": "Stand",
    "href": "/stands/scary-monsters-super-creeps/",
    "count": 3,
    "updated": "2026-12-30",
    "hasUnlockTasks": false,
    "note": "Dec 30 Trello update covers Missing Link plus 5 Full Transformations (Raptor, Spinosaurus, Triceratops, Pterodactyl, Tyrannosaurus) for each Alt palette. Unlock task text is not published on official Trello yet.",
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-30",
        "attachmentCount": 7,
        "previewNote": "Missing Link • Full Transformations • Raptor • Spinosaurus • Triceratops • Pterodactyl • Tyrannosaurus"
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-30",
        "attachmentCount": 7,
        "previewNote": "Missing Link • Full Transformations • Raptor • Spinosaurus • Triceratops • Pterodactyl • Tyrannosaurus"
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-30",
        "attachmentCount": 7,
        "previewNote": "Missing Link • Full Transformations • Raptor • Spinosaurus • Triceratops • Pterodactyl • Tyrannosaurus"
      }
    ]
  },
  {
    "name": "The Hand",
    "category": "Stand",
    "href": "/stands/the-hand/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 3
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "White Album",
    "category": "Stand",
    "href": "/stands/white-album/",
    "count": 4,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 4",
        "index": 4,
        "updated": "2026-12-07",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Big Mouth Strikes Again",
    "category": "Stand",
    "href": "/stands/big-mouth-strikes-again/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Under World",
    "category": "Stand",
    "href": "/stands/under-world/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Kizz",
    "category": "Stand",
    "href": "/stands/kiss/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Tower Of Gray",
    "category": "Stand",
    "href": "/stands/tower-of-gray/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Heaven's Door",
    "category": "Stand",
    "href": "/stands/heavens-door/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Silver Chariot",
    "category": "Stand",
    "href": "/stands/silver-chariot/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "November Rain",
    "category": "Stand",
    "href": "/stands/november-rain/",
    "count": 3,
    "updated": "2026-12-30",
    "hasUnlockTasks": false,
    "note": "Header updated Dec 30, 2026 on official Trello; Alt 1–3 preview cards have no published unlock task text yet.",
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Death 13",
    "category": "Stand",
    "href": "/stands/death-13/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Rolling Stones",
    "category": "Stand",
    "href": "/stands/rolling-stones/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-13",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-13",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 3
      }
    ]
  },
  {
    "name": "Yo-Yo Ma",
    "category": "Stand",
    "href": "/stands/yo-yo-ma/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Mandom",
    "category": "Stand",
    "href": "/stands/mandom/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Strength",
    "category": "Stand",
    "href": "/stands/strength/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "The Grateful Dead",
    "category": "Stand",
    "href": "/stands/the-grateful-dead/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Glory Days",
    "category": "Stand",
    "href": "/stands/glory-days/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 2
      }
    ]
  },
  {
    "name": "The Sun",
    "category": "Stand",
    "href": "/stands/the-sun/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Catch The Rainbow",
    "category": "Stand",
    "href": "/stands/catch-the-rainbow/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Magician's Red",
    "category": "Stand",
    "href": "/stands/magicians-red/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Six Pistols",
    "category": "Stand",
    "href": "/stands/six-pistols/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Smoke On The Water",
    "category": "Stand",
    "href": "/stands/smoke-on-the-water/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 3
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 2
      }
    ]
  },
  {
    "name": "Notorious B.I.G",
    "category": "Stand",
    "href": "/stands/notorious-big/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Smooth Operators",
    "category": "Stand",
    "href": "/stands/smooth-operators/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 2
      }
    ]
  },
  {
    "name": "Bad Company",
    "category": "Stand",
    "href": "/stands/bad-company/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Walking Heart",
    "category": "Stand",
    "href": "/stands/walking-heart/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Super Fly",
    "category": "Stand",
    "href": "/stands/super-fly/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Hey-Ya!",
    "category": "Stand",
    "href": "/stands/hey-ya/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Hermit Purple",
    "category": "Stand",
    "href": "/stands/hermit-purple/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Tubular Bells",
    "category": "Stand",
    "href": "/stands/tubular-bells/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 2
      }
    ]
  },
  {
    "name": "Harvest",
    "category": "Stand",
    "href": "/stands/harvest/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Beyond The Sea",
    "category": "Stand",
    "href": "/stands/beyond-the-sea/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "200 Balloons",
    "category": "Stand",
    "href": "/stands/200-balloons/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Yellow Temperance",
    "category": "Stand",
    "href": "/stands/yellow-temperance/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 2
      }
    ]
  },
  {
    "name": "Kraft Work",
    "category": "Stand",
    "href": "/stands/kraft-work/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Burning Down The House",
    "category": "Stand",
    "href": "/stands/burning-down-the-house/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Mr. President",
    "category": "Stand",
    "href": "/stands/mr-president/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 2
      }
    ]
  },
  {
    "name": "Emperor",
    "category": "Stand",
    "href": "/stands/emperor/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 2
      }
    ]
  },
  {
    "name": "Beach Boy",
    "category": "Stand",
    "href": "/stands/beach-boy/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Cinderella",
    "category": "Stand",
    "href": "/stands/cinderella/",
    "count": 3,
    "updated": "2026-12-07",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-07",
        "attachmentCount": 2
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-07",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-07",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "Highway Star",
    "category": "Stand",
    "href": "/stands/highway-star/",
    "count": 3,
    "updated": "2026-11-11",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-11",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-11",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "The Hustle",
    "category": "Stand",
    "href": "/stands/the-hustle/",
    "count": 3,
    "updated": "2026-11-13",
    "hasUnlockTasks": false,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-11-13",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-11-13",
        "attachmentCount": 1
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-11-13",
        "attachmentCount": 1
      }
    ]
  },
  {
    "name": "PLUCK",
    "category": "Weapon",
    "href": "/items/pluck/",
    "count": 3,
    "updated": "2026-12-08",
    "hasUnlockTasks": true,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-08",
        "attachmentCount": 1,
        "unlockTask": "Land 250 light hits with PLUCK."
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-08",
        "attachmentCount": 1,
        "unlockTask": "Land 100 heavy hits with PLUCK."
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-08",
        "attachmentCount": 1,
        "unlockTask": "Land 50 parries and kill 25 players with PLUCK."
      }
    ]
  },
  {
    "name": "Candy Cane Hammer",
    "category": "Weapon",
    "href": "/items/candy-cane-hammer/",
    "count": 3,
    "updated": "2026-12-30",
    "hasUnlockTasks": true,
    "alts": [
      {
        "slot": "Alt 1",
        "index": 1,
        "updated": "2026-12-30",
        "attachmentCount": 1,
        "unlockTask": "Deal 1,500 damage with the Candy Cane Hammer."
      },
      {
        "slot": "Alt 2",
        "index": 2,
        "updated": "2026-12-30",
        "attachmentCount": 1,
        "unlockTask": "Eat 50 chunks of candy off the Candy Cane Hammer."
      },
      {
        "slot": "Alt 3",
        "index": 3,
        "updated": "2026-12-30",
        "attachmentCount": 1,
        "unlockTask": "Land 50 fully charged Jingle Smashes."
      }
    ]
  }
];
