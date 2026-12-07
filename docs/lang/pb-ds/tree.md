## `__gnu_pbds::tree`

Appendix: [Official Documentation](https://gcc.gnu.org/onlinedocs/libstdc++/ext/pb_ds/tree_based_containers.html)

```cpp
#include <ext/pb_ds/assoc_container.hpp>  // Include this header because tree is defined here
#include <ext/pb_ds/tree_policy.hpp>
using namespace __gnu_pbds;
__gnu_pbds::tree<Key, Mapped, Cmp_Fn = std::less<Key>, Tag = rb_tree_tag,
                 Node_Update = null_tree_node_update,
                 Allocator = std::allocator<char>>
```

## Template Parameters

-   `Key`: The type of elements to store. If you want to store multiple identical `Key` elements, you need to use methods similar to `std::pair` or `struct`, and use the `lower_bound` and `upper_bound` member functions for searching.
-   `Mapped`: The Mapped-Policy type. If you want to indicate that the associative container is a **set** (similar to storing elements in `std::set`), fill in `null_type` here (in older versions of `g++`, this was `null_mapped_type`). If you want to indicate that the associative container is a **map** (similar to storing elements in `std::map`), fill in the `Value` type, similar to `std::map<Key, Value>`.
-   `Cmp_Fn`: The key comparison functor, e.g., `std::less<Key>`.
-   `Tag`: Selects the underlying data structure type; the default is `rb_tree_tag`. `__gnu_pbds` provides three different balanced trees:
    -   `rb_tree_tag`: Red-Black Tree. This is generally used, as the performance of the other two is usually inferior to the Red-Black Tree.
    -   `splay_tree_tag`: Splay Tree.
    -   `ov_tree_tag`: Order-Statistic Tree (Ordered Vector Tree). This is an ordered structure implemented by `vector`, similar to a sorted `vector` acting as a balanced tree. Its performance depends on whether the test data is designed to target it.
-   `Node_Update`: The policy used to update nodes. The default is `null_node_update`. To use the `order_of_key` and `find_by_order` methods, you must use `tree_order_statistics_node_update`.
-   `Allocator`: The allocator type.

## Construction

```cpp
__gnu_pbds::tree<std::pair<int, int>, __gnu_pbds::null_type,
                 std::less<std::pair<int, int>>, __gnu_pbds::rb_tree_tag,
                 __gnu_pbds::tree_order_statistics_node_update>
    trr;
```

## Member Functions

-   `insert(x)`: Inserts an element `x` into the tree. Returns `std::pair<point_iterator, bool>`, where the first element is an iterator to the insertion position, and the second element indicates whether the insertion was successful.
-   `erase(x)`: Removes an element or iterator `x` from the tree. If `x` is an iterator, it returns an iterator to the element following `x` (if `x` is `end()`, it returns `end()`). If `x` is a `Key`, it returns whether the deletion was successful (returns false if the element does not exist).
-   `order_of_key(x)`: Returns the number of elements strictly less than `x` (using `Cmp_Fn` as the comparison logic), i.e., the 0-indexed rank.
-   `find_by_order(x)`: Returns an iterator to the element at the rank specified by `Cmp_Fn`.
-   `lower_bound(x)`: Returns an iterator to the first element not less than `x` (using `Cmp_Fn` as the comparison logic).
-   `upper_bound(x)`: Returns an iterator to the first element strictly greater than `x` (using `Cmp_Fn` as the comparison logic).
-   `join(x)`: Merges tree `x` into the current tree; tree `x` is cleared (you must ensure that both trees have the same **comparison function** and **element type**).
-   `split(x, b)`: Based on `Cmp_Fn`, elements less than or equal to `x` remain in the current tree, while the rest are moved to tree `b`.
-   `empty()`: Returns whether the tree is empty.
-   `size()`: Returns the number of elements.

???+ warning "Note"
    The `join(x)` function requires that the range of keys in the tree being merged must be **disjoint** from the range of keys in the current tree (i.e., all values in the tree being merged must be entirely greater than or less than all values in the current tree); otherwise, a `join_error` exception will be thrown.
    
    If you need to merge two trees whose key ranges overlap, you must insert the elements of one tree into the other one by one.

## Example

```cpp
// Common Header Simple over C++11
#include <iostream>
using namespace std;
using ll = long long;
using ull = unsigned long long;
using ld = long double;
using pii = pair<int, int>;
#include <ext/pb_ds/assoc_container.hpp>
#include <ext/pb_ds/tree_policy.hpp>
__gnu_pbds::tree<pair<int, int>, __gnu_pbds::null_type, less<pair<int, int>>,
                 __gnu_pbds::rb_tree_tag,
                 __gnu_pbds::tree_order_statistics_node_update>
    trr;

int main() {
  int cnt = 0;
  trr.insert(make_pair(1, cnt++));
  trr.insert(make_pair(5, cnt++));
  trr.insert(make_pair(4, cnt++));
  trr.insert(make_pair(3, cnt++));
  trr.insert(make_pair(2, cnt++));
  // Tree elements {(1,0), (2,4), (3,3), (4,2), (5,1)}

  auto it = trr.lower_bound(make_pair(2, 0));
  trr.erase(it);
  // Tree elements {(1,0), (3,3), (4,2), (5,1)}

  // Output the first element of rank 1 among ranks 0, 1, 2, 3
  auto it2 = trr.find_by_order(1);
  cout << (*it2).first << endl;  // Output: 3

  // Output its rank
  int pos = trr.order_of_key(*it2);
  cout << pos << endl;  // Output: 1

  // Split trr according to it2
  decltype(trr) newtr;
  trr.split(*it2, newtr);
  for (auto i = newtr.begin(); i != newtr.end(); ++i) {
    cout << (*i).first << ' ';  // Output: 4 5
  }
  cout << endl;

  // Merge newtr into trr, clearing newtr
  trr.join(newtr);
  for (auto i = trr.begin(); i != trr.end(); ++i) {
    cout << (*i).first << ' ';  // Output: 1 3 4 5
  }
  cout << endl;
  cout << newtr.size() << endl;  // Output: 0

  return 0;
}
```

## References

-   [Tree-Based Containers](https://gcc.gnu.org/onlinedocs/libstdc++/ext/pb_ds/tree_based_containers.html)
-   [Implementation of `join` function in GCC 14.1.0](https://gcc.gnu.org/onlinedocs/gcc-14.1.0/libstdc++/api/a18391_source.html#l00043)
-   [Implementation of `erase` function in GCC 14.1.0](https://gcc.gnu.org/onlinedocs/gcc-14.1.0/libstdc++/api/a18211_source.html#l00043)
