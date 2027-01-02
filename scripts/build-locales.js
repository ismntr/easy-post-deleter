#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const I18N_DIR = path.join(ROOT, 'i18n');
const LOCALES_DIR = path.join(ROOT, '_locales');

function parseProperties(text) {
    const map = {};
    for (const rawLine of text.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#') || line.startsWith('!')) continue;
        const idx = line.indexOf('=');
        if (idx === -1) continue;
        const key = line.slice(0, idx).trim();
        const val = line.slice(idx + 1).trim().replace(/\\n/g, '\n');
        if (key) map[key] = val;
    }
    return map;
}

const languages = JSON.parse(fs.readFileSync(path.join(I18N_DIR, 'languages.json'), 'utf8'));
const baseProps = parseProperties(fs.readFileSync(path.join(I18N_DIR, 'i18n.properties'), 'utf8'));

for (const lang of languages) {
    const filePath = path.join(I18N_DIR, lang.file);
    const props = parseProperties(fs.readFileSync(filePath, 'utf8'));

    const extName = props['ext.name'] || baseProps['ext.name'];
    const extDescription = props['ext.description'] || baseProps['ext.description'];

    if (!extName || !extDescription) {
        throw new Error(`Missing ext.name or ext.description in ${lang.file}`);
    }
    if (extDescription.length > 132) {
        throw new Error(
            `ext.description too long in ${lang.file}: ${extDescription.length} chars (max 132)`
        );
    }

    const outDir = path.join(LOCALES_DIR, lang.code);
    fs.mkdirSync(outDir, { recursive: true });

    const messages = {
        extName: {
            message: extName,
            description: 'Extension display name.'
        },
        extDescription: {
            message: extDescription,
            description: 'Extension short description (max 132 chars).'
        }
    };

    fs.writeFileSync(
        path.join(outDir, 'messages.json'),
        JSON.stringify(messages, null, 4) + '\n',
        'utf8'
    );
    console.log(`Generated _locales/${lang.code}/messages.json (${extDescription.length}/132 chars)`);
}
