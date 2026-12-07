This page provides a brief introduction to the sorting algorithms implemented in the C and C++ standard libraries.

Unless otherwise specified, the functions listed on this page are defined in the `<algorithm>` header.

## qsort

See: [`qsort`](https://en.cppreference.com/w/c/algorithm/qsort), [`std::qsort`](https://en.cppreference.com/w/cpp/algorithm/qsort)

This function is the general-purpose array sorting function in the C standard library. The specific algorithm used is determined by the library implementation. It is defined in `<stdlib.h>` in C, and in `<cstdlib>` in the C++ standard library.

???+ warning "Note[^note2]"
    Although the function is named `qsort`, neither the C nor POSIX standards require this function to use [Quick Sort](./quick-sort.md), nor do they guarantee any specific complexity or stability.

### Comparison Function for qsort and bsearch

The `qsort` function has four parameters: the array name, the number of elements, the size of each element, and the comparison rule. The comparison rule is determined by a specified comparison function, allowing for different sorting criteria.

The comparison function must accept two parameters of type `const void *`. The return value must be a positive number, a negative number, or 0.

An example of a comparison function:

```c
int compare(const void* p1, const void* p2)  // Comparison function for int array
{
  int* a = (int*)p1;
  int* b = (int*)p2;
  if (*a > *b)
    return 1;  // Return positive if a > b
  else if (*a < *b)
    return -1;  // Return negative if a < b
  else
    return 0;  // Return 0 if a == b
}
```

Note: Using the subtraction of two elements as the return value instead of explicitly returning positive/negative numbers is a typical error, as it may lead to overflow errors.

The following is an example of sorting a struct:

```c
struct eg  // Example struct
{
  int e;
  int g;
};

// Comparison function for struct eg array: sort by member e
int compare(const void* p1, const void* p2) {
  struct eg* a = (struct eg*)p1;
  struct eg* b = (struct eg*)p2;
  if (a->e > b->e)
    return 1;  // Return positive if a > b
  else if (a->e < b->e)
    return -1;  // Return negative if a < b
  else
    return 0;  // Return 0 if a == b
}
```

From this, it can also be seen that equivalence does not imply equality; it only means that the two elements are equivalent under the given comparison rule.

## std::sort

See: [`std::sort`](https://en.cppreference.com/w/cpp/algorithm/sort)

Usage:

```cpp
// a[0] .. a[n - 1] is the sequence to be sorted
// Sort a in-place in ascending order
std::sort(a, a + n);

// cmp is the custom comparison function
std::sort(a, a + n, cmp);
```

Note: The return value of the comparison function for `sort` is `true` or `false`, representing the relative order of two elements. This is completely different from the semantics of the three-valued comparison function used by `qsort`. See the documentation for `sort` linked above for details.

If `cmp` defines a strict weak ordering, converting it to the three-valued comparison rule of `qsort` should return `cmp(a,b) ? -1 : cmp(b,a) ? 1 : 0`, where equivalent elements must return zero.

`std::sort` is the most commonly used sorting function in the C++ library. The last parameter is a binary comparison function; if `cmp` is not specified, it defaults to sorting in ascending order.

Older C++ standards only required its **average** time complexity to be $O(n\log n)$. The C++11 standard and subsequent standards require its **worst-case** time complexity to be $O(n\log n)$.

The C++ standard does not strictly mandate the algorithm used for this function; the specific implementation depends on the standard library. For example, the implementations in [libstdc++ 14.2.0](https://github.com/gcc-mirror/gcc/blob/releases/gcc-14.2.0/libstdc%2B%2B-v3/include/bits/stl_algo.h#L1876-L1908) and [libc++ 20.1.8](https://github.com/llvm/llvm-project/blob/llvmorg-20.1.8/libcxx/include/__algorithm/sort.h#L709-L727) both use [Introsort](./quick-sort.md#introsort).

## std::nth_element

See: [`std::nth_element`](https://en.cppreference.com/w/cpp/algorithm/nth_element)

Usage:

```cpp
std::nth_element(first, nth, last);
std::nth_element(first, nth, last, cmp);
```

It rearranges the elements in `[first, last)` such that the element pointed to by `nth` is the element that would be in that position if the range were sorted. All elements before the new `nth` element are less than or equal to the elements after the new `nth` element.

The specific implementation is determined by the standard library. Common implementations use [Quickselect](https://en.wikipedia.org/wiki/Quickselect) or [Introselect](https://en.wikipedia.org/wiki/Introselect), where after each partition, the algorithm only continues to process the side containing the target position.

For both usages, the C++ standard requires an average time complexity of $O(n)$, where $n$ is `std::distance(first, last)`.

It is commonly used to build a [K-D Tree](../ds/kdt.md).

## std::stable_sort

See: [`std::stable_sort`](https://en.cppreference.com/w/cpp/algorithm/stable_sort)

Usage:

```cpp
std::stable_sort(first, last);
std::stable_sort(first, last, cmp);
```

A stable sort that guarantees that the relative order of equivalent elements remains the same as in the original sequence.

The time complexity is $O(n\log^2 n)$, or $O(n\log n)$ if additional memory is available.

## std::partial_sort

See: [`std::partial_sort`](https://en.cppreference.com/w/cpp/algorithm/partial_sort)

Usage:

```cpp
// mid = first + k
std::partial_sort(first, mid, last);
std::partial_sort(first, mid, last, cmp);
```

Selects the top `k` elements from `[first, last)` according to `cmp`, sorts them, and places them into `[first, mid)`; the order of the remaining elements is not guaranteed. If `cmp` is not specified, it defaults to sorting in ascending order.

Complexity: Approximately $(\textit{last}-\textit{first})\log(\textit{mid}-\textit{first})$ applications of `cmp`.

Principle:

The idea behind `std::partial_sort` is: perform `make_heap()` on the range `[first, mid)` of the original container to construct a max-heap, then compare each element in `[mid, last)` with the element at `first` (which is the maximum in the heap). If an element is smaller than the maximum, swap it with the element at `first` and adjust the elements in `[first, mid)` to maintain the max-heap property. After comparing all elements, perform a `sort_heap()` on the elements in `[first, mid)` to arrange them in ascending order. Note that heap order and sorted order are different.

## Custom Comparison

See: [Operator Overloading](https://en.cppreference.com/w/cpp/language/operators)

Built-in types (like `int`) and user-defined structs allow for customizing the comparison function used when calling STL sorting functions. You can pass a binary comparison function as the last parameter when calling the function.

For user-defined structs, you must define at least one relational operator or provide a binary comparison function before using STL sorting functions on them. It is generally recommended to define `operator<`. [^note1]

Example:

```cpp
int a[1009], n = 10;
// ...
std::sort(a + 1, a + 1 + n);                  // Sort in ascending order
std::sort(a + 1, a + 1 + n, greater<int>());  // Sort in descending order
```

```cpp
struct data {
  int a, b;

  bool operator<(const data rhs) const {
    return (a == rhs.a) ? (b < rhs.b) : (a < rhs.a);
  }
} da[1009];

bool cmp(const data u1, const data u2) {
  return (u1.a == u2.a) ? (u1.b > u2.b) : (u1.a > u2.a);
}

// ...
std::sort(da + 1, da + 1 + 10);  // Sort in ascending order using the < operator defined in the struct
std::sort(da + 1, da + 1 + 10, cmp);  // Sort in descending order using the cmp function
```

### Strict Weak Ordering

See also: [Applications in C++ - Order Theory](../math/order-theory.md#applications-in-c)

The operator used for sorting must satisfy [strict weak ordering](../math/order-theory.md#binary-relations); otherwise, unpredictable behavior (such as runtime errors or incorrect sorting) may occur.

Common mistakes:

-   Using `<=` to define the "less than" operator in sorting.
-   Reading an array whose values might change externally while the sorting operator is being called (common in shortest path algorithms).
-   Using the result of comparing the maximum/minimum of multiple numbers as a sorting operator (a classic error in problems like the "Queen Game" or "Job Scheduling").

## External Links

-   [A Brief Discussion on the Application of Adjacent Exchange Sorting and Issues to Note](https://ouuan.github.io/浅谈邻项交换排序的应用以及需要注意的问题/)

## References and Notes

[^note1]: Because most standard algorithms default to using `operator<` for comparisons.

[^note2]: [qsort, qsort_s - cppreference.com](https://en.cppreference.com/c/algorithm/qsort)
