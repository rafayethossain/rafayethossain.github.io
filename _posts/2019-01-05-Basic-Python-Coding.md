---
layout: post
title: "Basic Python Coding for Beginners"
subtitle: "A small starter page for variables, numbers, booleans, and strings in Python."
date: 2019-01-05
last-updated: 2026-12-12
last_modified_at: 2026-12-12
author: "Rafayet Hossain"
description: "A beginner-friendly starter for basic Python coding: variables, numbers, booleans, strings, and a few simple examples."
tags: [Python, Python for Beginners, Basic Python, Python Programming, Python Tutorial, Coding for Beginners, Variables, Data Types, Operators, Comments, Input, Output]
categories: [Python, Development]
cover-img: /assets/img/selenium-with-python.png
thumbnail-img: /assets/img/selenium-with-python.png
share-img: /assets/img/selenium-with-python.png
image: /assets/img/selenium-with-python.png
bigimg: /assets/img/back.gif
permalink: /basic-python-coding/
canonical_url: https://rafayethossain.github.io/basic-python-coding/
meta_keywords: "basic python coding, python fundamentals, python for beginners, python tutorial, python variables, python data types, python operators"
toc: true
toc_float: true
---

If you're just starting with Python, these small examples are a good place to begin.

This page covers the basics: variables, numbers, booleans, and strings. If you haven't installed Python yet, start with [How to Install Python on Windows](/how-to-install-python-on-windows/).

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

Assignment binds a name to a value; rebinding the same name (`a = 123`) points it at a new value. And `d = c` makes `d` another name for the *same* object — that is why `d is c` is `True` here. Use `==` to compare values; reserve `is` for identity checks like `x is None`. (Whether two separately written `"dhaka"` literals are the same object is an implementation detail — do not rely on it.)

## Variable naming rules

- A name cannot be a keyword (for example `for`, `class`, or `True`).
- Start with a letter or underscore — never a digit. Python 3 also allows Unicode identifier characters.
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

Watch the common trap: *any* non-empty string is truthy — including `"False"` and `"0"`. Parse text into a real boolean/number before testing it.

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

## A practical next step

Type these examples yourself (don't just copy-paste), then change one value at a time and see what happens. That small habit builds confidence fast.

## Practice resources

- [Python The Hard Way (source code)](https://github.com/rafayethossain/Basic-Python-Script/tree/master/01.%20Python-The-Hard-Way)
- [Automate The Boring Stuff with Python (source code)](https://github.com/rafayethossain/Basic-Python-Script/tree/master/02.%20Automate-The-Boring-Stuff-With-Python)
- [Selenium Python examples](https://github.com/rafayethossain/Basic-Python-Script/tree/master/03.%20Selenium-Python)
- [Selenium Python Crash Course](https://github.com/rafayethossain/Basic-Python-Script/tree/master/04.%20Selenium%20Crash%20Course)

## Related reads

- [How to Install Python on Windows](/how-to-install-python-on-windows/) — setup first, if needed.
- [10 Practical Tips for Learning Python](/beginner-tips-for-learning-python/) — study habits for these basics.
- [Python Books Worth Reading](/free-python-books/) — books to deepen each topic.

{% include blog-footer.html %}