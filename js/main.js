// Shared by all four pages: saved drinks, header on scroll, burger menu, cookie notice.

// ---------- Saved drinks ----------

// Returns the saved drinks as an array. Nothing saved yet means an empty array.
function getSavedDrinks() {
  const saved = localStorage.getItem('savedDrinks');
  return saved ? JSON.parse(saved) : [];
}

// Writes the number of saved drinks in the header.
function updateSavedCount() {
  document.querySelector('.saved-count').textContent = getSavedDrinks().length;
}

updateSavedCount();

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
