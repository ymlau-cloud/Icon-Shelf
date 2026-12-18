# 7.0 Chrome 驗收
原版 SHA256 AC3F1482E0E8A62BC73DECE5A776A3C7832DBACCC1D70D09DBF1F02C806664C0。從第一段 script 至檔尾逐位元組一致。
隔離 Chrome 離線測試頁寬 320、390、768、820、1024、1280、1440、1920，主頁無水平溢出及額外內捲軸。320、390、801、1440 檢查設定、標籤、紀錄、常用色及六款圖示模式。1280 × 720 檢查右欄及外框展開狀態。
收藏數量 1、跨搜尋選取 2，實際產生 ZIP、SVG、PNG、設定 JSON。未測試線上 API、剪貼簿、舊資料匯入及實體手機。可於專案根目錄執行 node qa/qa.cjs 重跑，需本機 Codex runtime 的 Playwright 和 Chrome。qa0–2 為調整期間的截圖，最終版見 previews。
