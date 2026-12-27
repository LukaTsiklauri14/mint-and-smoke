// This file is used on all four pages.

// ---------- Drink of the day ----------

// Mojito, Margarita, Dry Martini, Manhattan, Cosmopolitan, Espresso Martini, Aperol Spritz, Boulevardier
let featuredIds = ['11000', '11007', '11005', '11008', '17196', '17212', '178325', '17251'];

// The day of the month (1 to 31) picks one of the 8 drinks.
let tonightId = featuredIds[new Date().getDate() % 8];

// ---------- Messages ----------

// Shows a text in a box, for example "Loading drinks…"
function showMessage(box, text) {
    box.innerHTML = "";

    let message = document.createElement('p');
    message.classList.add('message');
    message.textContent = text;
    box.appendChild(message);
}

// Shows an error and a button. The button calls the function tryAgain.
function showError(box, text, tryAgain) {
    showMessage(box, text);

    let button = document.createElement('button');
    button.classList.add('btn');
    button.textContent = 'Try again';
    button.addEventListener('click', function () {
        tryAgain();
    });
    box.appendChild(button);
}

// ---------- Saved drinks ----------

// Reads the saved drinks. localStorage keeps only text, so JSON.parse makes an array from it.
function getSavedDrinks() {
    let savedText = localStorage.getItem('savedDrinks');
    if (savedText) {
        return JSON.parse(savedText);
    }
    return [];
}

function isSaved(id) {
    for (let item of getSavedDrinks()) {
        if (item.id === id) {
            return true;
        }
    }
    return false;
}

// Saves the drink, or removes it if it is already saved.
function toggleSaved(drink) {
    let savedDrinks = getSavedDrinks();

    if (isSaved(drink.idDrink)) {
        savedDrinks = savedDrinks.filter((item) => item.id !== drink.idDrink);
    } else {
        savedDrinks.push({
            id: drink.idDrink,
            name: drink.strDrink,
            thumb: drink.strDrinkThumb
        });
    }

    // JSON.stringify makes a text from the array
    localStorage.setItem('savedDrinks', JSON.stringify(savedDrinks));
    showSavedCount();
}

// The number in the header: "Saved drinks (3)"
function showSavedCount() {
    document.getElementById('saved-count').textContent = getSavedDrinks().length;
}

showSavedCount();

// ---------- Drink card ----------

// Full red heart if the drink is saved, empty heart if it is not.
function showHeart(heart, drink) {
    heart.innerHTML = "";

    let icon = document.createElement('i');
    if (isSaved(drink.idDrink)) {
        icon.classList.add('fa-solid', 'fa-heart');
        heart.classList.add('heart-saved');
        heart.setAttribute('aria-label', 'Remove ' + drink.strDrink);
    } else {
        icon.classList.add('fa-regular', 'fa-heart');
        heart.classList.remove('heart-saved');
        heart.setAttribute('aria-label', 'Save ' + drink.strDrink);
    }
    heart.appendChild(icon);
}

// Makes one card: photo, heart button, name and price.
function createCard(drink) {
    let card = document.createElement('article');
    card.classList.add('card');

    // 1. the photo, it is a link to the drink page
    let photo = document.createElement('div');
    photo.classList.add('card-photo');

    let photoLink = document.createElement('a');
    photoLink.setAttribute('href', 'drink.html?id=' + drink.idDrink);

    let image = document.createElement('img');
    image.classList.add('card-image');
    image.setAttribute('src', drink.strDrinkThumb + '/medium');
    image.setAttribute('alt', drink.strDrink);
    // the browser keeps a square space while the photo loads
    image.setAttribute('width', '350');
    image.setAttribute('height', '350');
    photoLink.appendChild(image);

    if (drink.idDrink === tonightId) {
        let label = document.createElement('span');
        label.classList.add('card-label');
        label.textContent = 'Tonight’s drink';
        photoLink.appendChild(label);
    }
    photo.appendChild(photoLink);

    // 2. the heart button
    let heart = document.createElement('button');
    heart.classList.add('heart');
    showHeart(heart, drink);
    heart.addEventListener('click', function () {
        toggleSaved(drink);
        showHeart(heart, drink);
    });
    photo.appendChild(heart);
    card.appendChild(photo);

    // 3. the name and the price
    let info = document.createElement('div');
    info.classList.add('card-info');

    let name = document.createElement('h3');
    name.classList.add('card-name');
    let nameLink = document.createElement('a');
    nameLink.setAttribute('href', 'drink.html?id=' + drink.idDrink);
    nameLink.textContent = drink.strDrink;
    name.appendChild(nameLink);
    info.appendChild(name);

    let price = document.createElement('p');
    price.classList.add('card-price');
    price.textContent = getPrice(drink.idDrink) + ' ₾';
    info.appendChild(price);
    card.appendChild(info);

    return card;
}

// ---------- Header changes colour on scroll ----------

let header = document.querySelector('.header-main');

function changeHeader() {
    if (window.scrollY > 20) {
        header.classList.add('header-scrolled');
    } else {
        header.classList.remove('header-scrolled');
    }
}

window.addEventListener('scroll', changeHeader);
// after a refresh the page can already be scrolled
changeHeader();

// ---------- Burger menu ----------

let burgerBar = document.getElementById('burger-bar');
let navLinks = document.querySelectorAll('.navigation a');

// The class opens the menu, the styles are in responsive.css
burgerBar.addEventListener('click', function () {
    document.body.classList.toggle('menu-open');
});

// A click on a link closes the menu.
navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        document.body.classList.remove('menu-open');
    });
});

// ---------- Cookie notice ----------

let cookieNotice = document.getElementById('cookie-notice');
let cookieBtn = document.getElementById('cookie-btn');

// Show the notice only if the visitor has not clicked Accept before.
if (localStorage.getItem('cookiesAccepted') !== 'true') {
    cookieNotice.classList.add('cookie-show');
}

cookieBtn.addEventListener('click', function () {
    localStorage.setItem('cookiesAccepted', 'true');
    cookieNotice.classList.remove('cookie-show');
});
