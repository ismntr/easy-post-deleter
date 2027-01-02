#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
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

function makeTestZip(entryName, contentBuf) {
    const nameBuf = Buffer.from(entryName, 'utf8');
    const compBuf = zlib.deflateRawSync(contentBuf);

    const lfh = Buffer.alloc(30 + nameBuf.length);
    lfh.writeUInt32LE(0x04034b50, 0);
    lfh.writeUInt16LE(20, 4);
    lfh.writeUInt16LE(8, 8);
    lfh.writeUInt32LE(compBuf.length, 18);
    lfh.writeUInt32LE(contentBuf.length, 22);
    lfh.writeUInt16LE(nameBuf.length, 26);
    nameBuf.copy(lfh, 30);

    const cdOffset = lfh.length + compBuf.length;
    const cd = Buffer.alloc(46 + nameBuf.length);
    cd.writeUInt32LE(0x02014b50, 0);
    cd.writeUInt16LE(20, 4);
    cd.writeUInt16LE(20, 6);
    cd.writeUInt16LE(8, 10);
    cd.writeUInt32LE(compBuf.length, 20);
    cd.writeUInt32LE(contentBuf.length, 24);
    cd.writeUInt16LE(nameBuf.length, 28);
    cd.writeUInt32LE(0, 42);
    nameBuf.copy(cd, 46);

    const eocd = Buffer.alloc(22);
    eocd.writeUInt32LE(0x06054b50, 0);
    eocd.writeUInt16LE(1, 8);
    eocd.writeUInt16LE(1, 10);
    eocd.writeUInt32LE(cd.length, 12);
    eocd.writeUInt32LE(cdOffset, 16);

    return Buffer.concat([lfh, compBuf, cd, eocd]);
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

    console.log(
        `VALIDATE OK: v${manifest.version}, ${langs.length} locales, ${baseKeys.length} i18n keys, ` +
        `10k ZIP parsed in ${elapsed}ms, matched=${filtered.matched.length}, protectedSkipped=${filtered.protectedSkipped}`
    );
}

main().catch((err) => {
    console.error('VALIDATE FAILED:', err.message);
    process.exit(1);
});
