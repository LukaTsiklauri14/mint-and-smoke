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
| 4 | Custom fonts | 2 | Google Fonts: Caprasimo + Albert Sans + Noto Serif Georgian |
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
images/bar.jpg      Already in the folder. All drink photos come from the API
design/             Pictures of the finished design, for reference only (in .gitignore)
```

Load scripts with `defer` in this order: `api.js`, `main.js`, then the page script. No ES modules. Header and footer HTML are repeated in each page on purpose.

## Design

This is our own design. Match the pictures in `design/` closely: layout, spacing, colours, type sizes and wording. Open the matching picture before building each page.

| Page | Desktop (1440px) | Tablet (768px) | Phone (390px) |
|---|---|---|---|
| `index.html` | `home-desktop.png` | `home-tablet.png` | `home-phone.png` |
| `menu.html` | `menu-desktop.png` | `menu-tablet.png` | `menu-phone.png` |
| `drink.html` | `drink-desktop.png` | `drink-tablet.png` | `drink-phone.png` |
| `booking.html` | `booking-desktop.png` | `booking-tablet.png` | `booking-phone.png` |

Shared states: `burger-open-phone.png`, `cookie-notice-phone.png`, and `states-desktop.png` (header after scrolling, hover and focus effects).

The idea: mint and smoke. Pale mint areas, dark smoke areas, one cherry red for actions, and heavy rounded headings like a 1970s cocktail menu. The one special thing is **the poured glass**, drawn from the drink's real ingredients. Keep everything around it simple. Do not add gradients, shadows, or scroll animations.

### Colours

```css
--mint:   #bfe6d0;  /* header, hero, page title areas, booking receipt */
--foam:   #f7fbf8;  /* main background, text on dark */
--smoke:  #2b2a33;  /* text, dark sections, footer, borders */
--cherry: #b0183c;  /* main buttons, saved hearts, errors, active nav line */
--muted:  #5a5966;  /* secondary text on foam */
```

Error text goes on foam or white, never on mint.

### Type

- **Caprasimo** (400): logo, `h1`, `h2`. Never for small text.
- **Albert Sans** (400 to 800): everything else. Body is 18px with line-height 1.55.
- **Noto Serif Georgian** (800): only the small Georgian name in the footer, "პიტნა და კვამლი", 17px, with `lang="ka"`.
- `h1`: `clamp(50px, 7.4vw, 106px)`, line-height 0.98. At 320px about 40px, and very long words may break, so names like "Boulevardier" fit. `h2`: `clamp(32px, 3.4vw, 46px)`, or up to 58px on the home page.
- Sentence case everywhere. No all-caps labels.

### Details

- Side padding: `clamp(20px, 6vw, 88px)`, in the variable `--side`.
- **Maximum content width: 1264px, centered**, on every page, including header, page titles and footer. Background colours still fill the whole window. Above 1440px, `css/responsive.css` changes `--side` to `calc((100% - 1264px) / 2)`. So every full-width section (also new ones) must use `var(--side)` as its left and right padding, and nothing else needs a `max-width`. 1440px and below does not change.
- Radius: 6px on buttons, fields and square photos. Circles only for small drink photos and heart buttons.
- Main button: cherry with white text. Header button: smoke with foam text. Secondary action: bold underlined text link.
- Fields: 52px high, 2px smoke border, bold label above. An error turns the border cherry and adds a message below.
- Booking receipt: mint panel with a zigzag bottom edge made with a CSS `mask` and `conic-gradient`.
- Icons are inline SVG with `aria-hidden="true"`. Icon-only buttons have an `aria-label`.

### Hover effects (graded)

All with a transition of about 0.2s, turned off under `prefers-reduced-motion`:
- Buttons get darker (cherry becomes `#8a102d`). Nav links get the cherry underline (mint when the header is smoke, as in `states-desktop.png`).
- Drink cards: the photo scales to 1.04 inside its frame and the name turns cherry.
- Category tiles on the home page: the liquid in the glass rises a little.
- Heart button: the outline turns cherry.
- Keyboard focus: 3px outline that is clearly visible on every background.

### The poured glass

Used on the home page (drink of the day) and on `drink.html`. The style is a fine-line drawing like an illustration in a classic cocktail book: thin lines, muted colours, real proportions. No thick outlines, no bright flat colours, no cartoon details.

- One layer per ingredient, all the same height (the heights are not exact amounts). First ingredient at the bottom, last at the top.
- At most 6 layers. If a drink has more, show the first 6 in the glass and list the others below it as "Also: salt, ice".
- Each layer has a thin 1px line with a small dot, leading to the ingredient name in bold and its measure below. If the measure is null, show only the name.
- **Never stretch it.** Everything is sized from one CSS variable, `--s`: 1 on desktop, 0.8 at 768px and below, 0.6 at 480px and below.

Put this in `js/main.js` and use it as it is. It is tested and matches the pictures. `colors` has one colour per ingredient, in the API's order:

```js
// Draws a tall glass with one layer per ingredient. First ingredient = bottom layer.
function glassSVG(colors) {
  const L = 76;                                       // height of one layer
  const rim = 60, start = 104;                        // y of the rim and of the drink's surface
  const end = start + colors.length * L;              // y where the drink ends
  const foot = end + 26;                              // y where the thick glass base ends
  const half = y => 92 - 16 * (y - rim) / (foot - rim); // the glass is a little narrower at the bottom
  const left = y => 110 - half(y), right = y => 110 + half(y);
  const curve = half => `A${half} ${half * 0.12} 0 0`;   // the round edge, seen slightly from above

  const layers = [...colors].reverse().map((color, i) => {
    const y1 = start + i * L, y2 = y1 + L;
    return `<path d="M${left(y1)} ${y1} ${curve(half(y1))} 0 ${right(y1)} ${y1} L${right(y2)} ${y2} ${curve(half(y2))} 1 ${left(y2)} ${y2} Z" fill="${color}"/>`;
  }).join('');
  const oval = (y, extra = '') => `<ellipse cx="110" cy="${y}" rx="${half(y)}" ry="${half(y) * 0.12}" ${extra}/>`;
  const cube = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})"><path d="M0 -26 L24 -14 L24 14 L0 27 L-24 14 L-24 -14 Z" fill="#ffffff" fill-opacity=".34"/><path d="M0 -26 L24 -14 L24 14 L0 27 L-24 14 L-24 -14 Z M-24 -14 L0 -2 L24 -14 M0 -2 V27"/></g>`;

  return `<svg aria-hidden="true" viewBox="0 0 220 ${foot + 14}" style="display: block; width: 100%; height: auto">
<path d="M${left(rim)} ${rim} L${left(foot)} ${foot} ${curve(half(foot))} 0 ${right(foot)} ${foot} L${right(rim)} ${rim} Z" fill="#ffffff" fill-opacity=".35"/>
${layers}
${oval(start, `fill="${colors[colors.length - 1]}"`)}${oval(start, 'fill="#ffffff" fill-opacity=".4"')}
<g fill="none" stroke="#2b2a33" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">
<g stroke-opacity=".55" stroke-width="1">${cube(84, start + 16, -12)}${cube(136, start + 24, 14)}</g>
<path d="M150 ${start + 2} L176 6 M154 ${start + 2} L180 7 M176 6 Q179 2 180 7"/>
${oval(rim)}
<path d="M${left(rim)} ${rim} L${left(foot)} ${foot} ${curve(half(foot))} 0 ${right(foot)} ${foot} L${right(rim)} ${rim}"/>
<path d="M${left(end)} ${end} ${curve(half(end))} 0 ${right(end)} ${end}"/>
${oval(start, 'stroke-opacity=".5"')}
<path d="M30 ${start + 30} L${30 + 9 * colors.length / 5} ${end - 40}" stroke="#ffffff" stroke-width="3" stroke-opacity=".7"/>
</g></svg>`;
}
```

The SVG goes in a box with `width: calc(220px * var(--s))`. The label list next to it has the labels in reverse order (last ingredient first) and these sizes, so each label lines up with its layer:

```css
.pour        { --s: 1; display: flex; align-items: flex-start; }
.pour-glass  { flex: none; width: calc(220px * var(--s)); }
.pour-labels { margin: calc(104px * var(--s)) 0 0 calc(-50px * var(--s)); padding: 0; list-style: none; position: relative; flex: 1; min-width: 0; }
.pour-labels li { height: calc(76px * var(--s)); display: flex; align-items: center; gap: 14px; line-height: 1.15; }
.pour-line   { flex: none; width: calc(84px * var(--s)); height: 1px; background: var(--smoke); }
```

Colours come from an `INGREDIENT_COLORS` list matched by keyword, with 5 muted fallback colours used in turn. Start with: soda and water `#dfeae8`, mint `#86aa94`, sugar `#f0ede3`, lime `#c3cb93`, lemon `#dcc27f`, rum and whiskey `#cda873`, orange `#d39a5f`, cranberry, grenadine and Campari `#a65a4e`, coffee `#6d5043`, cream and milk `#ece6d6`, vodka and gin `#d5e2e0`. Two neighbouring layers must never have the same colour.

The four drink-type icons on the home page (martini, shot, coffee cup, tall glass) use the same style: 1.6px mint lines, muted fills, oval rims. 130px wide on desktop, 84px on phones.

## Pages

### Shared header and footer
- Header on mint: logo, Home, Menu, "Saved drinks (3)" with a live count, "Book a table" button. "Saved drinks" links to `booking.html#saved`.
- When the page is scrolled, the header stays at the top and changes from mint to smoke with foam text and a mint button, as in `states-desktop.png` (the graded extra JS feature).
- Burger menu at 768px and below: opens a full-screen smoke panel. Links are Caprasimo at 23px in mint, listed at the top, each at least 48px high, with the "Book a table" button at the bottom. Closes with the X, with Escape and after clicking a link. The button uses `aria-expanded`, and the page behind does not scroll.
- Cookie notice: smoke bar at the bottom with an "Accept" button. Hidden for good after Accept.
- Footer on smoke: one slim row, about 90px high on desktop. Logo with the small Georgian name, links, and "University project. Drinks and photos from TheCocktailDB." It wraps onto more rows on small screens. On `index.html` only, add a second line with the photo credit (the licence requires it): "Bar photo: Roland Barrera, CC BY-SA 4.0, resized." Link the name to `https://commons.wikimedia.org/wiki/File:Casa_Classic_Cocktail_Bar_%26_Jazz_Club_by_Roland_Barrera.jpg` and the licence to `https://creativecommons.org/licenses/by-sa/4.0`. Put the same credit in `README.md`.

### index.html
1. Hero on mint: "Tonight we're pouring a Mojito", using the real drink of the day (use "an" before a vowel). It is picked by date from the 8 featured drinks, so every visitor sees the same drink on the same day. Short text, "See the recipe" button, "Browse the full menu" link, and the poured glass on the right.
2. House favourites, 8 featured drinks in two parts. First, 4 large photo cards in one row, where the 2nd and 4th sit 72px lower (32px on phones, 2 per row): Cosmopolitan, Espresso Martini, Boulevardier, Aperol Spritz. They use the same card as the menu page. Below them, the other 4 like a printed menu: round photo, name, dotted line, price, and the first ingredients.
3. "What are you in the mood for?" on smoke: four drawn glasses linking to `menu.html?category=Cocktail`, `?category=Shot`, `?category=Coffee%20%2F%20Tea` and `?type=non-alcoholic`.
4. "Save your drinks, then book your table": photo `images/bar.jpg` on the left with a smoke "Opening hours" card overlapping its bottom right corner; heading, short text and button on the right.

No invented customer reviews and no invented statistics.

### menu.html
- Title and search on mint. Below: category list on the left, 3-column grid of drinks on the right.
- Only one filter is active at a time: a category, OR non-alcoholic, OR a search. The API cannot combine them.
- Default category is Cocktail. Read `?category=` and `?type=` from the URL on load.
- 9 drinks per page with page number buttons, sliced in JS. Show all page numbers (up to 12) and "Next", and let them wrap onto more rows.
- If the drink of the day is in the list, its card shows a cherry "Tonight's drink" label on the photo (compare the id with `drinkOfTheDay` in localStorage).
- Card: square photo, heart button on the photo, name, price. Photo and name link to `drink.html?id=...`.

### drink.html
- On mint: large photo with a thin 1.5px smoke outline behind it, moved 20px right and down (10px on phones), "Back to the menu", name, a list with type, glass, contains alcohol (Yes/No, or "Optional" when the API says "Optional alcohol") and price, and "Save for my table". Once saved, the button says "Remove from my table".
- On foam: the poured glass on the left, "How to make it" on the right as numbered steps. Split `strInstructions` into sentences.
- "More cocktails": 4 others from the same category. The heading follows the category, for example "More shots".
- Missing or unknown id: friendly message with a link back to the menu.

### booking.html
- Form on the left. "Drinks for your table" receipt on the right (`id="saved"`): photo, name, price, remove button, total, "You pay at the bar." Empty state: a short message and a link to the menu.
- Fields, all required, in this order: date, time, guests, full name, phone, email, password, repeat password, "I am 18 or older" checkbox. The password is for the visitor's bar account.
- Times: 18:00 to 23:00, every 30 minutes, the same every day.
- On success, a confirmation with the booking details and the chosen drinks replaces the form. Then `savedDrinks` is emptied.
- When the visitor comes back, show "Your last booking" from `lastBooking`.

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
- **Empty results are not an empty array.** `search.php` and `lookup.php` return `{"drinks": null}`. `filter.php` can return `{"drinks": "no data found"}`, a string. Always check `Array.isArray(data.drinks)`.
- **`filter.php` returns only** `idDrink`, `strDrink` and `strDrinkThumb`. Full details need `lookup.php`.
- **Lists stop at 100 drinks** with the free key.
- **Do not use the ingredient filter** (`filter.php?i=`). With the free key, Gin returned only one drink.
- **Some drink names are vulgar.** Keep a `BLOCKED_WORDS` list in `api.js` and remove matching drinks from every result, including similar drinks. Match whole words so that "Cassis" is not blocked.
- Ingredients are in `strIngredient1` to `strIngredient15`, measures in `strMeasure1` to `strMeasure15`. Loop until the ingredient is null. A measure can be null when its ingredient is not.
- Smaller images: add `/small` (200px), `/medium` (350px) or `/large` (500px) to `strDrinkThumb`. Use `/medium` for cards.
- There are no prices. Use `getPrice(id)`: `14 + (Number(id) % 8) * 2`, shown in ₾. It always gives the same price for the same drink.

Featured drink ids: 11000 Mojito, 11007 Margarita, 11005 Dry Martini, 11008 Manhattan, 17196 Cosmopolitan, 17212 Espresso Martini, 178325 Aperol Spritz, 17251 Boulevardier. Load them with `Promise.all`.

Every request: `async/await`, `try/catch`, check `response.ok`, and show a loading state, an error message with a "Try again" button, and an empty state. Put API text on the page with `textContent`, not `innerHTML`. On mint areas, error text is smoke, not cherry. Real ingredients, steps and drink order may differ from the pictures: always show what the API returns.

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
| Date | Today or later (compare local dates, not UTC). Not a Monday: "We're closed on Mondays" |
| Time | Chosen from the select. If the date is today, the time must not have passed |
| Guests | 1 to 10 |
| 18+ | Checked |

Both password fields have a show/hide button with `type="button"`.

## Responsive

| Width | Layout |
|---|---|
| above 1440px | Same as 1440px, but the content stays 1264px wide and centered |
| above 1024px | Full design, menu grid 3 columns with the category list on the left |
| 1024px and below | Smaller gaps in the header and pages, menu grid 2 columns with the category list |
| 768px and below | As in the tablet pictures: burger menu, two-column sections stack, categories become one row that scrolls sideways, receipt goes below the form |
| 480px and below | As in the phone pictures: menu grid 2 columns, form 1 column, price under the drink name |
| 320px | Nothing overflows, buttons at least 44px high |

## Build phases

Do one phase at a time. At the end of each: say what to check in the browser, explain the new code in simple words, then stop and wait for me.

**Git:** never commit automatically. After a phase, wait until I check it and say it is OK, then commit and push. Do not add a "Co-Authored-By: Claude" line to commits in this project.

1. **Base.** Folders, `.gitignore` with `design/`, four HTML pages with shared header and footer, fonts, CSS variables, burger menu, header change on scroll, cookie notice.
2. **API and menu.** `js/api.js`, then `menu.html` with loading, error and empty states, filters, search, pagination, saving drinks. First confirm that one request works from the page in the browser.
3. **Drink page.** The poured glass, details, steps, save button, more cocktails, bad id message.
4. **Home page.** All sections, drink of the day, featured drinks.
5. **Booking.** Form, validation, show/hide password, saved drinks list, confirmation.
6. **Responsive and polish.** Every page at 1440, 1024, 800, 768, 480 and 320px. Compare with `design/`. Keyboard navigation, alt texts, focus styles.
7. **Final check.** Go through the points checklist row by row and prove each one with a file and line. Then write `README.md` (what it is, features, API, how to run it, live link).
