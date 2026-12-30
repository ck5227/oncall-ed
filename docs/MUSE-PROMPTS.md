# MUSE AI 素材提示詞(急診常見病例影像、配樂)

寫於 2026-12-10。給 MUSE AI 產生素材用;產生後放進專案,再由程式接上病例。

## 目前狀態(2026-12-23)

| 素材 | 狀態 |
|---|---|
| `u_tptx`、`u_apo`、`s_nsti` | 已接進遊戲(第一批原圖,2026-12-22 同意) |
| `u_nsti`、`s_urtic` | 已接進遊戲(重畫版,2026-12-23 同意) |
| `u_gall` | 已接進遊戲(第三版,2026-12-23 同意) |
| `calm.mp3`、`urgent.mp3` | 已接進遊戲(2026-12-23 同意) |
| `k_sbo`、`x_copd` | 重畫後仍不對,沒有接;病例維持文字報告 |
| `x_tptx`、`x_apo`、`x_pelvis`、`c_sbo` | 第一批就太接近正常,沒有下載也沒有接 |

經驗:MUSE 畫超音波和皮膚照片可用,X 光與 CT 容易畫回接近正常的解剖。下面的提示詞是最後使用的版本。

## 共通規則(每張影像都要附上)

- **這些是教學用的模擬影像**,不是真實病人。產生後一定要由急診醫師確認表現正確,才會接進遊戲;看起來不對就重畫,不要將就。
- **影像上不要有任何文字**:不要字母、數字、標尺、浮水印、醫院名稱、病人資料。左右標記(L/R)與「SIM」字樣由遊戲自己疊上去,AI 畫的字常常是錯的。
- **放射影像一律灰階**,方位照臨床慣例:胸部與骨盆 X 光是病人的右側在畫面左邊;CT 冠狀切面同樣病人右側在畫面左邊。
- **皮膚照片**:不要拍到臉、刺青、首飾或任何能認出人的特徵;背景是素色床單或檢查台;光線平均,不要血腥誇張。
- **尺寸**:照下表的長寬比產生,解析度可以更大,接進遊戲時會縮到表上的尺寸並轉成 WebP。
- **檔名**照下表,放到 `assets/vis/`。

## 影像清單(12 張)

| 檔名 | 病例 | 檢查 | 尺寸(寬×高) |
|---|---|---|---|
| `x_tptx` | 從鷹架摔下來(張力性氣胸) | 胸部 X 光 | 800×900 |
| `u_tptx` | 同上 | 肺部超音波 M 模式 | 640×480 |
| `x_apo` | 半夜喘到坐起來(急性肺水腫) | 胸部 X 光 | 800×900 |
| `u_apo` | 同上 | 肺部超音波 B-lines | 640×480 |
| `k_sbo` | 肚子絞痛吐一整天(小腸阻塞) | 站姿腹部 X 光 | 800×960 |
| `c_sbo` | 同上 | 腹部 CT 冠狀切面 | 800×600 |
| `s_nsti` | 小腿紅腫痛到不能碰(壞死性筋膜炎) | 外觀照片 | 800×600 |
| `u_nsti` | 同上 | 軟組織超音波 | 640×480 |
| `x_pelvis` | 機車車禍骨盆痛(開書型骨盆骨折) | 骨盆 X 光 | 800×640 |
| `x_copd` | 喘了三天一直想睡(COPD 惡化) | 胸部 X 光 | 800×900 |
| `u_gall` | 上腹痛到背後(膽結石胰臟炎) | 膽囊超音波 | 640×480 |
| `s_urtic` | 吃完蝦子全身起疹(過敏性休克) | 皮膚照片 | 800×600 |

### 提示詞(英文給 AI;每則都要加上「共通規則」那段的英文版)

共通英文段(每則最後貼上):

> Simulated medical teaching image, realistic clinical appearance, anatomically correct. Absolutely no text, letters, numbers, labels, rulers, arrows, watermarks or annotations anywhere in the image.

1. **`x_tptx`**(800×900,直式)
   > Grayscale frontal (AP) chest radiograph of a young adult man after blunt chest trauma, showing a large right tension pneumothorax: no lung markings in the right hemithorax, the right lung collapsed toward the hilum, the trachea and mediastinum shifted to the left, the right hemidiaphragm flattened and pushed down, widened right intercostal spaces, fractures of the right 5th to 7th ribs laterally, and subcutaneous emphysema in the right chest wall. Left lung normal. Patient's right side on the left of the image.

2. **`u_tptx`**(640×480)
   > Grayscale lung ultrasound M-mode image (with the small B-mode reference image above it, as on a real ultrasound screen) showing the "barcode" or "stratosphere" sign: only horizontal parallel lines above and below the pleural line, no granular "seashore" pattern, indicating absent lung sliding from a pneumothorax.

3. **`x_apo`**(800×900,直式)
   > Grayscale frontal (PA) chest radiograph of an elderly woman with acute cardiogenic pulmonary edema: enlarged heart (cardiothoracic ratio about 0.6), bilateral perihilar "bat-wing" alveolar opacities, Kerley B lines at both lung bases, upper-lobe vascular diversion, and small bilateral pleural effusions blunting both costophrenic angles. No pneumothorax.

4. **`u_apo`**(640×480)
   > Grayscale lung ultrasound image with a curvilinear probe showing multiple (more than three) vertical hyperechoic B-lines arising from the pleural line and extending to the bottom of the screen without fading, erasing the A-lines, typical of pulmonary edema.

5. **`k_sbo`**(800×960,直式)
   > Grayscale upright (erect) abdominal radiograph of an older man with small bowel obstruction: multiple dilated small bowel loops in the central abdomen with valvulae conniventes crossing the full width of the bowel, several air-fluid levels at different heights in a "step-ladder" pattern (each one a flat boundary with black gas above and grey fluid below, never a white bar or line), very little gas in the colon and rectum, and a surgical staple line in the right abdomen from a previous right hemicolectomy. No free air under the diaphragm.

6. **`c_sbo`**(800×600,橫式)
   > Grayscale coronal contrast-enhanced CT of the abdomen and pelvis showing adhesive small bowel obstruction: multiple dilated fluid-filled small bowel loops up to about 4 cm, a transition point in the right lower abdomen near the site of a previous operation, collapsed distal ileum and collapsed colon, a small amount of fluid between loops, and normally enhancing bowel walls (no ischemia, no closed loop, no free air). Patient's right side on the left of the image.

7. **`s_nsti`**(800×600,橫式)
   > Clinical photograph of the right lower leg of a middle-aged man, from ankle to just below the knee, lying on a plain hospital sheet: diffuse red, swollen, shiny skin with the swelling extending beyond the redness, two tense hemorrhagic (dark red-purple) blisters just above the ankle, a small dusky violet-grey patch of skin, and a tiny scabbed puncture wound at the ankle. Realistic but not graphic, no open wound, no surgical incision. No face, tattoos or jewelry.

8. **`u_nsti`**(640×480)
   > Grayscale soft tissue ultrasound of the calf with a high-frequency linear probe, about 4 cm depth, layers running straight across the full width of the image. From top to bottom: thin bright skin; swollen, hazy subcutaneous fat with subtle "cobblestoning" (irregular, flattened, angular bright fat lobules of uneven size, separated by a fine branching network of thin dark fluid strands, blending into the surrounding tissue); a thickened, irregular, slightly blurred bright deep fascia; a thin dark fluid layer running directly along the fascia, only about one tenth of the image height, uneven in thickness, with slightly ragged edges and a few faint internal echoes; then normal striated calf muscle filling the lower part. The fluid must be a thin film along the fascia, not a thick smooth black band, not a cyst, abscess or blood vessel. The fat lobules must not be round balls and must not be enclosed in a capsule like a mass. No gas artifacts.

9. **`x_pelvis`**(800×640,橫式)
   > Grayscale frontal (AP) pelvic radiograph of an adult man after a motorcycle crash, showing an "open-book" pelvic fracture: diastasis of the pubic symphysis of about 4 cm and widening of the right sacroiliac joint, with both hips located. No pelvic binder. Patient's right side on the left of the image.

10. **`x_copd`**(800×900,直式)
    > Grayscale frontal (PA) chest radiograph of an elderly man with severe COPD: markedly hyperinflated lungs with both hemidiaphragms low and clearly flat, almost straight rather than dome-shaped, more than ten posterior ribs visible above the diaphragm, a long narrow vertical heart, increased lucency of both lungs and reduced peripheral vascular markings. No consolidation, no pneumothorax, no pulmonary edema.

11. **`u_gall`**(640×480)
    > Grayscale abdominal ultrasound (curvilinear probe, fan-shaped image) of the gallbladder in long axis. The gallbladder is a large pear-shaped, completely black, fluid-filled lumen with a thin smooth bright wall, in the upper-middle part of the image, surrounded by uniform mid-grey liver. Three or four gallstones of different sizes and slightly irregular shape lie INSIDE the black lumen, resting on the inner surface of the lower (deep) wall, with black bile visible above and around them; no stone crosses, touches the outside of, or lies beyond the wall. Each stone is brightest only on its upper surface, as a curved bright cap facing the probe, and fades to dark below, not a uniformly white ball. Behind the stones there is one clean, dark acoustic shadow: a continuous dark band that starts at the stones, crosses the lower gallbladder wall, and runs all the way down to the bottom edge of the image without ending or fading, following the direction of the ultrasound beam and widening slightly with depth. The tissue on both sides of the shadow stays normal grey. No wall thickening, no pericholecystic fluid.

12. **`s_urtic`**(800×600,橫式)
    > Clinical photograph of the upper back, shoulder and arm of a 34-year-old woman, seen from behind and cropped below the neck, with acute generalized urticaria: many raised pale-pink wheals of varying size with surrounding red flare, some merging into large irregular plaques, on diffusely flushed skin. No face, chin, hair, tattoos or jewelry; plain background.

### 接進遊戲時要做的事(由我做)

- 每張縮到表上的尺寸、轉 WebP,放到 `assets/vis/`。
- 在 `js/visuals.js` 登記這張圖,並依實際畫面標出病灶框。
- 在病例的檢查結果加上 `v: '檔名'`,讓結果旁邊顯示影像。
- 醫師確認之前,不會接進遊戲。

## 配樂

目前的配樂是瀏覽器用程式即時合成的(`js/music.js`),分兩種情緒:平時與緊急。換成 MUSE AI 做的曲子時,照下面兩首的規格:

- **兩首都要能無縫循環**,長度 60–90 秒,開頭與結尾的速度、調性、音量要接得起來。
- **不要人聲、不要歌詞**,不要模仿任何現有作品或作曲家的旋律。
- **音量要比一般音樂小**,因為底下還有提示音;不要突然的爆音。
- **格式**:MP3(或 OGG),檔案越小越好(每首最好 1.5 MB 以內)。
- **檔名**:`assets/music/calm.mp3`、`assets/music/urgent.mp3`。
- **授權**:要能放進公開的 GitHub 專案、免費給學員使用。

1. **`calm`(平時:護理站、看病人、寫病歷)**
   > Gentle, relaxed solo piano in D major, about 54 BPM, warm and reassuring like a quiet hospital night shift, simple repeating chord progression with a soft melody, no percussion, no vocals. Seamless loop, 60–90 seconds, low and even volume suitable as background under game sound effects.

2. **`urgent`(緊急:病人惡化、重大事件)**
   > Tense but controlled cinematic string ostinato in D minor, about 138 BPM, driving repeated cello and viola figures with light timpani pulses, a sense of urgency without panic or horror, no vocals, no big crashes. Seamless loop, 60–90 seconds, steady volume suitable as background under game alerts.

## 夥伴圖(5 張,裝扮用)

寫於 2026-12-30。取代現在的表情符號;不是醫學影像。狀態:五張都已接進遊戲(2026-12-30)。

- **每張一隻**,正方形 1024×1024 以上,全身入鏡、四周留白。
- **背景一定要純洋紅(#FF00FF)**,程式靠這個顏色去背;夥伴身上不要有洋紅、粉紅、紫色。
- **畫風要跟現有角色一致**。MUSE 能附參考圖的話,附上 `assets/src/cast_staff.jpg`。
- 在遊戲裡只有約 30–40 px 高,所以輪廓要簡單、頭要大、配件最多一兩樣。
- 檔名:`buddy_cat`、`buddy_penguin`、`buddy_owl`、`buddy_robot`、`buddy_dragon`,原圖在 `assets/src/buddy_*.jpg`;重做去背縮圖:`python tools/make-cast.py buddy`。

共通英文段(每則最後貼上):

> Cute chibi game sprite, big head and small body, thick clean dark-brown outline, soft cel shading, warm friendly colors, three-quarter view facing slightly to the lower left, full body visible, standing on nothing, centered with empty space on all sides. One single character only. Simple bold silhouette that stays readable at very small size. Flat solid pure magenta background (#FF00FF), no gradient, no floor, no cast shadow. No magenta, pink or purple on the character. Original design, not resembling any existing mascot or franchise character. No text, letters, numbers, logos or watermark.

1. **`buddy_cat`**(夜班貓,3 級)
   > A sleepy but loyal orange tabby cat standing on four legs, tail curled up, half-closed eyes and a small smile, wearing a tiny teal scrub cap and a small stethoscope around its neck.

2. **`buddy_penguin`**(巡房企鵝,5 級)
   > A round little penguin standing upright, navy-blue back and white belly, orange beak and feet, wearing a tiny open white doctor's coat and holding a small plain clipboard under one flipper, confident look.

3. **`buddy_owl`**(值班貓頭鷹,7 級)
   > A chubby brown owl standing upright, cream-colored chest, very large wide-awake amber eyes, small ear tufts, wearing a teal scrub top and holding a small white coffee cup with one wing.

4. **`buddy_robot`**(送藥機器人,9 級)
   > A small friendly delivery robot with a rounded white and teal body, two small wheels, a dark rounded screen face showing two simple glowing cyan eyes, a short antenna, and an open tray on its front carrying one plain amber medicine bottle with no label.

5. **`buddy_dragon`**(急診小龍,10 級)
   > A small chubby baby dragon standing upright, emerald-green scales and pale-yellow belly, tiny rounded wings, short golden horns, cheerful open-mouth smile, wearing a small golden-yellow cape and a stethoscope around its neck. No fire.

收到圖後由我做:去背、縮圖轉 WebP、換掉場景與首頁卡片的表情符號、檢查小尺寸看不看得清楚。
