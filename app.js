'use strict';

const topBar = document.querySelector('.site-top');
const nav = document.querySelector('#site-nav');
const toggle = document.querySelector('.menu-toggle');
const mobile = window.matchMedia('(max-width: 760px)');
function setNav(open, returnFocus = false) {
  nav.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  if (returnFocus) toggle.focus();
}
toggle.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setNav(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setNav(false, true);
});
document.addEventListener('click', e => {
  if (!topBar.contains(e.target)) setNav(false);
});
mobile.addEventListener('change', () => setNav(false));
// The disclaimer wraps on phones; anchor positions follow its actual height.
function updateHeaderSpace() {
  if (!nav.classList.contains('open')) document.documentElement.style.setProperty('--header-space', `${topBar.offsetHeight + 12}px`);
}
if ('ResizeObserver' in window) new ResizeObserver(updateHeaderSpace).observe(topBar);
window.addEventListener('resize', updateHeaderSpace);
document.fonts?.ready.then(updateHeaderSpace);
updateHeaderSpace();

const cards = [...document.querySelectorAll('.menu-card')];
const validIds = new Set(cards.map(card => card.dataset.id));
const storageKey = 'joejoe-a2-favorites-v1';
let favorites = new Set();
try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(stored)) favorites = new Set(stored.filter(id => validIds.has(id)));
} catch { /* Favorites still work in memory if storage is unavailable. */ }
let activeFilter = 'all';
function refreshMenu() {
  let count = 0;
  cards.forEach(card => {
    const shown = activeFilter === 'all' || (activeFilter === 'saved' ? favorites.has(card.dataset.id) : card.dataset.categories.split(' ').includes(activeFilter));
    card.hidden = !shown;
    if (shown) count++;
    const button = card.querySelector('[data-save]');
    const saved = favorites.has(card.dataset.id);
    const name = card.querySelector('h3').textContent;
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', `${saved ? 'Unsave' : 'Save'} ${name}`);
    button.querySelector('span').textContent = saved ? '♥' : '♡';
    button.querySelector('.save-label').textContent = saved ? 'Saved favorite' : 'Save favorite';
  });
  document.querySelector('#saved-count').textContent = favorites.size;
  document.querySelector('#menu-count').textContent = `${count} café ${count === 1 ? 'favorite' : 'favorites'}`;
  document.querySelector('#empty-state').hidden = count !== 0;
  document.querySelectorAll('[data-filter]').forEach(button => {
    const selected = button.dataset.filter === activeFilter;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  refreshMenu();
}));
document.querySelectorAll('[data-save]').forEach(button => button.addEventListener('click', () => {
  const id = button.dataset.save;
  favorites.has(id) ? favorites.delete(id) : favorites.add(id);
  try { localStorage.setItem(storageKey, JSON.stringify([...favorites])); } catch { /* memory fallback */ }
  const name = button.closest('.menu-card').querySelector('h3').textContent;
  document.querySelector('#save-status').textContent = `${name} ${favorites.has(id) ? 'saved to' : 'removed from'} your favorites.`;
  const wasSavedFilter = activeFilter === 'saved';
  refreshMenu();
  if (wasSavedFilter && !favorites.has(id)) document.querySelector('[data-filter="saved"]').focus();
}));
document.querySelector('#show-all').addEventListener('click', () => {
  activeFilter = 'all'; refreshMenu(); document.querySelector('[data-filter="all"]').focus();
});
refreshMenu();

const form = document.querySelector('#match-form');
const first = document.querySelector('#question-one');
const second = document.querySelector('#question-two');
const next = document.querySelector('#quiz-next');
const submit = document.querySelector('#quiz-submit');
const result = document.querySelector('#quiz-result');
const progress = document.querySelector('#quiz-progress');
form.addEventListener('change', () => {
  next.disabled = !form.querySelector('[name="craving"]:checked');
  submit.disabled = !form.querySelector('[name="mood"]:checked');
});
next.addEventListener('click', () => {
  if (!form.querySelector('[name="craving"]:checked')) return;
  first.hidden = true; second.hidden = false;
  progress.textContent = 'YOUR MATCH · QUESTION 2 OF 2';
  second.querySelector('input').focus();
});
document.querySelector('#quiz-back').addEventListener('click', () => {
  second.hidden = true; first.hidden = false;
  progress.textContent = 'YOUR MATCH · QUESTION 1 OF 2';
  (first.querySelector('input:checked') || first.querySelector('input')).focus();
});
const matches = {
  coffee: { classic: 'coffee', different: 'fitspresso' },
  fruit: { classic: 'acai', different: 'ice' },
  sweet: { classic: 'pastries', different: 'affogato' }
};
const matchCopy = {
  coffee: 'A familiar coffee moment. Keep the day simple, one sip at a time.',
  fitspresso: 'A twist on your coffee ritual. Meet a JoeJoe signature.',
  acai: 'A spoonful of your fruity mood. Take a bowl break.',
  ice: 'Try your fruit mood by the scoop. A cool little change of pace.',
  pastries: 'Something flaky, something lovely. Your sweet break has arrived.',
  affogato: 'Can’t choose coffee or dessert? This match brings them together.'
};
form.addEventListener('submit', e => {
  e.preventDefault();
  const craving = form.querySelector('[name="craving"]:checked')?.value;
  const mood = form.querySelector('[name="mood"]:checked')?.value;
  const id = matches[craving]?.[mood];
  if (!id) return;
  const card = cards.find(card => card.dataset.id === id);
  const image = card.querySelector('img');
  const resultImage = document.querySelector('#result-image');
  resultImage.src = image.getAttribute('src'); resultImage.alt = image.alt;
  document.querySelector('#result-name').textContent = card.querySelector('h3').textContent;
  document.querySelector('#result-copy').textContent = matchCopy[id];
  form.hidden = true; result.hidden = false;
  progress.textContent = 'YOUR CAFÉ MOOD MATCH';
  document.querySelector('#result-name').focus({ preventScroll: true });
});
document.querySelector('#quiz-restart').addEventListener('click', () => {
  form.reset(); form.hidden = false; result.hidden = true;
  first.hidden = false; second.hidden = true;
  next.disabled = true; submit.disabled = true;
  progress.textContent = 'YOUR MATCH · QUESTION 1 OF 2';
  first.querySelector('input').focus({ preventScroll: true });
});
