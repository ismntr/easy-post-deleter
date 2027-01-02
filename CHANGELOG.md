# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.2.0] - 2027-01-02

### Added
- **Local X Archive import (`.zip` / `tweets.js`)** via zero-dependency `archive.js` using native `DecompressionStream` (`deflate-raw`).
- **Smart filters & Dry-Run preview** in popup (date range, keyword, max likes, post type, media filter, CSV export, and queue integration).
- **Multi-mode actions:** Delete Posts, Undo Reposts, and Remove Likes (`etdActionMode`).
- **Pre-deletion local backup:** optional automatic JSON/CSV backup before bulk runs + manual backup button in the floating panel.
- **Range selection & keyboard shortcuts:** `Shift+Click` range select, `L` protect open post, `Ctrl/Cmd+Shift+A` select visible unprotected posts, `Esc` close menu.
- **Auto X theme adaptation** (Light / Dim / Lights Out) via CSS variables.
- **Self-diagnostics:** privacy-safe Copy Diagnostic Report button in Settings + updated bug report template.
- **Chrome Web Store readiness:** removed redundant `host_permissions`, added `_locales/` generator for 10 languages (`<= 132` chars), `scripts/build-zip.js`, `scripts/validate.js`, `store/listing.md`, store screenshots, and GitHub Actions CI/CD.
- **SEO & bilingual static site:** `canonical`, `hreflang` (`tr`/`en`), Open Graph, `SoftwareApplication` + `FAQPage` JSON-LD, `docs/en/index.html`, `docs/privacy.html`, `docs/sitemap.xml`, `docs/robots.txt`, and `docs/og-preview.png`.

### Changed
- Scoped `MutationObserver` to `primaryColumn`/`main` with `WeakSet`/`WeakMap` caches and `requestIdleCallback` scheduling.

## [1.0.0] - 2026-12-27

### Added
- Manifest V3 extension for one-click and bulk post deletion on X web pages (including legacy domain redirects).
- **Per-post protection ("Keep / Never Delete"):** Lock individual posts to keep them safe; protected IDs persist in `chrome.storage.local` and automatically disable delete & selection controls on those posts.
- **Multi-select & rate-limit-safe bulk deletion:** Select multiple posts while browsing and delete them with a filling step progress bar, overall progress bar, randomized `4.5–7.5s` pacing, automatic `15-minute` cooldown every `40` deletions, auto-pause after `3` consecutive errors, and a Stop button.
- Resilient DOM detection supporting both classic X (`data-testid`) and newer `x-web` layouts (without `data-testid` or `<article>` wrappers) across 25+ interface languages.
- SAPUI5/Fiori-style plain-text `.properties` i18n system (`i18n.js` + `i18n/*.properties`) with 10 built-in languages (`en`, `tr`, `es`, `fr`, `de`, `pt`, `ru`, `ar` RTL, `ja`, `zh`) and an in-panel language selector.
- Extension toolbar icon to show or hide the floating panel.
- Standard PNG extension icons (16, 48, 128 px).
- Open-source documentation (`README.md`, `LICENSE`, `DISCLAIMER.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `PRIVACY.md`, GitHub templates).
- Localized one-time first-use legal disclaimer acknowledgment inside the extension panel (deletion disabled until acknowledged).
