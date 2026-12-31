---
layout: post
title: "Python Snippets: A Small Collection of Useful Tricks"
share-title: "Python Snippets and Tricks"
subtitle: "Short Python examples for quick reference and practice."
last-updated: 2026-12-31
last_modified_at: 2026-12-31
tags: [Python, programming, code snippets]
image: /assets/img/diary.png
bigimg: /assets/img/cover.jpg
thumbnail-img: /assets/img/selenium-with-python.png
share-img: /assets/img/selenium-with-python.png
cover-img: /assets/img/cover.jpg
related_posts:
  - url: "/basic-python-coding/"
    note: "core syntax before these tricks."
  - url: "/beginner-tips-for-learning-python/"
    note: "study habits that make snippets stick."
  - url: "/free-python-books/"
    note: "a curated reading list."
topic: "Python & Tools"
permalink: "/2019-01-07-Python-Easy-Trick-Collected/"
date: 2019-01-07
author: "Rafayet Hossain"
description: "Short Python snippets for lists, math, objects, and strings, with examples and notes on standard-library alternatives for quick reference."
categories: [Python, Development]
canonical_url: "https://rafayethossain.github.io/2019-01-07-Python-Easy-Trick-Collected/"
meta_keywords: "python snippets a small collection of useful tricks, python, programming, code snippets"
---
This is a collection of short Python snippets you can use for quick practice and reference. The examples assume Python 3; run them on your installed version before relying on one.

If you're new to Python, start with [How to Install Python on Windows](/how-to-install-python-on-windows/), [Beginner tips for learning Python](/beginner-tips-for-learning-python/), and [Basic Python Coding for Beginners](/basic-python-coding/) before diving into these. For a next step, see the [Selenium first-script walkthrough](/2019-01-09-My-First-Python-Selenium-Script/) and the [free Python books list](/free-python-books/).

**Note:** Many snippets are adapted from [30-seconds-of-code](https://github.com/Chalarangelo/30-seconds-of-code/); check that project's current licence before reusing a snippet in your own work. Examples here were re-checked; prefer the standard-library equivalent where a note says one exists (for example `collections.Counter` or `statistics.mean`). Some sections repeat a small helper such as `spread` so a block can be copied and run on its own; define it once in your own file.

| Section | What it covers |
|---|---|
| List | Sorting, flattening, chunking, list differences and other list helpers |
| Math | Averaging, digitising, GCD/LCM, random values |
| Object | Working with dictionaries and objects |
| String | Case checks, truncation, formatting and string helpers |

## List helpers

### bubble_sort

Bubble_sort uses the technique of comparing and swapping

Sorts the list **in place** and returns `None`; use the list variable after calling it, not the return value.

```py
def bubble_sort(lst):
    for passnum in range(len(lst) - 1, 0, -1):
        for i in range(passnum):
            if lst[i] > lst[i + 1]:
                temp = lst[i]
                lst[i] = lst[i + 1]
                lst[i + 1] = temp
```

<details><summary>View Examples</summary>

```py
lst = [54,26,93,17,77,31,44,55,20]
bubble_sort(lst)
print("sorted %s" %lst) # [17, 20, 26, 31, 44, 54, 55, 77, 93]
```

</details>


### chunk

Chunks a list into smaller lists of a specified size.

Uses `range` to create a list of desired size. Then use `map` on this list and fill it with splices of `lst`.

```py
from math import ceil


def chunk(lst, size):
    return list(
        map(lambda x: lst[x * size:x * size + size],
            list(range(0, ceil(len(lst) / size)))))
```

<details><summary>View Examples</summary>

```py
chunk([1,2,3,4,5],2) # [[1, 2], [3, 4], [5]]
```

</details>


### compact

Removes falsy values from a list.

Use `filter()` to filter out falsy values (False, None, 0, and "").

```py
def compact(lst):
    return list(filter(bool, lst))
```

<details><summary>View Examples</summary>

```py
compact([0, 1, False, 2, '', 3, 'a', 's', 34]) # [ 1, 2, 3, 'a', 's', 34 ]
```

</details>


### count_by

:information_source: Similar to `collections.Counter`, but `Counter` does not apply a key function.

Groups the elements of a list based on the given function and returns the count of elements in each group.

Use `map()` to map the values of the list using the given function. Iterate over the map and increase the element count each time it occurs.

```py
def count_by(arr, fn=lambda x: x):
    key = {}
    for el in map(fn, arr):
        key[el] = 0 if el not in key else key[el]
        key[el] += 1
    return key
```

<details><summary>View Examples</summary>

```py
from math import floor
count_by([6.1, 4.2, 6.3], floor) # {4: 1, 6: 2}
count_by(['one', 'two', 'three'], len) # {3: 2, 5: 1}
```

</details>


### count_occurrences

:information_source: Already implemented via `list.count()`; this version also requires the value types to match.

Counts the occurrences of a value in a list.

Builds a filtered list and returns its length; because it compares `type(x) == type(val)`, `1` and `True` are not counted as the same value.

```py
def count_occurrences(lst, val):
    return len([x for x in lst if x == val and type(x) == type(val)])
```

<details><summary>View Examples</summary>

```py
count_occurrences([1, 1, 2, 1, 2, 3], 1) # 3
```

</details>


### deep_flatten

Deep flattens a list.

Use recursion. Use `list.extend()` with an empty list (`result`) and the spread function to flatten a list. Recursively flatten each element that is a list.

```py
def spread(arg):
    ret = []
    for i in arg:
        if isinstance(i, list):
            ret.extend(i)
        else:
            ret.append(i)
    return ret


def deep_flatten(lst):
    result = []
    result.extend(
        spread(list(map(lambda x: deep_flatten(x) if type(x) == list else x, lst))))
    return result
```

<details><summary>View Examples</summary>

```py
deep_flatten([1, [2], [[3], 4], 5]) # [1,2,3,4,5]
```

</details>


### difference

Returns the difference between two iterables.

Use list comprehension to only keep values not contained in `b`

```py
def difference(a, b):
    return [item for item in a if item not in b]
```

<details><summary>View Examples</summary>

```py
difference([1, 2, 3], [1, 2, 4]) # [3]
```

</details>


### difference_by

Returns the difference between two lists after applying the provided function to each element of both.

Create a `set` by applying `fn` to each element in `b`, then use list comprehension in combination with fn on a to only keep values not contained in the previously created `set`.

```py
def difference_by(a, b, fn):
    b = set(map(fn, b))
    return [item for item in a if fn(item) not in b]
```

<details><summary>View Examples</summary>

```py
from math import floor
difference_by([2.1, 1.2], [2.3, 3.4],floor) # [1.2]
difference_by([{ 'x': 2 }, { 'x': 1 }], [{ 'x': 1 }], lambda v : v['x']) # [{'x': 2}]
```

</details>


### has_duplicates

Checks a flat list for duplicate values. Returns True if duplicate values exist and False if values are all unique.

This function compares the length of the list with length of the set() of the list. set() removes duplicate values from the list.

```py
def has_duplicates(lst):
    return len(lst) != len(set(lst))
```

<details><summary>View Examples</summary>

```py
x = [1,2,3,4,5,5]
y = [1,2,3,4,5]
has_duplicates(x) # True
has_duplicates(y) # False
```

</details>


### insertion_sort

Insertion sort builds a sorted prefix one item at a time, shifting larger elements right until the next item fits. The way that it goes about inserting elements, however, is what makes insertion sort so very interesting!

Like bubble sort, this sorts **in place** and returns `None`.

```py
def insertion_sort(lst):

    for i in range(1, len(lst)):
        key = lst[i]
        j = i - 1
        while j >= 0 and key < lst[j]:
            lst[j + 1] = lst[j]
            j -= 1
            lst[j + 1] = key
```

<details><summary>View Examples</summary>

```py
lst = [7,4,9,2,6,3]
insertion_sort(lst)
print('Sorted %s'  %lst) # sorted [2, 3, 4, 6, 7, 9]
```

</details>


### shuffle

:information_source: The same algorithm is already implemented via `random.shuffle`.

Randomizes the order of the values of a list, returning a new list.

Uses the [Fisher-Yates algorithm](https://en.wikipedia.org/wiki/Fisher%E2%80%93Yates_shuffle) to reorder the elements of the list.

```py
from copy import deepcopy
from random import randint


def shuffle(lst):
    temp_lst = deepcopy(lst)
    m = len(temp_lst)
    while (m):
        m -= 1
        i = randint(0, m)
        temp_lst[m], temp_lst[i] = temp_lst[i], temp_lst[m]
    return temp_lst
```

<details><summary>View Examples</summary>

```py
foo = [1,2,3]
shuffle(foo) # example outcome only — order is random; foo unchanged: [1,2,3]
```

</details>


### spread

Implements JavaScript's `[].concat(...arr)`. Flattens the list (non-deep) and returns a list.

```py
def spread(arg):
    ret = []
    for i in arg:
        if isinstance(i, list):
            ret.extend(i)
        else:
            ret.append(i)
    return ret
```

<details><summary>View Examples</summary>

```py
spread([1,2,3,[4,5,6],[7],8,9]) # [1,2,3,4,5,6,7,8,9]
```

</details>


### zip

:information_source: Already implemented via `itertools.zip_longest()`

Creates a list of elements, grouped based on the position in the original lists.

Use `max` combined with `list comprehension` to get the length of the longest list in the arguments. Loops for `max_length` times grouping elements. If the input lists have different lengths, `fillvalue` is used. This snippet shadows Python's built-in `zip`; name it `zip_longest_lists` in shared code to avoid confusion. By default `fill_value` is `None`.

With no input lists, `max([])` raises `ValueError`; call it with at least one list.

```py
def zip(*args, fillvalue=None):
    max_length = max([len(lst) for lst in args])
    result = []
    for i in range(max_length):
        result.append([
            args[k][i] if i < len(args[k]) else fillvalue for k in range(len(args))
        ])
    return result
```

<details><summary>View Examples</summary>

```py
zip(['a', 'b'], [1, 2], [True, False]) # [['a', 1, True], ['b', 2, False]]
zip(['a'], [1, 2], [True, False]) # [['a', 1, True], [None, 2, False]]
zip(['a'], [1, 2], [True, False], fillvalue='_') # [['a', 1, True], ['_', 2, False]]
```

</details>


## Math helpers

### average

:information_source: Already implemented via `statistics.mean`. `statistics.mean` takes an array as an argument whereas this function takes variadic arguments.

Returns the average of two or more numbers.

Takes the sum of all the `args` (starting from `0.0` so the result is a float) and divides it by `len(args)`.

Calling it with no arguments raises `ZeroDivisionError`; pass at least one number.

```py
def average(*args):
    return sum(args, 0.0) / len(args)
```

<details><summary>View Examples</summary>

```py
average(*[1, 2, 3]) # 2.0
average(1, 2, 3) # 2.0
```

</details>


### factorial

Calculates the factorial of a number.

Use recursion. If `num` is less than or equal to `1`, return `1`. Otherwise, return the product of `num` and the factorial of `num - 1`. Throws an exception if `num` is a negative or a floating point number.

Python treats `True` as `1`, so `factorial(True)` returns `1`; validate the argument type if booleans must be rejected.

```py
def factorial(num):
    if not ((num >= 0) & (num % 1 == 0)):
        raise Exception(
            f"Number( {num} ) can't be floating point or negative ")
    return 1 if num == 0 else num * factorial(num - 1)
```

<details><summary>View Examples</summary>

```py
factorial(6) # 720
```

</details>


### gcd

:information_source: `math.gcd` works with only two numbers

Calculates the greatest common divisor between two or more numbers/lists.

The `_gcd` helper uses recursion. Base case is when `y` equals `0`. In this case, return `x`. Otherwise, return the GCD of `y` and the remainder of the division `x/y`.

Uses the reduce function from the inbuilt module `functools`. Also defines a method `spread` for javascript like spreading of lists. With no arguments, `reduce` has no starting value and raises `TypeError`; pass at least two numbers.

```py
from functools import reduce


def spread(arg):
    ret = []
    for i in arg:
        if isinstance(i, list):
            ret.extend(i)
        else:
            ret.append(i)
    return ret


def gcd(*args):
    numbers = []
    numbers.extend(spread(list(args)))

    def _gcd(x, y):
        return x if not y else _gcd(y, x % y)

    return reduce((lambda x, y: _gcd(x, y)), numbers)
```

<details><summary>View Examples</summary>

```py
gcd(8,36) # 4
```

</details>


### lcm

Returns the least common multiple of two or more numbers.

Use the `greatest common divisor (GCD)` formula and the fact that `lcm(x,y) = x * y / gcd(x,y)` to determine the least common multiple. The GCD formula uses recursion.

Uses `reduce` function from the inbuilt module `functools`. Also defines a method `spread` for javascript like spreading of lists. With no arguments, `reduce` has no starting value and raises `TypeError`; pass at least two numbers.

```py
from functools import reduce


def spread(arg):
    ret = []
    for i in arg:
        if isinstance(i, list):
            ret.extend(i)
        else:
            ret.append(i)
    return ret


def lcm(*args):
    numbers = []
    numbers.extend(spread(list(args)))

    def _gcd(x, y):
        return x if not y else _gcd(y, x % y)

    def _lcm(x, y):
        return x * y // _gcd(x, y)

    return reduce((lambda x, y: _lcm(x, y)), numbers)
```

<details><summary>View Examples</summary>

```py
lcm(12, 7) # 84
lcm([1, 3, 4], 5) # 60
```

</details>


### max_n

Returns the `n` maximum elements from the provided list. If `n` is greater than or equal to the provided list's length, then return the original list(sorted in descending order).

Use `sorted()` with `reverse=True`, then take the first `n` elements with `[:n]`. Omit `n` to get a one-element list.

```py
def max_n(lst, n=1, reverse=True):
    return sorted(lst, reverse=reverse)[:n]
```

<details><summary>View Examples</summary>

```py
max_n([1, 2, 3]) # [3]
max_n([1, 2, 3], 2) # [3,2]
```

</details>


### min_n

Returns the `n` minimum elements from the provided list. If `n` is greater than or equal to the provided list's length, then return the original list(sorted in ascending order).

Use `sorted()`, then take the first `n` elements with `[:n]`. Omit `n` to get a one-element list.

```py
def min_n(lst, n=1):
    return sorted(lst)[:n]
```

<details><summary>View Examples</summary>

```py
min_n([1, 2, 3]) # [1]
min_n([1, 2, 3], 2) # [1,2]
```

</details>


## Object helpers

### all_unique

Checks a flat list for all unique values. Returns True if list values are all unique and False if list values aren't all unique.

This function compares the length of the list with length of the set() of the list. set() removes duplicate values from the list.

```py
def all_unique(lst):
    return len(lst) == len(set(lst))
```

<details><summary>View Examples</summary>

```py
x = [1,2,3,4,5,6]
y = [1,2,2,3,4,5]
all_unique(x) # True
all_unique(y) # False
```

</details>


### keys_only

Function which accepts a dictionary of key value pairs and returns a new flat list of only the keys.

Uses the .items() function with a for loop on the dictionary to track both the key and value and returns a new list by appending the keys to it. Best used on 1 level-deep key:value pair dictionaries (a flat dictionary) and not nested data-structures which are also commonly used with dictionaries. (a flat dictionary resembles a json and a flat list an array for javascript people).

```py
def keys_only(flat_dict):
    lst = []
    for k, v in flat_dict.items():
        lst.append(k)
    return lst
```

<details><summary>View Examples</summary>

```py
ages = {
     "Peter": 10,
     "Isabel": 11,
     "Anna": 9,
}
keys_only(ages) # ['Peter', 'Isabel', 'Anna']
```

</details>


### values_only

Function which accepts a dictionary of key value pairs and returns a new flat list of only the values.

Uses the .items() function with a for loop on the dictionary to track both the key and value of the iteration and returns a new list by appending the values to it. Best used on 1 level-deep key:value pair dictionaries and not nested data-structures.

```py
def values_only(mapping):
    lst = []
    for k, v in mapping.items():
        lst.append(v)
    return lst
```

<details><summary>View Examples</summary>

```py
ages = {
     "Peter": 10,
     "Isabel": 11,
     "Anna": 9,
}
values_only(ages) # [10, 11, 9]
```

</details>


## String helpers

### byte_size

Returns the length of a string in bytes.

`utf-8` encodes a given string and find its length.

```py
def byte_size(string):
    return(len(string.encode('utf-8')))
```

<details><summary>View Examples</summary>

```py
byte_size('😀') # 4
byte_size('Hello World') # 11
```

</details>


### capitalize

Capitalizes the first letter of a string.

Capitalizes the first letter of the string and adds it to the rest. Omit `lower_rest` to keep the rest intact, or set it to `True` to convert the rest to lowercase.

```py
def capitalize(string, lower_rest=False):
    return string[:1].upper() + (string[1:].lower() if lower_rest else string[1:])
```

<details><summary>View Examples</summary>

```py
capitalize('fooBar') # 'FooBar'
capitalize('fooBar', True) # 'Foobar'
```

</details>


### capitalize_every_word

Capitalizes the first letter of every word in a string.

Uses `str.title()` to capitalize the first letter of every word in the string.

`str.title()` also capitalizes after apostrophes, so `"don't".title()` becomes `"Don'T"`; use a word-boundary regex or a custom splitter when that matters.

```py
def capitalize_every_word(string):
    return string.title()
```

<details><summary>View Examples</summary>

```py
capitalize_every_word('hello world!') # 'Hello World!'
```

</details>


### count_vowels

Returns the number of vowels in the provided `string`.

Use a regular expression to count the number of vowels `(A, E, I, O, U)` in a string.

```py
import re


def count_vowels(str):
    return len(re.findall(r'[aeiou]', str, re.IGNORECASE))
```

<details><summary>View Examples</summary>

```py
count_vowels('foobar') # 3
count_vowels('gym') # 0
```

</details>


### decapitalize

Decapitalizes the first letter of a string.

Decapitalizes the first letter of the string and adds it to the rest. Omit `upper_rest` to keep the rest intact, or set it to `True` to convert the rest to uppercase.

```py
def decapitalize(string, upper_rest=False):
    return string[:1].lower() + (string[1:].upper() if upper_rest else string[1:])
```

<details><summary>View Examples</summary>

```py
decapitalize('FooBar') # 'fooBar'
decapitalize('FooBar', True) # 'fOOBAR'
```

</details>


### is_lower_case

Checks if a string is lower case.

Convert the given string to lower case, using `str.lower()` method and compare it to the original.

```py
def is_lower_case(string):
    return string == string.lower()
```

<details><summary>View Examples</summary>

```py
is_lower_case('abc') # True
is_lower_case('a3@$') # True
is_lower_case('Ab4') # False
```

</details>


### is_upper_case

Checks if a string is upper case.

Convert the given string to upper case, using `str.upper()` method and compare it to the original.

```py
def is_upper_case(string):
    return string == string.upper()
```

<details><summary>View Examples</summary>

```py
is_upper_case('ABC') # True
is_upper_case('a3@$') # True
is_upper_case('aB4') # False
```

</details>


### palindrome

Returns `True` if the given string is a palindrome, `False` otherwise.

Convert string `str.lower()` and use `re.sub` to remove non-alphanumeric characters from it. Then compare the new string to the reversed.

```py
def palindrome(string):
    from re import sub
    s = sub(r'[\W_]', '', string.lower())
    return s == s[::-1]
```

<details><summary>View Examples</summary>

```py
palindrome('taco cat') # True
```

</details>





## Try it on your project (30 minutes)

Do not collect snippets you have never run. Pick any three from this post, adapt each to your own small input, and execute it. For every adapted snippet, test three inputs: the normal case, an empty/degenerate case (empty list, empty string, zero), and one surprising case you invent (duplicates, negatives, very large value).

| Snippet chosen | Your input (normal) | Output (ran it: y/n) | Empty/degenerate result | Surprising case + result |
|---|---|---|---|---|
| 1. | | | | |
| 2. | | | | |
| 3. | | | | |

If a snippet crashes or its output differs from any comment beside it, you have found exactly why this step exists; record the difference and fix your copy.

| Measurement | How to record it | What "good" looks like |
|---|---|---|
| Executed adaptations | Snippets run successfully with your own input / 3 chosen | 3/3 executed; "reads correctly" does not count |
| Edge cases tested | Degenerate + surprising cases run / 6 planned (2 per snippet) | 6/6, with crashes recorded as findings, not hidden |

**Insight:** a snippet copied from anywhere, including this page, is a claim, not a fact. The adapt-and-execute habit (your input, your edge cases, recorded output) is what turns a collection of tricks into a personal toolkit you can trust under deadline pressure.

## Credits

_Icons made by [Smashicons](https://www.flaticon.com/authors/smashicons) from [www.flaticon.com](https://www.flaticon.com/) is licensed by [CC 3.0 BY](http://creativecommons.org/licenses/by/3.0/)._

Many snippets are adapted from [30-seconds-of-code](https://github.com/Chalarangelo/30-seconds-of-code/); consult that repository's licence before republishing adapted code. Python standard-library alternatives are noted inline and can be checked in the [Python documentation](https://docs.python.org/3/library/).

## Sources and further reading

- [30-seconds-of-code](https://github.com/Chalarangelo/30-seconds-of-code/): the collection many snippets here are adapted from; check its licence before reusing code.
- Python documentation, [The Python Standard Library](https://docs.python.org/3/library/): reference for the standard-library alternatives noted inline (`collections.Counter`, `statistics.mean`, and others).
- [How to Install Python on Windows](/how-to-install-python-on-windows/) and [Basic Python Coding for Beginners](/basic-python-coding/): setup and core syntax before trying these snippets.
- [My First Python Selenium Script](/2019-01-09-My-First-Python-Selenium-Script/): a next step from short snippets to a browser test.

{% include blog-footer.html %}
