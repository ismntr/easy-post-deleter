# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-27

### Added
- Manifest V3 extension for one-click post deletion on X (`x.com` / `twitter.com`).
- Floating control panel with lock/unlock toggle, delete-open-post button, live status indicator, and hide toggle.
- Inline quick-delete button injected next to each post's `···` menu when unlocked.
- Multi-strategy tweet and menu detection with resilient DOM fallbacks across 25+ interface languages.
- Extension toolbar icon to show or hide the floating panel.
- Standard PNG extension icons (16, 48, 128 px).
- Open-source documentation (`README.md`, `LICENSE`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `PRIVACY.md`, GitHub templates).

### Changed
- Extension now defaults to **unlocked** on fresh installation so it is ready to use immediately.
