PORTFOLIO V1.3｜更新安裝說明

一、先在 GitHub Code → Download ZIP 備份現有網站。
二、將本 ZIP 解壓縮。上傳以下檔案到現有 GitHub 儲存庫根目錄：
  index.html、app.js、style.css、media.js、load.js、admin/ 整個資料夾。
  README 可選擇不上傳。不要把最外層資料夾或 ZIP 上傳。
  本更新包刻意沒有 data.js 和 assets，請保留原有檔案，不要刪除或替換。
  GitHub 需能辨識 admin/index.html、admin/admin.js、admin/admin.css 三個檔案。
三、Commit changes 後確認 Actions 中 pages build and deployment 完成。
四、前台與 /admin/ 各按 Ctrl+F5，再用原本 GitHub 權杖連線。
  權杖只需要本儲存庫 Contents: Read and write，請勿分享或寫入程式碼。

使用：
  Showreel：網站設定 → Showreel 網址或素材路徑，貼 YouTube / Vimeo 連結，
  離開欄位後可以按預覽。也可選 MP4 / WebM / GIF 上傳，單檔 20 MiB。
  作品：新增／選擇 → 填名稱、分類、描述 → 更換封面／多選內頁圖片 →
  填影片網址或上傳影片 → 發布全部修改。作品清單的上下箭頭可調整順序。
  上傳只會先加入暫存，發布成功才提交 GitHub；請確認 Pages 部署完成。
  PDF：上傳檔案或貼 HTTPS PDF 連結，前台完整作品集按鈕會優先開啟新版 PDF。
  YouTube：影片須公開或不公開（Unlisted），並允許嵌入；若播放器被限制，可另開影片。
  Vimeo：需允許網站嵌入；不公開影片要保留完整含 privacy hash 網址。
  MP4：建議 H.264 + AAC；不支援的編碼可能仍無法播放。

測試範圍：Node 語法檢查、網址解析、模擬 GitHub API 連線及發布（四個素材 blob + data.js）、
資料重新讀取、版本衝突阻擋、無效網址阻擋、前台 DOM 模擬（分類、MP4 元素、YT iframe、Email）。
本環境 Chromium 被管理政策阻擋，未完成實際瀏覽器驗收，未使用你的 GitHub 權杖，
也未實際部署或測試真實 YouTube/Vimeo 串流。發布後須在你的網站驗收。
