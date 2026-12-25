# Messmate — Bachelor Mess Manager

A shared-household meal and market-expense tracker for transparent monthly settlement in Bangladeshi taka.

**[Open live demo](https://mek-khondakar.github.io/bachelor-mess-manager/)** · [GitHub profile](https://github.com/mek-khondakar)

## Desktop preview

![Desktop preview of Messmate — Bachelor Mess Manager](docs/desktop-preview.jpg)

Captured from the live GitHub Pages deployment in a 1348 × 926 desktop browser.

## Features

- Month selector and member management
- Per-member daily meal entries with half-unit support
- Food expense ledger with payer and amount
- Weighted meal shares, net balances and paisa-accurate largest-remainder allocation
- CSV export with monthly details and local persistence

## Technology

HTML5, CSS3, JavaScript (ES modules), LocalStorage. No external UI frameworks or services are needed.

## Run locally

1. Clone this repository or download the source.
2. From the repository folder, run a static server:

   ```sh
   python3 -m http.server 8000
   ```

3. Open `http://localhost:8000` in a browser.

## Testing

Run:

```sh
node --test
```

Allocation preserves every paisa, net balances reconcile, empty meal cases and numeric inputs validated.

## Structure

- `index.html` — responsive application layout.
- `style.css` — styling, responsive breakpoints and states.
- `app.js` — interaction and rendering.
- `utils.js` — shared helpers.
- `logic.js` — pure domain logic functions and calculations.
- `logic.test.js` — automated Node.js unit tests.
- `package.json` — dependency-free Node test command.

## Notes and limitations

Sample entries are fictional. The calculator handles food/meal expenses only; rent and utilities are not included. It is a browser-local educational tool rather than a shared or authenticated financial service.

## Project context

A learning-oriented portfolio project created with AI-assisted development for the repository owner's study and practice. The source is available for review, learning and further improvement.
