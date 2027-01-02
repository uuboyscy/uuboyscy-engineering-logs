---
sidebar_position: 18
sidebar_label: "PyMySQL"
---

# 在 Python 中用 PyMySQL 連接 MySQL

使用 PyMySQL 連接 MySQL，執行 SQL 指令來新增、查詢、更新或刪除資料。

## 準備工作

### 安裝 PyMySQL

```bash
pip install pymysql
```

### 連線與游標

| Python | 用途 |
| --- | --- |
| `conn = pymysql.connect(…)` | 建立 MySQL 連線。 |
| `cursor = conn.cursor()` | 建立這條連線的游標。 |
| `cursor.execute(s)` | 執行 SQL 指令 `s`。 |
| `cursor.executemany(s, params)` | 依序將每組參數帶入 `s` 執行。 |
| `cursor.fetchone()` | 讀取下一筆資料。 |
| `cursor.fetchmany(n)` | 再讀取最多 `n` 筆資料。 |
| `cursor.fetchall()` | 讀取所有剩餘資料。 |
| `cursor.close()` | 關閉游標。 |
| `conn.close()` | 關閉連線。 |

![PyMySQL 範例](@site/docs/Python/Pandas/PyMySQL/Untitled.png)

## 程式碼範例

### 連接 MySQL

[00_connectToDB.ipynb](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/00_connectToDB.ipynb)

### 執行 SQL

#### INSERT

[01_executeSQL_INSERT.ipynb](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/01_executeSQL_INSERT.ipynb)

#### SELECT

[02_executeSQL_SELECT.ipynb](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/02_executeSQL_SELECT.ipynb)

#### UPDATE

[03_executeSQL_UPDATE.ipynb](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/03_executeSQL_UPDATE.ipynb)

#### DELETE

[04_executeSQL_DELETE.ipynb](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/04_executeSQL_DELETE.ipynb)

#### executemany()

[05_executeSQLSimpleExample.ipynb](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/05_executeSQLSimpleExample.ipynb)

### 用 `try` 和 `except` 處理錯誤

[06_executeSQLSimpleExampleWithTryExcept.ipynb](https://github.com/uuboyscy/basic_python_course/blob/master/part15_dbConnection/06_executeSQLSimpleExampleWithTryExcept.ipynb)
