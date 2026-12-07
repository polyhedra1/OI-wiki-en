## Introduction

Prerequisite Knowledge: [Heavy-Light Decomposition](../graph/hld.md)

Since the time complexity of Heavy-Light Decomposition (HLD) is $O(n\log^2 n)$, and the well-known Link-Cut Tree (LCT) has a time complexity of $O(n\log n)$ but carries a larger constant factor (which can make it slower than HLD in practice), is there a method that achieves $O(n\log n)$ time complexity while maintaining a relatively small constant factor? This is where the Global Balanced Binary Tree comes in.

A Global Balanced Binary Tree is a forest of binary trees, where each binary tree maintains a heavy chain. However, the binary trees in this forest are interconnected: the root of each binary tree points to the parent of the top node of that heavy chain, much like in an LCT. Unlike an LCT, a Global Balanced Binary Tree is a static tree structure; once built, the shape of the tree does not change.

A Global Balanced Binary Tree is a data structure capable of handling path updates and path queries on trees, achieving:

-   $O(\log n)$ for whole-path updates.
-   $O(\log n)$ for whole-path queries.
-   $O(\log n)$ for Lowest Common Ancestor (LCA), subtree updates, and subtree queries. These complexities are the same as those of Heavy-Light Decomposition.

## Main Properties

1.  A Global Balanced Binary Tree consists of multiple binary trees connected by light edges. Each binary tree maintains a heavy chain of the original tree, and its in-order traversal yields the sequence of the heavy chain in strictly increasing order of depth. Each node appears in exactly one binary tree.
2.  Edges are divided into heavy edges and light edges. Heavy edges are contained within the binary trees, and they are maintained just like a normal binary tree by recording left children, right children, and parent pointers. Light edges point from the root node of a binary tree to the parent of the top node of its corresponding heavy chain. Light edges are maintained using a "parent-recognition-only" approach (i.e., you can only access the parent from the child, not vice versa). Note that edges in the GlobalBalanced Binary Tree do not have a one-to-one correspondence with edges in the original tree.
3.  Counting both heavy and light edges, the height of the Global Balanced Binary Tree is on the order of $O(\log n)$. This property guarantees the time complexity of the Global Balanced Binary Tree.

Below is an example of building a Global Balanced Binary Tree. The first figure shows the original tree rooted at node 1, where solid lines represent heavy edges.

![global-bst-1](images/global-bst-1.svg)

The second figure shows the resulting Global Balanced Binary Tree, where dashed lines represent light edges, solid lines represent heavy edges, and each binary tree is enclosed in a red circle.

![global-bst-2](images/global-bst-2.svg)

## Tree Construction

First, run a DFS just like in standard Heavy-Light Decomposition to find the heavy child of each node. Then, starting from the root, find the heavy chain containing the root node, recursively build trees for the light children of all nodes on this chain, and connect the light edges. Next, construct a binary tree for the nodes on the heavy chain: first, store the nodes of the chain into an array, and compute the sum of the subtree sizes of each node's light children plus one (which is the size contributed by the node itself). Using this value as the weight, find the weighted midpoint of the heavy chain to serve as the root of the binary tree, recursively build the left and right subtrees, and connect the heavy edges.

The code is as follows:

???+ note "Implementation"
    ```cpp
    std::vector<int> G[N];
    int n, fa[N], son[N], sz[N];
    
    void dfsS(int u) {
      sz[u] = 1;
      for (int v : G[u]) {
        dfsS(v);
        sz[u] += sz[v];
        if (sz[v] > sz[son[u]]) son[u] = v;
      }
    }
    
    int b[N], bs[N], l[N], r[N], f[N], ss[N];
    
    // Build a binary tree for points in b[bl,br), return the root of the binary tree
    int cbuild(int bl, int br) {
      int x = bl, y = br;
      while (y - x > 1) {
        int mid = (x + y) >> 1;
        if (2 * (bs[mid] - bs[bl]) <= bs[br] - bs[bl])
          x = mid;
        else
          y = mid;
      }
      // Binary search to find the midpoint weighted by bs
      y = b[x];
      ss[y] = br - bl;  // ss: size of the heavy subtree in the binary tree
      if (bl < x) {
        l[y] = cbuild(bl, x);
        f[l[y]] = y;
      }
      if (x + 1 < br) {
        r[y] = cbuild(x + 1, br);
        f[r[y]] = y;
      }
      return y;
    }
    
    int build(int x) {
      int y = x;
      do
        for (int v : G[y])
          if (v != son[y])
            f[build(v)] =
                y;  // Recursively build the tree and connect light edges; note to connect from the root of the binary tree, not from the child
      while (y = son[y]);
      y = 0;
      do {
        b[y++] = x;                              // Store points in the heavy chain
        bs[y] = bs[y - 1] + sz[x] - sz[son[x]];  // bs: sum of light child sizes + 1, compute prefix sums
      } while (x = son[x]);
      return cbuild(0, y);
    }
    ```

From the code, we can see that the time complexity of building the tree is $O(n\log n)$. Next, we can prove that the tree height is $O(\log n)$: consider jumping from any node to its parent up to the root. Jumping across a light edge is equivalent to jumping to another heavy chain in the original tree. By the properties of Heavy-Light Decomposition, there can be at most $O(\log n)$ light edge jumps. When constructing the binary tree, the root is chosen as the weighted midpoint based on the sizes of light children, which means that each heavy edge jump at least doubles the size contributed by light children. Therefore, there can also be at most $O(\log n)$ heavy edge jumps. The overall tree height is thus $O(\log n)$.

## Queries

Path update and path query operations are relatively simple; they only require starting from the target node and jumping all the way up to the root. To operate on all ancestors of a node on its heavy chain that are shallower than it, this is essentially equivalent to operating on all nodes to the left of the target node in that heavy chain's binary tree. These operations can be decomposed into a series of subtree operations, similar to the maintenance methods of ordinary binary trees, where we maintain subtree sums and apply subtree lazy tags using permanent lazy tags. Alternatively, `pushdown` can be used to propagate lazy tags and `pushup` to maintain subtree sums, though this approach may be relatively complex. This is because standard binary tree operations usually proceed top-down, but here, one must first determine the jumping path and then perform a top-down `pushdown`, which can result in a larger constant factor.

The code is as follows:

???+ note "Implementation"
    ```cpp
    // a: subtree add lazy tag
    // s: subtree sum (excluding lazy tags)
    int a[N], s[N];
    
    void add(int x) {
      bool t = true;
      int z = 0;
      while (x) {
        s[x] += z;
        if (t) {
          a[x]++;
          if (r[x]) a[r[x]]--;
          z += 1 + ss[l[x]];
          s[x] -= ss[r[x]];
        }
        t = (x != l[f[x]]);
        if (t && x != r[f[x]]) z = 0;  // Clear when skipping light edges
        x = f[x];
      }
    }
    
    int query(int x) {
      int ret = 0;
      bool t = true;
      int z = 0;
      while (x) {
        if (t) {
          ret += s[x] - s[r[x]];
          ret -= 1ll * ss[r[x]] * a[r[x]];
          z += 1 + ss[l[x]];
        }
        ret += 1ll * z * a[x];
        t = (x != l[f[x]]);
        if (t && x != r[f[x]]) z = 0;  // Clear when skipping light edges
        x = f[x];
      }
      return ret;
    }
    ```

Additionally, for subtree operations, one must also account for light children by maintaining an additional subtree sum and subtree lazy tag that include the light children. You can practice this with "[Luogu P3384 [Template] Heavy-Light Decomposition](https://www.luogu.com.cn/problem/P3384)".

## Example Problems

??? note "[Luogu P4751 [Template] "Dynamic DP" & Dynamic Tree Divide and Conquer (Enhanced Version)](https://www.luogu.com.cn/problem/P4751)"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    constexpr int MAXN = 1000000;
    constexpr int MAXM = 3000000;
    constexpr int INF = 0x3FFFFFFF;
    using namespace std;
    
    struct edge {
      int to;
      edge *nxt;
    } edges[MAXN * 2 + 5];
    
    edge *ncnt = &edges[0], *Adj[MAXN + 5];
    int n, m;
    
    struct Matrix {
      int M[2][2];
    
      Matrix operator*(const Matrix &B) const {
        static Matrix ret;
        for (int i = 0; i < 2; i++)
          for (int j = 0; j < 2; j++) {
            ret.M[i][j] = -INF;
            for (int k = 0; k < 2; k++)
              ret.M[i][j] = max(ret.M[i][j], M[i][k] + B.M[k][j]);
          }
        return ret;
      }
    } matr1[MAXN + 5], matr2[MAXN + 5];  // Each node maintains two matrices
    
    int root;
    int w[MAXN + 5], dep[MAXN + 5], son[MAXN + 5], siz[MAXN + 5], lsiz[MAXN + 5];
    int g[MAXN + 5][2], f[MAXN + 5][2], trfa[MAXN + 5], bstch[MAXN + 5][2];
    int stk[MAXN + 5], tp;
    bool vis[MAXN + 5];
    
    void AddEdge(int u, int v) {
      edge *p = ++ncnt;
      p->to = v;
      p->nxt = Adj[u];
      Adj[u] = p;
    
      edge *q = ++ncnt;
      q->to = u;
      q->nxt = Adj[v];
      Adj[v] = q;
    }
    
    void DFS(int u, int fa) {
      siz[u] = 1;
      for (edge *p = Adj[u]; p != NULL; p = p->nxt) {
        int v = p->to;
        if (v == fa) continue;
        dep[v] = dep[u] + 1;
        DFS(v, u);
        siz[u] += siz[v];
        if (!son[u] || siz[son[u]] < siz[v]) son[u] = v;
      }
      lsiz[u] = siz[u] - siz[son[u]];  // Size sum of light children + 1
    }
    
    void DFS2(int u, int fa) {
      f[u][1] = w[u], f[u][0] = 0;
      g[u][1] = w[u], g[u][0] = 0;
      if (son[u]) {
        DFS2(son[u], u);
        f[u][0] += max(f[son[u]][0], f[son[u]][1]);
        f[u][1] += f[son[u]][0];
      }
      for (edge *p = Adj[u]; p != NULL; p = p->nxt) {
        int v = p->to;
        if (v == fa || v == son[u]) continue;
        DFS2(v, u);
        f[u][0] += max(f[v][0], f[v][1]);  // f[][] is the standard DP array
        f[u][1] += f[v][0];
        g[u][0] += max(f[v][0], f[v][1]);  // g[][] array only counts information of itself and light children
        g[u][1] += f[v][0];
      }
    }
    
    void PushUp(int u) {
      matr2[u] = matr1[u];  // matr1 is single-point plus light children info, matr2 is range info
      if (bstch[u][0]) matr2[u] = matr2[bstch[u][0]] * matr2[u];
      // Note the transition direction, but if matrix multiplication is defined differently, the direction may also differ
      if (bstch[u][1]) matr2[u] = matr2[u] * matr2[bstch[u][1]];
    }
    
    int getmx2(int u) { return max(matr2[u].M[0][0], matr2[u].M[0][1]); }
    
    int getmx1(int u) { return max(getmx2(u), matr2[u].M[1][0]); }
    
    int SBuild(int l, int r) {
      if (l > r) return 0;
      int tot = 0;
      for (int i = l; i <= r; i++) tot += lsiz[stk[i]];
      for (int i = l, sumn = lsiz[stk[l]]; i <= r; i++, sumn += lsiz[stk[i]])
        if (sumn * 2 >= tot)  // It is the centroid
        {
          int lch = SBuild(l, i - 1), rch = SBuild(i + 1, r);
          bstch[stk[i]][0] = lch;
          bstch[stk[i]][1] = rch;
          trfa[lch] = trfa[rch] = stk[i];
          PushUp(stk[i]);  // Aggregate range information
          return stk[i];
        }
      return 0;
    }
    
    int Build(int u) {
      for (int pos = u; pos; pos = son[pos]) vis[pos] = true;
      for (int pos = u; pos; pos = son[pos])
        for (edge *p = Adj[pos]; p != NULL; p = p->nxt)
          if (!vis[p->to])  // Is a light child
          {
            int v = p->to, ret = Build(v);
            trfa[ret] = pos;  // Connect light child's treefa[]
          }
      tp = 0;
      for (int pos = u; pos; pos = son[pos]) stk[++tp] = pos;  // Extract the heavy chain
      int ret = SBuild(1, tp);  // Perform a separate SBuild on the heavy chain
      return ret;               // Return the root of the binary tree for the current heavy chain
    }
    
    void Modify(int u, int val) {
      matr1[u].M[1][0] += val - w[u];
      w[u] = val;
      for (int pos = u; pos; pos = trfa[pos])
        if (trfa[pos] && bstch[trfa[pos]][0] != pos && bstch[trfa[pos]][1] != pos) {
          matr1[trfa[pos]].M[0][0] -= getmx1(pos);
          matr1[trfa[pos]].M[0][1] = matr1[trfa[pos]].M[0][0];
          matr1[trfa[pos]].M[1][0] -= getmx2(pos);
          PushUp(pos);
          matr1[trfa[pos]].M[0][0] += getmx1(pos);
          matr1[trfa[pos]].M[0][1] = matr1[trfa[pos]].M[0][0];
          matr1[trfa[pos]].M[1][0] += getmx2(pos);
        } else
          PushUp(pos);
    }
    
    int read() {
      int ret = 0, f = 1;
      char c = 0;
      while (c < '0' || c > '9') {
        c = getchar();
        if (c == '-') f = -f;
      }
      ret = 10 * ret + c - '0';
      while (true) {
        c = getchar();
        if (c < '0' || c > '9') break;
        ret = 10 * ret + c - '0';
      }
      return ret * f;
    }
    
    void print(int x) {
      if (x == 0) return;
      print(x / 10);
      putchar(x % 10 + '0');
    }
    
    int main() {
      scanf("%d %d", &n, &m);
      for (int i = 1; i <= n; i++) w[i] = read();
      int u, v;
      for (int i = 1; i < n; i++) {
        u = read(), v = read();
        AddEdge(u, v);
      }
      DFS(1, -1);
      // Find the heavy child
      DFS2(1, -1);
      // Compute initial DP values; can also be done in Build(), but this unifies the style with heavy-light decomposition
      for (int i = 1; i <= n; i++) {
        matr1[i].M[0][0] = matr1[i].M[0][1] = g[i][0];
        matr1[i].M[1][0] = g[i][1], matr1[i].M[1][1] = -INF;  // Initialize matrices
      }
      root = Build(1);  // root is the centroid of the heavy chain containing the root node
      int lastans = 0;
      for (int i = 1; i <= m; i++) {
        u = read(), v = read();
        u ^= lastans;  // Forced online
        Modify(u, v);
        lastans = getmx1(root);  // Directly take the value
        if (lastans == 0)
          putchar('0');
        else
          print(lastans);
        putchar('\n');
      }
      return 0;
    }
    ```

## References

[Luogu P4211 [LNOI2014] LCA | Global Balanced Binary Tree](https://www.luogu.com.cn/blog/nederland/globalbst)
