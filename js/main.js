// Shared by all four pages: small helpers, saved drinks, drink card, header on scroll, burger menu, cookie notice.

// ---------- Small helpers ----------

// Creates an element with a class and a text. textContent is safe for text from the API.
function createElement(tag, className, text = '') {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

// Shows a message inside a box, for example "Loading drinks…" or an error.
// If a function is given as "retry", a "Try again" button calls it.
function showMessage(box, text, retry) {
  box.replaceChildren(createElement('p', 'message', text));
  if (retry) {
    const button = createElement('button', 'button', 'Try again');
    button.type = 'button';
    button.addEventListener('click', retry);
    box.append(button);
  }
}

// Today's local date as text, for example "2027-01-15".
function getToday() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

// ---------- Saved drinks ----------

// Returns the saved drinks as an array. Nothing saved yet means an empty array.
function getSavedDrinks() {
  const saved = localStorage.getItem('savedDrinks');
  return saved ? JSON.parse(saved) : [];
}

function isSaved(id) {
  return getSavedDrinks().some(drink => drink.id === id);
}

// Saves the drink, or removes it if it is already saved.
function toggleSaved(drink) {
  let saved = getSavedDrinks();
  if (isSaved(drink.idDrink)) {
    saved = saved.filter(item => item.id !== drink.idDrink);
  } else {
    saved.push({ id: drink.idDrink, name: drink.strDrink, thumb: drink.strDrinkThumb });
  }
  localStorage.setItem('savedDrinks', JSON.stringify(saved));
  updateSaved();
}

// Updates the number in the header and all the hearts on the page.
function updateSaved() {
  document.querySelector('.saved-count').textContent = getSavedDrinks().length;
  document.querySelectorAll('.heart').forEach(heart => {
    heart.setAttribute('aria-pressed', isSaved(heart.dataset.id));
  });
}

// "pageshow" runs on load, and also when the visitor returns with the Back button
window.addEventListener('pageshow', updateSaved);

// ---------- Drink card ----------

const HEART_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5 C5 15.5 2 12 2 8.3 A5.2 5.2 0 0 1 12 6 A5.2 5.2 0 0 1 22 8.3 C22 12 19 15.5 12 20.5 Z"/></svg>';

function createHeart(drink) {
  const heart = createElement('button', 'heart');
  heart.type = 'button';
  heart.innerHTML = HEART_ICON; // our own icon, not text from the API
  heart.dataset.id = drink.idDrink;
  heart.setAttribute('aria-label', 'Save ' + drink.strDrink);
  heart.setAttribute('aria-pressed', isSaved(drink.idDrink));
  heart.addEventListener('click', () => toggleSaved(drink));
  return heart;
}

// The home page saves the drink of the day in localStorage.
function isTonightsDrink(id) {
  const tonight = JSON.parse(localStorage.getItem('drinkOfTheDay'));
  return tonight !== null && tonight.date === getToday() && tonight.drink.idDrink === id;
}

// One drink card: photo with a heart button, name and price.
function createDrinkCard(drink) {
  const link = 'drink.html?id=' + drink.idDrink;

  const image = document.createElement('img');
  image.src = drink.strDrinkThumb + '/medium';
  image.alt = drink.strDrink;
  image.width = 350;
  image.height = 350;
  image.loading = 'lazy';

  const photoLink = createElement('a', 'card-photo-link');
  photoLink.href = link;
  photoLink.tabIndex = -1; // the name is the same link, so Tab stops only once
  photoLink.append(image);

  const photo = createElement('div', 'card-photo');
  photo.append(photoLink, createHeart(drink));
  if (isTonightsDrink(drink.idDrink)) {
    photo.append(createElement('span', 'card-label', 'Tonight’s drink'));
  }

  const nameLink = createElement('a', '', drink.strDrink);
  nameLink.href = link;
  const name = createElement('h3', 'card-name');
  name.append(nameLink);

  const info = createElement('div', 'card-info');
  info.append(name, createElement('p', 'card-price', getPrice(drink.idDrink) + ' ₾'));

  const card = createElement('article', 'card');
  card.append(photo, info);
  return card;
}

// ---------- Header changes colour on scroll ----------

const header = document.querySelector('.site-header');

function updateHeader() {
  // The class is added when the page is scrolled more than 20px, and removed at the top
  header.classList.toggle('scrolled', window.scrollY > 20);
}

window.addEventListener('scroll', updateHeader);
updateHeader(); // the page can already be scrolled after a refresh

// ---------- Burger menu ----------

const burger = document.querySelector('.burger');
const nav = document.querySelector('.site-nav');
const behindMenu = document.querySelectorAll('main, .site-footer, .cookie-notice');

function setMenu(open) {
  document.body.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
  // inert: the Tab key cannot reach the page behind the open menu
  behindMenu.forEach(element => element.inert = open);
}

burger.addEventListener('click', () => {
  const isOpen = burger.getAttribute('aria-expanded') === 'true';
  setMenu(!isOpen);
});

nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
    setMenu(false);
    burger.focus();
  }
});

// Close the menu if the window becomes wide enough for the normal navigation
window.matchMedia('(min-width: 769px)').addEventListener('change', () => setMenu(false));

// ---------- Cookie notice ----------

const cookieNotice = document.querySelector('.cookie-notice');

// The notice is hidden in the HTML. Show it only if the visitor has not accepted yet.
if (localStorage.getItem('cookiesAccepted') !== 'true') {
  cookieNotice.hidden = false;
}

cookieNotice.querySelector('button').addEventListener('click', () => {
  localStorage.setItem('cookiesAccepted', 'true');
  cookieNotice.hidden = true;
});
