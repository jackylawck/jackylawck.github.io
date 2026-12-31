(() => {
    'use strict';

    const STORAGE_KEY = 'jacky_hub_lang';
    const DEFAULT_LANG = 'zh';
    const HTML_LANG = Object.freeze({
        zh: 'zh-HK',
        en: 'en'
    });
    const TITLES = Object.freeze({
        zh: '羅子淇 Jacky Law | 人力資源領袖 • AI 治理實踐者 • 三體系主導稽核員 (ISO 42001/27701/27001)',
        en: 'Jacky Law | F.I.H.R.M.(HK) • FHKIoD • HKCS iLEAP • GBA Mediator • Triple-ISO Lead Auditor (42001/27701/27001)'
    });

    function normalizeLang(raw) {
        if (typeof raw !== 'string') return null;
        const val = raw.trim().toLowerCase();
        if (/^en([_-]|$)/.test(val)) return 'en';
        if (/^zh([_-]|$)/.test(val)) return 'zh';
        return null;
    }

    function canSyncUrl() {
        const protocol = window.location.protocol;
        return (
            (protocol === 'http:' || protocol === 'https:') &&
            Boolean(window.history && typeof window.history.replaceState === 'function')
        );
    }

    function getUrlLang() {
        try {
            const params = new URLSearchParams(window.location.search);
            return normalizeLang(params.get('lang'));
        } catch {
            return null;
        }
    }

    function readSessionLang() {
        try {
            return normalizeLang(window.sessionStorage.getItem(STORAGE_KEY));
        } catch {
            return null;
        }
    }

    function writeSessionLang(lang) {
        try {
            // Default language ('zh') stays keyless to minimize browser storage writes
            if (lang === DEFAULT_LANG) {
                window.sessionStorage.removeItem(STORAGE_KEY);
            } else {
                window.sessionStorage.setItem(STORAGE_KEY, lang);
            }
        } catch {
            // Ignore storage restrictions in hardened privacy modes
        }
    }

    function resolveLang(useSessionFallback) {
        const urlLang = getUrlLang();
        if (urlLang) {
            return { lang: urlLang, fromUrl: true };
        }
        if (useSessionFallback) {
            const stored = readSessionLang();
            if (stored) {
                return { lang: stored, fromUrl: false };
            }
        }
        return { lang: DEFAULT_LANG, fromUrl: false };
    }

    function syncUrl(lang) {
        if (!canSyncUrl()) return;
        try {
            const url = new URL(window.location.href);
            if (lang === 'en') {
                url.searchParams.set('lang', 'en');
            } else {
                url.searchParams.delete('lang');
            }
            const next = url.pathname + url.search + url.hash;
            const current = window.location.pathname + window.location.search + window.location.hash;
            if (next !== current) {
                window.history.replaceState(window.history.state, '', next);
            }
        } catch {
            // Ignore History API restrictions
        }
    }

    function syncButtons(current) {
        const buttons = document.querySelectorAll('[data-set-lang]');
        for (const btn of buttons) {
            const expected = String(btn.getAttribute('data-set-lang') === current);
            if (btn.getAttribute('aria-pressed') !== expected) {
                btn.setAttribute('aria-pressed', expected);
            }
        }
    }

    function applyLang(lang, options = {}) {
        const { shouldSyncUrl = false, shouldPersist = false } = options;
        const current = normalizeLang(lang) || DEFAULT_LANG;
        const root = document.documentElement;
        const htmlLang = HTML_LANG[current];

        if (root.getAttribute('data-lang') !== current) {
            root.setAttribute('data-lang', current);
        }
        if (root.getAttribute('lang') !== htmlLang) {
            root.setAttribute('lang', htmlLang);
        }
        if (document.title !== TITLES[current]) {
            document.title = TITLES[current];
        }

        syncButtons(current);

        if (shouldPersist) {
            writeSessionLang(current);
        }
        if (shouldSyncUrl) {
            syncUrl(current);
        }
    }

    function init() {
        const switchers = document.querySelectorAll('.lang-switcher');
        for (const switcher of switchers) {
            switcher.addEventListener('click', (event) => {
                const origin = event.target instanceof Element
                    ? event.target
                    : event.target && event.target.parentElement;
                const target = origin ? origin.closest('[data-set-lang]') : null;
                if (!target) return;

                const selected = normalizeLang(target.getAttribute('data-set-lang'));
                if (selected && selected !== document.documentElement.getAttribute('data-lang')) {
                    applyLang(selected, { shouldSyncUrl: true, shouldPersist: true });
                }
            });
        }

        syncButtons(normalizeLang(document.documentElement.getAttribute('data-lang')) || DEFAULT_LANG);
    }

    // Apply immediately in <head> to prevent language flash (FOUC)
    const initial = resolveLang(true);
    applyLang(initial.lang, {
        shouldSyncUrl: initial.fromUrl,
        shouldPersist: initial.fromUrl
    });

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }

    window.addEventListener('pageshow', (event) => {
        if (event.persisted) {
            const restored = resolveLang(true);
            applyLang(restored.lang, { shouldSyncUrl: false, shouldPersist: false });
        }
    });

    window.addEventListener('popstate', () => {
        const urlSyncAvailable = canSyncUrl();
        const next = resolveLang(!urlSyncAvailable);
        applyLang(next.lang, { shouldSyncUrl: false, shouldPersist: urlSyncAvailable });
    });
})();
