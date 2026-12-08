author: kexplorning, Ir1d, lvneg1

## Quick Installation and Environment Configuration for C++

The following procedures are performed on the Windows operating system.

### Using an IDE

You can refer to the content on the following pages:

-   [Dev-C++](../tools/editor/devcpp.md)
-   [Code::Blocks](../tools/editor/codeblocks.md)

### Using Code Editor + Compiler + Debugger

You can refer to the content on the [VS Code](../tools/editor/vscode.md) page. The official Visual Studio Code website provides documentation on how to configure C++. Generally speaking, using VS Code with extensions is more convenient; see the [official VS Code website](https://code.visualstudio.com/).

## Quick Summary of C++ Syntax

C++ programs start running from `main`.

Curly braces `{}` denote the start and end of a block statement: `{` is equivalent to `begin` in Pascal, and `}` is equivalent to `end`.

Note that, like Pascal, every statement in C++ must end with a semicolon `;`. However, curly braces do not require a semicolon after them, and the program does not end with a period `.`.

`//` denotes an inline comment, and `/* */` denotes a block comment.

Following tradition, let's look at "Hello World".

### Hello World: The First C++ Program

```cpp
#include <iostream>  // Import iostream library

int main()  // main section
{
  std::cout << "Hello World!" << std::endl;

  return 0;
}
```

Then compile and run it to see the result.

#### Brief Explanation

The first line, `#include <iostream>`, means to import the `iostream` library.

??? note "Pascal Library Files"
    Pascal actually has library files, but many students have never used them...

Do you see `main` on the third line? The program starts executing from `main`.

The next most important statement is

```cpp
std::cout << "Hello World!" << std::endl;
```

`std::cout` is the output command. You may have seen some C++ programs that write `cout` directly.

??? note "Regarding the std:: prefix"
    For questions regarding the `std::` prefix, please see the note "What is std?" at the bottom of [this section](basic.md#cin-and-cout).

The `<<` in the middle vividly represents flow; it actually indicates how the output "flows". This line of code means: first push `"Hello World!"` into the output stream, then push `std::endl` into the output stream.

`std::endl` is the **output** newline command, which is similar to `writeln` in Pascal, though C++ does not have `coutln`. The difference between Pascal and C++ is that `write('Hello World!')` is equivalent to `std::cout << "Hello World!"`, while `writeln('Hello World!')` is equivalent to `std::cout << "Hello World!" << std::endl`.

Here, `"Hello World!"` is a string. In Pascal, strings must use single quotes `'` and cannot use double quotes, whereas C++ strings must use double quotes. Characters enclosed in single quotes in C++ have different meanings, which will be mentioned later.

Alright, "Hello World" should be explained well enough by now.

Some students might ask, what does the `return 0` at the end mean? What is `int main()`? **Don't worry about it for now.** As a beginner, just treat it as a template (we use this template here as well). Since you won't use the parameters in `main` when starting out, you don't need to write it as `int main(int argc, char const *argv[])`.

#### Simple Exercises

1.  Try changing the output string.
2.  Try to learn about escape characters.

### A+B Problem: The Second C++ Program

The classic A+B Problem.

```cpp
#include <iostream>

int main() {
  int a, b, c;

  std::cin >> a >> b;

  c = a + b;

  std::cout << c << std::endl;

  return 0;
}
```

Note: There are many empty lines in the code; if you are not used to them, you can remove them.

#### Brief Explanation

`std::cin` is for input (`cin` stands for C-in), and `>>` is similar to the output syntax.

Among the additional statements here, the most important are the variable declaration statements.

```cpp
int a, b, c;
```

You might be used to declaring variables in Pascal like this:

```pas
var
a, b, c: integer;
```

C++ declarations start directly with the data type name. Here, `int` (integer) indicates that a variable is about to be declared.

Next, the most important statement is the assignment statement.

```cpp
c = a + b;
```

This is a major difference between Pascal and C++ syntax: Pascal's assignment is `:=`, while C++'s is `=`; C++ uses `==` to check for equality.

C++ can also initialize variables directly upon declaration.

```cpp
int a = 0, b = 0, c = 0;
```

#### Simple Exercises

1.  Rewrite the code, submit it to an OJ, and get an AC.
2.  Refer to [this section](basic.md#scanf-and-printf) for more input/output syntax, and try to learn about formatted output in C++.

### Conclusion and Next Steps

Alright, by now you have mastered some of the most basic things. The rest is just finding the corresponding syntax and distinct features between Pascal and C++.

However, before that, it is strongly recommended to read [Variable Scope: Global and Local Variables](#variable-scope-global-vs-local-variables).

Please make good use of <kbd>Alt</kbd>+<kbd>←</kbd> and <kbd>Alt</kbd>+<kbd>→</kbd> to navigate back and forth.

## Syntax

### Variables

#### Basic Data Types

C++ and Pascal are basically similar; common ones include:

-   `bool`: Boolean type
-   `int`: Integer type
-   `float`: Single-precision floating-point type
-   `double`: Double-precision floating-point type
-   `char`: Character type
-   `void`: Void type

C++ single quotes are specifically used to represent a single character (character type), such as `'a'`, while strings (character arrays) must use double quotes.

C++ has many additional data types; please refer to [Fundamental types - cppreference.com](https://zh.cppreference.com/w/cpp/language/types).

#### Constant Declaration

```cpp
const double PI = 3.1415926;
```

If you are unclear about macro expansion, it is recommended to use constants instead of macro definitions.

### Operators

Please refer directly to the content in the [Operations](./op.md) article. The appendix also provides a comparison table of operator and mathematical function syntax.

### Conditions

#### `if` Statement

```pas
if (a = b) and (a > 0) and (b > 0) then
    begin
        b := a;
    end
else
    begin
        a := b;
    end;
```

```cpp
if (a == b && a > 0 && b > 0) {
  b = a;
} else {
  a = b;
}
```

Boolean operations and comparisons:

-   `and -> &&`
-   `or -> ||`
-   `not -> !`
-   `= -> ==`
-   `<> -> !=`

Notes:

1.  The precedence of `and` in Pascal and `&&` in C++ is different; C++ does not require parentheses around the condition.
2.  In Pascal, equality check is `=` and assignment is `:=`; in C++, equality check is `==` and assignment is `=`.
3.  If you write `a = b` instead of `a == b` inside the parentheses of an `if` statement, the program will not report an error; instead, it will assign `b` to `a` and make the assignment expression `a = b` evaluate to the value of `a` after the assignment is complete.
4.  C++ does not require you to think about whether to add a semicolon after `end`.
5.  In C++ boolean operations, non-boolean values can be automatically converted to boolean values.

???+ warning "Common Pitfalls"
    Pay special attention: **Do not write `==` as `=`!**
    
    Because C/C++ syntax is more flexible than Pascal, if you write `if (a=b)` in a conditional statement, the program will run successfully because `a=b` has a return value in C++.

#### `case` and `switch`

Not used very often, so we won't expand on it here.

Note: C++ does not have `1..n`, nor does it have continuous inequalities (e.g., `1 < x < 2`).

### Loops

The following three loops and six pieces of code implement the same functionality.

#### `while` Loop

`while` is very similar. (C++ code here is not a complete program; some framework templates are omitted, as below.)

```pas
var i: integer;

begin
    i := 1;
    while i <= 10 do
        begin
            write(i,' ');
            inc(i); // or i := i + 1;
        end;
end.
```

```cpp
int i = 1;
while (i <= 10) {
  std::cout << i << " ";
  i++;
}
```

#### `for` Loop

The `for` statement in C++ is very different.

```pas
var i: integer;

begin
    for i:= 1 to 10 do
        begin
            write(i, ' ');
        end;
end.
```

```cpp
for (int i = 1; i <= 10; i++) {
  std::cout << i << " ";
}
```

Notes:

1.  The line `for (int i = 1; i <= 10; i++){` contains many statements; there are three statements inside the `for`.
2.  The first statement, `int i = 1;`, declares a local variable `i` and initializes it. (This design is much more reasonable than Pascal's.)
3.  The second statement, `i <= 10;`, serves as the condition to determine whether the loop continues.
4.  The third statement, `i++`, is executed at the end of each loop; it roughly means `inc(i)` in Pascal. Writing `++i` here is the same. Please refer to other materials for the difference between `i++` and `++i`.

#### `repeat until` and `do while` Loops

Note that `repeat until` and `do while` are different; please compare the following code:

```pas
var i: integer;

begin
    i := 1;
    repeat
        write(i, ' ');
        inc(i);
    until i = 11;
end.
```

```cpp
int i = 1;
do {
  std::cout << i << " ";
  i++;
} while (i <= 10);
```

#### Loop Control

The effect of `break` in C++ is the same as in Pascal: it exits the loop.

`continue` is also the same: it skips the current iteration and enters the next one (returns to the beginning).

### Arrays and Strings

#### Dynamic Arrays: Standard Library Type `vector`

Please refer to the [Sequence Containers](csl/sequence-container.md) page for details.

The C++ standard library provides `vector`, which acts as a dynamic array. You must include the library header before using it.

```cpp
#include <iostream>
#include <vector>  // Import vector library

int main() {
  std::vector<int> a;  // Declare vector a and initialize as an empty vector
  int n;

  std::cin >> n;
  // Read a
  for (int i = 0; i < n; i++) {
    int t;
    std::cin >> t;
    a.push_back(t);  // Append t to the end of vector a; complexity O(1)
    /* Do not use index access for assignment here, as a is still empty.
    Using `a[i] = t;` here is incorrect.
    */
  }

  // Print all numbers in a
  for (int i = 0; i < n; i++) {
    std::cout << a[i] << ", ";  // !Note: the first element is a[0]
    // Out-of-bounds access returns an unknown value (overflow) without error
  }
  std::cout << std::endl;

  return 0;
}
```

Accessing array elements in C++ is similar to Pascal, but with a crucial difference: the first element of an array is `a[0]`, whereas in Pascal, the starting index can be specified by the user.

#### Strings: Standard Library Type `string`

Please refer to the [string](csl/string.md) page for details.

The C++ standard library provides `string`, which shares some operations with `vector` and also requires including the library header.

```cpp
#include <iostream>
#include <string>

int main() {
  std::string s;  // Declare string s

  std::cin >> s;  // Read s
  // Skips leading whitespace (spaces, newlines, tabs) and reads until the next whitespace

  std::cout << s << std::endl;

  return 0;
}
```

#### C-style Arrays

Please refer to the [Arrays](array.md) page for details.

If you need a dynamic array, use `vector` instead of C-style arrays.

C-style arrays are closely related to pointers, so they will not be discussed in detail here.

## Important Differences

### Variable Scope: Global vs. Local Variables

In C++, you can declare variables almost **anywhere**. Please refer to [Variable Scope](var.md#variable-scope).

When writing Pascal procedures/functions, it is easy to forget to declare local variables `i` or `j`. Since the main program usually contains loops, `i` and `j` are often global variables, making it extremely easy to introduce bugs when modifying them inside a procedure/function. Even worse, if you forget to declare such local variables, the compiler will not report an error, and the program will run (this is the source of many hard-to-find bugs).

Therefore, when using C++, **do not use global variables for loop indices like `i`; use local variables whenever possible**. By doing this, you don't have to worry about variable name conflicts (e.g., `i`) within functions.

??? note "Additional Note"
    Pascal can avoid this problem to some extent by following the C++ approach: the main program only calls procedures/functions and does not declare global variables like `i` and `j` that are prone to name conflicts. If a loop is needed, write a separate procedure and call it.

### C++ Supports Automatic Type Conversion

```cpp
int i = 2;
if (i) {  // i = 0 returns false, otherwise true
  std::cout << "true";
} else {
  std::cout << "false";
}
```

This applies not only to `int` to `bool` conversion but also to conversions between `int` and `float`. In Pascal, you can assign an integer to a floating-point type, but not vice versa. C++ does not have this limitation.

```cpp
int a;
a = 3.2;      // Now a = 3
float b = a;  // Now b = 3.0
```

Whether `/` performs integer division or floating-point division depends on the types of the divisor and the dividend.

```cpp
float a = 32 / 10;    // 32/10 results in 3 (integer division); a = 3.0
float b = 32.0 / 10;  // 32.0/10 results in 3.2; b = 3.2
```

`pow(a, b)` calculates $a^b$ and returns a floating-point type. If you use it directly to calculate integer powers, you don't need to worry about errors due to automatic type conversion.

```cpp
int a = pow(2, 3);  // Calculate 2^3
```

There is also conversion between `char` and `int`.

```cpp
char a = 48;              // ASCII 48 is '0'
int b = a + 1;            // b = 49
std::cout << (a == '0');  // true outputs 1
```

In fact, `char` and `bool` in C++ are essentially integer types.

For detailed information, please refer to the article [Implicit conversion - cppreference.com](https://zh.cppreference.com/w/cpp/language/implicit_conversion).

### Many C++ Statements Have Return Values: Example of Reading an Indeterminate Number of Inputs

Sometimes you need to read until the end of the input, for example, calculating the sum of an indeterminate number of integers (which may span multiple lines) until the end of the file. The implementation is as follows:

??? note "End of File (EOF)"
    EOF, the end-of-file identifier, is entered in the command line on Windows using <kbd>Ctrl</kbd>+<kbd>Z</kbd> (followed by <kbd>Enter</kbd>), and on Unix-like systems using <kbd>Ctrl</kbd>+<kbd>D</kbd>.

```cpp
#include <iostream>

int main() {
  int sum = 0, a = 0;

  while (std::cin >> a) {
    sum += a;
  }
  std::cout << sum << std::endl;

  return 0;
}
```

Implementation principle: In `while (std::cin >> a)`, `std::cin >> a` returns `false` if there is an input error or if the end of the file is reached, causing the loop to terminate.

### Functions

C++ has functions but no procedures (though it has `void`), and no function-value variables but has `return`.

Comparison between Pascal functions and C++ functions:

```pas
function abs(x:integer):integer;
begin
    if x < 0 then
        begin
            abs := -x;
        end
    else
        begin
            abs := x;
        end;
end;
```

```cpp
int abs(int x) {
  if (x < 0) {
    return -x;
  } else {
    return x;
  }
}
```

In C++, declaring `int abs` defines the `abs()` function with an `int` return type. The return value of the function is the value provided by the `return` statement.

If you do not want a return value (equivalent to a Pascal "procedure"), use `void`. `void` means "empty" and returns nothing.

```pas
var ans: integer;

procedure printAns(ans:integer);
begin
    writeln(ans);
end;

begin
    ans := 10;
    printAns(ans);
end.
```

```cpp
#include <iostream>

void printAns(int ans) {
  std::cout << ans << std::endl;

  return;
}

int main() {
  int ans = 10;
  printAns(ans);

  return 0;
}
```

There is a significant difference between C++ `return` and assigning a value to a function variable in Pascal. A C++ `return` statement returns a value and terminates the function immediately. In Pascal, assigning a value to the function variable does not exit the function; it continues execution. Therefore, if you need to terminate a Pascal function/procedure early, you need an additional command, `exit`. C++ does not require this; you can simply use `return` to terminate at any point. For example:

```cpp
#include <iostream>

void printWarning(int x) {
  if (x >= 0) {
    return;  // This statement is equivalent to `exit;` in Pascal
  }
  std::cout << "Warning: input a negative number.";
}

int main() {
  int a;

  std::cin >> a;
  printWarning(a);

  return 0;
}
```

In a sense, the previous `abs` function is strictly equivalent to this:

```pas
function abs(x:integer):integer;
begin
    if x < 0 then
        begin
            abs := -x; exit; // !Note here
        end
    else
        begin
            abs := x;  exit; // !Note here
        end;
end;
```

```cpp
int abs(int x) {
  if (x < 0) {
    return -x;
  } else {
    return x;
  }
}
```

???+ note "Special Reminder"
    In C++, `exit` terminates the entire program; do not use `exit` by mistake when you mean to return from a function—use `return`!

C++ treats both functions and procedures as functions, including `main`. For instance, writing `int main` treats `main` as a function returning an `int`. The return value `0` is a convention indicating that the program exited normally.

As you might have guessed, the parameters in `main(int argc, char const *argv[])` are `int argc` and `char const *argv[]`. Please refer to other resources for their meanings.

### Passing Parameters to Functions

C++ does not have the `var` keyword like Pascal to modify passed parameters, but C++ can achieve the same effect using references and pointers.

```pas
var a, b: integer;

procedure swap(var x,y:integer);
var temp:integer;
begin
    temp := x;
    x := y;
    y := temp;
end;

begin
    a := 10; b:= 20;    
    swap(a, b);
    writeln(a, ' ', b);
end.
```

```cpp
// Code using pointers
#include <iostream>

void swap(int* x, int* y) {
  int temp;
  temp = *x;
  *x = *y;
  *y = temp;
}

int main() {
  int a = 10, b = 20;
  swap(&a, &b);
  std::cout << a << " " << b;

  return 0;
}
```

Note that this C++ code **involves pointers**. Pointers can be tricky, so it is recommended to read relevant materials.

```cpp
// Code using references
#include <iostream>

void swap(int& x, int& y) {
  int temp;
  temp = x;
  x = y;
  y = temp;
}

int main(int argc, char const* argv[]) {
  int a = 10, b = 20;
  swap(a, b);
  std::cout << a << " " << b;

  return 0;
}
```

Note that this C++ code involves **reference-related type issues**. When using references to call some STL libraries or templates, you might encounter issues where you need to manually declare types. You can find specific information in *C++ Primer* (5th Edition) or online resources.

There are other ways to pass parameters in C++ functions. One method is to **use global variables to pass parameters**. If you are not comfortable with pointers, you can start with this method. However, the drawback of this method is that it lacks a stack to save data, making it **impossible to pass parameters in recursive functions** (unless you implement a manual stack; note that a manual stack is also a way to bypass system stack limits).

## C++ Standard Library and References

Do not reinvent the wheel (unless for practice). Before implementing a feature, check if there is an existing function or data structure.

### C++ Standard Library

The C++ standard library `<algorithm>` contains many useful functions such as quicksort and binary search, which can be called directly. Please refer to the [STL Algorithms](csl/algorithm.md) page.

There are also STL containers, such as arrays, vectors (dynamic arrays), queues, and stacks, which come with many built-in functions. Please refer to the [Introduction to STL Containers](csl/container.md) page.

For string manipulation functions, see:

-   [std::basic\_string - cppreference.com](https://zh.cppreference.com/w/cpp/string/basic_string)
-   [`<string>`- C++ Reference](https://www.cplusplus.com/reference/string/)

C/C++ pointers are very flexible; you can refer to the [Pointers](pointer.md) page. To fully understand pointers, it is recommended to read a book or a reference manual carefully.

### Troubleshooting and Tips

-   [Common Mistakes](../contest/common-mistakes.md)
-   [Common Tricks](../contest/common-tricks.md)

### C++ Language Resources

-   [Learning Resources](../contest/resources.md)
-   [cppreference.com](https://zh.cppreference.com/): The most important C/C++ reference.
-   [C++ Tutorial - Runoob](https://www.runoob.com/cplusplus/cpp-tutorial.html)
-   [C++ Language - C++ Tutorials](https://www.cplusplus.com/doc/tutorial/)
-   [Reference - C++ Reference](https://www.cplusplus.com/reference/)
-   [C++ Standard Library - Wikipedia](https://en.wikipedia.org/wiki/C%2B%2B_Standard_Library)
-   [The Ultimate Question of Programming, Refactoring, and Everything](https://www.gitbook.com/book/alexastva/the-ultimate-question-of-programming-refactoring-/details)
-   [Google C++ Style Guide](https://google.github.io/styleguide/cppguide.html)

## Afterword

By this point, many students might feel that this is not "emergency" enough and that many things have been left out. That is, unfortunately, unavoidable.

Although this is intended as an emergency guide, topics such as how to convert strings to numbers or how to search for characters within a string are not suitable for a concise and compact emergency post. If all of those were included, it would become a C++ introductory tutorial. Therefore, please make full use of this Wiki, reference manuals, and search engines.

It is worth noting that much of the C++ syntax mentioned above actually originates from the C language. A more accurate title for this guide would be "Pascal to C/C++ Emergency Post."

Pascal was a very popular language in the latter half of the last century. It predates C, but with the widespread adoption of UNIX systems and Microsoft's use of C, Pascal has now become history. Pascal did have some later developments, such as the open-source Free Pascal compiler project, which added object-oriented features (the Delphi language). Beyond its use in informatics competitions, Pascal has one unique characteristic that other languages lack: it provides compilation support for a vast number of old machines, such as the Game Boy, a Nintendo console from the last century. Another use is its appearance in various textbooks in the form of pseudocode (Pascal-style pseudocode).

Finally, the Pascal community is actually quite small, while the C/C++ community is vast, with abundant and comprehensive help manuals and tutorials. You must master English well. There are many, many other programming languages in the world, and the discipline and technology of computer science extend far beyond just informatics competitions and programming languages.

### References for Pascal in this article

-   [Lazarus wiki](https://wiki.freepascal.org/)
-   [Free Pascal Reference guide](https://freepascal.org/docs-html/current/ref/ref.html)

## Appendix: Comparison Table of Pascal and C++ Operators and Mathematical Functions

Includes only the most commonly used operators and functions.

### Basic Arithmetic

| | Pascal | C++ |
| :--- | :--- | :--- |
| Addition | `a + b` | `a + b` |
| Subtraction | `a - b` | `a - b` |
| Multiplication | `a * b` | `a * b` |
| Integer Division | `a div b` | `a / b` |
| Floating-point Division | `a / b` | `a / b` |
| Modulo | `a mod b` | `a % b` |

### Logic

| | Pascal | C++ |
| :--- | :--- | :--- |
| NOT | `not(a)` | `!a` |
| AND | `a and b` | `a && b` |
| OR | `a or b` | <code>a \|\| b</code> |

### Comparison

| | Pascal | C++ |
| :--- | :--- | :--- |
| Equality | `a = b` | `a == b` |
| Inequality | `a <> b` | `a != b` |
| Greater than | `a > b` | `a > b` |
| Less than | `a < b` | `a < b` |
| Greater than or equal to | `a >= b` | `a >= b` |
| Less than or equal to | `a <= b` | `a <= b` |

### Assignment

| Pascal | C++ |
| :--- | :--- |
| `a := b` | `a = b` |
| `a := a + b` | `a += b` |
| `a := a - b` | `a -= b` |
| `a := a * b` | `a *= b` |
| `a := a div b` or `a := a / b` | `a /= b` |
| `a := a mod b` | `a %= b` |

### Increment/Decrement

| | Pascal | C++ |
| :--- | :--- | :--- |
| Increment | `inc(a)` | `a++` |
| Increment | `inc(a)` | `++a` |
| Decrement | `dec(a)` | `a--` |
| Decrement | `dec(a)` | `--a` |

### Mathematical Functions

Requires importing the `<cmath>` library.

| | Pascal | C++ |
| :--- | :--- | :--- |
| Absolute value | `abs(a)` | `abs(a)` (integer) |
| Absolute value | `abs(a)` | `fabs(a)` (floating-point) |
| $a^b$ | N/A[^ref1] | `pow(a, b)` |
| Truncate | `trunc(a)` | `trunc(a)` |
| Round | `round(a)` | `round(a)` |

[^ref1]: Extended Pascal has `a**b`, but it requires importing the `Math` library.

For other functions, please refer to:

-   [Common Mathematical Functions - cppreference.com](https://en.cppreference.com/w/cpp/numeric/math)
