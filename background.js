chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.local.get(
        [
            'etdVisible',
            'etdProtectedIds',
            'etdProtectedMeta',
            'etdSelectedIds',
            'etdStats',
            'etdSettings',
            'etdActionMode'
        ],
        (res) => {
            const defaults = {};
            if (typeof res.etdVisible !== 'boolean') defaults.etdVisible = true;
            if (!Array.isArray(res.etdProtectedIds)) defaults.etdProtectedIds = [];
            if (!res.etdProtectedMeta || typeof res.etdProtectedMeta !== 'object') defaults.etdProtectedMeta = {};
            if (!Array.isArray(res.etdSelectedIds)) defaults.etdSelectedIds = [];
            if (!['delete', 'unrepost', 'unlike'].includes(res.etdActionMode)) {
                defaults.etdActionMode = 'delete';
            }
            if (!res.etdStats || typeof res.etdStats !== 'object') {
                defaults.etdStats = {
                    totalDeleted: 0,
                    dailyDeleted: {},
                    recentHistory: [],
                    lastDeletedAt: null
                };
            }
            if (!res.etdSettings || typeof res.etdSettings !== 'object') {
                defaults.etdSettings = {
                    minDelaySec: 4.5,
                    maxDelaySec: 7.5,
                    cooldownBatch: 40,
                    autoBackup: 'off'
                };
            } else if (!['off', 'json', 'csv'].includes(res.etdSettings.autoBackup)) {
                defaults.etdSettings = {
                    ...res.etdSettings,
                    autoBackup: 'off'
                };
            }
            if (Object.keys(defaults).length > 0) {
                chrome.storage.local.set(defaults);
            }
        }
    );
});
