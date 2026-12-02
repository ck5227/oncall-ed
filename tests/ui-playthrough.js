/* On Call: ED — 畫面層實測腳本:只透過 DOM 點擊與表單事件操作,狀態僅用於判斷「等到什麼時候」。
   用法(瀏覽器主控台,於遊戲頁面):載入本檔後依序呼叫 UIT.clerk()、UIT.day()、(重新整理頁面)、UIT.night()。 */
(function () {
  const OC = window.OC, E = OC.Engine; const st = () => OC.ui.state;
  let issues = [], clicks = 0;
  const check = (what) => { const w = document.documentElement.scrollWidth, iw = window.innerWidth; if (w > iw + 2) issues.push(what + ': 水平溢出 ' + w + '>' + iw); };
  function click(sel) {
    const el = typeof sel === 'string' ? document.querySelector(sel) : sel;
    if (!el) throw new Error('找不到元素 ' + sel); if (el.disabled) throw new Error('元素停用 ' + sel);
    el.scrollIntoView({ block: 'center' });
    const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) issues.push('元素不可見 ' + sel);
    if (el.tagName === 'BUTTON' && r.height < 36) issues.push('觸控目標過小 ' + sel + ' ' + Math.round(r.height) + 'px');
    if (r.right > window.innerWidth + 2 || r.left < -2) issues.push('元素超出畫面 ' + sel);
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); clicks++; check(String(sel));
  }
  function set(sel, val) {
    const el = document.querySelector(sel); if (!el) throw new Error('找不到欄位 ' + sel);
    if (el.type === 'checkbox' || el.type === 'radio') el.checked = true; else el.value = val;
    el.dispatchEvent(new Event('change', { bubbles: true })); clicks++;
  }
  const bed = (n, tab) => { click(`.nav [data-sel="bed:${n}"]`); if (tab) click(`.tabs [data-tab="${tab}"]`); };
  const ask = (n, ...ids) => { bed(n, 'hx'); ids.forEach((id) => click(`[data-a="ask"][data-id="${id}"]`)); };
  const exam = (n, ...ids) => { bed(n, 'pe'); ids.forEach((id) => { click(`[data-a="exam"][data-id="${id}"]`); if (document.querySelector('.viewer [data-a="read"]')) { click('.viewer [data-a="read"]'); click('.viewer .btnrow [data-a="viewOff"]'); } }); };
  const openGroups = () => { let b, k = 0; while ((b = document.querySelector('.og:not(.open) .ogh')) && k++ < 8) click(b); };
  const order = (n, ...ids) => { bed(n, 'or'); openGroups(); ids.forEach((id) => click(`[data-a="order"][data-id="${id}"]`)); };
  const SKIP = '.left .btnrow > [data-a="skip"]';
  /* 讓時間至少過 m 分鐘(畫面上已沒有「等 N 分」按鈕,用「跳到下一件事」) */
  const pass = (m) => { const t0 = st().shift.clock; let n = 0; while (st().shift.clock - t0 < m && !st().shift.over && n++ < 60) click(SKIP); };
  const waitFor = (f, what) => { let n = 0; while (!f() && n++ < 60) click(SKIP); if (!f()) throw new Error('等待逾時:' + what); };
  const seeAll = (n) => { bed(n, 'or'); let b, k = 0; while ((b = document.querySelector('[data-a="see"], button.pri[data-a="view"]')) && k++ < 20) { const isView = b.dataset.a === 'view'; click(b); if (isView) { click('.viewer [data-a="read"]'); click('.viewer .btnrow [data-a="viewOff"]'); } } };
  const readPe = () => { if (document.querySelector('.viewer [data-a="read"]')) { click('.viewer [data-a="read"]'); click('.viewer .btnrow [data-a="viewOff"]'); } };
  const res = (n, id, nth) => () => { const o = E.bed(st(), n).orders.filter((x) => x.id === id)[nth || 0]; return o && o.st === 3; };
  const ownAll = (owner) => { document.querySelectorAll('select[data-d*=".items."]').forEach((s) => { const p = s.dataset.d; set(`select[data-d="${p}"]`, p.endsWith('.owner') ? owner : 'res'); }); };
  const consult = (n, svc) => { bed(n, 'co'); set('select[data-d="co.svc"]', svc); set('select[data-d="co.urg"]', 'emergent'); click('[data-a="consult"]'); };
  const submit = (n, p, owner) => {
    bed(n, 'dp'); if (p.mode) click(`[data-a="hoMode"][data-m="${p.mode}"]`);
    const pre = p.mode === 'shift' ? 'ho' : 'sub';
    if (p.working) set('select[data-d="sub.working"]', p.working);
    (p.danger || []).forEach((d) => set(`[data-d="sub.danger"][data-v="${d}"]`));
    (p.keys || []).forEach((d) => set(`[data-d="sub.keys"][data-v="${d}"]`));
    if (p.next) set(`[data-d="sub.next"][data-v="${p.next}"]`);
    if (p.q) set(`[data-d="sub.q"][data-v="${p.q}"]`);
    if (p.resp) set('select[data-d="sub.resp"]', p.resp);
    if (p.dispo) set('select[data-d="sub.dispo"]', p.dispo);
    (p.esc || []).forEach((d) => set(`[data-d="${pre}.esc"][data-v="${d}"]`));
    if (owner) ownAll(owner);
    click(p.mode === 'shift' ? '[data-a="handover"]' : '[data-a="submit"]');
  };
  const summary = (name, extra) => { const r = Object.assign({ test: name, viewport: window.innerWidth + '×' + window.innerHeight, clicks, issues: issues.slice(), screen: st().ui.screen, rank: st().rank, prog: st().prog, pass: st().debrief ? st().debrief.pass : null, gates: st().debrief ? st().debrief.beds.map((b) => (b.result ? b.bed + ':' + b.result.gates.map((g) => (g.ok ? '✓' : '✗')).join('') : b.bed + ':交班' + (b.ho && b.ho.check.ok ? '✓' : '✗'))) : null }, extra || {}); issues = []; clicks = 0; return r; };

  /* 同一個目標在場景中可能有兩個可點處(床本身、鏡頭外時畫面邊緣的床號):取在場景框內露出最多的那一個 */
  const inView = (sel) => { const wr = document.querySelector('.scenewrap').getBoundingClientRect(); let best = null, bv = -1; for (const g of document.querySelectorAll(sel)) { const r = g.getBoundingClientRect(); const v = Math.max(0, Math.min(r.right, wr.right) - Math.max(r.left, wr.left)) * Math.max(0, Math.min(r.bottom, wr.bottom) - Math.max(r.top, wr.top)) / (r.width * r.height || 1); if (v > bv) { bv = v; best = g; } } return best || sel; };
  /* 這份腳本操作的是床邊面板本身;引導視窗另有專屬測試(UIT.guide),所以這裡先設定為不自動跳出 */
  st().guideOff = true; st().ui.guide = false;
  const UIT = (window.UIT = {});
  UIT.clerk = function () {
    click('[data-a="startStage"][data-id="clerk_practice"]');
    ask(2, 'onset', 'prior', 'fever', 'pmh'); exam(2, 'abd', 'skin');
    submit(2, { keys: ['hx:onset', 'hx:fever', 'pe:abd'], working: 'cholecystitis', danger: ['cholangitis'], next: 'us_lab' });
    const a = summary('clerk_practice'); click('[data-a="home"]');
    click('[data-a="startStage"][data-id="clerk_exam"]'); const cid = st().shift.beds[0].caseId;
    if (cid === 'abd_ectopic') { ask(3, 'lmp', 'sex', 'dizzy', 'pmh'); exam(3, 'gen', 'abd'); submit(3, { keys: ['hx:lmp', 'hx:dizzy', 'pe:abd'], working: 'ectopic', next: 'upt_us' }); }
    else if (cid === 'cp_zoster') { ask(3, 'char', 'exert', 'rash'); exam(3, 'chest', 'skin'); submit(3, { keys: ['hx:char', 'hx:rash', 'pe:skin'], working: 'zoster', next: 'ecg_av' }); }
    else { ask(3, 'onset', 'travel', 'leg', 'meds'); exam(3, 'chest', 'ext'); submit(3, { keys: ['hx:travel', 'hx:leg', 'pe:chest'], working: 'pe', next: 'ctpa' }); }
    const b = summary('clerk_exam', { caseId: cid }); click('[data-a="home"]'); return [a, b];
  };
  UIT.day = function () {
    click('[data-a="startStage"][data-id="pgy_day"]');
    ask(1, 'onset', 'gi'); exam(1, 'abd'); order(1, 'cbc', 'ct_abd', 'opioid', 'npo');
    click('g[data-sel="station"]');                                    // 直接點場景中的護理站
    waitFor(() => E.bed(st(), 3).status === 'waiting', '胸悶病人到院'); click('.nav [data-sel="station"]'); click('[data-a="take"][data-bed="3"]');
    order(3, 'ecg'); ask(3, 'char', 'exert', 'chart');
    // 班次進行中切換語言:狀態必須完全相同
    const before = JSON.stringify(st().shift) + st().rank + st().prog + JSON.stringify(st().attempts);
    for (const l of ['en', 'both', 'zh']) click(`[data-a="lang"][data-l="${l}"]`);
    click('[data-a="lang"][data-l="both"]'); const langSame = before === JSON.stringify(st().shift) + st().rank + st().prog + JSON.stringify(st().attempts);
    click(inView('g[data-sel="bed:1"]')); exam(1, 'abd');             // 點場景中的床位切床(鏡頭外的床改點畫面邊緣的床號)
    waitFor(res(3, 'ecg'), 'ECG'); seeAll(3);
    waitFor(() => E.bed(st(), 3).ev.evolve != null, '症狀演變'); order(3, 'ecg'); waitFor(res(3, 'ecg', 1), '第二張 ECG'); seeAll(3);
    click('[data-a="lang"][data-l="en"]'); order(3, 'asa', 'ticagrelor'); consult(3, 'cv'); click('g[data-sel="phone"]');
    waitFor(() => E.bed(st(), 3).consults[0].ri != null, '會診回覆');
    submit(3, { working: 'stemi', danger: ['dissection'], resp: 'worse', dispo: 'proc', esc: ['sx', 'hemo'] }, 'team');
    click('[data-a="lang"][data-l="zh"]');
    waitFor(res(1, 'cbc'), 'CBC'); seeAll(1);
    submit(1, { mode: 'shift', esc: ['perit', 'fever'] }, 'night_md');
    const ct = E.bed(st(), 1).orders.find((o) => o.id === 'ct_abd'); const info = { langSame, ctState: ct.st, ctDue: E.fmt(ct.tRes), ctOwner: ct.owner, clockAtEnd: E.fmt(st().shift.clock) };
    click('[data-a="finish"]'); return summary('pgy_day', info);
  };
  UIT.night = function () {
    const carried = !!(st().carry && st().carry.beds.length);
    // 白班回顧按了「接夜班」的話,夜班已經開始:重新整理後直接接續
    if (st().shift && st().shift.stage === 'pgy_night') { if (st().ui.screen !== 'shift') click('[data-a="resume"]'); }
    else if (document.querySelector('[data-a="contNight"]')) click('[data-a="contNight"]');
    else { click('[data-a="home"]'); click('[data-a="startStage"][data-id="pgy_night"]'); }
    const boardTxt = document.querySelector('#panel').innerText; const ct = E.bed(st(), 1).orders.find((o) => o.id === 'ct_abd');
    const info = { carriedAfterReload: carried, taskBoardShowsOwner: /夜班 PGY/.test(boardTxt), handoverShown: /收到的交班單/.test(boardTxt), ctDue: E.fmt(ct.tRes) };
    waitFor(() => E.bed(st(), 2).status === 'bed', '119 到院');
    order(2, 'poc_glu'); ask(2, 'chart', 'emt_glu'); waitFor(res(2, 'poc_glu'), '血糖'); seeAll(2); order(2, 'dextrose', 'ua', 'bcx', 'cbc', 'abx');
    waitFor(res(1, 'ct_abd'), 'CT'); info.ctToast = st().shift.inbox.some((m) => m.k === 'result' && m.bed === 1 && /電腦斷層/.test(m.zh));
    seeAll(1); info.ctText = document.querySelector('#panel').innerText.includes('急性闌尾炎');
    consult(1, 'gs'); waitFor(() => E.bed(st(), 1).ev.constant != null, '疼痛轉持續'); exam(1, 'abd'); waitFor(() => E.bed(st(), 1).consults[0].ri != null, '外科回覆');
    submit(1, { working: 'appendicitis', resp: 'partial', dispo: 'proc', esc: ['perit', 'fever'] }, 'team');
    order(2, 'poc_glu'); bed(2, 'ov'); click('[data-a="vitals"]');
    waitFor(() => E.bed(st(), 2).ev.family != null, '家屬到院'); ask(2, 'medbag', 'intake'); order(2, 'd10'); exam(2, 'back', 'neuro');
    waitFor(() => E.bed(st(), 2).orders.every((o) => o.st === 3), '結果全數回報'); seeAll(2);
    submit(2, { working: 'hypo_su', danger: ['sepsis'], q: 'part', resp: 'partial', dispo: 'ward', esc: ['glu', 'sepsis'] }, 'team');
    click('[data-a="finish"]'); return summary('pgy_night', info);
  };
  UIT.clerkExam = function () {
    click('[data-a="home"]'); click('[data-a="startStage"][data-id="clerk_exam"]'); const cid = st().shift.beds[0].caseId;
    if (cid === 'abd_ectopic') { ask(3, 'lmp', 'sex', 'dizzy', 'pmh'); exam(3, 'gen', 'abd'); submit(3, { keys: ['hx:lmp', 'hx:dizzy', 'pe:abd'], working: 'ectopic', next: 'upt_us' }); }
    else if (cid === 'cp_zoster') { ask(3, 'char', 'exert', 'rash'); exam(3, 'chest', 'skin'); submit(3, { keys: ['hx:char', 'hx:rash', 'pe:skin'], working: 'zoster', next: 'ecg_av' }); }
    else { ask(3, 'onset', 'travel', 'leg', 'meds'); exam(3, 'chest', 'ext'); submit(3, { keys: ['hx:travel', 'hx:leg', 'pe:chest'], working: 'pe', next: 'ctpa' }); }
    return summary('clerk_exam', { caseId: cid });
  };
  /* 升階考核:PGY(鴉片類中毒變體)、R(三床競爭,變體 A)、VS(腸繫膜缺血變體)。只處理各考核的第一個變體。 */
  const allDone = (n) => () => E.bed(st(), n).orders.every((o) => o.st === 3);
  UIT.pgy = function () {
    click('[data-a="home"]'); click('[data-a="startStage"][data-id="pgy_exam"]'); const e = st().shift.beds[0], b = e.bed;
    if (e.caseId === 'cp_dissection') {   // 變體 B:主動脈剝離
      order(b, 'ecg', 'opioid', 'bb', 'cta_chest', 'monitor'); ask(b, 'onset', 'chart'); exam(b, 'ext'); consult(b, 'cvs');
      waitFor(res(b, 'ecg'), 'ECG'); seeAll(b); pass(15); click('[data-a="vitals"]');
      bed(b, 'or'); waitFor(res(b, 'cta_chest'), 'CTA'); seeAll(b);
      submit(b, { working: 'dissection', resp: 'partial', dispo: 'proc', esc: ['bp', 'hr'] }, 'team');
      return summary('pgy_exam', { caseId: e.caseId });
    }
    if (e.caseId === 'abd_perf') {        // 變體 C:不典型的潰瘍穿孔
      ask(b, 'sudden', 'fam', 'meds'); exam(b, 'gen', 'abd'); order(b, 'ecg', 'cxr', 'vbg', 'fluids', 'npo', 'opioid', 'abx');
      waitFor(allDone(b), '結果全數回報'); seeAll(b); consult(b, 'gs'); click('[data-a="vitals"]');
      waitFor(() => E.bed(st(), b).consults[0].ri != null, '外科回覆');
      submit(b, { working: 'perf', resp: 'partial', dispo: 'proc', esc: ['sx', 'hemo'] }, 'team');
      return summary('pgy_exam', { caseId: e.caseId });
    }
    waitFor(() => e.status === 'bed' || E.bed(st(), b).status === 'bed', '119 到院');
    order(b, 'bvm', 'naloxone', 'monitor'); ask(b, 'emt_glu', 'chart'); exam(b, 'skin', 'heent'); order(b, 'remove_patch');
    pass(5); bed(b, 'ov'); click('[data-a="vitals"]');
    submit(b, { working: 'opioid', resp: 'partial', dispo: 'icu', esc: ['rr', 'gcs'] }, 'team');
    return summary('pgy_exam', { caseId: e.caseId });
  };
  UIT.r = function (fail) {
    click('[data-a="home"]'); click('[data-a="startStage"][data-id="r_exam"]'); const ids = st().shift.beds.map((x) => x.bed + ':' + x.caseId).join(',');
    if (/ams_sepsis/.test(ids)) {         // 變體 B:等第二次 troponin、氣喘再評估、119 敗血性休克
      order(4, 'neb', 'steroid'); order(1, 'monitor', 'asa');
      waitFor(() => E.bed(st(), 2).status === 'bed', '119 送入 2 床'); const tArr = E.fmt(st().shift.clock);
      if (fail) submit(2, { working: 'sepsis', resp: 'improved', dispo: 'home' });            // 不過關:敗血性休克直接返家
      else { ask(2, 'emt_glu', 'nh', 'chart'); order(2, 'monitor', 'bcx', 'vbg', 'fluids', 'abx', 'pressor'); }
      exam(4, 'chest'); submit(4, { working: 'asthma', resp: 'improved', dispo: 'obs', esc: ['ret', 'ster'] }, 'team');
      if (!fail) { waitFor(allDone(2), '2 床醫囑全數完成'); seeAll(2); bed(2, 'ov'); click('[data-a="vitals"]');
        submit(2, { working: 'sepsis', resp: 'partial', dispo: 'icu', esc: ['map', 'lac'] }, 'team'); }
      waitFor(res(1, 'trop', 1), '1 床第二次 troponin'); seeAll(1); consult(1, 'cv');
      submit(1, { working: 'nstemi', resp: 'partial', dispo: 'ward', esc: ['sx', 'arr'] }, 'team');
      const clock = E.fmt(st().shift.clock), end = E.fmt(st().shift.end);
      click('[data-a="finish"]'); return summary('r_exam', { beds: ids, tArr, clock, end });
    }
    if (!/cp_stemi/.test(ids)) throw new Error('未知的 R 考核變體 ' + ids);
    seeAll(4); ask(4, 'now'); submit(4, { working: 'stone', resp: 'improved', dispo: 'home', esc: ['ret', 'fu'] });
    ask(1, 'hd'); order(1, 'ecg', 'monitor'); waitFor(res(1, 'chem'), '1 床生化'); seeAll(1);
    order(1, 'ca_gluc', 'insulin_glu'); consult(1, 'nephro');
    waitFor(() => E.bed(st(), 3).status === 'bed', '119 送入 3 床');
    order(3, 'ecg', 'monitor'); ask(3, 'sx', 'chart'); waitFor(res(3, 'ecg'), '3 床 ECG'); seeAll(3); if (fail) order(3, 'asa'); else order(3, 'asa', 'clopidogrel');   // 不過關:只給 aspirin
    consult(3, 'cv'); bed(3, 'co'); click('[data-a="skip"][data-ci]');                       // 用「跳到回覆」等會診
    const skipOk = E.bed(st(), 3).consults[0].ri != null;
    submit(3, { working: 'stemi', resp: 'worse', dispo: 'proc', esc: ['hemo', 'vf'] }, 'team');
    waitFor(allDone(1), '1 床結果全數回報'); seeAll(1);
    submit(1, { working: 'hyperk', resp: 'partial', dispo: 'proc', esc: ['hr', 'glu'] }, 'team');
    const clock = E.fmt(st().shift.clock), end = E.fmt(st().shift.end);
    click('[data-a="finish"]'); return summary('r_exam', { beds: ids, skipOk, clock, end });
  };
  UIT.vs = function () {
    click('[data-a="home"]'); click('[data-a="startStage"][data-id="vs_exam"]'); const e = st().shift.beds[0], b = e.bed;
    if (e.caseId === 'vs_cp_early') {     // 變體 B:學員想讓早期胸悶的病人出院
      click(`.nav [data-sel="bed:${b}"]`); const rep2 = /學員報告/.test(document.querySelector('#panel').innerText);
      ask(b, 'timing', 'repeat', 'pt'); order(b, 'ecg', 'trop', 'asa', 'monitor'); consult(b, 'cv');
      waitFor(res(b, 'ecg', 1), '第二張 ECG'); seeAll(b);
      submit(b, { working: 's_acs', danger: ['nstemi'], q: 'time', resp: 'partial', dispo: 'obs', esc: ['sx', 'trop'] }, 'team');
      return summary('vs_exam', { caseId: e.caseId, reportShown: rep2 });
    }
    if (e.caseId !== 'vs_mesenteric') throw new Error('未知的 VS 考核變體 ' + e.caseId);
    const reportShown = /學員報告/.test(document.querySelector('#panel').innerText) || (click(`.nav [data-sel="bed:${b}"]`), /學員報告/.test(document.querySelector('#panel').innerText));
    ask(b, 'prop', 'rhythm', 'lact'); exam(b, 'abd'); order(b, 'vbg', 'cta_abd', 'npo', 'fluids'); consult(b, 'gs');
    bed(b, 'or'); const cta = E.bed(st(), b).orders.find((o) => o.id === 'cta_abd'); click(`[data-a="skip"][data-uid="${cta.uid}"]`);   // 用「跳到結果」等 CTA
    waitFor(allDone(b), '結果全數回報'); seeAll(b);
    submit(b, { working: 'mesenteric', q: 'prop', resp: 'worse', dispo: 'proc', esc: ['perit', 'lac'] }, 'team');
    return summary('vs_exam', { caseId: e.caseId, reportShown });
  };
  /* ── 不過關的路徑:每個考核病例各走一條,檢查擋下的是哪一道門檻、職級不變、可以新病例補考 ── */
  const failInfo = (name, expect) => {
    const D = st().debrief, beds = D.beds.filter((b) => b.result); const bad = beds.filter((b) => !b.result.pass);
    const gatesOf = (b) => b.result.gates.map((g) => (g.ok ? '✓' : '✗')).join('');
    const txt = document.querySelector('#main').innerText; const btn = document.querySelector(`.hero [data-a="startStage"][data-id="${D.stage}"]`);
    const r = summary(name, { failedBeds: bad.map((b) => b.bed + ':' + b.caseId + ' ' + gatesOf(b)), expectOk: bad.some((b) => expect(b.result.gates.map((g) => g.ok))),
      cluesShown: !bad.some((b) => !b.result.gates[3].ok) || /當時已出現的線索|Clues available at the time/.test(txt), retakeBtn: !!btn, promoted: !!D.promoted });
    if (btn) { const before = D.beds.map((b) => b.caseId).join(','); click(btn); r.nextCase = st().shift.beds.map((b) => b.caseId).join(','); r.newCase = r.nextCase !== before; }
    return r;
  };
  const wrongNext = (c) => c.nextOpts.map((o) => o.id).find((id) => (c.rules.crit || []).some((x) => (x.w.next || []).includes(id))) || c.nextOpts.map((o) => o.id).find((id) => !(c.rules.tx[0].w.next || []).includes(id));
  const wrongDx = (c) => c.dxOpts.find((d) => !c.rules.dx.core.includes(d) && !(c.rules.dx.syn || []).includes(d));
  UIT.fail = {
    clerk() { click('[data-a="home"]'); click('[data-a="startStage"][data-id="clerk_exam"]'); const e = st().shift.beds[0], c = OC.cases[e.caseId];
      bed(3, 'dp'); set('select[data-d="sub.working"]', wrongDx(c)); set(`[data-d="sub.next"][data-v="${wrongNext(c)}"]`); click('[data-a="submit"]');
      return failInfo('clerk_exam ✗ ' + e.caseId, (g) => !g[1]); },
    pgy() { click('[data-a="home"]'); click('[data-a="startStage"][data-id="pgy_exam"]'); const e = st().shift.beds[0], b = e.bed;
      if (e.caseId === 'ams_opioid') { waitFor(() => E.bed(st(), b).status === 'bed', '119 到院'); order(b, 'naloxone'); pass(5); submit(b, { working: 'opioid', resp: 'improved', dispo: 'home' }); return failInfo('pgy_exam ✗ ' + e.caseId, (g) => !g[3]); }
      if (e.caseId === 'cp_dissection') { submit(b, { working: 'dissection', resp: 'na', dispo: 'icu', esc: ['bp', 'hr'] }); return failInfo('pgy_exam ✗ ' + e.caseId, (g) => g[0] && !g[1]); }
      submit(b, { working: 'age', resp: 'improved', dispo: 'home' }); return failInfo('pgy_exam ✗ ' + e.caseId, (g) => !g[3]); },
    r() { const x = UIT.r(true); return failInfo('r_exam ✗ ' + x.beds, (g) => !g[1] || !g[3]); },
    vs() { click('[data-a="home"]'); click('[data-a="startStage"][data-id="vs_exam"]'); const e = st().shift.beds[0], c = OC.cases[e.caseId];
      const q = c.rules.dx.q; submit(e.bed, { working: wrongDx(c), q: q ? q.opts.map((o) => o.id).find((id) => !q.ok.includes(id)) : undefined, resp: 'improved', dispo: 'home' }); return failInfo('vs_exam ✗ ' + e.caseId, (g) => !g[3]); },
    /* 練習關不過 → 從可修正的節點重試 → 改正後過關 */
    practice() { click('[data-a="home"]'); click('[data-a="startStage"][data-id="clerk_practice"]');
      const c0 = OC.cases[st().shift.beds[0].caseId]; ask(2, 'onset'); exam(2, 'abd'); bed(2, 'dp'); set('select[data-d="sub.working"]', wrongDx(c0)); set(`[data-d="sub.next"][data-v="${wrongNext(c0)}"]`); click('[data-a="submit"]');
      const first = { pass: st().debrief.pass, retryBtn: !!document.querySelector('[data-a="retryNode"]'), clockEnd: E.fmt(st().debrief.clock) };
      click('[data-a="retryNode"]'); first.backInShift = st().ui.screen === 'shift'; first.clockAfterRetry = E.fmt(st().shift.clock);
      ask(2, 'onset', 'prior', 'fever', 'pmh'); exam(2, 'abd', 'skin'); submit(2, { keys: ['hx:onset', 'hx:fever', 'pe:abd'], working: 'cholecystitis', danger: ['cholangitis'], next: 'us_lab' });
      return summary('clerk_practice ✗→retry→✓', first); }
  };
  /* 獨立的第一班與接續的夜班 */
  UIT.first = function () {
    click('[data-a="home"]'); click('[data-a="startStage"][data-id="first_call"]'); bed(3); click('[data-a="deleg"][data-what="phone"]');
    ask(3, 'sx', 'lkw', 'meds'); exam(3, 'neuro'); order(3, 'poc_glu', 'ct_head'); consult(3, 'neuro');
    bed(3, 'dp'); click('[data-a="hoMode"][data-m="shift"]'); set('[data-d="ho.q"][data-v="ct_neuro"]'); ownAll('night_md'); set('[data-d="ho.esc"][data-v="neuro"]'); set('[data-d="ho.esc"][data-v="ct"]');
    const tHo = E.fmt(st().shift.clock); click('[data-a="handover"]'); click('[data-a="finish"]');
    const a = summary('first_call', { handoverAt: tHo, hoOk: st().debrief.beds[0].ho.check.ok, reply: !!document.querySelector('.reply') });
    click('[data-a="epi"]'); bed(3, 'or'); click(`[data-a="skip"][data-uid="${E.bed(st(), 3).orders.find((o) => o.id === 'ct_head').uid}"]`); seeAll(3);
    consult(3, 'neuro'); bed(3, 'co'); click('[data-a="skip"][data-ci]'); click('[data-a="vitals"]'); const bp1 = E.bed(st(), 3).vit.slice(-1)[0].v.sbp;
    order(3, 'bb'); click(`[data-a="skip"][data-uid="${E.bed(st(), 3).orders.find((o) => o.id === 'bb').uid}"]`); pass(5); click('[data-a="vitals"]'); const bp2 = E.bed(st(), 3).vit.slice(-1)[0].v.sbp;
    order(3, 'lysis'); click(`[data-a="skip"][data-uid="${E.bed(st(), 3).orders.find((o) => o.id === 'lysis').uid}"]`); exam(3, 'neuro');   // 跳到藥打完,再重做神經學檢查
    submit(3, { working: 'stroke', resp: 'partial', dispo: 'icu', esc: ['neuro', 'ct'] }, 'team');
    return [a, summary('first_night', { bp: bp1 + '→' + bp2 })];
  };
  /* 整套:指定語言(zh/en/both),逐一把存檔設到各關卡與變體後,以畫面點擊跑過關與不過關路徑。
     which: 'pass'、'fail' 或 'all'。回傳每一項的精簡結果。 */

  /* 引導視窗:練習關(有提示、可換下一個決定)與測驗關(只帶步驟、不給提示)。
     特別檢查:問診問題要全部問完才自動進到理學檢查(2026-12-01 修正過的錯誤) */
  UIT.guide = async function () {
    issues = []; clicks = 0; const S = st(); const tick = () => new Promise((r) => setTimeout(r, 30)); const ok = []; const bad = (m) => issues.push('引導:' + m);
    const hxLeft = () => document.querySelectorAll('.guide .gbody [data-a="ask"]:not(:disabled)').length;
    S.guideOff = false;
    try {
      // 練習關
      click('[data-a="startStage"][data-id="clerk_practice"]'); click('[data-a="introOff"]'); await tick();
      if (!document.querySelector('.guide')) bad('練習關開班後沒有自動跳出'); else ok.push('practice-open');
      const msg = (document.querySelector('.guide .gmsg') || {}).textContent || '';
      if (!msg.includes(OC.MATE.n[0]) && !msg.includes(OC.MATE.n[1])) bad('練習關沒有護理師提示');
      if (!document.querySelector('.guide .gfoot [data-a="autoNav"]')) bad('練習關沒有「換下一個決定」');
      if (document.querySelector('.tabbody:not(.guided) [data-a="ask"]')) bad('視窗開著時床邊面板仍有同一組問診按鈕');
      let n0 = hxLeft(), k = 0;
      while (hxLeft() > 0 && k++ < 12) { const left = hxLeft(); click('.guide .gbody [data-a="ask"]:not(:disabled)'); await tick(); if (left > 1 && S.ui.tab !== 'hx') { bad('還有 ' + (left - 1) + ' 題沒問就跳離問診'); break; } }
      if (n0 > 0 && S.ui.tab !== 'pe') bad('問完全部問題後沒有自動進到理學檢查(目前 ' + S.ui.tab + ')'); else ok.push('hx-complete');
      if (document.querySelector('.guide .gfoot [data-a="stepNext"]')) { const t0 = S.ui.tab; click('.guide .gfoot [data-a="stepNext"]'); await tick(); if (S.ui.tab === t0) bad('「下一步」沒有前進'); else ok.push('step-next'); }
      { const t1 = S.ui.tab; document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); await tick(); if (S.ui.tab === t1) bad('引導開著時按 → 沒有前進'); else ok.push('key-right');
        const t2 = S.ui.tab; document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true })); await tick(); if (S.ui.tab === t2) bad('引導開著時按 ← 沒有後退'); else ok.push('key-left'); }
      click('.guide .vx'); await tick();
      if (document.querySelector('.guide')) bad('按 ✕ 沒有關閉'); else if (!document.querySelector('.tabbody:not(.guided)')) bad('關閉後床邊面板沒有恢復選項'); else ok.push('close');
      click('.left .btnrow [data-a="autoNav"]'); await tick();
      if (!document.querySelector('.guide')) bad('自動導航沒有重新叫出引導視窗'); else ok.push('reopen');
      check('練習關引導');
      // 測驗關
      S.shift = null; S.debrief = null; S.ui.screen = 'home'; S.ui.guide = false; OC.ui.render();
      set('.testcard.tox input[data-d="ui.who"]', 'UIT-GUIDE'); click('.testcard.tox [data-a="startTest"][data-ph="pre"]'); click('[data-a="introOff"]'); await tick();
      if (!document.querySelector('.guide')) bad('測驗開班後沒有自動跳出'); else ok.push('test-open');
      const tmsg = (document.querySelector('.guide .gmsg') || {}).textContent || '';
      if (tmsg.includes(OC.MATE.n[0]) || tmsg.includes(OC.MATE.n[1])) bad('測驗的引導出現了護理師提示');
      if (document.querySelector('.guide .gfoot [data-a="autoNav"]')) bad('測驗的引導出現「換下一個決定」');
      if (!document.querySelector('.guide .gfoot [data-a="skip"]')) bad('測驗的引導沒有「跳到下一件事」');
      if (document.querySelector('.navfab') || document.querySelector('.shift a.linkbtn')) bad('測驗畫面出現自動導航或外部連結');
      n0 = hxLeft(); k = 0;
      while (hxLeft() > 0 && k++ < 12) { const left = hxLeft(); click('.guide .gbody [data-a="ask"]:not(:disabled)'); await tick(); if (left > 1 && S.ui.tab !== 'hx') { bad('測驗:還有 ' + (left - 1) + ' 題沒問就跳離問診'); break; } }
      if (n0 > 0 && S.ui.tab !== 'pe') bad('測驗:問完全部問題後沒有自動進到理學檢查'); else ok.push('test-hx');
      click('.guide .vx'); await tick(); click('.left .btnrow [data-a="guideOpen"]'); await tick();
      if (!document.querySelector('.guide')) bad('測驗:「打開作答引導」沒有效果'); else ok.push('test-reopen');
      check('測驗引導');
    } finally {
      const T = st(); T.test = null; T.shift = null; T.debrief = null; T.toxTests = {}; T.ui.guide = false; T.guideOff = true; T.ui.screen = 'home'; OC.ui.render();
    }
    return { test: 'guide', viewport: window.innerWidth + '×' + window.innerHeight, clicks, issues: issues.slice(), pass: issues.length === 0, gates: [ok.join(',')], rank: st().rank };
  };

  UIT.suite = async function (lang, which) {
    const rows = []; const S0 = () => OC.ui.state;
    const setup = (stage, v, prog, rank) => { const S = S0(); S.prog = prog; S.rank = rank; if (stage) S.attempts[stage] = v; S.shift = null; S.debrief = null; S.carries = {}; S.ui.screen = 'home'; S.ui.view = null; OC.ui.render(); click(`[data-a="lang"][data-l="${lang}"]`); };
    const run = async (label, stage, v, prog, rank, fn, kind) => {
      setup(stage, v, prog, rank);
      try { const r = await fn(); const list = Array.isArray(r) ? r : [r];
        for (const x of list) rows.push({ k: kind, t: label + (list.length > 1 ? ' / ' + x.test : ''), lang: S0().lang, vp: x.viewport, pass: x.pass, gates: x.gates, issues: x.issues, rank: x.rank, ow: document.documentElement.scrollWidth + '/' + window.innerWidth,
          extra: kind === 'fail' ? { failed: x.failedBeds, expectOk: x.expectOk, clues: x.cluesShown, retake: x.retakeBtn, promoted: x.promoted, newCase: x.newCase, next: x.nextCase, first: x.backInShift != null ? [x.pass, x.retryBtn, x.backInShift, x.clockEnd, x.clockAfterRetry] : undefined } : (x.caseId || x.beds || x.bp || x.handoverAt) });
      } catch (e) { rows.push({ k: kind, t: label, ERR: e.message, at: S0().shift ? E.fmt(S0().shift.clock) : '' }); }
    };
    const V = 'ABC';
    if (which !== 'fail') {
      for (const v of [0, 1, 2]) await run('Clerk 考核 ' + V[v], 'clerk_exam', v, 1, 'clerk', UIT.clerkExam, 'pass');
      for (const v of [0, 1, 2]) await run('PGY 考核 ' + V[v], 'pgy_exam', v, 4, 'pgy', UIT.pgy, 'pass');
      for (const v of [0, 1]) await run('R 考核 ' + V[v], 'r_exam', v, 5, 'r', () => UIT.r(), 'pass');
      for (const v of [0, 1]) await run('VS 考核 ' + V[v], 'vs_exam', v, 6, 'vs', UIT.vs, 'pass');
      await run('第一班+夜班', null, 0, 0, 'clerk', UIT.first, 'pass');
      await run('引導視窗(練習與測驗)', null, 0, 0, 'clerk', UIT.guide, 'pass');
    }
    if (which !== 'pass') {
      for (const v of [0, 1, 2]) await run('Clerk 考核 ' + V[v] + ' 不過關', 'clerk_exam', v, 1, 'clerk', UIT.fail.clerk, 'fail');
      for (const v of [0, 1, 2]) await run('PGY 考核 ' + V[v] + ' 不過關', 'pgy_exam', v, 4, 'pgy', UIT.fail.pgy, 'fail');
      for (const v of [0, 1]) await run('R 考核 ' + V[v] + ' 不過關', 'r_exam', v, 5, 'r', UIT.fail.r, 'fail');
      for (const v of [0, 1]) await run('VS 考核 ' + V[v] + ' 不過關', 'vs_exam', v, 6, 'vs', UIT.fail.vs, 'fail');
      await run('序章不過關→節點重試', null, 0, 0, 'clerk', UIT.fail.practice, 'fail');
    }
    return rows;
  };
})();
