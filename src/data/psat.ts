// PSAT/NMSQT data. Every figure from an official College Board page unless marked.
// Percentiles: College Board "PSAT/NMSQT Nationally Representative and User Percentiles"
// https://research.collegeboard.org/reports/sat-suite/understanding-scores/psat-nmsqt (checked 2026-11-28; no edition year on the page).
// User group = students who took the PSAT/NMSQT or PSAT 10 in the past three school years.
import type { Pct } from './sat';

export const PSAT_PERCENTILE_SOURCE = {
  name: 'College Board: PSAT/NMSQT Nationally Representative and User Percentiles',
  url: 'https://research.collegeboard.org/reports/sat-suite/understanding-scores/psat-nmsqt',
  checked: '2026-11-28',
};
export const PSAT_SCORES_SOURCE = {
  name: 'College Board: SAT Suite score structure (score ranges)',
  url: 'https://satsuite.collegeboard.org/k12-educators/about/understand-scores-benchmarks/score-structure',
  checked: '2026-11-28',
};
export const PSAT_BENCHMARKS_SOURCE = {
  name: 'College Board: SAT Suite benchmarks',
  url: 'https://satsuite.collegeboard.org/k12-educators/about/understand-scores-benchmarks/benchmarks',
  checked: '2026-11-28',
};
export const PSAT_GUIDE_SOURCE = {
  name: 'College Board: Fall 2026 PSAT/NMSQT Student Guide (PDF)',
  url: 'https://satsuite.collegeboard.org/media/pdf/psat-nmsqt-student-guide.pdf',
  checked: '2026-11-28',
};
export const PSAT_RELEASE_SOURCE = {
  name: 'College Board: Score release dates',
  url: 'https://satsuite.collegeboard.org/scores/score-release-dates',
  checked: '2026-11-28',
};

export const PSAT_PERCENTILES: Array<{ score: number; g10NatRep: Pct; g10User: Pct; g11NatRep: Pct; g11User: Pct }> = [
  { score: 1520, g10NatRep: '99+', g10User: '99+', g11NatRep: '99+', g11User: '99+' },
  { score: 1510, g10NatRep: '99+', g10User: '99+', g11NatRep: '99+', g11User: '99+' },
  { score: 1500, g10NatRep: '99+', g10User: '99+', g11NatRep: '99+', g11User: '99+' },
  { score: 1490, g10NatRep: '99+', g10User: '99+', g11NatRep: '99+', g11User: '99' },
  { score: 1480, g10NatRep: '99+', g10User: '99+', g11NatRep: '99+', g11User: '99' },
  { score: 1470, g10NatRep: '99+', g10User: '99+', g11NatRep: '99+', g11User: '99' },
  { score: 1460, g10NatRep: '99+', g10User: '99+', g11NatRep: '99+', g11User: '99' },
  { score: 1450, g10NatRep: '99+', g10User: '99+', g11NatRep: '99+', g11User: '98' },
  { score: 1440, g10NatRep: '99+', g10User: '99+', g11NatRep: '99+', g11User: '98' },
  { score: 1430, g10NatRep: '99+', g10User: '99', g11NatRep: '99+', g11User: '98' },
  { score: 1420, g10NatRep: '99', g10User: '99', g11NatRep: '99', g11User: '97' },
  { score: 1410, g10NatRep: '99', g10User: '99', g11NatRep: '99', g11User: '97' },
  { score: 1400, g10NatRep: '99', g10User: '99', g11NatRep: '99', g11User: '96' },
  { score: 1390, g10NatRep: '99', g10User: '99', g11NatRep: '99', g11User: '96' },
  { score: 1380, g10NatRep: '99', g10User: '99', g11NatRep: '99', g11User: '96' },
  { score: 1370, g10NatRep: '99', g10User: '99', g11NatRep: '99', g11User: '95' },
  { score: 1360, g10NatRep: '99', g10User: '98', g11NatRep: '98', g11User: '95' },
  { score: 1350, g10NatRep: '98', g10User: '98', g11NatRep: '98', g11User: '94' },
  { score: 1340, g10NatRep: '98', g10User: '98', g11NatRep: '98', g11User: '94' },
  { score: 1330, g10NatRep: '98', g10User: '98', g11NatRep: '97', g11User: '93' },
  { score: 1320, g10NatRep: '98', g10User: '97', g11NatRep: '97', g11User: '92' },
  { score: 1310, g10NatRep: '97', g10User: '97', g11NatRep: '97', g11User: '92' },
  { score: 1300, g10NatRep: '97', g10User: '97', g11NatRep: '96', g11User: '91' },
  { score: 1290, g10NatRep: '97', g10User: '96', g11NatRep: '96', g11User: '90' },
  { score: 1280, g10NatRep: '97', g10User: '96', g11NatRep: '95', g11User: '90' },
  { score: 1270, g10NatRep: '96', g10User: '96', g11NatRep: '95', g11User: '89' },
  { score: 1260, g10NatRep: '96', g10User: '95', g11NatRep: '94', g11User: '88' },
  { score: 1250, g10NatRep: '95', g10User: '95', g11NatRep: '94', g11User: '87' },
  { score: 1240, g10NatRep: '95', g10User: '94', g11NatRep: '93', g11User: '86' },
  { score: 1230, g10NatRep: '94', g10User: '94', g11NatRep: '92', g11User: '85' },
  { score: 1220, g10NatRep: '94', g10User: '93', g11NatRep: '92', g11User: '84' },
  { score: 1210, g10NatRep: '93', g10User: '92', g11NatRep: '91', g11User: '83' },
  { score: 1200, g10NatRep: '92', g10User: '92', g11NatRep: '90', g11User: '82' },
  { score: 1190, g10NatRep: '91', g10User: '91', g11NatRep: '89', g11User: '81' },
  { score: 1180, g10NatRep: '91', g10User: '90', g11NatRep: '88', g11User: '80' },
  { score: 1170, g10NatRep: '90', g10User: '89', g11NatRep: '87', g11User: '79' },
  { score: 1160, g10NatRep: '89', g10User: '88', g11NatRep: '86', g11User: '77' },
  { score: 1150, g10NatRep: '88', g10User: '87', g11NatRep: '85', g11User: '76' },
  { score: 1140, g10NatRep: '87', g10User: '87', g11NatRep: '84', g11User: '75' },
  { score: 1130, g10NatRep: '86', g10User: '86', g11NatRep: '83', g11User: '73' },
  { score: 1120, g10NatRep: '84', g10User: '85', g11NatRep: '82', g11User: '72' },
  { score: 1110, g10NatRep: '83', g10User: '83', g11NatRep: '81', g11User: '71' },
  { score: 1100, g10NatRep: '82', g10User: '82', g11NatRep: '79', g11User: '69' },
  { score: 1090, g10NatRep: '81', g10User: '81', g11NatRep: '77', g11User: '68' },
  { score: 1080, g10NatRep: '79', g10User: '80', g11NatRep: '76', g11User: '66' },
  { score: 1070, g10NatRep: '78', g10User: '79', g11NatRep: '74', g11User: '65' },
  { score: 1060, g10NatRep: '76', g10User: '77', g11NatRep: '73', g11User: '63' },
  { score: 1050, g10NatRep: '75', g10User: '76', g11NatRep: '70', g11User: '61' },
  { score: 1040, g10NatRep: '73', g10User: '75', g11NatRep: '68', g11User: '60' },
  { score: 1030, g10NatRep: '71', g10User: '73', g11NatRep: '65', g11User: '58' },
  { score: 1020, g10NatRep: '69', g10User: '72', g11NatRep: '63', g11User: '57' },
  { score: 1010, g10NatRep: '67', g10User: '70', g11NatRep: '61', g11User: '55' },
  { score: 1000, g10NatRep: '65', g10User: '69', g11NatRep: '59', g11User: '53' },
  { score: 990, g10NatRep: '63', g10User: '67', g11NatRep: '57', g11User: '51' },
  { score: 980, g10NatRep: '62', g10User: '65', g11NatRep: '55', g11User: '50' },
  { score: 970, g10NatRep: '60', g10User: '64', g11NatRep: '53', g11User: '48' },
  { score: 960, g10NatRep: '58', g10User: '62', g11NatRep: '51', g11User: '46' },
  { score: 950, g10NatRep: '56', g10User: '60', g11NatRep: '48', g11User: '44' },
  { score: 940, g10NatRep: '54', g10User: '58', g11NatRep: '46', g11User: '43' },
  { score: 930, g10NatRep: '52', g10User: '56', g11NatRep: '44', g11User: '41' },
  { score: 920, g10NatRep: '50', g10User: '55', g11NatRep: '42', g11User: '39' },
  { score: 910, g10NatRep: '48', g10User: '53', g11NatRep: '39', g11User: '37' },
  { score: 900, g10NatRep: '46', g10User: '51', g11NatRep: '37', g11User: '36' },
  { score: 890, g10NatRep: '44', g10User: '49', g11NatRep: '35', g11User: '34' },
  { score: 880, g10NatRep: '42', g10User: '47', g11NatRep: '33', g11User: '32' },
  { score: 870, g10NatRep: '40', g10User: '45', g11NatRep: '31', g11User: '30' },
  { score: 860, g10NatRep: '38', g10User: '43', g11NatRep: '29', g11User: '29' },
  { score: 850, g10NatRep: '36', g10User: '41', g11NatRep: '28', g11User: '27' },
  { score: 840, g10NatRep: '33', g10User: '38', g11NatRep: '26', g11User: '25' },
  { score: 830, g10NatRep: '31', g10User: '36', g11NatRep: '24', g11User: '24' },
  { score: 820, g10NatRep: '28', g10User: '34', g11NatRep: '21', g11User: '22' },
  { score: 810, g10NatRep: '26', g10User: '32', g11NatRep: '20', g11User: '21' },
  { score: 800, g10NatRep: '24', g10User: '30', g11NatRep: '18', g11User: '19' },
  { score: 790, g10NatRep: '22', g10User: '28', g11NatRep: '15', g11User: '18' },
  { score: 780, g10NatRep: '19', g10User: '26', g11NatRep: '14', g11User: '17' },
  { score: 770, g10NatRep: '17', g10User: '25', g11NatRep: '12', g11User: '15' },
  { score: 760, g10NatRep: '15', g10User: '23', g11NatRep: '10', g11User: '14' },
  { score: 750, g10NatRep: '13', g10User: '21', g11NatRep: '8', g11User: '13' },
  { score: 740, g10NatRep: '11', g10User: '19', g11NatRep: '8', g11User: '12' },
  { score: 730, g10NatRep: '9', g10User: '18', g11NatRep: '7', g11User: '11' },
  { score: 720, g10NatRep: '8', g10User: '16', g11NatRep: '5', g11User: '10' },
  { score: 710, g10NatRep: '6', g10User: '15', g11NatRep: '3', g11User: '9' },
  { score: 700, g10NatRep: '5', g10User: '13', g11NatRep: '2', g11User: '8' },
  { score: 690, g10NatRep: '4', g10User: '12', g11NatRep: '2', g11User: '7' },
  { score: 680, g10NatRep: '3', g10User: '11', g11NatRep: '1', g11User: '7' },
  { score: 670, g10NatRep: '2', g10User: '10', g11NatRep: '1', g11User: '6' },
  { score: 660, g10NatRep: '2', g10User: '9', g11NatRep: '1-', g11User: '5' },
  { score: 650, g10NatRep: '1', g10User: '8', g11NatRep: '1-', g11User: '5' },
  { score: 640, g10NatRep: '1', g10User: '8', g11NatRep: '1-', g11User: '4' },
  { score: 630, g10NatRep: '1', g10User: '7', g11NatRep: '1-', g11User: '4' },
  { score: 620, g10NatRep: '1', g10User: '6', g11NatRep: '1-', g11User: '4' },
  { score: 610, g10NatRep: '1-', g10User: '6', g11NatRep: '1-', g11User: '3' },
  { score: 600, g10NatRep: '1-', g10User: '5', g11NatRep: '1-', g11User: '3' },
  { score: 590, g10NatRep: '1-', g10User: '5', g11NatRep: '1-', g11User: '3' },
  { score: 580, g10NatRep: '1-', g10User: '5', g11NatRep: '1-', g11User: '3' },
  { score: 570, g10NatRep: '1-', g10User: '4', g11NatRep: '1-', g11User: '3' },
  { score: 560, g10NatRep: '1-', g10User: '4', g11NatRep: '1-', g11User: '2' },
  { score: 550, g10NatRep: '1-', g10User: '4', g11NatRep: '1-', g11User: '2' },
  { score: 540, g10NatRep: '1-', g10User: '4', g11NatRep: '1-', g11User: '2' },
  { score: 530, g10NatRep: '1-', g10User: '3', g11NatRep: '1-', g11User: '2' },
  { score: 520, g10NatRep: '1-', g10User: '3', g11NatRep: '1-', g11User: '2' },
  { score: 510, g10NatRep: '1-', g10User: '3', g11NatRep: '1-', g11User: '2' },
  { score: 500, g10NatRep: '1-', g10User: '3', g11NatRep: '1-', g11User: '2' },
  { score: 490, g10NatRep: '1-', g10User: '2', g11NatRep: '1-', g11User: '1' },
  { score: 480, g10NatRep: '1-', g10User: '2', g11NatRep: '1-', g11User: '1' },
  { score: 470, g10NatRep: '1-', g10User: '2', g11NatRep: '1-', g11User: '1' },
  { score: 460, g10NatRep: '1-', g10User: '2', g11NatRep: '1-', g11User: '1' },
  { score: 450, g10NatRep: '1-', g10User: '1', g11NatRep: '1-', g11User: '1' },
  { score: 440, g10NatRep: '1-', g10User: '1', g11NatRep: '1-', g11User: '1' },
  { score: 430, g10NatRep: '1-', g10User: '1', g11NatRep: '1-', g11User: '1' },
  { score: 420, g10NatRep: '1-', g10User: '1', g11NatRep: '1-', g11User: '1-' },
  { score: 410, g10NatRep: '1-', g10User: '1', g11NatRep: '1-', g11User: '1-' },
  { score: 400, g10NatRep: '1-', g10User: '1', g11NatRep: '1-', g11User: '1-' },
  { score: 390, g10NatRep: '1-', g10User: '1', g11NatRep: '1-', g11User: '1-' },
  { score: 380, g10NatRep: '1-', g10User: '1', g11NatRep: '1-', g11User: '1-' },
  { score: 370, g10NatRep: '1-', g10User: '1', g11NatRep: '1-', g11User: '1-' },
  { score: 360, g10NatRep: '1-', g10User: '1-', g11NatRep: '1-', g11User: '1-' },
  { score: 350, g10NatRep: '1-', g10User: '1-', g11NatRep: '1-', g11User: '1-' },
  { score: 340, g10NatRep: '1-', g10User: '1-', g11NatRep: '1-', g11User: '1-' },
  { score: 330, g10NatRep: '1-', g10User: '1-', g11NatRep: '1-', g11User: '1-' },
  { score: 320, g10NatRep: '1-', g10User: '1-', g11NatRep: '1-', g11User: '1-' },
];

export const PSAT_SCALES = {
  psatNmsqt: { total: [320, 1520], section: [160, 760] },
  psat10: { total: [320, 1520], section: [160, 760] },
  psat89: { total: [240, 1440], section: [120, 720] },
  selectionIndex: [48, 228],
};

// Grade-level benchmarks (meets or exceeds), College Board benchmarks page.
export const PSAT_BENCHMARKS = [
  { grade: 'Grade 11 (PSAT/NMSQT, PSAT 10)', rw: 460, math: 510 },
  { grade: 'Grade 10 (PSAT/NMSQT, PSAT 10)', rw: 430, math: 480 },
  { grade: 'Grade 9 (PSAT 8/9)', rw: 410, math: 450 },
  { grade: 'SAT (college and career readiness)', rw: 480, math: 530 },
];

export const PSAT_COST = { psatNmsqt: 18, psat89: 14, year: 2026 };

// Fall 2026 PSAT/NMSQT score release for students, by when the school submitted answers.
export const PSAT_RELEASE_2026 = [
  { submittedBy: '9 Oct 2026', students: '22 Oct 2026' },
  { submittedBy: '23 Oct 2026', students: '5 Nov 2026' },
  { submittedBy: '30 Oct 2026', students: '12 Nov 2026' },
];

// National Merit Semifinalist Selection Index cutoffs. NOT an official NMSC publication:
// compiled by Compass Education Group from school notifications (NMSC notifies schools; it does not post state cutoffs).
export const NMSF_SOURCE = {
  name: 'Compass Education Group: National Merit Semifinalist Cutoffs, Class of 2027 (posted 6 Sep 2026)',
  url: 'https://www.compassprep.com/national-merit-semifinalist-cutoffs-class-of-2027-archive/',
  checked: '2026-11-28',
};
export const NMSF_SUMMARY = { classOf: 2027, semifinalists: 16230, commended: 208, commendedPrior: 210, released: '9 Sep 2026' };
export const NMSF_CUTOFFS: Array<{ state: string; c2027: number; c2026: number }> = [
  { state: 'Alabama', c2027: 210, c2026: 214 },
  { state: 'Alaska', c2027: 208, c2026: 215 },
  { state: 'Arizona', c2027: 215, c2026: 218 },
  { state: 'Arkansas', c2027: 210, c2026: 215 },
  { state: 'California', c2027: 220, c2026: 224 },
  { state: 'Colorado', c2027: 217, c2026: 219 },
  { state: 'Connecticut', c2027: 220, c2026: 223 },
  { state: 'Delaware', c2027: 219, c2026: 220 },
  { state: 'Florida', c2027: 216, c2026: 219 },
  { state: 'Georgia', c2027: 217, c2026: 220 },
  { state: 'Hawaii', c2027: 218, c2026: 219 },
  { state: 'Idaho', c2027: 211, c2026: 215 },
  { state: 'Illinois', c2027: 218, c2026: 222 },
  { state: 'Indiana', c2027: 215, c2026: 218 },
  { state: 'Iowa', c2027: 210, c2026: 214 },
  { state: 'Kansas', c2027: 212, c2026: 216 },
  { state: 'Kentucky', c2027: 211, c2026: 214 },
  { state: 'Louisiana', c2027: 211, c2026: 216 },
  { state: 'Maine', c2027: 214, c2026: 217 },
  { state: 'Maryland', c2027: 221, c2026: 224 },
  { state: 'Massachusetts', c2027: 221, c2026: 225 },
  { state: 'Michigan', c2027: 216, c2026: 220 },
  { state: 'Minnesota', c2027: 214, c2026: 219 },
  { state: 'Mississippi', c2027: 211, c2026: 213 },
  { state: 'Missouri', c2027: 214, c2026: 217 },
  { state: 'Montana', c2027: 208, c2026: 213 },
  { state: 'Nebraska', c2027: 212, c2026: 214 },
  { state: 'Nevada', c2027: 211, c2026: 214 },
  { state: 'New Hampshire', c2027: 215, c2026: 219 },
  { state: 'New Jersey', c2027: 223, c2026: 225 },
  { state: 'New Mexico', c2027: 209, c2026: 210 },
  { state: 'New York', c2027: 220, c2026: 223 },
  { state: 'North Carolina', c2027: 217, c2026: 220 },
  { state: 'North Dakota', c2027: 208, c2026: 210 },
  { state: 'Ohio', c2027: 216, c2026: 219 },
  { state: 'Oklahoma', c2027: 210, c2026: 212 },
  { state: 'Oregon', c2027: 216, c2026: 219 },
  { state: 'Pennsylvania', c2027: 219, c2026: 221 },
  { state: 'Rhode Island', c2027: 213, c2026: 219 },
  { state: 'South Carolina', c2027: 212, c2026: 215 },
  { state: 'South Dakota', c2027: 210, c2026: 211 },
  { state: 'Tennessee', c2027: 214, c2026: 219 },
  { state: 'Texas', c2027: 219, c2026: 222 },
  { state: 'Utah', c2027: 209, c2026: 213 },
  { state: 'Vermont', c2027: 212, c2026: 216 },
  { state: 'Virginia', c2027: 221, c2026: 224 },
  { state: 'Washington', c2027: 221, c2026: 224 },
  { state: 'West Virginia', c2027: 208, c2026: 210 },
  { state: 'Wisconsin', c2027: 212, c2026: 215 },
  { state: 'Wyoming', c2027: 208, c2026: 210 },
  { state: 'District of Columbia', c2027: 223, c2026: 225 },
  { state: 'Studying Abroad', c2027: 223, c2026: 225 },
  { state: 'U.S. Territories', c2027: 208, c2026: 210 },
];

export function psatPercentile(score: number) {
  return PSAT_PERCENTILES.find((r) => r.score === score)!;
}
export function selectionIndex(rw: number, math: number) {
  return (2 * rw + math) / 10;
}

// NMSC program steps for the 2028 competition (2026 PSAT/NMSQT), as printed in College Board's
// Fall 2026 PSAT/NMSQT Student Guide (NMSC section).
export const NMSF_STEPS = [
  { stage: 'Entrants', count: '1,300,000', when: 'Take the PSAT/NMSQT in October 2026' },
  { stage: 'High scorers', count: '50,000', when: 'Lists sent to principals, April 2027' },
  { stage: 'Commended Students', count: '34,000', when: 'Notified late September 2027' },
  { stage: 'Semifinalists', count: '16,000', when: 'Notified early September 2027 (highest scorers in each state)' },
  { stage: 'Finalists', count: '15,000', when: 'Notified February 2028' },
  { stage: 'Merit Scholarship winners', count: '6,700', when: 'From March 2028' },
  { stage: 'Special Scholarship recipients', count: '620', when: 'From March 2028' },
];

// 11th-grade PSAT/NMSQT and PSAT 10 score distribution, 2025-26 school year
// (College Board 2026 SAT Suite Annual Report, Total Group).
export const PSAT_G11_DISTRIBUTION_2026 = {
  quartiles: { p25: 850, p50: 990, p75: 1150 },
  bands: [
    { band: '1400–1520', students: 52398, percent: 4 },
    { band: '1200–1390', students: 225352, percent: 16 },
    { band: '1000–1190', students: 417366, percent: 30 },
    { band: '800–990', students: 459821, percent: 33 },
    { band: '600–790', students: 206240, percent: 15 },
    { band: '320–590', students: 39851, percent: 3 },
  ],
  source: {
    name: 'College Board: 2026 SAT Suite of Assessments Annual Report, Total Group (PDF)',
    url: 'https://reports.collegeboard.org/media/pdf/2026-total-group-sat-suite-of-assessments-annual-report-ada.pdf',
    checked: '2026-11-28',
  },
};
