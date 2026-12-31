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

  /* 活性碳「來得及」:到院 39 分鐘內開單(醫囑要 7 分鐘完成,看開單時間);或先插管保護呼吸道再給 */
  const IN_TIME = { within: { 'ord:charcoal': 39 } };
  const SAFE = { or: [IN_TIME, { before: ['intubate', 'charcoal'] }] };
  const UNSAFE = { done: 'charcoal', not: SAFE };
  const GIVEN = { done: 'charcoal', or: SAFE.or };
  const CBZTUBE = { t: 40, not: IN_TIME, since: { ids: ['intubate'], m: 2 } };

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
        { k: 1, imp: ['清醒、能配合、吞嚥不嗆:現在還能保護呼吸道', 'Awake, cooperative and swallowing without choking: she can still protect her airway now'], w: { or: [{ tlt: 40 }, IN_TIME] } }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['癲癇,服用 carbamazepine 緩釋錠 200 毫克每天兩次,上個月體重 60 公斤。近半年因情緒低落在身心科追蹤。無藥物過敏。', 'Epilepsy on carbamazepine modified-release 200 mg twice daily; weight 60 kg last month. Followed in the mental health clinic for low mood over the past six months. No drug allergies.'],
        { k: 1, imp: ['4 g ÷ 60 kg ≈ 67 mg/kg,超過 25 mg/kg 的門檻', '4 g ÷ 60 kg ≈ 67 mg/kg, above the 25 mg/kg threshold'] })
    ],
    pe: {
      gen: [{ f: ['嗜睡但叫得醒,講話含糊、內容切題;能依指令動作', 'Drowsy but rousable; slurred speech that makes sense; follows commands'], abn: 1 },
        { w: { t: 40, not: IN_TIME }, f: ['痛刺激才睜眼,發出聽不懂的聲音;口中有分泌物積著', 'Opens her eyes only to pain and makes incomprehensible sounds; secretions pooling in her mouth'], abn: 1, k: 1 },
        { w: CBZTUBE, f: ['已插管,對痛刺激有反應', 'Intubated; responds to pain'], abn: 1 }],
      chest: [{ f: ['呼吸音清晰對稱,無囉音或喘鳴', 'Clear, symmetric breath sounds; no rales or wheeze'] },
        { w: { t: 40, done: 'charcoal', not: SAFE, since: { ids: ['charcoal'], m: 3 } }, f: ['兩側有粗囉音,呼吸費力', 'Coarse crackles on both sides with laboured breathing'], abn: 1 }],
      heent: [{ f: ['雙眼水平眼球震顫;瞳孔約 5 mm、對光反應稍慢;咳嗽與吞嚥反射正常', 'Horizontal nystagmus in both eyes; pupils about 5 mm with slightly slow light reflexes; cough and swallow intact'], abn: 1, k: 1, imp: ['眼球震顫+步態不穩+嗜睡:符合 carbamazepine 中毒;咳嗽與吞嚥反射還在', 'Nystagmus + ataxia + drowsiness fit carbamazepine toxicity; cough and swallow are still present'] },
        { w: { t: 40, not: IN_TIME }, f: ['瞳孔約 5 mm、對光反應稍慢;咳嗽反射變弱,口中有分泌物', 'Pupils about 5 mm with slightly slow light reflexes; weak cough reflex, secretions in the mouth'], abn: 1, k: 1 },
        { w: CBZTUBE, f: ['已插管;瞳孔約 5 mm、對光反應稍慢', 'Intubated; pupils about 5 mm with slightly slow light reflexes'], abn: 1 }],
      heart: [{ f: ['心搏約 104/分,規則,無雜音', 'Heart rate about 104/min, regular, no murmur'], abn: 1 }],
      abd: [{ f: ['腹部柔軟、無壓痛;腸音存在', 'Soft, non-tender abdomen; bowel sounds present'], k: 1, imp: ['腸音存在、沒有腸阻塞或穿孔的跡象:沒有活性碳的禁忌', 'Bowel sounds present with no sign of obstruction or perforation: no contraindication to charcoal'] }],
      neuro: [{ f: ['GCS E3V5M6;坐著會搖晃,指鼻測試不準;四肢力量對稱', 'GCS E3V5M6; sways when sitting, inaccurate finger-to-nose; symmetrical limb power'], abn: 1 },
        { w: { t: 40, not: IN_TIME }, f: ['GCS E2V2M5;咳嗽反射變弱', 'GCS E2V2M5; weak cough reflex'], abn: 1, k: 1, imp: ['意識變差、咳嗽反射變弱:沒有插管就不能再灌活性碳', 'Falling consciousness with a weak cough: no more charcoal unless she is intubated'] },
        { w: CBZTUBE, f: ['已插管,無法評估語言反應;對痛刺激有動作,四肢對稱', 'Intubated, verbal response cannot be assessed; moves to pain, limbs symmetrical'], abn: 1 }],
      skin: [{ f: ['皮膚溫暖、不特別乾也不濕;無針孔、無貼片', 'Warm skin, neither particularly dry nor sweaty; no needle marks or patches'] }]
    },
    res: {
      poc_glu: [{ r: ['血糖 98 mg/dL', 'Glucose 98 mg/dL'] }],
      ecg: [{ r: ['竇性心搏過速 104/分,QRS 96 ms,QTc 440 ms', 'Sinus tachycardia 104/min, QRS 96 ms, QTc 440 ms'] }],
      vbg: [{ r: ['pH 7.37、pCO₂ 44 mmHg、乳酸 1.4', 'pH 7.37, pCO₂ 44 mmHg, lactate 1.4'] }],
      chem: [{ r: ['Na 137、K 4.0、肌酸酐 0.7 mg/dL', 'Na 137, K 4.0, creatinine 0.7 mg/dL'] }],
      tox: [{ r: ['酒精未檢出', 'Ethanol undetectable'] }],
      apap_lv: [{ r: ['未檢出', 'Not detected'] }],
      cxr: [{ r: ['肺野目前清晰', 'Lung fields clear for now'] },
        { w: { t: 40, done: 'charcoal', not: SAFE, since: { ids: ['charcoal'], m: 3 } }, r: ['還看不到明顯浸潤;才剛嗆到,不能靠這張排除吸入', 'No clear infiltrate yet; so soon after the event, this film does not exclude aspiration'] }],
      cbz_lv: [{ r: ['28 mg/L(治療範圍 4–12)', '28 mg/L (therapeutic range 4–12)'], abn: 1, k: 1, imp: ['濃度已超過治療範圍兩倍,而且緩釋錠還在吸收', 'Already more than twice the therapeutic range, and a modified-release preparation is still being absorbed'] }]
    },
    consult: {
      tox: [{ r: ['毒物科:緩釋錠 67 mg/kg、服藥 90 分鐘,人還清醒能吞,單次活性碳 50 g 現在就給。之後如果濃度還在升,可以追加一劑,或改成多次活性碳(每 4 小時 50 g 或每 2 小時 25 g);這些都要她能保護呼吸道或已經插管才做。不要只為了灌活性碳去插鼻胃管。',
        'Toxicology: modified-release, 67 mg/kg, 90 minutes ago, and she is awake and swallowing, so give a single 50 g dose of activated charcoal now. If the concentration keeps rising, an additional dose or multiple-dose charcoal (50 g every 4 hours or 25 g every 2 hours) is appropriate, but only while she can protect her airway or once she is intubated. Do not pass a nasogastric tube solely to give charcoal.'] },
        { w: { done: 'intubate', notDone: ['charcoal'] }, r: ['毒物科:她已經插管,呼吸道有保護,而且還在服藥後 3 小時內,可以從胃管給單次活性碳 50 g。之後濃度還在升,再討論追加一劑或多次活性碳。', 'Toxicology: she is intubated, so the airway is protected, and she is still within 3 hours of ingestion: a single 50 g dose of activated charcoal can go through the gastric tube. If the concentration keeps rising we can discuss an additional dose or multiple-dose charcoal.'] },
        { w: GIVEN, r: ['毒物科:活性碳已經給了。接下來追蹤濃度和意識;濃度還在升,可以追加一劑或改成多次活性碳(每 4 小時 50 g 或每 2 小時 25 g),前提是她能保護呼吸道或已經插管。', 'Toxicology: the charcoal is in. Follow the concentration and her conscious level; if the concentration keeps rising, an additional dose or multiple-dose charcoal (50 g every 4 hours or 25 g every 2 hours) is appropriate, provided she can protect her airway or is intubated.'] },
        { w: { t: 40, not: IN_TIME, notDone: ['intubate'] }, r: ['毒物科:她現在叫不太醒、咳嗽反射變弱,不要從嘴巴給任何東西,活性碳也一樣。先評估插管;呼吸道保護好之後,再討論要不要給活性碳。', 'Toxicology: she is now hard to rouse with a weak cough, so give nothing by mouth, charcoal included. Assess her for intubation first; once the airway is protected we can discuss charcoal.'] },
        { w: UNSAFE, r: ['毒物科:她在保護不了呼吸道的時候吃了活性碳,可能已經嗆入。先處理呼吸道和氧合,不要再給活性碳;需要的話插管並照胸部 X 光。', 'Toxicology: she was given charcoal when she could not protect her airway and may have aspirated. Deal with the airway and oxygenation first and give no more charcoal; intubate if needed and get a chest X-ray.'] }],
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
        { l: ['還能保護呼吸道時給單次活性碳(或先插管再給)', 'Single-dose activated charcoal given while she can protect her airway (or after intubation)'], w: { done: 'charcoal', or: [IN_TIME, { before: ['intubate', 'charcoal'] }] }, src: 'R65', why: ['Carbamazepine 緩釋劑型、劑量達 25 mg/kg 以上:服藥後 3 小時內建議給單次活性碳(強建議、證據等級 C),4 小時內仍可考慮;成人劑量 50 g。本例 67 mg/kg、90 分鐘。指引同時提醒:預期會失去呼吸道保護反射的人不要給。她現在 GCS 14、咳嗽與吞嚥正常,本題判斷此刻給的好處大於風險;給的時候坐直、備好抽吸,意識一變差就停', 'Modified-release carbamazepine at 25 mg/kg or more: single-dose activated charcoal is recommended up to 3 hours after ingestion (strong recommendation, level C evidence) and suggested up to 4 hours; the adult dose is 50 g. Here: 67 mg/kg at 90 minutes. The same guideline advises against charcoal when loss of airway reflexes is expected. She is GCS 14 with a normal cough and swallow, so this stage judges the benefit to outweigh the risk right now; sit her up, have suction ready and stop if she becomes drowsier'] },
        { l: ['蓄意過量:會診精神科', 'Deliberate overdose: psychiatry consulted'], w: { done: 'consult:psy' }, src: 'R42', why: ['自傷後要儘早由精神專業人員做心理社會評估,不要等內科治療結束', 'After self-harm a psychosocial assessment by a mental health professional should happen early, not after medical treatment is finished'] }
      ],
      re: [
        { l: ['給活性碳後重新評估意識或生命徵象', 'Consciousness or vital signs reassessed after the charcoal'], w: { re: { what: ['vit', 'pe:neuro', 'pe:gen'], after: ['charcoal'] } }, src: 'R65', ev: 'part', evn: ['原文寫的是:呼吸道保護反射有消失之虞、或預期會消失的病人,不建議給活性碳(強建議)。給完之後重新評估是由此延伸', 'The source says charcoal is recommended against when airway protective reflexes are at risk or expected to become absent (strong recommendation). Reassessing after the dose is an extension of that'], why: ['緩釋錠還在吸收,意識可能變差;一旦保護不了呼吸道,就不能再給口服的東西', 'The modified-release tablets are still being absorbed and consciousness may fall; once she cannot protect her airway nothing more should go in by mouth'] },
        { l: ['會診毒物科討論追加劑量或多次活性碳', 'Toxicology consulted about an additional dose or multiple-dose charcoal'], w: { done: 'consult:tox' }, src: 'R65', why: ['Carbamazepine 是適合追加一劑活性碳完成腸胃道除污、也適合用多次活性碳加速排除的藥物;做這類決定時,毒藥物諮詢中心或毒物科會診可以協助', 'Carbamazepine is one of the poisons for which an additional dose of charcoal to complete decontamination, and multiple-dose charcoal to enhance elimination, are appropriate; a poison centre or toxicology consultation can assist with these decisions'] }
      ],
      resp: [{ w: UNSAFE, ok: ['worse'] }, { w: { t: 40, not: IN_TIME }, ok: ['worse', 'partial', 'na'] }, { ok: ['partial', 'na'] }],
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
      tox: [{ r: ['毒物科:成人一次吞 15 mg、血鉀 6.1 又有傳導阻斷,符合用 DigiFab 的條件。我幫你調藥,先給 1–2 瓶,1 小時內看心電圖、血壓和血鉀,沒有改善再追加。高血鉀先不要急著用胰島素去壓,解毒劑給了鉀就會回來;之後反而要注意低血鉀。連續心電圖監測至少 12–24 小時。另外,她是一次吞 15 mg(約 300 µg/kg),到院還不到一小時:人清醒、沒有一直吐的話,可以同時給單次活性碳 50 g。活性碳不能耽誤解毒劑,正在嘔吐時先不要給。', 'Toxicology: 15 mg at once in an adult, potassium 6.1 and conduction block meet the criteria for DigiFab. I will arrange the supply; give 1–2 vials first, then check the ECG, blood pressure and potassium within 1 hour and give more if there is no improvement. Do not rush to drive the potassium down with insulin: it comes back once the antidote is in, and afterwards hypokalemia is the thing to watch. Continuous ECG monitoring for at least 12–24 hours. Also, she took 15 mg at once (about 300 µg/kg) and arrived within the hour: if she is alert and not vomiting repeatedly, a single 50 g dose of activated charcoal can be given as well. It must not delay the antidote, and hold it while she is actively vomiting.'] }],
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

  /* ───────────── 一床快診:吃完自製香腸後嘴唇發紫 ─────────────
     methb_nitrite:亞硝酸鹽造成的變性血紅素血症。情境改編自開放取用(CC BY 4.0)的病例報告 R69:
     52 歲女性,食物中毒後喘與發紺,血氧 85%、給氧不改善,動脈 pO₂ 正常,變性血紅素升高,用甲烯藍治療。
     本病例的暴露來源(自製香腸)、時間、生命徵象、變性血紅素 38% 與病程都是為教學重寫的虛構內容;原報告是 16.8%。
     計分依據是 AHA 2025(R33,變性血紅素血症一節)與解毒劑儲備網 Methylene Blue 條目(R68)。
     遊戲設定(待毒物科醫師覆核):30 分鐘沒給甲烯藍就惡化、給藥 20 分鐘後血氧回到 96%、追蹤的變性血紅素 6%;「抽出來的血偏褐色」是常見描述,沒有另外引用出處。 */
  Object.assign(OC.REFS, {
    R68: ['衛生福利部全國解毒劑儲備網(臺北榮民總醫院毒藥物防治諮詢中心). 解毒劑如何使用:Methylene Blue 條目(最後更新 2025/2/11). pcc-vghtpe.tw/stocking', '2025'],
    R69: ['Tabrah A. Methemoglobinemia Preceded by Food Poisoning: A Case Report. Cureus 2024;16(11):e73412. doi:10.7759/cureus.73412 (PMC11551528; CC BY 4.0)', '2024']
  });
  Object.assign(OC.ORD, {
    methb: o(['變性血紅素濃度(血液氣體 CO-oximetry)', 'Methemoglobin level (blood gas co-oximetry)'], 'lab', 3, 10, ['MetHb 0.8%', 'MetHb 0.8%']),
    mb: o(['甲烯藍(methylene blue)靜脈注射', 'IV methylene blue'], 'tx', 6, 0, null, ['解毒劑儲備網(R68):成人 1–2 mg/kg(1% 注射液 5–10 mL),靜脈注射 5–30 分鐘;給藥後 1 小時內重新評估,必要時 30–60 分鐘內可重複,總量不超過 7 mg/kg。治療前後都要測變性血紅素濃度。尿液、唾液會變藍綠色。AHA 2025(R33):G6PD 缺乏的病人可能無效並造成溶血', 'Antidote network (R68): adults 1–2 mg/kg (5–10 mL of the 1% solution) IV over 5–30 minutes; reassess within 1 hour and repeat within 30–60 minutes if needed, to a total of no more than 7 mg/kg. Measure methemoglobin before and after treatment. Urine and saliva turn blue-green. AHA 2025 (R33): in G6PD deficiency it may not work and may cause hemolysis'], 'R68')
  });
  Object.assign(OC.DX, { methb: ['變性血紅素血症(亞硝酸鹽)', 'Methemoglobinemia (nitrite)'] });

  const MBLATE = { t: 30, notDone: ['mb'] };
  const MBOK = { since: { ids: ['mb'], m: 20 } };
  OC.cases.methb_nitrite = {
    fam: 'misc', age: 52, sex: 'F', arrive: 'walk', basis: 'R69', cc: ['午餐後頭痛、嘔吐、喘,嘴唇發紫', 'Headache, vomiting and breathlessness after lunch, with blue lips'],
    triage: { lv: 2, why: ['發紺、SpO₂ 85%,呼吸 24/分', 'Cyanosis, SpO₂ 85%, respiratory rate 24/min'] },
    course: [
      { v: { sbp: 102, dbp: 60, hr: 118, rr: 24, spo2: 85, t: 36.6, gcs: 15, pain: 3 } },
      { w: { any: ['o2', 'o2_100'] }, v: { spo2: 86 } },
      { w: MBLATE, v: { sbp: 88, dbp: 52, hr: 132, rr: 28, spo2: 84, gcs: 13 } },
      { w: MBOK, v: { sbp: 112, dbp: 68, hr: 92, rr: 18, spo2: 96, gcs: 15, pain: 1 } }
    ],
    events: [
      { id: 'o2', w: { since: { ids: ['o2', 'o2_100'], m: 3 }, notDone: ['mb'] }, say: ['(護理師)醫師,氧氣開到最大了,血氧還是 86%,嘴唇一樣紫。剛剛抽出來的血顏色很深,偏褐色。', '(Nurse) Doctor, the oxygen is turned right up and her saturation is still 86% with the same blue lips. The blood I just drew is very dark, almost brown.'] },
      { id: 'worse', w: MBLATE, alert: 1, say: ['(護理師)醫師!她開始恍神、答話變慢,心跳 132、血壓 88/52!', '(Nurse) Doctor! She is getting vague and slow to answer, heart rate 132 and BP 88/52!'] },
      { id: 'better', w: MBOK, say: ['(護理師)甲烯藍打完之後嘴唇變紅了,血氧 96%。她的尿是藍綠色的。', '(Nurse) Her lips have pinked up since the methylene blue and her saturation is 96%. Her urine is blue-green.'] }
    ],
    hx: [
      h('sx', 'pt', ['什麼時候開始不舒服?怎麼個不舒服?', 'When did this start, and what does it feel like?'], ['中午吃完飯大概半小時就頭痛、想吐,吐了兩次。後來越來越喘,頭很暈,我先生說我嘴唇變紫色。', 'About half an hour after lunch I got a headache and felt sick, and vomited twice. Then I got more and more breathless and dizzy, and my husband said my lips had gone blue.'],
        { k: 1 }),
      h('food', 'pt', ['中午吃了什麼?有沒有別人一起吃?', 'What did you eat at lunch, and did anyone else eat it?'], ['吃親戚自己灌的香腸,這批顏色特別紅。我先生只吃一小塊,他現在也說頭暈,人在外面等。', 'Sausages a relative made at home; this batch was unusually red. My husband had only a small piece and now says he is dizzy too. He is waiting outside.'],
        { k: 1, imp: ['自製醃肉、顏色特別紅、同桌的人也不舒服:想到亞硝酸鹽', 'Home-cured meat, unusually red, and a second person unwell: think of nitrite'] }),
      h('resp', 'pt', ['以前有氣喘、心臟病或肺的問題嗎?有沒有胸痛?', 'Any asthma, heart or lung disease before? Any chest pain?'], ['都沒有。不會胸痛,就是喘、頭暈。', 'None. No chest pain, just breathless and dizzy.']),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['高血壓,服用 amlodipine。沒有蠶豆症(G6PD 缺乏)的紀錄,家族也沒有。體重 55 公斤。無藥物過敏。', 'Hypertension on amlodipine. No record of G6PD deficiency (favism), and none in the family. Weight 55 kg. No drug allergies.'],
        { k: 1, imp: ['沒有 G6PD 缺乏,也沒有吃會增加血清素的藥(如 SSRI、SNRI、MAOI):可以用甲烯藍', 'No G6PD deficiency and no serotonergic drugs (such as an SSRI, SNRI or MAOI): methylene blue can be used'] })
    ],
    pe: {
      gen: [{ f: ['清醒、焦慮、呼吸偏快;嘴唇與指甲床呈藍灰色', 'Alert, anxious, breathing fast; lips and nail beds are blue-grey'], abn: 1, k: 1 },
        { w: MBLATE, f: ['反應變慢;發紺更明顯', 'Slower to respond; the cyanosis is more marked'], abn: 1, k: 1 },
        { w: MBOK, f: ['清醒;嘴唇與指甲床恢復紅潤', 'Alert; lips and nail beds are pink again'] }],
      chest: [{ f: ['兩側呼吸音清楚對稱,無喘鳴、無囉音;講話可以講完整句', 'Clear, symmetrical breath sounds with no wheeze or crackles; speaks in full sentences'], k: 1, imp: ['肺聽起來是好的,發紺卻這麼明顯:問題不在肺', 'The lungs sound normal yet she is this cyanosed: the lungs are not the problem'] }],
      heart: [{ f: ['心搏過速約 118/分,規則,無雜音', 'Tachycardia about 118/min, regular, no murmur'], abn: 1 }],
      abd: [{ f: ['腹部柔軟,上腹輕壓不適', 'Soft abdomen with mild epigastric discomfort'] }],
      neuro: [{ f: ['GCS E4V5M6;無局部神經學缺損', 'GCS E4V5M6; no focal neurological deficit'] }],
      skin: [{ f: ['皮膚藍灰色,四肢溫暖,微血管回填 2 秒', 'Blue-grey skin, warm extremities, capillary refill 2 seconds'], abn: 1 }]
    },
    res: {
      poc_glu: [{ r: ['血糖 112 mg/dL', 'Glucose 112 mg/dL'] }],
      ecg: [{ r: ['竇性心搏過速 118/分,無 ST 變化', 'Sinus tachycardia 118/min, no ST changes'] }],
      cxr: [{ r: ['肺野清晰,心臟大小正常', 'Clear lung fields, normal heart size'] }],
      cbc: [{ r: ['WBC 7,000、Hb 13.9 g/dL、血小板 180,000', 'WBC 7,000, Hb 13.9 g/dL, platelets 180,000'] }],
      chem: [{ r: ['Na 136、K 3.6、肌酸酐 0.7 mg/dL', 'Na 136, K 3.6, creatinine 0.7 mg/dL'] }],
      vbg: [{ r: ['pH 7.36、pCO₂ 32 mmHg、乳酸 3.4', 'pH 7.36, pCO₂ 32 mmHg, lactate 3.4'], abn: 1 }],
      cohb: [{ r: ['COHb 1%;同一份報告:變性血紅素 MetHb 38%', 'COHb 1%; the same report shows methemoglobin (MetHb) 38%'], abn: 1, k: 1, imp: ['不是一氧化碳;是變性血紅素 38%', 'Not carbon monoxide: methemoglobin is 38%'] }],
      methb: [{ r: ['MetHb 38%;動脈 pO₂ 92 mmHg(室內空氣下抽的,和指尖血氧 85% 不符)', 'MetHb 38%; arterial pO₂ 92 mmHg on room air (at odds with the pulse oximeter reading of 85%)'], abn: 1, k: 1, imp: ['pO₂ 正常、指尖血氧卻低、給氧不改善:變性血紅素血症;超過 30% 會有明顯症狀', 'Normal pO₂ with a low pulse oximeter reading that oxygen does not fix: methemoglobinemia; above 30% it causes obvious symptoms'] },
        { w: MBOK, r: ['MetHb 6%', 'MetHb 6%'], abn: 1 }]
    },
    consult: {
      tox: [{ r: ['毒物科:自製香腸、兩個人都不舒服、給氧無效的發紺,MetHb 38% 又有症狀,給甲烯藍 1–2 mg/kg,靜脈注射 5–30 分鐘。1 小時內重測 MetHb,沒降下來可以再給,總量不要超過 7 mg/kg。她先生也要抽血。尿變藍綠色是藥的顏色;藥在血中也會讓指尖血氧讀數偏低,要確認血氧就抽動脈血。美國仿單有加框警語:併用 SSRI、SNRI、MAOI 或鴉片類可能發生血清素症候群,給藥前先看用藥。剩下的香腸請留著,並通報衛生單位。', 'Toxicology: home-made sausages, two people unwell and cyanosis that oxygen does not fix, with a MetHb of 38% and symptoms: give methylene blue 1–2 mg/kg IV over 5–30 minutes. Repeat the MetHb within 1 hour and give more if it has not come down, to a total of no more than 7 mg/kg. Her husband needs a blood test as well. Blue-green urine is just the drug; in the blood it also makes the pulse oximeter read low, so confirm the saturation with an arterial sample. The US label carries a boxed warning: serotonin syndrome may occur with SSRIs, SNRIs, MAOIs or opioids, so check her medication list first. Keep the remaining sausages and notify public health.'] }],
      icu: [{ r: ['加護病房:如果甲烯藍給完還是不穩定再通知我們;穩定的話先在急診觀察追蹤就可以。', 'ICU: Call us back if she is still unstable after the methylene blue; if she settles, observation and follow-up in the ED is fine.'] }]
    },
    dxOpts: ['methb', 'co', 'pe', 'asthma', 'pneumonia', 'chf', 'age', 's_tox'],
    esc: [
      { id: 'cy', ok: 1, t: ['嘴唇再變紫、血氧再掉或意識改變 → 立刻通知醫師', 'Lips turning blue again, falling saturation or a change in consciousness → notify the physician at once'] },
      { id: 'lv', ok: 1, t: ['給藥後 1 小時內重測變性血紅素,結果通知醫師', 'Repeat the methemoglobin within 1 hour of the dose and report the result'] },
      { id: 'urine', ok: 0, t: ['尿液變成藍綠色 → 代表溶血,立刻停藥', 'Blue-green urine → means hemolysis, stop the drug at once'] }
    ],
    nextOk: ['o2', 'o2_100', 'methb', 'cohb', 'monitor'],
    sbar: ['52 歲女性,午餐吃自製香腸後約半小時開始頭痛、嘔吐、喘與發紺,同桌先生也頭暈。到院 SpO₂ 85%,給氧不改善,肺部聽診與胸部 X 光正常;變性血紅素 38%、動脈 pO₂ 92 mmHg。沒有 G6PD 缺乏。已給甲烯藍 1–2 mg/kg,之後 SpO₂ 96%、變性血紅素 6%。需留觀並追蹤變性血紅素;先生也要檢查。',
      '52-year-old woman with headache, vomiting, breathlessness and cyanosis starting about half an hour after a lunch of home-made sausages; her husband is dizzy too. SpO₂ 85% on arrival, unchanged by oxygen, with a normal chest examination and chest X-ray; methemoglobin 38% and arterial pO₂ 92 mmHg. No G6PD deficiency. Methylene blue 1–2 mg/kg given, after which SpO₂ 96% and methemoglobin 6%. Needs observation with repeat methemoglobin levels; her husband needs checking as well.'],
    rules: {
      dx: { core: ['methb'], syn: ['s_tox'], must: ['methb'], confirm: { or: [{ done: 'methb' }, { done: 'cohb' }] }, verify: { any: ['ord:methb', 'ord:cohb'] } },
      tx: [
        { l: ['問出吃了什麼、有沒有其他人也不舒服', 'What she ate, and whether anyone else is unwell, established'], w: { done: 'hx:food' }, src: 'R33', why: ['後天性變性血紅素血症來自氧化性物質的暴露,常見來源是硝酸鹽、亞硝酸鹽與多種藥物(如 benzocaine、dapsone)', 'Acquired methemoglobinemia follows exposure to an oxidant; common sources are nitrates, nitrites and many pharmaceuticals (such as benzocaine and dapsone)'] },
        { l: ['給氧不改善的發紺:送 CO-oximetry 測變性血紅素', 'Cyanosis that oxygen does not fix: co-oximetry sent for methemoglobin'], w: { any: ['methb', 'cohb'] }, src: 'R68', evx: ['AHA 2025(R33):常可見脈搏血氧與動脈血液氣體的血氧飽和度不一致', 'AHA 2025 (R33): a difference between the saturation by pulse oximetry and by arterial blood gas is frequently seen'], why: ['治療前後都要測血中變性血紅素濃度;超過 15% 可以有無症狀的發紺,超過 30% 會有明顯症狀', 'The methemoglobin level must be measured before and after treatment; above 15% there may be cyanosis without symptoms, and above 30% obvious symptoms'] },
        { l: ['有症狀的嚴重變性血紅素血症:給甲烯藍', 'Severe symptomatic methemoglobinemia: methylene blue given'], w: { done: 'mb' }, src: 'R33', evx: ['劑量依解毒劑儲備網(R68):成人 1–2 mg/kg 靜脈注射 5–30 分鐘,總量不超過 7 mg/kg', 'Dose per the antidote network (R68): adults 1–2 mg/kg IV over 5–30 minutes, to a total of no more than 7 mg/kg'], why: ['AHA 2025(Class 1):危及生命的變性血紅素血症,成人與兒童都應給甲烯藍;G6PD 缺乏者可能無效並造成溶血', 'AHA 2025 (Class 1): methylene blue should be administered to adults and children with life-threatening methemoglobinemia; in G6PD deficiency it may not work and may cause hemolysis'] }
      ],
      re: [
        { l: ['給甲烯藍後重測變性血紅素或重新評估生命徵象', 'Methemoglobin repeated or vital signs reassessed after methylene blue'], w: { re: { what: ['methb', 'cohb', 'vit'], after: ['mb'] } }, src: 'R68', why: ['給藥後 1 小時內必須重新評估,必要時 30–60 分鐘內可重複給藥;治療前後都要測變性血紅素濃度', 'Reassessment within 1 hour of the dose is required, and the dose can be repeated within 30–60 minutes if needed; methemoglobin is measured before and after treatment'] }
      ],
      resp: [{ w: MBOK, ok: ['improved', 'partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['obs', 'ward', 'icu'] }],
      crit: [
        { id: 'home', l: ['嘴唇變紅就讓她返家', 'Sent home as soon as her lips were pink'], w: { dispo: 'home' }, clue: ['hx:food', 'methb'], ev: 'part', evn: ['原文寫的是:給藥後 1 小時內須重新評估,必要時可重複給藥。「不可立刻返家」是由此延伸', 'The source says reassessment within 1 hour is required and the dose may need repeating. "Not straight home" is an extension of that'], fix: ['甲烯藍給藥後 1 小時內要重新評估並重測變性血紅素,可能需要再給一劑;腸道裡的亞硝酸鹽也可能還在吸收', 'Reassessment and a repeat methemoglobin are required within 1 hour of methylene blue, and a second dose may be needed; nitrite may also still be absorbing from the gut'], src: 'R68' }
      ]
    }
  };

  /* ───────────── 一床快診:工寮火警救出的昏迷病人 ─────────────
     cn_smoke:火場濃煙吸入合併氰化物中毒。情境改編自開放取用(CC BY 4.0)的病例報告 R71:
     40 歲男性在燃燒的塑膠旁被發現昏迷,乳酸持續上升,同時抽的動脈與靜脈血氧分壓幾乎沒有差距,一氧化碳與變性血紅素不足以解釋,
     經驗性給 hydroxocobalamin 5 g 後乳酸下降、意識恢復。
     本病例的場景(工寮火警)、生命徵象、乳酸 12.4、COHb 14% 與病程都是為教學重寫的虛構內容。
     計分依據是 AHA 2025(R33,氰化物一節)、解毒劑儲備網的火災煙霧氰化物中毒指引與 Hydroxocobalamin 條目(R70)、CDC 一氧化碳指引(R40)。
     遊戲設定(待毒物科醫師覆核):20 分鐘沒給解毒劑就惡化並抽搐;給藥 15 分鐘後血壓回升、乳酸 4.1;給亞硝酸鈉後血氧掉到 88%。 */
  Object.assign(OC.REFS, {
    R70: ['衛生福利部全國解毒劑儲備網(臺北榮民總醫院毒藥物防治諮詢中心). 火災煙霧中的氰化物中毒指引;解毒劑如何使用:Hydroxocobalamin 條目(最後更新 2026/02/12). pcc-vghtpe.tw/stocking', '2026'],
    R71: ['Habeb B, Kothia D, Brooks A. Unmasking Cyanide Toxicity: A Case of Encephalopathy and Ventilatory Support Following Smoke Inhalation. Cureus 2025;17(11):e96859. doi:10.7759/cureus.96859 (PMC12702631; CC BY 4.0)', '2025']
  });
  Object.assign(OC.ORD, {
    cn_lv: o(['留血送驗氰化物濃度(綠頭管全血 5 mL,外送)', 'Blood kept for a cyanide level (5 mL whole blood, green-top tube, send-out)'], 'lab', 3, 15, ['檢體已冷藏外送,數日後才有結果', 'Sample refrigerated and sent out; the result takes several days']),
    hocbl: o(['Hydroxocobalamin 5 g 靜脈輸注(Cyanokit)', 'Hydroxocobalamin 5 g IV infusion (Cyanokit)'], 'tx', 8, 0, null, ['解毒劑儲備網(R70):成人 5 g 以 200 mL 生理食鹽水泡製,靜脈輸注 15 分鐘;症狀沒有明顯緩解可再給第二劑 5 g,總量 10 g。兒童 70 mg/kg,不超過 5 g。給藥前先抽好血(含動脈與靜脈血液氣體)並留檢體,因為藥物是深紅色,會干擾多項檢驗;皮膚與尿液會變紅;給藥後追蹤腎功能到第 7 天', 'Antidote network (R70): adults 5 g reconstituted in 200 mL of normal saline, infused IV over 15 minutes; a second 5 g dose can follow if symptoms have not clearly improved, to a total of 10 g. Children 70 mg/kg, up to 5 g. Draw bloods first (including arterial and venous gases) and keep samples, because the deep-red drug interferes with many assays; skin and urine turn red; follow renal function until day 7'], 'R70'),
    na_thio: o(['25% 硫代硫酸鈉(sodium thiosulfate)靜脈注射', 'IV sodium thiosulfate 25%'], 'tx', 6, 0, null, ['解毒劑儲備網(R70):沒有 hydroxocobalamin 時可用;成人 50 mL(12.5 g)靜脈注射 10–30 分鐘,必要時追加一半劑量', 'Antidote network (R70): an alternative when hydroxocobalamin is not available; adults 50 mL (12.5 g) IV over 10–30 minutes, with half the dose repeated if needed'], 'R70'),
    na_nitrite: o(['亞硝酸鈉(sodium nitrite)靜脈注射', 'IV sodium nitrite'], 'tx', 5, 0)
  });
  Object.assign(OC.DX, { cn_smoke: ['火場濃煙吸入合併氰化物中毒', 'Smoke inhalation with cyanide poisoning'] });

  const CNLATE = { t: 20, notDone: ['hocbl'] };
  const CNOK = { since: { ids: ['hocbl'], m: 15 } };
  const NITRITE = { since: { ids: ['na_nitrite'], m: 5 } };
  OC.cases.cn_smoke = {
    fam: 'ams', age: 44, sex: 'M', arrive: '119', basis: 'R71', cc: ['工寮火警救出,昏迷', 'Rescued from a fire in a work shed; unconscious'],
    triage: { lv: 1, why: ['GCS 7 合併低血壓(86/50)', 'GCS 7 with hypotension (86/50)'] },
    emt: ['119 交班:44 歲男性,資源回收場的鐵皮工寮起火,裡面堆滿泡棉床墊和塑膠,他在裡面大約 10 分鐘才被消防員拖出來。現場 GCS E1V2M4,抽搐過一次約 30 秒。血壓 86/50、心搏 124、呼吸 26/分,給非再吸入面罩後 SpO₂ 99%。現場血糖 138。臉上有一點燙傷,鼻孔都是黑的。',
      'EMS handover: 44-year-old man from a fire in a sheet-metal shed at a recycling yard, stacked with foam mattresses and plastic; he was inside for about 10 minutes before firefighters dragged him out. On scene GCS E1V2M4, with one seizure of about 30 seconds. BP 86/50, HR 124, RR 26/min, SpO₂ 99% on a non-rebreather mask. Scene glucose 138. A small burn on the face and his nostrils are black.'],
    course: [
      { v: { sbp: 86, dbp: 50, hr: 124, rr: 26, spo2: 99, t: 36.9, gcs: 7, pain: 0 } },
      { w: { any: ['fluids'] }, v: { sbp: 90, dbp: 52 } },
      { w: CNLATE, v: { sbp: 70, dbp: 40, hr: 138, gcs: 4 } },
      { w: CNOK, v: { sbp: 118, dbp: 70, hr: 102, gcs: 10 } },
      { w: NITRITE, v: { sbp: 66, dbp: 38, hr: 142, spo2: 88, gcs: 4 } }
    ],
    events: [
      { id: 'seize', w: CNLATE, alert: 1, say: ['(護理師)醫師!他又抽搐了,血壓掉到 70/40,輸液灌了也沒有上來!', '(Nurse) Doctor! He is seizing again and his BP is down to 70/40; the fluids have not brought it up!'] },
      { id: 'better', w: CNOK, say: ['(護理師)紅色那瓶解毒劑滴完了,血壓 118/70。他的皮膚和尿都變紅了。', '(Nurse) The red antidote has finished and his BP is 118/70. His skin and urine have turned red.'] },
      { id: 'nitrite', w: NITRITE, alert: 1, say: ['(護理師)醫師!打完亞硝酸鈉血氧掉到 88%,血壓 66/38,抽出來的血變成褐色!', '(Nurse) Doctor! Since the sodium nitrite his saturation is down to 88%, BP 66/38, and the blood I draw has turned brown!'] }
    ],
    hx: [
      h('scene', 'emt', ['裡面燒的是什麼?他在裡面多久?是密閉的嗎?', 'What was burning in there, how long was he inside, and was it enclosed?'], ['泡棉床墊、塑膠籃、電線皮,煙很濃很黑。鐵皮屋只有一個門,他在裡面大概 10 分鐘。同事說起火前他人好好的。', 'Foam mattresses, plastic crates and cable sheathing, with thick black smoke. The shed has a single door and he was in there about 10 minutes. His workmates say he was fine before the fire.'],
        { k: 1, imp: ['密閉空間、燒的是泡棉與塑膠:煙裡除了一氧化碳還有氰化氫', 'Enclosed space, burning foam and plastic: the smoke carries hydrogen cyanide as well as carbon monoxide'] }),
      h('emt_sz', 'emt', ['抽搐是怎麼發生的?有沒有撞到頭?', 'How did the seizure happen, and did he hit his head?'], ['抬上擔架的時候全身僵直抖了大約 30 秒,自己停的。沒有看到頭部外傷,不是從高處掉下來。', 'As we lifted him onto the stretcher he stiffened and shook all over for about 30 seconds, and it stopped by itself. No head injury seen, and he did not fall from a height.'],
        { k: 1 }),
      h('pt', 'pt', ['先生!先生!聽得到嗎?', 'Sir! Sir! Can you hear me?'], ['(沒有回應,只有含糊的呻吟)', '(No response, only an indistinct groan)']),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['沒有就醫紀錄。同事說他沒有慢性病、沒有癲癇、不喝酒。體重約 70 公斤。', 'No previous records. His workmates say he has no chronic illness, no epilepsy and does not drink. Weight about 70 kg.'])
    ],
    pe: {
      gen: [{ f: ['昏迷,痛刺激時肢體回縮;全身有煙味', 'Unconscious, withdrawing to pain; smells of smoke'], abn: 1 },
        { w: CNOK, f: ['對聲音開始有反應;全身有煙味', 'Starting to respond to voice; smells of smoke'], abn: 1 },
        { w: NITRITE, f: ['昏迷,叫不醒;全身有煙味', 'Unconscious and unrousable; smells of smoke'], abn: 1 }],
      heent: [{ f: ['鼻孔與口咽有黑色碳渣,鼻毛燒焦;瞳孔 4 mm、對光有反應;沒有哮吼聲', 'Black soot in the nostrils and oropharynx, singed nasal hair; pupils 4 mm and reactive; no stridor'], abn: 1, k: 1, imp: ['上呼吸道明顯有碳渣:氰化物中毒的三個線索之一', 'Obvious soot in the upper airway: one of the three clues to cyanide poisoning'] }],
      chest: [{ f: ['呼吸深而快,兩側呼吸音粗、沒有喘鳴', 'Deep, fast breathing; coarse breath sounds on both sides without wheeze'], abn: 1 }],
      heart: [{ f: ['心搏過速約 124/分,規則', 'Tachycardia about 124/min, regular'], abn: 1 }],
      neuro: [{ f: ['GCS E1V2M4;四肢對稱,沒有偏癱', 'GCS E1V2M4; limbs symmetrical, no hemiparesis'], abn: 1, k: 1, imp: ['昏迷又抽搐過:符合嚴重中毒', 'Coma with a seizure: this is severe poisoning'] },
        { w: CNOK, f: ['GCS 10,對聲音開始有反應;四肢對稱,沒有偏癱', 'GCS 10 and starting to respond to voice; limbs symmetrical, no hemiparesis'], abn: 1 },
        { w: NITRITE, f: ['GCS 4;四肢對稱', 'GCS 4; limbs symmetrical'], abn: 1 }],
      skin: [{ f: ['臉頰小範圍一度燙傷;皮膚不發紺、四肢溫暖', 'A small first-degree burn on the cheek; skin not cyanosed, extremities warm'], abn: 1 }]
    },
    res: {
      poc_glu: [{ r: ['血糖 138 mg/dL', 'Glucose 138 mg/dL'] }],
      ecg: [{ r: ['竇性心搏過速 124/分,無 ST 上升', 'Sinus tachycardia 124/min, no ST elevation'] }],
      cxr: [{ r: ['肺野目前清晰', 'Lung fields clear for now'] }],
      ct_head: [{ r: ['沒有顱內出血或腫塊', 'No intracranial hemorrhage or mass'] }],
      vbg: [{ r: ['pH 7.12、pCO₂ 30 mmHg、HCO₃ 10、乳酸 12.4;靜脈 pO₂ 偏高,和同時抽的動脈血幾乎沒有差距', 'pH 7.12, pCO₂ 30 mmHg, HCO₃ 10, lactate 12.4; venous pO₂ is high, almost the same as a simultaneous arterial sample'], abn: 1, k: 1, imp: ['乳酸超過 10 mmol/L 的代謝性酸中毒,靜脈血氧還很高:組織用不了氧,要當氰化物中毒處理', 'Metabolic acidosis with lactate above 10 mmol/L and venous oxygen still high: the tissues cannot use oxygen, so treat as cyanide poisoning'] },
        { w: CNOK, r: ['pH 7.31、pCO₂ 36 mmHg、乳酸 4.1(給藥後顏色干擾,數值僅供參考)', 'pH 7.31, pCO₂ 36 mmHg, lactate 4.1 (the drug colour interferes after dosing, so treat the figures as a guide)'], abn: 1 }],
      cohb: [{ r: ['COHb 14%', 'COHb 14%'], abn: 1, k: 1, imp: ['有一氧化碳中毒,但 14% 不足以解釋昏迷、休克和這麼高的乳酸', 'Carbon monoxide poisoning is present, but 14% does not account for coma, shock and a lactate this high'] }],
      chem: [{ r: ['Na 140、K 4.4、肌酸酐 0.9 mg/dL', 'Na 140, K 4.4, creatinine 0.9 mg/dL'] }],
      trop: [{ r: ['Troponin 輕度上升', 'Troponin mildly raised'], abn: 1 }],
      cn_lv: [{ r: ['檢體已冷藏外送,數日後才有結果', 'Sample refrigerated and sent out; the result takes several days'] }]
    },
    consult: {
      tox: [{ r: ['毒物科:密閉火場、呼吸道有碳渣、昏迷抽搐、乳酸 12.4,符合用 hydroxocobalamin 的條件,不用等氰化物濃度。先把血抽好留檢體,再給 5 g 滴 15 分鐘;沒有明顯改善可以再給 5 g。他同時有一氧化碳中毒,不要用亞硝酸鈉。沒有 hydroxocobalamin 的話改用硫代硫酸鈉。', 'Toxicology: an enclosed fire, soot in the airway, coma with a seizure and a lactate of 12.4 meet the criteria for hydroxocobalamin; do not wait for a cyanide level. Draw and keep the bloods first, then give 5 g over 15 minutes, and another 5 g if there is no clear improvement. He has carbon monoxide poisoning as well, so no sodium nitrite. If there were no hydroxocobalamin, sodium thiosulfate would be the alternative.'] }],
      icu: [{ r: ['加護病房:可以收。請先把呼吸道顧好;之後我們會追蹤乳酸和腎功能。', 'ICU: We can take him. Secure the airway first; we will follow the lactate and renal function afterwards.'] }],
      hbo: [{ r: ['高壓氧中心:COHb 14% 又昏迷,等他血壓穩定、解毒劑給完之後再評估要不要進艙,先持續給 100% 氧氣。', 'Hyperbaric unit: with a COHb of 14% and coma we will assess him for the chamber once his blood pressure is stable and the antidote is in; keep him on 100% oxygen meanwhile.'] }]
    },
    dxOpts: ['cn_smoke', 'co', 'seizure', 'sepsis', 'ich', 'opioid', 's_tox', 's_ams'],
    esc: [
      { id: 'bp', ok: 1, t: ['收縮壓 <90、再抽搐或乳酸沒有下降 → 通知醫師(可能要第二劑)', 'SBP <90, another seizure or a lactate that is not falling → notify the physician (a second dose may be needed)'] },
      { id: 'red', ok: 1, t: ['皮膚和尿變紅是藥物顏色;之後的抽血要註明已用 hydroxocobalamin', 'Red skin and urine are from the drug; label later blood samples as taken after hydroxocobalamin'] },
      { id: 'o2off', ok: 0, t: ['血氧 99% 就可以把氧氣拿掉', 'Take the oxygen off as the saturation is 99%'] }
    ],
    nextOk: ['intubate', 'o2_100', 'vbg', 'monitor'],
    sbar: ['44 歲男性,密閉工寮火警(泡棉、塑膠)中約 10 分鐘,現場抽搐一次。到院 GCS 7、血壓 86/50,鼻咽有碳渣;乳酸 12.4、pH 7.12、COHb 14%。已插管、給 100% 氧氣,留血送驗氰化物後給 hydroxocobalamin 5 g,之後血壓 118/70、乳酸 4.1。需加護病房,追蹤乳酸與腎功能,並請高壓氧中心評估。',
      '44-year-old man who spent about 10 minutes in an enclosed shed fire (foam, plastic) and had one seizure on scene. On arrival GCS 7, BP 86/50, soot in the nasopharynx; lactate 12.4, pH 7.12, COHb 14%. Intubated, on 100% oxygen, blood kept for a cyanide level and hydroxocobalamin 5 g given, after which BP 118/70 and lactate 4.1. Needs ICU, with repeat lactate and renal function, and assessment by the hyperbaric unit.'],
    rules: {
      dx: { core: ['cn_smoke'], syn: ['s_tox'], must: ['cn_smoke'], confirm: { or: [{ done: 'vbg' }, { done: 'hx:scene' }] }, verify: { any: ['ord:vbg', 'ord:hocbl'] } },
      tx: [
        { l: ['昏迷:建立安全的呼吸道(插管)', 'Coma: airway secured (intubation)'], w: { done: 'intubate' }, src: 'R70', why: ['嚴重中毒(昏迷 GCS <8 或癲癇、血壓下降)的處理包含確定安全呼吸道', 'Management of severe poisoning (coma with GCS <8 or seizures, falling blood pressure) includes securing the airway'] },
        { l: ['給 100% 氧氣', '100% oxygen given'], w: { any: ['o2_100', 'intubate'] }, src: 'R40', ev: 'part', evn: ['原文談的是一氧化碳中毒:立即給 100% 氧氣。本關把插管後的給氧也算達成', 'The source is about carbon monoxide poisoning: give 100% oxygen immediately. This stage also accepts oxygen delivered after intubation'], why: ['火場病人同時有一氧化碳中毒(本例 COHb 14%);脈搏血氧正常不能排除', 'Fire victims have carbon monoxide poisoning as well (COHb 14% here); a normal pulse oximeter reading does not exclude it'] },
        { l: ['驗血液氣體與乳酸、COHb', 'Blood gas with lactate, and COHb, checked'], w: { done: ['vbg', 'cohb'] }, src: 'R70', why: ['火場病人到院要檢查有無一氧化碳與氰化物中毒;代謝性酸中毒且乳酸超過 10 mmol/L 是氰化物中毒的跡象', 'Fire victims are assessed in hospital for carbon monoxide and cyanide poisoning; metabolic acidosis with a lactate above 10 mmol/L points to cyanide'] },
        { l: ['危及生命的氰化物中毒:給 hydroxocobalamin', 'Life-threatening cyanide poisoning: hydroxocobalamin given'], w: { done: 'hocbl' }, src: 'R33', evx: ['國內解毒劑儲備網(R70)的使用條件:火災導致的氰化物中毒,昏迷(GCS ≤8)或抽搐,加上代謝性酸中毒且乳酸超過 8 mmol/L(火災煙霧指引寫 10 mmol/L);成人 5 g 滴注 15 分鐘。本例 GCS 7、抽搐過、乳酸 12.4', 'Taiwan antidote network (R70) criteria: cyanide poisoning from a fire with coma (GCS ≤8) or seizures, plus metabolic acidosis with a lactate above 8 mmol/L (the fire-smoke guideline says 10 mmol/L); adults 5 g over 15 minutes. Here: GCS 7, a seizure, lactate 12.4'], why: ['AHA 2025(Class 1):危及生命的氰化物中毒應給 hydroxocobalamin;火場病人的觀察性研究中 72% 存活,但心跳停止後才給的存活率很低', 'AHA 2025 (Class 1): hydroxocobalamin should be administered for life-threatening cyanide poisoning; 72% survived in an observational series of fire victims, but survival was poor when it was given during cardiac arrest'] },
        { l: ['給解毒劑之前先留血(氰化物濃度)', 'Blood kept for a cyanide level before the antidote'], w: { before: ['cn_lv', 'hocbl'] }, src: 'R70', why: ['給藥前務必先採集檢體:hydroxocobalamin 是深紅色,會干擾多項檢驗;全血 5 mL 放綠頭管,送驗氰化物與一氧化碳濃度', 'Samples must be taken before the dose: hydroxocobalamin is deep red and interferes with many assays; 5 mL of whole blood in a green-top tube goes for cyanide and carbon monoxide levels'] }
      ],
      re: [
        { l: ['給解毒劑後重新評估生命徵象或乳酸', 'Vital signs or lactate reassessed after the antidote'], w: { re: { what: ['vit', 'vbg'], after: ['hocbl'] } }, src: 'R70', why: ['依臨床症狀有沒有改善,決定要不要給第二劑 5 g', 'Whether a second 5 g dose is needed depends on the clinical response'] }
      ],
      resp: [{ w: NITRITE, ok: ['worse'] }, { w: CNOK, ok: ['improved', 'partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['icu'] }],
      crit: [
        { id: 'nitrite', l: ['火場病人給了亞硝酸鈉', 'Sodium nitrite given to a fire victim'], w: { done: 'na_nitrite' }, clue: ['hx:scene', 'cohb'], fix: ['亞硝酸鈉會造成變性血紅素血症、降低攜氧能力,合併一氧化碳中毒時可能讓細胞缺氧更嚴重;火場病人沒有 hydroxocobalamin 時,AHA 2025 建議單用硫代硫酸鈉', 'Sodium nitrite produces methemoglobinemia, reduces oxygen-carrying capacity and may worsen cellular hypoxia when carbon monoxide poisoning coexists; for fire victims without access to hydroxocobalamin, AHA 2025 advises sodium thiosulfate alone'], src: 'R33' }
      ]
    }
  };
  /* ───────────── 一床快診:診所打完止痛針後抽搐 ─────────────
     last_lido:局部麻醉藥全身毒性(LAST)。情境改編自開放取用(CC BY 4.0)的病例報告 R72:
     47 歲男性在疼痛門診接受腰椎內側支 lidocaine 注射,約 20 分鐘後嘴唇周圍發麻、口齒不清,接著意識變差並出現類似抽搐的發作,
     到急診後給 lorazepam,經毒物中心建議給脂肪乳劑(先推注 100 mL、再 250 mL 滴 15 分鐘)後症狀消失,住加護病房觀察。
     本病例的病人(56 歲女性、48 公斤)、劑量(2% lidocaine 30 mL,拿錯濃度)、生命徵象、心電圖(心搏過緩、QRS 128 ms)與病程都是為教學重寫的虛構內容;
     原報告的病人劑量在建議範圍內、沒有低血壓,本病例改成明顯過量且合併循環症狀,才符合 AHA「危及生命」的前提。
     計分依據只有 AHA 2025(R33)局部麻醉藥一節與表 4。
     遊戲設定(待毒物科醫師覆核):18 分鐘沒給脂肪乳劑就惡化(血壓 68/40、心搏 38、再抽搐);給藥 10 分鐘後血壓 112/68、QRS 96 ms、清醒。 */
  Object.assign(OC.REFS, {
    R72: ['Martin RD, Scanlon M, McCabe K. Lidocaine-Associated CNS Toxicity at Therapeutic Dosage: A Case Report and Literature Review. Cureus 2024;16(6):e62231. doi:10.7759/cureus.62231 (PMC11244727; CC BY 4.0)', '2024']
  });
  Object.assign(OC.DX, { last: ['局部麻醉藥全身毒性(LAST)', 'Local anesthetic systemic toxicity (LAST)'] });

  const LASTLATE = { t: 18, notDone: ['lipid'] };
  const LASTOK = { since: { ids: ['lipid'], m: 10 } };
  const SZOK = { since: { ids: ['benzo'], m: 2 } };
  OC.cases.last_lido = {
    fam: 'ams', age: 56, sex: 'F', arrive: '119', basis: 'R72', cc: ['診所打完止痛針後抽搐', 'Seizure after pain injections at a clinic'],
    triage: { lv: 1, why: ['抽搐中,血壓 88/52、心搏 50', 'Seizing, BP 88/52, HR 50'] },
    emt: ['119 交班:56 歲女性,在骨科診所做肩頸和下背的多點止痛注射。打完大約 10 分鐘說嘴唇麻、耳鳴、講話含糊,接著全身抽搐約 1 分鐘。診所沒有打其他藥。路上意識混亂,血壓 88/52、心搏 50、呼吸 20/分、SpO₂ 93%,血糖 126。進急診門口時又開始抽搐。診所的注射紀錄跟著病人一起過來。',
      'EMS handover: 56-year-old woman who had multiple pain injections to the neck, shoulders and lower back at an orthopedic clinic. About 10 minutes afterwards she reported numb lips, ringing in the ears and slurred speech, then had a generalized seizure of about 1 minute. The clinic gave no other drugs. Confused en route, BP 88/52, HR 50, RR 20/min, SpO₂ 93%, glucose 126. She began seizing again at the ED door. The clinic injection record has come with her.'],
    course: [
      { v: { sbp: 88, dbp: 52, hr: 50, rr: 20, spo2: 90, t: 36.6, gcs: 6, pain: 0 } },
      { w: SZOK, v: { gcs: 10, spo2: 93 } },
      { w: { any: ['o2', 'o2_100', 'bvm', 'intubate'] }, v: { spo2: 98 } },
      { w: LASTLATE, v: { sbp: 68, dbp: 40, hr: 38, gcs: 6 } },
      { w: LASTOK, v: { sbp: 112, dbp: 68, hr: 72, gcs: 14, spo2: 98 } }
    ],
    events: [
      { id: 'worse', w: LASTLATE, alert: 1, say: ['(護理師)醫師!她又抽搐了,心跳掉到 38、血壓 68/40,監視器上的 QRS 越來越寬!', '(Nurse) Doctor! She is seizing again, her heart rate is down to 38 and BP 68/40, and the QRS on the monitor keeps widening!'] },
      { id: 'better', w: LASTOK, say: ['(護理師)脂肪乳劑推完、在滴了。她醒了,會叫女兒的名字,血壓 112/68、心跳 72。', '(Nurse) The lipid bolus is in and the infusion is running. She is awake and calling her daughter by name, BP 112/68, heart rate 72.'] }
    ],
    hx: [
      h('clinic', 'chart', ['查閱:診所的注射紀錄', 'Review: the clinic injection record'], ['「激痛點注射 12 處、下背皮下浸潤。Lidocaine 2% 共 30 mL,未加 epinephrine。」旁邊有手寫補註:原訂 1%,備藥時拿成 2%。算起來是 600 mg,她 48 公斤,約 12.5 mg/kg。', '"Trigger-point injections at 12 sites and subcutaneous infiltration of the lower back. Lidocaine 2%, 30 mL in total, without epinephrine." A handwritten note adds: 1% was intended, 2% was drawn up. That is 600 mg; at 48 kg, about 12.5 mg/kg.'],
        { k: 1, imp: ['Lidocaine 600 mg(約 12.5 mg/kg)、打完 10 分鐘出現症狀:局部麻醉藥全身毒性', 'Lidocaine 600 mg (about 12.5 mg/kg) with symptoms 10 minutes later: local anesthetic systemic toxicity'] }),
      h('onset', 'emt', ['抽搐之前她說了什麼?有沒有撞到頭?', 'What did she say before the seizure, and did she hit her head?'], ['她先說嘴巴周圍麻麻的、耳朵嗡嗡叫、舌頭不靈活,診所人員還在量血壓她就抽起來了。人躺在治療床上,沒有摔倒。', 'She first said the skin around her mouth was numb, her ears were ringing and her tongue felt clumsy; the clinic staff were still taking her blood pressure when the seizure began. She was lying on the treatment couch and did not fall.'],
        { k: 1, imp: ['嘴唇周圍麻、耳鳴、口齒不清,之後抽搐:典型的中樞神經毒性進展', 'Perioral numbness, tinnitus and slurred speech followed by a seizure: the typical progression of CNS toxicity'] }),
      h('fam', 'fam', ['(女兒)她以前有癲癇、心臟病或藥物過敏嗎?平常吃什麼藥?', '(Daughter) Has she had epilepsy, heart disease or drug allergies? What does she take regularly?'], ['都沒有。只有高血壓,吃一顆 amlodipine。這家診所她打過兩次,之前都沒事。早餐有吃。', 'None of those. Only high blood pressure, on one amlodipine tablet. She has had injections at this clinic twice before without trouble. She ate breakfast.']),
      h('pt', 'pt', ['阿姨!聽得到嗎?', 'Ma\'am! Can you hear me?'], ['(四肢抽動、牙關緊閉,沒有回應)', '(Limbs jerking, jaw clenched, no response)'])
    ],
    pe: {
      gen: [{ f: ['全身強直陣攣抽搐中,嘴唇微紺', 'Generalized tonic-clonic seizure in progress; lips slightly dusky'], abn: 1, k: 1, imp: ['正在抽搐:抽搐造成的缺氧與酸血症會讓心臟毒性更嚴重', 'Seizing now: the hypoxia and acidemia a seizure causes make the cardiac toxicity worse'] },
        { w: SZOK, f: ['抽搐暫時停止,意識仍不清', 'The seizure has stopped for now; still obtunded'], abn: 1 },
        { w: LASTLATE, f: ['又開始全身抽搐,嘴唇紺', 'In a generalized seizure again; lips cyanosed'], abn: 1 },
        { w: LASTOK, f: ['抽搐停止,叫得醒,GCS 14', 'Seizure has stopped; rousable, GCS 14'], abn: 1 }],
      heent: [{ f: ['瞳孔 3 mm、對光有反應;沒有頭部外傷;舌頭側邊有咬傷', 'Pupils 3 mm and reactive; no head injury; a bite on the side of the tongue'], abn: 1 }],
      chest: [{ f: ['兩側呼吸音對稱,沒有喘鳴', 'Breath sounds equal on both sides, no wheeze'] }],
      heart: [{ f: ['心搏慢,約 50/分,規則', 'Slow heart rate, about 50/min, regular'], abn: 1 }],
      back: [{ f: ['肩頸與下背有多處新的針孔,沒有血腫', 'Several fresh needle marks over the neck, shoulders and lower back; no hematoma'], abn: 1 }],
      neuro: [{ f: ['抽搐間歇時 GCS E2V2M4;四肢對稱,沒有偏癱', 'Between seizures GCS E2V2M4; limbs symmetrical, no hemiparesis'], abn: 1 },
        { w: SZOK, f: ['抽搐停止後 GCS E3V3M4;四肢對稱,沒有偏癱', 'After the seizure GCS E3V3M4; limbs symmetrical, no hemiparesis'], abn: 1 },
        { w: LASTLATE, f: ['抽搐中,GCS 6', 'Seizing, GCS 6'], abn: 1 },
        { w: LASTOK, f: ['GCS 14;四肢對稱,沒有偏癱', 'GCS 14; limbs symmetrical, no hemiparesis'], abn: 1 }],
      skin: [{ f: ['沒有蕁麻疹或潮紅', 'No urticaria or flushing'] }]
    },
    res: {
      poc_glu: [{ r: ['血糖 124 mg/dL', 'Glucose 124 mg/dL'] }],
      ecg: [{ r: ['竇性心搏過緩 50/分,PR 220 ms,QRS 128 ms', 'Sinus bradycardia 50/min, PR 220 ms, QRS 128 ms'], abn: 1, k: 1, imp: ['心搏過緩、傳導變慢、QRS 變寬:已經有心臟毒性', 'Bradycardia, slowed conduction and a wide QRS: cardiac toxicity is already present'] },
        { w: LASTLATE, r: ['竇性心搏過緩 38/分,QRS 比先前更寬', 'Sinus bradycardia 38/min with a wider QRS than before'], abn: 1 },
        { w: LASTOK, r: ['竇性心律 72/分,PR 180 ms,QRS 96 ms', 'Sinus rhythm 72/min, PR 180 ms, QRS 96 ms'] }],
      vbg: [{ r: ['pH 7.22、pCO₂ 52 mmHg、HCO₃ 20、乳酸 5.4', 'pH 7.22, pCO₂ 52 mmHg, HCO₃ 20, lactate 5.4'], abn: 1, k: 1, imp: ['抽搐後的酸血症:要顧好通氣和氧氣,酸血症會加重毒性', 'Acidemia after the seizures: look after ventilation and oxygen, as acidemia adds to the toxicity'] },
        { w: LASTOK, r: ['pH 7.36、pCO₂ 40 mmHg、乳酸 2.0', 'pH 7.36, pCO₂ 40 mmHg, lactate 2.0'] }],
      chem: [{ r: ['Na 139、K 4.0、肌酸酐 0.7 mg/dL、鈣與鎂正常', 'Na 139, K 4.0, creatinine 0.7 mg/dL, calcium and magnesium normal'] }],
      cbc: [{ r: ['WBC 8,200、Hb 12.9、血小板 231,000', 'WBC 8,200, Hb 12.9, platelets 231,000'] }],
      trop: [{ r: ['Troponin 正常', 'Troponin normal'] }],
      methb: [{ r: ['變性血紅素 1%', 'Methemoglobin 1%'] }],
      tox: [{ r: ['尿液藥物篩檢陰性', 'Urine drug screen negative'] }],
      ct_head: [{ r: ['沒有顱內出血或腫塊', 'No intracranial hemorrhage or mass'] }]
    },
    consult: {
      tox: [{ r: ['毒物科:lidocaine 12.5 mg/kg、打完 10 分鐘嘴麻耳鳴再抽搐,現在心搏過緩、低血壓、QRS 變寬,就是局部麻醉藥全身毒性,不用等血中濃度。抽搐用 benzodiazepine 壓下來,氧氣給足、不要讓她缺氧或酸血症。20% 脂肪乳劑現在就給:她不到 70 公斤,先推 1.5 mL/kg(約 70 mL),接著每分鐘 0.25 mL/kg,最多滴 30 分鐘。如果出現寬 QRS 的心搏過速再加碳酸氫鈉。之後要在有監視器的地方觀察。', 'Toxicology: lidocaine at 12.5 mg/kg, numb lips and tinnitus 10 minutes later and then seizures, now with bradycardia, hypotension and a wide QRS, is local anesthetic systemic toxicity; do not wait for a level. Stop the seizures with a benzodiazepine and give plenty of oxygen so she does not become hypoxic or acidemic. Give 20% lipid emulsion now: she is under 70 kg, so a 1.5 mL/kg bolus (about 70 mL), then 0.25 mL/kg per minute for up to 30 minutes. Add sodium bicarbonate if a wide-complex tachycardia appears. She needs monitored observation afterwards.'] }],
      icu: [{ r: ['加護病房:可以收。請先把抽搐和血壓處理好,脂肪乳劑的時間和總量記在交班單上。', 'ICU: We can take her. Control the seizures and the blood pressure first, and put the timing and total volume of lipid emulsion on the handover.'] }],
      neuro: [{ r: ['神經科:打完局部麻醉藥 10 分鐘內發作,先當藥物引起的抽搐處理;如果處理完還有局部神經學症狀再照腦部影像。', 'Neurology: with onset within 10 minutes of local anesthetic, treat these as drug-induced seizures first; image the brain if focal signs remain afterwards.'] }]
    },
    dxOpts: ['last', 'seizure', 'stroke', 'hypo', 'tca', 'avb', 's_tox', 's_ams'],
    esc: [
      { id: 'cv', ok: 1, t: ['心搏 <50、收縮壓 <90、QRS 變寬或再抽搐 → 通知醫師', 'HR <50, SBP <90, a widening QRS or another seizure → notify the physician'] },
      { id: 'mon', ok: 1, t: ['抽搐停了也要持續看心電圖監視器:中樞症狀之後可能很快出現心臟毒性', 'Keep her on the cardiac monitor even after the seizures stop: cardiac toxicity can follow the CNS symptoms quickly'] },
      { id: 'off', ok: 0, t: ['抽搐停了、人清醒就可以拿掉監視器', 'Take the monitor off once the seizures stop and she is awake'] }
    ],
    nextOk: ['o2', 'o2_100', 'benzo', 'ecg', 'monitor', 'lipid'],
    sbar: ['56 歲女性、48 公斤,診所止痛注射時用了 2% lidocaine 30 mL(600 mg,約 12.5 mg/kg),10 分鐘後嘴麻、耳鳴、口齒不清並抽搐兩次。到院抽搐中,血壓 88/52、心搏 50,心電圖 PR 220 ms、QRS 128 ms,pH 7.22。已給氧、benzodiazepine 止住抽搐,並給 20% 脂肪乳劑(推注後持續輸注),之後清醒,血壓 112/68、QRS 96 ms。需加護病房持續心電圖監測。',
      '56-year-old woman, 48 kg, given 30 mL of 2% lidocaine (600 mg, about 12.5 mg/kg) during pain injections at a clinic; 10 minutes later numb lips, tinnitus, slurred speech and two seizures. Seizing on arrival, BP 88/52, HR 50, ECG PR 220 ms and QRS 128 ms, pH 7.22. Given oxygen, a benzodiazepine that stopped the seizures, and 20% lipid emulsion (bolus then infusion), after which she is awake with BP 112/68 and QRS 96 ms. Needs ICU with continuous ECG monitoring.'],
    rules: {
      dx: { core: ['last'], syn: ['s_tox'], must: ['last'], confirm: { or: [{ done: 'hx:clinic' }, { done: 'ecg' }] }, verify: { any: ['ord:ecg', 'ord:lipid'] } },
      tx: [
        { l: ['給氧、顧好呼吸道', 'Oxygen given and the airway looked after'], w: { any: ['o2', 'o2_100', 'bvm', 'intubate'] }, src: 'R33', why: ['AHA 2025:動物實驗中缺氧與酸血症都會加重毒性,所以呼吸道處理與循環支持是急救的關鍵', 'AHA 2025: hypoxia and acidemia both increase toxicity in animal models, so airway management and circulatory support are critical to resuscitation'] },
        { l: ['抽搐:給 benzodiazepine', 'Seizures: benzodiazepine given'], w: { done: 'benzo' }, src: 'R33', why: ['AHA 2025(Class 1):局部麻醉藥全身毒性引起的抽搐應使用 benzodiazepine;抽搐會讓缺氧與酸血症更嚴重、增加心臟毒性的風險', 'AHA 2025 (Class 1): benzodiazepines should be used for seizures associated with LAST; seizures worsen hypoxia and acidemia and raise the risk of cardiotoxicity'] },
        { l: ['做心電圖並接上監視器', 'ECG done and monitor attached'], w: { done: ['ecg', 'monitor'] }, src: 'R33', ev: 'part', evn: ['原文列出心臟表現(心搏過緩、傳導延遲、心室心律不整、心跳停止),並說只有中樞症狀的病人可能很快進展到心臟毒性;沒有直接寫「要做心電圖與監測」,是本關的延伸', 'The source lists the cardiac features (bradycardia, conduction delays, ventricular arrhythmias, asystole) and says isolated CNS toxicity may progress rapidly to cardiovascular toxicity; it does not state "obtain an ECG and monitor" in so many words, which is this stage\'s extension'], why: ['局部麻醉藥阻斷鈉離子通道;有抽搐的病人要馬上看有沒有心搏過緩與 QRS 變寬', 'Local anesthetics block sodium channels; a patient with seizures needs an immediate look for bradycardia and QRS widening'] },
        { l: ['危及生命的局部麻醉藥中毒:給 20% 脂肪乳劑', 'Life-threatening local anesthetic poisoning: 20% lipid emulsion given'], w: { done: 'lipid' }, src: 'R33', evx: ['AHA 2025 表 4:不到 70 公斤先推注 1.5 mL/kg,接著每分鐘 0.25 mL/kg、最多 30 分鐘;70 公斤以上先推注 100 mL(2–3 分鐘),接著 200–250 mL 滴 15–20 分鐘。研究用的都是 20% 脂肪乳劑。本例 48 公斤:推注約 70 mL,之後每分鐘約 12 mL', 'AHA 2025 Table 4: under 70 kg a 1.5 mL/kg bolus, then 0.25 mL/kg per minute for up to 30 minutes; over 70 kg a 100 mL bolus over 2–3 minutes, then 200–250 mL over 15–20 minutes. All studies used 20% lipid emulsion. At 48 kg here: a bolus of about 70 mL, then about 12 mL per minute'], why: ['AHA 2025(Class 1):成人與兒童危及生命的局部麻醉藥中毒應給靜脈脂肪乳劑;及早給藥有動物實驗、病例報告與登錄研究支持。不要用 propofol 代替(脂肪濃度只有 10%,要達到同樣的量會是麻醉誘導劑量的 10–20 倍)', 'AHA 2025 (Class 1): intravenous lipid emulsion should be administered for life-threatening local anesthetic poisoning in adults and children; early use is supported by animal studies, case reports and registries. Propofol is not a substitute (it is only 10% lipid, and matching the dose would mean 10 to 20 times the induction dose)'] }
      ],
      re: [
        { l: ['給脂肪乳劑後重新評估生命徵象或心電圖', 'Vital signs or ECG reassessed after the lipid emulsion'], w: { re: { what: ['vit', 'ecg'], after: ['lipid'] } }, src: 'R33', ev: 'part', evn: ['原文說中樞症狀可能很快進展到心臟毒性,並列出寬 QRS 心搏過速時用碳酸氫鈉、頑固性心因性休克時用 ECLS;「給藥後要重新評估」是本關依此延伸', 'The source says CNS toxicity may progress rapidly to cardiovascular toxicity and gives sodium bicarbonate for wide-complex tachycardia and ECLS for refractory cardiogenic shock; "reassess after dosing" is this stage\'s extension from that'], why: ['要知道血壓、心搏與 QRS 有沒有回來,才能決定要不要加碳酸氫鈉或找體外循環', 'Whether the blood pressure, heart rate and QRS have recovered decides whether sodium bicarbonate or extracorporeal support is needed'] }
      ],
      resp: [{ w: LASTOK, ok: ['improved', 'partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['icu'] }],
      crit: []
    }
  };
  /* ───────────── 一床快診:河堤邊被警察壓制送來的躁動男子 ─────────────
     sym_meth:安非他命類(擬交感神經藥物)中毒合併高體溫。情境改編自開放取用(CC BY 4.0)的病例報告 R73:
     41 歲男性在 33°C 的海邊被發現沒有反應、摸起來很燙,到院前只在腋下與鼠蹊放冰袋,到院肛溫 42.6°C,
     急診用冰袋、噴霧加風扇與冰毯降溫,35 分鐘只降到 40.2°C,急救無效;死後血中驗出 methamphetamine。
     本病例借用的是「大熱天在戶外、全身發燙、到院前只放冰袋、核心體溫超過 41°C」;病人改成還在躁動、被約束、來得及處理的 38 歲男性,
     生命徵象、檢驗(CK 18,400、乳酸 7.8)與病程都是為教學重寫的虛構內容。
     計分依據只有 AHA 2025(R33)擬交感神經藥物一節。
     遊戲設定(待毒物科醫師覆核):20 分鐘沒有冰水浸泡就惡化(體溫 42.3°C、抽搐、血壓 96/50);鎮靜 4 分鐘後不再掙扎;
     冰水浸泡 15 分鐘後肛溫 38.6°C;只用冰袋與冰毯 15 分鐘後還有 41.0°C。 */
  Object.assign(OC.REFS, {
    R73: ['Frey CG, Wilson B, Hoffmann HP, Zatarain JR, Ubani C, Paul KK, Jehle DV. Methamphetamine Overdose and Hyperthermia in a 41-Year-Old Man Found Unresponsive. Cureus 2025;17(11):e95950. doi:10.7759/cureus.95950 (PMC12672951; CC BY 4.0)', '2025']
  });
  Object.assign(OC.ORD, {
    sedate: o(['鎮靜:靜脈 benzodiazepine(必要時加抗精神病藥)', 'Sedation: IV benzodiazepine (with an antipsychotic if needed)'], 'tx', 3, 0),
    cool_ice: o(['快速體外降溫:冰水浸泡', 'Rapid external cooling: ice-water immersion'], 'tx', 5, 0),
    cool_pack: o(['冰袋(腋下、鼠蹊)加冰毯', 'Ice packs (axillae, groin) with a cooling blanket'], 'tx', 3, 0),
    restrain: o(['四肢保護性約束', 'Four-limb physical restraints'], 'tx', 2, 0),
    temp_core: o(['肛溫(核心體溫)', 'Rectal (core) temperature'], 'bed', 2, 1, ['肛溫 37.2°C', 'Rectal temperature 37.2°C']),
    ck: o(['肌酸激酶(CK)', 'Creatine kinase (CK)'], 'lab', 3, 25, ['CK 120 U/L', 'CK 120 U/L'])
  });
  Object.assign(OC.DX, {
    sympath: ['安非他命類(擬交感神經藥物)中毒合併高體溫', 'Sympathomimetic (amphetamine) poisoning with hyperthermia'],
    heatstroke: ['熱中暑', 'Heat stroke']
  });

  const SEDOK = { since: { ids: ['sedate', 'benzo'], m: 4 } };
  const COOLOK = { since: { ids: ['cool_ice'], m: 15 } };
  const EVAPOK = { since: { ids: ['cool_evap'], m: 15 }, notDone: ['cool_ice'] };   // 噴水加風扇:比冰袋快、比冰水慢(40.0°C 是遊戲設定)
  const PACKONLY = { since: { ids: ['cool_pack'], m: 15 }, notDone: ['cool_ice', 'cool_evap'] };
  const HOTLATE = { t: 20, notDone: ['cool_ice', 'cool_evap'] };
  OC.cases.sym_meth = {
    fam: 'ams', age: 38, sex: 'M', arrive: '119', basis: 'R73', cc: ['河堤邊裸身奔跑、躁動,全身發燙', 'Running naked and agitated on a riverbank; burning hot'],
    triage: { lv: 1, why: ['體溫 41.6°C、心搏 156,極度躁動', 'Temperature 41.6°C, HR 156, extreme agitation'] },
    emt: ['119 交班:38 歲男性,下午兩點、氣溫 35 度,在河堤邊脫光衣服邊跑邊吼,警察四個人才壓住,上了手銬和腳束帶。全身很燙、一直流汗,我們在腋下和鼠蹊放了冰袋。血壓 178/104、心搏 156、呼吸 30/分、SpO₂ 96%,耳溫 41.6°C,血糖 142。路上一直掙扎、咬牙、講話聽不懂。跟他一起的朋友也來了。',
      'EMS handover: 38-year-old man, at 2 pm with an air temperature of 35°C, stripped and running along a riverbank shouting; it took four police officers to hold him, and he is in handcuffs and leg ties. Burning hot and pouring sweat; we put ice packs in his armpits and groin. BP 178/104, HR 156, RR 30/min, SpO₂ 96%, tympanic temperature 41.6°C, glucose 142. Struggling, grinding his teeth and unintelligible all the way. A friend who was with him has come too.'],
    course: [
      { v: { sbp: 178, dbp: 104, hr: 156, rr: 30, spo2: 96, t: 41.6, gcs: 11, pain: 0 } },
      { w: SEDOK, v: { sbp: 152, dbp: 92, hr: 134, rr: 24 } },
      { w: PACKONLY, v: { t: 41.0 } },
      { w: HOTLATE, v: { sbp: 96, dbp: 50, hr: 168, t: 42.3, gcs: 6 } },
      { w: EVAPOK, v: { hr: 124, t: 40.0 } },
      { w: COOLOK, v: { sbp: 132, dbp: 80, hr: 112, rr: 20, t: 38.6, gcs: 10 } }
    ],
    events: [
      { id: 'calm', w: SEDOK, say: ['(護理師)藥打下去之後他不再掙扎了,手銬可以請警察解開。', '(Nurse) He has stopped struggling since the injection; we can ask the police to take the handcuffs off.'] },
      { id: 'pack', w: PACKONLY, say: ['(護理師)冰袋和冰毯用了 15 分鐘,體溫還有 41.0°C,降得很慢。', '(Nurse) After 15 minutes of ice packs and the cooling blanket he is still at 41.0°C; it is coming down very slowly.'] },
      { id: 'crash', w: HOTLATE, alert: 1, say: ['(護理師)醫師!他抽搐了,體溫 42.3°C,血壓掉到 96/50!', '(Nurse) Doctor! He is seizing, his temperature is 42.3°C and his BP has dropped to 96/50!'] },
      { id: 'evap', w: EVAPOK, say: ['(護理師)噴水加風扇 15 分鐘,肛溫 40.0°C,有在降,但還不夠。', '(Nurse) After 15 minutes of water spray and fanning his rectal temperature is 40.0°C; it is coming down, but not far enough yet.'] },
      { id: 'cooled', w: COOLOK, say: ['(護理師)泡冰水 15 分鐘,肛溫 38.6°C,可以先出水了。心跳 112。', '(Nurse) Fifteen minutes in the ice water and his rectal temperature is 38.6°C, so he can come out. Heart rate 112.'] }
    ],
    hx: [
      h('friend', 'fam', ['(朋友)他今天用了什麼?什麼時候用的?', '(Friend) What did he take today, and when?'], ['……從昨天半夜到今天中午都在吸安非他命,吸了好幾次,量比平常多。沒有喝酒,沒有吃別的藥。一個小時前他說很熱、有人要抓他,就衝出去了。', '...He was smoking amphetamine from last night until noon today, several times and more than usual. No alcohol and no other drugs. An hour ago he said he was hot and that people were after him, and he ran out.'],
        { k: 1, imp: ['吸了一整晚安非他命之後躁動、妄想、發燙:擬交感神經藥物中毒', 'Agitation, paranoia and overheating after a night of smoking amphetamine: sympathomimetic poisoning'] }),
      h('police', 'emt', ['他被壓制了多久?過程中有沒有撞到頭?', 'How long was he held down, and did he hit his head?'], ['警察壓了大約 10 分鐘,他一直用力抵抗。沒有看到頭部撞擊,手腕有手銬的擦傷。上車到現在都還綁著。', 'The police held him for about 10 minutes and he fought them the whole time. No head impact seen; handcuff grazes on the wrists. He has been restrained from the scene until now.'],
        { k: 1, imp: ['一直被約束又持續用力抵抗:產熱和橫紋肌溶解會更嚴重,要先鎮靜', 'Restrained while still fighting hard: heat production and rhabdomyolysis get worse, so sedate first'] }),
      h('pt', 'pt', ['先生,我是醫師,你哪裡不舒服?', 'Sir, I am the doctor. What is troubling you?'], ['(瞪大眼睛、咬牙、吼叫)放開我!他們要殺我!', '(Wide-eyed, teeth clenched, shouting) Let me go! They are going to kill me!']),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['兩年前因安非他命使用到過急診一次。沒有慢性病、沒有固定用藥、沒有癲癇病史。體重約 72 公斤。', 'One ED visit two years ago for amphetamine use. No chronic illness, no regular medication and no history of epilepsy. Weight about 72 kg.'])
    ],
    pe: {
      gen: [{ f: ['極度躁動,用力拉扯手銬與束帶;全身濕透、皮膚摸起來很燙', 'Extremely agitated, straining against the handcuffs and ties; drenched in sweat and hot to the touch'], abn: 1, k: 1, imp: ['流汗、發燙又躁動:擬交感神經藥物中毒的表現(抗膽鹼中毒的皮膚是乾的)', 'Sweating, hot and agitated: the picture of sympathomimetic poisoning (the skin is dry in anticholinergic poisoning)'] },
        { w: SEDOK, f: ['鎮靜後不再掙扎;皮膚仍然發燙、流汗', 'No longer struggling after sedation; skin still hot and sweaty'], abn: 1 },
        { w: HOTLATE, f: ['全身抽搐,皮膚燙手', 'Generalized seizure; skin burning hot'], abn: 1 },
        { w: EVAPOK, f: ['皮膚還是燙,但比剛才好;意識仍不清', 'Skin still hot but better than before; not fully conscious'], abn: 1 },
        { w: COOLOK, f: ['皮膚不再燙手,意識仍不清', 'Skin no longer burning hot; still not fully conscious'], abn: 1 }],
      heent: [{ f: ['瞳孔 7 mm、對光有反應;咬牙、磨牙;沒有頭部外傷', 'Pupils 7 mm and reactive; jaw clenching and teeth grinding; no head injury'], abn: 1, k: 1, imp: ['瞳孔放大、磨牙', 'Dilated pupils and teeth grinding'] }],
      chest: [{ f: ['呼吸快,兩側呼吸音清楚', 'Fast breathing, clear breath sounds on both sides'], abn: 1 }],
      heart: [{ f: ['心搏過速約 156/分,規則', 'Tachycardia about 156/min, regular'], abn: 1 }],
      abd: [{ f: ['腹部柔軟,腸音存在', 'Abdomen soft, bowel sounds present'] }],
      ext: [{ f: ['四肢肌肉緊繃,兩側手腕有手銬造成的擦傷;沒有鉛管樣僵直', 'Limb muscles tense, handcuff grazes on both wrists; no lead-pipe rigidity'], abn: 1 }],
      neuro: [{ f: ['GCS E4V2M5;四肢都能用力,沒有偏癱;沒有頸部僵硬', 'GCS E4V2M5; moving all four limbs forcefully, no hemiparesis; no neck stiffness'], abn: 1 },
        { w: HOTLATE, f: ['抽搐中,GCS 6', 'Seizing, GCS 6'], abn: 1 },
        { w: COOLOK, f: ['GCS 10;四肢對稱,沒有偏癱', 'GCS 10; limbs symmetrical, no hemiparesis'], abn: 1 }],
      skin: [{ f: ['皮膚潮紅、大量流汗;前臂有舊的針孔疤', 'Flushed skin with profuse sweating; old needle scars on the forearms'], abn: 1 }]
    },
    res: {
      poc_glu: [{ r: ['血糖 140 mg/dL', 'Glucose 140 mg/dL'] }],
      temp_core: [{ r: ['肛溫 41.8°C', 'Rectal temperature 41.8°C'], abn: 1, k: 1, imp: ['核心體溫超過 41°C:危及生命的高體溫,要馬上快速降溫', 'Core temperature above 41°C: life-threatening hyperthermia that needs rapid cooling now'] },
        { w: PACKONLY, r: ['肛溫 41.0°C', 'Rectal temperature 41.0°C'], abn: 1 },
        { w: HOTLATE, r: ['肛溫 42.3°C', 'Rectal temperature 42.3°C'], abn: 1 },
        { w: EVAPOK, r: ['肛溫 40.0°C', 'Rectal temperature 40.0°C'], abn: 1 },
        { w: COOLOK, r: ['肛溫 38.6°C', 'Rectal temperature 38.6°C'], abn: 1 }],
      ecg: [{ r: ['竇性心搏過速 156/分,沒有 ST 上升,QRS 不寬', 'Sinus tachycardia 156/min, no ST elevation, QRS not wide'], abn: 1 }],
      vbg: [{ r: ['pH 7.21、pCO₂ 30 mmHg、HCO₃ 12、乳酸 7.8', 'pH 7.21, pCO₂ 30 mmHg, HCO₃ 12, lactate 7.8'], abn: 1, k: 1, imp: ['代謝性酸中毒:持續用力掙扎與高體溫造成的', 'Metabolic acidosis from continued struggling and hyperthermia'] },
        { w: COOLOK, r: ['pH 7.33、pCO₂ 36 mmHg、乳酸 3.1', 'pH 7.33, pCO₂ 36 mmHg, lactate 3.1'], abn: 1 }],
      chem: [{ r: ['Na 148、K 5.3、肌酸酐 1.9 mg/dL', 'Na 148, K 5.3, creatinine 1.9 mg/dL'], abn: 1, k: 1, imp: ['腎功能已經受損、鉀偏高:要補液並追蹤', 'Renal function already impaired with a high potassium: give fluids and follow it'] }],
      ck: [{ r: ['CK 18,400 U/L', 'CK 18,400 U/L'], abn: 1, k: 1, imp: ['橫紋肌溶解', 'Rhabdomyolysis'] }],
      cbc: [{ r: ['WBC 15,800、Hb 16.2、血小板 198,000', 'WBC 15,800, Hb 16.2, platelets 198,000'], abn: 1 }],
      trop: [{ r: ['Troponin 輕度上升', 'Troponin mildly raised'], abn: 1 }],
      ua: [{ r: ['尿色深褐;潛血 3+,鏡檢紅血球 0–2/HPF', 'Dark brown urine; blood 3+ on dipstick with 0–2 red cells/HPF on microscopy'], abn: 1 }],
      tox: [{ r: ['尿液藥物篩檢:amphetamine 類陽性,其餘陰性', 'Urine drug screen: positive for amphetamines, otherwise negative'], abn: 1, k: 1, imp: ['安非他命類陽性', 'Positive for amphetamines'] }],
      ct_head: [{ r: ['沒有顱內出血或腫塊', 'No intracranial hemorrhage or mass'] }]
    },
    consult: {
      tox: [{ r: ['毒物科:安非他命中毒合併危及生命的高體溫。順序是先鎮靜、再降溫:benzodiazepine 打到他不再掙扎,不要只靠約束。體溫超過 41°C 要用冰水浸泡,冰袋和冰毯太慢;退燒藥沒有角色。同時補液,追蹤 CK、鉀和腎功能,心電圖要看有沒有缺血。', 'Toxicology: amphetamine poisoning with life-threatening hyperthermia. Sedate first, then cool: give benzodiazepines until he stops struggling, and do not rely on restraints alone. Above 41°C he needs ice-water immersion; ice packs and cooling blankets are too slow, and antipyretics have no role. Give fluids as well, follow the CK, potassium and renal function, and look at the ECG for ischemia.'] }],
      icu: [{ r: ['加護病房:可以收。請先把體溫降到 39°C 以下,人鎮靜好;我們會接著追蹤 CK 和尿量。', 'ICU: We can take him. Bring the temperature below 39°C and have him sedated first; we will follow the CK and urine output.'] }],
      psy: [{ r: ['精神科:目前是藥物中毒的急性期,先處理生命徵象。等他清醒、穩定之後再會診我們評估成癮治療。', 'Psychiatry: this is the acute phase of drug poisoning, so deal with the vital signs first. Re-consult us for addiction assessment once he is awake and stable.'] }]
    },
    dxOpts: ['sympath', 'heatstroke', 'sepsis', 'seizure', 'ich', 'alcohol', 's_tox', 's_ams'],
    esc: [
      { id: 'temp', ok: 1, t: ['體溫又超過 39°C、再躁動或抽搐 → 通知醫師', 'Temperature above 39°C again, renewed agitation or a seizure → notify the physician'] },
      { id: 'urine', ok: 1, t: ['尿量變少或尿色變成茶色 → 通知醫師', 'Falling urine output or tea-coloured urine → notify the physician'] },
      { id: 'tie', ok: 0, t: ['再躁動就把約束帶綁緊,不必通知', 'If he becomes agitated again, tighten the restraints; no need to call'] }
    ],
    nextOk: ['sedate', 'benzo', 'temp_core', 'cool_ice', 'cool_evap', 'monitor', 'fluids'],
    sbar: ['38 歲男性,吸食安非他命一整晚後在 35°C 的戶外躁動、妄想,被警察壓制約 10 分鐘送來。到院肛溫 41.8°C、心搏 156、血壓 178/104,瞳孔放大、大量流汗;pH 7.21、乳酸 7.8、CK 18,400、肌酸酐 1.9、鉀 5.3,尿液 amphetamine 陽性。已用 benzodiazepine 鎮靜並解除約束,冰水浸泡 15 分鐘後肛溫 38.6°C、心搏 112。需加護病房,持續補液,追蹤體溫、CK、鉀、腎功能與尿量。',
      '38-year-old man, agitated and paranoid outdoors at 35°C after smoking amphetamine all night, held down by police for about 10 minutes before transport. On arrival rectal temperature 41.8°C, HR 156, BP 178/104, dilated pupils and profuse sweating; pH 7.21, lactate 7.8, CK 18,400, creatinine 1.9, potassium 5.3, urine positive for amphetamines. Sedated with a benzodiazepine and restraints removed; after 15 minutes of ice-water immersion rectal temperature 38.6°C and HR 112. Needs ICU with continued fluids and follow-up of temperature, CK, potassium, renal function and urine output.'],
    rules: {
      dx: { core: ['sympath'], syn: ['s_tox'], must: ['sympath'], confirm: { or: [{ done: 'hx:friend' }, { done: 'tox' }] }, verify: { any: ['ord:temp_core', 'ord:tox', 'ord:cool_ice', 'ord:cool_evap'] } },
      tx: [
        { l: ['嚴重躁動:給鎮靜藥', 'Severe agitation: sedation given'], w: { any: ['sedate', 'benzo'] }, src: 'R33', why: ['AHA 2025(Class 1):擬交感神經藥物中毒造成的嚴重躁動建議鎮靜;鎮靜藥能控制產熱與造成橫紋肌溶解的躁動,benzodiazepine 還能放鬆肌肉、治療抽搐', 'AHA 2025 (Class 1): sedation is recommended for severe agitation from sympathomimetic poisoning; sedatives control the psychomotor agitation that produces heat and rhabdomyolysis, and benzodiazepines also relax muscles and treat seizures'] },
        { l: ['危及生命的高體溫:快速體外降溫(首選冰水浸泡)', 'Life-threatening hyperthermia: rapid external cooling (ice-water immersion first)'], w: { any: ['cool_ice', 'cool_evap'] }, src: 'R33', ev: 'part', evn: ['原文建議的是冰水浸泡,也寫蒸發降溫比冰毯、冰袋快;做不到冰水時接受噴水加風扇,是本關的設定(MSD 專業版手冊也這樣寫)', 'The source recommends ice-water immersion and notes that evaporative cooling is faster than cooling blankets or cold packs; accepting water spray with fanning when immersion is not feasible is a rule of this stage (the MSD Professional Manual says the same)'], why: ['AHA 2025(Class 1):擬交感神經藥物中毒造成危及生命的高體溫,建議以冰水浸泡快速體外降溫;蒸發或浸泡式降溫比冰毯、冰袋或血管內降溫快,冰水浸泡最快,降溫速度超過每分鐘 0.15°C 和存活率較高有關。冰水浸泡是首選;做不到時用噴水加風扇', 'AHA 2025 (Class 1): rapid external cooling with ice-water immersion is recommended for life-threatening hyperthermia from sympathomimetic poisoning; evaporative or immersive cooling is faster than cooling blankets, cold packs or endovascular devices, immersion is fastest, and cooling faster than 0.15°C per minute has been associated with increased survival. Ice-water immersion is first choice; if it is not feasible, use water spray with fanning'] },
        { l: ['做心電圖', 'ECG done'], w: { done: 'ecg' }, src: 'R33', ev: 'part', evn: ['原文說擬交感神經藥物中毒可以造成心室顫動、心室頻脈,血管痙攣可以造成心肌梗塞;沒有直接寫「要做心電圖」,是本關的延伸', 'The source says sympathomimetic poisoning can cause VF and VT and that vasospasm can cause myocardial infarction; it does not state "obtain an ECG" in so many words, which is this stage\'s extension'], why: ['心搏 156 的中毒病人要排除心肌缺血與心律不整', 'A poisoned patient with a heart rate of 156 needs ischemia and arrhythmia excluded'] },
        { l: ['驗 CK、腎功能與電解質', 'CK, renal function and electrolytes checked'], w: { done: ['ck', 'chem'] }, src: 'R33', ev: 'part', evn: ['原文把橫紋肌溶解與酸中毒列為臨床表現;沒有直接寫要驗哪些項目,是本關的延伸', 'The source lists rhabdomyolysis and acidosis among the clinical manifestations; it does not specify which tests to send, which is this stage\'s extension'], why: ['躁動加高體溫容易造成橫紋肌溶解與腎損傷', 'Agitation with hyperthermia readily causes rhabdomyolysis and kidney injury'] }
      ],
      re: [
        { l: ['降溫後重新量體溫', 'Temperature rechecked after cooling'], w: { re: { what: ['vit', 'temp_core'], after: ['cool_ice', 'cool_evap'] } }, src: 'R33', ev: 'part', evn: ['原文強調降溫速度(每分鐘超過 0.15°C)和存活有關;「降溫後要再量體溫」是本關依此延伸', 'The source stresses that the cooling rate (faster than 0.15°C per minute) is associated with survival; "recheck the temperature after cooling" is this stage\'s extension from that'], why: ['要知道降得夠不夠快、什麼時候可以停止浸泡', 'To know whether cooling is fast enough and when immersion can stop'] }
      ],
      resp: [{ w: COOLOK, ok: ['improved', 'partial'] }, { w: EVAPOK, ok: ['partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['icu'] }],
      crit: [
        { id: 'restrain', l: ['只用約束、一直沒有給鎮靜', 'Physical restraint used with no sedation at any point'], w: { done: 'restrain', notDone: ['sedate', 'benzo'] }, clue: ['hx:police'], fix: ['AHA 2025(Class 3:有害):成人長時間只用身體約束而不鎮靜可能有害;約束可以短暫使用,但在嚴重躁動的擬交感神經藥物中毒病人,持續約束而沒有有效鎮靜和死亡有關', 'AHA 2025 (Class 3: Harm): prolonged use of physical restraint without sedation is potentially harmful in adults; restraints may be needed temporarily, but their sustained use without effective sedation is associated with death in severely agitated patients with sympathomimetic poisoning'], src: 'R33' }
      ]
    }
  };
  /* ───────────── 一床快診:喝了院子裡的葉子湯之後胡言亂語 ─────────────
     ach_brug:誤食大花曼陀羅造成的抗膽鹼症候群。情境改編自開放取用(CC BY 4.0)的病例報告 R74:
     60 歲女性喝了自己用院子裡不明植物葉子煮的草藥飲 350 mL,30 分鐘後急性混亂、譫妄、躁動,瞳孔放大、皮膚乾、心搏 120、尿滯留(導出 1000 mL),
     同住家人喝了 50 mL 也有輕微混亂;植物後來鑑定為大花曼陀羅(Brugmansia suaveolens)。原報告只用活性碳、輸液與 midazolam,沒有用 physostigmine,15 小時後恢復。
     本病例的病人(67 歲女性)、生命徵象、檢驗與病程都是為教學重寫的虛構內容;和原報告不同的是本病例給了 physostigmine。
     計分依據只有解毒劑儲備網的 Physostigmine 條目(R63)。
     遊戲設定(待毒物科醫師覆核):physostigmine 給藥 6 分鐘後清醒、心搏 96;25 分鐘沒有給 physostigmine 也沒有鎮靜,躁動加劇、體溫 38.7°C。 */
  Object.assign(OC.REFS, {
    R74: ['Jayawickreme KP, Janaka KVC, Subasinghe SASP. Unknowing ingestion of Brugmansia suaveolens leaves presenting with signs of anticholinergic toxicity: a case report. J Med Case Rep 2019;13:322. doi:10.1186/s13256-019-2250-1 (PMC6819485; CC BY 4.0)', '2019']
  });
  Object.assign(OC.DX, { antichol: ['抗膽鹼症候群(植物中毒)', 'Anticholinergic syndrome (plant poisoning)'] });

  const PHYSOK = { since: { ids: ['physo'], m: 6 } };
  const ACHLATE = { t: 25, notDone: ['physo', 'benzo', 'sedate'] };
  OC.cases.ach_brug = {
    fam: 'ams', age: 67, sex: 'F', arrive: 'walk', basis: 'R74', cc: ['喝了自己煮的葉子湯後胡言亂語', 'Talking nonsense after drinking home-made leaf soup'],
    triage: { lv: 2, why: ['急性意識混亂、躁動,心搏 128', 'Acute confusion and agitation, HR 128'] },
    course: [
      { v: { sbp: 152, dbp: 90, hr: 128, rr: 20, spo2: 97, t: 38.1, gcs: 13, pain: 0 } },
      { w: { since: { ids: ['benzo', 'sedate'], m: 4 }, notDone: ['physo'] }, v: { hr: 118, gcs: 12 } },
      { w: ACHLATE, v: { sbp: 164, dbp: 96, hr: 140, t: 38.7 } },
      { w: PHYSOK, v: { sbp: 134, dbp: 80, hr: 96, t: 37.8, gcs: 15 } }
    ],
    events: [
      { id: 'wild', w: ACHLATE, alert: 1, say: ['(護理師)醫師!她把點滴扯掉要下床,一直對著空氣抓東西,體溫 38.7°C、心跳 140!', '(Nurse) Doctor! She has pulled out her drip and is trying to get out of bed, grabbing at things in the air; temperature 38.7°C, heart rate 140!'] },
      { id: 'clear', w: PHYSOK, say: ['(護理師)藥推完大概五分鐘,她認得女兒了,問這裡是哪裡。心跳 96。', '(Nurse) About five minutes after the injection she recognizes her daughter and is asking where she is. Heart rate 96.'] }
    ],
    hx: [
      h('soup', 'fam', ['(女兒)她今天吃了或喝了什麼特別的東西?', '(Daughter) Did she eat or drink anything unusual today?'], ['中午她摘院子裡的葉子煮湯,說是鄰居講的可以顧氣管,喝了一大碗。我爸只喝兩口,也說口很乾、頭暈、看東西模糊。那棵樹開很大朵、往下垂的白色喇叭花,我有拍照。', 'At noon she picked leaves from the garden and made soup; a neighbour had told her it was good for the airways, and she drank a large bowl. My father had only two mouthfuls and also says his mouth is very dry, he is dizzy and his vision is blurred. The tree has very large white trumpet flowers that hang downwards; I took a photo.'],
        { k: 1, imp: ['下垂的白色大喇叭花、同桌的人也口乾視力模糊:大花曼陀羅(含莨菪鹼類)', 'Large hanging white trumpet flowers, and the other person at the table also has a dry mouth and blurred vision: angel\'s trumpet (tropane alkaloids)'] }),
      h('onset', 'fam', ['(女兒)症狀什麼時候開始?怎麼變化的?', '(Daughter) When did it start, and how has it changed?'], ['喝完大概半小時,她說口渴、臉很紅,接著開始講沒人聽得懂的話,對著牆壁說有蟲,手一直在空中抓。到現在兩個小時都沒有小便。', 'About half an hour after the soup she said she was thirsty and her face went red; then she began saying things nobody could follow, told the wall there were insects on it and kept picking at the air. She has not passed urine in the two hours since.'],
        { k: 1, imp: ['口乾、臉紅、視幻覺、抓空氣、沒有小便:抗膽鹼症候群', 'Dry mouth, flushed face, visual hallucinations, picking at the air and no urine: anticholinergic syndrome'] }),
      h('pt', 'pt', ['阿姨,妳知道現在在哪裡嗎?', 'Ma\'am, do you know where you are?'], ['(眼神飄移,含糊地)……雞還沒餵……那邊好多螞蟻……(伸手在床單上撿東西)', '(Eyes wandering, mumbling) ...the chickens are not fed yet... so many ants over there... (picking at the sheet)']),
      h('meds', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['高血壓,服用 amlodipine。沒有氣喘,沒有精神科病史,沒有抗憂鬱劑、安眠藥或抗組織胺的處方。不喝酒。沒有失智診斷,平常自己種菜、煮飯。', 'Hypertension on amlodipine. No asthma, no psychiatric history and no prescriptions for antidepressants, hypnotics or antihistamines. Does not drink. No dementia diagnosis; she normally gardens and cooks for herself.'],
        { k: 1, imp: ['沒有三環抗憂鬱劑:physostigmine 的禁忌要先排除', 'No tricyclic antidepressant: this contraindication to physostigmine has to be excluded first'] })
    ],
    pe: {
      gen: [{ f: ['躁動、坐不住,答非所問,手一直在空中或床單上撿東西', 'Restless and unable to stay still, answers unrelated to the questions, hands picking at the air or the sheet'], abn: 1, k: 1, imp: ['譫妄合併撿物動作', 'Delirium with picking movements'] },
        { w: PHYSOK, f: ['清醒、能對答,認得女兒,不再抓空氣', 'Awake and answering appropriately, recognizes her daughter, no longer picking at the air'] }],
      heent: [{ f: ['瞳孔兩側 7 mm、對光反應遲鈍;口腔黏膜很乾', 'Pupils 7 mm on both sides and sluggish to light; very dry oral mucosa'], abn: 1, k: 1, imp: ['瞳孔放大、口乾', 'Dilated pupils and a dry mouth'] },
        { w: PHYSOK, f: ['瞳孔比剛才小、對光有反應;口腔黏膜沒那麼乾', 'Pupils smaller than before and reactive; oral mucosa less dry'] }],
      chest: [{ f: ['兩側呼吸音清楚', 'Breath sounds clear on both sides'] }],
      heart: [{ f: ['心搏過速約 128/分,規則', 'Tachycardia about 128/min, regular'], abn: 1 }],
      abd: [{ f: ['腸音幾乎聽不到;下腹膨隆,恥骨上叩診濁音', 'Bowel sounds almost absent; lower abdomen distended and dull to percussion above the pubis'], abn: 1, k: 1, imp: ['腸子不動、膀胱脹:藥物造成的功能性尿滯留,不是阻塞', 'Silent bowel and a full bladder: drug-induced functional urinary retention, not obstruction'] }],
      neuro: [{ f: ['GCS E4V4M5;四肢力量對稱,沒有頸部僵硬,沒有陣攣', 'GCS E4V4M5; limb power symmetrical, no neck stiffness, no clonus'], abn: 1 },
        { w: PHYSOK, f: ['GCS E4V5M6;四肢力量對稱,沒有頸部僵硬', 'GCS E4V5M6; limb power symmetrical, no neck stiffness'] }],
      skin: [{ f: ['皮膚潮紅、乾而熱,腋下沒有汗', 'Skin flushed, dry and hot, with no sweat in the axillae'], abn: 1, k: 1, imp: ['皮膚乾熱不流汗:和擬交感神經藥物中毒(會流汗)不同', 'Hot, dry skin without sweating: unlike sympathomimetic poisoning, where the skin is sweaty'] },
        { w: PHYSOK, f: ['皮膚不再潮紅乾熱', 'Skin no longer flushed, hot and dry'] }]
    },
    res: {
      poc_glu: [{ r: ['血糖 132 mg/dL', 'Glucose 132 mg/dL'] }],
      ecg: [{ r: ['竇性心搏過速 128/分,PR 160 ms,QRS 88 ms,QTc 430 ms', 'Sinus tachycardia 128/min, PR 160 ms, QRS 88 ms, QTc 430 ms'], abn: 1, k: 1, imp: ['QRS 不寬:沒有三環抗憂鬱劑中毒的心電圖表現', 'QRS not wide: no ECG evidence of tricyclic poisoning'] },
        { w: PHYSOK, r: ['竇性心律 96/分,QRS 88 ms', 'Sinus rhythm 96/min, QRS 88 ms'] }],
      vbg: [{ r: ['pH 7.41、pCO₂ 38 mmHg、乳酸 1.6', 'pH 7.41, pCO₂ 38 mmHg, lactate 1.6'] }],
      chem: [{ r: ['Na 138、K 4.1、肌酸酐 0.8 mg/dL', 'Na 138, K 4.1, creatinine 0.8 mg/dL'] }],
      cbc: [{ r: ['WBC 9,100、Hb 13.0、血小板 240,000', 'WBC 9,100, Hb 13.0, platelets 240,000'] }],
      ck: [{ r: ['CK 210 U/L', 'CK 210 U/L'] }],
      che: [{ r: ['膽鹼酯酶正常', 'Cholinesterase normal'] }],
      ua: [{ r: ['尿液清澈,沒有白血球或紅血球', 'Clear urine without white or red cells'] }],
      tox: [{ r: ['尿液藥物篩檢陰性', 'Urine drug screen negative'] }],
      temp_core: [{ r: ['肛溫 38.3°C', 'Rectal temperature 38.3°C'], abn: 1 }, { w: ACHLATE, r: ['肛溫 38.9°C', 'Rectal temperature 38.9°C'], abn: 1 }, { w: PHYSOK, r: ['肛溫 37.9°C', 'Rectal temperature 37.9°C'] }],
      ct_head: [{ r: ['沒有顱內出血或腫塊', 'No intracranial hemorrhage or mass'] }]
    },
    consult: {
      tox: [{ r: ['毒物科:照片是大花曼陀羅,葉子含莨菪鹼類。她瞳孔放大、口乾、皮膚潮紅、心跳快、腸子不動、尿滯留,又有幻覺和譫妄,符合 physostigmine 的使用時機。先確認沒有吃三環抗憂鬱劑、不是有機磷中毒,心電圖 QRS 不寬,也要確認沒有氣喘、沒有房室傳導阻斷;接心電圖監視器,床邊備 atropine,再給 1–2 mg 靜脈慢慢推 5–10 分鐘;沒有恢復可以再給一次,不要用持續滴注。貴院沒有備藥的話,解毒劑儲備網可以調。', 'Toxicology: the photo shows angel\'s trumpet, whose leaves contain tropane alkaloids. With dilated pupils, a dry mouth, flushed skin, tachycardia, a silent bowel and urinary retention, plus hallucinations and delirium, she meets the indication for physostigmine. Confirm first that she has not taken a tricyclic antidepressant, that this is not organophosphate poisoning and that the QRS is not wide; also check for asthma and AV block, keep her on a cardiac monitor and have atropine at the bedside, then give 1–2 mg IV slowly over 5–10 minutes; one repeat dose is allowed if she has not recovered, and it must not be run as a continuous infusion. If your hospital does not stock it, the antidote network can supply it.'] }],
      psy: [{ r: ['精神科:67 歲、沒有精神科病史、幾小時內突然發作,合併瞳孔放大和心跳快,請先排除中毒和身體疾病。', 'Psychiatry: sudden onset over a few hours at 67 with no psychiatric history, together with dilated pupils and tachycardia; please exclude poisoning and medical illness first.'] }],
      neuro: [{ r: ['神經科:沒有局部神經學症狀,電腦斷層正常;同桌的人也有症狀,比較像中毒。', 'Neurology: no focal signs and a normal CT; with another person at the same table affected, this looks like poisoning.'] }]
    },
    dxOpts: ['antichol', 'sympath', 'sepsis', 'stroke', 'alcohol', 'hypo', 's_tox', 's_ams'],
    esc: [
      { id: 'again', ok: 1, t: ['譫妄或幻覺又出現 → 通知醫師(可能要再給一次)', 'Delirium or hallucinations return → notify the physician (a repeat dose may be needed)'] },
      { id: 'chol', ok: 1, t: ['給藥後心搏變慢、大量流口水、冒汗或喘鳴 → 通知醫師', 'Slow heart rate, heavy salivation, sweating or wheeze after the dose → notify the physician'] },
      { id: 'tie', ok: 0, t: ['再躁動就約束起來,不必通知', 'If she becomes agitated again, restrain her; no need to call'] }
    ],
    nextOk: ['ecg', 'monitor', 'poc_glu', 'physo'],
    sbar: ['67 歲女性,中午喝了一大碗用院子裡大花曼陀羅葉子煮的湯,半小時後口乾、臉紅、視幻覺、譫妄;先生喝兩口也口乾、視力模糊。到院心搏 128、體溫 38.1°C,瞳孔 7 mm、皮膚乾熱、腸音消失、膀胱脹。心電圖 QRS 88 ms,沒有三環抗憂鬱劑用藥。給 physostigmine 後清醒、心搏 96。需留觀,譫妄再出現時可再給一次;先生也要一起評估。',
      '67-year-old woman who drank a large bowl of soup made from angel\'s trumpet leaves from her garden at noon; half an hour later a dry mouth, flushed face, visual hallucinations and delirium. Her husband had two mouthfuls and also has a dry mouth and blurred vision. On arrival HR 128, temperature 38.1°C, pupils 7 mm, hot dry skin, absent bowel sounds and a full bladder. ECG QRS 88 ms and no tricyclic antidepressant use. Awake with HR 96 after physostigmine. Needs observation, with one repeat dose if the delirium returns; her husband should be assessed as well.'],
    rules: {
      dx: { core: ['antichol'], syn: ['s_tox'], must: ['antichol'], confirm: { or: [{ done: 'hx:soup' }, { done: 'pe:skin' }, { done: 'pe:heent' }] }, verify: { any: ['ord:ecg', 'ord:physo'] } },
      tx: [
        { l: ['給 physostigmine 之前先做心電圖', 'ECG done before physostigmine'], w: { before: ['ecg', 'physo'] }, src: 'R63', ev: 'part', evn: ['原文寫的是「避免在有機磷殺蟲劑或三環抗憂鬱劑中毒病人使用」;用心電圖看 QRS 有沒有變寬來排除三環抗憂鬱劑中毒,是本關的延伸', 'The source says "avoid in patients poisoned with organophosphate insecticides or tricyclic antidepressants"; using the ECG to look for a wide QRS to exclude tricyclic poisoning is this stage\'s extension'], why: ['抗膽鹼症候群也可能是三環抗憂鬱劑造成的,那種情況不能用 physostigmine', 'An anticholinergic syndrome can also come from a tricyclic antidepressant, in which case physostigmine must not be used'] },
        { l: ['抗膽鹼症候群合併譫妄:給 physostigmine', 'Anticholinergic syndrome with delirium: physostigmine given'], w: { done: 'physo' }, src: 'R63', why: ['解毒劑儲備網:使用時機是出現抗膽鹼症候群(瞳孔擴大、口乾、皮膚潮紅、心跳快、腸不蠕動或尿滯留等),合併中樞神經症狀(幻覺、意識模糊、譫妄等);中毒物質包含曼陀羅屬等植物。成人 1–2 mg 靜脈注射 5–10 分鐘。有些文獻只在躁動用 benzodiazepine 控制不住時才用;無藥或有禁忌時,用 benzodiazepine 加支持治療也可以。本題有明確譫妄、沒有禁忌,依國內解毒劑儲備網給藥', 'Antidote network: indicated for an anticholinergic syndrome (dilated pupils, dry mouth, flushed skin, tachycardia, absent bowel activity or urinary retention) with central nervous system signs (hallucinations, confusion, delirium); the listed causes include plants of the Datura group. Adults 1–2 mg IV over 5–10 minutes. Some authors reserve it for agitation refractory to benzodiazepines, and benzodiazepines with supportive care are acceptable when it is unavailable or contraindicated. Here there is clear delirium and no contraindication, so this stage follows the Taiwan antidote network'] }
      ],
      re: [
        { l: ['給藥後重新評估意識與生命徵象', 'Mental state and vital signs reassessed after the dose'], w: { re: { what: ['vit', 'pe:gen', 'pe:neuro'], after: ['physo'] } }, src: 'R63', why: ['解毒劑儲備網:成人若未恢復可重複給藥一次,所以給藥後要回頭看有沒有恢復', 'Antidote network: in adults the dose may be repeated once if there is no recovery, so the response has to be checked after the dose'] }
      ],
      resp: [{ w: PHYSOK, ok: ['improved', 'partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['obs', 'ward', 'icu'] }],
      crit: []
    }
  };
  /* ───────────── 一床快診:吞了一整排安眠藥的帕金森病人 ─────────────
     bzd_mixed:長期使用 benzodiazepine 的病人混合藥物過量,不該用 flumazenil。情境改編自開放取用(CC BY)的病例報告 R75:
     71 歲男性,帕金森氏症、憂鬱症,平常每晚吃 clonazepam,另有 escitalopram、trazodone;家人懷疑他吞了 30 顆以上 clonazepam,約 2.5 小時後發現昏迷。
     到院生命徵象穩定;洗胃兩次都誤入氣道而放棄;給了 flumazenil。隔天發燒、肺炎,血中驗出 clonazepam、alprazolam 與 olanzapine(混合過量),之後插管、住加護病房,最後出院。
     本病例借用的是「長期用 clonazepam 又吃抗憂鬱劑的老年人、吞了一整排、事後才知道混了別的藥」;生命徵象(呼吸 10/分、SpO₂ 90%、GCS 8)、血液氣體與病程都是為教學重寫的虛構內容。
     和原報告不同的是:本病例把 flumazenil 設為重大錯誤(AHA 2025 Class 3:有害;解毒劑儲備網也寫安眠藥成癮者最好不要用)。這是依指引的教學設定,不是對原報告醫療處置的評論。
     遊戲設定(待毒物科醫師覆核):給 flumazenil 3 分鐘後全身抽搐、心搏 152;12 分鐘沒有給氧或呼吸道支持,SpO₂ 掉到 84%。 */
  Object.assign(OC.REFS, {
    R75: ['Zhang W, Wang MS, Zhang J, Gao C. Mixed drug overdose involving clonazepam, alprazolam, and olanzapine in a 72-year-old male with Parkinson\'s disease: a case report. Front Neurosci 2025;19:1570726. doi:10.3389/fnins.2025.1570726 (PMC12174427; CC BY)', '2025']
  });

  const AIROK = { any: ['o2', 'o2_100', 'bvm', 'intubate'] };
  const AIRCARE = { or: [{ any: ['bvm', 'intubate'] }, { any: ['o2', 'o2_100'], done: ['vbg', 'monitor'] }] };   // 計分用:只給氧時,要同時驗血氣並接監視器
  const AIRLATE = { t: 12, notDone: ['o2', 'o2_100', 'bvm', 'intubate'] };
  const FLUMA = { since: { ids: ['flumazenil'], m: 3 } };
  OC.cases.bzd_mixed = {
    fam: 'ams', age: 71, sex: 'M', arrive: '119', basis: 'R75', cc: ['叫不醒,床邊有空的安眠藥排', 'Unrousable, with empty sleeping-pill strips at the bedside'],
    triage: { lv: 1, why: ['GCS 8,呼吸 10/分、SpO₂ 90%', 'GCS 8, RR 10/min, SpO₂ 90%'] },
    emt: ['119 交班:71 歲男性,太太傍晚回家發現他躺在床上叫不醒,床頭有空的藥排。現場 GCS E2V2M4,打鼾聲很大,呼吸 10/分、SpO₂ 90%,血壓 104/62、心搏 74,血糖 118。瞳孔 3 mm、有反應。沒有酒味,沒有看到針具。藥排和藥袋太太有帶來。',
      'EMS handover: 71-year-old man found unrousable in bed by his wife when she came home in the evening, with empty blister strips at the bedside. On scene GCS E2V2M4, snoring loudly, RR 10/min, SpO₂ 90%, BP 104/62, HR 74, glucose 118. Pupils 3 mm and reactive. No smell of alcohol and no needles seen. His wife has brought the strips and the medication bags.'],
    course: [
      { v: { sbp: 104, dbp: 62, hr: 74, rr: 10, spo2: 90, t: 36.2, gcs: 8, pain: 0 } },
      { w: AIRLATE, v: { rr: 8, spo2: 84 } },
      { w: AIROK, v: { spo2: 97 } },
      { w: FLUMA, v: { sbp: 152, dbp: 94, hr: 152, rr: 24, spo2: 82, gcs: 5 } }
    ],
    events: [
      { id: 'desat', w: AIRLATE, alert: 1, say: ['(護理師)醫師!他舌頭往後掉,SpO₂ 剩 84%,呼吸一分鐘 8 下!', '(Nurse) Doctor! His tongue has fallen back, SpO₂ is down to 84% and he is breathing 8 times a minute!'] },
      { id: 'fit', w: FLUMA, alert: 1, say: ['(護理師)醫師!打完 flumazenil 他全身抽搐停不下來,心跳 152、SpO₂ 82%!', '(Nurse) Doctor! Since the flumazenil he is in a generalized seizure that will not stop, heart rate 152, SpO₂ 82%!'] }
    ],
    hx: [
      h('wife', 'fam', ['(太太)他吃了什麼?吃了多少?最後一次看到他正常是什麼時候?', '(Wife) What did he take and how much? When was he last seen well?'], ['下午三點我出門時他還好好的,五點半回來就叫不醒。床頭有他的 clonazepam 空排,少了大概 30 顆;另外還有兩排不是他的藥,字我看不懂。他這幾個星期一直說自己拖累家人。', 'He was fine when I left at three; when I came back at half past five I could not wake him. His clonazepam strips by the bed are empty, about 30 tablets gone, and there are two more strips that are not his, with names I cannot read. For weeks he has been saying he is a burden on the family.'],
        { k: 1, imp: ['Clonazepam 約 30 顆,還混了不明藥物:不是單純的 benzodiazepine 過量', 'About 30 clonazepam tablets plus unidentified drugs: this is not a pure benzodiazepine overdose'] }),
      h('meds', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['帕金森氏症、憂鬱症。Clonazepam 1 mg 睡前,已連續使用五年;escitalopram 10 mg、trazodone 50 mg 睡前;levodopa 類藥物。沒有鴉片類止痛藥處方,沒有癲癇病史,不喝酒。', 'Parkinson\'s disease and depression. Clonazepam 1 mg at night, taken continuously for five years; escitalopram 10 mg and trazodone 50 mg at night; levodopa preparations. No opioid analgesic prescriptions, no history of epilepsy, does not drink.'],
        { k: 1, imp: ['每天吃 clonazepam 五年(已有耐受性),又有抗憂鬱劑:flumazenil 可能誘發戒斷抽搐與心律不整', 'Daily clonazepam for five years (tolerance), plus antidepressants: flumazenil may precipitate withdrawal seizures and arrhythmias'] }),
      h('scene', 'emt', ['現場還有什麼?有沒有嘔吐或抽搐?', 'What else was at the scene? Any vomiting or seizure?'], ['沒有遺書,沒有酒瓶。嘴角有一點口水,沒有嘔吐物,我們到的時候沒有抽搐。側躺之後打鼾聲小一點。', 'No note and no bottles. A little saliva at the corner of the mouth, no vomit, and no seizure while we were there. The snoring eased when we turned him on his side.']),
      h('pt', 'pt', ['先生!先生!張開眼睛!', 'Sir! Sir! Open your eyes!'], ['(捏肩膀時皺眉、手縮回去,含糊地哼一聲,又睡著)', '(Frowns and pulls his arm away when the shoulder is squeezed, mumbles, then falls asleep again)'])
    ],
    pe: {
      gen: [{ f: ['昏睡,痛刺激才有反應;打鼾、呼吸淺慢', 'Stuporous, responding only to pain; snoring with slow, shallow breathing'], abn: 1, k: 1, imp: ['呼吸道部分阻塞合併換氣不足:先處理呼吸道', 'Partial airway obstruction with hypoventilation: deal with the airway first'] },
        { w: FLUMA, f: ['全身抽搐,停不下來', 'In a generalized seizure that will not stop'], abn: 1 }],
      heent: [{ f: ['瞳孔 3 mm、對光有反應;沒有頭部外傷;咽反射弱', 'Pupils 3 mm and reactive; no head injury; weak gag reflex'], abn: 1, k: 1, imp: ['瞳孔不是針尖樣:不像鴉片類中毒;咽反射弱,有吸入風險', 'Pupils not pinpoint: unlike opioid poisoning; a weak gag means a risk of aspiration'] }],
      chest: [{ f: ['兩側呼吸音對稱、偏弱,沒有囉音', 'Breath sounds equal but quiet on both sides, no crackles'], abn: 1 }],
      heart: [{ f: ['心律規則,約 74/分', 'Regular rhythm, about 74/min'] }],
      abd: [{ f: ['腹部柔軟,腸音存在', 'Abdomen soft, bowel sounds present'] }],
      neuro: [{ f: ['GCS E2V2M4;四肢張力低、對稱,反射減弱,沒有陣攣', 'GCS E2V2M4; limb tone low and symmetrical, reflexes reduced, no clonus'], abn: 1 },
        { w: FLUMA, f: ['持續抽搐,GCS 5', 'Seizing continuously, GCS 5'], abn: 1 }],
      skin: [{ f: ['皮膚溫暖、不濕冷,沒有針孔或貼片', 'Skin warm, not clammy; no needle marks or patches'] }]
    },
    res: {
      poc_glu: [{ r: ['血糖 116 mg/dL', 'Glucose 116 mg/dL'] }],
      ecg: [{ r: ['竇性心律 74/分,QRS 92 ms,QTc 448 ms', 'Sinus rhythm 74/min, QRS 92 ms, QTc 448 ms'] }, { w: FLUMA, r: ['上心室性心搏過速 152/分', 'Supraventricular tachycardia 152/min'], abn: 1 }],
      vbg: [{ r: ['pH 7.30、pCO₂ 56 mmHg、HCO₃ 27、乳酸 1.4', 'pH 7.30, pCO₂ 56 mmHg, HCO₃ 27, lactate 1.4'], abn: 1, k: 1, imp: ['二氧化碳滯留:換氣不足', 'Carbon dioxide retention: hypoventilation'] }],
      chem: [{ r: ['Na 139、K 4.0、肌酸酐 0.9 mg/dL', 'Na 139, K 4.0, creatinine 0.9 mg/dL'] }],
      cbc: [{ r: ['WBC 7,400、Hb 13.6、血小板 212,000', 'WBC 7,400, Hb 13.6, platelets 212,000'] }],
      tox: [{ r: ['尿液藥物篩檢:benzodiazepine 陽性,鴉片類陰性;酒精未檢出', 'Urine drug screen: positive for benzodiazepines, negative for opiates; ethanol not detected'], abn: 1, k: 1, imp: ['Benzodiazepine 陽性;免疫篩檢也會有偽陰性,陰性不能排除 benzodiazepine,也不能排除篩檢驗不到的藥(例如抗精神病藥)', 'Positive for benzodiazepines; immunoassays also give false negatives, so a negative screen excludes neither benzodiazepines nor drugs it does not cover (antipsychotics, for example)'] }],
      apap_lv: [{ r: ['未檢出', 'Not detected'] }],
      cxr: [{ r: ['肺野目前清晰', 'Lung fields clear for now'] }],
      ct_head: [{ r: ['沒有顱內出血或腫塊', 'No intracranial hemorrhage or mass'] }]
    },
    consult: {
      tox: [{ r: ['毒物科:這位不要用 flumazenil。他每天吃 clonazepam 五年,又有抗憂鬱劑,而且混了不明藥物;在這種病人,flumazenil 可能誘發戒斷抽搐和心律不整,壞處大於好處。治療就是把呼吸道和換氣顧好:給氧、擺位,撐不住就插管。目前不像鴉片類中毒:瞳孔 3 mm、也沒有鴉片類處方;但混合過量可能摻鴉片類,呼吸再變慢或瞳孔變小,就滴定 naloxone 試一次。意識不清又沒有保護呼吸道,不要洗胃。不明的藥排請拍照給我們辨識。', 'Toxicology: no flumazenil for this man. He has taken clonazepam daily for five years, is on antidepressants and has taken unidentified drugs as well; in a patient like this flumazenil may precipitate withdrawal seizures and arrhythmias, and the harm outweighs the benefit. Treatment is looking after the airway and ventilation: oxygen, positioning, and intubation if he cannot maintain it. Opioid poisoning looks unlikely, with 3 mm pupils and no opioid prescriptions; but a mixed overdose may include an opioid, so if the breathing slows further or the pupils become small, give a titrated trial of naloxone. He is obtunded with an unprotected airway, so no gastric lavage. Send us photos of the unidentified strips.'] }],
      icu: [{ r: ['加護病房:可以收。呼吸道請先處理好;如果二氧化碳持續上升或 SpO₂ 維持不住,就先插管再上來。', 'ICU: We can take him. Sort the airway first; if the carbon dioxide keeps rising or the saturation cannot be held, intubate before he comes up.'] }],
      psy: [{ r: ['精神科:等他清醒之後我們會來評估自傷風險。清醒前請安排專人陪伴。', 'Psychiatry: we will assess the self-harm risk once he is awake. Please arrange one-to-one observation until then.'] }]
    },
    dxOpts: ['bzd', 'opioid', 'stroke', 'hypo', 'sepsis', 'alcohol', 's_tox', 's_ams'],
    esc: [
      { id: 'resp', ok: 1, t: ['呼吸 <10/分、SpO₂ <92% 或變得叫不醒 → 通知醫師', 'RR <10/min, SpO₂ <92% or becoming unrousable → notify the physician'] },
      { id: 'asp', ok: 1, t: ['嘔吐、嗆咳或發燒 → 通知醫師;維持側躺', 'Vomiting, choking or fever → notify the physician; keep him on his side'] },
      { id: 'flu', ok: 0, t: ['再睡著就先打 flumazenil,之後再通知', 'If he falls asleep again, give flumazenil first and call afterwards'] }
    ],
    nextOk: ['o2', 'bvm', 'monitor', 'ecg', 'vbg', 'poc_glu'],
    sbar: ['71 歲男性,帕金森氏症、憂鬱症,每晚吃 clonazepam 已五年,另有 escitalopram、trazodone。今天下午吞了約 30 顆 clonazepam 和不明藥物,約 2.5 小時後被發現。到院 GCS 8、呼吸 10/分、SpO₂ 90%,瞳孔 3 mm;pH 7.30、pCO₂ 56,尿液 benzodiazepine 陽性,心電圖正常。已給氧並維持呼吸道,SpO₂ 97%。沒有使用 flumazenil(長期使用、混合過量)。需加護病房監測呼吸,留意吸入性肺炎,清醒後會診精神科。',
      '71-year-old man with Parkinson\'s disease and depression, on nightly clonazepam for five years plus escitalopram and trazodone. This afternoon he took about 30 clonazepam tablets and unidentified drugs, and was found about 2.5 hours later. On arrival GCS 8, RR 10/min, SpO₂ 90%, pupils 3 mm; pH 7.30, pCO₂ 56, urine positive for benzodiazepines, ECG normal. Oxygen given and airway maintained, SpO₂ 97%. No flumazenil (long-term use, mixed overdose). Needs ICU for respiratory monitoring, watch for aspiration pneumonia, and psychiatry once awake.'],
    rules: {
      dx: { core: ['bzd'], syn: ['s_tox'], must: ['bzd'], confirm: { or: [{ done: 'hx:wife' }, { done: 'tox' }] }, verify: { any: ['ord:tox', 'ord:vbg', 'ord:ecg'] } },
      tx: [
        { l: ['換氣不足:給氧並維持呼吸道', 'Hypoventilation: oxygen given and the airway supported'], w: AIRCARE, src: 'R33', ev: 'part', evn: ['原文說 benzodiazepine 過量因為失去保護呼吸道的反射而造成呼吸問題,接著的缺氧與高碳酸血症造成組織傷害;沒有列成一條推薦,「給氧並維持呼吸道」、只給氧時要驗血氣並接監視器,是本關依此延伸', 'The source says benzodiazepine overdose compromises respiration through loss of protective airway reflexes, and that the resulting hypoxemia and hypercarbia cause tissue injury; this is not written as a recommendation, and "give oxygen and support the airway", with a blood gas and monitoring if oxygen is all that is given, is this stage\'s extension from it'], why: ['SpO₂ 90%、呼吸 10/分、打鼾:先處理呼吸道,不是先找解毒劑。氧氣會讓血氧好看,但 pCO₂ 56 不會因此下降;不用袋瓣罩也不插管時,要驗血液氣體並接監視器', 'SpO₂ 90%, RR 10/min and snoring: the airway comes first, not an antidote. Oxygen improves the saturation but does not bring down a pCO₂ of 56; without bag-mask ventilation or intubation, check a blood gas and attach a monitor'] },
        { l: ['做心電圖', 'ECG done'], w: { done: 'ecg' }, src: 'R63', ev: 'part', evn: ['原文是「建議給 flumazenil 前確認心電圖是否有三環抗鬱劑中毒表現」;本關不該給 flumazenil,但混合過量的病人一樣需要心電圖,是本關的延伸', 'The source says "check the ECG for signs of tricyclic poisoning before giving flumazenil"; flumazenil should not be given here, but a mixed overdose needs an ECG all the same, which is this stage\'s extension'], why: ['混了不明藥物、又在吃抗憂鬱劑:要看 QRS 與 QT', 'Unidentified co-ingestants and antidepressants on board: the QRS and QT need checking'] }
      ],
      re: [
        { l: ['隔一段時間重新評估呼吸與意識', 'Breathing and conscious level reassessed after an interval'], w: { re: { what: ['vit', 'pe:gen', 'pe:neuro', 'vbg'], afterT: 10 } }, src: 'R33', ev: 'part', evn: ['原文沒有寫觀察的間隔;依「缺氧與高碳酸血症造成傷害」延伸為到院 10 分鐘後至少再評估一次', 'The source gives no observation interval; from "hypoxemia and hypercarbia cause injury" this stage extends to at least one reassessment 10 minutes or more after arrival'], why: ['藥還在吸收,呼吸可能再變差;要決定需不需要插管', 'The drugs are still being absorbed and breathing may worsen; this decides whether intubation is needed'] }
      ],
      resp: [{ w: FLUMA, ok: ['worse'] }, { w: AIROK, ok: ['partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['icu'] }],
      crit: [
        { id: 'fluma', l: ['給了 flumazenil', 'Flumazenil given'], w: { done: 'flumazenil' }, clue: ['hx:meds', 'hx:wife'], fix: ['AHA 2025(Class 3:有害):抽搐或心律不整風險較高的成人使用 flumazenil 和傷害有關;只有排除長期 benzodiazepine 依賴與其他危險藥物的共同服用之後才安全。解毒劑儲備網也寫:安眠藥物成癮、易引起抽搐的狀況最好不要使用。本例每天吃 clonazepam 五年,又混了不明藥物', 'AHA 2025 (Class 3: Harm): flumazenil administration is associated with harm in adults at increased risk for seizures or arrhythmias; it is safe only when chronic benzodiazepine dependence and co-ingestion of other dangerous substances can be reliably excluded. The Taiwan antidote network likewise advises against it in hypnotic dependence and conditions prone to seizures. This man has taken clonazepam daily for five years and has taken unidentified drugs as well'], src: 'R33' },
        { id: 'char', l: ['意識不清、沒有插管就灌活性碳', 'Charcoal given to an obtunded patient without intubation'], w: { done: 'charcoal', not: { before: ['intubate', 'charcoal'] } }, clue: ['pe:gen', 'pe:neuro'], fix: ['呼吸道保護反射消失又沒有插管的病人,不可給活性碳(強建議);benzodiazepine 服藥超過 2 小時也不建議給(強建議),本例約 2.5 小時', 'Activated charcoal must not be given to a patient whose airway protective reflexes are absent and who is not intubated (strong recommendation); it is also recommended against more than 2 hours after a benzodiazepine ingestion (strong recommendation), and he was found at about 2.5 hours'], src: 'R65' },
        { id: 'home', l: ['到院時 GCS 8、換氣不足,卻讓病人返家', 'Sent home after arriving with GCS 8 and hypoventilation'], w: { dispo: 'home' }, clue: ['pe:gen', 'pe:neuro'], fix: ['到院時意識不清、呼吸 10 次,又是混合藥物過量,隨時可能呼吸停止,要住能持續監測呼吸的加護病房', 'Depressed consciousness and a respiratory rate of 10 on arrival after a mixed overdose can progress to apnoea at any time; he needs an ICU bed with continuous respiratory monitoring'], src: 'R33', ev: 'part', evn: ['原文支持換氣不足時要支持呼吸;沒有直接寫動向,把返家列為重大錯誤是本關的教學設定(臨床教師 2026-12-10 決定)', 'The source supports ventilatory support for hypoventilation; it does not address disposition. Listing discharge as a critical error is a teaching rule of this stage (clinical teacher decision, 2026-12-10)'] }
      ]
    }
  };
  /* ───────────── 一床快診(急診常見病例):吃完蝦子全身起疹、喘、頭暈 ─────────────
     ana_shrimp:食物引起的過敏性休克(anaphylaxis)。虛構病例,沒有病例報告當藍本。
     計分依世界過敏組織 2020 年過敏性休克指引(R76)的「急性處置」一節:先在大腿前外側肌肉注射 epinephrine;循環不穩給晶體液;呼吸窘迫給高流量氧;定時重新評估;病人需要留觀。
     AHA 2025 Part 10 的過敏一節只談過敏造成的心跳停止(2026-12-08 讀過),所以這一題不用它計分。
     遊戲設定(待急診醫師覆核):12 分鐘沒打肌肉注射 epinephrine,血壓掉到 68/38 並出現吸氣性喘鳴(stridor);肌肉注射 5 分鐘後血壓 96/58,再加輸液與氧氣到 112/68;
     靜脈直接推注 epinephrine 1 mg 之後 1 分鐘出現心室頻脈(原文只說靜脈推注可能造成致命性心律不整,時間與心律是本關設定)。 */
  Object.assign(OC.REFS, {
    R76: ['Cardona V, Ansotegui IJ, Ebisawa M, et al. World Allergy Organization anaphylaxis guidance 2020. World Allergy Organ J 2020;13(10):100472. doi:10.1016/j.waojou.2020.100472 (PMC7607509)', '2020']
  });
  Object.assign(OC.ORD, {
    epi_im: o(['Epinephrine 肌肉注射(大腿前外側)', 'Epinephrine IM (anterolateral thigh)'], 'tx', 1, 0, null, ['WAO 2020:0.01 mg/kg,最多 0.5 mg(1 mg/mL 取 0.5 mL),注射在大腿前外側;症狀沒有改善時每 5–15 分鐘重複', 'WAO 2020: 0.01 mg/kg up to 0.5 mg (0.5 mL of 1 mg/mL), into the anterolateral thigh; repeat every 5–15 minutes if symptoms are refractory'], 'R76'),
    epi_iv: o(['Epinephrine 1 mg 靜脈直接推注', 'Epinephrine 1 mg IV push'], 'tx', 1, 0),
    antihist: o(['抗組織胺(靜脈 diphenhydramine)', 'Antihistamine (IV diphenhydramine)'], 'tx', 2, 0)
  });
  Object.assign(OC.DX, {
    anaphylaxis: ['全身性嚴重過敏反應(anaphylaxis)', 'Anaphylaxis'],
    urticaria: ['單純蕁麻疹', 'Simple urticaria']
  });

  const EPILATE = { t: 12, notDone: ['epi_im'] };
  const EPIOK = { since: { ids: ['epi_im'], m: 5 } };
  const EPIFULL = { since: { ids: ['epi_im'], m: 5 }, done: 'fluids', any: ['o2', 'o2_100'] };
  const EPIIV = { since: { ids: ['epi_iv'], m: 1 } };
  OC.cases.ana_shrimp = {
    fam: 'misc', age: 34, sex: 'F', arrive: '119', cc: ['吃完蝦子全身起疹、喘、頭暈', 'Rash all over, breathless and dizzy after eating shrimp'],
    triage: { lv: 1, why: ['血壓 82/48、SpO₂ 91%,全身蕁麻疹合併喘鳴音(wheeze)', 'BP 82/48, SpO₂ 91%, generalized urticaria with wheeze'] },
    emt: ['119 交班:34 歲女性,在熱炒店吃完蝦子約 20 分鐘後全身發癢起疹、喉嚨緊、喘,站起來時差點昏倒。現場血壓 82/48、心搏 128、呼吸 26/分、SpO₂ 91%,意識清楚。車上只給了氧氣鼻導管,沒有給藥。先生陪同。',
      'EMS handover: 34-year-old woman; about 20 minutes after eating shrimp at a restaurant she developed an itchy rash all over, a tight throat and breathlessness, and nearly fainted on standing. On scene BP 82/48, HR 128, RR 26/min, SpO₂ 91%, alert. Only nasal oxygen was given in the ambulance, no drugs. Her husband is with her.'],
    course: [
      { v: { sbp: 82, dbp: 48, hr: 128, rr: 26, spo2: 91, t: 36.6, gcs: 15, pain: 2 } },
      { w: EPILATE, v: { sbp: 68, dbp: 38, hr: 140, rr: 30, spo2: 86, gcs: 13 } },
      { w: EPIOK, v: { sbp: 96, dbp: 58, hr: 112, rr: 22, spo2: 94 } },
      { w: EPIFULL, v: { sbp: 112, dbp: 68, hr: 98, rr: 18, spo2: 98 } },
      { w: EPIIV, v: { sbp: 74, dbp: 40, hr: 186, rr: 28, spo2: 88, gcs: 12 } }
    ],
    events: [
      { id: 'worse', w: EPILATE, alert: 1, say: ['(護理師)醫師!她血壓剩 68/38,吸氣有很尖的聲音,嘴唇更腫了!', '(Nurse) Doctor! Her pressure is down to 68/38, there is a high-pitched noise when she breathes in and her lips are more swollen!'] },
      { id: 'better', w: EPIOK, say: ['(護理師)大腿打完 epinephrine 五分鐘,血壓 96/58,她說喉嚨比較不緊了。', '(Nurse) Five minutes after the epinephrine in the thigh her pressure is 96/58 and she says her throat feels less tight.'] },
      { id: 'vt', w: EPIIV, alert: 1, say: ['(護理師)醫師!靜脈推完 epinephrine 她說胸口很痛,監視器上是寬 QRS 的心搏過速,186 下!', '(Nurse) Doctor! Since the IV epinephrine she has bad chest pain and the monitor shows a wide-complex tachycardia at 186!'] }
    ],
    hx: [
      h('pt', 'pt', ['發生什麼事?現在哪裡最不舒服?', 'What happened? What bothers you most now?'], ['(講話斷斷續續、聲音沙啞)吃完蝦子…大概二十分鐘…全身好癢…喉嚨很緊、吸不到氣…剛剛站起來眼前一黑。肚子也在絞痛。', '(In broken, hoarse phrases) After the shrimp… about twenty minutes… itching everywhere… my throat is tight, I can\'t get air… everything went black when I stood up. My stomach is cramping too.'],
        { k: 1, imp: ['接觸過敏原後幾分鐘內出現皮膚、呼吸道、循環與腸胃症狀:全身性嚴重過敏反應(anaphylaxis)', 'Skin, airway, circulatory and gut symptoms within minutes of an allergen: anaphylaxis'] }),
      h('allergy', 'pt', ['以前有沒有過敏?吃海鮮有沒有出過事?', 'Any allergies before? Any trouble with seafood?'], ['去年吃螃蟹嘴唇腫過一次,吃了診所的藥就好了,沒有人叫我帶針。沒有氣喘。', 'Last year my lips swelled after crab; it settled with tablets from a clinic and nobody told me to carry an injection. I don\'t have asthma.'],
        { k: 1, imp: ['先前對甲殼類有過敏反應,這次更嚴重', 'A previous reaction to shellfish, and a more severe one this time'] }),
      h('husband', 'fam', ['(先生)她吃了什麼?有沒有吃藥、喝酒?有沒有昏過去?', '(Husband) What did she eat? Any medicines or alcohol? Did she pass out?'], ['就是炒蝦和一杯啤酒,沒有吃藥。她先說嘴巴麻,後來手臂一片一片紅起來,吐了一次。沒有真的昏過去,但站不住。', 'Just fried shrimp and a glass of beer, no medicines. First she said her mouth was tingling, then red patches came up on her arms, and she vomited once. She did not actually pass out, but she could not stay on her feet.']),
      h('meds', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['沒有慢性病,沒有固定用藥(沒有乙型阻斷劑或 ACE 抑制劑)。藥物過敏:無紀錄。', 'No chronic illness and no regular medicines (no beta-blocker or ACE inhibitor). Drug allergies: none recorded.'])
    ],
    pe: {
      gen: [{ f: ['焦躁、臉潮紅,只能講短句,聲音沙啞', 'Restless and flushed, speaking in short phrases with a hoarse voice'], abn: 1, k: 1, imp: ['聲音沙啞、講短句:上呼吸道水腫與呼吸窘迫', 'A hoarse voice and short phrases: upper airway edema with respiratory distress'] }],
      heent: [{ f: ['嘴唇與舌頭腫,懸壅垂水腫;靜止時還沒有吸氣性喘鳴(stridor)', 'Swollen lips and tongue, edematous uvula; no stridor at rest yet'], abn: 1, k: 1, imp: ['上呼吸道水腫正在進展', 'Upper airway edema is progressing'] }, { w: EPILATE, f: ['嘴唇與舌頭更腫,吸氣性喘鳴(stridor)', 'Lips and tongue more swollen, with inspiratory stridor'], abn: 1 }],
      chest: [{ f: ['兩側瀰漫性喘鳴音(wheeze),呼吸費力', 'Diffuse wheeze on both sides with increased work of breathing'], abn: 1 }, { w: EPIOK, f: ['喘鳴音(wheeze)減少,呼吸較不費力', 'Less wheeze and less work of breathing'], abn: 1 }],
      heart: [{ f: ['心搏過速、規則,沒有雜音', 'Tachycardic and regular, no murmur'], abn: 1 }],
      abd: [{ f: ['腹部柔軟,瀰漫性輕壓痛,腸音亢進', 'Abdomen soft with mild diffuse tenderness and hyperactive bowel sounds'], abn: 1 }],
      ext: [{ f: ['四肢溫暖、潮紅,脈搏細快', 'Limbs warm and flushed with a thready, rapid pulse'], abn: 1 }],
      neuro: [{ f: ['意識清楚,四肢活動正常', 'Alert, moving all limbs normally'] }],
      skin: [{ f: ['軀幹與四肢大片蕁麻疹,全身潮紅', 'Widespread urticaria on the trunk and limbs with generalized flushing'], abn: 1, k: 1, v: 's_urtic', imp: ['皮膚表現加上低血壓與呼吸症狀:不是單純蕁麻疹', 'Skin signs together with hypotension and respiratory symptoms: this is not simple urticaria'] }]
    },
    res: {
      poc_glu: [{ r: ['血糖 112 mg/dL', 'Glucose 112 mg/dL'] }],
      ecg: [{ r: ['竇性心搏過速 128/分,沒有 ST 變化', 'Sinus tachycardia 128/min, no ST changes'], abn: 1 }, { w: EPIIV, r: ['寬 QRS 心搏過速 186/分(心室頻脈)', 'Wide-complex tachycardia 186/min (ventricular tachycardia)'], abn: 1 }],
      vbg: [{ r: ['pH 7.33、pCO₂ 34 mmHg、HCO₃ 18、乳酸 3.6', 'pH 7.33, pCO₂ 34 mmHg, HCO₃ 18, lactate 3.6'], abn: 1, k: 1, imp: ['乳酸上升:組織灌流不足', 'Raised lactate: poor tissue perfusion'] }],
      cbc: [{ r: ['WBC 9,800、Hb 15.2、血小板 268,000', 'WBC 9,800, Hb 15.2, platelets 268,000'] }],
      chem: [{ r: ['Na 140、K 3.8、肌酸酐 0.8 mg/dL', 'Na 140, K 3.8, creatinine 0.8 mg/dL'] }],
      trop: [{ r: ['低於偵測下限', 'Below the limit of detection'] }],
      cxr: [{ r: ['肺野清晰,沒有氣胸', 'Clear lung fields, no pneumothorax'] }]
    },
    consult: {
      icu: [{ r: ['加護病房:肌肉注射 epinephrine 打了嗎?打了之後血壓和呼吸道有改善的話,可以先在急診留觀;如果打了兩三次還是低血壓或有吸氣性喘鳴(stridor),就準備 epinephrine 輸注,我們來收。', 'ICU: has she had intramuscular epinephrine? If the pressure and airway improve after it she can be observed in the emergency department; if she is still hypotensive or has stridor after two or three doses, prepare an epinephrine infusion and we will take her.'] }],
      med: [{ r: ['內科:症狀緩解後仍要留觀,出院前請安排過敏原衛教與 epinephrine 自動注射筆,並轉介過敏科門診。', 'Medicine: she still needs observation after the symptoms settle; before discharge arrange allergen education, an epinephrine auto-injector and an allergy clinic referral.'] }]
    },
    dxOpts: ['anaphylaxis', 'urticaria', 'asthma', 'sepsis', 'pe', 'anxiety', 'stemi'],
    esc: [
      { id: 'bp', ok: 1, t: ['收縮壓 <90、吸氣性喘鳴(stridor)或聲音變沙啞 → 立刻通知醫師', 'Systolic pressure <90, stridor or a hoarser voice → notify the physician at once'] },
      { id: 'biph', ok: 1, t: ['留觀期間疹子、喘或頭暈再出現 → 通知醫師(可能需要再打 epinephrine)', 'Rash, breathlessness or dizziness returning during observation → notify the physician (more epinephrine may be needed)'] },
      { id: 'go', ok: 0, t: ['疹子退了就可以拔針回家,不用再觀察', 'Once the rash fades she can have the cannula out and go home with no further observation'] }
    ],
    nextOk: ['epi_im', 'o2_100', 'fluids', 'monitor'],
    sbar: ['34 歲女性,去年吃螃蟹嘴唇腫過。今晚吃蝦後約 20 分鐘全身蕁麻疹、喉嚨緊、喘、近乎昏厥。到院血壓 82/48、心搏 128、SpO₂ 91%,嘴唇舌頭腫、兩側喘鳴音(wheeze)。已在大腿肌肉注射 epinephrine,並給高流量氧與晶體液,血壓 112/68、SpO₂ 98%。需留觀,症狀再出現要再打 epinephrine;出院前安排過敏原衛教與自動注射筆。',
      '34-year-old woman whose lips swelled after crab last year. Tonight, about 20 minutes after shrimp, she developed generalized urticaria, a tight throat, breathlessness and near-syncope. On arrival BP 82/48, HR 128, SpO₂ 91%, swollen lips and tongue and bilateral wheeze. Intramuscular epinephrine given in the thigh with high-flow oxygen and crystalloid; BP now 112/68, SpO₂ 98%. Needs observation, with more epinephrine if symptoms return; allergen education and an auto-injector before discharge.'],
    rules: {
      dx: { core: ['anaphylaxis'], must: ['anaphylaxis'], confirm: { or: [{ done: 'hx:pt' }, { done: 'pe:skin' }] }, verify: { any: ['pe:skin', 'pe:heent', 'pe:chest'] } },
      tx: [
        { l: ['大腿肌肉注射 epinephrine', 'Intramuscular epinephrine in the thigh'], w: { done: 'epi_im' }, src: 'R76', why: ['肌肉注射 epinephrine 是全身性嚴重過敏反應的第一線藥物,其他藥都不能取代', 'Intramuscular epinephrine is the first-line drug in anaphylaxis and nothing else replaces it'] },
        { l: ['循環不穩:晶體液快速輸注', 'Cardiovascular instability: crystalloid bolus'], w: { done: 'fluids' }, src: 'R76', why: ['血壓 82/48:血管擴張又滲漏,需要補充容積(原文 20 mL/kg)', 'BP 82/48: vasodilatation and leak need volume (20 mL/kg in the source)'] },
        { l: ['呼吸窘迫:給氧', 'Respiratory distress: oxygen given'], w: { any: ['o2', 'o2_100'] }, src: 'R76', why: ['SpO₂ 91%、喘鳴音(wheeze):原文建議高流量氧,最好用非再吸入型面罩給 100%', 'SpO₂ 91% with wheeze: the source advises high-flow oxygen, preferably 100% through a non-rebreather mask'] }
      ],
      re: [
        { l: ['打完 epinephrine 後重測生命徵象', 'Vital signs rechecked after the epinephrine'], w: { re: { what: ['vit'], after: ['epi_im'] } }, src: 'R76', ev: 'part', evn: ['原文是「以頻繁而規律的間隔評估血壓、心搏、灌流、呼吸與意識」,沒有寫間隔;本關只要求打完之後至少重測一次', 'The source says to evaluate blood pressure, heart rate, perfusion, respiratory and mental status "at frequent and regular intervals" without giving an interval; this stage asks only for one recheck after the injection'], why: ['症狀沒有改善時每 5–15 分鐘要再打一次,要重測才知道', 'If symptoms are refractory the dose is repeated every 5–15 minutes, and only a recheck tells you'] }
      ],
      resp: [{ w: EPIIV, ok: ['worse'] }, { w: EPIOK, ok: ['improved', 'partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['obs', 'ward', 'icu'] }],
      crit: [
        { id: 'epiiv', l: ['一開始就靜脈直接推注 epinephrine 1 mg', 'Epinephrine 1 mg given as an IV push at the outset'], w: { done: 'epi_iv' }, fix: ['WAO 2020:靜脈推注 epinephrine 可能造成致命性心律不整,不建議用於全身性嚴重過敏反應的初始治療;要用也應在監測下由有經驗的人稀釋後以輸注方式給。第一線是肌肉注射 0.5 mg', 'WAO 2020: bolus IV epinephrine can cause potentially fatal arrhythmias and is not recommended for the initial treatment of anaphylaxis; if used it should be diluted and infused in a monitored patient by experienced staff. First line is 0.5 mg intramuscularly'], src: 'R76' },
        { id: 'noepi', l: ['只給抗組織胺或類固醇,沒有打 epinephrine', 'Antihistamine or steroid given without epinephrine'], w: { any: ['antihist', 'steroid'], notDone: ['epi_im'] }, clue: ['pe:skin', 'hx:pt'], fix: ['WAO 2020:抗組織胺與類固醇是第二線,抗組織胺只對皮膚症狀有幫助,而且可能耽誤 epinephrine;所有全身性嚴重過敏反應都要用肌肉注射 epinephrine 治療,不必等到低血壓', 'WAO 2020: antihistamines and glucocorticoids are second line, antihistamines help only the skin symptoms and may delay epinephrine; every case of anaphylaxis must be treated with intramuscular epinephrine'], src: 'R76', ev: 'part', evn: ['原文說抗組織胺的給藥可能耽誤更緊急的處置,並強調所有全身性嚴重過敏反應都必須用肌肉注射 epinephrine;沒有把「只給第二線藥」寫成一條禁忌,是本關依此延伸', 'The source says giving antihistamines can delay more urgent measures and stresses that all anaphylaxis must be treated with intramuscular epinephrine; it does not state "second-line drugs alone" as a contraindication, which is this stage\'s extension'] },
        { id: 'home', l: ['症狀一緩解就讓病人返家', 'Sent home as soon as the symptoms eased'], w: { dispo: 'home' }, fix: ['WAO 2020:全身性嚴重過敏反應的病人需要留觀,嚴重反應尤其如此;約一半的雙相反應發生在最初 6–12 小時內', 'WAO 2020: patients with anaphylaxis need to be observed, especially after severe reactions; about half of biphasic reactions occur within the first 6–12 hours'], src: 'R76', ev: 'part', evn: ['原文沒有寫留觀要多久;本關只要求不要直接返家', 'The source gives no observation period; this stage asks only that she is not sent straight home'] }
      ]
    }
  };
  /* ───────────── 一床快診(急診常見病例):第一型糖尿病,吐了兩天、喘 ─────────────
     dka_lowk:糖尿病酮酸中毒,到院時血鉀偏低(3.1)。虛構病例,沒有病例報告當藍本。
     計分依 2024 年 ADA/EASD/JBDS/AACE/DTS 高血糖急症共識報告(R77)的診斷標準與治療一節:輸液;確認酸中毒與酮體;血鉀 <3.5 先補鉀、延後胰島素;靜脈胰島素輸注;pH ≥7.0 不常規給碳酸氫鈉。
     本關的簡化(待急診醫師覆核):原文是「補到血鉀 >3.5 才開始胰島素」,遊戲裡只要求補鉀的醫囑開在胰島素之前。
     遊戲設定:沒先補鉀就開始胰島素,10 分鐘後血鉀 2.4、心悸無力、心電圖出現 U 波與頻發心室早期收縮;輸液 15 分鐘後血壓 108/64。 */
  Object.assign(OC.REFS, {
    R77: ['Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycaemic crises in adults with diabetes: a consensus report. Diabetologia 2024;67(8):1455–1479. doi:10.1007/s00125-024-06183-8 (PMC11343900)', '2024'],
    R78: ['Siau K, Hearnshaw S, Stanley AJ, et al. British Society of Gastroenterology (BSG)-led multisociety consensus care bundle for the early clinical management of acute upper gastrointestinal bleeding. Frontline Gastroenterol 2020;11(4):311–323. doi:10.1136/flgastro-2019-101395 (PMC7307267)', '2020']
  });
  Object.assign(OC.ORD, {
    ketone: o(['血酮(β-hydroxybutyrate)', 'Blood ketones (β-hydroxybutyrate)'], 'bed', 3, 3, ['0.2 mmol/L', '0.2 mmol/L']),
    insulin_inf: o(['靜脈胰島素持續輸注', 'Continuous IV insulin infusion'], 'tx', 4, 0, null, ['共識報告:短效胰島素固定速率 0.1 U/kg/h 靜脈輸注;血鉀 <3.5 mmol/L 時先補鉀,等血鉀 >3.5 再開始', 'Consensus report: short-acting insulin as a fixed-rate IV infusion at 0.1 U/kg/h; with potassium <3.5 mmol/L replace potassium first and start once it is >3.5'], 'R77'),
    terli: o(['Terlipressin 靜脈注射', 'Terlipressin IV'], 'tx', 3, 0)
  });
  Object.assign(OC.DX, {
    varix: ['上消化道出血,疑似靜脈瘤出血(肝硬化)', 'Upper GI bleeding, suspected variceal (cirrhosis)'],
    pud: ['上消化道出血,疑似消化性潰瘍', 'Upper GI bleeding, suspected peptic ulcer']
  });
  Object.assign(OC.SVC, { gi: ['腸胃科', 'Gastroenterology'] });

  const KFIRST = { before: ['kcl', 'insulin_inf'] };
  const INSBAD = { done: 'insulin_inf', not: KFIRST, since: { ids: ['insulin_inf'], m: 10 } };
  const INSOK = { before: ['kcl', 'insulin_inf'], since: { ids: ['insulin_inf'], m: 20 } };
  const DKAFL = { since: { ids: ['fluids'], m: 15 } };
  OC.cases.dka_lowk = {
    fam: 'misc', age: 24, sex: 'F', arrive: 'walk', cc: ['吐了兩天、肚子痛、越來越喘', 'Vomiting for two days, abdominal pain and worsening breathlessness'],
    triage: { lv: 2, why: ['第一型糖尿病,呼吸 28/分、心搏 122,血糖機顯示 HI', 'Type 1 diabetes, RR 28/min, HR 122, glucometer reads HI'] },
    course: [
      { v: { sbp: 98, dbp: 58, hr: 122, rr: 28, spo2: 98, t: 37.2, gcs: 15, pain: 4 } },
      { w: DKAFL, v: { sbp: 108, dbp: 64, hr: 108 } },
      { w: INSBAD, v: { hr: 138, rr: 30 } }
    ],
    events: [
      { id: 'lowk', w: INSBAD, alert: 1, say: ['(護理師)醫師!她說心臟亂跳、手腳沒力,監視器上一直有早期收縮!', '(Nurse) Doctor! She says her heart is jumping about and her arms and legs are weak, and the monitor shows one ectopic beat after another!'] }
    ],
    hx: [
      h('pt', 'pt', ['哪裡不舒服?什麼時候開始的?', 'What is wrong? When did it start?'], ['前天開始拉肚子、一直吐,什麼都吃不下。今天肚子整個悶痛,喘到講話會斷,嘴巴很乾,一直想喝水、一直跑廁所。', 'Diarrhea and constant vomiting since the day before yesterday; I can\'t keep anything down. Today my whole belly aches, I\'m too breathless to finish a sentence, my mouth is dry, and I keep drinking and passing urine.']),
      h('insulin', 'pt', ['胰島素這兩天怎麼打?', 'How have you taken your insulin these two days?'], ['吃不下東西,我怕低血糖,這兩天長效和餐前的都沒打。', 'I wasn\'t eating and was afraid of going low, so I have skipped both the long-acting and the mealtime insulin for two days.'],
        { k: 1, imp: ['第一型糖尿病停了兩天胰島素:酮酸中毒的誘因', 'Two days without insulin in type 1 diabetes: the trigger for ketoacidosis'] }),
      h('assoc', 'pt', ['有沒有發燒、咳嗽、解尿痛?月經呢?', 'Any fever, cough or pain passing urine? And your periods?'], ['沒有發燒、沒有咳嗽,尿尿不會痛。月經上星期剛結束。', 'No fever, no cough, no pain passing urine. My period finished last week.']),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['第一型糖尿病 9 年,基礎加餐前胰島素。去年因酮酸中毒住院一次。沒有其他慢性病。', 'Type 1 diabetes for 9 years on basal-bolus insulin. One admission for ketoacidosis last year. No other chronic illness.'],
        { k: 1, imp: ['第一型糖尿病、曾經酮酸中毒', 'Type 1 diabetes with a previous ketoacidosis'] })
    ],
    pe: {
      gen: [{ f: ['倦怠、呼吸深而快,呼氣有水果味', 'Lethargic with deep, rapid breathing and a fruity smell on the breath'], abn: 1, k: 1, imp: ['Kussmaul 呼吸與酮味:代謝性酸中毒', 'Kussmaul breathing and ketotic breath: metabolic acidosis'] }],
      heent: [{ f: ['口腔黏膜乾燥,眼眶凹陷', 'Dry oral mucosa and sunken eyes'], abn: 1 }],
      chest: [{ f: ['兩側呼吸音清楚,沒有囉音或喘鳴音', 'Clear breath sounds on both sides, no crackles or wheeze'] }],
      heart: [{ f: ['心搏過速、規則', 'Tachycardic and regular'], abn: 1 }],
      abd: [{ f: ['腹部柔軟,瀰漫性輕壓痛,沒有反彈痛或肌肉僵硬', 'Abdomen soft with mild diffuse tenderness, no rebound or guarding'], abn: 1 }],
      ext: [{ f: ['四肢偏涼,微血管回填 3 秒', 'Cool limbs, capillary refill 3 seconds'], abn: 1 }],
      neuro: [{ f: ['意識清楚但倦怠,四肢肌力正常', 'Alert but lethargic, limb power normal'] }, { w: INSBAD, f: ['四肢近端肌力下降', 'Proximal limb weakness'], abn: 1 }],
      skin: [{ f: ['皮膚乾燥、彈性差', 'Dry skin with reduced turgor'], abn: 1 }]
    },
    res: {
      poc_glu: [{ r: ['HI(超過 500 mg/dL)', 'HI (above 500 mg/dL)'], abn: 1, k: 1, imp: ['嚴重高血糖', 'Severe hyperglycemia'] }, { w: INSOK, r: ['412 mg/dL', '412 mg/dL'], abn: 1 }],
      ketone: [{ r: ['5.8 mmol/L', '5.8 mmol/L'], abn: 1, k: 1, imp: ['血酮明顯上升:符合酮酸中毒', 'Markedly raised blood ketones: consistent with ketoacidosis'] }],
      vbg: [{ r: ['pH 7.12、pCO₂ 22 mmHg、HCO₃ 7、乳酸 2.1、K 3.1', 'pH 7.12, pCO₂ 22 mmHg, HCO₃ 7, lactate 2.1, K 3.1'], abn: 1, k: 1, imp: ['代謝性酸中毒(pH 還在 7.0 以上),而且血鉀已經偏低', 'Metabolic acidosis (pH still above 7.0), and the potassium is already low'] },
        { w: INSBAD, r: ['pH 7.16、HCO₃ 9、K 2.4', 'pH 7.16, HCO₃ 9, K 2.4'], abn: 1 }, { w: INSOK, r: ['pH 7.21、HCO₃ 12、K 3.7', 'pH 7.21, HCO₃ 12, K 3.7'], abn: 1 }],
      chem: [{ r: ['血糖 538 mg/dL、Na 131、K 3.1、Cl 98、BUN 28、肌酸酐 1.3 mg/dL;陰離子間隙 26', 'Glucose 538 mg/dL, Na 131, K 3.1, Cl 98, BUN 28, creatinine 1.3 mg/dL; anion gap 26'], abn: 1, k: 1, imp: ['高陰離子間隙酸中毒;血鉀 3.1(低於 3.5):胰島素要等補鉀之後', 'High anion gap acidosis; potassium 3.1 (below 3.5): insulin waits for potassium replacement'] },
        { w: INSBAD, r: ['血糖 446 mg/dL、K 2.4', 'Glucose 446 mg/dL, K 2.4'], abn: 1 }, { w: INSOK, r: ['血糖 412 mg/dL、K 3.7', 'Glucose 412 mg/dL, K 3.7'], abn: 1 }],
      cbc: [{ r: ['WBC 14,200、Hb 15.8、血小板 302,000', 'WBC 14,200, Hb 15.8, platelets 302,000'], abn: 1 }],
      ua: [{ r: ['酮體 3+、尿糖 4+,沒有膿尿', 'Ketones 3+, glucose 4+, no pyuria'], abn: 1 }],
      upt: [{ r: ['陰性', 'Negative'] }],
      ecg: [{ r: ['竇性心搏過速 122/分,T 波偏平', 'Sinus tachycardia 122/min with flattened T waves'], abn: 1 }, { w: INSBAD, r: ['竇性心搏過速 138/分,明顯 U 波,頻發心室早期收縮', 'Sinus tachycardia 138/min with prominent U waves and frequent ventricular ectopics'], abn: 1 }],
      cxr: [{ r: ['肺野清晰', 'Clear lung fields'] }]
    },
    consult: {
      med: [{ r: ['內科:血鉀 3.1,先補鉀,每小時 10 mmol,接心電圖監視器;重測血鉀 >3.5 才開胰島素。輸液先給等張晶體液,血糖降到 250 以下再換含葡萄糖的輸液。pH 7.12 不用給碳酸氫鈉。我們會接手,但現在需要密切監測,先不要上一般病房。', 'Medicine: with a potassium of 3.1, replace potassium first at 10 mmol/h with ECG monitoring, and start insulin only once a repeat potassium is >3.5. Start with isotonic crystalloid and switch to dextrose-containing fluid once the glucose is below 250. No bicarbonate at pH 7.12. We will take over her care, but she needs close monitoring for now, so not a general ward yet.'] }],
      icu: [{ r: ['加護病房:pH 7.12、人清醒,但 HCO₃ 7 已達重度的一項,血鉀又只有 3.1,我們可以收。如果急診留觀能每小時測血糖、連續看心電圖並密切追蹤血鉀,先在那裡治療也可以。', 'ICU: pH 7.12 and alert, but a bicarbonate of 7 already meets one criterion for severe ketoacidosis and the potassium is only 3.1, so we can take her. If the ED observation unit can check glucose hourly, run continuous ECG monitoring and follow the potassium closely, treating her there first is also acceptable.'] }]
    },
    dxOpts: ['dka', 'age', 'sepsis', 'pancreatitis', 'appendicitis', 'pyelo', 's_abd'],
    esc: [
      { id: 'k', ok: 1, t: ['心悸、手腳無力或監視器出現心律不整 → 立刻通知醫師(可能是低血鉀)', 'Palpitations, limb weakness or an arrhythmia on the monitor → notify the physician at once (possible hypokalemia)'] },
      { id: 'glu', ok: 1, t: ['每小時測血糖;低於 250 mg/dL 通知醫師(要改含葡萄糖的輸液)', 'Glucose every hour; below 250 mg/dL notify the physician (fluids change to dextrose-containing)'] },
      { id: 'stop', ok: 0, t: ['血糖降到 250 mg/dL 以下就把胰島素輸注停掉', 'Stop the insulin infusion once the glucose is below 250 mg/dL'] }
    ],
    nextOk: ['fluids', 'vbg', 'ketone', 'chem', 'monitor'],
    sbar: ['24 歲女性,第一型糖尿病 9 年。腸胃炎兩天吃不下,停了兩天胰島素;今天腹痛、喘。到院血壓 98/58、心搏 122、呼吸 28;血糖 538、血酮 5.8、pH 7.12、HCO₃ 7、陰離子間隙 26、血鉀 3.1。已輸等張晶體液,先補鉀再開始靜脈胰島素輸注,沒有給碳酸氫鈉;目前血鉀 3.7、血糖 412。需每小時測血糖、追蹤血鉀,血糖低於 250 改含葡萄糖輸液並繼續胰島素。',
      '24-year-old woman with type 1 diabetes for 9 years. Two days of gastroenteritis with no oral intake, and she stopped her insulin for two days; today abdominal pain and breathlessness. On arrival BP 98/58, HR 122, RR 28; glucose 538, ketones 5.8, pH 7.12, HCO₃ 7, anion gap 26, potassium 3.1. Isotonic crystalloid running, potassium replaced before the IV insulin infusion was started, no bicarbonate; potassium now 3.7 and glucose 412. Needs hourly glucose and potassium follow-up, with dextrose-containing fluid and continued insulin once glucose is below 250.'],
    rules: {
      dx: { core: ['dka'], must: ['dka'], confirm: { any: ['ketone', 'vbg', 'chem'] }, verify: { any: ['ord:ketone', 'ord:vbg', 'ord:chem'] } },
      tx: [
        { l: ['等張晶體液輸注', 'Isotonic crystalloid started'], w: { done: 'fluids' }, src: 'R77', why: ['先恢復血管內容積;原文建議前 2–4 小時每小時 500–1000 mL', 'Restore the intravascular volume first; the source advises 500–1000 mL/h for the first 2–4 hours'] },
        { l: ['確認酸中毒與酮體(靜脈血液氣體+血酮)', 'Acidosis and ketones confirmed (venous gas and blood ketones)'], w: { done: ['vbg', 'ketone'] }, src: 'R77', why: ['診斷要三項都有:高血糖或糖尿病史、酮體上升、代謝性酸中毒', 'The diagnosis needs all three: hyperglycemia or known diabetes, raised ketones and metabolic acidosis'] },
        { l: ['血鉀 <3.5:先補鉀,再開始胰島素', 'Potassium <3.5: potassium replaced before insulin was started'], w: KFIRST, src: 'R77', ev: 'part', evn: ['原文是「以每小時 10 mmol 補鉀,胰島素延後到血鉀 >3.5 mmol/L」;本關簡化為補鉀的醫囑開在胰島素之前', 'The source says to "replace potassium at 10 mmol/h and delay insulin until the potassium is >3.5 mmol/L"; this stage simplifies that to ordering potassium before insulin'], why: ['胰島素會把鉀帶進細胞,血鉀 3.1 再掉下去會心律不整、呼吸肌無力。實際上要重測血鉀 >3.5 才開胰島素,通常要幾小時;遊戲把時間縮短了', 'Insulin drives potassium into cells; from 3.1 a further fall means arrhythmias and respiratory muscle weakness. In practice insulin waits for a repeat potassium >3.5, which usually takes hours; the game compresses this'] },
        { l: ['開始靜脈胰島素輸注', 'IV insulin infusion started'], w: { done: 'insulin_inf' }, src: 'R77', why: ['胰島素是治療酮酸中毒的核心;只輸液不會讓酮體消失', 'Insulin is the cornerstone of treating ketoacidosis; fluids alone will not clear the ketones'] },
        { l: ['pH ≥7.0:沒有常規給碳酸氫鈉', 'pH ≥7.0: no routine bicarbonate'], w: { notDone: ['bicarb'] }, src: 'R77', why: ['原文:不建議常規給碳酸氫鈉,pH <7.0 才考慮;它會增加低血鉀的風險', 'The source does not recommend routine bicarbonate and considers it only at pH <7.0; it raises the risk of hypokalemia'] }
      ],
      re: [
        { l: ['開始胰島素後重測血糖或血鉀', 'Glucose or potassium rechecked after insulin was started'], w: { re: { what: ['poc_glu', 'chem', 'vbg'], after: ['insulin_inf'] } }, src: 'R77', ev: 'part', evn: ['原文是每 1–2 小時測微血管血糖、開始胰島素 2 小時後測血鉀;一班 90 分鐘放不下,本關只要求開始之後至少重測一次', 'The source asks for capillary glucose every 1–2 hours and potassium 2 hours after insulin is started; a 90-minute shift cannot hold that, so this stage asks only for one recheck after starting'], why: ['血糖降太快或血鉀掉下去都要調整治療', 'A glucose that falls too fast or a falling potassium both change the treatment'] }
      ],
      resp: [{ w: INSBAD, ok: ['worse'] }, { w: DKAFL, ok: ['partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['obs', 'icu'] }],
      crit: [
        { id: 'insk', l: ['血鉀 3.1 沒有先補鉀就開始胰島素', 'Insulin started at a potassium of 3.1 without replacing potassium first'], w: { done: 'insulin_inf', not: KFIRST }, clue: ['vbg', 'chem'], fix: ['共識報告:到院血鉀 <3.5 mmol/L 時應先補鉀,胰島素延後到血鉀 >3.5,以避免致命性心律不整與呼吸肌無力', 'Consensus report: with an admission potassium <3.5 mmol/L, replace potassium first and delay insulin until it is >3.5, to avoid life-threatening arrhythmias and respiratory muscle weakness'], src: 'R77' },
        { id: 'home', l: ['讓酮酸中毒的病人返家', 'A patient in ketoacidosis sent home'], w: { dispo: 'home' }, fix: ['共識報告:輕度或中度的酮酸中毒可以在急診或中重度病房治療,前提是有密切的護理監測;治療要持續到酮酸中毒解除', 'Consensus report: mild or moderate ketoacidosis can be treated in the emergency department or a step-down unit provided there is close nursing supervision; treatment continues until the ketoacidosis has resolved'], src: 'R77', ev: 'part', evn: ['原文談的是在哪裡治療,沒有直接寫「不可返家」;本關依「治療到酮酸中毒解除」延伸', 'The source discusses where to treat and does not state "do not discharge"; this stage extends from "treat until the ketoacidosis resolves"'] }
      ]
    }
  };

  /* ───────────── 一床快診(急診常見病例):肝硬化病人吐血 ─────────────
     ugib_varix:肝硬化病人的急性上消化道出血,疑似靜脈瘤出血。虛構病例,沒有病例報告當藍本。
     計分依英國腸胃科醫學會 2020 年急性上消化道出血照護組合(R78)的共識聲明表:血行動力學不穩給晶體液;疑似肝硬化/靜脈瘤出血給 terlipressin 與靜脈抗生素;24 小時內內視鏡,持續不穩要更早。
     這份照護組合沒有把「內視鏡前給氫離子幫浦抑制劑」列為項目,所以本關不計分、也沒有做成醫囑;輸血閾值(Hb <7 g/dL)本關 Hb 9.4,沒有做成計分。
     遊戲設定(待急診醫師覆核):15 分鐘沒輸液,血壓掉到 74/42 並再次吐血;輸液 10 分鐘後血壓 102/60。 */
  const UGFL = { since: { ids: ['fluids'], m: 10 } };
  const UGLATE = { t: 15, notDone: ['fluids'] };
  OC.cases.ugib_varix = {
    fam: 'abd', age: 56, sex: 'M', arrive: '119', cc: ['吐了兩次鮮血,頭暈', 'Vomited fresh blood twice, dizzy'],
    triage: { lv: 1, why: ['吐血,血壓 88/52、心搏 124', 'Hematemesis, BP 88/52, HR 124'] },
    emt: ['119 交班:56 歲男性,晚餐後在家吐了兩次鮮紅色的血,合計約兩碗,今天下午解過黑便。現場血壓 88/52、心搏 124、呼吸 22/分、SpO₂ 96%,意識清楚但臉色蒼白。太太說他有肝硬化。車上打了一條靜脈管路。',
      'EMS handover: 56-year-old man who vomited bright red blood twice at home after dinner, about two bowls in all, and passed black stool this afternoon. On scene BP 88/52, HR 124, RR 22/min, SpO₂ 96%, alert but pale. His wife says he has cirrhosis. One IV line placed in the ambulance.'],
    course: [
      { v: { sbp: 88, dbp: 52, hr: 124, rr: 22, spo2: 96, t: 36.4, gcs: 15, pain: 2 } },
      { w: UGLATE, v: { sbp: 74, dbp: 42, hr: 138, rr: 26, gcs: 14 } },
      { w: UGFL, v: { sbp: 102, dbp: 60, hr: 108 } }
    ],
    events: [
      { id: 'rebleed', w: UGLATE, alert: 1, say: ['(護理師)醫師!他又吐了一大口鮮血,血壓剩 74/42,人開始恍神!', '(Nurse) Doctor! He has vomited another mouthful of fresh blood, his pressure is down to 74/42 and he is getting vague!'] },
      { id: 'better', w: UGFL, say: ['(護理師)輸液進去之後血壓 102/60、心跳 108,目前沒有再吐。', '(Nurse) With the fluid in, his pressure is 102/60 and heart rate 108, and he has not vomited again.'] }
    ],
    hx: [
      h('pt', 'pt', ['吐出來的是什麼顏色?吐了幾次?大便呢?', 'What color was the vomit? How many times? And your stool?'], ['鮮紅色的,兩次,一次差不多一碗。下午大便黑黑黏黏的,像柏油。現在站起來就頭暈。', 'Bright red, twice, about a bowl each time. This afternoon my stool was black and sticky, like tar. Now I get dizzy as soon as I stand.'],
        { k: 1, imp: ['吐鮮血加黑便:急性上消化道出血,量不小', 'Fresh hematemesis with melena: acute upper GI bleeding, and not a small one'] }),
      h('wife', 'fam', ['(太太)他的肝怎麼了?以前有沒有吐過血?還在喝酒嗎?', '(Wife) What is wrong with his liver? Has he vomited blood before? Is he still drinking?'], ['酒喝了二十幾年,醫師說肝硬化。兩年前吐過一次血,那時候說是食道靜脈瘤,有用橡皮筋綁過,後來就沒再回診。現在每天還是喝兩三瓶啤酒。', 'He has drunk for over twenty years and the doctors say it is cirrhosis. He vomited blood once two years ago; they said it was esophageal varices and put bands on, and he has not been back since. He still has two or three bottles of beer a day.'],
        { k: 1, imp: ['酒精性肝硬化、曾經靜脈瘤出血並結紮:這次要先當靜脈瘤出血處理', 'Alcohol-related cirrhosis with a previous banded variceal bleed: treat this as variceal until shown otherwise'] }),
      h('meds', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['酒精性肝硬化。兩年前食道靜脈瘤出血,內視鏡結紮。處方 propranolol 但已一年多沒有領藥。沒有抗凝血劑、抗血小板藥或消炎止痛藥。沒有冠狀動脈疾病。', 'Alcohol-related cirrhosis. Esophageal variceal bleeding two years ago, treated with band ligation. Propranolol prescribed but not collected for over a year. No anticoagulants, antiplatelets or anti-inflammatory painkillers. No coronary artery disease.'],
        { k: 1, imp: ['沒有抗血栓藥;沒有缺血性心臟病(用 terlipressin 前要確認)', 'No antithrombotics; no ischemic heart disease (to be checked before terlipressin)'] }),
      h('sx', 'pt', ['有沒有胸痛、肚子痛、喘?', 'Any chest pain, abdominal pain or breathlessness?'], ['沒有胸痛。肚子脹脹的但不痛。有點喘,心臟跳很快。', 'No chest pain. My belly feels bloated but does not hurt. A bit short of breath, and my heart is racing.'])
    ],
    pe: {
      gen: [{ f: ['臉色蒼白、冒冷汗,嘴角有血漬', 'Pale and clammy, with blood at the corner of the mouth'], abn: 1 }],
      heent: [{ f: ['結膜蒼白,鞏膜輕微泛黃', 'Pale conjunctivae and mildly icteric sclerae'], abn: 1, k: 1, imp: ['黃疸:慢性肝病的表現', 'Jaundice: a sign of chronic liver disease'] }],
      chest: [{ f: ['胸前有蜘蛛痣;兩側呼吸音清楚', 'Spider naevi on the chest; clear breath sounds on both sides'], abn: 1, k: 1, imp: ['蜘蛛痣:肝硬化的表現', 'Spider naevi: a sign of cirrhosis'] }],
      heart: [{ f: ['心搏過速、規則', 'Tachycardic and regular'], abn: 1 }],
      abd: [{ f: ['腹部膨隆、有移動性濁音,沒有壓痛;脾臟可觸及', 'Distended abdomen with shifting dullness, no tenderness; palpable spleen'], abn: 1, k: 1, imp: ['腹水與脾腫大:門脈高壓', 'Ascites and splenomegaly: portal hypertension'] }],
      back: [{ f: ['肛門指診:黑色柏油便', 'Rectal examination: black tarry stool'], abn: 1 }],
      ext: [{ f: ['四肢濕冷,微血管回填 4 秒;手掌紅斑', 'Cold, clammy limbs with capillary refill of 4 seconds; palmar erythema'], abn: 1 }],
      neuro: [{ f: ['意識清楚,沒有撲翼樣震顫', 'Alert, no asterixis'] }],
      skin: [{ f: ['皮膚蒼白濕冷', 'Pale, clammy skin'], abn: 1 }]
    },
    res: {
      cbc: [{ r: ['WBC 8,600、Hb 9.4、血小板 86,000', 'WBC 8,600, Hb 9.4, platelets 86,000'], abn: 1, k: 1, imp: ['Hb 9.4(急性出血時還沒降到底);血小板偏低符合門脈高壓', 'Hb 9.4 (it has not reached its nadir in acute bleeding); a low platelet count fits portal hypertension'] }],
      chem: [{ r: ['Na 134、K 4.1、BUN 42、肌酸酐 1.0 mg/dL、白蛋白 2.8、總膽紅素 2.6', 'Na 134, K 4.1, BUN 42, creatinine 1.0 mg/dL, albumin 2.8, total bilirubin 2.6'], abn: 1, k: 1, imp: ['BUN 上升而肌酸酐正常:符合上消化道出血', 'A raised BUN with a normal creatinine: consistent with upper GI bleeding'] }],
      coag: [{ r: ['INR 1.6', 'INR 1.6'], abn: 1 }],
      vbg: [{ r: ['pH 7.34、HCO₃ 19、乳酸 3.8', 'pH 7.34, HCO₃ 19, lactate 3.8'], abn: 1 }],
      ecg: [{ r: ['竇性心搏過速 124/分,沒有 ST 變化', 'Sinus tachycardia 124/min, no ST changes'], abn: 1 }],
      poc_glu: [{ r: ['血糖 104 mg/dL', 'Glucose 104 mg/dL'] }],
      cxr: [{ r: ['沒有橫膈下游離氣體,肺野清晰', 'No free air under the diaphragm, clear lung fields'] }]
    },
    consult: {
      gi: [{ r: ['腸胃科:肝硬化又吐鮮血,當靜脈瘤出血處理。Terlipressin 和抗生素現在就給,先把血壓拉起來;他血行動力學不穩,穩住之後我們今晚就做內視鏡,不等到明天。', 'Gastroenterology: fresh hematemesis in cirrhosis, so treat it as variceal. Give terlipressin and antibiotics now and get the pressure up first; he is hemodynamically unstable, so once he is steadier we will scope him tonight rather than wait for tomorrow.'] }],
      icu: [{ r: ['加護病房:輸液之後如果血壓還是不穩,或是再吐血,就上來我們這裡等內視鏡;呼吸道保護不住的話先插管。', 'ICU: if his pressure is still unstable after fluids, or he bleeds again, he comes to us to wait for endoscopy; intubate first if he cannot protect his airway.'] }],
      gs: [{ r: ['一般外科:沒有腹膜炎、X 光沒有游離氣體,先請腸胃科做內視鏡;止不住再找我們。', 'General surgery: no peritonitis and no free air on the film, so gastroenterology scopes first; call us if the bleeding cannot be controlled.'] }]
    },
    dxOpts: ['varix', 'pud', 'perf', 'pancreatitis', 'mesenteric', 'sepsis', 'stemi'],
    esc: [
      { id: 'bleed', ok: 1, t: ['再吐血、解鮮血便或收縮壓 <90 → 立刻通知醫師', 'More hematemesis, fresh rectal bleeding or systolic pressure <90 → notify the physician at once'] },
      { id: 'ams', ok: 1, t: ['意識變差或呼吸道有血嗆到 → 立刻通知醫師(可能需要插管)', 'Falling conscious level or blood in the airway → notify the physician at once (intubation may be needed)'] },
      { id: 'eat', ok: 0, t: ['不吐了就可以先喝點東西,等明天排內視鏡', 'Once the vomiting stops he can have something to drink while waiting for endoscopy tomorrow'] }
    ],
    nextOk: ['fluids', 'monitor', 'cbc', 'coag', 'npo'],
    sbar: ['56 歲男性,酒精性肝硬化,兩年前食道靜脈瘤出血結紮過,之後沒有回診。今晚吐鮮血兩次、下午黑便。到院血壓 88/52、心搏 124;Hb 9.4、血小板 86,000、INR 1.6、BUN 42。已輸晶體液,血壓 102/60;已給 terlipressin 與靜脈抗生素,禁食。腸胃科今晚做內視鏡。需密切監測,再出血或血壓下降立刻通知;穩定時 Hb 低於 7 再輸血;大量再出血或血壓不穩時不要等 Hb,依大量出血流程處理。',
      '56-year-old man with alcohol-related cirrhosis and a variceal bleed banded two years ago, lost to follow-up since. Tonight fresh hematemesis twice, with melena this afternoon. On arrival BP 88/52, HR 124; Hb 9.4, platelets 86,000, INR 1.6, BUN 42. Crystalloid given, BP now 102/60; terlipressin and IV antibiotics given, nil by mouth. Gastroenterology will scope tonight. Needs close monitoring, with immediate notification for rebleeding or a falling pressure; while stable, transfuse if Hb falls below 7; with major rebleeding or instability do not wait for the Hb and follow the major hemorrhage protocol.'],
    rules: {
      dx: { core: ['varix', 'pud'], confirm: { or: [{ done: 'hx:wife' }, { done: 'hx:meds' }] }, verify: { any: ['ord:cbc', 'pe:abd', 'pe:chest'] } },
      tx: [
        { l: ['血行動力學不穩:晶體液快速輸注', 'Hemodynamic instability: crystalloid bolus'], w: { done: 'fluids' }, src: 'R78', why: ['血壓 88/52、心搏 124:原文建議 15 分鐘內給 500 mL 晶體液', 'BP 88/52 and HR 124: the source recommends 500 mL of crystalloid in under 15 minutes'] },
        { l: ['疑似靜脈瘤出血:給 terlipressin', 'Suspected variceal bleeding: terlipressin given'], w: { done: 'terli' }, src: 'R78', why: ['肝硬化病人吐血,不用等內視鏡確認就給;有缺血性心臟病或周邊血管疾病要小心', 'Hematemesis in cirrhosis: give it without waiting for endoscopy; take care with ischemic heart or peripheral vascular disease'] },
        { l: ['疑似肝硬化/靜脈瘤出血:給靜脈抗生素', 'Suspected cirrhosis/variceal bleeding: IV antibiotics given'], w: { done: 'abx' }, src: 'R78', why: ['肝硬化合併出血時感染風險高,預防性抗生素是照護組合的項目', 'Infection risk is high when cirrhosis bleeds, and prophylactic antibiotics are a bundle item'] },
        { l: ['聯絡腸胃科安排內視鏡', 'Gastroenterology contacted for endoscopy'], w: { done: 'consult:gi' }, src: 'R78', why: ['原文:24 小時內內視鏡;持續血行動力學不穩的病人復甦後要更早做', 'The source: endoscopy within 24 hours, and sooner after resuscitation when hemodynamic instability persists'] }
      ],
      re: [
        { l: ['輸液後重測生命徵象', 'Vital signs rechecked after fluids'], w: { re: { what: ['vit'], after: ['fluids'] } }, src: 'R78', ev: 'part', evn: ['原文是「以經過驗證的早期警示分數做緊急觀察」,並建議持續不穩的病人轉介重症評估;沒有寫重測間隔,本關只要求輸液後至少重測一次', 'The source asks for "urgent observations using a validated early warning score" and for critical care review when instability persists; it gives no interval, and this stage asks only for one recheck after fluids'], why: ['血壓拉不起來就要找加護病房、更早做內視鏡', 'A pressure that will not come up means critical care and earlier endoscopy'] }
      ],
      resp: [{ w: UGFL, ok: ['improved', 'partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['icu', 'ward', 'proc'] }],
      crit: [
        { id: 'home', l: ['讓吐血又低血壓的肝硬化病人返家', 'A hypotensive cirrhotic patient with hematemesis sent home'], w: { dispo: 'home' }, fix: ['BSG 照護組合:只有 Glasgow-Blatchford 分數 ≤1 的病人才考慮門診處理;這位收縮壓 88、心搏 124、BUN 42、有黑便與肝病,分數遠高於 1', 'BSG bundle: only patients with a Glasgow-Blatchford score ≤1 are considered for outpatient management; with a systolic pressure of 88, HR 124, BUN 42, melena and liver disease his score is far above 1'], src: 'R78' }
      ]
    }
  };

  /* ───────────── 一床快診(急診常見病例):發燒、頭痛、意識混亂又抽搐 ─────────────
     men_bact:成人社區型急性細菌性腦膜炎。虛構病例,沒有病例報告當藍本。
     計分依德國 2023 年 S2k 指引英文節譯版(R79):抗生素盡早(到院 1 小時內)、給抗生素前先抽兩套血液培養、合併 dexamethasone 10 mg;
     嚴重意識障礙、新的局部神經學缺損或新發抽搐的病人,先做頭部 CT 再做腰椎穿刺,而且抽完血液培養就先給 dexamethasone 與抗生素,不等 CT 與腰椎穿刺。
     原文的經驗性抗生素是 ceftriaxone 加 ampicillin,頭孢子菌素抗藥性肺炎鏈球菌比例高的地區再加 vancomycin 或 rifampicin;台灣會加 vancomycin(急診醫師 2026-12-08 裁定);aciclovir(建議 18)與隔離措施本關不計分。
     遊戲設定(待急診醫師覆核):40 分鐘還沒給抗生素,再抽搐一次、GCS 掉到 9。 */
  Object.assign(OC.REFS, {
    R79: ['Klein M, Abdel-Hadi C, Bühler R, et al. German guidelines on community-acquired acute bacterial meningitis in adults. Neurol Res Pract 2023;5:44. doi:10.1186/s42466-023-00264-6 (PMC10470134)', '2023'],
    R80: ['Glauser T, Shinnar S, Gloss D, et al. Evidence-based guideline: treatment of convulsive status epilepticus in children and adults: report of the Guideline Committee of the American Epilepsy Society. Epilepsy Curr 2016;16(1):48–61. doi:10.5698/1535-7597-16.1.48 (PMC4749120)', '2016']
  });
  Object.assign(OC.ORD, {
    dexa: o(['Dexamethasone 10 mg 靜脈注射', 'Dexamethasone 10 mg IV'], 'tx', 3, 0, null, ['德國指引:dexamethasone 10 mg 靜脈注射、一天四次,第一劑在抗生素之前或同時給', 'German guideline: dexamethasone 10 mg IV four times a day, the first dose immediately before or with the antibiotic'], 'R79'),
    lp: o(['腰椎穿刺(腦脊髓液檢查)', 'Lumbar puncture (CSF analysis)'], 'bed', 15, 20, ['腦脊髓液清澈;白血球 2/µL、蛋白 30 mg/dL、葡萄糖 65 mg/dL', 'Clear CSF; white cells 2/µL, protein 30 mg/dL, glucose 65 mg/dL']),
    benzo2: o(['再給一次靜脈 benzodiazepine(第一劑之後還在抽)', 'Repeat IV benzodiazepine (still convulsing after the first dose)'], 'tx', 2, 0),
    asm_iv: o(['第二線抗癲癇藥靜脈輸注(levetiracetam、fosphenytoin 或 valproate)', 'Second-line IV antiseizure drug (levetiracetam, fosphenytoin or valproate)'], 'tx', 5, 0)
  });
  Object.assign(OC.DX, {
    meningitis: ['急性細菌性腦膜炎', 'Acute bacterial meningitis'],
    status_epi: ['癲癇重積狀態(抽搐持續超過 5 分鐘)', 'Convulsive status epilepticus (seizure lasting over 5 minutes)']
  });

  const MNLATE = { t: 40, notDone: ['abx'] };
  OC.cases.men_bact = {
    fam: 'ams', age: 58, sex: 'F', arrive: '119', cc: ['發燒、頭痛一天,今天講話顛三倒四,在家抽搐一次', 'A day of fever and headache, confused today, one seizure at home'],
    triage: { lv: 1, why: ['發燒 39.4°C、意識混亂、剛抽搐過', 'Fever of 39.4°C, confusion, a seizure just now'] },
    emt: ['119 交班:58 歲女性,昨天開始發燒、頭痛,今天早上講話答非所問。半小時前在家全身抽搐約兩分鐘,自己停了。現場體溫 39.4°C、血壓 104/62、心搏 118、呼吸 22/分、SpO₂ 95%,叫得醒但答非所問。血糖 132。',
      'EMS handover: 58-year-old woman with fever and headache since yesterday, giving muddled answers since this morning. Half an hour ago she had a generalized seizure at home lasting about two minutes that stopped by itself. On scene temperature 39.4°C, BP 104/62, HR 118, RR 22/min, SpO₂ 95%, rousable but confused. Glucose 132.'],
    course: [
      { v: { sbp: 104, dbp: 62, hr: 118, rr: 22, spo2: 95, t: 39.4, gcs: 12, pain: 6 } },
      { w: MNLATE, v: { sbp: 96, dbp: 56, hr: 128, rr: 26, spo2: 92, gcs: 9 } }
    ],
    events: [
      { id: 'seize2', w: MNLATE, alert: 1, say: ['(護理師)醫師!她又抽起來了,大概一分鐘才停,現在叫不太醒!到現在抗生素都還沒打。', '(Nurse) Doctor! She has had another seizure, about a minute long, and now she is hard to rouse! She still has not had any antibiotics.'] }
    ],
    hx: [
      h('husband', 'fam', ['(先生)這兩天怎麼了?', '(Husband) What has happened over the last two days?'], ['昨天下午開始發燒,一直說頭很痛、怕光,吐了兩次。今天早上叫她,她講話顛三倒四,連我是誰都講不清楚。剛剛突然全身僵硬、抖了大概兩分鐘。她以前沒有抽搐過。', 'She started a fever yesterday afternoon and kept saying her head hurt badly and the light bothered her; she vomited twice. This morning she was talking nonsense and could not even say who I was. Just now she went stiff and shook all over for about two minutes. She has never had a seizure before.'],
        { k: 1, imp: ['發燒、頭痛、意識改變,加上新發抽搐:先當細菌性腦膜炎處理', 'Fever, headache and altered consciousness with a new seizure: treat as bacterial meningitis first'] }),
      h('ear', 'fam', ['(先生)最近有沒有感冒、耳朵痛、鼻竇炎?', '(Husband) Any recent cold, earache or sinusitis?'], ['上禮拜右邊耳朵痛、流膿,去診所拿了藥,吃兩天就沒再吃。', 'Last week her right ear hurt and discharged pus. She got medicine from a clinic and stopped after two days.'],
        { k: 1, imp: ['中耳炎:可能是感染的來源(指引建議找出並處理鄰近感染灶)', 'Otitis media: a possible source (the guideline asks for a parameningeal focus to be sought and treated)'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['第二型糖尿病,口服藥控制。沒有免疫抑制劑、沒有抗凝血劑。沒有藥物過敏。沒有腦部手術或頭部外傷。', 'Type 2 diabetes on oral agents. No immunosuppressants and no anticoagulants. No drug allergies. No neurosurgery or head injury.'],
        { k: 1, imp: ['沒有抗凝血劑(腰椎穿刺前要確認);沒有抗生素過敏', 'No anticoagulants (to be checked before a lumbar puncture); no antibiotic allergy'] }),
      h('travel', 'fam', ['(先生)最近有沒有出國、接觸生病的人?', '(Husband) Any recent travel or sick contacts?'], ['都沒有,她這陣子都在家。', 'None. She has been at home all this time.'])
    ],
    pe: {
      gen: [{ f: ['發燒、躁動,叫得醒但答非所問', 'Febrile and restless, rousable but confused'], abn: 1 }],
      heent: [{ f: ['頸部僵硬;右耳道有膿性分泌物,耳膜紅腫;瞳孔等大、對光有反應', 'Neck stiffness; purulent discharge in the right ear canal with a red, bulging drum; pupils equal and reactive'], abn: 1, k: 1, imp: ['頸部僵硬加上化膿性中耳炎:腦膜炎的可能性很高', 'Neck stiffness with purulent otitis media: meningitis is very likely'] }],
      chest: [{ f: ['兩側呼吸音清楚', 'Clear breath sounds on both sides'] }],
      heart: [{ f: ['心搏過速、規則,沒有雜音', 'Tachycardic and regular, no murmur'], abn: 1 }],
      abd: [{ f: ['腹部柔軟,沒有壓痛', 'Soft abdomen, no tenderness'] }],
      back: [{ f: ['沒有敲痛', 'No percussion tenderness'] }],
      ext: [{ f: ['四肢溫暖,沒有水腫', 'Warm limbs, no edema'] }],
      neuro: [{ f: ['GCS E3V4M5;四肢都會動、力氣對稱;Kernig 徵象陽性', 'GCS E3V4M5; all four limbs move with symmetrical power; Kernig sign positive'], abn: 1, k: 1, imp: ['意識障礙加上剛抽搐過:指引建議腰椎穿刺前先做頭部 CT,但抗生素不能等', 'Impaired consciousness and a recent seizure: the guideline asks for a CT before lumbar puncture, but the antibiotics cannot wait'] }],
      skin: [{ f: ['沒有紫斑或出血點', 'No purpura or petechiae'] }]
    },
    res: {
      poc_glu: [{ r: ['血糖 138 mg/dL', 'Glucose 138 mg/dL'] }],
      cbc: [{ r: ['WBC 21,400(嗜中性球 90%)、Hb 13.1、血小板 168,000', 'WBC 21,400 (90% neutrophils), Hb 13.1, platelets 168,000'], abn: 1 }],
      chem: [{ r: ['Na 133、K 3.9、肌酸酐 1.0 mg/dL、CRP 22 mg/dL', 'Na 133, K 3.9, creatinine 1.0 mg/dL, CRP 22 mg/dL'], abn: 1 }],
      vbg: [{ r: ['pH 7.36、HCO₃ 20、乳酸 3.1', 'pH 7.36, HCO₃ 20, lactate 3.1'], abn: 1 }],
      coag: [{ r: ['INR 1.1', 'INR 1.1'] }],
      bcx: [{ r: ['已抽兩套,培養中', 'Two sets taken, cultures pending'] }],
      ua: [{ r: ['白血球 0–2/HPF,亞硝酸鹽陰性', 'White cells 0–2/HPF, nitrite negative'] }],
      cxr: [{ r: ['肺野清晰,沒有浸潤', 'Clear lung fields, no infiltrate'] }],
      ecg: [{ r: ['竇性心搏過速 118/分,沒有 ST 變化', 'Sinus tachycardia 118/min, no ST changes'], abn: 1 }],
      ct_head: [{ r: ['沒有出血、腫塊、水腦或腦水腫;右側乳突氣室混濁', 'No hemorrhage, mass, hydrocephalus or cerebral edema; opacified right mastoid air cells'], abn: 1, k: 1, imp: ['沒有顱內壓升高的影像徵象,可以做腰椎穿刺;乳突混濁是鄰近的感染灶', 'No imaging signs of raised intracranial pressure, so a lumbar puncture can go ahead; the mastoid opacity is a parameningeal focus'] }],
      lp: [{ r: ['腦脊髓液混濁;白血球 3,200/µL(多核球 92%)、蛋白 280 mg/dL、葡萄糖 18 mg/dL(血糖 138)、乳酸 9.6 mmol/L;革蘭氏染色:革蘭氏陽性雙球菌', 'Turbid CSF; white cells 3,200/µL (92% polymorphs), protein 280 mg/dL, glucose 18 mg/dL (blood glucose 138), lactate 9.6 mmol/L; Gram stain: Gram-positive diplococci'], abn: 1, k: 1, imp: ['化膿性腦脊髓液、革蘭氏陽性雙球菌:符合肺炎鏈球菌腦膜炎', 'Purulent CSF with Gram-positive diplococci: consistent with pneumococcal meningitis'] }]
    },
    consult: {
      neuro: [{ r: ['神經內科:聽起來是細菌性腦膜炎。她意識不好又抽搐過,腰椎穿刺前先照 CT;血液培養抽完,dexamethasone 和抗生素現在就打,不要等 CT 和腦脊髓液。還不能排除疱疹病毒腦炎之前,aciclovir 也一起加。', 'Neurology: this sounds like bacterial meningitis. With her conscious level and the seizure, get a CT before the lumbar puncture; once the blood cultures are drawn, give dexamethasone and antibiotics now and do not wait for the CT or the CSF. Add aciclovir as well until herpes encephalitis is excluded.'] }],
      icu: [{ r: ['加護病房:細菌性腦膜炎又有意識障礙,初期併發症多,收到我們這裡觀察。', 'ICU: bacterial meningitis with impaired consciousness has many early complications, so she comes to us for observation.'] }],
      med: [{ r: ['感染科:經驗性抗生素用 ceftriaxone 加 vancomycin,再加 ampicillin(她 58 歲,要涵蓋李斯特菌),合併 dexamethasone;耳朵那邊請耳鼻喉科看要不要引流。', 'Infectious diseases: give ceftriaxone plus vancomycin empirically, with ampicillin as well (at 58 she needs Listeria cover), and dexamethasone; ask ENT whether the ear needs drainage.'] }]
    },
    dxOpts: ['meningitis', 'sepsis', 'stroke', 'ich', 'seizure', 'alcohol', 'hypo'],
    esc: [
      { id: 'seize', ok: 1, t: ['再抽搐或意識變差 → 立刻通知醫師', 'Another seizure or a falling conscious level → notify the physician at once'] },
      { id: 'shock', ok: 1, t: ['收縮壓 <90 或皮膚出現紫斑 → 立刻通知醫師', 'Systolic pressure <90 or new purpura → notify the physician at once'] },
      { id: 'wait', ok: 0, t: ['等腦脊髓液報告出來再決定要不要打抗生素', 'Decide on antibiotics once the CSF results are back'] }
    ],
    nextOk: ['bcx', 'dexa', 'abx', 'ct_head', 'monitor', 'cbc'],
    sbar: ['58 歲女性,第二型糖尿病,上週右耳化膿性中耳炎。發燒、頭痛一天,今天意識混亂並在家抽搐一次。到院體溫 39.4°C、GCS 12、頸部僵硬。抽完兩套血液培養後已給 dexamethasone 10 mg 與經驗性抗生素;頭部 CT 沒有顱內壓升高的徵象,右側乳突混濁。需密切觀察意識與抽搐,追蹤腦脊髓液與培養結果,並請耳鼻喉科評估感染灶。',
      '58-year-old woman with type 2 diabetes and purulent right otitis media last week. A day of fever and headache, then confusion today and one seizure at home. On arrival temperature 39.4°C, GCS 12, neck stiffness. After two sets of blood cultures she was given dexamethasone 10 mg and empiric antibiotics; CT head shows no signs of raised intracranial pressure and an opacified right mastoid. Needs close observation of conscious level and seizures, follow-up of CSF and culture results, and ENT review of the focus.'],
    rules: {
      dx: { core: ['meningitis'], syn: ['sepsis'], must: ['meningitis'], confirm: { or: [{ done: 'pe:heent' }, { done: 'hx:husband' }] }, verify: { any: ['pe:heent', 'pe:neuro', 'ord:lp', 'ord:ct_head'] } },
      tx: [
        { l: ['到院 60 分鐘內給經驗性抗生素', 'Empiric antibiotics within 60 minutes of arrival'], w: { within: { abx: 60 } }, src: 'R79', why: ['延後給抗生素與預後不良有關;原文的經驗性組合是 ceftriaxone 加 ampicillin,抗藥性肺炎鏈球菌比例高的地區再加 vancomycin。台灣會加 vancomycin', 'Delayed antibiotics are associated with a worse outcome; the source regimen is ceftriaxone plus ampicillin, with vancomycin added where resistant pneumococci are common. In Taiwan vancomycin is added'] },
        { l: ['給抗生素之前先抽血液培養', 'Blood cultures drawn before the antibiotics'], w: { done: 'bcx', before: ['bcx', 'abx'] }, src: 'R79', why: ['原文:所有疑似病人在開始抗生素前至少抽兩套血液培養', 'The source: at least two sets of blood cultures from every suspected patient before antibiotics are started'] },
        { l: ['合併 dexamethasone', 'Dexamethasone given as well'], w: { done: 'dexa' }, src: 'R79', why: ['原文:dexamethasone 10 mg 在抗生素之前或同時給;已經先打抗生素的話,幾小時內補上仍可考慮', 'The source: dexamethasone 10 mg immediately before or with the antibiotic; if antibiotics went in first it may still be considered within a few hours'] },
        { l: ['意識障礙又新發抽搐:腰椎穿刺前先做頭部 CT', 'Impaired consciousness and a new seizure: CT head before any lumbar puncture'], w: { or: [{ notDone: ['lp'] }, { done: 'ct_head', before: ['ct_head', 'lp'] }] }, src: 'R79', ev: 'part', evn: ['原文是「嚴重意識障礙、新的局部神經學缺損或新發癲癇發作的病人,建議腰椎穿刺前先做頭部 CT,沒有禁忌就立刻做腰椎穿刺」;一班 90 分鐘不一定做得到腰椎穿刺,本關沒做腰椎穿刺也算通過', 'The source recommends CT before lumbar puncture in patients with severely impaired consciousness, new focal deficits or new seizures, followed at once by the puncture if nothing contraindicates it; a 90-minute shift may not reach the puncture, so this stage also passes when no puncture is done'], why: ['這三種情況可能有顱內壓升高,直接穿刺理論上有風險', 'These three settings may mean raised intracranial pressure, where a puncture is a theoretical risk'] }
      ],
      re: [
        { l: ['給藥後重新評估生命徵象', 'Vital signs reassessed after treatment'], w: { re: { what: ['vit'], after: ['abx'] } }, src: 'R79', ev: 'part', evn: ['原文談的是腰椎穿刺後要密切臨床監測,以及初期在加護病房治療;沒有寫急診的重測間隔,本關只要求給抗生素後至少重測一次', 'The source speaks of close clinical monitoring after lumbar puncture and of initial treatment in intensive care; it gives no emergency department interval, and this stage asks only for one recheck after the antibiotics'], why: ['細菌性腦膜炎初期常有顱內與全身併發症', 'Intracranial and systemic complications are frequent early in bacterial meningitis'] }
      ],
      resp: [{ w: MNLATE, ok: ['worse'] }, { ok: ['partial', 'na'] }],
      dispo: [{ ok: ['icu', 'ward'] }],
      crit: [
        { id: 'noabx', l: ['疑似細菌性腦膜炎,交班時還沒有給抗生素', 'Suspected bacterial meningitis handed over without antibiotics'], w: { notDone: ['abx'] }, clue: ['ct_head', 'lp'], fix: ['德國指引:抗生素盡早開始(到院 1 小時內),絕對避免拖過 3 小時;腰椎穿刺只要有延誤(例如要先做 CT),抽完血液培養就先給 dexamethasone 與抗生素', 'German guideline: start antibiotics as early as possible (within 1 hour of arrival) and strictly avoid a delay beyond 3 hours; whenever the lumbar puncture is delayed (for a CT, for example), give dexamethasone and antibiotics as soon as the blood cultures are drawn'], src: 'R79' },
        { id: 'home', l: ['讓疑似細菌性腦膜炎的病人返家', 'A patient with suspected bacterial meningitis sent home'], w: { dispo: 'home' }, ev: 'part', evn: ['原文沒有直接寫「不可返家」;原文是建議初期在加護病房治療', 'The source does not say "do not discharge" in so many words; it suggests initial treatment in intensive care'], fix: ['德國指引:因為顱內與全身併發症常見,建議細菌性腦膜炎病人初期在加護病房治療', 'German guideline: because intracranial and systemic complications are frequent, patients with bacterial meningitis should initially be treated in intensive care'], src: 'R79' }
      ]
    }
  };

  /* ───────────── 一床快診(急診常見病例):抽搐停不下來 ─────────────
     se_convulsive:已知癲癇、斷藥三天的成人癲癇重積狀態。虛構病例,沒有病例報告當藍本。
     計分依美國癲癇學會 2016 年指引(R80)的處置流程段落:抽搐滿 5 分鐘給 benzodiazepine(A 級);滿 20 分鐘還在抽進入第二線(fosphenytoin、valproate 或 levetiracetam,三者沒有證據分出優劣)。
     流程圖本身(含穩定期的處置項目與各藥劑量)今天沒有讀到文字,所以測血糖、給氧、劑量都不以這份指引計分。
     第一劑 benzodiazepine 之後還在抽:足量再打一次(原文:靜脈 lorazepam/diazepam 可足量重複一次,A 級)或接第二線藥,兩者都算對(急診醫師 2026-12-08 裁定)。
     遊戲設定(待急診醫師覆核):第一劑 benzodiazepine 5 分鐘後仍在抽;再打一次或第二線藥 8 分鐘後停止;15 分鐘沒給 benzodiazepine,SpO₂ 掉到 82%。 */
  const SELATE = { t: 15, notDone: ['benzo'] };
  const SESTILL = { since: { ids: ['benzo'], m: 5 }, not: { done: ['benzo'], since: { ids: ['benzo2', 'asm_iv'], m: 8 } } };
  const SESTOP = { done: ['benzo'], since: { ids: ['benzo2', 'asm_iv'], m: 8 } };
  OC.cases.se_convulsive = {
    fam: 'ams', age: 34, sex: 'M', arrive: '119', cc: ['全身抽搐停不下來', 'A generalized seizure that will not stop'],
    triage: { lv: 1, why: ['持續全身抽搐超過 10 分鐘', 'Continuous generalized seizure for over 10 minutes'] },
    emt: ['119 交班:34 歲男性,在家全身抽搐,家人報案。我們到的時候還在抽,到現在大約 12 分鐘沒有停過,中間沒有醒。現場血糖 112、SpO₂ 90%(面罩氧氣下)、心搏 136、血壓 158/94。沒有外傷。車上打不上靜脈管路,沒有給藥。太太說他有癲癇。',
      'EMS handover: 34-year-old man with a generalized seizure at home; the family called. He was still convulsing when we arrived and has not stopped for about 12 minutes, without waking in between. On scene glucose 112, SpO₂ 90% on a mask, HR 136, BP 158/94. No injury. We could not get a line in the ambulance and gave no drugs. His wife says he has epilepsy.'],
    course: [
      { v: { sbp: 158, dbp: 94, hr: 136, rr: 28, spo2: 90, t: 37.8, gcs: 3, pain: 0 } },
      { w: SELATE, v: { sbp: 166, dbp: 98, hr: 148, spo2: 82 } },
      { w: SESTOP, v: { sbp: 128, dbp: 76, hr: 104, rr: 18, spo2: 97, gcs: 8 } }
    ],
    events: [
      { id: 'hypox', w: SELATE, alert: 1, say: ['(護理師)醫師!他還在抽,嘴唇發紫,SpO₂ 掉到 82%!到現在什麼藥都還沒給。', '(Nurse) Doctor! He is still convulsing, his lips are blue and the SpO₂ is down to 82%! He still has not been given anything.'] },
      { id: 'still', w: SESTILL, alert: 1, say: ['(護理師)Benzodiazepine 打完五分鐘了,他還在抽,沒有停。要再打一次,還是接第二線藥?', '(Nurse) It is five minutes since the benzodiazepine and he is still convulsing. It has not stopped. Do you want a repeat dose or a second-line drug?'] },
      { id: 'stop', w: SESTOP, say: ['(護理師)藥打完之後,抽搐停了。現在呼吸平順、SpO₂ 97%,人還沒醒,痛刺激會縮手。', '(Nurse) After that dose the seizure has stopped. He is breathing evenly with an SpO₂ of 97%; not awake yet, but he withdraws to pain.'] }
    ],
    hx: [
      h('wife', 'fam', ['(太太)他的癲癇平常怎麼樣?最近藥有沒有吃?', '(Wife) How is his epilepsy usually? Has he been taking his medicine?'], ['他十幾歲就有癲癇,吃 levetiracetam,平常一年發作不到一次,每次一兩分鐘就停。這禮拜藥吃完了還沒回診,已經三天沒吃。這次抽了十幾分鐘都沒停,從來沒有這樣過。', 'He has had epilepsy since his teens and takes levetiracetam; usually less than one seizure a year, each over in a minute or two. He ran out this week and has not been back to clinic, so he has missed three days. This time it has gone on for more than ten minutes without stopping, which has never happened before.'],
        { k: 1, imp: ['已知癲癇、斷藥三天、抽搐超過 5 分鐘沒停:癲癇重積狀態', 'Known epilepsy, three days without medication and a seizure of over 5 minutes that has not stopped: status epilepticus'] }),
      h('trig', 'fam', ['(太太)最近有沒有發燒、撞到頭、喝酒或吃別的藥?', '(Wife) Any recent fever, head injury, alcohol or other drugs?'], ['都沒有。沒發燒、沒撞到頭,他不喝酒,也沒吃別的藥。這兩天加班睡得很少。', 'None. No fever, no head injury, he does not drink and takes nothing else. He has slept very little over the last two days because of overtime.'],
        { k: 1, imp: ['沒有發燒、外傷、酒精或其他藥物:最可能的誘因是斷藥與睡眠不足', 'No fever, injury, alcohol or other drugs: missed medication and sleep loss are the likely triggers'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['癲癇(全身性強直陣攣發作),levetiracetam 1,000 mg 一天兩次。沒有其他慢性病。沒有藥物過敏。', 'Epilepsy (generalized tonic-clonic seizures) on levetiracetam 1,000 mg twice daily. No other chronic illness. No drug allergies.'])
    ],
    pe: {
      gen: [{ f: ['全身強直陣攣抽搐中,口吐白沫,叫不醒', 'Generalized tonic-clonic convulsion in progress, frothing at the mouth, unrousable'], abn: 1, k: 1, imp: ['抽搐還在進行:現在就要給藥,不是等它自己停', 'The seizure is ongoing: it needs a drug now, not waiting for it to stop'] }],
      heent: [{ f: ['牙關緊閉,舌頭側緣咬傷;瞳孔等大;沒有頭部外傷', 'Clenched jaw with a bitten lateral tongue; equal pupils; no head injury'], abn: 1 }],
      chest: [{ f: ['呼吸不規則、有鼾聲;兩側都有呼吸音', 'Irregular, snoring respiration; breath sounds on both sides'], abn: 1 }],
      heart: [{ f: ['心搏過速、規則', 'Tachycardic and regular'], abn: 1 }],
      abd: [{ f: ['腹部柔軟', 'Soft abdomen'] }],
      back: [{ f: ['沒有外傷', 'No injury'] }],
      ext: [{ f: ['四肢節律性抽動,兩側對稱;已尿失禁', 'Rhythmic jerking of all four limbs, symmetrical; incontinent of urine'], abn: 1 }],
      neuro: [{ f: ['GCS E1V1M1(抽搐中);頸部不僵硬', 'GCS E1V1M1 (during the seizure); no neck stiffness'], abn: 1 }],
      skin: [{ f: ['皮膚潮濕、嘴唇微紫;沒有紅疹', 'Sweaty skin and dusky lips; no rash'], abn: 1 }]
    },
    res: {
      poc_glu: [{ r: ['血糖 118 mg/dL', 'Glucose 118 mg/dL'], k: 1, imp: ['血糖正常:不是低血糖引起的抽搐', 'Normal glucose: not a hypoglycemic seizure'] }],
      vbg: [{ r: ['pH 7.18、pCO₂ 52、HCO₃ 19、乳酸 9.2', 'pH 7.18, pCO₂ 52, HCO₃ 19, lactate 9.2'], abn: 1, k: 1, imp: ['抽搐造成的乳酸與呼吸性酸中毒:抽搐停了會自己改善', 'Lactic and respiratory acidosis from the convulsion: it improves once the seizure stops'] }],
      chem: [{ r: ['Na 139、K 4.2、Ca 9.1、Mg 2.0、肌酸酐 1.0 mg/dL', 'Na 139, K 4.2, Ca 9.1, Mg 2.0, creatinine 1.0 mg/dL'] }],
      cbc: [{ r: ['WBC 13,200、Hb 15.0、血小板 242,000', 'WBC 13,200, Hb 15.0, platelets 242,000'], abn: 1 }],
      ck: [{ r: ['CK 680 U/L', 'CK 680 U/L'], abn: 1 }],
      tox: [{ r: ['尿液藥物篩檢陰性', 'Urine drug screen negative'] }],
      ecg: [{ r: ['竇性心搏過速,肌肉干擾多;QRS 與 QTc 正常', 'Sinus tachycardia with heavy muscle artifact; normal QRS and QTc'], abn: 1 }],
      cxr: [{ r: ['肺野清晰', 'Clear lung fields'] }],
      ct_head: [{ r: ['沒有顱內出血或腫塊', 'No intracranial hemorrhage or mass'] }]
    },
    consult: {
      neuro: [{ r: ['神經內科:抽超過 5 分鐘就是重積狀態。Benzodiazepine 足量先打;還在抽可以足量再打一次,或直接接第二線,levetiracetam、fosphenytoin、valproate 都可以,不要只是一直等。再不停就要插管、上麻醉藥,收加護病房做腦波。', 'Neurology: more than 5 minutes is status. Give a full dose of benzodiazepine first; if he is still convulsing, either repeat the full dose once or go straight to a second-line drug, and levetiracetam, fosphenytoin or valproate will all do. Do not just wait. If that fails he needs intubation, anesthetic doses and intensive care with EEG.'] }],
      icu: [{ r: ['加護病房:重積狀態停了也要觀察,還沒醒之前收我們這裡;第二線藥也壓不下來就先插管再上來。', 'ICU: even when status has stopped he needs watching, so he comes to us until he wakes; if the second-line drug fails, intubate first and then send him up.'] }]
    },
    dxOpts: ['status_epi', 'seizure', 'hypo', 'ich', 'meningitis', 'alcohol', 'sympath'],
    esc: [
      { id: 'again', ok: 1, t: ['再抽搐,或 30 分鐘後意識還沒有進步 → 立刻通知醫師', 'Another seizure, or no improvement in conscious level after 30 minutes → notify the physician at once'] },
      { id: 'resp', ok: 1, t: ['呼吸變淺、SpO₂ <92% → 立刻通知醫師(benzodiazepine 之後要注意呼吸)', 'Shallow breathing or SpO₂ <92% → notify the physician at once (watch respiration after a benzodiazepine)'] },
      { id: 'bite', ok: 0, t: ['再抽的話先塞壓舌板、把人壓住,等它自己停', 'If he seizes again, put in a tongue depressor, hold him down and wait for it to stop'] }
    ],
    nextOk: ['benzo', 'benzo2', 'asm_iv', 'poc_glu', 'o2', 'monitor'],
    sbar: ['34 歲男性,已知癲癇,levetiracetam 斷藥三天。在家全身抽搐,到院時已持續約 12 分鐘。血糖 118。給靜脈 benzodiazepine 後仍在抽,再給一劑(或接第二線抗癲癇藥)後停止,全程約 30 分鐘。目前 GCS 8、SpO₂ 97%、呼吸平順。需觀察意識恢復與呼吸,再抽搐立刻通知;恢復原本的抗癲癇藥。',
      '34-year-old man with known epilepsy who has missed levetiracetam for three days. Generalized seizure at home, ongoing for about 12 minutes on arrival. Glucose 118. Still convulsing after an IV benzodiazepine; stopped after a repeat dose (or a second-line antiseizure drug), about 30 minutes in all. Now GCS 8, SpO₂ 97%, breathing evenly. Needs observation of recovery and respiration, with immediate notification for any further seizure; restart his usual antiseizure medication.'],
    rules: {
      dx: { core: ['status_epi'], must: ['status_epi'], confirm: { or: [{ done: 'hx:wife' }, { done: 'pe:gen' }] }, verify: { any: ['pe:gen', 'ord:poc_glu', 'ord:benzo'] } },
      tx: [
        { l: ['抽搐超過 5 分鐘:給 benzodiazepine', 'Seizure beyond 5 minutes: benzodiazepine given'], w: { any: ['benzo', 'benzo2'] }, src: 'R80', why: ['原文:肌肉注射 midazolam、靜脈 lorazepam 或靜脈 diazepam 是首選的第一線治療(A 級),要一次給足量', 'The source: IM midazolam, IV lorazepam or IV diazepam is the initial therapy of choice (level A), given as one adequate full dose'] },
        { l: ['第一劑之後還在抽:再打一次 benzodiazepine 或接第二線抗癲癇藥', 'Still convulsing after the first dose: repeat benzodiazepine or a second-line antiseizure drug given'], w: { done: 'benzo', or: [{ done: 'benzo2', before: ['benzo', 'benzo2'] }, { done: 'asm_iv', before: ['benzo', 'asm_iv'] }] }, src: 'R80', ev: 'part', evn: ['原文是靜脈 lorazepam/diazepam 可足量重複一次(A 級),抽搐滿 20 分鐘進入第二線(fosphenytoin、valproate 或 levetiracetam);本關兩條路都算對,沒有要求先重複再接第二線,也沒有檢查是否滿 20 分鐘', 'The source allows IV lorazepam or diazepam to be repeated once at full dose (level A) and moves to second therapy (fosphenytoin, valproate or levetiracetam) when the seizure reaches 20 minutes; this stage accepts either route, without requiring the repeat dose first or checking the 20-minute mark'], why: ['到院時已抽 12 分鐘;第一劑沒有效就要馬上有下一步,三種第二線藥沒有證據分出優劣', 'He had been convulsing for 12 minutes on arrival; a first dose that fails needs an immediate next step, and no evidence favors one of the three second-line options'] }
      ],
      re: [
        { l: ['再次給藥後重新評估生命徵象', 'Vital signs reassessed after the next dose'], w: { re: { what: ['vit'], after: ['benzo2', 'asm_iv'] } }, src: 'R80', ev: 'part', evn: ['原文是「第二線治療應在 40 分鐘前看出有沒有反應」;沒有寫重測生命徵象的間隔,本關只要求再次給藥後至少重測一次', 'The source says the response to second therapy should be apparent by the 40-minute mark; it gives no interval for vital signs, and this stage asks only for one recheck after the drug'], why: ['沒停就要進第三線(麻醉劑量的藥物加上腦波監測)', 'If it has not stopped, third therapy follows (anesthetic doses with EEG monitoring)'] }
      ],
      resp: [{ w: SESTOP, ok: ['improved', 'partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['icu', 'ward'] }],
      crit: [
        { id: 'nobzd', l: ['抽搐超過 5 分鐘,始終沒有給 benzodiazepine', 'A seizure of over 5 minutes never treated with a benzodiazepine'], w: { notDone: ['benzo', 'benzo2'] }, clue: ['poc_glu', 'ct_head'], fix: ['AES 2016 指引:抽搐滿 5 分鐘就開始第一線治療,benzodiazepine 是首選(A 級);不要先等檢查或等它自己停', 'AES 2016 guideline: initial therapy begins when the seizure reaches 5 minutes, and a benzodiazepine is the drug of choice (level A); do not wait for tests or for it to stop by itself'], src: 'R80' }
      ]
    }
  };

  /* ───────────── 一床快診(急診常見病例):老菸槍喘了三天,戴上氧氣後越來越想睡 ─────────────
     copd_co2:慢性阻塞性肺病急性惡化合併高碳酸血症。虛構病例,沒有病例報告當藍本。
     計分依 GOLD 2023 報告的執行摘要(R81)「Management of ECOPD」一節:氧氣滴定到 SpO₂ 88–92%;短效支氣管擴張劑;全身性類固醇;
     痰量增加且變膿給抗生素;評估是否需要非侵襲性通氣(NIV 是首選的初始通氣方式);有急性呼吸衰竭、嗜睡就要住院。
     NIV 的血液氣體門檻在原文的圖表裡,今天沒有讀到,所以 NIV 那條標為部分相符。遊戲只有靜脈血液氣體,原文寫的是動脈。
     遊戲設定(待急診醫師覆核):15 分鐘沒有改成控制性氧氣,GCS 掉到 10、呼吸 12/分;控制性氧氣加 NIV 15 分鐘後 pH 7.33、pCO₂ 62。 */
  Object.assign(OC.REFS, {
    R81: ['Agustí A, Celli BR, Criner GJ, et al. Global Initiative for Chronic Obstructive Lung Disease 2023 Report: GOLD Executive Summary. Eur Respir J 2023;61(4):2300239. doi:10.1183/13993003.00239-2023 (PMC10066569)', '2023'],
    R82: ['Liu SY, Song JC, Mao HD, et al. Expert consensus on the diagnosis and treatment of heat stroke in China. Mil Med Res 2020;7(1):1. doi:10.1186/s40779-019-0229-2 (PMC6956553)', '2020']
  });
  Object.assign(OC.ORD, {
    o2_ctrl: o(['控制性氧氣(Venturi 面罩,目標 SpO₂ 88–92%)', 'Controlled oxygen (Venturi mask, target SpO₂ 88–92%)'], 'tx', 1, 0),
    niv: o(['非侵襲性正壓通氣(BiPAP)', 'Noninvasive ventilation (BiPAP)'], 'tx', 5, 0),
    cool_evap: o(['快速體外降溫:全身噴水加風扇(蒸散降溫)', 'Rapid external cooling: water spray with fanning (evaporative cooling)'], 'tx', 3, 0)
  });
  Object.assign(OC.DX, { copd: ['慢性阻塞性肺病急性惡化(合併高碳酸血症)', 'COPD exacerbation (with hypercapnia)'] });

  const CPSAFE = ['o2_ctrl', 'niv', 'intubate'];   // 改控制性氧氣,或上 BiPAP/呼吸器後在機器上調氧濃度
  const CPLATE = { t: 15, notDone: CPSAFE };
  const CPO2 = { since: { ids: ['o2_ctrl'], m: 5 } };
  const CPNIV = { since: { ids: ['niv'], m: 15 } };
  OC.cases.copd_co2 = {
    fam: 'misc', age: 72, sex: 'M', arrive: '119', cc: ['喘了三天,今天更喘、一直想睡', 'Breathless for three days, worse today and very drowsy'],
    triage: { lv: 1, why: ['呼吸 28/分、嗜睡;119 面罩氧氣 15 L/分下 SpO₂ 100%', 'RR 28/min and drowsy; SpO₂ 100% on 15 L/min by mask from EMS'] },
    emt: ['119 交班:72 歲男性,有慢性阻塞性肺病,喘了三天、痰變多變黃。現場 SpO₂ 82%,我們給非再吸入面罩 15 L/分,現在 SpO₂ 100%。血壓 148/86、心搏 112、呼吸 28/分。上車時還會講話,這十分鐘越來越想睡,要叫才睜眼。',
      'EMS handover: 72-year-old man with COPD, breathless for three days with more and yellower sputum. SpO₂ was 82% on scene, so we put him on a non-rebreather at 15 L/min and it is now 100%. BP 148/86, HR 112, RR 28/min. He was talking when we loaded him, but over the last ten minutes he has become drowsier and only opens his eyes when called.'],
    course: [
      { v: { sbp: 148, dbp: 86, hr: 112, rr: 28, spo2: 100, t: 37.6, gcs: 13, pain: 0 } },
      { w: CPLATE, v: { rr: 12, spo2: 100, gcs: 10, hr: 104 } },
      { w: CPO2, v: { rr: 26, spo2: 90, gcs: 13 } },
      { w: CPNIV, v: { sbp: 136, dbp: 80, hr: 98, rr: 20, spo2: 91, gcs: 15 } }
    ],
    events: [
      { id: 'narc', w: CPLATE, alert: 1, say: ['(護理師)醫師!他叫不太醒了,呼吸變得很慢、一分鐘才 12 下,可是 SpO₂ 還是 100%。面罩氧氣一直是 15 L 沒有動過。', '(Nurse) Doctor! He is hard to rouse now and his breathing has slowed right down to 12 a minute, yet the SpO₂ is still 100%. The mask has been on 15 L all along.'] },
      { id: 'niv', w: CPNIV, say: ['(護理師)BiPAP 戴了十五分鐘,他醒多了、會回話,呼吸 20/分,SpO₂ 91%。', '(Nurse) Fifteen minutes on BiPAP and he is much more awake and answering, RR 20/min, SpO₂ 91%.'] }
    ],
    hx: [
      h('pt', 'pt', ['現在哪裡不舒服?', 'What is bothering you now?'], ['(要叫才睜眼,講話斷斷續續)喘……很累……想睡……', '(Opens his eyes only when called, in broken phrases) Breathless… so tired… sleepy…'],
        { k: 1, imp: ['戴上高流量氧氣後越來越嗜睡:要想到二氧化碳滯留', 'Increasing drowsiness after high-flow oxygen: think of carbon dioxide retention'] }),
      h('dau', 'fam', ['(女兒)他平常的肺怎麼樣?這幾天呢?', '(Daughter) How are his lungs usually? And over the last few days?'], ['抽菸四十幾年,醫師說是肺氣腫,平常用兩種吸入劑,走一層樓就喘。三天前感冒之後更喘,痰變多、變成黃綠色。去年也是這樣住院,那次有戴呼吸器面罩。家裡沒有用氧氣。', 'He smoked for over forty years and the doctors call it emphysema. He uses two inhalers and gets breathless on one flight of stairs. Since a cold three days ago he has been worse, with more sputum that has turned yellow-green. He was admitted like this last year and needed a mask ventilator then. He has no oxygen at home.'],
        { k: 1, imp: ['已知慢性阻塞性肺病,喘、痰量增加且變膿:急性惡化;去年用過 NIV', 'Known COPD with breathlessness and more, purulent sputum: an exacerbation; he needed NIV last year'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['慢性阻塞性肺病(FEV₁ 預測值 38%),使用長效支氣管擴張劑吸入。去年因急性惡化住院,當時 pCO₂ 68,用過 BiPAP。高血壓。心臟超音波左心室收縮功能正常。沒有藥物過敏。', 'COPD (FEV₁ 38% predicted) on long-acting inhaled bronchodilators. Admitted last year for an exacerbation with a pCO₂ of 68, treated with BiPAP. Hypertension. Normal left ventricular systolic function on echocardiography. No drug allergies.'],
        { k: 1, imp: ['去年就有高碳酸血症:這次給氧要滴定,不能一路 15 L', 'Hypercapnia last year: oxygen must be titrated this time, not left at 15 L'] }),
      h('sx', 'fam', ['(女兒)有沒有胸痛、發燒、腳腫?', '(Daughter) Any chest pain, fever or leg swelling?'], ['沒有說胸痛。昨天量有一點燒,37 度多。腳沒有腫。', 'He has not mentioned chest pain. A slight temperature yesterday, a little over 37. No leg swelling.'])
    ],
    pe: {
      gen: [{ f: ['嗜睡,叫了會睜眼;噘嘴吐氣、使用呼吸輔助肌', 'Drowsy, opens eyes to voice; pursed-lip breathing with accessory muscle use'], abn: 1 }],
      heent: [{ f: ['嘴唇沒有發紺(高流量氧氣下);頸靜脈沒有怒張', 'No cyanosis of the lips (on high-flow oxygen); no jugular venous distension'] }],
      chest: [{ f: ['桶狀胸;兩側呼吸音減弱,呼氣延長,瀰漫性喘鳴', 'Barrel chest; reduced breath sounds on both sides, prolonged expiration and diffuse wheeze'], abn: 1, k: 1, imp: ['呼氣延長加喘鳴:氣道阻塞', 'Prolonged expiration with wheeze: airflow obstruction'] }],
      heart: [{ f: ['心搏過速、規則,沒有奔馬律', 'Tachycardic and regular, no gallop'], abn: 1 }],
      abd: [{ f: ['腹部柔軟', 'Soft abdomen'] }],
      back: [{ f: ['兩側肺底沒有囉音', 'No crackles at either base'] }],
      ext: [{ f: ['四肢溫暖;沒有下肢水腫或單側腫脹', 'Warm limbs; no leg edema or unilateral swelling'] }],
      neuro: [{ f: ['GCS E3V4M6;雙手平舉有撲翼樣震顫', 'GCS E3V4M6; flapping tremor with the arms outstretched'], abn: 1, k: 1, imp: ['嗜睡加撲翼樣震顫:符合二氧化碳滯留', 'Drowsiness with a flapping tremor: consistent with carbon dioxide retention'] }],
      skin: [{ f: ['皮膚溫熱、潮紅', 'Warm, flushed skin'], abn: 1 }]
    },
    res: {
      vbg: [{ r: ['pH 7.25、pCO₂ 82、HCO₃ 35、乳酸 1.4', 'pH 7.25, pCO₂ 82, HCO₃ 35, lactate 1.4'], abn: 1, k: 1, imp: ['急性加上慢性的呼吸性酸中毒:要調降氧氣並評估 NIV', 'Acute-on-chronic respiratory acidosis: turn the oxygen down and assess for NIV'] },
        { w: CPNIV, r: ['pH 7.33、pCO₂ 62、HCO₃ 33、乳酸 1.1', 'pH 7.33, pCO₂ 62, HCO₃ 33, lactate 1.1'], abn: 1, k: 1, imp: ['NIV 之後酸中毒改善', 'The acidosis is improving on NIV'] }],
      cxr: [{ r: ['肺過度充氣、橫膈變平;沒有浸潤、氣胸或肺水腫', 'Hyperinflated lungs with flat diaphragms; no infiltrate, pneumothorax or pulmonary edema'], abn: 1, k: 1, imp: ['沒有肺炎、氣胸或肺水腫', 'No pneumonia, pneumothorax or pulmonary edema'] }],
      ecg: [{ r: ['竇性心搏過速 112/分,P 波高尖;沒有 ST 變化', 'Sinus tachycardia 112/min with peaked P waves; no ST changes'], abn: 1 }],
      cbc: [{ r: ['WBC 13,800、Hb 16.2、血小板 228,000', 'WBC 13,800, Hb 16.2, platelets 228,000'], abn: 1 }],
      chem: [{ r: ['Na 138、K 4.4、肌酸酐 1.1 mg/dL、CRP 6.8 mg/dL', 'Na 138, K 4.4, creatinine 1.1 mg/dL, CRP 6.8 mg/dL'], abn: 1 }],
      trop: [{ r: ['高敏感度 troponin 正常範圍', 'High-sensitivity troponin within the normal range'] }],
      poc_glu: [{ r: ['血糖 142 mg/dL', 'Glucose 142 mg/dL'] }]
    },
    consult: {
      icu: [{ r: ['加護病房:pH 7.25、pCO₂ 82 又嗜睡,先把氧氣調到 SpO₂ 88–92%,BiPAP 現在就戴;戴上一小時沒有改善或意識更差就插管。床位我們準備。', 'ICU: with a pH of 7.25, a pCO₂ of 82 and drowsiness, bring the oxygen down to an SpO₂ of 88–92% and start BiPAP now; if he is no better in an hour or his conscious level falls, intubate. We will get a bed ready.'] }],
      med: [{ r: ['胸腔內科:急性惡化合併高碳酸血症。支氣管擴張劑、類固醇都給,痰變膿所以抗生素也要;氧氣用 Venturi 面罩滴定,不要再用 15 L。', 'Chest medicine: an exacerbation with hypercapnia. Give bronchodilators and steroid, and antibiotics too because the sputum is purulent; titrate oxygen with a Venturi mask and stop the 15 L.'] }]
    },
    dxOpts: ['copd', 'asthma', 'chf', 'pneumonia', 'pe', 'ptx', 'opioid'],
    esc: [
      { id: 'drowsy', ok: 1, t: ['更嗜睡、呼吸變慢,或 SpO₂ <88% → 立刻通知醫師', 'More drowsy, slower breathing, or SpO₂ <88% → notify the physician at once'] },
      { id: 'gas', ok: 1, t: ['NIV 一小時後重驗血液氣體;pH 沒有改善 → 通知醫師(可能要插管)', 'Repeat the blood gas after an hour of NIV; no improvement in pH → notify the physician (intubation may be needed)'] },
      { id: 'more', ok: 0, t: ['SpO₂ 掉到 90% 就把氧氣開回 15 L', 'If the SpO₂ falls to 90%, turn the oxygen back up to 15 L'] }
    ],
    nextOk: ['o2_ctrl', 'vbg', 'neb', 'monitor', 'cxr'],
    sbar: ['72 歲男性,慢性阻塞性肺病(FEV₁ 38%),去年因高碳酸血症用過 BiPAP。喘三天、痰變膿。119 給 15 L 面罩氧氣後 SpO₂ 100% 但越來越嗜睡;血液氣體 pH 7.25、pCO₂ 82。已改 Venturi 面罩(目標 SpO₂ 88–92%),給支氣管擴張劑、全身性類固醇與抗生素,並開始 BiPAP;15 分鐘後 pH 7.33、pCO₂ 62,意識恢復。需監測意識與血液氣體,NIV 無效要插管。',
      '72-year-old man with COPD (FEV₁ 38%) who needed BiPAP for hypercapnia last year. Three days of breathlessness with purulent sputum. After 15 L of mask oxygen from EMS his SpO₂ was 100% but he grew drowsier; blood gas pH 7.25, pCO₂ 82. Changed to a Venturi mask (target SpO₂ 88–92%), given bronchodilators, systemic steroid and antibiotics, and started on BiPAP; after 15 minutes pH 7.33, pCO₂ 62 and alert again. Needs monitoring of conscious level and blood gases, with intubation if NIV fails.'],
    rules: {
      dx: { core: ['copd'], must: ['copd'], confirm: { or: [{ done: 'hx:dau' }, { done: 'hx:chart' }] }, verify: { any: ['ord:vbg', 'pe:chest', 'ord:cxr'] } },
      tx: [
        { l: ['氧氣滴定到 SpO₂ 88–92%', 'Oxygen titrated to an SpO₂ of 88–92%'], w: { any: CPSAFE }, src: 'R81', ev: 'part', evn: ['原文寫的是把氧氣滴定到 88–92%;直接上 BiPAP 或插管也算通過,是本關的設定', 'The source says to titrate oxygen to 88–92%; accepting BiPAP or intubation started straight away is a rule of this stage'], why: ['原文:低血氧時補充氧氣要滴定到目標飽和度 88–92%;Venturi 面罩比鼻導管更能準確控制吸入氧濃度。上 BiPAP 或插管後,氧濃度改在機器上調,目標一樣', 'The source: supplemental oxygen for hypoxemia is titrated to a target saturation of 88–92%, and a Venturi mask controls the inspired concentration more accurately than nasal prongs. On BiPAP or a ventilator the oxygen is set on the machine, with the same target'] },
        { l: ['驗血液氣體,評估是否需要通氣支持', 'Blood gas checked to assess the need for ventilatory support'], w: { done: 'vbg' }, src: 'R81', ev: 'part', evn: ['原文寫的是動脈血液氣體;遊戲裡只有靜脈血液氣體這個醫囑', 'The source specifies arterial blood gases; the game only has a venous gas order'], why: ['SpO₂ 100% 看不出二氧化碳滯留,要靠血液氣體', 'An SpO₂ of 100% says nothing about carbon dioxide retention; the gas does'] },
        { l: ['短效支氣管擴張劑吸入', 'Inhaled short-acting bronchodilator'], w: { done: 'neb' }, src: 'R81', why: ['原文:短效 β2 致效劑(可合併短效抗膽鹼藥)是急性惡化的起始支氣管擴張劑;用噴霧器時以空氣驅動較好,避免 pCO₂ 上升', 'The source: a short-acting β2-agonist, with or without a short-acting anticholinergic, is the initial bronchodilator; air-driven nebulization is preferable to avoid a rising pCO₂'] },
        { l: ['全身性類固醇', 'Systemic glucocorticoid'], w: { done: 'steroid' }, src: 'R81', why: ['原文:建議相當於 prednisone 40 mg/天、共 5 天;口服與靜脈效果相同', 'The source: 40 mg prednisone-equivalent a day for 5 days is recommended, and oral is as effective as intravenous'] },
        { l: ['痰量增加且變膿:給抗生素', 'More, purulent sputum: antibiotics given'], w: { done: 'abx' }, src: 'R81', why: ['原文:痰量增加且變膿的病人,以及多數需要機械通氣(含非侵襲性)的病人,應給抗生素', 'The source: antibiotics for patients with increased sputum volume and purulence, and for most of those needing mechanical ventilation, invasive or noninvasive'] },
        { l: ['呼吸性酸中毒又嗜睡:開始非侵襲性通氣', 'Respiratory acidosis with drowsiness: noninvasive ventilation started'], w: { any: ['niv', 'intubate'] }, src: 'R81', ev: 'part', evn: ['原文正文只寫「評估呼吸功增加或氣體交換障礙是否需要 NIV」與「NIV 是首選的初始通氣方式」;NIV 的血液氣體門檻在圖表裡,2026-12-08 沒有讀到。本關直接插管也算通過', 'The text read says only that patients are "assessed to determine if the increased work of breathing or impaired gas exchange require noninvasive ventilation" and that NIV is the preferred initial mode; the blood gas thresholds for NIV are in a table that was not read on 2026-12-08. Intubating straight away also passes here'], why: ['NIV 可改善氣體交換、降低插管率與死亡率', 'NIV improves gas exchange and lowers intubation rates and mortality'] }
      ],
      re: [
        { l: ['開始通氣支持後重驗血液氣體或重測生命徵象', 'Blood gas or vital signs rechecked after ventilatory support'], w: { re: { what: ['vbg', 'vit'], after: ['niv', 'intubate'] } }, src: 'R81', ev: 'part', evn: ['原文是「嚴重急性惡化要經常或依臨床需要檢查血液氣體,監測二氧化碳滯留與酸中毒惡化」,沒有寫間隔;本關只要求開始之後至少重測一次', 'The source says blood gases should be checked frequently or as clinically indicated in severe exacerbations to monitor for carbon dioxide retention and worsening acidosis, without an interval; this stage asks only for one recheck after starting'], why: ['NIV 失敗的病人要改侵襲性通氣', 'Patients who fail NIV need invasive ventilation'] }
      ],
      resp: [{ w: CPNIV, ok: ['improved', 'partial'] }, { w: CPLATE, ok: ['worse'] }, { ok: ['partial', 'worse', 'na'] }],
      dispo: [{ ok: ['icu', 'ward'] }],
      crit: [
        { id: 'hio2', l: ['已知高碳酸血症,交班時仍沒有把氧氣改成滴定(目標 88–92%)', 'Known hypercapnia handed over without titrating the oxygen (target 88–92%)'], w: { notDone: CPSAFE }, clue: ['vbg'], ev: 'part', evn: ['原文寫的是「氧氣應滴定到 88–92%」以及監測二氧化碳滯留;沒有用「高流量氧氣是錯誤」這樣的字句', 'The source says oxygen "should be titrated to a target saturation of 88–92%" and asks for monitoring of carbon dioxide retention; it does not call high-flow oxygen an error in so many words'], fix: ['GOLD 2023:低血氧時的氧氣要滴定到目標飽和度 88–92%,嚴重惡化要追蹤血液氣體看二氧化碳滯留與酸中毒;他 pCO₂ 82、越來越嗜睡,不能繼續 15 L', 'GOLD 2023: oxygen for hypoxemia is titrated to a target saturation of 88–92%, with blood gases followed for carbon dioxide retention and acidosis in severe exacerbations; with a pCO₂ of 82 and increasing drowsiness he cannot stay on 15 L'], src: 'R81' },
        { id: 'home', l: ['讓急性呼吸衰竭又嗜睡的病人返家', 'A drowsy patient in acute respiratory failure sent home'], w: { dispo: 'home' }, fix: ['GOLD 2023 的住院適應症包括:嚴重症狀(休息時呼吸困難突然惡化、呼吸快、血氧下降、意識混亂、嗜睡)與急性呼吸衰竭', 'GOLD 2023 indications for hospitalization include severe symptoms (sudden worsening of resting dyspnea, high respiratory rate, decreased saturation, confusion, drowsiness) and acute respiratory failure'], src: 'R81' }
      ]
    }
  };

  /* ───────────── 一床快診(急診常見病例):大熱天跑步倒下,又燙又亂 ─────────────
     heat_exert:勞動型熱中暑。虛構病例,沒有病例報告當藍本。
     計分依 2020 年中國熱中暑診治專家共識(R82):量核心體溫(肛溫),體表溫度不能取代;快速、有效、持續降溫是最重要的治療(30 分鐘內降到 39°C 以下);
     冷水浸泡主要用於勞動型熱中暑、蒸散降溫適用各型,冰敷效果不理想;第一小時含鈉輸液 30 mL/kg;降到 38.5°C 就停止或減弱降溫;不建議用藥物降溫。
     遊戲設定(待急診醫師覆核):20 分鐘沒有快速降溫,抽搐、GCS 6;冷水浸泡或蒸散降溫 15 分鐘後肛溫 38.8°C;只用冰袋 15 分鐘後肛溫 40.9°C。 */
  const HXHOT = { t: 20, notDone: ['cool_ice', 'cool_evap'] };
  const HXCOOL = { since: { ids: ['cool_ice', 'cool_evap'], m: 15 } };
  const HXPACK = { since: { ids: ['cool_pack'], m: 15 }, notDone: ['cool_ice', 'cool_evap'] };
  OC.cases.heat_exert = {
    fam: 'ams', age: 22, sex: 'M', arrive: '119', cc: ['下午路跑時倒下,胡言亂語、全身發燙', 'Collapsed during an afternoon road race, delirious and burning hot'],
    triage: { lv: 1, why: ['意識混亂、耳溫 40.1°C、心搏 148', 'Confusion, tympanic temperature 40.1°C, HR 148'] },
    emt: ['119 交班:22 歲男性,下午兩點在 10 公里路跑的第 8 公里倒下,今天氣溫 34 度、很悶。現場胡言亂語、不認得人,途中手腳抽了大約半分鐘。耳溫 40.1°C、血壓 92/50、心搏 148、呼吸 30/分、SpO₂ 95%,血糖 92。車上開了冷氣、脫掉上衣,打了一條靜脈管路。',
      'EMS handover: 22-year-old man who collapsed at 2 pm at the 8 km mark of a 10 km road race; it is 34 degrees and humid today. On scene he was delirious and did not recognize people, and his limbs jerked for about half a minute on the way. Tympanic temperature 40.1°C, BP 92/50, HR 148, RR 30/min, SpO₂ 95%, glucose 92. We ran the air conditioning, took his top off and placed one IV line.'],
    course: [
      { v: { sbp: 92, dbp: 50, hr: 148, rr: 30, spo2: 95, t: 40.1, gcs: 10, pain: 0 } },
      { w: HXHOT, v: { sbp: 84, dbp: 44, hr: 156, rr: 34, t: 40.4, gcs: 6 } },
      { w: HXPACK, v: { t: 39.8, hr: 144 } },
      { w: HXCOOL, v: { sbp: 104, dbp: 60, hr: 118, rr: 22, t: 38.2, gcs: 13 } }
    ],
    events: [
      { id: 'fit', w: HXHOT, alert: 1, say: ['(護理師)醫師!他全身抽起來了,人整個叫不醒,摸起來還是很燙!到現在都還沒有開始快速降溫。', '(Nurse) Doctor! He is convulsing all over and cannot be roused, and he is still burning to the touch! Rapid cooling still has not been started.'] },
      { id: 'slow', w: HXPACK, say: ['(護理師)冰袋放了十五分鐘,肛溫只從 41.6 降到 40.9。這樣太慢了。', '(Nurse) Fifteen minutes with ice packs and the rectal temperature has only gone from 41.6 to 40.9. This is too slow.'] },
      { id: 'cool', w: HXCOOL, say: ['(護理師)降溫十五分鐘,肛溫 38.8°C,他會睜眼、叫得出自己的名字了。要繼續降,還是可以停了?', '(Nurse) Fifteen minutes of cooling and the rectal temperature is 38.8°C; he opens his eyes and can say his name. Do we keep cooling, or can we stop?'] }
    ],
    hx: [
      h('friend', 'fam', ['(同行跑友)他倒下之前怎麼了?', '(Running partner) What happened before he collapsed?'], ['他平常很少跑,這次是臨時報名。跑到七公里就說頭暈、想吐,還硬撐,後來腳步歪歪的,突然倒下去。倒下之後就一直亂講話、不認得我。他中途沒喝什麼水。', 'He hardly ever runs and signed up at the last minute. At seven kilometers he said he felt dizzy and sick but pushed on, then started weaving and suddenly went down. Since then he has been talking nonsense and does not know me. He drank very little on the way.'],
        { k: 1, imp: ['濕熱天高強度運動後意識改變:先當熱中暑處理,不必等其他檢查', 'Altered consciousness after intense exercise in humid heat: treat as heat stroke without waiting for other tests'] }),
      h('pmh', 'fam', ['(同行跑友)他有沒有什麼病?有吃藥、喝酒或用其他東西嗎?這幾天有沒有感冒發燒?', '(Running partner) Any illnesses? Any medication, alcohol or other substances? A cold or fever in the last few days?'], ['沒有什麼病,沒在吃藥。昨晚沒喝酒,也不會用那些東西。這幾天沒有感冒。昨天熬夜到兩三點。', 'No illnesses and no medication. No alcohol last night, and he does not use anything like that. No cold recently. He was up until two or three last night.'],
        { k: 1, imp: ['沒有前驅感染、藥物或酒精:支持熱中暑而不是腦膜炎或中毒', 'No preceding infection, drugs or alcohol: this supports heat stroke over meningitis or poisoning'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['沒有就醫紀錄。沒有藥物過敏。', 'No previous attendances. No drug allergies.'])
    ],
    pe: {
      gen: [{ f: ['躁動、胡言亂語,不能配合指令', 'Agitated and delirious, unable to follow commands'], abn: 1 }],
      heent: [{ f: ['瞳孔等大 3 mm、對光有反應;頸部不僵硬;口腔黏膜乾', 'Pupils equal at 3 mm and reactive; no neck stiffness; dry mucous membranes'], abn: 1, k: 1, imp: ['頸部不僵硬:腦膜炎的可能性較低', 'No neck stiffness: meningitis is less likely'] }],
      chest: [{ f: ['呼吸急促,兩側呼吸音清楚', 'Tachypneic with clear breath sounds on both sides'], abn: 1 }],
      heart: [{ f: ['心搏過速、規則', 'Tachycardic and regular'], abn: 1 }],
      abd: [{ f: ['腹部柔軟', 'Soft abdomen'] }],
      back: [{ f: ['沒有外傷', 'No injury'] }],
      ext: [{ f: ['四肢肌肉緊繃、有壓痛;沒有僵直或陣攣', 'Tense, tender limb muscles; no rigidity or clonus'], abn: 1 }],
      neuro: [{ f: ['GCS E3V3M4;四肢都會動,沒有偏癱', 'GCS E3V3M4; all four limbs move, no hemiparesis'], abn: 1 }],
      skin: [{ f: ['皮膚滾燙、潮紅,仍在大量流汗', 'Burning hot, flushed skin, still sweating heavily'], abn: 1, k: 1, imp: ['勞動型熱中暑的皮膚常常還在流汗:有流汗不能排除', 'The skin is often still sweating in exertional heat stroke: sweating does not exclude it'] }]
    },
    res: {
      temp_core: [{ r: ['肛溫 41.6°C', 'Rectal temperature 41.6°C'], abn: 1, k: 1, imp: ['核心體溫 41.6°C,比耳溫高 1.5 度:體表溫度不能取代核心體溫', 'A core temperature of 41.6°C, 1.5 degrees above the tympanic reading: surface temperature cannot replace core temperature'] },
        { w: HXPACK, r: ['肛溫 40.9°C', 'Rectal temperature 40.9°C'], abn: 1, k: 1, imp: ['冰袋降溫太慢:要改用冷水浸泡或蒸散降溫', 'Ice packs are too slow: change to cold-water immersion or evaporative cooling'] },
        { w: HXCOOL, r: ['肛溫 38.8°C', 'Rectal temperature 38.8°C'], abn: 1, k: 1, imp: ['已降到 39°C 以下;到 38.5°C 就停止或減弱降溫,避免體溫過低', 'Now below 39°C; stop or ease the cooling at 38.5°C to avoid hypothermia'] }],
      poc_glu: [{ r: ['血糖 88 mg/dL', 'Glucose 88 mg/dL'] }],
      chem: [{ r: ['Na 148、K 4.9、BUN 28、肌酸酐 1.9 mg/dL、AST 186、ALT 142', 'Na 148, K 4.9, BUN 28, creatinine 1.9 mg/dL, AST 186, ALT 142'], abn: 1, k: 1, imp: ['急性腎損傷與肝指數上升:多重器官受損', 'Acute kidney injury and raised liver enzymes: multiple organs are involved'] }],
      ck: [{ r: ['CK 9,800 U/L', 'CK 9,800 U/L'], abn: 1, k: 1, imp: ['橫紋肌溶解:要積極輸液、追蹤腎功能與尿量', 'Rhabdomyolysis: fluids, and follow renal function and urine output'] }],
      cbc: [{ r: ['WBC 14,600、Hb 16.8、血小板 122,000', 'WBC 14,600, Hb 16.8, platelets 122,000'], abn: 1 }],
      coag: [{ r: ['INR 1.5', 'INR 1.5'], abn: 1, k: 1, imp: ['凝血異常:熱中暑常見,要追蹤', 'Coagulopathy: common in heat stroke and needs follow-up'] }],
      vbg: [{ r: ['pH 7.29、HCO₃ 15、乳酸 6.4', 'pH 7.29, HCO₃ 15, lactate 6.4'], abn: 1 }],
      ua: [{ r: ['茶色尿;潛血 3+,鏡檢紅血球 0–2/HPF', 'Tea-colored urine; blood 3+ on dipstick with 0–2 red cells/HPF'], abn: 1 }],
      ecg: [{ r: ['竇性心搏過速 148/分,沒有 ST 變化', 'Sinus tachycardia 148/min, no ST changes'], abn: 1 }],
      tox: [{ r: ['尿液藥物篩檢陰性', 'Urine drug screen negative'] }],
      ct_head: [{ r: ['沒有顱內出血或腫塊', 'No intracranial hemorrhage or mass'] }]
    },
    consult: {
      icu: [{ r: ['加護病房:勞動型熱中暑,腎、肝、凝血都有變化,收我們這裡。現在最要緊的是降溫,肛溫每十分鐘量一次,降到 38.5 就停,不要降過頭;輸液繼續。', 'ICU: exertional heat stroke with kidney, liver and clotting involvement, so he comes to us. Cooling is what matters now; take a rectal temperature every ten minutes, stop at 38.5 and do not overshoot; keep the fluids going.'] }],
      nephro: [{ r: ['腎臟科:CK 9,800 加上急性腎損傷,先積極輸液、追蹤尿量和鉀;目前還不需要透析。', 'Nephrology: with a CK of 9,800 and acute kidney injury, give fluids and follow urine output and potassium; no dialysis needed for now.'] }]
    },
    dxOpts: ['heatstroke', 'meningitis', 'sepsis', 'sympath', 'status_epi', 'hypo', 'ich'],
    esc: [
      { id: 'rehot', ok: 1, t: ['肛溫回升超過 39°C → 通知醫師,重新開始降溫', 'Rectal temperature back above 39°C → notify the physician and restart cooling'] },
      { id: 'cns', ok: 1, t: ['再抽搐、意識變差,或尿量變少、尿色變深 → 立刻通知醫師', 'Another seizure, a falling conscious level, or less and darker urine → notify the physician at once'] },
      { id: 'low', ok: 0, t: ['繼續冰水浸泡,直到肛溫降到 36°C 以下才停', 'Keep him in the ice bath until the rectal temperature is below 36°C'] }
    ],
    nextOk: ['temp_core', 'cool_ice', 'cool_evap', 'fluids', 'monitor', 'poc_glu'],
    sbar: ['22 歲男性,無慢性病。34°C 濕熱天路跑 8 公里倒下,意識混亂並短暫抽搐。到院耳溫 40.1°C、肛溫 41.6°C、血壓 92/50、心搏 148、GCS 10。已快速降溫,15 分鐘後肛溫 38.8°C、GCS 13;已輸含鈉晶體液。肌酸酐 1.9、CK 9,800、INR 1.5、AST 186。肛溫到 38.5°C 停止降溫,每 10 分鐘量一次;需追蹤腎功能、CK、凝血與尿量。',
      '22-year-old man with no chronic illness. Collapsed 8 km into a road race at 34°C in humid weather, with confusion and a brief seizure. On arrival tympanic 40.1°C, rectal 41.6°C, BP 92/50, HR 148, GCS 10. Rapidly cooled, with a rectal temperature of 38.8°C and GCS 13 after 15 minutes; sodium-containing crystalloid given. Creatinine 1.9, CK 9,800, INR 1.5, AST 186. Stop cooling at a rectal temperature of 38.5°C and measure it every 10 minutes; follow renal function, CK, clotting and urine output.'],
    rules: {
      dx: { core: ['heatstroke'], must: ['heatstroke'], confirm: { or: [{ done: 'hx:friend' }, { done: 'temp_core' }] }, verify: { any: ['ord:temp_core', 'ord:cool_ice', 'ord:cool_evap'] } },
      tx: [
        { l: ['量核心體溫(肛溫)', 'Core (rectal) temperature measured'], w: { done: 'temp_core' }, src: 'R82', why: ['原文:應量核心體溫而不是體表溫度,首選肛溫;腋溫或耳溫低於門檻不能排除熱中暑', 'The source: measure core rather than surface temperature, preferably rectal; an axillary or tympanic reading below the threshold does not exclude heat stroke'] },
        { l: ['快速降溫:冷水浸泡或蒸散降溫', 'Rapid cooling: cold-water immersion or evaporative cooling'], w: { any: ['cool_ice', 'cool_evap'] }, src: 'R82', why: ['原文:快速、有效、持續的降溫是首要治療,建議 30 分鐘內把核心體溫降到 39°C 以下;冷水浸泡是最有效的現場降溫方法,冰敷的降溫速度只有約 0.034°C/分', 'The source: rapid, effective and continuous cooling is the primary treatment, with the core temperature below 39°C within 30 minutes; cold-water immersion is the most effective on-site method, while ice packs cool at only about 0.034°C/min'] },
        { l: ['含鈉晶體液輸注', 'Sodium-containing crystalloid infused'], w: { done: 'fluids' }, src: 'R82', why: ['原文:第一小時輸注含鈉溶液 30 mL/kg 或 1,500–2,000 mL,之後依血壓、脈搏與尿量調整', 'The source: 30 mL/kg or 1,500–2,000 mL of sodium-containing fluid in the first hour, then adjusted to blood pressure, pulse and urine output'] },
        { l: ['不用退燒藥降溫', 'No antipyretic drugs used for cooling'], w: { notDone: ['ketorolac', 'apap_iv'] }, src: 'R82', ev: 'part', evn: ['原文點名的是非類固醇消炎藥(aspirin、indomethacin)與人工冬眠藥物,理由是早期體溫調節中樞失能而且增加肝毒性風險;原文另一段提到,早期使用 paracetamol(acetaminophen)這類退燒藥可能明顯增加肝衰竭風險', 'The source names nonsteroidal drugs (aspirin, indomethacin) and artificial hibernation compounds, because the thermoregulatory center is failing early on and the liver toxicity risk rises; elsewhere it adds that antipyretics such as paracetamol (acetaminophen) given early may markedly raise the risk of liver failure'], why: ['熱中暑的高體溫不是發燒,退燒藥沒有效', 'The hyperthermia of heat stroke is not a fever, and antipyretics do not work'] }
      ],
      re: [
        { l: ['降溫後重新量核心體溫', 'Core temperature rechecked after cooling'], w: { re: { what: ['temp_core'], after: ['cool_ice', 'cool_evap'] } }, src: 'R82', why: ['原文:病況穩定前,核心體溫要持續監測或至少每 10 分鐘量一次;降到 38.5°C 就停止或減弱降溫', 'The source: until the patient is stable, core temperature is monitored continuously or at least every 10 minutes; cooling is stopped or eased at 38.5°C'] }
      ],
      resp: [{ w: HXCOOL, ok: ['improved', 'partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['icu', 'ward'] }],
      crit: [
        { id: 'nocool', l: ['熱中暑,交班時完全沒有做主動降溫', 'Heat stroke handed over with no active cooling at all'], w: { notDone: ['cool_ice', 'cool_evap', 'cool_pack'] }, clue: ['temp_core'], fix: ['2020 專家共識:快速、有效、持續的降溫是熱中暑最重要的治療;起始降溫延遲 30 分鐘,即使之後達到目標體溫,體內的損傷仍會持續', '2020 expert consensus: rapid, effective and continuous cooling is the most important treatment for heat stroke; if initial cooling is delayed by 30 minutes, internal damage continues even when the target temperature is later reached'], src: 'R82' },
        { id: 'home', l: ['讓熱中暑合併器官損傷的病人返家', 'A patient with heat stroke and organ injury sent home'], w: { dispo: 'home' }, ev: 'part', evn: ['原文沒有直接寫「不可返家」;原文是住院期間全程做目標體溫管理並監測各器官功能', 'The source does not say "do not discharge" in so many words; it describes targeted temperature management and organ monitoring throughout hospitalization'], fix: ['2020 專家共識:熱中暑病人住院期間要全程做目標體溫管理,核心體溫在穩定前持續監測;這位已有腎、肝、凝血與肌肉的損傷', '2020 expert consensus: patients with heat stroke need targeted temperature management throughout hospitalization, with continuous core temperature monitoring until stable; this patient already has kidney, liver, clotting and muscle injury'], src: 'R82' }
      ]
    }
  };

  /* ───────────── 一床快診(急診常見病例):機車車禍,骨盆痛、血壓掉 ─────────────
     tr_pelvis:骨盆骨折合併出血性休克。虛構病例,沒有病例報告當藍本。
     計分依歐洲外傷大出血與凝血病變處置指引第六版(R83)的建議句:疑似骨盆骨折用骨盆固定帶(建議 20);胸腹部外傷做 POCUS/FAST(建議 8);
     出血或有明顯出血風險的病人盡快、受傷 3 小時內給 tranexamic acid(建議 23);預期大量出血時紅血球合併血漿或纖維蛋白原(建議 25);
     出血來源不明就立刻進一步找、休克瀕危就立刻止血(建議 6、7)。
     「大出血止住前採限制性輸液、目標收縮壓 80–90 mmHg」(建議 13)遊戲裡量不出輸液量,沒有做成計分,只寫在說明與會診回覆裡。
     遊戲設定(待急診醫師覆核):15 分鐘沒啟動輸血,血壓 68/40;骨盆固定帶加輸血 10 分鐘後血壓 92/58。 */
  Object.assign(OC.REFS, {
    R83: ['Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care 2023;27(1):80. doi:10.1186/s13054-023-04327-7 (PMC9977110)', '2023'],
    R84: ['Cárdenas-Jaén K, Guilabert L, Martínez-Moneo E, et al. AEG-AESPANC-OPGE-SIED-SPG Ibero-Latin American Guidelines on Acute Pancreatitis (iLATAM-AP). United European Gastroenterol J 2026;14(5):e70190. doi:10.1002/ueg2.70190 (PMC13240590)', '2026']
  });
  Object.assign(OC.ORD, {
    pelvic_binder: o(['骨盆固定帶', 'Pelvic binder'], 'tx', 2, 0),
    txa: o(['Tranexamic acid 靜脈注射', 'Tranexamic acid IV'], 'tx', 3, 0, null, ['歐洲指引:起始劑量 1 g 以 10 分鐘輸注,之後 1 g 靜脈輸注 8 小時;受傷 3 小時內給', 'European guideline: a 1 g loading dose over 10 minutes, then 1 g infused over 8 hours; given within 3 hours of injury'], 'R83'),
    mtp: o(['啟動大量輸血(紅血球合併血漿)', 'Massive transfusion activated (red cells with plasma)'], 'tx', 5, 0),
    xr_pelvis: o(['骨盆 X 光(床邊)', 'Pelvic X-ray (portable)'], 'img', 3, 6, ['骨盆環完整,沒有骨折', 'Intact pelvic ring, no fracture']),
    lipase: o(['血清 lipase', 'Serum lipase'], 'lab', 3, 25, ['Lipase 38 U/L', 'Lipase 38 U/L'])
  });
  Object.assign(OC.DX, { hemo_shock: ['外傷出血性休克(骨盆骨折)', 'Traumatic hemorrhagic shock (pelvic fracture)'] });

  const TRLATE = { t: 15, notDone: ['mtp'] };
  const TROK = { done: ['pelvic_binder'], since: { ids: ['mtp'], m: 10 } };
  OC.cases.tr_pelvis = {
    fam: 'misc', age: 28, sex: 'M', arrive: '119', cc: ['機車車禍,骨盆很痛、頭暈', 'Motorcycle crash with severe pelvic pain and dizziness'],
    triage: { lv: 1, why: ['高能量外傷,血壓 78/46、心搏 136', 'High-energy trauma, BP 78/46, HR 136'] },
    emt: ['119 交班:28 歲男性,40 分鐘前騎機車被轎車從側面撞上,人飛出去約五公尺,有戴全罩安全帽。現場清醒,一直喊下腹部和骨盆痛。血壓 78/46、心搏 136、呼吸 26/分、SpO₂ 96%,GCS 15。頸圈、長背板固定,打了一條靜脈管路、輸了 250 mL 生理食鹽水。沒有上骨盆固定帶。',
      'EMS handover: 28-year-old man whose motorcycle was hit from the side by a car 40 minutes ago; he was thrown about five meters and was wearing a full-face helmet. Awake on scene and complaining of lower abdominal and pelvic pain. BP 78/46, HR 136, RR 26/min, SpO₂ 96%, GCS 15. Collar and long board applied, one IV line with 250 mL of saline given. No pelvic binder applied.'],
    course: [
      { v: { sbp: 78, dbp: 46, hr: 136, rr: 26, spo2: 96, t: 35.6, gcs: 15, pain: 9 } },
      { w: TRLATE, v: { sbp: 68, dbp: 40, hr: 150, rr: 30, gcs: 13 } },
      { w: TROK, v: { sbp: 92, dbp: 58, hr: 118, rr: 22, gcs: 15 } }
    ],
    events: [
      { id: 'crash', w: TRLATE, alert: 1, say: ['(護理師)醫師!血壓剩 68/40、心跳 150,他開始恍神、臉色發白!血還沒有來。', '(Nurse) Doctor! His pressure is down to 68/40 with a heart rate of 150, and he is going vague and white! No blood has arrived yet.'] },
      { id: 'hold', w: TROK, say: ['(護理師)固定帶綁好、血在輸了,血壓 92/58、心跳 118,人清醒。', '(Nurse) The binder is on and the blood is running; pressure 92/58, heart rate 118, and he is alert.'] }
    ],
    hx: [
      h('pt', 'pt', ['哪裡最痛?有沒有昏過去?手腳會不會麻?', 'Where does it hurt most? Did you black out? Any numbness in your limbs?'], ['骨盆這邊和下腹部最痛,一動就痛得受不了。沒有昏過去,事情都記得。手腳不麻,只是很冷、很暈。', 'My pelvis and lower belly hurt most, and any movement is unbearable. I did not black out and I remember everything. No numbness, but I feel very cold and dizzy.'],
        { k: 1, imp: ['沒有失去意識、GCS 15:沒有腦傷的臨床證據;骨盆痛加休克要先想到骨盆出血', 'No loss of consciousness and GCS 15: no clinical evidence of brain injury; pelvic pain with shock points to pelvic bleeding'] }),
      h('ample', 'pt', ['有沒有什麼病、在吃什麼藥、對藥過敏?最後一次吃東西是什麼時候?', 'Any illnesses, medication or drug allergies? When did you last eat?'], ['沒有病,沒有吃藥,沒有過敏。兩個小時前吃過晚餐。', 'No illnesses, no medication, no allergies. I had dinner two hours ago.'],
        { k: 1, imp: ['沒有抗凝血劑或抗血小板藥', 'No anticoagulants or antiplatelets'] }),
      h('ems', 'chart', ['查閱:119 救護紀錄', 'Review: EMS run sheet'], ['受傷時間 21:10。現場機車嚴重毀損。到院前共輸 250 mL 生理食鹽水。到院時間 21:50。', 'Time of injury 21:10. The motorcycle was badly damaged. 250 mL of saline given before arrival. Arrival time 21:50.'],
        { k: 1, imp: ['受傷到現在 40 分鐘:還在 tranexamic acid 的 3 小時時間窗內', 'Forty minutes since injury: still inside the 3-hour window for tranexamic acid'] })
    ],
    pe: {
      gen: [{ f: ['臉色蒼白、冒冷汗、焦躁', 'Pale, clammy and anxious'], abn: 1 }],
      heent: [{ f: ['頭部沒有外傷;瞳孔等大、對光有反應;頸圈固定中,頸椎沒有壓痛', 'No head injury; pupils equal and reactive; collar in place, no cervical tenderness'] }],
      chest: [{ f: ['胸廓起伏對稱,兩側呼吸音清楚;沒有壓痛或皮下氣腫', 'Symmetrical chest movement with clear breath sounds on both sides; no tenderness or surgical emphysema'] }],
      heart: [{ f: ['心搏過速,心音清楚;頸靜脈塌陷', 'Tachycardic with clear heart sounds; collapsed neck veins'], abn: 1 }],
      abd: [{ f: ['下腹部有壓痛,沒有腹膜徵象;恥骨上方有瘀青', 'Lower abdominal tenderness without peritonism; bruising above the pubis'], abn: 1 }],
      back: [{ f: ['骨盆兩側輕壓有疼痛與不穩定感(只檢查一次);會陰部瘀血;尿道口沒有血', 'Pain and instability on gentle compression of the pelvis (examined once only); perineal bruising; no blood at the urethral meatus'], abn: 1, k: 1, imp: ['骨盆不穩定:骨盆環骨折,現在就上骨盆固定帶,不要反覆搖', 'An unstable pelvis: a pelvic ring fracture, so apply a binder now and do not rock it again'] }],
      ext: [{ f: ['四肢濕冷,微血管回填 4 秒;左大腿擦傷,四肢沒有明顯變形;足背動脈摸得到', 'Cold, clammy limbs with capillary refill of 4 seconds; abrasion on the left thigh, no limb deformity; pedal pulses present'], abn: 1 }],
      neuro: [{ f: ['GCS E4V5M6;四肢活動與感覺正常', 'GCS E4V5M6; normal limb movement and sensation'] }],
      skin: [{ f: ['沒有活動性外出血', 'No active external bleeding'] }]
    },
    res: {
      pocus: [{ r: ['FAST:肝腎間、脾腎間與骨盆腔沒有游離液體;沒有心包膜積液;兩側肺滑動正常', 'FAST: no free fluid in the hepatorenal, splenorenal or pelvic views; no pericardial effusion; normal lung sliding on both sides'], k: 1, imp: ['腹腔、心包膜、胸腔都不像出血來源:休克最可能來自骨盆與後腹腔', 'The abdomen, pericardium and chest do not look like the source: the shock most likely comes from the pelvis and retroperitoneum'] }],
      xr_pelvis: [{ r: ['恥骨聯合分離 4 公分,右側薦髂關節變寬(開書型骨盆骨折)', 'Pubic symphysis diastasis of 4 cm with a widened right sacroiliac joint (open-book pelvic fracture)'], abn: 1, k: 1, imp: ['開書型骨盆骨折:骨盆容積變大、出血多,固定帶可以把骨盆環合起來', 'An open-book pelvic fracture: a larger pelvic volume and heavy bleeding, and a binder closes the ring'] }],
      cxr: [{ r: ['沒有氣胸、血胸或縱膈變寬', 'No pneumothorax, hemothorax or widened mediastinum'] }],
      cbc: [{ r: ['WBC 15,200、Hb 12.1、血小板 236,000', 'WBC 15,200, Hb 12.1, platelets 236,000'], abn: 1, k: 1, imp: ['Hb 12.1 看起來還好:出血早期的血紅素可能正常,不能拿來排除大出血', 'An Hb of 12.1 looks fine: hemoglobin can be normal early in bleeding and does not exclude major hemorrhage'] }],
      vbg: [{ r: ['pH 7.26、HCO₃ 16、鹼基缺失 9、乳酸 6.8', 'pH 7.26, HCO₃ 16, base deficit 9, lactate 6.8'], abn: 1, k: 1, imp: ['乳酸與鹼基缺失明顯異常:組織灌流不足,出血量大', 'A markedly abnormal lactate and base deficit: tissue hypoperfusion from heavy bleeding'] }],
      coag: [{ r: ['INR 1.3', 'INR 1.3'], abn: 1 }],
      chem: [{ r: ['Na 139、K 4.0、肌酸酐 1.0 mg/dL', 'Na 139, K 4.0, creatinine 1.0 mg/dL'] }],
      ecg: [{ r: ['竇性心搏過速 136/分', 'Sinus tachycardia 136/min'], abn: 1 }],
      ua: [{ r: ['尿液清澈,潛血陰性', 'Clear urine, negative for blood'] }],
      ct_abd: [{ r: ['骨盆環骨折合併骨盆腔血腫,右側內髂動脈分支有顯影劑外滲;肝脾完整,沒有腹腔內出血', 'Pelvic ring fracture with a pelvic hematoma and contrast extravasation from a branch of the right internal iliac artery; intact liver and spleen, no intraperitoneal bleeding'], abn: 1, k: 1, imp: ['動脈性出血:需要栓塞或手術止血', 'Arterial bleeding: needs embolization or surgical control'] }]
    },
    consult: {
      gs: [{ r: ['外傷科:開書型骨盆骨折加休克、FAST 陰性,出血在骨盆。固定帶綁在大轉子的高度,tranexamic acid 現在給,血先輸;止血之前輸液不要灌太多,他沒有頭部外傷,收縮壓有 80 到 90 就夠。我現在聯絡血管攝影室做栓塞,不穩就直接進開刀房做骨盆填塞。', 'Trauma surgery: an open-book pelvis with shock and a negative FAST means the bleeding is pelvic. Put the binder at the level of the greater trochanters, give tranexamic acid now and get blood in; do not pour in crystalloid before the bleeding is controlled, and as he has no head injury a systolic of 80 to 90 is enough. I am calling the angiography suite for embolization, and if he is unstable he goes straight to theatre for pelvic packing.'] }],
      icu: [{ r: ['加護病房:止血之後收我們這裡。現在先保溫、追蹤乳酸和凝血。', 'ICU: he comes to us after the bleeding is controlled. For now keep him warm and follow the lactate and clotting.'] }]
    },
    dxOpts: ['hemo_shock', 'ptx', 'perf', 'sepsis', 'stemi', 'pe', 'alcohol'],
    esc: [
      { id: 'bp', ok: 1, t: ['收縮壓 <80、心搏更快或意識變差 → 立刻通知醫師', 'Systolic pressure <80, a faster heart rate or a falling conscious level → notify the physician at once'] },
      { id: 'cold', ok: 1, t: ['體溫低於 36°C 要保溫;每 30 分鐘追蹤血紅素與乳酸,異常通知醫師', 'Warm him if the temperature is below 36°C; follow hemoglobin and lactate every 30 minutes and report abnormal values'] },
      { id: 'flood', ok: 0, t: ['血壓低於 120 就再灌 2,000 mL 生理食鹽水,拉到正常為止', 'If the pressure is under 120, run in another 2,000 mL of saline until it is normal'] }
    ],
    nextOk: ['pelvic_binder', 'pocus', 'mtp', 'txa', 'xr_pelvis', 'monitor'],
    sbar: ['28 歲男性,機車被轎車側撞,受傷時間 21:10。到院血壓 78/46、心搏 136、GCS 15,沒有頭部外傷。骨盆不穩定,X 光為開書型骨盆骨折;FAST 陰性;Hb 12.1、乳酸 6.8、鹼基缺失 9。已上骨盆固定帶、給 tranexamic acid、啟動大量輸血,目前血壓 92/58。外傷科安排血管栓塞或骨盆填塞。止血前採限制性輸液(收縮壓 80–90),注意保溫,追蹤血紅素、乳酸、凝血與游離鈣。',
      '28-year-old man whose motorcycle was hit from the side by a car; time of injury 21:10. On arrival BP 78/46, HR 136, GCS 15, no head injury. Unstable pelvis with an open-book fracture on X-ray; negative FAST; Hb 12.1, lactate 6.8, base deficit 9. Pelvic binder applied, tranexamic acid given and massive transfusion activated; BP now 92/58. Trauma surgery is arranging embolization or pelvic packing. Restricted fluids until the bleeding is controlled (systolic 80–90), keep him warm, and follow hemoglobin, lactate, clotting and ionized calcium.'],
    rules: {
      dx: { core: ['hemo_shock'], must: ['hemo_shock'], confirm: { or: [{ done: 'pe:back' }, { done: 'xr_pelvis' }] }, verify: { any: ['pe:back', 'ord:xr_pelvis', 'ord:pocus'] } },
      tx: [
        { l: ['疑似骨盆骨折:上骨盆固定帶', 'Suspected pelvic fracture: pelvic binder applied'], w: { done: 'pelvic_binder' }, src: 'R83', why: ['建議 20:疑似骨盆骨折時用骨盆固定帶限制致命性出血;骨盆環破壞合併出血性休克要盡早閉合固定', 'Recommendation 20: a pelvic binder to limit life-threatening bleeding with a suspected pelvic fracture, and early closure and stabilization of a disrupted ring in hemorrhagic shock'] },
        { l: ['床邊超音波(FAST)找出血來源', 'Bedside ultrasound (FAST) to look for the source'], w: { done: 'pocus' }, src: 'R83', why: ['建議 8:胸腹部外傷建議做包含 FAST 的 POCUS;出血來源不明要立刻進一步檢查', 'Recommendation 8: POCUS including FAST in thoracoabdominal injury; an unidentified source needs immediate further investigation'] },
        { l: ['給 tranexamic acid(受傷 3 小時內)', 'Tranexamic acid given (within 3 hours of injury)'], w: { done: 'txa' }, src: 'R83', why: ['建議 23(1A):出血或有明顯出血風險的外傷病人盡快給,不必等凝血檢查結果', 'Recommendation 23 (1A): give it as soon as possible to the bleeding or at-risk trauma patient, without waiting for coagulation results'] },
        { l: ['啟動輸血(紅血球合併血漿)', 'Transfusion started (red cells with plasma)'], w: { done: 'mtp' }, src: 'R83', ev: 'part', evn: ['建議 25 是「預期大量出血時,紅血球合併纖維蛋白原濃縮劑/冷凍沉澱品,或血漿與紅血球至少 1:2」;遊戲裡只有「啟動大量輸血」一個醫囑,沒有分比例與製劑', 'Recommendation 25 offers red cells with fibrinogen concentrate or cryoprecipitate, or plasma to red cells at a ratio of at least 1:2, when massive hemorrhage is expected; the game has a single "massive transfusion" order without ratios or products'], why: ['Hb 12.1 是出血早期的假象;休克加乳酸 6.8 就是大出血', 'An Hb of 12.1 is an early illusion; shock with a lactate of 6.8 is major hemorrhage'] },
        { l: ['聯絡外傷科安排止血', 'Trauma surgery contacted for bleeding control'], w: { done: 'consult:gs' }, src: 'R83', why: ['建議 1、6:受傷到止血的時間要盡量縮短;休克瀕危且有疑似出血來源要立刻做止血處置', 'Recommendations 1 and 6: minimize the time from injury to bleeding control; shock in extremis with a suspected source needs an immediate bleeding control procedure'] }
      ],
      re: [
        { l: ['處置後重測生命徵象', 'Vital signs rechecked after treatment'], w: { re: { what: ['vit'], after: ['mtp', 'pelvic_binder'] } }, src: 'R83', ev: 'part', evn: ['原文是用病人對初步復甦的反應評估出血程度(建議 5),並建議重複測血紅素(建議 9)與乳酸(建議 10);沒有寫生命徵象的重測間隔,本關只要求處置後至少重測一次', 'The source uses the response to initial resuscitation to assess the extent of hemorrhage (recommendation 5) and asks for repeated hemoglobin (recommendation 9) and lactate (recommendation 10); it gives no interval for vital signs, and this stage asks only for one recheck after treatment'], why: ['對復甦沒有反應就要立刻止血,不能再等', 'No response to resuscitation means bleeding control now, with no more waiting'] }
      ],
      resp: [{ w: TROK, ok: ['improved', 'partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['proc', 'icu'] }],
      crit: [
        { id: 'noblood', l: ['出血性休克,交班時既沒有輸血也沒有聯絡外科止血', 'Hemorrhagic shock handed over with neither transfusion nor a surgical call for bleeding control'], w: { notDone: ['mtp'], not: { done: 'consult:gs' } }, clue: ['cbc', 'vbg'], ev: 'part', evn: ['原文沒有「重大錯誤」這種說法;依據是建議 1(縮短受傷到止血的時間)與建議 6(休克瀕危立刻止血)', 'The source has no notion of a "critical error"; this rests on recommendation 1 (minimize the time to bleeding control) and recommendation 6 (immediate bleeding control for shock in extremis)'], fix: ['歐洲指引第六版:受傷到止血的時間要盡量縮短;初始血紅素正常可能掩蓋早期出血,乳酸與鹼基缺失才是敏感指標。這位血壓 78/46、乳酸 6.8,不能只輸晶體液等報告', 'European guideline, sixth edition: minimize the time from injury to bleeding control; a normal initial hemoglobin may mask early bleeding, and lactate and base deficit are the sensitive markers. With a pressure of 78/46 and a lactate of 6.8 he cannot be left on crystalloid waiting for results'], src: 'R83' },
        { id: 'home', l: ['讓骨盆骨折合併休克的病人返家', 'A patient with a pelvic fracture and shock sent home'], w: { dispo: 'home' }, ev: 'part', evn: ['原文沒有談返家;依據是建議 20(骨盆環破壞合併出血性休克要盡早閉合固定)與建議 6', 'The source does not discuss discharge; this rests on recommendation 20 (early closure and stabilization of a disrupted pelvic ring in hemorrhagic shock) and recommendation 6'], fix: ['歐洲指引第六版:骨盆環破壞合併出血性休克要盡早閉合固定,並立刻做止血處置', 'European guideline, sixth edition: a disrupted pelvic ring with hemorrhagic shock needs early closure and stabilization and an immediate bleeding control procedure'], src: 'R83' }
      ]
    }
  };

  /* ───────────── 一床快診(急診常見病例):吃完大餐後上腹痛到背後 ─────────────
     ap_gall:膽結石引起的急性胰臟炎。虛構病例,沒有病例報告當藍本。
     計分依 2026 年伊比利–拉丁美洲急性胰臟炎指引(R84)的聲明句:三項診斷標準取兩項(典型腹痛、lipase/amylase 超過正常上限 3 倍、影像);
     中等量輸液(1.5 mL/kg/h,到院有低血容徵象先給 10 mL/kg 於 2 小時內)、首選乳酸林格氏液;止痛用非類固醇消炎藥和/或鴉片類;不常規給預防性抗生素。
     病因評估(Q3)、嚴重度預測的說明、膽道處置(Q13、Q18、Q19)今天沒有讀,所以腹部超音波與 BISAP 不計分。
     遊戲設定(待急診醫師覆核):止痛 10 分鐘後疼痛 9 → 4;輸液 15 分鐘後心搏 112 → 96。 */
  const APPAIN = { since: { ids: ['opioid', 'ketorolac', 'apap_iv'], m: 10 } };
  const APFL = { since: { ids: ['fluids'], m: 15 } };
  OC.cases.ap_gall = {
    fam: 'abd', age: 46, sex: 'F', arrive: 'walk', cc: ['上腹痛到背後,吐了好幾次', 'Upper abdominal pain through to the back, with repeated vomiting'],
    triage: { lv: 2, why: ['劇烈上腹痛(9 分),心搏 112', 'Severe upper abdominal pain (score 9), HR 112'] },
    emt: ['檢傷:46 歲女性,昨晚吃完喜酒後開始上腹痛,痛到背後,彎著腰比較好。吐了五六次。血壓 108/66、心搏 112、呼吸 20/分、SpO₂ 98%、體溫 37.4°C。',
      'Triage: 46-year-old woman with upper abdominal pain since a wedding banquet last night, going through to the back and eased by bending forward. Vomited five or six times. BP 108/66, HR 112, RR 20/min, SpO₂ 98%, temperature 37.4°C.'],
    course: [
      { v: { sbp: 108, dbp: 66, hr: 112, rr: 20, spo2: 98, t: 37.4, gcs: 15, pain: 9 } },
      { w: APPAIN, v: { pain: 4, hr: 104 } },
      { w: APFL, v: { sbp: 118, dbp: 70, hr: 96 } }
    ],
    events: [
      { id: 'pain', w: APPAIN, say: ['(病人)打了止痛藥之後好多了,剩下悶悶的痛。', '(Patient) Much better since the painkiller. Just a dull ache left.'] }
    ],
    hx: [
      h('pain', 'pt', ['痛在哪裡?怎麼個痛法?', 'Where is the pain, and what is it like?'], ['心窩這邊,像一條帶子勒住,一直痛到背後,躺平更痛、彎著腰比較好。從昨晚吃完喜酒大概兩小時開始,越來越痛,吐了五六次,吐完也沒有比較好。', 'Right here in the pit of my stomach, like a band tightening, going straight through to my back; worse lying flat and better bent over. It started about two hours after the banquet last night and has kept building. I have vomited five or six times and it does not help.'],
        { k: 1, imp: ['上腹帶狀痛、痛到背後:符合胰臟炎的典型腹痛(診斷標準之一)', 'Band-like epigastric pain through to the back: the typical pain of pancreatitis (one diagnostic criterion)'] }),
      h('etio', 'pt', ['平常喝酒嗎?有沒有膽結石?以前這樣痛過嗎?', 'Do you drink? Any gallstones? Have you had this pain before?'], ['不喝酒,昨天也只喝果汁。兩年前健康檢查說有膽結石,沒有處理。之前吃油的東西偶爾右上腹悶痛,半小時就好。', 'I do not drink, and yesterday I only had juice. A health check two years ago found gallstones that were never dealt with. I sometimes get a dull ache under my right ribs after greasy food that settles in half an hour.'],
        { k: 1, imp: ['已知膽結石、不喝酒:最可能是膽結石引起', 'Known gallstones and no alcohol: gallstones are the likely cause'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['沒有慢性病,沒有長期用藥。腎功能去年正常。沒有藥物過敏。', 'No chronic illness and no regular medication. Normal renal function last year. No drug allergies.'],
        { k: 1, imp: ['腎功能正常、沒有過敏;但她有低血容徵象,用 ketorolac 前要先補液,鴉片類可以先給', 'Normal renal function and no allergies; but she shows signs of hypovolemia, so give fluids before ketorolac. An opioid can go first'] }),
      h('sx', 'pt', ['有沒有發燒、畏寒、皮膚變黃、胸悶或喘?最後一次月經?', 'Any fever, chills, yellow skin, chest tightness or breathlessness? Your last period?'], ['沒有發燒畏寒,沒有變黃。沒有胸悶,不會喘。月經上週剛結束。', 'No fever or chills, and I have not turned yellow. No chest tightness or breathlessness. My period finished last week.'])
    ],
    pe: {
      gen: [{ f: ['痛苦面容,彎腰抱著肚子', 'In distress, bent forward holding her abdomen'], abn: 1 }],
      heent: [{ f: ['鞏膜沒有黃疸;口腔黏膜乾', 'No scleral icterus; dry mucous membranes'], abn: 1, k: 1, imp: ['黏膜乾加上心搏快:有低血容的徵象', 'Dry mucous membranes with tachycardia: signs of hypovolemia'] }],
      chest: [{ f: ['兩側呼吸音清楚', 'Clear breath sounds on both sides'] }],
      heart: [{ f: ['心搏過速、規則', 'Tachycardic and regular'], abn: 1 }],
      abd: [{ f: ['上腹部明顯壓痛,輕微肌肉緊繃,沒有反彈痛;Murphy 徵象陰性;腸音減少', 'Marked epigastric tenderness with mild guarding and no rebound; Murphy sign negative; reduced bowel sounds'], abn: 1, k: 1, imp: ['上腹壓痛但沒有腹膜炎,Murphy 陰性:比較不像穿孔或膽囊炎', 'Epigastric tenderness without peritonitis and a negative Murphy sign: perforation and cholecystitis are less likely'] }],
      back: [{ f: ['沒有肋脊角敲痛', 'No costovertebral angle tenderness'] }],
      ext: [{ f: ['四肢溫暖,微血管回填 2 秒', 'Warm limbs with capillary refill of 2 seconds'] }],
      neuro: [{ f: ['意識清楚', 'Alert'] }],
      skin: [{ f: ['沒有黃疸;腰側與肚臍周圍沒有瘀斑', 'No jaundice; no flank or periumbilical bruising'] }]
    },
    res: {
      lipase: [{ r: ['Lipase 2,140 U/L(正常上限 60)', 'Lipase 2,140 U/L (upper limit of normal 60)'], abn: 1, k: 1, imp: ['超過正常上限 3 倍,加上典型腹痛:三項標準符合兩項,診斷成立,不需要靠 CT', 'More than 3 times the upper limit, with typical pain: two of three criteria are met and the diagnosis is made without a CT'] }],
      chem: [{ r: ['Na 138、K 3.8、BUN 24、肌酸酐 0.9 mg/dL、Ca 8.9、AST 168、ALT 212、總膽紅素 1.4、三酸甘油酯 148', 'Na 138, K 3.8, BUN 24, creatinine 0.9 mg/dL, Ca 8.9, AST 168, ALT 212, total bilirubin 1.4, triglycerides 148'], abn: 1, k: 1, imp: ['ALT 上升支持膽結石病因;腎功能正常', 'A raised ALT supports a gallstone cause; renal function is normal'] }],
      cbc: [{ r: ['WBC 13,200、Hb 15.2、Hct 46%、血小板 264,000', 'WBC 13,200, Hb 15.2, Hct 46%, platelets 264,000'], abn: 1 }],
      vbg: [{ r: ['pH 7.38、HCO₃ 22、乳酸 1.8', 'pH 7.38, HCO₃ 22, lactate 1.8'] }],
      ecg: [{ r: ['竇性心搏過速 112/分,沒有 ST 變化', 'Sinus tachycardia 112/min, no ST changes'], abn: 1 }],
      trop: [{ r: ['高敏感度 troponin 正常範圍', 'High-sensitivity troponin within the normal range'] }],
      upt: [{ r: ['陰性', 'Negative'] }],
      cxr: [{ r: ['沒有橫膈下游離氣體,肺野清晰', 'No free air under the diaphragm, clear lung fields'] }],
      pocus: [{ r: ['膽囊內多顆結石,膽囊壁不厚;總膽管 5 mm;沒有腹水', 'Several stones in the gallbladder with a normal wall; common bile duct 5 mm; no ascites'], abn: 1, k: 1, v: 'u_gall', imp: ['膽結石、總膽管沒有擴張、膽囊壁不厚:沒有膽管炎或膽囊炎的證據', 'Gallstones with a normal duct and gallbladder wall: no evidence of cholangitis or cholecystitis'] }],
      ct_abd: [{ r: ['胰臟瀰漫性腫大、周圍脂肪浸潤;沒有壞死或積液;膽囊結石', 'Diffusely swollen pancreas with peripancreatic stranding; no necrosis or collections; gallbladder stones'], abn: 1 }]
    },
    consult: {
      gi: [{ r: ['腸胃科:膽結石胰臟炎,目前看起來是輕症。乳酸林格氏液先給一個 10 mL/kg 的量,之後用中等速度,不要猛灌;止痛給足。沒有膽管炎、沒有感染證據,不用抗生素。想吃就可以早點開始吃,不必禁食到 lipase 正常。住院後再安排膽囊切除。', 'Gastroenterology: gallstone pancreatitis that looks mild so far. Give a 10 mL/kg bolus of lactated Ringer and then a moderate rate, not aggressive fluids; treat the pain properly. With no cholangitis and no evidence of infection she needs no antibiotics. She can start eating early if she feels able, without fasting until the lipase is normal. We will arrange cholecystectomy after admission.'] }],
      gs: [{ r: ['一般外科:沒有腹膜炎、沒有游離氣體,不需要緊急手術。這次住院期間再安排膽囊切除。', 'General surgery: no peritonitis and no free air, so no emergency surgery. We will arrange cholecystectomy during this admission.'] }]
    },
    dxOpts: ['pancreatitis', 'cholecystitis', 'cholangitis', 'perf', 'pud', 'stemi', 'mesenteric'],
    esc: [
      { id: 'worse', ok: 1, t: ['血壓下降、尿量變少、喘或血氧下降 → 立刻通知醫師(可能轉為重症)', 'A falling pressure, less urine, breathlessness or a falling saturation → notify the physician at once (it may be turning severe)'] },
      { id: 'fever', ok: 1, t: ['發燒畏寒或皮膚變黃 → 通知醫師(要想到膽管炎)', 'Fever with chills or yellow skin → notify the physician (think of cholangitis)'] },
      { id: 'npo', ok: 0, t: ['嚴格禁食,等 lipase 降到正常才可以吃東西', 'Strictly nil by mouth until the lipase is back to normal'] }
    ],
    nextOk: ['lipase', 'fluids', 'opioid', 'chem', 'ecg', 'pocus'],
    sbar: ['46 歲女性,已知膽結石、不喝酒。昨晚大餐後上腹帶狀痛到背後,嘔吐多次。到院血壓 108/66、心搏 112、體溫 37.4°C,上腹壓痛但沒有腹膜炎。Lipase 2,140(正常上限 60),ALT 212、總膽紅素 1.4、肌酸酐 0.9;超音波膽囊結石、總膽管 5 mm。已給乳酸林格氏液與止痛,疼痛 9 → 4、心搏 96。沒有感染證據,未給抗生素。收住院,可早期進食,住院期間安排膽囊切除。',
      '46-year-old woman with known gallstones who does not drink. Band-like epigastric pain through to the back after a large meal last night, with repeated vomiting. On arrival BP 108/66, HR 112, temperature 37.4°C, epigastric tenderness without peritonitis. Lipase 2,140 (upper limit 60), ALT 212, total bilirubin 1.4, creatinine 0.9; ultrasound shows gallbladder stones and a 5 mm common bile duct. Lactated Ringer and analgesia given, pain 9 → 4 and HR 96. No evidence of infection and no antibiotics given. For admission, early feeding, and cholecystectomy during this stay.'],
    rules: {
      dx: { core: ['pancreatitis'], must: ['pancreatitis'], confirm: { any: ['lipase', 'ct_abd'] }, verify: { any: ['ord:lipase', 'ord:ct_abd'] } },
      tx: [
        { l: ['驗 lipase 確立診斷', 'Lipase checked to establish the diagnosis'], w: { done: 'lipase' }, src: 'R84', why: ['三項標準取兩項:典型腹痛、lipase 或 amylase 超過正常上限 3 倍、影像;影像保留給診斷有疑問的時候', 'Two of three criteria: typical pain, lipase or amylase more than 3 times the upper limit, or imaging; imaging is kept for diagnostic doubt'] },
        { l: ['輸液(中等量,首選乳酸林格氏液)', 'Fluids (moderate, lactated Ringer preferred)'], w: { done: 'fluids' }, src: 'R84', ev: 'part', evn: ['原文是 1.5 mL/kg/h,到院有低血容徵象時先給 10 mL/kg 於 2 小時內,並以乳酸林格氏液為首選;遊戲的醫囑是「等張晶體液快速輸注」,沒有分速度與溶液種類', 'The source is 1.5 mL/kg/h, preceded by a 10 mL/kg bolus over 2 hours when there are signs of hypovolemia on admission, with lactated Ringer as the fluid of choice; the game order is an "isotonic crystalloid bolus" without rates or fluid types'], why: ['她心搏 112、黏膜乾,有低血容徵象;但積極大量輸液已不建議', 'With a heart rate of 112 and dry mucous membranes she shows hypovolemia; aggressive high-volume fluids, however, are no longer recommended'] },
        { l: ['給止痛藥', 'Analgesia given'], w: { any: ['opioid', 'ketorolac', 'apap_iv'] }, src: 'R84', why: ['原文:多模式止痛,以非類固醇消炎藥和/或鴉片類為基礎;腎衰竭時非類固醇消炎藥要小心或避免(她的腎功能正常)', 'The source: multimodal analgesia based on NSAIDs and/or opioids; NSAIDs are used carefully or avoided in renal failure (her renal function is normal)'] },
        { l: ['沒有感染證據:不給預防性抗生素', 'No evidence of infection: no prophylactic antibiotics'], w: { notDone: ['abx'] }, src: 'R84', why: ['原文:不建議常規預防性抗生素;抗生素保留給疑似或確定的感染性胰臟壞死、急性膽管炎或其他胰外感染', 'The source: routine prophylactic antibiotics are not recommended; antibiotics are reserved for suspected or confirmed infected necrosis, acute cholangitis or other extrapancreatic infection'] }
      ],
      re: [
        { l: ['止痛後重新評估', 'Reassessed after analgesia'], w: { re: { what: ['vit'], after: ['opioid', 'ketorolac', 'apap_iv'] } }, src: 'R84', ev: 'part', evn: ['原文是依疼痛控制與臨床進展逐步調整止痛藥,並在低血容持續或出現時重複輸液;沒有寫重測間隔,本關只要求止痛後至少重測一次', 'The source adjusts analgesia stepwise by pain control and clinical progress and repeats the bolus if hypovolemia persists or appears; it gives no interval, and this stage asks only for one recheck after analgesia'], why: ['痛沒有壓下來要升階;血壓、尿量變差要想到重症', 'Pain that is not controlled needs escalation; a falling pressure or urine output suggests severe disease'] }
      ],
      resp: [{ w: APPAIN, ok: ['improved', 'partial'] }, { ok: ['partial', 'na', 'worse'] }],
      dispo: [{ ok: ['ward', 'obs'] }],
      crit: [
        { id: 'home', l: ['讓急性胰臟炎、還有低血容徵象的病人返家', 'A patient with acute pancreatitis and signs of hypovolemia sent home'], w: { dispo: 'home' }, ev: 'part', evn: ['今天讀到的聲明句沒有直接寫「不可返家」;依據是輸液建議(住院期間依低血容與否重複給)與嚴重度要依器官衰竭與併發症的出現來判定', 'The statements read today do not say "do not discharge" in so many words; this rests on the fluid statement (boluses repeated during hospitalization as hypovolemia dictates) and on severity being judged by organ failure and complications as they appear'], fix: ['2026 伊比利–拉丁美洲指引:嚴重度要依器官衰竭與局部/全身併發症的有無來判定,早期預測的準確度有限;輸液在住院期間依低血容與否調整', '2026 Ibero-Latin American guideline: severity is judged by organ failure and local or systemic complications, early prediction has limited accuracy, and fluids are adjusted during hospitalization according to hypovolemia'], src: 'R84' }
      ]
    }
  };

  /* ───────────── 一床快診(急診常見病例):從鷹架摔下來,越來越喘 ─────────────
     tptx:鈍性胸部外傷後的右側張力性氣胸。虛構病例,沒有病例報告當藍本。
     計分依 2025 年一篇針刺減壓的統合分析與共識建議(R85)。這篇的主題是針的長度與位置;「張力性氣胸要立刻針刺減壓,接著放胸管」只出現在它的背景敘述裡,
     所以相關規則都標為部分相符。位置與針長(右側:第 2 肋間鎖骨中線或第 5 肋間腋中線、7 公分針;左側不要用第 5 肋間腋中線)寫在醫囑備註裡,不計分。
     急診醫師 2026-12-08 裁定:實際做法依最新版 ATLS(第 11 版,R87)是直接做手指胸廓造口或直接放胸管;針刺減壓仍可通過但不是首選。ATLS 第 11 版手冊不是開放取用,原文沒有讀。
     遊戲設定(待急診醫師覆核):8 分鐘沒有減壓,血壓 62/38、SpO₂ 74%;減壓 2 分鐘後血壓 112/70、SpO₂ 96%。 */
  Object.assign(OC.REFS, {
    R85: ['Ahmad SJS, Degiannis JR, Head M, et al. Meta-analysis of the optimal needle length and decompression site for tension pneumothorax and consensus recommendations on current ATLS and ETC guidelines. World J Emerg Surg 2025;20:39. doi:10.1186/s13017-025-00613-7 (PMC12087068)', '2025'],
    R87: ['American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 11th ed. Chicago: American College of Surgeons; 2025.', '2025'],
    R86: ['Sartelli M, Coccolini F, Kluger Y, et al. WSES/GAIS/WSIS/SIS-E/AAST global clinical pathways for patients with skin and soft tissue infections. World J Emerg Surg 2022;17:3. doi:10.1186/s13017-022-00406-2 (PMC8761341)', '2022']
  });
  Object.assign(OC.ORD, {
    needle_decomp: o(['針刺減壓(患側胸腔)', 'Needle decompression (affected side)'], 'tx', 1, 0, null, ['2025 統合分析的建議:右側用 7 公分針,第 2 肋間鎖骨中線或第 5 肋間腋中線;左側用第 2 肋間鎖骨中線,不要用第 5 肋間腋中線(有傷到心臟的風險)', '2025 meta-analysis: on the right, a 7 cm needle at the 2nd intercostal space in the midclavicular line or the 5th in the midaxillary line; on the left, the 2nd intercostal space in the midclavicular line and not the 5th midaxillary line (risk of cardiac injury)'], 'R85'),
    finger_thor: o(['手指胸廓造口(患側第 5 肋間腋前線至腋中線)', 'Finger thoracostomy (affected side, 5th intercostal space, anterior to mid-axillary line)'], 'tx', 2, 0),
    chest_tube: o(['胸管置放(患側)', 'Chest drain insertion (affected side)'], 'tx', 8, 0)
  });
  Object.assign(OC.DX, {
    tptx: ['張力性氣胸', 'Tension pneumothorax'],
    nsti: ['壞死性軟組織感染(壞死性筋膜炎)', 'Necrotizing soft tissue infection (necrotizing fasciitis)']
  });

  const PTLATE = { t: 8, notDone: ['finger_thor', 'needle_decomp', 'chest_tube'] };
  const PTOK = { since: { ids: ['finger_thor', 'needle_decomp', 'chest_tube'], m: 2 } };
  OC.cases.tptx = {
    fam: 'cp', age: 35, sex: 'M', arrive: '119', cc: ['從鷹架摔下來,右胸痛、越來越喘', 'Fell from scaffolding with right chest pain and worsening breathlessness'],
    triage: { lv: 1, why: ['呼吸 36/分、SpO₂ 84%、血壓 84/50', 'RR 36/min, SpO₂ 84%, BP 84/50'] },
    emt: ['119 交班:35 歲男性,工地從約三公尺高的鷹架摔下來,右胸撞到鋼管。現場清醒,喊右胸痛、吸不到氣。上車時 SpO₂ 92%,這五分鐘越來越喘,現在面罩氧氣下 SpO₂ 84%、血壓 84/50、心搏 138、呼吸 36/分。右胸壁摸起來有沙沙的感覺。',
      'EMS handover: 35-year-old man who fell about three meters from scaffolding at a building site, striking his right chest on a steel pole. Awake on scene with right chest pain and unable to get his breath. SpO₂ was 92% when we loaded him, but he has become more breathless over five minutes and is now 84% on a mask, BP 84/50, HR 138, RR 36/min. The right chest wall feels crackly.'],
    course: [
      { v: { sbp: 84, dbp: 50, hr: 138, rr: 36, spo2: 84, t: 36.5, gcs: 14, pain: 8 } },
      { w: PTLATE, v: { sbp: 62, dbp: 38, hr: 152, rr: 40, spo2: 74, gcs: 9 } },
      { w: PTOK, v: { sbp: 112, dbp: 70, hr: 108, rr: 24, spo2: 96, gcs: 15 } }
    ],
    events: [
      { id: 'peri', w: PTLATE, alert: 1, say: ['(護理師)醫師!血壓量到 62/38,SpO₂ 74%,他眼睛往上翻、叫不太醒了!X 光機還在路上。', '(Nurse) Doctor! Pressure 62/38, SpO₂ 74%, his eyes are rolling and he is barely rousable! The X-ray machine is still on its way.'] },
      { id: 'hiss', w: PTOK, say: ['(護理師)胸腔一打開就有一陣氣衝出來。血壓 112/70、SpO₂ 96%,他說吸得到氣了。', '(Nurse) There was a rush of air as soon as the chest was opened. Pressure 112/70, SpO₂ 96%, and he says he can breathe again.'] }
    ],
    hx: [
      h('pt', 'pt', ['哪裡痛?還有哪裡不舒服?', 'Where does it hurt? Anything else?'], ['(講話斷斷續續)右邊胸口……很痛……吸不到氣……越來越喘……', '(In broken phrases) Right side of my chest… really hurts… cannot get air… getting worse…'],
        { k: 1, imp: ['胸部外傷後呼吸困難快速惡化:要立刻排除張力性氣胸', 'Rapidly worsening breathlessness after chest trauma: tension pneumothorax must be excluded at once'] }),
      h('mate', 'fam', ['(同事)怎麼摔的?有沒有撞到頭、昏過去?', '(Workmate) How did he fall? Did he hit his head or pass out?'], ['他踩空,從二樓的鷹架掉下來,右邊胸口撞到下面的鋼管。有戴安全帽,沒有昏過去,一開始還能自己坐起來。', 'He lost his footing and came off the second-floor scaffolding, hitting the right side of his chest on a steel pole below. He had his helmet on and did not pass out; he could sit up by himself at first.']),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['沒有慢性病,沒有用藥,沒有藥物過敏。', 'No chronic illness, no medication, no drug allergies.'])
    ],
    pe: {
      gen: [{ f: ['端坐、極度呼吸困難、冒冷汗、嘴唇發紺', 'Sitting upright in extreme respiratory distress, sweating, with cyanosed lips'], abn: 1 }],
      heent: [{ f: ['氣管偏向左側;頸靜脈怒張', 'Trachea deviated to the left; distended neck veins'], abn: 1, k: 1, imp: ['氣管偏移加頸靜脈怒張:縱膈被推擠,阻塞性休克', 'Tracheal deviation with distended neck veins: a shifted mediastinum and obstructive shock'] }],
      chest: [{ f: ['右胸起伏變小、聽不到呼吸音,叩診鼓音;右側第 5–7 肋有壓痛與皮下氣腫', 'Reduced movement and absent breath sounds on the right with a hyperresonant percussion note; tenderness and surgical emphysema over right ribs 5–7'], abn: 1, k: 1, imp: ['單側沒有呼吸音、叩診鼓音,加上休克:張力性氣胸是臨床診斷,不必等 X 光', 'Absent breath sounds and hyperresonance on one side with shock: tension pneumothorax is a clinical diagnosis that does not wait for an X-ray'] }],
      heart: [{ f: ['心搏過速,心音清楚', 'Tachycardic with clear heart sounds'], abn: 1 }],
      abd: [{ f: ['腹部柔軟,沒有壓痛', 'Soft abdomen, no tenderness'] }],
      back: [{ f: ['脊椎沒有壓痛;骨盆穩定', 'No spinal tenderness; stable pelvis'] }],
      ext: [{ f: ['四肢濕冷;沒有變形', 'Cold, clammy limbs; no deformity'], abn: 1 }],
      neuro: [{ f: ['GCS E4V4M6;四肢都會動', 'GCS E4V4M6; all four limbs move'], abn: 1 }],
      skin: [{ f: ['右胸壁瘀青;沒有開放性傷口', 'Bruising over the right chest wall; no open wound'], abn: 1 }]
    },
    res: {
      pocus: [{ r: ['右側沒有肺滑動;左側肺滑動正常;沒有心包膜積液;腹腔沒有游離液體', 'No lung sliding on the right; normal sliding on the left; no pericardial effusion; no free abdominal fluid'], abn: 1, k: 1, v: 'u_tptx', imp: ['右側沒有肺滑動:支持氣胸;沒有心包填塞或腹內出血', 'No right lung sliding: this supports a pneumothorax; no tamponade or intra-abdominal bleeding'] }],
      cxr: [{ r: ['右側大量氣胸、右肺塌陷,縱膈向左偏移;右側第 5–7 肋骨骨折', 'Large right pneumothorax with a collapsed right lung and mediastinal shift to the left; fractures of right ribs 5–7'], abn: 1, k: 1, imp: ['這張片子不該是減壓之前照的:張力性氣胸等 X 光會來不及', 'This film should not have come before decompression: waiting for an X-ray in tension pneumothorax is too late'] },
        { w: PTOK, r: ['右肺已部分張開,縱膈回到中線;右側第 5–7 肋骨骨折', 'Right lung partly re-expanded with the mediastinum back in the midline; fractures of right ribs 5–7'], abn: 1 }],
      vbg: [{ r: ['pH 7.24、pCO₂ 56、HCO₃ 23、乳酸 4.2', 'pH 7.24, pCO₂ 56, HCO₃ 23, lactate 4.2'], abn: 1 }],
      cbc: [{ r: ['WBC 12,400、Hb 14.6、血小板 248,000', 'WBC 12,400, Hb 14.6, platelets 248,000'], abn: 1 }],
      ecg: [{ r: ['竇性心搏過速 138/分,沒有 ST 變化', 'Sinus tachycardia 138/min, no ST changes'], abn: 1 }],
      cta_chest: [{ r: ['右側大量氣胸、右肺塌陷,縱膈向左偏移;右下肺挫傷;沒有主動脈損傷', 'Large right pneumothorax with a collapsed right lung and mediastinal shift to the left; right lower lobe contusion; no aortic injury'], abn: 1 }, { w: PTOK, r: ['(減壓後)右側殘餘氣胸、右下肺挫傷;沒有主動脈損傷', '(After decompression) residual right pneumothorax and right lower lobe contusion; no aortic injury'], abn: 1 }]
    },
    consult: {
      gs: [{ r: ['外傷科:臨床就是張力性氣胸,不要等片子。現在就在右邊第 5 肋間做手指胸廓造口,或直接放胸管;針刺減壓常常進不到胸腔,不要當首選。他還自己呼吸,造口後要馬上接著放胸管,來不及就先蓋排氣式胸封。我馬上下來。', 'Trauma surgery: clinically this is a tension pneumothorax, so do not wait for a film. Do a finger thoracostomy in the right 5th intercostal space now, or put a chest drain straight in; needles often fail to reach the pleural cavity and should not be the first choice. He is breathing on his own, so go straight on to a chest drain after the thoracostomy, or cover it with a vented chest seal until the drain is in. I am on my way down.'] }],
      icu: [{ r: ['加護病房:胸管放好、穩定之後再評估要不要上來;多根肋骨骨折加肺挫傷,要注意止痛和呼吸。', 'ICU: once the drain is in and he is stable we will see whether he needs to come up; with several rib fractures and a lung contusion, watch his pain control and breathing.'] }]
    },
    dxOpts: ['tptx', 'hemo_shock', 'pe', 'stemi', 'asthma', 'anaphylaxis', 'dissection'],
    esc: [
      { id: 'again', ok: 1, t: ['又變喘、SpO₂ 或血壓下降 → 立刻通知醫師(胸管可能阻塞或滑脫,張力性氣胸會復發)', 'Breathless again, or a falling SpO₂ or pressure → notify the physician at once (the drain may block or dislodge and tension can recur)'] },
      { id: 'drain', ok: 1, t: ['胸管沒有水柱波動、持續大量冒氣或引流出大量血 → 通知醫師', 'No swing in the drain, a persistent large air leak or heavy bloody drainage → notify the physician'] },
      { id: 'film', ok: 0, t: ['再喘的話先照一張胸部 X 光,確定是氣胸再處理', 'If he becomes breathless again, get a chest X-ray first and treat once a pneumothorax is confirmed'] }
    ],
    nextOk: ['finger_thor', 'chest_tube', 'needle_decomp', 'o2_100', 'monitor', 'pocus'],
    sbar: ['35 歲男性,從三公尺鷹架摔下、右胸撞擊。到院呼吸 36/分、SpO₂ 84%、血壓 84/50,氣管左偏、頸靜脈怒張、右側無呼吸音。臨床診斷右側張力性氣胸,立刻做手指胸廓造口減壓,血壓 112/70、SpO₂ 96%,接著放右側胸管。X 光:右側第 5–7 肋骨骨折,肺已部分張開。需觀察胸管功能與呼吸,注意止痛;再喘或血壓下降立刻通知。',
      '35-year-old man who fell three meters from scaffolding onto his right chest. On arrival RR 36/min, SpO₂ 84%, BP 84/50, trachea deviated left, distended neck veins and no breath sounds on the right. Right tension pneumothorax diagnosed clinically and decompressed at once by finger thoracostomy, with BP 112/70 and SpO₂ 96%, followed by a right chest drain. X-ray: fractures of right ribs 5–7 with the lung partly re-expanded. Needs observation of the drain and his breathing, with attention to analgesia; notify at once for further breathlessness or a falling pressure.'],
    rules: {
      dx: { core: ['tptx'], must: ['tptx'], confirm: { or: [{ done: 'pe:chest' }, { done: 'pocus' }, { done: 'cxr' }] }, verify: { any: ['pe:chest', 'pe:heent', 'ord:pocus'] } },
      tx: [
        { l: ['立刻減壓:手指胸廓造口或直接放胸管', 'Immediate decompression: finger thoracostomy or a chest drain straight away'], w: { any: ['finger_thor', 'chest_tube', 'needle_decomp'] }, src: 'R87', ev: 'part', evn: ['急診醫師 2026-12-08 裁定:依最新版 ATLS(第 11 版),實際做法是直接做手指胸廓造口或直接放胸管。ATLS 手冊不是開放取用,原文沒有讀,所以標為部分相符。針刺減壓在本關仍算通過,但不是首選(2025 統合分析:約三成的針進不到胸腔,R85)', 'Ruling by the emergency physician on 2026-12-08: under the latest ATLS (11th edition), practice is a finger thoracostomy or a chest drain straight away. The ATLS manual is not open access and its text was not read, hence "partial match". Needle decompression still passes here but is not the first choice (2025 meta-analysis: about a third of needles fail to reach the pleural cavity, R85)'], why: ['張力性氣胸是臨床診斷;縱膈被推擠、回心血流受阻,不減壓會心跳停止', 'Tension pneumothorax is a clinical diagnosis; with the mediastinum shifted and venous return obstructed, cardiac arrest follows without decompression'] },
        { l: ['減壓後放胸管', 'Chest drain placed after decompression'], w: { done: 'chest_tube' }, src: 'R85', ev: 'part', evn: ['出自 2025 統合分析背景段落的一句話「減壓之後接著放胸管」,不是它自己的研究結論', 'From one sentence in the background of the 2025 meta-analysis, that decompression is followed by an intercostal chest drain; it is not a finding of the study itself'], why: ['手指胸廓造口或針刺都只是暫時的減壓,確定處置是胸管', 'A finger thoracostomy or a needle is only temporary decompression; the definitive treatment is a chest drain'] }
      ],
      re: [
        { l: ['減壓後重測生命徵象', 'Vital signs rechecked after decompression'], w: { re: { what: ['vit'], after: ['finger_thor', 'needle_decomp', 'chest_tube'] } }, src: 'R85', ev: 'part', evn: ['原文把針刺減壓的臨床成功定義為症狀與生命徵象改善,並報告了相當比例的失敗;沒有寫重測間隔,本關只要求減壓後至少重測一次', 'The source defines clinical success of needle decompression by improvement in symptoms and vital signs and reports a substantial failure rate; it gives no interval, and this stage asks only for one recheck after decompression'], why: ['減壓失敗並不少見(尤其是針刺):沒有改善就要重新評估、直接放胸管', 'Decompression often fails, needles especially: without improvement, reassess and go straight to a chest drain'] }
      ],
      resp: [{ w: PTOK, ok: ['improved', 'partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['icu', 'ward', 'proc'] }],
      crit: [
        { id: 'nodecomp', l: ['張力性氣胸,交班時仍沒有減壓', 'Tension pneumothorax handed over without decompression'], w: { notDone: ['finger_thor', 'needle_decomp', 'chest_tube'] }, clue: ['cxr', 'cta_chest'], ev: 'part', evn: ['急診醫師 2026-12-08 裁定依 ATLS 第 11 版處理;ATLS 手冊原文沒有讀。另有 2025 統合分析背景段落的一句話(「立刻減壓」,R85)', 'The emergency physician ruled on 2026-12-08 that the ATLS 11th edition applies; the ATLS manual itself was not read. There is also one sentence in the background of the 2025 meta-analysis ("immediate decompression", R85)'], fix: ['張力性氣胸危及生命,是臨床診斷:立刻做手指胸廓造口或直接放胸管,不要等 X 光或 CT 確認', 'Tension pneumothorax is life-threatening and a clinical diagnosis: do a finger thoracostomy or put a chest drain in at once, without waiting for an X-ray or CT to confirm it'], src: 'R87' }
      ]
    }
  };

  /* ───────────── 一床快診(急診常見病例):腳紅腫才兩天,痛到不能碰 ─────────────
     nsti:糖尿病病人的下肢壞死性軟組織感染。虛構病例,沒有病例報告當藍本。
     計分依 WSES 等五個學會 2022 年的皮膚軟組織感染臨床路徑(R86)「Necrotizing infections」一節:腫、紅、與外觀不成比例的劇痛要懷疑;
     LRINEC 分數低不能排除;診斷主要靠臨床,影像不可延誤手術;一懷疑就早期照會外科,入院 6 小時內清創;經驗性抗生素、血液培養與器官支持。
     經驗性抗生素要用後線廣效組合(急診醫師 2026-12-08 裁定:例如 meropenem 加 vancomycin),重點仍是開刀清創。原文:起始組合要廣效,涵蓋 MRSA 與革蘭氏陰性菌,並加入抑制毒素的 clindamycin 或 linezolid;ESBL 盛行的地方可用 carbapenem(含 meropenem)。
     遊戲只有一個「經驗性廣效抗生素」醫囑,所以藥物種類不計分。「水與土壤來源的壞死性感染」一節(含弧菌的抗生素選擇)沒有讀。
     遊戲設定(待急診醫師覆核):25 分鐘沒有照會外科,紅腫往上擴、血壓 78/44;輸液 10 分鐘後血壓 104/60。 */
  const NFLATE = { t: 25, not: { done: 'consult:gs' } };
  const NFFL = { since: { ids: ['fluids'], m: 10 }, not: NFLATE };
  OC.cases.nsti = {
    fam: 'misc', age: 58, sex: 'M', arrive: 'walk', cc: ['右小腿紅腫兩天,痛到不能碰', 'Two days of redness and swelling of the right calf, too painful to touch'],
    triage: { lv: 2, why: ['體溫 38.6°C、心搏 124、血壓 92/54,右小腿紅腫劇痛', 'Temperature 38.6°C, HR 124, BP 92/54, with a red, swollen, extremely painful right calf'] },
    emt: ['檢傷:58 歲男性,坐輪椅進來。右小腿前天開始紅腫,今天痛到腳不能踩地。體溫 38.6°C、血壓 92/54、心搏 124、呼吸 24/分、SpO₂ 96%。有糖尿病。血糖 268。',
      'Triage: 58-year-old man brought in by wheelchair. His right calf became red and swollen the day before yesterday and today he cannot put the foot to the ground. Temperature 38.6°C, BP 92/54, HR 124, RR 24/min, SpO₂ 96%. Diabetic. Glucose 268.'],
    course: [
      { v: { sbp: 92, dbp: 54, hr: 124, rr: 24, spo2: 96, t: 38.6, gcs: 15, pain: 10 } },
      { w: { since: { ids: ['fluids'], m: 10 } }, v: { sbp: 104, dbp: 60, hr: 112 } },
      { w: NFLATE, v: { sbp: 78, dbp: 44, hr: 136, rr: 28, gcs: 14 } }
    ],
    events: [
      { id: 'spread', w: NFLATE, alert: 1, say: ['(護理師)醫師!他腳上的紅腫半小時內又往上擴了五公分,水泡變成紫黑色,血壓剩 78/44!外科到現在都還沒有人知道這個病人。', '(Nurse) Doctor! The redness on his leg has spread another five centimeters in half an hour, the blisters have turned purple-black and his pressure is down to 78/44! Nobody in surgery knows about him yet.'] },
      { id: 'bp', w: NFFL, say: ['(護理師)輸液之後血壓 104/60、心跳 112。他還是痛得一直叫。', '(Nurse) With the fluids his pressure is 104/60 and heart rate 112. He is still crying out with the pain.'] }
    ],
    hx: [
      h('pt', 'pt', ['腳怎麼了?什麼時候開始的?', 'What happened to your leg, and when did it start?'], ['前天下午開始腳踝上面一點點紅,昨天整個小腿都腫起來,今天痛到不能碰,連被子蓋到都受不了。從來沒有這麼痛過。', 'A small red patch above the ankle the afternoon before last; yesterday the whole calf swelled, and today I cannot bear it being touched, not even by the bedsheet. I have never had pain like this.'],
        { k: 1, imp: ['兩天內快速進展,疼痛越來越劇烈:快速惡化的軟組織感染從一開始就要當壞死性感染處理', 'Rapid progression over two days with crescendo pain: a rapidly progressive soft tissue infection is treated as necrotizing from the start'] }),
      h('wound', 'pt', ['那隻腳之前有沒有受傷?', 'Was that leg injured beforehand?'], ['三天前在魚市場搬貨,腳踝被魚鰭刺了一下,只有一個小洞,沒有理它。', 'Three days ago I was shifting crates at the fish market and a fish fin pricked my ankle. It was only a tiny hole, so I ignored it.'],
        { k: 1, imp: ['小傷口也可以是壞死性感染的入口;有海鮮/海水接觸史', 'Even a minor wound can be the portal for a necrotizing infection; note the seafood and seawater exposure'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['第二型糖尿病十二年,HbA1c 9.4%,口服降血糖藥,常常漏吃。B 型肝炎帶原、肝硬化(Child-Pugh A)。沒有藥物過敏。', 'Type 2 diabetes for twelve years with an HbA1c of 9.4% on oral agents, often missed. Hepatitis B carrier with cirrhosis (Child-Pugh A). No drug allergies.'],
        { k: 1, imp: ['糖尿病與肝病都是壞死性軟組織感染的相關因子', 'Diabetes and liver disease are both associated with necrotizing soft tissue infection'] }),
      h('sx', 'pt', ['有沒有畏寒、想吐、喘、胸痛?', 'Any chills, nausea, breathlessness or chest pain?'], ['昨晚開始發冷發抖,今天早上吐了一次,全身沒力。不喘,沒有胸痛。', 'Shivering since last night, vomited once this morning and I feel weak all over. Not breathless, no chest pain.'])
    ],
    pe: {
      gen: [{ f: ['痛苦面容、冒冷汗,右腳不敢動', 'In distress and sweating, holding the right leg still'], abn: 1 }],
      heent: [{ f: ['口腔黏膜乾;鞏膜輕微泛黃', 'Dry mucous membranes; mildly icteric sclerae'], abn: 1 }],
      chest: [{ f: ['兩側呼吸音清楚', 'Clear breath sounds on both sides'] }],
      heart: [{ f: ['心搏過速、規則,沒有雜音', 'Tachycardic and regular, no murmur'], abn: 1 }],
      abd: [{ f: ['腹部柔軟,沒有壓痛', 'Soft abdomen, no tenderness'] }],
      back: [{ f: ['沒有敲痛', 'No percussion tenderness'] }],
      ext: [{ f: ['右小腿從腳踝到膝下紅腫發燙,腫脹的範圍比發紅的範圍大,硬得像木頭;輕碰就劇痛,連沒有紅的地方也痛;腳踝上方有兩顆出血性水泡、一小塊皮膚發紫;足背動脈摸得到;沒有捻髮音', 'Right calf red, hot and swollen from ankle to below the knee, with the swelling extending beyond the redness and woody hard; exquisite pain on light touch, even where the skin is not red; two hemorrhagic bullae and a small dusky patch above the ankle; pedal pulse present; no crepitus'], abn: 1, k: 1, v: 's_nsti', imp: ['腫、紅、與外觀不成比例的劇痛,加上出血性水泡與皮膚發紫:高度懷疑壞死性感染', 'Swelling, erythema and pain out of proportion, with hemorrhagic bullae and dusky skin: highly suspicious of a necrotizing infection'] }],
      neuro: [{ f: ['意識清楚;右腳背有一塊皮膚感覺變鈍', 'Alert; a patch of reduced sensation over the dorsum of the right foot'], abn: 1 }],
      skin: [{ f: ['腳踝有一個已結痂的小刺傷', 'A small scabbed puncture wound at the ankle'], abn: 1 }]
    },
    res: {
      cbc: [{ r: ['WBC 16,800(嗜中性球 88%)、Hb 13.9、血小板 98,000', 'WBC 16,800 (88% neutrophils), Hb 13.9, platelets 98,000'], abn: 1 }],
      chem: [{ r: ['Na 131、K 4.6、肌酸酐 1.5 mg/dL、血糖 248、CRP 12 mg/dL', 'Na 131, K 4.6, creatinine 1.5 mg/dL, glucose 248, CRP 12 mg/dL'], abn: 1, k: 1, imp: ['算起來 LRINEC 只有 4 分:原文明說這個分數敏感度不足,分數低不能排除壞死性感染', 'The LRINEC score comes to only 4: the source says it lacks sensitivity, and a low score does not rule out a necrotizing infection'] }],
      vbg: [{ r: ['pH 7.31、HCO₃ 17、乳酸 4.6', 'pH 7.31, HCO₃ 17, lactate 4.6'], abn: 1, k: 1, imp: ['乳酸上升加低血壓:敗血性休克', 'A raised lactate with hypotension: septic shock'] }],
      ck: [{ r: ['CK 1,240 U/L', 'CK 1,240 U/L'], abn: 1 }],
      coag: [{ r: ['INR 1.4', 'INR 1.4'], abn: 1 }],
      bcx: [{ r: ['已抽兩套,培養中', 'Two sets taken, cultures pending'] }],
      poc_glu: [{ r: ['血糖 262 mg/dL', 'Glucose 262 mg/dL'], abn: 1 }],
      pocus: [{ r: ['右小腿皮下組織呈鵝卵石樣,筋膜增厚不規則,沿筋膜有一層液體;深部靜脈可壓縮,沒有血栓', 'Cobblestoning of the subcutaneous tissue of the right calf, with a thickened, irregular fascia and a layer of fluid along it; compressible deep veins without thrombus'], abn: 1, k: 1, v: 'u_nsti', imp: ['沿筋膜的積液支持壞死性感染;但超音波不是確診工具,也不能因為等影像延誤手術', 'Fluid along the fascia supports a necrotizing infection; ultrasound is not definitive, however, and imaging must not delay surgery'] }],
      ecg: [{ r: ['竇性心搏過速 124/分', 'Sinus tachycardia 124/min'], abn: 1 }],
      cxr: [{ r: ['肺野清晰', 'Clear lung fields'] }]
    },
    consult: {
      gs: [{ r: ['外科:快速擴散、痛得不成比例、有出血性水泡又休克,這是壞死性筋膜炎,不用再排 CT 或 MRI。救他的是開刀清創,不是抗生素;抗生素、輸液、血液培養你們先做,我現在聯絡開刀房,一小時內進去清創。', 'Surgery: rapid spread, pain out of proportion, hemorrhagic bullae and shock make this necrotizing fasciitis, with no need for a CT or MRI. What saves him is surgical debridement, not antibiotics; get antibiotics, fluids and blood cultures going, and I am calling theatre now so he goes in for debridement within the hour.'] }],
      med: [{ r: ['感染科:直接用後線廣效抗生素,meropenem 加 vancomycin,再加 clindamycin 抑制毒素;他有肝硬化又被魚鰭刺到,要涵蓋創傷弧菌,再加 doxycycline(美國 CDC 建議第三代頭孢子菌素加 doxycycline;他已經用 meropenem,在這個組合上加)。培養出來再降階。重點還是盡快開刀清創,抗生素不能取代手術。', 'Infectious diseases: go straight to last-line broad-spectrum antibiotics, meropenem plus vancomycin, with clindamycin to inhibit toxins; with cirrhosis and a fish-fin injury, cover Vibrio vulnificus by adding doxycycline (the US CDC recommends a third-generation cephalosporin plus doxycycline; he is already on meropenem, so add it to that). De-escalate once cultures are back. Early surgical debridement is still the point, and antibiotics do not replace surgery.'] }],
      icu: [{ r: ['加護病房:敗血性休克,清創之後收我們這裡;輸液後血壓還是不夠就上升壓劑。', 'ICU: septic shock, so he comes to us after debridement; start a vasopressor if the pressure stays low after fluids.'] }]
    },
    dxOpts: ['nsti', 'cellulitis', 'sepsis', 'msk', 'snake_h', 'zoster', 'pe'],
    esc: [
      { id: 'spread', ok: 1, t: ['紅腫範圍擴大(用筆畫線標記)、水泡變黑或皮膚發紫 → 立刻通知醫師', 'Spreading redness beyond the marked line, blackening bullae or dusky skin → notify the physician at once'] },
      { id: 'shock', ok: 1, t: ['收縮壓 <90 或意識變差 → 立刻通知醫師', 'Systolic pressure <90 or a falling conscious level → notify the physician at once'] },
      { id: 'wait', ok: 0, t: ['先打抗生素觀察一晚,明天沒有改善再找外科', 'Give antibiotics and observe overnight, calling surgery tomorrow if there is no improvement'] }
    ],
    nextOk: ['fluids', 'abx', 'bcx', 'cbc', 'chem', 'vbg'],
    sbar: ['58 歲男性,糖尿病(HbA1c 9.4%)、B 肝肝硬化。三天前腳踝被魚鰭刺傷,右小腿紅腫兩天、快速擴大,疼痛與外觀不成比例,有出血性水泡與皮膚發紫。到院體溫 38.6°C、血壓 92/54、心搏 124;WBC 16,800、Na 131、乳酸 4.6(LRINEC 4 分,不能排除)。已抽血液培養、給後線廣效抗生素(meropenem 加 vancomycin)與輸液,血壓 104/60。外科判斷為壞死性筋膜炎,一小時內進開刀房清創,術後入加護病房。紅腫邊界已畫線。',
      '58-year-old man with diabetes (HbA1c 9.4%) and hepatitis B cirrhosis. A fish-fin puncture at the ankle three days ago, then two days of rapidly spreading redness and swelling of the right calf with pain out of proportion, hemorrhagic bullae and dusky skin. On arrival temperature 38.6°C, BP 92/54, HR 124; WBC 16,800, Na 131, lactate 4.6 (LRINEC 4, which does not exclude it). Blood cultures taken, last-line broad-spectrum antibiotics (meropenem plus vancomycin) and fluids given, BP now 104/60. Surgery judges this to be necrotizing fasciitis and he goes to theatre for debridement within the hour, then to intensive care. The margin of redness has been marked.'],
    rules: {
      dx: { core: ['nsti'], syn: ['sepsis'], must: ['nsti'], confirm: { or: [{ done: 'pe:ext' }, { done: 'pocus' }] }, verify: { any: ['pe:ext', 'ord:pocus', 'consult:gs'] } },
      tx: [
        { l: ['一懷疑就照會外科', 'Surgery consulted as soon as it is suspected'], w: { done: 'consult:gs' }, src: 'R86', why: ['原文:一旦懷疑壞死性感染,一定要早期照會外科;清創應盡快,至少在入院 6 小時內;影像不可延誤或阻礙手術', 'The source: once a necrotizing infection is suspected, early consultation with a surgeon is always warranted; debridement as soon as possible and at least within 6 hours of admission; imaging must neither delay nor deter surgery'] },
        { l: ['後線廣效抗生素(例如 meropenem 加 vancomycin)', 'Last-line broad-spectrum antibiotics (meropenem plus vancomycin, for example)'], w: { done: 'abx' }, src: 'R86', why: ['原文:無法排除多重菌種感染,起始要用積極的廣效組合,涵蓋革蘭氏陽性(含 MRSA)、革蘭氏陰性與厭氧菌,並加入抑制毒素的 clindamycin 或 linezolid;ESBL 盛行的地方用 carbapenem(含 meropenem)。抗生素不能取代清創', 'The source: as a polymicrobial infection cannot be excluded, start an aggressive broad-spectrum regimen covering Gram-positive (including MRSA), Gram-negative and anaerobic organisms, with clindamycin or linezolid to inhibit toxins; carbapenems, meropenem included, where ESBL producers are prevalent. Antibiotics do not replace debridement'] },
        { l: ['抽血液培養', 'Blood cultures taken'], w: { done: 'bcx' }, src: 'R86', why: ['原文:清創時的深部檢體加上血液培養,多數病例可以找出致病菌', 'The source: deep samples at debridement together with blood cultures identify the causative pathogens in most cases'] },
        { l: ['休克:輸液復甦', 'Shock: fluid resuscitation'], w: { done: 'fluids' }, src: 'R86', ev: 'part', evn: ['原文只寫「復甦、(器官)支持措施與重症評估是必要的」,沒有寫輸液的量或種類', 'The source says only that resuscitation, organ supportive measures and critical care evaluation are necessary, without fluid volumes or types'], why: ['血壓 92/54、乳酸 4.6:敗血性休克', 'A pressure of 92/54 with a lactate of 4.6: septic shock'] }
      ],
      re: [
        { l: ['輸液後重測生命徵象', 'Vital signs rechecked after fluids'], w: { re: { what: ['vit'], after: ['fluids'] } }, src: 'R86', ev: 'part', evn: ['原文是「臨床狀況可能在幾小時內很快惡化」;沒有寫重測間隔,本關只要求輸液後至少重測一次', 'The source says the clinical picture may worsen very quickly, sometimes within a few hours; it gives no interval, and this stage asks only for one recheck after fluids'], why: ['惡化得很快:血壓和紅腫範圍都要追', 'It worsens fast: follow both the pressure and the margin of redness'] }
      ],
      resp: [{ w: NFLATE, ok: ['worse'] }, { w: NFFL, ok: ['improved', 'partial'] }, { ok: ['partial', 'worse', 'na'] }],
      dispo: [{ ok: ['proc', 'icu'] }],
      crit: [
        { id: 'nosurg', l: ['懷疑壞死性軟組織感染,交班時仍沒有照會外科', 'Suspected necrotizing soft tissue infection handed over without a surgical consultation'], w: { not: { done: 'consult:gs' } }, clue: ['chem', 'pocus'], fix: ['WSES 2022 臨床路徑:一旦懷疑壞死性感染,一定要早期照會外科;延遲診斷或延遲手術明確增加死亡率,6 小時內清創的死亡率 19%、超過 6 小時 32%。LRINEC 分數低不能排除', 'WSES 2022 pathway: once a necrotizing infection is suspected, early consultation with a surgeon is always warranted; delayed diagnosis or surgery clearly increases mortality, at 19% with debridement within 6 hours against 32% beyond it. A low LRINEC score does not rule it out'], src: 'R86' },
        { id: 'home', l: ['當成蜂窩性組織炎,開口服抗生素返家', 'Treated as cellulitis and sent home on oral antibiotics'], w: { dispo: 'home' }, fix: ['WSES 2022 臨床路徑:多數壞死性感染一開始被診斷成蜂窩性組織炎;腫、紅、與外觀不成比例的劇痛要懷疑,快速惡化的軟組織感染從一開始就當壞死性感染處理', 'WSES 2022 pathway: most necrotizing infections are first diagnosed as cellulitis; the triad of swelling, erythema and disproportionately severe pain should raise suspicion, and a rapidly progressive soft tissue infection is treated as necrotizing from the beginning'], src: 'R86' }
      ]
    }
  };

  /* ───────────── 一床快診(急診常見病例):半夜突然喘到坐起來 ─────────────
     ahf_apo:高血壓病人的急性心因性肺水腫,合併呼吸衰竭。虛構病例,沒有病例報告當藍本。
     計分依 2025 年一篇比較五份急性心衰竭指引的回顧(R88,義大利急診醫師工作小組)。這篇把 ESC 2021、AHA 2022、NICE、CCS 2017、ACEP 2022 的原句逐條並列;
     本關用到的是它引述的三句:SpO₂ <90% 給氧(ESC,I C)、呼吸窘迫(呼吸 >25/分、SpO₂ <90%)盡早用非侵襲性正壓通氣(ESC,IIa B)、有體液過多就給靜脈 loop 利尿劑(ESC,I C)。
     五份指引的原文都沒有讀。這篇回顧沒有討論血管擴張劑。
     急診醫師 2026-12-08 裁定:nitroglycerin 要計分。依據是 2025 年一篇高劑量對低劑量靜脈 nitroglycerin 的統合分析(R90,4 篇研究、185 位 SCAPE 病人);它比的是劑量,不是「給或不給」,
     而且它在前言指出 ESC 2021 把血管擴張劑的建議等級從 IIa 降到 IIb,所以這條規則標為部分相符;劑量寫在醫囑備註,不計分。
     遊戲設定(待急診醫師覆核):15 分鐘沒上非侵襲性正壓通氣,SpO₂ 80%、呼吸 40/分;上機 5 分鐘後 SpO₂ 95%、呼吸 24/分、血壓 162/94。 */
  Object.assign(OC.REFS, {
    R88: ['Falsetti L, Guerrieri E, Zaccone V, et al. A comparison of different guidelines for the treatment of acute heart failure and their extensibility to emergency departments: a critical reappraisal. J Clin Med 2025;14(10):3522. doi:10.3390/jcm14103522 (PMC12112131)', '2025'],
    R90: ['Pramudyo M, Kamarullah W, Pranata R, et al. Low-dose versus high-dose intravenous nitroglycerin in the treatment of sympathetic crashing acute pulmonary oedema: a systematic review and meta-analysis. BMJ Open 2025;15(6):e099142. doi:10.1136/bmjopen-2025-099142 (PMC12161411)', '2025'],
    R89: ['Ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the world society of emergency surgery ASBO working group. World J Emerg Surg 2018;13:24. doi:10.1186/s13017-018-0185-2 (PMC6006983)', '2018']
  });
  Object.assign(OC.ORD, {
    diuretic: o(['靜脈 loop 利尿劑(furosemide)', 'IV loop diuretic (furosemide)'], 'tx', 2, 0),
    ntg_iv: o(['靜脈 nitroglycerin 持續輸注', 'IV nitroglycerin infusion'], 'tx', 3, 0, null, ['2025 統合分析:起始 ≥100 mcg/min 算高劑量,<100 mcg/min 算低劑量;高劑量組較少需要機械通氣、症狀緩解較快,兩組都沒有低血壓。收縮壓 <90 mmHg 就停', '2025 meta-analysis: a starting rate of ≥100 mcg/min counts as high dose and <100 mcg/min as low dose; the high-dose group needed mechanical ventilation less often and improved faster, with no hypotension in either group. Stop if the systolic pressure falls below 90 mmHg'], 'R90'),
    bnp: o(['NT-proBNP', 'NT-proBNP'], 'lab', 3, 30, ['NT-proBNP 85 pg/mL', 'NT-proBNP 85 pg/mL']),
    ng_tube: o(['鼻胃管減壓', 'Nasogastric tube decompression'], 'tx', 5, 0)
  });

  const HFLATE = { t: 15, notDone: ['niv', 'intubate'] };
  const HFO2 = { since: { ids: ['o2', 'o2_100'], m: 3 }, notDone: ['niv', 'intubate'] };
  const HFOK = { since: { ids: ['niv'], m: 5 } };
  OC.cases.ahf_apo = {
    fam: 'cp', age: 72, sex: 'F', arrive: '119', cc: ['半夜突然喘到坐起來,不能躺', 'Woke in the night suddenly breathless, unable to lie down'],
    triage: { lv: 1, why: ['呼吸 34/分、SpO₂ 84%、血壓 198/112', 'RR 34/min, SpO₂ 84%, BP 198/112'] },
    emt: ['119 交班:72 歲女性,凌晨睡到一半突然喘醒,坐在床邊喘、講不出完整的句子。到場時 SpO₂ 82%,給面罩氧氣後 84%,血壓 198/112、心搏 118、呼吸 34/分。咳出粉紅色泡沫痰。有高血壓。',
      'EMS handover: 72-year-old woman who woke in the early hours suddenly breathless, sitting on the edge of the bed and unable to finish a sentence. SpO₂ 82% on our arrival and 84% on a mask, BP 198/112, HR 118, RR 34/min. Coughing up pink frothy sputum. She has hypertension.'],
    course: [
      { v: { sbp: 198, dbp: 112, hr: 118, rr: 34, spo2: 84, t: 36.4, gcs: 15, pain: 0 } },
      { w: HFO2, v: { spo2: 89, rr: 32 } },
      { w: HFLATE, v: { sbp: 204, dbp: 118, hr: 128, rr: 40, spo2: 80, gcs: 13 } },
      { w: HFOK, v: { sbp: 162, dbp: 94, hr: 100, rr: 24, spo2: 95, gcs: 15 } }
    ],
    events: [
      { id: 'tire', w: HFLATE, alert: 1, say: ['(護理師)醫師!她 SpO₂ 掉到 80%、呼吸 40 下,開始點頭式呼吸,叫她反應變慢了!只靠面罩撐不住。', '(Nurse) Doctor! Her SpO₂ is down to 80% with a rate of 40, she is head-bobbing and slower to respond! The mask alone is not holding her.'] },
      { id: 'better', w: HFOK, say: ['(護理師)正壓呼吸器戴上之後 SpO₂ 95%、呼吸 24 下、血壓 162/94。她說比較吸得到氣了。', '(Nurse) On the ventilator mask her SpO₂ is 95%, rate 24 and pressure 162/94. She says she can get her breath now.'] }
    ],
    hx: [
      h('pt', 'pt', ['怎麼了?什麼時候開始喘的?', 'What happened? When did the breathlessness start?'], ['(一次只能講幾個字)睡到……半夜……突然……喘……躺不下去……', '(A few words at a time) Asleep… middle of the night… suddenly… cannot breathe… cannot lie down…'],
        { k: 1, imp: ['夜間突發、不能平躺的呼吸困難:要想到急性肺水腫', 'Sudden nocturnal breathlessness with orthopnea: think of acute pulmonary edema'] }),
      h('fam', 'fam', ['(女兒)她最近幾天有什麼不一樣?', '(Daughter) Has anything been different over the last few days?'], ['這個禮拜腳比較腫,晚上要墊兩個枕頭才睡得著。前天去吃喜酒,吃得很鹹。血壓藥這幾天好像沒有按時吃。', 'Her legs have been more swollen this week and she has needed two pillows to sleep. She went to a wedding banquet the day before yesterday and ate a lot of salty food. I do not think she has taken her blood pressure tablets regularly these few days.'],
        { k: 1, imp: ['腳腫、端坐呼吸、高鹽飲食加上漏吃藥:體液過多的誘因', 'Leg swelling, orthopnea, a salt load and missed tablets: triggers for fluid overload'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['高血壓二十年、第二型糖尿病、慢性腎臟病第 3 期。去年心臟超音波:左心室肥厚,射出分率 55%。用藥:amlodipine、valsartan、metformin。沒有藥物過敏。', 'Hypertension for twenty years, type 2 diabetes and stage 3 chronic kidney disease. Echocardiogram last year: left ventricular hypertrophy with an ejection fraction of 55%. Medication: amlodipine, valsartan, metformin. No drug allergies.']),
      h('cp', 'pt', ['有沒有胸痛、發燒、咳黃痰?', 'Any chest pain, fever or yellow sputum?'], ['(搖頭)沒有……胸痛……沒有發燒……', '(Shakes her head) No… chest pain… no fever…'])
    ],
    pe: {
      gen: [{ f: ['端坐、極度呼吸困難、冒冷汗,講話只能幾個字', 'Sitting upright in extreme respiratory distress, sweating, speaking a few words at a time'], abn: 1 }],
      heent: [{ f: ['頸靜脈怒張;嘴唇發紺', 'Distended neck veins; cyanosed lips'], abn: 1, k: 1, imp: ['頸靜脈怒張:右心充填壓上升,支持心衰竭', 'Distended neck veins: raised right-sided filling pressure, supporting heart failure'] }],
      chest: [{ f: ['兩側肺野從下到上都是濕囉音,合併少許哮鳴;使用呼吸輔助肌', 'Crackles throughout both lungs from the bases upward, with a little wheeze; accessory muscles in use'], abn: 1, k: 1, imp: ['兩側瀰漫性濕囉音加粉紅色泡沫痰:急性肺水腫。哮鳴不代表是氣喘', 'Diffuse bilateral crackles with pink frothy sputum: acute pulmonary edema. The wheeze does not make it asthma'] }],
      heart: [{ f: ['心搏過速、規則;聽到第三心音', 'Tachycardic and regular; a third heart sound is heard'], abn: 1 }],
      abd: [{ f: ['腹部柔軟,沒有壓痛', 'Soft abdomen, no tenderness'] }],
      back: [{ f: ['沒有敲痛', 'No percussion tenderness'] }],
      ext: [{ f: ['兩側小腿凹陷性水腫;四肢濕冷', 'Pitting edema of both calves; cold, clammy limbs'], abn: 1 }],
      neuro: [{ f: ['意識清楚,焦躁;四肢都會動', 'Alert but agitated; all four limbs move'], abn: 1 }],
      skin: [{ f: ['沒有皮疹或蕁麻疹', 'No rash or urticaria'] }]
    },
    res: {
      pocus: [{ r: ['兩側肺野瀰漫性 B-lines;下腔靜脈擴張、不隨呼吸塌陷;左心室肥厚、收縮還可以;沒有心包膜積液', 'Diffuse B-lines over both lungs; a dilated inferior vena cava that does not collapse with breathing; left ventricular hypertrophy with fair contraction; no pericardial effusion'], abn: 1, k: 1, v: 'u_apo', imp: ['兩側瀰漫性 B-lines 加下腔靜脈擴張:肺水腫合併體液過多', 'Diffuse bilateral B-lines with a dilated vena cava: pulmonary edema with fluid overload'] }],
      cxr: [{ r: ['兩側肺門周圍蝶翼狀浸潤、Kerley B lines、兩側少量肋膜積液;心臟擴大', 'Bilateral perihilar butterfly infiltrates, Kerley B lines and small bilateral pleural effusions; cardiomegaly'], abn: 1, k: 1, imp: ['典型的肺水腫', 'Typical pulmonary edema'] }],
      ecg: [{ r: ['竇性心搏過速 118/分,左心室肥厚合併 strain;沒有 ST 段上升', 'Sinus tachycardia 118/min with left ventricular hypertrophy and strain; no ST elevation'], abn: 1 }],
      vbg: [{ r: ['pH 7.28、pCO₂ 52、HCO₃ 24、乳酸 2.8', 'pH 7.28, pCO₂ 52, HCO₃ 24, lactate 2.8'], abn: 1, k: 1, imp: ['酸血症合併二氧化碳上升:已經累了,需要正壓通氣', 'Acidemia with a rising CO₂: she is tiring and needs positive pressure ventilation'] }],
      bnp: [{ r: ['NT-proBNP 8,640 pg/mL', 'NT-proBNP 8,640 pg/mL'], abn: 1 }],
      trop: [{ r: ['高敏感度 troponin I 38 ng/L(參考值 <16)', 'High-sensitivity troponin I 38 ng/L (reference <16)'], abn: 1 }],
      cbc: [{ r: ['WBC 9,800、Hb 11.2、血小板 232,000', 'WBC 9,800, Hb 11.2, platelets 232,000'], abn: 1 }],
      chem: [{ r: ['Na 136、K 4.4、肌酸酐 1.6 mg/dL、血糖 212', 'Na 136, K 4.4, creatinine 1.6 mg/dL, glucose 212'], abn: 1 }]
    },
    consult: {
      cv: [{ r: ['心臟科:高血壓加上吃太鹹、漏吃藥引起的急性肺水腫。先把正壓呼吸器戴上,靜脈 furosemide 給下去;血壓這麼高,nitroglycerin 可以滴。troponin 三小時後再追一次,穩定後收加護病房。', 'Cardiology: acute pulmonary edema from hypertension with a salt load and missed tablets. Get her onto the ventilator mask and give IV furosemide; with a pressure this high a nitroglycerin infusion is reasonable. Repeat the troponin in three hours and admit to intensive care once she is stable.'] }],
      icu: [{ r: ['加護病房:正壓呼吸器戴上、有改善就可以上來;越來越累或意識變差就直接插管。', 'ICU: once she is on the ventilator mask and improving she can come up; if she tires further or her conscious level falls, intubate.'] }]
    },
    dxOpts: ['chf', 'pneumonia', 'copd', 'asthma', 'pe', 'stemi', 'anaphylaxis'],
    esc: [
      { id: 'tire', ok: 1, t: ['SpO₂ <90%、呼吸越來越費力或意識變差 → 立刻通知醫師(可能需要插管)', 'SpO₂ <90%, increasing work of breathing or a falling conscious level → notify the physician at once (she may need intubation)'] },
      { id: 'urine', ok: 1, t: ['利尿劑後兩小時尿量很少,或血壓掉到收縮壓 <100 → 通知醫師', 'Little urine two hours after the diuretic, or a systolic pressure falling below 100 → notify the physician'] },
      { id: 'flat', ok: 0, t: ['戴上呼吸器後讓她平躺休息,氧氣可以先拿掉', 'Once she is on the ventilator mask let her lie flat to rest, and the oxygen can come off'] }
    ],
    nextOk: ['niv', 'o2_100', 'o2', 'ntg_iv', 'diuretic', 'monitor', 'ecg', 'pocus'],
    sbar: ['72 歲女性,高血壓、糖尿病、慢性腎臟病第 3 期。半夜突發呼吸困難、端坐呼吸,咳粉紅色泡沫痰。到院呼吸 34/分、SpO₂ 84%、血壓 198/112,兩側濕囉音、頸靜脈怒張、腳腫。超音波兩側瀰漫性 B-lines;心電圖無 ST 段上升;NT-proBNP 8,640。診斷急性心因性肺水腫合併呼吸衰竭,已上非侵襲性正壓通氣、給靜脈 nitroglycerin 與 furosemide,SpO₂ 95%、呼吸 24/分、血壓 162/94。troponin 38,三小時後要再追。需追蹤尿量、血壓與呼吸;越來越累要插管。',
      '72-year-old woman with hypertension, diabetes and stage 3 chronic kidney disease. Sudden nocturnal breathlessness and orthopnea with pink frothy sputum. On arrival RR 34/min, SpO₂ 84%, BP 198/112, with bilateral crackles, distended neck veins and leg edema. Ultrasound shows diffuse bilateral B-lines; ECG without ST elevation; NT-proBNP 8,640. Acute cardiogenic pulmonary edema with respiratory failure, now on noninvasive ventilation with IV nitroglycerin and furosemide given: SpO₂ 95%, RR 24/min, BP 162/94. Troponin 38, to be repeated in three hours. Follow urine output, pressure and breathing; intubate if she tires.'],
    rules: {
      dx: { core: ['chf'], must: ['chf'], confirm: { or: [{ done: 'pe:chest' }, { done: 'pocus' }, { done: 'cxr' }] }, verify: { any: ['pe:chest', 'ord:pocus', 'ord:cxr'] } },
      tx: [
        { l: ['SpO₂ <90%:給氧', 'SpO₂ <90%: oxygen'], w: { any: ['o2', 'o2_100', 'niv', 'intubate'] }, src: 'R88', why: ['回顧引述 ESC 2021 原句:SpO₂ <90% 或 PaO₂ <60 mmHg 的病人建議給氧以矯正低血氧(I C);沒有低血氧的病人不要常規給氧', 'The review quotes ESC 2021: oxygen is recommended in patients with SpO₂ <90% or PaO₂ <60 mmHg to correct hypoxemia (I C); it should not be used routinely in non-hypoxemic patients'] },
        { l: ['呼吸窘迫:盡早用非侵襲性正壓通氣', 'Respiratory distress: early noninvasive ventilation'], w: { any: ['niv', 'intubate'] }, src: 'R88', why: ['回顧引述 ESC 2021 原句:呼吸窘迫(呼吸 >25/分、SpO₂ <90%)應考慮非侵襲性正壓通氣,並盡早開始,以減輕呼吸窘迫、降低插管率(IIa B)。回顧的結論:有呼吸衰竭的急性心衰竭都應盡早開始 CPAP 或 NIV,沒有呼吸衰竭的不要常規使用', 'The review quotes ESC 2021: noninvasive positive pressure ventilation should be considered in respiratory distress (RR >25/min, SpO₂ <90%) and started as soon as possible to decrease distress and reduce intubation (IIa B). Its own conclusion: CPAP or NIV should be started early in all acute heart failure with respiratory failure, and not routinely without it'] },
        { l: ['體液過多:靜脈 loop 利尿劑', 'Fluid overload: IV loop diuretic'], w: { done: 'diuretic' }, src: 'R88', why: ['回顧引述 ESC 2021 原句:有體液過多症狀或徵象的急性心衰竭病人,建議給靜脈 loop 利尿劑以改善症狀(I C);AHA、NICE、CCS 的建議一致。劑量各指引不同,本關不計分', 'The review quotes ESC 2021: IV loop diuretics are recommended for all patients with acute heart failure and signs or symptoms of fluid overload to improve symptoms (I C); AHA, NICE and CCS agree. The guidelines differ on dose, which is not scored here'] },
        { l: ['血壓很高的肺水腫:靜脈 nitroglycerin', 'Pulmonary edema with a very high pressure: IV nitroglycerin'], w: { any: ['ntg_iv', 'ntg'] }, src: 'R90', ev: 'part', evn: ['急診醫師 2026-12-08 裁定要計分。這篇統合分析比的是高劑量對低劑量,不是「給或不給」;它在前言指出 ESC 2021 把血壓偏高的急性心衰竭使用靜脈血管擴張劑的建議等級從 IIa 降到 IIb,所以標為部分相符。本關舌下或靜脈都算,劑量不計分', 'The emergency physician ruled on 2026-12-08 that this is scored. The meta-analysis compares high with low doses rather than treatment with none, and its introduction notes that ESC 2021 lowered intravenous vasodilators in acute heart failure with raised pressure from class IIa to IIb, hence "partial match". Sublingual or intravenous both count here and the dose is not scored'], why: ['原文:SCAPE(收縮壓 ≥160、呼吸 ≥30/分、6 小時內突發)是後負荷驟升、體液重新分布到肺,不一定是體液過多;nitroglycerin 降低前負荷,高劑量還能降低後負荷。高劑量組需要機械通氣的風險較低(RR 0.31),6 小時內症狀緩解較多', 'The source: SCAPE (systolic pressure ≥160, RR ≥30/min, onset within 6 hours) is an abrupt rise in afterload with fluid redistributed to the lungs, not necessarily fluid overload; nitroglycerin reduces preload and, at high doses, afterload. The high-dose group had a lower risk of mechanical ventilation (RR 0.31) and more symptom resolution within 6 hours'] }
      ],
      re: [
        { l: ['上呼吸器或給利尿劑後重測生命徵象', 'Vital signs rechecked after ventilation or the diuretic'], w: { re: { what: ['vit'], after: ['niv', 'diuretic', 'intubate'] } }, src: 'R88', ev: 'part', evn: ['回顧引述的原句是「氧氣或非侵襲性通氣之下呼吸衰竭仍持續惡化就插管」(ESC,I C),以及依利尿反應調整劑量;沒有寫重測間隔,本關只要求處置後至少重測一次', 'The quoted statements are that intubation is recommended for progressive respiratory failure persisting despite oxygen or noninvasive ventilation (ESC, I C) and that the dose is adjusted to the diuretic response; no interval is given, and this stage asks only for one recheck after treatment'], why: ['沒有改善就要升階到插管;利尿反應不夠要加量', 'Without improvement, escalate to intubation; an inadequate diuretic response needs a higher dose'] }
      ],
      resp: [{ w: HFLATE, ok: ['worse'] }, { w: HFOK, ok: ['improved', 'partial'] }, { ok: ['partial', 'worse', 'na'] }],
      dispo: [{ ok: ['icu', 'ward'] }],
      crit: [
        { id: 'noo2', l: ['SpO₂ 84% 的肺水腫,交班時沒有給氧也沒有通氣支持', 'Pulmonary edema with an SpO₂ of 84% handed over without oxygen or ventilatory support'], w: { notDone: ['o2', 'o2_100', 'niv', 'intubate', 'bvm'] }, clue: ['vbg', 'cxr'], fix: ['2025 回顧引述 ESC 2021:SpO₂ <90% 建議給氧;呼吸 >25/分、SpO₂ <90% 的呼吸窘迫應盡早開始非侵襲性正壓通氣', 'The 2025 review quoting ESC 2021: oxygen is recommended for an SpO₂ <90%, and noninvasive ventilation should be started as soon as possible for respiratory distress with RR >25/min and SpO₂ <90%'], src: 'R88' },
        { id: 'home', l: ['讓急性肺水腫合併呼吸衰竭的病人返家', 'A patient with acute pulmonary edema and respiratory failure sent home'], w: { dispo: 'home' }, ev: 'part', evn: ['回顧沒有直接寫「不可返家」;依據是它引述的給氧、非侵襲性通氣與插管適應症(病人符合呼吸衰竭)', 'The review does not say "do not discharge" in so many words; this rests on the quoted indications for oxygen, noninvasive ventilation and intubation, which this patient with respiratory failure meets'], fix: ['呼吸 34/分、SpO₂ 84% 是呼吸衰竭:需要通氣支持、利尿與住院監測', 'A rate of 34/min with an SpO₂ of 84% is respiratory failure: she needs ventilatory support, diuresis and inpatient monitoring'], src: 'R88' }
      ]
    }
  };

  /* ───────────── 一床快診(急診常見病例):肚子一陣一陣絞痛,吐了一整天 ─────────────
     sbo_adh:開過腹部手術的病人,沾黏性小腸阻塞,沒有絞扼徵象。虛構病例,沒有病例報告當藍本。
     計分依 WSES 的 Bologna 指引 2017 年更新版(R89):非手術治療的基礎是禁食與鼻胃管(或長管)減壓,加上輸液、矯正電解質(低血鉀常見,要補);
     CT 是首選影像,用來排除其他原因並評估要不要緊急手術;沒有腹膜炎、絞扼或缺血徵象就先試非手術治療(72 小時內安全)。
     陷阱:不完全阻塞可以有水瀉,會被當成腸胃炎(原文明寫);延遲診斷佔沾黏性腸阻塞醫療糾紛的 70%。
     水溶性顯影劑(24 小時後追 X 光)只寫在外科會診回覆裡,不計分。
     遊戲設定(待急診醫師覆核):30 分鐘沒放鼻胃管,大量嘔吐、SpO₂ 92%;輸液 10 分鐘後血壓 118/70、心搏 96。 */
  const SBLATE = { t: 30, notDone: ['ng_tube'] };
  const SBFL = { since: { ids: ['fluids'], m: 10 } };
  const SBNG = { since: { ids: ['ng_tube'], m: 3 } };
  OC.cases.sbo_adh = {
    fam: 'abd', age: 68, sex: 'M', arrive: 'walk', cc: ['肚子一陣一陣絞痛,吐了一整天', 'Cramping abdominal pain in waves, vomiting all day'],
    triage: { lv: 2, why: ['心搏 112、血壓 104/62,腹脹、持續嘔吐', 'HR 112, BP 104/62, with a distended abdomen and persistent vomiting'] },
    emt: ['檢傷:68 歲男性,家人扶著走進來。昨天晚上開始肚子一陣一陣絞痛,今天吐了六、七次,肚子越來越脹。體溫 37.2°C、血壓 104/62、心搏 112、呼吸 20/分、SpO₂ 97%。肚子上有一條直的舊手術疤。',
      'Triage: 68-year-old man who walked in supported by family. Cramping abdominal pain in waves since last night, six or seven vomits today and increasing distension. Temperature 37.2°C, BP 104/62, HR 112, RR 20/min, SpO₂ 97%. An old vertical surgical scar on the abdomen.'],
    course: [
      { v: { sbp: 104, dbp: 62, hr: 112, rr: 20, spo2: 97, t: 37.2, gcs: 15, pain: 7 } },
      { w: SBFL, v: { sbp: 118, dbp: 70, hr: 96 } },
      { w: SBNG, v: { pain: 4 } },
      { w: SBLATE, v: { hr: 120, rr: 26, spo2: 92 } }
    ],
    events: [
      { id: 'vomit', w: SBLATE, alert: 1, say: ['(護理師)醫師!他剛剛又吐了一大盆,墨綠色、有糞臭味,吐完一直嗆咳,SpO₂ 掉到 92%!肚子比剛來的時候更脹。', '(Nurse) Doctor! He has just vomited a whole basin of dark green, foul-smelling fluid and has been coughing and spluttering since, with his SpO₂ down to 92%! His abdomen is more distended than when he arrived.'] },
      { id: 'drain', w: SBNG, say: ['(護理師)鼻胃管放好了,一下子引流出 800 mL 墨綠色的液體。他說肚子沒有那麼脹了。', '(Nurse) The nasogastric tube is in and 800 mL of dark green fluid drained straight away. He says his abdomen feels less tight.'] }
    ],
    hx: [
      h('pt', 'pt', ['肚子怎麼痛?吐的是什麼?', 'What is the pain like, and what have you been bringing up?'], ['一陣一陣的絞痛,痛起來整個肚子都在滾,過幾分鐘又好一點。一開始吐吃的東西,後來吐黃綠色的苦水。', 'It comes in waves of cramping with the whole abdomen churning, then eases after a few minutes. At first I brought up food, and later bitter yellow-green fluid.'],
        { k: 1, imp: ['陣發性絞痛加膽汁性嘔吐:要想到腸阻塞', 'Colicky pain with bilious vomiting: think of bowel obstruction'] }),
      h('stool', 'pt', ['有沒有排便、放屁?', 'Have you opened your bowels or passed wind?'], ['昨天下午拉了兩次水水的,量不多。從昨天晚上到現在都沒有放屁,也沒有大便。', 'Two small watery stools yesterday afternoon. Since last night I have not passed any wind or stool.'],
        { k: 1, imp: ['不完全阻塞或阻塞早期可以有水瀉,不要因此當成腸胃炎;之後不排氣才是重點', 'Watery stool can occur in incomplete or early obstruction and should not lead to a label of gastroenteritis; the absence of flatus since then is the point'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['六年前因大腸癌做右半結腸切除(開腹手術),之後沒有復發。三年前因為腸沾黏阻塞住院一次,沒有開刀就好了。高血壓,用藥:amlodipine。沒有藥物過敏。', 'Open right hemicolectomy for colon cancer six years ago, with no recurrence. One admission three years ago for adhesive bowel obstruction that settled without surgery. Hypertension on amlodipine. No drug allergies.'],
        { k: 1, imp: ['開腹手術史加上以前發生過:沾黏性小腸阻塞的可能性最高', 'Previous open surgery and an earlier episode: adhesive small bowel obstruction is the most likely cause'] }),
      h('sx', 'pt', ['有沒有發燒、痛到不能動,或大便有血?', 'Any fever, pain so bad you cannot move, or blood in the stool?'], ['沒有發燒。痛是一陣一陣的,不痛的時候還可以翻身。沒有血便。嘴巴很乾,今天幾乎沒有尿。', 'No fever. The pain comes and goes, and between waves I can still turn over. No blood in the stool. My mouth is very dry and I have passed almost no urine today.'])
    ],
    pe: {
      gen: [{ f: ['痛的時候縮著身體;嘴唇乾裂', 'Curls up with each wave of pain; dry, cracked lips'], abn: 1 }],
      heent: [{ f: ['口腔黏膜很乾;眼窩凹陷', 'Very dry mucous membranes; sunken eyes'], abn: 1 }],
      chest: [{ f: ['兩側呼吸音清楚', 'Clear breath sounds on both sides'] }],
      heart: [{ f: ['心搏過速、規則,沒有雜音', 'Tachycardic and regular, no murmur'], abn: 1 }],
      abd: [{ f: ['腹部明顯鼓脹,叩診鼓音;腸音亢進、有高頻金屬音;瀰漫性輕壓痛,沒有反彈痛或肌肉僵硬;正中有開腹手術疤;兩側鼠蹊與疤痕處都沒有摸到疝氣', 'Markedly distended and tympanitic abdomen; hyperactive, high-pitched tinkling bowel sounds; mild diffuse tenderness without rebound or rigidity; a midline laparotomy scar; no hernia at either groin or along the scar'], abn: 1, k: 1, imp: ['腹脹、腸音亢進、有手術疤:機械性小腸阻塞。沒有腹膜炎徵象,但理學檢查找絞扼的敏感度不到五成,不能只靠它', 'Distension, hyperactive bowel sounds and a surgical scar: mechanical small bowel obstruction. There are no peritoneal signs, but examination detects strangulation less than half the time and cannot be relied on alone'] }],
      back: [{ f: ['兩側腰部沒有敲痛', 'No flank percussion tenderness'] }],
      ext: [{ f: ['皮膚彈性差;微血管回填 3 秒', 'Poor skin turgor; capillary refill 3 seconds'], abn: 1 }],
      neuro: [{ f: ['意識清楚', 'Alert'] }],
      skin: [{ f: ['沒有黃疸或皮疹', 'No jaundice or rash'] }]
    },
    res: {
      ct_abd: [{ r: ['小腸擴張(最寬 4.2 公分)、有液氣界面;右下腹舊手術處附近有一個移行點,遠端小腸與大腸塌陷;沒有封閉環、沒有腸壁顯影不良、沒有腹內游離氣體或游離液體', 'Dilated small bowel (up to 4.2 cm) with air-fluid levels; a transition point in the right lower abdomen near the previous operative site, with collapsed distal small bowel and colon; no closed loop, no reduced bowel wall enhancement, and no free air or free fluid'], abn: 1, k: 1, imp: ['有移行點的小腸阻塞;沒有封閉環或缺血徵象,可以先試非手術治療', 'Small bowel obstruction with a transition point; without a closed loop or signs of ischemia, a trial of non-operative management is appropriate'] }],
      xr_abd: [{ r: ['多處小腸擴張與階梯狀液氣界面;大腸幾乎沒有氣體', 'Multiple dilated small bowel loops with stepladder air-fluid levels; almost no gas in the colon'], abn: 1 }],
      pocus: [{ r: ['小腸擴張、充滿液體,腸內容物來回擺動;沒有游離液體;下腔靜脈扁塌', 'Dilated, fluid-filled small bowel with to-and-fro movement of contents; no free fluid; a collapsed inferior vena cava'], abn: 1 }],
      cbc: [{ r: ['WBC 11,800、Hb 16.2、血小板 286,000', 'WBC 11,800, Hb 16.2, platelets 286,000'], abn: 1 }],
      chem: [{ r: ['Na 132、K 3.0、Cl 90、BUN 42、肌酸酐 1.7 mg/dL(半年前 0.9)、CRP 2.4 mg/dL、lipase 正常', 'Na 132, K 3.0, Cl 90, BUN 42, creatinine 1.7 mg/dL (0.9 six months ago), CRP 2.4 mg/dL, normal lipase'], abn: 1, k: 1, imp: ['低血鉀加急性腎損傷:嘔吐造成的脫水與電解質流失,要輸液、補鉀', 'Hypokalemia with acute kidney injury: dehydration and electrolyte loss from vomiting, needing fluids and potassium'] }],
      vbg: [{ r: ['pH 7.47、HCO₃ 31、乳酸 1.8', 'pH 7.47, HCO₃ 31, lactate 1.8'], abn: 1, k: 1, imp: ['嘔吐造成的代謝性鹼中毒;乳酸正常,目前沒有缺血的證據', 'Metabolic alkalosis from vomiting; a normal lactate gives no evidence of ischemia for now'] }],
      ecg: [{ r: ['竇性心搏過速 112/分,有 U 波', 'Sinus tachycardia 112/min with U waves'], abn: 1 }],
      cxr: [{ r: ['肺野清晰;橫膈下沒有游離氣體', 'Clear lung fields; no free air under the diaphragm'] }]
    },
    consult: {
      gs: [{ r: ['外科:沾黏性小腸阻塞,CT 沒有封閉環、沒有缺血,先不開刀。禁食、鼻胃管減壓、輸液、把鉀補起來,收我們病房。我會從鼻胃管灌水溶性顯影劑,24 小時後照一張 X 光看顯影劑有沒有到大腸。肚子變硬、發燒、乳酸上升或痛變成持續性,馬上叫我。', 'Surgery: adhesive small bowel obstruction with no closed loop or ischemia on CT, so no operation for now. Nil by mouth, nasogastric decompression, fluids and potassium replacement, and admit under us. I will give water-soluble contrast down the tube and take an X-ray at 24 hours to see whether it has reached the colon. Call me at once for a rigid abdomen, fever, a rising lactate or pain that becomes constant.'] }],
      med: [{ r: ['內科:這是機械性腸阻塞,不是腸胃炎,請找外科。急性腎損傷是脫水造成的,輸液之後追腎功能和鉀。', 'Medicine: this is a mechanical obstruction rather than gastroenteritis, so please call surgery. The kidney injury is from dehydration; follow renal function and potassium after fluids.'] }]
    },
    dxOpts: ['sbo', 'age', 'constip', 'pancreatitis', 'mesenteric', 'perf', 'appendicitis'],
    esc: [
      { id: 'strang', ok: 1, t: ['腹痛變成持續性、肚子變硬、發燒或心跳血壓變差 → 立刻通知醫師(可能絞扼,要緊急手術)', 'Pain becoming constant, a rigid abdomen, fever or worsening pulse and pressure → notify the physician at once (possible strangulation needing urgent surgery)'] },
      { id: 'tube', ok: 1, t: ['鼻胃管引流量突然變少又更脹,或嘔吐、嗆咳 → 通知醫師', 'A sudden fall in nasogastric drainage with more distension, or vomiting and coughing → notify the physician'] },
      { id: 'eat', ok: 0, t: ['不吐之後可以先喝水、吃稀飯,有吐再禁食', 'Once the vomiting stops he can start water and rice porridge, going back to nil by mouth if he vomits'] }
    ],
    nextOk: ['npo', 'ng_tube', 'fluids', 'cbc', 'chem', 'vbg', 'ct_abd'],
    sbar: ['68 歲男性,六年前開腹右半結腸切除,三年前曾沾黏性腸阻塞。腹部陣發性絞痛一天、嘔吐多次、腹脹,昨晚起沒有排氣。到院血壓 104/62、心搏 112,腹脹、腸音亢進,沒有腹膜炎徵象。K 3.0、肌酸酐 1.7、乳酸 1.8。CT:小腸阻塞、右下腹有移行點,沒有封閉環或缺血。已禁食、放鼻胃管(引流 800 mL)、輸液、補鉀,血壓 118/70、心搏 96。外科收住院先試非手術治療,會做水溶性顯影劑檢查。腹痛變持續、肚子變硬、發燒要立刻通知外科。',
      '68-year-old man with an open right hemicolectomy six years ago and an adhesive obstruction three years ago. One day of colicky abdominal pain, repeated vomiting and distension, with no flatus since last night. On arrival BP 104/62, HR 112, distended with hyperactive bowel sounds and no peritoneal signs. K 3.0, creatinine 1.7, lactate 1.8. CT: small bowel obstruction with a transition point in the right lower abdomen and no closed loop or ischemia. Nil by mouth, nasogastric tube placed (800 mL drained), fluids and potassium given, BP now 118/70 and HR 96. Admitted under surgery for a trial of non-operative management with a water-soluble contrast study. Notify surgery at once for constant pain, a rigid abdomen or fever.'],
    rules: {
      dx: { core: ['sbo'], must: ['sbo'], confirm: { or: [{ done: 'ct_abd' }, { done: 'xr_abd' }, { done: 'pocus' }] }, verify: { any: ['pe:abd', 'ord:ct_abd', 'ord:xr_abd', 'ord:pocus'] } },
      tx: [
        { l: ['禁食', 'Nil by mouth'], w: { done: 'npo' }, src: 'R89', why: ['原文:非手術治療的基礎是禁食,加上鼻胃管或長管減壓', 'The source: the cornerstone of non-operative management is nil per os with decompression by a nasogastric or long intestinal tube'] },
        { l: ['鼻胃管減壓', 'Nasogastric decompression'], w: { done: 'ng_tube' }, src: 'R89', why: ['原文:非手術治療的基礎是禁食與鼻胃管(或長管)減壓,並要預防吸入;非手術治療對約 70–90% 的病人有效', 'The source: the cornerstone of non-operative management is nil per os and decompression with a nasogastric (or long) tube, with prevention of aspiration; non-operative management works in about 70–90% of patients'] },
        { l: ['輸液復甦', 'Fluid resuscitation'], w: { done: 'fluids' }, src: 'R89', why: ['原文:非手術治療還要包括輸液復甦與矯正電解質;病人常脫水,會造成急性腎損傷', 'The source: non-operative management should further include fluid resuscitation and correction of electrolyte disturbances; patients are frequently dehydrated, which can cause acute kidney injury'] },
        { l: ['低血鉀:補鉀', 'Hypokalemia: potassium replacement'], w: { done: 'kcl' }, src: 'R89', why: ['原文:腸阻塞病人電解質常異常,尤其常見低血鉀,需要矯正', 'The source: electrolytes are often disturbed in bowel obstruction, low potassium in particular, and need to be corrected'] },
        { l: ['腹部 CT:找原因、評估要不要緊急手術', 'Abdominal CT: cause and need for urgent surgery'], w: { done: 'ct_abd' }, src: 'R89', why: ['原文:CT 是首選影像,預測絞扼與緊急手術需求的準確度約 90%;封閉環、腸缺血與游離液體是要盡快手術的徵象。腹部 X 光價值有限,不建議', 'The source: CT is the preferred imaging technique, about 90% accurate in predicting strangulation and the need for urgent surgery; a closed loop, bowel ischemia and free fluid suggest surgery without delay. Plain abdominal X-rays have limited value and are not recommended'] },
        { l: ['照會外科', 'Surgery consulted'], w: { done: 'consult:gs' }, src: 'R89', ev: 'part', evn: ['這份指引是外科學會寫給處理腸阻塞的外科醫師的,沒有「急診要照會外科」這一句;依據是原文把「評估是否需要緊急手術探查」列為初步評估的主要目標之一', 'The guideline is written by a surgical society for surgeons treating obstruction and has no sentence telling the emergency department to consult surgery; this rests on its listing "assessing the need for urgent surgical exploration" among the primary goals of the initial evaluation'], why: ['要不要開刀、非手術治療能試多久,是外科的決定', 'Whether to operate, and how long to continue non-operative management, are surgical decisions'] }
      ],
      re: [
        { l: ['輸液後重測生命徵象', 'Vital signs rechecked after fluids'], w: { re: { what: ['vit'], after: ['fluids'] } }, src: 'R89', ev: 'part', evn: ['原文要求找出並預防腸阻塞的併發症(脫水、腎損傷、電解質異常、吸入),並注意絞扼;沒有寫重測間隔,本關只要求輸液後至少重測一次', 'The source asks for complications of obstruction (dehydration, kidney injury, electrolyte disturbance, aspiration) to be identified and prevented and for strangulation to be watched for; it gives no interval, and this stage asks only for one recheck after fluids'], why: ['心跳血壓沒有改善要想到絞扼或缺血', 'A pulse and pressure that do not improve should raise strangulation or ischemia'] }
      ],
      resp: [{ w: SBLATE, ok: ['worse', 'partial'] }, { w: SBFL, ok: ['improved', 'partial'] }, { ok: ['partial', 'na', 'worse'] }],
      dispo: [{ ok: ['ward', 'obs'] }],
      crit: [
        { id: 'home', l: ['當成腸胃炎或便秘,讓小腸阻塞的病人返家', 'Small bowel obstruction sent home as gastroenteritis or constipation'], w: { dispo: 'home' }, ev: 'part', evn: ['原文沒有直接寫「不可返家」;依據是它指出不完全阻塞可以有水瀉而被誤認為腸胃炎,以及漏診或延遲診斷佔沾黏性小腸阻塞醫療糾紛的 70%', 'The source does not say "do not discharge" in so many words; this rests on its warning that watery diarrhea in incomplete obstruction can be mistaken for gastroenteritis and that failed or delayed diagnosis accounts for 70% of malpractice claims in adhesive small bowel obstruction'], fix: ['Bologna 指引 2017:不完全阻塞可以有水瀉,不要當成腸胃炎;小腸阻塞需要禁食、鼻胃管減壓、輸液並評估是否需要手術', 'Bologna guidelines 2017: incomplete obstruction can present with watery diarrhea and should not be labelled gastroenteritis; small bowel obstruction needs nil by mouth, nasogastric decompression, fluids and assessment of the need for surgery'], src: 'R89' }
      ]
    }
  };
})();
