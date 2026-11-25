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
