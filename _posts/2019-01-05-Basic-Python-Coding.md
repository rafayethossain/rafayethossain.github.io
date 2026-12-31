---
layout: post
title: "Basic Python Coding for Beginners"
subtitle: "A small starter page for variables, numbers, booleans, and strings in Python."
date: 2019-01-05
last-updated: 2026-12-31
last_modified_at: 2026-12-31
author: "Rafayet Hossain"
description: "A beginner-friendly starter for basic Python coding: variables, numbers, booleans, strings, simple examples, and practice drills to try in your own interpreter."
tags: [Python, Python for Beginners, Basic Python, Python Programming, Python Tutorial, Coding for Beginners, Variables, Data Types, Operators, Strings]
categories: [Python, Development]
cover-img: /assets/img/selenium-with-python.png
thumbnail-img: /assets/img/selenium-with-python.png
share-img: /assets/img/selenium-with-python.png
image: /assets/img/selenium-with-python.png
bigimg: /assets/img/cover.jpg
permalink: /basic-python-coding/
canonical_url: https://rafayethossain.github.io/basic-python-coding/
meta_keywords: "basic python coding, python fundamentals, python for beginners, python tutorial, python variables, python data types, python operators"
toc: true
toc_float: true
related_posts:
  - url: "/how-to-install-python-on-windows/"
    note: "setup first, if needed."
  - url: "/beginner-tips-for-learning-python/"
    note: "study habits for these basics."
  - url: "/free-python-books/"
    note: "books to deepen each topic."
topic: "Python & Tools"
---

Type `print(7 / 2, 7 // 2, 7 % 2)` into a Python 3 prompt and you get `3.5 3 1`. The three results look similar in code and behave differently, which is why predicting output before running is the habit this page trains.

This page covers the basics for new Python 3 learners: variables, numbers, booleans, and strings. If you haven't installed Python yet, start with [How to Install Python on Windows](/how-to-install-python-on-windows/).

## Part 1: Variables and reassignment

```py
a="dhaka"
b="dhaka"

print(a)

a=123

print(a)
print(b)

b=456
print(b)

c='dhaka'
d=c

print(c==d)
print(d is c)
```

Output:

```text
dhaka
123
dhaka
456
True
True
```

Assignment binds a name to a value; rebinding the same name (`a = 123`) points it at a new value. And `d = c` makes `d` another name for the *same* object, which is why `d is c` is `True` here. Use `==` to compare values; reserve `is` for identity checks like `x is None`. (Whether two separately written `"dhaka"` literals are the same object is an implementation detail; do not rely on it.)

## Variable naming rules

- A name cannot be a keyword (for example `for`, `class`, or `True`).
- Start with a letter or underscore, never a digit. Python 3 also allows Unicode identifier characters.
- After the first character, letters, digits, and underscores are fine.
- No spaces or special characters such as `-` or `$` in a name.

## Part 2: Numbers and arithmetic

```py
int_num = 10
float_num = 20.0

print(int_num)
print(float_num)

a = 10
b = 20

print("*******************")

add = a + b
print(add)

sub = b - a
print(sub)

multi = a * b
print(multi)

div_mychoice = b / a
print(div_mychoice)

print(7 // 2)  # floor division: 3
print(7 % 2)   # remainder: 1
```

Output:

```text
10
20.0
*******************
30
10
200
2.0
3
1
```

Two division facts beginners trip on: `/` always returns a float in Python 3 (`20 / 10` is `2.0`, not `2`), while `//` is floor division (`7 // 2` is `3`) and `%` gives the remainder (`7 % 2` is `1`).

## Part 3: Booleans

```py
a = True
b = False

print(a)
print(b)

print("**************************")
print(bool(0))
print(bool(1))
print(bool(2))

c = ""
print(bool(c))

c = "Some Value"
print(bool(c))
```

Output:

```text
True
False
**************************
False
True
True
False
True
```

Watch the common trap: *any* non-empty string is truthy, including `"False"` and `"0"`. Parse text into a real boolean/number before testing it.

## Part 4: Strings

```py
a = "This is a simple string"
b = 'Using single quotes'

print(a)
print(b)

c = "Need to use 'quotes' inside a string"
print(c)

d = "Another way to handle \"quotes\""
print(d)

a = "This is a single\
 string"
print(a)
```

Output:

```text
This is a simple string
Using single quotes
Need to use 'quotes' inside a string
Another way to handle "quotes"
This is a single string
```

Watch two string traps. First, quotes must match: use double quotes outside when the text contains an apostrophe, or escape the inner quote with `\`. Second, the trailing backslash in the example joins the physical lines into one logical line, so the string contains the leading space from the next line but no newline; for multi-line text use triple quotes (`"""..."""`) instead.


## Try it on your project (20 minutes)

Predict-then-run drills. For each snippet, write your predicted output *before* running it. These have fixed answers; check yourself honestly:

| # | Snippet | Your prediction | Actual output |
|---|---|---|---|
| 1 | `print(7 / 2, 7 // 2, 7 % 2)` | | |
| 2 | `print(bool("False"), bool(""))` | | |
| 3 | `a = 5; b = a; b += 1; print(a, b)` | | |
| 4 | `s = "Py"; s = s + "thon"; print(s, len(s))` | | |
| 5 | `print(10 // 3, 10 % 3, float(10))` | | |

**Answers:** 1) `3.5 3 1` (`/` divides, `//` floors, `%` remainders). 2) `True False` (any non-empty string is truthy, even the word "False"). 3) `5 6` (numbers are immutable, so rebinding `b` does not touch `a`). 4) `Python 6` (`+` joins strings and `len` counts characters). 5) `3 1 10.0` (`//` and `%` work on integers, and `float()` converts to a decimal number). Lists, including mutability and copying, come in the [Python snippets collection](/2019-01-07-Python-Easy-Trick-Collected/) and the [free Python books list](/free-python-books/).

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Prediction accuracy | Correct predictions / 5 on first attempt | 4-5/5; every miss gets a one-line explanation in your own words |
| Trap list | Which traps (truthiness, division, type conversion) caught you | Re-drill those specific traps in a week; they are the ones that bite in real code |

**Insight:** `bool("False")` being `True` and `7 / 2` returning `3.5` are not Python trivia; they are the everyday surprises that make code "look right" while doing something else. Predicting output before running is a cheap way to catch them.

## Sources

- Python documentation, [Built-in Types: Numeric Types](https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex): `/`, `//`, and `%` behaviour for integers and floats.
- Python documentation, [Built-in Functions: `bool()`](https://docs.python.org/3/library/functions.html#bool): truth-value testing for strings, numbers, and other objects.
- Python documentation, [Expressions: Comparisons](https://docs.python.org/3/reference/expressions.html#comparisons): `==` versus `is` and when identity comparison is appropriate.

## Practice resources

- [Python The Hard Way (source code)](https://github.com/rafayethossain/Basic-Python-Script/tree/master/01.%20Python-The-Hard-Way)
- [Automate The Boring Stuff with Python (source code)](https://github.com/rafayethossain/Basic-Python-Script/tree/master/02.%20Automate-The-Boring-Stuff-With-Python)
- [Selenium Python examples](https://github.com/rafayethossain/Basic-Python-Script/tree/master/03.%20Selenium-Python)
- [Selenium Python Crash Course](https://github.com/rafayethossain/Basic-Python-Script/tree/master/04.%20Selenium%20Crash%20Course)

{% include blog-footer.html %}