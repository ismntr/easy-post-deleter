# Developer Guide — Easy Post Deleter

Technical documentation for contributors and developers. For end-user installation and usage, see [README.md](README.md).

## Project Structure

```text
easy-post-deleter/
├── docs/
│   ├── .nojekyll          # Disables Jekyll on GitHub Pages
│   └── index.html         # Single-file self-contained landing page + live demo
├── i18n/
│   ├── languages.json     # Language registry (code, native name, file, rtl)
│   ├── i18n.properties    # Base English fallback bundle
│   └── i18n_*.properties  # Localized bundles (tr, es, fr, de, pt, ru, ar, ja, zh)
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── PULL_REQUEST_TEMPLATE.md
├── background.js          # MV3 service worker (default storage initialization)
├── content.js             # Content script (controls, protection, bulk queue)
├── i18n.js                # Plain-text .properties parser & loader (window.ETDi18n)
├── manifest.json          # Chrome Manifest V3 configuration
├── popup.html             # Toolbar popup dashboard UI (CSP-safe)
├── popup.css              # Popup light theme, charts & animations
├── popup.js               # Popup stats, protected table, JSON import/export, settings
├── styles.css             # Injected panel, inline controls & Boost-pill styles
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── DEVELOPMENT.md
├── DISCLAIMER.md
├── LICENSE
├── PRIVACY.md
└── README.md
```

## Architecture

- **Manifest V3**, zero build step, zero external dependencies, zero network requests.
- **`background.js`**: Initializes default keys in `chrome.storage.local` on `chrome.runtime.onInstalled`.
- **`i18n.js`**: Loads `i18n/languages.json` and `i18n/*.properties` via `chrome.runtime.getURL(...)` (`web_accessible_resources`), parses SAPUI5/Fiori-style `key=value` entries with `{0}` positional placeholders, detects browser/page language when set to `auto`, and falls back to `i18n.properties` for any missing key.
- **`content.js`**:
  - Multi-strategy DOM detection: classic `data-testid="tweet"` / `caret`, semantic `<article>`, and a non-`<article>` fallback climbing from status/time anchors to the nearest container with exactly 1 menu trigger.
  - **Boost replacement (React-safe):** hides X's `Boost`/`Promote` button via `.etd-replaced-boost` CSS instead of removing the React node, inserting a matching pill-shaped `.etd-boost-del-pill` right before it.
  - **Detail-page mode:** on `/status/<id>` pages, hides the bulk-selection checkbox (`.etd-inline-select`) so only Lock + Delete remain visible.
  - **Loop-free `MutationObserver`:** ignores mutations inside `#etd-panel`, `.etd-card-actions`, and `.etd-boost-del-pill`; only writes icons/titles when they actually change (`setBtnIcon`, `setBtnTitle`); stops `pointerdown`/`mousedown` propagation so card click handlers don't swallow button presses.
- **`popup.*`**: Toolbar dashboard with animated KPI counters, 7-day bar chart, SVG donut chart, searchable Protected Posts table (URL, snippet, saved date, manual add, JSON export/import, 2-click Clear All), and pacing/language settings.
- **`docs/index.html`**: Atomic single-file GitHub Pages bundle (CSS and JS inlined) to eliminate browser/CDN cache mismatches.

## Local Storage Schema (`chrome.storage.local`)

| Key | Type | Purpose |
| --- | --- | --- |
| `etdVisible` | `boolean` | Floating panel visibility on X (`true` by default). |
| `etdProtectedIds` | `string[]` | Post IDs marked as protected (never delete). |
| `etdProtectedMeta` | `Record<string, { id, url, snippet, savedAt }>` | Preview metadata shown in the popup table. |
| `etdSelectedIds` | `string[]` | Post IDs queued for bulk deletion. |
| `etdBulkJob` | `object \| null` | Active bulk-delete queue & progress (removed on finish/stop). |
| `etdStats` | `{ totalDeleted, dailyDeleted, recentHistory, lastDeletedAt }` | Local counters (30-day rolling daily map, last 30 items). |
| `etdSettings` | `{ minDelaySec, maxDelaySec, cooldownBatch }` | Pacing bounds: min `3–20s`, max `4–30s`, batch `10–50`. |
| `etdLanguage` | `string` | Selected UI locale (`auto` or code from `languages.json`). |
| `etdDisclaimerAccepted` | `boolean` | One-time first-use disclaimer acknowledgment flag. |

## Adding a New Language (i18n)

No JavaScript changes required:
1. Copy `i18n/i18n.properties` to `i18n/i18n_<code>.properties`.
2. Translate the values after `=` while keeping keys and `{0}`, `{1}`, `{2}` placeholders intact.
3. Add an entry to `i18n/languages.json` (include `"rtl": true` for right-to-left scripts).

## Local Testing & Verification

1. Load unpacked via `chrome://extensions` with **Developer mode** enabled.
2. After edits, click **Reload (↻)** on the extension card and refresh `x.com`.
3. Run syntax & parity checks before opening a PR:
   ```bash
   node --check background.js && node --check i18n.js && node --check content.js && node --check popup.js
   ```

## GitHub Pages Deployment

In repository **Settings → Pages**:
- **Source:** `Deploy from a branch`
- **Branch:** `main`, folder: **`/docs`**
