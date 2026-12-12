---
layout: post
title: "How to Install Python on Windows"
subtitle: "A step-by-step setup guide, including PATH, pip, and virtual environments."
date: 2018-12-31
last-updated: 2026-12-07
last_modified_at: 2026-12-07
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
---

Installing Python on Windows is usually easy. The frustrating part is the small setup details: PATH, pip, multiple Python versions, and virtual environments.

This guide walks through the setup in a clean order so you can install Python, confirm it works, and be ready for your first script.

If you're learning Python for test automation, the next step after this is [setting up Selenium with Python](/how-to-install-selenium-python-webdriver/).

## Key Takeaways

*   **Download the Right Version:** Always download the latest stable version of Python 3 from the official Python website.
*   **Add Python to PATH:** This is the most critical step during installation. Make sure to check the "Add Python to PATH" checkbox to ensure that you can run Python from the command line.
*   **Verify Your Installation:** After installation, open a new command prompt and type `python --version` to verify that Python is installed correctly.
*   **Use Virtual Environments:** Virtual environments are essential for managing project dependencies and avoiding conflicts. Learn how to create and activate virtual environments using the `venv` module.
*   **Troubleshoot Common Problems:** Be prepared to troubleshoot common installation problems, such as PATH issues and package installation errors.

---

## Why Python Installation Matters More Than You Think

Here's what most guides won't tell you: **How you install Python determines how easily you'll be able to use it later.**

A sloppy installation means:
- Python commands won't work from anywhere on your system
- Package installations will fail mysteriously  
- You'll waste hours troubleshooting basic setup issues
- Your first Python experience will be frustrating instead of exciting

**A proper installation means:** Everything just works, and you can focus on learning Python instead of fighting your computer.

---

## Step 1: Download the Right Python Version

**Go to [python.org/downloads](https://www.python.org/downloads/)** and you'll see a big yellow button. But don't click it yet.

**Here's what you need to know:**

### **Choose Your Version Wisely**
- **Python 3.11.x or 3.12.x:** Best choice for new projects and learning
- **Avoid Python 2.x:** It's obsolete and unsupported
- **Skip beta versions:** Stick with stable releases

### **Pick the Right Installer**
**For 64-bit Windows (most modern computers):** Download "Windows installer (64-bit)"
**For 32-bit Windows (older computers):** Download "Windows installer (32-bit)"

**Not sure which you have?** 
1. Press `Windows + R`
2. Type `msinfo32` and press Enter
3. Look for "System Type" in the window that opens

**Pro tip:** When in doubt, try 64-bit first. If it doesn't work, your system will tell you.

---

## Step 2: Install Python (The Critical Settings)

**Double-click your downloaded installer.** You'll see a screen with checkboxes. This is where most people make mistakes.

### **The Most Important Checkbox You'll Ever Click**

**✅ Check "Add Python to PATH"**

This single checkbox is the difference between Python working everywhere on your system or nowhere at all. **Do not skip this step.**

### **Recommended Installation Settings**

**Choose "Customize installation"** and select these options:

**✅ Install for all users** (if you're the admin)  
**✅ Associate files with Python**  
**✅ Create shortcuts for installed applications**  
**✅ Add Python to environment variables**  
**✅ Precompile standard library**  

**Installation location:** Keep the default unless you have a specific reason to change it.

**Click "Install"** and wait for the magic to happen.

---

## Step 3: Verify Your Installation Works

**Open Command Prompt:**
1. Press `Windows + R`
2. Type `cmd` and press Enter
3. Type `python --version` and press Enter

**You should see:** `Python 3.11.x` (or whatever version you installed)

**If you see an error:** Your PATH wasn't set correctly. Don't panic—we'll fix this.

### **Quick Fix for PATH Issues**

If `python --version` doesn't work:

1. **Find your Python installation folder** (usually `C:\Python311\` or `C:\Users\[YourName]\AppData\Local\Programs\Python\Python311\`)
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

---

## Step 4: Test with Your First Python Code

**Type `python` in Command Prompt.** You should see something like:

```
Python 3.11.x (main, Oct 24 2022, 18:26:48) [MSC v.1933 64 bit (AMD64)] on win32
Type "help", "copyright", "credits" or "license" for more information.
>>>
```

**Now type:** `print("Hello, Python World!")`

**Hit Enter.** If you see your message printed back, congratulations! Python is working perfectly.

**Type `exit()` to return to Command Prompt.**

---

## Step 5: Choose Your Python Code Editor

**Python IDLE works fine for learning basics,** but you'll quickly outgrow it. Here are your best options:

### **For Beginners: Visual Studio Code**
- **Why:** Free, lightweight, excellent Python support
- **Download:** [code.visualstudio.com](https://code.visualstudio.com)
- **Setup:** Install the Python extension after installation

### **For Serious Development: PyCharm**
- **Why:** Full-featured IDE with debugging, testing, and project management
- **Download:** [jetbrains.com/pycharm](https://www.jetbrains.com/pycharm/)
- **Versions:** Community (free) or Professional (paid)

### **For Data Science: Anaconda**
- **Why:** Comes with Python plus essential data science packages
- **Download:** [anaconda.com](https://www.anaconda.com/products/individual)
- **Note:** This installs its own Python version

### **Lightweight Options:**
- **Sublime Text:** Fast and customizable
- **Notepad++:** Simple but effective for basic scripting

---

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

---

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

---

## Common Installation Problems (And How to Fix Them)

### **"Python is not recognized as an internal or external command"**
**Solution:** Your PATH isn't set correctly. Follow the PATH fix steps above.

### **"Access is denied" during installation**
**Solution:** Right-click the installer and select "Run as administrator."

### **Multiple Python versions causing conflicts**
**Solution:** Use the Python Launcher. Type `py -3.11` instead of `python` to specify which version to use.

### **Packages won't install with pip**
**Solution:** Make sure pip is in your PATH too. The Python installer should handle this automatically.

---

## A practical next step

Open a terminal and run python --version and pip --version. If both work, create a small virtual environment and install one package. That confirms your setup is ready for real work.

## Related reads

- [Basic Python Coding for Beginners](/basic-python-coding/) — start writing simple Python.
- [10 Practical Tips for Learning Python](/beginner-tips-for-learning-python/) — build a steady learning habit.
- [How to Install Selenium Python WebDriver](/how-to-install-selenium-python-webdriver/) — next step for automation.
- [Your First Selenium Python Test](/2019-01-09-My-First-Python -Selenium-Script/) — run your first browser test.

{% include blog-footer.html %}