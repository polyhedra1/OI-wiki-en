## Persistent Treap (Non-Rotating)

### Prerequisites

**Persistent Balanced Trees** commonly used in OI are generally **Persistent Non-Rotating Treaps**. Therefore, it is recommended to first learn [**Non-Rotating Treap**](./treap.md).

### Concept/Approach

For a non-rotating Treap, persistence can be achieved by copying the nodes along the path during the **Merge** and **Split** operations (typically copied during the **Split** operation to ensure that previous versions remain unaffected).

For a rotating Treap, in addition to copying nodes along the path, one must also copy nodes affected by rotations (if a node has already been copied during the current operation, it does not need to be copied again). Since a single rotation typically affects only two nodes, this does not increase the time complexity.

The method described above is generally called path copying.

"All supported operations can be completed via **Merge**, **Split**, **Newnode**, and **Build**." The **Build** operation is only used for construction and can be ignored, while **Newnode** (creating a new node) is the tool used for persistence.

Let's observe **Merge** and **Split**; we will find that they are both top-down operations!

Therefore, we can completely **refer to the persistent operations of a Segment Tree** to make it persistent.

### Persistent Operations

**Persistence** is an operation on a **data structure** that preserves historical information, allowing one to access previous versions later.

For a **Persistent Segment Tree**, every time a new historical version is created, the **modification path along the way** is copied.

For a Persistent Treap (the version commonly used in domestic OI):

After copying a new version $X_{a+1}$ of node $X$ (the $a$-th version of node $X$):

-   If a child node $Y$ does not need its information modified, simply point the pointer of $X_{a+1}$ directly to $Y_{a}$ (the $a$-th version of node $Y$).
-   Conversely, if $Y$ needs to be modified, **create** a new node $Y_{a+1}$ (the $a+1$-th version of node $Y$) when **recursing to the lower level** to **store the new information**, and simultaneously point the pointer of $X_{a+1}$ to $Y_{a+1}$ (the $a+1$-th version of node $Y$).

### Persistence

Required components:

-   A `struct` array to store the information of **each node** (usually called the `tree` array); (of course, those who write the **pointer-based** version of a balanced tree can consider not using this array).

-   A **root node array** to store the *tree root* of each version. Every time you query version information, start from the **node stored in the root array**.

-   `split()`: Splits **a tree into two trees**.

-   `merge()`: Merges **two trees according to random priorities**.

-   `newNode()`: Creates a new node.

-   `build()`: Builds the tree.

#### Split

For the **split operation**, every time the split path is traversed, **create a new node** that points to the split path. Use `std::pair` to store the roots of the two newly split trees.

`split(x, k)` returns a `std::pair`.

It represents putting the first $k$ elements of the tree rooted at $x$ into **one tree**, and the remaining nodes forming another tree, returning the roots of these two trees (first is the root of the first tree, second is the root of the second).

-   If the $key$ of the **left subtree** of $x$ is $\geq k$, then **recursively enter the left subtree**, and merge the second tree split from the left subtree with the current **right subtree** of $x$.
-   Otherwise, recurse into the **right subtree**.

```cpp
static std::pair<int, int> _split(int _x, int k) {
  if (_x == 0)
    return std::make_pair(0, 0);
  else {
    int _vs = ++_cnt;  // Create new node (essence of persistence)
    _trp[_vs] = _trp[_x];
    std::pair<int, int> _y;
    if (_trp[_vs].key <= k) {
      _y = _split(_trp[_vs].leaf[1], k);
      _trp[_vs].leaf[1] = _y.first;
      _y.first = _vs;
    } else {
      _y = _split(_trp[_vs].leaf[0], k);
      _trp[_vs].leaf[0] = _y.second;
      _y.second = _vs;
    }
    _trp[_vs]._update();
    return _y;
  }
}
```

#### Merge

`merge(x, y)` returns the root of the merged tree.

Implemented recursively as well. If the **random priority of x** > **random priority of y**, then `merge(x_{rc}, y)`, otherwise `merge(x, y_{lc})`.

```cpp
static int _merge(int _x, int _y) {
  if (_x == 0 || _y == 0)
    return _x ^ _y;
  else {
    if (_trp[_x].fix < _trp[_y].fix) {
      _trp[_x].leaf[1] = _merge(_trp[_x].leaf[1], _y);
      _trp[_x]._update();
      return _x;
    } else {
      _trp[_y].leaf[0] = _merge(_x, _trp[_y].leaf[0]);
      _trp[_y]._update();
      return _y;
    }
  }
}
```

## Persistent WBLT

### Prerequisites

Persistent WBLT is modified from WBLT, so first learn [WBLT](./wblt.md).

### Concept/Approach

Using the **path copying** method, copy the nodes that were **modified** during an operation so that previous nodes are not affected.

### Handling Lazy Tags

When handling lazy tags, note that in a persistent WBLT, a node may have multiple parents, but the number of children can only be $0$ or $2$. The pushdown operation for lazy tags only affects its children. Performing a pushdown on a node itself has no effect; however, since children may have other parents, pushing the current node's tag down to a child might result in an extra lazy tag appearing in other versions of the parent, which is incorrect—unless the child has only this node as its parent. Therefore, when performing a pushdown, you should copy the child and apply the lazy tag to the new child.

### Implementing Path Copying

When performing path copying, you can define a `refresh` function that accepts a reference to node $p$, copies node $p$, and reassigns the new node to $p$. The principle of using the `refresh` function is: if you are about to modify it, or if its children are about to change (rather than just modifying the information of its children), then `refresh` it; otherwise, it is not needed.

For static queries, no `refresh` is needed except for `pushdown`. If you ensure that path copying is performed for every operation, the order of `pushdown` and `refresh` does not matter.

### Small Optimization for Persistent WBLT

Here is an optimization. Note that `pushdown` requires copying two nodes; you could write permanent lazy tags, but as mentioned, if a child has only one parent, copying is unnecessary. Using this property can reduce redundant node copying.

Consider recording how many parents each node has (assume each version's root has one parent), denoted as $use$. Every time `refresh` is called, if $use \leq 1$, there is no need to re-copy the node; otherwise, create a new node and decrement $use$ by $1$, indicating that the parent has "taken" this child, so the parent can modify the new node at will without affecting other versions. Additionally, every time a node is copied, if the node has children, the $use$ of both children increments by $1$; when merging two subtrees, the returned node also has a parent $use$ for both children; when deleting a node, both children lose one parent: this can optimize time and space.

### Implementation

??? note "Full Code (Persistent Treap for Sequence Operations)"
    ```cpp
    #include <cstring>
    #include <iostream>
    #include <utility>
    using namespace std;
    using LL = long long;

    template <int N>
    struct WBLT {
      static constexpr double alpha = 0.292;
      int ch[N << 1][2], siz[N << 1], tot, root, tsh[N << 1], tct;
      int val[N << 1];
      LL sum[N << 1];
      bool rev[N << 1];
      int use[N << 1];

      WBLT() { root = newnode(-(int)((1u << 31) - 1)); }

      bool isleaf(int p) { return !ch[p][0]; }

      void destroy(int p) { tsh[++tct] = p; }

      void clone(int p, int q) {
        memcpy(ch[p], ch[q], sizeof ch[0]);
        val[p] = val[q];
        siz[p] = siz[q];
        sum[p] = sum[q];
        rev[p] = rev[q];
        if (!isleaf(p)) {
          use[ch[p][0]] += 1;
          use[ch[p][1]] += 1;
        }
      }

      int newnode(LL v) {
        int p = tct ? tsh[tct--] : ++tot;
        memset(ch[p], 0, sizeof ch[p]);
        val[p] = v;
        siz[p] = 1;
        sum[p] = v;
        rev[p] = false;
        use[p] = 1;
        return p;
      }

      void refresh(int &p) {
        if (use[p] <= 1) return;
        use[p] -= 1;
        int q = exchange(p, newnode(0));
        clone(p, q);
      }

      void maintain(int p) {  // also known as: pushup
        if (isleaf(p)) return;
        val[p] = val[ch[p][1]];
        sum[p] = sum[ch[p][0]] + sum[ch[p][1]];
        siz[p] = siz[ch[p][0]] + siz[ch[p][1]];
      }

      void spread(int &p) {
        if (isleaf(p)) return;
        refresh(p);
        rev[p] ^= 1;
      }

      void pushdown(int p) {
        if (!rev[p] || isleaf(p)) return;
        spread(ch[p][0]), spread(ch[p][1]);
        swap(ch[p][0], ch[p][1]);
        rev[p] = false;
      }

      void rotate(int p, int r) {
        if (isleaf(p) || isleaf(ch[p][r])) return;
        refresh(ch[p][r]);
        pushdown(ch[p][r]);
        int q = ch[p][r];
        swap(ch[p][0], ch[p][1]);
        swap(ch[p][r], ch[q][r]);
        swap(ch[q][0], ch[q][1]);
        maintain(q);
        maintain(p);
      }

      void update(int p) {  // also known as: maintain
        if (isleaf(p)) return;
        int r = siz[ch[p][0]] < siz[ch[p][1]];
        if (siz[ch[p][!r]] >= siz[p] * alpha) return;
        refresh(ch[p][r]);
        pushdown(ch[p][r]);
        if (siz[ch[ch[p][r]][!r]] >= siz[ch[p][r]] * (1 - alpha * 2) / (1 - alpha))
          rotate(ch[p][r], !r);
        rotate(p, r);
      }

      void insert(int &p, int v, int k) {
        refresh(p);
        pushdown(p);
        int r = siz[ch[p][0]] < k;
        if (isleaf(p)) {
          ch[p][0] = newnode(val[p]);
          ch[p][1] = newnode(v);
        } else {
          if (r) k -= siz[ch[p][0]];
          insert(ch[p][r], v, k);
        }
        maintain(p);
        update(p);
      }

      void erase(int &p, int k) {
        refresh(p);
        pushdown(p);
        int r = siz[ch[p][0]] < k;
        if (isleaf(ch[p][r])) {
          use[ch[p][0]] -= 1;
          use[ch[p][1]] -= 1;
          clone(p, ch[p][!r]);
        } else {
          if (r) k -= siz[ch[p][0]];
          erase(ch[p][r], k);
        }
        maintain(p);
        update(p);
      }

      int merge(int p, int q) {
        if (!p || !q) return p + q;
        if (min(siz[p], siz[q]) >= alpha * (siz[p] + siz[q])) {
          int t = newnode(0);
          ch[t][0] = p, use[p] += 1;
          ch[t][1] = q, use[q] += 1;
          maintain(t);
          return t;
        }
        if (siz[p] >= siz[q]) {
          pushdown(p);
          if (siz[ch[p][0]] >= alpha * (siz[p] + siz[q])) {
            return merge(ch[p][0], merge(ch[p][1], q));
          } else {
            pushdown(ch[p][1]);
            return merge(merge(ch[p][0], ch[ch[p][1]][0]),
                         merge(ch[ch[p][1]][1], q));
          }
        } else {
          pushdown(q);
          if (siz[ch[q][1]] >= alpha * (siz[p] + siz[q])) {
            return merge(merge(p, ch[q][0]), ch[q][1]);
          } else {
            pushdown(ch[q][0]);
            return merge(merge(p, ch[ch[q][0]][0]),
                         merge(ch[ch[q][0]][1], ch[q][1]));
          }
        }
      }

      void split(int p, int k, int &x, int &y) {
        if (!k) return x = 0, y = p, void();
        if (isleaf(p)) return x = p, y = 0, void();
        pushdown(p);
        if (k <= siz[ch[p][0]]) {
          split(ch[p][0], k, x, y);
          y = merge(y, ch[p][1]);
        } else {
          split(ch[p][1], k - siz[ch[p][0]], x, y);
          x = merge(ch[p][0], x);
        }
      }

      LL getsum(int L, int R, int &p, int l, int r) {
        if (L <= l && r <= R) return sum[p];
        pushdown(p);
        int mid = l + siz[ch[p][0]] - 1;
        LL ret = 0;
        if (L <= mid) ret += getsum(L, R, ch[p][0], l, mid);
        if (mid < R) ret += getsum(L, R, ch[p][1], mid + 1, r);
        return ret;
      }

      LL getsum(int &p, int L, int R) { return getsum(L + 1, R + 1, p, 1, siz[p]); }
    };

    WBLT<6400010> t;
    int m;
    int root[500010];

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> m;
      root[0] = t.root;
      LL lastans = 0;
      for (int i = 1; i <= m; i++) {
        LL op, l, r;
        int v;
        cin >> v >> op >> l;
        t.use[root[i] = root[v]] += 1;
        if (op != 2) cin >> r;
        l ^= lastans, r ^= lastans;
        int x, y, z;
        switch (op) {
          case 1:
            t.insert(root[i], r, l + 1);
            break;
          case 2:
            t.erase(root[i], l + 1);
            break;
          case 3:
            t.split(root[i], l, x, y);
            t.split(y, r - l + 1, y, z);
            t.spread(y);
            root[i] = t.merge(x, t.merge(y, z));
            break;
          case 4:
            cout << (lastans = t.getsum(root[i], l, r)) << endl;
            break;
        }
      }
      return 0;
    }
    ```

## Example Problem

???+ note "[Luogu P3835 Template: Persistent Balanced Tree](https://www.luogu.com.cn/problem/P3835)"
    You need to implement a data structure that supports the following operations (initially, the data structure is empty):
    
    1.  Insert number $x$;
    2.  Delete number $x$ (if there are multiple identical numbers, delete only one; if none exist, ignore the operation);
    3.  Query the rank of number $x$ (rank is defined as the number of elements smaller than the current number + 1);
    4.  Query the number at rank $x$;
    5.  Find the predecessor of $x$ (predecessor is defined as the largest number smaller than $x$; if it does not exist, output $-2\,147\,483\,647$);
    6.  Find the successor of $x$ (successor is defined as the smallest number larger than $x$; if it does not exist, output $2\,147\,483\,647$).
    
    All operations are based on a specific historical version and generate a new version (operations 3, 4, 5, and 6 keep the original version unchanged). The version number corresponds to the operation index. Specifically, the initial version is 0.

This is simply the persistent version of the "Ordinary Balanced Tree" problem, and the operations are similar.

It just uses persistent `merge` and `split` operations.

## Recommended Practice Problems

1.  [「Luogu P3919」Persistent Array (Template Problem)](https://www.luogu.com.cn/problem/P3919)

2.  [「Codeforces 702F」T-shirt](http://codeforces.com/problemset/problem/702/F)

3.  [「Luogu P5055」Persistent Treap for Sequence Operations](https://www.luogu.com/problem/P5055)

4.  [「Luogu P5350」Sequence](https://www.luogu.com.cn/problem/P5350)
