/* On Call: ED — 介面層。語言切換只重新繪製,不改動任何遊戲狀態。 */
(function () {
  const OC = window.OC, E = OC.Engine;
  const KEY = 'oncall_ed_save_v1';
  let S = null; let tPrev = Infinity, lastDt = 0, lastSel = '', barPrev = null; let lastView = null; let snaps = []; let toastSeen = 0; let sceneSig = ''; let intro = null; let paper = null; let quiz = null; let hunt = null;
  const $ = (q) => document.querySelector(q);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ── 介面字串 ── */
  const U = {
    title: ['急診室小醫師', 'On Call: ED'], home: ['職涯', 'Career'], sound: ['聲音', 'Sound'], music: ['音樂', 'Music'], on: ['開', 'On'], off: ['關', 'Off'],
    sceneSign: ['EMERGENCY', '急診'], waitingArea: ['候診區', 'Waiting area'], station: ['護理站', 'Nursing station'], phone: ['會診電話', 'Consult phone'],
    intro: ['每值完一班,更會回答三個問題:病人現在最危險的是什麼?哪項資訊會改變我的判斷?做完處置後,怎麼知道它有效?', 'After every shift, get better at three questions: What is most dangerous for this patient right now? Which piece of information would change my mind? After I act, how will I know it worked?'],
    fictional: ['虛構教學醫院與虛構病例。本遊戲不是臨床指引,規則尚待急診醫師覆核。', 'Fictional teaching hospital and fictional cases. This game is not a clinical guideline; its rules await review by emergency physicians.'],
    start: ['開始', 'Start'], resume: ['繼續這一班', 'Resume shift'], replay: ['重玩練習', 'Replay for practice'], locked: ['尚未解鎖', 'Locked'], cleared: ['已完成', 'Cleared'],
    exam: ['升階考核', 'Promotion assessment'], practice: ['練習', 'Practice'], xp: ['經驗值', 'XP'], rank: ['職級', 'Rank'],
    examNote: ['考核使用未見病例;未通過時下一次會換成另一個病例。經驗值不影響升階。', 'Assessments use unseen cases; after a fail, the next attempt is a different case. XP does not affect promotion.'],
    teacher: ['教師模式:編輯通關規則', 'Teacher mode: edit pass rules'], reset: ['清除進度', 'Reset progress'], resetQ: ['確定清除所有進度?(這台裝置上的 Grok 金鑰也會一併清除)', 'Erase all progress? (The Grok key on this device is removed too.)'],
    bed: ['床', 'Bed'], yrs: ['歲', 'y/o'], M: ['男', 'M'], F: ['女', 'F'], walk: ['自行就醫', 'Walk-in'], '119': ['119 送醫', 'EMS (119)'], transfer: ['外院轉入', 'Transfer in'],
    cc: ['主訴', 'Chief complaint'], triageAt: ['檢傷時間', 'Triaged at'], triageWhy: ['分級理由', 'Triage rationale'], ttas: ['檢傷', 'TTAS'], reassessIn: ['候診再評估間隔', 'Reassessment interval while waiting'], min: ['分', 'min'],
    measured: ['量測', 'Measured'], srcL: ['來源', 'Source'], triage: ['檢傷', 'Triage'], emt: ['救護技術員', 'EMT'], recheck: ['床邊重測', 'Bedside recheck'], nurse: ['護理紀錄', 'Nursing record'], monitorLive: ['監測器(即時)', 'Monitor (live)'],
    lastKnown: ['最後一次量測值;病人現況可能已改變', 'Last measured values; the patient may have changed since'],
    ov: ['紀錄', 'Chart'], hx: ['問診', 'History'], pe: ['理學檢查', 'Exam'], dd: ['鑑別診斷', 'Differential'], or: ['檢查與治療', 'Tests & treatment'], co: ['會診', 'Consult'], dp: ['動向與交班', 'Disposition & handover'], present: ['向上級報告', 'Present'],
    revitals: ['重測生命徵象', 'Recheck vitals'], wait5: ['等 5 分', 'Wait 5 min'], wait15: ['等 15 分', 'Wait 15 min'], trend: ['生命徵象趨勢', 'Vital-sign trend'], data: ['已取得的資料', 'Data obtained'], timeline: ['時間軸', 'Timeline'],
    impact: ['可能改變的決策', 'May change'], impactNone: ['背景資料,目前不改變處置', 'Background; does not change management for now'], key: ['關鍵', 'Key'],
    notEval: ['未評估', 'Not assessed'], examine: ['檢查', 'Examine'], reexam: ['重做', 'Repeat'], prev: ['先前', 'Earlier'],
    unavailable: ['目前無法取得(尚未到院或尚未就緒)', 'Not available yet (not arrived or not ready)'], asked: ['已問', 'Asked'],
    working: ['工作診斷', 'Working diagnosis'], danger: ['不能漏掉的危險鑑別', 'Must-not-miss differentials'], support: ['支持的線索', 'Supporting clues'], against: ['反對的線索', 'Clues against'],
    nextInfo: ['下一項最能改變決策的資訊', 'Next information most likely to change the decision'], reason: ['這次修改的理由', 'Reason for this revision'], saveDdx: ['記錄鑑別', 'Record differential'], ddxHist: ['修改紀錄', 'Revision history'],
    choose: ['請選擇', 'Choose'], serialExam: ['重複理學檢查/觀察病程', 'Serial exams / observation'], nextGood: ['這項資訊確實最可能改變決策。', 'That is indeed the information most likely to change the decision.'], nextMeh: ['想一想:哪一項結果會讓你改變處置?', 'Think again: which result would actually change what you do?'],
    orders: ['醫囑狀態', 'Order status'], addOrder: ['開立醫囑', 'Place orders'], s0: ['已開立', 'Ordered'], s1: ['已接單', 'Accepted'], s2: ['執行中/已採檢', 'In progress / collected'], s3: ['已回報', 'Resulted'], given: ['已給予', 'Given'],
    ack: ['簽收判讀', 'Acknowledge'], owner: ['負責人', 'Owner'], doseNote: ['劑量備註(待審)', 'Dose note (pending review)'], noOrders: ['尚無醫囑', 'No orders yet'], eta: ['預計', 'ETA'],
    svc: ['科別', 'Service'], urg: ['急迫性', 'Urgency'], question: ['你的問題', 'Your question'], qVague: ['「有個病人想請你們看一下。」', '"I\'ve got a patient I\'d like you to see."'], qSbar: ['用 SBAR 說明病況並提出具體問題', 'Give an SBAR summary and ask a specific question'],
    call: ['撥打會診', 'Call'], waitingReply: ['等待回覆', 'Awaiting reply'], reply: ['回覆', 'Reply'], noConsult: ['尚無會診', 'No consults yet'], followUp: ['回覆後仍須追蹤與再評估', 'A reply still needs follow-up and reassessment'],
    final: ['結案/決定動向', 'Close case / disposition'], shiftHo: ['跨班交班', 'Shift handover'], respQ: ['你對治療反應的判讀', 'Your reading of the treatment response'], dispoQ: ['動向', 'Disposition'],
    dispoNote: ['「決定」不等於「轉出」:', 'Deciding is not leaving:'], waitBed: ['預計等待', 'expected wait'], pendingItems: ['未完成事項:負責人與追蹤時間', 'Outstanding items: owner and follow-up time'], noPending: ['目前沒有未完成事項', 'Nothing outstanding'],
    escQ: ['升級條件/返家注意事項(可複選)', 'Escalation criteria / return precautions (select all that apply)'], submit: ['提交', 'Submit'], doHandover: ['完成交班', 'Complete handover'],
    saveFix: ['上次沒打完的那一班資料讀不出來,已回到首頁;階級與通關紀錄都還在。', 'The unfinished shift could not be read, so you are back at the home screen. Your rank and cleared stages are kept.'],
    spT: ['判讀快手', 'Speed Read'], spD: ['十張圖,影像 {s} 秒、心電圖 {e} 秒。連續答對有加成,答錯的下一輪會先出。', 'Ten images: {s} seconds each, {e} for ECGs. Streaks score extra; misses come back first next round.'],
    spGo: ['限時挑戰', 'Timed'], spSlow: ['不限時', 'Untimed'], spAlbum: ['圖鑑', 'Album'], spBest: ['最佳', 'Best'], spN: ['第 {i}/{n} 張', '{i} of {n}'], spLoad: ['影像載入中…', 'Loading image…'],
    spCombo: ['連對', 'Streak'], spRight: ['答對', 'Correct'], spWrong: ['答錯', 'Not this one'], spTime: ['時間到', 'Time is up'], spNext: ['下一張', 'Next'], spEnd: ['看成績', 'See result'], spAgain: ['再來一輪', 'Play again'],
    spFull: ['十張全對!', 'All correct!'], spGood: ['好眼力', 'Sharp eye'], spMid: ['越來越準', 'Getting there'], spLow: ['再看一輪會更熟', 'Another round will help'], spFresh: ['新收集 {n} 張,+{x} 經驗值', '{n} new in your album, +{x} XP'],
    spShare: ['複製成績', 'Copy result'], spHome: ['回首頁', 'Home'], spNo: ['影像載入不了,請連上網路再試。', 'The images could not load. Check your connection and try again.'], spNote: ['不計入門檻、升階或前後測。', 'Does not count toward gates, promotion or the tests.'],
    spSim: ['程式繪製或 AI 產生的模擬影像,非真實病人影像。', 'Computer-drawn or AI-generated simulated images, not real patients.'],
    spDay: ['今日同題', 'Today\'s ten'], spDayD: ['今日同題:每個人今天抽到一樣的十張,一天一次(中途離開也算),可以跟同學比分數。', 'Today\'s ten: everyone gets the same ten images today. One try a day (leaving midway counts), so compare with your classmates.'], spDayDone: ['今日同題 {s} 分', 'Today\'s ten: {s} pts'],
    huT: ['線索推理', 'Clue Hunt'], huD: ['接過的病人再考你一次:線索一條一條翻開,越早判斷分數越高。', 'Patients you have met, seen again: clues turn over one by one, and the earlier you call it the more you score.'], huRule: ['多看一條 −{c},猜錯 −{w},猜錯三次就公布答案。拿不準就先多看一條。', 'Each extra clue −{c}, each wrong guess −{w}; three wrong and the answer is shown. If unsure, look at one more clue first.'],
    huLock: ['再接 {n} 位不同的病人就開放(目前 {g}/{m})。', 'Opens after {n} more different patients ({g}/{m} so far).'], huGo: ['開始推理', 'Start'], huN: ['第 {i}/{n} 位', 'Patient {i} of {n}'], huMore: ['再看一條線索', 'One more clue'], huNone: ['線索都翻完了', 'No more clues'],
    huQ: ['你的診斷是?', 'What is your diagnosis?'], huOk: ['判斷正確', 'Correct'], huNo: ['不是這個,再想想', 'Not this one, think again'], huFail: ['答案公布', 'Answer'], huNow: ['這一位', 'This patient'], huNext: ['下一位', 'Next patient'], huWhy: ['線索說了什麼', 'What the clues say'],
    huSum: ['第一次就猜對', 'Right on the first guess'], huClue: ['{n} 條線索', '{n} clues'], huFresh: ['新破解 {n} 位,+{x} 經驗值', '{n} newly solved, +{x} XP'], huG_hx: ['問診', 'History'], huG_pe: ['理學檢查', 'Exam'], huG_or: ['檢查', 'Test'], huRe: ['追蹤', 'repeat'],
    lvL: ['等級', 'Level'], lvNext: ['再 {x} 經驗值升級,解鎖 {i}', '{x} XP to the next level, unlocks {i}'], lvTop: ['已是最高等級', 'Top level reached'], lvUp: ['升到 {l} 級!', 'Level {l}!'], lvGot: ['解鎖', 'Unlocked'], lookT: ['裝扮', 'Look'], lookD: ['值班時會出現在你的角色旁邊;前後測不顯示。', 'Shown beside your character on shift; hidden during the tests.'], lookNone: ['不用', 'None'], lookLv: ['{l} 級解鎖', 'Unlocks at level {l}'],
    lookMk: ['頭上標記', 'Marker'], lookBd: ['夥伴', 'Companion'], quT: ['今日任務', 'Today\'s tasks'], quD: ['每項 +{x} 經驗值,三項全完成再 +{a}', '+{x} XP each, +{a} more for all three'], quDone: ['任務完成', 'Task done'], quAll: ['今日任務全部完成!', 'All of today\'s tasks done!'],
    needDx: ['請先選擇工作診斷', 'Choose a working diagnosis first'], needDispo: ['請選擇動向', 'Choose a disposition'], needNext: ['請選擇下一步', 'Choose a next step'],
    fuWhen: ['追蹤時間', 'Follow-up time'], whenRes: ['結果回報時', 'When the result is back'], when15: ['15 分後', 'In 15 min'], when30: ['30 分後', 'In 30 min'], when60: ['60 分後', 'In 60 min'],
    keysQ: ['勾選你認為的關鍵發現(至少 3 項)', 'Select the findings you consider key (at least 3)'], nextQ: ['你建議的下一步', 'Your proposed next step'], noData: ['尚未取得任何資料', 'No data gathered yet'],
    submitted: ['已提交,結果會在下班回顧時說明。', 'Submitted. Results are explained in the end-of-shift review.'], handedMsg: ['已交班給夜班。', 'Handed over to the night shift.'], takeback: ['收回交班,繼續處理這一床', 'Take this bed back and keep working'], takebackNote: ['離交班還有時間。病人還沒處理完的話,可以先收回、做完再交。', 'There is still time before handover. If the patient isn\'t finished, take the bed back and hand over once you\'re done.'], earlyHo: ['離交班還有 {m} 分鐘。還能處理的先處理;現在交出去,之後仍可收回。', '{m} min until handover. Do what you still can first; if you hand over now, you can still take the bed back.'], unseenWarn: ['有 {n} 筆結果已回來還沒簽收。先簽收判讀,再提交。', '{n} result(s) are back but unsigned. Read and sign them before you submit.'], pendOnly: ['這裡只列提交後仍在進行的醫囑與還沒回覆的會診。', 'Only orders still in progress and consults not yet answered are listed here.'], pendDef: ['{n} 項,已預設交給「{o}」、結果回來時追蹤。不用改也可以;要改再點開。', '{n} item(s), handed to "{o}" by default, to be followed up when results return. No need to change anything; open to edit.'],
    decided: ['決定', 'Decided'], leaves: ['實際轉出', 'Actual departure'], boarding: ['等床中', 'Boarding'], left: ['已離開急診', 'Left the ED'],
    tasks: ['待辦與追蹤', 'Tasks and follow-up'], item: ['項目', 'Item'], state: ['狀態', 'Status'], due: ['預計時間', 'Expected'], go: ['前往', 'Go'], noTasks: ['沒有待辦事項', 'No outstanding tasks'],
    waitingPts: ['候診病人', 'Waiting patients'], take: ['接診', 'See patient'], inbox: ['通知紀錄', 'Notifications'], endShift: ['下班並進入回顧', 'End shift and review'], openBeds: ['仍有未提交的床位', 'Beds not yet submitted'],
    overBanner: ['交班時間到,不是遊戲結束。不能再開新醫囑或會診(已回報的結果仍可簽收);請到每一床的「動向」完成交班或提交,這一班會照你已經做到的部分評分。', 'Shift change, not game over. No new orders or consults (returned results can still be acknowledged). Go to each bed\'s Disposition tab to hand over or submit; the shift is graded on what you have done so far.'],
    hoRecv: ['收到的交班單', 'Handover received'], hoBy: ['交班者', 'Handed over by'], unowned: ['無人負責', 'No owner'], result: ['結果待簽收', 'Result to acknowledge'], recheckDue: ['治療後再評估', 'Reassess after treatment'],
    allConsults: ['所有會診', 'All consults'], report: ['學員報告', 'Trainee report'], emtHo: ['119 交班', 'EMS handover'], incoming: ['尚未到院', 'Not yet arrived'], emptyBed: ['空床', 'Empty bed'],
    pass: ['通過', 'Pass'], retake: ['須補考', 'Retake required'], gate1: ['① 診斷合理', '① Diagnosis reasonable'], gate2: ['② 治療正確且及時', '② Treatment correct and timely'], gate3: ['③ 再評估與安全動向', '③ Reassessment and safe disposition'], gate4: ['④ 無重大安全錯誤', '④ No critical safety error'],
    gate2c: ['② 初步計畫正確', '② Initial plan correct'], gate3c: ['③ 辨識關鍵異常', '③ Key abnormalities identified'],
    pendingRule: ['待審・不計入', 'Pending review · not counted'], noCrit: ['未發生病例定義的重大錯誤', 'No case-defined critical error occurred'], clues: ['當時已出現的線索', 'Clues available at the time'], got: ['你已取得', 'You had this at'], notGot: ['可取得但未取得,自', 'Available but not obtained, from'],
    earliest: ['最早可修正的時間點', 'Earliest point of correction'], basisT: ['病例情境改編自(內容已為教學重寫)', 'Scenario adapted from (rewritten for teaching)'], paperCore: ['這一關的核心診斷', 'Core diagnosis of this case'], paperT: ['紙上演練・考生指引', 'Paper round · Candidate instructions'], paperTask: ['還沒進診間。先依下面的資料,在紙上寫好你的打算,再去看病人。這一步不計分,回顧時會和你實際做的對照。', 'You have not gone in yet. From the information below, write down your plan on paper first, then see the patient. This step is not scored; the review compares it with what you actually did.'],
    paperStem: ['你知道的事', 'What you know'], paperVit: ['到院生命徵象', 'Vital signs on arrival'], paperQ1: ['1. 你最擔心的診斷是什麼?', '1. Which diagnosis worries you most?'], paperQ2: ['2. 進去之後一定會開的檢查或處置(建議不超過 5 項)', '2. Tests or treatments you will certainly order once inside (five at most is sensible)'],
    paperQ3: ['3. 你最想先問清楚的事(建議不超過 2 項)', '3. What you most want to ask first (two at most is sensible)'], paperGo: ['寫好了,進診間', 'Done, go in'], paperSkip: ['跳過紙上演練', 'Skip the paper round'], paperNeed: ['請先選一個最擔心的診斷', 'Choose the diagnosis that worries you most first'],
    paperRev: ['紙上演練對照', 'Paper round compared'], paperDx: ['紙上寫的診斷', 'Diagnosis on paper'], paperPlanned: ['紙上有寫', 'On paper'], paperNot: ['紙上沒寫', 'Not on paper'], paperDid: ['實際有做', 'Done'], paperDidnt: ['實際沒做', 'Not done'],
    paperCrit: ['紙上計畫裡有這一項(會是重大錯誤)', 'Your paper plan included this (it would be a critical error)'], paperKey: ['關鍵問診', 'Key questions'], paperAsked: ['實際有問', 'Asked'], paperUnasked: ['實際沒問', 'Not asked'], paperMany: ['紙上勾了 {n} 項處置;考試時先寫最要緊的幾項', 'You ticked {n} items on paper; in an exam write the few that matter most first'], yourActs: ['你實際採取的行動', 'What you actually did'], model: ['交班示範句', 'Model handover'], srcRef: ['依據', 'Source'], srcRef2: ['教科書', 'Textbook'],
    retryNode: ['從可修正的節點重試', 'Retry from the point where it could be fixed'], retryStage: ['重玩這一關', 'Replay this stage'], newCase: ['以新病例再考一次', 'Retake with a new case'], backHome: ['回到職涯', 'Back to career'], nextStage: ['前往下一階段', 'Go to next stage'],
    promoted: ['升階!你現在是', 'Promoted! You are now'], debrief: ['下班回顧', 'End-of-shift review'], phrases: ['英文複習:本班實際出現的問診與交班句子', 'English review: the history and handover lines that actually came up this shift'], speak: ['朗讀', 'Read aloud'], showZh: ['顯示/隱藏中文', 'Show/hide Chinese'],
    hoQuality: ['交班品質', 'Handover quality'], hoOk: ['該追的重點與升級條件都交代對了', 'The key follow-up and the escalation criteria were handed over correctly'], hoNoOwner: ['有未完成事項沒寫誰追(不計入門檻):結果回來時夜班不會被主動通知', 'Some outstanding items had no named owner (not counted in gates): the night shift will not be alerted when results return'], hoBad: ['該追的重點或升級條件交代有誤', 'The key follow-up or the escalation criteria were handed over incorrectly'],
    carryNote: ['這位病人的診療會在夜班繼續並於結案時評分。', 'This patient\'s care continues on the night shift and is graded at closure.'],
    saveRules: ['儲存此病例規則', 'Save rules for this case'], restoreRules: ['還原預設', 'Restore default'], saved: ['已儲存', 'Saved'], badJson: ['JSON 格式錯誤或缺少 dx/tx 欄位', 'Invalid JSON or missing dx/tx fields'], refs: ['參考來源與版本(皆待急診醫師覆核)', 'Sources and versions (all pending emergency-physician review)'],
    teacherNote: ['規則即資料:修改後立即用於評分。st:"pending" 的項目會顯示但不計入門檻。', 'Rules are data: edits apply to grading immediately. Items with st:"pending" are shown but not counted.'],
    over: ['本班時間已到:不能再開新醫囑或會診。請到「動向」完成交班或提交。', 'Shift time is up: no new orders or consults. Go to Disposition to hand over or submit.'], closedBed: ['這一床已提交或已交班', 'This bed has been submitted or handed over'], noDeleg: ['這一班沒有可以委派的人', 'No one to delegate to on this shift'], closedErr: ['這一床已提交', 'This bed has been submitted'], clerkNoOrder: ['Clerk 不能開立醫囑,請向上級提出計畫', 'Clerks cannot place orders; propose a plan to your senior'],
    beginShift: ['開始值班', 'Start shift'], dayShift: ['白班', 'Day shift'], nightShift: ['夜班', 'Night shift'], saysNow: ['病人說', 'Patient says'], tapHint: ['點場景中的床位、護理站或電話', 'Tap a bed, the nursing station or the phone in the scene'],
    revit: ['重測', 'Recheck'], triageInfo: ['檢傷與到院資訊', 'Triage and arrival details'], chart: ['紀錄', 'Chart'],
    ddFirst: ['先聚焦問診與理學檢查,再下鑑別;鑑別決定要開哪些檢查。', 'Take a focused history and exam first, then commit to a differential; the differential decides which tests to order.'],
    ddMore: ['補充:支持/反對的線索與修改理由(選填)', 'Optional: supporting / opposing clues and reason for revision'], toOrders: ['依鑑別安排檢查', 'Order tests for this differential'],
    readImg: ['判讀', 'Read it'], viewImg: ['影像', 'Image'], readQ: ['你的判讀是?', 'What is your read?'], readOk: ['判讀正確', 'Correct read'], readNo: ['判讀與正式報告不同', 'Your read differs from the formal report'],
    formal: ['正式報告', 'Formal report'], finding: ['檢查所見', 'Finding'], close: ['關閉', 'Close'], seeLesion: ['有可見的皮膚變化,請親自判讀', 'There is a visible skin change: read it yourself'],
    simNote: ['程式繪製的模擬示意圖,非真實病人影像;選定後才會顯示正式報告。', 'Computer-drawn schematic, not a real patient image. The formal report appears after you commit.'],
    aiNote: ['AI 產生的模擬影像,經急診醫師同意使用,非真實病人影像;選定後才會顯示正式報告。', 'AI-generated simulated image, approved by an emergency physician; not a real patient. The formal report appears after you commit.'],
    readsT: ['心電圖與影像判讀', 'ECG and image reads'], notGate: ['不計入門檻', 'Not counted in gates'], correct: ['正式報告', 'Formal report'], focus: ['聚焦程度', 'Focus'], atyp: ['不典型表現', 'Atypical presentation'],
    askMate: ['請姿姊量', 'Ask Hook for vitals'], mateBusy: ['姿姊量測中', 'Hook is on it'], busyErr: ['姿姊手上還有一件事,一次只能請她做一件', 'Hook is already on a task; one at a time'],
    cmdT: ['全場掌控', 'Running the floor'], cmdBeds: ['床過關', 'beds passed'], cmdAck: ['結果回報後平均', 'avg time to acknowledge a result:'], cmdAck2: ['分簽收', 'min'], cmdDeleg: ['委派', 'tasks delegated:'], times: ['次', ''],
    dxRight: ['診斷正確', 'Diagnosis correct'], offDuty: ['今天下班', 'Head home for today'], contNight: ['接夜班,看後來怎麼了', 'Stay on for the night shift and see what happened'],
    hoReply: ['接班回訊', 'Message from the next shift'], attn: ['主治醫師追問', 'The attending asks'], later: ['後來', 'Afterward'],
    askFam: ['請學長陪家屬問病史', 'Ask your senior to take the history from the family'], askPhone: ['請學長先接電話', 'Ask your senior to take the call'], seniorBusy: ['學長處理中', 'Your senior is on it'],
    firstShift: ['第一班・隨時可玩', 'First shift · play any time'], didIn: ['這 18 分鐘你做到的', 'What you got done in these 18 minutes'], seeLater: ['接夜班,看 3 床後來怎麼了', 'Stay on for the night shift and see what happened to bed 3'],
    nightDoc: ['夜班醫師', 'Night physician'], hoQok: ['說得出最需要追的事', 'Named the one thing that most needs follow-up'], hoQbad: ['沒有說出最需要追的事', 'Did not name the thing that most needs follow-up'],
    skipNext: ['⏩ 跳到下一件事', '⏩ Skip to next event'], how1: ['點一張床', 'Tap a bed'], how2: ['照 ① 到 ⑥ 一步一步做,不知道下一步就看姿姊的提示', 'Work through steps ① to ⑥; if you\'re stuck, read Hook\'s hint'], how3: ['提交後看回顧:每一項對錯都附理由與出處', 'Submit and read the review: every item comes with its reason and source'], howT: ['三步上手', 'How to play'], skipRes: ['⏩ 跳到結果', '⏩ Skip to result'], skipReply: ['⏩ 跳到回覆', '⏩ Skip to reply'],
    keys: ['鍵盤:A 下一個決定 · 1–4 床 · S 護理站 · P 電話 · Q W E R 分頁 · ← → 上一步/下一步 · N 跳到下一件事', 'Keys: A next decision · 1–4 beds · S station · P phone · Q W E R tabs · ← → previous/next step · N skip to next event'],
    stepPrev: ['上一步', 'Back'], stepOf: ['第 {i} / {n} 步', 'Step {i} of {n}'],
    nx_hx: ['問完了,下一步', 'Done asking, next'], nx_pe: ['檢查完了,下一步', 'Done examining, next'], nx_dd: ['想好了,下一步', 'Thinking done, next'], nx_or: ['醫囑開好了,下一步', 'Orders placed, next'], nx_co: ['下一步', 'Next'], allAsked: ['能問的都問了,進到下一步。', 'Nothing left to ask. Moving to the next step.'],
    gkTitle: ['用自己的話問(Grok)', 'Ask in your own words (Grok)'], gkPh: ['例如:痛多久了?有沒有吃什麼藥?', 'e.g. How long has it hurt? Any medications?'], gkSend: ['問', 'Ask'], gkBusy: ['對方想一下……', 'Thinking…'],
    gkNote: ['Grok 只判斷你問的是哪一題,回答一律是病例裡寫好的內容。對應到題目照常計時、計分;對應不到不扣時間。病歷與報告請用下方按鈕查。', 'Grok only decides which history question you are asking; the answer is always the one written in the case. A match costs time and counts as usual; no match costs nothing. Use the buttons below for the chart and reports.'],
    gkNoMatch: ['沒有對應到還能問的題目,未扣時間', 'No match among the questions still available; no time used'], gkUnsure: ['嗯……我不太確定你的意思。', 'Hmm… I\'m not sure what you mean.'], gkStale: ['等回覆時情況變了,這一題沒有算;請再問一次。', 'Things changed while waiting, so this question was not counted. Please ask again.'], gkNone: ['這一床現在沒有還能問的問題了。', 'Nothing left to ask this patient right now.'], gk_timeout: ['Grok 太久沒回應,請再問一次或改用下方按鈕', 'Grok took too long; ask again or use the buttons below'], gk_format: ['Grok 的回覆看不懂,這一題沒有算;請再問一次', 'Could not read Grok\'s reply; nothing was counted. Please ask again'], gkSet: ['設定', 'Settings'],
    gkKeyL: ['xAI API 金鑰', 'xAI API key'], gkKeyNote: ['金鑰只存在這台裝置的瀏覽器,不會放進進度或成績單;每次發問直接送到 xAI。不想用可以略過,下方按鈕照常可問。', 'The key stays in this device\'s browser only, never in your progress or score sheet; each question goes straight to xAI. Skip this if you like: the buttons below still work.'],
    gkSave: ['儲存金鑰', 'Save key'], gkClear: ['清除金鑰', 'Remove key'], gkSaved: ['已儲存金鑰', 'Key saved'], gkCleared: ['已清除金鑰', 'Key removed'],
    gk_nokey: ['請先輸入 xAI API 金鑰', 'Enter an xAI API key first'], gk_auth: ['金鑰無效或沒有權限', 'The key was rejected'], gk_limit: ['Grok 用量已達上限,請稍後再試', 'Grok rate limit reached; try again later'], gk_http: ['連不上 Grok,請改用下方按鈕', 'Could not reach Grok; use the buttons below'], shiftEnd: ['交班', 'Handover'],
    hintGo: ['去做', 'Go'], vzoom: ['點圖放大/縮小,放大後可左右拖曳', 'Tap the image to zoom in or out; drag sideways when zoomed'], skipBed: ['⏩ 跳到這床的結果', '⏩ Skip to this bed\'s result'],
    testT: ['前測與後測', 'Pre-test and post-test'], testD: ['一般急症:前測(A 卷)與後測(B 卷)各三題,題型一一對應(胸痛、腹痛、意識改變)但病例不同,每題 0–100 分。訓練前做前測、訓練後做後測,比較進步。測驗中沒有提示;成績單可交給教師驗證。', 'General emergencies: the pre-test (form A) and post-test (form B) each have three cases of matching types (chest pain, abdominal pain, altered mental status) but different patients, each scored 0–100. Take the pre-test before training and the post-test after, then compare. No hints during the test; the score sheet can be verified by your teacher.'],
    formL: ['{f} 卷', 'Form {f}'], cat0: ['胸痛', 'Chest pain'], cat1: ['腹痛', 'Abdominal pain'], cat2: ['意識改變', 'Altered mental status'], cat3: ['毒物:症候群與解毒劑', 'Toxicology: toxidrome and antidote'], cat4: ['毒物:病史與特定檢驗', 'Toxicology: history and a specific test'], cat5: ['毒物:心血管藥物過量', 'Toxicology: cardiovascular drug overdose'], cat6: ['毒物:陰離子間隙酸中毒', 'Toxicology: anion gap acidosis'], cat7: ['毒物:毒蛇咬傷', 'Toxicology: snakebite'],
    whoL: ['姓名或學號(會寫進成績單)', 'Name or ID (written on the score sheet)'], startPre: ['開始前測', 'Start pre-test'], startPost: ['開始後測', 'Start post-test'], redoPre: ['重做前測', 'Retake pre-test'], redoPost: ['重做後測', 'Retake post-test'], contTest: ['繼續測驗', 'Continue test'], seeScores: ['看成績與成績單', 'Scores and score sheet'],
    testKind: ['測驗', 'Test'], pre: ['前測', 'Pre-test'], post: ['後測', 'Post-test'], gain: ['進步', 'Change'], notYet: ['尚未作答', 'Not taken'], caseN: ['第 {i} 題', 'Case {i}'], totalAvg: ['總分(各題平均)', 'Total (mean of all cases)'], toxAvg: ['其中毒物兩題平均', 'Of which: mean of the two toxicology cases'],
    sc0: ['診斷', 'Diagnosis'], sc1: ['治療', 'Treatment'], sc2: ['再評估與動向', 'Reassessment and disposition'], sc3: ['安全', 'Safety'],
    scoreHow: ['計分:診斷 30、治療 30、再評估與動向 20、安全 20。前三項依該項規則達成的比例給分;出現重大安全錯誤時安全為 0 分。待審規則與標示不計入的項目不算。', 'Scoring: diagnosis 30, treatment 30, reassessment and disposition 20, safety 20. The first three are awarded in proportion to the rules met; a critical safety error scores 0 for safety. Rules pending review and items marked as not counted are excluded.'],
    preDone: ['前測完成。這裡只顯示分數,不顯示每一題哪裡對、哪裡錯;做完訓練後再來做後測。', 'Pre-test complete. Only scores are shown here, not what was right or wrong; come back for the post-test after training.'],
    sheetT: ['成績單', 'Score sheet'], sheetD: ['把整段文字交給教師;教師在「教師/規則檢視」貼上即可驗證。內容含你每一步的動作紀錄,分數由紀錄重算。', 'Give this whole text to your teacher, who can paste it under Teacher / rules to verify it. It contains your action log; the score is recomputed from the log.'], copy: ['複製', 'Copy'], copied: ['已複製', 'Copied'],
    verT: ['驗證成績單', 'Verify a score sheet'], verD: ['貼上學生的成績單文字。系統會核對檢查碼,並依動作紀錄把每一題重新跑一遍、重算分數。', 'Paste a student\'s score sheet. The check code is compared, and every case is replayed from the action log to recompute the score.'], verBtn: ['驗證', 'Verify'],
    verOk: ['✓ 驗證通過:檢查碼相符,重算分數與成績單相同', '✓ Verified: check code matches and the recomputed scores equal the sheet'], verBad: ['✗ 驗證不通過', '✗ Not verified'], verFmt: ['這不是成績單的格式', 'This is not a score sheet'], verCode: ['檢查碼', 'Check code'], verRe: ['重算', 'Recomputed'], verCl: ['所載', 'Claimed'], match: ['相符', 'match'], mismatch: ['不符', 'mismatch'],
    keyClue: ['關鍵線索', 'Key clue'], keyN: ['已找到的關鍵線索', 'Key clues found'], readOk: ['判讀正確 +5 經驗值', 'Correct read, +5 XP'], readNo: ['判讀不同於正式報告,看一下標示的位置', 'Your read differs from the formal report; look at the marked area'], achT: ['成就', 'Achievements'], achNew: ['獲得成就', 'Achievement unlocked'], achHint: ['成就不影響評分。', 'Achievements do not affect grading.'],
    ev_part: ['出處部分相符', 'Source partly matches'], ev_low: ['出處等級較低', 'Lower-grade source'], ev_none: ['出處待補', 'Source needed'], ev_nv: ['未能查證', 'Not verified'],
    navBtn: ['🧭 下一個決定', '🧭 Next decision'], navTo: ['自動導航 →', 'Navigating to'], navTake: ['有新病人在等:先決定要不要接', 'A new patient is waiting: decide whether to take them'], navDone: ['每一床都處理完了,可以結束這一班', 'Every bed is dealt with; you can end the shift'], navSkip: ['目前沒有要決定的事(在等結果或病人還沒到),時間已往前跳', 'Nothing needed a decision (waiting on results, or the patient had not arrived), so time was moved forward'], navNone: ['現在沒有需要你決定的事', 'Nothing needs your decision right now'], navTitle: ['帶你到下一個需要你決定的地方(鍵盤 A)', 'Takes you to the next place that needs your decision (key A)'],
    commonT: ['急診常見病例', 'Common emergency cases'], commonN: ['{n} 題,任選一題', '{n} cases, pick any'], commonD: ['一床快診的病例,可以直接挑一題練習或帶討論。程度是 PGY 以上,不受目前階級限制;不計入前後測。按鈕上寫的是主訴,不是診斷。', 'One-bed quick rounds you can pick directly for practice or teaching. Pitched at PGY level and above, whatever your current rank; nothing counts toward the tests. Each button shows the chief complaint, not the diagnosis.'], commonBusy: ['前測或後測還在進行中:做完再來挑題。', 'A pre-test or post-test is still in progress: finish it first, then pick a case.'],
    swapQ: ['現在這一班還沒做完。開始新的一床,這一班的進度不會保留。確定要換嗎?', 'Your current shift is not finished. Starting a new case discards its progress. Switch anyway?'], commonDone: ['已做過 {d}/{n}', '{d}/{n} tried'],
    dailyT: ['今日一床', 'Case of the day'], dailyD: ['一位病人,三到五分鐘。每天換一題。', 'One patient, three to five minutes. A new case every day.'], dailyDone: ['今天已完成 · {s} 分', 'Done today · {s} points'], dailyAgain: ['再挑戰一次', 'Try again'], dailyTried: ['今天試過了 · {s} 分,還沒通過', 'Tried today · {s} points, not passed yet'], streakL: ['連續 {n} 天', '{n}-day streak'], streakT: ['連續幾天各完成至少一班', 'Days in a row with at least one finished shift'], quickNext: ['🎲 再來一床', '🎲 Another case'],
    toxT: ['毒物前測與後測', 'Toxicology pre-test and post-test'], toxD: ['兩卷各五題毒物情境(中毒症候群與解毒劑、病史與特定檢驗、心血管藥物過量、陰離子間隙酸中毒、毒蛇咬傷),每題 0–100 分。先做哪一卷由編號自動分配,一半的人先 A 後 B、另一半先 B 後 A。測驗中沒有提示。', 'Five toxicology scenarios per form (toxidrome and antidote, history and a specific test, cardiovascular drug overdose, anion gap acidosis, snakebite), each scored 0–100. Which form comes first is assigned from your ID, so half take A then B and half take B then A. No hints during the test.'],
    needWho: ['請先填編號:毒物測驗要靠它分配先做哪一卷,統計時也靠它配對前後測。', 'Enter your ID first: it decides which form you take first and pairs your pre-test with your post-test.'], orderL: ['你的順序:前測 {a} 卷 → 後測 {b} 卷', 'Your order: pre-test form {a} → post-test form {b}'], orderNo: ['填好編號後開始;系統會依編號分配先做哪一卷。', 'Enter your ID to begin; the form order is assigned from it.'],
    statT: ['批次統計(前後測)', 'Batch statistics (pre/post)'], statD: ['把收到的所有成績單一次貼上(每張一段,用換行或空白分開)。系統逐張驗證,只用驗證通過的成績單與重算的分數,依「編號+哪一組測驗」配對前測與後測。同一人同一次測驗交了多張時取時間最晚的一張。', 'Paste every score sheet you received (one per block, separated by line breaks or spaces). Each is verified; only verified sheets and recomputed scores are used, and pre and post are paired by ID and test. If one person submitted the same test more than once, the latest is used.'], statBtn: ['驗證並統計', 'Verify and analyse'], csvBtn: ['下載 CSV', 'Download CSV'], csvCopy: ['複製 CSV', 'Copy CSV'],
    stN: ['貼上 {n} 張 · 驗證通過 {v} 張 · 沒填編號 {x} 張 · 重複繳交 {d} 張', '{n} pasted · {v} verified · {x} without ID · {d} duplicates'], stGen: ['一般急症', 'General emergencies'], stTox: ['毒物', 'Toxicology'], stPairs: ['成對人數', 'Paired participants'], stPre: ['前測 平均 ± 標準差', 'Pre-test mean ± SD'], stPost: ['後測 平均 ± 標準差', 'Post-test mean ± SD'], stDiff: ['平均進步(95% 信賴區間)', 'Mean change (95% CI)'], stT: ['成對 t 檢定', 'Paired t-test'], stW: ['Wilcoxon 符號等級檢定', 'Wilcoxon signed-rank test'], stDz: ['效果量 dz', 'Effect size dz'], stForm: ['各卷平均(看兩卷難度是否相近)', 'Mean by form (are the forms similar in difficulty?)'], stOrder: ['依先做哪一卷分組的平均進步', 'Mean change by which form came first'], stLone: ['只有一次成績、無法配對', 'Only one sitting; cannot be paired'], stFew: ['成對人數少於 2,無法檢定', 'Fewer than 2 pairs; no test possible'], stSmall: ['人數少於 10 時常態近似不可靠', 'the normal approximation is unreliable under 10'], stNote: ['p 值為雙尾。分數有上限 100,接近滿分的人多時 t 檢定的前提不成立,請以 Wilcoxon 為主。這裡的數字用來快速檢視;要發表請匯出 CSV 用統計軟體重算。', 'p values are two-sided. Scores are capped at 100; if many people are near the ceiling the t-test assumptions fail, so rely on the Wilcoxon test. These numbers are for a quick look; for publication export the CSV and recompute in statistics software.'], stBad: ['未通過', 'failed'],
    sendNote: ['做完後成績單會自動傳到教師的收件表(內容只有編號、分數與作答紀錄)。', 'When you finish, the score sheet is sent automatically to your teacher (it contains only your ID, scores and action log).'], sentOk: ['✓ 已自動送出給教師', '✓ Sent to your teacher'], sentWait: ['傳送中…', 'Sending…'], sentFail: ['✗ 自動傳送沒有成功。請按「重新傳送」,或用「複製」把成績單交給教師。', '✗ Automatic sending did not succeed. Press Resend, or use Copy and hand the sheet to your teacher.'], resend: ['重新傳送', 'Resend'],
    loadL: ['教師金鑰', 'Teacher key'], loadBtn: ['從收件後端載入', 'Load from the collection backend'], loadOk: ['已載入 {n} 張成績單', '{n} score sheets loaded'], loadKey: ['金鑰不正確', 'The key is not correct'], loadFail: ['載入失敗(連不上收件後端)', 'Loading failed (could not reach the backend)'], loadNone: ['尚未設定收件後端(js/config.js 的 submitUrl 是空的);目前只能手動貼上成績單。', 'No collection backend is configured (submitUrl in js/config.js is empty); for now sheets can only be pasted by hand.'],
    demoT: ['毒物題展示', 'Toxicology demonstration'], demoD: ['教學展示或帶討論用:任選一題直接開始,有姿姊的提示與引導視窗,不計入前後測。學員做前後測之前請不要讓他們先看這裡。', 'For demonstrations or teaching: start any case directly, with the nurse\'s hints and the guide window on; nothing counts toward the tests. Do not let trainees see these before they take the tests.'], demoGo: ['教師展示單題 →', 'Demonstrate a single case →'],
    twHome: ['📖 ToxWeb 臨床毒物學精要', '📖 ToxWeb clinical toxicology'], twTeach: ['翻轉教學檢核卡', 'Flipped-teaching checklists'], twTox: ['Toxidrome 鑑別工具', 'Toxidrome tool'], twLook: ['📖 先查 ToxWeb 再提案', '📖 Look it up on ToxWeb first'], twRead: ['📖 ToxWeb 專頁:這一題的處置重點', '📖 ToxWeb page for this case'], twAfter: ['訓練期間的查詢與複習:', 'For look-up and review during training:'], twNote: ['(另開新分頁)', '(opens in a new tab)'],
    guideTestOpen: ['🧭 打開作答引導', '🧭 Open the answer guide'], guideTestNote: ['測驗的引導只帶你一步一步作答,不會提示該選什麼。', 'In a test the guide only walks you through the steps; it gives no hints about what to choose.'],
    ebmLink: ['EBM 自動稽核報告:每條計分規則的出處等級、查證結果與是否過期(另開新分頁)', 'Automated EBM audit: source tier, verification status and age for every scored rule (opens in a new tab)'],
    contT: ['繼續', 'Continue'], contResume: ['回到進行中的班', 'Back to the shift in progress'], scoreL: ['這一班', 'This shift'], bestL: ['最佳', 'Best'], newBest: ['新紀錄', 'New best'], to3: ['再 {n} 分就三星', '{n} more for three stars'], to3fail: ['通過後才有星等', 'Stars are awarded once you pass'], nextAch: ['下一個成就', 'Next achievement'], allDone: ['每一床都完成了', 'Every bed is done'], seeReview: ['看這一班的回顧', 'See the shift review'], pts: ['分', 'pts'],
    guideOpen: ['這一步的選項在引導視窗裡。', 'The choices for this step are in the guide window.'], guideShow: ['打開引導視窗', 'Open the guide'], guideClose: ['關閉引導', 'Close guide'], guideNever: ['開班時不要自動跳出', 'Don\'t open automatically at the start of a shift'], guideTake: ['候診的新病人。要不要接手?', 'A new patient is waiting. Take them on?'], guideNextDec: ['🧭 換下一個決定', '🧭 Next decision'],
    zoomOut: ['全景', 'Whole room'], zoomIn: ['拉近', 'Zoom in'],
    variant: ['病例變體', 'Case variant'], youAre: ['你的角色', 'Your role'], bothHint: ['繁中 / EN / 對照 可隨時切換,不影響病情與進度', 'Switch 繁中 / EN / bilingual at any time; the case and your progress are untouched']
  };
  const OWN = { me: ['你(本班)', 'You (this shift)'], prev: ['前一手已開立', 'Ordered by previous shift'], night_md: ['夜班 PGY', 'Night PGY'], night_rn: ['夜班護理師', 'Night nurse'], next_md: ['下一班急診醫師', 'Next ED physician'], team: ['接手團隊', 'Receiving team'], rn: ['責任護理師', 'Primary nurse'], none: ['未指定', 'Unassigned'] };

  /* ── 語言 ── */
  const T = (p) => { if (!p) return ''; if (typeof p === 'string') return esc(p); return S.lang === 'zh' ? esc(p[0]) : S.lang === 'en' ? esc(p[1]) : `<span class="bi">${esc(p[0])}<span class="en">${esc(p[1])}</span></span>`; };
  const Tp = (p) => (!p ? '' : S.lang === 'zh' ? p[0] : S.lang === 'en' ? p[1] : p[0] + ' / ' + p[1]);
  const t = (k) => T(U[k] || [k, k]); const tp = (k) => Tp(U[k] || [k, k]);
  const bedL = (n) => (S.lang === 'zh' ? n + ' 床' : S.lang === 'en' ? 'Bed ' + n : `<span class="bi">${n} 床<span class="en">Bed ${n}</span></span>`);
  window.t = (k) => esc(S.lang === 'en' ? (U[k] || [k, k])[1] : (U[k] || [k, k])[0]);

  /* ── 聲音(可關閉;所有訊息同時有畫面提示) ── */
  let actx = null;
  function beep(kind, n) {
    if (!S.sound) return;
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const seq = { result: [[880, 0.08], [1175, 0.1]], alarm: [[990, 0.1], [990, 0.1], [990, 0.1]], arrive: [[660, 0.18], [880, 0.18], [660, 0.18]], event: [[520, 0.12]], consult: [[700, 0.07], [700, 0.07]], step: [[140, 0.03]], shift: [[523, 0.14], [659, 0.14], [784, 0.2]], triage: [[600, 0.1], [800, 0.1]], good: [[660 * Math.pow(1.0595, Math.min(n || 0, 10)), 0.07], [990 * Math.pow(1.0595, Math.min(n || 0, 10)), 0.12]], miss: [[220, 0.16]] }[kind] || [[440, 0.05]];
      let at = actx.currentTime;
      for (const [f, d] of seq) { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = f; o.type = kind === 'step' ? 'triangle' : 'sine'; g.gain.setValueAtTime(0.06, at); g.gain.exponentialRampToValueAtTime(0.001, at + d); o.connect(g).connect(actx.destination); o.start(at); o.stop(at + d); at += d + 0.04; }
    } catch (e) { /* 無聲也可完整遊玩 */ }
  }

  /* ── 存檔 ── */
  function save() { try { localStorage.setItem(KEY, E.save(S)); } catch (e) { /* ignore */ } }
  /* 舊版或損壞的存檔:缺的欄位補上預設值,畫面和資料對不上就回首頁(不然整頁空白,玩家自己救不回來) */
  function mend(s) { const d = E.newGame(); Object.keys(d).forEach((k) => { if (s[k] == null && d[k] != null) s[k] = d[k]; }); if (!Array.isArray(s.history)) s.history = []; ['attempts', 'overrides'].forEach((k) => { if (!s[k] || typeof s[k] !== 'object' || Array.isArray(s[k])) s[k] = {}; });
    const obj = (x) => !!x && typeof x === 'object' && !Array.isArray(x); ['speed', 'hunt', 'met', 'best', 'ach', 'days', 'look', 'quest'].forEach((k) => { if (s[k] != null && !obj(s[k])) delete s[k]; });   /* 小遊戲與成就的紀錄壞了就重新累積,不影響進度 */
    [s.speed, s.hunt].forEach((g) => { if (!g) return; ['got', 'miss'].forEach((k) => { if (g[k] != null && !obj(g[k])) delete g[k]; }); ['best', 'combo', 'n'].forEach((k) => { if (g[k] != null && !Number.isFinite(g[k])) delete g[k]; }); if (g.day && !(obj(g.day) && Number.isFinite(g.day.score))) delete g.day; });
    if (!OC.RANKS[s.rank]) s.rank = d.rank; ['xp', 'prog'].forEach((k) => { if (typeof s[k] !== 'number' || !isFinite(s[k])) s[k] = 0; }); if (!['zh', 'en', 'both'].includes(s.lang)) s.lang = 'zh';
    if (!s.ui || typeof s.ui !== 'object') s.ui = { screen: 'home' }; const sc = s.ui.screen; if (!sc || (sc === 'shift' && !s.shift) || (sc === 'debrief' && !s.debrief)) s.ui.screen = 'home'; return s; }
  function loadSave() { let s = null; try { s = E.load(localStorage.getItem(KEY)); } catch (e) { /* ignore */ } S = mend(s || E.newGame());
    try { if (S.shift) toastSeen = S.shift.inbox.length; const pe = S.shift && E.paperOn(S); if (pe && pe.draft.paperOpen && S.ui.screen === 'shift') paper = S.shift.stage;   /* 紙上演練寫到一半重新整理,回來接著寫 */ } catch (e) { /* 這一班的資料壞了,交給 boot 的保護處理 */ } }
  /* 第一次畫面就出錯(存檔裡這一班的資料壞了):原檔另存一份,丟掉這一班回首頁,階級與通關紀錄留著 */
  function rescue() { try { const raw = localStorage.getItem(KEY); if (raw) localStorage.setItem(KEY + '_bad', raw); } catch (e) { /* ignore */ }
    ['shift', 'carry', 'debrief', 'test'].forEach((k) => { S[k] = null; }); S.ui = { screen: 'home' }; paper = null; intro = null; snaps = []; toastSeen = 0;
    try { render(); } catch (e) { S = E.newGame(); render(); } save(); flash(t('saveFix')); }
  function snap() { const sh = S.shift; if (!sh) return; const last = snaps[snaps.length - 1]; if (!last || sh.clock >= last.t + 3) snaps.push({ t: sh.clock, j: JSON.stringify(sh) }); }

  /* ── 共用片段 ── */
  const chip = (txt, cls) => `<span class="chip ${cls || ''}">${txt}</span>`;
  const time = (m) => `<span class="tm">${E.fmt(m)}</span>`;
  function vitRow(v) { return `<span class="v">BP <b>${v.sbp}/${v.dbp}</b></span><span class="v">HR <b>${v.hr}</b></span><span class="v">RR <b>${v.rr}</b></span><span class="v">SpO₂ <b>${v.spo2}%</b></span><span class="v">T <b>${v.t}</b></span><span class="v">GCS <b>${v.gcs}</b></span><span class="v">${S.lang === 'en' ? 'Pain' : '疼痛'} <b>${v.pain}/10</b></span>`; }
  const srcName = (s) => (OC.SRC[s] ? T(OC.SRC[s]) : s === 'pe' ? t('pe') : s === 'res' ? t('or') : t(s));
  function metaLine(f) { return `<div class="meta">${t('srcL')}:${srcName(f.src)} · ${time(f.t)} · ${t('impact')}:${f.imp ? T(f.imp) : t('impactNone')}</div>`; }
  function sel(path, opts, cur, extra) { return `<select data-d="${path}" ${extra || ''}><option value="">${tp('choose')}</option>${opts.map(([v, l]) => `<option value="${v}" ${cur === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`; }
  function checks(path, opts, cur) { cur = cur || []; return `<div class="checks">${opts.map(([v, l]) => `<label class="ck"><input type="checkbox" data-d="${path}" data-v="${v}" ${cur.includes(v) ? 'checked' : ''}><span>${l}</span></label>`).join('')}</div>`; }
  function getPath(o, path) { return path.split('.').reduce((a, k) => (a == null ? a : a[k]), o); }
  function setPath(o, path, val) { const ks = path.split('.'); const last = ks.pop(); let a = o; for (const k of ks) a = a[k] = a[k] || {}; a[last] = val; }

  /* ── 首頁 ── */
  const starStr = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
  function contCard() {
    if (S.shift) { const st = E.stage(S.shift.stage); return `<div class="cont"><div><div class="small">${t('contResume')}</div><b>${T(st.n)}</b> · ${E.fmt(S.shift.clock)}</div><button class="pri big" data-a="resume">▶ ${t('contT')}</button></div>`; }
    const nx = OC.stages.find((st, i) => !st.free && !st.test && i === S.prog); if (!nx) return '';
    const na = E.ACH.find((a) => !(S.ach || {})[a.id]);
    return `<div class="cont"><div><div class="small">${t('contT')}</div><b>${T(nx.n)}</b>${na ? `<div class="small">${t('nextAch')}:${na.ic} ${T(na.n)} — ${T(na.d)}</div>` : ''}</div><button class="pri big" data-a="startStage" data-id="${nx.id}">▶ ${t('start')}</button></div>`;
  }
  const dayNum = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  /* 等級、裝扮與每日任務;第一次來的人先不顯示,玩過一班才出現 */
  const lookPic = (x, h) => { const z = x && x.slot === 'bd' && OC.CAST && OC.CAST['buddy_' + x.id]; return !x ? '' : z ? `<img class="bdi" src="assets/cast/buddy_${x.id}.webp" alt="" width="${Math.round((h * z[0]) / z[1])}" height="${h}">` : x.ic; };   /* 夥伴用圖,標記用表情符號 */
  function playerCard() {
    const lv = E.level(S.xp), top = lv >= E.LV_MAX, a = E.lvNeed(lv), b = top ? a : E.lvNeed(lv + 1), nx = E.LOOKS.find((x) => x.lv === lv + 1); const mk = E.lookOn(S, 'mk'), bd = E.lookOn(S, 'bd'); const q = E.quests(S, dayNum()), nd = q.ids.filter((id) => q.done[id]).length;
    const pick = (slot, name) => `<div class="lkrow"><b>${t(name)}</b><div class="lks"><button data-a="look" data-slot="${slot}" data-id="" class="${(slot === 'mk' ? mk : bd) ? '' : 'on'}" aria-pressed="${!(slot === 'mk' ? mk : bd)}">${t('lookNone')}</button>${E.LOOKS.filter((x) => x.slot === slot).map((x) => { const on = (slot === 'mk' ? mk : bd) === x, open = x.lv <= lv; return `<button data-a="look" data-slot="${slot}" data-id="${x.id}" class="${on ? 'on' : ''}" aria-pressed="${on}" ${open ? '' : 'disabled'} title="${esc(Tp(x.n))}" aria-label="${esc(Tp(x.n) + (open ? '' : ' · ' + tp('lookLv').replace(/\{l\}/g, x.lv)))}">${open ? lookPic(x, 34) : `🔒<small>${x.lv}</small>`}</button>`; }).join('')}</div></div>`;
    return `<div class="card pcard"><div class="pc1"><div class="pcav" aria-hidden="true"><img src="assets/cast/doctor.webp" alt="" width="34" height="79"><span class="pmk">${mk ? mk.ic : ''}</span><span class="pbd">${lookPic(bd, 40)}</span></div>
      <div class="pcl"><b>${t('lvL')} ${lv}</b><div class="abar" role="img" aria-label="${esc(tp('xp'))} ${S.xp}"><i style="width:${top ? 100 : Math.round((100 * (S.xp - a)) / (b - a))}%"></i></div><div class="small">${top ? t('lvTop') : t('lvNext').replace(/\{x\}/g, b - S.xp).replace(/\{i\}/g, nx ? lookPic(nx, 24) : '')}</div></div></div>
      <div class="quests"><div class="small"><b>📋 ${t('quT')} ${nd}/3</b> · ${t('quD').replace(/\{x\}/g, E.QUEST_XP).replace(/\{a\}/g, E.QUEST_ALL)}</div><ul>${q.ids.map((id) => { const x = E.QUESTS.find((y) => y.id === id), d = q.done[id]; return `<li class="${d ? 'done' : ''}"><span aria-hidden="true">${d ? '✅' : '⬜'}</span><span>${T(x.n)}</span></li>`; }).join('')}</ul></div>
      <details class="looks" ${S.ui.looksOpen ? 'open' : ''}><summary>🎒 ${t('lookT')}</summary><p class="small">${t('lookD')}</p>${pick('mk', 'lookMk')}${pick('bd', 'lookBd')}</details></div>`;
  }
  /* 玩完一局:結算每日任務;訊息等畫面畫完再跳(重畫會清掉舊訊息) */
  function questRun(ev) { const r = E.questHit(S, dayNum(), ev); if (r.got.length) setTimeout(() => { flash(`${r.all ? '🎊 ' + t('quAll') : '✅ ' + t('quDone')} ${r.got.map((x) => T(x.n)).join(' · ')} +${r.xp} XP`); }, 700); }
  function lvCheck(scr) {
    if (!['home', 'debrief', 'speed', 'hunt'].includes(scr) || (scr === 'debrief' && S.debrief && S.debrief.kind === 'test') || S.test) return; const r = E.levelUp(S); if (!r) return;
    setTimeout(() => { beep('shift'); flash(`🆙 ${t('lvUp').replace(/\{l\}/g, r.lv)}${r.got.length ? ` ${t('lvGot')} ${r.got.map((x) => lookPic(x, 28) + ' ' + T(x.n)).join(' · ')}` : ''}`); }, 1100);
  }
  function dailyCard() {
    const busy = !!(S.shift && (E.stage(S.shift.stage) || {}).test); const dn = dayNum(); const id = E.dailyStage(dn, S.rank); if (!id) return '';   /* 一直顯示(新玩家、有一班進行中也看得到);只有前後測進行中不能按 */ const st = E.stage(id); const c = OC.cases[st.beds[0].c];
    const today = ((S.days || {}).daily || {})[dn]; const n = E.streak(S, dn); const dots = Array.from({ length: 7 }, (_, i) => `<i class="${i < Math.min(n, 7) ? 'on' : ''}"></i>`).join('');
    return `<div class="daily ${today && today.pass ? 'done' : ''}"><div class="dl"><div class="small">📅 ${t('dailyT')} ${chip(st.rank.toUpperCase(), 'rk')}</div><b>${T(c.cc)}</b><div class="small">${today ? (today.pass ? '✓ ' + t('dailyDone') : t('dailyTried')).replace(/\{s\}/g, today.score) : t('dailyD')}</div></div>
      <div class="dr"><div class="streak" title="${tp('streakT')}">🔥 ${t('streakL').replace(/\{n\}/g, '<b>' + n + '</b>')}<span class="dots" aria-hidden="true">${dots}</span></div><button class="${today && today.pass ? '' : 'pri'}" data-a="pickStage" data-id="${id}" ${busy ? 'disabled' : ''}>${today ? t('dailyAgain') : '▶ ' + t('start')}</button></div></div>`;
  }
  const confHtml = () => `<div class="confetti" aria-hidden="true">${Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37 + 11) % 100}%;background:${['#ffd166', '#ef476f', '#06d6a0', '#118ab2', '#f78c6b'][i % 5]};animation-delay:${(i % 9) * 0.07}s;--r:${(i * 53) % 360}deg"></i>`).join('')}</div>`;
  /* ── 判讀快手 ── 狀態只在記憶體裡,重新整理就回首頁;成績與圖鑑存在 S.speed */
  const testBusy = () => !!(S.shift && (E.stage(S.shift.stage) || {}).test);
  const spSec = (kind) => E.speedSec(kind, S.lang === 'both');
  const speedToday = () => { const d = (S.speed || {}).day; return d && d.dn === dayNum() ? d : null; };
  function speedCard() {
    const sp = S.speed || {}, n = E.speedPool().length, g = E.speedGot(S), busy = testBusy() ? 'disabled' : '', td = speedToday();
    return `<div class="daily speedc"><div class="dl"><div class="small">⚡ ${t('spT')}${sp.best ? ` · ${t('spBest')} <b class="in">${sp.best}</b>` : ''}</div><div>${t('spD').replace(/\{s\}/g, spSec()).replace(/\{e\}/g, spSec('ecg'))}</div><div class="small spday">📅 ${td ? `✓ ${t('spDayDone').replace(/\{s\}/g, td.score)} <span class="mini-grid" aria-hidden="true">${markGrid(td.marks)}</span>` : t('spDayD')}</div><div class="album"><span class="small">🖼️ ${t('spAlbum')} ${g}/${n}</span><span class="abar" aria-hidden="true"><i style="width:${Math.round((100 * g) / n)}%"></i></span></div></div>
      <div class="dr">${td ? '' : `<button class="pri" data-a="speedGo" data-m="day" ${busy}>📅 ${t('spDay')}</button>`}<button class="${td ? 'pri' : ''}" data-a="speedGo" data-m="timed" ${busy}>⚡ ${t('spGo')}</button><button data-a="speedGo" data-m="slow" ${busy}>${t('spSlow')}</button></div></div>`;
  }
  function speedStop() { if (quiz) clearTimeout(quiz.timer); quiz = null; }
  /* 圖載入完才開始計時;載入失敗(離線)就跳過這一張 */
  function speedLoad() {
    const q = quiz; if (!q) return; if (q.i >= q.ids.length) return speedDone(); q.phase = 'load'; const id = q.ids[q.i]; q.key = q.day != null ? 'day' + q.day + id : 'sp' + Math.random(); q.pick = null;
    const go = () => { if (quiz !== q || q.phase !== 'load') return; q.phase = 'ask'; q.limit = spSec(OC.VIS[id].kind) * 1000; q.t0 = Date.now(); if (q.timed) q.timer = setTimeout(() => { if (quiz === q) speedAnswer(null); }, q.limit); render(); };
    const bad = () => { if (quiz !== q || q.phase !== 'load') return; q.ids.splice(q.i, 1); if (!q.ids.length) { S.ui.screen = 'home'; render(); return flash(t('spNo')); } speedLoad(); };
    if (!(OC.VIS_RASTER || []).includes(id)) return go();
    const im = new Image(); im.onload = go; im.onerror = bad; im.src = 'assets/vis/' + id + '.webp'; setTimeout(() => { if (quiz === q && q.phase === 'load' && q.ids[q.i] === id) render(); }, 250);
  }
  function speedAnswer(pick) {
    const q = quiz; if (!q || q.phase !== 'ask') return; clearTimeout(q.timer); const id = q.ids[q.i], ok = pick === OC.VIS[id].ans; q.pick = pick; q.ok = ok; q.combo = ok ? q.combo + 1 : 0; q.top = Math.max(q.top, q.combo);
    q.pts = E.speedPts(ok, q.timed, 1 - (Date.now() - q.t0) / q.limit, q.combo); q.score += q.pts; q.log.push({ id, ok, pick }); if (q.day != null) S.speed.day = { dn: q.day, score: q.score, marks: q.log.map(markOf).join('') };   /* 每答一張就記,中途離開也算當天那一次 */ q.phase = 'show'; beep(ok ? 'good' : 'miss', q.combo); render(); const b = document.querySelector('[data-a="speedNext"]'); if (b) b.focus({ preventScroll: true });
  }
  function speedDone() { const q = quiz; q.phase = 'end'; q.res = E.speedEnd(S, q.log, q.timed, q.score, q.top); questRun({ k: 'speed', right: q.log.filter((x) => x.ok).length, combo: q.top, timed: q.timed }); const good = q.log.length && q.log.every((x) => x.ok); q.conf = !!(q.res.newBest || good || q.res.ach.length); if (q.conf) beep('shift'); render(); q.conf = false; window.scrollTo(0, 0); }
  const markOf = (x) => (x.ok ? 'o' : x.pick ? 'x' : '-'); const markGrid = (m) => [...String(m || '')].map((c) => ({ o: '🟩', x: '🟥', '-': '⬛', y: '🟨' }[c] || '')).join(''); const speedGrid = (q) => markGrid(q.log.map(markOf).join(''));
  function speedScreen() {
    const q = quiz; if (q.phase === 'end') {
      const ok = q.log.filter((x) => x.ok).length, n = q.log.length, r = q.res; const word = ok === n ? (n === E.SPEED.N ? 'spFull' : 'spGood') : ok >= n * 0.8 ? 'spGood' : ok >= n * 0.5 ? 'spMid' : 'spLow';
      return `<div class="speed">${q.conf ? confHtml() : ''}<div class="hero"><div class="small">⚡ ${t('spT')} · ${t(q.day != null ? 'spDay' : q.timed ? 'spGo' : 'spSlow')}</div><h1>${t(word)}</h1><div class="spscore"><b>${q.score}</b> ${t('pts')}${r.newBest ? ` ${chip(t('newBest'), 'ok')}` : q.timed ? ` <span class="small">${t('spBest')} ${S.speed.best}</span>` : ''}</div><div class="spgrid" role="img" aria-label="${esc(tp('spRight'))} ${ok}/${n}">${speedGrid(q)}</div>
        <p>${t('spRight')} ${ok}/${n} · 🔥 ${t('spCombo')} ${q.top}${r.fresh ? ` · 🖼️ ${t('spFresh').replace(/\{n\}/g, r.fresh).replace(/\{x\}/g, r.xp)}` : ''}</p>${r.ach.map((id) => { const a = E.ACH.find((x) => x.id === id); return `<span class="achchip">${a.ic} ${T(a.n)}</span>`; }).join(' ')}</div>
        <div class="btnrow"><button class="pri big" data-a="speedGo" data-m="${q.timed ? 'timed' : 'slow'}">🔁 ${t('spAgain')}</button><button data-a="speedShare">📋 ${t('spShare')}</button><button data-a="home">${t('spHome')}</button></div>
        <div class="card"><ul class="gl">${q.log.map((x) => `<li class="${x.ok ? 'ok' : 'bad'}"><span class="mk">${x.ok ? '✓' : '✗'}</span><div><span class="small">${T(OC.VKIND[OC.VIS[x.id].kind])}</span><br>${T(OC.VLAB[OC.VIS[x.id].ans])}</div></li>`).join('')}</ul><p class="small">${t('spSim')} ${t('spNote')}</p></div></div>`; }
    const id = q.ids[q.i], V = OC.VIS[id], done = q.phase === 'show', el = q.phase === 'ask' ? Date.now() - q.t0 : 0;
    const hud = `<div class="sphud"><span>${t('spN').replace(/\{i\}/g, q.i + 1).replace(/\{n\}/g, q.ids.length)}</span><span class="spc ${q.combo >= 2 ? 'hot' : ''}">🔥 ${t('spCombo')} ${q.combo}</span><b class="sps">${q.score}</b></div>${q.timed ? `<div class="sptime" aria-hidden="true">${q.phase === 'ask' ? `<i style="animation-duration:${q.limit}ms;animation-delay:-${el}ms"></i>` : ''}</div>` : ''}`;
    if (q.phase === 'load') return `<div class="speed">${hud}<div class="vcard spcard"><p class="spload" role="status">${t('spLoad')}</p></div></div>`;
    const opts = OC.visOptions(id, q.key).map((k, i) => (done ? `<div class="vopt ${k === V.ans ? 'right' : k === q.pick ? 'wrong' : ''}"><i>${k === V.ans ? '✓' : k === q.pick ? '✗' : ''}</i>${T(OC.VLAB[k])}</div>` : `<button class="vopt" data-a="speedPick" data-pick="${k}"><i class="spk1" aria-hidden="true">${i + 1}</i>${T(OC.VLAB[k])}</button>`)).join('');
    return `<div class="speed">${hud}<div class="vcard spcard k-${V.kind}" tabindex="-1" role="group" aria-label="${esc(tp('spT') + ' · ' + Tp(OC.VKIND[V.kind]))}"><div class="vimg" data-a="vzoom" role="button" tabindex="0" aria-label="${esc(tp('vzoom'))}">${V.draw(done)}</div>
      <div class="vbody">${done ? `<div class="spres"><p class="vres ${q.ok ? 'ok' : 'bad'}" role="status">${q.ok ? '✓ ' + t('spRight') + ' <b class="pop">+' + q.pts + '</b>' : '✗ ' + t(q.pick ? 'spWrong' : 'spTime')}</p><button class="pri" data-a="speedNext">${t(q.i + 1 < q.ids.length ? 'spNext' : 'spEnd')} →</button></div>` : `<p class="vq">${t('readQ')}</p>`}<div class="vopts">${opts}</div></div></div></div>`;
  }
  const dayStr = (dn) => { const d = new Date(dn * 86400000); return (d.getUTCMonth() + 1) + '/' + d.getUTCDate(); };
  function copyText(s) { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(() => flash(t('copied')), () => flash(esc(s))); else flash(esc(s)); }
  /* ── 線索推理 ── 跟判讀快手一樣,進行中的狀態只在記憶體裡 */
  function huntCard() {
    const p = E.huntPool(S).length, h = S.hunt || {}, open = p >= E.HUNT.OPEN, g = Object.keys(h.got || {}).length;
    if (!open) return `<div class="daily huntc slim"><div class="small">🔒 <b class="in">${t('huT')}</b> · ${t('huLock').replace(/\{n\}/g, E.HUNT.OPEN - p).replace(/\{g\}/g, p).replace(/\{m\}/g, E.HUNT.OPEN)}</div></div>`;
    return `<div class="daily huntc"><div class="dl"><div class="small">🕵️ ${t('huT')}${h.best ? ` · ${t('spBest')} <b class="in">${h.best}</b>` : ''}${g ? ` · ${t('huSum')} ${g}/${p}` : ''}</div><div>${t('huD')}</div></div>
      <div class="dr"><button class="pri" data-a="huntGo" ${testBusy() ? 'disabled' : ''}>🕵️ ${t('huGo')}</button></div></div>`;
  }
  function huntDeal() { const h = hunt, id = h.ids[h.i]; h.clues = E.huntClues(id); h.opts = E.huntOpts(id); h.ans = OC.cases[id].rules.dx.core[0]; h.n = 1; h.bad = []; h.miss = false; h.phase = 'ask'; }
  const huntGrid = (h) => markGrid(h.log.map((x) => (!x.solved ? 'x' : x.wrong ? 'y' : 'o')).join(''));
  const whoL = (c) => `${c.age} ${t('yrs')} ${t(c.sex)} · ${T(c.cc)}`;
  function huntScreen() {
    const h = hunt; if (h.phase === 'end') { const first = h.log.filter((x) => x.solved && !x.wrong).length, n = h.log.length, r = h.res;
      return `<div class="speed">${h.conf ? confHtml() : ''}<div class="hero"><div class="small">🕵️ ${t('huT')}</div><h1>${t(first === n ? 'spGood' : first >= n / 2 ? 'spMid' : 'spLow')}</h1><div class="spscore"><b>${h.score}</b> ${t('pts')}${r.newBest ? ` ${chip(t('newBest'), 'ok')}` : ''}</div><div class="spgrid" role="img" aria-label="${esc(tp('huSum'))} ${first}/${n}">${huntGrid(h)}</div>
        <p>${t('huSum')} ${first}/${n}${r.fresh ? ` · ${t('huFresh').replace(/\{n\}/g, r.fresh).replace(/\{x\}/g, r.xp)}` : ''}</p>${r.ach.map((id) => { const a = E.ACH.find((x) => x.id === id); return `<span class="achchip">${a.ic} ${T(a.n)}</span>`; }).join(' ')}</div>
        <div class="btnrow"><button class="pri big" data-a="huntGo">🔁 ${t('spAgain')}</button><button data-a="huntShare">📋 ${t('spShare')}</button><button data-a="home">${t('spHome')}</button></div>
        <div class="card"><ul class="gl">${h.log.map((x) => { const c = OC.cases[x.id]; return `<li class="${x.solved ? 'ok' : 'bad'}"><span class="mk">${x.solved ? '✓' : '✗'}</span><div><span class="small">${whoL(c)}</span><br><b>${T(OC.DX[c.rules.dx.core[0]])}</b> <span class="small">${t('huClue').replace(/\{n\}/g, x.clues)} · ${x.pts} ${t('pts')}</span></div></li>`; }).join('')}</ul><p class="small">${t('fictional')} ${t('spNote')}</p></div></div>`; }
    const id = h.ids[h.i], c = OC.cases[id], done = h.phase === 'show', now = E.huntPts(true, h.n, h.bad.length), more = h.n < h.clues.length;
    const cl = h.clues.slice(0, done ? h.clues.length : h.n).map((x, i) => `<li class="hucl g-${x.g} ${!done && i === h.n - 1 && !h.miss ? 'new' : ''} ${i >= h.n ? 'late' : ''}"><span class="hug">${t('huG_' + x.g)}</span><div><b>${T(x.l)}${x.re ? ` (${t('huRe')})` : ''}</b><div>${T(x.x)}</div>${done && x.imp ? `<div class="huimp">💡 ${T(x.imp)}</div>` : ''}</div></li>`).join('');
    const opts = h.opts.map((k, i) => { const bad = h.bad.includes(k); return done || bad ? `<div class="huopt ${done && k === h.ans ? 'right' : bad ? 'wrong' : ''}">${done && k === h.ans ? '✓ ' : bad ? '✗ ' : ''}${T(OC.DX[k])}</div>` : `<button class="huopt" data-a="huntPick" data-pick="${k}" data-n="${i + 1}"><i class="spk1" aria-hidden="true">${i + 1}</i>${T(OC.DX[k])}</button>`; }).join('');
    const next = `<button class="pri" data-a="huntNext">${t(h.i + 1 < h.ids.length ? 'huNext' : 'spEnd')} →</button>`;
    return `<div class="speed hunt"><div class="sphud"><span>${t('huN').replace(/\{i\}/g, h.i + 1).replace(/\{n\}/g, h.ids.length)}</span>${done ? '' : `<span class="small">${t('huNow')} <b>${now}</b></span>`}<b class="sps">${h.score}</b></div>
      <div class="card"><h2 class="huwho">${whoL(c)}</h2>${done ? `<div class="hures ${h.ok ? 'ok' : 'bad'}" role="status"><div><b>${h.ok ? '✓ ' + t('huOk') + ' +' + h.pts : t('huFail')}</b><div class="hudx">${T(OC.DX[h.ans])}</div></div>${next}</div><h4>${t('huWhy')}</h4>` : ''}
      <ol class="hulist">${cl}</ol>
      ${done ? '' : `<div class="btnrow"><button data-a="huntMore" ${more ? '' : 'disabled'}>🔎 ${more ? `${t('huMore')} (${h.n}/${h.clues.length}) −${E.HUNT.CLUE}` : t('huNone')}</button></div>`}
      <h4>${t('huQ')}</h4>${h.miss && !done ? `<p class="humiss" role="status">✗ ${t('huNo')} −${E.HUNT.WRONG}</p>` : ''}<div class="huopts">${opts}</div>${done ? '' : `<p class="small">${t('huRule').replace(/\{c\}/g, E.HUNT.CLUE).replace(/\{w\}/g, E.HUNT.WRONG)}</p>`}</div></div>`;
  }
  /* 急診常見病例選單:直接點選一床快診裡的急診常見病例(不看階級)。按鈕只寫主訴,不透露診斷。 */
  function commonCard() {
    const q = E.commonStages(); if (!q.length) return ''; const busy = !!(S.shift && (E.stage(S.shift.stage) || {}).test);   // 前後測進行中不讓人從這裡換題,免得測驗被蓋掉
    const btn = (st) => { const c = OC.cases[st.beds[0].c], b = (S.best || {})[st.id]; return `<button data-a="pickStage" data-id="${st.id}" class="${b ? 'tried' : ''}" ${busy ? 'disabled' : ''}>${T(c.cc)}${b ? ` <small class="cbest">${starStr(b.stars)} ${b.score}</small>` : ''}</button>`; };
    const tried = q.filter((st) => (S.best || {})[st.id]).length;
    const groups = (OC.COMMON_GROUPS || []).map((g) => { const m = q.filter((st) => st.grp === g.id); return m.length ? `<div class="cgrp"><div class="cgt">${T(g.n)}</div><div class="commonlist">${m.map(btn).join('')}</div></div>` : ''; }).join('') + (q.some((st) => !st.grp) ? `<div class="commonlist">${q.filter((st) => !st.grp).map(btn).join('')}</div>` : '');
    return `<details class="card common" ${S.ui.commonOpen ? 'open' : ''}><summary>🏥 ${t('commonT')} <span class="small">${t('commonN').replace(/\{n\}/g, q.length)}${tried ? ' · ' + t('commonDone').replace(/\{d\}/g, tried).replace(/\{n\}/g, q.length) : ''}</span></summary><p class="small">${t('commonD')}</p>${busy ? `<p class="hintbar">${t('commonBusy')}</p>` : ''}${groups}</details>`;
  }
  function home() {
    const ranks = ['clerk', 'pgy', 'r', 'vs'];
    const ladder = ranks.map((r) => `<div class="rung ${S.rank === r || (S.rank === 'done' && r === 'vs') ? 'cur' : ''} ${ranks.indexOf(r) < ranks.indexOf(S.rank === 'done' ? 'vs' : S.rank) ? 'past' : ''}">${T(OC.RANKS[r])}</div>`).join('<span class="arrow">→</span>');
    const cards = OC.stages.map((st, i) => {
      if (st.test || st.quick || st.demo) return ''; if (st.free && st.carryFrom && !((S.carries || {})[st.carryFrom])) return '';
      const lock = !st.free && i > S.prog, done = st.free ? S.history.some((x) => x.stage === st.id) : i < S.prog; const cur = S.shift && S.shift.stage === st.id;
      const btn = lock ? `<button disabled>${t('locked')}</button>` : cur ? `<button class="pri" data-a="resume">${t('resume')}</button>` : `<button class="${done ? '' : 'pri'}" data-a="startStage" data-id="${st.id}">${done ? t('replay') : t('start')}</button>`;
      return `<div class="stage ${lock ? 'lock' : ''} ${st.kind} ${st.free ? 'feat' : ''}"><div class="sh">${chip(st.rank.toUpperCase(), 'rk')} ${st.free ? chip(t('firstShift'), 'exam') : chip(st.kind === 'exam' ? t('exam') : t('practice'), st.kind)} ${done ? chip(t('cleared'), 'ok') : ''}${(S.best || {})[st.id] ? `<span class="stars s${S.best[st.id].stars}" title="${t('bestL')} ${S.best[st.id].score}">${starStr(S.best[st.id].stars)} <small>${S.best[st.id].score}</small></span>` : ''}</div><h3>${T(st.n)}</h3><p>${T(st.d)}</p>${btn}</div>`;
    }).join('');
    /* 第一次來的人:「三步上手」放在開始按鈕下面;玩過的人收合起來,往下排 */
    const newbie = !S.history.length; const steps = `<ol><li>${t('how1')}</li><li>${t('how2')}</li><li>${t('how3')}</li></ol>`; const howto = newbie ? `<div class="howto"><b>${t('howT')}</b>${steps}</div>` : `<details class="howto"><summary><b>${t('howT')}</b></summary>${steps}</details>`;
    return `<div class="home"><div class="hero"><h1>${T(U.title)}</h1><p class="lead">${t('intro')}</p><p class="small">${t('fictional')}</p></div>${contCard()}${newbie ? howto : playerCard()}${dailyCard()}${speedCard()}${huntCard()}${commonCard()}
      ${newbie ? '' : howto}
      <div class="ladder">${ladder}</div><p class="small">${t('rank')}:<b>${T(OC.RANKS[S.rank])}</b> · ${t('xp')}:<b>${S.xp}</b> · ${t('examNote')}</p>
      <div class="stages">${cards}</div>
      <div class="card"><h3>🏆 ${t('achT')} ${Object.keys(S.ach || {}).length}/${E.ACH.length}</h3><p class="small">${t('achHint')}</p>${achShelf()}</div>${testCard('tox')}${testCard('gen')}
      <div class="foot"><button data-a="teacher">${t('teacher')}</button> <button data-a="reset" class="warn">${t('reset')}</button><p class="small">${t('bothHint')}</p></div></div>`;
  }

  /* ── 前後測 ── */
  const tests = (tr) => (tr === 'tox' ? (S.toxTests = S.toxTests || {}) : (S.tests = S.tests || {}));
  const other = (f) => (f === 'A' ? 'B' : 'A');
  /* 毒物測驗的卷別:前測依編號分配;後測一律是「前測沒做過的那一卷」 */
  const toxForm = (ph) => { const T0 = tests('tox'); const pre = T0.pre ? T0.pre.form : E.toxOrder(S.ui.who); return ph === 'pre' ? (T0.pre && T0.post ? T0.pre.form : E.toxOrder(S.ui.who)) : other(pre); };
  /* ── ToxWeb 連結(OC.CONFIG.toxweb 有填才顯示) ── */
  const twBase = () => (OC.CONFIG && OC.CONFIG.toxweb) || '';
  const twLink = (path, label, cls) => (twBase() ? `<a class="linkbtn ${cls || ''}" href="${esc(twBase() + (path || ''))}" target="_blank" rel="noopener">${label}</a>` : '');
  /* ── 收件後端(可選):js/config.js 的 submitUrl 有填才會傳送 ── */
  const backendOn = () => !!(OC.CONFIG && OC.CONFIG.submitUrl);
  function sendSheet(tr, ph) {
    const rec = tests(tr)[ph]; if (!rec || !backendOn()) return; rec.sent = 'wait';
    fetch(OC.CONFIG.submitUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ v: 1, who: rec.who, track: tr, phase: rec.phase, form: rec.form, total: rec.total, at: rec.at, sheet: rec.sheet }) })
      .then((r) => r.json()).then((j) => { rec.sent = j && j.ok ? 'ok' : 'fail'; }).catch(() => { rec.sent = 'fail'; })
      .then(() => { save(); if (S.ui.screen === 'test') render(); });
  }
  function testCard(tr) {
    tr = tr === 'tox' ? 'tox' : 'gen'; const T0 = tests(tr), run = S.test && S.shift && S.shift.kind === 'test' && (S.test.track || 'gen') === tr; const busy = S.test && S.shift && S.shift.kind === 'test' && !run;
    const line = (ph) => `<span class="tscore ${T0[ph] ? 'has' : ''}">${t(ph)}${T0[ph] ? ' · ' + t('formL').replace(/\{f\}/g, T0[ph].form || 'A') : ''} <b>${T0[ph] ? T0[ph].total : '–'}</b></span>`;
    const gain = T0.pre && T0.post ? `<span class="tscore gain">${t('gain')} <b>${T0.post.total - T0.pre.total >= 0 ? '+' : ''}${T0.post.total - T0.pre.total}</b></span>` : '';
    const who = (S.ui.who || '').trim(); const ord = tr !== 'tox' ? '' : `<p class="small order">${who || T0.pre ? t('orderL').replace(/\{a\}/g, T0.pre ? T0.pre.form : E.toxOrder(who)).replace(/\{b\}/g, other(T0.pre ? T0.pre.form : E.toxOrder(who))) : t('orderNo')}</p>`;
    return `<div class="card testcard ${tr}" id="test-${tr}"><h3>${tr === 'tox' ? '🧪 ' + t('toxT') : t('testT')}</h3><p>${t(tr === 'tox' ? 'toxD' : 'testD')}</p>
      <label class="who">${t('whoL')}<input type="text" data-d="ui.who" data-ui="1" maxlength="40" value="${esc(S.ui.who || '')}"></label>${ord}
      <div class="tsum">${line('pre')}${line('post')}${gain}</div>
      <div class="btnrow">${run ? `<button class="pri" data-a="resume">${t('contTest')}(${t(S.test.phase)})</button>` : busy ? '' : `<button class="${T0.pre ? '' : 'pri'}" data-a="startTest" data-tr="${tr}" data-ph="pre">${T0.pre ? t('redoPre') : t('startPre')}</button><button class="${T0.pre && !T0.post ? 'pri' : ''}" data-a="startTest" data-tr="${tr}" data-ph="post">${T0.post ? t('redoPost') : t('startPost')}</button>`}${T0.pre || T0.post ? `<button data-a="testView" data-tr="${tr}">${t('seeScores')}</button>` : ''}${tr === 'tox' && !run && !busy ? `<button class="ghost" data-a="teacher">${t('demoGo')}</button>` : ''}</div>${backendOn() ? `<p class="small">${t('sendNote')}</p>` : ''}${tr === 'tox' && twBase() ? `<div class="twrow"><span class="small">${t('twAfter')}</span>${twLink('', t('twHome'))}${twLink('teach/', t('twTeach'))}${twLink('toxidrome/', t('twTox'))}</div>` : ''}</div>`;
  }
  function testScreen() {
    const tr = S.ui.ttrack === 'tox' ? 'tox' : 'gen'; const T0 = tests(tr); const off = tr === 'tox' ? 3 : 0;
    const cell = (r, i) => (r && r.parts[i] ? `<b>${r.parts[i].total}</b><div class="small">${r.parts[i].sub.map((v, k) => t('sc' + k) + ' ' + v + '/' + E.SCORE_W[k]).join(' · ')}</div>` : `<span class="small">${t('notYet')}</span>`);
    const d = (a, b) => (a != null && b != null ? `<b class="${b - a > 0 ? 'up' : b - a < 0 ? 'down' : ''}">${b - a >= 0 ? '+' : ''}${b - a}</b>` : '');
    const rows = E.TEST_TRACKS[tr].A.map((id, i) => `<tr><td>${t('caseN').replace(/\{i\}/g, i + 1)}<div class="small">${t('cat' + (i + off))}</div></td><td>${cell(T0.pre, i)}</td><td>${cell(T0.post, i)}</td><td>${d(T0.pre && T0.pre.parts[i] && T0.pre.parts[i].total, T0.post && T0.post.parts[i] && T0.post.parts[i].total)}</td></tr>`).join('');
    const sheet = (ph) => (T0[ph] ? `<div class="sheet"><h4>${t('sheetT')}・${t(ph)} · ${t('formL').replace(/\{f\}/g, T0[ph].form || 'A')} · ${esc(T0[ph].who || '')} · ${esc(T0[ph].at)} · ${t('verCode')} <code>${T0[ph].sheet.split('.')[1]}</code></h4><textarea readonly class="sheetbox" id="sheet_${ph}">${esc(T0[ph].sheet)}</textarea><div class="btnrow"><button data-a="copySheet" data-ph="${ph}">${t('copy')}</button>${backendOn() && T0[ph].sent !== 'ok' ? `<button data-a="resend" data-ph="${ph}">${t('resend')}</button>` : ''}</div>${backendOn() ? `<p class="small sendst ${T0[ph].sent || ''}">${T0[ph].sent === 'ok' ? t('sentOk') : T0[ph].sent === 'wait' ? t('sentWait') : t('sentFail')}</p>` : ''}</div>` : '');
    return `<div class="testview"><div class="card"><h2>${tr === 'tox' ? '🧪 ' + t('toxT') : t('testT')}</h2>${T0.pre && !T0.post ? `<p class="hintbar">${t('preDone')}</p>` : ''}
      <div class="scroll"><table class="tbl ttbl"><tr><th></th><th>${t('pre')}${T0.pre ? ' · ' + t('formL').replace(/\{f\}/g, T0.pre.form || 'A') : ''}</th><th>${t('post')}${T0.post ? ' · ' + t('formL').replace(/\{f\}/g, T0.post.form || 'A') : ''}</th><th>${t('gain')}</th></tr>${rows}<tr class="tot"><td>${t('totalAvg')}</td><td><b>${T0.pre ? T0.pre.total : '–'}</b></td><td><b>${T0.post ? T0.post.total : '–'}</b></td><td>${d(T0.pre && T0.pre.total, T0.post && T0.post.total)}</td></tr></table></div>
      <p class="small">${t('scoreHow')}</p>${tr === 'tox' && twBase() ? `<div class="twrow"><span class="small">${t('twAfter')}</span>${twLink('', t('twHome'))}${twLink('teach/', t('twTeach'))}</div>` : ''}<p class="small">${t('sheetD')}</p>${sheet('pre')}${sheet('post')}
      <div class="btnrow"><button class="pri" data-a="home">${t('backHome')}</button></div></div></div>`;
  }
  /* 教師頁:批次驗證與前後測統計 */
  function demoBox() {
    const row = (f) => E.TEST_TRACKS.tox[f].map((id, i) => { const c = E.stage(id).beds[0].c; return `<button data-a="startStage" data-id="demo_${c}">${f}${i + 1} ${T(OC.DX[OC.cases[c].rules.dx.core[0]])}</button>`; }).join('');
    return `<div class="card demo"><h3>🧪 ${t('demoT')}</h3><p class="small">${t('demoD')}</p><div class="btnrow">${row('A')}</div><div class="btnrow">${row('B')}</div></div>`;
  }
  let loaded = '';   // 從後端載回來的成績單文字,只放在記憶體
  function statBox() {
    const B = S.ui.batch; let out = ''; const f1 = (x) => (x == null ? '–' : (Math.round(x * 10) / 10).toFixed(1)); const fp = (p) => (p == null ? '–' : p < 0.001 ? '< 0.001' : p.toFixed(3));
    if (B) { out = `<p><b>${t('stN').replace(/\{n\}/g, B.n).replace(/\{v\}/g, B.valid).replace(/\{x\}/g, B.noId).replace(/\{d\}/g, B.dup)}</b></p>`;
      for (const tr of ['tox', 'gen']) { const K = B.tracks[tr]; if (!K) continue; const st = K.st;
        out += `<h4>${t(tr === 'tox' ? 'stTox' : 'stGen')}</h4><table class="tbl stt"><tr><td>${t('stPairs')}</td><td><b>${K.pairs}</b></td></tr>` + (K.pairs ? `<tr><td>${t('stPre')}</td><td>${f1(st.meanPre)} ± ${f1(st.sdPre)}</td></tr><tr><td>${t('stPost')}</td><td>${f1(st.meanPost)} ± ${f1(st.sdPost)}</td></tr>` : '') +
          (st.t != null ? `<tr><td>${t('stDiff')}</td><td><b>${st.meanDiff >= 0 ? '+' : ''}${f1(st.meanDiff)}</b>(${f1(st.ci[0])} ~ ${f1(st.ci[1])})</td></tr><tr><td>${t('stT')}</td><td>t(${st.df}) = ${st.t.toFixed(2)},p ${st.p < 0.001 ? '' : '= '}${fp(st.p)}</td></tr><tr><td>${t('stDz')}</td><td>${st.dz.toFixed(2)}</td></tr>` : `<tr><td colspan="2" class="small">${t('stFew')}</td></tr>`) +
          (K.pairs >= 2 && st.w && st.w.p != null ? `<tr><td>${t('stW')}</td><td>W+ = ${st.w.wPlus},W− = ${st.w.wMinus},n = ${st.w.n},p ${st.w.p < 0.001 ? '' : '= '}${fp(st.w.p)}${st.w.n < 10 ? `<div class="small">${t('stSmall')}</div>` : ''}</td></tr>` : '') +
          `<tr><td>${t('stForm')}</td><td>A:${f1(K.forms.A.mean)}(n=${K.forms.A.n}) · B:${f1(K.forms.B.mean)}(n=${K.forms.B.n})</td></tr><tr><td>${t('stOrder')}</td><td>A→B:${K.order.A.n ? (K.order.A.meanDiff >= 0 ? '+' : '') + f1(K.order.A.meanDiff) : '–'}(n=${K.order.A.n}) · B→A:${K.order.B.n ? (K.order.B.meanDiff >= 0 ? '+' : '') + f1(K.order.B.meanDiff) : '–'}(n=${K.order.B.n})</td></tr>` +
          (K.lone.length ? `<tr><td>${t('stLone')}</td><td class="small">${esc(K.lone.join('、'))}</td></tr>` : '') + '</table>'; }
      out += `<p class="small">${t('stNote')}</p><div class="scroll"><table class="tbl"><tr><th>ID</th><th></th><th></th><th></th><th>${t('totalAvg')}</th><th></th></tr>${B.rows.map((r) => `<tr><td>${esc(r.who)}</td><td>${r.track === 'tox' ? t('stTox') : r.track === 'gen' ? t('stGen') : esc(r.track)}</td><td>${r.phase ? t(r.phase) : ''}</td><td>${esc(r.form)}</td><td>${r.total == null ? '' : r.total} <span class="small">${r.items.filter((x) => x != null).join(' / ')}</span></td><td>${r.ok ? '✓' : '✗ ' + t('stBad')}</td></tr>`).join('')}</table></div>
        <textarea id="csvout" class="sheetbox" readonly aria-label="${tp('csvBtn')}">${esc(B.csv)}</textarea><div class="btnrow"><button class="pri" data-a="csvSave">${t('csvBtn')}</button><button data-a="csvCopy">${t('csvCopy')}</button></div>`; }
    const load = backendOn() ? `<div class="loadrow"><label>${t('loadL')} <input type="password" id="tkey" autocomplete="off"></label><button data-a="loadSheets">${t('loadBtn')}</button><span class="small">${esc(S.ui.loadMsg || '')}</span></div>` : `<p class="small">${t('loadNone')}</p>`;
    return `<div class="card"><h3>📊 ${t('statT')}</h3><p class="small">${t('statD')}</p>${load}<textarea id="batch" class="sheetbox tall" aria-label="${tp('statT')}" spellcheck="false" placeholder="OCED1.…&#10;OCED1.…">${esc(loaded)}</textarea><div class="btnrow"><button class="pri" data-a="batch">${t('statBtn')}</button></div>${out}</div>`;
  }
  function verifyBox() {
    const v = S.ui.ver; let out = '';
    if (v) { if (v.why === 'format') out = `<p class="warnt">${t('verBad')}:${t('verFmt')}</p>`; else out = `<div class="verres ${v.ok ? 'ok' : 'bad'}"><p><b>${v.ok ? t('verOk') : t('verBad')}</b></p><p class="small">${esc(v.who || '')} · ${v.track === 'tox' ? t('stTox') : v.track === 'gen' ? t('stGen') : ''} · ${t(v.phase === 'post' ? 'post' : 'pre')} · ${t('formL').replace(/\{f\}/g, esc(v.form))} · ${esc(v.at || '')} · ${t('verCode')} <code>${esc(v.code)}</code>:${v.codeOk ? t('match') : t('mismatch')}</p>
      <table class="tbl"><tr><th></th><th>${t('verCl')}</th><th>${t('verRe')}</th><th></th></tr>${v.parts.map((p, i) => `<tr><td>${t('caseN').replace(/\{i\}/g, i + 1)}</td><td>${esc(String(p.claimed))}</td><td>${p.recomputed == null ? '✗ ' + esc(p.err) : p.recomputed + (p.sub ? ' <span class="small">(' + p.sub.join(' / ') + ')</span>' : '')}</td><td>${p.recomputed === p.claimed ? '✓' : '✗'}</td></tr>`).join('')}<tr class="tot"><td>${t('totalAvg')}</td><td>${esc(String(v.claimedTotal))}</td><td>${v.total}</td><td>${v.total === v.claimedTotal ? '✓' : '✗'}</td></tr></table></div>`; }
    return `<div class="card"><h3>${t('verT')}</h3><p class="small">${t('verD')}</p><textarea id="versheet" class="sheetbox" aria-label="${tp('verT')}" spellcheck="false" placeholder="OCED1.…"></textarea><div class="btnrow"><button class="pri" data-a="verify">${t('verBtn')}</button></div>${out}</div>`;
  }

  /* 即時回饋只在練習關開啟;考核與前後測要看的是沒有提示時的表現 */
  const liveFb = () => !!S.shift && S.shift.kind === 'practice';
  const keyTag = (k) => (k && liveFb() ? `<span class="keytag">✨ ${t('keyClue')}</span>` : '');
  function achShelf(newIds) {
    const have = S.ach || {};
    return `<div class="achs">${E.ACH.map((a) => `<div class="ach ${have[a.id] ? 'got' : ''} ${newIds && newIds.includes(a.id) ? 'new' : ''}" title="${esc(Tp(a.d))}"><span class="aic">${have[a.id] ? a.ic : '🔒'}</span><div><b>${T(a.n)}</b><div class="small">${T(a.d)}</div></div></div>`).join('')}</div>`;
  }

  /* ── 床邊 ── */
  function bedCard(enc, c) {
    const sh = S.shift, now = sh.clock; const last = enc.vit[enc.vit.length - 1];
    const live = enc.monitor && !enc.closed ? E.vitalsAt(S, enc, now) : null;
    const v = live || (last && last.v);
    const tt = OC.TTAS[enc.ttas];
    let extra = '';
    if (c.arrive === '119' && c.emt) extra += `<div class="quote emt"><b>${t('emtHo')}</b> ${T(c.emt)}</div>`;
    if (c.deleg && E.stage(sh.stage).senior && enc.status === 'bed' && !enc.closed && !enc.handed) extra += `<div class="btnrow">${sh.deleg && sh.deleg.who === 'senior' ? chip('⏳ ' + t('seniorBusy'), 's2') : `<button class="mini" data-a="deleg" data-what="fam" ${sh.deleg ? 'disabled' : ''}>🧑‍⚕️ ${t('askFam')}</button><button class="mini" data-a="deleg" data-what="phone" ${sh.deleg ? 'disabled' : ''}>📞 ${t('askPhone')}</button>`}</div>`;
    if (c.report) extra += `<div class="quote rep"><b>${t('report')}・${T(c.trainee)}</b> ${T(c.report)}</div>`;
    if (enc.ho && enc.carried) extra += `<div class="quote ho"><b>${t('hoRecv')}</b> ${time(enc.ho.t)} · ${t('hoBy')}:${T(enc.ho.by)}<br>${T(c.sbar)}<br>${enc.ho.esc.map((id) => '▸ ' + T(c.esc.find((e) => e.id === id).t)).join('<br>')}</div>`;
    const said = lastSaid(enc, c);
    const side = enc.status === 'bed' && !enc.left ? `<div class="bedside ${sh.light}"><div class="pt">${OC.portrait(S, enc)}</div><div class="say"><div class="who2">${said ? time(said.t) + ' ' + t('saysNow') : t('cc')}</div>${T(said ? said.p : c.cc)}</div></div>` : '';
    return `<div class="card bedcard">${side}<div class="row"><h2>${bedL(enc.bed)} · ${c.age} ${t('yrs')} ${t(c.sex)}</h2><span class="ttas t${enc.ttas}">${t('ttas')} ${enc.ttas} · ${T(tt[0])}</span></div>
      <div class="kv"><span>${t('cc')}:<b>${T(c.cc)}</b></span></div>
      ${v ? `<div class="vit ${live ? 'live' : ''}">${vitRow(v)}${enc.status === 'bed' && !enc.closed && !enc.handed ? `<button class="mini" data-a="vitals">↻ ${t('revit')} <small>+${E.COST.vitals}′</small></button>${enc.mode !== 'clerk' ? (sh.deleg && sh.deleg.bed === enc.bed ? chip('⏳ ' + t('mateBusy'), 's2') : `<button class="mini" data-a="deleg" ${sh.deleg ? 'disabled' : ''}>🙋 ${t('askMate')} <small>+0′</small></button>`) : ''}` : ''}</div><div class="meta">${live ? t('monitorLive') + ' · ' + time(now) : t('measured') + ' ' + time(last.t) + ' · ' + t('srcL') + ':' + t(last.src) + ' · ' + t('lastKnown')}</div>` : ''}
      <details class="more"><summary>${t('triageInfo')}</summary><div class="kv"><span>${t(c.arrive)}</span><span>${t('triageAt')} ${time(enc.arr)}</span><span>${t('reassessIn')}:${tt[1]} ${t('min')}</span></div><div class="kv"><span>${t('triageWhy')}:${T(enc.up ? c.triage.up.why : c.triage.why)}</span></div></details>${extra}</div>`;
  }
  function lastSaid(enc, c) {
    let b = null; for (const q of c.hx) if (q.s === 'pt' && enc.hx[q.id] != null && (!b || enc.hx[q.id] >= b.t)) b = { t: enc.hx[q.id], p: q.a };
    for (const ev of c.events || []) if (enc.ev[ev.id] != null && (!b || enc.ev[ev.id] >= b.t)) b = { t: enc.ev[ev.id], p: ev.say }; return b;
  }
  /* 固定同事依現況說的一句話:危急時語氣收斂,沒事時才有值班生活的玩笑 */
  function mateLine() {
    const sh = S.shift; const open = sh.beds.filter((e) => e.status === 'bed' && !e.closed && !e.handed);
    const al = open.find((e) => e.alarm); if (al) return [al.bed + ' 床監測器在叫。你先過去,我跟著。', 'Bed ' + al.bed + '\'s monitor is alarming. Go ahead, I\'m right behind you.'];
    if (sh.over) return ['交班時間到了。每一床都交代清楚再走。', 'It\'s handover time. Make sure every bed is accounted for before you go.'];
    if (sh.deleg) return ['我在量 ' + sh.deleg.bed + ' 床,馬上回報。', 'I\'m taking bed ' + sh.deleg.bed + '\'s vitals. Back in a moment.'];
    const res = open.filter((e) => E.pending(S, e, sh.clock).some((p) => p.kind === 'result')).map((e) => e.bed);
    if (res.length) return [res.join('、') + ' 床報告回來了,等你看。', 'Results are back for bed' + (res.length > 1 ? 's ' : ' ') + res.join(', ') + ', waiting on you.'];
    const w = sh.beds.find((e) => e.status === 'waiting'); if (w) return ['候診有新病人,檢傷 ' + w.ttas + ' 級。你手上這床可以先放嗎?', 'New patient waiting, TTAS ' + w.ttas + '. Can you step away from your current bed?'];
    const unowned = E.tasks(S).some((p) => p.owner === 'none'); if (unowned) return ['板上有一筆沒寫誰追,你看一下。', 'There\'s an item on the board with no owner. Have a look.'];
    if (!E.tasks(S).length && open.length) return ['現在都在掌握中。便當趁熱,兩口也好。', 'Everything\'s under control. Eat while it\'s hot, even a couple of bites.'];
    return ['有需要量的、要盯的,說一聲。', 'If you need vitals taken or someone watched, just say the word.'];
  }
  /* 姿姊的下一步提示:只說流程走到哪、該想什麼,不說診斷 */
  const HINT = {
    alarm: ['監測器在響。先看病人:重測生命徵象,再想是什麼變了。', 'The monitor is alarming. See the patient first: recheck vitals, then work out what changed.'],
    result: ['有報告回來了還沒簽收。先看結果:它支持你的想法,還是推翻它?', 'Results are back and unsigned. Read them first: do they support your thinking or overturn it?'],
    reply: ['會診醫師回電了,去看對方怎麼說。', 'The consultant has called back. See what they said.'],
    hx0: ['還沒問診。先問病人:什麼時候開始、是怎麼個不舒服。', 'No history yet. Start with the patient: when it began and what it feels like.'],
    hx1: ['再多問幾題。想想這個主訴最怕漏掉什麼病,針對它去問;病歷和用藥也別忘了。', 'Ask a few more. Think about what you least want to miss with this complaint and ask toward it. Don\'t forget the chart and medications.'],
    pe0: ['問得差不多了,該動手檢查。主訴在哪裡,就先看哪裡。', 'The history is taking shape, so it\'s time to examine. Start where the complaint is.'],
    dd0: ['病史和檢查都有了。把想法寫下來:最可能是什麼?最怕漏掉什麼?下一項要查什麼?', 'You have a history and an exam. Write down your thinking: what is most likely, what can\'t you miss, and what will you check next?'],
    dd0u: ['這床很趕。問到這裡先寫下第一印象:最可能是什麼、最怕漏掉什麼,把不能等的檢查開出去,細節邊等邊補。', 'This one is urgent. Write down your first impression now: most likely, can\'t-miss. Get the tests that can\'t wait ordered, and fill in the details while you wait.'],
    pe1: ['檢查在跑了。趁等結果的時間做理學檢查,主訴在哪裡就先看哪裡。', 'Tests are running. Use the wait to examine the patient, starting where the complaint is.'],
    pe2: ['結果看過了,理學檢查還沒做。主訴在哪裡,就先看哪裡。', 'Results reviewed, but no physical exam yet. Start where the complaint is.'],
    over: ['交班時間到了,這一床不能再開醫囑或會診。到「動向」把現在的判斷寫下來;沒做完的事,寫清楚由誰追。', 'It\'s shift change, so no more orders or consults for this bed. Go to Disposition and record your current assessment; for anything unfinished, name who follows it up.'],
    overRes: ['交班時間到了。已經回來的報告還可以簽收,先看完再去「動向」。', 'It\'s shift change. Results already back can still be signed, so read them first, then go to Disposition.'],
    present: ['鑑別診斷記好了,可以向主治醫師報告。', 'Your differential is recorded. Go and present to the attending.'],
    or0: ['照你寫的「下一項資訊」去開檢查。還不確定的話,回頭補問診或理學檢查。', 'Order the test you named as your next information. If you\'re unsure, go back for more history or exam.'],
    wait: ['檢查在跑了。不想等可以直接跳到這床的結果,或先去看別床。', 'Tests are running. If you\'d rather not wait, skip to this bed\'s result, or see another bed in the meantime.'],
    recheck: ['藥給了,還沒重新評估。重測生命徵象,看有沒有效。', 'Treatment is in but not reassessed. Recheck vitals to see whether it worked.'],
    dd1: ['新結果回來了。你的鑑別診斷要不要改?更新一下。', 'New results are in. Does your differential change? Update it.'],
    tx: ['結果都看過了。這個診斷現在該給什麼治療?要找哪一科?', 'Results reviewed. What treatment does this diagnosis need now, and which service should you call?'],
    dispo: ['該做的差不多了。決定動向,把還沒完成的事寫清楚由誰追,然後提交。', 'Most of the work is done. Decide the disposition, assign an owner for anything unfinished, then submit.'],
  };
  function hintBar(enc) {
    const h = E.nextStep(S, enc); const cur = S.ui.tab === h.tab;
    const btn = h.k === 'wait' || h.k === 'pe1' ? `<button class="${h.k === 'wait' ? 'pri' : ''}" data-a="skipBed">${t('skipBed')}</button>${h.k === 'pe1' && !cur ? `<button data-a="tab" data-tab="pe">${t('hintGo')} →</button>` : ''}` : h.k === "alarm" || h.k === 'recheck' ? `<button data-a="vitals">${t("revitals")} <small>+${E.COST.vitals}′</small></button>` : cur ? '' : `<button data-a="tab" data-tab="${h.tab}">${t('hintGo')} →</button>`;
    return `<div class="nexthint k-${h.k}"><svg viewBox="-34 -84 68 88" class="hintimg" aria-hidden="true">${OC.chibi(0, 0, { role: 'nurse', cap: 'nurse', style: 'bun' })}</svg><div class="hmsg"><b>${T(OC.MATE.n)}</b> ${T(HINT[h.k])}</div>${btn}</div>`;
  }
  function mateCard(line) { return `<div class="mate"><svg viewBox="-34 -84 68 88" class="mateimg">${OC.chibi(0, 0, { role: 'nurse', cap: 'nurse', style: 'bun' })}</svg><div><b>${T(OC.MATE.n)}</b> <span class="small">${T(OC.MATE.role)}</span><div class="mline">${T(line)}</div></div></div>`; }
  function nightOpen() {
    const hos = S.shift.beds.filter((e) => e.carried && e.ho); if (!hos.length) return ['我是今天花班的姿姊,到半夜都在。有事叫我。', 'I\'m Hook, on the swing shift till midnight. Shout if you need me.'];
    return hos.every((e) => e.ho.check.owned) ? ['你白班交代要追的項目我都記在板上了,結果回來我第一個叫你。', 'Everything you handed over from the day shift is on the board. I\'ll call you first when results come back.']
      : ['白班有項目沒寫誰追,我是翻醫囑才看到的。這次我先幫你盯,下次要寫清楚。', 'Something from the day shift had no owner. I only found it by going through the orders. I\'ll keep an eye on it this time; write it down next time.'];
  }
  function introHtml() {
    const sh = S.shift, st = E.stage(sh.stage), night = sh.light === 'night';
    const doc = (x, o) => OC.chibi(x, 150, Object.assign({ role: 'doctor', s: 1.7, style: 'short', hair: '#3b2a22', expr: 'happy', cls: 'bob' }, o || {}));
    const cast = st.carryFrom ? doc(110, { hair: '#6b4a34', style: 'pony', expr: 'ok' }) + '<rect x="153" y="70" width="34" height="44" rx="4" fill="#f4d58d" stroke="#4a3b36" stroke-width="2" class="bob"/>' + doc(232) : st.mode === 'vs' ? doc(120) + OC.chibi(222, 150, { role: 'trainee', s: 1.5, style: 'short', expr: 'worry', cls: 'bob' }) : doc(170);
    return `<div class="intro ${night ? 'night' : 'day'}" data-a="introOff"><div class="icard"><svg viewBox="0 0 340 170" class="iart">${night ? '<path d="M70,22 a26,26 0 1 0 18,46 a22,22 0 1 1 -18,-46z" fill="#ffe08a"/>' : '<circle cx="62" cy="46" r="22" fill="#ffd166"/>'}${cast}</svg>
      <div class="ibadge">${night ? '☾ ' + t('nightShift') : '☀ ' + t('dayShift')} · ${E.fmt(sh.start)}–${E.fmt(sh.end)}</div><h1>${T(st.n)}</h1><p>${T(st.d)}</p>${st.mode === 'full' ? mateCard(nightOpen()) : ''}<p class="small">${t('youAre')}:${T(st.role || OC.RANKS[S.rank])} · ${t('tapHint')}</p>
      <button class="pri big" data-a="introOff">${t('beginShift')}</button></div></div>`;
  }
  /* 紙上演練:像 OSCE 的考生指引。只給進診間前就知道的事(主訴、檢傷、到院生命徵象、119 交班),先寫打算再看病人;不計分 */
  function paperHtml() {
    const enc = E.paperOn(S); if (!enc) return ''; const c = E.caseOf(S, enc), o = E.paperOpts(c), d = enc.draft.paper || {}, v = c.course[0].v;
    const vit = `BP ${v.sbp}/${v.dbp} · HR ${v.hr} · RR ${v.rr} · SpO₂ ${v.spo2}% · ${v.t}°C · GCS ${v.gcs}`;
    return `<div class="intro day"><div class="icard paper"><div class="ibadge">📝 ${t('paperT')}</div><h1>${c.age} ${t('yrs')} ${t(c.sex)} · ${T(c.cc)}</h1><p class="small">${t('paperTask')}</p>
      <div class="stem"><b>${t('paperStem')}</b><p>${t('triage')} ${c.triage.lv}:${T(c.triage.why)}</p><p>${t('paperVit')}:${vit}</p>${c.emt ? `<p>${T(c.emt)}</p>` : ''}</div>
      <label>${t('paperQ1')}</label>${sel('paper.dx', o.dx.map((id) => [id, Tp(OC.DX[id])]), d.dx)}
      <label>${t('paperQ2')}</label>${checks('paper.ords', o.ords.map((id) => [id, T(OC.ORD[id].n)]), d.ords)}
      <label>${t('paperQ3')}</label>${checks('paper.hx', c.hx.map((q) => [q.id, T(q.q)]), d.hx)}
      <button class="pri big" data-a="paperGo">${t('paperGo')}</button> <button data-a="paperSkip">${t('paperSkip')}</button></div></div>`;
  }
  function paperRevHtml(enc, now) {
    const r = E.paperReview(S, enc, now); if (!r) return '';
    const mk = (ok) => `<span class="mk">${ok ? '✓' : '✗'}</span>`;
    const tx = r.tx.map((x) => `<li class="${x.planned ? 'ok' : 'bad'}">${mk(x.planned)}<div>${T(x.l)}<div class="small">${t(x.planned ? 'paperPlanned' : 'paperNot')} · ${t(x.done ? 'paperDid' : 'paperDidnt')}</div></div></li>`).join('');
    const crit = r.crit.map((x) => `<li class="bad">${mk(false)}<div>${T(x.l)}<div class="small">${t('paperCrit')}${x.fix ? ':' + T(x.fix) : ''}</div></div></li>`).join('');
    const keys = r.keys.map((x) => `<li class="${x.planned ? 'ok' : 'bad'}">${mk(x.planned)}<div>${T(x.q)}<div class="small">${t(x.planned ? 'paperPlanned' : 'paperNot')} · ${t(x.asked ? 'paperAsked' : 'paperUnasked')}</div></div></li>`).join('');
    return `<div class="reads paperrev"><h4>📝 ${t('paperRev')} ${chip(t('notGate'), 's1')}</h4><ul class="gl"><li class="${r.dxOk ? 'ok' : 'bad'}">${mk(r.dxOk)}<div>${t('paperDx')}:${r.dx ? T(OC.DX[r.dx]) : '—'}${r.dxOk ? '' : `<div class="small">${t('paperCore')}:${T(OC.DX[r.core])}</div>`}</div></li>${tx}${crit}</ul>${keys ? `<h4>${t('paperKey')}</h4><ul class="gl">${keys}</ul>` : ''}${r.nOrd > 5 ? `<p class="small">${t('paperMany').replace(/\{n\}/g, r.nOrd)}</p>` : ''}</div>`;
  }
  function tabOv(enc, c) {
    const fs = E.findings(S, enc);
    const trend = enc.vit.map((x) => `<tr><td>${E.fmt(x.t)}</td><td>${t(x.src)}</td><td>${x.v.sbp}/${x.v.dbp}</td><td>${x.v.hr}</td><td>${x.v.rr}</td><td>${x.v.spo2}</td><td>${x.v.t}</td><td>${x.v.gcs}</td><td>${x.v.pain}</td></tr>`).join('');
    const ev = E.timeline(S, enc).filter((x) => x.ev).map((x) => `<li>${time(x.t)} ${T([x.zh, x.en])}</li>`).join('');
    return `<h4>${t('trend')}</h4><div class="scroll"><table class="tbl"><tr><th></th><th>${t('srcL')}</th><th>BP</th><th>HR</th><th>RR</th><th>SpO₂</th><th>T</th><th>GCS</th><th>${S.lang === 'en' ? 'Pain' : '痛'}</th></tr>${trend}</table></div>
      ${ev ? `<h4>${t('timeline')}</h4><ul class="plain">${ev}</ul>` : ''}
      <h4>${t('data')}</h4>${fs.length ? fs.map((f) => `<div class="find ${f.abn ? 'abn' : ''}"><b>${T(f.label)}</b>:${T(f.text)}${metaLine(f)}</div>`).join('') : `<p class="small">${t('noData')}</p>`}`;
  }
  /* Grok 自由問診(js/grok.js):有金鑰或後端代理才出現輸入框;沒有時只顯示一行設定入口。前後測不提供 */
  let grokBusy = null;
  function grokBox(enc, c) {
    const Gk = OC.Grok; if (!Gk || S.shift.kind === 'test') return '';
    const SPK = { pt: '🧑', fam: '👪', emt: '🚑' };
    const log = (enc.draft.chat || []).slice(-6).map((m) => { const q = m.id && c.hx.find((x) => x.id === m.id);
      return `<div class="gchat"><div class="gq">${esc(m.q)}</div>${q ? `<div class="ga">${SPK[q.s] || '🧑'} ${T(q.a)}</div>` : `<div class="ga">🧑 ${t('gkUnsure')} <small class="na">(${t('gkNoMatch')})</small></div>`}</div>`; }).join('')
      + (grokBusy && grokBusy.bed === enc.bed ? `<div class="gchat"><div class="gq">${esc(grokBusy.q)}</div><div class="ga na">${t('gkBusy')}</div></div>` : '');
    const proxy = !!Gk.cfg().proxy;
    if (!proxy && (!Gk.ready() || S.ui.grokSet)) {
      if (!S.ui.grokSet) return `<p class="small grokoff"><button class="link" data-a="grokSet">🤖 ${t('gkTitle')}</button></p>`;
      return `<div class="grok"><h4>${t('gkTitle')}</h4><label for="grokkey">${t('gkKeyL')}</label><div class="grow"><input id="grokkey" type="password" autocomplete="off" spellcheck="false" placeholder="xai-…"><button class="pri" data-a="grokKey">${t('gkSave')}</button>${Gk.getKey() ? `<button data-a="grokKey" data-clear="1">${t('gkClear')}</button>` : ''}</div><p class="small">${t('gkKeyNote')}</p></div>`;
    }
    const dis = grokBusy ? 'disabled' : '';
    return `<div class="grok"><h4>${t('gkTitle')}</h4>${log}<div class="grow"><input id="grokq" maxlength="${Gk.MAXQ}" autocomplete="off" aria-label="${tp('gkPh')}" placeholder="${tp('gkPh')}" value="${esc(S.ui.grokDraft || '')}" ${dis}><button class="pri" data-a="grokAsk" ${dis}>${grokBusy ? t('gkBusy') : t('gkSend')} <small>+${E.COST.ask}′</small></button></div><p class="small">${t('gkNote')}${proxy ? '' : ` <button class="link" data-a="grokSet">${t('gkSet')}</button>`}</p></div>`;
  }
  function tabHx(enc, c) {
    const now = S.shift.clock; const groups = {};
    for (const q of c.hx) (groups[q.s] = groups[q.s] || []).push(q);
    return grokBox(enc, c) + Object.keys(groups).map((s) => {
      const qs = groups[s]; const avail = qs.filter((q) => enc.hx[q.id] != null || E.P(enc, q.w, now)); const hidden = qs.length - avail.length;
      return `<h4>${T(OC.SRC[s])}</h4>` + avail.map((q) => enc.hx[q.id] != null
        ? `<div class="qa ${enc.hx[q.id] >= tPrev ? 'fresh' : ''}"><div class="q">${T(q.q)} ${keyTag(q.k)}</div><div class="a">${T(q.a)}</div>${metaLine({ src: q.s, t: enc.hx[q.id], imp: q.imp })}</div>`
        : `<button class="ask" data-a="ask" data-id="${q.id}">${T(q.q)} <small>+${E.COST.ask}′</small></button>`).join('') + (hidden ? `<p class="small na">${t('unavailable')}</p>` : '');
    }).join('');
  }
  function tabPe(enc, c) {
    return Object.keys(OC.PE).map((id) => {
      const l = enc.pe[id]; const d = OC.PE[id];
      if (!l) return `<div class="perow"><div><b>${T(d.n)}</b><div class="small na">${t('notEval')}</div></div><button data-a="exam" data-id="${id}">${t('examine')} <small>+${E.COST.exam}′</small></button></div>`;
      const vid = E.peVis(enc, id);
      if (vid && !(enc.reads || {})['pe:' + id]) return `<div class="perow"><div><b>${T(d.n)}</b><div class="find abn">${t('seeLesion')}</div></div><button class="pri" data-a="view" data-pe="${id}">${t('readImg')}</button></div>`;
      const txt = (x) => { const f = x.i >= 0 ? c.pe[id][x.i] : null; return { f: f ? f.f : d.nl, abn: f && f.abn, imp: f && f.imp, k: f && f.k }; };
      const last = l[l.length - 1], L = txt(last);
      const hist = l.slice(0, -1).map((x) => `<div class="small">${t('prev')} ${time(x.t)}:${T(txt(x).f)}</div>`).join('');
      return `<div class="perow"><div><b>${T(d.n)}</b><div class="find ${L.abn ? 'abn' : ''} ${last.t >= tPrev ? 'fresh' : ''}">${T(L.f)} ${keyTag(L.k)}${metaLine({ src: 'pe', t: last.t, imp: L.imp })}</div>${hist}${vid ? `<button class="mini" data-a="view" data-pe="${id}">🔍 ${t('viewImg')}</button>` : ''}</div><button data-a="exam" data-id="${id}">${t('reexam')} <small>+${E.COST.exam}′</small></button></div>`;
    }).join('');
  }
  const dxOpts = (c) => c.dxOpts.map((d) => [d, Tp(OC.DX[d])]);
  function tabDd(enc, c) {
    const d = (enc.draft.dd = enc.draft.dd || {}); const fs = E.findings(S, enc);
    const fopts = fs.map((f) => [f.fid, T(f.label) + ':' + T(f.text)]);
    const tests = Object.keys(OC.ORD).filter((id) => !['tx', 'mon'].includes(OC.ORD[id].k)).map((id) => [id, Tp(OC.ORD[id].n)]).concat([['serial', tp('serialExam')]]);
    const hist = enc.ddx.slice().reverse().map((x) => `<div class="rev">${time(x.t)} <b>${T(OC.DX[x.working])}</b>${(x.danger || []).length ? ' · ' + t('danger') + ':' + x.danger.map((k) => T(OC.DX[k])).join('、') : ''}${x.next ? ' · ' + t('nextInfo') + ':' + (OC.ORD[x.next] ? T(OC.ORD[x.next].n) : t('serialExam')) : ''}${x.reason ? `<div class="small">${t('reason')}:${esc(x.reason)}</div>` : ''}${x.next && c.nextOk ? `<div class="small hint">${c.nextOk.includes(x.next) ? t('nextGood') : t('nextMeh')}</div>` : ''}</div>`).join('');
    return `${fs.length ? '' : `<p class="hintbar">${t('ddFirst')}</p>`}<label>${t('working')}${sel('dd.working', dxOpts(c), d.working)}</label>
      <label>${t('danger')}</label>${checks('dd.danger', c.dxOpts.map((k) => [k, T(OC.DX[k])]), d.danger)}
      <label>${t('nextInfo')}${sel('dd.next', tests, d.next)}</label>
      <details class="more"><summary>${t('ddMore')}</summary><label>${t('support')}</label>${fopts.length ? checks('dd.sup', fopts, d.sup) : `<p class="small">${t('noData')}</p>`}
      <label>${t('against')}</label>${fopts.length ? checks('dd.ag', fopts, d.ag) : ''}
      <label>${t('reason')}<input type="text" data-d="dd.reason" value="${esc(d.reason || '')}"></label></details>
      <div class="btnrow"><button class="pri" data-a="ddx">${t('saveDdx')} <small>+${E.COST.ddx}′</small></button>${enc.ddx.length && enc.mode !== 'clerk' ? `<button data-a="tab" data-tab="or">${t('toOrders')} →</button>` : ''}</div>
      ${hist ? `<h4>${t('ddxHist')}</h4>${hist}` : ''}`;
  }
  function orderRow(enc, o) {
    const d = OC.ORD[o.id]; const tx = d.k === 'tx' || d.k === 'mon';
    const stTxt = o.st === 3 ? (tx ? t('given') : t('s3')) : t('s' + o.st);
    let res = '';
    if (o.st === 3 && !tx) { const r = E.resultOf(enc, o); const vid = E.visOf(enc, o);
      res = o.seen ? `<div class="find ${r.abn ? 'abn' : ''} ${o.tSeen != null && o.tSeen >= tPrev ? 'fresh' : ''}">${T(r.text)} ${keyTag(r.k)}${metaLine({ src: 'res', t: o.tRes, imp: r.imp })}</div>${vid ? `<button class="mini" data-a="view" data-uid="${o.uid}">🔍 ${t('viewImg')}</button>` : ''}`
        : vid ? `<button class="pri" data-a="view" data-uid="${o.uid}">${t('readImg')} <small>+${E.COST.see}′</small></button>` : `<button class="pri" data-a="see" data-uid="${o.uid}">${t('ack')} <small>+${E.COST.see}′</small></button>`; }
    else if (o.st < 3) res = `<span class="small">${t('eta')} ${E.fmt(tx ? o.tDo : o.tRes)}</span> ${S.shift.over || enc.closed ? '' : `<button class="mini" data-a="skip" data-uid="${o.uid}">${t('skipRes')}</button>`}`;
    return `<div class="ord st${o.st}"><div class="row"><b>${T(d.n)}</b>${chip(stTxt, 's' + o.st)}</div><div class="steps">${[0, 1, 2, 3].map((i) => `<i class="${o.st >= i ? 'on' : ''}"></i>`).join('')}</div><div class="meta">${t('s0')} ${time(o.t0)} · ${t('owner')}:${T(OWN[o.owner] || OWN.me)}</div>${res}</div>`;
  }
  function tabOr(enc, c) {
    const list = enc.orders.slice().reverse().map((o) => orderRow(enc, o)).join('');
    const og = S.ui.og || (S.ui.og = { bed: 1, ecg: 1 });
    const cat = OC.ORD_GROUPS.map(([k, n]) => { const ids = Object.keys(OC.ORD).filter((id) => OC.ORD[id].k === k); return `<div class="og ${og[k] ? 'open' : ''}"><button class="ogh" data-a="og" data-k="${k}" aria-expanded="${!!og[k]}"><span>${T(n)} <small>${ids.length}</small></span><i>${og[k] ? '−' : '+'}</i></button>${og[k] ? `<div class="cat">${ids.map((id) => `<button data-a="order" data-id="${id}" title="${OC.ORD[id].dose ? esc(tp('doseNote') + ': ' + Tp(OC.ORD[id].dose)) : ''}">${T(OC.ORD[id].n)}${OC.ORD[id].dose ? ' <small class="dose">℞</small>' : ''}</button>`).join('')}</div>` : ''}</div>`; }).join('');
    return `<h4>${t('orders')}</h4>${list || `<p class="small">${t('noOrders')}</p>`}<h4>${t('addOrder')} <small>+${E.COST.order}′</small></h4>${cat}<p class="small">℞ = ${t('doseNote')}</p>`;
  }
  function consultList(enc, withBed) {
    return enc.consults.map((q, i) => { const r = E.consultReply(enc, q); return `<div class="ord"><div class="row"><b>${withBed ? bedL(enc.bed) + ' · ' : ''}${T(OC.SVC[q.svc])}</b>${chip(T(OC.URG[q.urg][0]), 'urg')}</div><div class="meta">${time(q.t0)} · ${t('owner')}:${T(OWN[q.owner] || OWN.me)}</div>${r ? `<div class="quote">${t('reply')} ${time(q.tGot)}:${T(r)}</div>` : `<span class="small">${t('waitingReply')} · ${t('eta')} ${E.fmt(q.tRes)}</span> ${S.shift.over ? '' : `<button class="mini" data-a="skip" data-ci="${i}" data-bed="${enc.bed}">${t('skipReply')}</button>`}`}</div>`; }).join('');
  }
  function tabCo(enc, c) {
    const d = (enc.draft.co = enc.draft.co || { urg: 'urgent', specific: '1' });
    return `<label>${t('svc')}${sel('co.svc', Object.keys(OC.SVC).map((k) => [k, Tp(OC.SVC[k])]), d.svc)}</label>
      <label>${t('urg')}${sel('co.urg', Object.keys(OC.URG).map((k) => [k, Tp(OC.URG[k][0])]), d.urg)}</label>
      <label>${t('question')}</label><div class="checks"><label class="ck"><input type="radio" name="cq" data-d="co.specific" data-v="1" ${d.specific === '1' ? 'checked' : ''}><span>${t('qSbar')}<div class="small">${T(c.sbar)}</div></span></label><label class="ck"><input type="radio" name="cq" data-d="co.specific" data-v="0" ${d.specific === '0' ? 'checked' : ''}><span>${t('qVague')}</span></label></div>
      <div class="btnrow"><button class="pri" data-a="consult">${t('call')} <small>+${E.COST.consult}′</small></button></div><p class="small">${t('followUp')}</p>
      <h4>${t('co')}</h4>${consultList(enc) || `<p class="small">${t('noConsult')}</p>`}`;
  }
  function pendingForm(enc, path, owners, final) {
    let pend = E.pending(S, enc, S.shift.clock); const d0 = getPath(enc.draft, path) || {}; const d = Object.assign({}, d0); let warn = '';
    for (const p of pend) if (p.alt && !(d[p.key] && d[p.key].owner) && d[p.alt]) d[p.key] = d[p.alt];   // 填過之後狀態變了(執行中 → 結果回來):沿用原本填的
    if (final) { // 最終處置:待簽收的結果要先簽收,不是指定別人去看;治療後再評估也由自己完成
      const nres = pend.filter((p) => p.kind === 'result').length; if (nres) warn = `<p class="hintbar">${t('unseenWarn').replace(/\{n\}/g, nres)} <button data-a="tab" data-tab="or">${t('hintGo')} →</button></p>`;
      pend = pend.filter((p) => p.kind === 'order' || (p.kind === 'consult' && p.st < 3));
    }
    if (!pend.length) return `${warn}<p class="small">${t('noPending')}</p>`; if (final) warn += `<p class="small">${t('pendOnly')}</p>`;
    const whens = [['res', tp('whenRes')], ['15', tp('when15')], ['30', tp('when30')], ['60', tp('when60')]];
    const def = owners[0]; const sum = t('pendDef').replace(/\{n\}/g, pend.length).replace(/\{o\}/g, esc(S.lang === 'en' ? OWN[def][1] : OWN[def][0]));
    return warn + `<details class="more pendbox"><summary>${sum}</summary>` + pend.map((p) => `<div class="pend"><div><b>${T(p.n)}</b> ${chip(p.kind === 'result' ? t('result') : p.kind === 'recheck' ? t('recheckDue') : p.kind === 'consult' ? t('waitingReply') : t('s' + p.st), 's' + p.st)}</div><div class="row">${sel(path + '.' + p.key + '.owner', owners.map((k) => [k, Tp(OWN[k])]), (d[p.key] || {}).owner || def, `aria-label="${esc(Tp(p.n) + (S.lang === 'en' ? ': ' : ':') + tp('owner'))}"`)}${sel(path + '.' + p.key + '.when', whens, (d[p.key] || {}).when || 'res', `aria-label="${esc(Tp(p.n) + (S.lang === 'en' ? ': ' : ':') + tp('fuWhen'))}"`)}</div></div>`).join('') + '</details>';
  }
  function tabDp(enc, c) {
    const sh = S.shift; const st = E.stage(sh.stage);
    if (enc.mode === 'clerk') {
      const d = (enc.draft.sub = enc.draft.sub || {}); const fs = E.findings(S, enc);
      return `<label>${t('keysQ')}</label>${fs.length ? checks('sub.keys', fs.map((f) => [f.fid, T(f.label) + ':' + T(f.text)]), d.keys) : `<p class="small">${t('noData')}</p>`}
        <label>${t('working')}${sel('sub.working', dxOpts(c), d.working)}</label><label>${t('danger')}</label>${checks('sub.danger', c.dxOpts.map((k) => [k, T(OC.DX[k])]), d.danger)}
        <label>${t('nextQ')}</label><div class="checks">${c.nextOpts.map((o) => `<label class="ck"><input type="radio" name="nx" data-d="sub.next" data-v="${o.id}" ${d.next === o.id ? 'checked' : ''}><span>${T(o.t)}</span></label>`).join('')}</div>
        <div class="btnrow"><button class="pri big" data-a="submit">${t('present')}</button></div>`;
    }
    const mode = enc.carry ? (enc.draft.hoMode || (sh.over ? 'shift' : 'final')) : 'final';
    const toggle = enc.carry ? `<div class="seg"><button class="${mode === 'final' ? 'on' : ''}" data-a="hoMode" data-m="final">${t('final')}</button><button class="${mode === 'shift' ? 'on' : ''}" data-a="hoMode" data-m="shift">${t('shiftHo')} → ${E.fmt(sh.end)}</button></div>` : '';
    const escBox = c.esc ? `<label>${t('escQ')}</label>${checks((mode === 'shift' ? 'ho' : 'sub') + '.esc', c.esc.map((e) => [e.id, T(e.t)]), (enc.draft[mode === 'shift' ? 'ho' : 'sub'] || {}).esc)}` : '';
    if (mode === 'shift') {
      enc.draft.ho = enc.draft.ho || {};
      const left = sh.end - sh.clock;
      return `${toggle}${left > 5 ? `<p class="hintbar">${t('earlyHo').replace(/\{m\}/g, left)}</p>` : ''}<p class="small">${t('carryNote')}</p><div class="quote">${T(c.sbar)}</div>${c.hoq ? `<label>${T(c.hoq.t)}</label><div class="checks">${c.hoq.opts.map((o) => `<label class="ck"><input type="radio" name="hq" data-d="ho.q" data-v="${o.id}" ${(enc.draft.ho || {}).q === o.id ? 'checked' : ''}><span>${T(o.t)}</span></label>`).join('')}</div>` : ''}<label>${t('pendingItems')}</label>${pendingForm(enc, 'ho.items', ['night_md', 'night_rn', 'none'])}${escBox}<div class="btnrow"><button class="pri big" data-a="handover">${t('doHandover')}</button></div>`;
    }
    const d = (enc.draft.sub = enc.draft.sub || {}); const q = E.caseOf(S, enc).rules.dx.q;
    const dw = d.dispo ? OC.DISPO[d.dispo].wait : null;
    return `${toggle}<label>${t('working')}${sel('sub.working', dxOpts(c), d.working)}</label><label>${t('danger')}</label>${checks('sub.danger', c.dxOpts.map((k) => [k, T(OC.DX[k])]), d.danger)}
      ${q ? `<label>${T(q.t)}</label><div class="checks">${q.opts.map((o) => `<label class="ck"><input type="radio" name="qq" data-d="sub.q" data-v="${o.id}" ${d.q === o.id ? 'checked' : ''}><span>${T(o.t)}</span></label>`).join('')}</div>` : ''}
      <label>${t('respQ')}${sel('sub.resp', Object.keys(OC.RESP).map((k) => [k, Tp(OC.RESP[k])]), d.resp)}</label>
      <label>${t('dispoQ')}${sel('sub.dispo', Object.keys(OC.DISPO).map((k) => [k, Tp(OC.DISPO[k].n)]), d.dispo, 'data-rr="1"')}</label>
      ${dw != null ? `<p class="small">${t('dispoNote')} ${t('waitBed')} ${dw} ${t('min')} → ${t('leaves')} ≈ ${E.fmt(sh.clock + dw)}</p>` : ''}
      <label>${t('pendingItems')}</label>${pendingForm(enc, 'sub.items', ['team', 'next_md', 'rn', 'none'], true)}${escBox}
      <div class="btnrow"><button class="pri big" data-a="submit">${t('submit')}</button></div>`;
  }
  /* ── 引導視窗:直接把這一步要選的東西跳出來。開著時,選項只放在視窗裡(床邊面板那一格會顯示提示),避免同一組欄位出現兩份 ── */
  let confPending = false;
  let viewWas = null;   // 影像視窗開著時記住是哪一張,關掉後把鍵盤焦點還給原本的按鈕
  let gp = null, guideWas = false;   // guideWas:上一次重繪時視窗已經開著,就不要再播一次滑入動畫
  const guideOn = () => !!S.ui.guide && !!S.shift;
  const inTest = () => !!S.shift && S.shift.kind === 'test';
  function guideHtml() {
    if (!gp || !guideOn()) return ''; const enc = gp.enc; const nurse = `<svg viewBox="-34 -84 68 88" class="hintimg" aria-hidden="true">${OC.chibi(0, 0, { role: 'nurse', cap: 'nurse', style: 'bun' })}</svg>`;
    const never = `<label class="ck gnever"><input type="checkbox" data-a="guideNever" ${S.guideOff ? 'checked' : ''}><span>${t('guideNever')}</span></label>`;
    if (gp.take) return `<div class="guide ${guideWas ? 'still' : ''}" data-a="guideOff"><div class="gsheet" data-a="noop" role="dialog" aria-modal="true"><div class="ghead">${nurse}<div class="gmsg"><b>${T(OC.MATE.n)}</b> ${t('guideTake')}<div class="small">${bedL(enc.bed)}</div></div><button class="vx" data-a="guideOff" aria-label="${tp('guideClose')}">✕</button></div>
      <div class="gfoot"><span></span><button class="pri big" data-a="take" data-bed="${enc.bed}">${t('take')} ${S.shift.over ? '' : `<small>+${E.COST.take}′</small>`}</button></div>${never}</div></div>`;
    const h = inTest() ? null : E.nextStep(S, enc); const msg = h && h.tab === gp.tab ? T(HINT[h.k]) : '';   /* 測驗不給提示 */
    return `<div class="guide ${guideWas ? 'still' : ''}" data-a="guideOff"><div class="gsheet" data-a="noop" role="dialog" aria-modal="true">
      <div class="ghead">${nurse}<div class="gmsg"><div class="gstep">${bedL(enc.bed)} · ${t('stepOf').replace(/\{i\}/g, gp.fi + 1).replace(/\{n\}/g, gp.n)} · <b>${gp.tabLabel}</b></div>${msg ? `<div><b>${T(OC.MATE.n)}</b> ${msg}</div>` : inTest() ? `<div class="small">${t('guideTestNote')}</div>` : ''}</div><button class="vx" data-a="guideOff" aria-label="${tp('guideClose')}">✕</button></div>
      <div class="gbody">${gp.body}</div>
      <div class="gfoot">${gp.prevTab ? `<button data-a="tab" data-tab="${gp.prevTab}">← ${t('stepPrev')}</button>` : '<span></span>'}${inTest() ? `<button data-a="skip" ${S.shift.over ? 'disabled' : ''}>${t('skipNext')}</button>` : `<button data-a="autoNav">${t('guideNextDec')}</button>`}${gp.nextTab ? `<button class="pri" data-a="stepNext">${gp.nextLabel} →</button>` : '<span></span>'}</div>${never}</div></div>`;
  }
  function bedPanel(n) {
    const sh = S.shift; const enc = E.bed(S, n);
    if (!enc || enc.status === 'incoming' || enc.left) return `<div class="card"><h2>${bedL(n)}</h2><p>${enc && enc.left ? t('left') : t('emptyBed')}</p></div>`;
    const c = OC.cases[enc.caseId];
    if (enc.status === 'waiting' && guideOn()) gp = { enc, take: 1 };
    if (enc.status === 'waiting') return `${bedCard(enc, c)}<div class="btnrow"><button class="pri big" data-a="take" data-bed="${n}">${t('take')} ${S.shift.over ? '' : `<small>+${E.COST.take}′</small>`}</button></div>`;
    if (enc.closed) return `${bedCard(enc, c)}<div class="card ok"><p>${t('submitted')}</p>${enc.dispo ? `<p>${T(OC.DISPO[enc.dispo.type].n)} · ${t('decided')} ${time(enc.dispo.t)} → ${t('leaves')} ${time(enc.dispo.tOut)} · ${chip(enc.left ? t('left') : t('boarding'), enc.left ? 'ok' : 's1')}</p>` : ''}</div>`;
    if (enc.handed) return `${bedCard(enc, c)}<div class="card ok"><p>${t('handedMsg')}</p>${sh.over ? '' : `<p class="small">${t('takebackNote')}</p><div class="btnrow"><button data-a="takeback">↩ ${t('takeback')}</button></div>`}</div>`;
    const clerk = enc.mode === 'clerk';
    const tabs = clerk ? ['hx', 'pe', 'dd', 'dp', 'ov'] : ['hx', 'pe', 'dd', 'or', 'co', 'dp', 'ov'];
    let tab = S.ui.tab; if (!tabs.includes(tab)) tab = S.ui.tab = 'hx';
    const stepN = clerk ? { hx: 1, pe: 2, dd: 3, dp: 4 } : { hx: 1, pe: 2, dd: 3, or: 4, co: 5, dp: 6 };
    // 像考試一題接一題:每個分頁底下有「下一步」,照 問診 → 理學檢查 → 鑑別診斷 → 檢查與治療 → 會診 → 動向 的順序走
    const flow = STEPS(clerk), fi = flow.indexOf(tab); const nextTab = fi >= 0 && fi < flow.length - 1 ? flow[fi + 1] : null, prevTab = fi > 0 ? flow[fi - 1] : null;
    const label = (k) => (k === 'dp' && clerk ? t('present') : t(k));
    const stepnav = fi < 0 ? '' : `<div class="stepnav">${prevTab ? `<button data-a="tab" data-tab="${prevTab}">← ${t('stepPrev')}</button>` : '<span></span>'}<span class="small">${t('stepOf').replace(/\{i\}/g, fi + 1).replace(/\{n\}/g, flow.length)}</span>${nextTab ? `<button class="pri" data-a="stepNext">${t('nx_' + tab)}:${label(nextTab)} →</button>` : '<span></span>'}</div>`;
    const did = { hx: Object.keys(enc.hx).length, pe: Object.keys(enc.pe).length, dd: enc.ddx.length, or: enc.orders.filter((o) => !o.pre).length };
    const pend = E.pending(S, enc, sh.clock); const nres = pend.filter((p) => p.kind === 'result').length; const nco = enc.consults.filter((q) => q.ri != null && !q.seen).length;
    const body = { ov: tabOv, hx: tabHx, pe: tabPe, dd: tabDd, or: tabOr, co: tabCo, dp: tabDp }[tab](enc, c);
    if (tab === 'co') enc.consults.forEach((q) => { if (q.ri != null) q.seen = true; });
    const nKey = liveFb() ? E.findings(S, enc).filter((f) => f.k).length : 0;
    const inGuide = guideOn() && fi >= 0; if (inGuide) gp = { enc, tab, fi, n: flow.length, body, prevTab, nextTab, nextLabel: nextTab ? t('nx_' + tab) + ':' + label(nextTab) : '', tabLabel: label(tab) };
    return `${bedCard(enc, c)}${sh.kind === 'test' ? '' : hintBar(enc)}${nKey ? `<div class="keybar">✨ ${t('keyN')} <b>${nKey}</b></div>` : ''}<div class="tabs" role="tablist">${tabs.map((k) => `<button role="tab" class="${k === tab ? 'on' : ''}" data-a="tab" data-tab="${k}">${stepN[k] ? `<span class="stepn ${did[k] ? 'did' : ''}">${stepN[k]}</span>` : ''}${k === 'dp' && clerk ? t('present') : t(k)}${k === 'or' && nres ? `<i class="dot">${nres}</i>` : ''}${k === 'co' && nco ? `<i class="dot">${nco}</i>` : ''}</button>`).join('')}</div>${inGuide ? `<div class="tabbody guided"><p class="small">${t('guideOpen')}</p></div>` : `<div class="tabbody">${body}</div>${stepnav}`}`;
  }
  function stationPanel() {
    const sh = S.shift; const tasks = E.tasks(S); const waiting = sh.beds.filter((e) => e.status === 'waiting');
    const open = sh.beds.filter((e) => !e.closed && !e.handed && e.status !== 'incoming');
    const kindTxt = (p) => (p.kind === 'result' ? t('result') : p.kind === 'recheck' ? t('recheckDue') : p.kind === 'consult' ? (p.st === 3 ? t('reply') : t('waitingReply')) : t('s' + p.st));
    const rows = tasks.map((p) => `<tr class="${p.owner === 'none' ? 'warnrow' : ''}"><td>${p.bed}</td><td>${T(p.n)}</td><td>${kindTxt(p)}</td><td>${p.owner === 'none' ? '⚠ ' + t('unowned') : T(OWN[p.owner] || OWN.me)}</td><td>${E.fmt(p.due)}</td><td><button data-a="sel" data-sel="bed:${p.bed}" data-tab="${p.kind === 'consult' ? 'co' : p.kind === 'recheck' ? 'ov' : 'or'}">${t('go')}</button></td></tr>`).join('');
    const hos = sh.beds.filter((e) => e.carried && e.ho).map((e) => { const c = OC.cases[e.caseId]; return `<div class="quote ho"><b>${bedL(e.bed)}</b> · ${time(e.ho.t)} · ${t('hoBy')}:${T(e.ho.by)}<br>${T(c.sbar)}<br>${e.ho.esc.map((id) => '▸ ' + T(c.esc.find((x) => x.id === id).t)).join('<br>')}${e.ho.check.owned ? '' : `<div class="small warnt">⚠ ${t('hoNoOwner')}</div>`}</div>`; }).join('');
    const inbox = sh.inbox.slice().reverse().slice(0, 14).map((m) => `<li class="k-${m.k}">${time(m.t)} ${T([m.zh, m.en])}</li>`).join('');
    return `<div class="card"><h2>${t('station')}</h2><p class="small">${t('youAre')}:${T(E.stage(sh.stage).role || OC.RANKS[S.rank])}</p>${sh.mode === 'full' ? mateCard(mateLine()) : ''}
      ${waiting.length ? `<h4>${t('waitingPts')}</h4>${waiting.map((e) => { const c = OC.cases[e.caseId]; return `<div class="pend"><div><span class="ttas t${e.ttas}">T${e.ttas}</span> ${c.age} ${t('yrs')} ${t(c.sex)} · ${T(c.cc)} · ${t('triageAt')} ${time(e.arr)}</div><button class="pri" data-a="take" data-bed="${e.bed}">${t('take')} → ${bedL(e.bed)}</button></div>`; }).join('')}` : ''}
      ${hos ? `<h4>${t('hoRecv')}</h4>${hos}` : ''}
      <h4>${t('tasks')}</h4>${rows ? `<div class="scroll"><table class="tbl"><tr><th>${t('bed')}</th><th>${t('item')}</th><th>${t('state')}</th><th>${t('owner')}</th><th>${t('due')}</th><th></th></tr>${rows}</table></div>` : `<p class="small">${t('noTasks')}</p>`}
      <div class="btnrow">${E.canFinish(S) ? `<button class="pri big" data-a="finish">${t('endShift')}</button>` : `<span class="small">${t('openBeds')}:${open.map((e) => e.bed).join('、') || '—'}</span>`}</div>
      <h4>${t('inbox')}</h4><ul class="plain inbox">${inbox}</ul></div>`;
  }
  function phonePanel() {
    const sh = S.shift; const all = sh.beds.map((e) => consultList(e, true)).join('');
    sh.beds.forEach((e) => e.consults.forEach((q) => { if (q.ri != null) q.seen = true; }));
    return `<div class="card"><h2>${t('phone')}</h2><p class="small">${t('followUp')}</p><h4>${t('allConsults')}</h4>${all || `<p class="small">${t('noConsult')}</p>`}
      <div class="btnrow">${sh.beds.filter((e) => e.status === 'bed' && !e.closed && !e.handed && e.mode !== 'clerk').map((e) => `<button data-a="sel" data-sel="bed:${e.bed}" data-tab="co">${bedL(e.bed)}:${t('call')}</button>`).join('')}</div></div>`;
  }
  function viewerHtml() {
    const vw = S.ui.view; if (!vw || !S.shift) { lastView = null; return ''; } const still = lastView === JSON.stringify(vw) ? 'still' : ''; lastView = JSON.stringify(vw); const enc = E.bed(S, vw.bed); if (!enc) return ''; const c = OC.cases[enc.caseId];
    let vid, key, done, pick, ok, title, rep, imp, tm, abn, hr;
    if (vw.uid != null) { const o = enc.orders.find((x) => x.uid === vw.uid); if (!o) return ''; vid = E.visOf(enc, o); key = 'o' + o.uid; done = o.seen; pick = o.read; ok = o.readOk; title = OC.ORD[o.id].n; const r = E.resultOf(enc, o); rep = r.text; imp = r.imp; abn = r.abn; tm = o.tRes; hr = o.ri >= 0 ? c.res[o.id][o.ri].vhr : 0; }
    else { vid = E.peVis(enc, vw.pe); if (!vid) return ''; key = 'pe:' + vw.pe; const rd = (enc.reads || {})[key]; done = !!rd; pick = rd && rd.pick; ok = rd && rd.ok; title = OC.PE[vw.pe].n; const l = enc.pe[vw.pe], last = l[l.length - 1], f = c.pe[vw.pe][last.i]; rep = f.f; imp = f.imp; abn = f.abn; tm = last.t; }
    if (!vid) return ''; const V = OC.VIS[vid];
    const opts = OC.visOptions(vid, key).map((k) => (done ? `<div class="vopt ${k === V.ans ? 'right' : k === pick ? 'wrong' : ''}"><i>${k === V.ans ? '✓' : k === pick ? '✗' : ''}</i>${T(OC.VLAB[k])}</div>` : `<button class="vopt" data-a="read" data-pick="${k}">${T(OC.VLAB[k])}</button>`)).join('');
    return `<div class="viewer ${still}" data-a="viewOff"><div class="vcard k-${V.kind}" data-a="noop" role="dialog" aria-modal="true" tabindex="-1" aria-label="${esc(Tp(OC.VKIND[V.kind]) + ' · ' + Tp(title))}">
      <div class="vhead"><span class="vkind">${T(OC.VKIND[V.kind])}</span><b>${bedL(enc.bed)} · ${T(title)}</b><span class="tm">${E.fmt(tm)}</span><button class="vx" data-a="viewOff" aria-label="${tp('close')}">✕</button></div>
      <div class="vimg" data-a="vzoom" role="button" tabindex="0" aria-label="${esc(tp('vzoom'))}" title="${esc(tp('vzoom'))}">${V.draw(!!done, hr)}</div><p class="small vzhint">${t('vzoom')}</p>
      <div class="vbody">${done ? `${pick ? `<p class="vres ${ok ? 'ok' : 'bad'}">${ok ? '✓ ' + t('readOk') : '✗ ' + t('readNo')}</p><div class="vopts">${opts}</div>` : ''}
        <div class="find ${abn ? 'abn' : ''}"><b>${t(vw.uid != null ? 'formal' : 'finding')}</b>:${T(rep)}${imp ? `<div class="meta">${t('impact')}:${T(imp)}</div>` : ''}</div><div class="btnrow"><button class="pri" data-a="viewOff">${t('close')}</button></div>`
        : `<p class="vq">${t('readQ')}</p><div class="vopts">${opts}</div><p class="small">${t(V.ai ? 'aiNote' : 'simNote')}</p>`}</div></div></div>`;
  }
  /* 班次進度條:現在走到哪、交班在哪、接下來有哪些結果會回來 */
  function timeBar() {
    const sh = S.shift, span = Math.max(1, sh.end - sh.start); const pos = (m) => Math.max(0, Math.min(100, ((m - sh.start) / span) * 100));
    const dots = E.tasks(S).filter((p) => p.kind !== 'recheck' && p.due > sh.clock && p.due <= sh.end).map((p) => `<i class="tdot k-${p.kind}" style="left:${pos(p.due).toFixed(1)}%" title="${esc(Tp(p.n))} ${E.fmt(p.due)}"></i>`).join('');
    const now = +pos(sh.clock).toFixed(1), from = barPrev != null && barPrev < now ? barPrev : null; barPrev = now;   // 畫面每次重繪都是新元素,所以用動畫從上一次的位置長到現在
    return `<div class="tbar ${sh.end - sh.clock <= 10 ? 'late' : ''}" aria-hidden="true"><div class="tfill ${from != null ? 'grow' : ''}" style="width:${now}%${from != null ? ';--from:' + from + '%' : ''}"></div>${dots}<span class="tend">${t('shiftEnd')} ${E.fmt(sh.end)}</span></div>`;
  }
  function shiftScreen() {
    const sh = S.shift; const st = E.stage(sh.stage); const selv = S.ui.sel || 'station'; gp = null;
    const panel = selv === 'station' ? stationPanel() : selv === 'phone' ? phonePanel() : bedPanel(+selv.split(':')[1]);
    const nav = [1, 2, 3, 4].map((n) => { const e = E.bed(S, n); const on = e && e.status !== 'incoming' && !e.left; return `<button class="${selv === 'bed:' + n ? 'on' : ''}" data-a="sel" data-sel="bed:${n}" ${on ? '' : 'disabled'}>${bedL(n)}</button>`; }).join('') + `<button class="${selv === 'station' ? 'on' : ''}" data-a="sel" data-sel="station">${t('station')}</button><button class="${selv === 'phone' ? 'on' : ''}" data-a="sel" data-sel="phone">${t('phone')}</button>`;
    return `<div class="shift"><div class="left"><div class="stagebar"><b>${T(st.n)}</b> ${chip(st.kind === 'test' ? t('testKind') + '・' + t(S.test ? S.test.phase : 'pre') : st.kind === 'exam' ? t('exam') : t('practice'), st.kind === 'test' ? 'exam' : st.kind)} <span class="clock">${E.fmt(sh.clock)}${lastDt > 0 ? `<i class="dt">+${lastDt}′</i>` : ''}</span> <span class="small">→ ${E.fmt(sh.end)}</span></div>
      ${timeBar()}<div class="scenewrap"><div id="scene"></div><button class="zoombtn" data-a="zoom">${S.ui.wide ? '🔍 ' + t('zoomIn') : '🗺 ' + t('zoomOut')}</button></div><div class="nav">${nav}</div>
      <div class="btnrow">${sh.kind === 'test' ? `<button class="pri" data-a="guideOpen">${t('guideTestOpen')}</button>` : `<button class="pri" data-a="autoNav" title="${tp('navTitle')}">${t('navBtn')}</button>`}${st.demo ? twLink('toxidrome/', t('twLook')) : ''}<button data-a="skip" ${sh.over ? 'disabled' : ''}>${t('skipNext')}</button>${E.canFinish(S) ? `<button class="pri" data-a="finish">${t('endShift')}</button>` : ''}</div>
      <p class="small keys">${t('keys')}</p>${E.canFinish(S) ? `<div class="donebar"><b>✓ ${t('allDone')}</b><button class="pri big" data-a="finish">${t('seeReview')} →</button></div>` : ''}${sh.over ? `<div class="banner">${t('overBanner')}</div>` : ''}${sh.kind === 'test' ? '' : `<button class="navfab" data-a="autoNav" title="${tp('navTitle')}">${t('navBtn')}</button>`}</div><div class="right ${selv !== lastSel ? 'swap' : ''}" id="panel">${panel}</div>${intro === sh.stage || paper === sh.stage ? '' : guideHtml()}${intro === sh.stage ? introHtml() : paper === sh.stage ? paperHtml() : ''}${viewerHtml()}</div>`;
  }

  /* ── 回顧 ── */
  function gateHtml(g, i, clerk) {
    const names = clerk ? ['gate1', 'gate2c', 'gate3c', 'gate4'] : ['gate1', 'gate2', 'gate3', 'gate4'];
    const items = g.items.map((x) => {
      const ref = x.src && OC.REFS[x.src] ? `<span class="ref" title="${esc(OC.REFS[x.src][0])}">${t('srcRef')}:${x.src} (${OC.REFS[x.src][1]})</span>` : '';
      const ref2 = x.src2 && OC.REFS[x.src2] ? `<div class="evn"><span class="ref" title="${esc(OC.REFS[x.src2][0])}">${t('srcRef2')}:${x.src2} (${OC.REFS[x.src2][1]})</span> ${x.src2n ? T(x.src2n) : ''}</div>` : '';
      const evc = x.ev && x.ev !== 'ok' ? `<div class="evn ev-${x.ev}">${chip(t('ev_' + x.ev), 's1')} ${x.evn ? T(x.evn) : ''}</div>` : x.evx ? `<div class="evn">${T(x.evx)}</div>` : '';
      let more = '';
      if (x.detail) more += `<div class="small">${x.detail.map((d) => T(d)).join('、')}</div>`;
      if (x.why) more += `<div class="small">${T(x.why)}</div>`;
      if (x.clues) more += `<div class="small"><b>${t('clues')}:</b><ul class="plain">${x.clues.map((cl) => `<li>${T(cl.l)} — ${cl.got ? t('got') + ' ' + E.fmt(cl.t) : t('notGot') + ' ' + (cl.t != null ? E.fmt(cl.t) : '—')}</li>`).join('')}</ul><b>${t('earliest')}:</b>${E.fmt(x.fixT)} — ${T(x.fix)}</div>`;
      return `<li class="${x.pending || (x.info && !x.ok) ? 'pend' : x.ok ? 'ok' : 'bad'}"><span class="mk">${x.pending ? '⏸' : x.ok ? '✓' : x.info ? '–' : '✗'}</span><div>${T(x.l)} ${x.pending ? chip(t('pendingRule'), 's1') : x.info ? chip(t('notGate'), 's1') : ''} ${ref}${more}${evc}${ref2}</div></li>`;
    }).join('');
    return `<div class="gate ${g.ok ? 'ok' : 'bad'}"><h4>${t(names[i])} ${chip(g.ok ? t('pass') : t('retake'), g.ok ? 'ok' : 'bad')}</h4><ul class="gl">${items || (i === 3 ? `<li class="ok"><span class="mk">✓</span><div>${t('noCrit')}</div></li>` : '')}</ul></div>`;
  }
  function debrief() {
    const D = S.debrief; const st = E.stage(D.stage);
    const beds = D.beds.map((enc) => {
      const c = OC.cases[enc.caseId]; const tl = E.timeline(S, enc).map((x) => `<li class="${x.ev ? 'ev' : ''}">${time(x.t)} ${T([x.zh, x.en])}</li>`).join('');
      let body;
      if (enc.result) body = `<div class="gates">${enc.result.gates.map((g, i) => gateHtml(g, i, enc.mode === 'clerk')).join('')}</div>`;
      else body = `<div class="gate ${enc.ho && enc.ho.check.ok ? 'ok' : 'bad'}"><h4>${t('hoQuality')}</h4><p>${enc.ho && enc.ho.check.ok ? '✓ ' + t('hoOk') : '✗ ' + t('hoBad')}</p>${enc.ho && !enc.ho.check.owned ? `<p class="small">${t('hoNoOwner')}</p>` : ''}<p class="small">${t('carryNote')}</p></div>`;
      if (!enc.result && c.story) { // 交班出去的床:列出玩家實際做到的事
        const items = (c.dayList || E.caseOf(S, enc).rules.tx).map((r) => { const ok = E.P(enc, r.w, D.clock); return `<li class="${r.st === 'pending' ? 'pend' : ok ? 'ok' : 'bad'}"><span class="mk">${ok ? '✓' : '✗'}</span><div>${T(r.l)}${r.st === 'pending' ? ' ' + chip(t('pendingRule'), 's1') : ''}${r.why ? `<div class="small">${T(r.why)}</div>` : ''}</div></li>`; }).join('');
        const hq = enc.ho && c.hoq ? `<li class="${enc.ho.check.q ? 'ok' : 'bad'}"><span class="mk">${enc.ho.check.q ? '✓' : '✗'}</span><div>${T(c.hoq.t)} — ${t(enc.ho.check.q ? 'hoQok' : 'hoQbad')}</div></li>` : '';
        body += `<div class="gate ok"><h4>${t('didIn')}</h4><ul class="gl">${items}${hq}</ul></div>`;
      }
      const rd = E.reads(enc), fo = E.focus(enc);
      // Clerk:主治針對你說的內容追問一句
      let ask = '';
      if (enc.mode === 'clerk' && enc.sub) {
        const R = E.caseOf(S, enc).rules, dx = OC.DX[enc.sub.working] || ['?', '?']; const missK = c.hx.filter((q) => q.k && enc.hx[q.id] == null)[0]; const gotK = E.findings(S, enc).filter((f) => f.k && (enc.sub.keys || []).includes(f.fid))[0];
        const line = !R.dx.core.includes(enc.sub.working) && !(R.dx.syn || []).includes(enc.sub.working) ? ['你說是「' + dx[0] + '」。哪一項發現最支持它?又有哪一項跟它不合?', 'You said "' + dx[1] + '". Which finding supports it best, and which one does not fit?']
          : missK && missK.s === 'chart' ? ['往「' + dx[0] + '」想,我同意。不過你查過病歷、用藥與過敏了嗎?那裡有一項資料會改變我們的下一步。', 'I agree that "' + dx[1] + '" is the right direction. But did you check the chart, medications and allergies? Something there changes what we do next.']
          : missK ? ['往「' + dx[0] + '」想,我同意。不過你問過「' + missK.q[0] + '」嗎?這題的答案會改變我們的下一步。', 'I agree that "' + dx[1] + '" is the right direction. But did you ask "' + missK.q[1] + '"? The answer changes what we do next.']
          : gotK ? ['你抓到「' + gotK.label[0] + '」這條線索。它為什麼讓你把「' + dx[0] + '」排在最前面?', 'You picked up "' + gotK.label[1] + '". Why does that put "' + dx[1] + '" at the top of your list?']
          : ['報告很完整。如果只能再做一件事,你會做什麼?', 'A complete presentation. If you could do only one more thing, what would it be?'];
        ask = `<div class="attn"><svg viewBox="-34 -84 68 88" class="mateimg">${OC.chibi(0, 0, { role: 'doctor', style: 'short' })}</svg><div><div class="who2">${t('attn')}</div><div class="mline">${T(line)}</div></div></div>`;
      }
      const right = enc.result && enc.result.gates[0].ok && E.caseOf(S, enc).rules.dx.core.includes((enc.sub || {}).working) ? chip('✓ ' + t('dxRight'), 'ok') : '';
      const notes = `${c.atyp ? `<p class="atyp"><b>${t('atyp')}</b> ${T(c.atyp)}</p>` : ''}<p class="small focusline">${t('focus')}:${t('hx')} ${fo.hx}(${t('key')} ${fo.hxKey}/${fo.hxKeyAll}) · ${t('pe')} ${fo.pe}(${t('key')} ${fo.peKey}/${fo.peKeyAll})</p>
        ${rd.length ? `<div class="reads"><h4>${t('readsT')} ${rd.filter((r) => r.ok).length}/${rd.length} ${chip(t('notGate'), 's1')}</h4><ul class="gl">${rd.map((r) => `<li class="${r.ok ? 'ok' : 'bad'}"><span class="mk">${r.ok ? '✓' : '✗'}</span><div>${T(r.n)}:${T(OC.VLAB[r.pick])}${r.ok ? '' : `<div class="small">${t('correct')}:${T(OC.VLAB[OC.VIS[r.v].ans])}</div>`}</div></li>`).join('')}</ul></div>` : ''}`;
      return `<div class="card"><div class="row"><h3>${bedL(enc.bed)} · ${c.age} ${t('yrs')} ${t(c.sex)} · ${T(c.cc)}</h3><span>${right} ${enc.result ? chip(enc.result.pass ? t('pass') : t('retake'), enc.result.pass ? 'ok big' : 'bad big') : ''}</span></div>${ask}${body}${paperRevHtml(enc, D.clock)}${notes}
        <details><summary>${t('yourActs')}</summary><ul class="plain tl">${tl}</ul></details><details><summary>${t('model')}</summary><div class="quote">${T(c.sbar)}</div></details>${c.basis && OC.REFS[c.basis] ? `<p class="small basis">${t('basisT')}:${esc(OC.REFS[c.basis][0])}</p>` : ''}</div>`;
    }).join('');
    const fail = !D.pass; const canNode = st.kind === 'practice' && snaps.length > 0;
    // 接班回訊:由玩家實際做過的事決定內容
    let reply = '';
    if (st.id === 'pgy_day') {
      const ho = D.beds.filter((e) => e.ho); const done = D.beds.filter((e) => e.result && e.result.pass && e.dispo);
      const parts = ho.map((e) => (e.ho.check.owned ? [e.bed + ' 床你交代要追的項目和升級條件,夜班都接到了,結果回來會直接叫負責的人。', 'Bed ' + e.bed + ': the night team has everything you asked them to follow up, plus your escalation criteria. Whoever owns each result will be called directly.']
        : [e.bed + ' 床有項目沒寫負責人,夜班不會被主動通知。你要不要自己回來看一眼?', 'Bed ' + e.bed + ' has an item with no owner, so the night shift will not be notified about it. Do you want to come back and check on it yourself?']))
        .concat(done.map((e) => [e.bed + ' 床已經照你的安排送走了(' + OC.DISPO[e.dispo.type].n[0] + ')。', 'Bed ' + e.bed + ' went where you sent them (' + OC.DISPO[e.dispo.type].n[1] + ').']));
      if (parts.length) reply = `<div class="reply"><div class="who2">${t('hoReply')}</div>${mateCard([parts.map((p) => p[0]).join(''), parts.map((p) => p[1]).join(' ')])}</div>`;
    }
    if (st.id === 'pgy_night' || st.id === 'first_night') {
      const parts = D.beds.filter((e) => e.dispo && e.result).map((e) => (e.result.pass ? [e.bed + ' 床' + '後來:接手團隊照你的交班直接接續處理,沒有再回頭問。', 'Bed ' + e.bed + ' afterward: the receiving team picked up right where your handover left off, with no need to call back.']
        : [e.bed + ' 床後來:接手團隊回頭問了幾件你沒交代的事。', 'Bed ' + e.bed + ' afterward: the receiving team had to call back about things your handover left out.']));
      if (parts.length) reply = `<div class="reply"><div class="who2">${t('later')}</div>${mateCard([parts.map((p) => p[0]).join(''), parts.map((p) => p[1]).join(' ')])}</div>`;
    }
    if (st.id === 'first_call') { // 獨立的第一班:夜班醫師的回訊,以及選擇留下來之後才看得到的後續
      const enc = D.beds[0], c = OC.cases[enc.caseId]; const pick = (list) => { let r = list[0]; for (const x of list) if (E.P(enc, x.w, D.clock)) r = x; return r.t; };
      if (enc.ho && c.replyBy) { const r = pick(c.replyBy); reply = `<div class="reply"><div class="who2">${t('hoReply')}</div><div class="mate"><svg viewBox="-34 -84 68 88" class="mateimg">${OC.chibi(0, 0, { role: 'doctor' })}</svg><div><b>${t('nightDoc')}</b><div class="mline">「${T(r)}」</div></div></div>${S.ui.epi && c.epi ? `<div class="who2">${t('later')}</div><div class="epi">${T(pick(c.epi))}</div>` : ''}</div>`; }
    }
    const cm = D.cmd; const cmd = cm && cm.beds > 1 ? `<p class="cmd"><b>${t('cmdT')}</b> ${cm.pass}/${cm.n} ${t('cmdBeds')}${cm.ack != null ? ' · ' + t('cmdAck') + ' ' + cm.ack + ' ' + t('cmdAck2') : ''} · ${t('cmdDeleg')} ${cm.deleg} ${t('times')}</p>` : '';
    const btns = [];
    if (st.id === 'first_call') btns.push(`<button class="pri big" data-a="epi">☾ ${t('seeLater')}</button>`, `<button class="big" data-a="offDuty">${t('offDuty')}</button>`);
    else if (st.id === 'pgy_day' && S.carry) btns.push(`<button class="pri big" data-a="contNight">☾ ${t('contNight')}</button>`, `<button class="big" data-a="offDuty">${t('offDuty')}</button>`);
    else if (D.promoted) btns.push(`<button class="pri big" data-a="home">${t('nextStage')}</button>`);   /* 升等:先回首頁看新解鎖的內容 */
    else if (E.nextStage(S, D)) btns.push(`<button class="pri big" data-a="startStage" data-id="${E.nextStage(S, D)}">${t('nextStage')}</button>`);   /* 按鈕寫「前往下一階段」,就直接開始下一關 */
    if (st.quick) btns.push(`<button class="pri big" data-a="quickNext">${t('quickNext')}</button>`);
    if (st.demo && twBase()) btns.push(twLink((OC.TOXWEB || {})[st.beds[0].c] || '', t('twRead'), 'pri big'), `<button data-a="teacher">${t('demoT')}</button>`);
    if (st.kind === 'practice') { if (canNode && fail) btns.push(`<button class="pri" data-a="retryNode">${t('retryNode')}</button>`); btns.push(`<button data-a="startStage" data-id="${st.id}">${t('retryStage')}</button>`); }
    else if (fail) btns.push(`<button class="pri big" data-a="startStage" data-id="${st.id}">${t('newCase')}</button>`);
    btns.push(`<button data-a="home">${t('backHome')}</button>`);
    const ph = D.phr.filter((p) => p.k !== 'chart').map((p, i) => `<li><button class="spk" data-a="speak" data-i="${i}" aria-label="${tp('speak')}">▶</button><div><span class="who k-${p.k}">${p.k === 'dr' ? 'Dr' : p.k === 'emt' ? 'EMT' : p.k === 'fam' ? 'Family' : p.k === 'res' ? 'Trainee' : 'Patient'}</span> <span class="enl">${esc(p.en)}</span><div class="zhl">${esc(p.zh)}</div></div></li>`).join('');
    const conf = confPending ? confHtml() : ''; confPending = false;
    return `<div class="debrief">${conf}<div class="hero ${D.pass ? 'ok' : 'bad'}"><h1>${t('debrief')}:${T(st.n)}</h1><p class="lead">${chip(D.pass ? t('pass') : t('retake'), D.pass ? 'ok big' : 'bad big')} ${st.kind === 'exam' ? chip(t('exam'), 'exam') + ' ' + t('variant') + ' ' + 'ABC'[D.variant] : chip(t('practice'), 'practice')} · ${t('xp')} +${D.xp}</p>
      ${D.score != null && st.kind !== 'test' ? `<div class="scorebox"><span class="stars big s${D.stars}">${starStr(D.stars)}</span><span class="scnum"><b>${D.score}</b> ${t('pts')}</span><span class="small">${D.prevBest ? t('bestL') + ' ' + Math.max(D.prevBest.score, D.score) + (D.score > D.prevBest.score ? ' · 🎉 ' + t('newBest') + ' +' + (D.score - D.prevBest.score) : '') : ''}${D.stars < 3 ? ' · ' + (D.pass ? t('to3').replace(/\{n\}/g, Math.max(1, 90 - D.score)) : t('to3fail')) : ''}</span></div>` : ''}${D.promoted ? `<p class="promo"><svg viewBox="-30 -90 60 95" class="mini">${OC.chibi(0, 0, { role: 'doctor', style: 'short', expr: 'happy', cls: 'hop' })}</svg>${t('promoted')} <b>${T(OC.RANKS[D.promoted])}</b></p>` : ''}${cmd}${reply}${(D.ach || []).length ? `<div class="achnew"><b>🏆 ${t('achNew')}</b>${D.ach.map((id) => { const a = E.ACH.find((x) => x.id === id); return `<span class="achchip">${a.ic} ${T(a.n)}</span>`; }).join('')}</div>` : ''}<div class="btnrow">${btns.join('')}</div></div>${beds}
      <div class="card"><h3>${t('phrases')}</h3><div class="btnrow"><button data-a="toggleZh">${t('showZh')}</button></div><ul class="plain phr ${S.ui.hideZh ? 'hidezh' : ''}">${ph}</ul></div></div>`;
  }

  /* ── 教師模式 ── */
  function teacher() {
    const id = S.ui.tcase || Object.keys(OC.cases)[0]; const c = OC.cases[id]; const cur = S.overrides[id] || c.rules;
    return `<div class="teacher"><div class="card"><h2>${t('teacher')}</h2><p class="small">${t('teacherNote')}</p>
      <label>${sel('ui.tcase', Object.keys(OC.cases).map((k) => [k, k + ' — ' + Tp(OC.cases[k].cc)]), id, 'data-ui="1" data-rr="1"')}</label>
      <textarea id="rules" spellcheck="false">${esc(JSON.stringify(cur, null, 1))}</textarea>
      <div class="btnrow"><button class="pri" data-a="saveRules" data-id="${id}">${t('saveRules')}</button><button data-a="restoreRules" data-id="${id}">${t('restoreRules')}</button><button data-a="home">${t('backHome')}</button> <span id="tmsg" class="small">${S.overrides[id] ? '● override' : ''}</span></div></div>
      ${demoBox()}${statBox()}${verifyBox()}<div class="card"><h3>${t('refs')}</h3><p class="small"><a href="https://github.com/ck5227/oncall-ed/blob/main/docs/EBM-AUDIT.md" target="_blank" rel="noopener">${t('ebmLink')}</a></p><ul class="plain">${Object.keys(OC.REFS).map((k) => `<li><b>${k}</b> (${OC.REFS[k][1]}) ${esc(OC.REFS[k][0])}</li>`).join('')}</ul></div></div>`;
  }

  /* 英文模式的標點:版面字串以全形排版習慣寫成「標籤:值」「數字(說明)」,英文顯示時補上空格。
     只動文字節點,不碰時間(18:30)、SVG、輸入欄位與教師模式的 JSON。 */
  function tidyEn(root) {
    if (S.lang !== 'en' || !root) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.parentElement && n.parentElement.closest('svg,textarea,select,script,style') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
    for (const n of nodes) {
      let v = n.nodeValue; if (!/[::(]/.test(v)) { if (/[::]$/.test((n.previousSibling && n.previousSibling.textContent) || '')) { /* handled below */ } }
      const t2 = v.replace(/(^|[^\d\s])[::](?=[^\s:/])/g, '$1: ').replace(/([A-Za-z0-9%₂])\((?=[^\s)])/g, '$1 (');
      if (t2 !== v) n.nodeValue = t2;
      // 冒號在這個節點結尾、值在下一個元素裡(例如「Source:<span>…」)
      if (/[^\d\s][::]$/.test(n.nodeValue) && n.nextSibling && n.nextSibling.nodeType === 1) n.nodeValue = n.nodeValue.replace(/[::]$/, ': ');
    }
  }

  /* 配樂的情緒:值班中有監測器警示、6 分鐘內剛發生病情變化、或 119 剛送到(12 分鐘內)時算「緊急」 */
  function urgentNow(scr) {
    const sh = S.shift; if (scr !== 'shift' || !sh || sh.over) return false; const now = sh.clock;
    return sh.beds.some((e) => e.status === 'bed' && !e.closed && (e.alarm || Object.values(e.ev).some((t) => now - t <= 6) || (OC.cases[e.caseId].arrive === '119' && now - e.arr < 12)));
  }
  /* ── 繪製 ── */
  function render() {
    const scr = S.ui.screen === 'shift' && !S.shift ? (S.debrief ? 'debrief' : 'home') : (S.ui.screen === 'speed' && !quiz) || (S.ui.screen === 'hunt' && !hunt) ? 'home' : S.ui.screen; S.ui.screen = scr; if (scr !== 'speed' && quiz) speedStop(); if (scr !== 'hunt') hunt = null;
    if (S.shift && S.shift !== preShift) { preShift = S.shift; preloadShift(); }
    document.documentElement.lang = S.lang === 'en' ? 'en' : 'zh-Hant';
    /* 重畫前記下鍵盤焦點在哪個按鈕,重畫後放回去(不然每按一次焦點就掉回頁首,用 Tab 鍵操作的人要重新找) */
    const ae = document.activeElement; let fsel = ''; if (ae && ae.dataset && ae.dataset.a && ae.tagName === 'BUTTON') { try { fsel = 'button' + Object.keys(ae.dataset).map((k) => `[data-${k.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())}="${CSS.escape(ae.dataset[k])}"]`).join(''); } catch (e) { fsel = ''; } }
    const T1 = (p) => esc(S.lang === 'en' ? p[1] : p[0]);
    $('#top').innerHTML = `<button class="brand" data-a="home">${T1(U.title)}</button><span class="rk">${T1(OC.RANKS[S.rank])} · ${T1(U.xp)} ${S.xp}</span><span class="sp"></span>
      <div class="seg lang">${[['zh', '繁中'], ['en', 'EN'], ['both', '對照']].map(([k, l]) => `<button class="${S.lang === k ? 'on' : ''}" data-a="lang" data-l="${k}">${l}</button>`).join('')}</div>
      <button class="tg" data-a="sound" aria-pressed="${S.sound}" aria-label="${T1(U.sound)} ${T1(S.sound ? U.on : U.off)}">${S.sound ? '🔊' : '🔇'}<span class="lbl"> ${T1(U.sound)} ${T1(S.sound ? U.on : U.off)}</span></button>
      <button class="tg" data-a="music" aria-pressed="${!!S.music}" aria-label="${T1(U.music)} ${T1(S.music ? U.on : U.off)}"><span class="${S.music ? '' : 'dim'}">🎵</span><span class="lbl"> ${T1(U.music)} ${T1(S.music ? U.on : U.off)}</span></button>`;
    if (OC.Music) { OC.Music.set(!!S.music); OC.Music.mode(urgentNow(scr) ? 'urgent' : 'calm'); }
    const main = $('#main'); const keep = scr === 'shift' && main.querySelector('#panel') ? main.querySelector('#panel').scrollTop : 0;
    const oldScene = scr === 'shift' ? main.querySelector('#scene svg') : null; const sig = scr === 'shift' ? OC.sceneSig(S) : '';
    main.innerHTML = scr === 'home' ? home() : scr === 'debrief' ? debrief() : scr === 'teacher' ? teacher() : scr === 'test' ? testScreen() : scr === 'speed' ? speedScreen() : scr === 'hunt' ? huntScreen() : shiftScreen();
    if (scr === 'shift') {
      const holder = main.querySelector('#scene');
      if (oldScene && sig === sceneSig) holder.appendChild(oldScene); else holder.innerHTML = OC.scene(S, window.t);
      sceneSig = sig; const ck = holder.querySelector('#sceneClock'); if (ck) ck.textContent = E.fmt(S.shift.clock);
      main.querySelector('#panel').scrollTop = keep; toasts();
      const tb = main.querySelector('.tabs'), on = tb && tb.querySelector('.on'); if (on && tb.scrollWidth > tb.clientWidth) tb.scrollLeft = Math.max(0, on.offsetLeft - (tb.clientWidth - on.offsetWidth) / 2);   // 窄畫面:分頁列橫向捲到目前這一步
    } else { sceneSig = ''; $('#toasts').innerHTML = ''; }
    if (fsel) { let el = null; try { el = document.querySelector(fsel); } catch (e) { el = null; } if (el && !el.disabled && document.activeElement !== el) el.focus({ preventScroll: true }); }
    /* 影像視窗:打開時把焦點移進視窗(放在卡片本身,不放在選項上,免得連按 Enter 誤選答案);關掉後回到原本的按鈕 */
    const vc = main.querySelector('.vcard');
    if (vc) { if (!vc.contains(document.activeElement)) vc.focus({ preventScroll: true }); viewWas = S.ui.view; }
    else if (viewWas) { const vb = main.querySelector(viewWas.uid != null ? `[data-a="view"][data-uid="${viewWas.uid}"]` : `[data-a="view"][data-pe="${viewWas.pe}"]`); viewWas = null; if (vb && (document.activeElement === document.body || !document.activeElement)) vb.focus({ preventScroll: true }); }
    guideWas = !!main.querySelector('.guide'); lvCheck(scr);
    tidyEn(main); tidyEn($('#top'));
    save();
  }
  function toasts() {
    const sh = S.shift; if (!sh) return; const box = $('#toasts');
    for (let i = toastSeen; i < sh.inbox.length; i++) {
      const m = sh.inbox[i]; const el = document.createElement('button'); el.className = 'toast k-' + m.k; el.dataset.a = 'sel'; el.dataset.sel = m.bed ? 'bed:' + m.bed : 'station';
      el.innerHTML = `<b>${E.fmt(m.t)}</b> ${T([m.zh, m.en])}`; box.appendChild(el); while (box.children.length > 4) box.firstChild.remove(); beep(m.k); setTimeout(() => el.remove(), 9000);
    }
    toastSeen = sh.inbox.length;
  }
  function flash(msg) { const box = $('#toasts'); const el = document.createElement('div'); el.className = 'toast k-warn'; el.innerHTML = msg; box.appendChild(el); setTimeout(() => el.remove(), 4000); }

  /* ── 事件 ── */
  const curBed = () => (S.ui.sel && S.ui.sel.startsWith('bed:') ? +S.ui.sel.split(':')[1] : null);
  const errMsg = (e) => ({ over: t('over'), closed: t('closedBed'), clerk: t('clerkNoOrder'), nodx: t('needDx'), nodispo: t('needDispo'), unavail: t('unavailable'), busy: t('busyErr'), nodeleg: t('noDeleg') }[e] || e);
  function act(a) { const r = E.act(S, a); if (r.err) flash(errMsg(r.err)); snap(); return r; }
  const STEPS = (clerk) => (clerk ? ['hx', 'pe', 'dd', 'dp'] : ['hx', 'pe', 'dd', 'or', 'co', 'dp']);
  function stepMove(dir) { const enc = E.bed(S, curBed()); if (!enc || enc.closed || enc.handed || enc.status !== 'bed') return false; const f = STEPS(enc.mode === 'clerk'), i = f.indexOf(S.ui.tab), j = i + dir; if (i < 0 || j < 0 || j >= f.length) return false; S.ui.tab = f[j]; S.ui.view = null; return true; }
  /* 做完一步,自動把分頁帶到提示的下一步(下一步是理學檢查、鑑別、醫囑、會診或動向時) */
  function autoNext() { const enc = E.bed(S, curBed()); if (!enc || enc.closed || enc.handed || S.shift.kind === 'test') return; const h = E.nextStep(S, enc); if (['pe', 'dd', 'or', 'co', 'dp'].includes(h.tab)) S.ui.tab = h.tab; }
  /* 未完成事項沒特別指定的,送出時補上預設:交給接手的人、結果回來時追蹤(玩家選了「無人負責」則照他選的) */
  function itemsWithDefaults(enc, items, owner) {
    const out = E.normItems(S, enc, items || {});
    for (const p of E.pending(S, enc, S.shift.clock)) { const it = out[p.key] || {}; out[p.key] = { owner: it.owner || owner, when: it.when || 'res' }; }
    return out;
  }
  const H = {
    lang: (d) => { S.lang = d.l; sceneSig = ''; }, sound: () => { S.sound = !S.sound; if (S.sound) beep('result'); }, music: () => { S.music = !S.music; },
    home: () => { S.ui.screen = S.shift ? 'home' : 'home'; }, resume: () => { S.ui.screen = 'shift'; },
    teacher: () => { S.ui.screen = 'teacher'; },
    reset: () => { if (confirm(tp('resetQ'))) { if (OC.Grok) OC.Grok.setKey('');   /* 共用電腦:清除進度時連 Grok 金鑰一起清掉 */ const o = S.overrides, l = S.lang, mu = S.music, ts = S.tests, tx = S.toxTests, who = S.ui.who, go = S.guideOff; S = E.newGame(); S.overrides = o; S.lang = l; S.music = mu; S.tests = ts; S.toxTests = tx; S.ui.who = who; S.guideOff = go; snaps = []; } },
    pickStage: (d) => { if (S.shift && !confirm(tp('swapQ'))) return; H.startStage(d); },   // 今日一床與常見病例選單:有一班進行中先問一聲,免得進度被蓋掉
    startStage: (d) => { const r = E.startStage(S, d.id); if (r.err) return flash(t('locked')); snaps = []; toastSeen = 0; barPrev = null; intro = d.id; paper = null; snap(); const b = S.shift.beds.find((e) => e.status === 'bed'); S.ui = Object.assign(S.ui, { screen: 'shift', sel: b && S.shift.beds.length === 1 ? 'bed:' + b.bed : 'station', tab: 'hx', view: null, epi: false }); beep('shift'); },
    introOff: () => { intro = null; if (S.shift && E.paperOn(S)) { paper = S.shift.stage; E.paperOn(S).draft.paperOpen = 1; save(); return; } if (S.guideOff || !S.shift) return; if (S.shift.kind !== 'test') return H.autoNav(); const b = S.shift.beds.find((e) => !e.closed); S.ui.guide = true; if (b && b.status !== 'incoming') S.ui.sel = 'bed:' + b.bed; },
    guideOpen: () => { S.ui.guide = true; const b = S.shift && S.shift.beds.find((e) => !e.closed && e.status !== 'incoming'); if (b && !/^bed:/.test(S.ui.sel || '')) S.ui.sel = 'bed:' + b.bed; },   /* 開班後直接跳出第一個要決定的事 */
    guideOff: () => { S.ui.guide = false; }, guideNever: () => { S.guideOff = !S.guideOff; },
    zoom: () => { S.ui.wide = !S.ui.wide; },
    paperGo: () => { const enc = E.paperOn(S); if (!enc) { paper = null; return; } const d = enc.draft.paper || {}; if (!d.dx) return flash(t('paperNeed')); enc.paper = { dx: d.dx, ords: (d.ords || []).slice(), hx: (d.hx || []).slice() }; delete enc.draft.paperOpen; paper = null; save(); return H.introOff(); },
    paperSkip: () => { const enc = E.paperOn(S); if (enc) { enc.paper = { skip: 1 }; delete enc.draft.paperOpen; } paper = null; save(); return H.introOff(); },
    epi: () => { (S.stats = S.stats || {}).contNight = true; H.startStage({ id: 'first_night' }); },
    // 跳過等待:時鐘直接前進到目標結果/回覆;途中若有警示、病況變化或新病人就先停下來
    skip: (d) => {
      const sh = S.shift; if (!sh || sh.over) return; const n0 = sh.inbox.length; const enc = d.uid != null ? E.bed(S, curBed()) : d.ci != null ? E.bed(S, +d.bed) : null; let k = 0;
      // 沒指定要等哪一筆時:跳到下一則通知;有「治療後該再評估」的時間點就停在那一刻;什麼都沒在等就只前進 5 分鐘,不會一路跳到交班
      const t0 = sh.clock; const doneN = () => sh.beds.reduce((n, e) => n + e.orders.filter((o) => o.st === 3).length, 0); const d0 = doneN();
      const rcDue = () => E.tasks(S).some((p) => p.kind === 'recheck' && p.due > t0 && p.due <= sh.clock);   // 治療後該再評估的時間點到了
      const idle = () => !E.tasks(S).some((p) => p.kind === 'order' || (p.kind === 'consult' && p.st < 3) || (p.kind === 'recheck' && p.due > sh.clock)) && !sh.beds.some((e) => e.status === 'incoming') && !sh.deleg;
      const hit = () => (d.uid != null ? enc.orders.find((x) => x.uid === +d.uid).st === 3 : d.ci != null ? enc.consults[+d.ci].ri != null : sh.inbox.length > n0 || doneN() > d0 || rcDue() || (idle() && sh.clock - t0 >= 5));   // 也會停在:藥給完的那一刻
      const stop = () => sh.inbox.slice(n0).some((m) => ['alarm', 'event', 'arrive', 'triage', 'time'].includes(m.k));
      while (!sh.over && k++ < 300 && !hit() && !stop()) E.act(S, { type: 'wait', m: 1 });
      snap();
    },
skipBed: () => { // 把時鐘推到這一床下一筆結果或會診回覆回來;途中有警示、病況變化或新病人會先停
      const sh = S.shift, enc = E.bed(S, curBed()); if (!enc || sh.over) return; const n0 = sh.inbox.length; let k = 0;
      const got = () => E.pending(S, enc, sh.clock).filter((p) => p.kind === 'result').length + enc.consults.filter((q) => q.ri != null).length; const g0 = got();   // 只算要醫師看的:待簽收的結果、會診回覆
      const left = () => E.pending(S, enc, sh.clock).some((p) => p.kind === 'order' || (p.kind === 'consult' && p.st < 3));
      const stop = () => sh.inbox.slice(n0).some((m) => ['alarm', 'event', 'arrive', 'triage', 'time'].includes(m.k));
      while (!sh.over && k++ < 300 && got() === g0 && left() && !stop()) E.act(S, { type: 'wait', m: 1 });
      if (got() > g0) { const h = E.nextStep(S, enc); if (h.k === 'result' || h.k === 'reply') S.ui.tab = h.tab; } snap();
    },
        deleg: (d) => { const r = E.act(S, { type: 'delegate', bed: curBed(), what: d.what || 'vit' }); if (r.err) flash(errMsg(r.err)); else beep('step'); },
    contNight: () => { (S.stats = S.stats || {}).contNight = true; H.startStage({ id: 'pgy_night' }); },
    offDuty: () => { (S.stats = S.stats || {}).contNight = (S.stats || {}).contNight || false; S.ui.screen = 'home'; },
    og: (d) => { const og = S.ui.og || (S.ui.og = {}); og[d.k] = !og[d.k]; },
    view: (d) => { S.ui.view = d.uid != null ? { bed: curBed(), uid: +d.uid } : { bed: curBed(), pe: d.pe }; },
    speedGo: (d) => { if (testBusy()) return; if (d.m === 'day' && speedToday()) return; speedStop(); const dn = dayNum(); quiz = { ids: d.m === 'day' ? E.speedDaily(dn) : E.speedRound(S), day: d.m === 'day' ? dn : null, i: 0, timed: d.m !== 'slow', score: 0, combo: 0, top: 0, log: [], phase: 'load' }; if (d.m === 'day') { S.speed = S.speed || {}; }
      S.ui.view = null; S.ui.screen = 'speed'; quiz.ids.forEach((id) => { if (OC.VIS_RASTER.includes(id)) getImg('assets/vis/' + id + '.webp'); }); speedLoad(); window.scrollTo(0, 0); return 'norender'; },
    speedPick: (d) => { speedAnswer(d.pick); return 'norender'; }, speedNext: () => { if (quiz && quiz.phase === 'show') { quiz.i++; speedLoad(); } return 'norender'; },
    speedShare: () => { const q = quiz; if (q && q.phase === 'end') copyText(`${Tp(U.title)} ⚡ ${tp(q.day != null ? 'spDay' : 'spT')}${q.day != null ? ' ' + dayStr(q.day) : ''}\n${q.score} ${tp('pts')} · ${q.log.filter((x) => x.ok).length}/${q.log.length}\n${speedGrid(q)}\n${location.origin}${location.pathname}`); return 'norender'; },
    huntGo: () => { if (testBusy()) return; const ids = E.huntRound(S); if (E.huntPool(S).length < E.HUNT.OPEN) return; hunt = { ids, i: 0, score: 0, log: [], phase: 'ask' }; S.ui.view = null; S.ui.screen = 'hunt'; huntDeal(); window.scrollTo(0, 0); },
    huntMore: () => { const h = hunt; if (h && h.phase === 'ask' && h.n < h.clues.length) { h.n++; h.miss = false; } },
    huntPick: (d) => { const h = hunt; if (!h || h.phase !== 'ask' || h.bad.includes(d.pick)) return 'norender'; const ok = d.pick === h.ans; if (!ok) { h.bad.push(d.pick); h.miss = true; }
      if (ok || h.bad.length >= E.HUNT.LIVES) { h.pts = E.huntPts(ok, h.n, h.bad.length); h.score += h.pts; h.ok = ok; h.log.push({ id: h.ids[h.i], solved: ok, wrong: h.bad.length, clues: h.n, pts: h.pts }); h.phase = 'show'; } beep(ok ? 'good' : 'miss', h.log.length); render(); if (h.phase === 'show') { const b = document.querySelector('[data-a="huntNext"]'); if (b) b.focus({ preventScroll: true }); const r = document.querySelector('.hures'); if (r) window.scrollTo(0, Math.max(0, r.getBoundingClientRect().top + window.scrollY - document.getElementById('top').offsetHeight - 10)); } return 'norender'; },
    huntNext: () => { const h = hunt; if (!h || h.phase !== 'show') return 'norender'; h.i++; if (h.i < h.ids.length) huntDeal(); else { h.phase = 'end'; h.res = E.huntEnd(S, h.log, h.score); questRun({ k: 'hunt', first: h.log.filter((x) => x.solved && !x.wrong).length, solved: h.log.filter((x) => x.solved).length }); h.conf = !!(h.res.newBest || h.res.ach.length || h.log.every((x) => x.solved && !x.wrong)); if (h.conf) beep('shift'); render(); h.conf = false; } window.scrollTo(0, 0); return h.phase === 'end' ? 'norender' : undefined; },
    huntShare: () => { const h = hunt; if (h && h.phase === 'end') copyText(`${Tp(U.title)} 🕵️ ${tp('huT')}\n${h.score} ${tp('pts')}\n${huntGrid(h)}\n${location.origin}${location.pathname}`); return 'norender'; },
    look: (d) => { const x = E.LOOKS.find((y) => y.id === d.id); if (x && x.lv > E.level(S.xp)) return 'norender'; S.look = S.look || {}; S.look[d.slot] = d.id || null; S.ui.looksOpen = true; },
    vzoom: () => { const el = document.querySelector('.vimg'); if (el) { const z = el.classList.toggle('zoom'); if (z) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2; } return 'norender'; },
    viewOff: () => { const vw = S.ui.view; S.ui.view = null; if (vw && vw.uid != null) { const o = E.bed(S, vw.bed).orders.find((x) => x.uid === vw.uid); if (o && o.seen) autoNext(); } }, noop: () => 'norender',
    read: (d) => { const vw = S.ui.view; if (!vw) return; if (vw.uid != null) act({ type: 'see', bed: vw.bed, uid: vw.uid, read: d.pick }); else act({ type: 'read', bed: vw.bed, pe: vw.pe, pick: d.pick }); beep('result');
      const e2 = E.bed(S, vw.bed); const okR = vw.uid != null ? (e2.orders.find((x) => x.uid === vw.uid) || {}).readOk : ((e2.reads || {})['pe:' + vw.pe] || {}).ok; if (S.shift.kind !== 'test') flash(okR ? '✓ ' + t('readOk') : t('readNo')); },
    sel: (d) => { S.ui.sel = d.sel; S.ui.view = null; if (d.tab) S.ui.tab = d.tab; beep('step'); },
    autoNav: (opt) => { // 自動導航:找出現在最該由醫師決定的事,切到那一床的那一個分頁;如果全部都在等結果,就把時間往前跳到下一件事
      const sh = S.shift; if (!sh || sh.kind === 'test') return; if (!(opt && opt.quiet)) S.ui.guide = true;
      const open = () => sh.beds.filter((e) => e.status === 'bed' && !e.closed && !e.handed && !e.left); const step = (e) => E.nextStep(S, e);
      const urgent = () => open().find((e) => step(e).k === 'alarm') || open().find((e) => ['result', 'reply', 'overRes'].includes(step(e).k));
      const waitingPt = () => sh.beds.find((e) => e.status === 'waiting');   /* 交班後仍要帶到還沒接的候診病人,不然這一班結束不了 */
      const active = (e) => step(e).k !== 'wait';
      /* go:切到那一床的那一步。已經在問診、問過至少一題又按一次:當作問完了,往下一步走 */
      const go = (e, msg) => { const h = step(e); const here = S.ui.sel === 'bed:' + e.bed && S.ui.tab === h.tab; S.ui.sel = 'bed:' + e.bed; S.ui.tab = h.tab; S.ui.view = null;
        if (here && !msg && h.k === 'hx1') { stepMove(1); h.tab = S.ui.tab; }
        flash((msg ? msg + ' ' : '') + tp('navTo') + ' ' + (S.lang === 'en' ? 'Bed ' + e.bed : e.bed + ' 床') + ' · ' + tp(h.tab === 'dp' && e.mode === 'clerk' ? 'present' : h.tab)); beep('step'); };
      let skipped = false;
      for (let round = 0; round < 2; round++) {   // 第一輪找不到(全部在等,或病人還沒到院)就把時間往前跳,再找一次
        const cur = curBed() != null ? open().find((e) => e.bed === curBed()) : null;
        let tg = urgent(); if (tg) return go(tg, skipped ? tp('navSkip') + '。' : '');
        const wp = waitingPt(); if (wp) { S.ui.sel = 'bed:' + wp.bed; S.ui.view = null; flash(tp('navTake')); return; }
        tg = (cur && active(cur) ? cur : null) || open().find(active); if (tg) return go(tg, skipped ? tp('navSkip') + '。' : '');
        const coming = sh.beds.some((e) => e.status === 'incoming');
        if (!open().length && !coming) { S.ui.view = null; if (E.canFinish(S)) return H.finish(); S.ui.sel = 'station'; flash(tp('navNone')); return; }
        if (opt && opt.quiet) { S.ui.sel = 'station'; return; }   /* 提交後順手帶路:只切床,不替玩家跳時間 */
        if (round === 0 && !sh.over) { let k = 0; do { H.skip({}); } while (!open().length && !waitingPt() && sh.beds.some((e) => e.status === 'incoming') && !sh.over && k++ < 30); skipped = true; }   // 每一床都在等:跳到下一件事,再找一次
      }
      const any = (curBed() != null && open().find((e) => e.bed === curBed())) || open()[0]; if (any) go(any, tp('navSkip') + '。'); else { S.ui.sel = 'station'; flash(tp('navNone')); }
    },
    tab: (d) => { S.ui.tab = d.tab; }, stepNext: () => { stepMove(1); window.scrollTo && document.querySelector('#panel') && (document.querySelector('#panel').scrollTop = 0); }, stepPrev: () => { stepMove(-1); },
    // 等待時若有新病人到院、監測器警示、病況變化或檢傷升級,立刻停下來(否則 119 到院可能被「等 5 分」錯過)
    wait: (d) => { const sh = S.shift; const n0 = sh.inbox.length; let k = 0; while (k++ < +d.m) { const r = E.act(S, { type: 'wait', m: 1 }); if (r.err) { flash(t('over')); break; } if (sh.inbox.slice(n0).some((m) => ['alarm', 'event', 'arrive', 'triage', 'time'].includes(m.k))) break; } snap(); },
    take: (d) => { act({ type: 'take', bed: +d.bed }); S.ui.sel = 'bed:' + d.bed; S.ui.tab = 'hx'; },
    /* Grok 自由問診:Grok 只回題目代號。對應到就走引擎的 ask(計時、計分、可取得條件都不變),對應不到不扣時間。
       等回覆期間若時鐘、選取的床或班次變了,這次回覆作廢,避免把結果算到另一個時間點 */
    grokAsk: () => {
      const el = $('#grokq'); const q = el ? el.value.trim().slice(0, OC.Grok.MAXQ) : ''; if (!q || grokBusy || !S.shift || S.shift.kind === 'test') return 'norender';
      const bed = curBed(); const enc = E.bed(S, bed); if (!enc) return 'norender'; const c = OC.cases[enc.caseId];
      const its = OC.Grok.items(c, enc, S.shift.clock, E.P); if (!its.length) { flash(t('gkNone')); return 'norender'; }
      const en = S.lang === 'en'; const job = grokBusy = { q, bed, sh: S.shift, clock: S.shift.clock }; S.ui.grokDraft = '';
      const back = () => { const f = $('#grokq'); if (f) f.focus(); };
      OC.Grok.ask({ question: q, items: its, age: c.age, sex: c.sex, cc: en ? c.cc[1] : c.cc[0] })
        .then((res) => { grokBusy = null; const e2 = S.shift === job.sh && !job.sh.over && S.shift.clock === job.clock && curBed() === bed && E.bed(S, bed);
          if (!e2) { S.ui.grokDraft = q; flash(t('gkStale')); render(); return back(); }
          run('grokDone', { q, id: res.id || '' }); setTimeout(back, 0); })
        .catch((err) => { grokBusy = null; const k = ['nokey', 'auth', 'limit', 'timeout', 'format'].includes(err.message) ? err.message : 'http'; flash(t('gk_' + k)); if (k === 'nokey' || k === 'auth') S.ui.grokSet = true; S.ui.grokDraft = q; render(); setTimeout(back, 0); });
    },
    grokDone: (d) => { const enc = E.bed(S, curBed()); if (!enc) return; const chat = (enc.draft.chat = enc.draft.chat || []);
      if (!d.id) { chat.push({ q: d.q, id: null }); return; }
      const r = act({ type: 'ask', bed: enc.bed, id: d.id }); if (r.ok) chat.push({ q: d.q, id: d.id }); },   /* 不像按鈕那樣自動跳下一步:剛問到的回答要留在畫面上 */
    grokSet: () => { S.ui.grokSet = !S.ui.grokSet; },
    grokKey: (d) => { if (d.clear) { OC.Grok.setKey(''); flash(t('gkCleared')); S.ui.grokSet = true; return; } const el = $('#grokkey'); const k = el ? el.value.trim() : ''; if (!k) return 'norender'; OC.Grok.setKey(k); S.ui.grokSet = false; flash(t('gkSaved')); },
    ask: (d) => { const r = act({ type: 'ask', bed: curBed(), id: d.id }); if (r.ok) setTimeout(() => { if (S.ui.screen === 'shift' && S.ui.tab === 'hx' && !S.ui.view && (() => { const box = document.querySelector('.guide .gbody') || document.querySelector('.tabbody:not(.guided)'); return box && !box.querySelector('[data-a="ask"]:not(:disabled)'); })()) {   /* 引導視窗開著時,問診按鈕在視窗裡,不在床邊面板 */ flash(t('allAsked')); run('stepNext', {}); } }, 0); }, exam: (d) => { act({ type: 'exam', bed: curBed(), id: d.id }); const enc = E.bed(S, curBed()); if (enc && E.peVis(enc, d.id) && !(enc.reads || {})['pe:' + d.id]) S.ui.view = { bed: enc.bed, pe: d.id }; },
    vitals: () => act({ type: 'vitals', bed: curBed() }), order: (d) => act({ type: 'order', bed: curBed(), id: d.id }),
    see: (d) => { const r = act({ type: 'see', bed: curBed(), uid: +d.uid }); if (r.ok) autoNext(); },
    consult: () => { const enc = E.bed(S, curBed()); const c = enc.draft.co || {}; if (!c.svc) return flash(t('choose') + ':' + t('svc')); const r = act({ type: 'consult', bed: enc.bed, svc: c.svc, urg: c.urg || 'urgent', specific: c.specific !== '0' }); if (r.ok && E.nextStep(S, enc).tab === 'dp') S.ui.tab = 'dp'; },   // 會診送出後:沒有別的事要等才帶到動向,否則留在會診看回覆
    ddx: () => { const enc = E.bed(S, curBed()); const d = enc.draft.dd || {}; if (!d.working) return flash(t('needDx')); act({ type: 'ddx', bed: enc.bed, p: { working: d.working, danger: (d.danger || []).slice(), sup: (d.sup || []).slice(), ag: (d.ag || []).slice(), next: d.next, reason: d.reason } }); enc.draft.sub = enc.draft.sub || {}; if (!enc.draft.sub.working) { enc.draft.sub.working = d.working; enc.draft.sub.danger = (d.danger || []).slice(); } d.reason = ''; stepMove(1); },   // 記錄後固定進到下一步(檢查與治療;Clerk 為報告)
    takeback: () => { const r = E.act(S, { type: 'takeback', bed: curBed() }); if (r.err) return flash(errMsg(r.err)); S.ui.tab = 'ov'; snap(); },
    hoMode: (d) => { E.bed(S, curBed()).draft.hoMode = d.m; },
    handover: () => { const enc = E.bed(S, curBed()); const h = enc.draft.ho || {}; act({ type: 'handover', bed: enc.bed, p: { q: h.q, items: itemsWithDefaults(enc, h.items, 'night_md'), esc: h.esc || [] } }); S.ui.sel = 'station'; },
    submit: () => { const enc = E.bed(S, curBed()); const d = enc.draft.sub || {}; if (!d.working) return flash(t('needDx')); if (enc.mode === 'clerk' && !d.next) return flash(t('needNext')); if (enc.mode !== 'clerk' && !d.dispo) return flash(t('needDispo')); const sp = JSON.parse(JSON.stringify(d)); if (enc.mode !== 'clerk') sp.items = itemsWithDefaults(enc, sp.items, 'team'); const r = act({ type: 'submit', bed: enc.bed, p: sp }); if (r.ok) { S.ui.sel = 'station'; if (S.shift.beds.length === 1) H.finish(); else if (!E.canFinish(S) && S.shift.kind !== 'test') H.autoNav({ quiet: 1 }); } },
    startTest: (d) => { const tr = d.tr === 'tox' ? 'tox' : 'gen', post = d.ph === 'post'; if (tr === 'tox' && !(S.ui.who || '').trim() && !tests('tox').pre) return flash(t('needWho')); const form = tr === 'tox' ? toxForm(post ? 'post' : 'pre') : post ? 'B' : 'A'; S.test = { track: tr, phase: post ? 'post' : 'pre', form, parts: [] }; H.startStage({ id: E.TEST_TRACKS[tr][form][0] }); },
    batch: () => { const el = $('#batch'); S.ui.batch = E.batch(el ? el.value : ''); S.ui.loadMsg = ''; },
    resend: (d) => { sendSheet(S.ui.ttrack === 'tox' ? 'tox' : 'gen', d.ph); },
    /* 教師金鑰只在這一次請求裡使用,不存進進度、也不放進網址 */
    loadSheets: () => { const k = $('#tkey'); const key = k ? k.value : ''; if (!backendOn() || !key) return 'norender'; S.ui.loadMsg = t('sentWait');
      fetch(OC.CONFIG.submitUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'list', key }) }).then((r) => r.json())
        .then((j) => { if (j && j.ok) { loaded = (j.sheets || []).join('\n\n'); S.ui.batch = E.batch(loaded); S.ui.loadMsg = t('loadOk').replace(/\{n\}/g, (j.sheets || []).length); } else S.ui.loadMsg = j && j.why === 'key' ? t('loadKey') : t('loadFail'); })
        .catch(() => { S.ui.loadMsg = t('loadFail'); }).then(() => { if (S.ui.screen === 'teacher') render(); }); },
    csvCopy: () => { const el = $('#csvout'); if (!el) return 'norender'; el.focus(); el.select(); try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(el.value).catch(() => {}); else document.execCommand('copy'); } catch (e) { /* 選取後可手動複製 */ } flash(t('copied')); return 'norender'; },
    csvSave: () => { const B = S.ui.batch; if (!B) return 'norender'; try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + B.csv], { type: 'text/csv;charset=utf-8' })); a.download = 'oncall-ed-prepost.csv'; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { /* 不能下載時仍可複製 */ } return 'norender'; },
    testView: (d) => { S.ui.ttrack = d && d.tr === 'tox' ? 'tox' : 'gen'; S.ui.screen = 'test'; window.scrollTo(0, 0); },
    copySheet: (d) => { const el = $('#sheet_' + d.ph); if (!el) return 'norender'; el.focus(); el.select(); try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(el.value).catch(() => {}); else document.execCommand('copy'); } catch (e) { /* 選取後可手動複製 */ } flash(t('copied')); return 'norender'; },
    verify: () => { const el = $('#versheet'); S.ui.ver = E.verifySheet(el ? el.value : ''); },
    finish: () => { const r = E.finishStage(S); if (r.err) return flash(t('openBeds')); S.ui.view = null;
      { const D0 = S.debrief; const ga0 = E.dayMark(S, dayNum(), D0 && D0.kind !== 'test' ? D0.stage : null, D0 && D0.pass, D0 && D0.score); if (D0 && D0.kind !== 'test') { D0.ach = (D0.ach || []).concat(ga0); questRun({ k: 'case', pass: D0.pass, stars: D0.stars, daily: D0.stage === E.dailyStage(dayNum(), S.rank), asked: D0.beds.some((e) => { const f = E.focus(e); return f.hxKeyAll > 0 && f.hxKey === f.hxKeyAll; }) }); confPending = D0.stars === 3 || (D0.pass && D0.prevBest && D0.score > D0.prevBest.score); } }
      if (S.debrief && S.debrief.kind === 'test' && S.test) { // 測驗:記下這一題的分數與動作紀錄,接著下一題;三題做完才算一次完整的前測或後測
        const D = S.debrief, sc = E.score(D.beds[0].result); S.test.parts.push({ stage: D.stage, log: D.log || [], total: sc.total, sub: sc.parts });
        const trk = S.test.track === 'tox' ? 'tox' : 'gen'; const form = E.TEST_TRACKS[trk][S.test.form || 'A'];
        if (S.test.parts.length < form.length) { S.debrief = null; H.startStage({ id: form[S.test.parts.length] }); window.scrollTo(0, 0); return; }
        const rec = { who: (S.ui.who || '').trim(), phase: S.test.phase, form: S.test.form || 'A', at: (() => { const d = new Date(), z = (n) => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()); })(), parts: S.test.parts, total: Math.round(S.test.parts.reduce((a, p) => a + p.total, 0) / S.test.parts.length) };
        rec.sheet = E.makeSheet(rec); tests(trk)[rec.phase] = rec; S.ui.ttrack = trk; sendSheet(trk, rec.phase); const ga = E.achCheck(S, null); if (ga.length) flash('🏆 ' + t('achNew') + ':' + ga.map((id) => Tp(E.ACH.find((x) => x.id === id).n)).join('、')); S.test = null; S.debrief = null; S.ui.screen = 'test'; beep('shift'); window.scrollTo(0, 0); return;
      } S.ui.screen = 'debrief'; beep('shift'); window.scrollTo(0, 0); },
    quickNext: () => { const q = E.quickPool(S.rank).filter((x) => x.id !== (S.debrief && S.debrief.stage)); if (q.length) H.startStage({ id: q[Math.floor(Math.random() * q.length)].id }); },
    retryNode: () => { const D = S.debrief; const ts = D.beds.filter((e) => e.result && !e.result.pass).map((e) => (e.result.fixT != null ? e.result.fixT : e.arr)); const target = ts.length ? Math.min.apply(null, ts) : 0; let pick = snaps[0]; for (const s of snaps) if (s.t <= target) pick = s; S.shift = JSON.parse(pick.j); S.shift.done = false; snaps = snaps.filter((s) => s.t <= pick.t); S.debrief = null; toastSeen = S.shift.inbox.length; S.ui.screen = 'shift'; S.ui.sel = 'station'; },
    speak: (d) => { const p = S.debrief.phr.filter((x) => x.k !== 'chart')[+d.i]; try { const u = new SpeechSynthesisUtterance(p.en); u.lang = 'en-US'; u.rate = 0.92; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { /* 無語音時仍可閱讀 */ } return 'norender'; },
    toggleZh: () => { S.ui.hideZh = !S.ui.hideZh; },
    saveRules: (d) => { try { const o = JSON.parse($('#rules').value); if (!o.dx || !o.dx.core || !Array.isArray(o.tx)) throw 0; S.overrides[d.id] = o; save(); $('#tmsg').textContent = tp('saved'); } catch (e) { $('#tmsg').textContent = tp('badJson'); } return 'norender'; },
    restoreRules: (d) => { delete S.overrides[d.id]; }
  };
  function run(name, data) {
    const h = H[name]; if (!h) return; const tabBefore = S.ui.tab; const before = S.shift ? S.shift.clock : null; const wasOver = !!(S.shift && S.shift.over); const r = h(data);
    const after = S.shift ? S.shift.clock : null;
    if (S.shift && S.shift.over && !wasOver) { const e = S.ui.sel && S.ui.sel.startsWith('bed:') ? E.bed(S, +S.ui.sel.split(':')[1]) : null; if (e && !e.closed && !e.handed && e.status === 'bed') S.ui.tab = E.nextStep(S, e).tab; }
    if (before != null && after != null && after > before) { tPrev = before; lastDt = after - before; } else { tPrev = Infinity; lastDt = 0; }   // 這次動作花了多少時間;用來標示剛取得的資訊
    const sel0 = lastSel;
    if (r !== 'norender') render(); lastDt = 0; lastSel = S.ui.sel || '';
    // 手機(單欄):換床或換步驟後,把畫面捲到該看的地方,不用自己往下找
    if (S.ui.screen === 'shift' && r !== 'norender' && window.innerWidth >= 700 && window.innerHeight < 560) { // 手機橫向(兩欄):床邊面板自己捲動,換床回到頂端,換步驟捲到提示列
      const pn = document.querySelector('#panel'), hb = document.querySelector('.nexthint');
      if (pn && lastSel !== sel0) pn.scrollTop = 0; else if (pn && hb && (name === 'tab' || name === 'stepNext' || name === 'stepPrev' || tabBefore !== S.ui.tab)) pn.scrollTop += hb.getBoundingClientRect().top - pn.getBoundingClientRect().top - 4;
    }
    if (S.ui.screen === 'shift' && window.innerWidth < 700 && r !== 'norender') { const el = lastSel !== sel0 ? document.querySelector('#panel') : (name === 'tab' || name === 'stepNext' || name === 'stepPrev' || tabBefore !== S.ui.tab) ? document.querySelector('.nexthint') || document.querySelector('.tabs') : null; if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start' }); }
  }
  function onClick(ev) { const el = ev.target.closest('[data-a]'); if (!el || el.disabled) return; if (!H[el.dataset.a]) return; run(el.dataset.a, el.dataset); }
  /* 鍵盤快捷鍵(值班畫面,且焦點不在輸入欄位時) */
  function onKey(ev) {
    if (S.ui.screen === 'hunt' && hunt && hunt.phase === 'ask' && !ev.repeat && !ev.ctrlKey && !ev.metaKey && !ev.altKey && /^[0-9]$/.test(ev.key)) { const b = document.querySelector(ev.key === '0' ? '[data-a="huntMore"]:not(:disabled)' : `[data-a="huntPick"][data-n="${ev.key}"]`); if (b) { ev.preventDefault(); b.click(); } return; }   /* 線索推理:1–8 選診斷,0 再看一條 */
    if (S.ui.screen === 'speed' && quiz && quiz.phase === 'ask' && !ev.repeat && !ev.ctrlKey && !ev.metaKey && !ev.altKey && '1234'.includes(ev.key) && ev.key.length === 1) { const b = document.querySelectorAll('[data-a="speedPick"]')[+ev.key - 1]; if (b) { ev.preventDefault(); b.click(); } return; }
    if (!S.shift || S.ui.screen !== 'shift' || S.ui.view || ev.ctrlKey || ev.metaKey || ev.altKey) return; if (intro === S.shift.stage || paper === S.shift.stage) return;   /* 開場卡或紙上演練開著時,快捷鍵不動到後面的畫面 */ const tg = ev.target; if (tg && tg.matches && tg.matches('input,select,textarea')) return;
    const k = ev.key.toLowerCase(); const press = (sel) => { const el = document.querySelector(sel); if (el && !el.disabled) { ev.preventDefault(); el.click(); } };
    if (ev.key.toLowerCase() === 'a') return press('.left .btnrow [data-a="autoNav"]');
    if (ev.key === 'ArrowRight') return press(S.ui.guide ? '.guide .gfoot [data-a="stepNext"]' : '.stepnav [data-a="stepNext"]'); if (ev.key === 'ArrowLeft') return press(S.ui.guide ? '.guide .gfoot [data-a="tab"]' : '.stepnav [data-a="tab"]');   /* 引導視窗開著時步驟按鈕在視窗裡 */
    if ('1234'.includes(k) && k.length === 1) press(`.nav [data-sel="bed:${k}"]`); else if (k === 's') press('.nav [data-sel="station"]'); else if (k === 'p') press('.nav [data-sel="phone"]');
    else if (k === 'n') press('.btnrow > [data-a="skip"]'); else if ('qwer'.includes(k) && k.length === 1) { const tabs = document.querySelectorAll('.tabs [data-a="tab"]'); const el = tabs['qwer'.indexOf(k)]; if (el) { ev.preventDefault(); el.click(); } }
  }
  function onChange(ev) {
    const el = ev.target; const path = el.dataset && el.dataset.d; if (!path) return;
    const root = el.dataset.ui ? { ui: S.ui } : E.bed(S, curBed()).draft;
    if (el.type === 'checkbox') { const a = (getPath(root, path) || []).slice(); const i = a.indexOf(el.dataset.v); if (el.checked && i < 0) a.push(el.dataset.v); if (!el.checked && i >= 0) a.splice(i, 1); setPath(root, path, a); }
    else if (el.type === 'radio') setPath(root, path, el.dataset.v); else setPath(root, path, el.value);
    if (el.dataset.rr) render(); else save();
  }
  /* 預先載入:首頁只載白天背景與人物;影像判讀圖等開班時才載這一班病例會用到的(手機省流量) */
  const preloaded = {}; let preShift = null;
  const getImg = (src) => { if (preloaded[src]) return; preloaded[src] = 1; const im = new Image(); im.decoding = 'async'; im.src = src; };
  /* 首頁只先抓白班背景(首頁橫幅也用它);角色圖等瀏覽器有空再抓,不和首頁的顯示搶頻寬。省流量模式不預抓。 */
  function preload() { getImg('assets/bg_day.webp'); const conn = navigator.connection; if (conn && conn.saveData) return; const cast = () => Object.keys(OC.CAST || {}).forEach((k) => getImg('assets/cast/' + k + '.webp')); if (window.requestIdleCallback) window.requestIdleCallback(cast, { timeout: 2000 }); else setTimeout(cast, 600); }
  function preloadShift() {
    const sh = S.shift; if (!sh) return; const conn = navigator.connection; if (conn && conn.saveData) return;
    if (sh.light === 'night') getImg('assets/bg_night.webp');
    const ras = new Set(OC.VIS_RASTER || []); const ids = new Set();
    for (const e of sh.beds) JSON.stringify(OC.cases[e.caseId] || {}).replace(/"v":"([a-z_0-9]+)"/g, (m, id) => { if (ras.has(id)) ids.add(id); return m; });
    const later = (f) => (window.requestIdleCallback ? window.requestIdleCallback(f, { timeout: 1500 }) : setTimeout(f, 800));   /* 畫面一直有動畫時不一定等得到閒置,所以設最長等待 */
    later(() => ids.forEach((id) => getImg('assets/vis/' + id + '.webp')));
  }
  /* 網址加 #test(毒物)或 #test-gen(一般急症):打開首頁並直接捲到前後測,老師可以把這個網址發給學生 */
  function gotoTest() {
    const m = /^#test(-gen|-tox)?$/.exec(location.hash); if (!m) return; S.ui.screen = 'home'; S.ui.view = null; render();
    const go = () => { const el = document.getElementById(m[1] === '-gen' ? 'test-gen' : 'test-tox'); if (el) window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - document.getElementById('top').offsetHeight - 8)); };
    go(); setTimeout(go, 300);
  }
  function boot() {
    preload(); loadSave(); document.addEventListener('click', onClick); document.addEventListener('toggle', (ev) => { const d = ev.target; if (d && d.matches && d.matches('details.common')) S.ui.commonOpen = d.open; if (d && d.matches && d.matches('details.looks')) S.ui.looksOpen = d.open; }, true);   /* 選單開合記下來,重畫(例如切換語言)後維持原狀 */ document.addEventListener('change', onChange);
    document.addEventListener('keydown', onKey);
    document.addEventListener('keydown', (ev) => { if (ev.key !== 'Enter' || ev.isComposing || ev.keyCode === 229 || !ev.target || !ev.target.id) return; if (ev.target.disabled) return; if (ev.target.id === 'grokq') { ev.preventDefault(); run('grokAsk', {}); } else if (ev.target.id === 'grokkey') { ev.preventDefault(); run('grokKey', {}); } });   /* 中文輸入法選字時的 Enter 不送出 */
    document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && !S.ui.view && S.ui.guide && S.ui.screen === 'shift') { S.ui.guide = false; render(); } });
    document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && S.ui.view) { S.ui.view = null; render(); return; } if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches && ev.target.matches('g[data-a],.vimg[data-a]')) { ev.preventDefault(); onClick(ev); }
      if (ev.key === 'Tab' && S.ui.view) {   /* 影像視窗開著時,Tab 只在視窗裡循環 */
        const vc = document.querySelector('.vcard'); if (!vc) return; const fs = [...vc.querySelectorAll('button:not(:disabled),[tabindex="0"]')]; if (!fs.length) return;
        const i = fs.indexOf(document.activeElement); if (ev.shiftKey ? i <= 0 : i === fs.length - 1) { ev.preventDefault(); fs[ev.shiftKey ? fs.length - 1 : 0].focus(); }
      } });
    try { render(); } catch (e) { rescue(); } gotoTest(); window.addEventListener('hashchange', gotoTest);
    /* 離線快取(sw.js):正式網站才啟用;本機開發預設不啟用,要測試時在網址加 ?sw=1 */
    try { if ('serviceWorker' in navigator && (location.protocol === 'https:' || /[?&]sw=1/.test(location.search))) window.addEventListener('load', () => {
        /* 第一次來的時候,程式與樣式在離線快取接手前就載完了,不會被存下來;等它接手後再要一次(瀏覽器自己的快取會直接給,幾乎不花流量),這樣只開過一次也能離線開啟 */
        const first = !navigator.serviceWorker.controller;
        navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => {
          if (!first) return; const warm = () => { const urls = [location.pathname]; document.querySelectorAll('script[src],link[rel="stylesheet"][href],link[rel="manifest"][href],link[rel="icon"][href]').forEach((el) => urls.push(el.src || el.href)); urls.push('assets/bg_day.webp'); urls.forEach((u) => fetch(u).catch(() => {})); };
          if (navigator.serviceWorker.controller) warm(); else navigator.serviceWorker.addEventListener('controllerchange', warm, { once: true });
        }).catch(() => {}); }); } catch (e) { /* ignore */ }
  }
  OC.ui = { boot, get state() { return S; }, render };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
