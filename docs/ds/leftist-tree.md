author: JiZiQian, llleixx, firefly-zjyjoe

## What is a Leftist Tree?

A **Leftist Tree** (also known as a leftist heap), like a [**Pairing Heap**](./pairing-heap.md), is a **mergeable heap** that maintains heap properties and allows for fast merging operations.

## Definition and Properties of a Leftist Tree

For a binary tree, we define an **external node** as a node with fewer than two children. The $\mathrm{dist}$ of a node is defined as the number of edges on the shortest path from that node to an external node in its subtree, plus one. The $\mathrm{dist}$ of a null node is $0$.

???+ note "Note"
    In some literature, $\mathrm{dist}$ is defined as $1$ less than the definition used in this article. This alternative definition allows some null-checking procedures to be omitted during coding, but requires the $\mathrm{dist}$ of null nodes to be pre-initialized to $-1$. In all code within this article, the definition of $\mathrm{dist}$ **strictly follows the convention where a null node has a $\mathrm{dist}$ of $-1$**. Please be mindful of the difference between this and other definitions of $\mathrm{dist}$ you may encounter in text.

A leftist tree is a binary tree that not only satisfies the heap property but is also "leftist": for every node, the $\mathrm{dist}$ of its left child is greater than or equal to the $\mathrm{dist}$ of its right child.

Consequently, the $\mathrm{dist}$ of any node in a leftist tree is simply equal to the $\mathrm{dist}$ of its right child plus one.

It is important to note that $\mathrm{dist}$ is not the depth; **the depth of a leftist tree is not guaranteed**, as a purely left-leaning chain also satisfies the definition of a leftist tree.

## Core Operation: Merge (`merge`)

When merging two heaps, to preserve the heap property, we first choose the root with the smaller value (for convenience, this article discusses min-heaps) as the root of the merged heap. We then keep the left child of this root as the left child of the merged heap, and recursively merge its right child with the other heap, attaching the result as the right child of the merged heap. To maintain the leftist property, if the $\mathrm{dist}$ of the left child is less than the $\mathrm{dist}$ of the right child after the merge, we swap the two children.

Reference Code:

???+ note "Implementation"
    ```cpp
    int merge(int x, int y) {
      if (!x || !y) return x | y;  // Return the other heap if one is empty
      if (t[x].val > t[y].val) swap(x, y);  // Take the smaller value as the root
      t[x].rs = merge(t[x].rs, y);          // Recursively merge the right child with the other heap
      if (t[t[x].rs].d > t[t[x].ls].d)
        swap(t[x].ls, t[x].rs);   // Swap left and right children if leftist property is violated
      t[x].d = t[t[x].rs].d + 1;  // Update dist
      return x;
    }
    ```

Due to the leftist property, with each recursive level, the $\mathrm{dist}$ of one of the heap roots decreases by $1$. Since a binary tree with $n$ nodes has a root with a $\mathrm{dist}$ of at most $\left\lceil\log (n+1)\right\rceil$, the time complexity of merging two heaps of sizes $n$ and $m$ is $O(\log n+\log m)$.

???+ note "Proof of the $\mathrm{dist}$ Property"
    A binary tree whose root has a $\mathrm{dist}$ of $x$ contains at least $x-1$ levels of a full binary tree, and therefore has at least $2^x-1$ nodes. Note that this property applies to all binary trees, not just leftist trees.

There is an alternative implementation of leftist trees that avoids swapping left and right children: simply treat the child with the larger $\mathrm{dist}$ as the left child and the child with the smaller $\mathrm{dist}$ as the right child:

???+ note "Implementation"
    ```cpp
    int& rs(int x) { return t[x].ch[t[t[x].ch[1]].d < t[t[x].ch[0]].d]; }
    
    int merge(int x, int y) {
      if (!x || !y) return x | y;
      if (t[x].val < t[y].val) swap(x, y);
      int& rs_ref = rs(x);
      rs_ref = merge(rs_ref, y);
      t[x].d = t[rs(x)].d + 1;
      return x;
    }
    ```

## Other Operations on Leftist Trees

### Insert Node

A single node can be treated as a heap, so insertion is simply merging it with the existing heap.

### Delete Root

Simply merge the left and right children of the root.

### Delete an Arbitrary Node

#### Approach

First, merge the left and right children of the node, then bottom-up update $\mathrm{dist}$, swapping the left and right children whenever the leftist property is violated. Terminate the recursion when $\mathrm{dist}$ no longer needs to be updated:

???+ note "Implementation"
    ```cpp
    int& rs(int x) { return t[x].ch[t[t[x].ch[1]].d < t[t[x].ch[0]].d]; }
    
    // With pushup, directly merging left and right children deletes the node while maintaining the leftist property
    int merge(int x, int y) {
      if (!x || !y) return x | y;
      if (t[x].val < t[y].val) swap(x, y);
      int& rs_ref = rs(x);
      rs_ref = merge(rs_ref, y);
      t[rs_ref].fa = x;
      t[x].d = t[rs(x)].d + 1;
      return x;
    }
    
    void pushup(int x) {
      if (!x) return;
      if (t[x].d != t[rs(x)].d + 1) {
        t[x].d = t[rs(x)].d + 1;
        pushup(t[x].fa);
      }
    }
    
    void erase(int x) {
      int y = merge(t[x].ch[0], t[x].ch[1]);
      t[y].fa = t[x].fa;
      if (t[t[x].fa].ch[0] == x)
        t[t[x].fa].ch[0] = y;
      else if (t[t[x].fa].ch[1] == x)
        t[t[x].fa].ch[1] = y;
      pushup(t[y].fa);
    }
    ```

#### Complexity Proof

First, consider the `merge` process. Each step moves either $x$ or $y$ down one level. In the most extreme case, we continuously pick the right child (the node with the minimum $\mathrm{dist}$) of the leftist tree to go down a level, which decreases $\mathrm{dist}$ by $1$.

Next, consider the `pushup` process. Let the current node undergoing `pushup` be $x$, its parent be $y$, and the "initial $\mathrm{dist}$" of a node be its $\mathrm{dist}$ before `pushup`. Recursion starts from the parent of the deleted node, and there are two cases:

1.  $x$ is the right child of $y$. In this case, the initial $\mathrm{dist}$ of $y$ is the initial $\mathrm{dist}$ of $x$ plus one.
2.  $x$ is the left child of $y$. Since a node's $\mathrm{dist}$ decreases by at most $1$, recursion only continues if the initial $\mathrm{dist}$ of $y$'s left and right children are equal (in which case a decrease of $1$ in the left child's $\mathrm{dist}$ would cause the left and right children to swap). Thus, the initial $\mathrm{dist}$ of $y$ is still the initial $\mathrm{dist}$ of $x$ plus one.

Therefore, we find that for every level of recursion, the initial $\mathrm{dist}$ of $x$ increases by one. Hence, it takes at most $O(\log n)$ levels of recursion.

### Add/Subtract a Value from the Entire Heap, or Multiply by a Positive Number

In general, any operation that can be represented by a lazy tag without altering the relative order of elements is permissible.

We can attach a lazy tag at the root and push down the lazy tags when deleting the root or merging heaps (i.e., when accessing children):

???+ note "Implementation"
    ```cpp
    int merge(int x, int y) {
      if (!x || !y) return x | y;
      if (t[x].val > t[y].val) swap(x, y);
      pushdown(x);
      t[x].rs = merge(t[x].rs, y);
      if (t[t[x].rs].d > t[t[x].ls].d) swap(t[x].ls, t[x].rs);
      t[x].d = t[t[x].rs].d + 1;
      return x;
    }
    
    int pop(int x) {
      pushdown(x);
      return merge(t[x].ls, t[x].rs);
    }
    ```

## Other Mergeable Heaps

### Randomized Heap

???+ note "Implementation"
    ```cpp
    int merge(int x, int y) {
      if (!x || !y) return x | y;
      if (t[y].val < t[x].val) swap(x, y);
      if (rand() & 1)  // Randomly choose whether to swap left and right child nodes
        swap(t[x].ls, t[x].rs);
      t[x].ls = merge(t[x].ls, y);
      return x;
    }
    ```

The only difference in this implementation is that it uses random choices for merging, thereby eliminating the need to compute $\mathrm{dist}$. Its average time complexity is also $O(\log n)$. For a detailed proof, refer to [Randomized Heap](https://cp-algorithms.com/data_structures/randomized_heap.html).

### Skew Heap

A skew heap is a self-adjusting form of a leftist tree. When merging two heaps, it unconditionally swaps all nodes along the merger path in an attempt to maintain balance. According to amortized analysis, top-down skew heap insertion, merging, and deletion of the minimum element all have a complexity of $O(\log n)$[^ref1].

## Example Problems

### Template Problems

[Luogu P3377 [Template] Leftist Tree (Mergeable Heap)](https://www.luogu.com.cn/problem/P3377)

[Monkey King](https://www.luogu.com.cn/problem/P1456)

[Roman Game](https://www.luogu.com.cn/problem/P2713)

Points to note:

1.  Check whether they are already in the same heap before merging.

2.  The depth of a leftist tree can reach $O(n)$, so finding the root of the heap containing a node must be maintained using Disjoint Set Union (DSU); you cannot naively jump up to parents by brute force. (Although many problem setters provide weak test data where brute-force parent-jumping passes...) (When maintaining roots with DSU, ensure the old root points to the new root, and the new root points to itself.)

??? note "Reference Code for Roman Game"
    ```cpp
    #include <iostream>

    using namespace std;

    constexpr int N = 1000010;

    struct Node {
      int val, ls, rs, d;

      Node() {
        val = ls = rs = 0;
        d = -1;
      }

      Node(int v) {
        val = v;
        ls = rs = d = 0;
      }
    } t[N];

    int merge(int x, int y) {
      if (!x || !y) return x | y;
      if (t[x].val > t[y].val) swap(x, y);
      t[x].rs = merge(t[x].rs, y);
      if (t[t[x].rs].d > t[t[x].ls].d) swap(t[x].ls, t[x].rs);
      t[x].d = t[t[x].rs].d + 1;
      return x;
    }

    int f[N];

    // Find
    int find(int x) { return x == f[x] ? x : f[x] = find(f[x]); }

    bool kill[N];

    int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);

      int n;
      cin >> n;
      for (int i = 1; i <= n; ++i) {
        int v;
        cin >> v;
        t[i] = Node(v);
        f[i] = i;
      }

      int m;
      cin >> m;
      int x, y;
      char op;
      while (m--) {
        cin >> op;
        if (op == 'M') {
          cin >> x >> y;
          if (kill[x] || kill[y]) continue;
          x = find(x);
          y = find(y);
          if (x != y) f[x] = f[y] = merge(x, y);
        } else {
          cin >> x;
          if (!kill[x]) {
            x = find(x);
            kill[x] = true;
            f[x] = f[t[x].ls] = f[t[x].rs] = merge(t[x].ls, t[x].rs);
            // Since nodes in the heap will find x, f[x] must also be updated
            cout << t[x].val << '\n';
          } else
            cout << "0\n";
        }
      }

      return 0;
    }
    ```

### Tree Problems

[APIO 2012 Dispatching](https://www.luogu.com.cn/problem/P1552)

[JLOI 2015 City Conquest](https://loj.ac/problem/2107)

These types of problems usually involve maintaining a heap for each node, merging it with its children, popping, modifying, and calculating answers according to the problem statement — somewhat similar to problems solved by Segment Tree Merging.

??? note "Reference Code for City Conquest"
    ```cpp
    #include <iostream>

    using namespace std;

    using ll = long long;

    constexpr int N = 300010;

    struct Node {
      int ls, rs, d;
      ll val, add, mul;

      Node() {
        ls = rs = 0;
        d = -1;
        val = add = 0;
        mul = 1;
      }

      Node(int v) {
        ls = rs = d = 0;
        val = v;
        add = 0;
        mul = 1;
      }
    } t[N];

    int head[N], nxt[N], to[N], cnt;
    int n, m, p[N], f[N], a[N], dep[N], c[N], ans1[N],
        ans2[N];  // p is the heap top corresponding to each node on the tree
    ll h[N], b[N];

    void add(int u, int v) {
      nxt[++cnt] = head[u];
      head[u] = cnt;
      to[cnt] = v;
    }

    void madd(int u, ll x) {
      t[u].val += x;
      t[u].add += x;
    }

    void mmul(int u, ll x) {
      t[u].val *= x;
      t[u].add *= x;
      t[u].mul *= x;
    }

    void pushdown(int x) {  // Similar to segment tree lazy propagation
      mmul(t[x].ls, t[x].mul);
      madd(t[x].ls, t[x].add);
      mmul(t[x].rs, t[x].mul);
      madd(t[x].rs, t[x].add);
      t[x].add = 0;
      t[x].mul = 1;
    }

    int merge(int x, int y) {
      if (!x || !y) return x | y;
      if (t[x].val > t[y].val) swap(x, y);
      pushdown(x);
      t[x].rs = merge(t[x].rs, y);
      if (t[t[x].rs].d > t[t[x].ls].d) swap(t[x].ls, t[x].rs);
      t[x].d = t[t[x].rs].d + 1;
      return x;
    }

    int pop(int x) {
      pushdown(x);
      return merge(t[x].ls, t[x].rs);
    }

    void dfs(int u) {
      for (int i = head[u]; i; i = nxt[i]) {
        int v = to[i];
        dep[v] = dep[u] + 1;
        dfs(v);
      }
      while (p[u] && t[p[u]].val < h[u]) {
        ++ans1[u];
        ans2[p[u]] = dep[c[p[u]]] - dep[u];
        p[u] = pop(p[u]);
      }
      if (a[u])
        mmul(p[u], b[u]);
      else
        madd(p[u], b[u]);
      if (u > 1)
        p[f[u]] = merge(p[u], p[f[u]]);
      else
        while (p[u]) {
          ans2[p[u]] = dep[c[p[u]]] + 1;
          p[u] = pop(p[u]);
        }
    }

    int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);

      cin >> n >> m;

      for (int i = 1; i <= n; ++i) cin >> h[i];

      for (int i = 2; i <= n; ++i) {
        cin >> f[i] >> a[i] >> b[i];
        add(f[i], i);
      }

      for (int i = 1; i <= m; ++i) {
        int v;
        cin >> v >> c[i];
        t[i] = Node(v);
        p[c[i]] = merge(i, p[c[i]]);
      }

      dfs(1);

      for (int i = 1; i <= n; ++i) cout << ans1[i] << '\n';
      for (int i = 1; i <= m; ++i) cout << ans2[i] << '\n';

      return 0;
    }
    ```

### [SCOI 2011 Tricky Operations](https://loj.ac/problem/2441)

First, to find the root of the heap containing a node, you must use DSU rather than naively jumping upward.

Next, consider point queries. If we use standard lazy tags, we would need to query the sum of tags along the path from the node to the root, which can lead to a worst-case complexity of $O(n)$. If tags are only placed at the root, we could query quickly, but how can we achieve that?

We can emulate heuristic merging: every time we merge, we brutally push down the tags of the smaller heap to each of its nodes, and then use the larger heap's tag as the tag of the newly merged heap. Since another heap's tag is already present after merging, when pushing down the smaller heap's tags, we must subtract the other heap's tag from them. Because a node's containing heap size doubles at least every time it is merged, each node receives pushed-down tags at most $O(\log n)$ times. The total complexity of brutally pushing down tags is thus $O(n\log n)$.

For point additions, we first delete the node, update its value, re-insert it, and update the multiset.

Next, for the global maximum, we can maintain the roots of all heaps using a balanced binary search tree / a heap that supports arbitrary node deletion (such as a leftist tree) / a `std::multiset`.

Thus, the operations are handled as follows:

1.  Brutally push down tags of the smaller heap, merge the two heaps, update `size` and `tag`, and remove the old root that is no longer a heap root from the multiset.
2.  Delete the node, update its value, re-insert it, and update the multiset. This requires handling cases based on whether the deleted node is a root.
3.  Apply a tag to the heap root and update the multiset.
4.  Apply a global tag.
5.  Query value + heap root tag + global tag.
6.  Query root value + heap root tag + global tag.
7.  Query multiset maximum + global tag.

??? note "Reference Code for Tricky Operations"
    ```cpp
    #include <iostream>
    #include <set>

    using namespace std;

    constexpr int N = 300010;

    struct Node {
      int val, ch[2], d, fa;

      Node() {
        val = ch[0] = ch[1] = 0;
        d = -1;
        fa = 0;
      }

      Node(int v) {
        val = v;
        ch[0] = ch[1] = d = fa = 0;
      }
    } t[N];

    int n, m, f[N], tag[N], siz[N], delta;
    char op[10];
    multiset<int> s;

    int& rs(int x) { return t[x].ch[t[t[x].ch[1]].d < t[t[x].ch[0]].d]; }

    int merge(int x, int y) {
      if (!x || !y) return x | y;
      if (t[x].val < t[y].val) swap(x, y);
      int& rs_ref = rs(x);
      rs_ref = merge(rs_ref, y);
      t[rs_ref].fa = x;
      t[x].d = t[rs(x)].d + 1;
      return x;
    }

    void pushdown(int x, int y) {
      if (!x) return;
      t[x].val += y;
      pushdown(t[x].ch[0], y);
      pushdown(t[x].ch[1], y);
    }

    int find(int x) { return x == f[x] ? x : f[x] = find(f[x]); }

    int main() {
      ios::sync_with_stdio(false);
      cin.tie(nullptr);

      cin >> n;

      for (int i = 1; i <= n; ++i) {
        int v;
        cin >> v;
        t[i] = Node(v);
        f[i] = i;
        siz[i] = 1;
        s.insert(v);
      }

      cin >> m;

      while (m--) {
        cin >> op;
        if (op[0] == 'U') {
          int x, y;
          cin >> x >> y;
          x = find(x);
          y = find(y);
          if (x != y) {
            if (siz[x] > siz[y]) swap(x, y);
            pushdown(x, tag[x] - tag[y]);
            f[x] = f[y] = merge(x, y);
            if (f[x] == x) {
              s.erase(s.find(t[y].val + tag[y]));
              tag[x] = tag[y];
              siz[x] += siz[y];
              tag[y] = siz[y] = 0;
            } else {
              s.erase(s.find(t[x].val + tag[y]));
              siz[y] += siz[x];
              tag[x] = siz[x] = 0;
            }
          }
        } else if (op[0] == 'A') {
          if (op[1] == '1') {
            int x, v;
            cin >> x >> v;
            if (x == find(x)) {
              t[t[x].ch[0]].fa = t[t[x].ch[1]].fa = 0;
              int y = merge(t[x].ch[0], t[x].ch[1]);
              s.erase(s.find(t[x].val + tag[x]));
              t[x].val += v;
              t[x].fa = t[x].ch[0] = t[x].ch[1] = 0;
              t[x].d = 1;
              f[x] = f[y] = merge(x, y);
              s.insert(t[f[x]].val + tag[x]);
              if (f[x] == y) {
                tag[y] = tag[x];
                siz[y] = siz[x];
                tag[x] = siz[x] = 0;
              }
            } else {
              t[t[x].ch[0]].fa = t[t[x].ch[1]].fa = t[x].fa;
              t[t[x].fa].ch[x == t[t[x].fa].ch[1]] = merge(t[x].ch[0], t[x].ch[1]);
              t[x].val += v;
              t[x].fa = t[x].ch[0] = t[x].ch[1] = 0;
              t[x].d = 1;
              int y = find(x);
              f[x] = f[y] = merge(x, y);
              if (f[x] == x) {
                s.erase(s.find(t[y].val + tag[y]));
                s.insert(t[x].val + tag[y]);
                tag[x] = tag[y];
                siz[x] = siz[y];
                tag[y] = siz[y] = 0;
              }
            }
          } else if (op[1] == '2') {
            int x, v;
            cin >> x >> v;
            x = find(x);
            s.erase(s.find(t[x].val + tag[x]));
            tag[x] += v;
            s.insert(t[x].val + tag[x]);
          } else {
            int v;
            cin >> v;
            delta += v;
          }
        } else {
          if (op[1] == '1') {
            int x;
            cin >> x;
            cout << t[x].val + tag[find(x)] + delta << '\n';
          } else if (op[1] == '2') {
            int x;
            cin >> x;
            x = find(x);
            cout << t[x].val + tag[x] + delta << '\n';
          } else {
            cout << *s.rbegin() + delta << '\n';
          }
        }
      }

      return 0;
    }
    ```

### [BOI 2004 Sequence Number Sequence](https://www.luogu.com.cn/problem/P4331)

This is a research paper problem. For details, see [Huang Yuanhe -- Characteristics and Applications of Leftist Trees](https://github.com/OI-wiki/libs/blob/master/%E9%9B%86%E8%AE%AD%E9%98%9F%E5%8E%86%E5%B9%B4%E8%AE%BA%E6%96%87/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2005%E8%AE%BA%E6%96%87%E9%9B%86/%E9%BB%84%E6%BA%90%E6%B2%B3--%E5%B7%A6%E5%81%8F%E6%A0%91%E7%9A%84%E7%89%B9%E6%80%A7%E5%8F%8A%E5%85%B6%E5%BA%94%E7%94%A8/%E9%BB%84%E6%BA%90%E6%B2%B3.pdf) (in Chinese).

## References

[^ref1]: [Self-Adjusting Heaps](https://epubs.siam.org/doi/10.1137/0215004)
