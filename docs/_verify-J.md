# Verification J — 遊戲十個毒物病例 vs. ToxWeb 網站內容比對

比對日期:2026-12-01。只報告「兩邊寫法不同」,不判斷哪一邊在醫學上正確。

- 遊戲來源:`data/cases-e.js`(tox_op、tox_apap、tox_tca、tox_co)、`data/cases-f.js`(tox_bb、tox_ccb、tox_meoh、tox_sal、tox_snake_h、tox_snake_n);共用醫囑劑量另見 `data/catalog.js`(ca_gluc、pressor、fluids、dextrose)。
- 網站來源(本機複本):organophosphate/、acetaminophen/、tca/、ccb-betablocker/、methanol/、methanol-og-ag/、salicylates/、antidote/(劑量在頁內 JavaScript)、toxidrome/、teach/、referral/、resus/、首頁 index.html(一氧化碳卡片、台灣常見毒蛇咬傷卡片)。
- 分類:CONFLICT(兩邊牴觸)/GAME-MISSING(網站列為重點,遊戲沒計分也沒提)/GAME-EXTRA(遊戲計分或主張,網站沒寫或列為選項)/CONSISTENT(只計數)。
- 欄位寫法:`rules.tx[n]` 為 0 起算;`ORD.x.dose` 指醫囑劑量說明。

## 一、總表

| 病例 | CONFLICT | GAME-MISSING | GAME-EXTRA | CONSISTENT |
|---|---|---|---|---|
| tox_op 有機磷 | 4 | 3 | 3 | 7 |
| tox_apap acetaminophen | 0 | 4 | 2 | 7 |
| tox_tca 三環抗憂鬱劑 | 2 | 3 | 4 | 7 |
| tox_co 一氧化碳 | 3 | 2 | 3 | 6 |
| tox_bb propranolol | 2 | 5 | 3 | 6 |
| tox_ccb verapamil SR | 3 | 3 | 2 | 8 |
| tox_meoh 甲醇 | 2 | 3 | 2 | 8 |
| tox_sal 水楊酸 | 1 | 4 | 1 | 7 |
| tox_snake_h 赤尾鮐 | 1 | 0 | 5(網站無詳細內容) | 2 |
| tox_snake_n 雨傘節 | 0 | 0 | 5(網站無詳細內容) | 4 |
| 合計 | 18 | 27 | 30 | 62 |

附帶發現(網站自身不一致,會影響「以哪一頁為準」):
- Atropine:organophosphate/ 專頁寫「初始 1–2 mg、5 分鐘後無效加倍、每 5 分鐘」;antidote/(CDSS)寫「首劑 2–5 mg、每 3–5 分鐘加倍」,且阿托品化條件含「收縮壓 > 80、心跳 > 80、瞳孔不再針狀」,而專頁寫終點「不是心跳」。
- PAM:專頁「30 mg/kg(max 2 g)30 分鐘,續 8–10 mg/kg/hr」;antidote/「1–2 g 30 分鐘,續 500 mg/h」。
- 甲醇:methanol/ 專頁治療啟動用 OG > 10;antidote/ 的透析判定程式用 osmGap > 25(Grade 1D)、> 15(Grade 2D)。葉酸:專頁「1–2 mg/kg Q4–6H」;antidote/「Leucovorin 50 mg IV q4h」。
- 遊戲的 atropine 劑量與 antidote/ 頁相同,與 organophosphate/ 專頁不同。

---

## 二、各病例明細

### 1. tox_op(有機磷,陶斯松)

| 類別 | 遊戲寫法(欄位) | 網站寫法(頁/標題) | 為什麼重要 |
|---|---|---|---|
| CONFLICT | 成人起始 2–5 mg IV,無反應每 3–5 分鐘加倍(ORD.atropine.dose、rules.tx[1].why、consult.tox) | 成人初始 1–2 mg IV;5 分鐘後無效加倍,每 5 分鐘重複(organophosphate/「四、解毒劑 → Atropine」)。註:antidote/ 頁為 2–5 mg、每 3–5 分鐘 | 起始劑量與間隔不同;網站兩頁也不同 |
| CONFLICT | PAM「至少 30 mg/kg 於 30 分鐘,之後至少 8 mg/kg/h」(ORD.pam.dose),無上限 | Loading 30 mg/kg(max 2 g)over 30 min,續 8–10 mg/kg/hr(organophosphate/「Pralidoxime」);antidote/ 為 1–2 g 後 500 mg/h | 遊戲寫下限、網站寫上限 2 g 與範圍 |
| CONFLICT | 「給 pralidoxime,或已會診毒物科決定」即達成(rules.tx[3].w);evn 寫「證據並不一致」 | 中重度有機磷應在 Atropine 之外「盡快給予」;毒物不明時不應延誤 PAM(organophosphate/「重點摘要」「五、氨基甲酸鹽…總結」) | 遊戲不給 PAM 只會診也得分;網站列為應盡快給 |
| CONFLICT | 需要 atropine 者「住加護病房觀察至少 48 小時」(rules.crit[0].fix、re[1].evn) | 中重度立即收 ICU;「停用解毒劑後」密切監測至少 24–48 小時(organophosphate/「七、處置與動向」「八、Critical Pitfalls」) | 時間長度與起算點不同 |
| GAME-MISSING | 插管列為可得分處置(tx[2]),未提肌鬆劑選擇 | 「絕對禁忌」:RSI 切勿用 Succinylcholine,改 Rocuronium(organophosphate/「絕對禁忌」;toxidrome/、referral/ 亦列) | 網站列為絕對禁忌,遊戲完全沒提 |
| GAME-MISSING | benzodiazepine 只是可開的醫囑,esc 只寫「抽搐 → 通知醫師」,不計分 | 癲癇/躁動給 Benzodiazepines(AHA 2025,Class 1)(organophosphate/「重點摘要」) | Class 1 建議未計分 |
| GAME-MISSING | 無 | Atropine 劑量不足是最常見錯誤,總量可達數百毫克;穩定後改持續輸注(總負荷劑量 10–20%/hr)(organophosphate/「Critical Pitfalls」「Atropine」) | 網站列為首要陷阱;遊戲只有 esc「分泌物又多 → 再給」 |
| GAME-EXTRA | PAM「快速注射可能造成心跳停止」(ORD.pam.dose、tx[3].why) | 網站未提(只寫 30 分鐘輸注、持續輸注優於間歇推注) | 遊戲獨有的安全警語 |
| GAME-EXTRA | 錯誤選項「等膽鹼酯酶報告再追加 atropine」(esc[2]) | 網站未討論是否等檢驗;只在輕症出院條件用 AChE > 80% | 遊戲獨有的判斷點 |
| GAME-EXTRA | Atropine 到院 10 分鐘內(tx[4],不計分、待審) | 網站無分鐘門檻 | 遊戲設定 |

CONSISTENT(7,重點):滴定終點是分泌物/囉音消失而非心跳;PPE+脫衣+肥皂清水除污;中間型症候群 24–96 小時(頸屈肌、呼吸肌無力)。

遊戲數值在網站找不到:「至少 48 小時 ICU」;10 分鐘;esc 的 SpO₂ < 92%;PAM 的「至少」。(2–5 mg、3–5 分鐘只在 antidote/ 頁,不在有機磷專頁。)

### 2. tox_apap(acetaminophen 20 g)

| 類別 | 遊戲寫法(欄位) | 網站寫法(頁/標題) | 為什麼重要 |
|---|---|---|---|
| GAME-MISSING | 「前 20–24 小時至少 300 mg/kg」,沒有分袋劑量與上限(ORD.nac.dose) | 三袋法 150/50/100 mg/kg(上限 15 g/5 g/10 g,約 100 kg 封頂);兩袋法 200 mg/kg 4 hr+100 mg/kg 16 hr;口服 140 → 70 mg/kg Q4H×17(acetaminophen/「三、解毒劑」) | 遊戲不教實際開法與上限 |
| GAME-MISSING | 流程為「抽濃度 → 看結果 → NAC」(tx[0]、re[0]);未提經驗性給藥 | 8 小時內拿不到濃度且 ≥ 10 g 或 ≥ 200 mg/kg 直接給 NAC;延遲 > 10 小時肝毒性約 2% → 41%(acetaminophen/「經驗性 NAC 治療」「為什麼要搶時間」) | 本例 400 mg/kg 符合網站的經驗性門檻;遊戲沒有這條規則 |
| GAME-MISSING | 只寫「持續到符合停藥條件」,沒有條件內容(ORD.nac.dose、crit[0].fix) | 停藥需同時:APAP < 10 mcg/mL、INR < 2、AST/ALT 正常或自高點降 25–50%、臨床良好(acetaminophen/「停止 NAC 的時機」) | 遊戲錯誤選項(esc[2])只用「無症狀+肝指數正常」,網站另要求濃度與 INR |
| GAME-MISSING | 無 | 輸注不可過快(建議 60 分鐘)、類過敏反應處置;稀釋體積依體重與院內規範;EXTRIP 透析門檻(> 1000;粒線體功能障礙 > 700/> 900 mcg/mL)(acetaminophen/「給藥實務」「重度中毒與肝衰竭」) | 網站列為實務重點;透析門檻與本例(210)無關 |
| GAME-EXTRA | 蓄意過量會診精神科(計分,tx[3],出處 NICE NG225) | 網站無此內容 | 遊戲計分項網站沒有 |
| GAME-EXTRA | 活性碳成人 50–100 g(ORD.charcoal.dose;本例不計分) | 只寫大量攝入 1–2 小時內最有效、不可延誤 NAC、2026 CTRC 可追加一劑;無克數(acetaminophen/「腸胃道除污」) | 劑量數字網站沒有 |

CONSISTENT(7,重點):服藥滿 4 小時的濃度才可對照列線圖;治療線上或以上即給 NAC(網站 4 小時 150 mcg/mL;遊戲 5.5 小時約 115 µg/mL 與同一條線相符);總量 300 mg/kg、住院完成療程、療程結束前追蹤肝指數。

遊戲數值在網站找不到:5.5 小時治療線 115 µg/mL(網站只給 4 小時 150);活性碳 50–100 g;「20–24 小時」(網站為 20/21 小時方案)。

### 3. tox_tca(amitriptyline)

| 類別 | 遊戲寫法(欄位) | 網站寫法(頁/標題) | 為什麼重要 |
|---|---|---|---|
| CONFLICT | 目標血液 pH 7.5–7.55(ORD.bicarb.dose、tx[1].why、consult.tox) | 目標血清 pH 7.45–7.55(tca/「三、QRS 變寬」) | 目標下限不同 |
| CONFLICT | Flumazenil「屬相對禁忌」(crit[0].fix) | Flumazenil 與 Physostigmine「應絕對避免」(tca/「重點摘要」「禁忌藥物」) | 禁忌強度用語不同(遊戲仍列為重大錯誤) |
| GAME-MISSING | 低血壓只以碳酸氫鈉計分;輸液只在 course 有反應,升壓劑未提 | 低血壓先輸液,無效用直接作用型升壓劑(Norepinephrine)(tca/「頑固性低血壓或心律不整」) | 網站的低血壓處置遊戲不計分 |
| GAME-MISSING | 無 | 碳酸氫鈉無效可用高張食鹽水;心室性心律不整用 Lidocaine(已移除 Amiodarone);IVLE(Class 2b);ECMO(Class 2a)(tca/「三、特定的毒性處置」) | 救援階梯遊戲未提 |
| GAME-MISSING | 本例服藥不到 2 小時,活性碳不計分也未提 | 2 小時內可考慮活性碳(需保護呼吸道);洗胃限 1 小時內大量(tca/「除污」) | 病例時間點落在網站的活性碳時窗內 |
| GAME-EXTRA | 1 mEq/kg 推注,之後 150 mEq 加入 1 L D5W 以 150–250 mL/h(ORD.bicarb.dose) | 專頁只寫「靜脈推注碳酸氫鈉」,無劑量 | 劑量數字網站沒有 |
| GAME-EXTRA | QRS > 160 ms 致命性心律不整風險升高(tx[0].why) | 網站只有 > 100 ms | 門檻網站沒有 |
| GAME-EXTRA | 碳酸氫鈉適應症含血行動力學不穩、酸血症、抽搐(tx[1].why) | 網站列 QRS 變寬與心室性心律不整;抽搐用 BZD、低血壓用輸液/升壓劑 | 適應症範圍較網站寬 |
| GAME-EXTRA | 心電圖到院 10 分鐘內(tx[2],不計分) | 無分鐘門檻 | 遊戲設定 |

CONSISTENT(7,重點):QRS > 100 ms、aVR R 波 > 3 mm 為關鍵指標;碳酸氫鈉為首選;抽搐用 benzodiazepine、不用 flumazenil/physostigmine、有症狀收 ICU。

遊戲數值在網站找不到:1 mEq/kg;150 mEq/1 L D5W、150–250 mL/h;QRS 160 ms;pH 下限 7.5;10 分鐘;esc 的 SBP < 90。

### 4. tox_co(一氧化碳,懷孕)

網站內容:首頁「一氧化碳 (CO)」卡片(teach/ 原文轉載),有轉介門檻但無專頁。

| 類別 | 遊戲寫法(欄位) | 網站寫法(頁/標題) | 為什麼重要 |
|---|---|---|---|
| CONFLICT | 100% 氧氣給到症狀消失,通常約 4–5 小時(tx[0].why、crit[0].fix) | 持續至症狀緩解「且 COHb 降至正常」(首頁「核心治療: 立即 100% 常壓氧」) | 停氧終點不同(網站多一個 COHb 條件,無時數) |
| CONFLICT | COHb 超過 25–30% 考慮高壓氧(tx[4].evn) | COHb ≥ 25%(首頁「高壓氧 (HBO₂) 轉介考量」) | 門檻數字不同 |
| CONFLICT | 動向可接受留觀(dispo ok 含 'obs') | 有昏迷、神經學異常或心肌缺血者「需住院」並評估高壓氧(首頁「處置與動向」) | 本例曾昏倒+troponin 上升,網站寫住院 |
| GAME-MISSING | 無 | 所有病人出院前安排神經認知追蹤;延遲性神經學後遺症(DNS)可在數天至數週出現(首頁「處置與動向」「臨床陷阱」) | 網站列為陷阱,遊戲沒提 DNS |
| GAME-MISSING | 高壓氧條件未含酸中毒與時限 | 轉介門檻另含「嚴重代謝性酸中毒」;時機越早越好、一般以 24 小時內為限(同上卡片) | 適應症與時窗缺漏 |
| GAME-EXTRA | 育齡女性一律驗孕(計分,tx[3]);「懷孕時高壓氧是首選」 | 只寫孕婦不論症狀與 COHb 皆轉介(ECHM);沒有寫要驗孕 | 計分項網站沒有 |
| GAME-EXTRA | 同住家人一併評估、熱水器處理前不可返家(esc[1]、consult.tox、SBAR) | 網站只在 toxidrome/ 提「常為群聚發生」,無來源處理與家人評估 | 遊戲獨有 |
| GAME-EXTRA | 氧氣到院 10 分鐘內(不計分);COHb 靜脈或動脈血皆可(tx[1].why) | 無分鐘門檻;未寫檢體種類 | 遊戲設定/細節 |

CONSISTENT(6,重點):先給非再吸入面罩 100% 氧氣且優先於高壓氧;co-oximetry 測 COHb、SpO₂ 正常不能排除;ECG+troponin;意識喪失/神經學異常/心肌受累/懷孕為高壓氧考量。

遊戲數值在網站找不到:4–5 小時;25–30%(網站 25%);10 分鐘。

### 5. tox_bb(propranolol)

| 類別 | 遊戲寫法(欄位) | 網站寫法(頁/標題) | 為什麼重要 |
|---|---|---|---|
| CONFLICT | 「Glucagon 是常用的首選治療;對輸液、atropine、glucagon 反應不佳者用高劑量胰島素」(tx[3].why、consult.tox) | 低血壓以升壓劑與 HIE 為主(皆 Class 1);BB 先升壓劑,反應不佳加 HIE;Glucagon 為 Class 2a「並非首選」(ccb-betablocker/「重點摘要」「一、核心警示」「升糖素」) | 第一線藥物與順序相反 |
| CONFLICT | HIE:「血糖低於 200 mg/dL 併給葡萄糖」(ORD.hie.dose) | 初始血糖 < 250 mg/dL 同時給 50% 葡萄糖 25–50 mL(ccb-betablocker/「二、高劑量胰島素療法」) | 門檻 200 vs 250 |
| GAME-MISSING | 計分只認 glucagon 或 HIE(tx[3].w);升壓劑不得分 | 升壓劑 Class 1,BB 應先用(同上;「其他支持療法」) | 依網站先上 norepinephrine 的玩家這一項拿不到分 |
| GAME-MISSING | 頑固時「再談暫時性節律器」(consult.cv),未提 ECMO | 藥物無效的頑固性休克考慮 ECMO(Class 2a)(ccb-betablocker/「四、進階與救援療法」) | 救援選項不同 |
| GAME-MISSING | 未提 propranolol 的中樞毒性;esc 只寫「抽搐 → 處置」 | 高脂溶性 BB(Propranolol)易引發癲癇;第一線 BZD(Lorazepam 1–2 mg IV)(「重點摘要」「其他支持療法」) | 網站列為重點,遊戲無藥物與劑量 |
| GAME-MISSING | 服藥約 2 小時,活性碳未提 | 活性碳「應考慮用於所有顯著的近期攝入」(「除污」) | 除污未計分也未提 |
| GAME-MISSING | glucagon 無劑量;HIE 無葡萄糖輸注速率與血鉀目標 | Glucagon 2–10 mg IV 後 1–15 mg/hr;葡萄糖 0.5 g/kg/hr、血糖 100–200;K < 2.5 才補、目標 2.5–2.8(「二」「升糖素」) | 劑量與監測目標缺 |
| GAME-EXTRA | 暫時性節律器(consult.cv) | 網站未提 pacing | 遊戲獨有 |
| GAME-EXTRA | QRS 118 ms、esc「QRS 變寬 → 處置」 | BB 頁未提 QRS 變寬或鈉通道阻斷 | 遊戲獨有的觀察點 |
| GAME-EXTRA | 矯正低血糖(計分,tx[1]) | 網站只把低血糖列為表現(首頁 B-Blocker 卡片),未寫處置 | 計分項網站沒明寫 |

CONSISTENT(6,重點):HIE 1 U/kg 推注、1–10 U/kg/h;atropine 效果差;輸液為第一步、有症狀收 ICU。

遊戲數值在網站找不到:血糖 < 200(網站 250);esc 的心搏 < 40、SBP < 90、血糖 < 70。

### 6. tox_ccb(verapamil 緩釋)

| 類別 | 遊戲寫法(欄位) | 網站寫法(頁/標題) | 為什麼重要 |
|---|---|---|---|
| CONFLICT | 「先給靜脈鈣,血壓還是低就上 HIE 和升壓藥」(consult.tox);標題「仍低血壓:高劑量胰島素或升壓藥」(tx[3].l,二擇一即得分) | 升壓劑與 HIE 皆 Class 1,HIE「不需等升壓劑無效才開始」;鈣劑為 Class 2a 合理選項(ccb-betablocker/「一、核心警示」「AHA 2025 建議等級一覽」) | 順序與主從不同;網站兩者都是主要治療 |
| CONFLICT | 醫囑說明「10% calcium gluconate 10 mL IV,5–10 分鐘後可重複」(catalog.js ORD.ca_gluc.dose,R10 高血鉀劑量);同病例 tx[2].why 卻寫 30–60 mL | 10% Calcium Chloride 10–20 mL(首選)或 Calcium Gluconate 30–60 mL over 10 min;每 15–20 分鐘重複或輸注(「鈣劑」) | 開醫囑時看到的劑量是網站的 1/3–1/6;遊戲內部也不一致;首選鹽類相反 |
| CONFLICT | HIE:血糖 < 200 mg/dL 併給葡萄糖(ORD.hie.dose) | < 250 mg/dL(「二、高劑量胰島素療法」) | 門檻不同 |
| GAME-MISSING | 無 | 活性碳用於顯著近期攝入;2026 CTRC 將 verapamil 列入「追加一劑」;洗胃/全腸道灌洗不可用於血行動力學不穩者(「除污」) | 緩釋劑型的除污遊戲完全沒提 |
| GAME-MISSING | 無 | ECMO(2a);IVLE、Methylene blue、Glucagon 用於 CCB(皆 2b)(「四、進階與救援療法」) | 救援階梯缺 |
| GAME-MISSING | 無血鉀目標、葡萄糖輸注速率 | 同 tox_bb | 監測目標缺 |
| GAME-EXTRA | 靜脈鈣為必要計分項(tx[2]) | 鈣劑 Class 2a「合理選項」,效果可能短暫 | 遊戲把 2a 當必做 |
| GAME-EXTRA | 緩釋劑型「至少觀察 24 小時」「無症狀也要觀察到 24 小時」(consult.tox、crit[0].fix) | 至少 6–8 小時,緩釋需更久(Amlodipine 6–12 小時);toxidrome/ 寫可延遲 12–24 小時惡化;無「24 小時觀察」字樣(「五、處置與動向」) | 具體時數網站沒有 |

CONSISTENT(8,重點):鈣劑體積 30–60 mL gluconate/10–20 mL chloride、效果短暫;HIE 及早開始;升壓劑 norepinephrine/epinephrine;高血糖提示 CCB;收 ICU。

遊戲數值在網站找不到:calcium gluconate 10 mL、5–10 分鐘重複;觀察 24 小時;血糖 < 200;esc 的 SBP < 90、心搏 < 40、SpO₂ < 92%。

### 7. tox_meoh(甲醇)

| 類別 | 遊戲寫法(欄位) | 網站寫法(頁/標題) | 為什麼重要 |
|---|---|---|---|
| CONFLICT | 「滲透壓差超過 25 可作為治療依據」(tx[1].why) | 有中毒史且 OG > 10;或高度懷疑且 pH < 7.3/HCO₃ < 20/OG > 10 三項中兩項;或甲醇 > 20 mg/dL(methanol/「一、核心評估與治療時機」)。註:antidote/ 程式以 osmGap > 25 作透析分級 | 啟動治療的門檻 25 vs 10 |
| CONFLICT | 葉酸「可以加」(consult.tox),不計分、無劑量(ORD.folate) | 所有需 ADH 抑制劑者「皆應給予」IV Folic acid 或 Leucovorin 1–2 mg/kg Q4–6H(methanol/「三、葉酸」);antidote/ 為 50 mg q4h | 選用 vs 一律給 |
| GAME-MISSING | 「之後每 12 小時 10 mg/kg」(ORD.fomepizole.dose) | 10 mg/kg Q12H×4 劑後改 15 mg/kg Q12H(methanol/「二、ADH 抑制劑」) | 第 5 劑起加量未寫 |
| GAME-MISSING | 透析:「嚴重酸中毒、昏迷、抽搐或新視力缺損要考慮」(tx[3].why),無數字 | EXTRIP「建議」:pH ≤ 7.15 或酸中毒持續、AG > 24、甲醇 > 70(fomepizole)/> 60(ethanol)/> 50(未用)、腎功能受損、昏迷/癲癇/新視力障礙(methanol/「四、血液透析」) | 數字門檻缺;用語「考慮」較弱(本例 pH 7.08、AG 34 兩項都符合) |
| GAME-MISSING | pH 7.08 未提碳酸氫鈉 | 靜脈碳酸氫鈉維持 pH > 7.3(methanol/「其他支持療法」) | 酸中毒矯正未計分也未提 |
| GAME-EXTRA | 找出一起喝的人(esc[1]、consult.tox、SBAR) | 網站無此內容 | 遊戲獨有 |
| GAME-EXTRA | 「前 12–24 小時可以幾乎沒事」(hx.drink.imp) | 只寫早期似酒醉、合併乙醇會延後酸中毒;無時數 | 數字網站沒有 |

CONSISTENT(8,重點):Fomepizole 首選、無則乙醇;15 mg/kg 負荷、透析期間 q4h(antidote/ 頁);不等甲醇濃度;正常滲透壓差不能排除;計算須看乙醇;收 ICU。

遊戲數值在網站找不到:OG > 25 作為治療依據;潛伏 12–24 小時。

### 8. tox_sal(aspirin)

| 類別 | 遊戲寫法(欄位) | 網站寫法(頁/標題) | 為什麼重要 |
|---|---|---|---|
| CONFLICT | 透析適應症:> 100 mg/dL、嚴重酸中毒、「需要呼吸器」或器官受損(tx[3].why) | EXTRIP:意識改變、需氧氣的 ARDS、標準治療失敗(不論濃度);> 100(建議)、> 90(建議考慮);腎功能差 > 90/> 80;pH ≤ 7.20 建議考慮(salicylates/「三、血液透析」) | 適應症清單不同;本例躁動、注意力差,依網站不論濃度即符合 |
| GAME-MISSING | 「含葡萄糖輸液加碳酸氫鈉;鹼化血液」(tx[2]),無配方與終點 | 尿液鹼化:1 L D5W+3 支 NaHCO₃+30–40 mEq KCl;尿量 2–3 mL/kg/hr、尿 pH 7.5–8.0;> 30 mg/dL 且上升即開始(「二、尿液鹼化」) | 滴定目標缺;遊戲講血液、網站專頁講尿液 |
| GAME-MISSING | 插管只在 course 惡化,consult 提「同時推碳酸氫鈉並緊急透析」,無劑量、不列重大錯誤 | 插管前 2 mEq/kg Bicarbonate;呼吸器每分鐘通氣量比照插管前;頻繁血氣(「五、插管注意事項」,列為致命陷阱) | 劑量與呼吸器設定缺 |
| GAME-MISSING | 無 | 意識改變者不論血糖值都積極給葡萄糖;意識改變要懷疑腦水腫並做頭部 CT(「四、葡萄糖補充」「重度毒性」) | 網站重點;遊戲血糖 84 無對應規則 |
| GAME-MISSING | 無 | 活性碳超過 2 小時仍可考慮;2026 CTRC 可追加一劑(「除污」) | 除污未提 |
| GAME-EXTRA | 計分標題「鹼化血液」可增加排除(tx[2].l/why) | 專頁目標為尿液 pH;toxidrome/ 才寫「血液與尿液鹼化」 | 主張的作用點不同 |

CONSISTENT(7,重點):濃度與血氣連續追蹤到下降;> 100 mg/dL 透析;低血鉀要補;插管會失去呼吸代償。

遊戲數值在網站找不到:無決策門檻類數字缺漏(> 100 mg/dL 網站有);網站的 90/80 mg/dL、pH 7.20、2 mEq/kg 遊戲沒有。

### 9. tox_snake_h(赤尾鮐)

網站只有首頁「台灣常見毒蛇咬傷」卡片:蛇種、表現、血清種類、動向兩句、陷阱兩句。網站無詳細內容。

| 類別 | 遊戲寫法(欄位) | 網站寫法 | 為什麼重要 |
|---|---|---|---|
| CONFLICT | 動向可接受留觀(dispo ok 含 'obs');「血清開始後至少觀察 1 小時」(crit[1].fix) | 「所有有症狀咬傷皆需住院」(首頁「處置與動向」) | 留觀是否足夠兩邊不同 |
| GAME-EXTRA | 血清 1–2 瓶(實際中位數 5 瓶)(ORD.av_hem.dose、tx[2].why) | 網站無詳細內容(只有血清名稱) | 劑量無從比對 |
| GAME-EXTRA | 固定患肢、標記腫脹、每小時追蹤(tx[0]、re[0]) | 網站無詳細內容 | 同上 |
| GAME-EXTRA | 血小板、PT/INR、aPTT、fibrinogen(tx[1]) | 網站無詳細內容 | 同上 |
| GAME-EXTRA | 不切開、不吸吮、不綁緊、不冰敷;橡皮筋待血清開始後鬆開(crit[0]、consult.tox) | 網站無詳細內容 | 重大錯誤項網站未載 |
| GAME-EXTRA | 中毒表現可能 24–48 小時再出現(crit[1].fix) | 網站無詳細內容 | 同上 |

CONSISTENT(2):赤尾鮐屬出血性、用抗出血性蛇毒血清;表現為局部腫脹。

遊戲數值在網站找不到:1–2 瓶、中位數 5 瓶;觀察 1 小時;24–48 小時;每小時追蹤。

### 10. tox_snake_n(雨傘節)

網站無詳細內容(同上卡片)。

| 類別 | 遊戲寫法(欄位) | 網站寫法 | 為什麼重要 |
|---|---|---|---|
| GAME-EXTRA | 血清 2–4 瓶;作者建議起始 4 瓶、惡化再 4 瓶(ORD.av_neuro.dose、tx[0].why) | 網站無詳細內容 | 劑量無從比對 |
| GAME-EXTRA | 插管為計分項;約四分之一於咬後 1.5–6.5 小時呼吸衰竭(tx[1]) | 只寫「可能快速進展至呼吸衰竭」「ICU 密切監測呼吸」 | 插管時機與數字網站沒有 |
| GAME-EXTRA | 以血液氣體評估通氣(tx[2]) | 網站無詳細內容 | 同上 |
| GAME-EXTRA | 神經症狀咬後 0.5–6 小時出現;至少觀察 8 小時(crit[1].fix) | 網站無詳細內容 | 觀察時數網站沒有 |
| GAME-EXTRA | 不切開、不吸吮、不綁止血帶(crit[0]) | 網站無詳細內容 | 同上 |

CONSISTENT(4):雨傘節用抗神經性蛇毒血清;局部症狀輕微仍可快速呼吸衰竭;眼瞼下垂、呼吸麻痺;收 ICU。

遊戲數值在網站找不到:2–4 瓶、4+4 瓶;1.5–6.5 小時;0.5–6 小時;8 小時;esc 的 SpO₂ < 94%。

---

## 三、CONFLICT 總清單(18 項)

1. tox_op:Atropine 起始 2–5 mg、每 3–5 分鐘 vs 專頁 1–2 mg、每 5 分鐘。
2. tox_op:PAM「至少 30 mg/kg、至少 8 mg/kg/h」vs「30 mg/kg(max 2 g)、8–10 mg/kg/hr」。
3. tox_op:會診毒物科可代替給 PAM vs 中重度應盡快給。
4. tox_op:ICU 至少 48 小時 vs 停解毒劑後監測 24–48 小時。
5. tox_tca:pH 目標 7.5–7.55 vs 7.45–7.55。
6. tox_tca:Flumazenil 相對禁忌 vs 絕對避免。
7. tox_co:氧氣給到症狀消失(約 4–5 小時)vs 症狀緩解且 COHb 正常。
8. tox_co:高壓氧 COHb > 25–30% vs ≥ 25%。
9. tox_co:可留觀 vs 昏迷/心肌缺血者需住院。
10. tox_bb:Glucagon 首選、HIE 排在其後 vs 升壓劑+HIE 為主(Class 1)、Glucagon 2a 非首選。
11. tox_bb:HIE 併給葡萄糖門檻 200 vs 250 mg/dL。
12. tox_ccb:先鈣、仍低血壓才 HIE 或升壓劑 vs HIE 與升壓劑皆 Class 1 且 HIE 不需等。
13. tox_ccb:醫囑劑量 calcium gluconate 10 mL vs 30–60 mL(首選 CaCl 10–20 mL)。
14. tox_ccb:HIE 葡萄糖門檻 200 vs 250 mg/dL。
15. tox_meoh:滲透壓差 > 25 作治療依據 vs OG > 10。
16. tox_meoh:葉酸可加(不計分)vs 一律應給(1–2 mg/kg Q4–6H)。
17. tox_sal:透析適應症清單不同(需要呼吸器/器官受損 vs 意識改變、ARDS、治療失敗、> 90、pH ≤ 7.20)。
18. tox_snake_h:可留觀、血清後觀察至少 1 小時 vs 有症狀一律住院。
