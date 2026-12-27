(() => {
    const FALLBACK_LANG = 'en';
    const DEFAULT_LANGUAGES = [
        { code: 'en', name: 'English', file: 'i18n.properties' }
    ];

    let languages = DEFAULT_LANGUAGES.slice();
    let baseBundle = {};
    let activeBundle = {};
    let selectedMode = 'auto';
    let activeCode = FALLBACK_LANG;
    const bundleCache = new Map();

    function parseProperties(text) {
        const result = {};
        if (!text) return result;

        const lines = text.split(/\r?\n/);
        for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line || line.startsWith('#') || line.startsWith('!')) continue;

            const eqIndex = line.indexOf('=');
            if (eqIndex === -1) continue;

            const key = line.slice(0, eqIndex).trim();
            if (!key) continue;

            const value = line
                .slice(eqIndex + 1)
                .trim()
                .replace(/\\n/g, '\n');

            result[key] = value;
        }
        return result;
    }

    function formatMessage(template, params) {
        if (!Array.isArray(params) || params.length === 0) return template;
        return template.replace(/\{(\d+)\}/g, (match, index) => {
            const value = params[Number(index)];
            return value !== undefined && value !== null ? String(value) : match;
        });
    }

    async function fetchJson(relativePath) {
        const url = chrome.runtime.getURL(relativePath);
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Failed to load ${relativePath}`);
        return res.json();
    }

    async function loadBundle(file) {
        if (bundleCache.has(file)) return bundleCache.get(file);

        const url = chrome.runtime.getURL(`i18n/${file}`);
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Failed to load i18n/${file}`);
        const text = await res.text();
        const parsed = parseProperties(text);
        bundleCache.set(file, parsed);
        return parsed;
    }

    function detectBrowserLanguage() {
        const candidates = [
            document.documentElement?.lang,
            navigator.language,
            ...(Array.isArray(navigator.languages) ? navigator.languages : [])
        ];

        for (const raw of candidates) {
            if (!raw || typeof raw !== 'string') continue;
            const primary = raw.toLowerCase().split(/[-_]/)[0];
            if (languages.some((l) => l.code === primary)) {
                return primary;
            }
        }
        return FALLBACK_LANG;
    }

    function resolveLanguageCode(mode) {
        if (!mode || mode === 'auto') {
            return detectBrowserLanguage();
        }
        const match = languages.find((l) => l.code === mode);
        return match ? match.code : FALLBACK_LANG;
    }

    async function applyLanguage(mode) {
        selectedMode = mode || 'auto';
        activeCode = resolveLanguageCode(selectedMode);

        const entry = languages.find((l) => l.code === activeCode);
        if (!entry || entry.code === FALLBACK_LANG) {
            activeBundle = baseBundle;
            return;
        }

        try {
            activeBundle = await loadBundle(entry.file);
        } catch {
            activeCode = FALLBACK_LANG;
            activeBundle = baseBundle;
        }
    }

    async function init(preferredLang = 'auto') {
        try {
            const loaded = await fetchJson('i18n/languages.json');
            if (Array.isArray(loaded) && loaded.length > 0) {
                languages = loaded;
            }
        } catch {
            languages = DEFAULT_LANGUAGES.slice();
        }

        try {
            const baseEntry = languages.find((l) => l.code === FALLBACK_LANG) || DEFAULT_LANGUAGES[0];
            baseBundle = await loadBundle(baseEntry.file);
        } catch {
            baseBundle = {};
        }

        await applyLanguage(preferredLang);
    }

    async function setLanguage(mode) {
        await applyLanguage(mode);
        return activeCode;
    }

    function t(key, params = []) {
        const template =
            Object.prototype.hasOwnProperty.call(activeBundle, key)
                ? activeBundle[key]
                : Object.prototype.hasOwnProperty.call(baseBundle, key)
                    ? baseBundle[key]
                    : key;
        return formatMessage(template, params);
    }

    function getLanguages() {
        return languages.slice();
    }

    function getSelectedLanguage() {
        return selectedMode;
    }

    function getActiveLanguage() {
        return activeCode;
    }

    function isRtl() {
        const entry = languages.find((l) => l.code === activeCode);
        return Boolean(entry && entry.rtl);
    }

    window.ETDi18n = {
        init,
        setLanguage,
        t,
        parseProperties,
        formatMessage,
        getLanguages,
        getSelectedLanguage,
        getActiveLanguage,
        isRtl
    };
})();
