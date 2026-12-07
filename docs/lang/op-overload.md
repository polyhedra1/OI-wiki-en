Operator overloading is the redefinition of operators to support operations on specific data types. Operator overloading is a special case of function overloading.

> When an operator appears in an expression, and at least one of the operands has a class or enumeration type, overload resolution is used to determine which user-defined function satisfying the corresponding declaration should be called.[^ref1]

In simpler terms, if we view the use of an "operator" as calling a special function (e.g., treating `1+2` as calling `add(1, 2)`), and at least one of the function's arguments (operands) is of `class`, `struct`, or `enum` type, the compiler must decide which user-defined function to call based on the types of the operands.

In C++, we can overload almost all available operators.

???+ note "List of some overloadable operators"
    Unary operations: `+` (positive sign); `-` (negative sign); `~` (bitwise NOT); `++`; `--`; `!` (logical NOT); `*` (dereference); `&` (address-of); `->` (class member access operator), etc.
    
    Binary operations: `+`; `-`; `&` (bitwise AND); `[]` (subscript); `==`; `=` (assignment), etc.
    
    Others: `()` (function call); `""` (suffix identifier[^ref2], since C++11); `new` (memory allocation); `,` (comma operator); `<=>` (three-way comparison[^ref3], since C++20), etc.

## Restrictions

Operator overloading has the following restrictions:

-   Only existing operators can be overloaded; you cannot define new operators yourself.
-   The following operators cannot be overloaded: `::` (scope resolution), `.` (member access), `.*` (member access via pointer-to-member), `?:` (ternary operator).
-   The precedence, number of operands, and associativity of overloaded operators cannot be changed.
-   Overloading `&&` (logical AND) and `||` (logical OR) causes them to lose short-circuit evaluation.

## Implementation

Operator overloading can be done in two ways: as a member function or as a non-member function.

When overloaded as a member function, there is an implicit `this` pointer pointing to the current object as an argument, so the number of function parameters is one less than the number of operands.

When overloaded as a non-member function, the number of function parameters is the same as the number of operands.

The basic format is (assuming the operator to be overloaded is `@`):

```cpp
class Example {
  // Example of member function
  Return value operator@(Parameters other than itself) { /* ... */ }
};

// Example of non-member function
Return value operator@(All parameters involved in the operation) { /* ... */ }
```

Below are several examples of operator overloading.

### Basic Arithmetic Operators

The following defines a 2D vector structure `Vector2D` and implements the overloading of addition and the dot product.

??? note "Example of overloading arithmetic operators"
    ```cpp
    struct Vector2D {
      double x, y;
    
      Vector2D(double a = 0, double b = 0) : x(a), y(b) {}
    
      Vector2D operator+(Vector2D v) const { return Vector2D(x + v.x, y + v.y); }
    
      // Note that the return type does not have to be this class
      double operator*(Vector2D v) const { return x * v.x + y * v.y; }
    };
    ```

### Increment and Decrement Operators

Increment and decrement operators are divided into two categories: prefix (`++a`) and postfix (`a++`). To distinguish between prefix and postfix, a dummy `int` parameter must be added when overloading the postfix operator.

You can think of prefix increment as calling `operator++(a)` or `a.operator++()`, and postfix increment as calling `operator++(a, 0)` or `a.operator++(0)`.

??? note "Example of overloading prefix and postfix increment operators"
    ```cpp
    struct MyInt {
      int x;
    
      // Prefix, corresponds to ++a
      MyInt &operator++() {
        x++;
        return *this;
      }
    
      // Postfix, corresponds to a++
      MyInt operator++(int) {
        MyInt tmp;
        tmp.x = x;
        x++;
        return tmp;
      }
    };
    ```

Additionally, for built-in increment/decrement operators, the prefix operator returns a reference, while the postfix operator returns a value. Although overloaded operators do not strictly have to follow this restriction, it is semantically expected that they maintain consistency with the built-in operators regarding return types.

For a type T, the typical definition of overloaded increment operators is as follows:

| Overload Definition (using `++` as an example) | Member Function | Non-member Function |
| ------------------------ | ----------------------- | -------------------------- |
| Prefix | `T& T::operator++();` | `T& operator++(T& a);` |
| Postfix | `T T::operator++(int);` | `T operator++(T& a, int);` |

### Function Call Operator

The function call operator `()` can only be overloaded as a member function. After overloading the `()` operator for a class, objects of that class can be called like functions.

A common application of overloading the `()` operator is to pass a structure that overloads `()` as a custom comparison function into STL containers like `std::priority_queue`.

Here is an example: Given $n$ students' names and scores, sort them by score in descending order, and by name in lexicographical ascending order if scores are tied, then output the name and score of the top-ranked student.

The following defines a comparison structure to implement the sorting logic for a custom priority queue.

??? note "Example of overloading the function call operator"
    ```cpp
    struct student {
      string name;
      int score;
    };
    
    struct cmp {
      bool operator()(const student& a, const student& b) const {
        return a.score < b.score || (a.score == b.score && a.name > b.name);
      }
    };
    
    // Note that the template parameter passed is the struct name, not an instance
    priority_queue<student, vector<student>, cmp> pq;
    ```

### Comparison Operators

In `std::sort` and some STL containers, the `<` operator is required. When using custom types, you need to overload it manually.

Below is an example that implements the same functionality as the previous section.

??? note "Example of overloading comparison operators"
    ```cpp
    struct student {
      string name;
      int score;
    
      // Overload the < operator
      bool operator<(const student& a) const {
        return score < a.score || (score == a.score && name > a.name);
        // The this pointer is omitted above; the full expression is as follows:
        // this->score<a.score||(this->score==a.score&&this->name>a.name);
      }
    };
    
    priority_queue<student> pq;
    ```

The code above overloads the less-than operator as a member function; it can also be overloaded as a non-member function.

??? note "Overloading as a non-member function"
    ```cpp
    struct student {
      string name;
      int score;
    };
    
    bool operator<(const student& a, const student& b) {
      return a.score < b.score || (a.score == b.score && a.name > b.name);
    }
    
    priority_queue<student> pq;
    ```

In fact, once the `<` operator is defined, the other five comparison operators can be easily implemented.

```cpp
/* clang-format off */

// The following implementations all overload the less-than operator as a non-member function

bool operator<(const T& lhs, const T& rhs) { /* Overload the less-than operator here */ }
bool operator>(const T& lhs, const T& rhs) { return rhs < lhs; }
bool operator<=(const T& lhs, const T& rhs) { return !(lhs > rhs); }
bool operator>=(const T& lhs, const T& rhs) { return !(lhs < rhs); }
bool operator==(const T& lhs, const T& rhs) { return !(lhs < rhs) && !(lhs > rhs); }
bool operator!=(const T& lhs, const T& rhs) { return !(lhs == rhs); }
```

??? note "Regarding the three-way comparison operator in C++20"
    If you are using C++20 or higher, you can use the default three-way comparison operator to simplify the code.[^ref3]
    
    ```cpp
    auto operator<=>(const T &lhs, const T &rhs) = default;
    ```
    
    Default comparisons compare member variables one by one in the order of their declaration.[^ref4]
    
    You can also use custom three-way comparisons. In this case, you must choose the ordering relationship ( `std::strong_ordering`, `std::weak_ordering`, or `std::partial_ordering`), or return an object such that:
    
    -   If `a < b`, then `(a <=> b) < 0`;
    -   If `a > b`, then `(a <=> b) > 0`;
    -   If `a` and `b` are equal or equivalent, then `(a <=> b) == 0`.
    
    For specific implementation details, please refer to [Comparison operators #Three-way comparison - cppreference](https://en.cppreference.com/w/cpp/language/operator_comparison#Three-way_comparison).

References and Notes:

[^ref1]: [Operators - cppreference](https://en.cppreference.com/w/cpp/language/operators)

[^ref2]: [User-defined literals - cppreference](https://en.cppreference.com/w/cpp/language/user_literal)

[^ref3]: [Comparison operators #Three-way comparison - cppreference](https://en.cppreference.com/w/cpp/language/operator_comparison#Three-way_comparison)

[^ref4]: [Default comparisons - cppreference](https://en.cppreference.com/w/cpp/language/default_comparisons)
