# Privacy Policy

**Easy Post Deleter** does not collect, store, transmit, or share any personal data.

## Data Storage

The extension uses Chrome's local storage API (`chrome.storage.local`) solely to keep your preferences and queue state on your device:

- `etdProtectedIds` — post IDs you marked as protected (never delete).
- `etdProtectedMeta` — local URL, short preview snippet, and saved date for your protected posts table.
- `etdSelectedIds` — post IDs currently selected for bulk deletion.
- `etdBulkJob` — temporary progress state for an active bulk-delete job (cleared when finished or stopped).
- `etdStats` — local deletion counters, 7/30-day counts, and recent deleted post IDs for the popup charts.
- `etdSettings` — your safe pacing settings (min/max delay and cooldown batch size).
- `etdVisible` — whether the floating control panel is visible.
- `etdLanguage` — selected UI language (`auto` or a language code such as `en`, `tr`).
- `etdDisclaimerAccepted` — whether the first-use legal disclaimer was acknowledged.

These values never leave your browser.

## No Scraping, Crawling, or External Network Activity

The extension is **not** a scraper or crawler. It does not crawl timelines, harvest third-party data, make external network requests, load remote scripts, or include any analytics or telemetry.

## Permissions

- **`storage`:** Required to remember your protected posts, selection queue, active bulk job progress, and panel visibility.
- **`https://x.com/*`, `https://twitter.com/*`:** Required to render the quick-delete UI on X web pages (including legacy domain redirects).
