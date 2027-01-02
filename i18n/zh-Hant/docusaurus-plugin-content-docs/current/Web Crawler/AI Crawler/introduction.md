---
title: AI Crawler 基礎
sidebar_position: 1
slug: /web-crawler/ai-crawler
description: 認識瀏覽器請求、JSON，以及 AI 怎麼協助撰寫資料擷取程式。
---

網頁不用重新整理，也能向伺服器取得資料。例如在書籍目錄按下「載入書籍」時，瀏覽器會送出一個請求，伺服器回傳資料，網頁再顯示結果。這類回應經常使用 **JSON** 格式。

這個分類的 **AI Crawler**，指的是用 AI 協助撰寫資料擷取程式。要抓什麼、是否有權限、結果對不對，仍然要由你確認。

## Reverse API Engineer 在做什麼？

[Reverse API Engineer](https://github.com/kalil0321/reverse-api-engineer) 是這支 [Facebook Reel](https://www.facebook.com/reel/1671598874510652) 畫面上介紹的工具。依官方說明，工具可把瀏覽器的網路請求當作輸入，請模型草擬用戶端程式。**用戶端**就是負責送出請求、讀取回應的程式。它不會替網站建立官方 API。

**HAR**（HTTP Archive）是記錄瀏覽器請求和回應的檔案。這個工具有些模式會儲存 HAR，有些不會。[v0.19.0 發行說明](https://github.com/kalil0321/reverse-api-engineer/releases/tag/v0.19.0) 也介紹了從已儲存的紀錄在本機產生用戶端的選項。工具原始碼採 [MIT 授權](https://github.com/kalil0321/reverse-api-engineer/blob/v0.19.0/LICENSE)，但不代表模型使用免費。模型可能需要帳號、訂閱、API key，或本機執行環境。

## 先選最簡單的方法

- 網站有官方 API，就先看它的文件或 SDK。
- 資料已經在 HTML 裡，而且網站允許擷取，用簡單的 HTML 解析程式就可能夠了。
- 對於**自己管理或已獲授權的網站**，可以先看一筆請求，弄懂網頁在做什麼。再把已知的請求和範例回應交給 AI 輔助起稿，執行前先看過程式碼。

不要把真實 Cookie、存取權杖或個資貼給 AI。瀏覽器能打開網頁，不代表有權擷取資料。如果網站拒絕存取，請停止並改用網站核准的方式。

## 從這裡開始

1. [實作本機書籍目錄用戶端](./local-book-catalog.md)：看懂一筆請求，並用 Python 讀取結果。
2. [使用前先驗證回應](./validate-results.md)：檢查必要欄位，擋下不符合預期的資料。

練習只用假資料和 Python 標準函式庫，不需帳號、AI 金鑰或對外部網站操作。它示範從請求到用戶端的概念，不會執行 Reverse API Engineer 本身。
