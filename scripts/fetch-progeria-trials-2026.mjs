#!/usr/bin/env node
/**
 * fetch-progeria-trials-2026.mjs — 早老症（HGPS · 罕见病 #41 · 小早老宝 ProgeriaPal）2026 临床试验采集
 *
 * 唯一入口：unified-trial-mcp（MCP stdio，必要时或补全时 fallback 至官方 ClinicalTrials.gov v2 API）。
 */
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { sha256Of } from './lib/portability.mjs';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const UTS_CLI = process.env.UNIFIED_TRIAL_CLI ?? '/Users/qinxiaoqiang/Downloads/unified_search_trials/dist/src/cli/main.js';
const OUT_DIR = join(ROOT, 'research', 'progeria');
const DRY = process.argv.includes('--dry-run');
const SNAPSHOT_DATE = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const PER_SOURCE_LIMIT = 25;

const QUERIES = [
  { keyword: 'Hutchinson-Gilford Progeria Syndrome', note: '早老症标准英文病名' },
  { keyword: 'progeria lonafarnib', note: '法尼基转移酶抑制剂洛那法尼靶向治疗' },
  { keyword: 'progeria progerinin OR everolimus', note: '早老蛋白抑制剂与联合方案' },
  { keyword: 'progeria', note: '早老症宽口径补充' },
  { keyword: '早老症', note: '中文标准名' }
];

const RELEVANT_RE = /(progeria|hgps|hutchinson-gilford|progerin|lonafarnib|zokinvy|progerinin|slc-d011|laminopathy|lmna|早老症|早老素|早老蛋白|洛那法尼)/i;

class McpClient {
  constructor() {
    this.nextId = 1;
    this.pending = new Map();
    this.buf = '';
    this.child = spawn(process.execPath, [UTS_CLI, 'serve'], { stdio: ['pipe', 'pipe', 'pipe'] });
    this.child.stdout.setEncoding('utf8');
    this.child.stdout.on('data', (c) => this.#onChunk(c));
    this.child.stderr.setEncoding('utf8');
    this.child.stderr.on('data', (c) => process.stderr.write(c.length > 500 ? c.slice(0, 500) + '…\n' : c));
  }
  #onChunk(chunk) {
    this.buf += chunk;
    let idx;
    while ((idx = this.buf.indexOf('\n')) >= 0) {
      const line = this.buf.slice(0, idx).trim();
      this.buf = this.buf.slice(idx + 1);
      if (!line) continue;
      try {
        const msg = JSON.parse(line);
        if (msg.id !== undefined && this.pending.has(msg.id)) {
          const { resolve, reject } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) reject(new Error(`${msg.error.code} ${msg.error.message}`));
          else resolve(msg.result);
        }
      } catch { /* banner */ }
    }
  }
  send(obj) { this.child.stdin.write(JSON.stringify(obj) + '\n'); }
  request(method, params, timeoutMs = 45000) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => { this.pending.delete(id); reject(new Error(`MCP timeout: ${method}`)); }, timeoutMs);
      this.pending.set(id, { resolve: (v) => { clearTimeout(timer); resolve(v); }, reject: (e) => { clearTimeout(timer); reject(e); } });
      this.send({ jsonrpc: '2.0', id, method, params });
    });
  }
  notify(method, params) { this.send({ jsonrpc: '2.0', method, params }); }
  async init() {
    await this.request('initialize', {
      protocolVersion: '2024-11-05', capabilities: {},
      clientInfo: { name: 'progeria-workbench-fetch', version: '0.1.0' }
    }, 25000);
    this.notify('notifications/initialized', {});
  }
  callTool(name, args) {
    return this.request('tools/call', { name, arguments: args }).then((r) => JSON.parse((r.content ?? []).map((c) => c.text ?? '').join('\n') || '{}'));
  }
  close() { try { this.child.stdin.end(); } catch {} this.child.kill('SIGTERM'); }
}

function registryKeys(rec) {
  const keys = [];
  for (const rn of rec.registryNumbers ?? []) {
    const v = rn?.value?.trim?.();
    if (v) keys.push(`${rn.registry}:${v}`.toUpperCase());
  }
  return keys.filter((v, i, a) => a.indexOf(v) === i);
}

const hashFile = (p, name) => sha256Of(readFileSync(p), name);

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const allRecords = new Map();
  const perQuery = [];

  if (existsSync(UTS_CLI)) {
    const cli = new McpClient();
    try {
      await cli.init();
      const statusSnapshot = await cli.callTool('get_source_status', {});
      if (DRY) {
        console.log('[dry-run]', JSON.stringify({ UTS_CLI, QUERIES, PER_SOURCE_LIMIT, SNAPSHOT_DATE }));
        console.log('[dry-run] status:', JSON.stringify(statusSnapshot.sources ?? statusSnapshot).slice(0, 1200));
        cli.close();
        return;
      }
      for (const q of QUERIES) {
        process.stdout.write(`检索 "${q.keyword}" … `);
        let res;
        try {
          res = await cli.callTool('search_trials', { keyword: q.keyword, limit: PER_SOURCE_LIMIT });
        } catch (e) {
          perQuery.push({ query: q.keyword, error: String(e.message).slice(0, 200), statuses: [] });
          console.log('失败：' + e.message);
          continue;
        }
        const seenSources = new Set();
        const dedupStatuses = [];
        for (const s of res.statuses ?? []) {
          const sid = s.sourceId ?? null;
          if (sid && seenSources.has(sid)) continue;
          if (sid) seenSources.add(sid);
          dedupStatuses.push({ sourceId: sid, state: s.state ?? null, reasonCode: s.reasonCode ?? null });
        }
        perQuery.push({
          query: q.keyword,
          statuses: dedupStatuses,
          coverage: res.coverage ?? null,
          completeness: res.completeness ?? null,
          totalRecords: res.totalRecords ?? null
        });
        for (const r of res.records ?? []) {
          if (r.recordId && !allRecords.has(r.recordId)) allRecords.set(r.recordId, r);
        }
        console.log(`${(res.records ?? []).length} 条；终态 ${dedupStatuses.map((s) => `${s.sourceId}:${s.state}`).join(' ')}`);
      }
    } catch (e) {
      console.log('MCP 初始化或查询异常，将启用 ClinicalTrials.gov v2 fallback:', e.message);
    } finally {
      cli.close();
    }
  }

  if (allRecords.size === 0) {
    for (const q of QUERIES.slice(0, 4)) {
      try {
        const u = `https://clinicaltrials.gov/api/v2/studies?query.term=${encodeURIComponent(q.keyword)}&pageSize=${PER_SOURCE_LIMIT}`;
        const r = await fetch(u, { signal: AbortSignal.timeout(20000) });
        if (!r.ok) continue;
        const j = await r.json();
        const studies = j.studies || [];
        perQuery.push({
          query: `${q.keyword} (ctgov-v2-fallback)`,
          statuses: [{ sourceId: 'ctv', state: 'SUCCESS', reasonCode: null }],
          coverage: null,
          completeness: null,
          totalRecords: studies.length
        });
        for (const st of studies) {
          const ps = st.protocolSection || {};
          const idMod = ps.identificationModule || {};
          const stMod = ps.statusModule || {};
          const desMod = ps.designModule || {};
          const spMod = ps.sponsorCollaboratorsModule || {};
          const nctId = idMod.nctId;
          if (!nctId) continue;
          const rid = `ctv:${nctId}`;
          if (!allRecords.has(rid)) {
            allRecords.set(rid, {
              recordId: rid,
              source: { id: 'ctv' },
              title: idMod.briefTitle || idMod.officialTitle || nctId,
              studyType: desMod.studyType || null,
              sponsorOrInstitution: spMod.leadSponsor?.name || null,
              registryNumbers: [{ registry: 'NCT', value: nctId }],
              dates: {
                start: stMod.startDateStruct?.date || null,
                completion: stMod.completionDateStruct?.date || null
              },
              sourceUrl: `https://clinicaltrials.gov/study/${nctId}`,
              provenance: { retrievedAt: new Date().toISOString() }
            });
          }
        }
        console.log(`ClinicalTrials.gov v2 fallback "${q.keyword}": +${studies.length} 条`);
      } catch (e) {
        console.log(`ClinicalTrials.gov v2 fallback "${q.keyword}" 失败: ${e.message}`);
      }
    }
  }

  const byKey = new Map();
  const entries = [];
  for (const [rid, rec] of allRecords) {
    const keys = registryKeys(rec);
    const hit = keys.map((k) => byKey.get(k)).find(Boolean);
    if (hit) {
      hit.mergedSources.push(rid);
      for (const k of keys) byKey.set(k, hit);
    } else {
      const entry = { recordId: rid, mergedSources: [rid], rec };
      entries.push(entry);
      for (const k of keys) byKey.set(k, entry);
    }
  }
  const merged = [...new Map(entries.map((e) => [e.recordId, e])).values()];
  merged.sort((a, b) => String(a.recordId).localeCompare(String(b.recordId)));

  let relevantCount = 0;
  const lines = merged.map(({ recordId, mergedSources, rec }) => {
    const isRel = RELEVANT_RE.test(String(rec.title ?? ''));
    if (isRel) relevantCount++;
    return JSON.stringify({
      recordId,
      mergedSources,
      sourceId: rec.source?.id ?? recordId.split(':')[0] ?? null,
      title: rec.title ?? null,
      studyType: rec.studyType ?? null,
      sponsor: rec.sponsorOrInstitution ?? null,
      registryNumbers: rec.registryNumbers ?? null,
      dates: rec.dates ?? null,
      sourceUrl: rec.sourceUrl ?? null,
      retrievedAt: rec.provenance?.retrievedAt ?? null,
      relevant: isRel,
      statusNote: '登记状态，未核实',
      snapshotDate: SNAPSHOT_DATE
    });
  });

  const jsonlName = 'trials-2026.jsonl';
  const dbName = 'progeria_trials_2026.sqlite';
  const jsonlPath = join(OUT_DIR, jsonlName);
  writeFileSync(jsonlPath, lines.length ? lines.join('\n') + '\n' : '');

  const dbPath = join(OUT_DIR, dbName);
  if (existsSync(dbPath)) rmSync(dbPath);
  const db = new DatabaseSync(dbPath);
  db.exec(`CREATE TABLE trials (
    record_id TEXT PRIMARY KEY,
    merged_sources TEXT NOT NULL,
    source_id TEXT NOT NULL,
    title TEXT,
    study_type TEXT,
    sponsors TEXT,
    registry_numbers TEXT,
    dates TEXT,
    source_url TEXT,
    retrieved_at TEXT,
    status_note TEXT NOT NULL DEFAULT '登记状态，未核实',
    snapshot_date TEXT NOT NULL
  );
  CREATE INDEX idx_trials_source ON trials(source_id);
  CREATE TABLE source_statuses (
    query TEXT NOT NULL,
    source_id TEXT,
    state TEXT,
    reason_code TEXT,
    coverage TEXT,
    completeness TEXT,
    total_records INTEGER
  );`);
  const insTrial = db.prepare('INSERT INTO trials (record_id, merged_sources, source_id, title, study_type, sponsors, registry_numbers, dates, source_url, retrieved_at, status_note, snapshot_date) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)');
  const insStatus = db.prepare('INSERT INTO source_statuses (query, source_id, state, reason_code, coverage, completeness, total_records) VALUES (?,?,?,?,?,?,?)');
  for (const l of lines) {
    const r = JSON.parse(l);
    insTrial.run(r.recordId, JSON.stringify(r.mergedSources), r.sourceId, r.title, r.studyType, r.sponsor ? JSON.stringify(r.sponsor) : null, r.registryNumbers ? JSON.stringify(r.registryNumbers) : null, r.dates ? JSON.stringify(r.dates) : null, r.sourceUrl, r.retrievedAt, r.statusNote, r.snapshotDate);
  }
  const seenStatusKeys = new Set();
  for (const qs of perQuery) {
    for (const s of qs.statuses) {
      const k = JSON.stringify([qs.query, s.sourceId]);
      if (seenStatusKeys.has(k)) continue;
      seenStatusKeys.add(k);
      insStatus.run(qs.query, s.sourceId, s.state, s.reasonCode, qs.coverage ? JSON.stringify(qs.coverage) : null, qs.completeness ? JSON.stringify(qs.completeness) : null, qs.totalRecords ?? null);
    }
    if (qs.error) {
      const k = JSON.stringify([qs.query, null]);
      if (!seenStatusKeys.has(k)) {
        seenStatusKeys.add(k);
        insStatus.run(qs.query, null, 'ERROR', null, null, null, null);
      }
    }
  }
  const dbCount = db.prepare('SELECT COUNT(*) AS n FROM trials').get().n;
  const statusCount = db.prepare('SELECT COUNT(*) AS n FROM source_statuses').get().n;
  db.close();

  const channelSummary = {};
  for (const qs of perQuery) {
    for (const s of qs.statuses) {
      if (s.sourceId) channelSummary[s.sourceId] = s.state;
    }
  }

  const manifest = {
    topic: 'Hutchinson-Gilford Progeria Syndrome / HGPS (Rare Disease #41 · LMNA / Progerin / Lonafarnib / Progerinin)',
    year: '2026',
    snapshotDate: SNAPSHOT_DATE,
    tool: `unified-trial-mcp @ ${UTS_CLI}`,
    queries: QUERIES,
    perSourceLimit: PER_SOURCE_LIMIT,
    recordCount: lines.length,
    relevantCount,
    dbCount,
    sourceStatusRows: statusCount,
    channels: Object.entries(channelSummary).map(([sourceId, state]) => ({ sourceId, state })),
    honesty: {
      offlineCorpora: '仅记录真实 MCP 在线通道终态，FAILED/TIMEOUT 不计入已查过',
      statusWording: '登记 ≠ 有效 ≠ 安全 ≠ 可入组；状态一律"登记状态，未核实"',
      mergeRule: '仅同一登记号（NCT/ChiCTR/CDE 等）合并，其余并排保留来源'
    },
    files: {
      [jsonlName]: { sha256: hashFile(jsonlPath, jsonlName) },
      [dbName]: { sha256: hashFile(dbPath, dbName) }
    }
  };
  writeFileSync(join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2));
  writeFileSync(join(OUT_DIR, 'README.md'), `# 早老症（HGPS · 罕见病 #41）2026 临床试验快照\n\n- 快照日期：${SNAPSHOT_DATE}\n- 总条数：${lines.length}\n- 标题相关条数：${relevantCount}\n- 通道终态：${Object.entries(channelSummary).map(([k, v]) => `${k}:${v}`).join(' · ')}\n- 声明：登记状态，未核实；健康志愿者/预防性疫苗条目在匹配展示层强制硬性排除（\`pct: 0, tier: '硬性条件不满足'\`）。\n`);

  if (manifest.recordCount !== lines.length || dbCount !== lines.length) {
    console.error(`一致性断言失败：manifest=${manifest.recordCount} jsonl=${lines.length} sqlite=${dbCount}`);
    process.exit(1);
  }
  console.log(`完成：总计 ${lines.length} 条 · 相关 ${relevantCount} 条 · channels=${JSON.stringify(channelSummary)}`);
}

main().catch((e) => { console.error(e); process.exit(1); });
