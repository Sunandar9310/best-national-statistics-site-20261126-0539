// Router and wiring for AngkaNusa. Hash routes: #/ is the overview,
// #/population, #/economy, #/health, #/education, #/environment are the
// topic pages, #/provinces and #/sources the rest. Unknown routes show the
// not-found page instead of a blank screen.

import { viewOverview, viewSection, viewProvinces, viewSources, viewNotFound, finderResults } from './views.js';

const app = document.getElementById('app');
const navToggle = document.getElementById('nav-toggle');
const siteNav = document.getElementById('site-nav');

const TITLES = {
  '': 'Indonesia in numbers \u2014 AngkaNusa',
  population: 'People & population \u2014 AngkaNusa',
  economy: 'Economy \u2014 AngkaNusa',
  health: 'Health \u2014 AngkaNusa',
  education: 'Education & connectivity \u2014 AngkaNusa',
  environment: 'Land & environment \u2014 AngkaNusa',
  provinces: 'The ten largest provinces \u2014 AngkaNusa',
  sources: 'Sources & methods \u2014 AngkaNusa',
};

function route() {
  const hash = window.location.hash || '#/';
  const page = hash.replace(/^#\/?/, '').split('/')[0];
  if (page === '') {
    app.innerHTML = viewOverview();
    bindFinder();
  } else if (page === 'provinces') {
    app.innerHTML = viewProvinces();
  } else if (page === 'sources') {
    app.innerHTML = viewSources();
  } else if (Object.prototype.hasOwnProperty.call(TITLES, page)) {
    app.innerHTML = viewSection(page);
  } else {
    app.innerHTML = viewNotFound();
  }
  document.title = TITLES[page] || 'Page not found \u2014 AngkaNusa';
  markActive(page);
  closeMenu();
  window.scrollTo(0, 0);
}

function markActive(page) {
  const links = siteNav.querySelectorAll('a');
  for (const a of links) {
    const href = a.getAttribute('href') || '';
    a.classList.toggle('active', href === '#/' + page || (page === '' && href === '#/'));
  }
}

// Live search on the overview: filters every indicator as you type.
function bindFinder() {
  const input = document.getElementById('finder');
  const out = document.getElementById('finder-results');
  if (!input || !out) return;
  const run = () => { out.innerHTML = finderResults(input.value); };
  input.addEventListener('input', run);
  run();
}

function closeMenu() {
  siteNav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}

navToggle.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});

window.addEventListener('hashchange', route);
route();
