## Overview

Link/Cut Tree is a data structure used to solve **dynamic tree problems**.

Link/Cut Tree is also known as Link-Cut Tree, or LCT for short. Note that it is not called a "dynamic tree"; rather, "dynamic trees" refer to a general class of problems.

Splay Tree is the foundation of LCT, but the Splay Tree used in LCT differs slightly in details from a standard Splay Tree (with some extensions).

## Problem Introduction

Maintain a tree and support the following operations:

-   Modify the edge weights on the path between two points.
-   Query the sum of edge weights on the path between two points.
-   Modify the subtree weights of a given point.
-   Query the sum of subtree weights of a given point.

This is a standard problem for Heavy-Light Decomposition (HLD).

Now, suppose we add one more operation:

-   Disconnect and connect some edges, ensuring that the graph remains a tree.

We are required to answer these queries online.

This becomes a dynamic tree problem, which can be solved using an LCT.

## Dynamic Tree Problems

Maintain a **forest**, supporting the deletion of an edge and the insertion of an edge, while ensuring that the structure remains a forest after each addition and deletion. We need to maintain certain information about this forest.

Typical operations include checking the connectivity of two points, querying path weight sums between two points, connecting two points, cutting an edge, and modifying information.

### Reviewing Heavy-Light Decomposition from the Perspective of Lct

-   Decompose the entire tree based on subtree sizes and re-label the vertices.
-   We find that after re-labeling, the tree forms continuous intervals of chains, which can be manipulated using a Segment Tree for range operations.

### Moving Towards Dynamic Tree Problems

The HLD described above uses subtree size as the partitioning condition. Can we redefine a type of decomposition to make it more suitable for dynamic tree problems?

Consider what kinds of chains are needed for dynamic tree problems.

To dynamically maintain a forest, we hope to be able to specify chains arbitrarily to facilitate problem-solving.

## Solid-Head Decomposition (Solid-Light Decomposition)

For a vertex and the edges connecting it to all its children, we choose one edge ourselves for decomposition. We call the chosen edge a **solid edge** and the other edges **light edges**. For a solid edge, we call the child it connects to a **solid child**. A chain composed of solid edges is similarly called a **solid chain**. Please remember the most important reason we choose solid-light decomposition: it is chosen by us, flexible and mutable. It is precisely because of this flexibility and mutability that we use a Splay Tree to maintain these solid chains.

## LCT

We can simply understand LCT as using several Splay Trees to maintain a dynamic solid-light decomposition of the tree, aiming to implement range operations on dynamic trees. For each solid chain, we build a Splay Tree to maintain the information of the entire chain interval.

## Auxiliary Tree

Let's first examine some properties of the auxiliary tree, and then understand its specific structure through a diagram.

In this article, you can think of a collection of Splay Trees as forming an auxiliary tree, where each auxiliary tree maintains a single tree, and a collection of auxiliary trees forms an LCT, which maintains the entire forest.

1.  An auxiliary tree is composed of multiple Splay Trees, where each Splay Tree maintains a path in the original tree. The vertex sequence obtained by an in-order traversal of this Splay Tree corresponds to a path in the original tree from "top to bottom" (from ancestor to descendant).
2.  Each vertex in the original tree corresponds one-to-one to a Splay node in the auxiliary tree.
3.  The individual Splay Trees within the auxiliary tree are not independent. The parent pointer of the root node of each Splay Tree should normally be null, but in an LCT, the parent pointer of the root node of each Splay Tree points to the parent of **this chain** in the original tree (i.e., the parent of the topmost vertex of the chain). This type of parent link differs from a conventional Splay parent link in that the child recognizes the parent, but the parent does not recognize the child, corresponding to a **light edge** in the original tree. Therefore, each connected component has exactly one vertex whose parent pointer is null.
4.  From the above properties, the auxiliary tree uniquely determines the original tree under all circumstances, so all operations only need to maintain the auxiliary tree.

Now we have an original tree, as shown in the figure below. (Bold edges are solid edges, dashed edges are light edges.)

![tree](images/lct-atree-1.svg)

Based on the definition just given, the structure of the auxiliary tree is shown below.

![auxtree](images/lct-atree-2.svg)

### Considering the Structural Relationship Between the Original Tree and the Auxiliary Tree

-   Solid chains in the original tree: vertices are all contained within a single Splay Tree in the auxiliary tree.
-   Light chains in the original tree: in the auxiliary tree, the Father pointer of the Splay Tree containing the child points to the parent, but neither of the parent's two children points back to the child.
-   Note: The root of the original tree is not necessarily equal to the root of the auxiliary tree.
-   The Father pointer in the original tree is not equal to the Father pointer in the auxiliary tree.
-   An auxiliary tree can undergo arbitrary root changes as long as the properties of the auxiliary tree and the Splay Tree are satisfied.
-   Solid-light chain transformations can be easily accomplished on the auxiliary tree, which implements the dynamic maintenance of tree-path decompositions.

### Variable Declarations Used Below

-   `ch[N][2]` Left and right children
-   `f[N]` Parent pointer
-   `sum[N]` Path weight sum
-   `val[N]` Vertex weight
-   `tag[N]` Flip tag (for path reversal)
-   `laz[N]` Weight lazy tag
-   `siz[N]` Subtree size in the auxiliary tree
-   Other\_Vars

### Function Declarations

#### General Data Structure Functions (Literal Meanings)

1.  `PushUp(x)`
2.  `PushDown(x)`

#### Splay Tree Functions

Below are the functions used in the Splay Tree. For details, refer to [Splay Tree](./splay.md).

1.  `Get(x)` Get whether $x$ is the left or right child of its parent.
2.  `Splay(x)` Rotate $x$ to the **root of the current Splay Tree** by combining with Rotate operations.
3.  `Rotate(x)` Rotate $x$ upwards by one level.

#### New Operations

1.  `Access(x)` Put all vertices from the root to $x$ into a single solid chain, making the path from the root to $x$ a solid path and placing them in the same Splay Tree. **Only this operation must be implemented; other operations are implemented as needed by the problem.**
2.  `IsRoot(x)` Determine whether $x$ is the root of the auxiliary tree it belongs to.
3.  `Update(x)` Recursively `PushDown` and update information from top to bottom after an `Access` operation.
4.  `MakeRoot(x)` Make vertex $x$ the root of the tree it belongs to.
5.  `Link(x, y)` Add an edge between points $x$ and $y$.
6.  `Cut(x, y)` Delete the edge between points $x$ and $y$.
7.  `Find(x)` Find the root node ID of the tree containing $x$.
8.  `Fix(x, v)` Modify the weight of vertex $x$ to $v$.
9.  `Split(x, y)` Extract the path between $x$ and $y$ to facilitate range operations.

### Macro Definitions

-   `#define ls ch[p][0]`
-   `#define rs ch[p][1]`

## Function Explanations

### `PushUp()`

```cpp
void PushUp(int p) {
  // maintain other variables
  siz[p] = siz[ls] + siz[rs] + 1;
}
```

### `PushDown()`

```cpp
void PushDown(int p) {
  if (tag[p] != std_tag) {
    // pushdown the tag
    tag[p] = std_tag;
  }
}
```

### `Splay() && Rotate()`

Here, `Splay()` and `Rotate()` differ slightly in implementation from standard Splay Trees.

```cpp
#define Get(x) (ch[f[x]][1] == x)

void Rotate(int x) {
  int y = f[x], z = f[y], k = Get(x);
  if (!isRoot(y)) ch[z][ch[z][1] == y] = x;
  // The above statement must be written first; ordinary Splay does not need it because of isRoot (explained later)
  ch[y][k] = ch[x][!k], f[ch[x][!k]] = y;
  ch[x][!k] = y, f[y] = x, f[x] = z;
  PushUp(y), PushUp(x);
}

void Splay(int x) {
  Update(
      x);  // You will see it soon. Before Splay, you must PushDown all nodes on the path that the rotation will pass through
  for (int fa; fa = f[x], !isRoot(x); Rotate(x)) {
    if (!isRoot(fa)) Rotate(Get(fa) == Get(x) ? fa : x);
  }
}
```

The above functions can be reviewed in [Splay Tree](./splay.md).

Below are the functions unique to LCT.

### `isRoot()`

```cpp
// As mentioned earlier, LCT has the property that if a child is not a solid child, its parent cannot find it
// Therefore, when a node is neither its parent's left nor right child, it is the root of the current Splay
#define isRoot(x) (ch[f[x]][0] != x && ch[f[x]][1] != x)
```

### `Access()`

```cpp
// Access is the core operation of LCT
// Imagine we want to solve for a path, and this path happens to be our current Splay,
// Just call its information directly. Let's look at the code first, then examine the process with diagrams
int Access(int x) {
  int p;
  for (p = 0; x; p = x, x = f[x]) {
    Splay(x), ch[x][1] = p, PushUp(x);
  }
  return p;
}
```

-   We have a tree like this, where solid lines are solid edges and dashed lines are light edges.

    ![initial tree](images/lct-access-1.svg)

-   Its auxiliary tree might look like this (different construction methods may lead to different LCT structures).

    ![initial auxtree](images/lct-access-2.svg)

-   Now we want to perform `Access(N)`, turning all edges on the path from $A$ to $N$ into solid edges and pulling them into a single Splay.

    ![access tree](images/lct-access-3.svg)

-   The implementation method is to update the Splay step-by-step from bottom to top.

-   First, we rotate $N$ to the root of the current Splay.

-   To maintain the properties of the auxiliary tree (AuxTree), the original solid edge from $N$ to $O$ must be changed into a light edge.

-   Due to the property that a child recognizes its parent but the parent does not recognize its child, we can unilaterally change $N$'s right child to `NULL`.

-   Thus, the original AuxTree changes from the figure below to the figure further below.

    ![step 1 auxtree](images/lct-access-4.svg)

-   Next, we rotate $N$'s parent pointer $I$ to the root of $I$'s Splay Tree.

-   The original solid edge $I$—$K$ must be removed. At this point, we make $I$'s right child point to $N$, obtaining a Splay like $I$—$L$.

    ![step 2 auxtree](images/lct-access-5.svg)

-   Next, following the operational steps just described, since $I$'s Father points to $H$, we rotate $H$ to the root of its Splay Tree, and then set $H$'s right son (`rs`) to $I$.

-   The resulting tree is as follows.

    ![step 3 auxtree](images/lct-access-6.svg)

-   Similarly, we `Splay(A)` and make $A$'s right child point to $H$.

-   Thus, we obtain such an AuxTree. We find that the entire path from $A$ to $N$ is now in the same Splay.

    ![step final auxtree](images/lct-access-7.svg)

```cpp
// Review the code
int Access(int x) {
  int p;
  for (p = 0; x; p = x, x = f[x]) {
    Splay(x), ch[x][1] = p, PushUp(x);
  }
  return p;
}
```

We find that `Access()` is actually quite simple, consisting of only the following four steps:

1.  Rotate the current node to the root.
2.  Change its right child to the previous node.
3.  Update the information of the current node.
4.  Move the current node to its parent and continue the operation.

The Access implementation provided here also has a return value. This return value is equivalent to the ID of the light edge's parent node during the last solid-light chain transformation. This value has two meanings:

-   When two consecutive Access operations are performed, the return value of the second Access operation equals the LCA of these two nodes.
-   It represents the root of the Splay Tree containing the chain from $x$ to the root. This node must have already been rotated to the root node, and its parent must be null.

### `Update()`

```cpp
// Just pushDown layer by layer from top to bottom
void Update(int p) {
  if (!isRoot(p)) Update(f[p]);
  pushDown(p);
}
```

### `makeRoot()`

-   The importance of `Make_Root()` is no less than that of `Access()`. When maintaining path information, situations where the path depth cannot strictly increase will inevitably arise. According to the properties of the AuxTree, such paths cannot appear within a single Splay.
-   In this case, we need to use `Make_Root()`.
-   The role of `Make_Root()` is to make the specified node the root of the original tree. Let's consider how to implement this operation.
-   Let the return value of `Access(x)` be $y$. Then the path from $x$ to the current root forms a Splay precisely, and the root of this Splay is $y$.
-   Consider representing the tree as a directed graph, assigning a direction to each edge representing the direction from child to parent. It is easy to find that changing the root is equivalent to reversing all edges on the path from $x$ to the root (think carefully about this).
-   Therefore, we just need to reverse the path from $x$ to the current root.
-   Since $y$ is the root of the Splay representing the path from $x$ to the current root, we can simply perform a range reversal on the Splay rooted at $y$.

```cpp
void makeRoot(int p) {
  p = Access(p);
  swap(ch[p][0], ch[p][1]);
  tag[p] ^= 1;
}
```

### `Link()`

-   Linking two points is actually very simple: first `Make_Root(x)`, and then set the parent of $x$ to $y$. Obviously, this operation definitely cannot happen within the same tree, so remember to check that first.

```cpp
void Link(int x, int p) {
  makeRoot(x);
  splay(x);
  f[x] = p;
}
```

### `Split()`

-   The meaning of the `Split` operation is very simple: it extracts a Splay that maintains the path from $x$ to $y$.
-   First `MakeRoot(x)`, then `Access(y)`. If you want $y$ to be the root, then `Splay(y)`.
-   In addition, these three Split operations can directly extract the required path into the subtree of $y$, allowing other operations to be performed.

### `Cut()`

-   There are two cases for `Cut`: guaranteed to be valid and not necessarily guaranteed to be valid.
-   If it is guaranteed to be valid, directly `Split(x, y)`. At this time $y$ is the root, and $x$ must be its child, so disconnect them bidirectionally. Just like this:

```cpp
void Cut(int x, int p) { makeRoot(x), Access(p), Splay(p), ls = f[x] = 0; }
```

If it is not guaranteed to be valid, we need to determine whether the edge exists. Here we choose to use a `map` to store them, but there is a method that utilizes properties:

To delete an edge, the following three conditions must be met:

1.  $x$ and $y$ are connected.
2.  There are no other chains on the path between $x$ and $y$.
3.  $x$ has no right child.

To summarize, the above three sentences mean only one thing: there is an edge between $x$ and $y$.

The specific implementation is left as an exercise for everyone. Determining connectivity requires using the `Find` operation introduced later, and a little thought and analysis of the structure for the other two points will tell you how to determine them.

### `Find()`

-   `Find()` searches for the root of the **original tree** where $x$ resides. Please do not confuse the original tree root with the auxiliary tree root. After `Access(p)`, then `Splay(p)`. This way the root will be the one with the minimum depth in the tree; just keep walking to the left child and `PushDown` along the way.
-   Keep walking until there is no left child, which is very simple.
-   Note that after each query, the node corresponding to the query answer needs to be `Splay`ed up to ensure the time complexity.

```cpp
int Find(int p) {
  Access(p);
  Splay(p);
  pushDown(p);
  while (ls) p = ls, pushDown(p);
  Splay(p);
  return p;
}
```

### Notes

-   Before performing operations, always think about whether `PushUp` or `PushDown` is needed. Due to the extreme flexibility of LCT, missing a single `PushDown` or `PushUp` can cause modifications to be applied to nodes that shouldn't be changed!
-   The `Rotate` of LCT is slightly different from that of Splay; `if (z)` must be placed first.
-   The `Splay` operation in LCT is simply rotating to the root; there is no operation to rotate to someone's child because it is not needed.

## Time Complexity

Most operations in LCT are based on `Access`, and the time complexity of the remaining operations is constant. Therefore, we only need to analyze the time complexity of the `Access` operation.

Among them, the time complexity of `Access` mainly comes from multiple splay operations and the traversal of virtual edges in the path. Next, we analyze the time complexity of these two parts respectively.

1.  splay

    -   Define $w(x) = \log size(x)$, where $size(x)$ denotes the total number of all virtual and solid edges in the subtree rooted at $x$.

    -   Define the potential function $\Phi = \sum_{x \in T} w(x)$, where $T$ denotes the set of all nodes.

    As easily known from the analysis of [Time Complexity of Splay](./splay.md#time-complexity), the amortized time complexity of the splay operation is $O(\log n)$.

2.  Accessing virtual edges

    Referring to [Heavy-Light Decomposition](../graph/hld.md#heavy-light-decomposition), define two types of virtual edges:

    -   **Heavy virtual edge**: A virtual edge from node $v$ to its parent, where $size(v) > \frac{1}{2} size(parent(v))$.

    -   **Light virtual edge**: A virtual edge from node $v$ to its parent, where $size(v) \leq \frac{1}{2} size(parent(v))$.

    For the processing of virtual edges, potential analysis can be used. Define the potential function $\Phi$ as the total number of heavy virtual edges, and define the amortized cost $c_i = t_i + \Delta \Phi_i$, where $t_i$ is the actual operation cost and $\Delta \Phi_i$ is the change in potential.

    -   After traversing a heavy virtual edge, the heavy virtual edge is converted into a solid edge. This operation decreases the potential by $1$ because it optimizes the tree structure by strengthening important connections. Since its actual operation cost is $O(1)$, it offsets the increase in potential and thus does not increase the amortized cost. All amortized costs are concentrated on the processing of light virtual edges.

    -   Each `Access` operation traverses at most $O(\log n)$ light virtual edges, thus consuming at most $O(\log n)$ actual operation cost, transforming into $O(\log n)$ heavy virtual edges, meaning the potential increases at the cost of $O(\log n)$.

    Thus, the final amortized complexity of accessing virtual edges is the sum of the actual operation cost and the potential change, which is $O(\log n)$.

In summary, the time complexity of the `Access` operation in LCT is the sum of the complexities of splay and virtual edge access. Therefore, the final amortized complexity is $O(\log n)$. That is, for an LCT with $n$ nodes, performing $m$ `Access` operations has a time complexity of $O(n \log n + m \log n)$. Consequently, the amortized complexity of operations based on `Access` such as `Cut`, `Link`, and `Findroot` is also $O(\log n)$.

## Practice Problems

-   [「BZOJ 3282」Tree](https://hydro.ac/p/bzoj-P3282)
-   [「HNOI2010」Bouncing Sheep](https://www.luogu.com.cn/problem/P3203)

## Maintaining Tree Chain Information

Through the `Split(x,y)` operation, LCT can extract the path from point $x$ to point $y$ on the tree into a Splay rooted at $y$. The modification and statistics of tree chain information are transformed into operations on a balanced binary search tree, which gives LCT an advantage in maintaining tree chain information. In addition, binary searching on tree chains implemented with the help of LCT is one $O(\log n)$ factor faster than Heavy-Light Decomposition.

???+ note "Example Problem [「National Training Team」Tree II](https://www.luogu.com.cn/problem/P1501)"
    Given a tree with $n$ nodes, the initial weight of each node is $1$. There are $q$ operations, and each operation is one of the following four types:
    
    1.  `- u1 v1 u2 v2`: Delete the edge between $n$ nodes $u_1,v_1$, and connect $u_2,v_2$. It is guaranteed that the operation is valid and that it remains a tree after connecting.
    2.  `+ u v c`: Add $c$ to the weights of all points on the path between $u$ and $v$ on the tree.
    3.  `* u v c`: Multiply the weights of all points on the path between $u$ and $v$ on the tree by $c$.
    4.  `/ u v`: Output the sum of the point weights on the path between $u$ and $v$ on the tree modulo $51061$.
    
        $1\le n,q\le 10^5,0\le c\le 10^4$
    
        The `-` operation can be directly done via `Cut(u1,v1),Link(u2,v2)`.

When modifying the path between two points $u,v$ on the tree, first `Split(u,v)`.

This problem requires executing subtree addition, subtree multiplication, and subtree sum queries on the auxiliary tree. Therefore, in addition to the subtree reversal tag needed by a general LCT, we also need to maintain subtree addition tags and subtree multiplication tags. The method of processing tags is the same as in Splay.

When applying and pushing down addition tags, the change in the subtree weight sum is related to the number of nodes in the subtree, so we also need to maintain the subtree size `siz`.

When pushing down tags, attention must be paid to the order: push down multiplication tags first, then addition tags. Subtree reversal and subtree addition/multiplication tags do not conflict.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    using namespace std;
    constexpr long long MAXN = 100010;
    constexpr long long mod = 51061;
    long long n, q, u, v, c;
    char op;
    
    struct Splay {
      long long ch[MAXN][2], fa[MAXN], siz[MAXN], val[MAXN], sum[MAXN], rev[MAXN],
          add[MAXN], mul[MAXN];
    
      void clear(long long x) {
        ch[x][0] = ch[x][1] = fa[x] = siz[x] = val[x] = sum[x] = rev[x] = add[x] =
            0;
        mul[x] = 1;
      }
    
      long long getch(long long x) { return (ch[fa[x]][1] == x); }
    
      long long isroot(long long x) {
        clear(0);
        return ch[fa[x]][0] != x && ch[fa[x]][1] != x;
      }
    
      void maintain(long long x) {
        clear(0);
        siz[x] = (siz[ch[x][0]] + 1 + siz[ch[x][1]]) % mod;
        sum[x] = (sum[ch[x][0]] + val[x] + sum[ch[x][1]]) % mod;
      }
    
      void pushdown(long long x) {
        clear(0);
        if (mul[x] != 1) {
          if (ch[x][0])
            mul[ch[x][0]] = (mul[x] * mul[ch[x][0]]) % mod,
            val[ch[x][0]] = (val[ch[x][0]] * mul[x]) % mod,
            sum[ch[x][0]] = (sum[ch[x][0]] * mul[x]) % mod,
            add[ch[x][0]] = (add[ch[x][0]] * mul[x]) % mod;
          if (ch[x][1])
            mul[ch[x][1]] = (mul[x] * mul[ch[x][1]]) % mod,
            val[ch[x][1]] = (val[ch[x][1]] * mul[x]) % mod,
            sum[ch[x][1]] = (sum[ch[x][1]] * mul[x]) % mod,
            add[ch[x][1]] = (add[ch[x][1]] * mul[x]) % mod;
          mul[x] = 1;
        }
        if (add[x]) {
          if (ch[x][0])
            add[ch[x][0]] = (add[ch[x][0]] + add[x]) % mod,
            val[ch[x][0]] = (val[ch[x][0]] + add[x]) % mod,
            sum[ch[x][0]] = (sum[ch[x][0]] + add[x] * siz[ch[x][0]] % mod) % mod;
          if (ch[x][1])
            add[ch[x][1]] = (add[ch[x][1]] + add[x]) % mod,
            val[ch[x][1]] = (val[ch[x][1]] + add[x]) % mod,
            sum[ch[x][1]] = (sum[ch[x][1]] + add[x] * siz[ch[x][1]] % mod) % mod;
          add[x] = 0;
        }
        if (rev[x]) {
          if (ch[x][0]) rev[ch[x][0]] ^= 1, swap(ch[ch[x][0]][0], ch[ch[x][0]][1]);
          if (ch[x][1]) rev[ch[x][1]] ^= 1, swap(ch[ch[x][1]][0], ch[ch[x][1]][1]);
          rev[x] = 0;
        }
      }
    
      void update(long long x) {
        if (!isroot(x)) update(fa[x]);
        pushdown(x);
      }
    
      void print(long long x) {
        if (!x) return;
        pushdown(x);
        print(ch[x][0]);
        printf("%lld ", x);
        print(ch[x][1]);
      }
    
      void rotate(long long x) {
        long long y = fa[x], z = fa[y], chx = getch(x), chy = getch(y);
        fa[x] = z;
        if (!isroot(y)) ch[z][chy] = x;
        ch[y][chx] = ch[x][chx ^ 1];
        fa[ch[x][chx ^ 1]] = y;
        ch[x][chx ^ 1] = y;
        fa[y] = x;
        maintain(y);
        maintain(x);
        maintain(z);
      }
    
      void splay(long long x) {
        update(x);
        for (long long f = fa[x]; f = fa[x], !isroot(x); rotate(x))
          if (!isroot(f)) rotate(getch(x) == getch(f) ? f : x);
      }
    
      void access(long long x) {
        for (long long f = 0; x; f = x, x = fa[x])
          splay(x), ch[x][1] = f, maintain(x);
      }
    
      void makeroot(long long x) {
        access(x);
        splay(x);
        swap(ch[x][0], ch[x][1]);
        rev[x] ^= 1;
      }
    
      long long find(long long x) {
        access(x);
        splay(x);
        while (ch[x][0]) x = ch[x][0];
        splay(x);
        return x;
      }
    } st;
    
    main() {
      scanf("%lld%lld", &n, &q);
      for (long long i = 1; i <= n; i++) st.val[i] = 1, st.maintain(i);
      for (long long i = 1; i < n; i++) {
        scanf("%lld%lld", &u, &v);
        if (st.find(u) != st.find(v)) st.makeroot(u), st.fa[u] = v;
      }
      while (q--) {
        scanf(" %c%lld%lld", &op, &u, &v);
        if (op == '+') {
          scanf("%lld", &c);
          st.makeroot(u), st.access(v), st.splay(v);
          st.val[v] = (st.val[v] + c) % mod;
          st.sum[v] = (st.sum[v] + st.siz[v] * c % mod) % mod;
          st.add[v] = (st.add[v] + c) % mod;
        }
        if (op == '-') {
          st.makeroot(u);
          st.access(v);
          st.splay(v);
          if (st.ch[v][0] == u && !st.ch[u][1]) st.ch[v][0] = st.fa[u] = 0;
          scanf("%lld%lld", &u, &v);
          if (st.find(u) != st.find(v)) st.makeroot(u), st.fa[u] = v;
        }
        if (op == '*') {
          scanf("%lld", &c);
          st.makeroot(u), st.access(v), st.splay(v);
          st.val[v] = st.val[v] * c % mod;
          st.sum[v] = st.sum[v] * c % mod;
          st.mul[v] = st.mul[v] * c % mod;
        }
        if (op == '/')
          st.makeroot(u), st.access(v), st.splay(v), printf("%lld\n", st.sum[v]);
      }
      return 0;
    }
    ```

### Practice Problems

-   [Luogu P3690 [Template] Link Cut Tree (Dynamic Tree)](https://www.luogu.com.cn/problem/P3690)
-   [SDOI 2011 Coloring](https://www.luogu.com.cn/problem/P2486)
-   [SHOI 2014 Trigeminal Tree](https://loj.ac/problem/2187)

## Maintaining Connectivity

### Checking Connectivity

With the help of the `Find()` function in LCT, we can determine whether two points in a dynamic forest are connected. If `Find(x) == Find(y)` holds, it indicates that points $x$ and $y$ are in the same tree and are connected.

???+ note "Example Problem [SDOI 2008] Cave Exploration"
    Initially, there are $n$ isolated points and $m$ operations. Each operation is one of the following:
    
    1.  `Connect u v`: Add an edge between points $u$ and $v$.
    2.  `Destroy u v`: Remove the edge between points $u$ and $v$. It is guaranteed that such an edge exists beforehand.
    3.  `Query u v`: Query whether points $u$ and $v$ are connected.
    
    It is guaranteed that the graph remains a forest at any moment.
    
    $n \le 10^4, m \le 2 \times 10^5$
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <cstdio>
        #include <cstring>
        using namespace std;
        constexpr int MAXN = 10010;
        
        struct Splay {
          int ch[MAXN][2], fa[MAXN], tag[MAXN];
        
          void clear(int x) { ch[x][0] = ch[x][1] = fa[x] = tag[x] = 0; }
        
          int getch(int x) { return ch[fa[x]][1] == x; }
        
          int isroot(int x) { return ch[fa[x]][0] != x && ch[fa[x]][1] != x; }
        
          void pushdown(int x) {
            if (tag[x]) {
              if (ch[x][0]) swap(ch[ch[x][0]][0], ch[ch[x][0]][1]), tag[ch[x][0]] ^= 1;
              if (ch[x][1]) swap(ch[ch[x][1]][0], ch[ch[x][1]][1]), tag[ch[x][1]] ^= 1;
              tag[x] = 0;
            }
          }
        
          void update(int x) {
            if (!isroot(x)) update(fa[x]);
            pushdown(x);
          }
        
          void rotate(int x) {
            int y = fa[x], z = fa[y], chx = getch(x), chy = getch(y);
            fa[x] = z;
            if (!isroot(y)) ch[z][chy] = x;
            ch[y][chx] = ch[x][chx ^ 1];
            fa[ch[x][chx ^ 1]] = y;
            ch[x][chx ^ 1] = y;
            fa[y] = x;
          }
        
          void splay(int x) {
            update(x);
            for (int f = fa[x]; f = fa[x], !isroot(x); rotate(x))
              if (!isroot(f)) rotate(getch(x) == getch(f) ? f : x);
          }
        
          void access(int x) {
            for (int f = 0; x; f = x, x = fa[x]) splay(x), ch[x][1] = f;
          }
        
          void makeroot(int x) {
            access(x);
            splay(x);
            swap(ch[x][0], ch[x][1]);
            tag[x] ^= 1;
          }
        
          int find(int x) {
            access(x);
            splay(x);
            while (ch[x][0]) x = ch[x][0];
            splay(x);
            return x;
          }
        } st;
        
        int n, q, x, y;
        char op[MAXN];
        
        int main() {
          scanf("%d%d", &n, &q);
          while (q--) {
            scanf("%s%d%d", op, &x, &y);
            if (op[0] == 'Q') {
              if (st.find(x) == st.find(y))
                printf("Yes\n");
              else
                printf("No\n");
            }
            if (op[0] == 'C')
              if (st.find(x) != st.find(y)) st.makeroot(x), st.fa[x] = y;
            if (op[0] == 'D') {
              st.makeroot(x);
              st.access(y);
              st.splay(y);
              if (st.ch[y][0] == x && !st.ch[x][1]) st.ch[y][0] = st.fa[x] = 0;
            }
          }
          return 0;
        }
        ```

### Maintaining Edge-Biconnected Components

If we are required to contract edge-biconnected components into single vertices, and each time an edge is added, if the two endpoints on the tree are already connected, all points along this path will be contracted into a single vertex.

???+ note "Example Problem [AHOI 2005] Route Planning"
    Given $n$ vertices, initially with $m$ undirected edges, and $q$ operations. Each operation is one of the following:
    
    1.  `0 u v`: Remove the edge between $u$ and $v$. It is guaranteed that such an edge exists at this moment.
    2.  `1 u v`: Query the number of edges that all possible paths between points $u$ and $v$ must pass through at this moment.
    
    It is guaranteed that the graph remains connected at all times.
    
    $1 < n < 3 \times 10^4, 1 < m < 10^5, 0 \le q \le 4 \times 10^4$

We can find that the number of edges that must be passed by all possible paths between points $u$ and $v$ is equal to the number of nodes on the path between the vertex containing $u$ and the vertex containing $v$ after contracting all edge-biconnected components, minus $1$.

Since the edge deletion operations in the problem are inconvenient to handle directly, we can process them offline in reverse order, changing edge deletions into edge additions.

When adding an edge, if the two endpoints were originally disconnected, we connect the two points on the LCT; otherwise, we extract the path between these two points on the LCT before adding the edge, traverse this subtree on the auxiliary tree (which is equivalent to traversing the path), merge these points, and use DSU (Disjoint Set Union) to maintain the merged information.

Replace the original path on the tree with the representative element of the merged DSU set. Note that for each subsequent operation, we must first find the representative element of the operation point in the DSU and then perform the operation on it.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    #include <map>
    using namespace std;
    constexpr int MAXN = 200010;
    int f[MAXN];
    
    int findp(int x) { return f[x] ? f[x] = findp(f[x]) : x; }
    
    void merge(int x, int y) {
      x = findp(x);
      y = findp(y);
      if (x != y) f[x] = y;
    }
    
    struct Splay {
      int ch[MAXN][2], fa[MAXN], tag[MAXN], siz[MAXN];
    
      void clear(int x) { ch[x][0] = ch[x][1] = fa[x] = tag[x] = siz[x] = 0; }
    
      int getch(int x) { return ch[findp(fa[x])][1] == x; }
    
      int isroot(int x) {
        return ch[findp(fa[x])][0] != x && ch[findp(fa[x])][1] != x;
      }
    
      void maintain(int x) {
        clear(0);
        if (x) siz[x] = siz[ch[x][0]] + 1 + siz[ch[x][1]];
      }
    
      void pushdown(int x) {
        if (tag[x]) {
          if (ch[x][0]) tag[ch[x][0]] ^= 1, swap(ch[ch[x][0]][0], ch[ch[x][0]][1]);
          if (ch[x][1]) tag[ch[x][1]] ^= 1, swap(ch[ch[x][1]][0], ch[ch[x][1]][1]);
          tag[x] = 0;
        }
      }
    
      void print(int x) {
        if (!x) return;
        pushdown(x);
        print(ch[x][0]);
        printf("%d ", x);
        print(ch[x][1]);
      }
    
      void update(int x) {
        if (!isroot(x)) update(findp(fa[x]));
        pushdown(x);
      }
    
      void rotate(int x) {
        x = findp(x);
        int y = findp(fa[x]), z = findp(fa[y]), chx = getch(x), chy = getch(y);
        fa[x] = z;
        if (!isroot(y)) ch[z][chy] = x;
        ch[y][chx] = ch[x][chx ^ 1];
        fa[ch[x][chx ^ 1]] = y;
        ch[x][chx ^ 1] = y;
        fa[y] = x;
        maintain(y);
        maintain(x);
        if (z) maintain(z);
      }
    
      void splay(int x) {
        x = findp(x);
        update(x);
        for (int f = findp(fa[x]); f = findp(fa[x]), !isroot(x); rotate(x))
          if (!isroot(f)) rotate(getch(x) == getch(f) ? f : x);
      }
    
      void access(int x) {
        for (int f = 0; x; f = x, x = findp(fa[x]))
          splay(x), ch[x][1] = f, maintain(x);
      }
    
      void makeroot(int x) {
        x = findp(x);
        access(x);
        splay(x);
        tag[x] ^= 1;
        swap(ch[x][0], ch[x][1]);
      }
    
      int find(int x) {
        x = findp(x);
        access(x);
        splay(x);
        while (ch[x][0]) x = ch[x][0];
        splay(x);
        return x;
      }
    
      void dfs(int x) {
        pushdown(x);
        if (ch[x][0]) dfs(ch[x][0]), merge(ch[x][0], x);
        if (ch[x][1]) dfs(ch[x][1]), merge(ch[x][1], x);
      }
    } st;
    
    int n, m, q, x, y, cur, ans[MAXN];
    
    struct oper {
      int op, a, b;
    } s[MAXN];
    
    map<pair<int, int>, int> mp;
    
    int main() {
      scanf("%d%d", &n, &m);
      for (int i = 1; i <= n; i++) st.maintain(i);
      for (int i = 1; i <= m; i++)
        scanf("%d%d", &x, &y), mp[{x, y}] = mp[{y, x}] = 1;
      while (scanf("%d", &s[++q].op)) {
        if (s[q].op == -1) {
          q--;
          break;
        }
        scanf("%d%d", &s[q].a, &s[q].b);
        if (!s[q].op) mp[{s[q].a, s[q].b}] = mp[{s[q].b, s[q].a}] = 0;
      }
      reverse(s + 1, s + q + 1);
      for (map<pair<int, int>, int>::iterator it = mp.begin(); it != mp.end(); it++)
        if (it->second) {
          mp[{it->first.second, it->first.first}] = 0;
          x = findp(it->first.first);
          y = findp(it->first.second);
          if (st.find(x) != st.find(y))
            st.makeroot(x), st.fa[x] = y;
          else {
            if (x == y) continue;
            st.makeroot(x);
            st.access(y);
            st.splay(y);
            st.dfs(y);
            int t = findp(y);
            st.fa[t] = findp(st.fa[y]);
            st.ch[t][0] = st.ch[t][1] = 0;
            st.maintain(t);
          }
        }
      for (int i = 1; i <= q; i++) {
        if (s[i].op == 0) {
          x = findp(s[i].a);
          y = findp(s[i].b);
          st.makeroot(x);
          st.access(y);
          st.splay(y);
          st.dfs(y);
          int t = findp(y);
          st.fa[t] = st.fa[y];
          st.ch[t][0] = st.ch[t][1] = 0;
          st.maintain(t);
        }
        if (s[i].op == 1) {
          x = findp(s[i].a);
          y = findp(s[i].b);
          st.makeroot(x);
          st.access(y);
          st.splay(y);
          ans[++cur] = st.siz[y] - 1;
        }
      }
      for (int i = cur; i >= 1; i--) printf("%d\n", ans[i]);
      return 0;
    }
    ```

### Practice Problems

-   [Luogu P3950 Tribal Conflict](https://www.luogu.com.cn/problem/P3950)
-   [BZOJ 4998 Planet Alliance](https://hydro.ac/p/bzoj-P4998)
-   [BZOJ 2959 Long Run](https://hydro.ac/p/bzoj-P2959)

## Maintaining Edge Weights

LCT cannot directly handle edge weights. In this case, we need to create a corresponding node for each edge to easily query chain edge information. Using this technique, we can dynamically maintain a spanning tree.

???+ note "Example Problem [Luogu P4234 Minimum Difference Spanning Tree](https://www.luogu.com.cn/problem/P4234)"
    Given an undirected weighted graph with $n$ vertices and $m$ edges, find a spanning tree that minimizes the difference between its maximum edge weight and minimum edge weight, and output this difference.
    
    The data guarantees that at least one spanning tree exists.
    
    $1 \le n \le 5 \le 10^4, 1 \le m \le 2 \times 10^5, 1 \le w_i \le 10^4$

Sort the edges in ascending order of their weights. When iterating over the rightmost chosen edge to obtain the optimal solution, we need to maximize the weight of the minimum edge.

Add edges in order. If the two endpoints to be connected are already connected, delete the edge with the minimum weight on the path between these two points. If the entire graph has already formed a spanning tree, update the answer using the current edge weight minus the minimum edge weight. The minimum edge weight can be updated using the two-pointer technique.

Since there is no fixed parent-child relationship in LCT, edge weights cannot be stored as vertex weights directly.

To record the information of edges on a tree chain, we can use **edge splitting**. Create a corresponding node for each edge, and connect edges from this node to its two endpoints. The original edge addition and deletion operations both become two operations.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    #include <set>
    using namespace std;
    constexpr int MAXN = 5000010;
    
    struct Splay {
      int ch[MAXN][2], fa[MAXN], tag[MAXN], val[MAXN], minn[MAXN];
    
      void clear(int x) {
        ch[x][0] = ch[x][1] = fa[x] = tag[x] = val[x] = minn[x] = 0;
      }
    
      int getch(int x) { return ch[fa[x]][1] == x; }
    
      int isroot(int x) { return ch[fa[x]][0] != x && ch[fa[x]][1] != x; }
    
      void maintain(int x) {
        if (!x) return;
        minn[x] = x;
        if (ch[x][0]) {
          if (val[minn[ch[x][0]]] < val[minn[x]]) minn[x] = minn[ch[x][0]];
        }
        if (ch[x][1]) {
          if (val[minn[ch[x][1]]] < val[minn[x]]) minn[x] = minn[ch[x][1]];
        }
      }
    
      void pushdown(int x) {
        if (tag[x]) {
          if (ch[x][0]) tag[ch[x][0]] ^= 1, swap(ch[ch[x][0]][0], ch[ch[x][0]][1]);
          if (ch[x][1]) tag[ch[x][1]] ^= 1, swap(ch[ch[x][1]][0], ch[ch[x][1]][1]);
          tag[x] = 0;
        }
      }
    
      void update(int x) {
        if (!isroot(x)) update(fa[x]);
        pushdown(x);
      }
    
      void print(int x) {
        if (!x) return;
        pushdown(x);
        print(ch[x][0]);
        printf("%d ", x);
        print(ch[x][1]);
      }
    
      void rotate(int x) {
        int y = fa[x], z = fa[y], chx = getch(x), chy = getch(y);
        fa[x] = z;
        if (!isroot(y)) ch[z][chy] = x;
        ch[y][chx] = ch[x][chx ^ 1];
        fa[ch[x][chx ^ 1]] = y;
        ch[x][chx ^ 1] = y;
        fa[y] = x;
        maintain(y);
        maintain(x);
        if (z) maintain(z);
      }
    
      void splay(int x) {
        update(x);
        for (int f = fa[x]; f = fa[x], !isroot(x); rotate(x))
          if (!isroot(f)) rotate(getch(x) == getch(f) ? f : x);
      }
    
      void access(int x) {
        for (int f = 0; x; f = x, x = fa[x]) splay(x), ch[x][1] = f, maintain(x);
      }
    
      void makeroot(int x) {
        access(x);
        splay(x);
        tag[x] ^= 1;
        swap(ch[x][0], ch[x][1]);
      }
    
      int find(int x) {
        access(x);
        splay(x);
        while (ch[x][0]) x = ch[x][0];
        splay(x);
        return x;
      }
    
      void link(int x, int y) {
        makeroot(x);
        fa[x] = y;
      }
    
      void cut(int x, int y) {
        makeroot(x);
        access(y);
        splay(y);
        ch[y][0] = fa[x] = 0;
        maintain(y);
      }
    } st;
    
    constexpr int inf = 2e9 + 1;
    int n, m, ans, nww, x, y;
    
    struct Edge {
      int u, v, w;
    
      bool operator<(Edge x) const { return w < x.w; };
    } s[MAXN];
    
    multiset<int> mp;
    
    int main() {
      scanf("%d%d", &n, &m);
      for (int i = 1; i <= n; i++) st.val[i] = inf, st.maintain(i);
      for (int i = 1; i <= m; i++) scanf("%d%d%d", &s[i].u, &s[i].v, &s[i].w);
      sort(s + 1, s + m + 1);
      for (int i = 1; i <= m; i++) st.val[n + i] = s[i].w, st.maintain(n + i);
      for (int i = 1; i <= m; i++) {
        x = s[i].u;
        y = s[i].v;
        if (x == y) continue;
        if (st.find(x) != st.find(y)) {
          nww++;
          st.link(x, n + i);
          st.link(n + i, y);
          mp.insert(s[i].w);
          if (nww == n - 1) ans = s[i].w - (*(mp.begin()++));
        } else {
          st.makeroot(x);
          st.access(y);
          st.splay(y);
          int t = st.minn[y] - n;
          st.cut(s[t].u, t + n);
          st.cut(t + n, s[t].v);
          mp.erase(mp.find(s[t].w));
          st.link(x, n + i);
          st.link(n + i, y);
          mp.insert(s[i].w);
          if (nww == n - 1) ans = min(ans, s[i].w - (*(mp.begin()++)));
        }
      }
      printf("%d\n", ans);
      return 0;
    }
    ```

### Practice Problems

-   [WC 2006 Director of Water Bureau](https://www.luogu.com.cn/problem/P4172)
-   [BJWC 2010 Strictly Second Minimum Spanning Tree](https://www.luogu.com.cn/problem/P4180)
-   [NOI 2014 Magic Forest](https://uoj.ac/problem/3)

## Maintaining Subtree Information

LCT is not good at maintaining subtree information. By aggregating the information of all virtual subtrees of a node, we can obtain the information of the entire tree.

???+ note "Example Problem [BJOI 2014] Grand Fusion"
    Given $n$ nodes and $q$ operations, each operation is in one of the following formats:
    
    1.  `A x y`: Add an edge between nodes $x$ and $y$.
    2.  `Q x y`: Given an existing edge $(x,y)$, find the number of simple paths that contain the edge $(x,y)$.
    
    It is guaranteed that at the any moment, the graph is a forest.
    
    $1 \le n, q, x, y \le 10^5$

Let us consider another phrasing for query `Q`. We find that the answer is equal to the product of the number of nodes on the $x$-side and the $y$-side of edge $(x,y)$, which is the number of nodes in the trees containing $x$ and $y$ respectively after disconnecting edge $(x,y)$. To eliminate the effect of edge disconnection, we reconnect edge $(x,y)$ after the query.

The operations in the problem include both edge additions and deletions, and guarantee that the graph is always a forest, which naturally brings LCT to mind for maintenance. However, in this problem, LCT maintains subtree sizes, unlike our usual impression of maintaining chain information. Moreover, LCT's construction is **"recognizing the parent but not the child"**, which makes it inconvenient to directly aggregate subtree information. What should we do?

The method is to aggregate the contributions of the subtrees represented by all virtual children of a node $x$ (i.e., nodes whose parent is $x$, but are not included as $x$'s left or right children in the Splay).

Define $siz2[x]$ as the number of nodes in the subtrees represented by all virtual children of node $x$, and $siz[x]$ as the total number of nodes in the subtree rooted at node $x$.

Unlike our previous method of maintaining the number of subtree nodes in a Splay, when calculating the number of nodes in the subtree of node $x$, we must also add $siz2[x]$, i.e.,

```cpp
void maintain(int x) {
  clear(0);
  if (x) siz[x] = siz[ch[x][0]] + 1 + siz[ch[x][1]] + siz2[x];
}
```

Furthermore, whenever we **modify the shape of the Splay** (i.e., change the left or right child pointers of a node in the Splay), we need to update the value of $siz2[x]$ in a timely manner.

In the `Rotate()` and `Splay()` operations, we only change the relative positions of nodes within the Splay and do not alter the virtual/real status of any edges, so $siz2[x]$ does not need to be modified here.

In the `access` operation, after each splay is completed, the right child of the newly splayed node changes. That is, the virtual/real status of the edge between this node and its old right child, as well as between this node and its new right child, changes. We need to add the contribution of the subtree that newly becomes a virtual edge and subtract the contribution of the subtree that just became a real edge. The code is as follows:

```cpp
void access(int x) {
  for (int f = 0; x; f = x, x = fa[x])
    splay(x), siz2[x] += siz[ch[x][1]] - siz[f], ch[x][1] = f, maintain(x);
}
```

In the `MakeRoot()` and `Find()` operations, we only call previous functions or traverse edges on the Splay, so no modifications are needed.

When connecting two points, we modify the parent of a node. We need to add the subtree size contribution of the new child node to the parent node's $siz2$ value.

```cpp
st.makeroot(x);
st.makeroot(y);
st.fa[x] = y;
st.siz2[y] += st.siz[x];
```

When disconnecting an edge, we simply delete a real edge on the Splay, and the `Maintain` operation will handle this information, so no extra changes are needed.

The above details cover code modifications. Finally, let's summarize the requirements and methods for LCT to maintain subtree information:

1.  The maintained information must have **subtractivity**, such as subtree node counts or subtree weight sums. However, it cannot directly maintain subtree maximums/minimums because turning a virtual edge into a real edge requires excluding the original virtual edge's contribution.
2.  Create an auxiliary value to store the contribution of virtual subtrees. Add it to the current node's answer during aggregation, and maintain it promptly when the virtual/real status of edges changes.
3.  The rest of the implementation is identical to a standard LCT, but when querying subtree information, ensure the node is treated as the root.
4.  If the maintained information lacks subtractivity (e.g., maintaining range extrema), you can maintain a balanced binary search tree for each node to store the extrema within its virtual subtrees.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    using namespace std;
    constexpr int MAXN = 100010;
    using ll = long long;
    
    struct Splay {
      int ch[MAXN][2], fa[MAXN], siz[MAXN], siz2[MAXN], tag[MAXN];
    
      void clear(int x) {
        ch[x][0] = ch[x][1] = fa[x] = siz[x] = siz2[x] = tag[x] = 0;
      }
    
      int getch(int x) { return ch[fa[x]][1] == x; }
    
      int isroot(int x) { return ch[fa[x]][0] != x && ch[fa[x]][1] != x; }
    
      void maintain(int x) {
        clear(0);
        if (x) siz[x] = siz[ch[x][0]] + 1 + siz[ch[x][1]] + siz2[x];
      }
    
      void pushdown(int x) {
        if (tag[x]) {
          if (ch[x][0]) swap(ch[ch[x][0]][0], ch[ch[x][0]][1]), tag[ch[x][0]] ^= 1;
          if (ch[x][1]) swap(ch[ch[x][1]][0], ch[ch[x][1]][1]), tag[ch[x][1]] ^= 1;
          tag[x] = 0;
        }
      }
    
      void update(int x) {
        if (!isroot(x)) update(fa[x]);
        pushdown(x);
      }
    
      void rotate(int x) {
        int y = fa[x], z = fa[y], chx = getch(x), chy = getch(y);
        fa[x] = z;
        if (!isroot(y)) ch[z][chy] = x;
        ch[y][chx] = ch[x][chx ^ 1];
        fa[ch[x][chx ^ 1]] = y;
        ch[x][chx ^ 1] = y;
        fa[y] = x;
        maintain(y);
        maintain(x);
        maintain(z);
      }
    
      void splay(int x) {
        update(x);
        for (int f = fa[x]; f = fa[x], !isroot(x); rotate(x))
          if (!isroot(f)) rotate(getch(x) == getch(f) ? f : x);
      }
    
      void access(int x) {
        for (int f = 0; x; f = x, x = fa[x])
          splay(x), siz2[x] += siz[ch[x][1]] - siz[f], ch[x][1] = f, maintain(x);
      }
    
      void makeroot(int x) {
        access(x);
        splay(x);
        swap(ch[x][0], ch[x][1]);
        tag[x] ^= 1;
      }
    
      int find(int x) {
        access(x);
        splay(x);
        while (ch[x][0]) x = ch[x][0];
        splay(x);
        return x;
      }
    } st;
    
    int n, q, x, y;
    char op;
    
    int main() {
      scanf("%d%d", &n, &q);
      while (q--) {
        scanf(" %c%d%d", &op, &x, &y);
        if (op == 'A') {
          st.makeroot(x);
          st.makeroot(y);
          st.fa[x] = y;
          st.siz2[y] += st.siz[x];
        }
        if (op == 'Q') {
          st.makeroot(x);
          st.access(y);
          st.splay(y);
          st.ch[y][0] = st.fa[x] = 0;
          st.maintain(x);
          st.makeroot(x);
          st.makeroot(y);
          printf("%lld\n", (ll)(st.siz[x] * st.siz[y]));
          st.makeroot(x);
          st.makeroot(y);
          st.fa[x] = y;
          st.siz2[y] += st.siz[x];
        }
      }
      return 0;
    }
    ```

### Practice Problems

-   [Luogu P4299 Capital](https://www.luogu.com.cn/problem/P4299)
-   [SPOJ QTREE5 - Query on a tree V](https://www.spoj.com/problems/QTREE5)
