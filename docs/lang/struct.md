author: Ir1d, cjsoft, Lans1ot

A **struct** can be viewed as a collection of member elements.

It can be considered a user-defined data type.

???+ note "Note"
    The `struct` described on this page is different from the `struct` in C. In C++, `struct` has been extended to be a class specifier similar to [`class`](./class.md).

## Defining a Struct

```cpp
struct Object {
  int weight;
  int value;
} e[array_length];

const Object a;
Object b, B[array_length], tmp;
Object *c;
```

In the example above, a struct named `Object` is defined with two member elements, `value` and `weight`, both of type `int`.

After the `}`, a constant `a`, a variable `b`, a variable `tmp`, an array `B`, and a pointer `c` of type `Object` are defined. For any existing type, you can use this method to define constants, variables, pointers, arrays, etc.

*Regarding pointers: It is not strictly necessary to master them.*

### Defining Pointers

Defining a pointer to a built-in type is the same as usual.

When defining a struct pointer, use `StructName*`.

```cpp
struct Edge {
  /*
  ...
  */
  Edge* nxt;
};
```

The example above is for illustrative purposes only; do not worry about its practical meaning.

## Accessing/Modifying Member Elements

You can use `variable_name.member_name` to access a member. For example, you can use `cout << var.v` to output the `v` member of `var`.

You can also use `pointer_name->member_name` or `(*pointer_name).member_name` to access a member. For example, using `(*ptr).v = tmp` or `ptr->v = tmp` assigns `tmp` to the member element `v` of the struct pointed to by the struct pointer `ptr`.

## Why Do We Need Structs?

First of all, there are many ways to reach the same goal, and you can achieve the same effects without using structs. However, structs allow you to explicitly bundle member elements (usually variables in competitive programming) together. For instance, the `Object` struct in the example above groups `value` and `weight` together (the practical meaning of defining this struct is to represent the weight and value of an item). The benefit of this is that it restricts the usage of member elements.
Imagine if you didn't use a struct and instead had two arrays `value[]` and `Value[]`; it would be very easy to mix them up. Using a struct reduces the probability of making variable usage errors.

Furthermore, different structs (struct types, such as the `Object` struct) or different struct variables (instances of a struct, such as the `e` array above) can have member elements with the same name (e.g., `tmp.value`, `b.value`). These identically named members are independent of each other (they have their own memory; for example, modifying `tmp.value` will not affect the value of `b.value`).
This allows you to describe an item using identical or similar variable names. For example, `Object` has a member variable `value`; we could also define a `Car` struct that also has a `value` member. If we didn't use structs, we might need to define arrays with different names like `valueOfObject[]` and `valueOfCar[]` to distinguish them.

*If you want to describe an entity in more detail, you can also define member functions. Please refer to [Class](./class.md) for more details.*

## More Operations?

See [Class](./class.md) for details.

## Notes

To improve memory access efficiency, compilers may align members at specific byte boundaries when arranging their storage locations, which means there may be empty spaces within the struct. Therefore, the space occupied by the struct may be greater than the sum of the space occupied by all its members.

## References

1.  [Class - zh.cppreference.com](https://zh.cppreference.com/w/cpp/language/class)
2.  [Data structures - cplusplus.com](http://www.cplusplus.com/doc/tutorial/structures/)
3.  [Alignment - Microsoft Docs](https://docs.microsoft.com/en-us/cpp/cpp/alignment-cpp-declarations)
