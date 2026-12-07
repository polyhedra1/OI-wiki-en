author: hsfzLZH1, cesonic, AtomAlpaca, caijianhong, Persdre, aofall, CoelacanthusHex, Marcythm, shuzhouliu, Tiphereth-A

## Introduction

**Weight Balanced Leafy Tree**, hereinafter referred to as **WBLT**, is a type of balanced binary search tree. Compared to other balanced trees, its primary advantages are its simple implementation and small constant factors. It supports interval operations and is inherently persistent.

As the name suggests, a Weight Balanced Leafy Tree is a combination of a Weight Balanced Tree and a Leafy Tree.

In a Weight Balanced Tree, each node stores the size of its subtree, and the tree height is guaranteed by maintaining the ratio of the sizes of the left and right subtrees within a certain range.

In a Leafy Tree, the original data is stored only in the **leaf nodes**, while internal nodes are used solely to maintain information about their children and the structure of the data structure. The well-known Segment Tree is a type of Leafy Tree.

![](images/leafy-tree-1.svg)

All trees discussed in this article are binary Leafy Trees, meaning each node has either $0$ or $2$ children. In this article, $n$ refers to the number of leaf nodes. A tree with $n$ leaf nodes has a total of $2n-1$ nodes; therefore, the space complexity of a WBLT is $\Theta(n)$.

## Basic Structure and Balancing

This section introduces the basic structure of a WBLT, defines the concept of $\alpha$-balance, and explains how to maintain the tree's balance using rotations or merges.

### Node Information

To implement a basic WBLT, you only need to record the following information for each node:

-   `lc[x]`, `rc[x]`: Left and right child nodes;
-   `sz[x]`: The number of leaf nodes in the subtree rooted at $x$.

To implement a balanced tree using WBLT, you also need to record information related to the keys at each node:

-   `val[x]`: The key value at node $x$.

Since only leaf nodes actually store keys, the information at internal nodes is derived by merging information from their children to facilitate subsequent queries.

For example, a common merging method is to store the maximum of the keys of its two children at the node. Thus, each node stores the maximum key value of all leaf nodes in its subtree. Based on this, the method for updating node information is as follows:

???+ example "Reference Code"
    ```cpp
    void push_up(int x) {
      sz[x] = sz[ch[x][0]] + sz[ch[x][1]];
      val[x] = val[ch[x][1]];
    }
    ```

Of course, if necessary, you can also implement a corresponding `push_down(x)` function.

### Auxiliary Functions

In addition to basic node information maintenance, a WBLT usually requires the following auxiliary functions for memory management:

-   `new_node()`: Create a new node;
-   `del_node(x)`: Delete node $x$;
-   `new_leaf(v)`: Create a new leaf node with key $v$;
-   `join(x, y)`: Connect two subtrees, i.e., create a new node $z$ with $x$ and $y$ as its left and right children;
-   `cut(x)`: Split a subtree, i.e., retrieve the two children of node $x$ and delete node $x$.

If the WBLT implementation relies heavily on splitting and joining subtrees, many new nodes will be created and an equal number of old nodes will be released. If old, useless nodes are not reclaimed in time, the space complexity will no longer be linear. Below is an array-based implementation of these auxiliary functions:

???+ example "Reference Code"
    ```cpp
    // Return a new empty node.
    int new_node() {
      int x = top ? pool[--top] : ++id;
      sz[x] = val[x] = ch[x][0] = ch[x][1] = 0;
      return x;
    }

    // Release a node for later use.
    void del_node(int& x) {
      pool[top++] = x;
      x = 0;
    }

    // Return a new leaf node of value v.
    int new_leaf(int v) {
      int x = new_node();
      val[x] = v;
      sz[x] = 1;
      return x;
    }

    // Return a new node with subtrees x and y.
    int join(int x, int y) {
      int z = new_node();
      ch[z][0] = x;
      ch[z][1] = y;
      push_up(z);
      return z;
    }

    // Return subtrees of x and release x.
    auto cut(int& x) {
      int y = ch[x][0];
      int z = ch[x][1];
      del_node(x);
      return std::make_pair(y, z);
    }
    ```

Once these auxiliary functions are encapsulated, there is no difference between array-based and pointer-based implementations in subsequent functions.

### The Concept of Balance

For a tree, we can define the **balance factor** at a non-leaf node $x$ as:

$$
\rho(x) = \dfrac{\min\{w(T_{\operatorname{left}(x)}),w(T_{\operatorname{right}(x)})\}}{w(T_x)}.
$$

where $T_x$ denotes the subtree rooted at $x$, $w(\cdot)$ denotes the weight of the subtree (the number of its leaf nodes), and $\operatorname{left}(x)$ and $\operatorname{right}(x)$ denote the left and right children of $x$, respectively. Specifically, for leaf nodes, it is defined that $\rho(x)=1/2$.

For $\alpha \in (0, 1/2]$, a node $x$ is said to be **$\alpha$-balanced** if its balance factor $\rho(x) \ge \alpha$. A tree is said to be **$\alpha$-balanced** if every node in the tree is $\alpha$-balanced. The set of such trees is denoted as $BB[\alpha]$. A tree is **$\alpha$-balanced** if and only if it is a leaf node, or its root is $\alpha$-balanced and both its left and right subtrees are $\alpha$-balanced.

An obvious advantage of an $\alpha$-balanced tree is that its height is $O(\log n)$. This is because for every step moved from a leaf toward the root, the number of leaf nodes in the subtree increases by at least a factor of $1/(1-\alpha)$, so one can only move $O(\log_{\frac{1}{1-\alpha}}n) = O(\log n)$ times. This ensures that in an $\alpha$-balanced tree, the complexity of a single query is strictly $O(\log n)$, and the constant factor of the algorithm is inversely proportional to $\log(1/(1-\alpha))$ (base 2). When $\alpha$ is within the reasonable range provided below, this constant is roughly $2 \sim 3.5$.

WBLT usually maintains balance using rotations or merges. For both implementations, the complexity of a single insertion or deletion is strictly $O(\log n)$. However, unlike a [Treap](./treap.md) with fixed priorities, the structure of a WBLT is not unique; therefore, the trees maintained by the two methods are not identical, although this does not affect their usage. Of course, balance maintenance can also adopt a strategy similar to [Scapegoat Tree](./sgt.md), using rebuilding to achieve amortized $O(\log n)$ complexity, but this would sacrifice the advantages of WBLT such as persistence and interval operations, and is therefore not recommended.

The following sections introduce methods for maintaining balance via rotations and merges, respectively, and implement the corresponding functions. Once these functions are encapsulated, the two ways of maintaining tree balance are indistinguishable in the subsequent implementation of the balanced tree. Moreover, regardless of the method used, the time complexity of a single balance maintenance operation is $O(1)$, and the complexity of merging two trees $T_1$ and $T_2$ is $O\left(\left|\log\dfrac{w(T_1)}{w(T_2)}\right|\right)$.

???+ info "Notation for Weights"
    To maintain tree balance, only the weight information of the subtrees needs to be preserved. Therefore, for convenience, the two sections discussing balance maintenance will use the notation for trees and their weights interchangeably. For example, the weight of subtree $x$ is also denoted by $x$ rather than $w(x)$. Similarly, the tree resulting from merging subtrees $x$ and $y$ is also represented by its weight, written directly as tree $x+y$.

### Maintenance via Rotations

The rotation operation for WBLT is identical to the [rotation operation of a Treap](./treap.md#rotation), and the same rotation strategy can be adopted. Of course, rotation itself can also be viewed as a process of redistributing subtree weights, so it can also be completed using the split and join functions. The results of both implementations are identical, but the second implementation is more convenient for WBLT persistence.

???+ example "Reference Code"
    === "Independent of Join"
        ```cpp
        // Rotate the subtree at x such that ch[x][r] is the new root.
        void rotate(int& x, bool r) {
          int y = ch[x][r];
          ch[x][r] = ch[y][!r];
          ch[y][!r] = x;
          push_up(x);
          push_up(y);
          x = y;
        }
        ```
    
    === "Dependent on Join"
        ```cpp
        // Rotate the subtree at x such that ch[x][r] is the new root.
        void rotate(int& x, bool r) {
          int a, b, c, d;
          std::tie(a, b) = cut(x);
          if (r) {
            std::tie(c, d) = cut(b);
            x = join(join(a, c), d);
          } else {
            std::tie(c, d) = cut(a);
            x = join(c, join(d, b));
          }
        }
        ```

Suppose that after a modification operation on a tree, we are restoring the tree's balance from the bottom up. Now, the left and right subtrees $x$ and $y$ are no longer balanced, but they are individually balanced. Assume the right subtree $y$ is too light, i.e., $y < \alpha(x+y)$. At this point, the tree structure is as shown on the left side of the figure.

![](images/wblt-balance.svg)

A naive balance maintenance strategy is to rotate $x$ to the root, so that its original right child $w$ and $y$ become the right child of the new tree, while its original left child $z$ becomes the left child of the new tree. This is equivalent to moving the weight of $w$ from the left side of the original tree to its right side. If the weight of $w$ is appropriate, this operation can restore the tree's balance. The resulting tree is shown on the right side of the figure.

However, if $w$ itself is too heavy, this operation might move too much weight to the right subtree, causing the left subtree of the new tree to become too light, i.e., $z < \alpha(x+y)$. In this case, because the weights of both subtree $z$ and subtree $y$ are too small, we can only consider splitting $w$ into two subtrees and connecting them with $z$ and $y$ respectively to become the two subtrees of the new tree. This is equivalent to first rotating node $w$ to node $x$, and then rotating it to the root. Similarly, we can expect the resulting tree to be balanced, as shown in the middle of the figure.

These two rotation strategies are called single rotation and double rotation, respectively. The choice between single and double rotation depends on the relative weight of subtree $w$ with respect to subtree $x$; there exists a threshold $\beta$ such that:

-   When $w \le \beta x$, a single rotation strategy should be chosen;
-   When $w > \beta x$, a double rotation strategy should be chosen.

The difficulty lies in choosing the threshold $\beta$, which requires specific calculations. Blum and Mehlhorn proved that for parameters[^wrong-range]:

$$
\alpha\in\left(\dfrac{2}{11},1-\dfrac{\sqrt{2}}{2}\right]\approx(0.182,0.292],~\beta=\frac{1}{2-\alpha},
$$

the WBLT can maintain its balance after a single insertion or deletion using the combined single and double rotation strategy described above.

??? note "Proof"
    We need to prove that if the tree becomes unbalanced after a single insertion or deletion, its balance can be restored using the above strategy. Combining the figure above, let
    
    $$
    \rho_1 = \dfrac{y}{x+y}, ~\rho_2 = \dfrac{w}{x}, ~\rho_3 = \dfrac{v}{w}.
    $$
    
    Then, $\rho_1 < \alpha \le \rho_2, \rho_3 \le 1-\alpha$. There is an implicit condition regarding the range of $\rho_1$:
    
    -   If the imbalance is caused by inserting a single element, then:
    
        $$
        \dfrac{y}{x-1+y} \ge \alpha \implies \rho_1 \ge \dfrac{\alpha y}{y+\alpha} \ge \dfrac{\alpha}{1+\alpha}.
        $$
    -   If the imbalance is caused by deleting a single element, then:
    
        $$
        \dfrac{y+1}{x+y+1} \ge \alpha \implies \rho_1 \ge \dfrac{\alpha y}{y+1-\alpha} \ge \dfrac{\alpha}{2-\alpha}.
        $$
    
    Because for $0 < \alpha < 1/2$, we always have $\alpha/(2-\alpha) < \alpha/(1+\alpha)$, deleting an element causes more severe imbalance than adding one, especially for small tree sizes.
    
    Next, the balance restoration operation is divided into two cases:
    
    ??? note "Case 1: $w$ is not too heavy, i.e., $\rho_2 \le \beta$, single rotation"
        First, $z$ and $w+y$ are balanced. This is because:
        
        $$
        \left(1-\dfrac{\alpha}{2-\alpha}\right)\alpha+\dfrac{\alpha}{2-\alpha} \le \dfrac{w+y}{x+y} = (1-\rho_1)\rho_2+\rho_1 < (1-\alpha)\dfrac{1}{2-\alpha}+\alpha.
        $$
        
        The left expression is always greater than $\alpha$ when $\alpha \in (0, 1)$, and the right expression is always no greater than $(1-\alpha)$ when $\alpha \in (0, 1-\sqrt{2}/2]$.
        
        Second, $w$ and $y$ are balanced. Similarly, consider:
        
        $$
        \dfrac{y}{w+y} = \dfrac{\rho_1}{(1-\rho_1)\rho_2+\rho_1}.
        $$
        
        On one hand, for all $\alpha \in (0, (3-\sqrt{5})/2)$, we have:
        
        $$
        \dfrac{y}{w+y} < \dfrac{\alpha}{(1-\alpha)\alpha+\alpha} < 1-\alpha.
        $$
        
        On the other hand, for all $\alpha \in (0, 1/3)$, except for the case where an element is deleted and $y=1$, we have:
        
        $$
        \rho_1 \ge \min\left\{\dfrac{\alpha}{1+\alpha},\dfrac{2\alpha}{3-\alpha}\right\} = \dfrac{2\alpha}{3-\alpha},
        $$
        
        So, we have:
        
        $$
        \dfrac{y}{w+y} \ge \dfrac{\dfrac{2\alpha}{3-\alpha}}{\left(1-\dfrac{2\alpha}{3-\alpha}\right)\dfrac{1}{2-\alpha}+\dfrac{2\alpha}{3-\alpha}} > \alpha.
        $$
        
        Finally, consider the remaining case, where an element is deleted and $y=1$. The most likely imbalance occurs when $x=\lfloor 2/\alpha\rfloor-2$ and $w=\lfloor\beta x\rfloor$. The tree can be restored to balance if and only if:
        
        $$
        \dfrac{1}{1+\lfloor\beta x\rfloor}\ge\alpha \iff \lfloor\beta x\rfloor\le\dfrac{1}{\alpha}-1 \iff \beta x < \dfrac{1}{\alpha} \iff x < \dfrac{2}{\alpha}-1.
        $$
        
        which is always true. This completes the proof for this case. Note that the proof of the last case utilizes the fact that weights are always integers and cannot be merged into the previous discussion.
    
    ??? note "Case 2: $w$ is too heavy, i.e., $\rho_2 > \beta$, double rotation"
        First, $z+u$ and $v+y$ are balanced. This is because:
        
        $$
        \dfrac{\alpha}{2-\alpha}+\left(1-\dfrac{\alpha}{2-\alpha}\right)\dfrac{1}{2-\alpha}\alpha < \dfrac{v+y}{x+y} = \rho_1+(1-\rho_1)\rho_2\rho_3 <\alpha+(1-\alpha)^3
        $$
        
        The left expression is always greater than $\alpha$ when $\alpha \in (0, 1)$, and the right expression is always less than $(1-\alpha)$ when $\alpha \in (0, (3-\sqrt{5})/2)$.
        
        Then, $z$ and $u$ are balanced. This is because for $\alpha \in (0, 1)$, it is always true that:
        
        $$
        \alpha=\dfrac{\dfrac{1}{2-\alpha}\alpha}{1-\dfrac{1}{2-\alpha}(1-\alpha)}<\dfrac{u}{z+u} = \dfrac{\rho_2(1-\rho_3)}{1-\rho_2\rho_3} <\dfrac{(1-\alpha)^2}{1-(1-\alpha)\alpha} < 1-\alpha.
        $$
        
        Finally, $v$ and $y$ are balanced. Similar to other cases, consider:
        
        $$
        \dfrac{y}{v+y} = \dfrac{\rho_1}{\rho_1+(1-\rho_1)\rho_2\rho_3}.
        $$
        
        On one hand, for all $\alpha \in (0, 1-\sqrt{2}/2]$, we have:
        
        $$
        \dfrac{y}{v+y} < \dfrac{\alpha}{\alpha+(1-\alpha)\dfrac{1}{2-\alpha}\alpha} \le 1-\alpha.
        $$
        
        On the other hand:
        
        $$
        \dfrac{y}{v+y} \ge \dfrac{\rho_1}{\rho_1+(1-\rho_1)(1-\alpha)^2}.
        $$
        
        The right expression is no less than $\alpha$ if and only if:
        
        $$
        \rho_1 \ge \dfrac{\alpha(1-\alpha)}{1+\alpha(1-\alpha)}.
        $$
        
        If the imbalance is caused by insertion, then $\rho_1 \ge \alpha/(1+\alpha)$, which is clearly true. Otherwise, the situation is more complex:
        
        -   When $y \ge 3$, $\rho_1 \ge 3\alpha/(4-\alpha)$, and $3\alpha/(4-\alpha) \ge \alpha(1-\alpha)/(1+\alpha(1-\alpha))$ holds for all $\alpha \in [1-\sqrt{3}/2, 1)$;
        -   When $y=2$, the most likely imbalance occurs when $x=\lfloor 3/\alpha\rfloor-3$, $w=\lfloor(1-\alpha)x\rfloor$, and $v=\lfloor(1-\alpha)w\rfloor$, where $y/(v+y) \ge \alpha$ holds for all $\alpha \in (3/22, 1)$;
        -   When $y=1$, the most likely imbalance occurs when $x=\lfloor 2/\alpha\rfloor-2$, $w=\lfloor(1-\alpha)x\rfloor$, and $v=\lfloor(1-\alpha)w\rfloor$, where $y/(v+y) \ge \alpha$ holds for all $\alpha \in (2/11, 1)$.
        
        The discussion of the last two cases also utilizes the fact that the weights of all nodes are integers.
    
    Combining both cases, when $\alpha \in (2/11, 1-\sqrt{2}/2]$, the aforementioned combined single and double rotation strategy can guarantee the tree's balance.
    
    From the above analysis, the most difficult case to maintain balance occurs when deleting nodes from a small-scale tree. Besides $\beta=1/(2-\alpha)$, to prove the correctness of other parameter choices, one can repeat the above process, adjusting the inequalities used accordingly.

Subsequently, Hirai and Yamamoto used machine proofs to completely determine the range of all feasible $(\alpha, \beta)$, resulting in a rather complex two-dimensional graph:

![](images/wblt-param-range.svg)

In their article, they recommend using the following strategy to maintain balance:

-   When $x > 3y$, check for imbalance;
-   When $w \le 2z$, choose the single rotation strategy; otherwise, choose the double rotation strategy.

The reason is that this is the only strategy within the feasible parameter range that can be expressed using simple integers, thereby avoiding efficiency losses caused by floating-point arithmetic. Their recommended strategy is equivalent to taking $(\alpha, \beta) = (1/4, 2/3)$. In practice, one can choose appropriate parameters based on the specific situation.

The reference implementation is as follows:

???+ example "Reference Code"
    ```cpp
    // Check whether a subtree of weight SX is too heavy
    //     in a tree of weight SX + SY.
    bool too_heavy(int sx, int sy) {
      // or sx > sy * 3;
      return sy < ALPHA * (sx + sy);
    }
    // Check if ch[x][!r] is too heavy so that a double rotation is needed.
    bool need_double_rotation(int x, bool r) {
      // or sz[ch[x][!r]] > sz[ch[x][r]] * 2;
      return sz[ch[x][!r]] > sz[x] / (2 - ALPHA);
    }

    // Balance the subtree at x;
    void balance(int& x) {
      if (sz[x] == 1) return;
      bool r = sz[ch[x][1]] > sz[ch[x][0]];
      if (!too_heavy(sz[ch[x][r]], sz[ch[x][!r]])) return;
      if (need_double_rotation(ch[x][r], r)) {
        rotate(ch[x][r], !r);
      }
      rotate(x, r);
    }
    ```

Once the balance maintenance strategy is implemented, the algorithm for merging two trees is very simple. Still assuming $x > y$, the merge strategy is as follows:

-   If the right subtree $y$ is empty, return the left subtree $x$ directly;
-   If the left and right subtrees $x$ and $y$ are already balanced, i.e., $y \ge \alpha(x+y)$, connect the two subtrees directly;
-   Otherwise, merge the right subtree $w$ of $x$ with $y$, connect the left subtree $z$ with the result of their merge, and adjust the balance of the new tree.

The reference implementation is as follows:

???+ example "Reference Code"
    ```cpp
    // Merge two subtrees.
    int merge(int x, int y) {
      if (!x || !y) return x | y;
      int a, b;
      if (too_heavy(sz[x], sz[y])) {
        std::tie(a, b) = cut(x);
        int z = join(a, merge(b, y));
        balance(z);
        return z;
      } else if (too_heavy(sz[y], sz[x])) {
        std::tie(a, b) = cut(y);
        int z = join(merge(x, a), b);
        balance(z);
        return z;
      } else {
        return join(x, y);
      }
    }
    ```

It can be proven that this maintains the balance of the merged tree, and the complexity of this operation is $O(|\log(x/y)|)$.

??? note "Proof of Balance and Complexity"
    We only need to consider the case where $y$ is too light, i.e., $y < \alpha(x+y)$. At this point, first merge $w$ and $y$, then connect $z$ and $w+y$. We need to prove that as long as the tree balance is adjusted at the root, the tree's balance can be guaranteed. Assume the left and right subtrees of $w+y$ are $c$ and $d$, and the left and right subtrees of $c$ are $a$ and $b$. Adjusting the balance at the root can be divided into three cases:
    
    ??? note "Case 1: $z$ and $w+y$ are already balanced, no further adjustment needed, i.e., $z \ge \alpha(x+y)$"
        According to the definition of balance, subtrees $z$ and $w+y$ are both balanced, and they are balanced with each other, so the entire tree is balanced.
    
    ??? note "Case 2: $z$ is too light and $c$ is not too heavy, balance can be restored by single rotation, i.e., $z < \alpha(x+y)$ and $c \le \beta(w+y)$"
        At this point, because $z$ and $w$ are balanced, but $y$ is too light relative to $x = z+w$, the weight of subtree $z$ satisfies:
        
        $$
        \alpha(1-\alpha)(x+y) <  \alpha(z+w) \le z \le \alpha(x+y) .
        $$
        
        And the weight of $c$ satisfies:
        
        $$
        \alpha(w+y) \le c \le \beta(w+y).
        $$
        
        Thus, $z$ and $c$ are balanced with each other as long as:
        
        $$
        \dfrac{\alpha}{1-\alpha}<\dfrac{1-\alpha}{\alpha}\alpha<\dfrac{c}{z}=\dfrac{w+y}{z}\dfrac{c}{w+y} < \dfrac{1-\alpha(1-\alpha)}{\alpha(1-\alpha)}\beta\le\dfrac{1-\alpha}{\alpha},
        $$
        
        This requires:
        
        $$
        \beta\le \dfrac{(1-\alpha)^2}{1-\alpha(1-\alpha)}.
        $$
        
        And $z+c$ and $d$ are balanced with each other as long as:
        
        $$
        \alpha\le (1-\beta)(1-\alpha)\le \dfrac{d}{w+y}\dfrac{w+y}{x+y}  = \dfrac{d}{x+y} < \dfrac{d}{c+d} \le 1-\alpha,
        $$
        
        This requires:
        
        $$
        \beta \le \dfrac{1-2\alpha}{1-\alpha}.
        $$
    
    ??? note "Case 3: $z$ is too light and $c$ is too heavy, balance can be restored by double rotation, i.e., $z < \alpha(x+y)$ and $c > \beta(w+y)$"
        Similar to Case 2, we have:
        
        $$
        \begin{aligned}
        \alpha(1-\alpha)(x+y) < z &\le \alpha(x+y),\\
        \beta(w+y)<c &\le (1-\alpha)(w+y),\\
        \alpha c\le a,b &\le (1-\alpha)c.
        \end{aligned}
        $$
        
        Thus, $z$ and $a$ are balanced with each other as long as:
        
        $$
        \dfrac{\alpha}{1-\alpha}\le\dfrac{1-\alpha}{\alpha}\beta\alpha\le\dfrac{a}{z} = \dfrac{w+y}{z}\dfrac{a}{c+d} < \dfrac{1-\alpha(1-\alpha)}{\alpha(1-\alpha)}(1-\alpha)^2,
        $$
        
        This requires:
        
        $$
        \beta\ge\dfrac{\alpha}{(1-\alpha)^2}.
        $$
        
        Next, $b$ and $d$ are balanced with each other as long as:
        
        $$
        \dfrac{\alpha}{1-\alpha}\le\dfrac{\beta}{1-\beta}\alpha \le \dfrac{b}{d} = \dfrac{c}{d}\dfrac{b}{c} \le \dfrac{1-\alpha}{\alpha}(1-\alpha) < \dfrac{1-\alpha}{\alpha},
        $$
        
        This requires:
        
        $$
        \beta\ge\dfrac{1}{2-\alpha}.
        $$
        
        Finally, $z+a$ and $b+d$ are balanced with each other as long as:
        
        $$
        \alpha<(1-\alpha)(1-(1-\alpha)^2)\le\frac{b+d}{x+y} = \dfrac{w+y}{x+y}\dfrac{b+d}{w+y} < (1-\alpha(1-\alpha))(1-\beta\alpha) \le 1-\alpha,
        $$
        
        This requires:
        
        $$
        \beta\ge\dfrac{\alpha}{1-\alpha+\alpha^2}.
        $$
    
    Combining the three cases, as long as:
    
    $$
    0<\alpha\le 1-\dfrac{\sqrt{2}}{2},~\dfrac{1}{2-\alpha}\le\beta\le\dfrac{1-2\alpha}{1-\alpha},
    $$
    
    it can be guaranteed that the merged tree can be adjusted to balance using the combined single and double rotation strategy. This clearly includes the parameter range given in the text.
    
    Finally, briefly explain why the complexity of this algorithm is $O(|\log(x/y)|)$. In the merge process, if $y$ is too light relative to $x$, we attempt to merge it with the right subtree of $x$. This process continues until a subtree rooted at some descendant of $x$ is balanced with $y$. Because the subtree weight decreases to no more than $(1-\alpha)$ times its original value for each level we descend, at most $\log_{\frac{1}{1-\alpha}}(x/y)$ iterations are needed to find a subtree balanced with $y$. Therefore, this merge algorithm calls the balance algorithm $O(|\log(x/y)|)$ times[^merge-complexity-cmp], making the complexity $O(|\log(x/y)|)$.
    
    Although not obvious, this argument relies on the conclusion that during the process of repeatedly taking the right subtree, $y$ will not change from being too light relative to the left subtree to being too heavy relative to it in a single iteration. This is because the weight range of a subtree that can be balanced with $y$ lies between $\alpha y/(1-\alpha)$ and $(1-\alpha)y/\alpha$. Therefore, if $y$ changes from too light to too heavy in one iteration, the weight of $x$'s subtree must have decreased to at least $\alpha^2/(1-\alpha)^2$ times its original value during that iteration. However, in a single iteration, the subtree weight can only decrease to $\alpha$ times its original value, and in the range of $\alpha$ mentioned above, $\alpha > \alpha^2/(1-\alpha)^2$. This shows that the assumed situation is impossible, and after some iteration, a case where $y$ is balanced with some subtree of $x$ must occur.

### Maintenance via Merging

Merging two subtrees refers to constructing a new tree such that the keys in the left subtree are always no greater than those in the right subtree, the set of leaves in the new tree is exactly the union of the leaves of the two subtrees, and the tree remains balanced.

To achieve this, we use the following strategy[^more-join]: (assuming $x \ge y$)

-   If the right subtree $y$ is empty, return the left subtree $x$ directly;
-   If the left and right subtrees $x$ and $y$ are already balanced, i.e., $y \ge \alpha(x+y)$, connect the two subtrees directly;
-   Otherwise, the right subtree $y$ is too light. However, if $x$'s left subtree $z$ and $w+y$ can be balanced, i.e., $z \ge \alpha(x+y)$, merge $w$ and $y$ first, then merge $z$ and $w+y$;
-   Otherwise, both $z$ and $y$ are too light. In this case, we must first merge $z$ and the left subtree $u$ of $w$, then merge the right subtree $v$ of $w$ and $y$, and finally **merge** the results of the two previous merges into a new tree.

Comparing this strategy with the aforementioned balancing strategy, we can see that the combinations of nodes in the latter two cases are similar to the results of single and double rotations in the previous balancing strategy, respectively, except that the connection of subtrees is replaced by merging.

It can be proven that when

$$
0<\alpha \le 1-\dfrac{\sqrt{2}}{2}\approx 0.292
$$

the tree obtained in this way is always balanced, and the complexity of this operation is $O(|\log(x/y)|)$. In other words, the cost of merging two trees is independent of the absolute sizes of the two trees and depends only on their relative sizes.

??? note "Proof of Balance and Complexity"
    Let $\tau(x,y)$ be the number of times we need to directly connect two subtrees when merging two subtrees with weights $x$ and $y$. Strictly speaking, we need to prove that when $0 < \alpha \le 1-\sqrt{2}/2$, there exists a constant $C > 0$ such that for any $x \ge y > 0$:
    
    $$
    \tau(x,y) \le 1+C\log^+\dfrac{\alpha x}{(1-\alpha)^2y},
    $$
    
    where $\log^+ x = \max\{0,\log x\}$; furthermore, for all $x/y \le (1-\alpha)/\alpha$, we have $\tau(x,y)=1$. In fact, the constant in the formula can be taken as
    
    $$
    C = -\dfrac{2}{\log(1-\alpha)}.
    $$
    
    This demonstrates that the complexity of the merge algorithm is $O(|\log(x/y)|)$.
    
    To prove that the tree obtained by the merge algorithm is always balanced and that the above complexity expression holds, we use induction. For all grid points $(x,y) \in \mathbf N^2_+$ in the first quadrant, we can assign the lexicographical order $(x+y, |x-y|)$, which is clearly a well-ordering on this set, allowing for induction along this order. The base case is $(x,y)=(1,1)$, where both subtrees have only one leaf node; connecting them directly results in a balanced tree, and $\tau(x,y)=1$, satisfying the formula. Now assume the induction holds up to $(x,y)$, and the conclusion holds for all points preceding $(x,y)$. This is divided into three cases:
    
    ??? note "Case 1: Trees $x$ and $y$ are balanced, i.e., $y \ge \alpha(x+y)$"
        In this case, connecting them directly results in a balanced tree, and the tree connection algorithm is called only once, so $\tau(x,y)=1$.
    
    ??? note "Case 2: Tree $y$ is too light, but $z$ is not, i.e., $y < \alpha(x+y) \le z$"
        In this case, we first merge $w$ and $y$, then merge $z$ and $w+y$, so
        
        $$
        \tau(x,y) = \tau(w,y) + \tau(z,w+y).
        $$
        
        By the inductive hypothesis, the subtree $w+y$ is already balanced. For the second merge step, it can be directly proven that $z$ and $w+y$ are balanced:
        
        $$
        \alpha \le \dfrac{z}{z+(w+y)} = \dfrac{z}{x+y} < \dfrac{z}{z+w} \le 1-\alpha.
        $$
        
        Therefore, merging $z$ and $w+y$ is actually a direct connection of two subtrees, with $\tau(z,w+y) = 1$. Thus, the final tree is also balanced.
        
        Now we estimate the size of $\tau(w,y)$. Since $y < (\alpha/(1-\alpha))x$ and $\alpha x \le w \le (1-\alpha)x$, by scaling, we have
        
        $$
        \dfrac{\alpha}{1-\alpha}<1-\alpha=\dfrac{\alpha x}{(\alpha/(1-\alpha))x}< \dfrac{w}{y} \le \dfrac{(1-\alpha)x}{y}.
        $$
        
        This shows that $w$ and $y$ are unbalanced only when $w > y$, so we have
        
        $$
        \begin{aligned}
        \tau(w,y) &\le 1+C\log^+\dfrac{\alpha w}{(1-\alpha)^2y} \le 1+C\log^+\dfrac{\alpha x}{(1-\alpha)y} \\
        &= 1 + C\log(1-\alpha) + C\log^+\dfrac{\alpha x}{(1-\alpha)^2y}.
        \end{aligned}
        $$
        
        The equality in the last step holds because $x/y > (1-\alpha)/\alpha$.
        
        Therefore, we have
        
        $$
        \tau(x,y) \le 2 + C\log(1-\alpha) + C\log^+\dfrac{\alpha x}{(1-\alpha)^2y}.
        $$
    
    ??? note "Case 3: Both trees $y$ and $z$ are too light, i.e., $y, z < \alpha(x+y)$"
        In this case, we first merge $z$ and $u$, then merge $v$ and $y$, and finally merge $z+u$ and $v+y$. Therefore,
        
        $$
        \tau(x,y) = \tau(z,u) + \tau(v,y) + \tau(z+u,v+y).
        $$
        
        Similar to the previous case, we can estimate the ratio of the weights of the two subtrees at each merge step.
        
        Since $z, y < \alpha(x+y)$, we have $w > (1-2\alpha)(x+y)$. Also, using the balance condition, we have $\alpha \le z/x, w/x, u/w, v/w \le 1-\alpha$. This implies
        
        $$
        \begin{aligned}
        \dfrac{\alpha}{1-\alpha}<\dfrac{\alpha}{1-\alpha}\frac{1}{1-\alpha}\le \dfrac{z}{u} &= \dfrac{z}{w}\dfrac{w}{u} < \dfrac{\alpha}{1-2\alpha}\dfrac{1}{\alpha} \le \dfrac{1-\alpha}{\alpha},\\
        \dfrac{\alpha}{1-\alpha}\le\alpha\dfrac{1-2\alpha}{\alpha}< \dfrac{v}{y} &= \dfrac{v}{w}\dfrac{w}{y} \le (1-\alpha)\dfrac{(1-\alpha)x}{y} = (1-\alpha)^2\dfrac{x}{y}.
        \end{aligned}
        $$
        
        For the last term, we have
        
        $$
        \dfrac{z+u}{v+y} = \dfrac{x+y}{v+y}-1 = \dfrac{x+y}{y}\dfrac{y}{v+y} - 1 < (1-\alpha)\left(\dfrac{x}{y}+1\right)-1 < (1-\alpha)\dfrac{x}{y}.
        $$
        
        Conversely, we have
        
        $$
        \dfrac{z+u}{v+y} = \dfrac{x+y}{v+y}-1 \ge \dfrac{x+y}{(1-\alpha)^2x+y}-1 > \dfrac{1}{(1-\alpha)^3+\alpha}-1 > \dfrac{\alpha}{1-\alpha}.
        $$
        
        Using these inequalities, we can show that the final tree must be balanced. Using the inductive hypothesis, we know that merging $z$ and $u$, and merging $v$ and $y$, both guarantee that the resulting trees are balanced. Moreover, the first step, merging $z$ and $u$, is actually a direct connection of two trees. For the merge of tree $z+u$ and tree $v+y$, there are two sub-cases:
        
        -   If $z+u \le v+y$, then their weight ratio is strictly greater than $\alpha/(1-\alpha)$, so they can be connected directly, and the result is balanced;
        -   Otherwise, their weight ratio must be strictly less than $x/y$, but $(z+u)+(v+y)=x+y$, so $|(z+u)-(v+y)| < |x-y|$. By the lexicographical order given earlier, this case can also apply the inductive hypothesis, and the result is balanced.
        
        Further applying the inductive hypothesis, we know:
        
        $$
        \begin{aligned}
        \tau(z,u) &= 1,\\
        \tau(v,y) &\le 1+C\log^+\dfrac{\alpha x}{y},\\
        \tau(z+u,v+y) &\le 1 + C\log^+\dfrac{\alpha x}{(1-\alpha)y}.
        \end{aligned}
        $$
        
        Adding the three inequalities directly would cause the coefficient of the logarithmic term to become $2C$, preventing the completion of the induction. Therefore, a more detailed estimate is needed here.
        
        When $\min\{v/y, (z+u)/(v+y)\} \le (1-\alpha)/\alpha$, one of $\tau(v,y)$ and $\tau(z+u, v+y)$ must be $1$, so we have
        
        $$
        \begin{aligned}
        \tau(v,y) + \tau(z+u,v+y) &\le 2 + C\log^+\dfrac{\alpha x}{(1-\alpha)y}\\
        &= 2 + C\log(1-\alpha) + C\log^+\dfrac{\alpha x}{(1-\alpha)^2y}.
        \end{aligned}
        $$
        
        Otherwise, we should have
        
        $$
        \begin{aligned}
        \tau(v,y) + \tau(z+u,v+y) 
        &\le 2 + C\log^+\dfrac{\alpha v}{(1-\alpha)^2y} + C\log^+\dfrac{\alpha(z+u)}{(1-\alpha)^2(v+y)}\\
        &= 2 + C\log\dfrac{\alpha}{(1-\alpha)^2} + C\log^+\dfrac{\alpha v(z+u)}{(1-\alpha)^2y(v+y)}.
        \end{aligned}
        $$
        
        For $0 < \alpha \le 1-\sqrt{2}/2$, we have
        
        $$
        \dfrac{\alpha}{(1-\alpha)^2} < 1-\alpha.
        $$
        
        Moreover, we have
        
        $$
        \begin{aligned}
        \dfrac{v(z+u)}{y(v+y)} &= \left(\dfrac{v+y}{y}-1\right)\left(\dfrac{x+y}{y}\dfrac{y}{v+y} - 1\right) \\
        &= \dfrac{x+y}{y} + 1 -\dfrac{x+y}{y}\dfrac{y}{v+y}-\dfrac{v+y}{y} < \dfrac{x}{y}.
        \end{aligned}
        $$
        
        This shows that for this latter case, we also have
        
        $$
        \tau(v,y) + \tau(z+u,v+y) < 2 + C\log(1-\alpha) + C\log^+\dfrac{\alpha x}{(1-\alpha)^2y}.
        $$
        
        The overall merge complexity is
        
        $$
        \tau(x,y) \le 3 + C\log(1-\alpha) + C\log^+\dfrac{\alpha x}{(1-\alpha)^2y}.
        $$
    
    Combining all cases, we have
    
    $$
    \tau(x,y) \le 3 + C\log(1-\alpha) + C\log^+\dfrac{\alpha x}{(1-\alpha)^2y}.
    $$
    
    Therefore, as long as we take $2+C\log(1-\alpha) \le 0$, the induction on complexity can be completed. An obvious choice is
    
    $$
    C = -\dfrac{2}{\log(1-\alpha)}.
    $$
    
    This constant indicates that when two trees are merged, the number of direct subtree connections will generally not exceed twice the difference in tree heights.

The reference implementation is as follows:

???+ example "Reference Code"
    ```cpp
    // Merge two subtrees.
    int merge(int x, int y) {
      if (!x || !y) return x | y;
      int a, b, c, d;
      if (too_heavy(sz[x], sz[y])) {
        std::tie(a, b) = cut(x);
        if (too_heavy(sz[b] + sz[y], sz[a])) {
          std::tie(c, d) = cut(b);
          return merge(merge(a, c), merge(d, y));
        } else {
          return merge(a, merge(b, y));
        }
      } else if (too_heavy(sz[y], sz[x])) {
        std::tie(a, b) = cut(y);
        if (too_heavy(sz[a] + sz[x], sz[b])) {
          std::tie(c, d) = cut(a);
          return merge(merge(x, c), merge(d, b));
        } else {
          return merge(merge(x, a), b);
        }
      } else {
        return join(x, y);
      }
    }
    ```

Using this merge strategy, it is also easy to maintain the balance of the tree: when it becomes unbalanced, simply merge the left and right subtrees.

???+ example "Reference Code"
    ```cpp
    // Balance the subtree at x;
    void balance(int& x) {
      if (sz[x] == 1) return;
      if (too_heavy(sz[ch[x][0]], sz[ch[x][1]]) ||
          too_heavy(sz[ch[x][1]], sz[ch[x][0]])) {
        int a, b;
        std::tie(a, b) = cut(x);
        x = merge(a, b);
      }
    }
    ```

Since the sizes of the two trees that need to be rebalanced are always nearly balanced, the complexity of maintaining balance is $O(1)$.

[^more-join]: For more details on this merge strategy, see: *Weight-Balanced Trees* by Nievergelt and Reingold (1973).

## Basic Operations of Balanced Trees

Using the functions implemented previously, WBLT can support all basic operations of a balanced tree. In this section, we discuss how to implement a balanced tree using WBLT, taking a multiset as an example.

### Building the Tree

The building operation is very similar to that of a Segment Tree. We simply recurse downwards, splitting the interval until the interval length is $1$, at which point we store the maintained information in the leaf nodes. When backtracking, we merge the information from the sub-intervals.

???+ example "Reference Code"
    ```cpp
    // Build the tree for the interval [ll, rr].
    int build(int ll, int rr) {
      if (ll == rr) return new_leaf(ll);
      int mm = (ll + rr) / 2;
      return join(build(ll, mm), build(mm + 1, rr));
    }
    ```

The time complexity is $O(n)$.

### Insertion and Deletion

For the insertion operation, we need to recurse downwards from the root until we find the leaf node with the smallest value that is greater than or equal to the element to be inserted. Then, we create two new nodes: one to store the newly inserted value, and the other as a new parent for the two leaves, replacing the position of the original smallest leaf node. Finally, we connect these two leaves to the new parent. During backtracking, we need to maintain the balance of the tree.

![](./images/wblt-insert-delete.svg)

As shown in the figure, we want to insert an element with value $4$ into the tree on the left. First, we find the leaf node with value $5$, then create a new leaf node $4$ and a non-leaf node $\text{d}$, and connect $4$ and $5$ to $\text{d}$. This results in the tree on the right.

For deletion, consider the inverse of the process above. That is, find a leaf node with a value equal to the value to be deleted, remove it and its parent node, and replace the parent's position with the parent's other child. During backtracking, we also need to maintain the balance of the tree.

The reference implementation is as follows:

???+ example "Reference Code"
    ```cpp
    // Insert v to the subtree at x.
    void insert(int& x, int v) {
      if (!x) {
        x = new_leaf(v);
      } else if (sz[x] == 1) {
        bool r = v >= val[x];
        ch[x][r] = new_leaf(v);
        ch[x][!r] = new_leaf(val[x]);
        push_up(x);
      } else {
        bool r = v > val[ch[x][0]];
        insert(ch[x][r], v);
        push_up(x);
        balance(x);
      }
    }

    // Insert v.
    void insert(int v) { insert(rt, v); }

    // Remove v from the subtree at x.
    bool remove(int& x, int v) {
      if (!x) return false;
      if (sz[x] == 1) {
        if (val[x] == v) {
          del_node(x);
          return true;
        } else {
          return false;
        }
      } else {
        bool r = v > val[ch[x][0]];
        bool succ = remove(ch[x][r], v);
        if (!ch[x][r]) {
          x = ch[x][!r];
        } else {
          push_up(x);
          balance(x);
        }
        return succ;
      }
    }

    // Remove v.
    bool remove(int v) { return remove(rt, v); }
    ```

Note the handling of empty trees. If you do not wish to handle empty trees, you can pre-insert $\infty$ elements into the tree.

The time complexity for both operations is $O(\log n)$.

### Rank Query

Since the structure of WBLT is very similar to a Segment Tree, rank queries can be performed using a method similar to binary search on a Segment Tree: if the maximum value of the left subtree is greater than or equal to the target value, jump to the left child; otherwise, jump to the right child and add the weight of the left subtree to the answer.

The reference implementation is as follows:

???+ example "Reference Code"
    ```cpp
    // Count the number of nodes less than v in the subtree at x.
    int count_less_than(int x, int v) {
      if (!x) return 0;
      int res = 0;
      while (sz[x] > 1) {
        if (val[ch[x][0]] < v) {
          res += sz[ch[x][0]];
          x = ch[x][1];
        } else {
          x = ch[x][0];
        }
      }
      return res + (val[x] < v ? 1 : 0);
    }

    // Find the rank of v.
    int find_rank(int v) { return count_less_than(rt, v) + 1; }
    ```

The time complexity is $O(\log n)$.

### Query by Rank

This also uses the idea of binary search on a Segment Tree, but here we compare the weights of the nodes.

The reference implementation is as follows:

???+ example "Reference Code"
    ```cpp
    // Find the k-th element in the subtree at x.
    // It is guaranteed that such an element exists.
    int find_kth(int x, int k) {
      while (sz[x] > 1) {
        if (sz[ch[x][0]] >= k) {
          x = ch[x][0];
        } else {
          k -= sz[ch[x][0]];
          x = ch[x][1];
        }
      }
      return val[x];
    }

    // Find the k-th element.
    int find_kth(int k) { return k > sz[rt] || k <= 0 ? -1 : find_kth(rt, k); }
    ```

The time complexity is $O(\log n)$.

### Finding Predecessor and Successor

These can be achieved by combining the two functions above.

The reference implementation is as follows:

???+ example "Reference Code"
    ```cpp
    // Find the predecessor of v.
    int find_prev(int v) { return find_kth(find_rank(v) - 1); }

    // Find the successor of v.
    int find_next(int v) { return find_kth(find_rank(v + 1)); }
    ```

If you want to implement them directly, note that nodes with the same key value may be stored in multiple leaf nodes.

### Split Operation

The split operation for WBLT is similar to that of a [Treap without rotations](./treap.md#split), where we decide whether to recurse into the left or right subtree based on subtree size or value. The difference is that WBLT needs to **merge** the split subtrees to maintain the balance of the resulting trees.

The reference implementation based on subtree size is as follows:

???+ example "Reference Code"
    ```cpp
    // Split the subtree at x.
    // The left half will have k elements.
    std::pair<int, int> split(int x, int k) {
      if (!x) return {0, 0};
      if (!k) return {0, x};
      if (k == sz[x]) return {x, 0};
      int a, b;
      std::tie(a, b) = cut(x);
      if (k <= sz[a]) {
        int ll, rr;
        std::tie(ll, rr) = split(a, k);
        return {ll, merge(rr, b)};
      } else {
        int ll, rr;
        std::tie(ll, rr) = split(b, k - sz[a]);
        return {merge(a, ll), rr};
      }
    }
    ```

The time complexity is $O(\log n)$.

??? note "Complexity Proof"
    The number of recursive levels is clearly no more than the tree height, which is $O(\log n)$. What needs to be proven is that the complexity of merging the subtrees split from the left and right sides is $O(\log n)$. Let's consider only the left subtree, as the right side is symmetric. Let the subtrees split from the left be $T_1, T_2, \dots, T_\ell$ from bottom to top, where the number of these subtrees $\ell \in O(\log n)$. The merging process can be described as starting from $T'_1 = T_1$, merging $T'_{i-1}$ with $T_i$ to obtain $T'_i$, and recursively merging all subtrees. The total complexity of merging can be expressed as:
    
    $$
    \sum_{i=2}^\ell \tau(T_i,T'_{i-1}),
    $$
    
    where $\tau(T_i, T'_{i-1})$ is the complexity of merging $T_i$ and $T'_{i-1}$.
    
    If $w(T_i) \ge w(T'_{i-1})$ always holds, then according to the complexity expression for merging two subtrees, we have:
    
    $$
    \tau(T_i,T'_{i-1}) \in O\left(\log\dfrac{w(T_i)}{w(T'_{i-1})}\right) \subseteq O\left(\log\dfrac{w(T'_i)}{w(T'_{i-1})}\right).
    $$
    
    Since the constants in these big-$O$ notations are consistent, they can be added directly, and the terms cancel out.
    
    However, it should be noted that $w(T_i) \ge w(T'_{i-1})$ does not always hold, because $T'_{i-1}$ is split from the right subtree corresponding to $T_i$ in the original tree, and this right subtree might be larger than the left subtree $T_i$. Nevertheless, even if $T'_{i-1}$ is larger than $T_i$, as part of the right subtree, the weight $w(T'_{i-1})$ will not exceed $(1-\alpha)/\alpha$ times $w(T_i)$, which means that $T'_{i-1}$ and $T_i$ must be balanced, and the complexity of merging is $O(1)$.
    
    Summarizing these two cases, the complexity of a single merge can be written as:
    
    $$
    \tau(T_i,T'_{i-1}) \in O\left(\log\dfrac{w(T'_i)}{w(T'_{i-1})}\right) + O(1).
    $$
    
    Thus, the total complexity of merging is:
    
    $$
    O\left(\sum_{i=2}^\ell\left( 1+\log\dfrac{w(T'_i)}{w(T'_{i-1})}\right) \right) \subseteq O(\ell+\log w(T'_\ell)) \subseteq O(\log n).
    $$
    
    This also shows that the total complexity of the split algorithm is $O(\log n)$.

## Reference Implementation

This article introduced how to use WBLT to perform basic balanced tree operations. Below is the [Standard Balanced Tree Template](https://loj.ac/p/104) implemented using WBLT.

??? example "Reference Code"
    ```cpp
    #include <iostream>
    #include <tuple>

    // Change here to use different strategies to balance and to merge.
    #define BALANCE_BY_ROTATING 1
    #define ROTATE_BY_JOINING 0

    constexpr int N = 2e6;
    constexpr double ALPHA = 0.292;

    int id, rt, ch[N][2], sz[N], val[N];
    int pool[N], top;

    void push_up(int x) {
      sz[x] = sz[ch[x][0]] + sz[ch[x][1]];
      val[x] = val[ch[x][1]];
    }

    // Return a new empty node.
    int new_node() {
      int x = top ? pool[--top] : ++id;
      sz[x] = val[x] = ch[x][0] = ch[x][1] = 0;
      return x;
    }

    // Release a node for later use.
    void del_node(int& x) {
      pool[top++] = x;
      x = 0;
    }

    // Return a new leaf node of value v.
    int new_leaf(int v) {
      int x = new_node();
      val[x] = v;
      sz[x] = 1;
      return x;
    }

    // Return a new node with subtrees x and y.
    int join(int x, int y) {
      int z = new_node();
      ch[z][0] = x;
      ch[z][1] = y;
      push_up(z);
      return z;
    }

    // Return subtrees of x and release x.
    auto cut(int& x) {
      int y = ch[x][0];
      int z = ch[x][1];
      del_node(x);
      return std::make_pair(y, z);
    }

    // Check whether a subtree of weight SX is too heavy
    //     in a tree of weight SX + SY.
    bool too_heavy(int sx, int sy) {
      // or sx > sy * 3;
      return sy < ALPHA * (sx + sy);
    }

    #if BALANCE_BY_ROTATING

    #if ROTATE_BY_JOINING

    // Rotate the subtree at x such that ch[x][r] is the new root.
    void rotate(int& x, bool r) {
      int a, b, c, d;
      std::tie(a, b) = cut(x);
      if (r) {
        std::tie(c, d) = cut(b);
        x = join(join(a, c), d);
      } else {
        std::tie(c, d) = cut(a);
        x = join(c, join(d, b));
      }
    }

    #else

    // Rotate the subtree at x such that ch[x][r] is the new root.
    void rotate(int& x, bool r) {
      int y = ch[x][r];
      ch[x][r] = ch[y][!r];
      ch[y][!r] = x;
      push_up(x);
      push_up(y);
      x = y;
    }

    #endif

    // Check if ch[x][!r] is too heavy so that a double rotation is needed.
    bool need_double_rotation(int x, bool r) {
      // or sz[ch[x][!r]] > sz[ch[x][r]] * 2;
      return sz[ch[x][!r]] > sz[x] / (2 - ALPHA);
    }

    // Balance the subtree at x;
    void balance(int& x) {
      if (sz[x] == 1) return;
      bool r = sz[ch[x][1]] > sz[ch[x][0]];
      if (!too_heavy(sz[ch[x][r]], sz[ch[x][!r]])) return;
      if (need_double_rotation(ch[x][r], r)) {
        rotate(ch[x][r], !r);
      }
      rotate(x, r);
    }

    // Merge two subtrees.
    int merge(int x, int y) {
      if (!x || !y) return x | y;
      int a, b;
      if (too_heavy(sz[x], sz[y])) {
        std::tie(a, b) = cut(x);
        int z = join(a, merge(b, y));
        balance(z);
        return z;
      } else if (too_heavy(sz[y], sz[x])) {
        std::tie(a, b) = cut(y);
        int z = join(merge(x, a), b);
        balance(z);
        return z;
      } else {
        return join(x, y);
      }
    }

    #else

    // Merge two subtrees.
    int merge(int x, int y) {
      if (!x || !y) return x | y;
      int a, b, c, d;
      if (too_heavy(sz[x], sz[y])) {
        std::tie(a, b) = cut(x);
        if (too_heavy(sz[b] + sz[y], sz[a])) {
          std::tie(c, d) = cut(b);
          return merge(merge(a, c), merge(d, y));
        } else {
          return merge(a, merge(b, y));
        }
      } else if (too_heavy(sz[y], sz[x])) {
        std::tie(a, b) = cut(y);
        if (too_heavy(sz[a] + sz[x], sz[b])) {
          std::tie(c, d) = cut(a);
          return merge(merge(x, c), merge(d, b));
        } else {
          return merge(merge(x, a), b);
        }
      } else {
        return join(x, y);
      }
    }

    // Balance the subtree at x;
    void balance(int& x) {
      if (sz[x] == 1) return;
      if (too_heavy(sz[ch[x][0]], sz[ch[x][1]]) ||
          too_heavy(sz[ch[x][1]], sz[ch[x][0]])) {
        int a, b;
        std::tie(a, b) = cut(x);
        x = merge(a, b);
      }
    }

    #endif

    // Insert v to the subtree at x.
    void insert(int& x, int v) {
      if (!x) {
        x = new_leaf(v);
      } else if (sz[x] == 1) {
        bool r = v >= val[x];
        ch[x][r] = new_leaf(v);
        ch[x][!r] = new_leaf(val[x]);
        push_up(x);
      } else {
        bool r = v > val[ch[x][0]];
        insert(ch[x][r], v);
        push_up(x);
        balance(x);
      }
    }

    // Insert v.
    void insert(int v) { insert(rt, v); }

    // Remove v from the subtree at x.
    bool remove(int& x, int v) {
      if (!x) return false;
      if (sz[x] == 1) {
        if (val[x] == v) {
          del_node(x);
          return true;
        } else {
          return false;
        }
      } else {
        bool r = v > val[ch[x][0]];
        bool succ = remove(ch[x][r], v);
        if (!ch[x][r]) {
          x = ch[x][!r];
        } else {
          push_up(x);
          balance(x);
        }
        return succ;
      }
    }

    // Remove v.
    bool remove(int v) { return remove(rt, v); }

    // Count the number of nodes less than v in the subtree at x.
    int count_less_than(int x, int v) {
      if (!x) return 0;
      int res = 0;
      while (sz[x] > 1) {
        if (val[ch[x][0]] < v) {
          res += sz[ch[x][0]];
          x = ch[x][1];
        } else {
          x = ch[x][0];
        }
      }
      return res + (val[x] < v ? 1 : 0);
    }

    // Find the rank of v.
    int find_rank(int v) { return count_less_than(rt, v) + 1; }

    // Find the k-th element in the subtree at x.
    // It is guaranteed that such an element exists.
    int find_kth(int x, int k) {
      while (sz[x] > 1) {
        if (sz[ch[x][0]] >= k) {
          x = ch[x][0];
        } else {
          k -= sz[ch[x][0]];
          x = ch[x][1];
        }
      }
      return val[x];
    }

    // Find the k-th element.
    int find_kth(int k) { return k > sz[rt] || k <= 0 ? -1 : find_kth(rt, k); }

    // Find the predecessor of v.
    int find_prev(int v) { return find_kth(find_rank(v) - 1); }

    // Find the successor of v.
    int find_next(int v) { return find_kth(find_rank(v + 1)); }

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

Using merge and split, one can also implement a "Literary Balanced Tree" (a balanced tree supporting range reversal). Below is the [Literary Balanced Tree Template](https://loj.ac/p/105) implemented using WBLT, which requires pushing down lazy tags when accessing nodes downwards.

??? example "Reference Code"
    ```cpp
    #include <iostream>
    #include <tuple>

    // Change here to use different strategies to balance and to merge.
    #define BALANCE_BY_ROTATING 0
    #define ROTATE_BY_JOINING 1

    constexpr int N = 2e5;
    constexpr double ALPHA = 0.292;

    int id, rt, ch[N][2], sz[N], val[N], lz[N];
    int pool[N], top;

    void push_up(int x) { sz[x] = sz[ch[x][0]] + sz[ch[x][1]]; }

    void lazy_reverse(int x) {
      if (!x) return;
      std::swap(ch[x][0], ch[x][1]);
      lz[x] ^= 1;
    }

    void push_down(int x) {
      if (lz[x]) {
        lazy_reverse(ch[x][0]);
        lazy_reverse(ch[x][1]);
        lz[x] = 0;
      }
    }

    // Return a new empty node.
    int new_node() {
      int x = top ? pool[--top] : ++id;
      sz[x] = val[x] = ch[x][0] = ch[x][1] = 0;
      return x;
    }

    // Release a node for later use.
    void del_node(int& x) {
      pool[top++] = x;
      x = 0;
    }

    // Return a new leaf node of value v.
    int new_leaf(int v) {
      int x = new_node();
      val[x] = v;
      sz[x] = 1;
      return x;
    }

    // Return a new node with subtrees x and y.
    int join(int x, int y) {
      int z = new_node();
      ch[z][0] = x;
      ch[z][1] = y;
      push_up(z);
      return z;
    }

    // Return subtrees of x and release x.
    auto cut(int& x) {
      push_down(x);
      int y = ch[x][0];
      int z = ch[x][1];
      del_node(x);
      return std::make_pair(y, z);
    }

    // Check whether a subtree of weight SX is too heavy
    //     in a tree of weight SX + SY.
    bool too_heavy(int sx, int sy) {
      // or sx > sy * 3;
      return sy < ALPHA * (sx + sy);
    }

    #if BALANCE_BY_ROTATING

    #if ROTATE_BY_JOINING

    // Rotate the subtree at x such that ch[x][r] is the new root.
    void rotate(int& x, bool r) {
      int a, b, c, d;
      std::tie(a, b) = cut(x);
      if (r) {
        std::tie(c, d) = cut(b);
        x = join(join(a, c), d);
      } else {
        std::tie(c, d) = cut(a);
        x = join(c, join(d, b));
      }
    }

    #else

    // Rotate the subtree at x such that ch[x][r] is the new root.
    void rotate(int& x, bool r) {
      int y = ch[x][r];
      ch[x][r] = ch[y][!r];
      ch[y][!r] = x;
      push_up(x);
      push_up(y);
      x = y;
    }

    #endif

    // Check if ch[x][!r] is too heavy so that a double rotation is needed.
    bool need_double_rotation(int x, bool r) {
      // or sz[ch[x][!r]] > sz[ch[x][r]] * 2;
      return sz[ch[x][!r]] > sz[x] / (2 - ALPHA);
    }

    // Balance the subtree at x;
    void balance(int& x) {
      if (sz[x] == 1) return;
      push_down(x);
      bool r = sz[ch[x][1]] > sz[ch[x][0]];
      if (!too_heavy(sz[ch[x][r]], sz[ch[x][!r]])) return;
      push_down(ch[x][r]);
      if (need_double_rotation(ch[x][r], r)) {
        push_down(ch[ch[x][r]][!r]);
        rotate(ch[x][r], !r);
      }
      rotate(x, r);
    }

    // Merge two subtrees.
    int merge(int x, int y) {
      if (!x || !y) return x | y;
      int a, b;
      if (too_heavy(sz[x], sz[y])) {
        std::tie(a, b) = cut(x);
        int z = join(a, merge(b, y));
        balance(z);
        return z;
      } else if (too_heavy(sz[y], sz[x])) {
        std::tie(a, b) = cut(y);
        int z = join(merge(x, a), b);
        balance(z);
        return z;
      } else {
        return join(x, y);
      }
    }

    #else

    // Merge two subtrees.
    int merge(int x, int y) {
      if (!x || !y) return x | y;
      int a, b, c, d;
      if (too_heavy(sz[x], sz[y])) {
        std::tie(a, b) = cut(x);
        if (too_heavy(sz[b] + sz[y], sz[a])) {
          std::tie(c, d) = cut(b);
          return merge(merge(a, c), merge(d, y));
        } else {
          return merge(a, merge(b, y));
        }
      } else if (too_heavy(sz[y], sz[x])) {
        std::tie(a, b) = cut(y);
        if (too_heavy(sz[a] + sz[x], sz[b])) {
          std::tie(c, d) = cut(a);
          return merge(merge(x, c), merge(d, b));
        } else {
          return merge(merge(x, a), b);
        }
      } else {
        return join(x, y);
      }
    }

    // Balance the subtree at x;
    void balance(int& x) {
      if (sz[x] == 1) return;
      if (too_heavy(sz[ch[x][0]], sz[ch[x][1]]) ||
          too_heavy(sz[ch[x][1]], sz[ch[x][0]])) {
        int a, b;
        std::tie(a, b) = cut(x);
        x = merge(a, b);
      }
    }

    #endif

    // Split the subtree at x.
    // The left half will have k elements.
    std::pair<int, int> split(int x, int k) {
      if (!x) return {0, 0};
      if (!k) return {0, x};
      if (k == sz[x]) return {x, 0};
      int a, b;
      std::tie(a, b) = cut(x);
      if (k <= sz[a]) {
        int ll, rr;
        std::tie(ll, rr) = split(a, k);
        return {ll, merge(rr, b)};
      } else {
        int ll, rr;
        std::tie(ll, rr) = split(b, k - sz[a]);
        return {merge(a, ll), rr};
      }
    }

    // Reverse the interval [l, r].
    void reverse(int l, int r) {
      int ll, rr;
      std::tie(rt, rr) = split(rt, r);
      std::tie(ll, rt) = split(rt, l - 1);
      lazy_reverse(rt);
      rt = merge(ll, merge(rt, rr));
    }

    // Output the subtree at x.
    void print(int x) {
      if (sz[x] == 1) {
        std::cout << val[x] << ' ';
      } else {
        push_down(x);
        print(ch[x][0]);
        print(ch[x][1]);
      }
    }

    // Output the tree.
    void print() {
      print(rt);
      std::cout << '\n';
    }

    // Build the tree for the interval [ll, rr].
    int build(int ll, int rr) {
      if (ll == rr) return new_leaf(ll);
      int mm = (ll + rr) / 2;
      return join(build(ll, mm), build(mm + 1, rr));
    }

    int main() {
      int n, m;
      std::cin >> n >> m;
      rt = build(1, n);
      for (; m; --m) {
        int l, r;
        std::cin >> l >> r;
        reverse(l, r);
      }
      print();
      return 0;
    }
    ```

Note that WBLT requires twice the space; when involving splitting and merging, one must pay attention to garbage collection and reclaim useless nodes in time, otherwise the space complexity will not be linear.

## References and Notes

-   [Weight-balanced tree - Wikipedia](https://en.wikipedia.org/wiki/Weight-balanced_tree)
-   Nievergelt, J.; Reingold, E. M. (1973). "Binary Search Trees of Bounded Balance". SIAM Journal on Computing. 2: 33–43.
-   Blum, Norbert; Mehlhorn, Kurt (1980). "On the average number of rebalancing operations in weight-balanced trees". Theoretical Computer Science. 11 (3): 303–320.
-   Hirai, Y.; Yamamoto, K. (2011). "Balancing weight-balanced trees". Journal of Functional Programming. 21 (3): 287.
-   Blelloch, Guy E.; Ferizovic, Daniel; Sun, Yihan (2016), "Just Join for Parallel Ordered Sets", Symposium on Parallel Algorithms and Architectures, Proc. of 28th ACM Symp. Parallel Algorithms and Architectures (SPAA 2016), ACM, pp. 253–264.
-   Straka, Milan. (2011). "Adams’Trees Revisited: Correctness Proof and Efficient Implementation." International Symposium on Trends in Functional Programming. Berlin, Heidelberg: Springer Berlin Heidelberg.

[^wrong-range]: The parameter range $\alpha < 1-\dfrac{\sqrt{2}}{2},~\beta=\dfrac{1-2\alpha}{1-\alpha}$ given in the original paper by Nievergelt and Reingold is incorrect. Hirai and Yamamoto's paper provides corresponding counterexamples; the problem mainly occurs in some very small trees, causing the entire inductive proof to fail. Of course, in actual competitive programming, it is difficult to construct data that can break these incorrect parameters, so in practice, it may not have much impact.

[^merge-complexity-cmp]: Because a single balancing operation is at most equivalent to connecting two subtrees, and when the last two subtrees are already balanced, it still requires calling the subtree connection algorithm once, so if calculated by the number of calls to the subtree connection algorithm, the constants of the merge operation based on balancing and the merge operation based on direct balancing are consistent.

[^more-join]: As can be seen from the later proof: in the third case, $z$ and $w+y$ are always balanced; in the fourth case, $z$ and $u$ are always balanced. They can both be connected directly without merging.
