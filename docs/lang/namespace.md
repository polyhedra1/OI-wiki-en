## Overview

The C++ **namespace** mechanism can resolve name conflicts in complex projects.

For example, all contents of the C++ standard library are defined within the `std` namespace. If you define a variable named `cin`, you can access your defined `cin` variable via `cin` and the standard library's `cin` object via `std::cin`, without worrying about conflicts.

## Declaration

The following code declares a namespace named `A`:

```cpp
namespace A {
int cnt;

void f(int x) { cnt = x; }
}  // namespace A
```

After declaration, outside of this namespace, you can access the function `f` within namespace `A` using `A::f(x)`, and the variable `cnt` within namespace `A` using `A::cnt`.

Namespace declarations can be nested, so the following code is also allowed:

```cpp
namespace A {
namespace B {
void f() { ... }
}  // namespace B

void f() {
  B::f();  // Actually calls A::B::f() since we are inside namespace A
           // so the leading A:: can be omitted
}
}  // namespace A

void f()  // This defines a global f function, which does not conflict
          // with A::f or A::B::f
{
  A::f();
  A::B::f();
}
```

## `using` Directive

After declaring a namespace, if you access members inside the namespace from outside, you must prefix the member name with `namespace::`.

Using the `using` directive, you can access members within a namespace directly by their names.

The `using` directive has the following two forms:

1.  `using namespace::member_name;`: This directive allows us to omit the namespace prefix for a specific member and access it directly by its name, effectively importing that member into the current scope.
2.  `using namespace namespace_name;`: This directive allows us to access **any** member within the namespace directly by its name, effectively importing all members of that namespace into the current scope.

Therefore, if `using namespace std;` is executed, all names in `std` are introduced into the current scope's global namespace. This allows us to use `cin` instead of `std::cin`, and `cout` instead of `std::cout`.

??? warning "The `using` directive may cause naming conflicts!"
    Since `using namespace std;` introduces **all names** from `std`, declaring a variable or function with the same name as a member in `std` may lead to compilation errors due to naming conflicts.
    
    Therefore, the use of `using namespace namespace_name;` is not recommended in professional software engineering.

With the `using` directive, the code in [C++ Syntax Basics](./basic.md#cin-and-cout) can be written in these two equivalent ways:

```cpp
#include <iostream>

using std::cin;
using std::cout;
using std::endl;

int main() {
  int x, y;
  cin >> x >> y;
  cout << y << endl << x;
  return 0;
}
```

```cpp
#include <iostream>

using namespace std;

int main() {
  int x, y;
  cin >> x >> y;
  cout << y << endl << x;
  return 0;
}
```

## Anonymous Namespace

When we define a namespace in a scope solely to prevent name conflicts, its definition and usage can be simplified. We can use an anonymous namespace.

A namespace defined in the form `namespace { /* something ... */ }` (omitting the namespace name) is called an anonymous namespace. An anonymous namespace in a file is treated as having a unique name, distinct from all other namespaces, but multiple anonymous namespaces within the same scope are treated as the same namespace. After an anonymous namespace is defined, names within it can be accessed in the outer scope as if a `using namespace` directive had been added after the definition.

## Applications

### Preventing Name Conflicts Between Subtasks

For problems containing multiple subtasks, you can define a namespace for each subtask and define the required variables and functions within it. This way, even if different subtasks use the same names, their respective variables and functions will not interfere with each other. This facilitates debugging to some extent and improves the readability of the program.

### Preventing Conflicts with Standard Library and Environment-Introduced Names

Additionally, using namespaces can prevent conflicts between names commonly used in competitive programming and the standard library, as shown in the following example:

```cpp
#include <math.h>

#include <vector>

using namespace std;

namespace Sol {
int end;  // std::end is introduced by using namespace std;

int y1;  // y1 is the Bessel function of the second kind defined by POSIX

// Thus, it usually conflicts on Linux but not on Windows

void solve() {
  // Using our declared end and y1 unqualified (without ::) in Sol::solve()
  // does not cause name conflicts; however, in the global namespace, it would: end
  // only conflicts with std::end during name lookup, whereas y1
  // conflicts at declaration; furthermore, the y1 conflict is environment-dependent,
  // potentially going unnoticed on Windows but causing compilation errors on Linux.
}
}  // namespace Sol

int main() { Sol::solve(); }
```

## References

-   [Namespaces - cppreference.com](https://en.cppreference.com/w/cpp/language/namespace)
