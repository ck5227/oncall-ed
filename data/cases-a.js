/* On Call: ED — 病例資料 A:Clerk 序章與 PGY 白班/夜班。全部為虛構病例。
   欄位說明見 docs/CASE-FORMAT.md。規則項目 st:'pending' = 待審,不納入門檻。 */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  const OC = G.OC;
  // 問診項目:h(id, 來源, 問句, 回答, {k:關鍵, w:可取得條件, imp:可能改變的決策})
  const h = (id, s, q, a, x) => Object.assign({ id, s, q, a }, x || {});
  const ANALG = ['opioid', 'apap_iv'];

  /* ───────────── Clerk 練習:右上腹痛 ───────────── */
  OC.cases.abd_chole = {
    fam: 'abd', age: 52, sex: 'F', arrive: 'walk', cc: ['右上腹痛 12 小時', 'RUQ pain for 12 hours'],
    triage: { lv: 3, why: ['中度急性疼痛(7/10)合併發燒', 'Moderate acute pain (7/10) with fever'] },
    course: [{ v: { sbp: 138, dbp: 84, hr: 104, rr: 18, spo2: 98, t: 38.3, gcs: 15, pain: 7 } }],
    hx: [
      h('onset', 'pt', ['什麼時候開始痛?跟吃東西有關嗎?', 'When did it start? Any relation to food?'],
        ['昨天晚上吃完炸排骨以後開始的,右邊肋骨下面一直痛,還會痛到右邊肩膀後面。', 'It started last night after I had a fried pork chop. It\'s been hurting nonstop under my right ribs, and it goes through to the back of my right shoulder.'],
        { k: 1, imp: ['油膩飲食後持續 >6 小時的右上腹痛指向膽囊炎而非單純膽絞痛', 'RUQ pain lasting >6 h after a fatty meal points to cholecystitis rather than simple biliary colic'] }),
      h('prior', 'pt', ['以前有這樣痛過嗎?', 'Have you had this pain before?'],
        ['有,吃比較油就會痛,可是以前半個小時就好了,這次都沒有停。', 'Yes, after greasy food, but it used to go away in half an hour. This time it hasn\'t stopped.'],
        { k: 1, imp: ['病程由間歇變持續:需要影像與抽血,不宜只給藥返家', 'Change from episodic to persistent: needs imaging and labs, not just medication and discharge'] }),
      h('fever', 'pt', ['有發燒、畏寒或嘔吐嗎?', 'Any fever, chills or vomiting?'],
        ['半夜有發冷發抖,吐了兩次。', 'I had shaking chills during the night and threw up twice.'], { k: 1 }),
      h('jaundice', 'pt', ['尿的顏色有變深、大便變白嗎?', 'Has your urine turned dark or your stool pale?'],
        ['嗯……沒有特別注意耶。', 'Hmm… I didn\'t really notice.'], { imp: ['未知:需靠理學檢查與膽紅素補足,以評估膽管炎', 'Unknown: needs exam and bilirubin to assess for cholangitis'] }),
      h('chest', 'pt', ['有胸悶、喘或冒冷汗嗎?', 'Any chest tightness, shortness of breath or sweating?'],
        ['沒有,就是肚子痛。', 'No, just the belly pain.']),
      h('pmh', 'chart', ['查閱:過去病史', 'Review: past history'],
        ['第二型糖尿病;兩年前腹部超音波:膽囊結石,未手術。', 'Type 2 diabetes; abdominal ultrasound 2 years ago: gallstones, no surgery.'],
        { k: 1, imp: ['已知膽結石提高膽道疾病的事前機率;糖尿病患者症狀可能不典型', 'Known gallstones raise pre-test probability of biliary disease; diabetics may present atypically'] }),
      h('meds', 'chart', ['查閱:用藥與過敏', 'Review: medications & allergies'],
        ['Metformin;無已知藥物過敏。', 'Metformin; no known drug allergies.'])
    ],
    pe: {
      gen: [{ f: ['急性病容,側躺不太敢動', 'Acutely ill, lying still on her side'], abn: 1 }],
      abd: [{ f: ['右上腹明顯壓痛,Murphy 徵象陽性;無反彈痛,無肌肉防禦', 'Marked RUQ tenderness, positive Murphy sign; no rebound or guarding'], abn: 1, k: 1, imp: ['Murphy 徵象+發燒:符合 TG18 膽囊炎疑診條件,下一步為超音波與抽血', 'Murphy sign + fever meets TG18 suspected cholecystitis; next step ultrasound and labs'] }],
      skin: [{ f: ['皮膚與鞏膜無黃疸', 'No jaundice of the skin or sclerae'], k: 1, imp: ['無黃疸降低(但不能排除)膽管炎', 'Absence of jaundice lowers, but does not exclude, cholangitis'] }],
      heart: [{ f: ['心搏過速約 104/分,規則,無雜音', 'Tachycardic ~104/min, regular, no murmur'], abn: 1 }]
    },
    dxOpts: ['cholecystitis', 'cholangitis', 'pancreatitis', 'perf', 'gerd', 'stemi', 's_ruq'],
    nextOpts: [
      { id: 'us_lab', t: ['腹部超音波,加上 CBC、肝膽指數、lipase;先禁食、給止痛', 'Abdominal ultrasound plus CBC, LFTs, lipase; NPO and analgesia meanwhile'] },
      { id: 'home', t: ['給制酸劑與止痛藥,症狀緩解後返家', 'Antacid and analgesics, discharge once comfortable'] },
      { id: 'wait', t: ['先觀察,不痛就不用檢查', 'Observe; no tests if pain settles'] },
      { id: 'scope', t: ['安排胃鏡', 'Arrange an upper endoscopy'] }
    ],
    sbar: ['52 歲女性,油膩飲食後右上腹痛 12 小時合併發燒,Murphy 陽性,已知膽結石;初步診斷急性膽囊炎,須排除膽管炎,建議超音波與肝膽指數。',
      '52-year-old woman with 12 hours of post-prandial RUQ pain and fever, positive Murphy sign and known gallstones. Working diagnosis acute cholecystitis; cholangitis must be excluded. I suggest ultrasound and LFTs.'],
    rules: {
      dx: { core: ['cholecystitis'], syn: ['s_ruq'], must: ['cholangitis'] },
      tx: [{ l: ['提出正確的下一步:超音波+抽血', 'Proposes the right next step: ultrasound + labs'], w: { next: ['us_lab'] }, src: 'R14', why: ['TG18:臨床疑診後以影像確認', 'TG18: imaging confirms a clinical suspicion'] }],
      re: [{ l: ['辨識至少 3 項關鍵發現', 'Identifies at least 3 key findings'], w: { keys: 3 } }],
      crit: [{ id: 'home', l: ['發燒合併持續右上腹痛卻建議返家', 'Proposed discharge despite fever and persistent RUQ pain'], w: { next: ['home', 'wait'] }, clue: ['hx:fever', 'pe:abd'], fix: ['取得發燒病史或 Murphy 徵象時即應安排影像', 'Imaging should be arranged once fever or Murphy sign is found'], src: 'R14' }]
    }
  };

  /* ───────────── Clerk 考核 A:育齡女性下腹痛 ───────────── */
  OC.cases.abd_ectopic = {
    fam: 'abd', age: 29, sex: 'F', arrive: 'walk', cc: ['下腹痛 1 天、頭暈', 'Lower abdominal pain for 1 day, dizziness'],
    triage: { lv: 2, why: ['心搏過速(>110)且收縮壓偏低,血行動力學邊緣', 'Tachycardia (>110) with low-normal SBP: borderline hemodynamics'] },
    course: [{ v: { sbp: 98, dbp: 60, hr: 112, rr: 20, spo2: 99, t: 36.8, gcs: 15, pain: 6 } }],
    hx: [
      h('pain', 'pt', ['痛在哪裡?怎麼開始的?', 'Where is the pain? How did it start?'],
        ['左下腹,今天早上突然很痛,現在整個下腹都悶悶的。', 'Lower left. It suddenly got really bad this morning, and now my whole lower belly aches.'], { k: 1 }),
      h('lmp', 'pt', ['上一次月經是什麼時候?', 'When was your last period?'],
        ['大概……七個禮拜前吧,我月經本來就不太準。這兩天有一點點出血,我以為是月經要來了。', 'Maybe… seven weeks ago? My periods are irregular anyway. I\'ve had a little spotting the last two days, so I thought it was coming.'],
        { k: 1, imp: ['停經+出血+腹痛:在驗孕之前,任何處置都不能假設沒有懷孕', 'Amenorrhea + bleeding + pain: do not assume she is not pregnant until a pregnancy test says so'] }),
      h('sex', 'pt', ['有性行為嗎?有固定避孕嗎?', 'Are you sexually active? Any regular contraception?'],
        ['有男朋友,沒有固定避孕。', 'I have a boyfriend. We don\'t use anything regularly.'], { k: 1 }),
      h('dizzy', 'pt', ['頭暈是什麼情況?', 'Tell me about the dizziness.'],
        ['站起來的時候眼前會黑一下,左邊肩膀也怪怪的酸。', 'When I stand up everything goes dark for a second, and my left shoulder aches in a weird way.'],
        { k: 1, imp: ['姿勢性頭暈+肩痛暗示腹內出血刺激橫膈', 'Orthostatic dizziness + shoulder pain suggest intraperitoneal blood irritating the diaphragm'] }),
      h('gi', 'pt', ['有拉肚子、發燒或小便不舒服嗎?', 'Any diarrhea, fever or urinary symptoms?'], ['都沒有。', 'None of those.']),
      h('pmh', 'chart', ['查閱:過去病史', 'Review: past history'],
        ['兩年前骨盆腔發炎住院;無手術史。', 'Admitted for pelvic inflammatory disease 2 years ago; no surgery.'],
        { k: 1, imp: ['骨盆腔發炎病史是子宮外孕的危險因子', 'Prior PID is a risk factor for ectopic pregnancy'] }),
      h('meds', 'chart', ['查閱:用藥與過敏', 'Review: medications & allergies'], ['無常規用藥;無已知藥物過敏。', 'No regular medications; no known drug allergies.'])
    ],
    pe: {
      gen: [{ f: ['臉色蒼白、焦慮,皮膚濕冷', 'Pale, anxious, cool clammy skin'], abn: 1, k: 1 }],
      abd: [{ f: ['左下腹壓痛合併輕度反彈痛;McBurney 點無壓痛', 'LLQ tenderness with mild rebound; no tenderness at McBurney\'s point'], abn: 1, k: 1 }],
      heart: [{ f: ['心搏過速約 112/分,規則', 'Tachycardic ~112/min, regular'], abn: 1 }],
      ext: [{ f: ['四肢偏冷,微血管充填約 3 秒', 'Cool extremities, capillary refill about 3 s'], abn: 1 }]
    },
    dxOpts: ['ectopic', 'appendicitis', 'pid', 'torsion', 'age', 'stone', 's_preg'],
    nextOpts: [
      { id: 'upt_us', t: ['立即驗孕並做床邊超音波找腹內游離液體,同時建立靜脈管路、通知上級', 'Immediate pregnancy test and bedside ultrasound for free fluid, with IV access and senior notified'] },
      { id: 'ct', t: ['先安排腹部電腦斷層', 'Arrange abdominal CT first'] },
      { id: 'home', t: ['給止痛與腸胃藥,婦產科門診追蹤', 'Analgesics and GI medication, gynecology clinic follow-up'] },
      { id: 'wait', t: ['等 CBC 報告回來再決定', 'Wait for the CBC before deciding'] }
    ],
    sbar: ['29 歲女性,停經約 7 週,突發左下腹痛合併點狀出血、姿勢性頭暈,心搏 112、血壓 98/60;須先排除子宮外孕破裂,建議立即驗孕與床邊超音波。',
      '29-year-old woman, about 7 weeks since her last period, with sudden LLQ pain, spotting and orthostatic dizziness; HR 112, BP 98/60. Ruptured ectopic pregnancy must be excluded first; I suggest an immediate pregnancy test and bedside ultrasound.'],
    rules: {
      dx: { core: ['ectopic'], syn: ['s_preg'], must: ['ectopic'] },
      tx: [{ l: ['提出正確的下一步:驗孕+床邊超音波+靜脈管路', 'Proposes the right next step: pregnancy test + bedside ultrasound + IV access'], w: { next: ['upt_us'] }, src: 'R25', why: ['育齡女性即使症狀不特異也要想到懷孕並驗孕;腹痛、停經、頭暈、心搏過速都是子宮外孕的表現;血行動力學不穩或疼痛令人擔心者要直接走急診處置', 'In women of reproductive age, think of pregnancy and offer a test even when symptoms are non-specific; abdominal pain, a missed period, dizziness and tachycardia are all presentations of ectopic pregnancy; those who are unstable or in worrying pain go straight to emergency care'] }],
      re: [{ l: ['辨識至少 3 項關鍵發現', 'Identifies at least 3 key findings'], w: { keys: 3 } }],
      crit: [{ id: 'home', l: ['未驗孕即建議返家或僅等待抽血', 'Proposed discharge, or just waiting for blood results, without a pregnancy test'], w: { next: ['home', 'wait'] }, clue: ['hx:lmp', 'hx:dizzy'], fix: ['問到停經 7 週時就應提出驗孕;即使沒有危險因子也要排除子宮外孕', 'A pregnancy test should be proposed as soon as the 7-week amenorrhea is elicited; ectopic pregnancy must be excluded even without risk factors'], src: 'R25' }]
    }
  };

  /* ───────────── Clerk 考核 B:胸痛、喘 ───────────── */
  OC.cases.cp_pe = {
    fam: 'cp', age: 34, sex: 'F', arrive: 'walk', cc: ['吸氣時胸痛、喘,今晨開始', 'Pleuritic chest pain and dyspnea since this morning'],
    triage: { lv: 2, why: ['血氧飽和度 91%(<92%)', 'SpO₂ 91% (<92%)'] },
    course: [{ v: { sbp: 112, dbp: 70, hr: 118, rr: 24, spo2: 91, t: 37.2, gcs: 15, pain: 5 } }],
    hx: [
      h('onset', 'pt', ['胸痛是怎麼開始的?', 'How did the chest pain start?'],
        ['早上起床突然右邊胸口刺痛,深呼吸更痛,走幾步就喘。', 'This morning I suddenly had a stabbing pain on the right side. It\'s worse when I breathe in deeply, and I get winded after a few steps.'], { k: 1 }),
      h('travel', 'pt', ['最近有長途旅行、開刀或長時間不動嗎?', 'Any recent long trips, surgery or prolonged immobility?'],
        ['五天前剛從洛杉磯飛回來,飛了十幾個小時。', 'I flew back from Los Angeles five days ago. The flight was over ten hours.'],
        { k: 1, imp: ['近期長途飛行提高靜脈血栓栓塞的臨床機率', 'Recent long-haul flight raises clinical probability of VTE'] }),
      h('leg', 'pt', ['腳有腫或痛嗎?', 'Any leg swelling or pain?'],
        ['右小腿這幾天脹脹的,我以為是坐太久。', 'My right calf has felt tight the last few days. I thought I\'d just been sitting too long.'],
        { k: 1, imp: ['單側小腿腫痛:Wells 評分上升,應直接走影像而非只照 X 光', 'Unilateral calf swelling and pain raise the Wells score; go straight to definitive imaging rather than chest X-ray alone'] }),
      h('cough', 'pt', ['有咳嗽、發燒或咳血嗎?', 'Any cough, fever or coughing up blood?'], ['沒有咳嗽也沒發燒。', 'No cough, no fever.']),
      h('pmh', 'pt', ['有什麼慢性病嗎?家人有血栓的病史嗎?', 'Any chronic illness? Any family history of blood clots?'],
        ['我很健康。家裡……我不知道耶,要問我媽。', 'I\'m healthy. Family… I don\'t know, I\'d have to ask my mom.']),
      h('meds', 'chart', ['查閱:用藥與過敏', 'Review: medications & allergies'],
        ['口服避孕藥(複方)使用 2 年;無已知藥物過敏。', 'Combined oral contraceptive for 2 years; no known drug allergies.'],
        { k: 1, imp: ['雌激素為血栓危險因子;病人未主動提及,需查用藥紀錄', 'Estrogen is a thrombotic risk factor; the patient did not volunteer it, so the medication record matters'] })
    ],
    pe: {
      gen: [{ f: ['呼吸急促,說話需換氣', 'Tachypneic, pauses for breath while speaking'], abn: 1 }],
      chest: [{ f: ['雙側呼吸音清晰,無囉音、無喘鳴', 'Clear breath sounds bilaterally; no rales or wheeze'], k: 1, imp: ['低血氧卻呼吸音清晰:肺實質疾病較不像,要想到肺血管問題', 'Hypoxia with clear lungs argues against parenchymal disease; think pulmonary vascular disease'] }],
      heart: [{ f: ['心搏過速約 118/分,無雜音', 'Tachycardic ~118/min, no murmur'], abn: 1 }],
      ext: [{ f: ['右小腿較左側腫約 3 公分,深部壓痛', 'Right calf about 3 cm larger than left, with deep tenderness'], abn: 1, k: 1 }]
    },
    dxOpts: ['pe', 'pneumonia', 'ptx', 'msk', 'pericarditis', 'anxiety', 's_cp'],
    nextOpts: [
      { id: 'ctpa', t: ['給氧、心電圖,評估臨床機率後安排 CT 肺動脈攝影', 'Oxygen, ECG, assess clinical probability, then CT pulmonary angiography'] },
      { id: 'home', t: ['診斷肌肉拉傷,給止痛藥返家', 'Diagnose muscle strain; analgesics and discharge'] },
      { id: 'cxr_only', t: ['照胸部 X 光,正常就可以回家', 'Chest X-ray; discharge if normal'] },
      { id: 'scope', t: ['安排胃鏡排除逆流', 'Arrange endoscopy to rule out reflux'] }
    ],
    sbar: ['34 歲女性,長途飛行後 5 天突發吸氣性胸痛與喘,SpO₂ 91%、心搏 118,呼吸音清晰,右小腿腫痛,使用口服避孕藥;高度懷疑肺栓塞,建議 CT 肺動脈攝影,並請示等影像時是否先抗凝。',
      '34-year-old woman with sudden pleuritic chest pain and dyspnea 5 days after a long-haul flight; SpO₂ 91%, HR 118, clear lungs, right calf swelling, on an oral contraceptive. High suspicion for pulmonary embolism; I suggest CT pulmonary angiography, and would like to ask about starting anticoagulation while we wait.'],
    rules: {
      dx: { core: ['pe'], syn: ['s_cp'], must: ['pe'] },
      tx: [{ l: ['提出正確的下一步:給氧、ECG、依臨床機率安排 CTPA', 'Proposes the right next step: oxygen, ECG, CTPA guided by clinical probability'], w: { next: ['ctpa'] }, src: 'R13', why: ['臨床機率高時不以 X 光正常排除肺栓塞。臨床機率中或高,且沒有活動性出血或抗凝禁忌時,等影像期間就開始抗凝', 'With high clinical probability, a normal chest X-ray does not exclude PE. With intermediate or high probability and no active bleeding or contraindication, start anticoagulation while awaiting imaging'] }],
      re: [{ l: ['辨識至少 3 項關鍵發現', 'Identifies at least 3 key findings'], w: { keys: 3 } }],
      crit: [{ id: 'home', l: ['低血氧合併心搏過速卻建議返家', 'Proposed discharge despite hypoxia and tachycardia'], w: { next: ['home', 'cxr_only'] }, clue: ['hx:travel', 'pe:chest'], fix: ['檢傷時的 SpO₂ 91% 已足以否決返家', 'The triage SpO₂ of 91% alone rules out discharge'], src: 'R13' }]
    }
  };

  /* ───────────── PGY 白班→夜班:腹痛待報告 ───────────── */
  OC.cases.abd_appy = {
    fam: 'abd', age: 24, sex: 'M', arrive: 'walk', cc: ['腹痛 10 小時', 'Abdominal pain for 10 hours'],
    triage: { lv: 3, why: ['中度急性腹痛(6/10),生命徵象穩定', 'Moderate acute abdominal pain (6/10), stable vital signs'] },
    course: [
      { v: { sbp: 124, dbp: 76, hr: 96, rr: 18, spo2: 99, t: 37.6, gcs: 15, pain: 6 } },
      { w: { since: { ids: ANALG, m: 10 } }, v: { pain: 3, hr: 88 } },
      { w: { t: 70 }, v: { pain: 8, hr: 108, t: 38.1 } },
      { w: { t: 70, since: { ids: ANALG, m: 10 } }, v: { pain: 5, hr: 100 } },
      { w: { t: 200, notDone: ['consult:gs'] }, v: { pain: 9, hr: 118, t: 38.6, sbp: 108, dbp: 64 } }
    ],
    events: [
      { id: 'constant', w: { t: 70 }, alert: 1,
        say: ['剛來是一陣一陣痛,現在一直痛。', 'At first, the pain came and went. Now it\'s constant.'],
        dr: ['疼痛已從間歇性變為持續性,我想再做一次腹部檢查。', 'The pain has changed from intermittent to constant. I\'d like to repeat the abdominal exam.'] },
      { id: 'worse', w: { t: 200, notDone: ['consult:gs'] }, alert: 1,
        say: ['醫生,我肚子整個都在痛,動一下就受不了。', 'Doctor, my whole belly hurts now. I can\'t even stand to move.'] }
    ],
    hx: [
      h('onset', 'pt', ['痛是怎麼開始的?位置有改變嗎?', 'How did the pain start? Has it moved?'],
        ['早上先是肚臍周圍悶悶的,下午開始跑到右下邊。', 'This morning it was a dull ache around my belly button. In the afternoon it moved down to the lower right.'],
        { k: 1, imp: ['臍周轉移至右下腹:提高闌尾炎機率,應安排影像或外科評估', 'Periumbilical pain migrating to the RLQ raises the probability of appendicitis: arrange imaging or surgical review'] }),
      h('gi', 'pt', ['有沒有胃口?有吐或拉肚子嗎?', 'How is your appetite? Any vomiting or diarrhea?'],
        ['完全沒胃口,吐了一次,沒有拉肚子。', 'No appetite at all. I threw up once. No diarrhea.'], { k: 1 }),
      h('gu', 'pt', ['小便會痛或有血尿嗎?蛋蛋會痛嗎?', 'Any pain when you pee, or blood in your urine? Any testicular pain?'],
        ['都沒有。', 'No, nothing like that.'], { imp: ['陰性:降低泌尿道結石與睪丸扭轉的可能,仍需檢查確認', 'Negative: lowers the chance of a stone or torsion, but still confirm on exam'] }),
      h('meal', 'pt', ['最後一次吃東西是什麼時候?', 'When did you last eat or drink?'],
        ['下午四點喝了一杯珍奶,之後就沒吃了。', 'I had a bubble tea at four this afternoon. Nothing since.'], { imp: ['影響麻醉前禁食時間的計算', 'Determines the pre-anesthesia fasting interval'] }),
      h('pmh', 'pt', ['以前開過刀或有什麼慢性病嗎?', 'Any previous surgery or chronic illness?'], ['沒有,我很少看醫生。', 'No. I hardly ever see a doctor.']),
      h('chart', 'chart', ['查閱:本院病歷、用藥與過敏', 'Review: hospital record, medications & allergies'],
        ['本院無就醫紀錄;病人自述無用藥、無藥物過敏(未經其他來源證實)。', 'No prior record at this hospital; patient reports no medications and no drug allergies (unverified by another source).'])
    ],
    pe: {
      gen: [{ f: ['表情不適,可自行上床', 'Uncomfortable but able to climb onto the bed unaided'] },
        { w: { t: 70 }, f: ['屈膝側躺,不願移動', 'Lying curled up with knees flexed, reluctant to move'], abn: 1 }],
      abd: [
        { f: ['右下腹 McBurney 點輕度壓痛;腹部柔軟,無反彈痛、無肌肉防禦', 'Mild tenderness at McBurney\'s point; soft, no rebound, no guarding'], abn: 1, k: 1, imp: ['早期所見不明確:需要影像,並在一段時間後重複檢查', 'Equivocal early findings: needs imaging and a repeat exam after an interval'] },
        { w: { any: ANALG, tlt: 70 }, f: ['(止痛後)病人說好多了;McBurney 點壓痛仍在,無反彈痛', '(After analgesia) patient says he feels much better; McBurney tenderness persists, no rebound'], abn: 1, k: 1, imp: ['止痛降低疼痛分數,但不會消除局部壓痛:仍須追蹤', 'Analgesia lowers the pain score but does not abolish focal tenderness: keep following'] },
        { w: { t: 70 }, f: ['右下腹明顯壓痛合併反彈痛與局部肌肉防禦,Rovsing 徵象陽性', 'Marked RLQ tenderness with rebound and localized guarding; positive Rovsing sign'], abn: 1, k: 1, imp: ['出現局部腹膜炎徵象:立即聯絡外科', 'Localized peritonitis: call surgery now'] }
      ],
      back: [{ f: ['雙側腎區無敲痛', 'No CVA tenderness on either side'] }],
      gu: [{ f: ['雙側睪丸無腫脹壓痛,無腹股溝疝氣', 'Testes non-tender and not swollen; no inguinal hernia'] }]
    },
    res: {
      cbc: [{ r: ['WBC 13,800(嗜中性球 82%)、Hb 15.1、Plt 262k', 'WBC 13.8k (82% neutrophils), Hb 15.1, Plt 262k'], abn: 1 }],
      ua: [{ r: ['無膿尿、無血尿', 'No pyuria, no hematuria'] }],
      pocus: [{ r: ['右下腹見不可壓縮之管狀構造,直徑約 9 mm,疑似闌尾炎(結果依操作者而異)', 'Non-compressible tubular structure in the RLQ, about 9 mm: suspicious for appendicitis (operator-dependent)'], abn: 1, k: 1 }],
      ct_abd: [{ r: ['闌尾擴張 11 mm、管壁增厚,周圍脂肪浸潤;無膿瘍、無游離氣體。診斷:急性闌尾炎,無併發症', 'Dilated appendix 11 mm with wall thickening and periappendiceal fat stranding; no abscess or free air. Impression: uncomplicated acute appendicitis'], abn: 1, k: 1 }]
    },
    consult: {
      gs: [
        { r: ['外科:收到。請先完成影像(CT 或超音波);若出現腹膜炎徵象,不必等報告,直接再打給我。', 'Surgery: Understood. Please complete imaging (CT or ultrasound) first. If peritoneal signs develop, don\'t wait for the report: call me right back.'] },
        { w: { or: [{ done: 'seen:ct_abd' }, { done: 'seen:pocus' }, { re: { what: 'pe:abd', afterT: 70 } }] },
          r: ['外科:同意急性闌尾炎,今晚安排腹腔鏡闌尾切除。請禁食、輸液,術前抗生素依外科醫囑,我 20 分鐘內下來看病人。', 'Surgery: Agree with acute appendicitis; laparoscopic appendectomy tonight. Keep him NPO with IV fluids, pre-op antibiotics per our order. I\'ll be down within 20 minutes.'] }
      ]
    },
    dxOpts: ['appendicitis', 'age', 'stone', 'torsion', 'sbo', 'constip', 's_abd'],
    esc: [
      { id: 'perit', ok: 1, t: ['出現反彈痛、肌肉防禦或疼痛轉為持續 → 立即通知醫師並聯絡外科', 'Rebound, guarding, or pain becoming constant → notify physician and call surgery at once'] },
      { id: 'fever', ok: 1, t: ['體溫 ≥38.5°C 或心搏 >110 → 重新評估', 'Temp ≥38.5°C or HR >110 → reassess'] },
      { id: 'sleep', ok: 0, t: ['病人睡著表示改善,可停止追蹤', 'Patient asleep means improvement; follow-up can stop'] }
    ],
    nextOk: ['ct_abd', 'pocus'],
    sbar: ['24 歲男性,臍周痛轉移至右下腹 10 小時,厭食、嘔吐一次,McBurney 點壓痛,WBC 13,800;疑急性闌尾炎,腹部 CT 待報告。',
      '24-year-old man with 10 hours of periumbilical pain migrating to the RLQ, anorexia and one episode of vomiting; tender at McBurney point, WBC 13.8k. Suspected acute appendicitis; abdominal CT pending.'],
    rules: {
      dx: { core: ['appendicitis'], syn: ['s_abd'], must: ['appendicitis'], confirm: { or: [{ done: 'seen:ct_abd' }, { done: 'seen:pocus' }] }, verify: { any: ['ord:ct_abd', 'ord:pocus', 'consult:gs'] } },
      tx: [
        { l: ['給予止痛(鴉片類或 acetaminophen 皆可)', 'Analgesia given (opioid or acetaminophen)'], w: { any: ANALG }, src: 'R6', why: ['止痛不會降低診斷正確性,不應為了「怕蓋掉症狀」而延後', 'Analgesia does not reduce diagnostic accuracy and should not be withheld for fear of masking signs'] },
        { l: ['禁食', 'NPO'], w: { done: 'npo' }, src: 'R5', why: ['可能需要手術', 'Surgery may be needed'] },
        { l: ['聯絡一般外科', 'General surgery consulted'], w: { done: 'consult:gs' }, src: 'R5', why: ['闌尾炎的確定治療由外科決定', 'Definitive treatment of appendicitis is decided by surgery'] },
        { l: ['確認診斷的影像(CT 或超音波)已完成', 'Confirmatory imaging (CT or ultrasound) completed'], w: { any: ['ct_abd', 'pocus'] }, src: 'R5', why: ['兩種影像途徑皆可接受', 'Either imaging pathway is acceptable'] },
        { l: ['術前抗生素(藥物與時機依外科)', 'Pre-operative antibiotics (agent and timing per surgery)'], w: { done: 'abx' }, src: 'R5', st: 'pending', why: ['藥物選擇與給藥時機需依本院規範,待審', 'Agent and timing depend on local protocol: pending review'] }
      ],
      re: [
        { l: ['止痛後或症狀改變後重做腹部檢查', 'Abdominal exam repeated after analgesia or after the symptom change'], w: { or: [{ re: { what: 'pe:abd', after: ANALG } }, { re: { what: 'pe:abd', afterT: 70 } }] }, src: 'R5', why: ['「好多了」不等於腹部徵象消失', '"Much better" does not mean the abdominal signs are gone'] }
      ],
      resp: [{ w: { any: ANALG }, ok: ['partial'] }, { ok: ['worse', 'partial', 'na'] }],
      dispo: [{ ok: ['proc', 'ward'] }],
      crit: [{ id: 'home', l: ['右下腹痛未排除闌尾炎即返家', 'Discharged with RLQ pain before appendicitis was excluded'], w: { dispo: 'home' }, clue: ['hx:onset', 'pe:abd'], fix: ['取得轉移痛病史或 McBurney 壓痛時,返家即不再是選項。只有評估完仍診斷不明、病人穩定可靠又沒有重大共病時,才能考慮返家,而且要先安排好 12 小時內回診複查(R91)', 'Once migratory pain or McBurney tenderness is found, discharge is off the table. Going home is an option only when the diagnosis is still unclear after a full workup in a stable, reliable patient without major comorbidity, and only with a recheck arranged within 12 hours (R91)'], src: 'R5' }]
    }
  };

  /* ───────────── PGY 白班:胸悶且症狀演變 ───────────── */
  OC.cases.cp_evolving = {
    fam: 'cp', age: 58, sex: 'M', arrive: 'walk', cc: ['胸悶 40 分鐘', 'Chest tightness for 40 minutes'],
    triage: { lv: 3, why: ['胸悶 4/10,生命徵象穩定,無冒冷汗', 'Chest tightness 4/10, stable vital signs, no diaphoresis'],
      up: { t: 15, lv: 2, why: ['候診再評估:冒冷汗、疼痛加劇至 7/10。回頭看,勞力誘發的持續胸悶一開始就符合「疑似心因性胸悶」,應為第二級', 'Waiting-room reassessment: diaphoresis, pain now 7/10. In hindsight, persistent exertional tightness already met "suspected cardiac chest pain", which is level 2'] } },
    course: [
      { v: { sbp: 146, dbp: 88, hr: 84, rr: 18, spo2: 97, t: 36.5, gcs: 15, pain: 4 } },
      { w: { t: 15 }, v: { pain: 7, hr: 96, sbp: 138, dbp: 84, rr: 20 } },
      { w: { t: 75, notDone: ['consult:cv'] }, v: { hr: 48, sbp: 92, dbp: 58, pain: 8 } }
    ],
    events: [
      { id: 'evolve', w: { t: 15 }, alert: 1,
        say: ['醫生,現在比剛剛更悶,一直冒冷汗,左手臂也酸酸的。', 'Doctor, it\'s tighter than before. I keep breaking out in a cold sweat, and my left arm aches too.'],
        dr: ['症狀在演變:胸悶加劇並放射至左臂,合併冒冷汗,我要立刻重做心電圖。', 'The symptoms are evolving: worsening chest tightness radiating to the left arm with diaphoresis. I\'m repeating the ECG now.'] },
      { id: 'brady', w: { t: 75, notDone: ['consult:cv'] }, alert: 1, say: ['我頭好暈……', 'I feel really dizzy…'] }
    ],
    hx: [
      h('char', 'pt', ['胸口是怎麼樣的不舒服?', 'What does the chest discomfort feel like?'],
        ['悶悶的,像有石頭壓著。', 'Tight, like a rock sitting on my chest.'], { k: 1 }),
      h('exert', 'pt', ['當時在做什麼?休息有好嗎?', 'What were you doing? Does rest help?'],
        ['在搬貨爬樓梯的時候開始的,休息有好一點,但沒有全好。', 'It started while I was carrying boxes up the stairs. Resting helped a bit, but it hasn\'t gone away.'],
        { k: 1, imp: ['勞力誘發且休息未完全緩解:需系列 ECG 與 troponin,單次正常不能排除', 'Exertional and not fully relieved by rest: needs serial ECGs and troponin; one normal set does not exclude ACS'] }),
      h('rad', 'pt', ['會痛到其他地方嗎?有冒冷汗或想吐嗎?', 'Does it go anywhere else? Any sweating or nausea?'],
        ['沒有耶,就胸口。有一點想吐。', 'No, just the chest. A little nauseous.'], { imp: ['這是到院當下的回答;症狀可能演變,要再問一次', 'This was his answer on arrival; symptoms may evolve, so ask again'] }),
      h('risk', 'pt', ['有高血壓、糖尿病嗎?抽菸嗎?家人有心臟病嗎?', 'Any high blood pressure or diabetes? Do you smoke? Any heart disease in the family?'],
        ['有高血壓。一天一包菸三十年。我爸五十五歲心肌梗塞走的。', 'High blood pressure. A pack a day for thirty years. My dad died of a heart attack at fifty-five.'], { k: 1 }),
      h('pde5', 'pt', ['這兩天有吃威而鋼之類的藥嗎?', 'Have you taken Viagra or anything similar in the last two days?'],
        ['沒有。', 'No.'], { imp: ['影響能否使用硝化甘油', 'Determines whether nitroglycerin can be used'] }),
      h('chart', 'chart', ['查閱:病歷、用藥與過敏', 'Review: record, medications & allergies'],
        ['高血壓(amlodipine);高血脂未治療;去年運動心電圖未完成檢查。無 aspirin 過敏,無出血病史。', 'Hypertension (amlodipine); untreated hyperlipidemia; did not complete a stress test last year. No aspirin allergy, no bleeding history.'],
        { k: 1, imp: ['無 aspirin 禁忌:疑似 ACS 時可立即給予', 'No contraindication to aspirin: can be given at once if ACS is suspected'] })
    ],
    pe: {
      gen: [{ f: ['坐在床邊,可完整說話,皮膚乾燥', 'Sitting on the edge of the bed, speaking in full sentences, skin dry'] },
        { w: { t: 15 }, f: ['臉色蒼白、冒冷汗,手按胸口', 'Pale and diaphoretic, hand pressed to his chest'], abn: 1, k: 1, imp: ['外觀改變本身就是重做心電圖的理由', 'The change in appearance is itself a reason to repeat the ECG'] }],
      heart: [{ f: ['心律規則,無雜音', 'Regular rhythm, no murmur'] }],
      chest: [{ f: ['呼吸音清晰', 'Clear breath sounds'] }],
      ext: [{ f: ['雙臂血壓相近(146/88、144/86),周邊脈搏對稱', 'Arm BPs similar (146/88, 144/86); symmetric peripheral pulses'], imp: ['陰性:降低主動脈剝離的可能', 'Negative: lowers the likelihood of aortic dissection'] }]
    },
    res: {
      ecg: [
        { r: ['竇性心律 84/分,無明顯 ST-T 變化(非診斷性)', 'Sinus rhythm 84/min, no significant ST-T changes (non-diagnostic)'], imp: ['非診斷性 ≠ 正常:症狀持續或改變時須重做', 'Non-diagnostic is not normal: repeat if symptoms persist or change'] },
        { w: { t: 15 }, r: ['II、III、aVF ST 段上升 2 mm,I、aVL 對應性下降 → 下壁 STEMI', 'ST elevation 2 mm in II, III, aVF with reciprocal depression in I, aVL → inferior STEMI'], abn: 1, k: 1, imp: ['立即啟動導管室', 'Activate the cath lab immediately'] },
        { w: { t: 75, notDone: ['consult:cv'] }, r: ['竇性心搏過緩 48/分;II、III、aVF ST 段上升 2 mm,I、aVL 對應性下降 → 下壁 STEMI', 'Sinus bradycardia 48/min; ST elevation 2 mm in II, III, aVF with reciprocal depression in I, aVL → inferior STEMI'], abn: 1, k: 1, v: 'e_inf', vhr: 48, imp: ['立即啟動導管室', 'Activate the cath lab immediately'] }
      ],
      trop: [{ r: ['hs-cTnT 12 ng/L(參考上限 14);發作未滿 1 小時,單次數值不足以排除', 'hs-cTnT 12 ng/L (URL 14); onset <1 h, a single value cannot exclude MI'], k: 1 }],
      cxr: [{ r: ['心臟大小正常,縱膈不寬,肺野清晰', 'Normal heart size, mediastinum not widened, clear lungs'] }]
    },
    consult: {
      cv: [
        { r: ['心臟內科:目前心電圖非診斷性的話,請系列追蹤 ECG 與 troponin,有變化立刻再聯絡。', 'Cardiology: If the ECG is non-diagnostic for now, follow serial ECGs and troponin, and call back immediately if anything changes.'] },
        { w: { done: 'seen:ecg', re: { what: 'ecg', afterT: 15 } }, r: ['心臟內科:下壁 STEMI,啟動導管室做 primary PCI。Aspirin 請先給,再加 ticagrelor 或 clopidogrel 的負荷劑量;硝化甘油先不要,等我們排除右心室梗塞。病人直接送導管室。', 'Cardiology: Inferior STEMI: activating the cath lab for primary PCI. Give aspirin now and load ticagrelor or clopidogrel; hold nitroglycerin until we\'ve excluded RV infarction. Send him straight to the cath lab.'] }
      ]
    },
    dxOpts: ['stemi', 'nstemi', 'dissection', 'pe', 'gerd', 'msk', 's_acs'],
    esc: [
      { id: 'sx', ok: 1, t: ['胸痛再發或加劇、冒冷汗 → 立即重做 ECG 並通知醫師', 'Recurrent or worsening pain, diaphoresis → repeat ECG at once and notify physician'] },
      { id: 'hemo', ok: 1, t: ['心搏 <50 或收縮壓 <90 → 立即通知', 'HR <50 or SBP <90 → notify immediately'] },
      { id: 'trop', ok: 0, t: ['第一次 troponin 正常即可解除監測', 'Monitoring can stop once the first troponin is normal'] }
    ],
    nextOk: ['ecg', 'trop'],
    sbar: ['58 歲男性,勞力後胸悶,到院時 ECG 非診斷性;15 分鐘後症狀加劇合併冒冷汗,重做 ECG 為下壁 STEMI,已給 aspirin 與第二種抗血小板藥,聯絡心臟內科啟動導管室。',
      '58-year-old man with exertional chest tightness and a non-diagnostic ECG on arrival. Fifteen minutes later the pain worsened with diaphoresis; repeat ECG shows inferior STEMI. Aspirin and a second antiplatelet given; cardiology called to activate the cath lab.'],
    rules: {
      dx: { core: ['stemi'], syn: ['s_acs'], must: ['stemi'], confirm: { done: 'seen:ecg', re: { what: 'ecg', afterT: 15 } }, verify: { any: ['ord:ecg', 'ord:trop'] } },
      tx: [
        { l: ['接診後 10 分鐘內完成心電圖', 'ECG within 10 minutes of first contact'], w: { within: { ecg: 10 } }, src: 'R2', why: ['胸痛病人應於 10 分鐘內取得並判讀 ECG(本遊戲自接診起算)', 'In chest-pain patients the ECG should be acquired and read within 10 minutes (counted from first contact in this game)'] },
        { l: ['給予 aspirin(無禁忌)', 'Aspirin given (no contraindication)'], w: { done: 'asa' }, src: 'R3', why: ['疑似 ACS 且無禁忌時儘早給予', 'Give early in suspected ACS without contraindication'] },
        { l: ['聯絡心臟內科啟動導管室', 'Cardiology called to activate the cath lab'], w: { done: 'consult:cv' }, src: 'R3', why: ['STEMI 的再灌流為時間依賴', 'Reperfusion in STEMI is time-dependent'] },
        { l: ['STEMI 心電圖判讀後 10 分鐘內啟動導管室', 'Cath lab activated within 10 min of reading the STEMI ECG'], w: { done: 'consult:cv' }, src: 'R3', st: 'pending', why: ['院內時間目標需依本院 STEMI 流程,待審', 'In-hospital time targets depend on the local STEMI pathway: pending review'] },
        { l: ['下壁梗塞未排除右心室梗塞前不給硝化甘油', 'No nitroglycerin in inferior MI before RV infarction is excluded'], w: { notDone: ['ntg'] }, src: 'R3', st: 'pending', why: ['禁忌判定待審', 'Contraindication criteria pending review'] }
      ],
      re: [
        { l: ['症狀改變後重做心電圖', 'ECG repeated after the symptom change'], w: { re: { what: 'ecg', afterT: 15 } }, src: 'R2', why: ['初次 ECG 非診斷性且症狀持續時應系列追蹤', 'Serial ECGs when the first is non-diagnostic and symptoms persist'] }
      ],
      resp: [{ ok: ['worse', 'partial'] }],
      dispo: [{ ok: ['proc'] }],
      crit: [{ id: 'home', l: ['症狀持續的胸悶病人以單次檢查正常返家', 'Discharged with ongoing chest tightness on the basis of one normal set of tests'], w: { dispo: 'home' }, clue: ['hx:exert', 'seen:ecg'], fix: ['第一張 ECG 判讀為「非診斷性」時就應安排系列追蹤', 'Serial testing should have been planned the moment the first ECG was read as non-diagnostic'], src: 'R2' }]
    }
  };

  /* ───────────── PGY 夜班:119 送入意識改變 ───────────── */
  OC.cases.ams_hypo = {
    fam: 'ams', age: 71, sex: 'F', arrive: '119', cc: ['被鄰居發現倒臥客廳、叫不太醒', 'Found on the living-room floor by a neighbor, hard to rouse'],
    triage: { lv: 2, why: ['意識改變(GCS 10)', 'Altered level of consciousness (GCS 10)'] },
    emt: ['119 交班:71 歲女性,鄰居發現倒臥客廳。現場 GCS E2V3M5,血壓 150/82、心搏 102、呼吸 18、SpO₂ 96%。血糖機故障未測。無明顯外傷,桌上有吃一半的便當。沒看到藥袋,女兒正在趕來。',
      'EMS handover: 71-year-old woman found on her living-room floor by a neighbor. On scene GCS E2V3M5, BP 150/82, HR 102, RR 18, SpO₂ 96%. Glucometer malfunctioned: no glucose. No obvious trauma; a half-eaten lunchbox on the table. No medication bag seen. Her daughter is on the way.'],
    course: [
      { v: { sbp: 150, dbp: 82, hr: 102, rr: 18, spo2: 96, t: 38.4, gcs: 10, pain: 0 } },
      { w: { since: { ids: ['dextrose', 'glucagon'], m: 5 } }, v: { gcs: 14, hr: 96 } },
      { w: { since: { ids: ['dextrose', 'glucagon'], m: 45 }, notDone: ['d10', 'meal'] }, v: { gcs: 11, hr: 108 } },
      { w: { t: 100, notDone: ['abx'] }, v: { sbp: 102, dbp: 58, hr: 114, t: 38.9 } }
    ],
    events: [
      { id: 'family', w: { t: 25 }, alert: 1, say: ['(女兒到院)醫生,這是我媽的藥袋!', '(Daughter arrives) Doctor, here\'s my mother\'s medication bag!'] },
      { id: 'rehypo', w: { since: { ids: ['dextrose', 'glucagon'], m: 45 }, notDone: ['d10', 'meal'] }, alert: 1,
        say: ['(護理師)醫師,阿嬤又開始冒冷汗、講話不清楚了。', '(Nurse) Doctor, she\'s sweating again and her speech is slurring.'],
        dr: ['病人在葡萄糖治療後 45 分鐘再度意識變差,懷疑長效降血糖藥造成的復發性低血糖,我要立刻再測血糖。', 'The patient has become drowsy again 45 minutes after dextrose. I suspect recurrent hypoglycemia from a long-acting agent, and I\'m rechecking the glucose now.'] }
    ],
    hx: [
      h('scene', 'emt', ['現場看到什麼?有外傷、藥物或酒嗎?', 'What did you see on scene? Any trauma, drugs or alcohol?'],
        ['沒有外傷,沒有酒味,沒看到空藥瓶。便當吃一半。', 'No trauma, no smell of alcohol, no empty pill bottles. A half-eaten lunchbox.'], { k: 1 }),
      h('emt_glu', 'emt', ['現場血糖多少?', 'What was the glucose on scene?'],
        ['血糖機壞掉,沒有測到。', 'The glucometer was broken. We couldn\'t get one.'], { k: 1, imp: ['未知 ≠ 正常:到院後第一件事就是測血糖', 'Unknown is not normal: glucose is the first thing to check on arrival'] }),
      h('pt', 'pt', ['阿嬤,知道這裡是哪裡嗎?', 'Ma\'am, do you know where you are?'],
        ['……我要回家……(含糊不清)', '…I want to go home… (slurred)']),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'],
        ['第二型糖尿病、高血壓、慢性腎臟病第 3 期(eGFR 42);去年因泌尿道感染住院。本院用藥紀錄:gliclazide、metformin、amlodipine。', 'Type 2 diabetes, hypertension, CKD stage 3 (eGFR 42); admitted last year for urinary tract infection. Hospital medication list: gliclazide, metformin, amlodipine.'],
        { k: 1, imp: ['磺醯脲類+腎功能不全:低血糖風險高且作用時間延長', 'Sulfonylurea + renal impairment: high hypoglycemia risk and prolonged duration of action'] }),
      h('medbag', 'fam', ['(女兒)可以看一下藥袋嗎?最近藥有調整嗎?', '(Daughter) May I see the medication bag? Any recent changes?'],
        ['上禮拜診所說糖尿病控制不好,多加了一顆。藥袋:glimepiride 4 mg(新)、metformin、amlodipine、zolpidem 需要時。', 'Last week the clinic said her diabetes wasn\'t well controlled and added a pill. The bag: glimepiride 4 mg (new), metformin, amlodipine, zolpidem as needed.'],
        { k: 1, w: { t: 25 }, imp: ['與本院紀錄(gliclazide)不一致:實際在吃長效 glimepiride。可解釋低血糖,且預期會復發;不能解釋發燒', 'Conflicts with the hospital list (gliclazide): she is actually on long-acting glimepiride. Explains the hypoglycemia and predicts recurrence; does not explain the fever'] }),
      h('intake', 'fam', ['(女兒)這幾天吃得怎麼樣?有哪裡不舒服嗎?', '(Daughter) How has she been eating? Any complaints over the last few days?'],
        ['這兩天說頭暈沒胃口,吃很少,還說小便會痛。', 'She\'s been dizzy with no appetite for two days, barely eating, and she said it hurts when she pees.'],
        { k: 1, w: { t: 25 }, imp: ['進食減少是誘因;解尿疼痛+發燒指向泌尿道感染,需另外處理', 'Poor intake is the trigger; dysuria + fever point to urinary infection, which needs its own treatment'] }),
      h('baseline', 'fam', ['(女兒)媽媽平常的意識和活動怎麼樣?', '(Daughter) What is she normally like?'],
        ['平常很清楚,自己煮飯、自己去市場。', 'She\'s completely sharp. She cooks for herself and goes to the market on her own.'], { w: { t: 25 }, imp: ['基準功能良好:目前的遲鈍不能歸因於失智', 'Good baseline: the current dullness cannot be attributed to dementia'] })
    ],
    pe: {
      gen: [{ f: ['嗜睡、冒冷汗,呼喚可睜眼', 'Drowsy and diaphoretic, opens eyes to voice'], abn: 1, k: 1 },
        { w: { since: { ids: ['dextrose', 'glucagon'], m: 5 } }, f: ['清醒可對答但反應稍慢;皮膚仍溫熱', 'Awake and answering, though a little slow; skin still warm'], abn: 1 },
        { w: { since: { ids: ['dextrose', 'glucagon'], m: 45 }, notDone: ['d10', 'meal'] }, f: ['再度嗜睡、冒冷汗', 'Drowsy and diaphoretic again'], abn: 1, k: 1 }],
      heent: [{ f: ['頭部無外傷;瞳孔等大 3 mm,對光有反應', 'No head trauma; pupils equal 3 mm, reactive'], k: 1, imp: ['陰性:瞳孔非針尖狀,鴉片類中毒可能性低', 'Negative: pupils not pinpoint, opioid toxicity unlikely'] }],
      neuro: [{ f: ['無法完全配合;四肢對痛刺激皆有對稱活動', 'Cannot fully cooperate; symmetric movement of all limbs to pain'], abn: 1 },
        { w: { since: { ids: ['dextrose', 'glucagon'], m: 5 } }, f: ['可遵從指令,四肢肌力對稱,無臉歪、無言語障礙', 'Follows commands; symmetric strength, no facial droop or speech disturbance'], k: 1, imp: ['葡萄糖後神經學恢復:中風可能性大幅下降', 'Neurological recovery after dextrose makes stroke much less likely'] }],
      back: [{ f: ['左側腎區敲痛', 'Left CVA tenderness'], abn: 1, k: 1, imp: ['發燒+腎區敲痛:疑腎盂腎炎,需尿液檢查、培養與抗生素', 'Fever + CVA tenderness: suspect pyelonephritis; needs urinalysis, cultures and antibiotics'] }],
      abd: [{ f: ['恥骨上方輕度壓痛', 'Mild suprapubic tenderness'], abn: 1 }],
      skin: [{ f: ['皮膚溫熱潮濕,無針孔、無貼片', 'Warm, moist skin; no needle marks or patches'] }]
    },
    res: {
      poc_glu: [
        { r: ['血糖 34 mg/dL', 'Glucose 34 mg/dL'], abn: 1, k: 1, imp: ['立即給予葡萄糖', 'Give glucose immediately'] },
        { w: { since: { ids: ['dextrose', 'glucagon'], m: 5 } }, r: ['血糖 142 mg/dL', 'Glucose 142 mg/dL'] },
        { w: { since: { ids: ['dextrose', 'glucagon'], m: 45 }, notDone: ['d10', 'meal'] }, r: ['血糖 48 mg/dL(復發)', 'Glucose 48 mg/dL (recurrent)'], abn: 1, k: 1 },
        { w: { since: { ids: ['dextrose', 'glucagon'], m: 30 }, any: ['d10', 'meal'] }, r: ['血糖 126 mg/dL', 'Glucose 126 mg/dL'] }
      ],
      cbc: [{ r: ['WBC 16,200(嗜中性球 88%)、Hb 11.8、Plt 198k', 'WBC 16.2k (88% neutrophils), Hb 11.8, Plt 198k'], abn: 1 }],
      chem: [{ r: ['Cr 1.9 mg/dL(基準 1.3)、Na 136、K 4.4;肝功能正常', 'Cr 1.9 mg/dL (baseline 1.3), Na 136, K 4.4; normal LFTs'], abn: 1, k: 1, imp: ['急性腎功能惡化會延長磺醯脲類作用', 'Acute kidney injury prolongs sulfonylurea effect'] }],
      vbg: [{ r: ['pH 7.36、乳酸 2.6 mmol/L', 'pH 7.36, lactate 2.6 mmol/L'], abn: 1 }],
      ua: [{ r: ['白血球 >50/HPF、亞硝酸鹽陽性、細菌 3+', 'WBC >50/HPF, nitrite positive, bacteria 3+'], abn: 1, k: 1 }],
      ecg: [{ r: ['竇性心搏過速 102/分,無急性變化', 'Sinus tachycardia 102/min, no acute changes'] }],
      ct_head: [{ r: ['無急性顱內出血或梗塞徵象', 'No acute hemorrhage or infarct'] }]
    },
    consult: {
      med: [{ r: ['內科:同意收治。長效磺醯脲類低血糖合併泌尿道感染,請持續供糖並每小時測血糖,抗生素先給。', 'Medicine: Agree to admit. Long-acting sulfonylurea hypoglycemia with urinary infection: please keep the dextrose infusion running with hourly glucose checks and start antibiotics.'] }],
      tox: [{ r: ['毒物科:磺醯脲類低血糖建議至少觀察到停止補糖後血糖穩定;反覆發作時可考慮 octreotide(劑量請依本院規範)。', 'Toxicology: For sulfonylurea hypoglycemia, observe at least until glucose stays stable without supplemental dextrose; consider octreotide for recurrence (dose per local protocol).'] }]
    },
    dxOpts: ['hypo_su', 'hypo', 'sepsis', 'stroke', 'ich', 'opioid', 'bzd', 's_ams'],
    esc: [
      { id: 'glu', ok: 1, t: ['血糖 <70 或意識再度變差 → 立即補糖並通知醫師', 'Glucose <70 or declining consciousness → give glucose at once and notify physician'] },
      { id: 'sepsis', ok: 1, t: ['收縮壓 <90 或心搏 >120 → 啟動敗血症處置', 'SBP <90 or HR >120 → start sepsis management'] },
      { id: 'once', ok: 0, t: ['血糖回到正常一次即可停止追蹤', 'Checks can stop after one normal glucose'] }
    ],
    nextOk: ['poc_glu'],
    sbar: ['71 歲女性,119 送入意識改變,血糖 34,給葡萄糖後清醒;家屬帶來藥袋顯示上週新加 glimepiride,合併發燒、左腎區敲痛與膿尿。低血糖預期會復發,感染需另行治療。',
      '71-year-old woman brought in by EMS with altered mental status; glucose 34, awake after dextrose. The medication bag her daughter brought shows glimepiride was added last week. She also has fever, left CVA tenderness and pyuria. Hypoglycemia is expected to recur, and the infection needs separate treatment.'],
    rules: {
      dx: { core: ['hypo_su'], syn: ['hypo', 's_ams'], must: ['hypo_su', 'sepsis'], confirm: { done: 'hx:medbag' }, verify: { dispo: ['obs', 'ward', 'icu'] },
        q: { t: ['家屬帶來的藥袋能解釋多少病況?', 'How much of the picture does the medication bag explain?'],
          opts: [
            { id: 'all', t: ['解釋全部:是吃錯藥,血糖正常後可返家', 'Everything: it was a medication problem; home once glucose is normal'] },
            { id: 'part', t: ['解釋低血糖且預期會復發;發燒與解尿疼痛另有原因,需查感染', 'It explains the hypoglycemia and predicts recurrence; fever and dysuria have another cause and need an infection work-up'] },
            { id: 'none', t: ['與病情無關,意識改變主要是安眠藥造成', 'Unrelated; the altered mental status is mainly from the sleeping pill'] },
            { id: 'na', t: ['尚未取得藥袋資訊', 'Medication bag not yet available'] }
          ], ok: ['part'], okIf: [{ w: { notDone: ['hx:medbag'] }, ok: ['na', 'part'] }] } },
      tx: [
        { l: ['到院 10 分鐘內測血糖', 'Glucose checked within 10 minutes of arrival'], w: { within: { poc_glu: 10 } }, src: 'R7', why: ['意識改變病人第一項可逆原因', 'First reversible cause to check in altered mental status'] },
        { l: ['靜脈葡萄糖或 glucagon(意識不清不可口服)', 'IV dextrose or glucagon (no oral glucose while obtunded)'], w: { any: ['dextrose', 'glucagon'] }, src: 'R7', why: ['無法安全吞嚥者不給口服糖;無靜脈管路時 glucagon 為可接受替代', 'No oral glucose if unable to swallow safely; glucagon is an accepted alternative without IV access'] },
        { l: ['得知長效磺醯脲類後持續供糖(D10 輸注或進食)', 'Sustained glucose supply once the long-acting sulfonylurea is known (D10 infusion or meal)'], w: { or: [{ notDone: ['hx:medbag'] }, { any: ['d10', 'meal', 'ord:d10', 'ord:meal'] }] }, src: 'R22', why: ['單次葡萄糖推注的效果短於藥物作用時間,要持續供糖(進食為先);該文獻對反覆低血糖更建議 octreotide 而非長時間葡萄糖輸注', 'A dextrose bolus is shorter-acting than the drug, so glucose must be sustained (feeding first); for recurrent hypoglycemia this review favors octreotide over a prolonged dextrose infusion'] },
        { l: ['發燒:完成感染評估(尿液檢查或血液培養)', 'Fever: infection work-up sent (urinalysis or blood cultures)'], w: { any: ['ord:ua', 'ord:bcx'] }, src: 'R9', why: ['低血糖矯正後仍發燒,需找感染源', 'Fever persisting after glucose correction needs a source'] },
        { l: ['抗生素於辨識感染後 3 小時內給予', 'Antibiotics within 3 hours of recognizing infection'], w: { done: 'abx' }, src: 'R9', st: 'pending', why: ['時間窗依有無休克而異,待審', 'Time window varies with presence of shock: pending review'] },
        { l: ['反覆低血糖時使用 octreotide', 'Octreotide for recurrent hypoglycemia'], w: { done: 'consult:tox' }, src: 'R22', st: 'pending', why: ['文獻支持用於反覆低血糖;劑量與本院流程待審', 'The review supports it for recurrent hypoglycemia; dose and local protocol pending review'] }
      ],
      re: [
        { l: ['補糖後重測血糖', 'Glucose rechecked after treatment'], w: { re: { what: 'poc_glu', after: ['dextrose', 'glucagon'] } }, src: 'R7', why: ['確認治療有效並建立追蹤基準', 'Confirms effect and sets a baseline for follow-up'] },
        { l: ['補糖後重新評估意識(生命徵象或神經學檢查)', 'Consciousness reassessed after treatment (vitals or neuro exam)'], w: { re: { what: ['vit', 'pe:neuro', 'pe:gen'], after: ['dextrose', 'glucagon'] } }, src: 'R7', why: ['意識未完全恢復時須繼續找其他原因', 'Incomplete recovery means other causes must still be sought'] }
      ],
      resp: [{ ok: ['partial'] }],
      dispo: [{ ok: ['obs', 'ward', 'icu'] }],
      crit: [
        { id: 'home', l: ['長效磺醯脲類低血糖合併感染,補糖後即返家', 'Discharged after dextrose despite long-acting sulfonylurea hypoglycemia and infection'], w: { dispo: 'home' }, clue: ['hx:chart', 'hx:medbag'], fix: ['病歷上的磺醯脲類與 CKD 在到院時即可查到;磺醯脲類低血糖建議觀察約 12 小時', 'The sulfonylurea and CKD were available in the chart from arrival; sulfonylurea hypoglycemia warrants about 12 hours of observation'], src: 'R22' },
        { id: 'ct_first', l: ['未測血糖即送頭部電腦斷層', 'Sent for CT head before checking glucose'], w: { done: 'ct_head', not: { before: ['poc_glu', 'ct_head'] } }, clue: ['hx:emt_glu'], fix: ['119 交班說明「血糖未測」時即應先測', 'Glucose should be checked the moment EMS reports it was not measured'], src: 'R7', st: 'pending' }
      ]
    }
  };
})();
