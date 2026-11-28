import type { SATState, SectionScore } from '../types';
import { ModuleDifficulty } from '../types';
import { MAX_QUESTIONS } from '../constants';
import { SAT_SECTION_PERCENTILES, SAT_TOTAL_PERCENTILES, type Pct } from '../data/sat';

// College Board SAT-taker (user group) percentiles, as a number for display: "99+" -> 99, "1-" -> 1.
const pctNumber = (p: Pct) => (p === '99+' ? 99 : p === '1-' ? 1 : Number(p));

const calculateSection = (
  m1: number,
  m2: number,
  difficulty: ModuleDifficulty,
  type: 'RW' | 'MATH'
): SectionScore => {
  const maxM1 = type === 'RW' ? MAX_QUESTIONS.RW_MODULE : MAX_QUESTIONS.MATH_MODULE;
  const maxM2 = type === 'RW' ? MAX_QUESTIONS.RW_MODULE : MAX_QUESTIONS.MATH_MODULE;
  const totalMax = maxM1 + maxM2;
  const rawTotal = m1 + m2;

  let multiplier = 600 / totalMax;

  if (difficulty === ModuleDifficulty.EASY && m1 > maxM1 * 0.7) {
    multiplier *= 0.85;
  } else if (difficulty === ModuleDifficulty.HARD) {
    multiplier *= 1.05;
  }

  let scaled = Math.round(200 + (rawTotal * multiplier));
  scaled = Math.min(800, Math.max(200, scaled));
  scaled = Math.round(scaled / 10) * 10;

  const row = SAT_SECTION_PERCENTILES.find((r) => r.score === scaled)!;
  const percentile = pctNumber(type === 'RW' ? row.rwUser : row.mathUser);

  return {
    raw: rawTotal,
    scaled,
    range: [Math.max(200, scaled - 40), Math.min(800, scaled + 30)],
    percentile
  };
};

export const getFullScore = (state: SATState) => {
  const rw = calculateSection(state.rwM1, state.rwM2, state.rwDifficulty, 'RW');
  const math = calculateSection(state.mathM1, state.mathM2, state.mathDifficulty, 'MATH');

  const total = rw.scaled + math.scaled;
  return {
    rw,
    math,
    total,
    totalPercentile: pctNumber(SAT_TOTAL_PERCENTILES.find((r) => r.score === total)!.user),
    totalRange: [rw.range[0] + math.range[0], Math.min(1600, rw.range[1] + math.range[1])]
  };
};
