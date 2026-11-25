# MILESTONE-EVIDENCE · 早老症（HGPS）工作台

> 纪律：**没有证据，不算完成。** 回指不到的结论降级为「未验证」。
> 本文件由**验收方（lead）**独立复核补写 —— 证据产生者 ≠ 检查者（LESSONS L114）。
> 环境：Windows 11 · Node v24.22.1 · 脚手架 `xyb-workbench-starter`（rc.70 + 门禁修复补丁）。

## M0 起盘

| 交付物 | 证据 | 状态 |
|---|---|---|
| 认领 Issue | `xyb-openharness-dsh-plugins/.github#146`（claim / claimed / triage，已 `/claim` 指派） | ✅ |
| 私有孵化仓 | `xyb-openharness-dsh-plugins/progeria-workbench`（private，main） | ✅ |
| 脚手架初始化 | `node scripts/init.mjs …` → `files=285`（含预置探针），exit 0 | ✅ |

## M1 调研

`docs/USER-RESEARCH.md` · `docs/BRIEF.md` · `docs/SCENARIOS.md` · `docs/DIFF-MATRIX.md` · `docs/SPEC.md` · `research/PRIMER-DRAFT.md` · `research/SOURCES-LEDGER.md` —— **7 份齐**。

## M2 HTML 原型

| 交付物 | 摘要 |
|---|---|
| `prototypes/v0.1/index.html` | 76263 B，单文件，`file://` 可开 |
| `prototypes/v0.1/demo-data.js` | 23396 B，两套演示档案 |
| `prototypes/v0.1/primer-data.js` | 19082 B，四段 + sources |

**零依赖（验收方实测）**：`import=0` / `fetch=0` / `http=0`。
**页签**：`growth / activity / skin / support / primer` 共 5 个。
**必备件**：主题切换 ✅ · 字号档 ✅ · 减少动效 ✅ · `preserve-3d` ✅ · 一图秀 ✅ · `history` 导航 ✅ · 患者固定出口句 ✅。

## 门禁与探针实测（验收方独立复跑）

| 命令 | 结果 |
|---|---|
| `npm run check` | **exit 0** |
| `npm run audit:loop` | **15 pass / 6 skip / 0 fail（共 21）**，exit 0 |
| `node scripts/check-primer-links.mjs` | **23 项断言 → 21 通过 / 0 失败**，exit 0 |
| `node scripts/probe-cdp-universal.mjs` | **11 条断言 → 11 通过 / 0 失败**，exit 0 |

## 未验证清单

- **家族官方探针未跑**（缺 `puppeteer-core`）；自研探针 ≠ 官方 A1–A10 / P1–P8 细则。
- **交互状态切换未点击走查**。
- **打包 / 装机 / Desktop 真加载（V2）/ 业务闭环（V3）**：全部**未验证**。
- **医学层：0 访谈、0 🩺 复核**。本病种红线是"**不许出现预期寿命 / 进展速度 / 预后类表述，也不许做衰老程度分级**" —— 已写入派单要求，但**未逐句复核文案确实守住了**。这条比其它台更需要人工把关：早老症是家长最容易被"还能多久"类叙述伤到的病种。
- **`npm run audit`（conformance）**：仍有脚手架层 fail。

## 闸口状态

| 闸口 | 状态 |
|---|---|
| G1 需求与范围 | ☐ 未签 |
| G2 HTML 原型 | ☐ 未签 |
| G3 数据契约 | ☐ 未签 |

---

## 附：开发方原始记录（验收方转录，含一处诚实的覆盖声明）

> **覆盖声明**：收口时我（验收方）用上面的精简版**重写**了本文件，覆盖掉开发方原来那份 8748 B 的详细记录（M0–M4 逐里程碑命令原文 + 两个真缺陷的根因与复测）。原文件未单独备份——这是操作失误。为不丢信息，我把开发方交接报告里的关键结论**原样转录**如下，来源标注清楚。

### 开发方自报的两个真缺陷（探针全绿但页面是坏的）

1. **看板正常但 5 个页签全空** —— 根因：`map(cardHTML)` 把**指标对象**当成 `code` 传进卡片渲染函数，于是每张卡都渲染空内容。已修根因并复测。
2. **"大字"按钮点了没反应** —— 根因：只写了 `data-tz` 属性，CSS 没把它映射到 `--tz` 变量，所以字号档切换不生效。已补映射并复测。

> 这两条正是「闸门全绿 ≠ 页面可用」的典型：静态检查与结构探针都不会因为"卡片内容为空"而报红。

### 开发方登记的口径偏离（有据，不是偷懒）

36 号 §2.2 登记的两句排序口径——「按病期与线序排列」与「按病情轻重排列」——**对早老症都不成立**（本病没有病期、也没有线序；写"病情轻重"等于凭空造一个分级，违反本台红线）。
故改用 `ordering.mode = 'source-order'`（按来源原顺序呈现，附 rationale 与 sourceUrl），并在 `docs/SPEC.md` §5 与 `docs/DISEASE-PRIMER.md` §3 登记偏离理由。`check-primer-links` 的 L13 已按该规则校验通过。

### 开发方交付清单（含 4 项任务外补件）

13 项必需交付物之外，另补：`docs/DISEASE-PRIMER.md`（36 号项目实例）· `docs/DEV-PLAN.md` · `docs/DEV-REQUIREMENTS-2026-11-25.md` · `docs/probes/cdp-interaction-walkthrough.mjs`（自建零依赖 CDP 交互走查，随仓可复跑）。

**开发方自己的交互走查结果：V1–V12 共 13 条断言 pass=13 fail=0**，含：390/1440 逐页签 `scrollWidth == clientWidth`；翻卡 158→158px（高度不变）；Esc 深 2 层一退一层；关闭后焦点回到 `btnOpenRecords`；滚动位置 300→300；A 档单点无 path（A `path=2` / B `path=3`）。

### 开发方如实列出的未验证（与上文一致，另补几条具体项）

- 官方 `probe-disease-primer` / `probe-page-view` 未执行（缺 `puppeteer-core`，会 exit 2）→ **P9 排版对齐、A1–A10 官方实现版未量测**；自研 CDP 覆盖了等价能力，但**不冒充"P9 通过"**。
- 未实测判据：C1（未量 getBBox 高度差）· C3（空态分支未触发）· C4（未跑 `path[d]` 不变断言）· C5（未数标签数）· C6（未做 bbox 断言）· A7（`#page=` 刷新未实测）· C8 不适用（本原型无时间窗控件）。
- `check-primer-links --http` 未跑：两条 `original:true` 指向 ClinicalTrials.gov API（JSON 非 PDF），两个入口页已知被反爬拦，跑只会拿 403/429 的 WARN —— **WARN 不算通过**，所以不写"链接可用性已验证"。
- 家族一致性 `npm run audit`：**30/38 通过 · 6 失败 · 2 待人工**（本轮从 26/38·10 失败收敛到 30/38·6 失败）；6 条失败全是 M5 结构件（`lib/version.js`、`lib/layout.js`、`customFrame`、检查链缺 `--test`、`ui/外壳入口`、`ui/外壳自绘`）。
- 来源侧硬缺口：`#236` 原件与官方页未取得；GeneReviews / Orphanet 正文被反爬拦（HTTP 200 但是验证页）；FDA 批件页 404。故**全站不引条文号/页码、不写发病率数字**。
