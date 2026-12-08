This page will briefly introduce how to maintain a Binary Search Tree using a Splay tree.

## Definition

A **Splay tree**, or **splaying tree**, is a self-balancing binary search tree. It continuously rotates a specific node to the root using the **splay operation**, ensuring that the tree maintains the binary search tree property and allowing insert, search, and delete operations to be completed in $O(\log n)$ amortized time.[^degen]

The Splay tree was invented by Daniel Sleator and Robert Tarjan in 1985.

## Basic Structure and Operations

This section discusses the basic structure of a Splay tree and its core operations, among which the splay operation is the most important.

A Splay tree is a binary search tree, meaning that every node in the tree satisfies the property: values of nodes in the left subtree $<$ value of the current node $<$ values of nodes in the right subtree.

### Maintained Information

This article uses arrays to simulate pointers for implementing a Splay tree, requiring the maintenance of the following information:

|     rt     |       id       | fa\[i] | ch\[i]\[0/1] |  val\[i] |    cnt\[i]   |  sz\[i]  |
| :--------: | :------------: | :----: | :----------: | :------: | :----------: | :------: |
| Root ID    | Allocated Nodes| Parent | Child IDs    | Node Val | Value Count  | Subtree Size|

During initialization, all information can simply be set to zero.

### Auxiliary Operations

First, we define some simple auxiliary operations:

-   `dir(x)`: Determines whether node $x$ is the left or right child of its parent;
-   `push_up(x)`: Updates the information of node $x$ based on its children after its position changes.

???+ example "Implementation"
    ```cpp
    bool dir(int x) { return x == ch[fa[x]][1]; }

    void push_up(int x) { sz[x] = cnt[x] + sz[ch[x][0]] + sz[ch[x][1]]; }
    ```

### Rotation Operation

To keep the Splay tree balanced, rotation operations are required. The effect of a rotation is to move a node up by one position.

Rotations must ensure that:

-   The in-order traversal of the entire Splay tree remains unchanged (preserving the binary search tree property);
-   The maintained information of affected nodes remains correct and valid;
-   `rt` must point to the root node after the rotation.

Rotations in a Splay tree are divided into two types: left rotation and right rotation.

![](./images/splay-rotate.svg)

Observing the diagrams, if we want to move node $x$ up via rotation ($1$ for left rotation and $2$ for right rotation), the direction of the rotation is uniquely determined by whether the node is a left or right child of its parent. Therefore, when implementing the rotation operation, we only need to pass in the node $x$ that needs to be moved up.

Detailed analysis of the rotation steps (assuming the node to be moved up is $x$, taking right rotation as an example):

1.  First, record the parent $y$ of node $x$, and the parent $z$ of $y$ (which may be null), and record whether $x$ is a left or right child of $y$;
2.  Following the bottom-up order in the rotated tree, update in turn: $y$'s left child to $x$'s right child, $x$'s right child to $y$, and if $z$ is not null, $z$'s corresponding child to $x$;
3.  In the same order, update in turn: the parent of $y$'s current left child (if it exists) to $y$, $y$'s parent to $x$, and $x$'s parent to $z$;
4.  Maintain the node information from bottom to top.

???+ example "Implementation"
    ```cpp
    void rotate(int x) {
      int y = fa[x], z = fa[y];
      bool r = dir(x);
      ch[y][r] = ch[x][!r];
      ch[x][!r] = y;
      if (z) ch[z][dir(y)] = x;
      if (ch[y][r]) fa[ch[y][r]] = y;
      fa[y] = x;
      fa[x] = z;
      push_up(y);
      push_up(x);
    }
    ```

When implementing all functions, care should be taken not to modify the information of node $0$.

### Splay Operation

The Splay tree requires that every time a node $x$ is accessed, it must be forcibly rotated to the root node. This operation is also called the splay operation.

Let the newly accessed node be $x$. To perform the splay operation means to perform a series of **splay steps** on $x$. Each splay step brings $x$ closer to the root node. Define $p$ as the parent of $x$. There are three types of splay steps:

1.  **zig**: Performed when $p$ is the root node. The Splay tree rotates based on the edge between $x$ and $p$. **zig** is used to handle parity issues of depth, and is executed as the final step of a splay operation only if $x$ has an odd depth at the start of the splay operation.

    ![splay-zig](./images/splay-zig.svg)

    That is, directly rotate $x$ to the right or left (Figures 1, 2).

    ![Figure 1](./images/splay-rotate1.svg)![Figure 2](./images/splay-rotate2.svg)

2.  **zig-zig**: Performed when $p$ is not the root node and both $x$ and $p$ are right children or both are left children. The example diagram below shows the case where both $x$ and $p$ are left children. The Splay tree first rotates along the edge connecting $p$ and its parent $g$, and then rotates along the edge connecting $x$ and $p$.

    ![splay-zig-zig](./images/splay-zig-zig.svg)

    That is, first rotate $p$ to the right or left, and then rotate $x$ to the right or left (Figures 3, 4).

    ![Figure 3](./images/splay-rotate3.svg)![Figure 4](./images/splay-rotate4.svg)

3.  **zig-zag**: Performed when $p$ is not the root node and one of $x$ and $p$ is a right child while the other is a left child. The Splay tree first rotates along the edge between $p$ and $x$, and then rotates along the newly formed edge between $x$ and $g$.

    ![splay-zig-zag](./images/splay-zig-zag.svg)

    That is, rotate $x$ first left then right, or first right then left (Figures 5, 6).

    ![Figure 5](./images/splay-rotate5.svg)![Figure 6](./images/splay-rotate6.svg)

???+ tip "Tip"
    Readers are encouraged to try simulating the $6$ rotation cases by themselves to understand the basic idea of the splay operation.

Comparing the three splay steps, the key to distinguishing which operation to use is determining whether $x$ is a child of the root node, and whether $x$ and its parent are on the same side of their respective parents.

The implementation provided here allows specifying an arbitrary root node $z$ and moving any node $x$ within its subtree up to $z$:

1.  First record the parent $w$ of the root node $z$, which allows using `fa[x] == w` to check if $x$ is already located at the root;
2.  Record the current parent $y$ of $x$. If $y$ and $w$ are the same, it means $x$ has already reached the root;
3.  Otherwise, use `fa[y] == w` to determine whether $y$ is the root. If it is, perform a zig operation directly to rotate $x$; if not, use `dir(x) == dir(y)` to decide whether to use zig-zig or zig-zag, where the former rotates $y$ first then $x$, and the latter rotates $x$ twice.

???+ example "Implementation"
    ```cpp
    void splay(int& z, int x) {
      int w = fa[z];
      for (int y; (y = fa[x]) != w; rotate(x)) {
        if (fa[y] != w) rotate(dir(x) == dir(y) ? y : x);
      }
      z = x;
    }
    ```

The splay operation is the core operation of a Splay tree and the key step that guarantees its time complexity. Please make sure to perform a splay operation every time after traversing down to a node.

Additionally, the splay operation updates all node information along the path from the current node $x$ to the root node $z$ from bottom to top. It is precisely because of this that we can modify a non-root node and then bring it up to the root via a splay operation to complete the information update of the entire tree.

### Time Complexity

The complexity of performing $m$ splay operations on a Splay tree of size $n$ is $O((m+n)\log n)$, and the single amortized complexity is $O(\log n)$.

??? note "Complexity Proof Based on Potential Analysis"
    To prove this, we only need to analyze the complexity of the three operations: **zig**, **zig-zig**, and **zig-zag**. We adopt the **potential method** to deduce the amortized complexity based on potential changes. Assuming $m$ splay operations are performed on a Splay tree containing $n$ nodes, the analysis can proceed as follows:
    
    **Definitions**:
    
    1.  **Potential of a single node**: $w(x) = \log(\text{size}(x))$, where $\text{size}(x)$ represents the size of the subtree rooted at node $x$.
    2.  **Potential of the entire tree**: $\varphi = \sum w(x)$, which is the sum of potentials of all nodes in the tree. The initial potential satisfies $\varphi_0 \leq n \log n$.
    3.  **Amortized cost of the $i$-th operation**: $c_i = t_i + \varphi_i - \varphi_{i-1}$, where $t_i$ is the actual operation cost, and $\varphi_i$ and $\varphi_{i-1}$ are the potentials after and before the operation, respectively.
    
    **Properties**:
    
    1.  If $p$ is the parent of $x$, then $w(p) \geq w(x)$, meaning the potential of the parent is not less than that of the child.
    
    2.  Since the subtree size of the root node remains unchanged before and after the operation, the potential of the root node remains constant during the operation.
    
    3.  If $\text{size}(p)\ge\text{size}(x)+\text{size}(y)$, then $2w(p) - w(x) - w(y) \geq 2$.
    
    ??? note "Proof of Property 3"
        According to the AM-GM inequality, we know that
        
        $$
        \begin{aligned}
        2w(p) - w(x) - w(y) 
        &= \log\dfrac{\text{size}(p)^2}{\text{size}(x)\cdot\text{size}(y)} \\
        &\ge \log\dfrac{\left(\text{size}(x)+\text{size}(y)\right)^2}{\text{size}(x)\cdot\text{size}(y)} \\
        &\ge \log 4 \\
        &= 2.
        \end{aligned}
        $$
    
    Next, we perform potential analysis on **zig**, **zig-zig**, and **zig-zag** operations respectively. Let the potentials of node $x$ before and after the operation be $w(x)$ and $w'(x)$ respectively. The node notations are consistent with [above](#splay-operation).
    
    **zig**: According to properties 1 and 2, $w(p) = w'(x)$, and $w'(x) \geq w'(p)$. Thus, the amortized cost is
    
    $$
    \begin{aligned}
    c_i &= 1 + w'(x) + w'(p) - w(x) - w(p)\\
    &= 1 + w'(p) - w(x)\\
    &\leq 1 + w'(x) - w(x).
    \end{aligned}
    $$
    
    **zig-zig**: According to properties 1 and 2, $w(g) = w'(x)$, and $w'(x) \geq w'(p)$, $w(x) \leq w(p)$. Because
    
    $$
    \begin{aligned}
    \text{size}'(x) 
    &= 3 + \text{size}(A) + \text{size}(B) + \text{size}(C) + \text{size}(D) \\
    &> (1 + \text{size}(A) + \text{size}(B)) + (1 + \text{size}(C) + \text{size}(D)) \\
    &= \text{size}(x) + \text{size}'(g),
    \end{aligned}
    $$
    
    According to property 3, we get
    
    $$
    2 w'(x) - w(x) - w'(g) \geq 2.
    $$
    
    Thus, the amortized cost is
    
    $$
    \begin{aligned}
    c_i &= 2 + w'(x) + w'(p) + w'(g) - w(x) - w(p) - w(g) \\
    &= 2 + w'(p) + w'(g) - w(x) - w(p) \\
    &\le (2 w'(x) - w(x) - w'(g)) + w'(p) + w'(g) - w(x) - w(p) \\
    &= 2(w'(x)-w(x)) + w'(p) - w(p) \\
    &\le 3(w'(x)-w(x)).
    \end{aligned}
    $$
    
    **zig-zag**: According to properties 1 and 2, $w(g) = w'(x)$, and $w(p) \geq w(x)$. Because $\text{size}'(x)>\text{size}'(p)+\text{size}'(g)$, according to property 3, we obtain
    
    $$
    2 \cdot w'(x) - w'(g) - w'(p) \geq 2.
    $$
    
    Thus, the amortized cost is
    
    $$
    \begin{aligned}
    c_i &= 2 + w'(x) + w'(p) + w'(g) - w(x) - w(p) - w(g) \\
    &= 2 + w'(p) + w'(g) - w(x) - w(p) \\
    &\le (2w'(x) - w'(g) - w'(p)) + w'(p) + w'(g) - w(x) - w(p) \\
    &= 2w'(x) - w(x) - w(p) \\
    &\le 2(w'(x) - w(x)).
    \end{aligned}
    $$
    
    **Single Splay Operation**:
    
    Let $w^{(j)}(x)=(w^{(j-1)})'(x)$ and $w^{(0)}(x)=w(x)$. Suppose a splay operation consists of a total of $k$ splay steps, ultimately moving node $x_{1}$ up to the root node. This must pass through several **zig-zig** and **zig-zag** operations and at most one **zig** operation. The amortized cost of the first two types of operations does not exceed $3(w'(x)-w(x))$, while the amortized cost of the last operation does not exceed $3(w'(x) - w(x))+1$. Therefore, the total amortized cost does not exceed
    
    $$
    3(w^{(k)}(x_1) - w^{(0)}(x_1)) + 1 \le 3\log n + 1.
    $$
    
    Therefore, the amortized complexity of a single splay operation is $O(\log n)$. Consequently, the time complexity of insert, query, delete, and other operations based on splaying is also $O(\log n)$ amortized.
    
    **Conclusion**:
    
    After performing $m$ splay operations, the actual cost
    
    $$
    \begin{aligned}
    \sum_{i=1}^m t_i &= \sum_{i=1}^m \left(c_i + \varphi_{i-1} - \varphi_i \right) \\
    &= \sum_{i=1}^m c_i + \varphi_0 - \varphi_m \\
    &\le m(3\log n+1) + n\log n.
    \end{aligned}
    $$
    
    Therefore, the actual time complexity of $m$ splay operations is $O((m+n)\log n)$.

??? info "Why can the rebalancing operation of a Splay tree achieve $O(\log n)$ amortized complexity?"
    The naive rebalancing idea is to repeatedly rotate a node to make it rise until it becomes the root node. The problem with this naive idea is that for a chain-like tree where all child nodes are left (or right) children, it is equivalent to repeatedly performing **zig** operations. Consequently, the constant term $1$ in the amortized complexity of the **zig** operation accumulates continuously, causing the final amortized complexity to reach the $O(n)$ level. The design of the Splay tree's rebalancing operation avoids the constant accumulation in the case of consecutive **zig**s, ensuring that at most one separate **zig** operation is performed during a complete splay operation, thereby optimizing the time complexity.

## Balanced Binary Search Tree Operations

This section discusses the implementation of common operations for a balanced binary search tree based on a Splay Tree. Among them, finding elements by value or by rank is relatively important, as they can locate a specific element and splay it to the root node for subsequent processing.

As an example, this section discusses the implementation of the template problem [Normal Balanced Tree](https://loj.ac/problem/104).

### Finding by Value

As a binary search tree, the corresponding node can be found by value $v$ simply by comparing the target value $v$ with the value of the current node, and then splaying the element to the root after finding it.

If the corresponding node does not exist in the tree, record the last visited node (denoted as $y$ in the implementation) and splay $y$ to the root. At this point, the value stored in node $y$ is guaranteed to be either the largest element among all elements smaller than $v$ (i.e., the predecessor of $v$) or the smallest element among all elements greater than $v$ (i.e., the successor of $v$). This is because the search process guarantees that the left subtree always stores values smaller than $v$, while the right subtree always stores values greater than $v$.

???+ example "Implementation"
    ```cpp
    void find(int& z, int v) {
      int x = z, y = fa[x];
      for (; x && val[x] != v; x = ch[y = x][v > val[x]]);
      splay(z, x ? x : y);
    }
    ```

This implementation allows specifying any node $z$ as the root node and searching by value within its subtree.

### Accessing by Rank

Because subtree size information is maintained, a Splay Tree can also access elements by rank, i.e., finding the $k$-th smallest element in the tree.

Let $k$ be the remaining rank. The specific steps are as follows:

-   If the left subtree is non-empty and the remaining rank $k$ is no greater than the size of the left subtree, search in the left subtree;
-   Otherwise, if $k$ is no greater than the sum of the size of the left subtree and the occurrence count of the root node's weight, the root node is the one being searched for;
-   Otherwise, subtract the sum of the size of the left subtree and the occurrence count of the root node's weight from $k$, and continue searching in the right subtree;
-   Splay the finally found element to the root.

???+ example "Implementation"
    ```cpp
    void loc(int& z, int k) {
      int x = z;
      for (;;) {
        if (sz[ch[x][0]] >= k) {
          x = ch[x][0];
        } else if (sz[ch[x][0]] + cnt[x] >= k) {
          break;
        } else {
          k -= sz[ch[x][0]] + cnt[x];
          x = ch[x][1];
        }
      }
      splay(z, x);
    }
    ```

This implementation requires that the rank $k$ does not exceed the size of the tree at root $z$.

Operation $4$ in the template problem requires returning the value by rank; directly call this method and return its value.

???+ example "Implementation"
    ```cpp
    int find_kth(int k) {
      if (k > sz[rt]) return -1;
      loc(rt, k);
      return val[rt];
    }
    ```

### Merge Operation

Sometimes it is necessary to merge two Splay Trees.

Let the root nodes of the two trees be $x$ and $y$ respectively. To ensure that the result remains a binary search tree, it is required that the maximum value in tree $x$ is strictly less than the minimum value in tree $y$. This condition can usually be satisfied, because the two trees are often split from a larger subtree.

The merge operation is as follows:

-   If either $x$ or $y$ (or both) is an empty tree, directly return the root node of the non-empty tree or an empty tree;
-   Otherwise, use `loc(y, 1)` to splay the minimum value in tree $y$ to the root $y$, then set its left child (which is guaranteed to be empty at this point) to $x$, update the node information, and return node $y$.

???+ example "Implementation"
    ```cpp
    int merge(int x, int y) {
      if (!x || !y) return x | y;
      loc(y, 1);
      ch[y][0] = x;
      fa[x] = y;
      push_up(y);
      return y;
    }
    ```

The split operation is similar. Therefore, a Splay Tree can simulate the approach of [Treap without Rotations](./treap.md#treap-without-rotations-unrotated-treap) to perform various operations, including range operations. [Later](#sequence-operations) will introduce range operation processing methods that are more characteristic of Splay Trees.

### Insertion Operation

The insertion operation is relatively complex. The specific steps are as follows (assuming the inserted value is $v$):

-   Similar to the search-by-value process, traverse downwards according to $v$ to find the node storing $v$ or an empty node, recording the parent node $y$ along the way;
-   If a node $x$ storing $v$ exists, directly update its information; otherwise, create a new node $x$;
-   Perform a splay operation to move the last node $x$ to the root.

???+ example "Implementation"
    ```cpp
    void insert(int v) {
      int x = rt, y = 0;
      for (; x && val[x] != v; x = ch[y = x][v > val[x]]);
      if (x) {
        ++cnt[x];
        ++sz[x];
      } else {
        x = ++id;
        val[x] = v;
        cnt[x] = sz[x] = 1;
        fa[x] = y;
        if (y) ch[y][v > val[y]] = x;
      }
      splay(rt, x);
    }
    ```

This implementation allows directly inserting values into an empty tree. If you do not want to handle empty trees, dummy nodes can be inserted into the tree in advance.

### Deletion Operation

The deletion operation is also a relatively complex operation. The specific steps are as follows (assuming the deleted value is $v$):

-   First, find the node storing $v$ by value and splay it to the root;
-   If the node storing $v$ does not exist, return directly (the previous step has already performed the splay operation);
-   Otherwise, update the node information;
-   If the occurrence count of the root node's weight drops to zero, delete the node by merging its left and right subtrees as the new root. Note that before merging, the parent pointer of the roots of both subtrees must be updated to empty.

???+ example "Implementation"
    ```cpp
    bool remove(int v) {
      find(rt, v);
      if (!rt || val[rt] != v) return false;
      --cnt[rt];
      --sz[rt];
      if (!cnt[rt]) {
        int x = ch[rt][0];
        int y = ch[rt][1];
        fa[x] = fa[y] = 0;
        rt = merge(x, y);
      }
      return true;
    }
    ```

### Querying Rank

Directly access the node by value $v$ (and splay it to the root), then return the corresponding rank.

Note that when $v$ does not exist, the size relationship between the root returned by the `find(rt, v)` method and $v$ cannot be determined, and needs to be discussed separately.

???+ example "Implementation"
    ```cpp
    int find_rank(int v) {
      find(rt, v);
      return sz[ch[rt][0]] + (val[rt] < v ? cnt[rt] : 0) + 1;
    }
    ```

### Querying Predecessor

The predecessor is defined as the largest number strictly less than $v$. The specific steps are as follows:

-   Access the node by value $v$ (and splay it to the root);
-   If the value at the root is less than $v$, then it must be the largest one, so return it directly;
-   Otherwise, find the maximum value in the left subtree and splay it to the root.

The last step is equivalent to directly calling `loc(ch[rt][0], sz[ch[rt][0]])`, but saves unnecessary checks.

???+ example "Implementation"
    ```cpp
    int find_prev(int v) {
      find(rt, v);
      if (rt && val[rt] < v) return val[rt];
      int x = ch[rt][0];
      if (!x) return -1;
      for (; ch[x][1]; x = ch[x][1]);
      splay(rt, x);
      return val[rt];
    }
    ```

This implementation allows the predecessor to not exist, in which case it returns $-1$.

### Querying Successor

The successor is defined as the smallest number strictly greater than $v$. The query method is similar to the predecessor, except that the maximum value of the left subtree is replaced by the minimum value of the right subtree, i.e., calling `loc(ch[rt][1], 1)`.

???+ example "Implementation"
    ```cpp
    int find_next(int v) {
      find(rt, v);
      if (rt && val[rt] > v) return val[rt];
      int x = ch[rt][1];
      if (!x) return -1;
      for (; ch[x][0]; x = ch[x][0]);
      splay(rt, x);
      return val[rt];
    }
    ```

### Reference Implementation

At the end of this section, a reference implementation for the template problem [Normal Balanced Tree](https://loj.ac/problem/104) is provided.

??? example "Reference Implementation"
    ```cpp
    #include <iostream>

    constexpr int N = 2e6;
    int id, rt;
    int fa[N], val[N], cnt[N], sz[N], ch[N][2];

    bool dir(int x) { return x == ch[fa[x]][1]; }

    void push_up(int x) { sz[x] = cnt[x] + sz[ch[x][0]] + sz[ch[x][1]]; }

    void rotate(int x) {
      int y = fa[x], z = fa[y];
      bool r = dir(x);
      ch[y][r] = ch[x][!r];
      ch[x][!r] = y;
      if (z) ch[z][dir(y)] = x;
      if (ch[y][r]) fa[ch[y][r]] = y;
      fa[y] = x;
      fa[x] = z;
      push_up(y);
      push_up(x);
    }

    void splay(int& z, int x) {
      int w = fa[z];
      for (int y; (y = fa[x]) != w; rotate(x)) {
        if (fa[y] != w) rotate(dir(x) == dir(y) ? y : x);
      }
      z = x;
    }

    void find(int& z, int v) {
      int x = z, y = fa[x];
      for (; x && val[x] != v; x = ch[y = x][v > val[x]]);
      splay(z, x ? x : y);
    }

    void loc(int& z, int k) {
      int x = z;
      for (;;) {
        if (sz[ch[x][0]] >= k) {
          x = ch[x][0];
        } else if (sz[ch[x][0]] + cnt[x] >= k) {
          break;
        } else {
          k -= sz[ch[x][0]] + cnt[x];
          x = ch[x][1];
        }
      }
      splay(z, x);
    }

    int merge(int x, int y) {
      if (!x || !y) return x | y;
      loc(y, 1);
      ch[y][0] = x;
      fa[x] = y;
      push_up(y);
      return y;
    }

    void insert(int v) {
      int x = rt, y = 0;
      for (; x && val[x] != v; x = ch[y = x][v > val[x]]);
      if (x) {
        ++cnt[x];
        ++sz[x];
      } else {
        x = ++id;
        val[x] = v;
        cnt[x] = sz[x] = 1;
        fa[x] = y;
        if (y) ch[y][v > val[y]] = x;
      }
      splay(rt, x);
    }

    bool remove(int v) {
      find(rt, v);
      if (!rt || val[rt] != v) return false;
      --cnt[rt];
      --sz[rt];
      if (!cnt[rt]) {
        int x = ch[rt][0];
        int y = ch[rt][1];
        fa[x] = fa[y] = 0;
        rt = merge(x, y);
      }
      return true;
    }

    int find_rank(int v) {
      find(rt, v);
      return sz[ch[rt][0]] + (val[rt] < v ? cnt[rt] : 0) + 1;
    }

    int find_kth(int k) {
      if (k > sz[rt]) return -1;
      loc(rt, k);
      return val[rt];
    }

    int find_prev(int v) {
      find(rt, v);
      if (rt && val[rt] < v) return val[rt];
      int x = ch[rt][0];
      if (!x) return -1;
      for (; ch[x][1]; x = ch[x][1]);
      splay(rt, x);
      return val[rt];
    }

    int find_next(int v) {
      find(rt, v);
      if (rt && val[rt] > v) return val[rt];
      int x = ch[rt][1];
      if (!x) return -1;
      for (; ch[x][0]; x = ch[x][0]);
      splay(rt, x);
      return val[rt];
    }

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

## Sequence Operations

Splay Trees can also be applied to sequences to maintain range information. Compared with Segment Trees, Splay Trees have a larger constant factor, but they support more complex sequence operations, such as range reversal. As mentioned above, Splay Trees also support split and merge operations, and thus can simulate [Treap without Rotations](./treap.md#treap-without-rotations-unrotated-treap) to perform range operations, which will not be discussed extensively here. This section mainly discusses the implementation of range operations based on the splay operation.

A Splay Tree built from a sequence has the following properties:

-   The in-order traversal of the Splay Tree is equivalent to the traversal of the original sequence from left to right;
-   A node on the Splay Tree represents an element in the original sequence;
-   A subtree on the Splay Tree represents a contiguous subsegment (range) of the original sequence.

Because of the splay operation, the Splay subtree representing a certain range can be quickly extracted.

As an example, this section discusses the implementation of the template problem [Literary Balanced Tree](https://loj.ac/problem/105).

### Building a Tree from a Sequence

Before performing operations, the Splay Tree needs to be built from the given sequence. According to the characteristics of the Splay Tree, it can be built directly into a chain with only left children. The time complexity is $O(n)$.

???+ example "Reference Implementation"
    ```cpp
    void build(int n) {
      for (int i = 1; i <= n + 2; ++i) {
        ++id;
        ch[id][0] = rt;
        if (rt) fa[rt] = id;
        rt = id;
        val[id] = i - 1;
      }
      splay(rt, 1);
    }
    ```

The final splay operation updates node information from bottom to top. To facilitate subsequent range operations, two sentinel nodes are added to the left and right sides of the sequence.

### Range Reversal

Taking range reversal as an example, the method of range operations can be understood (let the range be $[L, R]$):

-   First, splay node $L-1$ to the root node, and then in its right subtree, splay node $R+1$ to the root of the right subtree;
-   At this point, let $x$ be the left child of the right child of the root node; then the subtree rooted at $x$ corresponds to the range $[L, R]$;
-   Perform operations on the range $[L, R]$ at $x$ and attach a lazy tag;
-   Push down the lazy tag at $x$ once, and then use the splay operation to splay $x$ to the root.

The operation required in the first step is the "accessing by rank" from the previous balanced tree operations, because the index of an element is its rank. Since it involves the management of lazy tags, its implementation is slightly different from above.

???+ example "Reference Implementation"
    ```cpp
    void reverse(int l, int r) {
      loc(rt, l);
      loc(ch[rt][1], r - l + 2);
      int x = ch[ch[rt][1]][0];
      lazy_reverse(x);
      push_down(x);
      splay(rt, x);
    }
    ```

The splay operation in the last step is not meant to guarantee correctness of the time complexity, but rather to update node information. Because the splay operation involves the left and right children of node $x$, it is necessary to push down the tag at node $x$ once beforehand. Of course, solely for the range reversal operation, the reversal of a subsegment does not affect ancestor nodes, so omitting this step is also correct. The implementation here keeps these two lines to illustrate the general operational method under general circumstances.

### Lazy Tag Management

First, helper functions `lazy_reverse(x)` and `push_down(x)` are required. The former swaps the left and right children and updates the lazy tag; the latter pushes down the tag.

???+ example "Reference Implementation"
    ```cpp
    void lazy_reverse(int x) {
      std::swap(ch[x][0], ch[x][1]);
      lz[x] ^= 1;
    }

    void push_down(int x) {
      if (lz[x]) {
        if (ch[x][0]) lazy_reverse(ch[x][0]);
        if (ch[x][1]) lazy_reverse(ch[x][1]);
        lz[x] = 0;
      }
    }
    ```

Then, you only need to push down tags when passing through nodes downwards. The operations required by the template problem are relatively simple, and only the operation of finding by rank (i.e., `loc`) involves visiting nodes downwards. Note that you need to push down tags **before** the function visits a new node each time.

???+ example "Reference Implementation"
    ```cpp
    void loc(int& z, int k) {
      int x = z;
      for (push_down(x); sz[ch[x][0]] != k - 1; push_down(x)) {
        if (sz[ch[x][0]] >= k) {
          x = ch[x][0];
        } else {
          k -= sz[ch[x][0]] + 1;
          x = ch[x][1];
        }
      }
      splay(z, x);
    }
    ```

Since all lazy tags along the path have already been removed when visiting nodes downwards, there is no need to handle lazy tags again when the splay operation moves nodes upwards. However, nodes that have just undergone range operations need to be handled with care: they are also on the splay path, yet may possess tags that have not yet been pushed down; these must be pushed down first before performing the splay operation, as shown above.

### Reference Implementation

At the end of this section, a reference implementation for the template problem [Artistic Balanced Tree](https://loj.ac/problem/105) is provided.

??? example "Reference Implementation"
    ```cpp
    #include <iostream>

    constexpr int N = 2e6;
    int id, rt;
    int fa[N], val[N], sz[N], lz[N], ch[N][2];

    bool dir(int x) { return x == ch[fa[x]][1]; }

    void push_up(int x) { sz[x] = 1 + sz[ch[x][0]] + sz[ch[x][1]]; }

    void lazy_reverse(int x) {
      std::swap(ch[x][0], ch[x][1]);
      lz[x] ^= 1;
    }

    void push_down(int x) {
      if (lz[x]) {
        if (ch[x][0]) lazy_reverse(ch[x][0]);
        if (ch[x][1]) lazy_reverse(ch[x][1]);
        lz[x] = 0;
      }
    }

    void rotate(int x) {
      int y = fa[x], z = fa[y];
      bool r = dir(x);
      ch[y][r] = ch[x][!r];
      ch[x][!r] = y;
      if (z) ch[z][dir(y)] = x;
      if (ch[y][r]) fa[ch[y][r]] = y;
      fa[y] = x;
      fa[x] = z;
      push_up(y);
      push_up(x);
    }

    void splay(int& z, int x) {
      int w = fa[z];
      for (int y; (y = fa[x]) != w; rotate(x)) {
        if (fa[y] != w) rotate(dir(x) == dir(y) ? y : x);
      }
      z = x;
    }

    void loc(int& z, int k) {
      int x = z;
      for (push_down(x); sz[ch[x][0]] != k - 1; push_down(x)) {
        if (sz[ch[x][0]] >= k) {
          x = ch[x][0];
        } else {
          k -= sz[ch[x][0]] + 1;
          x = ch[x][1];
        }
      }
      splay(z, x);
    }

    void build(int n) {
      for (int i = 1; i <= n + 2; ++i) {
        ++id;
        ch[id][0] = rt;
        if (rt) fa[rt] = id;
        rt = id;
        val[id] = i - 1;
      }
      splay(rt, 1);
    }

    void reverse(int l, int r) {
      loc(rt, l);
      loc(ch[rt][1], r - l + 2);
      int x = ch[ch[rt][1]][0];
      lazy_reverse(x);
      push_down(x);
      splay(rt, x);
    }

    void print(int x) {
      if (!x) return;
      push_down(x);
      print(ch[x][0]);
      std::cout << val[x] << ' ';
      print(ch[x][1]);
    }

    void print() {
      loc(rt, 1);
      loc(ch[rt][1], sz[rt] - 1);
      print(ch[ch[rt][1]][0]);
    }

    int main() {
      int n, m;
      std::cin >> n >> m;
      build(n);
      for (; m; --m) {
        int l, r;
        std::cin >> l >> r;
        reverse(l, r);
      }
      print();
      return 0;
    }
    ```

## Practice Problems

These problems are straightforward applications of Splay trees maintaining Binary Search Trees:

-   [Template: Ordinary Balanced Tree](https://loj.ac/problem/104)
-   [Template: Artistic Balanced Tree](https://loj.ac/problem/105)
-   [HNOI2002: Turnover Statistics](https://loj.ac/problem/10143)
-   [HNOI2004: Pet Adoption Center](https://loj.ac/problem/10144)

Splay trees also appear in more complex application scenarios:

-   [Cerc2007: Robotic Sort](https://www.luogu.com.cn/problem/P4402)
-   [HNOI2011: Bracket Repair / JSOI2011: Bracket Sequence](https://www.luogu.com.cn/problem/P3215)
-   [Two-Dimensional Balanced Tree (Nested Trees)](https://loj.ac/problem/106)
-   [BZOJ 2827: All Birds Fly Away](https://hydro.ac/p/bzoj-P2827)
-   [Lydsy 1706 Monthly Contest: K-th Value Query](https://hydro.ac/p/bzoj-P4923)
-   [POJ 3580: SuperMemo](http://poj.org/problem?id=3580)

## References and Notes

Parts of this article are adapted from the algocode algorithm blog. Special thanks!

[^degen]: Splay trees only guarantee an amortized time complexity of $O(\log n)$. They do not maintain the balance conditions of AVL trees or Red-Black trees, and may even degenerate into a linked list after a series of operations. Therefore, the worst-case time complexity for a single operation is $O(n)$.
