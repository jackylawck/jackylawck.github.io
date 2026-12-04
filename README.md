# 羅子淇 Jacky Law | Official Hub (`jackylawck.github.io`)

> **以人為本・大巧不工 (Simplicity & Human-Centricity)**  
> Official source repository for the personal hub and machine-readable indexing architecture of **Jacky Law (羅子淇)**.  
> 羅子淇個人官方主頁與前後台分層管治索引架構之原始碼庫。

<div align="center">

[![Production Status](https://img.shields.io/website?url=https%3A%2F%2Fjackylawck.github.io&label=Production&style=flat-square&logo=github)](https://jackylawck.github.io/)
[![ORCID](https://img.shields.io/badge/ORCID-0009--0006--0855--0842-A6CE39?style=flat-square&logo=orcid&logoColor=white)](https://orcid.org/0009-0006-0855-0842)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Zero Telemetry](https://img.shields.io/badge/Portal%20Retention-Zero%20(ZDR)-brightgreen?style=flat-square)](https://jackylawck.github.io/)
[![PGP Signed](https://img.shields.io/badge/Commits-PGP%20Signed-informational?style=flat-square&logo=gnupg)](https://keybase.io/jackylawck)

**Live Hub:** [jackylawck.github.io](https://jackylawck.github.io/) · **LLM Context:** [`llms.txt`](https://jackylawck.github.io/llms.txt) · **Sitemap:** [`sitemap.xml`](https://jackylawck.github.io/sitemap.xml)

</div>

---

## Overview & Decoupled Architecture | 項目概述與分層管治架構

- **繁體中文：** 本倉庫託管羅子淇的官方個人主頁，集中呈現其在**零額外授權 Microsoft 365（`EnterpriseDemo-*`）與 Google Workspace（`OrgDemo-*`）管治參考工作流**、**控制項對齊的代碼即管治（Governance-as-Code）原型**、**零後端純前端工具**及**互動數值模擬沙盒**方面的實踐。全站採用「前後台分層設計（Decoupled Presentation & Indexing）」，恪守零框架依賴、零追蹤與純前端執行的極簡原則。
- **English:** This repository hosts the official landing hub of Jacky Law, presenting practical reference work across **zero-license Microsoft 365 (`EnterpriseDemo-*`) and Google Workspace (`OrgDemo-*`) governance workflows**, **control-mapped Governance-as-Code prototypes**, **zero-backend client-side tools**, and **interactive numerical simulations**. It implements a decoupled presentation and indexing architecture with zero external frameworks, zero telemetry, and pure client-side execution.

### Repository Structure | 核心檔案分工

- `index.html`: **Executive Landing Hub (極簡雙語主頁)** - 採用原生 `<details>` 摺疊結構，聚焦 8 項零授權管治參考工作流示範（6 項 Microsoft 365 企業示範 + 2 項 Google Workspace 機構與學會示範）、12 項官方認證存證與 8 篇媒體專欄；內嵌 `Schema.org` JSON-LD 結構化資料與嚴格 CSP 防護標頭。
- `css/style.css` & `js/lang.js`: **Zero-Dependency Presentation & i18n (無框架樣式與雙語控制)** - 原生 CSS 變數排版與防閃爍繁英切換模組，支援網址參數（`?lang=en`）、`bfcache` 返回快取及無障礙動效設定。
- `llms.txt`: **Machine-Readable Governance Documentation (機器可讀管治文檔)** - 參照 IAPP AIGP 透明度原則，為 AI 系統與檢索代理提供結構化雙語履歷、五大支柱全數 82 項開源倉庫清單、四層執行期邊界（含 BYOK 雲端邊界說明）及確定性非 AI 範圍排除聲明（Out-of-Scope Assertions）。
- `sitemap.xml` & `robots.txt`: **Multi-Node Indexing & Crawler Governance (全網域索引與爬蟲治理)** - 收錄全網域 **85 條索引路徑**（涵蓋主頁、`llms.txt` 及 83 個線上展示入口，對應 82 個開源專案倉庫），並依 RFC 9309 區分即時檢索代理與未授權批量訓練爬蟲。
- `js/magi.js`: **Client-Side Governance Console (本機互動式管治檢視模組)** - 純前端 DevTools 互動檢視與三道防線（The Three Lines Model）概念自檢模組。
- `keybase.txt`: **Cryptographic Domain Proof (網域所有權密碼學存證)** - Keybase 簽署之網域綁定證明。

---

## Five Strategic Pillars Indexed | 全網域索引之五大支柱

> *Scope Note: All repositories indexed across this domain are control-mapped reference implementations and educational prototypes; ISO standard references denote technical control alignment only and do not constitute formal organizational certification or legal advice.*

| 支柱 (Pillar) | 領域範疇 (Domain) | 核心架構與代表項目 (Reference Frameworks & Prototypes — 82 Repositories) |
| :--- | :--- | :--- |
| **Pillar I**<br>*(18 Repos)* | **Zero-License Enterprise & Organizational Workflows (M365 & Google Workspace)**<br>零授權企業與機構管治工作流 | 涵蓋標準版 **Microsoft 365**（8 項 `EnterpriseDemo-*`）、**Google Workspace**（3 項 `OrgDemo-*`）及本地端 FAISS / Python 原型（7 項），控制項對齊 ISO 37000、ISO 37002、ISO/IEC 27001/27701、防賄條例 Cap. 201、HK PDPO、PRC PIPL 及《調解條例》Cap. 620（*SpeakUp-Mediation*, *CBPA*, *DOIS*, *DailyStaffAppraisal*, *SiteworksSafetyChecklist*, *TAP*, *OrgDemo-SpeakUp-Mediation*, *OrgDemo-CouncilCOI*, *OrgDemo-PeerAppraisal-Mediation*, *ChargeCodeAssistant* 等）。 |
| **Pillar II**<br>*(20 Repos)* | **AI Governance, Regulatory Ledgers & Decision Support**<br>AI 管治、法規總帳與決策支援 | 控制項對齊 ISO/IEC 42001 附錄 A、EU AI Act、HK PCPD、內地 PIPL 及數字辦指引的法規對照原型、MCP 安全網關、公開檔案存證總帳與勞動力情景試算工具（*The Veracity*, *Veritas*, *The Veil*, *MCD Privacy Audit Gateway*, *PCPD / HK-DPO Sandboxes*, *TalentBridge*, *Laboris*, *TalentScout* 等）。 |
| **Pillar III**<br>*(27 Repos)* | **Zero-Trust & Privacy-by-Design Client Tools**<br>零信任純前端工具矩陣 | 零後端執行、嚴格 CSP 與零追蹤之純前端工具（離線工具於本地運算不上傳檔案；直連型 BYOK 連接器採純記憶體密鑰托管並明示官方 API 邊界），分為**企業隱私與辦公安全**（13 項：*DeepGate Zero 零痕深索*, *Prompt-Off*, *ClauseDiff*, *ScanSign*, *VeriZh*, *SpeakFlow* 等）及**家庭、教育與個人效率**（14 項：*KidsPrepDictate*, *SlimVid*, *LeaveWell*, *PauseWell* 等）。 |
| **Pillar IV**<br>*(9 Repos)* | **Organizational Agility, P2P & Cognitive Tools**<br>敏捷互動與認知工具 | 確定性自比計量（Hamilton-Hare 最大餘數法）、純演繹推理（Rust/WASM SMT）與零後端 P2P 團隊破冰沙盒（*Lawgic*, *Nature Compass*, *Spatial & Deductive Reasoning Test*, *DISC Assessment*, *Social Tag*, *BX-Score-Keeper* 等）。 |
| **Pillar V**<br>*(8 Repos)* | **J.A.R. · Joint Applied Research**<br>數值模擬與科學探索 | 量子態向量演化、廣義相對論克爾黑洞光線追蹤、托卡馬克核融合及 6-DoF 航天對接互動數值物理沙盒（*JAR QubitLab*, *JAR Black Hole*, *JAR Fusion Core*, *JAR Above Tiangong*, *JAR Skybound*, *JarAscent*, *JAR Beyond the Hand*, *Jayblade*）。 |

---

## Architecture & Security Controls | 架構與資安規範

- **Zero-Backend Static Portal:** 主頁本身無遠端資料庫、無伺服器追蹤、零分析 Cookie，貫徹零資料留存（Zero Data Retention）。
- **Strict Content Security Policy (CSP):** 強制執行 `default-src 'self'`、`object-src 'none'`、`base-uri 'self'` 及 `form-action 'none'`，大幅緩解跨站腳本攻擊（XSS）風險並限制未授權外部請求。
- **Cryptographic Provenance:** 正式發布 Commit 均經 PGP 金鑰（ID: `FFA3E47793F1CA32`）簽章，並以 `keybase.txt` 錨定跨平台身分存證。

---

## Canonical Records & Verification | 官方認證存證鏈

- **HKIHRM Fellow Roster:** [Fellow Member List (F.I.H.R.M.(HK))](https://www.hkihrm.org/fellow-member-list/)
- **HKIoD INED Candidate List:** [INED Appointment Service (FHKIoD)](https://www.hkiod.com/weblist-of-candidates-for-ined-appointment-service/)
- **DoJ GBA Mediator Panel:** [Official Roster (PDF)](https://www.doj.gov.hk/tc/legal_dispute/pdf/GBA_Mediator_Panel_2024_tc.pdf)
- **Credly Verification (Triple-ISO Lead Auditor):** [ISO 42001 / 27701 / 27001](https://www.credly.com/badges/c6abd067-0cd9-47c5-bcbd-8becd6e86429/public_url)
- **HKCS W3C Credential (MHKCS):** [Verify ID: 019dd246](https://hkcs.org.hk/verify/?id=019dd246-6cba-724a-8360-476e1965a1fb)
- **Oracle CertView:** [OCI 2025 Generative AI Professional](https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=E9A6CD33539B3B4476ECF08CDF00F0935F8A39101F74B1C929B7683E4FCF4096)
- **ORCID Record:** [0009-0006-0855-0842](https://orcid.org/0009-0006-0855-0842)
- **Identity Proofs:** [keybase.io/jackylawck](https://keybase.io/jackylawck)

---

## License

The website structure, architectural designs, and source code are open-source and licensed under the [MIT License](LICENSE).
