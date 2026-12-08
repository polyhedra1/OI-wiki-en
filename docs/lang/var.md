## Data Types

The C++ type system consists of the following components:

1.  Fundamental types (keywords/types in parentheses)
    1.  Void type (`void`)
    2.  (Since C++11) Null pointer type (`std::nullptr_t`)
    3.  Arithmetic types
        1.  Integer types (`int`)
        2.  Boolean type (`bool`)
        3.  Character types (`char`)
        4.  Floating-point types (`float`, `double`)
2.  Compound types[^note11]

### Boolean Type

A variable of type `bool` can only take one of two values: `true` or `false`.

Generally, a `bool` variable occupies $1$ byte ($1$ byte = $8$ bits) of space.

???+ tip "Tip"
    You can obtain the number of bits in a byte using the macro constant `CHAR_BIT` from the header `<climits>` (C++) or `<limits.h>` (C).

???+ note "Boolean Type in C"
    See also [Differences between C++ and other common languages - bool](./cpp-other-langs.md#bool).
    
    The C language did not originally have a boolean type; it was not until C99 that the `_Bool` keyword was introduced as a boolean type, treated as an unsigned integer type.
    
    ???+ note "Note"
        Starting from C23, the `bool` type in C is no longer defined by integer zero and non-zero values, but is defined as a type capable of storing the two constants `true` and `false`.
    
    For convenience, `stdbool.h` provides three macros: `bool`, `true`, and `false`, defined as follows:
    
    ```c
    #define bool _Bool
    #define true 1
    #define false 0
    ```
    
    These macros were removed in C23. Starting from C23, `true`, `false`, and `bool` were introduced as keywords, while `_Bool` is retained as an alternative spelling[^note10].
    
    Additionally, starting from C23, you can obtain the bit width of the boolean type via the macro constant `BOOL_WIDTH` in `<limits.h>`.

### Integer Types

Used to store integers. The most fundamental integer type is `int`.

???+ warning "Note"
    Due to historical reasons, C++ treats boolean types and character types as special integer types.
    
    In almost all cases, you **should not** use character types other than `signed char` and `unsigned char` as integer types.

Integer types generally have 5 tiers based on bit width: `char`, `short`, `int`, `long`, `long long`.

The C++ standard guarantees `1 == sizeof(char) <= sizeof(short) <= sizeof(int) <= sizeof(long) <= sizeof(long long)`.

Due to historical reasons, there are multiple popular models for the bit width of integer types. To resolve this, C99/C++11 introduced [Fixed-width integer types](#fixed-width-integer-types).

???+ note "Size of `int` type"
    The C++ standard specifies that the bit width of `int` must be **at least** $16$ bits.
    
    In fact, on the vast majority of modern platforms, the bit width of `int` is $32$ bits.

You can modify `int` with the following keywords:

Sign:

-   `signed`: Represents a signed integer (default);
-   `unsigned`: Represents an unsigned integer.

Size:

-   `short`: Represents an integer of **at least** $16$ bits;
-   `long`: Represents an integer of **at least** $32$ bits;
-   (Since C++11) `long long`: Represents an integer of **at least** $64$ bits.

The table below shows the **general** bit widths and representation ranges for each integer type (on some platforms, the ranges for certain types may differ from the table below):

| Type Name | Equivalent Type | Bit Width (C++ Standard) | Bit Width (Common) | Bit Width (Rare) |
| :--- | :--- | :--- | :--- | :--- |
| `signed char` | `signed char` | $8$ | - | - |
| `unsigned char` | `unsigned char` | $8$ | - | - |
| `short`, `short int`, `signed short`, `signed short int` | `short int` | $\geq 16$ | $16$ | - |
| `unsigned short`, `unsigned short int` | `unsigned short int` | $\geq 16$ | $16$ | - |
| `int`, `signed`, `signed int` | `int` | $\geq 16$ | $32$ | $16$ (Common in Win16 API) |
| `unsigned`, `unsigned int` | `unsigned int` | $\geq 16$ | $32$ | $16$ (Common in Win16 API) |
| `long`, `long int`, `signed long`, `signed long int` | `long int` | $\geq 32$ | $32$ | $64$ (Common in 64-bit Linux, macOS) |
| `unsigned long`, `unsigned long int` | `unsigned long int` | $\geq 32$ | $32$ | $64$ (Common in 64-bit Linux, macOS) |
| `long long`, `long long int`, `signed long long`, `signed long long int` | `long long int` | $\geq 64$ | $64$ | - |
| `unsigned long long`, `unsigned long long int` | `unsigned long long int` | $\geq 64$ | $64$ | - |

When the bit width is $x$, the representation range for signed types is $-2^{x-1} \sim 2^{x-1}-1$[^note16], and for unsigned types is $0 \sim 2^x-1$. Specifically, we have the following table:

| Bit Width | Representation Range |
| :--- | :--- |
| $8$ | Signed: $-2^{7} \sim 2^{7}-1$, Unsigned: $0 \sim 2^{8}-1$ |
| $16$ | Signed: $-2^{15} \sim 2^{15}-1$, Unsigned: $0 \sim 2^{16}-1$ |
| $32$ | Signed: $-2^{31} \sim 2^{31}-1$, Unsigned: $0 \sim 2^{32}-1$ |
| $64$ | Signed: $-2^{63} \sim 2^{63}-1$, Unsigned: $0 \sim 2^{64}-1$ |

???+ note "Equivalent Type Expressions"
    If it does not cause ambiguity, some modifier keywords can be omitted or their order adjusted. This means that multiple equivalent expressions exist for the same type.
    
    For example, `int`, `signed`, `int signed`, and `signed int` represent the same type, while `unsigned long` and `unsigned long int` represent the same type.

Additionally, some compilers implement extended integer types, such as GCC's 128-bit integers: the signed `__int128_t` and the unsigned `__uint128_t`. If you wish to use these types during a competition, **please carefully read the competition rules** to determine if extended integer types are permitted or supported.

???+ warning "Note"
    The STL does not necessarily have sufficient support for extended integer types, so use them with extra caution.
    
    ???+ note "Example Code"
        ```cpp
        #include <cmath>
        #include <iostream>
        
        int f1(int n) {
          return abs(n);  // Good
        }
        
        int f2(int n) {
          return std::abs(n);  // Good
        }
        
        __int128_t f3(__int128_t n) {
          return abs(n);  // Bad
        }
        
        // Wrong
        // __int128_t f4(__int128_t n) {
        //   return std::abs(n);
        // }
        
        int main() {
          std::cout << "f1: " << f1(-42) << std::endl;
          std::cout << "f2: " << f2(-42) << std::endl;
          // std::cout << "f3: " << f3(-42) << std::endl; // Wrong
          // std::cout << "f4: " << f4(-42) << std::endl; // Wrong
          return 0;
        }
        ```
    
    The example code above has the following issues:
    
    1.  `__int128_t f3(__int128_t)` uses the C-style absolute value function, which has the signature `int abs(int)`. Therefore, `n` is first implicitly cast to `int` before the `abs` function is called.
    2.  `__int128_t f4(__int128_t)` uses the C++-style absolute value function. There is no function overload with the signature `__int128_t std::abs(__int128_t)`, so it fails to compile.
    3.  C++ stream output does not support `__int128_t` or `__uint128_t`.
    
    The following is a solution:
    
    ??? note "Corrected Code"
        ```cpp
        #include <cmath>
        #include <iostream>
        
        __int128_t abs(__int128_t n) { return n < 0 ? -n : n; }
        
        std::ostream &operator<<(std::ostream &os, __uint128_t n) {
          if (n > 9) os << n / 10;
          os << (int)(n % 10);
          return os;
        }
        
        std::ostream &operator<<(std::ostream &os, __int128_t n) {
          if (n < 0) {
            os << '-';
            n = -n;
          }
          return os << (__uint128_t)n;
        }
        
        int f1(int n) { return abs(n); }
        
        int f2(int n) { return std::abs(n); }
        
        __int128_t f3(__int128_t n) { return abs(n); }
        
        int main() {
          std::cout << "f1: " << f1(-42) << std::endl;
          std::cout << "f2: " << f2(-42) << std::endl;
          std::cout << "f3: " << f3(-42) << std::endl;
        }
        ```

### Character Types

These are divided into "narrow character types" and "wide character types." Since wide character types are almost never used in competitive programming, only narrow character types are introduced here.

Narrow character types are generally 8 bits wide. In reality, the underlying storage is still an integer, and the correspondence between characters and integers is typically implemented via [ASCII encoding](http://www.asciitable.com/). There are three such types:

-   `signed char`: A signed character type, with a range between $-128 \sim 127$.
-   `unsigned char`: An unsigned character type, with a range between $0 \sim 255$.
-   `char`: Has the same representation and alignment as either `signed char` or `unsigned char`, but is always a distinct type.

    The signedness of `char` depends on the compiler and the target platform: ARM and PowerPC defaults are usually unsigned, while x86 and x64 defaults are usually signed.

    In GCC, you can add `-fsigned-char` or `-funsigned-char` to the compilation flags to treat `char` as `signed char` or `unsigned char`. For other compilers, please refer to their documentation. Note that specifying a signedness different from the architecture default may break the ABI, causing the program to malfunction.

???+ warning "Note"
    Unlike other integer types, `char`, `signed char`, and `unsigned char` are **three distinct types**.
    
    `signed char` and `unsigned char` are generally not used to store characters; in the vast majority of cases, they are treated as integer types.

### Floating-Point Types

Used to store "real numbers" (note that these are not real numbers in the strict mathematical sense, but approximations under certain rules), including the following three:

-   `float`: Single-precision floating-point type. If supported, it matches the IEEE-754 binary32 format.
-   `double`: Double-precision floating-point type. If supported, it matches the IEEE-754 binary64 format.
-   `long double`: Extended-precision floating-point type. If supported, it matches the IEEE-754 binary128 format; otherwise, if supported, it matches the IEEE-754 binary64 extended format; otherwise, it matches a non-IEEE-754 extended floating-point format with precision better than binary64 and a range at least as good as binary64; otherwise, it matches the IEEE-754 binary64 format.

| Floating-Point Format | Bit Width | Maximum Positive Value | Precision (Digits) |
| -------------------------- | --------- | -------------------------- | ---------------- |
| IEEE-754 binary32 format | $32$ | $3.4\times 10^{38}$ | $6\sim 9$ |
| IEEE-754 binary64 format | $64$ | $1.8\times 10^{308}$ | $15\sim 17$ |
| IEEE-754 binary64 extended format | $\geq 80$ | $\geq 1.2\times 10^{4932}$ | $\geq 18\sim 21$ |
| IEEE-754 binary128 format | $128$ | $1.2\times 10^{4932}$ | $33\sim 36$ |

> The smallest negative number in IEEE-754 floating-point format is the negation of the maximum positive number.

Because the `float` type has a smaller range and lower precision, the `double` type is commonly used for floating-point numbers in practical applications.

Additionally, floating-point types support some special values:

-   Infinity (positive or negative): `INFINITY`.
-   Negative zero: `-0.0`, e.g., `1.0 / 0.0 == INFINITY`, `1.0 / -0.0 == -INFINITY`.
-   Not-a-Number (NaN): `std::nan`, `NAN`, generally produced by operations like `0.0 / 0.0`. It is not equal to any value (including itself). Since C++11, `std::isnan` can be used to check if a floating-point number is NaN.

### Void Type

The `void` type is a type with no values. Unlike the types mentioned above, you cannot declare a variable of type `void`. However, functions are allowed to have a `void` return type, indicating that the function does not return a value.

### Null Pointer Type

Please refer to the [corresponding section](./pointer.md#null-pointers) on pointers.

## Fixed-Width Integer Types

Since C++11, support for fixed-width integers has been provided as follows:

-   `<cstdint>`: Provides several fixed-width integer types and macro constants for the maximum and minimum values of each type.
-   `<cinttypes>`: Provides format macro constants for fixed-width integer types used with the `std::fprintf` and `std::fscanf` family of functions.

Fixed-width integers include the following:

-   `intN_t`: Signed integer type with a width **exactly** $N$ bits, e.g., `int32_t`.
-   `int_fastN_t`: The **fastest** signed integer type with a width of **at least** $N$ bits, e.g., `int_fast32_t`.
-   `int_leastN_t`: The **smallest** signed integer type with a width of **at least** $N$ bits, e.g., `int_least32_t`.

Unsigned versions are obtained by prefixing the signed version with the letter 'u', e.g., `uint32_t`, `uint_least8_t`.

The standard requires the implementation of the following 16 types:

`int_fast8_t`, `int_fast16_t`, `int_fast32_t`, `int_fast64_t`,

`int_least8_t`, `int_least16_t`, `int_least32_t`, `int_least64_t`,

`uint_fast8_t`, `uint_fast16_t`, `uint_fast32_t`, `uint_fast64_t`,

`uint_least8_t`, `uint_least16_t`, `uint_least32_t`, `uint_least64_t`.

The vast majority of compilers also implement the following 8 types:

`int8_t`, `int16_t`, `int32_t`, `int64_t`,

`uint8_t`, `uint16_t`, `uint32_t`, `uint64_t`.

If a type is implemented, the C++ standard requires providing macro constants representing the maximum value, minimum value, and bit width. The format is to take the type name, remove the `_t` suffix, convert to uppercase, and add the suffix:

-   `_MAX` represents the maximum value, e.g., `INT32_MAX` is the maximum value of `int32_t`.
-   `_MIN` represents the minimum value, e.g., `INT32_MIN` is the minimum value of `int32_t`.

???+ warning "Note"
    Fixed-width integer types are essentially type aliases for ordinary integer types, so mixing fixed-width integer types and ordinary integer types may affect cross-platform compilation. For example:
    
    ???+ note "Example Code"
        ```cpp
        #include <algorithm>
        #include <cstdint>
        #include <iostream>
        
        int main() {
          long long a;
          int64_t b;
          std::cin >> a >> b;
          std::cout << std::max(a, b) << std::endl;
          return 0;
        }
        ```
    
    `int64_t` is generally `long long int` on 64-bit Windows, but `long int` on 64-bit Linux. Therefore, this code will fail to compile when using GCC on 64-bit Linux, but will compile when using MSVC on 64-bit Windows, because `std::max` requires both input arguments to be of the same type.

Additionally, C++ provides the `std::numeric_limits` class template in `<limits>` to query properties of various arithmetic types, such as maximum value, minimum value, whether it is an integer type, whether it is signed, etc.

```cpp
#include <cstdint>
#include <limits>

std::numeric_limits<int32_t>::max();  // Maximum value of int32_t, 2,147,483,647
std::numeric_limits<int32_t>::min();  // Minimum value of int32_t, -2,147,483,648

std::numeric_limits<double>::min();  // Minimum positive normalized value of double,
                                     // Approximately 2.22507e-308
std::numeric_limits<double>::epsilon();  // Difference between 1.0 and the next representable double,
                                         // Approximately 2.22045e-16
```

## Type Conversion

Sometimes (e.g., when a function accepts an `int` parameter but a `double` variable is passed), we need to convert one type into another.

The type conversion mechanism in C++ is quite complex. Here, we mainly introduce two types of conversions for basic data types: numeric promotion and numeric conversion.

### Numeric Promotion

During numeric promotion, the value itself remains unchanged.

???+ note "Note"
    C-style variadic argument lists undergo default argument promotion when passed by value. For example:
    
    ???+ note "Example Code"
        ```c
        #include <stdarg.h>
        #include <stdio.h>
        
        void test(int tot, ...) {
          va_list valist;
          int i;
        
          // Initialize variable argument list
          va_start(valist, tot);
        
          for (i = 0; i < tot; ++i) {
            // Get the value of the i-th variable
            double xx = va_arg(valist, double);  // Correct
            // float xx = va_arg(valist, float); // Wrong
        
            // Output the underlying storage of the i-th variable
            printf("i = %d, value = 0x%016llx\n", i, *(long long *)(&xx));
          }
        
          // Clean up variable argument list memory
          va_end(valist);
        }
        
        int main() {
          float f;
          double fd, d;
          f = 123.;   // 0x42f60000
          fd = 123.;  // 0x405ec00000000000
          d = 456.;   // 0x407c800000000000
          test(3, f, fd, d);
        }
        ```
    
    When calling `test`, `f` is promoted to `double`, so the underlying storage content is the same as `fd`, and the output is:
    
    ```text
    i = 0, value = 0x405ec00000000000
    i = 1, value = 0x405ec00000000000
    i = 2, value = 0x407c800000000000
    ```
    
    If you change `double xx = va_arg(valist, double);` to `float xx = va_arg(valist, float);`, GCC should issue a warning similar to the following:
    
    ```text
    In file included from test.c:2:
    test.c: In function 'test':
    test.c:14:35: warning: 'float' is promoted to 'double' when passed through '...'
      14 |         float xx = va_arg(valist, float);
         |                                   ^
    test.c:14:35: note: (so you should pass 'double' not 'float' to 'va_arg')
    test.c:14:35: note: if this code is reached, the program will abort
    ```
    
    The program will terminate before outputting.
    
    This also explains why the `%f` specifier in `printf` can match both `float` and `double`.

#### Integral Promotion

Prvalues of small integer types (such as `char`) can be converted to prvalues of larger integer types (such as `int`).

Specifically, arithmetic operators do not accept types smaller than `int` as their arguments. After lvalue-to-rvalue conversion, integral promotion is automatically applied if applicable.

Specifically, the rules are as follows:

-   If the source type is `signed char` or `signed short / short`, it can be promoted to `int`.
-   If the source type is `unsigned char` or `unsigned short`, if `int` can represent the entire range of the source type, it can be promoted to `int`; otherwise, it can be promoted to `unsigned int`. (As of `C++20`, `char8_t` also follows this rule.)
-   The promotion rule for `char` depends on whether its underlying type is `signed char` or `unsigned char`.
-   The `bool` type can be converted to `int`: `false` becomes `0`, `true` becomes `1`.
-   If the target type's range includes the source type, and the source type's range cannot be contained by `int` and `unsigned int`, the source type can be promoted to the target type.[^note12]

???+ warning "Note"
    `char` -> `short` is not a numeric promotion, because `char` must first be promoted to `int / unsigned int`, and subsequently `int / unsigned int` -> `short` does not satisfy the conditions for numeric promotion.

For example (assuming `int` is 32 bits, `unsigned short` is 16 bits, `signed char` and `unsigned char` are 8 bits, and `bool` is 1 bit):

-   `(signed char)'\0' - (signed char)'\xff'` will first promote `(signed char)'\0'` to `(int)0` and `(signed char)'\xff'` to `(int)-1`, then perform the operation between `int`s, resulting in `(int)1`.
-   `(unsigned char)'\0' - (unsigned char)'\xff'` will first promote `(unsigned char)'\0'` to `(int)0` and `(unsigned char)'\xff'` to `(int)255`, then perform the operation between `int`s, resulting in `(int)-255`.
-   `false - (unsigned short)12` will first promote `false` to `(int)0` and `(unsigned short)12` to `(int)12`, then perform the operation between `int`s, resulting in `(int)-12`.

#### Floating-Point Promotion

Floating-point numbers with smaller bit widths can be promoted to floating-point numbers with larger bit widths (for example, when a `float` variable and a `double` variable perform an arithmetic operation, the `float` variable is promoted to `double`), and the value remains unchanged.

### Numeric Conversion

During numeric conversion, the value may change.

???+ warning "Note"
    Numeric promotion takes precedence over numeric conversion. For example, `bool` to `int` is a numeric promotion, not a numeric conversion.

#### Integer Conversion

-   If the target type is an unsigned integer type with a bit width of $x$, the result of the conversion is the original value modulo $2^x$.

    -   If the target type's bit width is greater than the source type's bit width:

        -   If the source type is a signed type, sign extension is generally performed before conversion.

            For example:

            -   When converting `(short)-1` (`(short)0b1111'1111'1111'1111`) to `unsigned int`, sign extension is performed first, resulting in `0b1111'1111'1111'1111'1111'1111'1111'1111`, followed by integer conversion, yielding `(unsigned int)4'294'967'295` (`(unsigned int)0b1111'1111'1111'1111'1111'1111'1111'1111`).
            -   When converting `(short)32'767` (`(short)0b0111'1111'1111'1111`) to `unsigned int`, sign extension is performed first, resulting in `0b0000'0000'0000'0000'0111'1111'1111'1111`, followed by integer conversion, yielding `(unsigned int)32'767` (`(unsigned int)0b0000'0000'0000'0000'0111'1111'1111'1111`).

        -   If the source type is an unsigned type, zero extension is performed first before conversion.

            For example, when converting `(unsigned short)65'535` (`(unsigned short)0b1111'1111'1111'1111`) to `unsigned int`, zero extension is performed first, resulting in `0b0000'0000'0000'0000'1111'1111'1111'1111`, followed by integer conversion, yielding `(unsigned int)65'535` (`(unsigned int)0b0000'0000'0000'0000'1111'1111'1111'1111`).

    -   If the target type's bit width is not greater than the source type's bit width, truncation is performed first before conversion.

        For example, when converting `(unsigned int)4'294'967'295` (`(unsigned int)0b1111'1111'1111'1111'1111'1111'1111'1111`) to `unsigned short`, truncation is performed first, resulting in `0b1111'1111'1111'1111`, followed by integer conversion, yielding `(unsigned short)65'535` (`(unsigned short)0b1111'1111'1111'1111`).

-   If the target type is a signed integer type with a bit width of $x$, then **in general**, the result of the conversion can be considered the original value modulo $2^x$.[^note13]

    For example, when converting `(unsigned int)4'294'967'295` (`(unsigned int)0b1111'1111'1111'1111'1111'1111'1111'1111`) to `short`, the result is `(short)-1` (`(short)0b1111'1111'1111'1111`).

-   If the target type is `bool`, it is a [Boolean Conversion](#boolean-conversion).

-   If the source type is `bool`, `false` is converted to 0 of the corresponding type, and `true` is converted to 1 of the corresponding type.

#### Floating-Point Conversion

When a floating-point number with a larger bit width is converted to a floating-point number with a smaller bit width, the value is rounded to the nearest value representable in the target type.

#### Floating-Point and Integer Conversion

-   When a floating-point number is converted to an integer, the entire fractional part of the floating-point number is discarded.

    If the target type is `bool`, it is a [Boolean Conversion](#boolean-conversion).

-   When an integer is converted to a floating-point number, it is rounded to the nearest value representable in the target type.

    If the value cannot fit into the target type, the behavior is undefined.

    If the source type is `bool`, `false` is converted to zero, and `true` is converted to one.

#### Boolean Conversion

When converting other types to `bool`, zero values are converted to `false`, and non-zero values are converted to `true`.

## Defining Variables

Simply put[^note14], to define a variable, you need to include a type specifier (to indicate the type of the variable) and the name of the variable to be defined.

For example, the following statements are all variable definitions.

```cpp
int oi;
double wiki;
char org = 'c';
```

In the program segments we have encountered so far, variables defined inside curly braces are local variables, while variables defined outside of any curly braces are global variables. There are exceptions, but you do not need to know them yet.

Global variables defined without an initial value are initialized to $0$. Local variables do not have this property and must be manually initialized; otherwise, it may lead to hard-to-find bugs.

## Variable Scope

Scope is the code block in which a variable can be accessed.

The scope of a global variable begins at its point of definition[^note15] and ends at the end of the file.

The scope of a local variable begins at its point of definition and ends at the end of the code block.

A code block consists of a set of statements enclosed by a pair of curly braces.

```cpp
int g = 20;  // Define global variable

int main() {
  int g = 10;         // Define local variable
  printf("%d\n", g);  // Output g
  return 0;
}
```

If a variable with the same name is defined in an inner block of a code block, the variable in the outer block cannot be accessed within the inner block.

For example, in the code above, the output value of $g$ will be $10$. Therefore, to prevent accidental errors, please try to avoid naming local variables the same as global variables.

## Constants

Constants are fixed values that do not change during the execution of the program.

The value of a constant cannot be modified after it is defined. Simply add the `const` keyword during definition.

```cpp
const int a = 2;
a = 3;
```

If you attempt to modify the value of a constant, the compiler will report an error: `error: assignment of read-only variable 'a'`.

## References and Notes

1.  [Working Draft, Standard for Programming Language C++](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/n4917.pdf)
2.  [Type - cppreference.com](https://zh.cppreference.com/w/cpp/language/type)
3.  C language [Arithmetic types - cppreference.com](https://zh.cppreference.com/w/c/language/arithmetic_types)
4.  [Fundamental types - cppreference.com](https://zh.cppreference.com/w/cpp/language/types)
5.  [Fixed-width integer types (since C++11) - cppreference.com](https://zh.cppreference.com/w/cpp/types/integer)
6.  William Kahan (1 October 1997).["Lecture Notes on the Status of IEEE Standard 754 for Binary Floating-Point Arithmetic"](https://people.eecs.berkeley.edu/~wkahan/ieee754status/IEEE754.PDF).
7.  [Implicit conversion - cppreference.com](https://zh.cppreference.com/w/cpp/language/implicit_conversion)
8.  [Declarations - cppreference](https://zh.cppreference.com/w/cpp/language/declarations)
9.  [Scope - cppreference.com](https://zh.cppreference.com/w/cpp/language/scope)

[^note10]: See <https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3054.pdf>

[^note11]: Including array types, reference types, pointer types, class types, function types, etc. Since this article is aimed at beginners, these are not introduced in detail here. Please refer to [Type - cppreference.com](https://zh.cppreference.com/w/cpp/language/type) for details.

[^note12]: Excluding wide character types, bit-fields, and enumeration types; see [Integral conversion - cppreference](https://zh.cppreference.com/w/cpp/language/implicit_conversion#.E6.95.B4.E5.9E.8B.E8.BD.AC.E6.8D.A2) for details.

[^note13]: Effective since C++20. Before C++20, the result was implementation-defined. See [Integral conversion - cppreference](https://zh.cppreference.com/w/cpp/language/implicit_conversion#.E6.95.B4.E5.9E.8B.E8.BD.AC.E6.8D.A2) for details.

[^note14]: When defining a variable, other specifiers can be included in addition to the type specifier. See [Declarations - cppreference](https://zh.cppreference.com/w/cpp/language/declarations) for details.

[^note15]: A more accurate term is [Point of declaration](https://zh.cppreference.com/w/cpp/language/scope#.E5.A3.B0.E6.98.8E.E7.82.B9).

[^note16]: Before C++20, it was stipulated that signed integers must at least cover the representation range of [ones' complement](../math/bit.md#integers-and-bit-sequences) (i.e., $-2^{x-1}+1 \sim 2^{x-1}-1$), but in practice, the vast majority of implementations used [two's complement](../math/bit.md#integers-and-bit-sequences); since C++20, it is further stipulated that signed integers must use two's complement implementation. See [Range of values - cppreference](https://en.cppreference.com/w/cpp/language/types.html#Range_of_values) for details.
