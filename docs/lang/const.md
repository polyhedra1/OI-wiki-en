C++ defines a complete set of methods for defining read-only quantities. Variables modified by `const` are read-only; the compiler checks for conflicts at compile time to prevent modification of these values and may also perform certain optimizations.

In general, you should use `const` to modify variables and parameters whenever possible to improve code robustness.

## `const` Type Qualifier

### Constants

Variables modified by `const` cannot have their values changed after initialization.

```cpp
const int a = 0;  // a is of type const int

// a = 1; // Cannot modify a constant
```

### Constant References and Constant Pointers

Both constant references and constant pointers restrict the modification of the values they point to.

```cpp
int a = 0;
const int b = 0;

int *p1 = &a;
*p1 = 1;
const int *p2 = &a;
// *p2 = 2; // Cannot modify variable via pointer to const
// int *p3 = &b; // Cannot point int* to a const int variable
const int *p4 = &b;

int &r1 = a;
r1 = 1;
const int &r2 = a;
// r2 = 2; // Cannot modify variable via const reference
// int &p3 = b; // Cannot bind int& to a const int variable
const int &r4 = b;
```

Additionally, it is necessary to distinguish between a pointer to a constant (`const t*`) and a constant pointer (`t* const`), as shown in the following declarations:

```cpp
int* const p1;  // Const pointer, address cannot be changed after initialization, but value can
const int* p2;  // Pointer to const, dereferenced value cannot be changed, but pointer can be reassigned
const int* const p3;  // Const pointer to const, neither value nor address can be changed

// Using aliases improves readability
using const_int = const int;
using ptr_to_const_int = const_int*;
using const_ptr_to_const_int = const ptr_to_const_int;
```

Using `const` to qualify parameter types in function arguments can prevent variables from being modified incorrectly while increasing code readability.

```cpp
void sum(const std::vector<int> &data, int &total) {
  for (auto iter = data.begin(); iter != data.end(); ++iter)
    total += *iter;  // iter is an iterator, dereferenced type is const int
}
```

## `const` Member Functions

Member functions qualified by `const` in a class/struct restrict the modification of members.

```cpp
#include <iostream>

struct ConstMember {
  int s = 0;

  void func() { std::cout << "General Function" << std::endl; }

  void constFunc1() const { std::cout << "Const Function 1" << std::endl; }

  void constFunc2(int ss) const {
    // func(); // Const member function cannot call non-const member function
    constFunc1();

    // s = ss; // Const member function cannot modify member variables
  }
};

int main() {
  int b = 1;
  ConstMember c{};
  const ConstMember d = c;
  // d.func(); // Const object cannot call non-const member function
  d.constFunc2(b);
  return 0;
}
```

## Constant Expressions `constexpr` (C++11)

A constant expression is an expression that can be evaluated at compile time. `constexpr` requires the compiler to be able to determine the value of a function or variable at compile time.

Compile-time computation allows for better optimizations, such as hardcoding results into assembly to eliminate runtime computation overhead. Unlike the optimizations brought by `const`, when a variable modified by `constexpr` satisfies the conditions of a constant expression, it forces the compiler to calculate the result at compile time rather than at runtime.

???+ note "A more intuitive way to understand this is to think of `const` as 'read-only' and `constexpr` as 'immutable'."
    ```cpp
    constexpr int a = 10;  // Define constant directly
    
    constexpr int FivePlus(int x) { return 5 + x; }
    
    void test(const int x) {
      std::array<int, x> c1;            // Error, x is not known at compile time
      std::array<int, FivePlus(6)> c2;  // Feasible, FivePlus is known at compile time
    }
    ```

The following example illustrates the difference between `const` and `constexpr`. The code recursively calculates the Fibonacci sequence and outputs it using control flow.

???+ note "Implementation"
    ```cpp
    #include <iostream>
    
    using namespace std;
    
    constexpr unsigned fib0(unsigned n) {
      return n <= 1 ? 1 : (fib0(n - 1) + fib0(n - 2));
    }
    
    unsigned fib1(unsigned n) { return n <= 1 ? 1 : (fib1(n - 1) + fib1(n - 2)); }
    
    int main() {
      constexpr auto v0 = fib0(9);
      const auto v1 = fib1(9);
    
      cout << v0;
      cout << ' ';
      cout << v1;
    }
    ```

???+ note "Possible compiled assembly code (using Compiler Explorer, Clang 19)"
    ```nasm
    fib1(unsigned int):
            push    r14
            push    rbx
            push    rax
            mov     ebx, 1
            cmp     edi, 2
            jb      .LBB0_4
            mov     r14d, edi
            xor     ebx, ebx
    .LBB0_2:
            lea     edi, [r14 - 1]
            call    fib1(unsigned int)
            add     r14d, -2
            add     ebx, eax
            cmp     r14d, 1
            ja      .LBB0_2
            inc     ebx
    .LBB0_4:
            mov     eax, ebx
            add     rsp, 8
            pop     rbx
            pop     r14
            ret
    
    main:
            push    r14
            push    rbx
            push    rax
            mov     edi, 9
            call    fib1(unsigned int) # initialization of v1 performs a function call
            mov     ebx, eax
            mov     r14, qword ptr [rip + std::__1::cout@GOTPCREL]
            mov     rdi, r14
            mov     esi, 55 # v0 is replaced by the final computed constant
            call    std::__1::basic_ostream<char, std::__1::char_traits<char>>::operator<<(unsigned int)@PLT
            mov     byte ptr [rsp + 7], 32
            lea     rsi, [rsp + 7]
            mov     edx, 1
            mov     rdi, r14
            call    std::__1::basic_ostream<char, std::__1::char_traits<char>>& std::__1::__put_character_sequence[abi:ne200000]<char, std::__1::char_traits<char>>(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, char const*, unsigned long)
            mov     rdi, r14
            mov     esi, ebx # reads the variable value
            call    std::__1::basic_ostream<char, std::__1::char_traits<char>>::operator<<(unsigned int)@PLT
            xor     eax, eax
            add     rsp, 8
            pop     rbx
            pop     r14
            ret
    ```

The `fib0` function, modified by `constexpr`, uses a constant argument at its only call site, causing the entire function to run only at compile time. Since the function does not need to execute at runtime, the compiler determines that no assembly code needs to be generated for it.

Also, note that in the assembly, `v0` has no initialization code. In the code that calls `cout` to output `v0`, `v0` has been replaced by the final calculated result, indicating that the variable's value was determined at compile time, optimizing away the runtime calculation.
In contrast, the initialization of `v1` remains a standard `fib1` recursive call.

Therefore, `constexpr` can replace macro-defined constants, avoiding the [risks of macro definitions](./basic.md#the-define-directive).

In competitive programming, `constexpr` can be used to store variables with small data scales to eliminate corresponding runtime computation overhead. It is particularly common in the "[Precomputing Tables](../contest/dictionary.md)" technique, where arrays or other containers modified by `constexpr` are used to store answers.

???+ note "Excessive compile-time computation will lead to compilation errors"
    Compilers limit the overhead of compile-time computation. If the computation is too large to compile, consider using `const`.
    
    ```cpp
    #include <iostream>
    
    using namespace std;
    
    constexpr unsigned long long fib(unsigned long long i) {
      return i <= 2 ? i : fib(i - 2) + fib(i - 1);
    }
    
    int main() {
      // constexpr auto v = fib(32); evaluation exceeded maximum depth
      const auto v = fib(32);
      cout << v;
      return 0;
    }
    ```

???+ note "Compilation error given by Clang when using constexpr"
    ```text
    <source>:10:20: error: constexpr variable 'v' must be initialized by a constant expression
        10 |     constexpr auto v = fib(32);
        |                    ^   ~~~~~~~~~~~~
    <source>:6:25: note: constexpr evaluation exceeded maximum depth of 512 calls
        6 |     return i <= 2 ? i : fib(i - 2) + fib(i - 1);
        |                         ^
    <source>:6:25: note: in call to 'fib(32)'
        6 |     return i <= 2 ? i : fib(i - 2) + fib(i - 1);
        |                         ^~~~~~~~~~
    <source>:6:25: note: in call to ...
    ```

## References

-   [C++ Keywords — const](https://en.cppreference.com/w/cpp/keyword/const)
-   [C++ Keywords — constexpr](https://en.cppreference.com/w/cpp/keyword/constexpr)
