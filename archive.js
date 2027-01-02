(function (globalScope) {
    'use strict';

    const EOCD_SIG = 0x06054b50;
    const ZIP64_EOCD_LOC_SIG = 0x07064b50;
    const ZIP64_EOCD_SIG = 0x06064b50;
    const CD_SIG = 0x02014b50;
    const LFH_SIG = 0x04034b50;

    const TWEET_ENTRY_PATTERNS = [
        /(?:^|\/)data\/tweets(?:-part\d+)?\.js$/i,
        /(?:^|\/)tweets(?:-part\d+)?\.js$/i,
        /(?:^|\/)data\/tweet(?:-part\d+)?\.js$/i,
        /(?:^|\/)tweet(?:-part\d+)?\.js$/i
    ];
    const LIKE_ENTRY_PATTERNS = [
        /(?:^|\/)data\/like\.js$/i,
        /(?:^|\/)like\.js$/i
    ];

    function readU16(view, offset) {
        return view.getUint16(offset, true);
    }

    function readU32(view, offset) {
        return view.getUint32(offset, true);
    }

    function readU64(view, offset) {
        if (typeof view.getBigUint64 === 'function') {
            return Number(view.getBigUint64(offset, true));
        }
        const lo = view.getUint32(offset, true);
        const hi = view.getUint32(offset + 4, true);
        return hi * 0x100000000 + lo;
    }

    async function inflateRawBytes(compressed) {
        if (typeof DecompressionStream === 'function' && typeof Response === 'function' && typeof Blob === 'function') {
            const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
            const ab = await new Response(stream).arrayBuffer();
            return new Uint8Array(ab);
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

    function parseZip64Extra(view, start, end, needUncomp, needComp, needLfh) {
        let pos = start;
        let uncompSize = null;
        let compSize = null;
        let localHeaderOffset = null;

        while (pos + 4 <= end) {
            const headerId = readU16(view, pos);
            const dataSize = readU16(view, pos + 2);
            pos += 4;
            if (pos + dataSize > end) break;
            if (headerId === 0x0001) {
                let fpos = pos;
                if (needUncomp && fpos + 8 <= pos + dataSize) {
                    uncompSize = readU64(view, fpos);
                    fpos += 8;
                }
                if (needComp && fpos + 8 <= pos + dataSize) {
                    compSize = readU64(view, fpos);
                    fpos += 8;
                }
                if (needLfh && fpos + 8 <= pos + dataSize) {
                    localHeaderOffset = readU64(view, fpos);
                }
                break;
            }
            pos += dataSize;
        }

        return { uncompSize, compSize, localHeaderOffset };
    }

    function selectTargetEntries(entries) {
        const tweetMatches = entries.filter((e) => TWEET_ENTRY_PATTERNS.some((rx) => rx.test(e.name)));
        if (tweetMatches.length > 0) {
            tweetMatches.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
            return tweetMatches;
        }
        const likeMatches = entries.filter((e) => LIKE_ENTRY_PATTERNS.some((rx) => rx.test(e.name)));
        return likeMatches;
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

    async function extractTargetsFromZipReader(totalSize, readRange) {
        const tailLen = Math.min(totalSize, 65557);
        const tailStart = totalSize - tailLen;
        const tailBytes = await readRange(tailStart, tailLen);
        const tailView = new DataView(tailBytes.buffer, tailBytes.byteOffset, tailBytes.byteLength);

        const eocdRel = findEocdOffset(tailView);
        if (eocdRel === -1) {
            throw new Error('Invalid ZIP file (EOCD not found).');
        }

        let totalEntries = readU16(tailView, eocdRel + 10);
        let cdSize = readU32(tailView, eocdRel + 12);
        let cdOffset = readU32(tailView, eocdRel + 16);

        // ZIP64 End of Central Directory Locator support
        if (
            (totalEntries === 0xffff || cdSize === 0xffffffff || cdOffset === 0xffffffff) &&
            eocdRel >= 20 &&
            readU32(tailView, eocdRel - 20) === ZIP64_EOCD_LOC_SIG
        ) {
            const z64Offset = readU64(tailView, eocdRel - 12);
            const z64Bytes = await readRange(z64Offset, 56);
            const z64View = new DataView(z64Bytes.buffer, z64Bytes.byteOffset, z64Bytes.byteLength);
            if (readU32(z64View, 0) === ZIP64_EOCD_SIG) {
                totalEntries = readU64(z64View, 32);
                cdSize = readU64(z64View, 40);
                cdOffset = readU64(z64View, 48);
            }
        }

        const cdBytes = await readRange(cdOffset, cdSize);
        const cdView = new DataView(cdBytes.buffer, cdBytes.byteOffset, cdBytes.byteLength);
        const decoder = new TextDecoder('utf-8');

        const entries = [];
        let cursor = 0;
        for (let i = 0; i < totalEntries && cursor + 46 <= cdView.byteLength; i++) {
            if (readU32(cdView, cursor) !== CD_SIG) break;
            const method = readU16(cdView, cursor + 10);
            let compSize = readU32(cdView, cursor + 20);
            let uncompSize = readU32(cdView, cursor + 24);
            const nameLen = readU16(cdView, cursor + 28);
            const extraLen = readU16(cdView, cursor + 30);
            const commentLen = readU16(cdView, cursor + 32);
            let localHeaderOffset = readU32(cdView, cursor + 42);

            const nameStart = cursor + 46;
            const extraStart = nameStart + nameLen;
            const extraEnd = extraStart + extraLen;
            const name = decoder.decode(cdBytes.subarray(nameStart, extraStart));

            const needUncomp = uncompSize === 0xffffffff;
            const needComp = compSize === 0xffffffff;
            const needLfh = localHeaderOffset === 0xffffffff;
            if ((needUncomp || needComp || needLfh) && extraEnd <= cdView.byteLength) {
                const z64 = parseZip64Extra(cdView, extraStart, extraEnd, needUncomp, needComp, needLfh);
                if (z64.uncompSize !== null) uncompSize = z64.uncompSize;
                if (z64.compSize !== null) compSize = z64.compSize;
                if (z64.localHeaderOffset !== null) localHeaderOffset = z64.localHeaderOffset;
            }

            entries.push({ name, method, compSize, uncompSize, localHeaderOffset });
            cursor = extraEnd + commentLen;
        }

        const chosenList = selectTargetEntries(entries);
        if (chosenList.length === 0) {
            throw new Error('No tweets.js or like.js entry found inside ZIP.');
        }

        const results = [];
        for (const chosen of chosenList) {
            const lfhBytes = await readRange(chosen.localHeaderOffset, 30);
            const lfhView = new DataView(lfhBytes.buffer, lfhBytes.byteOffset, lfhBytes.byteLength);
            if (lfhView.byteLength < 30 || readU32(lfhView, 0) !== LFH_SIG) {
                throw new Error('Invalid local file header inside ZIP.');
            }
            const localNameLen = readU16(lfhView, 26);
            const localExtraLen = readU16(lfhView, 28);
            const dataStart = chosen.localHeaderOffset + 30 + localNameLen + localExtraLen;
            const compressed = await readRange(dataStart, chosen.compSize);

            let rawBytes;
            if (chosen.method === 0) {
                rawBytes = compressed;
            } else if (chosen.method === 8) {
                rawBytes = await inflateRawBytes(compressed);
            } else {
                throw new Error(`Unsupported ZIP compression method: ${chosen.method}`);
            }

            results.push({
                entryName: chosen.name,
                text: decoder.decode(rawBytes)
            });
        }

        return results;
    }

    function mergeParsedParts(parts) {
        const seen = new Set();
        const merged = [];
        for (const part of parts) {
            const posts = parseArchiveText(part.text);
            for (const p of posts) {
                if (!seen.has(p.id)) {
                    seen.add(p.id);
                    merged.push(p);
                }
            }
        }
        return merged;
    }

    async function parseArchiveBuffer(buffer, fileName = '') {
        const lower = String(fileName || '').toLowerCase();
        const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
        const isZip = lower.endsWith('.zip') || (bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b);

        if (isZip) {
            const readRange = async (offset, length) => bytes.subarray(offset, offset + length);
            const parts = await extractTargetsFromZipReader(bytes.byteLength, readRange);
            const posts = mergeParsedParts(parts);
            return { entryName: parts.map((p) => p.entryName).join(', '), posts };
        }

        const decoder = new TextDecoder('utf-8');
        return { entryName: fileName || 'tweets.js', posts: parseArchiveText(decoder.decode(bytes)) };
    }

    async function parseArchiveFile(file) {
        const lower = String(file?.name || '').toLowerCase();
        let isZip = lower.endsWith('.zip');
        if (!isZip && file.size >= 4) {
            const sigBytes = new Uint8Array(await file.slice(0, 4).arrayBuffer());
            isZip = sigBytes[0] === 0x50 && sigBytes[1] === 0x4b;
        }

        if (isZip) {
            // Slice-based reader: avoids loading multi-GB media folders into RAM
            const readRange = async (offset, length) => {
                const end = Math.min(file.size, offset + length);
                return new Uint8Array(await file.slice(offset, end).arrayBuffer());
            };
            const parts = await extractTargetsFromZipReader(file.size, readRange);
            const posts = mergeParsedParts(parts);
            return { entryName: parts.map((p) => p.entryName).join(', '), posts };
        }

        const text = await file.text();
        return { entryName: file.name || 'tweets.js', posts: parseArchiveText(text) };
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
