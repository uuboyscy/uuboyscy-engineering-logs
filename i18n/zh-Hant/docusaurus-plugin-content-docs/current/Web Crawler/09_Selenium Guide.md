---
sidebar_position: 9
sidebar_label: Selenium 教學
description: 用 Python 和 Selenium 點選「Load more」，等商品出現後再讀取名稱。練習用 ChromeOptions 設定視窗大小，並在無頭模式下截圖驗證結果。
---

# 用 Python 和 Selenium 操作 Chrome

你在 Chrome 按了 **Load more**，畫面上有兩項商品。換成 Python 按同一個按鈕，怎麼只印出一個商品名稱？

按鈕點下去，網頁還要一點時間才會顯示第二項商品。我們用一個本機網頁試試看，讓 **Selenium** 等到商品出現再讀取名稱。

## 1. 安裝 Selenium

先安裝 Google Chrome 和 Python。在新的資料夾裡開啟終端機，執行 `python -m venv .venv` 建立虛擬環境。

- macOS 或 Linux 請執行 `source .venv/bin/activate`。
- Windows PowerShell 請執行 `.\.venv\Scripts\Activate.ps1`。

啟用虛擬環境後，安裝 Selenium。

```bash
python -m pip install --upgrade selenium
```

Selenium 透過 **ChromeDriver** 操作 Chrome。如果沒有指定驅動程式，[Selenium Manager](https://www.selenium.dev/documentation/selenium_manager/) 會幫你找相容的版本。第一次執行可能需要連上網路下載，之後就能重複使用本機的快取。

## 2. 先在 Chrome 試著點一次

把下面的內容存成 `products.html`，用 Chrome 開啟。一開始只會看到 **Coffee**。按下 **Load more**，過半秒就會看到 **Tea**。

```html title="products.html"
<!doctype html>
<html lang="en">
  <meta charset="utf-8">
  <title>Products</title>
  <ul id="products">
    <li>Coffee</li>
    <li id="tea" hidden>Tea</li>
  </ul>
  <button id="more">Load more</button>
  <script>
    const button = document.getElementById("more");
    button.addEventListener("click", () => {
      button.disabled = true;
      setTimeout(() => {
        document.getElementById("tea").hidden = false;
      }, 500);
    });
  </script>
</html>
```

兩個商品名稱都已經寫在 HTML 裡。如果只需要名稱，可以[直接讀取 HTML](/Web%20Crawler/05_Web%20Crawler%20for%20Static%20Web%20Page.md)。這次我們要確認使用者點完按鈕後，畫面上會出現哪些商品。

## 3. 用 Python 點按鈕，等商品出現

在同一個資料夾建立 `read_products.py`。這次用**無頭模式（headless mode）**執行 Chrome。你看不到瀏覽器視窗，Chrome 還是會執行 JavaScript。

```python title="read_products.py"
from pathlib import Path

from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

options = webdriver.ChromeOptions()
options.add_argument("--headless")
options.add_argument("--window-size=1280,900")

driver = webdriver.Chrome(options=options)
try:
    driver.get(Path("products.html").resolve().as_uri())
    driver.find_element(By.ID, "more").click()

    wait = WebDriverWait(driver, 5)
    wait.until(EC.visibility_of_element_located((By.ID, "tea")))

    for item in driver.find_elements(By.CSS_SELECTOR, "#products li"):
        print(item.text)
    driver.save_screenshot("products.png")
finally:
    driver.quit()
```

在放這兩個檔案的資料夾執行程式。

```bash
python read_products.py
```

看看終端機的輸出，再打開截圖 `products.png`。兩邊應該都會看到這兩個商品名稱。

```text
Coffee
Tea
```

### 為什麼要等到商品看得見？

還沒點按鈕，Selenium 就找得到 `id="tea"`。但商品還沒顯示時，讀取 `.text` 只會拿到空字串。這就是我們用 `visibility_of_element_located` 的原因。如果用 `presence_of_element_located` 只檢查元素存不存在，程式就會太早往下跑。

[明確等待（explicit wait）](https://www.selenium.dev/documentation/webdriver/waits/) 可以指定要等的條件。這裡等的是 **Tea** 出現在畫面上。只要看得到，程式就會繼續執行，最多等五秒。時間到了還看不到，Selenium 就會拋出 `TimeoutException`。即使中途出錯，`finally` 裡的程式碼也會關閉瀏覽器。

**自己試試看。** 把 HTML 裡的 `500` 改成 `2000` 再執行一次，應該還是會看到兩個名稱。改成 `8000`，就會等到逾時。試完記得改回 `500`。

## 4. 設定 ChromeOptions

建立 driver 之前，先設定 [ChromeOptions](https://developer.chrome.com/docs/chromedriver/capabilities)。每個啟動參數各用一行 `options.add_argument(...)` 加入。

| 想做什麼 | Chrome 啟動參數 |
| --- | --- |
| 在沒有圖形介面的伺服器上執行 | [`--headless`](https://developer.chrome.com/docs/automation-and-testing/headless) |
| 每次都用相同的視窗大小開啟 | `--window-size=1280,900` |
| 在桌面開啟時將視窗最大化 | `--start-maximized` |
| 開啟無痕視窗 | `--incognito` |
| 關閉網站通知 | `--disable-notifications` |

如果切到無頭模式後找不到按鈕，在 `driver.get(...)` 下一行加上 `driver.save_screenshot("before.png")`，先看看點擊前的畫面。有些網頁會在小螢幕上把按鈕收到選單裡。可以試著在兩種模式下都設定相同的 `--window-size`。

想看 Selenium 怎麼點按鈕，可以移除 `--headless` 那一行。想停下來檢查畫面，就在 `driver.save_screenshot(...)` 下一行加上 `input("Press Enter to close Chrome")`，兩行的縮排要相同。檢查完回到終端機按 Enter，程式就會執行 `finally` 關閉 Chrome。

有些範例會加上 `options.add_experimental_option("detach", True)`。這個設定可以讓 Chrome 在 ChromeDriver 停止後保持開啟，但呼叫 `driver.quit()` 仍會結束這次工作階段。省略清理步驟可能會在電腦上留下 Chrome 的暫存設定檔。

## 常用的瀏覽器操作

| 操作 | Python |
| --- | --- |
| 開啟網頁並讀取標題 | 先用 `driver.get(url)`，再讀取 `driver.title` |
| 用 ID 找一個元素 | `element = driver.find_element(By.ID, "more")` |
| 找出所有符合條件的元素 | `driver.find_elements(By.CSS_SELECTOR, "#products li")` |
| 點選按鈕 | `element.click()` |
| 替換輸入欄位的文字 | 先用 `element.clear()`，再用 `element.send_keys("Coffee")` |
| 讀取畫面上的文字或連結 | `element.text` 或 `element.get_attribute("href")` |
| 捲動到指定元素 | `driver.execute_script("arguments[0].scrollIntoView()", element)` |
| 結束工作階段 | `driver.quit()` |

也可以用名稱（`By.NAME`）、類別（`By.CLASS_NAME`）、連結文字（`By.LINK_TEXT` 或 `By.PARTIAL_LINK_TEXT`）或 XPath（`By.XPATH`）找元素。

## 常見問題

### ChromeDriver 無法啟動

先確認 Chrome 的版本，再看看 `PATH` 裡有沒有舊版的 `chromedriver`。如果執行程式的電腦不能上網，可以用另一台電腦從 [Chrome for Testing](https://googlechromelabs.github.io/chrome-for-testing/) 下載相容的驅動程式，再複製過去。把範例裡的 `driver = webdriver.Chrome(...)` 換成下面這幾行，並填入驅動程式的完整檔案路徑。

```python
from selenium.webdriver.chrome.service import Service

service = Service(executable_path="/path/to/chromedriver")
driver = webdriver.Chrome(service=service, options=options)
```

### Chrome 在 Docker 裡閃退

在 Linux 上用[一般使用者帳號](https://developer.chrome.com/docs/chromedriver/help/chrome-doesnt-start)執行 Chrome，保留沙盒保護。如果容器的共享記憶體不足，先檢查 `/dev/shm` 的大小。[Selenium 的 Docker 範例](https://github.com/SeleniumHQ/docker-selenium) 會在 `docker run` 加上 `--shm-size=2g`。這個參數要設在 Docker 上。
