## Overview

The Chtholly Tree, also known as the Old Driver Tree (ODT), originated from [Codeforces 896C](https://codeforces.com/problemset/problem/896/C).

This name refers to a technique that "maintains amortized color segments using a balanced binary search tree (`std::set`, `std::map`, etc.) or a linked list (`std::list`, handwritten linked list, etc.)" rather than a specific data structure. Its core idea is to merge contiguous ranges of identical values into a single node for processing. Compared to traditional data structures like segment trees, the Chtholly Tree can more conveniently maintain the values of each covered range in problems involving range assignment operations.

## Implementation (`std::set`)

### Node Type

```cpp
struct Node_t {
  int l, r;
  mutable int v;

  Node_t(const int &il, const int &ir, const int &iv) : l(il), r(ir), v(iv) {}

  bool operator<(const Node_t &o) const { return l < o.l; }
};
```

Here, `int v` is an additional piece of data specified by yourself.

???+ note "What is the meaning of the `mutable` keyword?"
    `mutable` means "changeable," allowing subsequent operations to modify the value of `v`. The `mutable` specifier in C++ is used to break through `const` restrictions. Variables modified by `mutable` (which can only be applied to non-static data members of a class) will always remain in a mutable state, even inside a `const` member function.
    
    This means we can directly modify the `v` value of an element already inserted into the `set` without having to remove the element and re-insert it.

### Node Storage

We wish to maintain all nodes such that the left endpoints of the intervals represented by these nodes are monotonically increasing and pairwise disjoint. Ideally, the union of all intervals should form a maximal contiguous range. Taking `std::set` as an example, we use a `set<Node_t> odt;` to maintain all nodes.

During initialization, insert a maximally long interval into the Chtholly Tree (for example, if the problem requires maintaining information from positions $1$ to $n$, insert the interval $[1, n+1]$).

### The `split` Operation

The `split` operation is the core of the Chtholly Tree. It accepts a position $x$, splits the original interval containing point $x$ (let it be $[l, r]$) into two intervals $[l, x)$ and $[x, r]$, and returns an iterator pointing to the latter.

The reference code is as follows:

```cpp
auto split(int x) {
  auto it = odt.lower_bound(Node_t(x, 0, 0));
  if (it != odt.end() && it->l == x) return it;
  --it;
  int l = it->l, r = it->r, v = it->v;
  odt.erase(it);
  odt.insert(Node_t(l, x - 1, v));
  return odt.insert(Node_t(x, r, v)).first;
}
```

On compilers that do not support return type deduction using `auto`, the function's return type can be changed to `set<Node_t>::iterator`.

### The `assign` Operation

Another important operation is `assign`, which is used to assign a value to a range. Suppose we want to assign the value $v$ to the range $[l, r]$.

First, extract the range $[l, r]$. Sequentially call `split(r + 1)` and `split(l)`, and denote the iterators returned by these two calls as $itr$ and $itl$ respectively. Then, the iterator range $[itl, itr)$ points to all intervals contained within $[l, r]$ in the Chtholly Tree.

Next, delete the original information. `std::set` has a member method `erase` with the signature `iterator erase( const_iterator first, const_iterator last );`, which can remove elements in the range `[first, last)`. Thus, we call `odt.erase(itl, itr);` to delete the original information.

Finally, insert the new value for the range $[l, r]$. Simply call `odt.insert(Node_t(l, r, v))`.

The reference code is as follows:

```cpp
void assign(int l, int r, int v) {
  auto itr = split(r + 1), itl = split(l);
  odt.erase(itl, itr);
  odt.insert(Node_t(l, r, v));
}
```

???+ note "Why must we call `split(r + 1)` before `split(l)`?"
    1. The `std::set::erase` method invalidates references and iterators pointing to the erased elements, while other references and iterators remain unaffected.
    2. The `std::set::insert` method does not invalidate any iterators or references.
    3. The `split` operation breaks intervals apart. After calling `split(r + 1)`, $r + 1$ becomes the left endpoint of the right-hand interval among the two new intervals. At this point, splitting the left interval will not access the interval whose left endpoint is $r + 1$, meaning it will not be split and deleted, thereby preventing the iterator from becoming invalid. Conversely, calling `split(l)` first and then `split(r + 1)` might delete the interval whose left endpoint is $l$, invalidating the iterator.

### The `perform` Operation

Extract a range from the Chtholly Tree and perform operations on it. This is similar to the `assign` operation, except that instead of deleting intervals, we iterate through them.

The reference code is as follows:

```cpp
void perform(int l, int r) {
  auto itr = split(r + 1), itl = split(l);
  for (; itl != itr; ++itl) {
    // Perform Operations here
  }
}
```

Note that such extraction operations should not be abused, as doing so may lead to an incorrect time complexity. See the "Complexity Analysis" section below.

## Implementation (`std::map`)

Compared to the `std::set` implementation, the `split` operation in the `std::map` implementation has a simpler syntax. Other than that, the remaining operations are identical to those of the `std::set` version.

### Node Storage

Since the intervals stored by the Chtholly Tree are contiguous, we do not strictly need to record the right endpoint. We can use a `map<int, int> mp;` to store all intervals, where the key maintains the left endpoint, and the value maintains the value of the range starting from this left endpoint up to just before the next left endpoint.

During initialization, if the problem requires maintaining information from positions $1$ to $n$, we call `mp[1] = -1, mp[n + 1] = -1`, which sets $[1, n+1)$ (i.e., $[1, n]$) to a special value of $-1$, and treats the range $[n+1, +\infty)$ as a sentinel, which can also be initialized.

### The `split` Operation

Reference code (Version 1):

```cpp
void split(int x) {
  auto it = prev(mp.upper_bound(x));  // Find the interval with a left endpoint less than or equal to x.
  mp[x] = it->second;  // Create a new interval and copy the value stored in the previous interval to this one.
}
```

Reference code (Version 2):

```cpp
auto split(int pos) {
  auto it = prev(mp.upper_bound(pos));  // Find the interval with a left endpoint less than or equal to x.
  return mp.insert(it, make_pair(pos, it->second));
  // Create a new interval and copy the value stored in the previous interval to this one.
}
```

Here, we use the overload of `std::map::insert`: `iterator insert( const_iterator pos, const value_type& value );`, which inserts `value` as close as possible to the position just before `pos`. If the insertion happens precisely right before `pos`, the amortized complexity is $O(1)$; otherwise, the complexity is logarithmic with respect to the container size.

### The `assign` Operation

For the `assign` operation, we need to delete all interval left endpoints within $[l, r-1]$ and then create a new interval.

```cpp
void assign(int l, int r, int v) {  // Note that r here is the right endpoint of the interval + 1
  split(l);
  split(r);
  auto it = mp.find(l);
  while (it->first != r) {
    it = mp.erase(it);
  }
  mp[l] = v;
}
```

### The `perform` Operation

```cpp
void perform(int l, int r) {  // Note that r here is the right endpoint of the interval + 1
  split(l);
  split(r);
  auto it = mp.find(l);
  while (it->first != r) {
    // Perform Operations here
    it = next(it);
  }
}
```

## Implementation (Linked List)

Currently, mainstream implementations are based on `set` to maintain nodes, but because the average number of maintained intervals is very small, the advantage of `set` is not significant. In contrast, a linked list (or array) can maintain split and merge operations more concisely.

### Node Storage

```cpp
using i64 = int64_t;

struct Block {
  Block *next;  // Next node in the linked list
  int l, r;     // Interval range
  i64 val;      // Value on the interval

  Block(Block *next, int l, int r, i64 val)
      : next(next), l(l), r(r), val(val) {}

  bool operator<(const Block &b) const { return val < b.val; }
} *root;
```

### The `split` Operation

```cpp
// Return the interval with left endpoint mid+1
Block *split(int mid) {
  for (Block *b = root; b; b = b->next) {  // Traverse the linked list
    if (b->l == mid + 1) {                 // Left endpoint is mid+1
      return b;
    }
    // Find the interval [l, r] that can contain mid and mid+1, and split it into [l, mid] and [mid+1,
    // r]
    if (b->l <= mid && mid + 1 <= b->r) {
      b->next = new Block(b->next, mid + 1, b->r, b->val);
      b->r = mid;
      return b->next;
    }
  }
  return nullptr;  // Not found, return null
}
```

When operating on ranges, because we cannot maintain only a fraction of an interval, we must split the intervals before every operation below, and then complete the corresponding operations.

```cpp
Block *lb, *rb;

// Pre-split to ensure subsequent operations are within [l, r]
void prepare(int l, int r) {
  lb = split(l - 1);
  rb = split(r);
}
```

### The `assign` Operation

```cpp
void assign(int l, int r, i64 val) {
  prepare(l, r);
  lb->r = r;  // Modify the interval [lb.l, lb.r] to [lb.l, r]
  lb->val = val;
  lb->next = rb;  // Link [lb.l, r] to its right adjacent interval
}

// Note: Memory of deleted nodes is not freed here; add if needed
```

### The `perform` Operation

```cpp
void perform(int l, int r) {
  prepare(l, r);
  for (Block *b = lb; b != rb; b = b->next) {
    // Perform Operations here
  }
}
```

## Complexity Analysis

### Calling `assign` Immediately After `perform` on the Same Range

Observing this process, each pair of `split` operations introduces at most two new intervals; a single `assign` operation deletes all intervals within the range, adds one new interval, and iterates over the deleted intervals. Thus, the number of intervals we iterate over is linear with respect to the number of deleted intervals, and each operation adds only $O(1)$ intervals. Therefore, the number of intervals we operate on is linear with respect to the number of operations (including initialization), yielding an amortized time complexity of $O(m \log n)$, where $m$ is the number of operations and $n$ is the maximum number of intervals in the Chtholly Tree (we can consider $n \leq m$).

### Not Performing `assign` After `perform`

If specially constructed test data is allowed, this can definitely be hacked. By creating enough distinct intervals in the Chtholly Tree and repeatedly traversing them, the time complexity of the Chtholly Tree can be driven up to or even beyond quadratic time.

To guarantee correct complexity, the data must be random. For details, see the [Proof of Complexity for Chtholly Tree on Codeforces](http://codeforces.com/blog/entry/56135?#comment-398940). A more detailed and rigorous proof can be found in [Complexity Analysis of Chtholly Tree](https://zhuanlan.zhihu.com/p/102786071). The proven conclusion is: the complexity of a Chtholly Tree implemented using `std::set` is $O(n \log \log n)$, while the complexity using a linked list is $O(n \log n)$.

## Practice Problems

- [Luogu P1840 Color the Axis](https://www.luogu.com.cn/problem/P1840)
- ~~[SCOI2010 Sequence Operations](https://www.luogu.com.cn/problem/P2572)~~ (Hack data has been added for this problem)
- [SHOI2015 Brainstorming Therapy](https://loj.ac/problem/2037)
- [Luogu P4979 Mine Cave Collapse](https://www.luogu.com.cn/problem/P4979)
- [Luogu P8146 risrqnis](https://www.luogu.com.cn/problem/P8146)

## Extended Reading

[Generalization of the Mapping Idea of ODT - Luogu Column (luogu.com.cn)](https://www.luogu.com.cn/article/0mys9qkh)

## References and Notes

- [Problem - 896C - Codeforces](https://codeforces.com/problemset/problem/896/C) (Origin of the Chtholly Tree)
- [CF896C Willem, Chtholly and Seniorious Solution - Luogu Column (luogu.com.cn)](https://www.luogu.com.cn/article/gyxbe23s) (`std::set` implementation reference)
- [Map Implementation of Chtholly Tree - Zhihu (zhihu.com)](https://zhuanlan.zhihu.com/p/469794466) (`std::map` implementation reference)
- [Solution to CF896C [Willem, Chtholly and Seniorious] - Luogu Column (luogu.com.cn)](https://www.luogu.com.cn/article/umiw1fwp) (Linked list implementation reference)
- [Codeforces Round #449 Editorial - Codeforces](https://codeforces.com/blog/entry/56135?#comment-398940) (Proof of complexity for the Chtholly Tree)
- [Complexity Analysis of Chtholly Tree - Zhihu (zhihu.com)](https://zhuanlan.zhihu.com/p/102786071) (Complexity analysis of the Chtholly Tree)
