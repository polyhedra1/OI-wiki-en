A **union** is a special class type that can hold only one of its non-static data members at a time.

The 2023 NOI syllabus officially included unions in the introductory-level content.

## Defining a Union

The class specifier for a union declaration is similar to that of a class or [struct](./struct.md):

```cpp
union MyUnion {
  int x;
  long long y;
} x;
```

The definition of a union is similar to that of a struct. According to the definition above, `MyUnion` can also be used as a custom type. The name `MyUnion` can be omitted.

## Accessing/Modifying Member Elements

Similar to a struct, members can be accessed using `variable_name.member_name`.

The memory space occupied by a union is **no less than** the size of its largest member, and all members **share the same memory space and address**. When a member is assigned a value, because the memory is shared, all other members in the union are overwritten. This means that at any given time, the union can only hold the value of one member.

For more information on the usage of unions, please refer to [cppreference: Union declaration](https://en.cppreference.com/w/cpp/language/union).
