# Chrome Web Store Submission Kit — Easy Post Deleter

Copy-paste ready listing text, privacy declarations, and checklist for publishing **Easy Post Deleter** (`v1.2.0`) to the Chrome Web Store.

## Basic Listing Metadata

- **Extension Name (EN/TR):** `Easy Post Deleter` (loaded automatically from `_locales/*/messages.json`)
- **Short Description (EN, 106/132 chars):**
  `Protect important posts and delete your own posts safely in bulk. 100% local, zero tracking, 10 languages.`
- **Short Description (TR, 107/132 chars):**
  `Önemli gönderileri kilitle, kendi gönderilerini güvenle toplu sil. %100 yerel, sıfır takip, 10 dil desteği.`
- **Category:** `Productivity` → `Tools`
- **Official Homepage URL:** `https://ismntr.github.io/easy-post-deleter/`
- **Support URL:** `https://github.com/ismntr/easy-post-deleter/issues`
- **Privacy Policy URL:** `https://ismntr.github.io/easy-post-deleter/privacy.html`

## Detailed Description (English)

```text
Easy Post Deleter is a free, open-source, 100% local browser extension that helps you manage and clean up your own posts on X.

KEY FEATURES
• Per-Post Protection (Lock): Keep important posts safe forever. Protected posts automatically disable selection and delete buttons and stay saved locally.
• Multi-Select & Range Selection: Check posts while browsing or hold Shift+Click to select a range. Use Ctrl/Cmd+Shift+A to select visible unprotected posts.
• Rate-Limit-Safe Bulk Queue: Configurable pacing delays, automatic cooldown pauses, auto-pause on repeated errors, and a live progress bar before each action.
• Local Archive Import (.zip / tweets.js): Load your own downloaded X archive locally in your browser (zero uploads), filter by date, keyword, likes, type, or media, preview matches (Dry-Run), and export CSV.
• Multi-Mode Actions: Switch between Delete Posts, Undo Reposts, and Remove Likes from Settings.
• Pre-Deletion Backup: Optional automatic JSON/CSV backup before every bulk run.
• Toolbar Dashboard: 7-day bar chart, overview donut chart, searchable protected posts table with JSON import/export, and privacy-safe diagnostic report.
• Auto Theme Adaptation: Seamlessly matches Light, Dim, and Dark backgrounds.
• 10 Built-in Languages: EN, TR, ES, FR, DE, PT, RU, AR (RTL), JA, ZH.

PRIVACY & SECURITY
• Zero external network requests, zero analytics, zero tracking, zero ads.
• No password, API key, or cookie collection.
• No host_permissions — runs only via content script matches on X web pages.

DISCLAIMER
Unofficial, independent open-source tool. Not affiliated with, endorsed by, or sponsored by X Corp. All X Corp. trademarks belong to their respective owner. Strictly for personal use on your own account. Post deletions are permanent and irreversible — use at your own risk.
```

## Privacy Practices Tab (Dashboard Answers)

### Single Purpose Description
```text
Helps individuals protect selected posts from accidental deletion and safely manage or remove their own chosen posts locally in their browser with configurable pacing.
```

### Permission Justifications
- **`storage`**:
  ```text
  Stores protected post IDs, preview metadata, user-selected queue, UI language, disclaimer state, pacing preferences, action mode, and local deletion counts exclusively in chrome.storage.local. Zero data leaves the user's device.
  ```
- **Remote Code:** `No, I am not using remote code.`
- **Data Collection Checkboxes:** Uncheck all categories (zero user data is collected, transmitted, or sold).

## Visual Assets Checklist

- `icons/icon128.png` — Store icon (`128×128`) ✓
- `store/promo-small-440x280.png` — Small promo tile (`440×280`) ✓
- `store/screenshot-1-demo-1280x800.png` — Hero + live demo (`1280×800`) ✓
- `store/screenshot-2-popup-1280x800.png` — Popup stats & charts (`1280×800`) ✓
- `store/screenshot-3-archive-1280x800.png` — Local archive & filters (`1280×800`) ✓
- `docs/og-preview.png` — Social preview (`1200×630`) ✓

## Recommended GitHub Topics

`chrome-extension`, `manifest-v3`, `browser-extension`, `bulk-delete`, `privacy-first`, `open-source`, `i18n`, `social-media-cleanup`, `local-first`
