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
            'nav.install': 'Kurulum',
            'nav.demo': 'Demo',
            'nav.safety': 'Güvenlik',
            'nav.faq': 'SSS',
            'nav.legal': 'Yasal',
            'nav.github': 'GitHub',
            'nav.download': 'İndir',
            'hero.badge': 'Resmi olmayan • Açık kaynak • Kişisel kullanım',
            'hero.title': 'X gönderilerinizi güvenle koruyun ve toplu silin.',
            'hero.subtitle': 'Saklamak istediğiniz gönderileri kilitleyin, silmek istediklerinizi seçin; eklenti hız limitine uyarak durum çubuğuyla tek tek silsin. Kodlama bilgisi gerekmez.',
            'hero.downloadBtn': 'Ücretsiz İndir (ZIP)',
            'hero.guideBtn': 'Kurulum Rehberi',
            'hero.trust1': '100% Yerel',
            'hero.trust2': 'Manifest V3',
            'hero.trust3': '10 Dil (i18n)',
            'hero.trust4': 'MIT Lisansı',
            'demo.header': 'Canlı Etkileşimli Demo — Örnek Gönderiler',
            'demo.reset': 'Sıfırla',
            'demo.disclaimerText': 'Resmi olmayan araç, X ile bağlantılı değildir. Yalnızca kendi hesabınızda kişisel kullanım içindir. Silmeler geri alınamaz.',
            'demo.accept': 'Anladım',
            'demo.ready': 'Hazır',
            'demo.selected': '{0} seçili',
            'demo.waiting': 'Bekleniyor ({0}/{1})...',
            'demo.done': 'Tamamlandı: {0} silindi',
            'demo.stopped': 'Durduruldu',
            'demo.stop': 'Durdur',
            'demo.empty': 'Tüm silinebilir örnek gönderiler silindi. "Sıfırla" ile tekrar deneyebilirsiniz.',
            'demo.post1': 'Bu önemli gönderi kilitli olduğu için silme ve seçim butonları otomatik olarak kapalıdır.',
            'demo.post2': 'Eski bir deneme gönderisi — seçim kutusunu işaretleyip toplu silebilirsiniz.',
            'demo.post3': 'Başka bir örnek gönderi — çöp kutusuyla tek tıkla veya toplu silmeyi deneyin.',
            'install.eyebrow': 'ADIM ADIM KURULUM',
            'install.title': 'Yazılım bilmeseniz bile 1 dakikada kurun',
            'install.subtitle': 'Chrome, Edge, Brave, Opera, Arc ve Vivaldi tarayıcılarının tamamında çalışır.',
            'install.copyBtn': 'Kopyala',
            'install.copied': 'Kopyalandı ✓',
            'install.urlHint': 'Tarayıcılar güvenlik nedeniyle bu linklere doğrudan tıklamayı engeller. Kopyalayıp yeni sekme adres çubuğuna yapıştırın.',
            'step1.title': 'ZIP dosyasını indirin ve çıkarın',
            'step1.desc': 'İndirdiğiniz .zip dosyasına sağ tıklayıp "Tümünü Ayıkla / Çıkar" deyin. Tarayıcıya ZIP dosyasını değil, çıkan klasörü vereceğiz.',
            'step2.title': 'Eklentiler sayfasını açın',
            'step2.desc': 'Yukarıdaki "Kopyala" butonuna basın, tarayıcıda yeni bir sekme açıp adres çubuğuna yapıştırın ve Enter\'a basın.',
            'step3.title': 'Geliştirici modunu açın',
            'step3.desc': 'Eklentiler sayfasının sağ üst köşesindeki "Geliştirici modu (Developer mode)" anahtarını açık konuma getirin.',
            'step4.title': 'Paketlenmemiş öğe yükle',
            'step4.desc': 'Sol üstte beliren "Paketlenmemiş öğe yükle (Load unpacked)" butonuna basın ve 1. adımda çıkardığınız klasörü seçin.',
            'step5.title': 'İzinleri onaylayın & sabitleyin',
            'step5.desc': 'Tarayıcı izin sorarsa onaylayın. Sağ üstteki yapboz (🧩) simgesinden Easy Tweet Deleter\'ı sabitleyebilirsiniz.',
            'step6.title': 'X\'i yenileyin ve onaylayın',
            'step6.desc': 'x.com sayfasını açın veya yenileyin (F5 / Cmd+R). Sağ alttaki panelde tek seferlik "Anladım" uyarısını onaylayıp kullanmaya başlayın.',
            'mock.extensions': 'Eklentiler',
            'mock.devMode': 'Geliştirici modu',
            'mock.loadUnpacked': 'Paketlenmemiş öğe yükle',
            'mock.packExt': 'Paketle',
            'mock.update': 'Güncelle',
            'features.eyebrow': 'NASIL ÇALIŞIR?',
            'features.title': 'Hesabınızı ve önemli gönderilerinizi koruyun',
            'feat1.title': 'Gönderi Bazlı Koruma',
            'feat1.desc': 'Asla silmek istemediğiniz gönderiyi kilitleyin. O gönderide silme ve seçim butonları otomatik pasif olur; yerel hafızada saklanır.',
            'feat2.title': 'Çoklu Seç & Toplu Sil',
            'feat2.desc': 'Profilinizde gezerken silmek istediklerinizi işaretleyin. Başlattığınızda durum çubuğu önce dolar, sonra silme gerçekleşir.',
            'feat3.title': 'Hız Limiti Koruması',
            'feat3.desc': 'Her silme arasında rastgele 4.5–7.5 sn bekler. Her 40 silmede 15 dk mola verir; art arda 3 hatada otomatik durur.',
            'feat4.title': '10 Dil & Kolay i18n',
            'feat4.desc': 'SAPUI5/Fiori tarzı düz metin .properties dosyalarıyla kod yazmadan yeni dil ekleyebilirsiniz. Arapça dahil RTL destekli.',
            'rate.title': 'X Hız Limiti Güvenlik Kuralları',
            'rate.r1': 'İlk silme öncesi başlangıç',
            'rate.r2': 'Silmeler arası rastgele bekleme',
            'rate.r3': 'Otomatik soğuma molası',
            'rate.r4': 'Ardışık hatada duraklatma',
            'i18n.title': 'Düz Metin Çeviri (i18n/*.properties)',
            'faq.eyebrow': 'SIK SORULAN SORULAR',
            'faq.title': 'Merak edilenler',
            'faq1.q': 'Bu eklenti verilerimi veya şifremi toplar mı?',
            'faq1.a': 'Hayır. Hiçbir harici sunucuya istek atılmaz, şifre veya çerez istenmez. Korunan/seçilen gönderi ID\'leri, dil tercihi ve onay durumu yalnızca tarayıcınızdaki chrome.storage.local alanında saklanır.',
            'faq2.q': 'Silinen gönderiler geri alınabilir mi?',
            'faq2.a': 'Hayır. X silinen gönderileri kalıcı olarak kaldırır. Toplu silmeden önce X Veri Arşivinizi indirmenizi ve saklamak istediğiniz gönderileri kilit ikonuyla korumanızı öneririz.',
            'faq3.q': 'chrome://extensions linki neden tıklanmıyor?',
            'faq3.a': 'Chrome, Edge ve Brave gibi tarayıcılar güvenlik gerekçesiyle web sayfalarından kendi iç ayar sayfalarına tıklanarak gidilmesine izin vermez. Yukarıdaki "Kopyala" butonunu kullanıp adres çubuğuna yapıştırabilirsiniz.',
            'faq4.q': 'Eklentiyi nasıl güncellerim?',
            'faq4.a': 'Yeni ZIP dosyasını indirip aynı klasörün üzerine çıkarın, ardından chrome://extensions sayfasında Easy Tweet Deleter kartındaki Yenile (↻) simgesine basın ve X sekmesini yenileyin.',
            'faq5.q': 'Yeni bir dil nasıl eklenir?',
            'faq5.a': 'i18n/i18n.properties dosyasını kopyalayıp çevirmenizi ve i18n/languages.json dosyasına tek bir satır eklemeniz yeterlidir. JavaScript kodu düzenlemeniz gerekmez.',
            'legal.badge': '⚠️ Yasal Uyarı ve Sorumluluk Reddi',
            'legal.body': 'Easy Tweet Deleter resmi olmayan, bağımsız ve açık kaynaklı bir araçtır. X Corp., X veya Twitter ile hiçbir bağlantısı, onayı veya sponsorluğu yoktur; tüm ticari markalar ilgili hak sahiplerine aittir. Yalnızca bireysel kullanıcıların kendi hesaplarındaki kendi gönderilerini kişisel amaçla yönetmesi içindir. X Hizmet Şartları\'na uyum, hız limitleri, hesap kısıtlamaları ve kalıcı veri kaybı riski tamamen kullanıcıya aittir. Yazılım MIT Lisansı kapsamında "OLDUĞU GİBİ" (AS IS) sunulur.',
            'footer.note': 'Yalnızca kişisel ve yerel kullanım • Dış sunucu veya takip yok'
        },
        en: {
            'nav.install': 'Install',
            'nav.demo': 'Demo',
            'nav.safety': 'Safety',
            'nav.faq': 'FAQ',
            'nav.legal': 'Legal',
            'nav.github': 'GitHub',
            'nav.download': 'Download',
            'hero.badge': 'Unofficial • Open Source • Personal Use',
            'hero.title': 'Protect important posts and bulk delete safely on X.',
            'hero.subtitle': 'Lock posts you want to keep forever, select the ones you want gone, and let the pacing bar delete them smoothly within X rate limits. No coding required.',
            'hero.downloadBtn': 'Free Download (ZIP)',
            'hero.guideBtn': 'Install Guide',
            'hero.trust1': '100% Local',
            'hero.trust2': 'Manifest V3',
            'hero.trust3': '10 Languages (i18n)',
            'hero.trust4': 'MIT License',
            'demo.header': 'Interactive Live Demo — Sample Posts',
            'demo.reset': 'Reset',
            'demo.disclaimerText': 'Unofficial tool, not affiliated with X. Personal use on your own account only. Deletions are irreversible.',
            'demo.accept': 'I understand',
            'demo.ready': 'Ready',
            'demo.selected': '{0} selected',
            'demo.waiting': 'Waiting ({0}/{1})...',
            'demo.done': 'Done: {0} deleted',
            'demo.stopped': 'Stopped',
            'demo.stop': 'Stop',
            'demo.empty': 'All deletable sample posts are gone. Click "Reset" to try again.',
            'demo.post1': 'Because this important post is locked, its delete and select buttons stay automatically disabled.',
            'demo.post2': 'An old test post — check the box to queue it for safe bulk deletion.',
            'demo.post3': 'Another sample post — delete instantly with the trash icon or bulk delete.',
            'install.eyebrow': 'STEP-BY-STEP INSTALL',
            'install.title': 'Install in 1 minute — no coding required',
            'install.subtitle': 'Works on Chrome, Edge, Brave, Opera, Arc, and Vivaldi.',
            'install.copyBtn': 'Copy',
            'install.copied': 'Copied ✓',
            'install.urlHint': 'Browsers block clicking internal extension URLs directly for security. Copy it and paste into a new tab\'s address bar.',
            'step1.title': 'Download & extract the ZIP',
            'step1.desc': 'Right-click the downloaded .zip file and choose "Extract All". You will select the extracted folder, not the .zip file.',
            'step2.title': 'Open the Extensions page',
            'step2.desc': 'Click "Copy" above, open a new tab, paste into the address bar, and press Enter.',
            'step3.title': 'Turn on Developer mode',
            'step3.desc': 'Toggle the "Developer mode" switch in the top-right corner of the Extensions page.',
            'step4.title': 'Click Load unpacked',
            'step4.desc': 'Click "Load unpacked" in the top-left corner and pick the folder you extracted in Step 1.',
            'step5.title': 'Approve permissions & pin',
            'step5.desc': 'Confirm any browser prompt. You can pin Easy Tweet Deleter from the toolbar puzzle icon (🧩).',
            'step6.title': 'Refresh X & confirm notice',
            'step6.desc': 'Open or refresh x.com (F5 / Cmd+R). Acknowledge the one-time notice in the floating panel and start using it.',
            'mock.extensions': 'Extensions',
            'mock.devMode': 'Developer mode',
            'mock.loadUnpacked': 'Load unpacked',
            'mock.packExt': 'Pack',
            'mock.update': 'Update',
            'features.eyebrow': 'HOW IT WORKS',
            'features.title': 'Keep your account and important posts safe',
            'feat1.title': 'Per-Post Protection',
            'feat1.desc': 'Lock any post you never want deleted. Its select and delete buttons disable automatically and persist locally.',
            'feat2.title': 'Multi-Select & Bulk Delete',
            'feat2.desc': 'Check posts while scrolling your profile. The pacing bar fills smoothly before each deletion.',
            'feat3.title': 'Rate-Limit Safety',
            'feat3.desc': 'Waits 4.5–7.5s between deletions, pauses 15 min after every 40 deletions, and auto-stops after 3 errors.',
            'feat4.title': '10 Languages & Easy i18n',
            'feat4.desc': 'SAPUI5/Fiori-style plain-text .properties bundles let anyone add a language without touching JS. RTL supported.',
            'rate.title': 'X Rate-Limit Safety Rules',
            'rate.r1': 'Initial lead bar before first delete',
            'rate.r2': 'Random delay between deletions',
            'rate.r3': 'Automatic cooldown pause',
            'rate.r4': 'Auto-pause on consecutive errors',
            'i18n.title': 'Plain-Text Translations (i18n/*.properties)',
            'faq.eyebrow': 'FAQ',
            'faq.title': 'Common questions',
            'faq1.q': 'Does this extension collect my data or password?',
            'faq1.a': 'No. It makes zero external network requests and never asks for credentials or cookies. Protected/selected IDs, language, and notice state stay solely in chrome.storage.local.',
            'faq2.q': 'Can deleted posts be recovered?',
            'faq2.a': 'No. Deleting a post on X is permanent. Export your X Data Archive and lock important posts before running bulk deletions.',
            'faq3.q': 'Why can\'t I click chrome://extensions?',
            'faq3.a': 'Chromium browsers block web pages from opening internal settings URLs directly for security. Use the Copy button above and paste it into a new tab.',
            'faq4.q': 'How do I update the extension?',
            'faq4.a': 'Download the latest ZIP, extract it over your existing folder, click the Reload (↻) icon on chrome://extensions, and refresh X.',
            'faq5.q': 'How do I add a new language?',
            'faq5.a': 'Copy i18n/i18n.properties, translate the values, and add one line to i18n/languages.json — no JavaScript edits required.',
            'legal.badge': '⚠️ Legal Disclaimer & Liability Notice',
            'legal.body': 'Easy Tweet Deleter is an unofficial, independent, open-source tool. It is not affiliated with, endorsed by, or sponsored by X Corp., X, or Twitter; all trademarks belong to their respective owners. Intended strictly for individuals managing their own posts on their own personal account. Compliance with X Terms of Service, rate limits, account restrictions, and irreversible data loss risks belong solely to the user. Provided "AS IS" under the MIT License.',
            'footer.note': 'Personal local use only • No external servers or tracking'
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
            { id: '1', key: 'demo.post1', time: '2h', protected: true, selected: false },
            { id: '2', key: 'demo.post2', time: '1d', protected: false, selected: false },
            { id: '3', key: 'demo.post3', time: '3d', protected: false, selected: false }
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
                const card = document.createElement('div');
                card.className = 'demo-post';
                if (post.protected) card.classList.add('is-protected');
                if (post.selected) card.classList.add('is-selected');

                const head = document.createElement('div');
                head.className = 'demo-post-head';

                const author = document.createElement('div');
                author.className = 'demo-author';
                author.innerHTML = `<span class="demo-avatar">A</span><span class="demo-author-name">Alex</span><span class="demo-author-handle">@alex_dev · ${post.time}</span>`;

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

                const body = document.createElement('p');
                body.className = 'demo-post-text';
                body.textContent = t(post.key);

                card.append(head, body);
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

        const tabs = document.querySelectorAll('.url-tab');
        const urlCode = document.getElementById('selected-ext-url');
        const mockAddr = document.getElementById('mock-addr-text');
        const copyBtn = document.getElementById('copy-url-btn');

        tabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                tabs.forEach((tEl) => tEl.classList.remove('active'));
                tab.classList.add('active');
                const url = tab.getAttribute('data-url');
                if (urlCode) urlCode.textContent = url;
                if (mockAddr) mockAddr.textContent = url;
            });
        });

        copyBtn?.addEventListener('click', async () => {
            const text = urlCode?.textContent || 'chrome://extensions';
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
            copyBtn.textContent = t('install.copied');
            setTimeout(() => {
                copyBtn.textContent = t('install.copyBtn');
            }, 1600);
        });
    }

    initEvents();
    resetDemo();
    applyPageLanguage();
})();
