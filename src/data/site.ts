// Topic clusters: every page that belongs to a cluster is listed here, so each article can show
// "Everything Else About …" with all its siblings, and hubs can link to all their children.
export type Cluster = 'sat-scores' | 'psat' | 'calculators' | 'registration';

export const CLUSTERS: Record<Cluster, { title: string; hub: { href: string; text: string }; pages: Array<{ href: string; text: string }> }> = {
  'sat-scores': {
    title: 'Everything Else About SAT Scores',
    hub: { href: '/sat-score-range/', text: 'SAT score range and percentiles' },
    pages: [
      { href: '/', text: 'SAT score calculator' },
      { href: '/sat-score-range/', text: 'SAT score range: 400–1600 with percentiles' },
      { href: '/sat-percentile-calculator/', text: 'SAT percentile calculator' },
      { href: '/what-percentile-is-a-1400-sat/', text: '1400 SAT percentile' },
      { href: '/what-percentile-is-a-1500-sat/', text: '1500 SAT percentile' },
      { href: '/highest-sat-score/', text: 'Highest SAT score: 1600' },
      { href: '/average-sat-score/', text: 'Average SAT score' },
      { href: '/blog/what-is-a-good-sat-score/', text: 'What is a good SAT score?' },
      { href: '/how-many-questions-can-you-miss-on-the-sat/', text: 'How many questions can you miss on the SAT?' },
      { href: '/how-to-calculate-sat-score/', text: 'How to calculate your SAT score' },
      { href: '/how-digital-sat-is-scored/', text: 'How the digital SAT is scored' },
      { href: '/can-you-superscore-digital-sat/', text: 'Can you superscore the digital SAT?' },
      { href: '/how-much-does-the-sat-cost/', text: 'How much the SAT costs in 2026' },
    ],
  },
  psat: {
    title: 'Everything Else About the PSAT',
    hub: { href: '/psat-score-calculator/', text: 'PSAT score calculator' },
    pages: [
      { href: '/psat-score-calculator/', text: 'PSAT score calculator' },
      { href: '/psat-score-range/', text: 'PSAT score range: 320–1520' },
      { href: '/what-is-a-good-psat-score/', text: 'What is a good PSAT score?' },
      { href: '/psat-percentiles/', text: 'PSAT percentiles (full table)' },
      { href: '/psat-calculator-policy/', text: 'PSAT calculator policy' },
      { href: '/national-merit-cutoff-by-state/', text: 'National Merit cutoffs by state' },
      { href: '/highest-psat-score/', text: 'Highest PSAT score: 1520' },
    ],
  },
  calculators: {
    title: 'Everything Else About SAT Calculators',
    hub: { href: '/sat-approved-calculators/', text: 'SAT approved calculators' },
    pages: [
      { href: '/sat-approved-calculators/', text: 'SAT approved calculators' },
      { href: '/desmos-calculator-sat/', text: 'Which Desmos calculator is on the SAT?' },
      { href: '/blog/is-a-calculator-allowed-on-the-sat/', text: 'Is a calculator allowed on the SAT?' },
      { href: '/psat-calculator-policy/', text: 'PSAT calculator policy' },
      { href: '/how-to-use-desmos-on-the-sat/', text: 'How to use Desmos on the SAT' },
      { href: '/is-the-ti-84-plus-ce-allowed-on-the-sat/', text: 'Is the TI-84 Plus CE allowed on the SAT?' },
    ],
  },
  registration: {
    title: 'Everything Else About Taking the SAT',
    hub: { href: '/how-much-does-the-sat-cost/', text: 'How much the SAT costs' },
    pages: [
      { href: '/how-much-does-the-sat-cost/', text: 'How much the SAT costs in 2026' },
      { href: '/blog/can-you-take-the-sat-after-high-school/', text: 'Can you take the SAT after high school?' },
      { href: '/can-you-superscore-digital-sat/', text: 'Can you superscore the digital SAT?' },
      { href: '/how-to-send-sat-scores/', text: 'How to send SAT scores to colleges' },
    ],
  },
};

export const ORG = {
  '@type': 'Organization',
  '@id': 'https://satcalculator.co/#organization',
  name: 'satcalculator.co',
  url: 'https://satcalculator.co/',
  logo: 'https://satcalculator.co/icon-512.png',
};
export const WEBSITE = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://satcalculator.co/#website',
  name: 'satcalculator.co',
  url: 'https://satcalculator.co/',
  publisher: { '@id': 'https://satcalculator.co/#organization' },
  inLanguage: 'en',
};
