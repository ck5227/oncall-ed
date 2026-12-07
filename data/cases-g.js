/* On Call: ED — 病例資料 G:後來新增的練習病例(不在前後測裡)。全部為虛構病例。
   od_cbz:carbamazepine 緩釋錠過量。教學重點是「活性碳給不給、什麼時候給」:
   取決於藥物、劑型、劑量、服藥時間,以及病人能不能保護自己的呼吸道。
   出處是 2026 年國際臨床毒物學會聯合工作組的活性碳建議(R65),讀的是全文。
   遊戲設定(待毒物科醫師覆核):病人到院 40 分鐘後意識變差;在那之前給活性碳就不會惡化 —— 這是為了讓時機有後果而做的簡化,不是原文的數字。 */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  const OC = G.OC;
  const h = (id, s, q, a, x) => Object.assign({ id, s, q, a }, x || {});
  const o = (n, k, ex, tat, nl, dose, dsrc) => ({ n, k, ex, tat, nl, dose, dsrc });

  Object.assign(OC.REFS, {
    R65: ['Hoegberg LCG, Gosselin S, Buckley NA, Wood DM, Shepherd G, Hanley J, et al. Recommendations from the Clinical Toxicology Recommendations Collaborative on the administration of activated charcoal in acute oral overdose. Clin Toxicol (Phila) 2026;64(6):419–475. doi:10.1080/15563650.2025.2609807', '2026']
  });

  Object.assign(OC.ORD, {
    cbz_lv: o(['血中 carbamazepine 濃度', 'Serum carbamazepine concentration'], 'lab', 4, 45, ['未檢出', 'Not detected'])
  });
  Object.assign(OC.DX, {
    cbz: ['Carbamazepine 過量', 'Carbamazepine overdose']
  });

  /* 活性碳「來得及」:到院 39 分鐘內給;或先插管保護呼吸道再給 */
  const IN_TIME = { within: { charcoal: 39 } };
  const SAFE = { or: [IN_TIME, { before: ['intubate', 'charcoal'] }] };
  const UNSAFE = { done: 'charcoal', not: SAFE };

  /* ───────────── 一床快診:吞了一排抗癲癇藥,人還醒著 ───────────── */
  OC.cases.od_cbz = {
    fam: 'ams', age: 28, sex: 'F', arrive: '119', cc: ['室友發現她吞了一整排藥,頭暈、走路不穩', 'Found by her roommate after swallowing a whole strip of tablets; dizzy and unsteady'],
    triage: { lv: 2, why: ['蓄意服藥過量、嗜睡但叫得醒(GCS 14),生命徵象尚穩定', 'Deliberate overdose, drowsy but rousable (GCS 14), vital signs stable for now'] },
    emt: ['119 交班:28 歲女性,室友回家發現她坐在地上哭,旁邊有空的藥排。現場 GCS E3V5M6,血壓 118/72、心搏 104、呼吸 18/分、SpO₂ 97%。現場血糖 98。講話有點含糊,自己走不穩。藥排我們帶來了。',
      'EMS handover: 28-year-old woman found by her roommate sitting on the floor crying, with empty blister strips beside her. On scene GCS E3V5M6, BP 118/72, HR 104, RR 18/min, SpO₂ 97%. Scene glucose 98. Speech a little slurred and she cannot walk steadily. We brought the strips.'],
    course: [
      { v: { sbp: 118, dbp: 72, hr: 104, rr: 18, spo2: 97, t: 36.8, gcs: 14, pain: 0 } },
      { w: { t: 40, not: IN_TIME }, v: { hr: 112, rr: 14, spo2: 94, gcs: 9 } },
      { w: { t: 40, done: 'charcoal', not: SAFE, since: { ids: ['charcoal'], m: 3 } }, v: { hr: 124, rr: 26, spo2: 86, gcs: 8 } },
      { w: { t: 40, not: IN_TIME, since: { ids: ['intubate'], m: 2 } }, v: { hr: 108, rr: 14, spo2: 99, gcs: 9 } }
    ],
    events: [
      { id: 'drowsy', w: { t: 40, not: IN_TIME }, alert: 1, say: ['(護理師)醫師,她越來越難叫醒,捏她才睜眼,講話聽不懂了。', '(Nurse) Doctor, she is getting harder to wake. She only opens her eyes to a pinch and I can\'t make out what she says.'] },
      { id: 'aspir', w: { t: 40, done: 'charcoal', not: SAFE, since: { ids: ['charcoal'], m: 3 } }, alert: 1, say: ['(護理師)醫師!她嗆到了,活性碳從嘴角流出來,血氧掉到 86%!', '(Nurse) Doctor! She is choking, charcoal is running out of her mouth and her saturation is down to 86%!'] }
    ],
    hx: [
      h('scene', 'emt', ['藥排上寫什麼?少了幾顆?大概什麼時候吃的?', 'What do the strips say, how many are missing, and roughly when did she take them?'], ['Carbamazepine 緩釋錠 200 毫克,兩排共 20 顆都空了。室友說她 90 分鐘前傳了一則道別的訊息,應該就是那時候吃的。沒有酒瓶、沒有別的藥殼。', 'Carbamazepine modified-release 200 mg; two strips, 20 tablets, all empty. Her roommate says she sent a goodbye message 90 minutes ago, which is probably when she took them. No bottles of alcohol and no other packaging.'],
        { k: 1, imp: ['緩釋錠 4 g、約 90 分鐘前:藥物、劑型、劑量、時間四件事都問到了,才能決定活性碳', 'Modified-release, 4 g, about 90 minutes ago: drug, formulation, dose and time are the four things that decide on charcoal'] }),
      h('pt', 'pt', ['小姐,你吃了什麼?現在哪裡不舒服?', 'What did you take, and how do you feel now?'], ['(講話含糊但切題)我的癲癇藥……全部吃了……頭很暈,看東西兩個影子。', '(Slurred but to the point) My epilepsy tablets… all of them… I\'m so dizzy, and I\'m seeing double.'],
        { k: 1 }),
      h('swallow', 'pt', ['你現在可以自己喝水嗎?會嗆到嗎?', 'Can you drink water by yourself right now? Do you choke on it?'], ['(接過杯子喝了一口)可以……不會嗆。', '(Takes the cup and drinks a mouthful) Yes… no choking.'],
        { k: 1, imp: ['清醒、能配合、吞嚥不嗆:現在還能保護呼吸道', 'Awake, cooperative and swallowing without choking: she can still protect her airway now'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['癲癇,服用 carbamazepine 緩釋錠 200 毫克每天兩次,上個月體重 60 公斤。近半年因情緒低落在身心科追蹤。無藥物過敏。', 'Epilepsy on carbamazepine modified-release 200 mg twice daily; weight 60 kg last month. Followed in the mental health clinic for low mood over the past six months. No drug allergies.'],
        { k: 1, imp: ['4 g ÷ 60 kg ≈ 67 mg/kg,超過 25 mg/kg 的門檻', '4 g ÷ 60 kg ≈ 67 mg/kg, above the 25 mg/kg threshold'] })
    ],
    pe: {
      gen: [{ f: ['嗜睡但叫得醒,講話含糊、內容切題;能依指令動作', 'Drowsy but rousable; slurred speech that makes sense; follows commands'], abn: 1 },
        { w: { t: 40, not: IN_TIME }, f: ['痛刺激才睜眼,發出聽不懂的聲音;口中有分泌物積著', 'Opens her eyes only to pain and makes incomprehensible sounds; secretions pooling in her mouth'], abn: 1, k: 1 }],
      heent: [{ f: ['雙眼水平眼球震顫;瞳孔約 5 mm、對光反應稍慢;咳嗽與吞嚥反射正常', 'Horizontal nystagmus in both eyes; pupils about 5 mm with slightly slow light reflexes; cough and swallow intact'], abn: 1, k: 1, imp: ['眼球震顫+步態不穩+嗜睡:符合 carbamazepine 中毒;咳嗽與吞嚥反射還在', 'Nystagmus + ataxia + drowsiness fit carbamazepine toxicity; cough and swallow are still present'] }],
      heart: [{ f: ['心搏約 104/分,規則,無雜音', 'Heart rate about 104/min, regular, no murmur'], abn: 1 }],
      abd: [{ f: ['腹部柔軟、無壓痛;腸音存在', 'Soft, non-tender abdomen; bowel sounds present'], k: 1, imp: ['腸音存在、沒有腸阻塞或穿孔的跡象:沒有活性碳的禁忌', 'Bowel sounds present with no sign of obstruction or perforation: no contraindication to charcoal'] }],
      neuro: [{ f: ['GCS E3V5M6;坐著會搖晃,指鼻測試不準;四肢力量對稱', 'GCS E3V5M6; sways when sitting, inaccurate finger-to-nose; symmetrical limb power'], abn: 1 },
        { w: { t: 40, not: IN_TIME }, f: ['GCS E2V2M5;咳嗽反射變弱', 'GCS E2V2M5; weak cough reflex'], abn: 1, k: 1, imp: ['意識變差、咳嗽反射變弱:沒有插管就不能再灌活性碳', 'Falling consciousness with a weak cough: no more charcoal unless she is intubated'] }],
      skin: [{ f: ['皮膚溫暖、不特別乾也不濕;無針孔、無貼片', 'Warm skin, neither particularly dry nor sweaty; no needle marks or patches'] }]
    },
    res: {
      poc_glu: [{ r: ['血糖 98 mg/dL', 'Glucose 98 mg/dL'] }],
      ecg: [{ r: ['竇性心搏過速 104/分,QRS 96 ms,QTc 440 ms', 'Sinus tachycardia 104/min, QRS 96 ms, QTc 440 ms'] }],
      vbg: [{ r: ['pH 7.37、pCO₂ 44 mmHg、乳酸 1.4', 'pH 7.37, pCO₂ 44 mmHg, lactate 1.4'] }],
      chem: [{ r: ['Na 137、K 4.0、肌酸酐 0.7 mg/dL', 'Na 137, K 4.0, creatinine 0.7 mg/dL'] }],
      tox: [{ r: ['酒精未檢出', 'Ethanol undetectable'] }],
      apap_lv: [{ r: ['未檢出', 'Not detected'] }],
      cbz_lv: [{ r: ['28 mg/L(治療範圍 4–12)', '28 mg/L (therapeutic range 4–12)'], abn: 1, k: 1, imp: ['濃度已超過治療範圍兩倍,而且緩釋錠還在吸收', 'Already more than twice the therapeutic range, and a modified-release preparation is still being absorbed'] }]
    },
    consult: {
      tox: [{ r: ['毒物科:緩釋錠 67 mg/kg、服藥 90 分鐘,人還清醒能吞,單次活性碳 50 g 現在就給。之後如果濃度還在升,可以追加一劑,或改成多次活性碳(每 4 小時 50 g 或每 2 小時 25 g);這些都要她能保護呼吸道或已經插管才做。不要只為了灌活性碳去插鼻胃管。',
        'Toxicology: modified-release, 67 mg/kg, 90 minutes ago, and she is awake and swallowing, so give a single 50 g dose of activated charcoal now. If the concentration keeps rising, an additional dose or multiple-dose charcoal (50 g every 4 hours or 25 g every 2 hours) is appropriate, but only while she can protect her airway or once she is intubated. Do not pass a nasogastric tube solely to give charcoal.'] }],
      icu: [{ r: ['加護病房:緩釋錠過量會拖很久,意識可能再變差。可以收,請先把呼吸道顧好。', 'ICU: a modified-release overdose runs a long course and her consciousness may fall again. We can take her; look after the airway first.'] }],
      psy: [{ r: ['精神科:了解,她清醒、內科狀況穩定後我們就去評估,這段期間請有人陪。', 'Psychiatry: Understood. We will assess her once she is awake and medically stable; please keep someone with her meanwhile.'] }]
    },
    dxOpts: ['cbz', 'bzd', 'opioid', 'alcohol', 'stroke', 'seizure', 's_tox', 's_ams'],
    esc: [
      { id: 'gcs', ok: 1, t: ['更難叫醒、嗆咳或血氧下降 → 停止口服任何東西並立刻通知醫師', 'Harder to rouse, choking or falling saturation → nothing more by mouth and notify the physician at once'] },
      { id: 'sz', ok: 1, t: ['抽搐 → 通知醫師', 'Seizure → notify the physician'] },
      { id: 'force', ok: 0, t: ['睡著叫不醒時,把剩下的活性碳從嘴巴灌完', 'If she falls asleep and cannot be woken, pour the rest of the charcoal in by mouth'] }
    ],
    nextOk: ['poc_glu', 'ecg'],
    sbar: ['28 歲女性,癲癇病史,約 90 分鐘前吞服 carbamazepine 緩釋錠 200 毫克 20 顆(4 g,約 67 mg/kg)。到院 GCS 14,眼球震顫、步態不穩,吞嚥與咳嗽反射正常;心電圖 QRS 96 ms,血中濃度 28 mg/L。清醒時已給單次活性碳 50 g;緩釋錠還在吸收,意識可能再變差,需住院連續觀察並追蹤濃度。',
      '28-year-old woman with epilepsy who took 20 carbamazepine modified-release 200 mg tablets (4 g, about 67 mg/kg) roughly 90 minutes ago. On arrival GCS 14 with nystagmus and ataxia, swallow and cough intact; QRS 96 ms, serum concentration 28 mg/L. A single 50 g dose of activated charcoal was given while awake; the modified-release tablets are still being absorbed and her consciousness may fall again, so she needs admission with continuous observation and repeat concentrations.'],
    rules: {
      dx: { core: ['cbz'], syn: ['s_tox'], must: ['cbz'], confirm: { or: [{ done: 'hx:scene' }, { done: 'cbz_lv' }] }, verify: { any: ['ord:cbz_lv', 'ord:charcoal'] } },
      tx: [
        { l: ['問出藥名、劑型、數量與服藥時間', 'Drug, formulation, amount and time of ingestion established'], w: { done: 'hx:scene' }, src: 'R65', why: ['要不要給活性碳,主要取決於毒物種類、服藥後經過的時間、依劑量預期的嚴重度,以及有沒有解毒劑或其他治療', 'Whether to give activated charcoal depends mainly on the nature of the poison, the time since ingestion, the severity expected from the dose, and the availability of antidotes or other treatments'] },
        { l: ['還能保護呼吸道時給單次活性碳(或先插管再給)', 'Single-dose activated charcoal given while she can protect her airway (or after intubation)'], w: { done: 'charcoal', or: [IN_TIME, { before: ['intubate', 'charcoal'] }] }, src: 'R65', why: ['Carbamazepine 緩釋劑型、劑量達 25 mg/kg 以上:服藥後 3 小時內建議給單次活性碳(強建議、證據等級 C),4 小時內仍可考慮;成人劑量 50 g。本例 67 mg/kg、90 分鐘', 'Modified-release carbamazepine at 25 mg/kg or more: single-dose activated charcoal is recommended up to 3 hours after ingestion (strong recommendation, level C evidence) and suggested up to 4 hours; the adult dose is 50 g. Here: 67 mg/kg at 90 minutes'] },
        { l: ['蓄意過量:會診精神科', 'Deliberate overdose: psychiatry consulted'], w: { done: 'consult:psy' }, src: 'R42', why: ['自傷後要儘早由精神專業人員做心理社會評估,不要等內科治療結束', 'After self-harm a psychosocial assessment by a mental health professional should happen early, not after medical treatment is finished'] }
      ],
      re: [
        { l: ['給活性碳後重新評估意識或生命徵象', 'Consciousness or vital signs reassessed after the charcoal'], w: { re: { what: ['vit', 'pe:neuro', 'pe:gen'], after: ['charcoal'] } }, src: 'R65', ev: 'part', evn: ['原文寫的是:呼吸道保護反射有消失之虞、或預期會消失的病人,不建議給活性碳(強建議)。給完之後重新評估是由此延伸', 'The source says charcoal is recommended against when airway protective reflexes are at risk or expected to become absent (strong recommendation). Reassessing after the dose is an extension of that'], why: ['緩釋錠還在吸收,意識可能變差;一旦保護不了呼吸道,就不能再給口服的東西', 'The modified-release tablets are still being absorbed and consciousness may fall; once she cannot protect her airway nothing more should go in by mouth'] },
        { l: ['會診毒物科討論追加劑量或多次活性碳', 'Toxicology consulted about an additional dose or multiple-dose charcoal'], w: { done: 'consult:tox' }, src: 'R65', why: ['Carbamazepine 是適合追加一劑活性碳完成腸胃道除污、也適合用多次活性碳加速排除的藥物;做這類決定時,毒藥物諮詢中心或毒物科會診可以協助', 'Carbamazepine is one of the poisons for which an additional dose of charcoal to complete decontamination, and multiple-dose charcoal to enhance elimination, are appropriate; a poison centre or toxicology consultation can assist with these decisions'] }
      ],
      resp: [{ ok: ['partial', 'na'] }],
      dispo: [{ ok: ['icu', 'ward'] }],
      crit: [
        { id: 'lateac', l: ['意識變差後沒有插管就灌活性碳', 'Charcoal given after her consciousness fell, without intubation'], w: UNSAFE, clue: ['pe:neuro', 'pe:gen'], fix: ['呼吸道保護反射消失而沒有插管的病人,不可給活性碳(強建議);要給就先插管保護呼吸道。最早可以在她還清醒、吞嚥不嗆時就給', 'Activated charcoal must not be given to a patient whose airway protective reflexes are absent and who is not intubated (strong recommendation); intubate first if it is to be given. The earliest fix was to give it while she was still awake and swallowing safely'], src: 'R65' },
        { id: 'home', l: ['觀察一下就返家', 'Sent home after a short observation'], w: { dispo: 'home' }, clue: ['hx:scene', 'cbz_lv'], fix: ['Carbamazepine 過量的毒性會拖長而且反覆,常需要插管與加護照護;本例又是緩釋錠、濃度已超過治療範圍兩倍,而且是蓄意服藥', 'Carbamazepine overdose causes prolonged, cyclical toxicity that often needs intubation and critical care; this was also a modified-release preparation with a concentration already more than twice the therapeutic range, and the overdose was deliberate'], src: 'R65' }
      ]
    }
  };

  /* ───────────── 一床快診:吞了媽媽的心臟藥 ─────────────
     od_digoxin:急性大量 digoxin 過量。情境改編自開放取用(CC BY 4.0)的病例報告 R67:
     30 多歲女性、憂鬱症、蓄意吞服大量 digoxin 0.25 mg 錠劑,噁心嘔吐,血中濃度 >7 ng/mL,之後出現房室傳導阻斷並放了暫時性節律器。
     本病例的劑量、時間、生命徵象、血鉀與病程都是為教學重寫的虛構內容,不是該報告的數據。
     計分依據是 AHA 2025(R33,毛地黃一節)與國內解毒劑儲備網的治療指引(R66),不是病例報告本身。
     遊戲設定(待毒物科醫師覆核):25 分鐘沒給解毒劑就惡化、給藥 20 分鐘後改善 —— 原文寫的是多數在 30–45 分鐘內改善,這裡為了遊戲節奏縮短。 */
  Object.assign(OC.REFS, {
    R66: ['衛生福利部全國解毒劑儲備網(臺北榮民總醫院職業醫學及臨床毒物部). 毛地黃或動植物強心配醣體中毒之治療(更新 2023/03/06、校訂 2023/04/27);解毒劑如何使用:Digoxin immune Fab 條目. pcc-vghtpe.tw/stocking', '2023'],
    R67: ['Li H, Zhang CH, Liu MW. A case of digoxin intoxication caused by short-term massive overdose: Case report. Medicine (Baltimore) 2024;103(4):e37034 (PMC10817167; CC BY 4.0)', '2024']
  });
  Object.assign(OC.ORD, {
    dig_lv: o(['血中 digoxin 濃度', 'Serum digoxin concentration'], 'lab', 4, 40, ['未檢出', 'Not detected']),
    digifab: o(['Digoxin 專一性抗體片段(DigiFab)', 'Digoxin-specific antibody fragments (DigiFab)'], 'tx', 10, 0, null, ['解毒劑儲備網(R66):急性中毒先給 1–2 瓶(40–80 mg),1 小時內心電圖、血行動力學、血鉀沒有改善可重複。傳統算法的瓶數上限 = 服用總量(mg)× 0.8 ÷ 0.5;劑量不明的急性大量中毒給 10 瓶、靜脈輸注 30 分鐘,心跳停止時快速靜脈注射。國內由毒藥物防治諮詢中心配置在特定醫院,要先聯絡。給藥後總濃度會假性升高;注意低血鉀、原有心衰竭或心房顫動惡化', 'Antidote network (R66): in acute poisoning give 1–2 vials (40–80 mg) first and repeat if the ECG, hemodynamics and potassium have not improved within 1 hour. The traditional upper limit in vials = total dose ingested (mg) × 0.8 ÷ 0.5; for an acute massive overdose of unknown amount give 10 vials by IV infusion over 30 minutes, or by rapid IV injection in cardiac arrest. In Taiwan it is stocked at designated hospitals through the poison centre, so call first. Total digoxin concentrations read falsely high afterwards; watch for hypokalemia and worsening of underlying heart failure or atrial fibrillation'], 'R66')
  });
  Object.assign(OC.DX, { digoxin: ['Digoxin(毛地黃)過量', 'Digoxin overdose'] });

  const FABLATE = { t: 25, notDone: ['digifab'] };
  const FABOK = { since: { ids: ['digifab'], m: 20 } };
  OC.cases.od_digoxin = {
    fam: 'misc', age: 36, sex: 'F', arrive: '119', basis: 'R67', cc: ['吞了媽媽的心臟藥,噁心、全身無力', 'Swallowed her mother\'s heart tablets; nauseated and weak all over'],
    triage: { lv: 2, why: ['蓄意服藥過量合併心搏過緩(48/分)', 'Deliberate overdose with bradycardia (48/min)'] },
    emt: ['119 交班:36 歲女性,女兒放學回家發現媽媽坐在浴室地上乾嘔,旁邊有阿嬤的藥罐。現場意識清楚,血壓 104/62、心搏 48 不規則、呼吸 18/分、SpO₂ 97%。現場血糖 102。吐過一次。藥罐我們帶來了。',
      'EMS handover: 36-year-old woman found by her daughter after school, retching on the bathroom floor beside her own mother\'s medicine bottle. Alert on scene, BP 104/62, HR 48 and irregular, RR 18/min, SpO₂ 97%. Scene glucose 102. Vomited once. We brought the bottle.'],
    course: [
      { v: { sbp: 104, dbp: 62, hr: 48, rr: 18, spo2: 97, t: 36.4, gcs: 15, pain: 0 } },
      { w: { since: { ids: ['atropine'], m: 2 }, notDone: ['digifab'] }, v: { hr: 52 } },
      { w: FABLATE, v: { sbp: 78, dbp: 46, hr: 34, gcs: 13 } },
      { w: FABOK, v: { sbp: 110, dbp: 66, hr: 62, gcs: 15 } }
    ],
    events: [
      { id: 'worse', w: FABLATE, alert: 1, say: ['(護理師)醫師!她心跳掉到三十幾,監視器上一直有早期收縮,血壓 78/46,人開始恍神!', '(Nurse) Doctor! Her heart rate is in the thirties with constant ectopics on the monitor, BP is 78/46 and she is getting vague!'] },
      { id: 'better', w: FABOK, say: ['(護理師)解毒劑打完之後心跳回到六十幾了,她說沒那麼想吐。', '(Nurse) Since the antidote her heart rate is back in the sixties and she says the nausea is easing.'] }
    ],
    hx: [
      h('scene', 'emt', ['藥罐上寫什麼?少了多少?大概什麼時候吃的?', 'What does the bottle say, how much is missing, and roughly when did she take it?'], ['Digoxin 0.25 毫克,是她媽媽的藥,上週才領 60 顆,現在是空的。女兒說 45 分鐘前媽媽還在廚房,應該是那之後吃的。沒有別的藥殼。', 'Digoxin 0.25 mg, her mother\'s, 60 tablets dispensed last week and now empty. Her daughter says she was still in the kitchen 45 minutes ago, so she must have taken them after that. No other packaging.'],
        { k: 1, imp: ['60 顆 × 0.25 mg = 15 mg:成人超過 10 mg 就是可能心跳停止的危險量', '60 tablets × 0.25 mg = 15 mg: over 10 mg in an adult is an amount that carries a risk of cardiac arrest'] }),
      h('pt', 'pt', ['現在哪裡不舒服?', 'How are you feeling now?'], ['一直想吐……全身沒力氣,心臟跳得怪怪的,一下有一下沒有。', 'I keep wanting to be sick… no strength anywhere, and my heart feels odd, like it keeps missing.'],
        { k: 1 }),
      h('why', 'pt', ['是不小心吃錯,還是想傷害自己?', 'Was this a mistake, or did you mean to harm yourself?'], ['(哭)我不想活了……一次全部吞下去的。', '(Crying) I didn\'t want to live any more… I swallowed them all at once.'],
        { k: 1, imp: ['蓄意、一次吞服:急性大量中毒', 'Deliberate, all at once: an acute massive overdose'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['憂鬱症三年,抗憂鬱藥吃得不規則。沒有心臟病、腎臟病,自己沒有在吃 digoxin。體重 50 公斤。無藥物過敏。', 'Depression for three years, taking antidepressants irregularly. No heart or kidney disease and not on digoxin herself. Weight 50 kg. No drug allergies.'],
        { k: 1, imp: ['平常沒在吃:不是慢性蓄積,是急性中毒', 'Not a regular user: this is acute poisoning, not chronic accumulation'] })
    ],
    pe: {
      gen: [{ f: ['清醒、臉色蒼白、不時乾嘔', 'Alert, pale, retching from time to time'], abn: 1 },
        { w: FABLATE, f: ['反應變慢、冒冷汗', 'Slower to respond and clammy'], abn: 1, k: 1 }],
      heart: [{ f: ['心跳慢而不規則,約 48/分;無雜音', 'Slow, irregular heartbeat at about 48/min; no murmur'], abn: 1, k: 1 }],
      chest: [{ f: ['兩側呼吸音清楚', 'Clear breath sounds on both sides'] }],
      abd: [{ f: ['腹部柔軟,上腹輕壓不適;腸音存在', 'Soft abdomen with mild epigastric discomfort; bowel sounds present'] }],
      neuro: [{ f: ['GCS E4V5M6;無局部神經學缺損', 'GCS E4V5M6; no focal neurological deficit'] }],
      skin: [{ f: ['四肢偏涼;無針孔、無貼片', 'Cool extremities; no needle marks or patches'] }]
    },
    res: {
      poc_glu: [{ r: ['血糖 102 mg/dL', 'Glucose 102 mg/dL'] }],
      ecg: [{ r: ['竇性心律合併第二度房室傳導阻斷,心室率 48/分,偶發心室早期收縮', 'Sinus rhythm with second-degree atrioventricular block, ventricular rate 48/min, occasional ventricular ectopics'], abn: 1, k: 1, imp: ['吞了 15 mg 又已經有傳導阻斷:要準備解毒劑', '15 mg ingested and conduction block already: get the antidote ready'] },
        { w: FABLATE, r: ['高度房室傳導阻斷,心室率 34/分,頻發心室早期收縮呈二聯律', 'High-grade atrioventricular block, ventricular rate 34/min, frequent ventricular ectopics in bigeminy'], abn: 1, k: 1 },
        { w: FABOK, r: ['竇性心律 62/分,第一度房室傳導阻斷', 'Sinus rhythm 62/min with first-degree atrioventricular block'], abn: 1 }],
      chem: [{ r: ['Na 138、K 6.1、肌酸酐 0.8 mg/dL', 'Na 138, K 6.1, creatinine 0.8 mg/dL'], abn: 1, k: 1, imp: ['血鉀 6.1 合併心電圖變化:急性毛地黃中毒的高血鉀代表中毒嚴重,優先考慮解毒劑', 'Potassium 6.1 with ECG changes: hyperkalemia in acute digoxin poisoning marks severity, and the antidote comes first'] },
        { w: FABOK, r: ['Na 138、K 4.6、肌酸酐 0.8 mg/dL', 'Na 138, K 4.6, creatinine 0.8 mg/dL'] }],
      vbg: [{ r: ['pH 7.38、pCO₂ 40 mmHg、乳酸 1.6', 'pH 7.38, pCO₂ 40 mmHg, lactate 1.6'] }],
      trop: [{ r: ['Troponin 在參考範圍內', 'Troponin within the reference range'] }],
      dig_lv: [{ r: ['8.2 ng/mL(服藥後約 1 小時抽的,藥物還在分布)', '8.2 ng/mL (drawn about 1 hour after ingestion, while the drug is still distributing)'], abn: 1, imp: ['太早抽的濃度不能用來算劑量;要看的是服藥後 6–8 小時的濃度', 'A concentration drawn this early cannot be used to calculate a dose; the one that counts is at 6–8 hours after ingestion'] }]
    },
    consult: {
      tox: [{ r: ['毒物科:成人一次吞 15 mg、血鉀 6.1 又有傳導阻斷,符合用 DigiFab 的條件。我幫你調藥,先給 1–2 瓶,1 小時內看心電圖、血壓和血鉀,沒有改善再追加。高血鉀先不要急著用胰島素去壓,解毒劑給了鉀就會回來;之後反而要注意低血鉀。連續心電圖監測至少 12–24 小時。', 'Toxicology: 15 mg at once in an adult, potassium 6.1 and conduction block meet the criteria for DigiFab. I will arrange the supply; give 1–2 vials first, then check the ECG, blood pressure and potassium within 1 hour and give more if there is no improvement. Do not rush to drive the potassium down with insulin: it comes back once the antidote is in, and afterwards hypokalemia is the thing to watch. Continuous ECG monitoring for at least 12–24 hours.'] }],
      cv: [{ r: ['心臟科:先用解毒劑。藥物無效或拿不到藥、又是嚴重緩脈或高度傳導阻斷時,我們可以放暫時性節律器。', 'Cardiology: the antidote comes first. If drugs fail or cannot be obtained and she has severe bradycardia or high-grade block, we can place a temporary pacing wire.'] }],
      icu: [{ r: ['加護病房:可以收,我們會持續監測心律和血鉀。', 'ICU: We can take her and will keep her on rhythm and potassium monitoring.'] }],
      psy: [{ r: ['精神科:了解。內科狀況穩定後我們就去評估,這段期間請有人陪著她。', 'Psychiatry: Understood. We will assess her once she is medically stable; please keep someone with her meanwhile.'] }]
    },
    dxOpts: ['digoxin', 'bb', 'ccb', 'hyperk', 'avb', 'stemi', 's_tox'],
    esc: [
      { id: 'hr', ok: 1, t: ['心跳低於 40、心室性心律不整或收縮壓 <90 → 立刻通知醫師', 'Heart rate under 40, ventricular arrhythmia or SBP <90 → notify the physician at once'] },
      { id: 'k', ok: 1, t: ['血鉀回報(偏高或偏低)都要通知醫師', 'Notify the physician of every potassium result, high or low'] },
      { id: 'wait', ok: 0, t: ['等 6–8 小時後的濃度出來,再決定要不要給解毒劑', 'Wait for the 6–8 hour concentration before deciding on the antidote'] }
    ],
    nextOk: ['ecg', 'monitor'],
    sbar: ['36 歲女性,憂鬱症,約 45 分鐘前一次吞服 digoxin 0.25 毫克 60 顆(15 mg),平常沒有服用。到院清醒,血壓 104/62、心搏 48;心電圖第二度房室傳導阻斷,血鉀 6.1。已會診毒物科給 DigiFab,給藥後心搏 62、血鉀 4.6。需加護病房連續心電圖監測至少 12–24 小時並追蹤血鉀。',
      '36-year-old woman with depression who took 60 digoxin 0.25 mg tablets (15 mg) at once about 45 minutes ago; not a regular user. Alert on arrival, BP 104/62, HR 48; second-degree atrioventricular block on ECG, potassium 6.1. Toxicology consulted and DigiFab given, after which HR 62 and potassium 4.6. Needs ICU with continuous ECG monitoring for at least 12–24 hours and repeat potassium.'],
    rules: {
      dx: { core: ['digoxin'], syn: ['s_tox'], must: ['digoxin'], confirm: { or: [{ done: 'hx:scene' }, { done: 'dig_lv' }] }, verify: { any: ['ord:ecg', 'ord:digifab', 'ord:dig_lv'] } },
      tx: [
        { l: ['做心電圖並接上連續監測', 'ECG obtained and continuous monitoring started'], w: { done: ['ecg', 'monitor'] }, src: 'R66', why: ['藥物分布到心肌需要時間,尖峰效應可能到 6–12 小時後才出現;急性暴露的病人建議連續心電圖監測至少 12–24 小時', 'The drug takes time to distribute to the myocardium and the peak effect may not appear until 6–12 hours; continuous ECG monitoring for at least 12–24 hours is advised after an acute exposure'] },
        { l: ['驗血鉀', 'Potassium checked'], w: { done: 'chem' }, src: 'R66', why: ['急性中毒容易高血鉀;血鉀 >5.5 mmol/L 合併心電圖變化是用解毒劑的條件之一,而且這時應優先考慮解毒劑,用藥物降血鉀要審慎', 'Hyperkalemia is common in acute poisoning; potassium above 5.5 mmol/L with ECG changes is one of the criteria for the antidote, which then takes priority, and potassium-lowering drugs should be used with caution'] },
        { l: ['危及生命的 digoxin 中毒:給 digoxin 專一性抗體片段', 'Life-threatening digoxin poisoning: digoxin-specific antibody fragments given'], w: { done: 'digifab' }, src: 'R33', evx: ['國內解毒劑儲備網(R66)的使用條件:急性大量中毒,合併血鉀 >5.5 mmol/L,加上致命型心律不整,或心跳停止風險高(成人服用超過 10 mg、服藥後 6–8 小時濃度超過 10 ng/mL)。本例 15 mg、血鉀 6.1、已有傳導阻斷', 'Taiwan antidote network (R66) criteria: acute massive poisoning with potassium above 5.5 mmol/L, plus a life-threatening arrhythmia or a high risk of cardiac arrest (an adult ingestion over 10 mg, or a concentration over 10 ng/mL at 6–8 hours). Here: 15 mg, potassium 6.1 and conduction block already'], why: ['AHA 2025(Class 1):危及生命的 digoxin 或 digitoxin 中毒,成人與兒童都應給 digoxin-Fab;觀察性研究中多數病人的心律不整在 30–45 分鐘內改善', 'AHA 2025 (Class 1): digoxin-Fab should be administered to adults and children with life-threatening digoxin or digitoxin poisoning; in observational studies the arrhythmia resolved within 30–45 minutes in most cases'] },
        { l: ['會診毒物科(調度解毒劑與劑量)', 'Toxicology consulted (antidote supply and dosing)'], w: { done: 'consult:tox' }, src: 'R66', why: ['國內 DigiFab 由毒藥物防治諮詢中心專案採購,限量配置在解毒劑儲備網的特定醫院', 'In Taiwan DigiFab is purchased by the poison centre under a special programme and stocked in limited amounts at designated antidote-network hospitals'] },
        { l: ['蓄意過量:會診精神科', 'Deliberate overdose: psychiatry consulted'], w: { done: 'consult:psy' }, src: 'R42', why: ['自傷後要儘早由精神專業人員做心理社會評估,不要等內科治療結束', 'After self-harm a psychosocial assessment by a mental health professional should happen early, not after medical treatment is finished'] }
      ],
      re: [
        { l: ['給解毒劑後重做心電圖、重測生命徵象或追蹤血鉀', 'ECG repeated, vital signs rechecked or potassium followed after the antidote'], w: { re: { what: ['ecg', 'vit', 'chem'], after: ['digifab'] } }, src: 'R66', why: ['先給 1–2 瓶,1 小時內心電圖、血行動力學、血鉀沒有改善就重複給;給藥後也可能低血鉀', 'After the first 1–2 vials the dose is repeated if the ECG, hemodynamics and potassium have not improved within 1 hour; hypokalemia can also follow'] }
      ],
      resp: [{ w: FABOK, ok: ['improved', 'partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['icu'] }],
      crit: [
        { id: 'home', l: ['心跳回來就讓她返家', 'Sent home once the heart rate recovered'], w: { dispo: 'home' }, clue: ['hx:scene', 'ecg'], fix: ['急性暴露後尖峰效應可能到 6–12 小時才出現,要連續心電圖監測至少 12–24 小時;而且是蓄意服藥', 'After an acute exposure the peak effect may not appear until 6–12 hours, so continuous ECG monitoring is needed for at least 12–24 hours; the overdose was also deliberate'], src: 'R66' }
      ]
    }
  };
})();
