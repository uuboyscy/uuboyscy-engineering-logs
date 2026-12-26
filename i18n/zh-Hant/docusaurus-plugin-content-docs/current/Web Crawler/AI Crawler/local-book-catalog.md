---
title: 實作本機書籍目錄用戶端
sidebar_position: 2
slug: /web-crawler/ai-crawler/local-book-catalog
description: 觀察瀏覽器請求，再用 Python 讀取本機 API 的資料。
---

**目標：**看懂網頁按鈕怎麼載入資料，再用 Python 讀同一份資料。只需要 Python 3.9 以上和瀏覽器。範例在你自己的電腦上執行，資料是兩筆虛構的書籍。

## 1. 啟動範例

把 [lab_server.py](/examples/ai-crawler/lab_server.py) 和 [lab_client.py](/examples/ai-crawler/lab_client.py) 存到同一個資料夾。在那個資料夾開啟終端機，輸入：

```bash
python3 lab_server.py
```

讓終端機保持開啟。在瀏覽器打開 `http://127.0.0.1:8765`。`127.0.0.1` 代表你自己的電腦。如果連接埠已被占用，先關掉先前啟動的本機範例再重試。

## 2. 觀察瀏覽器的請求

開啟 **開發人員工具 → Network（網路）**，選 **Fetch/XHR**，再按網頁上的 **Load books**。點選 `books` 請求。[Chrome Network 官方指南](https://developer.chrome.com/docs/devtools/network/reference/) 有操作說明。

- **請求：**`GET /api/books`。`GET` 表示要取得資料。
- **狀態碼：**`200`，表示請求成功。
- **回應：**包含 `books` 清單的 JSON 物件。每筆書籍有 `id` 和 `title`。

這是 `lab_server.py` 裡已知的路徑，不需要登入、Cookie 或瀏覽器自動化。

## 3. 用 Python 讀取資料

在同一個資料夾另開一個終端機，執行：

```bash
python3 lab_client.py
```

會看到：

```text
1: Data Pipelines 101
2: Python for Data Work
```

程式用 `urlopen` 送出請求，再用 `json.load` 把回應讀成 Python 資料。檢查欄位後，就會印出兩筆書籍。練習完成後，在伺服器的終端機按 `Ctrl+C` 停止。

## 4. 試試 AI 怎麼幫忙

Reverse API Engineer 會用瀏覽器請求來草擬用戶端。這裡用一段短提示試同樣的概念，只提供已知的請求和假資料。不想使用 AI，也可以完成前面的練習。

```text
幫我寫一段簡短的 Python 程式，讀取我自己的本機範例。
只使用 GET http://127.0.0.1:8765/api/books 與 Python 標準函式庫。
回應長這樣：{"books": [{"id": 1, "title": "Data Pipelines 101"}]}。
印出每筆的編號與書名。設定等待上限，不使用憑證或其他網址。
```

執行前先確認產生的程式用了正確的網址和欄位，執行後和上面的兩筆輸出比較。

**選做：和 Reverse API Engineer 比較。** [v0.19.0 官方指南](https://github.com/kalil0321/reverse-api-engineer/tree/v0.19.0#install) 提到使用 Playwright 的手動模式。如果你已經裝好工具、設定好模型，可以只對這個本機範例使用手動模式，在全新的測試瀏覽器裡親手按 **Load books**。先檢查產生的程式只讀取 `/api/books`、不用憑證，並且預期印出同樣兩筆資料。如果做了超出範圍的事，就不要執行。這個選做的模型生成步驟不在本次範例測試範圍內。

下一步，[試試回應和預期不同時會發生什麼事](./validate-results.md)。
