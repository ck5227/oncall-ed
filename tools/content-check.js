/* 內容一致性自動檢查:找出中英文不同步、引用不存在的出處、待審規則沒寫理由等「寫錯」型問題。
   執行:node tools/content-check.js       → 有錯誤時結束碼為 1
   檢查的是文字資料本身,不判斷臨床內容對不對。 */
require('../data/catalog.js'); require('../data/cases-a.js'); require('../data/cases-b.js'); require('../data/cases-c.js'); require('../data/cases-e.js'); require('../data/cases-f.js'); require('../data/cases-g.js'); require('../data/cases-d.js');
const OC = globalThis.OC;
const errors = [], warns = [];
const CJK = /[㐀-鿿豈-﫿]/;
/* 數字比對:把全形與上下標統一後抽出數字;中文的「三」「兩」等不算,所以只比「中文有、英文沒有」或反之的阿拉伯數字 */
const norm = (t) => String(t).replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080)).replace(/[⁰-⁹]/g, '').replace(/[０-９]/g, (c) => String(c.charCodeAt(0) - 0xff10)).replace(/(\d),(\d{3})(?!\d)/g, '$1$2');
const nums = (t) => (norm(String(t).replace(/(SpO|pCO|HCO|CO|O)[₂₃]/g, '')).match(/\d+(?:\.\d+)?/g) || []).map(Number).filter((n) => !(n >= 1 && n <= 12 && false));
const bag = (a) => a.reduce((m, n) => ((m[n] = (m[n] || 0) + 1), m), {});
/* 英文常把小數字寫成單字;這些不算不一致 */
const WORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, hundred: 100, quarter: 25, half: 50, twice: 2, double: 2, first: 1, second: 2, third: 3, fourth: 4, fifth: 5 };
const enNums = (t) => nums(t).concat(Object.keys(WORDS).filter((w) => new RegExp('\\b' + w + '\\b', 'i').test(t)).map((w) => WORDS[w]));
const ZHN = { 一: 1, 二: 2, 兩: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, 半: 50, 雙: 2 };
const zhNums = (t) => nums(t).concat([...String(t)].filter((c) => ZHN[c]).map((c) => ZHN[c]));

function pair(where, p) {
  if (!Array.isArray(p) || p.length !== 2 || typeof p[0] !== 'string' || typeof p[1] !== 'string') return;
  const [zh, en] = p;
  if (!zh.trim() || !en.trim()) { errors.push([where, '中文或英文是空的', (zh || en).slice(0, 40)]); return; }
  if (CJK.test(en) && !/\(.*[㐀-鿿].*\)/.test(en)) warns.push(['EN', where, '英文裡有中文字', en.slice(0, 60)]);
  // 數字:中文出現、英文完全沒出現(或反之)的數值
  /* 已知的寫法差異:中文「119」對英文「EMS」;WBC 13,800 對 13.8k;2/3 對 two-thirds;肌力「4 分」對「4/5」;「減 7」對「serial sevens」 */
  const a = nums(zh).filter((n) => !(n === 119 && /\bEMS\b|ambulance/i.test(en))), b = nums(en);
  const ez = new Set(enNums(en).concat(nums(en).map((n) => Math.round(n * 1000)))), zz = new Set(zhNums(zh).concat(nums(zh).map((n) => n / 1000)));
  if (/two-thirds/i.test(en)) { ez.add(2); ez.add(3); } if (/sevens/i.test(en)) ez.add(7); if (/肌力 ?\d 分/.test(zh)) zz.add(5);
  const onlyZh = [...new Set(a)].filter((n) => !ez.has(n)), onlyEn = [...new Set(b)].filter((n) => !zz.has(n));
  if (onlyZh.length || onlyEn.length) warns.push(['NUM', where, '中英數字不同:' + (onlyZh.length ? '只在中文 ' + onlyZh.join(',') : '') + (onlyEn.length ? ' 只在英文 ' + onlyEn.join(',') : ''), zh.slice(0, 50)]);
  // 文字中引用的出處代號要存在
  for (const t of [zh, en]) for (const m of t.match(/\bR\d{1,3}\b/g) || []) if (!OC.REFS[m]) errors.push([where, '引用了不存在的出處 ' + m, t.slice(0, 50)]);
}
function walk(where, o, depth) {
  if (depth > 8 || o == null) return;
  if (Array.isArray(o)) { if (o.length === 2 && typeof o[0] === 'string' && typeof o[1] === 'string') return pair(where, o); o.forEach((x, i) => walk(where + '[' + i + ']', x, depth + 1)); return; }
  if (typeof o === 'object') for (const k in o) { if (k === 'w') continue; walk(where + '.' + k, o[k], depth + 1); }
}
for (const id in OC.cases) walk(id, OC.cases[id], 0);
for (const id in OC.ORD) walk('ORD.' + id, OC.ORD[id], 0);
for (const id in OC.DX) walk('DX.' + id, OC.DX[id], 0);
for (const st of OC.stages) walk('stage.' + st.id, { n: st.n, d: st.d, role: st.role }, 0);
for (const k in OC.REFREAD) walk('REFREAD.' + k, OC.REFREAD[k], 0);

// 規則結構
for (const id in OC.cases) {
  const R = OC.cases[id].rules;
  for (const g of ['tx', 're', 'crit']) for (const r of R[g] || []) {
    const where = id + '.' + g + ':' + (r.l ? r.l[0] : '?');
    if (r.st === 'pending' && !(r.why && r.why[0]) && !(r.evn && r.evn[0])) errors.push([where, '待審規則沒有寫為什麼不計分', '']);
    if (r.src && !OC.REFS[r.src]) errors.push([where, '出處代號不存在 ' + r.src, '']);
    if (r.src2 && !OC.REFS[r.src2]) errors.push([where, '第二出處代號不存在 ' + r.src2, '']);
    for (const cl of [].concat(r.clue || [])) { const kv = cl.split(':'), C = OC.cases[id]; const okc = kv.length === 1 ? !!OC.ORD[cl] : kv[0] === 'hx' ? C.hx.some((h) => h.id === kv[1]) : kv[0] === 'pe' ? !!OC.PE[kv[1]] : kv[0] === 'seen' ? !!OC.ORD[kv[1]] : false; if (!okc) errors.push([where, '線索代號對不到問診、檢查或醫囑 ' + cl, '']); }
    if (r.ev === 'part' && !r.evn) errors.push([where, '標為部分相符卻沒寫差異', '']);
    if (g === 'crit' && !(r.fix && r.fix[0])) errors.push([where, '重大錯誤沒有寫「最早可修正」', '']);
  }
  // 計分用到的醫囑、診斷、會診科別都要在目錄裡
  const c = OC.cases[id];
  for (const d of c.dxOpts || []) if (!OC.DX[d]) errors.push([id, '診斷選項不存在 ' + d, '']);
  for (const o in c.res || {}) if (!OC.ORD[o]) errors.push([id, '結果對應的醫囑不存在 ' + o, '']);
  for (const v in c.consult || {}) if (!OC.SVC[v]) errors.push([id, '會診科別不存在 ' + v, '']);
  JSON.stringify(c.rules).replace(/"(?:ord:)?([a-z][a-z0-9_]+)"/g, (m, k) => m);
}
for (const id in OC.ORD) { const o = OC.ORD[id]; if (o.dose && !(o.dsrc && OC.REFS[o.dsrc])) errors.push(['ORD.' + id, '劑量備註沒有有效出處', '']); }

/* 首頁:每個本站檔案都要存在,而且版本號要一致(版本號不一致時,離線快取與瀏覽器會混用新舊檔) */
{
  const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8'); const vs = new Set();
  html.replace(/(?:src|href)="([^":]+?)(?:\?v=([0-9a-z]+))?"/g, (m, f, v) => { if (!fs.existsSync(path.join(root, f))) errors.push(['index.html', '找不到檔案 ' + f, '']); if (/\.(js|css)$/.test(f)) vs.add(v || '(無)'); return m; });
  if (vs.size !== 1) errors.push(['index.html', '版本號不一致:' + [...vs].join(','), '']);
  for (const f of ['sw.js', 'manifest.webmanifest']) if (!fs.existsSync(path.join(root, f))) errors.push(['index.html', '找不到檔案 ' + f, '']);
  try { for (const i of JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8')).icons) if (!fs.existsSync(path.join(root, i.src))) errors.push(['manifest', '找不到圖示 ' + i.src, '']); } catch (e) { errors.push(['manifest', '不是有效的 JSON', '']); }
}

const byKind = (k) => warns.filter((w) => w[0] === k);
console.log(`內容檢查:錯誤 ${errors.length}|英文混入中文 ${byKind('EN').length}|中英數字不同 ${byKind('NUM').length}`);
errors.forEach((e) => console.log('  ✗ ' + e.join('|')));
if (process.argv.includes('-v')) warns.forEach((w) => console.log('  ! ' + w.slice(1).join('|')));
if (process.env.GITHUB_STEP_SUMMARY) require('fs').appendFileSync(process.env.GITHUB_STEP_SUMMARY, `\n## 內容一致性\n\n錯誤 ${errors.length}・英文混入中文 ${byKind('EN').length}・中英數字不同 ${byKind('NUM').length}\n`);
process.exit(errors.length ? 1 : 0);
