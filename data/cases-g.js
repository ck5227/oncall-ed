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
})();
