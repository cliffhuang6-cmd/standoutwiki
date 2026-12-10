import React, { useState, useEffect, useMemo } from 'react';
import { Shield, Zap, Heart, RotateCcw, Save, Share2, Check, Award, Sparkles } from 'lucide-react';
import { stands } from '../data/stands';
import { accessories } from '../data/accessories';

const MAX_LEVEL = 100;
const MIN_LEVEL = 1;
const POINTS_PER_LEVEL = 3;
const SINGLE_STAT_CAP = 166; // Live single-stat cap verified from Nov 16 patch & Dec 6 Archive notes

const SUB_ABILITIES = [
  { id: 'none', name: 'None (Pure Stand / Universal Mode)', desc: 'Unlocks Stand Proud (Lv50+) and UPDATE 2 Universal Stand Mode / Weapon use (no weapon skills)' },
  { id: 'hamon-jonathan', name: 'Hamon: Jonathan Path', desc: 'Half breathing/dash perks with Stand active; ripple no longer applies on Stand M1s' },
  { id: 'hamon-caesar', name: 'Hamon: Caesar Path', desc: 'Bubble Launcher/Cutter/Barrier; 50% sub-ability damage during Stand barrages' },
  { id: 'hamon-zeppeli', name: 'Hamon: Zeppeli Path', desc: 'UPDATE 2 reworked Sendo Hamon Overdrive; Space-jump wall walk & puddle ripple tracking' },
  { id: 'vampire', name: 'Vampire (Stone Mask)', desc: 'UPDATE 2: 2-EX Hypnosis, 50-Chilled Vaporization, higher PvP blood regen & 50% hybrid dash' }
];

export default function BuildMaker() {
  const [characterLevel, setCharacterLevel] = useState(MAX_LEVEL);
  const [selectedStandSlug, setSelectedStandSlug] = useState('weather-report');
  const [selectedSubAbility, setSelectedSubAbility] = useState('hamon-caesar');
  const [healthPoints, setHealthPoints] = useState(84);
  const [damagePoints, setDamagePoints] = useState(50);
  const [abilityPoints, setAbilityPoints] = useState(166);
  const [selectedJacket, setSelectedJacket] = useState('weather-report-s-jacket');
  const [selectedPants, setSelectedPants] = useState('weather-report-s-pants');
  const [copiedLink, setCopiedLink] = useState(false);
  const [savedLocally, setSavedLocally] = useState(false);

  const clampStatsToCap = (lvl: number, h: number, d: number, a: number) => {
    const budget = Math.max(MIN_LEVEL, Math.min(MAX_LEVEL, lvl)) * POINTS_PER_LEVEL;
    let ch = Math.max(0, Math.min(SINGLE_STAT_CAP, h));
    let cd = Math.max(0, Math.min(SINGLE_STAT_CAP, d));
    let ca = Math.max(0, Math.min(SINGLE_STAT_CAP, a));
    let excess = ch + cd + ca - budget;
    while (excess > 0) {
      if (ca >= ch && ca >= cd && ca > 0) { const cut = Math.min(excess, ca); ca -= cut; excess -= cut; }
      else if (cd >= ch && cd > 0) { const cut = Math.min(excess, cd); cd -= cut; excess -= cut; }
      else if (ch > 0) { const cut = Math.min(excess, ch); ch -= cut; excess -= cut; }
      else break;
    }
    return [ch, cd, ca] as const;
  };

  // Initialize from URL search params (fallback to saved build if present)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const hasParams = params.has('stand') || params.has('h') || params.has('d') || params.has('a') || params.has('l');
    if (hasParams) {
      const stand = params.get('stand');
      const lvlParam = parseInt(params.get('l') || '');
      const hParam = parseInt(params.get('h') || '');
      const dParam = parseInt(params.get('d') || '');
      const aParam = parseInt(params.get('a') || '');
      const sub = params.get('sub');
      const jacket = params.get('jacket');
      const pants = params.get('pants');

      const resolvedLevel = !isNaN(lvlParam) ? Math.max(MIN_LEVEL, Math.min(MAX_LEVEL, lvlParam)) : MAX_LEVEL;
      setCharacterLevel(resolvedLevel);
      if (stand && stands.some((s) => s.slug === stand)) setSelectedStandSlug(stand);
      if (sub && SUB_ABILITIES.some((s) => s.id === sub)) setSelectedSubAbility(sub);
      if (jacket && accessories.some((a) => a.slug === jacket)) setSelectedJacket(jacket);
      if (pants && accessories.some((a) => a.slug === pants)) setSelectedPants(pants);

      const matchedStand = stands.find((s) => s.slug === stand);
      const [nh, nd, na] = clampStatsToCap(
        resolvedLevel,
        !isNaN(hParam) ? hParam : (matchedStand?.recommendedBuild.points.health ?? 84),
        !isNaN(dParam) ? dParam : (matchedStand?.recommendedBuild.points.damage ?? 50),
        !isNaN(aParam) ? aParam : (matchedStand?.recommendedBuild.points.ability ?? 166)
      );
      setHealthPoints(nh);
      setDamagePoints(nd);
      setAbilityPoints(na);
    } else {
      try {
        const raw = localStorage.getItem('standout_custom_build');
        if (raw) {
          const saved = JSON.parse(raw);
          const lvl = typeof saved.level === 'number' ? Math.max(MIN_LEVEL, Math.min(MAX_LEVEL, saved.level)) : MAX_LEVEL;
          setCharacterLevel(lvl);
          if (saved.stand && stands.some((s) => s.slug === saved.stand)) setSelectedStandSlug(saved.stand);
          if (saved.subAbility && SUB_ABILITIES.some((s) => s.id === saved.subAbility)) setSelectedSubAbility(saved.subAbility);
          if (saved.jacket && accessories.some((a) => a.slug === saved.jacket)) setSelectedJacket(saved.jacket);
          if (saved.pants && accessories.some((a) => a.slug === saved.pants)) setSelectedPants(saved.pants);
          if (typeof saved.health === 'number' && typeof saved.damage === 'number' && typeof saved.ability === 'number') {
            const [nh, nd, na] = clampStatsToCap(lvl, saved.health, saved.damage, saved.ability);
            setHealthPoints(nh);
            setDamagePoints(nd);
            setAbilityPoints(na);
          }
        }
      } catch {
        // ignore storage errors
      }
    }
  }, []);

  const maxStatPoints = characterLevel * POINTS_PER_LEVEL;
  const totalUsedPoints = healthPoints + damagePoints + abilityPoints;
  const remainingPoints = maxStatPoints - totalUsedPoints;

  const currentStand = useMemo(() => {
    return stands.find((s) => s.slug === selectedStandSlug) || stands[0];
  }, [selectedStandSlug]);

  // Gear bonus calculations
  const jacketItem = useMemo(() => accessories.find((a) => a.slug === selectedJacket), [selectedJacket]);
  const pantsItem = useMemo(() => accessories.find((a) => a.slug === selectedPants), [selectedPants]);

  const activeSetBonus = useMemo(() => {
    if (!jacketItem || !pantsItem) return null;
    if (jacketItem.slug === 'weather-report-s-jacket' && pantsItem.slug === 'weather-report-s-pants') {
      return { name: 'Weather Report Set', bonusAbility: 0, desc: 'Heavy Weather EX cost -1 Bar (4 -> 3 EX) + 10% Combined Elemental Damage!' };
    }
    if (jacketItem.slug === 'dio-brando-s-jacket-part-1' && pantsItem.slug === 'dio-brando-s-pants-part-1') {
      return { name: 'Dio Brando (Part 1) Set', bonusAbility: 13, desc: '+13 Bonus Ability, Blood Bank +15 & +10% Combined Blood Gain' };
    }
    if (jacketItem.slug === 'johngalli-a-shirt' && pantsItem.slug === 'johngalli-a-pants') {
      return { name: 'Johngalli A. Sniper Set', bonusAbility: 0, desc: '+20% Stand Pilot Range +5% Bullet Damage +8% Bullet Resistance' };
    }
    if (jacketItem.slug === 'metallica-jacket' && pantsItem.slug === 'metallica-pants') {
      return { name: 'Risotto / Metallica Set', bonusAbility: 0, desc: '+15% Bleed Damage, +10% Hunter Pay, +1 Invader Token' };
    }
    if (jacketItem.slug === 'bruford-s-armor' && pantsItem.slug === 'bruford-s-leggings') {
      return { name: 'Bruford Pluck Set', bonusAbility: 0, desc: 'Pluck M1 Speed +15% & +10% Combined Blade Damage' };
    }
    if (jacketItem.slug === 'doobie-s-jacket' && pantsItem.slug === 'doobie-s-pants') {
      return { name: 'Doobie Set', bonusAbility: 0, desc: 'Full Set Passive: Snake Bite (+Knockback Resist & -Debuff Duration)' };
    }
    if (jacketItem.slug === 'ungalo-shirt' && pantsItem.slug === 'ungalo-pants') {
      return { name: 'Ungalo Set', bonusAbility: 0, desc: '+3% Status Effect Avoid Chance (+5% Walk Speed & Jump Boost)' };
    }
    if (jacketItem.slug === 'dio-s-jacket' && pantsItem.slug === 'dio-s-pants') {
      return { name: "DIO's World Set (Part 3)", bonusAbility: 13, desc: '+13 Bonus Ability, +2 Seconds on Full Time Stop Duration & +25% Vampire Regen (Trello Dec 9 synced)' };
    }
    if (jacketItem.slug === 'jotaro-s-jacket' && pantsItem.slug === 'jotaro-s-pants') {
      return { name: 'Stardust Crusader Set (Part 3)', bonusAbility: 10, bonusDamagePct: 10, desc: '+10 Bonus Ability, +10% Rage Finish Damage, +15% EX Gain & +1s Time Stop Duration (Trello Dec 9 synced)' };
    }
    if (jacketItem.slug === 'rohan-s-jacket' && pantsItem.slug === 'rohan-s-pants') {
      return { name: 'Mangaka Elite Set', bonusAbility: 10, desc: '+10 Bonus Ability, +12% Recovery, +5% Money Earned & +10% Daga Kotowaru' };
    }
    if (jacketItem.slug === 'enrico-s-jacket' && pantsItem.slug === 'enrico-s-pants') {
      return { name: "Pucci's Disciple Set", bonusWalkspeedPct: 15, desc: '+15% Base Walkspeed' };
    }
    if (jacketItem.slug === 'swat-jacket' && pantsItem.slug === 'swat-pants') {
      return { name: 'SWAT Tactical Set', bonusResistPct: 5, desc: '+5% Damage Resistance' };
    }
    if (jacketItem.slug === 'd-arby-s-jacket' && pantsItem.slug === 'd-arby-s-pants') {
      return { name: "D'Arby High-Roller Set", bonusMoneyPct: 5, desc: '+5% Money Earned & +5% Purchase Discount (Trello Dec 9 synced)' };
    }
    if (jacketItem.slug === 'shigechi-s-jacket' && pantsItem.slug === 'shigechi-s-pants') {
      return { name: 'Harvest Greed Set', bonusAbility: 0, desc: '+10% Money & Loot Yield' };
    }
    if (jacketItem.slug === 'ningbo-s-jacket' && pantsItem.slug === 'ningbo-s-pants') {
      return { name: 'Ningbo Fireproof Set', bonusResistPct: 10, bonusAbility: 0, desc: '+15% Fire Resistance & +10% Damage Resistance (Trello Dec 9 synced)' };
    }
    if (jacketItem.slug === 'paco-s-jacket' && pantsItem.slug === 'paco-s-pants') {
      return { name: 'Paco Set', bonusAbility: 0, desc: '+5% EX Gain, +25% Parry Window, +8% Fist Damage & +5% Hustle Drain Reduction' };
    }
    if (jacketItem.slug === 'blackmore-s-jacket' && pantsItem.slug === 'blackmore-s-pants') {
      return { name: 'Blackmore Set', bonusAbility: 0, desc: '+10% Stand Water Damage & +5% Soaked Duration on You' };
    }
    if (jacketItem.slug === 'charming-man-s-jacket' && pantsItem.slug === 'charming-man-s-pants') {
      return { name: 'Charming Man Set', bonusAbility: 0, desc: '+8% Parry Window, +10% Blade Damage & +2% Ability Attack Speed' };
    }
    if (jacketItem.slug === 'howler-s-jacket' && pantsItem.slug === 'howler-s-pants') {
      return { name: 'Howler Set', bonusAbility: 0, desc: '+10% Fog Damage' };
    }
    return null;
  }, [jacketItem, pantsItem]);

  // Total stat aggregations
  const finalHealth = healthPoints + (jacketItem?.bonuses.health || 0) + (pantsItem?.bonuses.health || 0);
  const finalDamage = damagePoints + (jacketItem?.bonuses.damage || 0) + (pantsItem?.bonuses.damage || 0);
  const finalAbility = abilityPoints + (jacketItem?.bonuses.ability || 0) + (pantsItem?.bonuses.ability || 0) + (activeSetBonus?.bonusAbility || 0);

  const handleLevelChange = (newLevel: number) => {
    const clampedLevel = Math.max(MIN_LEVEL, Math.min(MAX_LEVEL, newLevel));
    setCharacterLevel(clampedLevel);
    const [nh, nd, na] = clampStatsToCap(clampedLevel, healthPoints, damagePoints, abilityPoints);
    setHealthPoints(nh);
    setDamagePoints(nd);
    setAbilityPoints(na);
  };

  const handlePointChange = (setter: (n: number) => void, current: number, delta: number) => {
    const target = current + delta;
    if (target < 0) return;
    if (target > SINGLE_STAT_CAP) return;
    if (delta > 0 && remainingPoints < delta) return;
    setter(target);
  };

  const loadRecommendedForStand = () => {
    const rec = currentStand.recommendedBuild.points;
    setCharacterLevel(MAX_LEVEL);
    const [nh, nd, na] = clampStatsToCap(MAX_LEVEL, rec.health, rec.damage, rec.ability);
    setHealthPoints(nh);
    setDamagePoints(nd);
    setAbilityPoints(na);
  };

  const resetBuild = () => {
    const each = Math.min(SINGLE_STAT_CAP, Math.floor(maxStatPoints / 3));
    const rem = maxStatPoints - each * 3;
    setHealthPoints(each + (rem > 0 ? 1 : 0));
    setDamagePoints(each + (rem > 1 ? 1 : 0));
    setAbilityPoints(each);
  };

  const copyShareLink = () => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('stand', selectedStandSlug);
    url.searchParams.set('l', characterLevel.toString());
    url.searchParams.set('h', healthPoints.toString());
    url.searchParams.set('d', damagePoints.toString());
    url.searchParams.set('a', abilityPoints.toString());
    url.searchParams.set('sub', selectedSubAbility);
    url.searchParams.set('jacket', selectedJacket);
    url.searchParams.set('pants', selectedPants);
    navigator.clipboard.writeText(url.toString());
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const saveToLocal = () => {
    if (typeof window === 'undefined') return;
    const buildData = {
      level: characterLevel,
      stand: selectedStandSlug,
      health: healthPoints,
      damage: damagePoints,
      ability: abilityPoints,
      subAbility: selectedSubAbility,
      jacket: selectedJacket,
      pants: selectedPants
    };
    localStorage.setItem('standout_custom_build', JSON.stringify(buildData));
    setSavedLocally(true);
    setTimeout(() => setSavedLocally(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden" id="build-maker">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-900 to-slate-900 px-6 py-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
            <Sparkles className="w-4 h-4" />
            Interactive Stat Simulator
          </div>
          <h3 className="text-xl font-black tracking-tight mt-0.5">Stand Out Character Build &amp; Stats Maker</h3>
          <p className="text-xs text-emerald-200">Level 100 Live Cap • 300 Max Stat Points (3 SP/Lv) • 166 Single-Stat Cap</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={loadRecommendedForStand}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white transition-colors"
          >
            Recommended Lv100
          </button>
          <button
            onClick={resetBuild}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            onClick={saveToLocal}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-slate-200 transition-colors"
          >
            <Save className="w-3.5 h-3.5" />
            {savedLocally ? 'Saved!' : 'Save'}
          </button>
          <button
            onClick={copyShareLink}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition-colors"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
            {copiedLink ? 'Link Copied' : 'Share URL'}
          </button>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-8">
        {/* Step 1: Select Stand & Sub-Ability */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              1. Select Stand ({stands.length} Verified Stands)
            </label>
            <select
              value={selectedStandSlug}
              onChange={(e) => setSelectedStandSlug(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:outline-emerald-600"
            >
              {stands.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name} ({s.rarity} - {s.combatRole})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              2. Select Sub-Ability (Fighting Style)
            </label>
            <select
              value={selectedSubAbility}
              onChange={(e) => setSelectedSubAbility(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:outline-emerald-600"
            >
              {SUB_ABILITIES.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Step 2: Stat Allocation Sliders */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-extrabold text-sm uppercase tracking-wider text-slate-700">
              Stat Point Allocation (Lv {characterLevel} / {maxStatPoints} SP Budget)
            </h4>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Remaining Points:</span>
              <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-black ${
                remainingPoints === 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {remainingPoints} / {maxStatPoints}
              </span>
            </div>
          </div>

          {/* Character Level Slider (1 to 100) */}
          <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-700">Character Level (3 SP per Level • Presets: Lv50 = 150, Lv75 = 225, Lv100 = 300)</span>
              <span className="font-mono text-sm font-black text-emerald-700">Lv {characterLevel} ({maxStatPoints} SP)</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => handleLevelChange(50)} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${characterLevel === 50 ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>Lv 50 (150)</button>
              <button type="button" onClick={() => handleLevelChange(75)} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${characterLevel === 75 ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>Lv 75 (225)</button>
              <button type="button" onClick={() => handleLevelChange(100)} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${characterLevel === 100 ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>Lv 100 (300)</button>
              <input
                type="range"
                aria-label="Character Level"
                min={MIN_LEVEL}
                max={MAX_LEVEL}
                value={characterLevel}
                onChange={(e) => handleLevelChange(parseInt(e.target.value))}
                className="flex-1 min-w-[140px] accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          <div className="space-y-5">
            {/* Health */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="flex items-center gap-1.5 text-rose-700">
                  <Heart className="w-4 h-4" /> Health (HP &amp; Damage Buffer)
                </span>
                <span className="font-mono text-sm font-black text-slate-900">{healthPoints} pts</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handlePointChange(setHealthPoints, healthPoints, -5)}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 font-bold text-slate-700 flex items-center justify-center shrink-0"
                >
                  -5
                </button>
                <input
                  type="range"
                  min="0"
                  max={SINGLE_STAT_CAP}
                  value={healthPoints}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    const diff = val - healthPoints;
                    if (diff <= remainingPoints && val <= SINGLE_STAT_CAP) setHealthPoints(val);
                  }}
                  className="w-full accent-rose-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => handlePointChange(setHealthPoints, healthPoints, 5)}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 font-bold text-slate-700 flex items-center justify-center shrink-0"
                >
                  +5
                </button>
              </div>
            </div>

            {/* Damage */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="flex items-center gap-1.5 text-amber-700">
                  <Zap className="w-4 h-4" /> Damage (Light &amp; Heavy Strike Scaling)
                </span>
                <span className="font-mono text-sm font-black text-slate-900">{damagePoints} pts</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handlePointChange(setDamagePoints, damagePoints, -5)}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 font-bold text-slate-700 flex items-center justify-center shrink-0"
                >
                  -5
                </button>
                <input
                  type="range"
                  min="0"
                  max={SINGLE_STAT_CAP}
                  value={damagePoints}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    const diff = val - damagePoints;
                    if (diff <= remainingPoints && val <= SINGLE_STAT_CAP) setDamagePoints(val);
                  }}
                  className="w-full accent-amber-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => handlePointChange(setDamagePoints, damagePoints, 5)}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 font-bold text-slate-700 flex items-center justify-center shrink-0"
                >
                  +5
                </button>
              </div>
            </div>

            {/* Ability */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="flex items-center gap-1.5 text-teal-700">
                  <Shield className="w-4 h-4" /> Ability (Time-Stop Duration, Traps &amp; Specials)
                </span>
                <span className="font-mono text-sm font-black text-slate-900">{abilityPoints} pts</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handlePointChange(setAbilityPoints, abilityPoints, -5)}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 font-bold text-slate-700 flex items-center justify-center shrink-0"
                >
                  -5
                </button>
                <input
                  type="range"
                  min="0"
                  max={SINGLE_STAT_CAP}
                  value={abilityPoints}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    const diff = val - abilityPoints;
                    if (diff <= remainingPoints && val <= SINGLE_STAT_CAP) setAbilityPoints(val);
                  }}
                  className="w-full accent-teal-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
                />
                <button
                  type="button"
                  onClick={() => handlePointChange(setAbilityPoints, abilityPoints, 5)}
                  className="w-8 h-8 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 font-bold text-slate-700 flex items-center justify-center shrink-0"
                >
                  +5
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Step 3: Equipment & Set Bonus */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              3. Torso Gear (Jacket / Vest)
            </label>
              <select
                value={selectedJacket}
                onChange={(e) => setSelectedJacket(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:outline-emerald-600"
              >
                <option value="weather-report-s-jacket">Weather Report's Jacket (+15 Abil, +5 Dmg, +10 HP, +5% Elem)</option>
                <option value="dio-brando-s-jacket-part-1">Dio Brando's Jacket (Pt 1) (+10 Abil, +7 Dmg, +3 HP)</option>
                <option value="eijkman-s-armor">Eijkman's Armor (+8 Abil, +3 Dmg, +12 HP, +23% Thunder DR)</option>
                <option value="bruford-s-armor">Bruford's Armor (+3 Abil, +10 Dmg, +7 HP, +5% Blade)</option>
                <option value="metallica-jacket">Metallica Jacket (+5 Abil, +8 Dmg, +4 HP)</option>
                <option value="doobie-s-jacket">Doobie's Jacket (+4 Abil, +8 Dmg, +6 HP)</option>
                <option value="johngalli-a-shirt">Johngalli A Shirt (+8 Abil, +9 STR, +4 HP, +5% Bullet DMG)</option>
                <option value="ungalo-shirt">Ungalo Shirt (+5 Dmg, +5% KB Resist, -3% Debuff)</option>
                <option value="rohan-s-jacket">Rohan's Jacket (+12 Abil, +8 STR, +8 HP, +8% Recov)</option>
                <option value="dio-s-jacket">DIO's Jacket [Pt 3] (+10 Abil, +7 Dmg, +3 HP)</option>
                <option value="jotaro-s-jacket">Jotaro's Jacket [Pt 3] (+3 Abil, +10 Dmg, +3 HP)</option>
                <option value="ningbo-s-jacket">Ningbo's Jacket (+1 Abil, +6 Dmg, +3 HP)</option>
                <option value="paco-s-jacket">Paco's Jacket (+4 Dmg, +6 HP)</option>
                <option value="enrico-s-jacket">Enrico's Jacket (+6 Abil, +10 Dmg, +7 HP)</option>
                <option value="swat-jacket">SWAT Heavy Vest (+2 Dmg, +5 HP)</option>
                <option value="d-arby-s-jacket">D'Arby's Jacket (+3 Abil, +2 Dmg, +3 HP)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                4. Legs Gear (Pants / Leggings)
              </label>
              <select
                value={selectedPants}
                onChange={(e) => setSelectedPants(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 focus:outline-emerald-600"
              >
                <option value="weather-report-s-pants">Weather Report's Pants (+10 Abil, +5 Dmg, +5 HP, +5% Elem)</option>
                <option value="dio-brando-s-pants-part-1">Dio Brando's Pants (Pt 1) (+10 Abil, +3 Dmg, +3 HP)</option>
                <option value="eijkman-s-leggings">Eijkman's Leggings (+3 Abil, +4 Dmg, +6 HP, +3% Blade)</option>
                <option value="bruford-s-leggings">Bruford's Leggings (+3 Abil, +7 Dmg, +7 HP, +5% Blade)</option>
                <option value="metallica-pants">Metallica Pants (+3 Abil, +8 Dmg, +2 HP)</option>
                <option value="doobie-s-pants">Doobie's Pants (+4 Abil, +5 Dmg, +6 HP)</option>
                <option value="johngalli-a-pants">Johngalli A Pants (+6 Abil, +9 STR, +2 HP, +8% Bullet Res, +5% Bullet DMG)</option>
                <option value="ungalo-pants">Ungalo Pants (+5 Abil, +5% Walk Speed &amp; Jump)</option>
                <option value="rohan-s-pants">Rohan's Pants (+8 Abil, +6 STR, +6 HP, +5% Speed)</option>
                <option value="dio-s-pants">DIO's Pants [Pt 3] (+10 Abil, +3 Dmg, +3 HP)</option>
                <option value="jotaro-s-pants">Jotaro's Pants [Pt 3] (+3 Abil, +10 Dmg, +3 HP)</option>
                <option value="ningbo-s-pants">Ningbo's Pants (+1 Abil, +3 Dmg, +3 HP)</option>
                <option value="paco-s-pants">Paco's Pants (+1 Abil, +4 Dmg, +3 HP)</option>
                <option value="enrico-s-pants">Enrico's Pants (+6 Abil, +10 Dmg, +6 HP)</option>
                <option value="swat-pants">SWAT Combat Pants (+2 Dmg, +3 HP)</option>
                <option value="d-arby-s-pants">D'Arby's Pants (+2 Abil, +1 Dmg, +3 HP)</option>
              </select>
          </div>
        </div>

        {/* Active Set Bonus Callout */}
        {activeSetBonus && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200">
            <Award className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <div className="text-xs font-black uppercase text-amber-900">
                Active Set Synergy: {activeSetBonus.name}
              </div>
              <div className="text-xs text-amber-800 font-semibold mt-0.5">
                {activeSetBonus.desc}
              </div>
            </div>
          </div>
        )}

        {/* Final Build Summary Card */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-800 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                Calculated Build Outcome
              </span>
              <h4 className="text-2xl font-black mt-1">
                {currentStand.name} • {SUB_ABILITIES.find((s) => s.id === selectedSubAbility)?.name.split(':')[0]}
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Combat Classification: <span className="text-white font-bold">{currentStand.combatRole}</span> • JoJo Part: {currentStand.jojoPart}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-center px-4 py-2 bg-slate-800 rounded-xl border border-slate-700">
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Total HP</div>
                <div className="text-2xl font-black font-mono text-rose-400">{finalHealth}</div>
              </div>
              <div className="text-center px-4 py-2 bg-slate-800 rounded-xl border border-slate-700">
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Total Damage</div>
                <div className="text-2xl font-black font-mono text-amber-400">{finalDamage}</div>
              </div>
              <div className="text-center px-4 py-2 bg-slate-800 rounded-xl border border-slate-700">
                <div className="text-[11px] text-slate-400 uppercase font-semibold">Total Ability</div>
                <div className="text-2xl font-black font-mono text-teal-400">{finalAbility}</div>
              </div>
            </div>
          </div>

          <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300">
            <div>
              <span className="font-bold text-white block mb-1">Stand Combat Scaling:</span>
              <ul className="list-disc list-inside space-y-1 text-slate-400">
                {currentStand.abilityScaling?.map((scale, i) => (
                  <li key={i}>{scale}</li>
                )) || <li>Scales signature move cooldown and duration with Ability stat.</li>}
              </ul>
            </div>
            <div>
              <span className="font-bold text-white block mb-1">Playstyle Advisory:</span>
              <p className="text-slate-400 leading-relaxed">
                {currentStand.recommendedBuild.synergyNotes}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
