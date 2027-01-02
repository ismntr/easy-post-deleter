(() => {
    const ICONS = {
        lock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
        unlock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
        trash: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
        check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><polyline points="8 12.5 11 15.5 16.5 9"/></svg>',
        checkboxEmpty: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/></svg>',
        stop: '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>',
        clear: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
        close: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
        download: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
    };

    const DELETE_LABELS = new Set([
        'delete',
        'sil',
        'eliminar',
        'supprimer',
        'löschen',
        'elimina',
        'excluir',
        'apagar',
        'удалить',
        '削除',
        '삭제',
        '删除',
        '刪除',
        'verwijderen',
        'usuń',
        'حذف',
        'ta bort',
        'slet',
        'slett',
        'poista',
        'smazat',
        'törlés',
        'șterge',
        'διαγραφή',
        'xóa',
        'hapus',
        'ลบ'
    ]);

    const MORE_LABELS = new Set([
        'more',
        'more options',
        'post options',
        'more actions',
        'daha fazla',
        'más',
        'plus',
        'mehr',
        'altro',
        'mais',
        'ещё',
        'もっと見る',
        '더 보기',
        '更多',
        'meer',
        'więcej',
        'المزيد'
    ]);

    const BOOST_LABELS = new Set([
        'boost',
        'promote',
        'öne çıkar',
        'tanıt',
        'impulsar',
        'promocionar',
        'booster',
        'promouvoir',
        'bewerben',
        'boosten',
        'turbinar',
        'promover',
        'продвигать',
        'プロモート',
        'ブースト',
        '홍보',
        '推广',
        'ترويج'
    ]);

    const STATUS_PATH_REGEX = /\/(?:status|statuses|post)\/(\d+)/i;

    // Conservative pacing aligned with X's ~50 deletions / 15 min threshold
    const INITIAL_LEAD_MS = 2500;
    const MIN_DELAY_MS = 4500;
    const MAX_DELAY_MS = 7500;
    const COOLDOWN_BATCH_SIZE = 40;
    const COOLDOWN_MS = 15 * 60 * 1000;
    const MAX_CONSECUTIVE_FAILURES = 3;

    const UNREPOST_LABELS = new Set([
        'undo repost',
        'undo retweet',
        'reposted',
        'yeniden gönderiyi geri al',
        'yeniden gönderildi',
        'deshacer republicación',
        'annuler la republication',
        'repost rückgängig machen',
        'desfazer republicação',
        'отменить репост',
        'إلغاء إعادة النشر',
        'リポストを取り消す',
        '取消转帖'
    ]);

    const UNLIKE_LABELS = new Set([
        'unlike',
        'liked',
        'remove like',
        'beğeniyi kaldır',
        'beğenildi',
        'ya no me gusta',
        'je n\'aime plus',
        'gefällt mir nicht mehr',
        'descurtir',
        'убрать отметку «нравится»',
        'إلغاء الإعجاب',
        'いいねを取り消す',
        '取消喜欢'
    ]);

    const DEFAULT_SETTINGS = {
        minDelaySec: 4.5,
        maxDelaySec: 7.5,
        cooldownBatch: 40,
        autoBackup: 'off'
    };

    const STORAGE_KEYS = {
        visible: 'etdVisible',
        protectedIds: 'etdProtectedIds',
        protectedMeta: 'etdProtectedMeta',
        selectedIds: 'etdSelectedIds',
        bulkJob: 'etdBulkJob',
        language: 'etdLanguage',
        disclaimerAccepted: 'etdDisclaimerAccepted',
        stats: 'etdStats',
        settings: 'etdSettings',
        actionMode: 'etdActionMode'
    };

    const state = {
        isVisible: true,
        isBusy: false,
        protectedIds: new Set(),
        protectedMeta: {},
        selectedIds: new Set(),
        activeJob: null,
        bulkCancelRequested: false,
        lastUrl: window.location.href,
        currentOpenTweetId: null,
        isLangMenuOpen: false,
        disclaimerAccepted: false,
        actionMode: 'delete',
        lastSelectedTweetId: null,
        settings: { ...DEFAULT_SETTINGS }
    };

    const containerBarMap = new WeakMap();
    const containerIdCache = new WeakMap();
    const perfStats = { scans: 0, totalMs: 0, lastMs: 0 };

    let panelEl = null;
    let lockBtn = null;
    let deleteBtn = null;
    let backupBtn = null;
    let modeBadgeEl = null;
    let bulkBtn = null;
    let clearBtn = null;
    let langBtn = null;
    let langMenu = null;
    let disclaimerEl = null;
    let disclaimerTextEl = null;
    let disclaimerAcceptBtn = null;
    let statusEl = null;
    let progressWrap = null;
    let stepFill = null;
    let overallFill = null;
    let progressMeta = null;

    let statusResetTimer = null;
    let progressHideTimer = null;
    let refreshScheduled = false;
    let isBulkLoopRunning = false;
    let primaryObserver = null;
    let observedRoot = null;

    function t(key, params = []) {
        if (window.ETDi18n && typeof window.ETDi18n.t === 'function') {
            return window.ETDi18n.t(key, params);
        }
        return key;
    }

    function sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function formatCountdown(ms) {
        const totalSec = Math.max(0, Math.ceil(ms / 1000));
        if (totalSec >= 60) {
            const m = Math.floor(totalSec / 60);
            const s = totalSec % 60;
            return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        }
        return `${totalSec}s`;
    }

    function waitForCondition(getter, timeout = 2500) {
        return new Promise((resolve) => {
            const initial = getter();
            if (initial) return resolve(initial);

            const start = Date.now();
            const timer = setInterval(() => {
                const result = getter();
                if (result) {
                    clearInterval(timer);
                    resolve(result);
                } else if (Date.now() - start >= timeout) {
                    clearInterval(timer);
                    resolve(null);
                }
            }, 60);
        });
    }

    function clearStatusTimer() {
        if (statusResetTimer !== null) {
            clearTimeout(statusResetTimer);
            statusResetTimer = null;
        }
    }

    function clearProgressHideTimer() {
        if (progressHideTimer !== null) {
            clearTimeout(progressHideTimer);
            progressHideTimer = null;
        }
    }

    function setStatus(text, isError = false, autoResetMs = 0) {
        if (!statusEl) return;
        clearStatusTimer();
        statusEl.textContent = text;
        statusEl.classList.toggle('etd-error', isError);

        if (autoResetMs > 0) {
            statusResetTimer = setTimeout(() => {
                statusResetTimer = null;
                syncUI();
            }, autoResetMs);
        }
    }

    function saveVisible() {
        chrome.storage.local.set({ [STORAGE_KEYS.visible]: state.isVisible });
    }

    function saveLanguage(langCode) {
        chrome.storage.local.set({ [STORAGE_KEYS.language]: langCode });
    }

    function saveDisclaimerAccepted() {
        chrome.storage.local.set({ [STORAGE_KEYS.disclaimerAccepted]: true });
    }

    function normalizeSettings(raw) {
        const min = Math.max(3, Math.min(30, Number(raw?.minDelaySec) || DEFAULT_SETTINGS.minDelaySec));
        const max = Math.max(min + 1, Math.min(60, Number(raw?.maxDelaySec) || DEFAULT_SETTINGS.maxDelaySec));
        const batch = Math.max(10, Math.min(50, Math.round(Number(raw?.cooldownBatch) || DEFAULT_SETTINGS.cooldownBatch)));
        const autoBackup = ['off', 'json', 'csv'].includes(raw?.autoBackup) ? raw.autoBackup : 'off';
        return { minDelaySec: min, maxDelaySec: max, cooldownBatch: batch, autoBackup };
    }

    function detectPageTheme() {
        const bg = window.getComputedStyle(document.body).backgroundColor || '';
        const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (!m) return 'dark';
        const r = Number(m[1]);
        const g = Number(m[2]);
        const b = Number(m[3]);
        const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        if (luminance > 180) return 'light';
        if (luminance > 12) return 'dim';
        return 'dark';
    }

    function syncTheme() {
        if (!panelEl) return;
        const theme = detectPageTheme();
        if (panelEl.dataset.theme !== theme) {
            panelEl.dataset.theme = theme;
        }
    }

    function csvCell(value) {
        const str = String(value ?? '').replace(/"/g, '""');
        return `"${str}"`;
    }

    function downloadQueueBackup(queue, format = 'json') {
        const ids = Array.isArray(queue) && queue.length > 0 ? queue : Array.from(state.selectedIds);
        if (ids.length === 0) return;

        const rows = ids.map((id) => {
            const el = findTweetElementById(id);
            const snippet = el ? extractTweetSnippet(el) : '';
            return {
                id,
                url: `https://x.com/i/status/${id}`,
                snippet,
                backedUpAt: new Date().toISOString()
            };
        });

        let blob;
        let filename;
        const stamp = new Date().toISOString().slice(0, 10);
        if (format === 'csv') {
            const header = 'id,url,snippet,backedUpAt';
            const body = rows.map((r) => [csvCell(r.id), csvCell(r.url), csvCell(r.snippet), csvCell(r.backedUpAt)].join(','));
            blob = new Blob([[header, ...body].join('\n')], { type: 'text/csv;charset=utf-8' });
            filename = `easy-post-deleter-backup-${stamp}.csv`;
        } else {
            blob = new Blob(
                [JSON.stringify({ exportedAt: new Date().toISOString(), mode: state.actionMode, count: rows.length, posts: rows }, null, 2)],
                { type: 'application/json' }
            );
            filename = `easy-post-deleter-backup-${stamp}.json`;
        }

        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function getTodayKey() {
        const now = new Date();
        const y = now.getFullYear();
        const m = String(now.getMonth() + 1).padStart(2, '0');
        const d = String(now.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function saveProtectedIds() {
        chrome.storage.local.set({
            [STORAGE_KEYS.protectedIds]: Array.from(state.protectedIds),
            [STORAGE_KEYS.protectedMeta]: state.protectedMeta
        });
    }

    function extractTweetSnippet(container) {
        if (!container) return '';
        const textEl = container.querySelector('[data-testid="tweetText"], div[lang], p');
        let raw = '';
        if (textEl) {
            raw = textEl.textContent || '';
        } else {
            const clone = container.cloneNode(true);
            clone.querySelectorAll('.etd-card-actions, button, [role="group"], time').forEach((n) => n.remove());
            raw = clone.textContent || '';
        }
        const cleaned = raw.replace(/\s+/g, ' ').trim();
        return cleaned.length > 90 ? `${cleaned.slice(0, 87)}...` : cleaned;
    }

    function recordDeletionStat(tweetId) {
        chrome.storage.local.get([STORAGE_KEYS.stats], (res) => {
            const existing = res[STORAGE_KEYS.stats] && typeof res[STORAGE_KEYS.stats] === 'object'
                ? res[STORAGE_KEYS.stats]
                : { totalDeleted: 0, dailyDeleted: {}, recentHistory: [], lastDeletedAt: null };

            const today = getTodayKey();
            const daily = { ...(existing.dailyDeleted || {}) };
            daily[today] = (Number(daily[today]) || 0) + 1;

            // Keep only the last 30 days
            const sortedDays = Object.keys(daily).sort();
            if (sortedDays.length > 30) {
                for (const day of sortedDays.slice(0, sortedDays.length - 30)) {
                    delete daily[day];
                }
            }

            const nowIso = new Date().toISOString();
            const history = Array.isArray(existing.recentHistory) ? existing.recentHistory.slice() : [];
            if (tweetId) {
                history.unshift({
                    id: tweetId,
                    url: `https://x.com/i/status/${tweetId}`,
                    deletedAt: nowIso
                });
            }

            chrome.storage.local.set({
                [STORAGE_KEYS.stats]: {
                    totalDeleted: (Number(existing.totalDeleted) || 0) + 1,
                    dailyDeleted: daily,
                    recentHistory: history.slice(0, 30),
                    lastDeletedAt: nowIso
                }
            });
        });
    }

    function saveSelectedIds() {
        chrome.storage.local.set({
            [STORAGE_KEYS.selectedIds]: Array.from(state.selectedIds)
        });
    }

    function saveBulkJob(job) {
        state.activeJob = job;
        if (job) {
            chrome.storage.local.set({ [STORAGE_KEYS.bulkJob]: job });
        } else {
            chrome.storage.local.remove(STORAGE_KEYS.bulkJob);
        }
    }

    function getStatusIdFromUrl() {
        const match = window.location.pathname.match(STATUS_PATH_REGEX);
        return match ? match[1] : null;
    }

    function extractStatusIdFromValue(value) {
        if (!value || typeof value !== 'string') return null;
        const match = value.match(STATUS_PATH_REGEX);
        return match ? match[1] : null;
    }

    function findCaretButtonsIn(node) {
        if (!node || typeof node.querySelectorAll !== 'function') return [];

        const seen = new Set();
        const add = (el) => {
            if (el && !seen.has(el)) seen.add(el);
        };

        node.querySelectorAll('[data-testid="caret"]').forEach(add);

        const menuTriggers = Array.from(
            node.querySelectorAll('button[aria-haspopup="menu"], [role="button"][aria-haspopup="menu"]')
        ).filter((el) => !el.closest('[role="group"]'));

        const labeledTriggers = menuTriggers.filter((el) => {
            const label = (el.getAttribute('aria-label') || '').trim().toLowerCase();
            return MORE_LABELS.has(label);
        });
        (labeledTriggers.length > 0 ? labeledTriggers : menuTriggers).forEach(add);

        if (seen.size === 0) {
            node.querySelectorAll('button[aria-label], [role="button"][aria-label]').forEach((el) => {
                if (el.closest('[role="group"]')) return;
                const label = (el.getAttribute('aria-label') || '').trim().toLowerCase();
                if (MORE_LABELS.has(label)) add(el);
            });
        }

        return Array.from(seen);
    }

    function findCaretButton(container) {
        return findCaretButtonsIn(container)[0] || null;
    }

    function findBoostButton(container) {
        if (!container || typeof container.querySelector !== 'function') return null;

        const direct = Array.from(
            container.querySelectorAll('[data-testid="promoteButton"], a[href*="/quick_promote"], a[href*="/promote"]')
        ).find((el) => !el.closest('[role="group"]') && !el.classList.contains('etd-boost-del-pill'));
        if (direct) return direct;

        const candidates = Array.from(container.querySelectorAll('button, a, [role="button"]'));
        for (const el of candidates) {
            if (
                el.closest('[role="group"]') ||
                el.closest('.etd-card-actions') ||
                el.classList.contains('etd-boost-del-pill') ||
                (el.closest('[role="link"], [data-testid="quoteTweet"]') && el.closest('[role="link"], [data-testid="quoteTweet"]') !== container)
            ) {
                continue;
            }
            const text = (el.textContent || '').trim().toLowerCase();
            if (BOOST_LABELS.has(text)) {
                return el;
            }
        }
        return null;
    }

    function injectBoostReplacement(article) {
        if (!article || article.querySelector('.etd-boost-del-pill')) return false;
        const boostBtn = findBoostButton(article);
        if (!boostBtn || !boostBtn.parentElement) return false;

        const rect = boostBtn.getBoundingClientRect();
        const pillBtn = document.createElement('button');
        pillBtn.type = 'button';
        pillBtn.className = 'etd-boost-del-pill';
        pillBtn.textContent = t('btn.deleteShort');

        if (rect.height >= 26 && rect.height <= 44) {
            pillBtn.style.height = `${Math.round(rect.height)}px`;
        }
        if (rect.width >= 56 && rect.width <= 140) {
            pillBtn.style.minWidth = `${Math.round(rect.width)}px`;
        }

        const stopPress = (e) => e.stopPropagation();
        pillBtn.addEventListener('pointerdown', stopPress);
        pillBtn.addEventListener('mousedown', stopPress);
        pillBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const id = getTweetId(article) || article.querySelector('.etd-card-actions')?.getAttribute('data-etd-tweet-id');
            runPostAction(article, id);
        });

        boostBtn.classList.add('etd-replaced-boost');
        boostBtn.parentElement.insertBefore(pillBtn, boostBtn);
        return true;
    }

    function getTweetContainers(root = document) {
        const articles = Array.from(root.querySelectorAll('article[data-testid="tweet"]'));
        if (articles.length > 0) return articles;

        const byTestId = Array.from(root.querySelectorAll('[data-testid="tweet"]'));
        if (byTestId.length > 0) return byTestId;

        const scope =
            root === document
                ? document.querySelector('[data-testid="primaryColumn"]') ||
                  document.querySelector('main') ||
                  document
                : root;

        const fallbackArticles = Array.from(scope.querySelectorAll('article')).filter((article) =>
            Boolean(findCaretButton(article))
        );
        if (fallbackArticles.length > 0) return fallbackArticles;

        // Non-<article> x-web fallback: climb from status/time anchors to the nearest container with exactly 1 caret
        const candidates = new Set();
        const anchors = scope.querySelectorAll(
            'a[href*="/status/"], a[href*="/post/"], [data-href*="/status/"], [data-href*="/post/"], time'
        );

        for (const anchor of anchors) {
            if (anchor.closest('#etd-panel')) continue;
            let node = anchor.parentElement;
            let depth = 0;
            while (node && node !== scope && node !== document.body && node !== document.documentElement && depth < 12) {
                const carets = findCaretButtonsIn(node);
                if (carets.length === 1) {
                    candidates.add(node);
                    break;
                }
                if (carets.length > 1) break;
                node = node.parentElement;
                depth += 1;
            }
        }

        const list = Array.from(candidates);
        return list.filter((el) => !list.some((other) => other !== el && el.contains(other)));
    }

    function findOpenTweet() {
        const statusId = getStatusIdFromUrl();
        if (!statusId) return null;

        const scope =
            document.querySelector('[data-testid="primaryColumn"]') ||
            document.querySelector('main') ||
            document;

        const focal = scope.querySelector(
            'article[data-testid="tweet"][tabindex="-1"], [data-testid="tweet"][tabindex="-1"]'
        );
        if (focal) return focal;

        const tweets = getTweetContainers(scope);
        if (tweets.length === 0) return null;

        const byStatusLink = tweets.find((tweet) =>
            Boolean(
                tweet.querySelector(
                    `a[href*="/status/${statusId}"], a[href*="/post/${statusId}"], [data-href*="/status/${statusId}"], [data-href*="/post/${statusId}"]`
                )
            )
        );
        if (byStatusLink) return byStatusLink;

        const byAnalytics = tweets.find((tweet) => Boolean(tweet.querySelector('a[href*="/analytics"]')));
        if (byAnalytics) return byAnalytics;

        if (tweets.length === 1) return tweets[0];

        const composer = scope.querySelector(
            '[data-testid="tweetTextarea_0"], [data-testid="inline_reply_offscreen"], textarea'
        );
        if (composer) {
            const beforeComposer = tweets.filter((tweet) =>
                Boolean(tweet.compareDocumentPosition(composer) & Node.DOCUMENT_POSITION_FOLLOWING)
            );
            if (beforeComposer.length > 0) {
                return beforeComposer[beforeComposer.length - 1];
            }
        }

        return tweets[0];
    }

    function getTweetId(container) {
        if (!container) return null;

        const urlId = getStatusIdFromUrl();
        if (urlId && container === findOpenTweet()) {
            return urlId;
        }

        const timeAnchor = container.querySelector('a[href*="/status/"] time, a[href*="/post/"] time')?.closest('a');
        if (timeAnchor) {
            const id = extractStatusIdFromValue(timeAnchor.getAttribute('href'));
            if (id) return id;
        }

        const analyticsLink = container.querySelector('[href*="/analytics"]');
        if (analyticsLink) {
            const id = extractStatusIdFromValue(analyticsLink.getAttribute('href'));
            if (id) return id;
        }

        const links = Array.from(container.querySelectorAll('a[href], [data-href]'));
        for (const el of links) {
            const raw = el.getAttribute('href') || el.getAttribute('data-href');
            const id = extractStatusIdFromValue(raw);
            if (!id) continue;

            const quoteBox = el.closest('[role="link"], [data-testid="quoteTweet"]');
            const isInsideQuote = quoteBox && quoteBox !== container && container.contains(quoteBox);
            if (!isInsideQuote) return id;
        }

        return null;
    }

    function findTweetElementById(tweetId) {
        if (!tweetId) return null;

        const tweets = getTweetContainers();
        for (const tweet of tweets) {
            if (getTweetId(tweet) === tweetId) return tweet;
        }

        if (getStatusIdFromUrl() === tweetId) {
            return findOpenTweet();
        }

        return null;
    }

    function findDeleteMenuItem() {
        const items = Array.from(
            document.querySelectorAll(
                '[role="menuitem"], [role="menu"] button, [role="menu"] [role="button"], [role="listbox"] [role="option"]'
            )
        );
        return (
            items.find((item) => {
                const text = (item.textContent || '').trim().toLowerCase();
                if (DELETE_LABELS.has(text)) return true;

                const spans = Array.from(item.querySelectorAll('span'));
                return spans.some((span) => DELETE_LABELS.has((span.textContent || '').trim().toLowerCase()));
            }) || null
        );
    }

    function findConfirmButton() {
        const direct = document.querySelector('[data-testid="confirmationSheetConfirm"]');
        if (direct) return direct;

        const dialogButtons = Array.from(
            document.querySelectorAll(
                '[role="dialog"] button, [role="alertdialog"] button, [aria-modal="true"] button, [role="dialog"] [role="button"], [role="alertdialog"] [role="button"], [aria-modal="true"] [role="button"]'
            )
        );
        return (
            dialogButtons.find((btn) => {
                const text = (btn.textContent || '').trim().toLowerCase();
                return DELETE_LABELS.has(text);
            }) || null
        );
    }

    function isHorizontalFlex(el) {
        if (!el) return false;
        const style = window.getComputedStyle(el);
        return style.display.includes('flex') && style.flexDirection === 'row';
    }

    function getInlineInsertionPoint(caret) {
        const parent = caret.parentElement;
        if (!parent) return null;

        if (isHorizontalFlex(parent)) {
            return { container: parent, before: caret };
        }

        const grandParent = parent.parentElement;
        if (isHorizontalFlex(grandParent)) {
            return { container: grandParent, before: parent };
        }

        return { container: parent, before: caret };
    }

    function toggleProtectTweet(tweetId, container = null) {
        if (!tweetId) return;

        if (state.protectedIds.has(tweetId)) {
            state.protectedIds.delete(tweetId);
            delete state.protectedMeta[tweetId];
        } else {
            state.protectedIds.add(tweetId);
            const targetEl = container || findTweetElementById(tweetId);
            state.protectedMeta[tweetId] = {
                id: tweetId,
                url: `https://x.com/i/status/${tweetId}`,
                snippet: extractTweetSnippet(targetEl),
                savedAt: new Date().toISOString()
            };
            if (state.selectedIds.delete(tweetId)) {
                saveSelectedIds();
            }
        }

        saveProtectedIds();
        syncAllCardsUI();
        syncUI();
    }

    function toggleSelectTweet(tweetId, isShiftKey = false) {
        if (!tweetId || state.protectedIds.has(tweetId) || state.activeJob?.active) return;

        if (isShiftKey && state.lastSelectedTweetId && state.lastSelectedTweetId !== tweetId) {
            const containers = getTweetContainers();
            const orderedIds = containers
                .map((el) => containerIdCache.get(el) || getTweetId(el))
                .filter(Boolean);
            const fromIdx = orderedIds.indexOf(state.lastSelectedTweetId);
            const toIdx = orderedIds.indexOf(tweetId);
            if (fromIdx !== -1 && toIdx !== -1) {
                const start = Math.min(fromIdx, toIdx);
                const end = Math.max(fromIdx, toIdx);
                for (let i = start; i <= end; i++) {
                    const id = orderedIds[i];
                    if (id && !state.protectedIds.has(id)) {
                        state.selectedIds.add(id);
                    }
                }
                state.lastSelectedTweetId = tweetId;
                saveSelectedIds();
                syncAllCardsUI();
                syncUI();
                return;
            }
        }

        if (state.selectedIds.has(tweetId)) {
            state.selectedIds.delete(tweetId);
        } else {
            state.selectedIds.add(tweetId);
        }
        state.lastSelectedTweetId = tweetId;

        saveSelectedIds();
        syncAllCardsUI();
        syncUI();
    }

    function selectAllVisibleUnprotected() {
        if (state.activeJob?.active) return;
        const containers = getTweetContainers();
        let added = 0;
        for (const el of containers) {
            const id = containerIdCache.get(el) || getTweetId(el);
            if (!id || state.protectedIds.has(id) || state.selectedIds.has(id)) continue;
            state.selectedIds.add(id);
            added += 1;
        }
        if (added > 0) {
            saveSelectedIds();
            syncAllCardsUI();
            syncUI();
        }
    }

    function closeLangMenu() {
        state.isLangMenuOpen = false;
        if (langMenu) langMenu.classList.add('etd-hidden');
        if (langBtn) langBtn.setAttribute('aria-expanded', 'false');
    }

    function renderLangMenu() {
        if (!langMenu || !window.ETDi18n) return;

        const selected = window.ETDi18n.getSelectedLanguage();
        const active = window.ETDi18n.getActiveLanguage();
        const list = window.ETDi18n.getLanguages();

        langMenu.innerHTML = '';

        const autoItem = document.createElement('button');
        autoItem.type = 'button';
        autoItem.className = 'etd-lang-item';
        autoItem.classList.toggle('etd-lang-active', selected === 'auto');
        autoItem.textContent = t('btn.languageAuto', [active.toUpperCase()]);
        autoItem.addEventListener('click', async (e) => {
            e.stopPropagation();
            await applySelectedLanguage('auto');
        });
        langMenu.appendChild(autoItem);

        for (const lang of list) {
            const item = document.createElement('button');
            item.type = 'button';
            item.className = 'etd-lang-item';
            item.classList.toggle('etd-lang-active', selected === lang.code);

            const nameSpan = document.createElement('span');
            nameSpan.textContent = lang.name;

            const codeSpan = document.createElement('span');
            codeSpan.className = 'etd-lang-code';
            codeSpan.textContent = lang.code.toUpperCase();

            item.append(nameSpan, codeSpan);
            item.addEventListener('click', async (e) => {
                e.stopPropagation();
                await applySelectedLanguage(lang.code);
            });
            langMenu.appendChild(item);
        }
    }

    async function applySelectedLanguage(mode) {
        if (!window.ETDi18n) return;
        await window.ETDi18n.setLanguage(mode);
        saveLanguage(mode);
        if (panelEl) {
            panelEl.dir = window.ETDi18n.isRtl() ? 'rtl' : 'ltr';
        }
        closeLangMenu();
        renderLangMenu();
        syncAllCardsUI();
        syncUI();
    }

    function updateProgressUI({ visible = false, stepPercent = 0, overallPercent = 0, meta = '', cooldown = false }) {
        if (!progressWrap || !stepFill || !overallFill || !progressMeta) return;

        clearProgressHideTimer();
        progressWrap.classList.toggle('etd-hidden', !visible);
        panelEl.classList.toggle('etd-has-progress', visible);
        panelEl.classList.toggle('etd-cooldown', cooldown);

        stepFill.style.width = `${Math.max(0, Math.min(100, stepPercent))}%`;
        overallFill.style.width = `${Math.max(0, Math.min(100, overallPercent))}%`;
        progressMeta.textContent = meta;
    }

    function getOverallPercent(job) {
        if (!job || !job.total) return 0;
        const done = job.deleted + job.failed + job.skipped;
        return Math.round((done / job.total) * 100);
    }

    function getProgressMeta(job) {
        if (!job) return '';
        const done = job.deleted + job.failed + job.skipped;
        const pct = getOverallPercent(job);
        let text = `${done}/${job.total} (${pct}%)`;
        if (job.failed > 0) text += ` · ${t('progress.errors', [job.failed])}`;
        return text;
    }

    function waitWithStepBar(durationMs, labelBuilder, isCooldown = false) {
        return new Promise((resolve) => {
            const start = Date.now();
            const tick = () => {
                if (state.bulkCancelRequested) {
                    resolve(false);
                    return;
                }

                const elapsed = Date.now() - start;
                const remaining = Math.max(0, durationMs - elapsed);
                const pct = Math.min(100, (elapsed / durationMs) * 100);

                if (state.activeJob) {
                    updateProgressUI({
                        visible: true,
                        stepPercent: pct,
                        overallPercent: getOverallPercent(state.activeJob),
                        meta: getProgressMeta(state.activeJob),
                        cooldown: isCooldown
                    });
                }
                setStatus(labelBuilder(remaining));

                if (elapsed >= durationMs) {
                    resolve(true);
                } else {
                    setTimeout(tick, 100);
                }
            };
            tick();
        });
    }

    function refreshOpenTweetState() {
        const openEl = findOpenTweet();
        state.currentOpenTweetId = openEl ? getTweetId(openEl) : getStatusIdFromUrl();
    }

    function syncUI() {
        if (!panelEl) return;

        refreshOpenTweetState();

        const openId = state.currentOpenTweetId;
        const hasOpenPost = Boolean(openId);
        const isOpenProtected = hasOpenPost && state.protectedIds.has(openId);
        const isBulkActive = Boolean(state.activeJob?.active);
        const selectedCount = state.selectedIds.size;

        panelEl.dir = window.ETDi18n && window.ETDi18n.isRtl() ? 'rtl' : 'ltr';
        panelEl.classList.toggle('etd-hidden', !state.isVisible);
        panelEl.classList.toggle('etd-post-protected', isOpenProtected);
        syncTheme();

        if (modeBadgeEl) {
            const showMode = state.actionMode !== 'delete';
            modeBadgeEl.classList.toggle('etd-hidden', !showMode);
            if (showMode) {
                modeBadgeEl.textContent =
                    state.actionMode === 'unrepost' ? t('popup.modeUnrepost') : t('popup.modeUnlike');
            }
        }

        if (backupBtn) {
            backupBtn.classList.toggle('etd-hidden', selectedCount === 0 || isBulkActive);
            setBtnTitle(backupBtn, t('btn.backupQueue'));
        }

        if (!state.isVisible) {
            closeLangMenu();
        }

        if (disclaimerEl && disclaimerTextEl && disclaimerAcceptBtn) {
            disclaimerEl.classList.toggle('etd-hidden', state.disclaimerAccepted);
            disclaimerTextEl.textContent = t('disclaimer.text');
            disclaimerAcceptBtn.textContent = t('disclaimer.accept');
        }

        lockBtn.innerHTML = isOpenProtected ? ICONS.lock : ICONS.unlock;
        if (!hasOpenPost) {
            lockBtn.title = t('btn.openPostToProtect');
        } else {
            lockBtn.title = isOpenProtected ? t('btn.unprotectPost') : t('btn.protectPost');
        }
        lockBtn.setAttribute('aria-label', lockBtn.title);
        lockBtn.disabled = !hasOpenPost || isBulkActive;

        deleteBtn.disabled = !state.disclaimerAccepted || !hasOpenPost || isOpenProtected || state.isBusy || isBulkActive;
        if (!hasOpenPost) {
            deleteBtn.title = t('btn.openPostToDelete');
        } else if (isOpenProtected) {
            deleteBtn.title = t('btn.postProtected');
        } else {
            deleteBtn.title = t('btn.deleteOpenPost');
        }
        deleteBtn.setAttribute('aria-label', deleteBtn.title);

        if (isBulkActive) {
            bulkBtn.classList.remove('etd-hidden');
            bulkBtn.classList.add('etd-stopping');
            bulkBtn.disabled = false;
            bulkBtn.innerHTML = `${ICONS.stop}<span>${t('btn.stop')}</span>`;
            bulkBtn.title = t('btn.stop');
            clearBtn.classList.add('etd-hidden');
        } else if (selectedCount > 0) {
            bulkBtn.classList.remove('etd-hidden', 'etd-stopping');
            bulkBtn.disabled = !state.disclaimerAccepted;
            bulkBtn.innerHTML = `${ICONS.trash}<span>${selectedCount}</span>`;
            bulkBtn.title = t('btn.bulkDeleteTooltip', [selectedCount]);
            clearBtn.classList.remove('etd-hidden');
        } else {
            bulkBtn.classList.add('etd-hidden');
            bulkBtn.classList.remove('etd-stopping');
            bulkBtn.disabled = false;
            clearBtn.classList.add('etd-hidden');
        }

        clearBtn.title = t('btn.clearSelection');
        clearBtn.setAttribute('aria-label', clearBtn.title);

        if (langBtn && window.ETDi18n) {
            langBtn.textContent = window.ETDi18n.getActiveLanguage().toUpperCase();
            langBtn.title = t('btn.language');
            langBtn.setAttribute('aria-label', langBtn.title);
        }

        const closeBtn = panelEl.querySelector('#etd-close-btn');
        if (closeBtn) {
            closeBtn.title = t('btn.hidePanel');
            closeBtn.setAttribute('aria-label', closeBtn.title);
        }

        if (!state.isBusy && !isBulkActive) {
            if (isOpenProtected) {
                setStatus(t('status.protected'));
            } else if (selectedCount > 0) {
                setStatus(t('status.selected', [selectedCount]));
            } else {
                setStatus(t('status.ready'));
            }
        }
    }

    function setBtnIcon(btn, iconKey) {
        if (!btn || btn.dataset.icon === iconKey) return;
        btn.dataset.icon = iconKey;
        btn.innerHTML = ICONS[iconKey];
    }

    function setBtnTitle(btn, title) {
        if (!btn || btn.title === title) return;
        btn.title = title;
        btn.setAttribute('aria-label', title);
    }

    function syncCardUI(bar, container) {
        if (!bar) return;

        const tweetId = getTweetId(container) || bar.getAttribute('data-etd-tweet-id') || '';
        if (tweetId && bar.getAttribute('data-etd-tweet-id') !== tweetId) {
            bar.setAttribute('data-etd-tweet-id', tweetId);
        }

        const isProtected = Boolean(tweetId && state.protectedIds.has(tweetId));
        const isSelected = Boolean(tweetId && state.selectedIds.has(tweetId));
        const isBulkActive = Boolean(state.activeJob?.active);
        const isDetailPage = Boolean(getStatusIdFromUrl());
        bar.dataset.etdDetail = isDetailPage ? '1' : '0';

        const selectBtn = bar.querySelector('.etd-inline-select');
        const protectBtn = bar.querySelector('.etd-inline-lock');
        const delBtn = bar.querySelector('.etd-inline-del');

        if (selectBtn) {
            selectBtn.classList.toggle('etd-hidden', isDetailPage);
            setBtnIcon(selectBtn, isSelected ? 'check' : 'checkboxEmpty');
            selectBtn.classList.toggle('etd-is-selected', isSelected);
            selectBtn.disabled = !tweetId || isProtected || isBulkActive;
            setBtnTitle(
                selectBtn,
                !tweetId
                    ? t('card.postIdNotFound')
                    : isProtected
                        ? t('error.protectedPost')
                        : isSelected
                            ? t('card.unselectPost')
                            : t('card.selectPost')
            );
        }

        if (protectBtn) {
            setBtnIcon(protectBtn, isProtected ? 'lock' : 'unlock');
            protectBtn.classList.toggle('etd-is-protected', isProtected);
            protectBtn.disabled = !tweetId || isBulkActive;
            setBtnTitle(
                protectBtn,
                !tweetId
                    ? t('card.postIdNotFound')
                    : isProtected
                        ? t('card.unprotectPost')
                        : t('card.protectPost')
            );
        }

        const boostPill = container ? container.querySelector('.etd-boost-del-pill') : null;
        if (boostPill) {
            const shortLabel = t('btn.deleteShort');
            if (boostPill.textContent !== shortLabel) boostPill.textContent = shortLabel;
            boostPill.disabled = !state.disclaimerAccepted || isProtected || isBulkActive || state.isBusy;
            setBtnTitle(boostPill, isProtected ? t('error.protectedPost') : t('card.quickDelete'));
        }

        if (delBtn) {
            delBtn.classList.toggle('etd-hidden', Boolean(boostPill));
            delBtn.disabled = !state.disclaimerAccepted || isProtected || state.isBusy || isBulkActive;
            setBtnTitle(delBtn, isProtected ? t('error.protectedPost') : t('card.quickDelete'));
        }
    }

    function syncAllCardsUI() {
        const bars = document.querySelectorAll('.etd-card-actions');
        for (const bar of bars) {
            const owner = bar._etdOwner || bar.closest('article') || bar.parentElement;
            syncCardUI(bar, owner);
        }
    }

    async function runDeleteSequence(article, tweetId = null, options = {}) {
        const { silentStatus = false } = options;
        if (!state.disclaimerAccepted) {
            if (!silentStatus) setStatus(t('disclaimer.accept'), true, 1800);
            return { ok: false, reason: 'disclaimer_required' };
        }
        const resolvedId = tweetId || getTweetId(article);

        if (resolvedId && state.protectedIds.has(resolvedId)) {
            if (!silentStatus) setStatus(t('error.protectedPost'), true, 1800);
            return { ok: false, reason: 'protected' };
        }
        if (state.isBusy) {
            return { ok: false, reason: 'busy' };
        }

        const caret = findCaretButton(article);
        if (!caret) {
            if (!silentStatus) setStatus(t('error.menuNotFound'), true, 2000);
            return { ok: false, reason: 'no_caret' };
        }

        clearStatusTimer();
        state.isBusy = true;
        if (!silentStatus) syncUI();
        syncAllCardsUI();
        if (!silentStatus) setStatus(t('status.deleting'));

        let result = { ok: false, reason: 'unknown' };
        try {
            caret.click();

            const menuReady = await waitForCondition(
                () => document.querySelector('[role="menuitem"], [role="menu"] button, [role="menu"] [role="button"]'),
                2500
            );
            if (!menuReady) {
                if (!silentStatus) setStatus(t('error.menuDidNotOpen'), true);
                return { ok: false, reason: 'no_menu' };
            }

            await sleep(90);
            const deleteOption = findDeleteMenuItem();
            if (!deleteOption) {
                document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }));
                if (!silentStatus) setStatus(t('error.deleteOptionNotFound'), true);
                return { ok: false, reason: 'no_delete_option' };
            }

            deleteOption.click();

            const confirmBtn = await waitForCondition(findConfirmButton, 2500);
            if (!confirmBtn) {
                document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }));
                if (!silentStatus) setStatus(t('error.confirmDidNotOpen'), true);
                return { ok: false, reason: 'no_confirm' };
            }

            await sleep(90);
            confirmBtn.click();

            if (resolvedId && state.selectedIds.delete(resolvedId)) {
                saveSelectedIds();
            }
            recordDeletionStat(resolvedId);

            if (!silentStatus) setStatus(t('status.deleted'));
            result = { ok: true };
            return result;
        } finally {
            state.isBusy = false;
            syncAllCardsUI();
            if (!silentStatus) {
                clearStatusTimer();
                statusResetTimer = setTimeout(() => {
                    statusResetTimer = null;
                    syncUI();
                }, result.ok ? 1200 : 2200);
            }
        }
    }

    async function runUnrepostSequence(article, tweetId = null, options = {}) {
        const { silentStatus = false } = options;
        if (!state.disclaimerAccepted) {
            if (!silentStatus) setStatus(t('disclaimer.accept'), true, 1800);
            return { ok: false, reason: 'disclaimer_required' };
        }
        const resolvedId = tweetId || getTweetId(article);
        if (resolvedId && state.protectedIds.has(resolvedId)) {
            if (!silentStatus) setStatus(t('error.protectedPost'), true, 1800);
            return { ok: false, reason: 'protected' };
        }
        if (state.isBusy) return { ok: false, reason: 'busy' };

        let btn = article.querySelector('[data-testid="unretweet"]');
        if (!btn) {
            btn = Array.from(article.querySelectorAll('[role="group"] button[aria-label], [role="group"] [role="button"][aria-label]')).find((el) => {
                const label = (el.getAttribute('aria-label') || '').trim().toLowerCase();
                return Array.from(UNREPOST_LABELS).some((kw) => label.includes(kw));
            }) || null;
        }
        if (!btn) {
            if (!silentStatus) setStatus(t('error.unrepostNotFound'), true, 2000);
            return { ok: false, reason: 'no_repost_btn' };
        }

        clearStatusTimer();
        state.isBusy = true;
        if (!silentStatus) syncUI();
        syncAllCardsUI();
        let result = { ok: false, reason: 'unknown' };
        try {
            btn.click();
            const confirmBtn = await waitForCondition(() => {
                const direct = document.querySelector('[data-testid="unretweetConfirm"]');
                if (direct) return direct;
                return Array.from(document.querySelectorAll('[role="menuitem"]')).find((item) =>
                    UNREPOST_LABELS.has((item.textContent || '').trim().toLowerCase())
                ) || null;
            }, 2200);
            if (!confirmBtn) {
                document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }));
                if (!silentStatus) setStatus(t('error.confirmDidNotOpen'), true);
                return { ok: false, reason: 'no_confirm' };
            }
            await sleep(80);
            confirmBtn.click();
            if (resolvedId && state.selectedIds.delete(resolvedId)) saveSelectedIds();
            recordDeletionStat(resolvedId);
            if (!silentStatus) setStatus(t('status.unreposted'));
            result = { ok: true };
            return result;
        } finally {
            state.isBusy = false;
            syncAllCardsUI();
            if (!silentStatus) {
                clearStatusTimer();
                statusResetTimer = setTimeout(() => {
                    statusResetTimer = null;
                    syncUI();
                }, result.ok ? 1200 : 2200);
            }
        }
    }

    async function runUnlikeSequence(article, tweetId = null, options = {}) {
        const { silentStatus = false } = options;
        if (!state.disclaimerAccepted) {
            if (!silentStatus) setStatus(t('disclaimer.accept'), true, 1800);
            return { ok: false, reason: 'disclaimer_required' };
        }
        const resolvedId = tweetId || getTweetId(article);
        if (resolvedId && state.protectedIds.has(resolvedId)) {
            if (!silentStatus) setStatus(t('error.protectedPost'), true, 1800);
            return { ok: false, reason: 'protected' };
        }
        if (state.isBusy) return { ok: false, reason: 'busy' };

        let btn = article.querySelector('[data-testid="unlike"]');
        if (!btn) {
            btn = Array.from(article.querySelectorAll('[role="group"] button[aria-label], [role="group"] [role="button"][aria-label]')).find((el) => {
                const label = (el.getAttribute('aria-label') || '').trim().toLowerCase();
                return Array.from(UNLIKE_LABELS).some((kw) => label.includes(kw));
            }) || null;
        }
        if (!btn) {
            if (!silentStatus) setStatus(t('error.unlikeNotFound'), true, 2000);
            return { ok: false, reason: 'no_like_btn' };
        }

        clearStatusTimer();
        state.isBusy = true;
        if (!silentStatus) syncUI();
        syncAllCardsUI();
        try {
            btn.click();
            await sleep(120);
            if (resolvedId && state.selectedIds.delete(resolvedId)) saveSelectedIds();
            recordDeletionStat(resolvedId);
            if (!silentStatus) setStatus(t('status.unliked'));
            return { ok: true };
        } finally {
            state.isBusy = false;
            syncAllCardsUI();
            if (!silentStatus) {
                clearStatusTimer();
                statusResetTimer = setTimeout(() => {
                    statusResetTimer = null;
                    syncUI();
                }, 1200);
            }
        }
    }

    function runPostAction(article, tweetId = null, options = {}) {
        if (state.actionMode === 'unrepost') return runUnrepostSequence(article, tweetId, options);
        if (state.actionMode === 'unlike') return runUnlikeSequence(article, tweetId, options);
        return runDeleteSequence(article, tweetId, options);
    }

    async function startBulkDelete() {
        if (state.activeJob?.active || isBulkLoopRunning) {
            state.bulkCancelRequested = true;
            setStatus(t('status.stopping'));
            return;
        }
        if (!state.disclaimerAccepted) {
            setStatus(t('disclaimer.accept'), true, 1800);
            return;
        }

        const queue = Array.from(state.selectedIds).filter((id) => !state.protectedIds.has(id));
        if (queue.length === 0) {
            setStatus(t('error.noDeletableSelected'), true, 2000);
            return;
        }

        if (state.settings.autoBackup === 'json' || state.settings.autoBackup === 'csv') {
            downloadQueueBackup(queue, state.settings.autoBackup);
        }

        state.bulkCancelRequested = false;
        const job = {
            active: true,
            queue,
            total: queue.length,
            deleted: 0,
            failed: 0,
            skipped: 0,
            deletedSinceCooldown: 0,
            consecutiveFailures: 0,
            returnUrl: window.location.href
        };

        saveBulkJob(job);
        syncUI();
        syncAllCardsUI();
        runBulkJobLoop();
    }

    async function runBulkJobLoop() {
        if (isBulkLoopRunning || !state.activeJob?.active) return;
        isBulkLoopRunning = true;
        state.bulkCancelRequested = false;

        let pausedDueToErrors = false;
        const returnUrl = state.activeJob.returnUrl;

        try {
            while (state.activeJob?.active && state.activeJob.queue.length > 0 && !state.bulkCancelRequested) {
                const job = state.activeJob;
                const tweetId = job.queue[0];

                if (state.protectedIds.has(tweetId)) {
                    job.queue.shift();
                    job.skipped += 1;
                    state.selectedIds.delete(tweetId);
                    saveSelectedIds();
                    saveBulkJob(job);
                    continue;
                }

                const batchLimit = state.settings.cooldownBatch || COOLDOWN_BATCH_SIZE;
                if (job.deletedSinceCooldown >= batchLimit) {
                    const completedCooldown = await waitWithStepBar(
                        COOLDOWN_MS,
                        (remaining) => t('status.cooldown', [formatCountdown(remaining), job.deleted, job.total]),
                        true
                    );
                    if (!completedCooldown) break;
                    job.deletedSinceCooldown = 0;
                    saveBulkJob(job);
                }

                const nextIndex = job.deleted + job.failed + job.skipped + 1;
                const justNavigated = job.justNavigatedId === tweetId;
                if (justNavigated) {
                    job.justNavigatedId = null;
                    saveBulkJob(job);
                } else {
                    const minMs = (state.settings.minDelaySec || MIN_DELAY_MS / 1000) * 1000;
                    const maxMs = (state.settings.maxDelaySec || MAX_DELAY_MS / 1000) * 1000;
                    const delayMs =
                        job.deleted === 0 && job.failed === 0
                            ? INITIAL_LEAD_MS
                            : randomInt(minMs, maxMs);

                    const completedWait = await waitWithStepBar(
                        delayMs,
                        (remaining) => t('status.waiting', [formatCountdown(remaining), nextIndex, job.total]),
                        false
                    );
                    if (!completedWait) break;
                }

                let targetEl = findTweetElementById(tweetId);
                if (!targetEl) {
                    if (getStatusIdFromUrl() !== tweetId) {
                        job.justNavigatedId = tweetId;
                        saveBulkJob(job);
                        setStatus(t('status.openingProgress', [nextIndex, job.total]));
                        window.location.href = `${window.location.origin}/i/status/${tweetId}`;
                        return;
                    }
                    targetEl = await waitForCondition(() => findTweetElementById(tweetId), 4000);
                }

                updateProgressUI({
                    visible: true,
                    stepPercent: 100,
                    overallPercent: getOverallPercent(job),
                    meta: getProgressMeta(job),
                    cooldown: false
                });
                setStatus(t('status.deletingProgress', [nextIndex, job.total]));

                if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    await sleep(320);

                    const res = await runPostAction(targetEl, tweetId, { silentStatus: true });
                    if (res.ok) {
                        job.deleted += 1;
                        job.deletedSinceCooldown += 1;
                        job.consecutiveFailures = 0;
                        state.selectedIds.delete(tweetId);
                    } else if (res.reason === 'protected') {
                        job.skipped += 1;
                        state.selectedIds.delete(tweetId);
                    } else {
                        job.failed += 1;
                        job.consecutiveFailures += 1;
                    }
                } else {
                    job.failed += 1;
                    job.consecutiveFailures += 1;
                    state.selectedIds.delete(tweetId);
                }

                job.queue.shift();
                saveSelectedIds();
                saveBulkJob(job);
                syncAllCardsUI();

                updateProgressUI({
                    visible: true,
                    stepPercent: 0,
                    overallPercent: getOverallPercent(job),
                    meta: getProgressMeta(job),
                    cooldown: false
                });

                if (job.consecutiveFailures >= MAX_CONSECUTIVE_FAILURES) {
                    pausedDueToErrors = true;
                    break;
                }
            }

            const finishedJob = state.activeJob;
            const deletedCount = finishedJob?.deleted ?? 0;
            const totalCount = finishedJob?.total ?? 0;
            const summaryText = pausedDueToErrors
                ? t('error.pausedRateLimit')
                : state.bulkCancelRequested
                    ? t('status.stopped', [deletedCount, totalCount])
                    : t('status.done', [deletedCount]);

            saveBulkJob(null);
            state.bulkCancelRequested = false;

            syncAllCardsUI();
            syncUI();
            updateProgressUI({
                visible: true,
                stepPercent: 100,
                overallPercent: finishedJob ? getOverallPercent(finishedJob) : 100,
                meta: finishedJob ? getProgressMeta(finishedJob) : '',
                cooldown: false
            });
            setStatus(summaryText, pausedDueToErrors);

            progressHideTimer = setTimeout(() => {
                progressHideTimer = null;
                if (!state.activeJob?.active) {
                    updateProgressUI({ visible: false });
                    syncUI();
                }
            }, pausedDueToErrors ? 5000 : 2800);

            if (!pausedDueToErrors && returnUrl && window.location.href !== returnUrl) {
                setTimeout(() => {
                    if (!state.activeJob?.active) {
                        window.location.href = returnUrl;
                    }
                }, 1800);
            }
        } finally {
            isBulkLoopRunning = false;
        }
    }

    function createPanel() {
        if (document.getElementById('etd-panel')) return;

        panelEl = document.createElement('div');
        panelEl.id = 'etd-panel';

        langMenu = document.createElement('div');
        langMenu.id = 'etd-lang-menu';
        langMenu.className = 'etd-hidden';
        renderLangMenu();

        disclaimerEl = document.createElement('div');
        disclaimerEl.id = 'etd-disclaimer';
        disclaimerEl.className = 'etd-hidden';

        disclaimerTextEl = document.createElement('p');
        disclaimerTextEl.id = 'etd-disclaimer-text';

        disclaimerAcceptBtn = document.createElement('button');
        disclaimerAcceptBtn.id = 'etd-disclaimer-accept';
        disclaimerAcceptBtn.type = 'button';
        disclaimerAcceptBtn.addEventListener('click', () => {
            state.disclaimerAccepted = true;
            saveDisclaimerAccepted();
            syncAllCardsUI();
            syncUI();
        });

        disclaimerEl.append(disclaimerTextEl, disclaimerAcceptBtn);

        const mainRow = document.createElement('div');
        mainRow.id = 'etd-main-row';

        lockBtn = document.createElement('button');
        lockBtn.id = 'etd-lock-btn';
        lockBtn.type = 'button';
        lockBtn.className = 'etd-btn';
        lockBtn.addEventListener('click', () => {
            refreshOpenTweetState();
            if (!state.currentOpenTweetId) {
                setStatus(t('error.openPostFirst'), true, 1800);
                return;
            }
            toggleProtectTweet(state.currentOpenTweetId, findOpenTweet());
        });

        deleteBtn = document.createElement('button');
        deleteBtn.id = 'etd-delete-btn';
        deleteBtn.type = 'button';
        deleteBtn.className = 'etd-btn etd-danger';
        deleteBtn.innerHTML = ICONS.trash;
        deleteBtn.addEventListener('click', () => {
            const target = findOpenTweet();
            if (!target) {
                setStatus(t('error.openPostOrCard'), true, 2200);
                return;
            }
            runPostAction(target, state.currentOpenTweetId);
        });

        bulkBtn = document.createElement('button');
        bulkBtn.id = 'etd-bulk-btn';
        bulkBtn.type = 'button';
        bulkBtn.className = 'etd-pill-btn etd-hidden';
        bulkBtn.addEventListener('click', () => {
            startBulkDelete();
        });

        backupBtn = document.createElement('button');
        backupBtn.id = 'etd-backup-btn';
        backupBtn.type = 'button';
        backupBtn.className = 'etd-btn etd-close etd-hidden';
        backupBtn.innerHTML = ICONS.download;
        backupBtn.addEventListener('click', () => {
            downloadQueueBackup(Array.from(state.selectedIds), state.settings.autoBackup === 'csv' ? 'csv' : 'json');
        });

        modeBadgeEl = document.createElement('span');
        modeBadgeEl.id = 'etd-mode-badge';
        modeBadgeEl.className = 'etd-hidden';

        clearBtn = document.createElement('button');
        clearBtn.id = 'etd-clear-btn';
        clearBtn.type = 'button';
        clearBtn.className = 'etd-btn etd-close etd-hidden';
        clearBtn.innerHTML = ICONS.clear;
        clearBtn.addEventListener('click', () => {
            state.selectedIds.clear();
            saveSelectedIds();
            syncAllCardsUI();
            syncUI();
        });

        statusEl = document.createElement('span');
        statusEl.id = 'etd-status';

        langBtn = document.createElement('button');
        langBtn.id = 'etd-lang-btn';
        langBtn.type = 'button';
        langBtn.setAttribute('aria-haspopup', 'true');
        langBtn.setAttribute('aria-expanded', 'false');
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            state.isLangMenuOpen = !state.isLangMenuOpen;
            if (state.isLangMenuOpen) {
                renderLangMenu();
                langMenu.classList.remove('etd-hidden');
                langBtn.setAttribute('aria-expanded', 'true');
            } else {
                closeLangMenu();
            }
        });

        const closeBtn = document.createElement('button');
        closeBtn.id = 'etd-close-btn';
        closeBtn.type = 'button';
        closeBtn.className = 'etd-btn etd-close';
        closeBtn.innerHTML = ICONS.close;
        closeBtn.addEventListener('click', () => {
            state.isVisible = false;
            saveVisible();
            syncUI();
        });

        mainRow.append(lockBtn, deleteBtn, bulkBtn, backupBtn, clearBtn, modeBadgeEl, statusEl, langBtn, closeBtn);

        progressWrap = document.createElement('div');
        progressWrap.id = 'etd-progress-wrap';
        progressWrap.className = 'etd-hidden';

        const stepBar = document.createElement('div');
        stepBar.id = 'etd-step-bar';
        stepFill = document.createElement('div');
        stepFill.id = 'etd-step-fill';
        stepBar.appendChild(stepFill);

        const overallRow = document.createElement('div');
        overallRow.id = 'etd-overall-row';

        const overallBar = document.createElement('div');
        overallBar.id = 'etd-overall-bar';
        overallFill = document.createElement('div');
        overallFill.id = 'etd-overall-fill';
        overallBar.appendChild(overallFill);

        progressMeta = document.createElement('span');
        progressMeta.id = 'etd-progress-meta';

        overallRow.append(overallBar, progressMeta);
        progressWrap.append(stepBar, overallRow);

        panelEl.append(langMenu, disclaimerEl, mainRow, progressWrap);
        document.body.appendChild(panelEl);
        syncUI();
    }

    function injectInlineControls() {
        const t0 = performance.now();
        const articles = getTweetContainers();
        const isDetailKey = getStatusIdFromUrl() ? '1' : '0';
        for (const article of articles) {
            const replacedBoost = injectBoostReplacement(article);
            let existing = containerBarMap.get(article);
            if (!existing || !existing.isConnected) {
                existing = article.querySelector('.etd-card-actions');
                if (existing) containerBarMap.set(article, existing);
            }
            if (existing) {
                const cachedId = containerIdCache.get(article);
                const currentId = cachedId || getTweetId(article) || '';
                if (currentId) containerIdCache.set(article, currentId);
                const prevId = existing.getAttribute('data-etd-tweet-id') || '';
                if (replacedBoost || currentId !== prevId || existing.dataset.etdDetail !== isDetailKey) {
                    syncCardUI(existing, article);
                }
                continue;
            }

            const caret = findCaretButton(article);
            if (!caret) continue;

            const target = getInlineInsertionPoint(caret);
            if (!target) continue;

            const bar = document.createElement('div');
            bar.className = 'etd-card-actions';
            bar._etdOwner = article;

            const stopPress = (e) => e.stopPropagation();
            bar.addEventListener('pointerdown', stopPress);
            bar.addEventListener('mousedown', stopPress);

            const selectBtn = document.createElement('button');
            selectBtn.type = 'button';
            selectBtn.className = 'etd-inline-btn etd-inline-select';
            selectBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const id = containerIdCache.get(article) || getTweetId(article) || bar.getAttribute('data-etd-tweet-id');
                toggleSelectTweet(id, e.shiftKey);
            });

            const protectBtn = document.createElement('button');
            protectBtn.type = 'button';
            protectBtn.className = 'etd-inline-btn etd-inline-lock';
            protectBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const id = containerIdCache.get(article) || getTweetId(article) || bar.getAttribute('data-etd-tweet-id');
                toggleProtectTweet(id, article);
            });

            const delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'etd-inline-btn etd-inline-del';
            setBtnIcon(delBtn, 'trash');
            delBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const id = containerIdCache.get(article) || getTweetId(article) || bar.getAttribute('data-etd-tweet-id');
                runPostAction(article, id);
            });

            bar.append(selectBtn, protectBtn, delBtn);
            containerBarMap.set(article, bar);
            const resolvedId = getTweetId(article) || '';
            if (resolvedId) containerIdCache.set(article, resolvedId);
            syncCardUI(bar, article);
            target.container.insertBefore(bar, target.before);
        }

        const elapsed = performance.now() - t0;
        perfStats.scans += 1;
        perfStats.totalMs += elapsed;
        perfStats.lastMs = elapsed;
    }

    function getObserveRoot() {
        return document.querySelector('[data-testid="primaryColumn"]') || document.querySelector('main') || document.body;
    }

    function attachPrimaryObserver() {
        const nextRoot = getObserveRoot();
        if (nextRoot === observedRoot && primaryObserver) return;
        if (primaryObserver) primaryObserver.disconnect();
        observedRoot = nextRoot;

        primaryObserver = new MutationObserver((mutations) => {
            for (const m of mutations) {
                const target = m.target;
                if (
                    target &&
                    target.nodeType === 1 &&
                    (target.closest('#etd-panel') ||
                        target.closest('.etd-card-actions') ||
                        target.closest('.etd-boost-del-pill'))
                ) {
                    continue;
                }
                scheduleRefresh();
                return;
            }
        });
        primaryObserver.observe(observedRoot, { childList: true, subtree: true });
    }

    function scheduleRefresh() {
        if (refreshScheduled) return;
        refreshScheduled = true;
        const run = () => {
            refreshScheduled = false;
            attachPrimaryObserver();
            injectInlineControls();
            if (window.location.href !== state.lastUrl) {
                state.lastUrl = window.location.href;
                syncAllCardsUI();
                syncUI();
            } else {
                const prevId = state.currentOpenTweetId;
                refreshOpenTweetState();
                if (prevId !== state.currentOpenTweetId) {
                    syncUI();
                }
            }
        };
        if (typeof window.requestIdleCallback === 'function') {
            window.requestIdleCallback(run, { timeout: 120 });
        } else {
            window.requestAnimationFrame(run);
        }
    }

    function isEditableTarget(el) {
        if (!el || el.nodeType !== 1) return false;
        const tag = el.tagName;
        return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
    }

    document.addEventListener('click', (e) => {
        if (state.isLangMenuOpen && panelEl && !panelEl.contains(e.target)) {
            closeLangMenu();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && state.isLangMenuOpen) {
            closeLangMenu();
            return;
        }
        if (isEditableTarget(e.target)) return;

        // L toggles Protect/Lock on the currently open post detail page
        if ((e.key === 'l' || e.key === 'L') && !e.metaKey && !e.ctrlKey && !e.altKey) {
            refreshOpenTweetState();
            if (state.currentOpenTweetId) {
                e.preventDefault();
                toggleProtectTweet(state.currentOpenTweetId, findOpenTweet());
            }
            return;
        }

        // Ctrl/Cmd + Shift + A selects all visible unprotected posts on timeline
        if ((e.key === 'a' || e.key === 'A') && e.shiftKey && (e.ctrlKey || e.metaKey) && !getStatusIdFromUrl()) {
            e.preventDefault();
            selectAllVisibleUnprotected();
        }
    });

    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
        if (!msg) return;
        if (msg.type === 'ETD_TOGGLE_PANEL') {
            state.isVisible = !state.isVisible;
            saveVisible();
            syncUI();
            return;
        }
        if (msg.type === 'ETD_GET_DIAGNOSTICS') {
            const containers = getTweetContainers();
            const carets = findCaretButtonsIn(document);
            const boostCount = document.querySelectorAll('.etd-boost-del-pill, [data-testid="promoteButton"]').length;
            const avgMs = perfStats.scans > 0 ? Number((perfStats.totalMs / perfStats.scans).toFixed(2)) : 0;
            sendResponse({
                version: chrome.runtime.getManifest?.().version || '1.2.0',
                routeType: getStatusIdFromUrl() ? 'status_detail' : 'timeline',
                theme: detectPageTheme(),
                actionMode: state.actionMode,
                observeRoot: observedRoot ? observedRoot.tagName.toLowerCase() : 'none',
                containersFound: containers.length,
                caretsFound: carets.length,
                boostButtonsFound: boostCount,
                protectedCount: state.protectedIds.size,
                queuedCount: state.selectedIds.size,
                avgScanMs: avgMs,
                lastScanMs: Number(perfStats.lastMs.toFixed(2)),
                totalScans: perfStats.scans
            });
            return true;
        }
    });

    chrome.storage.onChanged.addListener(async (changes, areaName) => {
        if (areaName !== 'local') return;

        if (changes[STORAGE_KEYS.visible]) {
            state.isVisible = changes[STORAGE_KEYS.visible].newValue !== false;
        }
        if (changes[STORAGE_KEYS.protectedIds]) {
            const list = changes[STORAGE_KEYS.protectedIds].newValue;
            state.protectedIds = new Set(Array.isArray(list) ? list : []);
        }
        if (changes[STORAGE_KEYS.protectedMeta]) {
            const meta = changes[STORAGE_KEYS.protectedMeta].newValue;
            state.protectedMeta = meta && typeof meta === 'object' ? meta : {};
        }
        if (changes[STORAGE_KEYS.settings]) {
            state.settings = normalizeSettings(changes[STORAGE_KEYS.settings].newValue);
        }
        if (changes[STORAGE_KEYS.actionMode]) {
            const nextMode = changes[STORAGE_KEYS.actionMode].newValue;
            state.actionMode = ['delete', 'unrepost', 'unlike'].includes(nextMode) ? nextMode : 'delete';
        }
        if (changes[STORAGE_KEYS.selectedIds]) {
            const list = changes[STORAGE_KEYS.selectedIds].newValue;
            state.selectedIds = new Set(Array.isArray(list) ? list : []);
        }
        if (changes[STORAGE_KEYS.bulkJob]) {
            const nextJob = changes[STORAGE_KEYS.bulkJob].newValue;
            state.activeJob = nextJob && nextJob.active ? nextJob : null;
            if (!state.activeJob) {
                state.bulkCancelRequested = true;
            }
        }
        if (changes[STORAGE_KEYS.language] && window.ETDi18n) {
            const nextLang = changes[STORAGE_KEYS.language].newValue || 'auto';
            if (nextLang !== window.ETDi18n.getSelectedLanguage()) {
                await window.ETDi18n.setLanguage(nextLang);
                renderLangMenu();
            }
        }
        if (changes[STORAGE_KEYS.disclaimerAccepted]) {
            state.disclaimerAccepted = Boolean(changes[STORAGE_KEYS.disclaimerAccepted].newValue);
        }
        syncAllCardsUI();
        syncUI();
    });

    window.addEventListener('popstate', () => {
        scheduleRefresh();
    });

    chrome.storage.local.get(
        [
            STORAGE_KEYS.visible,
            STORAGE_KEYS.protectedIds,
            STORAGE_KEYS.protectedMeta,
            STORAGE_KEYS.selectedIds,
            STORAGE_KEYS.bulkJob,
            STORAGE_KEYS.language,
            STORAGE_KEYS.disclaimerAccepted,
            STORAGE_KEYS.settings,
            STORAGE_KEYS.actionMode
        ],
        async (res) => {
            state.isVisible = typeof res[STORAGE_KEYS.visible] === 'boolean' ? res[STORAGE_KEYS.visible] : true;
            state.protectedIds = new Set(Array.isArray(res[STORAGE_KEYS.protectedIds]) ? res[STORAGE_KEYS.protectedIds] : []);
            state.protectedMeta = res[STORAGE_KEYS.protectedMeta] && typeof res[STORAGE_KEYS.protectedMeta] === 'object'
                ? res[STORAGE_KEYS.protectedMeta]
                : {};
            state.selectedIds = new Set(Array.isArray(res[STORAGE_KEYS.selectedIds]) ? res[STORAGE_KEYS.selectedIds] : []);
            state.activeJob = res[STORAGE_KEYS.bulkJob] && res[STORAGE_KEYS.bulkJob].active ? res[STORAGE_KEYS.bulkJob] : null;
            state.disclaimerAccepted = Boolean(res[STORAGE_KEYS.disclaimerAccepted]);
            state.settings = normalizeSettings(res[STORAGE_KEYS.settings]);
            state.actionMode = ['delete', 'unrepost', 'unlike'].includes(res[STORAGE_KEYS.actionMode]) ? res[STORAGE_KEYS.actionMode] : 'delete';

            const savedLang = typeof res[STORAGE_KEYS.language] === 'string' ? res[STORAGE_KEYS.language] : 'auto';
            if (window.ETDi18n) {
                await window.ETDi18n.init(savedLang);
            }

            createPanel();
            injectInlineControls();
            attachPrimaryObserver();

            if (state.activeJob?.active && state.disclaimerAccepted) {
                runBulkJobLoop();
            }
        }
    );

    // Lightweight theme observer on body attributes only (never subtree)
    const themeObserver = new MutationObserver(() => syncTheme());
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ['style', 'class'] });

    // Re-attach primaryObserver if X swaps out <main> during SPA transitions
    const rootWatchObserver = new MutationObserver(() => {
        if (!observedRoot || !observedRoot.isConnected) {
            attachPrimaryObserver();
            scheduleRefresh();
        }
    });
    rootWatchObserver.observe(document.body, { childList: true });

    // Lightweight SPA route / root health check
    setInterval(() => {
        const betterRootReady =
            observedRoot === document.body && Boolean(document.querySelector('[data-testid="primaryColumn"], main'));
        if (!observedRoot || !observedRoot.isConnected || window.location.href !== state.lastUrl || betterRootReady) {
            attachPrimaryObserver();
            scheduleRefresh();
        }
    }, 1000);
})();
