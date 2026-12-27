# Privacy Policy

**Easy Tweet Deleter** does not collect, store, transmit, or share any personal data.

## Data Storage

The extension uses Chrome's local storage API (`chrome.storage.local`) solely to save two UI preferences on your device:

- `etdLocked` — whether the safety lock is enabled.
- `etdVisible` — whether the floating control panel is visible.

These values never leave your browser.

## Network Activity

The extension makes **no** external network requests, loads no remote scripts, and includes no analytics or telemetry.

## Permissions

- **`storage`:** Required to remember your lock and panel visibility preferences.
- **`https://x.com/*`, `https://twitter.com/*`:** Required to render the quick-delete UI on X/Twitter pages.
