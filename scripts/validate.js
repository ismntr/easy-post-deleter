#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');

function parseProps(text) {
    const map = {};
    for (const raw of text.split(/\r?\n/)) {
        const line = raw.trim();
        if (!line || line.startsWith('#') || line.startsWith('!')) continue;
        const idx = line.indexOf('=');
        if (idx === -1) continue;
        map[line.slice(0, idx).trim()] = line.slice(idx + 1).trim();
    }
    return map;
}

function placeholders(val) {
    return [...new Set(val.match(/\{\d+\}/g) || [])].sort().join(',');
}

function checkCssBraces(file) {
    const css = fs.readFileSync(path.join(ROOT, file), 'utf8');
    let depth = 0;
    for (const ch of css) {
        if (ch === '{') depth += 1;
        if (ch === '}') depth -= 1;
        if (depth < 0) throw new Error(`Unbalanced closing brace in ${file}`);
    }
    if (depth !== 0) throw new Error(`Unbalanced braces in ${file}: depth=${depth}`);
}

function makeTestZipMulti(entriesList) {
    const localParts = [];
    const cdParts = [];
    let offset = 0;

    for (const { name, content } of entriesList) {
        const nameBuf = Buffer.from(name, 'utf8');
        const compBuf = zlib.deflateRawSync(content);

        const lfh = Buffer.alloc(30 + nameBuf.length);
        lfh.writeUInt32LE(0x04034b50, 0);
        lfh.writeUInt16LE(20, 4);
        lfh.writeUInt16LE(8, 8);
        lfh.writeUInt32LE(compBuf.length, 18);
        lfh.writeUInt32LE(content.length, 22);
        lfh.writeUInt16LE(nameBuf.length, 26);
        nameBuf.copy(lfh, 30);

        const cd = Buffer.alloc(46 + nameBuf.length);
        cd.writeUInt32LE(0x02014b50, 0);
        cd.writeUInt16LE(20, 4);
        cd.writeUInt16LE(20, 6);
        cd.writeUInt16LE(8, 10);
        cd.writeUInt32LE(compBuf.length, 20);
        cd.writeUInt32LE(content.length, 24);
        cd.writeUInt16LE(nameBuf.length, 28);
        cd.writeUInt32LE(offset, 42);
        nameBuf.copy(cd, 46);

        localParts.push(lfh, compBuf);
        cdParts.push(cd);
        offset += lfh.length + compBuf.length;
    }

    const cdBuf = Buffer.concat(cdParts);
    const eocd = Buffer.alloc(22);
    eocd.writeUInt32LE(0x06054b50, 0);
    eocd.writeUInt16LE(entriesList.length, 8);
    eocd.writeUInt16LE(entriesList.length, 10);
    eocd.writeUInt32LE(cdBuf.length, 12);
    eocd.writeUInt32LE(offset, 16);

    return Buffer.concat([...localParts, cdBuf, eocd]);
}

function makeTestZip(entryName, contentBuf) {
    return makeTestZipMulti([{ name: entryName, content: contentBuf }]);
}

function makeMockElement() {
    const classSet = new Set();
    return {
        textContent: '',
        innerHTML: '',
        style: {},
        attrs: {},
        classList: {
            add: (...c) => c.forEach((x) => classSet.add(x)),
            remove: (...c) => c.forEach((x) => classSet.delete(x)),
            toggle: (x, force) => (force === undefined ? (classSet.has(x) ? classSet.delete(x) : classSet.add(x)) : force ? classSet.add(x) : classSet.delete(x)),
            contains: (x) => classSet.has(x)
        },
        setAttribute(k, v) { this.attrs[k] = v; },
        getAttribute(k) { return this.attrs[k] ?? null; },
        appendChild() {},
        append() {},
        addEventListener() {},
        click() {},
        select() {},
        remove() {}
    };
}

function smokeRunInlineScript(scriptCode, label) {
    const elements = new Map();
    const getEl = (id) => {
        if (!elements.has(id)) elements.set(id, makeMockElement());
        return elements.get(id);
    };
    const sandbox = {
        console,
        setTimeout,
        clearTimeout,
        navigator: { language: 'en-US', userAgent: 'Chrome/130.0', clipboard: { writeText: async () => {} } },
        localStorage: { getItem: () => null, setItem: () => {} },
        location: { href: 'https://ismntr.github.io/easy-post-deleter/' },
        document: {
            documentElement: { lang: 'en' },
            body: makeMockElement(),
            getElementById: getEl,
            querySelector: () => makeMockElement(),
            querySelectorAll: () => [makeMockElement()],
            createElement: makeMockElement,
            execCommand: () => true
        }
    };
    sandbox.window = sandbox;
    try {
        vm.runInNewContext(scriptCode, sandbox, { filename: label, timeout: 2000 });
    } catch (err) {
        throw new Error(`Runtime error in ${label} inline script: ${err.message}`);
    }
}

async function main() {
    // 1. JS syntax checks
    for (const jsFile of ['background.js', 'i18n.js', 'archive.js', 'content.js', 'popup.js', 'scripts/build-locales.js', 'scripts/build-zip.js']) {
        execFileSync(process.execPath, ['--check', path.join(ROOT, jsFile)]);
    }

    // 2. CSS checks
    checkCssBraces('styles.css');
    checkCssBraces('popup.css');

    // 3. Manifest MV3 & CWS permission check
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
    if (manifest.manifest_version !== 3) throw new Error('Expected manifest_version 3');
    if (manifest.host_permissions) throw new Error('host_permissions should be removed for minimal CWS review');
    if (manifest.default_locale !== 'en') throw new Error('default_locale must be "en"');
    if (manifest.action.default_popup !== 'popup.html') throw new Error('Missing popup.html');
    for (const p of [...Object.values(manifest.icons), ...Object.values(manifest.action.default_icon)]) {
        if (!fs.existsSync(path.join(ROOT, p))) throw new Error(`Missing icon: ${p}`);
    }

    // 4. i18n parity & _locales length check
    const langs = JSON.parse(fs.readFileSync(path.join(ROOT, 'i18n/languages.json'), 'utf8'));
    const base = parseProps(fs.readFileSync(path.join(ROOT, 'i18n/i18n.properties'), 'utf8'));
    const baseKeys = Object.keys(base).sort();
    for (const lang of langs) {
        const props = parseProps(fs.readFileSync(path.join(ROOT, 'i18n', lang.file), 'utf8'));
        const keys = Object.keys(props).sort();
        if (JSON.stringify(keys) !== JSON.stringify(baseKeys)) {
            throw new Error(`Key mismatch in ${lang.file}`);
        }
        for (const k of baseKeys) {
            if (placeholders(props[k]) !== placeholders(base[k])) {
                throw new Error(`Placeholder mismatch in ${lang.file} for ${k}`);
            }
        }
        const msgPath = path.join(ROOT, '_locales', lang.code, 'messages.json');
        if (!fs.existsSync(msgPath)) throw new Error(`Missing ${msgPath}`);
        const msg = JSON.parse(fs.readFileSync(msgPath, 'utf8'));
        if (msg.extDescription.message.length > 132) {
            throw new Error(`extDescription > 132 chars for ${lang.code}`);
        }
    }

    // 5. Verify all used i18n keys exist
    const content = fs.readFileSync(path.join(ROOT, 'content.js'), 'utf8');
    const popupJs = fs.readFileSync(path.join(ROOT, 'popup.js'), 'utf8');
    const popupHtml = fs.readFileSync(path.join(ROOT, 'popup.html'), 'utf8');
    const used = new Set([
        ...[...content.matchAll(/\bt\('([^']+)'/g)].map((m) => m[1]),
        ...[...popupJs.matchAll(/\bt\('([^']+)'/g)].map((m) => m[1]),
        ...[...popupHtml.matchAll(/data-i18n(?:-placeholder)?="([^"]+)"/g)].map((m) => m[1])
    ]);
    const missingUsed = [...used].filter((k) => !Object.prototype.hasOwnProperty.call(base, k));
    if (missingUsed.length > 0) {
        throw new Error(`Used i18n keys missing from i18n.properties: ${missingUsed.join(', ')}`);
    }

    // 6. Verify popup.html has no inline script handlers (MV3 CSP)
    if (/\son[a-z]+\s*=/i.test(popupHtml)) {
        throw new Error('Inline event handler detected in popup.html');
    }

    // 7. Verify docs/index.html & docs/en/index.html atomic bundles
    for (const rel of ['docs/index.html', 'docs/en/index.html']) {
        const html = fs.readFileSync(path.join(ROOT, rel), 'utf8');
        if (!html.includes('application/ld+json')) throw new Error(`Missing JSON-LD in ${rel}`);
        if (!html.includes('hreflang="tr"') || !html.includes('hreflang="en"')) {
            throw new Error(`Missing hreflang tags in ${rel}`);
        }
        const styleM = html.match(/<style>([\s\S]*?)<\/style>/);
        const scriptM = html.match(/<script>([\s\S]*?)<\/script>/);
        if (!styleM || !scriptM) throw new Error(`Missing inline style/script in ${rel}`);
        let bd = 0;
        for (const ch of styleM[1]) { if (ch === '{') bd++; if (ch === '}') bd--; }
        if (bd !== 0) throw new Error(`Unbalanced inline CSS in ${rel}`);
        execFileSync(process.execPath, ['--check'], { input: scriptM[1] });
        smokeRunInlineScript(scriptM[1], rel);
    }

    // 7b. Verify docs/sitemap.xml validity & symmetric hreflang="x-default"
    const sitemapPath = path.join(ROOT, 'docs/sitemap.xml');
    if (!fs.existsSync(sitemapPath)) throw new Error('Missing docs/sitemap.xml');
    const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
    if (!sitemapXml.includes('<urlset') || !sitemapXml.includes('hreflang="x-default"')) {
        throw new Error('docs/sitemap.xml missing <urlset> or hreflang="x-default"');
    }
    const locs = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    if (locs.some((u) => /(?<!:)\/\//.test(u))) {
        throw new Error('docs/sitemap.xml contains double-slash URL');
    }

    // 8. Test archive.js with a 10,000-post deflated ZIP archive
    const archive = require(path.join(ROOT, 'archive.js'));
    const sampleArr = [];
    for (let i = 1; i <= 10000; i++) {
        sampleArr.push({
            tweet: {
                id_str: String(1000000000000000 + i),
                full_text: i % 5 === 0 ? `RT @sample hello ${i}` : `Sample post ${i}`,
                created_at: i <= 5000 ? 'Mon Jan 10 12:00:00 +0000 2022' : 'Tue Jan 10 12:00:00 +0000 2025',
                favorite_count: i % 10,
                retweet_count: 0,
                in_reply_to_status_id_str: i % 7 === 0 ? '999' : null,
                entities: i % 3 === 0 ? { media: [{}] } : {}
            }
        });
    }
    const zipBuf = makeTestZip(
        'data/tweets.js',
        Buffer.from('window.YTD.tweets.part0 = ' + JSON.stringify(sampleArr), 'utf8')
    );
    const t0 = Date.now();
    const { posts } = await archive.parseArchiveBuffer(zipBuf, 'x-archive.zip');
    const elapsed = Date.now() - t0;
    if (posts.length !== 10000) throw new Error(`Expected 10000 posts, got ${posts.length}`);
    const filtered = archive.filterArchivePosts(
        posts,
        { beforeDate: '2023-01-01', type: 'original', media: 'none' },
        new Set([posts[0].id])
    );
    if (filtered.matched.length === 0 || filtered.ready.length >= filtered.matched.length) {
        throw new Error('Archive filter test failed');
    }

    // Multi-part tweets*.js merge + deduplication test
    const multiZip = makeTestZipMulti([
        {
            name: 'data/tweets.js',
            content: Buffer.from('window.YTD.tweets.part0 = ' + JSON.stringify([
                { tweet: { id_str: '101', full_text: 'part0 first' } },
                { tweet: { id_str: '102', full_text: 'shared dup' } }
            ]), 'utf8')
        },
        {
            name: 'data/tweets-part1.js',
            content: Buffer.from('window.YTD.tweets.part1 = ' + JSON.stringify([
                { tweet: { id_str: '102', full_text: 'shared dup' } },
                { tweet: { id_str: '103', full_text: 'part1 third' } }
            ]), 'utf8')
        }
    ]);
    const multiRes = await archive.parseArchiveBuffer(multiZip, 'multi.zip');
    if (multiRes.posts.length !== 3) {
        throw new Error(`Expected 3 deduplicated multi-part posts, got ${multiRes.posts.length}`);
    }

    // like.js fallback test
    const likeZip = makeTestZip(
        'data/like.js',
        Buffer.from('window.YTD.like.part0 = ' + JSON.stringify([{ like: { tweetId: '555', fullText: 'liked post' } }]), 'utf8')
    );
    const likeRes = await archive.parseArchiveBuffer(likeZip, 'likes.zip');
    if (likeRes.posts.length !== 1 || likeRes.posts[0].id !== '555') {
        throw new Error('like.js fallback parse test failed');
    }

    console.log(
        `VALIDATE OK: v${manifest.version}, ${langs.length} locales, ${baseKeys.length} i18n keys, ` +
        `10k ZIP parsed in ${elapsed}ms, multiPart=3, like=1, matched=${filtered.matched.length}, protectedSkipped=${filtered.protectedSkipped}`
    );
}

main().catch((err) => {
    console.error('VALIDATE FAILED:', err.message);
    process.exit(1);
});
