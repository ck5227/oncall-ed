/* On Call: ED — 2.5D 等角急診場景。
   背景:assets/bg_day.webp(Gemini 產生)與 bg_night.webp(由白班圖後製);.jpg 是 tools/make-scenes.py 的原始輸出,網頁不載入。
   角色:assets/cast/*.webp(Gemini 產生,tools/make-cast.py 去背切格);表情圖依病況即時切換。缺圖時退回程式繪製的向量小人。聲音關閉時所有資訊仍由畫面傳達。 */
(function () {
  const OC = window.OC, E = OC.Engine;
  const TT = { 1: '#d64545', 2: '#e8862e', 3: '#c9a012', 4: '#3f9d5b', 5: '#3d7fc4' };
  const OL = '#4a3b36';
  const step = (p, n, dx, dy) => [p[0] + (dx || 187) * (n - 1), p[1] + (dy || 40) * (n - 1)];
  const PILLOW = (n) => step([552, 238], n), FOOT = (n) => step([475, 345], n), MON = (n) => step([530, 158], n, 183, 40);
  const SEATS = [[207, 512], [266, 528], [326, 545]];
  const SPOT = { station: [486, 556], phone: [900, 536] };
  let prevPos = null, prevCam = null;

  /* ── Q 版頭 ── */
  function head(o) {
    const skin = o.skin || '#fbd9bd', hair = o.hair || '#3b2a22', e = o.expr || 'ok';
    let back = '', top = '', eyes, mouth, extra = '';
    if (o.style === 'long') back = `<path d="M-20,-4 q-3,26 4,30 h32 q7,-4 4,-30z" fill="${hair}" stroke="${OL}" stroke-width="1.2"/>`;
    if (o.style === 'bun') back = `<circle cx="0" cy="-22" r="8" fill="${hair}" stroke="${OL}" stroke-width="1.2"/>`;
    if (o.style === 'pony') back = `<path d="M16,-8 q14,4 9,22 q-8,-4 -11,-12z" fill="${hair}" stroke="${OL}" stroke-width="1.2"/>`;
    top = o.style === 'bald' ? `<path d="M-19,-3 q2,-9 7,-12 q-3,7 -2,12z M19,-3 q-2,-9 -7,-12 q3,7 2,12z" fill="${hair}"/>`
      : `<path d="M-19.5,0 q-2,-21 19.5,-21 q21.5,0 19.5,21 q-5,-11 -12,-13 q-4,5 -15,5 q-8,0 -12,8z" fill="${hair}" stroke="${OL}" stroke-width="1.2" stroke-linejoin="round"/>`;
    const eye = (x) => `<ellipse cx="${x}" cy="4" rx="3.3" ry="4.4" fill="#2b2020"/><circle cx="${x + 1.1}" cy="2.4" r="1.3" fill="#fff"/>`;
    if (e === 'happy') eyes = `<path d="M-11,5 q3.5,-5 7,0 M4,5 q3.5,-5 7,0" stroke="#2b2020" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    else if (e === 'pain') eyes = `<path d="M-11,1 l6,3.4 l-6,3.4 M11,1 l-6,3.4 l6,3.4" stroke="#2b2020" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    else if (e === 'out') eyes = `<path d="M-11,5 h7 M4,5 h7" stroke="#2b2020" stroke-width="1.9" stroke-linecap="round"/>`;
    else if (e === 'dizzy') eyes = `<path d="M-10.5,1.5 l5.5,5.5 m0,-5.5 l-5.5,5.5 M5,1.5 l5.5,5.5 m0,-5.5 l-5.5,5.5" stroke="#2b2020" stroke-width="1.7" stroke-linecap="round"/>`;
    else eyes = eye(-7.5) + eye(7.5) + (e === 'worry' ? `<path d="M-12,-3 l7,-2 M12,-3 l-7,-2" stroke="${OL}" stroke-width="1.4" stroke-linecap="round"/>` : '');
    mouth = { ok: '<path d="M-3,11 q3,3 6,0" stroke="#7a3b34" stroke-width="1.5" fill="none" stroke-linecap="round"/>', happy: '<path d="M-4,10 q4,6 8,0z" fill="#c0504d" stroke="#7a3b34" stroke-width="1"/>', worry: '<path d="M-3,13 q3,-3 6,0" stroke="#7a3b34" stroke-width="1.5" fill="none" stroke-linecap="round"/>', pain: '<path d="M-5,12 q2.5,-3 5,0 t5,0" stroke="#7a3b34" stroke-width="1.5" fill="none" stroke-linecap="round"/>', out: '<ellipse cx="0" cy="12" rx="2" ry="2.4" fill="#7a3b34"/>', dizzy: '<path d="M-4,12 q2,-2 4,0 t4,0" stroke="#7a3b34" stroke-width="1.4" fill="none"/>' }[e];
    if (e === 'pain' || e === 'worry') extra += `<path class="drop" d="M18,-8 q4,7 0,9 q-4,-2 0,-9z" fill="#7fc8f8" stroke="#3d8fc4" stroke-width=".8"/>`;
    if (o.old) extra += `<path d="M-15,9 l3,1 M15,9 l-3,1" stroke="#c99b7c" stroke-width="1" stroke-linecap="round"/>`;
    if (o.glasses) extra += `<g fill="none" stroke="${OL}" stroke-width="1.2"><circle cx="-7.5" cy="4" r="5.4"/><circle cx="7.5" cy="4" r="5.4"/><path d="M-2,4 h4"/></g>`;
    if (o.cap === 'nurse') extra += `<path d="M-13,-17 q13,-9 26,0 l-2,-7 q-11,-6 -22,0z" fill="#fff" stroke="${OL}" stroke-width="1.1"/><path d="M-2,-22 h4 M0,-24 v4" stroke="#e8567c" stroke-width="1.6"/>`;
    if (o.cap === 'emt') extra += `<path d="M-20,-4 q0,-20 20,-20 q20,0 20,20 q-20,-7 -40,0z" fill="#fff" stroke="${OL}" stroke-width="1.2"/><path d="M-19,-7 q19,-7 38,0" stroke="#e23b3b" stroke-width="3" fill="none"/>`;
    const blue = o.cyan ? '<circle r="19" fill="#7aa7d8" opacity=".28"/>' : '';
    return `${back}<circle cx="-19" cy="4" r="3.4" fill="${skin}" stroke="${OL}" stroke-width="1"/><circle cx="19" cy="4" r="3.4" fill="${skin}" stroke="${OL}" stroke-width="1"/>
      <circle r="19" fill="${skin}" stroke="${OL}" stroke-width="1.4"/>${blue}${top}
      <circle cx="-12" cy="10" r="3.4" fill="#ff9e9e" opacity=".55"/><circle cx="12" cy="10" r="3.4" fill="#ff9e9e" opacity=".55"/>${eyes}${mouth}${extra}`;
  }
  /* ── Q 版全身(原點在腳底) ── */
  const ROLE = {
    doctor: { coat: '#ffffff', pants: '#2f8f89', d: `<path d="M-5,-36 l5,9 l5,-9z" fill="#3fb0a8"/><path d="M0,-27 v15" stroke="#c9d3d6" stroke-width="1"/><path d="M-7,-34 q-4,12 3,16 M7,-34 q4,10 -1,14" stroke="#3a4a52" stroke-width="1.6" fill="none"/><circle cx="6" cy="-19" r="2.2" fill="#9aa7ad" stroke="#3a4a52"/>` },
    trainee: { coat: '#ffffff', pants: '#5b6fb5', d: `<path d="M-5,-36 l5,9 l5,-9z" fill="#7986cb"/><rect x="6" y="-28" width="11" height="14" rx="1.5" fill="#f4d58d" stroke="${OL}" stroke-width="1"/>` },
    nurse: { coat: '#f9b4c8', pants: '#f9b4c8', d: `<path d="M-8,-32 h16 l2,18 q-10,3 -20,0z" fill="#fff" opacity=".9"/>` },
    emt: { coat: '#f0672e', pants: '#34424d', d: `<path d="M-13,-24 q13,4 26,0 M-13,-18 q13,4 26,0" stroke="#f4e04d" stroke-width="2.6" fill="none"/>` },
    porter: { coat: '#5bbf9f', pants: '#5bbf9f', d: '' },
    fam: { coat: '#e0a26b', pants: '#5a6b8c', d: '' },
    waiting: { coat: '#9fc5e8', pants: '#6d7f8c', d: '' }
  };
  /* Gemini 產圖的角色(assets/cast);沒有圖檔資料時退回向量小人 */
  const SPR = { doctor: 'doctor', trainee: 'student', nurse: 'nurse', emt: 'emt', porter: 'porter' };
  const bust = (key, ex, h) => { const k = key + '_' + ex, d = OC.CAST[k]; const w = h * d[0] / d[1]; return { href: 'assets/cast/' + k + '.webp', w, h }; };
  function sprite(x, y, o) {
    const sc = o.s || 1; let img;
    if (o.role === 'waiting') { const b = bust(o.pk, o.expr || 'ok', 56 * sc); img = `<ellipse cx="0" cy="-2" rx="${17 * sc}" ry="${5 * sc}" fill="#000" opacity=".14"/><image href="${b.href}" x="${-b.w / 2}" y="${-b.h - 20 * sc}" width="${b.w}" height="${b.h}"/>`; }
    else { const k = SPR[o.role] || o.spr || 'fam_f', d = OC.CAST[k], h = 80 * sc, w = h * d[0] / d[1]; img = `<ellipse cx="0" cy="-1" rx="${17 * sc}" ry="${5.5 * sc}" fill="#000" opacity=".2"/><image href="assets/cast/${k}.webp" x="${-w / 2}" y="${-h}" width="${w}" height="${h}"/>`; }
    return `<g transform="translate(${x},${y})"><g class="${o.cls || ''}">${img}</g></g>`;
  }
  function chibi(x, y, o) {
    if (OC.CAST) return sprite(x, y, o);
    const r = ROLE[o.role] || ROLE.fam; const coat = o.coat || r.coat; const skin = o.skin || '#fbd9bd';
    return `<g transform="translate(${x},${y})"><g class="${o.cls || ''}"><g transform="scale(${o.s || 1})">
      <ellipse cx="0" cy="1" rx="17" ry="5.5" fill="#000" opacity=".16"/>
      <rect x="-9" y="-13" width="7.5" height="13" rx="3" fill="${r.pants}" stroke="${OL}" stroke-width="1.1"/><rect x="1.5" y="-13" width="7.5" height="13" rx="3" fill="${r.pants}" stroke="${OL}" stroke-width="1.1"/>
      <ellipse cx="-5.5" cy="0" rx="5.2" ry="2.8" fill="#3a3030"/><ellipse cx="5.5" cy="0" rx="5.2" ry="2.8" fill="#3a3030"/>
      <path d="M-13,-35 q13,-6 26,0 l3,23 q-16,6 -32,0z" fill="${coat}" stroke="${OL}" stroke-width="1.3" stroke-linejoin="round"/>${r.d}
      <ellipse cx="-15.5" cy="-25" rx="4.2" ry="8" fill="${coat}" stroke="${OL}" stroke-width="1.1" transform="rotate(12 -15.5 -25)"/><ellipse cx="15.5" cy="-25" rx="4.2" ry="8" fill="${coat}" stroke="${OL}" stroke-width="1.1" transform="rotate(-12 15.5 -25)"/>
      <circle cx="-17" cy="-16.5" r="3.4" fill="${skin}" stroke="${OL}" stroke-width="1"/><circle cx="17" cy="-16.5" r="3.4" fill="${skin}" stroke="${OL}" stroke-width="1"/>
      <g transform="translate(0,-53)">${head(o)}</g></g></g></g>`;
  }
  OC.chibi = chibi; OC.chibiHead = head;

  /* 病人的外觀與表情 */
  OC.lookOf = function (c) {
    const old = c.age >= 60; const f = c.sex === 'F';
    return { pk: (f ? 'f' : 'm') + (old ? '_old' : '_adult'), old, hair: old ? '#cfcfd4' : f ? '#5a3a2a' : '#2f2622', style: f ? (old ? 'bun' : 'long') : old && c.age >= 70 ? 'bald' : 'short', glasses: old && !f };
  };
  OC.exprOf = function (state, enc) {
    if (enc.left) return 'ok';
    const v = E.vitalsAt(state, enc, state.shift ? state.shift.clock : (enc.sub && enc.sub.t) || enc.arr);
    if (v.gcs <= 8) return 'out'; if (v.gcs < 13) return 'dizzy'; if (v.pain >= 7 || v.sbp < 90 || v.spo2 < 90) return 'pain'; if (v.pain >= 4 || v.hr > 110) return 'worry';
    return enc.closed ? 'happy' : 'ok';
  };
  const cut = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
  const X = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* 棉被:胸口寬、腳邊窄的被身,身體的隆起與皺摺,被頭往回摺一小段,落在床上的影子 */
  function quiltSvg(cx, cy) {
    const B = 'M-54,-17 q28,-11 58,-11 q20,0 34,3 q8,2 9,9 q3,16 0,32 q-1,7 -9,9 q-14,3 -34,3 q-30,0 -58,-11 q-6,-3 -7,-8 q-2,-9 0,-18 q1,-5 7,-8z';
    return `<g transform="translate(${cx},${cy}) rotate(-39)">
      <path d="${B}" fill="#0b1a20" opacity=".17" transform="translate(4,7)"/>
      <path d="${B}" fill="url(#quiltG)" stroke="#4a968d" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M-58,6 q40,16 96,10 q8,-1 9,-8 v6 q-1,7 -9,9 q-14,3 -34,3 q-30,0 -58,-11 q-5,-3 -4,-9z" fill="#3f857d" opacity=".2"/>
      <path d="M-44,-13 q30,-9 62,-7 q-30,3 -62,13z" fill="#fff" opacity=".3"/>
      <ellipse cx="-4" cy="-1" rx="34" ry="8" fill="#fff" opacity=".16"/>
      <g fill="none" stroke-linecap="round"><path d="M-30,-22 q9,14 2,40" stroke="#3f857d" stroke-width="2" opacity=".2"/><path d="M-27,-22 q9,14 2,40" stroke="#fff" stroke-width="1.2" opacity=".35"/>
        <path d="M-4,-27 q10,18 1,52" stroke="#3f857d" stroke-width="2" opacity=".18"/><path d="M-1,-27 q10,18 1,52" stroke="#fff" stroke-width="1.2" opacity=".3"/>
        <path d="M-50,2 q8,-5 16,0" stroke="#3f857d" stroke-width="1.6" opacity=".2"/></g>
      <path d="M30,-25.5 q9,1 12,4 q6,4 6,21.5 q0,17 -6,21.5 q-3,3 -12,4 q7,-12 6,-25.5 q1,-13 -6,-25.5z" fill="#e4f6f3" stroke="#4a968d" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M30,-25.5 q7,12 6,25.5 q1,13 -6,25.5" stroke="#3f857d" stroke-width="2.6" opacity=".2" fill="none"/>
    </g>`;
  }
  function bubble(x, y, txt) {
    const w = Math.min(300, Math.max(70, [...txt].reduce((a, ch) => a + (ch.charCodeAt(0) > 255 ? 17 : 9.2), 0) + 26));
    return `<g class="pop" transform="translate(${x},${y})"><path d="M${-w / 2},-38 h${w} a10,10 0 0 1 10,10 v16 a10,10 0 0 1 -10,10 h${-w / 2 + 14} l-10,13 l-2,-13 h${-w / 2 + 2} a10,10 0 0 1 -10,-10 v-16 a10,10 0 0 1 10,-10z" fill="#fff" stroke="${OL}" stroke-width="1.6"/><text x="0" y="-13" text-anchor="middle" font-size="16" font-weight="600" fill="#2b2020">${X(txt)}</text></g>`;
  }
  const badge = (x, y, col, txt, cls) => `<g class="${cls || ''}"><circle cx="${x}" cy="${y}" r="15" fill="${col}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">${txt}</text></g>`;

  function bedLayer(state, n, enc, sel) {
    const P = PILLOW(n), F = FOOT(n), M = MON(n), o = (p) => step(p, n);
    const hot = [o([500, 140]), o([648, 198]), o([548, 392]), o([404, 334])].map((p) => p.join(',')).join(' ');
    const occ = enc && enc.status === 'bed' && !enc.left; const now = state.shift.clock;
    let s = '';
    if (occ) {
      const c = OC.cases[enc.caseId], look = OC.lookOf(c), ex = OC.exprOf(state, enc); const v = E.vitalsAt(state, enc, now);
      const pend = E.pending(state, enc, now); const res = pend.filter((p) => p.kind === 'result' || (p.kind === 'consult' && p.st === 3)).length; const run = pend.filter((p) => p.kind === 'order').length;
      // 被子下的身體與枕上的頭
      const quilt = quiltSvg(P[0] - 44, P[1] + 38);
      if (OC.CAST) { const b = bust(look.pk, ex, 96); s += `<g class="${ex === 'pain' ? 'shiver' : ex === 'out' || ex === 'dizzy' ? '' : 'breathe'}"><g transform="translate(${P[0] + 14},${P[1] - 32}) rotate(18)"><image href="${b.href}" x="${-b.w / 2}" y="-38" width="${b.w}" height="${b.h}"/></g>${quilt}</g>`; }
      else s += `<g class="${ex === 'pain' ? 'shiver' : ex === 'out' || ex === 'dizzy' ? '' : 'breathe'}">${quilt}
        <g transform="translate(${P[0] - 4},${P[1] - 6}) rotate(8) scale(1.5)">${head(Object.assign({ expr: ex, cyan: v.spo2 < 90 }, look))}</g></g>`;
      if (ex === 'out' || ex === 'dizzy') s += `<g class="zz" fill="#5b6fb5" font-weight="800"><text x="${P[0] + 24}" y="${P[1] - 30}" font-size="20">${ex === 'out' ? 'z' : '?'}</text><text x="${P[0] + 38}" y="${P[1] - 46}" font-size="15">${ex === 'out' ? 'z' : '?'}</text></g>`;
      if (ex === 'pain' && !OC.CAST) s += `<path class="pulse" d="M${P[0] + 22},${P[1] - 34} l5,7 l8,-3 l-3,8 l7,5 l-8,3 l1,8 l-7,-4 l-6,6 l-2,-8 l-8,-2 l6,-6z" fill="#ff5a4d" stroke="#fff" stroke-width="1.5"/>`;
      // 監測器畫面
      if (enc.monitor) s += `<rect x="${M[0] - 14}" y="${M[1] - 12}" width="30" height="22" rx="2" fill="${enc.alarm ? '#e23b3b' : '#123b2a'}" class="${enc.alarm ? 'blink' : ''}"/><path class="ecgline" d="M${M[0] - 12},${M[1] + 1} h7 l2.5,-8 l4,14 l2.5,-6 h10" stroke="${enc.alarm ? '#fff' : '#58f29a'}" stroke-width="1.8" fill="none"/>`;
      // 檢傷標籤
      s += `<g transform="translate(${M[0] - 62},${M[1] - 26})"><rect width="46" height="26" rx="7" fill="${TT[enc.ttas]}" stroke="#fff" stroke-width="2.5"/><text x="23" y="19" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">T${enc.ttas}</text></g>`;
      if (state.shift.light === 'day' && c.arrive === 'walk' && !enc.closed) s += chibi(F[0] - 66, F[1] + 16, { role: 'fam', spr: c.famSpr || ['fam_f', 'fam_y', 'fam_m', 'fam_f'][n - 1], s: 1.25, hair: '#6b4a34', style: 'pony', expr: ex === 'pain' || ex === 'out' ? 'worry' : 'ok', coat: ['#e0a26b', '#b8a1d9', '#8fc28a', '#e08a8a'][n - 1], cls: 'bob' });
      if (c.arrive === '119' && now - enc.arr < 12) s += chibi(F[0] - 96, F[1] + 58, { role: 'emt', cap: 'emt', s: 1.25, style: 'short', cls: 'bob' });
      if (c.trainee && !enc.closed) s += chibi(F[0] - 66, F[1] + 22, { role: 'trainee', s: 1.25, hair: '#3b2a22', style: 'short', expr: 'worry', cls: 'bob' });
      // 有人正在這一床做事:護理師到床邊,頭上標示正在做的工作
      const doing = enc.orders.find((o) => (o.st === 1 || o.st === 2) && OC.ORD[o.id].k !== 'img'); const dg = state.shift.deleg && state.shift.deleg.bed === n && state.shift.deleg.what === 'vit';
      if ((doing || dg) && !enc.closed) {
        const K = { lab: ['抽血中', 'Drawing blood'], tx: ['給藥中', 'Giving meds'], ecg: ['做心電圖', 'ECG'], bed: ['床邊檢查', 'Bedside test'], mon: ['接監測器', 'Monitor on'] };
        const lab = dg ? [OC.MATE.n[0] + ':量生命徵象', OC.MATE.n[1] + ': taking vitals'] : K[OC.ORD[doing.id].k]; const tx2 = state.lang === 'en' ? lab[1] : lab[0];
        const w2 = [...tx2].reduce((a, ch) => a + (ch.charCodeAt(0) > 255 ? 15 : 8.4), 0) + 22; const nx = P[0] + 78, ny = P[1] + 62;
        s += chibi(nx, ny, { role: 'nurse', cap: 'nurse', s: 1.2, hair: '#3a2f2a', style: 'bun', cls: 'hop' })
          + `<g transform="translate(${nx},${ny + 20})"><rect x="${-w2 / 2}" y="-13" width="${w2}" height="26" rx="13" fill="${dg ? '#0e6f76' : '#fff'}" stroke="${OL}" stroke-width="1.4"/><text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="${dg ? '#fff' : '#2b2020'}">${X(tx2)}</text></g>`;
      }
      let bx = M[0] + 46; const by = M[1] - 14; const add = (col, t, cls) => { s += badge(bx, by, col, t, cls); bx += 34; };
      if (!enc.closed) { if (enc.alarm) add('#e23b3b', '!', 'pulse'); if (res) add('#2c7be5', res, 'pulse'); if (run) add('#7b8794', '…'); }
      else add(enc.left ? '#7b8794' : '#5b6fb5', enc.left ? '✓' : '⏳');
      const ev = (c.events || []).find((e) => enc.ev[e.id] != null && now - enc.ev[e.id] <= 6);
      const said = OC.saidNow(enc, c, now);   // 剛問完:病人的回答直接出現在床邊
      if (said && !ev && !enc.closed) s += bubble(P[0] - 10, P[1] - 58, cut(state.lang === 'en' ? said.a[1] : said.a[0], state.lang === 'en' ? 34 : 17));
      if (ev && !enc.closed) s += bubble(P[0] - 10, P[1] - 58, cut(state.lang === 'en' ? ev.say[1] : ev.say[0], state.lang === 'en' ? 30 : 15));
    }
    return `<g class="hot bed ${sel ? 'sel' : ''}" data-a="sel" data-sel="bed:${n}" role="button" tabindex="0" aria-label="Bed ${n}">
      <polygon class="ring" points="${hot}"/>${s}
      <g transform="translate(${M[0] - 82},${M[1] - 13})"><circle r="15" fill="#fff" stroke="${OL}" stroke-width="2"/><text y="6" text-anchor="middle" font-size="17" font-weight="800" fill="#2b3a42">${n}</text></g></g>`;
  }

  /* 最近 2 分鐘內病人本人回答的最後一題 */
  OC.saidNow = function (enc, c, now) { let b = null; for (const q of c.hx) if (q.s === 'pt' && enc.hx[q.id] != null && now - enc.hx[q.id] <= 2 && (!b || enc.hx[q.id] >= enc.hx[b.id])) b = q; return b; };
  OC.sceneSig = function (state) {
    const sh = state.shift; if (!sh) return ''; const now = sh.clock;
    return [state.lang, sh.light, state.ui.sel, !!state.ui.wide, sh.deleg ? sh.deleg.bed + sh.deleg.what : 0, E.tasks(state).length,
      sh.beds.map((e) => [e.bed, e.status, e.ttas, e.monitor, e.alarm, e.closed, e.handed, e.left, e.status === 'bed' ? OC.exprOf(state, e) : '', e.status === 'bed' ? ((OC.saidNow(e, OC.cases[e.caseId], now) || {}).id || '') : '', E.pending(state, e, now).map((p) => p.key + p.st).join(), Object.values(e.ev).some((t) => now - t <= 6), now - e.arr < 12, e.consults.filter((q) => q.ri != null && !q.seen).length].join('/')).join('|'),
      sh.beds.some((e) => e.orders.some((o) => OC.ORD[o.id].k === 'img' && (o.st === 1 || o.st === 2) && now < o.tDo + 6))].join('#');
  };

  OC.scene = function (state, t) {
    const sh = state.shift, night = sh.light === 'night', sel = state.ui.sel || 'station';
    const beds = {}; sh.beds.forEach((e) => (beds[e.bed] = e));
    const waiting = sh.beds.filter((e) => e.status === 'waiting');
    const tasks = E.tasks(state).length;
    const unread = sh.beds.reduce((n, e) => n + (e.closed ? 0 : e.consults.filter((q) => q.ri != null && !q.seen).length), 0);
    const imaging = sh.beds.some((e) => e.orders.some((o) => OC.ORD[o.id].k === 'img' && (o.st === 1 || o.st === 2) && sh.clock < o.tDo + 6));
    const amb = sh.beds.some((e) => OC.cases[e.caseId].arrive === '119' && e.status !== 'incoming' && sh.clock - e.arr < 12);
    // 玩家醫師:走到選取的位置
    let pos = SPOT.station; if (sel === 'phone') pos = SPOT.phone; else if (sel.startsWith('bed:')) { const F = FOOT(+sel.split(':')[1]); pos = [F[0] + 34, F[1] + 54]; }
    let cx = 688, cy = 384, z = 1;
    if (!state.ui.wide) { if (sel.startsWith('bed:')) { const n = +sel.split(':')[1], P = PILLOW(n), F = FOOT(n); cx = (P[0] + F[0]) / 2 - 10; cy = (P[1] + F[1]) / 2 + 20; z = 2.05; } else if (sel === 'phone') { cx = 760; cy = 500; z = 1.7; } else { cx = 610; cy = 500; z = 1.4; } }
    const tx = Math.min(0, Math.max(1376 - 1376 * z, 688 - cx * z)), ty = Math.min(0, Math.max(768 - 768 * z, 384 - cy * z));
    const camT = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${z})`; const camF = prevCam || camT; prevCam = camT;
    const CAM = `<g class="cam" style="--cf:${camF};--ct:${camT}">`;
    const from = prevPos || pos; prevPos = pos; const dist = Math.hypot(pos[0] - from[0], pos[1] - from[1]);
    const plain = sh.kind === 'test', mk = plain ? null : E.lookOn(state, 'mk'), bd = plain ? null : E.lookOn(state, 'bd');   /* 前後測不顯示裝扮,大家看到的畫面一樣 */
    const bz = bd && OC.CAST && OC.CAST['buddy_' + bd.id], bw = bz ? (56 * bz[0]) / bz[1] : 0; const bdImg = !bd ? '' : bz ? `<image href="assets/cast/buddy_${bd.id}.webp" x="${-bw / 2}" y="-56" width="${bw}" height="56"/>` : `<text x="0" y="-4" text-anchor="middle" font-size="32">${bd.ic}</text>`;   /* 缺圖時退回表情符號 */
    const me = `<g class="me" style="--fx:${from[0]}px;--fy:${from[1]}px;--tx:${pos[0]}px;--ty:${pos[1]}px;animation-duration:${Math.max(0.01, dist / 520).toFixed(2)}s">${chibi(0, 0, { role: 'doctor', s: 1.5, hair: '#3b2a22', style: 'short', expr: 'ok', cls: dist > 2 ? 'hop' : 'bob' })}${mk ? `<text x="0" y="-128" text-anchor="middle" font-size="26" class="bob">${mk.ic}</text>` : `<path d="M0,-128 l-10,-16 h20z" fill="#ffd166" stroke="${OL}" stroke-width="1.5" class="bob"/>`}${bd ? `<g transform="translate(-52,2)" class="buddy" aria-hidden="true"><ellipse cx="0" cy="-1" rx="18" ry="5" fill="#000" opacity=".2"/><g class="${dist > 2 ? 'hop' : 'bob'}">${bdImg}</g></g>` : ''}</g>`;
    const rain = night ? `<g clip-path="url(#outsideClip)"><g class="rain">${Array.from({ length: 70 }, (_, i) => { const x = (i * 197) % 1500 - 60, y = (i * 131) % 820 - 40; return `<line x1="${x}" y1="${y}" x2="${x - 8}" y2="${y + 24}" stroke="#a8c7ee" stroke-width="1.6" opacity=".55"/>`; }).join('')}</g></g>` : '';
    const clouds = night ? '' : `<g class="cloud" opacity=".8"><ellipse cx="1180" cy="70" rx="46" ry="14" fill="#fff5e6"/><ellipse cx="1210" cy="60" rx="30" ry="12" fill="#fff5e6"/></g><g class="cloud slow" opacity=".7"><ellipse cx="160" cy="90" rx="52" ry="15" fill="#fff5e6"/><ellipse cx="128" cy="80" rx="28" ry="11" fill="#fff5e6"/></g>
      <polygon points="560,130 1030,220 900,420 420,330" fill="#fff3c4" opacity=".13" pointer-events="none"/>`;
    const ambulance = amb ? `<g transform="translate(18,452)" class="arrive"><path d="M0,0 h70 l22,18 v30 h-92z" fill="#fff" stroke="${OL}" stroke-width="2"/><rect x="50" y="6" width="26" height="14" fill="#9be7ff" stroke="${OL}"/><path d="M0,26 h92" stroke="#e23b3b" stroke-width="7"/><path d="M22,6 h12 M28,0 v12" stroke="#e23b3b" stroke-width="4"/><circle cx="20" cy="50" r="9" fill="#34424d"/><circle cx="72" cy="50" r="9" fill="#34424d"/><rect class="flashR" x="14" y="-9" width="14" height="9" rx="3" fill="#ff3b3b"/><rect class="flashB" x="30" y="-9" width="14" height="9" rx="3" fill="#3b7bff"/></g>` : '';
    const doorGlow = night || amb ? `<polygon class="${amb ? 'flashR' : 'glowR'}" points="150,300 320,205 320,400 150,472" fill="#ff3b3b" opacity="0"/><polygon class="${amb ? 'flashB' : 'glowB'}" points="150,300 320,205 320,400 150,472" fill="#3b7bff" opacity="0"/>${amb ? '<polygon class="flashR" points="150,472 320,400 470,470 250,560" fill="#ff3b3b" opacity="0"/>' : ''}` : '';
    const pill = (x, y, txt, col) => `<g transform="translate(${x},${y})"><rect x="${-txt.length * 9 - 14}" y="-15" width="${txt.length * 18 + 28}" height="30" rx="15" fill="${col || '#12343b'}" opacity=".9"/><text y="6" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">${txt}</text></g>`;
    const lab = (k) => { const s2 = t(k); return [...s2].some((ch) => ch.charCodeAt(0) > 255) ? s2 : s2; };
    const wpill = (x, y, k) => { const s2 = lab(k); const w = [...s2].reduce((a, ch) => a + (ch.charCodeAt(0) > 255 ? 17 : 9.5), 0) + 28; return `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="-15" width="${w}" height="30" rx="15" fill="#12343b" opacity=".88"/><text y="6" text-anchor="middle" font-size="16" font-weight="700" fill="#fff">${s2}</text></g>`; };
    return `<svg viewBox="0 0 1376 768" class="scene ${night ? 'night' : 'day'}" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="Emergency department">
      <defs><linearGradient id="quiltG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfeae4"/><stop offset=".5" stop-color="#93d3cb"/><stop offset="1" stop-color="#72bbb2"/></linearGradient><radialGradient id="vig" cx="50%" cy="46%" r="72%"><stop offset=".62" stop-color="#0b1a20" stop-opacity="0"/><stop offset="1" stop-color="#0b1a20" stop-opacity=".34"/></radialGradient><clipPath id="outsideClip"><polygon points="0,0 500,0 500,10 84,266 84,300 0,330"/><polygon points="500,0 1376,0 1376,420 1322,176 500,10"/><polygon points="533,40 1034,132 1034,222 533,130"/><polygon points="1066,145 1278,185 1278,275 1066,237"/></clipPath></defs>
      ${CAM}<image href="assets/${night ? 'bg_night' : 'bg_day'}.webp" x="0" y="0" width="1376" height="768" preserveAspectRatio="none"/>
      ${clouds}${rain}${doorGlow}${ambulance}
      </g><g transform="translate(30,26)"><rect width="196" height="62" rx="14" fill="#12343b" stroke="#fff" stroke-width="3"/>${night ? '<path d="M38,16 a16,16 0 1 0 10,28 a13,13 0 1 1 -10,-28z" fill="#ffe08a"/>' : '<circle cx="34" cy="31" r="12" fill="#ffd166"/><g stroke="#ffd166" stroke-width="3" stroke-linecap="round"><path d="M34,10 v-4 M34,56 v-4 M13,31 h-4 M59,31 h-4 M19,16 l-3,-3 M49,46 l3,3 M49,16 l3,-3 M19,46 l-3,3"/></g>'}<text id="sceneClock" x="122" y="42" text-anchor="middle" font-size="30" font-weight="800" fill="#7ff0c0" font-family="monospace">${E.fmt(sh.clock)}</text></g>
      ${CAM}<!-- 候診區 -->
      <g class="hot ${waiting.length ? 'attn' : ''}" data-a="sel" data-sel="station" role="button" tabindex="0" aria-label="Waiting area">
        <polygon class="ring" points="160,470 300,440 400,520 380,610 250,610 160,560"/>
        ${waiting.map((e, i) => { const c = OC.cases[e.caseId]; const S = SEATS[i % 3]; return chibi(S[0], S[1], Object.assign({ role: 'waiting', s: 1.2, expr: OC.exprOf(state, e), cls: 'bob' }, OC.lookOf(c))) + badge(S[0] + 26, S[1] - 118, TT[e.ttas], 'T' + e.ttas, 'pulse'); }).join('')}
        ${wpill(262, 612, 'waitingArea')}
      </g>
      ${[1, 2, 3, 4].map((n) => bedLayer(state, n, beds[n], sel === 'bed:' + n)).join('')}
      <!-- 護理站 -->
      <g class="hot ${sel === 'station' ? 'sel' : ''}" data-a="sel" data-sel="station" role="button" tabindex="0" aria-label="Nursing station">
        <polygon class="ring" points="528,470 600,412 880,455 882,560 770,640 532,566"/>
        ${sh.deleg && sh.deleg.what === 'vit' ? '' : chibi(700, 516, { role: 'nurse', cap: 'nurse', s: 1.35, hair: '#3a2f2a', style: 'bun', expr: tasks ? 'ok' : 'happy', cls: 'bob' }) + pill(700, 398, state.lang === 'en' ? OC.MATE.n[1] : OC.MATE.n[0], '#0e6f76')}
        ${tasks ? badge(612, 406, '#2c7be5', tasks, 'pulse') : ''}${wpill(650, 668, 'station')}
      </g>
      <!-- 會診電話 -->
      <g class="hot ${sel === 'phone' ? 'sel' : ''}" data-a="sel" data-sel="phone" role="button" tabindex="0" aria-label="Consult phone">
        <circle class="ring" cx="740" cy="476" r="34"/>
        <g class="${unread ? 'ringing' : ''}"><circle cx="740" cy="436" r="17" fill="#e23b3b" stroke="#fff" stroke-width="3"/><path d="M732,430 q8,-6 16,0 l-3,5 q-5,-3 -10,0z M733,438 h14 v6 h-14z" fill="#fff"/></g>
        ${unread ? badge(766, 420, '#e8862e', unread, 'pulse') : ''}
      </g>
      ${imaging ? `<g class="gurney"><g transform="scale(1.1)"><path d="M-40,-22 l70,16 v10 l-70,-16z" fill="#f7fafb" stroke="${OL}" stroke-width="1.5"/><path d="M-40,-22 l70,16 l14,-8 l-70,-16z" fill="#8fd0c8" stroke="${OL}" stroke-width="1.5"/><circle cx="-30" cy="-2" r="5" fill="#34424d"/><circle cx="26" cy="12" r="5" fill="#34424d"/><text x="0" y="-44" text-anchor="middle" font-size="15" font-weight="800" fill="#12343b">CT</text></g>${chibi(70, 34, { role: 'porter', s: 1.2, style: 'short', cls: 'hop' })}</g>` : ''}
      <g class="walker">${chibi(0, 0, { role: 'nurse', cap: 'nurse', s: 1.2, hair: '#5a3a2a', style: 'pony', coat: night ? '#a9b6ea' : '#9fe0d0', cls: 'hop' })}</g>
      ${(() => { // 學長:平常在護理站旁,被委派時走到電話或家屬身邊
        if (!E.stage(sh.stage).senior || !OC.SENIOR) return ''; const dg = sh.deleg && sh.deleg.who === 'senior' ? sh.deleg : null;
        const F = dg ? FOOT(dg.bed) : null; const p = !dg ? [470, 640] : dg.what === 'phone' ? [820, 520] : [F[0] - 128, F[1] + 44];
        const lab = !dg ? OC.SENIOR.n : dg.what === 'phone' ? ['學長:接電話', 'Senior: on the phone'] : ['學長:陪家屬', 'Senior: with family']; const tx = state.lang === 'en' ? lab[1] : lab[0];
        const w = [...tx].reduce((a, ch) => a + (ch.charCodeAt(0) > 255 ? 15 : 8.4), 0) + 22;
        return chibi(p[0], p[1], { role: 'doctor', s: 1.35, cls: dg ? 'hop' : 'bob' }) + `<g transform="translate(${p[0]},${p[1] + 20})"><rect x="${-w / 2}" y="-13" width="${w}" height="26" rx="13" fill="${dg ? '#5b4a9c' : '#fff'}" stroke="${OL}" stroke-width="1.4"/><text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="${dg ? '#fff' : '#2b2020'}">${X(tx)}</text></g>`;
      })()}
      ${me}</g>
      <rect width="1376" height="768" fill="url(#vig)" pointer-events="none"/>
      ${(() => { // 鏡頭拉近時被擠出畫面(或只露出一小角)的病床:在畫面邊緣放一顆可點的床號,箭頭指向它的方向
        const used = []; let out = '';
        for (const n of [1, 2, 3, 4]) {
          const e = beds[n]; if (!e || e.status !== 'bed' || e.left || sel === 'bed:' + n) continue;
          const P = PILLOW(n), F = FOOT(n); const sx = tx + ((P[0] + F[0]) / 2) * z, sy = ty + ((P[1] + F[1]) / 2 + 10) * z; const hw = 115 * z, hh = 105 * z;
          const vis = Math.max(0, Math.min(sx + hw, 1376) - Math.max(sx - hw, 0)) * Math.max(0, Math.min(sy + hh, 768) - Math.max(sy - hh, 0)) / (4 * hw * hh);
          if (vis >= 0.6) continue;
          let x = Math.max(116, Math.min(1260, sx)), y = Math.max(210, Math.min(660, sy)); while (used.some((u) => Math.abs(u[0] - x) < 96 && Math.abs(u[1] - y) < 96)) y += 100; used.push([x, y]);
          const ang = Math.atan2(sy - y, sx - x) * 180 / Math.PI; const alarm = !e.closed && e.alarm; const res = !e.closed && E.pending(state, e, sh.clock).some((q) => q.kind === 'result');
          out += `<g class="hot edge ${alarm ? 'attn' : ''}" data-a="sel" data-sel="bed:${n}" role="button" tabindex="0" aria-label="Bed ${n}" transform="translate(${x.toFixed(0)},${y.toFixed(0)})"><g class="ein"><circle r="48" fill="transparent"/><path d="M58,0 l-22,-17 v34z" transform="rotate(${ang.toFixed(0)})" fill="#ffd166" stroke="${OL}" stroke-width="2.5" stroke-linejoin="round"/><circle class="ebg ${alarm ? 'pulse' : ''}" r="34" fill="${alarm ? '#e23b3b' : '#12343b'}" stroke="#fff" stroke-width="3.5"/><text y="11" text-anchor="middle" font-size="32" font-weight="800" fill="#fff">${n}</text>${res ? '<circle cx="26" cy="-26" r="11" fill="#2c7be5" stroke="#fff" stroke-width="3"/>' : ''}</g></g>`;
        }
        return out;
      })()}
    </svg>`;
  };

  /* 床邊特寫:大頭照 + 表情(介面層另外加上對話框) */
  OC.portrait = function (state, enc) {
    const c = OC.cases[enc.caseId]; const ex = OC.exprOf(state, enc); const v = E.vitalsAt(state, enc, state.shift.clock);
    const night = state.shift.light === 'night';
    return `<svg viewBox="0 0 150 130" class="portrait" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect width="150" height="130" rx="14" fill="${night ? '#27365c' : '#ffe9cf'}"/><rect y="78" width="150" height="52" rx="0" fill="${night ? '#3b4d7a' : '#f7fafb'}"/>
      <rect x="18" y="50" width="114" height="46" rx="12" fill="#fff" stroke="${OL}" stroke-width="2"/>
      <defs><linearGradient id="pqG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfeae4"/><stop offset="1" stop-color="#74bdb4"/></linearGradient></defs>${OC.CAST ? '' : '<path d="M0,98 q75,-20 150,0 v32 h-150z" fill="url(#pqG)" stroke="#4a968d" stroke-width="1.6"/><path d="M0,98 q75,-20 150,0 v8 q-75,-20 -150,0z" fill="#f7fcfb" stroke="#4a968d" stroke-width="1.2"/><path d="M0,107 q75,-20 150,0" stroke="#3f857d" stroke-width="2.2" opacity=".2" fill="none"/><path d="M12,113 q63,-13 126,0" stroke="#3f857d" stroke-width="1" stroke-dasharray="3 4" opacity=".45" fill="none"/>'}
      ${OC.CAST ? (() => { const b = bust(OC.lookOf(c).pk, ex, 118); return `<g class="${ex === 'pain' ? 'shiver' : 'breathe'}"><image href="${b.href}" x="${75 - b.w / 2}" y="6" width="${b.w}" height="${b.h}"/></g><path d="M0,108 q75,-20 150,0 v22 h-150z" fill="url(#pqG)" stroke="#4a968d" stroke-width="1.6"/><path d="M0,108 q75,-20 150,0 v8 q-75,-20 -150,0z" fill="#f7fcfb" stroke="#4a968d" stroke-width="1.2"/><path d="M0,117 q75,-20 150,0" stroke="#3f857d" stroke-width="2.2" opacity=".2" fill="none"/><path d="M12,123 q63,-13 126,0" stroke="#3f857d" stroke-width="1" stroke-dasharray="3 4" opacity=".45" fill="none"/>`; })() : `<g transform="translate(75,62) scale(2.05)"><g class="${ex === 'pain' ? 'shiver' : 'breathe'}">${head(Object.assign({ expr: ex, cyan: v.spo2 < 90 }, OC.lookOf(c)))}</g></g>`}
      ${ex === 'out' ? '<text x="118" y="30" font-size="22" font-weight="800" fill="#7986cb" class="zz">z z</text>' : ''}</svg>`;
  };
})();
