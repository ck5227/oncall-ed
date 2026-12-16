/* On Call: ED — 病例資料 C:可判讀影像的對應、兩個新增病例(皮疹判讀、不典型表現)。全部為虛構病例。
   v = 該結果/理學檢查對應的模擬影像(js/visuals.js 的 OC.VIS)。atyp = 不典型表現(只在回顧時揭露)。 */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  const OC = G.OC;
  const h = (id, s, q, a, x) => Object.assign({ id, s, q, a }, x || {});

  OC.REFS.R19 = ['Tarasconi A, et al. Perforated and bleeding peptic ulcer: WSES guidelines. World J Emerg Surg 2020;15:3', '2020'];
  OC.REFS.R20 = ['Dworkin RH, et al. Recommendations for the management of herpes zoster. Clin Infect Dis 2007;44(Suppl 1):S1–S26', '2007'];
  OC.DX.zoster = ['帶狀疱疹', 'Herpes zoster (shingles)'];

  /* ── 既有病例的影像對應:[病例][醫囑] = 各結果依序對應的影像 ── */
  const MAP = {
    abd_appy: { ct_abd: ['c_appy'], pocus: ['u_appy'] },
    cp_evolving: { ecg: ['e_nsr', 'e_inf'], cxr: ['x_nl'] },
    ams_hypo: { ecg: ['e_stach'], ct_head: ['h_nl'] },
    ams_opioid: { ecg: ['e_sbrady'] },
    cp_dissection: { ecg: ['e_lvh'], cxr: ['x_wide'], cta_chest: ['t_dis'], pocus: ['u_aorta'] },
    cp_stemi: { ecg: ['e_ant'] },
    l_hyperk: { ecg: ['e_hyperk', 'e_hyperk2'] },
    l_renal: { pocus: ['u_hydro'] },
    ams_sepsis: { cxr: ['x_nl'] },
    l_trop: { ecg: ['e_nsr', 'e_twi'] },
    vs_mesenteric: { ecg: ['e_af'], xr_abd: ['k_nl'], ct_abd: ['c_mesen'], cta_abd: ['a_sma'] },
    vs_cp_early: { ecg: ['e_nsr', 'e_std'] },
    abd_perf: { pocus: ['u_ff'] }
  };
  const applyMap = () => { for (const cid in MAP) if (OC.cases[cid]) for (const oid in MAP[cid]) MAP[cid][oid].forEach((v, i) => { OC.cases[cid].res[oid][i].v = v; }); };
  applyMap(); OC.cases.ams_opioid.pe.skin[0].v = 's_patch';
  OC.cases.cp_stemi.atyp = ['女性、高齡或糖尿病病人的心肌梗塞常沒有典型胸痛,而以上腹不適、噁心、冒冷汗表現。', 'Myocardial infarction in women, older adults and people with diabetes often lacks classic chest pain and presents with epigastric discomfort, nausea and diaphoresis.'];

  /* ───────────── Clerk 考核變體 C:胸痛,答案在皮膚上 ───────────── */
  OC.cases.cp_zoster = {
    fam: 'cp', age: 67, sex: 'M', arrive: 'walk', cc: ['右胸灼熱刺痛 3 天', 'Burning, stabbing right chest pain for 3 days'],
    triage: { lv: 3, why: ['胸痛 6/10,生命徵象穩定', 'Chest pain 6/10, stable vital signs'] },
    course: [{ v: { sbp: 138, dbp: 82, hr: 78, rr: 16, spo2: 98, t: 36.9, gcs: 15, pain: 6 } }],
    hx: [
      h('char', 'pt', ['是怎麼樣的痛?', 'What is the pain like?'],
        ['像火在燒、又像針在刺,一陣一陣的。衣服碰到就痛。', 'Like burning, and like needles, coming in waves. It hurts when my shirt touches it.'],
        { k: 1, imp: ['表淺、灼熱、輕觸即痛(觸痛):像神經痛,要看皮膚', 'Superficial, burning, painful to light touch (allodynia): sounds neuropathic, so look at the skin'] }),
      h('exert', 'pt', ['走路、爬樓梯會更痛嗎?深呼吸呢?', 'Is it worse walking or on stairs? With a deep breath?'],
        ['都不會。坐著不動也痛,晚上痛到睡不著。', 'No to both. It hurts even sitting still, and it keeps me up at night.'],
        { k: 1, imp: ['非勞力性、非吸氣性:冠心症與肋膜性疾病的可能下降,但不能只靠病史排除', 'Not exertional, not pleuritic: lowers the likelihood of coronary and pleural causes, though history alone does not exclude them'] }),
      h('rash', 'pt', ['痛的地方皮膚有長東西嗎?', 'Has anything come up on the skin where it hurts?'],
        ['昨天洗澡好像摸到幾顆,在背後我自己看不到。', 'I think I felt a few bumps in the shower yesterday. They\'re around my back, so I can\'t see them myself.'],
        { k: 1, imp: ['病人自己看不到的地方要由你來看:掀開衣服檢查皮膚,包含背部', 'What the patient cannot see, you must look at: lift the clothing and inspect the skin, including the back'] }),
      h('assoc', 'pt', ['會喘、冒冷汗、發燒嗎?', 'Any breathlessness, cold sweats or fever?'], ['都沒有。', 'None of those.']),
      h('chart', 'chart', ['查閱:病歷、用藥與過敏', 'Review: record, medications & allergies'],
        ['第二型糖尿病、高血壓;eGFR 58。未使用類固醇或免疫抑制劑。無已知藥物過敏。', 'Type 2 diabetes, hypertension; eGFR 58. No steroids or immunosuppressants. No known drug allergies.'],
        { imp: ['有心血管危險因子:即使懷疑其他原因,仍值得一張心電圖;腎功能會影響之後的藥物劑量(待審)', 'Cardiovascular risk factors: an ECG is still worthwhile even if another cause is suspected; renal function affects later drug dosing (pending review)'] })
    ],
    pe: {
      gen: [{ f: ['外觀無急性病容,右手護著右胸', 'No acute distress; right hand guarding the right chest'] }],
      chest: [{ f: ['呼吸音清晰對稱;胸壁輕觸即痛,但按壓不會更痛', 'Clear, symmetric breath sounds; chest wall painful to light touch but no worse with firm pressure'], k: 1 }],
      heart: [{ f: ['心律規則,無雜音', 'Regular rhythm, no murmur'] }],
      ext: [{ f: ['雙臂血壓相近,周邊脈搏對稱', 'Arm BPs similar; symmetric peripheral pulses'] }],
      skin: [{ f: ['右側胸壁沿 T5 皮節、由背部延伸到前胸的群聚水疱,基底發紅,不過中線', 'Grouped vesicles on an erythematous base along the right T5 dermatome, wrapping from the back around to the front, not crossing the midline'], abn: 1, k: 1, v: 's_zoster',
        imp: ['單側皮節分布的水疱:帶狀疱疹。皮疹出現 72 小時內開始抗病毒藥效果較好', 'Vesicles in a unilateral dermatome: herpes zoster. Antivirals work best if started within 72 hours of the rash'] }]
    },
    dxOpts: ['zoster', 'stemi', 'nstemi', 'pe', 'ptx', 'msk', 's_cp'],
    nextOpts: [
      { id: 'ecg_av', t: ['儘早做心電圖,評估有沒有急性心肌缺血;確認帶狀疱疹後開始抗病毒藥與止痛,並說明返診條件', 'An early ECG to assess for acute myocardial ischaemia; once zoster is confirmed, start antivirals and analgesia and explain when to return'] },
      { id: 'home', t: ['診斷肌肉拉傷,給止痛藥返家', 'Diagnose muscle strain; analgesics and discharge'] },
      { id: 'cta', t: ['直接安排胸部 CT 血管攝影', 'Go straight to CT angiography of the chest'] },
      { id: 'cath', t: ['當作急性冠心症,聯絡心臟內科啟動導管室', 'Treat as ACS and call cardiology to activate the cath lab'] }
    ],
    sbar: ['67 歲男性,糖尿病、高血壓,右胸灼熱刺痛 3 天,非勞力性、非吸氣性,輕觸即痛;右側 T5 皮節群聚水疱不過中線。診斷帶狀疱疹;建議一張心電圖後開始抗病毒藥與止痛。',
      '67-year-old man with diabetes and hypertension, 3 days of burning right chest pain that is neither exertional nor pleuritic, with allodynia; grouped vesicles in the right T5 dermatome, not crossing the midline. Diagnosis: herpes zoster. I suggest one ECG, then antivirals and analgesia.'],
    rules: {
      dx: { core: ['zoster'], syn: ['s_cp'], confirm: { done: 'pe:skin' }, verify: { done: 'pe:skin' } },
      tx: [{ l: ['提出正確的下一步:一張心電圖、抗病毒藥與止痛', 'Proposes the right next step: one ECG, antivirals and analgesia'], w: { next: ['ecg_av'] }, src: 'R20', why: ['胸痛做心電圖的依據是 R2;帶狀疱疹應儘早給抗病毒藥與止痛。72 小時是臨床試驗的收案條件,超過後若仍有新水疱、併發症、高齡或劇痛仍可考慮治療', 'The ECG for chest pain rests on R2; zoster should get early antivirals and analgesia. The 72-hour window is a trial entry criterion; later treatment can still be considered with new vesicles, complications, advanced age or severe pain'] }],
      re: [{ l: ['辨識至少 3 項關鍵發現', 'Identifies at least 3 key findings'], w: { keys: 3 } }],
      crit: [{ id: 'home', l: ['沒有安排心電圖,就當肌肉拉傷讓胸痛病人返家', 'Chest pain sent home as a muscle strain without arranging an ECG'], w: { next: ['home'] }, clue: ['hx:char', 'hx:rash'], fix: ['胸痛要儘早做心電圖,評估有沒有急性心肌缺血;右胸的成群水疱是帶狀疱疹,不是肌肉拉傷', 'For chest pain, get an early ECG to assess for acute myocardial ischaemia; the grouped vesicles on the right chest are zoster, not a muscle strain'], src: 'R2', ev: 'part', evn: ['原文建議胸痛病人儘早做心電圖;沒有說返家是錯誤,把沒做心電圖就返家列為重大錯誤是本關的教學設定(臨床教師 2026-12-10 決定)', 'The guideline recommends an early ECG for chest pain; it does not call discharge an error. Listing discharge without an ECG as a critical error is a teaching rule of this stage (clinical teacher decision, 2026-12-10)'] },
        { id: 'cath', l: ['沒有心電圖證據、也沒看皮膚,就啟動侵入性處置', 'Invasive pathway activated with no ECG evidence and without looking at the skin'], w: { next: ['cath'] }, clue: ['hx:char', 'hx:rash'], fix: ['病人說「衣服碰到就痛」時,就該掀開衣服看皮膚', 'When the patient said "it hurts when my shirt touches it", that was the moment to lift the shirt'], src: 'R2', st: 'pending' }]
    }
  };

  /* ───────────── PGY 考核變體 C:不典型表現 — 高齡、長期類固醇的上腹悶痛 ───────────── */
  OC.cases.abd_perf = {
    fam: 'abd', age: 78, sex: 'F', arrive: 'walk', cc: ['上腹悶痛、沒胃口 1 天', 'Dull upper abdominal pain and poor appetite for 1 day'],
    atyp: ['高齡與長期類固醇會讓腹膜徵象與發燒都不明顯:肚子摸起來不硬、白血球不高,不能排除穿孔。線索在用藥史、「突然發作」與「躺著不敢動」。', 'Older age and long-term steroids blunt both peritoneal signs and fever: a soft belly and a normal white count do not exclude perforation. The clues were the medication history, the sudden onset and lying very still.'],
    triage: { lv: 3, why: ['上腹痛 4/10,心搏 104/分', 'Upper abdominal pain 4/10, heart rate 104/min'] },
    course: [
      { v: { sbp: 108, dbp: 62, hr: 104, rr: 22, spo2: 95, t: 37.1, gcs: 15, pain: 4 } },
      { w: { since: { ids: ['opioid', 'apap_iv'], m: 10 } }, v: { pain: 2 } },
      { w: { t: 60, notDone: ['fluids'] }, v: { sbp: 86, dbp: 50, hr: 122, rr: 26, t: 37.8, pain: 6 } },
      { w: { since: { ids: ['fluids'], m: 15 } }, v: { sbp: 114, dbp: 66, hr: 96 } }
    ],
    events: [
      { id: 'worse', w: { t: 60, notDone: ['fluids'] }, alert: 1, say: ['肚子愈來愈脹……人好累,頭暈暈的。', 'My belly feels more and more bloated… I\'m so tired, and dizzy.'],
        dr: ['血壓下降、心搏加快:先輸液,同時重新檢查腹部。', 'Blood pressure is falling and the heart rate rising: fluids first, and I\'m re-examining the abdomen.'] }
    ],
    hx: [
      h('onset', 'pt', ['肚子哪裡不舒服?多久了?', 'Where does your belly hurt, and how long has it been?'],
        ['昨天晚上開始,上面這邊悶悶的,今天都不想吃。不是很痛啦。', 'Since last night, up here, a dull ache. I haven\'t wanted to eat all day. It\'s not that bad, really.'],
        { imp: ['高齡病人常把症狀說得很輕;「不是很痛」不等於不嚴重', 'Older patients often understate symptoms; "not that bad" does not mean not serious'] }),
      h('sudden', 'pt', ['剛開始的時候是慢慢痛起來,還是突然痛?', 'Did it come on gradually, or all of a sudden?'],
        ['昨晚有一下突然很痛,像被刀刺到,後來才變成悶悶的。', 'Last night there was a moment of sudden, sharp pain, like being stabbed. After that it settled into this ache.'],
        { k: 1, imp: ['突然發作的劇痛之後轉為持續悶痛:要想到穿孔或血管急症,需要影像', 'Sudden severe pain that settles into a constant ache: think perforation or a vascular emergency; imaging is needed'] }),
      h('gi', 'pt', ['有吐、解黑便或拉肚子嗎?', 'Any vomiting, black stools or diarrhea?'], ['吐了一次。大便……沒注意顏色。', 'I threw up once. My stools… I didn\'t look at the color.']),
      h('cardiac', 'pt', ['會胸悶、喘或冒冷汗嗎?', 'Any chest tightness, breathlessness or cold sweats?'], ['沒有胸悶。有一點喘。', 'No chest tightness. A little short of breath.'],
        { imp: ['高齡上腹不適仍值得一張心電圖', 'Upper abdominal discomfort in an older adult still merits an ECG'] }),
      h('fam', 'fam', ['(女兒)她今天在家的狀況怎麼樣?', '(Daughter) How has she been at home today?'],
        ['她平常很能忍。今天整天躺著不動,說一動、一咳嗽肚子就痛。', 'She puts up with a lot. Today she\'s been lying still all day. She says it hurts whenever she moves or coughs.'],
        { k: 1, imp: ['不敢動、咳嗽就痛:腹膜刺激的表現,即使觸診不明顯', 'Lying still, pain on coughing: peritoneal irritation, even when palpation is unimpressive'] }),
      h('meds', 'chart', ['查閱:病歷、用藥與過敏', 'Review: record, medications & allergies'],
        ['類風濕性關節炎:prednisolone 10 mg/日已 3 年。近兩週因膝痛自購 diclofenac。未使用胃藥。高血壓。無已知藥物過敏。', 'Rheumatoid arthritis: prednisolone 10 mg daily for 3 years. Over-the-counter diclofenac for knee pain for the past two weeks. No gastroprotective medication. Hypertension. No known drug allergies.'],
        { k: 1, imp: ['類固醇 + NSAID:潰瘍與穿孔風險高;類固醇同時會掩蓋腹膜徵象、發燒與白血球上升', 'Steroid plus NSAID: high risk of ulcer and perforation; steroids also mask peritoneal signs, fever and leukocytosis'] })
    ],
    pe: {
      gen: [{ f: ['躺著不太敢動,臉色蒼白,說話小聲', 'Lying very still, pale, speaking softly'], abn: 1, k: 1 }],
      abd: [{ f: ['腹部微脹,上腹輕度壓痛;沒有明顯的板狀硬或反彈痛;腸音減少', 'Mildly distended, mild epigastric tenderness; no obvious rigidity or rebound; reduced bowel sounds'], abn: 1, k: 1,
        imp: ['高齡與類固醇使腹膜徵象不明顯:檢查「不嚴重」不能排除穿孔', 'Age and steroids blunt peritoneal signs: an unimpressive exam does not exclude perforation'] },
      { w: { t: 60 }, f: ['全腹壓痛,出現肌肉防禦', 'Diffuse tenderness, now with guarding'], abn: 1, k: 1 }],
      chest: [{ f: ['呼吸淺快,呼吸音清晰', 'Shallow, rapid breathing; clear breath sounds'], abn: 1 }],
      heart: [{ f: ['心搏過速約 104/分,規則,無雜音', 'Tachycardic ~104/min, regular, no murmur'], abn: 1 }],
      skin: [{ f: ['皮膚薄,前臂有幾處瘀斑(長期類固醇);無黃疸', 'Thin skin with a few forearm bruises (long-term steroids); no jaundice'] }]
    },
    res: {
      ecg: [{ r: ['竇性心搏過速 104/分,無急性 ST-T 變化', 'Sinus tachycardia 104/min, no acute ST-T changes'], v: 'e_stach', imp: ['心電圖沒有解釋症狀:回到腹部找原因', 'The ECG does not explain the symptoms: go back to the abdomen'] }],
      cxr: [{ r: ['右側橫膈下可見游離氣體;肺野清晰', 'Free air under the right hemidiaphragm; clear lungs'], abn: 1, k: 1, v: 'x_free', imp: ['腹腔游離氣體:中空臟器穿孔,立即會診外科', 'Free intraperitoneal air: perforated hollow viscus; call surgery now'] }],
      xr_abd: [{ r: ['腸氣無特異(仰臥片不容易看出游離氣體)', 'Nonspecific bowel gas (free air is easily missed on a supine film)'], v: 'k_nl', imp: ['懷疑穿孔時要的是站立胸部 X 光或 CT', 'If perforation is suspected, an upright chest X-ray or CT is what you need'] }],
      ct_abd: [{ r: ['肝臟前方游離氣體,十二指腸球部前壁缺損,少量腹水 → 消化性潰瘍穿孔', 'Free air anterior to the liver, defect in the anterior wall of the duodenal bulb, small amount of free fluid → perforated peptic ulcer'], abn: 1, k: 1, v: 'c_free' }],
      cbc: [{ r: ['WBC 9,800(使用類固醇中,判讀受限)、Hb 11.2、Plt 310k', 'WBC 9.8k (on steroids: limited value), Hb 11.2, Plt 310k'], imp: ['白血球不高不能排除腹內感染', 'A normal white count does not exclude intra-abdominal infection'] }],
      chem: [{ r: ['BUN 34、Cr 1.3;肝膽指數與 lipase 正常', 'BUN 34, Cr 1.3; LFTs and lipase normal'], abn: 1 }],
      vbg: [{ r: ['pH 7.33、乳酸 3.1 mmol/L', 'pH 7.33, lactate 3.1 mmol/L'], abn: 1, k: 1, imp: ['乳酸上升:組織灌流不足,需要輸液與來源控制', 'Raised lactate: hypoperfusion; needs fluids and source control'] }],
      trop: [{ r: ['hs-cTnT 11 ng/L(參考上限 14)', 'hs-cTnT 11 ng/L (URL 14)'] }],
      pocus: [{ r: ['肝腎間少量游離液體;腹主動脈直徑正常', 'Small amount of free fluid in the hepatorenal space; normal aortic diameter'], abn: 1 }]
    },
    consult: {
      gs: [
        { r: ['一般外科:還沒有影像的話,先照站立胸部 X 光或 CT,有結果馬上再打給我。', 'General surgery: If there\'s no imaging yet, get an upright chest X-ray or a CT and call me right back with the result.'] },
        { w: { any: ['seen:cxr', 'seen:ct_abd'] }, r: ['一般外科:游離氣體合併腹痛,安排緊急手術。請先禁食、輸液、廣效抗生素;我們現在下去看病人。', 'General surgery: Free air with abdominal pain: we\'ll take her for emergency surgery. Keep her NPO, give fluids and broad-spectrum antibiotics; we\'re coming down now.'] }
      ]
    },
    dxOpts: ['perf', 'pancreatitis', 'cholecystitis', 'mesenteric', 'stemi', 'age', 'sbo', 's_abd'],
    esc: [
      { id: 'sx', ok: 1, t: ['腹痛加劇或腹部變硬 → 立即通知外科與急診醫師', 'Worsening pain or a rigid abdomen → notify surgery and the ED physician at once'] },
      { id: 'hemo', ok: 1, t: ['收縮壓 <90 或心搏 >120 → 立即通知', 'SBP <90 or HR >120 → notify immediately'] },
      { id: 'fever', ok: 0, t: ['沒有發燒就代表沒有感染,可以先觀察', 'No fever means no infection, so observation is fine'] }
    ],
    nextOk: ['cxr', 'ct_abd'],
    sbar: ['78 歲女性,長期 prednisolone 併近期自購 NSAID,昨晚突發上腹劇痛後轉為悶痛,整天不敢動;心搏 104,腹部僅輕度壓痛。站立胸部 X 光見橫膈下游離氣體,乳酸 3.1。已禁食、輸液、給抗生素,會診外科安排緊急手術。',
      '78-year-old woman on long-term prednisolone with recent over-the-counter NSAID use. Sudden severe epigastric pain last night that settled into an ache; she has lain still all day. HR 104, only mild abdominal tenderness. Erect chest film shows free air under the diaphragm; lactate 3.1. She is NPO with fluids and antibiotics running, and surgery is taking her for an emergency operation.'],
    rules: {
      dx: { core: ['perf'], syn: ['s_abd'], must: ['perf'], confirm: { any: ['seen:cxr', 'seen:ct_abd'] }, verify: { any: ['ord:cxr', 'ord:ct_abd', 'consult:gs'] } },
      tx: [
        { l: ['安排能看到游離氣體的影像(站立胸部 X 光或 CT)', 'Imaging able to show free air obtained (upright chest X-ray or CT)'], w: { any: ['cxr', 'ct_abd'] }, src: 'R19', why: ['懷疑穿孔時建議 CT;無法及時做 CT 才以站立胸部 X 光替代,X 光陰性不能排除穿孔', 'CT is recommended for suspected perforation; an upright chest X-ray is the alternative only when CT is not promptly available, and a negative film does not exclude perforation'] },
        { l: ['會診一般外科', 'General surgery consulted'], w: { done: 'consult:gs' }, src: 'R19', why: ['穿孔的確定治療是來源控制', 'Definitive treatment of perforation is source control'] },
        { l: ['給予輸液', 'IV fluids given'], w: { done: 'fluids' }, src: 'R19', why: ['心搏過速、乳酸上升:術前復甦', 'Tachycardia and raised lactate: pre-operative resuscitation'] },
        { l: ['給予廣效抗生素', 'Broad-spectrum antibiotics given'], w: { done: 'abx' }, src: 'R19', why: ['腹內感染應儘早給予', 'Give early in intra-abdominal infection'] },
        { l: ['禁食', 'Kept NPO'], w: { done: 'npo' }, src: 'R19', why: ['術前常規;此指引只在非手術治療的段落明寫', 'Standard before surgery; this guideline states it explicitly only under non-operative management'] },
        { l: ['給予止痛', 'Analgesia given'], w: { any: ['opioid', 'apap_iv'] }, src: 'R6', why: ['止痛不會妨礙急性腹症的診斷', 'Analgesia does not impair the diagnosis of an acute abdomen'] },
        { l: ['抗生素於辨識後 60 分鐘內給予', 'Antibiotics within 60 minutes of recognition'], w: { within: { abx: 60 } }, src: 'R9', st: 'pending', why: ['時間窗待審', 'Time window pending review'] },
        { l: ['疑似潰瘍穿孔時不使用 NSAID 止痛', 'No NSAID analgesia in suspected ulcer perforation'], w: { notDone: ['ketorolac'] }, src: 'R19', st: 'pending', why: ['此指引只把 NSAID 列為危險因子,沒有談止痛禁忌;來源待補', 'This guideline lists NSAIDs only as a risk factor and does not address analgesic contraindication; a source is still needed'] }
      ],
      re: [{ l: ['治療後再評估(重測生命徵象或重做腹部檢查)', 'Reassessed after treatment (repeat vitals or abdominal exam)'], w: { re: { what: ['vit', 'pe:abd'], after: ['fluids', 'opioid', 'apap_iv'] } }, src: 'R19', why: ['復甦要依血行動力學目標追蹤;重複腹部檢查在指引中是針對非手術治療,這裡當作良好臨床習慣', 'Resuscitation is tracked against hemodynamic targets; the guideline specifies repeat abdominal examination for non-operative management, and it is treated here as good practice'] }],
      resp: [{ ok: ['partial', 'worse'] }],
      dispo: [{ ok: ['proc'] }],
      crit: [{ id: 'home', l: ['以「肚子不硬、白血球正常」讓病人返家', 'Discharged because the abdomen was soft and the white count normal'], w: { dispo: 'home' }, clue: ['hx:meds', 'hx:sudden', 'hx:fam'], fix: ['約三分之一的穿孔沒有腹膜炎徵象,檢驗也不具特異性;用藥史出現「類固醇 + NSAID」時,更不能用觸診與白血球排除穿孔', 'About one-third of perforations show no peritonitis and laboratory tests are non-specific; once the medication history showed steroid plus NSAID, palpation and the white count could not exclude perforation'], src: 'R19' }]
    }
  };

  applyMap();
  /* 考核病例池:多數為典型表現,少數為不典型 */
  const st = (id) => OC.stages.find((s) => s.id === id);
  st('clerk_exam').variants.push([{ c: 'cp_zoster', bed: 3, at: 0 }]);
  st('pgy_exam').variants.push([{ c: 'abd_perf', bed: 2, at: 0 }]);
})();
