// 覆盖主题的 assets/js/fastsearch.js。
// 检索页的三件事：关键词全文搜索、标签多选筛选、两者叠加。
// 文章列表由 Hugo 构建时渲染好，这里只控制显示、排序和摘录高亮。
import * as params from '@params';

const input = document.getElementById('searchInput');
const list = document.getElementById('browseList');

if (input && list) {
    const items = Array.from(list.querySelectorAll('.browse-item'));
    const chips = Array.from(document.querySelectorAll('.browse-tag'));
    const statusBox = document.getElementById('browseStatus');
    const countEl = document.getElementById('browseCount');
    const resetBtn = document.getElementById('browseReset');
    const emptyEl = document.getElementById('browseEmpty');
    const total = Number(list.dataset.total || items.length);
    const label = list.dataset.labelFiltered || '%s / %s';

    const selected = new Set();
    let records = [];
    let fuse = null;

    const lower = (s) => (s || '').toLowerCase();
    const pathOf = (url) => {
        try { return new URL(url, window.location.href).pathname; } catch (e) { return url; }
    };
    const slugOf = (p) => decodeURIComponent(p || '').split('/').filter(Boolean).pop() || '';

    const fuseOptions = () => {
        const o = params.fuseOpts || {};
        return {
            isCaseSensitive: o.iscasesensitive ?? false,
            minMatchCharLength: o.minmatchcharlength ?? 1,
            shouldSort: o.shouldsort ?? true,
            findAllMatches: o.findallmatches ?? false,
            keys: o.keys ?? ['title', 'description', 'summary', 'content'],
            location: o.location ?? 0,
            threshold: o.threshold ?? 0.4,
            distance: o.distance ?? 1000,
            ignoreLocation: o.ignorelocation ?? true
        };
    };

    // 取匹配位置前后各一小段正文，作为结果下方的上下文摘录
    const snippetOf = (content, q) => {
        const i = lower(content).indexOf(lower(q));
        if (i < 0) return null;
        const pad = 45;
        const from = Math.max(0, i - pad);
        const to = Math.min(content.length, i + q.length + pad);
        return {
            before: (from > 0 ? '…' : '') + content.slice(from, i),
            hit: content.slice(i, i + q.length),
            after: content.slice(i + q.length, to) + (to < content.length ? '…' : '')
        };
    };

    // 先做精确子串匹配（中文友好且结果可预期），没有命中时才退回 Fuse 的模糊匹配。
    // 空格分词：要求每个词都命中（可以分别落在标题、标签、摘要或正文里）。
    const hitsFor = (q) => {
        if (!q) return null;
        if (!records.length) return null;
        const terms = q.split(/\s+/).map(lower).filter(Boolean);
        if (!terms.length) return null;

        const exact = [];
        for (const d of records) {
            const title = lower(d.title);
            const tags = (d.tags || []).map(lower).join(' ');
            const desc = lower(d.description);
            const body = lower(d.content);
            let best = 9;
            let bodyTerm = null;
            const all = terms.every((t) => {
                if (title.includes(t)) { best = Math.min(best, 0); return true; }
                if (tags.includes(t)) { best = Math.min(best, 1); return true; }
                if (desc.includes(t)) { best = Math.min(best, 2); return true; }
                if (body.includes(t)) { best = Math.min(best, 3); if (!bodyTerm) bodyTerm = t; return true; }
                return false;
            });
            if (all) {
                exact.push({
                    path: pathOf(d.permalink),
                    rank: best,
                    snippet: bodyTerm ? snippetOf(d.content, bodyTerm) : null
                });
            }
        }
        if (exact.length) {
            exact.sort((a, b) => a.rank - b.rank);
            return exact;
        }
        if (fuse) {
            return fuse.search(q).map((r) => ({ path: pathOf(r.item.permalink), rank: 0, snippet: null }));
        }
        return [];
    };

    const drawSnippet = (li, snip) => {
        const old = li.querySelector('.browse-item-snippet');
        if (old) old.remove();
        if (!snip) return;
        const p = document.createElement('p');
        p.className = 'browse-item-snippet';
        p.appendChild(document.createTextNode(snip.before));
        const mark = document.createElement('mark');
        mark.textContent = snip.hit;
        p.appendChild(mark);
        p.appendChild(document.createTextNode(snip.after));
        li.appendChild(p);
    };

    const syncUrl = (q) => {
        const u = new URL(window.location.href);
        u.searchParams.delete('tag');
        selected.forEach((key) => u.searchParams.append('tag', slugOf(key)));
        if (q) u.searchParams.set('q', q); else u.searchParams.delete('q');
        window.history.replaceState(null, '', u.pathname + (u.search || '') + u.hash);
    };

    const apply = () => {
        const q = input.value.trim();
        const hits = hitsFor(q);
        const order = hits ? new Map(hits.map((h, i) => [h.path, i])) : null;
        const snips = hits ? new Map(hits.map((h) => [h.path, h.snippet])) : null;
        let shown = 0;

        for (const li of items) {
            const path = li.dataset.permalink;
            const tags = li.dataset.tags ? li.dataset.tags.split('|').filter(Boolean) : [];
            const tagOk = Array.from(selected).every((t) => tags.includes(t));
            const qOk = !order || order.has(path);
            const show = tagOk && qOk;
            li.hidden = !show;
            li.style.order = show && order ? String(order.get(path)) : '0';
            drawSnippet(li, show && snips ? snips.get(path) : null);
            if (show) shown += 1;
        }

        const filtering = Boolean(q) || selected.size > 0;
        statusBox.hidden = !filtering;
        if (filtering) countEl.textContent = label.replace('%s', String(shown)).replace('%s', String(total));
        emptyEl.hidden = shown !== 0;
        syncUrl(q);
    };

    const setChip = (chip, on) => {
        chip.classList.toggle('is-on', on);
        chip.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (on) selected.add(chip.dataset.tag); else selected.delete(chip.dataset.tag);
    };

    chips.forEach((chip) => {
        chip.addEventListener('click', () => {
            setChip(chip, !chip.classList.contains('is-on'));
            apply();
        });
    });

    resetBtn?.addEventListener('click', () => {
        input.value = '';
        chips.forEach((c) => setChip(c, false));
        apply();
        input.focus();
    });

    const debounce = (fn, ms) => {
        let t;
        return (...a) => { clearTimeout(t); t = window.setTimeout(() => fn(...a), ms); };
    };
    input.addEventListener('input', debounce(apply, 120));
    input.addEventListener('search', apply);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.activeElement === input) {
            input.value = '';
            apply();
        }
    });

    // 从 URL 还原筛选条件，使 /search/?tag=单细胞&q=RNA 这样的链接可以直接分享
    const restore = () => {
        const sp = new URLSearchParams(window.location.search);
        const q = sp.get('q');
        if (q) input.value = q;
        for (const t of sp.getAll('tag')) {
            const chip = chips.find((c) => slugOf(c.dataset.tag) === t);
            if (chip) setChip(chip, true);
        }
    };

    const init = async () => {
        restore();
        apply();
        try {
            const res = await fetch(list.dataset.indexUrl || '../index.json');
            if (!res.ok) throw new Error('index ' + res.status);
            records = await res.json();
            if (window.Fuse) fuse = new window.Fuse(records, fuseOptions());
            if (input.value.trim()) apply();
        } catch (err) {
            console.error(err);
        }
    };

    window.addEventListener('load', init);
}
