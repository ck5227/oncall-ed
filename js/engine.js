/* On Call: ED — 遊戲引擎(純邏輯,無 DOM;瀏覽器與 Node 測試共用)
   時間以「當日分鐘數」表示;所有狀態可 JSON 序列化。 */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  const OC = G.OC;
  const E = (OC.Engine = {});
  const arr = (x) => (x == null ? [] : Array.isArray(x) ? x : [x]);
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const COST = { ask: 1, exam: 2, vitals: 2, order: 1, consult: 2, see: 1, ddx: 1, take: 1 };
  E.COST = COST;

  E.newGame = () => ({ v: 1, lang: 'zh', sound: false, music: false, rank: 'clerk', xp: 0, prog: 0, attempts: {}, shift: null, carry: null, debrief: null, history: [], overrides: {}, ui: { screen: 'home' } });
  E.fmt = (m) => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  E.stage = (id) => OC.stages.find((s) => s.id === id);
  E.caseOf = (state, enc) => {
    const c = OC.cases[enc.caseId]; const o = state && state.overrides && !(state.shift && state.shift.kind === 'test') && state.overrides[enc.caseId];
    return o ? Object.assign({}, c, { rules: o }) : c;
  };
  E.bed = (state, bed) => state.shift.beds.find((b) => b.bed === bed);

  /* ── 條件式 ── */
  function firstAt(enc, id, now) { let b = null; for (const a of enc.acts) if (a.id === id && a.t <= now && (b == null || a.t < b)) b = a.t; return b; }
  function anyAt(enc, ids, now) { let b = null; for (const id of arr(ids)) { const t = firstAt(enc, id, now); if (t != null && (b == null || t < b)) b = t; } return b; }
  E.firstAt = firstAt;
  function P(enc, w, now, sub) {
    if (!w) return true;
    const t = now - enc.arr;
    if (w.t != null && t < w.t) return false;
    if (w.tlt != null && t >= w.tlt) return false;
    if (w.done && !arr(w.done).every((id) => firstAt(enc, id, now) != null)) return false;
    if (w.any && anyAt(enc, w.any, now) == null) return false;
    if (w.notDone && anyAt(enc, w.notDone, now) != null) return false;
    if (w.since) { const d = anyAt(enc, w.since.ids, now); if (d == null || now - d < w.since.m) return false; }
    if (w.within) { for (const k in w.within) { const d = firstAt(enc, k, now); if (d == null || enc.ref == null || d - enc.ref > w.within[k]) return false; } }
    if (w.before) { const a = firstAt(enc, w.before[0], now), b = firstAt(enc, w.before[1], now); if (a == null || (b != null && b < a)) return false; }
    if (w.re) {
      const ids = arr(w.re.what); let base, strict;
      if (w.re.after) { base = anyAt(enc, w.re.after, now); strict = true; if (base == null) return false; } else { base = enc.arr + (w.re.afterT || 0); strict = false; }
      if (!enc.acts.some((a) => ids.includes(a.id) && a.t <= now && a.t >= base && (!strict || a.t > base || enc.acts.indexOf(a) > enc.acts.findIndex((x) => x.t === base && arr(w.re.after).includes(x.id))))) return false;   // 同一分鐘內:要排在治療完成之後才算
    }
    if (w.dispo && !(enc.dispo && arr(w.dispo).includes(enc.dispo.type))) return false;
    if (w.next && !(sub && arr(w.next).includes(sub.next))) return false;
    if (w.keys != null) {
      const fs = E.findings(null, enc); const ks = (sub && sub.keys) || [];
      const good = ks.filter((id) => fs.some((f) => f.fid === id && f.k)).length;
      if (good < w.keys || ks.length - good > 1) return false;
    }
    if (w.or && !w.or.some((x) => P(enc, x, now, sub))) return false;
    if (w.not && P(enc, w.not, now, sub)) return false;
    return true;
  }
  E.P = P;
  function pickIdx(list, enc, now) { let i = -1; (list || []).forEach((x, k) => { if (P(enc, x.w, now)) i = k; }); return i; }

  E.vitalsAt = (state, enc, now) => { const v = {}; for (const s of OC.cases[enc.caseId].course) if (P(enc, s.w, now)) Object.assign(v, s.v); return v; };
  const isTx = (id) => OC.ORD[id].k === 'tx' || OC.ORD[id].k === 'mon';

  /* ── 開班 ── */
  function mkEnc(def, sh) {
    const c = OC.cases[def.c]; const a = sh.start + def.at;
    return { bed: def.bed, caseId: def.c, mode: sh.mode, arr: a, status: def.at <= 0 ? 'bed' : 'incoming', wait: !!def.wait, carry: !!def.carry,
      ttas: c.triage.lv, ref: def.at <= 0 || c.arrive === '119' ? a : null, tSeen: def.at <= 0 ? a : null, hx: {}, pe: {}, vit: [], acts: [], orders: [], consults: [], ddx: [], ev: {}, monitor: false, draft: {}, uid: 0, alarm: '' };
  }
  function addOrder(enc, id, t0, owner) {
    const d = OC.ORD[id];
    const o = { uid: ++enc.uid, id, t0, tAck: t0 + 2, tDo: t0 + 2 + d.ex, tRes: t0 + 2 + d.ex + d.tat, st: 0, ri: -1, seen: false, owner: owner || 'me' };
    enc.orders.push(o); enc.acts.push({ id: 'ord:' + id, t: t0 }); return o;
  }
  E.startStage = function (state, stageId, opts) {
    opts = opts || {};
    const st = E.stage(stageId); const idx = OC.stages.indexOf(st);
    if (!st.free && idx > state.prog) return { err: 'locked' };
    const vi = st.variants ? (opts.variant != null ? opts.variant : (state.attempts[stageId] || 0) % st.variants.length) : 0;
    const defs = st.variants ? st.variants[vi] : st.beds;
    const sh = { stage: stageId, mode: st.mode, kind: st.kind, light: st.light, clock: st.start, start: st.start, end: st.end, variant: vi, replay: !st.free && idx < state.prog, beds: [], inbox: [], phr: [], over: false, done: false };
    const cr = st.carryFrom ? ((state.carries || {})[st.carryFrom] || (st.carryFrom === 'pgy_day' ? state.carry : null)) : null;
    if (st.free && st.carryFrom && !cr) return { err: 'nocarry' };
    if (cr) {
      for (const e of clone(cr.beds)) { e.carried = true; e.handed = false; e.carry = false; e.draft = {}; sh.beds.push(e); }
      sh.clock = Math.min(cr.clock, st.start);
    }
    for (const def of defs) {
      const enc = mkEnc(def, sh); const c = OC.cases[def.c];
      if (enc.status === 'bed') {
        enc.vit.push({ t: enc.arr, v: E.vitalsAt(state, enc, enc.arr), src: 'triage' });
        const pre = c.pre || {};
        for (const [t, v] of pre.vit || []) if (sh.start + t > enc.arr) enc.vit.push({ t: sh.start + t, v: Object.assign({}, enc.vit[0].v, v), src: 'nurse' });
        for (const [id, rel] of pre.orders || []) addOrder(enc, id, sh.start + rel, 'prev').pre = true;
        for (const id of pre.hx || []) { enc.hx[id] = enc.arr; enc.acts.push({ id: 'hx:' + id, t: enc.arr }); }
        // 前一手已送出的會診:[科別, 送出時間, 回電時間](皆相對於開班)
        for (const [svc, rel, back] of pre.consults || []) { enc.consults.push({ svc, urg: 'routine', specific: false, pre: true, t0: sh.start + rel, tRes: sh.start + back, ri: null, seen: false, owner: 'prev' }); enc.acts.push({ id: 'consult:' + svc, t: sh.start + rel }); }
      }
      sh.beds.push(enc);
    }
    state.shift = sh; state.debrief = null; sh.silent = true;
    process(state);
    while (sh.clock < st.start) { sh.clock++; process(state); }
    for (const enc of sh.beds) { // 開班前已回報且前一手已簽收的結果
      const pre = OC.cases[enc.caseId].pre; if (!pre || enc.carried) continue;
      for (const o of enc.orders) if (o.pre && o.st === 3 && (pre.seen || []).includes(o.id) && !o.seen) { o.seen = true; enc.acts.push({ id: 'seen:' + o.id, t: o.tRes }); }
    }
    sh.silent = false;
    if (cr) note(sh, null, 'shift', ['夜班開始:已接收白班交班單,請到護理站查看待辦。', 'Night shift begins: day-shift handover received. Check the task board at the nursing station.']);
    return { ok: true };
  };

  function note(sh, enc, k, txt) { if (sh.silent) return; sh.inbox.push({ t: sh.clock, bed: enc ? enc.bed : 0, k, zh: txt[0], en: txt[1] }); }
  function phrase(sh, enc, k, txt) { sh.phr.push({ t: sh.clock, bed: enc.bed, k, zh: txt[0], en: txt[1] }); }

  /* ── 每分鐘推進 ── */
  function process(state) {
    const sh = state.shift, now = sh.clock;
    for (const enc of sh.beds) {
      const c = OC.cases[enc.caseId];
      if (enc.status === 'incoming') {
        if (now < enc.arr) continue;
        enc.status = enc.wait ? 'waiting' : 'bed';
        enc.vit.push({ t: now, v: E.vitalsAt(state, enc, now), src: c.arrive === '119' ? 'emt' : 'triage' });
        if (c.arrive === '119') { note(sh, enc, 'arrive', ['119 送入 ' + enc.bed + ' 床:' + c.cc[0], 'EMS arrival, bed ' + enc.bed + ': ' + c.cc[1]]); phrase(sh, enc, 'emt', c.emt); }
        else note(sh, enc, 'arrive', ['新病人候診(檢傷 ' + enc.ttas + ' 級):' + c.cc[0], 'New patient waiting (TTAS ' + enc.ttas + '): ' + c.cc[1]]);
      }
      if (enc.closed) { if (enc.dispo && !enc.left && now >= enc.dispo.tOut) enc.left = true; continue; }
      if (enc.status === 'waiting' && c.triage.up && !enc.up && now - enc.arr >= c.triage.up.t) {
        enc.up = now; enc.ttas = c.triage.up.lv; enc.vit.push({ t: now, v: E.vitalsAt(state, enc, now), src: 'triage' });
        note(sh, enc, 'triage', ['檢傷升為 ' + enc.ttas + ' 級 — ' + c.triage.up.why[0], 'Upgraded to TTAS ' + enc.ttas + ' — ' + c.triage.up.why[1]]);
      }
      for (const o of enc.orders) {
        if (o.st === 0 && now >= o.tAck) o.st = 1;
        if (o.st === 1 && now >= o.tDo) {
          o.st = 2; enc.acts.push({ id: o.id, t: o.tDo });
          if (o.id === 'monitor') enc.monitor = true;
          if (isTx(o.id)) { o.st = 3; o.seen = true; } else o.ri = pickIdx(c.res && c.res[o.id], enc, o.tDo);
        }
        if (o.st === 2 && now >= o.tRes) o.st = 3;
        if (o.st === 3 && !isTx(o.id) && !o.noted && !o.seen) {
          const due = o.owner === 'none' ? Infinity : o.owner === 'night_rn' ? o.tRes + 10 : o.tRes;
          if (now >= due) { o.noted = true; const n = OC.ORD[o.id].n; note(sh, enc, 'result', [enc.bed + ' 床結果回報:' + n[0] + (o.owner === 'night_rn' ? '(護理師轉告)' : ''), 'Bed ' + enc.bed + ' result back: ' + n[1] + (o.owner === 'night_rn' ? ' (relayed by nurse)' : '')]); }
        }
      }
      for (const q of enc.consults) {
        if (q.ri == null && now >= q.tRes) {
          const list = (c.consult && c.consult[q.svc]) || null;
          q.ri = list ? pickIdx(list, enc, now) : -1; q.tGot = now;
          note(sh, enc, 'consult', [enc.bed + ' 床會診回覆:' + OC.SVC[q.svc][0], 'Bed ' + enc.bed + ' consult reply: ' + OC.SVC[q.svc][1]]);
        }
      }
      if (enc.status !== 'bed') continue;
      for (const ev of c.events || []) {
        if (enc.ev[ev.id] == null && P(enc, ev.w, now)) {
          enc.ev[ev.id] = now; note(sh, enc, 'event', [enc.bed + ' 床:' + ev.say[0], 'Bed ' + enc.bed + ': ' + ev.say[1]]);
          phrase(sh, enc, 'pt', ev.say); if (ev.dr) phrase(sh, enc, 'dr', ev.dr);
        }
      }
      if (enc.monitor) {
        const v = E.vitalsAt(state, enc, now); const f = [];
        if (v.spo2 < 92) f.push('SpO₂ ' + v.spo2); if (v.hr > 120 || v.hr < 50) f.push('HR ' + v.hr);
        if (v.sbp < 90) f.push('BP ' + v.sbp + '/' + v.dbp); if (v.rr < 10 || v.rr > 28) f.push('RR ' + v.rr);
        const sig = f.join(', ');
        if (sig && sig !== enc.alarm) note(sh, enc, 'alarm', [enc.bed + ' 床監測器警示:' + sig, 'Bed ' + enc.bed + ' monitor alarm: ' + sig]);
        enc.alarm = sig;
      }
    }
    // 委派給同事的工作:時間到由她回報,不佔玩家的時間
    const dg = sh.deleg;
    if (dg && now >= dg.t) {
      const enc = sh.beds.find((b) => b.bed === dg.bed); const c = enc && OC.cases[enc.caseId];
      const waiting = dg.what === 'phone' && enc && !enc.consults.some((q) => q.ri != null);   // 對方還沒回電:學長繼續等
      if (!waiting) {
        sh.deleg = null;
        if (enc && enc.status === 'bed' && !enc.closed) {
          sh.delegN = (sh.delegN || 0) + 1;
          if (dg.what === 'vit') {
            const v = E.vitalsAt(state, enc, now); enc.vit.push({ t: now, v, src: 'nurse' }); enc.acts.push({ id: 'vit', t: now });
            note(sh, enc, 'result', [OC.MATE.n[0] + ':' + enc.bed + ' 床 BP ' + v.sbp + '/' + v.dbp + '、HR ' + v.hr + '、SpO₂ ' + v.spo2 + '%、疼痛 ' + v.pain + '/10。', OC.MATE.n[1] + ': Bed ' + enc.bed + ' BP ' + v.sbp + '/' + v.dbp + ', HR ' + v.hr + ', SpO₂ ' + v.spo2 + '%, pain ' + v.pain + '/10.']);
          } else {
            const d = c.deleg[dg.what];
            if (dg.what === 'fam') for (const id of d.hx) if (enc.hx[id] == null) { const q = c.hx.find((x) => x.id === id); enc.hx[id] = now; enc.acts.push({ id: 'hx:' + id, t: now, via: 'senior' }); phrase(sh, enc, q.s, q.a); }
            if (dg.what === 'phone') enc.consults.forEach((q) => { if (q.ri != null) q.seen = true; });
            note(sh, enc, 'result', [OC.SENIOR.n[0] + ':' + d.done[0], OC.SENIOR.n[1] + ': ' + d.done[1]]);
          }
        }
      }
    }
  }
  E.tick = function (state, m) {
    const sh = state.shift;
    for (let i = 0; i < m; i++) {
      if (sh.clock >= sh.end) break; sh.clock++; process(state);
      const left = sh.end - sh.clock;   // 交班前 10 分鐘與 5 分鐘各提醒一次,時間到再說明接下來能做什麼
      if ((left === 10 || left === 5) && sh.end - sh.start > left + 2) note(sh, null, 'time', ['離交班還有 ' + left + ' 分鐘。還沒開的醫囑、還沒打的會診,現在要決定。', left + ' min to handover. Decide now on any orders or consults you still need.']);
    }
    if (sh.clock >= sh.end && !sh.over) { sh.over = true; note(sh, null, 'time', ['交班時間到。不能再開新醫囑或會診;請到每一床的「動向」完成交班或提交,這一班會照你已經做到的部分評分。', 'Shift change. No new orders or consults; go to each bed\'s Disposition tab to hand over or submit. The shift is graded on what you have done so far.']); }
  };

  /* ── 玩家行動 ── */
  function guard(state, enc, needBed) {
    const sh = state.shift;
    if (!sh || sh.done) return 'noshift';
    if (sh.over) return 'over';
    if (enc && (enc.closed || enc.handed)) return 'closed';
    if (enc && needBed && enc.status !== 'bed') return 'notbed';
    return null;
  }
  function touch(enc, now) { if (enc.tSeen == null) { enc.tSeen = now; if (enc.ref == null) enc.ref = now; } }
  const act0 = function (state, a) {
    const sh = state.shift; const enc = a.bed != null ? E.bed(state, a.bed) : null; const c = enc && OC.cases[enc.caseId];
    const now = sh ? sh.clock : 0;
    switch (a.type) {
      case 'wait': { const g = guard(state); if (g) return { err: g }; E.tick(state, a.m || 5); return { ok: 1 }; }
      case 'take': { const g = guard(state, enc); if (g && g !== 'over') return { err: g }; if (enc.status !== 'waiting') return { err: 'notwaiting' }; enc.status = 'bed'; touch(enc, now); if (!g) E.tick(state, COST.take); return { ok: 1 }; }   // 交班時間到還在候診的病人仍可接起來寫動向,否則這一班永遠結束不了
      case 'ask': {
        const g = guard(state, enc, true); if (g) return { err: g };
        const q = c.hx.find((x) => x.id === a.id); if (!q) return { err: 'nohx' };
        if (!P(enc, q.w, now)) return { err: 'unavail' };
        touch(enc, now);
        if (enc.hx[q.id] == null) { enc.hx[q.id] = now; phrase(sh, enc, 'dr', q.q); phrase(sh, enc, q.s, q.a); }
        enc.acts.push({ id: 'hx:' + q.id, t: now }); E.tick(state, COST.ask); return { ok: 1 };
      }
      case 'exam': {
        const g = guard(state, enc, true); if (g) return { err: g }; if (!OC.PE[a.id]) return { err: 'nope' };
        touch(enc, now); const i = pickIdx(c.pe && c.pe[a.id], enc, now);
        (enc.pe[a.id] = enc.pe[a.id] || []).push({ t: now, i }); enc.acts.push({ id: 'pe:' + a.id, t: now }); E.tick(state, COST.exam); return { ok: 1 };
      }
      case 'vitals': { const g = guard(state, enc, true); if (g) return { err: g }; touch(enc, now); enc.vit.push({ t: now, v: E.vitalsAt(state, enc, now), src: 'recheck' }); enc.acts.push({ id: 'vit', t: now }); E.tick(state, COST.vitals); return { ok: 1 }; }
      case 'order': {
        const g = guard(state, enc, true); if (g) return { err: g }; if (enc.mode === 'clerk') return { err: 'clerk' }; if (!OC.ORD[a.id]) return { err: 'noord' };
        touch(enc, now); addOrder(enc, a.id, now, 'me'); E.tick(state, COST.order); return { ok: 1 };
      }
      case 'see': {
        const g = guard(state, enc); if (g && g !== 'over') return { err: g }; const o = enc.orders.find((x) => x.uid === a.uid); if (!o || o.st !== 3) return { err: 'nores' };
        if (a.read && !o.read && !o.seen) { const v = E.visOf(enc, o); if (v) { o.read = a.read; o.readOk = a.read === OC.VIS[v].ans; } }
        if (!o.seen) { o.seen = true; o.tSeen = now; enc.acts.push({ id: 'seen:' + o.id, t: now }); E.tick(state, COST.see); } return { ok: 1 };
      }
      case 'consult': {
        const g = guard(state, enc, true); if (g) return { err: g }; if (enc.mode === 'clerk') return { err: 'clerk' };
        touch(enc, now); const d = OC.URG[a.urg][1] + (a.specific ? 0 : 10);
        enc.consults.push({ svc: a.svc, urg: a.urg, specific: !!a.specific, t0: now, tRes: now + d, ri: null, seen: false, owner: 'me' });
        enc.acts.push({ id: 'consult:' + a.svc, t: now }); if (a.specific) phrase(sh, enc, 'dr', c.sbar); E.tick(state, COST.consult); return { ok: 1 };
      }
      case 'delegate': { // 委派:姿姊代量生命徵象;有學長的班可請他陪家屬問病史或先接電話。一次只能委派一件
        const g = guard(state, enc, true); if (g) return { err: g }; if (sh.deleg) return { err: 'busy' };
        const what = a.what || 'vit'; const d = what === 'vit' ? null : c.deleg && c.deleg[what]; if (what !== 'vit' && (!d || !E.stage(sh.stage).senior)) return { err: 'nodeleg' };
        const N = d ? OC.SENIOR.n : OC.MATE.n; const ack = d ? d.ack : ['好,' + enc.bed + ' 床我去量,等一下跟你說。', 'Sure, I\'ll get bed ' + enc.bed + '\'s vitals and report back.'];
        sh.deleg = { bed: enc.bed, what, who: d ? 'senior' : 'mate', t: now + (d ? 3 : 4) };
        note(sh, enc, 'step', [N[0] + ':' + ack[0], N[1] + ': ' + ack[1]]);
        return { ok: 1 };
      }
      case 'read': { // 理學檢查所見(例如皮疹)的判讀
        if (!enc) return { err: 'nobed' }; const v = E.peVis(enc, a.pe); if (!v) return { err: 'novis' };
        enc.reads = enc.reads || {}; if (!enc.reads['pe:' + a.pe]) enc.reads['pe:' + a.pe] = { pick: a.pick, ok: a.pick === OC.VIS[v].ans, t: now, v };
        return { ok: 1 };
      }
      case 'seeConsult': { const q = enc.consults[a.i]; if (q && q.ri != null) q.seen = true; return { ok: 1 }; }
      case 'ddx': { const g = guard(state, enc, true); if (g) return { err: g }; enc.ddx.push(Object.assign({ t: now }, a.p)); E.tick(state, COST.ddx); return { ok: 1 }; }
      case 'draft': { if (enc) Object.assign(enc.draft, a.p); return { ok: 1 }; }
      case 'handover': {
        if (!enc || enc.closed || enc.handed) return { err: 'closed' }; if (!enc.carry) return { err: 'nocarry' };
        const p = a.p || {}; p.items = normItems(state, enc, p.items); applyOwners(enc, p.items);
        enc.ho = { t: now, items: p.items, esc: p.esc || [], q: p.q, by: E.stage(sh.stage).role }; enc.ho.check = E.hoCheck(state, enc, enc.ho);
        enc.handed = true; phrase(sh, enc, 'dr', c.sbar); return { ok: 1 };
      }
      case 'takeback': { // 收回交班:班還沒結束、病人還能處理時,把這一床拿回來繼續做
        if (!enc || enc.closed || !enc.handed) return { err: 'closed' }; if (sh.over) return { err: 'over' };
        for (const k in (enc.ho && enc.ho.items) || {}) { if (k[0] === 'o' || k[0] === 'r') { const o = enc.orders.find((x) => 'o' + x.uid === k || 'r' + x.uid === k); if (o && !o.pre) { o.owner = 'me'; o.due = null; } } if (k[0] === 'c') { const q = enc.consults[+k.slice(1)]; if (q && !q.pre) q.owner = 'me'; } }
        enc.handed = false; enc.ho = null; return { ok: 1 };
      }
      case 'submit': {
        if (!enc || enc.closed) return { err: 'closed' }; const p = a.p || {};
        if (enc.mode !== 'clerk' && !p.dispo) return { err: 'nodispo' }; if (!p.working) return { err: 'nodx' }; if (p.dispo && !OC.DISPO[p.dispo]) return { err: 'nodispo' };
        p.items = normItems(state, enc, p.items); applyOwners(enc, p.items);
        enc.sub = Object.assign({}, p, { t: now });
        if (p.dispo) enc.dispo = { type: p.dispo, t: now, tOut: now + OC.DISPO[p.dispo].wait };
        enc.closed = true; enc.handed = false; phrase(sh, enc, 'dr', c.sbar);
        enc.result = E.grade(state, enc); return { ok: 1, result: enc.result };
      }
    }
    return { err: 'unknown' };
  };
  /* 表單填寫時與送出時,醫囑的狀態可能已經不同(執行中 → 結果回來):把填在舊鍵上的負責人搬到現在的鍵 */
  function normItems(state, enc, items) {
    const out = Object.assign({}, items || {});
    for (const p of E.pending(state, enc, state.shift.clock)) if (p.alt && !(out[p.key] && out[p.key].owner) && out[p.alt]) out[p.key] = out[p.alt];
    return out;
  }
  E.normItems = normItems;
  function applyOwners(enc, items) {
    for (const k in items) {
      const it = items[k]; if (!it || !it.owner) continue;
      if (k[0] === 'o' || k[0] === 'r') { const o = enc.orders.find((x) => 'o' + x.uid === k || 'r' + x.uid === k); if (o) { o.owner = it.owner; o.due = it.when; o.noted = false; } }
      if (k[0] === 'c') { const q = enc.consults[+k.slice(1)]; if (q) q.owner = it.owner; }
    }
  }

  /* ── 已取得的資料(來源、時間、可能改變的決策) ── */
  E.findings = function (state, enc) {
    const c = OC.cases[enc.caseId]; const out = [];
    for (const q of c.hx) if (enc.hx[q.id] != null) out.push({ fid: 'hx:' + q.id, src: q.s, t: enc.hx[q.id], label: q.q, text: q.a, k: !!q.k, imp: q.imp });
    for (const id in enc.pe) { const l = enc.pe[id]; const last = l[l.length - 1]; const f = last.i >= 0 ? c.pe[id][last.i] : null; out.push({ fid: 'pe:' + id, src: 'pe', t: last.t, label: OC.PE[id].n, text: f ? f.f : OC.PE[id].nl, k: !!(f && f.k), abn: !!(f && f.abn), imp: f && f.imp }); }
    for (const o of enc.orders) if (o.st === 3 && o.seen && !isTx(o.id)) { const f = o.ri >= 0 ? c.res[o.id][o.ri] : null; out.push({ fid: 'res:' + o.uid, src: 'res', t: o.tRes, label: OC.ORD[o.id].n, text: f ? f.r : OC.ORD[o.id].nl, k: !!(f && f.k), abn: !!(f && f.abn), imp: f && f.imp }); }
    return out;
  };
  E.resultOf = function (enc, o) { const c = OC.cases[enc.caseId]; const f = o.ri >= 0 ? c.res[o.id][o.ri] : null; return { text: f ? f.r : OC.ORD[o.id].nl || ['已執行', 'Done'], abn: !!(f && f.abn), imp: f && f.imp, k: !!(f && f.k) }; };
  E.consultReply = function (enc, q) {
    const c = OC.cases[enc.caseId]; if (q.ri == null) return null;
    let r = q.ri >= 0 ? c.consult[q.svc][q.ri].r : ['目前沒有需要本科緊急介入的問題,請依急診評估處理,有變化再聯絡。', 'Nothing that needs us emergently right now. Please manage per your ED assessment and call back if anything changes.'];
    if (!q.specific) r = [r[0] + '(下次請直接說明病人狀況與你的問題,可以更快。)', r[1] + ' (Next time, lead with the patient\'s status and your question: it\'s faster.)'];
    return r;
  };

  /* ── 可判讀的影像(心電圖、X 光、CT、超音波、皮膚) ── */
  E.visOf = function (enc, o) {
    if (!OC.VIS || o.st !== 3) return null; const c = OC.cases[enc.caseId];
    const f = o.ri >= 0 ? c.res[o.id][o.ri] : null; const id = f ? f.v : (OC.VIS_DEFAULT || {})[o.id];
    return id && OC.VIS[id] ? id : null;
  };
  E.peVis = function (enc, id) {
    if (!OC.VIS) return null; const l = enc.pe[id]; if (!l) return null; const last = l[l.length - 1];
    const f = last.i >= 0 ? OC.cases[enc.caseId].pe[id][last.i] : null; return f && f.v && OC.VIS[f.v] ? f.v : null;
  };
  /* 判讀紀錄(不計入通關門檻;答對有經驗值) */
  E.reads = function (enc) {
    const out = [];
    for (const o of enc.orders) if (o.read) { const v = E.visOf(enc, o); if (v) out.push({ n: OC.ORD[o.id].n, v, pick: o.read, ok: !!o.readOk, t: o.tSeen }); }
    for (const k in enc.reads || {}) { const r = enc.reads[k]; out.push({ n: OC.PE[k.slice(3)].n, v: r.v, pick: r.pick, ok: r.ok, t: r.t }); }
    return out;
  };
  /* 問診與理學檢查的聚焦程度(僅供回顧,不計入門檻) */
  E.focus = function (enc) {
    const c = OC.cases[enc.caseId]; const hxAll = c.hx.filter((q) => q.k); const peAll = Object.keys(c.pe || {}).filter((id) => c.pe[id].some((f) => f.k));
    return { hx: Object.keys(enc.hx).length, hxKey: hxAll.filter((q) => enc.hx[q.id] != null).length, hxKeyAll: hxAll.length,
      pe: Object.keys(enc.pe).length, peKey: peAll.filter((id) => enc.pe[id]).length, peKeyAll: peAll.length };
  };

  /* 全場掌控:幾床過關、結果回報後平均多久簽收、委派次數(僅供回顧) */
  E.command = function (sh) {
    let n = 0, pass = 0, sum = 0, k = 0;
    for (const e of sh.beds) { if (e.result) { n++; if (e.result.pass) pass++; } for (const o of e.orders) if (o.tSeen != null) { sum += Math.max(0, o.tSeen - o.tRes); k++; } }
    return { beds: sh.beds.length, n, pass, ack: k ? Math.round(sum / k) : null, deleg: sh.delegN || 0 };
  };

  /* 護理師的下一步提示:只提醒流程走到哪,不透露診斷。回傳 { k: 提示種類, tab: 該去的分頁 } */
  E.nextStep = function (state, enc) {
    const now = state.shift.clock, clerk = enc.mode === 'clerk'; const pend = E.pending(state, enc, now);
    if (state.shift.over) return pend.some((p) => p.kind === 'result') ? { k: 'overRes', tab: 'or' } : { k: 'over', tab: 'dp' };
    if (enc.alarm) { // 警示響起後還沒回應(重測生命徵象、檢查或開醫囑)才提示;回應過就回到一般流程,不會一直卡在這一步
      let t0 = -1; for (const m of state.shift.inbox) if (m.k === 'alarm' && m.bed === enc.bed) t0 = m.t;
      if (!enc.acts.some((a) => a.t >= t0 && (a.id === 'vit' || a.id.startsWith('pe:') || a.id.startsWith('ord:') || a.id.startsWith('consult:')))) return { k: 'alarm', tab: 'ov' };
    }
    if (pend.some((p) => p.kind === 'result')) return { k: 'result', tab: 'or' };
    if (enc.consults.some((q) => q.ri != null && !q.seen)) return { k: 'reply', tab: 'co' };
    const nh = Object.keys(enc.hx).length, np = Object.keys(enc.pe).length;
    const urgent = !clerk && (enc.ttas <= 2 || OC.cases[enc.caseId].arrive === '119');   // 檢傷 1–2 級或 119 送來:先有第一印象、把檢查開出去,理學檢查等結果時再補
    if (!nh) return { k: 'hx0', tab: 'hx' }; if (nh < 2) return { k: 'hx1', tab: 'hx' };
    if (!np && !urgent) return { k: 'pe0', tab: 'pe' };
    if (!enc.ddx.length) return { k: urgent ? 'dd0u' : 'dd0', tab: 'dd' };
    if (clerk) return { k: 'present', tab: 'dp' };
    const own = enc.orders.filter((o) => !o.pre);
    if (!own.length) return { k: 'or0', tab: 'or' };
    if (pend.some((p) => p.kind === 'order' || (p.kind === 'consult' && p.st < 3))) return np ? { k: 'wait', tab: 'or' } : { k: 'pe1', tab: 'pe' };
    if (!np) return { k: 'pe2', tab: 'pe' };
    if (pend.some((p) => p.kind === 'recheck')) return { k: 'recheck', tab: 'ov' };
    const lastSeen = Math.max(-1, ...enc.orders.filter((o) => o.tSeen != null).map((o) => o.tSeen)); const d = enc.ddx[enc.ddx.length - 1];
    if (lastSeen > d.t) return { k: 'dd1', tab: 'dd' };
    if (!own.some((o) => OC.ORD[o.id].k === 'tx') && !enc.consults.some((q) => !q.pre)) return { k: 'tx', tab: 'or' };
    return { k: 'dispo', tab: 'dp' };
  };

  /* ── 未完成事項 ── */
  E.pending = function (state, enc, now) {
    const out = []; if (enc.status === 'incoming') return out;
    for (const o of enc.orders) {
      if (isTx(o.id)) { if (o.st < 3) out.push({ key: 'o' + o.uid, kind: 'order', n: OC.ORD[o.id].n, st: o.st, due: o.tDo, owner: o.owner, when: o.due }); continue; }
      if (o.st < 3) out.push({ key: 'o' + o.uid, alt: 'r' + o.uid, kind: 'order', n: OC.ORD[o.id].n, st: o.st, due: o.tRes, owner: o.owner, when: o.due });
      else if (!o.seen) out.push({ key: 'r' + o.uid, alt: 'o' + o.uid, kind: 'result', n: OC.ORD[o.id].n, st: 3, due: o.tRes, owner: o.owner, when: o.due, uid: o.uid });
    }
    enc.consults.forEach((q, i) => { if (q.ri == null || !q.seen) out.push({ key: 'c' + i, kind: 'consult', n: OC.SVC[q.svc], st: q.ri == null ? 1 : 3, due: q.tRes, owner: q.owner, i }); });
    let lastTx = null; for (const o of enc.orders) if (OC.ORD[o.id].k === 'tx' && o.st === 3 && !['npo', 'meal'].includes(o.id) && (lastTx == null || o.tDo > lastTx.tDo)) lastTx = o;
    if (lastTx && !enc.acts.some((a) => (a.id === 'vit' || a.id.startsWith('pe:') || a.id === 'poc_glu' || a.id === 'ecg') && a.t > lastTx.tDo)) {
      const own = enc.ho && enc.ho.items.rc ? enc.ho.items.rc.owner : 'me';
      out.push({ key: 'rc', kind: 'recheck', n: OC.ORD[lastTx.id].n, st: 0, due: lastTx.tDo + 15, owner: own });
    }
    return out;
  };
  E.tasks = function (state) { const out = []; for (const enc of state.shift.beds) if (!enc.closed) for (const p of E.pending(state, enc, state.shift.clock)) out.push(Object.assign({ bed: enc.bed }, p)); return out.sort((a, b) => a.due - b.due); };
  E.hoCheck = function (state, enc, ho) {
    const c = OC.cases[enc.caseId]; const pend = E.pending(state, enc, state.shift.clock);
    const owned = pend.every((p) => ho.items[p.key] && ho.items[p.key].owner && ho.items[p.key].owner !== 'none');
    const esc = escOk(c, ho.esc);
    const q = !c.hoq || c.hoq.ok.includes(ho.q);   // 接班者的提問:最需要追的是什麼
    return { owned, esc, q, n: pend.length, ok: esc && q };   // 負責人是否寫清楚只做回饋(owned),不影響交班合格與否
  };
  function escOk(c, sel) { if (!c.esc) return true; sel = sel || []; return sel.some((id) => c.esc.find((e) => e.id === id && e.ok)) && !sel.some((id) => c.esc.find((e) => e.id === id && !e.ok)); }

  /* ── 四道門檻評分 ── */
  const TXT = {
    dx_core: ['工作診斷辨識出核心診斷', 'Working diagnosis names the core diagnosis'],
    dx_syn: ['證據尚不足以確診:以症候群診斷過關', 'Evidence not yet sufficient: syndrome-level diagnosis accepted'],
    dx_must: ['已列出不能漏掉的危險鑑別', 'Must-not-miss differential listed'],
    dx_must_x: ['漏列不能漏掉的危險鑑別', 'A must-not-miss differential is missing'],
    dx_verify: ['已安排驗證方式(檢查、會診或留觀)', 'A way to verify is in place (test, consult or observation)'],
    dx_verify_x: ['未交代如何驗證診斷', 'No plan to verify the diagnosis'],
    dx_late: ['確診證據已在手上,仍只給症候群診斷', 'Confirmatory evidence was already in hand, but only a syndrome diagnosis was given'],
    dx_wrong: ['工作診斷與現有證據不符', 'Working diagnosis does not fit the available evidence'],
    q: ['說明關鍵資訊的意義', 'Explains what the key information means'],
    unseen: ['所有已回報結果皆已簽收', 'All returned results acknowledged'],
    unseen_x: ['有已回報但未簽收的結果', 'Returned results left unacknowledged'],
    owned: ['未完成事項已指定負責人與追蹤時間', 'Outstanding items have a named owner and follow-up time'],
    owned_x: ['未完成事項沒有指定負責人', 'Outstanding items have no named owner'],
    resp: ['對治療反應的判讀符合病人當時狀態', 'Reading of treatment response matches the patient\'s state'],
    resp_x: ['對治療反應的判讀與病人當時狀態不符', 'Reading of treatment response does not match the patient\'s state'],
    dispo: ['動向符合當時病況', 'Disposition fits the patient\'s condition'],
    dispo_x: ['動向與當時病況不符', 'Disposition does not fit the patient\'s condition'],
    esc: ['升級條件/返家注意事項正確', 'Escalation criteria / return precautions are correct'],
    esc_x: ['升級條件/返家注意事項缺漏或有誤', 'Escalation criteria / return precautions missing or wrong']
  };
  E.grade = function (state, enc) {
    const c = E.caseOf(state, enc), R = c.rules, s = enc.sub, now = s.t; const clerk = enc.mode === 'clerk';
    const g = [[], [], [], []]; const it = (k, ok, key, extra) => g[k].push(Object.assign({ ok: !!ok, l: TXT[ok ? key : key + '_x'] || TXT[key] }, extra || {}));
    const rule = (k, r) => g[k].push({ ok: P(enc, r.w, now, s), l: r.l, why: r.why, src: r.src, pending: r.st === 'pending', ev: r.ev, evn: r.evn, evx: r.evx });
    // 1 診斷
    const suff = R.dx.confirm ? P(enc, R.dx.confirm, now, s) : false;
    const core = R.dx.core.includes(s.working), syn = (R.dx.syn || []).includes(s.working);
    const missing = (R.dx.must || []).filter((d) => s.working !== d && !(s.danger || []).includes(d));
    const mustX = { detail: missing.map((d) => OC.DX[d]) };
    if (core) { it(0, true, 'dx_core'); if ((R.dx.must || []).length) it(0, !missing.length, 'dx_must', missing.length ? mustX : null); }
    else if (syn && !suff) { it(0, true, 'dx_syn'); it(0, !missing.length, 'dx_must', missing.length ? mustX : null); it(0, !R.dx.verify || P(enc, R.dx.verify, now, s), 'dx_verify'); }
    else if (syn) g[0].push({ ok: false, l: TXT.dx_late, detail: R.dx.core.map((d) => OC.DX[d]) });
    else g[0].push({ ok: false, l: TXT.dx_wrong });
    if (R.dx.q) { let ok = R.dx.q.ok; for (const x of R.dx.q.okIf || []) if (P(enc, x.w, now, s)) ok = x.ok; g[0].push({ ok: ok.includes(s.q), l: R.dx.q.t }); }
    // 2 治療
    for (const r of R.tx || []) rule(1, r);
    // 3 再評估與動向
    for (const r of R.re || []) rule(2, r);
    if (!clerk) {
      const uns = enc.orders.filter((o) => o.st === 3 && !o.seen && !isTx(o.id));
      it(2, !uns.length, 'unseen', uns.length ? { detail: uns.map((o) => OC.ORD[o.id].n) } : null);
      const pend = E.pending(state, enc, now).filter((p) => p.kind === 'order' || (p.kind === 'consult' && p.st < 3));
      if (pend.length) { const bad = pend.filter((p) => !(s.items && s.items[p.key] && s.items[p.key].owner && s.items[p.key].owner !== 'none')); it(2, !bad.length, 'owned', Object.assign({ info: true }, bad.length ? { detail: bad.map((p) => p.n) } : null)); }
      const pick = (list) => { for (const x of list || []) if (P(enc, x.w, now, s)) return x.ok; return null; };
      const ro = pick(R.resp); if (ro) it(2, ro.includes(s.resp), 'resp', { detail: [OC.RESP[s.resp] || OC.RESP.na] });
      const dok = pick(R.dispo); if (dok) it(2, dok.includes(s.dispo), 'dispo', { detail: [OC.DISPO[s.dispo].n] });
      if (c.esc) it(2, escOk(c, s.esc), 'esc');
    }
    // 4 重大錯誤
    for (const r of R.crit || []) {
      if (!P(enc, r.w, now, s)) continue;
      const clues = arr(r.clue).map((id) => { const got = firstAt(enc, id, now); return { id, l: clueLabel(c, id), t: got != null ? got : clueAvail(enc, c, id), got: got != null }; });
      const ts = clues.filter((x) => x.t != null).map((x) => x.t);
      g[3].push({ ok: false, l: r.l, fix: r.fix, src: r.src, src2: r.src2, src2n: r.src2n, pending: r.st === 'pending', ev: r.ev, evn: r.evn, clues, fixT: ts.length ? Math.min.apply(null, ts) : enc.arr });
    }
    const okGate = (k) => g[k].filter((x) => !x.pending && !x.info).every((x) => x.ok);   // info:只列出供回饋,不計入門檻
    const gates = [0, 1, 2].map((k) => ({ ok: okGate(k), items: g[k] }));
    const crit = g[3].filter((x) => !x.pending);
    gates.push({ ok: !crit.length, items: g[3] });
    return { pass: gates.every((x) => x.ok), gates, t: now, fixT: crit.length ? Math.min.apply(null, crit.map((x) => x.fixT)) : null };
  };
  function clueLabel(c, id) {
    const [k, v] = id.split(':');
    if (k === 'hx') { const q = c.hx.find((x) => x.id === v); return q ? q.q : [v, v]; }
    if (k === 'pe') return OC.PE[v].n; if (k === 'seen') return OC.ORD[v].n; return OC.ORD[id] ? OC.ORD[id].n : [id, id];   /* 沒有前綴的線索是醫囑代號(開了單就算取得):顯示醫囑名稱,不要顯示代號 */
  }
  function clueAvail(enc, c, id) {
    const [k, v] = id.split(':');
    if (k === 'hx') { const q = c.hx.find((x) => x.id === v); return enc.arr + ((q && q.w && q.w.t) || 0); }
    if (k === 'pe') return enc.arr; if (k === 'seen') { const o = enc.orders.find((x) => x.id === v && x.st === 3); return o ? o.tRes : null; } return enc.arr;
  }

  /* ── 時間軸(回顧用) ── */
  E.timeline = function (state, enc) {
    const c = OC.cases[enc.caseId]; const out = [];
    const L = { hx: ['問診', 'Asked'], pe: ['檢查', 'Examined'], ord: ['開立', 'Ordered'], seen: ['簽收', 'Acknowledged'], consult: ['會診', 'Consulted'] };
    for (const a of enc.acts) {
      const i = a.id.indexOf(':'); const k = i > 0 ? a.id.slice(0, i) : '', v = i > 0 ? a.id.slice(i + 1) : a.id; let n;
      if (k === 'hx') n = c.hx.find((x) => x.id === v).q; else if (k === 'pe') n = OC.PE[v].n; else if (k === 'ord' || k === 'seen') n = OC.ORD[v].n; else if (k === 'consult') n = OC.SVC[v];
      else if (a.id === 'vit') { out.push({ t: a.t, zh: '重測生命徵象', en: 'Vitals rechecked' }); continue; } else { n = OC.ORD[a.id].n; out.push({ t: a.t, zh: '執行:' + n[0], en: 'Performed: ' + n[1] }); continue; }
      out.push({ t: a.t, zh: L[k][0] + ':' + n[0], en: L[k][1] + ': ' + n[1] });
    }
    for (const ev of c.events || []) if (enc.ev[ev.id] != null) out.push({ t: enc.ev[ev.id], zh: '病況:' + ev.say[0], en: 'Clinical change: ' + ev.say[1], ev: 1 });
    for (const d of enc.ddx) out.push({ t: d.t, zh: '鑑別更新:' + OC.DX[d.working][0] + (d.reason ? '(' + d.reason + ')' : ''), en: 'Differential updated: ' + OC.DX[d.working][1] + (d.reason ? ' (' + d.reason + ')' : '') });
    if (enc.ho) out.push({ t: enc.ho.t, zh: '跨班交班', en: 'Shift handover', ev: 1 });
    if (enc.sub) out.push({ t: enc.sub.t, zh: '提交' + (enc.dispo ? ':' + OC.DISPO[enc.dispo.type].n[0] : ''), en: 'Submitted' + (enc.dispo ? ': ' + OC.DISPO[enc.dispo.type].n[1] : ''), ev: 1 });
    return out.sort((a, b) => a.t - b.t);
  };

  /* ── 結束關卡 ── */
  /* 下班回顧的「前往下一階段」要開哪一關:只在職涯關卡之間接續;最後一關(VS 考核)之後是自由關卡,不自動接過去 */
  E.nextStage = (state, D) => {
    if (!D || !D.pass) return null; const i = OC.stages.indexOf(E.stage(D.stage)), n = OC.stages[i + 1];
    return i >= 0 && n && !OC.stages[i].free && !n.free && i + 1 <= state.prog ? n.id : null;
  };
  E.canFinish = (state) => { const sh = state.shift; return !!sh && sh.beds.every((e) => e.closed || e.handed); };
  E.finishStage = function (state) {
    const sh = state.shift; if (!E.canFinish(state)) return { err: 'open' };
    const st = E.stage(sh.stage); const idx = OC.stages.indexOf(st);
    const graded = sh.beds.filter((e) => e.closed && e.result);
    const pass = graded.every((e) => e.result.pass) && sh.beds.every((e) => !e.handed || (e.ho && e.ho.check.ok) || st.kind !== 'exam');
    let xp = 0; for (const e of graded) xp += 20 + 10 * e.result.gates.filter((x) => x.ok).length; for (const e of sh.beds) xp += 5 * E.reads(e).filter((r) => r.ok).length; if (sh.replay) xp = Math.round(xp / 2);
    state.xp += xp; let promoted = null;
    if (st.kind === 'exam') { state.attempts[st.id] = (state.attempts[st.id] || 0) + 1; if (pass && !sh.replay) { state.rank = st.promote; state.prog = Math.max(state.prog, idx + 1); promoted = st.promote; } }
    else if (!sh.replay && !st.free) state.prog = Math.max(state.prog, idx + 1);
    if (OC.stages.some((x) => x.carryFrom === st.id)) { const c2 = { clock: sh.clock, beds: clone(sh.beds.filter((e) => e.carry && e.handed)) }; (state.carries = state.carries || {})[st.id] = c2; if (st.id === 'pgy_day') state.carry = c2; }
    state.history.push({ stage: st.id, variant: sh.variant, pass, xp, crit: graded.some((e) => !e.result.gates[3].ok) });
    // 這一班的分數(各床 0–100 的平均;只交班的床以交班是否合格計)與星等;保留每關最佳紀錄,讓人想回來把星補滿
    const parts = graded.map((e) => E.score(e.result).total).concat(sh.beds.filter((e) => e.handed && e.ho && !e.result).map((e) => (e.ho.check.ok ? (e.ho.check.owned ? 100 : 90) : 50)));
    const score = parts.length ? Math.round(parts.reduce((a, b) => a + b, 0) / parts.length) : 0; const stars = !pass ? 0 : score >= 90 ? 3 : score >= 75 ? 2 : 1;
    const best = (state.best = state.best || {}); const prev = best[st.id] || null; const isTest = st.kind === 'test';
    if (!isTest && (!prev || score > prev.score || stars > prev.stars)) best[st.id] = { score: Math.max(score, prev ? prev.score : 0), stars: Math.max(stars, prev ? prev.stars : 0) };
    if (!isTest) sh.beds.forEach((e) => { (state.met = state.met || {})[e.caseId] = 1; });   /* 接過的病人;線索推理只從這裡出題 */
    sh.done = true;
    state.debrief = { score, stars, prevBest: prev, log: sh.log || null, cmd: E.command(sh), stage: st.id, kind: st.kind, variant: sh.variant, pass, xp, promoted, replay: sh.replay, beds: clone(sh.beds), phr: sh.phr.slice(), clock: sh.clock };
    state.shift = null;
    state.debrief.ach = st.kind === 'test' ? [] : E.achCheck(state, state.debrief);
    return { ok: 1, pass, promoted };
  };
  /* 測驗關:把每一個成功的動作記下來(連續等待合併),成績可由這份紀錄重新算出 */
  E.act = function (state, a) {
    const sh = state.shift; const r = act0(state, a);
    if (sh && sh.kind === 'test' && r && r.ok && a.type !== 'draft') {
      const log = (sh.log = sh.log || []); const last = log[log.length - 1];
      if (a.type === 'wait' && last && last.type === 'wait') last.m += a.m || 5; else log.push(a.type === 'wait' ? { type: 'wait', m: a.m || 5 } : clone(a));
    }
    return r;
  };

  /* ── 0–100 分:診斷 30、治療 30、再評估與動向 20、安全 20。各項依該門檻中「計入的規則」達成比例給分;待審與不計入的項目不算 ── */
  E.SCORE_W = [30, 30, 20, 20];
  E.score = function (result) {
    if (!result) return { total: 0, parts: [0, 0, 0, 0], max: E.SCORE_W.slice() };
    const parts = result.gates.map((g, k) => {
      if (k === 3) return g.ok ? E.SCORE_W[3] : 0;
      const it = g.items.filter((x) => !x.pending && !x.info); return it.length ? Math.round((E.SCORE_W[k] * it.filter((x) => x.ok).length / it.length) * 10) / 10 : E.SCORE_W[k];
    });
    return { total: Math.round(parts.reduce((a, b) => a + b, 0)), parts, max: E.SCORE_W.slice() };
  };
  /* 兩組獨立的前後測:gen 一般急症(胸痛、腹痛、意識改變,A 卷前測、B 卷後測);tox 毒物(每卷 5 題,卷別依受測者編號交錯) */
  E.TEST_TRACKS = { gen: { A: ['test_1', 'test_2', 'test_3'], B: ['testb_1', 'testb_2', 'testb_3'] }, tox: { A: ['test_4', 'test_5', 'test_6', 'test_7', 'test_8'], B: ['testb_4', 'testb_5', 'testb_6', 'testb_7', 'testb_8'] } };
  E.TEST_FORMS = E.TEST_TRACKS.gen; E.TEST_STAGES = E.TEST_FORMS.A;
  /* 由題目清單認出是哪一組、哪一卷;'all' 是 2026-12-01 短暫用過的五題合併格式,仍可驗證 */
  E.sheetKind = (stages) => { const j = stages.join(); const K = E.TEST_TRACKS;
    for (const tr in K) for (const f in K[tr]) if (K[tr][f].join() === j) return { track: tr, form: f };
    for (const f of ['A', 'B']) if (K.tox[f].slice(0, 2).join() === j) return { track: 'tox2', form: f };   // 毒物每卷只有 2 題時的成績單
    for (const f of ['A', 'B']) if (K.gen[f].concat(K.tox[f].slice(0, 2)).join() === j) return { track: 'all', form: f };
    return null; };
  E.formOf = (stages) => { const k = E.sheetKind(stages); return k ? k.form : null; };
  /* 毒物測驗的交錯設計:編號的字元碼總和為偶數者前測做 A 卷、後測做 B 卷,奇數者相反。連號的編號會自動一半一半 */
  E.toxOrder = (who) => { const w = String(who || '').trim().toLowerCase(); let n = 0; for (let i = 0; i < w.length; i++) n += w.charCodeAt(i); return n % 2 === 0 ? 'A' : 'B'; };
  /* 由動作紀錄重算一題的成績(固定用預設規則) */
  E.replay = function (stageId, log) {
    const st = E.newGame(); const r0 = E.startStage(st, stageId); if (!r0.ok) return { err: 'stage' };
    for (const a of log || []) { if (!a || typeof a !== 'object' || a.type === 'draft') return { err: 'badlog' }; let r; try { r = act0(st, a); } catch (e) { return { err: 'badlog' }; } if (!r || r.err) return { err: 'replay', at: a.type, why: r && r.err }; }
    const enc = st.shift.beds[0]; if (!enc.result) return { err: 'unfinished' };
    return { ok: 1, score: E.score(enc.result), pass: enc.result.pass, caseId: enc.caseId, used: st.shift.clock - st.shift.start };
  };
  /* 檢查碼:內容被改動就對不上(非加密簽章;真正的驗證是重算成績) */
  E.code = function (str) {
    let h1 = 0xdeadbeef ^ 2026, h2 = 0x41c6ce57 ^ 2026; str = 'OCED|' + str;
    for (let i = 0; i < str.length; i++) { const ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return ((h2 >>> 0).toString(36) + (h1 >>> 0).toString(36)).toUpperCase().padStart(12, '0').slice(-12).replace(/(.{4})(?=.)/g, '$1-');
  };
  const sheetBody = (o) => JSON.stringify({ v: 1, who: o.who || '', phase: o.phase, form: o.form || E.formOf(o.parts.map((p) => p.stage)), at: o.at || '', parts: o.parts.map((p) => ({ stage: p.stage, log: p.log, total: p.total })), total: o.total });
  /* 成績單:一次測驗(前測或後測)的三題動作紀錄、各題分數、總分與檢查碼 */
  E.makeSheet = function (o) { const body = sheetBody(o); return 'OCED1.' + E.code(body) + '.' + encodeURIComponent(body); };
  /* 驗證:檢查碼相符,且每一題依動作紀錄重算出的分數與成績單所載相同 */
  E.verifySheet = function (text) {
    const m = /^OCED1\.([0-9A-Z-]+)\.(.+)$/.exec(String(text || '').trim()); if (!m) return { ok: false, why: 'format' };
    let o; try { o = JSON.parse(decodeURIComponent(m[2])); } catch (e) { return { ok: false, why: 'format' }; }
    const form = o && Array.isArray(o.parts) && o.parts.every((p) => p && typeof p.stage === 'string') ? E.formOf(o.parts.map((p) => p.stage)) : null;
    if (!form) return { ok: false, why: 'format' }; o.form = form;
    const codeOk = E.code(sheetBody(o)) === m[1]; const parts = o.parts.map((p) => { const r = E.replay(p.stage, p.log); return { stage: p.stage, claimed: p.total, recomputed: r.ok ? r.score.total : null, sub: r.ok ? r.score.parts : null, caseId: r.caseId, used: r.used, err: r.err || null }; });
    const total = Math.round(parts.reduce((a, p) => a + (p.recomputed || 0), 0) / parts.length);
    const scoresOk = parts.every((p) => p.recomputed != null && p.recomputed === p.claimed) && total === o.total;
    return { ok: codeOk && scoresOk, codeOk, scoresOk, form, track: E.sheetKind(o.parts.map((p) => p.stage)).track, who: o.who, phase: o.phase, at: o.at, claimedTotal: o.total, total, parts, code: m[1] };
  };
  /* ── 前後測的統計。成對 t 檢定與 Wilcoxon 符號等級檢定(常態近似);只用驗證通過的成績單、分數一律用重算值 ── */
  const lgam = (x) => { const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; let y = x, tmp = x + 5.5; tmp -= (x + 0.5) * Math.log(tmp); let ser = 1.000000000190015; for (let j = 0; j < 6; j++) ser += c[j] / ++y; return -tmp + Math.log(2.5066282746310005 * ser / x); };
  const betacf = (a, b, x) => { const FP = 1e-30; const qab = a + b, qap = a + 1, qam = a - 1; let c = 1, d = 1 - qab * x / qap; if (Math.abs(d) < FP) d = FP; d = 1 / d; let h = d;
    for (let m = 1; m <= 300; m++) { const m2 = 2 * m; let aa = m * (b - m) * x / ((qam + m2) * (a + m2)); d = 1 + aa * d; if (Math.abs(d) < FP) d = FP; c = 1 + aa / c; if (Math.abs(c) < FP) c = FP; d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2)); d = 1 + aa * d; if (Math.abs(d) < FP) d = FP; c = 1 + aa / c; if (Math.abs(c) < FP) c = FP; d = 1 / d; const del = d * c; h *= del; if (Math.abs(del - 1) < 3e-13) break; }
    return h; };
  const ibeta = (a, b, x) => { if (x <= 0) return 0; if (x >= 1) return 1; const bt = Math.exp(lgam(a + b) - lgam(a) - lgam(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? bt * betacf(a, b, x) / a : 1 - bt * betacf(b, a, 1 - x) / b; };
  E.pT = (t, df) => ibeta(df / 2, 0.5, df / (df + t * t));   // 雙尾 p 值
  const tCrit = (df) => { let lo = 0, hi = 200; for (let i = 0; i < 90; i++) { const m = (lo + hi) / 2; if (E.pT(m, df) > 0.05) lo = m; else hi = m; } return (lo + hi) / 2; };
  const pZ = (z) => { const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x); return (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); };   // 雙尾
  const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;
  const sd = (xs) => { if (xs.length < 2) return null; const m = mean(xs); return Math.sqrt(xs.reduce((a, b) => a + (b - m) * (b - m), 0) / (xs.length - 1)); };
  E.pairedStats = function (pre, post) {
    const n = Math.min(pre.length, post.length); const r = { n }; if (!n) return r;
    const d = pre.map((v, i) => post[i] - v); r.meanPre = mean(pre); r.meanPost = mean(post); r.sdPre = sd(pre); r.sdPost = sd(post); r.meanDiff = mean(d); r.sdDiff = sd(d);
    if (n >= 2 && r.sdDiff > 0) { const se = r.sdDiff / Math.sqrt(n); r.df = n - 1; r.t = r.meanDiff / se; r.p = E.pT(r.t, r.df); const tc = tCrit(r.df); r.ci = [r.meanDiff - tc * se, r.meanDiff + tc * se]; r.dz = r.meanDiff / r.sdDiff; }
    const nz = d.filter((v) => v !== 0).map((v) => ({ v, a: Math.abs(v) })).sort((x, y) => x.a - y.a);
    if (nz.length) { let i = 0, tie = 0; while (i < nz.length) { let j = i; while (j + 1 < nz.length && nz[j + 1].a === nz[i].a) j++; const rk = (i + j) / 2 + 1; for (let k = i; k <= j; k++) nz[k].r = rk; const tn = j - i + 1; tie += tn * tn * tn - tn; i = j + 1; }
      const m = nz.length, wp = nz.filter((x) => x.v > 0).reduce((a, x) => a + x.r, 0), mu = m * (m + 1) / 4, va = m * (m + 1) * (2 * m + 1) / 24 - tie / 48;
      r.w = { n: m, wPlus: wp, wMinus: m * (m + 1) / 2 - wp }; if (va > 0) { r.w.z = (Math.abs(wp - mu) - 0.5) / Math.sqrt(va); if (r.w.z < 0) r.w.z = 0; r.w.p = pZ(r.w.z); } }
    return r;
  };
  /* 批次:貼上多張成績單(以空白或換行分隔),逐張驗證後依「編號+哪一組測驗」配對前後測並統計 */
  E.batch = function (text) {
    const toks = String(text || '').split(/\s+/).filter((x) => /^OCED1\./.test(x)); const rows = [];
    for (const tk of toks) { const v = E.verifySheet(tk); if (v.why === 'format') { rows.push({ ok: false, why: 'format', who: '', track: '', phase: '', form: '', at: '', total: null, items: [], code: '' }); continue; }
      rows.push({ ok: v.ok, why: v.ok ? '' : (v.codeOk ? 'score' : 'code'), who: String(v.who || '').trim(), track: v.track, phase: v.phase === 'post' ? 'post' : 'pre', form: v.form, at: v.at || '', total: v.total, items: v.parts.map((p) => p.recomputed), code: v.code }); }
    const best = {}; let dup = 0; for (const r of rows) { if (!r.ok || !r.who) continue; const k = r.who.toLowerCase() + '|' + r.track + '|' + r.phase; if (best[k]) { dup++; if (r.at >= best[k].at) best[k] = r; } else best[k] = r; }
    const tracks = {};
    for (const tr of ['gen', 'tox']) { const ids = {}; for (const k in best) { const r = best[k]; if (r.track !== tr) continue; (ids[r.who.toLowerCase()] = ids[r.who.toLowerCase()] || {})[r.phase] = r; }
      const pairs = Object.keys(ids).filter((id) => ids[id].pre && ids[id].post).map((id) => ids[id]); const lone = Object.keys(ids).filter((id) => !(ids[id].pre && ids[id].post)).map((id) => (ids[id].pre || ids[id].post).who + (ids[id].pre ? '(pre)' : '(post)'));
      if (!Object.keys(ids).length) continue; const all = Object.keys(ids).reduce((a, id) => a.concat([ids[id].pre, ids[id].post].filter(Boolean)), []);
      const forms = {}; for (const f of ['A', 'B']) { const xs = all.filter((r) => r.form === f).map((r) => r.total); forms[f] = { n: xs.length, mean: xs.length ? mean(xs) : null }; }
      const order = {}; for (const f of ['A', 'B']) { const xs = pairs.filter((p) => p.pre.form === f).map((p) => p.post.total - p.pre.total); order[f] = { n: xs.length, meanDiff: xs.length ? mean(xs) : null }; }
      tracks[tr] = { sheets: all.length, pairs: pairs.length, lone, forms, order, st: E.pairedStats(pairs.map((p) => p.pre.total), pairs.map((p) => p.post.total)) }; }
    const q = (v) => { const x = String(v == null ? '' : v); return /[",\n]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; };
    const csv = ['id,test,phase,form,datetime,total,item1,item2,item3,item4,item5,verified,check_code'].concat(rows.map((r) => [r.who, r.track, r.phase, r.form, r.at, r.total, r.items[0], r.items[1], r.items[2], r.items[3], r.items[4], r.ok ? 'yes' : 'no:' + r.why, r.code].map(q).join(','))).join('\r\n');
    return { n: rows.length, valid: rows.filter((r) => r.ok).length, noId: rows.filter((r) => r.ok && !r.who).length, dup, rows, tracks, csv };
  };

  /* ── 今日一床與連續天數。引擎不讀時鐘:「第幾天」(dayNum,當地日期換算的整數)由畫面傳進來 ── */
  const RK = ['clerk', 'pgy', 'r', 'vs', 'done'];
  /* 只出不高於玩家目前職級的題目(沒給職級就是全部) */
  E.commonStages = () => OC.stages.filter((s) => s.quick && s.set === 'common');   // 首頁「急診常見病例」選單
  E.quickPool = (rank) => OC.stages.filter((s) => s.quick && (rank == null || RK.indexOf(s.rank) <= RK.indexOf(rank)));
  /* ── 紙上演練:進診間之前,先依考生指引寫下打算(不計分);回顧時和實際處置對照 ──
     選項由病例自己的資料組出來:診斷用 dxOpts;處置用計分規則、重大錯誤、建議下一步與檢查結果裡出現過的醫囑,依醫囑目錄的順序排,看不出哪些是必要的。 */
  const pid = (id) => String(id).replace(/^(ord|seen):/, '');   // 規則裡的 ord:x、seen:x 都對應到醫囑 x
  const ruleIds = (w, out) => { if (!w) return out; arr(w.done || []).concat(arr(w.any || []), w.before || [], Object.keys(w.within || {})).forEach((id) => out.push(pid(id))); (w.or || []).forEach((x) => ruleIds(x, out)); return out; };
  /* 紙上的計畫有沒有涵蓋這條規則:done、before、within 要全部寫到,any 與 or 寫到其中一個就算;hx:x 對照紙上想問的事。n 是這條規則裡紙上寫得出來的項目數 */
  const planOf = (w, has, hasHx) => {
    let n = 0, ok = true; const one = (id) => { id = String(id); if (id.indexOf('hx:') === 0) { n++; return hasHx(id.slice(3)); } const k = pid(id); if (!OC.ORD[k]) return null; n++; return has(k); };
    arr(w.done || []).concat(w.before || [], Object.keys(w.within || {})).forEach((id) => { if (one(id) === false) ok = false; });
    if (w.any) { const r = arr(w.any).map(one).filter((x) => x !== null); if (r.length && !r.some(Boolean)) ok = false; }
    if (w.or) { const r = w.or.map((x) => planOf(x, has, hasHx)).filter((x) => x.n); n += r.length; if (r.length && !r.some((x) => x.ok)) ok = false; }
    return { n, ok };
  };
  const PAPER_COMMON = ['o2', 'intubate', 'fluids', 'pressor', 'charcoal', 'naloxone', 'flumazenil', 'benzo', 'bicarb', 'abx'];   // 每一題都會出現的常見選項,當作干擾項
  E.paperOn = (state) => { const sh = state.shift; if (!sh || sh.kind !== 'practice') return null; const st = E.stage(sh.stage); if (!st || !st.quick) return null; const enc = sh.beds[0]; return enc && !enc.paper && !enc.closed ? enc : null; };
  E.paperOpts = function (c) {
    const ids = []; (c.rules.tx || []).concat(c.rules.crit || []).forEach((r) => ruleIds(r.w, ids));
    const cat = Object.keys(OC.ORD); const ords = Array.from(new Set(ids.concat(c.nextOk || [], Object.keys(c.res || {}), PAPER_COMMON).filter((id) => OC.ORD[id]))).sort((x, y) => cat.indexOf(x) - cat.indexOf(y));
    return { dx: c.dxOpts || [], ords, hx: c.hx.map((q) => q.id) };
  };
  E.paperReview = function (state, enc, now) {
    const p = enc.paper; if (!p || p.skip) return null; const c = E.caseOf(state, enc), R = c.rules, ords = p.ords || [], hx = p.hx || [];
    const has = (id) => ords.includes(id), hasHx = (id) => hx.includes(id);
    const tx = (R.tx || []).filter((r) => r.st !== 'pending').map((r) => { const pl = planOf(r.w, has, hasHx); return { l: r.l, n: pl.n, planned: pl.ok, done: P(enc, r.w, now, enc.sub) }; }).filter((x) => x.n);
    /* 重大錯誤:只提醒「寫了就錯」的那種;帶 not 條件的(例如先保護呼吸道就可以給)紙上看不出時機,不提醒 */
    const crit = (R.crit || []).filter((r) => { if (r.w.not) return false; const pl = planOf(r.w, has, hasHx); return pl.n && pl.ok && !arr(r.w.notDone || []).some((id) => has(pid(id))); }).map((r) => ({ l: r.l, fix: r.fix }));
    const keys = c.hx.filter((q) => q.k).map((q) => ({ q: q.q, planned: hx.includes(q.id), asked: enc.hx[q.id] != null }));
    return { dx: p.dx || '', dxOk: !!p.dx && (R.dx.core.includes(p.dx) || (R.dx.syn || []).includes(p.dx)), core: R.dx.core[0], tx, crit, keys, nOrd: ords.length };
  };
  E.dailyStage = (dayNum, rank) => { const q = E.quickPool(rank); return q.length ? q[((dayNum % q.length) + q.length) % q.length].id : null; };
  E.streak = (state, dayNum) => { const d = state.days; return d && (d.last === dayNum || d.last === dayNum - 1) ? d.n : 0; };
  /* 完成一班後呼叫:更新連續天數;如果完成的是今天那一題,記下今天的分數。回傳新獲得的成就 */
  E.dayMark = function (state, dayNum, stageId, pass, score) {
    const d = (state.days = state.days || { last: null, n: 0, best: 0, dn: 0, daily: {} });
    if (d.last !== dayNum) { d.n = d.last === dayNum - 1 ? d.n + 1 : 1; d.last = dayNum; d.best = Math.max(d.best || 0, d.n); }
    if (stageId && stageId === E.dailyStage(dayNum, state.rank)) { const p = (d.daily || {})[dayNum]; if (pass && !(p && p.pass)) d.dn = (d.dn || 0) + 1; d.daily = {};   /* 通過才算完成一次 */ d.daily[dayNum] = { score: Math.max(score || 0, p ? p.score : 0), pass: !!(pass || (p && p.pass)) }; }
    return E.achCheck(state, null);
  };
  /* ── 成就:由做過的事算出來,不影響評分。每一項只會獲得一次 ── */
  E.ACH = [
    { id: 'first', ic: '🎉', n: ['第一次通關', 'First clear'], d: ['通過任何一關', 'Pass any stage'] },
    { id: 'ecg10', ic: '⚡', n: ['十分鐘心電圖', 'Ten-minute ECG'], d: ['有時效的胸痛病人,心電圖在時限內完成', 'Get the ECG done within the time limit for a time-critical chest-pain patient'] },
    { id: 'eye', ic: '🔍', n: ['好眼力', 'Sharp eye'], d: ['同一班判讀至少兩張影像或心電圖,全部正確', 'Read at least two images or ECGs in one shift, all correctly'] },
    { id: 'focus', ic: '🎯', n: ['問到重點', 'Focused history'], d: ['關鍵問診全部問到,多問的不超過兩題,而且這一床通過', 'Ask every key question with no more than two extra, and pass that bed'] },
    { id: 'safe3', ic: '🛡️', n: ['連三班零重大錯誤', 'Three safe shifts'], d: ['連續三班沒有任何重大安全錯誤', 'Three shifts in a row with no critical safety error'] },
    { id: 'floor', ic: '🧭', n: ['掌控全場', 'Running the floor'], d: ['三床以上的班,每一床都通過', 'Pass every bed on a shift with three or more beds'] },
    { id: 'handover', ic: '🤝', n: ['交班無縫', 'Seamless handover'], d: ['交班時該追的重點、升級條件與負責人都交代清楚', 'Hand over with the key follow-up, escalation criteria and owners all in place'] },
    { id: 'night', ic: '🌙', n: ['夜班完成', 'Night shift done'], d: ['通過一個夜班', 'Pass a night shift'] },
    { id: 'promo', ic: '🩺', n: ['升階', 'Promoted'], d: ['通過一次升階考核', 'Pass a promotion assessment'] },
    { id: 'top', ic: '🏅', n: ['主治醫師', 'Attending'], d: ['通過 VS 考核', 'Pass the VS assessment'] },
    { id: 'streak3', ic: '🔥', n: ['連三天', 'Three days running'], d: ['連續三天各完成至少一班', 'Finish at least one shift on three days in a row'] },
    { id: 'daily5', ic: '📅', n: ['每日一床 ×5', 'Five daily cases'], d: ['累計完成五次「今日一床」', 'Complete the case of the day five times in all'] },
    { id: 'tox', ic: '🧪', n: ['解毒有方', 'Antidote in hand'], d: ['毒物後測每一題都拿到 80 分以上', 'Score 80 or more on every case of the toxicology post-test'] },
    { id: 'combo5', ic: '💥', n: ['連對五張', 'Five in a row'], d: ['「判讀快手」限時模式連續答對五張', 'Read five in a row correctly in timed Speed Read'] },
    { id: 'album', ic: '🖼️', n: ['圖鑑收齊', 'Full album'], d: ['「判讀快手」的每一張圖都答對過', 'Read every Speed Read image correctly at least once'] },
    { id: 'sleuth', ic: '🕵️', n: ['一槍命中', 'First-guess streak'], d: ['「線索推理」一輪五位病人,每一位都第一次就判斷正確', 'Get all five patients right on the first guess in one Clue Hunt round'] },
    { id: 'gain', ic: '📈', n: ['有進步', 'Measurable gain'], d: ['後測總分高於前測', 'Score higher on the post-test than on the pre-test'] },
  ];
  E.achCheck = function (state, D) {
    const have = (state.ach = state.ach || {}); const got = []; const give = (id, ok) => { if (ok && !have[id]) { have[id] = 1; got.push(id); } };
    if (D) {
      const st = E.stage(D.stage); const graded = D.beds.filter((e) => e.result);
      give('first', D.pass);
      give('ecg10', graded.some((e) => { const r = (OC.cases[e.caseId].rules.tx || []).find((x) => x.w && x.w.within && x.w.within.ecg != null && x.st !== 'pending'); return r && P(e, r.w, e.sub.t, e.sub); }));
      const rd = D.beds.reduce((a, e) => a.concat(E.reads(e)), []); give('eye', rd.length >= 2 && rd.every((x) => x.ok));
      give('focus', graded.some((e) => { const f = E.focus(e); return e.result.pass && f.hxKeyAll > 0 && f.hxKey === f.hxKeyAll && f.hx <= f.hxKeyAll + 2; }));
      const h = state.history.slice(-3); give('safe3', h.length === 3 && h.every((x) => x.crit === false));
      give('floor', graded.length >= 3 && graded.every((e) => e.result.pass));
      give('handover', D.beds.some((e) => e.ho && e.ho.check.ok && e.ho.check.owned));
      give('night', D.pass && st.light === 'night');
      give('promo', !!D.promoted); give('top', D.promoted === 'done' || (D.pass && st.id === 'vs_exam' && !D.replay));
    }
    const T = state.tests || {}, X = state.toxTests || {}; give('gain', !!((T.pre && T.post && T.post.total > T.pre.total) || (X.pre && X.post && X.post.total > X.pre.total)));
    give('tox', !!(X.post && Array.isArray(X.post.parts) && X.post.parts.length >= 2 && X.post.parts.every((p) => p.total >= 80)));
    give('sleuth', !!(state.hunt || {}).perfect); const sp = state.speed || {}; give('combo5', (sp.combo || 0) >= 5); give('album', E.speedGot(state) >= E.speedPool().length);
    const dz = state.days || {}; give('streak3', (dz.n || 0) >= 3); give('daily5', (dz.dn || 0) >= 5);
    return got;
  };
  /* ── 判讀快手:拿病例裡已審過的判讀圖做限時搶答,不影響評分與升階 ──
     前後測病例用到的圖不出(免得考題先曝光);要跟前一張比較才看得懂的圖(e_hyperk2)也不出。 */
  E.SPEED = { N: 10, SEC: 20, ECG: 10, BOTH: 10, BASE: 100, FAST: 50, COMBO: 20, COMBO_MAX: 5, SKIP: ['e_hyperk2'] };
  /* 每張幾秒:心電圖要看 12 個導程,多 10 秒;對照模式的字多一倍,再多 10 秒 */
  E.speedSec = (kind, both) => E.SPEED.SEC + (kind === 'ecg' ? E.SPEED.ECG : 0) + (both ? E.SPEED.BOTH : 0);
  let spPool = null;
  E.speedPool = function () {
    if (spPool) return spPool; const all = {}, test = {}; const testCases = new Set(); OC.stages.forEach((st) => { if (st.test || st.kind === 'test') st.beds.forEach((b) => testCases.add(b.c)); });
    for (const c in OC.cases) JSON.stringify(OC.cases[c]).replace(/"v":"([a-z_0-9]+)"/g, (m, id) => { if (OC.VIS[id]) { all[id] = 1; if (testCases.has(c)) test[id] = 1; } return m; });
    Object.values(OC.VIS_DEFAULT || {}).forEach((id) => { if (OC.VIS[id]) all[id] = 1; });
    return (spPool = Object.keys(OC.VIS).filter((id) => all[id] && !test[id] && !E.SPEED.SKIP.includes(id)));
  };
  E.speedGot = (state) => { const g = (state.speed || {}).got || {}; return E.speedPool().filter((id) => g[id]).length; };
  /* 出題:上次答錯的先出(最多半輪),再來是還沒答對過的,最後才是熟的;順序打散 */
  E.speedRound = function (state, rnd) {
    rnd = rnd || Math.random; const sp = state.speed || {}, miss = sp.miss || {}, got = sp.got || {}; const mix = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const pool = mix(E.speedPool().slice()); const m = pool.filter((id) => miss[id]).slice(0, E.SPEED.N / 2); const rest = pool.filter((id) => !m.includes(id));
    return mix(m.concat(rest.filter((id) => !got[id]), rest.filter((id) => got[id])).slice(0, E.SPEED.N));
  };
  /* 今日同題:只由日期決定,每個人當天抽到一樣的十張、一樣的順序;一天一次 */
  const seeded = (n) => { let x = (Math.imul(n + 1, 48271) ^ 0x2f6e2b1) >>> 0; return () => { x = (x + 0x6d2b79f5) >>> 0; let r = Math.imul(x ^ (x >>> 15), 1 | x); r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r; return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; };
  E.speedDaily = (dayNum) => E.speedRound({}, seeded(dayNum));
  /* 一張的得分:答對 100,限時模式再加剩餘時間(最多 50)與連對加成(第二張起每張多 20,最多 100);答錯或逾時 0 */
  E.speedPts = (ok, timed, leftRatio, combo) => (!ok ? 0 : E.SPEED.BASE + (timed ? Math.round(E.SPEED.FAST * Math.max(0, Math.min(1, leftRatio))) + E.SPEED.COMBO * Math.min(Math.max(0, combo - 1), E.SPEED.COMBO_MAX) : 0));
  /* 一輪結束:記最佳分數(只記限時)、收集進度、下次要先出的錯題;第一次答對的圖每張 5 經驗值 */
  E.speedEnd = function (state, items, timed, score, combo) {
    const sp = (state.speed = state.speed || {}); sp.got = sp.got || {}; sp.miss = sp.miss || {}; let fresh = 0; const prev = sp.best || 0;
    for (const it of items) { if (it.ok) { if (!sp.got[it.id]) { sp.got[it.id] = 1; fresh++; } delete sp.miss[it.id]; } else sp.miss[it.id] = 1; }
    sp.n = (sp.n || 0) + 1; if (timed) { sp.best = Math.max(prev, score); sp.combo = Math.max(sp.combo || 0, combo); } state.xp += 5 * fresh;
    return { fresh, xp: 5 * fresh, prev, newBest: !!timed && score > prev, ach: E.achCheck(state, null) };
  };
  /* ── 線索推理:把接過的病人的關鍵線索一條一條翻開,猜診斷。不影響評分與升階 ──
     前後測病例不出;沒接過的病人不出(不先破梗)。猜錯扣的比多看一條線索多,鼓勵先蒐集再下判斷。 */
  E.HUNT = { N: 5, OPEN: 3, CLUE: 10, WRONG: 30, MIN: 10, LIVES: 3, MAX: 6 };
  const testCase = (id) => OC.stages.some((st) => (st.test || st.kind === 'test') && (st.beds || []).some((b) => b.c === id));
  /* 線索順序:問診 → 理學檢查 → 檢查結果,確診用的檢查放最後;同一類先出有說明的關鍵線索 */
  E.huntClues = function (id) {
    const c = OC.cases[id], R = c.rules.dx, conf = JSON.stringify(R.confirm || {}); const out = [];
    const rank = (x) => (x.k && x.imp ? 0 : x.k ? 1 : 2); const top = (a, n) => a.map((x, i) => [x, i]).sort((p, q) => rank(p[0]) - rank(q[0]) || p[1] - q[1]).slice(0, n).map((p) => p[0]);
    const hx = top(c.hx.filter((q) => q.k).map((q) => ({ g: 'hx', l: q.q, x: q.a, imp: q.imp, k: 1 })), 2);
    /* 同一項檢查有好幾次結果時,取有診斷價值的那一次(例如第二張心電圖才出現 ST 上升);只看第一次或「過一段時間」的,治療後才有的不取 */
    const best = (a) => { const b = a.filter((f, i) => !i || (f.w && Object.keys(f.w).join() === 't')); return b.find((f) => f.k && f.abn) || b.find((f) => f.k) || b.find((f) => f.abn) || {}; };
    const first = (o, g, name) => Object.keys(o || {}).map((k) => { const f = best(o[k]); return { g, re: o[k].indexOf(f) > 0, id: k, l: name(k), x: f.f || f.r, imp: f.imp, k: f.k, abn: f.abn }; }).filter((f) => f.l && Array.isArray(f.x) && (f.k || f.abn));
    const pe = top(first(c.pe, 'pe', (k) => (OC.PE[k] || {}).n), 2);
    const isC = (f) => (conf.includes('"' + f.id + '"') ? 1 : 0); const rs = first(c.res, 'or', (k) => (OC.ORD[k] || {}).n); const main = top(rs.filter(isC), 1); const res = top(rs.filter((f) => !main.includes(f)), 2 - main.length).concat(main);
    return out.concat(hx, pe, res).slice(0, E.HUNT.MAX);
  };
  /* 選項:病例自己的鑑別診斷,拿掉症狀類標籤與「也算對」的診斷,只留一個正確答案 */
  E.huntOpts = function (id, rnd) {
    const c = OC.cases[id], R = c.rules.dx, ans = R.core[0]; const no = R.core.slice(1).concat(R.syn || []); const a = [ans].concat((c.dxOpts || []).filter((d) => d !== ans && !no.includes(d) && !/^s_/.test(d) && OC.DX[d]));
    rnd = rnd || Math.random; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a;
  };
  E.huntPool = function (state) {
    const met = Object.assign({}, state.met); for (const k in state.best || {}) { const st = E.stage(k); if (st && st.kind !== 'test') (st.beds || []).forEach((b) => { met[b.c] = 1; }); }   /* 舊存檔沒有 met,用最佳成績補 */
    return Object.keys(met).filter((id) => OC.cases[id] && !testCase(id) && E.huntClues(id).length >= 3 && E.huntOpts(id).length >= 4);
  };
  E.huntRound = function (state, rnd) {
    rnd = rnd || Math.random; const got = (state.hunt || {}).got || {}; const mix = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    const p = mix(E.huntPool(state)); return p.filter((id) => !got[id]).concat(p.filter((id) => got[id])).slice(0, E.HUNT.N);
  };
  E.huntPts = (solved, clues, wrong) => (!solved ? 0 : Math.max(E.HUNT.MIN, 100 - E.HUNT.CLUE * Math.max(0, clues - 1) - E.HUNT.WRONG * wrong));
  /* 一輪結束。items = [{ id, solved, wrong }];got 只記第一次就猜對的,每位第一次 5 經驗值 */
  E.huntEnd = function (state, items, score) {
    const h = (state.hunt = state.hunt || {}); h.got = h.got || {}; let fresh = 0; const prev = h.best || 0; for (const it of items) if (it.solved && !it.wrong && !h.got[it.id]) { h.got[it.id] = 1; fresh++; }
    h.n = (h.n || 0) + 1; const full = items.length === E.HUNT.N; if (full) h.best = Math.max(prev, score); if (full && items.every((x) => x.solved && !x.wrong)) h.perfect = 1; state.xp += 5 * fresh;
    return { fresh, xp: 5 * fresh, newBest: full && score > prev, ach: E.achCheck(state, null) };
  };
  /* ── 等級與裝扮:經驗值換等級,只影響場景裡看到的樣子,不影響評分、升階(職級仍只看考核) ── */
  E.LV_MAX = 10; E.lvNeed = (lv) => 20 * (lv - 1) * (lv + 1);   /* 2 級 60、3 級 160 … 10 級 1980 */
  E.level = (xp) => { let l = 1; while (l < E.LV_MAX && (xp || 0) >= E.lvNeed(l + 1)) l++; return l; };
  E.LOOKS = [
    { id: 'star', slot: 'mk', lv: 2, ic: '⭐', n: ['星星標記', 'Star marker'] }, { id: 'cat', slot: 'bd', lv: 3, ic: '🐈', n: ['夜班貓', 'Night-shift cat'] },
    { id: 'coffee', slot: 'mk', lv: 4, ic: '☕', n: ['咖啡標記', 'Coffee marker'] }, { id: 'penguin', slot: 'bd', lv: 5, ic: '🐧', n: ['巡房企鵝', 'Ward-round penguin'] },
    { id: 'bulb', slot: 'mk', lv: 6, ic: '💡', n: ['靈光標記', 'Bright-idea marker'] }, { id: 'owl', slot: 'bd', lv: 7, ic: '🦉', n: ['值班貓頭鷹', 'On-call owl'] },
    { id: 'crown', slot: 'mk', lv: 8, ic: '👑', n: ['皇冠標記', 'Crown marker'] }, { id: 'robot', slot: 'bd', lv: 9, ic: '🤖', n: ['送藥機器人', 'Delivery robot'] }, { id: 'dragon', slot: 'bd', lv: 10, ic: '🐉', n: ['急診小龍', 'ED dragon'] },
  ];
  /* 目前穿戴的(還沒解鎖的不算) */
  E.lookOn = (state, slot) => { const id = (state.look || {})[slot]; return E.LOOKS.find((x) => x.id === id && x.slot === slot && x.lv <= E.level(state.xp)) || null; };
  /* 升級檢查:回傳這次新解鎖的東西;那一格還空著就直接戴上 */
  E.levelUp = function (state) {
    const now = E.level(state.xp), was = state.lvSeen || 1; if (now <= was) return null; state.lvSeen = now; const got = E.LOOKS.filter((x) => x.lv > was && x.lv <= now); const lk = (state.look = state.look || {});
    got.forEach((x) => { if (lk[x.slot] === undefined) lk[x.slot] = x.id; }); return { lv: now, got };
  };
  /* ── 每日任務:每天三項,病例、判讀、推理各一;推理還沒開放時改成第二項病例任務。完成一項 10 經驗值,三項全完成再 20 ── */
  E.QUESTS = [
    { id: 'c_pass', g: 'case', n: ['任選一班或一床,通過', 'Pass any shift or quick case'], ok: (e) => e.pass },
    { id: 'c_ask', g: 'case', n: ['把一位病人的關鍵問題全部問到', 'Ask one patient every key question'], ok: (e) => e.asked },
    { id: 'c_star', g: 'case', n: ['任何一班拿到兩顆星以上', 'Earn two or more stars on any shift'], ok: (e) => e.stars >= 2 },
    { id: 'c_today', g: 'case', n: ['通過「今日一床」', 'Pass the case of the day'], ok: (e) => e.pass && e.daily },
    { id: 's_six', g: 'speed', n: ['判讀快手一輪答對 6 張', 'Read 6 correctly in one Speed Read round'], ok: (e) => e.right >= 6 },
    { id: 's_combo', g: 'speed', n: ['判讀快手限時連對 3 張', 'Hit a streak of 3 in timed Speed Read'], ok: (e) => e.timed && e.combo >= 3 },
    { id: 's_round', g: 'speed', n: ['玩完一輪判讀快手', 'Finish one round of Speed Read'], ok: (e) => e.right != null },
    { id: 'h_two', g: 'hunt', n: ['線索推理一輪有兩位第一次就猜對', 'Get two patients right on the first guess in one Clue Hunt round'], ok: (e) => e.first >= 2 },
    { id: 'h_four', g: 'hunt', n: ['線索推理一輪答對 4 位', 'Solve 4 patients in one Clue Hunt round'], ok: (e) => e.solved >= 4 },
  ];
  E.QUEST_XP = 10; E.QUEST_ALL = 20;
  E.quests = function (state, dayNum) {
    const q = state.quest; const known = (id) => E.QUESTS.some((x) => x.id === id); if (q && q.dn === dayNum && Array.isArray(q.ids) && q.ids.length === 3 && q.ids.every(known) && q.done && typeof q.done === 'object') return q;
    const rnd = seeded(dayNum * 7 + 3); const pick = (g, not) => { const a = E.QUESTS.filter((x) => x.g === g && x.id !== not); return a[Math.floor(rnd() * a.length)].id; };
    const c = pick('case'), s = pick('speed'), h = E.huntPool(state).length >= E.HUNT.OPEN + 1 ? pick('hunt') : pick('case', c);
    return (state.quest = { dn: dayNum, ids: [c, s, h], done: {} });
  };
  /* 玩完一局後呼叫。ev.k 是 case / speed / hunt;回傳這次完成的任務與得到的經驗值 */
  E.questHit = function (state, dayNum, ev) {
    const q = E.quests(state, dayNum); const got = q.ids.map((id) => E.QUESTS.find((x) => x.id === id)).filter((x) => x.g === ev.k && !q.done[x.id] && x.ok(ev)); if (!got.length) return { got: [], xp: 0, all: false };
    got.forEach((x) => { q.done[x.id] = 1; }); const all = q.ids.every((id) => q.done[id]); const xp = got.length * E.QUEST_XP + (all ? E.QUEST_ALL : 0); state.xp += xp; return { got, xp, all };
  };
  E.save = (state) => JSON.stringify(state);
  E.load = (s) => { try { const o = JSON.parse(s); return o && o.v === 1 ? o : null; } catch (e) { return null; } };
})();
