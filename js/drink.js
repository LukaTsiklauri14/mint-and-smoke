// Drink page: one drink, opened as drink.html?id=11000

let drinkStatus = document.getElementById('drink-status');
let drinkMessage = document.getElementById('drink-message');
let drinkPage = document.getElementById('drink-page');
let saveBtn = document.getElementById('save-btn');
let moreMessage = document.getElementById('more-message');
let moreDrinks = document.getElementById('more-drinks');

// Reads the id from the address.
let drinkId = new URLSearchParams(window.location.search).get('id');

// ---------- Load the drink ----------

function loadDrink() {
    showMessage(drinkMessage, 'Loading the drink…');

    getDrinks('lookup.php?i=' + encodeURIComponent(drinkId)).then(function (drinks) {
        if (drinks.length === 0) {
            showNotFound();
        } else {
            showDrink(drinks[0]);
            loadMoreDrinks(drinks[0]);
        }
    }).catch(function (error) {
        console.log(error);
        showError(drinkMessage, 'The drink did not load. Check your internet connection.', loadDrink);
    });
}

function showNotFound() {
    drinkMessage.innerHTML = "";

    let title = document.createElement('h1');
    title.textContent = 'We don’t have this drink';
    drinkMessage.appendChild(title);

    let text = document.createElement('p');
    text.classList.add('not-found');
    text.textContent = 'The link may be old or mistyped. You can find all our drinks on the menu.';
    drinkMessage.appendChild(text);

    let link = document.createElement('a');
    link.classList.add('btn');
    link.setAttribute('href', 'menu.html');
    link.textContent = 'Back to the menu';
    drinkMessage.appendChild(link);
}

// ---------- Show the drink ----------

function showDrink(drink) {
    // the name on the browser tab
    document.title = drink.strDrink + ' | Mint & Smoke';

    let image = document.getElementById('drink-image');
    image.setAttribute('src', drink.strDrinkThumb);
    image.setAttribute('alt', drink.strDrink);

    showName(drink.strDrink);
    document.getElementById('drink-type').textContent = drink.strCategory;
    document.getElementById('drink-glass').textContent = drink.strGlass;
    document.getElementById('drink-alcohol').textContent = getAlcoholText(drink.strAlcoholic);
    document.getElementById('drink-price').textContent = getPrice(drink.idDrink) + ' ₾';

    showGlass(getIngredients(drink), drink.strGlass, drink.idDrink);
    showSteps(drink.strInstructions);

    showSaveButton();
    saveBtn.addEventListener('click', function () {
        toggleSaved(drink);
        showSaveButton();
    });

    drinkStatus.remove();
    drinkPage.classList.add('drink-show');
}

// A long name, or a name with a long word like "Boulevardier", gets smaller letters.
function showName(name) {
    let title = document.getElementById('drink-name');
    title.textContent = name;
    if (name.length > 16) {
        title.classList.add('long-name');
    }
    for (let word of name.split(' ')) {
        if (word.length > 7) {
            title.classList.add('long-name');
        }
    }
}

function getAlcoholText(alcohol) {
    if (alcohol === 'Alcoholic') {
        return 'Yes';
    } else if (alcohol === 'Non alcoholic') {
        return 'No';
    } else {
        return 'Optional';
    }
}

// The API sends one long text. Every line and every sentence becomes one step.
function showSteps(instructions) {
    for (let line of instructions.split('\n')) {
        for (let sentence of line.split('. ')) {
            let step = sentence.trim();
            // skip empty parts and parts that are only a number, like "1"
            if (step !== "" && !Number(step)) {
                addStep(step);
            }
        }
    }
}

function addStep(step) {
    // split removes the dot at the end, so we put it back
    let lastLetter = step[step.length - 1];
    if (!['.', '!', '?', ')'].includes(lastLetter)) {
        step += '.';
    }

    let li = document.createElement('li');
    li.textContent = step;
    document.getElementById('steps').appendChild(li);
}

function showSaveButton() {
    saveBtn.textContent = isSaved(drinkId) ? 'Remove from my table' : 'Save for my table';
}

// ---------- More drinks of the same type ----------

function loadMoreDrinks(drink) {
    let title = getCategoryTitle(drink.strCategory);
    document.getElementById('more-title').textContent = 'More ' + title.toLowerCase();
    showMessage(moreMessage, 'Loading drinks…');

    getDrinks('filter.php?c=' + encodeURIComponent(drink.strCategory)).then(function (drinks) {
        moreMessage.innerHTML = "";

        // all the drinks without this one, and from them the first 4
        let otherDrinks = drinks.filter((item) => item.idDrink !== drink.idDrink);
        otherDrinks.slice(0, 4).forEach(function (item) {
            moreDrinks.appendChild(createCard(item));
        });
    }).catch(function (error) {
        console.log(error);
        showError(moreMessage, 'The drinks did not load.', function () {
            loadMoreDrinks(drink);
        });
    });
}

// ---------- Start ----------

// Number(null) is 0 and Number('abc') is NaN, so only a real number loads a drink
if (Number(drinkId)) {
    loadDrink();
} else {
    showNotFound();
}
