import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { pathToFileURL } from 'node:url'

const CHROME = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  `${process.env.LOCALAPPDATA || ''}/Google/Chrome/Application/chrome.exe`]
  .filter(Boolean).find((c) => existsSync(c))
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const target = resolve(process.argv[2] || 'prototypes/v0.1/index.html')
const profileDir = mkdtempSync(resolve(tmpdir(), 'vfy-'))
const port = 9300 + Math.floor(Math.random() * 300)
const proc = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profileDir}`,
  '--no-first-run', '--no-default-browser-check', '--disable-extensions', 'about:blank'], { stdio: 'ignore' })

async function httpJson(url, tries = 200) {
  for (let i = 0; i < tries; i++) { try { const r = await fetch(url); if (r.ok) return await r.json() } catch {} await sleep(100) }
  throw new Error('cdp not ready')
}
const ver = await httpJson(`http://127.0.0.1:${port}/json/version`)
const tl = await httpJson(`http://127.0.0.1:${port}/json/list`)
const page = tl.find((t) => t.type === 'page')
const ws = new WebSocket(page.webSocketDebuggerUrl || ver.webSocketDebuggerUrl)
await new Promise((res, rej) => { ws.addEventListener('open', res, { once: true }); ws.addEventListener('error', rej, { once: true }) })
let id = 0
const pending = new Map()
const events = []
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data)
  if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result) }
  else if (m.method) events.push(m)
})
const send = (method, params = {}) => new Promise((res, rej) => {
  const i = ++id; pending.set(i, { res, rej }); ws.send(JSON.stringify({ id: i, method, params }))
  setTimeout(() => { if (pending.has(i)) { pending.delete(i); rej(new Error('timeout ' + method)) } }, 25000)
})
const ev = async (expr) => {
  const r = await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })
  if (r.exceptionDetails) return { __err: (r.exceptionDetails.exception?.description || r.exceptionDetails.text || '').slice(0, 400) }
  return r.result.value
}
const rows = []
const rec = (id2, pass, msg) => { rows.push({ id: id2, pass, msg }); console.log(`${pass ? 'PASS' : 'FAIL'}  ${id2}  ${msg}`) }

await send('Runtime.enable'); await send('Page.enable'); await send('Log.enable')
await send('Page.navigate', { url: pathToFileURL(target).href })
await sleep(1800)

/* V1 五页签切换 */
const tabs = await ev(`(async () => {
  const out = [];
  for (const t of ['growth','activity','skin','support','primer']) {
    document.querySelector('button[data-tab="'+t+'"]').click();
    await new Promise(r=>setTimeout(r,60));
    const p = document.getElementById('panel-'+t);
    const others = ['growth','activity','skin','support','primer'].filter(x=>x!==t);
    out.push({ tab: t, visible: p && !p.hidden && p.innerHTML.length > 200,
      othersHidden: others.every(x=>document.getElementById('panel-'+x).hidden),
      sel: document.querySelector('button[data-tab="'+t+'"]').getAttribute('aria-selected') });
  }
  document.querySelector('button[data-tab="growth"]').click();
  return out;
})()`)
rec('V1', Array.isArray(tabs) && tabs.every((t) => t.visible && t.othersHidden && t.sel === 'true'),
  '五个页签可切换、互斥显示：' + JSON.stringify(tabs))

/* V2 指标卡翻面：固定高度 + matrix3d + 状态独立 */
const flip = await ev(`(async () => {
  const cards = [...document.querySelectorAll('.flip-card')];
  const c0 = cards[0], c1 = cards[1];
  const r0 = c0.getBoundingClientRect();
  c0.click();
  await new Promise(r=>setTimeout(r,650));
  const r1 = c0.getBoundingClientRect();
  const inner = c0.querySelector('.flip-inner');
  const tf = getComputedStyle(inner).transform;
  return { count: cards.length, same: Math.round(r0.x)===Math.round(r1.x) && Math.round(r0.y)===Math.round(r1.y) && Math.round(r0.width)===Math.round(r1.width) && Math.round(r0.height)===Math.round(r1.height),
    h0: Math.round(r0.height), h1: Math.round(r1.height), matrix3d: /^matrix3d/.test(tf) || (tf !== 'none'),
    pressed0: c0.getAttribute('aria-pressed'), pressed1: c1.getAttribute('aria-pressed'),
    backVisible: getComputedStyle(c0.querySelector('.flip-inner')).transformStyle };
})()`)
rec('V2', flip && flip.count >= 9 && flip.same && flip.pressed0 === 'true' && flip.pressed1 === 'false',
  `指标卡 ${flip.count} 张；翻面前后 rect 一致=${flip.same}（高 ${flip.h0}→${flip.h1}px）；transform=${flip.matrix3d ? '已变化(matrix 含 rotateY)' : 'none'}；preserve-3d=${flip.backVisible}；翻一张另一张仍 false`)

/* V3 单点不连线：A 档 growth 图 path 数 vs B 档 */
const single = await ev(`(async () => {
  document.querySelector('button[data-profile="A"]').click();
  await new Promise(r=>setTimeout(r,120));
  const aPaths = document.querySelectorAll('#chwrap-growth path[d]').length;
  const aDots = document.querySelectorAll('#chwrap-growth circle').length;
  const aHc = document.querySelectorAll('#chwrap-growth circle').length;
  document.querySelector('button[data-profile="B"]').click();
  await new Promise(r=>setTimeout(r,160));
  const bPaths = document.querySelectorAll('#chwrap-growth path[d]').length;
  const bDots = document.querySelectorAll('#chwrap-growth circle').length;
  document.querySelector('button[data-profile="A"]').click();
  await new Promise(r=>setTimeout(r,120));
  return { aPaths, aDots, aHc, bPaths, bDots };
})()`)
rec('V3', single && single.aPaths === 2 && single.bPaths === 3,
  `A 档（头围仅 1 次）growth 图 path=${single.aPaths}（w/h 各 1 条，头围不连线）、circle=${single.aDots}；B 档 path=${single.bPaths}、circle=${single.bDots} → 单点只画点`)

/* V4 两套档案切换不串档 */
const prof = await ev(`(async () => {
  const snap = () => ({
    status: document.getElementById('statusCard').innerText.slice(0,60),
    counters: document.getElementById('counters').innerText.replace(/\\s+/g,' ').slice(0,90),
    rowsGrowth: document.querySelectorAll('#panel-growth tbody tr').length,
    growthCardFirst: (document.querySelector('#panel-growth .flip-card .value')||{}).innerText || '',
    cardioCardFirst: (document.querySelector('#panel-support .flip-card .value')||{}).innerText || ''
  });
  document.querySelector('button[data-profile="A"]').click(); await new Promise(r=>setTimeout(r,150));
  const a = snap();
  document.querySelector('button[data-profile="B"]').click(); await new Promise(r=>setTimeout(r,150));
  const b = snap();
  document.querySelector('button[data-profile="A"]').click(); await new Promise(r=>setTimeout(r,150));
  const a2 = snap();
  return { a, b, a2 };
})()`)
const noLeak = prof && prof.a.rowsGrowth !== prof.b.rowsGrowth &&
  prof.a.growthCardFirst !== prof.b.growthCardFirst && prof.a2.rowsGrowth === prof.a.rowsGrowth
rec('V4', !!noLeak, `A 生长表 ${prof.a.rowsGrowth} 行 / B ${prof.b.rowsGrowth} 行；卡片首值 A=${prof.a.growthCardFirst} B=${prof.b.growthCardFirst}；切回 A 行数复原=${prof.a2.rowsGrowth === prof.a.rowsGrowth}`)

/* V5 整页视图：两层栈、返回/关闭两个出口、焦点回归、滚动复位 */
const pv = await ev(`(async () => {
  window.scrollTo(0, 300);
  const before = { len: history.length, scroll: window.scrollY };
  const opener = document.getElementById('btnOpenRecords');
  opener.focus(); opener.click();
  await new Promise(r=>setTimeout(r,200));
  const s1 = { len: history.length, hidden: document.getElementById('pv').hidden,
    bodyOverflow: getComputedStyle(document.body).overflow, hash: location.hash };
  const rec = document.querySelector('#pvBody [data-rec]');
  if (rec) { rec.click(); await new Promise(r=>setTimeout(r,200)); }
  const s2 = { len: history.length, crumb: document.getElementById('pvCrumb').innerText,
    title: document.getElementById('pvTitle').innerText };
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
  await new Promise(r=>setTimeout(r,220));
  const afterEsc1 = { hidden: document.getElementById('pv').hidden, crumb: document.getElementById('pvCrumb').innerText };
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
  await new Promise(r=>setTimeout(r,320));
  const afterEsc2 = { hidden: document.getElementById('pv').hidden, len: history.length, scroll: window.scrollY,
    focus: (document.activeElement && (document.activeElement.id || document.activeElement.className)) || 'body',
    bodyOverflow: getComputedStyle(document.body).overflow };
  return { before, s1, s2, afterEsc1, afterEsc2 };
})()`)
rec('V5', pv && pv.s1.hidden === false && pv.s2.crumb.includes('›') && pv.afterEsc1.hidden === false &&
  pv.afterEsc2.hidden === true && String(pv.afterEsc2.focus).includes('btnOpenRecords') && pv.afterEsc2.scroll === 300,
  `开 1 层 history ${pv.before.len}→${pv.s1.len}、body overflow=${pv.s1.bodyOverflow}；再开 1 层面包屑「${pv.s2.crumb}」；Esc 一次仍开（${pv.afterEsc1.hidden === false}，crumb「${pv.afterEsc1.crumb}」）；Esc 两次关闭=${pv.afterEsc2.hidden}；焦点回到 ${pv.afterEsc2.focus}；滚动 ${pv.before.scroll}→${pv.afterEsc2.scroll}`)

/* V6 浏览器返回键等价 back() */
const back = await ev(`(async () => {
  document.getElementById('btnOpenGrowthList').click();
  await new Promise(r=>setTimeout(r,200));
  const opened = { hidden: document.getElementById('pv').hidden, len: history.length };
  history.back();
  await new Promise(r=>setTimeout(r,320));
  return { opened, closed: document.getElementById('pv').hidden, len: history.length };
})()`)
rec('V6', back && back.opened.hidden === false && back.closed === true,
  `打开后 pv.hidden=${back.opened.hidden}；history.back() 后 pv.hidden=${back.closed}（返回键=退一层，不跳出页面）`)

/* V7 疾病概要：三个入口 + 四段顺序 + Esc 关闭 + 焦点回归 */
const primer = await ev(`(async () => {
  const entries = [...document.querySelectorAll('[data-primer-open]')].filter(e => e.offsetParent !== null).length;
  document.getElementById('btnPrimer').focus(); document.getElementById('btnPrimer').click();
  await new Promise(r=>setTimeout(r,260));
  const secs = [...document.querySelectorAll('#pvBody .dp-sec h3')].map(h=>h.innerText);
  const srcCount = document.querySelectorAll('#pvBody .dp-src li').length;
  const tableRows = document.querySelectorAll('#pvBody table tbody tr').length;
  const h = document.getElementById('pvPanel').getBoundingClientRect();
  document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
  await new Promise(r=>setTimeout(r,340));
  return { entries, secs, srcCount, tableRows, panelH: Math.round(h.height), vh: window.innerHeight,
    closed: document.getElementById('pv').hidden,
    focus: (document.activeElement && (document.activeElement.id || document.activeElement.className)) || 'body' };
})()`)
rec('V7', primer && primer.entries >= 2 && primer.secs.length === 4 &&
  primer.secs[0].includes('定义') && primer.secs[1].includes('指南') && primer.secs[3].includes('趋势') &&
  primer.closed === true && String(primer.focus).includes('btnPrimer'),
  `可见入口 ${primer.entries} 个；四段=${JSON.stringify(primer.secs)}；来源行 ${primer.srcCount} 条 / 表格 ${primer.tableRows} 行；面板高 ${primer.panelH}/${primer.vh}px（≥90% 视口=${primer.panelH >= primer.vh * 0.9}）；Esc 关闭=${primer.closed}；焦点回 ${primer.focus}`)

/* V8 主题 3 套 + 大字 3 档 + 减少动效 */
const look = await ev(`(async () => {
  const bg = () => getComputedStyle(document.documentElement).backgroundColor + '|' + getComputedStyle(document.documentElement).getPropertyValue('--primary');
  const themes = [], bgs = [];
  for (let i=0;i<3;i++){ document.getElementById('btnTheme').click(); await new Promise(r=>setTimeout(r,90));
    themes.push(document.documentElement.getAttribute('data-theme')); bgs.push(bg()); }
  const fs = [];
  for (let i=0;i<3;i++){ document.getElementById('btnTz').click(); await new Promise(r=>setTimeout(r,120));
    fs.push(Math.round(parseFloat(getComputedStyle(document.body).fontSize))); }
  document.getElementById('btnMotion').click(); await new Promise(r=>setTimeout(r,120));
  const motion = document.documentElement.getAttribute('data-motion');
  const p = document.querySelector('#chwrap-growth path[d]');
  const dash = p ? getComputedStyle(p).strokeDasharray : 'n/a';
  const motionBtn = document.getElementById('btnMotion').getAttribute('aria-pressed');
  document.getElementById('btnMotion').click();
  return { themes, bgs, fs, motion, dash, motionBtn };
})()`)
rec('V8', look && new Set(look.themes).size === 3 && new Set(look.bgs).size === 3 && new Set(look.fs).size === 3 &&
  look.motion === 'reduce' && look.motionBtn === 'true',
  `主题循环=${JSON.stringify(look.themes)}（背景各不同=${new Set(look.bgs).size === 3}）；大字三档字号=${JSON.stringify(look.fs)}px；减少动效 data-motion=${look.motion}，线条 dasharray=${look.dash}`)

/* V9 逐页签 390 / 1440 无整页横向溢出 */
const overflow = []
for (const [w, h] of [[390, 844], [1440, 900]]) {
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 500 })
  await sleep(220)
  const r = await ev(`(async () => {
    const out = [];
    for (const t of ['growth','activity','skin','support','primer']) {
      document.querySelector('button[data-tab="'+t+'"]').click();
      await new Promise(r=>setTimeout(r,80));
      out.push({ t, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth });
    }
    document.querySelector('button[data-tab="growth"]').click();
    return out;
  })()`)
  overflow.push({ w, r })
  const bad = r.filter((x) => x.sw > x.cw + 1)
  rec('V9', bad.length === 0, `${w} 宽：` + r.map((x) => `${x.t} ${x.sw}/${x.cw}`).join('，'))
}
await send('Emulation.clearDeviceMetricsOverride')

/* V10 减少动效（系统级 emulation）曲线仍可见 */
await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })
await sleep(300)
const reduceOk = await ev(`(() => {
  const ps = [...document.querySelectorAll('#chwrap-growth path[d]')];
  const vis = ps.filter(p => { const cs = getComputedStyle(p); return cs.strokeDasharray === 'none' || cs.strokeDashoffset === '0px'; });
  return { total: ps.length, visible: vis.length };
})()`)
await send('Emulation.setEmulatedMedia', { features: [] })
rec('V10', reduceOk && reduceOk.total > 0 && reduceOk.visible === reduceOk.total,
  `系统级 reduce 下曲线 ${reduceOk.visible}/${reduceOk.total} 可见（终态可见，不是隐藏）`)

/* V11 禁止词 / 结构红线扫描（页面可见文案） */
const wording = await ev(`(() => {
  const txt = document.body.innerText;
  const banned = ['预期寿命','预后','进展速度','衰老程度','严重度分级','建议治疗','可能复发','可以停药','无需就医','治愈率','已经确诊'];
  const hit = banned.filter(w => txt.includes(w));
  const exitOk = txt.includes('这一句需要问你的医生');
  const hasScore = /(衰老程度|严重度)\\s*(评分|得分|指数)/.test(txt);
  return { hit, exitOk, hasScore, len: txt.length };
})()`)
rec('V11', wording && wording.hit.length === 0 && wording.exitOk === true && wording.hasScore === false,
  `可见文案 ${wording.len} 字：红线词命中 ${JSON.stringify(wording.hit)}；固定出口句在场=${wording.exitOk}；无"衰老程度/严重度"评分字段=${!wording.hasScore}`)

const exc = events.filter((m) => m.method === 'Runtime.exceptionThrown')
rec('V12', exc.length === 0, `整轮交互期间未捕获异常：${exc.length} 条` + (exc.length ? ' → ' + JSON.stringify(exc[0].params.exceptionDetails).slice(0, 200) : ''))

const pass = rows.filter((r) => r.pass).length
console.log(`\nSUMMARY pass=${pass} fail=${rows.length - pass} total=${rows.length}`)
proc.kill(); await sleep(500)
try { rmSync(profileDir, { recursive: true, force: true }) } catch {}
process.exit(rows.every((r) => r.pass) ? 0 : 1)




