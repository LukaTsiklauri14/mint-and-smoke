// Booking page: saved drinks, form validation, confirmation

let bookingForm = document.getElementById('booking-form');
let receiptList = document.getElementById('receipt-list');

let dateInput = document.getElementById('date');
let timeInput = document.getElementById('time');
let guestsInput = document.getElementById('guests');
let nameInput = document.getElementById('name');
let phoneInput = document.getElementById('phone');
let emailInput = document.getElementById('email');
let passwordInput = document.getElementById('password');
let repeatInput = document.getElementById('repeat');
let adultInput = document.getElementById('adult');

// ---------- Drinks for your table ----------

// How many glasses of one drink. A drink saved before we had this number has no count, so it is 1.
function getCount(item) {
    if (item.count) {
        return item.count;
    }
    return 1;
}

function getTotal(drinks) {
    let total = 0;
    for (let item of drinks) {
        total += getPrice(item.id) * getCount(item);
    }
    return total;
}

// The discount is "true" in localStorage after the visitor writes the right email
function hasDiscount() {
    return localStorage.getItem('discount') === 'true';
}

// 50 becomes "50 ₾" and 50.4 becomes "50.40 ₾"
function getPriceText(price) {
    if (price % 1 === 0) {
        return price + ' ₾';
    }
    // toFixed(2) always shows 2 numbers after the dot
    return price.toFixed(2) + ' ₾';
}

// Shows the discount and the total. The place is "receipt", "ticket" or "last".
function showTotal(place, drinks, discount) {
    let total = getTotal(drinks);
    let line = document.getElementById(place + '-discount');

    if (discount) {
        // 10% is the total divided by 10
        let off = total / 10;
        total = total - off;
        // without drinks only the words "10% off" are there, not "−0 ₾"
        document.getElementById(place + '-off').textContent = off === 0 ? "" : '−' + getPriceText(off);
        line.style.display = 'flex';
    } else {
        line.style.display = 'none';
    }
    document.getElementById(place + '-total').textContent = getPriceText(total);
}

function showReceipt() {
    let drinks = getSavedDrinks();
    receiptList.innerHTML = "";

    // shows the list or the text "You have no saved drinks yet"
    if (drinks.length === 0) {
        document.getElementById('receipt-full').style.display = 'none';
        document.getElementById('receipt-empty').style.display = 'block';
    } else {
        document.getElementById('receipt-full').style.display = 'block';
        document.getElementById('receipt-empty').style.display = 'none';
    }

    for (let item of drinks) {
        let row = createDrinkRow(item);
        row.appendChild(createRemoveButton(item));
        row.appendChild(createCounter(item));
        receiptList.appendChild(row);
    }
    showTotal('receipt', drinks, hasDiscount());
}

// Makes one row: round photo and name. The ticket uses it too.
function createDrinkRow(item) {
    let row = document.createElement('li');
    row.classList.add('receipt-row');

    let image = document.createElement('img');
    image.classList.add('receipt-image');
    image.setAttribute('src', item.thumb + '/small');
    image.setAttribute('alt', '');
    row.appendChild(image);

    let name = document.createElement('a');
    name.classList.add('receipt-name');
    name.setAttribute('href', 'drink.html?id=' + item.id);
    name.textContent = item.name;
    row.appendChild(name);

    return row;
}

// The price of all the glasses of one drink
function createPrice(item) {
    let price = document.createElement('span');
    price.classList.add('receipt-price');
    price.textContent = getPrice(item.id) * getCount(item) + ' ₾';
    return price;
}

// Minus, number, plus and the price
function createCounter(item) {
    let counter = document.createElement('div');
    counter.classList.add('counter');

    let minusBtn = createCountButton('fa-minus', 'One less ' + item.name);
    let number = document.createElement('span');
    number.classList.add('count-number');
    let plusBtn = createCountButton('fa-plus', 'One more ' + item.name);
    let price = createPrice(item);

    counter.appendChild(minusBtn);
    counter.appendChild(number);
    counter.appendChild(plusBtn);
    counter.appendChild(price);

    // shows the number and the prices, from 1 to 10 glasses
    function showCount() {
        let count = getCount(item);
        number.textContent = count;
        price.textContent = getPrice(item.id) * count + ' ₾';
        minusBtn.disabled = count === 1;
        plusBtn.disabled = count === 10;
        showTotal('receipt', getSavedDrinks(), hasDiscount());
    }

    minusBtn.addEventListener('click', function () {
        item.count = getCount(item) - 1;
        saveCount(item);
        showCount();
    });
    plusBtn.addEventListener('click', function () {
        item.count = getCount(item) + 1;
        saveCount(item);
        showCount();
    });

    showCount();
    return counter;
}

function createCountButton(iconName, label) {
    let button = document.createElement('button');
    button.classList.add('count-btn');
    button.setAttribute('type', 'button');
    button.setAttribute('aria-label', label);
    let icon = document.createElement('i');
    icon.classList.add('fa-solid', iconName);
    button.appendChild(icon);
    return button;
}

// Finds the drink in localStorage and saves its new number
function saveCount(item) {
    let drinks = getSavedDrinks();
    for (let drink of drinks) {
        if (drink.id === item.id) {
            drink.count = item.count;
        }
    }
    localStorage.setItem('savedDrinks', JSON.stringify(drinks));
}

function createRemoveButton(item) {
    let removeBtn = document.createElement('button');
    removeBtn.classList.add('remove-btn');
    removeBtn.setAttribute('type', 'button');
    removeBtn.setAttribute('aria-label', 'Remove ' + item.name);
    let icon = document.createElement('i');
    icon.classList.add('fa-solid', 'fa-xmark');
    removeBtn.appendChild(icon);
    removeBtn.addEventListener('click', function () {
        // the drink is saved, so toggleSaved removes it
        toggleSaved({ idDrink: item.id });
        showReceipt();
    });
    return removeBtn;
}

// ---------- Validation: one function for each field ----------
// Every function gives back the error text, or "" if the field is right.

// Makes a local date from a text like "2027-01-15".
function getLocalDate(text) {
    let parts = text.split('-');
    // months start from 0, so January is 0
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
}

function getDateError() {
    if (dateInput.value === "") {
        return 'Choose a date';
    }

    let picked = getLocalDate(dateInput.value);
    let today = new Date();
    today.setHours(0, 0, 0, 0);
    // the last day for a booking is 14 days from today
    let lastDay = new Date();
    lastDay.setDate(lastDay.getDate() + 14);

    if (picked < today) {
        return 'This date has passed';
    }
    if (picked > lastDay) {
        return 'Choose a date in the next 2 weeks';
    }
    // getDay: 0 is Sunday, 1 is Monday
    if (picked.getDay() === 1) {
        return 'We’re closed on Mondays';
    }
    return "";
}

function getTimeError() {
    if (timeInput.value === "") {
        return 'Choose a time';
    }

    // the time must not have passed if the date is today
    if (dateInput.value !== "") {
        let parts = timeInput.value.split(':');
        let picked = getLocalDate(dateInput.value);
        picked.setHours(Number(parts[0]), Number(parts[1]));
        if (picked < new Date()) {
            return 'This time has passed';
        }
    }
    return "";
}

function getGuestsError() {
    if (guestsInput.value === "") {
        return 'Choose the number of guests';
    }
    return "";
}

function getNameError() {
    let name = nameInput.value.trim();
    if (name === "") {
        return 'Write your name';
    }
    // 2 to 40 English or Georgian letters, spaces, ' and -
    if (!/^[A-Za-zა-ჰ\s'-]{2,40}$/.test(name)) {
        return 'Use 2 to 40 letters, no numbers';
    }
    return "";
}

function getPhoneError() {
    let phone = phoneInput.value.replaceAll(' ', "");
    if (phone === "") {
        return 'Write your phone number';
    }
    // 9 digits that start with 5, +995 before them is also right
    if (!/^(\+995)?5\d{8}$/.test(phone)) {
        return 'Write it like 555 12 34 56';
    }
    return "";
}

function getEmailError() {
    return checkEmail(emailInput.value.trim());
}

// The booking form and the 10% form both use this check
function checkEmail(email) {
    if (email === "") {
        return 'Write your email';
    }
    // text, @, text, a dot and at least 2 more characters
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        return 'Write it like name@mail.com';
    }
    return "";
}

function getPasswordError() {
    let password = passwordInput.value;
    if (password === "") {
        return 'Write a password';
    }
    if (password.length < 8) {
        return 'Use at least 8 characters';
    }
    if (!/[a-z]/.test(password)) {
        return 'Add a small letter';
    }
    if (!/[A-Z]/.test(password)) {
        return 'Add a capital letter';
    }
    if (!/[0-9]/.test(password)) {
        return 'Add a number';
    }
    return "";
}

function getRepeatError() {
    if (repeatInput.value === "") {
        return 'Write the password again';
    }
    if (repeatInput.value !== passwordInput.value) {
        return 'The passwords are not the same';
    }
    return "";
}

function getAdultError() {
    if (!adultInput.checked) {
        return 'You must be 18 or older';
    }
    return "";
}

// ---------- Show the errors ----------

// All the fields in the order of the form, each with its own function.
let fields = [
    { input: dateInput, getError: getDateError },
    { input: timeInput, getError: getTimeError },
    { input: guestsInput, getError: getGuestsError },
    { input: nameInput, getError: getNameError },
    { input: phoneInput, getError: getPhoneError },
    { input: emailInput, getError: getEmailError },
    { input: passwordInput, getError: getPasswordError },
    { input: repeatInput, getError: getRepeatError },
    { input: adultInput, getError: getAdultError }
];

// Checks one field, shows its error and gives back true if the field is right.
function checkField(field) {
    let errorText = field.getError();

    let errorBox = document.getElementById(field.input.id + '-error');
    errorBox.textContent = errorText;

    if (errorText === "") {
        field.input.classList.remove('input-error');
        return true;
    }
    field.input.classList.add('input-error');
    return false;
}

for (let field of fields) {
    // blur: the visitor leaves the field
    field.input.addEventListener('blur', function () {
        checkField(field);
    });
    // a wrong field is checked again as soon as it changes
    field.input.addEventListener('change', function () {
        if (field.input.classList.contains('input-error')) {
            checkField(field);
        }
    });
}

// ---------- Show and hide the password ----------

let passwordBtn = document.getElementById('password-btn');
let repeatBtn = document.getElementById('repeat-btn');

// One click changes both fields and both buttons
function showPasswords() {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        repeatInput.type = 'text';
        passwordBtn.textContent = 'Hide';
        repeatBtn.textContent = 'Hide';
    } else {
        passwordInput.type = 'password';
        repeatInput.type = 'password';
        passwordBtn.textContent = 'Show';
        repeatBtn.textContent = 'Show';
    }
}

passwordBtn.addEventListener('click', showPasswords);
repeatBtn.addEventListener('click', showPasswords);

// ---------- Send the form ----------

bookingForm.addEventListener('submit', function (event) {
    event.preventDefault();

    // checks all the fields and remembers the first wrong one
    let firstWrong = null;
    for (let field of fields) {
        let isRight = checkField(field);
        if (!isRight && firstWrong === null) {
            firstWrong = field.input;
        }
    }

    if (firstWrong !== null) {
        firstWrong.focus();
    } else {
        saveBooking();
    }
});

function saveBooking() {
    // the password is not here, we never save it
    let booking = {
        date: dateInput.value,
        time: timeInput.value,
        guests: guestsInput.value,
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        email: emailInput.value.trim(),
        drinks: getSavedDrinks(),
        discount: hasDiscount()
    };
    localStorage.setItem('lastBooking', JSON.stringify(booking));

    // the drinks are in the booking now, so the saved list becomes empty
    localStorage.setItem('savedDrinks', '[]');
    // one discount is for one booking
    localStorage.setItem('discount', 'false');
    showSavedCount();

    showConfirmation(booking);
}

// ---------- Confirmation and last booking ----------

let days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
let months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function showConfirmation(booking) {
    // the ticket replaces the form and the drinks next to it
    bookingForm.remove();
    document.getElementById('booking-side').remove();
    document.getElementById('coupon').remove();

    // the big title: "See you on Friday", or "See you tonight" if the date is today
    let date = getLocalDate(booking.date);
    let title = document.getElementById('booking-title');
    title.classList.add('long-name');
    if (date.getDate() === new Date().getDate()) {
        title.textContent = 'See you tonight';
    } else {
        title.textContent = 'See you on ' + days[date.getDay()];
    }

    document.getElementById('booking-info').textContent = 'When you arrive, just say your name.';

    // the left part of the ticket
    document.getElementById('ticket-date').textContent = date.getDate() + ' ' + months[date.getMonth()];
    document.getElementById('ticket-time').textContent = booking.time;
    document.getElementById('ticket-guests').textContent = booking.guests;
    document.getElementById('ticket-name').textContent = booking.name;
    document.getElementById('ticket-phone').textContent = booking.phone;
    document.getElementById('ticket-email').textContent = booking.email;

    // the right part: the drinks
    let ticketDrinks = document.getElementById('ticket-drinks');
    for (let item of booking.drinks) {
        let row = createDrinkRow(item);
        // "2 × Mojito"
        row.querySelector('.receipt-name').textContent = getCount(item) + ' × ' + item.name;
        row.appendChild(createPrice(item));
        ticketDrinks.appendChild(row);
    }
    if (booking.drinks.length === 0) {
        showMessage(ticketDrinks, 'No drinks yet. You can choose them at the bar.');
    }
    showTotal('ticket', booking.drinks, booking.discount);

    document.getElementById('confirmation').style.display = 'block';
    window.scrollTo(0, 0);
}

function showLastBooking() {
    let savedText = localStorage.getItem('lastBooking');
    if (savedText) {
        let booking = JSON.parse(savedText);
        let date = getLocalDate(booking.date);

        // "Thursday, 31 December"
        document.getElementById('last-date').textContent = days[date.getDay()] + ', ' + date.getDate() + ' ' + months[date.getMonth()];
        document.getElementById('last-time').textContent = booking.time;
        document.getElementById('last-guests').textContent = booking.guests === '1' ? '1 guest' : booking.guests + ' guests';

        document.getElementById('last-email').textContent = booking.email;

        if (booking.drinks.length === 0) {
            document.getElementById('last-order').style.display = 'none';
        }
        for (let item of booking.drinks) {
            document.getElementById('last-drinks').appendChild(createLastDrink(item));
        }
        showTotal('last', booking.drinks, booking.discount);

        document.getElementById('last-booking').style.display = 'block';
    }
}

// One line: "2 × Mojito" on the left and the price on the right
function createLastDrink(item) {
    let line = document.createElement('li');

    let name = document.createElement('span');
    name.classList.add('last-name');
    name.textContent = getCount(item) + ' × ' + item.name;
    line.appendChild(name);
    line.appendChild(createPrice(item));

    return line;
}

// ---------- 10% off for visitors who booked before ----------

let couponBtn = document.getElementById('coupon-btn');
let couponForm = document.getElementById('coupon-form');
let couponEmail = document.getElementById('coupon-email');

// The button opens the small form
couponBtn.addEventListener('click', function () {
    couponBtn.style.display = 'none';
    couponForm.style.display = 'block';
    couponEmail.focus();
});

couponForm.addEventListener('submit', function (event) {
    event.preventDefault();

    let errorText = getCouponError();
    document.getElementById('coupon-error').textContent = errorText;

    if (errorText === "") {
        localStorage.setItem('discount', 'true');
        showCoupon();
        showReceipt();
    } else {
        couponEmail.classList.add('input-error');
        couponEmail.focus();
    }
});

// Compares the email with the email of the last booking in this browser
function getCouponError() {
    let email = couponEmail.value.trim().toLowerCase();
    let errorText = checkEmail(email);
    if (errorText !== "") {
        return errorText;
    }

    let savedText = localStorage.getItem('lastBooking');
    if (savedText && JSON.parse(savedText).email.toLowerCase() === email) {
        return "";
    }
    return 'We can’t find a booking with this email';
}

// If the visitor has the discount, the text says it and the form is hidden
function showCoupon() {
    if (hasDiscount()) {
        document.getElementById('coupon-info').textContent = 'Done! You get 10% off the drinks in this booking.';
        couponBtn.style.display = 'none';
        couponForm.style.display = 'none';
    }
}

// ---------- Questions ----------

// A click opens or closes the answer, the styles are in style.css
document.querySelectorAll('.faq-item').forEach(function (item) {
    item.querySelector('.faq-btn').addEventListener('click', function () {
        item.classList.toggle('faq-open');
    });
});

// ---------- Start ----------

showReceipt();
showCoupon();
showLastBooking();
