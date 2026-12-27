// Menu page: category filter, search, page numbers.

const DRINKS_PER_PAGE = 9;

// The order of the categories in the list, and the heading for each one
const CATEGORY_TITLES = {
  'Cocktail': 'Cocktails',
  'Ordinary Drink': 'Ordinary drinks',
  'Punch / Party Drink': 'Punches and party drinks',
  'Shake': 'Shakes',
  'Shot': 'Shots',
  'Coffee / Tea': 'Coffee and tea',
  'Cocoa': 'Cocoa',
  'Beer': 'Beer drinks',
  'Soft Drink': 'Soft drinks',
  'Homemade Liqueur': 'Homemade liqueurs',
  'Other / Unknown': 'Other drinks'
};

const searchForm = document.querySelector('#search-form');
const searchField = document.querySelector('#search');
const filtersBox = document.querySelector('#filters');
const listTitle = document.querySelector('#list-title');
const statusBox = document.querySelector('#status');
const drinksBox = document.querySelector('#drinks');
const pagesBox = document.querySelector('#pages');

// Only one filter is active at a time. It has a kind and a value, for example:
// { kind: 'category', value: 'Shot' }, { kind: 'type', value: 'non-alcoholic' }
// or { kind: 'search', value: 'mojito' }
let filter = readFilterFromUrl();
let drinks = [];      // all drinks for the active filter
let currentPage = 1;

// ---------- Filter ----------

function readFilterFromUrl() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('search')) return { kind: 'search', value: params.get('search') };
  if (params.get('type') === 'non-alcoholic') return { kind: 'type', value: 'non-alcoholic' };
  return { kind: 'category', value: params.get('category') || 'Cocktail' };
}

function setFilter(kind, value) {
  filter = { kind: kind, value: value };
  // Keep the filter in the address, so it survives a refresh and the Back button
  history.replaceState(null, '', `menu.html?${kind}=${encodeURIComponent(value)}`);
  loadDrinks();
}

function getTitle() {
  if (filter.kind === 'search') return `Results for “${filter.value}”`;
  if (filter.kind === 'type') return 'Non-alcoholic drinks';
  return CATEGORY_TITLES[filter.value] || filter.value;
}

function requestFilteredDrinks() {
  if (filter.kind === 'search') return searchDrinks(filter.value);
  if (filter.kind === 'type') return getNonAlcoholicDrinks();
  return getDrinksByCategory(filter.value);
}

// ---------- Category buttons ----------

async function loadCategories() {
  showMessage(filtersBox, 'Loading…');
  try {
    const categories = await getCategories();
    const order = Object.keys(CATEGORY_TITLES);
    categories.sort((a, b) => order.indexOf(a) - order.indexOf(b));

    filtersBox.replaceChildren();
    categories.forEach(category => addFilterButton(category, 'category', category));
    addFilterButton('Non-alcoholic', 'type', 'non-alcoholic');
    markActiveFilter();
  } catch (error) {
    showMessage(filtersBox, 'The types did not load.', loadCategories);
  }
}

function addFilterButton(text, kind, value) {
  const button = createElement('button', 'filter', text);
  button.type = 'button';
  button.dataset.value = value;
  button.addEventListener('click', () => {
    searchField.value = '';
    setFilter(kind, value);
  });
  filtersBox.append(button);
}

function markActiveFilter() {
  filtersBox.querySelectorAll('.filter').forEach(button => {
    const isActive = filter.kind !== 'search' && button.dataset.value === filter.value;
    button.setAttribute('aria-pressed', isActive);
    // On phones the row scrolls sideways, so bring the active button into view
    if (isActive) button.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
}

// ---------- Drinks ----------

async function loadDrinks() {
  const startedWith = filter;

  listTitle.textContent = getTitle();
  markActiveFilter();
  drinksBox.replaceChildren();
  pagesBox.replaceChildren();
  showMessage(statusBox, 'Loading drinks…');

  try {
    const result = await requestFilteredDrinks();
    // The visitor chose another filter while we were waiting: ignore this old answer
    if (filter !== startedWith) return;

    drinks = result;
    if (drinks.length === 0) {
      showMessage(statusBox, 'We found no drinks here. Try another name or pick a type of drink.');
    } else {
      statusBox.replaceChildren();
      showPage(1);
    }
  } catch (error) {
    if (filter !== startedWith) return;
    showMessage(statusBox, 'The drinks did not load. Check your internet connection.', loadDrinks);
  }
}

// ---------- Pages ----------

function showPage(page) {
  currentPage = page;
  // Page 1 shows drinks 0 to 8, page 2 shows drinks 9 to 17, and so on
  const start = (page - 1) * DRINKS_PER_PAGE;
  const drinksOnPage = drinks.slice(start, start + DRINKS_PER_PAGE);
  drinksBox.replaceChildren(...drinksOnPage.map(createDrinkCard));
  showPageButtons();
}

function showPageButtons() {
  pagesBox.replaceChildren();
  const pageCount = Math.ceil(drinks.length / DRINKS_PER_PAGE);
  if (pageCount === 1) return;

  for (let page = 1; page <= pageCount; page++) {
    addPageButton(page, page);
  }
  if (currentPage < pageCount) {
    addPageButton('Next', currentPage + 1);
  }
}

function addPageButton(text, page) {
  const button = createElement('button', 'page-button', text);
  button.type = 'button';
  if (text === currentPage) button.setAttribute('aria-current', 'page');
  button.addEventListener('click', () => {
    showPage(page);
    // Go back to the top of the list
    listTitle.focus({ preventScroll: true });
    listTitle.scrollIntoView();
  });
  pagesBox.append(button);
}

// ---------- Start ----------

searchForm.addEventListener('submit', event => {
  event.preventDefault(); // do not reload the page
  const name = searchField.value.trim();
  if (name === '') {
    searchField.focus();
  } else {
    setFilter('search', name);
  }
});

if (filter.kind === 'search') searchField.value = filter.value;
loadCategories();
loadDrinks();
