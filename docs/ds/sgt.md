author: Ir1d, 0xis-cn

## Introduction

A **Scapegoat Tree** is a weight-balanced tree that maintains balance through rebuilding operations. After insertion and deletion operations, a scapegoat tree checks whether the tree has become unbalanced; if so, it performs targeted rebuilding to restore balance.

In general, scapegoat trees do not support range operations and cannot be fully persisted; however, they offer the advantages of simple implementation and small constant factors.

## Basic Structure and Operations

The core operations of a scapegoat tree are rebuilding, insertion, and deletion.

### Node Information

A scapegoat tree needs to store the following information for its self-balancing operations:

-   Tree structural information:
    -   `id`: The number of used nodes;
    -   `rt`: The root node;
    -   `lc[x]`, `rc[x]`: The left and right child nodes of $x$;
    -   `tot[x]`: The size of the subtree rooted at $x$ (each node counts as $1$) [^tot-cnt];
    -   `tot_active`: The number of undeleted nodes in the entire tree (i.e., `cnt[x] != 0`).

When using a scapegoat tree to implement a balanced binary search tree, the following information must also be stored:

-   Balanced binary search tree node information:
    -   `val[x]`: The value stored at the node;
    -   `cnt[x]`: The frequency count of the value stored at the node (may be $0$);
    -   `sz[x]`: The sum of the frequency counts of the values stored in the subtree rooted at $x$.

To maintain node information, a `push_up` operation can be implemented:

???+ example "Reference Implementation"
    ```cpp
    // Update node info from its children.
    void push_up(int x) {
      tot[x] = 1 + tot[lc[x]] + tot[rc[x]];
      sz[x] = cnt[x] + sz[lc[x]] + sz[rc[x]];
    }
    ```

Pay attention to the differences in how `tot[x]` and `sz[x]` are updated.

### Rebuilding Operation

When the tree becomes unbalanced, a specific subtree needs to be rebuilt to make it as balanced as possible. Rebuilding consists of two steps:

-   Perform an in-order traversal of the subtree to be rebuilt, and store all undeleted nodes into a sequence;
-   Build the tree using binary search, i.e., take the middle element as the root, recursively build the left and right subtrees, and update the node information.

The reference implementation is as follows:

???+ example "Reference Implementation"
    ```cpp
    // Tree -> Array.
    void flatten(int x) {
      if (!x) return;
      flatten(lc[x]);
      if (cnt[x]) tmp[n_tmp++] = x;
      flatten(rc[x]);
    }

    // Array -> Tree.
    int build(int ll, int rr) {
      if (ll > rr) return 0;
      int mm = (ll + rr) / 2;
      int x = tmp[mm];
      lc[x] = build(ll, mm - 1);
      rc[x] = build(mm + 1, rr);
      push_up(x);
      return x;
    }

    // Rebuild a subtree.
    void rebuild(int& x) {
      n_tmp = 0;
      flatten(x);
      x = build(0, n_tmp - 1);
    }
    ```

Be careful to maintain the node information during tree building, including the information for leaf nodes.

The time complexity of a single rebuilding operation is $\Theta(|T_x|)$, so if rebuilding were performed on every insertion and deletion, the complexity would be unacceptable. The core idea of a scapegoat tree is to choose appropriate rebuilding timings to achieve an amortized complexity of $O(\log n)$.

### Insertion Operation

During an insertion operation, the tree may become unbalanced. To determine whether the tree is unbalanced, a parameter $\alpha \in (0.5, 1)$ is introduced, typically chosen between $0.7$ and $0.8$.

If the depth of the newly inserted node exceeds $\lfloor\log_{1/\alpha}|T|\rfloor$, where $|T|$ is the size of the tree after update, it is necessary to find the node where imbalance occurs during backtracking and perform rebuilding. At this point, the subtree rooted at $x$ is determined to be unbalanced based on the following condition:

$$
\max\{|T_{\mathrm{left}(x)}|,|T_{\mathrm{right}(x)}|\} > \alpha\cdot |T_x|,
$$

where $\mathrm{left}(x)$ and $\mathrm{right}(x)$ are the left and right child nodes of $x$ respectively, and $|T_x|$ is the size of the subtree rooted at $x$.

The specific steps for the insertion operation are as follows:

-   First, use the properties of a binary search tree to descend and find the position for the inserted value, recording the depth along the way;
-   If the node already exists, simply update its node information; otherwise, create a new node;
-   Backtrack from the bottom up to the root, updating node information; if the newly created node is too deep, also record the first (or any) subtree-unbalanced node encountered during the backtracking process;
-   If an unbalanced node exists, rebuild the subtree rooted at that unbalanced node.

The reference implementation is as follows:

???+ example "Reference Implementation"
    ```cpp
    // Insert v into subtree of x.
    bool insert(int& x, int v, int dep) {
      bool check = false;
      if (!x) {
        x = ++id;
        val[x] = v;
        check = dep > std::log(tot[rt] + 1) / std::log(1 / ALPHA);
      }
      if (val[x] == v) {
        if (!cnt[x]) ++tot_active;
        ++cnt[x];
      } else if (v < val[x]) {
        check = insert(lc[x], v, dep + 1);
      } else {
        check = insert(rc[x], v, dep + 1);
      }
      push_up(x);
      if (check && (tot[lc[x]] > ALPHA * tot[x] || tot[rc[x]] > ALPHA * tot[x])) {
        rebuild(x);
        return false;
      }
      return check;
    }

    // Insert v into the tree.
    void insert(int v) { insert(rt, v, 0); }
    ```

Note that a single insertion causes at most one rebuilding. If no new node was added, or the newly added node was not too deep, or rebuilding has already been performed during the current backtracking process, there is no need to continue checking for imbalance. Redundant rebuilding may lead to efficiency loss [^insert-complexity]. The first unbalanced node encountered during the backtracking process is the so-called "scapegoat".

### Deletion Operation

The deletion operation is handled very simply. The deletion strategy of a scapegoat tree is "lazy deletion", meaning that when a node is deleted, it is not removed immediately, but left for subsequent processing.

Of course, if there are too many empty nodes in the tree, the access efficiency of the tree will drop significantly. Therefore, a scapegoat tree maintains two counts: the number of undeleted nodes in the entire tree and the actual number of nodes used in the entire tree. For a chosen threshold [^threshold] $\alpha \in (0, 1)$, when the ratio of the former to the latter drops below $\alpha$, the entire tree is rebuilt, removing all empty nodes during the rebuilding process.

???+ example "Reference Implementation"
    ```cpp
    // Remove v from subtree of x.
    bool remove(int x, int v) {
      if (!x) return false;
      bool succ = true;
      if (v < val[x]) {
        succ = remove(lc[x], v);
      } else if (v > val[x]) {
        succ = remove(rc[x], v);
      } else if (cnt[x]) {
        --cnt[x];
        if (!cnt[x]) --tot_active;
      } else {
        succ = false;
      }
      push_up(x);
      return succ;
    }

    // Remove v from the tree.
    bool remove(int v) {
      bool succ = remove(rt, v);
      if (!tot_active) {
        rt = 0;
      } else if (succ && tot_active < tot[rt] * ALPHA) {
        rebuild(rt);
      }
      return succ;
    }
    ```

### Time Complexity

In a scapegoat tree of size $n$, the time complexity of a single node access operation is $O(\log n)$; the time complexity for $\Theta(n)$ insertion and deletion operations is also an amortized $O(\log n)$ per operation.

This section provides only a brief argument for the time complexity of the scapegoat tree; for a detailed proof, please refer to the original paper.

??? note "Argument for the Time Complexity of Scapegoat Trees"
    Due to the lazy deletion strategy, a scapegoat tree with $n$ undeleted nodes may occupy $\alpha^{-1}n$ nodes. Since they differ only by a constant factor, this article does not distinguish between the number of undeleted nodes and the number of occupied nodes in a scapegoat tree, referring to both uniformly as the "tree size".
    
    1.  **Access Operations**: The complexity of access operations is guaranteed because the height of a scapegoat tree of size $n$ is always $O(\log n)$.
    
        First, let us distinguish between two concepts:
    
        -   $\alpha$-weight balance: For all nodes, the sizes of the left and right subtrees do not exceed $\alpha$ times the size of the subtree at that node;
        -   $\alpha$-height balance: The height of the tree does not exceed $\lfloor\log_{1/\alpha}|T|\rfloor$, where $|T|$ is the tree size.
    
        $\alpha$-weight balance implies $\alpha$-height balance, because for every unit increase in depth, the subtree size decreases to at most $\alpha$ times its previous value; the reverse, however, does not necessarily hold. More strictly speaking, after each operation, the scapegoat tree is always $\alpha$-height balanced [^hei-bal], which guarantees the complexity of access operations.
    
        Only insertion operations change the structure of the tree, so it suffices to show that after each insertion operation, the scapegoat tree remains $\alpha$-height balanced. If the newly inserted node is too deep, causing the entire tree to lose its $\alpha$-height balance, then backtracking from that node to the root will encounter at least one node—the "scapegoat"—whose subtree is no longer $\alpha$-weight balanced. Rebuilding it will reduce the height of the subtree by at least one, so the newly inserted node will no longer be overly deep.
    2.  **Insertion Operations**: The complexity of insertion operations is amortized $O(\log n)$.
    
        Suppose that after a certain insertion operation, a subtree is rebuilt at node $x$, with a time cost of $\Theta(|T_x|)$. Because when node $x$ was just inserted, or right after it experienced its last rebuilding (either of itself or an ancestor node), its left and right subtrees differed in size by at most one node. Before this rebuilding, the following condition must have held at node $x$:
    
        $$
        \max\{|T_{\mathrm{left}(x)}|,|T_{\mathrm{right}(x)}|\} > \alpha\cdot |T_x|.
        $$
    
        This condition ensures that the difference in size between the left and right subtrees is at least $(2\alpha-1)|T_x|$. Consequently, between these two rebuilds, $\Omega(|T_x|)$ nodes were inserted into the subtree $T_x$.
    
        Using amortized analysis [^alternative-analysis], if $\Theta(1)$ potential is added to each node on the path from the root to the newly inserted node (before any potential rebuilding) during each insertion, then by the time subtree $x$ is rebuilt, $\Omega(|T_x|)$ potential will have accumulated at node $x$, which is sufficient to pay for the cost of rebuilding the subtree at $x$, i.e., $\Theta(|T_x|)$. Because the tree depth is $O(\log n)$, the potential added by a single insertion is $O(\log n)$; this implies that the sum of potential increases across $\Theta(n)$ insertions is $O(n\log n)$. Thus, the total cost of subtree rebuilds is also $O(n\log n)$, and the amortized time complexity of a single insertion operation (including rebuilding) is $O(\log n)$.
    
        Note that the analysis does not assume the absence of other rebuilds inside subtree $T_x$ between the two rebuilds at node $x$. Therefore, as long as we only rebuild subtrees at nodes that satisfy the imbalance condition, the correctness of the complexity is guaranteed.
    3.  **Deletion Operations**: The complexity of deletion operations is also amortized $O(\log n)$.
    
        Rebuilds triggered by deletions result in a tree with no empty nodes. Before a deletion triggers a rebuilding, the entire tree already contains $\Theta(n)$ empty nodes, which implies that at least $\Theta(n)$ deletion operations have been performed. Since the addressing complexity of each deletion operation is $O(\log n)$ and the complexity of a single rebuild is $\Theta(n)$, the actual time cost for these $\Theta(n)$ deletion operations is
    
        $$
        \Theta(n)O(\log n)+\Theta(n)
        $$
    
        Therefore, the amortized complexity of a single deletion is $O(\log n)$.

## Balanced Binary Search Tree Operations

This section introduces methods for maintaining a multiset using a scapegoat tree.

Except for the operations introduced in the previous section, the rest are standard operations for balanced binary search trees. However, because empty nodes may exist in a scapegoat tree, these operations must be adjusted accordingly.

### Query Rank

Use the properties of a binary search tree to descend and find the node's position, while recording the sum of values stored on the left side of the path.

???+ example "Reference Implementation"
    ```cpp
    // Find the rank of v, i.e., #{val < v} + 1.
    int find_rank(int v) {
      int res = 0;
      int x = rt;
      while (x && val[x] != v) {
        if (v < val[x]) {
          x = lc[x];
        } else {
          res += sz[lc[x]] + cnt[x];
          x = rc[x];
        }
      }
      return res + sz[lc[x]] + 1;
    }
    ```

### Query Value by Rank

Descend using the subtree value count information stored in the nodes. Note that nodes with a frequency count of zero may exist.

???+ example "Reference Implementation"
    ```cpp
    // Find the k-th smallest element.
    int find_kth(int k) {
      if (k <= 0 || sz[rt] < k) return -1;
      int x = rt;
      for (;;) {
        if (k <= sz[lc[x]]) {
          x = lc[x];
        } else if (k <= sz[lc[x]] + cnt[x]) {
          return val[x];
        } else {
          k -= sz[lc[x]] + cnt[x];
          x = rc[x];
        }
      }
      return -1;
    }
    ```

### Query Predecessor and Successor

Combine the above two functionalities.

???+ example "Reference Implementation"
    ```cpp
    // Find predecessor.
    int find_prev(int x) { return find_kth(find_rank(x) - 1); }

    // Find successor.
    int find_next(int x) { return find_kth(find_rank(x + 1)); }
    ```

If you want to implement them directly, be sure to handle nodes with a frequency count of zero properly.

### Reference Implementation

At the end of this section, a reference implementation for the template problem [Ordinary Balanced Tree](https://loj.ac/p/104) is provided.

??? example "Reference Implementation"
    ```cpp
    #include <cmath>
    #include <iostream>

    constexpr int N = 2e6;
    constexpr double ALPHA = 0.7;
    int id, rt, lc[N], rc[N], tot[N], tot_active;  // Tree structure info.
    int tmp[N], n_tmp;                             // Space for rebuilding trees.
    int val[N], cnt[N], sz[N];                     // Node info.

    // Update node info from its children.
    void push_up(int x) {
      tot[x] = 1 + tot[lc[x]] + tot[rc[x]];
      sz[x] = cnt[x] + sz[lc[x]] + sz[rc[x]];
    }

    // Tree -> Array.
    void flatten(int x) {
      if (!x) return;
      flatten(lc[x]);
      if (cnt[x]) tmp[n_tmp++] = x;
      flatten(rc[x]);
    }

    // Array -> Tree.
    int build(int ll, int rr) {
      if (ll > rr) return 0;
      int mm = (ll + rr) / 2;
      int x = tmp[mm];
      lc[x] = build(ll, mm - 1);
      rc[x] = build(mm + 1, rr);
      push_up(x);
      return x;
    }

    // Rebuild a subtree.
    void rebuild(int& x) {
      n_tmp = 0;
      flatten(x);
      x = build(0, n_tmp - 1);
    }

    // Insert v into subtree of x.
    bool insert(int& x, int v, int dep) {
      bool check = false;
      if (!x) {
        x = ++id;
        val[x] = v;
        check = dep > std::log(tot[rt] + 1) / std::log(1 / ALPHA);
      }
      if (val[x] == v) {
        if (!cnt[x]) ++tot_active;
        ++cnt[x];
      } else if (v < val[x]) {
        check = insert(lc[x], v, dep + 1);
      } else {
        check = insert(rc[x], v, dep + 1);
      }
      push_up(x);
      if (check && (tot[lc[x]] > ALPHA * tot[x] || tot[rc[x]] > ALPHA * tot[x])) {
        rebuild(x);
        return false;
      }
      return check;
    }

    // Insert v into the tree.
    void insert(int v) { insert(rt, v, 0); }

    // Remove v from subtree of x.
    bool remove(int x, int v) {
      if (!x) return false;
      bool succ = true;
      if (v < val[x]) {
        succ = remove(lc[x], v);
      } else if (v > val[x]) {
        succ = remove(rc[x], v);
      } else if (cnt[x]) {
        --cnt[x];
        if (!cnt[x]) --tot_active;
      } else {
        succ = false;
      }
      push_up(x);
      return succ;
    }

    // Remove v from the tree.
    bool remove(int v) {
      bool succ = remove(rt, v);
      if (!tot_active) {
        rt = 0;
      } else if (succ && tot_active < tot[rt] * ALPHA) {
        rebuild(rt);
      }
      return succ;
    }

    // Find the rank of v, i.e., #{val < v} + 1.
    int find_rank(int v) {
      int res = 0;
      int x = rt;
      while (x && val[x] != v) {
        if (v < val[x]) {
          x = lc[x];
        } else {
          res += sz[lc[x]] + cnt[x];
          x = rc[x];
        }
      }
      return res + sz[lc[x]] + 1;
    }

    // Find the k-th smallest element.
    int find_kth(int k) {
      if (k <= 0 || sz[rt] < k) return -1;
      int x = rt;
      for (;;) {
        if (k <= sz[lc[x]]) {
          x = lc[x];
        } else if (k <= sz[lc[x]] + cnt[x]) {
          return val[x];
        } else {
          k -= sz[lc[x]] + cnt[x];
          x = rc[x];
        }
      }
      return -1;
    }

    // Find predecessor.
    int find_prev(int x) { return find_kth(find_rank(x) - 1); }

    // Find successor.
    int find_next(int x) { return find_kth(find_rank(x + 1)); }

    int main() {
      int n;
      std::cin >> n;
      for (; n; --n) {
        int op, x;
        std::cin >> op >> x;
        switch (op) {
          case 1:
            insert(x);
            break;
          case 2:
            remove(x);
            break;
          case 3:
            std::cout << find_rank(x) << '\n';
            break;
          case 4:
            std::cout << find_kth(x) << '\n';
            break;
          case 5:
            std::cout << find_prev(x) << '\n';
            break;
          case 6:
            std::cout << find_next(x) << '\n';
            break;
        }
      }
      return 0;
    }
    ```

## References

-   Galperin, Igal, and Ronald L. Rivest. "Scapegoat trees." Proceedings of the fourth annual ACM-SIAM Symposium on Discrete algorithms. 1993.
-   [Scapegoat Tree - Wikipedia](https://en.wikipedia.org/wiki/Scapegoat_tree)
-   [Scapegoat Tree - riteme's Blog](https://riteme.site/blog/2016-4-6/scapegoat.html)

[^tot-cnt]: Alternatively, one can count only undeleted nodes. In this case, `tot_active` is no longer needed, and the total number of occupied nodes `tot_max` should be tracked instead, with the code adjusted accordingly.

[^insert-complexity]: According to the complexity analysis later, these efficiency losses only mean a larger constant factor, while the asymptotic complexity remains correct. Since checking tree depth may involve multiple floating-point logarithmic operations, code that checks only for imbalance rather than tree depth may run faster on certain test data.

[^threshold]: This does not have to be the same parameter chosen for insertion operations above. Although the original paper made this assumption, choosing different parameters only changes the constant factor in the complexity of a single operation, while the overall complexity remains correct.

[^hei-bal]: According to the original paper's definition, $n$ refers to the number of undeleted nodes, so it can only guarantee that the tree height does not exceed $\lfloor\log_{1/\alpha}n\rfloor+1$, which is called weak $\alpha$-height balance. This article glosses over this constant term discrepancy.

[^alternative-analysis]: Some articles simplify the analysis by stating that $\Omega(|T_x|)$ insertions correspond to one rebuild, hence the amortized complexity is $\dfrac{\Omega(|T_x|)O(\log n)+\Theta(|T_x|)}{\Omega(|T_x|)} = O(\log n)$. This intuition helps understand why the amortized complexity is correct, but it is not rigorous. This is because a single insertion may trigger rebuilds at multiple ancestor nodes, so when node $x$ is rebuilt, the number of nodes inside the subtree that did not trigger a rebuild is not obviously $\Omega(|T_x|)$.
