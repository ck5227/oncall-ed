# Reference verification A — R1 to R7

Checked 2026-11-27. Verdicts: SUPPORTED / PARTLY / NOT IN THIS SOURCE / CONTRADICTED / COULD NOT VERIFY.

## How each source was read

| Ref | What was actually read | Limit |
|---|---|---|
| R1 | Europe PMC record (metadata + abstract) for the EMJ paper; Ministry of Health and Welfare web page on the five-level triage standard | Abstract only for the paper; the official announcement document itself (文號) was not located |
| R2 | Full text of the JACC co-publication (identical guideline text, doi 10.1016/j.jacc.2021.07.053), PDF converted to text and searched; Circulation citation confirmed via Europe PMC | Circulation site itself returned 403; the Circulation and JACC versions are the same co-published document |
| R3 | Full text of the JACC co-publication (doi 10.1016/j.jacc.2024.11.009), PDF converted to text and searched; Circulation citation confirmed via Europe PMC | Same as above |
| R4 | Full text on PubMed Central (PMC9860464), Section 7 "Acute Aortic Syndromes" read in chunks through a summarising fetch tool | Read via a summariser, not line by line; negative findings ("not found") are less certain than positive ones |
| R5 | Full text on PubMed Central (PMC7386163), first ~200,000 of 384,000 characters (statements, recommendations, topics 1–7 start) via summarising fetch | Last ~48% (mostly later discussion and references) not read |
| R6 | Europe PMC abstract and the Cochrane plain-language summary page | Abstract/summary only; full review not read |
| R7 | Full text on PubMed Central (PMC11635034); body text read, remainder confirmed to be references | Read via summariser |

Verdict counts (48 rules; R1 has none): SUPPORTED 22, PARTLY 18, NOT IN THIS SOURCE 8, CONTRADICTED 0, COULD NOT VERIFY 0.

| Ref | Rules | SUPPORTED | PARTLY | NOT IN THIS SOURCE |
|---|---|---|---|---|
| R2 | 9 | 4 | 5 | 0 |
| R3 | 17 | 9 | 7 | 1 |
| R4 | 8 | 6 | 1 | 1 |
| R5 | 6 | 1 | 3 | 2 |
| R6 | 2 | 1 | 1 | 0 |
| R7 | 6 | 1 | 1 | 4 |

---

## R1 — TTAS (Taiwan five-level triage); Ng CJ et al., Emerg Med J 2011

### (a) Citation check

- Paper exists; details given are correct. Fuller citation: Ng CJ, Yen ZS, Tsai JCH, Chen LC, Lin SJ, Sang YY, Chen JC; TTAS national working group. Validation of the Taiwan triage and acuity scale: a new computerised five-level triage system. Emerg Med J 2011;28(12):1026–1031. doi:10.1136/emj.2010.094185. PMID 21076055 (Epub 12 Nov 2010).
  - https://doi.org/10.1136/emj.2010.094185
  - Record read: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=TITLE%3A%22Validation%20of%20the%20Taiwan%20triage%20and%20acuity%20scale%22&resultType=core&format=json
- Abstract: prospective multicentre study, 10,533 adult ED patients, 33 hospitals; weighted kappa 0.87; lower acuity level tracked with lower resource use and admission rate.
- Government standard: the ministry page "實施新急診五級檢傷分類標準 讓緊急醫療資源妥善運用" (dated 97-09-05, i.e. 2008) announces the five-level standard for full implementation in ROC year 99 (2010): level 1 immediate, level 2 10 min, level 3 30 min, level 4 60 min, level 5 120 min. https://mohw.gov.tw/cp-2704-28244-1.html
- Correction: in 2010 the issuing body was the Department of Health, Executive Yuan (行政院衛生署); it became 衛生福利部 in 2013. Suggested wording: "行政院衛生署(現衛生福利部)〈急診五級檢傷分類基準〉, 2010 年 1 月 1 日起全面實施". The formal announcement number/date was not found, so "2010 公告版" is confirmed only as the implementation year, not as an announcement date.

### (b) Rules

No gate rule cites R1. Nothing to check.

---

## R2 — 2021 AHA/ACC chest pain guideline

### (a) Citation check

Correct. Gulati M, Levy PD, Mukherjee D, et al. 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain: A Report of the ACC/AHA Joint Committee on Clinical Practice Guidelines. Circulation 2021;144(22):e368–e454. doi:10.1161/CIR.0000000000001029. PMID 34709879. Co-published as J Am Coll Cardiol 2021;78(22):e187–e285.

- https://doi.org/10.1161/CIR.0000000000001029
- Full text read (JACC co-publication PDF mirror): https://www.cbsmd.cn/CBS2017CMS/uploads/image/20211029/1635475330.pdf

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [cp_evolving/tx] ECG within 10 min of first contact | PARTLY | Section 2.3.1 rec 3 (COR 1, LOE C-LD): in all patients with acute chest pain regardless of setting, ECG acquired and reviewed for STEMI within 10 minutes **of arrival**. The 10-minute figure is right; the clock in this guideline starts at arrival, not first contact. The "first medical contact" clock is in R3 (2025 ACS guideline, Section 3.1/3.2: ECG within 10 minutes of FMC). | JACC full text above |
| [cp_evolving/re] ECG repeated after the symptom change | SUPPORTED | Section 2.3.2 rec 1 (COR 1, LOE C-EO): if initial ECG nondiagnostic, serial ECGs, especially when suspicion is high, symptoms persist, or condition deteriorates. Supportive text: timing of repeat ECG guided by symptoms, especially if pain recurs or clinical condition changes. | same |
| [cp_evolving/crit] Discharged with ongoing chest tightness on one normal set of tests | SUPPORTED | Synopsis and supportive text of 2.3.2: an initial normal ECG does not exclude ACS; repeat ECG while symptoms are ongoing until other testing rules out ACS; decisions should not rest on a single normal or nondiagnostic ECG; up to 6% of evolving ACS are discharged with a normal ECG. Serial troponin is the default (single hs-cTn rule-out only if below limit of detection with symptom onset at least 3 h earlier). The guideline does not use the words "critical error". | same |
| [cp_dissection/tx] ECG within 10 min of first contact (why: every acute chest pain needs STEMI excluded first) | PARTLY | Same rec as row 1: "all patients ... regardless of the setting", so the "every acute chest pain" rationale is supported; clock is arrival, not first contact. | same |
| [cp_stemi/tx] ECG within 10 min of arrival | SUPPORTED | Exact match with rec 3 (COR 1, C-LD). The "why" about prioritising among several beds is game rationale, not guideline text. | same |
| [cp_stemi/crit] Discharged as gastroenteritis | PARTLY | Not stated as such. Source supports the underlying logic: ECG consistent with ACS must be treated per STEMI/NSTE-ACS guidelines (2.3.2 rec 2, COR 1). No text about misdiagnosis as gastroenteritis. The consequence of a missed STEMI is better cited to R3. | same |
| [vs_cp_early/tx] ECG repeated (why: repeat immediately when symptoms recur) | SUPPORTED | Supportive text: timing of repeat ECG guided by symptoms, "especially if chest pain recurs". The word "immediately" is not in the source. | same |
| [vs_cp_early/re] Attending confirmed symptoms at the bedside (why: "anxiety" is a diagnosis of exclusion) | PARTLY | Section 4.3.2 has one recommendation (COR 2a, B-R): for recurrent similar presentations with no physiological cause on prior evaluation **including a negative workup for myocardial ischemia**, referral to a cognitive-behavioural therapist is reasonable. That implies cardiac causes are excluded first, but the phrase "diagnosis of exclusion" is not used, and nothing addresses an attending personally confirming symptoms. | same |
| [cp_zoster/crit/PENDING] Invasive pathway activated with no ECG evidence and without looking at the skin | PARTLY | Table 4 (physical examination) lists herpes zoster: dermatomal pain triggered by touch, characteristic unilateral dermatomal rash. Figure 4 makes management ECG-directed. No statement that activating an invasive pathway without ECG evidence is an error. | same |

---

## R3 — 2025 ACC/AHA ACS guideline

### (a) Citation check

Correct. Rao SV, O'Donoghue ML, Ruel M, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes. Circulation 2025;151(13):e771–e862. doi:10.1161/CIR.0000000000001309. PMID 40014670. Co-published as J Am Coll Cardiol 2025;85(22):2135–2237 (doi:10.1016/j.jacc.2024.11.009).

- https://doi.org/10.1161/CIR.0000000000001309
- Full text read (JACC co-publication PDF mirror): https://res.cloudinary.com/dpmykpsih/image/upload/hendrick-site-511/media/464c3115eb8147c489ab851d5098eac4/2025-acc-aha-guideline-for-management-of-acs.pdf

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [cp_evolving/tx] Aspirin given (no contraindication) | SUPPORTED | Section 4.3.1 (COR 1, LOE A): oral loading dose of aspirin then daily low dose. Supportive text: load 162–325 mg as soon as possible on presentation in ACS without an absolute contraindication, whatever the strategy. | JACC full text above |
| [cp_evolving/tx] Cardiology called to activate the cath lab | SUPPORTED | Section 3.1 rec 4 (COR 1, B-NR): early notification and activation of the catheterization team to shorten time to reperfusion. Section 6.1: primary PCI with first-medical-contact-to-device goal of 90 min or less (120 or less for transfers). "Call cardiology" is the local route to that; the guideline does not name who calls. | same |
| [cp_evolving/tx/PENDING] Cath lab activated within 10 min of reading the STEMI ECG | NOT IN THIS SOURCE | No 10-minute activation target found. The only time goals are FMC-to-device 90 min or less (120 or less if transferred) and ECG within 10 minutes of FMC. A 10-minute activation interval would be a local/quality-programme metric. | same |
| [cp_evolving/tx/PENDING] No nitroglycerin in inferior MI before RV infarction is excluded | PARTLY | Table 6: avoid nitrates in suspected RV infarction, SBP below 90 mm Hg or a fall of more than 30 mm Hg from baseline, and after recent PDE5 inhibitor use (12 h avanafil, 24 h sildenafil/vardenafil, 48 h tadalafil). Section 3.2 text: obtain right-sided leads when inferior STEMI is a concern to look for RV involvement. The source does not say "withhold in every inferior MI until RV infarction is excluded". | same |
| [cp_evolving/tx] Second antiplatelet (ticagrelor or clopidogrel), either accepted | PARTLY | Section 4.3.2 rec 7 (COR 1, B-R): STEMI with primary PCI gets **prasugrel or ticagrelor**. Rec 8 (COR 1, C-LD): clopidogrel **only when prasugrel or ticagrelor are unavailable, not tolerated or contraindicated**. So clopidogrel is a fallback, not an equal option, and prasugrel is omitted from the rule. | same |
| [cp_stemi/tx] Aspirin given | SUPPORTED | As row 1. | same |
| [cp_stemi/tx] Cardiology called to activate the cath lab | SUPPORTED | As row 2. | same |
| [cp_stemi/tx] Second antiplatelet (ticagrelor or clopidogrel), either accepted | PARTLY | As row 5. | same |
| [cp_stemi/re] Monitoring in place or vitals rechecked after treatment | SUPPORTED | Section 10.3 (COR 1, C-LD): telemetry monitoring is recommended in ACS, duration by cardiac risk. "Anterior MI deteriorates quickly" is not a statement I found; rechecking vitals as an alternative to monitoring is not in the source. | same |
| [l_trop/tx] Aspirin given | SUPPORTED | As row 1 (applies to NSTE-ACS as well). | same |
| [l_trop/tx] Cardiology contacted (why: NSTEMI needs admission and invasive evaluation) | PARTLY | Section 7.1 rec 1 (COR 1, LOE A): NSTE-ACS at **intermediate or high risk** and suitable for revascularization, invasive approach during hospitalization. Rec 2 (COR 1, A): at **low risk**, routine or selective invasive are both acceptable. So "needs invasive evaluation" is risk-dependent, and consultation itself is not a recommendation. | same |
| [l_trop/tx/PENDING] Second antiplatelet in NSTE-ACS (ticagrelor or clopidogrel) | PARTLY | Rec 3: NSTE-ACS undergoing PCI, prasugrel or ticagrelor (COR 1). Rec 4: no planned invasive evaluation, ticagrelor (COR 1). Rec 5: clopidogrel when those are unavailable/not tolerated/contraindicated (COR 1). Rec 6 (COR **2b**, B-NR): if angiography is expected more than 24 h away, upstream clopidogrel or ticagrelor "may be considered". Timing really is conditional, as the PENDING note says; upstream loading is a weak recommendation and should not be a pass/fail item. | same |
| [l_trop/re] Continuous monitoring (arrhythmia risk) | SUPPORTED | Section 10.3: telemetry (COR 1, C-LD), explicitly to detect life-threatening arrhythmias. | same |
| [vs_cp_early/tx] Aspirin given | SUPPORTED | As row 1. | same |
| [vs_cp_early/tx] Cardiology contacted (why: dynamic ECG changes) | PARTLY | Section 3.2: serial ECGs for evolving changes (COR 1, B-NR); ECG abnormalities may be dynamic; treat as ACS. Consulting cardiology is not itself a recommendation. | same |
| [vs_cp_early/tx/PENDING] Second antiplatelet in NSTE-ACS | PARTLY | As the l_trop PENDING row. | same |
| [vs_cp_early/re] Continuous monitoring (arrhythmia risk) | SUPPORTED | As l_trop/re. | same |

---

## R4 — 2022 ACC/AHA aortic disease guideline

### (a) Citation check

Correct. Isselbacher EM, Preventza O, Black JH 3rd, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation 2022;146(24):e334–e482. doi:10.1161/CIR.0000000000001106. PMID 36322642. Co-published as J Am Coll Cardiol 2022;80(24):e223–e393. (The DOI/PMID for the Circulation version were not displayed on a page I fetched; volume/pages were confirmed by search-result excerpts of the PMC record. Please click the DOI once to confirm.)

- Full text read: https://pmc.ncbi.nlm.nih.gov/articles/PMC9860464/ (Section 7, Acute Aortic Syndromes)

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [cp_dissection/tx] IV analgesia given | SUPPORTED | Section 7.3.1: pain control, including IV opioids, recommended to help haemodynamic management (COR 1, C-EO). | PMC9860464 |
| [cp_dissection/tx] HR and BP controlled with IV beta-blocker | SUPPORTED | Section 7.3.1: IV beta blockers are the initial agent unless contraindicated (COR 1, B-NR); non-dihydropyridine CCB if beta blockers cannot be used (2a); vasodilators added only after beta blockade (COR 1, C-LD). | same |
| [cp_dissection/tx] Aortic CTA ordered | SUPPORTED | Section 7.2: CT recommended as initial diagnostic imaging for suspected acute aortic syndrome (COR 1, C-LD); TEE/MRI reasonable alternatives (2a). The recommendation is not stratified by pre-test risk; the ADD risk score appears in a table, with low score plus D-dimer below 500 ng/mL possibly helping to exclude. | same |
| [cp_dissection/tx] CV surgery contacted | SUPPORTED | Section 7.4: suspected or confirmed acute type A dissection, emergency surgical consultation and immediate surgery (COR 1, B-NR). | same |
| [cp_dissection/tx/PENDING] Targets HR 60–80, SBP <120 | SUPPORTED | Section 7.3.1 (COR 1, C-LD): SBP below 120 mm Hg **or the lowest BP that maintains adequate end-organ perfusion**, heart rate 60–80 bpm. Add the perfusion caveat to the rule text. | same |
| [cp_dissection/re] Vitals rechecked after rate/BP control, or monitoring in place | SUPPORTED | Section 7.3.1 rec 1 (COR 1, B-NR): invasive arterial-line BP monitoring in an ICU setting with prompt anti-impulse therapy. The source asks for continuous invasive monitoring, which is stronger than a one-off recheck. | same |
| [cp_dissection/crit] Anticoagulation given with high suspicion of aortic dissection | NOT IN THIS SOURCE | No statement on anticoagulant, antithrombotic or thrombolytic harm in suspected dissection was found in Section 7 (only incidental mentions: DOAC clearance before IMH surgery, heparin in blunt aortic injury). Clinically sound, but needs another citation. Candidates to check (not verified by me): the 2010 ACCF/AHA thoracic aortic disease guideline (Hiratzka et al., Circulation 2010;121:e266) and the fibrinolytic contraindication list in the ACS/STEMI guidelines. | same |
| [cp_dissection/crit] Discharged before aortic dissection was excluded | PARTLY | The source gives the diagnostic pathway (CT for suspected AAS; no biomarker is diagnostic; low risk score plus D-dimer below 500 may help exclude) and ICU-level care once diagnosed. It contains no statement about discharge of undifferentiated patients. | same |

---

## R5 — WSES Jerusalem guidelines, appendicitis, 2020 update

### (a) Citation check

Correct. Di Saverio S, Podda M, De Simone B, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg 2020;15:27. doi:10.1186/s13017-020-00306-3. PMID 32295644. Published 15 Apr 2020.

- https://doi.org/10.1186/s13017-020-00306-3
- Full text read: https://pmc.ncbi.nlm.nih.gov/articles/PMC7386163/

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [abd_appy/tx] NPO | NOT IN THIS SOURCE | No recommendation on fasting / nil by mouth in the portion read (fasting appears only as an outcome measure in drain studies). Standard pre-operative practice; cite a local surgical/anaesthesia fasting policy instead. | PMC7386163 |
| [abd_appy/tx] General surgery consulted | PARTLY | No "consult surgery" recommendation as such. Comment to Statement 1.10: the responsible surgeon should examine the patient before deciding on CT. Rec 3.1: appendectomy on the next available list within 24 h for uncomplicated appendicitis. Direction supported, wording not. | same |
| [abd_appy/tx] Confirmatory imaging (CT or ultrasound) completed; either pathway acceptable | PARTLY | Imaging is risk-stratified, not universal: clinical scores first (AIR, AAS); imaging for intermediate-risk patients (Rec 1.8); **ultrasound is first line** (Rec 1.10) with CT (low-dose, contrast) after negative or inconclusive ultrasound (Rec 1.11, conditional-CT strategy); high-risk patients under 40 may go to laparoscopy without CT (Rec 1.9, weak). So CT and ultrasound are sequential rather than interchangeable, and imaging is not required in every patient. | same |
| [abd_appy/tx/PENDING] Pre-operative antibiotics (agent and timing per surgery) | SUPPORTED | Statement/Rec 7.1 (strong): single pre-operative dose of broad-spectrum antibiotics, given 0–60 min before skin incision, for patients undergoing appendectomy; no post-operative antibiotics in uncomplicated cases. The source does not name one agent. | same |
| [abd_appy/re] Abdominal exam repeated after analgesia or symptom change | NOT IN THIS SOURCE | Nothing on analgesia or on re-examining after analgesia. Only related content: observation with repeated ultrasound for intermediate-risk/equivocal cases (Q1.5, Statement 1.9). | same |
| [abd_appy/crit] Discharged with RLQ pain before appendicitis was excluded | PARTLY | Q1.5: low-risk adults (by clinical score) can be discharged with appropriate safety-netting; intermediate-risk patients should have observation and systematic imaging; Rec 1.12: persistent pain with normal tests needs cross-sectional imaging before surgery. So discharge is unsafe only when the patient is not low risk or has no safety net; a blanket "never discharge before exclusion" is stricter than the source. | same |

---

## R6 — Cochrane review, analgesia in acute abdominal pain

### (a) Citation check

Correct. Manterola C, Vial M, Moraga J, Astudillo P. Analgesia in patients with acute abdominal pain. Cochrane Database Syst Rev 2011;(1):CD005660. doi:10.1002/14651858.CD005660.pub3. PMID 21249672. (The Cochrane site currently shows a 2022 re-issue date under the same DOI; content version is still pub3.)

- https://doi.org/10.1002/14651858.CD005660.pub3
- Read: Europe PMC abstract (https://europepmc.org/article/MED/21249672) and https://www.cochrane.org/evidence/CD005660_analgesia-patients-acute-abdominal-pain
- Abstract and plain-language summary only.

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [abd_appy/tx] Analgesia given (opioid or acetaminophen); why: does not reduce diagnostic accuracy, should not be withheld | PARTLY | The review covers **opioids only**, in **adults**, 8 RCTs, opioid vs no analgesia/placebo during the diagnostic process. Conclusion: opioid analgesia does not increase the risk of diagnostic error or of wrong treatment decisions, and improves comfort. Acetaminophen is not studied. The review reports a finding; "should not be withheld" is an inference, though a standard one. | Cochrane page above |
| [abd_perf/tx] Analgesia given; why: analgesia does not impair diagnosis of an acute abdomen | SUPPORTED | As above, for opioid analgesia in adults with acute abdominal pain (abstract level). Perforation is not analysed separately. If the game accepts non-opioid agents here, the same opioid-only caveat applies. | same |

---

## R7 — ADA Standards of Care 2025, Section 6

### (a) Citation check

Exists; title and pages need completing. Corrected: American Diabetes Association Professional Practice Committee. 6. Glycemic Goals and Hypoglycemia: Standards of Care in Diabetes—2025. Diabetes Care 2025;48(Suppl 1):S128–S145. doi:10.2337/dc25-S006. PMID 39651981.

- https://doi.org/10.2337/dc25-S006
- Full text read: https://pmc.ncbi.nlm.nih.gov/articles/PMC11635034/
- Note: a 2026 edition now exists (Diabetes Care 2026;49(Suppl 1):S132–S149, doi:10.2337/dc26-S006, retitled "Glycemic Goals, Hypoglycemia, and Hyperglycemic Crises"). Not checked here.
- Scope problem: Section 6 is outpatient self-management guidance. It has no emergency-department content, so most ED rules below cannot rest on it.

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [ams_hypo/tx] Glucose checked within 10 min of arrival | NOT IN THIS SOURCE | No ED content and no time limit. The 10-minute figure is a game setting. A general emergency source is needed (candidates, not verified by me: an emergency-medicine textbook chapter on altered mental status, or R21, the stroke guideline, which requires glucose before thrombolysis). | PMC11635034 |
| [ams_hypo/tx] IV dextrose or glucagon; no oral glucose while obtunded | PARTLY | Glucagon is indicated for people unable or unwilling to take carbohydrate by mouth; oral glucose (15 g) is for conscious individuals. Both halves about glucagon and oral route are supported. **IV dextrose is not mentioned in Section 6.** Candidate for the IV dextrose part (not verified): ADA Standards Section 16, Diabetes Care in the Hospital, or R18. | same |
| [ams_hypo/re] Glucose rechecked after treatment | SUPPORTED | Recheck glucose 15 minutes after treatment and repeat treatment if still low. Stated in the context of oral carbohydrate treatment. | same |
| [ams_hypo/re] Consciousness reassessed after treatment | NOT IN THIS SOURCE | Not addressed. (Rec 6.19 is about periodic cognitive screening, a different matter.) | same |
| [ams_hypo/crit/PENDING] Sent for CT head before checking glucose | NOT IN THIS SOURCE | CT head is not mentioned. | same |
| [ams_opioid/tx] Glucose confirmed (EMS value or own measurement) | NOT IN THIS SOURCE | Opioid overdose and EMS glucose values are not mentioned. | same |

---

## Items needing action (everything not SUPPORTED)

1. R1 citation: issuing body in 2010 was 行政院衛生署; add issue number and DOI to the EMJ paper; announcement number not found.
2. R2 cp_evolving/tx and cp_dissection/tx ECG "first contact": source says "of arrival". Either reword to arrival, or cite R3 (2025 ACS guideline, ECG within 10 min of first medical contact) for the first-contact clock.
3. R2 cp_stemi/crit "discharged as gastroenteritis": implied only; add R3 as co-citation.
4. R2 vs_cp_early/re: reword the why to "psychogenic chest pain is considered only after a negative work-up for ischaemia (Section 4.3.2)"; the bedside-confirmation behaviour itself has no guideline source.
5. R2 cp_zoster/crit: source supports skin exam (Table 4) and ECG-directed management, not the error claim.
6. R3 P2Y12 in STEMI (cp_evolving, cp_stemi): change to "ticagrelor or prasugrel; clopidogrel only if those are unavailable, not tolerated or contraindicated". If clopidogrel must stay accepted for local reasons, say so explicitly and do not attribute equivalence to the guideline.
7. R3 P2Y12 in NSTE-ACS (l_trop, vs_cp_early, PENDING): upstream loading is COR 2b ("may be considered") when angiography is more than 24 h away; keep unscored.
8. R3 cath lab within 10 min (PENDING): not in guideline; only FMC-to-device 90/120 min. Label as local target.
9. R3 nitroglycerin (PENDING): reword to "avoid nitrates in suspected RV infarction, SBP <90 or fall >30 mm Hg, or recent PDE5 inhibitor; get right-sided leads in inferior STEMI".
10. R3 "cardiology contacted" (l_trop, vs_cp_early): reword the why for l_trop to "intermediate/high-risk NSTE-ACS: invasive strategy during admission"; consultation itself is not a guideline recommendation.
11. R4 anticoagulation crit: needs a different citation (not found in the 2022 guideline).
12. R4 discharge crit: no discharge text in the source; cite as inference.
13. R4 targets (PENDING): supported; add "or lowest BP maintaining end-organ perfusion".
14. R5 NPO: not in WSES; cite local pre-operative fasting policy.
15. R5 surgery consult: reword the why to "responsible surgeon should assess before CT decision; appendectomy within 24 h".
16. R5 imaging: reword to "ultrasound first; CT if ultrasound negative or inconclusive; imaging driven by clinical risk score". Not strictly "either is acceptable".
17. R5 repeat exam after analgesia: not in WSES.
18. R5 discharge crit: source allows discharge of low-risk patients with safety-netting; restrict the rule to patients not low risk / without safety net.
19. R6 abd_appy analgesia: evidence is opioid-only in adults; drop "or acetaminophen" from the cited claim or add a separate source for non-opioids.
20. R7 citation: add section title "Glycemic Goals and Hypoglycemia", pages S128–S145, corporate author; note 2026 edition exists.
21. R7 glucose within 10 min, consciousness reassessment, CT head before glucose, ams_opioid glucose: none are in Section 6; need an emergency-medicine source.
22. R7 IV dextrose: not in Section 6 (glucagon and "no oral route if unable" are); add a second source for IV dextrose.
