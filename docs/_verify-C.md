# Reference verification C — R15 to R21

Checked 2026-11-27. Verdicts are based only on pages actually fetched and read (URLs given per row). Nothing is marked SUPPORTED from memory.

Verdict key: SUPPORTED / PARTLY / NOT IN THIS SOURCE / CONTRADICTED / COULD NOT VERIFY.

Totals (34 rules): SUPPORTED 19, PARTLY 10, NOT IN THIS SOURCE 1, CONTRADICTED 0, COULD NOT VERIFY 4.

Edition warnings (found while checking, apply to the citation list):
- R15: GINA now has a 2026 report (the GINA reports page lists 2026 as current). The 2024 report is an archived edition.
- R16: EAU Urolithiasis is now at a 2026 edition; 2024 is archived. The points checked below read the same in 2024 and 2026.
- R21: The 2019 AHA/ASA guideline has been superseded by the 2026 AHA/ASA guideline (Stroke, published 26 Jan 2026; PubMed 41582814). I did not read the 2026 full text.

---

## R15 — GINA 2024

### (a) Citation check
- The report exists. Organisation, title and year are right. Fuller form: Global Initiative for Asthma. *Global Strategy for Asthma Management and Prevention*, 2024 (updated May 2024). Available from ginasthma.org.
- What I could read: the full 2024 report PDF could not be opened (one URL returned 404, the other exceeded the fetch size limit). I read the official companion document instead: Global Initiative for Asthma. *Asthma management and prevention for adults, adolescents and children 6-11 years (2024). A summary guide for healthcare providers.* Published December 2024. https://ginasthma.org/wp-content/uploads/2024/12/GINA-Summary-Guide-2024-WEB-WMS.pdf
- Consequence: the verdicts below rest on the Summary Guide text and its exacerbation flowchart (Figure 9, labelled as primary care). The emergency-department flowchart and the detailed wording in the full report (for example any "within 1 hour" or "all but the mildest" qualifier for corticosteroids) were NOT read.
- A 2026 GINA report is now current.

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [l_asthma/tx] Repeat bronchodilator given (incomplete response to first dose) | SUPPORTED (Summary Guide) | Start with repeated doses of SABA; flowchart: SABA 4-10 puffs by pMDI and spacer, repeated every 20 minutes for 1 hour, then continue as needed. | GINA Summary Guide 2024 (URL above), pp. 37-39 |
| [l_asthma/tx] Systemic corticosteroid given ("early in all exacerbations") | SUPPORTED (Summary Guide), wording of "all" not checked against full report | Summary Guide tells clinicians to start oral corticosteroids (adults prednisolone 40-50 mg for 5-7 days); the flowchart lists prednisolone in the initial treatment box for mild/moderate as well as severe exacerbations. Any exception for the mildest exacerbations, or a 1-hour target, would be in the full report, which I could not read. | same |
| [l_asthma/re] Response confirmed at bedside after repeat treatment | SUPPORTED (Summary Guide) | Check symptoms and saturation frequently, measure lung function after 1 hour, "assess response at 1 hour (or earlier)"; decide on hospitalisation from clinical status, lung function and response to treatment. | same |
| [l_asthma/crit] Discharged while still wheezy with SpO2 93% | SUPPORTED (Summary Guide) | Discharge assessment requires: symptoms improved and not needing SABA, PEF improving and above 60-80% of best/predicted, oxygen saturation above 94% on room air, adequate home resources. 93% with ongoing wheeze fails two of these. Note the treatment oxygen target is 93-95% in adults, which is a different thing from the discharge criterion (>94% on air). | same |

---

## R16 — EAU Guidelines on Urolithiasis 2024

### (a) Citation check
- Exists; title, organisation and year are right. Fuller citation: Skolarikos A (Chair), Jung H, Neisius A, Petřík A, Somani B, Tailly T, Gambaro G, et al. *EAU Guidelines on Urolithiasis*. Limited update April 2024. In: EAU Guidelines, edn. presented at the EAU Annual Congress Paris 2024. ISBN 978-94-92671-23-3. EAU Guidelines Office, Arnhem.
- URL (2024 full text, read): https://d56bochluxqnz.cloudfront.net/documents/EAU-Guidelines-on-Urolithiasis-2024.pdf (linked from https://uroweb.org/guidelines/archive/urolithiasis)
- Current edition is 2026: https://uroweb.org/guidelines/urolithiasis/chapter/guidelines (also read; same content on the points below).

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [l_renal/tx] Urinalysis and ultrasound results acknowledged ("infection and complicated obstruction must be excluded before discharge") | PARTLY | The tests themselves are supported: dipstick of spot urine (red cells, white cells, nitrites, pH) plus microscopy/culture (s.3.3.2.3); ultrasound as the primary diagnostic imaging tool, immediate imaging with fever, solitary kidney or doubtful diagnosis (s.3.3.1). The obstructed kidney with signs of UTI and/or anuria is a urological emergency needing urgent decompression (s.3.4.2). But the guideline has no explicit ED discharge criteria and does not phrase this as "exclude before discharge"; that is an inference. | EAU 2024 PDF above, s.3.3-3.4.2 |
| [l_renal/re] Bedside reassessment after analgesia ("confirms pain is controlled") | PARTLY | No explicit recommendation to reassess after analgesia. The source says: NSAID is first drug of choice, opioid second; if analgesia cannot be achieved medically, offer renal decompression or ureteroscopic stone removal (s.3.4.1.1); conservative management is only for patients without complications such as refractory pain. Reassessment is implied (you must know whether the colic is refractory) but not stated. | same, s.3.4.1, 3.4.9 |

Suggested rewording of the "why" texts: "EAU: dipstick and ultrasound are the basic work-up; an obstructed infected kidney is a urological emergency" and "EAU: analgesic-refractory colic is an indication for decompression or stone removal, so the response to analgesia has to be checked".

---

## R17 — 2023 ESC ACS Guidelines

### (a) Citation check
- Correct. Byrne RA, Rossello X, Coughlan JJ, Barbato E, Berry C, Chieffo A, et al. 2023 ESC Guidelines for the management of acute coronary syndromes. *Eur Heart J* 2023;44(38):3720-3826. doi:10.1093/eurheartj/ehad191.
- URL (full text read, sections 3.3 and Figure 4/6 text): https://academic.oup.com/eurheartj/article/44/38/3720/7243210

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [l_trop/tx] Second troponin acknowledged ("the serial change is what is interpreted") | SUPPORTED | hs-cTn at 0 h then 1 h (preferred) or 2 h; the absolute 1 h/2 h change adds diagnostic value beyond a single value; low baseline with no change supports rule-out, high baseline or a significant change supports rule-in; "observe" patients get a third sample at 3 h (s.3.3.4). | OUP URL above |
| [l_trop/crit] Discharged despite a dynamic troponin rise | SUPPORTED | Rule-in patients mostly need hospital admission and invasive coronary angiography; early invasive strategy within 24 h should be considered for high-risk NSTE-ACS. | same |
| [vs_cp_early/tx] Serial troponin ordered ("early presenters need a second sample") | SUPPORTED | Rule-out on a single 0 h sample applies only when chest pain onset was more than 3 h before sampling; otherwise the 0 h/1 h (or 0 h/2 h) pair is required. Repeat sampling is mandatory with ongoing or recurrent chest pain. (An explicit sentence about patients presenting within 1 h of onset was not found in the text I read.) | same |
| [vs_cp_early/crit] Agreed with the trainee's discharge | SUPPORTED (as applied to an early presenter with one troponin and dynamic ECG change) | Discharge is only for patients meeting rule-out criteria and only when clinical and ECG findings also support it; it is not automatic. ECG should be repeated as needed; repeat troponin mandatory if pain recurs. | same |

---

## R18 — Goldfrank's Toxicologic Emergencies, 11th ed.

### (a) Citation check
- The book exists: Nelson LS, Howland MA, Lewin NA, Smith SW, Goldfrank LR, Hoffman RS, eds. *Goldfrank's Toxicologic Emergencies*, 11th ed. New York: McGraw-Hill Education; 2019.
- Chapter title correction: the diabetes chapter is "Antidiabetics and Hypoglycemics/Antiglycemics" (chapter 47, author Bosse GM), per bookseller table of contents and how AAFP cites it. The opioid chapter title/author was not checked.
- The chapter text is not freely readable online (AccessEmergency Medicine / AccessPharmacy subscription). I did NOT read it. All four rules are therefore COULD NOT VERIFY against this source.

### (b) Rules

| Rule | Verdict | What I could find instead | URL |
|---|---|---|---|
| [ams_hypo/tx] Sustained glucose supply once the long-acting sulfonylurea is known (D10 infusion or meal); "single D50 bolus is shorter-acting than the drug" | COULD NOT VERIFY in Goldfrank. Open-access replacement gives PARTLY | Klein-Schwartz W, Stassinos GL, Isbister GK. Treatment of sulfonylurea and insulin overdose. *Br J Clin Pharmacol* 2016;81:496-504 (open access, read): sulfonylurea effect outlasts a dextrose bolus (supports the "why"); alert patients should be fed, preferably complex carbohydrate (supports "meal"); but it warns that dextrose itself stimulates insulin release and rebound hypoglycaemia, and states octreotide rather than IV dextrose should be the main treatment after the first episode. So "D10 infusion" as the endorsed sustaining therapy is not what this review recommends. Note it is an overdose review, not therapeutic-dose hypoglycaemia in the elderly. | https://pmc.ncbi.nlm.nih.gov/articles/PMC4767194 |
| [ams_hypo/tx/PENDING] Octreotide for recurrent hypoglycemia | COULD NOT VERIFY in Goldfrank. Replacement SUPPORTS | Same review: octreotide after initial dextrose correction, mainly for recurrent hypoglycaemia; adults 50-100 micrograms SC every 6-12 h, or 50 micrograms IV then 25 micrograms/h. Evidence is case series and one small trial. | same |
| [ams_hypo/crit] Discharged after dextrose despite long-acting sulfonylurea hypoglycemia and infection | COULD NOT VERIFY in Goldfrank. Replacement SUPPORTS the sulfonylurea part | Same review: hypoglycaemia may recur and persist (reported up to days); observe about 12 h after dextrose/octreotide is stopped; do not discharge late at night. The infection element is not covered by this review. | same |
| [ams_opioid/tx] Patches found and removed ("removes the continuing source") | COULD NOT VERIFY in Goldfrank. Replacement SUPPORTS | MHRA Drug Safety Update vol 12 issue 3 (11 Oct 2018), "Transdermal fentanyl patches: life-threatening and fatal opioid toxicity from accidental exposure": in serious adverse events remove patches immediately and monitor for up to 24 hours after removal. (It gives no mechanism; the fentanyl product label would be the place to cite for continued absorption from the skin depot, which I did not fetch.) | https://www.gov.uk/drug-safety-update/transdermal-fentanyl-patches-life-threatening-and-fatal-opioid-toxicity-from-accidental-exposure-particularly-in-children |

Recommendation: either have someone with book access confirm the four rules, or add the two open sources above as co-citations.

---

## R19 — WSES perforated and bleeding peptic ulcer

### (a) Citation check
- Correct. Tarasconi A, Coccolini F, Biffl WL, Tomasoni M, Ansaloni L, Picetti E, et al. Perforated and bleeding peptic ulcer: WSES guidelines. *World J Emerg Surg* 2020;15:3. doi:10.1186/s13017-019-0283-9. PMID 31921329.
- URL (full text, read): https://pmc.ncbi.nlm.nih.gov/articles/PMC6947898

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [abd_perf/tx] Imaging able to show free air obtained (upright chest X-ray or CT); "a supine abdominal film cannot exclude it" | PARTLY | CT is the recommended imaging (strong recommendation). Chest/abdominal X-ray is recommended as initial assessment only when CT is not promptly available; erect and left lateral decubitus views are similar. Free air is seen on X-ray in roughly 30-85%, so a negative X-ray does not exclude perforation; up to 12% may have a normal CT, and water-soluble contrast imaging is suggested if suspicion persists. Supine films are not discussed at all. | PMC URL above |
| [abd_perf/tx] General surgery consulted ("definitive treatment is source control") | SUPPORTED | Surgery recommended for significant pneumoperitoneum, contrast extravasation or peritonitis, as soon as possible; delay worsens survival. Non-operative management only in highly selected stable patients with a sealed leak. | same |
| [abd_perf/tx] IV fluids given (pre-operative resuscitation) | SUPPORTED | Rapid resuscitation of unstable patients alongside surgical consultation; targets MAP at least 65 mmHg, urine output at least 0.5 mL/kg/h, lactate normalisation. Fluid type and volume are not specified (defers to Surviving Sepsis Campaign). | same |
| [abd_perf/tx] Broad-spectrum antibiotics given ("give early") | SUPPORTED | Start empirical broad-spectrum antibiotics as soon as possible, covering Gram-negative, Gram-positive and anaerobic organisms. | same |
| [abd_perf/tx] Kept NPO | PARTLY | Nil by mouth is mentioned only as a component of non-operative management (with IV fluids, NG decompression, acid suppression, antibiotics). There is no general statement about keeping every suspected perforation fasting; it is standard pre-operative practice rather than a WSES recommendation. | same |
| [abd_perf/tx/PENDING] No NSAID analgesia in suspected ulcer perforation | NOT IN THIS SOURCE | NSAIDs appear only as an aetiological/prognostic factor, not as an analgesic contraindication. A source on NSAID avoidance in peptic ulcer disease (for example a peptic ulcer disease guideline or drug labelling) would be needed; I did not identify and read one. | same |
| [abd_perf/re] Reassessed after treatment (repeat vitals or abdominal exam) | PARTLY | Resuscitation is to be tracked against haemodynamic targets (MAP, urine output, lactate), which supports repeat vitals. Repeated clinical examination is stated only for non-operative management. No general "re-examine the abdomen after treatment" statement. | same |
| [abd_perf/crit] Discharged because the abdomen was soft and the white count normal | PARTLY | Examination part is supported: peritonitis is present in only about two-thirds and may be minimal or absent, especially with contained leaks. Laboratory part is weaker: labs are called non-specific and leukocytosis is "usually" associated; the guideline does not state that a normal white count is compatible with perforation. | same |

---

## R20 — Dworkin 2007, herpes zoster

### (a) Citation check
- Correct. Dworkin RH, Johnson RW, Breuer J, Gnann JW, Levin MJ, Backonja M, et al. Recommendations for the management of herpes zoster. *Clin Infect Dis* 2007;44(Suppl 1):S1-S26. doi:10.1086/510206. PMID 17143845.
- URLs: https://pubmed.ncbi.nlm.nih.gov/17143845/ (record); full text read from a university-hosted copy of the published PDF: https://www.farm.ucl.ac.be/FARM2129/2008-2009/Vanbambeke/Dworkin-et-al-Zoster-CID-2007.pdf
- Note the age of the source (2007).

### (b) Rules

| Rule | Verdict | What the source says | URL |
|---|---|---|---|
| [cp_zoster/tx] Right next step: one ECG, antivirals and analgesia ("chest pain with risk factors still merits an ECG; antivirals should start early; 72-hour window pending") | PARTLY | Antivirals: supported. First-line acyclovir, famciclovir, valacyclovir (brivudin where available); delay should be as short as possible. Analgesia: supported. Mild-moderate pain with acetaminophen or NSAIDs, with or without a weak opioid or tramadol; stronger opioids for severe pain. ECG for chest pain: NOT in this source. It only notes that prodromal pain often leads to investigation for conditions such as angina, and recommends a screening ECG before starting a tricyclic antidepressant in patients over 40. The ECG component belongs to R2 (2021 AHA/ACC chest pain guideline). 72-hour window: the trials enrolled within 72 h of rash onset, which the authors call an arbitrary criterion; they recommend considering antivirals after 72 h when new vesicles are still forming, with cutaneous/motor/neurological/ocular complications, and with advanced age or severe pain. So "72 h" is a preferred window, not a hard cut-off. | PDF URL above, pp. S2, S9-S11, S15 |

Suggested fix: cite R2 for the ECG part and keep R20 for antivirals and analgesia; word the window as "ideally within 72 h of rash onset; still considered later if new vesicles or complications".

---

## R21 — AHA/ASA 2019 acute ischemic stroke

### (a) Citation check
- Correct, title slightly shortened. Powers WJ, Rabinstein AA, Ackerson T, Adeoye OM, Bambakidis NC, Becker K, et al. Guidelines for the early management of patients with acute ischemic stroke: 2019 update to the 2018 guidelines for the early management of acute ischemic stroke: a guideline for healthcare professionals from the American Heart Association/American Stroke Association. *Stroke* 2019;50:e344-e418. doi:10.1161/STR.0000000000000211.
- URLs: https://www.ahajournals.org/doi/10.1161/STR.0000000000000211 (publisher, returned 403 to the fetcher); full text read from a university-hosted copy of the published PDF: https://neurosciences.ucsd.edu/centers-programs/neurocritical-care/_files/national-guidelines/AHA%20Ischemic%20Stroke%20Guidelines%202019%20Powers%20et%20al..pdf
- SUPERSEDED: the 2026 AHA/ASA Guideline for the Early Management of Patients With Acute Ischemic Stroke (Stroke, 26 Jan 2026) states it replaces the 2018 guideline and 2019 update. https://pubmed.ncbi.nlm.nih.gov/41582814/ and https://professional.heart.org/en/science-news/2026-guideline-for-the-early-management-of-patients-with-acute-ischemic-stroke . I read only search-level summaries of the 2026 document (it mentions thrombolytic choice/eligibility changes and a 25-minute door-to-imaging goal); the rules below were checked against 2019 only and should be re-checked against 2026 before the citation is updated.

### (b) Rules

| Rule | Verdict | What the source (2019) says | URL |
|---|---|---|---|
| [first_stroke/tx] Last-known-well time established | SUPPORTED | Alteplase windows (3 h, 3-4.5 h) are counted from symptom onset or when the patient was last known well/at baseline; when uncertain, onset is the time last known normal. | UCSD PDF above, s.3.5, Table 8 |
| [first_stroke/tx] Bedside glucose checked ("hypoglycemia is the most common stroke mimic") | SUPPORTED (rule); rationale wording overstated | Blood glucose is the only test that must precede alteplase in all patients; clinicians should know that hypo- and hyperglycaemia may mimic stroke and check glucose before alteplase; treat glucose below 60 mg/dL. The guideline does not say hypoglycaemia is "the most common" mimic. | same, s.2.3, 3.4 |
| [first_stroke/tx] Head CT done and personally reviewed | PARTLY | All suspected stroke patients should have emergency brain imaging before any specific therapy; non-contrast CT is effective to exclude ICH before alteplase. The guideline does not require the treating physician to review the images personally; it explicitly accepts teleradiology/remote expert interpretation. "Personally reviewed" is a game/local-practice requirement. | same, s.2.2, 1.5 |
| [first_stroke/tx] Neurology updated after the CT ("whether to treat is neurology's decision") | PARTLY | Recommends an organised protocol, a designated acute stroke team (physicians, nurses, lab/radiology) and telestroke support for alteplase decisions. It does not assign the decision to neurology specifically; alteplase may be given by a stroke team or with telestroke/telephone consultation. Calling neurology is local practice consistent with, but not stated by, the guideline. | same, s.1.4-1.5 |
| [first_stroke/tx] Thrombolysis ordered, and only after the CT was reviewed | SUPPORTED | Imaging before any specific therapy; ICH must be excluded before IV alteplase. | same, s.2.2 |
| [first_stroke/tx/PENDING] Blood pressure lowered before thrombolysis when too high | SUPPORTED | Alteplase is recommended when BP is below 185/110 mmHg or can be safely lowered to that with antihypertensives, with BP stability assessed first; if not maintained at or below 185/110, do not give alteplase. Agents (labetalol, nicardipine, clevidipine) are listed in Table 5. | same, s.3.2, Table 5 |
| [first_stroke/tx/PENDING] No antiplatelets or anticoagulants around thrombolysis | PARTLY | After alteplase: aspirin is generally delayed until 24 h; the risk of other antithrombotics in the first 24 h is uncertain and they "might be considered" for compelling concomitant conditions; abciximab must not be given with alteplase. Before alteplase: prior antiplatelet therapy (single or dual) is NOT an exclusion; alteplase is still recommended. Patients on direct thrombin or factor Xa inhibitors should not receive alteplase unless specific tests are normal or no dose in the previous 48 h. So "no antiplatelets around thrombolysis" is too absolute. | same, s.3.5-3.6, 3.9-3.10, Table 8 |
| [first_stroke/re] Blood pressure rechecked after taking over | SUPPORTED | Physician must assess BP stability before starting alteplase; BP must be below 185/110. (Handover itself is not mentioned.) | same |
| [first_stroke/re] Neurological exam repeated after thrombolysis | SUPPORTED | BP and neurological assessments every 15 min during and for 2 h after the infusion, every 30 min for 6 h, then hourly to 24 h; admit to ICU or stroke unit. | same, Table 9 |
| [first_stroke/crit] Discharged despite a new language deficit and one-sided weakness | SUPPORTED | Emergency evaluation and imaging on arrival for suspected stroke; stroke-unit care recommended; alteplase recommended for eligible patients with disabling deficits. Discharge without evaluation is incompatible with this. | same, s.2, 4.1 |
| [first_stroke/crit] Thrombolysis given before the head CT was reviewed | SUPPORTED | Same as above: imaging to exclude ICH must precede alteplase. | same, s.2.2 |

---

## Items needing action (everything not plainly SUPPORTED)

1. R15 all four rules: supported by the GINA 2024 Summary Guide, not the full report (could not be opened). Either cite the Summary Guide or have someone confirm against the full report, especially the "all exacerbations" wording for corticosteroids. GINA 2026 is now current.
2. R16 l_renal/tx: reword the why; EAU gives no discharge criteria. R16 l_renal/re: reword the why; reassessment is implied by "analgesic-refractory colic needs decompression/stone removal".
3. R18 all four rules: textbook not readable. Chapter title should read "Antidiabetics and Hypoglycemics/Antiglycemics". Add open co-citations (Klein-Schwartz 2016 BJCP; MHRA Drug Safety Update Oct 2018). Note Klein-Schwartz favours octreotide plus feeding over a prolonged dextrose infusion.
4. R19 imaging: say "CT preferred; erect chest X-ray if CT not promptly available; a negative X-ray does not exclude perforation"; drop or re-source the supine-film statement.
5. R19 NPO: not a WSES recommendation outside non-operative management; label as standard pre-operative practice or re-source.
6. R19 NSAID (PENDING): not in WSES; needs a different source.
7. R19 reassessment: WSES supports monitoring against haemodynamic targets; repeat abdominal exam only stated for non-operative management.
8. R19 crit: keep "soft abdomen does not exclude" (peritonitis absent in about one-third); the "normal white count" half is only indirectly supported (labs non-specific).
9. R20: ECG part is not in Dworkin; cite R2. 72 h is not a hard cut-off in this source.
10. R21 CT "personally reviewed" and "neurology's decision": local-practice elements, not guideline statements; reword the why.
11. R21 antithrombotics (PENDING): prior antiplatelet use is not an exclusion; after alteplase, aspirin is generally delayed 24 h.
12. R21 glucose why: change "most common stroke mimic" to "hypoglycaemia can mimic stroke and glucose is the only test required before alteplase".
13. R21 citation: superseded by the 2026 AHA/ASA guideline; re-check against it.
