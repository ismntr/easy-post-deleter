# Easy Tweet Deleter

[![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue.svg)](https://developer.chrome.com/docs/extensions/mv3/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

A lightweight, privacy-first browser extension for one-click post deletion on **X (Twitter)** with an optional safety lock.

## Features

- **One-click deletion:** Adds a quick-delete trash button right next to the `···` menu on every post card when unlocked.
- **Floating control panel:** Includes a lock toggle, a button to delete the currently open post, live status feedback, and a hide button.
- **Optional safety lock:** Starts unlocked by default for immediate use. Toggle the lock icon at any time to prevent accidental clicks—your preference persists locally.
- **Multi-language & resilient selectors:** Detects X's delete menu and confirmation dialog across 25+ interface languages with DOM fallbacks.
- **Zero tracking:** No external network requests, no analytics, no account credentials required.

## Installation

Easy Tweet Deleter works on Chromium-based browsers (Chrome, Edge, Brave, Arc, Vivaldi).

1. Clone or download this repository:
   ```bash
   git clone https://github.com/<your-username>/easy-tweet-deleter.git
   ```
2. Open your browser's extensions page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave: `brave://extensions`
3. Enable **Developer mode** (usually in the top-right corner).
4. Click **Load unpacked** and select the project directory.
5. Open [x.com](https://x.com) and you will see the floating panel in the bottom-right corner.

## Usage

- **Card Quick Delete:** While unlocked (green lock icon), click the red trash icon next to the `···` menu on any of your posts to delete it automatically.
- **Delete Open Post:** Open a post's detail page (`x.com/<user>/status/<id>`) and click the red trash button in the floating panel.
- **Lock / Unlock:** Click the lock button to toggle protection. When locked (amber lock icon), inline delete icons are hidden and deletion is disabled.
- **Hide / Show Panel:** Click the `×` button in the panel to hide it. Click the **Easy Tweet Deleter** icon in your browser toolbar to bring it back.

> **Note:** X does not provide an undo option after a post is deleted. Use the safety lock whenever you are not actively cleaning up posts.

## Permissions & Privacy

| Permission | Purpose |
| --- | --- |
| `storage` | Saves your lock state (`etdLocked`) and panel visibility (`etdVisible`) locally in `chrome.storage.local`. |
| `https://x.com/*`, `https://twitter.com/*` | Injects the floating panel and inline delete button only on X/Twitter pages. |

For details, see [PRIVACY.md](PRIVACY.md).

## Project Structure

```text
easy-tweet-deleter/
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── PULL_REQUEST_TEMPLATE.md
├── background.js
├── content.js
├── manifest.json
├── styles.css
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── PRIVACY.md
└── README.md
```

## Contributing

Contributions, bug reports, and feature requests are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before opening a pull request.

## License

This project is licensed under the [MIT License](LICENSE).
