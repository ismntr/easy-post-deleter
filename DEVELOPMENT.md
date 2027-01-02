# Developer Guide — Easy Post Deleter

Technical documentation for contributors and developers. For end-user installation and usage, see [README.md](README.md).

## Project Structure

```text
easy-post-deleter/
├── _locales/              # Generated Chrome Web Store locales (10 languages)
├── docs/
│   ├── .nojekyll          # Disables Jekyll on GitHub Pages
│   ├── index.html         # Turkish atomic single-file landing page + SEO/JSON-LD
│   ├── en/index.html      # English atomic single-file landing page + hreflang
│   ├── privacy.html       # Standalone public HTTPS privacy policy (CWS URL)
│   ├── og-preview.png     # Open Graph / social preview image (1200×630)
│   ├── sitemap.xml        # Search engine sitemap
│   └── robots.txt         # Crawler rules
├── i18n/
│   ├── languages.json     # Language registry (code, native name, file, rtl)
│   ├── i18n.properties    # Base English fallback bundle
│   └── i18n_*.properties  # Localized bundles (tr, es, fr, de, pt, ru, ar, ja, zh)
├── icons/                 # 16 / 48 / 128 px extension icons
├── scripts/
│   ├── build-locales.js   # Converts i18n/*.properties → _locales/*/messages.json
│   ├── build-zip.js       # Builds clean CWS release ZIP into dist/
│   └── validate.js        # Syntax, CSS, manifest, i18n, SEO & archive test suite
├── store/
│   ├── listing.md         # Copy-paste Chrome Web Store submission kit
│   ├── promo-small-440x280.png
│   └── screenshot-*.png   # 1280×800 CWS showcase screenshots
├── .github/
│   ├── ISSUE_TEMPLATE/    # Bug report (with diagnostic section) & feature request
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/ci.yml   # GitHub Actions validate + release ZIP pipeline
├── archive.js             # Zero-dependency ZIP/tweets.js parser & Dry-Run filter
├── background.js          # MV3 service worker (default storage initialization)
├── content.js             # Content script (controls, protection, multi-mode queue)
├── i18n.js                # Plain-text .properties parser & loader (window.ETDi18n)
├── manifest.json          # Chrome Manifest V3 configuration (no host_permissions)
├── popup.html / .css / .js# 4-tab toolbar dashboard (Stats, Protected, Archive, Settings)
├── styles.css             # Theme-aware panel (light/dim/dark) & Boost pill styles
└── CHANGELOG.md / CODE_OF_CONDUCT.md / CONTRIBUTING.md / DISCLAIMER.md / LICENSE / PRIVACY.md / README.md
```

## Architecture Highlights (v1.2.0)

- **Manifest V3 minimal permissions:** `host_permissions` removed; runs solely via `content_scripts.matches` + `web_accessible_resources` and `storage`.
- **Localized store metadata:** `default_locale: "en"`, `__MSG_extName__`, `__MSG_extDescription__` generated from `i18n/*.properties` via `node scripts/build-locales.js` (strictly `<= 132` chars).
- **Performance:** `MutationObserver` scoped to `primaryColumn`/`main` (auto re-attaches on SPA swaps), `WeakSet`/`WeakMap` caches, `requestIdleCallback` scheduling, and rolling scan metrics.
- **Multi-mode queue:** `delete`, `unrepost`, and `unlike` dispatched via `runPostAction(...)` with rate-limit pacing, cooldowns, and optional automatic JSON/CSV pre-deletion backup.
- **Keyboard shortcuts:** `Shift+Click` range select, `L` protect open post, `Ctrl/Cmd+Shift+A` select visible unprotected posts, `Esc` close menu.
- **Auto theme adaptation:** Measures `document.body` luminance (`light` / `dim` / `dark`) and updates CSS variables on `#etd-panel`.
- **Local archive import (`archive.js`):** Pure-JS ZIP Central Directory reader using native `DecompressionStream('deflate-raw')` (with Node `zlib` fallback for automated tests). Parses 10,000+ posts strictly in memory.
- **Diagnostics:** `ETD_GET_DIAGNOSTICS` returns privacy-safe selector & timing counts (zero personal data).

## Local Commands

```bash
# Regenerate Chrome Web Store _locales/ from i18n/*.properties
node scripts/build-locales.js

# Run full validation & 10,000-post archive ZIP test
node scripts/validate.js

# Build clean Chrome Web Store release ZIP (dist/easy-post-deleter-v1.2.0.zip)
node scripts/build-zip.js
```

## Adding a New Language (i18n)

1. Copy `i18n/i18n.properties` to `i18n/i18n_<code>.properties`.
2. Translate values after `=` while keeping keys, `{0}` placeholders, and `ext.description <= 132` chars.
3. Add an entry to `i18n/languages.json` (include `"rtl": true` for RTL scripts).
4. Run `node scripts/build-locales.js && node scripts/validate.js`.

## GitHub Pages & CI/CD

- **Pages:** **Settings → Pages → Deploy from a branch → `main` / `/docs`**.
- **CI:** Every push/PR runs `.github/workflows/ci.yml`; pushing a `v*` tag automatically attaches the built ZIP to a GitHub Release.
