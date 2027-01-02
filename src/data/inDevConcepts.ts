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
  // --- Dec 2026 – Jan 2027 Rework & Part 7 Watchlist (Unfinished / In Testing / Reworking) ---
  {
    id: 'tatoo-you',
    name: 'TATOO YOU!',
    category: 'Stand',
    jojoPart: 'Part 7 — Steel Ball Run',
    status: 'In Testing',
    addedOrUpdated: '2027-01-01',
    tag: 'Jan 1 Trello • UPD 3.5 Preview',
    note: 'Updated on the official Unfinished / In Testing / Reworking list on January 1, 2027 (no description/moveset published on Trello yet). Announced in Jan 1 Update 3.5 previews alongside Sugar Mountain; excluded from live playable counts/Tier List until its official Stand card posts.',
    href: '/updates/',
  },
  {
    id: 'sugar-mountain',
    name: 'Sugar Mountain',
    category: 'Stand',
    jojoPart: 'Part 7 — Steel Ball Run',
    status: 'In Testing',
    addedOrUpdated: '2026-12-31',
    tag: 'Dec 31 Trello • UPD 3.5 Preview',
    note: 'Renamed from "Sugar Mountain?" on the official Unfinished / In Testing / Reworking list on December 31, 2026 (Part 7 label, no moveset text yet). Announced in Jan 1 Update 3.5 previews; excluded from live playable counts/Tier List until its official Stand card posts.',
    href: '/updates/',
  },
  {
    id: 'ball-breaker',
    name: 'Ball Breaker',
    category: 'Stand',
    jojoPart: 'Part 7 — Steel Ball Run',
    status: 'In Development',
    addedOrUpdated: '2027-01-01',
    tag: 'Jan 1 Trello • Upcoming Next Patch',
    note: 'Updated on the official Unfinished / In Testing / Reworking list on January 1, 2027. Update 3.5 preview notes mention Ball Breaker arriving alongside Wrecking Ball in the next patch. NOT live in-game.',
    href: '/steel-block-run/',
  },
  {
    id: 'six-pistols-rework',
    name: 'Six Pistols Rework',
    category: 'Stand',
    jojoPart: 'Part 5 — Golden Wind',
    status: 'In Testing',
    addedOrUpdated: '2027-01-01',
    tag: 'Jan 1 Trello Rework Watchlist',
    note: 'Added/updated on the official Unfinished / In Testing / Reworking list on January 1, 2027. Preview roadmap places the Six Pistols rework after Ball Breaker and Wrecking Ball. Existing Six Pistols remains live.',
    href: '/stands/six-pistols/',
  },
  {
    id: 'strength-rework',
    name: 'Strength Rework',
    category: 'Stand',
    jojoPart: 'Part 3 — Stardust Crusaders',
    status: 'In Testing',
    addedOrUpdated: '2027-01-01',
    tag: 'Jan 1 Trello Rework Watchlist',
    note: 'Updated on the official Unfinished / In Testing / Reworking list on January 1, 2027 (no rework patch text posted yet). Existing Strength remains live.',
    href: '/stands/strength/',
  },
  {
    id: 'wrecking-ball',
    name: 'Wrecking Ball',
    category: 'Weapon / Ability',
    jojoPart: 'Part 7 — Steel Ball Run',
    status: 'In Testing',
    addedOrUpdated: '2026-12-28',
    tag: 'Dec 28 Trello • Upcoming Next Patch',
    note: 'Name-only Part 7 card on the official Unfinished / In Testing / Reworking list (updated December 28, 2026; 0 description). Update 3.5 preview notes mention Wrecking Ball arriving with Ball Breaker in the next patch. NOT live in-game.',
    href: '/steel-block-run/',
  },
  {
    id: 'yellow-temperance-revamp',
    name: 'Yellow Temperance Revamp',
    category: 'Stand',
    jojoPart: 'Part 3 — Stardust Crusaders',
    status: 'In Testing',
    addedOrUpdated: '2026-12-20',
    tag: 'Reworked Dec 24 • Trello Doc Pending',
    note: 'Official 12/24/26 SBR UPDATE changelog confirms Yellow Temperance was reworked. Studio Umbra’s Trello "Yellow Temperance Revamp" card still has no published move text as of Dec 29, 2026.',
    href: '/stands/yellow-temperance/',
  },
  {
    id: '200-balloons-revamp',
    name: '200 Balloons Revamp (Maybe)',
    category: 'Stand',
    jojoPart: 'Part 9 — The JOJOLands',
    status: 'In Testing',
    addedOrUpdated: '2026-12-20',
    tag: 'Dec 20 Trello Watchlist',
    note: 'Placeholder card added to the official Unfinished / In Testing / Reworking list on December 20, 2026. Marked "(Maybe)" with no confirmed changes yet.',
    href: '/stands/200-balloons/',
  },

  // --- Previously Tracked Trello Cards ---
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
    status: 'In Testing',
    addedOrUpdated: '2027-01-01',
    tag: 'Jan 1 Trello Testing',
    note: 'Updated on the official Unfinished / In Testing / Reworking board on January 1, 2027. Excluded from live summon pools and tier lists.',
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
