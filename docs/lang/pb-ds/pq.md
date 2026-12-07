author: Xeonacid, ouuan, Ir1d, WAAutoMaton, Chrogeek, abc1763613206, Planet6174, i-Yirannn, opsiff, GoodCoder666

## `__gnu_pbds::priority_queue`

Appendix: [Official Documentation - Complexity and Constant Factor Tests](https://gcc.gnu.org/onlinedocs/libstdc++/ext/pb_ds/pq_performance_tests.html#std_mod1)

```cpp
#include <ext/pb_ds/priority_queue.hpp>
using namespace __gnu_pbds;
__gnu_pbds::priority_queue<T, Compare, Tag, Allocator>
```

## Template Parameters

-   `T`: The type of elements to store.
-   `Compare`: The type providing a strict weak ordering comparison.
-   `Tag`: One of the five different heaps provided by `__gnu_pbds`. The default `Tag` is `pairing_heap_tag`. The five types are:
    -   `pairing_heap_tag`: Pairing Heap.
        The official documentation suggests that the pairing heap performs best for non-primitive elements (e.g., custom structs, `std::string`, `pair`).
    -   `binary_heap_tag`: Binary Heap.
        The official documentation suggests that the binary heap performs best for primitive elements, though the author's tests did not show such results.
    -   `binomial_heap_tag`: Binomial Heap.
        The binomial heap performs better than the binary heap in merge operations, but its complexity for extracting the top element is higher than that of the binary heap.
    -   `rc_binomial_heap_tag`: Redundant Counter Binomial Heap.
    -   `thin_heap_tag`: A tag where all operations except merge have the same complexity as a Fibonacci heap.
-   `Allocator`: The memory allocator. Since it is rarely used in competitive programming, it will not be discussed here.

Since this article is intended for students in competitive programming, we will only briefly introduce the complexity of the latter four tags, while focusing on the member functions and usage of the first one.

Based on the author's local tests on a Core i5 @ 3.1 GHz (macOS) regarding basic heap operations, combined with GNU's official complexity tests and Dijkstra tests, it is evident that:
For OIers, the other four tags besides the pairing heap are essentially useless—they are either ineffective or have such large constant factors that they are inferior to the `std` library, and they may even cause MLE. Therefore, we only recommend using the default pairing heap. Similarly, the pairing heap is also superior to `make_heap()` from the `algorithm` library.

## Construction

You must specify the namespace because the class name conflicts with the one in `std`.

```cpp
// __gnu_pbds::priority_queue<int>;
// __gnu_pbds::priority_queue<int, greater<int>>;
// __gnu_pbds::priority_queue<int, greater<int>, pairing_heap_tag>;
__gnu_pbds::priority_queue<int>::point_iterator id;  // Point type iterator
// modify and push return a point_iterator; usage explained below
id = q.push(1);
```

## Member Functions

-   `push()`: Pushes an element into the heap and returns an iterator to the element's position.
-   `pop()`: Pops the top element of the heap.
-   `top()`: Returns the top element of the heap.
-   `size()`: Returns the number of elements.
-   `empty()`: Returns whether the heap is empty.
-   `modify(point_iterator, const key)`: Modifies the `key` at the iterator's position to the provided `key` and reorders the underlying storage structure.
-   `erase(point_iterator)`: Erases the key-value at the iterator's position from the heap.
-   `join(__gnu_pbds::priority_queue &other)`: Merges `other` into `*this` and clears `other`.

The `Tag` used determines the time complexity of each operation:

|                        | push                                    | pop                                     | modify                                  | erase                                   | Join              |
| ---------------------- | --------------------------------------- | :-------------------------------------- | --------------------------------------- | --------------------------------------- | ----------------- |
| `pairing_heap_tag`     | $O(1)$                                  | Worst $\Theta(n)$, Amortized $\Theta(\log(n))$ | Worst $\Theta(n)$, Amortized $\Theta(\log(n))$ | Worst $\Theta(n)$, Amortized $\Theta(\log(n))$ | $O(1)$            |
| `binary_heap_tag`      | Worst $\Theta(n)$, Amortized $\Theta(\log(n))$ | Worst $\Theta(n)$, Amortized $\Theta(\log(n))$ | $\Theta(n)$                             | $\Theta(n)$                             | $\Theta(n)$       |
| `binomial_heap_tag`    | Worst $\Theta(\log(n))$, Amortized $O(1)$      | $\Theta(\log(n))$                       | $\Theta(\log(n))$                       | $\Theta(\log(n))$                       | $\Theta(\log(n))$ |
| `rc_binomial_heap_tag` | $O(1)$                                  | $\Theta(\log(n))$                       | $\Theta(\log(n))$                       | $\Theta(\log(n))$                       | $\Theta(\log(n))$ |
| `thin_heap_tag`        | $O(1)$                                  | Worst $\Theta(n)$, Amortized $\Theta(\log(n))$ | Worst $\Theta(\log(n))$, Amortized $O(1)$      | Worst $\Theta(n)$, Amortized $\Theta(\log(n))$ | $\Theta(n)$       |

## Example

```cpp
#include <algorithm>
#include <cstdio>
#include <ext/pb_ds/priority_queue.hpp>
#include <iostream>
using namespace __gnu_pbds;
// Targeting OIers, this uses pairing_heap_tag as the example
// Define macros for better readability:
using pair_heap = __gnu_pbds::priority_queue<int>;
pair_heap q1;  // Max-heap, pairing heap
pair_heap q2;
pair_heap::point_iterator id;  // An iterator

int main() {
  id = q1.push(1);
  // Heap elements: [1];
  for (int i = 2; i <= 5; i++) q1.push(i);
  // Heap elements: [1, 2, 3, 4, 5];
  std::cout << q1.top() << std::endl;
  // Output: 5;
  q1.pop();
  // Heap elements: [1, 2, 3, 4];
  id = q1.push(10);
  // Heap elements: [1, 2, 3, 4, 10];
  q1.modify(id, 1);
  // Heap elements: [1, 1, 2, 3, 4];
  std::cout << q1.top() << std::endl;
  // Output: 4;
  q1.pop();
  // Heap elements: [1, 1, 2, 3];
  id = q1.push(7);
  // Heap elements: [1, 1, 2, 3, 7];
  q1.erase(id);
  // Heap elements: [1, 1, 2, 3];
  q2.push(1), q2.push(3), q2.push(5);
  // q1 elements: [1, 1, 2, 3], q2 elements: [1, 3, 5];
  q2.join(q1);
  // q1 empty, q2 elements: [1, 1, 1, 2, 3, 3, 5];
}
```

## `__gnu_pbds` Iterator Invalidation Guarantee

In the examples above and in practical applications (such as using the `pb-ds` heap in this chapter to implement algorithms like single-source shortest path), it is often necessary to store and use heap iterators (e.g., `__gnu_pbds::priority_queue<int>::point_iterator`).

Different `Tag` parameters for `__gnu_pbds::priority_queue` correspond to different underlying implementations, and thus have different iterator invalidation conditions. According to the design of the `__gnu_pbds` library, there are three levels of guarantees, derived from top to bottom:

1.  `basic_invalidation_guarantee`: Point iterators (`point_iterator`), pointers, and references (key/value) **remain** valid as long as the container is not modified.

2.  `point_invalidation_guarantee`: After **modifying** the container, point iterators (`point_iterator`), pointers, and references (key/value) **remain** valid, provided the corresponding element has not been deleted from the container.

3.  `range_invalidation_guarantee`: After **modifying** the container, in addition to the properties in (2), any range-type iterators (including the return values of `begin()` and `end()`) are correct. Tags with range invalidation guarantees include `rb_tree_tag`, `splay_tree_tag` (applicable to `__gnu_pbds::tree`), and `pat_trie_tag` (applicable to `__gnu_pbds::trie`).

As seen from running the code below, except for `binary_heap_tag`, which has `basic_invalidation_guarantee` (where iterators become invalid after modification), all others have `point_invalidation_guarantee`, which allows for the requirement that point iterators (`point_iterator`) remain valid after modification.

```cpp
#include <iostream>
using namespace std;
#include <ext/pb_ds/assoc_container.hpp>
#include <ext/pb_ds/priority_queue.hpp>
using namespace __gnu_pbds;
#include <cxxabi.h>

template <typename T>
void print_invalidation_guarantee() {
  using gute = typename __gnu_pbds::container_traits<T>::invalidation_guarantee;
  cout << abi::__cxa_demangle(typeid(gute).name(), 0, 0, 0) << endl;
}

int main() {
  using pairing =
      __gnu_pbds::priority_queue<int, greater<int>, pairing_heap_tag>;
  using binary = __gnu_pbds::priority_queue<int, greater<int>, binary_heap_tag>;
  using binomial =
      __gnu_pbds::priority_queue<int, greater<int>, binomial_heap_tag>;
  using rc_binomial =
      __gnu_pbds::priority_queue<int, greater<int>, rc_binomial_heap_tag>;
  using thin = __gnu_pbds::priority_queue<int, greater<int>, thin_heap_tag>;
  print_invalidation_guarantee<pairing>();
  print_invalidation_guarantee<binary>();
  print_invalidation_guarantee<binomial>();
  print_invalidation_guarantee<rc_binomial>();
  print_invalidation_guarantee<thin>();
  return 0;
}
```
