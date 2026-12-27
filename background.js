chrome.action.onClicked.addListener((tab) => {
    if (!tab.id || !tab.url) return;
    if (tab.url.startsWith('https://x.com') || tab.url.startsWith('https://twitter.com')) {
        chrome.tabs.sendMessage(tab.id, { type: 'ETD_TOGGLE_PANEL' }).catch(() => {});
    }
});
