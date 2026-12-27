// All the requests to TheCocktailDB start in this file.
let apiUrl = 'https://www.thecocktaildb.com/api/json/v1/1/';

// Drinks with one of these words in the name are never shown.
let blockedWords = [
    'sex', 'ass', 'asshole', 'bitch', 'bastard', 'fuck', 'f**k', 'fucking', 'shit', 'fart',
    'nipple', 'nipples', 'tits', 'cock', 'dick', 'pussy', 'penocha', 'cum', 'orgasm', 'blowjob',
    'slut', 'whore', 'smut', 'screw', 'screwed', 'bush', '69'
];

// Checks every word of the name. Whole words, so "Cassis" is not blocked.
function isAllowed(name) {
    for (let word of name.toLowerCase().split(' ')) {
        if (blockedWords.includes(word)) {
            return false;
        }
    }
    return true;
}

// Sends one request and gives back the array from the answer.
function getData(path) {
    return fetch(apiUrl + path, {
        method: 'GET'
    }).then(function (response) {
        if (!response.ok) {
            throw 'Page Not Found';
        }
        return response.json();
    }).then(function (data) {
        // when nothing is found, the API sends null or a text, not an array
        if (Array.isArray(data.drinks)) {
            return data.drinks;
        }
        return [];
    });
}

// The same request, but without the blocked drinks.
function getDrinks(path) {
    return getData(path).then(function (drinks) {
        return drinks.filter((drink) => isAllowed(drink.strDrink));
    });
}

// The API has no prices. The same drink always gets the same price, from 14 to 28.
function getPrice(id) {
    return 14 + (Number(id) % 8) * 2;
}
