# DEV-REQUIREMENTS · 2026-11-25（本项目强约束清单，每条都要能被执行或截图验证）

- 适用范围：`progeria-workbench` 原型阶段（M0–M4）全部产物。
- 口径：**每一条都必须有"怎么验"**。没有验证方式的不写进来（那属于愿望，不属于约束）。
- 与家族规范的关系：本文件只补本仓**额外的、病种特有的**硬约束；通用规范见 `AGENTS.md` 与 `docs/` 下各号文件。

## A 类：病种红线（违反了就不是本仓）

| # | 约束 | 怎么验（可执行） |
|---|---|---|
| A1 | **全站不出现"预期寿命""进展速度""预后"类表述** | 浏览器内 `document.body.innerText` 扫描这三个词 → 必须为 0；本轮实测 `hit=[]`（`docs/PROTOTYPE-REVIEW.md` V11） |
| A2 | **不做任何"老得快/老慢"的程度分级，不合成"衰老程度/严重度/综合评分"** | ① 结构与文案扫描：不存在 `score`/`grade`/`severity`/`aging` 之类字段或展示块；② 禁词扫描；③ 人工读一遍看板与页脚声明块 |
| A3 | **两条主线不合并**：体重与生长（主线一）与心血管随访（主线二）各自归一化、分别出图 | 一图秀里两组各画各的（① 页签 = growth 组；④ 页签 = cardio 组）；图上必须有"不可比"文字；不存在跨组聚合函数 |
| A4 | 禁词零命中：`建议治疗` / `可能复发` / `可以停药` / `无需就医` / `治愈率` | `node scripts/check-wording.mjs .` → 0 命中（`npm run check` 内已含） |
| A5 | 固定出口「这一句需要问你的医生」在每处会引出判断的位置都在场 | 浏览器内 `innerText.includes('这一句需要问你的医生')` → true；并逐页签人工确认 |
| A6 | 不复制指南正文，不引用条文号/页码 | 检索 `primer-data.js` 与 README：无 `第\s*\d+\s*条`、无 `P\d+\s*[-–]\s*P\d+`；来源账本 §2 "引用条文号/页码次数 = 0" |

## B 类：数据与记录纪律

| # | 约束 | 怎么验 |
|---|---|---|
| B1 | **两套合成档案**（A 记录少 / B 记录多），切换**整页联动不串档** | 走查：切 A↔B 后计数/卡片/图/表格同时变化，切回 A 数值复原（V4 实测：A 生长表 5 行 / B 20 行） |
| B2 | 每条测量记录必须有 `source`；`method + org` 组成**可比组**，跨组不连线 | 数据层：`series[].source` 全量非空；卡片背面在 `>1` 可比组时出现"已拆成可比组，不跨组连线" |
| B3 | 单次记录**只画点不连线** | A 档 `hc`（仅 1 次）→ 该序列无 `<path>`（V3 实测：A `path=2`，B `path=3`） |
| B4 | 活动耐受与关节/皮肤观察**分表**，表内**不写因果** | 结构：`activityLogs` / `jointLogs` / `skinLogs` 三张表字段不重叠；文案扫描无"因为…所以…"式句式 |
| B5 | `care` 只记做法，**无效果字段**；随访表**无结果列** | 字段枚举扫描：不存在 `effect/improved/effective/result/conclusion`；随访表列集合 = {日期,事项,类别,状态,机构,备注} |
| B6 | 随访状态只有两值（待做 / 已完成）；学校沟通状态只有三值（待回复 / 已回复 / 已落地） | 枚举扫描 + 走查；不存在"成功/失败/被拒绝/正常/异常"取值 |
| B7 | 派生值（差值、天数、计数）**只算不存** | 代码走查：`dayDiff/计数/差值` 均在渲染期计算，未写回数据对象 |

## C 类：原型形态（HTML 合同）

| # | 约束 | 怎么验 |
|---|---|---|
| C1 | 单文件可交互原型，`file://` 双击可开：**无 ES module import、无 fetch、无外链资源** | `node scripts/probe-cdp-universal.mjs` → B2 `零外部 http(s) 请求`、B3 `无 import / 无 fetch(` |
| C2 | 五个一级页签（①体重与生长 ②活动耐受与关节 ③皮肤与护理 ④随访与学校支持 ⑤疾病概要） | 探针 B4（实测 `growth,activity,skin,support,primer`） |
| C3 | 指标卡**固定高度 + 真 3D 翻面**（`preserve-3d` + `rotateY(180deg)`），不是展开插入 | 探针 B5 + 走查 V2：翻面前后 rect 一致（158→158px）、`transform-style: preserve-3d`、翻一张另一张仍 `false` |
| C4 | 一图秀：每条线独立归一化（全期 min/max）、单点不连线、空窗口给空态 | 探针 B6（有 svg）+ V3 + 图例显示"全期 min–max" |
| C5 | 整页视图：history 双入口（返回 / 关闭）、`open` 压栈、`close` 走 `history.back()`、Esc 只退一层 | 走查 V5/V6：开 1 层 history +1；Esc 两次才关；`history.back()` 等价退层；**无 `replaceState` 假装退栈**（源码检索） |
| C6 | 关掉后**滚动位置复原 + 焦点回触发元素** | V5：滚动 300→300；焦点回 `btnOpenRecords` |
| C7 | 主题 ≥2 套 + 大字 ≥3 档 + 减少动效 | V8：三套主题背景/主色互不相同；三档字号 15/17/20px；`data-motion=reduce` 时线条 `dasharray=none` |
| C8 | 版本 chip 首屏可见，值与 `package.json` / `VERSION` 同源 | 探针 B10（`v0.1.0`）；`VERSION` = `0.1.0` |
| C9 | 390 / 1440 两档**无整页横向溢出**（逐页签） | 探针 B9 + V9（五页签逐页签实测） |
| C10 | 减少动效下**终态可见**（不是隐藏） | 探针 B8（`可见 path 12/12`）+ V10（`2/2`） |
| C11 | 移动端网格轨道一律 `minmax(0,1fr)`；横向滚动只发生在图表/表格容器内 | 源码检索：`grid-template-columns` 无裸 `1fr`；`.chart-wrap`/`.table-wrap` 才有 `overflow-x:auto` |

## D 类：疾病概要（36 号）

| # | 约束 | 怎么验 |
|---|---|---|
| D1 | 四段固定顺序，缺段不合格 | 探针/走查 V7（四段标题实测）；`check-conformance` `primer/数据` |
| D2 | 数据唯一源 = `prototypes/v0.1/primer-data.js`，id 固定四个 | 静态解析 + `check-conformance` `primer/数据` |
| D3 | 每段有 `sources`；`original: true` 必带 `kind`；入口页不得标原件 | `node scripts/check-primer-links.mjs`（21 项断言，0 失败） |
| D4 | `landscape` 必须同时有 `points` 与 `exit`，且含 36 号 §2.2 两个关键词 | L13 通过（`L13 landscape 固定出口 ✓`） |
| D5 | 排序口径必须登记：本病无病期/无严重度分级 → 用 `ordering.mode='source-order'` + `rationale` + `sourceUrl` | L13 的 `validSourceOrder` 校验通过；口径写在 `docs/SPEC.md` §5 |
| D6 | 趋势段只写已发生事实、带日期/版本号、无展望词 | `check-conformance` `primer/趋势段` + README/`primer-data.js` 人工复核 |
| D7 | 形态是整页视图不是弹窗；三个可见入口 ≥2 | V7（可见入口 2 个在首屏；共 3 个入口：顶栏/状态卡/⑤ 页签） |
| D8 | README `## 疾病概要` 四段小标题与数据文件一致 | `check-conformance` `primer/README` + 人工对照 |

## E 类：门禁与证据

| # | 约束 | 怎么验 |
|---|---|---|
| E1 | 四道门禁全绿：`npm run check`、`npm run audit:loop`、`node scripts/check-primer-links.mjs`、`node scripts/probe-cdp-universal.mjs` | 逐条实跑并贴输出（`MILESTONE-EVIDENCE.md` §M4） |
| E2 | **不许改 `scripts/` 下已有门禁** | `git status`（本仓未 init git：以文件 mtime 与本轮改动清单核对，`scripts/` 无改动） |
| E3 | 演示数据必须标注虚构 | 页面顶部 `🧪 演示数据` 横幅 + `demo-data.js` 头注 + 页脚 |
| E4 | 无本机绝对路径 / 无 token | 检索 `prototypes/` 与 `docs/` 新产物：无 `E:\\`、无 `C:\\Users`、无 `sk-`/`ghp_` 等形态 |
| E5 | 0 访谈必须显式声明，不许写成"调研发现" | `docs/USER-RESEARCH.md` §0 与每条发现的【假设 D】标记 |
| E6 | 未验证项必须写"未验证"，不许写"通过" | `docs/ACCEPTANCE.md` 与 `docs/MILESTONE-EVIDENCE.md` 的未验证清单 |

---

**本文件状态**：v0.1（2026-11-25）。E1 已于本轮实测；A/B/C/D 类中的"走查"项均有 `docs/PROTOTYPE-REVIEW.md` 的 V/B 编号对应。
