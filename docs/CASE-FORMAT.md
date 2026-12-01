# 病例資料與通關規則格式

病例放在 `data/cases-a.js`、`data/cases-b.js`,共用目錄(醫囑、理學檢查、診斷、來源)在 `data/catalog.js`。
所有文字都是 `[繁中, English]` 一對。教師也可以在遊戲首頁的「教師模式」直接編輯某病例的 `rules`(存在瀏覽器,立即生效)。

## 病例欄位

| 欄位 | 說明 |
|---|---|
| `age` `sex` `arrive` `cc` | 床頭卡:年齡、性別、到院方式(`walk` / `119` / `transfer`)、主訴 |
| `triage` | `lv` 檢傷級數、`why` 分級理由;`up:{t,lv,why}` 候診超過 t 分鐘未接診時升級 |
| `emt` / `report` | 119 現場交班;VS 關卡的學員報告 |
| `course` | 生命徵象病程。依序套用所有條件成立的項目,後者覆蓋前者 |
| `events` | 病況事件(病人或護理師說的話)。`dr` 為對應的醫師交班語域 |
| `hx` | 問診項目:`s` 來源(pt/fam/emt/chart/res)、`q` `a`、`k` 關鍵、`w` 可取得條件、`imp` 可能改變的決策 |
| `pe` | 各部位所見清單,取最後一個條件成立者;未列部位回傳正常所見,未檢查顯示「未評估」 |
| `res` | 各檢查的結果清單,以**執行當下**的條件決定 |
| `consult` | 各科回覆,以回覆當下的條件決定 |
| `pre` | 開班前已存在的醫囑、已知病史(多床與 VS 關卡用) |
| `esc` | 升級條件/返家注意事項選項,`ok:1` 為正確 |
| `v`(寫在 `res` 或 `pe` 的項目上) | 對應的模擬影像代號(`js/visuals.js` 的 `OC.VIS`)。有 `v` 的結果要先判讀才顯示正式報告;沒寫時,心電圖/X 光/CT 的預設正常結果使用 `OC.VIS_DEFAULT` |
| `atyp` | 不典型表現的說明,只在下班回顧顯示 |

## 條件式 `w`

| 鍵 | 意義 |
|---|---|
| `t` / `tlt` | 到院後經過 ≥ t 分 / < tlt 分 |
| `done` / `any` / `notDone` | 全部已做 / 任一已做 / 皆未做 |
| `since:{ids,m}` | ids 任一項已執行滿 m 分鐘 |
| `within:{id:m}` | 該項於到院(候診病人為接診)後 m 分鐘內執行 |
| `before:[a,b]` | a 已做且早於 b |
| `re:{what,after}` / `re:{what,afterT}` | 在某治療之後 / 到院 afterT 分之後,又做了一次 what |
| `dispo` `next` `keys` | 提交時的動向、Clerk 的下一步、Clerk 勾選的關鍵發現數 |
| `or` `not` | 邏輯組合 |

行為代號:醫囑代號本身表示「已執行」;`ord:x` 已開立;`seen:x` 已簽收結果;`hx:x`、`pe:x`、`vit`、`consult:科別`。

## 通關規則 `rules`

```js
rules: {
  dx:   { core: [...], syn: [...], must: [...], confirm: w, verify: w, q: {...} },
  tx:   [{ l, w, why, src, st }],   // ② 治療
  re:   [{ l, w, why, src, st }],   // ③ 再評估
  resp: [{ w, ok: [...] }],         // 治療反應判讀:取第一個條件成立者
  dispo:[{ w, ok: [...] }],         // 可接受動向
  crit: [{ id, l, w, clue, fix, src, st }]  // ④ 重大錯誤
}
```

- **① 診斷**:工作診斷在 `core` → 通過。在 `syn` 且 `confirm` 尚未成立 → 需列出 `must` 並滿足 `verify` 才通過;`confirm` 已成立還只給 `syn` → 不通過。
- **② 治療**:`w` 用 `any` / `or` 就能表達「有依據的替代方案」;用 `notDone` 可表達「適當的暫緩」。
- **③** 另有內建檢查:已回報結果皆簽收、未完成事項有負責人、治療反應判讀、動向、升級條件。
- **④** 任何一條成立即須補考,其他得分無法抵銷。`clue` 用來在回顧頁列出「當時已出現的線索」與最早可修正時間。
- `st: "pending"` = 待審:回顧頁會顯示,但不計入門檻。
- `src` 對應 `OC.REFS` 的代號。

改完資料後請執行 `node tests/run-tests.js` 與 `node tools/gen-evidence.js`。
