(() => {
    const ICONS = {
        lock: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
        unlock: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
        trash: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
        close: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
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

    const STATUS_PATH_REGEX = /\/(?:status|statuses|post)\/(\d+)/i;

    const state = {
        isLocked: false,
        isVisible: true,
        isBusy: false
    };

    let panelEl = null;
    let lockBtn = null;
    let deleteBtn = null;
    let statusEl = null;
    let statusResetTimer = null;
    let injectRafId = null;

    function sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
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

    function syncUI() {
        if (!panelEl) return;
        panelEl.classList.toggle('etd-hidden', !state.isVisible);
        panelEl.classList.toggle('etd-locked', state.isLocked);
        document.body.classList.toggle('etd-unlocked', !state.isLocked);

        lockBtn.innerHTML = state.isLocked ? ICONS.lock : ICONS.unlock;
        lockBtn.title = state.isLocked ? 'Unlock' : 'Lock';
        lockBtn.setAttribute('aria-label', lockBtn.title);
        deleteBtn.disabled = state.isLocked || state.isBusy;

        if (!state.isBusy) {
            setStatus(state.isLocked ? 'Locked' : 'Ready');
        }
    }

    function saveState() {
        chrome.storage.local.set({
            etdLocked: state.isLocked,
            etdVisible: state.isVisible
        });
    }

    function getStatusId() {
        const match = window.location.pathname.match(STATUS_PATH_REGEX);
        return match ? match[1] : null;
    }

    function findCaretButton(container) {
        if (!container) return null;

        const direct = container.querySelector('[data-testid="caret"]');
        if (direct) return direct;

        const triggers = Array.from(
            container.querySelectorAll('button[aria-haspopup="menu"], [role="button"][aria-haspopup="menu"]')
        ).filter((el) => !el.closest('[role="group"]'));

        const labeled = triggers.find((el) => {
            const label = (el.getAttribute('aria-label') || '').trim().toLowerCase();
            return MORE_LABELS.has(label);
        });
        if (labeled) return labeled;

        const byAriaLabel = Array.from(
            container.querySelectorAll('button[aria-label], [role="button"][aria-label]')
        ).find((el) => {
            if (el.closest('[role="group"]')) return false;
            const label = (el.getAttribute('aria-label') || '').trim().toLowerCase();
            return MORE_LABELS.has(label);
        });
        if (byAriaLabel) return byAriaLabel;

        return triggers[0] || null;
    }

    function getTweetContainers(root = document) {
        const articles = Array.from(root.querySelectorAll('article[data-testid="tweet"]'));
        if (articles.length > 0) return articles;

        const byTestId = Array.from(root.querySelectorAll('[data-testid="tweet"]'));
        if (byTestId.length > 0) return byTestId;

        const container =
            root === document
                ? document.querySelector('[data-testid="primaryColumn"]') ||
                  document.querySelector('main') ||
                  document
                : root;
        const fallbackArticles = Array.from(container.querySelectorAll('article'));
        return fallbackArticles.filter((article) => Boolean(findCaretButton(article)));
    }

    function findOpenTweet() {
        const statusId = getStatusId();
        if (!statusId) return null;

        const scope =
            document.querySelector('[data-testid="primaryColumn"]') ||
            document.querySelector('main') ||
            document;

        // Strategy 1: Focal tweet marker used on status detail pages
        const focal = scope.querySelector(
            'article[data-testid="tweet"][tabindex="-1"], [data-testid="tweet"][tabindex="-1"]'
        );
        if (focal) return focal;

        const tweets = getTweetContainers(scope);
        if (tweets.length === 0) return null;

        // Strategy 2: Tweet containing a link to the current status/post ID
        const byStatusLink = tweets.find((tweet) =>
            Boolean(tweet.querySelector(`a[href*="/status/${statusId}"], a[href*="/post/${statusId}"]`))
        );
        if (byStatusLink) return byStatusLink;

        // Strategy 3: Tweet containing an analytics link (shown on own open posts)
        const byAnalytics = tweets.find((tweet) =>
            Boolean(tweet.querySelector('a[href*="/analytics"]'))
        );
        if (byAnalytics) return byAnalytics;

        // Strategy 4: Single visible tweet on the page
        if (tweets.length === 1) return tweets[0];

        // Strategy 5: Last tweet appearing before the inline reply composer
        const composer = scope.querySelector(
            '[data-testid="tweetTextarea_0"], [data-testid="inline_reply_offscreen"]'
        );
        if (composer) {
            const beforeComposer = tweets.filter((tweet) =>
                Boolean(tweet.compareDocumentPosition(composer) & Node.DOCUMENT_POSITION_FOLLOWING)
            );
            if (beforeComposer.length > 0) {
                return beforeComposer[beforeComposer.length - 1];
            }
        }

        // Strategy 6: Fallback to the first tweet container in the primary column
        return tweets[0];
    }

    function findDeleteMenuItem() {
        const items = Array.from(document.querySelectorAll('[role="menuitem"]'));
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
            document.querySelectorAll('[role="dialog"] button, [aria-modal="true"] button, [role="dialog"] [role="button"], [aria-modal="true"] [role="button"]')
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

    async function runDeleteSequence(article) {
        if (state.isLocked) {
            setStatus('Unlock first', true, 1600);
            return;
        }
        if (state.isBusy) return;

        const caret = findCaretButton(article);
        if (!caret) {
            setStatus('Menu not found', true, 2000);
            return;
        }

        clearStatusTimer();
        state.isBusy = true;
        syncUI();
        setStatus('Deleting...');

        let hadError = false;
        try {
            caret.click();

            const menuReady = await waitForCondition(() => document.querySelector('[role="menuitem"]'), 2500);
            if (!menuReady) {
                hadError = true;
                setStatus('Menu did not open', true);
                return;
            }

            await sleep(80);
            const deleteOption = findDeleteMenuItem();
            if (!deleteOption) {
                document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, bubbles: true }));
                hadError = true;
                setStatus('Delete option not found', true);
                return;
            }

            deleteOption.click();

            const confirmBtn = await waitForCondition(findConfirmButton, 2500);
            if (!confirmBtn) {
                hadError = true;
                setStatus('Confirmation dialog did not open', true);
                return;
            }

            await sleep(80);
            confirmBtn.click();
            setStatus('Deleted');
        } finally {
            state.isBusy = false;
            clearStatusTimer();
            statusResetTimer = setTimeout(() => {
                statusResetTimer = null;
                syncUI();
            }, hadError ? 2200 : 1200);
        }
    }

    function createPanel() {
        if (document.getElementById('etd-panel')) return;

        panelEl = document.createElement('div');
        panelEl.id = 'etd-panel';

        lockBtn = document.createElement('button');
        lockBtn.id = 'etd-lock-btn';
        lockBtn.type = 'button';
        lockBtn.className = 'etd-btn';
        lockBtn.addEventListener('click', () => {
            state.isLocked = !state.isLocked;
            saveState();
            syncUI();
        });

        deleteBtn = document.createElement('button');
        deleteBtn.id = 'etd-delete-btn';
        deleteBtn.type = 'button';
        deleteBtn.className = 'etd-btn etd-danger';
        deleteBtn.innerHTML = ICONS.trash;
        deleteBtn.title = 'Delete Open Post';
        deleteBtn.setAttribute('aria-label', 'Delete Open Post');
        deleteBtn.addEventListener('click', () => {
            const target = findOpenTweet();
            if (!target) {
                setStatus('Open a post or use card icon', true, 2200);
                return;
            }
            runDeleteSequence(target);
        });

        statusEl = document.createElement('span');
        statusEl.id = 'etd-status';

        const closeBtn = document.createElement('button');
        closeBtn.id = 'etd-close-btn';
        closeBtn.type = 'button';
        closeBtn.className = 'etd-btn etd-close';
        closeBtn.innerHTML = ICONS.close;
        closeBtn.title = 'Hide Panel';
        closeBtn.setAttribute('aria-label', 'Hide Panel');
        closeBtn.addEventListener('click', () => {
            state.isVisible = false;
            saveState();
            syncUI();
        });

        panelEl.append(lockBtn, deleteBtn, statusEl, closeBtn);
        document.body.appendChild(panelEl);
        syncUI();
    }

    function injectInlineButtons() {
        const articles = getTweetContainers();
        for (const article of articles) {
            if (article.querySelector('.etd-inline-del')) continue;

            const caret = findCaretButton(article);
            if (!caret) continue;

            const target = getInlineInsertionPoint(caret);
            if (!target) continue;

            const inlineBtn = document.createElement('button');
            inlineBtn.type = 'button';
            inlineBtn.className = 'etd-inline-del';
            inlineBtn.innerHTML = ICONS.trash;
            inlineBtn.title = 'Quick Delete';
            inlineBtn.setAttribute('aria-label', 'Quick Delete');

            inlineBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                runDeleteSequence(article);
            });

            target.container.insertBefore(inlineBtn, target.before);
        }
    }

    function scheduleInject() {
        if (injectRafId !== null) return;
        injectRafId = window.requestAnimationFrame(() => {
            injectRafId = null;
            injectInlineButtons();
        });
    }

    chrome.runtime.onMessage.addListener((msg) => {
        if (msg && msg.type === 'ETD_TOGGLE_PANEL') {
            state.isVisible = !state.isVisible;
            saveState();
            syncUI();
        }
    });

    chrome.storage.local.get(['etdLocked', 'etdVisible'], (res) => {
        state.isLocked = typeof res.etdLocked === 'boolean' ? res.etdLocked : false;
        state.isVisible = typeof res.etdVisible === 'boolean' ? res.etdVisible : true;
        createPanel();
        injectInlineButtons();
    });

    const observer = new MutationObserver(() => {
        scheduleInject();
    });
    observer.observe(document.body, { childList: true, subtree: true });
})();
