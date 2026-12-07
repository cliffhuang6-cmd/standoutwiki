import React, { useState, useMemo } from 'react';
import { Sparkles, Calculator, Info, ShieldAlert, Award } from 'lucide-react';

interface ArrowConfig {
  id: string;
  name: string;
  costDesc: string;
  targets: {
    label: string;
    rate: number; // e.g. 0.015 for 1.5%
    desc: string;
  }[];
}

const arrowConfigs: ArrowConfig[] = [
  {
    id: 'mysterious',
    name: 'Mysterious Arrow (Standard)',
    costDesc: 'Craft: 3x Arrow Parts + 2x Steel + 1x Wood, quests, or 7 Raid Tokens',
    targets: [
      { label: 'Pinnacle Tier (SP, TW, KC, Crazy Diamond, Weather Report)', rate: 0.005, desc: '~0.50% tier chance (individual Stand rate Not officially published)' },
      { label: 'Mythical Tier (White Album, Bad Company, The Hand, etc.)', rate: 0.05, desc: '~5.00% tier chance' },
      { label: 'Legendary Tier (Manhattan Transfer, Silver Chariot, Emperor, etc.)', rate: 0.145, desc: '~14.50% tier chance' },
      { label: 'Epic Tier (Six Pistols, Under World, Kraft Work, Harvest, etc.)', rate: 0.35, desc: '~35.00% tier chance' },
      { label: 'Rare Tier (Tower of Gray, Yellow Temperance, Yo-Yo Ma)', rate: 0.45, desc: '~45.00% tier chance (No Common tier exists)' }
    ]
  },
  {
    id: 'lucky',
    name: 'Lucky Arrow (Rare Excluded)',
    costDesc: 'Craft: 3x Mysterious Arrows or Raid Shops (17–40 Tokens)',
    targets: [
      { label: 'Pinnacle Tier (1.50% Tier Total — incl. Weather Report, SP, TW, KC, CD)', rate: 0.015, desc: 'Rarity-tier total is 1.50% (per-Stand weights within Pinnacle are Not officially published)' },
      { label: 'Mythical Tier (22.10% Tier Total)', rate: 0.221, desc: 'Official rarity-tier rate: 22.10%' },
      { label: 'Legendary Tier (34.00% Tier Total — incl. Manhattan Transfer)', rate: 0.340, desc: 'Official rarity-tier rate: 34.00% across all Legendary Stands' },
      { label: 'Epic Tier (42.50% Tier Total — incl. Six Pistols, Under World)', rate: 0.425, desc: 'Official rarity-tier rate: 42.50%' }
    ]
  },
  {
    id: 'bizarre',
    name: 'Bizarre Arrow (Rare & Epic Excluded)',
    costDesc: 'Craft: 9x Mysterious Arrows or Raid Shops (33–80 Tokens)',
    targets: [
      { label: 'Pinnacle Tier (4.40% Tier Total — incl. Weather Report, SP, TW, KC, CD)', rate: 0.044, desc: 'Rarity-tier total is 4.40% (per-Stand weights within Pinnacle are Not officially published)' },
      { label: 'Mythical Tier (37.70% Tier Total — incl. White Album)', rate: 0.377, desc: 'Official rarity-tier rate: 37.70%' },
      { label: 'Legendary Tier (57.90% Tier Total — incl. Manhattan Transfer)', rate: 0.579, desc: 'Official rarity-tier rate: 57.90% across all Legendary Stands' }
    ]
  },
  {
    id: 'part3',
    name: 'Mysterious Arrow [Part 3]',
    costDesc: 'Craft: 15x Arrow Parts + 2x Steel + 1x Wood at Workbench',
    targets: [
      { label: 'Specific Non-Pinnacle Part 3 Stand (11.25% Equal Share)', rate: 0.1125, desc: '90% split across 8 non-Pinnacle arrow Stands (incl. Tower of Gray, Silver Chariot)' },
      { label: 'Star Platinum (5.00% Flat Rate)', rate: 0.05, desc: 'Explicitly fixed at 5.00% on Part 3 Focus Arrow' },
      { label: 'The World (5.00% Flat Rate)', rate: 0.05, desc: 'Explicitly fixed at 5.00% on Part 3 Focus Arrow' },
      { label: 'Any Pinnacle (SP or The World Combined: 10.00%)', rate: 0.10, desc: '10.00% combined Pinnacle rate per pull (Hermit Purple excluded — Quest-only)' }
    ]
  },
  {
    id: 'part4',
    name: 'Mysterious Arrow [Part 4]',
    costDesc: 'Craft: 15x Arrow Parts + 2x Steel + 1x Wood, 57 Nijimura Tokens, or Quest',
    targets: [
      { label: 'Specific Non-Pinnacle Part 4 Stand (11.88% Equal Share)', rate: 0.11875, desc: '95% split equally across 8 Stands (The Hand, Bad Company, Highway Star*, Harvest, etc.)' },
      { label: 'Crazy Diamond (5.00% Flat Rate)', rate: 0.05, desc: 'Explicitly fixed at 5.00% on Part 4 Focus Arrow' },
      { label: 'Any Mythical Part 4 Stand (The Hand / Bad Co / Highway Star*)', rate: 0.35625, desc: '~35.63% combined chance when all 3 Mythicals are unlocked (*requires Quest 8 for Highway Star)' }
    ]
  },
  {
    id: 'part5',
    name: 'Mysterious Arrow [Part 5]',
    costDesc: 'Craft: 15x Arrow Parts + 2x Steel + 1x Wood or Train/HS Shop (40 Tokens)',
    targets: [
      { label: 'Specific Non-Pinnacle Part 5 Stand (11.88% Equal Share)', rate: 0.11875, desc: '95% split across 8 Stands (Six Pistols, White Album, Kraft Work, B.I.G, etc.)' },
      { label: 'King Crimson Full (5.00% Flat Rate)', rate: 0.05, desc: 'Explicitly fixed at 5.00% on Part 5 Focus Arrow' }
    ]
  },
  {
    id: 'part6',
    name: 'Mysterious Arrow [Part 6] (UPDATE 2)',
    costDesc: 'Added in UPDATE 2 — exact crafting recipe & shop price Not officially published',
    targets: [
      { label: 'Part 6 Arrow Pool & Odds (Not officially published)', rate: 0, desc: 'Do NOT assume equal rarity weights or Part 3–5 5% Pinnacle odds. Released Part 6 Stands: Weather Report (Pinnacle), Manhattan Transfer (Legendary), Burning Down The House (Legendary), Kiss (Legendary), Smoke On The Water (Epic), Under World (Epic), Yo-Yo Ma (Rare).' }
    ]
  }
];

export default function ArrowCalculator() {
  const [selectedArrowId, setSelectedArrowId] = useState('lucky');
  const [targetIndex, setTargetIndex] = useState(0);
  const [pullCount, setPullCount] = useState(10);

  const currentArrow = useMemo(() => {
    return arrowConfigs.find((a) => a.id === selectedArrowId) || arrowConfigs[0];
  }, [selectedArrowId]);

  const currentTarget = useMemo(() => {
    return currentArrow.targets[targetIndex] || currentArrow.targets[0];
  }, [currentArrow, targetIndex]);

  // Exact Bernoulli Formula: P(>= 1) = 1 - (1 - p)^n
  const probability = useMemo(() => {
    const p = currentTarget.rate;
    const n = Math.max(1, Math.min(200, pullCount));
    const chance = 1 - Math.pow(1 - p, n);
    return Math.min(0.9999, Math.max(0, chance));
  }, [currentTarget, pullCount]);

  // Calculate milestones
  const milestones = useMemo(() => {
    const p = currentTarget.rate;
    if (p <= 0 || p >= 1) return { p50: 1, p90: 1, p99: 1 };
    // 1 - (1-p)^n = target => (1-p)^n = 1 - target => n = ln(1 - target) / ln(1 - p)
    const calcN = (target: number) => Math.ceil(Math.log(1 - target) / Math.log(1 - p));
    return {
      p50: calcN(0.50),
      p90: calcN(0.90),
      p99: calcN(0.99),
    };
  }, [currentTarget]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 px-6 py-5 text-white">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white/10 backdrop-blur-md">
            <Calculator className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <h3 className="text-xl font-black tracking-tight">Arrow Probability &amp; Pull Calculator</h3>
            <p className="text-xs text-emerald-200 mt-0.5">
              Verified mathematical odds calculated via Bernoulli trials formula: P(at least one) = 1 − (1 − p)ⁿ
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-6">
        {/* Step 1: Select Arrow */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            1. Select Arrow Type
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {arrowConfigs.map((arrow) => (
              <button
                key={arrow.id}
                type="button"
                onClick={() => {
                  setSelectedArrowId(arrow.id);
                  setTargetIndex(0);
                }}
                className={`text-left p-3.5 rounded-xl border transition-all ${
                  selectedArrowId === arrow.id
                    ? 'border-emerald-600 bg-emerald-50/80 ring-2 ring-emerald-600/20 shadow-xs'
                    : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/80 hover:border-slate-300'
                }`}
              >
                <div className="font-bold text-sm text-slate-900">{arrow.name}</div>
                <div className="text-[11px] text-slate-500 mt-1 line-clamp-1">{arrow.costDesc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Target Outcome */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            2. Select Desired Target Tier / Stand
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {currentArrow.targets.map((tgt, idx) => (
              <button
                key={tgt.label}
                type="button"
                onClick={() => setTargetIndex(idx)}
                className={`text-left p-3 rounded-lg border transition-all ${
                  targetIndex === idx
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-md'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-xs">{tgt.label}</span>
                  <span className={`text-xs font-mono font-extrabold shrink-0 ${targetIndex === idx ? 'text-amber-200' : tgt.rate > 0 ? 'text-emerald-700' : 'text-amber-700'}`}>
                    {tgt.rate > 0 ? `${(tgt.rate * 100).toFixed(2)}%` : 'Not published'}
                  </span>
                </div>
                <div className={`text-[11px] mt-1 ${targetIndex === idx ? 'text-emerald-100' : 'text-slate-500'}`}>
                  {tgt.desc}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Step 3: Number of Pulls */}
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
              3. Number of Arrow Rolls (Pulls)
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                max="200"
                value={pullCount}
                onChange={(e) => setPullCount(Math.max(1, Math.min(200, parseInt(e.target.value) || 1)))}
                className="w-20 px-2 py-1 text-center font-mono font-bold text-slate-900 border border-slate-300 rounded-lg text-sm bg-white"
              />
              <span className="text-xs font-semibold text-slate-500">Rolls</span>
            </div>
          </div>
          <input
            type="range"
            min="1"
            max="100"
            value={Math.min(100, pullCount)}
            onChange={(e) => setPullCount(parseInt(e.target.value))}
            className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 mt-1">
            <span>1 Roll</span>
            <span>25 Rolls</span>
            <span>50 Rolls</span>
            <span>75 Rolls</span>
            <span>100 Rolls</span>
          </div>
        </div>

        {/* Output Hero Result */}
        {currentTarget.rate <= 0 ? (
          <div className="bg-amber-950 rounded-2xl p-6 text-white shadow-xl border border-amber-700/60 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <ShieldAlert className="w-4 h-4" />
              Official Data Policy — Part 6 Arrow
            </div>
            <div className="text-2xl sm:text-3xl font-black text-amber-200">
              Drop Rates: Not officially published
            </div>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
              Studio Umbra added the <strong>Part 6 Arrow</strong> in UPDATE 2 alongside <strong>Weather Report</strong> (Pinnacle) and <strong>Manhattan Transfer</strong> (Legendary), but has not yet published a dedicated Part 6 Arrow Trello card with confirmed pool weights, equal-share guarantees, or Pinnacle fixed rates. We refuse to extrapolate Part 3/4/5 5% rates or assume equal distribution until officially published.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
              <div className="p-3 rounded-xl bg-black/25 border border-amber-800/60">
                <strong className="text-amber-300 block mb-1">Released Part 6 Stands (7 Total):</strong>
                <span className="text-amber-100/80">Weather Report (Pinnacle), Manhattan Transfer (Legendary), Burning Down The House (Legendary — story lock), Kiss (Legendary), Smoke On The Water (Epic), Under World (Epic), Yo-Yo Ma (Rare).</span>
              </div>
              <div className="p-3 rounded-xl bg-black/25 border border-amber-800/60">
                <strong className="text-emerald-300 block mb-1">General Arrow Compatibility:</strong>
                <span className="text-amber-100/80">Both Weather Report and Manhattan Transfer are in Mysterious/Lucky/Bizarre Arrow pools: Lucky = 1.50% Pinnacle tier / 34.0% Legendary tier; Bizarre = 4.40% Pinnacle tier / 57.9% Legendary tier (tier totals only).</span>
              </div>
            </div>
          </div>
        ) : (
        <>
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                <Sparkles className="w-4 h-4" />
                Cumulative Probability Result
              </div>
              <h4 className="text-lg font-bold mt-1 text-slate-100">
                Chance of pulling at least one {currentTarget.label.split('(')[0].trim()}
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Across <span className="text-white font-bold">{pullCount}</span> consecutive {currentArrow.name} attempts
              </p>
            </div>

            <div className="text-center md:text-right shrink-0">
              <div className="text-4xl md:text-5xl font-black font-mono tracking-tight text-emerald-400">
                {(probability * 100).toFixed(2)}%
              </div>
              <div className="text-xs text-slate-400 mt-1">
                {probability >= 0.90 ? '🔥 High Statistical Confidence' : probability >= 0.50 ? '⚖️ Coin-flip (>50% Odds)' : '⏳ Requires Continued Farming'}
              </div>
            </div>
          </div>

          {/* Progress bar visual */}
          <div className="mt-5 w-full bg-slate-700/60 rounded-full h-3 overflow-hidden p-0.5">
            <div
              className="bg-gradient-to-r from-teal-500 via-emerald-400 to-amber-300 h-full rounded-full transition-all duration-300"
              style={{ width: `${Math.min(100, Math.max(3, probability * 100))}%` }}
            />
          </div>
        </div>

        {/* Milestone Targets Table */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-slate-700">
            <Award className="w-4 h-4 text-emerald-600" />
            Statistical Pull Milestones for {currentTarget.label.split('(')[0].trim()}
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-100">
              <div className="text-[11px] font-semibold text-slate-500">50% Median (Coin Flip)</div>
              <div className="text-lg font-black font-mono text-slate-900 mt-1">~{milestones.p50} Rolls</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Half of all players succeed</div>
            </div>
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-100">
              <div className="text-[11px] font-semibold text-emerald-700">90% Confidence Target</div>
              <div className="text-lg font-black font-mono text-emerald-900 mt-1">~{milestones.p90} Rolls</div>
              <div className="text-[10px] text-emerald-600 mt-0.5">Reliable farm goal</div>
            </div>
            <div className="p-3 rounded-lg bg-amber-50 border border-amber-100">
              <div className="text-[11px] font-semibold text-amber-800">99% Virtual Certainty</div>
              <div className="text-lg font-black font-mono text-amber-900 mt-1">~{milestones.p99} Rolls</div>
              <div className="text-[10px] text-amber-700 mt-0.5">99 out of 100 players</div>
            </div>
          </div>
        </div>
        </>
        )}

        {/* Technical Explanatory Disclaimer */}
        <div className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
          <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-slate-800">Mathematical Note:</span> Roblox STAND OUT does not utilize a hidden escalating pity counter for Stand Arrows. Every arrow roll is an independent Bernoulli trial. While your cumulative probability increases over multiple attempts, previous failed rolls do not increase the odds of subsequent rolls.
          </div>
        </div>
      </div>
    </div>
  );
}
