---
layout: post
title: "Your First Selenium Python Test: A Beginner Walkthrough"
share-title: "First Selenium Python Test"
subtitle: "Write a simple browser test with Selenium and Python."
last-updated: 2026-12-31
last_modified_at: 2026-12-31
tags: [software testing, test automation, Python, selenium, WebDriver]
image: /assets/img/selenium-with-python.png
bigimg: /assets/img/cover.jpg
thumbnail-img: /assets/img/selenium-with-python.png
share-img: /assets/img/selenium-with-python.png
cover-img: /assets/img/cover.jpg
related_posts:
  - url: "/how-to-install-selenium-python-webdriver/"
    note: "setup before this script."
  - url: "/basic-python-coding/"
    note: "Python basics used in the script."
  - url: "/how-to-write-test-cases-guide/"
    note: "turn manual checks into automation candidates."
  - url: "/software-testing-life-cycle-guide/"
    note: "where automation fits in the QA process."
topic: "Python & Tools"
permalink: "/2019-01-09-My-First-Python-Selenium-Script/"
date: 2019-01-09
author: "Rafayet Hossain"
description: "A beginner walkthrough of a first Selenium Python browser test: setup, locating elements, assertions, common mistakes, and a practice exercise."
categories: [Software Testing, Test Automation]
canonical_url: "https://rafayethossain.github.io/2019-01-09-My-First-Python-Selenium-Script/"
meta_keywords: "your first selenium python test a beginner walkthrough, software testing, test automation, python, selenium, webdriver"
---
A short Python script opens Firefox, types `pycon` into python.org's search box, presses Enter, checks the results title, and closes the browser. This walkthrough builds that script line by line, so you can see what each part does before adding a test framework.

Before you start, make sure your setup is ready: [How to Install Selenium with Python](/how-to-install-selenium-python-webdriver/).




## Why Selenium Python Matters for Modern Testing

A script can repeat the same checks on every run, in several browsers, without getting tired, which makes it useful for regression checks after changes. It does not replace exploratory testing: someone still has to decide what is worth checking.

- Same steps, same order, every run
- Regression checks after each change
- Chrome, Firefox, Edge, and Safari from one WebDriver API
- Runs locally, in CI, or on a grid

## Prerequisites: Getting Your Environment Ready

You'll need Selenium installed in a virtual environment (see the [installation guide](/how-to-install-selenium-python-webdriver/)):

```bash
python -m venv selenium_env
# activate it (Windows: selenium_env\Scripts\Activate.ps1 — macOS/Linux: source selenium_env/bin/activate)
python -m pip install selenium
```

You do not need to download a browser driver yourself: current Selenium (4.6+) uses **Selenium Manager** to download the matching driver automatically, as long as the browser itself (Chrome, Firefox, or Edge) is installed.

## Your First Selenium Test: Step by Step

Here is the full script, built line by line below:

```python
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait

driver = webdriver.Firefox()
try:
    driver.get("https://www.python.org")

    # Wait for the search box instead of hoping it appears instantly
    elem = WebDriverWait(driver, 10).until(
        EC.presence_of_element_located((By.NAME, "q"))
    )
    elem.send_keys("pycon")
    elem.send_keys(Keys.RETURN)

    # Wait until the results page URL reflects the search
    WebDriverWait(driver, 10).until(EC.url_contains("pycon"))
    assert "Python" in driver.title
    print(f"Results for 'pycon': {driver.title}")
finally:
    driver.quit()
```

**Save this as `python_org_search.py` and run it:**

```bash
python python_org_search.py
```

A successful run exits without an assertion error, closes the browser, and prints one line starting with `Results for 'pycon':` followed by the results page title.

## Breaking down the script

The sections below explain the script.

### Importing the Tools

```python
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import WebDriverWait
```

These imports load the tools the script needs. `webdriver` controls the browser, `Keys` handles special keyboard inputs like Enter or Tab, `By` specifies how to find an element, and `WebDriverWait` with `EC` waits for a condition instead of guessing a fixed sleep.

### Launching Your Browser

```python
driver = webdriver.Firefox()
```

This line opens a fresh Firefox window. You could swap `Firefox()` for `Chrome()` or `Edge()` depending on your preference.

**Note:** The browser stays open until your script closes it.

### Navigating to a Website

```python
driver.get("https://www.python.org")
```

Just like typing a URL in your address bar, except now Python does it for you. `get()` waits for the initial page load to finish, but it does not know which dynamic element or search result you need next, which is why the script uses explicit waits below.

### Finding Elements on the Page

```python
elem = WebDriverWait(driver, 10).until(EC.presence_of_element_located((By.NAME, "q")))
```

Selenium needs to locate the search box before it can type in it. The `name="q"` attribute identifies Python.org's search field.

**Other ways to find elements** (modern `By` locators; the old `find_element_by_*` shortcuts were removed in Selenium 4):

- `find_element(By.ID, "search")`
- `find_element(By.CLASS_NAME, "search-box")`
- `find_element(By.XPATH, "//input[@type='search']")`

Prefer locators users would recognize (role, label, visible text) over brittle CSS/XPath paths; see Selenium's [locator strategies](https://www.selenium.dev/documentation/webdriver/elements/locators/).

### Performing the Search

```python
elem.send_keys("pycon")
elem.send_keys(Keys.RETURN)
```

Type the term, then press Enter to submit the form. (The search box starts empty, so there is nothing to clear.)

### Checking the Results

```python
WebDriverWait(driver, 10).until(EC.url_contains("pycon"))
assert "Python" in driver.title
```

Waiting for the URL to reflect the search verifies navigation happened; the title assert confirms we landed on a Python.org page. Checking `page_source` text would be brittle, because page wording changes often. Treat the title check as a smoke test that navigation worked, not proof that the search result is correct; the Try-it exercise adds a result-level assertion.

### Closing the Browser

```python
driver.quit()
```

Always clean up in a `finally` block, even if an assert fails halfway. `quit()` closes the whole session (all windows); `close()` only closes the current window. Leaked browser processes are a common beginner annoyance.

## Common Beginner Mistakes (And How to Avoid Them)

**Mistake #1:** Outdated Selenium or missing browser
_Solution:_ Current Selenium Manager downloads the matching driver automatically (Selenium 4.6+). Update both browser and Selenium, and check the official [Selenium troubleshooting docs](https://www.selenium.dev/documentation/webdriver/troubleshooting/) if launch fails.

**Mistake #2:** Not waiting for elements to load
_Solution:_ Delete `time.sleep()` habits and use explicit waits (`WebDriverWait` + expected conditions) for elements, titles, and URLs.

**Mistake #3:** Using outdated element locator methods
_Solution:_ Modern Selenium uses `find_element(By.NAME, "q")` instead of `find_element_by_name("q")`

### When it fails

| Symptom | Likely cause | Where to look |
|---|---|---|
| `TimeoutException` while waiting for `By.NAME, "q"` | Network issue, changed page markup, or bot check interposed | Check the page loads in the browser; confirm the locator with developer tools |
| `TimeoutException` waiting for `url_contains("pycon")` | Search did not submit or results URL changed | Check the search box value and the URL after pressing Enter |
| `AssertionError` on the title check | Landed on an error or different page | Print `driver.title` and `driver.current_url` at failure |
| Browser fails to start | Browser missing, outdated, or driver launch blocked | Update browser and Selenium; check the Selenium troubleshooting docs |


## Taking Your Skills Further

From this first test you can extend the same script in several directions:

- **Form automation:** Fill out registration forms automatically
- **UI regression testing:** Verify your website works after updates
- **Cross-browser testing:** Run the same test on Chrome, Firefox, and Safari
- **Data-driven testing:** Test with multiple search terms from a spreadsheet

## Sources

- Selenium documentation, [WebDriver](https://www.selenium.dev/documentation/webdriver/): browser sessions, `get()`, navigation, and cleanup.
- Selenium documentation, [Locators](https://www.selenium.dev/documentation/webdriver/elements/locators/): `By` strategies and preferring user-facing locators.
- Selenium documentation, [Waits](https://www.selenium.dev/documentation/webdriver/waits/): explicit waits and expected conditions.
- Selenium documentation, [Troubleshooting](https://www.selenium.dev/documentation/webdriver/troubleshooting/): driver and launch errors.

<figure class="post-diagram" style="margin:1.5rem auto;text-align:center">
<svg viewBox="0 0 680 105" width="680" role="img" aria-label="Flow of a robust first Selenium script, from launch to guaranteed cleanup." style="max-width:100%;height:auto">
<defs><marker id="visArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--color-text-muted)"/></marker></defs><rect x="8" y="35" width="104" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="60.0" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Launch</text><line x1="112" y1="56" x2="124" y2="56" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="124" y="35" width="104" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="176.0" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Open page</text><text x="176.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">python.org</text><line x1="228" y1="56" x2="240" y2="56" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="240" y="35" width="104" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="292.0" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Wait+find</text><text x="292.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">explicit</text><line x1="344" y1="56" x2="356" y2="56" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="356" y="35" width="104" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="408.0" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Act</text><text x="408.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">click/type</text><line x1="460" y1="56" x2="472" y2="56" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="472" y="35" width="104" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="524.0" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Assert</text><text x="524.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">visible state</text><line x1="576" y1="56" x2="588" y2="56" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="588" y="35" width="104" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="640.0" y="55" text-anchor="middle" font-size="12.5" font-weight="700" style="fill:var(--color-heading)">Quit</text><text x="640.0" y="71" text-anchor="middle" font-size="10.5" style="fill:var(--color-text-muted)">finally</text>
</svg>
<figcaption style="color:var(--color-text-muted);font-size:0.92em;margin-top:0.4rem">Script flow: launch, open, wait and find, act, assert, quit in finally.</figcaption>
</figure>

## Try it on your project (25 minutes)

Extend this post's walkthrough script on your local test page (no real logins, no production systems):

1. Add a **second assertion** about something visible happening after your action, for example after clicking a button, an element's text changes. Wait for it explicitly (`WebDriverWait` with an expected condition), never with `time.sleep`.
2. Wrap the body in `try/finally` so the driver always quits, and in an `except` path save a screenshot to a local file with a timestamped name (placeholder names only; screenshots of test pages, never of real user data).
3. Deliberately break the second assertion (assert text that does not exist) and confirm: the test fails fast, a screenshot file appears, and no browser window is left open.

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Assertions | Both assertions evaluated (pass/fail each) on the good run | 2/2 pass using explicit waits only; zero `sleep` calls in the file |
| Failure path | Forced-failure run: screenshot created? browser closed? (y/n each, time to fail) | Screenshot yes, orphan browser no, failure in seconds not timeout-minutes |

**Insight:** the `try/finally` quit is not decoration. A leaked driver locks its profile directory and leaves zombie browser processes, so your *next* run fails for reasons that look like flakiness. A common cause of "random" Selenium failures in beginner suites is an unclosed driver from the previous test, not timing.

{% include blog-footer.html %}
