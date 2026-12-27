// Home page: drink of the day and house favourites

let tonightTitle = document.getElementById('tonight-title');
let tonightMessage = document.getElementById('tonight-message');
let favouritesMessage = document.getElementById('favourites-message');
let bigCards = document.getElementById('big-cards');
let priceList = document.getElementById('price-list');

// Cosmopolitan, Espresso Martini, Boulevardier, Aperol Spritz
let cardIds = ['17196', '17212', '17251', '178325'];
// Mojito, Margarita, Dry Martini, Manhattan
let rowIds = ['11000', '11007', '11005', '11008'];

// ---------- Drink of the day ----------

// tonightId is in main.js
function loadTonight() {
    tonightMessage.innerHTML = "";

    getDrinks('lookup.php?i=' + tonightId).then(function (drinks) {
        if (drinks.length === 0) {
            throw 'No drink';
        }
        showTonight(drinks[0]);
    }).catch(function (error) {
        console.log(error);
        showError(tonightMessage, 'Tonight’s drink did not load. Check your internet connection.', loadTonight);
    });
}

function showTonight(drink) {
    // "an" before a vowel: an Espresso Martini
    let vowels = ['a', 'e', 'i', 'o', 'u'];
    let firstLetter = drink.strDrink[0].toLowerCase();
    let article = vowels.includes(firstLetter) ? 'an' : 'a';
    tonightTitle.textContent = 'Tonight we’re pouring ' + article + ' ' + drink.strDrink;

    // a long word like "Cosmopolitan" gets smaller letters
    for (let word of drink.strDrink.split(' ')) {
        if (word.length > 7) {
            tonightTitle.classList.add('long-name');
        }
    }

    showGlass(getIngredients(drink), drink.strGlass, drink.idDrink);
    document.getElementById('hero-glass').classList.add('hero-show');
}

// ---------- House favourites ----------

// First makes the 8 empty boxes in the right order, then every box gets its drink.
function loadFavourites() {
    favouritesMessage.innerHTML = "";
    bigCards.innerHTML = "";
    priceList.innerHTML = "";

    for (let id of cardIds) {
        let box = document.createElement('div');
        box.classList.add('card-box');
        bigCards.appendChild(box);
        loadFavourite(id, box, createCard);
    }

    for (let id of rowIds) {
        let box = document.createElement('div');
        box.classList.add('price-box');
        priceList.appendChild(box);
        loadFavourite(id, box, createRow);
    }
}

// createElementFor is createCard or createRow
function loadFavourite(id, box, createElementFor) {
    showMessage(box, 'Loading…');

    getDrinks('lookup.php?i=' + id).then(function (drinks) {
        if (drinks.length === 0) {
            throw 'No drink';
        }
        box.innerHTML = "";
        box.appendChild(createElementFor(drinks[0]));
    }).catch(function (error) {
        console.log(error);
        // one message for all the boxes, the button loads all of them again
        box.remove();
        showError(favouritesMessage, 'Some drinks did not load. Check your internet connection.', loadFavourites);
    });
}

// Makes one row: round photo, name, dotted line, price and the first ingredients.
function createRow(drink) {
    let row = document.createElement('article');
    row.classList.add('price-row');

    // 1. the round photo
    let photoLink = document.createElement('a');
    photoLink.classList.add('price-photo');
    photoLink.setAttribute('href', 'drink.html?id=' + drink.idDrink);

    let image = document.createElement('img');
    image.classList.add('card-image');
    image.setAttribute('src', drink.strDrinkThumb + '/small');
    image.setAttribute('alt', drink.strDrink);
    photoLink.appendChild(image);
    row.appendChild(photoLink);

    let info = document.createElement('div');
    info.classList.add('price-info');

    // 2. the name, the dotted line and the price
    let line = document.createElement('div');
    line.classList.add('price-line');

    let name = document.createElement('h3');
    name.classList.add('card-name');
    let nameLink = document.createElement('a');
    nameLink.setAttribute('href', 'drink.html?id=' + drink.idDrink);
    nameLink.textContent = drink.strDrink;
    name.appendChild(nameLink);
    line.appendChild(name);

    let dots = document.createElement('span');
    dots.classList.add('price-dots');
    line.appendChild(dots);

    let price = document.createElement('p');
    price.classList.add('card-price');
    price.textContent = getPrice(drink.idDrink) + ' ₾';
    line.appendChild(price);
    info.appendChild(line);

    // 3. the first ingredients
    let ingredients = document.createElement('p');
    ingredients.classList.add('price-ingredients');
    ingredients.textContent = getFirstIngredients(drink);
    info.appendChild(ingredients);

    row.appendChild(info);
    return row;
}

// Makes a text from the first 4 ingredients: "Light rum, lime, sugar, mint"
function getFirstIngredients(drink) {
    let text = "";
    getIngredients(drink).slice(0, 4).forEach(function (item, index) {
        if (index === 0) {
            text = item.name;
        } else {
            text += ', ' + item.name.toLowerCase();
        }
    });
    return text;
}

// ---------- Start ----------

document.getElementById('tonight-link').setAttribute('href', 'drink.html?id=' + tonightId);
loadTonight();
loadFavourites();
