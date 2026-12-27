(() => {
    const DEFAULT_SETTINGS = {
        minDelaySec: 4.5,
        maxDelaySec: 7.5,
        cooldownBatch: 40
    };

    const STATUS_ID_REGEX = /\/(?:status|statuses|post)\/(\d+)/i;
    const DONUT_CIRCUMFERENCE = 2 * Math.PI * 38;

    let store = {
        etdVisible: true,
        etdProtectedIds: [],
        etdProtectedMeta: {},
        etdSelectedIds: [],
        etdBulkJob: null,
        etdLanguage: 'auto',
        etdStats: { totalDeleted: 0, dailyDeleted: {}, recentHistory: [], lastDeletedAt: null },
        etdSettings: { ...DEFAULT_SETTINGS }
    };

    let clearArmed = false;
    let resetStatsArmed = false;
    let clearArmTimer = null;
    let resetStatsTimer = null;
    let lastAnimatedTotal = null;

    function t(key, params = []) {
        return window.ETDi18n ? window.ETDi18n.t(key, params) : key;
    }

    function normalizeSettings(raw) {
        const min = Math.max(3, Math.min(20, Number(raw?.minDelaySec) || DEFAULT_SETTINGS.minDelaySec));
        const max = Math.max(min + 1, Math.min(30, Number(raw?.maxDelaySec) || DEFAULT_SETTINGS.maxDelaySec));
        const batch = Math.max(10, Math.min(50, Math.round(Number(raw?.cooldownBatch) || DEFAULT_SETTINGS.cooldownBatch)));
        return { minDelaySec: min, maxDelaySec: max, cooldownBatch: batch };
    }

    function getDayKey(dateObj) {
        const y = dateObj.getFullYear();
        const m = String(dateObj.getMonth() + 1).padStart(2, '0');
        const d = String(dateObj.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function formatShortDate(iso) {
        if (!iso) return '—';
        const d = new Date(iso);
        if (Number.isNaN(d.getTime())) return '—';
        const lang = window.ETDi18n ? window.ETDi18n.getActiveLanguage() : 'en';
        try {
            return new Intl.DateTimeFormat(lang, { month: 'short', day: 'numeric' }).format(d);
        } catch {
            return d.toISOString().slice(5, 10);
        }
    }

    function formatShortWeekday(dateObj) {
        const lang = window.ETDi18n ? window.ETDi18n.getActiveLanguage() : 'en';
        try {
            return new Intl.DateTimeFormat(lang, { weekday: 'short' }).format(dateObj).slice(0, 3);
        } catch {
            return String(dateObj.getDate());
        }
    }

    function parsePostInput(raw) {
        const trimmed = (raw || '').trim();
        if (!trimmed) return null;
        if (/^\d{5,25}$/.test(trimmed)) return trimmed;
        const match = trimmed.match(STATUS_ID_REGEX);
        return match ? match[1] : null;
    }

    function showFeedback(text, isError = false) {
        const el = document.getElementById('protected-feedback');
        if (!el) return;
        el.textContent = text;
        el.classList.remove('hidden');
        el.classList.toggle('error', isError);
        setTimeout(() => {
            el.classList.add('hidden');
        }, 2200);
    }

    function animateCounter(el, targetValue) {
        if (!el) return;
        const target = Math.max(0, Number(targetValue) || 0);
        const start = Number(el.dataset.val) || 0;
        el.dataset.val = String(target);
        if (start === target) {
            el.textContent = String(target);
            return;
        }
        const startTime = performance.now();
        const duration = 420;
        const step = (now) => {
            const p = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(start + (target - start) * eased));
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }

    function applyI18n() {
        document.documentElement.dir = window.ETDi18n && window.ETDi18n.isRtl() ? 'rtl' : 'ltr';
        document.documentElement.lang = window.ETDi18n ? window.ETDi18n.getActiveLanguage() : 'en';

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            el.textContent = t(el.getAttribute('data-i18n'));
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
        });
    }

    function renderLanguageSelect() {
        const select = document.getElementById('setting-lang');
        if (!select || !window.ETDi18n) return;

        select.innerHTML = '';
        const selected = window.ETDi18n.getSelectedLanguage();
        const active = window.ETDi18n.getActiveLanguage();

        const autoOpt = document.createElement('option');
        autoOpt.value = 'auto';
        autoOpt.textContent = t('btn.languageAuto', [active.toUpperCase()]);
        autoOpt.selected = selected === 'auto';
        select.appendChild(autoOpt);

        for (const lang of window.ETDi18n.getLanguages()) {
            const opt = document.createElement('option');
            opt.value = lang.code;
            opt.textContent = `${lang.name} (${lang.code.toUpperCase()})`;
            opt.selected = selected === lang.code;
            select.appendChild(opt);
        }
    }

    function renderStats() {
        const stats = store.etdStats || { totalDeleted: 0, dailyDeleted: {}, recentHistory: [] };
        const daily = stats.dailyDeleted || {};
        const todayKey = getDayKey(new Date());
        const totalDeleted = Number(stats.totalDeleted) || 0;
        const todayDeleted = Number(daily[todayKey]) || 0;
        const protectedCount = store.etdProtectedIds.length;
        const selectedCount = store.etdSelectedIds.length;

        animateCounter(document.getElementById('kpi-total'), totalDeleted);
        animateCounter(document.getElementById('kpi-today'), todayDeleted);
        animateCounter(document.getElementById('kpi-protected'), protectedCount);
        animateCounter(document.getElementById('kpi-selected'), selectedCount);

        const badge = document.getElementById('tab-protected-badge');
        if (badge) badge.textContent = String(protectedCount);

        // Active bulk job banner
        const banner = document.getElementById('active-job-banner');
        const bannerText = document.getElementById('active-job-text');
        if (banner && bannerText) {
            if (store.etdBulkJob && store.etdBulkJob.active) {
                const done = (store.etdBulkJob.deleted || 0) + (store.etdBulkJob.failed || 0) + (store.etdBulkJob.skipped || 0);
                bannerText.textContent = t('popup.activeJobBanner', [done, store.etdBulkJob.total || 0]);
                banner.classList.remove('hidden');
            } else {
                banner.classList.add('hidden');
            }
        }

        // 7-day bar chart
        const chart = document.getElementById('bar-chart');
        const chartEmpty = document.getElementById('bar-chart-empty');
        if (chart && chartEmpty) {
            chart.innerHTML = '';
            const days = [];
            let maxVal = 0;
            let sum7d = 0;

            for (let i = 6; i >= 0; i--) {
                const d = new Date();
                d.setDate(d.getDate() - i);
                const key = getDayKey(d);
                const val = Number(daily[key]) || 0;
                if (val > maxVal) maxVal = val;
                sum7d += val;
                days.push({ label: formatShortWeekday(d), val });
            }

            chartEmpty.classList.toggle('hidden', sum7d > 0);
            chart.classList.toggle('hidden', sum7d === 0);

            if (sum7d > 0) {
                const barsToAnimate = [];
                for (const item of days) {
                    const col = document.createElement('div');
                    col.className = 'bar-col';

                    const valSpan = document.createElement('span');
                    valSpan.className = 'bar-val';
                    valSpan.textContent = item.val > 0 ? String(item.val) : '';

                    const track = document.createElement('div');
                    track.className = 'bar-track';

                    const fill = document.createElement('div');
                    fill.className = 'bar-fill';
                    const pct = maxVal > 0 ? Math.round((item.val / maxVal) * 100) : 0;
                    barsToAnimate.push({ fill, pct });
                    track.appendChild(fill);

                    const daySpan = document.createElement('span');
                    daySpan.className = 'bar-day';
                    daySpan.textContent = item.label;

                    col.append(valSpan, track, daySpan);
                    chart.appendChild(col);
                }
                requestAnimationFrame(() => {
                    for (const b of barsToAnimate) {
                        b.fill.style.height = `${b.pct}%`;
                    }
                });
            }
        }

        // Breakdown Donut Chart
        const sum = totalDeleted + protectedCount + selectedCount;
        const setSeg = (id, len, offset) => {
            const el = document.getElementById(id);
            if (!el) return;
            el.setAttribute('stroke-dasharray', `${len} ${DONUT_CIRCUMFERENCE}`);
            el.setAttribute('stroke-dashoffset', String(-offset));
        };

        if (sum > 0) {
            const delLen = (totalDeleted / sum) * DONUT_CIRCUMFERENCE;
            const proLen = (protectedCount / sum) * DONUT_CIRCUMFERENCE;
            const queLen = (selectedCount / sum) * DONUT_CIRCUMFERENCE;
            setSeg('donut-deleted', delLen, 0);
            setSeg('donut-protected', proLen, delLen);
            setSeg('donut-queued', queLen, delLen + proLen);
        } else {
            setSeg('donut-deleted', 0, 0);
            setSeg('donut-protected', 0, 0);
            setSeg('donut-queued', 0, 0);
        }

        const center = document.getElementById('donut-center');
        if (center) center.textContent = String(sum);
        document.getElementById('leg-deleted').textContent = String(totalDeleted);
        document.getElementById('leg-protected').textContent = String(protectedCount);
        document.getElementById('leg-queued').textContent = String(selectedCount);

        // Recent list
        const recentList = document.getElementById('recent-list');
        const recentEmpty = document.getElementById('recent-empty');
        const history = Array.isArray(stats.recentHistory) ? stats.recentHistory.slice(0, 5) : [];
        if (recentList && recentEmpty) {
            recentList.innerHTML = '';
            recentEmpty.classList.toggle('hidden', history.length > 0);
            for (const item of history) {
                const li = document.createElement('li');
                const link = document.createElement('a');
                link.className = 'recent-id';
                link.href = item.url || `https://x.com/i/status/${item.id}`;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.textContent = `status/${item.id}`;

                const time = document.createElement('span');
                time.className = 'recent-time';
                time.textContent = formatShortDate(item.deletedAt);

                li.append(link, time);
                recentList.appendChild(li);
            }
        }

        lastAnimatedTotal = totalDeleted;
    }

    function renderProtectedTable() {
        const tbody = document.getElementById('protected-tbody');
        const empty = document.getElementById('protected-empty');
        const searchVal = (document.getElementById('protected-search')?.value || '').trim().toLowerCase();
        if (!tbody || !empty) return;

        tbody.innerHTML = '';

        const rows = store.etdProtectedIds
            .map((id) => {
                const meta = store.etdProtectedMeta[id] || {};
                return {
                    id,
                    url: meta.url || `https://x.com/i/status/${id}`,
                    snippet: meta.snippet || '',
                    savedAt: meta.savedAt || ''
                };
            })
            .filter((row) => {
                if (!searchVal) return true;
                return row.id.toLowerCase().includes(searchVal) || row.snippet.toLowerCase().includes(searchVal);
            })
            .sort((a, b) => (b.savedAt || '').localeCompare(a.savedAt || ''));

        empty.classList.toggle('hidden', rows.length > 0);

        for (const row of rows) {
            const tr = document.createElement('tr');

            const tdPost = document.createElement('td');
            const link = document.createElement('a');
            link.className = 'post-link';
            link.href = row.url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = `status/${row.id}`;
            link.title = row.url;
            tdPost.appendChild(link);

            if (row.snippet) {
                const snip = document.createElement('span');
                snip.className = 'post-snippet';
                snip.textContent = row.snippet;
                snip.title = row.snippet;
                tdPost.appendChild(snip);
            }

            const tdDate = document.createElement('td');
            tdDate.className = 'col-date';
            tdDate.textContent = formatShortDate(row.savedAt);

            const tdAct = document.createElement('td');
            tdAct.className = 'col-act';
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'row-remove-btn';
            btn.textContent = t('popup.unprotect');
            btn.addEventListener('click', () => {
                tr.classList.add('removing');
                setTimeout(() => {
                    const nextIds = store.etdProtectedIds.filter((x) => x !== row.id);
                    const nextMeta = { ...store.etdProtectedMeta };
                    delete nextMeta[row.id];
                    chrome.storage.local.set({
                        etdProtectedIds: nextIds,
                        etdProtectedMeta: nextMeta
                    });
                }, 180);
            });
            tdAct.appendChild(btn);

            tr.append(tdPost, tdDate, tdAct);
            tbody.appendChild(tr);
        }
    }

    function renderSettings() {
        const isVisible = store.etdVisible !== false;
        const headerToggle = document.getElementById('header-panel-toggle');
        const settingToggle = document.getElementById('setting-panel-toggle');
        if (headerToggle) headerToggle.checked = isVisible;
        if (settingToggle) settingToggle.checked = isVisible;

        const cfg = normalizeSettings(store.etdSettings);
        const minInput = document.getElementById('setting-min-delay');
        const maxInput = document.getElementById('setting-max-delay');
        const coolInput = document.getElementById('setting-cooldown');

        if (minInput) minInput.value = String(cfg.minDelaySec);
        if (maxInput) maxInput.value = String(cfg.maxDelaySec);
        if (coolInput) coolInput.value = String(cfg.cooldownBatch);

        document.getElementById('val-min-delay').textContent = `${cfg.minDelaySec}s`;
        document.getElementById('val-max-delay').textContent = `${cfg.maxDelaySec}s`;
        document.getElementById('val-cooldown').textContent = String(cfg.cooldownBatch);

        const queueBtn = document.getElementById('clear-queue-btn');
        if (queueBtn) {
            queueBtn.textContent = t('popup.clearQueueBtn', [store.etdSelectedIds.length]);
            queueBtn.disabled = store.etdSelectedIds.length === 0;
        }

        renderLanguageSelect();
    }

    function renderAll() {
        applyI18n();
        renderStats();
        renderProtectedTable();
        renderSettings();
    }

    function saveSettings(partial) {
        const next = normalizeSettings({ ...store.etdSettings, ...partial });
        store.etdSettings = next;
        chrome.storage.local.set({ etdSettings: next });
        renderSettings();
    }

    function bindEvents() {
        // Tabs
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabPanels = document.querySelectorAll('.tab-panel');
        tabBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const target = btn.getAttribute('data-tab');
                tabBtns.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('active', active);
                    b.setAttribute('aria-selected', String(active));
                });
                tabPanels.forEach((p) => {
                    p.classList.toggle('active', p.id === `panel-${target}`);
                });
                if (target === 'stats') renderStats();
            });
        });

        // Visibility toggles
        const onToggleVisible = (checked) => {
            store.etdVisible = checked;
            chrome.storage.local.set({ etdVisible: checked });
        };
        document.getElementById('header-panel-toggle')?.addEventListener('change', (e) => {
            onToggleVisible(e.target.checked);
        });
        document.getElementById('setting-panel-toggle')?.addEventListener('change', (e) => {
            onToggleVisible(e.target.checked);
        });

        // Protected search
        document.getElementById('protected-search')?.addEventListener('input', () => {
            renderProtectedTable();
        });

        // Manual add protected post
        const addProtected = () => {
            const input = document.getElementById('protected-add-input');
            const id = parsePostInput(input?.value || '');
            if (!id) {
                showFeedback(t('popup.invalidPostInput'), true);
                return;
            }
            const nextIds = new Set(store.etdProtectedIds);
            nextIds.add(id);
            const nextMeta = { ...store.etdProtectedMeta };
            if (!nextMeta[id]) {
                nextMeta[id] = {
                    id,
                    url: `https://x.com/i/status/${id}`,
                    snippet: '',
                    savedAt: new Date().toISOString()
                };
            }
            const nextSelected = store.etdSelectedIds.filter((x) => x !== id);
            chrome.storage.local.set({
                etdProtectedIds: Array.from(nextIds),
                etdProtectedMeta: nextMeta,
                etdSelectedIds: nextSelected
            });
            if (input) input.value = '';
        };
        document.getElementById('protected-add-btn')?.addEventListener('click', addProtected);
        document.getElementById('protected-add-input')?.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') addProtected();
        });

        // Export JSON
        document.getElementById('export-btn')?.addEventListener('click', () => {
            const payload = {
                version: '1.0.0',
                exportedAt: new Date().toISOString(),
                protectedPosts: store.etdProtectedIds.map((id) => {
                    const meta = store.etdProtectedMeta[id] || {};
                    return {
                        id,
                        url: meta.url || `https://x.com/i/status/${id}`,
                        snippet: meta.snippet || '',
                        savedAt: meta.savedAt || ''
                    };
                })
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'easy-tweet-deleter-protected.json';
            a.click();
            URL.revokeObjectURL(url);
        });

        // Import JSON
        const importFile = document.getElementById('import-file');
        document.getElementById('import-btn')?.addEventListener('click', () => {
            importFile?.click();
        });
        importFile?.addEventListener('change', async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
                const text = await file.text();
                const parsed = JSON.parse(text);
                const list = Array.isArray(parsed)
                    ? parsed
                    : Array.isArray(parsed?.protectedPosts)
                        ? parsed.protectedPosts
                        : null;
                if (!list) throw new Error('bad format');

                const nextIds = new Set(store.etdProtectedIds);
                const nextMeta = { ...store.etdProtectedMeta };
                let count = 0;

                for (const item of list) {
                    const rawId = typeof item === 'string' ? item : item?.id || item?.url;
                    const id = parsePostInput(String(rawId || ''));
                    if (!id) continue;
                    nextIds.add(id);
                    if (!nextMeta[id]) {
                        nextMeta[id] = {
                            id,
                            url: `https://x.com/i/status/${id}`,
                            snippet: typeof item?.snippet === 'string' ? item.snippet : '',
                            savedAt: typeof item?.savedAt === 'string' ? item.savedAt : new Date().toISOString()
                        };
                    }
                    count += 1;
                }

                chrome.storage.local.set({
                    etdProtectedIds: Array.from(nextIds),
                    etdProtectedMeta: nextMeta
                });
                showFeedback(t('popup.importDone', [count]), false);
            } catch {
                showFeedback(t('popup.importError'), true);
            } finally {
                e.target.value = '';
            }
        });

        // Clear all protected (2-click safety)
        const clearBtn = document.getElementById('clear-protected-btn');
        clearBtn?.addEventListener('click', () => {
            if (!clearArmed) {
                clearArmed = true;
                clearBtn.classList.add('armed');
                clearBtn.textContent = t('popup.confirmClear');
                clearTimeout(clearArmTimer);
                clearArmTimer = setTimeout(() => {
                    clearArmed = false;
                    clearBtn.classList.remove('armed');
                    clearBtn.textContent = t('popup.clearAllBtn');
                }, 2500);
                return;
            }
            clearArmed = false;
            clearBtn.classList.remove('armed');
            clearBtn.textContent = t('popup.clearAllBtn');
            chrome.storage.local.set({ etdProtectedIds: [], etdProtectedMeta: {} });
        });

        // Language dropdown
        document.getElementById('setting-lang')?.addEventListener('change', async (e) => {
            const nextLang = e.target.value || 'auto';
            store.etdLanguage = nextLang;
            if (window.ETDi18n) {
                await window.ETDi18n.setLanguage(nextLang);
            }
            chrome.storage.local.set({ etdLanguage: nextLang });
            renderAll();
        });

        // Pacing sliders
        document.getElementById('setting-min-delay')?.addEventListener('input', (e) => {
            const min = Number(e.target.value);
            const max = Math.max(min + 1, store.etdSettings.maxDelaySec);
            saveSettings({ minDelaySec: min, maxDelaySec: max });
        });
        document.getElementById('setting-max-delay')?.addEventListener('input', (e) => {
            const max = Number(e.target.value);
            const min = Math.min(store.etdSettings.minDelaySec, max - 1);
            saveSettings({ minDelaySec: min, maxDelaySec: max });
        });
        document.getElementById('setting-cooldown')?.addEventListener('input', (e) => {
            saveSettings({ cooldownBatch: Number(e.target.value) });
        });
        document.getElementById('reset-defaults-btn')?.addEventListener('click', () => {
            saveSettings({ ...DEFAULT_SETTINGS });
        });

        // Queue & stats maintenance
        document.getElementById('clear-queue-btn')?.addEventListener('click', () => {
            chrome.storage.local.set({ etdSelectedIds: [] });
        });

        const resetStatsBtn = document.getElementById('reset-stats-btn');
        resetStatsBtn?.addEventListener('click', () => {
            if (!resetStatsArmed) {
                resetStatsArmed = true;
                resetStatsBtn.classList.add('armed');
                resetStatsBtn.textContent = t('popup.confirmClear');
                clearTimeout(resetStatsTimer);
                resetStatsTimer = setTimeout(() => {
                    resetStatsArmed = false;
                    resetStatsBtn.classList.remove('armed');
                    resetStatsBtn.textContent = t('popup.resetStatsBtn');
                }, 2500);
                return;
            }
            resetStatsArmed = false;
            resetStatsBtn.classList.remove('armed');
            resetStatsBtn.textContent = t('popup.resetStatsBtn');
            chrome.storage.local.set({
                etdStats: { totalDeleted: 0, dailyDeleted: {}, recentHistory: [], lastDeletedAt: null }
            });
        });
    }

    function applyStorageSnapshot(res) {
        if (typeof res.etdVisible === 'boolean') store.etdVisible = res.etdVisible;
        if (Array.isArray(res.etdProtectedIds)) store.etdProtectedIds = res.etdProtectedIds;
        if (res.etdProtectedMeta && typeof res.etdProtectedMeta === 'object') store.etdProtectedMeta = res.etdProtectedMeta;
        if (Array.isArray(res.etdSelectedIds)) store.etdSelectedIds = res.etdSelectedIds;
        store.etdBulkJob = res.etdBulkJob && res.etdBulkJob.active ? res.etdBulkJob : null;
        if (typeof res.etdLanguage === 'string') store.etdLanguage = res.etdLanguage;
        if (res.etdStats && typeof res.etdStats === 'object') store.etdStats = res.etdStats;
        store.etdSettings = normalizeSettings(res.etdSettings);
    }

    chrome.storage.onChanged.addListener(async (changes, areaName) => {
        if (areaName !== 'local') return;
        const patch = {};
        for (const [k, v] of Object.entries(changes)) {
            patch[k] = v.newValue;
        }
        applyStorageSnapshot(patch);
        if (changes.etdLanguage && window.ETDi18n) {
            await window.ETDi18n.setLanguage(store.etdLanguage || 'auto');
        }
        renderAll();
    });

    chrome.storage.local.get(
        [
            'etdVisible',
            'etdProtectedIds',
            'etdProtectedMeta',
            'etdSelectedIds',
            'etdBulkJob',
            'etdLanguage',
            'etdStats',
            'etdSettings'
        ],
        async (res) => {
            applyStorageSnapshot(res);
            if (window.ETDi18n) {
                await window.ETDi18n.init(store.etdLanguage || 'auto');
            }
            bindEvents();
            renderAll();
        }
    );
})();
