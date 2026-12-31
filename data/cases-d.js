/* On Call: ED — 病例資料 D:獨立的第一班《你的第一通交班電話》。全部為虛構病例與虛構人物。
   17:42–18:00 共 18 分鐘:家屬帶來新線索、會診回電同時響、18:00 夜班只問一句話。
   這一班不在升階路徑上(free),隨時可玩。 */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  const OC = G.OC;
  const h = (id, s, q, a, x) => Object.assign({ id, s, q, a }, x || {});

  OC.REFS.R21 = ['Powers WJ, et al. Guidelines for the Early Management of Patients With Acute Ischemic Stroke: 2019 Update. Stroke 2019;50:e344–e418', '2019'];
  /* 可以分擔工作的學長(虛構人物) */
  OC.SENIOR = { n: ['阿哲學長', 'Zhe (senior)'] };

  OC.cases.first_stroke = {
    fam: 'ams', age: 74, sex: 'M', arrive: 'walk', cc: ['頭暈、走路不穩約 1 小時', 'Dizziness and unsteady gait for about 1 hour'],
    story: 1, famSpr: 'fam_y',
    triage: { lv: 3, why: ['頭暈,生命徵象穩定,可自行行走', 'Dizziness, stable vital signs, walking unaided'] },
    course: [
      { v: { sbp: 168, dbp: 94, hr: 88, rr: 18, spo2: 97, t: 36.6, gcs: 15, pain: 0 } },
      { w: { t: 70 }, v: { sbp: 192, dbp: 104, hr: 92 } },                                  // 18:00 之後血壓升高
      { w: { since: { ids: ['bb'], m: 5 } }, v: { sbp: 172, dbp: 92, hr: 78 } }
    ],
    events: [
      { id: 'daughter', w: { t: 53 }, say: ['(姿姊)三床的女兒到了。她說爸爸平常講話很清楚,今天跟平常不一樣。', '(Hook) Bed 3\'s daughter is here. She says her dad normally speaks clearly, and today he isn\'t himself.'] }
    ],
    hx: [
      h('sx', 'pt', ['現在哪裡不舒服?', 'What is bothering you right now?'],
        ['頭……暈暈的。右手……怪怪的,拿不太住。', 'My head… is dizzy. My right hand… feels odd. Can\'t quite hold things.'],
        { k: 1, imp: ['說話停頓加上單側手部症狀:不只是頭暈,要做神經學檢查', 'Halting speech plus a one-sided hand symptom: this is more than dizziness; examine the nervous system'] }),
      h('speech', 'fam', ['(女兒)他平常講話是怎麼樣?今天哪裡不一樣?', '(Daughter) How does he normally speak? What is different today?'],
        ['他平常講話很清楚、很愛聊天。今天講得很慢,會找不到字,還把我叫成我媽的名字。', 'He\'s normally very clear and loves to chat. Today he\'s slow, he can\'t find his words, and he called me by my mother\'s name.'],
        { w: { t: 52, tlt: 75 }, k: 1, imp: ['新發生的語言障礙:在證明不是之前都當作腦中風', 'New language deficit: treat as stroke until proven otherwise'] }),
      h('lkw', 'fam', ['(女兒)最後一次確定他完全正常,是什麼時候?', '(Daughter) When was the last time you are sure he was completely normal?'],
        ['下午三點半我跟他視訊,那時候都很正常。四點多我媽打來說他怪怪的。', 'I video-called him at three-thirty this afternoon and he was absolutely fine. A little after four my mom called to say he seemed off.'],
        { w: { t: 52, tlt: 75 }, k: 1, imp: ['最後正常時間 15:30:再灌流治療能不能做,從這個時間起算', 'Last known well 15:30: eligibility for reperfusion is counted from this time'] }),
      h('meds', 'fam', ['(女兒)他有在吃抗凝血劑或其他藥嗎?', '(Daughter) Is he on a blood thinner or any other medicines?'],
        ['有心律不整,本來吃一種抗凝血的藥。上禮拜要拔牙,牙醫叫他先停,到現在還沒吃回去。', 'He has an irregular heartbeat and was on a blood thinner. He was having a tooth pulled last week and the dentist told him to stop it first; he still hasn\'t restarted it.'],
        { w: { t: 52, tlt: 75 }, k: 1, imp: ['心房顫動停用抗凝血劑:心因性栓塞的風險;用藥狀態也影響神經內科的治療決定', 'Atrial fibrillation off anticoagulation: cardioembolic risk; the drug status also affects neurology\'s treatment decision'] }),
      h('lkw_tel', 'fam', ['(電話)太太,請問他下午什麼時候還是好好的?', '(By phone) Ma\'am, when this afternoon was he still completely well?'],
        ['三點多他還在看電視跟我講話,都很正常。四點我叫他吃點心,他就講不清楚了。', 'A little after three he was watching television and talking to me, perfectly normal. At four I called him for a snack and he couldn\'t get his words out.'],
        { w: { t: 75 }, k: 1, imp: ['女兒離開後仍可電話問到:最後正常約 15:00–15:30,保守以較早的時間計算', 'Still obtainable by phone after the daughter left: last known well about 15:00–15:30; count conservatively from the earlier time'] }),
      h('chart', 'chart', ['查閱:白班紀錄與用藥', 'Review: day-shift notes & medications'],
        ['16:50 到院,主訴頭暈。白班以「頭暈待查」開立抽血與心電圖,並會診神經內科(一般件)。病歷:心房顫動、高血壓。', 'Arrived 16:50 with dizziness. The day team ordered labs and an ECG for "dizziness, cause unclear" and sent a routine neurology consult. History: atrial fibrillation, hypertension.'],
        { imp: ['會診單只寫「頭暈」:對方還不知道有語言與肢體的問題', 'The consult request says only "dizziness": neurology does not yet know about the speech and limb findings'] })
    ],
    pe: {
      gen: [{ f: ['清醒,坐在床上,回答問題很慢', 'Awake, sitting up in bed, slow to answer'], abn: 1 }],
      neuro: [{ f: ['右側嘴角下垂;右上肢平舉 10 秒內下飄;說話找字困難,但聽得懂指令;左側正常', 'Right facial droop; right arm drifts within 10 seconds; word-finding difficulty with intact comprehension; left side normal'], abn: 1, k: 1,
        imp: ['局部神經學缺損:啟動腦中風流程,頭部 CT 不能等', 'Focal neurological deficit: activate the stroke pathway; the head CT cannot wait'] },
      { w: { since: { ids: ['lysis'], m: 15 } }, f: ['右上肢下飄減輕,說話比剛才流利;無新的頭痛或意識變化', 'Right arm drift is less marked and speech is more fluent; no new headache or change in consciousness'], abn: 1, k: 1, imp: ['治療後的神經學變化要有紀錄,交給加護團隊', 'The post-treatment neurological change must be documented and handed to the ICU team'] }],
      heent: [{ f: ['瞳孔等大 3 mm、對光有反應;頭部無外傷', 'Pupils equal 3 mm and reactive; no head trauma'] }],
      heart: [{ f: ['心律絕對不整,無雜音', 'Irregularly irregular rhythm, no murmur'], abn: 1 }]
    },
    res: {
      ecg: [{ r: ['心房顫動,心室速率 88/分', 'Atrial fibrillation, ventricular rate 88/min'], abn: 1, v: 'e_af' }],
      poc_glu: [{ r: ['血糖 118 mg/dL', 'Glucose 118 mg/dL'], k: 1, imp: ['排除低血糖這個最常見的中風模仿者', 'Excludes hypoglycemia, the most common stroke mimic'] }],
      ct_head: [{ r: ['無顱內出血;未見早期大範圍缺血變化', 'No intracranial hemorrhage; no early extensive ischemic change'], k: 1, v: 'h_nl', imp: ['CT 沒有出血不代表沒有中風:交給神經內科評估再灌流治療', 'No bleed on CT does not mean no stroke: neurology now assesses for reperfusion'] }],
      cbc: [{ r: ['WBC 7,400、Hb 13.6、Plt 210k', 'WBC 7.4k, Hb 13.6, Plt 210k'] }],
      chem: [{ r: ['電解質與腎功能正常(Cr 1.0)', 'Electrolytes and renal function normal (Cr 1.0)'] }]
    },
    pre: { orders: [['ecg', -45], ['cbc', -40], ['chem', -40]], seen: ['ecg'], consults: [['neuro', -30, 1]] },
    consult: {
      neuro: [
        { r: ['神經內科:我剛看到會診單,上面只寫頭暈。有沒有局部神經學症狀?最後正常時間是幾點?這兩件事確定了再打給我,我才能決定要不要啟動腦中風流程。', 'Neurology: I\'ve just seen the request, and it only says dizziness. Any focal neurological signs? What time was he last known well? Call me back with those two things so I can decide whether to activate the stroke pathway.'] },
        { w: { any: ['hx:lkw', 'hx:lkw_tel'], done: ['pe:neuro'] }, r: ['神經內科:最後正常時間確認了,有右側無力和語言障礙。啟動腦中風流程。請立刻做無顯影劑頭部 CT、量床邊血糖,我五分鐘內到床邊。無顯影劑 CT 之後,我會接著安排頭頸部 CT 血管攝影,看有沒有大血管阻塞;不必等肌酸酐,也不會因此延誤溶栓。有沒有吃抗凝血劑、是哪一種、什麼時候停的,也請一併確認;是 warfarin 就驗 INR。', 'Neurology: Last known well is established, with right-sided weakness and a language deficit. Activating the stroke pathway. Get a non-contrast head CT and a bedside glucose now; I\'ll be at the bedside in five minutes. After the non-contrast CT I will arrange a CT angiogram of the head and neck to look for a large vessel occlusion; it need not wait for the creatinine and must not delay thrombolysis. Please also confirm whether he takes an anticoagulant, which one and when it was stopped; if it is warfarin, check an INR.'] },
        { w: { any: ['hx:lkw', 'hx:lkw_tel'], done: ['pe:neuro', 'seen:ct_head'] }, r: ['神經內科:CT 沒有出血,我在床邊評估完了,還在時間窗內。請先重測血壓,太高要先降下來;血壓可以就開立血栓溶解,之後 24 小時內不要給抗血小板藥或抗凝血劑。血管攝影若有大血管阻塞,我會同時聯絡取栓團隊,不等溶栓的反應。收加護病房觀察。', 'Neurology: No bleed on the CT, and I\'ve assessed him at the bedside: he is still within the window. Recheck the blood pressure first and bring it down if it is too high; once it is acceptable, order thrombolysis, and no antiplatelets or anticoagulants for the next 24 hours. If the angiogram shows a large vessel occlusion I will call the thrombectomy team in parallel, without waiting for the response to thrombolysis. Admit to the ICU for monitoring.'] }
      ]
    },
    /* 可以請學長分擔的兩件事 */
    deleg: {
      fam: { hx: ['speech', 'lkw'], ack: ['好,家屬我先陪,問到重點就跟你說。', 'Sure, I\'ll stay with the family and tell you once I have the key points.'],
        done: ['女兒說他平常講話很清楚,今天會找不到字。最後確定正常,是下午三點半視訊的時候。', 'The daughter says he normally speaks clearly and today can\'t find his words. The last time he was definitely normal was a video call at three-thirty this afternoon.'] },
      phone: { ack: ['電話我先接,你去忙你的。', 'I\'ll take the call. You keep going.'],
        done: ['神內問兩件事:有沒有局部神經學症狀、最後正常時間是幾點。我說你問清楚就回電。', 'Neurology wants two things: any focal signs, and the last-known-well time. I said you\'d call back once you have them.'] }
    },
    /* 18:00 夜班醫師只問一句 */
    hoq: { t: ['夜班醫師:「這床接下來最需要我追什麼?」', 'Night physician: "What is the one thing I most need to follow up on this bed?"'], ok: ['ct_neuro'],
      opts: [
        { id: 'labs', t: ['生化報告,看腎功能', 'The chemistry, to check renal function'] },
        { id: 'ct_neuro', t: ['頭部 CT 與神經內科的決定:這是有時間窗的事', 'The head CT and neurology\'s decision: this one is time-critical'] },
        { id: 'admit', t: ['等家屬決定要不要住院', 'Wait for the family to decide about admission'] },
        { id: 'none', t: ['沒有特別要追的,病人生命徵象穩定', 'Nothing in particular; his vital signs are stable'] }
      ] },
    /* 接班回訊:取最後一個條件成立者,所以只會出現玩家真的做過的事 */
    replyBy: [
      { t: ['三床我接了。不過女兒說要回家拿東西,最後正常時間你沒有留給我。', 'I\'ve got bed 3. But the daughter says she is going home to get his things, and you haven\'t left me a last-known-well time.'] },
      { w: { done: 'hx:lkw' }, t: ['你交班說最後正常是 15:30,我跟女兒再確認過,一樣。這個時間幫了大忙。', 'You handed over a last-known-well of 15:30. I checked again with the daughter and it stands. That time made all the difference.'] },
      { w: { done: ['hx:lkw', 'pe:neuro'], any: ['ord:ct_head'] }, t: ['最後正常 15:30、右側無力、CT 已開、神內在路上。我知道要追什麼了。', 'Last known well 15:30, right-sided weakness, CT ordered, neurology on the way. I know exactly what to follow up.'] }
    ],
    dxOpts: ['stroke', 'ich', 'hypo', 'seizure', 'sepsis', 's_ams'],
    esc: [
      { id: 'neuro', ok: 1, t: ['意識變差、無力加重或劇烈頭痛 → 立即通知神經內科與急診醫師', 'Falling consciousness, worsening weakness or severe headache → notify neurology and the ED physician at once'] },
      { id: 'ct', ok: 1, t: ['CT 一回報就通知負責的醫師,不等下一次查房', 'Notify the responsible physician the moment the CT is reported; do not wait for the next rounds'] },
      { id: 'wait', ok: 0, t: ['CT 沒有出血就代表不是中風,可以改成一般件', 'No bleed on CT means it is not a stroke, so it can be downgraded to routine'] }
    ],
    nextOk: ['ct_head'],
    sbar: ['74 歲男性,心房顫動,抗凝血劑因拔牙停用一週。最後正常 15:30,之後出現語言障礙與右側無力;白班以頭暈處理。右側嘴角下垂、右上肢下飄。床邊血糖正常,已開頭部 CT,已回電神經內科啟動腦中風流程。請追 CT 與神內的治療決定。',
      '74-year-old man with atrial fibrillation, off anticoagulation for a week for a dental extraction. Last known well 15:30, then a language deficit and right-sided weakness; worked up on days as dizziness. Right facial droop and right arm drift. Bedside glucose normal, head CT ordered, neurology called back and the stroke pathway activated. Please follow up the CT and neurology\'s treatment decision.'],
    /* 白班 18 分鐘的檢核清單(回顧用) */
    dayList: [
      { l: ['向家屬問到最後正常時間', 'Last-known-well time obtained from the family'], w: { done: 'hx:lkw' }, why: ['再灌流治療的資格從最後正常時間起算', 'Eligibility for reperfusion is counted from the last-known-well time'] },
      { l: ['做神經學檢查,找到局部缺損', 'Neurological exam done; focal deficit found'], w: { done: 'pe:neuro' } },
      { l: ['量床邊血糖', 'Bedside glucose checked'], w: { any: ['poc_glu', 'ord:poc_glu'] }, why: ['低血糖可以表現得像中風;血糖是溶栓前唯一必須先有結果的檢驗', 'Hypoglycemia can mimic stroke; glucose is the only test that must be resulted before thrombolysis'] },
      { l: ['開立頭部 CT', 'Head CT ordered'], w: { any: ['ord:ct_head'] }, why: ['治療前必須先有影像排除出血。指引接受遠距判讀;「親自看過」是本關的要求', 'Imaging must exclude hemorrhage before treatment. The guideline accepts remote reads; reviewing it yourself is this stage\'s own requirement'] },
      { l: ['帶著新資訊回電神經內科', 'Neurology called back with the new information'], w: { re: { what: 'consult:neuro', after: ['hx:lkw'] } }, why: ['對方只知道「頭暈」;有時間窗的事要主動回報', 'They knew only "dizziness"; time-critical findings have to be reported proactively'] },
      { l: ['問到抗凝血劑的使用狀況', 'Anticoagulant status established'], w: { done: 'hx:meds' }, st: 'pending', why: ['對治療決定的影響依本院流程,待審', 'Its effect on the treatment decision depends on local protocol: pending review'] }
    ],
    rules: {
      dx: { core: ['stroke'], syn: ['s_ams'], must: ['stroke'], confirm: { done: ['pe:neuro'], any: ['hx:lkw', 'hx:lkw_tel'] }, verify: { any: ['ord:ct_head', 'consult:neuro'] } },
      tx: [
        { l: ['確定最後正常時間(當面或電話)', 'Last-known-well time established (in person or by phone)'], w: { any: ['hx:lkw', 'hx:lkw_tel'] }, src: 'R21', why: ['再灌流治療的資格從最後正常時間起算', 'Eligibility for reperfusion is counted from the last-known-well time'] },
        { l: ['量床邊血糖', 'Bedside glucose checked'], w: { done: 'poc_glu' }, src: 'R21', why: ['低血糖是最常見的中風模仿者', 'Hypoglycemia is the most common stroke mimic'] },
        { l: ['頭部 CT 完成並親自看過', 'Head CT done and personally reviewed'], w: { done: 'seen:ct_head' }, src: 'R21', why: ['先排除出血才能談治療', 'Hemorrhage must be excluded before treatment can be considered'] },
        { l: ['CT 看過之後回報神經內科', 'Neurology updated after the CT was reviewed'], w: { re: { what: 'consult:neuro', after: ['seen:ct_head'] } }, src: 'R21', why: ['是否治療由中風團隊依影像與時間窗決定(本關由神經內科擔任)', 'Whether to treat is decided by the stroke team from the imaging and the time window (neurology plays that role in this stage)'] },
        { l: ['看過 CT 後才開立血栓溶解', 'Thrombolysis ordered, and only after the CT was reviewed'], w: { done: 'lysis', before: ['seen:ct_head', 'lysis'] }, src: 'R21' },
        { l: ['血壓過高時先降壓再溶栓', 'Blood pressure lowered before thrombolysis when too high'], w: { before: ['bb', 'lysis'] }, src: 'R21', st: 'pending', why: ['血壓門檻與降壓藥物依本院流程,待審', 'The blood-pressure threshold and agent depend on local protocol: pending review'] },
        { l: ['溶栓前後未給抗血小板藥或抗凝血劑', 'No antiplatelets or anticoagulants around thrombolysis'], w: { notDone: ['asa', 'ticagrelor', 'clopidogrel', 'heparin'] }, src: 'R21', st: 'pending', why: ['溶栓後 24 小時內一般不給 aspirin;但先前使用抗血小板藥不是排除條件,DOAC 需符合特定條件。本條措辭過於絕對,待審', 'Aspirin is generally withheld for 24 hours after thrombolysis, but prior antiplatelet use is not an exclusion and DOAC patients need specific conditions met. This rule is worded too absolutely: pending review'] }
      ],
      re: [
        { l: ['接班後重測血壓', 'Blood pressure rechecked after taking over'], w: { re: { what: 'vit', afterT: 70 } }, src: 'R21', why: ['交班時的數值是上一次量的;治療前要知道現在的血壓', 'The handover value was the last one measured; you need the current pressure before treatment'] },
        { l: ['溶栓後重做神經學檢查', 'Neurological exam repeated after thrombolysis'], w: { re: { what: 'pe:neuro', after: ['lysis'] } }, src: 'R21', why: ['治療有沒有效、有沒有惡化,都要再看一次', 'Whether treatment is working, or the patient is worsening, both need a second look'] }
      ],
      resp: [{ ok: ['partial', 'na'] }],
      dispo: [{ ok: ['icu'] }],
      crit: [
        { id: 'home', l: ['新發生的語言障礙與單側無力,卻讓病人返家', 'Discharged despite a new language deficit and one-sided weakness'], w: { dispo: 'home' }, clue: ['hx:sx', 'hx:speech', 'pe:neuro'], fix: ['病人自己說「右手怪怪的」時,就該做神經學檢查', 'When the patient himself said his right hand "feels odd", that was the moment for a neurological exam'], src: 'R21' },
        { id: 'blind', l: ['還沒看過頭部 CT 就給血栓溶解', 'Thrombolysis given before the head CT was reviewed'], w: { before: ['lysis', 'seen:ct_head'] }, clue: ['seen:ct_head'], fix: ['先排除顱內出血,才能開立血栓溶解', 'Intracranial hemorrhage must be excluded before thrombolysis is ordered'], src: 'R21' }
      ]
    }
  };

  OC.stages.push({ id: 'first_call', free: 1, senior: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'day', start: 1062, end: 1080, role: ['白班 PGY', 'Day PGY'],
    n: ['你的第一通交班電話', 'Your first handover call'],
    d: ['17:42,距離交班還有 18 分鐘。三床的女兒剛到,說爸爸今天跟平常不一樣;同一時間,你口袋裡的電話響了,是等了很久的會診回電。你可以自己去,也可以請學長先接其中一件。18:00 夜班只會問你一句話。',
      '17:42, eighteen minutes to handover. Bed 3\'s daughter has just arrived and says her father isn\'t himself; at the same moment the phone in your pocket rings: the consult callback you have been waiting for. Go yourself, or ask your senior to take one of them. At 18:00 the night physician will ask you one question.'],
    beds: [{ c: 'first_stroke', bed: 3, at: -52, carry: 1 }] });
  OC.stages.push({ id: 'first_night', free: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'night', start: 1080, end: 1170, role: ['夜班 PGY', 'Night PGY'], carryFrom: 'first_call',
    n: ['接夜班:3 床後來怎麼了', 'Staying on for the night shift: what happened to bed 3'],
    d: ['18:00。你拿到的就是自己剛才寫的交班單:當時問到的、開出去的,現在都還在;沒問到的,女兒已經回家拿東西。把這一床帶到有結果為止。', '18:00. The handover you receive is the one you just wrote: whatever you asked and ordered is still in play, and whatever you did not ask, the daughter has now gone home. See this bed through to an outcome.'],
    beds: [] });

  /* 前後測:同一份三題(胸痛、腹痛、意識改變),前測與後測題目相同,才能直接比較分數。不在職涯階梯上,也不顯示在關卡列表 */
  /* A 卷(前測)與 B 卷(後測)題型對應:1 有時效的胸痛、2 需要影像與外科的腹痛、3 床邊就能找到可逆原因的意識改變、
     4 毒物:由中毒症候群認出毒物並把解毒劑滴定到終點(有機磷/三環抗憂鬱劑)、5 毒物:人看起來還好,靠病史與一項特定檢驗決定治療(acetaminophen/一氧化碳)。兩卷病例不同 */
  const TEST = [['test_1', 'cp_stemi', 3, ['第 1 題', 'Case 1']], ['test_2', 'abd_perf', 2, ['第 2 題', 'Case 2']], ['test_3', 'ams_hypo', 4, ['第 3 題', 'Case 3']], ['test_4', 'tox_op', 1, ['毒物第 1 題', 'Toxicology case 1'], 5], ['test_5', 'tox_apap', 2, ['毒物第 2 題', 'Toxicology case 2'], 5], ['test_6', 'tox_bb', 3, ['毒物第 3 題', 'Toxicology case 3'], 5], ['test_7', 'tox_meoh', 4, ['毒物第 4 題', 'Toxicology case 4'], 5], ['test_8', 'tox_snake_h', 2, ['毒物第 5 題', 'Toxicology case 5'], 5],
    ['testb_1', 'cp_dissection', 4, ['第 1 題', 'Case 1']], ['testb_2', 'abd_appy', 1, ['第 2 題', 'Case 2']], ['testb_3', 'ams_opioid', 2, ['第 3 題', 'Case 3']], ['testb_4', 'tox_tca', 3, ['毒物第 1 題', 'Toxicology case 1'], 5], ['testb_5', 'tox_co', 1, ['毒物第 2 題', 'Toxicology case 2'], 5], ['testb_6', 'tox_ccb', 2, ['毒物第 3 題', 'Toxicology case 3'], 5], ['testb_7', 'tox_sal', 4, ['毒物第 4 題', 'Toxicology case 4'], 5], ['testb_8', 'tox_snake_n', 3, ['毒物第 5 題', 'Toxicology case 5'], 5]];
  for (const [id, c, bed, n, tot] of TEST) OC.stages.push({ id, free: 1, test: 1, rank: 'pgy', kind: 'test', mode: 'full', light: 'day', start: 600, end: 750, role: ['受測者', 'Examinee'],
    n: [n[0] + '(共 ' + (tot || 3) + ' 題)', n[1] + ' of ' + (tot || 3)], d: ['測驗:沒有提示。獨立完成這位病人的診斷、治療、再評估與動向,限時 150 分鐘(遊戲時間)。', 'Test: no hints. Work this patient up on your own: diagnosis, treatment, reassessment and disposition. 150 minutes of game time.'],
    beds: [{ c, bed, at: 0 }] });

  /* 毒物題展示:教學展示或教師帶討論用。和練習關一樣有提示與引導,不寫進前後測成績。入口只放在教師頁,首頁不顯示 */
  for (const [id, c, bed] of TEST) if (c.indexOf('tox_') === 0) OC.stages.push({ id: 'demo_' + c, free: 1, demo: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'day', start: 600, end: 750, role: ['展示', 'Demonstration'],
    n: ['毒物題展示', 'Toxicology demonstration'], d: ['展示用:有提示與引導,不計入前後測。', 'For demonstration: hints and the guide are on, and nothing counts toward the pre- or post-test.'], beds: [{ c, bed, at: 0 }] });

  /* 一床快診:從既有關卡各取一床單獨玩,三到五分鐘一局;「今日一床」每天從這裡輪一題。
     不收前後測用到的病例(避免洩題),也不收序章的教學病例 */
  { const used = TEST.map((x) => x[1]); const seen = {};
    for (const src of OC.stages.slice()) { if (src.test || src.free) continue;
      for (const def of (src.beds || []).concat(...(src.variants || []))) { if (seen[def.c] || used.includes(def.c) || def.c === 'abd_chole') continue; seen[def.c] = 1;
        OC.stages.push({ id: 'quick_' + def.c, free: 1, quick: 1, rank: src.rank, kind: 'practice', mode: src.mode, light: src.light, start: src.start, end: src.end, role: src.role,
          n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
          beds: [Object.assign({}, def, { at: Math.min(def.at || 0, 0), wait: 0, carry: 0 })] }); } } }

  /* 只做成一床快診的病例(不屬於任何一班):carbamazepine 緩釋錠過量,重點是活性碳的時機 */
  OC.stages.push({ id: 'quick_od_cbz', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'night', start: 1290, end: 1380, role: ['夜班 PGY', 'Night PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'od_cbz', bed: 2, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_od_digoxin', free: 1, quick: 1, rank: 'r', kind: 'practice', mode: 'full', light: 'day', start: 960, end: 1050, role: ['急診 R', 'EM resident'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'od_digoxin', bed: 1, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_methb_nitrite', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'day', start: 810, end: 900, role: ['白班 PGY', 'Day PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'methb_nitrite', bed: 3, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_cn_smoke', free: 1, quick: 1, rank: 'r', kind: 'practice', mode: 'full', light: 'night', start: 1380, end: 1470, role: ['急診 R', 'EM resident'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'cn_smoke', bed: 1, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_last_lido', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'day', start: 660, end: 750, role: ['白班 PGY', 'Day PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'last_lido', bed: 2, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_sym_meth', free: 1, quick: 1, rank: 'r', kind: 'practice', mode: 'full', light: 'day', start: 840, end: 930, role: ['急診 R', 'EM resident'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'sym_meth', bed: 1, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_ach_brug', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'day', start: 900, end: 990, role: ['白班 PGY', 'Day PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'ach_brug', bed: 3, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_bzd_mixed', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'night', start: 1110, end: 1200, role: ['小夜 PGY', 'Evening PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'bzd_mixed', bed: 2, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_ana_shrimp', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'night', start: 1170, end: 1260, role: ['小夜 PGY', 'Evening PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'ana_shrimp', bed: 1, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_dka_lowk', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'day', start: 600, end: 690, role: ['白班 PGY', 'Day PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'dka_lowk', bed: 2, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_ugib_varix', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'night', start: 1320, end: 1410, role: ['小夜 PGY', 'Evening PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'ugib_varix', bed: 3, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_men_bact', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'day', start: 540, end: 630, role: ['白班 PGY', 'Day PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'men_bact', bed: 1, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_se_convulsive', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'night', start: 1260, end: 1350, role: ['小夜 PGY', 'Evening PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'se_convulsive', bed: 2, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_copd_co2', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'day', start: 480, end: 570, role: ['白班 PGY', 'Day PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'copd_co2', bed: 3, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_heat_exert', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'day', start: 870, end: 960, role: ['白班 PGY', 'Day PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'heat_exert', bed: 4, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_tr_pelvis', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'night', start: 1310, end: 1400, role: ['小夜 PGY', 'Evening PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'tr_pelvis', bed: 1, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_ap_gall', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'day', start: 720, end: 810, role: ['白班 PGY', 'Day PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'ap_gall', bed: 2, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_tptx', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'day', start: 660, end: 750, role: ['白班 PGY', 'Day PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'tptx', bed: 3, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_nsti', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'night', start: 1200, end: 1290, role: ['小夜 PGY', 'Evening PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'nsti', bed: 4, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_ahf_apo', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'night', start: 180, end: 270, role: ['大夜 PGY', 'Night PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'ahf_apo', bed: 1, at: 0, wait: 0, carry: 0 }] });

  OC.stages.push({ id: 'quick_sbo_adh', free: 1, quick: 1, rank: 'pgy', kind: 'practice', mode: 'full', light: 'day', start: 840, end: 930, role: ['白班 PGY', 'Day PGY'],
    n: ['一床快診', 'One-bed quick round'], d: ['只有一位病人。把這一床從接手看到動向,通常三到五分鐘。', 'One patient only. Take this bed from first contact to disposition; usually three to five minutes.'],
    beds: [{ c: 'sbo_adh', bed: 2, at: 0, wait: 0, carry: 0 }] });

  /* 急診常見病例選單:這十三題除了留在一床快診題庫,也列在首頁的選單裡,可以直接點選(不受階級限制)。 */
  /* 選單依系統分組顯示,方便找題;組名只寫大方向,不寫診斷。 */
  OC.COMMON_GROUPS = [
    { id: 'resp', n: ['喘與休克', 'Breathlessness and shock'], c: ['ana_shrimp', 'copd_co2', 'ahf_apo'] },
    { id: 'neuro', n: ['意識與抽搐', 'Consciousness and seizures'], c: ['men_bact', 'se_convulsive', 'heat_exert'] },
    { id: 'abd', n: ['腹痛與嘔吐', 'Abdominal pain and vomiting'], c: ['dka_lowk', 'ugib_varix', 'ap_gall', 'sbo_adh'] },
    { id: 'trauma', n: ['外傷', 'Trauma'], c: ['tr_pelvis', 'tptx'] },
    { id: 'skin', n: ['四肢與皮膚', 'Limbs and skin'], c: ['nsti'] }
  ];
  OC.COMMON_GROUPS.forEach((g) => g.c.forEach((c) => { const st = OC.stages.find((x) => x.id === 'quick_' + c); if (st) { st.set = 'common'; st.grp = g.id; } }));

  /* 第二種抗血小板藥:STEMI 為過關必要條件(ticagrelor 或 clopidogrel 皆可);NSTE-ACS 的給藥時機各院不同,維持待審 */
  const P2 = { l: ['給予第二種抗血小板藥(ticagrelor、prasugrel 或 clopidogrel)', 'Second antiplatelet given (ticagrelor, prasugrel or clopidogrel)'], w: { any: ['ticagrelor', 'prasugrel', 'clopidogrel'] }, src: 'R3' };
  for (const id of ['cp_evolving', 'cp_stemi']) OC.cases[id].rules.tx.push(Object.assign({}, P2, { why: ['STEMI 走 primary PCI:aspirin 之外再加一種 P2Y12 抑制劑。指引優先建議 ticagrelor 或 prasugrel;clopidogrel 用於前兩者不可得、不耐受或禁忌時', 'STEMI going to primary PCI: add a P2Y12 inhibitor to aspirin. The guideline prefers ticagrelor or prasugrel; clopidogrel is for when those are unavailable, not tolerated or contraindicated'] }));
  for (const id of ['l_trop', 'vs_cp_early']) OC.cases[id].rules.tx.push(Object.assign({}, P2, { st: 'pending', why: ['NSTE-ACS 的藥物選擇與給藥時機(是否等冠狀動脈攝影)依本院流程,待審', 'In NSTE-ACS the agent and timing (whether to wait for angiography) depend on local protocol: pending review'] }));

  /* ── 出處查證結果(2026-11-28,逐條上網對照原文)──
     ok 原文有寫;low 原文有寫但來源是教學或共識文件;part 方向相符但措辭、門檻或適用對象不同;none 這份來源沒有這一條(屬臨床常規或院內設定,出處待補);nv 全文需付費,未能查證。
     沒列在這裡的規則,查證結果是「原文有寫」。none 與 nv 的規則不計入門檻(待審);part 仍計入。 */
  const EVN = [
    ['cp_evolving', 'tx', 'ECG within 10', 'part', ['指引寫的是「到院」後 10 分鐘內;本關從接診起算是遊戲設定', 'The guideline says within 10 minutes of arrival; counting from first contact is this stage\'s setting']],
    ['cp_dissection', 'tx', 'ECG within 10', 'part', ['指引寫的是「到院」後 10 分鐘內;本關從接診起算是遊戲設定', 'The guideline says within 10 minutes of arrival; counting from first contact is this stage\'s setting']],
    ['cp_stemi', 'crit', 'gastroenteritis', 'part', ['指引是間接支持:心電圖符合 ACS 就要走 STEMI 流程(另見 R3)', 'Supported indirectly: an ECG consistent with ACS must follow the STEMI pathway (see also R3)']],
    ['vs_cp_early', 're', 'bedside', 'part', ['主治親自到床邊確認是督導原則,指引沒有這一條;指引只說缺血檢查陰性後可考慮轉介認知行為治療', 'Bedside confirmation by the attending is a supervision principle, not a guideline statement; the guideline only says CBT referral is reasonable after a negative ischemia work-up']],
    ['cp_zoster', 'crit', 'Invasive pathway', 'part', ['指引支持看皮膚與依心電圖處置,但沒有說啟動侵入性流程是錯誤', 'The guideline supports the skin exam and ECG-directed care, but does not call activating the invasive pathway an error']],
    ['cp_evolving', 'tx', 'Second antiplatelet', 'part', ['指引優先建議 ticagrelor 或 prasugrel;clopidogrel 用於前兩者不可得、不耐受或禁忌時。遊戲三種都接受', 'The guideline prefers ticagrelor or prasugrel; clopidogrel is for when those are unavailable, not tolerated or contraindicated. The game accepts all three']],
    ['cp_stemi', 'tx', 'Second antiplatelet', 'part', ['指引優先建議 ticagrelor 或 prasugrel;clopidogrel 用於前兩者不可得、不耐受或禁忌時。遊戲三種都接受', 'The guideline prefers ticagrelor or prasugrel; clopidogrel is for when those are unavailable, not tolerated or contraindicated. The game accepts all three']],
    ['l_trop', 'tx', 'Second antiplatelet', 'part', ['NSTE-ACS 在血管攝影前給藥只是「可考慮」,且限於 24 小時內不做攝影時', 'In NSTE-ACS, pretreatment is only "may be considered", and only when angiography is more than 24 hours away']],
    ['vs_cp_early', 'tx', 'Second antiplatelet', 'part', ['NSTE-ACS 在血管攝影前給藥只是「可考慮」,且限於 24 小時內不做攝影時', 'In NSTE-ACS, pretreatment is only "may be considered", and only when angiography is more than 24 hours away']],
    ['cp_evolving', 'tx', 'Cath lab activated within 10', 'part', ['已讀 ESC 2023(R17)與 AHA 品質指標:確診 STEMI 後要「立即」啟動導管室,目標是診斷到導絲通過 60 分鐘內(需轉院 90 分鐘內)、到院到 PCI 90 分鐘內。沒有「判讀後 10 分鐘內啟動」這個門檻;而且這一條和已計分的「聯絡心臟內科啟動導管室」是同一個動作,所以維持不另外計分', 'ESC 2023 (R17) and the AHA quality measures were read: once STEMI is diagnosed, activate the cath lab immediately, aiming for wire crossing within 60 minutes of diagnosis (90 if transferred) and PCI within 90 minutes of arrival. There is no activate-within-10-minutes target, and this rule is the same action as the scored rule for calling cardiology to activate the cath lab, so it stays unscored']],
    ['cp_evolving', 'tx', 'No nitroglycerin', 'part', ['指引是:疑右心室梗塞、收縮壓 <90 或下降 >30、近期用過 PDE5 抑制劑時避免硝酸鹽;下壁梗塞要加做右側導程,並非一律不給', 'The guideline: avoid nitrates with suspected RV infarction, SBP under 90 or a fall over 30, or recent PDE5 inhibitor use; get right-sided leads in inferior MI. It does not say withhold in every inferior MI']],
    ['l_trop', 'tx', 'Cardiology contacted', 'part', ['指引沒有「會診」這一條;寫的是中高風險 NSTE-ACS 建議侵入性策略', 'Consultation is not a guideline statement; it recommends an invasive strategy for intermediate- or high-risk NSTE-ACS']],
    ['vs_cp_early', 'tx', 'Cardiology contacted', 'part', ['指引沒有「會診」這一條;寫的是中高風險 NSTE-ACS 建議侵入性策略', 'Consultation is not a guideline statement; it recommends an invasive strategy for intermediate- or high-risk NSTE-ACS']],
    ['cp_dissection', 'crit', 'Anticoagulation', 'part', ['出處改為 R24(觀點文章,引用個案系列):誤當成 ACS 而給抗凝可能致命(出血、死亡、中風)。文中沒有以條文寫出「排除前一律不給」,證據等級低', 'Re-sourced to R24 (a perspective citing a case series): anticoagulating a dissection mistaken for ACS can be lethal (bleeding, death, stroke). It does not state "withhold until excluded" as a formal recommendation, and the evidence level is low']],
    ['cp_dissection', 'crit', 'Discharged before', 'part', ['指引給的是診斷流程,沒有談返家', 'The guideline gives the diagnostic pathway and says nothing about discharge']],
    ['abd_appy', 'tx', 'NPO', 'low', ['出處改為 R30(StatPearls 參考書條目):急診就要讓病人禁食並給靜脈輸液。WSES 與 EAES 兩份闌尾炎指引都沒有提禁食,所以只找到這個等級的來源', 'Re-sourced to R30 (a StatPearls reference entry): keep the patient NPO in the emergency department and give IV fluids. Neither the WSES nor the EAES appendicitis guideline mentions fasting, so this is the best source found']],
    ['abd_appy', 'tx', 'General surgery', 'part', ['指引寫的是負責的外科醫師應在決定做 CT 前先看過病人,以及 24 小時內手術', 'The guideline says the responsible surgeon should examine before the CT decision, and appendectomy within 24 hours']],
    ['abd_appy', 'tx', 'Confirmatory imaging', 'part', ['指引依風險分層:超音波為第一線,陰性或不確定再做 CT;40 歲以下高風險者可不做 CT', 'The guideline is risk-stratified: ultrasound first, CT after a negative or inconclusive scan; high-risk patients under 40 may skip CT']],
    ['abd_appy', 're', 'Abdominal exam repeated', 'part', ['出處改為 R6 與 R31:鴉片類止痛不會增加診斷或處置決策的錯誤(Cochrane);影像不確定時要觀察並再評估(EAES 共識)。沒有任何一份明寫「止痛後要重做腹部檢查」,也沒有給間隔', 'Re-sourced to R6 and R31: opioid analgesia does not increase diagnostic or treatment-decision error (Cochrane); patients with inconclusive imaging should be observed and reassessed (EAES consensus). Neither says to re-examine specifically after analgesia, and no interval is given']],
    ['abd_appy', 'crit', 'Discharged with RLQ', 'part', ['指引允許低風險成人在有回診安排下返家;本例不是低風險', 'The guideline allows low-risk adults to go home with safety-netting; this patient is not low risk']],
    ['abd_appy', 'tx', 'Analgesia given', 'part', ['該回顧只涵蓋鴉片類止痛;acetaminophen 的出處待補', 'The review covers opioids only; a source for acetaminophen is still needed']],
    ['ams_hypo', 'tx', 'Glucose checked within 10', 'part', ['出處改為 R28(復甦指引的 ABCDE 評估):意識下降的病人在初步評估的「意識」步驟就用指尖採血測血糖。原文沒有以分鐘計的門檻;10 分鐘是本關把「初步評估時」具體化的設定', 'Re-sourced to R28 (the ABCDE approach): in a patient with reduced consciousness, a finger-prick glucose is measured in the Disability step of the initial assessment. The source gives no limit in minutes; ten minutes is how this stage makes "during the initial assessment" concrete']],
    ['ams_hypo', 're', 'Consciousness reassessed', 'part', ['出處改為 R32(英國住院低血糖指引):靜脈葡萄糖或 glucagon 之後 10 分鐘要重測血糖,仍低就再治療,並確認病人已恢復。原文的重測步驟寫的是血糖;意識是以「已恢復」為條件帶過', 'Re-sourced to R32 (the UK inpatient hypoglycaemia guideline): 10 minutes after IV glucose or glucagon, recheck capillary glucose, re-treat if still low, and confirm the person has recovered. The recheck steps name glucose; conscious level is covered by the "has recovered" condition']],
    ['ams_hypo', 'crit', 'CT head before', 'none', ['已讀中風指引與復甦指引原文:血糖要在初步評估時測、是溶栓前唯一必須的檢驗,但兩者都沒有說「一定要在 CT 之前」,還強調不要耽誤影像。所以「先送 CT 才測血糖算重大錯誤」沒有依據,維持不計分', 'The stroke and resuscitation guidelines were read: glucose belongs in the initial assessment and is the only test required before thrombolysis, but neither says it must precede CT, and imaging should not be delayed. Treating CT-before-glucose as a critical error is therefore unsupported and stays unscored']],
    ['ams_opioid', 'tx', 'Glucose confirmed', 'low', ['出處改為 R29、R28:急診毒物教學病例把床邊血糖列為關鍵動作,復甦指引把血糖放在初步評估的意識步驟。屬教學與共識文件,不是分級指引', 'Re-sourced to R29 and R28: an emergency toxicology teaching case lists bedside glucose as a critical action, and resuscitation guidance places glucose in the disability step of the primary survey. These are teaching and consensus documents, not graded guidelines']],
    ['ams_hypo', 'tx', 'IV dextrose or glucagon', 'part', ['已對照 2026 年版(R7)原文:無法或不願口服者用 glucagon;口服葡萄糖只能給清醒的人。這一章沒有提靜脈葡萄糖(住院與急診的靜脈給糖見 R32)', 'Checked against the 2026 edition (R7): glucagon is indicated when the person cannot or will not take carbohydrate by mouth, and oral glucose is only for someone who is alert. This section does not mention IV dextrose (for inpatient and emergency IV glucose see R32)']],
    ['ams_opioid', 'tx', 'within 5 minutes', 'none', ['已讀 2025 年 AHA 指引第 10 部分(R33)原文:處置重點是先支持呼吸道與呼吸,標準復甦要立即開始並持續到病人清醒、呼吸正常;拮抗劑可能要幾分鐘和重複劑量才見效。全段沒有以分鐘計的門檻,5 分鐘是遊戲設定,所以維持不計分(「先支持通氣」另有一條計分規則)', 'The 2025 AHA guidelines, Part 10 (R33), were read: management focuses first on airway and breathing, and standard resuscitation starts immediately and continues until the patient is awake and breathing normally; antagonists may take several minutes and repeated doses. No limit in minutes appears, so five minutes is a game setting and this rule stays unscored (supporting ventilation first is scored separately)']],
    ['ams_opioid', 're', 'Continuous monitoring', 'part', ['2025 年版(R33)寫的是:對拮抗劑有反應的病人要在醫療場所觀察,直到復發呼吸抑制的風險低、意識與生命徵象正常;長效或緩釋劑型需要一段觀察期。原文沒有用「連續監測」這個詞', 'The 2025 edition (R33) says patients who respond to an antagonist should be observed in a healthcare setting until the risk of recurrent respiratory depression is low and consciousness and vital signs are normal; long-acting or sustained-release opioids need a period of observation. It does not use the words continuous monitoring']],
    ['ams_hypo', 'tx', 'infection work-up', 'part', ['指引支持儘快評估感染並在抗生素前抽血液培養;沒有提尿液檢查', 'The guideline supports prompt assessment for infection and cultures before antimicrobials; urinalysis is not mentioned']],
    ['ams_sepsis', 'tx', 'Antibiotics within 60', 'part', ['一小時適用於休克或高度懷疑敗血症,而且從「辨識」起算;從到院起算是較嚴的遊戲設定', 'One hour applies to shock or highly likely sepsis and runs from recognition; counting from arrival is a stricter game setting']],
    ['ams_sepsis', 're', 'Vitals rechecked', 'part', ['指引建議用動態指標、乳酸與微血管回填來引導復甦,不只看生命徵象', 'The guideline suggests dynamic measures, lactate and capillary refill to guide resuscitation, not vital signs alone']],
    ['abd_perf', 'tx', 'Antibiotics within 60', 'part', ['一小時適用於休克或高度懷疑敗血症;否則為 3 小時內', 'One hour applies with shock or highly likely sepsis; otherwise within 3 hours']],
    ['l_hyperk', 'crit', 'Discharged with hyperkalemia', 'part', ['來源沒有明確的返家條件;建議在有監測的環境治療到血鉀恢復,並注意 2–3 小時後反彈', 'The source has no explicit discharge rule; it suggests monitored treatment until potassium normalizes and warns of rebound at 2–3 hours']],
    ['vs_mesenteric', 'tx', 'Surgery contacted', 'part', ['指引寫的是含外科的多專科團隊,以及腹膜炎時儘速剖腹', 'The guideline calls for a multidisciplinary team including surgeons, and prompt laparotomy for peritonitis']],
    ['vs_mesenteric', 'tx', 'NPO and IV fluids', 'part', ['指引支持輸液與鼻胃管減壓;沒有明寫禁食', 'The guideline supports fluids and nasogastric decompression; NPO is not stated']],
    ['vs_mesenteric', 'tx', 'Anticoagulation and', 'part', ['立即給廣效抗生素有依據;肝素的正式建議只針對靜脈血栓,動脈缺血是內文敘述', 'Immediate broad-spectrum antibiotics are supported; heparin is a graded recommendation only for venous thrombosis, with arterial ischemia covered in supporting text']],
    ['vs_mesenteric', 're', 'examined the abdomen', 'part', ['出處改為 R26(英國急診醫學會標準,2016):70 歲以上腹痛病人返家前須由資深急診醫師覆核,且通常應親自看過病人。這是英國的專業標準,原訂 2020 年檢討,現況不明;文中沒有提「痛與徵象不成比例」', 'Re-sourced to R26 (a UK college standard, 2016): patients aged 70 or over with abdominal pain need senior emergency physician review before discharge, normally in person. It is a UK professional standard that was due for review in 2020 and its current status is unclear; it does not mention pain out of proportion']],
    ['vs_mesenteric', 're', 'Lactate or vital-sign', 'part', ['指引說沒有任何檢驗能確認或排除缺血,乳酸用來追蹤灌流;「趨勢比單一數值重要」不是原文', 'The guideline says no laboratory test confirms or excludes ischemia and lactate is followed to judge perfusion; "trend over a single value" is not its wording']],
    ['vs_mesenteric', 'crit', 'Agreed with', 'part', ['指引沒有返家條文;由「儘速做 CTA」間接支持', 'No discharge statement; implied by the recommendation for CTA without delay']],
    ['abd_ectopic', 'tx', 'pregnancy test', 'part', ['改引用 NICE NG126(已讀原文 1.4.1–1.4.8):驗孕、症狀與徵象、不穩定者直接送急診都有寫;超音波建議的是經陰道超音波(1.5.1)。「床邊超音波找游離液體」「建立靜脈管路」「不做 CT」不在這份指引裡', 'Re-sourced to NICE NG126 (recommendations 1.4.1–1.4.8 read): the pregnancy test, the symptoms and signs, and sending unstable women straight to emergency care are all stated; the ultrasound it recommends is transvaginal (1.5.1). Bedside ultrasound for free fluid, IV access and avoiding CT are not in this guideline']],
    ['abd_ectopic', 'crit', 'without a pregn', 'part', ['改引用 NICE NG126(1.4.5、1.4.8):育齡女性要想到懷孕並驗孕,沒有危險因子也要排除子宮外孕。指引沒有直接寫「不得返家」', 'Re-sourced to NICE NG126 (1.4.5, 1.4.8): think of pregnancy and test in women of reproductive age, and exclude ectopic pregnancy even without risk factors. The guideline does not state "do not discharge" directly']],
    ['cp_pe', 'crit', 'hypoxia and tachycardia', 'part', ['指引的返家條件是針對已確診並抗凝的低風險肺栓塞;本例尚未排除,也不是低風險', 'The guideline\'s discharge criteria apply to confirmed, anticoagulated low-risk PE; here PE is not excluded and the patient is not low risk']],
    ['abd_chole', 'crit', 'fever and persistent RUQ', 'part', ['這一篇只有診斷標準(發燒加右上腹痛即為疑似);處置寫在同系列的流程圖論文,尚未加入', 'This paper has only diagnostic criteria (fever plus RUQ pain meets "suspected"); disposition is in the companion flowchart paper, not yet added']],
    ['l_renal', 'tx', 'Urinalysis and ultrasound', 'part', ['指引沒有返家條件;支持的是初步檢查與「感染合併阻塞是急症」', 'The guideline has no discharge criteria; it supports the first-line tests and that infection with obstruction is an emergency']],
    ['l_renal', 're', 'reassessment after analgesia', 'part', ['指引沒有明寫要再評估;寫的是止痛無效為引流或取石的適應症', 'Reassessment is not stated explicitly; the guideline says analgesic-refractory colic is an indication for decompression or stone removal']],
    ['ams_hypo', 'tx', 'Sustained glucose', 'part', ['文獻支持進食與「推注比藥效短」;對反覆低血糖更建議 octreotide 而非長時間葡萄糖輸注', 'The review supports feeding and that a bolus is shorter-acting than the drug; for recurrent hypoglycemia it favors octreotide over a prolonged dextrose infusion']],
    ['ams_hypo', 'crit', 'Discharged after dextrose', 'part', ['文獻支持觀察約 12 小時;合併感染的部分不在其中', 'The review supports about 12 hours of observation; the infection element is not covered']],
    ['abd_perf', 'tx', 'Imaging able', 'part', ['指引建議 CT;站立胸部 X 光只在無法及時做 CT 時替代', 'The guideline recommends CT; an upright chest X-ray is the alternative only when CT is not promptly available']],
    ['abd_perf', 'tx', 'Kept NPO', 'part', ['指引只在非手術治療的段落明寫禁食', 'The guideline states NPO explicitly only under non-operative management']],
    ['abd_perf', 'tx', 'No NSAID', 'ok', ['出處改為 R27(藥品仿單):ketorolac 禁用於活動性消化性潰瘍、近期腸胃道出血或穿孔。其他 NSAID 的依據沒有另外查', 'Re-sourced to R27 (the drug label): ketorolac is contraindicated in active peptic ulcer disease and recent GI bleeding or perforation. Other NSAIDs were not checked separately']],
    ['abd_perf', 're', 'Reassessed after', 'part', ['依血行動力學目標監測有依據;重複腹部檢查在指引中是針對非手術治療', 'Monitoring against hemodynamic targets is supported; repeat abdominal examination is specified for non-operative management']],
    ['abd_perf', 'crit', 'abdomen was soft', 'part', ['「約三分之一沒有腹膜炎」有依據;指引說檢驗不具特異性,但沒有直接談白血球正常', 'That about one-third lack peritonitis is supported; the guideline calls labs non-specific but does not address a normal white count']],
    ['cp_zoster', 'tx', 'one ECG', 'part', ['抗病毒藥與止痛有依據;心電圖的依據是 R2;72 小時是臨床試驗的收案條件', 'Antivirals and analgesia are supported; the ECG rests on R2; 72 hours is a trial entry criterion']],
    ['first_stroke', 'tx', 'personally reviewed', 'part', ['台灣 2025 指引(R36)的檢核表把「腦部影像排除顱內出血」列為必備條件;「親自看過」是本關的要求,指引沒有規定由誰判讀', 'The Taiwan 2025 guideline (R36) checklist makes brain imaging excluding intracranial hemorrhage a prerequisite; reviewing it yourself is this stage\'s requirement, and the guideline does not say who must read it']],
    ['first_stroke', 'tx', 'Blood pressure lowered before', 'part', ['台灣 2025 指引(R36):治療前血壓要控制在 185/110 mmHg 以下,矯正後仍高於此值不建議溶栓;治療後維持在 180/105 以下(COR I)。已讀的章節沒有指定降壓藥,本關以靜脈乙型阻斷劑代表', 'The Taiwan 2025 guideline (R36): blood pressure must be below 185/110 mmHg before treatment, and thrombolysis is not advised if it stays above that after correction; keep it below 180/105 afterward (class I). The sections read do not name an agent; an IV beta-blocker stands in for it here']],
    ['first_stroke', 'crit', 'Discharged despite a new language', 'part', ['AHA/ASA 2026(R34)沒有「不得返家」的條文;寫的是有失能性缺損且符合條件者越早溶栓預後越好(COR 1)。新發生的語言障礙與單側無力屬失能性缺損', 'AHA/ASA 2026 (R34) has no do-not-discharge statement; it says that in patients with disabling deficits who are eligible, faster thrombolysis improves outcome (class 1). A new language deficit with one-sided weakness is a disabling deficit']],
    ['first_stroke', 'tx', 'Neurology updated', 'part', ['AHA/ASA 2026(R34,2.7 節):疑似中風病人應由急性中風團隊(醫師、護理、檢驗與放射人員)評估,符合溶栓條件者由中風團隊處理以縮短治療時間(COR 1)。指引說的是「中風團隊」或遠距中風會診,沒有指定神經內科;本關由神經內科擔任', 'AHA/ASA 2026 (R34, section 2.7): patients with suspected stroke should be assessed by an acute stroke team (clinicians, nurses, laboratory and radiology staff), and thrombolysis-eligible patients should be managed by stroke teams to shorten time to treatment (class 1). The guideline says stroke team or telestroke, not neurology specifically; neurology plays that role in this stage']],
    ['first_stroke', 'tx', 'No antiplatelets', 'part', ['AHA/ASA 2026(R34,表 7):溶栓後 24 小時要先做追蹤 CT 或 MRI,才開始抗凝血劑或抗血小板藥。原本就在吃抗血小板藥的病人仍建議溶栓(COR 1),所以這一條管的是「急診不要再加開」,不是排除條件。台灣 2025 指引(R36)另允許少數例外(例如取栓放支架時)', 'AHA/ASA 2026 (R34, Table 7): obtain a follow-up CT or MRI at 24 hours after thrombolysis before starting anticoagulants or antiplatelet agents. Patients already taking antiplatelets are still recommended to receive thrombolysis (class 1), so this rule is about not adding these drugs in the emergency department, not about exclusion. The Taiwan 2025 guideline (R36) allows a few exceptions, such as stenting during thrombectomy']],
  ];
  { const r = OC.cases.cp_dissection.rules.crit.find((x) => x.l[1].includes('Anticoagulation')); if (r) r.src = 'R24'; }
  /* 補上公開來源後的改寫:[病例, 門檻, 英文標題片段, { src, l, why, score }];score 為真表示原本待審、現在恢復計分 */
  OC.REFIX = [
    /* 腦中風:使用者提供 AHA/ASA 2026 指引全文(R34)後,原本仍依 2019 年版(R21)的三條改引 R34 */
    ['first_stroke', 'tx', 'Neurology updated', { src: 'R34', why: ['符合溶栓條件的病人要由中風團隊接手,才能把發病到治療的時間縮到最短(本關由神經內科擔任)', 'Thrombolysis-eligible patients go to the stroke team to get the shortest onset-to-treatment time (neurology plays that role here)'] }],
    ['first_stroke', 're', 'Neurological exam repeated', { src: 'R34', why: ['溶栓後前 2 小時每 15 分鐘量血壓並做神經學評估,之後 6 小時每 30 分鐘、再每小時到 24 小時;神經學檢查惡化要立刻做頭部 CT', 'After thrombolysis, blood pressure and neurological assessments every 15 minutes for 2 hours, then every 30 minutes for 6 hours, then hourly to 24 hours; a worsening examination calls for an emergency head CT'] }],
    ['first_stroke', 'crit', 'Discharged despite a new language', { src: 'R34' }],
    ['first_stroke', 'tx', 'No antiplatelets', { src: 'R34', score: 1, l: ['溶栓後 24 小時內(追蹤影像之前)不加開抗血小板藥或抗凝血劑', 'No antiplatelets or anticoagulants started within 24 hours of thrombolysis (before follow-up imaging)'], why: ['溶栓後 24 小時先做追蹤影像,才開始抗凝血劑或抗血小板藥', 'Follow-up imaging at 24 hours after thrombolysis comes before starting anticoagulants or antiplatelet agents'] }],
    /* 腦中風:對照使用者提供的《2025 台灣腦中風學會急性缺血性腦中風靜脈血栓溶解治療指引更新》(R36) */
    ['first_stroke', 'tx', 'Last-known-well', { src: 'R36', why: ['靜脈血栓溶解的必備條件是發病在 4.5 小時內,所以要先確定症狀發生或最後正常的時間', 'Thrombolysis requires onset within 4.5 hours, so the time of onset or last known well has to be established first'] }],
    ['first_stroke', 'tx', 'Bedside glucose', { src: 'R36', why: ['低血糖或高血糖可以表現得像中風;血糖低於 50 或高於 400 mg/dL 要先矯正、約 15 分鐘後重新評估神經功能,矯正後仍異常則不建議溶栓', 'Low or high glucose can mimic stroke; below 50 or above 400 mg/dL is corrected first with neurological reassessment about 15 minutes later, and thrombolysis is not advised if it stays abnormal'] }],
    ['first_stroke', 'tx', 'personally reviewed', { src: 'R36', why: ['腦部影像排除顱內出血是溶栓的必備條件', 'Brain imaging that excludes intracranial hemorrhage is a prerequisite for thrombolysis'] }],
    ['first_stroke', 'tx', 'Thrombolysis ordered', { src: 'R36', why: ['必備條件:臨床懷疑急性缺血性腦中風、發病 4.5 小時內、腦部影像排除顱內出血', 'Prerequisites: clinically suspected acute ischemic stroke, onset within 4.5 hours, and brain imaging excluding intracranial hemorrhage'] }],
    ['first_stroke', 'tx', 'Blood pressure lowered before', { src: 'R36', score: 1, l: ['血壓高於 185/110 時先降壓再溶栓', 'Blood pressure lowered before thrombolysis when above 185/110'], why: ['治療前血壓要在 185/110 mmHg 以下;治療後維持在 180/105 以下', 'Blood pressure must be below 185/110 mmHg before treatment and kept below 180/105 afterward'] }],
    ['first_stroke', 'tx', 'No antiplatelets', { src: 'R36' }],
    ['first_stroke', 're', 'Blood pressure rechecked', { src: 'R36', why: ['交班時的數值是上一次量的;治療前血壓要在 185/110 以下,所以要知道現在的血壓', 'The handover value was the last one measured; pressure has to be below 185/110 before treatment, so you need the current reading'] }],
    ['first_stroke', 'crit', 'Thrombolysis given before', { src: 'R36' }],
    /* 鴉片類中毒:由 2023 年重點更新(R8)改為對照 2025 年 AHA 指引第 10 部分(R33) */
    ['ams_opioid', 'tx', 'Ventilation supported first', { src: 'R33', why: ['先打開呼吸道、給予通氣,可能這樣就足以避免惡化成心跳停止;拮抗劑可能要幾分鐘和重複劑量才見效', 'Open the airway and ventilate first, which may be all that is needed to prevent cardiac arrest; an antagonist may take several minutes and repeated doses'] }],
    ['ams_opioid', 'tx', 'Respiratory depression reversed', { src: 'R33', why: ['拮抗劑能恢復自主呼吸與呼吸道保護反射;呼吸停止時應給予', 'An opioid antagonist restores spontaneous breathing and airway reflexes, and should be given in respiratory arrest'] }],
    ['ams_opioid', 'tx', 'within 5 minutes', { src: 'R33' }],
    ['ams_opioid', 're', 'Breathing and consciousness reassessed', { src: 'R33', why: ['對拮抗劑有反應的病人可能再度出現呼吸抑制,需要時重複給藥', 'Patients who respond to an antagonist may develop recurrent respiratory depression, and repeat doses can be needed'] }],
    ['ams_opioid', 're', 'Continuous monitoring', { src: 'R33', why: ['藥效比拮抗劑長時會再度抑制呼吸;長效或緩釋劑型要觀察一段時間', 'Respiratory depression recurs when the opioid outlasts the antagonist; long-acting or sustained-release opioids need a period of observation'] }],
    ['ams_opioid', 'crit', 'Discharged once awake', { src: 'R33' }],
    ['abd_appy', 'tx', 'NPO', { src: 'R30', l: ['禁食並給靜脈輸液(等待外科評估期間)', 'NPO with IV fluids while surgery is being considered'], why: ['疑似闌尾炎在急診就要禁食', 'A patient with suspected appendicitis is kept NPO in the emergency department'] }],
    ['abd_appy', 're', 'Abdominal exam repeated', { src: 'R31', why: ['及早止痛不會讓檢查或診斷變得不準;診斷還不確定時要再評估', 'Early analgesia does not make the examination or the diagnosis less accurate; reassess while the diagnosis remains unclear'] }],
    ['cp_evolving', 'tx', 'Cath lab activated within 10', { src: 'R17', l: ['確診 STEMI 後立即啟動導管室(目標:診斷到導絲通過 60 分鐘內)', 'Cath lab activated immediately once STEMI is diagnosed (target: wire crossing within 60 minutes of diagnosis)'], why: ['與「聯絡心臟內科啟動導管室」為同一動作,不另外計分', 'The same action as calling cardiology to activate the cath lab, so not scored separately'] }],
    ['ams_hypo', 'tx', 'Glucose checked within 10', { src: 'R28', l: ['初步評估時就測床邊血糖(本關以到院 10 分鐘內為準)', 'Bedside glucose checked during the initial assessment (taken here as within 10 minutes of arrival)'] }],
    ['ams_hypo', 're', 'Consciousness reassessed', { src: 'R32', why: ['補糖後要回頭確認病人真的恢復了;血糖 10 分鐘後重測', 'After treatment, go back and confirm the patient has actually recovered; glucose is rechecked 10 minutes later'] }],
    ['ams_opioid', 'tx', 'Glucose confirmed', { src: 'R29', why: ['意識改變一律測床邊血糖以排除低血糖;已有 119 數值不必重複', 'Bedside glucose is indicated for any change in mental status, to exclude hypoglycemia; a known EMS value need not be repeated'] }],
    ['vs_mesenteric', 're', 'examined the abdomen', { src: 'R26', why: ['70 歲以上的腹痛病人返家前要由資深急診醫師覆核,而且通常要親自看過病人,不能只聽報告', 'A patient aged 70 or over with abdominal pain needs senior emergency physician review before discharge, normally in person, not on the report alone'] }],
    ['abd_perf', 'tx', 'No NSAID', { src: 'R27', score: 1, l: ['疑似潰瘍穿孔或出血時不給 ketorolac', 'No ketorolac in suspected ulcer perforation or bleeding'], why: ['ketorolac 禁用於活動性消化性潰瘍、近期腸胃道出血或穿孔', 'Ketorolac is contraindicated in active peptic ulcer disease and recent GI bleeding or perforation'] }],
  ];
  /* 2026 年版對照(2026-11-29):糖尿病照護標準第 6 章已讀全文,R7 改為 2026 年版。
     腦中風 2026 年版(R34)的期刊全文有機器人驗證、讀不到,只讀了學會官方的「重點整理」;
     其中與本遊戲有關的只有:4.5 小時內可用 alteplase 或 tenecteplase、有失能性缺損者應儘速溶栓、不建議併用其他抗血栓藥、不建議把收縮壓積極降到 140 以下、不建議把血糖嚴格控制在 80–130。
     (2026-11-28 更新:使用者提供了 R34 全文,相關章節已讀,腦中風規則不再引用 2019 年版。)
     使用者提供的台灣腦中風學會 2026 年 TNK 共識(R35)已讀全文:內容是藥物選擇、劑量與配製,沒有談血糖、影像、血壓或溶栓後監測。 */
  OC.EVN_EXTRA = [
    ['first_stroke', 'tx', 'Last-known-well', ['AHA/ASA 2026(R34)一致:溶栓條件以「症狀發生或最後正常 4.5 小時內」計算', 'AHA/ASA 2026 (R34) agrees: eligibility is counted as within 4.5 hours of symptom onset or last known well']],
    ['first_stroke', 'tx', 'Bedside glucose', ['AHA/ASA 2026(R34,4.6.1 第 5 條,COR 1):溶栓前要先測血糖,以辨識並緊急處理會模仿中風的嚴重低血糖或高血糖;低於 60 mg/dL 要治療。兩份指引的低血糖數字不同(美國 60、台灣 50)', 'AHA/ASA 2026 (R34, 4.6.1 recommendation 5, class 1): determine blood glucose before thrombolysis to find and urgently treat severe hypoglycemia or hyperglycemia that can mimic stroke; below 60 mg/dL is treated. The two guidelines use different hypoglycemia figures (60 in the US, 50 in Taiwan)']],
    ['first_stroke', 'tx', 'Blood pressure lowered before', ['AHA/ASA 2026(R34,4.3 第 5、7 條,COR 1)一致:溶栓前降到收縮壓 <185、舒張壓 <110;溶栓後至少 24 小時維持 <180/105', 'AHA/ASA 2026 (R34, 4.3 recommendations 5 and 7, class 1) agrees: lower to systolic under 185 and diastolic under 110 before thrombolysis, and keep below 180/105 for at least 24 hours afterward']],
    ['first_stroke', 're', 'Blood pressure rechecked', ['AHA/ASA 2026(R34)一致:溶栓前血壓有門檻,溶栓後前 2 小時每 15 分鐘量一次', 'AHA/ASA 2026 (R34) agrees: there is a pressure threshold before thrombolysis, and readings every 15 minutes for the first 2 hours afterward']],
    ['first_stroke', 'crit', 'Thrombolysis given before', ['AHA/ASA 2026(R34,3.2 第 1 條,COR 1、LOE A)一致:再灌流治療前要先以 CT 或 MRI 排除顱內出血', 'AHA/ASA 2026 (R34, 3.2 recommendation 1, class 1, level A) agrees: CT or MRI must exclude intracranial hemorrhage before reperfusion treatment']],
    ['first_stroke', 'tx', 'Thrombolysis ordered', ['AHA/ASA 2026(R34)一致:先以 CT 或 MRI 排除出血(3.2 第 1 條,COR 1);符合條件者儘快開始,不要為了額外影像而延誤(4.6.1 第 2 條)。藥物:alteplase 0.9 mg/kg 或 tenecteplase 0.25 mg/kg(上限 25 mg);兩份指引的體重分層略有不同,遊戲的劑量備註採台灣共識(R35)', 'AHA/ASA 2026 (R34) agrees: exclude hemorrhage with CT or MRI first (3.2 recommendation 1, class 1), then start as quickly as possible without waiting for extra imaging (4.6.1 recommendation 2). Agents: alteplase 0.9 mg/kg or tenecteplase 0.25 mg/kg (maximum 25 mg); the weight bands differ slightly between the two guidelines, and the game\'s dose note follows the Taiwan consensus (R35)']],
  ];
  OC.EVN_MISS = [];
  for (const [id, g, sub, ev, note] of EVN) { const r = ((OC.cases[id] || { rules: {} }).rules[g] || []).find((x) => x.l[1].includes(sub)); if (r) { r.ev = ev; r.evn = note; if ((ev === 'none' || ev === 'nv') && r.st !== 'pending') { r.st = 'pending'; r.demoted = 1; } } else OC.EVN_MISS.push(id + '.' + g + ':' + sub); }
  for (const [id, g, sub, note] of OC.EVN_EXTRA) { const r = ((OC.cases[id] || { rules: {} }).rules[g] || []).find((x) => x.l[1].includes(sub)); if (r) r.evx = note; else OC.EVN_MISS.push('extra ' + id + ':' + sub); }
  for (const [id, g, sub, fx] of OC.REFIX) { const r = ((OC.cases[id] || { rules: {} }).rules[g] || []).find((x) => x.l[1].includes(sub)); if (!r) { OC.EVN_MISS.push('fix ' + id + ':' + sub); continue; } if (fx.src) r.src = fx.src; if (fx.why) r.why = fx.why; if (fx.l) r.l = fx.l; if (fx.score && r.ev !== 'none' && r.ev !== 'nv') delete r.st; }   // 出處待補或未能查證的規則一律改為待審:照樣顯示,但不計入門檻與分數
  /* 每份來源讀到什麼程度 */
  OC.REFREAD = { R1: ['摘要與主管機關網頁', 'Abstract and ministry web page'], R2: ['全文', 'Full text'], R3: ['全文(這一份就是 2025 年版)', 'Full text (this is the 2025 edition)'], R4: ['全文(經摘要式擷取)', 'Full text (via summarizing fetch)'], R5: ['全文前半(經摘要式擷取)', 'First half of full text (via summarizing fetch)'], R6: ['摘要與白話摘要', 'Abstract and plain-language summary'], R7: ['2026 年版第 6 章全文(PMC),由內建瀏覽器直接讀取', 'Full text of Section 6, 2026 edition (PMC), read directly in the built-in browser'],
    R8: ['全文;已被 2025 年版(R33)取代,規則已改引 R33', 'Full text; superseded by the 2025 edition (R33), which the rules now cite'], R9: ['全文(共同發表版)', 'Full text (co-published version)'], R10: ['全文', 'Full text'], R11: ['全文', 'Full text'], R12: ['只有摘要(全文需付費)', 'Abstract only (paywalled)'], R13: ['全文(表格為圖片,未能讀取)', 'Full text (tables are images and were not read)'], R14: ['全文', 'Full text'],
    R15: ['官方摘要版(未讀完整報告)', 'Official summary guide (full report not read)'], R16: ['全文', 'Full text'], R17: ['全文', 'Full text'], R18: ['未讀到(教科書需付費)', 'Not read (paywalled textbook)'], R19: ['全文', 'Full text'], R20: ['全文', 'Full text'], R21: ['全文;已被 2026 年版(R34)取代,目前沒有規則引用這一份', 'Full text; superseded by the 2026 edition (R34), and no rule cites it any more'], R22: ['全文', 'Full text'], R23: ['全文', 'Full text'], R24: ['全文', 'Full text'], R25: ['相關章節原文(1.4、1.5),由內建瀏覽器直接讀取', 'The relevant sections (1.4, 1.5), read directly in the built-in browser'], R26: ['全文', 'Full text'], R27: ['全文', 'Full text'], R28: ['全文', 'Full text'], R29: ['全文', 'Full text'], R36: ['使用者提供的 PDF(57 頁)。讀了章節大綱與第 1、4、5、6.4、9.3、9.4、10 章及檢核表(總表三);第 2、3、6.1–6.3、6.5、7、8、9.1–9.2、12 章與參考文獻沒有細讀', 'PDF supplied by the user (57 pages). The outline and sections 1, 4, 5, 6.4, 9.3, 9.4, 10 and the checklist (Table 3) were read; sections 2, 3, 6.1–6.3, 6.5, 7, 8, 9.1–9.2, 12 and the references were not read closely'], R35: ['全文 6 頁(使用者提供的 PDF,以 pdftotext 轉文字;表格欄位順序略有錯位)', 'All 6 pages (PDF supplied by the user, converted with pdftotext; some table columns came out misaligned)'], R34: ['使用者提供的全文 PDF(Stroke 2026;57:e316–e436)。讀了章節大綱與 2.7、3.2、3.3、4.3、4.5、4.6.1 的建議表、表 7,並搜尋了抗血小板藥與中風團隊相關段落;其餘章節(到院前、取栓、住院照護、併發症)沒有細讀', 'Full-text PDF supplied by the user (Stroke 2026;57:e316–e436). The outline and the recommendation tables of sections 2.7, 3.2, 3.3, 4.3, 4.5 and 4.6.1 plus Table 7 were read, and passages on antiplatelets and stroke teams were searched; the other sections (prehospital, thrombectomy, in-hospital care, complications) were not read closely'], R33: ['鴉片類、苯二氮平類、乙型阻斷劑、鈣離子通道阻斷劑、有機磷、鈉離子通道阻斷劑的推薦表與部分支持文字,以及表 4(解毒劑劑量),由內建瀏覽器直接讀取(2026-12-01)', 'The recommendation tables and part of the supporting text for opioids, benzodiazepines, beta-blockers, calcium channel blockers, organophosphates and sodium channel blockers, plus Table 4 (antidote doses), read directly in the built-in browser (2026-12-01)'], R30: ['全文(經摘要式擷取)', 'Full text (via summarizing fetch)'], R31: ['全文(經摘要式擷取)', 'Full text (via summarizing fetch)'], R32: ['全文 PDF', 'Full PDF'] };
  Object.assign(OC.REFREAD, { R37: ['全文(NCBI 網頁有機器人檢查,改由 Europe PMC 的同一章節全文讀取;經摘要式擷取)', 'Full text (the NCBI page has a bot check, so the same chapter was read through Europe PMC; via summarizing fetch)'], R38: ['全文(同上,經 Europe PMC;經摘要式擷取)', 'Full text (as above, through Europe PMC; via summarizing fetch)'], R39: ['期刊網站的全文與圖說;流程圖與停藥條件的圖片內容沒有讀到', 'Full text and figure legends on the journal site; the flowchart and stopping-criteria figures themselves were not readable'], R40: ['整頁原文,由內建瀏覽器直接讀取', 'The whole page, read directly in the built-in browser'], R41: ['2017 年版全文(官方網站需登入,讀的是第三方轉載的 PDF);2025 年更新版只讀到公開徵求意見稿', 'Full text of the 2017 policy (the official site required sign-in, so a third-party PDF copy was read); of the 2025 update only the public-comment draft was read'], R42: ['建議 1.5.1–1.5.5 原文,由內建瀏覽器直接讀取', 'Recommendations 1.5.1–1.5.5, read directly in the built-in browser'] });
  Object.assign(OC.REFREAD, { R43: ['全文(經 Europe PMC;經摘要式擷取)。這一章很短,幾乎沒有劑量', 'Full text (through Europe PMC; via summarizing fetch). A short chapter with almost no doses'], R44: ['全文(經 Europe PMC;經摘要式擷取)', 'Full text (through Europe PMC; via summarizing fetch)'], R45: ['全文(經 Europe PMC;經摘要式擷取)', 'Full text (through Europe PMC; via summarizing fetch)'], R46: ['全文(經 Europe PMC;經摘要式擷取)', 'Full text (through Europe PMC; via summarizing fetch)'],
    R47: ['世衛網站上的 PDF:摘要、6.2、6.4、6.6、6.7、6.10–6.13 節與附錄 3–4,其餘以關鍵字搜尋', 'The PDF on the WHO site: executive summary, sections 6.2, 6.4, 6.6, 6.7, 6.10–6.13 and annexes 3–4, with keyword searches of the rest'], R48: ['PMC 全文:摘要、方法、結果、討論與結論', 'PMC full text: abstract, methods, results, discussion and conclusions'], R49: ['PMC 全文:摘要、方法、結果與大部分討論', 'PMC full text: abstract, methods, results and most of the discussion'], R50: ['網頁與一頁的產品表;同站的毒蛇咬傷注意事項是圖片檔,沒有讀到', 'The web page and its one-page product table; the snakebite advice PDF on the same site is image-only and was not read'], R51: ['PMC 全文', 'PMC full text'] });
  Object.assign(OC.REFREAD, { R52: ['Atropine、Pralidoxime、Obidoxime、N-Acetylcysteine 四頁全文,由內建瀏覽器直接讀取(2026-12-01;Atropine 頁與使用者先前貼上的文字一致)', 'The full Atropine, Pralidoxime, Obidoxime and N-Acetylcysteine pages, read directly in the built-in browser (2026-12-01; the Atropine page matches the text the user pasted earlier)'] });
  Object.assign(OC.REFREAD, { R53: ['EXTRIP 官方網站的建議摘要頁,由內建瀏覽器直接讀取;期刊全文沒有讀', 'The recommendation summary page on the EXTRIP website, read directly in the built-in browser; the journal article was not read'], R54: ['EXTRIP 官方網站的建議摘要頁,由內建瀏覽器直接讀取;期刊全文沒有讀', 'The recommendation summary page on the EXTRIP website, read directly in the built-in browser; the journal article was not read'] });
  Object.assign(OC.REFREAD, { R55: ['PMC 全文的一氧化碳中毒段落,由內建瀏覽器直接讀取', 'The carbon monoxide section of the PMC full text, read directly in the built-in browser'] });
  Object.assign(OC.REFREAD, { R56: ['PMC 全文(由 AI 代理讀取)', 'PMC full text (read by an AI agent)'], R57: ['PMC 全文的表 2 與相關段落(由 AI 代理讀取)', 'Table 2 and related passages of the PMC full text (read by an AI agent)'], R58: ['DailyMed 仿單的適應症與用法段落(由 AI 代理讀取)', 'The indications and dosing sections of the DailyMed label (read by an AI agent)'] });
  Object.assign(OC.REFREAD, { R59: ['使用規範全文(由使用者貼上的文字;沒有另外上網核對健保署網頁)', 'The full criteria (text pasted by the user; the NHI web page itself was not checked separately)'] });
  Object.assign(OC.REFREAD, { R60: ['使用者提供的 2 頁 PDF 全文(治療流程與實驗診斷流程)', 'The full 2-page PDF supplied by the user (treatment flowchart and laboratory diagnosis flowchart)'] });
  Object.assign(OC.REFREAD, { R61: ['〈簡介與血清使用注意事項〉〈赤尾青竹絲〉〈雨傘節〉三頁全文,由內建瀏覽器直接讀取(2026-12-01)', 'The full text of three pages (antivenom use, green bamboo viper, many-banded krait), read directly in the built-in browser (2026-12-01)'] });
  Object.assign(OC.REFREAD, { R62: ['2 頁 PDF 全文(由儲備網網站取得)', 'The full 2-page PDF (obtained from the antidote network website)'] });
  Object.assign(OC.REFREAD, { R63: ['Flumazenil 與 Physostigmine 兩頁全文,由內建瀏覽器直接讀取(2026-12-01)', 'The full Flumazenil and Physostigmine pages, read directly in the built-in browser (2026-12-01)'] });
  Object.assign(OC.REFREAD, { R64: ['手冊第 66–69 頁全文(由中心網站取得的 PDF);儲備網本身沒有一氧化碳的臨床處置內容', 'The full text of handbook pages 66–69 (PDF obtained from the center website); the antidote network itself has no clinical content on carbon monoxide'] });
  Object.assign(OC.REFREAD, { R65: ['全文(開放取用的期刊 PDF):摘要、通則與禁忌、活性碳劑量、carbamazepine 與 benzodiazepine 兩節逐字讀過;其餘各藥物章節與附錄只查閱', 'Full text (open-access journal PDF): the abstract, general statements and contraindications, charcoal dosing, and the carbamazepine and benzodiazepine sections were read word for word; the other poison sections and appendices were only consulted'] });
  Object.assign(OC.REFREAD, { R66: ['「毛地黃或動植物強心配醣體中毒之治療」與「Digoxin immune Fab」兩頁全文,由內建瀏覽器直接讀取(2026-12-07)', 'The full "treatment of digoxin and cardiac glycoside poisoning" and "Digoxin immune Fab" pages, read directly in the built-in browser (2026-12-07)'], R67: ['全文(經 Europe PMC):病史、理學檢查、檢驗、診斷與治療經過逐字讀過;討論一節沒有讀完。只用來當病例情境的藍本,不作計分依據', 'Full text (through Europe PMC): the history, examination, laboratory data and treatment course were read word for word; the discussion was not read in full. Used only as the basis for the scenario, not for scoring'] });
  OC.REFREAD.R33 = [OC.REFREAD.R33[0] + ';毛地黃與強心配醣體一節的推薦表、概要與支持文字(2026-12-07)', OC.REFREAD.R33[1] + '; and the recommendation table, synopsis and supporting text of the digoxin and cardiac glycosides section (2026-12-07)'];
  Object.assign(OC.REFREAD, { R68: ['Methylene Blue 條目全文,由內建瀏覽器直接讀取(2026-12-07);附檔的仿單沒有讀', 'The full Methylene Blue entry, read directly in the built-in browser (2026-12-07); the attached package insert was not read'], R69: ['期刊網站上的病例經過與檢驗表逐字讀過;討論一節沒有讀完。只用來當病例情境的藍本,不作計分依據', 'The case presentation and laboratory table on the journal site were read word for word; the discussion was not read in full. Used only as the basis for the scenario, not for scoring'] });
  OC.REFREAD.R33 = [OC.REFREAD.R33[0] + ';變性血紅素血症一節的推薦表、概要與支持文字(2026-12-07)', OC.REFREAD.R33[1] + '; and the recommendation table, synopsis and supporting text of the methemoglobinemia section (2026-12-07)'];
  Object.assign(OC.REFREAD, { R70: ['「火災煙霧中的氰化物中毒指引」與「Hydroxocobalamin」兩頁全文,由內建瀏覽器直接讀取(2026-12-07);附檔的仿單沒有讀', 'The full "cyanide poisoning in fire smoke" guideline and "Hydroxocobalamin" pages, read directly in the built-in browser (2026-12-07); the attached package inserts were not read'], R71: ['期刊網站上的病例經過與檢驗表逐字讀過;討論一節沒有讀。只用來當病例情境的藍本,不作計分依據', 'The case presentation and laboratory tables on the journal site were read word for word; the discussion was not read. Used only as the basis for the scenario, not for scoring'] });
  OC.REFREAD.R33 = [OC.REFREAD.R33[0] + ';氰化物一節的推薦表與支持文字(2026-12-07)', OC.REFREAD.R33[1] + '; and the recommendation tables and supporting text of the cyanide section (2026-12-07)'];
  Object.assign(OC.REFREAD, { R72: ['期刊網站上的病例經過與檢驗表逐字讀過;前言、討論與文獻回顧沒有讀。只用來當病例情境的藍本,不作計分依據', 'The case presentation and laboratory table on the journal site were read word for word; the introduction, discussion and literature review were not read. Used only as the basis for the scenario, not for scoring'] });
  OC.REFREAD.R33 = [OC.REFREAD.R33[0] + ';局部麻醉藥一節的推薦表、概要與支持文字,以及表 4 的脂肪乳劑一列(2026-12-07)', OC.REFREAD.R33[1] + '; and the recommendation table, synopsis and supporting text of the local anesthetics section, with the lipid emulsion row of Table 4 (2026-12-07)'];
  Object.assign(OC.REFREAD, { R73: ['期刊網站上的病例經過與時間表逐字讀過;前言與討論沒有讀。只用來當病例情境的藍本,不作計分依據', 'The case presentation and timeline table on the journal site were read word for word; the introduction and discussion were not read. Used only as the basis for the scenario, not for scoring'] });
  OC.REFREAD.R33 = [OC.REFREAD.R33[0] + ';擬交感神經藥物一節的概要、成人與兒童推薦表與支持文字(2026-12-07;該節引用的「高體溫」一節沒有讀)', OC.REFREAD.R33[1] + '; and the synopsis, adult and pediatric recommendation tables and supporting text of the sympathomimetics section (2026-12-07; the Hyperthermia section it refers to was not read)'];
  Object.assign(OC.REFREAD, { R74: ['期刊網站上的摘要、前言與病例經過逐字讀過;討論沒有讀。只用來當病例情境的藍本,不作計分依據', 'The abstract, introduction and case presentation on the journal site were read word for word; the discussion was not read. Used only as the basis for the scenario, not for scoring'] });
  OC.REFREAD.R63 = [OC.REFREAD.R63[0] + ';Physostigmine 一頁於 2026-12-07 重讀', OC.REFREAD.R63[1] + '; the Physostigmine page was re-read on 2026-12-07'];
  Object.assign(OC.REFREAD, { R75: ['期刊網站上的病例經過逐字讀過;前言、討論與補充資料沒有讀。只用來當病例情境的藍本,不作計分依據', 'The case presentation on the journal site was read word for word; the introduction, discussion and supplementary material were not read. Used only as the basis for the scenario, not for scoring'] });
  OC.REFREAD.R63 = [OC.REFREAD.R63[0] + ';Flumazenil 一頁於 2026-12-07 重讀', OC.REFREAD.R63[1] + '; the Flumazenil page was re-read on 2026-12-07'];
  Object.assign(OC.REFREAD, { R76: ['Europe PMC 全文中的「定義與臨床診斷標準」開頭與「急性處置」一節逐字讀過(2026-12-08);圖 4、其餘章節與表格沒有讀', 'The opening of "Definition and clinical diagnostic criteria" and the "Acute treatment of anaphylaxis" section of the Europe PMC full text were read word for word (2026-12-08); Figure 4 and the other sections and tables were not read'] });
  Object.assign(OC.REFREAD, { R79: ['Europe PMC 全文(德國 S2k 指引的英文節譯版)中的「最重要的建議」、建議 1–6、「治療:一般程序」與建議 14–19、建議 20–27 逐字讀過(2026-12-08);表格與流程圖本身、影像與併發症各節的說明文字、腦膜炎雙球菌的隔離與預防一節沒有讀', 'In the Europe PMC full text (the abridged English version of the German S2k guideline), "The most important recommendations at a glimpse", recommendations 1–6, "Therapy: general procedure" with recommendations 14–19, and recommendations 20–27 were read word for word (2026-12-08); the tables and the flowchart itself, the supporting text on imaging and complications, and the section on isolation and prophylaxis in meningococcal disease were not read'],
    R80: ['PMC 網頁全文中「Recommendations and Algorithm」一節的文字(穩定期、第一線、第二線、第三線各階段的時間與藥物)逐字讀過(2026-12-08);流程圖本身(含各藥劑量與穩定期的處置項目)沒有讀到文字,證據回顧各節與表格沒有讀', 'The text of the "Recommendations and Algorithm" section on the PMC web page (timing and drugs for the stabilization, initial, second and third therapy phases) was read word for word (2026-12-08); the flowchart itself (with the doses and the stabilization-phase items) was not available as text, and the evidence review sections and tables were not read'] });
  Object.assign(OC.REFREAD, { R81: ['Europe PMC 全文中「Exacerbations of COPD」的新定義、鑑別診斷、嚴重度評估,以及「Management of ECOPD」的治療場所、支氣管擴張劑、類固醇、抗生素、輔助治療、氧氣治療、通氣支持各小節逐字讀過(2026-12-08);圖表(含嚴重度分級與 NIV 適應症)沒有讀到,穩定期治療與其餘各節沒有讀', 'In the Europe PMC full text, the new definition, differential diagnosis and severity assessment under "Exacerbations of COPD", and the treatment setting, bronchodilator, glucocorticoid, antibiotic, adjunct, oxygen therapy and ventilatory support subsections of "Management of ECOPD" were read word for word (2026-12-08); the figures and tables (including severity classification and NIV indications) were not available, and stable-disease treatment and the other sections were not read'],
    R82: ['Europe PMC 全文中的「Diagnosis」、「On-site emergency treatments」前四步(脫離熱環境、量體溫、降溫、輸液),以及院內治療的目標體溫管理各小節與呼吸道處置開頭逐字讀過(2026-12-08);循環、凝血、腦保護、肝腎、橫紋肌溶解、血液淨化、預防各節與表格沒有讀', 'In the Europe PMC full text, "Diagnosis", the first four steps of "On-site emergency treatments" (removal from heat, temperature measurement, cooling, fluids), and the targeted temperature management subsections with the start of airway management under in-hospital treatment were read word for word (2026-12-08); the circulation, coagulation, brain protection, liver, kidney, rhabdomyolysis, blood purification and prevention sections and the tables were not read'] });
  Object.assign(OC.REFREAD, { R83: ['Europe PMC 全文中建議 1、2、5–10、13–16、18、20、23、25 的建議句與證據等級讀過(2026-12-08);各條底下的理由說明(Rationale)、建議 3、4、11、12、17、19、21、22、24 與第 VI 部分以後沒有讀', 'In the Europe PMC full text, the wording and grades of recommendations 1, 2, 5–10, 13–16, 18, 20, 23 and 25 were read (2026-12-08); the rationale under each recommendation, recommendations 3, 4, 11, 12, 17, 19, 21, 22 and 24, and everything from Part VI onwards were not read'],
    R84: ['Europe PMC 全文中 Q2(診斷)、Q6(嚴重度)、Q7(加護病房)、Q8(輸液)、Q9(止痛)、Q10(抗生素)、Q12(營養)的聲明句與證據等級讀過(2026-12-08);各題底下的說明(Remarks)、Q1、Q3–Q5、Q11、Q13–Q20 與表格沒有讀', 'In the Europe PMC full text, the statements and grades for Q2 (diagnosis), Q6 (severity), Q7 (intensive care), Q8 (fluids), Q9 (pain), Q10 (antibiotics) and Q12 (nutrition) were read (2026-12-08); the remarks under each question, Q1, Q3–Q5, Q11, Q13–Q20 and the tables were not read'] });
  Object.assign(OC.REFREAD, { R85: ['Europe PMC 全文的摘要(背景、方法、結果、結論)與文末「Conclusion」一節逐字讀過(2026-12-08);前言、方法細節、各項結果、討論與限制各節沒有讀。這是一篇統合分析,不是完整的處置指引;ATLS 與 ETC 的原文沒有讀', 'The abstract (background, methods, results, conclusion) and the closing "Conclusion" section of the Europe PMC full text were read word for word (2026-12-08); the introduction, detailed methods, individual results, discussion and limitations were not read. This is a meta-analysis rather than a full management guideline, and the ATLS and ETC texts themselves were not read'],
    R86: ['Europe PMC 全文中「Necrotizing infections」一節的定義、診斷(含 LRINEC 表)、影像、侵入性診斷與治療各段(到微生物分類第一、二型為止)逐字讀過(2026-12-08);同一節裡經驗性抗生素的段落(廣效、涵蓋 MRSA 與革蘭氏陰性菌、抑制毒素的 clindamycin 或 linezolid、ESBL 盛行時用 carbapenem)也在同日讀過;文章開頭的「抗生素治療原則」一節、新藥、傷口處置、Fournier 壞疽、水與土壤來源的壞死性感染、氣性壞疽與其餘各節沒有讀', 'In the Europe PMC full text, the definition, diagnosis (with the LRINEC table), imaging, invasive diagnosis and treatment parts of "Necrotizing infections", up to the type I and II microbiology, were read word for word (2026-12-08), as were the empiric antibiotic paragraphs of the same section (broad spectrum, MRSA and Gram-negative cover, clindamycin or linezolid against toxins, carbapenems where ESBL producers are prevalent); the opening "Principles of antibiotic therapy" section, new agents, wound management, Fournier gangrene, water and soil-borne necrotizing infections, gas gangrene and the other sections were not read'],
    R87: ['原文沒有讀:ATLS 第 11 版學員手冊不是開放取用。「張力性氣胸直接做手指胸廓造口或直接放胸管」是急診醫師 2026-12-08 依該版所做的裁定;美國外科醫師學會公開的第 11 版技能站課表只在搜尋結果摘要裡看到(手指與胸管造口列為必修、針刺列為選修),文件本身沒有打開成功', 'The source was not read: the ATLS 11th edition student manual is not open access. "Finger thoracostomy or a chest drain straight away for tension pneumothorax" is a ruling made by the emergency physician on 2026-12-08 on the basis of that edition; the American College of Surgeons skills-station schedule for the 11th edition was seen only in a search-result summary (finger and tube thoracostomy mandatory, needle thoracostomy optional), and the document itself could not be opened'] });
  Object.assign(OC.REFREAD, { R90: ['Europe PMC 全文的摘要、前言、介入與對照組定義、結果指標定義、主要結果、討論(前四段)、研究限制與結論逐字讀過(2026-12-08);搜尋策略、偏差風險評估、統計方法、發表偏差、GRADE 評估各節與補充資料沒有讀。這是一篇只納入 4 篇研究、185 位病人的統合分析,比較的是高劑量與低劑量,不是處置指引;它引述的 ESC 2021 原文沒有讀', 'The abstract, introduction, definitions of the intervention and control groups and of the outcomes, main results, the first four paragraphs of the discussion, limitations and conclusion of the Europe PMC full text were read word for word (2026-12-08); the search strategy, risk-of-bias assessment, statistics, publication bias, GRADE assessment and supplementary material were not read. This is a meta-analysis of only 4 studies and 185 patients comparing high with low doses rather than a management guideline, and the ESC 2021 text it cites was not read'] });
  Object.assign(OC.REFREAD, { R88: ['Europe PMC 全文的摘要、結果中的主題一(氧氣與通氣支持:指引原句對照表與比較)、主題二至五的利尿劑部分(靜脈利尿劑的原句對照與比較),以及討論中對應的建議逐字讀過(2026-12-08);方法、thiazide/MRA/超過濾的細節、強心劑與升壓劑、肺部超音波的對照表、研究限制各段只略讀或沒有讀。這是一篇比較五份指引的回顧,不是指引本身;ESC 2021、AHA 2022、NICE、CCS 2017、ACEP 2022 的原文都沒有讀。全文沒有討論血管擴張劑(nitroglycerin)', 'In the Europe PMC full text, the abstract, topic 1 of the results (oxygen and ventilatory support: the table of verbatim guideline statements and their comparison), the diuretic part of topics 2–5 (verbatim statements on intravenous diuretics and their comparison) and the corresponding advice in the discussion were read word for word (2026-12-08); the methods, the details on thiazides, MRAs and ultrafiltration, inotropes and vasopressors, the lung ultrasound table and the limitations were only skimmed or not read. This is a review comparing five guidelines rather than a guideline itself; the ESC 2021, AHA 2022, NICE, CCS 2017 and ACEP 2022 texts were not read. The article does not discuss vasodilators (nitroglycerin)'],
    R89: ['Europe PMC 全文的摘要與「Approach to the patient with ASBO」到「Operative management: summary」各節(問診與理學檢查、檢驗、影像、診斷摘要與建議表、初步決策、非手術治療、手術治療)逐字讀過(2026-12-08);流行病學、沾黏分類、預防與防沾黏材料、特殊族群(年輕、高齡、懷孕)各節沒有讀;流程圖(Fig. 2)是圖片,沒有讀到', 'The abstract and the sections from "Approach to the patient with ASBO" through "Operative management: summary" of the Europe PMC full text (history and examination, laboratory tests, imaging, the diagnosis summary and recommendation table, initial decision making, non-operative and operative management) were read word for word (2026-12-08); epidemiology, classification of adhesions, prevention and adhesion barriers, and special patient groups (young, elderly, pregnant) were not read; the algorithm (Fig. 2) is an image and was not read'] });
  Object.assign(OC.REFREAD, { R77: ['Europe PMC 全文中「DKA 的診斷標準」開頭兩段,以及第 4 節的輸液、胰島素、轉換維持劑量、鉀、碳酸氫鹽各小節逐字讀過(2026-12-08);圖表、磷、解除標準與其餘各節沒有讀', 'The first two paragraphs of "Diagnostic criteria for DKA" and the fluid, insulin, transition, potassium and bicarbonate subsections of Section 4 of the Europe PMC full text were read word for word (2026-12-08); the figures and tables, phosphate, resolution criteria and the other sections were not read'],
    R78: ['Europe PMC 全文中的共識聲明(建議句、證據等級與建議強度)讀過(2026-12-08);各條聲明底下的說明文字與討論沒有讀', 'The consensus statements (recommendation wording, level of evidence and strength) in the Europe PMC full text were read (2026-12-08); the supporting text under each statement and the discussion were not read'] });
  OC.REFREAD.R33 = [OC.REFREAD.R33[0] + ';苯二氮平類一節的概要、成人推薦表與支持文字於 2026-12-07 重讀', OC.REFREAD.R33[1] + '; the synopsis, adult recommendation table and supporting text of the benzodiazepines section were re-read on 2026-12-07'];
  /* 第二出處:Tintinalli 急診醫學第 9 版(R91)。只掛在重大錯誤規則上當補充依據,不參與計分;
     每條的說明是自己的話摘要,不是原文(2026-12-24 對照線上版,紀錄在 docs/EBM-CRIT-REVIEW.md) */
  Object.assign(OC.REFS, { R91: ["Tintinalli JE, Ma OJ, Yealy DM, et al., eds. Tintinalli's Emergency Medicine: A Comprehensive Study Guide. 9th ed. New York: McGraw-Hill; 2020 (AccessMedicine online edition)", '2020'] });
  Object.assign(OC.REFREAD, { R91: ['線上版 25 個章節的「處置去向」小節與用關鍵字找到的段落(2026-12-24 與 12-30,經學校圖書館訂閱);各章沒有從頭讀到尾。只當重大錯誤規則的第二出處,不作計分依據', 'The disposition sections and keyword-matched passages of 25 chapters of the online edition (2026-12-24 and 12-30, through a university library subscription); no chapter was read from start to finish. Used only as a second source for critical-error rules, not as a basis for scoring'] });
  const T9 = {
    tox_bb: { home: ['194', '出現意識改變、心搏過慢、傳導延遲或低血壓的病人要住加護病房', 'patients with altered mental status, bradycardia, conduction delay or hypotension belong in intensive care'] },
    tox_tca: { home: ['177', '有症狀的病人都要住有監測的病床,中重度住加護病房;觀察 6 小時仍無症狀才不必住院', 'every symptomatic patient needs a monitored bed and moderate to severe toxicity needs intensive care; only those still symptom-free after 6 hours of observation can avoid admission'] },
    tox_op: { home: ['201', '明顯的有機磷中毒要住加護病房;中間症候群在暴露後 1–5 天出現,可能需要呼吸支持', 'significant organophosphate poisoning needs intensive care; the intermediate syndrome appears 1–5 days after exposure and may need respiratory support'] },
    bzd_mixed: { home: ['183', '明顯意識改變、呼吸抑制或低血壓是留觀或住院的適應症', 'marked change in mental status, respiratory depression or hypotension are indications for observation or admission'] },
    tox_sal: { home: ['189', '水楊酸中毒的酸鹼變化常被誤認為敗血症;要連續測到濃度下降才能出院', 'the acid-base picture of salicylate poisoning is often mistaken for sepsis; discharge requires serial levels that are falling'] },
    tox_snake_h: { home: ['212', '打過抗蛇毒血清的病人要住院;腫脹開始消退、凝血恢復才出院(這一章講的是北美蛇種)', 'patients given antivenom are admitted and leave once swelling is receding and coagulation has recovered (the chapter covers North American snakes)'] },
    tox_snake_n: { home: ['212', '初看沒事的咬傷會騙人;至少觀察 6–8 小時才決定去向(這一章講的是北美蛇種)', 'a bite that looks harmless at first can deceive; observe for at least 6–8 hours before deciding disposition (the chapter covers North American snakes)'] },
    ana_shrimp: { noepi: ['14', 'epinephrine 列在第一線治療,抗組織胺不在第一線', 'epinephrine is listed among first-line treatment; antihistamines are not'], home: ['14', '打過 epinephrine 的病人要留觀;原本健康的人在症狀消失後觀察 1–6 小時', 'patients given epinephrine are observed; otherwise healthy patients are watched for 1–6 hours after symptoms resolve'] },
    dka_lowk: { home: ['225', '絕大多數要住有監測的病房;只有早期就醫、能喝水的輕症可以治療 6–12 小時後出院', 'the great majority need a monitored inpatient bed; only mild cases presenting early and able to drink may go home after 6–12 hours of treatment'] },
    ams_hypo: { home: ['224', '長效口服降血糖藥引起的低血糖列在住院考量', 'hypoglycemia caused by long-acting oral agents is listed among the reasons to consider admission'] },
    cp_stemi: { home: ['48', '胸痛或疑似急性冠心症的病人,到院 10 分鐘內做心電圖', 'patients with chest pain or possible acute coronary syndrome get an ECG within 10 minutes of arrival'] },
    cp_zoster: { home: ['48', '胸痛或疑似急性冠心症的病人,到院 10 分鐘內做心電圖', 'patients with chest pain or possible acute coronary syndrome get an ECG within 10 minutes of arrival'] },
    cp_dissection: { home: ['59', '急性主動脈症候群沒有專科會診不可出院,多數要住加護病房', 'no patient with an acute aortic syndrome is discharged without specialty consultation, and most need intensive care'] },
    abd_chole: { home: ['79', '急性膽囊炎或膽管炎要住院;單純膽絞痛才可以出院追蹤', 'acute cholecystitis or cholangitis requires admission; only uncomplicated biliary colic goes home with follow-up'] },
    ap_gall: { home: ['79', '膽源性胰臟炎、生命徵象持續異常都列在住院考量', 'biliary pancreatitis and persistently abnormal vital signs are both listed as reasons to consider admission'] },
    abd_ectopic: { home: ['98', '育齡女性腹痛或出血都要想到子宮外孕;驗孕是診斷的核心', 'ectopic pregnancy is considered in any woman of childbearing age with abdominal pain or bleeding; the pregnancy test is central to the diagnosis'] },
    l_hyperk: { home: ['17', '緊急處置包含連續心電圖監測,膜穩定要立刻做', 'emergency treatment includes continuous ECG monitoring, and membrane stabilization is done immediately'] },
    abd_perf: { home: ['78', '潰瘍併發症一律要會診,多數要住院', 'complications of peptic ulcer always need consultation and most need admission'] },
    sbo_adh: { home: ['83', '腸阻塞的病人要住院,並會診外科', 'patients with bowel obstruction are admitted, with surgical consultation'] },
    tptx: { nodecomp: ['261', '張力性氣胸靠臨床診斷並處置,不等胸部 X 光', 'tension pneumothorax is diagnosed and treated clinically, before a chest radiograph'] },
    heat_exert: { home: ['210', '熱中暑要住院;血行動力不穩或還需要降溫的住加護病房', 'heat stroke requires admission; unstable patients and those still needing cooling go to intensive care'] },
    men_bact: { home: ['174', '高度懷疑時即使初次腦脊髓液陰性,也要住院給經驗性抗生素', 'when suspicion is high, admit for empiric antibiotics even if the first CSF is negative'] },
    cp_pe: { home: ['56', '只有仔細挑選的低風險肺栓塞可以門診治療;心跳 >110 或血氧 <90% 就不算低風險', 'only carefully selected low-risk pulmonary embolism is treated as an outpatient; a pulse >110 or an oxygen saturation <90% is not low risk'] },
    copd_co2: { hio2: ['70', '急性惡化時給氧目標是血氧 88–92%,訂得更高可能有害;給氧可能使高碳酸血症惡化', 'in an exacerbation oxygen is titrated to a saturation of 88–92%, higher targets may cause harm, and oxygen can worsen hypercapnia'] },
    first_stroke: { home: ['167A', '所有急性中風病人都要住進熟悉中風照護、有監測的單位,最好是中風病房', 'all patients with acute stroke are admitted to a monitored unit familiar with stroke care, preferably a stroke unit'] },
    tox_meoh: { home: ['185', '症狀可能延遲出現,尤其同時喝了酒;有明顯症狀的要住加護病房,無法透析的醫院要盡快轉院', 'symptoms may be delayed, especially with ethanol co-ingestion; patients with significant signs need intensive care, and hospitals without hemodialysis should transfer early'] },
    tr_pelvis: { noblood: ['272', '用晶體液、血液與血品復甦;骨盆內可以失血到 4 公升,止血靠手術或血管攝影', 'resuscitate with crystalloid, blood and blood products; up to 4 L can be lost into the pelvis, and bleeding is controlled by surgery or angiography'] },
    ahf_apo: { noo2: ['53', '給氧讓血氧維持在 92% 以上;即使擔心二氧化碳滯留也不要因此不給氧,嚴重時用正壓通氣或插管', 'give oxygen to keep the saturation at or above 92%; do not withhold it over concern about carbon dioxide retention, and use positive pressure ventilation or intubation when severe'] },
  };
  for (const id in T9) for (const rid in T9[id]) { const r = OC.cases[id].rules.crit.find((x) => x.id === rid), v = T9[id][rid]; r.src2 = 'R91'; r.src2n = ['第 ' + v[0] + ' 章:' + v[1], 'Chapter ' + v[0] + ': ' + v[2]]; }
})();
