/* 前端設定：部署時填入以下三個值（說明見 docs/部署說明.md）
 * 這些值不是機密（任何人打開網頁都看得到），可以放進 GitHub。
 * 真正的機密（Messaging API token 等）只存在 Google 試算表「設定」工作表，不要寫在這裡。 */
window.APP_CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbyh_RNQKhP-v1KInGMO5MyAXVw0ol1mglCKy55lMxCeAHq48pjQ6iAUh5aIJ9ko_8NI7g/exec',          // Apps Script 網頁應用程式網址，例如 https://script.google.com/macros/s/xxxx/exec
  STUDENT_LIFF_ID: '2012967365-G7QvNInW',  // 學生專區 LIFF ID，例如 2001234567-AbCdEfGh
  TEACHER_LIFF_ID: '2012967365-Vk5Un3y2'   // 教師專區 LIFF ID
};
/* API_URL 留空時，頁面會以「展示模式」執行（不連 LINE、資料不保存） */
