import { useMemo, useState } from 'react';
import { SAT_TOTAL_PERCENTILES, SAT_SECTION_PERCENTILES, ordinal } from '../data/sat';

// SAT percentile lookup from College Board's published tables. Renders on the server with a default
// score so the result is in the HTML; the inputs work as soon as the page hydrates.
type Mode = 'total' | 'rw' | 'math';

const snap = (n: number, min: number, max: number) => Math.min(max, Math.max(min, Math.round(n / 10) * 10));

export default function PercentileLookup({ initial = 1200 }: { initial?: number }) {
  const [mode, setMode] = useState<Mode>('total');
  const [raw, setRaw] = useState(String(initial));

  const [min, max] = mode === 'total' ? [400, 1600] : [200, 800];
  const value = Number(raw);
  const valid = Number.isFinite(value) && raw.trim() !== '' && value >= min && value <= max;
  const score = valid ? snap(value, min, max) : null;

  const result = useMemo(() => {
    if (score === null) return null;
    if (mode === 'total') {
      const r = SAT_TOTAL_PERCENTILES.find((x) => x.score === score)!;
      return { user: r.user, nat: r.natRep };
    }
    const r = SAT_SECTION_PERCENTILES.find((x) => x.score === score)!;
    return mode === 'rw' ? { user: r.rwUser, nat: r.rwNatRep } : { user: r.mathUser, nat: r.mathNatRep };
  }, [mode, score]);

  const label = { total: 'Total SAT score (400–1600)', rw: 'Reading and Writing score (200–800)', math: 'Math score (200–800)' }[mode];

  return (
    <section aria-label="SAT percentile calculator" className="bg-white border border-slate-200 rounded-2xl shadow-sm p-5 sm:p-6">
      <div className="flex flex-wrap gap-2 mb-4" role="tablist">
        {(['total', 'rw', 'math'] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => {
              setMode(m);
              setRaw(m === 'total' ? '1200' : '600');
            }}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold ${mode === m ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700'}`}
          >
            {m === 'total' ? 'Total score' : m === 'rw' ? 'Reading and Writing' : 'Math'}
          </button>
        ))}
      </div>
      <label htmlFor="pct-score" className="block text-sm font-semibold text-slate-700 mb-1">{label}</label>
      <input
        id="pct-score"
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        step={10}
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        className="w-full sm:w-48 rounded-lg border border-slate-300 px-3 py-2 text-lg font-bold text-slate-900"
      />
      <div className="mt-5 grid grid-cols-2 gap-3" aria-live="polite">
        <div className="rounded-xl bg-indigo-50 p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-indigo-700">Among SAT takers</div>
          <div className="text-3xl font-black text-indigo-900">{result ? ordinal(result.user) : '–'}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-4">
          <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">Nationally</div>
          <div className="text-3xl font-black text-slate-900">{result ? ordinal(result.nat) : '–'}</div>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        {valid
          ? `Percentile for ${score}${score !== value ? ` (scores move in steps of 10, so ${value} is rounded)` : ''}. `
          : `Enter a score from ${min} to ${max}. `}
        Source: College Board SAT percentile tables, checked 28 Nov 2026.
      </p>
    </section>
  );
}
