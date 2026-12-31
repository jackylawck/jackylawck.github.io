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

**Live Hub:** [jackylawck.github.io](https://jackylawck.github.io/) · **LLM Index:** [`llms.txt`](https://jackylawck.github.io/llms.txt) · **Full Profile:** [`llms-full.txt`](https://jackylawck.github.io/llms-full.txt) · **Sitemap:** [`sitemap.xml`](https://jackylawck.github.io/sitemap.xml)

</div>

---

## Overview & Decoupled Architecture | 項目概述與分層管治架構

- **繁體中文：** 本倉庫託管羅子淇的官方個人主頁，集中呈現其在**零額外授權 Microsoft 365 與 Google Workspace 管治參考工作流**（`EnterpriseDemo-*` / `OrgDemo-*`）、**控制項對齊的代碼即管治（Governance-as-Code）原型**、**零後端純前端工具**及**互動數值模擬沙盒**方面的實踐。全站採用「前後台分層設計（Decoupled Presentation & Indexing）」，恪守零框架依賴、零追蹤與純前端執行的極簡原則。
- **English:** This repository hosts the official landing hub of Jacky Law, presenting practical reference work across **zero-license Microsoft 365 and Google Workspace governance workflows** (`EnterpriseDemo-*` / `OrgDemo-*`), **control-mapped Governance-as-Code prototypes**, **zero-backend client-side tools**, and **interactive numerical simulations**. It implements a decoupled presentation and indexing architecture with zero external frameworks, zero telemetry, and pure client-side execution.

### Repository Structure | 核心檔案分工

- `index.html`: **Executive Landing Hub (極簡雙語主頁)** - 採用原生 `<details>` 摺疊結構，聚焦 **10 項**管治參考工作流與分析示範（**8 項 Microsoft 365 與 Power BI 企業示範** + **2 項 Google Workspace 機構與學會示範**）、12 項官方認證存證與 8 篇媒體專欄；內嵌 `Schema.org` JSON-LD 結構化資料與嚴格 CSP 防護標頭。
- `css/style.css` & `js/lang.js`: **Zero-Dependency Presentation & i18n (無框架樣式與雙語控制)** - 原生 CSS 變數排版與防閃爍繁英切換模組，支援網址參數（`?lang=en`）、`bfcache` 返回快取及無障礙動效設定。
- `llms.txt`: **Concise LLM Index (精簡機器可讀索引)** - 參照 IAPP AIGP 透明度原則維護（治理基線 **`v2.2.0`**），提供核心資質、六份組合治理基線連結、五大支柱代表專案及精簡版非 AI 範圍排除聲明。
- `llms-full.txt`: **Full Profile & Portfolio (完整雙語檔案與專案組合)** - 完整收錄五大支柱全數 **87 項開源倉庫**（**75 項確定性非 AI** · **12 項 AI/RAG/OCR/Gateway 受管原型**）、行內執行期分級標籤、現任公職、獨立認證連結、8 篇專欄、四層執行期邊界及 AI 助理引用消歧指引。
- `sitemap.xml` & `robots.txt`: **Multi-Node Indexing & Crawler Governance (全網域索引與爬蟲治理)** - 收錄全網域 **91 條索引路徑**（涵蓋主頁、`llms.txt`、`llms-full.txt` 及 **88 個線上展示入口**，對應 **87 個開源專案倉庫**），並依 RFC 9309 區分即時檢索代理與批量訓練爬蟲（實際執行取決於爬蟲端遵循程度）。
- `js/magi.js`: **Client-Side Governance Console (本機互動式管治檢視模組)** - 純前端 DevTools 互動檢視與三道防線（The Three Lines Model）概念自檢模組。
- `keybase.txt`: **Cryptographic Domain Proof (網域所有權密碼學存證)** - Keybase 簽署之網域綁定證明。

---

## Five Strategic Pillars Indexed | 全網域索引之五大支柱

> *Scope Note: All 87 repositories indexed across this domain are control-mapped reference implementations and educational prototypes; ISO standard references denote technical control alignment only and do not constitute formal organizational certification or legal advice (Jacky Law holds an LL.M. and is a GBA Mediator, not a practicing lawyer). Portfolio governance baselines (`v2.2.0`): [`MODEL_CARD.md`](https://raw.githubusercontent.com/jackylawck/jackylawck/main/MODEL_CARD.md) · [`SECURITY.md`](https://raw.githubusercontent.com/jackylawck/jackylawck/main/SECURITY.md) · [`RISK_ASSESSMENT.md`](https://raw.githubusercontent.com/jackylawck/jackylawck/main/docs/RISK_ASSESSMENT.md) · [`HUMAN_OVERSIGHT.md`](https://raw.githubusercontent.com/jackylawck/jackylawck/main/docs/HUMAN_OVERSIGHT.md) · [`LIFECYCLE_MANAGEMENT.md`](https://raw.githubusercontent.com/jackylawck/jackylawck/main/docs/LIFECYCLE_MANAGEMENT.md) · [`DATA_LINEAGE.md`](https://raw.githubusercontent.com/jackylawck/jackylawck/main/docs/DATA_LINEAGE.md).*

| 支柱 (Pillar) | 領域範疇 (Domain) | 核心架構與代表項目 (Reference Frameworks & Prototypes — 87 Repos · 88 Endpoints) |
| :--- | :--- | :--- |
| **Pillar I**<br>*(22 Repos · 22 Endpoints)* | **Zero-License Enterprise & Organizational Workflows (M365 & Google Workspace)**<br>零授權企業與機構管治工作流 | 涵蓋 **12 項企業工作流、無 VBA 試算表與 BI 參考原型**（`EnterpriseDemo-*`：*SpeakUp-Mediation*, *CBPA*, *SafeDoc-Handover*, *AppraisalTracker*, *MeritCalibration*, *TurnoverBI*〔Power BI Desktop 與零外聯沙盒原型，`connectedToLiveTenant: false`〕, *DailyStaffAppraisal*, *DOIS* 等）、**3 項 Google Workspace 原生工作流**（`OrgDemo-SpeakUp-Mediation`, `OrgDemo-CouncilCOI`, `OrgDemo-PeerAppraisal-Mediation`）及 **7 項本地 FAISS / Python 原型**（*ChargeCodeAssistant*, *eHRPAlign*, *StaffHandbookRAG* 等）；控制項對齊 ISO 37000、ISO 37002、ISO/IEC 27001:2022 / 27701:2025、防賄條例 Cap. 201、HK PDPO、PRC PIPL / DSL 及《調解條例》Cap. 620。 |
| **Pillar II**<br>*(20 Repos · 20 Endpoints)* | **AI Governance, Regulatory Ledgers & Decision Support**<br>AI 管治、法規總帳與決策支援 | 控制項對齊 ISO/IEC 42001:2023 附錄 A、EU AI Act、HK PCPD、內地 PIPL 及數字辦指引的法規對照原型、MCP 安全網關、公開檔案存證總帳與勞動力情景試算工具（*The Veracity*, *Veritas*, *The Veil*, *MCD Privacy Audit Gateway*, *PCPD / HK-DPO Sandboxes*, *TalentBridge*, *Laboris*, *TalentScout*, *finbrief* 等）。 |
| **Pillar III**<br>*(27 Repos · 28 Endpoints)* | **Zero-Trust & Privacy-by-Design Client Tools**<br>零信任純前端工具矩陣 | 零後端執行、嚴格 CSP 與零追蹤之純前端工具（離線工具於本地運算不上傳檔案；直連型 BYOK 連接器採純記憶體密鑰托管並明示官方 API 雲端邊界），分為**企業隱私與辦公安全**（13 項：*DeepGate Zero 零痕深索*, *Prompt-Off*, *ClauseDiff*, *ScanSign*, *VeriZh*, *SpeakFlow*〔單機／雙機雙入口〕等）及**家庭、教育與個人效率**（14 項：*KidsPrepDictate*, *KidsDictate*〔本地 WASM OCR〕, *KidsWriteTC*, *SlimVid*, *LeaveWell*, *PauseWell* 等）。 |
| **Pillar IV**<br>*(10 Repos · 10 Endpoints)* | **Organizational Agility, Leadership, P2P & Cognitive Tools**<br>敏捷互動、領導決策與認知工具 | 確定性領導決策羅盤（*LeadWell*，僅供教育培訓與反思，排除於正式人事決策）、自比計量（Hamilton-Hare 最大餘數法）、純演繹推理（Rust/WASM SMT）與零後端 P2P 團隊破冰沙盒（*Lawgic*, *Nature Compass*, *Spatial & Deductive Reasoning Test*, *DISC Assessment*, *Social Tag*, *BX-Score-Keeper* 等）。 |
| **Pillar V**<br>*(8 Repos · 8 Endpoints)* | **J.A.R. · Joint Applied Research**<br>數值模擬與科學探索 | 量子態向量演化（US EAR 15 CFR § 734.7 公開教育安全港）、廣義相對論克爾黑洞光線追蹤、托卡馬克核融合及 6-DoF 航天對接互動數值物理沙盒（*JAR QubitLab*, *JAR Black Hole*, *JAR Fusion Core*, *JAR Above Tiangong*, *JAR Skybound*, *JarAscent*, *JAR Beyond the Hand*, *Jayblade*）。 |

---

## Architecture & Security Controls | 架構與資安規範

- **Zero-Backend Static Portal:** 主頁本身無遠端資料庫、無伺服器追蹤、零分析 Cookie，貫徹零資料留存（Zero Data Retention）。
- **Strict Content Security Policy (CSP):** 透過 `<meta>` 強制執行 `default-src 'self'`、`object-src 'none'`、`base-uri 'self'` 及 `form-action 'none'`，大幅緩解跨站腳本攻擊（XSS）風險並限制未授權外部請求。
- **Static Hosting Header Boundary:** GitHub Pages 靜態託管不支援自訂 HTTP 回應標頭（例如 `frame-ancestors`、`Permissions-Policy` 或自訂 `HSTS` 旗標）；如於企業內網自行代管，建議在反向代理層補齊完整 HTTP 安全標頭。
- **Cryptographic Provenance:** 正式發布 Commit 均經 PGP 金鑰（ID: `FFA3E47793F1CA32`，[原始公鑰](https://keybase.io/jackylawck/pgp_keys.asc)）簽章，並以 `keybase.txt` 錨定跨平台身分存證。

---

## Canonical Records & Governance Appointments | 官方認證存證與公職鏈

- **HKIHRM Fellow & Committees:** [Fellow Member List (F.I.H.R.M.(HK))](https://www.hkihrm.org/fellow-member-list/) · [Organization Structure](https://www.hkihrm.org/zh/organization-structure1/)
- **HKIoD INED Candidate List:** [INED Appointment Service (FHKIoD)](https://www.hkiod.com/weblist-of-candidates-for-ined-appointment-service/)
- **DoJ GBA Mediator Panel:** [Official 2024 Roster (PDF)](https://www.doj.gov.hk/tc/legal_dispute/pdf/GBA_Mediator_Panel_2024_tc.pdf)
- **HKPMA, MHJMC & HKMC Appointments:** [HKPMA Executive Committee](https://www.hkpma.net/executive-committee-members) · [MHJMC Board of Directors](https://www.mediationcentre.org.hk/tc/CCPIT/the_board.php) · [HKMC Organization Structure](https://www.mediationcentre.org.hk/tc/aboutus/OrganizationStructure.php)
- **Credly Verification (Triple-ISO Lead Auditor):** [Fellow of Management Systems Auditing](https://www.credly.com/badges/c6abd067-0cd9-47c5-bcbd-8becd6e86429/public_url) · [Full Badge Wallet](https://www.credly.com/users/chi-kei-jacky-law/badges)（[ISO/IEC 42001:2023](https://www.credly.com/badges/85122d24-6931-4818-9404-a964f6c0c204) · [ISO/IEC 27701:2025](https://www.credly.com/badges/2125a516-92d9-4d2a-b74d-b4a21fb1ae22) · [ISO/IEC 27001:2022](https://www.credly.com/badges/b9998398-7f08-43e2-9807-098076849949)）
- **HKCS W3C Credential (MHKCS):** [Verify ID: 019dd246](https://hkcs.org.hk/verify/?id=019dd246-6cba-724a-8360-476e1965a1fb)
- **Oracle CertView:** [OCI 2025 Generative AI Professional](https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=E9A6CD33539B3B4476ECF08CDF00F0935F8A39101F74B1C929B7683E4FCF4096)
- **Academic, Developer & Identity Proofs:** [ORCID: 0009-0006-0855-0842](https://orcid.org/0009-0006-0855-0842) · [keybase.io/jackylawck](https://keybase.io/jackylawck) · [GitHub](https://github.com/jackylawck) · [LinkedIn](https://www.linkedin.com/in/jackylawck)

---

## License

The website structure, architectural designs, and source code are open-source and licensed under the [MIT License](LICENSE).
