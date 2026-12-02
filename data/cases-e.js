/* On Call: ED — 病例資料 E:前後測的四個毒物病例(A 卷:有機磷、acetaminophen;B 卷:三環抗憂鬱劑、一氧化碳)。全部為虛構病例。
   這四個病例只出現在前後測,不放進練習關,避免練習直接洩題。
   規則上的 ev/evn 是出處查證結果(2026-12-01,對照原文;報告在 docs/_verify-F.md、_verify-G.md)。 */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  const OC = G.OC;
  const h = (id, s, q, a, x) => Object.assign({ id, s, q, a }, x || {});
  const o = (n, k, ex, tat, nl, dose, dsrc) => ({ n, k, ex, tat, nl, dose, dsrc });
  const HOME = (l, clue, fix, src) => ({ id: 'home', l, w: { dispo: 'home' }, clue, fix, src });
  const GAME10 = ['時間門檻為本遊戲設定,待審', 'Time threshold is a game setting: pending review'];

  Object.assign(OC.REFS, {
    R37: ['Robb EL, Regina AC, Baker MB. Organophosphate Toxicity. StatPearls (NCBI Bookshelf NBK470430), updated 12 November 2023', '2023'],
    R38: ['Waseem M, Khalid MM, Schaffer DH. Tricyclic Antidepressant Toxicity. StatPearls (NCBI Bookshelf NBK430931)', 'StatPearls'],
    R39: ['Dart RC, Mullins ME, Matoushek T, Ruha AM, Burns MM, Simone K, et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open 2023;6(8):e2327739. doi:10.1001/jamanetworkopen.2023.27739', '2023'],
    R40: ['Centers for Disease Control and Prevention. Clinical Guidance for Carbon Monoxide Poisoning Following Disasters and Severe Weather (for health care providers). cdc.gov/carbon-monoxide/hcp/clinical-guidance, page dated 21 August 2026', '2026'],
    R41: ['Wolf SJ, Maloney GE, Shih RD, Shy BD, Brown MD. Clinical Policy: Critical Issues in the Evaluation and Management of Adult Patients Presenting to the Emergency Department With Acute Carbon Monoxide Poisoning. Ann Emerg Med 2017;69:98–107', '2017'],
    R52: ['衛生福利部全國解毒劑儲備網(臺北榮民總醫院毒藥物防治諮詢中心). 解毒劑如何使用:Atropine(最後更新 2023/02/06)、Pralidoxime(2023/2/6)、Obidoxime(2024/08/31)、N-Acetylcysteine 條目. pcc-vghtpe.tw/stocking', '2023–2024'],
    R56: ['Khanal S, Poudel S. Organophosphate poisoning: a narrative review (intermediate syndrome and critical care monitoring). Acute Crit Care 2026;41:262–269 (PMC13268731)', '2026'],
    R63: ['衛生福利部全國解毒劑儲備網(臺北榮民總醫院毒藥物防治諮詢中心). 解毒劑如何使用:Flumazenil、Physostigmine 條目. pcc-vghtpe.tw/stocking', '網頁'],
    R64: ['衛生署暨臺北榮總毒藥物防治諮詢中心. 預防中毒手冊:居家中毒怎麼辦?洗衣間(陽台)熱水器、瓦斯爐(第 66–69 頁). pcc-vghtpe.tw', '手冊'],
    R55: ['Mathieu D, Marroni A, Kot J. Tenth European Consensus Conference on Hyperbaric Medicine: recommendations for accepted and non-accepted clinical indications and practice of hyperbaric oxygen treatment. Diving Hyperb Med 2017;47(1):24–32 (PMC6147240)', '2017'],
    R42: ['NICE guideline NG225. Self-harm: assessment, management and preventing recurrence. Published 7 September 2022', '2022']
  });

  Object.assign(OC.ORD, {
    cohb: o(['血液氣體 CO-oximetry(碳氧血紅素 COHb)', 'Blood gas co-oximetry (carboxyhemoglobin, COHb)'], 'lab', 3, 10, ['COHb 1%', 'COHb 1%']),
    apap_lv: o(['血中 acetaminophen 濃度', 'Serum acetaminophen concentration'], 'lab', 4, 40, ['未檢出', 'Not detected']),
    che: o(['RBC 與血漿膽鹼酯酶活性(全血 2 mL,外送)', 'RBC and plasma cholinesterase activity (2 mL whole blood, send-out)'], 'lab', 4, 120, ['在參考範圍內', 'Within the reference range']),
    decon: o(['除污:脫除全部衣物、肥皂清水沖洗皮膚(人員先穿防護裝備)', 'Decontamination: remove all clothing, wash skin with soap and water (staff in protective equipment first)'], 'tx', 5, 0),
    atropine: o(['Atropine 靜脈注射(滴定)', 'IV atropine (titrated)'], 'tx', 2, 0, null, ['AHA 2025 表 4(R33):成人 1–2 mg IV、每 5 分鐘加倍(兒童 0.02 mg/kg),滴定到支氣管分泌物、支氣管痙攣與心搏過緩改善;穩定後持續輸注,每小時給負荷總量的 10–20%,成人上限 2 mg/h。常見錯誤是劑量不足,總量可能需要數百毫克。國內解毒劑儲備網(R52):成人 1–2 mg、每 10–15 分鐘,依病人心跳與氣管分泌物密切觀察,也可持續輸注 0.004–0.016 mg/kg/h', 'AHA 2025 Table 4 (R33): adults 1–2 mg IV doubled every 5 minutes (children 0.02 mg/kg), titrated to reversal of bronchorrhea, bronchospasm and bradycardia; once stable, an infusion of 10–20% of the total loading dose per hour, up to 2 mg/h in adults. Under-dosing is the common error; totals can run to hundreds of milligrams. Taiwan antidote network (R52): adults 1–2 mg every 10–15 minutes, watching heart rate and airway secretions closely, or an infusion of 0.004–0.016 mg/kg/h'], 'R33'),
    pam: o(['Pralidoxime(2-PAM)', 'Pralidoxime (2-PAM)'], 'tx', 6, 0, null, ['AHA 2025 表 4(R33):成人 2 g 靜脈輸注 15–30 分鐘(不可推注),或 0.6 g 肌肉注射最多 3 劑;維持 1 g/h。兒童 20–50 mg/kg,維持 10–20 mg/kg/h。儘早給。國內解毒劑儲備網(R52):成人 2 g 滴注 30 分鐘,維持 10 mg/kg/h(最多 500 mg/h);無症狀滿 24 小時可考慮停用', 'AHA 2025 Table 4 (R33): adults 2 g by IV infusion over 15–30 minutes (do not bolus), or 0.6 g IM up to 3 doses; maintenance 1 g/h. Children 20–50 mg/kg, maintenance 10–20 mg/kg/h. Give early. Taiwan antidote network (R52): adults 2 g over 30 minutes, then 10 mg/kg/h (up to 500 mg/h); consider stopping after 24 symptom-free hours'], 'R33'),
    obidox: o(['Obidoxime(Toxogonin)', 'Obidoxime (Toxogonin)'], 'tx', 6, 0, null, ['解毒劑儲備網:成人負荷 250 mg 緩慢靜脈輸注,維持 750 mg/24 h 持續輸注;不建議用於胺基甲酸鹽中毒', 'Antidote network: adults 250 mg by slow IV infusion, then 750 mg/24 h by continuous infusion; not recommended in carbamate poisoning'], 'R52'),
    benzo: o(['靜脈 benzodiazepine(抽搐時)', 'IV benzodiazepine (for seizures)'], 'tx', 2, 0),
    bicarb: o(['靜脈碳酸氫鈉(sodium bicarbonate)', 'IV sodium bicarbonate'], 'tx', 3, 0, null, ['AHA 2025 表 4:成人 50–150 mEq 推注(兒童 1–3 mEq/kg),之後 150 mEq/L 溶液以 1–3 mL/kg/h 輸注。初始目標 pH 約 7.50 或低血壓與 QRS 改善;血液 pH 不超過 7.55、血鈉不超過 155 mEq/L。注意高血鈉、鹼血症、低血鉀', 'AHA 2025 Table 4: adults 50–150 mEq bolus (children 1–3 mEq/kg), then a 150 mEq/L solution at 1–3 mL/kg/h. Initial target pH about 7.50, or resolution of hypotension and QRS prolongation; keep serum pH at or below 7.55 and sodium at or below 155 mEq/L. Watch for hypernatremia, alkalemia and hypokalemia'], 'R33'),
    flumazenil: o(['Flumazenil', 'Flumazenil'], 'tx', 2, 0, null, ['解毒劑儲備網:成人 0.1–0.2 mg IV 推注 15–30 秒,可重複到清醒或總量 1 mg。合併三環抗憂鬱劑明顯中毒、易抽搐(如癲癇病史)、安眠藥成癮者最好不要使用;給藥前先看心電圖有沒有三環抗憂鬱劑中毒表現', 'Antidote network: adults 0.1–0.2 mg IV over 15–30 seconds, repeated until awake or a total of 1 mg. Best avoided with significant co-ingested tricyclic toxicity, conditions prone to seizures (such as epilepsy) or hypnotic dependence; check the ECG for tricyclic toxicity before giving it'], 'R63'),
    physo: o(['Physostigmine', 'Physostigmine'], 'tx', 6, 0, null, ['解毒劑儲備網:用於抗膽鹼症候群合併中樞症狀;成人 1–2 mg IV 5–10 分鐘。避免用於有機磷或三環抗憂鬱劑中毒', 'Antidote network: for an anticholinergic syndrome with central nervous system signs; adults 1–2 mg IV over 5–10 minutes. Avoid in organophosphate or tricyclic poisoning'], 'R63'),
    charcoal: o(['活性碳(單次口服)', 'Activated charcoal (single oral dose)'], 'tx', 5, 0, null, ['成人 50–100 g;呼吸道沒有保護或有禁忌時不給', 'Adults 50–100 g; not if the airway is unprotected or it is contraindicated'], 'R39'),
    nac: o(['N-acetylcysteine(NAC)', 'N-acetylcysteine (NAC)'], 'tx', 8, 0, null, ['解毒劑儲備網:靜脈 21 小時療程(國內外急診常用)— 三袋法:150 mg/kg 至少 1 小時、50 mg/kg 至少 4 小時、100 mg/kg 至少 16 小時;或 20 小時兩袋法:200 mg/kg 滴注 4 小時、100 mg/kg 至少 16 小時。停藥前檢測 ALT/AST,異常就繼續給。另有口服 72 小時(140 mg/kg 後 70 mg/kg 每 4 小時 ×17)與靜脈 48 小時療程。滴注不可過快(建議 60 分鐘),以免蕁麻疹、支氣管痙攣、低血壓;嘔吐時給止吐藥或鼻胃管補給。(美加共識 R39:前 20–24 小時至少 300 mg/kg,持續到符合停藥條件)', 'Antidote network: IV 21-hour regimen (common in emergency departments) — three-bag: 150 mg/kg over at least 1 hour, 50 mg/kg over at least 4 hours, 100 mg/kg over at least 16 hours; or the 20-hour two-bag regimen: 200 mg/kg over 4 hours, then 100 mg/kg over at least 16 hours. Check ALT/AST before stopping and continue if abnormal. Oral 72-hour (140 mg/kg then 70 mg/kg every 4 hours x 17) and IV 48-hour regimens also exist. Do not infuse too fast (60 minutes is advised) to avoid urticaria, bronchospasm and hypotension; for vomiting give an antiemetic or use a nasogastric tube. (US/Canada consensus R39: at least 300 mg/kg in the first 20–24 hours, continued until stopping criteria are met)'], 'R52'),
    o2_100: o(['100% 氧氣(非再吸入面罩)', '100% oxygen (non-rebreather mask)'], 'tx', 1, 0)
  });
  Object.assign(OC.DX, {
    op: ['有機磷/胺基甲酸鹽類農藥中毒(膽鹼性症候群)', 'Organophosphate / carbamate poisoning (cholinergic toxidrome)'],
    tca: ['三環抗憂鬱劑過量(鈉離子通道阻斷)', 'Tricyclic antidepressant overdose (sodium-channel blockade)'],
    apap: ['Acetaminophen 過量', 'Acetaminophen overdose'],
    co: ['一氧化碳中毒', 'Carbon monoxide poisoning'],
    flu: ['病毒感染/流感', 'Viral illness / influenza'],
    migraine: ['偏頭痛/緊張型頭痛', 'Migraine / tension-type headache'],
    chf: ['急性肺水腫/心衰竭', 'Acute pulmonary edema / heart failure']
  });
  Object.assign(OC.SVC, { psy: ['精神科', 'Psychiatry'], hbo: ['高壓氧治療中心', 'Hyperbaric oxygen unit'] });

  /* ───────────── A 卷第 4 題:果園噴藥後流口水、喘、意識不清 ───────────── */
  OC.cases.tox_op = {
    fam: 'ams', age: 58, sex: 'M', arrive: '119', cc: ['在果園工寮被發現嘔吐、流口水、叫不太醒', 'Found in an orchard shed vomiting, drooling and hard to rouse'],
    triage: { lv: 1, why: ['意識改變合併呼吸窘迫(SpO₂ 86%、大量分泌物)', 'Altered consciousness with respiratory distress (SpO₂ 86%, copious secretions)'] },
    emt: ['119 交班:58 歲男性,兒子在果園工寮發現他倒在地上,嘔吐、流口水、大小便失禁。現場 GCS E3V3M5,呼吸 28/分、SpO₂ 86%,給氧後 89%;血壓 96/58、心搏 48。現場血糖 132。衣服整件是濕的,味道很重。兒子隨後到。',
      'EMS handover: 58-year-old man found on the floor of an orchard shed by his son, vomiting, drooling, incontinent. On scene GCS E3V3M5, RR 28/min, SpO₂ 86% rising to 89% on oxygen; BP 96/58, HR 48. Scene glucose 132. His clothes are soaked and smell strongly. His son is following.'],
    course: [
      { v: { sbp: 96, dbp: 58, hr: 48, rr: 28, spo2: 86, t: 36.4, gcs: 11, pain: 0 } },
      { w: { any: ['o2', 'o2_100', 'bvm'] }, v: { spo2: 89 } },
      { w: { any: ['intubate'] }, v: { spo2: 93, rr: 16 } },
      { w: { since: { ids: ['atropine'], m: 5 } }, v: { hr: 96, spo2: 95, rr: 22, sbp: 114, dbp: 68, gcs: 13 } },
      { w: { t: 15, notDone: ['atropine'] }, v: { spo2: 78, hr: 40, sbp: 82, dbp: 48, gcs: 8 } }
    ],
    events: [
      { id: 'smell', w: { t: 6, notDone: ['decon'] }, alert: 1, say: ['(護理師)醫師,他衣服上的味道好重,我頭有點暈……要不要先處理衣服?', '(Nurse) Doctor, the smell from his clothes is really strong and I feel a bit dizzy… should we deal with the clothes first?'] },
      { id: 'son', w: { t: 10 }, alert: 1, say: ['(兒子到院)他早上就在噴藥,沒戴口罩也沒穿雨衣!', '(Son arrives) He\'s been spraying since this morning, no mask, no raincoat!'] },
      { id: 'crash', w: { t: 15, notDone: ['atropine'] }, alert: 1, say: ['(護理師)醫師!痰多到抽不完,SpO₂ 78,心跳剩 40!', '(Nurse) Doctor! I can\'t keep up with the secretions, SpO₂ is 78 and the heart rate is 40!'] }
    ],
    hx: [
      h('scene', 'emt', ['現場有看到什麼瓶罐或藥物嗎?', 'Any bottles or drugs at the scene?'], ['工寮地上有一台背負式噴霧器,旁邊一瓶開過的農藥,標籤寫「陶斯松」。沒有藥袋、沒有酒。', 'A backpack sprayer on the shed floor and an opened pesticide bottle beside it; the label says chlorpyrifos. No pill bags, no alcohol.'],
        { k: 1, imp: ['陶斯松是有機磷殺蟲劑;衣服濕透代表皮膚仍在吸收,也會污染醫護人員', 'Chlorpyrifos is an organophosphate insecticide; soaked clothing means ongoing skin absorption and a contamination risk to staff'] }),
      h('emt_glu', 'emt', ['確認一下,現場血糖是?', 'To confirm: the scene glucose was?'], ['132,到院前測的。', '132, measured before arrival.']),
      h('pt', 'pt', ['先生!哪裡不舒服?', 'Sir! What\'s bothering you?'], ['(含糊)……喘……看不清楚……', '(Slurred) …can\'t breathe… can\'t see clearly…']),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['高血壓,服用 amlodipine。無藥物過敏。沒有精神科就診紀錄。', 'Hypertension on amlodipine. No drug allergies. No psychiatric history.']),
      h('son', 'fam', ['(兒子)他今天是怎麼工作的?多久前還好好的?', '(Son) How was he working today? When was he last well?'],
        ['早上七點開始噴,中午我叫他吃飯他說再噴一下。一點多我去找他就倒在那了。他都嫌熱不穿雨衣。', 'He started spraying at seven. At noon I called him for lunch and he said a bit longer. I found him on the floor after one. He never wears the raincoat because of the heat.'],
        { k: 1, w: { t: 10 }, imp: ['數小時無防護的皮膚與吸入暴露,不是蓄意吞食', 'Hours of unprotected skin and inhalation exposure; not a deliberate ingestion'] })
    ],
    pe: {
      gen: [{ f: ['流口水、流淚、全身大汗,衣服濕透且有刺鼻溶劑味;褲子有大小便', 'Drooling, tearing, drenched in sweat; clothes soaked with a pungent solvent smell; incontinent of urine and stool'], abn: 1, k: 1 },
        { w: { since: { ids: ['atropine'], m: 5 } }, f: ['口水明顯變少,皮膚較乾,可簡單對答', 'Much less drooling, skin drier, answers simple questions'] }],
      heent: [{ f: ['雙側瞳孔縮小約 1 mm,淚液多', 'Pupils constricted to about 1 mm bilaterally, with lacrimation'], abn: 1, k: 1, imp: ['縮瞳+分泌物增加+心搏過緩:膽鹼性中毒症候群', 'Miosis + increased secretions + bradycardia: cholinergic toxidrome'] }],
      chest: [{ f: ['雙側瀰漫性濕囉音與喘鳴,口咽大量泡沫狀分泌物', 'Diffuse bilateral wet rales and wheeze; copious frothy oropharyngeal secretions'], abn: 1, k: 1, imp: ['呼吸道分泌物是致命原因;atropine 看呼吸狀況與囉音調整,不是看瞳孔或心跳', 'Airway secretions are what kills; atropine is adjusted by breathing and rales, not by pupils or heart rate'] },
        { w: { since: { ids: ['atropine'], m: 5 } }, f: ['囉音明顯減少,仍有少許喘鳴', 'Rales much reduced; a little wheeze remains'], abn: 1 }],
      heart: [{ f: ['心搏過緩約 48/分,規則', 'Bradycardia about 48/min, regular'], abn: 1 }],
      abd: [{ f: ['腸音亢進,腹部柔軟', 'Hyperactive bowel sounds; soft abdomen'], abn: 1 }],
      neuro: [{ f: ['GCS E3V3M5;眼瞼與小腿可見肌束顫動,四肢無力', 'GCS E3V3M5; fasciculations of the eyelids and calves; generalized weakness'], abn: 1, k: 1 }],
      skin: [{ f: ['皮膚濕冷大汗;無針孔、無貼片', 'Cold, wet, sweating skin; no needle marks or patches'], abn: 1 }]
    },
    res: {
      poc_glu: [{ r: ['血糖 128 mg/dL', 'Glucose 128 mg/dL'] }],
      ecg: [{ r: ['竇性心搏過緩 48/分,QTc 470 ms', 'Sinus bradycardia 48/min, QTc 470 ms'], abn: 1, v: 'e_sbrady' }],
      vbg: [{ r: ['pH 7.29、pCO₂ 52 mmHg、乳酸 2.6', 'pH 7.29, pCO₂ 52 mmHg, lactate 2.6'], abn: 1 }],
      cxr: [{ r: ['雙側肺門周圍浸潤增加', 'Increased bilateral perihilar infiltrates'], abn: 1 }],
      che: [{ r: ['膽鹼酯酶活性明顯低於參考範圍', 'Cholinesterase activity markedly below the reference range'], abn: 1 }],
      tox: [{ r: ['酒精未檢出;尿液藥物篩檢陰性(一般篩檢驗不出農藥)', 'Ethanol undetectable; urine drug screen negative (routine screens do not detect pesticides)'] }]
    },
    consult: {
      icu: [{ r: ['加護病房:可以收。請先除污完成,atropine 繼續滴定,我們準備呼吸器。', 'ICU: We can take him. Finish decontamination, keep titrating atropine; we will have a ventilator ready.'] }],
      tox: [{ r: ['毒物科:atropine 1–2 mg,每 5 分鐘加倍,直到分泌物、喘鳴和心搏過緩改善,穩定後改持續輸注;最常見的錯誤是給太少。抽痰要積極,插管不要用 succinylcholine(改用 rocuronium)。抽全血驗膽鹼酯酶,但不要等報告。可考慮及早給 pralidoxime 2 g 輸注 15–30 分鐘,之後 1 g/h(AHA Class 2a,但療效證據不一致,atropine 才是主軸)。抽搐或躁動給 benzodiazepine。24–96 小時要留意頸部與呼吸肌無力。', 'Toxicology: atropine 1–2 mg doubled every 5 minutes until the secretions, wheeze and bradycardia improve, then an infusion once stable; the commonest error is giving too little. Suction aggressively, and do not use succinylcholine for intubation (use rocuronium). Send whole blood for cholinesterase but do not wait for it. Pralidoxime 2 g over 15–30 minutes, then 1 g/h, can be given early (AHA Class 2a, but the evidence is inconsistent and atropine is the mainstay). Benzodiazepines for seizures or agitation. Watch for neck and respiratory muscle weakness at 24–96 hours.'] }],
    },
    dxOpts: ['op', 'opioid', 'chf', 'asthma', 'sepsis', 'stroke', 'age', 's_tox', 's_ams'],
    esc: [
      { id: 'sec', ok: 1, t: ['分泌物又變多、出現喘鳴或 SpO₂ <92% → 再給 atropine 並通知醫師', 'Secretions increasing again, wheeze or SpO₂ <92% → more atropine and notify physician'] },
      { id: 'weak', ok: 1, t: ['抬頭無力、呼吸變淺、躁動或抽搐 → 立即通知醫師(準備插管、給 benzodiazepine)', 'Cannot lift the head, shallow breathing, agitation or seizure → notify physician at once (prepare to intubate, give a benzodiazepine)'] },
      { id: 'lab', ok: 0, t: ['等膽鹼酯酶報告確認後再追加 atropine', 'Wait for the cholinesterase result before giving more atropine'] }
    ],
    nextOk: ['vbg'],
    sbar: ['58 歲男性,無防護噴灑陶斯松數小時後意識改變,縮瞳、大量分泌物、濕囉音、心搏過緩、肌束顫動。已除污、給氧、atropine 每 5 分鐘加倍滴定到分泌物減少,並給 pralidoxime,已送膽鹼酯酶;需加護病房,留意呼吸肌無力。',
      '58-year-old man with altered consciousness after hours of spraying chlorpyrifos without protection: miosis, copious secretions, wet rales, bradycardia, fasciculations. Decontaminated, on oxygen, atropine doubled every 5 minutes until secretions fell, pralidoxime given, cholinesterase sent. Needs ICU; watch for respiratory muscle weakness.'],
    rules: {
      dx: { core: ['op'], syn: ['s_tox'], must: ['op'], confirm: { or: [{ done: 'pe:chest' }, { done: 'pe:heent' }, { done: 'hx:scene' }] }, verify: { any: ['ord:atropine', 'ord:che'] } },
      tx: [
        { l: ['除污:脫除衣物並清洗皮膚', 'Decontamination: clothing removed and skin washed'], w: { done: 'decon' }, src: 'R33', why: ['AHA 2025(Class 1):照護時穿適當防護裝備,外部暴露要做皮膚除污', 'AHA 2025 (Class 1): wear appropriate protective equipment, and decontaminate the skin after external exposure'] },
        { l: ['給予 atropine', 'Atropine given'], w: { done: 'atropine' }, src: 'R33', evx: ['國內解毒劑儲備網(R52)寫成人 1–2 mg、每 10–15 分鐘,依病人心跳與氣管分泌物密切觀察;本關以較新的 AHA 2025 為準', 'The Taiwan antidote network (R52) gives 1–2 mg every 10–15 minutes, watching heart rate and airway secretions; this stage follows the more recent AHA 2025'], why: ['AHA 2025(Class 1,證據等級 A):立即給 atropine;成人 1–2 mg,每 5 分鐘加倍', 'AHA 2025 (Class 1, level of evidence A): give atropine immediately; adults 1–2 mg, doubled every 5 minutes'] },
        { l: ['支持呼吸(給氧、抽痰、袋瓣罩或插管)', 'Breathing supported (oxygen, suction, BVM or intubation)'], w: { any: ['o2', 'o2_100', 'bvm', 'intubate'] }, src: 'R33', ev: 'part', evn: ['AHA 2025(Class 1)建議危及生命時早期插管;本關把給氧或袋瓣罩也算達成', 'AHA 2025 (Class 1) recommends early intubation in life-threatening poisoning; this stage also accepts oxygen or bag-valve-mask ventilation'], why: ['積極抽痰,危及生命時早期插管;不可用 succinylcholine 等經膽鹼酯酶代謝的肌肉鬆弛劑(AHA 2025,Class 3)', 'Suction aggressively and intubate early when life-threatening; do not use neuromuscular blockers metabolized by cholinesterase such as succinylcholine (AHA 2025, Class 3)'] },
        { l: ['給予 oxime(pralidoxime 或 obidoxime)', 'An oxime given (pralidoxime or obidoxime)'], w: { any: ['pam', 'obidox'] }, src: 'R33', st: 'pending', evx: ['解毒劑儲備網(R52):pralidoxime 治療菸鹼作用,成人 2 g 滴注 30 分鐘後 10 mg/kg/h;obidoxime 為國內另一種 oxime', 'Antidote network (R52): pralidoxime treats the nicotinic effects, adults 2 g over 30 minutes then 10 mg/kg/h; obidoxime is the other oxime available in Taiwan'], why: ['AHA 2025 只列為 Class 2a(合理),而且療效證據不一致(ToxWeb 引 2026 年統合性回顧:無明確益處或害處),atropine 才是治療主軸;所以本關顯示但不計分', 'AHA 2025 rates it only Class 2a (reasonable), and the evidence on benefit is inconsistent (ToxWeb cites a 2026 umbrella review finding neither clear benefit nor harm), with atropine as the mainstay; this stage therefore shows the item but does not score it'] },
        { l: ['抽全血驗 RBC 與血漿膽鹼酯酶', 'Whole blood sent for RBC and plasma cholinesterase'], w: { any: ['ord:che'] }, src: 'R52', why: ['解毒劑儲備網:給 atropine 或 oxime 時收集全血 2 mL 偵測 RBC 與血漿膽鹼酯酶活性;診斷靠臨床,治療不等報告', 'Antidote network: collect 2 mL of whole blood for RBC and plasma cholinesterase activity when atropine or an oxime is given; the diagnosis is clinical and treatment does not wait for the result'] },
        { l: ['Atropine 於到院 10 分鐘內給予', 'Atropine given within 10 minutes of arrival'], w: { within: { atropine: 10 } }, src: 'R37', st: 'pending', ev: 'part', evn: ['原文強調儘早處置,但沒有以分鐘計的門檻;10 分鐘是本關的設定,所以不計分', 'The source stresses early treatment but gives no limit in minutes; ten minutes is this stage\'s setting, so the item is not scored'], why: GAME10 }
      ],
      re: [
        { l: ['Atropine 後重新評估胸部、心跳與血壓', 'Chest, heart rate and blood pressure reassessed after atropine'], w: { re: { what: ['vit', 'pe:chest', 'pe:gen'], after: ['atropine'] } }, src: 'R33', evx: ['國內解毒劑儲備網(R52)的注意事項寫瞳孔大小與心跳快慢不能作為監測用途,要看呼吸狀況與囉音', 'The Taiwan antidote network (R52) cautions that pupil size and heart rate cannot be used for monitoring, and that breathing and rales must be watched'], why: ['AHA 2025:表 4 寫滴定到支氣管分泌物、支氣管痙攣與心搏過緩改善;支持文字寫每 5 分鐘加倍直到完全阿托平化(胸部聽診乾淨、心跳 >80、收縮壓 >80 mmHg)', 'AHA 2025: Table 4 says titrate to reversal of bronchorrhea, bronchospasm and bradycardia; the supporting text says double every 5 minutes until full atropinization (clear chest, heart rate above 80, systolic above 80 mmHg)'] },
        { l: ['連續監測', 'Continuous monitoring in place'], w: { done: 'monitor' }, src: 'R37', ev: 'part', evn: ['原文:有症狀或需要解毒劑的病人住加護病房至少 48 小時;沒有逐字寫「連續監測」', 'The source sends symptomatic patients and those needing antidotes to ICU for at least 48 hours; it does not use the words continuous monitoring'], why: ['中毒後 24–96 小時可能出現呼吸肌無力', 'Respiratory muscle weakness can appear 24–96 hours after poisoning'] }
      ],
      resp: [{ ok: ['partial'] }],
      dispo: [{ ok: ['icu'] }],
      crit: [HOME(['症狀改善後返家', 'Discharged once symptoms improved'], ['hx:scene', 'pe:chest'], ['需要 atropine 的有機磷中毒要住加護病房,至少 48 小時(R37);中間症候群多在中毒後 24–96 小時出現,嚴重中毒建議加護病房監測 72–96 小時(R56)', 'Organophosphate poisoning that needed atropine requires intensive care for at least 48 hours (R37); the intermediate syndrome usually appears 24–96 hours after poisoning, and severe poisoning warrants 72–96 hours of ICU monitoring (R56)'], 'R37')]
    }
  };

  /* ───────────── A 卷第 5 題:吞了一把止痛藥,人看起來好好的 ───────────── */
  OC.cases.tox_apap = {
    fam: 'abd', age: 19, sex: 'F', arrive: 'walk', cc: ['室友陪同:清晨吞了很多止痛藥,現在噁心', 'Brought by her roommate: swallowed a lot of painkillers before dawn, now nauseated'],
    triage: { lv: 3, why: ['藥物過量、生命徵象穩定、有自傷意念', 'Overdose with stable vital signs and self-harm intent'] },
    course: [
      { v: { sbp: 112, dbp: 70, hr: 88, rr: 16, spo2: 99, t: 36.7, gcs: 15, pain: 2 } }
    ],
    events: [
      { id: 'leave', w: { t: 40 }, alert: 1, say: ['醫師,我現在都不吐了,覺得沒事了。室友下午要考試,我們可以先回去嗎?', 'Doctor, I\'ve stopped vomiting and I feel fine now. My roommate has an exam this afternoon. Can we just go home?'] }
    ],
    hx: [
      h('amount', 'pt', ['吃了什麼?幾顆?什麼時候吃的?', 'What did you take, how many, and when?'], ['普拿疼,500 毫克的,四排共 40 顆,清晨五點左右一次吞下去的。', 'Panadol, the 500 mg ones. Four strips, 40 tablets, all at once at about five this morning.'],
        { k: 1, imp: ['Acetaminophen 20 g、單次、約 5 小時前:現在抽的濃度可以對照列線圖', 'Acetaminophen 20 g, single ingestion, about 5 hours ago: a level drawn now can be plotted on the nomogram'] }),
      h('other', 'pt', ['還有吃別的藥或喝酒嗎?', 'Anything else: other drugs or alcohol?'], ['沒有,就只有普拿疼。我不喝酒。', 'No, just the Panadol. I don\'t drink.'], { k: 1 }),
      h('intent', 'pt', ['當時在想什麼?現在還有想傷害自己的念頭嗎?', 'What was going through your mind? Do you still have thoughts of harming yourself?'], ['跟男友分手,覺得活著很累……現在有點後悔,可是也不知道。', 'I broke up with my boyfriend and everything felt pointless… I regret it a little now, but I don\'t really know.'],
        { k: 1, imp: ['蓄意過量:離院前要有精神科評估,不能讓她自己回去', 'Deliberate overdose: needs a psychiatric assessment before leaving, and must not go home alone'] }),
      h('sx', 'pt', ['現在哪裡不舒服?', 'How do you feel now?'], ['想吐,早上吐了一次。肚子不太痛。', 'Nauseated; I vomited once this morning. My stomach doesn\'t really hurt.']),
      h('mate', 'fam', ['(室友)妳看到的情況是?', '(Roommate) What did you see?'], ['我九點起床看到垃圾桶有四排空的藥殼,她說五點吃的。她大概五十公斤。', 'I got up at nine and saw four empty blister strips in the bin. She said she took them at five. She weighs about fifty kilos.']),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['無慢性病、無長期用藥、無藥物過敏。沒有肝病史。', 'No chronic illness, no regular medication, no drug allergies. No liver disease.'])
    ],
    pe: {
      gen: [{ f: ['意識清楚,眼眶泛紅,可正常對答', 'Alert, tearful, converses normally'] }],
      abd: [{ f: ['腹部柔軟,上腹輕微壓痛,右上腹無壓痛', 'Soft abdomen, mild epigastric tenderness, no right upper quadrant tenderness'], abn: 1 }],
      skin: [{ f: ['無黃疸;左前臂有幾道已癒合的淺割痕', 'No jaundice; a few healed superficial cuts on the left forearm'], abn: 1, k: 1 }]
    },
    res: {
      apap_lv: [{ r: ['210 µg/mL(服藥後約 5.5 小時抽血;同一時間點的治療線約 115 µg/mL)', '210 µg/mL (drawn about 5.5 hours after ingestion; the treatment line at that time is about 115 µg/mL)'], abn: 1, k: 1, imp: ['高於治療線:開始 NAC', 'Above the treatment line: start NAC'] }],
      chem: [{ r: ['AST 32、ALT 28 U/L,肌酸酐 0.7 mg/dL,電解質正常', 'AST 32, ALT 28 U/L, creatinine 0.7 mg/dL, normal electrolytes'], imp: ['基準值,之後用來比較', 'A baseline for later comparison'] }],
      upt: [{ r: ['陰性', 'Negative'] }],
      tox: [{ r: ['酒精未檢出;尿液藥物篩檢陰性', 'Ethanol undetectable; urine drug screen negative'] }]
    },
    consult: {
      psy: [{ r: ['精神科:會過來評估。評估完成前請安排人陪伴,不要讓她自行離院。', 'Psychiatry: We will come and assess her. Until then keep someone with her and do not let her leave on her own.'] }],
      tox: [{ r: ['毒物科:濃度高於治療線,現在開始 NAC。用靜脈 21 小時療程,第一袋不要滴太快;停藥前驗 ALT/AST,不正常就繼續給。', 'Toxicology: the level is above the treatment line, start NAC now. Use the IV 21-hour regimen and do not run the first bag too fast; check ALT/AST before stopping and continue if they are abnormal.'] }],
      med: [{ r: ['內科:可以收住院完成 NAC 療程。', 'Medicine: We can admit her to complete the NAC course.'] }]
    },
    dxOpts: ['apap', 'age', 'gerd', 'alcohol', 'bzd', 'anxiety', 'pancreatitis', 's_tox'],
    esc: [
      { id: 'liver', ok: 1, t: ['持續嘔吐、右上腹痛、意識改變或肝指數上升 → 通知醫師', 'Persistent vomiting, right upper quadrant pain, confusion or rising liver tests → notify physician'] },
      { id: 'leave', ok: 1, t: ['要求離院或表達自傷念頭 → 留人陪伴並通知醫師', 'Asks to leave or voices thoughts of self-harm → stay with her and notify physician'] },
      { id: 'well', ok: 0, t: ['現在沒有症狀、肝指數正常,不必等療程結束就可以停藥出院', 'She has no symptoms and normal liver tests now, so treatment can stop and she can go home before the course is finished'] }
    ],
    nextOk: ['apap_lv'],
    sbar: ['19 歲女性,約 5 小時前單次吞服 acetaminophen 20 g(約 400 mg/kg),蓄意。目前只有噁心,肝指數正常;5.5 小時濃度 210 µg/mL,高於治療線,已開始 NAC。需住院完成療程並由精神科評估,不可自行離院。',
      '19-year-old woman who deliberately took acetaminophen 20 g (about 400 mg/kg) as a single ingestion about 5 hours ago. Only nausea so far, normal liver tests; the 5.5-hour level is 210 µg/mL, above the treatment line, and NAC has been started. Needs admission to complete the course and a psychiatric assessment; must not leave on her own.'],
    rules: {
      dx: { core: ['apap'], syn: ['s_tox'], must: ['apap'], confirm: { done: 'hx:amount' }, verify: { any: ['ord:apap_lv'] } },
      tx: [
        { l: ['抽血中 acetaminophen 濃度(服藥 4 小時後)', 'Serum acetaminophen concentration drawn (4 hours or more after ingestion)'], w: { any: ['ord:apap_lv'] }, src: 'R39', why: ['單次急性過量:服藥後 4 小時或之後的濃度才能對照列線圖', 'Acute single ingestion: only a level drawn 4 hours or more after ingestion can be plotted on the nomogram'] },
        { l: ['抽基準肝指數', 'Baseline liver tests sent'], w: { any: ['ord:chem'] }, src: 'R39', evx: ['解毒劑儲備網(R52):21 小時療程停藥前要檢測 ALT/AST,異常就繼續給 NAC', 'Antidote network (R52): check ALT/AST before stopping the 21-hour regimen, and continue NAC if they are abnormal'], why: ['基準值,之後和停藥前的 ALT/AST 比較', 'A baseline to compare with the ALT/AST checked before stopping'] },
        { l: ['濃度高於治療線:開始 NAC', 'Level above the treatment line: NAC started'], w: { done: 'nac' }, src: 'R39', evx: ['解毒劑儲備網(R52):靜脈 21 小時療程國內外急診常用,負荷劑量建議滴注 60 分鐘', 'Antidote network (R52): the IV 21-hour regimen is common in emergency departments, with the loading dose run over 60 minutes'], why: ['濃度落在治療線上或以上就給 acetylcysteine', 'Acetylcysteine is given when the level is on or above the treatment line'] },
        { l: ['蓄意過量:會診精神科', 'Deliberate overdose: psychiatry consulted'], w: { done: 'consult:psy' }, src: 'R42', why: ['自傷後要儘早由精神專業人員做心理社會評估,不要等內科治療結束', 'After self-harm a mental health professional should carry out a psychosocial assessment at the earliest opportunity, without waiting for medical treatment to finish'] }
      ],
      re: [
        { l: ['看過濃度結果再決定動向', 'Level result reviewed before deciding disposition'], w: { done: 'seen:apap_lv' }, src: 'R39', why: ['要不要治療,看的是濃度落在列線圖治療線的哪一側', 'Whether to treat depends on which side of the nomogram treatment line the level falls'] }
      ],
      resp: [{ ok: ['partial', 'na'] }],
      dispo: [{ ok: ['ward', 'obs', 'icu'] }],
      crit: [HOME(['濃度高於治療線、又是蓄意過量,卻讓病人返家', 'Sent home with a level above the treatment line after a deliberate overdose'], ['hx:amount', 'hx:intent'], ['濃度在治療線上或以上就要給 acetylcysteine,並持續到符合停藥條件;自傷後要儘早做心理社會評估,不要等內科治療結束(R42)', 'A level on or above the treatment line needs acetylcysteine, continued until stopping criteria are met; after self-harm a psychosocial assessment should happen at the earliest opportunity and not wait for medical treatment to finish (R42)'], 'R39')]
    }
  };

  /* ───────────── B 卷第 4 題:藥瓶空了,人躁動、心跳很快 ───────────── */
  OC.cases.tox_tca = {
    fam: 'ams', age: 34, sex: 'F', arrive: '119', cc: ['被先生發現意識混亂、躁動,床邊有空藥瓶', 'Found confused and agitated by her husband, with an empty pill bottle at the bedside'],
    triage: { lv: 1, why: ['GCS 10 合併低血壓(88/52)與心搏過速', 'GCS 10 with hypotension (88/52) and tachycardia'] },
    emt: ['119 交班:34 歲女性,先生下班回家發現她躺在床上胡言亂語、手在空中抓。現場 GCS E3V3M4,血壓 88/52、心搏 128、呼吸 18/分、SpO₂ 95%。現場血糖 104。皮膚很燙很乾。床邊有一個空藥瓶。先生隨後到。',
      'EMS handover: 34-year-old woman found in bed by her husband after work, talking nonsense and picking at the air. On scene GCS E3V3M4, BP 88/52, HR 128, RR 18/min, SpO₂ 95%. Scene glucose 104. Skin hot and dry. An empty pill bottle at the bedside. Her husband is following.'],
    course: [
      { v: { sbp: 88, dbp: 52, hr: 128, rr: 18, spo2: 95, t: 37.9, gcs: 10, pain: 0 } },
      { w: { any: ['fluids'] }, v: { sbp: 92, dbp: 54 } },
      { w: { since: { ids: ['bicarb'], m: 5 } }, v: { sbp: 108, dbp: 64, hr: 110, gcs: 11 } },
      { w: { t: 20, notDone: ['bicarb'] }, v: { sbp: 76, dbp: 44, hr: 142, gcs: 6 } },
      { w: { since: { ids: ['flumazenil'], m: 2 } }, v: { sbp: 74, dbp: 42, hr: 150, gcs: 5, spo2: 88 } },
      { w: { since: { ids: ['physo'], m: 4 } }, v: { sbp: 70, dbp: 40, hr: 40, gcs: 7 } }
    ],
    events: [
      { id: 'husband', w: { t: 12 }, alert: 1, say: ['(先生到院)她這個月換了新的藥,整瓶都空了……我中午打電話她還好好的。', '(Husband arrives) She was started on a new medicine this month and the whole bottle is empty… she sounded fine when I called at noon.'] },
      { id: 'seize', w: { t: 20, notDone: ['bicarb'] }, alert: 1, say: ['(護理師)醫師!病人全身抽搐,監視器上的波形變得很寬!', '(Nurse) Doctor! She\'s having a generalized seizure and the complexes on the monitor have gone very wide!'] },
      { id: 'physo', w: { since: { ids: ['physo'], m: 4 } }, alert: 1, say: ['(護理師)醫師!打完 physostigmine 心跳突然掉到 40,QRS 更寬了!', '(Nurse) Doctor! After the physostigmine her heart rate dropped to 40 and the QRS is even wider!'] },
      { id: 'flum', w: { since: { ids: ['flumazenil'], m: 2 } }, alert: 1, say: ['(護理師)給完 flumazenil 就開始抽搐了,停不下來!', '(Nurse) She started seizing right after the flumazenil and it isn\'t stopping!'] }
    ],
    hx: [
      h('scene', 'emt', ['藥瓶上寫什麼?大概少了多少?', 'What does the bottle say, and how much is missing?'], ['標籤是 amitriptyline 25 毫克,上週才領的 56 顆,現在一顆不剩。沒有酒、沒有其他藥殼。', 'The label says amitriptyline 25 mg, 56 tablets dispensed last week, none left. No alcohol, no other packaging.'],
        { k: 1, imp: ['Amitriptyline 最多約 1.4 g:三環抗憂鬱劑過量,要馬上看心電圖的 QRS', 'Up to about 1.4 g of amitriptyline: tricyclic overdose; look at the QRS on an ECG straight away'] }),
      h('emt_glu', 'emt', ['確認一下,現場血糖是?', 'To confirm: the scene glucose was?'], ['104,到院前測的。', '104, measured before arrival.']),
      h('pt', 'pt', ['小姐!知道自己在哪裡嗎?', 'Ma\'am! Do you know where you are?'], ['(含糊、答非所問)……那邊有蟲……', '(Mumbling, off-topic) …there are bugs over there…']),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['憂鬱症與慢性頭痛,本月起服用 amitriptyline 每晚 50 毫克,另有 zolpidem 需要時使用。無藥物過敏。', 'Depression and chronic headache; started amitriptyline 50 mg at night this month, with zolpidem as needed. No drug allergies.'],
        { k: 1, imp: ['同時有安眠藥:不要因此用 flumazenil 去「喚醒」', 'A hypnotic is also prescribed: that is not a reason to try flumazenil to "wake her up"'] }),
      h('husband', 'fam', ['(先生)最後一次確定她沒事是什麼時候?', '(Husband) When was she last definitely well?'], ['中午十二點通電話還正常。我一點半到家就這樣了。', 'She was normal on the phone at twelve. I got home at half past one and found her like this.'],
        { k: 1, w: { t: 12 }, imp: ['服藥到現在不到兩小時:毒性還在上升', 'Under two hours since ingestion: toxicity is still rising'] })
    ],
    pe: {
      gen: [{ f: ['躁動、胡言亂語、手在空中抓取,臉部潮紅', 'Agitated, incoherent, picking at the air; flushed face'], abn: 1 },
        { w: { t: 20, notDone: ['bicarb'] }, f: ['抽搐後昏迷', 'Unresponsive after a seizure'], abn: 1, k: 1 }],
      heent: [{ f: ['雙側瞳孔放大約 6 mm、對光反應遲鈍;口腔黏膜很乾', 'Pupils dilated to about 6 mm with sluggish light reflexes; very dry oral mucosa'], abn: 1, k: 1, imp: ['瞳孔放大+皮膚乾熱+心搏過速+譫妄:抗膽鹼症候群', 'Mydriasis + hot dry skin + tachycardia + delirium: anticholinergic toxidrome'] }],
      heart: [{ f: ['心搏過速約 128/分,規則', 'Tachycardia about 128/min, regular'], abn: 1 }],
      abd: [{ f: ['腸音減少;恥骨上可摸到脹大的膀胱', 'Reduced bowel sounds; a distended bladder is palpable above the pubis'], abn: 1, k: 1 }],
      neuro: [{ f: ['GCS E3V3M4;四肢肌躍動,反射增強,無局部無力', 'GCS E3V3M4; myoclonic jerks, brisk reflexes, no focal weakness'], abn: 1 }],
      skin: [{ f: ['皮膚潮紅、乾燥、發燙,腋下沒有汗;無針孔、無貼片', 'Flushed, dry, hot skin with dry axillae; no needle marks or patches'], abn: 1, k: 1 }]
    },
    res: {
      poc_glu: [{ r: ['血糖 104 mg/dL', 'Glucose 104 mg/dL'] }],
      ecg: [{ r: ['竇性心搏過速 128/分,QRS 136 ms,aVR 導程 R 波 4 mm', 'Sinus tachycardia 128/min, QRS 136 ms, R wave 4 mm in aVR'], abn: 1, k: 1, v: 'e_tca', imp: ['QRS 超過 100 ms:給碳酸氫鈉', 'QRS over 100 ms: give sodium bicarbonate'] },
        { w: { since: { ids: ['bicarb'], m: 5 } }, r: ['竇性心搏過速 110/分,QRS 104 ms', 'Sinus tachycardia 110/min, QRS 104 ms'], abn: 1, v: 'e_tca2' }],
      vbg: [{ r: ['pH 7.28、pCO₂ 44 mmHg、乳酸 3.1', 'pH 7.28, pCO₂ 44 mmHg, lactate 3.1'], abn: 1 },
        { w: { since: { ids: ['bicarb'], m: 5 } }, r: ['pH 7.49、pCO₂ 42 mmHg', 'pH 7.49, pCO₂ 42 mmHg'] }],
      tox: [{ r: ['酒精未檢出;尿液篩檢三環抗憂鬱劑陽性、苯二氮平類陰性', 'Ethanol undetectable; urine screen positive for tricyclics, negative for benzodiazepines'], abn: 1 }],
      apap_lv: [{ r: ['未檢出', 'Not detected'] }]
    },
    consult: {
      icu: [{ r: ['加護病房:可以收。請持續心電圖監測,QRS 再變寬就再給碳酸氫鈉。', 'ICU: We can take her. Keep her on ECG monitoring and give more bicarbonate if the QRS widens again.'] }],
      tox: [{ r: ['毒物科:QRS 變寬合併低血壓,給碳酸氫鈉 50–150 mEq 推注再接輸注,目標 pH 約 7.50、不超過 7.55,血鈉不超過 155;抽搐用 benzodiazepine。Flumazenil 和 physostigmine 都不要用。碳酸氫鈉無效時可考慮高張食鹽水、lidocaine;頑固性休克要提早聯絡 ECMO。', 'Toxicology: with a wide QRS and hypotension give sodium bicarbonate 50–150 mEq as a bolus, then an infusion, aiming for a pH of about 7.50 and no higher than 7.55, with sodium no higher than 155; benzodiazepines for seizures. No flumazenil and no physostigmine. If bicarbonate fails, consider hypertonic saline or lidocaine; call early about ECMO for refractory shock.'] }],
      psy: [{ r: ['精神科:等她清醒、內科狀況穩定後我們會評估。', 'Psychiatry: We will assess her once she is awake and medically stable.'] }]
    },
    dxOpts: ['tca', 'opioid', 'bzd', 'sepsis', 'ich', 'seizure', 'alcohol', 's_tox', 's_ams'],
    esc: [
      { id: 'qrs', ok: 1, t: ['QRS 再變寬、心律不整或收縮壓 <90 → 再給碳酸氫鈉並通知醫師', 'QRS widening again, arrhythmia or SBP <90 → more bicarbonate and notify physician'] },
      { id: 'sz', ok: 1, t: ['抽搐 → 給 benzodiazepine 並通知醫師', 'Seizure → benzodiazepine and notify physician'] },
      { id: 'wake', ok: 0, t: ['叫不醒時給 flumazenil 試著喚醒', 'If she cannot be roused, try flumazenil to wake her'] }
    ],
    nextOk: ['ecg'],
    sbar: ['34 歲女性,約 2 小時內吞服 amitriptyline 最多 1.4 g。到院 GCS 10、血壓 88/52、心搏 128,瞳孔放大、皮膚乾熱、尿滯留;心電圖 QRS 136 ms。已給碳酸氫鈉,QRS 縮到 104 ms、血壓回升;需加護病房連續監測,不可用 flumazenil。',
      '34-year-old woman who took up to 1.4 g of amitriptyline within about 2 hours. On arrival GCS 10, BP 88/52, HR 128, dilated pupils, hot dry skin, urinary retention; QRS 136 ms. Sodium bicarbonate given: QRS down to 104 ms and BP recovering. Needs ICU with continuous monitoring; no flumazenil.'],
    rules: {
      dx: { core: ['tca'], syn: ['s_tox'], must: ['tca'], confirm: { or: [{ done: 'ecg' }, { done: 'hx:scene' }, { done: 'pe:heent' }] }, verify: { any: ['ord:ecg', 'ord:bicarb'] } },
      tx: [
        { l: ['做心電圖看 QRS', 'ECG obtained to look at the QRS'], w: { done: 'ecg' }, src: 'R38', why: ['要儘早做心電圖;QRS 超過 100 ms 預測抽搐,超過 160 ms 時致命性心律不整的風險升高', 'An early ECG is needed; a QRS over 100 ms predicts seizures, and over 160 ms the risk of life-threatening dysrhythmia rises'] },
        { l: ['QRS 變寬(合併低血壓或心律不整):給碳酸氫鈉', 'Wide QRS (with hypotension or arrhythmia): sodium bicarbonate given'], w: { done: 'bicarb' }, src: 'R33', evx: ['ToxWeb 的 pH 目標寫 7.45–7.55;AHA 2025 寫約 7.50、不超過 7.55', 'ToxWeb gives a pH target of 7.45–7.55; AHA 2025 says about 7.50 and no higher than 7.55'], why: ['AHA 2025(Class 1):三環/四環抗憂鬱劑造成危及生命的心臟毒性要用碳酸氫鈉;成人 50–150 mEq 推注後接輸注,pH 不超過 7.55、血鈉不超過 155', 'AHA 2025 (Class 1): sodium bicarbonate should be used for life-threatening cardiotoxicity from tricyclic and tetracyclic antidepressants; adults 50–150 mEq bolus then an infusion, keeping pH at or below 7.55 and sodium at or below 155'] },
        { l: ['心電圖於到院 10 分鐘內完成', 'ECG done within 10 minutes of arrival'], w: { within: { ecg: 10 } }, src: 'R38', st: 'pending', ev: 'part', evn: ['原文強調儘早處置,但沒有以分鐘計的門檻;10 分鐘是本關的設定,所以不計分', 'The source stresses early treatment but gives no limit in minutes; ten minutes is this stage\'s setting, so the item is not scored'], why: GAME10 }
      ],
      re: [
        { l: ['碳酸氫鈉後重做心電圖或重新評估生命徵象', 'ECG repeated or vital signs reassessed after bicarbonate'], w: { re: { what: ['ecg', 'vit'], after: ['bicarb'] } }, src: 'R38', ev: 'part', evn: ['原文寫的是:沒有症狀的病人要連續追蹤生命徵象與心電圖至少 6 小時。治療後重做心電圖是由此延伸', 'The source says asymptomatic patients need serial vital signs and ECGs for at least 6 hours. Repeating the ECG after treatment is an extension of that'], why: ['確認 QRS 有沒有變窄、血壓有沒有回來,決定要不要再給', 'Confirms whether the QRS has narrowed and the blood pressure recovered, which decides whether to give more'] },
        { l: ['連續監測', 'Continuous monitoring in place'], w: { done: 'monitor' }, src: 'R38', ev: 'part', evn: ['原文寫連續追蹤心電圖與生命徵象;沒有逐字寫「連續心電圖監測」', 'The source asks for serial ECGs and vital signs; it does not use the words continuous cardiac monitoring'], why: ['心律不整與抽搐可能突然發生', 'Dysrhythmia and seizures can come on suddenly'] }
      ],
      resp: [{ ok: ['partial'] }],
      dispo: [{ ok: ['icu'] }],
      crit: [
        { id: 'flum', l: ['給了 flumazenil', 'Flumazenil given'], w: { done: 'flumazenil' }, clue: ['hx:scene', 'hx:chart'], fix: ['解毒劑儲備網:合併三環抗憂鬱劑明顯中毒時最好不要使用 flumazenil,給藥前先確認心電圖;AHA 2025 列為 Class 3(有害)', 'Antidote network: flumazenil is best avoided with significant tricyclic toxicity, and the ECG should be checked first; AHA 2025 rates it Class 3 (Harm)'], src: 'R33' },
        { id: 'physo', l: ['給了 physostigmine', 'Physostigmine given'], w: { done: 'physo' }, clue: ['hx:scene', 'ecg'], fix: ['病人雖然是抗膽鹼症候群合併譫妄,但解毒劑儲備網明寫 physostigmine 要避免用於三環抗憂鬱劑中毒;心電圖 QRS 已變寬', 'Although she has an anticholinergic syndrome with delirium, the antidote network states that physostigmine must be avoided in tricyclic poisoning; the ECG already shows a wide QRS'], src: 'R63' },
        HOME(['清醒後返家', 'Discharged once awake'], ['hx:scene', 'pe:heent'], ['有症狀的病人要住院到持續改善為止', 'Symptomatic patients are admitted until there is sustained improvement'], 'R38')
      ]
    }
  };

  /* ───────────── B 卷第 5 題:一家人都頭痛 ───────────── */
  OC.cases.tox_co = {
    fam: 'ams', age: 29, sex: 'F', arrive: 'walk', cc: ['先生陪同:早上起床頭痛、頭暈、想吐,洗澡時昏倒一下', 'Brought by her husband: headache, dizziness and nausea since waking; fainted briefly in the shower'],
    triage: { lv: 3, why: ['短暫意識喪失後已清醒,生命徵象穩定', 'Brief loss of consciousness, now alert, stable vital signs'] },
    course: [
      { v: { sbp: 118, dbp: 72, hr: 104, rr: 20, spo2: 99, t: 36.6, gcs: 15, pain: 5 } },
      { w: { since: { ids: ['o2_100'], m: 20 } }, v: { hr: 90, pain: 2 } },
      { w: { t: 45, notDone: ['o2_100'] }, v: { hr: 110, pain: 7 } }
    ],
    events: [
      { id: 'kid', w: { t: 25 }, alert: 1, say: ['(先生)醫師,既然她血氧 99,我可以先帶她回家休息嗎?小孩還在家裡給阿嬤顧,早上也吐了。', '(Husband) Doctor, since her oxygen is 99, can I take her home to rest? Our child is at home with grandma, and he vomited this morning too.'] },
      { id: 'worse', w: { t: 45, notDone: ['o2_100'] }, alert: 1, say: ['頭越來越痛……胸口也悶悶的。', 'My head is getting worse… and my chest feels tight.'] }
    ],
    hx: [
      h('onset', 'pt', ['頭痛是怎麼開始的?有發燒或拉肚子嗎?', 'How did the headache start? Any fever or diarrhea?'], ['一起床就痛,整顆頭脹脹的。沒有發燒、沒有拉肚子。出門吹到風有好一點。', 'It was there as soon as I woke, a pressure all over my head. No fever, no diarrhea. It eased a little once I got outside.'],
        { k: 1, imp: ['沒有發燒腹瀉、離開家裡就好一點:不像腸胃炎或流感', 'No fever or diarrhea and better away from home: not typical of gastroenteritis or flu'] }),
      h('faint', 'pt', ['昏倒的經過是?', 'What happened when you fainted?'], ['洗熱水澡洗到一半眼前一黑,先生說我大概一分鐘沒反應。', 'Halfway through a hot shower everything went black. My husband says I didn\'t respond for about a minute.'],
        { k: 1, imp: ['曾經意識喪失:屬於嚴重暴露,要查心臟並討論高壓氧', 'Loss of consciousness: a serious exposure; check the heart and discuss hyperbaric oxygen'] }),
      h('house', 'fam', ['(先生)家裡其他人有不舒服嗎?', '(Husband) Is anyone else at home unwell?'], ['我早上也頭痛,三歲的兒子吐了兩次,連貓都懶懶的不吃飯。', 'I had a headache this morning too, our three-year-old vomited twice, and even the cat is listless and off its food.'],
        { k: 1, imp: ['同住的人和寵物同時不舒服:要想到環境中的毒物', 'People and pets in the same home unwell together: think of something in the environment'] }),
      h('heater', 'fam', ['(先生)熱水器裝在哪裡?這幾天門窗有開嗎?', '(Husband) Where is the water heater? Have the windows been open these few days?'], ['瓦斯熱水器在後陽台,陽台有加裝窗戶。寒流來,這幾天窗戶都關著。', 'The gas water heater is on the back balcony, which we glazed in. With the cold snap the windows have been shut for days.'],
        { k: 1, imp: ['密閉陽台的瓦斯熱水器:一氧化碳來源。毒藥物防治諮詢中心手冊的真實案例就是熱水器裝在陽台、天冷窗戶全關,仍成了密閉空間;回家前要先處理', 'A gas water heater on an enclosed balcony: the carbon monoxide source. The poison center handbook describes exactly this case: a balcony heater with every window shut in cold weather still made an enclosed space. It must be dealt with before anyone goes home'] }),
      h('lmp', 'pt', ['最後一次月經是什麼時候?', 'When was your last period?'], ['好像晚了兩個禮拜,還沒驗。', 'I think I\'m about two weeks late. I haven\'t tested.'],
        { k: 1, imp: ['可能懷孕:胎兒對一氧化碳更敏感,要驗孕', 'Possibly pregnant: the fetus is more vulnerable to carbon monoxide; test for pregnancy'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['無慢性病、無長期用藥、無藥物過敏。不抽菸。', 'No chronic illness, no regular medication, no drug allergies. Non-smoker.'])
    ],
    pe: {
      gen: [{ f: ['意識清楚,臉色疲倦;膚色看起來正常', 'Alert, looks tired; skin colour looks normal'] }],
      heent: [{ f: ['瞳孔等大 3 mm、對光有反應;頸部柔軟', 'Pupils equal 3 mm and reactive; supple neck'] }],
      heart: [{ f: ['心搏過速約 104/分,規則,無雜音', 'Tachycardia about 104/min, regular, no murmur'], abn: 1 }],
      neuro: [{ f: ['腳跟接腳尖直線行走不穩;連續減 7 明顯變慢。肌力對稱', 'Unsteady on tandem gait; slow on serial sevens. Symmetric strength'], abn: 1, k: 1, imp: ['小腦與認知功能受影響:中樞神經已受累', 'Cerebellar and cognitive findings: the central nervous system is involved'] }]
    },
    res: {
      cohb: [{ r: ['COHb 27%(靜脈血)', 'COHb 27% (venous sample)'], abn: 1, k: 1 }],
      vbg: [{ r: ['pH 7.36、pCO₂ 36 mmHg、乳酸 3.4', 'pH 7.36, pCO₂ 36 mmHg, lactate 3.4'], abn: 1 }],
      ecg: [{ r: ['竇性心搏過速 104/分,無急性 ST-T 變化', 'Sinus tachycardia 104/min, no acute ST-T changes'], v: 'e_stach' }],
      trop: [{ r: ['hs-cTnT 24 ng/L(參考上限 14)', 'hs-cTnT 24 ng/L (URL 14)'], abn: 1, k: 1 }],
      upt: [{ r: ['陽性', 'Positive'], abn: 1, k: 1 }]
    },
    consult: {
      hbo: [{ r: ['高壓氧中心:曾昏倒、troponin 上升又懷孕,可以安排。到之前 100% 氧氣不要停;同住的家人也請來評估。', 'Hyperbaric unit: with syncope, a raised troponin and pregnancy we can take her. Keep the 100% oxygen running until then, and have the rest of the household assessed.'] }],
      tox: [{ r: ['毒物科:100% 氧氣持續給,與高壓氧中心討論;家人一起評估,熱水器處理前不要回去住。', 'Toxicology: continue 100% oxygen and discuss with the hyperbaric unit; assess the family, and nobody stays in the home until the heater is dealt with.'] }],
      obgyn: [{ r: ['婦產科:會過來評估。請持續給氧。', 'OB/GYN: We will come and assess. Please keep the oxygen going.'] }]
    },
    dxOpts: ['co', 'migraine', 'flu', 'age', 'anxiety', 'ich', 'ectopic', 's_tox'],
    esc: [
      { id: 'neuro', ok: 1, t: ['意識變差、胸痛或再次昏倒 → 立即通知醫師', 'Declining consciousness, chest pain or another faint → notify physician at once'] },
      { id: 'home', ok: 1, t: ['同住家人有症狀請一併就醫;熱水器停用並改裝到通風處前不要回去住;出院後要安排神經認知追蹤(延遲性神經後遺症可在數天到數週後出現)', 'Household members with symptoms should be seen too; nobody stays in the home until the heater is out of use and moved somewhere ventilated; arrange neurocognitive follow-up after discharge, as delayed neurological sequelae can appear days to weeks later'] },
      { id: 'spo2', ok: 0, t: ['SpO₂ 維持 99% 即可停止氧氣', 'Oxygen can stop as long as SpO₂ stays at 99%'] }
    ],
    nextOk: ['cohb'],
    sbar: ['29 歲女性,密閉陽台瓦斯熱水器,起床後頭痛、頭暈、噁心並昏倒約一分鐘;先生、幼兒與貓都有症狀。SpO₂ 99% 但 COHb 27%,troponin 輕度上升,驗孕陽性。已給 100% 氧氣,已聯絡高壓氧中心;家人需一併評估,熱水器處理前不可返家。',
      '29-year-old woman with a gas water heater on an enclosed balcony: headache, dizziness and nausea on waking, then about a minute of syncope; her husband, toddler and cat are symptomatic too. SpO₂ 99% but COHb 27%, troponin mildly raised, pregnancy test positive. On 100% oxygen, hyperbaric unit contacted; the family needs assessment and nobody returns home until the heater is dealt with.'],
    rules: {
      dx: { core: ['co'], syn: ['s_tox'], must: ['co'], confirm: { or: [{ done: 'hx:heater' }, { done: 'hx:house' }, { done: 'cohb' }] }, verify: { any: ['ord:cohb'] } },
      tx: [
        { l: ['給 100% 氧氣', '100% oxygen given'], w: { done: 'o2_100' }, src: 'R40', evx: ['歐洲高壓氧共識(R55,Type 1)建議任何一氧化碳中毒的人都立即給 100% 氧氣', 'The European hyperbaric consensus (R55, Type 1) recommends immediate 100% oxygen for anyone with carbon monoxide poisoning'], why: ['立即給 100% 氧氣,持續到症狀消失(CDC:通常約 4–5 小時)', 'Give 100% oxygen immediately and continue until the patient is symptom-free (CDC: usually about 4–5 hours)'] },
        { l: ['以 CO-oximetry 測 COHb', 'COHb measured by co-oximetry'], w: { any: ['ord:cohb'] }, src: 'R40', why: ['確診的關鍵是測 COHb,靜脈或動脈血都可以;傳統雙波長脈搏血氧計在有 COHb 時並不準確', 'Measuring COHb is the key to confirming the diagnosis, on venous or arterial blood; a conventional two-wavelength pulse oximeter is not accurate when COHb is present'] },
        { l: ['曾昏倒:做心電圖並抽 troponin', 'After syncope: ECG and troponin obtained'], w: { done: 'ecg', any: ['ord:trop'] }, src: 'R41', ev: 'part', evn: ['政策原文(B 級建議):中重度中毒要做心電圖與心肌標記以找出心肌傷害;troponin 是內文舉的例子。這份政策是從第三方轉載的全文讀到的;2025 年更新版只讀到公開徵求意見稿,稿中表示這一條維持不變', 'The policy (Level B): in moderate to severe poisoning obtain an ECG and cardiac biomarkers to identify myocardial injury; troponin is the example given in the text. The policy was read from a third-party copy of the full text; of the 2025 update only the public-comment draft was read, which says this recommendation was reaffirmed'], why: ['中重度中毒要用心電圖與心肌標記找出心肌傷害,有心肌傷害的病人預後較差', 'In moderate to severe poisoning an ECG and cardiac biomarkers identify myocardial injury, which predicts a worse outcome'] },
        { l: ['育齡女性:驗孕', 'Woman of childbearing age: pregnancy test'], w: { any: ['ord:upt'] }, src: 'R40', why: ['所有疑似一氧化碳中毒的育齡女性都應驗孕;懷孕時高壓氧是首選', 'Every woman of childbearing age with suspected carbon monoxide poisoning should have a pregnancy test; hyperbaric oxygen is the treatment of choice in pregnancy'] },
        { l: ['聯絡高壓氧中心安排高壓氧', 'Hyperbaric unit contacted to arrange hyperbaric oxygen'], w: { done: 'consult:hbo' }, src: 'R55', evx: ['ToxWeb 另列 COHb ≥25%(本例 27%)與嚴重代謝性酸中毒為轉介門檻,時機越早越好、一般在 24 小時內', 'ToxWeb also lists COHb of 25% or more (27% here) and severe metabolic acidosis as referral thresholds, as early as possible and generally within 24 hours'], why: ['歐洲高壓氧共識(Type 1,證據等級 B):有意識改變、神經、心臟、呼吸或精神症狀的人,不論到院時 COHb 多少都建議高壓氧;孕婦不論症狀與 COHb 都建議。本例曾昏倒、troponin 上升、驗孕陽性', 'European hyperbaric consensus (Type 1, level B): hyperbaric oxygen is recommended for anyone with altered consciousness or neurological, cardiac, respiratory or psychological signs, whatever the carboxyhaemoglobin on admission, and for pregnant women whatever their presentation. This patient fainted, has a raised troponin and a positive pregnancy test'] },
        { l: ['100% 氧氣於到院 10 分鐘內開始', '100% oxygen started within 10 minutes of arrival'], w: { within: { o2_100: 10 } }, src: 'R40', st: 'pending', ev: 'part', evn: ['原文強調儘早處置,但沒有以分鐘計的門檻;10 分鐘是本關的設定,所以不計分', 'The source stresses early treatment but gives no limit in minutes; ten minutes is this stage\'s setting, so the item is not scored'], why: GAME10 }
      ],
      re: [
        { l: ['給氧後重新評估症狀與神經學', 'Symptoms and neurology reassessed on oxygen'], w: { re: { what: ['vit', 'pe:neuro', 'pe:gen'], after: ['o2_100'] } }, src: 'R40', why: ['氧氣給到症狀消失;要做連續的神經學檢查來看進展', 'Oxygen continues until the patient is symptom-free; serial neurological examinations track progress'] }
      ],
      resp: [{ ok: ['partial'] }],
      dispo: [{ ok: ['ward', 'icu', 'transfer', 'proc'] }],
      crit: [Object.assign(HOME(['當成腸胃炎或頭痛讓病人回到同一個環境', 'Sent back to the same environment as gastroenteritis or a headache'], ['hx:heater', 'hx:house'], ['沒有發燒、有暴露史、多人同時有類似症狀時要想到一氧化碳;100% 氧氣要給到症狀消失,曾經昏迷或懷孕要考慮高壓氧', 'Think of carbon monoxide when there is no fever, a history of exposure and several people with similar complaints; 100% oxygen continues until symptom-free, and hyperbaric oxygen is considered after loss of consciousness or in pregnancy'], 'R40'), { evx: ['毒藥物防治諮詢中心手冊(R64):洗澡時突然頭痛、想吐、全身無力要立即離開並停用熱水器;中毒太嚴重或太久,治療後仍可能留下失憶、失禁、走路不穩、巴金森氏症等後遺症', 'Poison center handbook (R64): sudden headache, nausea or weakness while bathing means leaving at once and stopping the heater; severe or prolonged poisoning can leave memory loss, incontinence, unsteady gait or parkinsonism even after treatment'] })]
    }
  };
})();
