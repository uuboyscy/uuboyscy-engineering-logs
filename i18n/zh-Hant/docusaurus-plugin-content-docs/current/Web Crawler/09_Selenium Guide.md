---
description: 安裝 Selenium，用 Python 開啟 Google 首頁並印出網頁標題。學習如何尋找網頁元素、點選按鈕、輸入文字，以及手動指定 ChromeDriver 的路徑。
---

# 用 Selenium 自動操作瀏覽器

從 Selenium 4.6 開始，你不需要再手動下載 ChromeDriver。Selenium 會自動偵測電腦上的 Chrome 版本，並下載對應的 ChromeDriver。

---

## 開始使用 Selenium

### 1. 安裝最新版的 Selenium

```bash
pip install --upgrade selenium
```

### 2. 基本用法（不用指定 ChromeDriver 的路徑）

```python
from selenium import webdriver

# Selenium 4.6+ automatically manages the driver
driver = webdriver.Chrome()
driver.get("https://www.google.com")
print(driver.title)
driver.quit()
```

第一次執行時，Selenium 需要下載對應的 ChromeDriver，所以可能會多花一點時間。

---

## 常用操作

| 操作 | 用法與說明 |
| --- | --- |
| 開啟網頁 | 用 `driver.get(url)` 開啟指定的網址 |
| 取得網頁標題 | `driver.title` 會回傳目前的網頁標題 |
| 關閉瀏覽器 | `driver.quit()` 會關閉這次開啟的所有瀏覽器視窗 |
| 尋找單一元素 | `driver.find_element(by=By.X, value="...")` |
| 尋找多個元素 | `driver.find_elements(by=By.X, value="...")` |
| 點選元素 | `element.click()` |
| 輸入文字 | `element.send_keys("your text")` |
| 清空輸入欄位 | `element.clear()` |
| 取得元素的文字 | `element.text` |
| 取得屬性值 | `element.get_attribute("href")` |
| 捲動到指定元素 | `driver.execute_script("arguments[0].scrollIntoView();", element)` |

上表中的 `By.X` 可以換成以下常用的定位方式。

```python
from selenium.webdriver.common.by import By
By.ID, By.CLASS_NAME, By.NAME, By.XPATH, By.CSS_SELECTOR, By.LINK_TEXT, By.PARTIAL_LINK_TEXT
```

---

## 怎麼確認 Selenium 可以正常運作？

試著執行下面的程式碼。

```python
from selenium import webdriver

driver = webdriver.Chrome()
driver.get("https://www.google.com")
print(driver.title)
driver.quit()
```

如果你沒有手動下載 ChromeDriver，程式也能開啟 Google 首頁並在終端機印出網頁標題，就表示 Selenium Manager 運作正常。

---

## 補充說明

### Selenium 如何自動管理 ChromeDriver？

從 Selenium 4.6.0 開始，內建的 **Selenium Manager** 會自動完成以下工作。

* 偵測電腦上安裝的 Chrome 版本。
* 下載對應版本的 ChromeDriver。
* 設定 ChromeDriver 的路徑，不需要手動設定。

---

### 手動下載 ChromeDriver（選用）

如果你想自己管理 ChromeDriver，例如要在離線環境執行程式，可以照以下步驟操作。

* 到 [Chrome for Testing](https://googlechromelabs.github.io/chrome-for-testing/) 下載 ChromeDriver。
* 確認 ChromeDriver 的版本與電腦上的 Chrome 版本相符。
* 將 `chromedriver` 所在的資料夾加到 `PATH`，或在程式中指定完整路徑。

以下範例會在程式中指定 ChromeDriver 的完整路徑。

```python
from selenium import webdriver

service = webdriver.ChromeService(executable_path="/path/to/chromedriver")
driver = webdriver.Chrome(service=service)
```
