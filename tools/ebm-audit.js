/* EBM 自動稽核:逐條檢查遊戲裡「會計分的臨床規則」有沒有可追溯、讀過原文、等級夠、不過期的出處。
   執行:node tools/ebm-audit.js            → 產生 docs/EBM-AUDIT.md,有「錯誤」時結束碼為 1(可擋下發布)
        node tools/ebm-audit.js --check    → 只檢查、不寫檔
   這支程式檢查的是「出處的可追溯性與品質」,不是臨床內容本身對不對;後者仍需要醫師覆核。 */
require('../data/catalog.js'); require('../data/cases-a.js'); require('../data/cases-b.js'); require('../data/cases-c.js'); require('../data/cases-e.js'); require('../data/cases-f.js'); require('../data/cases-g.js'); require('../data/cases-d.js');
const OC = globalThis.OC; const fs = require('fs'), path = require('path');

/* 每份出處的類型。等級:A 分級指引或系統性回顧;B 共識聲明、臨床政策、主管機關文件;C 參考書條目、敘述性回顧、單一研究、教學病例 */
const TYPE = {
  R1: 'regulatory', R2: 'guideline', R3: 'guideline', R4: 'guideline', R5: 'guideline', R6: 'sr', R7: 'guideline', R8: 'guideline', R9: 'guideline', R10: 'consensus',
  R11: 'guideline', R12: 'guideline', R13: 'guideline', R14: 'guideline', R15: 'guideline', R16: 'guideline', R17: 'guideline', R18: 'textbook', R19: 'guideline', R20: 'consensus',
  R21: 'guideline', R22: 'review', R23: 'regulatory', R24: 'study', R25: 'guideline', R26: 'consensus', R27: 'regulatory', R28: 'consensus', R29: 'teaching', R30: 'reference',
  R31: 'consensus', R32: 'guideline', R33: 'guideline', R34: 'guideline', R35: 'consensus', R36: 'guideline', R37: 'reference', R38: 'reference', R39: 'consensus', R40: 'regulatory',
  R41: 'guideline', R42: 'guideline', R43: 'reference', R44: 'reference', R45: 'reference', R46: 'reference', R47: 'guideline', R48: 'study', R49: 'study', R50: 'regulatory', R51: 'review', R52: 'regulatory', R53: 'guideline', R54: 'guideline', R55: 'consensus', R56: 'review', R57: 'review', R58: 'regulatory', R59: 'regulatory', R60: 'consensus', R61: 'regulatory', R62: 'consensus', R65: 'consensus', R66: 'regulatory', R67: 'teaching', R68: 'regulatory', R69: 'teaching', R70: 'regulatory', R71: 'teaching', R72: 'teaching', R73: 'teaching', R74: 'teaching', R75: 'teaching', R76: 'guideline', R77: 'consensus', R78: 'consensus', R79: 'guideline', R80: 'guideline', R81: 'guideline', R82: 'consensus', R83: 'guideline', R84: 'guideline', R85: 'review', R86: 'guideline', R87: 'reference', R88: 'review', R89: 'guideline', R90: 'review', R63: 'regulatory', R64: 'teaching'
};
const TIER = { guideline: 'A', sr: 'A', consensus: 'B', regulatory: 'B', review: 'C', reference: 'C', textbook: 'C', study: 'C', teaching: 'C' };
const TNAME = { guideline: '分級指引', sr: '系統性回顧', consensus: '共識/臨床政策', regulatory: '主管機關文件', review: '敘述性回顧', reference: '參考書條目', textbook: '教科書', study: '單一研究', teaching: '教學病例' };
const NOW = new Date().getFullYear(); const OLD = 5;   // 超過 5 年提醒確認有沒有新版
const yearOf = (k) => { const ys = (OC.REFS[k][1] + ' ' + OC.REFS[k][0]).match(/(?:19|20)\d\d/g) || []; return ys.length ? Math.max.apply(null, ys.map(Number).filter((y) => y <= NOW + 1)) : null; };
const readTxt = (k) => (OC.REFREAD[k] || [''])[0];
const unread = (k) => /^未讀到/.test(readTxt(k));
const partial = (k) => /摘要|只讀|沒有讀|未讀|沒有細讀|前半|第三方|徵求意見稿|重點整理/.test(readTxt(k)) && !unread(k);

TYPE.R91 = 'textbook';
const errors = [], warns = [], rows = []; const used = {};
const E = (id, r, msg) => errors.push({ id, l: r ? r.l[0] : '', msg }); const W = (code, id, r, msg) => warns.push({ code, id, l: r ? r.l[0] : '', msg });
const usedIn = (id) => OC.stages.filter((s) => (s.beds || []).concat(...(s.variants || [])).some((b) => b.c === id)).map((s) => s.id);

for (const id in OC.cases) {
  const R = OC.cases[id].rules; const stat = { id, n: 0, scored: 0, A: 0, B: 0, C: 0, ok: 0, part: 0, pend: 0, err: 0, warn: 0 };
  for (const g of ['tx', 're', 'crit']) for (const r of R[g] || []) {
    if (!r.src && r.w && r.w.keys != null) { stat.mech = (stat.mech || 0) + 1; continue; }   /* 「辨識至少 N 項關鍵發現」是遊戲機制,不是臨床主張,不需要出處 */
    stat.n++; const scored = r.st !== 'pending'; if (!scored) { stat.pend++; continue; } stat.scored++;
    const e0 = errors.length, w0 = warns.length; const k = r.src;
    if (!k || !OC.REFS[k]) { E(id, r, '計分規則沒有出處,或出處代號不存在(' + k + ')'); stat.err++; continue; }
    if (r.src2) { if (!OC.REFS[r.src2] || !OC.REFREAD[r.src2]) E(id, r, '第二出處代號不存在或沒有記錄讀到的範圍(' + r.src2 + ')'); else used[r.src2] = (used[r.src2] || 0) + 1; }
    used[k] = (used[k] || 0) + 1; const ty = TYPE[k], tier = TIER[ty]; const ev = r.ev || 'ok';
    if (!ty) E(id, r, k + ' 沒有登記出處類型(tools/ebm-audit.js 的 TYPE)');
    if (!OC.REFREAD[k]) E(id, r, k + ' 沒有記錄讀到的範圍');
    if (unread(k)) E(id, r, '計分規則引用的 ' + k + ' 沒有讀到原文');
    if (ev === 'none' || ev === 'nv') E(id, r, '查證結果是「' + (ev === 'none' ? '出處待補' : '未能查證') + '」卻仍計分');
    if (ev === 'part' && !r.evn) E(id, r, '標為部分相符但沒有寫差在哪裡');
    if (tier) stat[tier]++;
    if (ev === 'ok' || ev === 'low') stat.ok++; else if (ev === 'part') stat.part++;
    if (g === 'crit' && (tier === 'C' || ev === 'part')) W('C1', id, r, '重大安全錯誤的依據偏弱:' + k + '(' + TNAME[ty] + (ev === 'part' ? ',部分相符' : '') + ')');
    else if (tier === 'C') W('C2', id, r, '只有 C 級出處:' + k + '(' + TNAME[ty] + ')');
    if (ev === 'part' && g !== 'crit') W('P1', id, r, '與原文只有部分相符:' + (r.evn ? r.evn[0] : ''));
    const y = yearOf(k); if (y && NOW - y > OLD) W('Y1', id, r, k + ' 是 ' + y + ' 年的版本,超過 ' + OLD + ' 年,請確認有沒有新版');
    if (partial(k)) W('R1', id, r, k + ' 只讀到部分原文:' + readTxt(k));
    stat.err += errors.length - e0; stat.warn += warns.length - w0;
    rows.push({ id, g, l: r.l[0], src: k, ty, tier, ev, y, crit: g === 'crit' });
  }
  rows.caseStat = (rows.caseStat || []).concat(stat);
}
/* 劑量備註 */
let doseN = 0; for (const id in OC.ORD) { const o = OC.ORD[id]; if (!o.dose) continue; doseN++; if (!o.dsrc || !OC.REFS[o.dsrc]) errors.push({ id: 'ORD.' + id, l: o.n[0], msg: '劑量備註沒有出處' }); else { used[o.dsrc] = (used[o.dsrc] || 0) + 1; if (unread(o.dsrc)) warns.push({ code: 'D1', id: 'ORD.' + id, l: o.n[0], msg: '劑量備註引用的 ' + o.dsrc + ' 沒有讀到原文(劑量備註不計分)' }); else if (TIER[TYPE[o.dsrc]] === 'C') warns.push({ code: 'D2', id: 'ORD.' + id, l: o.n[0], msg: '劑量備註只有 C 級出處:' + o.dsrc + '(' + TNAME[TYPE[o.dsrc]] + ')' }); } }

const scored = rows.length; const cnt = (f) => rows.filter(f).length; const pct = (n) => (scored ? Math.round(n * 1000 / scored) / 10 : 0);
const A = cnt((r) => r.tier === 'A'), B = cnt((r) => r.tier === 'B'), C = cnt((r) => r.tier === 'C');
const strong = cnt((r) => r.tier !== 'C' && (r.ev === 'ok' || r.ev === 'low') && !(r.y && NOW - r.y > OLD));
const byCode = (c) => warns.filter((w) => w.code === c);
const L = [];
L.push('# EBM 自動稽核報告', '', '> 由 `node tools/ebm-audit.js` 產生。每次推送到 GitHub 時會自動重跑(`.github/workflows/check.yml`),有「錯誤」就會標示失敗。', '',
  '## 這份報告檢查什麼、不檢查什麼', '',
  '- **檢查**:每一條會計分的臨床規則,是否有出處、出處是否真的讀過原文、查證結果是否允許計分、出處屬於哪一級、是否超過 ' + OLD + ' 年、重大安全錯誤的依據是否夠強。',
  '- **不檢查**:規則的臨床內容本身對不對、是否適用於台灣或本院、病例的數值是否合理。這些無法由程式判斷,**仍需要醫師覆核**;目前沒有任何一條經過醫師覆核。',
  '- 出處等級:**A** 分級指引或系統性回顧;**B** 共識聲明、臨床政策、主管機關文件;**C** 參考書條目、敘述性回顧、單一研究、教學病例。等級是依出處的類型歸類,不是原文對該建議的證據等級。', '',
  '## 總結', '',
  `- 病例 ${Object.keys(OC.cases).length} 個、規則 ${rows.caseStat.reduce((a, s) => a + s.n, 0)} 條,其中**計分 ${scored} 條**、待審不計分 ${rows.caseStat.reduce((a, s) => a + s.pend, 0)} 條。`,
  `- **錯誤 ${errors.length} 項**(必須修正)・提醒 ${warns.length} 項(需要人判斷)。`,
  `- 計分規則的出處等級:A ${A} 條(${pct(A)}%)・B ${B} 條(${pct(B)}%)・C ${C} 條(${pct(C)}%)。`,
  `- 查證結果:原文有寫 ${cnt((r) => r.ev === 'ok' || r.ev === 'low')} 條(${pct(cnt((r) => r.ev === 'ok' || r.ev === 'low'))}%)・部分相符 ${cnt((r) => r.ev === 'part')} 條(${pct(cnt((r) => r.ev === 'part'))}%)。`,
  `- 同時符合「A 或 B 級出處、原文有寫、${OLD} 年內」的計分規則:**${strong} 條(${pct(strong)}%)**。`,
  `- 重大安全錯誤 ${cnt((r) => r.crit)} 條,其中依據偏弱 ${byCode('C1').length} 條。劑量備註 ${doseN} 則(一律不計分)。`, '');
L.push('## 錯誤(必須修正)', ''); if (!errors.length) L.push('沒有。', ''); else { L.push('| 病例 | 規則 | 問題 |', '|---|---|---|'); errors.forEach((e) => L.push(`| ${e.id} | ${e.l} | ${e.msg} |`)); L.push(''); }
const sec = (code, title, note) => { const xs = byCode(code); L.push(`## ${title}(${xs.length})`, '', note, ''); if (!xs.length) { L.push('沒有。', ''); return; } L.push('| 病例 | 規則 | 說明 |', '|---|---|---|'); xs.forEach((w) => L.push(`| ${w.id} | ${w.l} | ${String(w.msg).replace(/\|/g, '/')} |`)); L.push(''); };
sec('C1', '提醒一:重大安全錯誤的依據偏弱', '重大安全錯誤會讓安全分數歸零、整床不過,依據應該最強。下列各條的出處是 C 級,或與原文只有部分相符,建議優先由醫師確認或補上更高等級的出處。');
sec('C2', '提醒二:只有 C 級出處的計分規則', '出處是參考書條目、敘述性回顧、單一研究或教學病例。內容可能正確,但不是分級指引。');
sec('P1', '提醒三:與原文只有部分相符的計分規則', '方向相符,但措辭、門檻或適用對象與原文不同;差異寫在說明欄。');
sec('Y1', `提醒四:出處超過 ${OLD} 年`, '請確認是否已有新版;有新版時應對照並更新。');
sec('R1', '提醒五:出處只讀到部分原文', '「沒找到」不如「有找到」可靠;必要時補讀全文。');
{ const xs = warns.filter((w) => w.code === 'D1' || w.code === 'D2'); L.push(`## 提醒六:劑量備註的出處(${xs.length})`, '', '劑量備註只是提示文字,不計分;仍列出依據偏弱的項目。', ''); if (!xs.length) L.push('沒有。', ''); else { L.push('| 醫囑 | 說明 |', '|---|---|'); xs.forEach((w) => L.push(`| ${w.l} | ${w.msg} |`)); L.push(''); } }
L.push('## 各病例一覽', '', '| 病例 | 用在 | 計分規則 | A | B | C | 原文有寫 | 部分相符 | 待審 | 錯誤 | 提醒 |', '|---|---|---|---|---|---|---|---|---|---|---|');
for (const s of rows.caseStat) L.push(`| ${s.id} | ${usedIn(s.id).some((x) => /^test/.test(x)) ? '測驗' : ''}${usedIn(s.id).some((x) => !/^test|^demo|^quick/.test(x)) ? ' 關卡' : ''} | ${s.scored} | ${s.A} | ${s.B} | ${s.C} | ${s.ok} | ${s.part} | ${s.pend} | ${s.err} | ${s.warn} |`);
L.push('', '## 各出處一覽', '', '| 代號 | 類型 | 等級 | 年份 | 被引用次數 | 讀到的範圍 |', '|---|---|---|---|---|---|');
for (const k in OC.REFS) L.push(`| ${k} | ${TNAME[TYPE[k]] || '未登記'} | ${TIER[TYPE[k]] || '—'} | ${yearOf(k) || '—'} | ${used[k] || 0} | ${readTxt(k) || '—'} |`);
const unusedRefs = Object.keys(OC.REFS).filter((k) => !used[k]); if (unusedRefs.length) L.push('', '沒有被任何計分規則或劑量備註引用的出處:' + unusedRefs.join('、') + '。');
for (const k in OC.REFS) if (!TYPE[k]) errors.push({ id: k, l: '', msg: '出處沒有登記類型' });

const out = L.join('\n') + '\n';
if (!process.argv.includes('--check')) fs.writeFileSync(path.join(__dirname, '..', 'docs', 'EBM-AUDIT.md'), out);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out.split('## 各病例一覽')[0]);
console.log(`EBM 稽核:計分規則 ${scored} 條|錯誤 ${errors.length}|提醒 ${warns.length}(重大錯誤依據偏弱 ${byCode('C1').length}、C 級 ${byCode('C2').length}、部分相符 ${byCode('P1').length}、超過 ${OLD} 年 ${byCode('Y1').length}、只讀部分 ${byCode('R1').length})|A ${pct(A)}% B ${pct(B)}% C ${pct(C)}%`);
errors.forEach((e) => console.log('  ✗ ' + e.id + '｜' + e.l + '｜' + e.msg));
process.exit(errors.length ? 1 : 0);
