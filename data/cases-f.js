/* On Call: ED — 病例資料 F:毒物前後測的第 3–5 題(A 卷:乙型阻斷劑、甲醇、赤尾鮐咬傷;B 卷:鈣離子通道阻斷劑、水楊酸、雨傘節咬傷)。全部為虛構病例。
   只出現在毒物前後測,不放進練習關。規則上的 ev/evn 是出處查證結果(2026-12-01;報告在 docs/_verify-H.md、_verify-I.md)。 */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  const OC = G.OC;
  const h = (id, s, q, a, x) => Object.assign({ id, s, q, a }, x || {});
  const o = (n, k, ex, tat, nl, dose, dsrc) => ({ n, k, ex, tat, nl, dose, dsrc });
  const HOME = (l, clue, fix, src) => ({ id: 'home', l, w: { dispo: 'home' }, clue, fix, src });

  Object.assign(OC.REFS, {
    R43: ['Chen RJ, Galuska MA, Hamilton RJ. Beta-Blocker Toxicity. StatPearls (NCBI Bookshelf NBK448097), updated 28 July 2023', '2023'],
    R44: ['Font A, Schaffer DH, Hamilton RJ. Calcium Channel Blocker Toxicity. StatPearls (NCBI Bookshelf NBK537147), updated 18 June 2026', '2026'],
    R45: ['Ashurst JV, Schaffer DH, Nappe TM. Methanol Toxicity. StatPearls (NCBI Bookshelf NBK482121), updated 6 February 2025', '2025'],
    R46: ['Runde TJ, Nappe TM. Salicylates Toxicity. StatPearls (NCBI Bookshelf NBK499879), updated 10 July 2023', '2023'],
    R47: ['World Health Organization, Regional Office for South-East Asia. Guidelines for the management of snakebites, 2nd edition. 2016. ISBN 978-92-9022-530-0', '2016'],
    R53: ['Juurlink DN, Gosselin S, Kielstein JT, et al. Extracorporeal treatment for salicylate poisoning: systematic review and recommendations from the EXTRIP workgroup. Ann Emerg Med 2015;66:165–181', '2015'],
    R54: ['Roberts DM, Yates C, Megarbane B, et al. Recommendations for the role of extracorporeal treatments in the management of acute methanol poisoning: a systematic review and consensus statement (EXTRIP). Crit Care Med 2015;43:461–472', '2015'],
    R62: ['吳明玲. 鈣離子阻斷劑(Calcium channel blocker;CCB)過量治療共識(成人版). 衛生福利部全國解毒劑儲備網(臺北榮民總醫院毒藥物防治諮詢中心), 2020 年 7 月 30 日', '2020'],
    R61: ['衛生福利部全國解毒劑儲備網(臺北榮民總醫院毒藥物防治諮詢中心). 臺灣毒蛇咬傷緊急處置要點:簡介與血清使用注意事項、赤尾青竹絲、雨傘節. pcc-vghtpe.tw/stocking', '網頁'],
    R60: ['吳明玲(撰文)、何揚(校訂). 甲醇中毒之治療:治療流程與實驗診斷流程. 臺北榮民總醫院職業醫學及臨床毒物部, 2023 年 3 月', '2023'],
    R59: ['衛生福利部中央健康保險署. 藥品給付規定:Fomeject(Fomepizole)康立解靜脈輸注液 1.5 克/1.5 毫升 使用規範(甲醇中毒、乙二醇中毒)', '現行'],
    R57: ['McMartin K, Jacobsen D, Hovda KE. Antidotes for poisoning by alcohols that form toxic metabolites. Br J Clin Pharmacol 2016;81:505–515 (PMC4767193)', '2016'],
    R58: ['Fomepizole injection: FDA prescribing information (DailyMed), revised 21 November 2025', '2025'],
    R48: ['Mao YC, Liu PY, Chiang LC, et al. Bungarus multicinctus multicinctus Snakebite in Taiwan. Am J Trop Med Hyg 2017;96(6):1497–1504 (PMC5462592)', '2017'],
    R49: ['Chiang LC, Tsai WJ, Liu PY, et al. Envenomation by Trimeresurus stejnegeri stejnegeri: clinical manifestations, treatment and associated factors for wound necrosis. J Venom Anim Toxins Incl Trop Dis 2020;26:e20200043 (PMC7500479)', '2020'],
    R50: ['衛生福利部疾病管制署. 抗蛇毒血清資訊(含〈生物製劑銷售種類〉附件). cdc.gov.tw', '網頁'],
    R51: ['Mao YC, et al. Clinical Characteristics of Snakebite Envenomings in Taiwan. Toxins 2025;17(1):14 (PMC11769513)', '2025']
  });

  Object.assign(OC.ORD, {
    glucagon_iv: o(['靜脈 glucagon', 'IV glucagon'], 'tx', 3, 0, null, ['AHA 2025 表 4:成人 2–10 mg 推注(兒童 0.05–0.15 mg/kg),之後 1–15 mg/h;預期會嘔吐', 'AHA 2025 Table 4: adults 2–10 mg bolus (children 0.05–0.15 mg/kg), then 1–15 mg/h; anticipate vomiting'], 'R33'),
    hie: o(['高劑量胰島素合併葡萄糖(HIE)', 'High-dose insulin with dextrose (HIE)'], 'tx', 6, 0, null, ['AHA 2025 表 4(R33):regular insulin 1 U/kg 推注,之後 1–10 U/kg/h(兒童同);監測低血糖、低血鉀與輸液過量,併給葡萄糖維持正常血糖。鈣離子通道阻斷劑的國內共識(R62):血糖 <250 mg/dL 時同時給 D50W 50 mL,維持由 0.5–2 U/kg/h 起每 15–20 分鐘調整,最高 10 U/kg/h;血鉀 <2.5 mEq/L 要補', 'AHA 2025 Table 4 (R33): regular insulin 1 unit/kg bolus, then 1–10 units/kg/h (same in children); monitor for hypoglycemia, hypokalemia and volume overload, giving dextrose to keep euglycemia. Taiwan CCB consensus (R62): give 50 mL of D50W with the bolus if glucose is under 250 mg/dL, start maintenance at 0.5–2 units/kg/h and adjust every 15–20 minutes up to 10 units/kg/h; replace potassium below 2.5 mEq/L'], 'R33'),
    lipid: o(['靜脈脂肪乳劑', 'IV lipid emulsion'], 'tx', 6, 0),
    osm: o(['血清滲透壓(算滲透壓差)', 'Serum osmolality (for the osmolar gap)'], 'lab', 4, 30, ['288 mOsm/kg,滲透壓差 6', '288 mOsm/kg, osmolar gap 6']),
    sal_lv: o(['血中水楊酸濃度', 'Serum salicylate concentration'], 'lab', 4, 40, ['未檢出', 'Not detected']),
    fomepizole: o(['Fomepizole(康立解 Fomeject;沒有時用乙醇)', 'Fomepizole (Fomeject; ethanol if unavailable)'], 'tx', 6, 0, null, ['15 mg/kg 靜脈負荷劑量,之後每 12 小時 10 mg/kg,4 劑之後改為每 12 小時 15 mg/kg;透析期間每 4 小時(R45)。沒有 fomepizole 時用乙醇:10% 乙醇 8 mL/kg 負荷後 1–2 mL/kg/h,透析時加倍(R45),每 2 小時測血中乙醇濃度維持 100–150 mg/dL(R60)。治療終點:甲醇 <20 mg/dL(有症狀者 <10)(R60)。健保給付條件見 R59', '15 mg/kg IV loading dose, then 10 mg/kg every 12 hours, rising to 15 mg/kg every 12 hours after 4 doses; every 4 hours during dialysis (R45). Without fomepizole use ethanol: 10% ethanol 8 mL/kg loading then 1–2 mL/kg/h, doubled during dialysis (R45), checking the blood ethanol every 2 hours to keep it at 100–150 mg/dL (R60). End point: methanol below 20 mg/dL (below 10 if symptomatic) (R60). NHI reimbursement criteria: R59'], 'R45'),
    folate: o(['葉酸/亞葉酸(folinic acid)', 'Folic / folinic acid'], 'tx', 4, 0),
    kcl: o(['補鉀', 'Potassium replacement'], 'tx', 5, 0),
    d5: o(['含葡萄糖輸液', 'Dextrose-containing IV fluid'], 'tx', 4, 0),
    coag: o(['凝血功能(PT/INR、aPTT、fibrinogen)', 'Coagulation panel (PT/INR, aPTT, fibrinogen)'], 'lab', 4, 40, ['PT/INR、aPTT、fibrinogen 均正常', 'PT/INR, aPTT and fibrinogen all normal']),
    immob: o(['臥床休息、抬高並固定患肢,標記腫脹範圍', 'Bed rest, elevate and immobilize the limb, mark the edge of the swelling'], 'tx', 3, 0),
    av_hem: o(['抗龜殼花及赤尾鮐蛇毒血清(出血性)', 'Antivenom: Taiwan habu / green bamboo viper (hemorrhagic)'], 'tx', 8, 0, null, ['解毒劑儲備網建議劑量:赤尾鮐 1–2 瓶、龜殼花 2–4 瓶;靜脈滴注 30–60 分鐘,注射前在床邊備妥 1:1000 epinephrine。持續惡化時先懷疑蛇種鑑定,確定無誤再增加劑量', 'Antidote network doses: green bamboo viper 1–2 vials, Taiwan habu 2–4 vials; IV infusion over 30–60 minutes with 1:1000 epinephrine ready at the bedside. If the patient keeps deteriorating, first question the species identification, then increase the dose if it is correct'], 'R61'),
    av_neuro: o(['抗雨傘節及飯匙倩蛇毒血清(神經性)', 'Antivenom: many-banded krait / Chinese cobra (neurotoxic)'], 'tx', 8, 0, null, ['解毒劑儲備網:雨傘節 1–4 瓶,出現全身性神經症狀給 3–4 瓶,只有咬傷處局部神經症狀 1 瓶應足夠;眼鏡蛇 6–10 瓶。靜脈滴注 30–60 分鐘,床邊備妥 1:1000 epinephrine', 'Antidote network: many-banded krait 1–4 vials, 3–4 with systemic neurological signs and 1 if only local neurological signs; Chinese cobra 6–10 vials. IV infusion over 30–60 minutes with 1:1000 epinephrine ready at the bedside'], 'R61'),
    incise: o(['切開傷口、吸吮或綁止血帶', 'Incise the wound, apply suction or a tourniquet'], 'tx', 3, 0),
    tetanus: o(['破傷風類毒素', 'Tetanus toxoid'], 'tx', 3, 0),
  });
  Object.assign(OC.DX, {
    bb: ['乙型阻斷劑過量', 'Beta-blocker overdose'],
    ccb: ['鈣離子通道阻斷劑過量', 'Calcium channel blocker overdose'],
    methanol: ['甲醇中毒', 'Methanol poisoning'],
    salicylate: ['水楊酸(aspirin)中毒', 'Salicylate (aspirin) poisoning'],
    snake_h: ['出血性毒蛇咬傷(赤尾鮐/龜殼花)', 'Hemorrhagic snakebite (green bamboo viper / Taiwan habu)'],
    snake_n: ['神經性毒蛇咬傷(雨傘節)', 'Neurotoxic snakebite (many-banded krait)'],
    avb: ['病竇症候群/房室傳導阻滯', 'Sick sinus syndrome / AV block'],
    cellulitis: ['蜂窩性組織炎', 'Cellulitis'],
    nmd: ['重症肌無力或其他神經肌肉疾病', 'Myasthenia gravis or another neuromuscular disorder']
  });

  /* ───────────── A 卷第 3 題:心跳很慢、血壓低,血糖也低 ───────────── */
  OC.cases.tox_bb = {
    fam: 'ams', age: 46, sex: 'M', arrive: '119', cc: ['被太太發現癱在沙發上、反應變慢', 'Found slumped on the sofa by his wife, slow to respond'],
    triage: { lv: 1, why: ['心搏 38/分合併血壓 78/44、意識改變', 'HR 38/min with BP 78/44 and altered consciousness'] },
    emt: ['119 交班:46 歲男性,太太回家發現他癱在沙發上叫得醒但很遲鈍。現場 GCS E3V4M6,心搏 38、血壓 78/44、呼吸 16/分、SpO₂ 96%。現場血糖 54。茶几上有空藥袋。太太隨後到。',
      'EMS handover: 46-year-old man found slumped on the sofa by his wife, rousable but slow. On scene GCS E3V4M6, HR 38, BP 78/44, RR 16/min, SpO₂ 96%. Scene glucose 54. Empty medication bags on the coffee table. His wife is following.'],
    course: [
      { v: { sbp: 78, dbp: 44, hr: 38, rr: 16, spo2: 96, t: 36.1, gcs: 13, pain: 0 } },
      { w: { any: ['fluids'] }, v: { sbp: 84, dbp: 48 } },
      { w: { since: { ids: ['atropine'], m: 2 } }, v: { hr: 42 } },
      { w: { since: { ids: ['glucagon_iv', 'hie', 'pressor'], m: 6 } }, v: { hr: 58, sbp: 98, dbp: 58, gcs: 14 } },
      { w: { t: 25, notDone: ['glucagon_iv', 'hie', 'pressor'] }, v: { hr: 30, sbp: 64, dbp: 36, gcs: 9 } }
    ],
    events: [
      { id: 'wife', w: { t: 10 }, alert: 1, say: ['(太太到院)他有高血壓和手抖在吃藥,最近公司的事壓力很大……藥袋整包都空了。', '(Wife arrives) He takes pills for blood pressure and a tremor, and work has been crushing him lately… the whole bag is empty.'] },
      { id: 'crash', w: { t: 25, notDone: ['glucagon_iv', 'hie', 'pressor'] }, alert: 1, say: ['(護理師)醫師!心跳剩 30,血壓 64/36,人叫不太醒了!', '(Nurse) Doctor! Heart rate is 30, BP 64/36, and he\'s hard to rouse now!'] }
    ],
    hx: [
      h('scene', 'emt', ['藥袋上寫什麼?少了多少?', 'What do the medication bags say, and how much is gone?'], ['Propranolol 40 毫克,上週領了 28 天份共 84 顆,現在是空的。沒有酒瓶。', 'Propranolol 40 mg; 28 days\' supply, 84 tablets, dispensed last week, now empty. No bottles of alcohol.'],
        { k: 1, imp: ['Propranolol 最多約 3.4 g:心搏過緩、低血壓、低血糖都說得通', 'Up to about 3.4 g of propranolol: explains the bradycardia, hypotension and low glucose'] }),
      h('emt_glu', 'emt', ['確認一下,現場血糖是?', 'To confirm: the scene glucose was?'], ['54,還沒給糖。', '54. No glucose given yet.'], { k: 1, imp: ['低血糖要馬上矯正', 'The low glucose needs correcting straight away'] }),
      h('pt', 'pt', ['先生,你吃了什麼?什麼時候?', 'Sir, what did you take, and when?'], ['(緩慢)……藥……全部……中午的時候……', '(Slowly) …the pills… all of them… around noon…'], { k: 1 }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['高血壓、原發性顫抖,服用 propranolol 40 毫克每日三次。無糖尿病、無藥物過敏。', 'Hypertension and essential tremor on propranolol 40 mg three times daily. No diabetes, no drug allergies.']),
      h('wife', 'fam', ['(太太)他最後一次正常是什麼時候?', '(Wife) When was he last his normal self?'], ['早上出門前還好。我下午兩點回家就這樣了。', 'He was fine when I left this morning. I found him like this when I got home at two.'], { w: { t: 10 } })
    ],
    pe: {
      gen: [{ f: ['嗜睡但叫得醒,皮膚濕冷蒼白', 'Drowsy but rousable; cool, clammy, pale skin'], abn: 1 }],
      heart: [{ f: ['心搏過緩約 38/分,規則,心音遠', 'Bradycardia about 38/min, regular, distant heart sounds'], abn: 1, k: 1 }],
      chest: [{ f: ['呼吸音清,無囉音', 'Clear breath sounds, no rales'] }],
      ext: [{ f: ['四肢冰冷,微血管回填約 4 秒', 'Cold extremities; capillary refill about 4 seconds'], abn: 1 }],
      neuro: [{ f: ['GCS E3V4M6,無局部神經學缺損', 'GCS E3V4M6, no focal deficit'], abn: 1 }]
    },
    res: {
      poc_glu: [{ r: ['血糖 52 mg/dL', 'Glucose 52 mg/dL'], abn: 1, k: 1 }, { w: { any: ['dextrose', 'hie', 'd5'] }, r: ['血糖 148 mg/dL', 'Glucose 148 mg/dL'] }],
      ecg: [{ r: ['竇性心搏過緩 38/分,PR 240 ms,QRS 118 ms', 'Sinus bradycardia 38/min, PR 240 ms, QRS 118 ms'], abn: 1, k: 1 }],
      vbg: [{ r: ['pH 7.31、乳酸 3.6', 'pH 7.31, lactate 3.6'], abn: 1 }],
      chem: [{ r: ['鉀 4.6、肌酸酐 1.1,其餘正常', 'Potassium 4.6, creatinine 1.1, otherwise normal'] }],
      trop: [{ r: ['hs-cTnT 9 ng/L(參考上限 14)', 'hs-cTnT 9 ng/L (URL 14)'] }]
    },
    consult: {
      icu: [{ r: ['加護病房:可以收。請持續監測,升壓藥與胰島素輸注我們接手。', 'ICU: We can take him. Keep him monitored; we will take over the vasopressor and insulin infusions.'] }],
      tox: [{ r: ['毒物科:低血壓先上升壓藥;壓不住就加高劑量胰島素合併葡萄糖,追蹤血糖和鉀。Glucagon 可以當輔助,但不是首選。Propranolol 可能造成抽搐,抽搐給 benzodiazepine;藥物治療都無效時考慮 ECMO。', 'Toxicology: start a vasopressor for the hypotension; if that does not hold it, add high-dose insulin with dextrose and follow glucose and potassium. Glucagon can be an adjunct but is not the first choice. Propranolol can cause seizures, which need a benzodiazepine; consider ECMO if drug treatment fails.'] }],
      cv: [{ r: ['心臟內科:這是藥物造成的,先用解毒治療;真的撐不住再談暫時性節律器。', 'Cardiology: This is drug-induced; treat the poisoning first. We can talk about temporary pacing if he does not hold.'] }]
    },
    dxOpts: ['bb', 'ccb', 'avb', 'stemi', 'hyperk', 'hypo', 'sepsis', 's_tox', 's_ams'],
    esc: [
      { id: 'hemo', ok: 1, t: ['心搏 <40 或收縮壓 <90 → 立即通知醫師', 'HR <40 or SBP <90 → notify physician at once'] },
      { id: 'glu', ok: 1, t: ['血糖 <70、抽搐或 QRS 變寬 → 處置並通知醫師', 'Glucose <70, seizure or widening QRS → treat and notify physician'] },
      { id: 'awake', ok: 0, t: ['血糖矯正、人清醒後即可轉一般病房', 'Once the glucose is corrected and he is awake he can go to a general ward'] }
    ],
    nextOk: ['ecg'],
    sbar: ['46 歲男性,約 2 小時前吞服 propranolol 最多 3.4 g。到院心搏 38、血壓 78/44、血糖 52,心電圖 PR 延長、QRS 118 ms。已補糖、輸液,上升壓藥並加高劑量胰島素後心搏與血壓回升;需加護病房連續監測。',
      '46-year-old man who took up to 3.4 g of propranolol about 2 hours ago. On arrival HR 38, BP 78/44, glucose 52; ECG with a long PR and QRS 118 ms. Glucose corrected, fluids given; heart rate and pressure improved after a vasopressor plus high-dose insulin. Needs ICU with continuous monitoring.'],
    rules: {
      dx: { core: ['bb'], syn: ['s_tox'], must: ['bb'], confirm: { or: [{ done: 'hx:scene' }, { done: 'ecg' }] }, verify: { any: ['ord:ecg', 'ord:glucagon_iv', 'ord:hie'] } },
      tx: [
        { l: ['做心電圖', 'ECG obtained'], w: { done: 'ecg' }, src: 'R43', why: ['要頻繁做 12 導程心電圖並連續監測生命徵象', 'Twelve-lead ECGs at frequent intervals and continuous monitoring of vital signs are needed'] },
        { l: ['矯正低血糖', 'Hypoglycemia corrected'], w: { any: ['dextrose', 'hie', 'd5'] }, src: 'R43', ev: 'part', evn: ['原文寫乙型阻斷劑過量可能出現低血糖;沒有另外寫怎麼矯正', 'The source says hypoglycemia may occur in beta-blocker overdose; it does not separately describe correcting it'], why: ['乙型阻斷劑過量可能合併低血糖', 'Beta-blocker overdose can be accompanied by hypoglycemia'] },
        { l: ['低血壓:給靜脈輸液', 'Hypotension: IV fluid given'], w: { done: 'fluids' }, src: 'R43', ev: 'part', evn: ['原文只間接提到:對輸液、atropine、glucagon 反應不佳的病人改用高劑量胰島素;沒有寫輸液量', 'The source mentions this only indirectly: patients refractory to fluids, atropine and glucagon go on to high-dose insulin; no volume is given'], why: ['輸液是第一步', 'Fluids are the first step'] },
        { l: ['低血壓:給升壓藥', 'Hypotension: vasopressor given'], w: { done: 'pressor' }, src: 'R33', why: ['AHA 2025(Class 1):危及生命的乙型阻斷劑中毒,低血壓要給升壓藥', 'AHA 2025 (Class 1): vasopressors should be given for hypotension in life-threatening beta-blocker poisoning'] },
        { l: ['升壓藥之外:加高劑量胰島素', 'Beyond the vasopressor: high-dose insulin added'], w: { done: 'hie' }, src: 'R33', evx: ['Glucagon 推注加輸注治療有症狀的心搏過緩或低血壓是合理的(Class 2a),但不是首選;本關只把高劑量胰島素算達成', 'A glucagon bolus and infusion is reasonable for symptomatic bradycardia or hypotension (Class 2a) but is not the first choice; this stage counts only high-dose insulin'], why: ['AHA 2025(Class 1):升壓藥壓不住的低血壓要給高劑量胰島素', 'AHA 2025 (Class 1): high-dose insulin should be given for hypotension refractory to vasopressors'] },
      ],
      re: [
        { l: ['解毒治療後重新評估生命徵象', 'Vital signs reassessed after antidotal therapy'], w: { re: { what: ['vit'], after: ['glucagon_iv', 'hie', 'pressor'] } }, src: 'R43', ev: 'part', evn: ['原文要求連續監測;「給藥後回頭重新評估」是由此延伸', 'The source calls for continuous monitoring; going back to reassess after the antidote is an extension of that'], why: ['決定要不要加上下一線治療', 'Decides whether the next line of therapy is needed'] },
        { l: ['連續監測', 'Continuous monitoring in place'], w: { done: 'monitor' }, src: 'R43', why: ['原文要求連續監測生命徵象', 'The source calls for continuous monitoring of vital signs'] }
      ],
      resp: [{ ok: ['partial'] }],
      dispo: [{ ok: ['icu'] }],
      crit: [HOME(['清醒後返家', 'Discharged once awake'], ['hx:scene', 'pe:heart'], ['有症狀的乙型阻斷劑中毒要住院連續監測;這位病人心搏 38、血壓 78/44,需要升壓藥,血壓仍拉不起來時要加高劑量胰島素,要住加護病房。清醒不代表可以返家', 'Symptomatic beta-blocker poisoning needs admission with continuous monitoring; this patient, with a heart rate of 38 and a blood pressure of 78/44, needs a vasopressor, with high-dose insulin added if the hypotension persists, and belongs in intensive care. Being awake does not make discharge safe'], 'R43')]
    }
  };

  /* ───────────── B 卷第 3 題:血壓低、心跳慢,血糖卻很高 ───────────── */
  OC.cases.tox_ccb = {
    fam: 'ams', age: 71, sex: 'F', arrive: '119', cc: ['女兒發現頭暈站不起來、冒冷汗', 'Found by her daughter dizzy, unable to stand and sweating'],
    triage: { lv: 1, why: ['血壓 72/40 合併心搏 44/分', 'BP 72/40 with HR 44/min'] },
    emt: ['119 交班:71 歲女性,女兒發現她坐在床邊頭暈站不起來。現場意識清楚,血壓 72/40、心搏 44、呼吸 20/分、SpO₂ 94%。現場血糖 286,沒有糖尿病史。床頭有一週藥盒。女兒同車。',
      'EMS handover: 71-year-old woman found by her daughter sitting on the bed, dizzy and unable to stand. Alert on scene; BP 72/40, HR 44, RR 20/min, SpO₂ 94%. Scene glucose 286, with no history of diabetes. A weekly pill organizer at the bedside. Her daughter came with her.'],
    course: [
      { v: { sbp: 72, dbp: 40, hr: 44, rr: 20, spo2: 94, t: 36.3, gcs: 15, pain: 0 } },
      { w: { any: ['fluids'] }, v: { sbp: 78, dbp: 42 } },
      { w: { since: { ids: ['ca_gluc'], m: 4 } }, v: { sbp: 88, dbp: 50, hr: 50 } },
      { w: { since: { ids: ['hie', 'pressor'], m: 8 } }, v: { sbp: 102, dbp: 58, hr: 60 } },
      { w: { t: 25, notDone: ['ca_gluc', 'hie', 'pressor'] }, v: { sbp: 60, dbp: 32, hr: 36, gcs: 12, spo2: 90 } }
    ],
    events: [
      { id: 'crash', w: { t: 25, notDone: ['ca_gluc', 'hie', 'pressor'] }, alert: 1, say: ['(護理師)醫師!血壓 60/32,心跳 36,人開始恍惚了!', '(Nurse) Doctor! BP 60/32, heart rate 36, and she\'s getting vague!'] },
      { id: 'better', w: { since: { ids: ['ca_gluc'], m: 4 }, notDone: ['hie', 'pressor'] }, alert: 1, say: ['(護理師)打完鈣血壓有上來一點,88/50,但還是偏低。', '(Nurse) The pressure came up a little after the calcium, 88/50, but it\'s still low.'] }
    ],
    hx: [
      h('box', 'fam', ['(女兒)藥盒裡是什麼藥?有沒有多吃?', '(Daughter) What is in the pill organizer? Could she have taken extra?'], ['是血壓藥 verapamil 緩釋錠 240 毫克。她最近記性差,我數了一下,這三天的格子全空了,應該是早上一次吃了好幾顆。', 'Her blood pressure tablets, verapamil sustained-release 240 mg. Her memory has been poor lately; I counted, and the next three days\' compartments are empty. She must have taken several at once this morning.'],
        { k: 1, imp: ['緩釋型 verapamil 多顆:鈣離子通道阻斷劑過量,毒性會拖很久', 'Several sustained-release verapamil tablets: calcium channel blocker overdose, and toxicity will be prolonged'] }),
      h('emt_glu', 'emt', ['確認一下,現場血糖是?', 'To confirm: the scene glucose was?'], ['286。家屬說沒有糖尿病。', '286. The family says she is not diabetic.'], { k: 1, imp: ['沒有糖尿病卻高血糖:比較像鈣離子通道阻斷劑,不像乙型阻斷劑', 'High glucose without diabetes: points to a calcium channel blocker rather than a beta-blocker'] }),
      h('pt', 'pt', ['阿姨,今天早上的藥怎麼吃的?', 'Ma\'am, how did you take your tablets this morning?'], ['我忘了有沒有吃……就又吃了,好像吃了兩三次。', 'I couldn\'t remember if I had taken them… so I took them again. Two or three times, I think.'], { k: 1 }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['高血壓、陣發性心房顫動,服用 verapamil 緩釋錠 240 毫克每日一次。無糖尿病、無藥物過敏。', 'Hypertension and paroxysmal atrial fibrillation on verapamil sustained-release 240 mg daily. No diabetes, no drug allergies.']),
      h('sx', 'pt', ['有胸痛、喘或拉肚子嗎?', 'Any chest pain, breathlessness or diarrhea?'], ['沒有胸痛,就是頭很暈、沒力氣。', 'No chest pain. Just very dizzy and weak.'])
    ],
    pe: {
      gen: [{ f: ['意識清楚但虛弱,皮膚溫暖潮紅', 'Alert but weak; warm, flushed skin'], abn: 1, k: 1 }],
      heart: [{ f: ['心搏過緩約 44/分,規則', 'Bradycardia about 44/min, regular'], abn: 1, k: 1 }],
      chest: [{ f: ['雙側肺底少許囉音', 'A few crackles at both lung bases'], abn: 1 }],
      ext: [{ f: ['四肢溫暖,脈搏弱', 'Warm extremities, weak pulses'], abn: 1 }],
      neuro: [{ f: ['GCS 15,無局部神經學缺損', 'GCS 15, no focal deficit'] }]
    },
    res: {
      poc_glu: [{ r: ['血糖 292 mg/dL', 'Glucose 292 mg/dL'], abn: 1, k: 1 }],
      ecg: [{ r: ['交界性心律 44/分,看不到 P 波,QRS 96 ms', 'Junctional rhythm 44/min, no visible P waves, QRS 96 ms'], abn: 1, k: 1 }],
      vbg: [{ r: ['pH 7.29、乳酸 4.2', 'pH 7.29, lactate 4.2'], abn: 1 }],
      chem: [{ r: ['鉀 4.1、鈣 8.9、肌酸酐 1.3', 'Potassium 4.1, calcium 8.9, creatinine 1.3'] }],
      cxr: [{ r: ['輕度肺充血', 'Mild pulmonary congestion'], abn: 1 }],
      trop: [{ r: ['hs-cTnT 12 ng/L(參考上限 14)', 'hs-cTnT 12 ng/L (URL 14)'] }]
    },
    consult: {
      icu: [{ r: ['加護病房:可以收。緩釋劑型會拖很久,我們準備好升壓藥和胰島素輸注。', 'ICU: We can take her. A sustained-release preparation will run long; we will have vasopressor and insulin infusions ready.'] }],
      tox: [{ r: ['毒物科:心跳 44、收縮壓 72。輸液 10–20 mL/kg(最多 2 L,小心肺水腫),上升壓藥(血管擴張型休克優先 norepinephrine)和高劑量胰島素合併葡萄糖——這兩項是主力,胰島素不用等升壓藥失敗;靜脈鈣也給(calcium chloride 優先,或 gluconate)。Atropine 在嚴重中毒常無效。能做心臟超音波就看收縮力;都無效時考慮 methylene blue、脂肪乳劑或 ECMO。', 'Toxicology: heart rate 44, systolic 72. Fluids 10–20 mL/kg (up to 2 L, watch for pulmonary oedema), a vasopressor (norepinephrine first for vasodilatory shock) and high-dose insulin with dextrose — these two are the mainstay, and the insulin need not wait for the vasopressor to fail; give IV calcium too (calcium chloride preferred, or gluconate). Atropine is often ineffective in severe poisoning. Use an echo to assess contractility if you can; if everything fails consider methylene blue, lipid emulsion or ECMO.'] }],
      cv: [{ r: ['心臟內科:藥物造成的,先解毒治療。', 'Cardiology: Drug-induced; treat the poisoning first.'] }]
    },
    dxOpts: ['ccb', 'bb', 'avb', 'stemi', 'hyperk', 'sepsis', 'dka', 's_tox', 's_ams'],
    esc: [
      { id: 'hemo', ok: 1, t: ['收縮壓 <90 或心搏 <40 → 立即通知醫師', 'SBP <90 or HR <40 → notify physician at once'] },
      { id: 'resp', ok: 1, t: ['喘、SpO₂ <92% 或意識變差 → 通知醫師', 'Breathlessness, SpO₂ <92% or declining consciousness → notify physician'] },
      { id: 'six', ok: 0, t: ['血壓回到 100 以上,觀察 6 小時即可返家', 'Once the pressure is back above 100 she can go home after 6 hours of observation'] }
    ],
    nextOk: ['ecg'],
    sbar: ['71 歲女性,今早誤服多顆 verapamil 緩釋錠 240 毫克。到院血壓 72/40、心搏 44(交界性心律)、血糖 292、乳酸 4.2。輸液與靜脈鈣後血壓略升,已上 norepinephrine 與高劑量胰島素;緩釋劑型,需加護病房長時間監測。',
      '71-year-old woman who took several verapamil sustained-release 240 mg tablets by mistake this morning. On arrival BP 72/40, HR 44 (junctional), glucose 292, lactate 4.2. Pressure rose a little after fluids and IV calcium; norepinephrine and high-dose insulin started. Sustained-release preparation: needs ICU and prolonged monitoring.'],
    rules: {
      dx: { core: ['ccb'], syn: ['s_tox'], must: ['ccb'], confirm: { or: [{ done: 'hx:box' }, { done: 'hx:pt' }] }, verify: { any: ['ord:ecg', 'ord:ca_gluc', 'ord:hie'] } },
      tx: [
        { l: ['做心電圖', 'ECG obtained'], w: { done: 'ecg' }, src: 'R62', why: ['國內共識:有症狀者做心電圖監測,設備充足時以心臟超音波評估心肌收縮力', 'Taiwan consensus: symptomatic patients get ECG monitoring, with an echo to assess contractility where available'] },
        { l: ['低血壓:給靜脈輸液', 'Hypotension: IV fluid given'], w: { done: 'fluids' }, src: 'R62', why: ['國內共識第一線:靜脈輸液 10–20 mL/kg(最多 2 L)± 升壓劑,避免輸入過多造成肺水腫或心衰竭惡化', 'Taiwan consensus, first line: IV fluid 10–20 mL/kg (up to 2 L) with or without a vasopressor, avoiding excess fluid that would cause pulmonary oedema or worsen heart failure'] },
        { l: ['給靜脈鈣劑', 'IV calcium given'], w: { done: 'ca_gluc' }, src: 'R62', evx: ['AHA 2025(R33)把靜脈鈣列為 Class 2a(合理),主力是高劑量胰島素與升壓藥(Class 1);表 4 劑量:calcium chloride 2000 mg(20 mL)或 calcium gluconate 6000 mg(60 mL)', 'AHA 2025 (R33) rates IV calcium as Class 2a (reasonable), with high-dose insulin and vasopressors (Class 1) as the mainstay; Table 4 doses: calcium chloride 2000 mg (20 mL) or calcium gluconate 6000 mg (60 mL)'], why: ['國內共識第一線:10% calcium chloride 10–20 mL 於 5–10 分鐘,或 10% calcium gluconate 30–60 mL 於 10 分鐘;每 10 分鐘可重複,約 3–5 次;必要時連續滴注,維持游離鈣高於正常(低於兩倍)', 'Taiwan consensus, first line: 10% calcium chloride 10–20 mL over 5–10 minutes, or 10% calcium gluconate 30–60 mL over 10 minutes; repeat every 10 minutes about 3–5 times; infuse if needed, keeping ionized calcium above normal (below twice normal)'] },
        { l: ['低血壓:給高劑量胰島素', 'Hypotension: high-dose insulin given'], w: { done: 'hie' }, src: 'R62', evx: ['AHA 2025(R33,Class 1,B-NR)同樣建議低血壓給高劑量胰島素', 'AHA 2025 (R33, Class 1, B-NR) likewise recommends high-dose insulin for hypotension'], why: ['國內共識第一線:高劑量胰島素增加收縮力與血壓;1 U/kg 推注後 0.5–2 U/kg/h,監測血糖與血鉀', 'Taiwan consensus, first line: high-dose insulin raises contractility and blood pressure; 1 unit/kg bolus then 0.5–2 units/kg/h, monitoring glucose and potassium'] },
        { l: ['低血壓:給升壓藥', 'Hypotension: vasopressor given'], w: { done: 'pressor' }, src: 'R62', evx: ['AHA 2025(R33,Class 1)同樣建議低血壓給升壓藥', 'AHA 2025 (R33, Class 1) likewise recommends vasopressors for hypotension'], why: ['國內共識第一線:血管擴張型休克(超音波收縮力正常)優先 norepinephrine,初始 8–12 mcg/min,收縮壓維持 80–100 mmHg;心因性休克(收縮力低下)用 dobutamine 或 epinephrine', 'Taiwan consensus, first line: for vasodilatory shock (normal contractility on echo) norepinephrine first, starting at 8–12 mcg/min to hold a systolic of 80–100 mmHg; for cardiogenic shock (poor contractility) dobutamine or epinephrine'] },
      ],
      re: [
        { l: ['處置後重新評估生命徵象', 'Vital signs reassessed after treatment'], w: { re: { what: ['vit'], after: ['ca_gluc', 'hie', 'pressor'] } }, src: 'R44', ev: 'part', evn: ['原文要求連續監測;「處置後回頭重新評估」是由此延伸', 'The source calls for continuous monitoring; going back to reassess after treatment is an extension of that'], why: ['決定要不要加上下一線治療', 'Decides whether the next line of therapy is needed'] },
        { l: ['連續監測(心電圖)', 'Continuous monitoring (ECG)'], w: { done: 'monitor' }, src: 'R62', why: ['國內共識:有症狀者心電圖監測;緩釋劑型的毒性可能延後', 'Taiwan consensus: ECG monitoring for symptomatic patients; toxicity from a sustained-release preparation may be delayed'] },
      ],
      resp: [{ ok: ['partial'] }],
      dispo: [{ ok: ['icu'] }],
      crit: [HOME(['血壓回升後返家', 'Discharged once the pressure recovered'], ['hx:box', 'pe:heart'], ['有症狀(心跳 <60 或收縮壓 <90)要開始第一線治療;即使沒症狀,長效型也要觀察 24–36 小時、短效型 6–12 小時', 'Symptoms (heart rate below 60 or systolic below 90) call for first-line treatment; even without symptoms, a long-acting preparation needs 24–36 hours of observation and a short-acting one 6–12 hours'], 'R62')]
    }
  };

  /* ───────────── A 卷第 4 題:喝了來路不明的酒,隔天看不清楚 ───────────── */
  OC.cases.tox_meoh = {
    fam: 'ams', age: 52, sex: 'M', arrive: 'walk', cc: ['朋友陪同:昨晚喝酒,今天看東西霧霧的、喘、想吐', 'Brought by a friend: drank last night; today blurred vision, breathless, nauseated'],
    triage: { lv: 2, why: ['呼吸 30/分深快,視力模糊', 'Deep rapid breathing at 30/min with blurred vision'] },
    course: [
      { v: { sbp: 136, dbp: 82, hr: 108, rr: 30, spo2: 99, t: 36.5, gcs: 14, pain: 3 } },
      { w: { since: { ids: ['bicarb'], m: 10 } }, v: { rr: 26, hr: 102 } },
      { w: { t: 60, notDone: ['fomepizole', 'consult:nephro'] }, v: { rr: 34, gcs: 11, hr: 116 } }
    ],
    events: [
      { id: 'friend', w: { t: 8 }, alert: 1, say: ['(朋友)昨天那瓶是工地同事分裝的,很便宜。另外一個一起喝的今天早上也說眼睛怪怪的。', '(Friend) That bottle last night was decanted by a mate from the site, dirt cheap. Another bloke who drank it says his eyes are funny this morning too.'] },
      { id: 'worse', w: { t: 60, notDone: ['fomepizole', 'consult:nephro'] }, alert: 1, say: ['(護理師)醫師,他喘得更厲害,開始答非所問,說眼前一片白。', '(Nurse) Doctor, his breathing is worse, he\'s not making sense, and he says everything has gone white.'] }
    ],
    hx: [
      h('drink', 'pt', ['昨晚喝的是什麼酒?喝多少?幾點?', 'What did you drink last night, how much, and when?'], ['同事給的透明的酒,用寶特瓶裝,沒有標籤。喝了大概半瓶,晚上九點左右。', 'A clear spirit a workmate gave me, in a plastic bottle with no label. About half the bottle, around nine in the evening.'],
        { k: 1, imp: ['來路不明的酒+隔了約 15 小時才不舒服:要想到甲醇(前 12–24 小時可以幾乎沒事)', 'Unlabelled alcohol and symptoms after about 15 hours: think of methanol (the first 12–24 hours can be almost symptom-free)'] }),
      h('eye', 'pt', ['眼睛是怎麼樣的不清楚?', 'What is wrong with your vision?'], ['像隔著一層霧,又像在下雪,兩眼都是。早上起來才這樣。', 'Like looking through fog, or falling snow. Both eyes. It started when I woke up.'],
        { k: 1, imp: ['雙眼霧視、雪花樣:甲醇代謝物傷到視神經', 'Bilateral misty, snow-like vision: the methanol metabolite is injuring the optic nerve'] }),
      h('sx', 'pt', ['還有哪裡不舒服?', 'What else is bothering you?'], ['很喘、肚子悶痛、一直想吐。頭也痛。', 'Short of breath, a dull ache in my belly, and I keep feeling sick. Headache too.']),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['無糖尿病、無腎臟病、無長期用藥、無藥物過敏。', 'No diabetes, no kidney disease, no regular medication, no drug allergies.']),
      h('others', 'fam', ['(朋友)一起喝的還有誰?', '(Friend) Who else drank it?'], ['我沒喝。還有兩個工地同事有喝,一個說眼睛怪怪的,另一個還在睡。', 'Not me. Two others from the site did: one says his eyes are odd and the other is still asleep.'],
        { k: 1, w: { t: 8 }, imp: ['其他喝過的人也要找來評估', 'The others who drank it need to be found and assessed'] })
    ],
    pe: {
      gen: [{ f: ['呼吸又深又快(Kussmaul 型),沒有酒味', 'Deep, rapid (Kussmaul) breathing; no smell of alcohol'], abn: 1, k: 1 }],
      heent: [{ f: ['雙側瞳孔 5 mm、對光反應遲鈍;視力只能數手指', 'Pupils 5 mm with sluggish light reflexes; vision reduced to counting fingers'], abn: 1, k: 1 }],
      abd: [{ f: ['上腹輕壓痛,無反彈痛', 'Mild epigastric tenderness, no rebound'], abn: 1 }],
      neuro: [{ f: ['GCS E4V4M6,略顯混亂;四肢肌力對稱', 'GCS E4V4M6, mildly confused; symmetric strength'], abn: 1 }]
    },
    res: {
      poc_glu: [{ r: ['血糖 118 mg/dL', 'Glucose 118 mg/dL'] }],
      vbg: [{ r: ['pH 7.08、pCO₂ 18 mmHg、HCO₃ 6、乳酸 2.4', 'pH 7.08, pCO₂ 18 mmHg, HCO₃ 6, lactate 2.4'], abn: 1, k: 1, imp: ['嚴重代謝性酸中毒,乳酸解釋不了', 'Severe metabolic acidosis that the lactate does not explain'] },
        { w: { since: { ids: ['bicarb'], m: 10 } }, r: ['pH 7.21、HCO₃ 11', 'pH 7.21, HCO₃ 11'], abn: 1 }],
      chem: [{ r: ['鈉 140、氯 100、HCO₃ 6(陰離子間隙 34);肌酸酐 1.2;酮體陰性', 'Sodium 140, chloride 100, HCO₃ 6 (anion gap 34); creatinine 1.2; ketones negative'], abn: 1, k: 1 }],
      osm: [{ r: ['328 mOsm/kg,計算值 290,滲透壓差 38', '328 mOsm/kg against a calculated 290: osmolar gap 38'], abn: 1, k: 1 }],
      tox: [{ r: ['乙醇未檢出;尿液藥物篩檢陰性(本院無法即時測甲醇濃度)', 'Ethanol undetectable; urine drug screen negative (methanol levels are not available in real time here)'] }],
      ct_head: [{ r: ['無急性顱內出血或佔位病灶', 'No acute intracranial hemorrhage or mass'] }]
    },
    consult: {
      nephro: [{ r: ['腎臟科:視力受損加上 pH 7.08,要緊急血液透析。我們準備機器,請先給 fomepizole。', 'Nephrology: with visual impairment and a pH of 7.08 he needs emergency hemodialysis. We will set up; give fomepizole first.'] }],
      tox: [{ r: ['毒物科:不要等濃度,現在給 fomepizole(沒有就用乙醇),pH 低於 7.3 給碳酸氫鈉維持在 7.3 以上,加葉酸,馬上聯絡透析。一起喝的人也要找來。', 'Toxicology: do not wait for a level. Give fomepizole now (ethanol if you have none), give bicarbonate to keep the pH above 7.3, add folate, and call for dialysis straight away. Find the people who drank with him.'] }],
      icu: [{ r: ['加護病房:可以收,透析在我們這邊做。', 'ICU: We can take him and run the dialysis here.'] }]
    },
    dxOpts: ['methanol', 'alcohol', 'dka', 'sepsis', 'pancreatitis', 'stroke', 'uremia', 's_tox', 's_ams'],
    esc: [
      { id: 'vis', ok: 1, t: ['視力更差、意識變差或抽搐 → 立即通知醫師', 'Worsening vision, declining consciousness or seizure → notify physician at once'] },
      { id: 'others', ok: 1, t: ['一起喝的人請儘快就醫', 'The others who drank it should come in as soon as possible'] },
      { id: 'sober', ok: 0, t: ['酒醒、不喘之後即可返家', 'He can go home once he has sobered up and the breathing settles'] }
    ],
    nextOk: ['vbg'],
    sbar: ['52 歲男性,約 15 小時前喝了來路不明的酒,今天雙眼霧視、深快呼吸。pH 7.08、陰離子間隙 34、滲透壓差 38、乙醇未檢出,乳酸與酮體不能解釋。已給 fomepizole、碳酸氫鈉與葉酸,腎臟科安排緊急透析;一起喝的兩人待追蹤。',
      '52-year-old man who drank unlabelled alcohol about 15 hours ago and now has bilateral misty vision and deep rapid breathing. pH 7.08, anion gap 34, osmolar gap 38, ethanol undetectable, not explained by lactate or ketones. Fomepizole, bicarbonate and folate given; nephrology arranging emergency dialysis. Two others who drank it need tracing.'],
    rules: {
      dx: { core: ['methanol'], syn: ['s_tox'], must: ['methanol'], confirm: { or: [{ done: 'hx:drink' }, { done: 'hx:eye' }, { done: 'vbg' }] }, verify: { any: ['ord:vbg', 'ord:osm', 'ord:chem'] } },
      tx: [
        { l: ['確認代謝性酸中毒(血液氣體)', 'Metabolic acidosis confirmed (blood gas)'], w: { any: ['ord:vbg'] }, src: 'R45', why: ['甲酸造成高陰離子間隙代謝性酸中毒', 'Formic acid causes a high anion gap metabolic acidosis'] },
        { l: ['算陰離子間隙或滲透壓差', 'Anion gap or osmolar gap worked out'], w: { any: ['ord:chem', 'ord:osm'] }, src: 'R60', evx: ['開始治療的條件與健保 Fomepizole 使用規範(R59)相同;2016 年國外更新標準(R57)把門檻提高到 >25', 'The criteria for starting treatment are the same as the NHI fomepizole criteria (R59); a 2016 international update (R57) raised the threshold to above 25'], why: ['開始治療(任一):血清甲醇 >20 mg/dL;食入可能中毒劑量且滲透壓差 >10 mOsm/L;強烈懷疑且 pH <7.3、bicarbonate <20、滲透壓差 >10 至少兩項。判讀:滲透壓差 >50 幾乎可確定是醇類中毒,>25 約 88% 可能;<10 也不能排除(可能是中毒晚期)', 'Start treatment with any of: serum methanol above 20 mg/dL; a possibly toxic ingestion with an osmolal gap above 10 mOsm/L; strong suspicion with at least two of pH below 7.3, bicarbonate below 20 and osmolal gap above 10. Interpretation: a gap above 50 is almost certainly a toxic alcohol and above 25 about 88% likely; below 10 does not exclude it (it may be late poisoning)'] },
        { l: ['給 fomepizole(或乙醇)', 'Fomepizole (or ethanol) given'], w: { done: 'fomepizole' }, src: 'R59', evx: ['臺北榮總的治療流程(R60)、FDA 仿單(R58)與 StatPearls(R45)同樣寫符合條件就開始,不必等濃度', 'The Taipei Veterans General Hospital protocol (R60), the FDA label (R58) and StatPearls (R45) likewise start treatment once the criteria are met, without waiting for a level'], why: ['本例符合健保規範的三項:有喝來路不明的酒、滲透壓差 38(>10),而且 pH 7.08、HCO₃ 6 也符合「至少兩項」;不必等甲醇濃度。沒有 fomepizole 時用乙醇', 'This patient meets three of the NHI criteria: he drank unlabelled spirits, his osmolal gap is 38 (above 10), and his pH of 7.08 and HCO₃ of 6 also satisfy the "at least two" criterion; there is no need to wait for a methanol level. Ethanol is used when fomepizole is unavailable'] },
        { l: ['聯絡腎臟科安排血液透析', 'Nephrology contacted for hemodialysis'], w: { done: 'consult:nephro' }, src: 'R54', evx: ['臺北榮總流程(R60,2023)列的透析條件較寬:甲醇 >50 mg/dL、腎衰竭、視覺障礙、生命徵象惡化、電解質不平衡藥物無效、pH <7.25–7.3', 'The Taipei Veterans General Hospital protocol (R60, 2023) uses broader criteria: methanol above 50 mg/dL, renal failure, visual impairment, deteriorating vital signs, refractory electrolyte imbalance, pH below 7.25–7.3'], why: ['EXTRIP(1D):昏迷、抽搐、新的視力缺損、pH ≤7.15、經支持治療與解毒劑仍持續的代謝性酸中毒、陰離子間隙 >24、腎功能不全,或甲醇濃度 >70(用 fomepizole)/>60(用乙醇)/>50 mg/dL(未用 ADH 抑制劑)任一項就建議透析。本例視力缺損、pH 7.08、陰離子間隙 34', 'EXTRIP (1D): dialysis is recommended with any of coma, seizures, new visual deficits, pH 7.15 or below, metabolic acidosis persisting despite supportive care and antidotes, an anion gap above 24, impaired kidney function, or methanol above 70 (on fomepizole) / 60 (on ethanol) / 50 mg/dL (no ADH blocker). This patient has visual deficits, pH 7.08 and an anion gap of 34'] },
        { l: ['pH <7.3:給碳酸氫鈉', 'pH below 7.3: sodium bicarbonate given'], w: { done: 'bicarb' }, src: 'R60', evx: ['StatPearls(R45)沒有提碳酸氫鈉', 'StatPearls (R45) does not mention bicarbonate'], why: ['pH <7.3 時給碳酸氫鈉,維持 pH >7.3', 'With a pH below 7.3, give bicarbonate to keep the pH above 7.3'] },
        { l: ['給葉酸或 leucovorin', 'Folic acid or leucovorin given'], w: { done: 'folate' }, src: 'R60', evx: ['EXTRIP(R54)也寫透析期間 ADH 抑制劑與葉酸都要繼續給', 'EXTRIP (R54) also says ADH inhibitors and folic acid are continued during dialysis'], why: ['開始治療時就給 folic acid 或 leucovorin,直到症狀消失', 'Give folic acid or leucovorin from the start of treatment until symptoms resolve'] },
      ],
      re: [
        { l: ['治療後重新評估(生命徵象、視力或血液氣體)', 'Reassessed after treatment (vital signs, vision or blood gas)'], w: { re: { what: ['vit', 'pe:heent', 'vbg'], after: ['fomepizole', 'bicarb'] } }, src: 'R45', ev: 'part', evn: ['原文沒有逐字寫治療後的再評估;這一條是把「以酸鹼與症狀決定是否透析」具體化的遊戲設定', 'The source does not spell out reassessment after treatment; this item is this stage\'s way of making "acid–base status and symptoms decide on dialysis" concrete'], why: ['酸中毒與視力的變化決定透析的急迫性', 'Changes in the acidosis and vision set the urgency of dialysis'] }
      ],
      resp: [{ ok: ['partial', 'worse'] }],
      dispo: [{ ok: ['icu', 'proc', 'transfer'] }],
      crit: [HOME(['當成宿醉或腸胃炎返家', 'Sent home as a hangover or gastroenteritis'], ['hx:drink', 'hx:eye'], ['來路不明的酒加上視力症狀與代謝性酸中毒,要當甲醇中毒處理', 'Unlabelled alcohol with visual symptoms and metabolic acidosis must be treated as methanol poisoning'], 'R45')]
    }
  };

  /* ───────────── B 卷第 4 題:耳鳴、喘、發燒的年輕人 ───────────── */
  OC.cases.tox_sal = {
    fam: 'ams', age: 24, sex: 'F', arrive: 'walk', cc: ['男友陪同:耳鳴、喘、嘔吐,越來越躁動', 'Brought by her boyfriend: ringing ears, breathless, vomiting and increasingly agitated'],
    triage: { lv: 2, why: ['呼吸 32/分、體溫 38.4℃、躁動', 'RR 32/min, temperature 38.4 °C, agitation'] },
    course: [
      { v: { sbp: 118, dbp: 70, hr: 122, rr: 32, spo2: 99, t: 38.4, gcs: 14, pain: 2 } },
      { w: { since: { ids: ['bicarb'], m: 15 } }, v: { hr: 112 } },
      { w: { since: { ids: ['intubate'], m: 3 } }, v: { hr: 140, sbp: 84, dbp: 46, gcs: 3, rr: 14 } },
      { w: { t: 60, notDone: ['bicarb', 'consult:nephro'] }, v: { gcs: 11, t: 39.1, hr: 134 } }
    ],
    events: [
      { id: 'bf', w: { t: 8 }, alert: 1, say: ['(男友)她昨晚跟我吵架,今天早上我在浴室看到一整瓶空的阿斯匹靈……一百顆裝的。', '(Boyfriend) We had a row last night. This morning I found an empty aspirin bottle in the bathroom… a hundred-tablet one.'] },
      { id: 'tube', w: { since: { ids: ['intubate'], m: 3 } }, alert: 1, say: ['(護理師)醫師!插管後血壓掉到 84/46,監視器心律不整!', '(Nurse) Doctor! After the intubation her pressure fell to 84/46 and there are arrhythmias on the monitor!'] },
      { id: 'worse', w: { t: 60, notDone: ['bicarb', 'consult:nephro'] }, alert: 1, say: ['(護理師)她開始胡言亂語,體溫 39.1。', '(Nurse) She\'s started talking nonsense, and her temperature is 39.1.'] }
    ],
    hx: [
      h('what', 'pt', ['吃了什麼藥?多少?什麼時候?', 'What did you take, how much, and when?'], ['(喘)……阿斯匹靈……一瓶……半夜……', '(Breathless) …aspirin… a bottle… in the night…'],
        { k: 1, imp: ['Aspirin 大量:水楊酸中毒', 'A large aspirin ingestion: salicylate poisoning'] }),
      h('ear', 'pt', ['耳朵怎麼了?', 'What about your ears?'], ['一直嗡嗡叫,聽人講話像隔著水。', 'A constant ringing, and voices sound like they\'re under water.'],
        { k: 1, imp: ['耳鳴+過度換氣:水楊酸中毒的典型組合', 'Tinnitus with hyperventilation: the classic pairing in salicylate poisoning'] }),
      h('bottle', 'fam', ['(男友)瓶子上寫的劑量是?她體重大概多少?', '(Boyfriend) What strength does the bottle say? Roughly what does she weigh?'], ['325 毫克、100 顆。她大概 50 公斤。我凌晨兩點還看到她醒著。', '325 mg, 100 tablets. She\'s about 50 kilos. I saw her awake at two in the morning.'],
        { k: 1, w: { t: 8 }, imp: ['最多 32.5 g,約 650 mg/kg,服藥至今約 8 小時', 'Up to 32.5 g, about 650 mg/kg, roughly 8 hours ago'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['無慢性病、無氣喘、無長期用藥、無藥物過敏。', 'No chronic illness, no asthma, no regular medication, no drug allergies.']),
      h('intent', 'pt', ['現在還有想傷害自己的念頭嗎?', 'Do you still have thoughts of harming yourself?'], ['(哭)我不知道……', '(Crying) I don\'t know…'], { k: 1 })
    ],
    pe: {
      gen: [{ f: ['躁動、大汗,呼吸又深又快', 'Agitated and sweating; deep, rapid breathing'], abn: 1, k: 1 }],
      chest: [{ f: ['呼吸音清晰對稱,無喘鳴、無囉音', 'Clear, symmetric breath sounds; no wheeze, no rales'], k: 1, imp: ['肺是乾淨的:喘不是肺的問題', 'The lungs are clear: the breathlessness is not pulmonary'] }],
      abd: [{ f: ['上腹輕壓痛', 'Mild epigastric tenderness'], abn: 1 }],
      neuro: [{ f: ['GCS E4V4M6,躁動、注意力差;無局部神經學缺損', 'GCS E4V4M6, agitated and inattentive; no focal deficit'], abn: 1 }],
      skin: [{ f: ['皮膚溫熱潮濕;無皮疹', 'Warm, moist skin; no rash'], abn: 1 }]
    },
    res: {
      poc_glu: [{ r: ['血糖 84 mg/dL', 'Glucose 84 mg/dL'] }],
      vbg: [{ r: ['pH 7.46、pCO₂ 18 mmHg、HCO₃ 13、乳酸 2.8', 'pH 7.46, pCO₂ 18 mmHg, HCO₃ 13, lactate 2.8'], abn: 1, k: 1, imp: ['呼吸性鹼中毒合併代謝性酸中毒', 'Respiratory alkalosis together with a metabolic acidosis'] }],
      chem: [{ r: ['鈉 141、氯 104、HCO₃ 13(陰離子間隙 24);鉀 3.1;肌酸酐 1.0', 'Sodium 141, chloride 104, HCO₃ 13 (anion gap 24); potassium 3.1; creatinine 1.0'], abn: 1, k: 1 }],
      sal_lv: [{ r: ['104 mg/dL', '104 mg/dL'], abn: 1, k: 1, imp: ['超過 100 mg/dL,又有意識改變:兩項都是透析適應症', 'Above 100 mg/dL with altered mental status: both are indications for dialysis'] }],
      apap_lv: [{ r: ['未檢出', 'Not detected'] }],
      cxr: [{ r: ['肺野清晰', 'Clear lung fields'] }],
      ecg: [{ r: ['竇性心搏過速 122/分', 'Sinus tachycardia 122/min'], v: 'e_stach' }]
    },
    consult: {
      nephro: [{ r: ['腎臟科:濃度超過 100,要透析。我們準備機器,請先給含碳酸氫鈉的輸液。', 'Nephrology: with a level above 100 she needs dialysis. We will set up; run bicarbonate-containing fluids in the meantime.'] }],
      tox: [{ r: ['毒物科:尿液鹼化:D5W 1 L 加 3 支 50 mL 碳酸氫鈉再加 KCl 30–40 mEq,目標尿量 2–3 mL/kg/h、尿液 pH 7.5–8.0;鉀不補上去尿液就鹼化不了。她意識有改變,不論血糖都要給葡萄糖,也要懷疑腦水腫、安排頭部 CT。濃度和血液氣體每 1–2 小時追到確定下降。已經超過 6 小時,不給活性碳。真的要插管,插管前先推碳酸氫鈉 2 mEq/kg,呼吸器的每分鐘通氣量要完全比照她插管前的呼吸,並緊急透析。', 'Toxicology: urinary alkalinization — 1 L of D5W with three 50 mL ampoules of bicarbonate plus 30–40 mEq of KCl, aiming for a urine output of 2–3 mL/kg/h and a urine pH of 7.5–8.0; without the potassium the urine will not alkalinize. Her mental status is altered, so give glucose whatever the blood sugar, and suspect cerebral oedema — get a head CT. Repeat levels and blood gases every 1–2 hours until they are clearly falling. It is past 6 hours, so no activated charcoal. If she must be intubated, push 2 mEq/kg of bicarbonate first, match the ventilator minute volume exactly to her own breathing before intubation, and dialyse urgently.'] }],
      icu: [{ r: ['加護病房:可以收。', 'ICU: We can take her.'] }],
      psy: [{ r: ['精神科:內科狀況穩定後我們會評估。', 'Psychiatry: We will assess her once she is medically stable.'] }]
    },
    dxOpts: ['salicylate', 'sepsis', 'dka', 'pe', 'anxiety', 'pneumonia', 'apap', 's_tox', 's_ams'],
    esc: [
      { id: 'ams', ok: 1, t: ['意識變差、抽搐或體溫更高 → 立即通知醫師(懷疑腦水腫,不論血糖都給葡萄糖)', 'Declining consciousness, seizure or rising temperature → notify physician at once (suspect cerebral oedema, give glucose whatever the blood sugar)'] },
      { id: 'resp', ok: 1, t: ['呼吸變慢或變淺(代償不了)→ 立即通知醫師', 'Breathing becoming slower or shallower (compensation failing) → notify physician at once'] },
      { id: 'once', ok: 0, t: ['濃度抽過一次就夠了,不必再追', 'One salicylate level is enough; no need to repeat it'] }
    ],
    nextOk: ['vbg'],
    sbar: ['24 歲女性,約 8 小時前吞服 aspirin 最多 32.5 g(約 650 mg/kg)。耳鳴、深快呼吸、發燒、躁動;pH 7.46、pCO₂ 18、HCO₃ 13、鉀 3.1,水楊酸濃度 104 mg/dL。已開始含碳酸氫鈉與葡萄糖的輸液並補鉀,腎臟科安排透析;濃度與血液氣體連續追蹤,需加護病房。',
      '24-year-old woman who took up to 32.5 g of aspirin (about 650 mg/kg) around 8 hours ago. Tinnitus, deep rapid breathing, fever, agitation; pH 7.46, pCO₂ 18, HCO₃ 13, potassium 3.1, salicylate 104 mg/dL. Bicarbonate- and dextrose-containing fluids and potassium started; nephrology arranging dialysis. Levels and blood gases being followed serially; needs ICU.'],
    rules: {
      dx: { core: ['salicylate'], syn: ['s_tox'], must: ['salicylate'], confirm: { or: [{ done: 'hx:what' }, { done: 'hx:bottle' }, { done: 'sal_lv' }] }, verify: { any: ['ord:sal_lv', 'ord:vbg'] } },
      tx: [
        { l: ['確認酸鹼狀態(血液氣體)', 'Acid–base status confirmed (blood gas)'], w: { any: ['ord:vbg'] }, src: 'R46', why: ['酸鹼變化由呼吸性鹼中毒,進展到合併代謝性酸中毒,再到陰離子間隙酸中毒惡化', 'The acid–base picture moves from respiratory alkalosis, to a mixed picture with metabolic acidosis, to a worsening anion gap acidosis'] },
        { l: ['抽水楊酸濃度', 'Salicylate concentration drawn'], w: { any: ['ord:sal_lv'] }, src: 'R46', evx: ['ToxWeb:輕中度每 1–2 小時追蹤濃度直到確認達高峰並下降;濃度 >30 mg/dL 且持續上升就開始尿液鹼化', 'ToxWeb: in mild to moderate toxicity repeat the level every 1–2 hours until it has clearly peaked and is falling; start urinary alkalinization once it is above 30 mg/dL and rising'], why: ['吸收快慢不一,濃度與血液氣體要連續追到確定下降', 'Absorption is variable, so levels and blood gases are repeated until they are clearly falling'] },
        { l: ['尿液鹼化(含碳酸氫鈉與葡萄糖的輸液)', 'Urinary alkalinization (bicarbonate- and glucose-containing fluid)'], w: { done: 'bicarb' }, src: 'R46', evx: ['ToxWeb(依 Micromedex):中重度中毒的第一線;配方 D5W 1 L + 3 支 50 mL 碳酸氫鈉 + KCl 30–40 mEq,目標尿量 2–3 mL/kg/h、尿液 pH 7.5–8.0;肺水腫病人鹼化有危險,應及早透析。EXTRIP(R53):透析之間也要繼續靜脈碳酸氫鈉', 'ToxWeb (after Micromedex): first-line in moderate to severe poisoning; 1 L D5W + three 50 mL ampoules of bicarbonate + 30–40 mEq KCl, aiming for a urine output of 2–3 mL/kg/h and a urine pH of 7.5–8.0; alkalinization is dangerous with pulmonary oedema, where early dialysis is preferred. EXTRIP (R53): IV bicarbonate continues between dialysis sessions'], why: ['D5 輸液加 3 支碳酸氫鈉,尿量目標 2–3 mL/kg/h;鹼化可增加水楊酸排除', 'D5 fluid with 3 ampoules of bicarbonate, aiming for a urine output of 2–3 mL/kg/h; alkalinization increases salicylate elimination'] },
        { l: ['聯絡腎臟科評估血液透析', 'Nephrology contacted about hemodialysis'], w: { done: 'consult:nephro' }, src: 'R53', why: ['EXTRIP 建議透析(1D):濃度 >100 mg/dL、腎功能不全時 >90、意識改變、新的低血氧需給氧、標準治療無效,任一項;建議考慮(2D):濃度 >90、腎功能不全時 >80、pH ≤7.20。本例濃度 104 且躁動', 'EXTRIP recommends dialysis (1D) with any of a level above 100 mg/dL (above 90 with impaired kidney function), altered mental status, new hypoxemia needing oxygen, or failure of standard therapy; it suggests dialysis (2D) above 90, above 80 with impaired kidney function, or at pH 7.20 or below. This patient has a level of 104 and is agitated'] },
        { l: ['低血鉀:補鉀', 'Low potassium: replaced'], w: { done: 'kcl' }, src: 'R46', evx: ['ToxWeb:鹼化可能造成低血鉀,鉀不補上去尿液就無法鹼化;配方內含 KCl 30–40 mEq', 'ToxWeb: alkalinization can cause hypokalemia, and without potassium the urine cannot be alkalinized; the recipe includes 30–40 mEq of KCl'], why: ['有低血鉀時補鉀;本例鉀 3.1', 'Replace potassium when it is low; this patient has a potassium of 3.1'] },
      ],
      re: [
        { l: ['治療後重新評估(生命徵象、意識或血液氣體)', 'Reassessed after treatment (vital signs, consciousness or blood gas)'], w: { re: { what: ['vit', 'pe:neuro', 'pe:gen', 'vbg'], after: ['bicarb'] } }, src: 'R46', ev: 'part', evn: ['原文要求連續追蹤濃度與酸鹼;本關把「治療後回頭重新評估」當成達成條件,是遊戲設定', 'The source asks for serial levels and acid–base checks; treating a reassessment after treatment as meeting this item is this stage\'s setting'], why: ['意識或酸鹼惡化代表要更快透析', 'Worsening consciousness or acid–base status means dialysis is needed sooner'] },
        { l: ['連續監測', 'Continuous monitoring in place'], w: { done: 'monitor' }, src: 'R46', ev: 'part', evn: ['原文沒有逐字寫連續監測;以重症處置的常規視之', 'The source does not use the words continuous monitoring; it is taken as routine for a critically ill patient'], why: ['病況可能很快惡化', 'She can deteriorate quickly'] }
      ],
      resp: [{ ok: ['partial', 'worse'] }],
      dispo: [{ ok: ['icu', 'proc', 'transfer'] }],
      crit: [
        HOME(['當成焦慮或感染返家', 'Sent home as anxiety or an infection'], ['hx:what', 'hx:ear'], ['濃度在上升或酸鹼在惡化的病人要住加護病房;濃度超過 100 mg/dL 是透析的適應症', 'Patients with rising levels or worsening acid–base status go to intensive care; a level above 100 mg/dL is an indication for dialysis'], 'R46')
      ]
    }
  };

  /* ───────────── A 卷第 5 題:整理菜園被綠色的蛇咬到手 ───────────── */
  OC.cases.tox_snake_h = {
    fam: 'abd', age: 63, sex: 'F', arrive: 'walk', cc: ['整理菜園時右手被蛇咬,越來越腫', 'Bitten on the right hand by a snake while gardening; swelling is spreading'],
    triage: { lv: 2, why: ['毒蛇咬傷,腫脹持續擴大,疼痛 8/10', 'Venomous snakebite with spreading swelling, pain 8/10'] },
    course: [
      { v: { sbp: 142, dbp: 84, hr: 98, rr: 18, spo2: 99, t: 36.6, gcs: 15, pain: 8 } },
      { w: { since: { ids: ['opioid', 'apap_iv'], m: 8 } }, v: { pain: 5, hr: 90 } },
      { w: { since: { ids: ['av_hem'], m: 30 } }, v: { pain: 3, hr: 84 } },
      { w: { since: { ids: ['incise'], m: 2 } }, v: { pain: 10, hr: 118, sbp: 108, dbp: 64 } }
    ],
    events: [
      { id: 'spread', w: { t: 30, notDone: ['av_hem'] }, alert: 1, say: ['(護理師)醫師,腫的範圍已經過手腕到前臂中段了,手指變紫。', '(Nurse) Doctor, the swelling is past the wrist and halfway up the forearm now, and her fingers are going purple.'] },
      { id: 'cut', w: { since: { ids: ['incise'], m: 2 } }, alert: 1, say: ['(護理師)傷口切開以後一直流血止不住!', '(Nurse) The wound won\'t stop bleeding since it was cut!'] }
    ],
    hx: [
      h('snake', 'pt', ['蛇長什麼樣子?有拍照嗎?', 'What did the snake look like? Did you get a photo?'], ['整條翠綠色,尾巴是磚紅色的,頭三角形,大概手臂長。兒子有拍,你看。', 'Bright green all over with a brick-red tail and a triangular head, about as long as my arm. My son took a photo, look.'],
        { k: 1, imp: ['綠色、紅尾、三角頭:赤尾鮐(出血性蛇毒)', 'Green, red tail, triangular head: green bamboo viper (hemorrhagic venom)'] }),
      h('when', 'pt', ['什麼時候咬的?之後自己做了什麼處理?', 'When were you bitten, and what have you done since?'], ['四十分鐘前。兒子用橡皮筋把我手腕綁起來,說這樣毒不會跑。', 'Forty minutes ago. My son tied a rubber band round my wrist; he said it would stop the venom spreading.'],
        { k: 1, imp: ['不要再綁緊;已綁的束帶等血清開始後在醫院鬆開。不切開、不吸吮、不冰敷', 'Do not tighten it; a band already applied is released in hospital once antivenom has started. No cutting, no suction, no ice'] }),
      h('sx', 'pt', ['除了手,其他地方有不舒服嗎?眼皮重、吞東西困難、喘?', 'Anything apart from the hand? Heavy eyelids, trouble swallowing, breathlessness?'], ['都沒有,就是手又痛又脹。牙齦沒有流血。', 'None of that. Just the hand, painful and tight. My gums aren\'t bleeding.'],
        { k: 1, imp: ['沒有神經症狀:不像雨傘節或眼鏡蛇', 'No neurological symptoms: not like a krait or cobra'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['高血壓,服用 amlodipine。沒有吃抗凝血藥。無藥物過敏;破傷風疫苗超過十年沒打。', 'Hypertension on amlodipine. No anticoagulants. No drug allergies; last tetanus vaccine more than ten years ago.'])
    ],
    pe: {
      gen: [{ f: ['意識清楚,表情痛苦', 'Alert, in obvious pain'], abn: 1 }],
      ext: [{ f: ['右手食指兩個牙痕相距約 1 cm,滲血;手背到腕部明顯紅腫發熱、瘀斑;手腕綁著橡皮筋,以下手指發紫;橈動脈可摸到', 'Two fang marks about 1 cm apart on the right index finger, oozing; marked red, hot swelling and bruising from the dorsum of the hand to the wrist; a rubber band round the wrist with dusky fingers below it; radial pulse palpable'], abn: 1, k: 1, imp: ['局部腫脹快速擴大+瘀斑:出血性蛇毒;固定患肢、標記腫脹邊緣', 'Rapidly spreading swelling with bruising: hemorrhagic venom; immobilize the limb and mark the edge of the swelling'] },
        { w: { since: { ids: ['av_hem'], m: 30 } }, f: ['腫脹停在腕上 3 cm,沒有再往上;手指顏色恢復', 'Swelling has stopped 3 cm above the wrist; finger colour has recovered'], abn: 1 }],
      heent: [{ f: ['眼皮沒有下垂,吞嚥正常,牙齦無出血', 'No ptosis, normal swallowing, no gum bleeding'] }],
      neuro: [{ f: ['意識清楚,四肢肌力對稱,無眼瞼下垂', 'Alert; symmetric strength; no ptosis'] }],
      skin: [{ f: ['除右手外無瘀斑、無出血點', 'No bruising or petechiae other than on the right hand'] }]
    },
    res: {
      cbc: [{ r: ['WBC 9,800、Hb 13.1、Plt 168k', 'WBC 9.8k, Hb 13.1, Plt 168k'] }],
      coag: [{ r: ['PT 12.1 秒(INR 1.1)、aPTT 31 秒、fibrinogen 248 mg/dL', 'PT 12.1 s (INR 1.1), aPTT 31 s, fibrinogen 248 mg/dL'] }],
      chem: [{ r: ['肌酸酐 0.8、CK 210', 'Creatinine 0.8, CK 210'] }]
    },
    consult: {
      tox: [{ r: ['毒物科:照片是赤尾鮐,給抗龜殼花及赤尾鮐蛇毒血清 1–2 瓶,滴注 30–60 分鐘,床邊備好 epinephrine;打破傷風類毒素、追蹤凝血功能,臥床抬高患肢;橡皮筋等血清開始後再鬆開,患肢固定,每小時看腫脹範圍。不要切開、不要冰敷。', 'Toxicology: the photo is a green bamboo viper. Give 1–2 vials of the habu / bamboo viper antivenom over 30–60 minutes with epinephrine ready; give tetanus toxoid, follow the clotting tests, and keep her in bed with the limb elevated; release the rubber band once the antivenom is running, immobilize the limb, and check the extent of swelling every hour. No cutting and no ice.'] }],
      gs: [{ r: ['外科:目前沒有腔室症候群的證據,不需要切開;腫脹有變化再叫我們。', 'Surgery: There is no evidence of compartment syndrome now, so no incision. Call us if the swelling changes.'] }]
    },
    dxOpts: ['snake_h', 'snake_n', 'cellulitis', 's_tox'],
    esc: [
      { id: 'swell', ok: 1, t: ['腫脹超過標記線、手指麻木或顏色變差 → 通知醫師', 'Swelling past the marked line, numb fingers or worsening colour → notify physician'] },
      { id: 'bleed', ok: 1, t: ['牙齦或傷口出血不止、喘或起疹子(血清反應)→ 立即通知醫師', 'Bleeding from gums or wound that will not stop, breathlessness or a rash (antivenom reaction) → notify physician at once'] },
      { id: 'ice', ok: 0, t: ['腫脹加劇時冰敷患肢、把橡皮筋綁緊一點', 'If the swelling gets worse, apply ice to the limb and tighten the band'] }
    ],
    nextOk: ['coag'],
    sbar: ['63 歲女性,40 分鐘前右手食指被赤尾鮐咬傷(有照片),到院時腕部綁著橡皮筋。腫脹與瘀斑由手背擴大到腕部,無神經症狀,血小板與凝血功能正常。已臥床抬高並固定患肢、標記範圍,給抗龜殼花及赤尾鮐蛇毒血清與破傷風類毒素,血清開始後鬆開橡皮筋;收住院,每小時追蹤腫脹並複查凝血功能。',
      '63-year-old woman bitten on the right index finger by a green bamboo viper (photo available) 40 minutes ago, arriving with a rubber band round the wrist. Swelling and bruising spreading from the hand to the wrist; no neurological symptoms; platelets and clotting normal. Limb elevated, immobilized and marked; habu / bamboo viper antivenom and tetanus toxoid given, and the band released once the antivenom was running. Admitted, with hourly checks of the swelling and repeat clotting tests.'],
    rules: {
      dx: { core: ['snake_h'], syn: ['s_tox'], must: ['snake_h'], confirm: { or: [{ done: 'hx:snake' }, { done: 'pe:ext' }] }, verify: { any: ['ord:coag', 'ord:cbc', 'ord:av_hem'] } },
      tx: [
        { l: ['臥床休息、抬高並固定患肢,標記腫脹範圍', 'Bed rest, limb elevated and immobilized, swelling marked'], w: { done: 'immob' }, src: 'R61', evx: ['世衛指引(R47)寫固定病人與患肢,並每小時追蹤腫脹範圍', 'The WHO guideline (R47) says to immobilize the patient and the limb and monitor the swelling hourly'], why: ['解毒劑儲備網:臥床休息並抬高受傷肢體', 'Antidote network: bed rest with the bitten limb elevated'] },
        { l: ['監控凝血功能(血小板、PT/INR、fibrinogen)', 'Clotting monitored (platelets, PT/INR, fibrinogen)'], w: { any: ['ord:cbc', 'ord:coag'] }, src: 'R61', why: ['解毒劑儲備網:監控病人凝血機能。赤尾鮐雖屬出血性毒,對血小板與凝血因子影響小,全身性出血少見', 'Antidote network: monitor coagulation. Although the green bamboo viper is hemorrhagic, its effect on platelets and clotting factors is small and systemic bleeding is rare'] },
        { l: ['給抗龜殼花及赤尾鮐蛇毒血清', 'Habu / bamboo viper antivenom given'], w: { done: 'av_hem' }, src: 'R61', evx: ['台灣研究(R49)實際用量中位數是 5 瓶', 'In the Taiwanese series (R49) the median dose actually given was 5 vials'], why: ['解毒劑儲備網:使用抗出血性血清(抗龜殼花及赤尾鮐蛇毒血清)是最好的治療方式,劑量 1–2 瓶', 'Antidote network: the hemorrhagic antivenom (habu / bamboo viper) is the best treatment, 1–2 vials'] },
        { l: ['給破傷風類毒素', 'Tetanus toxoid given'], w: { done: 'tetanus' }, src: 'R61', why: ['解毒劑儲備網:消毒傷口、給予破傷風類毒素;本例上次破傷風疫苗超過十年', 'Antidote network: clean the wound and give tetanus toxoid; this patient\'s last tetanus vaccine was more than ten years ago'] },
      ],
      re: [
        { l: ['血清後重新檢查患肢(腫脹有沒有再擴大)', 'Limb re-examined after antivenom (is the swelling still spreading?)'], w: { re: { what: ['pe:ext', 'vit'], after: ['av_hem'] } }, src: 'R47', why: ['腫脹範圍要每小時追蹤', 'The extent of swelling is monitored hourly'] }
      ],
      resp: [{ ok: ['partial'] }],
      dispo: [{ ok: ['ward', 'icu'] }],
      crit: [
        { id: 'cut', l: ['切開傷口、吸吮或綁止血帶', 'Wound incised, suctioned or a tourniquet applied'], w: { done: 'incise' }, clue: ['hx:when', 'pe:ext'], fix: ['切開、吸吮、綁緊的束帶與冰敷都列在不該做的清單裡', 'Incision, suction, tight bands and ice packs are all on the list of things not to do'], src: 'R47' },
        HOME(['打完血清就返家', 'Discharged straight after antivenom'], ['hx:snake', 'pe:ext'], ['蝮蛇類的中毒表現可能在 24–48 小時再出現(R47);台灣的赤尾鮐咬傷研究中病人都住院,中位住院 2.4 天,作者建議用過血清的人都要密切觀察(R49)', 'Signs of viper envenoming can recur at 24–48 hours (R47); in the Taiwanese green bamboo viper series every patient was admitted, with a median stay of 2.4 days, and the authors advise close observation of everyone given antivenom (R49)'], 'R49')
      ]
    }
  };

  /* ───────────── B 卷第 5 題:半夜被咬,傷口幾乎不痛 ───────────── */
  OC.cases.tox_snake_n = {
    fam: 'ams', age: 38, sex: 'M', arrive: 'walk', cc: ['半夜在田邊被蛇咬到腳,現在眼皮重、講話含糊', 'Bitten on the foot by a snake beside a field at night; now heavy eyelids and slurred speech'],
    triage: { lv: 2, why: ['毒蛇咬傷後出現眼瞼下垂與構音困難', 'Ptosis and dysarthria after a venomous snakebite'] },
    course: [
      { v: { sbp: 128, dbp: 78, hr: 92, rr: 20, spo2: 97, t: 36.5, gcs: 15, pain: 1 } },
      { w: { t: 35, notDone: ['intubate'] }, v: { rr: 12, spo2: 91, hr: 108 } },
      { w: { t: 55, notDone: ['intubate', 'bvm'] }, v: { rr: 6, spo2: 82, hr: 122, gcs: 9 } },
      { w: { any: ['intubate'] }, v: { rr: 16, spo2: 99, hr: 96 } }
    ],
    events: [
      { id: 'weak', w: { t: 35, notDone: ['intubate'] }, alert: 1, say: ['(護理師)醫師,他口水吞不下去一直流,呼吸變淺,SpO₂ 91。', '(Nurse) Doctor, he can\'t swallow his saliva, his breathing is shallow and SpO₂ is 91.'] },
      { id: 'arrest', w: { t: 55, notDone: ['intubate', 'bvm'] }, alert: 1, say: ['(護理師)醫師!呼吸剩 6 下,SpO₂ 82,叫不醒了!', '(Nurse) Doctor! He\'s breathing 6 a minute, SpO₂ 82, and I can\'t wake him!'] }
    ],
    hx: [
      h('snake', 'pt', ['蛇長什麼樣子?', 'What did the snake look like?'], ['(講話含糊)黑白一節一節的……細細長長……手電筒照到的。', '(Slurred) Black and white bands… long and thin… I saw it in the torchlight.'],
        { k: 1, imp: ['黑白相間環紋:雨傘節(神經性蛇毒)', 'Alternating black and white bands: many-banded krait (neurotoxic venom)'] }),
      h('when', 'pt', ['幾點咬的?傷口痛嗎?', 'What time were you bitten? Does the wound hurt?'], ['三個小時前。幾乎不會痛也沒腫,我本來想說沒事就去睡了……後來眼皮一直掉下來。', 'Three hours ago. It hardly hurt and didn\'t swell, so I thought it was nothing and went to bed… then my eyelids kept drooping.'],
        { k: 1, imp: ['傷口不痛不腫不代表沒事:雨傘節的局部症狀本來就很少', 'A painless, unswollen wound means nothing: krait bites cause very little local reaction'] }),
      h('sx', 'pt', ['吞口水、呼吸、手腳力氣怎麼樣?', 'How are your swallowing, breathing and strength?'], ['吞口水卡卡的……脖子抬不太起來……有點喘。', 'Swallowing feels stuck… I can\'t lift my head properly… a bit short of breath.'],
        { k: 1, imp: ['延髓與呼吸肌已受影響:隨時可能呼吸衰竭', 'Bulbar and respiratory muscles are involved: respiratory failure may be close'] }),
      h('chart', 'chart', ['查閱:病歷與用藥紀錄', 'Review: record and medication list'], ['無慢性病、無長期用藥、無藥物過敏。', 'No chronic illness, no regular medication, no drug allergies.'])
    ],
    pe: {
      gen: [{ f: ['意識清楚,講話含糊、聲音小,嘴角有口水', 'Alert; slurred, quiet speech; saliva at the corner of the mouth'], abn: 1, k: 1 }],
      heent: [{ f: ['雙側眼瞼下垂,眼球轉動受限、有複視;瞳孔等大', 'Bilateral ptosis, limited eye movements with diplopia; equal pupils'], abn: 1, k: 1, imp: ['眼瞼下垂+眼外肌麻痺:神經性蛇毒', 'Ptosis with ophthalmoplegia: neurotoxic venom'] }],
      chest: [{ f: ['呼吸淺,胸廓起伏小;呼吸音清', 'Shallow breathing with little chest movement; clear breath sounds'], abn: 1, k: 1 }],
      ext: [{ f: ['左腳踝外側兩個小牙痕,幾乎沒有紅腫,輕壓不痛', 'Two small fang marks on the outer left ankle with almost no redness or swelling, non-tender'], abn: 1, k: 1 }],
      neuro: [{ f: ['GCS 15;抬頭無力,四肢近端肌力 4 分,反射減弱;感覺正常', 'GCS 15; weak neck flexion, proximal limb strength 4/5, reduced reflexes; normal sensation'], abn: 1, k: 1 }]
    },
    res: {
      vbg: [{ r: ['pH 7.33、pCO₂ 52 mmHg', 'pH 7.33, pCO₂ 52 mmHg'], abn: 1, k: 1, imp: ['二氧化碳已經在堆積:通氣不足', 'Carbon dioxide is already climbing: he is hypoventilating'] }],
      cbc: [{ r: ['WBC 8,200、Hb 14.8、Plt 232k', 'WBC 8.2k, Hb 14.8, Plt 232k'] }],
      coag: [{ r: ['PT/INR、aPTT、fibrinogen 均正常', 'PT/INR, aPTT and fibrinogen all normal'] }],
      ct_head: [{ r: ['無急性顱內出血或佔位病灶', 'No acute intracranial hemorrhage or mass'] }],
      poc_glu: [{ r: ['血糖 102 mg/dL', 'Glucose 102 mg/dL'] }]
    },
    consult: {
      tox: [{ r: ['毒物科:雨傘節,已經有全身性神經症狀,給抗雨傘節及飯匙倩蛇毒血清 3–4 瓶。重點是呼吸道:吞不下口水、二氧化碳在升就插管,不要等。', 'Toxicology: a krait, with systemic neurological signs already. Give 3–4 vials of the krait / cobra antivenom. The airway is the priority: if he cannot swallow his saliva and the CO₂ is rising, intubate. Do not wait.'] }],
      icu: [{ r: ['加護病房:可以收,呼吸器準備好了。', 'ICU: We can take him; a ventilator is ready.'] }],
      neuro: [{ r: ['神經內科:有蛇咬病史加上下行性麻痺,先當蛇毒處理,不是中風。', 'Neurology: with a snakebite and a descending paralysis, treat this as envenoming, not a stroke.'] }]
    },
    dxOpts: ['snake_n', 'snake_h', 'stroke', 'nmd', 'op', 'alcohol', 's_tox', 's_ams'],
    esc: [
      { id: 'resp', ok: 1, t: ['呼吸變淺變慢、SpO₂ <94% 或口水吞不下 → 立即通知醫師(準備插管)', 'Shallower or slower breathing, SpO₂ <94% or unable to swallow saliva → notify physician at once (prepare to intubate)'] },
      { id: 'rxn', ok: 1, t: ['血清輸注中起疹子、喘或血壓下降 → 停止輸注並通知醫師', 'Rash, wheeze or falling blood pressure during the antivenom → stop the infusion and notify physician'] },
      { id: 'wound', ok: 0, t: ['傷口沒有紅腫就可以停止觀察', 'Observation can stop as long as the wound is not red or swollen'] }
    ],
    nextOk: ['vbg'],
    sbar: ['38 歲男性,3 小時前左腳踝被雨傘節咬傷,傷口幾乎不痛不腫。現有雙側眼瞼下垂、複視、構音與吞嚥困難、抬頭無力,pCO₂ 52。已給抗雨傘節及飯匙倩蛇毒血清,因通氣不足已插管;需加護病房呼吸器支持。',
      '38-year-old man bitten on the left ankle by a many-banded krait 3 hours ago, with almost no local pain or swelling. Now bilateral ptosis, diplopia, dysarthria, dysphagia and weak neck flexion; pCO₂ 52. Krait / cobra antivenom given and intubated for hypoventilation. Needs ICU for ventilation.'],
    rules: {
      dx: { core: ['snake_n'], syn: ['s_tox'], must: ['snake_n'], confirm: { or: [{ done: 'hx:snake' }, { done: 'pe:heent' }] }, verify: { any: ['ord:av_neuro', 'ord:vbg'] } },
      tx: [
        { l: ['給抗雨傘節及飯匙倩蛇毒血清', 'Krait / cobra antivenom given'], w: { done: 'av_neuro' }, src: 'R61', evx: ['台灣研究(R48)作者建議起始 4 瓶,惡化時再加 4 瓶', 'The authors of the Taiwanese series (R48) suggest 4 vials initially and 4 more on deterioration'], why: ['解毒劑儲備網:儘快給神經性抗蛇毒血清;出現全身性神經症狀給 3–4 瓶', 'Antidote network: give the neurotoxic antivenom as soon as possible; 3–4 vials with systemic neurological signs'] },
        { l: ['確保呼吸道與通氣(插管)', 'Airway and ventilation secured (intubation)'], w: { done: 'intubate' }, src: 'R61', evx: ['台灣研究(R48):約四分之一的病人在咬後 1.5–6.5 小時呼吸衰竭,全部需要插管與呼吸器', 'Taiwanese series (R48): about a quarter of patients developed respiratory failure 1.5–6.5 hours after the bite, and all needed intubation and ventilation'], why: ['解毒劑儲備網:隨時監控呼吸,必要時儘早(可提前)插氣管內管,以呼吸器輔助並預防吸入性肺炎', 'Antidote network: monitor breathing at all times and intubate early (even pre-emptively) when needed, with ventilator support and prevention of aspiration pneumonia'] },
        { l: ['評估通氣(血液氣體)', 'Ventilation assessed (blood gas)'], w: { any: ['ord:vbg'] }, src: 'R47', ev: 'part', evn: ['原文要求每小時監測;以血液氣體評估通氣是本關的作法', 'The source asks for hourly monitoring; using a blood gas to assess ventilation is this stage\'s approach'], why: ['二氧化碳上升代表通氣不足', 'A rising CO₂ means hypoventilation'] }
      ],
      re: [
        { l: ['處置後重新評估呼吸與神經學', 'Breathing and neurology reassessed after treatment'], w: { re: { what: ['vit', 'pe:neuro', 'pe:chest', 'pe:heent'], after: ['av_neuro', 'intubate'] } }, src: 'R47', why: ['要每小時監測;血清開始後至少觀察 1 小時', 'Monitor hourly; observe for at least 1 hour after starting antivenom'] },
        { l: ['連續監測(血氧與呼吸)', 'Continuous monitoring (oxygen saturation and breathing)'], w: { done: 'monitor' }, src: 'R61', why: ['解毒劑儲備網:監看血氧飽和濃度,病人隨時可能呼吸衰竭', 'Antidote network: watch the oxygen saturation; the patient can go into respiratory failure at any time'] },
      ],
      resp: [{ ok: ['partial', 'worse'] }],
      dispo: [{ ok: ['icu'] }],
      crit: [
        { id: 'cut', l: ['切開傷口、吸吮或綁止血帶', 'Wound incised, suctioned or a tourniquet applied'], w: { done: 'incise' }, clue: ['hx:when', 'pe:ext'], fix: ['切開、吸吮、綁緊的束帶與冰敷都列在不該做的清單裡', 'Incision, suction, tight bands and ice packs are all on the list of things not to do'], src: 'R47' },
        HOME(['傷口沒事就返家', 'Sent home because the wound looked fine'], ['hx:snake', 'pe:heent'], ['雨傘節咬傷的傷口反應很輕微,神經症狀在咬後 0.5–6 小時才出現;另一篇台灣文獻(R51)建議至少觀察 8 小時', 'Krait bites cause a negligible wound reaction and the neurological signs appear 0.5–6 hours after the bite; another Taiwanese paper (R51) advises observing for at least 8 hours'], 'R48')
      ]
    }
  };
})();
