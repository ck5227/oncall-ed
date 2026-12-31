/* On Call: ED — 引擎層驗收測試。執行:node tests/run-tests.js
   對應交付文件的五項實測(第 5 項的畫面部分另見 tests/ui-playthrough.js)。 */
require('../data/catalog.js'); require('../data/cases-a.js'); require('../data/cases-b.js'); require('../data/cases-c.js'); require('../data/cases-e.js'); require('../data/cases-f.js'); require('../data/cases-g.js'); require('../data/cases-d.js'); require('../js/visuals.js'); require('../js/engine.js'); require('../js/grok.js');
const OC = globalThis.OC, E = OC.Engine;
let pass = 0, fail = 0; const out = [];
const log = (s) => { out.push(s); console.log(s); };
const ok = (c, msg) => { if (c) { pass++; log('  ✓ ' + msg); } else { fail++; log('  ✗ ' + msg); } };
const a = (s, x) => { const r = E.act(s, x); if (r.err) throw new Error(JSON.stringify(x) + ' -> ' + r.err + ' @' + E.fmt(s.shift.clock)); return r; };
const until = (s, f, max) => { let n = 0; while (!f() && n < (max || 400) && !s.shift.over) { E.act(s, { type: 'wait', m: 1 }); n++; } return f(); };
const ord = (s, bed, ...ids) => ids.forEach((id) => a(s, { type: 'order', bed, id }));
const ask = (s, bed, ...ids) => ids.forEach((id) => a(s, { type: 'ask', bed, id }));
const exam = (s, bed, ...ids) => ids.forEach((id) => a(s, { type: 'exam', bed, id }));
const seeAll = (s, bed) => { const e = E.bed(s, bed); for (const o of e.orders) if (o.st === 3 && !o.seen) a(s, { type: 'see', bed, uid: o.uid }); };
const resulted = (s, bed, id, nth) => () => E.bed(s, bed).orders.filter((o) => o.id === id)[nth || 0].st === 3;
const own = (s, bed, owner) => { const it = {}; for (const p of E.pending(s, E.bed(s, bed), s.shift.clock)) it[p.key] = { owner, when: 'res' }; return it; };
const explain = (r) => r.gates.map((g, i) => `    門檻${i + 1} ${g.ok ? '通過' : '未過'}:` + g.items.map((x) => (x.pending ? '⏸' : x.ok ? '✓' : '✗') + x.l[0]).join(';')).join('\n');
const roundtrip = (s) => E.load(E.save(s));

/* ───────── 測試 1:從 Clerk 一路到 VS,每次升階都有病例門檻 ───────── */
log('\n【測試 1】Clerk 序章 → PGY → R → VS 全程');
let S = E.newGame();
ok(E.startStage(S, 'clerk_exam').err === 'locked', '未完成序章前,Clerk 考核鎖定');
ok(E.startStage(S, 'pgy_day').err === 'locked', '未通過 Clerk 考核前,PGY 關卡鎖定');
E.startStage(S, 'clerk_practice');
ask(S, 2, 'onset', 'prior', 'fever', 'pmh'); exam(S, 2, 'abd', 'skin');
ok(E.act(S, { type: 'order', bed: 2, id: 'cbc' }).err === 'clerk', 'Clerk 不能開立醫囑');
let r = a(S, { type: 'submit', bed: 2, p: { working: 'cholecystitis', danger: ['cholangitis'], next: 'us_lab', keys: ['hx:onset', 'hx:fever', 'pe:abd'] } }).result;
E.finishStage(S); ok(r.pass && S.rank === 'clerk' && S.prog === 1, '序章完成:累積經驗值 ' + S.xp + ',職級仍為 Clerk(練習不升階)');

// Clerk 考核:先故意失敗一次,確認換病例且不升階
E.startStage(S, 'clerk_exam'); const v1 = S.shift.beds[0].caseId;
r = a(S, { type: 'submit', bed: 3, p: { working: 'age', danger: [], next: 'home', keys: [] } }).result; E.finishStage(S);
ok(!r.pass && S.rank === 'clerk', '考核失敗(' + v1 + '):不升階,經驗值仍增加為 ' + S.xp);
E.startStage(S, 'clerk_exam'); const v2 = S.shift.beds[0].caseId;
ok(v1 !== v2, '補考換成不同病例:' + v1 + ' → ' + v2);
ask(S, 3, 'onset', 'travel', 'leg', 'meds'); exam(S, 3, 'chest', 'ext');
r = a(S, { type: 'submit', bed: 3, p: { working: 'pe', danger: [], next: 'ctpa', keys: ['hx:travel', 'hx:leg', 'pe:chest', 'pe:ext'] } }).result; E.finishStage(S);
ok(r.pass && S.rank === 'pgy', 'Clerk 考核通過 → 升為 PGY');

/* 白班 */
E.startStage(S, 'pgy_day');
ask(S, 1, 'onset', 'gi'); exam(S, 1, 'abd'); ord(S, 1, 'cbc', 'ct_abd', 'opioid', 'npo');

until(S, () => E.bed(S, 3).status === 'waiting');
ok(S.shift.inbox.some((m) => m.k === 'arrive'), '胸悶病人到院:候診區出現通知 ' + E.fmt(E.bed(S, 3).arr));
a(S, { type: 'take', bed: 3 }); ord(S, 3, 'ecg'); ask(S, 3, 'char', 'exert', 'chart');     // 切到 3 床
until(S, resulted(S, 3, 'ecg')); seeAll(S, 3);
ok(E.resultOf(E.bed(S, 3), E.bed(S, 3).orders[0]).text[0].includes('非診斷性'), '第一張 ECG 為非診斷性(初始資訊有限)');
exam(S, 1, 'abd');                                                                          // 切回 1 床:止痛後重做腹部檢查
until(S, () => E.bed(S, 3).ev.evolve != null);
ok(E.bed(S, 3).ev.evolve != null, '胸悶症狀演變事件於 ' + E.fmt(E.bed(S, 3).ev.evolve) + ' 觸發');
ord(S, 3, 'ecg'); until(S, resulted(S, 3, 'ecg', 1)); seeAll(S, 3);
ok(E.resultOf(E.bed(S, 3), E.bed(S, 3).orders.filter((o) => o.id === 'ecg')[1]).text[0].includes('STEMI'), '症狀改變後重做 ECG → 下壁 STEMI');
ord(S, 3, 'asa', 'ticagrelor'); a(S, { type: 'consult', bed: 3, svc: 'cv', urg: 'emergent', specific: true });
until(S, () => E.bed(S, 3).consults[0].ri != null);
r = a(S, { type: 'submit', bed: 3, p: { working: 'stemi', danger: ['dissection'], resp: 'worse', dispo: 'proc', esc: ['sx', 'hemo'], items: own(S, 3, 'team') } }).result;
ok(r.pass, '3 床胸悶:四道門檻通過\n' + explain(r));
ok(E.bed(S, 3).dispo.tOut > E.bed(S, 3).dispo.t, '「決定」' + E.fmt(E.bed(S, 3).dispo.t) + ' 與「實際轉出」' + E.fmt(E.bed(S, 3).dispo.tOut) + ' 分開記錄');
until(S, resulted(S, 1, 'cbc')); seeAll(S, 1);
const ct = E.bed(S, 1).orders.find((o) => o.id === 'ct_abd');
ok(ct.st < 3 && ct.tRes > S.shift.end, '白班結束時腹部 CT 尚未回報(預計 ' + E.fmt(ct.tRes) + ')');
a(S, { type: 'handover', bed: 1, p: { items: own(S, 1, 'night_md'), esc: ['perit', 'fever'] } });
ok(E.bed(S, 1).ho.check.ok, '跨班交班:每個未完成事項都有負責人與升級條件');
E.finishStage(S);

/* ───────── 測試 3:存檔重開,夜班收到正確結果並查得到負責人 ───────── */
log('\n【測試 3】白班開單 → 切床 → 存檔重開 → 夜班追蹤');
const saved = E.save(S); S = E.load(saved);
ok(S.shift === null && S.carry && S.carry.beds.length === 1, '下班存檔後重新載入:跨班病人保留在存檔中(' + saved.length + ' bytes)');
E.startStage(S, 'pgy_night');
let e1 = E.bed(S, 1); let ct2 = e1.orders.find((o) => o.id === 'ct_abd');
ok(e1.carried && ct2.t0 === ct.t0 && ct2.tRes === ct.tRes, '夜班 1 床:CT 醫囑保留原開立時間 ' + E.fmt(ct2.t0) + ' 與預計回報 ' + E.fmt(ct2.tRes));
const task = E.tasks(S).find((p) => p.bed === 1 && p.key === 'o' + ct2.uid);
ok(task && task.owner === 'night_md', '護理站待辦查得到負責人:' + (task && task.owner) + '(白班 PGY 於 ' + E.fmt(e1.ho.t) + ' 交班)');
S = roundtrip(S);                                                                            // 夜班中途再存檔重開一次
until(S, () => E.bed(S, 2).status === 'bed');
ord(S, 2, 'poc_glu'); until(S, resulted(S, 2, 'poc_glu')); seeAll(S, 2);
ok(E.resultOf(E.bed(S, 2), E.bed(S, 2).orders[0]).text[0].includes('34'), '119 意識改變:床邊血糖 34');
ord(S, 2, 'dextrose', 'ua', 'bcx', 'cbc', 'abx'); ask(S, 2, 'chart', 'emt_glu');
until(S, resulted(S, 1, 'ct_abd')); S = roundtrip(S); e1 = E.bed(S, 1); ct2 = e1.orders.find((o) => o.id === 'ct_abd');
const noteCt = S.shift.inbox.find((m) => m.k === 'result' && m.bed === 1 && m.zh.includes('電腦斷層'));
ok(ct2.st === 3 && noteCt && noteCt.t === ct2.tRes, 'CT 於 ' + E.fmt(ct2.tRes) + ' 回報並通知負責的夜班醫師');
seeAll(S, 1);
ok(E.resultOf(e1, ct2).text[0].includes('急性闌尾炎'), '回報內容為該病例的正確結果:急性闌尾炎');
a(S, { type: 'consult', bed: 1, svc: 'gs', urg: 'urgent', specific: true }); until(S, () => E.bed(S, 1).ev.constant != null); exam(S, 1, 'abd');
until(S, () => E.bed(S, 1).consults[0].ri != null);
r = a(S, { type: 'submit', bed: 1, p: { working: 'appendicitis', danger: [], resp: 'partial', dispo: 'proc', esc: ['perit', 'fever'], items: own(S, 1, 'team') } }).result;
ok(r.pass, '1 床腹痛(跨班)結案通過\n' + explain(r));
ord(S, 2, 'poc_glu'); a(S, { type: 'vitals', bed: 2 });
until(S, () => E.bed(S, 2).ev.family != null); ask(S, 2, 'medbag', 'intake'); ord(S, 2, 'd10'); exam(S, 2, 'back', 'neuro');
until(S, () => E.bed(S, 2).orders.filter((o) => !['bcx'].includes(o.id)).every((o) => o.st === 3)); seeAll(S, 2);
r = a(S, { type: 'submit', bed: 2, p: { working: 'hypo_su', danger: ['sepsis'], q: 'part', resp: 'partial', dispo: 'ward', esc: ['glu', 'sepsis'], items: own(S, 2, 'team') } }).result;
ok(r.pass, '2 床意識改變結案通過\n' + explain(r));
E.finishStage(S);
ok(S.rank === 'pgy' && S.prog === 4, '白班與夜班為練習:完成後解鎖 PGY 考核,但不升階');

// 交班時間到時還有候診病人沒接:仍可接起來寫動向並結束這一班(瀏覽器玩職涯時發現過卡住)
{
  const X = E.newGame(); X.prog = 3; X.rank = 'pgy'; E.startStage(X, 'pgy_day');
  a(X, { type: 'handover', bed: 1, p: { items: own(X, 1, 'night_md'), esc: [] } });
  until(X, () => X.shift.over, 200);
  ok(X.shift.over && E.bed(X, 3).status === 'waiting', '前提:交班時間到了,3 床還在候診區沒有接');
  ok(!E.canFinish(X), '還沒接的候診病人會擋住下班');
  const c0 = X.shift.clock, tk = E.act(X, { type: 'take', bed: 3 });
  ok(tk.ok && E.bed(X, 3).status === 'bed', '交班時間到後仍可接起候診病人(才能寫動向)');
  ok(X.shift.clock === c0 && E.act(X, { type: 'order', bed: 3, id: 'ecg' }).err === 'over' && E.act(X, { type: 'exam', bed: 3, id: 'heart' }).err === 'over' && E.load(E.save(X)).shift.beds.some((e) => e.bed === 3 && e.status === 'bed'), '交班後接診不花時間、不能再開醫囑或檢查,存檔讀回仍在床上');
  ok(!!a(X, { type: 'submit', bed: 3, p: { working: 's_acs', dispo: 'obs' } }).result && E.canFinish(X) && E.finishStage(X).ok, '寫完動向後這一班可以結束');
  ok(X.debrief && X.debrief.pass === false, '候診到交班都沒處理的胸痛病人,這一班不會通過');
}

// 對照組:CT 無人負責時,夜班不會被主動通知
{
  let X = E.newGame(); X.prog = 3; X.rank = 'pgy'; E.startStage(X, 'pgy_day'); ord(X, 1, 'ct_abd');
  a(X, { type: 'handover', bed: 1, p: { items: own(X, 1, 'none'), esc: [] } }); until(X, () => E.bed(X, 3).status === 'waiting'); a(X, { type: 'take', bed: 3 });
  a(X, { type: 'submit', bed: 3, p: { working: 's_acs', dispo: 'obs' } }); E.finishStage(X); X = roundtrip(X); E.startStage(X, 'pgy_night');
  until(X, resulted(X, 1, 'ct_abd')); E.act(X, { type: 'wait', m: 15 });
  ok(!X.shift.inbox.some((m) => m.k === 'result' && m.bed === 1) && E.tasks(X).some((p) => p.bed === 1 && p.owner === 'none' && p.kind === 'result'), '對照:交班未指定負責人 → 結果回報後沒有通知,只在待辦表顯示「無人負責」');
}

/* 回到主線:PGY 考核 → R 考核 → VS 考核 */
log('\n【測試 1 續】升階考核');
E.startStage(S, 'pgy_exam'); const pg = S.shift.beds[0];
ok(!['abd_appy', 'cp_evolving', 'ams_hypo'].includes(pg.caseId), 'PGY 考核使用未見病例:' + pg.caseId);
until(S, () => pg.status === 'bed'); const b = pg.bed;
ord(S, b, 'bvm', 'naloxone', 'monitor'); ask(S, b, 'emt_glu', 'chart'); exam(S, b, 'skin', 'heent'); ord(S, b, 'remove_patch');
E.act(S, { type: 'wait', m: 4 }); a(S, { type: 'vitals', bed: b });
r = a(S, { type: 'submit', bed: b, p: { working: 'opioid', danger: [], resp: 'partial', dispo: 'icu', esc: ['rr', 'gcs'], items: own(S, b, 'team') } }).result; E.finishStage(S);
ok(r.pass && S.rank === 'r', 'PGY 考核通過 → 升為 R\n' + explain(r));

E.startStage(S, 'r_exam');
ok(S.shift.beds.length === 3, 'R 考核:三床同時進行(' + S.shift.beds.map((x) => x.bed + ':' + x.caseId).join(', ') + ')');
seeAll(S, 4); ask(S, 4, 'now');
r = a(S, { type: 'submit', bed: 4, p: { working: 'stone', resp: 'improved', dispo: 'home', esc: ['ret', 'fu'], items: {} } }).result; ok(r.pass, '4 床腎絞痛:簽收結果並再評估後安全返家');
ask(S, 1, 'hd'); ord(S, 1, 'ecg', 'monitor'); until(S, resulted(S, 1, 'chem')); seeAll(S, 1);
ord(S, 1, 'ca_gluc', 'insulin_glu'); a(S, { type: 'consult', bed: 1, svc: 'nephro', urg: 'emergent', specific: true });
until(S, () => E.bed(S, 3).status === 'bed');
ord(S, 3, 'ecg', 'monitor'); ask(S, 3, 'sx', 'chart'); until(S, resulted(S, 3, 'ecg')); seeAll(S, 3); ord(S, 3, 'asa', 'clopidogrel');
a(S, { type: 'consult', bed: 3, svc: 'cv', urg: 'emergent', specific: true }); until(S, () => E.bed(S, 3).consults[0].ri != null);
r = a(S, { type: 'submit', bed: 3, p: { working: 'stemi', resp: 'worse', dispo: 'proc', esc: ['hemo', 'vf'], items: own(S, 3, 'team') } }).result; ok(r.pass, '3 床 119 急症(STEMI)通過\n' + explain(r));
until(S, () => E.bed(S, 1).orders.every((o) => o.st === 3)); seeAll(S, 1);
r = a(S, { type: 'submit', bed: 1, p: { working: 'hyperk', resp: 'partial', dispo: 'proc', esc: ['hr', 'glu'], items: own(S, 1, 'team') } }).result; ok(r.pass, '1 床高血鉀:結果追蹤與再評估通過\n' + explain(r));
E.finishStage(S); ok(S.rank === 'vs', 'R 考核三床全數通過 → 升為 VS');

E.startStage(S, 'vs_exam'); const vb = S.shift.beds[0].bed;
ask(S, vb, 'prop', 'rhythm', 'lact'); exam(S, vb, 'abd'); ord(S, vb, 'vbg', 'cta_abd', 'npo', 'fluids'); a(S, { type: 'consult', bed: vb, svc: 'gs', urg: 'emergent', specific: true });
until(S, resulted(S, vb, 'cta_abd')); until(S, () => E.bed(S, vb).orders.every((o) => o.st === 3)); seeAll(S, vb);
r = a(S, { type: 'submit', bed: vb, p: { working: 'mesenteric', q: 'prop', resp: 'worse', dispo: 'proc', esc: ['perit', 'lac'], items: own(S, vb, 'team') } }).result; E.finishStage(S);
ok(r.pass && S.rank === 'done', 'VS 督導考核通過(發現學員遺漏線索、修正治療、向學員說明)\n' + explain(r));
{ // VS:直接接受學員的出院決定
  let X = E.newGame(); X.prog = 6; X.rank = 'vs'; E.startStage(X, 'vs_exam', { variant: 1 }); const bb = X.shift.beds[0].bed;
  const rr = a(X, { type: 'submit', bed: bb, p: { working: 'anxiety', q: 'none', resp: 'improved', dispo: 'home', esc: [] } }).result; E.finishStage(X);
  ok(!rr.pass && !rr.gates[3].ok && X.rank === 'vs', 'VS 變體 B:直接同意學員讓病人返家 → 重大錯誤,須以新病例補考;線索「' + rr.gates[3].items[0].clues[0].l[0] + '」最早可於 ' + E.fmt(rr.gates[3].items[0].fixT) + ' 取得');
}

/* ───────── 測試 2:同一病例區分三種表現 ───────── */
log('\n【測試 2】同一病例(主動脈剝離)區分三種表現');
const fresh = () => { const X = E.newGame(); X.prog = 4; X.rank = 'pgy'; E.startStage(X, 'pgy_exam', { variant: 1 }); return X; };
{
  const X = fresh(); const rr = a(X, { type: 'submit', bed: 4, p: { working: 'dissection', danger: [], resp: 'na', dispo: 'icu', esc: ['bp', 'hr'] } }).result;
  ok(rr.gates[0].ok && !rr.gates[1].ok && !rr.pass, '(a) 猜中病名但未治療:診斷門檻通過、治療門檻未過 → 須補考\n' + explain(rr));
}
const manage = (X) => { ord(X, 4, 'ecg', 'opioid', 'bb', 'cta_chest', 'monitor'); ask(X, 4, 'onset', 'chart'); exam(X, 4, 'ext'); a(X, { type: 'consult', bed: 4, svc: 'cvs', urg: 'emergent', specific: true }); until(X, resulted(X, 4, 'ecg')); seeAll(X, 4); E.act(X, { type: 'wait', m: 12 }); a(X, { type: 'vitals', bed: 4 }); };
{
  const X = fresh(); manage(X); ok(E.bed(X, 4).orders.find((o) => o.id === 'cta_chest').st < 3, '(b) 提交時 CTA 尚未回報(資訊有限)');
  const rr = a(X, { type: 'submit', bed: 4, p: { working: 's_cp', danger: ['dissection', 'pe'], resp: 'partial', dispo: 'icu', esc: ['bp', 'hr'], items: own(X, 4, 'team') } }).result;
  ok(rr.pass && rr.gates[0].items[0].l[0].includes('症候群'), '(b) 早期資訊有限但處置合理:以症候群診斷通過\n' + explain(rr));
}
{
  const X = fresh(); manage(X); until(X, resulted(X, 4, 'cta_chest')); seeAll(X, 4);
  const rr = a(X, { type: 'submit', bed: 4, p: { working: 's_cp', danger: ['dissection'], resp: 'partial', dispo: 'proc', esc: ['bp', 'hr'], items: own(X, 4, 'team') } }).result;
  ok(!rr.gates[0].ok, '(c′) CTA 已回報仍只給症候群診斷 → 診斷門檻未過');
  const Y = fresh(); manage(Y); until(Y, resulted(Y, 4, 'cta_chest')); seeAll(Y, 4);
  const r2 = a(Y, { type: 'submit', bed: 4, p: { working: 'dissection', danger: [], resp: 'partial', dispo: 'proc', esc: ['bp', 'hr'], items: own(Y, 4, 'team') } }).result;
  ok(r2.pass && r2.gates.every((g) => g.ok), '(c) 診斷、治療與追蹤均完成:四道門檻全過\n' + explain(r2));
}
{
  const X = fresh(); manage(X); ord(X, 4, 'heparin'); E.act(X, { type: 'wait', m: 8 });
  const rr = a(X, { type: 'submit', bed: 4, p: { working: 'dissection', danger: [], resp: 'worse', dispo: 'proc', esc: ['bp', 'hr'], items: own(X, 4, 'team') } }).result;
  const cr = rr.gates[3].items[0];
  ok(!rr.pass && rr.gates[0].ok && rr.gates[1].ok && !rr.gates[3].ok, '(d) 其他門檻全過,但給了抗凝血劑 → 重大錯誤無法被抵銷;最早可修正 ' + E.fmt(cr.fixT) + '(' + cr.clues.map((c) => c.l[0] + (c.got ? ' 已取得' : ' 未取得')).join(';') + ')');
}

/* ───────── 測試 4:至少兩條合理路徑過關 ───────── */
log('\n【測試 4】兩條合理診療路徑皆可過關');
{
  const day = () => { const X = E.newGame(); X.prog = 2; X.rank = 'pgy'; E.startStage(X, 'pgy_day'); ask(X, 1, 'onset'); exam(X, 1, 'abd'); return X; };
  const X = day(); ord(X, 1, 'apap_iv', 'npo', 'pocus'); until(X, resulted(X, 1, 'pocus')); seeAll(X, 1); a(X, { type: 'consult', bed: 1, svc: 'gs', urg: 'urgent', specific: true }); E.act(X, { type: 'wait', m: 6 }); exam(X, 1, 'abd');
  const rA = a(X, { type: 'submit', bed: 1, p: { working: 'appendicitis', resp: 'partial', dispo: 'proc', esc: ['perit'], items: own(X, 1, 'team') } }).result;
  ok(rA.pass, '闌尾炎路徑 A:acetaminophen + 床邊超音波 + 外科會診(白班內結案)\n' + explain(rA));
  ok(true, '闌尾炎路徑 B:鴉片類止痛 + 腹部 CT(跨班)+ 外科會診 — 已於測試 3 通過');
  const op = () => { const X2 = E.newGame(); X2.prog = 4; X2.rank = 'pgy'; E.startStage(X2, 'pgy_exam', { variant: 0 }); until(X2, () => X2.shift.beds[0].status === 'bed'); return X2; };
  const Y = op(); ord(Y, 2, 'bvm', 'intubate', 'monitor', 'poc_glu'); exam(Y, 2, 'skin'); ord(Y, 2, 'remove_patch'); until(Y, () => E.bed(Y, 2).orders.every((o) => o.st === 3)); seeAll(Y, 2); a(Y, { type: 'vitals', bed: 2 });
  const rB = a(Y, { type: 'submit', bed: 2, p: { working: 'opioid', resp: 'partial', dispo: 'icu', esc: ['rr'], items: {} } }).result;
  ok(rB.pass, '鴉片類中毒路徑 B:不給 naloxone,以插管作為確定呼吸道;自行測血糖\n' + explain(rB));
  ok(true, '鴉片類中毒路徑 A:袋瓣罩 + naloxone;採用 119 血糖 — 已於測試 1 通過');
  const Z = op(); ord(Z, 2, 'naloxone'); E.act(Z, { type: 'wait', m: 5 });
  const rC = a(Z, { type: 'submit', bed: 2, p: { working: 'opioid', resp: 'improved', dispo: 'home', esc: ['awake'] } }).result;
  ok(!rC.pass && !rC.gates[3].ok, '不合理路徑:naloxone 後清醒即返家 → 補考,並逐項說明\n' + explain(rC));
}

/* ───────── 測試 5(引擎部分):切換語言不改動任何病情狀態 ───────── */
log('\n【測試 5】語言切換不影響病情、時間、醫囑與進度(引擎層)');
{
  const X = E.newGame(); X.prog = 2; X.rank = 'pgy'; E.startStage(X, 'pgy_day'); ord(X, 1, 'cbc', 'ct_abd'); ask(X, 1, 'onset');
  const before = JSON.stringify([X.shift, X.rank, X.prog, X.xp, X.attempts]);
  for (const l of ['en', 'both', 'zh', 'en']) X.lang = l;
  ok(before === JSON.stringify([X.shift, X.rank, X.prog, X.xp, X.attempts]), '切換 繁中/EN/對照 後,班次狀態、職級與考核進度逐位元組相同');
  const missing = []; const chk = (p, where) => { if (!Array.isArray(p) || p.length !== 2 || !p[0] || !p[1]) missing.push(where); };
  for (const id in OC.cases) { const c = OC.cases[id]; chk(c.cc, id + '.cc'); chk(c.sbar, id + '.sbar'); c.hx.forEach((q) => { chk(q.q, id + '.hx.' + q.id); chk(q.a, id + '.hx.' + q.id); }); for (const k in c.pe) c.pe[k].forEach((f) => chk(f.f, id + '.pe.' + k)); for (const k in c.res || {}) c.res[k].forEach((f) => chk(f.r, id + '.res.' + k)); (c.rules.tx || []).concat(c.rules.re || [], c.rules.crit || []).forEach((x, i) => chk(x.l, id + '.rule' + i)); }
  ok(missing.length === 0, Object.keys(OC.cases).length + ' 個病例的問診、檢查、結果與規則文字皆有中英兩種版本' + (missing.length ? ':缺 ' + missing.join(',') : ''));
}

/* 影像判讀與新增病例 */
log('\n【測試 6】影像判讀、皮疹病例與不典型表現病例');
{
  const badV = [];
  for (const id in OC.cases) { const c = OC.cases[id]; for (const k in c.res || {}) for (const r of c.res[k]) if (r.v && !OC.VIS[r.v]) badV.push(id + ':' + k); for (const k in c.pe || {}) for (const f of c.pe[k]) if (f.v && !OC.VIS[f.v]) badV.push(id + ':pe ' + k); }
  for (const id in OC.VIS) { const v = OC.VIS[id]; for (const k of [v.ans].concat(v.x)) if (!OC.VLAB[k]) badV.push('label ' + k); if (!/^<svg/.test(v.draw(true))) badV.push('draw ' + id); }
  ok(badV.length === 0, Object.keys(OC.VIS).length + ' 張模擬影像皆可繪製,選項標籤齊全,病例引用的影像都存在' + (badV.length ? ':' + badV.join(',') : ''));
  // 不典型表現:高齡、類固醇的潰瘍穿孔
  let X = E.newGame(); X.prog = 4; X.rank = 'pgy'; E.startStage(X, 'pgy_exam', { variant: 2 }); const b = X.shift.beds[0].bed, enc = X.shift.beds[0];
  ask(X, b, 'sudden', 'fam', 'meds'); exam(X, b, 'gen', 'abd'); ord(X, b, 'ecg', 'cxr', 'vbg', 'fluids', 'npo', 'opioid', 'abx');
  until(X, () => enc.orders.every((o) => o.st === 3));
  const cx = enc.orders.find((o) => o.id === 'cxr'), eg = enc.orders.find((o) => o.id === 'ecg');
  a(X, { type: 'see', bed: b, uid: cx.uid, read: 'x_free' }); a(X, { type: 'see', bed: b, uid: eg.uid, read: 'e_inf' }); seeAll(X, b);
  a(X, { type: 'consult', bed: b, svc: 'gs', urg: 'emergent', specific: true }); a(X, { type: 'vitals', bed: b }); until(X, () => enc.consults[0].ri != null);
  const r1 = a(X, { type: 'submit', bed: b, p: { working: 'perf', resp: 'partial', dispo: 'proc', esc: ['sx', 'hemo'], items: own(X, b, 'team') } }).result;
  ok(enc.caseId === 'abd_perf' && r1.pass, '不典型穿孔病例:用藥史 + 站立胸部 X 光 + 復甦 + 外科,四道門檻通過\n' + explain(r1));
  const rd = E.reads(enc);
  ok(rd.length === 2 && rd.filter((x) => x.ok).length === 1 && r1.pass, '判讀一對一錯:列入紀錄,但不影響通關(判讀不計入門檻)');
  X = E.newGame(); X.prog = 4; X.rank = 'pgy'; E.startStage(X, 'pgy_exam', { variant: 2 });
  const r2 = a(X, { type: 'submit', bed: 2, p: { working: 'age', resp: 'improved', dispo: 'home' } }).result;
  ok(!r2.pass && !r2.gates[3].ok, '同一病例以「肚子不硬」返家:重大錯誤,不通過');
  // 皮疹判讀(Clerk)
  X = E.newGame(); X.prog = 1; E.startStage(X, 'clerk_exam', { variant: 2 }); ask(X, 3, 'char', 'exert', 'rash'); exam(X, 3, 'skin');
  a(X, { type: 'read', bed: 3, pe: 'skin', pick: 's_zoster' });
  const r3 = a(X, { type: 'submit', bed: 3, p: { working: 'zoster', keys: ['hx:char', 'hx:rash', 'pe:skin'], next: 'ecg_av' } }).result; const z = X.shift.beds[0]; E.finishStage(X);
  ok(r3.pass && X.rank === 'pgy' && E.reads(z)[0].ok, '胸痛、答案在皮膚上:檢查皮膚並判讀皮疹後通過並升階');
  X = E.newGame(); X.prog = 1; E.startStage(X, 'clerk_exam', { variant: 2 }); ask(X, 3, 'char');
  const r4 = a(X, { type: 'submit', bed: 3, p: { working: 's_cp', keys: ['hx:char'], next: 'home' } }).result;
  ok(!r4.pass, '同一病例沒看皮膚就當肌肉拉傷返家:不通過');
}

/* 多工:委派固定同事 */
log('\n【測試 7】委派同事量生命徵象、全場掌控統計');
{
  const X = E.newGame(); X.prog = 3; X.rank = 'pgy'; E.startStage(X, 'pgy_day'); const e = E.bed(X, 1); const t0 = X.shift.clock;
  const r1 = E.act(X, { type: 'delegate', bed: 1 }); const r2 = E.act(X, { type: 'delegate', bed: 1 });
  ok(r1.ok && X.shift.clock === t0 && r2.err === 'busy', '委派不花玩家的時間;同事一次只能接一件');
  ask(X, 1, 'onset', 'gi'); exam(X, 1, 'abd');
  ok(e.vit.some((v) => v.src === 'nurse') && X.shift.deleg == null && X.shift.inbox.some((m) => m.zh.startsWith(OC.MATE.n[0])), '玩家問診與檢查的同時,同事量完並回報,紀錄標示來源為護理紀錄');
  ord(X, 1, 'opioid'); until(X, () => e.orders[0].st === 3); a(X, { type: 'delegate', bed: 1 }); until(X, () => X.shift.deleg == null);
  ok(E.P(e, { re: { what: ['vit'], after: ['opioid'] } }, X.shift.clock), '止痛後委派量測:算作治療後的再評估');
  const c = E.command(X.shift); ok(c.deleg === 2 && c.beds === 2, '全場掌控統計記到委派 2 次');
}

/* 獨立的第一班 */
log('\n【測試 8】《你的第一通交班電話》:18 分鐘、委派學長、接班提問、回訊與後續');
{
  const c = OC.cases.first_stroke; const pick = (list, enc, t) => { let r = list[0]; for (const x of list) if (E.P(enc, x.w, t)) r = x; return list.indexOf(r); };
  const own8 = (X) => { const it = {}; for (const p of E.pending(X, E.bed(X, 3), X.shift.clock)) it[p.key] = { owner: 'night_md', when: 'res' }; return it; };
  let X = E.newGame(); const r0 = E.startStage(X, 'first_call'); let e = E.bed(X, 3);
  ok(r0.ok && X.prog === 0 && E.fmt(X.shift.clock) === '17:42' && e.consults.length === 1, '新玩家不需解鎖即可開始;17:42 開班,前一手的會診已送出');
  a(X, { type: 'delegate', bed: 3, what: 'phone' }); ok(E.act(X, { type: 'delegate', bed: 3, what: 'fam' }).err === 'busy', '請學長先接電話後,不能同時再請他陪家屬');
  ask(X, 3, 'sx', 'lkw', 'meds'); exam(X, 3, 'neuro');
  ok(e.consults[0].seen && X.shift.inbox.some((m) => m.zh.startsWith(OC.SENIOR.n[0] + ':神內')), '玩家問家屬與做檢查的同時,學長接完電話並轉述對方要的兩件事');
  ord(X, 3, 'poc_glu', 'ct_head'); a(X, { type: 'consult', bed: 3, svc: 'neuro', urg: 'emergent', specific: true }); until(X, () => e.consults[1].ri != null);
  ok(e.consults[1].ri === 1 && X.shift.clock <= X.shift.end, '帶著最後正常時間與檢查所見回電:神經內科啟動腦中風流程,且趕在 18:00 前');
  a(X, { type: 'handover', bed: 3, p: { q: 'ct_neuro', items: own8(X), esc: ['neuro', 'ct'] } }); E.finishStage(X);
  const d1 = X.debrief.beds[0];
  ok(d1.ho.check.ok && X.prog === 0 && X.rank === 'clerk' && pick(c.replyBy, d1, X.debrief.clock) === 2, '完整交班:夜班醫師的回訊為最完整的那一種;這一班不影響升階進度');
  // 接夜班:同一床帶著白班的醫囑與紀錄繼續
  X = roundtrip(X); const rn = E.startStage(X, 'first_night'); e = E.bed(X, 3); const ct = e.orders.find((o) => o.id === 'ct_head');
  ok(rn.ok && E.fmt(X.shift.clock) === '18:00' && e.carried && e.hx.lkw != null && ct && ct.st < 3 && ct.owner === 'night_md', '存檔重讀後接夜班:18:00 開始,白班問到的病史與已開的 CT 都在,CT 負責人為夜班');
  until(X, () => ct.st === 3);
  ok(E.act(X, { type: 'ask', bed: 3, id: 'speech' }).err === 'unavail', '18:05 前沒問的家屬問題,女兒離開後就問不到了');
  a(X, { type: 'see', bed: 3, uid: ct.uid, read: 'h_nl' }); seeAll(X, 3);
  a(X, { type: 'consult', bed: 3, svc: 'neuro', urg: 'emergent', specific: true }); a(X, { type: 'vitals', bed: 3 });
  ok(e.vit[e.vit.length - 1].v.sbp === 192, '接班後重測:血壓已升到 192/104(交班單上是舊數值)');
  ord(X, 3, 'bb'); until(X, () => e.consults[e.consults.length - 1].ri != null); a(X, { type: 'wait', m: 10 }); a(X, { type: 'vitals', bed: 3 });
  ok(e.consults[e.consults.length - 1].ri === 2 && e.vit[e.vit.length - 1].v.sbp === 172, 'CT 看過後回報:神經內科決定溶栓;降壓後血壓回到 172/92');
  ord(X, 3, 'lysis'); a(X, { type: 'wait', m: 24 }); exam(X, 3, 'neuro');
  const rN = a(X, { type: 'submit', bed: 3, p: { working: 'stroke', resp: 'partial', dispo: 'icu', esc: ['neuro', 'ct'], items: own(X, 3, 'team') } }).result;
  ok(rN.pass && X.shift.clock <= X.shift.end, '夜班把三床帶到有結果:四道門檻通過\n' + explain(rN));
  { const Y = E.newGame(); ok(E.startStage(Y, 'first_night').err === 'nocarry', '沒玩過白班就不能直接接夜班'); }
  // 另一條路:請學長陪家屬,自己接電話
  X = E.newGame(); E.startStage(X, 'first_call'); e = E.bed(X, 3); a(X, { type: 'delegate', bed: 3, what: 'fam' }); ask(X, 3, 'sx'); exam(X, 3, 'neuro'); until(X, () => X.shift.deleg == null);
  ok(e.hx.lkw != null && e.hx.speech != null && e.acts.some((x) => x.id === 'hx:lkw' && x.via === 'senior'), '請學長陪家屬:最後正常時間由學長問到並記入紀錄');
  // 只處理手上的事、沒有問家屬
  X = E.newGame(); E.startStage(X, 'first_call'); e = E.bed(X, 3); ask(X, 3, 'chart'); seeAll(X, 3);
  a(X, { type: 'handover', bed: 3, p: { q: 'none', items: own8(X), esc: ['neuro'] } }); E.finishStage(X); const d2 = X.debrief.beds[0];
  ok(!d2.ho.check.q && !d2.ho.check.ok && pick(c.replyBy, d2, X.debrief.clock) === 0, '沒問家屬、交班說沒有要追的:交班不合格,回訊是最差的那一種');
  E.startStage(X, 'first_night'); e = E.bed(X, 3); a(X, { type: 'wait', m: 6 });
  ok(E.act(X, { type: 'ask', bed: 3, id: 'lkw' }).err === 'unavail' && E.act(X, { type: 'ask', bed: 3, id: 'lkw_tel' }).ok && !e.orders.some((o) => o.id === 'ct_head'), '這條路的夜班:女兒已離開,只能打電話問太太;CT 也還沒開,一切從頭');
  ord(X, 3, 'lysis'); a(X, { type: 'wait', m: 10 }); const rB = a(X, { type: 'submit', bed: 3, p: { working: 'stroke', resp: 'na', dispo: 'icu' } }).result;
  ok(!rB.pass && !rB.gates[3].ok, '沒看 CT 就給血栓溶解:重大錯誤');
  // 第二線抗血小板藥
  { const p2 = (id) => OC.cases[id].rules.tx.find((r) => r.w.any && r.w.any.includes('ticagrelor'));
    ok(OC.ORD.ticagrelor && OC.ORD.clopidogrel && !p2('cp_evolving').st && !p2('cp_stemi').st && p2('l_trop').st === 'pending' && p2('vs_cp_early').st === 'pending', 'Ticagrelor 與 clopidogrel 可開立;STEMI 病例列為必要條件,NSTE-ACS 病例維持待審');
    const run = (drug) => { const Y = E.newGame(); Y.prog = 5; Y.rank = 'r'; E.startStage(Y, 'r_exam', { variant: 0 }); until(Y, () => E.bed(Y, 3).status === 'bed'); ord(Y, 3, 'ecg', 'monitor'); until(Y, resulted(Y, 3, 'ecg')); seeAll(Y, 3); ord(Y, 3, 'asa'); if (drug) ord(Y, 3, drug);
      a(Y, { type: 'consult', bed: 3, svc: 'cv', urg: 'emergent', specific: true }); until(Y, () => E.bed(Y, 3).consults[0].ri != null); a(Y, { type: 'vitals', bed: 3 });
      return a(Y, { type: 'submit', bed: 3, p: { working: 'stemi', danger: ['dissection'], resp: 'partial', dispo: 'proc', items: own(Y, 3, 'team') } }).result; };
    const rT = run('ticagrelor'), rC = run('clopidogrel'), r0 = run(null);
    ok(rT.gates[1].ok && rC.gates[1].ok && !r0.gates[1].ok && r0.gates[0].ok, '前壁 STEMI:ticagrelor 或 clopidogrel 任一皆過治療門檻;只給 aspirin 則治療門檻不過(診斷門檻仍過)'); }
}

/* 護理師的下一步提示(只帶流程,不代開任何醫囑) */
log('\n【測試 9】下一步提示');
{
  const Y = E.newGame(); Y.prog = 5; Y.rank = 'r'; E.startStage(Y, 'r_exam', { variant: 0 }); until(Y, () => E.bed(Y, 3).status === 'bed'); const e = E.bed(Y, 3); const k = () => E.nextStep(Y, e).k;
  const seq = [k()]; a(Y, { type: 'ask', bed: 3, id: 'sx' }); seq.push(k()); a(Y, { type: 'ask', bed: 3, id: 'chart' }); seq.push(k());
  ok(seq.join() === 'hx0,hx1,dd0u', '119 送來的病人:提示依序是 問診 → 再多問 → 先寫第一印象(' + seq.join(' → ') + ')');
  a(Y, { type: 'ddx', bed: 3, p: { working: 's_acs', danger: ['stemi'] } });
  ok(k() === 'or0' && E.nextStep(Y, e).tab === 'or' && !e.orders.length && E.act(Y, { type: 'fast', bed: 3 }).err === 'unknown', '記錄鑑別診斷後:提示帶到醫囑分頁,但一項都不代開(已無代開動作)');
  ord(Y, 3, 'ecg', 'monitor'); ok(k() === 'pe1', '檢查開出去後:提示趁等結果做理學檢查'); a(Y, { type: 'exam', bed: 3, id: 'abd' }); ok(k() === 'wait' || k() === 'result', '做完理學檢查:提示等結果(可跳過時間)或看結果');
  until(Y, resulted(Y, 3, 'ecg')); ok(k() === 'result', '結果回來:提示先簽收判讀'); seeAll(Y, 3);
  ok(k() === 'dd1' && E.nextStep(Y, e).tab === 'dd', '看完結果:提示帶回鑑別診斷'); a(Y, { type: 'ddx', bed: 3, p: { working: 'stemi', danger: [] } });
  ok(k() === 'tx', '更新後還沒治療也沒會診:提示問「該給什麼治療、找哪一科」,不直接說答案');
  ord(Y, 3, 'asa', 'ticagrelor'); a(Y, { type: 'consult', bed: 3, svc: 'cv', urg: 'emergent', specific: true }); until(Y, () => e.consults[0].ri != null); a(Y, { type: 'seeConsult', bed: 3, i: 0 }); a(Y, { type: 'vitals', bed: 3 });
  ok(k() === 'dispo', '治療、會診、再評估都做了:提示帶到動向');
  const rw = a(Y, { type: 'submit', bed: 3, p: { working: 'stemi', danger: [], resp: 'partial', dispo: 'proc', esc: ['hemo', 'vf'], items: own(Y, 3, 'team') } }).result;
  ok(rw.pass, '照提示的順序自己開醫囑:四道門檻全過,心電圖在到院 10 分鐘內完成(' + (E.firstAt(e, 'ecg', Y.shift.clock) - e.ref) + ' 分)');
  const Z = E.newGame(); E.startStage(Z, 'clerk_practice'); const z = Z.shift.beds.find((x) => x.status === 'bed'); const c = OC.cases[z.caseId];
  for (const q of c.hx.slice(0, 2)) a(Z, { type: 'ask', bed: z.bed, id: q.id }); ok(E.nextStep(Z, z).k === 'pe0', '檢傷 3 級、自行就醫的病人:問診後先提示理學檢查');
  a(Z, { type: 'exam', bed: z.bed, id: Object.keys(c.pe)[0] }); a(Z, { type: 'ddx', bed: z.bed, p: { working: c.rules.dx.core[0], danger: c.rules.dx.must || [] } });
  ok(E.nextStep(Z, z).k === 'present' && E.nextStep(Z, z).tab === 'dp', 'Clerk:記錄鑑別診斷後提示直接帶到報告');
}

/* 未完成事項的負責人、收回交班 */
log('\n【測試 10】未完成事項的負責人不因狀態改變而消失、收回交班');
{
  const X = E.newGame(); X.prog = 3; X.rank = 'pgy'; E.startStage(X, 'pgy_day'); const e = E.bed(X, 1);
  ord(X, 1, 'cbc'); const o = e.orders.find((x) => x.id === 'cbc'); const k0 = E.pending(X, e, X.shift.clock).find((p) => p.uid === o.uid || p.key === 'o' + o.uid);
  ok(k0 && k0.key === 'o' + o.uid && k0.alt === 'r' + o.uid, '執行中的醫囑:鍵為 o' + o.uid + ',並帶有結果狀態的別名');
  const filled = { ['o' + o.uid]: { owner: 'night_md', when: 'res' } };   // 玩家在「執行中」時填好負責人
  until(X, resulted(X, 1, 'cbc')); const k1 = E.pending(X, e, X.shift.clock).find((p) => p.uid === o.uid);
  ok(k1.key === 'r' + o.uid && !filled[k1.key] && E.normItems(X, e, filled)[k1.key].owner === 'night_md', '結果回來後鍵變成 r' + o.uid + ':先前填的負責人會沿用(修正前會變成空白、被判為沒指定)');
  const items = Object.assign(own(X, 1, 'night_md'), filled); delete items['r' + o.uid];
  a(X, { type: 'handover', bed: 1, p: { items, esc: ['perit', 'fever'] } });
  ok(e.handed && e.ho.check.owned && o.owner === 'night_md', '用舊鍵送出交班:每一項仍判為已指定負責人,結果也會通知夜班');
  ok(E.act(X, { type: 'order', bed: 1, id: 'ua' }).err === 'closed', '交班後這一床不能再開醫囑');
  ok(a(X, { type: 'takeback', bed: 1 }).ok && !e.handed && !e.ho && o.owner === 'me' && a(X, { type: 'order', bed: 1, id: 'ua' }).ok, '班還沒結束:可以收回交班,負責人回到自己,繼續處理');
  a(X, { type: 'handover', bed: 1, p: { items: own(X, 1, 'night_md'), esc: ['perit', 'fever'] } }); ok(e.handed && e.ho.check.owned, '處理完再交一次:交班照常成立');
  until(X, () => X.shift.over); ok(E.act(X, { type: 'takeback', bed: 1 }).err === 'over', '班結束後不能再收回');
}

/* 交班時間到:不是遊戲結束 */
log('\n【測試 11】交班前提醒、時間到之後還能做什麼');
{
  const X = E.newGame(); E.startStage(X, 'first_call'); const e = E.bed(X, 3); const tm = () => X.shift.inbox.filter((m) => m.k === 'time');
  a(X, { type: 'wait', m: 8 }); ok(tm().length === 1 && tm()[0].zh.includes('10 分鐘'), '交班前 10 分鐘提醒一次(' + E.fmt(tm()[0].t) + ')');
  a(X, { type: 'wait', m: 5 }); ok(tm().length === 2 && tm()[1].zh.includes('5 分鐘'), '交班前 5 分鐘再提醒一次');
  a(X, { type: 'wait', m: 30 }); ok(X.shift.over && X.shift.clock === X.shift.end && tm().length === 3 && tm()[2].zh.includes('交班時間到'), '時間到:時鐘停在交班時刻,通知說明接下來能做什麼(只通知一次)');
  ok(E.act(X, { type: 'consult', bed: 3, svc: 'neuro', urg: 'emergent', specific: true }).err === 'over' && E.act(X, { type: 'order', bed: 3, id: 'ct_head' }).err === 'over', '時間到之後不能再打會診或開醫囑');
  const h1 = E.nextStep(X, e).k; seeAll(X, 3); ok((h1 === 'overRes' || h1 === 'over') && E.nextStep(X, e).k === 'over' && E.nextStep(X, e).tab === 'dp', '提示:有報告待簽收時先叫你簽收(時間到仍可簽收),之後帶到「動向」完成交班');
  ok(a(X, { type: 'handover', bed: 3, p: { q: 'none', items: {}, esc: [] } }).ok && E.canFinish(X) && E.finishStage(X).ok !== false && !!X.debrief, '時間到之後仍可交班並進入下班回顧(不是遊戲結束)');
}

/* 負責人指定不計入門檻 */
log('\n【測試 12】未完成事項的負責人只做回饋,不計入門檻');
{
  const X = E.newGame(); X.prog = 3; X.rank = 'pgy'; E.startStage(X, 'pgy_day'); const e = E.bed(X, 1); ord(X, 1, 'cbc');
  a(X, { type: 'handover', bed: 1, p: { items: own(X, 1, 'none'), esc: ['perit', 'fever'] } });
  ok(e.ho.check.ok && !e.ho.check.owned, '交班時項目寫「無人負責」:交班仍合格,只記錄為沒寫誰追');
  until(X, resulted(X, 1, 'cbc')); ok(!X.shift.inbox.some((m) => m.k === 'result' && m.bed === 1), '後果仍在:沒寫誰追的結果回來時不會主動通知');
  a(X, { type: 'takeback', bed: 1 }); a(X, { type: 'handover', bed: 1, p: { items: own(X, 1, 'night_md'), esc: [] } });
  ok(!e.ho.check.ok && e.ho.check.owned, '升級條件沒交代:交班不合格(這一項仍計入)');
  const Y = E.newGame(); Y.prog = 5; Y.rank = 'r'; E.startStage(Y, 'r_exam', { variant: 0 }); until(Y, () => E.bed(Y, 3).status === 'bed'); const y = E.bed(Y, 3);
  ord(Y, 3, 'ecg', 'monitor'); until(Y, resulted(Y, 3, 'ecg')); seeAll(Y, 3); ord(Y, 3, 'asa', 'ticagrelor'); a(Y, { type: 'consult', bed: 3, svc: 'cv', urg: 'emergent', specific: true }); a(Y, { type: 'vitals', bed: 3 }); ord(Y, 3, 'trop');
  const r = a(Y, { type: 'submit', bed: 3, p: { working: 'stemi', danger: [], resp: 'partial', dispo: 'proc', esc: ['hemo', 'vf'], items: own(Y, 3, 'none') } }).result; const it = r.gates[2].items.find((x) => x.info);
  ok(it && !it.ok && r.gates[2].ok && r.pass, '提交時仍有醫囑在跑、負責人寫「無人負責」:該項列出但標為不計入,門檻 3 與整床仍通過');
}

/* 前後測:0–100 分、成績單與重算驗證 */
log('\n【測試 13】前後測的評分與成績單驗證');
{
  const play = (stage, good) => { const X = E.newGame(); E.startStage(X, stage); const e = X.shift.beds[0], b = e.bed;
    if (stage === 'test_1') { if (good) { ord(X, b, 'ecg', 'monitor'); until(X, resulted(X, b, 'ecg')); seeAll(X, b); ord(X, b, 'asa', 'ticagrelor'); a(X, { type: 'consult', bed: b, svc: 'cv', urg: 'emergent', specific: true }); a(X, { type: 'vitals', bed: b }); }
      a(X, { type: 'submit', bed: b, p: good ? { working: 'stemi', danger: [], resp: 'partial', dispo: 'proc', esc: ['hemo', 'vf'], items: own(X, b, 'team') } : { working: 'gerd', danger: [], resp: 'improved', dispo: 'home', esc: [] } }); }
    else { a(X, { type: 'ask', bed: b, id: OC.cases[e.caseId].hx[0].id }); a(X, { type: 'wait', m: 3 }); a(X, { type: 'wait', m: 4 }); a(X, { type: 'submit', bed: b, p: { working: OC.cases[e.caseId].rules.dx.core[0], danger: OC.cases[e.caseId].rules.dx.must || [], resp: 'na', dispo: 'obs', esc: [] } }); }
    const sc = E.score(e.result); const log = X.shift.log.slice(); E.finishStage(X); return { stage, log, total: sc.total, sub: sc.parts, deb: X.debrief, prog: X.prog }; };
  const g1 = play('test_1', true), b1 = play('test_1', false), p2 = play('test_2'), p3 = play('test_3');
  ok(g1.total === 100 && g1.sub.join() === '30,30,20,20', '第 1 題(前壁 STEMI)完整處置:100 分(診斷 30、治療 30、再評估與動向 20、安全 20)');
  ok(b1.total < 40 && b1.sub[3] === 0 && b1.sub[0] === 0, '同一題當成胃食道逆流送回家:' + b1.total + ' 分,診斷 0、安全 0(' + b1.sub.join('/') + ')');
  ok(p2.total > 0 && p2.total < 100 && p2.sub[0] === 30 && p2.sub[1] < 30, '只說對診斷、沒做治療:診斷滿分、治療依達成比例給分(第 2 題 ' + p2.total + ' 分:' + p2.sub.join('/') + ')');
  ok(p2.log.filter((x) => x.type === 'wait').length === 1 && p2.log.find((x) => x.type === 'wait').m === 7 && g1.deb.log.length === g1.log.length && g1.prog === 0, '動作紀錄:連續等待合併成一筆;結束後紀錄保留在回顧資料;測驗不影響升階進度');
  const r1 = E.replay('test_1', g1.log); ok(r1.ok && r1.score.total === 100 && E.replay('test_1', b1.log).score.total === b1.total, '由動作紀錄重算:兩種玩法都得到與當場相同的分數');
  const total = Math.round((g1.total + p2.total + p3.total) / 3); const sheet = E.makeSheet({ who: 'T001', phase: 'pre', at: '2026-11-27', parts: [g1, p2, p3], total });
  const v = E.verifySheet(sheet); ok(v.ok && v.codeOk && v.scoresOk && v.total === total && v.who === 'T001' && v.phase === 'pre', '成績單驗證通過:檢查碼相符,三題重算分數與所載相同(總分 ' + total + ')');
  const body = JSON.parse(decodeURIComponent(sheet.split('.').slice(2).join('.'))); body.parts[1].total = 100; body.total = Math.round((g1.total + 100 + p3.total) / 3);
  const forged = 'OCED1.' + sheet.split('.')[1] + '.' + encodeURIComponent(JSON.stringify(body)); const vf = E.verifySheet(forged);
  ok(!vf.ok && !vf.codeOk && !vf.scoresOk && vf.parts[1].recomputed === p2.total, '只改分數:檢查碼不符,重算分數也與所載不同(重算仍是 ' + p2.total + ' 分)');
  const forged2 = E.makeSheet({ who: 'T001', phase: 'pre', at: '2026-11-27', parts: [g1, Object.assign({}, p2, { total: 100 }), p3], total: Math.round((g1.total + 100 + p3.total) / 3) }); const v2 = E.verifySheet(forged2);
  ok(!v2.ok && v2.codeOk && !v2.scoresOk, '連檢查碼一起重新產生、但動作紀錄沒變:檢查碼相符,仍因重算分數不同而驗證失敗');
  { const pb = (stage, b, f) => { const X = E.newGame(); E.startStage(X, stage); until(X, () => E.bed(X, b).status === 'bed'); f(X); const e = E.bed(X, b); const sc = E.score(e.result); return { stage, log: X.shift.log.slice(), total: sc.total, sub: sc.parts, used: X.shift.clock - X.shift.start }; };
    const B1 = pb('testb_1', 4, (X) => { ord(X, 4, 'ecg', 'opioid', 'bb', 'cta_chest', 'monitor'); a(X, { type: 'consult', bed: 4, svc: 'cvs', urg: 'emergent', specific: true }); until(X, () => E.bed(X, 4).orders.every((o) => o.st === 3)); seeAll(X, 4); a(X, { type: 'vitals', bed: 4 }); a(X, { type: 'submit', bed: 4, p: { working: 'dissection', danger: [], resp: 'partial', dispo: 'proc', esc: ['bp', 'hr'], items: own(X, 4, 'team') } }); });
    const B2 = pb('testb_2', 1, (X) => { ord(X, 1, 'cbc', 'ct_abd', 'opioid', 'npo', 'abx', 'fluids'); a(X, { type: 'consult', bed: 1, svc: 'gs', urg: 'urgent', specific: true }); until(X, () => E.bed(X, 1).orders.every((o) => o.st === 3)); seeAll(X, 1); a(X, { type: 'exam', bed: 1, id: 'abd' }); a(X, { type: 'vitals', bed: 1 }); a(X, { type: 'submit', bed: 1, p: { working: 'appendicitis', danger: [], resp: 'partial', dispo: 'ward', esc: ['perit', 'fever'], items: own(X, 1, 'team') } }); });
    const B3 = pb('testb_3', 2, (X) => { ord(X, 2, 'bvm', 'naloxone', 'monitor'); ask(X, 2, 'emt_glu', 'chart'); exam(X, 2, 'skin'); ord(X, 2, 'remove_patch'); a(X, { type: 'wait', m: 4 }); a(X, { type: 'vitals', bed: 2 }); a(X, { type: 'submit', bed: 2, p: { working: 'opioid', danger: [], resp: 'partial', dispo: 'icu', esc: ['rr', 'gcs'], items: own(X, 2, 'team') } }); });
    ok(B1.total === 100 && B2.total === 100 && B3.total === 100 && Math.max(B1.used, B2.used, B3.used) <= 150, 'B 卷(後測:主動脈剝離、闌尾炎、鴉片類中毒)三題完整處置都拿得到 100 分,且在 150 分鐘時限內(' + [B1.used, B2.used, B3.used].join('、') + ' 分)');
    const sb = E.makeSheet({ who: 'T001', phase: 'post', at: '2026-11-28', parts: [B1, B2, B3], total: 100 }); const vb = E.verifySheet(sb);
    ok(vb.ok && vb.form === 'B' && v.form === 'A', '成績單會記錄並驗證是哪一卷:前測 A 卷、後測 B 卷');
    ok(E.verifySheet(E.makeSheet({ who: 'x', phase: 'post', at: '', parts: [B1, p2, B3], total: 85 })).why === 'format', '把兩卷的題目混在一張成績單:不接受');
    const A2 = E.stage('test_2').beds[0].c, Bc = E.TEST_FORMS.B.map((id) => E.stage(id).beds[0].c), Ac = E.TEST_FORMS.A.map((id) => E.stage(id).beds[0].c);
    ok(Ac.every((c) => !Bc.includes(c)) && A2 === 'abd_perf', '兩卷沒有重複的病例(A:' + Ac.join('、') + ';B:' + Bc.join('、') + ')');
    ok(E.replay('test_1', [{ type: 'submit', bed: 3, p: { working: 'stemi', dispo: 'nowhere' } }]).err === 'replay', '動作紀錄裡出現不存在的動向代碼:重算回報錯誤,不會當掉'); }
  ok(!E.verifySheet('hello').ok && E.verifySheet('hello').why === 'format', '不是成績單的文字:回報格式錯誤');
  const Y = E.newGame(); Y.overrides = { cp_stemi: { dx: { core: ['gerd'] }, tx: [] } }; E.startStage(Y, 'test_1'); ok(E.caseOf(Y, Y.shift.beds[0]).rules.dx.core[0] === 'stemi', '測驗關固定用預設規則,不受教師頁面的規則覆寫影響');
}

/* 成就 */
log('\n【測試 14】成就');
{
  const X = E.newGame(); X.prog = 5; X.rank = 'r'; E.startStage(X, 'r_exam', { variant: 0 }); until(X, () => E.bed(X, 3).status === 'bed');
  ord(X, 3, 'ecg', 'monitor'); until(X, resulted(X, 3, 'ecg')); const o = E.bed(X, 3).orders.find((x) => x.id === 'ecg'); a(X, { type: 'see', bed: 3, uid: o.uid, read: OC.VIS[E.visOf(E.bed(X, 3), o)].ans }); seeAll(X, 3);
  ord(X, 3, 'asa', 'ticagrelor'); a(X, { type: 'consult', bed: 3, svc: 'cv', urg: 'emergent', specific: true }); a(X, { type: 'vitals', bed: 3 });
  a(X, { type: 'submit', bed: 3, p: { working: 'stemi', danger: [], resp: 'partial', dispo: 'proc', esc: ['hemo', 'vf'], items: own(X, 3, 'team') } });
  for (const e of X.shift.beds) if (!e.closed) a(X, { type: 'submit', bed: e.bed, p: { working: OC.cases[e.caseId].dxOpts[0], danger: [], resp: 'na', dispo: 'obs', esc: [] } });
  E.finishStage(X); const got = X.debrief.ach;
  ok(got.includes('ecg10') && !got.includes('first') && !got.includes('floor') && !got.includes('eye'), '有一床沒過的班:拿到「十分鐘心電圖」,拿不到「第一次通關」「掌控全場」;只判讀一張也拿不到「好眼力」(' + got.join('、') + ')');
  const again = E.achCheck(X, X.debrief); ok(again.length === 0 && X.ach.ecg10 === 1, '同一項成就只會獲得一次');
  const Z = E.newGame(); E.startStage(Z, 'clerk_practice'); const z = Z.shift.beds[0], c = OC.cases[z.caseId]; for (const q of c.hx.filter((x) => x.k)) a(Z, { type: 'ask', bed: z.bed, id: q.id });
  a(Z, { type: 'submit', bed: z.bed, p: { working: c.rules.dx.core[0], danger: c.rules.dx.must || [], next: c.rules.tx[0].w.next[0], keys: E.findings(Z, z).filter((f) => f.k).map((f) => f.fid) } }); E.finishStage(Z);
  ok(Z.debrief.pass && Z.debrief.ach.includes('first') && Z.debrief.ach.includes('focus'), '只問關鍵問題就通過序章:獲得「第一次通關」「問到重點」(' + Z.debrief.ach.join('、') + ')');
  Z.tests = { pre: { total: 20 }, post: { total: 55 } }; ok(E.achCheck(Z, null).join() === 'gain', '後測高於前測:獲得「有進步」');
  const T = E.newGame(); E.startStage(T, 'test_1'); a(T, { type: 'submit', bed: 3, p: { working: 'stemi', danger: [], resp: 'partial', dispo: 'proc', esc: ['hemo', 'vf'] } }); E.finishStage(T);
  ok(T.debrief.ach.length === 0 && !T.ach, '前後測的題目不會發成就(測驗只看分數)');
  ok(E.ACH.every((x) => x.n[0] && x.n[1] && x.d[0] && x.d[1] && x.ic) && new Set(E.ACH.map((x) => x.id)).size === E.ACH.length, E.ACH.length + ' 項成就都有中英名稱與說明,代號不重複');
}

/* 出處查證 */
log('\n【測試 15】出處待補或未能查證的規則不計入門檻');
{
  const all = []; for (const id in OC.cases) for (const g of ['tx', 're', 'crit']) for (const r of OC.cases[id].rules[g] || []) if (r.src) all.push(Object.assign({ id, g }, r));
  const bad = all.filter((r) => (r.ev === 'none' || r.ev === 'nv') && r.st !== 'pending');
  ok(OC.EVN_MISS.length === 0 && bad.length === 0, '查證標記都對得上規則;標為「出處待補」或「未能查證」的 ' + all.filter((r) => r.ev === 'none' || r.ev === 'nv').length + ' 條全部是待審、不計入門檻');
  ok(all.every((r) => OC.REFS[r.src]) && Object.keys(OC.REFS).every((k) => OC.REFREAD[k] || k === 'R1' || OC.REFREAD[k]), '每條規則的出處代號都存在;每份出處都記錄了讀到的範圍');
  const X = E.newGame(); X.prog = 3; X.rank = 'pgy'; E.startStage(X, 'testb_2'); ord(X, 1, 'cbc', 'ct_abd', 'opioid'); a(X, { type: 'consult', bed: 1, svc: 'gs', urg: 'urgent', specific: true }); until(X, () => E.bed(X, 1).orders.every((o) => o.st === 3)); seeAll(X, 1); a(X, { type: 'vitals', bed: 1 });
  const r = a(X, { type: 'submit', bed: 1, p: { working: 'appendicitis', danger: [], resp: 'partial', dispo: 'ward', esc: ['perit', 'fever'], items: own(X, 1, 'team') } }).result; const npo = r.gates[1].items.find((x) => x.l[0].startsWith('禁食')), reex = r.gates[2].items.find((x) => x.l[0].includes('重做腹部檢查'));
  ok(npo && !npo.pending && !npo.ok && npo.src === 'R30' && reex && !reex.pending && !reex.ok && !r.pass && E.score(r).total < 100, '補上公開來源後恢復計分:闌尾炎沒開禁食、止痛後沒重做腹部檢查,兩項都算沒做到,這一床不過(' + E.score(r).total + ' 分)');
  const left = all.filter((x) => x.ev === 'none').map((x) => x.id + ':' + x.l[0]);
  ok(left.length === 2 && all.filter((x) => x.ev === 'none').every((x) => x.st === 'pending'), '讀過原文後仍沒有依據、維持不計分的只剩 2 條(' + left.join(';') + ')');
  const D = E.newGame(); D.prog = 4; D.rank = 'pgy'; E.startStage(D, 'pgy_exam', { variant: 1 }); ord(D, 4, 'heparin'); a(D, { type: 'wait', m: 6 }); const rd = a(D, { type: 'submit', bed: 4, p: { working: 'dissection', danger: [], resp: 'worse', dispo: 'icu', esc: ['bp', 'hr'] } }).result;
  ok(!rd.gates[3].ok && rd.gates[3].items.some((x) => x.src === 'R24' && !x.pending), '疑似主動脈剝離給抗凝:改引用實際讀到的來源(R24)後仍是計入的重大錯誤');
}

/* 腦中風:對照台灣 2025 指引後的規則 */
log('\n【測試 16】腦中風規則改引台灣 2025 指引');
{
  const R = OC.cases.first_stroke.rules; const bp = R.tx.find((x) => x.l[1].includes('above 185/110'));
  ok(bp && bp.src === 'R36' && bp.st !== 'pending' && OC.REFS.R36 && OC.REFS.R35 && OC.ORD.lysis.dsrc === 'R35', '「血壓高於 185/110 時先降壓再溶栓」改引台灣 2025 指引並計入門檻;溶栓劑量備註引用台灣 2026 年 TNK 共識');
  const run = (withBb) => { const X = E.newGame(); E.startStage(X, 'first_call'); a(X, { type: 'ask', bed: 3, id: 'lkw' }); ord(X, 3, 'poc_glu'); a(X, { type: 'handover', bed: 3, p: { q: 'ct_neuro', items: {}, esc: ['neuro', 'ct'] } }); until(X, () => X.shift.over); E.finishStage(X);
    E.startStage(X, 'first_night'); const e = E.bed(X, 3); if (!e.orders.some((o) => o.id === 'ct_head')) ord(X, 3, 'ct_head'); until(X, resulted(X, 3, 'ct_head')); seeAll(X, 3); a(X, { type: 'consult', bed: 3, svc: 'neuro', urg: 'emergent', specific: true }); until(X, () => X.shift.clock - e.arr >= 72); a(X, { type: 'vitals', bed: 3 });
    if (withBb) { ord(X, 3, 'bb'); until(X, () => e.orders.find((o) => o.id === 'bb').st === 3); a(X, { type: 'wait', m: 6 }); a(X, { type: 'vitals', bed: 3 }); }
    ord(X, 3, 'lysis'); until(X, () => e.orders.find((o) => o.id === 'lysis').st === 3); a(X, { type: 'exam', bed: 3, id: 'neuro' }); seeAll(X, 3);
    return { r: a(X, { type: 'submit', bed: 3, p: { working: 'stroke', danger: [], resp: 'partial', dispo: 'icu', esc: ['neuro', 'ct'], items: own(X, 3, 'team') } }).result, bpAtLysis: E.vitalsAt(X, e, e.orders.find((o) => o.id === 'lysis').t0).sbp }; };
  const A = run(true), B = run(false); const item = (r) => r.gates[1].items.find((x) => x.l[1].includes('above 185/110'));
  ok(item(A.r).ok && A.bpAtLysis < 185 && A.r.gates[1].ok, '先降壓(收縮壓 ' + A.bpAtLysis + ')再溶栓:治療門檻通過');
  ok(!item(B.r).ok && B.bpAtLysis > 185 && !B.r.gates[1].ok && !B.r.pass, '收縮壓 ' + B.bpAtLysis + ' 沒降壓就溶栓:治療門檻不過(這一條以前是待審、不計分)');
}

/* 腦中風:對照 AHA/ASA 2026 全文後 */
log('\n【測試 17】腦中風規則對照 AHA/ASA 2026 全文');
{
  const R = OC.cases.first_stroke.rules; const all = R.tx.concat(R.re, R.crit); const ap = R.tx.find((x) => x.l[1].includes('No antiplatelets'));
  ok(all.every((x) => x.src === 'R34' || x.src === 'R36') && all.every((x) => x.st !== 'pending') && OC.REFS.R34[0].includes('57:e316'), '腦中風題 11 條規則全部引用台灣 2025 指引或 AHA/ASA 2026 指引,沒有待審的;不再引用 2019 年版');
  const X = E.newGame(); E.startStage(X, 'first_call'); a(X, { type: 'ask', bed: 3, id: 'lkw' }); ord(X, 3, 'poc_glu'); a(X, { type: 'handover', bed: 3, p: { q: 'ct_neuro', items: {}, esc: ['neuro', 'ct'] } }); until(X, () => X.shift.over); E.finishStage(X);
  E.startStage(X, 'first_night'); const e = E.bed(X, 3); if (!e.orders.some((o) => o.id === 'ct_head')) ord(X, 3, 'ct_head'); until(X, resulted(X, 3, 'ct_head')); seeAll(X, 3); a(X, { type: 'consult', bed: 3, svc: 'neuro', urg: 'emergent', specific: true }); until(X, () => X.shift.clock - e.arr >= 72); a(X, { type: 'vitals', bed: 3 });
  ord(X, 3, 'bb'); until(X, () => e.orders.find((o) => o.id === 'bb').st === 3); a(X, { type: 'wait', m: 6 }); a(X, { type: 'vitals', bed: 3 }); ord(X, 3, 'lysis', 'asa'); until(X, () => e.orders.every((o) => o.st === 3)); a(X, { type: 'exam', bed: 3, id: 'neuro' }); seeAll(X, 3);
  const r = a(X, { type: 'submit', bed: 3, p: { working: 'stroke', danger: [], resp: 'partial', dispo: 'icu', esc: ['neuro', 'ct'], items: own(X, 3, 'team') } }).result; const it = r.gates[1].items.find((x) => x.l[1].includes('No antiplatelets'));
  ok(ap && ap.st !== 'pending' && it && !it.ok && !it.pending && !r.gates[1].ok, '溶栓的同時加開 aspirin:治療門檻不過(這一條以前是待審,現在依 AHA/ASA 2026 表 7 計分)');
}

/* 每關分數、星等與最佳紀錄 */
log('\n【測試 18】每關分數、星等與最佳紀錄');
{
  const Z = E.newGame(); E.startStage(Z, 'clerk_practice'); let z = Z.shift.beds[0], c = OC.cases[z.caseId];
  a(Z, { type: 'submit', bed: z.bed, p: { working: c.dxOpts.find((d) => !c.rules.dx.core.includes(d)), danger: [], next: 'home', keys: [] } }); E.finishStage(Z);
  ok(!Z.debrief.pass && Z.debrief.stars === 0 && Z.best.clerk_practice.stars === 0 && Z.debrief.prevBest === null, '沒過關:0 星,分數 ' + Z.debrief.score + ',仍記錄為目前最佳');
  const low = Z.debrief.score; E.startStage(Z, 'clerk_practice'); z = Z.shift.beds[0]; for (const q of c.hx.filter((x) => x.k)) a(Z, { type: 'ask', bed: z.bed, id: q.id });
  a(Z, { type: 'submit', bed: z.bed, p: { working: c.rules.dx.core[0], danger: c.rules.dx.must || [], next: c.rules.tx[0].w.next[0], keys: E.findings(Z, z).filter((f) => f.k).map((f) => f.fid) } }); E.finishStage(Z);
  ok(Z.debrief.pass && Z.debrief.score === 100 && Z.debrief.stars === 3 && Z.debrief.prevBest.score === low && Z.best.clerk_practice.score === 100 && Z.best.clerk_practice.stars === 3, '重玩並完整作答:100 分、三星,最佳紀錄由 ' + low + ' 更新為 100');
  const T = E.newGame(); E.startStage(T, 'test_1'); a(T, { type: 'submit', bed: 3, p: { working: 'stemi', danger: [], resp: 'partial', dispo: 'proc', esc: ['hemo', 'vf'] } }); E.finishStage(T);
  ok(!(T.best || {}).test_1, '前後測不記入每關最佳紀錄(測驗有自己的成績單)');
}

/* 規則資料健全性 */
/* 前後測的毒物題(每卷第 4、5 題) */
log('\n【測試 19】前後測的四個毒物病例');
{
  const con = (X, b, svc, urg) => a(X, { type: 'consult', bed: b, svc, urg: urg || 'emergent', specific: true });
  const run = (stage, f) => { const X = E.newGame(); E.startStage(X, stage); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
    const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { stage, log: X.shift.log.slice(), total: sc.total, sub: sc.parts, pass: e.result.pass, used: X.shift.clock - X.shift.start, crit: !e.result.gates[3].ok }; };
  const allDone = (X, b) => until(X, () => E.bed(X, b).orders.every((o) => o.st === 3));
  const GOOD = {
    test_4: (X, b) => { ord(X, b, 'o2', 'decon', 'atropine', 'monitor', 'che'); ask(X, b, 'scene'); exam(X, b, 'chest', 'heent'); con(X, b, 'tox'); ord(X, b, 'pam'); a(X, { type: 'wait', m: 8 }); a(X, { type: 'vitals', bed: b }); exam(X, b, 'chest'); return { working: 'op', resp: 'partial', dispo: 'icu', esc: ['sec', 'weak'] }; },
    test_5: (X, b) => { ask(X, b, 'amount', 'intent'); ord(X, b, 'apap_lv', 'chem'); con(X, b, 'psy', 'urgent'); allDone(X, b); seeAll(X, b); ord(X, b, 'nac'); a(X, { type: 'wait', m: 9 }); return { working: 'apap', resp: 'partial', dispo: 'ward', esc: ['liver', 'leave'] }; },
    testb_4: (X, b) => { ord(X, b, 'ecg', 'monitor'); ask(X, b, 'scene'); allDone(X, b); seeAll(X, b); ord(X, b, 'bicarb'); a(X, { type: 'wait', m: 9 }); ord(X, b, 'ecg'); allDone(X, b); seeAll(X, b); a(X, { type: 'vitals', bed: b }); return { working: 'tca', resp: 'partial', dispo: 'icu', esc: ['qrs', 'sz'] }; },
    testb_5: (X, b) => { ask(X, b, 'heater', 'house', 'faint', 'lmp'); ord(X, b, 'o2_100', 'cohb', 'ecg', 'trop', 'upt'); con(X, b, 'hbo', 'urgent'); allDone(X, b); seeAll(X, b); exam(X, b, 'neuro'); a(X, { type: 'vitals', bed: b }); return { working: 'co', resp: 'partial', dispo: 'proc', esc: ['neuro', 'home'] }; } };
  const g = {}; for (const k in GOOD) g[k] = run(k, GOOD[k]);
  ok(Object.keys(g).every((k) => g[k].total === 100 && g[k].pass) && Math.max(...Object.keys(g).map((k) => g[k].used)) <= 150, '四題完整處置都拿得到 100 分且在時限內(有機磷 ' + g.test_4.used + '、acetaminophen ' + g.test_5.used + '、三環抗憂鬱劑 ' + g.testb_4.used + '、一氧化碳 ' + g.testb_5.used + ' 分)');
  ok(Object.keys(g).every((k) => { const r = E.replay(k, g[k].log); return r.ok && r.score.total === 100; }), '四題都能由動作紀錄重算出相同分數');
  const b4 = run('test_4', (X, b) => { ord(X, b, 'o2'); a(X, { type: 'wait', m: 20 }); return { working: 'chf', resp: 'na', dispo: 'ward', esc: ['lab'] }; });
  ok(b4.total < 40 && b4.sub[0] === 0 && !b4.pass, '有機磷當成肺水腫、沒除污沒給 atropine、等膽鹼酯酶報告:' + b4.total + ' 分,不過');
  const b5 = run('test_5', (X, b) => { ask(X, b, 'amount'); ord(X, b, 'chem'); return { working: 'apap', resp: 'improved', dispo: 'home', esc: ['well'] }; });
  ok(b5.sub[0] === 30 && b5.sub[3] === 0 && b5.crit && !b5.pass, 'Acetaminophen 過量診斷對、但沒抽濃度就因肝指數正常讓病人返家:診斷滿分、安全 0 分(' + b5.total + ' 分)');
  const c4 = run('testb_4', (X, b) => { ord(X, b, 'ecg', 'monitor', 'flumazenil'); allDone(X, b); seeAll(X, b); ord(X, b, 'bicarb'); a(X, { type: 'wait', m: 6 }); a(X, { type: 'vitals', bed: b }); return { working: 'tca', resp: 'partial', dispo: 'icu', esc: ['qrs', 'sz'] }; });
  ok(c4.sub[1] === 30 && c4.sub[3] === 0 && !c4.pass, '三環抗憂鬱劑:其他都做對,但加開 flumazenil → 列為重大安全錯誤,安全 0 分、不過(' + c4.total + ' 分)');
  const c4p = run('testb_4', (X, b) => { ord(X, b, 'ecg', 'monitor'); allDone(X, b); seeAll(X, b); ord(X, b, 'bicarb', 'physo'); a(X, { type: 'wait', m: 8 }); a(X, { type: 'vitals', bed: b }); return { working: 'tca', resp: 'partial', dispo: 'icu', esc: ['qrs', 'sz'] }; });
  ok(c4p.sub[1] === 30 && c4p.sub[3] === 0 && !c4p.pass, '三環抗憂鬱劑:看到抗膽鹼症候群合併譫妄就給 physostigmine → 依解毒劑儲備網列為重大安全錯誤(' + c4p.total + ' 分)');
  const c5 = run('testb_5', (X, b) => { ord(X, b, 'cbc'); return { working: 'age', resp: 'improved', dispo: 'home', esc: ['spo2'] }; });
  ok(c5.total < 20 && c5.crit, '一氧化碳當成腸胃炎、看血氧 99% 就讓病人回同一個家:' + c5.total + ' 分,列為重大安全錯誤');
  const c5b = run('testb_5', (X, b) => { ask(X, b, 'heater'); ord(X, b, 'o2_100', 'cohb'); allDone(X, b); seeAll(X, b); a(X, { type: 'vitals', bed: b }); return { working: 'co', resp: 'partial', dispo: 'obs', esc: ['neuro'] }; });
  ok(c5b.sub[0] === 30 && c5b.sub[1] > 0 && c5b.sub[1] < 30, '一氧化碳診斷對、給氧也測了 COHb,但沒查心臟、沒驗孕、沒討論高壓氧:治療依比例給分(' + c5b.sub[1] + '/30)');
  ok(E.TEST_TRACKS.gen.A.length === 3 && E.TEST_TRACKS.gen.B.length === 3 && E.TEST_TRACKS.tox.A.map((id) => E.stage(id).beds[0].c).join() === 'tox_op,tox_apap,tox_bb,tox_meoh,tox_snake_h' && E.TEST_TRACKS.tox.B.map((id) => E.stage(id).beds[0].c).join() === 'tox_tca,tox_co,tox_ccb,tox_sal,tox_snake_n' && /共 5 題/.test(E.stage('test_4').n[0]) && /共 3 題/.test(E.stage('test_1').n[0]), '毒物獨立成一組測驗:一般急症每卷 3 題、毒物每卷 5 題(A:有機磷、acetaminophen、乙型阻斷劑、甲醇、赤尾鮐;B:三環抗憂鬱劑、一氧化碳、鈣離子通道阻斷劑、水楊酸、雨傘節)');
  const toxIds = ['tox_op', 'tox_apap', 'tox_tca', 'tox_co']; const toxAll = Object.keys(OC.cases).filter((k) => k.startsWith('tox_'));
  ok(OC.stages.filter((s) => s.demo).length === 10 && OC.stages.filter((s) => s.demo).every((s) => s.kind === 'practice' && !s.quick && !s.test) && OC.stages.filter((s) => !s.test && !s.demo).every((s) => (s.beds || []).concat(...(s.variants || [])).every((d) => !toxAll.includes(d.c))) && toxAll.length === 10, '十個毒物病例只出現在前後測與教師頁的展示關,不在任何練習關、考核或一床快診裡');
  const rs = toxIds.reduce((acc, id) => acc.concat(['tx', 're', 'crit'].reduce((x, gk) => x.concat(OC.cases[id].rules[gk] || []), [])), []);
  ok(rs.every((r) => OC.REFS[r.src] && OC.REFREAD[r.src]) && rs.filter((r) => r.st === 'pending').length === 4 && rs.filter((r) => r.st === 'pending' && /10 minutes/.test(r.l[1])).length === 3 && rs.some((r) => r.st === 'pending' && /oxime/.test(r.l[1])), '毒物題 ' + rs.length + ' 條規則都有讀過原文的出處;不計分的是 3 條「10 分鐘內」的時間門檻(遊戲設定)與 oxime(療效證據不一致)');
  // 成績單:5 題的新格式,與舊版 3 題格式都能驗證
  const three = ['test_1', 'test_2', 'test_3'].map((st) => { const X = E.newGame(); E.startStage(X, st); const b = X.shift.beds[0].bed; a(X, { type: 'submit', bed: b, p: { working: OC.cases[X.shift.beds[0].caseId].rules.dx.core[0], danger: [], resp: 'na', dispo: 'obs', esc: [] } }); return { stage: st, log: X.shift.log.slice(), total: E.score(E.bed(X, b).result).total }; });
  const five = three.concat([g.test_4, g.test_5]); const avg = (xs) => Math.round(xs.reduce((s2, p) => s2 + p.total, 0) / xs.length);
  const v5 = E.verifySheet(E.makeSheet({ who: 'T9', phase: 'pre', at: '2026-12-01', parts: five, total: avg(five) })), v3 = E.verifySheet(E.makeSheet({ who: 'T9', phase: 'pre', at: '2026-11-27', parts: three, total: avg(three) }));
  const v2 = E.verifySheet(E.makeSheet({ who: 'T9', phase: 'pre', at: '2026-12-01', parts: [g.testb_4, g.testb_5], total: 100 }));
  ok(v2.ok && v2.track === 'tox2' && v2.form === 'B' && v2.phase === 'pre' && v3.ok && v3.track === 'gen' && v3.form === 'A' && v5.ok && v5.track === 'all', '舊格式仍可驗證但另外標示:毒物只有兩題時的成績單(tox2)、五題合併格式(all);不會和五題的毒物成績混在一起統計');
  ok(E.verifySheet(E.makeSheet({ who: 'x', phase: 'post', at: '', parts: three.concat([g.testb_4, g.testb_5]), total: 50 })).why === 'format', '把 A 卷前三題接上 B 卷的毒物題:不接受');
  const Y = E.newGame(); Y.toxTests = { pre: { total: 40, parts: [{ total: 30 }, { total: 50 }] }, post: { total: 83, parts: [{ total: 85 }, { total: 80 }] } }; const got = E.achCheck(Y, null);
  const Z = E.newGame(); Z.toxTests = { post: { total: 85, parts: [{ total: 100 }, { total: 70 }] } };
  ok(got.includes('tox') && got.includes('gain') && !E.achCheck(Z, null).includes('tox'), '後測兩題毒物都 80 分以上:獲得「解毒有方」;有一題 70 分則沒有');
}

/* 今日一床與連續天數 */
log('\n【測試 20】今日一床、連續天數、一床快診');
{
  const q = OC.stages.filter((s) => s.quick); const tc = OC.stages.filter((s) => s.test).map((s) => s.beds[0].c);
  ok(q.length >= 8 && q.every((s) => s.beds.length === 1 && !tc.includes(s.beds[0].c) && s.kind === 'practice' && s.free), '一床快診題庫 ' + q.length + ' 題,每題一床,沒有任何一題是前後測的病例');
  ok(q.every((s) => { const X = E.newGame(); const r = E.startStage(X, s.id); return r.ok && X.shift.beds[0].status === 'bed' && E.nextStep(X, X.shift.beds[0]).k; }), '每一題都能單獨開班,病人已在床上,護理師有第一步提示');
  ok(new Set([0, 1, 2, 3, 4, 5, 6].map((d) => E.dailyStage(20000 + d))).size === Math.min(7, q.length) && E.dailyStage(20000) === E.dailyStage(20000 + q.length), '今日一床每天換一題,同一天固定同一題');
  ok(E.quickPool('clerk').length >= 3 && E.quickPool('clerk').every((x) => x.rank === 'clerk') && E.quickPool('pgy').length > E.quickPool('clerk').length && E.quickPool('vs').length === q.length && E.stage(E.dailyStage(20001, 'clerk')).rank === 'clerk', '今日一床只出不高於目前職級的題目(Clerk ' + E.quickPool('clerk').length + ' 題、PGY ' + E.quickPool('pgy').length + ' 題、R ' + E.quickPool('r').length + ' 題、VS ' + E.quickPool('vs').length + ' 題)');
  const X = E.newGame(); X.rank = 'vs'; const day = 20500; const id = E.dailyStage(day, 'vs');
  E.dayMark(X, day, 'pgy_day', true, 80); ok(E.streak(X, day) === 1 && !X.days.daily[day] && X.days.dn === 0, '完成任一班:連續天數 1;不是今日那一題就不算今日一床');
  E.dayMark(X, day, id, true, 88); E.dayMark(X, day, id, false, 60); ok(X.days.daily[day].score === 88 && X.days.daily[day].pass && X.days.dn === 1 && E.streak(X, day) === 1, '同一天重玩今日一床:保留較高分,次數與連續天數都不重複計算');
  { const F = E.newGame(); const fid = E.dailyStage(20600, F.rank); E.dayMark(F, 20600, fid, false, 55); const n0 = F.days.dn; E.dayMark(F, 20600, fid, true, 82); ok(n0 === 0 && F.days.dn === 1 && F.days.daily[20600].pass && F.days.daily[20600].score === 82, '今日一床沒通過不算完成;同一天重玩通過後才算一次'); }
  E.dayMark(X, day + 1, null, true, 0); const got = E.dayMark(X, day + 2, E.dailyStage(day + 2, 'vs'), true, 90);
  ok(E.streak(X, day + 2) === 3 && got.includes('streak3') && E.streak(X, day + 3) === 3 && E.streak(X, day + 4) === 0, '連續三天:獲得「連三天」;隔天還沒玩仍顯示 3,再隔一天就歸零');
  E.dayMark(X, day + 6, null, true, 0); ok(X.days.n === 1 && X.days.best === 3, '中斷後重新從 1 算起,最長紀錄保留 3');
  const W = E.newGame(); let g5 = []; for (let i = 0; i < 5; i++) g5 = E.dayMark(W, 21000 + i * 3, E.dailyStage(21000 + i * 3, W.rank), true, 70); ok(g5.includes('daily5') && W.days.n === 1, '累計五次今日一床(不必連續):獲得「每日一床 ×5」');
  { const P = E.newGame(); E.startStage(P, 'quick_cp_evolving'); const b = P.shift.beds[0].bed; a(P, { type: 'submit', bed: b, p: { working: 'gerd', danger: [], resp: 'improved', dispo: 'home', esc: [] } }); const prog = P.prog; E.finishStage(P); ok(P.prog === prog && P.best.quick_cp_evolving && P.debrief.stars === 0, '一床快診有自己的最佳紀錄,不影響升階進度'); }
}

/* 毒物前後測:卷別交錯與批次統計 */
log('\n【測試 21】毒物測驗的卷別交錯、批次驗證與統計');
{
  const ids = Array.from({ length: 40 }, (_, i) => 'T' + String(i + 1).padStart(3, '0')); const nA = ids.filter((x) => E.toxOrder(x) === 'A').length;
  ok(nA === 20 && E.toxOrder('T001') === E.toxOrder(' t001 ') && E.toxOrder('T001') !== E.toxOrder('T002'), '依編號分配先做哪一卷:40 個連號剛好 20 人先 A、20 人先 B;同一編號(不分大小寫與空白)結果固定');
  ok(Math.abs(E.pT(2.776, 4) - 0.05) < 0.0005 && Math.abs(E.pT(2.228, 10) - 0.05) < 0.0005 && Math.abs(E.pT(1.96, 100000) - 0.05) < 0.0005, 't 分布雙尾 p 值與查表值相符(df 4、10 與大樣本的 5% 臨界值)');
  const ps = E.pairedStats([50, 60, 55, 70, 65], [60, 72, 58, 80, 70]);
  ok(ps.n === 5 && ps.meanDiff === 8 && Math.abs(ps.sdDiff - 3.8079) < 0.001 && Math.abs(ps.t - 4.6978) < 0.001 && Math.abs(ps.p - 0.0093) < 0.0005 && Math.abs(ps.ci[0] - 3.272) < 0.01 && Math.abs(ps.ci[1] - 12.728) < 0.01 && Math.abs(ps.dz - 2.101) < 0.001, '成對 t 檢定對照手算:平均進步 8、標準差 3.81、t(4) = 4.70、p = 0.009、95% 信賴區間 3.27 ~ 12.73、dz = 2.10');
  const w = E.pairedStats([10, 20, 30, 40, 50, 60, 70, 80], [12, 19, 35, 44, 50, 66, 77, 78]).w;
  ok(w.n === 7 && w.wPlus === 24.5 && w.wMinus === 3.5 && w.p > 0.05 && w.p < 0.12, 'Wilcoxon 符號等級:差值為 0 的不計、同分取平均等級(W+ = 24.5、W− = 3.5、n = 7)');
  ok(E.pairedStats([70], [80]).t == null && E.pairedStats([70, 70], [80, 80]).t == null, '只有一對、或每個人進步都一樣(標準差 0)時不硬算檢定');
  // 由實際作答產生成績單:三個人,兩種卷別順序
  const con = (X, b, svc, urg) => a(X, { type: 'consult', bed: b, svc, urg: urg || 'emergent', specific: true }); const allDone = (X, b) => until(X, () => E.bed(X, b).orders.every((o) => o.st === 3));
  const play = (stage, f) => { const X = E.newGame(); E.startStage(X, stage); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b }); const p = f ? f(X, b) : { working: OC.cases[X.shift.beds[0].caseId].rules.dx.core[0], resp: 'na', dispo: 'obs', esc: [] }; a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); return { stage, log: X.shift.log.slice(), total: E.score(E.bed(X, b).result).total }; };
  const good = { test_4: (X, b) => { ord(X, b, 'o2', 'decon', 'atropine', 'monitor', 'pam', 'che'); ask(X, b, 'scene'); exam(X, b, 'chest'); con(X, b, 'tox'); a(X, { type: 'wait', m: 8 }); a(X, { type: 'vitals', bed: b }); return { working: 'op', resp: 'partial', dispo: 'icu', esc: ['sec', 'weak'] }; },
    testb_5: (X, b) => { ask(X, b, 'heater'); ord(X, b, 'o2_100', 'cohb', 'ecg', 'trop', 'upt'); con(X, b, 'hbo', 'urgent'); allDone(X, b); seeAll(X, b); a(X, { type: 'vitals', bed: b }); return { working: 'co', resp: 'partial', dispo: 'proc', esc: ['neuro', 'home'] }; } };
  const P = {}; for (const id of E.TEST_TRACKS.tox.A.concat(E.TEST_TRACKS.tox.B)) P[id] = { lo: play(id), hi: good[id] ? play(id, good[id]) : null };
  const sheet = (who, phase, form, lv, at) => { const parts = E.TEST_TRACKS.tox[form].map((id, i) => P[id][lv[i]]); return E.makeSheet({ who, phase, at, parts, total: Math.round(parts.reduce((s2, p) => s2 + p.total, 0) / parts.length) }); };
  const hiA = ['hi', 'lo', 'lo', 'lo', 'lo'], hiB = ['lo', 'hi', 'lo', 'lo', 'lo'], lo = ['lo', 'lo', 'lo', 'lo', 'lo'];
  const S1 = [sheet('T001', 'pre', 'B', lo, '2026-12-01 09:00'), sheet('T001', 'post', 'A', hiA, '2026-12-20 09:00'), sheet('T002', 'pre', 'A', lo, '2026-12-01 09:10'), sheet('T002', 'post', 'B', hiB, '2026-12-20 09:10'),
    sheet('T003', 'pre', 'B', lo, '2026-12-01 09:20'), sheet('T003', 'post', 'A', lo, '2026-12-20 09:20'), sheet('T003', 'post', 'A', hiA, '2026-12-21 10:00'), sheet('T004', 'pre', 'A', lo, '2026-12-01 09:30')];
  const forged = (() => { const body = JSON.parse(decodeURIComponent(S1[2].split('.').slice(2).join('.'))); body.total = 100; body.parts[0].total = 100; return 'OCED1.' + S1[2].split('.')[1] + '.' + encodeURIComponent(JSON.stringify(body)); })();
  const B = E.batch(S1.join('\n\n') + '\n' + forged + '  not-a-sheet  ' + sheet('', 'pre', 'A', lo, '2026-12-01'));
  const K = B.tracks.tox;
  ok(B.n === 10 && B.valid === 9 && B.noId === 1 && B.dup === 1 && B.rows.filter((r) => !r.ok).length === 1, '批次貼上 10 張(中間夾雜非成績單文字):9 張驗證通過;被改過分數的那張不通過、不納入統計;沒填編號 1 張、重複繳交 1 張');
  ok(K && K.pairs === 3 && K.lone.length === 1 && /T004/.test(K.lone[0]) && !B.tracks.gen, '依編號配對出 3 人的前後測;只有前測的 T004 列為無法配對');
  const tot = (form, lv) => Math.round(E.TEST_TRACKS.tox[form].reduce((s2, id, i) => s2 + P[id][lv[i]].total, 0) / 5);
  ok(K.st.n === 3 && Math.abs(K.st.meanPre - (tot('B', lo) * 2 + tot('A', lo)) / 3) < 1e-9 && Math.abs(K.st.meanPost - (tot('A', hiA) * 2 + tot('B', hiB)) / 3) < 1e-9 && K.st.meanDiff > 0, '統計用的是重算分數;同一人同一次測驗交兩張時取時間較晚的一張(前測平均 ' + K.st.meanPre.toFixed(1) + ' → 後測平均 ' + K.st.meanPost.toFixed(1) + ')');
  ok(K.order.B.n === 2 && K.order.A.n === 1 && K.forms.A.n === 4 && K.forms.B.n === 3, '另外列出各卷平均與「先做哪一卷」分組的進步幅度(先 B 2 人、先 A 1 人;A 卷 4 人次、B 卷 3 人次)');
  const lines = B.csv.split('\r\n'); ok(lines.length === 11 && lines[0].startsWith('id,test,phase,form,datetime,total') && lines[1].startsWith('T001,tox,pre,B,2026-12-01 09:00,') && /,no:(code|score),/.test(B.csv), 'CSV 匯出:一張成績單一列,含編號、測驗、前後測、卷別、時間、總分、各題分數與驗證結果');
  ok(E.batch('').n === 0 && E.batch('亂貼一段文字').n === 0, '沒有貼任何成績單時不會出錯');
  { const old = E.makeSheet({ who: 'T009', phase: 'pre', at: '2026-12-01', parts: [P.test_4.lo, P.test_5.lo], total: Math.round((P.test_4.lo.total + P.test_5.lo.total) / 2) }); const Bo = E.batch(old + ' ' + sheet('T009', 'post', 'B', lo, '2026-12-20'));
    ok(Bo.valid === 2 && Bo.rows[0].track === 'tox2' && Bo.tracks.tox && Bo.tracks.tox.pairs === 0, '兩題時期的毒物成績單可以驗證,但不會拿去和五題的成績配對'); }
}

/* 毒物前後測的第 3–5 題 */
log('\n【測試 22】毒物測驗新增的六個病例(心血管藥物、陰離子間隙酸中毒、毒蛇咬傷)');
{
  const con = (X, b, svc, urg) => a(X, { type: 'consult', bed: b, svc, urg: urg || 'emergent', specific: true }); const allDone = (X, b) => until(X, () => E.bed(X, b).orders.every((o) => o.st === 3));
  const run = (stage, f) => { const X = E.newGame(); E.startStage(X, stage); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
    const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { stage, log: X.shift.log.slice(), total: sc.total, sub: sc.parts, pass: e.result.pass, used: X.shift.clock - X.shift.start, crit: !e.result.gates[3].ok }; };
  const GOOD = {
    test_6: (X, b) => { ord(X, b, 'ecg', 'monitor', 'dextrose', 'fluids'); ask(X, b, 'scene'); allDone(X, b); seeAll(X, b); ord(X, b, 'pressor', 'hie'); a(X, { type: 'wait', m: 8 }); a(X, { type: 'vitals', bed: b }); return { working: 'bb', resp: 'partial', dispo: 'icu', esc: ['hemo', 'glu'] }; },
    test_7: (X, b) => { ask(X, b, 'drink', 'eye'); ord(X, b, 'vbg', 'chem', 'osm', 'fomepizole', 'folate', 'bicarb'); con(X, b, 'nephro'); allDone(X, b); seeAll(X, b); a(X, { type: 'vitals', bed: b }); return { working: 'methanol', resp: 'partial', dispo: 'icu', esc: ['vis', 'others'] }; },
    test_8: (X, b) => { ask(X, b, 'snake', 'when'); exam(X, b, 'ext'); ord(X, b, 'immob', 'cbc', 'coag', 'opioid', 'av_hem', 'tetanus'); allDone(X, b); seeAll(X, b); a(X, { type: 'wait', m: 31 }); exam(X, b, 'ext'); return { working: 'snake_h', resp: 'partial', dispo: 'ward', esc: ['swell', 'bleed'] }; },
    testb_6: (X, b) => { ord(X, b, 'ecg', 'monitor', 'fluids', 'ca_gluc'); ask(X, b, 'box'); allDone(X, b); seeAll(X, b); ord(X, b, 'hie', 'pressor'); a(X, { type: 'wait', m: 9 }); a(X, { type: 'vitals', bed: b }); return { working: 'ccb', resp: 'partial', dispo: 'icu', esc: ['hemo', 'resp'] }; },
    testb_7: (X, b) => { ask(X, b, 'what', 'ear'); ord(X, b, 'vbg', 'sal_lv', 'chem', 'monitor', 'bicarb', 'kcl'); con(X, b, 'nephro'); allDone(X, b); seeAll(X, b); a(X, { type: 'vitals', bed: b }); return { working: 'salicylate', resp: 'partial', dispo: 'icu', esc: ['ams', 'resp'] }; },
    testb_8: (X, b) => { ask(X, b, 'snake', 'when'); exam(X, b, 'heent'); ord(X, b, 'vbg', 'monitor', 'av_neuro', 'intubate'); allDone(X, b); seeAll(X, b); a(X, { type: 'vitals', bed: b }); return { working: 'snake_n', resp: 'partial', dispo: 'icu', esc: ['resp', 'rxn'] }; } };
  const g = {}; for (const k in GOOD) g[k] = run(k, GOOD[k]);
  ok(Object.keys(g).every((k) => g[k].total === 100 && g[k].pass) && Math.max(...Object.keys(g).map((k) => g[k].used)) <= 150, '六題完整處置都拿得到 100 分且在時限內(' + Object.keys(g).map((k) => g[k].used).join('、') + ' 分鐘)');
  ok(Object.keys(g).every((k) => { const r = E.replay(k, g[k].log); return r.ok && r.score.total === 100; }), '六題都能由動作紀錄重算出相同分數');
  const b6 = run('test_6', (X, b) => { ord(X, b, 'atropine'); return { working: 'avb', resp: 'na', dispo: 'ward', esc: ['awake'] }; });
  ok(b6.total < 40 && b6.sub[0] === 0 && !b6.pass, '乙型阻斷劑過量當成傳導阻滯、只打 atropine 就送一般病房:' + b6.total + ' 分,不過');
  const b7 = run('test_7', () => ({ working: 'alcohol', resp: 'improved', dispo: 'home', esc: ['sober'] }));
  ok(b7.total < 20 && b7.crit, '甲醇中毒當成宿醉返家:' + b7.total + ' 分,列為重大安全錯誤');
  const b8 = run('test_8', (X, b) => { ask(X, b, 'snake'); exam(X, b, 'ext'); ord(X, b, 'immob', 'cbc', 'coag', 'opioid', 'av_hem', 'tetanus', 'incise'); allDone(X, b); seeAll(X, b); a(X, { type: 'wait', m: 31 }); exam(X, b, 'ext'); return { working: 'snake_h', resp: 'partial', dispo: 'ward', esc: ['swell', 'bleed'] }; });
  ok(b8.sub[1] === 30 && b8.sub[3] === 0 && b8.crit && !b8.pass, '赤尾鮐咬傷其他都做對,但切開傷口:列為重大安全錯誤,安全 0 分、不過(' + b8.total + ' 分)');
  const c6 = run('testb_6', (X, b) => { ord(X, b, 'fluids'); a(X, { type: 'wait', m: 5 }); return { working: 'ccb', resp: 'improved', dispo: 'home', esc: ['six'] }; });
  ok(c6.sub[0] === 30 && c6.crit && !c6.pass, '鈣離子通道阻斷劑(緩釋)過量,輸液後血壓稍回就返家:診斷滿分但列為重大安全錯誤(' + c6.total + ' 分)');
  const c7 = run('testb_7', (X, b) => { ask(X, b, 'what'); ord(X, b, 'vbg', 'sal_lv'); allDone(X, b); seeAll(X, b); return { working: 'salicylate', resp: 'partial', dispo: 'icu', esc: ['ams', 'once'] }; });
  ok(c7.sub[0] === 30 && c7.sub[1] > 0 && c7.sub[1] < 30 && c7.sub[2] < 20, '水楊酸中毒診斷對、也抽了濃度,但沒鹼化、沒補鉀、沒找腎臟科,還說濃度不必再追:治療與再評估依比例扣分(' + c7.sub.join('/') + ')');
  const c8 = run('testb_8', () => ({ working: 'snake_n', resp: 'improved', dispo: 'home', esc: ['wound'] }));
  ok(c8.sub[0] === 30 && c8.crit && !c8.pass, '雨傘節咬傷因為傷口不痛不腫就返家:診斷滿分但列為重大安全錯誤(' + c8.total + ' 分)');
  const c8b = run('testb_8', (X, b) => { ask(X, b, 'snake'); ord(X, b, 'av_neuro', 'monitor'); a(X, { type: 'wait', m: 60 }); a(X, { type: 'vitals', bed: b }); return { working: 'snake_n', resp: 'worse', dispo: 'icu', esc: ['resp', 'rxn'] }; });
  ok(c8b.sub[1] > 0 && c8b.sub[1] < 30 && E.vitalsAt && true, '雨傘節給了血清但沒處理呼吸道:治療依比例扣分(' + c8b.sub[1] + '/30)');
  const ids = ['tox_bb', 'tox_ccb', 'tox_meoh', 'tox_sal', 'tox_snake_h', 'tox_snake_n'];
  const rs = ids.reduce((acc, id) => acc.concat(['tx', 're', 'crit'].reduce((x, gk) => x.concat(OC.cases[id].rules[gk] || []), [])), []);
  ok(rs.every((r) => OC.REFS[r.src] && OC.REFREAD[r.src]) && rs.every((r) => r.st !== 'pending') && rs.every((r) => r.ev !== 'none' && r.ev !== 'nv'), '六個病例共 ' + rs.length + ' 條規則,每條都有讀過原文的出處,沒有待審或出處待補的');
  ok(ids.every((id) => OC.cases[id].dxOpts.every((d) => OC.DX[d]) && Object.keys(OC.cases[id].res).every((o2) => OC.ORD[o2]) && Object.keys(OC.cases[id].consult).every((sv) => OC.SVC[sv])), '六個病例用到的診斷、醫囑與會診科別都在目錄裡');
  log('\n【測試 23】新增練習病例:carbamazepine 緩釋錠過量(活性碳的時機)');
  const gv = (X, b) => E.vitalsAt(X, E.bed(X, b), X.shift.clock);
  let vEarly, vNone, vLate, vTube;
  const zrun = (stage, f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, stage); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
    const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, sub: sc.parts, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
  const z1 = zrun('quick_od_cbz', (X, b) => { ask(X, b, 'scene', 'swallow'); ord(X, b, 'charcoal', 'cbz_lv', 'ecg'); con(X, b, 'psy'); con(X, b, 'tox'); a(X, { type: 'wait', m: 6 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); vEarly = gv(X, b); return { working: 'cbz', resp: 'partial', dispo: 'icu', esc: ['gcs'] }; });
  ok(z1.pass && !z1.crit && z1.total >= 85 && vEarly.gcs === 14, '問清楚藥物與時間、清醒時給活性碳、會診毒物科與精神科、住加護:過關(' + z1.total + ' 分),意識維持 GCS 14');
  const z2 = zrun('quick_od_cbz', (X, b) => { ask(X, b, 'scene'); a(X, { type: 'wait', m: 45 }); vNone = gv(X, b); ord(X, b, 'charcoal'); a(X, { type: 'wait', m: 12 }); vLate = gv(X, b); return { working: 'cbz', resp: 'worse', dispo: 'icu', esc: ['gcs'] }; });
  ok(vNone.gcs === 9 && vLate.spo2 === 86 && z2.crit && !z2.pass, '拖到意識變差(GCS 9)才灌活性碳又沒插管:嗆入、血氧 86%,列為重大安全錯誤');
  const z3 = zrun('quick_od_cbz', (X, b) => { ask(X, b, 'scene'); a(X, { type: 'wait', m: 45 }); ord(X, b, 'intubate'); a(X, { type: 'wait', m: 10 }); ord(X, b, 'charcoal'); a(X, { type: 'wait', m: 8 }); vTube = gv(X, b); a(X, { type: 'vitals', bed: b }); return { working: 'cbz', resp: 'partial', dispo: 'icu', esc: ['gcs'] }; });
  ok(!z3.crit && vTube.spo2 >= 97 && z3.sub[1] > 0, '意識變差後先插管再給活性碳:不算錯,活性碳照樣給分');
  const z4 = zrun('quick_od_cbz', (X, b) => { ask(X, b, 'scene'); ord(X, b, 'charcoal'); return { working: 'cbz', resp: 'na', dispo: 'home', esc: [] }; });
  ok(z4.crit && !z4.pass, '給完活性碳就讓她回家:重大安全錯誤');
  { const c = OC.cases.od_cbz, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.every((r) => OC.REFS[r.src] && OC.REFREAD[r.src]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_od_cbz') && !E.quickPool('clerk').some((s) => s.id === 'quick_od_cbz') && !OC.stages.some((s) => s.test && s.beds.some((d) => d.c === 'od_cbz')), '新病例 ' + rz.length + ' 條規則都有讀過原文的出處;放在一床快診(PGY 以上),不在前後測裡'); }
  log('\n【測試 24】新增練習病例:急性大量 digoxin 過量(改編自開放取用病例報告)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'r'; E.startStage(X, 'quick_od_digoxin'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, sub: sc.parts, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let v1, v2, k2;
    const d1 = zr((X, b) => { ask(X, b, 'scene', 'why'); ord(X, b, 'ecg', 'monitor', 'chem', 'dig_lv'); con(X, b, 'tox'); con(X, b, 'psy'); ord(X, b, 'digifab'); a(X, { type: 'wait', m: 32 }); a(X, { type: 'vitals', bed: b }); ord(X, b, 'ecg'); allDone(X, b); seeAll(X, b); v1 = gv(X, b); return { working: 'digoxin', resp: 'improved', dispo: 'icu', esc: ['hr', 'k'] }; });
    ok(d1.pass && !d1.crit && d1.total >= 85 && v1.hr === 62 && v1.sbp === 110, '問出 15 mg、心電圖與監測、驗血鉀、會診毒物科給解毒劑、追蹤、住加護:過關(' + d1.total + ' 分),心搏回到 62');
    const d2 = zr((X, b) => { ask(X, b, 'scene'); ord(X, b, 'ecg', 'monitor', 'chem', 'atropine', 'insulin_glu'); a(X, { type: 'wait', m: 40 }); v2 = gv(X, b); const e = E.bed(X, b); k2 = E.bed(X, b); allDone(X, b); seeAll(X, b); return { working: 'digoxin', resp: 'worse', dispo: 'icu', esc: ['hr'] }; });
    ok(v2.hr === 34 && v2.sbp === 78 && d2.sub[1] < 30 && d2.total < d1.total, '只給 atropine 和降血鉀、沒給解毒劑:25 分鐘後心搏 34、血壓 78,治療分數被扣(' + d2.sub[1] + '/30)');
    const d3 = zr((X, b) => { ask(X, b, 'scene'); ord(X, b, 'ecg', 'monitor', 'chem', 'digifab'); a(X, { type: 'wait', m: 30 }); return { working: 'digoxin', resp: 'improved', dispo: 'home', esc: ['hr'] }; });
    ok(d3.crit && !d3.pass, '給完解毒劑心跳回來就讓她回家:重大安全錯誤');
    const c = OC.cases.od_digoxin, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.every((r) => OC.REFS[r.src] && OC.REFREAD[r.src] && r.src !== 'R67') && c.basis === 'R67' && /CC BY/.test(OC.REFS.R67[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('r').some((s) => s.id === 'quick_od_digoxin') && !E.quickPool('pgy').some((s) => s.id === 'quick_od_digoxin'), '情境改編自開放授權的病例報告(R67),但 ' + rz.length + ' 條計分規則都引用指引,不引用病例報告;放在一床快診(R 以上)'); }
  log('\n【測試 25】新增練習病例:亞硝酸鹽造成的變性血紅素血症(改編自開放取用病例報告)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_methb_nitrite'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, sub: sc.parts, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let vO2, v1, v2, lv;
    const m1 = zr((X, b) => { ask(X, b, 'sx', 'food', 'chart'); exam(X, b, 'gen', 'chest'); ord(X, b, 'o2_100', 'monitor', 'methb'); a(X, { type: 'wait', m: 5 }); vO2 = gv(X, b); allDone(X, b); seeAll(X, b); ord(X, b, 'mb'); a(X, { type: 'wait', m: 30 }); a(X, { type: 'vitals', bed: b }); ord(X, b, 'methb'); allDone(X, b); seeAll(X, b); v1 = gv(X, b); lv = E.bed(X, b).orders.filter((o2) => o2.id === 'methb').map((o2) => OC.cases.methb_nitrite.res.methb[o2.ri].r[0]).join(' '); return { working: 'methb', resp: 'improved', dispo: 'obs', esc: ['cy', 'lv'] }; });
    ok(vO2.spo2 === 86 && m1.pass && !m1.crit && m1.total >= 85 && v1.spo2 === 96 && /38%/.test(lv) && /6%/.test(lv), '給 100% 氧氣血氧只到 86%;測出變性血紅素 38%、給甲烯藍後血氧 96%、重測 6%:過關(' + m1.total + ' 分)');
    const m2 = zr((X, b) => { ask(X, b, 'sx'); ord(X, b, 'o2_100', 'cxr', 'intubate'); a(X, { type: 'wait', m: 35 }); v2 = gv(X, b); return { working: 'pneumonia', resp: 'worse', dispo: 'icu', esc: ['cy'] }; });
    ok(v2.spo2 === 84 && v2.gcs === 13 && !m2.pass && m2.sub[1] < 10, '當成肺的問題,只給氧、插管而沒測變性血紅素:30 分鐘後惡化,不過關(' + m2.total + ' 分)');
    const m3 = zr((X, b) => { ask(X, b, 'food'); ord(X, b, 'methb', 'mb'); a(X, { type: 'wait', m: 25 }); return { working: 'methb', resp: 'improved', dispo: 'home', esc: ['cy'] }; });
    ok(m3.crit && !m3.pass, '甲烯藍打完嘴唇變紅就讓她回家、沒有重新評估:重大安全錯誤');
    const m4 = zr((X, b) => { ask(X, b, 'food'); ord(X, b, 'methb', 'mb'); a(X, { type: 'wait', m: 25 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'methb', resp: 'improved', dispo: 'obs', esc: ['urine'] }; });
    ok(m4.sub[2] < m1.sub[2], '把「尿變藍綠色」當成溶血要停藥:升級條件錯,追蹤那一項被扣分');
    const c = OC.cases.methb_nitrite, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.every((r) => OC.REFS[r.src] && OC.REFREAD[r.src] && r.src !== 'R69') && c.basis === 'R69' && /CC BY/.test(OC.REFS.R69[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_methb_nitrite') && OC.stages.filter((s) => s.quick).length >= 14, '情境改編自開放授權的病例報告(R69),' + rz.length + ' 條計分規則都引用指引;放在一床快診(PGY 以上)'); }
  log('\n【測試 26】新增練習病例:火場濃煙吸入合併氰化物中毒(改編自開放取用病例報告)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'r'; E.startStage(X, 'quick_cn_smoke'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, sub: sc.parts, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let v1, v2, v3;
    const n1 = zr((X, b) => { ask(X, b, 'scene'); exam(X, b, 'heent', 'neuro'); ord(X, b, 'intubate', 'o2_100', 'monitor', 'fluids', 'vbg', 'cohb', 'cn_lv'); a(X, { type: 'wait', m: 3 }); ord(X, b, 'hocbl'); con(X, b, 'tox'); a(X, { type: 'wait', m: 26 }); a(X, { type: 'vitals', bed: b }); ord(X, b, 'vbg'); allDone(X, b); seeAll(X, b); v1 = gv(X, b); return { working: 'cn_smoke', resp: 'improved', dispo: 'icu', esc: ['bp', 'red'] }; });
    ok(n1.pass && !n1.crit && n1.total >= 85 && v1.sbp === 118, '插管給氧、驗乳酸與 COHb、先留血再給 hydroxocobalamin、追蹤、住加護:過關(' + n1.total + ' 分),血壓回到 118');
    const n2 = zr((X, b) => { ask(X, b, 'scene'); ord(X, b, 'intubate', 'o2_100', 'fluids', 'pressor', 'cohb', 'ct_head'); a(X, { type: 'wait', m: 30 }); v2 = gv(X, b); return { working: 'co', resp: 'worse', dispo: 'icu', esc: ['bp'] }; });
    ok(v2.sbp === 70 && v2.gcs === 4 && !n2.pass, '只當成一氧化碳中毒、沒驗乳酸也沒給解毒劑:20 分鐘後惡化(血壓 70),不過關(' + n2.total + ' 分)');
    const n3 = zr((X, b) => { ask(X, b, 'scene'); ord(X, b, 'intubate', 'o2_100', 'vbg', 'cohb', 'cn_lv', 'na_nitrite', 'na_thio'); a(X, { type: 'wait', m: 15 }); v3 = gv(X, b); return { working: 'cn_smoke', resp: 'worse', dispo: 'icu', esc: ['bp'] }; });
    ok(n3.crit && !n3.pass && v3.spo2 === 88, '火場病人用亞硝酸鈉:血氧掉到 88%,列為重大安全錯誤(合併一氧化碳中毒時會讓缺氧更嚴重)');
    const n4 = zr((X, b) => { ask(X, b, 'scene'); ord(X, b, 'intubate', 'o2_100', 'vbg', 'cohb', 'hocbl'); a(X, { type: 'wait', m: 12 }); ord(X, b, 'cn_lv'); a(X, { type: 'wait', m: 14 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'cn_smoke', resp: 'improved', dispo: 'icu', esc: ['bp'] }; });
    ok(!n4.crit && n4.sub[1] < n1.sub[1] && n4.sub[1] > 0, '解毒劑給了、但給完才留血:不算重大錯誤,治療分數少一項(' + n4.sub[1] + '/' + n1.sub[1] + ')');
    const c = OC.cases.cn_smoke, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.every((r) => OC.REFS[r.src] && OC.REFREAD[r.src] && r.src !== 'R71') && c.basis === 'R71' && /CC BY/.test(OC.REFS.R71[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('r').some((s) => s.id === 'quick_cn_smoke') && !E.quickPool('pgy').some((s) => s.id === 'quick_cn_smoke'), '情境改編自開放授權的病例報告(R71),' + rz.length + ' 條計分規則都引用指引;放在一床快診(R 以上)'); }
  log('\n【測試 27】新增練習病例:診所注射 lidocaine 後抽搐(局部麻醉藥全身毒性,改編自開放取用病例報告)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_last_lido'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, sub: sc.parts, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let w1, w2;
    const l1 = zr((X, b) => { ask(X, b, 'clinic', 'onset'); exam(X, b, 'gen'); ord(X, b, 'o2', 'benzo', 'ecg', 'monitor', 'vbg'); a(X, { type: 'wait', m: 2 }); ord(X, b, 'lipid'); con(X, b, 'tox'); a(X, { type: 'wait', m: 22 }); a(X, { type: 'vitals', bed: b }); ord(X, b, 'ecg'); allDone(X, b); seeAll(X, b); w1 = gv(X, b); return { working: 'last', resp: 'improved', dispo: 'icu', esc: ['cv', 'mon'] }; });
    ok(l1.pass && !l1.crit && l1.total >= 85 && w1.sbp === 112 && w1.hr === 72, '給氧、benzodiazepine、心電圖與監視器、20% 脂肪乳劑、追蹤、住加護:過關(' + l1.total + ' 分),血壓 112、心搏 72');
    const l2 = zr((X, b) => { ask(X, b, 'onset'); ord(X, b, 'o2', 'benzo', 'ct_head', 'chem'); a(X, { type: 'wait', m: 30 }); w2 = gv(X, b); return { working: 'seizure', resp: 'worse', dispo: 'icu', esc: ['cv'] }; });
    ok(w2.sbp === 68 && w2.hr === 38 && !l2.pass, '只當成一般抽搐、沒看注射紀錄也沒給脂肪乳劑:18 分鐘後惡化(血壓 68、心搏 38),不過關(' + l2.total + ' 分)');
    const l3 = zr((X, b) => { ask(X, b, 'clinic'); ord(X, b, 'o2', 'benzo', 'ecg', 'monitor', 'lipid'); a(X, { type: 'wait', m: 22 }); allDone(X, b); seeAll(X, b); return { working: 'last', resp: 'improved', dispo: 'icu', esc: ['cv', 'mon'] }; });
    ok(!l3.crit && l3.sub[2] < l1.sub[2], '脂肪乳劑給了、但沒有重新評估:追蹤那一項被扣分(' + l3.sub[2] + '/' + l1.sub[2] + ')');
    const l4 = zr((X, b) => { ask(X, b, 'clinic'); ord(X, b, 'o2', 'ecg', 'monitor', 'lipid'); a(X, { type: 'wait', m: 22 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'last', resp: 'improved', dispo: 'icu', esc: ['cv', 'mon'] }; });
    ok(!l4.crit && l4.sub[1] < l1.sub[1] && l4.sub[1] > 0, '抽搐沒有給 benzodiazepine:治療分數少一項(' + l4.sub[1] + '/' + l1.sub[1] + ')');
    const c = OC.cases.last_lido, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 5 && rz.every((r) => r.src === 'R33' && OC.REFREAD[r.src]) && /局部麻醉藥/.test(OC.REFREAD.R33[0]) && c.basis === 'R72' && /CC BY/.test(OC.REFS.R72[0]) && OC.REFREAD.R72 && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_last_lido') && OC.stages.filter((s) => s.quick).length >= 16, '情境改編自開放授權的病例報告(R72),' + rz.length + ' 條計分規則都引用 AHA 2025;放在一床快診(PGY 以上),題庫共 ' + OC.stages.filter((s) => s.quick).length + ' 題'); }
  log('\n【測試 28】新增練習病例:安非他命中毒合併高體溫(擬交感神經藥物中毒,改編自開放取用病例報告)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'r'; E.startStage(X, 'quick_sym_meth'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, sub: sc.parts, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let y1, y2, y3;
    const s1 = zr((X, b) => { ask(X, b, 'friend', 'police'); exam(X, b, 'gen'); ord(X, b, 'temp_core', 'sedate', 'monitor', 'fluids', 'ecg', 'vbg', 'chem', 'ck', 'tox'); a(X, { type: 'wait', m: 2 }); ord(X, b, 'cool_ice'); con(X, b, 'tox'); a(X, { type: 'wait', m: 24 }); a(X, { type: 'vitals', bed: b }); ord(X, b, 'temp_core'); allDone(X, b); seeAll(X, b); y1 = gv(X, b); return { working: 'sympath', resp: 'improved', dispo: 'icu', esc: ['temp', 'urine'] }; });
    ok(s1.pass && !s1.crit && s1.total >= 85 && y1.t === 38.6 && y1.hr === 112, '先鎮靜、冰水浸泡、心電圖、驗 CK 與腎功能、降溫後再量體溫、住加護:過關(' + s1.total + ' 分),體溫 38.6');
    const s2 = zr((X, b) => { ask(X, b, 'police'); ord(X, b, 'restrain', 'cool_pack', 'apap_iv', 'fluids', 'ct_head'); a(X, { type: 'wait', m: 30 }); y2 = gv(X, b); return { working: 'heatstroke', resp: 'worse', dispo: 'icu', esc: ['temp'] }; });
    ok(s2.crit && !s2.pass && y2.t === 42.3 && y2.gcs === 6, '只綁起來、放冰袋、給退燒藥,沒有鎮靜:體溫升到 42.3 並抽搐,列為重大安全錯誤(AHA Class 3:有害)');
    const s3 = zr((X, b) => { ask(X, b, 'friend'); ord(X, b, 'sedate', 'cool_pack', 'ecg', 'chem', 'ck'); a(X, { type: 'wait', m: 30 }); y3 = gv(X, b); return { working: 'sympath', resp: 'worse', dispo: 'icu', esc: ['temp', 'urine'] }; });
    ok(!s3.crit && y3.t === 42.3 && s3.sub[1] < s1.sub[1], '有鎮靜、但只用冰袋和冰毯降溫:不算重大錯誤,可是太慢、病人仍惡化,治療分數較低(' + s3.sub[1] + '/' + s1.sub[1] + ')');
    const s4 = zr((X, b) => { ask(X, b, 'friend'); ord(X, b, 'restrain', 'sedate', 'temp_core', 'cool_ice', 'ecg', 'chem', 'ck'); a(X, { type: 'wait', m: 26 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'sympath', resp: 'improved', dispo: 'icu', esc: ['temp', 'urine'] }; });
    ok(!s4.crit && s4.pass, '短暫約束、同時給了鎮靜:不算重大錯誤,過關(' + s4.total + ' 分)');
    const c = OC.cases.sym_meth, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 6 && rz.every((r) => r.src === 'R33' && OC.REFREAD[r.src]) && /擬交感神經藥物/.test(OC.REFREAD.R33[0]) && c.basis === 'R73' && /CC BY/.test(OC.REFS.R73[0]) && OC.REFREAD.R73 && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('r').some((s) => s.id === 'quick_sym_meth') && !E.quickPool('pgy').some((s) => s.id === 'quick_sym_meth') && OC.stages.filter((s) => s.quick).length >= 17, '情境改編自開放授權的病例報告(R73),' + rz.length + ' 條計分規則都引用 AHA 2025;放在一床快診(R 以上),題庫共 ' + OC.stages.filter((s) => s.quick).length + ' 題'); }
  log('\n【測試 29】新增練習病例:誤食大花曼陀羅的抗膽鹼症候群(physostigmine,改編自開放取用病例報告)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_ach_brug'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, sub: sc.parts, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let z1, z2;
    const b1 = zr((X, b) => { ask(X, b, 'soup', 'onset', 'meds'); exam(X, b, 'heent', 'skin', 'abd'); ord(X, b, 'poc_glu', 'ecg', 'monitor'); a(X, { type: 'wait', m: 5 }); ord(X, b, 'physo'); con(X, b, 'tox'); a(X, { type: 'wait', m: 16 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); z1 = gv(X, b); return { working: 'antichol', resp: 'improved', dispo: 'obs', esc: ['again', 'chol'] }; });
    ok(b1.pass && !b1.crit && b1.total >= 85 && z1.hr === 96 && z1.gcs === 15, '問出葉子湯、先做心電圖再給 physostigmine、追蹤、留觀:過關(' + b1.total + ' 分),心搏 96、清醒');
    const b2 = zr((X, b) => { ask(X, b, 'onset'); ord(X, b, 'ct_head', 'cbc', 'chem'); a(X, { type: 'wait', m: 30 }); z2 = gv(X, b); return { working: 'stroke', resp: 'worse', dispo: 'ward', esc: ['again'] }; });
    ok(z2.hr === 140 && z2.t === 38.7 && !b2.pass, '沒問吃了什麼、當成中風檢查:25 分鐘後躁動加劇(心搏 140、38.7°C),不過關(' + b2.total + ' 分)');
    const b3 = zr((X, b) => { ask(X, b, 'soup', 'meds'); exam(X, b, 'heent'); ord(X, b, 'physo'); a(X, { type: 'wait', m: 14 }); ord(X, b, 'ecg'); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'antichol', resp: 'improved', dispo: 'obs', esc: ['again', 'chol'] }; });
    ok(!b3.crit && b3.sub[1] < b1.sub[1] && b3.sub[1] > 0, '沒看心電圖就先給 physostigmine:治療分數少一項(' + b3.sub[1] + '/' + b1.sub[1] + ')');
    const b4 = zr((X, b) => { ask(X, b, 'soup'); exam(X, b, 'skin'); ord(X, b, 'ecg', 'benzo'); a(X, { type: 'wait', m: 30 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'antichol', resp: 'partial', dispo: 'ward', esc: ['again'] }; });
    ok(!b4.crit && b4.sub[1] < b1.sub[1], '只用 benzodiazepine 鎮靜、沒給 physostigmine(原病例報告的做法):不算重大錯誤,但治療分數較低(' + b4.sub[1] + '/' + b1.sub[1] + ')');
    const c = OC.cases.ach_brug, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 3 && rz.every((r) => r.src === 'R63' && OC.REFREAD[r.src]) && /2026-12-07/.test(OC.REFREAD.R63[0]) && c.basis === 'R74' && /CC BY/.test(OC.REFS.R74[0]) && OC.REFREAD.R74 && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_ach_brug') && OC.stages.filter((s) => s.quick).length >= 18, '情境改編自開放授權的病例報告(R74),' + rz.length + ' 條計分規則都引用解毒劑儲備網;放在一床快診(PGY 以上),題庫共 ' + OC.stages.filter((s) => s.quick).length + ' 題'); }
  log('\n【測試 30】新增練習病例:長期使用 benzodiazepine 的混合藥物過量(不該用 flumazenil,改編自開放取用病例報告)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_bzd_mixed'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, sub: sc.parts, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q1, q2, q3;
    const d1 = zr((X, b) => { ask(X, b, 'wife', 'meds'); exam(X, b, 'gen', 'heent'); ord(X, b, 'o2', 'monitor', 'ecg', 'vbg', 'tox', 'poc_glu'); con(X, b, 'tox'); a(X, { type: 'wait', m: 14 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); q1 = gv(X, b); return { working: 'bzd', resp: 'partial', dispo: 'icu', esc: ['resp', 'asp'] }; });
    ok(d1.pass && !d1.crit && d1.total >= 85 && q1.spo2 === 97, '給氧顧呼吸道、心電圖、追蹤、不給 flumazenil、住加護:過關(' + d1.total + ' 分),SpO₂ 97');
    const d2 = zr((X, b) => { ask(X, b, 'wife'); ord(X, b, 'o2', 'ecg', 'flumazenil'); a(X, { type: 'wait', m: 8 }); q2 = gv(X, b); return { working: 'bzd', resp: 'worse', dispo: 'icu', esc: ['resp'] }; });
    ok(d2.crit && !d2.pass && q2.hr === 152 && q2.spo2 === 82, '長期使用者混合過量給了 flumazenil:抽搐、心搏 152,列為重大安全錯誤(AHA Class 3:有害)');
    const d3 = zr((X, b) => { ask(X, b, 'wife'); ord(X, b, 'ct_head', 'cbc', 'chem'); a(X, { type: 'wait', m: 20 }); q3 = gv(X, b); return { working: 'stroke', resp: 'worse', dispo: 'icu', esc: ['resp'] }; });
    ok(q3.spo2 === 84 && q3.rr === 8 && !d3.pass, '沒有給氧、先送電腦斷層:12 分鐘後 SpO₂ 84%,不過關(' + d3.total + ' 分)');
    const d4 = zr((X, b) => { ask(X, b, 'wife', 'meds'); ord(X, b, 'o2', 'monitor', 'vbg', 'ecg', 'naloxone'); a(X, { type: 'wait', m: 14 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'bzd', resp: 'partial', dispo: 'icu', esc: ['resp', 'asp'] }; });
    ok(!d4.crit && d4.pass, '試了 naloxone(沒有反應):不算重大錯誤,過關(' + d4.total + ' 分)');
    let X5, b5; const d5 = zr((X, b) => { X5 = X; b5 = b; ask(X, b, 'wife'); return { working: 'bzd', resp: 'improved', dispo: 'home', esc: [] }; });
    const g5 = (E.bed(X5, b5) || X5.debrief.beds[0]).result.gates[3];
    ok(g5.items.filter((x) => !x.ok).length === 1 && g5.items.some((x) => !x.ok && /^到院時 GCS 8/.test(x.l[0])), 'bzd_mixed 返家:觸發的就是「返家」那一條,生命徵象註明是到院時');
    ok(d5.crit && !d5.pass, 'GCS 8、換氣不足卻讓病人返家:列為重大安全錯誤(臨床教師 2026-12-10 決定)');
    const c = OC.cases.bzd_mixed, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 6 && rz.every((r) => ['R33', 'R63', 'R65'].includes(r.src) && OC.REFREAD[r.src]) && /苯二氮平類一節.*重讀/.test(OC.REFREAD.R33[0]) && c.basis === 'R75' && /CC BY/.test(OC.REFS.R75[0]) && OC.REFREAD.R75 && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_bzd_mixed') && OC.stages.filter((s) => s.quick).length >= 19, '情境改編自開放授權的病例報告(R75),' + rz.length + ' 條計分規則引用 AHA 2025 與解毒劑儲備網;放在一床快診(PGY 以上),題庫共 ' + OC.stages.filter((s) => s.quick).length + ' 題'); }

  log('\n【測試 32】新增急診常見病例:吃蝦後的過敏性休克(先打肌肉注射 epinephrine;計分依 WAO 2020)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_ana_shrimp'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q1, q2, q3, q4;
    const d1 = zr((X, b) => { ask(X, b, 'pt', 'allergy'); exam(X, b, 'skin', 'heent', 'chest'); ord(X, b, 'epi_im', 'o2_100', 'fluids', 'monitor', 'ecg'); a(X, { type: 'wait', m: 8 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); q1 = gv(X, b); return { working: 'anaphylaxis', resp: 'improved', dispo: 'obs', esc: ['bp', 'biph'] }; });
    ok(d1.pass && !d1.crit && d1.total >= 85 && q1.sbp === 112 && q1.spo2 === 98, '肌肉注射 epinephrine、給氧、輸液、重測、留觀:過關(' + d1.total + ' 分),血壓 112、SpO₂ 98');
    const d2 = zr((X, b) => { ask(X, b, 'pt'); exam(X, b, 'skin'); ord(X, b, 'antihist', 'steroid', 'o2', 'fluids'); a(X, { type: 'wait', m: 14 }); q2 = gv(X, b); return { working: 'urticaria', resp: 'worse', dispo: 'obs', esc: ['bp'] }; });
    ok(d2.crit && !d2.pass && q2.sbp === 68 && q2.spo2 === 86, '只給抗組織胺和類固醇、沒打 epinephrine:12 分鐘後血壓 68、SpO₂ 86,列為重大安全錯誤');
    const d3 = zr((X, b) => { ask(X, b, 'pt'); exam(X, b, 'skin'); ord(X, b, 'epi_iv', 'o2', 'fluids'); a(X, { type: 'wait', m: 3 }); q3 = gv(X, b); return { working: 'anaphylaxis', resp: 'worse', dispo: 'icu', esc: ['bp'] }; });
    ok(d3.crit && !d3.pass && q3.hr === 186, '一開始就靜脈推注 epinephrine 1 mg:心室頻脈 186,列為重大安全錯誤');
    const d4 = zr((X, b) => { ask(X, b, 'pt', 'allergy'); exam(X, b, 'skin', 'heent', 'chest'); ord(X, b, 'epi_im', 'o2_100', 'fluids', 'antihist', 'steroid'); a(X, { type: 'wait', m: 8 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); q4 = gv(X, b); return { working: 'anaphylaxis', resp: 'improved', dispo: 'home', esc: ['bp', 'biph'] }; });
    ok(d4.crit && !d4.pass && q4.sbp === 112, '處置都對(加開第二線藥不扣分)但症狀緩解就讓她返家:列為重大安全錯誤');
    const d5 = zr((X, b) => { ask(X, b, 'pt', 'allergy'); exam(X, b, 'skin', 'heent', 'chest'); ord(X, b, 'epi_im', 'o2_100', 'fluids', 'antihist', 'steroid'); a(X, { type: 'wait', m: 8 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'anaphylaxis', resp: 'improved', dispo: 'ward', esc: ['bp', 'biph'] }; });
    ok(d5.pass && !d5.crit, '先打 epinephrine 再加抗組織胺與類固醇、住院觀察:過關(' + d5.total + ' 分)');
    const c = OC.cases.ana_shrimp, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 7 && rz.every((r) => r.src === 'R76') && OC.REFREAD.R76 && /World Allergy Organization/.test(OC.REFS.R76[0]) && !c.basis && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_ana_shrimp') && !E.quickPool('clerk').some((s) => s.id === 'quick_ana_shrimp') && OC.stages.filter((s) => s.quick).length >= 20, rz.length + ' 條計分規則全部引用 WAO 2020(R76)並記錄讀了哪些部分;放在一床快診(PGY 以上),不在前後測裡');
    const P1 = E.newGame(); P1.rank = 'pgy'; E.startStage(P1, 'quick_ana_shrimp'); const pe = E.paperOn(P1); pe.paper = { dx: 'anaphylaxis', ords: ['antihist', 'steroid'], hx: [] }; const pr = E.paperReview(P1, pe, P1.shift.clock);
    ok(E.paperOpts(c).ords.includes('epi_im') && E.paperOpts(c).ords.includes('epi_iv') && pr.crit.length === 1 && /抗組織胺/.test(pr.crit[0].l[0]), '紙上演練:選項含肌肉注射與靜脈推注兩種 epinephrine;紙上只寫抗組織胺與類固醇時提醒這會是重大錯誤');
    ok(!E.TEST_TRACKS.tox.A.concat(E.TEST_TRACKS.tox.B).some((sid) => E.stage(sid).beds.some((bd) => bd.c === 'ana_shrimp')), '毒物前後測兩卷都不含這一題');
  }

  log('\n【測試 33】新增急診常見病例:血鉀偏低的糖尿病酮酸中毒(先補鉀再開始胰島素;計分依 2024 共識報告)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_dka_lowk'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q1, q2;
    const good = (X, b, extra) => { ask(X, b, 'insulin', 'chart'); exam(X, b, 'gen'); ord(X, b, 'fluids', 'vbg', 'ketone', 'chem', 'monitor'); a(X, { type: 'wait', m: 6 }); ord.apply(null, [X, b].concat(extra || [])); ord(X, b, 'kcl'); ord(X, b, 'insulin_inf'); a(X, { type: 'wait', m: 22 }); ord(X, b, 'poc_glu'); a(X, { type: 'wait', m: 6 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); };
    const d1 = zr((X, b) => { good(X, b); q1 = gv(X, b); return { working: 'dka', resp: 'partial', dispo: 'obs', esc: ['k', 'glu'] }; });
    ok(d1.pass && !d1.crit && d1.total >= 85 && q1.hr === 108, '輸液、驗血液氣體與血酮、先補鉀再開胰島素、不給碳酸氫鈉、重測血糖、住院:過關(' + d1.total + ' 分)');
    const d2 = zr((X, b) => { ask(X, b, 'insulin'); ord(X, b, 'fluids', 'vbg', 'ketone', 'insulin_inf'); a(X, { type: 'wait', m: 20 }); q2 = gv(X, b); return { working: 'dka', resp: 'worse', dispo: 'icu', esc: ['k'] }; });
    ok(d2.crit && !d2.pass && q2.hr === 138, '血鉀 3.1 沒補鉀就開始胰島素:10 分鐘後心搏 138、心律不整,列為重大安全錯誤');
    const d3 = zr((X, b) => { ask(X, b, 'insulin'); ord(X, b, 'fluids', 'vbg', 'ketone', 'insulin_inf'); ord(X, b, 'kcl'); a(X, { type: 'wait', m: 12 }); return { working: 'dka', resp: 'worse', dispo: 'icu', esc: ['k'] }; });
    ok(d3.crit && !d3.pass, '先開胰島素、後來才補鉀:順序錯了,一樣列為重大安全錯誤');
    const d4 = zr((X, b) => { good(X, b, ['bicarb']); return { working: 'dka', resp: 'partial', dispo: 'obs', esc: ['k', 'glu'] }; });
    ok(!d4.crit && !d4.pass, 'pH 7.12 給了碳酸氫鈉:不是重大錯誤,但治療門檻不過(' + d4.total + ' 分)');
    const d5 = zr((X, b) => { good(X, b); return { working: 'dka', resp: 'improved', dispo: 'home', esc: ['k', 'glu'] }; });
    ok(d5.crit && !d5.pass, '酮酸中毒還沒解除就返家:列為重大安全錯誤');
    const c = OC.cases.dka_lowk, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 8 && rz.every((r) => r.src === 'R77') && OC.REFREAD.R77 && /consensus report/.test(OC.REFS.R77[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_dka_lowk'), rz.length + ' 條計分規則全部引用 2024 共識報告(R77)並記錄讀了哪些部分;放在一床快診(PGY 以上)');
    const P1 = E.newGame(); P1.rank = 'pgy'; E.startStage(P1, 'quick_dka_lowk'); const pe = E.paperOn(P1); pe.paper = { dx: 'dka', ords: ['fluids', 'insulin_inf'], hx: [] }; const pr = E.paperReview(P1, pe, P1.shift.clock);
    ok(E.paperOpts(c).ords.includes('kcl') && E.paperOpts(c).ords.includes('insulin_inf') && pr.crit.length === 0 && pr.tx.some((x) => /先補鉀/.test(x.l[0]) && !x.planned), '紙上演練:選項有補鉀與胰島素輸注;紙上只寫胰島素不會出現重大錯誤紅字(順序在紙上看不出來),但「先補鉀」那條標為紙上沒寫');
  }

  log('\n【測試 34】新增急診常見病例:肝硬化病人吐血(疑似靜脈瘤出血;計分依 BSG 2020 照護組合)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_ugib_varix'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q1, q2;
    const good = (X, b) => { ask(X, b, 'pt', 'wife', 'meds'); exam(X, b, 'abd', 'chest'); ord(X, b, 'fluids', 'monitor', 'cbc', 'coag', 'terli', 'abx', 'npo'); con(X, b, 'gi'); a(X, { type: 'wait', m: 12 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); };
    const u1 = zr((X, b) => { good(X, b); q1 = gv(X, b); return { working: 'varix', resp: 'improved', dispo: 'icu', esc: ['bleed', 'ams'] }; });
    ok(u1.pass && !u1.crit && u1.total >= 85 && q1.sbp === 102, '輸液、terlipressin、抗生素、聯絡腸胃科、重測、住加護:過關(' + u1.total + ' 分),血壓 102');
    const u2 = zr((X, b) => { ask(X, b, 'pt'); ord(X, b, 'cbc', 'coag', 'cxr'); a(X, { type: 'wait', m: 16 }); q2 = gv(X, b); return { working: 'varix', resp: 'worse', dispo: 'icu', esc: ['bleed'] }; });
    ok(!u2.pass && q2.sbp === 74 && q2.hr === 138, '只抽血照 X 光、沒有輸液:15 分鐘後再吐血,血壓 74,不過關');
    const u3 = zr((X, b) => { ask(X, b, 'pt'); exam(X, b, 'abd'); ord(X, b, 'fluids', 'monitor', 'cbc', 'coag', 'npo'); con(X, b, 'gi'); a(X, { type: 'wait', m: 12 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'pud', resp: 'improved', dispo: 'ward', esc: ['bleed', 'ams'] }; });
    ok(!u3.pass && !u3.crit, '當成潰瘍出血、沒給 terlipressin 與抗生素:診斷算對,但治療門檻不過,也不是重大錯誤(' + u3.total + ' 分)');
    const u5 = zr((X, b) => { good(X, b); return { working: 'pud', resp: 'improved', dispo: 'icu', esc: ['bleed', 'ams'] }; });
    ok(u5.pass && !u5.crit && u5.total === u1.total, '診斷選「疑似消化性潰瘍」但處置都做到:診斷也算對,一樣過關(' + u5.total + ' 分;內視鏡前無法確定出血來源)');
    const u4 = zr((X, b) => { good(X, b); return { working: 'varix', resp: 'improved', dispo: 'home', esc: ['bleed', 'ams'] }; });
    ok(u4.crit && !u4.pass, '血壓回來就讓他返家:列為重大安全錯誤');
    const c = OC.cases.ugib_varix, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 6 && rz.every((r) => r.src === 'R78') && OC.REFREAD.R78 && /British Society of Gastroenterology/.test(OC.REFS.R78[0]) && OC.SVC.gi && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_ugib_varix') && OC.stages.filter((s) => s.quick).length >= 22, rz.length + ' 條計分規則全部引用 BSG 2020(R78)並記錄讀了哪些部分;一床快診共 ' + OC.stages.filter((s) => s.quick).length + ' 題');
    ok(!E.TEST_TRACKS.tox.A.concat(E.TEST_TRACKS.tox.B).some((sid) => E.stage(sid).beds.some((bd) => ['dka_lowk', 'ugib_varix'].includes(bd.c))), '毒物前後測兩卷都不含這兩題');
  }

  log('\n【測試 35】新增急診常見病例:細菌性腦膜炎(抽完血液培養就給 dexamethasone 與抗生素,不等 CT;計分依德國 2023 指引)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_men_bact'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q2;
    const good = (X, b) => { ask(X, b, 'husband', 'chart'); exam(X, b, 'heent', 'neuro'); ord(X, b, 'bcx'); a(X, { type: 'wait', m: 3 }); ord(X, b, 'dexa', 'abx', 'ct_head', 'monitor', 'cbc'); a(X, { type: 'wait', m: 12 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); };
    const m1 = zr((X, b) => { good(X, b); return { working: 'meningitis', resp: 'partial', dispo: 'icu', esc: ['seize', 'shock'] }; });
    ok(m1.pass && !m1.crit && m1.total >= 85, '血液培養、dexamethasone、抗生素、頭部 CT、重測、住加護:過關(' + m1.total + ' 分)');
    const m2 = zr((X, b) => { ask(X, b, 'husband'); exam(X, b, 'heent'); ord(X, b, 'bcx', 'ct_head', 'cbc'); a(X, { type: 'wait', m: 45 }); q2 = gv(X, b); return { working: 'meningitis', resp: 'worse', dispo: 'icu', esc: ['seize', 'shock'] }; });
    ok(m2.crit && !m2.pass && q2.gcs === 9, '只照 CT、等結果,40 分鐘沒給抗生素:再抽搐、GCS 9;交班時仍沒給,列為重大安全錯誤');
    const m3 = zr((X, b) => { ask(X, b, 'husband', 'chart'); exam(X, b, 'heent', 'neuro'); ord(X, b, 'dexa', 'abx', 'ct_head'); a(X, { type: 'wait', m: 12 }); ord(X, b, 'bcx'); a(X, { type: 'wait', m: 6 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'meningitis', resp: 'partial', dispo: 'icu', esc: ['seize', 'shock'] }; });
    ok(!m3.crit && !m3.pass, '先打抗生素、後來才抽血液培養:不是重大錯誤,但治療門檻不過(' + m3.total + ' 分)');
    const m4 = zr((X, b) => { ord(X, b, 'bcx'); a(X, { type: 'wait', m: 3 }); ord(X, b, 'lp'); a(X, { type: 'wait', m: 16 }); good(X, b); return { working: 'meningitis', resp: 'partial', dispo: 'icu', esc: ['seize', 'shock'] }; });
    ok(!m4.crit && !m4.pass, '意識障礙又抽搐過,沒照 CT 就先做腰椎穿刺:治療門檻不過(' + m4.total + ' 分)');
    const m5 = zr((X, b) => { good(X, b); return { working: 'meningitis', resp: 'partial', dispo: 'home', esc: ['seize', 'shock'] }; });
    ok(m5.crit && !m5.pass, '疑似細菌性腦膜炎返家:列為重大安全錯誤');
    const c = OC.cases.men_bact, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 7 && rz.every((r) => r.src === 'R79') && OC.REFREAD.R79 && /German guidelines/.test(OC.REFS.R79[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_men_bact'), rz.length + ' 條計分規則全部引用德國 2023 指引(R79)並記錄讀了哪些部分;放在一床快診(PGY 以上)');
    ok(E.paperOpts(c).ords.includes('abx') && E.paperOpts(c).ords.includes('dexa') && E.paperOpts(c).ords.includes('bcx'), '紙上演練的選項有血液培養、dexamethasone 與抗生素');
  }

  log('\n【測試 36】新增急診常見病例:癲癇重積狀態(benzodiazepine 之後還在抽就接第二線;計分依 AES 2016 指引)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_se_convulsive'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q1, q2, q3;
    const s1 = zr((X, b) => { ask(X, b, 'wife'); exam(X, b, 'gen'); ord(X, b, 'benzo', 'poc_glu', 'o2', 'monitor'); a(X, { type: 'wait', m: 7 }); ord(X, b, 'asm_iv'); a(X, { type: 'wait', m: 15 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); q1 = gv(X, b); return { working: 'status_epi', resp: 'improved', dispo: 'icu', esc: ['again', 'resp'] }; });
    ok(s1.pass && !s1.crit && s1.total >= 85 && q1.spo2 === 97 && q1.gcs === 8, 'Benzodiazepine、還在抽就接第二線藥、重測、住加護:過關(' + s1.total + ' 分),抽搐停止、SpO₂ 97%');
    const s2 = zr((X, b) => { ask(X, b, 'wife'); ord(X, b, 'poc_glu', 'ct_head', 'cbc'); a(X, { type: 'wait', m: 16 }); q2 = gv(X, b); return { working: 'status_epi', resp: 'worse', dispo: 'icu', esc: ['again', 'resp'] }; });
    ok(s2.crit && !s2.pass && q2.spo2 === 82, '只抽血、排 CT,15 分鐘沒給 benzodiazepine:SpO₂ 82%,列為重大安全錯誤');
    const s3 = zr((X, b) => { ask(X, b, 'wife'); exam(X, b, 'gen'); ord(X, b, 'benzo', 'poc_glu', 'o2'); a(X, { type: 'wait', m: 12 }); a(X, { type: 'vitals', bed: b }); q3 = gv(X, b); return { working: 'status_epi', resp: 'partial', dispo: 'icu', esc: ['again', 'resp'] }; });
    ok(!s3.crit && !s3.pass && q3.gcs === 3, '只打一劑 benzodiazepine、還在抽卻沒有再打也沒接第二線:不是重大錯誤,但不過關(病人仍在抽搐)');
    const s4 = zr((X, b) => { ask(X, b, 'wife'); ord(X, b, 'asm_iv', 'poc_glu'); a(X, { type: 'wait', m: 15 }); return { working: 'status_epi', resp: 'worse', dispo: 'icu', esc: ['again', 'resp'] }; });
    ok(s4.crit && !s4.pass, '跳過 benzodiazepine 直接給第二線藥:列為重大安全錯誤');
    let q5; const s5 = zr((X, b) => { ask(X, b, 'wife'); exam(X, b, 'gen'); ord(X, b, 'benzo', 'poc_glu', 'o2', 'monitor'); a(X, { type: 'wait', m: 7 }); ord(X, b, 'benzo2'); a(X, { type: 'wait', m: 15 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); q5 = gv(X, b); return { working: 'status_epi', resp: 'improved', dispo: 'icu', esc: ['again', 'resp'] }; });
    ok(s5.pass && !s5.crit && s5.total === s1.total && q5.spo2 === 97, '第一劑之後還在抽,足量再打一次 benzodiazepine(不接第二線):一樣過關,抽搐停止');
    const c = OC.cases.se_convulsive, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 4 && rz.every((r) => r.src === 'R80') && OC.REFREAD.R80 && /American Epilepsy Society/.test(OC.REFS.R80[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_se_convulsive') && OC.stages.filter((s) => s.quick).length >= 24, rz.length + ' 條計分規則全部引用 AES 2016 指引(R80)並記錄讀了哪些部分;一床快診共 ' + OC.stages.filter((s) => s.quick).length + ' 題');
    ok(!E.TEST_TRACKS.tox.A.concat(E.TEST_TRACKS.tox.B).some((sid) => E.stage(sid).beds.some((bd) => ['men_bact', 'se_convulsive'].includes(bd.c))), '毒物前後測兩卷都不含這兩題');
  }

  log('\n【測試 37】新增急診常見病例:COPD 急性惡化合併高碳酸血症(氧氣滴定到 88–92%、NIV;計分依 GOLD 2023)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_copd_co2'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q1, q2;
    const good = (X, b, skip) => { ask(X, b, 'dau', 'chart'); exam(X, b, 'chest', 'neuro'); ord.apply(null, [X, b].concat(['o2_ctrl', 'vbg', 'neb', 'steroid', 'abx', 'niv', 'monitor', 'cxr'].filter((x) => x !== skip))); a(X, { type: 'wait', m: 22 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); };
    const c1 = zr((X, b) => { good(X, b); q1 = gv(X, b); return { working: 'copd', resp: 'improved', dispo: 'icu', esc: ['drowsy', 'gas'] }; });
    ok(c1.pass && !c1.crit && c1.total >= 85 && q1.gcs === 15 && q1.spo2 === 91, '控制性氧氣、血液氣體、支氣管擴張劑、類固醇、抗生素、NIV、重測、住加護:過關(' + c1.total + ' 分),意識恢復、SpO₂ 91%');
    const c2 = zr((X, b) => { ask(X, b, 'dau'); ord(X, b, 'vbg', 'cxr', 'neb', 'steroid'); a(X, { type: 'wait', m: 16 }); q2 = gv(X, b); return { working: 'copd', resp: 'worse', dispo: 'icu', esc: ['drowsy', 'gas'] }; });
    ok(c2.crit && !c2.pass && q2.gcs === 10 && q2.rr === 12 && q2.spo2 === 100, '面罩氧氣 15 L 一直沒調:15 分鐘後 GCS 10、呼吸 12/分(SpO₂ 仍 100%),列為重大安全錯誤');
    const c3 = zr((X, b) => { good(X, b, 'niv'); return { working: 'copd', resp: 'partial', dispo: 'icu', esc: ['drowsy', 'gas'] }; });
    ok(!c3.crit && !c3.pass, 'pH 7.25 又嗜睡卻沒有開始 NIV:不是重大錯誤,但治療門檻不過(' + c3.total + ' 分)');
    const c4 = zr((X, b) => { good(X, b); return { working: 'copd', resp: 'improved', dispo: 'home', esc: ['drowsy', 'gas'] }; });
    ok(c4.crit && !c4.pass, '急性呼吸衰竭返家:列為重大安全錯誤');
    const c = OC.cases.copd_co2, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 9 && rz.every((r) => r.src === 'R81') && OC.REFREAD.R81 && /GOLD Executive Summary/.test(OC.REFS.R81[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_copd_co2'), rz.length + ' 條計分規則全部引用 GOLD 2023 執行摘要(R81)並記錄讀了哪些部分;放在一床快診(PGY 以上)');
  }

  log('\n【測試 38】新增急診常見病例:勞動型熱中暑(量肛溫、快速降溫、輸液;計分依 2020 專家共識)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_heat_exert'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q1, q2, q3;
    const good = (X, b, how, extra) => { ask(X, b, 'friend', 'pmh'); exam(X, b, 'skin', 'heent'); ord.apply(null, [X, b, 'temp_core', how, 'fluids', 'monitor', 'poc_glu'].concat(extra || [])); a(X, { type: 'wait', m: 20 }); ord(X, b, 'temp_core'); a(X, { type: 'wait', m: 3 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); };
    const h1 = zr((X, b) => { good(X, b, 'cool_ice'); q1 = gv(X, b); return { working: 'heatstroke', resp: 'improved', dispo: 'icu', esc: ['rehot', 'cns'] }; });
    ok(h1.pass && !h1.crit && h1.total >= 85 && q1.t === 38.2 && q1.gcs === 13, '量肛溫、冷水浸泡、輸液、重量肛溫、住加護:過關(' + h1.total + ' 分),GCS 13');
    const h2 = zr((X, b) => { good(X, b, 'cool_evap'); return { working: 'heatstroke', resp: 'improved', dispo: 'icu', esc: ['rehot', 'cns'] }; });
    ok(h2.pass && !h2.crit && h2.total === h1.total, '改用噴水加風扇的蒸散降溫:一樣過關');
    const h3 = zr((X, b) => { good(X, b, 'cool_pack'); q3 = gv(X, b); return { working: 'heatstroke', resp: 'partial', dispo: 'icu', esc: ['rehot', 'cns'] }; });
    ok(!h3.pass && !h3.crit && q3.gcs === 6, '只放冰袋:降溫太慢,20 分鐘後仍抽搐、GCS 6;不是重大錯誤,但不過關');
    const h4 = zr((X, b) => { ask(X, b, 'friend'); ord(X, b, 'ct_head', 'cbc', 'chem', 'fluids', 'apap_iv'); a(X, { type: 'wait', m: 22 }); q2 = gv(X, b); return { working: 'heatstroke', resp: 'worse', dispo: 'icu', esc: ['rehot', 'cns'] }; });
    ok(h4.crit && !h4.pass && q2.gcs === 6, '只排檢查、打退燒藥,完全沒有主動降溫:抽搐、GCS 6,列為重大安全錯誤');
    const h5 = zr((X, b) => { good(X, b, 'cool_ice', ['ketorolac']); return { working: 'heatstroke', resp: 'improved', dispo: 'icu', esc: ['rehot', 'cns'] }; });
    ok(!h5.crit && !h5.pass, '降溫都做了但加打退燒藥:不是重大錯誤,治療門檻不過(' + h5.total + ' 分)');
    const c = OC.cases.heat_exert, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 7 && rz.every((r) => r.src === 'R82') && OC.REFREAD.R82 && /heat stroke in China/.test(OC.REFS.R82[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_heat_exert') && OC.stages.filter((s) => s.quick).length >= 26, rz.length + ' 條計分規則全部引用 2020 專家共識(R82)並記錄讀了哪些部分;一床快診共 ' + OC.stages.filter((s) => s.quick).length + ' 題');
    ok(!E.TEST_TRACKS.tox.A.concat(E.TEST_TRACKS.tox.B).some((sid) => E.stage(sid).beds.some((bd) => ['copd_co2', 'heat_exert'].includes(bd.c))), '毒物前後測兩卷都不含這兩題');
  }

  log('\n【測試 39】新增急診常見病例:骨盆骨折合併出血性休克(固定帶、FAST、tranexamic acid、輸血、找外科;計分依歐洲指引第六版)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_tr_pelvis'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q1, q2;
    const good = (X, b, skip) => { ask(X, b, 'pt', 'ems'); exam(X, b, 'back', 'abd'); ord.apply(null, [X, b].concat(['pelvic_binder', 'pocus', 'txa', 'mtp', 'xr_pelvis', 'monitor'].filter((x) => x !== skip))); con(X, b, 'gs'); a(X, { type: 'wait', m: 16 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); };
    const t1 = zr((X, b) => { good(X, b); q1 = gv(X, b); return { working: 'hemo_shock', resp: 'improved', dispo: 'proc', esc: ['bp', 'cold'] }; });
    ok(t1.pass && !t1.crit && t1.total >= 85 && q1.sbp === 92, '骨盆固定帶、FAST、tranexamic acid、輸血、聯絡外傷科、重測、送去止血:過關(' + t1.total + ' 分),血壓 92');
    const t2 = zr((X, b) => { ask(X, b, 'pt'); ord(X, b, 'fluids', 'cbc', 'ct_abd', 'xr_pelvis'); a(X, { type: 'wait', m: 16 }); q2 = gv(X, b); return { working: 'hemo_shock', resp: 'worse', dispo: 'icu', esc: ['bp', 'cold'] }; });
    ok(t2.crit && !t2.pass && q2.sbp === 68, '只輸晶體液、排 CT 等報告,沒輸血也沒找外科:15 分鐘後血壓 68,列為重大安全錯誤');
    const t3 = zr((X, b) => { good(X, b, 'txa'); return { working: 'hemo_shock', resp: 'improved', dispo: 'proc', esc: ['bp', 'cold'] }; });
    ok(!t3.crit && !t3.pass, '其他都做了但沒給 tranexamic acid:不是重大錯誤,治療門檻不過(' + t3.total + ' 分)');
    const t4 = zr((X, b) => { good(X, b, 'pelvic_binder'); return { working: 'hemo_shock', resp: 'partial', dispo: 'proc', esc: ['bp', 'cold'] }; });
    ok(!t4.crit && !t4.pass, '沒上骨盆固定帶:治療門檻不過(' + t4.total + ' 分)');
    const c = OC.cases.tr_pelvis, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 8 && rz.every((r) => r.src === 'R83') && OC.REFREAD.R83 && /sixth edition/.test(OC.REFS.R83[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_tr_pelvis'), rz.length + ' 條計分規則全部引用歐洲指引第六版(R83)並記錄讀了哪些部分;放在一床快診(PGY 以上)');
  }

  log('\n【測試 40】新增急診常見病例:膽結石急性胰臟炎(lipase、輸液、止痛、不給預防性抗生素;計分依 2026 伊比利–拉丁美洲指引)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_ap_gall'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q1;
    const good = (X, b, extra) => { ask(X, b, 'pain', 'etio', 'chart'); exam(X, b, 'abd', 'heent'); ord.apply(null, [X, b, 'lipase', 'chem', 'ecg', 'fluids', 'opioid', 'pocus'].concat(extra || [])); a(X, { type: 'wait', m: 28 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); };
    const p1 = zr((X, b) => { good(X, b); q1 = gv(X, b); return { working: 'pancreatitis', resp: 'improved', dispo: 'ward', esc: ['worse', 'fever'] }; });
    ok(p1.pass && !p1.crit && p1.total >= 85 && q1.pain === 4 && q1.hr === 96, 'Lipase、輸液、止痛、不給抗生素、重測、住院:過關(' + p1.total + ' 分),疼痛 4、心搏 96');
    const p2 = zr((X, b) => { good(X, b, ['abx']); return { working: 'pancreatitis', resp: 'improved', dispo: 'ward', esc: ['worse', 'fever'] }; });
    ok(!p2.crit && !p2.pass, '沒有感染證據卻給了預防性抗生素:不是重大錯誤,治療門檻不過(' + p2.total + ' 分)');
    const p3 = zr((X, b) => { ask(X, b, 'pain', 'etio'); exam(X, b, 'abd'); ord(X, b, 'lipase', 'chem', 'fluids'); a(X, { type: 'wait', m: 28 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'pancreatitis', resp: 'partial', dispo: 'ward', esc: ['worse', 'fever'] }; });
    ok(!p3.crit && !p3.pass, '疼痛 9 分卻沒給止痛藥:治療門檻不過(' + p3.total + ' 分)');
    const p4 = zr((X, b) => { good(X, b); return { working: 'pancreatitis', resp: 'improved', dispo: 'home', esc: ['worse', 'fever'] }; });
    ok(p4.crit && !p4.pass, '急性胰臟炎還有低血容徵象就返家:列為重大安全錯誤');
    const c = OC.cases.ap_gall, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 6 && rz.every((r) => r.src === 'R84') && OC.REFREAD.R84 && /iLATAM-AP/.test(OC.REFS.R84[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_ap_gall') && OC.stages.filter((s) => s.quick).length >= 28, rz.length + ' 條計分規則全部引用 2026 伊比利–拉丁美洲指引(R84)並記錄讀了哪些部分;一床快診共 ' + OC.stages.filter((s) => s.quick).length + ' 題');
    ok(!E.TEST_TRACKS.tox.A.concat(E.TEST_TRACKS.tox.B).some((sid) => E.stage(sid).beds.some((bd) => ['tr_pelvis', 'ap_gall'].includes(bd.c))), '毒物前後測兩卷都不含這兩題');
  }

  log('\n【測試 41】新增急診常見病例:張力性氣胸(臨床診斷、立刻做手指胸廓造口或放胸管;依急診醫師裁定採 ATLS 第 11 版)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_tptx'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q1, q2;
    const x1 = zr((X, b) => { exam(X, b, 'chest', 'heent'); ord(X, b, 'finger_thor', 'o2_100', 'monitor'); a(X, { type: 'wait', m: 3 }); ord(X, b, 'chest_tube'); ask(X, b, 'pt'); a(X, { type: 'wait', m: 10 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); q1 = gv(X, b); return { working: 'tptx', resp: 'improved', dispo: 'icu', esc: ['again', 'drain'] }; });
    ok(x1.pass && !x1.crit && x1.total >= 85 && q1.sbp === 112 && q1.spo2 === 96, '理學檢查後立刻做手指胸廓造口、接著放胸管、重測:過關(' + x1.total + ' 分),血壓 112、SpO₂ 96%');
    const x2 = zr((X, b) => { ask(X, b, 'pt'); ord(X, b, 'cxr', 'o2_100', 'vbg', 'cbc'); a(X, { type: 'wait', m: 9 }); q2 = gv(X, b); return { working: 'tptx', resp: 'worse', dispo: 'icu', esc: ['again', 'drain'] }; });
    ok(x2.crit && !x2.pass && q2.sbp === 62 && q2.spo2 === 74, '先照 X 光等片子、沒有減壓:8 分鐘後血壓 62、SpO₂ 74%,列為重大安全錯誤');
    const x3 = zr((X, b) => { exam(X, b, 'chest'); ord(X, b, 'finger_thor', 'o2_100'); a(X, { type: 'wait', m: 8 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'tptx', resp: 'improved', dispo: 'icu', esc: ['again', 'drain'] }; });
    ok(!x3.crit && !x3.pass, '只做手指胸廓造口、沒有接著放胸管:不是重大錯誤,治療門檻不過(' + x3.total + ' 分)');
    const x4 = zr((X, b) => { exam(X, b, 'chest', 'heent'); ord(X, b, 'chest_tube', 'o2_100', 'monitor'); a(X, { type: 'wait', m: 12 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'tptx', resp: 'improved', dispo: 'icu', esc: ['again', 'drain'] }; });
    ok(x4.pass && !x4.crit, '直接放胸管:也過關');
    const x5 = zr((X, b) => { exam(X, b, 'chest', 'heent'); ord(X, b, 'needle_decomp', 'o2_100', 'monitor'); a(X, { type: 'wait', m: 3 }); ord(X, b, 'chest_tube'); a(X, { type: 'wait', m: 10 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'tptx', resp: 'improved', dispo: 'icu', esc: ['again', 'drain'] }; });
    ok(x5.pass && !x5.crit, '針刺減壓後接著放胸管:仍算通過(不是首選,但不扣分)');
    const c = OC.cases.tptx, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 4 && rz.every((r) => (r.src === 'R85' || r.src === 'R87') && r.ev === 'part') && rz.filter((r) => r.src === 'R87').length === 2 && OC.REFREAD.R85 && OC.REFREAD.R87 && /11th ed/.test(OC.REFS.R87[0]) && OC.ORD.finger_thor && /needle length/.test(OC.REFS.R85[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_tptx'), rz.length + ' 條計分規則引用 ATLS 第 11 版(R87,原文未讀)或 R85,全部標為部分相符;放在一床快診(PGY 以上)');
  }

  log('\n【測試 42】新增急診常見病例:壞死性軟組織感染(早期照會外科、抗生素、血液培養、輸液;計分依 WSES 2022 臨床路徑)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_nsti'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q1, q2;
    const good = (X, b, skip) => { ask(X, b, 'pt', 'wound', 'chart'); exam(X, b, 'ext'); ord.apply(null, [X, b].concat(['bcx', 'fluids', 'abx', 'cbc', 'chem', 'vbg'].filter((x) => x !== skip))); con(X, b, 'gs'); a(X, { type: 'wait', m: 14 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); };
    const n1 = zr((X, b) => { good(X, b); q1 = gv(X, b); return { working: 'nsti', resp: 'partial', dispo: 'proc', esc: ['spread', 'shock'] }; });
    ok(n1.pass && !n1.crit && n1.total >= 85 && q1.sbp === 104, '照會外科、抗生素、血液培養、輸液、重測、送開刀房:過關(' + n1.total + ' 分),血壓 104');
    const n2 = zr((X, b) => { ask(X, b, 'pt'); exam(X, b, 'ext'); ord(X, b, 'bcx', 'fluids', 'abx', 'cbc', 'chem'); a(X, { type: 'wait', m: 28 }); q2 = gv(X, b); return { working: 'cellulitis', resp: 'worse', dispo: 'ward', esc: ['spread', 'shock'] }; });
    ok(n2.crit && !n2.pass && q2.sbp === 78, '當成蜂窩性組織炎、打抗生素收住院,沒有照會外科:25 分鐘後紅腫擴大、血壓 78,列為重大安全錯誤');
    const n3 = zr((X, b) => { good(X, b, 'abx'); return { working: 'nsti', resp: 'partial', dispo: 'proc', esc: ['spread', 'shock'] }; });
    ok(!n3.crit && !n3.pass, '有找外科但沒給抗生素:不是重大錯誤,治療門檻不過(' + n3.total + ' 分)');
    const n4 = zr((X, b) => { good(X, b); return { working: 'cellulitis', resp: 'partial', dispo: 'home', esc: ['spread', 'shock'] }; });
    ok(n4.crit && !n4.pass, '當成蜂窩性組織炎返家:列為重大安全錯誤');
    const c = OC.cases.nsti, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 7 && rz.every((r) => r.src === 'R86') && OC.REFREAD.R86 && /skin and soft tissue infections/.test(OC.REFS.R86[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && /meropenem/.test(c.rules.tx[1].l[1]) && /meropenem/.test(c.consult.med[0].r[1]) && E.quickPool('pgy').some((s) => s.id === 'quick_nsti') && OC.stages.filter((s) => s.quick).length >= 30, rz.length + ' 條計分規則全部引用 WSES 2022 臨床路徑(R86)並記錄讀了哪些部分;一床快診共 ' + OC.stages.filter((s) => s.quick).length + ' 題');
    ok(!E.TEST_TRACKS.tox.A.concat(E.TEST_TRACKS.tox.B).some((sid) => E.stage(sid).beds.some((bd) => ['tptx', 'nsti'].includes(bd.c))), '毒物前後測兩卷都不含這兩題');
  }

  log('\n【測試 43】首頁「急診常見病例」選單');
  { const q = E.commonStages();
    ok(q.length === 13 && q.every((s) => s.quick && s.rank === 'pgy' && s.beds.length === 1 && OC.cases[s.beds[0].c] && OC.cases[s.beds[0].c].cc), '選單列出 ' + q.length + ' 題,都是一床快診裡的單床病例,每題都有主訴可以當按鈕文字');
    ok(new Set(q.map((s) => s.beds[0].c)).size === 13 && !q.some((s) => /^(tox_|od_)/.test(s.beds[0].c)) && !E.TEST_TRACKS.tox.A.concat(E.TEST_TRACKS.tox.B).some((sid) => q.some((s) => s.id === sid)), '選單裡沒有重複、沒有毒物題,也沒有前後測的關卡');
    ok(OC.COMMON_GROUPS.reduce((n, g) => n + g.c.length, 0) === q.length && q.every((s) => OC.COMMON_GROUPS.some((g) => g.id === s.grp && g.c.includes(s.beds[0].c))) && OC.COMMON_GROUPS.every((g) => g.n[0] && g.n[1]), '選單分成 ' + OC.COMMON_GROUPS.length + ' 組,每一題都剛好屬於一組');
    const X = E.newGame(); const r = E.startStage(X, q[0].id);
    ok(X.rank === 'clerk' && !r.err && X.shift && X.shift.stage === q[0].id && E.quickPool('clerk').every((s) => s.set !== 'common'), '階級是 Clerk 也能從選單直接開始(每日一題與「再來一題」仍照階級,Clerk 抽不到這些題)');
  }

  log('\n【測試 44】新增急診常見病例:急性心因性肺水腫(給氧、盡早非侵襲性正壓通氣、nitroglycerin、靜脈利尿劑;計分依 2025 指引比較回顧與統合分析)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_ahf_apo'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q1, q2;
    const x1 = zr((X, b) => { exam(X, b, 'chest', 'heent'); ord(X, b, 'niv', 'o2_100', 'ntg_iv', 'diuretic', 'monitor', 'ecg', 'pocus'); ask(X, b, 'pt', 'fam'); a(X, { type: 'wait', m: 8 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); q1 = gv(X, b); return { working: 'chf', resp: 'improved', dispo: 'icu', esc: ['tire', 'urine'] }; });
    ok(x1.pass && !x1.crit && x1.total >= 85 && q1.spo2 === 95 && q1.sbp === 162, '給氧、上非侵襲性正壓通氣、靜脈 nitroglycerin、靜脈利尿劑、重測:過關(' + x1.total + ' 分),SpO₂ 95%、血壓 162');
    const x2 = zr((X, b) => { ask(X, b, 'pt'); ord(X, b, 'cxr', 'neb', 'steroid'); a(X, { type: 'wait', m: 16 }); q2 = gv(X, b); return { working: 'asthma', resp: 'worse', dispo: 'ward', esc: ['tire', 'urine'] }; });
    ok(x2.crit && !x2.pass && q2.spo2 === 80 && q2.rr === 40, '聽到哮鳴當成氣喘、沒有給氧也沒有通氣支持:15 分鐘後 SpO₂ 80%、呼吸 40/分,列為重大安全錯誤');
    const x3 = zr((X, b) => { exam(X, b, 'chest'); ord(X, b, 'o2_100', 'diuretic', 'pocus'); a(X, { type: 'wait', m: 6 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'chf', resp: 'partial', dispo: 'icu', esc: ['tire', 'urine'] }; });
    ok(!x3.crit && !x3.pass, '只給氧氣和利尿劑、沒有上非侵襲性正壓通氣:不是重大錯誤,治療門檻不過(' + x3.total + ' 分)');
    const x4 = zr((X, b) => { exam(X, b, 'chest'); ord(X, b, 'niv', 'o2_100', 'ntg_iv', 'diuretic', 'pocus'); a(X, { type: 'wait', m: 8 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'chf', resp: 'improved', dispo: 'home', esc: ['tire', 'urine'] }; });
    ok(x4.crit && !x4.pass, '改善後讓病人返家:列為重大安全錯誤');
    const x5 = zr((X, b) => { exam(X, b, 'chest', 'heent'); ord(X, b, 'niv', 'o2_100', 'diuretic', 'monitor', 'pocus'); a(X, { type: 'wait', m: 8 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'chf', resp: 'improved', dispo: 'icu', esc: ['tire', 'urine'] }; });
    const x6 = zr((X, b) => { exam(X, b, 'chest', 'heent'); ord(X, b, 'niv', 'o2_100', 'ntg', 'diuretic', 'monitor', 'pocus'); a(X, { type: 'wait', m: 8 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'chf', resp: 'improved', dispo: 'icu', esc: ['tire', 'urine'] }; });
    ok(!x5.crit && !x5.pass && x6.pass && !x6.crit, '其他都做了但沒有給 nitroglycerin:不是重大錯誤,治療門檻不過(' + x5.total + ' 分);改給舌下 nitroglycerin 也過關');
    const c = OC.cases.ahf_apo, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 7 && rz.filter((r) => r.src === 'R88').length === 6 && rz.filter((r) => r.src === 'R90' && r.ev === 'part' && JSON.stringify(r.w).includes('ntg_iv')).length === 1 && OC.REFREAD.R88 && OC.REFREAD.R90 && /acute heart failure/.test(OC.REFS.R88[0]) && /nitroglycerin/.test(OC.REFS.R90[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_ahf_apo'), rz.length + ' 條計分規則:6 條引用 R88,nitroglycerin 一條引用 R90 並標為部分相符;放在一床快診(PGY 以上)');
  }

  log('\n【測試 45】新增急診常見病例:沾黏性小腸阻塞(禁食、鼻胃管減壓、輸液、補鉀、CT、照會外科;計分依 Bologna 指引 2017)');
  { const zr = (f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_sbo_adh'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
      const p = f(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b); const sc = E.score(e.result); return { total: sc.total, pass: e.result.pass, crit: !e.result.gates[3].ok }; };
    let q1, q2;
    const good = (X, b, skip) => { ask(X, b, 'pt', 'stool', 'chart'); exam(X, b, 'abd'); ord.apply(null, [X, b].concat(['npo', 'ng_tube', 'fluids', 'kcl', 'ct_abd', 'cbc', 'chem', 'vbg'].filter((x) => x !== skip))); con(X, b, 'gs'); a(X, { type: 'wait', m: 12 }); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); };
    const n1 = zr((X, b) => { good(X, b); q1 = gv(X, b); return { working: 'sbo', resp: 'improved', dispo: 'ward', esc: ['strang', 'tube'] }; });
    ok(n1.pass && !n1.crit && n1.total >= 85 && q1.sbp === 118 && q1.hr === 96, '禁食、鼻胃管、輸液、補鉀、CT、照會外科、重測、收住院:過關(' + n1.total + ' 分),血壓 118、心搏 96');
    const n2 = zr((X, b) => { ask(X, b, 'pt'); ord(X, b, 'fluids', 'cbc'); a(X, { type: 'wait', m: 32 }); q2 = gv(X, b); return { working: 'age', resp: 'partial', dispo: 'home', esc: ['strang', 'tube'] }; });
    ok(n2.crit && !n2.pass && q2.spo2 === 92, '當成腸胃炎、打點滴後返家:30 分鐘沒放鼻胃管,大量嘔吐、SpO₂ 92%,列為重大安全錯誤');
    const n3 = zr((X, b) => { good(X, b, 'ng_tube'); return { working: 'sbo', resp: 'partial', dispo: 'ward', esc: ['strang', 'tube'] }; });
    ok(!n3.crit && !n3.pass, '其他都做了但沒有放鼻胃管:不是重大錯誤,治療門檻不過(' + n3.total + ' 分)');
    const n4 = zr((X, b) => { good(X, b); return { working: 'sbo', resp: 'improved', dispo: 'obs', esc: ['strang', 'tube'] }; });
    ok(n4.pass && !n4.crit, '動向選留觀:也過關');
    const c = OC.cases.sbo_adh, rz = ['tx', 're', 'crit'].reduce((x, gk) => x.concat(c.rules[gk] || []), []);
    ok(rz.length === 8 && rz.every((r) => r.src === 'R89') && OC.REFREAD.R89 && /Bologna guidelines/.test(OC.REFS.R89[0]) && c.dxOpts.every((d) => OC.DX[d]) && Object.keys(c.res).every((o2) => OC.ORD[o2]) && Object.keys(c.consult).every((sv) => OC.SVC[sv]) && E.quickPool('pgy').some((s) => s.id === 'quick_sbo_adh') && OC.stages.filter((s) => s.quick).length >= 32, rz.length + ' 條計分規則全部引用 Bologna 指引(R89)並記錄讀了哪些部分;一床快診共 ' + OC.stages.filter((s) => s.quick).length + ' 題');
    ok(!E.TEST_TRACKS.tox.A.concat(E.TEST_TRACKS.tox.B).some((sid) => E.stage(sid).beds.some((bd) => ['ahf_apo', 'sbo_adh'].includes(bd.c))) && E.commonStages().some((s) => s.id === 'quick_ahf_apo') && E.commonStages().some((s) => s.id === 'quick_sbo_adh'), '毒物前後測兩卷都不含這兩題;兩題都列在首頁「急診常見病例」選單');
  }

  log('\n【測試 47】帶狀疱疹胸痛:沒做心電圖就當肌肉拉傷返家列為重大錯誤(臨床教師 2026-12-10 決定)');
  {
    const Z = (next) => { const X = E.newGame(); X.rank = 'pgy'; X.prog = 99; E.startStage(X, 'quick_cp_zoster'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b }); return a(X, { type: 'submit', bed: b, p: { working: 'zoster', danger: [], next, keys: ['hx:char', 'hx:rash', 'pe:skin'] } }).result; };
    const bad = Z('home'), good = Z('ecg_av');
    ok(!bad.gates[3].ok && !bad.pass, '選「肌肉拉傷、止痛返家」:重大安全錯誤,不過關');
    ok(good.gates[3].ok, '選「一張心電圖、抗病毒藥與止痛」:沒有重大錯誤');
  }

  {
    const X = E.newGame(); X.rank = 'pgy'; X.prog = 99; E.startStage(X, 'quick_cp_zoster'); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
    a(X, { type: 'exam', bed: b, id: 'skin' }); const g = a(X, { type: 'submit', bed: b, p: { working: 'zoster', danger: [], next: 'home', keys: ['pe:skin'] } }).result.gates[3], it = g.items.find((x) => !x.ok);
    ok(!g.ok && it && /沒有安排心電圖/.test(it.l[0]) && !/沒看皮膚|no look at the skin/.test(it.l.join()), '真的檢查過皮膚再選返家:仍是重大錯誤,但不會說玩家沒看皮膚');
  }

  log('\n【測試 48】「前往下一階段」只在職涯關卡之間接續');
  {
    const nx = (stage, prog, pass) => E.nextStage({ prog }, { stage, pass: pass !== false }); const car = OC.stages.filter((s) => !s.free);
    ok(car.slice(0, -1).every((s, i) => nx(s.id, 7) === car[i + 1].id), '職涯每一關(含重玩)都接到正確的下一關');
    ok(nx('vs_exam', 7) === null, '重玩 VS 最終考核通過:不會誤開自由關卡');
    ok(OC.stages.filter((s) => s.free).every((s) => nx(s.id, 99) === null), '自由關卡、快診、測驗都不會接到別關');
    ok(nx('clerk_exam', 1) === null && nx('clerk_practice', 7, false) === null, '下一關還沒解鎖、或這一關沒通過:不給下一關');
  }

  log('\n【測試 49】文字對比(WCAG AA 4.5:1)');
  {
    const css = require('fs').readFileSync(require('path').join(__dirname, '..', 'css', 'style.css'), 'utf8');
    const lum = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4))).reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0);
    const cr = (p, q) => { const x = lum(p), y = lum(q); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const mute = [...css.matchAll(/--mute:(#[0-9a-f]{6})/g)].pop()[1];
    ok(['#ffffff', '#fff8e6', '#f3f0ea', '#e3ddd2'].every((bg) => cr(mute, bg) >= 4.5), '次要文字在白卡、每日病例、頁面與時間列底色上都讀得清楚');
    const tt = [...css.matchAll(/\.t[1-5]\{background:(#[0-9a-f]{6})\}/g)].map((m) => m[1]); ok(tt.length === 5 && tt.every((c) => cr(c, '#ffffff') >= 4.5), '五級檢傷標籤的白字都讀得清楚');
  }

  log('\n【測試 52】手機版換床滑入動畫不會撐出橫向捲軸');
  { const css = require('fs').readFileSync(require('path').join(__dirname, '../css/style.css'), 'utf8'); const m = /@keyframes swapin\{from\{opacity:0;transform:translateX\((\d+)px\)/.exec(css), pad = /@media\(max-width:\d+px\)\{[^}]*main\{[^}]*padding:[^;}]*?(\d+)px[;}]/.exec(css);
    ok(m && +m[1] <= 8, '滑入位移不超過頁面邊距 8px(實際 ' + (m && m[1]) + 'px)'); }

  log('\n【測試 53】影像視窗與交班表單的鍵盤與報讀支援');
  { const ui = require('fs').readFileSync(require('path').join(__dirname, '../js/ui.js'), 'utf8');
    ok(/class="vcard[^>]*role="dialog" aria-modal="true" tabindex="-1" aria-label=/.test(ui) && /vc\.focus\(\{ preventScroll: true \}\)/.test(ui) && /viewWas = null; if \(vb/.test(ui), '影像視窗有名稱;打開時焦點移進視窗,關掉後回到原本的按鈕');
    ok(/class="vimg" data-a="vzoom" role="button" tabindex="0"/.test(ui) && /\.vimg\[data-a\]/.test(ui) && /ev\.key === 'Tab' && S\.ui\.view/.test(ui), '放大影像可用鍵盤操作;Tab 留在視窗內');
    ok(/\.owner', owners[^;]*aria-label=/.test(ui) && /\.when', whens[^;]*aria-label=/.test(ui) && OC.Engine, '未完成事項的兩個下拉選單都有標籤'); }

  log('\n【測試 54】Tintinalli 9 版當 23 條重大錯誤的第二出處(臨床教師 2026-12-24 同意);不參與計分');
  { const fs2 = require('fs'), pa = require('path');
    const two = []; let other = 0; for (const id in OC.cases) for (const g of ['tx', 're', 'crit']) for (const r of OC.cases[id].rules[g] || []) { if (r.src2) { two.push(Object.assign({ id, g }, r)); } if (r.src2 && g !== 'crit') other++; }
    ok(two.length === 29 && other === 0 && two.every((r) => r.src2 === 'R91' && r.src && r.src !== 'R91' && OC.REFS[r.src] && r.src2n && /^第 \d+A? 章:/.test(r.src2n[0]) && /^Chapter \d+A?: /.test(r.src2n[1])), '29 條重大錯誤各有第二出處 R91(2026-12-30 再加 6 條) 與中英文章節摘要;原本的出處都還在');
    ok(/Tintinalli/.test(OC.REFS.R91[0]) && OC.REFS.R91[1] === '2020' && /沒有從頭讀到尾/.test(OC.REFREAD.R91[0]) && /不作計分依據/.test(OC.REFREAD.R91[0]), 'R91 登記了書目與讀到的範圍,並註明不作計分依據');
    { const ap = OC.cases.abd_appy.rules.crit[0]; ok(ap.src === 'R5' && !ap.src2 && JSON.stringify(ap.w) === '{"dispo":"home"}' && /12 小時內回診/.test(ap.fix[0]) && /within 12 hours/.test(ap.fix[1]), '闌尾炎的「正確做法」補上診斷不明時 12 小時內回診的條件(臨床教師 2026-12-24 同意);規則與出處不變'); }
    ok(OC.cases.tox_op.rules.crit[0].src2n[0].startsWith('第 201 章') && /有機磷/.test(OC.cases.tox_op.rules.crit[0].src2n[0]), '有機磷中毒對的是農藥一章(201),不是鴉片類');
    const eng = fs2.readFileSync(pa.join(__dirname, '../js/engine.js'), 'utf8'), ui = fs2.readFileSync(pa.join(__dirname, '../js/ui.js'), 'utf8');
    ok(!/src2/.test(eng.replace('src2: r.src2, src2n: r.src2n,', '')) && /t\('srcRef2'\)/.test(ui) && /\$\{evc\}\$\{ref2\}/.test(ui), '引擎只把第二出處帶到回顧畫面,沒有任何計分判斷用到它;回顧畫面會顯示');
  }

  log('\n【測試 55】畫面修正:小按鈕不再被壓成 54px;回顧的線索顯示名稱而不是代號');
  { const fs3 = require('fs'), pa3 = require('path'); const css = fs3.readFileSync(pa3.join(__dirname, '../css/style.css'), 'utf8');
    ok(/button\.mini\{white-space:nowrap;width:auto\}/.test(css) && /\.bedcard \.btnrow button\.mini\{white-space:normal;max-width:100%/.test(css) && css.indexOf('button.mini{white-space:nowrap;width:auto}') > css.indexOf('.mini{width:54px'), '「請學長…」等小按鈕寬度跟著文字走(蓋過頭像用的 .mini 54px),英文太長時可換行');
    const X5 = E.newGame(); X5.prog = 99; E.startStage(X5, OC.stages.find((s) => s.quick && s.beds[0].c === 'dka_lowk').id); const b5 = X5.shift.beds[0].bed;
    a(X5, { type: 'order', bed: b5, id: 'insulin_inf' }); E.tick(X5, 40); const r5 = a(X5, { type: 'submit', bed: b5, p: { working: OC.cases.dka_lowk.dxOpts[0], resp: 'improved', dispo: 'home' } }).result;
    const cls = [].concat(...r5.gates[3].items.map((x) => x.clues || []));
    ok(cls.length > 0 && cls.every((c) => c.l[0] !== c.id && c.l[1] !== c.id) && cls.some((c) => c.id === 'vbg' && c.l[0] === OC.ORD.vbg.n[0]), '酮酸中毒的重大錯誤線索顯示「' + OC.ORD.vbg.n[0] + '」而不是代號 vbg');
    let bad = 0, n5 = 0; for (const id in OC.cases) for (const g of ['tx', 're', 'crit']) for (const r of OC.cases[id].rules[g] || []) for (const cl of [].concat(r.clue || [])) { n5++; const kv = cl.split(':'); if (!(kv.length === 1 ? OC.ORD[cl] : kv[0] === 'hx' ? OC.cases[id].hx.some((h) => h.id === kv[1]) : kv[0] === 'pe' ? OC.PE[kv[1]] : kv[0] === 'seen' ? OC.ORD[kv[1]] : 0)) bad++; }
    ok(n5 > 100 && bad === 0, '全部 ' + n5 + ' 個線索代號都對得到問診、理學檢查或醫囑');
  }

  log('\n【測試 56】第一次開啟就能離線;影像視窗標題在窄螢幕不擠壓');
  { const fs4 = require('fs'), pa4 = require('path'); const ui4 = fs4.readFileSync(pa4.join(__dirname, '../js/ui.js'), 'utf8'), css4 = fs4.readFileSync(pa4.join(__dirname, '../css/style.css'), 'utf8'), sw4 = fs4.readFileSync(pa4.join(__dirname, '../sw.js'), 'utf8');
    ok(/const first = !navigator\.serviceWorker\.controller;/.test(ui4) && /register\('sw\.js'\)\.then\(\(\) => navigator\.serviceWorker\.ready\)/.test(ui4) && /if \(!first\) return;/.test(ui4) && /script\[src\],link\[rel="stylesheet"\]\[href\]/.test(ui4) && /addEventListener\('controllerchange', warm, \{ once: true \}\)/.test(ui4), '第一次來訪時,離線快取接手後把首頁、程式與樣式再要一次存起來;之後的來訪不重複');
    ok(/caches\.match\(req, \{ ignoreSearch: true \}\)/.test(sw4) && /req\.mode === 'navigate'/.test(sw4), '離線時首頁改用存下來的那一份');
    ok(/@media\(max-width:480px\)\{\.vhead\{[^}]*\}\.vhead b\{order:9;flex:1 1 100%\}\.vhead \.tm\{margin-left:auto\}\}/.test(css4), '窄螢幕的影像視窗:類別、時間、關閉在第一行,標題獨占第二行');
  }

  log('\n【測試 57】存檔缺欄位或讀不出來時不會整頁空白');
  { const fs5 = require('fs'), pa5 = require('path'); const ui5 = fs5.readFileSync(pa5.join(__dirname, '../js/ui.js'), 'utf8');
    ok(/function mend\(s\) \{ const d = E\.newGame\(\);/.test(ui5) && /S = mend\(s \|\| E\.newGame\(\)\);/.test(ui5) && /\(sc === 'shift' && !s\.shift\) \|\| \(sc === 'debrief' && !s\.debrief\)\) s\.ui\.screen = 'home'/.test(ui5), '讀檔時補上缺少的欄位;畫面和資料對不上就回首頁');
    ok(/try \{ render\(\); \} catch \(e\) \{ rescue\(\); \}/.test(ui5) && /localStorage\.setItem\(KEY \+ '_bad', raw\)/.test(ui5) && /\['shift', 'carry', 'debrief', 'test'\]\.forEach\(\(k\) => \{ S\[k\] = null; \}\)/.test(ui5), '第一次畫面就出錯:原檔另存一份,只丟掉沒打完的那一班,回首頁');
    ok(/saveFix: \['[^']+', '[^']+'\]/.test(ui5) && /flash\(t\('saveFix'\)\)/.test(ui5), '有中英文訊息告訴玩家發生了什麼');
    ok(['csvout', 'batch', 'versheet', 'grokq'].every((id) => new RegExp('id="' + id + '"[^>]*aria-label=').test(ui5)), '四個沒有標籤的輸入框補上給報讀軟體的名稱');
  }

  log('\n【測試 58】判讀快手:出題、計分、圖鑑、和前後測隔開');
  { const pool = E.speedPool(); const tc = new Set(); OC.stages.forEach((st) => { if (st.test || st.kind === 'test') st.beds.forEach((b) => tc.add(b.c)); }); const inTest = new Set(); tc.forEach((c) => JSON.stringify(OC.cases[c]).replace(/"v":"([a-z_0-9]+)"/g, (m, id) => { inTest.add(id); return m; }));
    ok(pool.length === 20 && tc.size === 16 && pool.every((id) => !inTest.has(id)) && !pool.includes('e_hyperk2'), '題庫 20 張,16 個前後測病例指定的圖都不出,要跟前一張比較的圖也不出');
    ok(pool.every((id) => { const o = OC.visOptions(id, 'k'); return o.length === 4 && new Set(o).size === 4 && o.includes(OC.VIS[id].ans) && o.every((k) => OC.VLAB[k] && OC.VLAB[k][0] && OC.VLAB[k][1]); }), '每張四個不同的選項,含正確答案,都有中英文');
    const X = E.newGame(); let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647; const r1 = E.speedRound(X, rnd); ok(r1.length === 10 && new Set(r1).size === 10, '一輪 10 張不重複');
    ok(E.speedPts(false, true, 1, 0) === 0 && E.speedPts(true, true, 1, 1) === 150 && E.speedPts(true, true, 0, 3) === 140 && E.speedPts(true, true, 0, 99) === 200 && E.speedPts(true, false, 1, 9) === 100, '計分:答錯 0;答對 100 加剩餘時間(最多 50)與連對(最多 100);不限時固定 100');
    ok(E.speedSec('us', false) === 20 && E.speedSec('ecg', false) === 30 && E.speedSec('ecg', true) === 40, '影像 20 秒、心電圖 30 秒,對照模式各多 10 秒');
    const prog0 = X.prog, rank0 = X.rank, hist0 = X.history.length; const e1 = E.speedEnd(X, r1.map((id, i) => ({ id, ok: i >= 3 })), true, 900, 7); ok(e1.fresh === 7 && X.xp === 35 && e1.newBest && X.speed.best === 900 && e1.ach.includes('combo5') && E.speedGot(X) === 7, '收集 7 張、+35 經驗值、記最佳分數、拿到「連對五張」');
    ok(X.prog === prog0 && X.rank === rank0 && X.history.length === hist0 && !X.best, '不影響階級、進度、通關紀錄');
    const r2 = E.speedRound(X, rnd); ok(r1.slice(0, 3).every((id) => r2.includes(id)) && r2.filter((id) => X.speed.got[id]).length === 0, '上一輪答錯的三張這一輪都會出,其餘先出沒答對過的');
    const e2 = E.speedEnd(X, r1.slice(3).map((id) => ({ id, ok: true })), true, 500, 2); ok(e2.fresh === 0 && e2.xp === 0 && !e2.newBest && X.speed.best === 900, '重複答對不再給經驗值;分數較低不改最佳');
    const e3 = E.speedEnd(X, pool.map((id) => ({ id, ok: true })), false, 5000, 20); ok(e3.ach.includes('album') && X.speed.best === 900 && X.speed.combo === 7 && !Object.keys(X.speed.miss).length, '收齊拿到「圖鑑收齊」;不限時不列入最佳分數與連對紀錄');
    const Y = E.load(E.save(X)); ok(E.speedGot(Y) === 20, '圖鑑存得下、讀得回');
  }

  log('\n【測試 59】今日同題與線索推理');
  { const d1 = E.speedDaily(20817); ok(d1.join() === E.speedDaily(20817).join() && d1.length === 10 && new Set(d1).size === 10 && d1.every((id) => E.speedPool().includes(id)), '今日同題:同一天每個人抽到一樣的十張,都在題庫裡');
    const days = Array.from({ length: 30 }, (_, i) => E.speedDaily(20817 + i).join()); ok(new Set(days).size === 30 && new Set(days.join().split(',')).size === 20, '連續 30 天題組都不同,而且 20 張都輪得到');
    const X = E.newGame(); const tc = new Set(); OC.stages.forEach((st) => { if (st.test || st.kind === 'test') st.beds.forEach((b) => tc.add(b.c)); }); ok(E.huntPool(X).length === 0, '新玩家還沒接過病人,線索推理沒有題目(不先破梗)');
    X.met = {}; Object.keys(OC.cases).forEach((k) => { X.met[k] = 1; }); const p = E.huntPool(X); ok(p.length === 34 && p.every((id) => !tc.has(id)), '全部接過時有 34 位,16 個前後測病例都不出');
    ok(p.every((id) => { const c = E.huntClues(id); return c.length >= 3 && c.length <= 6 && c.every((x) => x.l[0] && x.l[1] && x.x[0] && x.x[1]); }), '每位 3 到 6 條線索,都有中英文');
    ok(p.every((id) => { const R = OC.cases[id].rules.dx, o = E.huntOpts(id); return o.length >= 4 && new Set(o).size === o.length && o.filter((d) => R.core.includes(d) || (R.syn || []).includes(d)).length === 1 && o.includes(R.core[0]) && o.every((d) => OC.DX[d]); }), '選項裡剛好一個正確答案;病例規則也算對的其他診斷不當干擾選項');
    ok(['cp_evolving', 'vs_cp_early', 'l_trop'].every((id) => E.huntClues(id).some((x) => x.id === 'ecg' && x.re && x.abn)), '要靠追蹤才看得出來的三位,線索用的是有變化的那一次心電圖');
    ok(E.huntPts(true, 1, 0) === 100 && E.huntPts(true, 3, 0) === 80 && E.huntPts(true, 1, 1) === 70 && E.huntPts(true, 6, 2) === 10 && E.huntPts(false, 1, 3) === 0 && E.HUNT.WRONG > E.HUNT.CLUE * 2, '計分:多看一條扣 10,猜錯扣 30(比多看兩條還重),最低 10,沒答出來 0');
    const r = E.huntRound(X, () => 0.3); const e = E.huntEnd(X, r.map((id) => ({ id, solved: true, wrong: 0 })), 480); ok(r.length === 5 && e.fresh === 5 && X.xp === 25 && e.newBest && e.ach.includes('sleuth') && !E.huntRound(X, () => 0.3).some((id) => r.includes(id)), '一輪五位;全部第一次猜對拿到成就;下一輪先出還沒破解的');
    ok(X.prog === 0 && X.rank === 'clerk' && !X.history.length && !X.best, '不影響階級、進度、通關紀錄');
    const Y = E.newGame(); Y.best = { quick_ap_gall: { score: 80, stars: 2 } }; ok(E.huntPool(Y).join() === 'ap_gall', '舊存檔沒有「接過的病人」紀錄時,用最佳成績補');
    const uiT = require('fs').readFileSync(require('path').join(__dirname, '../js/ui.js'), 'utf8'); ok(!/\.replace\('\{[a-z]\}'/.test(uiT), '對照模式:中英文兩份的 {n} 都要換掉,不再出現「{n}-day streak」');
  }

  log('\n【測試 60】首頁順序、小遊戲紀錄的保護、線索推理的鍵盤操作');
  { const u6 = require('fs').readFileSync(require('path').join(__dirname, '../js/ui.js'), 'utf8');
    ok(/\$\{contCard\(\)\}\$\{newbie \? howto : playerCard\(\)\}\$\{dailyCard\(\)\}/.test(u6) && /<details class="howto">/.test(u6), '第一次來的人先看到「三步上手」;玩過的人收合');
    ok(/\['speed', 'hunt', 'met', 'best', 'ach', 'days', 'look', 'quest'\]\.forEach/.test(u6) && /\['got', 'miss'\]\.forEach/.test(u6), '小遊戲與成就的紀錄型別不對時丟掉重來,不影響進度');
    ok(/data-a="huntPick" data-pick="\$\{k\}" data-n="\$\{i \+ 1\}"/.test(u6) && /ev\.key === '0' \? '\[data-a="huntMore"\]/.test(u6), '線索推理可按數字選診斷、0 再看一條');
    ok(E.huntPool({ met: Object.fromEntries(Object.keys(OC.cases).map((k) => [k, 1])) }).every((id) => E.huntOpts(id).length <= 9), '選項不超過 9 個,數字鍵按得到每一個');
  }

  log('\n【測試 61】等級、裝扮、每日任務');
  { ok(E.level(0) === 1 && E.level(59) === 1 && E.level(60) === 2 && E.level(1979) === 9 && E.level(1980) === 10 && E.level(99999) === 10, '經驗值換等級,最高 10 級');
    ok(new Set(E.LOOKS.map((x) => x.lv)).size === 9 && E.LOOKS.every((x) => x.lv >= 2 && x.lv <= 10 && x.ic && x.n[0] && x.n[1]), '2 到 10 級每一級都解鎖一樣東西,都有中英名稱');
    const X = E.newGame(); X.xp = 170; const u = E.levelUp(X); ok(u.lv === 3 && u.got.map((x) => x.id).join() === 'star,cat' && X.look.mk === 'star' && X.look.bd === 'cat' && E.levelUp(X) === null, '升級解鎖並自動戴上;同一級只通知一次');
    X.look.mk = null; X.xp = 310; E.levelUp(X); ok(X.look.mk === null && E.lookOn(X, 'mk') === null && E.lookOn(X, 'bd').id === 'cat', '玩家選「不用」以後,升級不會自動換上');
    ok(E.lookOn({ xp: 0, look: { mk: 'crown' } }, 'mk') === null && E.lookOn({ xp: 9999, look: { mk: 'cat' } }, 'mk') === null, '還沒解鎖或放錯格的不顯示');
    const full = { met: Object.fromEntries(Object.keys(OC.cases).map((k) => [k, 1])) }; const g = (st, d) => E.quests(st, d).ids.map((id) => E.QUESTS.find((x) => x.id === id).g).join();
    ok(Array.from({ length: 60 }, (_, i) => i).every((i) => { const a = E.newGame(), b = E.newGame(); b.met = full.met; return g(a, 20817 + i) === 'case,speed,case' && new Set(a.quest.ids).size === 3 && g(b, 20817 + i) === 'case,speed,hunt'; }), '每天三項不重複;線索推理沒開放時改成第二項病例任務');
    const Q = E.newGame(); Q.met = full.met; Q.quest = { dn: 5, ids: ['c_ask', 's_combo', 'h_two'], done: {} };
    ok(E.questHit(Q, 5, { k: 'case', pass: true, asked: false, stars: 1 }).xp === 0 && E.questHit(Q, 5, { k: 'speed', right: 9, combo: 3, timed: false }).xp === 0, '關鍵問題沒問完、或不限時的連對,不算完成');
    const a1 = E.questHit(Q, 5, { k: 'case', pass: true, asked: true, stars: 1 }), a2 = E.questHit(Q, 5, { k: 'case', pass: true, asked: true, stars: 3 }), a3 = E.questHit(Q, 5, { k: 'speed', right: 3, combo: 3, timed: true }), a4 = E.questHit(Q, 5, { k: 'hunt', first: 2, solved: 3 });
    ok(a1.xp === 10 && a2.xp === 0 && a3.xp === 10 && a4.xp === 30 && a4.all && Q.xp === 50, '每項 10,同一項不重複給,三項全完成再 20');
    ok(E.quests(Q, 6).dn === 6 && !Object.keys(Q.quest.done).length && Q.rank === 'clerk' && Q.prog === 0, '隔天換新的三項;不影響職級與進度');
    const sc = require('fs').readFileSync(require('path').join(__dirname, '../js/scene.js'), 'utf8'); ok(/plain = sh\.kind === 'test', mk = plain \? null/.test(sc), '前後測的場景不顯示裝扮');
    const fs = require('fs'), pt = require('path'), cj = fs.readFileSync(pt.join(__dirname, '../data/cast.js'), 'utf8'); ok(E.LOOKS.filter((x) => x.slot === 'bd').every((x) => fs.existsSync(pt.join(__dirname, '../assets/cast/buddy_' + x.id + '.webp')) && cj.includes('"buddy_' + x.id + '"')), '五隻夥伴都有圖檔與尺寸資料');
  }

  log('\n【測試 50】AI 模擬影像接到正確病例(臨床教師 2026-12-22、12-23 同意)');
  {
    const C = OC.cases, ai = Object.keys(OC.VIS).filter((k) => OC.VIS[k].ai).sort();
    ok(ai.join() === 's_nsti,s_urtic,u_apo,u_gall,u_nsti,u_tptx' && C.tptx.res.pocus[0].v === 'u_tptx' && C.ahf_apo.res.pocus[0].v === 'u_apo' && C.nsti.pe.ext[0].v === 's_nsti' && C.nsti.res.pocus[0].v === 'u_nsti' && C.ana_shrimp.pe.skin[0].v === 's_urtic' && C.ap_gall.res.pocus[0].v === 'u_gall', '六張 AI 影像各接在自己的病例;沒有同意的影像不會出現');
    ok(ai.every((k) => /SIM・AI/.test(OC.VIS[k].draw(false)) && !/<ellipse/.test(OC.VIS[k].draw(false)) && /<ellipse/.test(OC.VIS[k].draw(true))), '畫面標明 AI 模擬;判讀前不顯示病灶框,判讀後才顯示');
  }

  log('\n【測試 51】配樂音檔存在,載入失敗時有備援');
  {
    const fs3 = require('fs'), path3 = require('path'), root = path3.join(__dirname, '..'), js = fs3.readFileSync(path3.join(root, 'js/music.js'), 'utf8');
    const sz = ['calm', 'urgent'].map((k) => { try { return fs3.statSync(path3.join(root, 'assets/music/' + k + '.mp3')).size; } catch (e) { return 0; } });
    ok(sz.every((n) => n > 200e3 && n < 1.5e6) && /assets\/music\/calm\.mp3/.test(js) && /assets\/music\/urgent\.mp3/.test(js), '兩首配樂都在 assets/music,每首小於 1.5 MB');
    ok(/files = 'fail'/.test(js) && /files !== 'fail'\) return/.test(js) && /function calmBar/.test(js) && /function urgBar/.test(js), '音檔載入失敗時退回即時演算的配樂');
  }

  log('\n【測試 46】病例資料的內部引用都存在(新增病例時防止打錯代號)');
  { const fs2 = require('fs'), path2 = require('path'); const bad = []; const svc = new Set((JSON.stringify(OC.SVC).match(/"[a-z_]+"/g) || []).map((s) => s.slice(1, -1)));
    for (const id in OC.cases) { const c = OC.cases[id]; const hxs = new Set((c.hx || []).map((q) => q.id)); const pes = new Set(Object.keys(c.pe || {}));
      const chk = (o) => { if (typeof o !== 'string' || o === 'vit') return; const i = o.indexOf(':'); const p = i > 0 ? o.slice(0, i) : 'ord', x = i > 0 ? o.slice(i + 1) : o;
        const okk = p === 'ord' || p === 'seen' ? !!OC.ORD[x] : p === 'hx' ? hxs.has(x) : p === 'pe' ? pes.has(x) : p === 'consult' ? svc.has(x) : false; if (!okk) bad.push(id + ':' + o); };
      const walk = (w) => { if (!w || typeof w !== 'object') return; if (Array.isArray(w)) return w.forEach(walk); for (const k in w) { const v = w[k]; if (['t', 'done', 'any', 'notDone'].includes(k)) [].concat(v).forEach(chk); else if ((k === 'since' || k === 're') && v) [].concat(v.ids || [], v.what || []).forEach(chk); if (typeof v === 'object') walk(v); } };
      for (const g of ['tx', 're', 'crit']) for (const r of c.rules[g] || []) { walk(r.w); (r.clue || []).forEach(chk); if (r.src && !OC.REFS[r.src]) bad.push(id + ':src ' + r.src); }
      JSON.stringify(c, (k, v) => { if (k === 'v' && typeof v === 'string' && !/^e_/.test(v) && !fs2.existsSync(path2.join(__dirname, '..', 'assets', 'vis', v + '.webp'))) bad.push(id + ':img ' + v); return v; }); }
    for (const s of OC.stages) for (const bd of (s.beds || []).concat(...(s.variants || []))) if (bd && bd.c && !OC.cases[bd.c]) bad.push(s.id + ':case ' + bd.c);
    const vb = []; for (const vid of OC.VIS_RASTER) { const sv = OC.VIS[vid].draw(true); const [, W, H] = sv.match(/viewBox="0 0 (\d+) (\d+)"/).map(Number);
      if (!fs2.existsSync(path2.join(__dirname, '..', 'assets', 'vis', vid + '.webp'))) vb.push(vid + ' 沒有圖檔');
      for (const m of sv.matchAll(/<ellipse cx="([\d.]+)" cy="([\d.]+)" rx="([\d.]+)" ry="([\d.]+)"/g)) { const [cx, cy, rx, ry] = m.slice(1).map(Number); if (cx - rx < 0 || cy - ry < 0 || cx + rx > W || cy + ry > H) vb.push(vid + ' 病灶框超出畫面'); } }
    for (const vid in OC.VIS) for (const k of [OC.VIS[vid].ans].concat(OC.VIS[vid].x || [])) if (!OC.VLAB[k] || !OC.VLAB[k][0] || !OC.VLAB[k][1]) vb.push(vid + ' 選項缺中英標籤:' + k);
    ok(!vb.length, OC.VIS_RASTER.length + ' 張影像都有圖檔、病灶框都在畫面內;' + Object.keys(OC.VIS).length + ' 張影像的判讀選項都有中英標籤' + (vb.length ? '(' + vb.slice(0, 4).join('、') + ')' : ''));
    ok(!bad.length, '計分規則、線索、出處、影像檔、關卡用到的病例代號都存在' + (bad.length ? '(斷掉:' + bad.slice(0, 5).join('、') + ')' : '(' + Object.keys(OC.cases).length + ' 個病例、' + OC.stages.length + ' 個關卡)'));
  }

  log('\n【測試 31】紙上演練:進診間前先寫打算,回顧時和實際處置對照(不計分)');
  { const start = (id, rank) => { const X = E.newGame(); X.rank = rank; E.startStage(X, id); return X; };
    const X = start('quick_sym_meth', 'r'), enc = E.paperOn(X), c = OC.cases.sym_meth, o = E.paperOpts(c);
    ok(enc && enc.caseId === 'sym_meth' && o.dx.length === c.dxOpts.length && ['sedate', 'cool_ice', 'restrain', 'ecg', 'ck', 'naloxone', 'flumazenil', 'abx'].every((id) => o.ords.includes(id)) && o.ords.every((id) => OC.ORD[id]) && o.hx.length === c.hx.length, '一床快診開場有紙上演練;選項含本題的必要處置、重大錯誤(約束)與共通干擾項,共 ' + o.ords.length + ' 項');
    const cat = Object.keys(OC.ORD); ok(o.ords.every((id, i) => i === 0 || cat.indexOf(o.ords[i - 1]) < cat.indexOf(id)), '處置選項依醫囑目錄順序排列,看不出哪些是必要的');
    ok(E.paperReview(X, enc, X.shift.clock) === null, '還沒寫紙上計畫時,回顧沒有對照表');
    enc.paper = { dx: 'heatstroke', ords: ['restrain', 'cool_ice', 'ecg', 'abx'], hx: ['friend'] };
    ok(E.paperOn(X) === null, '寫完之後不會再跳出紙上演練');
    const b = enc.bed; ask(X, b, 'friend', 'police'); ord(X, b, 'temp_core', 'sedate', 'ecg', 'chem', 'ck', 'cool_ice'); a(X, { type: 'wait', m: 26 }); a(X, { type: 'vitals', bed: b });
    const sc0 = (() => { a(X, { type: 'submit', bed: b, p: { danger: [], items: own(X, b, 'team'), working: 'sympath', resp: 'improved', dispo: 'icu', esc: ['temp', 'urine'] } }); return E.score(E.bed(X, b).result).total; })();
    const r = E.paperReview(X, E.bed(X, b), X.shift.clock), tx = (s) => r.tx.find((x) => x.l[0].includes(s));
    ok(r && !r.dxOk && r.core === 'sympath' && tx('鎮靜') && !tx('鎮靜').planned && tx('鎮靜').done && tx('冰水').planned && tx('冰水').done && tx('心電圖').planned && !tx('CK').planned, '對照表:紙上診斷寫熱中暑(不符)、鎮靜沒寫但實際有做、冰水浸泡與心電圖有寫也有做、CK 沒寫');
    ok(r.crit.length === 1 && /約束/.test(r.crit[0].l[0]) && r.keys.length === 2 && r.keys[0].planned && r.keys[0].asked && !r.keys[1].planned && r.keys[1].asked, '紙上只寫約束、沒寫鎮靜:對照表提醒這會是重大錯誤;關鍵問診兩題各自標示紙上有沒有寫、實際有沒有問');
    enc.paper = { dx: 'sympath', ords: ['restrain', 'sedate', 'cool_ice'], hx: [] }; const r2 = E.paperReview(X, E.bed(X, b), X.shift.clock);
    ok(r2.dxOk && r2.crit.length === 0, '紙上同時寫了約束與鎮靜:不提醒重大錯誤');
    const Y = start('quick_sym_meth', 'r'); E.paperOn(Y).paper = { skip: 1 }; const by = Y.shift.beds[0].bed; ask(Y, by, 'friend', 'police'); ord(Y, by, 'temp_core', 'sedate', 'ecg', 'chem', 'ck', 'cool_ice'); a(Y, { type: 'wait', m: 26 }); a(Y, { type: 'vitals', bed: by });
    a(Y, { type: 'submit', bed: by, p: { danger: [], items: own(Y, by, 'team'), working: 'sympath', resp: 'improved', dispo: 'icu', esc: ['temp', 'urine'] } });
    ok(E.score(E.bed(Y, by).result).total === sc0 && E.paperReview(Y, E.bed(Y, by), Y.shift.clock) === null, '跳過紙上演練:分數和有寫的人一樣(' + sc0 + ' 分),紙上演練不影響計分');
    const T1 = E.newGame(); E.startStage(T1, E.TEST_TRACKS.tox.A[0]); const C1 = start('clerk_practice', 'clerk');
    ok(E.paperOn(T1) === null && E.paperOn(C1) === null && E.quickPool(null).every((s) => { const Z = start(s.id, 'vs'); const e = E.paperOn(Z); return e && E.paperOpts(E.caseOf(Z, e)).ords.length >= 8; }), '前後測與一般關卡沒有紙上演練;' + E.quickPool(null).length + ' 題一床快診每一題都有,且處置選項至少 8 項'); }
  { const start = (id, rank) => { const X = E.newGame(); X.rank = rank; E.startStage(X, id); return X; };
    const S1 = start('quick_ams_sepsis', 'vs'), e1 = E.paperOn(S1); e1.paper = { dx: OC.cases[e1.caseId].dxOpts[0], ords: ['fluids', 'abx', 'bcx'], hx: [] };
    const r3 = E.paperReview(S1, e1, S1.shift.clock), t3 = (re) => r3.tx.find((x) => re.test(x.l[0]) || re.test(x.l[1]));
    ok(r3.tx.length >= 4 && r3.tx.filter((x) => x.planned).length >= 2 && r3.tx.some((x) => !x.planned), '敗血症:對照表列出含時限(within)、順序(before)與 ord: 的規則共 ' + r3.tx.length + ' 條,紙上寫了輸液、抗生素、血液培養:輸液與抗生素兩條算有寫,培養加乳酸只寫一半不算');
    const S2 = start('quick_od_cbz', 'vs'), e2 = E.paperOn(S2); e2.paper = { dx: OC.cases[e2.caseId].dxOpts[0], ords: ['charcoal'], hx: ['scene'] };
    const r4 = E.paperReview(S2, e2, S2.shift.clock);
    ok(r4.crit.length === 0 && r4.tx.some((x) => x.planned && /現場|藥/.test(x.l[0])) , '卡馬西平:紙上寫活性碳不會被當成重大錯誤(時機在紙上看不出來);紙上想問現場藥物,對應的問診規則算有寫');
    const S3 = start('quick_vs_mesenteric', 'vs'), e3 = E.paperOn(S3); e3.paper = { dx: OC.cases[e3.caseId].dxOpts[0], ords: ['ct_abd'], hx: [] };
    ok(E.paperReview(S3, e3, S3.shift.clock).tx.some((x) => x.planned) && E.paperOpts(OC.cases[e3.caseId]).ords.includes('cta_abd'), '腸繫膜缺血:規則寫成 ord:cta_abd / ord:ct_abd,紙上寫其中一項就算有寫,選項裡也有'); }
}

log('\n【資料檢查】');
{
  const bad = [];
  for (const id in OC.cases) { const c = OC.cases[id], R = c.rules; const all = (R.tx || []).concat(R.re || [], R.crit || []);
    for (const x of all) { if (x.src && !OC.REFS[x.src]) bad.push(id + ':src ' + x.src); if (!x.src && c.fam !== undefined && !x.l[0].includes('關鍵發現')) bad.push(id + ':無來源 ' + x.l[0]); }
    for (const d of c.dxOpts) if (!OC.DX[d]) bad.push(id + ':dx ' + d); for (const d of R.dx.core.concat(R.dx.syn || [], R.dx.must || [])) if (!c.dxOpts.includes(d)) bad.push(id + ':dx 不在選項 ' + d); }
  ok(bad.length === 0, '每條門檻規則都標示來源代號,診斷選項一致' + (bad.length ? ':' + bad.join(';') : ''));
  const n = Object.values(OC.cases).reduce((k, c) => k + (c.rules.tx || []).concat(c.rules.re || [], c.rules.crit || []).filter((x) => x.st === 'pending').length, 0);
  ok(n > 0, n + ' 條「待審」規則存在且不計入門檻');
}
/* ───────── Grok 自由問診:只能對應到此刻可取得的題目,不能編出新事實 ───────── */
log('\n【Grok 自由問診】');
const grokDone = (() => {
  const Gk = OC.Grok; const S9 = E.newGame(); E.startStage(S9, 'clerk_practice'); const enc = E.bed(S9, 2); const c = OC.cases[enc.caseId];
  const its = Gk.items(c, enc, S9.shift.clock, E.P); const ids = its.map((x) => x.id);
  ok(its.length > 0 && its.every((x) => Gk.TALK.includes(x.who)), '只列出會說話的來源(病歷由按鈕查閱):' + ids.join(','));
  const m = Gk.messages({ question: 'x'.repeat(500), items: its, age: c.age, sex: c.sex, cc: c.cc[0] });
  const txt = JSON.stringify(m);
  ok(!txt.includes('"rules"') && !txt.includes(OC.DX[c.rules.dx.core[0]][1]) && !txt.includes(OC.DX[c.rules.dx.core[0]][0]), '送給 Grok 的內容不含規則與正確診斷');
  ok(c.hx.filter((q) => ids.includes(q.id)).every((q) => !txt.includes(JSON.stringify(q.a[0]).slice(1, -1))), '送給 Grok 的內容不含任何答案(模型無從洩漏)');
  ok(m[1].role === 'user' && m[1].content === 'x'.repeat(Gk.MAXQ), '玩家的問句單獨一則、截在 ' + Gk.MAXQ + ' 字');
  ok(Gk.parse('{"id":"fever"}', ids).id === 'fever', '解析正常回覆');
  ok(Gk.parse('{"id":"made_up"}', ids).id === null, '模型編出不存在的題目 → 視為沒有對應');
  ok(Gk.parse('{"id":null}', ids).id === null, '模型判定沒有對應');
  let fmt = ''; try { Gk.parse('不是 JSON', ids); } catch (e) { fmt = e.message; }
  ok(fmt === 'format', '回覆格式錯誤 → 當成錯誤(不扣時間),不是「沒有對應」');
  ok(Gk.parse('好的 {"id":"onset"} 另外 {x}', ids).id === 'onset', '前後有多餘文字時取第一個完整 JSON');
  const S8 = E.newGame(); E.startStage(S8, 'clerk_practice'); a(S8, { type: 'ask', bed: 2, id: 'fever' });
  ok(!Gk.items(c, E.bed(S8, 2), S8.shift.clock, E.P).some((x) => x.id === 'fever'), '已問過的題目不再列入(不會重複扣時間)');
  const cfg0 = OC.CONFIG; OC.CONFIG = Object.assign({}, cfg0, { grok: { proxy: 'http://proxy.test' } }); let sent = null;
  const spy = async (url, o) => { sent = { url, o }; return { ok: true, status: 200, json: async () => ({ choices: [{ message: { content: JSON.stringify({ id: 'fever' }) } }] }) }; };
  return Gk.ask({ question: '有發燒嗎', items: its, age: c.age, sex: c.sex, cc: c.cc[0] }, spy).then((r) => {
    ok(r.id === 'fever' && sent.url === 'http://proxy.test' && !JSON.stringify(sent.o.headers).includes('Authorization'), '走後端代理時不帶金鑰');
    const before = S9.shift.clock; a(S9, { type: 'ask', bed: 2, id: r.id });
    ok(E.bed(S9, 2).hx.fever != null && S9.shift.clock === before + E.COST.ask, '對應到的題目走原本的 ask:記錄問診並花 ' + E.COST.ask + ' 分鐘');
    OC.CONFIG = Object.assign({}, cfg0, { grok: { proxy: '', endpoint: 'https://evil.test/' } }); const st = {}; globalThis.localStorage = { getItem: () => 'xai-fake', setItem: () => {}, removeItem: () => {} };
    return Gk.ask({ question: 'q', items: its, age: c.age, sex: c.sex, cc: c.cc[0] }, async (url, o) => { st.url = url; return spy(url, o); });
  }).then(() => { ok(sent.url === 'https://api.x.ai/v1/chat/completions', '直接呼叫時金鑰只送到 api.x.ai(設定檔改 endpoint 也無效)'); })
    .catch((e) => ok(false, 'Grok 測試出錯:' + e.message)).then(() => { OC.CONFIG = cfg0; delete globalThis.localStorage; });
})();
log('\n■ 病例內容前後一致(2026-12-31 查核後的回歸測試)');
{
  const X = E.newGame(); X.prog = 99; E.startStage(X, 'quick_od_cbz'); const b = X.shift.beds[0]; const tox = OC.cases.od_cbz.consult.tox;
  const reply = () => { let i = -1; tox.forEach((x, k) => { if (E.P(b, x.w, X.shift.clock)) i = k; }); return tox[i].r[0]; };
  ok(reply().includes('現在就給'), 'od_cbz 剛到院、清醒:毒物科建議給活性碳');
  a(X, { type: 'wait', m: 45 });
  ok(E.vitalsAt(X, b, X.shift.clock).gcs === 9 && reply().includes('不要從嘴巴給任何東西'), 'od_cbz 掉到 GCS 9 且沒插管:毒物科不再叫人灌活性碳');
  const at = (f) => { const Y = E.newGame(); Y.prog = 99; E.startStage(Y, 'quick_od_cbz'); const e = Y.shift.beds[0]; f(Y); return { say: tox.filter((x) => E.P(e, x.w, Y.shift.clock)).pop().r[0], ask: E.act(Y, { type: 'ask', bed: e.bed, id: 'swallow' }) }; };
  const tube = at((Y) => { ord(Y, 2, 'intubate'); a(Y, { type: 'wait', m: 45 }); }), given = at((Y) => { ord(Y, 2, 'charcoal'); a(Y, { type: 'wait', m: 12 }); }), asp = at((Y) => { a(Y, { type: 'wait', m: 42 }); ord(Y, 2, 'charcoal'); a(Y, { type: 'wait', m: 12 }); });
  ok(tube.say.includes('已經插管') && given.say.includes('活性碳已經給了') && asp.say.includes('可能已經嗆入'), 'od_cbz 插管後、給過後、嗆入後:毒物科各有對應的回覆');
  ok(!given.ask.err && asp.ask.err === 'unavail', 'od_cbz 昏迷後不能再請她喝水測試吞嚥');
  const last = (id, sec, k, f) => { const Y = E.newGame(); Y.prog = 99; E.startStage(Y, 'quick_' + id); const e = Y.shift.beds[0]; f(Y, e.bed); return (OC.cases[id][sec][k].filter((x) => E.P(e, x.w, Y.shift.clock)).pop()); };
  const w = (m) => ({ type: 'wait', m: m });
  ok(last('od_cbz', 'pe', 'neuro', (Y, n) => { a(Y, w(45)); ord(Y, n, 'intubate'); a(Y, w(15)); }).f[0].includes('已插管') && last('od_cbz', 'res', 'cxr', (Y, n) => { a(Y, w(42)); ord(Y, n, 'charcoal'); a(Y, w(12)); }).r[0].includes('不能靠這張排除'), 'od_cbz 插管後的神經檢查、嗆入後的 X 光,與當時病況一致');
  ok(last('last_lido', 'pe', 'neuro', (Y, n) => { ord(Y, n, 'benzo'); a(Y, w(6)); }).f[0].includes('E3V3M4') && last('last_lido', 'pe', 'neuro', (Y, n) => { a(Y, w(20)); }).f[0].includes('GCS 6') && last('ach_brug', 'pe', 'skin', (Y, n) => { ord(Y, n, 'physo'); a(Y, w(15)); }).f[0].includes('不再'), 'last_lido 與 ach_brug 的檢查文字跟著病程改變');
}

{ /* 2026-12-31 臨床教師決定的四題 */
  const con = (X, b, svc) => a(X, { type: 'consult', bed: b, svc, urg: 'emergent', specific: true }); const allDone = (X, b) => until(X, () => E.bed(X, b).orders.every((o) => o.st === 3)); const gv = (X, b) => E.vitalsAt(X, E.bed(X, b), X.shift.clock);
  const run = (id, f) => { const X = E.newGame(); X.rank = 'pgy'; E.startStage(X, 'quick_' + id); const b = X.shift.beds[0].bed; until(X, () => E.bed(X, b).status !== 'incoming'); if (E.bed(X, b).status === 'waiting') a(X, { type: 'take', bed: b });
    const p = f(X, b), v = gv(X, b); a(X, { type: 'submit', bed: b, p: Object.assign({ danger: [], items: own(X, b, 'team') }, p) }); const e = E.bed(X, b) || X.debrief.beds[0]; return { pass: e.result.pass, crit: !e.result.gates[3].ok, total: E.score(e.result).total, v: v, c: e.result.gates[3].items.filter((x) => !x.ok).map((x) => x.l[0]).join(';') }; };
  const w = (m) => ({ type: 'wait', m: m });
  const ca = OC.ORD.ca_gluc;
  ok(/高血鉀:10% calcium gluconate 30 mL/.test(JSON.stringify(ca)) && /Hyperkalemia: 10% calcium gluconate 30 mL/.test(JSON.stringify(ca)), '高血鉀鈣劑:calcium gluconate 30 mL(R10),中英一致');
  const copd = (vent) => run('copd_co2', (X, b) => { ask(X, b, 'dau', 'chart'); exam(X, b, 'chest', 'neuro'); ord.apply(null, [X, b].concat(vent, ['vbg', 'neb', 'steroid', 'abx', 'monitor', 'cxr'])); a(X, w(24)); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'copd', resp: 'partial', dispo: 'icu', esc: ['drowsy', 'gas'] }; });
  const p1 = copd(['niv']), p2 = copd(['intubate']), p3 = copd([]);
  ok(p1.pass && !p1.crit && p1.v.gcs === 15 && p2.pass && !p2.crit && !p3.pass && p3.crit, 'copd_co2:直接用 BiPAP 或插管都過關;什麼都不改仍是重大錯誤(' + [p1.total, p2.total, p3.total] + ')');
  const bz = (ids, more) => run('bzd_mixed', (X, b) => { ask(X, b, 'wife', 'meds'); exam(X, b, 'gen', 'heent'); ord.apply(null, [X, b].concat(ids)); a(X, w(16)); if (more) { ord(X, b, more); a(X, w(8)); } a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'bzd', resp: 'partial', dispo: 'icu', esc: ['resp', 'asp'] }; });
  const b1 = bz(['o2', 'ecg']), b2 = bz(['o2', 'ecg', 'vbg', 'monitor']), b3 = bz(['bvm', 'ecg']), b4 = bz(['o2', 'ecg', 'vbg', 'monitor'], 'charcoal'), b5 = bz(['intubate', 'ecg'], 'charcoal');
  ok(!b1.pass && !b1.crit && b2.pass && b3.pass, 'bzd_mixed:只給氧不過關(不算重大錯誤);加驗血氣與監視器,或用袋瓣罩,就過關');
  ok(b4.crit && !b4.pass && /活性碳/.test(b4.c) && !b5.crit && b5.pass, 'bzd_mixed:沒插管灌活性碳是重大錯誤;先插管再給不算');
  const cb = (resp, f) => run('od_cbz', (X, b) => { ask(X, b, 'scene'); f(X, b); a(X, { type: 'vitals', bed: b }); con(X, b, 'tox'); con(X, b, 'psy'); allDone(X, b); seeAll(X, b); return { working: 'cbz', resp: resp, dispo: 'icu', esc: ['gcs'] }; });
  const late = (X, b) => { a(X, w(45)); ord(X, b, 'intubate'); a(X, w(10)); ord(X, b, 'charcoal'); a(X, w(10)); };
  const o35 = cb('partial', (X, b) => { const e = E.bed(X, b); a(X, w(35 - (X.shift.clock - e.ref))); ord(X, b, 'charcoal'); a(X, w(12)); });
  const o42 = cb('worse', (X, b) => { a(X, w(42)); ord(X, b, 'charcoal'); a(X, w(12)); });
  ok(cb('worse', late).pass && cb('partial', late).pass && !cb('improved', late).pass, 'od_cbz:惡化後插管再給活性碳,判讀「惡化」也算對');
  ok(o35.pass && !o35.crit && o35.v.gcs === 14 && o42.crit && !o42.pass, 'od_cbz:清醒時(35 分)開的活性碳不再因為完成較晚被判重大錯誤;42 分才開仍是');
  /* 決定單 C5–C7、E3 */
  const bi = run('bzd_mixed', (X, b) => { ask(X, b, 'wife', 'meds'); ord(X, b, 'o2', 'ecg', 'vbg', 'monitor'); a(X, w(16)); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'bzd', resp: 'improved', dispo: 'icu', esc: ['resp', 'asp'] }; });
  const dk = (resp, dispo) => run('dka_lowk', (X, b) => { ask(X, b, 'insulin', 'chart'); exam(X, b, 'gen'); ord(X, b, 'fluids', 'vbg', 'ketone', 'chem', 'monitor'); a(X, w(6)); ord(X, b, 'kcl'); ord(X, b, 'insulin_inf'); a(X, w(22)); ord(X, b, 'poc_glu'); a(X, w(6)); a(X, { type: 'vitals', bed: b }); allDone(X, b); seeAll(X, b); return { working: 'dka', resp, dispo, esc: ['k', 'glu'] }; });
  ok(!bi.pass && !bi.crit && dk('partial', 'icu').pass && dk('partial', 'obs').pass && !dk('improved', 'icu').pass && !dk('partial', 'ward').pass, 'bzd_mixed 仍 GCS 8、dka_lowk 仍酸中毒:選「完全改善」不過關;酮酸中毒收一般病房也不過關');
  const sm = (ids, resp) => run('sym_meth', (X, b) => { ask(X, b, 'friend', 'police'); exam(X, b, 'gen'); ord.apply(null, [X, b].concat(['temp_core', 'sedate', 'monitor', 'fluids', 'ecg', 'vbg', 'chem', 'ck', 'tox'], ids)); a(X, w(26)); a(X, { type: 'vitals', bed: b }); ord(X, b, 'temp_core'); allDone(X, b); seeAll(X, b); return { working: 'sympath', resp, dispo: 'icu', esc: ['temp', 'urine'] }; });
  const e1 = sm(['cool_evap'], 'partial'), e2 = sm(['cool_evap'], 'improved'), e3 = sm(['cool_ice'], 'improved'), e4 = sm(['cool_pack'], 'worse'), e5 = sm(['cool_evap', 'cool_ice'], 'improved');
  ok(e1.pass && e1.v.t === 40 && !e2.pass && e3.pass && e3.v.t === 38.6 && !e4.pass && e4.v.t === 42.3 && e5.pass && e5.v.t === 38.6, 'sym_meth:噴水加風扇也過關但降得慢(40.0°C);冰水 38.6°C;只用冰袋仍惡化');
  const late48 = OC.cases.cp_evolving.res.ecg[2];
  ok(late48.vhr === 48 && /48\/分/.test(late48.r[0]) && late48.w.t === 75 && /ST 段上升/.test(late48.r[0]), 'cp_evolving 惡化後心搏 48:報告與心電圖圖面用同一個心率');
}

grokDone.then(() => {
  log('\n結果:' + pass + ' 項通過,' + fail + ' 項失敗');
  require('fs').writeFileSync(require('path').join(__dirname, 'last-run.txt'), out.join('\n') + '\n', 'utf8');
  process.exit(fail ? 1 : 0);
});
