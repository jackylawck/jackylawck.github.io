(() => {
    'use strict';

    const STORAGE_KEY = 'jacky_hub_lang';
    const TITLES = {
        zh: '羅子淇 Jacky Law | 人力資源領袖 • AI 治理實踐者 • 三體系主導稽核員 (ISO 42001/27701/27001)',
        en: 'Jacky Law | F.I.H.R.M.(HK) • FHKIoD • HKCS iLEAP • GBA Mediator • ISO Lead Auditor (42001/27701/27001)'
    };

    function normalizeLang(raw) {
        if (typeof raw !== 'string') return null;
        const val = raw.trim().toLowerCase();
        if (/^en([_-]|$)/.test(val)) return 'en';
        if (/^zh([_-]|$)/.test(val)) return 'zh';
        return null;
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
            window.sessionStorage.setItem(STORAGE_KEY, lang);
        } catch {
            // Ignore storage restrictions in hardened privacy modes
        }
    }

    function detectLang() {
        try {
            const params = new URLSearchParams(window.location.search);
            const fromUrl = normalizeLang(params.get('lang'));
            if (fromUrl) return fromUrl;
        } catch {
            // Fall through to sessionStorage / default
        }
        return readSessionLang() || 'zh';
    }

    function syncUrl(lang) {
        try {
            const protocol = window.location.protocol;
            if ((protocol !== 'http:' && protocol !== 'https:') || !window.history || !window.history.replaceState) {
                return;
            }
            const url = new URL(window.location.href);
            if (lang === 'en') {
                url.searchParams.set('lang', 'en');
            } else {
                url.searchParams.delete('lang');
            }
            window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
        } catch {
            // Ignore History API restrictions
        }
    }

    function syncButtons(current) {
        const buttons = document.querySelectorAll('[data-set-lang]');
        for (const btn of buttons) {
            const isMatch = btn.getAttribute('data-set-lang') === current;
            btn.setAttribute('aria-pressed', String(isMatch));
        }
    }

    function applyLang(lang, shouldSyncUrl) {
        const current = normalizeLang(lang) || 'zh';
        const root = document.documentElement;

        root.setAttribute('data-lang', current);
        root.setAttribute('lang', current === 'en' ? 'en' : 'zh-HK');
        document.title = TITLES[current];

        syncButtons(current);
        writeSessionLang(current);

        if (shouldSyncUrl) {
            syncUrl(current);
        }
    }

    function init() {
        const switcher = document.querySelector('.lang-switcher');
        if (switcher) {
            switcher.addEventListener('click', (event) => {
                const origin = event.target instanceof Element
                    ? event.target
                    : event.target && event.target.parentElement;
                const target = origin ? origin.closest('[data-set-lang]') : null;
                if (!target) return;

                const selected = normalizeLang(target.getAttribute('data-set-lang'));
                if (selected && selected !== document.documentElement.getAttribute('data-lang')) {
                    applyLang(selected, true);
                }
            });
        }

        syncButtons(document.documentElement.getAttribute('data-lang') || detectLang());
    }

    // Apply immediately in <head> to prevent language flash (FOUC)
    applyLang(detectLang(), false);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }

    window.addEventListener('pageshow', (event) => {
        if (event.persisted) {
            applyLang(detectLang(), false);
        }
    });

    window.addEventListener('popstate', () => {
        applyLang(detectLang(), false);
    });
})();
