export type InDevCategory = 'Stand' | 'Sub-Ability' | 'Weapon / Ability' | 'Event / Mode';

export interface InDevConcept {
  id: string;
  name: string;
  category: InDevCategory;
  jojoPart: string;
  status: 'In Testing' | 'In Development' | 'Unreleased Roster' | 'Delayed Concept';
  addedOrUpdated: string;
  tag: string;
  note: string;
  href?: string;
  rarityPreview?: string;
}

/**
 * Unreleased concepts tracked from Studio Umbra's official Trello
 * ("Unfinished / In Testing / Reworking" list).
 *
 * NOTE: Historical vaulted Stand kits (Cat Size, John Rod, West End Girl) are tracked
 * separately in src/data/stands.ts under status: 'Historical' and excluded here so
 * counts never double-count. None of these items belong in live Arrow pools, Tier Lists,
 * probability calculators, or the live playable Stand count.
 */
export const inDevConcepts: InDevConcept[] = [
  // --- Dec 14, 2026 Part 7 Additions (4 name-only Trello cards) ---
  {
    id: 'tusk',
    name: 'Tusk',
    category: 'Stand',
    jojoPart: 'Part 7 — Steel Ball Run',
    status: 'In Development',
    addedOrUpdated: '2026-12-14',
    tag: 'Dec 14 Trello Preview • Pinnacle',
    rarityPreview: 'Pinnacle (Preview Card)',
    note: 'Name-only card added to the official Unfinished / In Testing / Reworking list on December 14, 2026 ahead of the Steel Block Run & Christmas preview. No moveset, damage, drop rate, or obtainment method is confirmed yet.',
    href: '/steel-block-run/#tusk',
  },
  {
    id: 'd4c',
    name: 'Dirty Deeds Done Dirt Cheap (D4C)',
    category: 'Stand',
    jojoPart: 'Part 7 — Steel Ball Run',
    status: 'In Development',
    addedOrUpdated: '2026-12-14',
    tag: 'Dec 14 Trello Preview • Pinnacle',
    rarityPreview: 'Pinnacle (Preview Card)',
    note: 'Name-only card added to the official Unfinished / In Testing / Reworking list on December 14, 2026 alongside the Steel Block Run & Christmas Event preview. Not yet playable or rollable.',
    href: '/steel-block-run/#d4c',
  },
  {
    id: 'wrecking-ball',
    name: 'Wrecking Ball',
    category: 'Weapon / Ability',
    jojoPart: 'Part 7 — Steel Ball Run',
    status: 'In Development',
    addedOrUpdated: '2026-12-14',
    tag: 'Dec 14 Trello Preview • Part 7',
    note: 'Name-only Part 7 concept card added on December 14, 2026 to Unfinished / In Testing / Reworking. Final item/ability classification, moves, and unlock method remain unconfirmed.',
    href: '/steel-block-run/#wrecking-ball',
  },
  {
    id: 'spin',
    name: 'Spin',
    category: 'Sub-Ability',
    jojoPart: 'Part 7 — Steel Ball Run',
    status: 'In Development',
    addedOrUpdated: '2026-12-14',
    tag: 'Dec 14 Trello Preview • Part 7 Style',
    note: 'Name-only Part 7 rotational style card added on December 14, 2026 to Unfinished / In Testing / Reworking. Trainers, quest steps, and skill interactions are not yet published.',
    href: '/steel-block-run/#spin',
  },

  // --- Previously Tracked Trello Cards (14 baseline cards) ---
  {
    id: 'steel-block-run',
    name: 'Steel Block Run',
    category: 'Event / Mode',
    jojoPart: 'Part 7 — Steel Ball Run',
    status: 'In Testing',
    addedOrUpdated: '2026-12-07',
    tag: 'Official Roblox Event • Date TBA',
    note: 'Renamed from Steel Ball Run to Steel Block Run on the official Trello board (Dec 7) and listed on Roblox as the upcoming holiday event ("STEEL BLOCK RUN — AND CHRISTMAS EVENT!"). Exact launch time remains TBA.',
    href: '/steel-block-run/',
  },
  {
    id: 'hierophant-green',
    name: 'Hierophant Green',
    category: 'Stand',
    jojoPart: 'Part 3 — Stardust Crusaders',
    status: 'In Testing',
    addedOrUpdated: '2026-12-04',
    tag: 'Trello Dev Watchlist',
    note: 'Listed on the official Unfinished / In Testing / Reworking board (Dec 4 card update). Excluded from live Part 3 Arrow pools and playable roster counts.',
  },
  {
    id: 'metallica',
    name: 'Metallica',
    category: 'Stand',
    jojoPart: 'Part 5 — Golden Wind',
    status: 'Unreleased Roster',
    addedOrUpdated: '2026-12-09',
    tag: 'Dec 9 Visual Preview',
    note: 'Visual preview card updated on the official Testing board on December 9, 2026. Not live in Part 5 Arrow pools.',
  },
  {
    id: 'rock-human',
    name: 'Rock Human',
    category: 'Sub-Ability',
    jojoPart: 'Part 8 — JoJolion',
    status: 'Unreleased Roster',
    addedOrUpdated: '2026-11-24',
    tag: 'Part 8 Placeholder',
    note: 'Placeholder concept card added November 24, 2026 with a Part 8 label. No moveset, unlock quest, or release date published yet.',
    href: '/sub-abilities/',
  },
  {
    id: 'sticky-fingers',
    name: 'Sticky Fingers',
    category: 'Stand',
    jojoPart: 'Part 5 — Golden Wind',
    status: 'Unreleased Roster',
    addedOrUpdated: '2026-12-04',
    tag: 'Trello Dev Concept',
    note: 'Tracked on the Unfinished / In Testing / Reworking board. Excluded from live summon pools and tier lists.',
  },
  {
    id: 'pearl-jam',
    name: 'Pearl Jam',
    category: 'Stand',
    jojoPart: 'Part 4 — Diamond is Unbreakable',
    status: 'Unreleased Roster',
    addedOrUpdated: '2026-12-04',
    tag: 'Trello Dev Concept',
    note: 'Tracked on the Unfinished / In Testing / Reworking board. Excluded from live summon pools and tier lists.',
  },
  {
    id: 'dark-blue-moon',
    name: 'Dark Blue Moon',
    category: 'Stand',
    jojoPart: 'Part 3 — Stardust Crusaders',
    status: 'Unreleased Roster',
    addedOrUpdated: '2026-12-04',
    tag: 'Trello Dev Concept',
    note: 'Tracked on the Unfinished / In Testing / Reworking board. Excluded from live summon pools and tier lists.',
  },
  {
    id: 'doggy-style',
    name: 'Doggy Style',
    category: 'Stand',
    jojoPart: 'Part 8 — JoJolion',
    status: 'Unreleased Roster',
    addedOrUpdated: '2026-12-04',
    tag: 'Trello Dev Concept',
    note: 'Tracked on the Unfinished / In Testing / Reworking board. Excluded from live summon pools and tier lists.',
  },
  {
    id: 'in-a-silent-way',
    name: 'In a Silent Way',
    category: 'Stand',
    jojoPart: 'Part 7 — Steel Ball Run',
    status: 'Unreleased Roster',
    addedOrUpdated: '2026-12-04',
    tag: 'Trello Dev Concept',
    note: 'Tracked on the Unfinished / In Testing / Reworking board. Excluded from live summon pools and tier lists.',
  },
  {
    id: 'eclipse-eight',
    name: 'Eclipse Eight',
    category: 'Stand',
    jojoPart: 'Concept / Original',
    status: 'Unreleased Roster',
    addedOrUpdated: '2026-12-04',
    tag: 'Trello Dev Concept',
    note: 'Tracked on the Unfinished / In Testing / Reworking board. Excluded from live summon pools and tier lists.',
  },
  {
    id: 'anubis',
    name: 'Anubis',
    category: 'Stand',
    jojoPart: 'Part 3 — Stardust Crusaders',
    status: 'Unreleased Roster',
    addedOrUpdated: '2026-12-04',
    tag: 'Trello Dev Concept',
    note: 'Tracked on the Unfinished / In Testing / Reworking board. Excluded from live summon pools and tier lists.',
  },
  {
    id: 'whitesnake',
    name: 'Whitesnake',
    category: 'Stand',
    jojoPart: 'Part 6 — Stone Ocean',
    status: 'Delayed Concept',
    addedOrUpdated: '2026-12-04',
    tag: 'Delayed / Long-Term',
    note: 'Tracked on the development board as a delayed Part 6 concept; not in live Part 6 Focus Arrow pools.',
  },
  {
    id: 'c-moon',
    name: 'C-Moon',
    category: 'Stand',
    jojoPart: 'Part 6 — Stone Ocean',
    status: 'Delayed Concept',
    addedOrUpdated: '2026-12-04',
    tag: 'Delayed / Long-Term',
    note: 'Tracked on the development board as a delayed Part 6 concept; not in live Part 6 Focus Arrow pools.',
  },
  {
    id: 'made-in-heaven',
    name: 'Made in Heaven',
    category: 'Stand',
    jojoPart: 'Part 6 — Stone Ocean',
    status: 'Delayed Concept',
    addedOrUpdated: '2026-12-04',
    tag: 'Not Getting Added Anytime Soon',
    note: 'Explicitly labeled "(NOT GETTING ADDED ANYTIME SOON)" on the official development board—tracked for transparency only.',
  },
];

// Dynamically derived summary counts (never hardcoded)
export const inDevSummary = {
  total: inDevConcepts.length,
  stands: inDevConcepts.filter((c) => c.category === 'Stand').length,
  subAbilities: inDevConcepts.filter((c) => c.category === 'Sub-Ability').length,
  weaponsAndAbilities: inDevConcepts.filter((c) => c.category === 'Weapon / Ability').length,
  eventsAndModes: inDevConcepts.filter((c) => c.category === 'Event / Mode').length,
  dec14Part7: inDevConcepts.filter((c) => c.addedOrUpdated === '2026-12-14'),
};
