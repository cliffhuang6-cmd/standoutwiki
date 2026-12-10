export interface StatusEffectSource {
  label: string;
  href?: string;
}

export type StatusEffectCategory =
  | 'Buff'
  | 'Debuff'
  | 'Elemental'
  | 'Crowd Control'
  | 'Combat & Injury'
  | 'Consumable';

export interface StatusEffect {
  slug: string;
  name: string;
  category: StatusEffectCategory;
  summary: string;
  details: string;
  duration: string;
  stacking?: string;
  removal?: string;
  sources: StatusEffectSource[];
  image: string;
  updatedDate: string;
}

export const statusEffects: StatusEffect[] = [
  {
    "slug": "acidic-saliva",
    "name": "Acidic Saliva",
    "category": "Combat & Injury",
    "summary": "Applied when struck by Yo-Yo Ma’s saliva attacks.",
    "details": "Applied when struck by Yo-Yo Ma’s saliva attacks.",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Yo-Yo Ma",
        "href": "/stands/yo-yo-ma/"
      }
    ],
    "image": "/images/status-effects/acidic-saliva.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "advised",
    "name": "Advised",
    "category": "Buff",
    "summary": "Deal 30% more damage to the marked enemy for 20 seconds.",
    "details": "Deal 30% more damage to the marked enemy for 20 seconds. Finish a Tuurururu call to mark the nearest fighter within 80 studs for 30% more attack damage against them for 20 seconds, showing their name and remaining time in the status, with another completed call selecting again and refreshing duration, ending if either fighter dies or leaves, you lose King Crimson or return to stage 0. King Crimson (Doppio)",
    "duration": "20 seconds",
    "sources": [
      {
        "label": "King Crimson (Doppio)",
        "href": "/stands/king-crimson/"
      }
    ],
    "image": "/images/status-effects/advised.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "assimilation",
    "name": "Assimilation",
    "category": "Combat & Injury",
    "summary": "Living slime eats at you and grows stronger as it builds up.” Obtainment: The Assimilation effect is obtained via attacking a Yellow Temperance   user, whilst they have the “Living Armor” move activated.",
    "details": "“Living slime eats at you and grows stronger as it builds up.” Obtainment: The Assimilation effect is obtained via attacking a Yellow Temperance   user, whilst they have the “Living Armor” move activated.",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Yellow Temperance",
        "href": "/stands/yellow-temperance/"
      }
    ],
    "image": "/images/status-effects/assimilation.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "attack-speed-down",
    "name": "Attack Speed Down",
    "category": "Debuff",
    "summary": "Your basic attacks take longer to swing.",
    "details": "Your basic attacks take longer to swing. Slows light and heavy attack animations and hit timing without changing movement speed or skill cooldowns, with overlapping sources continuing independently when one ends.",
    "duration": "Varies / Source-based",
    "stacking": "Continuing independently when one ends",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/attack-speed-down.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "attack-speed-up",
    "name": "Attack Speed Up",
    "category": "Buff",
    "summary": "Your basic attacks swing faster.",
    "details": "Your basic attacks swing faster. Speeds up light and heavy attack animations and hit timing without changing movement speed or skill cooldowns, with overlapping sources continuing independently when one ends.",
    "duration": "Varies / Source-based",
    "stacking": "Continuing independently when one ends",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/attack-speed-up.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "attractive",
    "name": "Attractive",
    "category": "Consumable",
    "summary": "A magnetic pulse pulls people nearby toward you at random intervals based on fruit quality.” Obtainment: ‘Magnet’ is obtained from Mixing / Gardening  the Magnet Item & a fruit of your choice & consuming it.",
    "details": "“A magnetic pulse pulls people nearby toward you at random intervals based on fruit quality.” Obtainment: ‘Magnet’ is obtained from Mixing / Gardening  the Magnet Item & a fruit of your choice & consuming it. The Magnet item is purchasable from Big Chop .gif)",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Mixing / Gardening",
        "href": "/gardening/"
      },
      {
        "label": "Big Chop",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/attractive.webp",
    "updatedDate": "2026-11-09"
  },
  {
    "slug": "bleed",
    "name": "Bleed",
    "category": "Debuff",
    "summary": "An open wound deals damage over time.",
    "details": "An open wound deals damage over time. Bleed deals damage each second until cleansed, with reapplication refreshing instead of stacking.",
    "duration": "Until cleansed",
    "stacking": "Reapplication refreshing instead of stacking",
    "removal": "cleansed, with reapplication refreshing instead of stacking.",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/bleed.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "blind",
    "name": "Blind",
    "category": "Combat & Injury",
    "summary": "Your sight is briefly obscured.",
    "details": "Your sight is briefly obscured. Blood Blind covers your eyes for 1.5 seconds before fading, taking effect after Time Erase if thrown during it, with cleansing removing blindness but disabling visual effects leaving it active. King Crimson",
    "duration": "1.5 seconds",
    "removal": "cured.",
    "sources": [
      {
        "label": "King Crimson",
        "href": "/stands/king-crimson/"
      }
    ],
    "image": "/images/status-effects/blind.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "blindness",
    "name": "Blindness",
    "category": "Combat & Injury",
    "summary": "Your vision becomes dark and blurry.",
    "details": "Your vision becomes dark and blurry. Eye injuries obscure combat while leaving menus and health bars visible, and restrict blinded NPCs to spotting nearby targets. Restore sight through a doctor, injury-healing moves or death.",
    "duration": "Varies / Source-based",
    "removal": "cure combat while leaving menus and health bars visible, and restrict blinded NPCs to spotting nearby targets.",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/blindness.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "blur",
    "name": "Blur",
    "category": "Combat & Injury",
    "summary": "Your vision becomes blurred.",
    "details": "Your vision becomes blurred. Blurs player vision or shortens NPC sight range, lasting 8 seconds when Rearrange shifts your eyes and ending on cleansing, death or expiry.",
    "duration": "8 seconds",
    "removal": "ending on cleansing, death or expiry.",
    "sources": [
      {
        "label": "Smooth Operators",
        "href": "/stands/smooth-operators/"
      }
    ],
    "image": "/images/status-effects/blur.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "brain-freeze",
    "name": "Brain Freeze",
    "category": "Elemental",
    "summary": "Repeated hits scatter ice and build a short slow, never a complete freeze.” Obtainment: ‘Brain Freeze’ is obtained from Mixing / Gardening  the Ice Cube Item & a fruit of your choice & consuming it.",
    "details": "“Repeated hits scatter ice and build a short slow, never a complete freeze.” Obtainment: ‘Brain Freeze’ is obtained from Mixing / Gardening  the Ice Cube Item & a fruit of your choice & consuming it. The Ice Cube item is purchasable from Big Chop",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Mixing / Gardening",
        "href": "/gardening/"
      },
      {
        "label": "Big Chop",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/brain-freeze.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "broken-limb",
    "name": "Broken Limb",
    "category": "Combat & Injury",
    "summary": "A broken limb still works, but it is weaker.",
    "details": "A broken limb still works, but it is weaker. Each broken arm reduces body-attack damage by 8% and extends swings by 5%. A broken leg reduces movement speed by 45%, jump power by 65% and dash power by 20%. Only one leg can be broken at a time. A broken leg heals and the cast comes off after 25 seconds. A doctor, An injury healing move or death also clears fractures. Stand attacks keep their normal damage.",
    "duration": "25 seconds",
    "removal": "doctor, An injury healing move or death also clears fractures.",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/broken-limb.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "bunch-of-me",
    "name": "Bunch Of Me",
    "category": "Consumable",
    "summary": "Dodging scatters tiny grape-colored lookalikes that vanish when struck.",
    "details": "Dodging scatters tiny grape-colored lookalikes that vanish when struck. Obtained from eating grapes, and lasts for 35 seconds.",
    "duration": "35 seconds",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/bunch-of-me.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "burning",
    "name": "Burning",
    "category": "Elemental",
    "summary": "Fire builds up until you ignite, then damages you over time.” Obtainment: ‘Burning’ _can be_ obtained from consuming the Chili Pepper item.",
    "details": "“Fire builds up until you ignite, then damages you over time.” Obtainment: ‘Burning’ _can be_ obtained from consuming the Chili Pepper item. The Chili Pepper item is grown from the ‘Chili Pepper Seed’ purchasable from Big Chop   & grown by  Gardening  . ‘Burning’ can also be obtained via fire-related stands such as Magician’s Red.",
    "duration": "Buildup then ticks until extinguished / expired",
    "sources": [
      {
        "label": "Big Chop",
        "href": "/gardening/"
      },
      {
        "label": "Gardening",
        "href": "/gardening/"
      },
      {
        "label": "Magician's Red",
        "href": "/stands/magicians-red/"
      }
    ],
    "image": "/images/status-effects/burning.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "carbonated",
    "name": "Carbonated",
    "category": "Consumable",
    "summary": "Movement builds fizz for a small burping jump boost.” Obtainment: ‘Carbonated’ is obtained from Mixing / Gardening  the Soda Item & a fruit of your choice & consuming it.",
    "details": "“Movement builds fizz for a small burping jump boost.” Obtainment: ‘Carbonated’ is obtained from Mixing / Gardening  the Soda Item & a fruit of your choice & consuming it. The Soda item is purchasable from Big Chop",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Mixing / Gardening",
        "href": "/gardening/"
      },
      {
        "label": "Big Chop",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/carbonated.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "charged",
    "name": "Charged",
    "category": "Elemental",
    "summary": "Weather Report ’s Storm leaves Charged for 5 seconds, or 2.5 through a block.",
    "details": "Weather Report ’s Storm leaves Charged for 5 seconds, or 2.5 through a block. Rain on top of it conducts, Wind detonates it and Hail makes you brittle, and each of those spends the charge.",
    "duration": "5 seconds",
    "sources": [
      {
        "label": "Weather Report",
        "href": "/stands/weather-report/"
      }
    ],
    "image": "/images/status-effects/charged.webp",
    "updatedDate": "2026-12-08"
  },
  {
    "slug": "chilled",
    "name": "Chilled",
    "category": "Elemental",
    "summary": "Watch the count above the target.",
    "details": "Watch the count above the target. Ice starts on an arm or leg and covers another body part every 40 stacks. At 225, movement is 25% slower, attacks are 15% slower, and health regeneration is halved, including Hamon and Vampire healing over time. Each stack gained removes one aging stack. Aging wears off faster as Chilled builds, reaching three times its usual rate at 225. A vampire’s Vaporization Freezing Technique adds 50 stacks in one hit. After five seconds without a new stack, the target loses five stacks per second. Gently Weeps holds the count while they remain inside its fog. Sunburn and heat or Burn ticks from The Sun remove two Chilled stacks each. Ordinary burn ticks remove one. Each damaging Magician’s Red ability hit removes ten. Reaching 225 freezes the whole body for 2.65 seconds. Heavy knockback shatters it for 20 damage and can finish the target. Heat melts it. When the freeze ends, Chilled resets to zero. White Album",
    "duration": "2.65 seconds",
    "stacking": "40 stacks",
    "removal": "Heat melts it.",
    "sources": [
      {
        "label": "White Album",
        "href": "/stands/white-album/"
      },
      {
        "label": "Magician's Red",
        "href": "/stands/magicians-red/"
      },
      {
        "label": "The Sun",
        "href": "/stands/the-sun/"
      }
    ],
    "image": "/images/status-effects/chilled.webp",
    "updatedDate": "2026-12-08"
  },
  {
    "slug": "coin-boost",
    "name": "Coin Boost",
    "category": "Buff",
    "summary": "Doubles eligible coin rewards whilst active.” Obtainment: Coin Boost is obtained via the Shop within the menu for a price of 39 Robux per 15 minute increments or crafting it.",
    "details": "“Doubles eligible coin rewards whilst active.” Obtainment: Coin Boost is obtained via the Shop within the menu for a price of 39 Robux per 15 minute increments or crafting it. (2X Exp Booster )",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/coin-boost.webp",
    "updatedDate": "2026-11-13"
  },
  {
    "slug": "cold",
    "name": "Cold",
    "category": "Elemental",
    "summary": "A chill that rapidly reduces Aging.",
    "details": "A chill that rapidly reduces Aging. Cold removes 4 Aging stacks every 2 seconds for 6 seconds when applied by water, ice, cold attacks or Ice Water, refreshing on reapplication without freezing or slowing movement and ending on fire or heat damage.",
    "duration": "2 seconds",
    "removal": "ending on fire or heat damage.",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/cold.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "concussion",
    "name": "Concussion",
    "category": "Combat & Injury",
    "summary": "Your vision blurs and your ears ring.",
    "details": "Your vision blurs and your ears ring. A head injury briefly blurs and brightens your vision. Surrounding sounds become muffled and reverberant. Your hearing clears as the ringing fades.",
    "duration": "Varies / Source-based",
    "removal": "clears as the ringing fades.",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/concussion.webp",
    "updatedDate": "2026-12-08"
  },
  {
    "slug": "couch-potato",
    "name": "Couch Potato",
    "category": "Consumable",
    "summary": "Staying still disguises you as a potato.",
    "details": "“Staying still disguises you as a potato. Movement or combat breaks it; your hitbox remains.” ‘Couch Potato’ is obtained from consuming the Potato item. The Potato item is grown from the ‘Potato Seed’ purchasable from Big Chop & grown by  Gardening.",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Big Chop",
        "href": "/gardening/"
      },
      {
        "label": "Gardening",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/couch-potato.webp",
    "updatedDate": "2026-11-09"
  },
  {
    "slug": "crackling",
    "name": "Crackling",
    "category": "Consumable",
    "summary": "Successful hits leave a small delayed crackling pop (35s duration).",
    "details": "Successful hits leave a small delayed crackling pop (35s duration). Obtained by consuming Popping Candy (fruit mixing). Note: Renamed from Cackling on Trello Dec 9, 2026 while duplicate Crackling card was archived.",
    "duration": "35s",
    "sources": [
      {
        "label": "Popping Candy (Mixing)",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/crackling.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "crippled",
    "name": "Crippled",
    "category": "Crowd Control",
    "summary": "You cannot dash.",
    "details": "You cannot dash. Crippled prevents dashing while allowing walking, jumping and fighting until its move-specific duration expires or cleansing removes it.",
    "duration": "Varies / Source-based",
    "removal": "cleansing removes it.",
    "sources": [
      {
        "label": "Tower of Gray",
        "href": "/stands/tower-of-gray/"
      }
    ],
    "image": "/images/status-effects/crippled.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "crushing-guilt",
    "name": "Crushing Guilt",
    "category": "Crowd Control",
    "summary": "The wearer has reached 100 Guilt.",
    "details": "The wearer has reached 100 Guilt. The wearer can’t dash. After 25 seconds at 100 Guilt, a player is stunned for 1.3 seconds and the accuser’s lock breaks. NPC’s can be finished by the collapse. Bosses take 60 seconds. Dropping below 100 resets the countdown. Training dummies are exempt. The Lock",
    "duration": "25 seconds",
    "sources": [
      {
        "label": "The Lock",
        "href": "/stands/the-lock/"
      }
    ],
    "image": "/images/status-effects/crushing-guilt.webp",
    "updatedDate": "2026-12-08"
  },
  {
    "slug": "damage-up",
    "name": "Damage Up",
    "category": "Buff",
    "summary": "Deal more damage.",
    "details": "Deal more damage. Deal increased damage until each source expires, with the icon showing the combined bonus, including Yo-Yo Ma’s boot shine at 10% for 40 seconds and Ghost Piano at 30% for 60 seconds.",
    "duration": "40 seconds",
    "stacking": "Combined bonus, including Yo-Yo Ma’s boot shine at 10% for 40 seconds and Ghost Piano at 30% for 60 seconds",
    "sources": [
      {
        "label": "Yo-Yo Ma",
        "href": "/stands/yo-yo-ma/"
      },
      {
        "label": "Burning Down The House",
        "href": "/stands/burning-down-the-house/"
      }
    ],
    "image": "/images/status-effects/damage-up.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "deafen",
    "name": "Deafen",
    "category": "Combat & Injury",
    "summary": "You cannot hear the sounds around you.",
    "details": "You cannot hear the sounds around you. Cheap Trick’s scream silences other game sounds for ten seconds or until the effect is cleansed. Cheap Trick",
    "duration": "Varies / Source-based",
    "removal": "cleansed.",
    "sources": [
      {
        "label": "Cheap Trick",
        "href": "/stands/cheap-trick/"
      }
    ],
    "image": "/images/status-effects/deafen.webp",
    "updatedDate": "2026-12-08"
  },
  {
    "slug": "doctor-proof",
    "name": "Doctor Proof",
    "category": "Consumable",
    "summary": "An apple aura keeps Greg away.” ‘Doctor Proof’ is obtained from consuming the Apple item.",
    "details": "“An apple aura keeps Greg away.” ‘Doctor Proof’ is obtained from consuming the Apple item. The Apple item is grown from the ‘Apple Seed’ purchasable from Big Chop  & grown by  Gardening .",
    "duration": "Varies / Source-based",
    "removal": "Doctor Proof’ is obtained from consuming the Apple item.",
    "sources": [
      {
        "label": "Big Chop",
        "href": "/gardening/"
      },
      {
        "label": "Gardening",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/doctor-proof.webp",
    "updatedDate": "2026-11-09"
  },
  {
    "slug": "doused",
    "name": "Doused",
    "category": "Elemental",
    "summary": "Gasoline makes the next burn stronger.",
    "details": "Gasoline makes the next burn stronger. Igniting a doused target doubles burn duration and increases damage, applying gasoline to a burning target strengthens and renews the burn, and becoming soaked washes the gasoline away.",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/doused.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "drowsiness",
    "name": "Drowsiness",
    "category": "Debuff",
    "summary": "Sleep builds with each hit.",
    "details": "Sleep builds with each hit. Become Tired at 3 Drowsiness stacks, vulnerable to Death 13  at 8 and asleep for 6 to 12 seconds based on the attacker’s ability at 35, with stacks decaying by 1 per second after 12 seconds without another application. Death 13",
    "duration": "6 to 12 seconds",
    "sources": [
      {
        "label": "Death 13",
        "href": "/stands/death-13/"
      }
    ],
    "image": "/images/status-effects/drowsiness.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "emotional-damage",
    "name": "Emotional Damage",
    "category": "Consumable",
    "summary": "Walking leaves tear puddles that briefly slide people crossing them.” ‘Emotional Damage’ is obtained from consuming the Onion item.",
    "details": "“Walking leaves tear puddles that briefly slide people crossing them.” ‘Emotional Damage’ is obtained from consuming the Onion item. The Onion item is grown from the ‘Onion Seed’ purchasable from Big Chop   & grown by  Gardening  .",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Big Chop",
        "href": "/gardening/"
      },
      {
        "label": "Gardening",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/emotional-damage.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "experience-boost",
    "name": "Experience Boost",
    "category": "Buff",
    "summary": "Doubles eligible experience rewards whilst active.” Obtainment: Experience Boost is obtained via the Shop within the menu for a price of 39 Robux per 15 minute increments or by crafting it.",
    "details": "“Doubles eligible experience rewards whilst active.” Obtainment: Experience Boost is obtained via the Shop within the menu for a price of 39 Robux per 15 minute increments or by crafting it. (2X Exp Booster)",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/experience-boost.webp",
    "updatedDate": "2026-11-13"
  },
  {
    "slug": "expired",
    "name": "Expired",
    "category": "Consumable",
    "summary": "A sour cloud marks nearby enemies with flies and a temporary stink trail.” Obtainment: ‘Expired’ is obtained from Mixing / Gardening  the Rotten Milk Item & a fruit of your choice & consuming it.",
    "details": "“A sour cloud marks nearby enemies with flies and a temporary stink trail.” Obtainment: ‘Expired’ is obtained from Mixing / Gardening  the Rotten Milk Item & a fruit of your choice & consuming it. The Rotten Milk item is purchasable from Big Chop",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Mixing / Gardening",
        "href": "/gardening/"
      },
      {
        "label": "Big Chop",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/expired.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "fabulous",
    "name": "Fabulous",
    "category": "Consumable",
    "summary": "Sparkles follow you and spread to targets you hit.” Obtainment: ‘Fabulous' is obtained from Mixing / Gardening  the Glitter Item & a fruit of your choice & consuming it.",
    "details": "“Sparkles follow you and spread to targets you hit.” Obtainment: ‘Fabulous' is obtained from Mixing / Gardening  the Glitter Item & a fruit of your choice & consuming it. The Glitter item is purchasable from Big Chop",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Mixing / Gardening",
        "href": "/gardening/"
      },
      {
        "label": "Big Chop",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/fabulous.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "hamonic",
    "name": "Hamonic",
    "category": "Buff",
    "summary": "Steady breathing restores health and strengthens dashes.” Obtainment: ‘Hamonic’ is obtained from the Jonathan Hamon   ability.",
    "details": "“Steady breathing restores health and strengthens dashes.” Obtainment: ‘Hamonic’ is obtained from the Jonathan Hamon   ability. Specifically, the “6” move “Hamonic Breath”",
    "duration": "Varies / Source-based",
    "removal": "restores health and strengthens dashes.",
    "sources": [
      {
        "label": "Jonathan Hamon",
        "href": "/hamon/"
      }
    ],
    "image": "/images/status-effects/hamonic.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "italianism",
    "name": "Italianism",
    "category": "Consumable",
    "summary": "A chef hat and a burst of Italian flair.” Obtainment: ‘Italianism’ is obtained from consuming the Tomato item.",
    "details": "“A chef hat and a burst of Italian flair.” Obtainment: ‘Italianism’ is obtained from consuming the Tomato item. The Tomato item is grown from the ‘Tomato Seed’ purchasable from Big Chop & grown by  Gardening  .",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Big Chop",
        "href": "/gardening/"
      },
      {
        "label": "Gardening",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/italianism.webp",
    "updatedDate": "2026-11-09"
  },
  {
    "slug": "item-boost",
    "name": "Item Boost",
    "category": "Buff",
    "summary": "Doubles the amount of eligible Item Rewards” Obtainment: Item Boost is obtained via the Shop within the menu for a price of 39 Robux per 15 minute increments.",
    "details": "“Doubles the amount of eligible Item Rewards” Obtainment: Item Boost is obtained via the Shop within the menu for a price of 39 Robux per 15 minute increments.",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/item-boost.webp",
    "updatedDate": "2026-11-09"
  },
  {
    "slug": "kineticized",
    "name": "Kineticized",
    "category": "Crowd Control",
    "summary": "Held in place by Kraft Work .",
    "details": "Held in place by Kraft Work . Remain unable to move or act for 4 seconds while Kraft Work can punch you up to 6 times to build force and change your launch direction, with a heavy attack releasing you early and charged targets thrown and knocked down while untouched targets are simply freed. Kraft Work",
    "duration": "4 seconds",
    "sources": [
      {
        "label": "Kraft Work",
        "href": "/stands/kraft-work/"
      }
    ],
    "image": "/images/status-effects/kineticized.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "krafted",
    "name": "Krafted",
    "category": "Combat & Injury",
    "summary": "Marked by Kraft Work.",
    "details": "Marked by Kraft Work. Mark sources: Kraft Work heavy attacks, projectiles it froze, Fixation, Contact Fixation, Kinetic Field and contact with its frozen objects Duration: 10 seconds, shown by floating green cubes, without adding or refreshing the mark from a heavy attack that releases Kineticized Follow up: The marking user can hold Werk to Kineticize you or use Tapping With Malicious Intent to launch frozen objects at you Kraft Work",
    "duration": "10 seconds",
    "sources": [
      {
        "label": "Kraft Work",
        "href": "/stands/kraft-work/"
      }
    ],
    "image": "/images/status-effects/krafted.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "last-hamon",
    "name": "Last Hamon",
    "category": "Buff",
    "summary": "An ally’s final Hamon restores health and strengthens your punches.",
    "details": "An ally’s final Hamon restores health and strengthens your punches. Recover 2% of maximum health each second for 10 seconds, or 1% per second if you have a Stand and a Hamon sub-ability. Apply Ripple through M1s and infuse character-carried objects with Hamon including already held objects, with throws retaining the infusion, healing reductions still applying and another blood bubble refreshing the effect. Caesar Hamon",
    "duration": "10 seconds",
    "removal": "restores health and strengthens your punches.",
    "sources": [
      {
        "label": "Caesar Hamon",
        "href": "/hamon/"
      },
      {
        "label": "Tower of Gray",
        "href": "/stands/tower-of-gray/"
      }
    ],
    "image": "/images/status-effects/last-hamon.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "miracle",
    "name": "Miracle",
    "category": "Buff",
    "summary": "Cinderella's new face and its blessing last until death.",
    "details": "Cinderella's new face and its blessing last until death. Blessings scale with the caster’s Ability. Angry Face gives 15-40% more damage and 5-15% faster attacks. Lucky Face deflects projectiles and gives a 15-30% chance for a hit to miss. Gentle Face reduces damage taken by 15-35% Pretty Face reduces damage taken by 5-15%, slows attackers, lowers shop prices and makes enemies favor other targets. Fated Face lets you survive one killing blow with 10-20% of your maximum HP. A protective face can bring combined damage reduction up to 50%. Cinderella",
    "duration": "Until death",
    "stacking": "Combined damage reduction up to 50%",
    "sources": [
      {
        "label": "Cinderella",
        "href": "/stands/cinderella/"
      }
    ],
    "image": "/images/status-effects/miracle.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "misfortune",
    "name": "Misfortune",
    "category": "Debuff",
    "summary": "A botched Cinderella face turns against you.",
    "details": "A botched Cinderella face turns against you. Misfortune lasts 60 seconds or up to 90 with caster Ability, with Angry Face weakening attacks, Lucky Face increasing damage taken, Gentle Face reducing healing, Pretty Face making people refuse conversation and Fated Face causing low-health fragility, cured by Special Lipstick from the Cinderella who caused it. Cinderella",
    "duration": "60 seconds",
    "removal": "cured by Special Lipstick from the Cinderella who caused it.",
    "sources": [
      {
        "label": "Cinderella",
        "href": "/stands/cinderella/"
      }
    ],
    "image": "/images/status-effects/misfortune.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "movement-speed-up",
    "name": "Movement Speed Up",
    "category": "Buff",
    "summary": "Walk and sprint faster.",
    "details": "Walk and sprint faster. Burning Down The House's chocolate increases walk and sprint speed by 15% for 20 seconds, refreshed by eating another. Burning Down The House",
    "duration": "20 seconds",
    "sources": [
      {
        "label": "Burning Down The House",
        "href": "/stands/burning-down-the-house/"
      }
    ],
    "image": "/images/status-effects/movement-speed-up.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "mute",
    "name": "Mute",
    "category": "Combat & Injury",
    "summary": "Your mouth is closed, preventing you from chatting.",
    "details": "Your mouth is closed, preventing you from chatting. Zip It and Yo-Yo Ma’s saliva close your mouth and prevent chat while allowing movement and combat, with cleansing, death or expiry restoring your voice.",
    "duration": "Varies / Source-based",
    "removal": "cleansing, death or expiry restoring your voice.",
    "sources": [
      {
        "label": "Yo-Yo Ma",
        "href": "/stands/yo-yo-ma/"
      },
      {
        "label": "Sticky Fingers (Zip It)",
        "href": "/stands/"
      }
    ],
    "image": "/images/status-effects/mute.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "nightmare",
    "name": "Nightmare",
    "category": "Debuff",
    "summary": "Trapped in Death 13 ’s dream.",
    "details": "Trapped in Death 13 ’s dream. The status icon counts down your Death 13 dream until it ends and everyone wakes up. Death 13",
    "duration": "Until it ends",
    "sources": [
      {
        "label": "Death 13",
        "href": "/stands/death-13/"
      }
    ],
    "image": "/images/status-effects/nightmare.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "nutrients",
    "name": "Nutrients",
    "category": "Buff",
    "summary": "Stored energy from feeding.",
    "details": "Stored energy from feeding. Build nutrients: Stand attacks and draining enemies, up to 100, fading after 6 seconds without feeding. While summoned: Nutrients heal you over time, but below 60 you take 20% more damage and move 15% slower. At 100, Scent Trap or Nutrient Siphon gains a stronger effect and reduces Nutrients to 60. Highway Star",
    "duration": "6 seconds",
    "sources": [
      {
        "label": "Highway Star",
        "href": "/stands/highway-star/"
      }
    ],
    "image": "/images/status-effects/nutrients.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "overcaffeinated",
    "name": "Overcaffeinated",
    "category": "Consumable",
    "summary": "Jittering afterimages and a brief sprint acceleration boost, followed by a harmless yawn.” Obtainment: ‘Overcaffeinated' is obtained from Mixing / Gardening  the Coffee Grounds Item & a fruit of your choice & consuming it.",
    "details": "“Jittering afterimages and a brief sprint acceleration boost, followed by a harmless yawn.” Obtainment: ‘Overcaffeinated' is obtained from Mixing / Gardening  the Coffee Grounds Item & a fruit of your choice & consuming it. The Coffee Grounds item is purchasable from Big Chop .gif)",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Mixing / Gardening",
        "href": "/gardening/"
      },
      {
        "label": "Big Chop",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/overcaffeinated.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "paralysis",
    "name": "Paralysis",
    "category": "Combat & Injury",
    "summary": "You lose the use of an arm, or a leg or your whole body.",
    "details": "You lose the use of an arm, or a leg or your whole body. Each paralyzed arm reduces body attack damage by 15% and extends swings by 10%, while each paralyzed leg reduces movement speed by 20% and jump power by 25%. Both arms missing or paralyzed prevents body attacks, both legs prevents dashes, climbing and double jumps, and whole body paralysis also stops walking and jumping, while your stand can still fight. Cure paralysis through a doctor, injury healing move or death.",
    "duration": "Varies / Source-based",
    "removal": "Cure paralysis through a doctor, injury healing move or death.",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/paralysis.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "peachy",
    "name": "Peachy",
    "category": "Consumable",
    "summary": "Bounce upward on landing at 80% of your downward landing speed.” Obtainment: ‘Peachy’ is obtained from consuming the Peach item.",
    "details": "“Bounce upward on landing at 80% of your downward landing speed.” Obtainment: ‘Peachy’ is obtained from consuming the Peach item. The Peach item is grown from the ‘Peach Seed’ purchasable from Big Chop   & grown by  Gardening.",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Big Chop",
        "href": "/gardening/"
      },
      {
        "label": "Gardening",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/peachy.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "personal-space",
    "name": "Personal Space",
    "category": "Consumable",
    "summary": "A spiked shell pricks melee attackers.",
    "details": "“A spiked shell pricks melee attackers. Fruit quality determines its charges.” Obtainment: ‘Personal Space’ is obtained from consuming the Pineapple item. The Pineapple item is grown from the ‘Pineapple Seed’ purchasable from   Big Chop & grown by  Gardening .",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Big Chop",
        "href": "/gardening/"
      },
      {
        "label": "Gardening",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/personal-space.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "poison",
    "name": "Poison",
    "category": "Debuff",
    "summary": "Poison deals damage repeatedly until it expires.",
    "details": "Poison deals damage repeatedly until it expires. Poison applications each have their own duration and damage ticks and can overlap, with cleansing clearing all active stacks.",
    "duration": "Varies / Source-based",
    "stacking": "Can overlap, with cleansing clearing all active stacks",
    "removal": "cleansing clearing all active stacks.",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/poison.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "questionable-dragon",
    "name": "Questionable Dragon",
    "category": "Consumable",
    "summary": "Tiny useless wings and occasional fiery burps.",
    "details": "“Tiny useless wings and occasional fiery burps. No flight is granted.” ‘Questionable Dragon’ is obtained from consuming the Dragon Fruit item. The Dragon Fruit item is grown from the ‘Dragon Fruit Seed’ purchasable from Big Chop & grown by  Gardening  .",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Big Chop",
        "href": "/gardening/"
      },
      {
        "label": "Gardening",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/questionable-dragon.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "ragdoll",
    "name": "Ragdoll",
    "category": "Crowd Control",
    "summary": "An impact knocks you off your feet.",
    "details": "An impact knocks you off your feet. Ragdoll cancels blocking and leaves you falling or tumbling until recovery after an attack-specified duration.",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/ragdoll.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "removed-limb",
    "name": "Removed Limb",
    "category": "Combat & Injury",
    "summary": "Lost arms weaken punches, while lost legs slow movement.",
    "details": "Lost arms weaken punches, while lost legs slow movement. Each lost arm reduces body attack damage by 15% and extends swing time by 10%, while each lost leg reduces movement speed by 20% and jump power by 25%. One leg still allows dashing, but losing both prevents dashes, climbing and double jumps, while losing both arms prevents body attacks without stopping your stand from fighting. Each limb regrows after 1 minute, or sooner through a doctor, injury restoring move or death.",
    "duration": "Varies / Source-based",
    "removal": "doctor, injury restoring move or death.",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/removed-limb.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "rero-rero",
    "name": "Rero Rero",
    "category": "Consumable",
    "summary": "An orbiting cherry ricochets between nearby enemies after a hit.” ‘Rero Rero’ is obtained from consuming the Cherry item.",
    "details": "“An orbiting cherry ricochets between nearby enemies after a hit.” ‘Rero Rero’ is obtained from consuming the Cherry item. The Cherry item is grown from the ‘Cherry Seed’ purchasable from Big Chop   & grown by  Mixing / Gardening  .",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Mixing / Gardening",
        "href": "/gardening/"
      },
      {
        "label": "Big Chop",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/rero-rero.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "researched",
    "name": "Researched",
    "category": "Buff",
    "summary": "Know how to fight one Stand.",
    "details": "Know how to fight one Stand. Finish researching a Stand at Burning Down The House ’s computer to deal 10% more damage to its users and take 10% less from them until you die or research again. Burning Down The House",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Burning Down The House",
        "href": "/stands/burning-down-the-house/"
      }
    ],
    "image": "/images/status-effects/researched.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "resistance-down",
    "name": "Resistance Down",
    "category": "Debuff",
    "summary": "Take more damage.",
    "details": "Take more damage. The status icon shows how much more damage you take until the effect ends, including Notorious B.I.G’s Insult and Weather Report’s Brittle. (15% for 4 seconds).",
    "duration": "Until the effect ends",
    "sources": [
      {
        "label": "Notorious B.I.G",
        "href": "/stands/notorious-big/"
      },
      {
        "label": "Weather Report",
        "href": "/stands/weather-report/"
      }
    ],
    "image": "/images/status-effects/resistance-down.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "resistance-up",
    "name": "Resistance Up",
    "category": "Buff",
    "summary": "Take less damage.",
    "details": "Take less damage. The status icon shows how much incoming damage is reduced until the effect ends.",
    "duration": "Until the effect ends",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/resistance-up.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "ripple",
    "name": "Ripple",
    "category": "Elemental",
    "summary": "Hamon lingers in your body, burning vampires and preventing their passive recovery.",
    "details": "Hamon lingers in your body, burning vampires and preventing their passive recovery. Apply 3 seconds of Ripple through successful Hamon attacks or basic attacks during Hamonic Breath, with repeated hits refreshing duration and building up to 5 stacks. Infused M1s add half as much Ripple with a stand equipped. Five stacks of Ripple deal 6 damage over 3 seconds at base stats, 12 at full Strength investment, or 8 at full Ability investment. The other stat is at 1 in each example. Damage ticks every half second. Vampires take 20% more (7.2, 14.4 or 9.6 total) and their passive regeneration stops while it lasts and runs at half speed for 2 seconds after it wears off. Cleansing Ripple removes the slowdown too.",
    "duration": "3 seconds",
    "stacking": "Up to 5 stacks",
    "removal": "Cleansing Ripple removes the slowdown too.",
    "sources": [
      {
        "label": "Tower of Gray",
        "href": "/stands/tower-of-gray/"
      }
    ],
    "image": "/images/status-effects/ripple.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "root-vision",
    "name": "Root Vision",
    "category": "Consumable",
    "summary": "Carrot ears reveal nearby players, harvest-ready plants, and buried gardening supplies.” 'Root Vision’ is obtained from consuming the Carrot item.",
    "details": "“Carrot ears reveal nearby players, harvest-ready plants, and buried gardening supplies.” 'Root Vision’ is obtained from consuming the Carrot item. The Carrot item is grown from the ‘Carrot Seed’ purchasable from Big Chop  & grown by  Gardening .",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Big Chop",
        "href": "/gardening/"
      },
      {
        "label": "Gardening",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/root-vision.webp",
    "updatedDate": "2026-11-09"
  },
  {
    "slug": "salty",
    "name": "Salty",
    "category": "Consumable",
    "summary": "Blocks Scatter Salt; a successful parry tosses a tiny salt shaker.” ‘Salty’ is obtained from Mixing / Gardening  the Salt item & a fruit of your choice & consuming it.",
    "details": "“Blocks Scatter Salt; a successful parry tosses a tiny salt shaker.” ‘Salty’ is obtained from Mixing / Gardening  the Salt item & a fruit of your choice & consuming it. The Salt item is purchasable from Big Chop",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Mixing / Gardening",
        "href": "/gardening/"
      },
      {
        "label": "Big Chop",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/salty.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "scented",
    "name": "Scented",
    "category": "Combat & Injury",
    "summary": "Marks your scent trail after being sniffed by Highway Star, enabling long-range tracking and Nutrient Siphon pursuit.",
    "details": "Marks your scent trail after being sniffed by Highway Star, enabling long-range tracking and Nutrient Siphon pursuit.",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Highway Star",
        "href": "/stands/highway-star/"
      }
    ],
    "image": "/images/status-effects/scented.webp",
    "updatedDate": "2026-11-09"
  },
  {
    "slug": "seed-machine",
    "name": "Seed Machine",
    "category": "Consumable",
    "summary": "Every punch fires a spread of watermelon seeds, even when the punch misses” Obtainment: ‘Seed Machine’ is obtained from consuming the Watermelon item.",
    "details": "“Every punch fires a spread of watermelon seeds, even when the punch misses” Obtainment: ‘Seed Machine’ is obtained from consuming the Watermelon item. The Watermelon item is grown from the ‘Watermelon Seed’ purchasable from Big Chop  & grown by  Gardening  .",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Big Chop",
        "href": "/gardening/"
      },
      {
        "label": "Gardening",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/seed-machine.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "shrinking",
    "name": "Shrinking",
    "category": "Consumable",
    "summary": "Temporarily Shrinks your character” Obtainment: ‘Shrinking’ is obtained from Mixing / Gardening the Atomflux Juice Item & a fruit of your choice & consuming it.",
    "details": "“Temporarily Shrinks your character” Obtainment: ‘Shrinking’ is obtained from Mixing / Gardening the Atomflux Juice Item & a fruit of your choice & consuming it. The Atomflux Juice item is purchasable from Big Chop",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Mixing / Gardening",
        "href": "/gardening/"
      },
      {
        "label": "Big Chop",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/shrinking.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "slippery",
    "name": "Slippery",
    "category": "Consumable",
    "summary": "Walking drops short-lived peels.",
    "details": "Walking drops short-lived peels. Obtained from eating a banana, and lasts 35 seconds.",
    "duration": "35 seconds",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/slippery.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "slowed",
    "name": "Slowed",
    "category": "Crowd Control",
    "summary": "Walk and sprint more slowly.",
    "details": "Walk and sprint more slowly. Move slower until expiry, with any jump reduction listed separately in its tooltip, including Rearrange’s 30% slower walking and 25% less jump power for 8 seconds.",
    "duration": "8 seconds",
    "sources": [
      {
        "label": "Smooth Operators",
        "href": "/stands/smooth-operators/"
      }
    ],
    "image": "/images/status-effects/slowed.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "slumber",
    "name": "Slumber",
    "category": "Crowd Control",
    "summary": "Asleep and unable to act.",
    "details": "Asleep and unable to act. Damage shortens sleep by 1 second at most once every quarter second, with damage over 4 waking you immediately and 3 seconds of Drowsiness and Slumber resistance after waking. Death 13",
    "duration": "1 second",
    "sources": [
      {
        "label": "Death 13",
        "href": "/stands/death-13/"
      }
    ],
    "image": "/images/status-effects/slumber.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "soaked",
    "name": "Soaked",
    "category": "Elemental",
    "summary": "Water puts out fire and washes off gasoline.",
    "details": "Water puts out fire and washes off gasoline. Becoming Soaked clears burning and Doused and rapidly lowers existing Aging stacks, with some water attacks also applying Cold but no lasting immunity to new fire or gasoline.",
    "duration": "Varies / Source-based",
    "removal": "Soaked clears burning and Doused and rapidly lowers existing Aging stacks, with some water attacks also applying Cold but no lasting immunity to new fire or gasoline.",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/soaked.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "sourpuss",
    "name": "Sourpuss",
    "category": "Consumable",
    "summary": "Getting hit releases a sour yellow puff that nudges nearby attackers away.",
    "details": "Getting hit releases a sour yellow puff that nudges nearby attackers away. Obtained through eating a Lemon, and lasts 35 seconds.",
    "duration": "35 seconds",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/sourpuss.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "squeaky-clean",
    "name": "Squeaky Clean",
    "category": "Consumable",
    "summary": "Washes off gardening stink, but makes your footsteps squeak.",
    "details": "Washes off gardening stink, but makes your footsteps squeak. Obtained from using Soap, lasts 35 seconds at grade F, or 8 seconds at grade SSS.",
    "duration": "35 seconds",
    "sources": [
      {
        "label": "Soap (Consumable)",
        "href": "/items/"
      }
    ],
    "image": "/images/status-effects/squeaky-clean.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "sticky",
    "name": "Sticky",
    "category": "Consumable",
    "summary": "Enables wall climbing for this effect.",
    "details": "“Enables wall climbing for this effect. If it is switched off, it stays off. Obtainment: ‘Sticky’ is obtained from Mixing / Gardening  the Chewing Gum Item & a fruit of your choice & consuming it. The Chewing Gum item is purchasable from Big Chop",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Mixing / Gardening",
        "href": "/gardening/"
      },
      {
        "label": "Big Chop",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/sticky.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "stinky",
    "name": "Stinky",
    "category": "Consumable",
    "summary": "Releases a foul-smelling cloud” Obtainment: ‘Stinky’ is obtained from Mixing / Gardening  the Poop Item & a fruit of your choice & consuming it.",
    "details": "“Releases a foul-smelling cloud” Obtainment: ‘Stinky’ is obtained from Mixing / Gardening  the Poop Item & a fruit of your choice & consuming it. The Poop item is purchasable from Big Chop",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Mixing / Gardening",
        "href": "/gardening/"
      },
      {
        "label": "Big Chop",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/stinky.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "stress",
    "name": "Stress",
    "category": "Debuff",
    "summary": "Your next incoming skill deals more damage.",
    "details": "Your next incoming skill deals more damage. Build stress: Lyin' Eyes  attacks and correct Yes Or No? answers, up to 20 stacks. Damage: each stack adds 3% to the next skill hitting you up to 60%, or 5% per stack for 200 Balloons skills, spending stacks once and keeping the bonus through the attack’s remaining hits. Decay: one stack every 0.6 seconds after 12 seconds without another hit, extended to 20 seconds by the wearer’s Ability. Lyin' Eyes",
    "duration": "0.6 seconds",
    "stacking": "Up to 20 stacks",
    "sources": [
      {
        "label": "Lyin' Eyes",
        "href": "/stands/lyin-eyes/"
      },
      {
        "label": "200 Balloons",
        "href": "/stands/200-balloons/"
      }
    ],
    "image": "/images/status-effects/stress.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "stunned",
    "name": "Stunned",
    "category": "Crowd Control",
    "summary": "A hit briefly interrupts your actions.",
    "details": "A hit briefly interrupts your actions. Stun lasts as long as its attack specifies, with armor protecting against ordinary stun except bypassing attacks and Time Stop or Knockouts keeping you locked until those effects end.",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/stunned.webp",
    "updatedDate": "2026-12-08"
  },
  {
    "slug": "suspiciously-healthy",
    "name": "Suspiciously Healthy",
    "category": "Consumable",
    "summary": "Heals gradually outside combat whilst harmless skin-like flakes peel away.” Obtainment: ‘Suspiciously Healthy’ is obtained from Mixing / Gardening  the Tonio’s Secret Seasoning item & a fruit of your choice & consuming it.",
    "details": "“Heals gradually outside combat whilst harmless skin-like flakes peel away.” Obtainment: ‘Suspiciously Healthy’ is obtained from Mixing / Gardening  the Tonio’s Secret Seasoning item & a fruit of your choice & consuming it. The Tonio’s Secret Seasoning item is purchasable from Big Chop",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Mixing / Gardening",
        "href": "/gardening/"
      },
      {
        "label": "Big Chop",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/suspiciously-healthy.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "timestopped",
    "name": "Timestopped",
    "category": "Crowd Control",
    "summary": "Time Stop freezes your movement and actions.” Obtainment: The Timestopped effect is obtained via being on the receiving end of the ‘Timestop’ ability.",
    "details": "“Time Stop freezes your movement and actions.” Obtainment: The Timestopped effect is obtained via being on the receiving end of the ‘Timestop’ ability. Stands that can use this ability: The World: Alternative Universe Star Platinum The World",
    "duration": "For active Time Stop duration",
    "sources": [
      {
        "label": "The World: Alternative Universe",
        "href": "/stands/the-world-alternative-universe/"
      },
      {
        "label": "Star Platinum",
        "href": "/stands/star-platinum/"
      },
      {
        "label": "The World",
        "href": "/stands/the-world/"
      }
    ],
    "image": "/images/status-effects/timestopped.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "tired",
    "name": "Tired",
    "category": "Debuff",
    "summary": "Move slower and recover skills more slowly.",
    "details": "Move slower and recover skills more slowly. Movement speed falls by 15% and new skill cooldowns last 15% longer.",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/tired.webp",
    "updatedDate": "2026-12-08"
  },
  {
    "slug": "too-hot",
    "name": "Too Hot",
    "category": "Consumable",
    "summary": "Sets you on fire with the normal burning effect.” Obtainment: ‘Too Hot’ is obtained from consuming the Chili Pepper item.",
    "details": "“Sets you on fire with the normal burning effect.” Obtainment: ‘Too Hot’ is obtained from consuming the Chili Pepper item. The Chili Pepper item is grown from the ‘Chili Pepper Seed’ purchasable from Big Chop   & grown by  Gardening  .",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Big Chop",
        "href": "/gardening/"
      },
      {
        "label": "Gardening",
        "href": "/gardening/"
      }
    ],
    "image": "/images/status-effects/too-hot.webp",
    "updatedDate": "2026-11-10"
  },
  {
    "slug": "ungraceful-aging",
    "name": "Ungraceful Aging",
    "category": "Debuff",
    "summary": "Age anyone with Grateful Dead hits, with higher stacks curling posture, slowing attacks and weakening dashes.",
    "details": "Age anyone with Grateful Dead hits, with higher stacks curling posture, slowing attacks and weakening dashes. The Grateful Deadages allies and enemies, slumping posture, graying hair and paling skin while slowing attacks by up to 60% and weakening dashes by up to 80%. Players die at 100 stacks, while NPCs retain the penalties and survive the limit. STACK GROWTH Fire and heat: +4 stacks every 2 seconds Feminine torso: 10% fewer stacks gained RECOVERY Water and Cold: -4 stacks every 2 seconds After 6 seconds without new stacks: -1 every 2 seconds, or -2 while still. Drinks: remove some stacks Cleansing or death: clears aging. The Grateful Dead",
    "duration": "2 seconds",
    "stacking": "100 stacks",
    "removal": "Cleansing or death: clears aging.",
    "sources": [
      {
        "label": "The Grateful Dead",
        "href": "/stands/the-grateful-dead/"
      }
    ],
    "image": "/images/status-effects/ungraceful-aging.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "unstoppable",
    "name": "Unstoppable",
    "category": "Crowd Control",
    "summary": "Can’t be moved around.",
    "details": "Can’t be moved around. Prevent pushing, grabbing, pinning and teleporting while still taking damage.",
    "duration": "Varies / Source-based",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/unstoppable.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "weakness",
    "name": "Weakness",
    "category": "Debuff",
    "summary": "Deal less damage.",
    "details": "Deal less damage. Deal reduced damage until expiry, with the icon showing the combined reduction including Rearrange’s 25% for 8 seconds.",
    "duration": "8 seconds",
    "stacking": "Combined reduction including Rearrange’s 25% for 8 seconds",
    "sources": [
      {
        "label": "Smooth Operators",
        "href": "/stands/smooth-operators/"
      }
    ],
    "image": "/images/status-effects/weakness.webp",
    "updatedDate": "2026-12-09"
  },
  {
    "slug": "withered",
    "name": "Withered",
    "category": "Debuff",
    "summary": "Deal less damage and move slower.",
    "details": "Deal less damage and move slower. Each of up to 10 stacks reduces damage and movement speed by 2% and expires separately after 10 seconds.",
    "duration": "10 seconds",
    "stacking": "Up to 10 stacks",
    "sources": [
      {
        "label": "Combat / Status Trigger",
        "href": "/guides/combat-mechanics/"
      }
    ],
    "image": "/images/status-effects/withered.webp",
    "updatedDate": "2026-12-09"
  }
];

export const statusEffectsBySlug = new Map(statusEffects.map((s) => [s.slug, s]));
