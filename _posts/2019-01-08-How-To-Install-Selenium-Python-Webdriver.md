---
layout: post
title: "How to Install Selenium with Python (WebDriver Setup)"
subtitle: "A step-by-step setup guide for getting Selenium and Python ready for web automation."
date: 2019-01-08
last-updated: 2026-12-13
last_modified_at: 2026-12-12
author: "Rafayet Hossain"
description: "A practical guide to installing Selenium with Python: prerequisites, package install, WebDriver setup, and a quick check that everything works."
tags: [selenium, Python, WebDriver, test automation, Web Automation, Automated Testing, selenium Python, Installation Guide, QA, software testing]
categories: [Software Testing, Test Automation]
cover-img: /assets/img/selenium-with-python.png
thumbnail-img: /assets/img/selenium-with-python.png
share-img: /assets/img/selenium-with-python.png
image: /assets/img/selenium-with-python.png
bigimg: /assets/img/back.gif
permalink: /how-to-install-selenium-python-webdriver/
canonical_url: https://rafayethossain.github.io/how-to-install-selenium-python-webdriver/
meta_keywords: "install selenium python, selenium webdriver setup, python web automation, automated testing python, selenium tutorial, qa automation"
toc: true
toc_float: true
related_posts:
  - url: "/how-to-install-python-on-windows/"
    note: "[Basic Python Coding for Beginners](/basic-python-coding/)"
  - url: "/2019-01-09-My-First-Python-Selenium-Script/"
    note: "[How to Write Test Cases](/how-to-write-test-cases-guide/) — useful when you turn manual checks into automation."
  - url: "/2018-09-30-Front-End-Testing-Fundamentals/"
    note: "Where browser tests fit in front-end testing"
topic: "Python & Tools"
---
If you want to automate browser tests with Python, Selenium is a good place to start. The setup is simple once you know the order: install Python, install the Selenium package, and make sure a browser driver is available.

If Python isn't installed yet, do that first with [How to Install Python on Windows](/how-to-install-python-on-windows/).

## Why Selenium with Python?

Python syntax is readable for test code, and Selenium WebDriver controls real browsers (Chrome, Firefox, Safari, Edge) through the same WebDriver protocol.

Python's clean, readable syntax means you'll spend more time writing tests and less time debugging cryptic code. Meanwhile, Selenium WebDriver gives you the power to control real browsers (Chrome, Firefox, Safari, Edge) just like a human user would.

**The result?** Tests that actually reflect how your users interact with your application.

Python's ecosystem also helps around the tests themselves: HTTP clients, data handling, and reporting libraries live in the same language. (Ignore unsourced “% faster” claims in view-source marketing for any framework; measure with your own team's first tests.)


## What You'll Need Before We Start

**You will need:**
- A currently supported version of Windows, macOS, or Linux (check the [Python](https://docs.python.org/3/using/windows.html) and [Selenium](https://www.selenium.dev/documentation/webdriver/getting_started/) docs for supported versions)
- One browser installed (Chrome, Firefox, Edge, or Safari)
- Basic Python: variables, functions, and running a `.py` file. If that is new, do [Basic Python Coding for Beginners](/basic-python-coding/) first; Selenium setup alone will not teach Python.

Expect about 15 minutes for the basic install; longer if downloads or PATH fixes are needed.


## Step 1: Install Python

Use a current stable Python 3 (see our [Windows setup guide](/how-to-install-python-on-windows/) for the current install-manager route). For macOS/Linux, the commands below assume Python 3 is available as `python3`/`python`.

### **For macOS Users:**

**Option 1: Direct Download**
```bash
# Download from python.org and run the installer
```

**Option 2: Using Homebrew (Recommended)**
```bash
# Install Homebrew first if you haven't
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Python
brew install python
```

### **For Linux Users:**

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install python3 python3-pip
```

**CentOS/RHEL:**
```bash
sudo yum install python3 python3-pip
```

Modern Ubuntu/Debian marks the system Python as externally managed, so a global `pip install` may refuse to run. That is intentional; create a virtual environment (Step 2) instead of forcing packages into the system Python.

### **Verify Your Installation**

Open your terminal or command prompt and run:
```bash
python --version
pip --version
```

**Expected output:** a Python 3.x version and pip version information. Prefer `python -m pip --version` (pip belonging to that interpreter) over a bare `pip` command.

**Troubleshooting tip:** If you get "command not found," restart your terminal and try again. The PATH update sometimes requires a fresh session.


## Step 2: Install Selenium Python Bindings (The Modern Way)

Install Selenium inside a virtual environment, not globally:

```bash
python -m venv selenium_env
# Windows PowerShell: .\selenium_env\Scripts\Activate.ps1
# Windows CMD:       selenium_env\Scripts\activate.bat
# macOS/Linux:       source selenium_env/bin/activate
python -m pip install selenium
```

### **Verify Selenium Installation**

Test that everything worked:
```bash
python -c "import selenium; print(selenium.__version__)"
```

**Expected output:** a Selenium 4.x version number (exact digits change with releases).

## Step 3: Your first script (no manual driver download)

With Selenium 4.6+, **Selenium Manager downloads the correct browser driver for you**, so you no longer need `webdriver-manager` or a manually downloaded `chromedriver`. Just ensure the browser itself is installed and Selenium is up to date. If you see an "Unable to locate driver" error, check the [official driver-location troubleshooting](https://www.selenium.dev/documentation/webdriver/troubleshooting/errors/driver_location/) (update Selenium, enable logging, or specify a driver path explicitly).

Create `test_selenium.py`:

```python
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

driver = webdriver.Chrome()
try:
    driver.get("https://www.google.com")
    search_box = WebDriverWait(driver, 10).until(
        EC.presence_of_element_located((By.NAME, "q"))
    )
    search_box.send_keys("Selenium Python")
    search_box.submit()
    WebDriverWait(driver, 10).until(EC.title_contains("Selenium Python"))
    print(f"Page title: {driver.title}")
finally:
    driver.quit()
```

Note the explicit wait instead of `time.sleep(2)`: the test continues as soon as the box/title is ready, and fails with a clear timeout if it never appears.

### **Run Your First Test**

```bash
python test_selenium.py
```

**What should happen:** Chrome opens automatically, searches for "Selenium Python," and closes after printing the page title.

**If it works:** You have automated your first browser interaction.


## Step 4: Optimize Your Setup for Real-World Testing

### **Essential Selenium Imports**

For serious automation work, you'll want these imports handy:

```python
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.common.action_chains import ActionChains
```

### **Configure Browser Options**

**For headless testing (no visible browser):**
```python
from selenium.webdriver.chrome.options import Options

chrome_options = Options()
chrome_options.add_argument("--headless")
driver = webdriver.Chrome(options=chrome_options)
```

**For mobile testing:**
```python
from selenium.webdriver.chrome.options import Options

chrome_options = Options()
chrome_options.add_experimental_option(
    "mobileEmulation", {"deviceName": "iPhone 12"}
)
driver = webdriver.Chrome(options=chrome_options)
```

### **Add Proper Wait Strategies**

**Replace time.sleep() with smart waits:**
```python
# Wait up to 10 seconds for element to be clickable
wait = WebDriverWait(driver, 10)
element = wait.until(EC.element_to_be_clickable((By.ID, "submit-button")))
element.click()
```


## Common Setup Issues (And How to Fix Them)

### **"Unable to locate driver" error**
**Solution:** Update Selenium (`python -m pip install -U selenium`) so Selenium Manager can fetch the matching driver, confirm the browser is installed, and turn on Selenium logging if it persists. Only fall back to a driver-management library or an explicit `Service` path for legacy/advanced cases (official docs linked in Step 3).

### **"Permission denied" on macOS**
**Solution:** Check that the installed app/binary is allowed in macOS security settings, and re-download tools from official sources. Do not disable Gatekeeper globally to work around one test.

### **Slow browser startup**
**Solution:** First rule out extensions/profiles and machine load. `--no-sandbox` and `--disable-dev-shm-usage` are container/CI workarounds that weaken or alter sandbox behavior; use them only in isolated CI environments, never as a routine local fix.

### **Tests fail randomly**
**Solution:** Use explicit waits instead of time.sleep():
```python
WebDriverWait(driver, 10).until(
    EC.presence_of_element_located((By.ID, "element-id"))
)
```


<figure class="post-diagram" style="margin:1.5rem auto;text-align:center">
<svg viewBox="0 0 680 105" width="680" role="img" aria-label="Flow diagram of Selenium setup from virtual environment to verified script." style="max-width:100%;height:auto">
<defs><marker id="visArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--color-text-muted)"/></marker></defs><rect x="56" y="35" width="104" height="44" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="108.0" y="55" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--color-heading)">Venv</text><text x="108.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">create</text><line x1="160" y1="57" x2="172" y2="57" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="172" y="35" width="104" height="44" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="224.0" y="55" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--color-heading)">Install</text><text x="224.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">Selenium</text><line x1="276" y1="57" x2="288" y2="57" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="288" y="35" width="104" height="44" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="340.0" y="55" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--color-heading)">Manager</text><text x="340.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">resolves driver</text><line x1="392" y1="57" x2="404" y2="57" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="404" y="35" width="104" height="44" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="456.0" y="55" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--color-heading)">Script</text><text x="456.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">open local page</text><line x1="508" y1="57" x2="520" y2="57" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="520" y="35" width="104" height="44" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="572.0" y="55" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--color-heading)">Assert</text><text x="572.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">title</text>
</svg>
<figcaption style="color:var(--color-text-muted);font-size:0.92em;margin-top:0.4rem">Selenium setup flow: venv first, Selenium Manager resolves the driver, script verifies against a local page.</figcaption>
</figure>

## Try it on your project (25 minutes)

Set up from a clean state and prove it with a verifying script against a harmless local page (a saved HTML file or `data:` page; no real websites with logins, no production systems):

1. Create a fresh virtual environment, install Selenium into it with the venv's pip, and record the installed version.
2. Write a five-line script that opens your local test page with Selenium Manager resolving the browser driver automatically (no manual driver downloads, no `chromedriver.exe` on your path), asserts the page title, prints PASS, and always quits the driver in a `finally` block.
3. Run it twice: once normally, once with the page file temporarily renamed, and confirm the failure is a clear error, not a hang.

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Setup verification | Driver resolved automatically? Title asserted? (pass/fail each) | Both pass with zero manual driver files |
| Failure behavior | Missing-page run ends quickly with a readable error (time it) | 2/2 behaviors observed; no orphan browser processes left after either run |

**Insight:** Selenium Manager removes the old "download a driver binary matching your exact browser version" chore, but only if you let it. Manually installed legacy drivers beside a modern Selenium setup are the top cause of "works on my machine" version-mismatch errors. Keep one mechanism, inside the venv, and explicit waits instead of `sleep`.

## Sources and further reading

- Selenium documentation, [WebDriver getting started](https://www.selenium.dev/documentation/webdriver/getting_started/).
- Selenium documentation, [Driver location troubleshooting](https://www.selenium.dev/documentation/webdriver/troubleshooting/errors/driver_location/).
- [Using Python on Windows](https://docs.python.org/3/using/windows.html) and [How to Install Python on Windows](/how-to-install-python-on-windows/), for the Python setup this guide assumes.
- [My First Selenium Python Script](/2019-01-09-My-First-Python-Selenium-Script/), a walkthrough of the first test you run here.

{% include blog-footer.html %}
