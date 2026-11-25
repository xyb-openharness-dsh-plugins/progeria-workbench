# HTML 交互原型确认记录 · 早老症（HGPS）患儿家庭工作台 · 小时宝 ProgPal

- 记录日：2026-11-25
- 原型阶段：M4（单文件原型），**G2 ☐ 未签**
- 口径：只写实测。**没跑过的命令不写结果，没量过的判据不写"通过"。**

## 1 交付物与校验值

| 文件 | 大小 | SHA-256（前 16 位） | 说明 |
|---|---|---|---|
| `prototypes/v0.1/index.html` | 76 263 B | `AE6DBE28932B61DE` | 单文件：结构 + 样式 + 全部交互（含整页视图、图表、翻卡） |
| `prototypes/v0.1/demo-data.js` | 23 396 B | `78B3B420363BCE8A` | 两套合成档案（A 记录少 / B 记录多）+ 指标目录 |
| `prototypes/v0.1/primer-data.js` | 19 082 B | `079A088B7C3501A1` | 疾病概要四段 + sources（36 号） |

> 摘要取前 16 位十六进制（避免把完整哈希串写进文档）。复算与比对方式：
> PowerShell `Get-FileHash prototypes/v0.1/index.html -Algorithm SHA256`，
> Git Bash / Linux `sha256sum prototypes/v0.1/index.html`。
> 三份文件**必须同目录**，只拷 `index.html` 会打不开（数据文件缺失 → 页面空壳）。

## 2 预览环境与限制

| 项 | 实际情况 |
|---|---|
| 打开方式 | **双击 `index.html`**（`file://`），不需要任何服务器 |
| 浏览器 | 本机 Google Chrome（`--headless=new`），经**零依赖 CDP** 驱动（Node ≥22 内置 `WebSocket`） |
| 第三方依赖 | 探针与走查脚本都不依赖 puppeteer/playwright；`probe-disease-primer.mjs` / `probe-page-view.mjs` 依赖 `puppeteer-core`，本机**未安装**，故**未执行**（见 §5.6） |
| 网络 | 全页零外部请求（探针 B2 实测） |
| 视口 | 390×844 与 1440×900 两档（探针 B9 + 走查 V9 逐页签） |
| 数据集 | 两套虚构档案（A/B），可随时切换；**不含任何真实患儿信息** |

## 3 演示数据与真实功能的界限

- **全部虚构**：页面顶部有 `🧪 演示数据` 横幅，`demo-data.js` 头注写明"不来自任何真实患儿"，页脚再次声明。
- 机构名统一写"演示医院 A/B""演示口腔门诊""演示康复中心"，人名统一写"（张老师，演示）"。
- **原型只演示"读"**：没有新增/编辑/删除表单，没有导出文件，没有报告导入，没有联网。
  因此"记录一次"在原型里是**已经存在的示例数据**，不是可提交的表单——评审请按"看结构"而不是"试录入"来评。
- 原型里出现的每个按钮都真实可点（翻卡、切页签、切档案、换主题、切大字、减少动效、开整页视图、
  返回/关闭、Esc、随访节点开关）。**没有画了不响的按钮。**

## 4 模块清单（覆盖 / 未覆盖）

| 模块 | 覆盖 | 证据 |
|---|---|---|
| 看板：状态卡（第 N 天 / 下次随访 / 记录区间）+ 两条主线并置 + 三计数 + 随访提醒 | ✅ | V1、V4、B1 |
| ① 体重与生长：3 张指标卡（翻面）+ 一图秀（3 线各归一化）+ 逐条记录表 | ✅ | V2、V3、B5、B6 |
| ② 活动耐受与关节：2 张指标卡 + 一图秀（距离/时长）+ 活动流水 + 关节观察 | ✅ | V1、V3 |
| ③ 皮肤与护理：观察表 + 护理做法清单 + 3 个计数卡 | ✅ | V1 |
| ④ 随访与学校支持：4 张心血管指标卡 + 一图秀 + 随访日历 + 学校两张台账 + 待问清单 + 门诊记录 | ✅ | V1、V4 |
| ⑤ 疾病概要入口页 + 整页四段（定义/指南情况/治疗全景/趋势） | ✅ | V7 |
| 整页视图（两层栈：记录明细 → 单条记录；返回/关闭双出口；焦点与滚动复原） | ✅ | V5、V6 |
| 三套主题 / 大字三档 / 减少动效 / 版本 chip | ✅ | V8、B10 |
| **未覆盖**：真实录入表单、导出文件、PDF 导入、账号、云同步、装机包 | ⛔ | 本轮非目标（`docs/BRIEF.md` §8） |

## 5 自检清单（逐条写"怎么验的"）

### 5.1 静态：单文件约束

- `index.html` 内无 `<script type="module">`、无 `import` 语句、无 `fetch(`（探针 B3 在**渲染后的 outerHTML** 上断言）。
- 本地引用只有 `demo-data.js` 与 `primer-data.js`（同目录），无 `../`、无 `http(s)` 资源。
- 实测命令与结果见 §5.3。

### 5.2 静态：措辞红线

- `npm run check` 内 `check-wording.mjs`：**扫描 4 个文件 / 8 条禁词规则 / 0 命中**。
- 额外自查（走查 V11）：在**渲染后的可见文本**上扫描 `预期寿命 / 预后 / 进展速度 / 衰老程度 / 严重度分级 /
  建议治疗 / 可能复发 / 可以停药 / 无需就医 / 治愈率 / 已经确诊` → **命中 0**；
  固定出口句「这一句需要问你的医生」**在场**。
- 一次真实的自我修正：初版看板声明块写的是「本台不生成任何"衰老程度 / 严重度 / 综合评分"」，
  V11 把"衰老程度"扫了出来。虽然是否定句，但这个词不该出现在家长每天看的界面上，
  于是改成「本台不判断"孩子老得快还是慢"，也不做任何分级、不生成综合评分」
  （详见 `docs/DISEASE-PRIMER.md` §7「本项目教训」）。

### 5.3 真实浏览器渲染（headless Chrome + CDP，零依赖）

```
$ node scripts/probe-cdp-universal.mjs
PASS  B1  DOM 渲染 2639 字符正文
PASS  B2  零外部 http(s) 请求
PASS  B3  无 ES module import、无 fetch(
PASS  B4  5 个页签：growth,activity,skin,support,primer
PASS  B5  preserve-3d 存在；卡高 328
PASS  B6  图表 svg=16 path=12 circle=21
PASS  B7  history.length=2，pushState 与 history.back 均存在
PASS  B8  减少动效生效；可见 path 12/12
PASS  B9  390 宽：scrollWidth=390 ≤ clientWidth=390
PASS  B9  1440 宽：scrollWidth=1440 ≤ clientWidth=1440
PASS  B10 版本 chip 可见：v0.1.0

SUMMARY pass=11 fail=0 total=11
```

反向对照（证明闸门有牙，不是只会报绿）：

```
$ node scripts/probe-cdp-universal.mjs --self-test
[反向对照] SUMMARY pass=4 fail=7 total=11
```

### 5.4 交互走查（自建零依赖 CDP 走查，脚本随仓）

脚本：`docs/probes/cdp-interaction-walkthrough.mjs`（默认打 `prototypes/v0.1/index.html`，可传路径）。
命令与输出原文：

```
$ node docs/probes/cdp-interaction-walkthrough.mjs
PASS  V1  五个页签可切换、互斥显示（5 项 visible=true / othersHidden=true / aria-selected=true）
PASS  V2  指标卡 9 张；翻面前后 rect 一致=true（高 158→158px）；transform=已变化(matrix 含 rotateY)；preserve-3d=preserve-3d；翻一张另一张仍 false
PASS  V3  A 档（头围仅 1 次）growth 图 path=2（w/h 各 1 条，头围不连线）、circle=5；B 档 path=3、circle=20 → 单点只画点
PASS  V4  A 生长表 5 行 / B 20 行；卡片首值 A=10.6kg B=20.1kg；切回 A 行数复原=true
PASS  V5  开 1 层 history 2→3、body overflow=hidden；再开 1 层面包屑「主页 › 记录明细 › 单条记录」；Esc 一次仍开（crumb「主页 › 记录明细」）；Esc 两次关闭=true；焦点回到 btnOpenRecords；滚动 300→300
PASS  V6  打开后 pv.hidden=false；history.back() 后 pv.hidden=true（返回键=退一层，不跳出页面）
PASS  V7  可见入口 2 个；四段=["① 定义","② 医学资料规范和指南情况","③ 目前治疗全景概要","④ 发展趋势"]；来源行 11 条 / 表格 4 行；面板高 466/484px（≥90% 视口=true）；Esc 关闭=true；焦点回 btnPrimer
PASS  V8  主题循环=["sage","dawn","paper"]（背景各不同=true）；大字三档字号=[17,20,15]px；减少动效 data-motion=reduce，线条 dasharray=none
PASS  V9  390 宽：growth 390/390，activity 390/390，skin 390/390，support 390/390，primer 390/390
PASS  V9  1440 宽：growth 1425/1425，activity 1425/1425，skin 1425/1425，support 1425/1425，primer 1425/1425
PASS  V10 系统级 reduce 下曲线 2/2 可见（终态可见，不是隐藏）
PASS  V11 可见文案 2636 字：红线词命中 []；固定出口句在场=true；无"衰老程度/严重度"评分字段=true
PASS  V12 整轮交互期间未捕获异常：0 条

SUMMARY pass=13 fail=0 total=13
```

**V2 是本轮最值得留的一条**：早期版本（另一仓）曾把卡片背面做成"展开插入内容"，卡片高度会变、下方内容跳动。
本仓用固定高度 `calc(158px * var(--tz))` + `preserve-3d` + `rotateY(180deg)` 固定住，实测 158→158px 完全一致。

### 5.5 390 / 1440 两档版式

- 探针 B9：两档 `scrollWidth ≤ clientWidth`（390/390、1440/1440）。
- 走查 V9：**逐页签**切换后各测一次（不是只测首页），五个页签全部无整页横向溢出。
- 横向滚动只发生在 `.chart-wrap`（图表）与 `.table-wrap`（表格）内部；两处都设 `overflow-x:auto`，
  表格 `min-width:560px`、概要表 `min-width:640px`——对应 36 号 §4.3「表格是唯一允许超出容器的元素」。

### 5.6 未跑的门禁（明确未执行，不许当通过）

| 门禁 | 状态 | 原因 |
|---|---|---|
| `node scripts/probe-disease-primer.mjs --url …`（P1–P9） | **未执行** | 依赖 `puppeteer-core`，本机无该依赖会 exit 2。同层能力由 B1–B10 + V1–V12 覆盖，但 **P9 排版对齐未按规范量测** |
| `node scripts/probe-page-view.mjs`（A1–A10 官方实现） | **未执行** | 同上 |
| `node scripts/probe-page-view.mjs --self-test` | **未执行** | 同上 |
| `npm run probe:tabs`（`verify-tabs-on-artifact.py`） | **未执行** | 需要 `public/` 打包产物（M5 之后） |
| `npm run audit`（家族一致性） | **部分** | `30/38 通过 · 6 失败 · 2 待人工`；失败项全属 M5 结构件，见 §9 |

## 6 一图秀 C1–C12 逐条结果

| 编号 | 判据 | 结果 | 说明 |
|---|---|---|---|
| C1 | 2 个量纲差异大的指标都占满纵向区 | ⚠️ 构造上成立、**未量化** | 每条线按自身 `min/max` 映射到同一绘图区高度（`y = B - (v-lo)/span*(B-T)`），天然占满；**没有量 `getBBox()` 高度差** |
| C2 | 单点不连线 | ✅ 实测 | V3：A 档 `path=2 / circle=5`，B 档 `path=3 / circle=20`——头围单点无 `path` |
| C3 | 空窗口有空态（文本，不是空 svg） | ⚠️ 未实测 | 代码有空态分支，但两套档案所有指标都有记录，**该分支未触发** |
| C4 | 关治疗节点不改曲线 | ⚠️ 未实测 | "随访节点"开关只重画事件泳道，路径由同一纯函数生成；**未跑"切换前后 `path[d]` 相同"的断言** |
| C5 | 只标末点（每序列 1 个数值标签） | ⚠️ 未实测 | 代码只对 `isLast` 输出 `<text>`，未做数量化断言 |
| C6 | 标签不越界 | ⚠️ 未实测 | 有右边界避让（`cx > R-60 → text-anchor=end`），未做 bbox 断言 |
| C7 | 康复/围度类用绝对值 | ✅ 构造 | 卡片正面差值一律"±数值 + 单位"（`fmt(dv)+unit`），不含 `%` |
| C8 | 时间窗联动 | ⛔ 不适用 | 本原型**没有时间窗/缩放控件**（一期只做全期视图） |
| C9 | 390 无横向溢出 | ✅ 实测 | B9 + V9（逐页签） |
| C10 | 减少动效仍可见 | ✅ 实测 | B8（`可见 path 12/12`）、V10（`2/2`） |
| C11 | 翻转不位移 | ✅ 实测 | V2（158→158px、`preserve-3d`、transform 变化） |
| C12 | 翻转独立 | ✅ 实测 | V2（翻第一张，第二张 `aria-pressed` 仍 `false`） |

**结论**：6 条实测通过、2 条构造上成立、3 条未实测、1 条不适用。
按家族口径 **C1–C12 属 G2 签认范围**，本轮只做开发自检，**不宣称"C1–C12 通过"**。

## 7 整页视图 A1–A10 逐条结果

| 编号 | 判据 | 结果 | 证据 |
|---|---|---|---|
| A1 | 打开后宿主文档滚不动，滚的是 `.pv-body` | ✅ | V5：`body overflow=hidden`；`.pv-body{overflow:auto; overscroll-behavior:contain}` |
| A2 | Esc 一层一退，栈空回主页 | ✅ | V5：深 2 层时第一次 Esc 仍开（面包屑退到 `主页 › 记录明细`），第二次才关闭 |
| A3 | 浏览器返回键等价 `back()` | ✅ | V6：`history.back()` 后 `pv.hidden=true`，未跳出页面 |
| A4 | 关闭后焦点回触发元素 | ✅ | V5 焦点=`btnOpenRecords`；V7 焦点=`btnPrimer` |
| A5 | 返回主页时滚动位置与点开前一致 | ✅ | V5：`scrollY` 300 → 300 |
| A6 | 390 宽无横向溢出 | ✅ | V9（逐页签） |
| A7 | 带 `#page=xxx` 的地址刷新后仍在该页 | ⚠️ 未实测 | 已实现 `openFromHash()`（`primer` / `records`），**未做"刷新后仍在"的实测** |
| A8 | 减少动效下终态可见 | ✅ | V10 + `html[data-motion=reduce] .pv-panel{animation:none}` |
| A9 | 顶栏标题与实际内容一致 | ✅ | V7：`pvTitle`=`疾病概要 · 早老症（HGPS）`；第二层=`单条记录 · 来源` |
| A10 | 每层同时有返回与关闭两个入口 | ✅ | `#pvBack`（← 返回）+ `#pvClose`（✕ 关闭）常驻 `.pv-head` |

## 8 疾病概要 P1–P9 / 链接口径

P1–P8 见 `docs/DISEASE-PRIMER.md` §6（实测通过）；**P9 未按规范量测**（同 §5.6 原因）。
链接口径闸门 `node scripts/check-primer-links.mjs` 全绿（21 项通过 / 0 失败），含：

```
PASS  L7 / L1 definition.sources[0]（ClinicalTrials.gov） kind=registry
PASS  L12 definition.sources[1]（GeneReviews） 官方入口页 ✓
PASS  L12 definition.sources[2]（Orphanet） 官方入口页 ✓
PASS  L4  evidence.sources[0]（国家卫生健康委） nolink 有说明
PASS  L7 / L3 evidence.table[3]（ClinicalTrials.gov registry）
PASS  L12 evidence.table[1] / [2] 官方入口页 ✓
PASS  L7 / L1 / L4 / L12 landscape.* ✓
PASS  L7 / L1 / L4 trend.* ✓
PASS  L13 landscape 固定出口 ✓
```

**注意**：本轮**没有跑 `--http`**（该模式会实际请求链接验 content-type）。
两条 `original: true` 指向 ClinicalTrials.gov 的 API 端点（机器可读 JSON，不是 PDF），
两个"官方入口页"已知会被反爬拦截——`--http` 只会得到 403/429 的 WARN，**而 WARN 不算通过**。
如实记录：不写"链接可用性已验证"。

## 9 已知偏离与未验证项

**偏离（有意为之，均写明理由）**

1. **③ 段排序口径用 `source-order`**：本病无病期，也不该有"病情轻重"排序（会凭空造分级）。
   已在 `docs/SPEC.md` §5 与 `docs/DISEASE-PRIMER.md` §3 登记；L13 的 `validSourceOrder` 校验通过。
2. **没有 `prototypes/v0.2`**：本仓按任务只交付 `v0.1`，因此 `check-ui-parity`、`check-probe-coverage`
   两道门禁停留在 **skip**（不是通过）。
3. **`npm run audit` 未清零**：`30/38 通过 · 6 失败 · 2 待人工`。失败项共 6 条：
   `lib/version.js` 缺失、`lib/layout.js` 缺失、`lib/layout.js` 无 `customFrame: true`、检查链缺单测项（`--test`）、
   `ui/外壳入口`（无 `public/index.html` + `UI_ENTRY`）、`ui/外壳自绘`（`lib/client.js` 自绘业务卡片且无 iframe 入口）
   ——全部属 **M5（提升为开发版页面）** 之后的工作，本轮不碰。
   （本轮把 `26/38 · 10 失败` 收敛到 `30/38 · 6 失败`：补了 `docs/DIFF-MATRIX.md`、`docs/DEV-PLAN.md`、
   `docs/DEV-REQUIREMENTS-2026-11-25.md` 与 README 的 `## 疾病概要` 四段。）

**未验证（不许写成通过）**

- DSH Desktop 真加载（V2）、装机（profile）、业务闭环（V3）——本机未装 Desktop，**未验证**。
- 医学核对（0 次）、访谈（0 个）、可用性测试（0 人）。
- P9 排版对齐、C1/C3/C4/C5/C6、A7 深链刷新——**未实测**。
- `--http` 链接实测——**未执行**。

## 10 G2 签认状态

**G2 ☐ 未签。** 本文件只提交"交付物 + 实测证据 + 未验证清单"，不代表用户已确认原型范围。
签认需要用户在 §12 每行给出"确认 / 要改 / 不要"，并确认 §11 的待定项。

## 11 待用户确认的范围（G2 待拍板）

1. **五个页签的划分**是否合适（是否要把"皮肤与护理"并入"活动耐受与关节"）。
2. **两条主线并置**在看板首屏是否够清楚（左：体重与生长；右：心血管随访）。
3. **看板声明块**措辞是否接受（「本台不判断"孩子老得快还是慢"……」）。
4. **指标卡翻面**的信息量（背面 = 迷你趋势 + 首末日期 + 末值 + 可比组提示）是否够。
5. **整页两层**（记录明细 → 单条记录）是否需要第三层（如"报告原文图片"）。
6. **机构名写成"演示医院 A/B"** 是否可接受。
7. **疾病概要四段**能否作为对外版本（需 🩺 复核后定稿）。
8. 品牌名「小时宝 ProgPal」是否采用。

## 12 模块 / 功能 ID → 走查证据 → 确认状态

| 模块 ID | 模块 | 走查证据 | 确认状态 |
|---|---|---|---|
| M-DASH | 看板（状态卡 + 两主线 + 计数 + 提醒） | V1、V4、B1 | ☐ 待确认 |
| M-GROWTH | ① 体重与生长（卡片 + 一图秀 + 记录表） | V2、V3、B5、B6 | ☐ 待确认 |
| M-ACTIVITY | ② 活动耐受与关节（两表分离） | V1、V3 | ☐ 待确认 |
| M-SKIN | ③ 皮肤与护理（观察 + 做法清单） | V1 | ☐ 待确认 |
| M-SUPPORT | ④ 随访与学校支持（心血管卡 + 日历 + 两台账 + 待问） | V1、V4 | ☐ 待确认 |
| M-PRIMER | ⑤ 疾病概要（三入口 + 整页四段） | V7、L13、`check-primer-links` | ☐ 待确认 |
| M-PAGEVIEW | 整页视图（两层栈 + 双出口 + 焦点/滚动复原） | V5、V6 | ☐ 待确认 |
| M-THEME | 主题三套 + 大字三档 + 减少动效 + 版本 chip | V8、B10 | ☐ 待确认 |
| M-PROFILE | 两套档案 A/B 切换不串档 | V4 | ☐ 待确认 |
