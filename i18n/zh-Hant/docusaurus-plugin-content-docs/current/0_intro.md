---
title: 資料工程與程式設計教學
sidebar_label: 歡迎來到 UCode
description: 從訂單報表學 ETL，練習把 CSV 載入 BigQuery、查詢 Cloud Storage 檔案，並用 Cloud Run Jobs 執行批次任務。另有 Git 版本控制與 Docker 入門教學。
---

# 資料工程與程式設計教學

這裡收錄了 [UUBOY（施丞優）](/) 的實作筆記。你可以從手上的問題開始，也可以用側邊欄瀏覽所有主題。

## 建立資料管線

1. **定義指標**。[ETL 是什麼？](./Data%20Pipeline/What%20is%20ETL.md) 用 CSV 裡的三筆訂單算出當日銷售額，看看取消的訂單如何影響結果。
2. **選擇資料存放方式**。練習[把 CSV 載入 BigQuery](./GCP/05_BigQuery/01_Create_Dataset_and_Load_Data.md)，或[透過外部資料表直接查詢 Cloud Storage 裡的檔案](./GCP/05_BigQuery/02_External_Table_and_Hive_Partition.md)。
3. **執行批次任務**。[比較 Cloud Run Service 與 Job](./GCP/09_Cloud_Run/03_Run_Cloud_Run_Jobs.md)，了解跑完就結束的程式適合哪一種部署方式。

## 準備開發環境

- [安裝 Git 並建立儲存庫](./Git/Git%20Commands/01_Version_Control_and_Git_Setup.md)，追蹤每次修改程式的內容。
- 從 [Docker 入門教學](./Docker/docker-tutorial/intro.md) 開始，練習把程式和相依套件打包成映像檔。

## 從實務案例看架構設計

[AI 如何改變資料工程師的工作？](/blog/data-engineering-in-the-ai-era/) 從「活躍使用者」的定義，看為什麼模型會寫 SQL，仍需要團隊先釐清業務規則。
