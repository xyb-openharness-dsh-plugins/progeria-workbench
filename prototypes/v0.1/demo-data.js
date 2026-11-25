/* 小时宝 ProgPal · 原型 v0.1 演示数据（两套合成档案）
 * --------------------------------------------------------------------------
 * 全部数据为虚构演示数据，不来自任何真实患儿；不携带真实病历、机构名与凭据。
 * 档案 A = 幼儿刚确诊（记录少，多数指标只有 1–2 次）
 * 档案 B = 学龄期长期随访（记录多，跨 2 年）
 *
 * 数据纪律（原型层就要守住，不能等生产）：
 * 1. 两个主体分开、互不派生：
 *    - 体重与生长（主线一，指标 w / h / hc）
 *    - 心血管随访（主线二，指标 sbp / dbp / hr / ef，全部照抄报告原文）
 *    两条线各自归一化、各自出线，不合成任何"衰老程度/严重度/综合评分"。
 * 2. 活动耐受（能走多远 / 走多久 / 是否喊累）与关节、皮肤观察分表，
 *    记录里不写因果（不写"因为…所以…"），只写"看到/说到什么"。
 * 3. 随访节点只记"该去查了 / 已完成"，不写结果好坏。
 * 4. 学校与社会支持台账只记"需要什么便利 / 和谁沟通过 / 对方怎么回"，不做判断。
 * 5. 派生值（差值、次数、天数）只算不存。
 * ------------------------------------------------------------------------ */
window.DEMO = {
  brand: '小时宝 ProgPal',
  version: 'v0.1.0',
  primerVersion: '2026-11-25',
  demoNotice:
    '演示数据：本页所有患儿信息、数值、机构与沟通记录均为虚构，用于确认交互与版式；不代表任何真实病例，也不含任何医学判断。',

  /* 指标目录：卡片、一图秀、导出共用同一份，组顺序即页面顺序 */
  groups: [
    { id: 'growth', label: '体重与生长', note: '主线一：每次测量单独一条记录，来源分开标' },
    { id: 'activity', label: '活动耐受', note: '与关节、皮肤观察分表记录，不写因果' },
    { id: 'cardio', label: '心血管随访', note: '主线二：只照抄报告与门诊原文，不与生长线合并' }
  ],

  metricCatalog: [
    { code: 'w', group: 'growth', label: '体重', unit: 'kg', cat: 'measure', precision: 1,
      hint: '家用秤与门诊秤分开记；换秤或换秤位另起可比组，不连成一条线。' },
    { code: 'h', group: 'growth', label: '身高（卧位/立位）', unit: 'cm', cat: 'measure', precision: 1,
      hint: '卧位与立位不是同一个测量协议，切换时拆组。' },
    { code: 'hc', group: 'growth', label: '头围', unit: 'cm', cat: 'measure', precision: 1,
      hint: '只有 1 次记录时只画点、不连线。' },
    { code: 'walk', group: 'activity', label: '一次连续步行距离', unit: 'm', cat: 'measure', precision: 0,
      hint: '记录"那一次走了多远"，不是全天累计；场地与陪同方式写在备注里。' },
    { code: 'walkMin', group: 'activity', label: '单次户外活动时长', unit: 'min', cat: 'measure', precision: 0,
      hint: '时长与距离是两件事，分开记、分开看。' },
    { code: 'sbp', group: 'cardio', label: '收缩压', unit: 'mmHg', cat: 'measure', precision: 0,
      hint: '照抄门诊记录；体位与袖带规格写在备注里，换了就拆组。' },
    { code: 'dbp', group: 'cardio', label: '舒张压', unit: 'mmHg', cat: 'measure', precision: 0,
      hint: '照抄门诊记录，不写"正常/偏高"。' },
    { code: 'hr', group: 'cardio', label: '心率', unit: 'bpm', cat: 'measure', precision: 0,
      hint: '哭闹、发热、刚活动完都会影响；只记当时情况，不解释原因。' },
    { code: 'ef', group: 'cardio', label: '射血分数（报告原文）', unit: '%', cat: 'measure', precision: 0,
      hint: '不同机构、不同测量方法不是同一个口径，必须拆成可比组，不跨方法连线。' }
  ],

  profiles: {
    A: {
      key: 'A',
      label: '档案 A · 幼儿刚确诊',
      tag: '记录少',
      child: {
        nickname: '豆豆（演示）',
        sex: '女',
        born: '2023-08-10',
        ageText: '3 岁 3 个月',
        guardians: '妈妈（代记主体）· 爸爸',
        note: '确诊后第 3 个月，记录以家庭自测为主，门诊资料 1 次。'
      },
      anchor: { label: '确诊日', date: '2026-08-20', event: '确诊记录（演示）' },

      series: {
        w: [
          { date: '2026-08-20', value: 10.2, source: '门诊测量', org: '演示医院 A', method: '门诊秤', note: '确诊当次' },
          { date: '2026-11-10', value: 10.6, source: '家庭自测', method: '家用电子秤', note: '早晨空腹' }
        ],
        h: [
          { date: '2026-08-20', value: 85.0, source: '门诊测量', org: '演示医院 A', method: '立位', note: '' },
          { date: '2026-11-10', value: 86.2, source: '家庭自测', method: '立位靠墙', note: '同一面墙' }
        ],
        hc: [
          { date: '2026-08-20', value: 46.5, source: '门诊测量', org: '演示医院 A', method: '软尺', note: '仅此 1 次' }
        ],
        walk: [
          { date: '2026-09-15', value: 180, source: '家长观察', method: '小区平地', note: '中途停下 1 次' }
        ],
        walkMin: [
          { date: '2026-09-15', value: 12, source: '家长观察', method: '户外', note: '' }
        ],
        sbp: [
          { date: '2026-08-20', value: 92, source: '门诊测量', org: '演示医院 A', method: '坐位', note: '' }
        ],
        dbp: [
          { date: '2026-08-20', value: 58, source: '门诊测量', org: '演示医院 A', method: '坐位', note: '' }
        ],
        hr: [
          { date: '2026-08-20', value: 108, source: '门诊测量', org: '演示医院 A', method: '安静 5 分钟后', note: '' }
        ],
        ef: [
          { date: '2026-08-22', value: 68, source: '报告原文', org: '演示医院 A', method: '超声（报告未写明方法与体位）', note: '仅此 1 次，报告扫描件在本机' }
        ]
      },

      activityLogs: [
        { date: '2026-09-15', scene: '小区平地散步', distance: '约 180 m', stops: '中途停下 1 次', tired: '说"腿酸"', breath: '家长观察：呼吸稍快', note: '' },
        { date: '2026-10-02', scene: '公园（有缓坡）', distance: '约 120 m', stops: '停下 2 次', tired: '要抱', breath: '家长观察：需要歇一会', note: '当天较热' },
        { date: '2026-10-28', scene: '室内商场', distance: '约 250 m', stops: '未停', tired: '未说累', breath: '家长观察：平稳', note: '' },
        { date: '2026-11-16', scene: '幼儿园门口到教室', distance: '约 90 m', stops: '未停', tired: '未说累', breath: '未记录', note: '第一次试着自己走进去' }
      ],

      jointLogs: [
        { date: '2026-09-20', part: '手指（双手）', observe: '握拳后伸展慢，晨起明显', duration: '约 10 分钟', source: '家长观察', note: '' },
        { date: '2026-10-18', part: '膝关节', observe: '蹲下后起身要扶一下', duration: '未计时', source: '家长观察', note: '' },
        { date: '2026-11-12', part: '手指（右手）', observe: '自己扣扣子时停了几次', duration: '未计时', source: '家长观察', note: '当天较冷' }
      ],

      skinLogs: [
        { date: '2026-09-02', area: '小腿前侧', observe: '皮肤干、有细碎脱屑', care: '沐浴后涂润肤霜（家长自选）', source: '家长观察', note: '' },
        { date: '2026-09-25', area: '头皮', observe: '梳头时掉发比上个月多', care: '改用宽齿梳', source: '家长观察', note: '拍过一张照片存本机' },
        { date: '2026-10-20', area: '手背与指关节', observe: '皮肤发紧、纹理变浅', care: '洗手后补涂', source: '家长观察', note: '' },
        { date: '2026-11-14', area: '腹部与大腿', observe: '皮下脂肪少，摸得到肋骨下缘', care: '未做处理', source: '家长观察 · 门诊也提到', note: '门诊记录原文见随访条目' }
      ],

      followups: [
        { date: '2026-12-05', item: '心脏超声复查', kind: '心血管', status: '待做', org: '演示医院 A', note: '门诊约好的时间' },
        { date: '2026-12-18', item: '听力筛查', kind: '听力', status: '待做', org: '演示医院 A', note: '' },
        { date: '2027-02-10', item: '口腔检查（乳牙）', kind: '口腔', status: '待做', org: '演示口腔门诊', note: '家长自己加的一条' },
        { date: '2026-08-22', item: '心脏超声（首次）', kind: '心血管', status: '已完成', org: '演示医院 A', note: '报告扫描件已存本机' }
      ],

      schoolNeeds: [],
      schoolContacts: [],

      questions: [
        { date: '2026-11-10', text: '下次心超要提前准备什么？（是否要空腹/镇静）', asked: '未问' },
        { date: '2026-11-16', text: '幼儿园入园需要带哪些检查资料？', asked: '未问' },
        { date: '2026-11-20', text: '家里老人抱他的时候要注意什么？', asked: '未问' }
      ],

      visitNotes: [
        { date: '2026-08-20', org: '演示医院 A', summary: '确诊记录：门诊记录原文摘要（演示）', items: 3 }
      ]
    },

    B: {
      key: 'B',
      label: '档案 B · 学龄期长期随访',
      tag: '记录多',
      child: {
        nickname: '禾禾（演示）',
        sex: '男',
        born: '2017-05-04',
        ageText: '9 岁 6 个月',
        guardians: '妈妈（代记主体）· 外婆（协助）',
        note: '确诊 6 年 9 个月，跨两家医院随访；学校台账从一年级记到现在。'
      },
      anchor: { label: '确诊日', date: '2020-02-11', event: '确诊记录（演示）' },

      series: {
        w: [
          { date: '2024-11-08', value: 17.4, source: '门诊测量', org: '演示医院 A', method: '门诊秤', note: '' },
          { date: '2025-02-14', value: 17.9, source: '门诊测量', org: '演示医院 A', method: '门诊秤', note: '' },
          { date: '2025-05-20', value: 18.3, source: '门诊测量', org: '演示医院 B', method: '门诊秤', note: '换院第一次' },
          { date: '2025-08-12', value: 18.6, source: '家庭自测', method: '家用电子秤', note: '' },
          { date: '2025-11-30', value: 19.1, source: '门诊测量', org: '演示医院 B', method: '门诊秤', note: '' },
          { date: '2026-03-04', value: 19.0, source: '门诊测量', org: '演示医院 B', method: '门诊秤', note: '当天感冒' },
          { date: '2026-06-25', value: 19.6, source: '门诊测量', org: '演示医院 B', method: '门诊秤', note: '' },
          { date: '2026-10-30', value: 20.1, source: '家庭自测', method: '家用电子秤', note: '' }
        ],
        h: [
          { date: '2024-11-08', value: 118.6, source: '门诊测量', org: '演示医院 A', method: '立位', note: '' },
          { date: '2025-02-14', value: 119.4, source: '门诊测量', org: '演示医院 A', method: '立位', note: '' },
          { date: '2025-05-20', value: 120.2, source: '门诊测量', org: '演示医院 B', method: '立位', note: '' },
          { date: '2025-08-12', value: 121.0, source: '家庭自测', method: '立位靠墙', note: '' },
          { date: '2025-11-30', value: 121.8, source: '门诊测量', org: '演示医院 B', method: '立位', note: '' },
          { date: '2026-03-04', value: 122.3, source: '门诊测量', org: '演示医院 B', method: '立位', note: '' },
          { date: '2026-06-25', value: 123.1, source: '门诊测量', org: '演示医院 B', method: '立位', note: '' },
          { date: '2026-10-30', value: 123.6, source: '家庭自测', method: '立位靠墙', note: '' }
        ],
        hc: [
          { date: '2024-11-08', value: 51.6, source: '门诊测量', org: '演示医院 A', method: '软尺', note: '' },
          { date: '2025-05-20', value: 51.9, source: '门诊测量', org: '演示医院 B', method: '软尺', note: '' },
          { date: '2025-11-30', value: 52.0, source: '门诊测量', org: '演示医院 B', method: '软尺', note: '' },
          { date: '2026-06-25', value: 52.2, source: '门诊测量', org: '演示医院 B', method: '软尺', note: '' }
        ],
        walk: [
          { date: '2025-01-18', value: 620, source: '家长观察', method: '小区平地', note: '' },
          { date: '2025-04-06', value: 700, source: '家长观察', method: '公园游步道', note: '陪同走' },
          { date: '2025-09-14', value: 640, source: '家长观察', method: '公园游步道', note: '当天热' },
          { date: '2025-12-21', value: 780, source: '家长观察', method: '操场跑道', note: '学校开放日' },
          { date: '2026-04-19', value: 810, source: '家长观察', method: '操场跑道', note: '' },
          { date: '2026-07-27', value: 760, source: '家长观察', method: '公园游步道', note: '' },
          { date: '2026-11-02', value: 840, source: '家长观察', method: '操场跑道', note: '老师也看到' }
        ],
        walkMin: [
          { date: '2025-04-06', value: 25, source: '家长观察', method: '户外', note: '' },
          { date: '2025-12-21', value: 30, source: '家长观察', method: '户外', note: '' },
          { date: '2026-04-19', value: 32, source: '家长观察', method: '户外', note: '' },
          { date: '2026-11-02', value: 28, source: '家长观察', method: '户外', note: '中途歇 1 次' }
        ],
        sbp: [
          { date: '2024-11-08', value: 104, source: '门诊测量', org: '演示医院 A', method: '坐位', note: '' },
          { date: '2025-05-20', value: 106, source: '门诊测量', org: '演示医院 B', method: '坐位', note: '' },
          { date: '2025-11-30', value: 102, source: '门诊测量', org: '演示医院 B', method: '坐位', note: '' },
          { date: '2026-03-04', value: 108, source: '门诊测量', org: '演示医院 B', method: '坐位', note: '当天感冒' },
          { date: '2026-06-25', value: 103, source: '门诊测量', org: '演示医院 B', method: '坐位', note: '' },
          { date: '2026-10-30', value: 105, source: '家庭自测', method: '家用袖带', note: '家长学着测' }
        ],
        dbp: [
          { date: '2024-11-08', value: 66, source: '门诊测量', org: '演示医院 A', method: '坐位', note: '' },
          { date: '2025-05-20', value: 68, source: '门诊测量', org: '演示医院 B', method: '坐位', note: '' },
          { date: '2025-11-30', value: 64, source: '门诊测量', org: '演示医院 B', method: '坐位', note: '' },
          { date: '2026-03-04', value: 70, source: '门诊测量', org: '演示医院 B', method: '坐位', note: '当天感冒' },
          { date: '2026-06-25', value: 65, source: '门诊测量', org: '演示医院 B', method: '坐位', note: '' },
          { date: '2026-10-30', value: 66, source: '家庭自测', method: '家用袖带', note: '' }
        ],
        hr: [
          { date: '2024-11-08', value: 96, source: '门诊测量', org: '演示医院 A', method: '安静 5 分钟后', note: '' },
          { date: '2025-05-20', value: 94, source: '门诊测量', org: '演示医院 B', method: '安静 5 分钟后', note: '' },
          { date: '2025-11-30', value: 92, source: '门诊测量', org: '演示医院 B', method: '安静 5 分钟后', note: '' },
          { date: '2026-03-04', value: 104, source: '门诊测量', org: '演示医院 B', method: '安静 5 分钟后', note: '当天感冒' },
          { date: '2026-06-25', value: 95, source: '门诊测量', org: '演示医院 B', method: '安静 5 分钟后', note: '' },
          { date: '2026-10-30', value: 93, source: '家庭自测', method: '家用血压计', note: '' }
        ],
        ef: [
          { date: '2023-05-12', value: 62, source: '报告原文', org: '演示医院 A', method: '超声（报告写明：二维 Simpson）', note: '报告扫描件在本机' },
          { date: '2024-06-03', value: 61, source: '报告原文', org: '演示医院 A', method: '超声（报告写明：二维 Simpson）', note: '' },
          { date: '2025-07-18', value: 63, source: '报告原文', org: '演示医院 A', method: '超声（报告写明：二维 Simpson）', note: '' },
          { date: '2026-06-25', value: 61, source: '报告原文', org: '演示医院 B', method: '超声（报告未写明方法）', note: '换院后第一次' }
        ]
      },

      activityLogs: [
        { date: '2025-01-18', scene: '小区平地散步', distance: '约 620 m', stops: '停下 2 次', tired: '说"腿发沉"', breath: '家长观察：平稳', note: '' },
        { date: '2025-04-06', scene: '公园游步道（缓坡）', distance: '约 700 m', stops: '停下 3 次', tired: '说"想坐一会"', breath: '家长观察：稍快', note: '' },
        { date: '2025-06-15', scene: '体育课（操场）', distance: '未记', stops: '老师让他在旁边休息 1 次', tired: '说"跟不上"', breath: '未记录', note: '学校已同意改成自由活动' },
        { date: '2025-09-14', scene: '公园游步道', distance: '约 640 m', stops: '停下 2 次', tired: '说"热"', breath: '家长观察：需要歇', note: '当天 32℃' },
        { date: '2025-12-21', scene: '学校开放日操场', distance: '约 780 m', stops: '未停', tired: '未说累', breath: '家长观察：平稳', note: '' },
        { date: '2026-04-19', scene: '操场跑道（陪走）', distance: '约 810 m', stops: '未停', tired: '未说累', breath: '家长观察：平稳', note: '' },
        { date: '2026-07-27', scene: '公园游步道', distance: '约 760 m', stops: '停下 1 次', tired: '说"手有点僵"', breath: '未记录', note: '' },
        { date: '2026-11-02', scene: '操场跑道', distance: '约 840 m', stops: '中途歇 1 次', tired: '未说累', breath: '家长观察：稍快', note: '老师也看到，记在台账里' }
      ],

      jointLogs: [
        { date: '2025-02-14', part: '手指（双手）', observe: '握笔 10 分钟后要甩手', duration: '约 10 分钟', source: '家长观察', note: '' },
        { date: '2025-05-20', part: '膝关节与踝', observe: '下楼要扶栏杆', duration: '未计时', source: '家长观察', note: '' },
        { date: '2025-11-30', part: '肩关节', observe: '举高手臂时耸肩代偿', duration: '未计时', source: '康复治疗师观察', note: '训练时记录' },
        { date: '2026-03-04', part: '手指（右手）', observe: '晨起握拳后伸展慢', duration: '约 15 分钟', source: '家长观察', note: '当天冷' },
        { date: '2026-06-25', part: '髋关节', observe: '久坐后起身要撑一下', duration: '未计时', source: '家长观察', note: '' },
        { date: '2026-11-02', part: '手指（双手）', observe: '写作业 20 分钟后停笔', duration: '约 20 分钟', source: '家长观察', note: '' }
      ],

      skinLogs: [
        { date: '2025-01-18', area: '小腿与手背', observe: '皮肤干、发亮，冬季更明显', care: '每天润肤 2 次（家长自选）', source: '家长观察', note: '' },
        { date: '2025-04-06', area: '头皮', observe: '洗头时掉发成缕', care: '改用温和洗发水', source: '家长观察', note: '' },
        { date: '2025-09-14', area: '肘部', observe: '皮肤皲裂、轻微出血点', care: '贴了创可贴，减少摩擦', source: '家长观察', note: '未就医，家长自己处理' },
        { date: '2025-12-21', area: '指甲', observe: '指甲薄、易劈', care: '剪短', source: '家长观察', note: '' },
        { date: '2026-04-19', area: '颈后与上背', observe: '皮肤纹理变浅、弹性差', care: '未做处理', source: '家长观察 · 门诊也提到', note: '' },
        { date: '2026-11-02', area: '手背与指关节', observe: '天气转凉后皲裂增多', care: '换成油性更重的润肤膏（家长自选）', source: '家长观察', note: '护理做法只记录，不评价效果' }
      ],

      followups: [
        { date: '2026-12-12', item: '心脏超声 + 心电图复查', kind: '心血管', status: '待做', org: '演示医院 B', note: '半年一次的门诊' },
        { date: '2027-01-20', item: '口腔检查', kind: '口腔', status: '待做', org: '演示口腔门诊', note: '' },
        { date: '2027-03-05', item: '听力复查', kind: '听力', status: '待做', org: '演示医院 B', note: '' },
        { date: '2026-10-30', item: '身高体重与血压', kind: '生长发育', status: '已完成', org: '演示医院 B', note: '数据已录' },
        { date: '2026-06-25', item: '心脏超声 + 心电图复查', kind: '心血管', status: '已完成', org: '演示医院 B', note: '报告已存本机' },
        { date: '2026-04-19', item: '康复评估（关节活动度）', kind: '康复', status: '已完成', org: '演示康复中心', note: '治疗师给了家庭练习清单' }
      ],

      schoolNeeds: [
        { id: 'N1', need: '体育课改为室内自由活动（不参加跑跳对抗）', why: '家长观察：跑跳后会说腿发沉', priority: '高', since: '2025-06-15' },
        { id: 'N2', need: '教室座位靠前，避免长时间站立', why: '家长观察：久站会喊累', priority: '中', since: '2025-09-01' },
        { id: 'N3', need: '作业可分段提交（每 20 分钟休息一次）', why: '手指僵硬记录（见关节观察）', priority: '中', since: '2026-03-10' },
        { id: 'N4', need: '冬季允许戴手套写字 / 使用握笔器', why: '皮肤皲裂与手指僵硬记录', priority: '低', since: '2026-11-05' }
      ],

      schoolContacts: [
        { id: 'C1', date: '2025-06-18', target: '班主任（张老师，演示）', channel: '面谈', about: 'N1', result: '口头同意：体育课先在旁边做拉伸，具体安排等校医意见', status: '已回复' },
        { id: 'C2', date: '2025-09-02', target: '体育老师（李老师，演示）', channel: '微信文字', about: 'N1', result: '同意不参加跑跳对抗，改为自由活动与记录出勤', status: '已落地' },
        { id: 'C3', date: '2026-03-12', target: '年级组长（王老师，演示）', channel: '电话', about: 'N3', result: '同意作业分段提交，需家长每周在联系本上写一句情况', status: '已落地' },
        { id: 'C4', date: '2026-11-06', target: '校医（演示）', channel: '书面申请（家长自备一页说明）', about: 'N4', result: '未回复', status: '待回复' }
      ],

      questions: [
        { date: '2026-10-30', text: '下次心超是否要停当天的药？（家长自行理解有分歧）', asked: '未问' },
        { date: '2026-11-02', text: '体育课这种安排要不要每学期重新申请一次？', asked: '已问，等回复' },
        { date: '2026-11-20', text: '写作业分段的事，要不要让康复老师写个条给学校？', asked: '未问' }
      ],

      visitNotes: [
        { date: '2026-10-30', org: '演示医院 B', summary: '半年度随访门诊记录摘要（演示）', items: 5 },
        { date: '2026-06-25', org: '演示医院 B', summary: '心超 + 心电图复查记录（演示）', items: 4 },
        { date: '2026-04-19', org: '演示康复中心', summary: '关节活动度评估与家庭练习清单（演示）', items: 3 }
      ]
    }
  }
};
