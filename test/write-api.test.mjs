import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Workbench } from '../dsh/workbench.js';

test('多档案建档（is_demo=0）、各类条目写入、隐私标记与导出排除私密记录', () => {
  const dir = mkdtempSync(join(tmpdir(), 'progeria-wb-'));
  const wb = new Workbench({ root: dir });
  try {
    const initProfiles = wb.listProfiles();
    assert.ok(initProfiles.some((p) => p.profileKey === 'prog-a' && p.is_demo === 1));
    assert.ok(initProfiles.some((p) => p.profileKey === 'prog-b' && p.is_demo === 1));

    const created = wb.createProfile({ name: '乐乐（真实测试）', tag: 'LMNA c.1824C>T 洛那法尼随访期', facts: { conditionNote: '儿童早老症 HGPS 多学科随访' } });
    assert.equal(created.ok, true);
    assert.equal(created.is_demo, 0);

    const wRes = wb.addEntry(created.profileKey, 'workup', {
      title: '外院处方 CYP3A 抑制剂核查与困难气道备忘', airway_note: '小下颌极高危困难气道', hydration_note: '每日饮水 ≥1000mL', result: '已避让强效 CYP3A 抑制剂克拉霉素'
    });
    assert.equal(wRes.ok, true);

    const lRes = wb.addEntry(created.profileKey, 'lab', { code: 'cfpwv', value: 7.2, date: '2026-11-28', drugNote: '年度血管功能复查' });
    assert.equal(lRes.ok, true);

    const qPub = wb.addEntry(created.profileKey, 'question', { text: '公开待问问题', is_private: false });
    const qPriv = wb.addEntry(created.profileKey, 'question', { text: '私密家长手记不导出', is_private: true });
    assert.equal(qPub.ok, true);
    assert.equal(qPriv.ok, true);

    const exp = wb.exportProfile(created.profileKey);
    assert.equal(exp.questions.length, 1);
    assert.equal(exp.questions[0].text, '公开待问问题');

    const toggle = wb.setPrivacy(created.profileKey, 'question', qPub.id, true);
    assert.equal(toggle.isPrivate, true);
    const exp2 = wb.exportProfile(created.profileKey);
    assert.equal(exp2.questions.length, 0);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
