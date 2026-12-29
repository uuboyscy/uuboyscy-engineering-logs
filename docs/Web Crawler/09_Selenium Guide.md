---
sidebar_position: 9
sidebar_label: Selenium Guide
description: Use Python and Selenium to click Load more, wait for a product to appear and read its name. Set ChromeOptions to run the same script in headless mode.
---

# Use Selenium with Python and Chrome

You click **Load more** and see two products. Your Python script clicks the same button but prints only one name. Why?

The script reads the list too soon. Let's try this on a local page and use **Selenium** to wait for the second product.

## 1. Install Selenium

Install Google Chrome and Python. Open a terminal in a new folder. Use `python -m venv .venv` to create a virtual environment.

- On macOS or Linux, run `source .venv/bin/activate`.
- In Windows PowerShell, run `.\.venv\Scripts\Activate.ps1`.

Then install Selenium.

```bash
python -m pip install --upgrade selenium
```

**ChromeDriver** lets Selenium control Chrome. If you don't provide a driver, [Selenium Manager](https://www.selenium.dev/documentation/selenium_manager/) can find a matching one. The first run may need internet access to download it. Selenium Manager keeps a local copy for later runs.

## 2. Try the button in Chrome

Save this page as `products.html`. Open it in Chrome. You should see only **Coffee**. Click **Load more**. Half a second later, **Tea** appears.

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

Both names are already in the HTML. If you only need the names, you can [read the HTML directly](./05_Web%20Crawler%20for%20Static%20Web%20Page.md). Here we want to check what a user sees after the click.

## 3. Click and wait with Python

Save `read_products.py` in the same folder. We'll run Chrome in **headless mode**. Chrome still runs the JavaScript, but you won't see a browser window.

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

Run the script from the folder that contains both files.

```bash
python read_products.py
```

Check the terminal output and open `products.png`. Both should show the same two names.

```text
Coffee
Tea
```

### Why wait for visibility?

Selenium can find `id="tea"` before you click. But `.text` returns an empty string while the item is hidden. That's why we use `visibility_of_element_located`. A check like `presence_of_element_located` would pass too soon.

An [explicit wait](https://www.selenium.dev/documentation/webdriver/waits/) checks a condition. Here, Selenium waits up to five seconds. It moves on as soon as **Tea** is visible. If the item stays hidden, Selenium raises `TimeoutException`. The `finally` block closes the browser even if a step fails.

**Try it.** Change `500` to `2000` in the HTML and run the script again. You should get the same two names. Change it to `8000` and the wait should time out. Set it back to `500` when you're done.

## 4. Choose Chrome options

Set [ChromeOptions](https://developer.chrome.com/docs/chromedriver/capabilities) before you create the driver. Use one `options.add_argument(...)` call for each setting.

| What you want to do | Chrome argument |
| --- | --- |
| Run on a server with no display | [`--headless`](https://developer.chrome.com/docs/automation-and-testing/headless) |
| Start with the same window size on each run | `--window-size=1280,900` |
| Start with a maximized window on your desktop | `--start-maximized` |
| Open an Incognito window | `--incognito` |
| Turn off web notifications | `--disable-notifications` |

If you can't find the button in headless mode, add `driver.save_screenshot("before.png")` right after `driver.get(...)`. Check the screenshot. Some pages move buttons into a menu on small screens. Try the same `--window-size` in both modes.

To watch the click, remove the `--headless` line. To inspect the page, put `input("Press Enter to close Chrome")` right after `driver.save_screenshot(...)` at the same level. Press Enter in the terminal to let `finally` close Chrome.

You may see `options.add_experimental_option("detach", True)` in other examples. It can leave Chrome open when ChromeDriver stops, but `driver.quit()` still closes the session. Skipping cleanup can leave a temporary Chrome profile on disk.

## Common browser actions

| Action | Python |
| --- | --- |
| Open a page and read its title | `driver.get(url)`, then `driver.title` |
| Find one element by ID | `element = driver.find_element(By.ID, "more")` |
| Find all matching elements | `driver.find_elements(By.CSS_SELECTOR, "#products li")` |
| Click a button | `element.click()` |
| Replace text in an input field | `element.clear()`, then `element.send_keys("Coffee")` |
| Read visible text or a link | `element.text` or `element.get_attribute("href")` |
| Scroll to an element | `driver.execute_script("arguments[0].scrollIntoView()", element)` |
| End the session | `driver.quit()` |

You can also find elements by name (`By.NAME`), class (`By.CLASS_NAME`), link text (`By.LINK_TEXT` or `By.PARTIAL_LINK_TEXT`) or XPath (`By.XPATH`).

## Troubleshooting

### ChromeDriver can't start

Check your Chrome version and look for an old `chromedriver` on your `PATH`. If your machine is offline, get a matching driver from [Chrome for Testing](https://googlechromelabs.github.io/chrome-for-testing/) on another machine and copy it over. Replace the `driver = webdriver.Chrome(...)` line with these lines. Use the full path to the driver file.

```python
from selenium.webdriver.chrome.service import Service

service = Service(executable_path="/path/to/chromedriver")
driver = webdriver.Chrome(service=service, options=options)
```

### Chrome crashes in Docker

Run Chrome as a [regular Linux user](https://developer.chrome.com/docs/chromedriver/help/chrome-doesnt-start). Keep the sandbox on. If the container runs out of shared memory, check `/dev/shm`. The [Selenium Docker examples](https://github.com/SeleniumHQ/docker-selenium) use `--shm-size=2g` with `docker run`. This setting belongs to Docker.
