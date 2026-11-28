import { useState, useMemo } from 'react';
import { ModuleDifficulty } from '../types';
import type { SATState } from '../types';
import { PRACTICE_TESTS, MAX_QUESTIONS } from '../constants';
import { getFullScore } from '../utils/scoring';
import { SAT_AVERAGE, SAT_BENCHMARKS } from '../data/sat';
import ModuleInput from './ModuleInput';
import ScoreHistory from './ScoreHistory';
import SuperscoreCalculator from './SuperscoreCalculator';
import CollegeMatch from './CollegeMatch';
import ScoreGoalTracker from './ScoreGoalTracker';
import ScoreShareExport from './ScoreShareExport';
import ACTSATConcordance from './ACTSATConcordance';
import TestDateCountdown from './TestDateCountdown';
import PSATCalculator from './PSATCalculator';
import {
  Calculator,
  BookOpen,
  HelpCircle,
  Target,
  BarChart3,
  BrainCircuit,
  AlertCircle
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine
} from 'recharts';

const SATCalculator: React.FC = () => {
  const [state, setState] = useState<SATState>({
    rwM1: 20,
    rwM2: 18,
    mathM1: 15,
    mathM2: 12,
    rwDifficulty: ModuleDifficulty.UNKNOWN,
    mathDifficulty: ModuleDifficulty.UNKNOWN,
    practiceTest: 0
  });

  const finalScore = useMemo(() => getFullScore(state), [state]);

  const chartData = useMemo(() => {
    const data = [];
    for (let i = 400; i <= 1600; i += 20) {
      const mean = SAT_AVERAGE.total;
      const stdDev = 200;
      const val = Math.exp(-0.5 * Math.pow((i - mean) / stdDev, 2));
      data.push({ score: i, density: val });
    }
    return data;
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Column: Controls */}
      <div className="lg:col-span-5 space-y-6">
        <section className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-2 mb-4 sm:mb-6">
            <Target className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-800 font-heading">Input Raw Scores</h2>
          </div>

          <div className="space-y-8">
            <div>
              <div className="flex justify-between items-end mb-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-500" />
                  <h3 className="font-semibold text-slate-700 font-heading">Reading & Writing</h3>
                </div>
                <select
                  value={state.rwDifficulty}
                  onChange={(e) => setState(prev => ({ ...prev, rwDifficulty: e.target.value as ModuleDifficulty }))}
                  className="text-xs font-medium border-slate-200 rounded p-1 outline-none text-slate-500 bg-slate-50"
                >
                  <option value={ModuleDifficulty.UNKNOWN}>Auto-Detect Diff</option>
                  <option value={ModuleDifficulty.HARD}>Hard Module 2</option>
                  <option value={ModuleDifficulty.EASY}>Easy Module 2</option>
                </select>
              </div>
              <div className="space-y-4">
                <ModuleInput
                  label="Module 1"
                  value={state.rwM1}
                  max={MAX_QUESTIONS.RW_MODULE}
                  onChange={(val) => setState(p => ({ ...p, rwM1: val }))}
                  color="blue"
                />
                <ModuleInput
                  label="Module 2"
                  value={state.rwM2}
                  max={MAX_QUESTIONS.RW_MODULE}
                  onChange={(val) => setState(p => ({ ...p, rwM2: val }))}
                  color="blue"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-end mb-4">
                <div className="flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-emerald-500" />
                  <h3 className="font-semibold text-slate-700 font-heading">Mathematics</h3>
                </div>
                <select
                  value={state.mathDifficulty}
                  onChange={(e) => setState(prev => ({ ...prev, mathDifficulty: e.target.value as ModuleDifficulty }))}
                  className="text-xs font-medium border-slate-200 rounded p-1 outline-none text-slate-500 bg-slate-50"
                >
                  <option value={ModuleDifficulty.UNKNOWN}>Auto-Detect Diff</option>
                  <option value={ModuleDifficulty.HARD}>Hard Module 2</option>
                  <option value={ModuleDifficulty.EASY}>Easy Module 2</option>
                </select>
              </div>
              <div className="space-y-4">
                <ModuleInput
                  label="Module 1"
                  value={state.mathM1}
                  max={MAX_QUESTIONS.MATH_MODULE}
                  onChange={(val) => setState(p => ({ ...p, mathM1: val }))}
                  color="emerald"
                />
                <ModuleInput
                  label="Module 2"
                  value={state.mathM2}
                  max={MAX_QUESTIONS.MATH_MODULE}
                  onChange={(val) => setState(p => ({ ...p, mathM2: val }))}
                  color="emerald"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <label className="block text-sm font-medium text-slate-600 mb-2">Select Curve Baseline</label>
              <select
                value={state.practiceTest}
                onChange={(e) => setState(prev => ({ ...prev, practiceTest: parseInt(e.target.value) }))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
              >
                {PRACTICE_TESTS.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <div className="bg-slate-800 p-4 sm:p-6 rounded-2xl text-white">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <BrainCircuit className="w-5 h-5 text-indigo-400 flex-shrink-0" />
            <h4 className="font-bold font-heading text-sm sm:text-base">Pro Tip: IRT Matters</h4>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            The digital SAT is scored with Item Response Theory, so which questions you miss matters, not just how many. College Board doesn't publish the conversion, so treat any calculator's result as an estimate and look at the range.
          </p>
        </div>
      </div>

      {/* Right Column: Results */}
      <div className="lg:col-span-7 space-y-6">
        <section className="bg-white p-5 sm:p-8 rounded-2xl sm:rounded-3xl shadow-lg border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 sm:p-4 flex items-center gap-1">
            <ScoreShareExport
              total={finalScore.total}
              rw={finalScore.rw.scaled}
              math={finalScore.math.scaled}
              percentile={finalScore.totalPercentile}
            />
            <button className="text-slate-400 hover:text-indigo-600 transition-colors">
              <HelpCircle className="w-5 h-5" />
            </button>
          </div>

          <div className="text-center mb-6 sm:mb-8">
            <span className="text-xs font-bold text-indigo-500 uppercase tracking-[0.2em] mb-3 block">Your Estimated SAT Score</span>
            <div className="text-6xl sm:text-8xl font-black text-slate-900 tracking-tight mb-3 font-heading" aria-live="polite" style={{ lineHeight: 1 }}>
              {finalScore.total}
            </div>
            <p className="text-sm text-slate-500 mb-2">out of 1600</p>
            <div className="inline-flex flex-col sm:flex-row items-center gap-1 sm:gap-2 bg-indigo-50 px-4 py-2 sm:py-1.5 rounded-xl sm:rounded-full text-indigo-700 text-sm font-semibold">
              <span>Range: {finalScore.totalRange[0]}–{finalScore.totalRange[1]}</span>
              <div className="hidden sm:block w-1 h-1 bg-indigo-300 rounded-full"></div>
              <span>{finalScore.totalPercentile}th percentile</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 mb-6 sm:mb-8">
            <div className="bg-blue-50/50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-blue-100">
              <div className="flex justify-between items-center mb-2 sm:mb-4">
                <span className="text-xs sm:text-sm font-bold text-blue-800 uppercase">Reading & Writing</span>
                <BarChart3 className="w-4 h-4 text-blue-400 hidden sm:block" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-slate-800 mb-1">{finalScore.rw.scaled}</div>
              <div className="text-[11px] sm:text-xs text-blue-600 font-medium">Confidence: {finalScore.rw.range[0]}-{finalScore.rw.range[1]}</div>
            </div>
            <div className="bg-emerald-50/50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-emerald-100">
              <div className="flex justify-between items-center mb-2 sm:mb-4">
                <span className="text-xs sm:text-sm font-bold text-emerald-800 uppercase">Mathematics</span>
                <BarChart3 className="w-4 h-4 text-emerald-400 hidden sm:block" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-slate-800 mb-1">{finalScore.math.scaled}</div>
              <div className="text-[11px] sm:text-xs text-emerald-600 font-medium">Confidence: {finalScore.math.range[0]}-{finalScore.math.range[1]}</div>
            </div>
          </div>

          {/* Benchmarks (College Board college and career readiness: RW 480, Math 530) */}
          <div className="grid grid-cols-2 gap-3 sm:gap-6 mb-6 text-xs sm:text-sm">
            <div className={`rounded-xl px-3 py-2 font-semibold ${finalScore.rw.scaled >= SAT_BENCHMARKS.rw ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>
              {finalScore.rw.scaled >= SAT_BENCHMARKS.rw ? 'Meets' : 'Below'} the Reading and Writing benchmark ({SAT_BENCHMARKS.rw})
            </div>
            <div className={`rounded-xl px-3 py-2 font-semibold ${finalScore.math.scaled >= SAT_BENCHMARKS.math ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>
              {finalScore.math.scaled >= SAT_BENCHMARKS.math ? 'Meets' : 'Below'} the Math benchmark ({SAT_BENCHMARKS.math})
            </div>
          </div>

          {/* How accurate is this? */}
          <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs sm:text-sm text-slate-600">
            <p className="font-bold text-slate-800 mb-1">How accurate is this?</p>
            <p>
              It's an estimate. The digital SAT is adaptive, and College Board doesn't publish how correct answers convert to scores. This calculator converts your correct answers in each section to a 200–800 score on a simple linear scale, with an adjustment for an easier or harder second module, and shows a range rather than one exact number. The percentile comes from College Board's published percentile tables (checked 28 Nov 2026). For the most reliable number, take a full Bluebook practice test, which College Board scores for you. <a href="/methodology/" className="text-indigo-600 underline">How the estimate is made</a>.
            </p>
          </div>

          {/* Chart Visualizer */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">How Do You Stack Up?</span>
              <span className="text-xs text-slate-400">Illustrative curve around the {SAT_AVERAGE.total} average</span>
            </div>
            <div className="h-36 sm:h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="score" hide />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={() => ['', 'Population Density']}
                  />
                  <Area
                    type="monotone"
                    dataKey="density"
                    stroke="#4f46e5"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorScore)"
                  />
                  <ReferenceLine x={finalScore.total} stroke="#ef4444" strokeWidth={2.5} label={{ position: 'top', value: 'You', fill: '#ef4444', fontSize: 12, fontWeight: 700 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 font-medium px-1 sm:px-2 mt-1">
              <span>400</span>
              <span className="hidden sm:inline">600</span>
              <span>800</span>
              <span>{SAT_AVERAGE.total} avg</span>
              <span className="hidden sm:inline">1200</span>
              <span>1400</span>
              <span>1600</span>
            </div>
          </div>
        </section>

        {/* Educational Section */}
        <section className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-base sm:text-lg font-bold text-slate-800 mb-3 sm:mb-4 flex items-center gap-2 font-heading">
            <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />
            Why calculators are "just estimates"
          </h3>
          <div className="space-y-3 sm:space-y-4 text-sm text-slate-600 leading-relaxed">
            <p>
              Since the SAT went digital in 2023, the scoring algorithm has become <strong>multistage adaptive</strong>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div className="p-3 sm:p-4 rounded-xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-1 font-heading">Easy vs. Hard M2</h4>
                <p>If you don't perform well in Module 1, you are routed to an easier Module 2, which effectively caps your maximum possible score around 600-650.</p>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-slate-800 mb-1 font-heading">Point Weights</h4>
                <p>Two students with 10 wrong answers can have scores that differ by 50+ points depending on which specific questions they missed.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Score Goal Tracker */}
        <ScoreGoalTracker currentTotal={finalScore.total} />

        {/* Score History */}
        <ScoreHistory
          currentTotal={finalScore.total}
          currentRW={finalScore.rw.scaled}
          currentMath={finalScore.math.scaled}
        />

        {/* College Match */}
        <CollegeMatch totalScore={finalScore.total} />
      </div>

      {/* Full-width tools */}
      <div className="lg:col-span-12 space-y-6">
        <SuperscoreCalculator />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ACTSATConcordance />
          <PSATCalculator />
        </div>

        <TestDateCountdown />
      </div>
    </div>
  );
};

export default SATCalculator;
