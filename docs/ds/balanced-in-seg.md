author: Dev-jqe, HeRaNO, huaruoji

## Common Applications

In competitive programming, maintaining multi-dimensional information often requires Nested Trees. If you need to maintain predecessors, successors, the $k$-th largest element, the rank of a certain number, or support insertions and deletions, a balanced binary search tree is usually required, specifically a Segment Tree of Balanced Trees.

## Algorithm

Below, we take **Balanced Tree Deluxe (Two-Dimensional Balanced Tree)** as an example to explain the implementation principles.

During construction, the outer Segment Tree is built normally, and then a balanced tree is constructed for each node, containing the sequence elements covered by that node. You can insert the sequence elements one by one; whenever an element passes through a Segment Tree node, it is added to that node's balanced tree.

Operation 1: Query the rank of a value within a range. The outer Segment Tree queries normally, and the balanced trees of the nodes within the range return the number of elements strictly smaller than the value. Sum these up when merging intervals. Finally, add $1$ to the result to get the rank of the value within the range.

Operation 2: Query the value with rank $k$ within a range. A binary search strategy can be adopted. The same value may appear multiple times, corresponding to a range of ranks, and some values may not exist in the original sequence. Therefore, similar to Operation 1, we use the number of elements smaller than the value as a reference for binary search to find the solution.

Operation 3: Replace a number with another number. We simply delete the old number from all balanced trees that contain it, and then insert the new number. The outer Segment Tree operates normally.

Operation 4: Query the predecessor of a value within a range. The outer Segment Tree queries normally, the balanced trees of the nodes within the range return the predecessor of the value, and we take the maximum value when merging interval results.

## Properties

### Space Complexity

Since each element is added to $O(\log n)$ balanced trees, the space complexity is $O((n + q)\log{n})$.

### Time Complexity

-   Operations 1, 3, and 4 perform $O(\log{n})$ operations on the outer Segment Tree, each of which performs $O(\log{n})$ operations on an inner balanced tree, resulting in a time complexity of $O(\log^2{n})$.
-   For Operation 2, there is an additional binary search process, making the time complexity $O(\log^3{n})$.

## Classic Example Problems

[LOJ 106 Balanced Tree Deluxe](https://loj.ac/problem/106): Outer Segment Tree, inner balanced tree.

## Implementation

For the balanced tree implementation code, please refer to [Splay](./splay.md) and other related articles.

Operation 1:

```cpp
int vec_rank(int k, int l, int r, int x, int y, int t) {
  if (x <= l && r <= y) {
    return spy[k].chk_rank(t);
  }
  int mid = l + r >> 1;
  int res = 0;
  if (x <= mid) res += vec_rank(k << 1, l, mid, x, y, t);
  if (y > mid) res += vec_rank(k << 1 | 1, mid + 1, r, x, y, t);
  if (x <= mid && y > mid) res--;
  return res;
}
```

Operation 2:

```cpp
int el = 0, er = 100000001, emid;
while (el != er) {
  emid = el + er >> 1;
  if (vec_rank(1, 1, n, tl, tr, emid) - 1 < tk)
    el = emid + 1;
  else
    er = emid;
}
printf("%d\n", el - 1);
```

Operation 3:

```cpp
void vec_chg(int k, int l, int r, int loc, int x) {
  int t = spy[k].find(dat[loc]);
  spy[k].dele(t);
  spy[k].insert(x);
  if (l == r) return;
  int mid = l + r >> 1;
  if (loc <= mid) vec_chg(k << 1, l, mid, loc, x);
  if (loc > mid) vec_chg(k << 1 | 1, mid + 1, r, loc, x);
}
```

Operation 4:

```cpp
int vec_front(int k, int l, int r, int x, int y, int t) {
  if (x <= l && r <= y) return spy[k].chk_front(t);
  int mid = l + r >> 1;
  int res = 0;
  if (x <= mid) res = max(res, vec_front(k << 1, l, mid, x, y, t));
  if (y > mid) res = max(res, vec_front(k << 1 | 1, mid + 1, r, x, y, t));
  return res;
}
```

## Related Algorithms

When facing problems with multi-dimensional information, if the problem does not require online queries, you can also consider [CDQ Divide and Conquer](../misc/cdq-divide.md) or [Parallel Binary Search](../misc/parallel-binsearch.md) and other divide-and-conquer algorithms to avoid using advanced data structures and reduce implementation complexity.
