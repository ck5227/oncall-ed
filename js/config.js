/* On Call: ED — 部署設定。
   submitUrl:成績單收件後端的網址(Google Apps Script 網頁應用程式,安裝方式見 backend/README.md)。
   留空 = 不自動傳送,學員照舊用「複製」把成績單交給教師。這個網址是公開的,不是密碼;教師金鑰不要寫在這裡。 */
(function () {
  const G = typeof window !== 'undefined' ? window : globalThis;
  const OC = (G.OC = G.OC || {});
  OC.CONFIG = { submitUrl: '' };
})();
