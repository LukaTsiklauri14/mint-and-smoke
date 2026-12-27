// Menu page: filters, search and page numbers.

let drinksPerPage = 9;

// The order of the filter buttons, and the title above the drinks.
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

let searchForm = document.getElementById('search-form');
let searchInput = document.getElementById('search');
let filtersBox = document.getElementById('filters');
let listTitle = document.getElementById('list-title');
let messageBox = document.getElementById('message');
let drinksBox = document.getElementById('drinks');
let pagesBox = document.getElementById('pages');

// Only one filter is active: 'category', 'type' or 'search'.
let filterKind = 'category';
let filterValue = 'Cocktail';

// All the drinks of the active filter.
let allDrinks = [];

// ---------- Filter from the address ----------

// Reads the address once, for example menu.html?category=Shot
let params = new URLSearchParams(window.location.search);

if (params.get('type') === 'non-alcoholic') {
    filterKind = 'type';
    filterValue = 'Non-alcoholic';
} else if (params.get('category')) {
    filterValue = params.get('category');
}

// ---------- Active filter ----------

function setFilter(kind, value) {
    filterKind = kind;
    filterValue = value;
    markActiveFilter();
    loadDrinks();
}

// The address of the request for the active filter.
function getPath() {
    // encodeURIComponent makes spaces and "/" safe inside an address
    if (filterKind === 'search') {
        return 'search.php?s=' + encodeURIComponent(filterValue);
    } else if (filterKind === 'type') {
        return 'filter.php?a=Non_Alcoholic';
    } else {
        return 'filter.php?c=' + encodeURIComponent(filterValue);
    }
}

// The title above the drinks.
function getTitle() {
    if (filterKind === 'search') {
        return `Results for “${filterValue}”`;
    }
    if (filterKind === 'type') {
        return 'Non-alcoholic drinks';
    }
    for (let item of categories) {
        if (item.name === filterValue) {
            return item.title;
        }
    }
    return filterValue;
}

// ---------- Filter buttons ----------

function loadCategories() {
    showMessage(filtersBox, 'Loading…');

    getData('list.php?c=list').then(function (list) {
        // [{ strCategory: 'Beer' }, ...] becomes ['Beer', ...]
        let names = list.map((item) => item.strCategory);

        filtersBox.innerHTML = "";
        categories.forEach(function (item) {
            if (names.includes(item.name)) {
                addFilterButton('category', item.name);
            }
        });
        addFilterButton('type', 'Non-alcoholic');
        markActiveFilter();
    }).catch(function (error) {
        console.log(error);
        showError(filtersBox, 'The types did not load.', loadCategories);
    });
}

function addFilterButton(kind, value) {
    let button = document.createElement('button');
    button.classList.add('filter-btn');
    button.textContent = value;
    button.addEventListener('click', function () {
        searchInput.value = "";
        setFilter(kind, value);
    });
    filtersBox.appendChild(button);
}

// The active button is mint. After a search no button is active.
function markActiveFilter() {
    document.querySelectorAll('.filter-btn').forEach(function (button) {
        if (filterKind !== 'search' && button.textContent === filterValue) {
            button.classList.add('filter-active');
        } else {
            button.classList.remove('filter-active');
        }
    });
}

// ---------- Drinks ----------

function loadDrinks() {
    let path = getPath();

    listTitle.textContent = getTitle();
    drinksBox.innerHTML = "";
    pagesBox.innerHTML = "";
    showMessage(messageBox, 'Loading drinks…');

    getDrinks(path).then(function (result) {
        // the visitor already picked another filter, so this answer is old
        if (path !== getPath()) {
            return;
        }

        allDrinks = result;
        if (allDrinks.length === 0) {
            showMessage(messageBox, 'We found no drinks here. Try another name or pick a type of drink.');
        } else {
            messageBox.innerHTML = "";
            showPage(1);
        }
    }).catch(function (error) {
        console.log(error);
        if (path === getPath()) {
            showError(messageBox, 'The drinks did not load. Check your internet connection.', loadDrinks);
        }
    });
}

// ---------- Pages ----------

// Page 1 shows drinks 0 to 8, page 2 shows drinks 9 to 17, and so on.
function showPage(page) {
    let start = (page - 1) * drinksPerPage;

    drinksBox.innerHTML = "";
    allDrinks.slice(start, start + drinksPerPage).forEach(function (drink) {
        drinksBox.appendChild(createCard(drink));
    });

    showPageButtons(page);
}

function showPageButtons(currentPage) {
    pagesBox.innerHTML = "";

    // Math.ceil rounds up: 10 drinks need 2 pages
    let pageCount = Math.ceil(allDrinks.length / drinksPerPage);
    if (pageCount === 1) {
        return;
    }

    for (let page = 1; page <= pageCount; page++) {
        let button = addPageButton(page, page);
        if (page === currentPage) {
            button.classList.add('page-active');
        }
    }
    if (currentPage < pageCount) {
        addPageButton('Next', currentPage + 1);
    }
}

function addPageButton(text, page) {
    let button = document.createElement('button');
    button.classList.add('page-btn');
    button.textContent = text;
    button.addEventListener('click', function () {
        showPage(page);
        // go back up to the title of the list
        listTitle.scrollIntoView();
    });
    pagesBox.appendChild(button);
    return button;
}

// ---------- Search ----------

searchForm.addEventListener('submit', function (event) {
    // the page must not reload
    event.preventDefault();

    let searchText = searchInput.value.trim();
    if (searchText === "") {
        return;
    }
    setFilter('search', searchText);
});

// ---------- Start ----------

loadCategories();
loadDrinks();
