# DEV-PLAN · 早老症（HGPS）患儿家庭工作台 · 里程碑与当前断点

- 版本：v0.1 · 2026-11-25
- 口径：每个里程碑必须能回指到命令输出或文件证据（见 `docs/MILESTONE-EVIDENCE.md`）。
- 闸口：G1 ☐ 未签 · G2 ☐ 未签 · G3 ☐ 未冻结。

## 0. 里程碑总表

| # | 里程碑 | 交付物 | 状态 | 证据 |
|---|---|---|---|---|
| M0 | 起盘：读约定、跑基线 | 基线三闸（check / audit:loop / primer-links）| ✅ 完成 | `MILESTONE-EVIDENCE.md` §M0 |
| M1 | 调研与需求假设 | `docs/USER-RESEARCH.md`（0 访谈声明 + 证据分层 + 缺口） | ✅ 完成（**0 访谈，全部标假设**） | §M1 |
| M2 | 契约草案（G1 材料） | `docs/BRIEF.md`、`SCENARIOS.md`（8 条）、`DIFF-MATRIX.md`（4 条）、`SPEC.md` | ✅ 完成（**G1 未签**） | §M2 |
| M3 | 领域模型草案 | `SPEC.md` §4（11 个实体）+ 原型数据层 | ✅ 草案（G3 才冻结） | §M3 |
| M4 | HTML 原型（单文件） | `prototypes/v0.1/{index.html,demo-data.js,primer-data.js}` | ✅ 完成（**G2 未签**） | §M4 |
| M5 | 提升为开发版页面（`public/`） | `public/index.html` + `UI_ENTRY` + `lib/layout.js` + `lib/version.js` | ⛔ **未开始**（G2 之后） | — |
| M6 | 生产业务实现（读模型/命令用例） | `lib/*`、`dsh/*` 路由 | ⛔ 未开始 | — |
| M7 | 测试与修复 | `test/*.test.mjs`（已有骨架用例）、端到端用例 | ⛔ 部分（仅有骨架用例） | — |
| M8 | 打包与装机（DSH Desktop RC） | tgz + profile 登记 | ⛔ 未开始（本机未装 Desktop，未验证） | — |
| M9 | 收口：测试用例 ≤2 + 验收矩阵 | `docs/ACCEPTANCE.md`、`docs/TEST-CASES.md` | 部分（ACCEPTANCE 已出；TEST-CASES 未做） | §M9 |

## 1. 本轮（M0–M4）完成边界

**做完了**：调研文件（含 0 访谈的诚实声明）、四条差异矩阵、8 条场景、G1 SPEC 草案、单文件可交互原型
（5 页签 + 指标卡 3D 翻面 + 一图秀 + 整页视图 + 三套主题 + 大字 + 减少动效 + 版本 chip + 两套档案）、
四段疾病概要（整页视图、三个入口）、来源账本、原型自检记录。

**没做**：任何业务代码、`public/` 开发版、数据库、打包、装机、Desktop 真加载、导出文件、报告导入、
医学核对、访谈、可用性测试。

## 2. 下一里程碑（M5）的进入条件

1. G2 签认：用户逐模块确认 `prototypes/v0.1/` 的范围（见 `docs/PROTOTYPE-REVIEW.md` §11）。
2. `docs/USER-RESEARCH.md` §6.2 三条医学核对有结论。
3. 五条待确认项（BRIEF §9）有决定。

## 3. 已知结构缺口（不阻塞本轮，但发布前必须补）

| 缺口 | 影响 | 何时补 |
|---|---|---|
| `lib/layout.js`（面板参数唯一来源，`customFrame: true`） | `npm run audit` 判红 | M5 |
| `lib/version.js`（版本生成物） | `npm run audit` 判红 | M5 |
| `public/index.html` + `UI_ENTRY` | 装机后只有外壳、无业务界面 | M5 |
| 检查链缺单测项（`check` 未包含 `--test`） | `npm run audit` 判红 | M5（需改 `package.json`，本轮不动） |
| `probe-disease-primer.mjs` 未跑（缺 puppeteer-core） | P9 排版对齐未按规范量测 | M5 或换环境 |
| `prototypes/v0.2` 基线缺失 | `ui-parity` / `probe-coverage` 闸门停留在 skip | M5 |

## 4. 变更记录

| 日期 | 变更 |
|---|---|
| 2026-11-25 | 首版：M0–M4 完成，M5 起标注未开始 |
