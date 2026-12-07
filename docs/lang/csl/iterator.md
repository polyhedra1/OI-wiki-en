In the STL, an iterator is an object used to access and inspect elements within an STL container. Its behavioral pattern is similar to a pointer, but it encapsulates certain validity checks and provides a uniform access format. Similar concepts exist in many other high-level languages, such as Python's `__iter__` function and C#'s `IEnumerator`.

## Basic Usage

Iterators may sound obscure, but an iterator itself can simply be viewed as a data pointer. Iterators primarily support two operators: increment (`++`) and dereference (the unary `*` operator). Increment is used to move the iterator, while dereference retrieves or modifies the element it points to.

The type of an iterator pointing to an element in an [STL container](./container.md) `container` is generally `container::iterator`.

Iterators can be used to traverse containers. For example, the two for loops below have the exact same effect:

```cpp
vector<int> data(10);

for (int i = 0; i < data.size(); i++)
  cout << data[i] << endl;  // Access elements using subscripts

for (vector<int>::iterator iter = data.begin(); iter != data.end(); iter++)
  cout << *iter << endl;  // Access elements using iterators
// Since C++11, auto iter = data.begin() can be used to simplify the above code
```

???+ tip "Usage of `auto` in Competitive Programming"
    Most competitors prefer to use `auto` to replace verbose iterator declarations. According to the [Supplementary Notes on Programming Language Usage Restrictions in NOI Series Activities](https://www.noi.cn/xw/2021-09-01/735729.shtml) released in September 2021, NOI series competitions (including CSP J/S) use **C++14** during evaluation, a version that already supports the `auto` keyword.

## Classification

In the definition of the STL, iterators are categorized into the following types based on the operations they support:

-   InputIterator: Only required to support copying, incrementing, and dereference access.
-   OutputIterator: Only required to support copying, incrementing, and dereference assignment.
-   ForwardIterator: Supports multiple-pass traversal and dereference access based on InputIterator, guaranteeing consistent results across multiple accesses.
-   BidirectionalIterator: Supports decrementing (i.e., reverse traversal) based on ForwardIterator.
-   RandomAccessIterator: Supports addition, subtraction, and comparison operations (i.e., random access) based on BidirectionalIterator.
-   ContiguousIterator: Requires that for a dereferenceable iterator `a` and an integer value `n`, `a + n` satisfies that `*(a + n)` is equivalent to `*(std::addressof(*a) + n)` (i.e., contiguous storage).

    ContiguousIterator was officially introduced in C++17.

???+ tip "Why is an Input Iterator Called an Input Iterator?"
    "Input" means that "input can be obtained from the iterator," while "output" means that "one can output to the iterator."
    
    The agents performing the "input" and "output" actions are other parts of the program, not the iterator itself.

These iterator categories are not mutually exclusive. In fact, except for output iterators, iterators listed later in the hierarchy contain the capabilities of those listed before them. For example, wherever a forward iterator is required, a bidirectional iterator can be used just as well. Starting from forward iterators, if these iterators also implement the functionality of output iterators (i.e., allowing write operations), they are referred to as mutable iterators. Consequently, categories such as "mutable random access iterators" can be derived.

Different [STL containers](./container.md) support different iterator types, which should be kept in mind during usage.

Array pointers satisfy all requirements of contiguous iterators (or random access iterators, for C++14 and earlier) and can be used as contiguous iterators.

## Related Functions

Many [STL functions](./algorithm.md) take iterators as parameters.

You can use `std::advance(it, n)` to move the iterator `it` forward by `n` steps; if `n` is negative, it corresponds to moving backward, in which case the iterator must satisfy the bidirectional iterator requirements, otherwise the behavior is undefined.

Since C++11, you can use `std::next(it)` to obtain the successor of a forward iterator `it` (without modifying `it`), and `std::next(it, n)` to obtain the $n$-th successor of a forward iterator `it`.

Since C++11, you can use `std::prev(it)` to obtain the predecessor of a bidirectional iterator `it` (without modifying `it`), and `std::prev(it, n)` to obtain the $n$-th predecessor of a bidirectional iterator `it`.

[STL containers](./container.md) generally support access starting from one or both ends, as well as support for [const modifiers](../const.md). For example, a container's `begin()` function returns an iterator pointing to the first element of the container, `rbegin()` returns a reverse iterator pointing to the last element of the container, `cbegin()` returns a const iterator pointing to the first element of the container, and `end()` returns an iterator pointing to the end of the container (the "end" is not the last element, but rather can be thought of as the successor of the last element; the predecessor of the "end" is the last element in the container, and the end iterator itself does not point to any valid element).

You can check [Iterator library - cppreference.com](https://en.cppreference.com/w/cpp/iterator) for more usages.
