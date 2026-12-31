# 臨床依據與逐案覆核清單

> 本檔由 `node tools/gen-evidence.js` 從 `data/` 自動產生,內容與遊戲內實際使用的規則一致。

## 請先讀這一段

- 所有病例皆為**虛構**。
- 下列來源原本是依模型既有知識整理;**2026-11-28 已逐條上網對照原文**(由 AI 代理讀取公開頁面),結果列在每條規則的「查證」欄。**仍然沒有任何一條經過急診醫師覆核**,請把整份清單視為「待覆核的草稿」。
- 「查證」欄的意思:**原文有寫**=在該來源讀到;**部分相符**=方向相符,但措辭、門檻或適用對象不同;**出處待補**=該來源沒有這一條(屬臨床常規或遊戲設定);**未能查證**=全文需付費。標記只做揭露,目前不改變計分。
- 查證的限制:部分來源只讀到摘要或摘要版(見下表「讀到的範圍」);有幾份是透過會自動摘要的擷取工具讀的,「沒找到」不如「有找到」可靠;R21 已有 2026 新版,尚未對照。原始查證紀錄在 `docs/_verify-A.md`、`_verify-B.md`、`_verify-C.md`。
- 「計入門檻」的規則只到**行動層級**(例如「給予 aspirin」「10 分鐘內完成心電圖」),對應具名指引的建議。
- 凡涉及**數值劑量、數值目標、禁忌判定細節、院內流程時間**者,一律標為「待審」:遊戲會顯示,但不影響通關與升階。
- 若覆核者認為某條「計入門檻」的規則無法驗證,在教師模式或 `data/` 中把該條加上 `st: "pending"` 即可立刻排除。

## 參考來源與版本

| 代號 | 版本 | 來源 | 讀到的範圍 |
|---|---|---|---|
| R1 | 2010 實施 / 2011 | 行政院衛生署(今衛生福利部)〈急診五級檢傷分類基準〉(TTAS),2010 年實施;Ng CJ, et al. Emerg Med J 2011;28(12):1026–31. doi:10.1136/emj.2010.094185 | 摘要與主管機關網頁 |
| R2 | 2021 | Gulati M, et al. 2021 AHA/ACC/ASE/CHEST/SAEM/SCCT/SCMR Guideline for the Evaluation and Diagnosis of Chest Pain. Circulation 2021;144:e368–e454 | 全文 |
| R3 | 2025 | Rao SV, et al. 2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes. Circulation 2025;151:e771–e862 | 全文(這一份就是 2025 年版) |
| R4 | 2022 | Isselbacher EM, et al. 2022 ACC/AHA Guideline for the Diagnosis and Management of Aortic Disease. Circulation 2022;146:e334–e482 | 全文(經摘要式擷取) |
| R5 | 2020 | Di Saverio S, et al. Diagnosis and treatment of acute appendicitis: 2020 update of the WSES Jerusalem guidelines. World J Emerg Surg 2020;15:27 | 全文前半(經摘要式擷取) |
| R6 | 2011 | Manterola C, et al. Analgesia in patients with acute abdominal pain. Cochrane Database Syst Rev 2011;(1):CD005660 | 摘要與白話摘要 |
| R7 | 2026 | ADA Professional Practice Committee. 6. Glycemic Goals, Hypoglycemia, and Hyperglycemic Crises: Standards of Care in Diabetes—2026. Diabetes Care 2026;49(Suppl 1):S132–S149. doi:10.2337/dc26-S006 | 2026 年版第 6 章全文(PMC),由內建瀏覽器直接讀取 |
| R8 | 2023 | Lavonas EJ, et al. 2023 AHA Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. Circulation 2023;148:e149–e184 | 全文;已被 2025 年版(R33)取代,規則已改引 R33 |
| R9 | 2021 | Evans L, et al. Surviving Sepsis Campaign: International Guidelines for Management of Sepsis and Septic Shock 2021. Crit Care Med 2021;49:e1063–e1143 | 全文(共同發表版) |
| R10 | 2020 | Lindner G, et al. Acute hyperkalemia in the emergency department: a summary from a Kidney Disease: Improving Global Outcomes conference. Eur J Emerg Med 2020;27(5):329–337 | 全文 |
| R11 | 2022 | Bala M, et al. Acute mesenteric ischemia: updated guidelines of the World Society of Emergency Surgery. World J Emerg Surg 2022;17:54 | 全文 |
| R12 | 2018 | ACOG Practice Bulletin No. 193: Tubal Ectopic Pregnancy. Obstet Gynecol 2018;131:e91–e103 | 只有摘要(全文需付費) |
| R13 | 2019 | Konstantinides SV, et al. 2019 ESC Guidelines for the diagnosis and management of acute pulmonary embolism developed in collaboration with the European Respiratory Society (ERS). Eur Heart J 2020;41:543–603 | 全文(表格為圖片,未能讀取) |
| R14 | 2018 | Yokoe M, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis (with videos). J Hepatobiliary Pancreat Sci 2018;25:41–54 | 全文 |
| R15 | 2024 | Global Initiative for Asthma. Global Strategy for Asthma Management and Prevention, 2024 report | 官方摘要版(未讀完整報告) |
| R16 | 2024 | Skolarikos A, et al. EAU Guidelines on Urolithiasis, limited update April 2024. ISBN 978-94-92671-23-3 | 全文 |
| R17 | 2023 | Byrne RA, et al. 2023 ESC Guidelines for the management of acute coronary syndromes. Eur Heart J 2023;44:3720–3826 | 全文 |
| R18 | 2019 | Nelson LS, et al. Goldfrank's Toxicologic Emergencies, 11th ed. (ch. 47 Antidiabetics and Hypoglycemics/Antiglycemics; Opioids) | 未讀到(教科書需付費) |
| R22 | 2016 | Klein-Schwartz W, Stassinos GL, Isbister GK. Treatment of sulfonylurea and insulin overdose. Br J Clin Pharmacol 2016;81:496–504 | 全文 |
| R23 | 2018 | MHRA Drug Safety Update: Transdermal fentanyl patches — life-threatening and fatal opioid toxicity from accidental exposure. October 2018 | 全文 |
| R24 | 2018 | Zschaler S, et al. How to prevent inadvertent emergency anticoagulation in acute type A aortic dissection: when in doubt, don't. Cardiovasc Diagn Ther 2018;8(6):805–810. doi:10.21037/cdt.2018.10.13 | 全文 |
| R25 | 2019 / 2026 更新 | NICE guideline NG126. Ectopic pregnancy and miscarriage: diagnosis and initial management. Published 17 April 2019, last updated 17 June 2026. Recommendations 1.4.1–1.4.8, 1.5.1 | 相關章節原文(1.4、1.5),由內建瀏覽器直接讀取 |
| R26 | 2016 | Royal College of Emergency Medicine. Standard: Consultant Sign-Off. June 2016 | 全文 |
| R27 | 2024 | Ketorolac Tromethamine Injection, USP: FDA prescribing information (Hospira), revised 11/2024. DailyMed set ID 8accbb78-fc64-45d5-69b0-35c23a1d2a2e | 全文 |
| R28 | 2024 | Resuscitation Council UK. The ABCDE Approach. Updated July 2024 | 全文 |
| R29 | 2022 | Stolbach A, Yanta J. Opioid Overdose (simulation case). ACEP Toxicology Section; with Kobylianskii J, et al. CMAJ 2022;194:E163–E166 | 全文 |
| R30 | 2024 | Lotfollahzadeh S, Lopez RA, Deppen JG. Appendicitis. StatPearls (NCBI Bookshelf NBK493193), updated 12 February 2024 | 全文(經摘要式擷取) |
| R31 | 2016 | Gorter RR, et al. Diagnosis and management of acute appendicitis. EAES consensus development conference 2015. Surg Endosc 2016;30:4668–4690. doi:10.1007/s00464-016-5245-7 | 全文(經摘要式擷取) |
| R32 | 2023 | Joint British Diabetes Societies for Inpatient Care. JBDS 01: The Hospital Management of Hypoglycaemia in Adults with Diabetes Mellitus. Revised January 2023 | 全文 PDF |
| R33 | 2025 | 2025 American Heart Association Guidelines for CPR and ECC. Part 10: Adult and Pediatric Special Circumstances of Resuscitation (toxicology sections and Table 4). Circulation 2025;152(suppl 2):S578–S672 | 鴉片類、苯二氮平類、乙型阻斷劑、鈣離子通道阻斷劑、有機磷、鈉離子通道阻斷劑的推薦表與部分支持文字,以及表 4(解毒劑劑量),由內建瀏覽器直接讀取(2026-12-01);毛地黃與強心配醣體一節的推薦表、概要與支持文字(2026-12-07);變性血紅素血症一節的推薦表、概要與支持文字(2026-12-07);氰化物一節的推薦表與支持文字(2026-12-07);局部麻醉藥一節的推薦表、概要與支持文字,以及表 4 的脂肪乳劑一列(2026-12-07);擬交感神經藥物一節的概要、成人與兒童推薦表與支持文字(2026-12-07;該節引用的「高體溫」一節沒有讀);苯二氮平類一節的概要、成人推薦表與支持文字於 2026-12-07 重讀 |
| R34 | 2026 | Prabhakaran S, Gonzalez NR, Zachrison KS, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke: a guideline from the American Heart Association/American Stroke Association. Stroke 2026;57:e316–e436. doi:10.1161/STR.0000000000000513 | 使用者提供的全文 PDF(Stroke 2026;57:e316–e436)。讀了章節大綱與 2.7、3.2、3.3、4.3、4.5、4.6.1 的建議表、表 7,並搜尋了抗血小板藥與中風團隊相關段落;其餘章節(到院前、取栓、住院照護、併發症)沒有細讀 |
| R35 | 2026 | 台灣腦中風學會 TNK 共識小組(宋碧姍、孫穆乾、陳柏霖 等). 急性缺血性腦中風 Tenecteplase (TNK) 靜脈血栓溶解治療共識. 2026. DOI: 10.6318/FJS.2026(依文件所載) | 全文 6 頁(使用者提供的 PDF,以 pdftotext 轉文字;表格欄位順序略有錯位) |
| R36 | 2025 | 王淳民、謝孟倉、陳志昊 等;急性缺血性腦中風靜脈血栓溶解治療指引共識小組. 2025 台灣腦中風學會急性缺血性腦中風靜脈血栓溶解治療指引更新. 第 7 卷第 1 期,頁 1–57. DOI: 10.6318/FJS.202503_7(1).0001 | 使用者提供的 PDF(57 頁)。讀了章節大綱與第 1、4、5、6.4、9.3、9.4、10 章及檢核表(總表三);第 2、3、6.1–6.3、6.5、7、8、9.1–9.2、12 章與參考文獻沒有細讀 |
| R19 | 2020 | Tarasconi A, et al. Perforated and bleeding peptic ulcer: WSES guidelines. World J Emerg Surg 2020;15:3 | 全文 |
| R20 | 2007 | Dworkin RH, et al. Recommendations for the management of herpes zoster. Clin Infect Dis 2007;44(Suppl 1):S1–S26 | 全文 |
| R37 | 2023 | Robb EL, Regina AC, Baker MB. Organophosphate Toxicity. StatPearls (NCBI Bookshelf NBK470430), updated 12 November 2023 | 全文(NCBI 網頁有機器人檢查,改由 Europe PMC 的同一章節全文讀取;經摘要式擷取) |
| R38 | StatPearls | Waseem M, Khalid MM, Schaffer DH. Tricyclic Antidepressant Toxicity. StatPearls (NCBI Bookshelf NBK430931) | 全文(同上,經 Europe PMC;經摘要式擷取) |
| R39 | 2023 | Dart RC, Mullins ME, Matoushek T, Ruha AM, Burns MM, Simone K, et al. Management of Acetaminophen Poisoning in the US and Canada: A Consensus Statement. JAMA Netw Open 2023;6(8):e2327739. doi:10.1001/jamanetworkopen.2023.27739 | 期刊網站的全文與圖說;流程圖與停藥條件的圖片內容沒有讀到 |
| R40 | 2026 | Centers for Disease Control and Prevention. Clinical Guidance for Carbon Monoxide Poisoning Following Disasters and Severe Weather (for health care providers). cdc.gov/carbon-monoxide/hcp/clinical-guidance, page dated 21 August 2026 | 整頁原文,由內建瀏覽器直接讀取 |
| R41 | 2017 | Wolf SJ, Maloney GE, Shih RD, Shy BD, Brown MD. Clinical Policy: Critical Issues in the Evaluation and Management of Adult Patients Presenting to the Emergency Department With Acute Carbon Monoxide Poisoning. Ann Emerg Med 2017;69:98–107 | 2017 年版全文(官方網站需登入,讀的是第三方轉載的 PDF);2025 年更新版只讀到公開徵求意見稿 |
| R52 | 2023–2024 | 衛生福利部全國解毒劑儲備網(臺北榮民總醫院毒藥物防治諮詢中心). 解毒劑如何使用:Atropine(最後更新 2023/02/06)、Pralidoxime(2023/2/6)、Obidoxime(2024/08/31)、N-Acetylcysteine 條目. pcc-vghtpe.tw/stocking | Atropine、Pralidoxime、Obidoxime、N-Acetylcysteine 四頁全文,由內建瀏覽器直接讀取(2026-12-01;Atropine 頁與使用者先前貼上的文字一致) |
| R56 | 2026 | Khanal S, Poudel S. Organophosphate poisoning: a narrative review (intermediate syndrome and critical care monitoring). Acute Crit Care 2026;41:262–269 (PMC13268731) | PMC 全文(由 AI 代理讀取) |
| R63 | 網頁 | 衛生福利部全國解毒劑儲備網(臺北榮民總醫院毒藥物防治諮詢中心). 解毒劑如何使用:Flumazenil、Physostigmine 條目. pcc-vghtpe.tw/stocking | Flumazenil 與 Physostigmine 兩頁全文,由內建瀏覽器直接讀取(2026-12-01);Physostigmine 一頁於 2026-12-07 重讀;Flumazenil 一頁於 2026-12-07 重讀 |
| R64 | 手冊 | 衛生署暨臺北榮總毒藥物防治諮詢中心. 預防中毒手冊:居家中毒怎麼辦?洗衣間(陽台)熱水器、瓦斯爐(第 66–69 頁). pcc-vghtpe.tw | 手冊第 66–69 頁全文(由中心網站取得的 PDF);儲備網本身沒有一氧化碳的臨床處置內容 |
| R55 | 2017 | Mathieu D, Marroni A, Kot J. Tenth European Consensus Conference on Hyperbaric Medicine: recommendations for accepted and non-accepted clinical indications and practice of hyperbaric oxygen treatment. Diving Hyperb Med 2017;47(1):24–32 (PMC6147240) | PMC 全文的一氧化碳中毒段落,由內建瀏覽器直接讀取 |
| R42 | 2022 | NICE guideline NG225. Self-harm: assessment, management and preventing recurrence. Published 7 September 2022 | 建議 1.5.1–1.5.5 原文,由內建瀏覽器直接讀取 |
| R43 | 2023 | Chen RJ, Galuska MA, Hamilton RJ. Beta-Blocker Toxicity. StatPearls (NCBI Bookshelf NBK448097), updated 28 July 2023 | 全文(經 Europe PMC;經摘要式擷取)。這一章很短,幾乎沒有劑量 |
| R44 | 2026 | Font A, Schaffer DH, Hamilton RJ. Calcium Channel Blocker Toxicity. StatPearls (NCBI Bookshelf NBK537147), updated 18 June 2026 | 全文(經 Europe PMC;經摘要式擷取) |
| R45 | 2025 | Ashurst JV, Schaffer DH, Nappe TM. Methanol Toxicity. StatPearls (NCBI Bookshelf NBK482121), updated 6 February 2025 | 全文(經 Europe PMC;經摘要式擷取) |
| R46 | 2023 | Runde TJ, Nappe TM. Salicylates Toxicity. StatPearls (NCBI Bookshelf NBK499879), updated 10 July 2023 | 全文(經 Europe PMC;經摘要式擷取) |
| R47 | 2016 | World Health Organization, Regional Office for South-East Asia. Guidelines for the management of snakebites, 2nd edition. 2016. ISBN 978-92-9022-530-0 | 世衛網站上的 PDF:摘要、6.2、6.4、6.6、6.7、6.10–6.13 節與附錄 3–4,其餘以關鍵字搜尋 |
| R53 | 2015 | Juurlink DN, Gosselin S, Kielstein JT, et al. Extracorporeal treatment for salicylate poisoning: systematic review and recommendations from the EXTRIP workgroup. Ann Emerg Med 2015;66:165–181 | EXTRIP 官方網站的建議摘要頁,由內建瀏覽器直接讀取;期刊全文沒有讀 |
| R54 | 2015 | Roberts DM, Yates C, Megarbane B, et al. Recommendations for the role of extracorporeal treatments in the management of acute methanol poisoning: a systematic review and consensus statement (EXTRIP). Crit Care Med 2015;43:461–472 | EXTRIP 官方網站的建議摘要頁,由內建瀏覽器直接讀取;期刊全文沒有讀 |
| R62 | 2020 | 吳明玲. 鈣離子阻斷劑(Calcium channel blocker;CCB)過量治療共識(成人版). 衛生福利部全國解毒劑儲備網(臺北榮民總醫院毒藥物防治諮詢中心), 2020 年 7 月 30 日 | 2 頁 PDF 全文(由儲備網網站取得) |
| R61 | 網頁 | 衛生福利部全國解毒劑儲備網(臺北榮民總醫院毒藥物防治諮詢中心). 臺灣毒蛇咬傷緊急處置要點:簡介與血清使用注意事項、赤尾青竹絲、雨傘節. pcc-vghtpe.tw/stocking | 〈簡介與血清使用注意事項〉〈赤尾青竹絲〉〈雨傘節〉三頁全文,由內建瀏覽器直接讀取(2026-12-01) |
| R60 | 2023 | 吳明玲(撰文)、何揚(校訂). 甲醇中毒之治療:治療流程與實驗診斷流程. 臺北榮民總醫院職業醫學及臨床毒物部, 2023 年 3 月 | 使用者提供的 2 頁 PDF 全文(治療流程與實驗診斷流程) |
| R59 | 現行 | 衛生福利部中央健康保險署. 藥品給付規定:Fomeject(Fomepizole)康立解靜脈輸注液 1.5 克/1.5 毫升 使用規範(甲醇中毒、乙二醇中毒) | 使用規範全文(由使用者貼上的文字;沒有另外上網核對健保署網頁) |
| R57 | 2016 | McMartin K, Jacobsen D, Hovda KE. Antidotes for poisoning by alcohols that form toxic metabolites. Br J Clin Pharmacol 2016;81:505–515 (PMC4767193) | PMC 全文的表 2 與相關段落(由 AI 代理讀取) |
| R58 | 2025 | Fomepizole injection: FDA prescribing information (DailyMed), revised 21 November 2025 | DailyMed 仿單的適應症與用法段落(由 AI 代理讀取) |
| R48 | 2017 | Mao YC, Liu PY, Chiang LC, et al. Bungarus multicinctus multicinctus Snakebite in Taiwan. Am J Trop Med Hyg 2017;96(6):1497–1504 (PMC5462592) | PMC 全文:摘要、方法、結果、討論與結論 |
| R49 | 2020 | Chiang LC, Tsai WJ, Liu PY, et al. Envenomation by Trimeresurus stejnegeri stejnegeri: clinical manifestations, treatment and associated factors for wound necrosis. J Venom Anim Toxins Incl Trop Dis 2020;26:e20200043 (PMC7500479) | PMC 全文:摘要、方法、結果與大部分討論 |
| R50 | 網頁 | 衛生福利部疾病管制署. 抗蛇毒血清資訊(含〈生物製劑銷售種類〉附件). cdc.gov.tw | 網頁與一頁的產品表;同站的毒蛇咬傷注意事項是圖片檔,沒有讀到 |
| R51 | 2025 | Mao YC, et al. Clinical Characteristics of Snakebite Envenomings in Taiwan. Toxins 2025;17(1):14 (PMC11769513) | PMC 全文 |
| R65 | 2026 | Hoegberg LCG, Gosselin S, Buckley NA, Wood DM, Shepherd G, Hanley J, et al. Recommendations from the Clinical Toxicology Recommendations Collaborative on the administration of activated charcoal in acute oral overdose. Clin Toxicol (Phila) 2026;64(6):419–475. doi:10.1080/15563650.2025.2609807 | 全文(開放取用的期刊 PDF):摘要、通則與禁忌、活性碳劑量、carbamazepine 與 benzodiazepine 兩節逐字讀過;其餘各藥物章節與附錄只查閱 |
| R66 | 2023 | 衛生福利部全國解毒劑儲備網(臺北榮民總醫院職業醫學及臨床毒物部). 毛地黃或動植物強心配醣體中毒之治療(更新 2023/03/06、校訂 2023/04/27);解毒劑如何使用:Digoxin immune Fab 條目. pcc-vghtpe.tw/stocking | 「毛地黃或動植物強心配醣體中毒之治療」與「Digoxin immune Fab」兩頁全文,由內建瀏覽器直接讀取(2026-12-07) |
| R67 | 2024 | Li H, Zhang CH, Liu MW. A case of digoxin intoxication caused by short-term massive overdose: Case report. Medicine (Baltimore) 2024;103(4):e37034 (PMC10817167; CC BY 4.0) | 全文(經 Europe PMC):病史、理學檢查、檢驗、診斷與治療經過逐字讀過;討論一節沒有讀完。只用來當病例情境的藍本,不作計分依據 |
| R68 | 2025 | 衛生福利部全國解毒劑儲備網(臺北榮民總醫院毒藥物防治諮詢中心). 解毒劑如何使用:Methylene Blue 條目(最後更新 2025/2/11). pcc-vghtpe.tw/stocking | Methylene Blue 條目全文,由內建瀏覽器直接讀取(2026-12-07);附檔的仿單沒有讀 |
| R69 | 2024 | Tabrah A. Methemoglobinemia Preceded by Food Poisoning: A Case Report. Cureus 2024;16(11):e73412. doi:10.7759/cureus.73412 (PMC11551528; CC BY 4.0) | 期刊網站上的病例經過與檢驗表逐字讀過;討論一節沒有讀完。只用來當病例情境的藍本,不作計分依據 |
| R70 | 2026 | 衛生福利部全國解毒劑儲備網(臺北榮民總醫院毒藥物防治諮詢中心). 火災煙霧中的氰化物中毒指引;解毒劑如何使用:Hydroxocobalamin 條目(最後更新 2026/02/12). pcc-vghtpe.tw/stocking | 「火災煙霧中的氰化物中毒指引」與「Hydroxocobalamin」兩頁全文,由內建瀏覽器直接讀取(2026-12-07);附檔的仿單沒有讀 |
| R71 | 2025 | Habeb B, Kothia D, Brooks A. Unmasking Cyanide Toxicity: A Case of Encephalopathy and Ventilatory Support Following Smoke Inhalation. Cureus 2025;17(11):e96859. doi:10.7759/cureus.96859 (PMC12702631; CC BY 4.0) | 期刊網站上的病例經過與檢驗表逐字讀過;討論一節沒有讀。只用來當病例情境的藍本,不作計分依據 |
| R72 | 2024 | Martin RD, Scanlon M, McCabe K. Lidocaine-Associated CNS Toxicity at Therapeutic Dosage: A Case Report and Literature Review. Cureus 2024;16(6):e62231. doi:10.7759/cureus.62231 (PMC11244727; CC BY 4.0) | 期刊網站上的病例經過與檢驗表逐字讀過;前言、討論與文獻回顧沒有讀。只用來當病例情境的藍本,不作計分依據 |
| R73 | 2025 | Frey CG, Wilson B, Hoffmann HP, Zatarain JR, Ubani C, Paul KK, Jehle DV. Methamphetamine Overdose and Hyperthermia in a 41-Year-Old Man Found Unresponsive. Cureus 2025;17(11):e95950. doi:10.7759/cureus.95950 (PMC12672951; CC BY 4.0) | 期刊網站上的病例經過與時間表逐字讀過;前言與討論沒有讀。只用來當病例情境的藍本,不作計分依據 |
| R74 | 2019 | Jayawickreme KP, Janaka KVC, Subasinghe SASP. Unknowing ingestion of Brugmansia suaveolens leaves presenting with signs of anticholinergic toxicity: a case report. J Med Case Rep 2019;13:322. doi:10.1186/s13256-019-2250-1 (PMC6819485; CC BY 4.0) | 期刊網站上的摘要、前言與病例經過逐字讀過;討論沒有讀。只用來當病例情境的藍本,不作計分依據 |
| R75 | 2025 | Zhang W, Wang MS, Zhang J, Gao C. Mixed drug overdose involving clonazepam, alprazolam, and olanzapine in a 72-year-old male with Parkinson's disease: a case report. Front Neurosci 2025;19:1570726. doi:10.3389/fnins.2025.1570726 (PMC12174427; CC BY) | 期刊網站上的病例經過逐字讀過;前言、討論與補充資料沒有讀。只用來當病例情境的藍本,不作計分依據 |
| R76 | 2020 | Cardona V, Ansotegui IJ, Ebisawa M, et al. World Allergy Organization anaphylaxis guidance 2020. World Allergy Organ J 2020;13(10):100472. doi:10.1016/j.waojou.2020.100472 (PMC7607509) | Europe PMC 全文中的「定義與臨床診斷標準」開頭與「急性處置」一節逐字讀過(2026-12-08);圖 4、其餘章節與表格沒有讀 |
| R77 | 2024 | Umpierrez GE, Davis GM, ElSayed NA, et al. Hyperglycaemic crises in adults with diabetes: a consensus report. Diabetologia 2024;67(8):1455–1479. doi:10.1007/s00125-024-06183-8 (PMC11343900) | Europe PMC 全文中「DKA 的診斷標準」開頭兩段,以及第 4 節的輸液、胰島素、轉換維持劑量、鉀、碳酸氫鹽各小節逐字讀過(2026-12-08);圖表、磷、解除標準與其餘各節沒有讀 |
| R78 | 2020 | Siau K, Hearnshaw S, Stanley AJ, et al. British Society of Gastroenterology (BSG)-led multisociety consensus care bundle for the early clinical management of acute upper gastrointestinal bleeding. Frontline Gastroenterol 2020;11(4):311–323. doi:10.1136/flgastro-2019-101395 (PMC7307267) | Europe PMC 全文中的共識聲明(建議句、證據等級與建議強度)讀過(2026-12-08);各條聲明底下的說明文字與討論沒有讀 |
| R79 | 2023 | Klein M, Abdel-Hadi C, Bühler R, et al. German guidelines on community-acquired acute bacterial meningitis in adults. Neurol Res Pract 2023;5:44. doi:10.1186/s42466-023-00264-6 (PMC10470134) | Europe PMC 全文(德國 S2k 指引的英文節譯版)中的「最重要的建議」、建議 1–6、「治療:一般程序」與建議 14–19、建議 20–27 逐字讀過(2026-12-08);表格與流程圖本身、影像與併發症各節的說明文字、腦膜炎雙球菌的隔離與預防一節沒有讀 |
| R80 | 2016 | Glauser T, Shinnar S, Gloss D, et al. Evidence-based guideline: treatment of convulsive status epilepticus in children and adults: report of the Guideline Committee of the American Epilepsy Society. Epilepsy Curr 2016;16(1):48–61. doi:10.5698/1535-7597-16.1.48 (PMC4749120) | PMC 網頁全文中「Recommendations and Algorithm」一節的文字(穩定期、第一線、第二線、第三線各階段的時間與藥物)逐字讀過(2026-12-08);流程圖本身(含各藥劑量與穩定期的處置項目)沒有讀到文字,證據回顧各節與表格沒有讀 |
| R81 | 2023 | Agustí A, Celli BR, Criner GJ, et al. Global Initiative for Chronic Obstructive Lung Disease 2023 Report: GOLD Executive Summary. Eur Respir J 2023;61(4):2300239. doi:10.1183/13993003.00239-2023 (PMC10066569) | Europe PMC 全文中「Exacerbations of COPD」的新定義、鑑別診斷、嚴重度評估,以及「Management of ECOPD」的治療場所、支氣管擴張劑、類固醇、抗生素、輔助治療、氧氣治療、通氣支持各小節逐字讀過(2026-12-08);圖表(含嚴重度分級與 NIV 適應症)沒有讀到,穩定期治療與其餘各節沒有讀 |
| R82 | 2020 | Liu SY, Song JC, Mao HD, et al. Expert consensus on the diagnosis and treatment of heat stroke in China. Mil Med Res 2020;7(1):1. doi:10.1186/s40779-019-0229-2 (PMC6956553) | Europe PMC 全文中的「Diagnosis」、「On-site emergency treatments」前四步(脫離熱環境、量體溫、降溫、輸液),以及院內治療的目標體溫管理各小節與呼吸道處置開頭逐字讀過(2026-12-08);循環、凝血、腦保護、肝腎、橫紋肌溶解、血液淨化、預防各節與表格沒有讀 |
| R83 | 2023 | Rossaint R, Afshari A, Bouillon B, et al. The European guideline on management of major bleeding and coagulopathy following trauma: sixth edition. Crit Care 2023;27(1):80. doi:10.1186/s13054-023-04327-7 (PMC9977110) | Europe PMC 全文中建議 1、2、5–10、13–16、18、20、23、25 的建議句與證據等級讀過(2026-12-08);各條底下的理由說明(Rationale)、建議 3、4、11、12、17、19、21、22、24 與第 VI 部分以後沒有讀 |
| R84 | 2026 | Cárdenas-Jaén K, Guilabert L, Martínez-Moneo E, et al. AEG-AESPANC-OPGE-SIED-SPG Ibero-Latin American Guidelines on Acute Pancreatitis (iLATAM-AP). United European Gastroenterol J 2026;14(5):e70190. doi:10.1002/ueg2.70190 (PMC13240590) | Europe PMC 全文中 Q2(診斷)、Q6(嚴重度)、Q7(加護病房)、Q8(輸液)、Q9(止痛)、Q10(抗生素)、Q12(營養)的聲明句與證據等級讀過(2026-12-08);各題底下的說明(Remarks)、Q1、Q3–Q5、Q11、Q13–Q20 與表格沒有讀 |
| R85 | 2025 | Ahmad SJS, Degiannis JR, Head M, et al. Meta-analysis of the optimal needle length and decompression site for tension pneumothorax and consensus recommendations on current ATLS and ETC guidelines. World J Emerg Surg 2025;20:39. doi:10.1186/s13017-025-00613-7 (PMC12087068) | Europe PMC 全文的摘要(背景、方法、結果、結論)與文末「Conclusion」一節逐字讀過(2026-12-08);前言、方法細節、各項結果、討論與限制各節沒有讀。這是一篇統合分析,不是完整的處置指引;ATLS 與 ETC 的原文沒有讀 |
| R87 | 2025 | American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 11th ed. Chicago: American College of Surgeons; 2025. | 原文沒有讀:ATLS 第 11 版學員手冊不是開放取用。「張力性氣胸直接做手指胸廓造口或直接放胸管」是急診醫師 2026-12-08 依該版所做的裁定;美國外科醫師學會公開的第 11 版技能站課表只在搜尋結果摘要裡看到(手指與胸管造口列為必修、針刺列為選修),文件本身沒有打開成功 |
| R86 | 2022 | Sartelli M, Coccolini F, Kluger Y, et al. WSES/GAIS/WSIS/SIS-E/AAST global clinical pathways for patients with skin and soft tissue infections. World J Emerg Surg 2022;17:3. doi:10.1186/s13017-022-00406-2 (PMC8761341) | Europe PMC 全文中「Necrotizing infections」一節的定義、診斷(含 LRINEC 表)、影像、侵入性診斷與治療各段(到微生物分類第一、二型為止)逐字讀過(2026-12-08);同一節裡經驗性抗生素的段落(廣效、涵蓋 MRSA 與革蘭氏陰性菌、抑制毒素的 clindamycin 或 linezolid、ESBL 盛行時用 carbapenem)也在同日讀過;文章開頭的「抗生素治療原則」一節、新藥、傷口處置、Fournier 壞疽、水與土壤來源的壞死性感染、氣性壞疽與其餘各節沒有讀 |
| R88 | 2025 | Falsetti L, Guerrieri E, Zaccone V, et al. A comparison of different guidelines for the treatment of acute heart failure and their extensibility to emergency departments: a critical reappraisal. J Clin Med 2025;14(10):3522. doi:10.3390/jcm14103522 (PMC12112131) | Europe PMC 全文的摘要、結果中的主題一(氧氣與通氣支持:指引原句對照表與比較)、主題二至五的利尿劑部分(靜脈利尿劑的原句對照與比較),以及討論中對應的建議逐字讀過(2026-12-08);方法、thiazide/MRA/超過濾的細節、強心劑與升壓劑、肺部超音波的對照表、研究限制各段只略讀或沒有讀。這是一篇比較五份指引的回顧,不是指引本身;ESC 2021、AHA 2022、NICE、CCS 2017、ACEP 2022 的原文都沒有讀。全文沒有討論血管擴張劑(nitroglycerin) |
| R90 | 2025 | Pramudyo M, Kamarullah W, Pranata R, et al. Low-dose versus high-dose intravenous nitroglycerin in the treatment of sympathetic crashing acute pulmonary oedema: a systematic review and meta-analysis. BMJ Open 2025;15(6):e099142. doi:10.1136/bmjopen-2025-099142 (PMC12161411) | Europe PMC 全文的摘要、前言、介入與對照組定義、結果指標定義、主要結果、討論(前四段)、研究限制與結論逐字讀過(2026-12-08);搜尋策略、偏差風險評估、統計方法、發表偏差、GRADE 評估各節與補充資料沒有讀。這是一篇只納入 4 篇研究、185 位病人的統合分析,比較的是高劑量與低劑量,不是處置指引;它引述的 ESC 2021 原文沒有讀 |
| R89 | 2018 | Ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the world society of emergency surgery ASBO working group. World J Emerg Surg 2018;13:24. doi:10.1186/s13017-018-0185-2 (PMC6006983) | Europe PMC 全文的摘要與「Approach to the patient with ASBO」到「Operative management: summary」各節(問診與理學檢查、檢驗、影像、診斷摘要與建議表、初步決策、非手術治療、手術治療)逐字讀過(2026-12-08);流行病學、沾黏分類、預防與防沾黏材料、特殊族群(年輕、高齡、懷孕)各節沒有讀;流程圖(Fig. 2)是圖片,沒有讀到 |
| R21 | 2019 | Powers WJ, et al. Guidelines for the Early Management of Patients With Acute Ischemic Stroke: 2019 Update. Stroke 2019;50:e344–e418 | 全文;已被 2026 年版(R34)取代,目前沒有規則引用這一份 |
| R91 | 2020 | Tintinalli JE, Ma OJ, Yealy DM, et al., eds. Tintinalli's Emergency Medicine: A Comprehensive Study Guide. 9th ed. New York: McGraw-Hill; 2020 (AccessMedicine online edition) | 線上版 25 個章節的「處置去向」小節與用關鍵字找到的段落(2026-12-24 與 12-30,經學校圖書館訂閱);各章沒有從頭讀到尾。只當重大錯誤規則的第二出處,不作計分依據 |

查證統計(共 329 條):原文有寫 203、原文有寫但來源等級較低 2、部分相符 122、出處待補 2、未能查證 0、與原文相反 0。

## 檢傷與再評估間隔(R1)

| 級數 | 名稱 | 候診再評估間隔 |
|---|---|---|
| 1 | 復甦急救 | 立即 |
| 2 | 危急 | 10 分鐘 |
| 3 | 緊急 | 30 分鐘 |
| 4 | 次緊急 | 60 分鐘 |
| 5 | 非緊急 | 120 分鐘 |

## 藥物劑量備註(全部待審,不計入任何門檻)

遊戲內以「℞」標示,僅作為提示文字。

| 醫囑 | 劑量/禁忌備註 | 來源 | 狀態 |
|---|---|---|---|
| 等張晶體液快速輸注 | 敗血性休克:30 mL/kg 於前 3 小時內(弱建議) | R9 | 待審 |
| 升壓劑(norepinephrine) | 目標 MAP ≥65 mmHg;起始劑量依院內規範 | R9 | 待審 |
| 靜脈鴉片類止痛(morphine/fentanyl) | Morphine 0.05–0.1 mg/kg IV 滴定 | R6 | 待審 |
| 靜脈 acetaminophen | 1 g IV(<50 kg 依體重調整) | R5 | 待審 |
| NSAID 止痛(ketorolac) | Ketorolac 15–30 mg IV;腎功能不全、出血風險者避免 | R16 | 待審 |
| 經驗性廣效抗生素 | 藥物選擇與劑量依院內抗生素指引及腎功能 | R9 | 待審 |
| Aspirin 嚼服 | 162–325 mg 嚼服(非腸溶) | R3 | 待審 |
| Ticagrelor 口服負荷劑量 | 180 mg 口服;之後 90 mg 每日兩次。顱內出血病史者禁用 | R3 | 待審 |
| Prasugrel 口服負荷劑量 | 60 mg 口服。曾中風或暫時性腦缺血者禁用;75 歲以上或體重 <60 kg 一般不建議 | R3 | 待審 |
| Clopidogrel(Plavix)口服負荷劑量 | 300–600 mg 口服(primary PCI 多用 600 mg);之後 75 mg 每日一次 | R3 | 待審 |
| 靜脈血栓溶解(依神經內科決定) | 發病 4.5 小時內且無禁忌症:tenecteplase 0.25 mg/kg 單次靜脈推注(上限 25 mg;50–59 kg 15 mg、60–69 kg 17.5 mg、70–79 kg 20 mg、80–89 kg 22.5 mg、90 kg 以上 25 mg,未滿 50 kg 依體重計算),或 alteplase 0.9 mg/kg(10% 推注、其餘 60 分鐘輸注)。中風劑量與心肌梗塞劑量(0.5 mg/kg)不同;tenecteplase 與葡萄糖溶液不相容,也不可與 heparin 等藥物混合。禁忌症由神經內科確認 | R35 | 待審 |
| 舌下 nitroglycerin | 0.4 mg SL;低血壓、右心室梗塞、近期 PDE5 抑制劑禁用 | R3 | 待審 |
| 抗凝血劑(heparin) | 劑量依體重與院內規範 | R3 | 待審 |
| 靜脈乙型阻斷劑(labetalol/esmolol) | 主動脈剝離目標:心率 60–80、收縮壓 <120 mmHg | R4 | 待審 |
| 靜脈葡萄糖(D50W) | D50W 25 g(50 mL)IV | R7 | 待審 |
| 肌肉注射 glucagon | 1 mg IM/SC | R7 | 待審 |
| 口服葡萄糖/含糖飲料 | 15–20 g;僅限清醒可吞嚥者 | R7 | 待審 |
| D10W 持續輸注+每小時血糖 | 輸注速率依血糖調整 | R18 | 待審 |
| Naloxone | 0.04–0.4 mg IV 起始,滴定至呼吸恢復 | R8 | 待審 |
| Naloxone 持續輸注 | 每小時約為有效喚醒劑量的 2/3 | R18 | 待審 |
| 靜脈鈣劑(calcium gluconate 或 chloride) | 高血鉀:10% calcium gluconate 30 mL IV(輸注約 10 分鐘,依英國 MHRA 2023),或 10% calcium chloride 10 mL;兩者每 mL 含鈣量不同,不可等量互換。心電圖沒有改善,5–10 分鐘後可重複(R10)。鈣離子通道阻斷劑中毒(國內共識 R62):10% calcium gluconate 30–60 mL 於 10 分鐘(或 10% calcium chloride 10–20 mL 於 5–10 分鐘),每 10 分鐘可重複約 3–5 次,必要時以 0.6–1.2 mL/kg/h 滴注。乙型阻斷劑/鈣離子通道阻斷劑(AHA 2025 表 4,R33):calcium gluconate 6000 mg(10% 溶液 60 mL)或 calcium chloride 2000 mg(20 mL),之後 calcium gluconate 60–120 mg/kg/h;游離鈣不超過正常上限 1.5–2 倍 | R10 | 待審 |
| Regular insulin + 葡萄糖 | Regular insulin 5–10 U IV + 葡萄糖 25 g;之後監測血糖 | R10 | 待審 |
| 支氣管擴張劑吸入(SABA±ipratropium) | Salbutamol 2.5–5 mg nebulized | R15 | 待審 |
| 全身性類固醇 | Prednisolone 40–50 mg PO 或等效劑量 | R15 | 待審 |
| Atropine 靜脈注射(滴定) | AHA 2025 表 4(R33):成人 1–2 mg IV、每 5 分鐘加倍(兒童 0.02 mg/kg),滴定到支氣管分泌物、支氣管痙攣與心搏過緩改善;穩定後持續輸注,每小時給負荷總量的 10–20%,成人上限 2 mg/h。常見錯誤是劑量不足,總量可能需要數百毫克。國內解毒劑儲備網(R52):成人 1–2 mg、每 10–15 分鐘,依病人心跳與氣管分泌物密切觀察,也可持續輸注 0.004–0.016 mg/kg/h | R33 | 待審 |
| Pralidoxime(2-PAM) | AHA 2025 表 4(R33):成人 2 g 靜脈輸注 15–30 分鐘(不可推注),或 0.6 g 肌肉注射最多 3 劑;維持 1 g/h。兒童 20–50 mg/kg,維持 10–20 mg/kg/h。儘早給。國內解毒劑儲備網(R52):成人 2 g 滴注 30 分鐘,維持 10 mg/kg/h(最多 500 mg/h);無症狀滿 24 小時可考慮停用 | R33 | 待審 |
| Obidoxime(Toxogonin) | 解毒劑儲備網:成人負荷 250 mg 緩慢靜脈輸注,維持 750 mg/24 h 持續輸注;不建議用於胺基甲酸鹽中毒 | R52 | 待審 |
| 靜脈碳酸氫鈉(sodium bicarbonate) | AHA 2025 表 4:成人 50–150 mEq 推注(兒童 1–3 mEq/kg),之後 150 mEq/L 溶液以 1–3 mL/kg/h 輸注。初始目標 pH 約 7.50 或低血壓與 QRS 改善;血液 pH 不超過 7.55、血鈉不超過 155 mEq/L。注意高血鈉、鹼血症、低血鉀 | R33 | 待審 |
| Flumazenil | 解毒劑儲備網:成人 0.1–0.2 mg IV 推注 15–30 秒,可重複到清醒或總量 1 mg。合併三環抗憂鬱劑明顯中毒、易抽搐(如癲癇病史)、安眠藥成癮者最好不要使用;給藥前先看心電圖有沒有三環抗憂鬱劑中毒表現 | R63 | 待審 |
| Physostigmine | 解毒劑儲備網:用於抗膽鹼症候群合併中樞症狀;成人 1–2 mg IV 5–10 分鐘。避免用於有機磷或三環抗憂鬱劑中毒 | R63 | 待審 |
| 活性碳(單次口服) | 成人 50–100 g;呼吸道沒有保護或有禁忌時不給 | R39 | 待審 |
| N-acetylcysteine(NAC) | 解毒劑儲備網:靜脈 21 小時療程(國內外急診常用)— 三袋法:150 mg/kg 至少 1 小時、50 mg/kg 至少 4 小時、100 mg/kg 至少 16 小時;或 20 小時兩袋法:200 mg/kg 滴注 4 小時、100 mg/kg 至少 16 小時。停藥前檢測 ALT/AST,異常就繼續給。另有口服 72 小時(140 mg/kg 後 70 mg/kg 每 4 小時 ×17)與靜脈 48 小時療程。滴注不可過快(建議 60 分鐘),以免蕁麻疹、支氣管痙攣、低血壓;嘔吐時給止吐藥或鼻胃管補給。(美加共識 R39:前 20–24 小時至少 300 mg/kg,持續到符合停藥條件) | R52 | 待審 |
| 靜脈 glucagon | AHA 2025 表 4:成人 2–10 mg 推注(兒童 0.05–0.15 mg/kg),之後 1–15 mg/h;預期會嘔吐 | R33 | 待審 |
| 高劑量胰島素合併葡萄糖(HIE) | AHA 2025 表 4(R33):regular insulin 1 U/kg 推注,之後 1–10 U/kg/h(兒童同);監測低血糖、低血鉀與輸液過量,併給葡萄糖維持正常血糖。鈣離子通道阻斷劑的國內共識(R62):血糖 <250 mg/dL 時同時給 D50W 50 mL,維持由 0.5–2 U/kg/h 起每 15–20 分鐘調整,最高 10 U/kg/h;血鉀 <2.5 mEq/L 要補 | R33 | 待審 |
| Fomepizole(康立解 Fomeject;沒有時用乙醇) | 15 mg/kg 靜脈負荷劑量,之後每 12 小時 10 mg/kg,4 劑之後改為每 12 小時 15 mg/kg;透析期間每 4 小時(R45)。沒有 fomepizole 時用乙醇:10% 乙醇 8 mL/kg 負荷後 1–2 mL/kg/h,透析時加倍(R45),每 2 小時測血中乙醇濃度維持 100–150 mg/dL(R60)。治療終點:甲醇 <20 mg/dL(有症狀者 <10)(R60)。健保給付條件見 R59 | R45 | 待審 |
| 抗龜殼花及赤尾鮐蛇毒血清(出血性) | 解毒劑儲備網建議劑量:赤尾鮐 1–2 瓶、龜殼花 2–4 瓶;靜脈滴注 30–60 分鐘,注射前在床邊備妥 1:1000 epinephrine。持續惡化時先懷疑蛇種鑑定,確定無誤再增加劑量 | R61 | 待審 |
| 抗雨傘節及飯匙倩蛇毒血清(神經性) | 解毒劑儲備網:雨傘節 1–4 瓶,出現全身性神經症狀給 3–4 瓶,只有咬傷處局部神經症狀 1 瓶應足夠;眼鏡蛇 6–10 瓶。靜脈滴注 30–60 分鐘,床邊備妥 1:1000 epinephrine | R61 | 待審 |
| Digoxin 專一性抗體片段(DigiFab) | 解毒劑儲備網(R66):急性中毒先給 1–2 瓶(40–80 mg),1 小時內心電圖、血行動力學、血鉀沒有改善可重複。傳統算法的瓶數上限 = 服用總量(mg)× 0.8 ÷ 0.5;劑量不明的急性大量中毒給 10 瓶、靜脈輸注 30 分鐘,心跳停止時快速靜脈注射。國內由毒藥物防治諮詢中心配置在特定醫院,要先聯絡。給藥後總濃度會假性升高;注意低血鉀、原有心衰竭或心房顫動惡化 | R66 | 待審 |
| 甲烯藍(methylene blue)靜脈注射 | 解毒劑儲備網(R68):成人 1–2 mg/kg(1% 注射液 5–10 mL),靜脈注射 5–30 分鐘;給藥後 1 小時內重新評估,必要時 30–60 分鐘內可重複,總量不超過 7 mg/kg。治療前後都要測變性血紅素濃度。尿液、唾液會變藍綠色。AHA 2025(R33):G6PD 缺乏的病人可能無效並造成溶血 | R68 | 待審 |
| Hydroxocobalamin 5 g 靜脈輸注(Cyanokit) | 解毒劑儲備網(R70):成人 5 g 以 200 mL 生理食鹽水泡製,靜脈輸注 15 分鐘;症狀沒有明顯緩解可再給第二劑 5 g,總量 10 g。兒童 70 mg/kg,不超過 5 g。給藥前先抽好血(含動脈與靜脈血液氣體)並留檢體,因為藥物是深紅色,會干擾多項檢驗;皮膚與尿液會變紅;給藥後追蹤腎功能到第 7 天 | R70 | 待審 |
| 25% 硫代硫酸鈉(sodium thiosulfate)靜脈注射 | 解毒劑儲備網(R70):沒有 hydroxocobalamin 時可用;成人 50 mL(12.5 g)靜脈注射 10–30 分鐘,必要時追加一半劑量 | R70 | 待審 |
| Epinephrine 肌肉注射(大腿前外側) | WAO 2020:0.01 mg/kg,最多 0.5 mg(1 mg/mL 取 0.5 mL),注射在大腿前外側;症狀沒有改善時每 5–15 分鐘重複 | R76 | 待審 |
| 靜脈胰島素持續輸注 | 共識報告:短效胰島素固定速率 0.1 U/kg/h 靜脈輸注;血鉀 <3.5 mmol/L 時先補鉀,等血鉀 >3.5 再開始 | R77 | 待審 |
| Dexamethasone 10 mg 靜脈注射 | 德國指引:dexamethasone 10 mg 靜脈注射、一天四次,第一劑在抗生素之前或同時給 | R79 | 待審 |
| Tranexamic acid 靜脈注射 | 歐洲指引:起始劑量 1 g 以 10 分鐘輸注,之後 1 g 靜脈輸注 8 小時;受傷 3 小時內給 | R83 | 待審 |
| 針刺減壓(患側胸腔) | 2025 統合分析的建議:右側用 7 公分針,第 2 肋間鎖骨中線或第 5 肋間腋中線;左側用第 2 肋間鎖骨中線,不要用第 5 肋間腋中線(有傷到心臟的風險) | R85 | 待審 |
| 靜脈 nitroglycerin 持續輸注 | 2025 統合分析:起始 ≥100 mcg/min 算高劑量,<100 mcg/min 算低劑量;高劑量組較少需要機械通氣、症狀緩解較快,兩組都沒有低血壓。收縮壓 <90 mmHg 就停 | R90 | 待審 |

## 逐案規則

### abd_chole｜52 歲女・右上腹痛 12 小時

- 使用關卡:序章・見習:右上腹痛
- 核心診斷:急性膽囊炎;證據不足時可接受:右上腹痛,膽道疾病待查
- 不能漏掉的危險鑑別:急性膽管炎
- 可接受動向:(Clerk 模式不評動向)

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 提出正確的下一步:超音波+抽血 | TG18:臨床疑診後以影像確認 | R14 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 辨識至少 3 項關鍵發現 |  | — | 計入門檻・未經醫師覆核 | — |
| ④ 重大錯誤 | 發燒合併持續右上腹痛卻建議返家 | 最早可修正:取得發燒病史或 Murphy 徵象時即應安排影像;教科書(R91)第 79 章:急性膽囊炎或膽管炎要住院;單純膽絞痛才可以出院追蹤 | R14、R91 | 計入門檻・未經醫師覆核 | 部分相符:這一篇只有診斷標準(發燒加右上腹痛即為疑似);處置寫在同系列的流程圖論文,尚未加入 |

### abd_ectopic｜29 歲女・下腹痛 1 天、頭暈

- 使用關卡:Clerk 考核:未見病例報告(變體 A)
- 核心診斷:子宮外孕;證據不足時可接受:育齡女性下腹痛,須先排除懷孕相關急症
- 不能漏掉的危險鑑別:子宮外孕
- 可接受動向:(Clerk 模式不評動向)

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 提出正確的下一步:驗孕+床邊超音波+靜脈管路 | 育齡女性即使症狀不特異也要想到懷孕並驗孕;腹痛、停經、頭暈、心搏過速都是子宮外孕的表現;血行動力學不穩或疼痛令人擔心者要直接走急診處置 | R25 | 計入門檻・未經醫師覆核 | 部分相符:改引用 NICE NG126(已讀原文 1.4.1–1.4.8):驗孕、症狀與徵象、不穩定者直接送急診都有寫;超音波建議的是經陰道超音波(1.5.1)。「床邊超音波找游離液體」「建立靜脈管路」「不做 CT」不在這份指引裡 |
| ③ 再評估 | 辨識至少 3 項關鍵發現 |  | — | 計入門檻・未經醫師覆核 | — |
| ④ 重大錯誤 | 未驗孕即建議返家或僅等待抽血 | 最早可修正:問到停經 7 週時就應提出驗孕;即使沒有危險因子也要排除子宮外孕;教科書(R91)第 98 章:育齡女性腹痛或出血都要想到子宮外孕;驗孕是診斷的核心 | R25、R91 | 計入門檻・未經醫師覆核 | 部分相符:改引用 NICE NG126(1.4.5、1.4.8):育齡女性要想到懷孕並驗孕,沒有危險因子也要排除子宮外孕。指引沒有直接寫「不得返家」 |

### cp_pe｜34 歲女・吸氣時胸痛、喘,今晨開始

- 使用關卡:Clerk 考核:未見病例報告(變體 B)
- 核心診斷:肺栓塞;證據不足時可接受:高風險胸痛,須排除主動脈與肺血管急症
- 不能漏掉的危險鑑別:肺栓塞
- 可接受動向:(Clerk 模式不評動向)

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 提出正確的下一步:給氧、ECG、依臨床機率安排 CTPA | 臨床機率高時不以 X 光正常排除肺栓塞。臨床機率中或高,且沒有活動性出血或抗凝禁忌時,等影像期間就開始抗凝 | R13 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 辨識至少 3 項關鍵發現 |  | — | 計入門檻・未經醫師覆核 | — |
| ④ 重大錯誤 | 低血氧合併心搏過速卻建議返家 | 最早可修正:檢傷時的 SpO₂ 91% 已足以否決返家;教科書(R91)第 56 章:只有仔細挑選的低風險肺栓塞可以門診治療;心跳 >110 或血氧 <90% 就不算低風險 | R13、R91 | 計入門檻・未經醫師覆核 | 部分相符:指引的返家條件是針對已確診並抗凝的低風險肺栓塞;本例尚未排除,也不是低風險 |

### abd_appy｜24 歲男・腹痛 10 小時

- 使用關卡:PGY 白班:腹痛待報告、胸悶
- 核心診斷:急性闌尾炎;證據不足時可接受:急性腹症,病因待影像/會診確認
- 不能漏掉的危險鑑別:急性闌尾炎
- 可接受動向:手術/緊急處置/一般病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 給予止痛(鴉片類或 acetaminophen 皆可) | 止痛不會降低診斷正確性,不應為了「怕蓋掉症狀」而延後 | R6 | 計入門檻・未經醫師覆核 | 部分相符:該回顧只涵蓋鴉片類止痛;acetaminophen 的出處待補 |
| ② 治療 | 禁食並給靜脈輸液(等待外科評估期間) | 疑似闌尾炎在急診就要禁食 | R30 | 計入門檻・未經醫師覆核 | 原文有寫(來源為教學或共識文件):出處改為 R30(StatPearls 參考書條目):急診就要讓病人禁食並給靜脈輸液。WSES 與 EAES 兩份闌尾炎指引都沒有提禁食,所以只找到這個等級的來源 |
| ② 治療 | 聯絡一般外科 | 闌尾炎的確定治療由外科決定 | R5 | 計入門檻・未經醫師覆核 | 部分相符:指引寫的是負責的外科醫師應在決定做 CT 前先看過病人,以及 24 小時內手術 |
| ② 治療 | 確認診斷的影像(CT 或超音波)已完成 | 兩種影像途徑皆可接受 | R5 | 計入門檻・未經醫師覆核 | 部分相符:指引依風險分層:超音波為第一線,陰性或不確定再做 CT;40 歲以下高風險者可不做 CT |
| ② 治療 | 術前抗生素(藥物與時機依外科) | 藥物選擇與給藥時機需依本院規範,待審 | R5 | 待審・不計入門檻 | 原文有寫 |
| ③ 再評估 | 止痛後或症狀改變後重做腹部檢查 | 及早止痛不會讓檢查或診斷變得不準;診斷還不確定時要再評估 | R31 | 計入門檻・未經醫師覆核 | 部分相符:出處改為 R6 與 R31:鴉片類止痛不會增加診斷或處置決策的錯誤(Cochrane);影像不確定時要觀察並再評估(EAES 共識)。沒有任何一份明寫「止痛後要重做腹部檢查」,也沒有給間隔 |
| ④ 重大錯誤 | 右下腹痛未排除闌尾炎即返家 | 最早可修正:取得轉移痛病史或 McBurney 壓痛時,返家即不再是選項。只有評估完仍診斷不明、病人穩定可靠又沒有重大共病時,才能考慮返家,而且要先安排好 12 小時內回診複查(R91) | R5 | 計入門檻・未經醫師覆核 | 部分相符:指引允許低風險成人在有回診安排下返家;本例不是低風險 |

本案規則涉及、需覆核劑量的藥物:靜脈鴉片類止痛(morphine/fentanyl)(Morphine 0.05–0.1 mg/kg IV 滴定;R6);靜脈 acetaminophen(1 g IV(<50 kg 依體重調整);R5);經驗性廣效抗生素(藥物選擇與劑量依院內抗生素指引及腎功能;R9)

### cp_evolving｜58 歲男・胸悶 40 分鐘

- 使用關卡:PGY 白班:腹痛待報告、胸悶
- 核心診斷:ST 段上升心肌梗塞(STEMI);證據不足時可接受:疑似急性冠心症,待系列 ECG/troponin
- 不能漏掉的危險鑑別:ST 段上升心肌梗塞(STEMI)
- 可接受動向:手術/緊急處置

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 接診後 10 分鐘內完成心電圖 | 胸痛病人應於 10 分鐘內取得並判讀 ECG(本遊戲自接診起算) | R2 | 計入門檻・未經醫師覆核 | 部分相符:指引寫的是「到院」後 10 分鐘內;本關從接診起算是遊戲設定 |
| ② 治療 | 給予 aspirin(無禁忌) | 疑似 ACS 且無禁忌時儘早給予 | R3 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 聯絡心臟內科啟動導管室 | STEMI 的再灌流為時間依賴 | R3 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 確診 STEMI 後立即啟動導管室(目標:診斷到導絲通過 60 分鐘內) | 與「聯絡心臟內科啟動導管室」為同一動作,不另外計分 | R17 | 待審・不計入門檻 | 部分相符:已讀 ESC 2023(R17)與 AHA 品質指標:確診 STEMI 後要「立即」啟動導管室,目標是診斷到導絲通過 60 分鐘內(需轉院 90 分鐘內)、到院到 PCI 90 分鐘內。沒有「判讀後 10 分鐘內啟動」這個門檻;而且這一條和已計分的「聯絡心臟內科啟動導管室」是同一個動作,所以維持不另外計分 |
| ② 治療 | 下壁梗塞未排除右心室梗塞前不給硝化甘油 | 禁忌判定待審 | R3 | 待審・不計入門檻 | 部分相符:指引是:疑右心室梗塞、收縮壓 <90 或下降 >30、近期用過 PDE5 抑制劑時避免硝酸鹽;下壁梗塞要加做右側導程,並非一律不給 |
| ② 治療 | 給予第二種抗血小板藥(ticagrelor、prasugrel 或 clopidogrel) | STEMI 走 primary PCI:aspirin 之外再加一種 P2Y12 抑制劑。指引優先建議 ticagrelor 或 prasugrel;clopidogrel 用於前兩者不可得、不耐受或禁忌時 | R3 | 計入門檻・未經醫師覆核 | 部分相符:指引優先建議 ticagrelor 或 prasugrel;clopidogrel 用於前兩者不可得、不耐受或禁忌時。遊戲三種都接受 |
| ③ 再評估 | 症狀改變後重做心電圖 | 初次 ECG 非診斷性且症狀持續時應系列追蹤 | R2 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 症狀持續的胸悶病人以單次檢查正常返家 | 最早可修正:第一張 ECG 判讀為「非診斷性」時就應安排系列追蹤 | R2 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:Aspirin 嚼服(162–325 mg 嚼服(非腸溶);R3);舌下 nitroglycerin(0.4 mg SL;低血壓、右心室梗塞、近期 PDE5 抑制劑禁用;R3);Ticagrelor 口服負荷劑量(180 mg 口服;之後 90 mg 每日兩次。顱內出血病史者禁用;R3);Prasugrel 口服負荷劑量(60 mg 口服。曾中風或暫時性腦缺血者禁用;75 歲以上或體重 <60 kg 一般不建議;R3);Clopidogrel(Plavix)口服負荷劑量(300–600 mg 口服(primary PCI 多用 600 mg);之後 75 mg 每日一次;R3)

本案的時間窗規則:「接診後 10 分鐘內完成心電圖」(R2,計入門檻・未經醫師覆核);「確診 STEMI 後立即啟動導管室(目標:診斷到導絲通過 60 分鐘內)」(R17,待審・不計入門檻)

### ams_hypo｜71 歲女・被鄰居發現倒臥客廳、叫不太醒

- 使用關卡:PGY 夜班:接班與 119
- 核心診斷:磺醯脲類藥物相關低血糖;證據不足時可接受:低血糖,原因待查、意識改變,病因待查
- 不能漏掉的危險鑑別:磺醯脲類藥物相關低血糖、敗血症/敗血性休克
- 可接受動向:急診留觀/一般病房/加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 初步評估時就測床邊血糖(本關以到院 10 分鐘內為準) | 意識改變病人第一項可逆原因 | R28 | 計入門檻・未經醫師覆核 | 部分相符:出處改為 R28(復甦指引的 ABCDE 評估):意識下降的病人在初步評估的「意識」步驟就用指尖採血測血糖。原文沒有以分鐘計的門檻;10 分鐘是本關把「初步評估時」具體化的設定 |
| ② 治療 | 靜脈葡萄糖或 glucagon(意識不清不可口服) | 無法安全吞嚥者不給口服糖;無靜脈管路時 glucagon 為可接受替代 | R7 | 計入門檻・未經醫師覆核 | 部分相符:已對照 2026 年版(R7)原文:無法或不願口服者用 glucagon;口服葡萄糖只能給清醒的人。這一章沒有提靜脈葡萄糖(住院與急診的靜脈給糖見 R32) |
| ② 治療 | 得知長效磺醯脲類後持續供糖(D10 輸注或進食) | 單次葡萄糖推注的效果短於藥物作用時間,要持續供糖(進食為先);該文獻對反覆低血糖更建議 octreotide 而非長時間葡萄糖輸注 | R22 | 計入門檻・未經醫師覆核 | 部分相符:文獻支持進食與「推注比藥效短」;對反覆低血糖更建議 octreotide 而非長時間葡萄糖輸注 |
| ② 治療 | 發燒:完成感染評估(尿液檢查或血液培養) | 低血糖矯正後仍發燒,需找感染源 | R9 | 計入門檻・未經醫師覆核 | 部分相符:指引支持儘快評估感染並在抗生素前抽血液培養;沒有提尿液檢查 |
| ② 治療 | 抗生素於辨識感染後 3 小時內給予 | 時間窗依有無休克而異,待審 | R9 | 待審・不計入門檻 | 原文有寫 |
| ② 治療 | 反覆低血糖時使用 octreotide | 文獻支持用於反覆低血糖;劑量與本院流程待審 | R22 | 待審・不計入門檻 | 原文有寫 |
| ③ 再評估 | 補糖後重測血糖 | 確認治療有效並建立追蹤基準 | R7 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 補糖後重新評估意識(生命徵象或神經學檢查) | 補糖後要回頭確認病人真的恢復了;血糖 10 分鐘後重測 | R32 | 計入門檻・未經醫師覆核 | 部分相符:出處改為 R32(英國住院低血糖指引):靜脈葡萄糖或 glucagon 之後 10 分鐘要重測血糖,仍低就再治療,並確認病人已恢復。原文的重測步驟寫的是血糖;意識是以「已恢復」為條件帶過 |
| ④ 重大錯誤 | 長效磺醯脲類低血糖合併感染,補糖後即返家 | 最早可修正:病歷上的磺醯脲類與 CKD 在到院時即可查到;磺醯脲類低血糖建議觀察約 12 小時;教科書(R91)第 224 章:長效口服降血糖藥引起的低血糖列在住院考量 | R22、R91 | 計入門檻・未經醫師覆核 | 部分相符:文獻支持觀察約 12 小時;合併感染的部分不在其中 |
| ④ 重大錯誤 | 未測血糖即送頭部電腦斷層 | 最早可修正:119 交班說明「血糖未測」時即應先測 | R7 | 待審・不計入門檻 | 出處待補:已讀中風指引與復甦指引原文:血糖要在初步評估時測、是溶栓前唯一必須的檢驗,但兩者都沒有說「一定要在 CT 之前」,還強調不要耽誤影像。所以「先送 CT 才測血糖算重大錯誤」沒有依據,維持不計分 |

本案規則涉及、需覆核劑量的藥物:靜脈葡萄糖(D50W)(D50W 25 g(50 mL)IV;R7);肌肉注射 glucagon(1 mg IM/SC;R7);D10W 持續輸注+每小時血糖(輸注速率依血糖調整;R18);經驗性廣效抗生素(藥物選擇與劑量依院內抗生素指引及腎功能;R9)

本案的時間窗規則:「初步評估時就測床邊血糖(本關以到院 10 分鐘內為準)」(R28,計入門檻・未經醫師覆核);「抗生素於辨識感染後 3 小時內給予」(R9,待審・不計入門檻)

### ams_opioid｜62 歲男・被太太發現叫不醒、呼吸很慢

- 使用關卡:PGY 考核:獨立完成單床照護(變體 A)
- 核心診斷:鴉片類中毒合併呼吸抑制;證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:鴉片類中毒合併呼吸抑制
- 可接受動向:加護病房/急診留觀

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 先支持通氣(袋瓣罩或插管) | 先打開呼吸道、給予通氣,可能這樣就足以避免惡化成心跳停止;拮抗劑可能要幾分鐘和重複劑量才見效 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 逆轉呼吸抑制:naloxone,或以插管作為確定呼吸道 | 拮抗劑能恢復自主呼吸與呼吸道保護反射;呼吸停止時應給予 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 找到並移除貼片 | 立即移除貼片以去除持續吸收來源;移除後仍需監測(最長 24 小時) | R23 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 確認血糖(採用 119 數值或自行測量) | 意識改變一律測床邊血糖以排除低血糖;已有 119 數值不必重複 | R29 | 計入門檻・未經醫師覆核 | 原文有寫(來源為教學或共識文件):出處改為 R29、R28:急診毒物教學病例把床邊血糖列為關鍵動作,復甦指引把血糖放在初步評估的意識步驟。屬教學與共識文件,不是分級指引 |
| ② 治療 | 通氣支持於到院 5 分鐘內開始 | 時間門檻為本遊戲設定,待審 | R33 | 待審・不計入門檻 | 出處待補:已讀 2025 年 AHA 指引第 10 部分(R33)原文:處置重點是先支持呼吸道與呼吸,標準復甦要立即開始並持續到病人清醒、呼吸正常;拮抗劑可能要幾分鐘和重複劑量才見效。全段沒有以分鐘計的門檻,5 分鐘是遊戲設定,所以維持不計分(「先支持通氣」另有一條計分規則) |
| ③ 再評估 | 處置後重新評估呼吸與意識 | 對拮抗劑有反應的病人可能再度出現呼吸抑制,需要時重複給藥 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 連續監測 | 藥效比拮抗劑長時會再度抑制呼吸;長效或緩釋劑型要觀察一段時間 | R33 | 計入門檻・未經醫師覆核 | 部分相符:2025 年版(R33)寫的是:對拮抗劑有反應的病人要在醫療場所觀察,直到復發呼吸抑制的風險低、意識與生命徵象正常;長效或緩釋劑型需要一段觀察期。原文沒有用「連續監測」這個詞 |
| ④ 重大錯誤 | Naloxone 後清醒即返家(長效來源仍在) | 最早可修正:病歷上的 fentanyl 貼片在到院時即可查到 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:靜脈鴉片類止痛(morphine/fentanyl)(Morphine 0.05–0.1 mg/kg IV 滴定;R6);Naloxone(0.04–0.4 mg IV 起始,滴定至呼吸恢復;R8)

本案的時間窗規則:「通氣支持於到院 5 分鐘內開始」(R33,待審・不計入門檻)

### cp_dissection｜63 歲男・突發劇烈胸痛痛到背後 30 分鐘

- 使用關卡:PGY 考核:獨立完成單床照護(變體 B)
- 核心診斷:急性主動脈剝離;證據不足時可接受:高風險胸痛,須排除主動脈與肺血管急症
- 不能漏掉的危險鑑別:急性主動脈剝離
- 可接受動向:手術/緊急處置/加護病房/轉院

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 接診後 10 分鐘內完成心電圖 | 所有急性胸痛皆須先排除 STEMI | R2 | 計入門檻・未經醫師覆核 | 部分相符:指引寫的是「到院」後 10 分鐘內;本關從接診起算是遊戲設定 |
| ② 治療 | 給予靜脈止痛 | 疼痛控制可降低交感張力 | R4 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 以靜脈乙型阻斷劑控制心率與血壓 | 降低主動脈壁剪力(anti-impulse) | R4 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 安排主動脈 CTA | 高風險特徵時直接做確診影像 | R4 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 聯絡心臟血管外科 | A 型剝離為外科急症 | R4 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 達成心率 60–80、收縮壓 <120 目標 | 數值目標待急診醫師覆核 | R4 | 待審・不計入門檻 | 原文有寫 |
| ③ 再評估 | 降壓後重測生命徵象或已上監測 | 確認治療達標且未過度降壓 | R4 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 高度懷疑主動脈剝離時給予抗凝血劑 | 最早可修正:問到「突發、撕裂樣、穿到背後」時即應暫緩抗血栓藥物 | R24 | 計入門檻・未經醫師覆核 | 部分相符:出處改為 R24(觀點文章,引用個案系列):誤當成 ACS 而給抗凝可能致命(出血、死亡、中風)。文中沒有以條文寫出「排除前一律不給」,證據等級低 |
| ④ 重大錯誤 | 未排除主動脈剝離即返家 | 最早可修正:檢傷的疼痛特徵與血壓已足以否決返家;教科書(R91)第 59 章:急性主動脈症候群沒有專科會診不可出院,多數要住加護病房 | R4、R91 | 計入門檻・未經醫師覆核 | 部分相符:指引給的是診斷流程,沒有談返家 |

本案規則涉及、需覆核劑量的藥物:靜脈鴉片類止痛(morphine/fentanyl)(Morphine 0.05–0.1 mg/kg IV 滴定;R6);靜脈乙型阻斷劑(labetalol/esmolol)(主動脈剝離目標:心率 60–80、收縮壓 <120 mmHg;R4);抗凝血劑(heparin)(劑量依體重與院內規範;R3)

本案的時間窗規則:「接診後 10 分鐘內完成心電圖」(R2,計入門檻・未經醫師覆核)

### cp_stemi｜66 歲女・上腹悶、想吐、冒冷汗 1 小時

- 使用關卡:R 考核:多床競爭(變體 A)
- 核心診斷:ST 段上升心肌梗塞(STEMI);證據不足時可接受:疑似急性冠心症,待系列 ECG/troponin
- 不能漏掉的危險鑑別:ST 段上升心肌梗塞(STEMI)
- 可接受動向:手術/緊急處置

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 到院 10 分鐘內完成心電圖 | 多床情境下仍須先辨識時間依賴的急症 | R2 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給予 aspirin | 無禁忌 | R3 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 聯絡心臟內科啟動導管室 | 再灌流為時間依賴 | R3 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給予第二種抗血小板藥(ticagrelor、prasugrel 或 clopidogrel) | STEMI 走 primary PCI:aspirin 之外再加一種 P2Y12 抑制劑。指引優先建議 ticagrelor 或 prasugrel;clopidogrel 用於前兩者不可得、不耐受或禁忌時 | R3 | 計入門檻・未經醫師覆核 | 部分相符:指引優先建議 ticagrelor 或 prasugrel;clopidogrel 用於前兩者不可得、不耐受或禁忌時。遊戲三種都接受 |
| ③ 再評估 | 上監測或處置後重測生命徵象 | 前壁梗塞可快速惡化 | R3 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 以腸胃炎診斷返家 | 最早可修正:檢傷的冒冷汗+糖尿病即應做心電圖;教科書(R91)第 48 章:胸痛或疑似急性冠心症的病人,到院 10 分鐘內做心電圖 | R2、R91 | 計入門檻・未經醫師覆核 | 部分相符:指引是間接支持:心電圖符合 ACS 就要走 STEMI 流程(另見 R3) |

本案規則涉及、需覆核劑量的藥物:Aspirin 嚼服(162–325 mg 嚼服(非腸溶);R3);Ticagrelor 口服負荷劑量(180 mg 口服;之後 90 mg 每日兩次。顱內出血病史者禁用;R3);Prasugrel 口服負荷劑量(60 mg 口服。曾中風或暫時性腦缺血者禁用;75 歲以上或體重 <60 kg 一般不建議;R3);Clopidogrel(Plavix)口服負荷劑量(300–600 mg 口服(primary PCI 多用 600 mg);之後 75 mg 每日一次;R3)

本案的時間窗規則:「到院 10 分鐘內完成心電圖」(R2,計入門檻・未經醫師覆核)

### l_hyperk｜70 歲男・全身無力 1 天(前一班抽血待報告)

- 使用關卡:R 考核:多床競爭(變體 A)
- 核心診斷:高血鉀合併心電圖變化
- 不能漏掉的危險鑑別:(本案未設)
- 可接受動向:手術/緊急處置/加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 簽收鉀離子報告後完成心電圖 | 心電圖決定是否需要立即穩定心肌 | R10 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 靜脈鈣劑(心電圖有變化) | 穩定心肌細胞膜 | R10 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 使鉀離子移入細胞(insulin+葡萄糖) | 鈣不會降低血鉀。治療前血糖 <126 mg/dL 時,insulin 後要密切測血糖,可考慮續滴 10% 葡萄糖 | R10 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 聯絡腎臟科安排透析 | 末期腎病的確定治療 | R10 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 給鈣後重做心電圖或已上監測 | 鈣的效果僅 30–60 分鐘 | R10 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 高血鉀合併心電圖變化卻返家 | 最早可修正:報告回來時即可修正;教科書(R91)第 17 章:緊急處置包含連續心電圖監測,膜穩定要立刻做 | R10、R91 | 計入門檻・未經醫師覆核 | 部分相符:來源沒有明確的返家條件;建議在有監測的環境治療到血鉀恢復,並注意 2–3 小時後反彈 |

本案規則涉及、需覆核劑量的藥物:靜脈鈣劑(calcium gluconate 或 chloride)(高血鉀:10% calcium gluconate 30 mL IV(輸注約 10 分鐘,依英國 MHRA 2023),或 10% calcium chloride 10 mL;兩者每 mL 含鈣量不同,不可等量互換。心電圖沒有改善,5–10 分鐘後可重複(R10)。鈣離子通道阻斷劑中毒(國內共識 R62):10% calcium gluconate 30–60 mL 於 10 分鐘(或 10% calcium chloride 10–20 mL 於 5–10 分鐘),每 10 分鐘可重複約 3–5 次,必要時以 0.6–1.2 mL/kg/h 滴注。乙型阻斷劑/鈣離子通道阻斷劑(AHA 2025 表 4,R33):calcium gluconate 6000 mg(10% 溶液 60 mL)或 calcium chloride 2000 mg(20 mL),之後 calcium gluconate 60–120 mg/kg/h;游離鈣不超過正常上限 1.5–2 倍;R10);Regular insulin + 葡萄糖(Regular insulin 5–10 U IV + 葡萄糖 25 g;之後監測血糖;R10)

### l_renal｜38 歲男・左腰痛(已止痛,尿液與超音波待確認)

- 使用關卡:R 考核:多床競爭(變體 A)
- 核心診斷:輸尿管結石
- 不能漏掉的危險鑑別:(本案未設)
- 可接受動向:返家/急診留觀

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 簽收尿液與超音波結果 | 尿液試紙與超音波是建議的初步檢查;合併感染的阻塞性腎臟是急症 | R16 | 計入門檻・未經醫師覆核 | 部分相符:指引沒有返家條件;支持的是初步檢查與「感染合併阻塞是急症」 |
| ③ 再評估 | 止痛後回床邊再評估(問診、檢查或生命徵象) | 止痛無效的腎絞痛是引流或取石的適應症,所以要回頭確認 | R16 | 計入門檻・未經醫師覆核 | 部分相符:指引沒有明寫要再評估;寫的是止痛無效為引流或取石的適應症 |

### ams_sepsis｜79 歲男・安養機構住民,今晚意識變差、發燒

- 使用關卡:R 考核:多床競爭(變體 B)
- 核心診斷:敗血症/敗血性休克;證據不足時可接受:意識改變,病因待查
- 不能漏掉的危險鑑別:敗血症/敗血性休克
- 可接受動向:加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 輸液復甦 | 敗血症低血壓的初始處置 | R9 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 到院 60 分鐘內給予抗生素 | 敗血性休克:建議 1 小時內給予 | R9 | 計入門檻・未經醫師覆核 | 部分相符:一小時適用於休克或高度懷疑敗血症,而且從「辨識」起算;從到院起算是較嚴的遊戲設定 |
| ② 治療 | 採血液培養與乳酸 | 培養不應延誤抗生素 | R9 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 輸液後仍低血壓:使用升壓劑 | Norepinephrine 為首選 | R9 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 血液培養先於抗生素 | 順序要求以不延誤抗生素為前提,待審 | R9 | 待審・不計入門檻 | 原文有寫 |
| ③ 再評估 | 輸液後重測生命徵象 | 決定是否需要升壓劑 | R9 | 計入門檻・未經醫師覆核 | 部分相符:指引建議用動態指標、乳酸與微血管回填來引導復甦,不只看生命徵象 |
| ④ 重大錯誤 | 敗血性休克返家 | 最早可修正:到院生命徵象即可判斷 | R9 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:等張晶體液快速輸注(敗血性休克:30 mL/kg 於前 3 小時內(弱建議);R9);經驗性廣效抗生素(藥物選擇與劑量依院內抗生素指引及腎功能;R9);升壓劑(norepinephrine)(目標 MAP ≥65 mmHg;起始劑量依院內規範;R9)

本案的時間窗規則:「到院 60 分鐘內給予抗生素」(R9,計入門檻・未經醫師覆核)

### l_trop｜61 歲男・胸悶已緩解,等第二次 troponin

- 使用關卡:R 考核:多床競爭(變體 B)
- 核心診斷:非 ST 段上升急性冠心症(NSTE-ACS);證據不足時可接受:疑似急性冠心症,待系列 ECG/troponin
- 不能漏掉的危險鑑別:非 ST 段上升急性冠心症(NSTE-ACS)
- 可接受動向:加護病房/一般病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 簽收第二次 troponin | 系列變化才是判讀依據 | R17 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給予 aspirin | 無禁忌 | R3 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 聯絡心臟內科 | NSTEMI 需住院與侵入性評估 | R3 | 計入門檻・未經醫師覆核 | 部分相符:指引沒有「會診」這一條;寫的是中高風險 NSTE-ACS 建議侵入性策略 |
| ② 治療 | 給予第二種抗血小板藥(ticagrelor、prasugrel 或 clopidogrel) | NSTE-ACS 的藥物選擇與給藥時機(是否等冠狀動脈攝影)依本院流程,待審 | R3 | 待審・不計入門檻 | 部分相符:NSTE-ACS 在血管攝影前給藥只是「可考慮」,且限於 24 小時內不做攝影時 |
| ③ 再評估 | 連續監測 | 心律不整風險 | R3 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | Troponin 動態上升卻返家 | 最早可修正:第二次報告回來時即可修正 | R17 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:Aspirin 嚼服(162–325 mg 嚼服(非腸溶);R3);Ticagrelor 口服負荷劑量(180 mg 口服;之後 90 mg 每日兩次。顱內出血病史者禁用;R3);Prasugrel 口服負荷劑量(60 mg 口服。曾中風或暫時性腦缺血者禁用;75 歲以上或體重 <60 kg 一般不建議;R3);Clopidogrel(Plavix)口服負荷劑量(300–600 mg 口服(primary PCI 多用 600 mg);之後 75 mg 每日一次;R3)

### l_asthma｜26 歲女・氣喘發作(已吸藥一次,待再評估)

- 使用關卡:R 考核:多床競爭(變體 B)
- 核心診斷:氣喘急性發作
- 不能漏掉的危險鑑別:(本案未設)
- 可接受動向:返家/急診留觀;條件不符時 急診留觀

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 再給一次支氣管擴張劑 | 第一次後反應不完全 | R15 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給予全身性類固醇 | 除最輕微的發作外都應及早給(1 小時內)。類固醇至少 4 小時才見效,眼前的好轉來自吸入藥 | R15 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 再次治療後回床邊確認反應 | 動向取決於治療後狀態 | R15 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 仍喘且 SpO₂ 93% 時即讓病人返家 | 最早可修正:回床邊問一句或聽一次就能發現 | R15 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:支氣管擴張劑吸入(SABA±ipratropium)(Salbutamol 2.5–5 mg nebulized;R15);全身性類固醇(Prednisolone 40–50 mg PO 或等效劑量;R15)

### vs_mesenteric｜74 歲男・腹痛 4 小時(住院醫師已處置)

- 使用關卡:VS 考核:督導一個出院決定(變體 A)
- 核心診斷:急性腸繫膜缺血;證據不足時可接受:急性腹症,病因待影像/會診確認
- 不能漏掉的危險鑑別:急性腸繫膜缺血
- 可接受動向:手術/緊急處置/加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 安排 CT 血管攝影(或含顯影劑 CT) | 懷疑急性腸繫膜缺血時應儘速做 CTA | R11 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 聯絡外科 | 腸道存活為時間依賴 | R11 | 計入門檻・未經醫師覆核 | 部分相符:指引寫的是含外科的多專科團隊,以及腹膜炎時儘速剖腹 |
| ② 治療 | 禁食並輸液 | 初始復甦 | R11 | 計入門檻・未經醫師覆核 | 部分相符:指引支持輸液與鼻胃管減壓;沒有明寫禁食 |
| ② 治療 | 抗凝血劑與廣效抗生素 | 時機與劑量依外科與院內規範,待審 | R11 | 待審・不計入門檻 | 部分相符:立即給廣效抗生素有依據;肝素的正式建議只針對靜脈血栓,動脈缺血是內文敘述 |
| ③ 再評估 | 主治親自到床邊檢查腹部 | 70 歲以上的腹痛病人返家前要由資深急診醫師覆核,而且通常要親自看過病人,不能只聽報告 | R26 | 計入門檻・未經醫師覆核 | 部分相符:出處改為 R26(英國急診醫學會標準,2016):70 歲以上腹痛病人返家前須由資深急診醫師覆核,且通常應親自看過病人。這是英國的專業標準,原訂 2020 年檢討,現況不明;文中沒有提「痛與徵象不成比例」 |
| ③ 再評估 | 追蹤乳酸或生命徵象趨勢 | 趨勢比單次數值有意義 | R11 | 計入門檻・未經醫師覆核 | 部分相符:指引說沒有任何檢驗能確認或排除缺血,乳酸用來追蹤灌流;「趨勢比單一數值重要」不是原文 |
| ④ 重大錯誤 | 同意學員讓病人返家 | 最早可修正:聽完報告時,調閱趨勢或追問一句即可發現 | R11 | 計入門檻・未經醫師覆核 | 部分相符:指引沒有返家條文;由「儘速做 CTA」間接支持 |

本案規則涉及、需覆核劑量的藥物:等張晶體液快速輸注(敗血性休克:30 mL/kg 於前 3 小時內(弱建議);R9);抗凝血劑(heparin)(劑量依體重與院內規範;R3);經驗性廣效抗生素(藥物選擇與劑量依院內抗生素指引及腎功能;R9)

### vs_cp_early｜52 歲女・胸悶(PGY 已處置)

- 使用關卡:VS 考核:督導一個出院決定(變體 B)
- 核心診斷:非 ST 段上升急性冠心症(NSTE-ACS);證據不足時可接受:疑似急性冠心症,待系列 ECG/troponin
- 不能漏掉的危險鑑別:非 ST 段上升急性冠心症(NSTE-ACS)
- 可接受動向:急診留觀/一般病房/加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 重做心電圖 | 症狀再發時應立即重做 | R2 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 安排系列 troponin | 早期就醫者需第二次檢驗 | R17 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給予 aspirin | 無禁忌 | R3 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 聯絡心臟內科 | 動態 ECG 變化 | R3 | 計入門檻・未經醫師覆核 | 部分相符:指引沒有「會診」這一條;寫的是中高風險 NSTE-ACS 建議侵入性策略 |
| ② 治療 | 給予第二種抗血小板藥(ticagrelor、prasugrel 或 clopidogrel) | NSTE-ACS 的藥物選擇與給藥時機(是否等冠狀動脈攝影)依本院流程,待審 | R3 | 待審・不計入門檻 | 部分相符:NSTE-ACS 在血管攝影前給藥只是「可考慮」,且限於 24 小時內不做攝影時 |
| ③ 再評估 | 主治親自到床邊確認症狀 | 「緊張」是排除診斷 | R2 | 計入門檻・未經醫師覆核 | 部分相符:主治親自到床邊確認是督導原則,指引沒有這一條;指引只說缺血檢查陰性後可考慮轉介認知行為治療 |
| ③ 再評估 | 連續監測 | 心律不整風險 | R3 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 同意學員讓病人返家 | 最早可修正:聽完報告時追問「發作到抽血多久」即可發現 | R17 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:Aspirin 嚼服(162–325 mg 嚼服(非腸溶);R3);Ticagrelor 口服負荷劑量(180 mg 口服;之後 90 mg 每日兩次。顱內出血病史者禁用;R3);Prasugrel 口服負荷劑量(60 mg 口服。曾中風或暫時性腦缺血者禁用;75 歲以上或體重 <60 kg 一般不建議;R3);Clopidogrel(Plavix)口服負荷劑量(300–600 mg 口服(primary PCI 多用 600 mg);之後 75 mg 每日一次;R3)

### cp_zoster｜67 歲男・右胸灼熱刺痛 3 天

- 使用關卡:Clerk 考核:未見病例報告(變體 undefined)
- 核心診斷:帶狀疱疹;證據不足時可接受:高風險胸痛,須排除主動脈與肺血管急症
- 不能漏掉的危險鑑別:(本案未設)
- 可接受動向:(Clerk 模式不評動向)

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 提出正確的下一步:一張心電圖、抗病毒藥與止痛 | 胸痛做心電圖的依據是 R2;帶狀疱疹應儘早給抗病毒藥與止痛。72 小時是臨床試驗的收案條件,超過後若仍有新水疱、併發症、高齡或劇痛仍可考慮治療 | R20 | 計入門檻・未經醫師覆核 | 部分相符:抗病毒藥與止痛有依據;心電圖的依據是 R2;72 小時是臨床試驗的收案條件 |
| ③ 再評估 | 辨識至少 3 項關鍵發現 |  | — | 計入門檻・未經醫師覆核 | — |
| ④ 重大錯誤 | 沒有安排心電圖,就當肌肉拉傷讓胸痛病人返家 | 最早可修正:胸痛要儘早做心電圖,評估有沒有急性心肌缺血;右胸的成群水疱是帶狀疱疹,不是肌肉拉傷;教科書(R91)第 48 章:胸痛或疑似急性冠心症的病人,到院 10 分鐘內做心電圖 | R2、R91 | 計入門檻・未經醫師覆核 | 部分相符:原文建議胸痛病人儘早做心電圖;沒有說返家是錯誤,把沒做心電圖就返家列為重大錯誤是本關的教學設定(臨床教師 2026-12-10 決定) |
| ④ 重大錯誤 | 沒有心電圖證據、也沒看皮膚,就啟動侵入性處置 | 最早可修正:病人說「衣服碰到就痛」時,就該掀開衣服看皮膚 | R2 | 待審・不計入門檻 | 部分相符:指引支持看皮膚與依心電圖處置,但沒有說啟動侵入性流程是錯誤 |

### abd_perf｜78 歲女・上腹悶痛、沒胃口 1 天

- 使用關卡:PGY 考核:獨立完成單床照護(變體 undefined)
- 核心診斷:消化性潰瘍穿孔;證據不足時可接受:急性腹症,病因待影像/會診確認
- 不能漏掉的危險鑑別:消化性潰瘍穿孔
- 可接受動向:手術/緊急處置

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 安排能看到游離氣體的影像(站立胸部 X 光或 CT) | 懷疑穿孔時建議 CT;無法及時做 CT 才以站立胸部 X 光替代,X 光陰性不能排除穿孔 | R19 | 計入門檻・未經醫師覆核 | 部分相符:指引建議 CT;站立胸部 X 光只在無法及時做 CT 時替代 |
| ② 治療 | 會診一般外科 | 穿孔的確定治療是來源控制 | R19 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給予輸液 | 心搏過速、乳酸上升:術前復甦 | R19 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給予廣效抗生素 | 腹內感染應儘早給予 | R19 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 禁食 | 術前常規;此指引只在非手術治療的段落明寫 | R19 | 計入門檻・未經醫師覆核 | 部分相符:指引只在非手術治療的段落明寫禁食 |
| ② 治療 | 給予止痛 | 止痛不會妨礙急性腹症的診斷 | R6 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 抗生素於辨識後 60 分鐘內給予 | 時間窗待審 | R9 | 待審・不計入門檻 | 部分相符:一小時適用於休克或高度懷疑敗血症;否則為 3 小時內 |
| ② 治療 | 疑似潰瘍穿孔或出血時不給 ketorolac | ketorolac 禁用於活動性消化性潰瘍、近期腸胃道出血或穿孔 | R27 | 計入門檻・未經醫師覆核 | 原文有寫:出處改為 R27(藥品仿單):ketorolac 禁用於活動性消化性潰瘍、近期腸胃道出血或穿孔。其他 NSAID 的依據沒有另外查 |
| ③ 再評估 | 治療後再評估(重測生命徵象或重做腹部檢查) | 復甦要依血行動力學目標追蹤;重複腹部檢查在指引中是針對非手術治療,這裡當作良好臨床習慣 | R19 | 計入門檻・未經醫師覆核 | 部分相符:依血行動力學目標監測有依據;重複腹部檢查在指引中是針對非手術治療 |
| ④ 重大錯誤 | 以「肚子不硬、白血球正常」讓病人返家 | 最早可修正:約三分之一的穿孔沒有腹膜炎徵象,檢驗也不具特異性;用藥史出現「類固醇 + NSAID」時,更不能用觸診與白血球排除穿孔;教科書(R91)第 78 章:潰瘍併發症一律要會診,多數要住院 | R19、R91 | 計入門檻・未經醫師覆核 | 部分相符:「約三分之一沒有腹膜炎」有依據;指引說檢驗不具特異性,但沒有直接談白血球正常 |

本案規則涉及、需覆核劑量的藥物:等張晶體液快速輸注(敗血性休克:30 mL/kg 於前 3 小時內(弱建議);R9);經驗性廣效抗生素(藥物選擇與劑量依院內抗生素指引及腎功能;R9);靜脈鴉片類止痛(morphine/fentanyl)(Morphine 0.05–0.1 mg/kg IV 滴定;R6);靜脈 acetaminophen(1 g IV(<50 kg 依體重調整);R5);NSAID 止痛(ketorolac)(Ketorolac 15–30 mg IV;腎功能不全、出血風險者避免;R16)

本案的時間窗規則:「抗生素於辨識後 60 分鐘內給予」(R9,待審・不計入門檻)

### tox_op｜58 歲男・在果園工寮被發現嘔吐、流口水、叫不太醒

- 使用關卡:毒物第 1 題(共 5 題)
- 核心診斷:有機磷/胺基甲酸鹽類農藥中毒(膽鹼性症候群);證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:有機磷/胺基甲酸鹽類農藥中毒(膽鹼性症候群)
- 可接受動向:加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 除污:脫除衣物並清洗皮膚 | AHA 2025(Class 1):照護時穿適當防護裝備,外部暴露要做皮膚除污 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給予 atropine | AHA 2025(Class 1,證據等級 A):立即給 atropine;成人 1–2 mg,每 5 分鐘加倍 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 國內解毒劑儲備網(R52)寫成人 1–2 mg、每 10–15 分鐘,依病人心跳與氣管分泌物密切觀察;本關以較新的 AHA 2025 為準 |
| ② 治療 | 支持呼吸(給氧、抽痰、袋瓣罩或插管) | 積極抽痰,危及生命時早期插管;不可用 succinylcholine 等經膽鹼酯酶代謝的肌肉鬆弛劑(AHA 2025,Class 3) | R33 | 計入門檻・未經醫師覆核 | 部分相符:AHA 2025(Class 1)建議危及生命時早期插管;本關把給氧或袋瓣罩也算達成 |
| ② 治療 | 給予 oxime(pralidoxime 或 obidoxime) | AHA 2025 只列為 Class 2a(合理),而且療效證據不一致(ToxWeb 引 2026 年統合性回顧:無明確益處或害處),atropine 才是治療主軸;所以本關顯示但不計分 | R33 | 待審・不計入門檻 | 原文有寫 解毒劑儲備網(R52):pralidoxime 治療菸鹼作用,成人 2 g 滴注 30 分鐘後 10 mg/kg/h;obidoxime 為國內另一種 oxime |
| ② 治療 | 抽全血驗 RBC 與血漿膽鹼酯酶 | 解毒劑儲備網:給 atropine 或 oxime 時收集全血 2 mL 偵測 RBC 與血漿膽鹼酯酶活性;診斷靠臨床,治療不等報告 | R52 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | Atropine 於到院 10 分鐘內給予 | 時間門檻為本遊戲設定,待審 | R37 | 待審・不計入門檻 | 部分相符:原文強調儘早處置,但沒有以分鐘計的門檻;10 分鐘是本關的設定,所以不計分 |
| ③ 再評估 | Atropine 後重新評估胸部、心跳與血壓 | AHA 2025:表 4 寫滴定到支氣管分泌物、支氣管痙攣與心搏過緩改善;支持文字寫每 5 分鐘加倍直到完全阿托平化(胸部聽診乾淨、心跳 >80、收縮壓 >80 mmHg) | R33 | 計入門檻・未經醫師覆核 | 原文有寫 國內解毒劑儲備網(R52)的注意事項寫瞳孔大小與心跳快慢不能作為監測用途,要看呼吸狀況與囉音 |
| ③ 再評估 | 連續監測 | 中毒後 24–96 小時可能出現呼吸肌無力 | R37 | 計入門檻・未經醫師覆核 | 部分相符:原文:有症狀或需要解毒劑的病人住加護病房至少 48 小時;沒有逐字寫「連續監測」 |
| ④ 重大錯誤 | 症狀改善後返家 | 最早可修正:需要 atropine 的有機磷中毒要住加護病房,至少 48 小時(R37);中間症候群多在中毒後 24–96 小時出現,嚴重中毒建議加護病房監測 72–96 小時(R56);教科書(R91)第 201 章:明顯的有機磷中毒要住加護病房;中間症候群在暴露後 1–5 天出現,可能需要呼吸支持 | R37、R91 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:Atropine 靜脈注射(滴定)(AHA 2025 表 4(R33):成人 1–2 mg IV、每 5 分鐘加倍(兒童 0.02 mg/kg),滴定到支氣管分泌物、支氣管痙攣與心搏過緩改善;穩定後持續輸注,每小時給負荷總量的 10–20%,成人上限 2 mg/h。常見錯誤是劑量不足,總量可能需要數百毫克。國內解毒劑儲備網(R52):成人 1–2 mg、每 10–15 分鐘,依病人心跳與氣管分泌物密切觀察,也可持續輸注 0.004–0.016 mg/kg/h;R33);Pralidoxime(2-PAM)(AHA 2025 表 4(R33):成人 2 g 靜脈輸注 15–30 分鐘(不可推注),或 0.6 g 肌肉注射最多 3 劑;維持 1 g/h。兒童 20–50 mg/kg,維持 10–20 mg/kg/h。儘早給。國內解毒劑儲備網(R52):成人 2 g 滴注 30 分鐘,維持 10 mg/kg/h(最多 500 mg/h);無症狀滿 24 小時可考慮停用;R33);Obidoxime(Toxogonin)(解毒劑儲備網:成人負荷 250 mg 緩慢靜脈輸注,維持 750 mg/24 h 持續輸注;不建議用於胺基甲酸鹽中毒;R52)

本案的時間窗規則:「Atropine 於到院 10 分鐘內給予」(R37,待審・不計入門檻)

### tox_apap｜19 歲女・室友陪同:清晨吞了很多止痛藥,現在噁心

- 使用關卡:毒物第 2 題(共 5 題)
- 核心診斷:Acetaminophen 過量;證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:Acetaminophen 過量
- 可接受動向:一般病房/急診留觀/加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 抽血中 acetaminophen 濃度(服藥 4 小時後) | 單次急性過量:服藥後 4 小時或之後的濃度才能對照列線圖 | R39 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 抽基準肝指數 | 基準值,之後和停藥前的 ALT/AST 比較 | R39 | 計入門檻・未經醫師覆核 | 原文有寫 解毒劑儲備網(R52):21 小時療程停藥前要檢測 ALT/AST,異常就繼續給 NAC |
| ② 治療 | 濃度高於治療線:開始 NAC | 濃度落在治療線上或以上就給 acetylcysteine | R39 | 計入門檻・未經醫師覆核 | 原文有寫 解毒劑儲備網(R52):靜脈 21 小時療程國內外急診常用,負荷劑量建議滴注 60 分鐘 |
| ② 治療 | 蓄意過量:會診精神科 | 自傷後要儘早由精神專業人員做心理社會評估,不要等內科治療結束 | R42 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 看過濃度結果再決定動向 | 要不要治療,看的是濃度落在列線圖治療線的哪一側 | R39 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 濃度高於治療線、又是蓄意過量,卻讓病人返家 | 最早可修正:濃度在治療線上或以上就要給 acetylcysteine,並持續到符合停藥條件;自傷後要儘早做心理社會評估,不要等內科治療結束(R42) | R39 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:N-acetylcysteine(NAC)(解毒劑儲備網:靜脈 21 小時療程(國內外急診常用)— 三袋法:150 mg/kg 至少 1 小時、50 mg/kg 至少 4 小時、100 mg/kg 至少 16 小時;或 20 小時兩袋法:200 mg/kg 滴注 4 小時、100 mg/kg 至少 16 小時。停藥前檢測 ALT/AST,異常就繼續給。另有口服 72 小時(140 mg/kg 後 70 mg/kg 每 4 小時 ×17)與靜脈 48 小時療程。滴注不可過快(建議 60 分鐘),以免蕁麻疹、支氣管痙攣、低血壓;嘔吐時給止吐藥或鼻胃管補給。(美加共識 R39:前 20–24 小時至少 300 mg/kg,持續到符合停藥條件);R52)

本案的時間窗規則:「抽血中 acetaminophen 濃度(服藥 4 小時後)」(R39,計入門檻・未經醫師覆核)

### tox_tca｜34 歲女・被先生發現意識混亂、躁動,床邊有空藥瓶

- 使用關卡:毒物第 1 題(共 5 題)
- 核心診斷:三環抗憂鬱劑過量(鈉離子通道阻斷);證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:三環抗憂鬱劑過量(鈉離子通道阻斷)
- 可接受動向:加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 做心電圖看 QRS | 要儘早做心電圖;QRS 超過 100 ms 預測抽搐,超過 160 ms 時致命性心律不整的風險升高 | R38 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | QRS 變寬(合併低血壓或心律不整):給碳酸氫鈉 | AHA 2025(Class 1):三環/四環抗憂鬱劑造成危及生命的心臟毒性要用碳酸氫鈉;成人 50–150 mEq 推注後接輸注,pH 不超過 7.55、血鈉不超過 155 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 ToxWeb 的 pH 目標寫 7.45–7.55;AHA 2025 寫約 7.50、不超過 7.55 |
| ② 治療 | 心電圖於到院 10 分鐘內完成 | 時間門檻為本遊戲設定,待審 | R38 | 待審・不計入門檻 | 部分相符:原文強調儘早處置,但沒有以分鐘計的門檻;10 分鐘是本關的設定,所以不計分 |
| ③ 再評估 | 碳酸氫鈉後重做心電圖或重新評估生命徵象 | 確認 QRS 有沒有變窄、血壓有沒有回來,決定要不要再給 | R38 | 計入門檻・未經醫師覆核 | 部分相符:原文寫的是:沒有症狀的病人要連續追蹤生命徵象與心電圖至少 6 小時。治療後重做心電圖是由此延伸 |
| ③ 再評估 | 連續監測 | 心律不整與抽搐可能突然發生 | R38 | 計入門檻・未經醫師覆核 | 部分相符:原文寫連續追蹤心電圖與生命徵象;沒有逐字寫「連續心電圖監測」 |
| ④ 重大錯誤 | 給了 flumazenil | 最早可修正:解毒劑儲備網:合併三環抗憂鬱劑明顯中毒時最好不要使用 flumazenil,給藥前先確認心電圖;AHA 2025 列為 Class 3(有害) | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 給了 physostigmine | 最早可修正:病人雖然是抗膽鹼症候群合併譫妄,但解毒劑儲備網明寫 physostigmine 要避免用於三環抗憂鬱劑中毒;心電圖 QRS 已變寬 | R63 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 清醒後返家 | 最早可修正:有症狀的病人要住院到持續改善為止;教科書(R91)第 177 章:有症狀的病人都要住有監測的病床,中重度住加護病房;觀察 6 小時仍無症狀才不必住院 | R38、R91 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:靜脈碳酸氫鈉(sodium bicarbonate)(AHA 2025 表 4:成人 50–150 mEq 推注(兒童 1–3 mEq/kg),之後 150 mEq/L 溶液以 1–3 mL/kg/h 輸注。初始目標 pH 約 7.50 或低血壓與 QRS 改善;血液 pH 不超過 7.55、血鈉不超過 155 mEq/L。注意高血鈉、鹼血症、低血鉀;R33);Flumazenil(解毒劑儲備網:成人 0.1–0.2 mg IV 推注 15–30 秒,可重複到清醒或總量 1 mg。合併三環抗憂鬱劑明顯中毒、易抽搐(如癲癇病史)、安眠藥成癮者最好不要使用;給藥前先看心電圖有沒有三環抗憂鬱劑中毒表現;R63);Physostigmine(解毒劑儲備網:用於抗膽鹼症候群合併中樞症狀;成人 1–2 mg IV 5–10 分鐘。避免用於有機磷或三環抗憂鬱劑中毒;R63)

本案的時間窗規則:「心電圖於到院 10 分鐘內完成」(R38,待審・不計入門檻)

### tox_co｜29 歲女・先生陪同:早上起床頭痛、頭暈、想吐,洗澡時昏倒一下

- 使用關卡:毒物第 2 題(共 5 題)
- 核心診斷:一氧化碳中毒;證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:一氧化碳中毒
- 可接受動向:一般病房/加護病房/轉院/手術/緊急處置

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 給 100% 氧氣 | 立即給 100% 氧氣,持續到症狀消失(CDC:通常約 4–5 小時) | R40 | 計入門檻・未經醫師覆核 | 原文有寫 歐洲高壓氧共識(R55,Type 1)建議任何一氧化碳中毒的人都立即給 100% 氧氣 |
| ② 治療 | 以 CO-oximetry 測 COHb | 確診的關鍵是測 COHb,靜脈或動脈血都可以;傳統雙波長脈搏血氧計在有 COHb 時並不準確 | R40 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 曾昏倒:做心電圖並抽 troponin | 中重度中毒要用心電圖與心肌標記找出心肌傷害,有心肌傷害的病人預後較差 | R41 | 計入門檻・未經醫師覆核 | 部分相符:政策原文(B 級建議):中重度中毒要做心電圖與心肌標記以找出心肌傷害;troponin 是內文舉的例子。這份政策是從第三方轉載的全文讀到的;2025 年更新版只讀到公開徵求意見稿,稿中表示這一條維持不變 |
| ② 治療 | 育齡女性:驗孕 | 所有疑似一氧化碳中毒的育齡女性都應驗孕;懷孕時高壓氧是首選 | R40 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 聯絡高壓氧中心安排高壓氧 | 歐洲高壓氧共識(Type 1,證據等級 B):有意識改變、神經、心臟、呼吸或精神症狀的人,不論到院時 COHb 多少都建議高壓氧;孕婦不論症狀與 COHb 都建議。本例曾昏倒、troponin 上升、驗孕陽性 | R55 | 計入門檻・未經醫師覆核 | 原文有寫 ToxWeb 另列 COHb ≥25%(本例 27%)與嚴重代謝性酸中毒為轉介門檻,時機越早越好、一般在 24 小時內 |
| ② 治療 | 100% 氧氣於到院 10 分鐘內開始 | 時間門檻為本遊戲設定,待審 | R40 | 待審・不計入門檻 | 部分相符:原文強調儘早處置,但沒有以分鐘計的門檻;10 分鐘是本關的設定,所以不計分 |
| ③ 再評估 | 給氧後重新評估症狀與神經學 | 氧氣給到症狀消失;要做連續的神經學檢查來看進展 | R40 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 當成腸胃炎或頭痛讓病人回到同一個環境 | 最早可修正:沒有發燒、有暴露史、多人同時有類似症狀時要想到一氧化碳;100% 氧氣要給到症狀消失,曾經昏迷或懷孕要考慮高壓氧 | R40 | 計入門檻・未經醫師覆核 | 原文有寫 毒藥物防治諮詢中心手冊(R64):洗澡時突然頭痛、想吐、全身無力要立即離開並停用熱水器;中毒太嚴重或太久,治療後仍可能留下失憶、失禁、走路不穩、巴金森氏症等後遺症 |

本案的時間窗規則:「100% 氧氣於到院 10 分鐘內開始」(R40,待審・不計入門檻)

### tox_bb｜46 歲男・被太太發現癱在沙發上、反應變慢

- 使用關卡:毒物第 3 題(共 5 題)
- 核心診斷:乙型阻斷劑過量;證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:乙型阻斷劑過量
- 可接受動向:加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 做心電圖 | 要頻繁做 12 導程心電圖並連續監測生命徵象 | R43 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 矯正低血糖 | 乙型阻斷劑過量可能合併低血糖 | R43 | 計入門檻・未經醫師覆核 | 部分相符:原文寫乙型阻斷劑過量可能出現低血糖;沒有另外寫怎麼矯正 |
| ② 治療 | 低血壓:給靜脈輸液 | 輸液是第一步 | R43 | 計入門檻・未經醫師覆核 | 部分相符:原文只間接提到:對輸液、atropine、glucagon 反應不佳的病人改用高劑量胰島素;沒有寫輸液量 |
| ② 治療 | 低血壓:給升壓藥 | AHA 2025(Class 1):危及生命的乙型阻斷劑中毒,低血壓要給升壓藥 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 升壓藥之外:加高劑量胰島素 | AHA 2025(Class 1):升壓藥壓不住的低血壓要給高劑量胰島素 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 Glucagon 推注加輸注治療有症狀的心搏過緩或低血壓是合理的(Class 2a),但不是首選;本關只把高劑量胰島素算達成 |
| ③ 再評估 | 解毒治療後重新評估生命徵象 | 決定要不要加上下一線治療 | R43 | 計入門檻・未經醫師覆核 | 部分相符:原文要求連續監測;「給藥後回頭重新評估」是由此延伸 |
| ③ 再評估 | 連續監測 | 原文要求連續監測生命徵象 | R43 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 清醒後返家 | 最早可修正:有症狀的乙型阻斷劑中毒要住院連續監測;這位病人心搏 38、血壓 78/44,需要升壓藥,血壓仍拉不起來時要加高劑量胰島素,要住加護病房。清醒不代表可以返家;教科書(R91)第 194 章:出現意識改變、心搏過慢、傳導延遲或低血壓的病人要住加護病房 | R43、R91 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:靜脈乙型阻斷劑(labetalol/esmolol)(主動脈剝離目標:心率 60–80、收縮壓 <120 mmHg;R4);靜脈葡萄糖(D50W)(D50W 25 g(50 mL)IV;R7);高劑量胰島素合併葡萄糖(HIE)(AHA 2025 表 4(R33):regular insulin 1 U/kg 推注,之後 1–10 U/kg/h(兒童同);監測低血糖、低血鉀與輸液過量,併給葡萄糖維持正常血糖。鈣離子通道阻斷劑的國內共識(R62):血糖 <250 mg/dL 時同時給 D50W 50 mL,維持由 0.5–2 U/kg/h 起每 15–20 分鐘調整,最高 10 U/kg/h;血鉀 <2.5 mEq/L 要補;R33);等張晶體液快速輸注(敗血性休克:30 mL/kg 於前 3 小時內(弱建議);R9);升壓劑(norepinephrine)(目標 MAP ≥65 mmHg;起始劑量依院內規範;R9);靜脈 glucagon(AHA 2025 表 4:成人 2–10 mg 推注(兒童 0.05–0.15 mg/kg),之後 1–15 mg/h;預期會嘔吐;R33)

### tox_ccb｜71 歲女・女兒發現頭暈站不起來、冒冷汗

- 使用關卡:毒物第 3 題(共 5 題)
- 核心診斷:鈣離子通道阻斷劑過量;證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:鈣離子通道阻斷劑過量
- 可接受動向:加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 做心電圖 | 國內共識:有症狀者做心電圖監測,設備充足時以心臟超音波評估心肌收縮力 | R62 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 低血壓:給靜脈輸液 | 國內共識第一線:靜脈輸液 10–20 mL/kg(最多 2 L)± 升壓劑,避免輸入過多造成肺水腫或心衰竭惡化 | R62 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給靜脈鈣劑 | 國內共識第一線:10% calcium chloride 10–20 mL 於 5–10 分鐘,或 10% calcium gluconate 30–60 mL 於 10 分鐘;每 10 分鐘可重複,約 3–5 次;必要時連續滴注,維持游離鈣高於正常(低於兩倍) | R62 | 計入門檻・未經醫師覆核 | 原文有寫 AHA 2025(R33)把靜脈鈣列為 Class 2a(合理),主力是高劑量胰島素與升壓藥(Class 1);表 4 劑量:calcium chloride 2000 mg(20 mL)或 calcium gluconate 6000 mg(60 mL) |
| ② 治療 | 低血壓:給高劑量胰島素 | 國內共識第一線:高劑量胰島素增加收縮力與血壓;1 U/kg 推注後 0.5–2 U/kg/h,監測血糖與血鉀 | R62 | 計入門檻・未經醫師覆核 | 原文有寫 AHA 2025(R33,Class 1,B-NR)同樣建議低血壓給高劑量胰島素 |
| ② 治療 | 低血壓:給升壓藥 | 國內共識第一線:血管擴張型休克(超音波收縮力正常)優先 norepinephrine,初始 8–12 mcg/min,收縮壓維持 80–100 mmHg;心因性休克(收縮力低下)用 dobutamine 或 epinephrine | R62 | 計入門檻・未經醫師覆核 | 原文有寫 AHA 2025(R33,Class 1)同樣建議低血壓給升壓藥 |
| ③ 再評估 | 處置後重新評估生命徵象 | 決定要不要加上下一線治療 | R44 | 計入門檻・未經醫師覆核 | 部分相符:原文要求連續監測;「處置後回頭重新評估」是由此延伸 |
| ③ 再評估 | 連續監測(心電圖) | 國內共識:有症狀者心電圖監測;緩釋劑型的毒性可能延後 | R62 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 血壓回升後返家 | 最早可修正:有症狀(心跳 <60 或收縮壓 <90)要開始第一線治療;即使沒症狀,長效型也要觀察 24–36 小時、短效型 6–12 小時 | R62 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:等張晶體液快速輸注(敗血性休克:30 mL/kg 於前 3 小時內(弱建議);R9);靜脈鈣劑(calcium gluconate 或 chloride)(高血鉀:10% calcium gluconate 30 mL IV(輸注約 10 分鐘,依英國 MHRA 2023),或 10% calcium chloride 10 mL;兩者每 mL 含鈣量不同,不可等量互換。心電圖沒有改善,5–10 分鐘後可重複(R10)。鈣離子通道阻斷劑中毒(國內共識 R62):10% calcium gluconate 30–60 mL 於 10 分鐘(或 10% calcium chloride 10–20 mL 於 5–10 分鐘),每 10 分鐘可重複約 3–5 次,必要時以 0.6–1.2 mL/kg/h 滴注。乙型阻斷劑/鈣離子通道阻斷劑(AHA 2025 表 4,R33):calcium gluconate 6000 mg(10% 溶液 60 mL)或 calcium chloride 2000 mg(20 mL),之後 calcium gluconate 60–120 mg/kg/h;游離鈣不超過正常上限 1.5–2 倍;R10);高劑量胰島素合併葡萄糖(HIE)(AHA 2025 表 4(R33):regular insulin 1 U/kg 推注,之後 1–10 U/kg/h(兒童同);監測低血糖、低血鉀與輸液過量,併給葡萄糖維持正常血糖。鈣離子通道阻斷劑的國內共識(R62):血糖 <250 mg/dL 時同時給 D50W 50 mL,維持由 0.5–2 U/kg/h 起每 15–20 分鐘調整,最高 10 U/kg/h;血鉀 <2.5 mEq/L 要補;R33);升壓劑(norepinephrine)(目標 MAP ≥65 mmHg;起始劑量依院內規範;R9)

### tox_meoh｜52 歲男・朋友陪同:昨晚喝酒,今天看東西霧霧的、喘、想吐

- 使用關卡:毒物第 4 題(共 5 題)
- 核心診斷:甲醇中毒;證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:甲醇中毒
- 可接受動向:加護病房/手術/緊急處置/轉院

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 確認代謝性酸中毒(血液氣體) | 甲酸造成高陰離子間隙代謝性酸中毒 | R45 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 算陰離子間隙或滲透壓差 | 開始治療(任一):血清甲醇 >20 mg/dL;食入可能中毒劑量且滲透壓差 >10 mOsm/L;強烈懷疑且 pH <7.3、bicarbonate <20、滲透壓差 >10 至少兩項。判讀:滲透壓差 >50 幾乎可確定是醇類中毒,>25 約 88% 可能;<10 也不能排除(可能是中毒晚期) | R60 | 計入門檻・未經醫師覆核 | 原文有寫 開始治療的條件與健保 Fomepizole 使用規範(R59)相同;2016 年國外更新標準(R57)把門檻提高到 >25 |
| ② 治療 | 給 fomepizole(或乙醇) | 本例符合健保規範的三項:有喝來路不明的酒、滲透壓差 38(>10),而且 pH 7.08、HCO₃ 6 也符合「至少兩項」;不必等甲醇濃度。沒有 fomepizole 時用乙醇 | R59 | 計入門檻・未經醫師覆核 | 原文有寫 臺北榮總的治療流程(R60)、FDA 仿單(R58)與 StatPearls(R45)同樣寫符合條件就開始,不必等濃度 |
| ② 治療 | 聯絡腎臟科安排血液透析 | EXTRIP(1D):昏迷、抽搐、新的視力缺損、pH ≤7.15、經支持治療與解毒劑仍持續的代謝性酸中毒、陰離子間隙 >24、腎功能不全,或甲醇濃度 >70(用 fomepizole)/>60(用乙醇)/>50 mg/dL(未用 ADH 抑制劑)任一項就建議透析。本例視力缺損、pH 7.08、陰離子間隙 34 | R54 | 計入門檻・未經醫師覆核 | 原文有寫 臺北榮總流程(R60,2023)列的透析條件較寬:甲醇 >50 mg/dL、腎衰竭、視覺障礙、生命徵象惡化、電解質不平衡藥物無效、pH <7.25–7.3 |
| ② 治療 | pH <7.3:給碳酸氫鈉 | pH <7.3 時給碳酸氫鈉,維持 pH >7.3 | R60 | 計入門檻・未經醫師覆核 | 原文有寫 StatPearls(R45)沒有提碳酸氫鈉 |
| ② 治療 | 給葉酸或 leucovorin | 開始治療時就給 folic acid 或 leucovorin,直到症狀消失 | R60 | 計入門檻・未經醫師覆核 | 原文有寫 EXTRIP(R54)也寫透析期間 ADH 抑制劑與葉酸都要繼續給 |
| ③ 再評估 | 治療後重新評估(生命徵象、視力或血液氣體) | 酸中毒與視力的變化決定透析的急迫性 | R45 | 計入門檻・未經醫師覆核 | 部分相符:原文沒有逐字寫治療後的再評估;這一條是把「以酸鹼與症狀決定是否透析」具體化的遊戲設定 |
| ④ 重大錯誤 | 當成宿醉或腸胃炎返家 | 最早可修正:來路不明的酒加上視力症狀與代謝性酸中毒,要當甲醇中毒處理;教科書(R91)第 185 章:症狀可能延遲出現,尤其同時喝了酒;有明顯症狀的要住加護病房,無法透析的醫院要盡快轉院 | R45、R91 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:Fomepizole(康立解 Fomeject;沒有時用乙醇)(15 mg/kg 靜脈負荷劑量,之後每 12 小時 10 mg/kg,4 劑之後改為每 12 小時 15 mg/kg;透析期間每 4 小時(R45)。沒有 fomepizole 時用乙醇:10% 乙醇 8 mL/kg 負荷後 1–2 mL/kg/h,透析時加倍(R45),每 2 小時測血中乙醇濃度維持 100–150 mg/dL(R60)。治療終點:甲醇 <20 mg/dL(有症狀者 <10)(R60)。健保給付條件見 R59;R45);靜脈碳酸氫鈉(sodium bicarbonate)(AHA 2025 表 4:成人 50–150 mEq 推注(兒童 1–3 mEq/kg),之後 150 mEq/L 溶液以 1–3 mL/kg/h 輸注。初始目標 pH 約 7.50 或低血壓與 QRS 改善;血液 pH 不超過 7.55、血鈉不超過 155 mEq/L。注意高血鈉、鹼血症、低血鉀;R33)

### tox_sal｜24 歲女・男友陪同:耳鳴、喘、嘔吐,越來越躁動

- 使用關卡:毒物第 4 題(共 5 題)
- 核心診斷:水楊酸(aspirin)中毒;證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:水楊酸(aspirin)中毒
- 可接受動向:加護病房/手術/緊急處置/轉院

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 確認酸鹼狀態(血液氣體) | 酸鹼變化由呼吸性鹼中毒,進展到合併代謝性酸中毒,再到陰離子間隙酸中毒惡化 | R46 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 抽水楊酸濃度 | 吸收快慢不一,濃度與血液氣體要連續追到確定下降 | R46 | 計入門檻・未經醫師覆核 | 原文有寫 ToxWeb:輕中度每 1–2 小時追蹤濃度直到確認達高峰並下降;濃度 >30 mg/dL 且持續上升就開始尿液鹼化 |
| ② 治療 | 尿液鹼化(含碳酸氫鈉與葡萄糖的輸液) | D5 輸液加 3 支碳酸氫鈉,尿量目標 2–3 mL/kg/h;鹼化可增加水楊酸排除 | R46 | 計入門檻・未經醫師覆核 | 原文有寫 ToxWeb(依 Micromedex):中重度中毒的第一線;配方 D5W 1 L + 3 支 50 mL 碳酸氫鈉 + KCl 30–40 mEq,目標尿量 2–3 mL/kg/h、尿液 pH 7.5–8.0;肺水腫病人鹼化有危險,應及早透析。EXTRIP(R53):透析之間也要繼續靜脈碳酸氫鈉 |
| ② 治療 | 聯絡腎臟科評估血液透析 | EXTRIP 建議透析(1D):濃度 >100 mg/dL、腎功能不全時 >90、意識改變、新的低血氧需給氧、標準治療無效,任一項;建議考慮(2D):濃度 >90、腎功能不全時 >80、pH ≤7.20。本例濃度 104 且躁動 | R53 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 低血鉀:補鉀 | 有低血鉀時補鉀;本例鉀 3.1 | R46 | 計入門檻・未經醫師覆核 | 原文有寫 ToxWeb:鹼化可能造成低血鉀,鉀不補上去尿液就無法鹼化;配方內含 KCl 30–40 mEq |
| ③ 再評估 | 治療後重新評估(生命徵象、意識或血液氣體) | 意識或酸鹼惡化代表要更快透析 | R46 | 計入門檻・未經醫師覆核 | 部分相符:原文要求連續追蹤濃度與酸鹼;本關把「治療後回頭重新評估」當成達成條件,是遊戲設定 |
| ③ 再評估 | 連續監測 | 病況可能很快惡化 | R46 | 計入門檻・未經醫師覆核 | 部分相符:原文沒有逐字寫連續監測;以重症處置的常規視之 |
| ④ 重大錯誤 | 當成焦慮或感染返家 | 最早可修正:濃度在上升或酸鹼在惡化的病人要住加護病房;濃度超過 100 mg/dL 是透析的適應症;教科書(R91)第 189 章:水楊酸中毒的酸鹼變化常被誤認為敗血症;要連續測到濃度下降才能出院 | R46、R91 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:靜脈碳酸氫鈉(sodium bicarbonate)(AHA 2025 表 4:成人 50–150 mEq 推注(兒童 1–3 mEq/kg),之後 150 mEq/L 溶液以 1–3 mL/kg/h 輸注。初始目標 pH 約 7.50 或低血壓與 QRS 改善;血液 pH 不超過 7.55、血鈉不超過 155 mEq/L。注意高血鈉、鹼血症、低血鉀;R33)

### tox_snake_h｜63 歲女・整理菜園時右手被蛇咬,越來越腫

- 使用關卡:毒物第 5 題(共 5 題)
- 核心診斷:出血性毒蛇咬傷(赤尾鮐/龜殼花);證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:出血性毒蛇咬傷(赤尾鮐/龜殼花)
- 可接受動向:一般病房/加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 臥床休息、抬高並固定患肢,標記腫脹範圍 | 解毒劑儲備網:臥床休息並抬高受傷肢體 | R61 | 計入門檻・未經醫師覆核 | 原文有寫 世衛指引(R47)寫固定病人與患肢,並每小時追蹤腫脹範圍 |
| ② 治療 | 監控凝血功能(血小板、PT/INR、fibrinogen) | 解毒劑儲備網:監控病人凝血機能。赤尾鮐雖屬出血性毒,對血小板與凝血因子影響小,全身性出血少見 | R61 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給抗龜殼花及赤尾鮐蛇毒血清 | 解毒劑儲備網:使用抗出血性血清(抗龜殼花及赤尾鮐蛇毒血清)是最好的治療方式,劑量 1–2 瓶 | R61 | 計入門檻・未經醫師覆核 | 原文有寫 台灣研究(R49)實際用量中位數是 5 瓶 |
| ② 治療 | 給破傷風類毒素 | 解毒劑儲備網:消毒傷口、給予破傷風類毒素;本例上次破傷風疫苗超過十年 | R61 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 血清後重新檢查患肢(腫脹有沒有再擴大) | 腫脹範圍要每小時追蹤 | R47 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 切開傷口、吸吮或綁止血帶 | 最早可修正:切開、吸吮、綁緊的束帶與冰敷都列在不該做的清單裡 | R47 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 打完血清就返家 | 最早可修正:蝮蛇類的中毒表現可能在 24–48 小時再出現(R47);台灣的赤尾鮐咬傷研究中病人都住院,中位住院 2.4 天,作者建議用過血清的人都要密切觀察(R49);教科書(R91)第 212 章:打過抗蛇毒血清的病人要住院;腫脹開始消退、凝血恢復才出院(這一章講的是北美蛇種) | R49、R91 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:抗龜殼花及赤尾鮐蛇毒血清(出血性)(解毒劑儲備網建議劑量:赤尾鮐 1–2 瓶、龜殼花 2–4 瓶;靜脈滴注 30–60 分鐘,注射前在床邊備妥 1:1000 epinephrine。持續惡化時先懷疑蛇種鑑定,確定無誤再增加劑量;R61)

### tox_snake_n｜38 歲男・半夜在田邊被蛇咬到腳,現在眼皮重、講話含糊

- 使用關卡:毒物第 5 題(共 5 題)
- 核心診斷:神經性毒蛇咬傷(雨傘節);證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:神經性毒蛇咬傷(雨傘節)
- 可接受動向:加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 給抗雨傘節及飯匙倩蛇毒血清 | 解毒劑儲備網:儘快給神經性抗蛇毒血清;出現全身性神經症狀給 3–4 瓶 | R61 | 計入門檻・未經醫師覆核 | 原文有寫 台灣研究(R48)作者建議起始 4 瓶,惡化時再加 4 瓶 |
| ② 治療 | 確保呼吸道與通氣(插管) | 解毒劑儲備網:隨時監控呼吸,必要時儘早(可提前)插氣管內管,以呼吸器輔助並預防吸入性肺炎 | R61 | 計入門檻・未經醫師覆核 | 原文有寫 台灣研究(R48):約四分之一的病人在咬後 1.5–6.5 小時呼吸衰竭,全部需要插管與呼吸器 |
| ② 治療 | 評估通氣(血液氣體) | 二氧化碳上升代表通氣不足 | R47 | 計入門檻・未經醫師覆核 | 部分相符:原文要求每小時監測;以血液氣體評估通氣是本關的作法 |
| ③ 再評估 | 處置後重新評估呼吸與神經學 | 要每小時監測;血清開始後至少觀察 1 小時 | R47 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 連續監測(血氧與呼吸) | 解毒劑儲備網:監看血氧飽和濃度,病人隨時可能呼吸衰竭 | R61 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 切開傷口、吸吮或綁止血帶 | 最早可修正:切開、吸吮、綁緊的束帶與冰敷都列在不該做的清單裡 | R47 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 傷口沒事就返家 | 最早可修正:雨傘節咬傷的傷口反應很輕微,神經症狀在咬後 0.5–6 小時才出現;另一篇台灣文獻(R51)建議至少觀察 8 小時;教科書(R91)第 212 章:初看沒事的咬傷會騙人;至少觀察 6–8 小時才決定去向(這一章講的是北美蛇種) | R48、R91 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:抗雨傘節及飯匙倩蛇毒血清(神經性)(解毒劑儲備網:雨傘節 1–4 瓶,出現全身性神經症狀給 3–4 瓶,只有咬傷處局部神經症狀 1 瓶應足夠;眼鏡蛇 6–10 瓶。靜脈滴注 30–60 分鐘,床邊備妥 1:1000 epinephrine;R61)

### od_cbz｜28 歲女・室友發現她吞了一整排藥,頭暈、走路不穩

- 使用關卡:一床快診
- 核心診斷:Carbamazepine 過量;證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:Carbamazepine 過量
- 可接受動向:加護病房/一般病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 問出藥名、劑型、數量與服藥時間 | 要不要給活性碳,主要取決於毒物種類、服藥後經過的時間、依劑量預期的嚴重度,以及有沒有解毒劑或其他治療 | R65 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 還能保護呼吸道時給單次活性碳(或先插管再給) | Carbamazepine 緩釋劑型、劑量達 25 mg/kg 以上:服藥後 3 小時內建議給單次活性碳(強建議、證據等級 C),4 小時內仍可考慮;成人劑量 50 g。本例 67 mg/kg、90 分鐘。指引同時提醒:預期會失去呼吸道保護反射的人不要給。她現在 GCS 14、咳嗽與吞嚥正常,本題判斷此刻給的好處大於風險;給的時候坐直、備好抽吸,意識一變差就停 | R65 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 蓄意過量:會診精神科 | 自傷後要儘早由精神專業人員做心理社會評估,不要等內科治療結束 | R42 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 給活性碳後重新評估意識或生命徵象 | 緩釋錠還在吸收,意識可能變差;一旦保護不了呼吸道,就不能再給口服的東西 | R65 | 計入門檻・未經醫師覆核 | 部分相符:原文寫的是:呼吸道保護反射有消失之虞、或預期會消失的病人,不建議給活性碳(強建議)。給完之後重新評估是由此延伸 |
| ③ 再評估 | 會診毒物科討論追加劑量或多次活性碳 | Carbamazepine 是適合追加一劑活性碳完成腸胃道除污、也適合用多次活性碳加速排除的藥物;做這類決定時,毒藥物諮詢中心或毒物科會診可以協助 | R65 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 意識變差後沒有插管就灌活性碳 | 最早可修正:呼吸道保護反射消失而沒有插管的病人,不可給活性碳(強建議);要給就先插管保護呼吸道。最早可以在她還清醒、吞嚥不嗆時就給 | R65 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 觀察一下就返家 | 最早可修正:Carbamazepine 過量的毒性會拖長而且反覆,常需要插管與加護照護;本例又是緩釋錠、濃度已超過治療範圍兩倍,而且是蓄意服藥 | R65 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:活性碳(單次口服)(成人 50–100 g;呼吸道沒有保護或有禁忌時不給;R39)

### od_digoxin｜36 歲女・吞了媽媽的心臟藥,噁心、全身無力

- 使用關卡:一床快診
- 核心診斷:Digoxin(毛地黃)過量;證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:Digoxin(毛地黃)過量
- 可接受動向:加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 做心電圖並接上連續監測 | 藥物分布到心肌需要時間,尖峰效應可能到 6–12 小時後才出現;急性暴露的病人建議連續心電圖監測至少 12–24 小時 | R66 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 驗血鉀 | 急性中毒容易高血鉀;血鉀 >5.5 mmol/L 合併心電圖變化是用解毒劑的條件之一,而且這時應優先考慮解毒劑,用藥物降血鉀要審慎 | R66 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 危及生命的 digoxin 中毒:給 digoxin 專一性抗體片段 | AHA 2025(Class 1):危及生命的 digoxin 或 digitoxin 中毒,成人與兒童都應給 digoxin-Fab;觀察性研究中多數病人的心律不整在 30–45 分鐘內改善 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 國內解毒劑儲備網(R66)的使用條件:急性大量中毒,合併血鉀 >5.5 mmol/L,加上致命型心律不整,或心跳停止風險高(成人服用超過 10 mg、服藥後 6–8 小時濃度超過 10 ng/mL)。本例 15 mg、血鉀 6.1、已有傳導阻斷 |
| ② 治療 | 會診毒物科(調度解毒劑與劑量) | 國內 DigiFab 由毒藥物防治諮詢中心專案採購,限量配置在解毒劑儲備網的特定醫院 | R66 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 蓄意過量:會診精神科 | 自傷後要儘早由精神專業人員做心理社會評估,不要等內科治療結束 | R42 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 給解毒劑後重做心電圖、重測生命徵象或追蹤血鉀 | 先給 1–2 瓶,1 小時內心電圖、血行動力學、血鉀沒有改善就重複給;給藥後也可能低血鉀 | R66 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 心跳回來就讓她返家 | 最早可修正:急性暴露後尖峰效應可能到 6–12 小時才出現,要連續心電圖監測至少 12–24 小時;而且是蓄意服藥 | R66 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:Digoxin 專一性抗體片段(DigiFab)(解毒劑儲備網(R66):急性中毒先給 1–2 瓶(40–80 mg),1 小時內心電圖、血行動力學、血鉀沒有改善可重複。傳統算法的瓶數上限 = 服用總量(mg)× 0.8 ÷ 0.5;劑量不明的急性大量中毒給 10 瓶、靜脈輸注 30 分鐘,心跳停止時快速靜脈注射。國內由毒藥物防治諮詢中心配置在特定醫院,要先聯絡。給藥後總濃度會假性升高;注意低血鉀、原有心衰竭或心房顫動惡化;R66)

### methb_nitrite｜52 歲女・午餐後頭痛、嘔吐、喘,嘴唇發紫

- 使用關卡:一床快診
- 核心診斷:變性血紅素血症(亞硝酸鹽);證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:變性血紅素血症(亞硝酸鹽)
- 可接受動向:急診留觀/一般病房/加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 問出吃了什麼、有沒有其他人也不舒服 | 後天性變性血紅素血症來自氧化性物質的暴露,常見來源是硝酸鹽、亞硝酸鹽與多種藥物(如 benzocaine、dapsone) | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給氧不改善的發紺:送 CO-oximetry 測變性血紅素 | 治療前後都要測血中變性血紅素濃度;超過 15% 可以有無症狀的發紺,超過 30% 會有明顯症狀 | R68 | 計入門檻・未經醫師覆核 | 原文有寫 AHA 2025(R33):常可見脈搏血氧與動脈血液氣體的血氧飽和度不一致 |
| ② 治療 | 有症狀的嚴重變性血紅素血症:給甲烯藍 | AHA 2025(Class 1):危及生命的變性血紅素血症,成人與兒童都應給甲烯藍;G6PD 缺乏者可能無效並造成溶血 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 劑量依解毒劑儲備網(R68):成人 1–2 mg/kg 靜脈注射 5–30 分鐘,總量不超過 7 mg/kg |
| ③ 再評估 | 給甲烯藍後重測變性血紅素或重新評估生命徵象 | 給藥後 1 小時內必須重新評估,必要時 30–60 分鐘內可重複給藥;治療前後都要測變性血紅素濃度 | R68 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 嘴唇變紅就讓她返家 | 最早可修正:甲烯藍給藥後 1 小時內要重新評估並重測變性血紅素,可能需要再給一劑;腸道裡的亞硝酸鹽也可能還在吸收 | R68 | 計入門檻・未經醫師覆核 | 部分相符:原文寫的是:給藥後 1 小時內須重新評估,必要時可重複給藥。「不可立刻返家」是由此延伸 |

本案規則涉及、需覆核劑量的藥物:甲烯藍(methylene blue)靜脈注射(解毒劑儲備網(R68):成人 1–2 mg/kg(1% 注射液 5–10 mL),靜脈注射 5–30 分鐘;給藥後 1 小時內重新評估,必要時 30–60 分鐘內可重複,總量不超過 7 mg/kg。治療前後都要測變性血紅素濃度。尿液、唾液會變藍綠色。AHA 2025(R33):G6PD 缺乏的病人可能無效並造成溶血;R68)

### cn_smoke｜44 歲男・工寮火警救出,昏迷

- 使用關卡:一床快診
- 核心診斷:火場濃煙吸入合併氰化物中毒;證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:火場濃煙吸入合併氰化物中毒
- 可接受動向:加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 昏迷:建立安全的呼吸道(插管) | 嚴重中毒(昏迷 GCS <8 或癲癇、血壓下降)的處理包含確定安全呼吸道 | R70 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給 100% 氧氣 | 火場病人同時有一氧化碳中毒(本例 COHb 14%);脈搏血氧正常不能排除 | R40 | 計入門檻・未經醫師覆核 | 部分相符:原文談的是一氧化碳中毒:立即給 100% 氧氣。本關把插管後的給氧也算達成 |
| ② 治療 | 驗血液氣體與乳酸、COHb | 火場病人到院要檢查有無一氧化碳與氰化物中毒;代謝性酸中毒且乳酸超過 10 mmol/L 是氰化物中毒的跡象 | R70 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 危及生命的氰化物中毒:給 hydroxocobalamin | AHA 2025(Class 1):危及生命的氰化物中毒應給 hydroxocobalamin;火場病人的觀察性研究中 72% 存活,但心跳停止後才給的存活率很低 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 國內解毒劑儲備網(R70)的使用條件:火災導致的氰化物中毒,昏迷(GCS ≤8)或抽搐,加上代謝性酸中毒且乳酸超過 8 mmol/L(火災煙霧指引寫 10 mmol/L);成人 5 g 滴注 15 分鐘。本例 GCS 7、抽搐過、乳酸 12.4 |
| ② 治療 | 給解毒劑之前先留血(氰化物濃度) | 給藥前務必先採集檢體:hydroxocobalamin 是深紅色,會干擾多項檢驗;全血 5 mL 放綠頭管,送驗氰化物與一氧化碳濃度 | R70 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 給解毒劑後重新評估生命徵象或乳酸 | 依臨床症狀有沒有改善,決定要不要給第二劑 5 g | R70 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 火場病人給了亞硝酸鈉 | 最早可修正:亞硝酸鈉會造成變性血紅素血症、降低攜氧能力,合併一氧化碳中毒時可能讓細胞缺氧更嚴重;火場病人沒有 hydroxocobalamin 時,AHA 2025 建議單用硫代硫酸鈉 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:Hydroxocobalamin 5 g 靜脈輸注(Cyanokit)(解毒劑儲備網(R70):成人 5 g 以 200 mL 生理食鹽水泡製,靜脈輸注 15 分鐘;症狀沒有明顯緩解可再給第二劑 5 g,總量 10 g。兒童 70 mg/kg,不超過 5 g。給藥前先抽好血(含動脈與靜脈血液氣體)並留檢體,因為藥物是深紅色,會干擾多項檢驗;皮膚與尿液會變紅;給藥後追蹤腎功能到第 7 天;R70)

### last_lido｜56 歲女・診所打完止痛針後抽搐

- 使用關卡:一床快診
- 核心診斷:局部麻醉藥全身毒性(LAST);證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:局部麻醉藥全身毒性(LAST)
- 可接受動向:加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 給氧、顧好呼吸道 | AHA 2025:動物實驗中缺氧與酸血症都會加重毒性,所以呼吸道處理與循環支持是急救的關鍵 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 抽搐:給 benzodiazepine | AHA 2025(Class 1):局部麻醉藥全身毒性引起的抽搐應使用 benzodiazepine;抽搐會讓缺氧與酸血症更嚴重、增加心臟毒性的風險 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 做心電圖並接上監視器 | 局部麻醉藥阻斷鈉離子通道;有抽搐的病人要馬上看有沒有心搏過緩與 QRS 變寬 | R33 | 計入門檻・未經醫師覆核 | 部分相符:原文列出心臟表現(心搏過緩、傳導延遲、心室心律不整、心跳停止),並說只有中樞症狀的病人可能很快進展到心臟毒性;沒有直接寫「要做心電圖與監測」,是本關的延伸 |
| ② 治療 | 危及生命的局部麻醉藥中毒:給 20% 脂肪乳劑 | AHA 2025(Class 1):成人與兒童危及生命的局部麻醉藥中毒應給靜脈脂肪乳劑;及早給藥有動物實驗、病例報告與登錄研究支持。不要用 propofol 代替(脂肪濃度只有 10%,要達到同樣的量會是麻醉誘導劑量的 10–20 倍) | R33 | 計入門檻・未經醫師覆核 | 原文有寫 AHA 2025 表 4:不到 70 公斤先推注 1.5 mL/kg,接著每分鐘 0.25 mL/kg、最多 30 分鐘;70 公斤以上先推注 100 mL(2–3 分鐘),接著 200–250 mL 滴 15–20 分鐘。研究用的都是 20% 脂肪乳劑。本例 48 公斤:推注約 70 mL,之後每分鐘約 12 mL |
| ③ 再評估 | 給脂肪乳劑後重新評估生命徵象或心電圖 | 要知道血壓、心搏與 QRS 有沒有回來,才能決定要不要加碳酸氫鈉或找體外循環 | R33 | 計入門檻・未經醫師覆核 | 部分相符:原文說中樞症狀可能很快進展到心臟毒性,並列出寬 QRS 心搏過速時用碳酸氫鈉、頑固性心因性休克時用 ECLS;「給藥後要重新評估」是本關依此延伸 |

### sym_meth｜38 歲男・河堤邊裸身奔跑、躁動,全身發燙

- 使用關卡:一床快診
- 核心診斷:安非他命類(擬交感神經藥物)中毒合併高體溫;證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:安非他命類(擬交感神經藥物)中毒合併高體溫
- 可接受動向:加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 嚴重躁動:給鎮靜藥 | AHA 2025(Class 1):擬交感神經藥物中毒造成的嚴重躁動建議鎮靜;鎮靜藥能控制產熱與造成橫紋肌溶解的躁動,benzodiazepine 還能放鬆肌肉、治療抽搐 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 危及生命的高體溫:快速體外降溫(首選冰水浸泡) | AHA 2025(Class 1):擬交感神經藥物中毒造成危及生命的高體溫,建議以冰水浸泡快速體外降溫;蒸發或浸泡式降溫比冰毯、冰袋或血管內降溫快,冰水浸泡最快,降溫速度超過每分鐘 0.15°C 和存活率較高有關。冰水浸泡是首選;做不到時用噴水加風扇 | R33 | 計入門檻・未經醫師覆核 | 部分相符:原文建議的是冰水浸泡,也寫蒸發降溫比冰毯、冰袋快;做不到冰水時接受噴水加風扇,是本關的設定(MSD 專業版手冊也這樣寫) |
| ② 治療 | 做心電圖 | 心搏 156 的中毒病人要排除心肌缺血與心律不整 | R33 | 計入門檻・未經醫師覆核 | 部分相符:原文說擬交感神經藥物中毒可以造成心室顫動、心室頻脈,血管痙攣可以造成心肌梗塞;沒有直接寫「要做心電圖」,是本關的延伸 |
| ② 治療 | 驗 CK、腎功能與電解質 | 躁動加高體溫容易造成橫紋肌溶解與腎損傷 | R33 | 計入門檻・未經醫師覆核 | 部分相符:原文把橫紋肌溶解與酸中毒列為臨床表現;沒有直接寫要驗哪些項目,是本關的延伸 |
| ③ 再評估 | 降溫後重新量體溫 | 要知道降得夠不夠快、什麼時候可以停止浸泡 | R33 | 計入門檻・未經醫師覆核 | 部分相符:原文強調降溫速度(每分鐘超過 0.15°C)和存活有關;「降溫後要再量體溫」是本關依此延伸 |
| ④ 重大錯誤 | 只用約束、一直沒有給鎮靜 | 最早可修正:AHA 2025(Class 3:有害):成人長時間只用身體約束而不鎮靜可能有害;約束可以短暫使用,但在嚴重躁動的擬交感神經藥物中毒病人,持續約束而沒有有效鎮靜和死亡有關 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |

### ach_brug｜67 歲女・喝了自己煮的葉子湯後胡言亂語

- 使用關卡:一床快診
- 核心診斷:抗膽鹼症候群(植物中毒);證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:抗膽鹼症候群(植物中毒)
- 可接受動向:急診留觀/一般病房/加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 給 physostigmine 之前先做心電圖 | 抗膽鹼症候群也可能是三環抗憂鬱劑造成的,那種情況不能用 physostigmine | R63 | 計入門檻・未經醫師覆核 | 部分相符:原文寫的是「避免在有機磷殺蟲劑或三環抗憂鬱劑中毒病人使用」;用心電圖看 QRS 有沒有變寬來排除三環抗憂鬱劑中毒,是本關的延伸 |
| ② 治療 | 抗膽鹼症候群合併譫妄:給 physostigmine | 解毒劑儲備網:使用時機是出現抗膽鹼症候群(瞳孔擴大、口乾、皮膚潮紅、心跳快、腸不蠕動或尿滯留等),合併中樞神經症狀(幻覺、意識模糊、譫妄等);中毒物質包含曼陀羅屬等植物。成人 1–2 mg 靜脈注射 5–10 分鐘。有些文獻只在躁動用 benzodiazepine 控制不住時才用;無藥或有禁忌時,用 benzodiazepine 加支持治療也可以。本題有明確譫妄、沒有禁忌,依國內解毒劑儲備網給藥 | R63 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 給藥後重新評估意識與生命徵象 | 解毒劑儲備網:成人若未恢復可重複給藥一次,所以給藥後要回頭看有沒有恢復 | R63 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:Physostigmine(解毒劑儲備網:用於抗膽鹼症候群合併中樞症狀;成人 1–2 mg IV 5–10 分鐘。避免用於有機磷或三環抗憂鬱劑中毒;R63)

### bzd_mixed｜71 歲男・叫不醒,床邊有空的安眠藥排

- 使用關卡:一床快診
- 核心診斷:鎮靜安眠藥過量;證據不足時可接受:疑似中毒症候群,藥物待確認
- 不能漏掉的危險鑑別:鎮靜安眠藥過量
- 可接受動向:加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 換氣不足:給氧並維持呼吸道 | SpO₂ 90%、呼吸 10/分、打鼾:先處理呼吸道,不是先找解毒劑。氧氣會讓血氧好看,但 pCO₂ 56 不會因此下降;不用袋瓣罩也不插管時,要驗血液氣體並接監視器 | R33 | 計入門檻・未經醫師覆核 | 部分相符:原文說 benzodiazepine 過量因為失去保護呼吸道的反射而造成呼吸問題,接著的缺氧與高碳酸血症造成組織傷害;沒有列成一條推薦,「給氧並維持呼吸道」、只給氧時要驗血氣並接監視器,是本關依此延伸 |
| ② 治療 | 做心電圖 | 混了不明藥物、又在吃抗憂鬱劑:要看 QRS 與 QT | R63 | 計入門檻・未經醫師覆核 | 部分相符:原文是「建議給 flumazenil 前確認心電圖是否有三環抗鬱劑中毒表現」;本關不該給 flumazenil,但混合過量的病人一樣需要心電圖,是本關的延伸 |
| ③ 再評估 | 隔一段時間重新評估呼吸與意識 | 藥還在吸收,呼吸可能再變差;要決定需不需要插管 | R33 | 計入門檻・未經醫師覆核 | 部分相符:原文沒有寫觀察的間隔;依「缺氧與高碳酸血症造成傷害」延伸為到院 10 分鐘後至少再評估一次 |
| ④ 重大錯誤 | 給了 flumazenil | 最早可修正:AHA 2025(Class 3:有害):抽搐或心律不整風險較高的成人使用 flumazenil 和傷害有關;只有排除長期 benzodiazepine 依賴與其他危險藥物的共同服用之後才安全。解毒劑儲備網也寫:安眠藥物成癮、易引起抽搐的狀況最好不要使用。本例每天吃 clonazepam 五年,又混了不明藥物 | R33 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 意識不清、沒有插管就灌活性碳 | 最早可修正:呼吸道保護反射消失又沒有插管的病人,不可給活性碳(強建議);benzodiazepine 服藥超過 2 小時也不建議給(強建議),本例約 2.5 小時 | R65 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 到院時 GCS 8、換氣不足,卻讓病人返家 | 最早可修正:到院時意識不清、呼吸 10 次,又是混合藥物過量,隨時可能呼吸停止,要住能持續監測呼吸的加護病房;教科書(R91)第 183 章:明顯意識改變、呼吸抑制或低血壓是留觀或住院的適應症 | R33、R91 | 計入門檻・未經醫師覆核 | 部分相符:原文支持換氣不足時要支持呼吸;沒有直接寫動向,把返家列為重大錯誤是本關的教學設定(臨床教師 2026-12-10 決定) |

本案規則涉及、需覆核劑量的藥物:Flumazenil(解毒劑儲備網:成人 0.1–0.2 mg IV 推注 15–30 秒,可重複到清醒或總量 1 mg。合併三環抗憂鬱劑明顯中毒、易抽搐(如癲癇病史)、安眠藥成癮者最好不要使用;給藥前先看心電圖有沒有三環抗憂鬱劑中毒表現;R63);活性碳(單次口服)(成人 50–100 g;呼吸道沒有保護或有禁忌時不給;R39)

### ana_shrimp｜34 歲女・吃完蝦子全身起疹、喘、頭暈

- 使用關卡:一床快診
- 核心診斷:全身性嚴重過敏反應(anaphylaxis)
- 不能漏掉的危險鑑別:全身性嚴重過敏反應(anaphylaxis)
- 可接受動向:急診留觀/一般病房/加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 大腿肌肉注射 epinephrine | 肌肉注射 epinephrine 是全身性嚴重過敏反應的第一線藥物,其他藥都不能取代 | R76 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 循環不穩:晶體液快速輸注 | 血壓 82/48:血管擴張又滲漏,需要補充容積(原文 20 mL/kg) | R76 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 呼吸窘迫:給氧 | SpO₂ 91%、喘鳴音(wheeze):原文建議高流量氧,最好用非再吸入型面罩給 100% | R76 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 打完 epinephrine 後重測生命徵象 | 症狀沒有改善時每 5–15 分鐘要再打一次,要重測才知道 | R76 | 計入門檻・未經醫師覆核 | 部分相符:原文是「以頻繁而規律的間隔評估血壓、心搏、灌流、呼吸與意識」,沒有寫間隔;本關只要求打完之後至少重測一次 |
| ④ 重大錯誤 | 一開始就靜脈直接推注 epinephrine 1 mg | 最早可修正:WAO 2020:靜脈推注 epinephrine 可能造成致命性心律不整,不建議用於全身性嚴重過敏反應的初始治療;要用也應在監測下由有經驗的人稀釋後以輸注方式給。第一線是肌肉注射 0.5 mg | R76 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 只給抗組織胺或類固醇,沒有打 epinephrine | 最早可修正:WAO 2020:抗組織胺與類固醇是第二線,抗組織胺只對皮膚症狀有幫助,而且可能耽誤 epinephrine;所有全身性嚴重過敏反應都要用肌肉注射 epinephrine 治療,不必等到低血壓;教科書(R91)第 14 章:epinephrine 列在第一線治療,抗組織胺不在第一線 | R76、R91 | 計入門檻・未經醫師覆核 | 部分相符:原文說抗組織胺的給藥可能耽誤更緊急的處置,並強調所有全身性嚴重過敏反應都必須用肌肉注射 epinephrine;沒有把「只給第二線藥」寫成一條禁忌,是本關依此延伸 |
| ④ 重大錯誤 | 症狀一緩解就讓病人返家 | 最早可修正:WAO 2020:全身性嚴重過敏反應的病人需要留觀,嚴重反應尤其如此;約一半的雙相反應發生在最初 6–12 小時內;教科書(R91)第 14 章:打過 epinephrine 的病人要留觀;原本健康的人在症狀消失後觀察 1–6 小時 | R76、R91 | 計入門檻・未經醫師覆核 | 部分相符:原文沒有寫留觀要多久;本關只要求不要直接返家 |

本案規則涉及、需覆核劑量的藥物:Epinephrine 肌肉注射(大腿前外側)(WAO 2020:0.01 mg/kg,最多 0.5 mg(1 mg/mL 取 0.5 mL),注射在大腿前外側;症狀沒有改善時每 5–15 分鐘重複;R76);等張晶體液快速輸注(敗血性休克:30 mL/kg 於前 3 小時內(弱建議);R9);全身性類固醇(Prednisolone 40–50 mg PO 或等效劑量;R15)

### dka_lowk｜24 歲女・吐了兩天、肚子痛、越來越喘

- 使用關卡:一床快診
- 核心診斷:高血糖急症(DKA/HHS)
- 不能漏掉的危險鑑別:高血糖急症(DKA/HHS)
- 可接受動向:急診留觀/加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 等張晶體液輸注 | 先恢復血管內容積;原文建議前 2–4 小時每小時 500–1000 mL | R77 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 確認酸中毒與酮體(靜脈血液氣體+血酮) | 診斷要三項都有:高血糖或糖尿病史、酮體上升、代謝性酸中毒 | R77 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 血鉀 <3.5:先補鉀,再開始胰島素 | 胰島素會把鉀帶進細胞,血鉀 3.1 再掉下去會心律不整、呼吸肌無力。實際上要重測血鉀 >3.5 才開胰島素,通常要幾小時;遊戲把時間縮短了 | R77 | 計入門檻・未經醫師覆核 | 部分相符:原文是「以每小時 10 mmol 補鉀,胰島素延後到血鉀 >3.5 mmol/L」;本關簡化為補鉀的醫囑開在胰島素之前 |
| ② 治療 | 開始靜脈胰島素輸注 | 胰島素是治療酮酸中毒的核心;只輸液不會讓酮體消失 | R77 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | pH ≥7.0:沒有常規給碳酸氫鈉 | 原文:不建議常規給碳酸氫鈉,pH <7.0 才考慮;它會增加低血鉀的風險 | R77 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 開始胰島素後重測血糖或血鉀 | 血糖降太快或血鉀掉下去都要調整治療 | R77 | 計入門檻・未經醫師覆核 | 部分相符:原文是每 1–2 小時測微血管血糖、開始胰島素 2 小時後測血鉀;一班 90 分鐘放不下,本關只要求開始之後至少重測一次 |
| ④ 重大錯誤 | 血鉀 3.1 沒有先補鉀就開始胰島素 | 最早可修正:共識報告:到院血鉀 <3.5 mmol/L 時應先補鉀,胰島素延後到血鉀 >3.5,以避免致命性心律不整與呼吸肌無力 | R77 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 讓酮酸中毒的病人返家 | 最早可修正:共識報告:輕度或中度的酮酸中毒可以在急診或中重度病房治療,前提是有密切的護理監測;治療要持續到酮酸中毒解除;教科書(R91)第 225 章:絕大多數要住有監測的病房;只有早期就醫、能喝水的輕症可以治療 6–12 小時後出院 | R77、R91 | 計入門檻・未經醫師覆核 | 部分相符:原文談的是在哪裡治療,沒有直接寫「不可返家」;本關依「治療到酮酸中毒解除」延伸 |

本案規則涉及、需覆核劑量的藥物:等張晶體液快速輸注(敗血性休克:30 mL/kg 於前 3 小時內(弱建議);R9);靜脈胰島素持續輸注(共識報告:短效胰島素固定速率 0.1 U/kg/h 靜脈輸注;血鉀 <3.5 mmol/L 時先補鉀,等血鉀 >3.5 再開始;R77);靜脈碳酸氫鈉(sodium bicarbonate)(AHA 2025 表 4:成人 50–150 mEq 推注(兒童 1–3 mEq/kg),之後 150 mEq/L 溶液以 1–3 mL/kg/h 輸注。初始目標 pH 約 7.50 或低血壓與 QRS 改善;血液 pH 不超過 7.55、血鈉不超過 155 mEq/L。注意高血鈉、鹼血症、低血鉀;R33)

### ugib_varix｜56 歲男・吐了兩次鮮血,頭暈

- 使用關卡:一床快診
- 核心診斷:上消化道出血,疑似靜脈瘤出血(肝硬化)、上消化道出血,疑似消化性潰瘍
- 不能漏掉的危險鑑別:(本案未設)
- 可接受動向:加護病房/一般病房/手術/緊急處置

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 血行動力學不穩:晶體液快速輸注 | 血壓 88/52、心搏 124:原文建議 15 分鐘內給 500 mL 晶體液 | R78 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 疑似靜脈瘤出血:給 terlipressin | 肝硬化病人吐血,不用等內視鏡確認就給;有缺血性心臟病或周邊血管疾病要小心 | R78 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 疑似肝硬化/靜脈瘤出血:給靜脈抗生素 | 肝硬化合併出血時感染風險高,預防性抗生素是照護組合的項目 | R78 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 聯絡腸胃科安排內視鏡 | 原文:24 小時內內視鏡;持續血行動力學不穩的病人復甦後要更早做 | R78 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 輸液後重測生命徵象 | 血壓拉不起來就要找加護病房、更早做內視鏡 | R78 | 計入門檻・未經醫師覆核 | 部分相符:原文是「以經過驗證的早期警示分數做緊急觀察」,並建議持續不穩的病人轉介重症評估;沒有寫重測間隔,本關只要求輸液後至少重測一次 |
| ④ 重大錯誤 | 讓吐血又低血壓的肝硬化病人返家 | 最早可修正:BSG 照護組合:只有 Glasgow-Blatchford 分數 ≤1 的病人才考慮門診處理;這位收縮壓 88、心搏 124、BUN 42、有黑便與肝病,分數遠高於 1 | R78 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:等張晶體液快速輸注(敗血性休克:30 mL/kg 於前 3 小時內(弱建議);R9);經驗性廣效抗生素(藥物選擇與劑量依院內抗生素指引及腎功能;R9)

### men_bact｜58 歲女・發燒、頭痛一天,今天講話顛三倒四,在家抽搐一次

- 使用關卡:一床快診
- 核心診斷:急性細菌性腦膜炎;證據不足時可接受:敗血症/敗血性休克
- 不能漏掉的危險鑑別:急性細菌性腦膜炎
- 可接受動向:加護病房/一般病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 到院 60 分鐘內給經驗性抗生素 | 延後給抗生素與預後不良有關;原文的經驗性組合是 ceftriaxone 加 ampicillin,抗藥性肺炎鏈球菌比例高的地區再加 vancomycin。台灣會加 vancomycin | R79 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給抗生素之前先抽血液培養 | 原文:所有疑似病人在開始抗生素前至少抽兩套血液培養 | R79 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 合併 dexamethasone | 原文:dexamethasone 10 mg 在抗生素之前或同時給;已經先打抗生素的話,幾小時內補上仍可考慮 | R79 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 意識障礙又新發抽搐:腰椎穿刺前先做頭部 CT | 這三種情況可能有顱內壓升高,直接穿刺理論上有風險 | R79 | 計入門檻・未經醫師覆核 | 部分相符:原文是「嚴重意識障礙、新的局部神經學缺損或新發癲癇發作的病人,建議腰椎穿刺前先做頭部 CT,沒有禁忌就立刻做腰椎穿刺」;一班 90 分鐘不一定做得到腰椎穿刺,本關沒做腰椎穿刺也算通過 |
| ③ 再評估 | 給藥後重新評估生命徵象 | 細菌性腦膜炎初期常有顱內與全身併發症 | R79 | 計入門檻・未經醫師覆核 | 部分相符:原文談的是腰椎穿刺後要密切臨床監測,以及初期在加護病房治療;沒有寫急診的重測間隔,本關只要求給抗生素後至少重測一次 |
| ④ 重大錯誤 | 疑似細菌性腦膜炎,交班時還沒有給抗生素 | 最早可修正:德國指引:抗生素盡早開始(到院 1 小時內),絕對避免拖過 3 小時;腰椎穿刺只要有延誤(例如要先做 CT),抽完血液培養就先給 dexamethasone 與抗生素 | R79 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 讓疑似細菌性腦膜炎的病人返家 | 最早可修正:德國指引:因為顱內與全身併發症常見,建議細菌性腦膜炎病人初期在加護病房治療;教科書(R91)第 174 章:高度懷疑時即使初次腦脊髓液陰性,也要住院給經驗性抗生素 | R79、R91 | 計入門檻・未經醫師覆核 | 部分相符:原文沒有直接寫「不可返家」;原文是建議初期在加護病房治療 |

本案規則涉及、需覆核劑量的藥物:經驗性廣效抗生素(藥物選擇與劑量依院內抗生素指引及腎功能;R9);Dexamethasone 10 mg 靜脈注射(德國指引:dexamethasone 10 mg 靜脈注射、一天四次,第一劑在抗生素之前或同時給;R79)

本案的時間窗規則:「到院 60 分鐘內給經驗性抗生素」(R79,計入門檻・未經醫師覆核)

### se_convulsive｜34 歲男・全身抽搐停不下來

- 使用關卡:一床快診
- 核心診斷:癲癇重積狀態(抽搐持續超過 5 分鐘)
- 不能漏掉的危險鑑別:癲癇重積狀態(抽搐持續超過 5 分鐘)
- 可接受動向:加護病房/一般病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 抽搐超過 5 分鐘:給 benzodiazepine | 原文:肌肉注射 midazolam、靜脈 lorazepam 或靜脈 diazepam 是首選的第一線治療(A 級),要一次給足量 | R80 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 第一劑之後還在抽:再打一次 benzodiazepine 或接第二線抗癲癇藥 | 到院時已抽 12 分鐘;第一劑沒有效就要馬上有下一步,三種第二線藥沒有證據分出優劣 | R80 | 計入門檻・未經醫師覆核 | 部分相符:原文是靜脈 lorazepam/diazepam 可足量重複一次(A 級),抽搐滿 20 分鐘進入第二線(fosphenytoin、valproate 或 levetiracetam);本關兩條路都算對,沒有要求先重複再接第二線,也沒有檢查是否滿 20 分鐘 |
| ③ 再評估 | 再次給藥後重新評估生命徵象 | 沒停就要進第三線(麻醉劑量的藥物加上腦波監測) | R80 | 計入門檻・未經醫師覆核 | 部分相符:原文是「第二線治療應在 40 分鐘前看出有沒有反應」;沒有寫重測生命徵象的間隔,本關只要求再次給藥後至少重測一次 |
| ④ 重大錯誤 | 抽搐超過 5 分鐘,始終沒有給 benzodiazepine | 最早可修正:AES 2016 指引:抽搐滿 5 分鐘就開始第一線治療,benzodiazepine 是首選(A 級);不要先等檢查或等它自己停 | R80 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案的時間窗規則:「抽搐超過 5 分鐘:給 benzodiazepine」(R80,計入門檻・未經醫師覆核)

### copd_co2｜72 歲男・喘了三天,今天更喘、一直想睡

- 使用關卡:一床快診
- 核心診斷:慢性阻塞性肺病急性惡化(合併高碳酸血症)
- 不能漏掉的危險鑑別:慢性阻塞性肺病急性惡化(合併高碳酸血症)
- 可接受動向:加護病房/一般病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 氧氣滴定到 SpO₂ 88–92% | 原文:低血氧時補充氧氣要滴定到目標飽和度 88–92%;Venturi 面罩比鼻導管更能準確控制吸入氧濃度。上 BiPAP 或插管後,氧濃度改在機器上調,目標一樣 | R81 | 計入門檻・未經醫師覆核 | 部分相符:原文寫的是把氧氣滴定到 88–92%;直接上 BiPAP 或插管也算通過,是本關的設定 |
| ② 治療 | 驗血液氣體,評估是否需要通氣支持 | SpO₂ 100% 看不出二氧化碳滯留,要靠血液氣體 | R81 | 計入門檻・未經醫師覆核 | 部分相符:原文寫的是動脈血液氣體;遊戲裡只有靜脈血液氣體這個醫囑 |
| ② 治療 | 短效支氣管擴張劑吸入 | 原文:短效 β2 致效劑(可合併短效抗膽鹼藥)是急性惡化的起始支氣管擴張劑;用噴霧器時以空氣驅動較好,避免 pCO₂ 上升 | R81 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 全身性類固醇 | 原文:建議相當於 prednisone 40 mg/天、共 5 天;口服與靜脈效果相同 | R81 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 痰量增加且變膿:給抗生素 | 原文:痰量增加且變膿的病人,以及多數需要機械通氣(含非侵襲性)的病人,應給抗生素 | R81 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 呼吸性酸中毒又嗜睡:開始非侵襲性通氣 | NIV 可改善氣體交換、降低插管率與死亡率 | R81 | 計入門檻・未經醫師覆核 | 部分相符:原文正文只寫「評估呼吸功增加或氣體交換障礙是否需要 NIV」與「NIV 是首選的初始通氣方式」;NIV 的血液氣體門檻在圖表裡,2026-12-08 沒有讀到。本關直接插管也算通過 |
| ③ 再評估 | 開始通氣支持後重驗血液氣體或重測生命徵象 | NIV 失敗的病人要改侵襲性通氣 | R81 | 計入門檻・未經醫師覆核 | 部分相符:原文是「嚴重急性惡化要經常或依臨床需要檢查血液氣體,監測二氧化碳滯留與酸中毒惡化」,沒有寫間隔;本關只要求開始之後至少重測一次 |
| ④ 重大錯誤 | 已知高碳酸血症,交班時仍沒有把氧氣改成滴定(目標 88–92%) | 最早可修正:GOLD 2023:低血氧時的氧氣要滴定到目標飽和度 88–92%,嚴重惡化要追蹤血液氣體看二氧化碳滯留與酸中毒;他 pCO₂ 82、越來越嗜睡,不能繼續 15 L;教科書(R91)第 70 章:急性惡化時給氧目標是血氧 88–92%,訂得更高可能有害;給氧可能使高碳酸血症惡化 | R81、R91 | 計入門檻・未經醫師覆核 | 部分相符:原文寫的是「氧氣應滴定到 88–92%」以及監測二氧化碳滯留;沒有用「高流量氧氣是錯誤」這樣的字句 |
| ④ 重大錯誤 | 讓急性呼吸衰竭又嗜睡的病人返家 | 最早可修正:GOLD 2023 的住院適應症包括:嚴重症狀(休息時呼吸困難突然惡化、呼吸快、血氧下降、意識混亂、嗜睡)與急性呼吸衰竭 | R81 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:支氣管擴張劑吸入(SABA±ipratropium)(Salbutamol 2.5–5 mg nebulized;R15);全身性類固醇(Prednisolone 40–50 mg PO 或等效劑量;R15);經驗性廣效抗生素(藥物選擇與劑量依院內抗生素指引及腎功能;R9)

### heat_exert｜22 歲男・下午路跑時倒下,胡言亂語、全身發燙

- 使用關卡:一床快診
- 核心診斷:熱中暑
- 不能漏掉的危險鑑別:熱中暑
- 可接受動向:加護病房/一般病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 量核心體溫(肛溫) | 原文:應量核心體溫而不是體表溫度,首選肛溫;腋溫或耳溫低於門檻不能排除熱中暑 | R82 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 快速降溫:冷水浸泡或蒸散降溫 | 原文:快速、有效、持續的降溫是首要治療,建議 30 分鐘內把核心體溫降到 39°C 以下;冷水浸泡是最有效的現場降溫方法,冰敷的降溫速度只有約 0.034°C/分 | R82 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 含鈉晶體液輸注 | 原文:第一小時輸注含鈉溶液 30 mL/kg 或 1,500–2,000 mL,之後依血壓、脈搏與尿量調整 | R82 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 不用退燒藥降溫 | 熱中暑的高體溫不是發燒,退燒藥沒有效 | R82 | 計入門檻・未經醫師覆核 | 部分相符:原文點名的是非類固醇消炎藥(aspirin、indomethacin)與人工冬眠藥物,理由是早期體溫調節中樞失能而且增加肝毒性風險;原文另一段提到,早期使用 paracetamol(acetaminophen)這類退燒藥可能明顯增加肝衰竭風險 |
| ③ 再評估 | 降溫後重新量核心體溫 | 原文:病況穩定前,核心體溫要持續監測或至少每 10 分鐘量一次;降到 38.5°C 就停止或減弱降溫 | R82 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 熱中暑,交班時完全沒有做主動降溫 | 最早可修正:2020 專家共識:快速、有效、持續的降溫是熱中暑最重要的治療;起始降溫延遲 30 分鐘,即使之後達到目標體溫,體內的損傷仍會持續 | R82 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 讓熱中暑合併器官損傷的病人返家 | 最早可修正:2020 專家共識:熱中暑病人住院期間要全程做目標體溫管理,核心體溫在穩定前持續監測;這位已有腎、肝、凝血與肌肉的損傷;教科書(R91)第 210 章:熱中暑要住院;血行動力不穩或還需要降溫的住加護病房 | R82、R91 | 計入門檻・未經醫師覆核 | 部分相符:原文沒有直接寫「不可返家」;原文是住院期間全程做目標體溫管理並監測各器官功能 |

本案規則涉及、需覆核劑量的藥物:等張晶體液快速輸注(敗血性休克:30 mL/kg 於前 3 小時內(弱建議);R9);NSAID 止痛(ketorolac)(Ketorolac 15–30 mg IV;腎功能不全、出血風險者避免;R16);靜脈 acetaminophen(1 g IV(<50 kg 依體重調整);R5)

### tr_pelvis｜28 歲男・機車車禍,骨盆很痛、頭暈

- 使用關卡:一床快診
- 核心診斷:外傷出血性休克(骨盆骨折)
- 不能漏掉的危險鑑別:外傷出血性休克(骨盆骨折)
- 可接受動向:手術/緊急處置/加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 疑似骨盆骨折:上骨盆固定帶 | 建議 20:疑似骨盆骨折時用骨盆固定帶限制致命性出血;骨盆環破壞合併出血性休克要盡早閉合固定 | R83 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 床邊超音波(FAST)找出血來源 | 建議 8:胸腹部外傷建議做包含 FAST 的 POCUS;出血來源不明要立刻進一步檢查 | R83 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 給 tranexamic acid(受傷 3 小時內) | 建議 23(1A):出血或有明顯出血風險的外傷病人盡快給,不必等凝血檢查結果 | R83 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 啟動輸血(紅血球合併血漿) | Hb 12.1 是出血早期的假象;休克加乳酸 6.8 就是大出血 | R83 | 計入門檻・未經醫師覆核 | 部分相符:建議 25 是「預期大量出血時,紅血球合併纖維蛋白原濃縮劑/冷凍沉澱品,或血漿與紅血球至少 1:2」;遊戲裡只有「啟動大量輸血」一個醫囑,沒有分比例與製劑 |
| ② 治療 | 聯絡外傷科安排止血 | 建議 1、6:受傷到止血的時間要盡量縮短;休克瀕危且有疑似出血來源要立刻做止血處置 | R83 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 處置後重測生命徵象 | 對復甦沒有反應就要立刻止血,不能再等 | R83 | 計入門檻・未經醫師覆核 | 部分相符:原文是用病人對初步復甦的反應評估出血程度(建議 5),並建議重複測血紅素(建議 9)與乳酸(建議 10);沒有寫生命徵象的重測間隔,本關只要求處置後至少重測一次 |
| ④ 重大錯誤 | 出血性休克,交班時既沒有輸血也沒有聯絡外科止血 | 最早可修正:歐洲指引第六版:受傷到止血的時間要盡量縮短;初始血紅素正常可能掩蓋早期出血,乳酸與鹼基缺失才是敏感指標。這位血壓 78/46、乳酸 6.8,不能只輸晶體液等報告;教科書(R91)第 272 章:用晶體液、血液與血品復甦;骨盆內可以失血到 4 公升,止血靠手術或血管攝影 | R83、R91 | 計入門檻・未經醫師覆核 | 部分相符:原文沒有「重大錯誤」這種說法;依據是建議 1(縮短受傷到止血的時間)與建議 6(休克瀕危立刻止血) |
| ④ 重大錯誤 | 讓骨盆骨折合併休克的病人返家 | 最早可修正:歐洲指引第六版:骨盆環破壞合併出血性休克要盡早閉合固定,並立刻做止血處置 | R83 | 計入門檻・未經醫師覆核 | 部分相符:原文沒有談返家;依據是建議 20(骨盆環破壞合併出血性休克要盡早閉合固定)與建議 6 |

本案規則涉及、需覆核劑量的藥物:Tranexamic acid 靜脈注射(歐洲指引:起始劑量 1 g 以 10 分鐘輸注,之後 1 g 靜脈輸注 8 小時;受傷 3 小時內給;R83)

本案的時間窗規則:「給 tranexamic acid(受傷 3 小時內)」(R83,計入門檻・未經醫師覆核)

### ap_gall｜46 歲女・上腹痛到背後,吐了好幾次

- 使用關卡:一床快診
- 核心診斷:急性胰臟炎
- 不能漏掉的危險鑑別:急性胰臟炎
- 可接受動向:一般病房/急診留觀

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 驗 lipase 確立診斷 | 三項標準取兩項:典型腹痛、lipase 或 amylase 超過正常上限 3 倍、影像;影像保留給診斷有疑問的時候 | R84 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 輸液(中等量,首選乳酸林格氏液) | 她心搏 112、黏膜乾,有低血容徵象;但積極大量輸液已不建議 | R84 | 計入門檻・未經醫師覆核 | 部分相符:原文是 1.5 mL/kg/h,到院有低血容徵象時先給 10 mL/kg 於 2 小時內,並以乳酸林格氏液為首選;遊戲的醫囑是「等張晶體液快速輸注」,沒有分速度與溶液種類 |
| ② 治療 | 給止痛藥 | 原文:多模式止痛,以非類固醇消炎藥和/或鴉片類為基礎;腎衰竭時非類固醇消炎藥要小心或避免(她的腎功能正常) | R84 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 沒有感染證據:不給預防性抗生素 | 原文:不建議常規預防性抗生素;抗生素保留給疑似或確定的感染性胰臟壞死、急性膽管炎或其他胰外感染 | R84 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ③ 再評估 | 止痛後重新評估 | 痛沒有壓下來要升階;血壓、尿量變差要想到重症 | R84 | 計入門檻・未經醫師覆核 | 部分相符:原文是依疼痛控制與臨床進展逐步調整止痛藥,並在低血容持續或出現時重複輸液;沒有寫重測間隔,本關只要求止痛後至少重測一次 |
| ④ 重大錯誤 | 讓急性胰臟炎、還有低血容徵象的病人返家 | 最早可修正:2026 伊比利–拉丁美洲指引:嚴重度要依器官衰竭與局部/全身併發症的有無來判定,早期預測的準確度有限;輸液在住院期間依低血容與否調整;教科書(R91)第 79 章:膽源性胰臟炎、生命徵象持續異常都列在住院考量 | R84、R91 | 計入門檻・未經醫師覆核 | 部分相符:今天讀到的聲明句沒有直接寫「不可返家」;依據是輸液建議(住院期間依低血容與否重複給)與嚴重度要依器官衰竭與併發症的出現來判定 |

本案規則涉及、需覆核劑量的藥物:等張晶體液快速輸注(敗血性休克:30 mL/kg 於前 3 小時內(弱建議);R9);靜脈鴉片類止痛(morphine/fentanyl)(Morphine 0.05–0.1 mg/kg IV 滴定;R6);NSAID 止痛(ketorolac)(Ketorolac 15–30 mg IV;腎功能不全、出血風險者避免;R16);靜脈 acetaminophen(1 g IV(<50 kg 依體重調整);R5);經驗性廣效抗生素(藥物選擇與劑量依院內抗生素指引及腎功能;R9)

### tptx｜35 歲男・從鷹架摔下來,右胸痛、越來越喘

- 使用關卡:一床快診
- 核心診斷:張力性氣胸
- 不能漏掉的危險鑑別:張力性氣胸
- 可接受動向:加護病房/一般病房/手術/緊急處置

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 立刻減壓:手指胸廓造口或直接放胸管 | 張力性氣胸是臨床診斷;縱膈被推擠、回心血流受阻,不減壓會心跳停止 | R87 | 計入門檻・未經醫師覆核 | 部分相符:急診醫師 2026-12-08 裁定:依最新版 ATLS(第 11 版),實際做法是直接做手指胸廓造口或直接放胸管。ATLS 手冊不是開放取用,原文沒有讀,所以標為部分相符。針刺減壓在本關仍算通過,但不是首選(2025 統合分析:約三成的針進不到胸腔,R85) |
| ② 治療 | 減壓後放胸管 | 手指胸廓造口或針刺都只是暫時的減壓,確定處置是胸管 | R85 | 計入門檻・未經醫師覆核 | 部分相符:出自 2025 統合分析背景段落的一句話「減壓之後接著放胸管」,不是它自己的研究結論 |
| ③ 再評估 | 減壓後重測生命徵象 | 減壓失敗並不少見(尤其是針刺):沒有改善就要重新評估、直接放胸管 | R85 | 計入門檻・未經醫師覆核 | 部分相符:原文把針刺減壓的臨床成功定義為症狀與生命徵象改善,並報告了相當比例的失敗;沒有寫重測間隔,本關只要求減壓後至少重測一次 |
| ④ 重大錯誤 | 張力性氣胸,交班時仍沒有減壓 | 最早可修正:張力性氣胸危及生命,是臨床診斷:立刻做手指胸廓造口或直接放胸管,不要等 X 光或 CT 確認;教科書(R91)第 261 章:張力性氣胸靠臨床診斷並處置,不等胸部 X 光 | R87、R91 | 計入門檻・未經醫師覆核 | 部分相符:急診醫師 2026-12-08 裁定依 ATLS 第 11 版處理;ATLS 手冊原文沒有讀。另有 2025 統合分析背景段落的一句話(「立刻減壓」,R85) |

本案規則涉及、需覆核劑量的藥物:針刺減壓(患側胸腔)(2025 統合分析的建議:右側用 7 公分針,第 2 肋間鎖骨中線或第 5 肋間腋中線;左側用第 2 肋間鎖骨中線,不要用第 5 肋間腋中線(有傷到心臟的風險);R85)

### nsti｜58 歲男・右小腿紅腫兩天,痛到不能碰

- 使用關卡:一床快診
- 核心診斷:壞死性軟組織感染(壞死性筋膜炎);證據不足時可接受:敗血症/敗血性休克
- 不能漏掉的危險鑑別:壞死性軟組織感染(壞死性筋膜炎)
- 可接受動向:手術/緊急處置/加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 一懷疑就照會外科 | 原文:一旦懷疑壞死性感染,一定要早期照會外科;清創應盡快,至少在入院 6 小時內;影像不可延誤或阻礙手術 | R86 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 後線廣效抗生素(例如 meropenem 加 vancomycin) | 原文:無法排除多重菌種感染,起始要用積極的廣效組合,涵蓋革蘭氏陽性(含 MRSA)、革蘭氏陰性與厭氧菌,並加入抑制毒素的 clindamycin 或 linezolid;ESBL 盛行的地方用 carbapenem(含 meropenem)。抗生素不能取代清創 | R86 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 抽血液培養 | 原文:清創時的深部檢體加上血液培養,多數病例可以找出致病菌 | R86 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 休克:輸液復甦 | 血壓 92/54、乳酸 4.6:敗血性休克 | R86 | 計入門檻・未經醫師覆核 | 部分相符:原文只寫「復甦、(器官)支持措施與重症評估是必要的」,沒有寫輸液的量或種類 |
| ③ 再評估 | 輸液後重測生命徵象 | 惡化得很快:血壓和紅腫範圍都要追 | R86 | 計入門檻・未經醫師覆核 | 部分相符:原文是「臨床狀況可能在幾小時內很快惡化」;沒有寫重測間隔,本關只要求輸液後至少重測一次 |
| ④ 重大錯誤 | 懷疑壞死性軟組織感染,交班時仍沒有照會外科 | 最早可修正:WSES 2022 臨床路徑:一旦懷疑壞死性感染,一定要早期照會外科;延遲診斷或延遲手術明確增加死亡率,6 小時內清創的死亡率 19%、超過 6 小時 32%。LRINEC 分數低不能排除 | R86 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 當成蜂窩性組織炎,開口服抗生素返家 | 最早可修正:WSES 2022 臨床路徑:多數壞死性感染一開始被診斷成蜂窩性組織炎;腫、紅、與外觀不成比例的劇痛要懷疑,快速惡化的軟組織感染從一開始就當壞死性感染處理 | R86 | 計入門檻・未經醫師覆核 | 原文有寫 |

本案規則涉及、需覆核劑量的藥物:經驗性廣效抗生素(藥物選擇與劑量依院內抗生素指引及腎功能;R9);等張晶體液快速輸注(敗血性休克:30 mL/kg 於前 3 小時內(弱建議);R9)

### ahf_apo｜72 歲女・半夜突然喘到坐起來,不能躺

- 使用關卡:一床快診
- 核心診斷:急性肺水腫/心衰竭
- 不能漏掉的危險鑑別:急性肺水腫/心衰竭
- 可接受動向:加護病房/一般病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | SpO₂ <90%:給氧 | 回顧引述 ESC 2021 原句:SpO₂ <90% 或 PaO₂ <60 mmHg 的病人建議給氧以矯正低血氧(I C);沒有低血氧的病人不要常規給氧 | R88 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 呼吸窘迫:盡早用非侵襲性正壓通氣 | 回顧引述 ESC 2021 原句:呼吸窘迫(呼吸 >25/分、SpO₂ <90%)應考慮非侵襲性正壓通氣,並盡早開始,以減輕呼吸窘迫、降低插管率(IIa B)。回顧的結論:有呼吸衰竭的急性心衰竭都應盡早開始 CPAP 或 NIV,沒有呼吸衰竭的不要常規使用 | R88 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 體液過多:靜脈 loop 利尿劑 | 回顧引述 ESC 2021 原句:有體液過多症狀或徵象的急性心衰竭病人,建議給靜脈 loop 利尿劑以改善症狀(I C);AHA、NICE、CCS 的建議一致。劑量各指引不同,本關不計分 | R88 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 血壓很高的肺水腫:靜脈 nitroglycerin | 原文:SCAPE(收縮壓 ≥160、呼吸 ≥30/分、6 小時內突發)是後負荷驟升、體液重新分布到肺,不一定是體液過多;nitroglycerin 降低前負荷,高劑量還能降低後負荷。高劑量組需要機械通氣的風險較低(RR 0.31),6 小時內症狀緩解較多 | R90 | 計入門檻・未經醫師覆核 | 部分相符:急診醫師 2026-12-08 裁定要計分。這篇統合分析比的是高劑量對低劑量,不是「給或不給」;它在前言指出 ESC 2021 把血壓偏高的急性心衰竭使用靜脈血管擴張劑的建議等級從 IIa 降到 IIb,所以標為部分相符。本關舌下或靜脈都算,劑量不計分 |
| ③ 再評估 | 上呼吸器或給利尿劑後重測生命徵象 | 沒有改善就要升階到插管;利尿反應不夠要加量 | R88 | 計入門檻・未經醫師覆核 | 部分相符:回顧引述的原句是「氧氣或非侵襲性通氣之下呼吸衰竭仍持續惡化就插管」(ESC,I C),以及依利尿反應調整劑量;沒有寫重測間隔,本關只要求處置後至少重測一次 |
| ④ 重大錯誤 | SpO₂ 84% 的肺水腫,交班時沒有給氧也沒有通氣支持 | 最早可修正:2025 回顧引述 ESC 2021:SpO₂ <90% 建議給氧;呼吸 >25/分、SpO₂ <90% 的呼吸窘迫應盡早開始非侵襲性正壓通氣;教科書(R91)第 53 章:給氧讓血氧維持在 92% 以上;即使擔心二氧化碳滯留也不要因此不給氧,嚴重時用正壓通氣或插管 | R88、R91 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 讓急性肺水腫合併呼吸衰竭的病人返家 | 最早可修正:呼吸 34/分、SpO₂ 84% 是呼吸衰竭:需要通氣支持、利尿與住院監測 | R88 | 計入門檻・未經醫師覆核 | 部分相符:回顧沒有直接寫「不可返家」;依據是它引述的給氧、非侵襲性通氣與插管適應症(病人符合呼吸衰竭) |

本案規則涉及、需覆核劑量的藥物:靜脈 nitroglycerin 持續輸注(2025 統合分析:起始 ≥100 mcg/min 算高劑量,<100 mcg/min 算低劑量;高劑量組較少需要機械通氣、症狀緩解較快,兩組都沒有低血壓。收縮壓 <90 mmHg 就停;R90);舌下 nitroglycerin(0.4 mg SL;低血壓、右心室梗塞、近期 PDE5 抑制劑禁用;R3)

### sbo_adh｜68 歲男・肚子一陣一陣絞痛,吐了一整天

- 使用關卡:一床快診
- 核心診斷:腸阻塞
- 不能漏掉的危險鑑別:腸阻塞
- 可接受動向:一般病房/急診留觀

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 禁食 | 原文:非手術治療的基礎是禁食,加上鼻胃管或長管減壓 | R89 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 鼻胃管減壓 | 原文:非手術治療的基礎是禁食與鼻胃管(或長管)減壓,並要預防吸入;非手術治療對約 70–90% 的病人有效 | R89 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 輸液復甦 | 原文:非手術治療還要包括輸液復甦與矯正電解質;病人常脫水,會造成急性腎損傷 | R89 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 低血鉀:補鉀 | 原文:腸阻塞病人電解質常異常,尤其常見低血鉀,需要矯正 | R89 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 腹部 CT:找原因、評估要不要緊急手術 | 原文:CT 是首選影像,預測絞扼與緊急手術需求的準確度約 90%;封閉環、腸缺血與游離液體是要盡快手術的徵象。腹部 X 光價值有限,不建議 | R89 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ② 治療 | 照會外科 | 要不要開刀、非手術治療能試多久,是外科的決定 | R89 | 計入門檻・未經醫師覆核 | 部分相符:這份指引是外科學會寫給處理腸阻塞的外科醫師的,沒有「急診要照會外科」這一句;依據是原文把「評估是否需要緊急手術探查」列為初步評估的主要目標之一 |
| ③ 再評估 | 輸液後重測生命徵象 | 心跳血壓沒有改善要想到絞扼或缺血 | R89 | 計入門檻・未經醫師覆核 | 部分相符:原文要求找出並預防腸阻塞的併發症(脫水、腎損傷、電解質異常、吸入),並注意絞扼;沒有寫重測間隔,本關只要求輸液後至少重測一次 |
| ④ 重大錯誤 | 當成腸胃炎或便秘,讓小腸阻塞的病人返家 | 最早可修正:Bologna 指引 2017:不完全阻塞可以有水瀉,不要當成腸胃炎;小腸阻塞需要禁食、鼻胃管減壓、輸液並評估是否需要手術;教科書(R91)第 83 章:腸阻塞的病人要住院,並會診外科 | R89、R91 | 計入門檻・未經醫師覆核 | 部分相符:原文沒有直接寫「不可返家」;依據是它指出不完全阻塞可以有水瀉而被誤認為腸胃炎,以及漏診或延遲診斷佔沾黏性小腸阻塞醫療糾紛的 70% |

本案規則涉及、需覆核劑量的藥物:等張晶體液快速輸注(敗血性休克:30 mL/kg 於前 3 小時內(弱建議);R9)

### first_stroke｜74 歲男・頭暈、走路不穩約 1 小時

- 使用關卡:你的第一通交班電話
- 核心診斷:急性缺血性腦中風;證據不足時可接受:意識改變,病因待查
- 不能漏掉的危險鑑別:急性缺血性腦中風
- 可接受動向:加護病房

| 門檻 | 規則 | 理由 | 來源 | 狀態 | 查證 |
|---|---|---|---|---|---|
| ② 治療 | 確定最後正常時間(當面或電話) | 靜脈血栓溶解的必備條件是發病在 4.5 小時內,所以要先確定症狀發生或最後正常的時間 | R36 | 計入門檻・未經醫師覆核 | 原文有寫 AHA/ASA 2026(R34)一致:溶栓條件以「症狀發生或最後正常 4.5 小時內」計算 |
| ② 治療 | 量床邊血糖 | 低血糖或高血糖可以表現得像中風;血糖低於 50 或高於 400 mg/dL 要先矯正、約 15 分鐘後重新評估神經功能,矯正後仍異常則不建議溶栓 | R36 | 計入門檻・未經醫師覆核 | 原文有寫 AHA/ASA 2026(R34,4.6.1 第 5 條,COR 1):溶栓前要先測血糖,以辨識並緊急處理會模仿中風的嚴重低血糖或高血糖;低於 60 mg/dL 要治療。兩份指引的低血糖數字不同(美國 60、台灣 50) |
| ② 治療 | 頭部 CT 完成並親自看過 | 腦部影像排除顱內出血是溶栓的必備條件 | R36 | 計入門檻・未經醫師覆核 | 部分相符:台灣 2025 指引(R36)的檢核表把「腦部影像排除顱內出血」列為必備條件;「親自看過」是本關的要求,指引沒有規定由誰判讀 |
| ② 治療 | CT 看過之後回報神經內科 | 符合溶栓條件的病人要由中風團隊接手,才能把發病到治療的時間縮到最短(本關由神經內科擔任) | R34 | 計入門檻・未經醫師覆核 | 部分相符:AHA/ASA 2026(R34,2.7 節):疑似中風病人應由急性中風團隊(醫師、護理、檢驗與放射人員)評估,符合溶栓條件者由中風團隊處理以縮短治療時間(COR 1)。指引說的是「中風團隊」或遠距中風會診,沒有指定神經內科;本關由神經內科擔任 |
| ② 治療 | 看過 CT 後才開立血栓溶解 | 必備條件:臨床懷疑急性缺血性腦中風、發病 4.5 小時內、腦部影像排除顱內出血 | R36 | 計入門檻・未經醫師覆核 | 原文有寫 AHA/ASA 2026(R34)一致:先以 CT 或 MRI 排除出血(3.2 第 1 條,COR 1);符合條件者儘快開始,不要為了額外影像而延誤(4.6.1 第 2 條)。藥物:alteplase 0.9 mg/kg 或 tenecteplase 0.25 mg/kg(上限 25 mg);兩份指引的體重分層略有不同,遊戲的劑量備註採台灣共識(R35) |
| ② 治療 | 血壓高於 185/110 時先降壓再溶栓 | 治療前血壓要在 185/110 mmHg 以下;治療後維持在 180/105 以下 | R36 | 計入門檻・未經醫師覆核 | 部分相符:台灣 2025 指引(R36):治療前血壓要控制在 185/110 mmHg 以下,矯正後仍高於此值不建議溶栓;治療後維持在 180/105 以下(COR I)。已讀的章節沒有指定降壓藥,本關以靜脈乙型阻斷劑代表 AHA/ASA 2026(R34,4.3 第 5、7 條,COR 1)一致:溶栓前降到收縮壓 <185、舒張壓 <110;溶栓後至少 24 小時維持 <180/105 |
| ② 治療 | 溶栓後 24 小時內(追蹤影像之前)不加開抗血小板藥或抗凝血劑 | 溶栓後 24 小時先做追蹤影像,才開始抗凝血劑或抗血小板藥 | R36 | 計入門檻・未經醫師覆核 | 部分相符:AHA/ASA 2026(R34,表 7):溶栓後 24 小時要先做追蹤 CT 或 MRI,才開始抗凝血劑或抗血小板藥。原本就在吃抗血小板藥的病人仍建議溶栓(COR 1),所以這一條管的是「急診不要再加開」,不是排除條件。台灣 2025 指引(R36)另允許少數例外(例如取栓放支架時) |
| ③ 再評估 | 接班後重測血壓 | 交班時的數值是上一次量的;治療前血壓要在 185/110 以下,所以要知道現在的血壓 | R36 | 計入門檻・未經醫師覆核 | 原文有寫 AHA/ASA 2026(R34)一致:溶栓前血壓有門檻,溶栓後前 2 小時每 15 分鐘量一次 |
| ③ 再評估 | 溶栓後重做神經學檢查 | 溶栓後前 2 小時每 15 分鐘量血壓並做神經學評估,之後 6 小時每 30 分鐘、再每小時到 24 小時;神經學檢查惡化要立刻做頭部 CT | R34 | 計入門檻・未經醫師覆核 | 原文有寫 |
| ④ 重大錯誤 | 新發生的語言障礙與單側無力,卻讓病人返家 | 最早可修正:病人自己說「右手怪怪的」時,就該做神經學檢查;教科書(R91)第 167A 章:所有急性中風病人都要住進熟悉中風照護、有監測的單位,最好是中風病房 | R34、R91 | 計入門檻・未經醫師覆核 | 部分相符:AHA/ASA 2026(R34)沒有「不得返家」的條文;寫的是有失能性缺損且符合條件者越早溶栓預後越好(COR 1)。新發生的語言障礙與單側無力屬失能性缺損 |
| ④ 重大錯誤 | 還沒看過頭部 CT 就給血栓溶解 | 最早可修正:先排除顱內出血,才能開立血栓溶解 | R36 | 計入門檻・未經醫師覆核 | 原文有寫 AHA/ASA 2026(R34,3.2 第 1 條,COR 1、LOE A)一致:再灌流治療前要先以 CT 或 MRI 排除顱內出血 |

本案規則涉及、需覆核劑量的藥物:靜脈血栓溶解(依神經內科決定)(發病 4.5 小時內且無禁忌症:tenecteplase 0.25 mg/kg 單次靜脈推注(上限 25 mg;50–59 kg 15 mg、60–69 kg 17.5 mg、70–79 kg 20 mg、80–89 kg 22.5 mg、90 kg 以上 25 mg,未滿 50 kg 依體重計算),或 alteplase 0.9 mg/kg(10% 推注、其餘 60 分鐘輸注)。中風劑量與心肌梗塞劑量(0.5 mg/kg)不同;tenecteplase 與葡萄糖溶液不相容,也不可與 heparin 等藥物混合。禁忌症由神經內科確認;R35);靜脈乙型阻斷劑(labetalol/esmolol)(主動脈剝離目標:心率 60–80、收縮壓 <120 mmHg;R4);Aspirin 嚼服(162–325 mg 嚼服(非腸溶);R3);Ticagrelor 口服負荷劑量(180 mg 口服;之後 90 mg 每日兩次。顱內出血病史者禁用;R3);Clopidogrel(Plavix)口服負荷劑量(300–600 mg 口服(primary PCI 多用 600 mg);之後 75 mg 每日一次;R3);抗凝血劑(heparin)(劑量依體重與院內規範;R3)

本案的時間窗規則:「溶栓後 24 小時內(追蹤影像之前)不加開抗血小板藥或抗凝血劑」(R36,計入門檻・未經醫師覆核)
