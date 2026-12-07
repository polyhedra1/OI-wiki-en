author: tsagaanbar, Enter-tainer, Xeonacid

## Variable Addresses and Pointers

In a program, all data has a storage address. While the physical memory location of a variable may differ each time a program runs, we can still use program statements to obtain the address of data in memory.

An address is also a piece of data. A variable that stores an address is called a "pointer variable," or simply a "pointer."

???+ note "Size of a Pointer Variable"
    The size of a pointer variable varies depending on the environment. On a 32-bit machine, an address is represented by a 32-bit integer, so a pointer is 4 bytes. On a 64-bit machine, an address is represented by a 64-bit integer, making a pointer 8 bytes.

An address is just a piece of data representing a location. To handle different types of data, "pointer variables" also have different types. For example, an `int` pointer variable stores an address that corresponds to the starting address of a 32-bit memory block; a `char` pointer variable stores an address corresponding to the starting address of an 8-bit memory block.

In fact, users can also declare pointer variables that point to other pointer variables.

If a user defines a structure:

```cpp
struct ThreeInt {
  int a;
  int b;
  int c;
};
```

Then a pointer variable of type `ThreeInt` corresponds to a memory block of 3 × 32 = 96 bits.

## Pointer Declaration and Usage

In C/C++, the type of a pointer variable is the type name followed by an asterisk `*`. For example, the type name for an `int` pointer variable is `int*`.

We can use the `&` operator to obtain the address of a variable.

To access the memory space corresponding to a pointer's address (also known as the space the pointer **points to**), we need to **dereference** the pointer variable using the `*` operator.

```cpp
int main() {
  int a = 123;  // a: 123
  int* pa = &a;
  *pa = 321;  // a: 321
}
```

The same applies to structure variables. To access a member of the structure pointed to by a pointer, you need to dereference the pointer first and then use the `.` member access operator. However, it is recommended to use the "arrow" operator `->` for a more concise syntax.

```cpp
struct ThreeInt {
  int a;
  int b;
  int c;
};

int main() {
  ThreeInt x{1, 2, 3}, y{6, 7, 8};
  ThreeInt* px = &x;
  (*px) = y;    // x: {6,7,8}
  (*px).a = 4;  // x: {4,7,8}
  px->b = 5;    // x: {4,5,8}
}
```

## Pointer Arithmetic

Pointer variables can also perform addition and subtraction operations **with integers**. For an `int` pointer, adding 1 (incrementing) shifts the pointed address by 32 bits (i.e., 4 bytes); adding 2 shifts the address by 2 × 32 = 64 bits. Similarly, for a `char` pointer, each increment shifts the address by 8 bits (i.e., 1 byte).

### Accessing Arrays Using Pointer Arithmetic

As mentioned earlier, an array is a contiguous block of memory. In C/C++, using the array name directly yields the starting address of the array.

```cpp
int main() {
  int a[3] = {1, 2, 3};
  int* p = a;  // p points to a[0]
  *p = 4;      // a: [4, 2, 3]
  p = p + 1;   // p points to a[1]
  *p = 5;      // a: [4, 5, 3]
  p++;         // p points to a[2]
  *p = 6;      // a: [4, 5, 6]
}
```

When accessing elements in an array via a pointer, "pointer arithmetic" is often required—in other words, accessing an element by adding an offset to a base address (the starting address of the array).

We commonly use the `[]` operator to access an element at a specific offset in an array, such as `a[3]` or `p[4]`. This syntax is equivalent to performing pointer arithmetic followed by dereferencing; thus, `p[4]` and `*(p + 4)` are equivalent.

## Null Pointers

Before C++11, C++ (like C) used the `NULL` macro to represent a null pointer constant. In C++, `NULL` is generally implemented as follows:

```cpp
// Before C++11
#define NULL 0
```

???+ note "C Language Definition of `NULL`"
    Before C23, the C language had two definitions for `NULL`, differing only in type: one as an integer constant expression and the other as a constant expression cast to `void *`. Both have a value of 0, and the compiler is free to choose either implementation.

The mixed use of null pointers and the integer `0` in C++ can lead to many issues, for example:

```cpp
int f(int x);
int f(int* p);
```

When calling `f(NULL)`, the function actually called is `int(int)` rather than `int(int *)`.

???+ note "Problems Caused by `NULL` in C"
    Compared to C++, `NULL` causes more severe problems in C because of the two possible definitions: if a function author intends to accept a pointer in a variadic function, but the caller passes a `NULL` defined as an integer, it results in undefined behavior. This is because using the passed variadic argument inside the function requires a type conversion, and converting from an integer to a pointer type is undefined behavior.[^note1]

To resolve these issues, C++11 introduced the `nullptr` keyword as a null pointer constant.

C++ specifies that `nullptr` can be implicitly converted to any pointer type, resulting in a null pointer value of that type.

The type of `nullptr` is `std::nullptr_t`, known as the null pointer type, with a possible implementation as follows:

```cpp
namespace std {
typedef decltype(nullptr) nullptr_t;
}
```

Additionally, since C++11, the implementation of the `NULL` macro has been modified to:

```cpp
// Since C++11
#define NULL nullptr
```

???+ note "Improvements to Null Pointer Constants in C"
    For similar reasons, C23 also introduced `nullptr` as a null pointer constant and `nullptr_t` as its type.[^note1]

## Advanced Pointer Usage

Pointers allow programmers to manipulate data throughout the program's execution without being restricted by scope.

### Using Pointer Type Parameters

In C/C++, parameters used when calling a function (procedure) are passed to the sub-procedure by copy (except for references, which will be introduced later). By default, a function can only return results to the caller via the return value. However, if a function needs to modify external data, or if a structure/class is too large to copy, one can pass the address of the external data to the function to access or modify it.

The `my_swap` method below receives two `int` pointers and uses a temporary variable within the function to swap the values of the two `int` variables.

```cpp
void my_swap(int *a, int *b) {
  int t;
  t = *a;
  *a = *b;
  *b = t;
}

int main() {
  int a = 6, b = 10;
  my_swap(&a, &b);
  // After the call, a becomes 10 and b becomes 6 in main
}
```

C++ introduced the concept of references, which are easier to use and safer than pointers. For details, see [C++: References](./reference.md) and [Differences between C and C++: Pointers and References](./cpp-other-langs.md#pointers-and-references).

### Dynamic Instantiation

Furthermore, programming often involves dynamic memory allocation, where the program requests or returns memory needed for data from the operating system at runtime. When a program requests memory by calling operating system interfaces, the OS returns the address of the requested space. To use this space, we store the address in a pointer variable.

In C++, we use the `new` operator to allocate memory and the `delete` operator to release the space pointed to by a pointer.

```cpp
int* p = new int(1234);
/* ... */
delete p;
```

The statement above uses the `new` operator to request an `int`-sized space from the OS, initializes its value to 1234, and declares an `int` pointer `p` pointing to this space.

Similarly, `new` can be used to allocate new objects:

```cpp
class A {
  int a;

 public:
  A(int a_) : a(a_) {}
};

int main() {
  A* p = new A(1234);
  /* ... */
  delete p;
}
```

As shown above, a "`new` expression" attempts to allocate a space of the corresponding size, construct the object in that space, and return the address of that space.

```cpp
struct ThreeInt {
  int a;
  int b;
  int c;
};

int main() {
  ThreeInt* p = new ThreeInt{1, 2, 3};
  /* ... */
  delete p;
}
```

???+ note "List Initialization"
    The `{}` operator can initialize structures that do not have constructors. Furthermore, using the `{}` operator provides a unified form for variable initialization. See "[list initialization (since C++11)](https://cppreference.com/w/cpp/language/list_initialization)" for details.

Note that when memory allocated via `new` is no longer needed, it must be released using `delete`. You cannot release the same memory more than once. Performing a `delete` operation on a `nullptr` is legal.

### Dynamically Creating Arrays

You can also use the `new[]` operator to create arrays. In this case, `new[]` returns the starting address of the array (the address of the first element), which can be stored in a pointer of the corresponding type. To release it, use the `delete[]` operator.

```cpp
size_t element_cnt = 5;
int *p = new int[element_cnt];
delete[] p;
```

Elements in an array are stored contiguously, meaning `p + 1` points to the successor of `p`.

### Two-Dimensional Arrays

When storing data in matrix form, one might use a "two-dimensional array." Semantically, a 2D array is an array of arrays. Computer memory can be viewed as a long 1D array. Storing a 2D array in computer memory involves the question of whether it is "contiguous."

"Contiguous" means that the end of any row in the 2D array is physically adjacent to the start of the next row; in other words, the entire 2D array can be viewed as a single 1D array. Otherwise, they are not necessarily physically adjacent.

To traverse all data in a "contiguous" 2D array, a single loop is sufficient by incrementing the pointer. For non-contiguous 2D arrays, since each row is not contiguous, one must first obtain the address of the start of a row before accessing elements within that row.

???+ note "Storage Methods for 2D Arrays"
    Storing data row by row is called row-major order; conversely, one can store data column by column (column-major order). Due to the characteristics of computer memory access, accessing contiguous data is generally more efficient. Therefore, one should choose "row-major" or "column-major" storage based on how the data will be used.

### Dynamically Creating Two-Dimensional Arrays

In C/C++, you can declare an N-row, M-column 2D array with the following statement, where the space is physically contiguous:

???+ note "Describing Array Dimensions"
    A more general way is to refer to the n-th dimension. For "row-major" storage, the length of the first dimension is N, and the length of the second dimension is M.

```cpp
int a[N][M];
```

This declaration requires N and M to be constant expressions determined at compile time.

In C/C++, the index of the first element of an array is 0, so the expression `a[r][c]` represents the element in the (r+1)-th row and (c+1)-th column of the 2D array `a`. We also say the index of this element is `(r, c)`.

However, in practice, the size of a (2D) array may not be fixed, requiring dynamic memory allocation.

A common approach is to declare a **1D array** of length N × M and access the element at index `(r, c)` using the index `r * M + c`.

```cpp
int* a = new int[N * M];
```

This method ensures that the 2D array is **contiguous**.

???+ note "Linear Storage of Arrays at the Physical Level"
    In reality, data in memory can be viewed as stored linearly. Therefore, under certain rules, one can store n-dimensional arrays by dynamically allocating space for a 1D array.

Alternatively, one can obtain and use memory based on the concept of an "array of arrays." An array containing several arrays is essentially an array containing the starting addresses of several arrays—that is, an array of pointer variables.

We need a variable to store the starting address of this "array of arrays"—which is the address of a pointer. This variable is a "pointer to a pointer," sometimes called a "double pointer," for example:

```cpp
int** a = new int*[5];
```

Next, we need to request space for each array:

```cpp
for (int i = 0; i < 5; i++) {
  a[i] = new int[5];
}
```

With this, we have completed the memory allocation. To release this memory, we must perform the operations in reverse: release each array first, then release the array that stores the starting addresses of these arrays, for example:

```cpp
for (int i = 0; i < 5; i++) {
  delete[] a[i];
}
delete[] a;
```

Note that a 2D array obtained this way does not guarantee contiguous memory.

There is another method that uses a "pointer to an array."

???+ note "Difference Between Array Name and Address of the First Element"
    As mentioned earlier, in C/C++, using an array name directly is equivalent to the address of the first element. However, the type of the variable represented by the array name is actually the entire array, not a single element.
    
    ```cpp
    int main() { int a[5] = {1, 2, 3, 4, 5}; }
    ```
    
    Conceptually, the type of the identifier `a` in the code is `int[5]`; practically, the offset of the address pointed to by `a + 1` relative to `a` is the length of 5 `int` variables.

```cpp
int main() {
  int(*a)[5] = new int[5][5];
  int* p = a[2];
  a[2][1] = 1;
  delete[] a;
}
```

This method also yields contiguous memory, but you can directly use the `a[n]` syntax to obtain the starting address of the (n+1)-th row, allowing access to the element at index `(r, c)` using `a[r][c]`.

Since a pointer to an array is a specific data type, the lengths of all dimensions except the first must be constant expressions determined at compile time. Otherwise, the compiler will be unable to translate expressions like `a[n]` (where `a` is a pointer to an array).

## Pointers to Functions

For an introduction to functions, please refer to the [C++ Functions](./func.md) chapter.

Simply put, to call a function, one must know its parameter types, count, and return type, which are collectively referred to as the interface type.

Functions can be called via function pointers. If several functions have the same interface type, a function pointer can be used to **dynamically** select which function to call at runtime. In other words, you can change the function's behavior without modifying the function itself, simply by changing the passed parameter (the function pointer).

Suppose we have several binary operation functions for `int` types; the parameters are two `int`s, and the return value is also an `int`. Below is an example using function pointers:

```cpp
#include <iostream>

int (*binary_int_op)(int, int);

int foo1(int a, int b) { return a * b + b; }

int foo2(int a, int b) { return (a + b) * b; }

int main() {
  int choice;
  std::cin >> choice;
  if (choice == 1) {
    binary_int_op = foo1;
  } else {
    binary_int_op = foo2;
  }

  int m, n;
  std::cin >> m >> n;
  std::cout << binary_int_op(m, n);
}
```

???+ note "`&`, `*`, and Function Pointers"
    In C, expressions like `void (*p)() = foo;`, `void (*p)() = &foo;`, `void (*p)() = *foo;`, and `void (*p)() = ***foo` all yield the same result.
    
    Because a function (like `foo`) can be implicitly converted to a pointer to a function, the syntax `void (*p)() = foo;` is valid.
    
    The `&` operator can be used to obtain the address of an object, which also applies to functions, so `void (*p)() = &foo;` is also valid.
    
    Using the `*` operator on a function pointer retrieves the function it points to. For expressions like `**foo`, `*foo` yields the function `foo`, which is then immediately implicitly converted back to a pointer to `foo`. By extension, `**foo` ultimately results in a function pointer to `foo`. Users can use any number of `*` operators, and the result remains the same.
    
    Similarly, when calling, statements like `(*p)()` and `p()` are identical, and the `*` operator can be omitted.
    
    References: [Why do function pointer definitions work with any number of ampersands '&' or asterisks '\*'? - stackoverflow.com](https://stackoverflow.com/questions/6893285/why-do-function-pointer-definitions-work-with-any-number-of-ampersands-or-as)

You can use the `typedef` keyword to declare a function pointer type.

```cpp
typedef int (*p_bi_int_op)(int, int);
```

This allows us to use the type `p_bi_int_op` later, which is a pointer to a function that "takes two `int` parameters and returns an `int`."

You can use `std::function` to reference functions more conveniently. (To be continued)

Using function pointers, one can implement "callback functions." (To be continued)

## References and Notes

[^note1]: See [Introduce the nullptr constant](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3042.htm)
