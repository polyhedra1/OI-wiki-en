**Note**: Considering the practical requirements of competitive programming, this article will not provide an exhaustive study of syntax, but will instead focus on the parts that are likely to be applied in competitive programming.

This article uses the **C++11** standard as a reference. Where semantics differ, **C++11** is taken as the standard; syntax from C++14, C++17, etc., will be mentioned and specifically noted where applicable.

## `auto` Type Specifier

The `auto` type specifier is used to automatically deduce the type of a variable or expression. For example:

```cpp
auto a = 1;        // a is int
auto b = a + 0.1;  // b is double
```

Note that `auto` strips references. If you want to avoid copy overhead, you must specify it manually:

```cpp
int a = 1;
int& b = a;
auto c = b;   // c is int, has copy overhead
auto& e = a;  // e is int&, no copy overhead
```

## `decltype` Specifier

`decltype` can infer a type based on an **entity** or an **expression**. Note that the two methods of type deduction differ, and incorrect usage may result in dangling references. It is not commonly used in competitive programming, so it is only briefly introduced here.

```cpp
#include <iostream>
#include <vector>

int main() {
  int a = 1926;
  decltype(a) b;                 // Inferred from entity, b is int
  decltype(1 + 1) c;             // Inferred from expression, c is int
  decltype((a)) d = a;           // Inferred from expression, d is int&!
  std::vector<decltype(b)> vec;  // Inferred from entity, vec is std::vector<int>
  return 0;
}
```

## `constexpr`

> See also [Constant Expressions constexpr (C++11)](const.md#constant-expressions-constexpr-c11)

## Range-based `for` Loop

Use a range-based `for` loop to traverse an iterable object. Its efficiency is the same as using iterators. Both are generally more efficient than index-based traversal because they do not require addressing via indices.

Below is the syntax for a simple range-based `for` loop:

```cpp
for (item_declaration : range_initializer) statement
```

For example:

```cpp
std::array<int, 4> arr = {1, 2, 3, 4};
for (int x : arr) {
  std::cout << x << std::endl;
}
```

The syntax above produces code equivalent to the following:

```cpp
std::array<int, 4> arr = {1, 2, 3, 4};
for (auto px = arr.begin(), ed = arr.end(); px != ed; ++px) {
  std::cout << *px << std::endl;
}
```

### item-declaration
Declare a variable to accept elements from the container on the right. The variable type must be consistent with the type of the sub-elements in the container. You can use `auto` for automatic type deduction; for complex types, `auto&` is commonly used to prevent copy overhead.

### range-initializer
The range-initializer can be any iterable object (such as an array, or a class object that defines `begin` and `end` member functions). If an expression is provided, it will be evaluated only once.

Example:

```cpp
int a[] = {1, 1, 4, 5, 1, 4};
std::vector<int> b{1, 1, 4, 5, 1, 4};
std::map<std::string, int> c{{"114", 114}, {"514", 514}};
for (int i : a) std::cout << i;
for (auto i : b) std::cout << i;
// Type of i is std::pair<const std::string, int>&
for (auto& i : c) std::cout << i.first << i.second;
for (auto i : {1, 1, 4, 5, 1, 4}) std::cout << i;
```

### Supporting Range-based `for` for Custom Types
Simply provide `begin` and `end` member functions. The return types must support comparison, increment, and dereferencing (`*` operator).

Here is an example:

```cpp
#include <iostream>

struct C {
  int a[4];

  int* begin() { return a; }

  int* end() { return a + 4; }
};

int main() {
  C c = {1, 9, 2, 6};
  for (auto i : c) std::cout << i << " ";
  std::cout << std::endl;
  // output: 1 9 2 6
  return 0;
}
```

### Initialization Statement (C++20)
In C++20, you can also use an initialization statement to implement features such as a loop counter:

```cpp
#include <iostream>
#include <vector>

int main() {
  std::vector<int> v = {0, 1, 2, 3, 4, 5};

  for (int counter = 0; auto i : v)  // the init-statement (C++20)
    std::cout << counter++ << ' ' << i << std::endl;
}
```

## Structured Binding (C++17)

Structured binding is a syntactic sugar provided by C++17 that allows for the convenient extraction of sub-elements or references to sub-elements, like this:

```cpp
struct C {
  int x{1}, y{2};
};

int arr[]{4, 5, 6};

auto [c1, c2] = C{};       // c1=1, c2=2; int type
auto& [a1, a2, a3] = arr;  // a1=arr[0], a2=arr[1], a3=arr[2]; int& type
```

Note the following points:

-   The number of variables declared on the left must match the number of sub-elements in the object on the right.
-   Type declaration must use `auto`.
-   You can use `&` to obtain references.

You can write it like this when traversing a `map` container:

```cpp
std::map<std::string, int> m = {{"k1", 1}, {"k2", 2}};

// Use "auto&", no copy overhead
for (auto& [k, v] : m) {
  // Type of k is const std::string&, as keys are const
  // Type of v is int&
  std::cout << k << ' ' << v << std::endl;
}
```

## `std::tuple`

[Tuple](https://en.cppreference.com/w/cpp/utility/tuple) is defined in the `<tuple>` header. It is a generalization of `std::pair` and can store multiple values of different types. Let's look at an example:

```cpp
#include <iostream>
#include <tuple>
#include <vector>

constexpr auto expr = 4 - 1;  // expr = 3

int main() {
  std::vector<int> vec = {1, 9, 2, 6, 0};
  std::tuple<int, int, std::string, std::vector<int>> tup =
      std::make_tuple(817, 114, "514", vec);

  // Use get<> to access elements; must be integral constant expression
  for (auto i : std::get<expr>(tup)) std::cout << i << " ";
  // Index starts at 0, so std::get<3> returns a std::vector<int>
  return 0;
}
```

Since C++17, you can use structured binding to extract values, like this:

```cpp
std::vector<int> vec = {1, 9, 2, 6, 0};
std::tuple<int, int, std::string, std::vector<int>> tup =
    std::make_tuple(817, 114, "514", vec);

auto& [a, b, c, d] = tup;  // C++17 Structured binding
std::cout << a << ' ' << b << c << std::endl;
std::cout << d.size() << ' ' << d[2] << std::endl;
```

### Member Functions

| Function | Purpose |
| :--- | :--- |
| `operator=` | Assigns the contents of one `tuple` to another |
| `swap` | Swaps the contents of two `tuple`s |

Example:

```cpp
constexpr std::tuple<int, int> tup = {1, 2};
std::tuple<int, int> tupA = {2, 3}, tupB;
tupB = tup;
tupB.swap(tupA);
```

### Non-member Functions

| Function | Purpose |
| :--- | :--- |
| `make_tuple` | Creates a `tuple` object whose type is defined based on the types of the arguments |
| `std::get` | Tuple-style access to a specified element |
| `std::tie` | Assigns values from a tuple to existing variables |
| `operator==` etc. | Compares values in `tuple`s lexicographically |
| `std::swap` | Specialized `std::swap` algorithm |

Example:

```cpp
std::tuple<int, int> tupA = {2, 3}, tupB;
tupB = std::make_tuple(1, 2);
std::swap(tupA, tupB);
std::cout << std::get<1>(tupA) << std::endl;
int x;
std::tie(x, std::ignore) = tupB;
std::cout << x << std::endl;
```

`std::tie` assigns tuple elements to existing variables; you can use `std::ignore` to skip unwanted elements. Structured binding declares new variables directly (supporting value/reference binding) and must accept all elements.

## Function Objects

Objects that can use the function call operator `operator()` are called Function Objects.

This is not a language feature, but a [concept or requirement](https://en.cppreference.com/w/cpp/named_req/FunctionObject) widely applied in the standard library.

Function objects can be roughly divided into two categories:

1.  Function pointers.
2.  Class objects that overload the `operator()` operator.

[Lambda](./lambda.md) is a typical example of the second category; it stores captured content in member variables and overloads the function call operator.

## Lambda Expressions

> Please refer to the [Lambda Expressions](./lambda.md) page.

## `std::function`

???+ warning "Please note the performance overhead"
    `std::function` introduces certain performance overhead. According to [Benchmark](./lambda.md#recursion-in-lambdas) tests, it usually causes a performance loss of 2 to 3 times or more.
    
    This is because it uses type erasure techniques, which are usually implemented via virtual function mechanisms. Calling virtual functions introduces additional [overhead](https://stackoverflow.com/questions/5057382/what-is-the-performance-overhead-of-stdfunction).
    
    Please consider using [**Lambda Expressions**](./lambda.md) or [**Function Objects**](#function-objects) instead.

`std::function` is a general-purpose function wrapper defined in the `<functional>` header.

Instances of `std::function` can store, copy, and call any [**Callable**](https://en.cppreference.com/w/cpp/named_req/Callable) object, including [**Lambda Expressions**](./lambda.md), member function pointers, or other [**Function Objects**](#function-objects).

If a `std::function` contains no callable object (e.g., default construction), calling it will throw a [`std::bad_function_call`](https://en.cppreference.com/w/cpp/utility/functional/bad_function_call) exception.

```cpp
#include <functional>
#include <iostream>

struct Foo {
  Foo(int num) : num_(num) {}

  void print_add(int i) const { std::cout << num_ + i << '\n'; }

  int num_;
};

void print_num(int i) { std::cout << i << '\n'; }

struct PrintNum {
  void operator()(int i) const { std::cout << i << '\n'; }
};

int main() {
  // Store free function
  std::function<void(int)> f_display = print_num;
  f_display(-9);

  // Store Lambda
  std::function<void()> f_display_42 = []() { print_num(42); };
  f_display_42();

  // Store member function call
  std::function<void(const Foo&, int)> f_add_display = &Foo::print_add;
  const Foo foo(314159);
  f_add_display(foo, 1);
  f_add_display(314159, 1);

  // Store data member accessor call
  std::function<int(Foo const&)> f_num = &Foo::num_;
  std::cout << "num_: " << f_num(foo) << '\n';

  // Store function object call
  std::function<void(int)> f_display_obj = PrintNum();
  f_display_obj(18);
}
```

## Variadic Function Templates

Before C++11, both class templates and function templates could only accept a fixed number of template parameters. C++11 allows an **arbitrary number and arbitrary type** of template parameters.

This section only briefly introduces variadic **function** templates.

The function template `fun` declared below can accept an arbitrary number and type of template parameters as its template arguments.

```cpp
template <typename... Clazz>
void fun(Clazz... paras) {}
```

`paras` is a function parameter pack, accepting 0 or more function arguments. `Clazz` is a template parameter pack, accepting 0 or more template arguments (non-type, type, or template); when marked with `typename`, it only accepts types.

You can simply understand it as follows:

-   Template parameter packs are usually type names (but can also use compile-time constants or template names).
-   Function parameter packs are usually variable names.

Now you can call the `fun` function like this:

```cpp
fun();
fun(1);
fun(1, 2, 3);
fun(1, 0.0, "abc");
```

### Parameter Pack Expansion

#### Parameter Pack Expansion Syntax
Parameter pack expansion is very simple; just use `...`, which will automatically use `,` as a separator. For example:

```cpp
template <class A, class... C>
void func(A arg1, C... arg2) {
  // C is template parameter pack
  tuple<A, C...>();  // Expands to tuple<int, int, double, bool>();

  // arg2 is function parameter pack
  func(arg2...);  // Expands to func(2, 1.1, true);
}

func(1, 2, 1.1, true);
```

Parameter pack expansion can also include required operations, for example:

```cpp
template <class A, class... C>
void func(A arg1, C... arg2) {
  func((arg2 + 1)...);
  // Expands to func((2+1), (1.1+1), (2.1f+1));
}

func(1, 2, 1.1, 2.1f);
```

#### Termination Function
The function above cannot run because the number of parameters decreases until it becomes an empty parameter list, causing an error.

We need to specify a termination condition. We can provide a normal function, like this:

```cpp
void func() {}

template <class A, class... C>
void func(A arg1, C... arg2) {
  std::cout << arg1 << std::endl;
  func((arg2 + 1)...);
}

func(1, 2, 1.1, 2.1f);
```

In this way, when the number of parameters is not 0, the template is called; when the parameter list is empty, the normal function is called, allowing it to run normally.

### Fold Expressions (C++17)

C++17 provides a convenient syntax for handling **function parameter packs**. The syntax is as follows (must be enclosed in parentheses):

1.  `( pack op ... )`, becomes `(E1 op (... op (EN-1 op EN)))`
2.  `( ... op pack )`, becomes `(((E1 op E2) op ...) op EN)`
3.  `( pack op ... op init )`, becomes `(E1 op (... op (EN−1 op (EN op I))))`
4.  `( init op ... op pack )`, becomes `((((I op E1) op E2) op ...) op EN)`

A simple demonstration makes it easy to understand:

```cpp
template <class... C>
void func(C... args) {
  (std::cout << ... << args) << std::endl;
  // Syntax 4, equivalent to ↓
  // ( ( ( std::cout << 1 ) << 2.1 ) << true ) << std::endl;
  // Output: 12.11 Note: true outputs as 1 without boolalpha

  std::cout << (args && ...) << std::endl;
  // Syntax 1, equivalent to ↓
  // std::cout << ( 1 && ( 2.1 && true ) ) ) << std::endl;
  // Output: 1
}

func(1, 2.1, true);
```

### Abbreviated Function Templates (C++20)

Starting from C++20, you can directly use `auto ...` as a parameter type to implement abbreviated function templates:

```cpp
void func(auto... args) { (std::cout << ... << args) << std::endl; }
```

Note that it is essentially still a function template, equivalent to the following:

```cpp
template <class... T>
void func(T... args) {
  (std::cout << ... << args) << std::endl;
}
```

## Ranges Library (C++20)

> The Ranges library is an extension to the iterator and generic algorithm libraries, making iterators and algorithms more powerful through composition and reducing errors.

A range is a traversable sequence, including arrays, containers, views, etc.

When complex operations on containers or other ranges are required, the [Ranges library](https://en.cppreference.com/w/cpp/ranges) can simplify algorithm writing and make code clearer.

### View

A view is a lightweight object that implements algorithms through specific mechanisms (such as custom iterators), providing more ways to traverse ranges to meet requirements.

Commonly used views have been implemented in the Ranges library, roughly divided into two types:

1.  **Range Factories**, used to construct special ranges. Using these factories can save the steps of manually constructing containers, reduce overhead, and generate a range directly.
2.  **Range Adaptors**, providing various traversal support. They can be called like functions or connected via the pipe operator `|` to achieve chain calls.

**Range Adaptors**, as [**Range Adaptor Closure Objects**](https://en.cppreference.com/w/cpp/named_req/RangeAdaptorClosureObject), are also [**Function Objects**](#function-objects). They overload `operator|`, allowing them to be assembled like pipes.

??? note "Pipe Operator"
    The `|` here should be understood as a pipe operator, not a bitwise OR operator. This usage comes from [pipes](https://en.wikipedia.org/wiki/Pipeline_%28Unix%29) in Linux.

In complex operations, it maintains good readability and has the following characteristics:

If A, B, and C are range adaptor closure objects, R is a range, and other letters are possible valid arguments, the expression:

    R | A(a) | B(b) | C(c, d)

is equivalent to:

    C(B(A(R, a), b), c, d)

Let's take `ranges::filter_view` and `ranges::iota_view` as examples:

```cpp
#include <iostream>
#include <ranges>

int main() {
  const auto even = [](int i) { return 0 == i % 2; };

  for (int i : std::views::iota(0, 6) | std::views::filter(even))
    std::cout << i << ' ';
}
```

1.  The range factory `std::views::iota(0, 6)` generates a range of integer sequences from 0 to 5.
2.  The range adaptor `std::views::filter(even)` filters the previous range, generating a range containing only even numbers.
3.  The two operations are linked using the pipe operator.

The code above does not require additional heap allocation to store the ranges generated at each step. The actual generation and filtering operations occur during traversal (more specifically, internal iterator construction, increment, and dereferencing), which is Zero Overhead.

At the same time, the lifecycle of the externally input range is equivalent to the lifecycle of the internal elements of the **range adaptor**. If the external range (such as a container or range factory) has been destroyed, traversing these views results in undefined behavior, equivalent to dereferencing a dangling pointer.

To avoid this, the lifecycle of the adaptor should be strictly required to be within the lifecycle of any range it uses.

???+ note "When a range is destroyed, elements within the view become dangling"
    ```cpp
    #include <iostream>
    #include <ranges>
    #include <vector>
    
    using namespace std;
    
    int main() {
      auto view = [] {
        vector<int> vec{1, 2, 3, 4, 5};
        return vec | std::views::filter([](int i) { return 0 == i % 2; });
      }();
    
      for (int i : view) cout << i << ' ';  // runtime undefined behavior
    
      return 0;
    }
    ```

### Constrained Algorithms

> C++20 provides constrained versions of most algorithms in the `std::ranges` namespace. You can specify ranges using iterator-sentinel pairs or a single range as an argument, and support projections and pointers-to-member-callables. Additionally, the return types of most algorithms have been changed to return all potentially useful information calculated during the algorithm's execution.

These algorithms can be understood as improved versions of old standard library algorithms. They are all function objects and provide friendlier overloads and input type checking (based on [`concept`](https://en.cppreference.com/w/cpp/language/constraints)). Let's take the comparison between `std::sort` and `ranges::sort` as an example:

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

using namespace std;

int main() {
  vector<int> vec{4, 2, 5, 3, 1};

  sort(vec.begin(), vec.end());  // {1, 2, 3, 4, 5}

  for (const int i : vec) cout << i << ", ";
  cout << '\n';

  ranges::sort(vec, ranges::greater{});  // {5, 4, 3, 2, 1}

  for (const int i : vec) cout << i << ", ";

  return 0;
}
```

`ranges::sort` and `sort` have the same algorithmic implementation but provide range-based overloads, making argument passing more concise. Most other algorithms in the `std` namespace also have corresponding range-overloaded versions in the `ranges` namespace.

Combining these range inputs with the views from the previous section allows us to perform complex operations while maintaining code readability. Let's look at an example (requires C++23):

```cpp
#include <algorithm>
#include <array>
#include <iostream>
#include <ranges>

using namespace std;

int main() {
  const auto& inputs = views::iota(0u, 9u);  // Generate integer sequence from 0 to 8
  const auto& chunks = inputs | views::chunk(3);  // Chunk sequence into blocks of 3
  const auto& cartesian_product =
      views::cartesian_product(chunks, chunks);  // Compute Cartesian product of blocks

  for (const auto [l_chunk, r_chunk] : cartesian_product)
    // Sum integers of two blocks in Cartesian product
    cout << ranges::fold_left(l_chunk, 0u, plus{}) +
                ranges::fold_left(r_chunk, 0u, plus{})
         << ' ';
}
```

???+ note "Output:"
    6 15 24 15 24 33 24 33 42

## References

1.  [C++ Reference Manual](https://en.cppreference.com/)
