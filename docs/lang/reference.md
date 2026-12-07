Declaring a named variable as a reference creates an alias for an existing object or function.

A reference can be viewed as a non-null pointer encapsulated by C++, used to pass the object it points to. It must be initialized to point to an object at the time of declaration.

References are not objects; therefore, there are no arrays of references, no pointers to references, and no references to references.

??? note "Reference types are not object types"
    If you need references to support standard operations like copying or assignment (e.g., to use them as container elements), you should use [`reference_wrapper`](https://en.cppreference.com/w/cpp/utility/functional/reference_wrapper), which is typically implemented by maintaining a non-null pointer.

References are primarily divided into two types: lvalue references and rvalue references.

??? note "Lvalues and Rvalues"
    For an explanation of lvalues and rvalues, please refer to the [Value Categories](./value-category.md) page.

## Lvalue Reference T&

We are most familiar with lvalue references, which are references bound to lvalues. Additionally, `const`-qualified lvalue references can bind to rvalues. The following is an example code snippet from the [Reference Manual](https://en.cppreference.com/w/cpp/language/reference).

```cpp
#include <iostream>
#include <string>

int main() {
  std::string s = "Ex";
  std::string& r1 = s;
  const std::string& r2 = s;

  r1 += "ample";  // Modifying r1 modifies s
  // r2 += "!"; // Error: Cannot modify via const reference
  std::cout << r2 << '\n';  // Print r2, accessing s, outputs "Example"
}
```

Lvalue references are most commonly used as function parameters to avoid unnecessary copies.

```cpp
#include <iostream>
#include <string>

// Parameter s is a reference; no copy occurs during function call
char& char_number(std::string& s, std::size_t n) {
  s += s;  // 's' and 'str' in main()
           // are the same object; this also shows lvalues can be on the right side
  return s.at(n);  // string::at() returns a reference to char
}

int main() {
  std::string str = "Test";
  char_number(str, 1) = 'a';  // Function returns an lvalue, which can be assigned
  std::cout << str << '\n';   // Outputs "TastTest" here
}
```

## Rvalue Reference T&& (C++11)

An rvalue reference is a reference bound to an rvalue, used for moving objects, and can also be used to **extend the lifetime of temporary objects**.

```cpp
#include <iostream>
#include <string>

using namespace std;

int main() {
  string s1 = "Test";
  // string&& r1 = s1; // Error: Cannot bind to lvalue, requires std::move or static_cast

  const string& r2 = s1 + s1;  // Valid: Lvalue reference to const extends lifetime
  // r2 += "Test"; // Error: Cannot modify via const reference
  cout << r2 << '\n';

  string&& r3 = s1 + s1;  // Valid: Rvalue reference extends lifetime
  r3 += "Test";
  cout << r3 << '\n';

  const string& r4 = r3;  // Rvalue reference can convert to const-qualified lvalue
  cout << r4 << '\n';

  string& r5 = r3;  // Rvalue reference can convert to lvalue
  cout << r5 << '\n';
}
```

## Dangling References

When the object referred to by a reference has been destroyed, the reference becomes a dangling reference. Accessing a dangling reference is undefined behavior and may cause the program to crash.

The following are common examples of dangling references:

-   Referencing a local variable

    ```cpp
    #include <iostream>

    int& foo() {
      int a = 1;
      return a;
    }

    int main() {
      int& b = foo();
      std::cout << b << std::endl;  // Undefined behavior
    }
    ```

-   Dangling reference caused by deallocation

    ```cpp
    #include <iostream>

    int main() {
      int* ptr = new int(10);
      int& ref = *ptr;
      delete ptr;

      std::cout << ref << std::endl;  // Undefined behavior
    }
    ```

-   Dangling reference caused by memory reallocation

    ```cpp
    #include <iostream>

    int main() {
      std::string str = "hello";

      const char& ref = str.front();

      str.append("world");  // May reallocate memory, causing ref to point to freed memory

      std::cout << ref << std::endl;  // Undefined behavior
    }
    ```

    Insertion operations in containers like `std::vector` and `std::unordered_map` may cause memory reallocation.

When using references, you should always be mindful of the lifetime of the object the reference points to, in order to avoid dangling references.

Typically, static analysis tools and good coding habits can help us avoid issues with dangling references.

## Optimization Techniques Related to References

### Eliminating Copy Overhead for Non-Lightweight Object Parameters

Common **non-lightweight objects** include:

-   Containers such as `vector`, `array`, `map`, etc.
-   `string`
-   Other types that have implemented or inherited custom copy constructors, move constructors, or other special member functions.

Using references for **lightweight objects** provides no benefits; in fact, the space occupied by a reference type as a parameter might even be larger than the type itself.

This can introduce performance overhead and may hinder compiler optimizations.

The following are considered **lightweight objects**:

-   Fundamental types such as `int`, `float`, etc.
-   Small [aggregate types](https://en.cppreference.com/w/cpp/language/aggregate_initialization)
-   Iterators of standard library containers

### Converting Lvalues to Rvalues

Use `std::move` to [transfer](./value-category.md#stdmove) ownership of an object. This is commonly seen between local variables, or between parameters and local variables:

```cpp
#include <iostream>
#include <string>
#include <vector>

using namespace std;

string world(string str) { return std::move(str) += " world!"; }

int main() {
  // 1
  cout << world("hello") << '\n';

  vector<string> vec0;

  // 2
  {
    string&& size = to_string(vec0.size());

    size += ", " + to_string(size.size());

    vec0.emplace_back(std::move(size));
  }

  cout << vec0.front();
}
```

However, this is not always necessary, such as in the case of [Return Value Optimization (RVO)](./value-category.md#common-misconceptions).

### Extending Temporary Lifetime with Rvalue References

Semantically, temporaries might incur extra copies or moves. Although the compiler can optimize these away in most cases via [Copy Elision](./value-category.md#copy-elision), references can force the compiler to skip these redundant operations, avoiding uncertainty.

## References

1.  [C++ Language Documentation — Reference Declaration](https://en.cppreference.com/w/cpp/language/reference)
2.  [C++ Language Documentation — Value Categories](https://en.cppreference.com/w/cpp/language/value_category)
3.  [Does const ref lvalue to non-const func return value specifically reduce copies?](https://stackoverflow.com/questions/38909228/does-const-ref-lvalue-to-non-const-func-return-value-specifically-reduce-copies)
