/* 小早老宝（ProgeriaPal）· 罕见病 #41 早老症（HGPS）工作台 · 合成演示数据（v0.1）
 * 全部数据为虚构合成演示样本，严格遵守第①层客观事实与第②层患者向解释边界，零自动判读、零衰老综合评分。
 */
(function (global) {
  'use strict';

  var APP_INFO = {
    brand: '小早老宝 ProgeriaPal',
    version: 'v0.1.0',
    build: '2026-11-28',
    notice: '演示模式：当前展示合成示例患儿档案（prog-a / prog-b），仅供交互与多学科随访记录演示；不作临床判读、不合成衰老评分、不替代主诊医生与麻醉团队决策。'
  };

  var METRIC_GROUPS = [
    { key: 'growth_bsa', title: '生长发育与 BSA 剂量锚点（主线一）', order: 1, desc: '体重与体表面积 BSA 独立记录，不与心血管指标合成为任何衰老评分' },
    { key: 'cardio_vascular', title: '早发心血管僵硬度与血压监测（主线二）', order: 2, desc: 'cfPWV（同步对照颈动脉 cIMT）与儿童小号袖带收缩压 SBP 客观随访' },
    { key: 'safety_labs', title: '洛那法尼肝酶与血液学安全监测', order: 3, desc: 'ALT 与血小板 PLT 定期核查，联用 CYP3A 抑制剂或西柚汁前必核对' },
    { key: 'discrete_alerts', title: '急症警报与胃肠道/关节受限离散节点', order: 4, desc: '采用离散点模式（chartMode: dots）展示，不强行连成连续折线' }
  ];

  var METRIC_DEFS = [
    {
      code: 'weight',
      title: '体重 (Weight)',
      shortTitle: '体重',
      unit: 'kg',
      group: 'growth_bsa',
      kind: 'numeric',
      chartMode: 'line',
      refRange: '10.0–18.0',
      safetyNote: '主线一核心生长指标：HGPS 患儿 1 岁后体重增长极缓（约 0.4–0.5 kg/年），家用空腹秤与门诊秤分开标注，绝不与心血管指标合成衰老评分。'
    },
    {
      code: 'bsa',
      title: '体表面积 (BSA)',
      shortTitle: 'BSA',
      unit: 'm²',
      group: 'growth_bsa',
      kind: 'numeric',
      chartMode: 'line',
      refRange: '0.42–0.75',
      safetyNote: '红线 2 核心锚点：按 Mosteller 公式由身高体重核算，是洛那法尼（≥0.39 m²，115→150 mg/m² BID）剂量核对的唯一客观依据，严禁自行增减剂量。'
    },
    {
      code: 'cfpwv',
      title: '颈-股脉搏波传导速度 (cfPWV)',
      shortTitle: 'cfPWV',
      unit: 'm/s',
      group: 'cardio_vascular',
      kind: 'numeric',
      chartMode: 'line',
      refRange: '4.0–6.5',
      safetyNote: '主线二大动脉僵硬度核心指标（同步对照颈动脉超声 cIMT < 0.50 mm）：反映大动脉硬化负荷变化，用于协助心血管专科评估洛那法尼与水化管理。'
    },
    {
      code: 'sbp',
      title: '收缩压 (SBP)',
      shortTitle: '收缩压',
      unit: 'mmHg',
      group: 'cardio_vascular',
      kind: 'numeric',
      chartMode: 'line',
      refRange: '85–110',
      safetyNote: '测量时必须使用匹配患儿纤细上臂围的儿童小号袖带并记录左右双臂读数；血压管理切忌过猛过低，须维持足够脑灌注压以防分水岭脑缺血。'
    },
    {
      code: 'alt',
      title: '丙氨酸氨基转移酶 (ALT)',
      shortTitle: 'ALT',
      unit: 'U/L',
      group: 'safety_labs',
      kind: 'numeric',
      chartMode: 'line',
      refRange: '5–40',
      safetyNote: '红线 2 肝酶监测核心：洛那法尼服药期间定期复查；若 ALT > 40 U/L 须即刻核查是否误联强/中效 CYP3A 抑制剂（克拉霉素、唑类或西柚汁）并由专科评估。'
    },
    {
      code: 'plt',
      title: '血小板计数 (PLT)',
      shortTitle: 'PLT',
      unit: '×10⁹/L',
      group: 'safety_labs',
      kind: 'numeric',
      chartMode: 'line',
      refRange: '150–400',
      safetyNote: '反映反应性血小板升高倾向及小剂量阿司匹林抗血小板与洛那法尼血液学随访背景；具体调整交由心血管与遗传代谢专科决定。'
    },
    {
      code: 'tia_angina_alerts',
      title: 'TIA/心绞痛/剧烈头痛警报次数',
      shortTitle: 'TIA/胸痛警报',
      unit: '次/月',
      group: 'discrete_alerts',
      kind: 'discrete',
      chartMode: 'dots',
      refRange: '0',
      safetyNote: '红线 1 离散急症计数（不连折线）：出现胸痛胸闷、偏侧肢体无力/麻木、言语含糊、晕厥或突发剧烈头痛任一表现，须即刻急诊绿色通道排查卒中或心梗。'
    },
    {
      code: 'gi_joint_score',
      title: '胃肠道反应与关节受限评分',
      shortTitle: 'GI/关节评分',
      unit: '分',
      group: 'discrete_alerts',
      kind: 'discrete',
      chartMode: 'dots',
      refRange: '0–1 (<2)',
      safetyNote: '红线 2 与多学科离散观察评分（0–6 分，不连折线）：含洛那法尼呕吐腹泻脱水风险（0–3 分）与髋/膝/指间关节晨僵挛缩步态受限（0–3 分），≥2 分须强化口服补液水化并关注双髋影像。'
    }
  ];

  var PROFILES = {
    'prog-a': {
      profileKey: 'prog-a',
      name: '辰辰（示例 · 7岁）',
      tag: '经典 LMNA c.1824C>T · 洛那法尼+阿司匹林稳定随访期',
      is_demo: 1,
      createdOn: '2026-06-15',
      meta: {
        stageLabel: '7 岁 · 经典 LMNA c.1824C>T (p.G608G) 随访期',
        subtypeNote: '洛那法尼 150 mg/m² BID（BSA 0.56 m²）+ 小剂量阿司匹林 25mg qd + 充分水化与校园便利支持',
        conditionNote: '儿童早老症 HGPS（经典 LMNA c.1824C>T 突变，早老蛋白 Progerin 蓄积），智力与小学一年级学习正常',
        lmnaVariant: 'LMNA 外显子 11 新生杂合变异 c.1824C>T (p.Gly608Gly)，已附基因检测报告原文',
        bsaLonafarnib: '身高 98.5 cm / 体重 11.8 kg / BSA 0.56 m²（≥0.39 m²），洛那法尼 150 mg/m² BID 随早晚餐苹果酱送服；已拦截克拉霉素 CYP3A 强抑制剂',
        airwayCard: '随身携带困难气道警示卡（小下颌、张口度 2 指、颈部后仰受限）；乳牙滞留拔除已通过局麻完成，避免非必要全麻',
        preferInterventional: true
      },
      actionPlan: [
        '红线 1 核对：日常随身携带保温水杯保障每日饮水 ≥1000mL（课堂允许随时饮水），出现胸痛、偏侧无力、言语含糊或突发剧烈头痛即刻急诊排查卒中/心梗',
        '红线 1 困难气道：任何口腔或外科操作前出示「HGPS 极高危困难气道警示卡」，优先局麻，确需全麻须由资深儿科麻醉团队备齐小儿纤维支气管镜',
        '红线 2 剂量与相互作用：每 3 个月重测身高体重核算 BSA，复诊由专科核对洛那法尼剂量；任何外院新开抗生素/胃药前必查 CYP3A 抑制剂清单（严禁克拉霉素、唑类、西柚汁、圣约翰草）',
        '学校便利台账（D3）：已落实教室记忆棉减压坐垫、随时饮水与体育课改为散步/室内活动，复诊前带齐体重/BSA 与心血管双主线记录'
      ],
      workups: [
        {
          id: 'wa-1',
          date: '2026-11-02',
          category: '洛那法尼 CYP3A 药物相互作用核查',
          title: '外院鼻窦炎处方拦截克拉霉素（强效 CYP3A 抑制剂）',
          lmna_variant: 'LMNA c.1824C>T (p.G608G)',
          airway_note: '小下颌、颈部僵硬，随身携带困难气道警示卡',
          hydration_note: '每日饮水 1050mL，尿色清亮',
          joint_skin_note: '指间关节轻度晨僵 5 分钟，小腿皮肤保湿良好',
          medication_review: '外院拟开克拉霉素，家长核对红线 2 及时提醒医师更换为阿莫西林克拉维酸钾',
          result: '成功避让强效 CYP3A 抑制剂联用，复查 ALT 22 U/L 平稳，未出现消化道或肝酶波动',
          status: '已确认',
          source: '儿科遗传代谢与心血管联合门诊'
        },
        {
          id: 'wa-2',
          date: '2026-09-28',
          category: '困难气道围术期与口腔评估',
          title: '乳牙滞留双排牙拔除前麻醉评估（局麻替代全麻）',
          lmna_variant: 'LMNA c.1824C>T (p.G608G)',
          airway_note: '张口度约 2 指、下颌后缩明显，属儿科极高危困难气道',
          hydration_note: '术前未长时间禁水，保持充分水化',
          joint_skin_note: '行走平地 350m 无足跟痛（穿定制硅胶鞋垫）',
          medication_review: '阿司匹林 25mg qd 经口腔与心血管专科共同确认局部止血处理方案',
          result: '采用局部表面麻醉+浸润麻醉顺利拔除滞留乳牙 2 颗，避免非必要全麻及困难气道插管风险',
          status: '已确认',
          source: '儿童医院口腔科/麻醉科会诊'
        },
        {
          id: 'wa-3',
          date: '2026-06-15',
          category: '多学科心血管与学校便利基线',
          title: '年度颈动脉超声（cfPWV/cIMT）+ 心脏超声 + 校园便利台账更新',
          lmna_variant: 'LMNA c.1824C>T (p.G608G)',
          airway_note: '更新一年级校医室与班主任应急联系卡',
          hydration_note: '夏季体育课后补充温水与电解质水',
          joint_skin_note: '臀部皮下脂肪薄，教室座椅已加装记忆棉坐垫',
          medication_review: '洛那法尼 150 mg/m² BID（BSA 0.53 m²）+ 阿司匹林 25mg qd',
          result: 'cfPWV 7.4 m/s、颈动脉 cIMT 0.44 mm、LVEF 66%（二维 Simpson），学校 3 项便利（坐垫/饮水/免跑跳）全部书面落地',
          status: '已确认',
          source: '儿童医院心血管超声室'
        }
      ],
      labs: [
        { id: 'la-w1', code: 'weight', value: 11.2, unit: 'kg', date: '2026-06-15', org: '儿童医院门诊秤', method: '晨起空腹标准秤', refRange: '10.0–18.0', drugNote: '高热量 6 小餐支持', source: '门诊记录' },
        { id: 'la-w2', code: 'weight', value: 11.4, unit: 'kg', date: '2026-07-20', org: '儿童医院门诊秤', method: '晨起空腹标准秤', refRange: '10.0–18.0', drugNote: '添加 MCT 油强化热卡', source: '门诊记录' },
        { id: 'la-w3', code: 'weight', value: 11.5, unit: 'kg', date: '2026-08-25', org: '儿童医院门诊秤', method: '晨起空腹标准秤', refRange: '10.0–18.0', drugNote: '胃口平稳', source: '门诊记录' },
        { id: 'la-w4', code: 'weight', value: 11.7, unit: 'kg', date: '2026-09-28', org: '儿童医院门诊秤', method: '晨起空腹标准秤', refRange: '10.0–18.0', drugNote: '乳牙拔除后软食加餐', source: '门诊记录' },
        { id: 'la-w5', code: 'weight', value: 11.8, unit: 'kg', date: '2026-11-02', org: '儿童医院门诊秤', method: '晨起空腹标准秤', refRange: '10.0–18.0', drugNote: '身高 98.5 cm 稳步增长', source: '门诊记录' },

        { id: 'la-b1', code: 'bsa', value: 0.53, unit: 'm²', date: '2026-06-15', org: '遗传代谢门诊', method: 'Mosteller 公式', refRange: '0.42–0.75', drugNote: '洛那法尼 150mg/m² BID 锚点', source: '门诊核算' },
        { id: 'la-b2', code: 'bsa', value: 0.54, unit: 'm²', date: '2026-07-20', org: '遗传代谢门诊', method: 'Mosteller 公式', refRange: '0.42–0.75', drugNote: '≥0.39 m² 达标', source: '门诊核算' },
        { id: 'la-b3', code: 'bsa', value: 0.55, unit: 'm²', date: '2026-08-25', org: '遗传代谢门诊', method: 'Mosteller 公式', refRange: '0.42–0.75', drugNote: '剂量维持核对无误', source: '门诊核算' },
        { id: 'la-b4', code: 'bsa', value: 0.55, unit: 'm²', date: '2026-09-28', org: '遗传代谢门诊', method: 'Mosteller 公式', refRange: '0.42–0.75', drugNote: '季度复核', source: '门诊核算' },
        { id: 'la-b5', code: 'bsa', value: 0.56, unit: 'm²', date: '2026-11-02', org: '遗传代谢门诊', method: 'Mosteller 公式', refRange: '0.42–0.75', drugNote: '最新 BSA 剂量锚点', source: '门诊核算' },

        { id: 'la-p1', code: 'cfpwv', value: 7.4, unit: 'm/s', date: '2026-06-15', org: '心血管血管功能室', method: '动脉脉搏波测定', refRange: '4.0–6.5', drugNote: '同步 cIMT 0.44 mm', source: '血管超声报告' },
        { id: 'la-p2', code: 'cfpwv', value: 7.1, unit: 'm/s', date: '2026-07-20', org: '心血管血管功能室', method: '动脉脉搏波测定', refRange: '4.0–6.5', drugNote: '洛那法尼维持期随访', source: '血管超声报告' },
        { id: 'la-p3', code: 'cfpwv', value: 6.9, unit: 'm/s', date: '2026-08-25', org: '心血管血管功能室', method: '动脉脉搏波测定', refRange: '4.0–6.5', drugNote: '大动脉僵硬度稳步回落', source: '血管超声报告' },
        { id: 'la-p4', code: 'cfpwv', value: 6.7, unit: 'm/s', date: '2026-09-28', org: '心血管血管功能室', method: '动脉脉搏波测定', refRange: '4.0–6.5', drugNote: '同步 cIMT 0.44 mm', source: '血管超声报告' },
        { id: 'la-p5', code: 'cfpwv', value: 6.5, unit: 'm/s', date: '2026-11-02', org: '心血管血管功能室', method: '动脉脉搏波测定', refRange: '4.0–6.5', drugNote: '进入目标参考区间', source: '血管超声报告' },

        { id: 'la-s1', code: 'sbp', value: 106, unit: 'mmHg', date: '2026-06-15', org: '儿童心血管门诊', method: '儿童小号袖带坐位', refRange: '85–110', drugNote: '双臂差 <5 mmHg', source: '门诊记录' },
        { id: 'la-s2', code: 'sbp', value: 104, unit: 'mmHg', date: '2026-07-20', org: '儿童心血管门诊', method: '儿童小号袖带坐位', refRange: '85–110', drugNote: '安静休息 5 分钟', source: '门诊记录' },
        { id: 'la-s3', code: 'sbp', value: 105, unit: 'mmHg', date: '2026-08-25', org: '儿童心血管门诊', method: '儿童小号袖带坐位', refRange: '85–110', drugNote: '平稳', source: '门诊记录' },
        { id: 'la-s4', code: 'sbp', value: 103, unit: 'mmHg', date: '2026-09-28', org: '儿童心血管门诊', method: '儿童小号袖带坐位', refRange: '85–110', drugNote: '平稳', source: '门诊记录' },
        { id: 'la-s5', code: 'sbp', value: 102, unit: 'mmHg', date: '2026-11-02', org: '儿童心血管门诊', method: '儿童小号袖带坐位', refRange: '85–110', drugNote: '脑灌注压平稳', source: '门诊记录' },

        { id: 'la-a1', code: 'alt', value: 28, unit: 'U/L', date: '2026-06-15', org: '儿童医院检验科', method: '全自动生化', refRange: '5–40', drugNote: '洛那法尼安全复查', source: '检验单' },
        { id: 'la-a2', code: 'alt', value: 31, unit: 'U/L', date: '2026-07-20', org: '儿童医院检验科', method: '全自动生化', refRange: '5–40', drugNote: '参考内', source: '检验单' },
        { id: 'la-a3', code: 'alt', value: 26, unit: 'U/L', date: '2026-08-25', org: '儿童医院检验科', method: '全自动生化', refRange: '5–40', drugNote: '参考内', source: '检验单' },
        { id: 'la-a4', code: 'alt', value: 24, unit: 'U/L', date: '2026-09-28', org: '儿童医院检验科', method: '全自动生化', refRange: '5–40', drugNote: '参考内', source: '检验单' },
        { id: 'la-a5', code: 'alt', value: 22, unit: 'U/L', date: '2026-11-02', org: '儿童医院检验科', method: '全自动生化', refRange: '5–40', drugNote: '拦截克拉霉素后肝酶平稳', source: '检验单' },

        { id: 'la-pl1', code: 'plt', value: 395, unit: '×10⁹/L', date: '2026-06-15', org: '儿童医院检验科', method: '血常规', refRange: '150–400', drugNote: '阿司匹林 25mg qd', source: '检验单' },
        { id: 'la-pl2', code: 'plt', value: 380, unit: '×10⁹/L', date: '2026-07-20', org: '儿童医院检验科', method: '血常规', refRange: '150–400', drugNote: '参考内', source: '检验单' },
        { id: 'la-pl3', code: 'plt', value: 372, unit: '×10⁹/L', date: '2026-08-25', org: '儿童医院检验科', method: '血常规', refRange: '150–400', drugNote: '参考内', source: '检验单' },
        { id: 'la-pl4', code: 'plt', value: 365, unit: '×10⁹/L', date: '2026-09-28', org: '儿童医院检验科', method: '血常规', refRange: '150–400', drugNote: '参考内', source: '检验单' },
        { id: 'la-pl5', code: 'plt', value: 358, unit: '×10⁹/L', date: '2026-11-02', org: '儿童医院检验科', method: '血常规', refRange: '150–400', drugNote: '稳定', source: '检验单' },

        { id: 'la-t1', code: 'tia_angina_alerts', value: 0, unit: '次/月', date: '2026-06-15', org: '家庭急症日志', method: '月度离散事件计数', refRange: '0', drugNote: '无胸痛/偏瘫/失语/剧烈头痛', source: '家长记录' },
        { id: 'la-t2', code: 'tia_angina_alerts', value: 0, unit: '次/月', date: '2026-07-20', org: '家庭急症日志', method: '月度离散事件计数', refRange: '0', drugNote: '水化达标，0 次事件', source: '家长记录' },
        { id: 'la-t3', code: 'tia_angina_alerts', value: 0, unit: '次/月', date: '2026-08-25', org: '家庭急症日志', method: '月度离散事件计数', refRange: '0', drugNote: '0 次事件', source: '家长记录' },
        { id: 'la-t4', code: 'tia_angina_alerts', value: 0, unit: '次/月', date: '2026-09-28', org: '家庭急症日志', method: '月度离散事件计数', refRange: '0', drugNote: '0 次事件', source: '家长记录' },
        { id: 'la-t5', code: 'tia_angina_alerts', value: 0, unit: '次/月', date: '2026-11-02', org: '家庭急症日志', method: '月度离散事件计数', refRange: '0', drugNote: '连续 5 个月 0 警报', source: '家长记录' },

        { id: 'la-g1', code: 'gi_joint_score', value: 2, unit: '分', date: '2026-06-15', org: '家长/康复记录', method: 'GI(0-3)+关节(0-3)离散分', refRange: '0–1 (<2)', drugNote: '初期轻度晨起恶心+软便(1分)+指关节微僵(1分)', source: '家长记录' },
        { id: 'la-g2', code: 'gi_joint_score', value: 2, unit: '分', date: '2026-07-20', org: '家长/康复记录', method: 'GI(0-3)+关节(0-3)离散分', refRange: '0–1 (<2)', drugNote: '苹果酱送服+口服补液盐适应期', source: '家长记录' },
        { id: 'la-g3', code: 'gi_joint_score', value: 1, unit: '分', date: '2026-08-25', org: '家长/康复记录', method: 'GI(0-3)+关节(0-3)离散分', refRange: '0–1 (<2)', drugNote: '胃肠道耐受良好(0分)，仅轻微指关节晨僵(1分)', source: '家长记录' },
        { id: 'la-g4', code: 'gi_joint_score', value: 1, unit: '分', date: '2026-09-28', org: '家长/康复记录', method: 'GI(0-3)+关节(0-3)离散分', refRange: '0–1 (<2)', drugNote: '平稳', source: '家长记录' },
        { id: 'la-g5', code: 'gi_joint_score', value: 1, unit: '分', date: '2026-11-02', org: '家长/康复记录', method: 'GI(0-3)+关节(0-3)离散分', refRange: '0–1 (<2)', drugNote: '耐受稳定', source: '家长记录' }
      ],
      treatments: [
        {
          id: 'ta-1',
          kind: 'lonafarnib_targeted',
          date: '2026-06-15',
          endDate: '2026-11-02',
          title: '洛那法尼 (Zokinvy) 按 BSA 0.53→0.56 m² 150 mg/m² BID 随早晚餐规律口服',
          category: '洛那法尼靶向治疗',
          org: '儿童医院遗传代谢科',
          status: '持续随访',
          detail: '胶囊内容物混入少量苹果酱于 10 分钟内随餐服完（绝不用西柚汁/蔓越莓汁）；每 3 个月重测身高体重核算 BSA；11 月成功拦截外院拟开的强效 CYP3A 抑制剂克拉霉素，每月复查 ALT 与电解质。',
          safetyNote: '红线 2：严格依据 BSA 核对剂量，严禁联用强/中效 CYP3A 抑制剂（克拉霉素/伊曲康唑/伏立康唑/西柚汁）或诱导剂（利福平/圣约翰草）。'
        },
        {
          id: 'ta-2',
          kind: 'aspirin_cv_hydration',
          date: '2026-06-15',
          endDate: '2026-11-02',
          title: '小剂量阿司匹林 25mg qd 抗血小板 + 每日 ≥1000mL 全天候水化与困难气道防护',
          category: '阿司匹林与水化保护',
          org: '儿童医院心血管科',
          status: '持续执行',
          detail: '阿司匹林肠溶微粒 25mg qd；学校与家庭定时饮水打卡预防低血容量脑缺血；9 月乳牙滞留拔除采用局麻替代全麻，完整遵守极高危困难气道铁律。',
          safetyNote: '红线 1：突发胸痛、偏侧肢体无力、言语含糊或剧烈头痛须即刻急诊排查卒中/心梗；非必要绝不行全麻。'
        },
        {
          id: 'ta-3',
          kind: 'nutrition_high_calorie',
          date: '2026-06-15',
          endDate: '2026-11-02',
          title: '高热量小餐频次营养支持（每日 3 正餐 + 3 加餐 + MCT 油与高热卡营养粉）',
          category: '高热量小餐营养支持',
          org: '临床营养门诊',
          status: '持续执行',
          detail: '针对皮下脂肪缺失与双排牙咀嚼易疲劳，提供软质高能量密度膳食及睡前高热卡奶昔，均衡补充维生素 D 与膳食钙（避免过量补钙），5 个月体重由 11.2 kg 稳步增至 11.8 kg。',
          safetyNote: '高热量小餐可同步减轻洛那法尼胃肠道反应；呕吐腹泻期及时补充电解质口服补液盐。'
        },
        {
          id: 'ta-4',
          kind: 'gentle_pt_joint_care',
          date: '2026-06-15',
          endDate: '2026-11-02',
          title: '温和物理康复（每日指间/膝髋轻柔 ROM）+ 硅胶足跟鞋垫 + 校园记忆棉坐垫与保湿护理',
          category: '温和物理康复与照护',
          org: '儿童康复科/学校支持',
          status: '持续执行',
          detail: '温水浴后进行指间与膝髋关节温和主动活动（严禁暴力扳拉与蹦床跳跃）；穿定制硅胶足跟减压鞋垫缓解足底脂肪垫薄所致酸痛；教室备记忆棉坐垫，冬季每日两次神经酰胺霜润肤。',
          safetyNote: '活动耐受与关节、皮肤观察分表客观记录，不自行推断因果。'
        }
      ],
      questions: [
        { id: 'qa-1', date: '2026-11-02', text: '当前 BSA 已从 0.53 m² 升至 0.56 m²，下次复诊洛那法尼胶囊组合是否维持现剂量？', answered: false, is_private: false },
        { id: 'qa-2', date: '2026-10-20', text: '冬季感冒或发烧时，哪些常见退烧药或儿童止咳药需要避开 CYP3A 相互作用？', answered: false, is_private: false },
        { id: 'qa-3', date: '2026-09-28', text: '家长私密记录：担心孩子二年级体育课集体活动时产生心理落差（不进就诊汇总）', answered: false, is_private: true }
      ],
      hospitals: [
        { id: 'ha-1', name: '示例儿童医学中心（遗传代谢/心血管）', role: '主诊与洛那法尼随访团队', note: '每 3 个月测身高体重/BSA、ALT/血常规，每半年查 cfPWV/心超' },
        { id: 'ha-2', name: '示例儿童口腔与麻醉协作门诊', role: '困难气道安全评估团队', note: '已建档 HGPS 极高危困难气道警示卡' }
      ],
      reports: [
        { id: 'ra-1', title: '2026-11 肝功 ALT + 血常规 PLT + 电解质安全随访单', date: '2026-11-02', type: '生化血常规', status: '已整理', source: '儿童医院检验科' },
        { id: 'ra-2', title: '2026-11 颈-股动脉脉搏波速度 (cfPWV) 与颈动脉 cIMT 超声', date: '2026-11-02', type: '血管超声', status: '已整理', source: '心血管血管功能室' },
        { id: 'ra-3', title: '2026-09 口腔乳牙拔除局麻替代全麻会诊记录', date: '2026-09-28', type: '麻醉评估', status: '已整理', source: '口腔/麻醉会诊' },
        { id: 'ra-4', title: 'LMNA 基因第 11 外显子 c.1824C>T (p.G608G) 检测报告原文', date: '2021-03-18', type: '基因报告', status: '已归档', source: '遗传检测中心' }
      ],
      docs: [
        { id: 'da-1', title: 'HGPS 极高危困难气道随身警示卡（中英文对照）.pdf', filePath: 'local/airway-card-prog-a.pdf', mimeType: 'application/pdf', date: '2026-09-28' },
        { id: 'da-2', title: '一年级学校便利沟通记录（坐垫/随时饮水/免跑跳）.pdf', filePath: 'local/school-support-prog-a.pdf', mimeType: 'application/pdf', date: '2026-09-01' }
      ],
      journal: [
        { id: 'ja-1', date: '2026-11-02', mood: '稳步随访', note: '今天外院看鼻窦炎差点开了克拉霉素，翻开小早老宝红线 2 清单马上提醒医生换成了阿莫西林克拉维酸钾，复查 ALT 22 U/L 很稳。', is_private: false },
        { id: 'ja-2', date: '2026-10-15', mood: '校园观察', note: '班主任反馈辰辰语文数学成绩很好，课间自己记得喝完半杯温水，记忆棉坐垫坐满 40 分钟不再喊屁股疼。', is_private: false },
        { id: 'ja-3', date: '2026-10-08', mood: '家长情绪', note: '晚上看着他认真写作业的样子，心里既骄傲又害怕将来心血管变化，这段话只留给自己记一笔。', is_private: true }
      ],
      savedTrials: [
        { trialKey: 'NCT03895528', title: 'Lonafarnib Managed Access Program for Progeria (HGPS)', savedAt: '2026-11-02', state: '持续关注' }
      ]
    },

    'prog-b': {
      profileKey: 'prog-b',
      name: '小禾（示例 · 11岁）',
      tag: 'cfPWV 升高 + 短暂 TIA 排查 + 髋关节挛缩强化监测期',
      is_demo: 1,
      createdOn: '2026-07-12',
      meta: {
        stageLabel: '11 岁 · cfPWV 升高、TIA 排查后强化水化与髋关节康复期',
        subtypeNote: 'LMNA c.1824C>T · 洛那法尼 115→150 mg/m² BID 精细过渡 + 阿司匹林 30mg qd + 温水泳池康复',
        conditionNote: '儿童早老症 HGPS（经典 LMNA c.1824C>T 突变），伴基线 cfPWV 升高（9.6→7.9 m/s）、7 月低血容量 TIA 急诊排查史及双侧髋外翻伴膝关节屈曲挛缩',
        lmnaVariant: 'LMNA c.1824C>T (p.Gly608Gly) 杂合致病变异，9 岁半起规律启动洛那法尼',
        bsaLonafarnib: '身高 110 cm / 体重 13.6 kg / BSA 0.64 m²；7 月 ALT 64 U/L 时停奥美拉唑并以 115 mg/m² BID 过渡 4 周后肝酶回落至 29 U/L',
        airwayCard: '重度小下颌伴颈部后仰受限；7 月急诊头颅 MRI/MRA 采用家长陪伴清醒配合完成，避免全麻镇静',
        preferInterventional: true
      },
      actionPlan: [
        '红线 1 严防脱水诱发 TIA：7 月夏季腹泻未及时补水曾诱发 5 分钟右手无力伴言语含糊（急诊 DWI 排除大梗死），现强制每日饮水 ≥1200mL，腹泻/出汗即刻加服口服补液盐 III',
        '红线 1 血压灌注保护：保持收缩压在 110–115 mmHg 合理脑灌注区间，切忌降压过猛过低',
        '红线 2 肝酶与停药交互复核：已停用潜在干扰药奥美拉唑，ALT 由 64 U/L 降至 29 U/L，继续严禁任何强/中效 CYP3A 抑制剂与西柚汁',
        '骨骼髋关节与活动分表（D2）：双侧髋外翻伴右髋轻度半脱位倾向，严禁跑跳与蹦床；远距离出行配合轻便折叠轮椅，坚持每周 2 次温水泳池免负重训练'
      ],
      workups: [
        {
          id: 'wb-1',
          date: '2026-07-12',
          category: '红线 1 心脑血管急症绿色通道排查',
          title: '腹泻低血容量后突发短暂右手握笔无力+言语含糊 5 分钟（TIA 急诊排查）',
          lmna_variant: 'LMNA c.1824C>T (p.G608G)',
          airway_note: '清醒配合完成急诊头颅 MRI/MRA，成功避免镇静与困难气道风险',
          hydration_note: '急诊等渗静脉补液水化后 1 小时神经症状完全消失',
          joint_skin_note: '右侧髋关节外展受限，足底脂肪垫明显缺失',
          medication_review: '复查 ALT 64 U/L，经专科评估暂停奥美拉唑并将洛那法尼短暂回调至 115 mg/m² BID 过渡 4 周',
          result: 'DWI-MRI 排除急性大面积脑梗死，MRA 示双侧颈内动脉末端轻中度狭窄伴侧支循环；强化水化与阿司匹林 30mg qd 后连续 4 个月无再发',
          status: '已确认',
          source: '儿童医学中心急诊神经/心血管科'
        },
        {
          id: 'wb-2',
          date: '2026-09-02',
          category: '洛那法尼肝酶恢复与 BSA 复核',
          title: '停奥美拉唑+过渡 4 周后肝酶回落至 35 U/L 及 BSA 核对',
          lmna_variant: 'LMNA c.1824C>T (p.G608G)',
          airway_note: '随身携带困难气道警示卡（五年级校医室备案）',
          hydration_note: '每日饮水达 1250mL，夜间无口渴脱水',
          joint_skin_note: '平地步行 120m 休息 1 次，原话「右胯骨和脚后跟酸，想坐推车」',
          medication_review: 'BSA 0.63 m²，专科评估肝酶正常后恢复维持剂量，严禁 CYP3A 抑制剂',
          result: 'ALT 由 64→46→35 U/L 持续回落，cfPWV 由 9.6→8.6 m/s 逐步下降',
          status: '已确认',
          source: '儿科遗传代谢科'
        },
        {
          id: 'wb-3',
          date: '2026-11-05',
          category: '髋关节骨科与温水康复复评',
          title: '骨盆正位片双侧髋外翻随访 + 夜间整蛋白营养液复核',
          lmna_variant: 'LMNA c.1824C>T (p.G608G)',
          airway_note: '无新增全麻手术指征，继续保守康复护髋',
          hydration_note: '全天分 8 次饮水 ≥1200mL',
          joint_skin_note: '双膝伸直差 15° 较前稳定，右髋无急性压痛，夜间使用润眼凝胶防露睛干眼',
          medication_review: '洛那法尼维持量 + 阿司匹林 30mg qd + 维生素 D3 400 IU/d',
          result: '骨盆正位片示双侧髋外翻较 7 月无进展，体重回升至 13.6 kg，cfPWV 降至 7.9 m/s、cIMT 稳定于 0.54 mm',
          status: '已确认',
          source: '儿童骨科与康复医学科'
        }
      ],
      labs: [
        { id: 'lb-w1', code: 'weight', value: 12.8, unit: 'kg', date: '2026-07-12', org: '儿童医院急诊/门诊秤', method: '标准秤', refRange: '10.0–18.0', drugNote: '夏季胃肠炎轻度脱水期', source: '急诊记录' },
        { id: 'lb-w2', code: 'weight', value: 13.0, unit: 'kg', date: '2026-08-05', org: '儿童医院门诊秤', method: '标准秤', refRange: '10.0–18.0', drugNote: '夜间加 1.5kcal/mL 营养液', source: '门诊记录' },
        { id: 'lb-w3', code: 'weight', value: 13.2, unit: 'kg', date: '2026-09-02', org: '儿童医院门诊秤', method: '标准秤', refRange: '10.0–18.0', drugNote: '6 小餐高能量饮食', source: '门诊记录' },
        { id: 'lb-w4', code: 'weight', value: 13.4, unit: 'kg', date: '2026-10-08', org: '儿童医院门诊秤', method: '标准秤', refRange: '10.0–18.0', drugNote: '稳步回升', source: '门诊记录' },
        { id: 'lb-w5', code: 'weight', value: 13.6, unit: 'kg', date: '2026-11-05', org: '儿童医院门诊秤', method: '标准秤', refRange: '10.0–18.0', drugNote: '身高 110 cm 营养状态改善', source: '门诊记录' },

        { id: 'lb-b1', code: 'bsa', value: 0.61, unit: 'm²', date: '2026-07-12', org: '遗传代谢门诊', method: 'Mosteller 公式', refRange: '0.42–0.75', drugNote: '回调 115mg/m² BID 过渡', source: '门诊核算' },
        { id: 'lb-b2', code: 'bsa', value: 0.62, unit: 'm²', date: '2026-08-05', org: '遗传代谢门诊', method: 'Mosteller 公式', refRange: '0.42–0.75', drugNote: '过渡满 4 周复查', source: '门诊核算' },
        { id: 'lb-b3', code: 'bsa', value: 0.63, unit: 'm²', date: '2026-09-02', org: '遗传代谢门诊', method: 'Mosteller 公式', refRange: '0.42–0.75', drugNote: '恢复常规维持量锚点', source: '门诊核算' },
        { id: 'lb-b4', code: 'bsa', value: 0.64, unit: 'm²', date: '2026-10-08', org: '遗传代谢门诊', method: 'Mosteller 公式', refRange: '0.42–0.75', drugNote: '核对无误', source: '门诊核算' },
        { id: 'lb-b5', code: 'bsa', value: 0.64, unit: 'm²', date: '2026-11-05', org: '遗传代谢门诊', method: 'Mosteller 公式', refRange: '0.42–0.75', drugNote: '稳定', source: '门诊核算' },

        { id: 'lb-p1', code: 'cfpwv', value: 9.6, unit: 'm/s', date: '2026-07-12', org: '心血管血管功能室', method: '动脉脉搏波测定', refRange: '4.0–6.5', drugNote: '基线显著升高，cIMT 0.58 mm', source: '血管超声报告' },
        { id: 'lb-p2', code: 'cfpwv', value: 9.1, unit: 'm/s', date: '2026-08-05', org: '心血管血管功能室', method: '动脉脉搏波测定', refRange: '4.0–6.5', drugNote: '强化水化与靶向随访', source: '血管超声报告' },
        { id: 'lb-p3', code: 'cfpwv', value: 8.6, unit: 'm/s', date: '2026-09-02', org: '心血管血管功能室', method: '动脉脉搏波测定', refRange: '4.0–6.5', drugNote: '逐步回落', source: '血管超声报告' },
        { id: 'lb-p4', code: 'cfpwv', value: 8.2, unit: 'm/s', date: '2026-10-08', org: '心血管血管功能室', method: '动脉脉搏波测定', refRange: '4.0–6.5', drugNote: '持续改善', source: '血管超声报告' },
        { id: 'lb-p5', code: 'cfpwv', value: 7.9, unit: 'm/s', date: '2026-11-05', org: '心血管血管功能室', method: '动脉脉搏波测定', refRange: '4.0–6.5', drugNote: '同步 cIMT 稳定于 0.54 mm', source: '血管超声报告' },

        { id: 'lb-s1', code: 'sbp', value: 122, unit: 'mmHg', date: '2026-07-12', org: '急诊心血管科', method: '儿童小号袖带', refRange: '85–110', drugNote: 'TIA 当日监测，避免急骤降压', source: '急诊记录' },
        { id: 'lb-s2', code: 'sbp', value: 118, unit: 'mmHg', date: '2026-08-05', org: '儿童心血管门诊', method: '儿童小号袖带', refRange: '85–110', drugNote: '平稳过渡', source: '门诊记录' },
        { id: 'lb-s3', code: 'sbp', value: 115, unit: 'mmHg', date: '2026-09-02', org: '儿童心血管门诊', method: '儿童小号袖带', refRange: '85–110', drugNote: '维持合理脑灌注压', source: '门诊记录' },
        { id: 'lb-s4', code: 'sbp', value: 112, unit: 'mmHg', date: '2026-10-08', org: '儿童心血管门诊', method: '儿童小号袖带', refRange: '85–110', drugNote: '双臂对称', source: '门诊记录' },
        { id: 'lb-s5', code: 'sbp', value: 110, unit: 'mmHg', date: '2026-11-05', org: '儿童心血管门诊', method: '儿童小号袖带', refRange: '85–110', drugNote: '110 mmHg 平稳', source: '门诊记录' },

        { id: 'lb-a1', code: 'alt', value: 64, unit: 'U/L', date: '2026-07-12', org: '儿童医院检验科', method: '全自动生化', refRange: '5–40', drugNote: '胃肠炎+合用奥美拉唑期轻度升高', source: '检验单' },
        { id: 'lb-a2', code: 'alt', value: 46, unit: 'U/L', date: '2026-08-05', org: '儿童医院检验科', method: '全自动生化', refRange: '5–40', drugNote: '停奥美拉唑+115mg/m²过渡后下降', source: '检验单' },
        { id: 'lb-a3', code: 'alt', value: 35, unit: 'U/L', date: '2026-09-02', org: '儿童医院检验科', method: '全自动生化', refRange: '5–40', drugNote: '恢复参考区间内', source: '检验单' },
        { id: 'lb-a4', code: 'alt', value: 31, unit: 'U/L', date: '2026-10-08', org: '儿童医院检验科', method: '全自动生化', refRange: '5–40', drugNote: '恢复维持量后平稳', source: '检验单' },
        { id: 'lb-a5', code: 'alt', value: 29, unit: 'U/L', date: '2026-11-05', org: '儿童医院检验科', method: '全自动生化', refRange: '5–40', drugNote: '完全正常', source: '检验单' },

        { id: 'lb-pl1', code: 'plt', value: 442, unit: '×10⁹/L', date: '2026-07-12', org: '儿童医院检验科', method: '血常规', refRange: '150–400', drugNote: '脱水期反应性血小板升高', source: '检验单' },
        { id: 'lb-pl2', code: 'plt', value: 418, unit: '×10⁹/L', date: '2026-08-05', org: '儿童医院检验科', method: '血常规', refRange: '150–400', drugNote: '强化补液+阿司匹林 30mg qd', source: '检验单' },
        { id: 'lb-pl3', code: 'plt', value: 396, unit: '×10⁹/L', date: '2026-09-02', org: '儿童医院检验科', method: '血常规', refRange: '150–400', drugNote: '回落至参考内', source: '检验单' },
        { id: 'lb-pl4', code: 'plt', value: 385, unit: '×10⁹/L', date: '2026-10-08', org: '儿童医院检验科', method: '血常规', refRange: '150–400', drugNote: '稳定', source: '检验单' },
        { id: 'lb-pl5', code: 'plt', value: 376, unit: '×10⁹/L', date: '2026-11-05', org: '儿童医院检验科', method: '血常规', refRange: '150–400', drugNote: '稳定', source: '检验单' },

        { id: 'lb-t1', code: 'tia_angina_alerts', value: 1, unit: '次/月', date: '2026-07-12', org: '急诊神经科', method: '月度离散事件计数', refRange: '0', drugNote: '腹泻低血容量诱发 1 次 5 分钟右手无力 TIA，急诊补液缓解', source: '急诊病历' },
        { id: 'lb-t2', code: 'tia_angina_alerts', value: 0, unit: '次/月', date: '2026-08-05', org: '家庭急症日志', method: '月度离散事件计数', refRange: '0', drugNote: '强制水化后 0 次发作', source: '家长记录' },
        { id: 'lb-t3', code: 'tia_angina_alerts', value: 0, unit: '次/月', date: '2026-09-02', org: '家庭急症日志', method: '月度离散事件计数', refRange: '0', drugNote: '0 次发作', source: '家长记录' },
        { id: 'lb-t4', code: 'tia_angina_alerts', value: 0, unit: '次/月', date: '2026-10-08', org: '家庭急症日志', method: '月度离散事件计数', refRange: '0', drugNote: '0 次发作', source: '家长记录' },
        { id: 'lb-t5', code: 'tia_angina_alerts', value: 0, unit: '次/月', date: '2026-11-05', org: '家庭急症日志', method: '月度离散事件计数', refRange: '0', drugNote: '连续 4 个月 0 警报', source: '家长记录' },

        { id: 'lb-g1', code: 'gi_joint_score', value: 4, unit: '分', date: '2026-07-12', org: '家长/康复记录', method: 'GI(0-3)+关节(0-3)离散分', refRange: '0–1 (<2)', drugNote: '胃肠炎呕吐腹泻(2分)+右髋外展与双膝挛缩酸痛(2分)', source: '家长记录' },
        { id: 'lb-g2', code: 'gi_joint_score', value: 3, unit: '分', date: '2026-08-05', org: '家长/康复记录', method: 'GI(0-3)+关节(0-3)离散分', refRange: '0–1 (<2)', drugNote: '腹泻缓解(1分)+右髋酸痛康复适应(2分)', source: '家长记录' },
        { id: 'lb-g3', code: 'gi_joint_score', value: 2, unit: '分', date: '2026-09-02', org: '家长/康复记录', method: 'GI(0-3)+关节(0-3)离散分', refRange: '0–1 (<2)', drugNote: 'GI 平稳(0分)+膝髋轻中度挛缩(2分)', source: '家长记录' },
        { id: 'lb-g4', code: 'gi_joint_score', value: 2, unit: '分', date: '2026-10-08', org: '家长/康复记录', method: 'GI(0-3)+关节(0-3)离散分', refRange: '0–1 (<2)', drugNote: '温水泳池训练后步态更稳', source: '家长记录' },
        { id: 'lb-g5', code: 'gi_joint_score', value: 1, unit: '分', date: '2026-11-05', org: '家长/康复记录', method: 'GI(0-3)+关节(0-3)离散分', refRange: '0–1 (<2)', drugNote: '胃肠道 0 分 + 关节轻度受限 1 分', source: '家长记录' }
      ],
      treatments: [
        {
          id: 'tb-1',
          kind: 'lonafarnib_targeted',
          date: '2026-07-12',
          endDate: '2026-11-05',
          title: '洛那法尼 (Zokinvy) 按 BSA 0.61→0.64 m² 核对（7 月 ALT 64 回调 115mg/m² 过渡 4 周后恢复维持量）',
          category: '洛那法尼靶向治疗',
          org: '儿童医学中心遗传代谢科',
          status: '平稳维持',
          detail: '7 月胃肠炎及合用奥美拉唑期间 ALT 升至 64 U/L，经专科医生指导停用奥美拉唑并短暂按 115 mg/m² BID 过渡 4 周，ALT 降至 35 U/L 后恢复常规维持量，严禁强/中效 CYP3A 抑制剂与西柚汁。',
          safetyNote: '红线 2：每次复诊复核 BSA 与肝酶/电解质，杜绝未排查 CYP3A 相互作用的联合用药。'
        },
        {
          id: 'tb-2',
          kind: 'aspirin_cv_hydration',
          date: '2026-07-12',
          endDate: '2026-11-05',
          title: '7-12 TIA 急诊等渗水化排查 + 阿司匹林 30mg qd + 每日 ≥1200mL 强制分时水化',
          category: '阿司匹林与水化保护',
          org: '急诊神经/心血管科',
          status: '持续执行',
          detail: '急诊 DWI-MRI 排除脑梗死，MRA 提示颈内动脉轻中度狭窄伴侧支；建立全天 8 次定时饮水表（≥1200mL/d，腹泻出汗即刻补口服补液盐 III），每季度复查 cfPWV/cIMT 与心超。',
          safetyNote: '红线 1：脱水低血容量是分水岭脑缺血高危扳机；血压切忌过低，保持稳定脑灌注。'
        },
        {
          id: 'tb-3',
          kind: 'nutrition_high_calorie',
          date: '2026-07-12',
          endDate: '2026-11-05',
          title: '每日 6 小餐高热卡膳食 + 晚间 1.5kcal/mL 整蛋白营养液 150mL + 维 D3 400 IU/d',
          category: '高热量小餐营养支持',
          org: '临床营养科',
          status: '持续执行',
          detail: '胃肠炎恢复后加用晚间高能量整蛋白肠内营养液，4 个月体重由 12.8 kg 回升至 13.6 kg，改善皮下脂肪薄弱与能量负平衡。',
          safetyNote: '补钙以膳食均衡为主，不盲目大剂量补钙以防加重血管钙化负荷。'
        },
        {
          id: 'tb-4',
          kind: 'gentle_pt_joint_care',
          date: '2026-07-12',
          endDate: '2026-11-05',
          title: '每周 2 次温水泳池免负重关节训练 + 右髋外翻护髋（禁跑跳）+ 硅胶全掌垫与夜间护眼',
          category: '温和物理康复与照护',
          org: '儿童骨科与康复科',
          status: '持续执行',
          detail: '右髋外翻伴轻度半脱位倾向，远距离外出使用轻便折叠轮椅保护髋关节；温水泳池免负重伸展维持双膝活动度；全掌硅胶软垫缓解足跟痛；睡前涂润眼凝胶预防眼睑闭合不全角膜干涩。',
          safetyNote: '严禁高冲击运动与暴力扳拉关节；如遇突发髋部剧痛或无法负重及时拍骨盆片核对。'
        }
      ],
      questions: [
        { id: 'qb-1', date: '2026-11-05', text: 'cfPWV 已从 9.6 m/s 降到 7.9 m/s，下次头颈部 MRA 复查间隔多长合适？是否仍可清醒配合？', answered: false, is_private: false },
        { id: 'qb-2', date: '2026-10-18', text: '右髋外翻目前骨盆片稳定，五年级上下教学楼楼梯是否需要向学校申请固定在一楼教室？', answered: false, is_private: false },
        { id: 'qb-3', date: '2026-07-15', text: '家长私密手记：7 月急诊那 5 分钟说话含糊让我彻底吓坏了，现在包里永远备着两袋口服补液盐（不导出）', answered: false, is_private: true }
      ],
      hospitals: [
        { id: 'hb-1', name: '示例儿童医学中心（神经/心血管/遗传代谢）', role: 'TIA 急诊与多学科联合随访', note: '已留存头颈部 MRA 基线与困难气道警示档案' },
        { id: 'hb-2', name: '示例儿童骨科与水疗康复中心', role: '髋外翻与关节活动度随访', note: '每周 2 次温水泳池免负重康复' }
      ],
      reports: [
        { id: 'rb-1', title: '2026-11 颈-股动脉 cfPWV (7.9 m/s) 与颈动脉 cIMT (0.54 mm) 复查', date: '2026-11-05', type: '血管超声', status: '已整理', source: '心血管血管功能室' },
        { id: 'rb-2', title: '2026-11 骨盆正位片（双侧髋外翻稳定）与康复评估单', date: '2026-11-05', type: '骨科影像', status: '已整理', source: '儿童骨科' },
        { id: 'rb-3', title: '2026-11 生化肝酶 ALT (29 U/L) + 血常规 PLT (376) 复查', date: '2026-11-05', type: '生化血常规', status: '已整理', source: '儿童医院检验科' },
        { id: 'rb-4', title: '2026-07 急诊头颅 DWI-MRI + 头颈部 MRA 血管排查报告', date: '2026-07-12', type: '急诊影像', status: '已归档', source: '急诊神经科' }
      ],
      docs: [
        { id: 'db-1', title: '2026-07 急诊 TIA 排查出院小结与水化方案.pdf', filePath: 'local/tia-discharge-prog-b.pdf', mimeType: 'application/pdf', date: '2026-07-14' },
        { id: 'db-2', title: '五年级学校便利（免长跑/轮椅通道/随时饮水）.pdf', filePath: 'local/school-support-prog-b.pdf', mimeType: 'application/pdf', date: '2026-09-01' }
      ],
      journal: [
        { id: 'jb-1', date: '2026-11-05', mood: '稳步改善', note: '连续 4 个月零 TIA 警报，ALT 回到 29 U/L，cfPWV 降到 7.9 m/s，坚持每天分 8 次喝水 ≥1200mL 和温水泳池训练很有帮助。', is_private: false },
        { id: 'jb-2', date: '2026-09-02', mood: '日常观察', note: '平地散步 120 米停下歇了一次，小禾说「右胯骨和脚后跟有点酸，想坐推车」，如实记录在活动与关节分表里留给骨科复诊看。', is_private: false },
        { id: 'jb-3', date: '2026-07-14', mood: '家长情绪', note: '急诊那一夜几乎没合眼，幸好平时存好了困难气道卡，小禾也很勇敢清醒配合做完了磁共振。', is_private: true }
      ],
      savedTrials: [
        { trialKey: 'NCT02579044', title: 'Everolimus Plus Lonafarnib in Progeria (HGPS)', savedAt: '2026-09-02', state: '复诊咨询' }
      ]
    }
  };

  var FICTIONAL_TRIALS = [
    {
      trialKey: 'NCT03895528',
      title: 'Lonafarnib Managed Access and Long-Term Follow-Up Study in Hutchinson-Gilford Progeria Syndrome (HGPS)',
      studyType: 'Interventional',
      status: '登记状态，未核实',
      country: '美国/多中心',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT03895528',
      fictional: false
    },
    {
      trialKey: 'NCT02579044',
      title: 'Phase I/II Trial of Everolimus Combined With Lonafarnib for Children With Progeria (HGPS)',
      studyType: 'Interventional',
      status: '登记状态，未核实',
      country: '美国 · Boston Children’s Hospital',
      sourceUrl: 'https://clinicaltrials.gov/study/NCT02579044',
      fictional: false
    },
    {
      trialKey: 'NCT04512963',
      title: 'Phase I Study of Progerinin (SLC-D011) in Healthy Volunteers',
      studyType: 'Interventional',
      status: '登记状态，未核实（健康志愿者硬性排除示例）',
      country: '美国',
      acceptsHealthyVolunteersOnly: true,
      sourceUrl: 'https://clinicaltrials.gov/study/NCT04512963',
      fictional: false
    },
    {
      trialKey: 'DEMO-PROG-OBS-01',
      title: '（示例）早老症（HGPS）自然史与大动脉 cfPWV/cIMT 及髋关节随访观察研究',
      studyType: 'Observational',
      status: '示例条目（非真实登记）',
      country: '中国（示例）',
      sourceUrl: 'https://clinicaltrials.gov/search?term=Hutchinson-Gilford+Progeria',
      fictional: true
    }
  ];

  var SNAPSHOT_META = {
    snapshotDate: '2026-11-28',
    recordCount: 43,
    relevant: 12,
    channels: [{ sourceId: 'ctv', state: 'SUCCESS' }]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  global.DEMO_DATA = {
    APP_INFO: APP_INFO,
    METRIC_GROUPS: METRIC_GROUPS,
    METRIC_DEFS: METRIC_DEFS,
    PROFILES: PROFILES,
    FICTIONAL_TRIALS: FICTIONAL_TRIALS,
    REAL_SAMPLE_TRIALS: [],
    SNAPSHOT_META: SNAPSHOT_META,
    clone: clone
  };
})(typeof window !== 'undefined' ? window : globalThis);
