Value categories are a very important concept in C++. Although they may not be frequently used in competitive programming, understanding them can help us identify and avoid unnecessary copies, thereby improving code efficiency and performance.

The concept of value categories has evolved significantly across C, C++98, C++11, and C++17, gradually becoming a rather complex topic.

## Unnecessary Copies

Consider the process of inserting a string into a `vector`:

```cpp
int main() {
  std::vector<std::string> vec;
  vec.reserve(3);
  for (int i = 0; i < 3; ++i) {
    std::string str;
    std::cin >> str;
    vec.push_back(str);
  }
  return 0;
}
```

It can be observed that when the string is transferred, a copy is stored in both `str` and `vec`, doubling the memory usage.

If we insist on saving this memory, we could implement a rudimentary move operation: define a custom `MyString` struct containing a pointer to our string. We would only need to copy the pointer and carefully clear the pointer in the original object to prevent it from being incorrectly destructed.

```cpp
struct MyString {
  char *beg, *end;
  // ...
};

void move_to(MyString &src, MyString &dst) {
  dst.beg = src.beg;
  dst.end = src.end;
  src.beg = src.end = nullptr;
}
```

Because the need for such efficient object transfer is common and difficult to interact with C++ construction and destruction operations, C++11 introduced move semantics into the language core.

## Value Categories in C

In the C standard, an object is a more generalized concept than a variable; it refers to a region of memory and possesses a memory address. The main attributes of an object include: size, effective type, value, and identifier. An identifier is the variable name, and the value is the meaning of that memory when interpreted according to its type. For example, although `int` and `float` types both occupy 4 bytes, we interpret different meanings for the same memory block.

Every expression in C has a type and a value category. Value categories are mainly divided into three types:

-   **lvalue**: An expression that implicitly refers to an object. That is, we can take the address of this expression.
-   **rvalue**: An expression that does not refer to an object, i.e., it refers to a value without a storage location; we cannot take the address of this value.
-   **Function designator**: An expression of function type.

Therefore, only modifiable lvalues (lvalues that are not `const`-qualified and are not arrays) can appear on the left side of an assignment expression.

For any operator that requires an rvalue as its operand, whenever an lvalue is used as an operand, standard conversions such as lvalue-to-rvalue, array-to-pointer, or function-to-pointer are applied to the expression to convert it into an rvalue.

Common misconceptions:

-   An rvalue expression might become an lvalue after further operations. For example, given `int *a`, the expression `a + 1` is an rvalue, but `*(a + 1)` is an lvalue.
-   Only expressions have value categories, not variables. For example, given `int *a`, one cannot say the variable `a` is an lvalue; one can only say that it acts as an lvalue in the expression `a`.

## Value Categories in C++98

C++98 is almost identical to C regarding value categories, but it adds some new rules:

-   Functions are lvalues because their addresses can be taken.
-   Lvalue references (`T&`) are lvalues because their addresses can be taken.
-   Only `const T&` can be bound to rvalues.

### Copy Elision

C++ allows the compiler to perform Copy Elision, which can reduce the creation and destruction of temporary objects.

For example, in the code below, Return Value Optimization (RVO), a form of copy elision, is triggered. You will only see one construction and one copy construction, even if construction and destruction have side effects.

```cpp
struct X {
  X() { std::puts("X::X()"); }

  X(const X &) { std::puts("X::X(const X &)"); }

  ~X() { std::puts("X::~X()"); }
};

X get() {
  X x;
  return x;
}

int main() {
  X x = get();
  X y = X(X(X(X(x))));
  return 0;
}
```

## Value Categories in C++11

C++11 introduced move semantics and rvalue references (`T&&`), including move constructors and move assignment operators. This provides us with a way to utilize temporary objects.

Our `move_to` function above can be rewritten as follows:

```cpp
struct MyString {
  // ...
  MyString(MyString&& other) {
    beg = other.beg;
    end = other.end;
    other.beg = other.end = nullptr;
  }
};
```

The expression characteristics we now focus on have been slightly expanded:

-   **Has identity**: Does it refer to an object? (i.e., does it have an address?)
-   **Movable**: Does it have move constructors, move assignment operators, etc., that allow us to utilize these temporary objects?

Thus, we have three value categories:

-   Has identity, not movable: **lvalue**.
-   Has identity, movable: **xvalue** (eXpiring value).
-   No identity, movable: **prvalue** (pure rvalue).
-   No identity, not movable: Such expressions cannot be used.

Additionally, C++11 introduced two composite categories:

-   **glvalue** (generalized lvalue): Has identity (lvalue and xvalue).
-   **rvalue**: Movable (prvalue and xvalue).

### std::move

To support move semantics, C++11 also introduced a utility function `std::move`, which casts an lvalue to an rvalue to trigger move semantics.

```cpp
int main() {
  std::vector<int> a = {1, 2, 3};
  std::cout << "a: " << a.data() << std::endl;
  std::vector<int> b = a;
  std::cout << "b: " << b.data() << std::endl;
  std::vector<int> c = std::move(b);
  std::cout << "c: " << c.data() << std::endl;
}
```

Therefore, we only need to change `push_back(str)` to `push_back(std::move(str))` to avoid copying.

```cpp
int main() {
  std::vector<std::string> vec;
  vec.reserve(3);
  for (int i = 0; i < 3; ++i) {
    std::string str;
    std::cin >> str;
    vec.push_back(std::move(str));
    // Another clever approach, requires C++17
    // std::cin >> vec.emplace_back();
  }
  return 0;
}
```

> Because `std::string` has Small String Optimization (SSO), short strings are stored directly within the structure. You may need to input longer strings to observe the immutability of the `data` pointer.

## Value Categories in C++17

C++17 further simplified value categories:

-   **lvalue**: Has identity, not movable.
-   **xvalue**: Has identity, movable.
-   **prvalue**: Initialization of an object.

C++11 extended copy elision to moves. In the code below, `urvo` will not move the object when RVO is enabled by the compiler.

C++17 requires that prvalues are not materialized until necessary; they are constructed directly into the storage of their final target. Before construction, the object does not yet exist. Therefore, in C++17, we do not have the "return" step, and thus do not need to rely on RVO. This can also be understood as mandatory URVO (Unnamed RVO), though NRVO (Named RVO) remains non-mandatory.

```cpp
std::string urvo() { return std::string("123"); }

std::string nrvo() {
  std::string s;
  s = "123";
  std::cout << s;
  return s;
}

int main() {
  std::string str = urvo();   // Direct construction
  std::string str2 = nrvo();  // Not necessarily direct construction, depends on optimization
}
```

At the same time, C++17 introduced the mechanism of temporary materialization. When we need to access member variables or call member functions—situations that require a glvalue—the prvalue can be implicitly converted to an xvalue.

### Common Misconceptions

In the examples below:

-   Returning `std::move(s)` in `f1` is redundant; it does not improve performance and instead interferes with the compiler's NRVO optimization.
-   Returning `std::move(s)` in `f2` is dangerous; the rvalue reference returned by the function points to the destroyed local variable `s`, resulting in a dangling reference.

```cpp
std::string f1() {
  std::string s = "123";
  // Equivalent to return std::string(std::move(s))
  return std::move(s);
}

std::string&& f2() {
  std::string s = "123";
  return std::move(s);
}
```

## References and Recommended Reading

1.  [Value categories](https://en.cppreference.com/w/cpp/language/value_category)
2.  [Wording for guaranteed copy elision through simplified value categories](http://www.open-std.org/jtc1/sc22/wg21/docs/papers/2016/p0135r1.html)
3.  [Value Categories in C++](https://paul.pub/cpp-value-category/)
4.  [Everything You Need to Know About C++ Rvalue References, Moves, and Value Category Systems](https://zclll.com/index.php/cpp/value_category.html)
5.  [Copy elision](https://en.cppreference.com/w/cpp/language/copy_elision)
