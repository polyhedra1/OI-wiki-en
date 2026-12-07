author: Ir1d, tsagaanbar, yang-lile

## Function Declaration

In programming, a function is generally a collection of statements, also known as a "**subroutine**." We can extract repetitive processes into functions. Functions can receive several values, which are called function parameters. Functions can also return a value, which is called the function's return value.

To declare a function, we need the return type, the function name, and the parameter list.

```cpp
// Return type int
// Function name some_function
// Parameter list int, int
int some_function(int, int);
```

As shown above, we have declared a function named `some_function`. It requires two `int` parameters, and its return type is also `int`. You can think of this function as processing the two passed integers and returning a result of the same type.

## Implementing Functions: Writing Function Definitions

A function declaration alone is not enough; it only informs the caller about the function's **interface** (i.e., what data it receives and what it returns) but lacks the specific internal implementation, which is the function's **definition**. We can write the code to **implement** this function elsewhere after the declaration (it can also be implemented in a separate file, provided that the separately compiled files are linked together).

If a function has a return value, it must use the `return` statement to return the value to the caller. Once a function executes a `return` statement, it terminates immediately and does not execute any subsequent statements.

```cpp
int some_function(int, int);  // Declaration

/* some other code here... */

int some_function(int x, int y) {  // Definition
  int result = 2 * x + y;
  return result;
  result = 3;  // This statement will not be executed
}
```

When defining a function, we name the variables in the parameter list so that they can be used within the function definition.

In the same file, you can also **combine the declaration and definition**, meaning the function is defined at the time of declaration.

```cpp
int some_function(int x, int y) { return 2 * x + y; }
```

If a function does not need to return a value, the return type is marked as `void`; if a function does not need parameters, the parameter list can be left empty. Similarly, a function with no return value will also terminate execution when it reaches a `return;` statement.

```cpp
void say_hello() {
  cout << "hello!\n";
  cout << "hello!\n";
  cout << "hello!\n";
  return;
  cout << "hello!\n";  // This statement will not be executed
}
```

## Function Calls

Like variables, functions must be declared before they can be used. The act of using a function is called a "call." We can call other functions from within any function, including the function itself. The act of a function calling itself is called **recursion**.

In most languages, a function is called by writing the **function name followed by a pair of parentheses** `()`, such as `foo()`. If the function requires parameters, fill them into the parentheses in order, separated by commas, such as `foo(1, 2)`. A function call is also an expression, and the **function's return value** is the **value of the expression**.

The parameters in a function declaration can be understood as variables available **inside the current invocation of the function**, and these variables are initialized by the values passed from the call site. Consider the following example:

```cpp
void foo(int, int);

/* ... */

void foo(int x, int y) {
  x = x * 2;
  y = y + 3;
}

/* ... */

a = 1;
b = 1;
// Before call: a = 1, b = 1
foo(a, b);  // Call foo
            // After call: a = 1, b = 1
```

In the example above, `foo(a, b)` is a call to `foo`. When called, the variables `x` and `y` inside `foo` are initialized with the values of `a` and `b` from the call site, respectively. Therefore, modifications to variables `x` and `y` inside `foo` **do not affect the values of the variables at the call site**.

To modify the values of variables at the call site within a function (subroutine), you need to use "pass by reference."

```cpp
void foo(int& x, int& y) {
  x = x * 2;
  y = y + 3;
}

/* ... */

a = 1;
b = 1;
// Before call: a = 1, b = 1
foo(a, b);  // Call foo
            // After call: a = 2, b = 4
```

In the code above, we see that an "`&`" (ampersand) is added after the "`int`" in the function parameter list, which denotes a **reference** to an `int` type. When `foo` is called, the variables `a` and `b` at the call site initialize the two `int` references `x` and `y` in `foo`. `x` and `y` inside `foo` can be understood as "aliases" for the variables `a` and `b` at the call site; thus, operations on `x` and `y` inside `foo` are operations on `a` and `b` at the call site.

## The `main` Function

Specifically, every C/C++ program must have a function named `main`. Every program starts running from the `main` function.

> The `main` function can also have parameters. Through these parameters, we can obtain instructions passed to the program from the outside (i.e., "command-line arguments") to react accordingly.

Below is a piece of code that calls a function (subroutine):

```cpp
// hello_subroutine.cpp

#include <iostream>

void say_hello() {
  std::cout << "hello!\n";
  std::cout << "hello!\n";
  std::cout << "hello!\n";
}

int main() {
  say_hello();
  say_hello();
}
```
