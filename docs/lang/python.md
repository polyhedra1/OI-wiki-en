author: cmpute, Henry-ZHR, ranwen, abc1763613206, billchenchina, chinggg, ChungZH, CoelacanthusHex, countercurrent-time, Dong Tsing-hsuen, Early0v0, Enter-tainer, F1shAndCat, Great-designer, hensier, HeRaNO, Hszzzx, imba-tjd, Ir1d, ksyx, lingxier, LovelyBuggies, Marcythm, mgt, Mooos-MoSheng, NachtgeistW, ouuan, Rottenwooood, shawlleyw, shuzhouliu, sshwy, SukkaW, Suyun514, Tiphereth-A, tLLWtG, wineee, wxh06, Xeonacid, yusancky, zyouxam, zzjjbb, jiangmuran, CuriosityQiu

## About Python

Python is an interpreted language widely used around the world. It provides efficient high-level data structures, enables simple and effective object-oriented programming, and can also be used in competitive programming.

### Advantages of Python

-   Python is an **interpreted** language: Python does not require compilation or linking, which can reduce the number of operational steps to some extent.
-   Python is an **interactive** language: The Python interpreter implements interactive operations, allowing you to input and execute commands directly in the terminal.
-   Python is **easy to learn and use**: Python provides a large number of data structures and supports the development of large-scale programs.
-   Python has **strong compatibility**: Python supports Windows, macOS, and Unix operating systems simultaneously.
-   Python is **highly practical**: From simple input/output to scientific computing and even large-scale web applications, you can write suitable Python programs.
-   Python code is **concise and readable**: Python code is usually shorter than code in other languages that implements the same functionality.
-   Python **supports extensions**: Python can develop C language programs (i.e., CPython), supporting the linking of the Python interpreter with applications developed in C, allowing you to extend and control those applications using Python.

### Notes on Learning Python

-   The currently used versions are Python 3.7 and above. Python 2 and Python 3.6 and earlier versions of Python 3 are [no longer supported](https://devguide.python.org/versions/#unsupported-versions), but they are still used by some legacy systems and codebases. This article will **introduce newer versions of Python**. If you encounter Python 2 code, you can try the [`2to3`](https://docs.python.org/zh-cn/3/library/2to3.html) program to convert Python 2 code to Python 3.
-   Python's design philosophy and syntax structure **differ significantly from some other languages**. It hides many low-level details, resulting in a practical and elegant style.
-   Python is a highly dynamic interpreted language, so its **program execution speed is relatively slow**, especially when using its built-in `for` loop statements. When using Python, you should try to use built-in functions like `filter` and `map`, or use [list comprehension](https://www.pythonforbeginners.com/basics/list-comprehensions-in-python) syntax to improve program performance.

## Environment Setup

See [Python 3](../tools/compiler.md#python-3). Alternatively:

-   Windows: You can also obtain Python quickly and for free from the Microsoft Store.

-   macOS/Linux: Most Linux distributions come with Python pre-installed. If you only intend to learn Python syntax and have no other development requirements, there is no need to install Python separately.

    ???+ warning "Note"
        In some systems where Python is installed by default (referring to installation via package managers, such as Unix systems), you should run `python3` in the terminal to open the Python 3 interpreter. [^ref1]

In addition, you can use tools like venv, conda, or Nix to manage the Python toolchain and Python packages, creating isolated virtual environments to avoid dependency issues.

As an interpreted language, Python's execution method differs from C++. This difference is often not apparent when programming in an IDE, so it is necessary to emphasize the different ways of running programs here.

When you type `python3` in the command line or just open IDLE, you are actually entering an interactive programming environment, also known as "REPL" ("Read-Eval-Print Loop"). Beginners can input statements here and see the results immediately, which makes verifying syntax extremely easy; we will also use this form extensively later.

However, to write a complete program, it is best to create a new text file (usually with the `.py` extension) and then execute `python3 filename.py` in the command line to run the code and see the results.

### Python Versions Provided by Some Platforms

| System Name/Version | Python Version |
| -------------------- | ----------------------- |
| Noi Linux 2.0        | 3.8.0, Includes requests |
| Luogu Judge          | 3.11.5, NumPy 1.25.2    |
| Hydro-based OJ       | 3.8.0+ Includes NumPy    |
| Ubuntu 22.04 (Built-in) | 3.10.4                  |
| Microsoft Store      | Latest Official Version |

???+ warning "Note"
    This table is valid as of the time of writing (2025/01/15); it is recommended to verify with the relevant platforms.

Currently, domestic mirror caches for **source code** are mainly [Beijing Jiaotong University Free and Open Source Software Mirror](https://mirror.bjtu.edu.cn/python/) and [Huawei Open Source Mirror](https://repo.huaweicloud.com/python/), where you can try to download Python installation files.

## Installing Third-Party Libraries Using `pip`

Python's vitality largely comes from its rich collection of third-party libraries. "Using libraries" is a routine operation when writing practical programs, and `pip` is the preferred program for installing third-party libraries. Since Python 3.4, the Python binary installer includes it by default.

Third-party libraries in `pip` are mainly stored on the [Python Package Index (PyPI)](https://pypi.org/), and users can also specify other hosting platforms for third-party libraries. For usage methods, you can refer to [pypi mirror usage help - Tsinghua University Open Source Software Mirror](https://mirrors.tuna.tsinghua.edu.cn/help/pypi/) and other help guides. You can obtain more PyPI mirror sources on [MirrorZ](https://mirrorz.org/list/pypi).

???+ info "Install a package using the Tsinghua University Open Source Mirror"
    ```sh
    pip install -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple <some-package>
    ```

## Basic Syntax

Python's syntax is concise and easy to understand, and there are many official and third-party documents and tutorials. Here, we only introduce some language features that are more practical for OIers. You can learn more about Python tutorials on pages such as [Python Documentation](https://docs.python.org/zh-cn/3/) and [Python Wiki](https://wiki.python.org/moin/).

### Comments

Comments do not affect code execution but can make the code easier to understand and use.

```python
# Comments start with #

"""
Multi-line strings use triple quotes
(either three single quotes or three double quotes)
and are also commonly used for docstrings/comments
"""
```

Comments do not affect code execution. We encourage adding comments to make the code easier to understand and use.

### Basic Data Types

#### Everything is an Object

In Python, you do not need to declare variable names and their types in advance; you can create variables of various types simply by assigning values:

```pycon
>>> x = -3  # No semicolon needed at the end of statements
>>> x
-3
>>> f = 3.1415926535897932384626; f  # You can add semicolons, but this saves a line
3.141592653589793
>>> s1 = "O"
>>> s1  # Single and double quotes are equivalent in Python
'O'
>>> b = 'A' == 65  # 'A' and 65 are different types, so they are not equal
>>> b  # True and False are capitalized
False
>>> True + 1 == 2 and not False != 0  # Expressions in Python mostly use words, but symbols are supported
True
```

However, this does not mean that Python lacks the concept of types. In fact, the interpreter automatically infers the variable type based on the assignment or operation. You can use the built-in function `type()` to view the types of these variables:

```pycon
>>> type(x)
<class 'int'>
>>> type(f)
<class 'float'>
>>> type(s1)  # Do not name variables 'str', or the str object will be shadowed
<class 'str'>
>>> type(b)
<class 'bool'>
```

???+ note "What are [**Built-in Functions**](https://docs.python.org/zh-cn/3/library/functions.html)?"
    In C/C++, many common functions are scattered across different header files, but the Python interpreter has many practical and general-purpose functions built-in. You can use them directly without needing to worry about their existence. However, the names of these built-in functions are mostly common words, so you need to be careful to avoid naming your variables the same, otherwise, strange results may occur.

As we can see, Python has built-in integer, float, string, and boolean types, which can be compared to `int`, `float`, `string`, and `bool` in C++. However, there are some obvious differences, such as the lack of a `char` character type and no `double` type (though `float` actually corresponds to double precision in C). If you need more precise floating-point arithmetic, you can use the [decimal](https://docs.python.org/zh-cn/3/library/decimal.html) module in the standard library. If you need to use complex numbers, Python also has a built-in `complex` type (which also means it is best not to name your variables `complex`).
It can be seen that these types all start with `class`, which is the key difference between Python and C++. All data in a Python program is represented by objects or relationships between objects; functions are objects, and types themselves are also objects:

```pycon
>>> type(int)
<class 'type'>
>>> type(pow)  # Built-in function for exponentiation, covered later
<class 'builtin_function_or_method'>
>>> type(type)  # type() is also a built-in function, but special; check documentation if interested
<class 'type'>
```

You might find these concepts difficult to understand and useless for now, so we won't go deeper for the moment. In the examples later, you might gradually realize that Python's objects provide powerful methods. When programming, we should prioritize operations centered around objects rather than processes, which will make our code appear more compact and clear.

#### Numerical Operations

Some say you can treat the Python installed on your system as a multi-purpose calculator, and this is true.
In interactive mode, you can input an expression after the prompt `>>>` and use operators `+`, `-`, `*`, `/`, `%` to perform arithmetic on numbers just like in most other languages (such as C++). You can also use `()` for grouping according to the associative law. Readers can experiment on their own; here we only show the parts that differ significantly from C++:

```pycon
>>> 5.0 * 6  # Floating-point operations result in floats
30.0
>>> 15 / 3  # Unlike C/C++, division always returns a float
5.0
>>> 5 / 100000  # Large numbers are displayed in scientific notation
5e-05
>>> 5 // 3 # Integer (floor) division returns an integer type
1
>>> -5 // 3 # Follows floor division rules, unlike C/C++
-2
>>> 5 % 3 # Modulo
2
>>> -5 % 3 # Modulo of negative numbers is always non-negative, unlike C/C++, but satisfies (a//b)*b+(a%b)==a
1
>>> x = abs(-1e4)  # Built-in function for absolute value
>>> x += 1  # No increment/decrement operators
>>> x  # Scientific notation defaults to float
10001.0
```

In the practice above, you can find that division (`/`) always returns a floating-point type (in Python 2, it returns an integer). If you need an integer or a floor-division result, you can use integer division (`//`). Similarly, you can use the modulo operator (`%`) to calculate the remainder just like in C++, and the form of scientific notation is the same.

Specifically, Python uses `**` for exponentiation and also provides an efficient implementation of [Binary Exponentiation](../math/binary-exponentiation.md) through the built-in `pow(a, b, mod)`.

```pycon
>>> 3 ** 4 # Power operation
81
>>> 2 ** 512
134078079299425970995740249982058461274793658205923933777235614437217640300735\
46976801874298166903427690031858186486050853753882811946569946433649006084096
>>> pow(2, 512, int(1e4)) # Fast implementation of 2**512 % 10000; 1e4 is float, so convert to int
4096
>>> 2048 ** 2048 # Try large integers in IDLE?
>>> 0.1 + 0.1 + 0.1 - 0.3 == 0.  # Like C/C++, avoid direct equality checks for floats
False
```

#### Data Type Checking

You can use `type(object)` to get the variable type. For example, the values of `type(8)` and `type('a')` are `<class 'int'>` and `<class 'str'>` respectively.

#### [Basic Input and Output](https://docs.python.org/zh-cn/3/tutorial/inputoutput.html)

Input and output in Python are mainly completed through the built-in functions `input()` and `print()`. The usage of `print()` is very intuitive:

```pycon
>>> a = [1,2,3]; print(a[-1])  # print() adds a newline by default
3
>>> print(ans[0], ans[1])  # Can output multiple variables, separated by spaces by default
1 2
>>> print(a[0], a[1], end='')  # Set end='' to prevent newline
1 2>>>
>>> print(a[0], a[1], sep=', ')  # Set sep=', ' to change the separator
1, 2
>>> print(str(a[0]) + ', ' + str(a[1]))  # Same output, but manually concatenated into a single string
```

The behavior of the `input()` function is similar to `getline()` in C++, which reads an entire line as a string without a newline character at the end.

```pycon
>>> s = input('Enter a sequence of numbers: '); s  # Pass a string to input() as a prompt for debugging
Enter a sequence of numbers: 1 2 3 4 5 6
'1 2 3 4 5 6'
```

#### Strings

Python 3 provides a powerful string type based on [Unicode](https://docs.python.org/zh-cn/3/howto/unicode.html#unicode-howto), which is similar to `string` in C++. Some concepts like escape characters are also the same. In addition to concatenation with the plus sign and index access, it also supports string repetition with the multiplication operator `*` and the `in` operator.

```pycon
>>> s1 = "O"  # Both single and double quotes can wrap strings, sometimes saving escape characters
>>> s1 += 'I-Wiki'  # Use double quotes for consistency with C++
>>> 'OI' in s1  # Convenient for substring detection
True
>>> len(s1)  # Similar to C++ s.length(), but more general
7
>>> s2 = """ Thanks for reading
... Welcome to contribute!
"""   # Triple-quoted strings can span multiple lines
>>> s1 + s2 
'OI-Wiki Thanks for reading\nWelcome to contribute!'
>>> print(s1 + s2)  # Using print() to output the string
OI-Wiki Thanks for reading
Welcome to contribute!
>>> s2[2] * 2 + s2[3] + s2[-1]  # Negative indices count from the right; adding len(s) acts like a modulo n ring
'Thank you!'
>>> s1[0] = 'o'  # str is immutable and cannot be modified in-place; += creates a new object
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
TypeError: 'str' object does not support item assignment
```

Python supports various composite data types that can combine different values together. The most commonly used is `list`, where the type is a group of values marked by square brackets and separated by commas. For example, `[1, 2, 3]` and `['a','b','c']` are both lists.

In addition to indexing, strings also support *slicing*. Its design is very ingenious, with the format `s[left-closed index:right-open index:step]`:

```pycon
>>> s = 'OI-Wiki Thanks for reading\nWelcome to contribute!'
>>> s[:8]  # Omitting the start index starts from the beginning
'OI-Wiki '
>>> s[8:14]  # The beauty of half-open intervals: length is 14-8=6, and it connects seamlessly
'Thanks for reading'
>>> s[-4:]  # Omitting the end index goes to the end
'to contribute!'
>>> s[8:14:2]  # Step size of 2
'Tnk o ed'
>>> s[::-1]  # A step of -1 reverses the string
'!etubirtnoc ot emocleW\ngnidaer rof sknahT ikiW-IO'
>>> s  # The original string remains unchanged
'OI-Wiki Thanks for reading\nWelcome to contribute!'
```

In the latest Python 3 versions, strings are encoded in Unicode, which means Python strings support multiple languages. [^ref2] In Python, you can use the built-in function `ord()` to convert a Unicode character into its corresponding Unicode code, and the reverse conversion uses the built-in function `chr()`. In C/C++, the `char` type can also be converted to and from its corresponding ASCII code.

If you want to convert a number into its corresponding string, you can use the built-in function `str()`. Conversely, you can use `int()` and `float()`. You can compare this to type casting in C/C++, but the parentheses are not added to the type but are part of the function enclosing the parameters.

Python's string type provides many powerful methods, including calculating the index and frequency of a character, converting case, etc. We will not list them all here; it is strongly recommended to check the [official documentation](https://docs.python.org/zh-cn/3/library/stdtypes.html#text-sequence-type-str) to familiarize yourself with common methods. When encountering string operations, you should first consider using these methods rather than doing it yourself.

### Creating Arrays

Students transitioning from C++ might be unfamiliar with how to create arrays in Python. Here, we introduce the syntax for creating "arrays." It must be emphasized that what we are actually introducing are several [sequence types](https://docs.python.org/zh-cn/3/library/stdtypes.html#iterator-types), which are fundamentally different from C arrays and are closer to `vector` in C++.

#### Using `list`

A list (`list`) is arguably the most commonly used and powerful sequence type in Python. Lists can store elements of any type, including nested lists, which aligns with the definition of a "generalized list" in data structures. Please note not to confuse this with the doubly linked list [`list`](./csl/sequence-container.md#list) in the C++ STL; therefore, this article will use "list" rather than `list` to avoid misunderstanding.

```pycon
>>> []  # Create an empty list; note the use of square brackets
[]
>>> nums = [0, 1, 2, 3, 5, 8, 13]; nums  # Initialize a list; the entire list can be printed directly
[0, 1, 2, 3, 5, 8, 13]
>>> nums[0] = 1; nums  # Supports index access and element modification
[1, 1, 2, 3, 5, 8, 13]
>>> nums.append(nums[-2]+nums[-1]); nums  # append() is like vector's push_back(), returns nothing
[1, 1, 2, 3, 5, 8, 13, 21]
>>> nums.pop()  # Pop and return the last element; can be used as a stack; index can be specified
21
>>> nums.insert(0, 1); nums  # Same as vector's insert(position, val)
[1, 1, 1, 2, 3, 5, 8, 13]
>>> nums.remove(1); nums  # Remove by value (first occurrence only); raises error if not found
[1, 1, 2, 3, 5, 8, 13]
>>> len(nums)  # Get list length; similar to vector's size(), but len() is a built-in function
7
>>> nums.reverse(); nums  # In-place reversal
[13, 8, 5, 3, 2, 1, 1]
>>> sorted(nums)  # Get a sorted list
[1, 1, 2, 3, 5, 8, 13]
>>> nums  # The original list remains unsorted
[13, 8, 5, 3, 2, 1, 1]
>>> nums.sort(); nums  # In-place sort; can specify key as sorting criteria
[1, 1, 2, 3, 5, 8, 13]
>>> nums.count(1)  # Similar to std::count()
2
>>> nums.index(1)  # Return index of the first occurrence; raises error if not found
0
>>> nums.clear(); nums  # Same as vector's clear()
```

The example above demonstrates the similarities between lists and `vector`. Common operations in `vector` generally have corresponding methods in lists. However, some functions like `len()` and `sorted()` appear as built-in functions, while functions from the STL algorithms like `find()`, `count()`, `max_element()`, `sort()`, and `reverse()` become methods of the object in Python. You need to distinguish between them when using them. For more methods, please refer to the official documentation's [List Details](https://docs.python.org/zh-cn/3/tutorial/datastructures.html#more-on-lists). Below, we demonstrate some powerful features of lists as Python's basic sequence type:

Python supports various composite data types that can group different values together. The most common is `list`, which is a set of values marked by square brackets and separated by commas. For example, `[1, 2, 3]` and `['a', 'b', 'c']` are both lists.

```pycon
>>> lst = [1, '1'] + ["2", 3.0]  # Adding lists creates a new list
>>> lst  # Storing different types is possible, but not recommended
[1, '1', '2', 3.0]
>>> 3 in lst  # Practical membership test; strings also support this and substring detection
True
>>> [1, '1'] in lst  # Only supports single member detection, not "subsequences"
False
>>> lst[1:3] = [2, 3]; lst  # Slice assignment modifies the original list
[1, 2, 3, 3.0]
>>> lst[::-1]  # Get a new reversed list
[3.0, 3, 2, 1]
>>> lst *= 2; lst  # Multiplication for concatenation
[1, 2, 3, 3.0, 1, 2, 3, 3.0]
>>> del lst[4:]; lst  # Can also use lst[4:] = []; del works for more than just sequence elements
[1, 2, 3, 3.0]
```

The example above shows some common operations for lists as sequences. It can be seen that many operations, such as slicing, are similar to those for strings. However, strings are "immutable sequences" while lists are "mutable sequences," so you can flexibly modify lists through slicing. In C/C++, we often process character arrays using loops. Below, we demonstrate how to use ["List Comprehensions"](https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions) to convert between strings and lists:

```pycon
>>> # Create an integer array in [65, 70); range is a type, half-open interval, step is optional
>>> nums = list(range(65,70))  # Remember to wrap range in list()
[65, 66, 67, 68, 69]
>>> lst = [chr(x) for x in nums]  # Typical list comprehension structure: [exp for var in iterable if cond]
>>> lst  # The previous two lines can be combined into [chr(x) for x in range(65,70)]
['A', 'B', 'C', 'D', 'E']
>>> s = ''.join(lst); s # Join list elements into a new string using an empty string ''
'ABCDE'
>> list(s)  # Generate a list of characters from a string
['A', 'B', 'C', 'D', 'E']
>>> # If you don't know s.lower(), you might write this redundant expression
>>> ''.join([chr(ord(ch) - 65 + 97) for ch in s if ch >= 'A' and ch <= 'Z'])  
'abcde'
```

Below, we demonstrate some scenarios more common in OI, such as two-dimensional "arrays":

```pycon
>>> vis = [[0] * 3] * 3  # Create a 3x3 array of zeros
>>> vis 
[[0, 0, 0], [0, 0, 0], [0, 0, 0]]
>>> vis[0][0] = 1; vis  # Why were other rows modified?
[[1, 0, 0], [1, 0, 0], [1, 0, 0]]
>>> # Look at 1D list assignment first
>>> a1 = [0, 0, 0]; a2 = a1; a3 = a1[:]  # Lists can be assigned to new variables directly
>>> a1[0] = 1; a1  # Modifying list a1 seems normal
[1, 0, 0]
>>> a2  # Why was a2 also changed?
[1, 0, 0]
>>> a3  # a3 remains unchanged
[0, 0, 0]
>>> id(a1) == id(a2) and id(a1) != id(a3)  # Built-in id() gives the object's identity; analogous to an address
True
>>> vis2 = vis[:]  # Copy a 2D list
>>> vis[0][1] = 2; vis  # vis will be modified in bulk
>>> [[1, 2, 0], [1, 2, 0], [1, 2, 0]]
>>> vis2  # But was vis2 modified despite being a slice copy?
>>> [[1, 2, 0], [1, 2, 0], [1, 2, 0]]
>>> id(vis) != id(vis2)  # vis and vis2 are not the same object
True
>>> # vis2 is not a reference to vis, but its rows point to the same objects
>>> [id(vis[i]) == id(vis2[i]) for i in range(3)]
[True, True, True]
>>> # Re-examining the 2D list
>>> [id(x) for x in vis]  # The numbers may differ, but the three values are identical, meaning they are the same object
[139760373248192, 139760373248192, 139760373248192]
```

It is important to note that assignment in Python only passes references and does not create new values. You can create variables of different types and assign them to new variables; verification will show that their identity values are the same. However, until now, we have only introduced the list as a mutable type. When assigning new values to immutable types like numbers or strings, new objects are actually created, so the two variables do not interfere with each other. But since lists are mutable types, modifying an element of one list will also modify another list if they point to the same object. Creating a two-dimensional array is a similar situation. In the example, using multiplication to create a two-dimensional list is equivalent to repeating the one-dimensional list `[0]*3` three times, so operations involving one of the lists will affect the other two simultaneously. When assigning a two-dimensional list to other variables, even if you use slice copying, it is only a "shallow copy," and the elements within still point to the same objects. To solve this problem, you need to use [`deepcopy`](https://docs.python.org/3/library/copy.html) from the standard library, or try to avoid assigning the entire two-dimensional list. Fortunately, avoiding the creation of duplicate lists when creating two-dimensional lists is quite simple; just use "list comprehensions":

```pycon
>>> vis1 = [[0] * 3 for _ in range(3)]  # Using _ for unused loop variables is a convention
>>> # In REPL, _ refers to the last result, so double underscores can be used
>>> vis1
[[0, 0, 0], [0, 0, 0], [0, 0, 0]]
>>> [id(x) for x in vis1]  # The numbers may differ, but the three values are distinct, meaning they are different objects
[139685508981248, 139685508981568, 139685508981184]
>>> vis1[0][0] = 1
[[1, 0, 0], [0, 0, 0], [0, 0, 0]]
>>> a2[0][0] = 10  # Access and assign 2D array elements
```

We introduced list comprehensions before explaining loops because Python is a highly dynamic interpreted language, and its program execution has significant overhead. In particular, **for loops in Python run extremely slowly**. Therefore, to achieve high performance in Python, try to use list comprehensions or built-in functions like `filter` and `map` to operate on the entire sequence to avoid loops. Of course, this still depends on the specific problem.

#### Using NumPy

??? note "What is NumPy"
    [NumPy](https://numpy.org/) is a famous Python scientific computing library that provides high-performance numerical and matrix operations. When testing algorithm prototypes, you can use NumPy to avoid writing sorting or extremum-finding algorithms from scratch. NumPy's core data structure is `ndarray`, or n-dimensional array, which is stored contiguously in memory and has a fixed length. Furthermore, the core of NumPy is written in C, making it highly efficient. However, note that it is not part of the standard library. You can install it using `pip install numpy`, but it is not guaranteed to be available in the OI competition environment (see [Python versions provided by some platforms](#python-versions-provided-by-some-platforms) at the beginning of the article).

The following code introduces how to create and access multi-dimensional arrays using NumPy.

```pycon
>>> import numpy as np  # Search for the meaning and usage of import
>>> np.empty(3) # Create an empty array of size 3; not initialized to 0
array([0.00000000e+000, 0.00000000e+000, 2.01191014e+180])
>>> np.zeros((3, 3)) # Create a 3x3 array initialized to 0
array([[0., 0., 0.],
       [0., 0., 0.],
       [0., 0., 0.]])
>>> a1 = np.zeros((3, 3), dtype=int) # Create a 3x3 integer array
>>> a1[0][0] = 1 # Access and assignment
>>> a1[0, 0] = 1 # More friendly syntax
>>> a1.shape # Array shape
(3, 3)

>>> a1[:2, :2] # Sub-matrix of first two rows and columns, no copy
array([[1, 0],
       [0, 0]])

>>> a1[:, [0, 2]] # Get columns 1 and 3, no copy
array([[1, 0],
       [0, 0],
       [0, 0]])
>>> np.max(a1) # Get array maximum
1
>>> a1.flatten() # Flatten the array
array([1, 0, 0, 0, 0, 0, 0, 0, 0])

>>> np.sort(a1, axis = 1) # Sort array along rows, returns result
array([[0, 0, 1],
       [0, 0, 0],
       [0, 0, 0]])
>>> a1.sort(axis = 1) # In-place sort along rows
```

#### Using `array`

[`array`](https://docs.python.org/zh-cn/3/library/array.html) is an efficient numerical array provided by the Python standard library. It can compactly represent arrays of basic type values, but it does not support nested arrays, and it is rarely seen in use. We mention it here only in passing.

Unless otherwise specified, "array" in the following text generally refers to "list."

### [Input and Output](https://docs.python.org/zh-cn/3/tutorial/inputoutput.html)

Input and output in Python are mainly completed through the built-in functions `input()` and `print()`. We have already introduced them previously; here we introduce advanced usage.

#### Formatted Output

In competitive programming, usually only basic numerical and string output is involved, so `print()` is basically sufficient. Only when dealing with the number of decimal places for floating-point numbers do you need to use formatted string output. There are three methods for formatting. The first and oldest method is to use the `printf()`-style `%` operator; another is to use the [`format` function](https://docs.python.org/zh-cn/3/library/string.html#formatstrings); the third is the [f-string](https://docs.python.org/zh-cn/3/tutorial/inputoutput.html#formatted-string-literals) added in Python 3.6, which is the most concise, but it is not guaranteed that the Python version in the competition hall will be new enough. For detailed and rich explanations, you can refer to [this webpage](https://www.python-course.eu/python3_formatted_output.php). Although the `format()` method is recommended, to get an experience close to C, we only demonstrate the old-fashioned method similar to `printf()` below:

```pycon
>>> pi = 3.1415926; print('%.4f' % pi)   # Format: %[flags][width][.precision]type
3.1416
>>> '%.4f - %8f = %d' % (pi, 0.1416, 3)  # Multiple arguments on the right are enclosed in (), which is a "tuple"
'3.1416 - 0.141600 = 3'
```

#### `split()` Function

The behavior of the `input()` function is similar to `getline()` in C++, which reads an entire line as a string without a newline character at the end. However, in competitive programming, a common input form is to input multiple numerical values on one line. Therefore, you need to use the string's `split()` method combined with list comprehensions to obtain a list containing numerical types. Below, we take the example of inputting $n$ numbers and calculating their average to demonstrate how to read an "array":

```pycon
>>> s = input('Enter a sequence of numbers: '); s  # Pass a string to input() as a prompt for debugging
Enter a sequence of numbers: 1 2 3 4 5 6
'1 2 3 4 5 6'
>>> a = s.split(); a
['1', '2', '3', '4', '5', '6']
>>> a = [int(x) for x in a]; a
[1, 2, 3, 4, 5, 6]
>>> # The input process can be written in one line: a = [int(x) for x in input().split()]
>>> sum(a) / len(a)  # sum() is a built-in function
3.5
```

Sometimes problems input a fixed number of values per line, such as the start point, end point, and weight of an edge. If you only use the method mentioned above, you would have to read the array every time and assign values based on indices. In this case, you can use Python's "unpacking" feature to assign multiple variables at once:

```pycon
>>> u, v, w = [int(x) for x in input().split()]
1 2 4
>>> print(u,v,w)
1 2 4
```

Problems often involve inputting $N$ lines. Although we have not yet covered basic loop statements, Python's powerful sequence operations can handle multi-line input without using loops. Below, assume we read the start point, end point, and weight of each edge into three separate arrays:

```pycon
>>> N = 4; mat = [[int(x) for x in input().split()] for i in range(N)]
1 3 3 
1 4 1 
2 3 4 
3 4 1 
>>> mat  # Read 2D array row by row
[[1, 3, 3], [1, 4, 1], [2, 3, 4], [3, 4, 1]]
>>> u, v, w = map(list, zip(*mat))   
# * unpacks mat into multiple inner lists
# zip() aggregates corresponding elements from lists into tuples, returning an iterator
# map(list, iterable) converts elements (tuples) into lists
>>> print(u, v, w)  # Unpack the iterator from map() and assign to u, v, w
[1, 1, 2, 3] [3, 4, 3, 4] [3, 1, 4, 1]
```

The program above is actually equivalent to first reading an $N \times 3$ matrix and then transposing it into a $3 \times N$ matrix, which means the outer list contains 3 nested lists. Finally, the 3 lists representing the start points, end points, and weights are assigned to $u, v, w$ respectively. The built-in function [`zip()`](https://docs.python.org/zh-cn/3/library/functions.html#zip) can concatenate corresponding elements from multiple sequences of equal length into "tuples," resulting in a new sequence. `map()` is actually an operation from functional programming; it applies a given function to the elements of the sequence produced by `zip()`. Here, `list()` is used to convert the tuples into lists. You can practice using `*` and [`zip()`](https://docs.python.org/zh-cn/3/library/functions.html#zip), [`map()`](https://docs.python.org/zh-cn/3/library/functions.html#map) on your own to understand their meanings. Note that in Python 3, `zip()` and `map()` no longer return lists but iterators. We will not explain the differences between them here for now; you can consider that an iterator can produce the individual elements of a list, and wrapping an iterator with `list()` can generate a list.

#### [File Reading and Writing](https://docs.python.org/3/reference/compound_stmts.html#the-with-statement)

The Python built-in function [`open()`](https://docs.python.org/zh-cn/3/library/functions.html#open) is used for file reading and writing. To prevent files from not being closed properly due to errors during reading or writing, we only introduce the safe reading and writing method using the [`with`](https://docs.python.org/3/reference/compound_stmts.html#the-with-statement) statement:

```python
a = []
with open("in.txt") as f:
    N = int(f.readline())  # Read N from the first line
    a[len(a) :] = [[int(x) for x in f.readline().split()] for i in range(N)]

with open("out.txt", "w") as f:
    f.write("1\n")
```

There are many functions for file reading and writing, each suitable for different scenarios. Since OI competitions do not yet support the use of Python for file I/O, we omit them here.

### [Control Flow](https://docs.python.org/zh-cn/3/tutorial/controlflow.html)

Although we have learned many features of Python, the code we have shown so far consists of single-line statements, which masks a significant difference in coding style between Python and C: First, Python uses indentation instead of `{}` to represent block structures; if indentation is not aligned, it will throw an error, and mixing tabs and spaces will also cause an error. Second, the start of a block structure, such as the end of an `if` or `for` statement line, must have a colon `:`. This helps with code readability, but you might miss the freedom of C, as manually aligning code after copy-pasting due to lost indentation can be annoying.

#### Loop Structures

List comprehensions can efficiently perform batch operations in a single line, but sometimes they can feel overly contrived when used just to save lines. In many scenarios, you still need to use loop structures. Let's take reading multi-line data as an example to show how loops are written in Python:

```python
# Note: we are no longer using REPL; please copy multi-line data yourself
u, v, w = ([] for i in range(3))  # Multiple variable assignment
for i in range(4):  # Assuming 4 lines of input
    _u, _v, _w = [int(x) for x in input().split()]
    u.append(_u), v.append(_v), w.append(_w)
    # Cannot perform operations like cin >> u[i] >> v[i] >> w[i] as it exceeds list length
    # You could initialize a list of size MAXN with zeros, but track the real length
print(u, v, w)
```

It is important to note that the `for` loop in Python differs significantly from that in C/C++. Its function is similar to the ["range-based for loop"](./new.md#range-based-for-loop) introduced in C++11, which essentially iterates over elements in a sequence. For example, to iterate through array indices, you need to iterate over `range(len(lst))` rather than defining explicit start and end conditions, so it is not as flexible as in C/C++.

The following uses a `while` loop to demonstrate how to handle input with an unknown number of lines:

```python
u, v, w = [], [], []  # Multiple variable assignment, same as above
s = input()  # Note: assignment statements cannot be used in conditional expressions in Python
while s:  # Cannot do while(!scanf()) like in C
    # Use slice concatenation to avoid append(); note nested list comprehension
    u[len(u) :], v[len(v) :], w[len(w) :] = [[int(x)] for x in s.split()]
    s = input()
# Python 3.8+ walrus operator saves two lines, but may not be supported in exams
while s := input():
    u[len(u) :], v[len(v) :], w[len(w) :] = [[int(x)] for x in s.split()]
print(u, v, w)
```

#### Selection Structures

Similar to C/C++, some formal differences are shown in the example below. Additionally, note that assignment operators are not allowed in conditional expressions (though `:=` is available in Python 3.8+), and there is [no switch statement](https://docs.python.org/zh-cn/3/faq/design.html#why-isn-t-there-a-switch-or-case-statement-in-python).

```python
# No parentheses around conditional expressions
if 4 >= 3 > 2 and 3 != 5 == 5 != 7:
    print("Relational operators can be chained")
    x = None or [] or -2
    print("&&  ||  !", "AND  OR  NOT", "and or not", sep="\n")
    print("Using and/or wisely saves lines")
    if not x:
        print("Negative numbers are also True; this line is skipped")
    elif x & 1:
        print("Use elif instead of else if\n" "Bitwise ops are like C; even & 1 == 0, so this is skipped")
    else:
        print("Ternary operator exists too") if x else print("Watch the syntax")
```

#### Exception Handling

Although C++ has [try blocks](https://zh.cppreference.com/w/cpp/language/try_catch) for exception handling, they are generally never used in competitive programming. In Python, the [EAFP](https://docs.python.org/zh-cn/3/glossary.html#term-eafp) style is common, so code may frequently use [`try-except`](https://docs.python.org/zh-cn/3/reference/compound_stmts.html#the-try-statement) statements. We will use this later when introducing the `dict` structure; here is an example:

```python
s = "OI-wiki"
pat = "NOIP"
x = s.find(pat)  # find() returns -1 if not found
try:
    y = s.index(pat)  # index() raises an error if not found
    print(y)  # This line is skipped
except ValueError:
    print("Not found")
    try:
        print(y)  # y is not defined here, so it will raise an error
    except NameError as e:
        print("Cannot print y")
        print("Reason:", e)
```

### Built-in Containers

Python has many powerful built-in container types. Only by mastering their usage and understanding their characteristics can you truly make Python useful in competitive programming. In addition to the `list` (already introduced in detail), there are `tuple` (tuple), [`dict`](https://docs.python.org/zh-cn/3/library/stdtypes.html#mapping-types-dict) (dictionary), and `set` (set).

A tuple can be simply understood as an immutable list. However, pay attention to the implication of "immutable": if an element in a tuple is a mutable type, such as a list, you can still modify the values within that list. The tuple stores a reference to the list, so the tuple itself has not changed. The advantages of tuples are lower overhead and being "[hashable](https://docs.python.org/zh-cn/3/glossary.html)", the latter of which is very useful when creating dictionaries and sets.

```python
tup = tuple([[1, 2], 4])  # Create a tuple from a list
# Equivalent to tup = ([1,2], 4)
tup[0].append(3)
print(tup)
a, b = 0, "I-Wiki"  # Multiple variable assignment is actually tuple unpacking
print(id(a), id(b))
b, a = a, b
print(id(a), id(b))  # You should see the id values of a and b have swapped
# This shows variables are names; assignment just makes them point to objects
```

A dictionary is like the [`map`](./csl/associative-container.md#map) in C++ STL (please distinguish it from the built-in Python function [`map()`](https://docs.python.org/zh-cn/3/library/functions.html#map)) and is used to store key-value pairs. Its form is similar to [JSON](https://docs.python.org/3/library/json.html), but in JSON, keys must be strings enclosed in double quotes, whereas dictionaries are more flexible and powerful; any hashable object can be used as a dictionary key. Note that the characteristics of dictionaries have changed significantly after several Python version updates, including the order of elements; please explore this on your own.

```python
dic = {"key": "value"}  # Basic form
dic = {chr(i): i for i in range(65, 91)}  # Mapping uppercase letters to ASCII codes; watch the punctuation
dic = dict(zip([chr(i) for i in range(65, 91)], range(65, 91)))  # Same effect as above
dic = {dic[k]: k for k in dic}  # Reverse key-value pairs; for k in dic iterates over keys
dic = {v: k for k, v in dic.items()}  # Same as above; dic.items() stores key-value pairs as tuples
dic = {
    k: v for k, v in sorted(dic.items(), key=lambda x: -x[1])
}  # Sort dictionary by value using a lambda expression

print(dic["A"])  # Return item with key 'A' in dic; value is 65
dic["a"] = 97  # Set d[key] to value; inserts if key doesn't exist
if "b" in dic:  # LBYL (Look Before You Leap) style
    print(dic["b"])  # Check first, as missing keys cause errors
else:
    dic["b"] = 98

# Classic scenario: counting occurrences
# New keys don't exist in the original dictionary, need extra handling
try:  # EAFP (Easier to Ask for Forgiveness than Permission) style
    cnter[key] += 1
except KeyError:
    cnter[key] = 1
```

A set is like the [`set`](./csl/associative-container.md#set) in C++ STL; it does not store duplicate elements and can be viewed as a dictionary that only stores keys. Note that both sets and dictionaries are enclosed in `{}`, but using `{}` alone creates an empty dictionary rather than an empty set; examples are omitted here.

### Writing Functions

In Python, you do not need to specify parameter types or return types when defining functions, which effectively reduces the amount of code for OI contestants.

```python
def add(a, b):
    return a + b  # Advantage of dynamic typing: a and b can also be strings


def add_no_swap(a, b):
    print("in func #1:", id(a), id(b))
    a += b
    b, a = a, b
    print("in func #2:", id(a), id(b)) # a, b have been swapped
    return a, b  # Returning multiple values is actually returning a tuple, which can be unpacked


lst1 = [1, 2]
lst2 = [3, 4]
print("outside func #1:", id(lst1), id(lst2))
add_no_swap(lst1, lst2)
# lst1 and lst2 are not swapped outside the function
print("outside func #2:", id(lst1), id(lst2))
# But the values have indeed changed
print(lst1, lst2)
```

#### Default Arguments

Python function parameters are very flexible, supporting keyword arguments, variable arguments, etc. However, these features are not very useful in competitive programming. Here we only introduce default arguments, as C++ also has them, and using them in Python can easily lead to pitfalls. For example, consider the following code:

```python
def append_to(element, to=[]):
    to.append(element)
    return to


lst1 = append_to(12)
lst2 = append_to(42)
print(lst1, lst2)

# You might expect [12] [42]
# But the result is [12, 42] [12, 42]
```

The result above occurs because the value of a default argument is assigned only once when the function is defined. For mutable objects (such as lists, dictionaries, and sets), all calls share the same object. `lst1` and `lst2` actually point to the same default list object in memory. Therefore, after the second call, the content of this shared list is modified to `[12, 42]`. Thus, the value of a function's default argument should be set to an immutable object; using `None` as a placeholder is a best practice:

```python
def append_to(element, to=None):
    if to is None:
        to = []
    to.append(element)
    return to


lst1 = append_to(12)
lst2 = append_to(42)
print(lst1, lst2)

# Result is [12] [42]
```

#### Type Hinting

Python is a dynamically typed language that handles types in a flexible but implicit way. The interpreter only checks if types are correct at runtime and allows changing variable types during execution. As the saying goes, "Dynamic typing is fun until you have to refactor code." Some errors in the program may only be exposed at runtime:

```pycon
>>> if False:
...     1 + "two"  # This line never runs, so no TypeError is raised
... else:
...     1 + 2
...
3

>>> 1 + "two"  # Now this is type checked, and a TypeError is raised
TypeError: unsupported operand type(s) for +: 'int' and 'str'
```

Python 3.5 introduced type hinting, allowing you to set types for function parameters and return values. However, these serve only as hints and have no actual restrictive effect. They require static analysis tools to exclude such errors (e.g., [PyCharm](https://www.jetbrains.com/pycharm/) and [Mypy](http://mypy-lang.org/)), so they seem somewhat redundant. For OIers, it is enough to just know about them; you can set type hints for function parameters and return values as follows:

```python
def headline(
    text,  # type: str
    width=80,  # type: int
    fill_char="-",  # type: str
):  # type: (...) -> str
    return f"{text.title()}".center(width, fill_char)


print(headline("type comments work", width=40))
```

In addition to function parameters, variables can also be type-hinted. You can use `__annotations__` to view all type hints in a function. Variable type hinting gives Python some characteristics of a static language, namely the separation of declaration and assignment:

```pycon
>>> nothing: str
>>> nothing
NameError: name 'nothing' is not defined

>>> __annotations__
{'nothing': <class 'str'>}
```

## Decorators

A decorator is a function that takes a function or method as its only argument and returns a new function or method that integrates the decorated function or method with some additional functionality. In short, you can add functionality to a function without modifying its code. For related knowledge, you can refer to the [official documentation](https://docs.python.org/3/glossary.html#term-decorator).

Some decorators are very practical in competitions, such as [`lru_cache`](https://docs.python.org/3/library/functools.html#functools.lru_cache), which can automatically add memoization capabilities to functions, making it very useful in recursive algorithms:

`@lru_cache(maxsize=128,typed=False)`

- It takes two parameters: `maxsize` and `typed`. If not provided, `maxsize` defaults to 128 and `typed` defaults to `False`.
- The `maxsize` parameter represents the capacity of the LRU cache, i.e., the maximum number of results the decorated method can cache. If the value is 128, the decorated method can cache up to 128 return results; if `maxsize` is set to `None`, it means an unlimited number of results can be cached.
- If `typed` is set to `True`, function arguments of different types will be cached separately. For example, `f(3)` and `f(3.0)` will be cached twice.

The following is an example of using `lru_cache` to optimize the calculation of the Fibonacci sequence:

```python
from functools import lru_cache


@lru_cache(maxsize=None)
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
```

## Common Built-in Libraries

Here are some built-in libraries that might be useful for writing algorithms. For specific usage, you can search for them or read the [official documentation](https://docs.python.org/3/library/index.html).

| Library Name | Purpose |
| :--- | :--- |
| [`array`](https://docs.python.org/3/library/array.html) | Fixed-size arrays |
| [`argparse`](https://docs.python.org/3/library/argparse.html) | Command-line argument parsing |
| [`bisect`](https://docs.python.org/3/library/bisect.html) | Binary search |
| [`collections`](https://docs.python.org/3/library/collections.html) | Ordered dictionaries, deques, and other data structures |
| [`fractions`](https://docs.python.org/3/library/fractions.html) | Rational numbers |
| [`heapq`](https://docs.python.org/3/library/heapq.html) | Heap-based priority queues |
| [`io`](https://docs.python.org/3/library/io.html) | File streams and memory streams |
| [`itertools`](https://docs.python.org/3/library/itertools.html) | Iterators |
| [`math`](https://docs.python.org/3/library/math.html) | Mathematical functions |
| [`os.path`](https://docs.python.org/3/library/os.html) | System paths, etc. |
| [`random`](https://docs.python.org/3/library/random.html) | Random numbers |
| [`re`](https://docs.python.org/3/library/re.html) | Regular expressions |
| [`struct`](https://docs.python.org/3/library/struct.html) | Converting between structs and binary data |
| [`sys`](https://docs.python.org/3/library/sys.html) | System information |

## Comparing C++ and Python through an Example

??? note "[Example Problem: Luogu P4779 [Template] Single-Source Shortest Path (Standard Version)](https://www.luogu.com.cn/problem/P4779)"
    Given a directed graph with $n(1 \leq n \leq 10^5)$ vertices and $m(1 \leq m \leq 2\times 10^5)$ edges with non-negative weights, calculate the distance from $s$ to every other vertex. It is guaranteed that all vertices are reachable from $s$.

### Declaring Constants

=== "C++"
    ```cpp
    #include <cstdio>
    #include <cstring>
    #include <queue>
    #include <vector>
    using namespace std;
    constexpr int N = 1e5 + 5, M = 2e5 + 5;
    ```

=== "Python"
    ```python
    try:  # Import priority queue module
        import Queue as pq  # python version < 3.0
    except ImportError:
        import queue as pq  # python3.*
    
    N = int(1e5 + 5)
    M = int(2e5 + 5)
    INF = 0x3F3F3F3F
    ```

### Declaring the Adjacency List Structure and Other Variables

=== "C++"
    ```cpp
    struct qxx {
      int nex, t, v;
    };
    
    qxx e[M];
    int h[N], cnt;
    
    void add_path(int f, int t, int v) { e[++cnt] = qxx{h[f], t, v}, h[f] = cnt; }
    
    using pii = pair<int, int>;
    priority_queue<pii, vector<pii>, greater<pii>> q;
    int dist[N];
    ```

=== "Python"
    ```python
    class qxx:  # Forward star class (struct)
        def __init__(self):
            self.nex = 0
            self.t = 0
            self.v = 0
    
    
    e = [qxx() for i in range(M)]  # Linked list
    h = [0 for i in range(N)]
    cnt = 0
    
    dist = [INF for i in range(N)]
    q = pq.PriorityQueue()  # Define priority queue, defaults to min-heap
    
    
    def add_path(f, t, v):  # Add edge to forward star
        # Use global to modify global variables
        global cnt, e, h
        # Debugging output; use tuples for multiple variables
        # print("add_path(%d,%d,%d)" % (f,t,v))
        cnt += 1
        e[cnt].nex = h[f]
        e[cnt].t = t
        e[cnt].v = v
        h[f] = cnt
    ```

### Dijkstra's Algorithm

=== "C++"
    ```cpp
    void dijkstra(int s) {
      memset(dist, 0x3f, sizeof(dist));
      dist[s] = 0, q.push(make_pair(0, s));
      while (q.size()) {
        pii u = q.top();
        q.pop();
        if (dist[u.second] < u.first) continue;
        for (int i = h[u.second]; i; i = e[i].nex) {
          const int &v = e[i].t, &w = e[i].v;
          if (dist[v] <= dist[u.second] + w) continue;
          dist[v] = dist[u.second] + w;
          q.push(make_pair(dist[v], v));
        }
      }
    }
    ```

=== "Python"
    ```python
    def nextedgeid(u):  # Generator, can be used in for loops
        i = h[u]
        while i:
            yield i
            i = e[i].nex
    
    
    def dijkstra(s):
        dist[s] = 0
        q.put((0, s))
        while not q.empty():
            u = q.get()  # get function also removes the corresponding element from the heap
            if dist[u[1]] < u[0]:
                continue
            for i in nextedgeid(u[1]):
                v = e[i].t
                w = e[i].v
                if dist[v] <= dist[u[1]] + w:
                    continue
                dist[v] = dist[u[1]] + w
                q.put((dist[v], v))
    ```

### Main Function

=== "C++"
    ```cpp
    int n, m, s;
    
    int main() {
      scanf("%d%d%d", &n, &m, &s);
      for (int i = 1; i <= m; i++) {
        int u, v, w;
        scanf("%d%d%d", &u, &v, &w);
        add_path(u, v, w);
      }
      dijkstra(s);
      for (int i = 1; i <= n; i++) printf("%d ", dist[i]);
      return 0;
    }
    ```

=== "Python"
    ```python
    if __name__ == "__main__":
        # Read multiple integers in one line; reads the whole line
        n, m, s = map(int, input().split())
        for i in range(m):
            u, v, w = map(int, input().split())
            add_path(u, v, w)
    
        dijkstra(s)
    
        for i in range(1, n + 1):
            print(dist[i], end=" ")
    
        print()
    ```

### Complete Code

=== "C++"
    ```cpp
    #include <cstdio>
    #include <cstring>
    #include <queue>
    #include <vector>
    using namespace std;
    constexpr int N = 1e5 + 5, M = 2e5 + 5;
    
    struct qxx {
      int nex, t, v;
    };
    
    qxx e[M];
    int h[N], cnt;
    
    void add_path(int f, int t, int v) { e[++cnt] = qxx{h[f], t, v}, h[f] = cnt; }
    
    using pii = pair<int, int>;
    priority_queue<pii, vector<pii>, greater<pii>> q;
    int dist[N];
    
    void dijkstra(int s) {
      memset(dist, 0x3f, sizeof(dist));
      dist[s] = 0, q.push(make_pair(0, s));
      while (q.size()) {
        pii u = q.top();
        q.pop();
        if (dist[u.second] < u.first) continue;
        for (int i = h[u.second]; i; i = e[i].nex) {
          const int &v = e[i].t, &w = e[i].v;
          if (dist[v] <= dist[u.second] + w) continue;
          dist[v] = dist[u.second] + w;
          q.push(make_pair(dist[v], v));
        }
      }
    }
    
    int n, m, s;
    
    int main() {
      scanf("%d%d%d", &n, &m, &s);
      for (int i = 1; i <= m; i++) {
        int u, v, w;
        scanf("%d%d%d", &u, &v, &w);
        add_path(u, v, w);
      }
      dijkstra(s);
      for (int i = 1; i <= n; i++) printf("%d ", dist[i]);
      return 0;
    }
    ```

=== "Python"
    ```python
    try:  # Import priority queue module
        import Queue as pq  # python version < 3.0
    except ImportError:
        import queue as pq  # python3.*
    
    N = int(1e5 + 5)
    M = int(2e5 + 5)
    INF = 0x3F3F3F3F
    
    
    class qxx:  # Forward star class (struct)
        def __init__(self):
            self.nex = 0
            self.t = 0
            self.v = 0
    
    
    e = [qxx() for i in range(M)]  # Linked list
    h = [0 for i in range(N)]
    cnt = 0
    
    dist = [INF for i in range(N)]
    q = pq.PriorityQueue()  # Define priority queue, defaults to min-heap
    
    
    def add_path(f, t, v):  # Add edge to forward star
        # Use global to modify global variables
        global cnt, e, h
        # Debugging output; use tuples for multiple variables
        # print("add_path(%d,%d,%d)" % (f,t,v))
        cnt += 1
        e[cnt].nex = h[f]
        e[cnt].t = t
        e[cnt].v = v
        h[f] = cnt
    
    
    def nextedgeid(u):  # Generator, can be used in for loops
        i = h[u]
        while i:
            yield i
            i = e[i].nex
    
    
    def dijkstra(s):
        dist[s] = 0
        q.put((0, s))
        while not q.empty():
            u = q.get()
            if dist[u[1]] < u[0]:
                continue
            for i in nextedgeid(u[1]):
                v = e[i].t
                w = e[i].v
                if dist[v] <= dist[u[1]] + w:
                    continue
                dist[v] = dist[u[1]] + w
                q.put((dist[v], v))
    
    
    # Execute command if running this Python code directly
    if __name__ == "__main__":
        # Read multiple integers in one line; reads the whole line
        n, m, s = map(int, input().split())
        for i in range(m):
            u, v, w = map(int, input().split())
            add_path(u, v, w)
    
        dijkstra(s)
    
        for i in range(1, n + 1):
            # Both output syntaxes are valid
            print("{}".format(dist[i]), end=" ")
            # print("%d" % dist[i],end=' ')
    
        print()  # Newline at the end
    ```

## References

1.  [Python Documentation](https://www.python.org/doc/)
2.  [Python Official Tutorial](https://docs.python.org/zh-cn/3/tutorial/)
3.  [Learn Python3 In Y Minutes](https://learnxinyminutes.com/docs/python3/)
4.  [Real Python Tutorials](https://realpython.com/)
5.  [Liao Xuefeng's Python Tutorial](https://www.liaoxuefeng.com/wiki/1016959663602400/)
6.  [GeeksforGeeks: Python Tutorials](https://www.geeksforgeeks.org/python-programming-language/)

## References and Notes

[^ref1]: [2. Using the Python Interpreter—Python 3 Documentation](https://docs.python.org/zh-cn/3/tutorial/interpreter.html#id1)

[^ref2]: [Unicode HOWTO—Python 3 Documentation](https://docs.python.org/zh-cn/3/howto/unicode.html#the-string-type)
