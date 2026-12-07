author: F7487

## Self-Adjusting Top Tree

### Overview

Self-Adjusting Top Tree (SATT) is a data structure for maintaining a fully dynamic forest, proposed by Tarjan and Werneck in their 2005 paper *Self-Adjusting Top Trees*. It is based on the theory of Top Trees.

SATT can perform operations such as path modification/query, subtree modification/query, and non-local searches on any tree within a forest.

Splay Trees are the foundation of SATT, but the Splay Trees used in SATT differ from standard Splay Trees in their details (they incorporate several extensions).

### Problem Introduction

Maintain a forest that supports the following operations:

-   Delete or add an edge, ensuring the structure remains a forest after each operation.
-   Modify the weight of a simple path on a tree.
-   Modify the weight of a subtree rooted at a specific node.
-   Query the sum of weights along a simple path on a tree.
-   Query the sum of weights of a subtree rooted at a specific node.

### Tree Contraction

Any tree can be contracted into a single edge using **Tree Contraction** theory.

Specifically, tree contraction consists of two basic operations: **Compress** and **Rake**. The Compress operation selects a node $x$ with degree 2, identifies its two neighbors $y$ and $z$, creates a new edge $yz$, stores the information of node $x$, edge $xz$, and edge $xy$ into $yz$, and removes $x$ and the original edges. As shown in the figure:

![](./images/top-tree-1.svg)

The Rake operation selects a node $x$ with degree 1, where its neighbor $y$ has a degree greater than 1. Let $z$ be the other neighbor of $y$. We store the information of node $x$ and edge $xy$ into edge $yz$ and remove $x$ and $xy$. As shown in the figure:

![](./images/top-tree-2.svg)

It is easy to prove that any tree can be contracted into a single edge using only Compress and Rake operations, as shown in the figure:

![](./images/top-tree-3.svg)

### Clusters

For convenience, let $T$ denote the original tree before any operations. Let $T_x$ denote the tree after performing certain tree contraction operations on $T$.

We examine the information contained in an edge of some $T_x$.

Besides its own information (if the edge existed in $T$), this edge may contain information from other nodes and edges merged into it via Compress/Rake operations. Let's select an edge from the tree contraction process in the figure below to see which nodes and edges in $T$ it represents.

![](./images/top-tree-4.svg)

As shown, the selected edge and the corresponding graph are circled in red.

It can be seen that the information contained in this edge represents a connected subgraph in $T$. We can infer that for any edge in any $T_x$, the information it stores always represents a connected subgraph in $T$. We call such a connected subgraph a **Cluster**.

However, a cluster is an **incomplete subgraph**; some of the endpoints of the edges it contains are not within the cluster. We call these endpoints the **Endpoints** of the cluster, the nodes within the connected subgraph **Internal Nodes**, and the edges within the connected subgraph **Internal Edges**.

For any cluster, the following properties hold:

1.  A cluster only stores and maintains information about its internal nodes and internal edges.
2.  A cluster has two endpoints. These two endpoints are the two nodes connected by the edge representing the cluster in $T_x$. The path between these two endpoints is called the **Cluster Path**. If the two endpoints are $x$ and $y$, we denote this cluster as $C(x,y)$.
3.  Internal nodes are only connected to endpoints or other internal nodes.

Specifically, every edge in $T$ is independently a cluster (containing only its own information); we call this a **Base Cluster**. The final $T_x$ that has been contracted to a single edge represents a cluster containing the information of the entire tree $T$ except for the two endpoints; we call this the **Root Cluster**.

![](./images/top-tree-5.svg)

As shown, the base clusters mentioned above are marked in red.

From the perspective of clusters, Compress and Rake operations "merge" two clusters into one, resulting in a new cluster. Thus, the tree contraction process is the process of merging all base clusters into one.

Therefore, we can obtain the following figure, which is another representation of a series of tree contraction operations.

![](./images/top-tree-6.svg)

### Top Tree

To represent the complete contraction process of a tree:

We could use the two methods mentioned above, but that is cumbersome. If the tree contraction takes $n$ steps, we would need $n$ trees to represent the entire process.

To represent the contraction process more simply, we introduce the **Top Tree**.

![](./images/top-tree-7.svg)

As shown, this is a Top Tree based on the contraction method and the original tree mentioned above.

A Top Tree has the following properties:

1.  A Top Tree corresponds to an original tree and a specific tree contraction method. Each node in the Top Tree represents an edge in some $T_x$, which is a cluster formed during the contraction process. Nodes labeled $N_x$ in the figure represent the cluster formed by the `compress(x)` operation.
2.  A node in the Top Tree has two children (each representing a cluster). The node itself represents the new cluster formed by merging these two clusters via a Compress or Rake operation.
3.  The leaf nodes of the Top Tree are base clusters, and the root node is the root cluster. Thus, if we layer the Top Tree according to its topological order, each layer represents a $T_x$.

### Information Maintenance using Ternary Self-Adjusting Top Tree

#### Principle

The simplification of the tree contraction process by the Top Tree allows us to maintain tree information by maintaining the contraction process itself. SATT maintains tree information using this principle.

Note that the tree contraction process is also a process of continuously adding tree information. When we perform `compress(x)`, the information of node $x$ begins to appear in a cluster and affects our statistical results.

Suppose we use a Top Tree to maintain a tree $T$ where every node and edge has a weight, and we want to maintain the sum of weights in $T$.

If we modify the weight of a node $x$ in $T$, we need to update the information of all clusters in the Top Tree that contain $x$. Doing this naively results in a time complexity of $O(n)$ per operation.

However, if we choose a node such that the number of clusters in the Top Tree containing $x$ is small—that is, we make its information join the clusters as late as possible—the time complexity per operation will be significantly improved. As shown:

![](./images/top-tree-8.svg)

SATT maintains tree information by adjusting the order in which information about a specific node or path joins the clusters during the tree contraction process, thereby reducing the time complexity of modifications.

#### Actual Structure

First, we layer the original tree $T$ and define a root. Consider the root cluster of a Top Tree for a certain contraction sequence; it has two endpoints. Let one of these endpoints be the root of the original tree, and choose the other arbitrarily.

![](./images/top-tree-9.svg)

As shown, $d$ is the root of the original tree, and $k$ is the other endpoint of the root cluster. Arrows point from children to parents. The endpoints are included when labeling the clusters.

From the basic operations of tree contraction, the information of nodes and edges on the cluster path $(j,h,c,jh,hc)$ is added to $C(k,d)$ via a Compress operation, while nodes and edges not on the cluster path $(a,b,i,f,g,e,jg,\cdots)$ are added via a Rake operation.

We isolate the cluster path, which is a tree with a special shape (a chain). We build a Top Tree for this chain (with an arbitrary contraction sequence).

![](./images/top-tree-10.svg)

We call this structure a **Compress Tree** because in this Top Tree, any node's two children are merged into their parent via a Compress operation.

Nodes in the Compress Tree are called **Compress Nodes**. Considering only the current cluster path, a non-leaf Compress Node represents a Compress process, merging the information of its left and right children, and then adding the information of node $x$ (from `compress(x)`). This Compress Tree maintains the information of the cluster path $C(k,d)$.

Additionally, we impose restrictions on the Top Tree used in the Compress Tree. Since the Compress Tree maintains a chain of nodes in $T$ with distinct depths, we require that the in-order traversal of base clusters in the Compress Tree matches the depths of the corresponding edges in $T$, with smaller in-order indices corresponding to shallower depths. The same applies to the `compress(x)` relationship for each node $x$.

Now, to maintain information for non-cluster paths, we assume these nodes and edges have formed maximal clusters, which are formed by Raking smaller clusters (circled in yellow). We represent the process of merging smaller clusters into a maximal cluster using a ternary tree; we call this structure a **Rake Tree**, and its nodes are **Rake Nodes**. Each Rake Node represents a cluster formed by Raking its left and right children onto the smaller cluster represented by its middle child. See the figure below:

![](./images/top-tree-11.svg)

As shown, blue lines circle maximal clusters, and yellow lines circle smaller clusters.

For those smaller clusters, we perform the same process: select a cluster path, build a Compress Tree, and recurse. This builds many Compress Trees and Rake Trees representing the tree contraction process.

![](./images/top-tree-12.svg)

The figure above shows the Rake-Compress Tree of the original tree (since each Rake Node is connected to a Compress Tree, it appears as a Rake Tree connected to many Compress Trees) and the Compress Tree representing the root cluster path.

Consider joining these trees to form an ordered whole. Let the common endpoint of the set of minimal clusters represented by a Rake Tree be $x$. We add the other endpoint (not $x$) to the middle children (a set of Compress Trees) of these Rake Nodes, while maintaining the in-order traversal and the basic properties of the Top Tree, as shown:

![](./images/top-tree-13.svg)

This step effectively allows the Rake operation to add a node $x$ in $T$ directly into the Compress Tree. This not only allows us to correctly maintain the information of Rake Nodes (by merging the information of the three children) but also makes the structure of our Compress Tree more complete. Next, we convert the Compress Tree into a ternary tree. If the common endpoint of a Rake Tree is node $x$, we hang the Rake Tree at the middle child of `compress(x)`, as shown:

![](./images/top-tree-14.svg)

At this point, the meaning of the ternary `compress(x)` node becomes: first Rake the middle child onto the cluster path, then aggregate the information of the left child, right child, and node $x$.

Finally, we process the Compress Tree of the root cluster path: consistent with all other Compress Trees, we add its two endpoints according to the in-order traversal, so that its root stores the information of the entire tree $T$.

Thus, we have implemented information maintenance for a tree using a ternary Self-Adjusting Top Tree.

![](./images/top-tree-15.svg)

In summary, SATT has the following properties:

1.  SATT consists of Compress Trees and Rake Trees. A Compress Tree is a special Top Tree; a Rake Tree is a ternary tree. Both correspond to the tree contraction process.
2.  Nodes in a Compress Tree have at most three children. Compress Trees can perform rotation operations similar to Splay Trees (maintaining the in-order traversal; when rotating a node, the middle child remains fixed).
3.  Nodes in a Rake Tree always have a middle child. Rake Trees can perform rotation operations similar to Splay Trees (maintaining the in-order traversal; when rotating a node, the middle child remains fixed).
4.  The topological order of SATT reflects the tree contraction sequence of the original tree $T$.

Can SATT achieve the "adjusting the order in which information about a node/path joins the clusters" mentioned above? The answer is yes.

In SATT, there is an `access(x)` operation. Its purpose is to make node $x$ a non-root endpoint of the root cluster and to make `compress(x)` the root of the SATT.

Through the `access(x)` operation, we can rotate the node representing `compress(x)` to the root of the entire SATT with an amortized complexity of $O(\log n)$. According to the fourth property of SATT, we change the order of the `compress(x)` operation, making it execute last, so that the information of node $x$ is added last. Thus, when we need to modify the information of node $x$, we only need to update `compress(x)`.

### Code Implementation

#### Push Functions

First, consider the information update, i.e., the `Pushup(x)` function. When maintaining information for a node in the SATT, we must distinguish whether the node is in a Compress Tree or a Rake Tree. The reasons for this are discussed above and will not be repeated here. Below is an example of maintaining the subtree size of a node:

```cpp
// ls(x) left child of x
// rs(x) right child of x
// ms(x) middle child of x
// type==0 is Compress Node
// type==1 is Rake Node
void pushup(int x, int type) {
  if (type == 0)
    size[x] = size[rs(x)] + size[ms(x)] + 1;
  else
    size[x] = size[rs(x)] + size[ms(x)] + size[ls(x)];
  return;
}
```

To query the subtree size of point $x$, we `Access` it to the SATT root; the answer is the size of its middle child $+1$. Because, as mentioned above, after an `Access`, the middle child represents its true subtree.

Next, consider the information propagation, i.e., the `Pushdown(x)` function. If we want to perform a global modification on a subtree in the original tree, a natural idea is to `Access` the node directly to the SATT root and apply a tag to its middle child. Similarly, to query a subtree, we `Access` it and then query the middle child.

If we want to perform a global modification on a path in the original tree, we `expose` the two endpoints of the path. `expose(x, y)` means making point $x$ the root of $T$ and point $y$ the other endpoint of the root cluster. In the SATT, the Compress Tree of the root cluster is then the path from $x$ to $y$. Thus, we can directly apply a tag to the Compress Tree of the root cluster. Similarly, to query a path, we `expose` it and then query the root node.

Thus, we know how to solve the problem introduced at the beginning.

```cpp
void pushdown(int x, int type) {
  if (type == 0) {
    // handle chain
    chain[ls(x)] += chain[x] chain[rs(x)] += chain[x];
    val[ls(x)] += chain[x];
    val[rs(x)] += chain[x];
    // handle subtree
    subtree[ls(x)] += subtree[x];
    subtree[rs(x)] += subtree[x];
    subtree[ms(x)] += subtree[x];
    val[ls(x)] += subtree[x];
    val[rs(x)] += subtree[x];
    val[ms(x)] += subtree[x];
    subtree[x] = 0;
  } else {
    subtree[ls(x)] += subtree[x];
    subtree[rs(x)] += subtree[x];
    subtree[ms(x)] += subtree[x];
    val[ls(x)] += subtree[x];
    val[rs(x)] += subtree[x];
    val[ms(x)] += subtree[x];
    subtree[x] = 0;
  }
  return;
}

// push down tags
void pushall(int x, int type) {
  if (!isroot(x)) pushall(father[x], type);
  pushdown(x, type);
  return;
}
```

#### Splay Functions

Both Rake Trees and Compress Trees in an SATT can be rotated, so they can be maintained using a Splay. The code is as follows:

```cpp
// is a middle child or root
// ls left child of a SATT node
// rs right child of a SATT node
// ms middle child of a SATT node
// type==1 in Rake Tree
// type==0 in Compress Tree
bool isroot(int x) { return rs(father[x]) != x && ls(father[x]) != x; }

bool direction(int x) { return rs(father[x]) == x; }

void rotate(int x, int type) {
  int y = father[x], z = father[y], d = direction(x), w = son[x][d ^ 1];
  if (z) son[z][ms(z) == y ? 2 : direction(y)] = x;
  son[x][d ^ 1] = y;
  son[y][d] = w;
  if (w) father[w] = y;
  father[y] = x;
  father[x] = z;
  pushup(y, type);
  pushup(x, type);
  return;
}

void splay(int x, int type, int goal = 0) {
  pushall(x, type);  // push down tags
  for (int y; y = father[x], (!isroot(x)) && y != goal; rotate(x, type)) {
    if (father[y] != goal && (!isroot(y))) {
      rotate(direction(x) ^ direction(y) ? x : y, type);
    }
  }
  return;
}
```

It is worth noting that the `direction` and `isroot` functions differ from those in a standard Splay. This is because no matter how the point is rotated, its middle child remains unchanged.

#### Access Functions

The meaning of `access(x)` is: rotate point $x$ to the root of the entire SATT, making point $x$ one of the two endpoints of the root cluster (the other endpoint being the root of $T$), without changing the structure of the original tree or its root.

To implement `access(x)`, we first rotate it to the root of its Compress Tree, then remove the right child of point $x$, making point $x$ an endpoint of the cluster corresponding to its Compress Tree.

```cpp
if (rs(x)) {
  int y = new_node();
  setfather(ms(x), y, 0);
  setfather(rs(x), y, 2);
  rs(x) = 0;
  setfather(y, x, 2);
  pushup(y, 1);
  pushup(x, 0);
}
```

If point $x$ has reached the root at this point, we exit; otherwise, we perform the following steps to allow it to cross the Rake Tree above it:

1.  Rotate its parent node (which must be a Rake Node) to the root of its Rake Tree using `splay`.

2.  Rotate the grandparent of $x$ (which must be a Compress Node) to the root of its Compress Tree using `splay`.

3.  If the grandparent of $x$ has a right child, swap point $x$ with the grandparent's right child, update the information, and then exit.

4.  If the grandparent has no right child, first make point $x$ the right child of the grandparent. At this point, the original parent of $x$ has no middle child; according to the properties of Rake Nodes mentioned above, it cannot exist. Therefore, call the `Delete` function to remove it, and then exit.

Steps 1 and 2 are collectively called **Local Splay**. Steps 3 and 4 are collectively called **Splice**. For convenience, we implement both in the `Splice(x)` function.

The `Delete(x)` function mentioned above is as follows:

1.  Check if the point $x$ to be deleted has a left child. If it does, rotate the rightmost point of the left subtree to be below point $x$ (becoming the new left child), then make the right child (if any) the right child of the new left child. At this point, the left child of $x$ replaces $x$. This is equivalent to the merge operation in a Splay.

2.  If there is no left child, simply let the right child replace $x$.

It is not difficult to see that `Splice(x)` changes the endpoint selection of some clusters in the original tree. After one `splice` is completed, we treat the parent of point $x$ as the new point $x$ and perform the next `splice`.

Eventually, we will find that the point $x$ we originally wanted to operate on is at the rightmost end of the root cluster's Compress Tree. We only need to perform one final **Global Splay** to rotate it to the SATT root.

```cpp
// ls left child of a SATT node
// rs right child of a SATT node
// ms middle child of a SATT node
// son[x][0] ls
// son[x][1] rs
// son[x][2] ms
// type==1 in Rake Tree
// type==0 in Compress Tree
int new_node() {
  if (top) {
    top--;
    return Stack[top + 1];
  }
  return ++tot;
}

void setfather(int x, int fa, int type) {
  if (x) father[x] = fa;
  son[fa][type] = x;
}

void Delete(int x) {
  setfather(ms(x), father[x], 1);
  if (ls(x)) {
    int p = ls(x);
    pushdown(p, 1);
    while (rs(p)) p = rs(p), pushdown(p, 1);
    splay(p, 1, x);
    setfather(rs(x), p, 1);
    setfather(p, father[x], 2);
    pushup(p, 1);
    pushup(father[x], 0);
  } else
    setfather(rs(x), father[x], 2);
  Clear(x);
}

void splice(int x) {
  // local splay
  splay(x, 1);
  int y = father[x];
  splay(y, 0);
  pushdown(x, 1);
  // splice
  if (rs(y)) {
    swap(father[ms(x)], father[rs(y)]);
    swap(ms(x), rs(y));
  } else
    Delete(x);
  pushup(x, 1);
  pushup(y, 0);
}

void access(int x) {
  splay(x, 0);
  if (rs(x)) {
    int y = new_node();
    setfather(ms(x), y, 0);
    setfather(rs(x), y, 2);
    rs(x) = 0;
    setfather(y, x, 2);
    pushup(y, 1);
    pushup(x, 0);
  }
  while (father[x]) {
    splice(father[x]);
    x = father[x];
    pushup(x, 0);
  }
  splay(x, 0)  // global splay
}
```

To make a point the root of the original tree, we `Access` point $x$ to the SATT root. We know that point $x$ is now an endpoint of the final cluster. Based on the in-order traversal property of the Compress Tree, reversing the left and right children of the Compress Tree containing point $x$ (swapping all points' left and right children) makes point $x$ the root of the original tree. In implementation, apply a reversal tag to point $x$ and then push it down.

```cpp
void makeroot(int x) {
  access(x);
  push_rev(x);
}
```

Thus, `expose(x, y)` is straightforward:

```cpp
void expose(int x, int y) {
  makeroot(x);
  access(y);
}
```

### Link & Cut

Now, to add an edge between two disconnected points in the original tree, we first make one point $x$ the root of the original tree, then rotate the other point $y$ to the root. We know that at this point, $y$ should be made the right child of $x$. Then, hang this edge on the right child of $y$ (in an SATT that only maintains points, this step can be omitted).

```cpp
void Link(int x, int y, int z) {
  // z represents the edge connecting x and y
  access(x);
  makeroot(y);
  setfather(y, x, 1);
  setfather(z, y, 0);
  pushup(x, 0);
  pushup(y, 0);
}
```

The principle of `Cut` is similar to `Link`.

```cpp
void cut(int x, int y) {
  expose(x, y);
  clear(rs(x));  // delete base cluster xy
  father[x] = ls(y) = rs(x);
  pushup(y, 0);
}
```

### Complete Code

??? note "[Luogu P3690 [Template] Dynamic Tree](https://www.luogu.com.cn/problem/P3690)"
    ```cpp
    #include <iostream>
    #define ls(x) T[x][0]
    #define rs(x) T[x][1]
    #define ms(x) T[x][2]
    using namespace std;

    constexpr int MAXN = 300005;

    int T[MAXN][3], s[MAXN][2], tot, v[MAXN], r[MAXN], top, st[MAXN], f[MAXN];

    int nnd() {
      if (top) {
        top--;
        return st[top + 1];
      }
      return ++tot;
    }

    bool isr(int x) { return rs(f[x]) != x && ls(f[x]) != x; }

    bool dir(int x) { return rs(f[x]) == x; }

    void psu(int x, int ty) {
      if (ty) {
        s[x][1] = s[ls(x)][1] ^ s[rs(x)][1] ^ s[ms(x)][1];
        return;
      }
      s[x][0] = s[ls(x)][0] ^ v[x] ^ s[rs(x)][0];
      s[x][1] = s[ls(x)][1] ^ s[ms(x)][1] ^ s[rs(x)][1] ^ v[x];
    }

    void psr(int x) {
      if (!x) return;
      r[x] ^= 1;
      swap(ls(x), rs(x));
    }

    void psd(int x, int ty) {
      if (ty) return;
      if (r[x]) {
        psr(ls(x));
        psr(rs(x));
        r[x] = 0;
      }
    }

    void upd(int x, int ty) {
      if (!isr(x)) upd(f[x], ty);
      psd(x, ty);
    }

    void stf(int x, int fa, int ty) {
      if (x) f[x] = fa;
      T[fa][ty] = x;
    }

    void rtt(int x, int ty) {
      int y = f[x], z = f[y], d = dir(x), w = T[x][d ^ 1];
      if (z) T[z][ms(z) == y ? 2 : dir(y)] = x;
      T[x][d ^ 1] = y;
      T[y][d] = w;
      if (w) f[w] = y;
      f[y] = x;
      f[x] = z;
      psu(y, ty);
      psu(x, ty);
    }

    void spy(int x, int ty, int gl = 0) {
      upd(x, ty);
      for (int y; y = f[x], (!isr(x)) && y != gl; rtt(x, ty)) {
        if (f[y] != gl && (!isr(y))) rtt(dir(x) ^ dir(y) ? x : y, ty);
      }
    }

    void cle(int x) {
      ls(x) = ms(x) = rs(x) = s[x][0] = s[x][1] = r[x] = v[x] = 0;
      st[++top] = x;
    }

    void del(int x) {
      stf(ms(x), f[x], 1);
      if (ls(x)) {
        int p = ls(x);
        psd(p, 1);
        while (rs(p)) p = rs(p), psd(p, 1);
        spy(p, 1, x);
        stf(rs(x), p, 1);
        stf(p, f[x], 2);
        psu(p, 1);
        psu(f[x], 0);
      } else
        stf(rs(x), f[x], 2);
      cle(x);
    }

    void spl(int x) {
      spy(x, 1);
      int y = f[x];
      spy(y, 0);
      psd(x, 1);
      if (rs(y)) {
        swap(f[ms(x)], f[rs(y)]);
        swap(ms(x), rs(y));
        psu(x, 1);
      } else
        del(x);
      psu(rs(y), 0);
      psu(y, 0);
    }

    void acs(int x) {
      spy(x, 0);
      int ys = x;
      if (rs(x)) {
        int y = nnd();
        stf(ms(x), y, 0);
        stf(rs(x), y, 2);
        rs(x) = 0;
        stf(y, x, 2);
        psu(y, 1);
        psu(x, 0);
      }
      while (f[x]) {
        spl(f[x]);
        x = f[x];
      }
      spy(ys, 0);
    }

    int fdr(int x) {
      acs(x);
      psd(x, 0);
      while (ls(x)) x = ls(x), psd(x, 0);
      spy(x, 0);
      return x;
    }

    void mkr(int x) {
      acs(x);
      psr(x);
    }

    void epo(int x, int y) {
      mkr(x);
      acs(y);
    }

    void lnk(int x, int y) {
      if (fdr(x) == fdr(y)) return;
      acs(x);
      mkr(y);
      stf(y, x, 1);
      psu(x, 0);
      psu(y, 0);
    }

    void cu(int x, int y) {
      epo(x, y);
      if (ls(y) != x || rs(x)) return;
      f[x] = ls(y) = 0;
      psu(y, 0);
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int n, m;
      cin >> n >> m;
      tot = n;
      for (int i = 1; i <= n; i++) {
        cin >> v[i];
        psu(i, 0);
      }
      for (int i = 1; i <= m; i++) {
        int op, U, V;
        cin >> op >> U >> V;
        if (op == 0) {
          epo(U, V);
          cout << s[V][0] << '\n';
        }
        if (op == 1) lnk(U, V);
        if (op == 2) cu(U, V);
        if (op == 3) {
          acs(U);
          v[U] = V;
          psu(U, 0);
        }
      }
      return 0;
    }
    ```

### Proof of SATT Time Complexity

Let the potential function of the current state $x$ in an SATT (with $n$ points) be

$$
\varphi(x)= \sum_{i=1}^{n} r(i)
$$

where $r(i) = \lceil \log_2 \text{siz}(i) \rceil$, and $\text{siz}(i)$ is the size of the subtree rooted at $i$.

The amortized complexity of the SATT's `splay` is clearly still $3\log n + 1$, even though the SATT is a ternary tree.

Therefore, for the SATT, we only need to prove that the complexity of the `Access` function is correct to prove the time complexity of the SATT.

We analyze the amortized complexity of `Access` step by step.

First, we rotate point $x$ to the root of its Compress Tree. The amortized complexity of this step is

$$
a \leq  3\log n +1
$$

Next, we make point $x$ have no right child. The amortized complexity of this step is

$$
a = 1 + r'(\gamma)- 0 \leq \log n +1
$$

![](./images/top-tree-16.svg)

As shown in the figure, this is the process of removing the right child of point $x$.

Then, we alternately perform Local Splay and Splice. After several Splices, point $x$ is rotated to the root of the SATT. We analyze one set of Local Splay and Splice:

![](./images/top-tree-17.svg)

![](./images/top-tree-18.svg)

![](./images/top-tree-19.svg)

As shown in the figure, this illustrates the process of performing one `Splice` on point $x$, excluding the final left rotation of point $x$.

For convenience, let $r_x(i)$ be the $r$ value of point $i$ in state $x$.

From the figure, it is easy to see that the amortized complexity of the operation from state 1 to state 2 (the Local Splay operation that rotates the parent of point $x$ to the root of its Rake Tree) is

$$
a \leq  3(r_2(\gamma)- r_1(\gamma))+1
$$

From the figure, it is easy to see that the amortized complexity of the operation from state 2 to state 3 (the Local Splay operation that rotates the grandparent of point $x$ to the root of its Compress Tree) is

$$
a \leq  3(r_3(B)- r_2(B))+1
$$

We focus on analyzing the operation from state 3 to state 4 (Splice):

$$
a = r_4(\gamma) -r_3(\gamma) +1
$$

It is not difficult to find that $r_4(\gamma) \leq r_3(B)$.

Therefore, the amortized complexity of this operation is

$$
\begin{aligned}
a &\leq r_3(B)- r_3(\gamma)+1\\
&\leq 3(r_3(B)- r_3(\gamma))+1\\
\end{aligned}
$$

Combining the above processes, the complexity of one `Splice` is

$$
a\leq 3r_3(B)+3r_3(B)+3r_2(\gamma)-3r_3(\gamma)-3r_2(B)-3r_1(\gamma)+3
$$

Let the $r$ value of the point $X$ for the next `Splice` (i.e., point $B$ in state 4) be $r'(X)$. Noting that $r_3(\gamma), r_1(\gamma) \ge r_1(X)$, $r_3(B), r_2(\gamma) \leq r'(X)$, and $r_3(B)=r_2(B)$, we have

$$
a\leq  9(r'(X)-r(X))+3
$$

In addition to the complexity above, there may be extra amortized complexity in `Splice` due to `delete(x)`, denoted as $a' \leq 3\log n + 1$.

Ignoring the $a'$ part for now, the $r'(X)$ of each `Splice` equals the $r(X)$ of the next, and the $r(X)$ of the first `Splice` equals the $r(X)$ when we initially rotated point $x$ to the root of its Compress Tree. Thus, for the complexity of one `access(x)` excluding `delete(x)`, we have:

$$
a \leq 9(r'(x)-r(x))+ 3k + 1
$$

where $k$ is the number of Splices.

It seems $a$ would carry a $3k+1$ term, making the amortized complexity impossible to analyze. However, we have a way to handle it. Note that zig-zig/zig-zag rotations can be amortized as follows:

$$
\begin{aligned}
a &\leq 3(r'(X)-r(X)) + q\\
&\leq 3(q-1)(r'(X)-r(X))
\end{aligned}
$$

If we can find enough zig-zig and zig-zag operations, we can distribute this $3k+1$ among them, thereby canceling it out.

We find that the Global Splay contains enough zig-zig and zig-zag operations for our use, because the number of points in the Global Splay is definitely greater than $k$, and the number of points on the path from point $x$ to the root of the Global Splay is at least $k$. That is, there will be at least $\frac{k}{2}$ zig-zag operations in one `access(x)`. Including the amortized complexity of the Global Splay $a \leq 3\log n + 1$, the amortized complexity of one `access(x)` excluding `delete(x)` is

$$
\begin{aligned}
a&\leq 9(r'(X)-r(X)) + 3k + 1 + 18(r''(X)-r'(X)) -S+1 +3 \log n +1,S \ge 3k\\
a&\leq 18(r''(X)-r(X)) +2 +3\log n+1\\
a&\leq 21(r''(X)-r(X)) +3
\end{aligned}
$$

Now, including $a'$, we list the total formula for $m$ `access(x)` operations:

$$
\sum_{i=1}^m a_i' + \sum_{i=1}^m a_i = \sum_{i=1}^m c_i + \varphi(x_n) -\varphi(x_0)
$$

We are looking for the actual complexity:

$$
\begin{aligned}
\sum_{i=1}^m c_i &= \sum_{i=1}^m a_i +\sum_{i=1}^m a_i' - \varphi(x_n) +\varphi(x_0)\\
&\le \sum_{i=1}^m a_i' + 21m\log n +n\log n +3m
\end{aligned}
$$

Note that the essence of the `delete(x)` operation is to delete a Rake Node, but we add at most $m$ Rake Nodes in $m$ operations. By the definition of Rake Nodes, we initially have at most $n$ Rake Nodes, meaning we will perform a total of $m+n$ `delete(x)` operations. Since $a' \leq 3\log n + 1$, we have

$$
\sum_{i=1}^m c_i \leq 3(m+n)\log n + 21m\log n +n\log n +4m +n
$$

The above proves the complexity of `Access`. Other functions are either based on `Access` or have constant time complexity, which also proves the complexity of the SATT.

Incidentally, if we omit the Global Splay process like in LCT and instead rotate the point being accessed directly during each `Splice`, the time complexity remains correct (in practice, the version omitting the Global Splay is much faster and performs on par with LCT on Luogu P3690).

### Example Problems

#### Example 1

???+ note "[CEOI 2019 Dynamic Diameter](https://loj.ac/p/3163)"
    Given a tree with $n$ nodes, where each edge has a weight, perform $q$ updates. Each update modifies the weight of an edge, and you are asked to query the diameter of the tree. The problem must be solved online.

To maintain the dynamic diameter, after building the SATT, we only need to maintain the answer for each node in `Pushup(x)` and finally query the answer at the root node (which is the diameter of the entire tree).

```cpp
void pushup(int x, int op) {
  if (op == 0) {
    // is Compress Node
    len[x] = len[ls(x)] + len[rs(x)];
    diam[x] = maxs[ls(x)][1] + maxs[rs(x)][0];
    diam[x] =
        max(diam[x], max(maxs[ls(x)][1], maxs[rs(x)][0]) + maxs[ms(x)][0]);
    diam[x] = max(diam[x], max(max(diam[ls(x)], diam[rs(x)]), diam[ms(x)]));
    maxs[x][0] =
        max(maxs[ls(x)][0], len[ls(x)] + max(maxs[ms(x)][0], maxs[rs(x)][0]));
    maxs[x][1] =
        max(maxs[rs(x)][1], len[rs(x)] + max(maxs[ms(x)][0], maxs[ls(x)][1]));
  } else {
    // is Rake Node
    diam[x] = maxs[ls(x)][0] + maxs[rs(x)][0];
    diam[x] =
        max(diam[x], maxs[ms(x)][0] + max(maxs[ls(x)][0], maxs[rs(x)][0]));
    diam[x] = max(max(diam[x], diam[ms(x)]), max(diam[ls(x)], diam[rs(x)]));
    maxs[x][0] = max(maxs[ms(x)][0], max(maxs[ls(x)][0], maxs[rs(x)][0]));
  }
  return;
}
```

Here, $diam$ is the answer for the current node (the diameter of the cluster represented by this node). $len$ represents the length of the path in the cluster of the current Compress Node, and $maxs_{0/1}$ represents the maximum distance from the Compress Node to the nodes and endpoints within the cluster that do not select the cluster path (if it is a Rake Node, it only stores the maximum distance $maxs_0$ from the upper endpoint of the current cluster to the nodes and endpoints within the cluster). Querying the $diam$ of the SATT root each time gives the correct result, as is evident.

Note that some modifications are needed for `Pushrev(x)`.

```cpp
void pushrev(int x) {
  if (!x) return;
  r[x] ^= 1;
  swap(ls(x), rs(x));
  swap(maxs[x][0], maxs[x][1]);
}
```

#### Example 2

???+ note "[「CSP-S 2019」Centroid of a Tree](https://loj.ac/p/3213)"
    Given a tree, find the sum of the indices of the centroids of the two subtrees formed after deleting each edge of the tree.

If we could dynamically maintain the centroid of a tree in $O(\log n)$, we could solve this problem.

SATT supports dynamically maintaining the centroid of a tree in $O(\log n)$, which requires **Non-local Search**.

For a property on a tree, if a node/edge possesses this property in the entire tree, and it also possesses this property in all subtrees containing it, we call this property **Local**; otherwise, we call it **Non-local**. Local information can generally be maintained via `pushup(x)`.

For example, the minimum weight is local, because if a node/edge has the minimum weight in the entire tree, it also has the minimum weight in all subtrees containing it, whereas the second minimum weight is clearly non-local.

The $diam$ we maintained above is also local information.

Returning to the topic, the centroid is clearly non-local information and cannot be maintained via simple `pushup(x)`. We consider searching on the SATT:

Our search starts from the root node of the SATT, i.e., the root cluster. Note that the centroid has a nice property: if the number of nodes on one side of an edge is greater than or equal to the number of nodes on the other side, then there must be at least one centroid on that side of the edge (a tree may have two centroids).

Let $sum$ denote the number of nodes in a cluster, and $maxs$ be the maximum $sum$ of the children in all Rake Nodes of a Rake Tree.

```cpp
void pushup(int x, int op) {
  if (op == 0) {
    // is Compress Node
    sum[x] = sum[ls(x)] + sum[rs(x)] + sum[ms(x)] + 1;
  } else {
    // is Rake Node
    maxs[x] = max(maxs[ls(x)], max(maxs[rs(x)], sum[ms(x)]));
    sum[x] = sum[ls(x)] + sum[rs(x)] + sum[ms(x)];
  }
}
```

![](./images/top-tree-20.svg)

As shown in the figure, this is the SATT and the corresponding original tree $T$ during a Non-local Search.

We perform the following comparisons:

1.  Compare the $sum$ value of cluster $compress(Y)$ with the $sum$ value of the union of cluster $compress(Z)$, cluster $A$, and node $X$ (let's call this cluster $\alpha$). If the $sum$ of $compress(Y)$ is greater than or equal to the latter, it means at least one centroid is in the subtree of $compress(Y)$, so we recurse to $compress(Y)$ to search. (If they are equal, node $X$ is also a centroid, which needs to be recorded.)

2.  Compare the $sum$ value of cluster $compress(Z)$ with the $sum$ value of the union of cluster $compress(Y)$, cluster $A$, and node $X$ (let's call this cluster $\beta$). If the $sum$ of $compress(Z)$ is greater than or equal to the latter, it means at least one centroid is in the subtree of $compress(Z)$, so we recurse to $compress(Z)$ to search. (If they are equal, node $X$ is also a centroid, which needs to be recorded.)

3.  Compare the $sum$ value of the smaller cluster with the maximum $sum$ among the children Rake trees of node $x$ with the $sum$ value of the union of cluster $compress(Y)$, cluster $A$, node $X$, and other smaller clusters (let's call this cluster $Y$). If the $sum$ of that smaller cluster is greater than or equal to the latter, it means at least one centroid is in the subtree of that smaller cluster, so we recurse to it to search. If they are equal, node $X$ is also a centroid, which needs to be recorded.

4.  If none of the above comparisons lead to recursion, then node $X$ must be a centroid; record it and exit.

The first step of the search is clearly correct. How should we search afterwards?

If we recurse to $Y$, the information stored in $Y$ is incomplete because $compress(Y)$ only stores information about its own cluster, while we need the centroid of the entire tree. The solution is to record the information of the previous cluster and merge the information of the previous cluster with node $Y$'s own information when comparing and calculating at node $Y$. The specific implementation is as follows:

```cpp
void non_local_search(int x, int lv, int rv, int op) {
  // lv and rv are info from the previous search cluster
  if (!x) return;
  psd(x, 0);
  if (op == 0) {
    if (maxs[ms(x)] >=
        sum[ms(x)] - maxs[ms(x)] + sum[rs(x)] + sum[ls(x)] + lv + 1 + rv) {
      if (maxs[ms(x)] ==
          sum[ms(x)] - maxs[ms(x)] + sum[rs(x)] + sum[ls(x)] + lv + 1 + rv) {
        if (ans1)
          ans2 = x;
        else
          ans1 = x;
      }
      non_local_search(
          ms(x),
          sum[ms(x)] - maxs[ms(x)] + sum[rs(x)] + sum[ls(x)] + 1 + lv + rv, 0,
          1);
      return;
    }
    if (ss[rs(x)] + rv >= ss[ms(x)] + ss[ls(x)] + lv + 1) {
      if (ss[rs(x)] + rv == ss[ms(x)] + ss[ls(x)] + lv + 1) {
        if (ans1)
          ans2 = x;
        else
          ans1 = x;
      }
      non_local_search(rs(x), sum[ms(x)] + 1 + sum[ls(x)] + lv, rv, 0);
      return;
    }
    if (sum[ls(x)] + lv >= sum[ms(x)] + sum[rs(x)] + 1 + rv) {
      if (sum[ls(x)] + lv == sum[ms(x)] + sum[rs(x)] + 1 + rv) {
        if (ans1)
          ans2 = x;
        else
          ans1 = x;
      }
      non_local_search(ls(x), lv, rv + sum[ms(x)] + 1 + sum[rs(x)], 0);
      return;
    }
  } else {
    if (maxs[ls(x)] == maxs[x]) {
      non_local_search(ls(x), lv, rv, 1);
      return;
    }
    if (maxs[rs(x)] == maxs[x]) {
      non_local_search(rs(x), lv, rv, 1);
      return;
    }
    non_local_search(ms(x), lv, rv, 0);
    return;
  }
  if (ans1)
    ans2 = x;
  else
    ans1 = x;
}
```

??? note "Example Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    #define ls(x) T[x][0]
    #define rs(x) T[x][1]
    #define ms(x) T[x][2]
    using namespace std;

    constexpr int MAXN = 600005;

    int T[MAXN][3], tot, r[MAXN], top, st[MAXN], f[MAXN], maxs[MAXN], ss[MAXN];

    int nnd() {
      if (top) {
        top--;
        return st[top + 1];
      }
      return ++tot;
    }

    bool isr(int x) { return rs(f[x]) != x && ls(f[x]) != x; }

    bool dir(int x) { return rs(f[x]) == x; }

    void psr(int x) {
      if (!x) return;
      r[x] ^= 1;
      swap(ls(x), rs(x));
    }

    void psd(int x, int ty) {
      if (ty) return;
      if (r[x]) {
        psr(ls(x));
        psr(rs(x));
        r[x] = 0;
      }
    }

    void psu(int x, int op) {
      psd(x, op); /* unknown missing psd */
      if (op == 0) {
        ss[x] = ss[ls(x)] + ss[rs(x)] + ss[ms(x)] + 1;
      } else {
        maxs[x] = max(maxs[ls(x)], max(maxs[rs(x)], ss[ms(x)]));
        ss[x] = ss[ls(x)] + ss[rs(x)] + ss[ms(x)];
      }
    }

    void upd(int x, int ty) {
      if (!isr(x)) upd(f[x], ty);
      psd(x, ty);
    }

    void stf(int x, int fa, int ty) {
      if (x) f[x] = fa;
      T[fa][ty] = x;
    }

    void rtt(int x, int ty) {
      int y = f[x], z = f[y], d = dir(x), w = T[x][d ^ 1];
      if (z) T[z][ms(z) == y ? 2 : dir(y)] = x;
      T[x][d ^ 1] = y;
      T[y][d] = w;
      if (w) f[w] = y;
      f[y] = x;
      f[x] = z;
      psu(y, ty);
      psu(x, ty);
    }

    void spy(int x, int ty, int gl = 0) {
      upd(x, ty);
      for (int y; y = f[x], (!isr(x)) && y != gl; rtt(x, ty)) {
        if (f[y] != gl && (!isr(y))) rtt(dir(x) ^ dir(y) ? x : y, ty);
      }
    }

    void cle(int x) {
      ls(x) = ms(x) = rs(x) = ss[x] = r[x] = maxs[x] = f[x] = 0;
      st[++top] = x;
    }

    void del(int x) {
      stf(ms(x), f[x], 1);
      if (ls(x)) {
        int p = ls(x);
        psd(p, 1);
        while (rs(p)) p = rs(p), psd(p, 1);
        spy(p, 1, x);
        stf(rs(x), p, 1);
        stf(p, f[x], 2);
        psu(p, 1);
        psu(f[x], 0);
      } else
        stf(rs(x), f[x], 2);
      cle(x);
    }

    void spl(int x) {
      spy(x, 1);
      int y = f[x];
      spy(y, 0);
      psd(x, 1);
      if (rs(y)) {
        swap(f[ms(x)], f[rs(y)]);
        swap(ms(x), rs(y));
      } else
        del(x);
      psu(x, 1);
      psu(y, 0);
      rtt(rs(y), 0);
    }

    void acs(int x) {
      spy(x, 0);
      if (rs(x)) {
        int y = nnd();
        stf(ms(x), y, 0);
        stf(rs(x), y, 2);
        rs(x) = 0;
        stf(y, x, 2);
        psu(y, 1);
        psu(x, 0);
      }
      while (f[x]) spl(f[x]);
    }

    void mkr(int x) {
      acs(x);
      psr(x);
    }

    void epo(int x, int y) {
      mkr(x);
      acs(y);
    }

    void lnk(int x, int y) {
      acs(x);
      mkr(y);
      stf(y, x, 1);
      psu(x, 0);
    }

    void cu(int x, int y) {
      epo(x, y);
      f[x] = ls(y) = 0;
      psu(y, 0);
    }

    int ans1, ans2;

    void non_local_search(int x, int lv, int rv, int op) {
      if (!x) return;
      psd(x, 0);
      if (op == 0) {
        if (maxs[ms(x)] >=
            ss[ms(x)] - maxs[ms(x)] + ss[rs(x)] + ss[ls(x)] + lv + 1 + rv) {
          if (maxs[ms(x)] ==
              ss[ms(x)] - maxs[ms(x)] + ss[rs(x)] + ss[ls(x)] + lv + 1 + rv) {
            if (ans1)
              ans2 = x;
            else
              ans1 = x;
          }
          non_local_search(
              ms(x), ss[ms(x)] - maxs[ms(x)] + ss[rs(x)] + ss[ls(x)] + 1 + lv + rv,
              0, 1);
          return;
        }
        if (ss[rs(x)] + rv >= ss[ms(x)] + ss[ls(x)] + lv + 1) {
          if (ss[rs(x)] + rv == ss[ms(x)] + ss[ls(x)] + lv + 1) {
            if (ans1)
              ans2 = x;
            else
              ans1 = x;
          }
          non_local_search(rs(x), ss[ms(x)] + 1 + ss[ls(x)] + lv, rv, 0);
          return;
        }
        if (ss[ls(x)] + lv >= ss[ms(x)] + ss[rs(x)] + 1 + rv) {
          if (ss[ls(x)] + lv == ss[ms(x)] + ss[rs(x)] + 1 + rv) {
            if (ans1)
              ans2 = x;
            else
              ans1 = x;
          }
          non_local_search(ls(x), lv, rv + ss[ms(x)] + 1 + ss[rs(x)], 0);
          return;
        }
      } else {
        if (maxs[ls(x)] == maxs[x]) {
          non_local_search(ls(x), lv, rv, 1);
          return;
        }
        if (maxs[rs(x)] == maxs[x]) {
          non_local_search(rs(x), lv, rv, 1);
          return;
        }
        non_local_search(ms(x), lv, rv, 0);
        return;
      }
      if (ans1)
        ans2 = x;
      else
        ans1 = x;
      return;
    }

    int qu[MAXN], qv[MAXN];

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int TT;
      cin >> TT;
      while (TT--) {
        int n;
        cin >> n;
        tot = n;
        long long ANS = 0;
        for (int i = 1; i <= n; i++) ss[i] = 1;
        for (int i = 1; i < n; i++) {
          cin >> qu[i] >> qv[i];
          lnk(qu[i], qv[i]);
        }
        for (int i = 1; i < n; i++) {
          cu(qu[i], qv[i]);
          ans1 = 0;
          ans2 = 0;
          non_local_search(qu[i], 0, 0, 0);
          ANS += ans1 + ans2;
          if (ans1) acs(ans1);
          if (ans2) acs(ans2);
          ans1 = 0;
          ans2 = 0;
          non_local_search(qv[i], 0, 0, 0);
          ANS += ans1 + ans2;
          if (ans1) acs(ans1);
          if (ans2) acs(ans2);
          lnk(qu[i], qv[i]);
        }
        cout << ANS << '\n';
        for (int i = 1; i <= tot; i++)
          T[i][0] = T[i][1] = T[i][2] = ss[i] = r[i] = maxs[i] = f[i] = 0;
        tot = top = 0;
      }
      return 0;
    }
    ```

### References

1.  Robert E. Tarjan and Renato F. Werneck. 2005. Self-adjusting top trees. In Proceedings of the sixteenth annual ACM-SIAM symposium on Discrete algorithms (SODA '05). Society for Industrial and Applied Mathematics, USA, 813–822. DOI 10.5555/1070432.1070547

2.  [negiizhao's blog](https://negiizhao.blog.uoj.ac/blog/4912)
