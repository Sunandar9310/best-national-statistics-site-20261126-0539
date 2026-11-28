// Page renderers. Each route returns an HTML string for #app. Every figure
// shown comes from data.js with its source and year beside it; no page
// invents a number, and no link leads nowhere.

import { META, HEADLINE, SECTIONS, SERIES, AGE_STRUCTURE, PROVINCES, formatValue } from './data.js';
import { lineChart, barChart, rankBars, stackBar } from './charts.js';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function sourceLine(year, code) {
  return '<p class="src">Source: ' + esc(META.nationalSource) + ', ' + year +
    (code ? ' \u00b7 indicator ' + esc(code) : '') + '</p>';
}

function indicatorCard(ind) {
  return '<article class="card"><h3>' + esc(ind.label) + '</h3>' +
    '<p class="big">' + esc(formatValue(ind)) + '</p>' +
    '<p class="note">' + esc(ind.note || '') + '</p>' +
    sourceLine(ind.year, ind.code) + '</article>';
}

function sectionLink(sec) {
  return '<a class="seclink" href="#/' + sec.id + '"><strong>' + esc(sec.title) + '</strong>' +
    '<span>' + esc(sec.blurb) + '</span><em>Explore \u2192</em></a>';
}

// ---- Overview -------------------------------------------------------------
export function viewOverview() {
  const cards = HEADLINE.map(ind =>
    '<article class="card hero-card"><h3>' + esc(ind.label) + '</h3>' +
    '<p class="big">' + esc(formatValue(ind)) + '</p>' +
    sourceLine(ind.year, ind.code) + '</article>'
  ).join('');
  return '' +
    '<section class="hero"><p class="kicker">National statistics \u00b7 ' + esc(META.country) + '</p>' +
    '<h1>Indonesia in numbers</h1>' +
    '<p class="lede">The figures that describe a country of 283 million people, ' +
    'across five island groups and 38 provinces \u2014 every number checked against ' +
    'its source, with the year it was measured.</p>' +
    '<p class="hero-meta">Latest figures mostly 2024 \u00b7 Sources: World Bank Open Data, Statistics Indonesia (BPS)</p></section>' +
    '<section class="grid4" aria-label="Headline figures">' + cards + '</section>' +
    '<section class="chartblock"><h2>Sixty years of growth</h2>' +
    '<p>Population, 1960\u20132024. Indonesia added about 200 million people in two generations, ' +
    'and growth has slowed to 0.81% a year.</p>' +
    lineChart(SERIES.populationLong, { title: 'Population of Indonesia, 1960 to 2024', format: 'millions', color: '#0f766e' }) +
    sourceLine(2024, 'SP.POP.TOTL') + '</section>' +
    '<section class="chartblock"><h2>The economy keeps growing</h2>' +
    '<p>Real GDP growth, 2015\u20132024. The only fall in the decade was 2020, the pandemic year, ' +
    'at \u22122.07% \u2014 then growth returned to about 5%.</p>' +
    barChart(SERIES.gdpGrowth, { title: 'Real GDP growth, 2015 to 2024', yLabel: '%', color: '#0f766e' }) +
    sourceLine(2024, 'NY.GDP.MKTP.KD.ZG') + '</section>' +
    '<section><h2>Find a figure</h2>' +
    '<p>Type to search every indicator on this site \u2014 population, economy, health, education and environment.</p>' +
    '<input id="finder" type="search" placeholder="Try \u201cpopulation\u201d, \u201cinflation\u201d or \u201cliteracy\u201d\u2026" aria-label="Search all indicators" autocomplete="off">' +
    '<div id="finder-results" class="finder-results"></div></section>' +
    '<section><h2>Browse by topic</h2><div class="secgrid">' +
    SECTIONS.map(sectionLink).join('') +
    '<a class="seclink" href="#/provinces"><strong>Provinces</strong>' +
    '<span>The ten largest provinces by population, from West Java to Riau, with each one\u2019s share of the country.</span><em>Explore \u2192</em></a>' +
    '<a class="seclink" href="#/sources"><strong>Sources &amp; methods</strong>' +
    '<span>Where every figure comes from, the year it was measured, and how this site was put together.</span><em>Explore \u2192</em></a>' +
    '</div></section>';
}

// Search results across all indicators. Called live from main.js.
export function finderResults(query) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return '<p class="muted">Type at least two letters to search ' + allIndicators().length + ' indicators.</p>';
  const hits = allIndicators().filter(ind =>
    (ind.label + ' ' + (ind.note || '') + ' ' + ind.section).toLowerCase().includes(q));
  if (!hits.length) return '<p class="muted">No indicator matches \u201c' + esc(query) + '\u201d. Try a broader word, like \u201cpopulation\u201d or \u201cenergy\u201d.</p>';
  return '<ul class="hits">' + hits.map(ind =>
    '<li><a href="#/' + ind.sectionId + '"><strong>' + esc(ind.label) + '</strong> \u2014 ' +
    esc(formatValue(ind)) + ' <span>(' + ind.year + ', ' + esc(ind.section) + ')</span></a></li>'
  ).join('') + '</ul>';
}

export function allIndicators() {
  const out = [];
  for (const sec of SECTIONS) {
    for (const ind of sec.indicators) out.push(Object.assign({}, ind, { section: sec.title, sectionId: sec.id }));
  }
  return out;
}

// ---- Section detail pages -------------------------------------------------
function sectionPage(sec, chartsHtml) {
  return '<section><p class="kicker"><a href="#/">Indonesia in numbers</a> \u00b7 ' + esc(sec.title) + '</p>' +
    '<h1>' + esc(sec.title) + '</h1><p class="lede">' + esc(sec.blurb) + '</p></section>' +
    '<section class="grid3">' + sec.indicators.map(indicatorCard).join('') + '</section>' +
    chartsHtml +
    '<nav class="pager">' + pagerLinks(sec.id) + '</nav>';
}

function pagerLinks(currentId) {
  const order = SECTIONS.map(s => s.id).concat(['provinces', 'sources']);
  const titles = {};
  for (const s of SECTIONS) titles[s.id] = s.title;
  titles.provinces = 'Provinces';
  titles.sources = 'Sources & methods';
  const i = order.indexOf(currentId);
  const prev = i > 0 ? '<a href="#/' + order[i - 1] + '">\u2190 ' + esc(titles[order[i - 1]]) + '</a>' : '<span></span>';
  const next = i < order.length - 1 ? '<a href="#/' + order[i + 1] + '">' + esc(titles[order[i + 1]]) + ' \u2192</a>' : '<span></span>';
  return prev + '<a href="#/">Overview</a>' + next;
}

export function viewSection(id) {
  const sec = SECTIONS.find(s => s.id === id);
  if (!sec) return viewNotFound();
  if (id === 'population') {
    return sectionPage(sec,
      '<section class="chartblock"><h2>Population, 2015\u20132024</h2>' +
      '<p>Growth of about 0.8% a year: roughly 2.3 million more people each year.</p>' +
      lineChart(SERIES.populationRecent, { title: 'Population, 2015 to 2024', format: 'millions', color: '#0f766e' }) +
      sourceLine(2024, 'SP.POP.TOTL') + '</section>' +
      '<section class="chartblock"><h2>Who lives here</h2>' +
      '<p>More than two in three Indonesians are of working age; about one in four is a child.</p>' +
      stackBar(AGE_STRUCTURE) + sourceLine(2024, 'SP.POP.0014.TO.ZS') + '</section>');
  }
  if (id === 'economy') {
    return sectionPage(sec,
      '<section class="chartblock"><h2>Inflation, 2015\u20132024</h2>' +
      '<p>Consumer-price inflation fell from 6.36% in 2015 to 2.18% in 2024, with a 2022 spike to 4.21%.</p>' +
      lineChart(SERIES.inflation, { title: 'Inflation, 2015 to 2024', yLabel: '%', color: '#b45309' }) +
      sourceLine(2024, 'FP.CPI.TOTL.ZG') + '</section>' +
      '<section class="chartblock"><h2>Unemployment, 2015\u20132024</h2>' +
      '<p>Unemployment has stayed between 3% and 5% for a decade, at 3.30% in 2024.</p>' +
      lineChart(SERIES.unemployment, { title: 'Unemployment, 2015 to 2024', yLabel: '%', color: '#334155' }) +
      sourceLine(2024, 'SL.UEM.TOTL.ZS') + '</section>' +
      '<section class="chartblock"><h2>Poverty is falling, slowly</h2>' +
      '<p>Share of people below the national poverty line, 2015\u20132024: from 11.2% to 9.0%.</p>' +
      lineChart(SERIES.poverty, { title: 'Poverty rate, 2015 to 2024', yLabel: '%', color: '#0f766e' }) +
      sourceLine(2024, 'SI.POV.NAHC') + '</section>');
  }
  if (id === 'health') {
    return sectionPage(sec,
      '<section class="chartblock"><h2>Life expectancy, 2015\u20132024</h2>' +
      '<p>Life expectancy rose through the 2010s, fell sharply in the pandemic years 2020\u20132021, ' +
      'then recovered to 71.3 years in 2024.</p>' +
      lineChart(SERIES.lifeExpectancy, { title: 'Life expectancy at birth, 2015 to 2024', yLabel: 'years', color: '#0f766e' }) +
      sourceLine(2024, 'SP.DYN.LE00.IN') + '</section>');
  }
  if (id === 'education') {
    return sectionPage(sec,
      '<section class="chartblock"><h2>Indonesia came online</h2>' +
      '<p>Internet use more than tripled in a decade: from 22.1% of people in 2015 to 72.8% in 2024.</p>' +
      lineChart(SERIES.internet, { title: 'Internet users, 2015 to 2024', yLabel: '% of population', color: '#0f766e' }) +
      sourceLine(2024, 'IT.NET.USER.ZS') + '</section>');
  }
  if (id === 'environment') {
    return sectionPage(sec,
      '<section class="chartblock"><h2>Forest cover holds steady</h2>' +
      '<p>Forest as a share of land area, 2015\u20132024: just above half the country, year after year.</p>' +
      lineChart(SERIES.forest, { title: 'Forest area, 2015 to 2024', yLabel: '% of land', color: '#166534' }) +
      sourceLine(2024, 'AG.LND.FRST.ZS') + '</section>');
  }
  return sectionPage(sec, '');
}

// ---- Provinces -------------------------------------------------------------
export function viewProvinces() {
  const total = HEADLINE[0].value;
  const rows = PROVINCES.map(p => ({
    label: p.name,
    value: p.pop,
    display: p.pop.toLocaleString('en-US') + ' \u00b7 ' + (p.pop / total * 100).toFixed(1) + '%',
  }));
  const table = PROVINCES.map((p, i) =>
    '<tr><td>' + (i + 1) + '</td><td>' + esc(p.name) + '</td>' +
    '<td class="num">' + p.pop.toLocaleString('en-US') + '</td>' +
    '<td class="num">' + (p.pop / total * 100).toFixed(1) + '%</td></tr>'
  ).join('');
  return '<section><p class="kicker"><a href="#/">Indonesia in numbers</a> \u00b7 Provinces</p>' +
    '<h1>The ten largest provinces</h1>' +
    '<p class="lede">Three provinces on Java hold almost half the country: West, East and Central Java ' +
    'together are 131 million people, 46.2% of Indonesia.</p></section>' +
    '<section class="chartblock"><h2>Population by province</h2>' +
    rankBars(rows) +
    '<p class="src">Source: ' + esc(META.provinceSource) + ' \u00b7 retrieved ' + esc(META.retrieved) + '</p></section>' +
    '<section><h2>The table</h2><table class="data"><thead><tr><th>#</th><th>Province</th>' +
    '<th class="num">Population</th><th class="num">Share of Indonesia</th></tr></thead>' +
    '<tbody>' + table + '</tbody></table>' +
    '<p class="src">Source: ' + esc(META.provinceSource) + ' \u00b7 retrieved ' + esc(META.retrieved) +
    '. National total for shares: 283,487,931 (World Bank, 2024).</p></section>' +
    '<nav class="pager">' + pagerLinks('provinces') + '</nav>';
}

// ---- Sources ---------------------------------------------------------------
export function viewSources() {
  const rows = allIndicators().map(ind =>
    '<tr><td>' + esc(ind.label) + '</td><td class="num">' + esc(formatValue(ind)) + '</td>' +
    '<td class="num">' + ind.year + '</td><td>' + esc(META.nationalSource) + ' \u00b7 ' + esc(ind.code) + '</td></tr>'
  ).join('');
  const provRows = PROVINCES.map(p =>
    '<tr><td>' + esc(p.name) + '</td><td class="num">' + p.pop.toLocaleString('en-US') + '</td>' +
    '<td class="num">2025 est.</td><td>' + esc(META.provinceSource) + '</td></tr>'
  ).join('');
  return '<section><p class="kicker"><a href="#/">Indonesia in numbers</a> \u00b7 Sources &amp; methods</p>' +
    '<h1>Sources &amp; methods</h1>' +
    '<p class="lede">Every figure on this site names its source and the year it was measured. ' +
    'Nothing here is estimated by this site, and no figure is shown without its year.</p></section>' +
    '<section><h2>National indicators</h2>' +
    '<p>All national figures come from the World Bank Open Data API (api.worldbank.org, country IDN), ' +
    'read on ' + esc(META.retrieved) + '. Each indicator code below is the World Bank code, so any figure ' +
    'can be checked again in seconds.</p>' +
    '<table class="data"><thead><tr><th>Indicator</th><th class="num">Value</th><th class="num">Year</th><th>Source</th></tr></thead>' +
    '<tbody>' + rows + '</tbody></table></section>' +
    '<section><h2>Provinces</h2>' +
    '<p>Province populations are Statistics Indonesia (BPS) mid-2025 estimates, as published on ' +
    'Wikipedia\u2019s \u201cProvinces of Indonesia\u201d, read on ' + esc(META.retrieved) + '.</p>' +
    '<table class="data"><thead><tr><th>Province</th><th class="num">Population</th><th class="num">Year</th><th>Source</th></tr></thead>' +
    '<tbody>' + provRows + '</tbody></table></section>' +
    '<section><h2>How this site is made</h2>' +
    '<p>AngkaNusa is a static site: plain HTML, CSS and JavaScript in the app/ folder, with no build ' +
    'step and no network requests. Charts are drawn as inline SVG by the site\u2019s own code, ' +
    'from the figures in its data file. JavaScript renders the pages, so the site needs it on; ' +
    'without it, the header, footer and a short note are all that shows.</p>' +
    '<p>The figures are the latest the World Bank published for each indicator when they were read; ' +
    'where the latest year is older than 2024 \u2014 literacy (2020), school enrolment (2018), renewable ' +
    'energy (2021), maternal mortality (2023) \u2014 the site says so next to the figure, instead of ' +
    'pretending it is newer.</p></section>' +
    '<nav class="pager">' + pagerLinks('sources') + '</nav>';
}

export function viewNotFound() {
  return '<section><h1>Page not found</h1>' +
    '<p class="lede">That page does not exist on this site. The overview has everything.</p>' +
    '<p><a class="button" href="#/">Back to the overview</a></p></section>';
}
