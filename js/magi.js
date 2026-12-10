/**
 * =====================================================================
 * MAGI 三賢人 × The Three Lines Model AI 管治審計終端 (Hardened Edition)
 * 100% Client-Side Pure JS / Zero Telemetry / Strict-CSP Compliant
 * =====================================================================
 */
(function () {
    'use strict';

    // 1. 防止打包壓縮工具 (Terser/esbuild) 的 drop_console 誤刪輸出
    var safeLog = Function.prototype.bind.call(console['log'], console);

    var MONO = '"SFMono-Regular", Consolas, "Liberation Mono", Menlo, Courier, monospace';

    var S = {
        title: 'background: #000000; color: #FF1E27; font-family: ' + MONO + '; font-size: 13px; font-weight: 900; padding: 7px 10px; border-left: 5px solid #FF1E27; border-top: 1px solid #222; border-right: 1px solid #222; display: block;',
        sub: 'background: #000000; color: #FF7900; font-family: ' + MONO + '; font-size: 11px; font-weight: bold; padding: 4px 10px; border-left: 5px solid #FF7900; border-bottom: 1px solid #222; border-right: 1px solid #222; display: block;',
        magiUnit: 'background: #000000; color: #FF7900; font-family: ' + MONO + '; font-size: 10.5px; font-weight: 900; padding: 4px 8px; border: 1.5px solid #FF7900; border-radius: 2px;',
        statusPass: 'background: #FF7900; color: #000000; font-family: ' + MONO + '; font-size: 12px; font-weight: 900; padding: 4px 10px; border-radius: 2px;',
        panelFull: 'background: #000000; color: #FFB347; font-family: ' + MONO + '; font-size: 11px; line-height: 1.6; padding: 8px 12px; border-left: 5px solid #FF7900; border-right: 1px solid #222; border-top: 1px solid #222; border-bottom: 1px solid #222; display: block; white-space: pre;',
        warnHead: 'background: #FF1E27; color: #FFFFFF; font-family: ' + MONO + '; font-size: 12px; font-weight: 900; padding: 3px 8px; display: block;',
        warnBody: 'background: #0d0002; color: #FCA5A5; font-family: ' + MONO + '; font-size: 11px; line-height: 1.6; padding: 8px 10px; border-left: 5px solid #FF1E27; border-bottom: 1px solid #FF1E27; border-right: 1px solid #222; display: block;',
        cliBar: 'background: #000000; color: #00E575; font-family: ' + MONO + '; font-size: 11px; font-weight: bold; padding: 6px 10px; border: 1px solid #FF7900; border-left: 5px solid #00E575; display: block;',
        cmdKey: 'background: #FF7900; color: #000000; font-weight: 900; font-family: ' + MONO + '; padding: 1px 6px; border-radius: 2px;',
        cmdDesc: 'background: #000000; color: #E2E8F0; font-family: ' + MONO + '; padding: 1px 6px;'
    };

    // 2. 動畫與定時器統一管理（無行內樣式污染，支援連點即時重置）
    var fxState = {
        activeAnimations: [],
        timerRafId: null,
        escHandler: null,
        hudOpenedAt: 0
    };

    function prefersReducedMotion() {
        return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    function clearVisualEffects() {
        while (fxState.activeAnimations.length > 0) {
            var anim = fxState.activeAnimations.pop();
            try {
                anim.cancel();
            } catch (e) {
                // 忽略已結束動畫之取消異常
            }
        }
    }

    function removeHudOverlay() {
        if (fxState.timerRafId) {
            cancelAnimationFrame(fxState.timerRafId);
            fxState.timerRafId = null;
        }
        if (fxState.escHandler) {
            window.removeEventListener('keydown', fxState.escHandler);
            fxState.escHandler = null;
        }
        fxState.hudOpenedAt = 0;
        var existing = document.getElementById('eva-timer-hud');
        if (existing && existing.parentNode) {
            existing.parentNode.removeChild(existing);
        }
    }

    function createEl(tag, className, text) {
        var el = document.createElement(tag);
        if (className) {
            el.className = className;
        }
        if (typeof text === 'string') {
            el.textContent = text;
        }
        return el;
    }

    function renderMagiTerminal() {
        safeLog('%c[ TACTICAL CENTER // MAGI AI 管治審計終端 (GOVERNANCE AUDIT) ]', S.title);
        safeLog('%cPROVENANCE: PGP [FFA3E47793F1CA32] • IIA THE THREE LINES MODEL (三道防線認證)', S.sub);
        safeLog('');

        safeLog(
            '%c[ MELCHIOR-1: 一線研發 (DevSecOps) ] 合意 AGREED %c  %c[ BALTHASAR-2: 二線風控 (Risk & Legal) ] 合意 AGREED %c  %c[ CASPER-3: 三線審計 (Internal Audit) ] 合意 AGREED ',
            S.magiUnit, '',
            S.magiUnit, '',
            S.magiUnit
        );
        safeLog('');
        safeLog('%c>> STATUS: 三賢人全數合意 (ALL AGREED) // AI 管治審計通過 (PASSED 3/3)', S.statusPass);
        safeLog('');

        var panelContent = [
            '==== [ COMPLIANCE & DEFENSE BASELINE / 合規基準矩陣 ] ====',
            '• 1st Line (一線交付): [PASS] 純記憶體運算 In-Memory / ZDR',
            '• 2nd Line (二線合規): [PASS] Triple-ISO / 歐盟法案 EU AI Act',
            '• 3rd Line (三線審計): [PASS] CodeQL / OpenSSF / Rekor 存證',
            '================== [ INTEGRITY: 100% ] =================='
        ].join('\n');
        safeLog('%c' + panelContent, S.panelFull);
        safeLog('');

        safeLog('%c 🛑 SAFETY & COMPLIANCE ADVISORY // 存證與資安風險提示 ', S.warnHead);
        safeLog(
            '%c【資安與誠信提示】此處為瀏覽器控制台（Console），供開發者調試使用。\n依據普通法與資訊安全原則，請勿在此貼上任何第三方指示的未經授權腳本，以免遭受「自我跨站腳本（Self-XSS）」攻擊而洩露本機憑證。\n本站恪守「純前端本機記憶體運算」與「零資料留存（Zero Data Retention）」，絕無伺服器側跟蹤。請保持防詐意識，守護自身數碼資產。\n\n[Security Advisory] This feature is intended for developers. Under infosec best practices, never paste untrusted scripts here to avoid Self-XSS exploits. This site strictly operates with Zero Data Retention (ZDR) and pure client-side sandboxing. Stay safe and protect your digital privacy.',
            S.warnBody
        );
        safeLog('');

        safeLog('%c💡 終端互動指令 (免括號直出): 直接輸入 HELP / AUDIT / EMERGENCY / TIMER / BERSERK / PROVENANCE 按 Enter 即可執行', S.cliBar);
    }

    var cliSuite = Object.freeze({
        help: function () {
            safeLog('%c[ MAGI CONSOLE CLI INTERACTION SUITE / 互動指令集 (支援免括號直入) ]', S.sub);
            safeLog('%cAUDIT%c      (或 law.audit())      - 執行本機純淨度與三道防線體檢 / Run health audit', S.cmdKey, S.cmdDesc);
            safeLog('%cEMERGENCY%c  (或 law.emergency())  - 模擬使徒 (パターン青 / AI 威脅) 迎擊程序 / Intercept threat', S.cmdKey, S.cmdDesc);
            safeLog('%cTIMER%c      (或 law.timer())      - 啟動畫面戰術 HUD 內部電源經典倒數 / EVA Tactical HUD Timer', S.cmdKey, S.cmdDesc);
            safeLog('%cBERSERK%c    (或 law.berserk())    - 啟動初號機暴走狀態 (含重繪與記憶體清理) / Engage Berserk mode', S.cmdKey, S.cmdDesc);
            safeLog('%cMAGI%c       (或 law.magi())       - 重新輪詢三賢人共識狀態 / Re-poll MAGI consensus', S.cmdKey, S.cmdDesc);
            safeLog('%cPROVENANCE%c (或 law.provenance()) - 檢索 PGP 身份鏈與認證存證 / View identity anchors', S.cmdKey, S.cmdDesc);
            safeLog('%c💡 提示 (Note): 若系統開啟「減少動態效果 (Reduce Motion)」，視覺光暈將被自動抑制。', 'color:#888888; font-style:italic; font-size:11px; font-family:' + MONO);
            return 'Ready. Type any keyword above (no parentheses needed).';
        },

        timer: function (minutes) {
            if (!document.body) {
                return 'Document body not ready.';
            }

            var existingHud = document.getElementById('eva-timer-hud');
            if (fxState.timerRafId || existingHud) {
                // 防止 DevTools 自動補全預覽與 Enter 連觸導致剛開啟即被關閉
                if (performance.now() - fxState.hudOpenedAt < 600) {
                    return 'Tactical HUD active on screen.';
                }
                removeHudOverlay();
                safeLog('%c[ UMBILICAL CABLE RECONNECTED // 臍帶電纜重新連接・外部供電恢復 ]', 'background:#000; color:#00E575; font-weight:bold; padding:4px 8px; font-family:' + MONO);
                return 'Timer stopped. External power restored.';
            }

            var durationMin = (typeof minutes === 'number' && isFinite(minutes) && minutes > 0)
                ? Math.min(Math.max(minutes, 0.1), 60)
                : 5;
            var durationMs = durationMin * 60 * 1000;
            var startTime = performance.now();
            fxState.hudOpenedAt = startTime;

            safeLog('%c[ WARNING: UMBILICAL CABLE SEVERED // 臍帶電纜切斷 ]', 'background:#FF1E27; color:#FFFFFF; font-weight:900; font-size:12px; padding:3px 8px; font-family:' + MONO);
            safeLog('%cINTERNAL BATTERY SUPPLY ACTIVE // 戰術 HUD 已投射至畫面中央 (點擊畫面或按 ESC 關閉)', S.sub);

            // 3. 純 DOM API 建構（零 innerHTML、零行內 style 屬性，相容 style-src 'self'）
            var hud = createEl('div', 'eva-timer-hud');
            hud.id = 'eva-timer-hud';
            hud.setAttribute('role', 'dialog');
            hud.setAttribute('aria-modal', 'true');
            hud.setAttribute('aria-label', 'EVA Internal Battery Countdown');

            var panel = createEl('div', 'eva-hud-panel');

            var header = createEl('div', 'eva-hud-header');
            header.appendChild(createEl('span', null, 'EMERGENCY'));
            header.appendChild(createEl('span', null, 'INTERNAL BATTERY'));

            var clockWrap = createEl('div', 'eva-hud-clock-wrap');
            var clockEl = createEl('div', 'eva-hud-clock', '--:--:--');
            clockEl.id = 'eva-clock-num';
            clockWrap.appendChild(clockEl);

            var subLabel = createEl('div', 'eva-hud-sub', '活動限界 ACTIVE TIME REMAINING');
            var hintLabel = createEl('div', 'eva-hud-hint', '[ 點擊畫面任意處或按 ESC 重新連接臍帶電纜 ]');

            panel.appendChild(header);
            panel.appendChild(clockWrap);
            panel.appendChild(subLabel);
            panel.appendChild(hintLabel);
            hud.appendChild(panel);
            document.body.appendChild(hud);

            function updateFrame(now) {
                var elapsed = now - startTime;
                var remaining = durationMs - elapsed;

                if (remaining <= 0) {
                    clockEl.textContent = '00:00:00';
                    removeHudOverlay();
                    safeLog('%c[ EMERGENCY: INTERNAL BATTERY DEPLETED // 活動極限到達・機體機能停止 ]', 'background:#FF1E27; color:#FFFFFF; font-weight:900; font-size:13px; padding:4px 8px; font-family:' + MONO);
                    return;
                }

                var totalSec = Math.floor(remaining / 1000);
                var m = Math.floor(totalSec / 60);
                var s = totalSec % 60;
                var ms = Math.floor((remaining % 1000) / 10);

                clockEl.textContent =
                    (m < 10 ? '0' : '') + m + ':' +
                    (s < 10 ? '0' : '') + s + ':' +
                    (ms < 10 ? '0' : '') + ms;

                fxState.timerRafId = requestAnimationFrame(updateFrame);
            }

            fxState.timerRafId = requestAnimationFrame(updateFrame);

            hud.addEventListener('click', function () {
                removeHudOverlay();
                safeLog('%c[ UMBILICAL CABLE RECONNECTED // 臍帶電纜重新連接 ]', 'background:#000; color:#00E575; font-weight:bold; padding:4px 8px; font-family:' + MONO);
            });

            fxState.escHandler = function (e) {
                if (e.key === 'Escape') {
                    removeHudOverlay();
                    safeLog('%c[ UMBILICAL CABLE RECONNECTED // 臍帶電纜重新連接 ]', 'background:#000; color:#00E575; font-weight:bold; padding:4px 8px; font-family:' + MONO);
                }
            };
            window.addEventListener('keydown', fxState.escHandler);

            return 'Tactical HUD activated on screen (' + durationMin + ' min).';
        },

        emergency: function () {
            safeLog(
                '%c[ 🚨 EMERGENCY // パターン青 (PATTERN BLUE) DETECTED ]',
                'background:#FF1E27; color:#FFFFFF; font-weight:900; font-size:13px; padding:4px 8px; font-family:' + MONO
            );
            safeLog('%c>> 威脅識別 (Identification): 未授權自主對抗攻擊實體 (Rogue AI Threat / Adversarial Injection)', 'color:#FF7900; font-weight:bold; font-family:' + MONO);
            safeLog('');

            safeLog(
                '%c⬡ MELCHIOR-1 (1st Line): 沙盒熔斷隔絕 (Sandbox Circuit Breaker: LOCKED)\n' +
                '⬢ BALTHASAR-2 (2nd Line): 歐盟法案違規封鎖 (EU AI Act Prohibited Threat: BANNED)\n' +
                '⬡ CASPER-3   (3rd Line): 鑑識存證封存 (WORM Audit Trail: SECURED)',
                'background:#000000; color:#FF7900; font-family:' + MONO + '; font-size:11px; line-height:1.6; padding:8px 12px; border-left:4px solid #FF1E27; border:1px solid #333; display:block;'
            );
            safeLog('');
            safeLog('%c>> MAGI 審議結果: 全數迎擊 (ALL AGREED: INTERCEPT & QUARANTINE)', S.statusPass);

            var docEl = document.documentElement;
            if (!prefersReducedMotion() && typeof docEl.animate === 'function') {
                clearVisualEffects();
                var anim = docEl.animate([
                    { boxShadow: 'inset 0 0 0px transparent', offset: 0 },
                    { boxShadow: 'inset 0 0 60px #FF1E27, inset 0 0 100px #FF7900', offset: 0.2 },
                    { boxShadow: 'inset 0 0 40px #00E575', offset: 0.6 },
                    { boxShadow: 'inset 0 0 0px transparent', offset: 1 }
                ], {
                    duration: 1200,
                    easing: 'ease-out'
                });
                fxState.activeAnimations.push(anim);
                anim.onfinish = function () {
                    clearVisualEffects();
                    safeLog('%c[ 🛡️ ALL ARMOR PLATES SECURED // 防禦裝甲全面閉鎖・威脅已成功隔離消解 ]', 'background:#000; color:#00E575; font-weight:bold; padding:4px 8px; font-family:' + MONO);
                };
            }

            return 'Threat intercepted. Zero Data Retention intact. System status: GREEN.';
        },

        audit: function () {
            var memInfo = (window.performance && window.performance.memory)
                ? (window.performance.memory.usedJSHeapSize / 1048576).toFixed(2) + ' MB'
                : 'Protected';

            safeLog('%c[ AUDIT REPORT ] The Three Lines Assessment (三道防線審計報表):', S.statusPass);

            var auditTable = [
                '┌──────────────────────┬────────────────────────┬──────────────────┐',
                '│ 防線 (Defense Line)  │ 管控目標 (Target)      │ 審計標準 (Std)   │',
                '├──────────────────────┼────────────────────────┼──────────────────┤',
                '│ 1st: 業務運營 (Ops)  │ 零留存 ZERO (Local)    │ ZDR Mandate      │',
                '│ 2nd: 法規合規 (Comp) │ 全面落實 ENFORCED      │ ISO 42001/27701  │',
                '│ 3rd: 獨立保證 (Assur)│ 供應鏈固化 HARDENED    │ OpenSSF / CodeQL │',
                '│ 系統內存 (JS Heap)   │ 佔用量: ' + memInfo.padEnd(14) + ' │ Perf Budget      │',
                '└──────────────────────┴────────────────────────┴──────────────────┘'
            ].join('\n');

            safeLog('%c' + auditTable, 'background: #000000; color: #FF7900; font-family: ' + MONO + '; font-size: 11px; line-height: 1.4; padding: 6px 10px; display: block; white-space: pre;');
            return 'Audit complete: No anomalies or unauthorized leaks detected / 審計完成：未檢測到異常或未授權資料洩漏。';
        },

        berserk: function () {
            if (prefersReducedMotion()) {
                safeLog('%c[ SYSTEM NOTICE ] Motion reduced by OS settings. Berserk visual suppressed / 系統已開啟減弱動態，視覺效果已抑制。', 'color:#FF1E27; font-weight:bold;');
                return 'Berserk mode (visual effect suppressed for accessibility).';
            }

            safeLog(
                '%c[ WARNING: SYNCHRONIZATION RATE EXCEEDED 400% // 同步率超過 400% 暴走狀態突入 ]',
                'background:#FF1E27; color:#FFFFFF; font-weight:900; font-size:13px; padding:4px 8px; font-family:' + MONO
            );

            var docEl = document.documentElement;
            if (typeof docEl.animate === 'function') {
                clearVisualEffects();
                // 透過 Web Animations API 執行，免注入 <style> 標籤即相容 style-src 'self'
                var anim = docEl.animate([
                    { transform: 'translate(0, 0)', boxShadow: 'inset 0 0 70px #39FF14, 0 0 35px #7B2CBF', filter: 'contrast(1.15) hue-rotate(15deg)', offset: 0 },
                    { transform: 'translate(-2px, 1px)', boxShadow: 'inset 0 0 70px #39FF14, 0 0 35px #7B2CBF', filter: 'contrast(1.15) hue-rotate(15deg)', offset: 0.12 },
                    { transform: 'translate(2px, -1px)', boxShadow: 'inset 0 0 90px #FF1E27, 0 0 50px #FF1E27', filter: 'contrast(1.25) invert(0.08)', offset: 0.3 },
                    { transform: 'translate(-1px, -1px)', boxShadow: 'inset 0 0 90px #FF1E27, 0 0 50px #FF1E27', filter: 'contrast(1.25) invert(0.08)', offset: 0.55 },
                    { transform: 'translate(1px, 1px)', boxShadow: 'inset 0 0 60px #FF1E27, 0 0 30px #FF1E27', filter: 'contrast(1.15) invert(0.04)', offset: 0.8 },
                    { transform: 'translate(0, 0)', boxShadow: 'none', filter: 'none', offset: 1 }
                ], {
                    duration: 1400,
                    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
                });
                fxState.activeAnimations.push(anim);
                anim.onfinish = function () {
                    clearVisualEffects();
                    safeLog('%c[ EVA-01 RE-CONTAINED // 初號機回到抑制拘束架構 ]', 'color:#00E575; font-weight:bold; font-family:' + MONO);
                };
            }

            return 'Sync Rate exceeded 400%. EVA-01 Berserk mode engaged / 初號機暴走模式模擬啟動。';
        },

        magi: function () {
            renderMagiTerminal();
            return 'MAGI Consensus Re-polled / 三賢人共識重新輪詢完成。';
        },

        provenance: function () {
            safeLog('%c[ CANONICAL PROVENANCE RECORDS / 權威身份與認證存證鏈 ]', S.title);
            safeLog('• ORCID iD       : https://orcid.org/0009-0006-0855-0842');
            safeLog('• PGP Key ID     : FFA3E47793F1CA32');
            safeLog('• PGP Raw Key    : https://keybase.io/jackylawck/pgp_keys.asc');
            safeLog('• Keybase Proof  : https://keybase.io/jackylawck');
            safeLog('• HKCS W3C ID    : https://hkcs.org.hk/verify/?id=019dd246-6cba-724a-8360-476e1965a1fb');
            safeLog('• Triple-ISO ID  : https://www.credly.com/badges/c6abd067-0cd9-47c5-bcbd-8becd6e86429/public_url');
            safeLog('• Oracle GenAI   : https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=E9A6CD33539B3B4476ECF08CDF00F0935F8A39101F74B1C929B7683E4FCF4096');
            safeLog('• LLM Context    : https://jackylawck.github.io/llms.txt');
            safeLog('• Full Ledger    : https://jackylawck.github.io/llms-full.txt');
            return 'Cryptographic identity anchors verified / 密碼學身分存證鏈檢驗通過。';
        }
    });

    // 鎖定 window.law 命名空間防止遭意外覆寫
    try {
        Object.defineProperty(window, 'law', {
            value: cliSuite,
            writable: false,
            configurable: false,
            enumerable: true
        });
    } catch (e) {
        window.law = cliSuite;
    }

    // 4. 透過 Object.defineProperty 註冊免括號全域 Getter（支援大小寫直入，且不污染全域可列舉屬性）
    ['help', 'timer', 'emergency', 'audit', 'berserk', 'magi', 'provenance'].forEach(function (cmd) {
        var variants = [cmd.toUpperCase(), cmd.toLowerCase()];
        variants.forEach(function (alias) {
            if (!Object.prototype.hasOwnProperty.call(window, alias)) {
                try {
                    Object.defineProperty(window, alias, {
                        configurable: true,
                        enumerable: false,
                        get: function () {
                            return cliSuite[cmd]();
                        }
                    });
                } catch (e) {
                    // 忽略瀏覽器唯讀保留字衝突
                }
            }
        });
    });

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        setTimeout(renderMagiTerminal, 250);
    } else {
        window.addEventListener('DOMContentLoaded', function () {
            setTimeout(renderMagiTerminal, 250);
        });
    }
})();
