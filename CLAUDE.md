# Mint & Smoke: cocktail bar website

University final project (web development, HTML/CSS/JS). A 4-page website for a fictional cocktail bar in Tbilisi. The drinks menu comes live from TheCocktailDB. The site language is English.

I have to present this project in person and explain every part of it. Write simple, readable code that a student can explain. Prefer the obvious solution over the clever one.

## Hard rules (from the assignment)

- Plain HTML5, CSS and vanilla JavaScript only. No build step, no npm packages, no frameworks.
- **No jQuery. No Bootstrap** (neither CSS nor JS).
- Semantic HTML5 tags: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `form`, `label`. One `h1` per page.
- Must work from 1440px down to 320px with no horizontal scrolling.
- Everything must work on GitHub Pages: use relative paths (`css/style.css`, never `/css/style.css`) and lowercase file names.

## Points checklist (40 total)

| # | Requirement | Points | Where it lives |
|---|---|---|---|
| 1 | Transitions and hover effects | 2 | Buttons, nav links, drink cards |
| 2 | Responsive at 1024, 768, 480 and 320px | 5 | `css/responsive.css` |
| 3 | GitHub repo + live GitHub Pages link | 2 | README has both links |
| 4 | Custom fonts | 2 | Google Fonts: Great Vibes + Inter |
| 5 | Form + JS validation, all fields required, show/hide password, regex | 5 | `booking.html`, `js/booking.js` |
| 6 | Burger menu | 5 | `js/main.js` |
| 7 | Data from a server with fetch / async-await | 5 | `js/api.js` and page scripts |
| 8 | One extra JS feature | 4 | Header background changes on scroll (`js/main.js`) |
| 9 | localStorage: cookie notice disappears after Accept | 5 | `js/main.js` (saved drinks also use it) |
| 10 | Minimum number of pages (3-4) | 5 | 4 HTML pages |

## File structure

```
index.html          Home
menu.html           All drinks, with filters, search and pagination
drink.html          One drink, opened as drink.html?id=11000
booking.html        Booking form + the visitor's saved drinks
css/style.css       Variables, base styles, components, page sections
css/responsive.css  Media queries only
js/api.js           Every request to TheCocktailDB
js/main.js          Shared: burger, header scroll, cookie notice, saved drinks helpers
js/home.js  js/menu.js  js/drink.js  js/booking.js
images/             Photos I downloaded (hero.jpg, banner.jpg, about-1.jpg, about-2.jpg, about-3.jpg)
design/             Figma screenshots for reference only (in .gitignore)
```

Load scripts with `defer` in this order: `api.js`, `main.js`, then the page script. No ES modules. Header and footer HTML are repeated in each page on purpose.

## Design

The reference is the "Elite - Food Restaurant & Coffee" Figma template, dark version. Look at the matching PNG in `design/` before building each page. Copy the layout, spacing and mood. Use our own bar name, texts and photos, not the template's.

| Our page | Figma frame | File in `design/` |
|---|---|---|
| `index.html` | 1. Restaurant | `01-home.png` |
| `menu.html` | 5. Shop list | `05-shop-list.png` |
| `drink.html` | 6. Shop Details | `06-shop-details.png` |
| `booking.html` | 12. Checkout page + 15. Sign up page | `12-checkout.png`, `15-signup.png` |

### Colours
Sampled from small screenshots. If the full-size PNGs show slightly different values, use those.

```css
--orange: #ff9f0d;   /* accent: buttons, prices, active links */
--black:  #0d0d0d;   /* home background, header, footer */
--navy:   #0c121c;   /* background of the inner page banner */
--white:  #ffffff;   /* background of inner page content */
--text:   #333333;   /* text on white */
--muted:  #828282;   /* secondary text on white */
--grey:   #4f4f4f;   /* bottom bar of inner pages */
```

Small orange text on white is hard to read, so make it bold or use it at 16px and above. Text on orange buttons is `--black`.

### Style details
- Small orange script line (Great Vibes) above each section heading.
- Headings: Inter bold. On the dark home page the first two letters of a heading are orange (use a `span`).
- Inner pages: dark header, then a dark photo banner with the page title and breadcrumb, then white content, then the black footer.
- Home page primary buttons are orange pills. Inner page buttons are orange rectangles with small corners.
- Drink photos are square and use `object-fit: cover`.
- Hover: card photo zooms slightly, card title turns orange, buttons invert, nav links get an underline. About 0.3s transition. Respect `prefers-reduced-motion`.

## Pages

### index.html (dark)
1. Header: logo, nav (Home, Menu, Booking), saved drinks counter, burger on small screens.
2. Hero: script line, heading, short text, "See the menu" button on the left; round cocktail photo on the right with a thin circle line around it.
3. About: text with three check-mark points on the left, three-photo collage on the right.
4. Categories: 4 image tiles (Cocktail, Shot, Coffee / Tea, Non-alcoholic) linking to `menu.html?category=...` or `menu.html?type=non-alcoholic`.
5. Drink of the day: wide banner filled from the API.
6. From our menu: 8 featured drinks as small rows (thumbnail, name, price) in two columns.
7. Why us: 4 icons with short labels. No invented statistics and no invented customer reviews.
8. Footer: "Book a table" call to action, about text, links, opening hours, bottom bar.

### menu.html (white)
- Grid of drink cards on the left, sidebar on the right (search box + category list), like the Shop list frame.
- Only one filter is active at a time: a category, OR non-alcoholic, OR a search. The API cannot combine them.
- Default category is Cocktail. Read `?category=` and `?type=` from the URL on load.
- 9 cards per page with page number buttons, sliced in JS.
- Card: photo, name, price, heart button to save. Photo and name link to `drink.html?id=...`.

### drink.html (white)
- Large photo left. Right: category label, name, glass, alcoholic or not, price, "Save for my table" button.
- Below: ingredients with measures, then the instructions.
- "Similar drinks": 4 others from the same category.
- Missing or unknown id: friendly message with a link back to the menu.

### booking.html (white)
- Form on the left, "Drinks for your table" on the right (saved drinks with thumbnail, name, price, remove button, total). Empty state links to the menu.
- Fields, all required: full name, email, phone, date, time, guests, password, confirm password, "I am 18 or older" checkbox. The password is for the visitor's bar account.
- On success, show a confirmation message with the booking details.

## API: TheCocktailDB

Base URL: `https://www.thecocktaildb.com/api/json/v1/1/` (the `1` is the public test key, allowed for educational use).

| Need | Endpoint |
|---|---|
| Category list | `list.php?c=list` |
| Drinks in a category | `filter.php?c=` + `encodeURIComponent(category)` |
| Non-alcoholic | `filter.php?a=Non_Alcoholic` |
| Search by name | `search.php?s=` |
| One drink, full details | `lookup.php?i=` |
| Random drink | `random.php` |

Behaviour I tested. The code must handle all of it:
- **Empty results are not an empty array.** `search.php` and `lookup.php` return `{"drinks": null}`. `filter.php` can return `{"drinks": "no data found"}`, a string. Always check `Array.isArray(data.drinks)`.
- **`filter.php` returns only** `idDrink`, `strDrink` and `strDrinkThumb`. Full details need `lookup.php`.
- **Lists stop at 100 drinks** with the free key.
- **Do not use the ingredient filter** (`filter.php?i=`). With the free key, Gin returned only one drink.
- **Some drink names are vulgar.** Keep a `BLOCKED_WORDS` list in `api.js` and remove matching drinks from every result, including random and similar drinks. Match whole words so that "Cassis" is not blocked.
- Ingredients are in `strIngredient1` to `strIngredient15`, measures in `strMeasure1` to `strMeasure15`. Loop until the ingredient is null. A measure can be null when its ingredient is not.
- Smaller images: add `/small` (200px), `/medium` (350px) or `/large` (500px) to `strDrinkThumb`. Use `/medium` for cards.
- There are no prices. Use `getPrice(id)`: `14 + (Number(id) % 8) * 2`, shown in ₾. It always gives the same price for the same drink.

Featured drink ids: 11000 Mojito, 11007 Margarita, 11005 Dry Martini, 11008 Manhattan, 17196 Cosmopolitan, 17212 Espresso Martini, 178325 Aperol Spritz, 17180 Aviation. Load them with `Promise.all`.

Every request: `async/await`, `try/catch`, check `response.ok`, and show a loading state, an error message with a "Try again" button, and an empty state. Put API text on the page with `textContent`, not `innerHTML`.

## localStorage

| Key | Value |
|---|---|
| `cookiesAccepted` | `"true"` after the visitor clicks Accept |
| `savedDrinks` | JSON array of `{ id, name, thumb }` |
| `drinkOfTheDay` | `{ date, drink }`. Reuse it while the date is today, so the drink really stays the same all day |
| `lastBooking` | Booking details. **Never store the password** |

## Validation rules

Validate on blur and on submit. Show the message under the field, set `aria-invalid`, focus the first wrong field. Add `novalidate` to the form so our own messages show.

| Field | Rule |
|---|---|
| Name | `/^[A-Za-zა-ჰ\s'-]{2,40}$/` |
| Email | `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` |
| Phone | Remove spaces, then `/^(\+995)?5\d{8}$/` |
| Password | `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/` |
| Confirm password | Same as password |
| Date | Today or later (compare local dates, not UTC) |
| Time | Chosen from the select |
| Guests | 1 to 10 |
| 18+ | Checked |

Both password fields have a show/hide button with `type="button"`.

## Responsive

| Width | Layout |
|---|---|
| above 1024px | Full design, menu grid 3 columns + sidebar |
| 1024px and below | Narrower gaps, menu grid 2 columns + sidebar |
| 768px and below | Burger menu, sections stack, sidebar moves above the grid, booking summary goes below the form |
| 480px and below | Menu grid 1 column, smaller headings |
| 320px | Nothing overflows, buttons at least 44px high |

## Build phases

Do one phase at a time. At the end of each: say what to check in the browser, explain the new code in simple words, then stop and wait for me.

1. **Base.** Folders, `.gitignore` with `design/`, four HTML pages with shared header and footer, fonts, CSS variables, burger menu, header change on scroll, cookie notice.
2. **API and menu.** `js/api.js`, then `menu.html` with loading, error and empty states, filters, search, pagination, saving drinks. First confirm that one request works from the page in the browser.
3. **Drink page.** Details, ingredients loop, save button, similar drinks, bad id message.
4. **Home page.** All sections, drink of the day, featured drinks.
5. **Booking.** Form, validation, show/hide password, saved drinks list, confirmation.
6. **Responsive and polish.** Every page at 1440, 1024, 768, 480 and 320px. Compare with `design/`. Keyboard navigation, alt texts, focus styles.
7. **Final check.** Go through the points checklist row by row and prove each one with a file and line. Then write `README.md` (what it is, features, API, how to run it, live link).
