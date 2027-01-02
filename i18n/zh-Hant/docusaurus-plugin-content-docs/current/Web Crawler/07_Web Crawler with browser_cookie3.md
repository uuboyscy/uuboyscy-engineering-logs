---
description: 以 PTT 八卦板為例，用 browser_cookie3 讀取 Chrome 已儲存的年齡確認 Cookie，再用 Requests 和 Beautiful Soup 取得文章標題與連結。
---

# 用 browser_cookie3 爬取 PTT 八卦板文章標題

[PTT 八卦板](https://www.ptt.cc/bbs/Gossiping/index.html) 會用 `over18=1` Cookie 記住你的年齡確認結果。這個範例會用 [browser_cookie3](https://pypi.org/project/browser-cookie3/) 讀取 Chrome 已儲存的 Cookie，再用 Python 取得文章標題和連結。

---

## 🔧 安裝套件

```bash
pip install requests beautifulsoup4 browser-cookie3
```

---

## 🔍 什麼是 `browser_cookie3`？

`browser_cookie3` 是一個 Python 套件，可以讀取 Chrome、Firefox 等瀏覽器儲存的 Cookie，例如網站用來記錄工作階段或使用者同意狀態的 Cookie。

---

## 📁 爬蟲範例

```python
"""Crawl PTT's Gossiping board using cookies saved in Chrome."""

import browser_cookie3
import requests
from bs4 import BeautifulSoup


def _fetch_cookies_from_browser() -> dict[str, str]:
    """Return the ``over18`` cookie from Chrome for ``ptt.cc``."""
    # May prompt for macOS Keychain access to decrypt Chrome cookies.
    cookie_jar = browser_cookie3.chrome(domain_name="ptt.cc")
    local_cookie_dict = requests.utils.dict_from_cookiejar(cookie_jar)

    cookies = {
        "over18": local_cookie_dict.get("over18")
    }

    print("[Fetched Cookies]", cookies)
    return cookies


def crawl_ptt_gossiping() -> None:
    """Fetch and print article titles from PTT's Gossiping board."""
    url = "https://www.ptt.cc/bbs/Gossiping/index.html"
    cookies = _fetch_cookies_from_browser()
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
    }

    response = requests.get(url, headers=headers, cookies=cookies)
    if response.status_code != 200:
        print(f"Failed to retrieve page, status: {response.status_code}")
        return

    soup = BeautifulSoup(response.text, "html.parser")
    articles = soup.select("div.title a")

    print("\n🔥 Latest Posts on PTT Gossiping:")
    for article in articles:
        print(f"- {article.text.strip()} ({article['href']})")


if __name__ == "__main__":
    crawl_ptt_gossiping()

```

---

## 💡 注意事項

- 如果你已滿 18 歲，請先用 Chrome 開啟 PTT 八卦板。看到年齡確認畫面時，點選「我同意，我已年滿十八歲」，PTT 就會儲存 `over18=1` Cookie。
- 你也可以擴充範例，取得文章內容、作者和日期，或將資料寫入 CSV 檔案或資料庫。
