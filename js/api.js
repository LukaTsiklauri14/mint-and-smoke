// Every request to TheCocktailDB is in this file.

const API_URL = 'https://www.thecocktaildb.com/api/json/v1/1/';

// Drinks with one of these words in the name are never shown.
const BLOCKED_WORDS = [
  'sex', 'ass', 'asshole', 'bitch', 'bastard', 'fuck', 'f**k', 'fucking', 'shit', 'fart',
  'nipple', 'nipples', 'tits', 'cock', 'dick', 'pussy', 'penocha', 'cum', 'orgasm', 'blowjob',
  'slut', 'whore', 'smut', 'screw', 'screwed', 'bush', '69'
];

// Splits the name into words and compares whole words, so "Cassis" is not blocked by "ass".
function isAllowed(drink) {
  const words = drink.strDrink.toLowerCase().split(/[^a-z0-9*]+/);
  return !words.some(word => BLOCKED_WORDS.includes(word));
}

// Sends one request and returns the "drinks" array from the answer.
// If the request fails, it throws an error. The page scripts catch it.
async function requestDrinks(path) {
  const response = await fetch(API_URL + path);
  if (!response.ok) {
    throw new Error('Request failed with status ' + response.status);
  }
  const data = await response.json();
  // With no results the API sends null or a text, not an empty array
  return Array.isArray(data.drinks) ? data.drinks : [];
}

// ["Cocktail", "Shot", ...]
async function getCategories() {
  const list = await requestDrinks('list.php?c=list');
  return list.map(item => item.strCategory);
}

async function getDrinksByCategory(category) {
  const drinks = await requestDrinks('filter.php?c=' + encodeURIComponent(category));
  return drinks.filter(isAllowed);
}

async function getNonAlcoholicDrinks() {
  const drinks = await requestDrinks('filter.php?a=Non_Alcoholic');
  return drinks.filter(isAllowed);
}

async function searchDrinks(name) {
  const drinks = await requestDrinks('search.php?s=' + encodeURIComponent(name));
  return drinks.filter(isAllowed);
}

// The API has no prices. This always gives the same price for the same drink: 14 to 28.
function getPrice(id) {
  return 14 + (Number(id) % 8) * 2;
}
