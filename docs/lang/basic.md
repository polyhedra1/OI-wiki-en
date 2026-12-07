## Code Framework

If you do not want to delve into the underlying principles just yet, beginners can simply memorize this "framework":

```cpp
#include <cstdio>
#include <iostream>

int main() {
  // do something...
  return 0;
}
```

??? note "What is include?"
    `#include` is actually a preprocessor directive, which means "placing" a file right at this statement. The file being "brought in" is called a header file. That is, during compilation, the compiler "copies" the contents of the header file `iostream` and "pastes" them at the `#include <iostream>` statement. This allows you to use objects provided by `iostream` such as `std::cin`, `std::cout`, and `std::endl`.
    
    If you have learned C, you will notice that the C++ header files we currently encounter generally do not have the `.h` suffix, while those C header files like `xx.h` have been changed to `cxx`, such as `stdio.h` becoming `cstdio`. To maintain compatibility with C while distinguishing C++ headers from C headers, C++ uses the `c` prefix.
    
    In general, you should determine which header files to `#include` based on the program's requirements. However, if you `#include` redundant header files, it will only increase compilation time and will hardly affect runtime. Currently, we have only encountered two header files, `iostream` and `cstdio`. If you only need `scanf` and `printf`, you do not need to `#include <iostream>`.
    
    You can also `#include` your own header files.
    
    You can write a header file yourself, for example, `myheader.h`. Then, place it in the same directory as your code and use `#include "myheader.h"`. Custom header files require quotes instead of angle brackets. Of course, you can also use the compilation command `-I <header_file_path>` to tell the compiler where to find header files, so you don't necessarily have to place the header file in the same directory as your code.

??? note "What is `main()`?"
    It can be understood as the code that executes immediately when the program runs.
    
    In fact, the `main` function is called by the system or an external program. For example, when you invoke your program from the command line, you are calling the `main` function in your program (after completing the construction of global [variables](./var.md) beforehand).
    
    The final `return 0;` indicates that the program ran successfully. By default, returning 0 at the end of a program indicates that everything is normal; otherwise, the return value represents an error code (on Windows, you can look up the error code in hexadecimal on the [Windows Error Codes website](https://docs.microsoft.com/en-us/openspecs/windows_protocols/ms-erref/)). When the program ends, this value is returned to the system or external program that called it. If you omit the `return` statement, 0 is also returned by default upon normal program termination.
    
    In C or C++, a non-zero return value from a program will lead to a Runtime Error (RE).

## Comments

In C++ code, there are two ways to write comments:

1.  Inline Comments

    Starting with `//`, everything on that line following it is a comment.

2.  Comment Blocks

    Starting with `/*` and ending with `*/`, everything in between is a comment and can span multiple lines.

Comments do not affect program execution. They can explain the purpose of the program or temporarily disable certain code from executing (while keeping it in the source file).

Comments in software engineering facilitate future maintenance and allow others to read the code easily.

In OI, very few people write extensive comments, but comments help clarify your thoughts while writing code and make review easier later. When writing editorials or tutorials, moderate commenting helps readers understand the intent of the code. We hope everyone develops the good habit of writing comments.

## Input and Output

### `cin` and `cout`

```cpp
#include <iostream>

int main() {
  int x, y;                          // Declare variables
  std::cin >> x >> y;                // Read x and y
  std::cout << y << std::endl << x;  // Output y, newline, then output x
  return 0;                          // End main function
}
```

???+ note "What is a variable?"
    You can refer to the [Variables](./var.md) page.

???+ note "What is `std`?"
    std is the **namespace** used by the C++ Standard Library. Namespaces are used to avoid name collisions.
    
    For detailed knowledge about namespaces, you can refer to the [Namespaces](./namespace.md) page.

### `scanf` and `printf`

`scanf` and `printf` are functions provided by the C language. In most cases, they are faster than `cin` and `cout` and provide convenient control over input and output formatting.

???+ note "Input and Output Optimization"
    For the specific differences between `cin`/`cout` and `scanf`/`printf` as well as input/output optimization, please refer to the [Input/Output Optimization](../contest/io.md) page.

```cpp
#include <cstdio>

int main() {
  int x, y;
  scanf("%d%d", &x, &y);   // Read x and y
  printf("%d\n%d", y, x);  // Output y, newline, then output x
  return 0;
}
```

Here, `%d` indicates that the variable being read/written is a signed integer (`int` type).

Similarly:

1.  `%s` represents a string.
2.  `%c` represents a character.
3.  `%lf` represents a double-precision floating-point number (`double`).
4.  `%lld` represents a long integer (`long long`). Depending on the system, it may also be `%I64d`.
5.  `%u` represents an unsigned integer (`unsigned int`).
6.  `%llu` represents an unsigned long integer (`unsigned long long`), and may also be `%I64u`.

In addition to type specifiers, there are ways to control formatting, many of which are rarely used. Two commonly used ones are listed below:

1.  `%1d` represents an integer of length 1. When reading, digits can be read one by one even without spaces. When printing, if the specified length is greater than the number of digits, spaces are padded in front of the number. If the specified length is less than the number of digits, it has no effect.
2.  `%.6lf`, used for output, keeps six decimal places.

Other numbers can be filled in place of these format specifiers, such as `%.3lf` which means keeping three decimal places.

??? note "What are "double-precision floating-point numbers" and "long integers"?"
    These represent variable types. As above, they will be explained comprehensively in [Variables](./var.md).

??? note "Why is there an `&` operator in `scanf`?"
    Here, `&` is the address-of operator, which returns the memory address of the variable. `scanf` expects the memory addresses of variables as its parameters. For detailed explanations, see [Pointers](./pointer.md); for now, just remember this usage.

??? note "What is `\n`?"
    `\n` is an **escape sequence** representing a newline.
    
    Escape sequences are used to represent characters that cannot be typed directly, such as a newline character that cannot be entered directly within a string literal, quotation marks that cannot be entered due to their special meaning, or backslashes used to introduce escape sequences.
    
    Common escape sequences include:
    
    1.  `\t` represents a tab.
    
    2.  `\\` represents `\`.
    
    3.  `\"` represents `"`.
    
    4.  `\0` represents the null character, used to mark the end of C-style strings.
    
    5.  `\r` represents carriage return. The newline sequence in Linux is `\n`, while in Windows it is `\r\n`. In OI, if you need a newline in output, using `\n` is sufficient. However, when reading character by character, you need to watch out for potential issues caused by newline characters. For example, `gets` treats `\n` as the end of a string; if the newline sequence is `\r\n`, `\r` will be left at the end of the string.
    
    6.  Specifically, `%%` represents `%`, which can only be used in `printf` or `scanf`. In other string literals, you can use `%` directly.
    
    ??? note "What is a literal?"
        A "literal" is a piece of code that directly represents a value in the code, for example, `3` is an `int` literal, and `'c'` is a `char` literal. `"hello world"` in the program we wrote above is also a string literal.
        
        Unexplained, out-of-nowhere literals are also called "magic numbers". If the code needs to be read by humans, this writing style is strongly discouraged.

## Some Extended Content

### Whitespace Characters in C++

In C++ (aside from what is considered part of a string literal inside quotes), all whitespace characters (spaces, tabs, newlines), whether multiple or single, are treated in the same way.

Therefore, you are free to use any coding style (except that inline comments, string literals, and preprocessor directives must remain on a single line), for example:

```cpp
#include <iostream>

 int 

    main(){
int/**/x, y;  std::cin
>> x >>y;
                std::cout <<
          y  <<std::endl   
     << x

          ;

    return       0;     }
```

Of course, we do not recommend doing this.

There is another widely used coding style that differs from the style required by **OI Wiki**:

```cpp
#include <iostream>

int main()
{
    int x, y;

    std::cin >> x >> y;
    std::cout << y << std::endl << x;

    return 0;
}
```

### The `#define` Directive

`#define` is a preprocessor directive used to define macros, which is essentially text replacement. For example:

```cpp
#include <iostream>
#define n 233

// n is not a variable; the compiler replaces all text 'n' with 233, but parts of identifiers
// like 'fn' will not be replaced with 'f233', nor will text inside strings

int main() {
  std::cout << n;  // Output 233
  return 0;
}
```

??? note "What is an identifier?"
    An identifier is a set of characters that can be used as a variable name. For example, `abcd` and `abc1` are valid identifiers, whereas `1a` and `c+b` are not.
    
    Identifiers start with an English letter or an underscore, and only English letters, underscores, and digits are allowed in the middle. Notably, keywords (such as `int`, `for`, `if`) cannot be used as identifiers.

??? note "What is a preprocessor directive?"
    A preprocessor directive is a command accepted by the preprocessor to perform preliminary text transformations on the code, such as file inclusion via `#include` and macro processing via `#define`. For GCC, the output `.i` file of the preprocessing stage is not kept by default. You can use the `-E` option to retain the output file.

Macros can take parameters, and parameterized macros can be used like functions:

```cpp
#include <iostream>
#define sum(x, y) ((x) + (y))
#define square(x) ((x) * (x))

int main() {
  std::cout << sum(1, 2) << ' ' << 2 * sum(3, 5) << std::endl;  // Output 3 16
}
```

However, parameterized macros are different from functions. Because macros are text replacements, they can cause many issues. For example:

```cpp
#include <iostream>
#define sum(x, y) x + y
// This should be #define sum(x, y) ((x) + (y))
#define square(x) ((x) * (x))

int main() {
  std::cout << sum(1, 2) << ' ' << 2 * sum(3, 5) << std::endl;
  // Output is 3 11 because #define is text replacement, the following statement is replaced with 2 * 3 + 5
  int i = 1;
  std::cout << square(++i) << ' ' << i;
  // Output is undefined because ++i is executed twice
  // And modifying the same variable multiple times in the same statement is undefined behavior (with exceptions)
}
```

Using `#define` carries risks (since the scope of `#define` is the entire program, it can cause text to be accidentally replaced, requiring `#undef` to undefine it promptly), so it should be used with caution. It is more recommended to declare constants using the `const` qualifier and use functions instead of macros.

However, in OI, `#define` still finds its uses (though the following two usages are discouraged as they reduce code standardization):

1.  `#define int long long` + `signed main()`. This is typically used to avoid errors caused by forgetting to use `long long`, or during debugging to rule out errors caused by forgetting `long long`. (It can also lead to increased constants/overhead, TLE, or Memory Limit Exceeded (MLE) due to exploding memory usage.)
2.  `#define For(i, l, r) for (int i = (l); i <= (r); ++i)`, `#define pb push_back`, `#define mid ((l + r) / 2)` used to shorten code length.

Nevertheless, `#define` also has advantages. For instance, combining it with preprocessor directives like `#ifdef` works wonders, such as:

```cpp
#ifdef LINUX
// code for linux
#else
// code for other OS
#endif
```

During compilation, you can use `-DLINUX` to control the compiled code without modifying the source file. This has another advantage: the executable compiled via `-DLINUX` does not contain code for other operating systems; that code is deleted during preprocessing.

`#define` can also use the `#` and `##` operators, greatly facilitating debugging.
