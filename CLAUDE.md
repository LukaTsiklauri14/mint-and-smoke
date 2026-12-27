# Mint & Smoke: cocktail bar website

University final project (web development, HTML/CSS/JS). A 4-page website for a fictional cocktail bar in Tbilisi. The drinks menu comes live from TheCocktailDB. The site language is English.

I have to present this project in person and explain every part of it. Write simple, readable code that a student can explain. Prefer the obvious solution over the clever one.

## Hard rules (from the assignment)

- Plain HTML5, CSS and vanilla JavaScript only. No build step, no npm packages, no frameworks.
- **No jQuery. No Bootstrap** (neither CSS nor JS).
- Semantic HTML5 tags: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `form`, `label`. One `h1` per page.
- Must work from 1440px down to 320px with no horizontal scrolling.
- Everything must work on GitHub Pages: use relative paths (`./css/style.css`, never `/css/style.css`) and lowercase file names.

## Code style: write like the course lessons

Copied from `course/CODE-STYLE.md`. Look at `course/lessons/` before writing new code. The `course/` folder is in `.gitignore` and must never go to GitHub.

The website must look the same as the pictures in `design/`, but the code must look like the code in `course/lessons/`. If a rule here and another rule in this file disagree, this section wins.

### JavaScript

Use only this (all of it is in the lessons):
- `let` for variables. No `const` at the top of files, no `var`.
- Normal functions: `function showDrinks(drinks) { ... }`, and `function() { ... }` inside `addEventListener`, `forEach` and `then`. Arrow functions only for one-line `filter` and `map`.
- `if / else`, simple ternary, `for...of`, `forEach`, `filter`, `map`, `slice`, `push`, `includes`, `toLowerCase`, `trim`, `split`, template strings.
- `document.getElementById`, `querySelector`, `querySelectorAll`, `createElement`, `textContent`, `appendChild`, `setAttribute`, `classList.add / remove / toggle`, `style`, `remove()`, `innerHTML = ""` only to empty a box.
- `addEventListener` with `click`, `submit`, `scroll`, `change`, `blur`; `event.preventDefault()`, `event.target`.
- `fetch(...).then(...).then(...).catch(...)` with `if (!response.ok) { throw 'Page Not Found' }`, exactly like lesson 14. No async/await and no axios.

Build elements step by step, one line per action, like the to-do list in lesson 13.

Needed for the assignment but not in the lessons. Use only the simplest form, with a one-line comment:
- `localStorage.getItem / setItem`, `JSON.stringify`, `JSON.parse`
- `new URLSearchParams(window.location.search).get('id')`
- `encodeURIComponent`, `Array.isArray`, `Number`, `Math.ceil`, `Date`
- Regex with `.test()`: name, email and phone, one short pattern each. Password: four small checks (`length`, `/[a-z]/`, `/[A-Z]/`, `/[0-9]/`), not one long pattern.
- Show/hide password: change `input.type` between `password` and `text`. The button has the text "Show" / "Hide", as in the pictures.
- `replaceAll` to remove the spaces from the phone number.
- `toFixed(2)` for a price with a discount, like 50.40.

Do not use: async/await, try/catch, destructuring, spread, optional chaining, `reduce`, `some`, `every`, `Promise.all`, `replaceChildren`, `closest`, `dataset`, `inert`, `matchMedia`, `history`, `pageshow`, classes, modules, functions that return functions, chained or nested ternaries.

Page scripts share one global space. Never declare the same `let` name in `main.js` or `api.js` and in a page script, or the page script stops with "already been declared".

### HTML

- 4 spaces. `<section>` with a `<div class="container">` inside, `header`, `nav` with `ul` / `li` / `a`, `main`, `footer`, `article` for cards, `form` with `label` and `input` inside `<div class="form-element">`.
- Simple class names with a dash, like `burger-bar`, `form-element`, `title-block`.
- Keep `alt` on images, `for` on labels and `aria-label` on icon buttons. Remove the other `aria-*` and `role` attributes.
- Icons from Font Awesome, with the same `<link>` as lesson 13 (`fa-bars`, `fa-xmark`, `fa-heart`, `fa-eye`, `fa-eye-slash`). No inline SVG code. Drawings are files in `images/`, used with `<img>`.
- `<script defer src="./js/main.js"></script>` in the head.

### CSS

- `css/reset.css`, `css/style.css`, `css/responsive.css`. Copy the reset from lesson 9.
- Normal colours like `#bfe6d0` and `px` sizes. No CSS variables, `calc`, `clamp`, `mask`, `inset` or grid.
- Width: `.container { max-width: 1264px; width: 90%; margin: 0 auto; }` in every section, header and footer. Background colours go on the section.
- Flexbox for every layout. Card lists:
  `.cards { display: flex; flex-wrap: wrap; gap: 40px 2%; }`, card width `32%` for 3 in a row, `49%` for 2, `23.5%` for 4.
- `position` sticky / relative / absolute / fixed, `z-index`, `transition`, `:hover`, `transform`.
- Media queries like lesson 9, only `max-width`: 1024px, 768px, 480px, 320px.
- Receipt zigzag edge: a small `images/zigzag.svg` as `background-image` with `background-repeat: repeat-x`.

### Simpler logic

- **Poured glass:** use `showGlass()` in `js/main.js`. See "The poured glass" below.
- **Drink of the day:** `featuredIds[new Date().getDate() % 8]`. No localStorage for it. The "Tonight's drink" label compares the id with this one.
- **Featured drinks:** first create the 8 empty boxes in order, then one fetch for each box fills it.
- **Burger:** click adds or removes one class on `body`. A click on a link removes it. "Page behind does not scroll" goes inside the 768px media query.
- **Menu page:** no address changes when a filter is clicked. Still read `?category=` and `?type=` once when the page opens.
- **Fast clicks:** in `then`, ignore the answer if the visitor already picked another filter. One simple `if`.
- **Blocked words:** split the name by spaces and check each word with `includes` on the list.

### Must still work

All 40 points in the checklist, loading / error / empty messages, `Array.isArray(data.drinks)`, API text only with `textContent`, never saving the password, no sideways scrolling from 1440px to 320px.

### Comments

Short, in simple English, one above each block, saying what it does.

## Points checklist (40 total)

| # | Requirement | Points | Where it lives |
|---|---|---|---|
| 1 | Transitions and hover effects | 2 | Buttons, nav links, drink cards (`css/style.css`) |
| 2 | Responsive at 1024, 768, 480 and 320px | 5 | `css/responsive.css` |
| 3 | GitHub repo + live GitHub Pages link | 2 | README has both links |
| 4 | Custom fonts | 2 | Google Fonts: Caprasimo + Albert Sans + Noto Serif Georgian |
| 5 | Form + JS validation, all fields required, show/hide password, regex | 5 | `booking.html`, `js/booking.js` |
| 6 | Burger menu | 5 | `js/main.js` |
| 7 | Data from a server with fetch (`.then` / `.catch`, as in lesson 14) | 5 | `js/api.js` and page scripts |
| 8 | One extra JS feature | 4 | Header background changes on scroll (`js/main.js`) |
| 9 | localStorage: cookie notice disappears after Accept | 5 | `js/main.js` (saved drinks also use it) |
| 10 | Minimum number of pages (3-4) | 5 | 4 HTML pages |

## File structure

```
index.html          Home
menu.html           All drinks, with filters, search and pagination
drink.html          One drink, opened as drink.html?id=11000
booking.html        Booking form + the visitor's saved drinks
css/reset.css       The reset from lesson 9
css/style.css       Base styles, components, page sections
css/responsive.css  Media queries only
js/api.js           Requests to TheCocktailDB, blocked words, getPrice
js/colors.js        Colours of the drinks for the poured glass
js/main.js          Shared: burger, header scroll, cookie notice, saved drinks, drink card, drink of the day
js/home.js  js/menu.js  js/drink.js  js/booking.js
images/bar.jpg      Already in the folder. All drink photos come from the API
images/*.svg        Drawings: glass-NAME.svg, 10 glasses (phase 3), drink-type icons mood-NAME.svg and mood-NAME-liquid.svg (phase 4), zigzag.svg (phase 5)
design/             Pictures of the finished design, for reference only (in .gitignore)
course/             University lessons and CODE-STYLE.md (in .gitignore)
presentation-notes.md  My notes for the presentation (in .gitignore). Update it in every phase
```

Load scripts with `defer` in this order: `api.js`, `main.js`, then the page script. Pages with the poured glass also need `colors.js` before `main.js`. Pages that make no requests only need `main.js`. No ES modules. Header and footer HTML are repeated in each page on purpose.

## Design

This is our own design. Match the pictures in `design/` closely: layout, spacing, colours, type sizes and wording. Open the matching picture before building each page.

| Page | Desktop (1440px) | Tablet (768px) | Phone (390px) |
|---|---|---|---|
| `index.html` | `home-desktop.png` | `home-tablet.png` | `home-phone.png` |
| `menu.html` | `menu-desktop.png` | `menu-tablet.png` | `menu-phone.png` |
| `drink.html` | `drink-desktop.png` | `drink-tablet.png` | `drink-phone.png` |
| `booking.html` | `booking-desktop.png` | `booking-tablet.png` | `booking-phone.png` |

Shared states: `burger-open-phone.png`, `cookie-notice-phone.png`, and `states-desktop.png` (header after scrolling, hover and focus effects).

The idea: mint and smoke. Pale mint areas, dark smoke areas, one cherry red for actions, and heavy rounded headings like a 1970s cocktail menu. The one special thing is **the poured glass**, drawn from the drink's real ingredients. Keep everything around it simple. Do not add gradients (only the glass pictures have them), shadows, or scroll animations.

### Colours

Write the colours directly in the CSS, no variables:

| Name | Colour | Used for |
|---|---|---|
| mint | `#bfe6d0` | header, hero, page title areas, booking receipt |
| foam | `#f7fbf8` | main background, text on dark |
| smoke | `#2b2a33` | text, dark sections, footer, borders |
| cherry | `#b0183c` | main buttons, saved hearts, errors, active nav line |
| muted | `#5a5966` | secondary text on foam |

Error text goes on foam or white, never on mint.

### Type

- **Caprasimo** (400): logo, `h1`, `h2`. Never for small text.
- **Albert Sans** (400 to 800): everything else. Body is 18px with line-height 1.55.
- **Noto Serif Georgian** (800): only the small Georgian name in the footer, "პიტნა და კვამლი", 17px, with `lang="ka"`.
- `h1`: 106px, 76px at 1024px and below, 57px at 768px, 50px at 480px, 40px at 320px. Line-height 0.98. Very long words may break, so names like "Boulevardier" fit.
- `h2`: 46px, 35px at 1024px and below, 32px at 768px. Up to 58px on the home page.
- Sentence case everywhere. No all-caps labels.

### Details

- **Content width:** a `.container` (`max-width: 1264px; width: 90%; margin: 0 auto;`) inside every section, the header and the footer. The background colour goes on the section, so it fills the whole window.
- Radius: 6px on buttons, fields and square photos. Circles only for small drink photos and heart buttons.
- Main button: cherry with white text. Header button: smoke with foam text. Secondary action: bold underlined text link.
- Fields: 52px high, 2px smoke border, bold label above. An error turns the border cherry and adds a message below.
- Booking receipt: mint panel with a zigzag bottom edge: `images/zigzag.svg` as `background-image` with `background-repeat: repeat-x`.
- Icons are from Font Awesome. Icon-only buttons have an `aria-label`.

### Hover effects (graded)

All with `transition: all 0.2s`:
- Buttons get darker (cherry becomes `#8a102d`). Nav links get the cherry underline (mint when the header is smoke, as in `states-desktop.png`).
- Drink cards: the photo scales to 1.04 inside its frame and the name turns cherry.
- Category tiles on the home page: the liquid in the glass rises a little (the liquid is its own image and moves up with `transform`).
- Heart button: the outline turns cherry.
- Keyboard focus: 3px outline that is clearly visible on every background.

### The poured glass

Used on the home page (drink of the day) and on `drink.html`. The style is a fine-line drawing like an illustration in a classic cocktail book: thin lines, muted colours, real proportions. No thick outlines, no cartoon details. The user changed it in phase 3, so it looks different from the pictures in `design/` on purpose.

- **Every drink gets its own glass**, chosen by `strGlass`: highball, beer, rocks, shot, martini, coupe, wine, flute, hurricane, mug. The list `glassShapes` in `js/main.js` finds the shape by a word in the name. Names that are not in the list get the highball.
- **All glasses have the same height and width** (picture 240x440px, 144x264px at 480px and below). Never change this for one glass.
- **One liquid in the colour of the cocktail**, not layers. The API has no colour, so `getDrinkColor(ingredients, id)` in `js/colors.js` uses two lists. First `photoColors`: colours with the ids of the drinks, chosen by eye from the photos. If the id is not there, `drinkColors`: the strongest colours are first and the first word found in any ingredient wins. All 508 drinks were compared with their photos. To fix one drink, move its id to another colour in `photoColors`. An id stands there only once.
- **Realistic liquid:** light, shadow, soft swirls, bubbles and ice are painted in the pictures `images/glass-NAME.svg` and are half transparent, so the colour behind them is visible. Gradients are allowed only there.
- `.shape-NAME .glass-liquid` in `style.css` gives the liquid its shape: `border-radius` for round parts, `clip-path` for straight ones. The picture and the class must fit together.
- **Ingredients next to the glass:** a short line, the name in bold and the measure. Only the first 5 are visible. If there are more, the button "More" shows all of them and becomes "Less". If the measure is null, show only the name.
- The code is newer than `course/simple-glass/`. On the home page call `showGlass(getIngredients(drink), drink.strGlass, drink.idDrink)` with the same HTML as in `drink.html`.

The four drink-type icons on the home page (martini, shot, coffee cup, tall glass) are SVG files in `images/`, in the same style: 1.6px mint lines, muted fills, oval rims. 130px wide on desktop, 84px on phones.

## Pages

### Shared header and footer
- Header on mint: logo, Home, Menu, "Saved drinks (3)" with a live count, "Book a table" button. "Saved drinks" links to `booking.html#saved`.
- When the page is scrolled, the header stays at the top and changes from mint to smoke with foam text and a mint button, as in `states-desktop.png` (the graded extra JS feature).
- Burger menu at 768px and below: opens a full-screen smoke panel. Links are Caprasimo at 23px in mint, listed at the top, each at least 48px high, with the "Book a table" button at the bottom. Closes with the X and after clicking a link. `js/main.js` only adds or removes the class `menu-open` on `body`, the rest is CSS. The page behind does not scroll.
- Cookie notice: smoke bar at the bottom with an "Accept" button. Hidden for good after Accept.
- Footer on smoke: one slim row, about 90px high on desktop. Logo with the small Georgian name, links, and "University project. Drinks and photos from TheCocktailDB." It wraps onto more rows on small screens. On `index.html` and `booking.html` only, add a line with the photo credit (the licence requires it): "Bar photo: Roland Barrera, CC BY-SA 4.0, resized." Link the name to `https://commons.wikimedia.org/wiki/File:Casa_Classic_Cocktail_Bar_%26_Jazz_Club_by_Roland_Barrera.jpg` and the licence to `https://creativecommons.org/licenses/by-sa/4.0`. Put the same credit in `README.md`.

### index.html
1. Hero on mint: "Tonight we're pouring a Mojito", using the real drink of the day (use "an" before a vowel). It is `tonightId` in `js/main.js`, picked by the day of the month from the 8 featured drinks, so every visitor sees the same drink on the same day. Short text, "See the recipe" button, "Browse the full menu" link, and the poured glass on the right.
2. House favourites, 8 featured drinks in two parts. First, 4 large photo cards in one row, where the 2nd and 4th sit 72px lower (32px on phones, 2 per row): Cosmopolitan, Espresso Martini, Boulevardier, Aperol Spritz. They use the same card as the menu page. Below them, the other 4 like a printed menu: round photo, name, dotted line, price, and the first ingredients.
3. "What are you in the mood for?" on smoke: four drawn glasses linking to `menu.html?category=Cocktail`, `?category=Shot`, `?category=Coffee%20%2F%20Tea` and `?type=non-alcoholic`.
4. "Save your drinks, then book your table": photo `images/bar.jpg` on the left with a smoke "Opening hours" card overlapping its bottom right corner; heading, short text and button on the right.

No invented customer reviews and no invented statistics.

### menu.html
- Title and search on mint. Below: category list on the left, 3-column grid of drinks on the right.
- Only one filter is active at a time: a category, OR non-alcoholic, OR a search. The API cannot combine them.
- Default category is Cocktail. Read `?category=` and `?type=` from the URL once on load. Clicking a filter does not change the address.
- 9 drinks per page with page number buttons, sliced in JS. Show all page numbers (up to 12) and "Next", and let them wrap onto more rows.
- If the drink of the day is in the list, its card shows a cherry "Tonight's drink" label on the photo (compare the id with `tonightId`).
- Card: square photo, heart button on the photo, name, price. Photo and name link to `drink.html?id=...`.

### drink.html
- On mint: large photo with a thin 1.5px smoke outline behind it, moved 20px right and down (10px on phones), made with `position: absolute`, "Back to the menu", name, a list with type, glass, contains alcohol (Yes/No, or "Optional" when the API says "Optional alcohol") and price, and "Save for my table". Once saved, the button says "Remove from my table".
- On foam: the poured glass on the left, "How to make it" on the right as numbered steps. Split `strInstructions` into sentences.
- "More cocktails": 4 others from the same category. The heading follows the category, for example "More shots".
- Missing or unknown id: friendly message with a link back to the menu.

### booking.html
- Form on the left. "Drinks for your table" receipt on the right (`id="saved"`): photo, name, remove button, minus / number / plus to choose 1 to 10 glasses, price of all the glasses, total, "You pay at the bar." Empty state: a short message and a link to the menu.
- Fields, all required, in this order: date, time, guests, full name, phone, email, password, repeat password, "I am 18 or older" checkbox. The password is for the visitor's bar account, so the heading "Create your bar account" stands above the two password fields.
- Times: 18:00 to 23:00, every 30 minutes, the same every day.
- On success, a ticket with the booking details and the chosen drinks replaces the form, and the title becomes "See you on Friday" (or "See you tonight"). The ticket has a smoke part, a mint part and a dashed tear line with half circles. Then `savedDrinks` is emptied.
- When the visitor comes back, show "Your last booking" from `lastBooking`: a small ticket with a mint title, the date in cherry, time, guests and email with icons, the drinks and the total.
- 10% off for visitors who booked before: a coupon with a dashed cherry border above the form. The button opens a small email form. If the email is the same as in `lastBooking`, `discount` becomes `"true"` and `showTotal` takes 10% off in the receipt, the ticket and the last booking. One discount is for one booking. It never checks a password, because we never save it.
- Added after looking at real bar websites: `images/bar.jpg` next to the title (so the photo credit is in this footer too), an "Opening hours" card under the receipt, and "Good to know" on smoke: 5 questions that open on click (class `faq-open`). Under the title, three glasses from the home page link to the menu (hidden at 768px and below).
- `menu.html` and `drink.html` end with a mint band: "Found something you like?" and "Book a table". All footers show "Open Tuesday to Sunday from 18:00."

## API: TheCocktailDB

Base URL: `https://www.thecocktaildb.com/api/json/v1/1/` (the `1` is the public test key, allowed for educational use).

| Need | Endpoint |
|---|---|
| Category list | `list.php?c=list` |
| Drinks in a category | `filter.php?c=` + `encodeURIComponent(category)` |
| Non-alcoholic | `filter.php?a=Non_Alcoholic` |
| Search by name | `search.php?s=` |
| One drink, full details | `lookup.php?i=` |

Behaviour I tested. The code must handle all of it:
- **Empty results are not an empty array.** `search.php` and `lookup.php` return `{"drinks": null}`. `lookup.php` with an id that is not a number returns an empty answer that is not JSON, so check `Number(drinkId)` before the request. `filter.php` can return `{"drinks": "no data found"}`, a string. Always check `Array.isArray(data.drinks)` (`getData` in `api.js` does it).
- **`filter.php` returns only** `idDrink`, `strDrink` and `strDrinkThumb`. Full details need `lookup.php`.
- **Lists stop at 100 drinks** with the free key.
- **Too many requests in a short time get status 429** (tested: 29 of 90 quick requests failed). A normal visitor does not reach this, but many refreshes in a row can. Then our error message with "Try again" shows.
- **Do not use the ingredient filter** (`filter.php?i=`). With the free key, Gin returned only one drink.
- **Some drink names are vulgar.** Keep a `blockedWords` list in `api.js` and remove matching drinks from every result, including similar drinks. Split the name by spaces and compare whole words, so that "Cassis" is not blocked. Checked with 523 drinks from the API: this finds all of them.
- Ingredients are in `strIngredient1` to `strIngredient15`, measures in `strMeasure1` to `strMeasure15`. Loop until the ingredient is null. A measure can be null when its ingredient is not.
- Smaller images: add `/small` (200px), `/medium` (350px) or `/large` (500px) to `strDrinkThumb`. Use `/medium` for cards.
- There are no prices. Use `getPrice(id)`: `14 + (Number(id) % 8) * 2`, shown in ₾. It always gives the same price for the same drink.

Featured drink ids: 11000 Mojito, 11007 Margarita, 11005 Dry Martini, 11008 Manhattan, 17196 Cosmopolitan, 17212 Espresso Martini, 178325 Aperol Spritz, 17251 Boulevardier. First create the 8 empty boxes in order, then one fetch for each box fills it.

Every request: `getData(path)` or `getDrinks(path)` with `.then` and `.catch`, check `response.ok`, and show a loading state, an error message with a "Try again" button, and an empty state. Put API text on the page with `textContent`, not `innerHTML`. On mint areas, error text is smoke, not cherry. Real ingredients, steps and drink order may differ from the pictures: always show what the API returns.

## localStorage

| Key | Value |
|---|---|
| `cookiesAccepted` | `"true"` after the visitor clicks Accept |
| `savedDrinks` | JSON array of `{ id, name, thumb, count }`. Old ones have no `count`, so use `getCount(item)`. The number in the header counts different drinks, not glasses |
| `lastBooking` | Booking details. **Never store the password** |
| `discount` | `"true"` after the right email in the coupon, `"false"` again after the booking |

## Validation rules

Validate on blur and on submit. Show the message under the field, add an error class to the field, focus the first wrong field. Add `novalidate` to the form so our own messages show.

| Field | Rule |
|---|---|
| Name | `/^[A-Za-zა-ჰ\s'-]{2,40}$/` |
| Email | `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` |
| Phone | Remove spaces, then `/^(\+995)?5\d{8}$/` |
| Password | Four small checks: `length` at least 8, `/[a-z]/`, `/[A-Z]/`, `/[0-9]/` |
| Confirm password | Same as password |
| Date | From today to 14 days ahead (compare local dates, not UTC). Not a Monday: "We're closed on Mondays" |
| Time | Chosen from the select. If the date is today, the time must not have passed |
| Guests | 1, 2, 3, 4, 5 or "5+" |
| 18+ | Checked |

Both password fields have a show/hide button with `type="button"`. A click on one of them changes both fields.

## Responsive

| Width | Layout |
|---|---|
| above 1440px | Same as 1440px, the `.container` stays 1264px wide and centered |
| above 1024px | Full design, menu grid 3 columns with the category list on the left |
| 1024px and below | Smaller gaps in the header and pages, menu grid 2 columns with the category list |
| 768px and below | As in the tablet pictures: burger menu, two-column sections stack, categories become one row that scrolls sideways, receipt goes below the form |
| 480px and below | As in the phone pictures: menu grid 2 columns, form 1 column, price under the drink name |
| 320px | Nothing overflows, buttons at least 44px high |

## Build phases

Do one phase at a time. At the end of each: say what to check in the browser, explain the new code in simple words, update `presentation-notes.md`, then stop and wait for me.

**Git:** never commit automatically. After a phase, wait until I check it and say it is OK, then commit and push. Do not add a "Co-Authored-By: Claude" line to commits in this project.

1. **Base.** Folders, `.gitignore` with `design/` and `course/`, four HTML pages with shared header and footer, fonts, base styles, burger menu, header change on scroll, cookie notice.
2. **API and menu.** `js/api.js`, then `menu.html` with loading, error and empty states, filters, search, pagination, saving drinks. First confirm that one request works from the page in the browser.
3. **Drink page.** The poured glass, details, steps, save button, more cocktails, bad id message.
4. **Home page.** All sections, drink of the day, featured drinks.
5. **Booking.** Form, validation, show/hide password, saved drinks list, confirmation.
6. **Responsive and polish.** Every page at 1440, 1024, 800, 768, 480 and 320px. Compare with `design/`. Keyboard navigation, alt texts, focus styles.
7. **Final check.** Go through the points checklist row by row and prove each one with a file and line. Then write `README.md` (what it is, features, API, how to run it, live link).
