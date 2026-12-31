/* On Call: ED — 共用目錄(醫囑、理學檢查、診斷、會診科別、動向、參考來源)
   所有文字為 [繁中, English]。全部病例皆為虛構。 */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  const OC = (G.OC = G.OC || {});
  OC.cases = OC.cases || {};

  /* 參考來源。ver = 版本/年份。所有條目皆「待急診醫師覆核」。 */
  OC.REFS = {
    R1: ['行政院衛生署(今衛生福利部)〈急診五級檢傷分類基準〉(TTAS),2010 年實施;Ng CJ, et al. Emerg Med J 2011;28(12):1026–31. doi:10.1136/emj.2010.094185', '2010 實施 / 2011'],
    R2: ['Gulati M, et al. 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain. Circulation 2021;144:e368–e454', '2021'],
    R3: ['Rao SV, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes. Circulation 2025;151:e771–e862', '2025'],
    R4: ['Isselbacher EM, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation 2022;146:e334–e482', '2022'],
    R5: ['Di Saverio S, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg 2020;15:27', '2020'],
    R6: ['Manterola C, et al. Analgesia in patients with acute abdominal pain. Cochrane Database Syst Rev 2011;(1):CD005660', '2011'],
    R7: ['ADA Professional Practice Committee. 6. Glycemic Goals, Hypoglycemia, and Hyperglycemic Crises: Standards of Care in Diabetes—2026. Diabetes Care 2026;49(Suppl 1):S132–S149. doi:10.2337/dc26-S006', '2026'],
    R8: ['Lavonas EJ, et al. 2023 AHA Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. Circulation 2023;148:e149–e184', '2023'],
    R9: ['Evans L, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. Crit Care Med 2021;49:e1063–e1143', '2021'],
    R10: ['Lindner G, et al. Acute hyperkalemia in the emergency department: a summary from a Kidney Disease: Improving Global Outcomes conference. Eur J Emerg Med 2020;27(5):329–337', '2020'],
    R11: ['Bala M, et al. Acute mesenteric ischemia: updated guidelines of the World Society of Emergency Surgery. World J Emerg Surg 2022;17:54', '2022'],
    R12: ['ACOG Practice Bulletin No. 193: Tubal Ectopic Pregnancy. Obstet Gynecol 2018;131:e91–e103', '2018'],
    R13: ['Konstantinides SV, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the European Respiratory Society (ERS). Eur Heart J 2020;41:543–603', '2019'],
    R14: ['Yokoe M, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis (with videos). J Hepatobiliary Pancreat Sci 2018;25:41–54', '2018'],
    R15: ['Global Initiative for Asthma. Global Strategy for Asthma Management and Prevention, 2024 report', '2024'],
    R16: ['Skolarikos A, et al. EAU Guidelines on Urolithiasis, limited update April 2024. ISBN 978-94-92671-23-3', '2024'],
    R17: ['Byrne RA, et al. 2023 ESC Guidelines for the management of acute coronary syndromes. Eur Heart J 2023;44:3720–3826', '2023'],
    R18: ['Nelson LS, et al. Goldfrank\'s Toxicologic Emergencies, 11th ed. (ch. 47 Antidiabetics and Hypoglycemics/Antiglycemics; Opioids)', '2019'],
    R22: ['Klein-Schwartz W, Stassinos GL, Isbister GK. Treatment of sulfonylurea and insulin overdose. Br J Clin Pharmacol 2016;81:496–504', '2016'],
    R23: ['MHRA Drug Safety Update: Transdermal fentanyl patches — life-threatening and fatal opioid toxicity from accidental exposure. October 2018', '2018'],
    R24: ['Zschaler S, et al. How to prevent inadvertent emergency anticoagulation in acute type A aortic dissection: when in doubt, don\'t. Cardiovasc Diagn Ther 2018;8(6):805–810. doi:10.21037/cdt.2018.10.13', '2018'],
    R25: ['NICE guideline NG126. Ectopic pregnancy and miscarriage: diagnosis and initial management. Published 17 April 2019, last updated 17 June 2026. Recommendations 1.4.1–1.4.8, 1.5.1', '2019 / 2026 更新'],
    R26: ['Royal College of Emergency Medicine. Standard: Consultant Sign-Off. June 2016', '2016'],
    R27: ['Ketorolac Tromethamine Injection, USP: FDA prescribing information (Hospira), revised 11/2024. DailyMed set ID 8accbb78-fc64-45d5-69b0-35c23a1d2a2e', '2024'],
    R28: ['Resuscitation Council UK. The ABCDE Approach. Updated July 2024', '2024'],
    R29: ['Stolbach A, Yanta J. Opioid Overdose (simulation case). ACEP Toxicology Section; with Kobylianskii J, et al. CMAJ 2022;194:E163–E166', '2022'],
    R30: ['Lotfollahzadeh S, Lopez RA, Deppen JG. Appendicitis. StatPearls (NCBI Bookshelf NBK493193), updated 12 February 2024', '2024'],
    R31: ['Gorter RR, et al. Diagnosis and management of acute appendicitis. EAES consensus development conference 2015. Surg Endosc 2016;30:4668–4690. doi:10.1007/s00464-016-5245-7', '2016'],
    R32: ['Joint British Diabetes Societies for Inpatient Care. JBDS 01: The Hospital Management of Hypoglycaemia in Adults with Diabetes Mellitus. Revised January 2023', '2023'],
    R33: ['2025 American Heart Association Guidelines for CPR and ECC. Part 10: Adult and Pediatric Special Circumstances of Resuscitation (toxicology sections and Table 4). Circulation 2025;152(suppl 2):S578–S672', '2025'],
    R34: ['Prabhakaran S, Gonzalez NR, Zachrison KS, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: a guideline from the American Heart Association/American Stroke Association. Stroke 2026;57:e316–e436. doi:10.1161/STR.0000000000000513', '2026'],
    R35: ['台灣腦中風學會 TNK 共識小組(宋碧姍、孫穆乾、陳柏霖 等). 急性缺血性腦中風 Tenecteplase (TNK) 靜脈血栓溶解治療共識. 2026. DOI: 10.6318/FJS.2026(依文件所載)', '2026'],
    R36: ['王淳民、謝孟倉、陳志昊 等;急性缺血性腦中風靜脈血栓溶解治療指引共識小組. 2025 台灣腦中風學會急性缺血性腦中風靜脈血栓溶解治療指引更新. 第 7 卷第 1 期,頁 1–57. DOI: 10.6318/FJS.202503_7(1).0001', '2025']
  };

  /* 醫囑目錄。k: bed 床邊 / lab 抽血 / ecg / img 影像 / mon 監測 / tx 治療
     ex = 接單後到執行(分)  tat = 執行後到回報(分)  nl = 預設正常結果
     dose = 劑量備註(一律待審,不納入門檻)  dsrc = 來源 */
  const o = (n, k, ex, tat, nl, dose, dsrc) => ({ n, k, ex, tat, nl, dose, dsrc });
  const NL = ['無明顯異常', 'No significant abnormality'];
  OC.ORD = {
    poc_glu: o(['床邊血糖', 'Point-of-care glucose'], 'bed', 1, 1, ['血糖 112 mg/dL', 'Glucose 112 mg/dL']),
    pocus: o(['床邊超音波', 'Point-of-care ultrasound'], 'bed', 4, 5, NL),
    upt: o(['尿液懷孕試驗', 'Urine pregnancy test'], 'bed', 6, 6, ['陰性', 'Negative']),
    ecg: o(['12 導程心電圖', '12-lead ECG'], 'ecg', 2, 3, ['正常竇性心律,無急性 ST-T 變化', 'Normal sinus rhythm, no acute ST-T changes']),
    monitor: o(['連續監測(ECG/SpO₂/NIBP)', 'Continuous monitoring (ECG/SpO₂/NIBP)'], 'mon', 2, 0),
    cbc: o(['全血球計數 CBC/DC', 'CBC with differential'], 'lab', 4, 35, ['WBC 7,800、Hb 13.9、Plt 246k', 'WBC 7.8k, Hb 13.9, Plt 246k']),
    chem: o(['生化(電解質/腎功能/肝膽/lipase)', 'Chemistry (lytes/renal/LFT/lipase)'], 'lab', 4, 40, ['電解質、腎功能、肝膽指數、lipase 均在正常範圍', 'Electrolytes, renal function, LFTs, lipase within normal limits']),
    vbg: o(['靜脈血液氣體+乳酸', 'VBG with lactate'], 'lab', 3, 10, ['pH 7.38、pCO₂ 42、乳酸 1.2 mmol/L', 'pH 7.38, pCO₂ 42, lactate 1.2 mmol/L']),
    trop: o(['高敏感度 troponin', 'High-sensitivity troponin'], 'lab', 4, 45, ['hs-cTnT 6 ng/L(參考上限 14)', 'hs-cTnT 6 ng/L (URL 14)']),
    ua: o(['尿液常規', 'Urinalysis'], 'lab', 8, 30, ['無膿尿、無血尿', 'No pyuria, no hematuria']),
    bcx: o(['血液培養 ×2', 'Blood cultures ×2'], 'lab', 5, 2, ['已採檢,結果需 2–5 日', 'Collected; results in 2–5 days']),
    tox: o(['酒精濃度/尿液藥物篩檢', 'Ethanol level / urine drug screen'], 'lab', 6, 50, ['酒精未檢出;藥物篩檢陰性', 'Ethanol undetectable; drug screen negative']),
    cxr: o(['胸部 X 光', 'Chest X-ray'], 'img', 8, 15, ['心肺無明顯異常,縱膈寬度正常', 'No acute cardiopulmonary abnormality; normal mediastinum']),
    xr_abd: o(['腹部 X 光(KUB)', 'Abdominal X-ray (KUB)'], 'img', 8, 15, ['腸氣分布無特異,無游離氣體', 'Nonspecific bowel gas; no free air']),
    ct_head: o(['頭部電腦斷層', 'CT head'], 'img', 12, 25, ['無急性顱內出血或佔位病灶', 'No acute intracranial hemorrhage or mass']),
    ct_abd: o(['腹部及骨盆電腦斷層(含顯影劑)', 'CT abdomen/pelvis with contrast'], 'img', 35, 60, ['無急性腹部病灶', 'No acute abdominal pathology']),
    cta_abd: o(['腹部 CT 血管攝影', 'CT angiography abdomen'], 'img', 15, 30, ['腸繫膜血管通暢', 'Patent mesenteric vessels']),
    cta_chest: o(['胸部 CT 血管攝影(主動脈/肺動脈)', 'CT angiography chest (aorta/PA)'], 'img', 15, 30, ['無主動脈剝離,無肺栓塞', 'No aortic dissection; no pulmonary embolism']),
    /* 治療 */
    o2: o(['氧氣治療', 'Supplemental oxygen'], 'tx', 1, 0),
    bvm: o(['袋瓣罩輔助通氣+呼吸道維持', 'Bag-valve-mask ventilation + airway maneuvers'], 'tx', 1, 0),
    intubate: o(['氣管內插管', 'Endotracheal intubation'], 'tx', 8, 0),
    npo: o(['禁食(NPO)', 'Nothing by mouth (NPO)'], 'tx', 1, 0),
    fluids: o(['等張晶體液快速輸注', 'Isotonic crystalloid bolus'], 'tx', 5, 0, null, ['敗血性休克:30 mL/kg 於前 3 小時內(弱建議)', 'Septic shock: 30 mL/kg within the first 3 h (weak recommendation)'], 'R9'),
    pressor: o(['升壓劑(norepinephrine)', 'Vasopressor (norepinephrine)'], 'tx', 6, 0, null, ['目標 MAP ≥65 mmHg;起始劑量依院內規範', 'Target MAP ≥65 mmHg; starting dose per local protocol'], 'R9'),
    opioid: o(['靜脈鴉片類止痛(morphine/fentanyl)', 'IV opioid analgesia (morphine/fentanyl)'], 'tx', 4, 0, null, ['Morphine 0.05–0.1 mg/kg IV 滴定', 'Morphine 0.05–0.1 mg/kg IV, titrated'], 'R6'),
    apap_iv: o(['靜脈 acetaminophen', 'IV acetaminophen'], 'tx', 4, 0, null, ['1 g IV(<50 kg 依體重調整)', '1 g IV (weight-based dosing if <50 kg)'], 'R5'),
    ketorolac: o(['NSAID 止痛(ketorolac)', 'NSAID analgesia (ketorolac)'], 'tx', 4, 0, null, ['Ketorolac 15–30 mg IV;腎功能不全、出血風險者避免', 'Ketorolac 15–30 mg IV; avoid in renal impairment / bleeding risk'], 'R16'),
    abx: o(['經驗性廣效抗生素', 'Empiric broad-spectrum antibiotics'], 'tx', 8, 0, null, ['藥物選擇與劑量依院內抗生素指引及腎功能', 'Agent and dose per local antibiotic guidelines and renal function'], 'R9'),
    asa: o(['Aspirin 嚼服', 'Aspirin, chewed'], 'tx', 2, 0, null, ['162–325 mg 嚼服(非腸溶)', '162–325 mg chewed (non-enteric-coated)'], 'R3'),
    ticagrelor: o(['Ticagrelor 口服負荷劑量', 'Ticagrelor loading dose'], 'tx', 2, 0, null, ['180 mg 口服;之後 90 mg 每日兩次。顱內出血病史者禁用', '180 mg PO, then 90 mg twice daily. Contraindicated with prior intracranial hemorrhage'], 'R3'),
    prasugrel: o(['Prasugrel 口服負荷劑量', 'Prasugrel loading dose'], 'tx', 2, 0, null, ['60 mg 口服。曾中風或暫時性腦缺血者禁用;75 歲以上或體重 <60 kg 一般不建議', '60 mg PO. Contraindicated with prior stroke or TIA; generally not recommended at age 75 or over, or weight under 60 kg'], 'R3'),
    clopidogrel: o(['Clopidogrel(Plavix)口服負荷劑量', 'Clopidogrel (Plavix) loading dose'], 'tx', 2, 0, null, ['300–600 mg 口服(primary PCI 多用 600 mg);之後 75 mg 每日一次', '300–600 mg PO (600 mg usual for primary PCI), then 75 mg daily'], 'R3'),
    lysis: o(['靜脈血栓溶解(依神經內科決定)', 'IV thrombolysis (per neurology)'], 'tx', 6, 0, null, ['發病 4.5 小時內且無禁忌症:tenecteplase 0.25 mg/kg 單次靜脈推注(上限 25 mg;50–59 kg 15 mg、60–69 kg 17.5 mg、70–79 kg 20 mg、80–89 kg 22.5 mg、90 kg 以上 25 mg,未滿 50 kg 依體重計算),或 alteplase 0.9 mg/kg(10% 推注、其餘 60 分鐘輸注)。中風劑量與心肌梗塞劑量(0.5 mg/kg)不同;tenecteplase 與葡萄糖溶液不相容,也不可與 heparin 等藥物混合。禁忌症由神經內科確認', 'Within 4.5 hours of onset with no contraindication: tenecteplase 0.25 mg/kg as a single IV bolus (maximum 25 mg; 50–59 kg 15 mg, 60–69 kg 17.5 mg, 70–79 kg 20 mg, 80–89 kg 22.5 mg, 90 kg or more 25 mg, under 50 kg by weight), or alteplase 0.9 mg/kg (10% bolus, the rest over 60 minutes). The stroke dose differs from the myocardial infarction dose (0.5 mg/kg); tenecteplase is incompatible with glucose solutions and must not be mixed with other drugs such as heparin. Contraindications are confirmed by neurology'], 'R35'),
    ntg: o(['舌下 nitroglycerin', 'Sublingual nitroglycerin'], 'tx', 2, 0, null, ['0.4 mg SL;低血壓、右心室梗塞、近期 PDE5 抑制劑禁用', '0.4 mg SL; contraindicated in hypotension, RV infarction, or recent PDE5 inhibitor use'], 'R3'),
    heparin: o(['抗凝血劑(heparin)', 'Anticoagulation (heparin)'], 'tx', 5, 0, null, ['劑量依體重與院內規範', 'Weight-based per local protocol'], 'R3'),
    bb: o(['靜脈乙型阻斷劑(labetalol/esmolol)', 'IV beta-blocker (labetalol/esmolol)'], 'tx', 4, 0, null, ['主動脈剝離目標:心率 60–80、收縮壓 <120 mmHg', 'Aortic dissection targets: HR 60–80, SBP <120 mmHg'], 'R4'),
    dextrose: o(['靜脈葡萄糖(D50W)', 'IV dextrose (D50W)'], 'tx', 2, 0, null, ['D50W 25 g(50 mL)IV', 'D50W 25 g (50 mL) IV'], 'R7'),
    glucagon: o(['肌肉注射 glucagon', 'IM glucagon'], 'tx', 2, 0, null, ['1 mg IM/SC', '1 mg IM/SC'], 'R7'),
    oral_glu: o(['口服葡萄糖/含糖飲料', 'Oral glucose / sugary drink'], 'tx', 2, 0, null, ['15–20 g;僅限清醒可吞嚥者', '15–20 g; only if awake and able to swallow'], 'R7'),
    d10: o(['D10W 持續輸注+每小時血糖', 'D10W infusion + hourly glucose checks'], 'tx', 5, 0, null, ['輸注速率依血糖調整', 'Rate titrated to glucose'], 'R18'),
    meal: o(['清醒後給予含碳水化合物餐點', 'Carbohydrate meal once awake'], 'tx', 5, 0),
    naloxone: o(['Naloxone', 'Naloxone'], 'tx', 2, 0, null, ['0.04–0.4 mg IV 起始,滴定至呼吸恢復', '0.04–0.4 mg IV initially, titrate to adequate ventilation'], 'R8'),
    naloxone_inf: o(['Naloxone 持續輸注', 'Naloxone infusion'], 'tx', 6, 0, null, ['每小時約為有效喚醒劑量的 2/3', 'About two-thirds of the effective reversal dose per hour'], 'R18'),
    remove_patch: o(['移除皮膚貼片並清潔皮膚', 'Remove transdermal patches and clean skin'], 'tx', 1, 0),
    ca_gluc: o(['靜脈鈣劑(calcium gluconate 或 chloride)', 'IV calcium (calcium gluconate or chloride)'], 'tx', 3, 0, null, ['高血鉀:10% calcium gluconate 30 mL IV(輸注約 10 分鐘,依英國 MHRA 2023),或 10% calcium chloride 10 mL;兩者每 mL 含鈣量不同,不可等量互換。心電圖沒有改善,5–10 分鐘後可重複(R10)。鈣離子通道阻斷劑中毒(國內共識 R62):10% calcium gluconate 30–60 mL 於 10 分鐘(或 10% calcium chloride 10–20 mL 於 5–10 分鐘),每 10 分鐘可重複約 3–5 次,必要時以 0.6–1.2 mL/kg/h 滴注。乙型阻斷劑/鈣離子通道阻斷劑(AHA 2025 表 4,R33):calcium gluconate 6000 mg(10% 溶液 60 mL)或 calcium chloride 2000 mg(20 mL),之後 calcium gluconate 60–120 mg/kg/h;游離鈣不超過正常上限 1.5–2 倍', 'Hyperkalemia: 10% calcium gluconate 30 mL IV (over about 10 minutes, per UK MHRA 2023) or 10% calcium chloride 10 mL; they differ in calcium per mL, so do not swap them volume for volume. If the ECG has not improved, may repeat in 5–10 min (R10). Calcium channel blocker poisoning (Taiwan consensus R62): 10% calcium gluconate 30–60 mL over 10 minutes (or 10% calcium chloride 10–20 mL over 5–10 minutes), repeated every 10 minutes about 3–5 times, then 0.6–1.2 mL/kg/h if needed. Beta-blocker or calcium channel blocker poisoning (AHA 2025 Table 4, R33): calcium gluconate 6000 mg (60 mL of 10%) or calcium chloride 2000 mg (20 mL), then calcium gluconate 60–120 mg/kg/h; keep ionized calcium below 1.5–2 times the upper limit of normal'], 'R10'),
    insulin_glu: o(['Regular insulin + 葡萄糖', 'Regular insulin + dextrose'], 'tx', 4, 0, null, ['Regular insulin 5–10 U IV + 葡萄糖 25 g;之後監測血糖', 'Regular insulin 5–10 U IV + dextrose 25 g; monitor glucose'], 'R10'),
    neb: o(['支氣管擴張劑吸入(SABA±ipratropium)', 'Nebulized bronchodilator (SABA±ipratropium)'], 'tx', 3, 0, null, ['Salbutamol 2.5–5 mg nebulized', 'Salbutamol 2.5–5 mg nebulized'], 'R15'),
    steroid: o(['全身性類固醇', 'Systemic corticosteroid'], 'tx', 3, 0, null, ['Prednisolone 40–50 mg PO 或等效劑量', 'Prednisolone 40–50 mg PO or equivalent'], 'R15')
  };
  OC.ORD_GROUPS = [
    ['bed', ['床邊檢查', 'Bedside tests']], ['ecg', ['心電圖', 'ECG']], ['mon', ['監測', 'Monitoring']],
    ['lab', ['抽血/檢體', 'Labs']], ['img', ['影像', 'Imaging']], ['tx', ['治療', 'Treatment']]
  ];

  /* 理學檢查目錄 */
  OC.PE = {
    gen: { n: ['整體外觀', 'General appearance'], nl: ['外觀無急性病容', 'No acute distress'] },
    heent: { n: ['頭頸/瞳孔', 'Head, neck & pupils'], nl: ['頭部無外傷,瞳孔等大 3 mm、對光有反應', 'Atraumatic; pupils equal 3 mm, reactive'] },
    chest: { n: ['胸部/呼吸音', 'Chest & breath sounds'], nl: ['呼吸音清晰對稱,無囉音或喘鳴', 'Clear, symmetric breath sounds; no rales or wheeze'] },
    heart: { n: ['心臟聽診', 'Heart'], nl: ['心律規則,無雜音', 'Regular rhythm, no murmur'] },
    abd: { n: ['腹部', 'Abdomen'], nl: ['腹部柔軟,無壓痛、反彈痛或肌肉防禦', 'Soft, non-tender, no rebound or guarding'] },
    back: { n: ['背部/腰部敲痛', 'Back / CVA tenderness'], nl: ['雙側腎區無敲痛', 'No CVA tenderness'] },
    gu: { n: ['鼠蹊/外生殖器', 'Groin / external genitalia'], nl: ['無疝氣、無腫脹或壓痛', 'No hernia, swelling or tenderness'] },
    ext: { n: ['四肢/周邊脈搏/雙臂血壓', 'Extremities, pulses & bilateral arm BP'], nl: ['四肢溫暖,脈搏對稱,無水腫;雙臂血壓相近', 'Warm, symmetric pulses, no edema; arm BPs similar'] },
    neuro: { n: ['神經學檢查', 'Neurological exam'], nl: ['意識清楚,四肢肌力對稱,無局部神經學缺損', 'Alert; symmetric strength; no focal deficit'] },
    skin: { n: ['皮膚', 'Skin'], nl: ['無皮疹、無黃疸、無針孔或貼片', 'No rash, jaundice, needle marks or patches'] }
  };

  OC.DX = {
    appendicitis: ['急性闌尾炎', 'Acute appendicitis'], cholecystitis: ['急性膽囊炎', 'Acute cholecystitis'],
    cholangitis: ['急性膽管炎', 'Acute cholangitis'], ectopic: ['子宮外孕', 'Ectopic pregnancy'],
    mesenteric: ['急性腸繫膜缺血', 'Acute mesenteric ischemia'], sbo: ['腸阻塞', 'Bowel obstruction'],
    pancreatitis: ['急性胰臟炎', 'Acute pancreatitis'], perf: ['消化性潰瘍穿孔', 'Perforated peptic ulcer'],
    age: ['急性腸胃炎', 'Acute gastroenteritis'], stone: ['輸尿管結石', 'Ureteral stone'],
    torsion: ['卵巢/睪丸扭轉', 'Ovarian / testicular torsion'], pid: ['骨盆腔發炎', 'Pelvic inflammatory disease'],
    constip: ['便秘', 'Constipation'], aaa: ['腹主動脈瘤破裂', 'Ruptured abdominal aortic aneurysm'],
    s_abd: ['急性腹症,病因待影像/會診確認', 'Acute abdomen, cause pending imaging/consult'],
    s_ruq: ['右上腹痛,膽道疾病待查', 'RUQ pain, biliary disease to be confirmed'],
    s_preg: ['育齡女性下腹痛,須先排除懷孕相關急症', 'Lower abdominal pain in a woman of childbearing age; pregnancy-related emergency not excluded'],
    stemi: ['ST 段上升心肌梗塞(STEMI)', 'ST-elevation myocardial infarction (STEMI)'],
    nstemi: ['非 ST 段上升急性冠心症(NSTE-ACS)', 'Non-ST-elevation ACS (NSTE-ACS)'],
    dissection: ['急性主動脈剝離', 'Acute aortic dissection'], pe: ['肺栓塞', 'Pulmonary embolism'],
    ptx: ['氣胸', 'Pneumothorax'], pericarditis: ['心包膜炎', 'Pericarditis'], gerd: ['胃食道逆流', 'GERD'],
    msk: ['肌肉骨骼性胸痛', 'Musculoskeletal chest pain'], pneumonia: ['肺炎', 'Pneumonia'], anxiety: ['焦慮/過度換氣', 'Anxiety / hyperventilation'],
    s_acs: ['疑似急性冠心症,待系列 ECG/troponin', 'Suspected ACS, serial ECG/troponin pending'],
    s_cp: ['高風險胸痛,須排除主動脈與肺血管急症', 'High-risk chest pain; aortic and pulmonary vascular emergencies not excluded'],
    hypo_su: ['磺醯脲類藥物相關低血糖', 'Sulfonylurea-associated hypoglycemia'],
    hypo: ['低血糖,原因待查', 'Hypoglycemia, cause undetermined'],
    opioid: ['鴉片類中毒合併呼吸抑制', 'Opioid toxicity with respiratory depression'],
    bzd: ['鎮靜安眠藥過量', 'Sedative-hypnotic overdose'], sepsis: ['敗血症/敗血性休克', 'Sepsis / septic shock'],
    stroke: ['急性缺血性腦中風', 'Acute ischemic stroke'], ich: ['顱內出血', 'Intracranial hemorrhage'],
    dka: ['高血糖急症(DKA/HHS)', 'Hyperglycemic crisis (DKA/HHS)'], alcohol: ['酒精中毒', 'Alcohol intoxication'],
    seizure: ['癲癇發作後狀態', 'Post-ictal state'], uremia: ['尿毒性腦病變', 'Uremic encephalopathy'],
    s_ams: ['意識改變,病因待查', 'Altered mental status, cause undetermined'],
    s_tox: ['疑似中毒症候群,藥物待確認', 'Suspected toxidrome, agent to be confirmed'],
    hyperk: ['高血鉀合併心電圖變化', 'Hyperkalemia with ECG changes'], weak: ['全身無力,原因待查', 'Generalized weakness, cause undetermined'],
    asthma: ['氣喘急性發作', 'Acute asthma exacerbation'], pyelo: ['急性腎盂腎炎', 'Acute pyelonephritis']
  };

  OC.SVC = {
    gs: ['一般外科', 'General surgery'], cv: ['心臟內科(導管室)', 'Cardiology (cath lab)'],
    cvs: ['心臟血管外科', 'Cardiovascular surgery'], obgyn: ['婦產科', 'OB/GYN'], neuro: ['神經內科', 'Neurology'],
    icu: ['加護病房團隊', 'ICU team'], nephro: ['腎臟科', 'Nephrology'], tox: ['臨床毒物科', 'Clinical toxicology'], med: ['內科住院團隊', 'Medicine admitting team']
  };
  OC.URG = { emergent: [['緊急(立即)', 'Emergent (now)'], 5], urgent: [['急件(30 分內)', 'Urgent (within 30 min)'], 15], routine: [['一般', 'Routine'], 40] };
  /* 動向;wait = 決定後到實際轉出的等待(分) */
  OC.DISPO = {
    home: { n: ['返家', 'Discharge home'], wait: 10 }, obs: { n: ['急診留觀', 'ED observation'], wait: 0 },
    ward: { n: ['一般病房', 'General ward'], wait: 120 }, icu: { n: ['加護病房', 'ICU'], wait: 60 },
    proc: { n: ['手術/緊急處置', 'OR / emergency procedure'], wait: 20 }, transfer: { n: ['轉院', 'Transfer'], wait: 90 }
  };
  OC.RESP = {
    improved: ['已完全改善,原問題解決', 'Fully improved; problem resolved'],
    partial: ['部分改善,仍有未解決的風險或徵象', 'Partly improved; unresolved risk or signs remain'],
    worse: ['未改善或惡化', 'Not improved or worsening'],
    na: ['尚未評估治療反應', 'Response not yet assessed']
  };
  OC.TTAS = {
    1: [['復甦急救', 'Resuscitation'], 0], 2: [['危急', 'Emergent'], 10], 3: [['緊急', 'Urgent'], 30],
    4: [['次緊急', 'Less urgent'], 60], 5: [['非緊急', 'Non-urgent'], 120]
  };
  OC.SRC = {
    pt: ['病人', 'Patient'], fam: ['家屬', 'Family'], emt: ['救護技術員', 'EMT'], chart: ['病歷/用藥/過敏', 'Chart / meds / allergies'], res: ['報告的學員', 'Reporting trainee']
  };
  /* 貫穿白班與夜班的固定同事(虛構人物) */
  OC.MATE = { n: ['姿姊', 'Hook'], role: ['花班護理師(12:00–24:00)', 'Swing-shift nurse (12:00–24:00)'] };
  OC.RANKS = {
    clerk: ['Clerk｜臨床實習醫學生', 'Clerk | Medical student'], pgy: ['PGY｜畢業後一般醫學訓練醫師', 'PGY | Postgraduate-year physician'],
    r: ['R｜急診住院醫師', 'R | EM resident'], vs: ['VS｜急診主治醫師', 'VS | EM attending'], done: ['VS｜已完成首章', 'VS | Chapter one complete']
  };
})();
