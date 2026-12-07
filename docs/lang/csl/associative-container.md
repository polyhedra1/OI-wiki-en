## `set`

`set` is an associative container that contains a sorted set of objects of key type, with logarithmic complexity for search, removal, and insertion. `set` is typically implemented internally using a [Red-Black Tree](../../ds/rbtree.md). The properties of [Balanced Binary Search Trees](../../ds/bst.md) make `set` extremely well-suited for scenarios that require balancing lookup, insertion, and deletion operations simultaneously.

Similar to mathematical sets, duplicate elements are not allowed in a `set`. If a collection with duplicate elements is needed, use `multiset`. The usage of `multiset` is largely identical to that of `set`.

### Insertion and Deletion Operations

-   `insert(x)` Inserts element `x` into the `set` when no equivalent element exists in the container.
-   `erase(x)` Removes **all** elements with the value `x`, and returns the number of elements removed.
-   `erase(pos)` Removes the element at the iterator `pos`, requiring the iterator to be valid.
-   `erase(first,last)` Removes all elements in the range $[first, last)$ defined by iterators.
-   `clear()` Clears the `set`.

???+ note "Return Value of the `insert` Function"
    The return type of the `insert` function is `pair<iterator, bool>`, where `iterator` points to the inserted element (or to the existing equivalent element if one already exists), and `bool` indicates whether the insertion was successful. Because elements in a `set` are unique, insertion fails and returns `false` if an equivalent element already exists; otherwise, the insertion succeeds and returns `true`. The same applies to `insert` in `map`.

### Iterators

`set` provides the following iterators:

1.  `begin()/cbegin()`   
    Returns an iterator pointing to the first element, where `*begin = front`.
2.  `end()/cend()`   
    Returns an iterator pointing to the placeholder past the end of the array (note that this position holds no element).
3.  `rbegin()/crbegin()`   
    Returns a reverse iterator pointing to the first element of the reversed array, which can be understood as the last element of the forward container.
4.  `rend()/crend()`   
    Returns a reverse iterator pointing to the position one before the first element of the reversed array, corresponding to the position before the beginning of the forward container (holds no element).

Among the iterators listed above, those containing the character `c` are read-only iterators; you cannot modify the values of elements in the `set` through them. If a `set` itself is read-only, its regular iterators and read-only iterators are completely equivalent. Read-only iterators have been supported since C++11.

### Lookup Operations

-   `count(x)` Returns the number of elements with key `x` in the `set`.
-   `find(x)` Returns an iterator to the element with key `x` if it exists in the `set`, otherwise returns `end()`.
-   `lower_bound(x)` Returns an iterator pointing to the first element that is not less than the given key. If no such element exists, returns `end()`.
-   `upper_bound(x)` Returns an iterator pointing to the first element that is greater than the given key. If no such element exists, returns `end()`.
-   `empty()` Returns whether the container is empty.
-   `size()` Returns the number of elements in the container.

???+ warning "Time Complexity of `lower_bound` and `upper_bound`"
    The built-in `lower_bound` and `upper_bound` member functions of `set` have a time complexity of $O(\log n)$.
    
    However, using the `lower_bound` and `upper_bound` functions from the `algorithm` library on `set` elements incurs a time complexity of $O(n)$.

???+ warning "Time Complexity of `nth_element`"
    `set` does not provide a built-in `nth_element` member function. Using the `nth_element` function from the `algorithm` library to find the $k$-th largest element takes $O(n)$ time.
    
    If you need the $O(\log n)$ $k$-th element lookup capability provided by balanced binary search trees, you must implement a balanced binary search tree or value segment tree from scratch, or choose to use the balanced binary search tree from the pb_ds library.

### Example Usage

#### Using `set` in Greedy Algorithms

Greedy algorithms often require **finding and removing the smallest element that is greater than or equal to a certain value**. This operation can be easily accomplished using a `set`.

```cpp
// Currently available elements
set<int> available;
// Value required to be greater than or equal to
int x;

// Find the smallest element greater than or equal to x
set<int>::iterator it = available.lower_bound(x);
if (it == available.end()) {
  // If no such element exists, perform corresponding operation...
} else {
  // If such an element is found, remove it from the currently available elements
  available.erase(it);
  // Perform corresponding operation...
}
```

## `map`

`map` is an ordered key-value pair container where the keys are unique. Search, removal, and insertion operations have logarithmic complexity. `map` is typically implemented as a [Red-Black Tree](../../ds/rbtree.md).

Consider the following scenario: suppose we need to store some key-value pairs, such as storing student names corresponding to their scores: `Tom 0`, `Bob 100`, `Alan 100`. However, array indices can only be non-negative integers, making it impossible to index by name. In this case, the simplest approach is to use the `map` from the STL.

`map` overloads `operator[]`, allowing any type that defines `operator <` to be used as an index (called a `key` in `map`):

```cpp
map<Key, T> yourMap;
```

Here, `Key` is the type of the key, and `T` is the type of the value. Below is an example of using `map`:

```cpp
map<string, int> mp;
```

Duplicate keys are not allowed in a `map`, whereas `multimap` allows multiple elements to share the same key. The usage of `multimap` is largely identical to that of `map`.

??? warning "Warning"
    Precisely because `multimap` allows multiple elements to share the same key, it does not provide a method to access the corresponding value directly via the key.

### Insertion and Deletion Operations

-   You can directly query or insert using array subscripting, e.g., `mp["Alan"] = 100`.
-   Elements can be inserted by passing a value of type `pair<Key, T>` to the insert function, e.g., `mp.insert(pair<string,int>("Alan",100));`.
-   The `erase(key)` function removes **all** elements with the key `key`, returning the number of elements removed.
-   `erase(pos)`: Removes the element at the iterator `pos`, requiring the iterator to be valid.
-   `erase(first,last)`: Removes all elements in the range $[first, last)$ defined by iterators.
-   The `clear()` function clears the entire container.

???+ note "Precautions Regarding Subscript Access"
    When accessing an element in a `map` using subscripting, if an element with the corresponding key does not exist in the `map`, a new element is automatically inserted with its value initialized to the default value (for integers, this is zero; for types with a default constructor, the default constructor is invoked).
    
    If subscript access operations are used too frequently, a large number of meaningless elements will appear in the container, degrading the performance of the `map`. Therefore, it is generally recommended to use the `find()` function to look up elements with a specific key.

### Query Operations

-   `count(x)`: Returns the number of elements with key `x` in the container. The complexity is $O(\log(\text{size}) + \text{ans})$ (logarithmic complexity with respect to container size, plus the number of matching elements).
-   `find(x)`: If an element with key `x` exists in the container, returns an iterator to that element; otherwise, returns `end()`.
-   `lower_bound(x)`: Returns an iterator pointing to the first element that is not less than the given key.
-   `upper_bound(x)`: Returns an iterator pointing to the first element that is greater than the given key. If all elements in the container are less than or equal to the given key, returns `end()`.
-   `empty()`: Returns whether the container is empty.
-   `size()`: Returns the number of elements in the container.

### Example Usage

#### `map` Used to Store Complex States

In search algorithms, we sometimes need to store complex states (such as coordinates, uncompressible numerical values, strings, etc.) along with their associated answers (such as the minimum steps to reach that state). `map` can be used for this purpose, where the key represents the state and the value represents the corresponding answer. The example below demonstrates how to use a `map` to store states represented by `string`.

```cpp
// Store states and corresponding answers
map<string, int> record;

// Newly searched state and corresponding answer
string status;
int ans;
// Check if the corresponding state has appeared before
map<string, int>::iterator it = record.find(status);
if (it == record.end()) {
  // State has not been searched yet, add it to the state records
  record[status] = ans;
  // Perform corresponding operation...
} else {
  // State has already been searched, perform corresponding operation...
}
```

## Traversing Containers

You can traverse all elements of an associative container using iterators.

```cpp
set<int> s;
using si = set<int>::iterator;
for (si it = s.begin(); it != s.end(); it++) cout << *it << endl;
```

Note that dereferencing a `map` iterator yields a key-value pair of type `pair<Key, T>`.

In C++11, using range-based for loops makes the code much more concise:

```cpp
set<int> s;
for (auto x : s) cout << x << endl;
```

For any associative container, the time complexity of traversing the container using iterators is $O(n)$.

## Custom Comparison Methods

By default, `set` uses the `<` operator for comparison (non-built-in types require [overloading the `<` operator](../op-overload.md#comparison-operators)). However, in some special cases, we may want to customize the internal comparison behavior of a `set`.

In such cases, we can pass a custom comparator.

Specifically, we need to define a class and [overload the `()` operator](../op-overload.md#function-call-operator) within that class.

For example, if we want to maintain a `set` storing integers where larger values come first, we can implement it as follows:

```cpp
struct cmp {
  bool operator()(int a, int b) const { return a > b; }
};

set<int, cmp> s;
```

For other associative containers, custom comparisons can be implemented in a similar manner and will not be repeated here.
