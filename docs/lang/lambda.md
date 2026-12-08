**Note**: Considering the practical requirements of competitive programming, this article does not provide a comprehensive introduction to the syntax, but only covers the parts that may be used in competitive programming.

The syntax in this article refers to the **C++11** standard; syntax from higher versions is mentioned as appropriate and specifically noted.

## Lambda Expressions

Lambda expressions are named after $\lambda$-calculus in mathematics and correspond directly to lambda abstraction. During compilation, the compiler generates an anonymous [**function object**](./new.md#function-objects) based on the syntax, using captured variables as its members, while the parameters and function body are used to implement the `operator()` overload.

??? note "Function Object"
    A function object is a class object, typically implemented by overloading `operator()`, allowing it to be called like a function. Compared to ordinary functions, function objects have many advantages, such as the ability to maintain state and be passed as arguments to other functions.

The following is a syntax for lambda:

```text
[capture] (parameters) mutable -> return-type {statement}
```

A lambda expression itself is a class, which expands into the following form:

<!-- scripts.linter.preprocess.fix_details off -->

```text
class Lambda_1 {
 private:
  Lambda_1() : capture-list(init-value) { }

 public:
  return-type operator()(parameters) const { statement }

 private:
  mutable capture-list
};
```

<!-- scripts.linter.preprocess.fix_details on -->

An empty capture can be implicitly converted to a function pointer, for example:

```cpp
void (*f)(int, int) = [](int, int) -> void {};
```

The various parts of the syntax are introduced below.

### statement Function Body

The function body of a lambda expression is similar to that of an ordinary function. In addition to accessing parameters and global variables, it can also access variables [captured](#capture-capture-clause).

### capture Capture Clause

A lambda begins with a capture clause, which specifies the variables to be captured. The capture list can be empty or specify the capture method: variables prefixed with `&` are accessed via [reference](./reference.md), while variables without this prefix are accessed by value.

We can also use default capture modes to capture all variables mentioned in the lambda: `&` indicates that all captured variables are accessed by reference, and `=` indicates that all captured variables are accessed by value.

After a default capture, you can still **explicitly** specify the capture mode for specific variables.

If you need to access external variable `a` by reference and external variable `b` by value, the following capture clauses are all valid:

-   `[&a, b]`
-   `[b, &a]`
-   `[&, b]`
-   `[b, &]`
-   `[=, &a]`

At the same time, the capture list can also be used to declare variables, where the type is deduced from the initializer, similar to declaring variables using `auto`.

Here are some common examples:

```cpp
int a = 0;
auto f0 = []() { return a * 9; };   // Error, cannot access 'a'
auto f1 = [a]() { return a * 9; };  // OK, 'a' is captured by value
auto f2 = [&a]() { return a++; };   // OK, 'a' is captured by reference
auto f3 = [v = a + 1]() {
  return v + 1;
};  // OK, declare variable v with initializer, same type as a

// Note: when capturing by reference, ensure 'a' is not destroyed when called
auto b = f2();  // f2 gets the value of 'a' from the capture list, no need to pass 'a' as an argument
```

#### Generalized Capture (C++14)

Since C++14, the capture clause can not only capture external variables but also declare and initialize new variables, for example:

```cpp
auto f1 = [val = 520]() {
  return val;
};  // OK, define val as int, initial value 520, return type int

auto f2 = [val = 520LL]() {
  return val;
};  // OK, define val as long long, initial value 520, return type long long

auto f3 = [val = "520"]() {
  return val;
};  // OK, define val as const char*, initial value "520", return type const char*

auto f4 = [val = "520"s]() {
  return val;
};  // OK, since C++14, requires using namespace std; or using namespace std::literals;
    // Define val as std::string, initial value std::string("520"), return type
    // std::string

auto f5 = [val = std::string("520")]() {
  return val;
};  // OK, define val as std::string, initial value std::string("520"), return type
    // std::string

auto f6 = [val = std::vector<int>(3, 6)]() {
  return val;
};  // OK, define val as std::vector<int>, size 3, elements 6, return type
    // std::vector<int>

auto f7 = [val = 520]() -> int {
  return val;
};  // OK, define val as int, initial value 520, return type int

auto f8 = [val = 520]() -> long long {
  return val;
};  // OK, define val as int, initial value 520, return type long long
```

The initial value cannot be omitted when defining a new variable. The type of the variable is determined by the type of the initial value, which is equivalent to:

```text
auto val = init-value;
```

The following is incorrect:

```cpp
auto f = [val]() { return val; };  // Error: 'val' was not declared in this
                                   // scope, identifier "val" is undefined
```

The initial value can also be an external variable, for example:

```cpp
int value = 520;
auto f = [val = value]() { return val; };
std::cout << f();  // Output: 520
```

`val` can also be a reference type, referencing an external variable, thereby creating an alias for an external variable captured by reference, for example:

```cpp
int value = 520;

auto f = [&val = value]() {
  return val;
};  // OK, define val as int&, return type int, equivalent to int& val = value;

std::cout << f() << '\n';  // Output: 520

value = 1314;

std::cout << f() << '\n';  // Output: 1314
```

Capturing external variables and defining new variables can be used simultaneously.

If you want to modify a new variable defined in the capture clause within the lambda expression, you need to use the `mutable` keyword. If it is a reference, this is not required, for example:

```cpp
int value = 520;

{
  auto f = [val = value]() mutable -> int {
    return val = 1314;
  };  // mutable required
  auto val_f = f();
  std::cout << value << ' ' << val_f << std::endl;  // Output: 520 1314
}

{
  auto f = [&val = value]() -> int { return val = 1314; };  // mutable not required
  auto val_f = f();
  std::cout << value << ' ' << val_f << std::endl;  // Output: 1314 1314
}
```

See [mutable](#mutable-mutable-specification) for details.

The lifetime of variables defined in the capture clause follows the receiver of the lambda expression—in the examples above, the variable $f$. Because a lambda is actually a class, everything in the capture clause is a `private` member variable of this class, for example:

```cpp
int main() {
  auto f = [val = 0]() mutable -> int { return ++val; };  // val is constructed and initialized

  std::cout << f() << '\n';  // Output: 1
  std::cout << f() << '\n';  // Output: 2
  std::cout << f() << '\n';  // Output: 3
}  // val is destroyed along with f
```

### parameters Parameter List

In most cases, this is similar to a function's parameter list, for example:

```cpp
int x[] = {5, 1, 7, 6, 1, 4, 2};
std::sort(x, x + 7, [](int a, int b) { return (a > b); });
for (auto i : x) std::cout << i << " ";
```

This will print the result of the `x` array sorted in descending order.

Since the **parameters parameter list** is optional, if no parameters are passed to the lambda, and its declaration does not include [mutable](#mutable-mutable-specification), and there is no trailing return type, the empty parentheses can be omitted.

??? note "Parameters declared with `auto`"
    Since **C++14**, if a parameter is declared with `auto`, it constructs a [Generic Lambda Expression](#generic-lambda-c14).

#### Explicit Object Parameters (C++23)

Starting from **C++23**, [explicit object parameters](https://en.cppreference.com/w/cpp/language/function#.E5.BD.A2.E5.8F.82.E5.88.97.E8.A1.A8) can be used in lambda parameters.

```cpp
auto nth_fibonacci = [](this auto self, unsigned n) -> unsigned {
  return n < 2 ? n : self(n - 1) + self(n - 2);
};

cout << nth_fibonacci(10u);
```

### mutable Mutable Specification

Allows the function body to modify variables captured by value.

```cpp
int a = 0;
auto by_value = [a]() mutable { ++a; };
auto by_ref = [&a] { ++a; };

by_value();
by_ref();
```

After executing `by_value()`, the captured member `a` of `by_value` is 1, but the external variable `a` remains 0.
After executing `by_ref()`, the value of the external `a` becomes 1.

### return-type Return Type

Used to specify the return type of the lambda expression. If omitted, the compiler will automatically deduce the return type (the behavior is consistent with functions declared with `auto` as the return type).

If there are multiple `return` statements and the deduced types are inconsistent, a compilation error will occur.

```cpp
auto lam = [](int a, int b) -> int { return 0; };

auto x1 = [](int i) { return i; };

auto x2 = [](bool condition) {
  if (condition) return 1;
  return 1.0;
};  // Error, inconsistent deduced types
```

### Generic Lambda (C++14)

Using `auto` as a parameter type allows for the construction of generic lambdas.

```cpp
auto add = [](auto a, auto b) { return a + b; };
```

In [cpp insights](https://cppinsights.io), you can observe the definition of the compiler-generated `lambda` class:

```cpp
class add_lambda {
 public:
  template <class T, class U>
  auto operator()(T a, U b) const {
    return a + b;
  }
};

add_lambda add{};
```

Both parameter declarations of `add` use `auto`, which corresponds to the two template parameters `T` and `U` of the `operator()` function template in the `add_lambda` class.

### Recursion in Lambdas

First, let's look at an example that fails to compile:

```cpp
int n = 10;

auto dfs = [&](int i) -> void {
  if (i == n)
    return;
  else
    dfs(i + 1);  // Error: a variable declared with an auto type specifier
                 // cannot appear in its own initializer
};
```

Here we try to capture $dfs$ in the capture list, but there is a problem: the type of $dfs$ is `auto`, which must wait for the type deduction on the right side of the assignment to complete. However, for the lambda to capture $dfs$, the type of $dfs$ must be determined before its reference variable can be created, leading to a circular dependency.

How can this be solved?

1.  Explicitly specify the type of $dfs$, using `std::function` as a substitute.

    ???+ example "Modify the code above to:"
        ```cpp
        int n = 10;
        
        std::function<void(int)> dfs = [&](int i) -> void {
          if (i == n)
            return;
          else
            dfs(i + 1);  // OK
        };
        
        dfs(1);
        ```

    ??? warning "Recursion using [`std::function`](./new.md#stdfunction) is not recommended"
        The type erasure of `std::function` usually requires additional memory allocation, and the addressing operations caused by indirect calls further reduce performance.
        
        In a [Benchmark](https://quick-bench.com/q/U5qf_dHHKsSyVU83jmt0p_U541c) test using the Clang 17 compiler and libc++ as the standard library, the `std::function` implementation was about 2.5 times slower than the lambda implementation of recursion.
        
        ??? note "Test Code"
            ```cpp
            #include <algorithm>
            #include <functional>
            #include <numeric>
            #include <random>
            
            using namespace std;
            
            const auto& nums = [] {
              random_device rd;
              mt19937 gen{rd()};
              array<unsigned, 32> arr{};
            
              std::iota(arr.begin(), arr.end(), 0u);
              ranges::shuffle(arr, gen);
            
              return arr;
            }();
            
            static void std_function_fib(benchmark::State& state) {
              std::function<int(int)> fib;
            
              fib = [&](int n) { return n <= 2 ? 1 : fib(n - 1) + fib(n - 2); };
            
              unsigned i = 0;
            
              for (auto _ : state) {
                auto res = fib(nums[i]);
                benchmark::DoNotOptimize(res);
            
                ++i;
            
                if (i == nums.size()) i = 0;
              }
            }
            
            BENCHMARK(std_function_fib);
            
            static void template_lambda_fib(benchmark::State& state) {
              auto n_fibonacci = [](const auto& self, int n) -> int {
                return n <= 2 ? 1 : self(self, n - 1) + self(self, n - 2);
              };
            
              unsigned i = 0;
            
              for (auto _ : state) {
                auto res = n_fibonacci(n_fibonacci, nums[i]);
                benchmark::DoNotOptimize(res);
            
                ++i;
            
                if (i == nums.size()) i = 0;
              }
            }
            
            BENCHMARK(template_lambda_fib);
            ```
2.  Do not capture $dfs$, but pass it as a function argument.

    ???+ example "Modify the code above to:"
        ```cpp
        int n = 10;
        
        // If parameter list contains auto, the operator() in this Lambda class
        // will be defined as a template function, which can be instantiated upon later calls
        auto dfs = [&](auto& self,
                       int i) -> void  // [&] only captures used variables, so auto dfs is not captured
        {
          if (i == n)
            return;
          else
            self(self, i + 1);  // OK
        };
        
        dfs(dfs, 1);
        ```

    ???+ note "Differences between `auto self`, `auto& self`, and `auto&& self`:"
        Theoretically, `auto& self` and `auto&& self` only use 8 bytes (the size of a pointer) for parameter passing and do not involve any copying. The specifics depend on the compiler's implementation of the lambda and corresponding optimizations.
        Using `auto self` will cause an object copy, the size of which depends on the elements in the capture list, as they are private member variables of the lambda class.
3.  Manually expand the lambda class or use a similar approach to declare the type of $dfs$ directly.

    ???+ example "Modify the code above to:"
        ```cpp
        int n = 10;
        
        class Lambda_1 {
         public:
          auto operator()(int i) const -> void {
            if (i == n)
              return;
            else
              (*this)(i + 1);  // OK
          }
        
          explicit Lambda_1(int& __n) : n(__n) {}
        
         private:
          int& n;
        } dfs(n);
        
        dfs(1);
        ```
4.  If the lambda does not capture any variables, we can also utilize function pointers.

    If a lambda does not capture any variables, it can be implicitly converted to a function pointer. At this point, the lambda can also be declared as `static`, and the function pointer type can also be declared as `static`. This way, the lambda can access the function pointer without capturing, thus achieving recursion.

    ???+ example "Example"
        ```cpp
        static unsigned (*fptr)(unsigned);
        
        static const auto lambda = [](const unsigned a) {
          return a < 2 ? a : (*fptr)(a - 2) + (*fptr)(a - 1);
        };
        
        static auto init = [] {
          fptr = +lambda;
          // Or
          // fptr = static_cast<unsigned (*)(unsigned)>(lambda);
          return 0;
        }();
        
        cout << lambda(10);
        ```

### Applications of Lambda Expressions

#### As a Predicate for Standard Library Algorithms

Sorting in descending order:

```cpp
std::vector<int> v = {1, 2, 3, 4, 5};
std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });
```

Using [std::find\_if](https://zh.cppreference.com/w/cpp/algorithm/find) to find the first element greater than 3:

```cpp
std::vector<int> v = {1, 2, 3, 4, 5};
auto it = std::find_if(v.begin(), v.end(), [](int a) { return a > 3; });
```

#### Controlling the Lifetime of Intermediate Variables

In competitive programming, we encounter scenarios where the initialization of a variable requires previously declared variables, and the initialization process generates intermediate variables that occupy significant space.

We want to destruct these intermediate variables as soon as possible to reduce memory consumption. In this case, we can use a lambda to control the lifetime of these intermediate variables.

```cpp
void solution(const vector<int>& input) {
  int b = [&] {
    vector<int> large_objects(input.size());
    int c = 0;

    for (int i = 0; i < large_objects.size(); ++i)
      large_objects[i] = i + input[i];

    for (int i = 0; i < input.size(); ++i) c += large_objects[input[i]];

    return c;
  }();

  // ...
}
```

Compared to block scope, lambdas allow the use of return values, making the code more concise; compared to functions, lambdas do not require extra naming or declaring various captured parameters, making the code more compact.

## References

-   [cppreference-lambda](https://en.cppreference.com/w/cpp/language/lambda)
-   [Stackoverflow: Overhead with std::function](https://stackoverflow.com/a/33881130/11120338)
