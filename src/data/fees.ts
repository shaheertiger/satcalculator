// SAT fees, College Board "Fees Through June 2027" (checked 2026-11-28).
export const FEES_SOURCES = [
  { name: 'College Board: SAT test fees', url: 'https://satsuite.collegeboard.org/sat/registration/fees-refunds/test-fees', checked: '2026-11-28' },
  { name: 'College Board: SAT international fees', url: 'https://satsuite.collegeboard.org/sat/registration/international-testing/fees', checked: '2026-11-28' },
  { name: 'College Board: SAT refunds', url: 'https://satsuite.collegeboard.org/sat/registration/fees-refunds/refunds', checked: '2026-11-28' },
  { name: 'College Board: SAT fee waiver benefits', url: 'https://satsuite.collegeboard.org/sat/registration/fee-waivers/fee-waiver-benefits', checked: '2026-11-28' },
];

export const SAT_FEE = { registration: 68, international: 43, testCenterAsia: 24 };

export const SAT_FEES: Array<{ item: string; fee: string; note: string }> = [
  { item: 'SAT registration', fee: '$68', note: 'Same price on every test date' },
  { item: 'International fee', fee: '+$43', note: 'Added when you test outside the U.S. One flat fee; no regional pricing' },
  { item: 'Test center fee (some international centers)', fee: '$24', note: 'Centers in Hong Kong, Macau, Singapore, South Korea and Taiwan' },
  { item: 'Late registration', fee: '$38', note: 'After the regular deadline, before the late deadline' },
  { item: 'Change test center', fee: '$34', note: 'To change the date you cancel and re-register' },
  { item: 'Cancel (by the change deadline)', fee: '$34', note: 'Registration fee refunded minus this fee' },
  { item: 'Late cancel (after the change deadline)', fee: '$44', note: 'Until 11:59 p.m. ET the Thursday before the test' },
  { item: 'First 4 score reports', fee: 'Free', note: 'If ordered by 9 days after the test' },
  { item: 'Additional score report', fee: '$15 each', note: 'Per college or scholarship program' },
  { item: 'Rush score report', fee: '$31', note: 'Plus the $15 report fee; sent in 1–4 business days' },
  { item: 'Archived scores', fee: '$35', note: 'Plus report fees' },
  { item: 'Scores by phone', fee: '$15', note: 'Per call' },
  { item: 'Score verification', fee: '$55', note: 'Within 5 months of the test; reduced with a fee waiver' },
];

export const FEE_WAIVER_COVERS = [
  'Two free SATs',
  'Unlimited free score reports',
  'No late registration fee on the free tests',
  'No cancellation fees',
  'No international fee on the free tests (U.S. students testing abroad)',
  'College application fee waivers at participating colleges',
  'Free CSS Profile applications',
  'Reduced score verification fee',
];

export const FEE_WAIVER_ELIGIBLE = [
  'Enrolled in or eligible for the National School Lunch Program',
  'Family income within the USDA Income Eligibility Guidelines',
  'Enrolled in a program for low-income students, such as TRIO / Upward Bound',
  'Family receives public assistance',
  'Unhoused, or living in subsidized public housing or a foster home',
  'A ward of the state or an orphan',
];

// Sending scores (College Board score-sending pages, checked 2026-11-28).
export const SEND_SCORES_SOURCES = [
  { name: 'College Board: Sending scores (weekend SAT)', url: 'https://satsuite.collegeboard.org/scores/sending-sat-scores/weekend', checked: '2026-11-28' },
  { name: 'College Board: Sending scores (SAT School Day)', url: 'https://satsuite.collegeboard.org/scores/sending-sat-scores/school-day', checked: '2026-11-28' },
  { name: 'College Board: Score Choice', url: 'https://satsuite.collegeboard.org/scores/sending-sat-scores/additional/score-choice', checked: '2026-11-28' },
  { name: 'College Board: Rush reporting', url: 'https://satsuite.collegeboard.org/scores/sending-sat-scores/additional/rush-reporting', checked: '2026-11-28' },
];
