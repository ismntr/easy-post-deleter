#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const RUNTIME_ENTRIES = [
    'manifest.json',
    'background.js',
    'content.js',
    'i18n.js',
    'archive.js',
    'styles.css',
    'popup.html',
    'popup.css',
    'popup.js',
    'icons',
    'i18n',
    '_locales'
];

// Always regenerate _locales from i18n/*.properties first
execFileSync(process.execPath, [path.join(__dirname, 'build-locales.js')], { stdio: 'inherit' });

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
const zipName = `easy-post-deleter-v${manifest.version}.zip`;
const zipPath = path.join(DIST_DIR, zipName);

fs.mkdirSync(DIST_DIR, { recursive: true });
if (fs.existsSync(zipPath)) fs.unlinkSync(zipPath);

execFileSync('zip', ['-r', '-q', zipPath, ...RUNTIME_ENTRIES, '-x', '*.DS_Store'], { cwd: ROOT });

// Verify archive contents exclude dev/docs/report files
const listing = execFileSync('unzip', ['-Z1', zipPath], { encoding: 'utf8' });
const files = listing.split(/\r?\n/).filter(Boolean);
const forbidden = files.filter((f) =>
    /^(docs|reports|store|scripts|\.git|\.github)\//.test(f) || /\.md$/i.test(f) || /\.DS_Store$/.test(f)
);
if (forbidden.length > 0) {
    throw new Error(`Forbidden files found in ZIP: ${forbidden.join(', ')}`);
}

const stats = fs.statSync(zipPath);
console.log(`Built dist/${zipName} (${files.length} entries, ${(stats.size / 1024).toFixed(1)} KB)`);
