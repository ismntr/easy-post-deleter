(() => {
    const ICONS = {
        lock: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
        unlock: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
        trash: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
        check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><polyline points="8 12.5 11 15.5 16.5 9"/></svg>',
        empty: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/></svg>',
        stop: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>'
    };

    const DICT = {
        tr: {
            'nav.demo': 'Demo',
            'nav.install': 'Kurulum',
            'nav.faq': 'SSS',
            'nav.legal': 'Yasal',
            'nav.github': 'GitHub',
            'nav.download': 'İndir',
            'hero.subtitle': 'Saklamak istediklerini kilitle, gerisini tek tıkla veya toplu sil. %100 yerel, kodlama gerektirmez.',
            'hero.downloadBtn': 'Ücretsiz İndir (ZIP)',
            'stat.langs': 'DİL',
            'stat.limit': 'LİMİT',
            'stat.local': 'YEREL',
            'trends.title': 'Özellikler',
            'trend1.tag': '#GönderiKilidi',
            'trend1.sub': 'Korunan gönderi asla silinmez',
            'trend2.tag': '#HızLimitiKoruması',
            'trend2.sub': '4.5–7.5 sn · 40/15 dk mola · 3 hata',
            'trend3.tag': '#10DilDesteği',
            'trend3.sub': 'Düz metin .properties (i18n)',
            'trend4.tag': '#SıfırTakip',
            'trend4.sub': 'Yalnızca chrome.storage.local',
            'demo.header': 'Canlı Demo — Örnek Gönderiler',
            'demo.reset': 'Sıfırla',
            'demo.disclaimerText': 'Resmi olmayan araç, X ile bağlantılı değildir. Yalnızca kendi hesabınızda kişisel kullanım içindir. Silmeler geri alınamaz.',
            'demo.accept': 'Anladım',
            'demo.ready': 'Hazır',
            'demo.selected': '{0} seçili',
            'demo.waiting': 'Bekleniyor ({0}/{1})...',
            'demo.done': 'Tamamlandı: {0} silindi',
            'demo.stopped': 'Durduruldu',
            'demo.stop': 'Durdur',
            'demo.empty': 'Örnek gönderiler silindi. "Sıfırla" ile tekrar deneyin.',
            'demo.post1': 'Bu gönderi kilitli — silme ve seçim butonları otomatik olarak kapalı.',
            'demo.post2': 'Eski bir deneme gönderisi — işaretleyip toplu silebilirsiniz.',
            'demo.post3': 'Başka bir örnek — çöp kutusuyla tek tıkla silmeyi deneyin.',
            'install.title': '4 adımda kur',
            'install.subtitle': 'Chrome, Edge, Brave, Opera, Arc, Vivaldi',
            'install.copyBtn': 'Kopyala',
            'install.copied': 'Kopyalandı ✓',
            'install.urlHint': 'Güvenlik nedeniyle doğrudan tıklanmaz — kopyalayıp yeni sekmeye yapıştırın.',
            'step1.title': 'İndir & Çıkar',
            'step1.desc': 'ZIP\'i indir, klasöre çıkar. Tarayıcıya klasörü seç.',
            'step2.title': 'Eklentileri Aç',
            'step2.desc': 'Adresi kopyala, yeni sekmeye yapıştır, Enter.',
            'step3.title': 'Geliştirici Modu → Yükle',
            'step3.desc': 'Geliştirici modunu aç → Paketlenmemiş öğe yükle → klasörü seç.',
            'step4.title': 'X\'i Yenile & Başla',
            'step4.desc': 'x.com\'u yenile (F5 / Cmd+R), paneldeki uyarıyı onayla.',
            'mock.devMode': 'Geliştirici modu',
            'mock.loadUnpacked': 'Paketlenmemiş öğe yükle',
            'howto.title': 'Nasıl Kullanılır',
            'how1.t': 'Koru',
            'how1.d': 'Kilitli gönderide silme pasif olur.',
            'how2.t': 'Hızlı Sil',
            'how2.d': 'Tek tıkla gönderiyi siler.',
            'how3.t': 'Toplu Sil',
            'how3.d': 'Seç → çubuk doldukça güvenle siler.',
            'how4.t': 'Dil / Gizle',
            'how4.d': '10 dil seç veya × ile paneli gizle.',
            'i18n.title': 'i18n/*.properties',
            'faq.title': 'Sık Sorulan Sorular',
            'faq1.q': 'Verilerimi veya şifremi toplar mı?',
            'faq1.a': 'Hayır. Hiçbir sunucuya veri gitmez; tüm ayarlar yalnızca chrome.storage.local alanında saklanır.',
            'faq2.q': 'Silinen gönderiler geri alınabilir mi?',
            'faq2.a': 'Hayır. X silmeleri kalıcıdır. Toplu silmeden önce önemli gönderileri kilitleyin.',
            'faq3.q': 'chrome://extensions neden tıklanmıyor?',
            'faq3.a': 'Tarayıcılar güvenlik nedeniyle iç ayar linklerini engeller. Kopyala ile yapıştırın.',
            'faq4.q': 'Nasıl güncellerim?',
            'faq4.a': 'Yeni ZIP\'i aynı klasöre çıkarın, eklenti kartında Yenile (↻) basın.',
            'faq5.q': 'Yeni dil nasıl eklenir?',
            'faq5.a': 'i18n/i18n.properties dosyasını kopyalayıp çevirin ve languages.json\'a ekleyin.',
            'legal.badge': '⚠️ Yasal Uyarı',
            'legal.body': 'Resmi olmayan araçtır; X Corp. ile bağlantılı değildir. Yalnızca kendi hesabınızda kişisel kullanım içindir. Silmeler geri alınamaz; risk kullanıcıya aittir. MIT Lisansı ile "OLDUĞU GİBİ" sunulur.'
        },
        en: {
            'nav.demo': 'Demo',
            'nav.install': 'Install',
            'nav.faq': 'FAQ',
            'nav.legal': 'Legal',
            'nav.github': 'GitHub',
            'nav.download': 'Download',
            'hero.subtitle': 'Lock what you want to keep, delete the rest in one click or in bulk. 100% local, no coding.',
            'hero.downloadBtn': 'Free Download (ZIP)',
            'stat.langs': 'LANGS',
            'stat.limit': 'LIMIT',
            'stat.local': 'LOCAL',
            'trends.title': 'Features',
            'trend1.tag': '#PostLock',
            'trend1.sub': 'Protected posts can never be deleted',
            'trend2.tag': '#RateLimitSafe',
            'trend2.sub': '4.5–7.5s · 40/15m pause · 3 errors',
            'trend3.tag': '#10Languages',
            'trend3.sub': 'Plain-text .properties (i18n)',
            'trend4.tag': '#ZeroTracking',
            'trend4.sub': 'chrome.storage.local only',
            'demo.header': 'Live Demo — Sample Posts',
            'demo.reset': 'Reset',
            'demo.disclaimerText': 'Unofficial tool, not affiliated with X. Personal use on your own account only. Deletions are irreversible.',
            'demo.accept': 'I understand',
            'demo.ready': 'Ready',
            'demo.selected': '{0} selected',
            'demo.waiting': 'Waiting ({0}/{1})...',
            'demo.done': 'Done: {0} deleted',
            'demo.stopped': 'Stopped',
            'demo.stop': 'Stop',
            'demo.empty': 'Sample posts deleted. Click "Reset" to try again.',
            'demo.post1': 'This post is locked — select and delete stay automatically disabled.',
            'demo.post2': 'An old test post — check the box to bulk delete it.',
            'demo.post3': 'Another sample — try deleting in one click with the trash icon.',
            'install.title': 'Set up in 4 steps',
            'install.subtitle': 'Chrome, Edge, Brave, Opera, Arc, Vivaldi',
            'install.copyBtn': 'Copy',
            'install.copied': 'Copied ✓',
            'install.urlHint': 'Browsers block direct clicks — copy and paste into a new tab.',
            'step1.title': 'Download & Unzip',
            'step1.desc': 'Download the ZIP and extract the folder.',
            'step2.title': 'Open Extensions',
            'step2.desc': 'Copy the URL, paste in a new tab, press Enter.',
            'step3.title': 'Developer Mode → Load',
            'step3.desc': 'Turn on Developer mode → Load unpacked → pick the folder.',
            'step4.title': 'Refresh X & Start',
            'step4.desc': 'Refresh x.com (F5 / Cmd+R) and confirm the notice.',
            'mock.devMode': 'Developer mode',
            'mock.loadUnpacked': 'Load unpacked',
            'howto.title': 'How to Use',
            'how1.t': 'Protect',
            'how1.d': 'Locked posts disable deletion.',
            'how2.t': 'Quick Delete',
            'how2.d': 'Delete a post in one click.',
            'how3.t': 'Bulk Delete',
            'how3.d': 'Select → deletes after bar fills.',
            'how4.t': 'Language / Hide',
            'how4.d': '10 languages or hide with ×.',
            'i18n.title': 'i18n/*.properties',
            'faq.title': 'FAQ',
            'faq1.q': 'Does it collect my data or password?',
            'faq1.a': 'No. Zero external requests; settings stay solely in chrome.storage.local.',
            'faq2.q': 'Can deleted posts be recovered?',
            'faq2.a': 'No. X deletions are permanent. Lock important posts first.',
            'faq3.q': 'Why can\'t I click chrome://extensions?',
            'faq3.a': 'Browsers block internal URL clicks for security. Copy and paste it.',
            'faq4.q': 'How do I update?',
            'faq4.a': 'Extract the new ZIP over the same folder and click Reload (↻).',
            'faq5.q': 'How do I add a language?',
            'faq5.a': 'Copy i18n/i18n.properties, translate it, and add it to languages.json.',
            'legal.badge': '⚠️ Legal Notice',
            'legal.body': 'Unofficial tool, not affiliated with X Corp. Personal use on your own account only. Deletions are irreversible; use at your own risk. Provided "AS IS" under the MIT License.'
        }
    };

    let lang = localStorage.getItem('etdDocsLang') || (navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en');
    let demoAccepted = false;
    let demoBusy = false;
    let demoCancel = false;
    let demoPosts = [];

    function t(key, params = []) {
        const str = (DICT[lang] && DICT[lang][key]) || DICT.en[key] || key;
        return str.replace(/\{(\d+)\}/g, (m, i) => (params[Number(i)] !== undefined ? String(params[Number(i)]) : m));
    }

    function applyPageLanguage() {
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            el.textContent = t(el.getAttribute('data-i18n'));
        });
        const toggle = document.getElementById('lang-toggle');
        if (toggle) toggle.textContent = lang === 'tr' ? 'EN' : 'TR';
        const pill = document.getElementById('demo-lang-pill');
        if (pill) pill.textContent = lang.toUpperCase();
        renderDemo();
    }

    function resetDemo() {
        demoCancel = true;
        demoBusy = false;
        demoPosts = [
            { id: '1', key: 'demo.post1', time: '2h', initial: 'A', color: '#55acee', protected: true, selected: false },
            { id: '2', key: 'demo.post2', time: '1d', initial: 'A', color: '#3b94d9', protected: false, selected: false },
            { id: '3', key: 'demo.post3', time: '3d', initial: 'A', color: '#17bf63', protected: false, selected: false }
        ];
        const wrap = document.getElementById('demo-progress-wrap');
        if (wrap) wrap.classList.add('hidden');
        setDemoStatus(t('demo.ready'));
        renderDemo();
    }

    function setDemoStatus(text) {
        const el = document.getElementById('demo-status');
        if (el) el.textContent = text;
    }

    function renderDemo() {
        const feed = document.getElementById('demo-feed');
        const disclaimer = document.getElementById('demo-disclaimer');
        const bulkBtn = document.getElementById('demo-bulk-btn');
        if (!feed || !disclaimer || !bulkBtn) return;

        disclaimer.classList.toggle('hidden', demoAccepted);
        feed.innerHTML = '';

        if (demoPosts.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'demo-empty';
            empty.textContent = t('demo.empty');
            feed.appendChild(empty);
        } else {
            for (const post of demoPosts) {
                const card = document.createElement('article');
                card.className = 'demo-post';
                if (post.protected) card.classList.add('is-protected');
                if (post.selected) card.classList.add('is-selected');

                const avatar = document.createElement('div');
                avatar.className = 'demo-avatar';
                avatar.style.background = post.color;
                avatar.textContent = post.initial;

                const bodyWrap = document.createElement('div');
                bodyWrap.className = 'demo-post-body';

                const head = document.createElement('div');
                head.className = 'demo-post-head';

                const author = document.createElement('div');
                author.className = 'demo-author';
                author.innerHTML = `<span class="demo-author-name">Alex</span><span class="demo-author-handle">@alex_dev · ${post.time}</span>`;

                const actions = document.createElement('div');
                actions.className = 'demo-card-actions';

                const selBtn = document.createElement('button');
                selBtn.type = 'button';
                selBtn.className = `demo-icon-btn ${post.selected ? 'selected' : ''}`;
                selBtn.innerHTML = post.selected ? ICONS.check : ICONS.empty;
                selBtn.disabled = post.protected || demoBusy;
                selBtn.addEventListener('click', () => {
                    post.selected = !post.selected;
                    renderDemo();
                });

                const lockBtn = document.createElement('button');
                lockBtn.type = 'button';
                lockBtn.className = `demo-icon-btn ${post.protected ? 'protected' : ''}`;
                lockBtn.innerHTML = post.protected ? ICONS.lock : ICONS.unlock;
                lockBtn.disabled = demoBusy;
                lockBtn.addEventListener('click', () => {
                    post.protected = !post.protected;
                    if (post.protected) post.selected = false;
                    renderDemo();
                });

                const delBtn = document.createElement('button');
                delBtn.type = 'button';
                delBtn.className = 'demo-icon-btn del';
                delBtn.innerHTML = ICONS.trash;
                delBtn.disabled = !demoAccepted || post.protected || demoBusy;
                delBtn.addEventListener('click', () => {
                    demoPosts = demoPosts.filter((p) => p.id !== post.id);
                    setDemoStatus(t('demo.done', [1]));
                    renderDemo();
                });

                actions.append(selBtn, lockBtn, delBtn);
                head.append(author, actions);

                const text = document.createElement('p');
                text.className = 'demo-post-text';
                text.textContent = t(post.key);

                const meta = document.createElement('div');
                meta.className = 'demo-post-meta';
                meta.innerHTML = '<span>↩</span><span>⇄</span><span>★</span><span>•••</span>';

                bodyWrap.append(head, text, meta);
                card.append(avatar, bodyWrap);
                feed.appendChild(card);
            }
        }

        const selectedCount = demoPosts.filter((p) => p.selected && !p.protected).length;
        if (demoBusy) {
            bulkBtn.classList.remove('hidden');
            bulkBtn.classList.add('stopping');
            bulkBtn.disabled = false;
            bulkBtn.innerHTML = `${ICONS.stop}<span>${t('demo.stop')}</span>`;
        } else if (selectedCount > 0) {
            bulkBtn.classList.remove('hidden', 'stopping');
            bulkBtn.disabled = !demoAccepted;
            bulkBtn.innerHTML = `${ICONS.trash}<span>${selectedCount}</span>`;
            setDemoStatus(t('demo.selected', [selectedCount]));
        } else {
            bulkBtn.classList.add('hidden');
            bulkBtn.classList.remove('stopping');
            setDemoStatus(t('demo.ready'));
        }
    }

    function animateStepBar(durationMs) {
        return new Promise((resolve) => {
            const fill = document.getElementById('demo-step-fill');
            const start = Date.now();
            const tick = () => {
                if (demoCancel) return resolve(false);
                const pct = Math.min(100, ((Date.now() - start) / durationMs) * 100);
                if (fill) fill.style.width = `${pct}%`;
                if (pct >= 100) resolve(true);
                else setTimeout(tick, 50);
            };
            tick();
        });
    }

    async function runDemoBulk() {
        if (demoBusy) {
            demoCancel = true;
            return;
        }
        const queue = demoPosts.filter((p) => p.selected && !p.protected).map((p) => p.id);
        if (queue.length === 0 || !demoAccepted) return;

        demoBusy = true;
        demoCancel = false;

        const wrap = document.getElementById('demo-progress-wrap');
        const overallFill = document.getElementById('demo-overall-fill');
        const meta = document.getElementById('demo-progress-meta');
        if (wrap) wrap.classList.remove('hidden');

        let deleted = 0;
        const total = queue.length;
        renderDemo();

        for (let i = 0; i < queue.length; i++) {
            setDemoStatus(t('demo.waiting', [i + 1, total]));
            if (meta) meta.textContent = `${deleted}/${total}`;
            const ok = await animateStepBar(1100);
            if (!ok) break;

            demoPosts = demoPosts.filter((p) => p.id !== queue[i]);
            deleted += 1;
            const pct = Math.round((deleted / total) * 100);
            if (overallFill) overallFill.style.width = `${pct}%`;
            if (meta) meta.textContent = `${deleted}/${total} (${pct}%)`;
            renderDemo();
        }

        const wasCancelled = demoCancel;
        demoBusy = false;
        demoCancel = false;
        setDemoStatus(wasCancelled ? t('demo.stopped') : t('demo.done', [deleted]));
        renderDemo();

        setTimeout(() => {
            if (!demoBusy && wrap) {
                wrap.classList.add('hidden');
                const stepFill = document.getElementById('demo-step-fill');
                if (stepFill) stepFill.style.width = '0%';
                if (overallFill) overallFill.style.width = '0%';
            }
        }, 1800);
    }

    async function copyText(text) {
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
        }
    }

    function initEvents() {
        document.getElementById('lang-toggle')?.addEventListener('click', () => {
            lang = lang === 'tr' ? 'en' : 'tr';
            localStorage.setItem('etdDocsLang', lang);
            applyPageLanguage();
        });

        document.getElementById('demo-accept-btn')?.addEventListener('click', () => {
            demoAccepted = true;
            renderDemo();
        });

        document.getElementById('demo-bulk-btn')?.addEventListener('click', runDemoBulk);
        document.getElementById('demo-reset-btn')?.addEventListener('click', resetDemo);

        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.forEach((l) => l.classList.remove('active'));
                link.classList.add('active');
            });
        });

        const tabs = document.querySelectorAll('.url-tab');
        const urlCode = document.getElementById('selected-ext-url');
        const topbarUrl = document.getElementById('topbar-url-text');
        const mockAddr = document.getElementById('mock-addr-text');
        const copyBtn = document.getElementById('copy-url-btn');
        const topbarCopyBtn = document.getElementById('topbar-copy-btn');

        tabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                tabs.forEach((tEl) => tEl.classList.remove('active'));
                tab.classList.add('active');
                const url = tab.getAttribute('data-url');
                if (urlCode) urlCode.textContent = url;
                if (topbarUrl) topbarUrl.textContent = url;
                if (mockAddr) mockAddr.textContent = url;
            });
        });

        const triggerCopy = async () => {
            await copyText(urlCode?.textContent || 'chrome://extensions');
            if (copyBtn) {
                copyBtn.textContent = t('install.copied');
                setTimeout(() => {
                    copyBtn.textContent = t('install.copyBtn');
                }, 1600);
            }
            if (topbarCopyBtn) {
                topbarCopyBtn.classList.add('copied');
                setTimeout(() => {
                    topbarCopyBtn.classList.remove('copied');
                }, 1400);
            }
        };

        copyBtn?.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerCopy();
        });
        document.querySelector('.url-copy-row')?.addEventListener('click', triggerCopy);
        document.querySelector('.topbar-search')?.addEventListener('click', triggerCopy);
        document.querySelector('.mock-addr')?.addEventListener('click', triggerCopy);
    }

    initEvents();
    resetDemo();
    applyPageLanguage();
})();
