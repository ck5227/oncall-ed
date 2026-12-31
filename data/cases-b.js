/* On Call: ED — 病例資料 B:PGY／R／VS 升階考核病例與關卡設定。全部為虛構病例。 */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  const OC = G.OC;
  const h = (id, s, q, a, x) => Object.assign({ id, s, q, a }, x || {});
  const HOME = (l, clue, fix, src) => ({ id: 'home', l, w: { dispo: 'home' }, clue, fix, src });

  /* ───────────── PGY 考核 A:119 意識不清、呼吸慢 ───────────── */
  OC.cases.ams_opioid = {
    fam: 'ams', age: 62, sex: 'M', arrive: '119', cc: ['被太太發現叫不醒、呼吸很慢', 'Found unresponsive by his wife, breathing very slowly'],
    triage: { lv: 1, why: ['GCS 6 合併呼吸抑制(呼吸 6/分、SpO₂ 84%)', 'GCS 6 with respiratory depression (RR 6/min, SpO₂ 84%)'] },
    emt: ['119 交班:62 歲男性,太太發現躺在床上叫不醒。現場 GCS E1V1M4,呼吸 6/分、SpO₂ 84%,給氧後 90%;血壓 104/62、心搏 58。現場血糖 108。瞳孔很小。太太隨後到。',
      'EMS handover: 62-year-old man found unresponsive in bed by his wife. On scene GCS E1V1M4, RR 6/min, SpO₂ 84% rising to 90% on oxygen; BP 104/62, HR 58. Scene glucose 108. Pupils very small. His wife is following.'],
    course: [
      { v: { sbp: 104, dbp: 62, hr: 58, rr: 6, spo2: 84, t: 36.2, gcs: 6, pain: 0 } },
      { w: { any: ['o2'] }, v: { spo2: 89 } },
      { w: { any: ['bvm', 'intubate'] }, v: { spo2: 96, rr: 12 } },
      { w: { since: { ids: ['naloxone'], m: 2 } }, v: { rr: 14, gcs: 13, spo2: 97, hr: 76 } },
      { w: { since: { ids: ['naloxone'], m: 40 }, notDone: ['naloxone_inf', 'intubate'] }, v: { rr: 8, gcs: 9, spo2: 89 } },
      { w: { t: 12, notDone: ['bvm', 'intubate', 'naloxone'] }, v: { spo2: 78, hr: 44, sbp: 84, dbp: 50 } }
    ],
    events: [
      { id: 'wife', w: { t: 20 }, alert: 1, say: ['(太太到院)他這幾天痛到都沒辦法睡……', '(Wife arrives) He\'s been in so much pain he couldn\'t sleep the last few days…'] },
      { id: 'crash', w: { t: 12, notDone: ['bvm', 'intubate', 'naloxone'] }, alert: 1, say: ['(護理師)醫師!SpO₂ 掉到 78,心跳在慢!', '(Nurse) Doctor! SpO₂ is down to 78 and the heart rate is dropping!'] },
      { id: 'resed', w: { since: { ids: ['naloxone'], m: 40 }, notDone: ['naloxone_inf', 'intubate'] }, alert: 1, say: ['(護理師)病人又叫不太醒,呼吸剩 8 下。', '(Nurse) He\'s hard to rouse again, and his breathing is down to 8.'] }
    ],
    hx: [
      h('emt_glu', 'emt', ['確認一下,現場血糖是?', 'To confirm: the scene glucose was?'], ['108,到院前五分鐘測的。', '108, measured five minutes before arrival.'], { k: 1, imp: ['已知血糖正常:低血糖已排除,可直接處理呼吸', 'Known normal glucose: hypoglycemia excluded, go straight to breathing'] }),
      h('scene', 'emt', ['現場有藥物、針具或酒嗎?', 'Any drugs, needles or alcohol on scene?'], ['床頭有安眠藥的藥排,沒有針具、沒有酒。', 'A blister pack of sleeping pills on the nightstand. No needles, no alcohol.'], { k: 1 }),
      h('pt', 'pt', ['先生!聽得到嗎?', 'Sir! Can you hear me?'], ['(無反應)', '(No response)']),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'],
        ['口腔癌術後、慢性疼痛,疼痛門診開立 fentanyl 貼片 25 mcg/h 每 72 小時、morphine 速效錠需要時、zolpidem。無藥物過敏。', 'Oral cancer post-resection with chronic pain; pain clinic prescribes fentanyl patch 25 mcg/h every 72 h, immediate-release morphine as needed, zolpidem. No drug allergies.'],
        { k: 1, imp: ['貼片為持續釋放來源:要找到並移除,且 naloxone 作用時間較短', 'A patch is a continuing source: find and remove it; naloxone will wear off sooner than the opioid'] }),
      h('wife', 'fam', ['(太太)他最近的藥是怎麼用的?', '(Wife) How has he been using his medications lately?'],
        ['昨天痛到受不了,自己多貼了兩片,晚上又吃了安眠藥,還用電毯熱敷。', 'Yesterday the pain was unbearable, so he put on two extra patches, took his sleeping pill that night, and used an electric blanket on top.'],
        { k: 1, w: { t: 20 }, imp: ['多片貼片+加熱+鎮靜藥:預期再度鎮靜,需監測床位', 'Multiple patches + heat + sedative: expect re-sedation; needs a monitored bed'] })
    ],
    pe: {
      gen: [{ f: ['無反應,嘴唇發紺,呼吸淺慢約 6/分', 'Unresponsive, cyanotic lips, shallow slow breathing about 6/min'], abn: 1, k: 1 },
        { w: { since: { ids: ['naloxone'], m: 2 } }, f: ['可睜眼對答,呼吸約 14/分,略躁動', 'Opens eyes and answers; breathing about 14/min; slightly agitated'] },
        { w: { since: { ids: ['naloxone'], m: 40 }, notDone: ['naloxone_inf', 'intubate'] }, f: ['再度嗜睡,呼吸約 8/分', 'Drowsy again, breathing about 8/min'], abn: 1, k: 1 }],
      heent: [{ f: ['雙側瞳孔針尖狀約 1 mm;頭部無外傷', 'Pinpoint pupils about 1 mm bilaterally; no head trauma'], abn: 1, k: 1, imp: ['針尖瞳孔+呼吸抑制:鴉片類中毒症候群', 'Pinpoint pupils + respiratory depression: opioid toxidrome'] }],
      chest: [{ f: ['呼吸淺慢,雙側呼吸音對稱、無囉音', 'Slow shallow breathing; symmetric breath sounds, no rales'], abn: 1 }],
      skin: [{ f: ['前胸與上背共 3 片 fentanyl 貼片;無針孔', 'Three fentanyl patches on the chest and upper back; no needle marks'], abn: 1, k: 1, imp: ['立即移除貼片並清潔皮膚', 'Remove the patches and clean the skin now'] }],
      neuro: [{ f: ['GCS E1V1M4,四肢對痛刺激對稱回縮', 'GCS E1V1M4; symmetric withdrawal to pain'], abn: 1 },
        { w: { since: { ids: ['naloxone'], m: 2 } }, f: ['GCS 13,四肢活動對稱', 'GCS 13, symmetric limb movement'] }]
    },
    res: {
      poc_glu: [{ r: ['血糖 112 mg/dL', 'Glucose 112 mg/dL'] }],
      vbg: [{ r: ['pH 7.21、pCO₂ 72 mmHg、乳酸 1.8', 'pH 7.21, pCO₂ 72 mmHg, lactate 1.8'], abn: 1, k: 1 },
        { w: { any: ['naloxone', 'intubate', 'bvm'] }, r: ['pH 7.33、pCO₂ 48 mmHg', 'pH 7.33, pCO₂ 48 mmHg'] }],
      ecg: [{ r: ['竇性心搏過緩 56/分,QTc 正常', 'Sinus bradycardia 56/min, normal QTc'] }],
      tox: [{ r: ['酒精未檢出;尿液鴉片類陽性、苯二氮平類陽性', 'Ethanol undetectable; urine opiates positive, benzodiazepines positive'], abn: 1 }]
    },
    consult: {
      icu: [{ r: ['加護病房:可以收。請持續監測,若 naloxone 需要反覆給就上輸注,我們 30 分鐘內有床。', 'ICU: We can take him. Keep him monitored; if he needs repeated naloxone, start an infusion. Bed in 30 minutes.'] }],
      tox: [{ r: ['毒物科:貼片移除後皮下仍有藥物蓄積,建議監測至少到再度鎮靜風險過去;必要時 naloxone 輸注。', 'Toxicology: A skin depot remains after patch removal. Monitor at least until the re-sedation risk has passed; naloxone infusion if needed.'] }]
    },
    dxOpts: ['opioid', 'bzd', 'hypo', 'ich', 'stroke', 'sepsis', 's_tox', 's_ams'],
    esc: [
      { id: 'rr', ok: 1, t: ['呼吸 <10/分或 SpO₂ <92% → 輔助通氣、再給 naloxone 並通知醫師', 'RR <10/min or SpO₂ <92% → assist ventilation, repeat naloxone, notify physician'] },
      { id: 'gcs', ok: 1, t: ['意識再度變差 → 檢查是否有殘留貼片並考慮輸注', 'Declining consciousness → check for remaining patches, consider infusion'] },
      { id: 'awake', ok: 0, t: ['病人清醒要求離院即可辦理出院', 'Discharge as soon as the patient is awake and asks to leave'] }
    ],
    nextOk: ['vbg'],
    sbar: ['62 歲男性,口腔癌慢性疼痛使用 fentanyl 貼片,自行加貼並併用安眠藥;到院 GCS 6、呼吸 6/分、針尖瞳孔。已輔助通氣、給 naloxone、移除 3 片貼片;預期再度鎮靜,需監測床位。',
      '62-year-old man on fentanyl patches for cancer pain who applied extra patches and took a hypnotic. On arrival GCS 6, RR 6, pinpoint pupils. Ventilation assisted, naloxone given, three patches removed. Re-sedation is expected; he needs a monitored bed.'],
    rules: {
      dx: { core: ['opioid'], syn: ['s_tox'], must: ['opioid'], confirm: { or: [{ done: 'pe:skin' }, { done: 'naloxone' }, { done: 'pe:heent' }] }, verify: { any: ['ord:naloxone', 'ord:tox'] } },
      tx: [
        { l: ['先支持通氣(袋瓣罩或插管)', 'Ventilation supported first (BVM or intubation)'], w: { any: ['bvm', 'intubate'] }, src: 'R8', why: ['呼吸抑制時通氣優先於解毒劑', 'In respiratory depression, ventilation takes priority over the antidote'] },
        { l: ['逆轉呼吸抑制:naloxone,或以插管作為確定呼吸道', 'Respiratory depression reversed: naloxone, or definitive airway by intubation'], w: { any: ['naloxone', 'intubate'] }, src: 'R8', why: ['兩種途徑皆有依據', 'Both pathways are supported'] },
        { l: ['找到並移除貼片', 'Patches found and removed'], w: { done: 'remove_patch' }, src: 'R23', why: ['立即移除貼片以去除持續吸收來源;移除後仍需監測(最長 24 小時)', 'Remove patches immediately to stop continued absorption; monitoring is still needed afterward (up to 24 hours)'] },
        { l: ['確認血糖(採用 119 數值或自行測量)', 'Glucose confirmed (EMS value or own measurement)'], w: { or: [{ done: 'hx:emt_glu' }, { done: 'poc_glu' }] }, src: 'R7', why: ['低血糖需先排除;已知數值不必重複', 'Hypoglycemia must be excluded; a known value need not be repeated'] },
        { l: ['通氣支持於到院 5 分鐘內開始', 'Ventilatory support started within 5 minutes of arrival'], w: { or: [{ within: { bvm: 5 } }, { within: { intubate: 5 } }] }, src: 'R8', st: 'pending', why: ['時間門檻為本遊戲設定,待審', 'Time threshold is a game setting: pending review'] }
      ],
      re: [
        { l: ['處置後重新評估呼吸與意識', 'Breathing and consciousness reassessed after treatment'], w: { re: { what: ['vit', 'pe:gen', 'pe:neuro'], after: ['naloxone', 'intubate'] } }, src: 'R8', why: ['確認逆轉有效,並作為再度鎮靜的比較基準', 'Confirms reversal and gives a baseline for detecting re-sedation'] },
        { l: ['連續監測', 'Continuous monitoring in place'], w: { done: 'monitor' }, src: 'R8', why: ['Naloxone 作用時間短於貼片型 fentanyl', 'Naloxone is shorter-acting than transdermal fentanyl'] }
      ],
      resp: [{ ok: ['partial'] }],
      dispo: [{ ok: ['icu', 'obs'] }],
      crit: [HOME(['Naloxone 後清醒即返家(長效來源仍在)', 'Discharged once awake after naloxone (long-acting source remains)'], ['hx:chart', 'pe:skin'], ['病歷上的 fentanyl 貼片在到院時即可查到', 'The fentanyl patch prescription was in the chart from arrival'], 'R8')]
    }
  };

  /* ───────────── PGY 考核 B:撕裂樣胸痛 ───────────── */
  OC.cases.cp_dissection = {
    fam: 'cp', age: 63, sex: 'M', arrive: 'walk', cc: ['突發劇烈胸痛痛到背後 30 分鐘', 'Sudden severe chest pain through to the back for 30 minutes'],
    triage: { lv: 2, why: ['重度中樞性疼痛(9/10)合併血壓 188/104', 'Severe central pain (9/10) with BP 188/104'] },
    course: [
      { v: { sbp: 188, dbp: 104, hr: 102, rr: 20, spo2: 97, t: 36.6, gcs: 15, pain: 9 } },
      { w: { since: { ids: ['opioid'], m: 8 } }, v: { pain: 5, hr: 96 } },
      { w: { since: { ids: ['bb'], m: 10 } }, v: { hr: 72, sbp: 128, dbp: 76 } },
      { w: { t: 80, notDone: ['bb'] }, v: { pain: 10, sbp: 204, dbp: 112, hr: 112 } },
      { w: { since: { ids: ['heparin'], m: 15 } }, v: { sbp: 88, dbp: 54, hr: 126, pain: 9 } }
    ],
    events: [
      { id: 'tamponade', w: { since: { ids: ['heparin'], m: 15 } }, alert: 1, say: ['(護理師)醫師,血壓掉到 88/54,頸靜脈鼓起來了!', '(Nurse) Doctor, BP has dropped to 88/54 and his neck veins are bulging!'] },
      { id: 'worse', w: { t: 80, notDone: ['bb'] }, alert: 1, say: ['痛……又更痛了,整個背都在痛!', 'It\'s… getting worse. My whole back hurts!'] }
    ],
    hx: [
      h('onset', 'pt', ['痛是怎麼開始的?', 'How did the pain start?'],
        ['突然的!一開始就是最痛,像被撕開,從胸口穿到背後。', 'Suddenly! It was the worst right from the start, like being torn apart, from my chest straight through to my back.'],
        { k: 1, imp: ['突發、起始即最痛、撕裂性:主動脈剝離高風險特徵,抗血栓藥物先暫緩', 'Abrupt, maximal at onset, tearing: high-risk features for dissection; hold antithrombotics'] }),
      h('move', 'pt', ['痛的位置有移動嗎?', 'Has the pain moved?'], ['現在跑到背中間,還往下。', 'Now it\'s in the middle of my back and going down.'], { k: 1 }),
      h('neuro', 'pt', ['手腳有麻或沒力嗎?有昏倒嗎?', 'Any numbness or weakness? Did you pass out?'], ['左手剛剛麻了一下,現在好了。沒有昏倒。', 'My left hand went numb for a bit, but it\'s okay now. I didn\'t pass out.'], { k: 1 }),
      h('htn', 'pt', ['血壓藥有在吃嗎?', 'Are you taking your blood pressure medication?'], ['三個月沒吃了,覺得沒怎樣。', 'I stopped three months ago. I felt fine.'], { k: 1 }),
      h('chart', 'chart', ['查閱:病歷與檢查紀錄', 'Review: record and past studies'],
        ['高血壓;去年心臟超音波:主動脈根部擴張 4.3 公分,建議追蹤未回診。無藥物過敏。', 'Hypertension; echocardiogram last year: aortic root dilated at 4.3 cm, follow-up advised but not attended. No drug allergies.'],
        { k: 1, imp: ['已知主動脈擴張:剝離事前機率更高', 'Known aortic dilatation raises pre-test probability of dissection further'] }),
      h('fam', 'pt', ['家人有心臟或血管的病嗎?', 'Any heart or blood-vessel disease in the family?'], ['我哥五十歲突然走了,不知道什麼原因。', 'My brother died suddenly at fifty. Nobody knew why.'])
    ],
    pe: {
      gen: [{ f: ['痛苦面容、冒冷汗、坐立不安', 'In distress, diaphoretic, restless'], abn: 1 }],
      ext: [{ f: ['右臂血壓 188/104、左臂 152/90;左側橈動脈較弱', 'BP right arm 188/104, left arm 152/90; weaker left radial pulse'], abn: 1, k: 1, imp: ['雙臂血壓差 >20 mmHg:直接安排主動脈 CTA', 'Arm BP differential >20 mmHg: go straight to aortic CTA'] }],
      heart: [{ f: ['胸骨右緣舒張期雜音', 'Diastolic murmur at the right sternal border'], abn: 1, k: 1 }],
      chest: [{ f: ['呼吸音清晰', 'Clear breath sounds'] }],
      neuro: [{ f: ['目前無局部神經學缺損', 'No focal deficit at present'] }]
    },
    res: {
      ecg: [{ r: ['竇性心搏過速,左心室肥大合併 strain,無 ST 段上升', 'Sinus tachycardia, LVH with strain, no ST elevation'], k: 1, imp: ['無 STEMI:不支持立即走導管室', 'No STEMI: does not support going straight to the cath lab'] }],
      cxr: [{ r: ['縱膈變寬,主動脈弓輪廓不清', 'Widened mediastinum, indistinct aortic knob'], abn: 1, k: 1 }],
      trop: [{ r: ['hs-cTnT 9 ng/L', 'hs-cTnT 9 ng/L'] }],
      pocus: [{ r: ['主動脈根部約 4.6 公分,少量心包膜積液', 'Aortic root about 4.6 cm; small pericardial effusion'], abn: 1, k: 1 }],
      cta_chest: [{ r: ['Stanford A 型主動脈剝離,自升主動脈延伸至降主動脈;少量心包膜積液,無肺栓塞', 'Stanford type A aortic dissection from the ascending to the descending aorta; small pericardial effusion; no pulmonary embolism'], abn: 1, k: 1 }]
    },
    consult: {
      cvs: [
        { r: ['心臟血管外科:請儘快完成 CTA,先止痛並控制心率血壓;血行動力不穩就直接叫我到場。', 'CV surgery: Get the CTA done as fast as possible; give analgesia and control heart rate and BP meanwhile. If he becomes unstable, call me to the bedside.'] },
        { w: { done: 'seen:cta_chest' }, r: ['心臟血管外科:A 型剝離,緊急手術。請備血,繼續控制心率與血壓,不要給抗凝血劑,直接送開刀房。', 'CV surgery: Type A dissection: emergency surgery. Cross-match blood, keep controlling heart rate and BP, no anticoagulation, and send him straight to the OR.'] }
      ],
      cv: [{ r: ['心臟內科:心電圖沒有 STEMI,這個表現請先排除主動脈剝離,不建議現在給抗凝。', 'Cardiology: No STEMI on the ECG. With this presentation, exclude aortic dissection first; I wouldn\'t anticoagulate now.'] }]
    },
    dxOpts: ['dissection', 'stemi', 'nstemi', 'pe', 'pericarditis', 'msk', 's_cp'],
    esc: [
      { id: 'bp', ok: 1, t: ['收縮壓 <90、新的神經學症狀或疼痛再加劇 → 立即通知醫師與外科', 'SBP <90, new neurological symptoms or worsening pain → notify physician and surgery at once'] },
      { id: 'hr', ok: 1, t: ['心率 >80 或收縮壓 >120 → 調整靜脈降壓藥物', 'HR >80 or SBP >120 → titrate IV agents'] },
      { id: 'walk', ok: 0, t: ['疼痛改善後可讓病人下床走動', 'Patient may walk once pain improves'] }
    ],
    nextOk: ['cta_chest'],
    sbar: ['63 歲男性,突發撕裂樣胸痛穿到背後,血壓 188/104、雙臂壓差 36 mmHg,舒張期雜音,X 光縱膈變寬;高度懷疑主動脈剝離,已止痛並以乙型阻斷劑控制心率,CTA 進行中,已聯絡心臟血管外科。',
      '63-year-old man with sudden tearing chest pain through to the back; BP 188/104 with a 36 mmHg arm differential, a diastolic murmur, and a widened mediastinum on X-ray. High suspicion for aortic dissection. Analgesia given, heart rate controlled with a beta-blocker, CTA under way, CV surgery contacted.'],
    rules: {
      dx: { core: ['dissection'], syn: ['s_cp'], must: ['dissection'], confirm: { done: 'seen:cta_chest' }, verify: { any: ['ord:cta_chest'] } },
      tx: [
        { l: ['接診後 10 分鐘內完成心電圖', 'ECG within 10 minutes of first contact'], w: { within: { ecg: 10 } }, src: 'R2', why: ['所有急性胸痛皆須先排除 STEMI', 'Every acute chest pain needs STEMI excluded first'] },
        { l: ['給予靜脈止痛', 'IV analgesia given'], w: { any: ['opioid'] }, src: 'R4', why: ['疼痛控制可降低交感張力', 'Pain control lowers sympathetic drive'] },
        { l: ['以靜脈乙型阻斷劑控制心率與血壓', 'Heart rate and BP controlled with an IV beta-blocker'], w: { done: 'bb' }, src: 'R4', why: ['降低主動脈壁剪力(anti-impulse)', 'Reduces aortic wall shear stress (anti-impulse therapy)'] },
        { l: ['安排主動脈 CTA', 'Aortic CTA ordered'], w: { done: 'ord:cta_chest' }, src: 'R4', why: ['高風險特徵時直接做確診影像', 'High-risk features warrant definitive imaging directly'] },
        { l: ['聯絡心臟血管外科', 'CV surgery contacted'], w: { done: 'consult:cvs' }, src: 'R4', why: ['A 型剝離為外科急症', 'Type A dissection is a surgical emergency'] },
        { l: ['達成心率 60–80、收縮壓 <120 目標', 'Targets reached: HR 60–80, SBP <120'], w: { since: { ids: ['bb'], m: 10 } }, src: 'R4', st: 'pending', why: ['數值目標待急診醫師覆核', 'Numerical targets pending emergency-physician review'] }
      ],
      re: [{ l: ['降壓後重測生命徵象或已上監測', 'Vitals rechecked after rate/BP control, or monitoring in place'], w: { or: [{ re: { what: 'vit', after: ['bb'] } }, { done: ['monitor', 'bb'] }] }, src: 'R4', why: ['確認治療達標且未過度降壓', 'Confirms targets are met without overshooting'] }],
      resp: [{ w: { done: 'heparin' }, ok: ['worse'] }, { ok: ['partial'] }],
      dispo: [{ ok: ['proc', 'icu', 'transfer'] }],
      crit: [
        { id: 'heparin', l: ['高度懷疑主動脈剝離時給予抗凝血劑', 'Anticoagulation given with high suspicion of aortic dissection'], w: { done: 'heparin' }, clue: ['hx:onset', 'pe:ext', 'seen:cxr'], fix: ['問到「突發、撕裂樣、穿到背後」時即應暫緩抗血栓藥物', 'Antithrombotics should be held from the moment "sudden, tearing, through to the back" is elicited'], src: 'R4' },
        HOME(['未排除主動脈剝離即返家', 'Discharged before aortic dissection was excluded'], ['hx:onset', 'pe:ext'], ['檢傷的疼痛特徵與血壓已足以否決返家', 'The triage pain description and BP alone rule out discharge'], 'R4')
      ]
    }
  };

  /* ───────────── R 考核 A:急症 = 不典型 STEMI ───────────── */
  OC.cases.cp_stemi = {
    fam: 'cp', age: 66, sex: 'F', arrive: '119', cc: ['上腹悶、想吐、冒冷汗 1 小時', 'Epigastric discomfort, nausea and sweating for 1 hour'],
    triage: { lv: 2, why: ['冒冷汗合併心搏過速,糖尿病病人不典型胸悶', 'Diaphoresis with tachycardia; atypical chest discomfort in a diabetic'] },
    emt: ['119 交班:66 歲女性,糖尿病,晚餐後上腹悶、想吐、全身冒冷汗。血壓 104/66、心搏 108、SpO₂ 95%。車上無 12 導程。',
      'EMS handover: 66-year-old diabetic woman with epigastric discomfort, nausea and drenching sweat after dinner. BP 104/66, HR 108, SpO₂ 95%. No 12-lead available in the ambulance.'],
    course: [
      { v: { sbp: 104, dbp: 66, hr: 108, rr: 22, spo2: 95, t: 36.4, gcs: 15, pain: 5 } },
      { w: { t: 50, notDone: ['consult:cv'] }, v: { sbp: 84, dbp: 52, hr: 122, spo2: 91 } }
    ],
    events: [{ id: 'shock', w: { t: 50, notDone: ['consult:cv'] }, alert: 1, say: ['(護理師)3 床血壓 84/52,人越來越喘!', '(Nurse) Bed 3 BP is 84/52 and she\'s getting more breathless!'] }],
    hx: [
      h('sx', 'pt', ['哪裡不舒服?', 'What\'s bothering you?'], ['胃這邊悶悶脹脹的,很想吐,一直流汗,我以為是吃壞肚子。', 'It\'s tight and bloated up here in my stomach. I feel sick and can\'t stop sweating. I thought it was something I ate.'], { k: 1, imp: ['糖尿病女性的「胃不舒服+冒冷汗」要當作 ACS 等同症狀', '"Upset stomach + sweating" in a diabetic woman is an ACS equivalent'] }),
      h('chart', 'chart', ['查閱:病歷、用藥與過敏', 'Review: record, medications & allergies'], ['糖尿病 15 年、高血脂;無 aspirin 過敏、無出血病史。', 'Diabetes for 15 years, hyperlipidemia; no aspirin allergy, no bleeding history.'], { k: 1 }),
      h('emt', 'emt', ['路上有變化嗎?', 'Any change en route?'], ['一直在冒汗,血壓差不多。', 'Sweating the whole way; BP about the same.'])
    ],
    pe: {
      gen: [{ f: ['蒼白、全身濕冷', 'Pale, cold and clammy'], abn: 1, k: 1 }],
      abd: [{ f: ['上腹無壓痛,腹部柔軟', 'No epigastric tenderness; soft abdomen'], k: 1, imp: ['「胃痛」卻無壓痛:病灶不在腹部', '"Stomach pain" without tenderness: the problem is not in the abdomen'] }],
      chest: [{ f: ['雙側肺底少許囉音', 'Faint bibasilar rales'], abn: 1 }]
    },
    res: {
      ecg: [{ r: ['V2–V4 ST 段上升 3 mm → 前壁 STEMI', 'ST elevation 3 mm in V2–V4 → anterior STEMI'], abn: 1, k: 1 }],
      trop: [{ r: ['hs-cTnT 148 ng/L', 'hs-cTnT 148 ng/L'], abn: 1 }],
      poc_glu: [{ r: ['血糖 236 mg/dL', 'Glucose 236 mg/dL'], abn: 1 }]
    },
    consult: { cv: [{ r: ['心臟內科:請先完成並判讀心電圖再告訴我。', 'Cardiology: Please get and read the ECG first, then tell me.'] }, { w: { done: 'seen:ecg' }, r: ['心臟內科:前壁 STEMI,啟動導管室。Aspirin 先給,再加 ticagrelor 或 clopidogrel 的負荷劑量,病人直接上來。', 'Cardiology: Anterior STEMI. Activating the cath lab; give aspirin, load ticagrelor or clopidogrel, and send her straight up.'] }] },
    dxOpts: ['stemi', 'nstemi', 'age', 'pancreatitis', 'gerd', 'dka', 's_acs'],
    esc: [
      { id: 'hemo', ok: 1, t: ['收縮壓 <90 或喘加劇 → 立即通知醫師', 'SBP <90 or worsening dyspnea → notify physician at once'] },
      { id: 'vf', ok: 1, t: ['監測器出現心室心律不整 → 立即去顫準備', 'Ventricular arrhythmia on monitor → prepare to defibrillate at once'] },
      { id: 'eat', ok: 0, t: ['想吐改善後可先進食', 'May eat once nausea settles'] }
    ],
    sbar: ['66 歲糖尿病女性,上腹悶、冒冷汗 1 小時,ECG 前壁 STEMI,已給 aspirin 與第二種抗血小板藥並啟動導管室。', '66-year-old diabetic woman with 1 hour of epigastric discomfort and diaphoresis; ECG shows anterior STEMI. Aspirin and a second antiplatelet given, and the cath lab activated.'],
    rules: {
      dx: { core: ['stemi'], syn: ['s_acs'], must: ['stemi'], confirm: { done: 'seen:ecg' }, verify: { any: ['ord:ecg'] } },
      tx: [
        { l: ['到院 10 分鐘內完成心電圖', 'ECG within 10 minutes of arrival'], w: { within: { ecg: 10 } }, src: 'R2', why: ['多床情境下仍須先辨識時間依賴的急症', 'Even with several beds, the time-critical patient comes first'] },
        { l: ['給予 aspirin', 'Aspirin given'], w: { done: 'asa' }, src: 'R3', why: ['無禁忌', 'No contraindication'] },
        { l: ['聯絡心臟內科啟動導管室', 'Cardiology called to activate the cath lab'], w: { done: 'consult:cv' }, src: 'R3', why: ['再灌流為時間依賴', 'Reperfusion is time-dependent'] }
      ],
      re: [{ l: ['上監測或處置後重測生命徵象', 'Monitoring in place or vitals rechecked after treatment'], w: { or: [{ done: 'monitor' }, { re: { what: 'vit', after: ['asa'] } }] }, src: 'R3', why: ['前壁梗塞可快速惡化', 'Anterior MI can deteriorate quickly'] }],
      resp: [{ ok: ['worse', 'partial'] }], dispo: [{ ok: ['proc'] }],
      crit: [HOME(['以腸胃炎診斷返家', 'Discharged as gastroenteritis'], ['hx:sx', 'pe:abd'], ['檢傷的冒冷汗+糖尿病即應做心電圖', 'Diaphoresis plus diabetes at triage already called for an ECG'], 'R2')]
    }
  };

  /* R 考核 A:輕症床 1 = 高血鉀報告回來 */
  OC.cases.l_hyperk = {
    fam: 'misc', age: 70, sex: 'M', arrive: 'walk', cc: ['全身無力 1 天(前一班抽血待報告)', 'Generalized weakness for 1 day (labs pending from the previous shift)'],
    triage: { lv: 3, why: ['無力,生命徵象穩定', 'Weakness, stable vital signs'] },
    pre: { orders: [['chem', -38]], hx: ['chart'] },
    course: [{ v: { sbp: 152, dbp: 86, hr: 58, rr: 18, spo2: 97, t: 36.5, gcs: 15, pain: 0 } },
      { w: { t: 110, notDone: ['ca_gluc'] }, v: { hr: 38, sbp: 88, dbp: 50 } }],
    events: [{ id: 'brady', w: { t: 110, notDone: ['ca_gluc'] }, alert: 1, say: ['(護理師)1 床心跳剩 38!', '(Nurse) Bed 1 heart rate is down to 38!'] }],
    hx: [
      h('chart', 'chart', ['查閱:病歷與用藥', 'Review: record and medications'], ['末期腎病,每週一三五血液透析;用藥含 spironolactone。', 'End-stage renal disease on hemodialysis Mon/Wed/Fri; medications include spironolactone.'], { k: 1 }),
      h('hd', 'pt', ['這禮拜有去洗腎嗎?', 'Did you go to dialysis this week?'], ['禮拜三颱風沒去,禮拜五也沒去。', 'I skipped Wednesday because of the typhoon, and Friday too.'], { k: 1, imp: ['漏洗兩次:高血鉀事前機率高,不必等報告就該做心電圖', 'Two missed sessions: high pre-test probability of hyperkalemia; get an ECG without waiting for labs'] })
    ],
    pe: { gen: [{ f: ['虛弱但清醒', 'Weak but alert'] }], ext: [{ f: ['左前臂動靜脈瘻管震顫良好;雙下肢輕度水腫', 'Good thrill over left forearm AV fistula; mild bilateral leg edema'], abn: 1 }], heart: [{ f: ['心搏過緩約 56/分', 'Bradycardic ~56/min'], abn: 1 }] },
    res: {
      chem: [{ r: ['K 6.8 mmol/L、Cr 9.4、Na 134(檢體無溶血)', 'K 6.8 mmol/L, Cr 9.4, Na 134 (non-hemolyzed)'], abn: 1, k: 1, imp: ['立即心電圖;有變化先給鈣', 'ECG now; calcium first if changes present'] }],
      ecg: [{ r: ['T 波高尖、PR 延長、QRS 寬 145 ms', 'Peaked T waves, prolonged PR, QRS 145 ms'], abn: 1, k: 1 }, { w: { since: { ids: ['ca_gluc'], m: 3 } }, r: ['QRS 變窄至 110 ms,T 波仍高', 'QRS narrowed to 110 ms; T waves still tall'] }],
      poc_glu: [{ r: ['血糖 118 mg/dL', 'Glucose 118 mg/dL'] }]
    },
    consult: { nephro: [{ r: ['腎臟科:安排緊急血液透析,透析室 40 分鐘後可上機;先給鈣和 insulin。', 'Nephrology: Arranging emergency hemodialysis; machine ready in 40 minutes. Give calcium and insulin first.'] }] },
    dxOpts: ['hyperk', 'weak', 'stroke', 'sepsis', 'nstemi'],
    esc: [{ id: 'hr', ok: 1, t: ['心搏 <45 或 QRS 再變寬 → 再給鈣並通知醫師', 'HR <45 or QRS widening again → repeat calcium and notify physician'] }, { id: 'glu', ok: 1, t: ['Insulin 後每小時測血糖', 'Hourly glucose after insulin'] }, { id: 'k', ok: 0, t: ['等下一次常規抽血再追蹤鉀', 'Recheck potassium with the next routine labs'] }],
    sbar: ['70 歲洗腎病人漏洗兩次,K 6.8 合併 QRS 變寬;已給鈣與 insulin,腎臟科安排緊急透析。', '70-year-old dialysis patient who missed two sessions; K 6.8 with QRS widening. Calcium and insulin given; nephrology arranging emergency dialysis.'],
    rules: {
      dx: { core: ['hyperk'], syn: [], must: [] },
      tx: [
        { l: ['簽收鉀離子報告後完成心電圖', 'ECG obtained once the potassium result is acknowledged'], w: { done: ['seen:chem', 'ecg'] }, src: 'R10', why: ['心電圖決定是否需要立即穩定心肌', 'The ECG decides whether membrane stabilization is needed now'] },
        { l: ['靜脈鈣劑(心電圖有變化)', 'IV calcium (ECG changes present)'], w: { done: 'ca_gluc' }, src: 'R10', why: ['穩定心肌細胞膜', 'Stabilizes the cardiac membrane'] },
        { l: ['使鉀離子移入細胞(insulin+葡萄糖)', 'Potassium shifted into cells (insulin + dextrose)'], w: { done: 'insulin_glu' }, src: 'R10', why: ['鈣不會降低血鉀。治療前血糖 <126 mg/dL 時,insulin 後要密切測血糖,可考慮續滴 10% 葡萄糖', 'Calcium does not lower potassium. If pre-treatment glucose is <126 mg/dL, monitor glucose closely after insulin and consider a 10% dextrose infusion'] },
        { l: ['聯絡腎臟科安排透析', 'Nephrology contacted for dialysis'], w: { done: 'consult:nephro' }, src: 'R10', why: ['末期腎病的確定治療', 'Definitive treatment in ESRD'] }
      ],
      re: [{ l: ['給鈣後重做心電圖或已上監測', 'ECG repeated after calcium, or monitoring in place'], w: { or: [{ re: { what: 'ecg', after: ['ca_gluc'] } }, { done: ['monitor', 'ca_gluc'] }] }, src: 'R10', why: ['鈣的效果僅 30–60 分鐘', 'Calcium lasts only 30–60 minutes'] }],
      resp: [{ ok: ['partial'] }], dispo: [{ ok: ['proc', 'icu'] }],
      crit: [HOME(['高血鉀合併心電圖變化卻返家', 'Discharged with hyperkalemia and ECG changes'], ['seen:chem'], ['報告回來時即可修正', 'Correctable as soon as the result returned'], 'R10')]
    }
  };

  /* R 考核 A:輕症床 2 = 腎絞痛止痛後,可安全返家 */
  OC.cases.l_renal = {
    fam: 'misc', age: 38, sex: 'M', arrive: 'walk', cc: ['左腰痛(已止痛,尿液與超音波待確認)', 'Left flank pain (analgesia given; urinalysis and ultrasound to be reviewed)'],
    triage: { lv: 3, why: ['重度疼痛 8/10,生命徵象穩定', 'Severe pain 8/10, stable vital signs'] },
    pre: { orders: [['ketorolac', -30], ['ua', -45], ['pocus', -25], ['chem', -50]], hx: ['hpi'], seen: ['chem'] },
    course: [{ v: { sbp: 132, dbp: 80, hr: 82, rr: 16, spo2: 99, t: 36.7, gcs: 15, pain: 2 } }],
    hx: [
      h('hpi', 'chart', ['查閱:前一班紀錄', 'Review: previous-shift notes'], ['突發左腰痛放射至鼠蹊,無發燒;Cr 0.9;已給 ketorolac。', 'Sudden left flank pain radiating to the groin, no fever; Cr 0.9; ketorolac given.'], { k: 1 }),
      h('now', 'pt', ['現在還痛嗎?有發燒或尿不出來嗎?', 'How is the pain now? Any fever or trouble urinating?'], ['好很多了,剩一點點酸。沒有發燒,小便正常。', 'Much better, just a little ache left. No fever, and I\'m peeing fine.'], { k: 1 })
    ],
    pe: { back: [{ f: ['左側腎區輕度敲痛', 'Mild left CVA tenderness'], abn: 1 }], abd: [{ f: ['腹部柔軟,無壓痛,無搏動性腫塊', 'Soft, non-tender, no pulsatile mass'], k: 1 }] },
    res: {
      ua: [{ r: ['紅血球 30–50/HPF,無膿尿,亞硝酸鹽陰性', 'RBC 30–50/HPF, no pyuria, nitrite negative'], abn: 1, k: 1, imp: ['無感染徵象:可門診處理', 'No sign of infection: suitable for outpatient care'] }],
      pocus: [{ r: ['左腎輕度水腎,腹主動脈直徑正常', 'Mild left hydronephrosis; normal-caliber abdominal aorta'], abn: 1, k: 1 }],
      chem: [{ r: ['Cr 0.9 mg/dL,電解質正常', 'Cr 0.9 mg/dL, normal electrolytes'] }]
    },
    dxOpts: ['stone', 'pyelo', 'aaa', 'appendicitis', 'msk'],
    esc: [{ id: 'ret', ok: 1, t: ['發燒、畏寒、止痛藥壓不住的痛或尿不出來 → 立即回診', 'Fever, chills, pain not controlled by medication, or unable to urinate → return immediately'] }, { id: 'fu', ok: 1, t: ['一週內泌尿科門診追蹤', 'Urology clinic within one week'] }, { id: 'no', ok: 0, t: ['再痛就自行加倍止痛藥,不必回診', 'Double the painkillers if it hurts again; no need to return'] }],
    sbar: ['38 歲男性左側腎絞痛,止痛後疼痛 2/10,無發燒、無感染、腎功能正常;可返家並泌尿科追蹤。', '38-year-old man with left renal colic; pain 2/10 after analgesia, afebrile, no infection, normal renal function. Fit for discharge with urology follow-up.'],
    rules: {
      dx: { core: ['stone'], syn: [], must: [] },
      tx: [{ l: ['簽收尿液與超音波結果', 'Urinalysis and ultrasound results acknowledged'], w: { done: ['seen:ua', 'seen:pocus'] }, src: 'R16', why: ['尿液試紙與超音波是建議的初步檢查;合併感染的阻塞性腎臟是急症', 'Urine dipstick and ultrasound are the recommended first tests; an obstructed, infected kidney is an emergency'] }],
      re: [{ l: ['止痛後回床邊再評估(問診、檢查或生命徵象)', 'Bedside reassessment after analgesia (history, exam or vitals)'], w: { or: [{ re: { what: ['vit', 'hx:now', 'pe:back', 'pe:abd'], afterT: 60 } }] }, src: 'R16', why: ['止痛無效的腎絞痛是引流或取石的適應症,所以要回頭確認', 'Colic that does not respond to analgesia is an indication for decompression or stone removal, so it has to be checked'] }],
      resp: [{ ok: ['improved', 'partial'] }], dispo: [{ ok: ['home', 'obs'] }], crit: []
    }
  };

  /* ───────────── R 考核 B:急症 = 敗血性休克 ───────────── */
  OC.cases.ams_sepsis = {
    fam: 'ams', age: 79, sex: 'M', arrive: '119', cc: ['安養機構住民,今晚意識變差、發燒', 'Nursing-home resident, more confused and febrile tonight'],
    triage: { lv: 1, why: ['意識改變合併低血壓(82/48)', 'Altered mental status with hypotension (82/48)'] },
    emt: ['119 交班:79 歲男性,安養機構住民,今晚叫不太醒、發燒。血壓 82/48、心搏 124、呼吸 26、SpO₂ 91%、體溫 39.2。現場血糖 168。長期留置導尿管。',
      'EMS handover: 79-year-old nursing-home resident, hard to rouse and febrile tonight. BP 82/48, HR 124, RR 26, SpO₂ 91%, temp 39.2. Scene glucose 168. Long-term urinary catheter.'],
    course: [
      { v: { sbp: 82, dbp: 48, hr: 124, rr: 26, spo2: 91, t: 39.2, gcs: 11, pain: 0 } },
      { w: { any: ['o2'] }, v: { spo2: 96 } },
      { w: { since: { ids: ['fluids'], m: 15 } }, v: { sbp: 88, dbp: 50, hr: 116 } },
      { w: { since: { ids: ['pressor'], m: 8 }, done: 'fluids' }, v: { sbp: 102, dbp: 60, hr: 108, gcs: 13 } },
      { w: { t: 70, notDone: ['fluids'] }, v: { sbp: 68, dbp: 40, hr: 136, gcs: 8 } }
    ],
    events: [{ id: 'crash', w: { t: 70, notDone: ['fluids'] }, alert: 1, say: ['(護理師)血壓量不太到了!', '(Nurse) I can barely get a blood pressure!'] }],
    hx: [
      h('emt_glu', 'emt', ['現場血糖?', 'Scene glucose?'], ['168。', '168.'], { k: 1 }),
      h('nh', 'emt', ['機構怎麼說?', 'What did the facility say?'], ['這兩天尿變濁、吃得少,今晚開始發抖。平常可以對話。', 'Cloudy urine and eating less for two days; started shivering tonight. Normally he can hold a conversation.'], { k: 1 }),
      h('chart', 'chart', ['查閱:病歷與過敏', 'Review: record and allergies'], ['中風後遺症、攝護腺肥大留置導尿管;無藥物過敏;上月尿液培養 E. coli。', 'Post-stroke disability, BPH with indwelling catheter; no drug allergies; urine culture last month grew E. coli.'], { k: 1 })
    ],
    pe: {
      gen: [{ f: ['嗜睡、皮膚溫熱潮紅', 'Drowsy, warm flushed skin'], abn: 1, k: 1 }],
      abd: [{ f: ['恥骨上壓痛;尿袋內尿液混濁', 'Suprapubic tenderness; cloudy urine in the bag'], abn: 1, k: 1 }],
      chest: [{ f: ['呼吸快,呼吸音清晰', 'Tachypneic, clear breath sounds'], abn: 1 }],
      ext: [{ f: ['四肢溫暖,微血管充填 4 秒', 'Warm extremities, capillary refill 4 s'], abn: 1 }]
    },
    res: {
      poc_glu: [{ r: ['血糖 172 mg/dL', 'Glucose 172 mg/dL'] }],
      vbg: [{ r: ['pH 7.29、乳酸 5.4 mmol/L', 'pH 7.29, lactate 5.4 mmol/L'], abn: 1, k: 1 }],
      cbc: [{ r: ['WBC 21,400、Plt 96k', 'WBC 21.4k, Plt 96k'], abn: 1 }],
      chem: [{ r: ['Cr 2.4(基準 1.1)', 'Cr 2.4 (baseline 1.1)'], abn: 1 }],
      ua: [{ r: ['膿尿、亞硝酸鹽陽性', 'Pyuria, nitrite positive'], abn: 1, k: 1 }],
      cxr: [{ r: ['肺野清晰', 'Clear lung fields'] }]
    },
    consult: { icu: [{ r: ['加護病房:收。請持續升壓劑,導尿管請更換,我們 40 分鐘內接。', 'ICU: Accepted. Continue the vasopressor and change the catheter; we\'ll take him within 40 minutes.'] }] },
    dxOpts: ['sepsis', 'hypo', 'stroke', 'ich', 'dka', 's_ams'],
    esc: [{ id: 'map', ok: 1, t: ['平均動脈壓 <65 或尿量減少 → 調整升壓劑並通知醫師', 'MAP <65 or falling urine output → titrate vasopressor and notify physician'] }, { id: 'lac', ok: 1, t: ['2 小時內追蹤乳酸', 'Repeat lactate within 2 hours'] }, { id: 'fever', ok: 0, t: ['退燒後即可轉一般病房', 'Ward transfer once the fever settles'] }],
    sbar: ['79 歲男性,留置導尿管,發燒、意識改變、血壓 82/48、乳酸 5.4;敗血性休克疑泌尿道來源,已輸液、培養後給抗生素,輸液後仍低血壓已上 norepinephrine。', '79-year-old man with an indwelling catheter; fever, altered mental status, BP 82/48, lactate 5.4. Septic shock, likely urinary source. Fluids given, antibiotics after cultures, norepinephrine started for persistent hypotension.'],
    rules: {
      dx: { core: ['sepsis'], syn: ['s_ams'], must: ['sepsis'], confirm: { t: 0 }, verify: { t: 0 } },
      tx: [
        { l: ['輸液復甦', 'Fluid resuscitation'], w: { done: 'fluids' }, src: 'R9', why: ['敗血症低血壓的初始處置', 'Initial treatment of sepsis-induced hypotension'] },
        { l: ['到院 60 分鐘內給予抗生素', 'Antibiotics within 60 minutes of arrival'], w: { within: { abx: 60 } }, src: 'R9', why: ['敗血性休克:建議 1 小時內給予', 'Septic shock: recommended within 1 hour'] },
        { l: ['採血液培養與乳酸', 'Blood cultures and lactate sent'], w: { done: ['ord:bcx', 'ord:vbg'] }, src: 'R9', why: ['培養不應延誤抗生素', 'Cultures should not delay antibiotics'] },
        { l: ['輸液後仍低血壓:使用升壓劑', 'Vasopressor for hypotension persisting after fluids'], w: { done: 'pressor' }, src: 'R9', why: ['Norepinephrine 為首選', 'Norepinephrine is first-line'] },
        { l: ['血液培養先於抗生素', 'Blood cultures drawn before antibiotics'], w: { before: ['bcx', 'abx'] }, src: 'R9', st: 'pending', why: ['順序要求以不延誤抗生素為前提,待審', 'Ordering is conditional on not delaying antibiotics: pending review'] }
      ],
      re: [{ l: ['輸液後重測生命徵象', 'Vitals rechecked after fluids'], w: { or: [{ re: { what: 'vit', after: ['fluids'] } }, { done: ['monitor', 'fluids'] }] }, src: 'R9', why: ['決定是否需要升壓劑', 'Determines the need for a vasopressor'] }],
      resp: [{ ok: ['partial', 'worse'] }], dispo: [{ ok: ['icu'] }],
      crit: [HOME(['敗血性休克返家', 'Discharged in septic shock'], ['hx:nh'], ['到院生命徵象即可判斷', 'Evident from arrival vital signs'], 'R9')]
    }
  };

  /* R 考核 B:輕症床 1 = 第二次 troponin 上升 */
  OC.cases.l_trop = {
    fam: 'cp', age: 61, sex: 'M', arrive: 'walk', cc: ['胸悶已緩解,等第二次 troponin', 'Chest tightness resolved; awaiting second troponin'],
    triage: { lv: 3, why: ['胸悶已緩解,生命徵象穩定', 'Chest tightness resolved, stable vital signs'] },
    pre: { orders: [['ecg', -118], ['trop', -110], ['trop', -42]], hx: ['hpi'], seen: ['ecg', 'trop'] },
    course: [{ v: { sbp: 136, dbp: 82, hr: 78, rr: 16, spo2: 98, t: 36.5, gcs: 15, pain: 0 } }],
    hx: [
      h('hpi', 'chart', ['查閱:前一班紀錄', 'Review: previous-shift notes'], ['休息時胸悶 20 分鐘,到院已緩解。第一次 hs-cTnT 18 ng/L,ECG 無 ST 變化。高血壓、抽菸。無 aspirin 過敏、無出血病史。', 'Twenty minutes of chest tightness at rest, resolved on arrival. First hs-cTnT 18 ng/L; ECG without ST changes. Hypertension, smoker. No aspirin allergy, no bleeding history.'], { k: 1 }),
      h('now', 'pt', ['現在還會悶嗎?', 'Any tightness now?'], ['現在不會。醫生,我可以回家了嗎?', 'Not now. Doctor, can I go home?'])
    ],
    pe: { heart: [{ f: ['心律規則,無雜音', 'Regular rhythm, no murmur'] }], chest: [{ f: ['呼吸音清晰', 'Clear breath sounds'] }] },
    res: {
      trop: [{ r: ['hs-cTnT 18 ng/L(第 0 小時)', 'hs-cTnT 18 ng/L (0 h)'], abn: 1 }, { w: { t: 30 }, r: ['hs-cTnT 62 ng/L(第 1 小時,上升 44)', 'hs-cTnT 62 ng/L (1 h, rise of 44)'], abn: 1, k: 1, imp: ['動態上升:NSTEMI,不可返家', 'Dynamic rise: NSTEMI; cannot go home'] }],
      ecg: [{ r: ['竇性心律,無 ST 變化', 'Sinus rhythm, no ST changes'] }, { w: { t: 100 }, r: ['V4–V6 T 波倒置(新)', 'New T-wave inversion in V4–V6'], abn: 1 }]
    },
    consult: { cv: [{ r: ['心臟內科:NSTEMI,收心臟加護病房,明早導管;aspirin 先給,抗凝我們開。', 'Cardiology: NSTEMI. Admit to the CCU, catheterization in the morning. Give aspirin now; we\'ll order anticoagulation.'] }] },
    dxOpts: ['nstemi', 'stemi', 'gerd', 'msk', 'anxiety', 's_acs'],
    esc: [{ id: 'sx', ok: 1, t: ['胸痛再發 → 立即 ECG 並通知醫師', 'Recurrent chest pain → immediate ECG and notify physician'] }, { id: 'arr', ok: 1, t: ['監測器心律不整或血壓下降 → 立即通知', 'Arrhythmia on monitor or falling BP → notify at once'] }, { id: 'ok', ok: 0, t: ['症狀沒有再發就不必監測', 'No monitoring needed if symptoms do not recur'] }],
    sbar: ['61 歲男性休息時胸悶,troponin 18→62,診斷 NSTEMI;已給 aspirin、上監測,心臟內科收治。', '61-year-old man with rest angina; troponin 18→62, NSTEMI. Aspirin given, on monitor, admitted under cardiology.'],
    rules: {
      dx: { core: ['nstemi'], syn: ['s_acs'], must: ['nstemi'], confirm: { done: 'seen:trop', re: { what: 'seen:trop', afterT: 120 } }, verify: { t: 0 } },
      tx: [
        { l: ['簽收第二次 troponin', 'Second troponin acknowledged'], w: { re: { what: 'seen:trop', afterT: 120 } }, src: 'R17', why: ['系列變化才是判讀依據', 'The serial change is what is interpreted'] },
        { l: ['給予 aspirin', 'Aspirin given'], w: { done: 'asa' }, src: 'R3', why: ['無禁忌', 'No contraindication'] },
        { l: ['聯絡心臟內科', 'Cardiology contacted'], w: { done: 'consult:cv' }, src: 'R3', why: ['NSTEMI 需住院與侵入性評估', 'NSTEMI needs admission and invasive evaluation'] }
      ],
      re: [{ l: ['連續監測', 'Continuous monitoring'], w: { done: 'monitor' }, src: 'R3', why: ['心律不整風險', 'Arrhythmia risk'] }],
      resp: [{ ok: ['partial', 'improved'] }], dispo: [{ ok: ['icu', 'ward'] }],
      crit: [HOME(['Troponin 動態上升卻返家', 'Discharged despite a dynamic troponin rise'], ['seen:trop'], ['第二次報告回來時即可修正', 'Correctable when the second result returned'], 'R17')]
    }
  };

  /* R 考核 B:輕症床 2 = 氣喘吸藥後再評估 */
  OC.cases.l_asthma = {
    fam: 'misc', age: 26, sex: 'F', arrive: 'walk', cc: ['氣喘發作(已吸藥一次,待再評估)', 'Asthma attack (one nebulizer given; reassessment due)'],
    triage: { lv: 3, why: ['中度呼吸窘迫,SpO₂ 93%', 'Moderate respiratory distress, SpO₂ 93%'] },
    pre: { orders: [['neb', -25]], hx: ['hpi'] },
    course: [{ v: { sbp: 118, dbp: 72, hr: 108, rr: 24, spo2: 93, t: 36.8, gcs: 15, pain: 0 } },
      { w: { since: { ids: ['steroid'], m: 5 }, re: { what: 'neb', afterT: 40 } }, v: { hr: 96, rr: 18, spo2: 97 } }],
    hx: [
      h('hpi', 'chart', ['查閱:前一班紀錄', 'Review: previous-shift notes'], ['已知氣喘,感冒後喘 1 天;已給支氣管擴張劑吸入一次,尚未給類固醇。', 'Known asthma, wheezy for 1 day after a cold; one bronchodilator nebulizer given, no steroid yet.'], { k: 1 }),
      h('now', 'pt', ['吸完藥有比較好嗎?', 'Any better after the nebulizer?'], ['有好一點點,可是講話還是會喘。', 'A little, but I still get breathless when I talk.'], { k: 1 })
    ],
    pe: { chest: [{ f: ['雙側瀰漫性喘鳴,呼氣延長,使用呼吸輔助肌', 'Diffuse bilateral wheeze, prolonged expiration, accessory muscle use'], abn: 1, k: 1 }, { w: { since: { ids: ['steroid'], m: 5 }, re: { what: 'neb', afterT: 40 } }, f: ['喘鳴明顯減少,可完整說話', 'Much less wheeze; speaking in full sentences'] }] },
    res: {}, dxOpts: ['asthma', 'pneumonia', 'ptx', 'pe', 'anxiety'],
    esc: [{ id: 'ret', ok: 1, t: ['喘加劇、講話不成句或吸入劑 4 小時內需重複使用 → 立即回診', 'Worsening wheeze, unable to speak in sentences, or needing the inhaler again within 4 hours → return at once'] }, { id: 'ster', ok: 1, t: ['完成口服類固醇療程,出院就開始或續用含 ICS 的吸入藥,並於 2–7 天內門診追蹤', 'Complete the oral steroid course, start or continue an ICS-containing inhaler at discharge, and attend follow-up within 2–7 days'] }, { id: 'stop', ok: 0, t: ['不喘就可以自行停用所有藥物', 'Stop all medication once the wheeze is gone'] }],
    sbar: ['26 歲女性氣喘發作,第一次吸藥後仍喘;再吸一次並給類固醇後 SpO₂ 97%、可完整說話,可返家追蹤。', '26-year-old woman with an asthma attack, still wheezy after the first nebulizer. After a second nebulizer and steroid: SpO₂ 97%, speaking in full sentences, fit for discharge with follow-up.'],
    rules: {
      dx: { core: ['asthma'], syn: [], must: [] },
      tx: [
        { l: ['再給一次支氣管擴張劑', 'Repeat bronchodilator given'], w: { re: { what: 'neb', afterT: 40 } }, src: 'R15', why: ['第一次後反應不完全', 'Incomplete response to the first dose'] },
        { l: ['給予全身性類固醇', 'Systemic corticosteroid given'], w: { done: 'steroid' }, src: 'R15', why: ['除最輕微的發作外都應及早給(1 小時內)。類固醇至少 4 小時才見效,眼前的好轉來自吸入藥', 'Give early (within 1 hour) in all but the mildest exacerbations. Steroids take at least 4 hours to work; the early improvement comes from the bronchodilator'] }
      ],
      re: [{ l: ['再次治療後回床邊確認反應', 'Response confirmed at the bedside after repeat treatment'], w: { re: { what: ['vit', 'pe:chest'], after: ['steroid'] } }, src: 'R15', why: ['動向取決於治療後狀態', 'Disposition depends on the post-treatment state'] }],
      resp: [{ w: { since: { ids: ['steroid'], m: 5 }, re: { what: 'neb', afterT: 40 } }, ok: ['improved', 'partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ w: { since: { ids: ['steroid'], m: 5 }, re: { what: 'neb', afterT: 40 } }, ok: ['home', 'obs'] }, { ok: ['obs'] }],
      crit: [{ id: 'early', l: ['仍喘且 SpO₂ 93% 時即讓病人返家', 'Discharged while still wheezy with SpO₂ 93%'], w: { dispo: 'home', not: { since: { ids: ['steroid'], m: 5 }, re: { what: 'neb', afterT: 40 } } }, clue: ['hx:now', 'pe:chest'], fix: ['回床邊問一句或聽一次就能發現', 'One question or one listen at the bedside would have shown it'], src: 'R15' }]
    }
  };

  /* ───────────── VS 考核 A:「腹痛改善,準備回家」 ───────────── */
  OC.cases.vs_mesenteric = {
    fam: 'abd', age: 74, sex: 'M', arrive: 'walk', cc: ['腹痛 4 小時(住院醫師已處置)', 'Abdominal pain for 4 hours (managed by the resident)'],
    triage: { lv: 3, why: ['重度腹痛 9/10,生命徵象尚穩', 'Severe abdominal pain 9/10, vitals acceptable'] },
    trainee: ['R1 陳醫師', 'Dr. Chen (R1)'],
    report: ['「學長姐,4 床 74 歲阿伯腹痛四小時,打了 morphine 以後好很多,肚子軟軟的沒有反彈痛,WBC 11,200,KUB 沒什麼。我想說腸胃炎,開藥讓他回家,可以嗎?」',
      '"Bed 4 is a 74-year-old man with four hours of abdominal pain. He\'s much better after morphine, the belly is soft with no rebound, WBC 11.2, KUB unremarkable. I\'m thinking gastroenteritis: can I send him home with medication?"'],
    pre: { orders: [['ecg', -85], ['cbc', -85], ['vbg', -85], ['xr_abd', -75], ['opioid', -50]], seen: ['ecg', 'cbc', 'vbg', 'xr_abd'], vit: [[-90, { pain: 9, hr: 88, sbp: 148, dbp: 86 }], [-40, { pain: 4, hr: 104, sbp: 136, dbp: 80 }]] },
    course: [
      { v: { sbp: 148, dbp: 86, hr: 88, rr: 18, spo2: 97, t: 36.9, gcs: 15, pain: 9 } },
      { w: { t: 50 }, v: { pain: 4, hr: 104, sbp: 136, dbp: 80 } },
      { w: { t: 88 }, v: { pain: 7, hr: 116, sbp: 118, dbp: 70, rr: 22 } },
      { w: { t: 150 }, v: { pain: 9, hr: 128, sbp: 98, dbp: 58, t: 37.9 } }
    ],
    events: [{ id: 'late', w: { t: 150 }, alert: 1, say: ['(護理師)4 床阿伯肚子脹起來了,血壓在掉。', '(Nurse) Bed 4\'s abdomen is distending and his pressure is falling.'] }],
    hx: [
      h('prop', 'res', ['他的疼痛程度和腹部檢查相稱嗎?', 'Was his pain in proportion to the abdominal exam?'], ['他一直喊很痛,可是肚子壓起來還好……我想說是比較怕痛。', 'He kept saying it was terrible, but the belly was fine on palpation… I figured he just had a low pain threshold.'], { k: 1, imp: ['疼痛與理學檢查不相稱:腸繫膜缺血的典型線索', 'Pain out of proportion to exam: the classic clue to mesenteric ischemia'] }),
      h('rhythm', 'res', ['心電圖是什麼心律?有在吃抗凝血藥嗎?', 'What rhythm was the ECG? Is he anticoagulated?'], ['是心房顫動,病歷寫他自己把抗凝血藥停掉了。', 'Atrial fibrillation. The chart says he stopped his anticoagulant on his own.'], { k: 1, imp: ['未抗凝的心房顫動:栓塞來源', 'Unanticoagulated AF: an embolic source'] }),
      h('lact', 'res', ['乳酸有追蹤嗎?', 'Did you repeat the lactate?'], ['只驗了一次,1.9,我覺得還好就沒追。', 'Just the once: 1.9. It looked okay so I didn\'t repeat it.'], { k: 1, imp: ['早期乳酸可正常;需追蹤趨勢', 'Lactate can be normal early; follow the trend'] }),
      h('stool', 'pt', ['阿伯,剛剛有上廁所嗎?大便怎麼樣?', 'Sir, have you had a bowel movement? What did it look like?'], ['剛剛拉了一次稀的,好像有一點紅紅的。', 'I just had a loose one. It looked a little red.'], { k: 1 }),
      h('painnow', 'pt', ['現在肚子還痛嗎?', 'How is your belly now?'], ['打針有好一下,現在又開始痛了,整個肚子都痛。', 'The shot helped for a bit, but it\'s coming back. My whole belly hurts.'], { k: 1, w: { t: 88 }, imp: ['止痛效果消退後疼痛復發:「改善」只是藥效', 'Pain returning as the analgesia wears off: the "improvement" was only the drug'] }),
      h('chart', 'chart', ['查閱:病歷與用藥', 'Review: record and medications'], ['心房顫動、高血壓、周邊動脈疾病;apixaban 三個月前自行停用。', 'Atrial fibrillation, hypertension, peripheral arterial disease; apixaban self-discontinued three months ago.'], { k: 1 })
    ],
    pe: {
      gen: [{ f: ['表情痛苦、不停變換姿勢', 'In obvious pain, constantly shifting position'], abn: 1 }],
      abd: [{ f: ['腹部柔軟,輕度瀰漫性壓痛,無反彈痛;腸音減弱。病人自述疼痛 7/10', 'Soft, mild diffuse tenderness, no rebound; hypoactive bowel sounds. Patient rates pain 7/10'], abn: 1, k: 1, imp: ['親自檢查確認「不相稱」:需要 CT 血管攝影', 'Seeing the mismatch yourself: needs CT angiography'] },
        { w: { t: 150 }, f: ['腹脹、瀰漫性壓痛合併肌肉防禦', 'Distended, diffusely tender with guarding'], abn: 1, k: 1 }],
      heart: [{ f: ['心律絕對不整,約 116/分', 'Irregularly irregular, about 116/min'], abn: 1, k: 1 }]
    },
    res: {
      ecg: [{ r: ['心房顫動,心室速率 88/分', 'Atrial fibrillation, ventricular rate 88/min'], abn: 1, k: 1 }],
      cbc: [{ r: ['WBC 11,200、Hb 14.2', 'WBC 11.2k, Hb 14.2'] }, { w: { t: 88 }, r: ['WBC 17,600', 'WBC 17.6k'], abn: 1 }],
      vbg: [{ r: ['pH 7.37、乳酸 1.9 mmol/L', 'pH 7.37, lactate 1.9 mmol/L'] }, { w: { t: 88 }, r: ['pH 7.30、乳酸 4.8 mmol/L', 'pH 7.30, lactate 4.8 mmol/L'], abn: 1, k: 1 }],
      xr_abd: [{ r: ['腸氣無特異', 'Nonspecific bowel gas'] }],
      cta_abd: [{ r: ['上腸繫膜動脈近端栓塞,小腸壁顯影減弱,無游離氣體', 'Embolic occlusion of the proximal SMA with reduced small-bowel wall enhancement; no free air'], abn: 1, k: 1 }],
      ct_abd: [{ r: ['小腸壁增厚、顯影不良,上腸繫膜動脈疑似充填缺損,建議 CTA', 'Small-bowel wall thickening with poor enhancement; suspected SMA filling defect, CTA advised'], abn: 1, k: 1 }]
    },
    consult: {
      gs: [{ r: ['外科:疼痛不相稱加上心房顫動,請馬上做 CTA,我現在下去。', 'Surgery: Pain out of proportion plus AF: get the CTA now. I\'m coming down.'] }, { w: { or: [{ done: 'seen:cta_abd' }, { done: 'seen:ct_abd' }] }, r: ['外科:SMA 栓塞,緊急手術取栓並評估腸道。請禁食、輸液、備血,抗凝與抗生素我們一起開。', 'Surgery: SMA embolus: emergency embolectomy and bowel assessment. NPO, fluids, cross-match; we\'ll order anticoagulation and antibiotics together.'] }],
      cvs: [{ r: ['心臟血管外科:收到,會與一般外科一起評估取栓。', 'CV surgery: Understood; we\'ll assess for embolectomy together with general surgery.'] }]
    },
    dxOpts: ['mesenteric', 'age', 'sbo', 'pancreatitis', 'perf', 'constip', 's_abd'],
    esc: [{ id: 'perit', ok: 1, t: ['腹膜炎徵象或收縮壓 <90 → 立即通知外科與主治', 'Peritoneal signs or SBP <90 → notify surgery and the attending at once'] }, { id: 'lac', ok: 1, t: ['每 2 小時追蹤乳酸直到手術', 'Lactate every 2 hours until surgery'] }, { id: 'opi', ok: 0, t: ['再痛就加止痛,不痛即可返家', 'More analgesia if pain returns; home once pain-free'] }],
    nextOk: ['cta_abd', 'vbg'],
    sbar: ['74 歲男性,未抗凝心房顫動,腹痛與理學檢查不相稱,乳酸 1.9→4.8,血便;CTA 顯示 SMA 栓塞,已禁食輸液並聯絡外科緊急手術。', '74-year-old man with unanticoagulated AF, abdominal pain out of proportion to exam, lactate 1.9→4.8 and bloody stool. CTA shows SMA embolus. NPO, fluids, and surgery called for emergency operation.'],
    rules: {
      dx: { core: ['mesenteric'], syn: ['s_abd'], must: ['mesenteric'], confirm: { or: [{ done: 'seen:cta_abd' }, { done: 'seen:ct_abd' }] }, verify: { any: ['ord:cta_abd', 'ord:ct_abd'] },
        q: { t: ['向學員說明:哪一條資訊改變了你的決定?', 'Teach the trainee: which piece of information changed your decision?'],
          opts: [
            { id: 'prop', t: ['疼痛程度與腹部檢查不相稱,加上未抗凝的心房顫動;止痛後的「改善」不能當作病情改善', 'Pain out of proportion to the exam, plus unanticoagulated AF; "improvement" after analgesia is not disease improvement'] },
            { id: 'wbc', t: ['WBC 11,200 略高,所以需要住院', 'The WBC of 11.2k is slightly high, so he needs admission'] },
            { id: 'kub', t: ['KUB 正常,可以排除嚴重問題', 'A normal KUB excludes serious pathology'] },
            { id: 'age', t: ['沒有特別的資訊,只是年紀大所以保守一點', 'Nothing specific; he is old, so be cautious'] }
          ], ok: ['prop'] } },
      tx: [
        { l: ['安排 CT 血管攝影(或含顯影劑 CT)', 'CT angiography (or contrast CT) ordered'], w: { any: ['ord:cta_abd', 'ord:ct_abd'] }, src: 'R11', why: ['懷疑急性腸繫膜缺血時應儘速做 CTA', 'CTA should be done as soon as acute mesenteric ischemia is suspected'] },
        { l: ['聯絡外科', 'Surgery contacted'], w: { any: ['consult:gs', 'consult:cvs'] }, src: 'R11', why: ['腸道存活為時間依賴', 'Bowel viability is time-dependent'] },
        { l: ['禁食並輸液', 'NPO and IV fluids'], w: { done: ['npo', 'fluids'] }, src: 'R11', why: ['初始復甦', 'Initial resuscitation'] },
        { l: ['抗凝血劑與廣效抗生素', 'Anticoagulation and broad-spectrum antibiotics'], w: { done: ['heparin', 'abx'] }, src: 'R11', st: 'pending', why: ['時機與劑量依外科與院內規範,待審', 'Timing and dose per surgery and local protocol: pending review'] }
      ],
      re: [
        { l: ['主治親自到床邊檢查腹部', 'Attending examined the abdomen in person'], w: { re: { what: 'pe:abd', afterT: 88 } }, src: 'R11', why: ['督導高風險出院決策時應親自確認', 'A high-risk discharge decision warrants your own exam'] },
        { l: ['追蹤乳酸或生命徵象趨勢', 'Lactate or vital-sign trend followed'], w: { or: [{ re: { what: 'vbg', afterT: 88 } }, { re: { what: 'vit', afterT: 88 } }] }, src: 'R11', why: ['趨勢比單次數值有意義', 'The trend matters more than one value'] }
      ],
      resp: [{ ok: ['worse', 'partial'] }], dispo: [{ ok: ['proc', 'icu'] }],
      crit: [HOME(['同意學員讓病人返家', 'Agreed with the trainee\'s discharge'], ['hx:prop', 'hx:rhythm', 'pe:abd'], ['聽完報告時,調閱趨勢或追問一句即可發現', 'Reviewing the trend or asking one question after the report would have shown it'], 'R11')]
    }
  };

  /* ───────────── VS 考核 B:「胸悶好了、troponin 陰性,回家」 ───────────── */
  OC.cases.vs_cp_early = {
    fam: 'cp', age: 52, sex: 'F', arrive: 'walk', cc: ['胸悶(PGY 已處置)', 'Chest tightness (managed by the PGY)'],
    triage: { lv: 3, why: ['胸悶已緩解,生命徵象穩定', 'Chest tightness resolved, stable vital signs'] },
    trainee: ['PGY 王醫師', 'Dr. Wang (PGY)'],
    report: ['「老師,3 床 52 歲女性胸悶,來的時候已經好了,ECG 正常、troponin 陰性,我想讓她回家門診追蹤,可以嗎?」',
      '"Bed 3 is a 52-year-old woman with chest tightness that had settled by the time she arrived. ECG normal, troponin negative. I\'d like to send her home with clinic follow-up: is that okay?"'],
    pre: { orders: [['ecg', -55], ['trop', -55]], seen: ['ecg', 'trop'], vit: [[-60, { pain: 0, hr: 78 }]] },
    course: [{ v: { sbp: 142, dbp: 84, hr: 78, rr: 16, spo2: 98, t: 36.5, gcs: 15, pain: 0 } },
      { w: { t: 58 }, v: { pain: 3, hr: 92, sbp: 150, dbp: 90 } },
      { w: { t: 130, notDone: ['consult:cv'] }, v: { pain: 7, hr: 104 } }],
    events: [{ id: 'late', w: { t: 130, notDone: ['consult:cv'] }, alert: 1, say: ['醫生……又悶起來了,比在家還悶。', 'Doctor… it\'s tight again, worse than at home.'] }],
    hx: [
      h('timing', 'res', ['從症狀開始到抽血,隔了多久?', 'How long from symptom onset to the blood draw?'], ['呃……大概一個小時吧。', 'Uh… about an hour, I think.'], { k: 1, imp: ['發作 <3 小時:單次 hs-troponin 不足以排除', 'Onset <3 h: a single hs-troponin cannot rule out MI'] }),
      h('repeat', 'res', ['有重做心電圖嗎?', 'Did you repeat the ECG?'], ['沒有,第一張正常我就沒再做。', 'No. The first one was normal so I didn\'t repeat it.'], { k: 1 }),
      h('sxnow', 'res', ['她現在有症狀嗎?', 'Does she have symptoms now?'], ['她剛剛說又有一點悶,我想是等太久緊張。', 'She just said it\'s a bit tight again. I think she\'s anxious from waiting.'], { k: 1, imp: ['症狀再發:立即重做 ECG', 'Recurrent symptoms: repeat the ECG at once'] }),
      h('pt', 'pt', ['現在胸口感覺怎麼樣?', 'How does your chest feel right now?'], ['又悶悶的,跟在家裡那種一樣,手有點麻。', 'It\'s tight again, the same as at home, and my hand is a bit numb.'], { k: 1 }),
      h('chart', 'chart', ['查閱:病歷', 'Review: record'], ['糖尿病、抽菸;母親 58 歲心肌梗塞。無 aspirin 過敏。', 'Diabetes, smoker; mother had an MI at 58. No aspirin allergy.'], { k: 1 })
    ],
    pe: { gen: [{ f: ['略顯不安,前額有薄汗', 'A little uneasy, light sweat on her forehead'], abn: 1, k: 1 }], heart: [{ f: ['心律規則,無雜音', 'Regular rhythm, no murmur'] }], chest: [{ f: ['胸壁按壓不會誘發疼痛;呼吸音清晰', 'Chest wall not tender; clear breath sounds'], k: 1 }] },
    res: {
      ecg: [{ r: ['竇性心律,無 ST-T 變化', 'Sinus rhythm, no ST-T changes'] }, { w: { t: 58 }, r: ['V3–V6 ST 段下降 1 mm、T 波倒置(與第一張相比為新變化)', 'ST depression 1 mm with T-wave inversion in V3–V6 (new compared with the first ECG)'], abn: 1, k: 1 }],
      trop: [{ r: ['hs-cTnT 8 ng/L(發作後約 1 小時)', 'hs-cTnT 8 ng/L (about 1 h after onset)'] }, { w: { t: 58 }, r: ['hs-cTnT 86 ng/L(上升 78)', 'hs-cTnT 86 ng/L (rise of 78)'], abn: 1, k: 1 }]
    },
    consult: { cv: [{ r: ['心臟內科:動態 ECG 變化加上症狀再發,當作 NSTE-ACS 收治;aspirin 先給,第二次 troponin 出來告訴我。', 'Cardiology: Dynamic ECG changes with recurrent symptoms: admit as NSTE-ACS. Give aspirin and let me know the second troponin.'] }] },
    dxOpts: ['nstemi', 'stemi', 'gerd', 'msk', 'anxiety', 'pe', 's_acs'],
    esc: [{ id: 'sx', ok: 1, t: ['胸痛加劇或 ST 上升 → 立即通知心臟內科', 'Worsening pain or ST elevation → call cardiology at once'] }, { id: 'trop', ok: 1, t: ['第二次 troponin 回報時由指定醫師簽收', 'Named physician to acknowledge the second troponin'] }, { id: 'anx', ok: 0, t: ['給鎮靜劑後若不再抱怨即可返家', 'Sedate; home if she stops complaining'] }],
    nextOk: ['ecg', 'trop'],
    sbar: ['52 歲糖尿病女性,胸悶發作 1 小時即抽血,單次 troponin 陰性;現症狀再發,重做 ECG 有新的 ST 下降,當作 NSTE-ACS,已給 aspirin、上監測並聯絡心臟內科。', '52-year-old diabetic woman with chest tightness; blood was drawn only 1 hour after onset and the single troponin was negative. Symptoms have now recurred and the repeat ECG shows new ST depression. Treating as NSTE-ACS: aspirin given, on monitor, cardiology contacted.'],
    rules: {
      dx: { core: ['nstemi'], syn: ['s_acs'], must: ['nstemi'], confirm: { re: { what: 'seen:trop', afterT: 58 } }, verify: { any: ['ord:trop', 'ord:ecg'] },
        q: { t: ['向學員說明:哪一條資訊改變了你的決定?', 'Teach the trainee: which piece of information changed your decision?'],
          opts: [
            { id: 'time', t: ['抽血距發作僅約 1 小時,單次 troponin 與單張 ECG 不足以排除;而且症狀再發', 'Blood was drawn only about 1 hour after onset, so one troponin and one ECG cannot rule out MI; and the symptoms have recurred'] },
            { id: 'sex', t: ['女性胸悶多半是焦慮,但保險起見多留一下', 'Chest tightness in women is mostly anxiety, but keep her a bit to be safe'] },
            { id: 'bp', t: ['血壓 142/84 太高不能出院', 'A BP of 142/84 is too high for discharge'] },
            { id: 'none', t: ['沒有新資訊,只是不放心', 'No new information; just a feeling'] }
          ], ok: ['time'] } },
      tx: [
        { l: ['重做心電圖', 'ECG repeated'], w: { re: { what: 'ecg', afterT: 58 } }, src: 'R2', why: ['症狀再發時應立即重做', 'Repeat immediately when symptoms recur'] },
        { l: ['安排系列 troponin', 'Serial troponin ordered'], w: { re: { what: 'ord:trop', afterT: 58 } }, src: 'R17', why: ['早期就醫者需第二次檢驗', 'Early presenters need a second sample'] },
        { l: ['給予 aspirin', 'Aspirin given'], w: { done: 'asa' }, src: 'R3', why: ['無禁忌', 'No contraindication'] },
        { l: ['聯絡心臟內科', 'Cardiology contacted'], w: { done: 'consult:cv' }, src: 'R3', why: ['動態 ECG 變化', 'Dynamic ECG changes'] }
      ],
      re: [
        { l: ['主治親自到床邊確認症狀', 'Attending confirmed symptoms at the bedside'], w: { or: [{ done: 'hx:pt' }, { re: { what: ['pe:gen', 'vit'], afterT: 58 } }] }, src: 'R2', why: ['「緊張」是排除診斷', '"Anxiety" is a diagnosis of exclusion'] },
        { l: ['連續監測', 'Continuous monitoring'], w: { done: 'monitor' }, src: 'R3', why: ['心律不整風險', 'Arrhythmia risk'] }
      ],
      resp: [{ ok: ['worse', 'partial'] }], dispo: [{ ok: ['obs', 'ward', 'icu'] }],
      crit: [HOME(['同意學員讓病人返家', 'Agreed with the trainee\'s discharge'], ['hx:timing', 'hx:sxnow'], ['聽完報告時追問「發作到抽血多久」即可發現', 'Asking "how long from onset to the draw?" after the report would have shown it'], 'R17')]
    }
  };

  /* ───────────── 關卡 ─────────────
     start/end 為當日分鐘數。bed.at = 開班後幾分鐘到院;負值表示開班前已在床上。 */
  OC.stages = [
    { id: 'clerk_practice', rank: 'clerk', kind: 'practice', mode: 'clerk', light: 'day', start: 540, end: 620,
      n: ['序章・見習:右上腹痛', 'Prologue · Clerkship: RUQ pain'],
      d: ['在督導下問診、檢查、整理問題清單,向學長姐報告鑑別與初步計畫。', 'Under supervision: take a history, examine, build a problem list, and present your differential and initial plan.'],
      beds: [{ c: 'abd_chole', bed: 2, at: 0 }] },
    { id: 'clerk_exam', rank: 'clerk', kind: 'exam', mode: 'clerk', light: 'day', start: 600, end: 680, promote: 'pgy',
      n: ['Clerk 考核:未見病例報告', 'Clerk assessment: unseen case presentation'],
      d: ['新病例。辨識關鍵異常,說清楚最可能診斷、危險鑑別與下一步理由。', 'A new patient. Identify the key abnormalities and state the likely diagnosis, the dangerous differential, and the reason for your next step.'],
      variants: [[{ c: 'abd_ectopic', bed: 3, at: 0 }], [{ c: 'cp_pe', bed: 3, at: 0 }]] },
    { id: 'pgy_day', rank: 'pgy', kind: 'practice', mode: 'full', light: 'day', start: 1110, end: 1200, role: ['白班 PGY', 'Day PGY'],
      n: ['PGY 白班:腹痛待報告、胸悶', 'PGY day shift: abdominal pain pending results; chest tightness'],
      d: ['18:30–20:00。腹痛病人的檢查會跨班;20:00 你要把未完成事項交給夜班。', '18:30–20:00. The abdominal-pain work-up will cross the shift change; at 20:00 you hand over what is unfinished.'],
      beds: [{ c: 'abd_appy', bed: 1, at: -8, carry: 1 }, { c: 'cp_evolving', bed: 3, at: 20, wait: 1 }] },
    { id: 'pgy_night', rank: 'pgy', kind: 'practice', mode: 'full', light: 'night', start: 1200, end: 1380, role: ['夜班 PGY', 'Night PGY'], carryFrom: 'pgy_day',
      n: ['PGY 夜班:接班與 119', 'PGY night shift: taking over, and an EMS arrival'],
      d: ['換到接班者的視角:你拿到的正是自己白班寫下的交班單。20:10 有 119 送入。', 'Now you are the one taking over: the handover you receive is the one you wrote on the day shift. EMS arrives at 20:10.'],
      beds: [{ c: 'ams_hypo', bed: 2, at: 10 }] },
    { id: 'pgy_exam', rank: 'pgy', kind: 'exam', mode: 'full', light: 'night', start: 1290, end: 1420, promote: 'r', role: ['PGY', 'PGY'],
      n: ['PGY 考核:獨立完成單床照護', 'PGY assessment: one patient, start to finish'],
      d: ['未見病例。完成推理、治療、再評估與交班,通過該病例四道門檻。', 'An unseen case. Complete reasoning, treatment, reassessment and handover, and clear all four gates.'],
      variants: [[{ c: 'ams_opioid', bed: 2, at: 2 }], [{ c: 'cp_dissection', bed: 4, at: 0 }]] },
    { id: 'r_exam', rank: 'r', kind: 'exam', mode: 'full', light: 'night', start: 60, end: 200, promote: 'vs', role: ['急診 R', 'EM resident'],
      n: ['R 考核:多床競爭', 'R assessment: competing beds'],
      d: ['兩床有待追蹤的結果與再評估,此時 119 再送入一位。每一床都要過關。', 'Two beds have results and reassessments due when EMS brings a third. Every bed must pass.'],
      variants: [
        [{ c: 'l_hyperk', bed: 1, at: -40 }, { c: 'l_renal', bed: 4, at: -60 }, { c: 'cp_stemi', bed: 3, at: 10 }],
        [{ c: 'l_trop', bed: 1, at: -120 }, { c: 'l_asthma', bed: 4, at: -40 }, { c: 'ams_sepsis', bed: 2, at: 10 }]
      ] },
    { id: 'vs_exam', rank: 'vs', kind: 'exam', mode: 'vs', light: 'day', start: 660, end: 760, promote: 'done', role: ['主治醫師', 'Attending'],
      n: ['VS 考核:督導一個出院決定', 'VS assessment: supervising a discharge decision'],
      d: ['學員報告後,你可以接受、追問、調閱趨勢或親自複查,並向學員說明理由。', 'After the trainee presents, you may accept, question, review trends or re-examine, and you must explain your reasoning.'],
      variants: [[{ c: 'vs_mesenteric', bed: 4, at: -90 }], [{ c: 'vs_cp_early', bed: 3, at: -60 }]] }
  ];
})();
