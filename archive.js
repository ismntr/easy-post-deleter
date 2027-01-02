(function (globalScope) {
    'use strict';

    const EOCD_SIG = 0x06054b50;
    const CD_SIG = 0x02014b50;
    const LFH_SIG = 0x04034b50;
    const TARGET_ENTRIES = [
        /(?:^|\/)data\/tweets\.js$/i,
        /(?:^|\/)tweets\.js$/i,
        /(?:^|\/)data\/tweet\.js$/i,
        /(?:^|\/)tweet\.js$/i,
        /(?:^|\/)data\/like\.js$/i
    ];

    function readU16(view, offset) {
        return view.getUint16(offset, true);
    }

    function readU32(view, offset) {
        return view.getUint32(offset, true);
    }

    async function inflateRawBytes(compressed) {
        if (typeof DecompressionStream === 'function') {
            const ds = new DecompressionStream('deflate-raw');
            const writer = ds.writable.getWriter();
            writer.write(compressed);
            writer.close();
            const reader = ds.readable.getReader();
            const chunks = [];
            let total = 0;
            while (true) {
                const { value, done } = await reader.read();
                if (done) break;
                chunks.push(value);
                total += value.byteLength;
            }
            const out = new Uint8Array(total);
            let pos = 0;
            for (const c of chunks) {
                out.set(c, pos);
                pos += c.byteLength;
            }
            return out;
        }

        if (typeof require === 'function') {
            const zlib = require('zlib');
            return new Uint8Array(zlib.inflateRawSync(compressed));
        }

        throw new Error('Deflate decompression is not supported in this environment.');
    }

    function findEocdOffset(view) {
        const minOffset = Math.max(0, view.byteLength - 65557);
        for (let i = view.byteLength - 22; i >= minOffset; i--) {
            if (readU32(view, i) === EOCD_SIG) return i;
        }
        return -1;
    }

    async function extractTargetFromZip(buffer) {
        const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        const eocdOffset = findEocdOffset(view);
        if (eocdOffset === -1) {
            throw new Error('Invalid ZIP file (EOCD not found).');
        }

        const totalEntries = readU16(view, eocdOffset + 10);
        const cdOffset = readU32(view, eocdOffset + 16);
        const decoder = new TextDecoder('utf-8');

        const entries = [];
        let cursor = cdOffset;
        for (let i = 0; i < totalEntries && cursor + 46 <= view.byteLength; i++) {
            if (readU32(view, cursor) !== CD_SIG) break;
            const method = readU16(view, cursor + 10);
            const compSize = readU32(view, cursor + 20);
            const nameLen = readU16(view, cursor + 28);
            const extraLen = readU16(view, cursor + 30);
            const commentLen = readU16(view, cursor + 32);
            const localHeaderOffset = readU32(view, cursor + 42);
            const name = decoder.decode(bytes.subarray(cursor + 46, cursor + 46 + nameLen));
            entries.push({ name, method, compSize, localHeaderOffset });
            cursor += 46 + nameLen + extraLen + commentLen;
        }

        let chosen = null;
        for (const regex of TARGET_ENTRIES) {
            chosen = entries.find((e) => regex.test(e.name));
            if (chosen) break;
        }
        if (!chosen) {
            throw new Error('No tweets.js or like.js entry found inside ZIP.');
        }

        const lfh = chosen.localHeaderOffset;
        if (lfh + 30 > view.byteLength || readU32(view, lfh) !== LFH_SIG) {
            throw new Error('Invalid local file header inside ZIP.');
        }
        const localNameLen = readU16(view, lfh + 26);
        const localExtraLen = readU16(view, lfh + 28);
        const dataStart = lfh + 30 + localNameLen + localExtraLen;
        const compressed = bytes.subarray(dataStart, dataStart + chosen.compSize);

        let rawBytes;
        if (chosen.method === 0) {
            rawBytes = compressed;
        } else if (chosen.method === 8) {
            rawBytes = await inflateRawBytes(compressed);
        } else {
            throw new Error(`Unsupported ZIP compression method: ${chosen.method}`);
        }

        return {
            entryName: chosen.name,
            text: decoder.decode(rawBytes)
        };
    }

    function parseArchiveText(rawText) {
        if (!rawText || typeof rawText !== 'string') {
            throw new Error('Empty archive content.');
        }
        let jsonStr = rawText.trim();
        const prefixMatch = jsonStr.match(/^window\.YTD\.[a-zA-Z0-9_]+\.part\d+\s*=\s*/);
        if (prefixMatch) {
            jsonStr = jsonStr.slice(prefixMatch[0].length);
        }
        if (jsonStr.endsWith(';')) {
            jsonStr = jsonStr.slice(0, -1).trim();
        }

        const parsed = JSON.parse(jsonStr);
        if (!Array.isArray(parsed)) {
            throw new Error('Archive root is not an array.');
        }

        const posts = [];
        for (const item of parsed) {
            const obj = item?.tweet || item?.like || item;
            if (!obj) continue;

            const id = String(obj.id_str || obj.id || obj.tweetId || '').trim();
            if (!id) continue;

            const text = String(obj.full_text || obj.text || obj.fullText || '').replace(/\s+/g, ' ').trim();
            const createdAt = String(obj.created_at || '');
            const ts = createdAt ? Date.parse(createdAt) : 0;
            const likes = Number(obj.favorite_count ?? obj.likes ?? 0) || 0;
            const reposts = Number(obj.retweet_count ?? obj.reposts ?? 0) || 0;
            const isReply = Boolean(obj.in_reply_to_status_id_str || obj.in_reply_to_status_id || obj.isReply);
            const isRepost = /^RT\s+@/i.test(text) || Boolean(obj.isRepost);
            const mediaArr = obj.extended_entities?.media || obj.entities?.media;
            const hasMedia = Array.isArray(mediaArr) ? mediaArr.length > 0 : Boolean(obj.hasMedia);

            posts.push({
                id,
                text,
                createdAt,
                ts: Number.isNaN(ts) ? 0 : ts,
                likes,
                reposts,
                isReply,
                isRepost,
                hasMedia
            });
        }

        return posts;
    }

    async function parseArchiveBuffer(buffer, fileName = '') {
        const lower = String(fileName || '').toLowerCase();
        const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
        const isZip = lower.endsWith('.zip') || (bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b);

        if (isZip) {
            const { entryName, text } = await extractTargetFromZip(bytes);
            return { entryName, posts: parseArchiveText(text) };
        }
        const decoder = new TextDecoder('utf-8');
        return { entryName: fileName || 'tweets.js', posts: parseArchiveText(decoder.decode(bytes)) };
    }

    async function parseArchiveFile(file) {
        const buf = await file.arrayBuffer();
        return parseArchiveBuffer(new Uint8Array(buf), file.name);
    }

    function filterArchivePosts(posts, criteria = {}, protectedSet = new Set()) {
        const afterTs = criteria.afterDate ? Date.parse(`${criteria.afterDate}T00:00:00Z`) : null;
        const beforeTs = criteria.beforeDate ? Date.parse(`${criteria.beforeDate}T23:59:59Z`) : null;
        const keyword = (criteria.keyword || '').trim().toLowerCase();
        const hasMaxLikes = criteria.maxLikes !== '' && criteria.maxLikes !== null && criteria.maxLikes !== undefined;
        const maxLikes = hasMaxLikes ? Number(criteria.maxLikes) : null;
        const type = criteria.type || 'all';
        const media = criteria.media || 'all';

        const matched = [];
        const ready = [];
        let protectedSkipped = 0;

        for (const post of posts) {
            if (afterTs !== null && !Number.isNaN(afterTs) && (!post.ts || post.ts < afterTs)) continue;
            if (beforeTs !== null && !Number.isNaN(beforeTs) && (!post.ts || post.ts > beforeTs)) continue;
            if (keyword && !post.text.toLowerCase().includes(keyword) && !post.id.includes(keyword)) continue;
            if (maxLikes !== null && !Number.isNaN(maxLikes) && post.likes > maxLikes) continue;
            if (type === 'original' && (post.isReply || post.isRepost)) continue;
            if (type === 'replies' && !post.isReply) continue;
            if (type === 'reposts' && !post.isRepost) continue;
            if (media === 'only' && !post.hasMedia) continue;
            if (media === 'none' && post.hasMedia) continue;

            matched.push(post);
            if (protectedSet.has(post.id)) {
                protectedSkipped += 1;
            } else {
                ready.push(post);
            }
        }

        return { matched, ready, protectedSkipped };
    }

    function csvCell(val) {
        return `"${String(val ?? '').replace(/"/g, '""')}"`;
    }

    function exportPostsToCsv(posts) {
        const header = 'id,url,createdAt,likes,reposts,isReply,isRepost,hasMedia,text';
        const lines = posts.map((p) =>
            [
                csvCell(p.id),
                csvCell(`https://x.com/i/status/${p.id}`),
                csvCell(p.createdAt),
                csvCell(p.likes),
                csvCell(p.reposts),
                csvCell(p.isReply),
                csvCell(p.isRepost),
                csvCell(p.hasMedia),
                csvCell(p.text)
            ].join(',')
        );
        return [header, ...lines].join('\n');
    }

    const api = {
        parseArchiveFile,
        parseArchiveBuffer,
        parseArchiveText,
        filterArchivePosts,
        exportPostsToCsv
    };

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = api;
    }
    if (globalScope) {
        globalScope.ETDArchive = api;
    }
})(typeof window !== 'undefined' ? window : globalThis);
