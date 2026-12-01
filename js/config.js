/* On Call: ED — 部署設定。
   submitUrl:成績單收件後端的網址(Google Apps Script 網頁應用程式,安裝方式見 backend/README.md)。
   留空 = 不自動傳送,學員照舊用「複製」把成績單交給教師。這個網址是公開的,不是密碼;教師金鑰不要寫在這裡。 */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  const OC = (G.OC = G.OC || {});
  OC.CONFIG = { submitUrl: 'https://script.google.com/macros/s/AKfycbznn7u2D7X2S9keY_vosiJ2Ikm6tLOHckhNb2ujcLZ6LJnVoHnM5RGCEuFs48b_UAOdSw/exec',
    /* 臨床毒物學精要 ToxWeb:遊戲裡的延伸閱讀連結。留空就不顯示任何連結 */
    toxweb: 'https://ck5227.github.io/toxicology/' };
  /* 各毒物題對應的 ToxWeb 專頁(相對於 toxweb);沒有專頁的題目連到總覽 */
  OC.TOXWEB = { tox_op: 'organophosphate/', tox_apap: 'acetaminophen/', tox_tca: 'tca/', tox_co: '', tox_bb: 'ccb-betablocker/', tox_ccb: 'ccb-betablocker/', tox_meoh: 'methanol/', tox_sal: 'salicylates/', tox_snake_h: '', tox_snake_n: '' };
})();
