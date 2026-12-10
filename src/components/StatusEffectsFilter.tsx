import React, { useState, useMemo } from 'react';
import { Search, Sparkles, Flame, ShieldAlert, HeartPulse, Zap, Coffee } from 'lucide-react';
import { statusEffects, type StatusEffectCategory } from '../data/statusEffects';

const CATEGORIES: ('All' | StatusEffectCategory)[] = [
  'All',
  'Buff',
  'Debuff',
  'Elemental',
  'Crowd Control',
  'Combat & Injury',
  'Consumable',
];

const CATEGORY_STYLES: Record<StatusEffectCategory, { badge: string; border: string }> = {
  Buff: { badge: 'bg-emerald-100 text-emerald-900 border-emerald-200', border: 'hover:border-emerald-400' },
  Debuff: { badge: 'bg-rose-100 text-rose-900 border-rose-200', border: 'hover:border-rose-400' },
  Elemental: { badge: 'bg-sky-100 text-sky-900 border-sky-200', border: 'hover:border-sky-400' },
  'Crowd Control': { badge: 'bg-purple-100 text-purple-900 border-purple-200', border: 'hover:border-purple-400' },
  'Combat & Injury': { badge: 'bg-amber-100 text-amber-950 border-amber-200', border: 'hover:border-amber-400' },
  Consumable: { badge: 'bg-teal-100 text-teal-900 border-teal-200', border: 'hover:border-teal-400' },
};

export default function StatusEffectsFilter() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | StatusEffectCategory>('All');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: statusEffects.length };
    for (const se of statusEffects) {
      map[se.category] = (map[se.category] || 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return statusEffects.filter((se) => {
      if (selectedCategory !== 'All' && se.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        se.name.toLowerCase().includes(q) ||
        se.summary.toLowerCase().includes(q) ||
        se.details.toLowerCase().includes(q) ||
        se.category.toLowerCase().includes(q) ||
        se.sources.some((s) => s.label.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="space-y-6">
      {/* Controls Panel */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 81 status effects by name, Stand, fruit, or mechanic (e.g. Chilled, Researched, Crackling)..."
              aria-label="Search status effects"
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all"
            />
          </div>
          <div className="text-xs font-bold text-slate-500 shrink-0 px-2">
            Showing <span className="text-slate-900 font-black">{filtered.length}</span> of {statusEffects.length} Effects
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat === 'All' && <Sparkles className="w-3.5 h-3.5" />}
                {cat === 'Buff' && <Zap className="w-3.5 h-3.5" />}
                {cat === 'Debuff' && <ShieldAlert className="w-3.5 h-3.5" />}
                {cat === 'Elemental' && <Flame className="w-3.5 h-3.5" />}
                {cat === 'Combat & Injury' && <HeartPulse className="w-3.5 h-3.5" />}
                {cat === 'Consumable' && <Coffee className="w-3.5 h-3.5" />}
                <span>{cat}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'}`}>
                  {counts[cat] || 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
          <p className="text-base font-black text-slate-900">No status effects matched "{query}"</p>
          <p className="text-xs text-slate-500">
            Try clearing filters or searching terms like <code className="bg-slate-100 px-1.5 py-0.5 rounded">Weather Report</code>,{' '}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded">Rip</code>,{' '}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded">Hamon</code>, or{' '}
            <code className="bg-slate-100 px-1.5 py-0.5 rounded">Researched</code>.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="mt-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((se) => {
            const style = CATEGORY_STYLES[se.category];
            return (
              <article
                key={se.slug}
                id={se.slug}
                className={`bg-white rounded-2xl border border-slate-200 p-5 shadow-xs transition-all flex flex-col justify-between gap-4 scroll-mt-24 ${style.border}`}
              >
                <div className="space-y-3">
                  {/* Top Row: Official Badge Icon + Name + Category */}
                  <div className="flex items-start gap-3">
                    <div className="w-16 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 overflow-hidden p-1">
                      <img
                        src={se.image}
                        alt={`${se.name} status effect icon`}
                        width={64}
                        height={48}
                        loading="lazy"
                        className="max-w-full max-h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider border ${style.badge}`}>
                          {se.category}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">Upd {se.updatedDate.slice(5)}</span>
                      </div>
                      <h2 className="text-base font-black text-slate-900 mt-1 leading-snug">
                        {se.name}
                      </h2>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {se.details}
                  </p>
                </div>

                {/* Metadata: Duration, Stacking, Removal & Linked Sources */}
                <div className="pt-3 border-t border-slate-100 space-y-2 text-[11px]">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                      Duration: <strong className="text-slate-900">{se.duration}</strong>
                    </span>
                    {se.stacking && (
                      <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 font-semibold">
                        Stacks: {se.stacking}
                      </span>
                    )}
                  </div>

                  {se.removal && (
                    <div className="text-slate-500">
                      <strong className="text-slate-700">Clear / Counter:</strong> {se.removal}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">Sources:</span>
                    {se.sources.map((src, i) =>
                      src.href ? (
                        <a
                          key={i}
                          href={src.href}
                          className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-bold hover:bg-emerald-100 transition-colors"
                        >
                          {src.label} →
                        </a>
                      ) : (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold">
                          {src.label}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
