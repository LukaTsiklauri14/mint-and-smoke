// This file is used on all four pages.

// ---------- Drink of the day ----------

// Mojito, Margarita, Dry Martini, Manhattan, Cosmopolitan, Espresso Martini, Aperol Spritz, Boulevardier
let featuredIds = ['11000', '11007', '11005', '11008', '17196', '17212', '178325', '17251'];

// The day of the month (1 to 31) picks one of the 8 drinks.
let tonightId = featuredIds[new Date().getDate() % 8];

// ---------- Types of drinks ----------

// The names from the API, in the order of the menu page, with a title for each one.
let categories = [
    { name: 'Cocktail', title: 'Cocktails' },
    { name: 'Ordinary Drink', title: 'Ordinary drinks' },
    { name: 'Punch / Party Drink', title: 'Punches and party drinks' },
    { name: 'Shake', title: 'Shakes' },
    { name: 'Shot', title: 'Shots' },
    { name: 'Coffee / Tea', title: 'Coffee and tea' },
    { name: 'Cocoa', title: 'Cocoa' },
    { name: 'Beer', title: 'Beer drinks' },
    { name: 'Soft Drink', title: 'Soft drinks' },
    { name: 'Homemade Liqueur', title: 'Homemade liqueurs' },
    { name: 'Other / Unknown', title: 'Mixed drinks' }
];

// 'Shot' gives 'Shots'. A name that is not in the list stays the same.
function getCategoryTitle(name) {
    for (let item of categories) {
        if (item.name === name) {
            return item.title;
        }
    }
    return name;
}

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
            thumb: drink.strDrinkThumb,
            count: 1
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

// ---------- Poured glass ----------

// The first word that is found in the name of the glass gives the shape.
// Every shape has a picture, images/glass-martini.svg, and a class, shape-martini.
let glassShapes = [
    { word: 'martini', shape: 'martini' },
    { word: 'cocktail', shape: 'martini' },
    { word: 'margarita', shape: 'coupe' },
    { word: 'coupe', shape: 'coupe' },
    { word: 'nora', shape: 'coupe' },
    { word: 'punch', shape: 'coupe' },
    { word: 'wine', shape: 'wine' },
    { word: 'sour', shape: 'wine' },
    { word: 'brandy', shape: 'wine' },
    { word: 'balloon', shape: 'wine' },
    { word: 'flute', shape: 'flute' },
    { word: 'cordial', shape: 'flute' },
    { word: 'hurricane', shape: 'hurricane' },
    { word: 'parfait', shape: 'hurricane' },
    { word: 'mug', shape: 'mug' },
    { word: 'cup', shape: 'mug' },
    { word: 'jar', shape: 'mug' },
    { word: 'pitcher', shape: 'mug' },
    { word: 'beer', shape: 'beer' },
    { word: 'pint', shape: 'beer' },
    { word: 'shot', shape: 'shot' },
    { word: 'pousse', shape: 'shot' },
    { word: 'old-fashioned', shape: 'rocks' },
    { word: 'whiskey', shape: 'rocks' }
];

// Highball, Collins and names that are not in the list get the tall glass.
function getGlassShape(glassName) {
    for (let item of glassShapes) {
        if (glassName.toLowerCase().includes(item.word)) {
            return item.shape;
        }
    }
    return 'highball';
}

// ingredients is an array: [{ name: 'Light rum', measure: '2-3 oz' }, ...]
function showGlass(ingredients, glassName, id) {
    let glassBlock = document.getElementById('glass-block');
    let labelsBox = document.getElementById('glass-labels');
    let moreBtn = document.getElementById('more-btn');

    // 1. the right glass and the colour of the drink
    let shape = getGlassShape(glassName);
    glassBlock.classList.add('shape-' + shape);
    document.getElementById('glass-image').setAttribute('src', './images/glass-' + shape + '.svg');
    document.getElementById('glass-liquid').style.backgroundColor = getDrinkColor(ingredients, id);

    // 2. one label for each ingredient: a line, the name and the measure
    ingredients.forEach(function (item, index) {
        let label = document.createElement('li');
        label.classList.add('glass-label');
        // only the first 5 are visible at the beginning
        if (index > 4) {
            label.classList.add('label-extra');
        }

        let line = document.createElement('span');
        line.classList.add('glass-line');
        label.appendChild(line);

        let text = document.createElement('p');
        let name = document.createElement('span');
        name.classList.add('glass-name');
        name.textContent = item.name;
        text.appendChild(name);

        if (item.measure) {
            let measure = document.createElement('span');
            measure.textContent = item.measure;
            text.appendChild(measure);
        }

        label.appendChild(text);
        labelsBox.appendChild(label);
    });

    // 3. the More button
    if (ingredients.length > 5) {
        moreBtn.classList.add('more-show');
    }
    moreBtn.addEventListener('click', function () {
        glassBlock.classList.toggle('show-all');
        moreBtn.textContent = glassBlock.classList.contains('show-all') ? 'Less' : 'More';
    });
}

// The API has strIngredient1 to strIngredient15 and strMeasure1 to strMeasure15.
// This makes an array for showGlass.
function getIngredients(drink) {
    let ingredients = [];
    for (let i = 1; i <= 15; i++) {
        if (drink['strIngredient' + i]) {
            ingredients.push({
                name: drink['strIngredient' + i],
                measure: drink['strMeasure' + i]
            });
        }
    }
    return ingredients;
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
