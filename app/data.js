// AngkaNusa — Indonesia in Numbers: the figures behind the site.
//
// Every number below was read from its source on 28 November 2026 and is
// shown on the site together with that source and its year. Nothing here is
// estimated by us, rounded beyond the display, or invented:
//   - National indicators: World Bank Open Data, api.worldbank.org, country
//     IDN (indicator codes in the `code` field of each indicator).
//   - Provinces: Statistics Indonesia (BPS) mid-2025 population estimates,
//     as published on Wikipedia's "Provinces of Indonesia".
// Figures whose latest year is not 2024 are shown with their own year.

export const META = {
  country: 'Indonesia',
  countryCode: 'IDN',
  retrieved: '28 November 2026',
  nationalSource: 'World Bank Open Data',
  provinceSource: 'Statistics Indonesia (BPS), mid-2025 estimates',
};

// Headline figures on the overview page.
export const HEADLINE = [
  { label: 'Population', value: 283487931, format: 'people', year: 2024, code: 'SP.POP.TOTL' },
  { label: 'GDP', value: 1396301788462, format: 'usd', year: 2024, code: 'NY.GDP.MKTP.CD' },
  { label: 'GDP per capita', value: 4925, format: 'usd', year: 2024, code: 'NY.GDP.PCAP.CD' },
  { label: 'Life expectancy', value: 71.3, format: 'years', year: 2024, code: 'SP.DYN.LE00.IN' },
];

// Indicator sections. `value` is the raw number; `format` tells the view
// how to print it. `note` is a plain-language gloss, not a new figure.
export const SECTIONS = [
  {
    id: 'population',
    title: 'People & population',
    blurb:
      'Indonesia is the world\u2019s fourth most populous country. Most of its people live on Java, ' +
      'and more than half now live in towns and cities.',
    indicators: [
      { label: 'Population', value: 283487931, format: 'people', year: 2024, code: 'SP.POP.TOTL', note: 'Fourth largest in the world.' },
      { label: 'Population growth', value: 0.81, format: 'pct', year: 2024, code: 'SP.POP.GROW', note: 'Annual change in total population.' },
      { label: 'Population density', value: 149.8, format: 'per-km2', year: 2024, code: 'EN.POP.DNST', note: 'People per square kilometre of land.' },
      { label: 'Urban population', value: 58.8, format: 'pct', year: 2024, code: 'SP.URB.TOTL.IN.ZS', note: 'Share of people living in urban areas.' },
      { label: 'Ages 0\u201314', value: 24.6, format: 'pct', year: 2024, code: 'SP.POP.0014.TO.ZS', note: 'Share of the population under 15.' },
      { label: 'Ages 15\u201364', value: 68.1, format: 'pct', year: 2024, code: 'SP.POP.1564.TO.ZS', note: 'Share of working age.' },
      { label: 'Ages 65 and over', value: 7.3, format: 'pct', year: 2024, code: 'SP.POP.65UP.TO.ZS', note: 'Share of older people.' },
      { label: 'Fertility rate', value: 2.12, format: 'births', year: 2024, code: 'SP.DYN.TFRT.IN', note: 'Births per woman, on average.' },
    ],
  },
  {
    id: 'economy',
    title: 'Economy',
    blurb:
      'The largest economy in Southeast Asia, growing around 5% a year. ' +
      'Trade is roughly a fifth of GDP on each side of the ledger.',
    indicators: [
      { label: 'GDP', value: 1396301788462, format: 'usd', year: 2024, code: 'NY.GDP.MKTP.CD', note: 'Current US dollars.' },
      { label: 'GDP per capita', value: 4925, format: 'usd', year: 2024, code: 'NY.GDP.PCAP.CD', note: 'Current US dollars per person.' },
      { label: 'GDP growth', value: 5.03, format: 'pct', year: 2024, code: 'NY.GDP.MKTP.KD.ZG', note: 'Annual growth of real GDP.' },
      { label: 'Inflation', value: 2.18, format: 'pct', year: 2024, code: 'FP.CPI.TOTL.ZG', note: 'Consumer prices, annual change.' },
      { label: 'Unemployment', value: 3.3, format: 'pct', year: 2024, code: 'SL.UEM.TOTL.ZS', note: 'Share of the labour force, ILO modelled estimate.' },
      { label: 'Exports', value: 22.3, format: 'pct-gdp', year: 2024, code: 'NE.EXP.GNFS.ZS', note: 'Exports of goods and services, share of GDP.' },
      { label: 'Imports', value: 20.5, format: 'pct-gdp', year: 2024, code: 'NE.IMP.GNFS.ZS', note: 'Imports of goods and services, share of GDP.' },
      { label: 'Poverty rate', value: 9.0, format: 'pct', year: 2024, code: 'SI.POV.NAHC', note: 'Share below the national poverty line.' },
      { label: 'Gini index', value: 34.9, format: 'index', year: 2024, code: 'SI.POV.GINI', note: '0 is perfect equality, 100 is one person holding everything.' },
    ],
  },
  {
    id: 'health',
    title: 'Health',
    blurb:
      'Indonesians live about 71 years on average. Child mortality has fallen ' +
      'a long way, while maternal mortality remains high for the region.',
    indicators: [
      { label: 'Life expectancy', value: 71.3, format: 'years', year: 2024, code: 'SP.DYN.LE00.IN', note: 'At birth, both sexes.' },
      { label: 'Under-5 mortality', value: 17.7, format: 'per-1000', year: 2024, code: 'SH.DYN.MORT', note: 'Deaths before age 5 per 1,000 live births.' },
      { label: 'Maternal mortality', value: 140, format: 'per-100k', year: 2023, code: 'SH.STA.MMRT', note: 'Maternal deaths per 100,000 live births, modelled estimate.' },
      { label: 'Fertility rate', value: 2.12, format: 'births', year: 2024, code: 'SP.DYN.TFRT.IN', note: 'Births per woman, on average.' },
    ],
  },
  {
    id: 'education',
    title: 'Education & connectivity',
    blurb:
      'Nearly every adult can read, nearly every child is in primary school, ' +
      'and almost three in four people use the internet.',
    indicators: [
      { label: 'Adult literacy', value: 96, format: 'pct', year: 2020, code: 'SE.ADT.LITR.ZS', note: 'People aged 15 and above who can read and write.' },
      { label: 'Primary enrolment', value: 93.5, format: 'pct', year: 2018, code: 'SE.PRM.NENR', note: 'Net enrolment, primary school.' },
      { label: 'Secondary enrolment', value: 78.7, format: 'pct', year: 2018, code: 'SE.SEC.NENR', note: 'Net enrolment, secondary school.' },
      { label: 'Internet users', value: 72.8, format: 'pct', year: 2024, code: 'IT.NET.USER.ZS', note: 'Share of the population using the internet.' },
      { label: 'Mobile subscriptions', value: 122.5, format: 'per-100', year: 2024, code: 'IT.CEL.SETS.P2', note: 'Subscriptions per 100 people.' },
      { label: 'Access to electricity', value: 99.9, format: 'pct', year: 2024, code: 'EG.ELC.ACCS.ZS', note: 'Share of the population with electricity.' },
    ],
  },
  {
    id: 'environment',
    title: 'Land & environment',
    blurb:
      'An archipelago of about 1.9 million square kilometres of land, half of ' +
      'it still forest, with a fifth of energy from renewable sources.',
    indicators: [
      { label: 'Land area', value: 1892410, format: 'km2', year: 2024, code: 'AG.LND.TOTL.K2', note: 'Square kilometres, excluding inland water.' },
      { label: 'Forest area', value: 50.7, format: 'pct-land', year: 2024, code: 'AG.LND.FRST.ZS', note: 'Share of land area under forest.' },
      { label: 'Renewable energy', value: 20.2, format: 'pct-energy', year: 2021, code: 'EG.FEC.RNEW.ZS', note: 'Share of total final energy consumption.' },
      { label: 'Population density', value: 149.8, format: 'per-km2', year: 2024, code: 'EN.POP.DNST', note: 'People per square kilometre of land.' },
    ],
  },
];

// Yearly series for the charts: [year, value].
export const SERIES = {
  populationLong: [
    [1960, 88296070], [1965, 101365130], [1970, 115657495], [1975, 131843848],
    [1980, 148950540], [1985, 166776185], [1990, 183501098], [1995, 199888057],
    [2000, 216077790], [2005, 230871650], [2010, 246305322], [2015, 261799249],
    [2020, 274814866], [2024, 283487931],
  ],
  populationRecent: [
    [2015, 261799249], [2016, 264627418], [2017, 267346658], [2018, 269951846],
    [2019, 272489381], [2020, 274814866], [2021, 276758053], [2022, 278830529],
    [2023, 281190067], [2024, 283487931],
  ],
  gdpGrowth: [
    [2015, 4.88], [2016, 5.03], [2017, 5.07], [2018, 5.17], [2019, 5.02],
    [2020, -2.07], [2021, 3.7], [2022, 5.31], [2023, 5.05], [2024, 5.03],
  ],
  inflation: [
    [2015, 6.36], [2016, 3.53], [2017, 3.81], [2018, 3.2], [2019, 3.03],
    [2020, 1.92], [2021, 1.56], [2022, 4.21], [2023, 3.67], [2024, 2.18],
  ],
  unemployment: [
    [2015, 4.51], [2016, 4.3], [2017, 3.78], [2018, 4.39], [2019, 3.59],
    [2020, 4.26], [2021, 3.83], [2022, 3.46], [2023, 3.31], [2024, 3.3],
  ],
  lifeExpectancy: [
    [2015, 69.52], [2016, 69.73], [2017, 69.95], [2018, 70.08], [2019, 70.35],
    [2020, 68.82], [2021, 67.45], [2022, 70.93], [2023, 71.15], [2024, 71.29],
  ],
  poverty: [
    [2015, 11.2], [2016, 10.9], [2017, 10.6], [2018, 9.8], [2019, 9.4],
    [2020, 9.8], [2021, 10.1], [2022, 9.5], [2023, 9.4], [2024, 9.0],
  ],
  gini: [
    [2015, 38.2], [2016, 36.9], [2017, 36.4], [2018, 36.3], [2019, 35.4],
    [2020, 35.3], [2021, 35.5], [2022, 35.5], [2023, 36.1], [2024, 34.9],
  ],
  internet: [
    [2015, 22.06], [2016, 25.45], [2017, 32.34], [2018, 39.9], [2019, 47.69],
    [2020, 53.73], [2021, 62.1], [2022, 66.48], [2023, 69.21], [2024, 72.78],
  ],
  forest: [
    [2015, 50.61], [2016, 50.67], [2017, 50.73], [2018, 50.78], [2019, 50.84],
    [2020, 50.9], [2021, 50.54], [2022, 50.58], [2023, 50.63], [2024, 50.67],
  ],
};

// Age structure, 2024 (World Bank): shares of total population.
export const AGE_STRUCTURE = [
  { label: 'Ages 0\u201314', share: 24.6 },
  { label: 'Ages 15\u201364', share: 68.1 },
  { label: 'Ages 65+', share: 7.3 },
];

// Ten largest provinces by population, BPS mid-2025 estimates.
export const PROVINCES = [
  { name: 'West Java', pop: 50759000 },
  { name: 'East Java', pop: 42089300 },
  { name: 'Central Java', pop: 38233900 },
  { name: 'North Sumatra', pop: 15785800 },
  { name: 'Banten', pop: 12537400 },
  { name: 'Jakarta', pop: 10678000 },
  { name: 'South Sulawesi', pop: 9563100 },
  { name: 'Lampung', pop: 9522900 },
  { name: 'South Sumatra', pop: 8928500 },
  { name: 'Riau', pop: 6811200 },
];

// Print a raw value the way the site shows it.
export function formatValue(ind) {
  const v = ind.value;
  switch (ind.format) {
    case 'people': return v.toLocaleString('en-US');
    case 'usd': return v >= 1e12
      ? '$' + (v / 1e12).toFixed(2).replace(/\.?0+$/, '') + ' trillion'
      : '$' + v.toLocaleString('en-US');
    case 'pct': return trim(v) + '%';
    case 'pct-gdp': return trim(v) + '% of GDP';
    case 'pct-land': return trim(v) + '% of land';
    case 'pct-energy': return trim(v) + '% of energy use';
    case 'years': return trim(v) + ' years';
    case 'births': return trim(v) + ' births per woman';
    case 'per-1000': return trim(v) + ' per 1,000 live births';
    case 'per-100k': return trim(v) + ' per 100,000 live births';
    case 'per-100': return trim(v) + ' per 100 people';
    case 'per-km2': return trim(v) + ' people per km\u00b2';
    case 'km2': return v.toLocaleString('en-US') + ' km\u00b2';
    case 'index': return trim(v);
    default: return String(v);
  }
}

function trim(v) {
  return String(Math.round(v * 10) / 10);
}
