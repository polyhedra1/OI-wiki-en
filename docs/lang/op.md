author: aofall, greyqz, Ir1d, Link-cute, Marcythm, ouuan, Shen-Linwood, sshwy, StudyingFather

## Arithmetic Operators

| Operator | Function |
| :--- | :--- |
| `+` (unary) | Positive |
| `-` (unary) | Negative |
| `*` (binary) | Multiplication |
| `/` | Division |
| `%` | Modulo |
| `+` (binary) | Addition |
| `-` (binary) | Subtraction |

??? note "Unary and Binary Operators"
    A unary operator is an operator that takes only one operand, while a binary operator takes two operands. For example, in `1 + 2`, the plus sign is a binary operator, taking `1` and `2` as its operands. Additionally, C++ has one ternary operator: `?:`.

There are two unary arithmetic operators (positive, negative) and five binary arithmetic operators (multiplication, division, modulo, addition, subtraction). Unary operators have the highest precedence.

The modulo operator `%` is used to calculate the remainder of the division of two integers.

The `-` symbol acts as a subtraction operator when used as a binary operator (e.g., `2-1`), and as a negation operator when used as a unary operator (e.g., `-1`).

Usage is as follows:

`op=x-y*z`

The value of `op` follows the standard mathematical rules of precedence for addition, subtraction, multiplication, and division. Operations with higher precedence are performed first; for operations with the same precedence, the associativity of the operators determines the order. Parentheses can be used to increase precedence.

### Type Conversion in Arithmetic Operations

For binary arithmetic operators, if both operands are of the same type, no [type conversion](./var.md#type-conversion) occurs, and the result is of that type. Otherwise, type conversion is performed to make the types consistent; see [Type Conversion](./var.md#type-conversion) for the rules.

For example, given an integer (`int`) variable $x$ and a double-precision floating-point (`double`) variable $y$:

- The result of `x/3` will be an integer.
- The result of `x/3.0` will be a double-precision floating-point number.
- The result of `x/y` will be a double-precision floating-point number.
- The result of `x*1/3` will be an integer.
- The result of `x*1.0/3` will be a double-precision floating-point number.

## Bitwise Operators

See also: [Bitwise Operations](../math/bit.md#bitwise-operations).

| Operator | Function |
| :--- | :--- |
| `~` | Bitwise NOT |
| `&` (binary) | Bitwise AND |
| `|` | Bitwise OR |
| `^` | Bitwise XOR |
| `<<` | Bitwise Left Shift |
| `>>` | Bitwise Right Shift |

For the meaning of bitwise operations, please refer to the [Bitwise Operations](../math/bit.md) page. Note that the precedence of bitwise operators is lower than that of arithmetic operators (except for bitwise NOT), and bitwise AND, OR, and XOR have lower precedence than comparison operators (see [C++ Operator Precedence Table](#c-operator-precedence-table)). Therefore, use them with caution and add parentheses when necessary.

The behavior of shift operations is undefined in the following cases:

1. The right operand (the shift count) is negative.
2. The right operand is greater than or equal to the number of bits in the left operand.

For example, for an `int32_t` variable `a`, both `a<<-1` and `a<<32` are undefined.

For left shift operations on non-negative signed numbers, you must ensure that the result can be represented by the type of the original number; otherwise, the behavior is undefined.[^note1] Left shifting a negative number is also undefined.[^note2]

For right shift operations, the bits shifted out on the right are discarded. The behavior on the left is more complex: for unsigned numbers, the left side is filled with $0$[^note3]; for signed numbers, the sign bit (the highest bit, which is $0$ for non-negative numbers and $1$ for negative numbers) is used to fill the vacated positions.[^note4]

## Increment/Decrement Operators

Sometimes we need to increase a variable by 1 (increment) or decrease it by 1 (decrement). The increment operator `++` and decrement operator `--` are used for this purpose.

Increment/decrement operators can be placed before or after a variable. Placing them before is called prefix, and placing them after is called suffix. When used alone, there is no special difference between prefix and suffix, but if you need to use the value of the expression, you must be careful. For details, see the examples in the [References](./reference.md) section.

```cpp
i = 100;

op1 = i++;  // op1 = 100, assign i to op1 first, then i = i + 1

i = 100;

op2 = ++i;  // op2 = 101, increment i first, then assign to op2

i = 100;

op3 = i--;  // op3 = 100, assign to op3 first, then i = i - 1

i = 100;

op4 = --i;  // op4 = 99, decrement i first, then assign to op4
```

## Compound Assignment Operators

Compound assignment operators are shorthand forms of expressions. They can be divided into compound arithmetic operators (`+=`, `-=`, `*=`, `/=`, `%=`) and compound bitwise operators (`&=`, `|=`, `^=`, `<<=`, `>>=`).

For example, `op = op + 2` can be written as `op += 2`, `op = op - 2` as `op -= 2`, and `op = op * 2` as `op *= 2`.

## Conditional Operator

The conditional operator can be seen as a shorthand for an `if` statement. In `a ? b : c`, if the expression `a` is true, the result of the conditional expression is `b`; otherwise, the result is `c`.

## Comparison Operators

| Operator | Function |
| :--- | :--- |
| `>` | Greater than |
| `>=` | Greater than or equal to |
| `<` | Less than |
| `<=` | Less than or equal to |
| `==` | Equal to |
| `!=` | Not equal to |

It is important to distinguish between the equality operator `==` and the assignment operator `=`. This is especially critical in conditional statements.

`if (op=1)` and `if (op==1)` look similar, but their actual functions are very different. The first statement assigns `1` to `op`; if the assigned value is non-zero, it evaluates to true, so the condition is always satisfied, failing to perform a check. The second statement correctly checks the value of `op`.

## Logical Operators

| Operator | Function |
| :--- | :--- |
| `&&` | Logical AND |
| `||` | Logical OR |
| `!` | Logical NOT |

```cpp
Result = op1 && op2;  // Result is true if both op1 and op2 are true

Result = op1 || op2;  // Result is true if either op1 or op2 is true

Result = !op1;  // Result is true if op1 is false
```

**Built-in** `&&` and `||` operators perform short-circuit evaluation (if the result is known after evaluating the first operand, the second operand is not evaluated). Overloaded operators do not have this property and always evaluate both operands.

## Comma Operator

The comma operator separates multiple expressions. The expressions are evaluated sequentially from left to right, and the value of the entire expression is the value of the last expression. The comma operator has the **lowest** precedence of all operators.

```cpp
exp1, exp2, exp3;  // The final value is the result of exp3.

Result = 1 + 2, 3 + 4, 5 + 6;
// Result is 3 instead of 11 because the assignment operator '='
// has higher precedence than the comma operator, so assignment occurs first.

Result = (1 + 2, 3 + 4, 5 + 6);

// To get the result of the comma operation, enclose the expression in parentheses,
// then Result will be 11.
```

## Member Access Operators

| Operator | Function |
| :--- | :--- |
| `[]` | Array subscript |
| `.` | Object member |
| `&` (unary) | Address-of/Get reference |
| `*` (unary) | Indirection/Dereference |
| `->` | Pointer member |

These operators are used to access object members or memory. Except for `.`, all of the above operators can be overloaded. For content related to `&`, `*`, and `->`, please read the [Pointers](./pointer.md) and [References](./reference.md) tutorials. Two rarely used operators, `.*` and `->*`, are omitted here; their specific usage can be found in the [C++ Language Manual](https://zh.cppreference.com/w/cpp/language/operator_member_access).

```cpp
auto result1 = v[1];  // Get the object at index 1 in v
auto result2 = p.q;   // Get member q of object p
auto result3 = p -> q;  // Get member q of the object pointed to by p, equivalent to (*p).q
auto result4 = &v;      // Get a pointer to v
auto result5 = *v;      // Get the object pointed to by pointer v
```

## C++ Operator Precedence Table

Adapted from [C++ Operator Precedence - cppreference](https://zh.cppreference.com/w/cpp/language/operator_precedence).

| Operator | Description | Example | Overloadable |
| :---: | :---: | :---: | :---: |
| **Level 1** | | | |
| `::` | Scope resolution | `Class::age = 2;` | No |
| **Level 2** | | | |
| `++` | Post-increment | `for (int i = 0; i < 10; i++) cout << i;` | Yes |
| `--` | Post-decrement | `for (int i = 10; i > 0; i--) cout << i;` | Yes |
| `type() type{}` | Type conversion | `unsigned int a = unsigned(3.14);` | Yes |
| `()` | Function call | `isdigit('1')` | Yes |
| `[]` | Array subscript | `array[4] = 2;` | Yes |
| `.` | Object member access | `obj.age = 34;` | No |
| `->` | Pointer member access | `ptr->age = 34;` | Yes |
| **Level 3** (Right-to-left) | | | |
| `++` | Pre-increment | `for (i = 0; i < 10; ++i) cout << i;` | Yes |
| `--` | Pre-decrement | `for (i = 10; i > 0; --i) cout << i;` | Yes |
| `+` | Positive | `int i = +1;` | Yes |
| `-` | Negative | `int i = -1;` | Yes |
| `!` | Logical NOT | `if (!done) …` | Yes |
| `~` | Bitwise NOT | `flags = ~flags;` | Yes |
| `(type)` | C-style cast | `int i = (int) floatNum;` | Yes |
| `*` | Dereference | `int data = *intPtr;` | Yes |
| `&` | Address-of | `int *intPtr = &data;` | Yes |
| `sizeof` | Size of type | `int size = sizeof floatNum; int size = sizeof(float);` | No |
| `new` | Dynamic allocation | `long *pVar = new long; MyClass *ptr = new MyClass(args);` | Yes |
| `new []` | Dynamic array allocation | `long *array = new long[n];` | Yes |
| `delete` | Dynamic deallocation | `delete pVar;` | Yes |
| `delete []` | Dynamic array deallocation | `delete [] array;` | Yes |
| **Level 4** | | | |
| `.*` | Pointer-to-member | `obj.*var = 24;` | No |
| `->*` | Pointer-to-member | `ptr->*var = 24;` | Yes |
| **Level 5** | | | |
| `*` | Multiplication | `int i = 2 * 4;` | Yes |
| `/` | Division | `float f = 10.0 / 3.0;` | Yes |
| `%` | Modulo | `int rem = 4 % 3;` | Yes |
| **Level 6** | | | |
| `+` | Addition | `int i = 2 + 3;` | Yes |
| `-` | Subtraction | `int i = 5 - 1;` | Yes |
| **Level 7** | | | |
| `<<` | Bitwise left shift | `int flags = 33 << 1;` | Yes |
| `>>` | Bitwise right shift | `int flags = 33 >> 1;` | Yes |
| **Level 8** | | | |
| `<=>` | Three-way comparison | `if ((i <=> 42) < 0) ...` | Yes |
| **Level 9** | | | |
| `<` | Less than | `if (i < 42) ...` | Yes |
| `<=` | Less than or equal to | `if (i <= 42) ...` | Yes |
| `>` | Greater than | `if (i > 42) ...` | Yes |
| `>=` | Greater than or equal to | `if (i >= 42) ...` | Yes |
| **Level 10** | | | |
| `==` | Equal to | `if (i == 42) ...` | Yes |
| `!=` | Not equal to | `if (i != 42) ...` | Yes |
| **Level 11** | | | |
| `&` | Bitwise AND | `flags = flags & 42;` | Yes |
| **Level 12** | | | |
| `^` | Bitwise XOR | `flags = flags ^ 42;` | Yes |
| **Level 13** | | | |
| `|` | Bitwise OR | `flags = flags | 42;` | Yes |
| **Level 14** | | | |
| `&&` | Logical AND | `if (conditionA && conditionB) ...` | Yes |
| **Level 15** | | | |
| `||` | Logical OR | `if (conditionA || conditionB) ...` | Yes |
| **Level 16** (Right-to-left) | | | |
| `? :` | Conditional | `int i = a > b ? a : b;` | No |
| `throw` | Throw exception | `throw EClass("Message");` | No |
| `=` | Assignment | `int a = b;` | Yes |
| `+=` | Add assignment | `a += 3;` | Yes |
| `-=` | Subtract assignment | `b -= 4;` | Yes |
| `*=` | Multiply assignment | `a *= 5;` | Yes |
| `/=` | Divide assignment | `a /= 2;` | Yes |
| `%=` | Modulo assignment | `a %= 3;` | Yes |
| `<<=` | Left shift assignment | `flags <<= 2;` | Yes |
| `>>=` | Right shift assignment | `flags >>= 2;` | Yes |
| `&=` | AND assignment | `flags &= new_flags;` | Yes |
| `^=` | XOR assignment | `flags ^= new_flags;` | Yes |
| `|=` | OR assignment | `flags |= new_flags;` | Yes |
| **Level 17** | | | |
| `,` | Comma | `for (i = 0, j = 0; i < 10; i++, j++) ...` | Yes |

[^note1]: This refers to the case where the result cannot be represented in the result type (e.g., shifting into the sign bit of a signed integer).
[^note2]: Left shifting a negative number is undefined behavior in C++ standards prior to C++20.
[^note3]: This is known as a logical right shift.
[^note4]: This is known as an arithmetic right shift.

Note that `const_cast`, `static_cast`, `dynamic_cast`, `reinterpret_cast`, `typeid`, `sizeof...`, `noexcept`, and `alignof` are not listed in the table because their usage syntax is identical to function calls, and thus they do not cause ambiguity.

## References and Notes

[^note1]: Before C++20, if the original value was of a signed type and the result after shifting could be represented by the unsigned version of the original type, the result was [converted](../lang/var.md#type-conversion) to the corresponding signed value; otherwise, the behavior was undefined. For unsigned numbers, left shifting discarded the bits shifted out of the result type. Since C++20, `a << b` is defined as the value of $a\cdot 2^b$ modulo $2^N$ (where $N$ is the bit width of the result type). That is, for both signed and unsigned numbers, left shifting simply discards the bits shifted out of the result type (i.e., [Arithmetic/Logical Left Shift](../math/bit.md#bit-shifts)).

[^note2]: Before C++20. For behavior since C++20, see [^note1].

[^note3]: That is, [Logical Right Shift](../math/bit.md#bit-shifts).

[^note4]: That is, [Arithmetic Right Shift](../math/bit.md#bit-shifts). Before C++20, signed right shift was implementation-defined, though most implementations used arithmetic right shift. Since C++20, `a >> b` is defined as $\lfloor a/2^b\rfloor$, so the right shift operation for signed numbers is arithmetic right shift.
