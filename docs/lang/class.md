author: Ir1d, cjsoft, Lans1ot, JasonkayZK

A class is an extension of a structure; it can possess not only member elements but also member functions.

In Object-Oriented Programming (OOP), an object is an instance of a class, which is essentially a variable.

In C++, the `struct` keyword also defines a class. The definition of **structure** mentioned above comes from C. Due to historical reasons, C++ has retained and extended `struct`.

## Defining a Class

A class is defined using the `class` or `struct` keyword. The following examples use `class`.

```cpp
class ClassName {
  ...
};

// Example:
class Object {
 public:
  int weight;
  int value;
} e[array_length];

const Object a;
Object b, B[array_length];
Object *c;
```

This is much the same as using `struct`. The example above defines a class named `Object`. This class has two member elements, `weight` and `value`, and defines an array `e` using this type after the `}`.

Defining a pointer to a class is the same as for [`struct`](./struct.md).

### Access Specifiers

Unlike the examples in [`struct`](./struct.md), this example uses `public`, which is an access specifier.

-   `public`: Each member following this access specifier can be accessed publicly; simply put, it can be accessed both **inside** and **outside** the class.
-   `protected`: Each member following this access specifier can be accessed by members of the **class itself**, derived classes, or friends, but **cannot be accessed** from outside the class.
-   `private`: Each member following this access specifier can **only** be accessed by members of the **class itself** or friends, and **cannot** be accessed from outside the class or from derived classes.

All members of a `struct` are `public` by default, while all members of a `class` are `private` by default.

??? note "Basic concepts of friends and derived classes"
    Friend (`friend`): Using the `friend` keyword to qualify a function or class allows the **qualified entity** to access the private (`private`) or protected (`protected`) members of that class without being a member function or member class. Simply put, as long as it carries the `friend` tag of that class, it can access private or protected member elements.
    
    Derived class (`derived class`): C++ allows using one class as a **base class** and **deriving** a **derived class** from it. The derived class inherits (according to specific rules) the member variables and member functions from the base class. This can improve code reusability.
    
    Derivation represents an "is-a" relationship. For example, a cat (derived class) "is a" mammal (base class).
    
    Regarding the difference between `private` and `protected` above, it can be viewed as: a derived class can access the `protected` elements of the base class (the same applies to `public`), but it cannot access `private` elements.

## Accessing and Modifying Member Element Values

The methods are the same as for [`struct`](./struct.md):

-   Use the `.` operator for variables.
-   Use the `->` operator for pointers.

## Member Functions

Member functions are functions contained within a class.

??? note "Example of common member functions"
    ```cpp
    vector.push_back();
    set.insert();
    queue.empty();
    ```

```cpp
class Class_Name {
  ... type Function_Name(...) { ... }
};

// Example:
class Object {
 public:
  int weight;
  int value;

  void print() {
    cout << weight << endl;
    return;
  }

  void change_w(int);
};

void Object::change_w(int _weight) { weight = _weight; }

Object var;
```

This class has a function to print the `Object` member elements and a function to change the `weight` member element.

Similar to functions, member functions can be declared first and then defined, as shown on line 14 (declaration) and after line 17 (definition).

To call the `print` member function of `var`, you can use `var.print()`.

### Operator Overloading

??? note "What is overloading?"
    C++ allows the programmer to specify different definitions for functions or operators with the same name. This is called **overloading**.
    
    If one or more of the parameter types or the number of parameters of two functions with the same name differ, these functions are considered different.
    
    Note: If two functions with the same name differ only in their return type, they cannot be overloaded, and the compiler will refuse to compile!
    
    If no ambiguity arises during a call (meaning it is impossible to uniquely determine the called function based on the types and number of provided arguments, which often happens with functions having default parameters), the compiler will determine which function to call based on the provided arguments.
    
    This process is called overload resolution.

Overloading operators can, to some extent, replace functions and simplify code.

Below is an example of overloading operators.

```cpp
class Vector {
 public:
  int x, y;

  Vector() : x(0), y(0) {}

  Vector(int _x, int _y) : x(_x), y(_y) {}

  int operator*(const Vector& other) const { return x * other.x + y * other.y; }

  Vector operator+(const Vector&) const;
  Vector operator-(const Vector&) const;
};

Vector Vector::operator+(const Vector& other) const {
  return Vector(x + other.x, y + other.y);
}

Vector Vector::operator-(const Vector& other) const {
  return Vector(x - other.x, y - other.y);
}

// Lines 4 and 5 assign values to x and y; see below for implementation.
```

This example defines a vector class and overloads the `*`, `+`, and `-` operators, representing the vector dot product, vector addition, and vector subtraction, respectively.

The template for overloading operators can be roughly divided into the following parts.

```text
/* Overloaded within class definition */ ReturnType operator@(params){...}

/* Declared within class, defined externally */ ReturnType ClassName::operator@(params){...}
```

For custom classes, if certain operators are overloaded (generally, only the `<` comparison operator is needed), you can use corresponding STL containers or algorithms, such as [`sort`](../basic/stl-sort.md).

For more information, please refer to the fourth item in "References".

??? note "Operators that can be overloaded"
    ```text
    +       -       *       /       %       ^       &
    |       ~       !       =       <       >       +=
    -=      *=      /=      %=      ^=      &=      |=
    <<      >>      >>=     <<=     ==      !=      <=
    >=      &&      ||      ++      --      ,       ->*
    ->      ()      []      new     new []  delete  delete []
    ```

### Setting Initial Values During Variable Instantiation

To accomplish this, you need to define a **default constructor**.

```cpp
class ClassName {
  ... ClassName(...)... { ... }
};

// Example:
class Object {
 public:
  int weight;
  int value;

  Object() {
    weight = 0;
    value = 0;
  }
};
```

This example defines a default constructor for `Object`, which can initialize all member elements to `0` when we instantiate an `Object` type variable.

If there is no explicit constructor, the compiler assumes the class has an implicit default constructor. In other words, if no constructor is defined, the compiler will automatically generate a default constructor and initialize the member elements according to their types (the same as defining variables of built-in types).

In this case, the member elements are uninitialized, and the result of accessing uninitialized variables is undefined (meaning it is unknown what value will be returned).

If you need to customize the initial values, you can define (or overload) a constructor.

??? note "About defining (or overloading) constructors"
    Generally, a default constructor takes no arguments, which distinguishes it from a constructor. The definitions of a constructor and a default constructor are largely the same, differing only in the number of parameters.
    
    Constructors can be overloaded (the first one is called the definition). Note that if you have already defined a constructor, the compiler will no longer generate a parameterless default constructor. This may cause attempts to construct variables using the default method to fail compilation (i.e., not providing initialization parameters).

C++11 and later versions can use `{}` to initialize variables.

??? note "About `{}`"
    When initializing with `{}`, the `std::initializer_list` lightweight proxy object is used.
    
    The initialization steps are roughly as follows:
    
    1.  Attempt to find a default constructor with `std::initializer_list` as a parameter; if found, call it (stop searching after calling, same below).
    2.  Attempt to fill the elements in `{}` into other constructor parameters; if the parameters can be filled in order (default parameters count), call that constructor.
    3.  If there are no `private` member elements, attempt to assign values sequentially **outside the class** according to the order of element definition or index order.
    
    *The above process is a simplified version of the complete process; for details, see "References 9".*

```cpp
class Object {
 public:
  int weight;
  int value;

  Object() {
    weight = 0;
    value = 0;
  }

  Object(int _weight, int _value) {
    weight = _weight;
    value = _value;
  }

  // the same as
  // Object(int _weight,int _value):weight(_weight),value(_value) {}
};

// the same as
// Object::Object(int _weight,int _value){
//   weight = _weight;
//   value = _value;
// }
//}

Object A;        // ok
Object B(1, 2);  // ok
Object C{1, 2};  // ok,(C++11)
```

??? note "About implicit type conversion"
    Sometimes you might write code like this:
    
    ```cpp
    class Node {
     public:
      int var;
    
      Node(int _var) : var(_var) {}
    };
    
    Node a = 1;
    ```
    
    This seems illogical: the `int` type cannot be converted to the `Node` type, but the compiler will not report an error.
    
    The reason is that during assignment, `Node::Node(int)` is called with `1` as the argument, followed by the default copy function.
    
    However, in most cases, the programmer wants the compiler to report an error. In this case, you can add the `explicit` keyword before the constructor to require explicit calls.
    
    ```cpp
    class Node {
     public:
      int var;
    
      explicit Node(int _var) : var(_var) {}
    };
    ```
    
    This means `Node a = 1` will report an error, but `Node a = Node(1)` will not, because the latter explicitly calls the constructor. Of course, most people would not write the latter code, but this example is sufficient to illustrate the role of `explicit`.
    
    *However, in competitive programming, to avoid such situations, it is common to "strengthen code standards" and avoid them at the source.*

### Destruction

This is an unavoidable problem. Every variable will be destroyed when its scope ends.

However, when a pointer pointing to dynamically allocated memory is destroyed, the memory it points to is not automatically released; it must be released manually.

If a structure's member elements contain pointers, you will encounter the same problem. You need to use a destructor to manually release dynamic memory.

When a variable is destroyed, the **destructor** is called. The overloading method is the same as the constructor, but you must add `~` in front.

*The default destructor is usually sufficient for competitive programming; we usually only overload the destructor when member elements contain pointers.*

```cpp
class Object {
 public:
  int weight;
  int value;
  int* ned;

  Object() {
    weight = 0;
    value = 0;
  }

  ~Object() { delete ned; }
};
```

### Assigning Values to Class Variables

By default, assignment follows the rules for assigning corresponding member elements. You can also use `ClassName()` or `ClassName{}` to generate a temporary variable and then use it for assignment.

The former only calls the copy constructor, while the latter calls the default constructor before calling the copy constructor.

Additionally, default assignment performs a **shallow copy** on each corresponding element. If there are pointers among the member elements, the member pointers of the two variables will have the same address after the assignment is complete.

```cpp
// A, tmp1, tmp2, and tmp3 are of type Object
tmp1 = A;
tmp2 = Object(...);
tmp3 = {...};
```

To solve pointer issues or perform more operations, you need to overload the corresponding constructor.

*For more on constructors, see the sixth item in "References".*

## References

1.  [cppreference class](https://zh.cppreference.com/w/cpp/language/class)
2.  [cppreference access](https://zh.cppreference.com/w/cpp/language/access)
3.  [cppreference default_constructor](https://zh.cppreference.com/w/cpp/language/default_constructor)
4.  [cppreference operator](https://zh.cppreference.com/w/cpp/language/operators)
5.  [cplusplus Data structures](http://www.cplusplus.com/doc/tutorial/structures/)
6.  [cplusplus Special members](http://www.cplusplus.com/doc/tutorial/classes2/)
7.  [C++11 FAQ](http://www.stroustrup.com/C++11FAQ.html)
8.  [cppreference Friendship and inheritance](http://www.cplusplus.com/doc/tutorial/inheritance/)
9.  [cppreference value initialization](https://zh.cppreference.com/w/cpp/language/value_initialization)
