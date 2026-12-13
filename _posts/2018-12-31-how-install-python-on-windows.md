---
layout: post
title: "How to Install Python on Windows"
subtitle: "A step-by-step setup guide, including PATH, pip, and virtual environments."
date: 2018-12-31
last-updated: 2026-12-13
last_modified_at: 2026-12-12
author: "Rafayet Hossain"
description: "A practical guide to installing Python on Windows: download, install, verify PATH, use pip, and set up a virtual environment."
tags: [Python, Windows, Installation, Setup, Programming, Development, Coding, Beginners, Tutorial, Guide, Virtual Environments, Pip]
categories: [Python, Development]
cover-img: /assets/img/selenium-with-python.png
thumbnail-img: /assets/img/selenium-with-python.png
share-img: /assets/img/selenium-with-python.png
image: /assets/img/selenium-with-python.png
bigimg: /assets/img/back.gif
permalink: /how-to-install-python-on-windows/
canonical_url: https://rafayethossain.github.io/how-to-install-python-on-windows/
meta_keywords: "install python on windows, python windows setup, python installation guide, python for beginners, python tutorial, virtual environments, pip"
toc: true
toc_float: true
related_posts:
  - url: "/basic-python-coding/"
    note: "start writing simple Python."
  - url: "/beginner-tips-for-learning-python/"
    note: "build a steady learning habit."
  - url: "/how-to-install-selenium-python-webdriver/"
    note: "next step for automation."
  - url: "/2019-01-09-My-First-Python-Selenium-Script/"
    note: "run your first browser test."
topic: "Python & Tools"
---

Installing Python on Windows is usually easy. The frustrating part is the small setup details: PATH, pip, multiple Python versions, and virtual environments.

This guide walks through the setup in a clean order so you can install Python, confirm it works, and be ready for your first script.

If you're learning Python for test automation, the next step after this is [setting up Selenium with Python](/how-to-install-selenium-python-webdriver/).

## Key takeaways

*   **Use the Python install manager:** Current official guidance recommends installing Python on Windows via the install manager from [python.org/downloads](https://www.python.org/downloads/) or the Microsoft Store — not the older full installer still shown in many blogs.
*   **PATH differs by method:** The install manager makes `python` and `py` available without the old "Add Python to PATH" checkbox. If you use the legacy full installer, check that box.
*   **Verify Your Installation:** After installation, open a new command prompt and type `python --version` to verify that Python is installed correctly.
*   **Use Virtual Environments:** Virtual environments are essential for managing project dependencies and avoiding conflicts. Learn how to create and activate virtual environments using the `venv` module.
*   **Troubleshoot Common Problems:** Be prepared to troubleshoot common installation problems, such as PATH issues and package installation errors.


## Why Python Installation Matters More Than You Think

Here's what most guides won't tell you: **How you install Python determines how easily you'll be able to use it later.**

A sloppy installation means:
- Python commands won't work from anywhere on your system
- Package installations will fail mysteriously  
- You'll waste hours troubleshooting basic setup issues
- Your first Python experience will be frustrating instead of exciting

**A proper installation means:** Everything just works, and you can focus on learning Python instead of fighting your computer.


## Step 1: Get the Python install manager

Go to [python.org/downloads](https://www.python.org/downloads/) and install the **Python install manager** (also available from the Microsoft Store). The two versions are identical, according to the official Windows documentation.

Current official guidance (Python 3.15 docs, "Using Python on Windows"):

- The install manager makes the global `python` and `py` commands available and can install/update runtimes over time.
- You do **not** need to pick 32-bit vs 64-bit installers yourself — the manager handles your platform.
- Avoid pinned version advice from old blog posts (for example, guides telling you to install specifically "3.11.x or 3.12.x"). Use the latest stable release the manager offers, unless your project or a library you depend on requires a specific version.
- Skip pre-release/beta builds for learning unless you are deliberately testing them.
- Python 2 is long out of support; do not install it for new work.

Older guides show a full installer with an "Add Python to PATH" checkbox. That installer and the old `py.exe` launcher are now marked **deprecated** in the official docs, although existing installs keep working. This guide follows the current install-manager route; genuine legacy notes are marked *(legacy installer)*.


## Step 2: Install Python and verify it

### Install manager route (recommended)

1. Run the install manager installer (from python.org or the Store) and choose **Install**.
2. Open a **new** terminal (PowerShell or Command Prompt) so it picks up the new commands.
3. Check what is installed and which runtime is current:

```powershell
py list
python --version
py --version
```

4. If no runtime is installed yet, install the current stable default:

```powershell
py install default
```

To install a specific version later, use its tag, for example `py install 3.14` (replace with the version you need). `py -V:3.14` launches that specific runtime. See the official [Windows documentation](https://docs.python.org/3/using/windows.html) for tags and options.

**PATH prompt:** You may be prompted to add a directory (`%LocalAppData%\Python\bin` by default) to PATH so version-specific commands such as `python3.14.exe` are available. It is optional if you use `python`/`py`. Each runtime also has its own scripts directory.

### Legacy full-installer route (only if you already have that installer)

Double-click it, choose **Customize installation** if offered, and check **Add Python to PATH** (and keep the default location unless you have a reason to change it). Then verify in a new terminal exactly as in Step 3 below.

## Step 3: Verify Your Installation Works

**Open Command Prompt:**
1. Press `Windows + R`
2. Type `cmd` and press Enter
3. Type `python --version` and press Enter

**You should see:** something like `Python 3.14.x` — the exact version depends on what you installed. Also run `py list` to see installed runtimes and which one is current.

**If you see an error:** Your PATH wasn't set correctly. Don't panic—we'll fix this.

### **Quick Fix for PATH Issues**

If `python --version` doesn't work:

1. **Find your Python installation folder** (run `py list` — or `where python` in a terminal — to see where it actually is; do not guess the path)
2. **Add it to PATH manually:**
   - Press `Windows + X` and select "System"
   - Click "Advanced system settings"
   - Click "Environment Variables"
   - Under "System variables," find and select "Path"
   - Click "Edit" then "New"
   - Add your Python folder path
   - Add another entry for the `Scripts` subfolder
   - Click "OK" on all windows
3. **Restart Command Prompt** and try `python --version` again


## Step 4: Test with Your First Python Code

**Type `python` in Command Prompt.** You should see something like:

```
Python 3.x.x
Type "help", "copyright", "credits" or "license" for more information.
>>>
```

**Now type:** `print("Hello, Python World!")`

**Hit Enter.** If you see your message printed back, congratulations! Python is working perfectly.

**Type `exit()` to return to Command Prompt.** Then create a project folder and a virtual environment — one environment per project keeps packages from colliding:

```powershell
mkdir PythonProjects\hello
cd PythonProjects\hello
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip --version
```

(Use `.\.venv\Scripts\activate.bat` in Command Prompt instead of PowerShell.) The official [venv tutorial](https://docs.python.org/3/tutorial/venv.html) explains how environments work.


## Step 5: Choose Your Python Code Editor

**Python IDLE works fine for learning basics,** but you'll quickly outgrow it. Here are your best options:

### **For Beginners: Visual Studio Code**
- **Why:** Free, lightweight, excellent Python support
- **Download:** [code.visualstudio.com](https://code.visualstudio.com)
- **Setup:** Install the Python extension after installation

### **For Larger Projects: PyCharm**
- **Why:** Full IDE with debugging, testing, and project tools built in
- **Download:** [jetbrains.com/pycharm](https://www.jetbrains.com/pycharm/)
- **Versions/licensing:** check the current editions on the JetBrains site — offerings change.

### **For Data Science: Anaconda (optional)**
- **Why:** Bundles Python with common data-science packages
- **Download:** [anaconda.com](https://www.anaconda.com/products/individual)
- **Note:** This installs its own Python distribution. Beginners learning basics do not need it — it adds a second Python to reason about.

### **Lightweight Options:**
- **Sublime Text:** Fast and customizable
- **Notepad++:** Simple but effective for basic scripting


## What to Look for in Your Python Editor

**Essential features:**
- **Syntax highlighting:** Makes code easier to read
- **Auto-indentation:** Python requires proper indentation
- **Line numbers:** Essential for debugging
- **Code completion:** Speeds up coding and reduces typos

**Nice-to-have features:**
- **Integrated terminal:** Run Python without switching windows
- **Debugging tools:** Step through code line by line
- **Git integration:** Version control for your projects
- **Extension marketplace:** Add functionality as you grow


## Your First Python Project Setup

**Create a dedicated folder for Python projects:**

1. **Make a folder:** `C:\Users\[YourName]\PythonProjects\`
2. **Create your first script:** `hello.py`
3. **Add this code:**
   ```python
   print("Welcome to Python!")
   name = input("What's your name? ")
   print(f"Hello, {name}! Ready to code?")
   ```
4. **Run it:** Open Command Prompt, navigate to your folder (`cd PythonProjects`), then type `python hello.py`

**Success looks like:** The program asks for your name and greets you personally.


## Common Installation Problems (And How to Fix Them)

### **"Python is not recognized as an internal or external command"**
**Solution:** Your PATH isn't set correctly. Follow the PATH fix steps above.

### **"Access is denied" during installation**
**Solution:** Right-click the installer and select "Run as administrator."

### **Multiple Python versions causing conflicts**
**Solution:** Use `py list` to see runtimes and `py -V:3.14` (replace the version) to launch a specific one. `python` launches the current default or your active virtual environment.

### **Packages won't install with pip**
**Solution:** Use `python -m pip --version` — that runs pip belonging to the interpreter you just verified, even if a bare `pip` command is not on PATH.


<figure class="post-diagram" style="margin:1.5rem auto;text-align:center">
<svg viewBox="0 0 680 170" width="680" role="img" aria-label="Installation flow: install Python, reopen terminal, create a virtual environment, install packages inside it, verify with an import test." style="max-width:100%;height:auto">
<defs><marker id="visArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--color-text-muted)"/></marker></defs><rect x="9" y="45" width="118" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="68.0" y="65" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Install</text><text x="68.0" y="81" text-anchor="middle" font-size="11" style="fill:var(--color-text-muted)">via installer</text><line x1="127" y1="66" x2="145" y2="66" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="145" y="45" width="118" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="204.0" y="65" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Open new</text><text x="204.0" y="81" text-anchor="middle" font-size="11" style="fill:var(--color-text-muted)">terminal</text><line x1="263" y1="66" x2="281" y2="66" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="281" y="45" width="118" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="340.0" y="65" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Create</text><text x="340.0" y="81" text-anchor="middle" font-size="11" style="fill:var(--color-text-muted)">venv</text><line x1="399" y1="66" x2="417" y2="66" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="417" y="45" width="118" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="476.0" y="65" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Install</text><text x="476.0" y="81" text-anchor="middle" font-size="11" style="fill:var(--color-text-muted)">in venv</text><line x1="535" y1="66" x2="553" y2="66" stroke-width="2.5" marker-end="url(#visArrow)" style="stroke:var(--color-text-muted)"/><rect x="553" y="45" width="118" height="42" rx="7" stroke-width="2" style="fill:var(--color-surface-alt);stroke:var(--color-text-muted)"/><text x="612.0" y="65" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--color-heading)">Verify</text><text x="612.0" y="81" text-anchor="middle" font-size="11" style="fill:var(--color-text-muted)">import test</text><text x="340" y="155" text-anchor="middle" font-size="12" style="fill:var(--color-text-muted)">Left to right; each step feeds the next</text>
</svg>
<figcaption style="color:var(--color-text-muted);font-size:0.92em;margin-top:0.4rem">Venv-first order prevents wrong-interpreter package failures.</figcaption>
</figure>

## Try it on your project (20 minutes)

Run this clean-room drill and record every output (outputs contain no personal data beyond your machine's Python version):

1. Install Python using the current installer/manager path described above, then close and reopen the terminal.
2. Verify the basics in order: `py --list` (or `python --version`) shows your install; create a fresh folder, initialize a virtual environment (`py -m venv .venv`), activate it, and confirm the prompt/indicator shows the environment.
3. Install one small package *inside* the venv with `py -m pip install <package>` (a tiny utility package is fine) and run a three-line script that imports it and prints a result.

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Verification checklist | Version command works? venv created and activated? package imports inside venv? (pass/fail each) | 3/3 -- if the venv check fails, fix it now, not mid-project |
| Global-install check | Package importable *outside* the venv? (it should not be, unless installed globally on purpose) | "No" confirms your installs are isolated |

**Insight:** always create the virtual environment before installing anything, and always install with the environment's own pipe (`py -m pip` inside the venv) so you can see which Python you are actually talking to. Most beginner setup failures are not Python failures -- they are "the package went into a different interpreter than the one running my script" failures, and the venv discipline makes that class of error structurally impossible.

{% include blog-footer.html %}
