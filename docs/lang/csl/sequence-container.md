author: MingqiHuang, Xeonacid, greyqz, i-Yirannn, ChenZ01

## `vector`

`std::vector` is a **contiguous-memory**, **resizable** array (also known as a list) data structure provided by the STL. It offers linear-time insertion and deletion, and constant-time random access.

### Why Use `vector`

As OIers, our pursuit of program efficiency far exceeds engineering-level stability. Because of its dynamic memory management, the time efficiency of `vector` is sometimes lower than that of static arrays, which can be even worse when the OJ server does not fully enable optimizations. Therefore, `vector` is typically not chosen for normal data storage. Below are several excellent properties of `vector` that make it extremely helpful when these characteristics are needed.

#### `vector` Can Dynamically Allocate Memory

Often we cannot pre-allocate a massive amount of space (e.g., preprocessing the divisors of all numbers from $1$ to $n$). Although we may know the total data volume is within acceptable memory limits, an individual dataset might still be very large. In such cases, `vector` helps control memory usage within a reasonable range. `vector` also supports dynamic expansion, which comes in handy when memory is extremely tight.

#### `vector` Overloads Comparison and Assignment Operators

`vector` overloads six comparison operators implemented lexicographically, making it convenient to check whether two containers are equal (with complexity linear to the container size). For example, `vector<char>` can be used to implement string comparison (though using `std::string` is still faster and more convenient). Additionally, `vector` overloads the assignment operator, making array copying much easier.

#### Convenient Initialization of `vector`

Since `vector` overloads the `=` operator, we can easily assign values to a `vector` as a whole. Furthermore, starting from C++11, `vector` supports [list initialization](https://en.cppreference.com/w/cpp/language/list_initialization), such as `vector<int> data {1, 2, 3};`.

### How to Use `vector`

Common usage is introduced below. For details, [please refer to the C++ documentation](https://en.cppreference.com/w/cpp/container/vector).

#### Constructors

See the following code for examples (assuming you have imported `std` namespace types via `using`):

```cpp
// 1. Create empty vector; constant complexity
vector<int> v0;
// 1+. This line ensures constant time complexity when inserting the first 3 elements into the vector
v0.reserve(3);
// 2. Create a vector with initial capacity of 3 and default values of 0; linear complexity
vector<int> v1(3);
// 3. Create a vector with initial capacity of 3 and default values of 2; linear complexity
vector<int> v2(3, 2);
// 4. Create a vector with initial capacity of 3 and default values of 1,
// and use v2's allocator; linear complexity
vector<int> v3(3, 1, v2.get_allocator());
// 5. Create a copy vector v4 of v2, with identical elements; linear complexity
vector<int> v4(v2);
// 6. Create a copy vector v5 of v4, containing {v4[1], v4[2]}; linear complexity
vector<int> v5(v4.begin() + 1, v4.begin() + 3);
// 7. Move v2 to newly created vector v6 without copying; constant complexity; requires C++11
vector<int> v6(std::move(v2));  // or v6 = std::move(v2);
```

??? note "Test Code"
    ```cpp
    // Below is test code; interested students can compile and run it themselves.
    cout << "v1 = ";
    copy(v1.begin(), v1.end(), ostream_iterator<int>(cout, " "));
    cout << endl;
    cout << "v2 = ";
    copy(v2.begin(), v2.end(), ostream_iterator<int>(cout, " "));
    cout << endl;
    cout << "v3 = ";
    copy(v3.begin(), v3.end(), ostream_iterator<int>(cout, " "));
    cout << endl;
    cout << "v4 = ";
    copy(v4.begin(), v4.end(), ostream_iterator<int>(cout, " "));
    cout << endl;
    cout << "v5 = ";
    copy(v5.begin(), v5.end(), ostream_iterator<int>(cout, " "));
    cout << endl;
    cout << "v6 = ";
    copy(v6.begin(), v6.end(), ostream_iterator<int>(cout, " "));
    cout << endl;
    ```

You can construct a `vector` using the methods above, which is sufficient for most of our needs.

#### Element Access

`vector` provides the following element access methods:

1.  `at()`

    `v.at(pos)` returns a reference to the element at index `pos` in the container. Throws an exception of type `std::out_of_range` if the index is out of bounds.

2.  `operator[]`

    `v[pos]` returns a reference to the element at index `pos` in the container. Bounds checking is not performed.

3.  `front()`

    `v.front()` returns a reference to the first element.

4.  `back()`

    `v.back()` returns a reference to the last element.

5.  `data()`

    `v.data()` returns a pointer to the first element in the contiguous memory space used by `v` to store data internally.

#### Iterators

Vector provides the following [iterators](./iterator.md):

1.  `begin()/cbegin()`

    Returns an iterator pointing to the first element, where `*begin = front`.

2.  `end()/cend()`

    Returns an iterator pointing to the placeholder at the end of the container. Note that this position contains no element.

3.  `rbegin()/crbegin()`

    Returns a reverse iterator pointing to the first element of the reversed array, which can be thought of as the last element of the forward container.

4.  `rend()/crend()`

    Returns a reverse iterator pointing to the position preceding the first element of the reversed array, corresponding to the position before the container's first element, containing no element.

Among the iterators listed above, those containing the character `c` are read-only iterators; you cannot modify the element values in the `vector` through them. If a `vector` itself is read-only, its regular iterators and read-only iterators are completely equivalent. Read-only iterators have been supported since C++11.

#### Length and Capacity

`vector` has several functions related to container length and capacity. Note that the length (`size`) of a `vector` refers to the number of valid elements, while capacity refers to the length of the memory actually allocated for it. For related details, please refer to the implementation details section below.

**Related to Length**:

-   `empty()` Returns a `bool` value, i.e., `v.begin() == v.end()`. `true` means empty, and `false` means non-empty.

-   `size()` Returns the container length (number of elements), i.e., `std::distance(v.begin(), v.end())`.

-   `resize(n)` Changes the length of the `vector` to `n`. If `n` is greater than the current length, elements are appended (if a default element is provided in the parameters, it is used; otherwise, the default value is used). If `n` is less than the current length, only the first `n` elements are kept, and the subsequent elements are deleted.

-   `max_size()` Returns the maximum possible length of the container.

    **Related to Capacity**:

-   `reserve()` Makes the `vector` pre-allocate a certain amount of memory space to avoid unnecessary memory allocations and copies.

-   `capacity()` Returns the capacity of the container, i.e., how many elements the current `vector` has allocated space for.

-   `shrink_to_fit()` Makes the `vector`'s capacity match its length, removing any unused capacity.

### Element Insertion, Deletion, and Modification

-   `clear()` Clears all elements.
-   `insert()` Supports inserting elements at a certain iterator position, and can insert multiple elements. **The complexity is linear with respect to the distance from `pos` to the end, rather than constant.**
-   `erase()` Deletes elements at a certain iterator or range, and returns an iterator to the last deleted element. The complexity is the same as `insert`.
-   `push_back()` Inserts an element at the end. The amortized complexity is **constant**, and the worst-case complexity is linear.
-   `pop_back()` Deletes the last element with constant complexity.
-   `swap()` Swaps with another container. This operation has **constant complexity** rather than linear.

### Implementation Details of `vector`

Underneath, `vector` is still a fixed-length array. The reason it can achieve dynamic expansion is due to added logic to prevent overflow. First, note that the number of elements (length) $n$ in a `vector` is inconsistent with the maximum number of elements (capacity) $N$ that its allocated memory can hold; `vector` stores these two quantities separately. When adding elements to a `vector`, if it is found that $n > N$, the container allocates an array of size $2N$, copies the old data from their original locations to the new array, and then frees the original memory. Although the asymptotic complexity of this operation is $O(n)$, it can be proven that its amortized complexity is $O(1)$. Deleting elements from the end and accessing elements both remain $O(1)$ overhead.
Therefore, as long as you estimate the size of the `vector` properly and make good use of `resize()` and `reserve()`, you can make the efficiency of `vector` comparable to that of a fixed-length array.

### `vector<bool>`

The standard library provides a special template specialization for `bool` vectors, where each " `bool` " occupies only 1 bit and supports dynamic growth. However, the return type of its `operator[]` is not `bool&`, but `vector<bool>::reference`. Therefore, caution must be exercised when using `vector<bool>`, and you may consider using `deque<bool>` or `vector<char>` as substitutes. If you need to save space, please use [`bitset`](./bitset.md) directly.

## `array` (C++11)

`std::array` is a **contiguous-memory**, **fixed-length** array data structure provided by the STL. Its essence is a direct wrapper around native arrays.

### Why Use `array`

`array` is effectively the STL's wrapper around arrays. Compared to `vector`, it sacrifices the feature of dynamic expansion in exchange for performance almost identical to native arrays (provided optimizations are fully enabled). Therefore, if C++11 features can be used, fixed-length native arrays can almost always be directly replaced by `array`, while dynamically allocated arrays can be replaced by `vector`.

### Member Functions

#### Implicitly Defined Member Functions

| Function    | Purpose                                                           |
| ----------- | ----------------------------------------------------------------- |
| `operator=` | Replaces every element in the `array` with the corresponding one from another `array` |

#### Element Access

| Function     | Purpose                                       |
| ------------ | --------------------------------------------- |
| `at`         | Accesses the specified element with bounds checking |
| `operator[]` | Accesses the specified element **without** bounds checking |
| `front`      | Accesses the first element                    |
| `back`       | Accesses the last element                     |
| `data`       | Returns a pointer to the first element of the array in memory |

`at` will throw `std::out_of_range` if `pos >= size()`.

#### Capacity

| Function   | Purpose                                      |
| ---------- | -------------------------------------------- |
| `empty`    | Checks whether the container is empty        |
| `size`     | Returns the number of elements held          |
| `max_size` | Returns the maximum possible number of elements |

Since every `array` is a fixed-size container, the value returned by `size()` equals the value returned by `max_size()`.

### Operations

| Function | Purpose                       |
| -------- | ----------------------------- |
| `fill`   | Fills the container with a specified value |
| `swap`   | Swaps contents                |

**Note that swapping two `array`s is $\Theta(\text{size})$, unlike regular STL containers which are $O(1)$.**

### Non-member Functions

| Function        | Purpose                                            |
| --------------- | -------------------------------------------------- |
| `operator==`, etc. | Compares values in `array` lexicographically       |
| `std::get`      | Accesses an element of an `array`                  |
| `std::swap`     | Specialized `std::swap` algorithm                  |

Below is an example of using `array`:

```cpp
// 1. Create empty array of size 3; constant complexity
std::array<int, 3> v0;
// 2. Create array with specified constants; constant complexity
std::array<int, 3> v1{1, 2, 3};

v0.fill(1);  // Fill array

// Access array
for (int i = 0; i != v0.size(); ++i) cout << v0[i] << " ";
```

## `deque`

`std::deque` is the [double-ended queue](../../ds/queue.md#double-ended-queue-deque) data structure provided by the STL. It offers linear-time insertion and deletion, and constant-time random access.

### How to Use `deque`

Common usage is introduced below. For details, [please refer to the C++ documentation](https://en.cppreference.com/w/cpp/container/deque). The iterator functions of `deque` are identical to those of `vector`, so they will not be detailed here.

#### Constructors

See the following code (assuming you have imported `std` namespace types via `using`):

```cpp
// 1. Define an empty int deque v0
deque<int> v0;
// 2. Define an int deque v1 with an initial size of 10; linear complexity
deque<int> v1(10);
// 3. Define an int deque v2 initialized with ten 1s; linear complexity
deque<int> v2(10, 1);
// 4. Copy existing deque v1; linear complexity
deque<int> v3(v1);
// 5. Create a copy deque v4 of v2, containing v4[0] to v4[2]; linear complexity
deque<int> v4(v2.begin(), v2.begin() + 3);
// 6. Move v2 to newly created deque v5 without copying; constant complexity; requires C++11
deque<int> v5(std::move(v2));
```

#### Element Access

Consistent with `vector`, but underlying memory cannot be accessed directly. Its efficient element access speed can be understood via the implementation details section.

-   `at()` Returns a reference to the element at the specified position in the container, performs bounds checking, with **constant complexity**.
-   `operator[]` Returns a reference to the element at the specified position in the container, does not perform bounds checking, with **constant complexity**.
-   `front()` Returns a reference to the first element.
-   `back()` Returns a reference to the last element.

#### Iterators

Consistent with `vector`.

#### Length

Consistent with `vector`, but lacks `reserve()` and `capacity()` functions. (The `shrink_to_fit()` function is still present.)

#### Element Insertion, Deletion, and Modification

Consistent with `vector`, with additional functions for adding elements to the front of the queue.

-   `clear()` Clears all elements.
-   `insert()` Supports inserting elements at a certain iterator position, and can insert multiple elements. **The complexity is linear with respect to the smaller of the distances from `pos` to either end**.
-   `erase()` Deletes elements at a certain iterator or range, and returns an iterator to the last deleted element. The complexity is the same as `insert`.
-   `push_front()` Inserts an element at the front with **constant complexity**.
-   `pop_front()` Deletes the front element with **constant complexity**.
-   `push_back()` Inserts an element at the end with **constant complexity**.
-   `pop_back()` Deletes the last element with **constant complexity**.
-   `swap()` Swaps with another container. This operation has **constant complexity** rather than linear.

### Implementation Details of `deque`

The typical underlying implementation of `deque` consists of multiple discontinuous buffers, while the memory within each buffer is contiguous. Each buffer also records front and back pointers to mark the range of valid data. When a buffer is filled, a new buffer is allocated either before or after it to store more data. For a more detailed explanation, you can refer to [Analysis of STL Source Code - deque Implementation Principle](https://www.cnblogs.com/q1076452761/p/16903229.html).

## `list`

`std::list` is the [doubly linked list](../../ds/linked-list.md) data structure provided by the STL. It offers linear-time random access, and constant-time insertion and deletion.

### How to Use `list`

The usage of `list` is basically the same as `deque`, but the complexity of insertion/deletion and access differs. For details, [please refer to the C++ documentation](https://en.cppreference.com/w/cpp/container/list). Functions related to iterators, length, element insertion, deletion, and modification in `list` are the same as in `deque`, so they will not be described in detail.

#### Element Access

Since `list` is implemented as a linked list, it does not provide random access interfaces. To access elements in the middle, iterators must be used.

-   `front()` Returns a reference to the first element.
-   `back()` Returns a reference to the last element.

#### Operations

The `list` type also provides some STL algorithm functions tailored to its characteristics. Because these algorithms require [random-access iterators](./iterator.md), `list` provides special implementations for easy use. These algorithms include `splice()`, `remove()`, `sort()`, `unique()`, `merge()`, etc.

## `forward_list` (C++11)

`std::forward_list` is the [singly linked list](../../ds/linked-list.md) data structure provided by the STL, which reduces space overhead compared to `std::list`.

### How to Use `forward_list`

The usage of `forward_list` is almost identical to `list`, except that its iterators are unidirectional, so its specific usage will not be detailed. For details, [please refer to the C++ documentation](https://en.cppreference.com/w/cpp/container/forward_list).
