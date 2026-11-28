// SAT percentiles, copied programmatically (scripts in session scratchpad) from College Board's live page
// "SAT Nationally Representative and User Percentiles"
// https://research.collegeboard.org/reports/sat-suite/understanding-scores/sat (checked 2026-11-28; the page shows no edition year).
// Percentile = the percentage of students with scores equal to or lower than the score.
// natRep: weighted to represent all U.S. 11th/12th graders. user: actual SAT takers who graduated in the past three school years.
export type Pct = string; // "99+", "1-" or a whole number as text

export const SAT_PERCENTILE_SOURCE = {
  name: 'College Board: SAT Nationally Representative and User Percentiles',
  url: 'https://research.collegeboard.org/reports/sat-suite/understanding-scores/sat',
  checked: '2026-11-28',
};

export const SAT_TOTAL_PERCENTILES: Array<{ score: number; natRep: Pct; user: Pct }> = [
  { score: 1600, natRep: '99+', user: '99+' },
  { score: 1590, natRep: '99+', user: '99+' },
  { score: 1580, natRep: '99+', user: '99+' },
  { score: 1570, natRep: '99+', user: '99+' },
  { score: 1560, natRep: '99+', user: '99+' },
  { score: 1550, natRep: '99+', user: '99' },
  { score: 1540, natRep: '99+', user: '99' },
  { score: 1530, natRep: '99+', user: '99' },
  { score: 1520, natRep: '99+', user: '98' },
  { score: 1510, natRep: '99', user: '98' },
  { score: 1500, natRep: '99', user: '97' },
  { score: 1490, natRep: '99', user: '97' },
  { score: 1480, natRep: '99', user: '97' },
  { score: 1470, natRep: '99', user: '96' },
  { score: 1460, natRep: '99', user: '96' },
  { score: 1450, natRep: '99', user: '95' },
  { score: 1440, natRep: '98', user: '95' },
  { score: 1430, natRep: '98', user: '94' },
  { score: 1420, natRep: '98', user: '94' },
  { score: 1410, natRep: '97', user: '93' },
  { score: 1400, natRep: '97', user: '93' },
  { score: 1390, natRep: '97', user: '92' },
  { score: 1380, natRep: '96', user: '91' },
  { score: 1370, natRep: '96', user: '91' },
  { score: 1360, natRep: '95', user: '90' },
  { score: 1350, natRep: '94', user: '89' },
  { score: 1340, natRep: '94', user: '88' },
  { score: 1330, natRep: '93', user: '88' },
  { score: 1320, natRep: '93', user: '87' },
  { score: 1310, natRep: '92', user: '86' },
  { score: 1300, natRep: '91', user: '85' },
  { score: 1290, natRep: '90', user: '84' },
  { score: 1280, natRep: '89', user: '83' },
  { score: 1270, natRep: '88', user: '82' },
  { score: 1260, natRep: '87', user: '81' },
  { score: 1250, natRep: '86', user: '80' },
  { score: 1240, natRep: '85', user: '79' },
  { score: 1230, natRep: '84', user: '78' },
  { score: 1220, natRep: '83', user: '77' },
  { score: 1210, natRep: '82', user: '76' },
  { score: 1200, natRep: '81', user: '75' },
  { score: 1190, natRep: '80', user: '74' },
  { score: 1180, natRep: '78', user: '72' },
  { score: 1170, natRep: '77', user: '71' },
  { score: 1160, natRep: '76', user: '70' },
  { score: 1150, natRep: '74', user: '69' },
  { score: 1140, natRep: '73', user: '67' },
  { score: 1130, natRep: '71', user: '66' },
  { score: 1120, natRep: '70', user: '65' },
  { score: 1110, natRep: '69', user: '63' },
  { score: 1100, natRep: '67', user: '62' },
  { score: 1090, natRep: '65', user: '60' },
  { score: 1080, natRep: '63', user: '59' },
  { score: 1070, natRep: '61', user: '58' },
  { score: 1060, natRep: '60', user: '56' },
  { score: 1050, natRep: '58', user: '55' },
  { score: 1040, natRep: '56', user: '53' },
  { score: 1030, natRep: '54', user: '52' },
  { score: 1020, natRep: '52', user: '50' },
  { score: 1010, natRep: '50', user: '48' },
  { score: 1000, natRep: '48', user: '47' },
  { score: 990, natRep: '46', user: '45' },
  { score: 980, natRep: '44', user: '44' },
  { score: 970, natRep: '42', user: '42' },
  { score: 960, natRep: '40', user: '41' },
  { score: 950, natRep: '38', user: '39' },
  { score: 940, natRep: '36', user: '38' },
  { score: 930, natRep: '35', user: '36' },
  { score: 920, natRep: '33', user: '35' },
  { score: 910, natRep: '31', user: '33' },
  { score: 900, natRep: '29', user: '32' },
  { score: 890, natRep: '27', user: '30' },
  { score: 880, natRep: '26', user: '29' },
  { score: 870, natRep: '24', user: '27' },
  { score: 860, natRep: '23', user: '26' },
  { score: 850, natRep: '21', user: '24' },
  { score: 840, natRep: '20', user: '23' },
  { score: 830, natRep: '18', user: '21' },
  { score: 820, natRep: '17', user: '20' },
  { score: 810, natRep: '16', user: '18' },
  { score: 800, natRep: '14', user: '17' },
  { score: 790, natRep: '13', user: '16' },
  { score: 780, natRep: '11', user: '14' },
  { score: 770, natRep: '10', user: '13' },
  { score: 760, natRep: '9', user: '12' },
  { score: 750, natRep: '8', user: '11' },
  { score: 740, natRep: '7', user: '10' },
  { score: 730, natRep: '6', user: '9' },
  { score: 720, natRep: '5', user: '8' },
  { score: 710, natRep: '4', user: '7' },
  { score: 700, natRep: '4', user: '6' },
  { score: 690, natRep: '3', user: '5' },
  { score: 680, natRep: '2', user: '5' },
  { score: 670, natRep: '2', user: '4' },
  { score: 660, natRep: '1', user: '4' },
  { score: 650, natRep: '1', user: '3' },
  { score: 640, natRep: '1', user: '3' },
  { score: 630, natRep: '1', user: '3' },
  { score: 620, natRep: '1-', user: '2' },
  { score: 610, natRep: '1-', user: '2' },
  { score: 600, natRep: '1-', user: '2' },
  { score: 590, natRep: '1-', user: '2' },
  { score: 580, natRep: '1-', user: '2' },
  { score: 570, natRep: '1-', user: '1' },
  { score: 560, natRep: '1-', user: '1' },
  { score: 550, natRep: '1-', user: '1' },
  { score: 540, natRep: '1-', user: '1' },
  { score: 530, natRep: '1-', user: '1' },
  { score: 520, natRep: '1-', user: '1' },
  { score: 510, natRep: '1-', user: '1' },
  { score: 500, natRep: '1-', user: '1' },
  { score: 490, natRep: '1-', user: '1-' },
  { score: 480, natRep: '1-', user: '1-' },
  { score: 470, natRep: '1-', user: '1-' },
  { score: 460, natRep: '1-', user: '1-' },
  { score: 450, natRep: '1-', user: '1-' },
  { score: 440, natRep: '1-', user: '1-' },
  { score: 430, natRep: '1-', user: '1-' },
  { score: 420, natRep: '1-', user: '1-' },
  { score: 410, natRep: '1-', user: '1-' },
  { score: 400, natRep: '1-', user: '1-' },
];

export const SAT_SECTION_PERCENTILES: Array<{ score: number; rwNatRep: Pct; rwUser: Pct; mathNatRep: Pct; mathUser: Pct }> = [
  { score: 800, rwNatRep: '99+', rwUser: '99+', mathNatRep: '99+', mathUser: '99+' },
  { score: 790, rwNatRep: '99+', rwUser: '99+', mathNatRep: '99+', mathUser: '99' },
  { score: 780, rwNatRep: '99+', rwUser: '99+', mathNatRep: '99', mathUser: '98' },
  { score: 770, rwNatRep: '99+', rwUser: '99', mathNatRep: '99', mathUser: '97' },
  { score: 760, rwNatRep: '99+', rwUser: '99', mathNatRep: '99', mathUser: '96' },
  { score: 750, rwNatRep: '99', rwUser: '98', mathNatRep: '98', mathUser: '95' },
  { score: 740, rwNatRep: '99', rwUser: '97', mathNatRep: '98', mathUser: '95' },
  { score: 730, rwNatRep: '99', rwUser: '96', mathNatRep: '97', mathUser: '94' },
  { score: 720, rwNatRep: '98', rwUser: '95', mathNatRep: '97', mathUser: '93' },
  { score: 710, rwNatRep: '97', rwUser: '94', mathNatRep: '96', mathUser: '92' },
  { score: 700, rwNatRep: '97', rwUser: '92', mathNatRep: '95', mathUser: '91' },
  { score: 690, rwNatRep: '96', rwUser: '91', mathNatRep: '94', mathUser: '90' },
  { score: 680, rwNatRep: '95', rwUser: '89', mathNatRep: '93', mathUser: '88' },
  { score: 670, rwNatRep: '93', rwUser: '88', mathNatRep: '92', mathUser: '87' },
  { score: 660, rwNatRep: '92', rwUser: '86', mathNatRep: '91', mathUser: '85' },
  { score: 650, rwNatRep: '90', rwUser: '84', mathNatRep: '90', mathUser: '84' },
  { score: 640, rwNatRep: '88', rwUser: '82', mathNatRep: '89', mathUser: '82' },
  { score: 630, rwNatRep: '86', rwUser: '80', mathNatRep: '87', mathUser: '81' },
  { score: 620, rwNatRep: '84', rwUser: '77', mathNatRep: '85', mathUser: '79' },
  { score: 610, rwNatRep: '81', rwUser: '75', mathNatRep: '83', mathUser: '77' },
  { score: 600, rwNatRep: '79', rwUser: '72', mathNatRep: '81', mathUser: '75' },
  { score: 590, rwNatRep: '76', rwUser: '70', mathNatRep: '79', mathUser: '73' },
  { score: 580, rwNatRep: '74', rwUser: '67', mathNatRep: '76', mathUser: '71' },
  { score: 570, rwNatRep: '71', rwUser: '65', mathNatRep: '73', mathUser: '69' },
  { score: 560, rwNatRep: '68', rwUser: '62', mathNatRep: '71', mathUser: '66' },
  { score: 550, rwNatRep: '65', rwUser: '59', mathNatRep: '68', mathUser: '64' },
  { score: 540, rwNatRep: '62', rwUser: '56', mathNatRep: '65', mathUser: '61' },
  { score: 530, rwNatRep: '58', rwUser: '53', mathNatRep: '61', mathUser: '59' },
  { score: 520, rwNatRep: '55', rwUser: '50', mathNatRep: '57', mathUser: '56' },
  { score: 510, rwNatRep: '51', rwUser: '47', mathNatRep: '52', mathUser: '53' },
  { score: 500, rwNatRep: '48', rwUser: '43', mathNatRep: '47', mathUser: '50' },
  { score: 490, rwNatRep: '44', rwUser: '40', mathNatRep: '44', mathUser: '48' },
  { score: 480, rwNatRep: '41', rwUser: '37', mathNatRep: '40', mathUser: '45' },
  { score: 470, rwNatRep: '38', rwUser: '34', mathNatRep: '36', mathUser: '42' },
  { score: 460, rwNatRep: '34', rwUser: '32', mathNatRep: '32', mathUser: '40' },
  { score: 450, rwNatRep: '31', rwUser: '29', mathNatRep: '29', mathUser: '37' },
  { score: 440, rwNatRep: '28', rwUser: '26', mathNatRep: '25', mathUser: '34' },
  { score: 430, rwNatRep: '24', rwUser: '24', mathNatRep: '23', mathUser: '31' },
  { score: 420, rwNatRep: '22', rwUser: '21', mathNatRep: '20', mathUser: '28' },
  { score: 410, rwNatRep: '19', rwUser: '19', mathNatRep: '17', mathUser: '24' },
  { score: 400, rwNatRep: '16', rwUser: '16', mathNatRep: '15', mathUser: '21' },
  { score: 390, rwNatRep: '13', rwUser: '14', mathNatRep: '13', mathUser: '18' },
  { score: 380, rwNatRep: '11', rwUser: '11', mathNatRep: '10', mathUser: '15' },
  { score: 370, rwNatRep: '9', rwUser: '9', mathNatRep: '9', mathUser: '12' },
  { score: 360, rwNatRep: '7', rwUser: '8', mathNatRep: '7', mathUser: '10' },
  { score: 350, rwNatRep: '5', rwUser: '6', mathNatRep: '5', mathUser: '8' },
  { score: 340, rwNatRep: '3', rwUser: '5', mathNatRep: '4', mathUser: '6' },
  { score: 330, rwNatRep: '2', rwUser: '4', mathNatRep: '3', mathUser: '5' },
  { score: 320, rwNatRep: '2', rwUser: '3', mathNatRep: '2', mathUser: '4' },
  { score: 310, rwNatRep: '1', rwUser: '2', mathNatRep: '1', mathUser: '3' },
  { score: 300, rwNatRep: '1', rwUser: '2', mathNatRep: '1', mathUser: '2' },
  { score: 290, rwNatRep: '1-', rwUser: '2', mathNatRep: '1-', mathUser: '2' },
  { score: 280, rwNatRep: '1-', rwUser: '1', mathNatRep: '1-', mathUser: '2' },
  { score: 270, rwNatRep: '1-', rwUser: '1', mathNatRep: '1-', mathUser: '1' },
  { score: 260, rwNatRep: '1-', rwUser: '1', mathNatRep: '1-', mathUser: '1' },
  { score: 250, rwNatRep: '1-', rwUser: '1', mathNatRep: '1-', mathUser: '1' },
  { score: 240, rwNatRep: '1-', rwUser: '1', mathNatRep: '1-', mathUser: '1' },
  { score: 230, rwNatRep: '1-', rwUser: '1', mathNatRep: '1-', mathUser: '1' },
  { score: 220, rwNatRep: '1-', rwUser: '1', mathNatRep: '1-', mathUser: '1' },
  { score: 210, rwNatRep: '1-', rwUser: '1', mathNatRep: '1-', mathUser: '1' },
  { score: 200, rwNatRep: '1-', rwUser: '1-', mathNatRep: '1-', mathUser: '1-' },
];

// Class of 2026: College Board "2026 SAT Suite of Assessments Annual Report - Total Group".
export const SAT_AVERAGE = {
  classOf: 2026,
  testTakers: 1954833,
  total: 1045,
  rw: 528,
  math: 517,
  metBothBenchmarks: 42,
  prior: { classOf: 2025, testTakers: 2004965, total: 1029, rw: 521, math: 508 },
  source: {
    name: 'College Board: 2026 SAT Suite of Assessments Annual Report, Total Group (PDF)',
    url: 'https://reports.collegeboard.org/media/pdf/2026-total-group-sat-suite-of-assessments-annual-report-ada.pdf',
    checked: '2026-11-28',
  },
};

// College and career readiness benchmarks (section scores).
export const SAT_BENCHMARKS = { rw: 480, math: 530 };

export function totalPercentile(score: number) {
  return SAT_TOTAL_PERCENTILES.find((r) => r.score === score)!;
}

// "81st", "99th+", "below 1st"
export function ordinal(p: Pct): string {
  if (p === '99+') return '99th+';
  if (p === '1-') return 'below 1st';
  const n = Number(p);
  const suffix = n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[n % 10] ?? 'th';
  return `${n}${suffix}`;
}

// Lowest total score at or above a given user-group percentile (reverse lookup).
export function scoreForUserPercentile(target: number) {
  const rows = [...SAT_TOTAL_PERCENTILES].reverse();
  return rows.find((r) => r.user !== '1-' && (r.user === '99+' || Number(r.user) >= target))!;
}

// Class of 2026 score distribution, same annual report (Total Scores, score bands).
export const SAT_SCORE_BANDS_2026 = {
  perfect1600: { students: 691, percent: '0.04%' },
  bands: [
    { band: '1400–1600', students: 167152, percent: 9 },
    { band: '1200–1390', students: 377381, percent: 19 },
    { band: '1000–1190', students: 549902, percent: 28 },
    { band: '800–990', students: 562438, percent: 29 },
    { band: '600–790', students: 251378, percent: 13 },
    { band: '400–590', students: 46582, percent: 2 },
  ],
};

// Score scales, same annual report ("Score Ranges").
export const SCORE_SCALES = {
  sat: { total: [400, 1600], section: [200, 800] },
  psatNmsqt: { total: [320, 1520], section: [160, 760] },
  psat89: { total: [240, 1440], section: [120, 720] },
};

export const CALCULATOR_POLICY_SOURCE = {
  name: 'College Board: SAT Suite of Assessments Calculator Policy',
  url: 'https://satsuite.collegeboard.org/in-school-assessments/calculator-policy',
  checked: '2026-11-28',
};
export const DESMOS_TEST_PDF_SOURCE = {
  name: 'Desmos: Calculators on the PSAT 8/9 & 10, PSAT/NMSQT, SAT and AP Exams (PDF, updated for SY2026-2027)',
  url: 'https://www.desmos.com/assessment-pdfs/CollegeBoard_Desmos_Calculator_AP_SAT.pdf',
  checked: '2026-11-28',
};
