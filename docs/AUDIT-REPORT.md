# Track B 独立审计报告：早老症工作台（小早老宝 ProgeriaPal · Issue #146 · 罕见病 #41）

- **审计对象**：`/Users/qinxiaoqiang/Downloads/progeria-workbench`
- **审计角色**：`auditor-b4`（Track B 独立只读 Auditor）
- **审计基准**：小 X 宝工作台三大防错门禁、M2/M3/M5/M6/M7 规范、G1 医学规范、双安全红线与视觉肉眼核验标准
- **审计结论**：**[audit-pass] 全部通过（Exit 0 / 零告警 / 零底本残留 / 视觉肉眼验收合格）**
- **审计日期**：2026-11-28

---

## 一、自动化门禁与单测核查结果

### 1. `npm run check` 门禁执行（Exit 0 全绿）
- **首两项防错门禁（严格前置）**：
  1. `node scripts/check-frontend-syntax.mjs .`：35/35 个 JS 文件全部通过 `node --check` 语法检测。
  2. `node scripts/check-css-classes.mjs .`：全量扫描使用 97 类，**未定义 CSS 类 0 个（≤ 2 硬门禁通过）**。
- **静态、宿主契约与数据门禁**：
  - `check-workbench-package.mjs`：静态包规范通过，`customFrame: true`、`businessSide: "left"`、`businessWidth: 0.65`。
  - `check-host-contract.mjs` & `smoke-activate.mjs`：符合宿主 `register()` 校验与双会话形态桩件激活测试。
  - `check-probe-coverage.mjs`：8 条叶子路由 100% 覆盖。
  - `check-version-literal.mjs`：全仓页面字面量与 `lib/version.js`（`v0.1.0`）逐一对应。
  - `check-static-refs.mjs`：`public/index.html` 的 10 个本地引用全部真实存在。
  - `check-choice-limit.mjs` & `check-assertion-strength.mjs`：7 个探针「先证有东西，再比不变」断言守卫全部达标。
  - `check-derivative-leftovers.mjs .`：扫描 97 个文件、25 条底本词表，**0 底本残留**。
  - `check-trial-snapshot.mjs .`：`research/progeria` 真实临床试验快照 43 条（34 条来源状态），快照一致性与官方入口链条校验 100% 通过。
  - `check-agent-pane-contract.mjs .`：14/14 AI 面板通信契约全过。
  - `check-data-dir.mjs .`：安全目录清单校验通过。
  - `check-trial-matching.mjs .`：四段粗筛逻辑、三态证据链与硬性排除规则全过。
  - `check-patient-create.mjs .`：多患者档案（新建写 `is_demo=0`，与 demo 并存隔离）真实写库闸门通过。
  - `check-schema-words.mjs .`：`0001_initial.sql` 与 `schema.sql` 无判读类命名，SHA-256 与 `freeze-contract.md` 逐字节一致。
  - `check-placeholder-free.mjs .`：随包文件扫描 48 个文件，未落地的占位符与 TODO = 0。
  - `check-wording.mjs .`：扫描 41 个文件，8 条患者端禁词规则 0 命中。
  - `check-ui-parity.mjs`：`public/` 八部件与 `prototypes/v0.2` 定点移植一致（六件逐字节一致，两件仅白名单替换点）。
  - `check-route-prefix.mjs`：路由前缀同源（`slug=progeria-workbench` · `API_PREFIX=progeria` · `UI=/progeria/`）。
- **单元测试全量集成**：`check` 末尾包含并执行 `test/*.test.mjs`，15/15 PASS。

### 2. `npm test` 独立单测运行（Exit 0 · 15/15 PASS）
```
✔ 资料目录安全拒绝清单拦截主目录/桌面/下载根目录/tmp 并允许专用子目录落库 (169.9ms)
✔ MinerU Token 0600 落盘且文件优先于环境变量 (1.2ms)
✔ MinerU 本地抽取 体重/BSA/cfPWV/ALT 候选、核对入库与重复冲突拦截 (84.5ms)
✔ server readJsonBody 超过上限触发 413 守卫 (0.8ms)
✔ tgz 里必须有 cordis.patch.yml（否则宿主不会加载本插件） (0.7ms)
✔ 有 public/ 就必须随包发出（漏了它装机后业务区空白） (0.6ms)
✔ 有 schema/migrations/ 就必须随包发出（漏了它装进去是空库） (0.1ms)
✔ files 白名单里声明的每个路径都真实存在于仓库 (32.5ms)
✔ schema/0001_initial.sql 与 schema/schema.sql 逐字节一致且为 17 张表 (2.2ms)
✔ freeze-contract.md 登记的 SHA-256 与 0001_initial.sql 一致 (0.5ms)
✔ 健康志愿者（如 NCT04512963）与预防性疫苗临床试验触发硬性排除（pct: 0, tier: 硬性条件不满足） (1.4ms)
✔ 可对照项 < 2 不给百分数（pct: null），高吻合早老症试验输出百分数与分母行 (0.5ms)
✔ 真实临床试验 SQLite 快照可读且带诚实性声明 (0.5ms)
✔ public/ 全部产物与 prototypes/v0.2 定点移植一致且不含风格选择器 (3.1ms)
✔ 多档案建档（is_demo=0）、各类条目写入、隐私标记与导出排除私密记录 (86.6ms)
```

### 3. `npm run verify:m2` 探针与端到端验收（Exit 0）
- 本机无头浏览器 8/8 路由遍历渲染通过。
- 3D 翻转指标卡实测翻转等待时间 `820ms >= 750ms`。
- 390px 移动端视口实测 **0 横向溢出（overflow-x = 0）**、控制台 0 报错。
- 自动化生成 4 张高清实渲截图并校验文件尺寸（全部 > 50KB）。

### 4. `npm run audit` 达标自检（Exit 0）
- 执行 `node scripts/check-conformance.mjs .`：**45/45 通过 · 0 失败 · 0 待人工**。

---

## 二、源码设计、前任词条与双安全红线深度审计

### 1. 数据库模式与冻结契约
- `schema/0001_initial.sql` 与 `schema/schema.sql` 逐字节比对（`cmp -s`）完全一致。
- SHA-256 哈希值：`a7ccddcaac8d827b4a411a682e1ee7c10e7c9d6ed72e65e6f6bb9e3376767b6b`，在 `schema/freeze-contract.md` 准确记录。
- 核心业务表 17 张，包含 `subjects`、`clinical_metrics`、`treatments`、`saved_trials`、`alerts`、`mineru_tokens` 等；**严禁包含判读列（0 判读列，符合中立性事实层定义）**。

### 2. 前任疾病词条与 TODO 残留清零
- 全局检索业务代码与静态资源（排除 node_modules），搜索前任工程底本词条（`sepsis`、`delirium`、`gorlin`、`gi-perforation`、`aki`、`pv`、`pmf`、`gctb`、`骨巨细胞`、`真红`、`腹膜炎` 等），业务层、前端逻辑与样式中残留为 **0**。
- 全仓扫描未落地的 `TODO`、`FIXME` 残留为 **0**。

### 3. 早老症双安全红线完整落地
- **安全红线 1（早发动脉粥样硬化心脑血管急症 + 极高危困难气道）**：
  - 明确胸痛胸闷、偏侧肢体无力/麻木、言语含糊、晕厥或突发剧烈头痛等急症预警，提示家属即刻启动急诊绿色通道排查卒中或心肌梗死。
  - 强调患儿日常全天候随身携带保温水杯充分水化（尤其夏季、发热或轻度腹泻期间），防止低血容量诱发脑缺血发作（TIA）。
  - 强调患儿小下颌、张口受限与颈部僵硬所致极高危困难气道风险，非必要避免全麻；确需全麻时明确须由资深儿科麻醉团队备齐小儿纤维支气管镜与急救预案。
- **安全红线 2（洛那法尼 Lonafarnib 基于 BSA 精确核对剂量 + CYP3A 相互作用避让）**：
  - 严格以患儿最新身高体重按 Mosteller 公式核算的体表面积（BSA，≥0.39 m²）作为洛那法尼（115→150 mg/m² BID）剂量核对唯一客观依据，严禁非专科医生随意调整。
  - 严禁联合使用中效/强效 CYP3A 抑制剂（克拉霉素、伊曲康唑、伏立康唑、西柚汁等）或诱导剂（利福平、圣约翰草），定期监测肝酶 ALT、血小板与电解质脱水状态。
  - 指标卡背板与看板明确标注红线预警与专科医生核对提示。

### 4. 前端组件与交互规范
- **离散点模式（`chartMode: 'dots'`）**：
  - `tia_angina_alerts`（TIA/心绞痛急症警报节点）与 `gi_joint_score`（胃肠道反应与关节受限离散观察）配置 `chartMode: 'dots'`，前端渲染带竖直基准虚线圆点，不与连续指标强行连成折线。
- **3D 翻转卡片属性**：
  - `.flip-front` 与 `.flip-back` 均显式声明 `backface-visibility: hidden` 及 `-webkit-backface-visibility: hidden`，翻转动画时间平滑，无背面透叠现象。
- **一图秀右侧安全留白与泳道解耦**：
  - `padR = 192`（严格满足 `padR >= 168`），右侧末端指标名与最新读数（如 `BSA 0.56 m²`、`GI/关节评分 1 分`、`cfPWV 6.5 m/s`）完整展示，无截断无贴边。
  - 顶部 4 条独立错行治疗泳道（洛那法尼、阿司匹林与水化保护、高热量小餐营养支持、温和物理康复）独立排布，开关泳道不改变数值曲线的 Y 轴 `path[d]` 坐标。
- **临床试验硬性排除逻辑**：
  - `trial-match.js` 针对健康受试者（如包含 `healthy volunteer`、`healthy subject`）或预防性疫苗研究强制返回 `{ pct: 0, tier: '硬性条件不满足' }`，待确认项按 0 计，单列显示且不排在首位。

---

## 三、渲染截图壁报视觉肉眼审阅（`read_file` 验收）

依用户规则及防错门禁，Auditor 亲自调用 `read_file` 对以下 4 张截图进行肉眼审阅：

1. **`01-dashboard-overview.png`（看板全景）**：
   - 顶部状态栏、左侧早老症专业导航栏与主视区布局优雅清晰；
   - 档案切换器展示辰辰（示例 · 7岁 · 经典 LMNA c.1824C>T）；
   - 演示模式黄色风险提示卡醒目；
   - 右上角「早老症照护双安全红线」卡片清晰阐明心脑血管急症水化、极高危困难气道与洛那法尼 BSA 剂量/CYP3A 禁忌；
   - 指标卡与行动清单排版规整，字体清晰无锯齿，无任何内容遮挡或溢出。
2. **`02-metrics-cards-flip.png`（3D 翻转指标卡实渲）**：
   - 上半部分清晰展示「生长发育与 BSA 剂量锚点」两张连续指标卡（体重、BSA）；
   - 下半部分展示「早发心血管僵硬度与血压监测」两张卡片，其中 `cfPWV` 处于 180° 翻转后的背面（背板折线趋势图与多学科说明）；
   - **重点核查**：正面内容完全隐去，无任何透叠穿透伪影，`backface-visibility: hidden` 表现完美。
3. **`03-timeline-chart.png`（一图秀全屏时序）**：
   - 顶部指标选择器（8 个指标）与治疗泳道开关单行清晰排布；
   - 顶部 4 行错位彩色半透明治疗泳道完整呈现；
   - 中部平滑曲线（BSA、cfPWV）与底部离散圆点（GI/关节评分）并存，层次分明；
   - **重点核查**：右侧留白充足（`padR = 192`），右侧 3 个末端数值标签完全在视口内无截断贴边；底部 X 轴 3 个时间刻度完整无裁切。
4. **`04-mobile-390.png`（390px 移动端视口）**：
   - 响应式单列流式布局，顶部导航横向平滑滚动；
   - 核心红线卡片与患儿信息单列堆叠自适应，文字自动折行；
   - **重点核查**：无任何水平横向溢出（水平滚动条未出现），触摸目标间距合规。

---

## 四、审计签认结论

综上所述，`/Users/qinxiaoqiang/Downloads/progeria-workbench` 在工程规范、代码语法、CSS 类一致性、数据库模式冻结、双安全红线、离散点与翻转卡渲染、临床试验排除规则以及视觉截图各方面**全部符合要求，无任何缺陷与遗留问题**。

**判定结果**：**`[audit-pass]` 准予通过**。
