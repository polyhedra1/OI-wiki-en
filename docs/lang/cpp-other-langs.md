This article introduces the differences between C++ and other commonly used languages, with a focus on the important or easily overlooked differences between C and C++. Although C++ is almost a superset of C and mixing C/C++ code generally does not cause problems, understanding the key differences between C and C++ helps avoid some strange bugs. If you are an OIer whose primary language is C, this article will also help you get started with C++ more smoothly. For the unique features added in C++ compared to C, please read the tutorial in the [C++ Advanced](./class.md) section. In addition, this article briefly introduces the differences between Python, Java, and C++.

## Differences Between C and C++

### Macros and Templates

One of the original purposes of C++ templates was to replace macro definitions. Learning template programming is an important step in moving from C to C++. Unlike the text substitution of macros, templates receive more comprehensive compiler checks during compilation, which makes it easier to write more robust code. Since C++11, template features have supported variable-length template parameter packs, which can be used to replace variable-length functions in C while ensuring type safety.

### Pointers and References

You can still use C-style pointers in C++, but when passing variables, it is more recommended to use C++'s [reference](./reference.md) feature to achieve similar functionality. Since the object pointed to by a reference cannot be null, it avoids some null-pointer access issues. However, pointers are flexible and still have their uses. It is worth mentioning that C's `NULL` null pointer has a type-safe alternative, `nullptr`, starting from C++11. References and pointers can be converted to each other via the [`*` and `&` operators](./op.md).

### bool

See also [Boolean Type](var.md#boolean-type).

Unlike C++, the C language did not originally have a boolean type.

The C99 standard added the `_Bool` keyword (along with the equivalent `bool` macro) as well as the `true` and `false` macros. If you need to use the `bool`, `true`, and `false` macros, you need to include the `stdbool.h` header file in your program. Using `_Bool`, however, does not require including any additional header files.

```c
bool x = true;  // stdbool.h needs to be included
_Bool x = 1;    // stdbool.h does not need to be included
```

Starting from C23, `true`, `false`, and `bool` became keywords in the C language, and using them no longer requires including the `stdbool.h` header file, while `_Bool` is retained as an alternative spelling for `bool` [^boolean-keyword].

The table below shows the support for the bool type across different C standards and compares it with C++:

| Language Standard | `bool` | `true`/`false` | `_Bool` |
| ----------------- | ------ | -------------- | ------- |
| C89 | / | / | Reserved [^reserved-identifiers] |
| Since C99, before C23 | Macro, equivalent to `_Bool`, requires `stdbool.h` header file | Macro, `true` is equivalent to `1`, `false` is equivalent to `0`, requires `stdbool.h` header file | Keyword |
| Since C23 | Keyword | Keyword | Alternative spelling for the `bool` keyword |
| C++ | Keyword | Keyword | Reserved [^reserved-identifiers] |

### struct

Although the concept of a struct exists in both C and C++, the entities they represent cannot be used interchangeably! A struct in C is used to describe a fixed memory organization structure, whereas a struct in C++ is simply a class, **with the only difference being that its members and inheritance behavior are public by default**, whereas ordinary classes have private members by default. This distinction is especially critical when writing mixed C/C++ code.

In addition, declaring a struct in C++ does not require the verbosity of C. C version:

```c
typedef struct Node_t {
  struct Node_t *next;
  int key;
} Node;
```

C++ version:

```cpp
struct Node {
  Node *next;
  int key;
};
```

### const

In C, `const` only has the functionality of restricting a variable from being modified. In C++, due to the introduction of many new features, `const` has more use cases. The successor to `const` from C in C++ is `constexpr`, while the usage of `const` in C++ is described on the [Constants](./const.md) page.

### Memory Allocation

C++ introduces the `new` and `delete` keywords to allocate space on the "free store", which can be the heap or the static storage area; these were introduced to support "classes". Among them, `delete[]` can also directly release the memory of dynamic arrays, which is very convenient. The `new` and `delete` keywords call the type's constructor and destructor. Compared to the `malloc()`, `realloc()`, and `free()` functions in C, they provide better support for types, but are less efficient than those C functions.

In short, if the object for which you need to dynamically allocate memory is a primitive type or an array of them, you can use `malloc()` for more efficient memory allocation; however, if the newly created object is a non-primitive type, it is recommended to use `new` to obtain safety checks. It is worth noting that although both `new` and `malloc()` return pointers, pointers created with `new` **must** be reclaimed using `delete`, and pointers created with `malloc()` must be reclaimed using `free()`, otherwise there is a risk of memory leaks.

### Variable Declarations

Before C99, C variable declarations had to be placed at the beginning of a statement block. C++ and C99 onwards do not have this restriction.

### Variable-Length Arrays (VLAs)

Since C99, the C language supports VLAs (Variable-Length Arrays), whereas C++ has never supported them.

### Struct Initialization

Since C99, the C language supports [designated initializers](https://en.cppreference.com/w/c/language/struct_initialization) for structs (although it was an optional feature in C11). C++ did not support ordered designated initialization until C++20, and features supported by C—such as out-of-order, nesting, mixing with ordinary initializers, and array designated initializers—are not supported in C++ [^cpp-designated-init].

### Comment Syntax

C++ style single-line comments `//` were not supported in C before C99.

## Differences Between Python and C++

Python is currently the most commonly used language in the field of machine learning. Compared to C++, Python's advantages lie in its ease of learning and practice. Python has simpler and more direct syntax; for example, when defining variables, there is no need to declare their types in advance. However, this simplicity comes at a cost. Python sacrifices performance compared to C++. C++ is suitable for almost all platforms (including embedded systems) and has faster execution speed, whereas Python can only be used on certain platforms that support high-level languages. C++ is closer to the hardware, so it can be used to write operating systems.

## Differences Between Java and C++

Java and C++ are both object-oriented languages and share object-oriented paradigms (encapsulation, inheritance, polymorphism). Because object-oriented programming has many excellent features (such as inheritance and composition), the two have great reusability. Therefore, compared to Python, Java and C++ are much more similar.

The biggest difference between the two is that Java has the JVM mechanism. JVM stands for Java Virtual Machine. One of the important characteristics of the Java language is platform independence, and the Java Virtual Machine is the key to achieving this feature. If a typical high-level language is to run on different platforms, it must at least be compiled into different target codes. With the introduction of the Java Virtual Machine, Java programs do not need to be recompiled when running on different platforms. The Java Virtual Machine abstracts away platform-specific details, so the Java compiler only needs to generate target code (bytecode) that runs on the virtual machine, and this code can run on multiple platforms without modification.

Because of this feature, Java is frequently used for developing programs that need to be ported to different platforms. However, because compiling Java programs requires starting from bytecode, Java's performance is not as good as C++.

## References

[^cpp-designated-init]: <https://en.cppreference.com/w/cpp/language/aggregate_initialization>

[^boolean-keyword]: <https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3054.pdf>.

[^reserved-identifiers]: Both C and C++ stipulate that identifiers starting with an underscore followed by an uppercase letter are reserved identifiers. See <https://en.cppreference.com/w/c/language/identifier> for details.
