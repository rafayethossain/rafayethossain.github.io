---
layout: post
title: "Basic Python Coding for Beginners"
subtitle: "A small starter page for variables, numbers, booleans, and strings in Python."
date: 2019-01-05
last-updated: 2026-12-07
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

## Part 1- Variable declaration in Python.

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

## Some Variable Declaration Rules:

- Reserved word (keyword) can not be a variable
- Start with letter or underscore
- Don’t start with a number
- Variable name can contain letters, number, underscore
- Don’t include special characters in variable names

## Part 2- Playing with Numbers.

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

## Part 3- Get to know python Boolean .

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

## Part 4- String in Python .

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

- [How to Install Python on Windows](/how-to-install-python-on-windows/)
- [10 Practical Tips for Learning Python](/beginner-tips-for-learning-python/)
- [Free Python Books](/free-python-books/)

{% include blog-footer.html %}