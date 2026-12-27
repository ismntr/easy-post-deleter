# Contributing to Easy Tweet Deleter

Thank you for your interest in contributing! This project aims to stay lightweight, reliable, and privacy-first.

## Ways to Contribute

- **Report bugs:** Especially DOM selector changes when X updates its web interface.
- **Add language labels:** Expand `DELETE_LABELS` or `MORE_LABELS` in `content.js` for additional X interface languages.
- **Improve reliability & UX:** Keep changes minimal, vanilla JavaScript/CSS, and dependency-free.

## Local Setup

1. Fork the repository and clone it locally.
2. Open `chrome://extensions` and enable **Developer mode**.
3. Click **Load unpacked** and select your local repository folder.
4. After making edits, click the **Reload** icon on the extension card and refresh your `x.com` tab.

## Adding a New Language (i18n)

Easy Tweet Deleter uses plain-text SAPUI5/Fiori-style `.properties` files (`key=value`), so adding a new language requires **no JavaScript changes**:

1. Copy `i18n/i18n.properties` to `i18n/i18n_<code>.properties` (for example, `i18n/i18n_it.properties` for Italian).
2. Translate the values on the right side of `=` while keeping the keys and placeholders (`{0}`, `{1}`, `{2}`) unchanged.
3. Add one entry to `i18n/languages.json`:
   ```json
   { "code": "it", "name": "Italiano", "file": "i18n_it.properties" }
   ```
   For right-to-left languages, add `"rtl": true`.

## Submitting a Pull Request

1. Create a focused branch (e.g., `fix/status-selector` or `feat/add-locale`).
2. Keep commits concise and descriptive.
3. Verify syntax before opening a PR:
   ```bash
   node --check background.js && node --check content.js
   ```
4. Test your changes on both the home/profile timeline and an individual post detail page (`/status/<id>`).
5. Open a pull request describing what changed and how you tested it.
