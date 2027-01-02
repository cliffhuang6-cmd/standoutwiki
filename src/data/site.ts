import type { NavItem, FooterColumn } from '../types';

export const siteConfig: {
  name: string;
  shortName: string;
  domain: string;
  url: string;
  contactEmail: string;
  description: string;
  ogImage: string;
  logoUrl: string;
  iconUrl: string;
  author: string;
  twitterHandle: string;
  analytics: {
    googleAnalyticsId: string;
    microsoftClarityId: string;
    googleSearchConsoleVerification: string;
    bingWebmasterVerification: string;
    indexNowKey: string;
  };
  indexable: boolean;
  navigation: NavItem[];
  footerLinks: FooterColumn[];
} = {
  name: 'Stand Out Wiki',
  shortName: 'Stand Out Wiki',
  domain: 'standoutwiki.org',
  url: 'https://standoutwiki.org',
  contactEmail: 'contact@standoutwiki.org',
  description: 'Stand Out Wiki – Explore Roblox STAND OUT stands, movesets, tier lists, codes, arrow drop rates, items, and guides. Independent fan-made resource.',
  ogImage: 'https://standoutwiki.org/og-image.png',
  logoUrl: 'https://standoutwiki.org/images/brand/stand-out-wiki-logo.webp',
  iconUrl: 'https://standoutwiki.org/images/brand/stand-out-wiki-icon.png',
  author: 'Stand Out Wiki Editorial Team',
  twitterHandle: '@StandOutWiki',
  
  // Analytics and Verification Configuration
  analytics: {
    googleAnalyticsId: 'G-P9Q9F4LS71',
    microsoftClarityId: 'zee7d2kwl5',
    googleSearchConsoleVerification: '', // Domain property verified via DNS
    bingWebmasterVerification: '', // Verified via Domain import
    indexNowKey: '9e3bf17482a5490bb59e51cfa82d7031',
  },

  // Indexing switch: released for production indexing. Disabled only if SITE_INDEXABLE === 'false'
  indexable: (typeof process !== 'undefined' && process.env?.SITE_INDEXABLE === 'false') ? false : (import.meta.env?.SITE_INDEXABLE === 'false' ? false : true),

  navigation: [
    {
      label: 'Stands',
      href: '/stands/',
      children: [
        { label: 'All Stands Database', href: '/stands/', desc: '65 documented Stands (62 live incl. Part 7 SBR) + watchlist' },
        { label: 'Best Stands by Role', href: '/best-stands/', desc: 'Top PvP 1v1, Raids, PvE & Starter recommendations' },
        { label: 'Stand Evolution Guide', href: '/guides/evolve-stands/', desc: 'SPTW & TWAU awakening requirements' },
        { label: 'Arrows & Drop Rates', href: '/stand-arrows/', desc: 'Mysterious, Lucky, Bizarre & Focus rates' },
        { label: 'Stand Rarity & Pity Math', href: '/stand-rarity/', desc: 'Verified drop percentages & pity math' },
        { label: 'Alt Colors & Skin Quests (52/157)', href: '/alt-colors/', desc: 'Dec 30 Trello sync: 52 entities, 157 palettes & Candy Cane/PLUCK quests' },
        { label: 'Stand Storage', href: '/stand-storage/', desc: "D'Arby chips & slot management" }
      ]
    },
    {
      label: 'Tier List',
      href: '/tier-list/',
      badge: 'Ranked'
    },
    {
      label: 'Codes',
      href: '/codes/',
      badge: 'Active'
    },
    {
      label: 'Items & Systems',
      href: '/items/',
      children: [
        { label: 'Status Effects Wiki (81)', href: '/status-effects/', desc: 'Buffs, Debuffs, Elemental & Limb Injury database' },
        { label: 'Items & Materials (40)', href: '/items/', desc: 'Corpse Part, SBR Bucks, Candy Cane Hammer (3 skin quests) & Part 6 Arrow' },
        { label: 'Catalog & Supporter Perks', href: '/catalog/', desc: '7 Creator ranks, Builder rule & Heaven\'s Door Prime' },
        { label: 'Stats & Ability Scaling', href: '/stats/', desc: 'Max Level 100 scaling, 300 SP & Archive caps' },
        { label: 'Quests & NPC Directory (87)', href: '/quests/', desc: 'Fashionista, Clean Business, 54 Chapters & Bounties' },
        { label: 'Rokakaka Mutations', href: '/rokakaka/', desc: 'Stand reset mechanics & 33 mutations' },
        { label: 'Accessories & Sets', href: '/accessories/', desc: '13 Saint\'s Corpse, Ringo Set & 121 accessories synced' },
        { label: 'Gardening System', href: '/gardening/', desc: 'Crops, soil, watering & greenhouse' },
        { label: 'Sub-Abilities & Styles', href: '/sub-abilities/', desc: 'Spin (Gyro Zeppeli), Hamon, Vampire & Stand Proud' },
        { label: 'Badges Database (4)', href: '/badges/', desc: 'Active WELCOME & LEGENDARY + retired BETA #3 & DAY ONE' },
        { label: 'Gang System & Territory', href: '/gang-wars/', desc: 'Shotgun traps, 3rd Plot, baseless raids & perks' },
        { label: 'Gamepasses & Shop', href: '/gamepasses/', desc: 'Part 6 Bundle, Robux Slot 3 & Builder Quest' }
      ]
    },
    {
      label: 'Tools',
      href: '/tools/',
      children: [
        { label: 'Stand Comparison Tool', href: '/tools/compare/', desc: 'Compare 2-3 Stands side-by-side with full movesets' },
        { label: 'Tools Hub Directory', href: '/tools/', desc: 'All interactive calculators & simulators' },
        { label: 'Arrow Probability Calc', href: '/tools/#calculator', desc: 'Bernoulli odds incl. Part 6 Arrow disclaimer' },
        { label: '300-Point Build Maker', href: '/tools/#build-maker', desc: 'Max Level 100 stat simulator (300 SP)' },
        { label: 'Rokakaka Mutation Mixer', href: '/tools/#mixer', desc: '33 mutation formulas & garden seeds' }
      ]
    },
    {
      label: 'Guides',
      href: '/guides/',
      children: [
        { label: 'Steel Block Run & Xmas', href: '/steel-block-run/', desc: 'LIVE UPDATE 3 guide: SBR mode, Tusk, D4C, Spin & Santa Hubert' },
        { label: 'Guides Hub (49)', href: '/guides/', desc: 'All walkthroughs and progression guides' },
        { label: 'Fashionista Quest (Meryl)', href: '/guides/to-become-a-fashionista/', desc: '13-step IKO IKO Builder & Pink Dark Boy guide' },
        { label: 'Ghost Research (+10%)', href: '/guides/ghost-research/', desc: 'Yellow Temperance, Tubular Bells & Smoke targets' },
        { label: 'UPDATE 2 & Hotfixes', href: '/guides/update-2/', desc: 'Weather Report, Lv100 Cap & Dec 8–10 Hotfixes' },
        { label: 'Tropic Underworld (50+)', href: '/guides/tropic-underworld-raid/', desc: '7-stage walkthrough, Stand Proud (90) & Shop' },
        { label: 'Dio\'s Castle Raid (65+)', href: '/guides/dios-castle-raid/', desc: 'Full Bruford/Tarkus/Doobie/DIO route & Shop' },
        { label: 'Part 6 Arrow & Pool', href: '/guides/part-6-arrow/', desc: 'Weather Report & Manhattan Transfer pool status' },
        { label: 'Pure Stand & Stand Proud', href: '/guides/pure-stand-mode/', desc: 'Stand Proud stats (+20% DMG) & 5%/90 Token unlock' },
        { label: 'Valentine NPC & Tickets', href: '/guides/valentine-npc/', desc: '2-Ticket Invasions, 2v2 ELO & 1,000 Dalas transfers' },
        { label: 'Nijimura House Raid (25+)', href: '/guides/nijimura-house-raid/', desc: 'Okuyasu Money Sign, Keicho & Token Shop guide' },
        { label: 'Part 4 Focus Arrow Guide', href: '/guides/part-4-arrow/', desc: 'Crafting, Affordable Bamboozle & 5% Crazy Diamond odds' },
        { label: 'Wandering Trader Guide', href: '/guides/wandering-trader/', desc: 'Docks spawns, Arrow trades & Merchant Set' },
        { label: 'Six Eyes & Tinfoil Guide', href: '/guides/six-eyes/', desc: 'The Honored One quest & Doom Repeller craft' },
        { label: 'Bad Company Rework', href: '/guides/bad-company-rework/', desc: 'Squad overhaul, 180-stud Maneuver & Airstrike' },
        { label: 'Storyline Walkthrough', href: '/guides/storyline/', desc: 'Full 54-chapter campaign walkthrough' },
        { label: 'Highway Star Raid Guide', href: '/guides/highway-star-raid/', desc: 'Tunnel chase, Yuya boss & loot table' },
        { label: '77 Rings Raid Guide', href: '/guides/77-rings-raid/', desc: 'Part 1 Dio shrine boss, DIO\'s Diary & Pluck' },
        { label: 'Side Quests Guide', href: '/guides/side-quests/', desc: 'Fashionista, Clean Business & optional missions' },
        { label: 'Daily Bounties Guide', href: '/guides/bounties/', desc: 'Magnus Lighter, Missing Frog & bounties' },
        { label: 'Secret Stands & Unlocks', href: '/guides/secret-stands/', desc: 'Alternative Universe, Jojosapiens & Prime' },
        { label: 'Combat Mechanics & Parry', href: '/guides/combat-mechanics/', desc: '0.12s parry, Posture & Dec 8–10 combat rules' },
        { label: 'Beginner Starter Guide', href: '/guides/beginner-guide/', desc: 'Starter tutorial & first hour guide' },
        { label: 'Controls & Keybinds', href: '/guides/controls/', desc: 'PC, Mobile & Controller keybinds + gun M1 toggle' },
        { label: 'Level Up Fast (1-100)', href: '/guides/level-up-fast/', desc: 'Optimal EXP loop to Level 100 (300 SP)' },
        { label: 'Ranked Mode & 2v2 ELO', href: '/guides/ranked-mode/', desc: '2v2 Double Win ELO, 300-pt Spread & Dolly Dagger' },
        { label: 'Car Tuning & Garage', href: '/guides/car-tuning/', desc: 'Vehicle upgrades, armor & self-destruct' }
      ]
    }
  ],

  footerLinks: [
    {
      title: 'Stands & Strategy',
      links: [
        { label: 'All Stands Database', href: '/stands/' },
        { label: 'Best Stands by Role', href: '/best-stands/' },
        { label: 'Stand Comparison Tool', href: '/tools/compare/' },
        { label: 'PvP & PvE Tier List', href: '/tier-list/' },
        { label: 'Stand Evolution Guide', href: '/guides/evolve-stands/' },
        { label: 'Arrows & Drop Rates', href: '/stand-arrows/' },
        { label: 'Stand Rarity & Pity', href: '/stand-rarity/' },
        { label: 'Stand Storage', href: '/stand-storage/' }
      ]
    },
    {
      title: 'Game Systems & Items',
      links: [
        { label: 'Stand Out Codes', href: '/codes/' },
        { label: 'Stand Out Badges (4)', href: '/badges/' },
        { label: 'Status Effects Wiki (81)', href: '/status-effects/' },
        { label: 'Items & Materials (40)', href: '/items/' },
        { label: 'Catalog Ranks & Rewards', href: '/catalog/' },
        { label: 'Stats & Ability Scaling', href: '/stats/' },
        { label: 'Quests & NPC Directory', href: '/quests/' },
        { label: 'Rokakaka Mutations', href: '/rokakaka/' },
        { label: 'Accessories & Sets', href: '/accessories/' },
        { label: 'Gardening System', href: '/gardening/' },
        { label: 'Sub-Abilities & Styles', href: '/sub-abilities/' },
        { label: 'Gang Wars & Territory', href: '/gang-wars/' },
        { label: 'Gamepasses & Shop', href: '/gamepasses/' }
      ]
    },
    {
      title: 'Guides & Walkthroughs',
      links: [
        { label: 'Steel Block Run & Xmas', href: '/steel-block-run/' },
        { label: 'UPDATE 2 Patch Guide', href: '/guides/update-2/' },
        { label: 'To Become A Fashionista', href: '/guides/to-become-a-fashionista/' },
        { label: 'Ghost Research Guide', href: '/guides/ghost-research/' },
        { label: 'Tropic Underworld (50+)', href: '/guides/tropic-underworld-raid/' },
        { label: 'Dio\'s Castle Raid (65+)', href: '/guides/dios-castle-raid/' },
        { label: 'Part 6 Arrow & Pool', href: '/guides/part-6-arrow/' },
        { label: 'Pure Stand & Stand Proud', href: '/guides/pure-stand-mode/' },
        { label: '77 Rings Raid Guide', href: '/guides/77-rings-raid/' },
        { label: 'Fast Leveling (1-100)', href: '/guides/level-up-fast/' },
        { label: 'Combat Mechanics & Parry', href: '/guides/combat-mechanics/' },
        { label: 'Full Storyline Walkthrough', href: '/guides/storyline/' },
        { label: 'Highway Star Raid Guide', href: '/guides/highway-star-raid/' },
        { label: 'Side Quests & Bounties', href: '/guides/side-quests/' },
        { label: 'Secret Stands & Unlocks', href: '/guides/secret-stands/' },
        { label: 'Raids & Dungeons', href: '/guides/raids/' },
        { label: 'World Bosses & Drops', href: '/guides/bosses/' }
      ]
    },
    {
      title: 'About & Information',
      links: [
        { label: 'Tools Directory', href: '/tools/' },
        { label: 'About Us', href: '/about/' },
        { label: 'Contact & Feedback', href: '/contact/' },
        { label: 'Privacy Policy', href: '/privacy/' },
        { label: 'Terms of Service', href: '/terms/' },
        { label: 'Patch Notes & Updates', href: '/updates/' },
        { label: 'Trello Board Directory', href: '/trello/' },
        { label: 'Game FAQ', href: '/faq/' }
      ]
    }
  ]
};
