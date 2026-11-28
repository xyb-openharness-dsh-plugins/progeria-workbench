import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { trialMatch } from '../dsh/readmodels.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function loadTrialMatch() {
  const code = readFileSync(resolve(ROOT, 'prototypes/v0.2/trial-match.js'), 'utf8');
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  return ctx.window.TrialMatch;
}

test('健康志愿者（如 NCT04512963）与预防性疫苗临床试验触发硬性排除（pct: 0, tier: 硬性条件不满足）', () => {
  const tm = loadTrialMatch();
  const facts = {
    conditionNote: '儿童早老症 HGPS（经典 LMNA c.1824C>T 突变）',
    lmnaVariant: 'LMNA c.1824C>T (p.G608G)',
    bsaLonafarnib: 'BSA 0.56 m²，洛那法尼 150 mg/m² BID',
    preferInterventional: true
  };
  const hv = tm.matchTrial(facts, {
    title: 'Phase I Study of Progerinin (SLC-D011) in Healthy Volunteers',
    studyType: 'Interventional'
  });
  assert.equal(hv.pct, 0);
  assert.equal(hv.tier, '硬性条件不满足');

  const vac = tm.matchTrial(facts, {
    title: 'A Phase I Preventive Vaccine Study for General Adult Population',
    studyType: 'Interventional'
  });
  assert.equal(vac.pct, 0);
  assert.equal(vac.tier, '硬性条件不满足');
});

test('可对照项 < 2 不给百分数（pct: null），高吻合早老症试验输出百分数与分母行', () => {
  const tm = loadTrialMatch();
  const sparse = tm.matchTrial({}, { title: 'Lonafarnib Study in Hutchinson-Gilford Progeria Syndrome', studyType: '' });
  assert.equal(sparse.pct, null);
  assert.equal(sparse.tier, '待补充');

  const full = tm.matchTrial(
    {
      conditionNote: '儿童早老症 HGPS（经典 LMNA c.1824C>T 突变）',
      lmnaVariant: 'LMNA c.1824C>T (p.G608G) 杂合致病变异',
      bsaLonafarnib: 'BSA 0.56 m²，洛那法尼 150 mg/m² BID',
      preferInterventional: true
    },
    { title: 'Phase I/II Trial of Everolimus Combined With Lonafarnib for Children With Progeria (HGPS)', studyType: 'Interventional' }
  );
  assert.equal(full.pct, 100);
  assert.equal(full.tier, '字段都对得上');
  assert.ok(full.denomText.includes('项对得上'));
  assert.ok(full.denomText.includes('不是入组资格'));
});

test('真实临床试验 SQLite 快照可读且带诚实性声明', () => {
  const res = trialMatch('Progeria', ROOT);
  assert.ok(res.total > 0, `快照总条数应 > 0，实得 ${res.total}`);
  assert.ok(res.items.length > 0, 'Progeria 检索应命中真实条目');
  assert.ok(res.honestyNote.includes('未核实'));
});
