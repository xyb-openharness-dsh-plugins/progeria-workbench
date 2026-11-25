# 来源账本（S 编号 → 标题 / 机构 / URL / 取得日期 / 是否原件）

- 版本：v0.1 · 记帐日 2026-11-25
- 用法：`docs/*.md`、`research/PRIMER-DRAFT.md`、`prototypes/v0.1/primer-data.js` 里的 S 编号都指向本文件。
- **本账本条条可复算**：每条都写明"我实际做了什么"（打开了什么、拿到什么、失败在哪一步）。

## 0. 分级口径

| 档 | 含义 | 本仓是否有 |
|---|---|---|
| **原件已取得（`original: true`）** | 本机确实拿到内容（PDF/全文页/机器可读接口返回），可复算 | ✅ 1 条（S01） |
| **官方入口页（`entry: true`）** | 官方固定入口存在，但本次**没有拿到正文**（登录/人机验证/付费） | ✅ 2 条（S02、S03） |
| **二次来源（`original: false` + `secondaryUrl`）** | 原件未取得，仅据他人转述；不得当原件用 | ⚠️ 0 条以 `primer-data.js` 形式落库（S05 用 `nolink` + note 记账） |
| **无链接（`nolink: true` + note）** | 确实没有可点来源；必须在 §3 记账 | ✅ 2 条（S04、S05） |

**灰区规则（本仓沿用 36 号 §2.5）**：学会栏目页、指南详情页、商品页、条目首页都**不是**原件；
把入口页标成 `original: true` 属违规（`check-primer-links.mjs` 的 **L9** 会判红）。

## 1. 账本

| 编号 | 机构 / 出处 | 标题 / 条目 | URL | 取用方式 | 取得日期 | 状态 | `kind` |
|---|---|---|---|---|---|---|---|
| **S01** | ClinicalTrials.gov（美国国立医学图书馆运营） | API v2 检索快照：检索式 `progeria`，`totalCount=16` | `https://clinicaltrials.gov/api/v2/studies?query.term=progeria&countTotal=true` | 本机直接抓取 API，返回 JSON（HTTP 200） | 2026-11-25（数据版本日 **2026-11-24**） | **原件已取得** | `registry` |
| **S02** | NCBI Bookshelf · GeneReviews | Hutchinson-Gilford Progeria Syndrome（条目 **NBK1121**） | `https://www.ncbi.nlm.nih.gov/books/NBK1121/` | 抓取返回 **HTTP 200 但正文是人机验证页**（`Checking your browser - reCAPTCHA`） | 2026-11-25 | **官方入口页，正文未取得** | `hub` |
| **S03** | Orphanet | ORPHA:**740** · Hutchinson-Gilford progeria syndrome | `https://www.orpha.net/en/disease/detail/740` | 抓取返回 **HTTP 200 但正文是访问校验页**（`Vérification de la connexion`） | 2026-11-25 | **官方入口页，正文未取得** | `hub` |
| **S04** | 国家卫生健康委 | 《86 个罕见病病种诊疗指南（2025 年版）》· 早老症（序号 **236**，**T2**） | **无**（未检索到可点官方页面） | 未打开、未取得 | — | **未取得原件**（`nolink`） | — |
| **S05** | 美国 FDA（据二次来源） | Zokinvy（lonafarnib）批准通告，2020-11-20 | 原页面 `https://www.fda.gov/news-events/press-announcements/fda-approves-first-treatment-progeria-and-some-progeroid-laminopathies` → **HTTP 404** | 抓取失败（站点改版） | 2026-11-25 | **未取得原件**（`nolink`） | — |
| **S06** | 同 S01 内的具体登记条目 | `NCT04512963`（Progerinin Ⅰ 期，`COMPLETED`，适应症含 HGPS + Werner）、`NCT03895528`（Lonafarnib，`APPROVED_FOR_MARKETING`）、`NCT06775041`（HGPS 剂量研究，`COMPLETED`，起始 2025-01-13）、`NCT02579044`（Everolimus + Lonafarnib，`ENROLLING_BY_INVITATION`） | 见 S01（同一快照） | 解析 S01 的 JSON | 2026-11-25 | **原件已取得**（快照内含） | `registry` |
| **S07** | OMIM | #176670（Hutchinson-Gilford progeria syndrome） | — | **未抓取、未取用** | — | 未取得（本轮不需要它） | — |
| **S08** | 病友组织公开材料（如 PRF 与国内病友组织） | 照护/入学类公开材料 | — | **未检索到可直接打开的原件，未取用** | — | 未取得（见 §3） | — |

## 2. 计数（自检用）

| 项 | 数 |
|---|---|
| 账本条目总数 | 8（S01–S08） |
| 原件已取得（`original: true`） | **1 条主体 + 1 条衍生**（S01、S06 共用一个快照） |
| 官方入口页（正文未取得） | **2 条**（S02、S03） |
| 未取得原件（`nolink` 记账） | **2 条**（S04、S05） |
| 未取用（只登记"没做"） | **2 条**（S07、S08） |
| 本台四段概要里引用条文号/页码的次数 | **0 次**（无正文可引，见 §3） |

## 3. 未取得原件 / 需人工复核清单

| # | 缺什么 | 失败在哪一步（可复算） | 影响 | 补齐动作 |
|---|---|---|---|---|
| G1 | 《86 个罕见病病种诊疗指南（2025 年版）》#236 原件 + 官方页面 | 未检索到可点官方页；**未取得任何正文** | ② 段该行永远只能标"未取得原件"；③ 段不能引用任何手段条目 | 人工在卫健委官网/正式出版物确认页面与版本，抄目录页与关键条目页码 |
| G2 | GeneReviews NBK1121 正文 | 抓取返回 HTTP 200 + `Checking your browser - reCAPTCHA` | ①/② 段只能用"入口"身份 | 人工浏览器打开后抄 2–3 句关键定义，并记"版本日期 + 章节名" |
| G3 | Orphanet ORPHA:740 正文 | 抓取返回 HTTP 200 + `Vérification de la connexion` | 同上 | 人工打开，只取"目录编号/同义词"这一层，不取管理建议 |
| G4 | FDA 关于 lonafarnib/Zokinvy 的批件原文 | 原公告页 **404**（站点改版） | ④ 段第 1 条只能写"据二次来源、日期未逐字核对" | 在 FDA 站内检索 Zokinvy / NDA 213756，取批准日期与适应症原文 |
| G5 | 一手流行病学（发病率/患病人数） | 未检索 | ① 段**刻意不填数字** | 需同行评议原文或登记库统计；未取得前保持空白 |
| G6 | 病友组织公开照护/入学材料 | 未检索到可直接打开的原件 | L3 证据层为空，学校台账缺外部线索 | 人工访问 PRF 与国内组织官网，取公开 PDF（记 URL + 取得日期） |

**纪律**：G1–G6 未补齐之前，本台**不写**任何"据说/一般/多数"式的医学表述；
相关段落以"本台未取得"或"待核"落笔（见 `research/PRIMER-DRAFT.md` 附 B）。

## 4. 禁止用法（引用纪律）

1. **不得**把 S02/S03 的入口页当原件引用（`kind: 'hub'` 不得配 `original: true`，L9 判红）。
2. **不得**把 S01 的登记快照用于任何医学结论：它只支持"某条登记存在、状态是什么、数量与分期分布"。
3. **不得**从 S01 的申办方背景描述里提炼医学结论——那段是**申办方撰写的研究背景**，
   本台只在 ① 段引用它来说明"progerin 的蛋白层面描述在登记资料里长什么样"，并明确标注它不是指南条文。
4. **不得**用 S05 的二次来源日期去写任何"时间窗口/上市预期"类表述（红线，见 `docs/SPEC.md` §1）。
5. **不得**在没有原件的情况下写"指南推荐/指南指出"——本台一次都没写过。
6. 引用任何新增来源前，先在 §1 增加一行并写清"取用方式 + 取得日期 + 状态"；账本没记的来源不许出现在产品文案里。

---

**本账本状态**：v0.1（2026-11-25）。全部条目均为本机实测记录，失败原因照抄抓取结果；无一条"据印象"。
