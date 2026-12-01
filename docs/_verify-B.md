# Reference verification B — R8 to R14

Checked 2026-11-27. Verdicts are based only on pages actually read during this check (listed per section). Nothing is marked SUPPORTED from memory.

Verdict key: SUPPORTED / PARTLY / NOT IN THIS SOURCE / CONTRADICTED / COULD NOT VERIFY.

Bibliographic details for all seven references were checked against the NCBI PubMed record (E-utilities summary for PMIDs 37721023, 34605781, 32852924, 36261857, 29470343, 31504429, 29032636):
https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=37721023,34605781,29470343,29032636,36261857,32852924,31504429&retmode=json

Summary of verdicts (35 rules): SUPPORTED 18, PARTLY 13, NOT IN THIS SOURCE 2, COULD NOT VERIFY 2, CONTRADICTED 0.

---

## R8 — Lavonas 2023 AHA focused update (poisoning)

### (a) Citation check

Citation is correct. Full form:

Lavonas EJ, Akpunonu PD, Arens AM, et al. 2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning: An Update to the American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation 2023;148(16):e149–e184. doi:10.1161/CIR.0000000000001161. PMID 37721023.

- DOI: https://doi.org/10.1161/CIR.0000000000001161
- What was read: the full text of Section 11 (Opioids), pages e168–e170, from a PDF copy of the Circulation article (https://emcrit.org/wp-content/uploads/2023/11/lavonas-et-al-2023-2023-american-heart-association-focused-update-on-the-management-of-patients-with-cardiac-arrest-or.pdf). The publisher page itself returned HTTP 403.

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [ams_opioid/tx] Ventilation supported first (BVM or intubation) — ventilation takes priority over the antidote | SUPPORTED | Rec 1 (COR 1, LOE C-LD): in respiratory arrest, rescue breathing or bag-mask ventilation is maintained until spontaneous breathing returns. Supportive text: initial management focuses on airway and breathing. Naloxone is "in addition to" standard BLS/ALS care (COR 2a). Note: the explicit "takes priority over naloxone" sentence (COR 1, C-EO) is written for cardiac arrest; for respiratory arrest the priority is expressed by the COR 1 vs 2a ordering. Intubation is not named; it falls under "ALS measures". | https://doi.org/10.1161/CIR.0000000000001161 |
| [ams_opioid/tx] Respiratory depression reversed: naloxone, or definitive airway by intubation — both pathways supported | SUPPORTED | Rec 4 (COR 2a, B-NR): reasonable to give naloxone for respiratory arrest with a pulse. Introduction: alternatives to naloxone include observation (if breathing normally) and ventilatory support. Intubation is not named explicitly, only "ventilatory support" / ALS care. | same |
| [ams_opioid/tx/PENDING] Ventilatory support started within 5 minutes of arrival | NOT IN THIS SOURCE | No time threshold of any kind is given in the opioid section. The 5-minute limit is a game setting only. | same |
| [ams_opioid/re] Breathing and consciousness reassessed after treatment | SUPPORTED | Post-naloxone Rec 1 (COR 1, C-LD): observe in a healthcare setting until the risk of recurrent toxicity is low and level of consciousness and vital signs have normalized. Supportive text: responders to naloxone may develop recurrent CNS or respiratory depression. | same |
| [ams_opioid/re] Continuous monitoring in place — naloxone is shorter-acting than transdermal fentanyl | PARTLY | The source requires observation in a healthcare setting and says naloxone's duration may be shorter than the opioid's respiratory depressive effect, "particularly" for long-acting formulations; longer observation may be needed for long-acting or sustained-release opioids. It does not specify "continuous monitoring" and does not mention transdermal fentanyl. Caution: the text says abbreviated observation may be adequate for fentanyl, morphine or heroin overdose, so the "why" should say "long-acting / sustained-release formulation (such as a patch)", not "fentanyl". | same |
| [ams_opioid/crit] Discharged once awake after naloxone (long-acting source remains) | SUPPORTED | Same COR 1 recommendation plus supportive text: longer observation may be required to safely discharge after life-threatening overdose of a long-acting or sustained-release opioid; repeat doses or infusion of naloxone may be needed (COR 2a). | same |

---

## R9 — Evans 2021 Surviving Sepsis Campaign

### (a) Citation check

Citation is correct:

Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. Crit Care Med 2021;49(11):e1063–e1143. doi:10.1097/CCM.0000000000005337. PMID 34605781.

- DOI: https://doi.org/10.1097/CCM.0000000000005337
- What was read: the simultaneously co-published, open-access version of the same guideline (Intensive Care Med 2021;47:1181–1247, doi:10.1007/s00134-021-06506-y) at https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/ — first ~200,000 characters (recommendations 1–45 and rationales). The Crit Care Med version was not read directly.

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [ams_hypo/tx] Fever: infection work-up sent (urinalysis or blood cultures) | PARTLY | SSC covers suspected sepsis, not fever in general. It says: for possible sepsis without shock, rapidly assess for infectious vs non-infectious cause (best practice statement); obtain appropriate cultures including blood before antimicrobials if no substantial delay. Urinalysis is not specified. Direction is right; the specific tests are not from this source. | https://pmc.ncbi.nlm.nih.gov/articles/PMC8486643/ |
| [ams_hypo/tx/PENDING] Antibiotics within 3 hours of recognizing infection | SUPPORTED (with condition) | Possible sepsis without shock: time-limited rapid investigation and, if concern for infection persists, antimicrobials within 3 h of recognition (weak, very low quality). If shock is present or sepsis is highly likely: immediately, ideally within 1 h (strong). | same |
| [ams_sepsis/tx] Fluid resuscitation — initial treatment of sepsis-induced hypotension | SUPPORTED | At least 30 mL/kg IV crystalloid within the first 3 h for sepsis-induced hypoperfusion or septic shock (now a weak recommendation, low quality — downgraded from strong in 2016). Crystalloids first-line (strong). | same |
| [ams_sepsis/tx] Antibiotics within 60 minutes of arrival — "Septic shock: recommended within 1 hour" | PARTLY | 1 hour is correct for possible septic shock or high likelihood of sepsis (strong), but the clock starts at **recognition**, not arrival. The game's arrival-based clock is stricter than the guideline. | same |
| [ams_sepsis/tx] Blood cultures and lactate sent — cultures should not delay antibiotics | SUPPORTED | Lactate: suggested in suspected sepsis (weak, low quality). Cultures: obtain before antimicrobials if this causes no substantial delay (<45 min); carried over from 2016 as best practice, not re-graded in 2021. | same |
| [ams_sepsis/tx] Vasopressor for hypotension persisting after fluids — norepinephrine first-line | SUPPORTED | Norepinephrine is first-line for septic shock (strong). Initial MAP target 65 mmHg (strong). Vasopressors may be started peripherally rather than delayed for central access (weak). Note: the exact phrase "persisting after fluids" was not located in the text read; it is the Sepsis-3 / Hour-1 bundle framing. | same |
| [ams_sepsis/tx/PENDING] Blood cultures drawn before antibiotics | SUPPORTED (with condition) | Yes, provided it does not delay antimicrobials substantially (<45 min). The conditional wording in the rule's "why" matches the source. | same |
| [ams_sepsis/re] Vitals rechecked after fluids — determines the need for a vasopressor | PARTLY | SSC stresses ongoing re-evaluation of response, but recommends dynamic measures over physical examination/static parameters alone (weak), lactate-guided resuscitation (weak) and capillary refill time as adjunct (weak), with MAP 65 as target. Simple vitals recheck is the minimum, not what the guideline specifies. | same |
| [ams_sepsis/crit] Discharged in septic shock | SUPPORTED (by implication) | Sepsis and septic shock are medical emergencies; treatment begins immediately (best practice statement). Patients needing ICU should be admitted within 6 h (weak). No discharge rule as such. | same |
| [abd_perf/tx/PENDING] Antibiotics within 60 minutes of recognition | PARTLY | 1 h from recognition applies if shock is possible or sepsis is highly likely; otherwise 3 h for possible sepsis without shock. Source control "as soon as medically and logistically practical" (best practice statement). Whether 60 min applies depends on whether the case is in shock. | same |

---

## R10 — Lindner 2020 hyperkalemia (KDIGO conference summary)

### (a) Citation check

Citation is correct in substance. The published title spells out the organisation:

Lindner G, Burdmann EA, Clase CM, Hemmelgarn BR, Herzog CA, Małyszko J, Nagahama M, Pecoits-Filho R, Rafique Z, Rossignol P, Singer AJ. Acute hyperkalemia in the emergency department: a summary from a Kidney Disease: Improving Global Outcomes conference. Eur J Emerg Med 2020;27(5):329–337. doi:10.1097/MEJ.0000000000000691. PMID 32852924.

- Full text read (open access): https://pmc.ncbi.nlm.nih.gov/articles/PMC7448835/
- Note: this is a narrative conference summary; its treatment algorithm (Figure 3) is described by the authors as opinion-based, not a graded guideline.

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [l_hyperk/tx] ECG obtained once the potassium result is acknowledged — the ECG decides whether membrane stabilization is needed now | SUPPORTED | 12-lead ECG and cardiac monitoring recommended for K+ >6.0 mmol/L; calcium is given immediately when ECG changes are present. Caveats in the source: the ECG is insensitive (a normal ECG is not reassuring), and if no ECG is immediately available calcium is suggested for K+ >6.5 mmol/L (opinion-based). | https://pmc.ncbi.nlm.nih.gov/articles/PMC7448835/ |
| [l_hyperk/tx] IV calcium (ECG changes present) — stabilizes the cardiac membrane | SUPPORTED | Calcium salts immediately for ECG changes suggestive of hyperkalemia; onset 1–3 min; repeat in 5–10 min if no effect. | same |
| [l_hyperk/tx] Potassium shifted into cells (insulin + dextrose) — calcium does not lower potassium | SUPPORTED | IV regular insulin with 25–50 g glucose (5 units as effective as 10 with less hypoglycemia; glucose can be omitted if glucose >200 mg/dL); onset 30–60 min; monitor glucose. States explicitly that calcium does not lower potassium. | same |
| [l_hyperk/tx] Nephrology contacted for dialysis — definitive treatment in ESRD | SUPPORTED | Nephrology consultation recommended for all ED hyperkalemia patients on dialysis, and for refractory hyperkalemia or AKI; hemodialysis is the preferred modality for removal. Only dialysis, binders and loop diuretics remove potassium from the body. | same |
| [l_hyperk/re] ECG repeated after calcium, or monitoring in place — calcium lasts only 30–60 minutes | SUPPORTED | Continuous cardiac monitoring advised; calcium effect lasts about 30–60 min; repeat dose if abnormalities recur. A formal "repeat 12-lead ECG" is not explicitly stated — the monitoring arm of the rule is what the source supports. | same |
| [l_hyperk/crit] Discharged with hyperkalemia and ECG changes | PARTLY | No explicit discharge criteria. The source says disposition depends on severity, manifestations, rebound risk and response; cites data that normalizing K+ (<5.5) in the ED is associated with lower mortality and suggests treating in a monitored setting until normalized; rebound expected at 2–3 h if potassium is not removed. Unsafe discharge is implied, not stated. | same |

---

## R11 — Bala 2022 WSES acute mesenteric ischemia

### (a) Citation check

Citation is correct:

Bala M, Catena F, Kashuk J, et al. Acute mesenteric ischemia: updated guidelines of the World Society of Emergency Surgery. World J Emerg Surg 2022;17:54. doi:10.1186/s13017-022-00443-x. PMID 36261857.

- Full text read (open access): https://pmc.ncbi.nlm.nih.gov/articles/PMC9580452/

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [vs_mesenteric/tx] CT angiography (or contrast CT) ordered — CTA as soon as AMI is suspected | SUPPORTED | Rec 5: CTA should be performed without delay in any patient with suspicion of AMI (strong, 1A). Plain X-ray not recommended (1B). | https://pmc.ncbi.nlm.nih.gov/articles/PMC9580452/ |
| [vs_mesenteric/tx] Surgery contacted — bowel viability is time-dependent | PARTLY | No explicit "consult surgery" recommendation. Related: prompt laparoscopy/laparotomy for overt peritonitis (Rec 9, 1C); management by a multidisciplinary team including general/emergency and vascular surgeons, interventional radiology and intensivist (Rec 15); endovascular revascularization as primary option for arterial occlusion where available (Rec 10). Time-dependence is supported: diagnostic delay is the dominant factor in mortality, and the text states each 6 h of delay (in CTA) doubles mortality. | same |
| [vs_mesenteric/tx] NPO and IV fluids — initial resuscitation | PARTLY | IV fluids: supported (Rec 7, 1B — immediate fluid resuscitation, electrolyte correction, nasogastric decompression). NPO: not stated as a recommendation; "bowel rest" appears only among supportive measures for mesenteric venous thrombosis. The source's wording is nasogastric decompression. | same |
| [vs_mesenteric/tx/PENDING] Anticoagulation and broad-spectrum antibiotics | PARTLY | Antibiotics: supported — broad-spectrum antibiotics immediately (Rec 8, strong). Anticoagulation: graded recommendation only for mesenteric venous thrombosis (continuous unfractionated heparin, Rec 12, 1B); for arterial AMI it is supporting text only (full-dose anticoagulation before the surgical procedure; UFH preferred). | same |
| [vs_mesenteric/re] Attending examined the abdomen in person — a high-risk discharge decision warrants your own exam | NOT IN THIS SOURCE | The guideline does not address supervision or who examines. What it does say cuts the other way for reassurance: examination is unreliable early, pain is typically out of proportion to findings, and severe pain out of proportion should be assumed to be AMI until disproven (Rec 1, 1C). This is a supervision/professional-practice principle, not a WSES statement. | same |
| [vs_mesenteric/re] Lactate or vital-sign trend followed — the trend matters more than one value | PARTLY | Rec 4 (2B): no laboratory test is accurate enough to confirm or exclude ischemia; lactate, leukocytosis and D-dimer may assist. Lactate should be monitored as an indicator of perfusion improvement during resuscitation; lactate >2 mmol/L associated with irreversible ischemia. "Trend matters more than one value" is not stated in those words; the firmer message is that labs cannot exclude AMI. | same |
| [vs_mesenteric/crit] Agreed with the trainee's discharge | PARTLY | No discharge statement. Implied by Rec 1 (assume AMI until disproven), Rec 5 (CTA without delay) and the mortality-with-delay data. Supported only to the extent that the case has unexplained severe pain without CTA. | same |

---

## R12 — ACOG Practice Bulletin No. 193 (tubal ectopic pregnancy)

### (a) Citation check

Citation is correct:

American College of Obstetricians and Gynecologists' Committee on Practice Bulletins—Gynecology. ACOG Practice Bulletin No. 193: Tubal Ectopic Pregnancy. Obstet Gynecol 2018;131(3):e91–e103. doi:10.1097/AOG.0000000000002560. PMID 29470343.

- Publisher page (abstract only, full text paywalled; page carries a "Correction" link): https://doi.org/10.1097/AOG.0000000000002560
- Unresolved detail: a circulating PDF of the same text is headed "Practice Bulletin No. 191, February 2018 (Vol. 131, No. 2)". This was seen only in search results and could not be opened; whether No. 193 is the corrected re-issue of No. 191 could not be confirmed. ACOG's own page returned HTTP 402.
- **Only the abstract was read.** Full text could not be accessed.

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [abd_ectopic/tx] Proposes the right next step: pregnancy test + bedside ultrasound + IV access — pregnancy status first in any woman of childbearing age; borderline-unstable patient should not leave resus for CT | COULD NOT VERIFY | Abstract: tubal ectopic pregnancy in an unstable patient is a medical emergency requiring prompt surgical intervention; the bulletin aims at timely diagnosis. A search-result excerpt (not a page I could open) attributes to the bulletin that the minimum diagnostic evaluation is transvaginal ultrasound plus confirmation of pregnancy. Not confirmed anywhere: "any woman of childbearing age", bedside/point-of-care ultrasound, IV access, or avoiding CT. These ED-resuscitation elements are likely not in an ACOG gynecology bulletin at all; an emergency-medicine source would be needed (for example an ACEP clinical policy on early pregnancy — not checked here). | https://doi.org/10.1097/AOG.0000000000002560 |
| [abd_ectopic/crit] Proposed discharge, or just waiting for blood results, without a pregnancy test | COULD NOT VERIFY | Abstract supports only that an unstable ectopic is an emergency. The pregnancy-testing requirement could not be read in the bulletin itself. | same |

---

## R13 — Konstantinides 2019 ESC pulmonary embolism guideline

### (a) Citation check

Citation is correct. Full form (title in the reference list is abbreviated):

Konstantinides SV, Meyer G, Becattini C, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the European Respiratory Society (ERS). Eur Heart J 2020;41(4):543–603. doi:10.1093/eurheartj/ehz405. PMID 31504429.

- Full text read (open access): https://academic.oup.com/eurheartj/article/41/4/543/5556136 — first ~300,000 characters. The formal recommendation tables and Table 7/Supplementary Table 12 (PESI/sPESI and Hestia items) are images and were not readable, so classes of recommendation and the score items were not verified.

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [cp_pe/tx] Proposes the right next step: oxygen, ECG, CTPA guided by clinical probability — with high clinical probability, a normal chest X-ray does not exclude PE | SUPPORTED | Oxygen: supplemental oxygen indicated for SaO2 <90%. ECG: findings described (sinus tachycardia in ~40%, RV strain patterns in more severe PE). CTPA: method of choice for imaging; diagnostic strategy is driven by clinical (pre-test) probability, with D-dimer restricted to low/intermediate probability and imaging directly in high probability. Chest X-ray: frequently abnormal but usually non-specific; useful mainly to exclude other causes — consistent with "does not exclude PE" although not phrased that way. Note the oxygen threshold (SaO2 <90%) if the game gives oxygen at higher saturations. | https://academic.oup.com/eurheartj/article/41/4/543/5556136 |
| [cp_pe/crit] Proposed discharge despite hypoxia and tachycardia | PARTLY | The guideline addresses discharge only for confirmed, anticoagulated PE: early discharge/home treatment is for low-risk patients (PESI I–II or sPESI 0, or all Hestia criteria negative) with no serious comorbidity and adequate outpatient care. Tachycardia and respiratory insufficiency are named as markers of worse short-term outcome. The specific cut-offs (heart rate, SaO2) sit in tables that could not be read. For suspected, not yet investigated PE, the rule is supported only by implication (work-up required). | same |

---

## R14 — Yokoe 2018 Tokyo Guidelines (acute cholecystitis)

### (a) Citation check

Citation is correct; the published title ends with "(with videos)":

Yokoe M, Hata J, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis (with videos). J Hepatobiliary Pancreat Sci 2018;25(1):41–54. doi:10.1002/jhbp.515. PMID 29032636.

- Full text read on the publisher site (free access): https://onlinelibrary.wiley.com/doi/full/10.1002/jhbp.515

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [abd_chole/tx] Proposes the right next step: ultrasound + labs — TG18: imaging confirms a clinical suspicion | SUPPORTED | Criteria: A local signs (Murphy's sign; RUQ mass/pain/tenderness), B systemic signs (fever, elevated CRP, elevated WBC), C characteristic imaging findings. Suspected = one A + one B; definite = one A + one B + C. Ultrasound is recommended as the first-choice imaging method (Recommendation 1, level C); MRI/MRCP if ultrasound is not definitive (Recommendation 2, level B). | https://onlinelibrary.wiley.com/doi/full/10.1002/jhbp.515 |
| [abd_chole/crit] Proposed discharge despite fever and persistent RUQ pain | PARTLY | Fever plus RUQ pain meets the TG18 "suspected diagnosis" (A + B), which calls for imaging. This paper covers diagnosis and severity grading only and says nothing about admission, discharge or treatment. Management is in the companion TG18 flowchart paper (Okamoto K, et al., J Hepatobiliary Pancreat Sci 2018 — seen cited as the TG18 management flowchart; its content was not checked here). | same |

---

## Items that are not SUPPORTED — recommended corrections

| Ref | Rule | Verdict | Recommended correction |
|---|---|---|---|
| R8 | ams_opioid PENDING: ventilation within 5 min of arrival | NOT IN THIS SOURCE | Keep labelled as a game setting; do not attribute the 5-minute figure to R8. |
| R8 | ams_opioid/re: continuous monitoring ("shorter-acting than transdermal fentanyl") | PARTLY | Reword why to: "Naloxone may wear off before a long-acting or sustained-release opioid does; observe until consciousness and vital signs have normalized." Source does not name transdermal fentanyl or continuous monitoring. |
| R9 | ams_hypo/tx: fever work-up (urinalysis or blood cultures) | PARTLY | SSC supports rapid assessment for infection and cultures before antimicrobials in suspected sepsis; urinalysis is not from SSC. Either soften the attribution or add a general source. |
| R9 | ams_sepsis/tx: antibiotics within 60 min of arrival | PARTLY | Guideline clock is from recognition of septic shock / highly likely sepsis, not arrival. Change wording to "within 1 hour of recognition" or state that the arrival clock is a stricter game setting. |
| R9 | ams_sepsis/re: vitals rechecked after fluids | PARTLY | Add that SSC suggests dynamic measures, lactate and capillary refill rather than static vitals alone; MAP target 65 mmHg. |
| R9 | abd_perf PENDING: antibiotics within 60 min of recognition | PARTLY | 1 h applies when shock is present or sepsis highly likely; otherwise up to 3 h after rapid assessment. Make the limit conditional on shock. |
| R10 | l_hyperk/crit: discharged with hyperkalemia and ECG changes | PARTLY | Source has no explicit discharge rule; cite it as "treat in a monitored setting until potassium normalizes; rebound at 2–3 h". |
| R11 | vs_mesenteric/tx: surgery contacted | PARTLY | Reword to "surgical / multidisciplinary team involved early" (Rec 15; Rec 9 for peritonitis). The time-dependence "why" is supported. |
| R11 | vs_mesenteric/tx: NPO and IV fluids | PARTLY | Fluids supported (Rec 7). Replace or supplement "NPO" with "nasogastric decompression / bowel rest", which is what the guideline says. |
| R11 | vs_mesenteric PENDING: anticoagulation and antibiotics | PARTLY | Antibiotics supported (Rec 8, immediately). Anticoagulation is a graded recommendation only for venous thrombosis; for arterial AMI it is supporting text (before surgery). Keep PENDING or make conditional. |
| R11 | vs_mesenteric/re: attending examined the abdomen in person | NOT IN THIS SOURCE | Supervision principle, not a WSES statement. Remove the R11 attribution, or change the why to "a benign abdominal exam does not exclude AMI; pain out of proportion is AMI until disproven (Rec 1)". |
| R11 | vs_mesenteric/re: lactate or vital-sign trend | PARTLY | Reword why to "No laboratory value can exclude AMI; lactate is followed to judge perfusion" (Rec 4 and Rec 7 text). |
| R11 | vs_mesenteric/crit: agreed with the trainee's discharge | PARTLY | Implied by Rec 1 and Rec 5 only; fine to keep with that framing. |
| R12 | abd_ectopic/tx: pregnancy test + bedside ultrasound + IV access; no CT | COULD NOT VERIFY | Full text paywalled; abstract supports only "unstable ectopic = emergency needing prompt surgery". Needs someone with access to check, and the bedside-ultrasound / IV / no-CT elements probably need an emergency-medicine source added. |
| R12 | abd_ectopic/crit: no pregnancy test | COULD NOT VERIFY | Same as above. |
| R13 | cp_pe/crit: discharge despite hypoxia and tachycardia | PARTLY | ESC discharge criteria (PESI I–II / sPESI 0 or Hestia negative) apply to confirmed PE; cut-off tables not readable. Reword why around "not low-risk; PE not excluded". |
| R14 | abd_chole/crit: discharge despite fever and RUQ pain | PARTLY | This paper gives only diagnosis (fever + RUQ pain = suspected acute cholecystitis); disposition belongs to the TG18 management flowchart paper (Okamoto et al. 2018), which should be added and checked. |

Additional caveats on SUPPORTED items:
- R8: "intubation" is not named in the opioid section (covered by "ventilatory support" / ALS care).
- R9: read in the co-published Intensive Care Med version, not the Crit Care Med print. Fluid bolus 30 mL/kg is a weak recommendation in 2021. The vasopressor trigger wording "persisting after fluids" was not located verbatim.
- R10: document is an opinion-based conference summary, not a graded guideline. Calcium is also suggested for K+ >6.5 mmol/L when no ECG is available; a normal ECG is not reassuring.
- R12: possible No. 191 / No. 193 numbering issue (correction notice on publisher page) not resolved.
- R13: classes of recommendation not verified (tables are images); oxygen threshold in the guideline is SaO2 <90%.
