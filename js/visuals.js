/* On Call: ED — 可判讀的模擬影像:12 導程心電圖、胸部/腹部 X 光、CT、床邊超音波、皮膚。
   以程式繪製的「示意圖」為主,另有 6 張 AI 產生的模擬影像(V[id].ai),都不是真實病人影像;形態依教科書典型表現簡化,待急診醫師覆核。
   OC.VIS[id] = { kind, ans(正確判讀的標籤), x(干擾選項), draw(mark) }  OC.VLAB = 判讀標籤 */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis; const OC = G.OC;
  const rng = (seed) => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
  const f1 = (n) => n.toFixed(1);

  OC.VLAB = {
    /* ECG */
    e_nsr: ['竇性心律,無急性 ST-T 變化', 'Sinus rhythm, no acute ST-T changes'],
    e_stach: ['竇性心搏過速,無急性 ST-T 變化', 'Sinus tachycardia, no acute ST-T changes'],
    e_sbrady: ['竇性心搏過緩,間期正常', 'Sinus bradycardia, normal intervals'],
    e_tca: ['竇性心搏過速,QRS 變寬,aVR 導程 R 波明顯', 'Sinus tachycardia with a wide QRS and a prominent R wave in aVR'],
    e_tca2: ['竇性心搏過速,QRS 接近正常寬度', 'Sinus tachycardia, QRS close to normal width'],
    e_inf: ['下壁 ST 段上升(II、III、aVF),I、aVL 對應性下降', 'Inferior ST elevation (II, III, aVF) with reciprocal depression in I, aVL'],
    e_ant: ['前壁 ST 段上升(V2–V4)', 'Anterior ST elevation (V2–V4)'],
    e_lvh: ['左心室肥大合併 strain,無 ST 段上升', 'LVH with strain pattern, no ST elevation'],
    e_hyperk: ['T 波高尖、P 波變平、QRS 變寬(高血鉀型態)', 'Peaked T waves, flattened P waves, wide QRS (hyperkalemia pattern)'],
    e_hyperk2: ['QRS 已變窄,T 波仍高尖', 'QRS has narrowed; T waves still peaked'],
    e_twi: ['側壁導程 T 波倒置(V4–V6)', 'T-wave inversion in lateral leads (V4–V6)'],
    e_std: ['V3–V6 ST 段下降合併 T 波倒置', 'ST depression with T-wave inversion in V3–V6'],
    e_af: ['心房顫動,心室速率約 90/分', 'Atrial fibrillation, ventricular rate about 90/min'],
    /* 胸部 X 光 */
    x_nl: ['心臟大小正常,縱膈不寬,肺野清晰', 'Normal heart size, mediastinum not widened, clear lungs'],
    x_wide: ['縱膈變寬,主動脈弓輪廓不清', 'Widened mediastinum, indistinct aortic knob'],
    x_free: ['右側橫膈下游離氣體', 'Free air under the right hemidiaphragm'],
    x_ptx: ['氣胸', 'Pneumothorax'], x_rll: ['右下肺葉實質化', 'Right lower lobe consolidation'], x_edema: ['肺水腫合併心臟擴大', 'Pulmonary edema with cardiomegaly'],
    /* 腹部 X 光 */
    k_nl: ['腸氣分布無特異,無游離氣體', 'Nonspecific bowel gas, no free air'], k_sbo: ['小腸擴張合併多處氣液面', 'Dilated small bowel with multiple air-fluid levels'], k_stone: ['輸尿管走向上的鈣化影', 'Calcification along the course of the ureter'],
    /* CT */
    c_nl: ['無急性腹部病灶', 'No acute abdominal pathology'],
    c_appy: ['闌尾擴張、管壁增厚,周圍脂肪浸潤', 'Dilated, thick-walled appendix with periappendiceal fat stranding'],
    c_mesen: ['小腸壁增厚、顯影不良,上腸繫膜動脈充填缺損', 'Thickened, poorly enhancing small bowel; filling defect in the SMA'],
    c_free: ['腹腔游離氣體(肝臟前方),少量腹水', 'Free intraperitoneal air anterior to the liver, small amount of free fluid'],
    c_stone: ['輸尿管結石合併水腎', 'Ureteral stone with hydronephrosis'], c_sbo: ['小腸阻塞,可見轉換點', 'Small-bowel obstruction with a transition point'],
    c_aaa: ['腹主動脈瘤合併後腹腔血腫', 'Abdominal aortic aneurysm with retroperitoneal hematoma'],
    a_sma: ['上腸繫膜動脈近端未顯影(栓塞)', 'Proximal SMA not opacified (embolus)'], a_nl: ['腸繫膜血管通暢', 'Patent mesenteric vessels'], a_dis: ['主動脈剝離延伸至腹主動脈', 'Aortic dissection extending into the abdominal aorta'],
    h_nl: ['無急性顱內出血或佔位病灶', 'No acute intracranial hemorrhage or mass'], h_ich: ['基底核高密度出血', 'Hyperdense basal ganglia hemorrhage'], h_sdh: ['新月形硬腦膜下血腫', 'Crescent-shaped subdural hematoma'], h_mid: ['中線偏移', 'Midline shift'],
    t_dis: ['升主動脈與降主動脈皆可見內膜瓣(Stanford A 型剝離)', 'Intimal flap in both ascending and descending aorta (Stanford type A dissection)'],
    t_b: ['內膜瓣僅見於降主動脈(Stanford B 型)', 'Intimal flap in the descending aorta only (Stanford type B)'], t_pe: ['肺動脈充填缺損(肺栓塞)', 'Filling defect in the pulmonary artery (pulmonary embolism)'], t_nl: ['無主動脈剝離,無肺栓塞', 'No aortic dissection, no pulmonary embolism'],
    /* 超音波 */
    u_appy: ['右下腹不可壓縮的管狀構造(靶心狀),直徑約 9 mm', 'Non-compressible tubular (target-like) structure in the RLQ, about 9 mm'],
    u_ff: ['腹腔游離液體', 'Free intraperitoneal fluid'], u_gs: ['膽囊結石合併聲影', 'Gallstones with acoustic shadowing'],
    u_aorta: ['主動脈根部擴大,少量心包膜積液', 'Dilated aortic root with a small pericardial effusion'], u_lv: ['左心室收縮功能明顯下降', 'Markedly reduced LV systolic function'], u_rv: ['右心室擴大壓迫左心室', 'Dilated right ventricle compressing the LV'],
    u_hydro: ['左腎輕度水腎', 'Mild left hydronephrosis'], u_aaa: ['腹主動脈瘤', 'Abdominal aortic aneurysm'], u_cyst: ['單純性腎囊腫', 'Simple renal cyst'], u_none: ['無明顯異常', 'No significant abnormality'],
    u_ptx: ['沒有肺滑動:M 模式只見水平線(條碼徵象)', 'No lung sliding: only horizontal lines on M-mode (barcode sign)'], u_slide: ['有肺滑動:胸膜線下呈沙灘樣顆粒', 'Lung sliding present: granular pattern below the pleural line (seashore sign)'],
    u_blines: ['多條 B-lines 由胸膜線延伸到畫面底部', 'Multiple B-lines running from the pleural line to the bottom of the screen'], u_alines: ['只有水平的 A-lines', 'Horizontal A-lines only'], u_eff: ['肋膜積液', 'Pleural effusion'],
    u_nstf: ['皮下組織呈鵝卵石樣,沿深筋膜有一層積液', 'Subcutaneous cobblestoning with a layer of fluid along the deep fascia'], u_cob: ['只有皮下鵝卵石樣水腫,筋膜旁沒有積液', 'Subcutaneous cobblestoning only, with no fluid along the fascia'],
    u_abs: ['皮下局限性膿瘍', 'Localized subcutaneous abscess'], u_dvt: ['深部靜脈血栓', 'Deep vein thrombosis'], u_chol: ['膽囊壁增厚合併周圍積液(急性膽囊炎)', 'Thickened gallbladder wall with pericholecystic fluid (acute cholecystitis)'],
    /* 皮膚 */
    s_nsti: ['紅腫發亮,合併出血性水泡與皮膚發紫(壞死性感染的警訊)', 'Tense erythema with hemorrhagic bullae and dusky skin (warning signs of necrotizing infection)'],
    s_zoster: ['沿單側皮節分布、不過中線的群聚水疱', 'Grouped vesicles in a unilateral dermatome, not crossing the midline'],
    s_urt: ['全身性蕁麻疹(膨疹)', 'Generalized urticaria (wheals)'], s_cell: ['邊界不清的紅腫熱痛(蜂窩性組織炎)', 'Ill-defined erythema, swelling, warmth and tenderness (cellulitis)'], s_pet: ['壓不退色的點狀出血/紫斑', 'Non-blanching petechiae / purpura'],
    s_patch: ['皮膚上的經皮藥物貼片(共 3 片)', 'Transdermal drug patches on the skin (three in total)'], s_bruise: ['多處新舊不一的瘀傷', 'Multiple bruises of different ages'], s_track: ['注射針孔痕跡', 'Needle track marks']
  };

  /* ───────── 12 導程心電圖 ───────── */
  const BASE = { I: { p: 0.1, q: -0.05, r: 0.7, s: -0.1, t: 0.2 }, II: { p: 0.15, q: -0.05, r: 1, s: -0.15, t: 0.3 }, III: { p: 0.06, q: -0.03, r: 0.35, s: -0.1, t: 0.1 }, aVR: { p: -0.1, q: 0, r: -0.8, s: 0, t: -0.25 }, aVL: { p: 0.04, q: -0.03, r: 0.35, s: -0.1, t: 0.08 }, aVF: { p: 0.1, q: -0.04, r: 0.65, s: -0.12, t: 0.2 },
    V1: { p: 0.05, q: 0, r: 0.2, s: -1, t: -0.06 }, V2: { p: 0.06, q: 0, r: 0.4, s: -1.4, t: 0.35 }, V3: { p: 0.07, q: 0, r: 0.8, s: -1, t: 0.4 }, V4: { p: 0.08, q: -0.03, r: 1.4, s: -0.5, t: 0.4 }, V5: { p: 0.08, q: -0.08, r: 1.3, s: -0.2, t: 0.3 }, V6: { p: 0.08, q: -0.08, r: 1, s: -0.1, t: 0.22 } };
  const GRID = [['I', 'aVR', 'V1', 'V4'], ['II', 'aVL', 'V2', 'V5'], ['III', 'aVF', 'V3', 'V6']];
  const ECG = {
    e_nsr: { rate: 84 }, e_stach: { rate: 102 }, e_sbrady: { rate: 56 },
    e_tca: { rate: 128, w: 1.545, d: { aVR: { s: 0.5 }, I: { s: -0.45 }, aVL: { s: -0.4 }, V1: { r: 0.45 } }, hi: ['aVR', 'I', 'II'] }, e_tca2: { rate: 110, w: 1.18, d: { aVR: { s: 0.18 } }, hi: ['aVR', 'II'] },
    e_inf: { rate: 96, d: { II: { st: 0.2, t: 0.42 }, III: { st: 0.27, t: 0.36 }, aVF: { st: 0.23, t: 0.38 }, I: { st: -0.1, t: 0.04 }, aVL: { st: -0.15, t: -0.1 } }, hi: ['II', 'III', 'aVF', 'I', 'aVL'] },
    e_ant: { rate: 100, d: { V1: { st: 0.12, t: 0.15 }, V2: { st: 0.3, t: 0.62, r: 0.22 }, V3: { st: 0.34, t: 0.7, r: 0.4 }, V4: { st: 0.3, t: 0.6 }, III: { st: -0.06 }, aVF: { st: -0.05 } }, hi: ['V2', 'V3', 'V4'] },
    e_lvh: { rate: 108, d: { V1: { s: -1.9 }, V2: { s: -2.2 }, V5: { r: 2.4, st: -0.12, t: -0.3 }, V6: { r: 2.0, st: -0.12, t: -0.28 }, I: { r: 1.25, st: -0.06, t: -0.14 }, aVL: { r: 1.15, st: -0.06, t: -0.14 } }, hi: ['V1', 'V2', 'V5', 'V6'] },
    e_hyperk: { rate: 62, pr: 0.27, w: 1.65, pk: 0.25, tk: 2.5, ts: 0.034, hi: ['V2', 'V3', 'V4', 'II'] },
    e_hyperk2: { rate: 66, pr: 0.22, w: 1.25, pk: 0.6, tk: 2.1, ts: 0.038, hi: ['V2', 'V3', 'V4'] },
    e_twi: { rate: 74, d: { V4: { t: -0.3 }, V5: { t: -0.3 }, V6: { t: -0.22 } }, hi: ['V4', 'V5', 'V6'] },
    e_std: { rate: 88, d: { V3: { st: -0.1, t: -0.2 }, V4: { st: -0.13, t: -0.3 }, V5: { st: -0.13, t: -0.28 }, V6: { st: -0.1, t: -0.2 } }, hi: ['V3', 'V4', 'V5', 'V6'] },
    e_af: { rate: 88, af: 1, hi: ['II'] }
  };
  /* hr:病例指定的心率(結果的 vhr),讓圖上的數字與報告一致 */
  function ecgSvg(id, mark, hr) {
    const o = hr ? Object.assign({}, ECG[id], { rate: hr }) : ECG[id]; const rr = 60 / o.rate; const w = o.w || 1; const pr = o.pr || 0.16; const R = rng(id.length * 977 + o.rate);
    // 心搏時間:竇性心律帶少量呼吸性變異;心房顫動為不規則
    const beats = []; let tb = 0.28 + R() * 0.2; while (tb < 10.9) { beats.push(tb); tb += o.af ? rr * (0.6 + R() * 0.85) : rr * (1 + (R() - 0.5) * 0.07); }
    const g = (x, c, s) => Math.exp(-((x - c) * (x - c)) / (2 * s * s)); const sg = (x) => 1 / (1 + Math.exp(-x));
    const ag = (x, c, s1, s2) => g(x, c, x < c ? s1 : s2);            // 不對稱波:T 波上升慢、下降快
    const tT = 0.20 * Math.sqrt(rr) + 0.075 * w; const ts = o.ts || 0.062; const TAU = Math.PI * 2;
    const lead = (name, li) => {
      const L = Object.assign({ st: 0 }, BASE[name], (o.d || {})[name]);
      if (o.tk) L.t = Math.abs(L.t) * o.tk + (name === 'V1' ? 0.2 : 0);
      const P = o.af ? 0 : L.p * (o.pk == null ? 1 : o.pk); const ph = li * 1.7 + 0.4; const U = /V[23]/.test(name) && !o.tk ? 0.035 : 0;
      return (t) => {
        // 基線漂移 + 細微肌電雜訊
        let y = 0.020 * Math.sin(TAU * 0.19 * t + ph) + 0.011 * Math.sin(TAU * 0.31 * t + ph * 2.3) + 0.0045 * Math.sin(TAU * 43 * t + ph * 3) + 0.0035 * Math.sin(TAU * 67 * t + ph) + 0.003 * Math.sin(TAU * 29 * t + ph * 5)
          + (o.af ? (0.04 * Math.sin(TAU * 6.3 * t + ph) + 0.026 * Math.sin(TAU * 8.1 * t + 1 + ph) + 0.014 * Math.sin(TAU * 4.7 * t + ph * 2)) * (name === 'V1' || name === 'II' ? 1.5 : 0.7) : 0);
        for (let bi = 0; bi < beats.length; bi++) {
          const x = t - beats[bi]; if (x < -0.45 || x > 0.8) continue; const k = 1 + 0.05 * Math.sin(TAU * 0.24 * beats[bi] + ph);   // 呼吸造成的振幅變化
          y += k * (P * ag(x, -pr + 0.03, 0.026, 0.02) + L.q * g(x, -0.022 * w, 0.009 * w) + L.r * g(x, 0, 0.0105 * w) + L.s * g(x, 0.028 * w, 0.013 * w)
            + L.st * sg((x - 0.05 * w) / 0.012) * (1 - sg((x - tT) / 0.03)) * (1 + 0.6 * Math.max(0, x - 0.05 * w))
            + L.t * (o.ts ? g(x, tT, ts) : ag(x, tT, ts * 1.25, ts * 0.72)) + U * g(x, tT + 0.19, 0.035));
        }
        return y;
      };
    };
    const MV = 40, X0 = 44, TOP = 50, rows = [TOP + 84, TOP + 204, TOP + 324], INK = '#14161c'; let s = '';
    const trace = (fn, x0, t0, dur, y0) => { let d = ''; for (let px = 0; px <= dur * 100; px += 0.5) d += (px ? 'L' : 'M') + f1(x0 + px) + ',' + (y0 - fn(t0 + px / 100) * MV).toFixed(2); return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="1.05" stroke-linejoin="round" stroke-linecap="round"/>`; };
    const cal = (y) => `<path d="M14,${y} h6 v-40 h12 v40 h6" fill="none" stroke="${INK}" stroke-width="1.05"/>`;
    GRID.forEach((row, r) => row.forEach((name, c) => {
      const x = X0 + c * 250, y = rows[r];
      if (mark && (o.hi || []).includes(name)) s += `<rect x="${x + 2}" y="${y - 56}" width="246" height="112" rx="6" fill="#ffd84d" opacity=".4"/>`;
      s += (c ? '' : cal(y)) + trace(lead(name, r * 4 + c), x, c * 2.5, 2.5, y) + `<text x="${x + 5}" y="${y - 42}" font-size="13" fill="${INK}" font-family="Arial,sans-serif">${name}</text>` + (c ? `<path d="M${x},${y - 22} v10 M${x},${y + 12} v10" stroke="${INK}" stroke-width="1"/>` : '');
    }));
    const ys = TOP + 452; s += cal(ys) + trace(lead('II', 1), X0, 0, 10, ys) + `<text x="${X0 + 5}" y="${ys - 42}" font-size="13" fill="${INK}" font-family="Arial,sans-serif">II</text>`;
    const qrs = Math.round(88 * w), qt = Math.round((tT + 0.11) * 1000), qtc = Math.round(qt / Math.sqrt(rr));
    const meas = `HR ${o.rate} bpm    PR ${o.af ? '—' : Math.round(pr * 1000)} ms    QRS ${qrs} ms    QT/QTc ${qt}/${qtc} ms`;
    const H = TOP + 530;
    return `<svg viewBox="0 0 1060 ${H}" class="vis ecg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="12-lead ECG"><defs><pattern id="g1" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4,0 H0 V4" fill="none" stroke="#f4b9b3" stroke-width=".45"/></pattern><pattern id="g5" width="20" height="20" patternUnits="userSpaceOnUse" y="${TOP % 20}"><rect width="20" height="20" fill="url(#g1)"/><path d="M20,0 H0 V20" fill="none" stroke="#e98f88" stroke-width=".85"/></pattern>
      <linearGradient id="pp" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fffbf8"/><stop offset="1" stop-color="#fdf1ec"/></linearGradient></defs>
      <rect width="1060" height="${H}" fill="url(#pp)"/><rect y="${TOP}" width="1060" height="${H - TOP - 30}" fill="url(#g5)"/>
      <g font-family="Arial,sans-serif" fill="${INK}"><text x="16" y="20" font-size="13" font-weight="700">ID SIM-${String(1000 + o.rate * 7 + id.length * 13).slice(-4)}   12-LEAD ECG</text><text x="16" y="40" font-size="12">${meas}</text>
      <text x="1044" y="20" font-size="12" text-anchor="end">25 mm/s    10 mm/mV    0.05–150 Hz</text><text x="1044" y="40" font-size="11" text-anchor="end" fill="#8a4a44">UNCONFIRMED · SIMULATED TRACE</text></g>${s}
      <text x="16" y="${H - 10}" font-size="11" fill="#8a4a44" font-family="Arial,sans-serif">4 × 2.5 s + 1 rhythm ld</text></svg>`;
  }

  /* ───────── 影像共用 ───────── */
  const FX = `<defs><filter id="b1"><feGaussianBlur stdDeviation="1.1"/></filter><filter id="b3"><feGaussianBlur stdDeviation="3"/></filter><filter id="b6"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .6  0 0 0 0 .6  0 0 0 0 .6  0 0 0 .5 0"/></filter>
    <filter id="spk"><feTurbulence type="fractalNoise" baseFrequency=".55 .9" numOctaves="3" seed="3"/><feColorMatrix values="0 0 0 0 .75  0 0 0 0 .75  0 0 0 0 .75  0 0 0 1.4 -.35"/></filter></defs>`;
  const ring = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#ffd84d" stroke-width="2.5" stroke-dasharray="7 5"/>`;
  const tag = (x, y, t) => `<text x="${x}" y="${y}" font-size="12" fill="#cfd6da" font-family="monospace">${t}</text>`;
  const wrap = (w, h, cls, label, body) => `<svg viewBox="0 0 ${w} ${h}" class="vis ${cls}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${FX}<rect width="${w}" height="${h}" fill="#000"/>${body}<rect width="${w}" height="${h}" filter="url(#grain)" opacity=".16"/></svg>`;

  /* 胸部 X 光(PA 站立) */
  function cxr(o, mark) {
    const med = o.med || 44; let ribs = '';
    for (let i = 0; i < 9; i++) { const y = 62 + i * 31; ribs += `<path d="M192,${y} Q120,${y - 20} 64,${y + 30}" /><path d="M208,${y} Q280,${y - 20} 336,${y + 30}"/>`; }
    let ves = ''; const R = rng(11);
    for (const [hx, dir] of [[172, -1], [232, 1]]) for (let i = 0; i < 9; i++) { const a = -1.1 + i * 0.28, len = 50 + R() * 50; ves += `<path d="M${hx},205 q${f1(dir * len * 0.5 * Math.cos(a))},${f1(len * 0.5 * Math.sin(a) + 6)} ${f1(dir * len * Math.cos(a))},${f1(len * Math.sin(a))}"/>`; }
    const body = `<path d="M34,440 L34,150 Q36,58 130,36 L270,36 Q364,58 366,150 L366,440z" fill="#4a4a4a" filter="url(#b3)"/>
      <g filter="url(#b6)"><path d="M186,66 Q118,58 84,150 Q60,250 68,344 Q130,362 186,348z" fill="#070707"/><path d="M214,66 Q282,58 316,150 Q340,250 332,356 Q272,374 226,358z" fill="#070707"/></g>
      <g stroke="#8d8d8d" stroke-width="2" fill="none" opacity=".5" filter="url(#b1)">${ves}</g>
      <g stroke="#e8e8e8" stroke-width="7" fill="none" opacity=".17" filter="url(#b1)">${ribs}<path d="M196,74 Q130,52 58,70" stroke-width="10"/><path d="M204,74 Q270,52 342,70" stroke-width="10"/></g>
      <g filter="url(#b3)"><rect x="${200 - med / 2}" y="30" width="${med}" height="410" fill="#9c9c9c" opacity=".9"/>
        <ellipse cx="${200 + med / 2 - 4}" cy="122" rx="${o.wide ? 34 : 15}" ry="${o.wide ? 40 : 22}" fill="#9c9c9c" opacity=".9"/>${o.wide ? '<ellipse cx="166" cy="150" rx="26" ry="50" fill="#9c9c9c" opacity=".85"/>' : ''}
        <ellipse cx="238" cy="296" rx="64" ry="68" fill="#a9a9a9"/><ellipse cx="186" cy="300" rx="20" ry="46" fill="#a3a3a3"/></g>
      <rect x="195" y="30" width="10" height="104" rx="5" fill="#1c1c1c" opacity=".7" filter="url(#b1)"/>
      <g filter="url(#b1)"><path d="M34,440 L34,356 Q112,316 192,350 L192,440z" fill="#9a9a9a"/><path d="M208,440 L208,362 Q290,330 366,370 L366,440z" fill="#959595"/>
        ${o.free ? '<path d="M50,351 Q112,315 188,348 Q112,333 50,351z" fill="#020202"/><path d="M48,350 Q112,313 190,347" stroke="#d9d9d9" stroke-width="1.6" fill="none"/>' : ''}
        <ellipse cx="262" cy="382" rx="26" ry="12" fill="#3b3b3b" opacity=".8"/></g>
      <text x="328" y="58" font-size="20" font-weight="700" fill="#e9e9e9" font-family="sans-serif">L</text>${tag(40, 428, 'PA · erect · SIM')}
      ${mark && o.wide ? ring(196, 132, 74, 66) : ''}${mark && o.free ? ring(118, 338, 86, 26) : ''}`;
    return wrap(400, 440, 'xr', 'Chest X-ray', body);
  }
  /* 腹部 X 光 */
  function kub() {
    const R = rng(5); let gas = ''; for (let i = 0; i < 16; i++) gas += `<ellipse cx="${f1(90 + R() * 180)}" cy="${f1(120 + R() * 220)}" rx="${f1(10 + R() * 16)}" ry="${f1(7 + R() * 10)}" fill="#111" opacity="${f1(0.45 + R() * 0.35)}" transform="rotate(${f1(R() * 90)} 180 220)"/>`;
    let sp = ''; for (let i = 0; i < 6; i++) sp += `<rect x="164" y="${40 + i * 50}" width="32" height="42" rx="5" fill="#b9b9b9"/><path d="M150,${60 + i * 50} h-22 M210,${60 + i * 50} h22" stroke="#9a9a9a" stroke-width="7"/>`;
    return wrap(360, 440, 'xr', 'Abdominal X-ray', `<rect x="26" y="0" width="308" height="440" fill="#555" filter="url(#b3)"/><g filter="url(#b3)">${gas}</g><g filter="url(#b1)" opacity=".85">${sp}
      <path d="M40,330 Q70,290 140,330 Q150,380 120,440 L40,440z" fill="#a8a8a8"/><path d="M320,330 Q290,290 220,330 Q210,380 240,440 L320,440z" fill="#a8a8a8"/>
      <path d="M150,96 L112,300 M210,96 L248,300" stroke="#777" stroke-width="3" fill="none"/><g stroke="#ddd" stroke-width="6" fill="none" opacity=".25"><path d="M164,40 Q90,30 44,84"/><path d="M196,40 Q270,30 316,84"/><path d="M164,70 Q96,66 48,124"/><path d="M196,70 Q264,66 312,124"/></g></g>
      <text x="296" y="30" font-size="18" font-weight="700" fill="#e9e9e9" font-family="sans-serif">L</text>${tag(34, 430, 'KUB · supine · SIM')}`);
  }
  /* 腹部 CT 軸狀切面 */
  function ctAbd(o, mark) {
    const loop = (x, y, r, wall, col, lum) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${lum || '#3d3d3d'}" stroke="${col || '#9a9a9a'}" stroke-width="${wall || 2.5}"/>`;
    const R = rng(o.seed || 3); const ao = o.cta ? '#fafafa' : '#b9b9b9'; let s = '';
    s += `<ellipse cx="200" cy="150" rx="176" ry="124" fill="#343434" stroke="#8a8a8a" stroke-width="2"/><ellipse cx="200" cy="150" rx="154" ry="102" fill="none" stroke="#7b7b7b" stroke-width="11"/><ellipse cx="200" cy="150" rx="148" ry="96" fill="#2e2e2e"/>`;
    s += `<ellipse cx="160" cy="238" rx="30" ry="17" fill="#787878"/><ellipse cx="240" cy="238" rx="30" ry="17" fill="#787878"/><circle cx="200" cy="208" r="23" fill="#ededed"/><path d="M184,226 Q200,262 216,226 L208,222 Q200,238 192,222z" fill="#e0e0e0"/><circle cx="200" cy="232" r="6.5" fill="#3a3a3a"/>
      <ellipse cx="166" cy="206" rx="${o.low ? 17 : 12}" ry="${o.low ? 19 : 15}" fill="#777"/><ellipse cx="234" cy="206" rx="${o.low ? 17 : 12}" ry="${o.low ? 19 : 15}" fill="#777"/>`;
    if (o.low) {
      s += `<path d="M62,196 Q70,130 110,112 Q122,150 104,214 Q84,236 62,196z" fill="#efefef"/><path d="M338,196 Q330,130 290,112 Q278,150 296,214 Q316,236 338,196z" fill="#efefef"/>
        <circle cx="188" cy="180" r="6" fill="${ao}"/><circle cx="214" cy="180" r="6" fill="${ao}"/><ellipse cx="180" cy="190" rx="7" ry="5" fill="#aaa"/><ellipse cx="222" cy="190" rx="7" ry="5" fill="#aaa"/>`;
      for (let i = 0; i < 11; i++) s += loop(f1(170 + R() * 130), f1(84 + R() * 80), f1(10 + R() * 7), 2.4, '#9a9a9a', R() > 0.5 ? '#1a1a1a' : '#505050');
      s += `<ellipse cx="128" cy="128" rx="24" ry="19" fill="#565656" stroke="#9a9a9a" stroke-width="2.5"/><circle cx="122" cy="124" r="5" fill="#111"/><circle cx="134" cy="132" r="3.5" fill="#111"/>`;
      if (o.appy) s += `<ellipse cx="138" cy="172" rx="34" ry="24" fill="#8a8a8a" opacity=".55" filter="url(#b6)"/><g stroke="#8c8c8c" stroke-width="1.2" opacity=".7"><path d="M112,160 l18,6 M118,186 l16,-6 M160,160 l-14,8 M164,184 l-16,-6"/></g><circle cx="138" cy="172" r="10" fill="#474747" stroke="#dcdcdc" stroke-width="4.5"/>${mark ? ring(138, 172, 30, 26) : ''}`;
      else s += `<circle cx="140" cy="166" r="4" fill="#2a2a2a" stroke="#9a9a9a" stroke-width="1.6"/>`;
    } else {
      s += `<path d="M58,150 Q58,84 140,66 Q196,62 198,116 Q186,168 128,196 Q72,204 58,150z" fill="#909090"/><ellipse cx="150" cy="150" rx="13" ry="9" fill="#3c3c3c"/>
        <path d="M228,82 Q286,66 312,104 Q286,134 240,124 Q220,104 228,82z" fill="#4a4a4a" stroke="#8a8a8a" stroke-width="2.5"/><ellipse cx="262" cy="94" rx="20" ry="7" fill="#101010"/>
        <path d="M318,116 Q346,150 328,202 Q304,206 300,168 Q300,134 318,116z" fill="#8e8e8e"/>
        <ellipse cx="124" cy="212" rx="20" ry="26" fill="#c6c6c6"/><ellipse cx="132" cy="210" rx="8" ry="11" fill="#555"/><ellipse cx="282" cy="214" rx="20" ry="26" fill="#c6c6c6"/><ellipse cx="274" cy="212" rx="8" ry="11" fill="#555"/>
        <path d="M168,140 Q210,126 262,146 Q262,160 214,154 Q184,156 168,152z" fill="#8a8a8a"/>
        <ellipse cx="184" cy="180" rx="11" ry="8" fill="#b0b0b0"/><circle cx="214" cy="180" r="10.5" fill="${ao}"/>`;
      const thick = o.mesen || o.sma;
      if (thick) for (let i = 0; i < 9; i++) s += loop(f1(196 + R() * 96), f1(92 + R() * 84), f1(11 + R() * 5), o.sma ? 3 : 6, o.sma ? '#5c5c5c' : '#777', '#464646');
      if (o.mesen) s += `<ellipse cx="240" cy="140" rx="60" ry="40" fill="#666" opacity=".35" filter="url(#b6)"/>`;
      s += thick ? `<circle cx="210" cy="158" r="6.5" fill="#4a4a4a" stroke="${o.sma ? '#f2f2f2' : '#d9d9d9'}" stroke-width="1.6"/>${mark ? ring(210, 158, 18, 18) + ring(246, 126, 62, 48) : ''}` : `<circle cx="210" cy="158" r="5" fill="${ao}"/>`;
      if (o.free) s += `<path d="M96,84 Q200,40 304,84 Q200,70 96,84z" fill="#000"/><circle cx="160" cy="124" r="4" fill="#000"/><circle cx="172" cy="132" r="2.6" fill="#000"/><circle cx="150" cy="134" r="2.2" fill="#000"/><path d="M58,160 Q64,196 108,204 Q78,190 66,154z" fill="#5c5c5c"/>${mark ? ring(200, 66, 112, 22) + ring(162, 128, 20, 16) : ''}`;
    }
    return wrap(400, 300, 'ct', 'CT abdomen', s + `<text x="20" y="150" font-size="15" font-weight="700" fill="#e9e9e9" font-family="sans-serif">R</text>${tag(292, 290, (o.cta ? 'CTA' : 'CT+C') + ' · SIM')}`);
  }
  /* 頭部 CT */
  function ctHead() {
    const R = rng(9); let sul = ''; for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2, r1 = 0.86 + R() * 0.06, r0 = r1 - 0.1 - R() * 0.08; sul += `<path d="M${f1(180 + 124 * r1 * Math.cos(a))},${f1(200 + 152 * r1 * Math.sin(a))} L${f1(180 + 124 * r0 * Math.cos(a + 0.05))},${f1(200 + 152 * r0 * Math.sin(a + 0.05))}"/>`; }
    return wrap(360, 400, 'ct', 'CT head', `<ellipse cx="180" cy="200" rx="148" ry="178" fill="#5a5a5a"/><ellipse cx="180" cy="200" rx="136" ry="165" fill="#787878" stroke="#f4f4f4" stroke-width="11"/>
      <g filter="url(#b6)" opacity=".55"><ellipse cx="128" cy="190" rx="34" ry="70" fill="#626262"/><ellipse cx="232" cy="190" rx="34" ry="70" fill="#626262"/></g>
      <g stroke="#3d3d3d" stroke-width="2.2" fill="none" filter="url(#b1)">${sul}</g>
      <g fill="#1c1c1c" filter="url(#b1)"><path d="M172,132 Q150,120 140,150 Q158,168 170,196 Q176,170 172,132z"/><path d="M188,132 Q210,120 220,150 Q202,168 190,196 Q184,170 188,132z"/><path d="M168,224 Q146,236 140,270 Q160,262 172,240z"/><path d="M192,224 Q214,236 220,270 Q200,262 188,240z"/><rect x="177.5" y="198" width="5" height="24" rx="2"/></g>
      <path d="M180,44 V118 M180,286 V358" stroke="#b5b5b5" stroke-width="2"/><circle cx="180" cy="232" r="2.6" fill="#f2f2f2"/><circle cx="152" cy="262" r="2.2" fill="#eee"/><circle cx="208" cy="262" r="2.2" fill="#eee"/>
      <text x="18" y="204" font-size="15" font-weight="700" fill="#e9e9e9" font-family="sans-serif">R</text>${tag(250, 390, 'CT -C · SIM')}`);
  }
  /* 胸部 CT 血管攝影 */
  function ctaChest(o, mark) {
    const R = rng(21); let v = ''; for (let i = 0; i < 34; i++) { const L = i % 2, x = L ? 262 + R() * 78 : 60 + R() * 78, y = 84 + R() * 130; v += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1 + R() * 2.2)}" fill="#bdbdbd"/>`; }
    const flap = (cx, cy, r, rot) => (o.flap ? `<g transform="rotate(${rot} ${cx} ${cy})"><path d="M${cx - r},${cy} A${r},${r} 0 0 1 ${cx + r},${cy} Q${cx},${cy + r * 0.5} ${cx - r},${cy}z" fill="#bcbcbc"/><path d="M${cx - r},${cy} Q${cx},${cy + r * 0.5} ${cx + r},${cy}" stroke="#3f3f3f" stroke-width="2.4" fill="none"/></g>` : '');
    return wrap(400, 300, 'ct', 'CT angiography chest', `<ellipse cx="200" cy="150" rx="178" ry="126" fill="#3a3a3a" stroke="#8a8a8a" stroke-width="2"/><ellipse cx="200" cy="150" rx="158" ry="106" fill="none" stroke="#7b7b7b" stroke-width="9"/>
      <path d="M186,58 Q90,50 52,140 Q48,214 110,236 Q168,232 172,170 Q160,110 186,58z" fill="#050505"/><path d="M214,58 Q310,50 348,140 Q352,214 290,236 Q250,232 252,196 Q282,150 258,96 Q236,70 214,58z" fill="#050505"/>${v}
      <rect x="176" y="38" width="48" height="13" rx="6" fill="#ededed"/><circle cx="200" cy="232" r="22" fill="#ededed"/><path d="M184,250 Q200,282 216,250 L208,246 Q200,262 192,246z" fill="#e0e0e0"/><circle cx="200" cy="256" r="6" fill="#3a3a3a"/>
      <path d="M176,96 Q210,84 244,100 Q262,112 300,112 L300,128 Q262,132 244,124 Q226,150 196,140 Q150,150 104,134 L104,120 Q150,128 176,96z" fill="#f4f4f4"/>
      <ellipse cx="140" cy="118" rx="11" ry="13" fill="#f0f0f0"/><circle cx="176" cy="112" r="27" fill="#f7f7f7"/>${flap(176, 112, 27, 35)}<circle cx="246" cy="196" r="17" fill="#f7f7f7"/>${flap(246, 196, 17, -50)}
      ${mark && o.flap ? ring(176, 112, 36, 36) + ring(246, 196, 26, 26) : ''}<text x="20" y="154" font-size="15" font-weight="700" fill="#e9e9e9" font-family="sans-serif">R</text>${tag(300, 290, 'CTA · SIM')}`);
  }
  /* 床邊超音波 */
  function us(kind, mark) {
    const cal = (x1, y1, x2, y2, txt) => `<g stroke="#ffe36e" stroke-width="1.4"><path d="M${x1 - 5},${y1} h10 M${x1},${y1 - 5} v10 M${x2 - 5},${y2} h10 M${x2},${y2 - 5} v10"/><path d="M${x1},${y1} L${x2},${y2}" stroke-dasharray="3 3"/></g><text x="${x2 + 10}" y="${y2 + 4}" font-size="13" fill="#ffe36e" font-family="monospace">${txt}</text>`;
    let s = '';
    if (kind === 'appy') s = `<ellipse cx="200" cy="96" rx="170" ry="26" fill="#8a8a8a" opacity=".5" filter="url(#b6)"/><ellipse cx="200" cy="176" rx="70" ry="58" fill="#d0d0d0" opacity=".55" filter="url(#b6)"/>
      <circle cx="200" cy="176" r="30" fill="#161616"/><circle cx="200" cy="176" r="22" fill="#b9b9b9" filter="url(#b1)"/><circle cx="200" cy="176" r="12" fill="#0b0b0b"/>${cal(170, 176, 230, 176, '0.9 cm')}
      <path d="M40,268 Q200,236 360,268 L360,300 L40,300z" fill="#9a9a9a" opacity=".35" filter="url(#b3)"/>${mark ? ring(200, 176, 46, 42) : ''}`;
    if (kind === 'aorta') s = `<path d="M70,214 Q200,150 316,206 Q330,246 300,262 Q200,230 96,262 Q60,250 70,214z" fill="#050505"/><path d="M84,206 Q200,146 306,196" stroke="#cfcfcf" stroke-width="9" fill="none" filter="url(#b1)" opacity=".8"/>
      <path d="M70,270 Q200,238 320,272 Q200,256 70,284z" fill="#020202"/><path d="M66,290 Q200,262 330,292" stroke="#e2e2e2" stroke-width="6" fill="none" filter="url(#b1)"/>
      <path d="M262,128 Q300,84 356,96 L364,168 Q320,150 298,186 Q268,170 262,128z" fill="#050505" stroke="#c9c9c9" stroke-width="4"/><path d="M276,150 L292,172 M282,144 L300,166" stroke="#e5e5e5" stroke-width="2"/>
      ${cal(302, 100, 336, 162, '4.6 cm')}${mark ? ring(318, 132, 54, 50) + ring(200, 272, 120, 16) : ''}`;
    if (kind === 'hydro') s = `<path d="M40,60 Q200,40 360,70 L360,130 Q200,110 40,128z" fill="#7d7d7d" opacity=".5" filter="url(#b3)"/>
      <g transform="rotate(-18 200 196)"><ellipse cx="200" cy="196" rx="104" ry="54" fill="#6d6d6d" filter="url(#b1)"/><ellipse cx="200" cy="196" rx="66" ry="28" fill="#d6d6d6" filter="url(#b3)"/>
      <g fill="#040404"><ellipse cx="200" cy="198" rx="26" ry="11"/><ellipse cx="160" cy="188" rx="14" ry="9"/><ellipse cx="238" cy="188" rx="14" ry="9"/><ellipse cx="200" cy="178" rx="12" ry="8"/><path d="M168,192 L196,198 M232,192 L206,198 M200,184 V196" stroke="#040404" stroke-width="7"/></g></g>${mark ? ring(200, 196, 70, 36) : ''}`;
    return `<svg viewBox="0 0 400 320" class="vis us" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ultrasound">${FX}<clipPath id="sec"><path d="M200,6 L20,246 Q200,330 380,246z"/></clipPath><rect width="400" height="320" fill="#000"/>
      <g clip-path="url(#sec)"><rect width="400" height="320" fill="#262626"/>${s}<rect width="400" height="320" filter="url(#spk)" opacity=".5"/></g>${tag(14, 310, 'POCUS · SIM')}</svg>`;
  }
  /* 皮膚 */
  function skin(kind, mark) {
    const torso = (x, w, back) => `<path d="M${x + w * 0.18},20 Q${x + w * 0.5},${back ? 4 : 34} ${x + w * 0.82},20 Q${x + w * 1.02},30 ${x + w},90 L${x + w * 0.94},300 L${x + w * 0.06},300 L${x},90 Q${x - w * 0.02},30 ${x + w * 0.18},20z" fill="url(#skn)" stroke="#c99a78" stroke-width="2"/>` +
      (back ? `<path d="M${x + w / 2},40 V290" stroke="#c99a78" stroke-width="2" opacity=".6"/><path d="M${x + w * 0.24},86 q${w * 0.12},22 ${w * 0.2},0 M${x + w * 0.56},86 q${w * 0.1},22 ${w * 0.2},0" stroke="#c99a78" stroke-width="2" fill="none" opacity=".6"/>`
        : `<circle cx="${x + w * 0.3}" cy="122" r="5" fill="#c98a72"/><circle cx="${x + w * 0.7}" cy="122" r="5" fill="#c98a72"/><path d="M${x + w / 2},52 V190" stroke="#d6a98a" stroke-width="1.5" stroke-dasharray="3 6" opacity=".8"/><ellipse cx="${x + w / 2}" cy="244" rx="4" ry="6" fill="#c08a6c"/>`);
    let s = '', defs = '<defs><linearGradient id="skn" x1="0" x2="1"><stop offset="0" stop-color="#eec0a0"/><stop offset=".5" stop-color="#f6d2b6"/><stop offset="1" stop-color="#eabb9a"/></linearGradient><filter id="sb"><feGaussianBlur stdDeviation="4"/></filter></defs>';
    if (kind === 'zoster') {
      const R = rng(42); s = torso(70, 260); let c = '';
      for (let i = 0; i < 7; i++) { const u = i / 6; const cx = 82 + u * 108, cy = 196 - u * 38 + Math.sin(u * 5) * 5; c += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(15 + R() * 6)}" ry="${f1(11 + R() * 4)}" fill="#e2564a" opacity=".55" filter="url(#sb)"/>`; for (let k = 0; k < 7; k++) { const vx = cx + (R() - 0.5) * 24, vy = cy + (R() - 0.5) * 16, r = 2.2 + R() * 2.2; c += `<circle cx="${f1(vx)}" cy="${f1(vy)}" r="${f1(r)}" fill="#f8ecd2" stroke="#b9382f" stroke-width="1"/><circle cx="${f1(vx - r * 0.3)}" cy="${f1(vy - r * 0.3)}" r="${f1(r * 0.3)}" fill="#fff"/>`; } }
      s += c + (mark ? ring(136, 178, 78, 38) + `<path d="M200,52 V290" stroke="#ffd84d" stroke-width="2" stroke-dasharray="6 5"/>` : '') + `<text x="78" y="286" font-size="13" fill="#7a5a48">R</text><text x="314" y="286" font-size="13" fill="#7a5a48">L</text>`;
    } else {
      const patch = (x, y, r) => `<g transform="rotate(${r} ${x + 26} ${y + 20})"><rect x="${x}" y="${y}" width="52" height="40" rx="7" fill="#fffdf4" opacity=".82" stroke="#bfae8c" stroke-width="1.5"/><path d="M${x + 8},${y + 13} h36 M${x + 8},${y + 21} h28 M${x + 8},${y + 29} h20" stroke="#8fa0b8" stroke-width="2.2"/></g>`;
      s = torso(24, 180) + patch(54, 70, -8) + patch(128, 150, 6) + torso(226, 150, 1) + patch(292, 110, 10) + `<text x="96" y="318" font-size="13" fill="#7a5a48" text-anchor="middle">FRONT</text><text x="300" y="318" font-size="13" fill="#7a5a48" text-anchor="middle">BACK</text>` + (mark ? ring(80, 90, 40, 34) + ring(154, 170, 40, 34) + ring(318, 130, 40, 34) : '');
    }
    return `<svg viewBox="0 0 400 324" class="vis skin" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Skin">${defs}<rect width="400" height="324" fill="#e9e3da"/>${s}<text x="392" y="16" font-size="11" fill="#8c7b6c" text-anchor="end">SIM</text></svg>`;
  }

  const V = (OC.VIS = {});
  let uidN = 0; /* 同頁多張圖時 filter/pattern 的 id 不可重複 */
  const uniq = (svg) => { const u = '_' + (++uidN); return svg.replace(/ id="(\w+)"/g, ' id="$1' + u + '"').replace(/url\(#(\w+)\)/g, 'url(#$1' + u + ')'); };
  const memo = {};   // 繪製結果快取(心電圖一張約 100 KB 的路徑字串,重繪時直接取用)
  const def = (id, kind, ans, x, draw) => (V[id] = { kind, ans, x, draw: (m, hr) => { const k = id + (m ? '+' : '') + (hr ? '@' + hr : ''); return uniq(memo[k] || (memo[k] = draw(m, hr))); } });
  for (const id in ECG) def(id, 'ecg', id, null, (m, hr) => ecgSvg(id, m, hr));
  V.e_nsr.x = ['e_inf', 'e_twi', 'e_af']; V.e_tca.x = ['e_stach', 'e_hyperk', 'e_ant']; V.e_tca2.x = ['e_tca', 'e_af', 'e_inf']; V.e_stach.x = ['e_ant', 'e_af', 'e_lvh']; V.e_sbrady.x = ['e_hyperk', 'e_af', 'e_std']; V.e_inf.x = ['e_nsr', 'e_ant', 'e_lvh']; V.e_ant.x = ['e_inf', 'e_lvh', 'e_stach'];
  V.e_lvh.x = ['e_ant', 'e_std', 'e_stach']; V.e_hyperk.x = ['e_ant', 'e_sbrady', 'e_lvh']; V.e_hyperk2.x = ['e_hyperk', 'e_nsr', 'e_ant']; V.e_twi.x = ['e_nsr', 'e_ant', 'e_hyperk']; V.e_std.x = ['e_nsr', 'e_ant', 'e_lvh']; V.e_af.x = ['e_nsr', 'e_stach', 'e_inf'];
  def('x_nl', 'cxr', 'x_nl', ['x_wide', 'x_ptx', 'x_rll'], (m) => cxr({}, m));
  def('x_wide', 'cxr', 'x_wide', ['x_nl', 'x_edema', 'x_ptx'], (m) => cxr({ med: 78, wide: 1 }, m));
  def('x_free', 'cxr', 'x_free', ['x_nl', 'x_rll', 'x_ptx'], (m) => cxr({ free: 1 }, m));
  def('k_nl', 'kub', 'k_nl', ['k_sbo', 'x_free', 'k_stone'], () => kub());
  def('c_nl', 'ct', 'c_nl', ['c_free', 'c_mesen', 'c_stone'], (m) => ctAbd({}, m));
  def('c_appy', 'ct', 'c_appy', ['c_nl', 'c_sbo', 'c_stone'], (m) => ctAbd({ low: 1, appy: 1 }, m));
  def('c_mesen', 'ct', 'c_mesen', ['c_nl', 'c_sbo', 'c_aaa'], (m) => ctAbd({ mesen: 1, seed: 8 }, m));
  def('c_free', 'ct', 'c_free', ['c_nl', 'c_sbo', 'c_mesen'], (m) => ctAbd({ free: 1 }, m));
  def('a_sma', 'ct', 'a_sma', ['a_nl', 'a_dis', 'c_aaa'], (m) => ctAbd({ sma: 1, cta: 1, seed: 8 }, m));
  def('a_nl', 'ct', 'a_nl', ['a_sma', 'a_dis', 'c_aaa'], (m) => ctAbd({ cta: 1 }, m));
  def('h_nl', 'ct', 'h_nl', ['h_ich', 'h_sdh', 'h_mid'], () => ctHead());
  def('t_dis', 'ct', 't_dis', ['t_b', 't_pe', 't_nl'], (m) => ctaChest({ flap: 1 }, m));
  def('t_nl', 'ct', 't_nl', ['t_dis', 't_pe', 't_b'], (m) => ctaChest({}, m));
  def('u_appy', 'us', 'u_appy', ['u_ff', 'u_gs', 'u_none'], (m) => us('appy', m));
  def('u_aorta', 'us', 'u_aorta', ['u_lv', 'u_rv', 'u_none'], (m) => us('aorta', m));
  def('u_hydro', 'us', 'u_hydro', ['u_aaa', 'u_cyst', 'u_none'], (m) => us('hydro', m));
  def('s_zoster', 'skin', 's_zoster', ['s_urt', 's_cell', 's_pet'], (m) => skin('zoster', m));
  def('s_patch', 'skin', 's_patch', ['s_bruise', 's_track', 's_urt'], (m) => skin('patch', m));
  def('u_ff', 'us', 'u_ff', ['u_hydro', 'u_gs', 'u_none'], (m) => us('hydro', m));
  /* AI(MUSE)產生的模擬影像,臨床教師 2026-12-22 同意前三張、12-23 同意後三張;沒有向量版 */
  for (const [id, kind, ans, x] of [['u_tptx', 'us', 'u_ptx', ['u_slide', 'u_blines', 'u_eff']], ['u_apo', 'us', 'u_blines', ['u_alines', 'u_eff', 'u_none']], ['s_nsti', 'skin', 's_nsti', ['s_cell', 's_zoster', 's_pet']],
    ['u_nsti', 'us', 'u_nstf', ['u_cob', 'u_abs', 'u_dvt']], ['s_urtic', 'skin', 's_urt', ['s_cell', 's_pet', 's_zoster']], ['u_gall', 'us', 'u_gs', ['u_chol', 'u_ff', 'u_none']]]) { def(id, kind, ans, x, () => ''); V[id].ai = 1; }
  /* X 光、CT、超音波改用 tools/make-vis.py 合成的點陣影像(assets/vis);病灶標示與量測線仍以向量疊加。
     設 OC.VIS_VECTOR = true 可退回上面的向量示意圖。 */
  const RAS = {
    s_zoster: [800, 600, [[500, 318, 288, 120]], null, '<path d="M196,20 Q206,300 190,580" stroke="#ffd84d" stroke-width="4" stroke-dasharray="12 9" fill="none"/>'], s_patch: [800, 520, [[150, 208, 82, 66], [296, 300, 82, 66], [656, 232, 82, 66]]],
    k_nl: [800, 960], x_nl: [800, 900], x_wide: [800, 900, [[410, 255, 150, 175]]], x_free: [800, 900, [[236, 648, 150, 52]]],
    c_nl: [800, 600], c_appy: [800, 600, [[280, 348, 62, 54]]], c_mesen: [800, 600, [[420, 316, 34, 34], [492, 256, 126, 98]]], c_free: [800, 600, [[400, 130, 224, 42], [334, 256, 46, 36]]],
    a_sma: [800, 600, [[420, 316, 34, 34]]], a_nl: [800, 600], h_nl: [720, 800], t_dis: [800, 600, [[352, 216, 72, 72], [492, 396, 50, 50]]], t_nl: [800, 600],
    u_hydro: [640, 520, [[330, 330, 150, 66]]], u_ff: [640, 520, [[330, 268, 250, 42]]],
    u_appy: [640, 480, [[300, 344, 76, 70]], [[248, 344, 352, 344, '0.9 cm']]], u_aorta: [640, 520, [[504, 210, 124, 104], [240, 404, 230, 30]], [[524, 128, 524, 294, '4.6 cm']]],
    u_tptx: [640, 480, [[320, 392, 285, 68]]], u_apo: [640, 480, [[208, 300, 40, 165], [390, 312, 24, 158], [317, 312, 16, 158]]], s_nsti: [800, 600, [[340, 406, 46, 62], [343, 282, 42, 34], [270, 459, 20, 18]]],
    u_nsti: [640, 480, [[342, 253, 288, 30], [330, 150, 200, 58]]], s_urtic: [800, 600, [[551, 220, 66, 66], [695, 395, 56, 92], [205, 235, 62, 62]]], u_gall: [640, 480, [[330, 232, 80, 36], [332, 370, 60, 100]]]
  };
  const ALT = { skin: 'Skin photograph', kub: 'Abdominal X-ray', cxr: 'Chest X-ray', ct: 'CT', us: 'Ultrasound' };
  OC.VIS_RASTER = Object.keys(RAS);
  for (const id in RAS) {
    const [w, h, marks, cal, extra] = RAS[id]; const vec = V[id].draw; const k = w / 400;
    V[id].draw = (m) => (OC.VIS_VECTOR && !V[id].ai ? vec(m) : `<svg viewBox="0 0 ${w} ${h}" class="vis ras" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${ALT[V[id].kind]}"><rect width="${w}" height="${h}" fill="#000"/><image href="assets/vis/${id}.webp" width="${w}" height="${h}"/>${
      (cal || []).map(([x1, y1, x2, y2, t]) => `<g stroke="#ffe36e" stroke-width="${1.4 * k}"><path d="M${x1 - 7},${y1} h14 M${x1},${y1 - 7} v14 M${x2 - 7},${y2} h14 M${x2},${y2 - 7} v14"/><path d="M${x1},${y1} L${x2},${y2}" stroke-dasharray="4 4"/></g><text x="${x2 + 14}" y="${y2 + 6}" font-size="${13 * k}" fill="#ffe36e" font-family="monospace">${t}</text>`).join('')}${
      V[id].ai ? `<text x="${w - 8 * k}" y="${16 * k}" font-size="${11 * k}" fill="#fff" stroke="#12343b" stroke-width="${3 * k}" paint-order="stroke" text-anchor="end">SIM・AI</text>` : ''}${
      m ? (marks || []).map(([cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#ffd84d" stroke-width="${2.6 * k}" stroke-dasharray="${8 * k} ${6 * k}"/>`).join('') + (extra || '') : ''}</svg>`);
  }
  /* 結果為預設「正常」時使用的影像 */
  OC.VIS_DEFAULT = { ecg: 'e_nsr', cxr: 'x_nl', xr_abd: 'k_nl', ct_head: 'h_nl', ct_abd: 'c_nl', cta_abd: 'a_nl', cta_chest: 't_nl' };
  OC.VKIND = { ecg: ['心電圖', 'ECG'], cxr: ['X 光', 'X-ray'], kub: ['X 光', 'X-ray'], ct: ['電腦斷層', 'CT'], us: ['超音波', 'Ultrasound'], skin: ['皮膚', 'Skin'] };
  /* 選項(正確 + 3 個干擾),順序依 key 固定,切換語言或重繪不會變 */
  OC.visOptions = function (id, key) {
    const v = V[id]; const a = [v.ans].concat(v.x); const R = rng([...String(key)].reduce((n, ch) => n * 31 + ch.charCodeAt(0), 7) + id.length);
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
})();
