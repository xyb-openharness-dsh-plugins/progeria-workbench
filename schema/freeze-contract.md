# 数据库冻结契约（M3 · G3）

- **项目**：`@xyb-community/progeria-workbench`（小早老宝 ProgeriaPal · 罕见病 #41 早老症 HGPS）
- **冻结日期**：2026-11-28
- **主文件**：`schema/0001_initial.sql`（与 `schema/schema.sql` 逐字节一致）
- **SHA-256**：`a7ccddcaac8d827b4a411a682e1ee7c10e7c9d6ed72e65e6f6bb9e3376767b6b`
- **表数量**：17 张核心事实与流程表

## 17 张表清单

1. `subjects` — 患者/患儿多档案主表（`is_demo` 区分合成示例与真实新建档案）
2. `profile_facts` — 已确认档案客观基础字段（`LMNA` 突变记录、红线核对与临床研究对照）
3. `metric_groups` — 4 大指标分组（生长发育与 BSA、早发心血管僵硬度与血压、洛那法尼安全监测、离散警报与受限评分）
4. `metric_defs` — 8 项核心指标字典（6 连续 `line` + 2 离散 `dots`）
5. `lab_results` — 数值化客观检验、生长测量与离散评分节点
6. `progeria_workups` — 多学科客观评估、困难气道记录、水化核查、关节皮肤观察与 CYP3A 用药核查台账
7. `treatments` — 4 条治疗与照护泳道记录（洛那法尼靶向、阿司匹林与水化、高热量营养、温和物理康复）
8. `questions` — 主诊待问清单（含 `is_private` 隐私开关）
9. `hospitals` — 随访医院与多学科团队台账
10. `reports` — 已归档报告目录
11. `docs` — 原件文件索引
12. `mind_entries` — 家庭照护、学校便利沟通与陪护手记（含 `is_private` 隐私开关）
13. `saved_trials` — 临床试验收藏跟进状态
14. `app_setting` — 本机应用设置（含 `data_dir` 持久化）
15. `import_batches` — MinerU 报告导入批次
16. `import_candidates` — 解析候选池（核对前不入事实层）
17. `import_conflicts` — 重复导入冲突审计日志

## 零判读列契约

本库严禁出现 `diagnosis`、`risk_level`、`eligible`、`suitability`、`match_score`、`activity_score`、`severity_grade`、`aging_score`、`staging`、`prognosis` 等临床判读列；所有警戒提示与临床试验登记字段符合度仅在展示层读时计算。
