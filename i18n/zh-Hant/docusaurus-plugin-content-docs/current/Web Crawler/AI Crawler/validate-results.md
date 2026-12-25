---
title: 使用前先驗證回應
sidebar_position: 3
slug: /web-crawler/ai-crawler/validate-results
description: 用小型測試找出本機爬蟲範例的缺漏欄位與錯誤值。
---

**目標：**在儲存或使用資料前先抓出錯誤。建議先完成[本機書籍目錄實作](./local-book-catalog.md)。

## 請求成功，不代表資料符合預期

HTTP 狀態碼 `200` 表示請求成功，但不保證回應有你要的欄位。這個範例的預期是：

- `books` 是一個清單。
- 每個 `id` 都是整數，不能是 `true` 或 `false`。
- 每個 `title` 都是文字，而且不能是空白。

這些規則就是**回應契約**，也就是程式預期資料長什麼樣子。`lab_client.py` 裡的 `parse_books` 會檢查這些規則。不符合時，它會拋出 `ValueError`，不會自己猜值。HTTP 請求也有等待上限，不會一直等下去。

## 跑一次測試

把 [test_lab.py](/examples/ai-crawler/test_lab.py) 存到同一個資料夾，和前兩個檔案放一起，再執行：

```bash
python3 -B -m unittest -v
```

測試會自行啟動和關閉本機伺服器，不用先跑 `lab_server.py`。確認有看到 `Ran 7 tests` 和 `OK`。測試包括正常回應、缺少書名、欄位型別錯誤、回應結構錯誤等情況。

試著刪掉 `lab_server.py` 裡第一筆書籍的 `title`，再跑一次測試。請求還是成功，但程式沒辦法使用這筆資料。把 `title` 補回去，確認測試重新通過。

## 重用 AI 草稿前的檢查

1. 確認程式只會呼叫你核准的端點。
2. 把範例回應和預期欄位放進測試，程式修改後重跑。
3. 請求失敗或資料格式變了，就回報錯誤；不要默默補值。
4. 不要把真實瀏覽器紀錄放進 Git 或 AI 提示。即便匯出去敏版 HAR，網址或回應本文仍可能包含私人資料。[Chrome Network 官方指南](https://developer.chrome.com/docs/devtools/network/reference/) 有說明兩種匯出選項的差異。

這是小型用戶端的起點，不是通用爬蟲。範例只在本機執行。換到其他來源時，使用獲准的 API，並遵守它的存取規則與請求頻率限制。
