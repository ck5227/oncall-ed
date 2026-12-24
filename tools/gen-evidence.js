/* 由病例資料自動產生 docs/CLINICAL-EVIDENCE.md,確保文件與遊戲內規則一致。執行:node tools/gen-evidence.js */
require('../data/catalog.js'); require('../data/cases-a.js'); require('../data/cases-b.js'); require('../data/cases-c.js'); require('../data/cases-e.js'); require('../data/cases-f.js'); require('../data/cases-g.js'); require('../data/cases-d.js');
const OC = globalThis.OC; const fs = require('fs'), path = require('path');
const L = [];
const st = (x) => (x.st === 'pending' ? '待審・不計入門檻' : '計入門檻・未經醫師覆核');
const EV = { ok: '原文有寫', low: '原文有寫(來源為教學或共識文件)', part: '部分相符', none: '出處待補', nv: '未能查證' };
const ev = (x) => (x.src ? EV[x.ev || 'ok'] + (x.evn ? ':' + x.evn[0] : '') + (x.evx ? ' ' + x.evx[0] : '') : '—');
L.push('# 臨床依據與逐案覆核清單', '',
  '> 本檔由 `node tools/gen-evidence.js` 從 `data/` 自動產生,內容與遊戲內實際使用的規則一致。', '',
  '## 請先讀這一段', '',
  '- 所有病例皆為**虛構**。',
  '- 下列來源原本是依模型既有知識整理;**2026-11-28 已逐條上網對照原文**(由 AI 代理讀取公開頁面),結果列在每條規則的「查證」欄。**仍然沒有任何一條經過急診醫師覆核**,請把整份清單視為「待覆核的草稿」。',
  '- 「查證」欄的意思:**原文有寫**=在該來源讀到;**部分相符**=方向相符,但措辭、門檻或適用對象不同;**出處待補**=該來源沒有這一條(屬臨床常規或遊戲設定);**未能查證**=全文需付費。標記只做揭露,目前不改變計分。',
  '- 查證的限制:部分來源只讀到摘要或摘要版(見下表「讀到的範圍」);有幾份是透過會自動摘要的擷取工具讀的,「沒找到」不如「有找到」可靠;R21 已有 2026 新版,尚未對照。原始查證紀錄在 `docs/_verify-A.md`、`_verify-B.md`、`_verify-C.md`。',
  '- 「計入門檻」的規則只到**行動層級**(例如「給予 aspirin」「10 分鐘內完成心電圖」),對應具名指引的建議。',
  '- 凡涉及**數值劑量、數值目標、禁忌判定細節、院內流程時間**者,一律標為「待審」:遊戲會顯示,但不影響通關與升階。',
  '- 若覆核者認為某條「計入門檻」的規則無法驗證,在教師模式或 `data/` 中把該條加上 `st: "pending"` 即可立刻排除。', '',
  '## 參考來源與版本', '', '| 代號 | 版本 | 來源 | 讀到的範圍 |', '|---|---|---|---|');
for (const k in OC.REFS) L.push(`| ${k} | ${OC.REFS[k][1]} | ${OC.REFS[k][0]} | ${(OC.REFREAD[k] || ['—'])[0]} |`);
{ const n = { ok: 0, low: 0, part: 0, none: 0, nv: 0 }; for (const id in OC.cases) for (const g of ['tx', 're', 'crit']) for (const x of OC.cases[id].rules[g] || []) if (x.src) n[x.ev || 'ok']++; L.push('', `查證統計(共 ${n.ok + n.low + n.part + n.none + n.nv} 條):原文有寫 ${n.ok}、原文有寫但來源等級較低 ${n.low}、部分相符 ${n.part}、出處待補 ${n.none}、未能查證 ${n.nv}、與原文相反 0。`); }
L.push('', '## 檢傷與再評估間隔(R1)', '', '| 級數 | 名稱 | 候診再評估間隔 |', '|---|---|---|');
for (const k in OC.TTAS) L.push(`| ${k} | ${OC.TTAS[k][0][0]} | ${OC.TTAS[k][1] === 0 ? '立即' : OC.TTAS[k][1] + ' 分鐘'} |`);
L.push('', '## 藥物劑量備註(全部待審,不計入任何門檻)', '', '遊戲內以「℞」標示,僅作為提示文字。', '', '| 醫囑 | 劑量/禁忌備註 | 來源 | 狀態 |', '|---|---|---|---|');
for (const id in OC.ORD) { const o = OC.ORD[id]; if (o.dose) L.push(`| ${o.n[0]} | ${o.dose[0]} | ${o.dsrc} | 待審 |`); }
L.push('', '## 逐案規則', '');
const stageOf = (id) => { for (const s of OC.stages) for (const v of s.variants || [s.beds]) if (v.some((b) => b.c === id)) return s.n[0] + (s.variants ? '(變體 ' + 'AB'[s.variants.indexOf(v)] + ')' : ''); return ''; };
for (const id in OC.cases) {
  const c = OC.cases[id], R = c.rules;
  L.push(`### ${id}｜${c.age} 歲${c.sex === 'M' ? '男' : '女'}・${c.cc[0]}`, '', `- 使用關卡:${stageOf(id)}`,
    `- 核心診斷:${R.dx.core.map((d) => OC.DX[d][0]).join('、')}` + ((R.dx.syn || []).length ? `;證據不足時可接受:${R.dx.syn.map((d) => OC.DX[d][0]).join('、')}` : ''),
    (R.dx.must || []).length ? `- 不能漏掉的危險鑑別:${R.dx.must.map((d) => OC.DX[d][0]).join('、')}` : '- 不能漏掉的危險鑑別:(本案未設)',
    `- 可接受動向:${(R.dispo || []).map((x) => x.ok.map((k) => OC.DISPO[k].n[0]).join('/')).join(';條件不符時 ') || '(Clerk 模式不評動向)'}`, '',
    '| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |', '|---|---|---|---|---|---|');
  for (const x of R.tx || []) L.push(`| ② 治療 | ${x.l[0]} | ${x.why ? x.why[0] : ''} | ${x.src || '—'} | ${st(x)} | ${ev(x)} |`);
  for (const x of R.re || []) L.push(`| ③ 再評估 | ${x.l[0]} | ${x.why ? x.why[0] : ''} | ${x.src || '—'} | ${st(x)} | ${ev(x)} |`);
  for (const x of R.crit || []) L.push(`| ④ 重大錯誤 | ${x.l[0]} | 最早可修正:${x.fix[0]}${x.src2n ? ';教科書(' + x.src2 + ')' + x.src2n[0] : ''} | ${x.src || '—'}${x.src2 ? '、' + x.src2 : ''} | ${st(x)} | ${ev(x)} |`);
  const doses = new Set(); JSON.stringify(R).replace(/"([a-z_0-9]+)"/g, (m, k) => { if (OC.ORD[k] && OC.ORD[k].dose) doses.add(k); return m; });
  if (doses.size) L.push('', '本案規則涉及、需覆核劑量的藥物:' + [...doses].map((k) => `${OC.ORD[k].n[0]}(${OC.ORD[k].dose[0]};${OC.ORD[k].dsrc})`).join(';'));
  const timed = (R.tx || []).concat(R.re || []).filter((x) => /分鐘|小時/.test(x.l[0]));
  if (timed.length) L.push('', '本案的時間窗規則:' + timed.map((x) => `「${x.l[0]}」(${x.src},${st(x)})`).join(';'));
  L.push('');
}
fs.writeFileSync(path.join(__dirname, '..', 'docs', 'CLINICAL-EVIDENCE.md'), L.join('\n'), 'utf8');
console.log('written', L.length, 'lines');
