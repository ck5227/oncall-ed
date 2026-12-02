# 驗證 L:十個毒物題 遊戲 vs ToxWeb 網站 逐點差異(2026-12-02)

- 遊戲:`data/cases-e.js`(tox_op、tox_apap、tox_tca、tox_co)、`data/cases-f.js`(tox_bb、tox_ccb、tox_meoh、tox_sal、tox_snake_h、tox_snake_n)、`data/catalog.js`(ORD.ca_gluc、pressor、fluids、dextrose)。
- 網站:本機 clone(剛 pull),頁面 organophosphate/、acetaminophen/、tca/、ccb-betablocker/、methanol/、methanol-og-ag/、salicylates/、antidote/(含 JS 內的劑量與 HIS 醫囑字串)、toxidrome/、teach/、index.html(總覽卡片,含「一氧化碳 (CO)」「台灣常見毒蛇咬傷」)。
- 分類:**CONFLICT** = 藥物選擇、第一線順序、劑量、間隔、門檻、終點、監測目標、適應症、禁忌、動向、觀察時間不同;**GAME-MISSING** = 網站列為關鍵處置/陷阱/Class 1,遊戲任何欄位(含 dose 註記與對話)都沒有;**GAME-EXTRA** = 遊戲有計分(tx/re/crit/esc/dispo)但網站沒提。只列差異,不判斷對錯。
- 遊戲出處代碼:R33 = AHA 2025 Part 10(含 Table 4);R37 = StatPearls OP;R38 = StatPearls TCA;R39 = 美加 APAP 共識 2023;R40 = CDC CO 指引;R41 = ACEP CO 臨床政策 2017;R42 = NICE NG225;R43/R44/R45/R46 = StatPearls BB/CCB/甲醇/水楊酸;R47 = WHO SEARO 蛇咬 2016;R48/R49/R51 = 台灣蛇咬研究;R52/R61/R63 = 全國解毒劑儲備網(Atropine/PAM/Obidoxime/NAC;蛇咬;Flumazenil/Physostigmine);R53/R54 = EXTRIP 水楊酸/甲醇;R55 = ECHM 2017;R56 = OP 綜論 2026;R57 = McMartin 2016;R58 = FDA fomepizole 仿單;R59 = 健保 Fomeject 給付規範;R60 = 北榮甲醇治療流程 2023;R62 = 國內 CCB 共識 2020;R64 = 毒藥物防治諮詢中心《預防中毒手冊》;R9 = SSC 2021;R10 = 高血鉀 KDIGO。

## 總表

| 病例 | CONFLICT | GAME-MISSING | GAME-EXTRA |
|---|---|---|---|
| tox_op 有機磷 | 7 | 6 | 3 |
| tox_apap 乙醯胺酚 | 2 | 2 | 1 |
| tox_tca 三環抗憂鬱劑 | 3 | 7 | 3 |
| tox_co 一氧化碳 | 1 | 3 | 3 |
| tox_bb Propranolol | 2 | 3 | 2 |
| tox_ccb Verapamil SR | 6 | 2 | 3 |
| tox_meoh 甲醇 | 3 | 4 | 1 |
| tox_sal 水楊酸 | 1 | 5 | 0 |
| tox_snake_h 赤尾鮐 | 0 | 1 | 7 |
| tox_snake_n 雨傘節 | 0 | 0 | 6 |
| **合計** | **25** | **33** | **29** |

另有網站自身跨頁矛盾 13 處(見文末)。

---

## 1. tox_op 有機磷(cases-e.js)

網站主要頁:organophosphate/(來源:AHA 2025 §21.12、Micromedex、Goldfrank's;儲備網 Atropine 2023/02/06 列為「國內資料對照」;活性碳依 2026 CTRC)。另 antidote/ 的 OP 區塊、index 總覽卡、teach 卡。

| # | 類別 | 遊戲(欄位、出處) | 網站(頁面/段落、出處) |
|---|---|---|---|
| 1 | CONFLICT 間隔 | Atropine 成人 1–2 mg IV「每 10–15 分鐘給予」:rules.tx「給予 atropine」why、consult.tox、ORD.atropine.dose 主文(R52)。AHA 的「每 5 分鐘加倍」只放在 ORD 括號與 evx | organophosphate/「四、解毒劑 › Atropine › 劑量」主文:無效時 5 分鐘後劑量加倍、每 5 分鐘重複(AHA 2025,與 Micromedex 一致);儲備網 10–15 分鐘只列在「國內資料對照」小節。antidote/ 亦採 AHA 每 5 分鐘加倍 |
| 2 | CONFLICT 劑量 | 兒童 0.05 mg/kg(ORD.atropine.dose,R52) | 同段主文兒童 0.02 mg/kg IV(AHA 2025);0.05 mg/kg 只列在儲備網對照 |
| 3 | CONFLICT 維持劑量 | 主文:持續輸注成人每小時 0.004–0.016 mg/kg(R52);AHA「負荷總量 10–20%/h、上限 2 mg/h」只在括號 | 主文:穩定後每小時給總負荷劑量 10–20%,成人上限 2 mg/h(AHA Table 4);體重計算法列在儲備網對照 |
| 4 | CONFLICT 終點(AHA 引述) | rules.re evx:「AHA 2025 以胸部聽診乾淨、心跳 >80、收縮壓 >80 為阿托平化指標」;rules.tx evx:AHA「把心跳 >80 列為阿托平化指標之一」(R33) | organophosphate/「重點摘要」與「治療終點」:AHA 2025 滴定至支氣管分泌物、支氣管痙攣與心搏過緩獲得改善,臨床以囉音消失、氣道乾燥最直接;未把 HR>80/SBP>80 歸給 AHA(antidote/ 列 HR>80、SBP>80、瞳孔不再針狀為「臨床上常以阿托平化判斷」,未標 AHA) |
| 5 | CONFLICT 監測目標(同一來源引述不同) | 儲備網維持劑量「依氣管分泌物密切觀察給藥」(ORD.atropine、rules.tx why;R52) | organophosphate/「國內資料對照」引儲備網:「每 10–30 分鐘依病人**心跳**、氣管分泌物密切觀察給藥」(同段又寫瞳孔與心跳不能作監測用途) |
| 6 | CONFLICT 劑量 | PAM 成人 2 g 滴注 30 分鐘,之後 10 mg/kg/h(最多 500 mg/h);兒童 30 mg/kg(最多 2 g)後 10 mg/kg/h:rules.tx oxime evx、consult.tox、ORD.pam(R52);AHA「2 g 15–30 分鐘、維持 1 g/h」只在括號 | organophosphate/「Pralidoxime › 劑量(AHA 2025 Table 4)」:成人 2 g 輸注 15–30 分鐘或 0.6 g IM(最多 3 劑),維持 1 g/h;兒童 20–50 mg/kg,維持 10–20 mg/kg/h。網站未引儲備網 PAM 條目。antidote/ 同 AHA |
| 7 | CONFLICT 觀察時間 | crit HOME fix:需 atropine 者住加護病房至少 48 小時(R37);嚴重中毒加護病房監測 72–96 小時(R56) | organophosphate/「八、致命陷阱 › 過早停止治療」:停用解毒劑後密切監測至少 24–48 小時;「七、動向」中重度立即 ICU(未給時數) |
| 8 | GAME-MISSING | tox_op 沒有 benzodiazepine;esc「weak」抽搐只寫通知醫師 | organophosphate/「重點摘要」、teach 卡:癲癇/躁動給 benzodiazepines(AHA 2025 Class 1) |
| 9 | GAME-MISSING | 沒有「抽吸」 | organophosphate/「二、呼吸道管理」:積極抽吸並給高濃度氧;antidote/ 護理醫囑每 15 分鐘抽吸 |
| 10 | GAME-MISSING | 沒提 atropine 累積總量可能很大 | organophosphate/「Critical Pitfalls」:劑量不足是最常見錯誤,總量可能需數百毫克 |
| 11 | GAME-MISSING | 沒提 PAM 時機 | organophosphate/「Pralidoxime › 時機」:中重度應盡快給、最好 48 小時內 |
| 12 | GAME-MISSING | 沒有 PAM 肌注選項 | 同上劑量段:0.6 g IM(最多 3 劑) |
| 13 | GAME-MISSING | 沒提靜脈脂肪乳劑;插管只寫不可用 succinylcholine,未提替代藥 | organophosphate/「六、其他療法」:頑固性心血管毒性可考慮 IV fat emulsion;「絕對禁忌」:改用 rocuronium 等非去極化肌鬆劑 |
| 14 | GAME-EXTRA | rules.tx 給 oxime 時 `pam` 或 `obidox` 都算;ORD.obidox 250 mg 負荷、750 mg/24 h(R52) | 網站各頁沒有提到 obidoxime |
| 15 | GAME-EXTRA(待審、不計分) | 「Atropine 於到院 10 分鐘內給予」(st: pending,R37) | 沒有分鐘數門檻 |
| 16 | GAME-EXTRA(dose 註記) | ORD.pam:無症狀滿 24 小時可考慮停;APACHE II ≥26 或用超過 72 小時仍有症狀要聯絡毒物中心(R52) | organophosphate/ 沒有;antidote/ 只寫「直到臨床症狀改善穩定 24 小時以上」,沒有 APACHE/72 小時 |

註:遊戲計分的「抽全血驗 RBC 與血漿膽鹼酯酶」(R52)不算 GAME-EXTRA:organophosphate/ 只在動向段用 AChE >80% 判輕症,但 antidote/ 的 HIS 檢驗醫囑列 STAT RBC-AChE、PChE。

---

## 2. tox_apap 乙醯胺酚(cases-e.js)

網站主要頁:acetaminophen/(主參考 Micromedex;NAC 方案依儲備網;劑量上限依彰基藥訊;EXTRIP 2014;活性碳 2026 CTRC)。另 antidote/ APAP 區塊、index 卡、teach 卡。

| # | 類別 | 遊戲 | 網站 |
|---|---|---|---|
| 1 | CONFLICT 停藥終點 | consult.tox、ORD.nac.dose、rules.tx 基準肝指數 evx:21 小時療程停藥前驗 ALT/AST,異常就繼續(R52);crit fix「持續到符合停藥條件」(R39) | acetaminophen/「停止 NAC 的時機」(專家共識):同時符合 APAP <10 mcg/mL、INR <2、AST/ALT 正常或已從高點下降 25–50%、臨床良好才停。antidote/:第 21 小時 ALT/AST 仍上升或 APAP 未歸零才延長;第 20 小時抽 APAP、AST/ALT、PT/INR、Cr。遊戲未提 INR 與 APAP <10 |
| 2 | CONFLICT 動向 | dispo ok:ward、obs、icu(R39) | index 卡「處置與動向」:有風險者需**住院**完成 NAC 療程 |
| 3 | GAME-MISSING | ORD.nac.dose 沒有單袋上限 | acetaminophen/「21 小時三袋法」:單次上限 15 g/5 g/10 g,合計 30 g,約 100 kg 以上改固定劑量;antidote/ 100 kg 上限 |
| 4 | GAME-MISSING | tox_apap 沒討論活性碳(ORD.charcoal 只有通用註記 50–100 g,R39) | acetaminophen/「腸胃道除污」:≥200 mg/kg 一般劑型 2 小時內強烈建議、3 小時內建議、>6 小時不建議;≥350 mg/kg 可追加一劑;不得延誤 NAC(2026 CTRC)。本例 400 mg/kg、約 5 小時 |
| 5 | GAME-EXTRA | rules.tx「蓄意過量:會診精神科」計分,crit fix 同(R42) | acetaminophen/、index、teach、antidote 都沒提精神科/心理社會評估 |

註:列線圖治療線一致(遊戲 5.5 小時 115 µg/mL,等於網站 4 小時 150 起算線);負荷劑量滴 60 分鐘一致;「基準肝指數」計分在 antidote/ 有對應(STAT AST/ALT),不算 EXTRA。

---

## 3. tox_tca 三環抗憂鬱劑(cases-e.js)

網站主要頁:tca/(主參考 Micromedex;AHA 2025 §21.13;活性碳 2026 CTRC)。另 index TCA 卡、teach 卡、index 鎮靜安眠藥卡。

| # | 類別 | 遊戲 | 網站 |
|---|---|---|---|
| 1 | CONFLICT 目標 | ORD.bicarb、consult.tox:初始目標 pH 約 7.50 或低血壓與 QRS 改善;pH ≤7.55、Na ≤155(R33) | tca/「三、QRS 變寬」:目標血清 pH 7.45–7.55 |
| 2 | CONFLICT 適應症 | rules.tx 標籤「QRS 變寬合併低血壓:給碳酸氫鈉」;consult.tox 同(R33) | tca/「三」:QRS 變寬本身首選碳酸氫鈉;心室性心律不整也優先鹼化(未要求合併低血壓) |
| 3 | CONFLICT 動向 | dispo 只收 icu;crit HOME fix「有症狀者住院到持續改善」(R38) | tca/「五、動向」:蓄意或有症狀先留院觀察,觀察 6 小時後症狀持續才收 ICU(index TCA 卡則寫有 ECG 變化或症狀者皆收 ICU,見文末矛盾) |
| 4 | GAME-MISSING | 沒有 | tca/「三」:碳酸氫鈉無效時可考慮高張食鹽水 |
| 5 | GAME-MISSING | 沒有 | tca/「三」:鹼化無效的心室性心律不整用 lidocaine |
| 6 | GAME-MISSING | course 有輸液效果但不計分;TCA 沒提升壓劑 | tca/「頑固性低血壓」:先輸液,無效用 norepinephrine 等直接作用型升壓劑 |
| 7 | GAME-MISSING | 沒有 | tca/「救援療法」:IVLE(AHA 2025 Class 2b)、ECMO(Class 2a);「三大致命陷阱」:未預期需要 ECMO |
| 8 | GAME-MISSING | tox_tca 沒提活性碳 | tca/「除污」:≥10 mg/kg 2 小時內強烈建議、3 小時內建議,需保護呼吸道(2026 CTRC)。本例 1.4 g、不到 2 小時、GCS 10 |
| 9 | GAME-MISSING | 沒有 | tca/「三大致命陷阱」:藥物滯留腸胃道,可能週期性復發 |
| 10 | GAME-MISSING | 不計分、不提插管或降溫(T 37.9) | tca/「二、核心處置原則」:呼吸道保護、行為與體溫控制 |
| 11 | GAME-EXTRA(rationale) | rules.tx ECG why:QRS >160 ms 時致命性心律不整風險升高(R38) | 網站只用 QRS >100 ms |
| 12 | GAME-EXTRA(待審) | 「心電圖於到院 10 分鐘內完成」(pending,R38) | 沒有時間門檻 |
| 13 | GAME-EXTRA(dose 註記) | ORD.bicarb:成人 50–150 mEq 推注,150 mEq/L 1–3 mL/kg/h;Na ≤155;注意低血鉀(R33) | tca/ 沒有碳酸氫鈉劑量、血鈉上限 |

註:flumazenil、physostigmine 禁用,兩邊一致(遊戲 crit,R33/R63;網站 tca/「禁忌藥物」、teach)。

---

## 4. tox_co 一氧化碳(cases-e.js)

網站:index「一氧化碳 (CO)」卡(與 teach 卡內容相同;HBO 門檻標為 UHMS/ECHM 共識取向)。

| # | 類別 | 遊戲 | 網站 |
|---|---|---|---|
| 1 | CONFLICT 終點 | rules.tx「給 100% 氧氣」why:持續到症狀消失(CDC:通常約 4–5 小時)(R40);re why 同 | index CO 卡「核心治療」:持續至症狀緩解**且 COHb 降至正常** |
| 2 | GAME-MISSING | HBO 理由只引 ECHM「不論 COHb」(R55) | index CO 卡「HBO 轉介考量」另列 COHb ≥25% 與嚴重代謝性酸中毒為門檻(本例 COHb 27%) |
| 3 | GAME-MISSING | 沒提 HBO 時窗 | 同段:越早越好,一般以 24 小時內為限 |
| 4 | GAME-MISSING | crit evx(R64)只提後遺症,沒有出院前追蹤 | index CO 卡「處置與動向」:所有病人出院前安排神經認知追蹤(DNS 可在數天至數週後出現) |
| 5 | GAME-EXTRA | rules.tx「育齡女性:驗孕」計分(R40) | 網站只把孕婦列為 HBO 轉介條件,沒有驗孕這一步 |
| 6 | GAME-EXTRA | esc「home」ok:1(同住家人就醫、熱水器停用改裝)、consult、crit evx(R64) | 網站沒提家人評估或熱水器處理 |
| 7 | GAME-EXTRA(待審) | 「100% 氧氣於到院 10 分鐘內開始」(pending,R40) | 沒有時間門檻 |

註:COHb co-oximetry、ECG+troponin(遊戲 R41)、SpO₂ 不可靠,兩邊一致。

---

## 5. tox_bb Propranolol(cases-f.js)

網站:ccb-betablocker/(主參考 Micromedex;AHA 2025 §21.4、§21.5,寫明劑量與 Table 4 一致;活性碳 2026 CTRC)、index BB 卡、teach 卡。

| # | 類別 | 遊戲 | 網站 |
|---|---|---|---|
| 1 | CONFLICT 第一線順序/選擇 | rules.tx「升壓藥之外:高劑量胰島素**或** glucagon」,兩者任一都算(R33);consult.tox 也說 glucagon 推注加輸注;dx verify 含 glucagon | ccb-betablocker/「核心警示」「AHA 2025 一覽」:BB 先升壓劑,反應不佳加 HIE(Class 1);glucagon Class 2a、「並非首選」 |
| 2 | CONFLICT 劑量/監測目標 | ORD.hie 主文(R62,CCB 共識):1 U/kg 推注(血糖 <250 給 D50W 50 mL),維持 0.5–2 U/kg/h、可加到 10;血鉀 <2.5 補、建議 2.8–3.2;AHA「1–10 U/kg/h」在後段 | ccb-betablocker/「二、HIE」:1 U/kg 推注(血糖 <250 給 50% 葡萄糖 25–50 mL),1–10 U/kg/h;血鉀 <2.5 補,目標 2.5–2.8 |
| 3 | GAME-MISSING | esc「glu」:抽搐 → 處置並通知醫師,沒有點名藥物 | ccb-betablocker/「其他支持療法」:propranolol 癲癇第一線 benzodiazepines(lorazepam 1–2 mg IV) |
| 4 | GAME-MISSING | 沒提活性碳 | ccb-betablocker/「除污」:propranolol ≥5 mg/kg 一般劑型 1 小時內強烈建議、2 小時內建議、≥5 小時不建議(2026 CTRC)。本例 3.4 g、約 2 小時 |
| 5 | GAME-MISSING | 沒提 | ccb-betablocker/:ECMO(Class 2a)、IVLE(2b)、鈣劑用於 BB(2b) |
| 6 | GAME-EXTRA | rules.tx「矯正低血糖」計分(R43,ev part) | 網站只在 index 卡把低血糖列為表現,沒有矯正這一步 |
| 7 | GAME-EXTRA | rules.tx「做心電圖」計分(R43) | BB 段沒有明寫心電圖 |

註:glucagon 劑量(2–10 mg、1–15 mg/h、兒童 0.05–0.15 mg/kg)一致;輸液優先一致;ICU 一致。遊戲 course 中 atropine 讓心跳 38→42(不計分),網站寫 atropine 對嚴重中毒的心搏過緩通常無效,屬劇情非計分,未列。

---

## 6. tox_ccb Verapamil SR(cases-f.js)

網站:ccb-betablocker/、index CCB 卡、teach 卡。

| # | 類別 | 遊戲 | 網站 |
|---|---|---|---|
| 1 | CONFLICT 第一線順序 | 輸液、靜脈鈣、HIE、升壓藥都是「國內共識第一線」並各自計分(R62);evx 註 AHA 鈣劑 2a | ccb-betablocker/:低血壓主治療為升壓劑與 HIE(皆 Class 1);鈣劑為「合理選項」(Class 2a) |
| 2 | CONFLICT 間隔/終點 | rules.tx 靜脈鈣 why(R62):每 10 分鐘可重複約 3–5 次,必要時滴注,維持游離鈣高於正常(低於兩倍);ORD.ca_gluc(catalog):R62 滴注 0.6–1.2 mL/kg/h;AHA(R33)gluconate 6000 mg(60 mL)或 chloride 2000 mg(20 mL),後 gluconate 60–120 mg/kg/h,游離鈣不超過正常上限 1.5–2 倍 | ccb-betablocker/「鈣劑」:CaCl 10–20 mL/5–10 分鐘或 gluconate 30–60 mL/10 分鐘;**每 15–20 分鐘**重複或持續輸注;**目標是血行動力學改善,而非血鈣濃度**(頁尾稱劑量與 AHA Table 4 一致) |
| 3 | CONFLICT 藥物選擇 | 遊戲醫囑項目是 calcium gluconate(ORD.ca_gluc);why 把 chloride 與 gluconate 並列 | ccb-betablocker/:首選 10% calcium chloride,gluconate 為替代 |
| 4 | CONFLICT 劑量 | ORD.hie 與 rules.tx HIE why:維持 0.5–2 U/kg/h、D50W 50 mL、鉀 2.8–3.2(R62) | 1–10 U/kg/h、D50 25–50 mL、鉀目標 2.5–2.8(AHA) |
| 5 | CONFLICT 藥物選擇 | consult.tox:「心跳慢可以先給 atropine」(R62 脈絡) | ccb-betablocker/「核心警示」、teach:atropine 對嚴重中毒的心搏過緩通常無效 |
| 6 | CONFLICT 觀察時間 | crit HOME fix:即使無症狀,長效型觀察 24–36 小時、短效型 6–12 小時(R62) | ccb-betablocker/「五、動向」:至少觀察 6–8 小時,緩釋劑型需更久,amlodipine 6–12 小時 |
| 7 | GAME-MISSING | 遊戲全檔沒有 ECMO、methylene blue | ccb-betablocker/「四、進階與救援」:頑固性休克考慮 ECMO(Class 2a);methylene blue(2b);IVLE 最後手段(2b) |
| 8 | GAME-MISSING | 沒提活性碳或全腸道灌洗 | ccb-betablocker/「除污」:verapamil 緩釋 ≥3 倍最大劑量 3 小時內強烈建議、5 小時內建議,≥5 倍可追加一劑;洗胃/全腸道灌洗限近期大量且血行動力學穩定者。註:本例約 3 天份(720 mg 以上),是否達門檻依最大劑量定義 |
| 9 | GAME-EXTRA(rationale) | 輸液 10–20 mL/kg(最多 2 L)(R62) | 只寫優先給輸液,無量 |
| 10 | GAME-EXTRA(rationale) | 升壓藥 why:血管擴張型休克優先 norepinephrine 8–12 mcg/min、收縮壓 80–100;心臟超音波看收縮力選藥,心因性用 dobutamine/epinephrine(R62)(另 catalog ORD.pressor 註記為 MAP ≥65,R9) | 只寫 norepinephrine、epinephrine 等,無劑量、無目標、無超音波 |
| 11 | GAME-EXTRA | rules.tx「做心電圖」計分(R62) | CCB 段沒有明寫心電圖 |

---

## 7. tox_meoh 甲醇(cases-f.js)

網站:methanol/(主參考 Micromedex;EXTRIP 2015;健保 Fomeject 規範;北榮 2023;McMartin 2016;FDA 仿單 2025;活性碳 2026 CTRC)、methanol-og-ag/、antidote/ 甲醇區塊、index 卡。

| # | 類別 | 遊戲 | 網站 |
|---|---|---|---|
| 1 | CONFLICT 劑量 | ORD.fomepizole:15 mg/kg 負荷,之後每 12 小時 10 mg/kg(R45),沒有改劑量 | methanol/「二、ADH 抑制劑」:10 mg/kg Q12H ×4 劑,之後改 15 mg/kg Q12H;antidote/ 同,並寫用到甲醇 <20 mg/dL |
| 2 | CONFLICT 門檻 | rules.tx 透析 why(R60):血清甲醇 >50、腎衰竭、視覺障礙、生命徵象惡化、藥物無效的電解質異常、pH <7.25–7.3 任一項 | methanol/「四、血液透析」(EXTRIP):昏迷、癲癇、新視力障礙;pH ≤7.15 或治療後仍酸中毒;AG >24;甲醇 >70(用 fomepizole)/>60(用乙醇)/>50(未用);腎功能受損。並註明舊版「pH <7.3、甲醇 >50」門檻較 EXTRIP 低。(遊戲 evx 的 EXTRIP 1D 清單與網站一致) |
| 3 | CONFLICT 間隔 | 透析期間 fomepizole 每 4 小時(ORD,R45;why,R60) | methanol/:「血液透析後需追加劑量」(antidote/ 則為 q4h 或透析結束立即追加) |
| 4 | GAME-MISSING | ORD.folate 沒有劑量;why 只寫「直到症狀消失」 | methanol/「葉酸」:folic acid 或 leucovorin 1–2 mg/kg Q4–6H;antidote/:leucovorin 50 mg IV q4h(或 folic acid 50 mg) |
| 5 | GAME-MISSING | 只寫「沒有時用乙醇」 | methanol/:乙醇目標 100–150 mg/dL、需中心靜脈導管、密集監測酒精與血糖;antidote/:10% 乙醇負荷 8 mL/kg 30–60 分鐘、維持 1–2 mL/kg/h |
| 6 | GAME-MISSING | esc「vis」:抽搐只寫通知醫師 | methanol/「其他支持療法」:癲癇第一線 benzodiazepines |
| 7 | GAME-MISSING | 沒有停藥/停透析條件 | antidote/:fomepizole 用到甲醇 <20 mg/dL;停透析為酸中毒校正且甲醇 <20 mg/dL(或 OG <10) |
| 8 | GAME-EXTRA | esc「others」ok:1 一起喝的人就醫(另 hx、consult) | 網站沒提共飲者 |

註:開始治療條件(健保四條件、OG >10;2016 提議 >25)、碳酸氫鈉維持 pH >7.3、不必等濃度,兩邊一致。

---

## 8. tox_sal 水楊酸(cases-f.js)

網站:salicylates/(主參考 Micromedex;EXTRIP 2015;活性碳 2026 CTRC)、index 卡、teach 卡、toxidrome/。

| # | 類別 | 遊戲 | 網站 |
|---|---|---|---|
| 1 | CONFLICT 時機 | consult.tox:「真的要插管就**同時**推碳酸氫鈉並緊急透析」(無劑量) | salicylates/「五、插管注意事項」:**插管前**給 bicarbonate 2 mEq/kg 推注 |
| 2 | GAME-MISSING 終點 | rules.tx「給含碳酸氫鈉的輸液(鹼化**血液**)」,why 寫「含葡萄糖輸液加碳酸氫鈉;鹼化血液可增加排除」(R46),沒有目標 | salicylates/「二、尿液鹼化」:1 L D5W + 3 支 50 mL 7.5% 或 8.4% NaHCO₃ + KCl 30–40 mEq;目標尿量 2–3 mL/kg/h、尿液 pH 7.5–8.0 |
| 3 | GAME-MISSING 監測 | rules.tx 濃度 why:「連續追到確定下降」,無頻率與起始門檻 | salicylates/「一、輕中度」:每 1–2 小時追濃度到確認高峰後下降;>30 mg/dL 且上升就開始鹼化 |
| 4 | GAME-MISSING | 沒有 | salicylates/「一、重度毒性」:意識改變要懷疑腦水腫、安排頭部 CT |
| 5 | GAME-MISSING | 沒有 | salicylates/「五」:插管後呼吸器每分鐘通氣量完全比照插管前;由有經驗者執行、頻繁驗動脈血氣 |
| 6 | GAME-MISSING 門檻 | rules.tx 透析 why(R53):>100 mg/dL、腎功能不全 >90 等「建議」 | salicylates/「三、血液透析」另有「建議考慮」層級:>90 mg/dL;腎功能受損 >80 mg/dL |

註:EXTRIP 1D 主要條件(>100、腎功能不全 >90、意識改變、需氧、標準治療失敗、pH ≤7.20)、補鉀、ICU 一致。網站「意識改變者無論血糖都積極給葡萄糖」,遊戲在 consult 與 why 有「含葡萄糖輸液」,未列為 MISSING。本例 8 小時,依網站活性碳 >6 小時不建議,無差異。

---

## 9. tox_snake_h 赤尾鮐(cases-f.js)

網站:只有 index「台灣常見毒蛇咬傷」卡(出血性:龜殼花、赤尾鮐 → 抗出血性蛇毒血清;有症狀咬傷皆住院;陷阱:眼鏡蛇局部壞死易與出血性混淆)。網站其他頁沒有陸蛇內容。

| # | 類別 | 遊戲 | 網站 |
|---|---|---|---|
| 1 | GAME-MISSING | 沒提眼鏡蛇鑑別(dxOpts 無眼鏡蛇) | index 蛇咬卡「臨床陷阱」:眼鏡蛇的嚴重局部壞死常與出血性毒蛇混淆 |
| 2 | GAME-EXTRA | rules.tx 臥床、抬高固定患肢、標記腫脹(R61;evx R47) | 沒提 |
| 3 | GAME-EXTRA | rules.tx 監控凝血功能(R61) | 沒提 |
| 4 | GAME-EXTRA(dose) | ORD.av_hem:赤尾鮐 1–2 瓶、龜殼花 2–4 瓶,滴注 30–60 分鐘,床邊備 1:1000 epinephrine(R61);evx 實際中位數 5 瓶(R49) | 只寫血清種類,無瓶數 |
| 5 | GAME-EXTRA | rules.tx 破傷風類毒素(R61) | 沒提 |
| 6 | GAME-EXTRA | rules.re 血清後每小時追腫脹(R47) | 沒提 |
| 7 | GAME-EXTRA | crit「切開、吸吮或綁止血帶」;esc「ice」ok:0 冰敷、綁緊(R47) | 沒提(海洋生物段對**海蛇**寫「彈性繃帶加壓固定」,物種不同,未列為衝突) |
| 8 | GAME-EXTRA | crit HOME fix:24–48 小時可再出現(R47)、中位住院 2.4 天(R49) | 只寫「所有有症狀咬傷皆需住院」(動向本身一致) |

---

## 10. tox_snake_n 雨傘節(cases-f.js)

網站:index 蛇咬卡(神經性:眼鏡蛇、雨傘節 → 抗神經性蛇毒血清;神經性建議 ICU 密切監測呼吸;陷阱:雨傘節初期局部輕微仍可快速呼吸衰竭)。與遊戲方向一致,無 CONFLICT、無 GAME-MISSING。

| # | 類別 | 遊戲 | 網站 |
|---|---|---|---|
| 1 | GAME-EXTRA(dose) | ORD.av_neuro:雨傘節 1–4 瓶,全身神經症狀 3–4 瓶、只有局部 1 瓶;眼鏡蛇 6–10 瓶(R61);evx 起始 4 瓶、惡化再 4 瓶(R48) | 無瓶數 |
| 2 | GAME-EXTRA | rules.tx「確保呼吸道與通氣(插管)」計分(R61;evx R48) | 只寫 ICU 密切監測呼吸,未寫插管 |
| 3 | GAME-EXTRA | rules.tx 血液氣體評估通氣(R47,ev part) | 沒提 |
| 4 | GAME-EXTRA | rules.re 每小時監測、血清開始後至少觀察 1 小時(R47);esc「rxn」血清反應停輸注 | 沒提 |
| 5 | GAME-EXTRA | crit 切開/吸吮/止血帶(R47) | 沒提 |
| 6 | GAME-EXTRA | crit HOME fix:神經症狀在咬後 0.5–6 小時出現(R48);至少觀察 8 小時(R51) | 沒有觀察時數 |

---

## 網站自身跨頁矛盾

| # | 主題 | 頁面 A | 頁面 B |
|---|---|---|---|
| 1 | Atropine 監測指標 | organophosphate/「國內資料對照」(儲備網):瞳孔大小及心跳快慢不能作為監測用途;同句維持劑量卻寫「依病人心跳、氣管分泌物」;AHA 終點含「心搏過緩改善」 | antidote/ OP 區塊:以「氣管分泌物乾燥、收縮壓 >80、心跳 >80、瞳孔不再針狀」判斷阿托平化(同區塊又說勿單以心跳或瞳孔停藥) |
| 2 | OP 洗胃 | organophosphate/「三、除污」:洗胃僅限 1 小時內大量吞食 | antidote/ OP 護理醫囑:「執行徹底洗胃與皮膚除污」 |
| 3 | OP 體外移除 | organophosphate/「六」:血液灌流或透析無臨床實證 | antidote/:少數高脂溶性有機磷可評估活性碳血液灌洗 |
| 4 | OP 動向 | index OP 卡:所有有症狀者住院,嚴重者(呼吸衰竭、癲癇)才收 ICU | organophosphate/「七」:任何顯著蕈毒鹼或尼古丁症狀立即收 ICU |
| 5 | NAC 停藥條件 | acetaminophen/:APAP <10、INR <2、AST/ALT 正常或下降 25–50%、臨床良好 | antidote/:第 21 小時 ALT/AST 仍上升或 APAP 未歸零才延長 |
| 6 | NAC 稀釋 | acetaminophen/:儲備網未載明稀釋體積,勿套用外文仿單數字,依院內規範 | antidote/ 三階段寫死 200/500/1000 mL D5W(標為 Micromedex) |
| 7 | APAP 透析門檻 | acetaminophen/(EXTRIP):未給 NAC 且 >1000 mcg/mL;有粒線體功能障礙 >700(未給 NAC)/>900(已給 NAC) | antidote/:>900 mg/L 合併代謝性酸中毒或重度昏迷;另寫透析時 NAC 速率加倍 |
| 8 | NAC 兩袋法名稱 | index APAP 卡:「靜脈 20 小時方案(兩袋法)」 | acetaminophen/:總劑量段稱「21 小時方案」,兩袋法另列「4+16 小時」 |
| 9 | TCA 動向 | index TCA 卡:有 ECG 變化或症狀者皆收 ICU | tca/「五」:先留院觀察,6 小時後症狀仍在才收 ICU |
| 10 | 甲醇動向 | index 甲醇卡:所有疑似或確診皆收 ICU | methanol/「五」:蓄意或潛在濃度 >25 留院觀察;有酸中毒、視力症狀或 >25 才入院 |
| 11 | 葉酸劑量 | methanol/:folic acid 或 leucovorin 1–2 mg/kg Q4–6H | antidote/:leucovorin 50 mg IV q4h(或 folic acid 50 mg) |
| 12 | 甲醇透析門檻 | methanol/(EXTRIP):pH ≤7.15、AG >24、甲醇濃度分層、腎功能受損;無 OG 門檻 | antidote/:1D 加入 OG >25;2D 為 pH ≤7.25 或 OG >15 |
| 13 | 活性碳時窗 | index「腸胃道除污決策流程」:一小時內通常效益較高 | 各專頁(2026 CTRC Table 4):多為 2 小時內強烈建議,依毒物到 3–5 小時 |

另:甲醇透析期間 fomepizole,methanol/ 寫「透析後追加」,antidote/ 寫「q4h 或透析結束立即追加」,措辭不同(可並存)。
