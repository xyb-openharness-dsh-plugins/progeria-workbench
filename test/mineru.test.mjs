import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { EventEmitter } from 'node:events';
import { Workbench } from '../dsh/workbench.js';
import { saveMineruToken, resolveMineruToken } from '../dsh/mineru.js';
import { readJsonBody } from '../dsh/server.js';

test('MinerU Token 0600 落盘且文件优先于环境变量', () => {
  const dir = mkdtempSync(join(tmpdir(), 'progeria-tok-'));
  const tokenFile = join(dir, '.secrets', 'mineru-token');
  try {
    const saved = saveMineruToken('demo-secret-token-9999', { tokenFile });
    assert.equal(saved.saved, true);
    const mode = statSync(tokenFile).mode & 0o777;
    assert.equal(mode, 0o600, `Token 文件权限应为 0600，实得 ${mode.toString(8)}`);

    const resolved = resolveMineruToken({ tokenFile, env: { MINERU_TOKEN: 'env-fallback-token' } });
    assert.equal(resolved.source, 'file');
    assert.equal(resolved.token, 'demo-secret-token-9999');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('MinerU 本地抽取 体重/BSA/cfPWV/ALT 候选、核对入库与重复冲突拦截', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'progeria-mineru-'));
  const tokenFile = join(dir, 'no-token');
  const wb = new Workbench({ root: dir, tokenFile, env: {} });
  try {
    const noTok = await wb.mineruCloudExtract({ batchId: 'b1', profileKey: 'prog-a', filename: 'a.pdf', contentBase64: '' });
    assert.equal(noTok.ok, false);
    assert.equal(noTok.kind, 'NO_TOKEN');

    const imp = wb.mineruImport({ profileKey: 'prog-a', filename: 'lab.txt', mime: 'text/plain', size: 256 });
    assert.equal(imp.ok, true);

    const text = '报告日期：2026-11-28\n体重：11.9 kg\n体表面积：0.57 m²\ncfPWV：6.4 m/s\nALT：23 U/L';
    const ext = wb.mineruExtractLocal({ batchId: imp.batchId, profileKey: 'prog-a', text });
    assert.equal(ext.ok, true);
    assert.equal(ext.candidates.length, 4);

    const ids = ext.candidates.map((c) => c.id);
    const v1 = wb.mineruVerify({ batchId: imp.batchId, profileKey: 'prog-a', candidateIds: ids });
    assert.equal(v1.inserted, 4);
    assert.equal(v1.conflicts, 0);

    const v2 = wb.mineruVerify({ batchId: imp.batchId, profileKey: 'prog-a', candidateIds: ids });
    assert.equal(v2.inserted, 0);
    assert.equal(v2.conflicts, 4);
  } finally {
    wb.close();
    rmSync(dir, { recursive: true, force: true });
  }
});

test('server readJsonBody 超过上限触发 413 守卫', async () => {
  const req = new EventEmitter();
  const promise = readJsonBody(req, 16);
  req.emit('data', Buffer.from('01234567890123456789'));
  req.emit('end');
  await assert.rejects(promise, (err) => err.statusCode === 413);
});
