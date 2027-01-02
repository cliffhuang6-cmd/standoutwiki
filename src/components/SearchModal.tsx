import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, Shield, ArrowRight, BookOpen, Key, Package, Sparkles } from 'lucide-react';
import { stands } from '../data/stands';
import { items } from '../data/items';
import { guides } from '../data/guides';
import { codes } from '../data/codes';
import { statusEffects } from '../data/statusEffects';

interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  category: 'Stand' | 'Item' | 'Guide' | 'Code' | 'System' | 'Status';
  url: string;
  badge?: string;
}

export default function SearchModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  // Keyboard shortcut (Ctrl+K or /)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault();
        setIsOpen(true);
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Build searchable index
  const allEntries: SearchResult[] = useMemo(() => {
    const list: SearchResult[] = [];

    // Stands
    stands.forEach((s) => {
      list.push({
        id: `stand-${s.slug}`,
        title: s.name,
        subtitle: `${s.canonicalUser} • ${s.jojoPart} • ${s.rarity}`,
        category: 'Stand',
        url: `/stands/${s.slug}/`,
        badge: s.rarity
      });
    });

    // Items
    items.forEach((item) => {
      list.push({
        id: `item-${item.slug}`,
        title: item.name,
        subtitle: `${item.category} • ${item.description.slice(0, 70)}...`,
        category: 'Item',
        url: `/items/${item.slug}/`,
        badge: item.category
      });
    });

    // Guides
    guides.forEach((g) => {
      list.push({
        id: `guide-${g.slug}`,
        title: g.title,
        subtitle: `${g.category} • ${g.readingTime}`,
        category: 'Guide',
        url: `/guides/${g.slug}/`,
        badge: g.category
      });
    });

    // Codes
    codes.forEach((c) => {
      list.push({
        id: `code-${c.code}`,
        title: c.code,
        subtitle: `Reward: ${c.reward}`,
        category: 'Code',
        url: `/codes/#${c.code}`,
        badge: c.status
      });
    });

    // Status Effects
    statusEffects.forEach((se) => {
      list.push({
        id: `status-${se.slug}`,
        title: se.name,
        subtitle: `${se.category} • ${se.summary}`,
        category: 'Status',
        url: `/status-effects/#${se.slug}`,
        badge: se.category
      });
    });

    // Key Systems
    const systems = [
      { title: 'Alternative Color Schemes (52 Entities / 157 Palettes)', url: '/alt-colors/', desc: 'Dec 30 Trello sync: Candy Cane Hammer & PLUCK 3 unlock quests, Tusk, D4C, Super Creeps & November Rain' },
      { title: 'New Year Codes & UPD 3.5 Tracker', url: '/codes/', desc: 'Active Jan 2 codes: HAPPYNEWYEARS, 30KSUBS & 2027 (310K/350K likes)' },
      { title: 'Steel Block Run (SBR) & Christmas Event Guide', url: '/steel-block-run/', desc: 'LIVE UPDATE 3 guide: San Diego–NY race, Corpse Parts, SBR Bucks, Santa Hubert & Snowblocks' },
      { title: 'Tusk (Acts 1–4 — Pinnacle)', url: '/stands/tusk/', desc: 'SBR UPDATE live Part 7 Stand: Wheelchair, Nails, Infinite Spin & Gyro Zeppeli quests' },
      { title: 'D4C (Dirty Deeds Done Dirt Cheap — Pinnacle)', url: '/stands/d4c/', desc: 'Full Dec 27 Trello kit: Parallel Worlds, Clones, Flag Grab & 5-EX Love Train!' },
      { title: '13 Saint\'s Corpse Accessories & Ringo Set', url: '/steel-block-run/#saints-corpse', desc: 'Lucy Steel (2 Corpse Parts each, all 13 unlock Love Train) & $1,000 Ringo Roadagain Set' },
      { title: '20th Century Boy (Part 7)', url: '/stands/20th-century-boy/', desc: 'SBR UPDATE live Stand: Hit Me!, Dynamite/Scatter, Quickdraw & Too Reliable' },
      { title: 'Civil War (Legendary — Part 7)', url: '/stands/civil-war/', desc: 'Full Dec 28 Trello kit: Film, 66-stud Yard, The Unlit Lamp (3 EX) & The Sin You Took On (3 EX)' },
      { title: 'Sugar Mountain? & Wrecking Ball (In Testing)', url: '/stands/#upcoming-dev', desc: 'Dec 28 Unfinished / In Testing Part 7 Trello cards — NOT live in-game yet' },
      { title: 'Scary Monsters: Prime (Part 7)', url: '/stands/scary-monsters-prime/', desc: 'SBR UPDATE live Stand; use Opal Roka for Super Creeps' },
      { title: 'Scary Monsters: Super Creeps (Mythical)', url: '/stands/scary-monsters-super-creeps/', desc: 'Opal Roka dinosaur variant: Missing Link, Silver Bullet & Full Transformations' },
      { title: 'Spin Sub-Ability (Gyro Zeppeli)', url: '/sub-abilities/#spin', desc: 'LIVE SBR UPDATE fighting style: 1,000 Dalas, 4-trial quest, Spinsengan & Rejuvenation' },
      { title: 'Candy Cane Hammer (Christmas Weapon)', url: '/items/#candy-cane-hammer', desc: 'Seasonal weapon: Jingle Smash, Santa’s Gift throw & Sweet Tooth 10 HP heal' },
      { title: 'Wrecking Ball (In Development — Part 7)', url: '/steel-block-run/', desc: 'Trello Unfinished/Testing Part 7 weapon/ability concept' },
      { title: 'Status Effects Wiki (81 Effects)', url: '/status-effects/', desc: 'Searchable Buffs, Debuffs, Elemental, Crowd Control & Injuries' },
      { title: 'To Become A Fashionista Quest', url: '/guides/to-become-a-fashionista/', desc: 'Meryl Mei Qi 13-step Builder & original accessory guide' },
      { title: 'Ghost Research Guide (+10% Buff)', url: '/guides/ghost-research/', desc: 'BDTH targets incl. Yellow Temperance, Tubular Bells & Smoke' },
      { title: 'Best Stands by Role', url: '/best-stands/', desc: 'Top PvP 1v1, Raids, PvE & Starter recommendations' },
      { title: 'Stand Comparison Tool', url: '/tools/compare/', desc: 'Compare 2-3 Stands side-by-side with movesets' },
      { title: 'Stats & Ability Scaling', url: '/stats/', desc: 'Max Level 100 (300 SP), 166 stat caps & builds' },
      { title: 'Tropic Underworld Raid (50+)', url: '/guides/tropic-underworld-raid/', desc: '7-stage walkthrough, Stand Proud (5%/90), Ihe Spear & Chip (200)' },
      { title: 'Dio\'s Castle Raid (65+)', url: '/guides/dios-castle-raid/', desc: 'Full Bruford/Tarkus/Doobie/DIO walkthrough & Shop (7–95 Tokens)' },
      { title: 'Part 6 Arrow & Pool', url: '/guides/part-6-arrow/', desc: 'Weather Report, Manhattan Transfer & published rate status' },
      { title: 'Pure Stand & Stand Proud', url: '/guides/pure-stand-mode/', desc: 'Stand Proud (+20% DMG, +15% DR, 5%/90 Tokens) & Weapon Slot' },
      { title: 'Valentine NPC & Eliminations', url: '/guides/valentine-npc/', desc: '1,000 Dalas cross-slot transfers & 5-ticket Eliminations' },
      { title: 'Catalog Ranks & Rewards', url: '/catalog/', desc: '7 Creator ranks, Builder outfit rules & Heaven\'s Door Prime' },
      { title: 'Tier List (PvP & Raid)', url: '/tier-list/', desc: 'Complete competitive Stand rankings (Dec 8–10 Hotfixes)' },
      { title: 'Stand Arrows Guide', url: '/stand-arrows/', desc: 'Mysterious, Lucky, Bizarre & Part 3/4/5/6 rates' },
      { title: 'Stand Rarity & Chances', url: '/stand-rarity/', desc: 'Bernoulli probability & roll tables' },
      { title: 'Hamon (The Ripple)', url: '/hamon/', desc: 'Lisa Lisa quest & Zeppeli Ctrl wall-climb hotfix' },
      { title: 'Vampire (Stone Mask)', url: '/vampire/', desc: 'Blood mechanics, Hypnosis 2 EX & Shadow Cloak' },
      { title: 'Rokakaka Fruit Mutations', url: '/rokakaka/', desc: 'Stand reset, bidirectional Opal Roka swaps (SP↔SPTW, TW↔TWAU, Prime↔Super Creeps) & 33 mutations' },
      { title: 'Gardening & Crops', url: '/gardening/', desc: 'Seeds, soil, water & greenhouse' },
      { title: 'Stand Storage & D\'Arby', url: '/stand-storage/', desc: 'New storage slots, 2 Stand slots & Stand Chips' },
      { title: 'Quests & NPC Directory', url: '/quests/', desc: 'Storyline, Fashionista, Clean Business, Side Quests & Bounties' },
      { title: 'Accessories & Sets', url: '/accessories/', desc: 'Synced Dec 9 Trello stats & 2-piece set bonuses' },
      { title: 'Stand Out Badges (4 Tracked)', url: '/badges/', desc: 'Active WELCOME & LEGENDARY + retired BETA #3 & DAY ONE official badges' },
      { title: 'UPDATE 2 & Hotfixes Guide', url: '/guides/update-2/', desc: 'Weather Report, Manhattan Transfer, Level 100 & Dec 8–10 fixes' },
      { title: 'Gang System & Territory', url: '/gang-wars/', desc: 'Shotgun Traps, Base Customization, 3rd Plot & wars' }
    ];
    systems.forEach((sys) => {
      list.push({
        id: `sys-${sys.title}`,
        title: sys.title,
        subtitle: sys.desc,
        category: 'System',
        url: sys.url,
        badge: 'Mechanic'
      });
    });

    return list;
  }, []);

  const filtered = useMemo(() => {
    if (!query.trim()) {
      return allEntries.slice(0, 8); // Featured default results
    }
    const q = query.toLowerCase();
    return allEntries
      .filter((item) => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q))
      .slice(0, 12);
  }, [allEntries, query]);

  return (
    <>
      {/* Search trigger button for Header / Nav */}
      <button
        onClick={() => setIsOpen(true)}
        type="button"
        className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-300 transition-colors shadow-sm"
        aria-label="Search database"
      >
        <Search className="w-4 h-4 text-emerald-700" />
        <span className="hidden sm:inline text-slate-700">Search wiki...</span>
        <span className="inline sm:hidden text-slate-700">Search</span>
        <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[11px] font-semibold text-slate-500 bg-white border border-slate-200 rounded shadow-xs">
          /
        </kbd>
      </button>

      {/* Modal Backdrop */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-slate-200 gap-3">
              <Search className="w-5 h-5 text-emerald-600 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Stands, Codes, Items, Quests, Guides..."
                className="w-full text-slate-900 placeholder-slate-400 text-base focus:outline-none"
                autoFocus
              />
              {query && (
                <button onClick={() => setQuery('')} className="p-1 text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="px-2 py-1 text-xs font-semibold text-slate-500 bg-slate-100 hover:bg-slate-200 rounded border border-slate-200"
              >
                ESC
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <div className="p-8 text-center text-slate-500">
                  <p className="text-base font-semibold">No results found for "{query}"</p>
                  <p className="text-sm mt-1 text-slate-400">Try searching for "Steel Block Run", "Tusk", "D4C", "Spin", "Scary Monsters", or "ITSCHRISTMAS".</p>
                </div>
              ) : (
                filtered.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between px-3.5 py-3 hover:bg-emerald-50/70 rounded-xl transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-slate-100 group-hover:bg-emerald-100 text-slate-600 group-hover:text-emerald-700 transition-colors">
                        {item.category === 'Stand' && <Shield className="w-4 h-4" />}
                        {item.category === 'Item' && <Package className="w-4 h-4" />}
                        {item.category === 'Guide' && <BookOpen className="w-4 h-4" />}
                        {item.category === 'Code' && <Key className="w-4 h-4" />}
                        {(item.category === 'System' || item.category === 'Status') && <Sparkles className="w-4 h-4" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 group-hover:text-emerald-900 text-sm">
                            {item.title}
                          </span>
                          {item.badge && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-slate-100 text-slate-600 group-hover:bg-emerald-200 group-hover:text-emerald-800">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-emerald-600 transition-colors shrink-0" />
                  </a>
                ))
              )}
            </div>

            {/* Footer Hint */}
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>Press <kbd className="font-semibold text-slate-700">ESC</kbd> to close</span>
              <span>Direct database index: {allEntries.length} records</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
