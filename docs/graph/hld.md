author: GoodCoder666, Ir1d, Marcythm, ouuan, hsfzLZH1, Xeonacid, greyqz, Chrogeek, ftxj, sshwy, LuoshuiTianyi, hyp1231, sun2snow, Desmos666-xh

## Introduction

Heavy-Light Decomposition (HLD) is a technique used to decompose a tree into several chains, allowing us to maintain information about paths on the tree.

Specifically, it decomposes the entire tree into a set of chains, combining them into a linear structure, which can then be maintained using other data structures.

**Heavy-Light Decomposition** (commonly known as HLD or chain decomposition) has several forms, such as **Heavy-Light Decomposition** (which we refer to by default), **Long-Path Decomposition**, and the decomposition used in Link/Cut Trees (sometimes called "preferred-path decomposition"). In most cases (unless specified otherwise), "Heavy-Light Decomposition" refers to the heavy-light variant.

Heavy-Light Decomposition can divide any path on a tree into no more than $O(\log n)$ continuous chains, where all nodes on each chain have strictly increasing depths from top to bottom (i.e., it is a bottom-up chain, and the LCA of all nodes on the chain serves as one of its endpoints).

Heavy-Light Decomposition also ensures that the DFS order of the nodes on each partitioned chain is contiguous. This makes it convenient to use sequence-maintaining data structures (such as Segment Trees) to maintain tree path information. For example:

1. Modifying the values of all points on **the path between two nodes on a tree**.
2. Querying the **sum/extremum/other information (which can be maintained by data structures on a sequence and is easy to merge)** of node weights on **the path between two nodes on a tree**.

In addition to working with data structures to maintain path information, HLD can also be used to find the LCA in $O(\log n)$ time (with a small constant factor). In certain problems, its properties can be flexibly utilized in other creative ways.

## Heavy-Light Decomposition

Let us introduce some definitions:

The **heavy child** of a node is defined as the child with the largest subtree among all its children. If there are multiple children with the maximum subtree size, we arbitrarily choose one. If the node has no children, it has no heavy child.

**Light children** are defined as all the remaining children.

An edge from a node to its heavy child is a **heavy edge**.

Edges to other light children are **light edges**.

Several heavy edges connected end-to-end form a **heavy chain**.

Treating single isolated nodes as heavy chains as well, the entire tree is partitioned into a set of heavy chains.

As shown in the figure:

![HLD](./images/hld-1.svg)

## Implementation

In this article, Heavy-Light Decomposition is implemented using two DFS passes. The pseudocode is as follows:

The first DFS records each node's parent ($\textit{father}$), depth ($\textit{depth}$), subtree size ($\textit{size}$), and heavy child ($\textit{hson}$).

$$
\begin{array}{l}
\text{TREE-BUILD }(u,\textit{dep}) \\
\begin{array}{ll}
1 & u.\textit{hson}\gets 0 \\
2 & u.\textit{hson}.\textit{size}\gets 0 \\
3 & u.\textit{depth}\gets \textit{dep} \\
4 & u.\textit{size}\gets 1 \\
5 & \textbf{for }\text{each son }v\text{ of }u \\
6 & \qquad u.\textit{size}\gets u.\textit{size} + \text{TREE-BUILD }(v,\textit{dep}+1) \\
7 & \qquad v.\textit{father}\gets u \\
8 & \qquad \textbf{if }v.\textit{size}> u.\textit{hson}.\textit{size} \\
9 & \qquad \qquad u.\textit{hson}\gets v \\
10 & \textbf{return } u.\textit{size}
\end{array}
\end{array}
$$

The second DFS records the top of the chain containing the node ($\textit{top}$, which should be initialized to the node itself), the DFS order when traversing heavy edges first ($\textit{dfn}$), and the node ID corresponding to each DFS order ($\textit{rank}$).

$$
\begin{array}{l}
\text{TREE-DECOMPOSITION }(u,\textit{top}) \\
\begin{array}{ll}
1 & u.\textit{top}\gets \textit{top} \\
2 & \textit{tot}\gets \textit{tot}+1\\
3 & u.\textit{dfn}\gets \textit{tot} \\
4 & \textit{rank}(\textit{tot})\gets u \\
5 & \textbf{if }u.\textit{hson}\text{ is not }0 \\
6 & \qquad \text{TREE-DECOMPOSITION }(u.\textit{hson},\textit{top}) \\
7 & \qquad \textbf{for }\text{each son }v\text{ of }u \\
8 & \qquad \qquad \textbf{if }v\text{ is not }u.\textit{hson} \\
9 & \qquad \qquad \qquad \text{TREE-DECOMPOSITION }(v,v) 
\end{array}
\end{array}
$$

Below is the code implementation.

Let us first state some definitions:

- $\operatorname{fa}(x)$ denotes the parent of node $x$ in the tree.
- $\operatorname{dep}(x)$ denotes the depth of node $x$ in the tree.
- $\operatorname{siz}(x)$ denotes the number of nodes in the subtree of node $x$.
- $\operatorname{son}(x)$ denotes the **heavy child** of node $x$.
- $\operatorname{top}(x)$ denotes the top node (minimum depth) of the **heavy chain** containing node $x$.
- $\operatorname{dfn}(x)$ denotes the **DFS order** of node $x$, which is also its index in the Segment Tree.
- $\operatorname{rnk}(x)$ denotes the node ID corresponding to the given DFS order, satisfying $\operatorname{rnk}(\operatorname{dfn}(x))=x$.

We use two DFS passes to preprocess these values. The first DFS computes $\operatorname{fa}(x)$, $\operatorname{dep}(x)$, $\operatorname{siz}(x)$, and $\operatorname{son}(x)$, while the second DFS computes $\operatorname{top}(x)$, $\operatorname{dfn}(x)$, and $\operatorname{rnk}(x)$.

```cpp
void dfs1(int u, int f) {
  fa[u] = f, dep[u] = dep[f] + 1, siz[u] = 1;
  for (auto v : G[u]) {
    if (v == f) continue;
    dfs1(v, u);
    siz[u] += siz[v];
    if (siz[v] > siz[son[u]]) son[u] = v;
  }
}

void dfs2(int u, int ftop) {
  top[u] = ftop, dfn[u] = ++idx, rnk[idx] = u;
  if (son[u]) dfs2(son[u], ftop);
  for (auto v : G[u])
    if (v != son[u] && v != fa[u]) dfs2(v, v);
}
```

## Properties of Heavy-Light Decomposition

**Every node in the tree belongs to exactly one heavy chain**.

The starting node of a heavy chain is never a heavy child (because the starting node of a heavy chain is either the root or a light child of its parent).

All heavy chains **completely partition** the entire tree.

During traversal, **heavy edges are visited first**. Consequently, in the final DFS order of the tree, the DFS order of nodes within any heavy chain is contiguous. Sorting the sequence by DFN yields the decomposed chains.

The DFS order of nodes within any subtree is contiguous.

We can observe that whenever we move downwards across a **light edge**, the size of the containing subtree is at least halved.

Therefore, for any path on the tree, we can split it into two parts going downwards from the [LCA](./lca.md) towards each endpoint, each taking at most $O(\log n)$ steps. Thus, every path on the tree can be split into no more than $O(\log n)$ heavy chains.

??? info "How to Adversarially Hack HLD"
    In general, the constant factor in HLD's $O(\log n)$ complexity is quite small and hard to hack. To hack it, one would need to construct a binary tree with a very low depth.
    
    Thus, we can consider a compromise approach.
    
    We construct a binary tree with $\sqrt{n}$ nodes. For each edge from a node to its child, we replace it with a chain of length $\sqrt{n}$.
    
    This allows us to increase the number of random queries switching between heavy and light chains to an average of $\frac{\log n}{2}$ times, while maintaining a depth of $O(\sqrt{n} \log n)$.
    
    Adding a bunch of random leaves might successfully hack HLD. However, since HLD has a very small constant factor, it might still pass.

## Common Applications

### Path Maintenance

To find the sum of weights on the path between two nodes using Heavy-Light Decomposition, the pseudocode is as follows:

$$
\begin{array}{l}
\text{TREE-PATH-SUM }(u,v) \\
\begin{array}{ll}
1 & \textit{tot}\gets 0 \\
2 & \textbf{while }u.\textit{top}\text{ is not }v.\textit{top} \\
3 & \qquad \textbf{if }u.\textit{top}.\textit{depth}< v.\textit{top}.\textit{depth} \\
4 & \qquad \qquad \text{SWAP}(u, v) \\
5 & \qquad \textit{tot}\gets \textit{tot} + \text{sum of values between }u\text{ and }u.\textit{top} \\
6 & \qquad u\gets u.\textit{top}.\textit{father} \\
7 & \textit{tot}\gets \textit{tot} + \text{sum of values between }u\text{ and }v \\
8 & \textbf{return } \textit{tot} 
\end{array}
\end{array}
$$

The DFS order along a chain is contiguous, so we can maintain it using a Segment Tree or a Fenwick Tree.

In each step, we pick the endpoint with the greater depth and jump up its chain until both nodes lie on the same chain.

The same jumping structure applies to maintaining and querying other types of path information.

### Subtree Maintenance

Sometimes we need to maintain information on subtrees, such as adding a value $v$ to all nodes in the subtree rooted at $x$.

During the DFS, the DFS orders of all nodes within any subtree are contiguous.

Each node records a `bottom` variable representing the node at the end of the contiguous interval of its subtree.

This transforms subtree information into a contiguous interval query.

### Finding the Lowest Common Ancestor

We continuously jump up heavy chains. When both nodes land on the same heavy chain, the node with the smaller depth is the LCA.

When jumping up heavy chains, we always need to jump from the top of the chain that has the greater depth.

Reference code:

```cpp
int lca(int u, int v) {
  while (top[u] != top[v]) {
    if (dep[top[u]] > dep[top[v]])
      u = fa[top[u]];
    else
      v = fa[top[v]];
  }
  return dep[u] > dep[v] ? v : u;
}
```

### Root-Changing Operations (Rerooting)

Consider a new class of problems: in addition to the basic operations supported by HLD, a root-changing (rerooting) operation is introduced.

Since the information maintained by HLD is static and does not support dynamic modifications (in terms of structure), and it is too expensive to re-preprocess the information after every root change, we need to make full use of the previously obtained information to handle root changes efficiently.

For path modification and query operations, since the simple path between two nodes on a tree is unique, it remains unchanged and can be processed normally.

For subtree modification and query operations, the general idea is to map the subtree under the new root back to the original subtree. This requires case analysis based on the relative positions of the operation's target node $u$, the new root of the tree ($\textit{root}$), and the original root of the tree. For specific details, see the [example problem below](#example-problems) ("LOJ 139. Heavy-Light Decomposition").

## Example Problems

We will demonstrate how to apply Heavy-Light Decomposition through several examples, starting with a classic template problem.

???+ example "[「ZJOI2008」Tree Statistics](https://loj.ac/problem/10138)"
    Given a static tree with $n$ nodes where each node has a weight, support $q$ operations of three types:
    
    1. Modify the weight of a single node;
    2. Query the maximum weight on the path between $u$ and $v$;
    3. Query the sum of weights on the path between $u$ and $v$.
    
    It is guaranteed that $1\le n\le 30000$ and $0\le q\le 200000$.
    
    ??? note "Solution"
        According to the problem statement and the properties mentioned earlier, the Segment Tree needs to support three operations:
        
        1. Point update;
        2. Range maximum query;
        3. Range sum query.
        
        Point updates are very easy to implement.
        
        Since the DFS order of a subtree is contiguous (regardless of HLD), modifying the subtree of a node only requires modifying this single contiguous DFS order interval.
        
        The main challenge is how to modify/query the path between two nodes.
        
        Consider how we **find the LCA using Binary Lifting**. First, we **bring both nodes to the same depth, and then jump both nodes upwards together**. We can use a similar philosophy in Heavy-Light Decomposition.
        
        During the upward jumps, if the current node is on a heavy chain, we jump to the top of that heavy chain; if the current node is not on a heavy chain, we jump up by one edge. We repeat this until both nodes are the same. Along the way, we update/query interval information.
        
        For each query, we pass through at most $O(\log n)$ heavy chains, and the Segment Tree operations on each heavy chain take $O(\log n)$ time. Thus, the total time complexity is $O(n\log n+q\log^2 n)$. In practice, the number of heavy chains rarely reaches $O(\log n)$ (though it can be forced to the worst case using a complete binary tree), so HLD generally has a very small constant factor in practice.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <cstring>
        #include <iostream>
        #define lc o << 1
        #define rc o << 1 | 1
        constexpr int MAXN = 60010;
        constexpr int inf = 2e9;
        int n, a, b, w[MAXN], q, u, v;
        int cur, h[MAXN], nxt[MAXN], p[MAXN];
        int siz[MAXN], top[MAXN], son[MAXN], dep[MAXN], fa[MAXN], dfn[MAXN], rnk[MAXN],
            cnt;
        char op[10];
        
        void add_edge(int x, int y) {  // Add edge
          cur++;
          nxt[cur] = h[x];
          h[x] = cur;
          p[cur] = y;
        }
        
        struct SegTree {
          int sum[MAXN * 4], maxx[MAXN * 4];
        
          void build(int o, int l, int r) {
            if (l == r) {
              sum[o] = maxx[o] = w[rnk[l]];
              return;
            }
            int mid = (l + r) >> 1;
            build(lc, l, mid);
            build(rc, mid + 1, r);
            sum[o] = sum[lc] + sum[rc];
            maxx[o] = std::max(maxx[lc], maxx[rc]);
          }
        
          int query1(int o, int l, int r, int ql, int qr) {  // Query max
            if (l > qr || r < ql) return -inf;
            if (ql <= l && r <= qr) return maxx[o];
            int mid = (l + r) >> 1;
            return std::max(query1(lc, l, mid, ql, qr), query1(rc, mid + 1, r, ql, qr));
          }
        
          int query2(int o, int l, int r, int ql, int qr) {  // Query sum
            if (l > qr || r < ql) return 0;
            if (ql <= l && r <= qr) return sum[o];
            int mid = (l + r) >> 1;
            return query2(lc, l, mid, ql, qr) + query2(rc, mid + 1, r, ql, qr);
          }
        
          void update(int o, int l, int r, int x, int t) {  // Update
            if (l == r) {
              maxx[o] = sum[o] = t;
              return;
            }
            int mid = (l + r) >> 1;
            if (x <= mid)
              update(lc, l, mid, x, t);  // Update left and right respectively
            else
              update(rc, mid + 1, r, x, t);
            sum[o] = sum[lc] + sum[rc];
            maxx[o] = std::max(maxx[lc], maxx[rc]);
          }
        } st;
        
        void dfs1(int o) {
          son[o] = -1;
          siz[o] = 1;
          for (int j = h[o]; j; j = nxt[j])
            if (!dep[p[j]]) {
              dep[p[j]] = dep[o] + 1;
              fa[p[j]] = o;
              dfs1(p[j]);
              siz[o] += siz[p[j]];
              if (son[o] == -1 || siz[p[j]] > siz[son[o]]) son[o] = p[j];
            }
        }
        
        void dfs2(int o, int t) {
          top[o] = t;
          cnt++;
          dfn[o] = cnt;
          rnk[cnt] = o;
          if (son[o] == -1) return;
          dfs2(son[o], t);
          for (int j = h[o]; j; j = nxt[j])
            if (p[j] != son[o] && p[j] != fa[o]) dfs2(p[j], p[j]);
        }
        
        int querymax(int x, int y) {  // Query, refer to main function
          int ret = -inf, fx = top[x], fy = top[y];
          while (fx != fy) {
            if (dep[fx] >= dep[fy])
              ret = std::max(ret, st.query1(1, 1, n, dfn[fx], dfn[x])), x = fa[fx];
            else
              ret = std::max(ret, st.query1(1, 1, n, dfn[fy], dfn[y])), y = fa[fy];
            fx = top[x];
            fy = top[y];
          }
          if (dfn[x] < dfn[y])
            ret = std::max(ret, st.query1(1, 1, n, dfn[x], dfn[y]));
          else
            ret = std::max(ret, st.query1(1, 1, n, dfn[y], dfn[x]));
          return ret;
        }
        
        int querysum(int x, int y) {
          int ret = 0, fx = top[x], fy = top[y];
          while (fx != fy) {
            if (dep[fx] >= dep[fy])
              ret += st.query2(1, 1, n, dfn[fx], dfn[x]), x = fa[fx];
            else
              ret += st.query2(1, 1, n, dfn[fy], dfn[y]), y = fa[fy];
            fx = top[x];
            fy = top[y];
          }
          if (dfn[x] < dfn[y])
            ret += st.query2(1, 1, n, dfn[x], dfn[y]);
          else
            ret += st.query2(1, 1, n, dfn[y], dfn[x]);
          return ret;
        }
        
        using std::cin;
        using std::cout;
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n;
          for (int i = 1; i < n; i++) cin >> a >> b, add_edge(a, b), add_edge(b, a);
          for (int i = 1; i <= n; i++) cin >> w[i];
          dep[1] = 1;
          dfs1(1);
          dfs2(1, 1);
          st.build(1, 1, n);
          cin >> q;
          while (q--) {
            cin >> op >> u >> v;
            if (!strcmp(op, "CHANGE")) st.update(1, 1, n, dfn[u], v);
            if (!strcmp(op, "QMAX")) cout << querymax(u, v) << '\n';
            if (!strcmp(op, "QSUM")) cout << querysum(u, v) << '\n';
          }
          return 0;
        }
        ```

Next is a template problem for HLD with root-changing operations.

???+ example "[LOJ 139. Heavy-Light Decomposition](https://loj.ac/p/139)"
    Given a tree with $n$ nodes (with $1$ as the initial root), support $m$ operations of the following types:
    
    - Change root: set node $u$ as the new root of the tree.
    - Path modification: add $w$ to the weights of all nodes on the simple path between node $u$ and node $v$ (including both endpoints).
    - Subtree modification: add $w$ to the weights of all nodes in the subtree rooted at node $u$.
    - Path query: query the sum of weights of all nodes on the simple path between node $u$ and node $v$ (including both endpoints).
    - Subtree query: query the sum of weights of all nodes in the subtree rooted at node $u$.
    
    $1 \le n,m \le 10^5$.
    
    ??? note "Solution"
        First, run a DFS rooted at $1$ to preprocess the necessary information for HLD. For convenience, we refer to the tree rooted at $1$ as the "original tree", and the tree after multiple root changes as the "current tree". During the operations, we need to maintain $\textit{root}$ as the current root of the tree. Since the Segment Tree stores information based on the DFS order of the original tree, every query and modification operation on the current tree must be translated into equivalent operations on the original tree.
        
        For root-changing operations, we simply update $\textit{root} \gets u$. For path operations, since path definitions are invariant under rerooting, we can perform them directly on the original tree.
        
        We focus on the subtree operations. We perform a case analysis based on the relative positions of $u$ and $\textit{root}$:
        
        - $u = \textit{root}$: This is a special case, equivalent to operating on the entire tree. Therefore, we can directly apply lazy tags or query the root node of the Segment Tree.
        - $u$ is an ancestor of $\textit{root}$ in the original tree, meaning $u$ lies on the simple path from $1$ to $\textit{root}$.
        
        This is the most noteworthy case. Define $v$ as the node with the minimum depth on the simple path from $u$ to $\textit{root}$ in the original tree (excluding $u$). It turns out that the portion of the original tree outside of $v$ and its subtree corresponds precisely to $u$ and its subtree in the current tree.
        
        Consider how to efficiently find $v$. We first set $v \gets \textit{root}$, and then jump up heavy chains until $\operatorname{dep}(\operatorname{top}(v)) \le \operatorname{dep}(u) + 1$.
        
        - If $\operatorname{dep}(\operatorname{top}(v)) = \operatorname{dep}(u) + 1$, we set $v \gets \operatorname{top}(v)$. At this point, $v$ is a light child of $u$.
        - If $\operatorname{dep}(\operatorname{top}(v)) < \operatorname{dep}(u) + 1$, which means $\operatorname{dep}(\operatorname{top}(v)) \le \operatorname{dep}(u)$, it implies that $u$ and $v$ are on the same heavy chain. By the property that DFS orders along the same heavy chain are contiguous, the required $v$ must satisfy $\operatorname{dfn}(v) = \operatorname{dfn}(u) + 1$. Thus, we can set $v \gets \operatorname{rnk}(\operatorname{dfn}(u) + 1)$.
        
        Note that these two cases can be unified: after jumping up, we can directly set
        
        $$
        v\gets\operatorname{rnk}(\operatorname{dfn}(\operatorname{top}(v))+\operatorname{dep}(u)+1-\operatorname{dep}(\operatorname{top}(v))).
        $$
        
        It is easy to verify that the $v$ found using this expression is equivalent to the one found via case analysis. This expression is used in the reference implementation.
        
        Since the interval covered by $v$'s subtree is $[\operatorname{dfn}(v), \operatorname{dfn}(v) + \operatorname{siz}(v))$, we only need to operate on $[1, \operatorname{dfn}(v)) \cup [\operatorname{dfn}(v) + \operatorname{siz}(v), n]$.
        - Other cases: Root changes do not affect $u$'s subtree in these cases, so we can maintain it normally.
        
        The time complexity is the same as the version without root changes, both being $O(n\log^2 n)$.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        #include <vector>
        
        using lint = long long;
        constexpr int N = 1e5 + 10;
        
        int n, m, root, a[N];
        std::vector<int> G[N];
        
        int idx, fa[N], dep[N], siz[N], son[N], top[N], dfn[N], rnk[N];
        
        struct SegmentTree {  // Segment tree implementation for range add and range sum
          lint sum[N << 2], lzy[N << 2];
        
          void maketag(int u, int l, int r, lint x) {
            sum[u] += (r - l + 1) * x;
            lzy[u] += x;
          }
        
          void pushup(int u) { sum[u] = sum[u << 1] + sum[u << 1 | 1]; }
        
          void pushdown(int u, int l, int r) {
            int mid = l + r >> 1;
            maketag(u << 1, l, mid, lzy[u]);
            maketag(u << 1 | 1, mid + 1, r, lzy[u]);
            lzy[u] = 0;
          }
        
          void build(int u, int l, int r) {
            if (l == r) {
              sum[u] = a[rnk[l]];
              return;
            }
            int mid = l + r >> 1;
            build(u << 1, l, mid), build(u << 1 | 1, mid + 1, r);
            pushup(u);
          }
        
          void upd(int u, int l, int r, int ql, int qr, lint x) {
            if (ql <= l && r <= qr) {
              maketag(u, l, r, x);
              return;
            }
            int mid = l + r >> 1;
            pushdown(u, l, r);
            if (ql <= mid) upd(u << 1, l, mid, ql, qr, x);
            if (qr > mid) upd(u << 1 | 1, mid + 1, r, ql, qr, x);
            pushup(u);
          }
        
          lint ask(int u, int l, int r, int ql, int qr) {
            if (ql <= l && r <= qr) return sum[u];
            int mid = l + r >> 1;
            pushdown(u, l, r);
            if (qr <= mid) return ask(u << 1, l, mid, ql, qr);
            if (ql > mid) return ask(u << 1 | 1, mid + 1, r, ql, qr);
            return ask(u << 1, l, mid, ql, qr) + ask(u << 1 | 1, mid + 1, r, ql, qr);
          }
        } T;
        
        void dfs1(int u, int f) {  // Heavy-light decomposition preprocessing 1
          fa[u] = f, dep[u] = dep[f] + 1, siz[u] = 1;
          for (auto v : G[u]) {
            if (v == f) continue;
            dfs1(v, u);
            siz[u] += siz[v];
            if (siz[v] > siz[son[u]]) son[u] = v;
          }
        }
        
        void dfs2(int u, int tp) {  // Heavy-light decomposition preprocessing 2
          top[u] = tp, dfn[u] = ++idx, rnk[idx] = u;
          if (son[u]) dfs2(son[u], tp);
          for (auto v : G[u])
            if (v != fa[u] && v != son[u]) dfs2(v, v);
        }
        
        void modify_path(int u, int v, int w) {  // Standard heavy-light decomposition
          while (top[u] != top[v]) {
            if (dep[top[u]] < dep[top[v]]) std::swap(u, v);
            T.upd(1, 1, n, dfn[top[u]], dfn[u], w);
            u = fa[top[u]];
          }
          if (dep[u] < dep[v]) std::swap(u, v);
          T.upd(1, 1, n, dfn[v], dfn[u], w);
        }
        
        void modify_subtree(int u, int w) {
          if (u == root)
            T.maketag(1, 1, n, w);
          else if (dfn[u] <= dfn[root] && dfn[root] <= dfn[u] + siz[u] - 1) {
            int v = root;
            while (dep[top[v]] > dep[u] + 1) v = fa[top[v]];  // Jump upwards
            v = rnk[dfn[top[v]] + dep[u] + 1 - dep[top[v]]];  // Calculate v
            // The above line can be replaced with the following two:
            // if (dep[top[v]] == dep[u] + 1) v = top[v];
            // else if (dep[top[v]] < dep[u] + 1) v = rnk[dfn[u] + 1];
            if (1 <= dfn[v] - 1) T.upd(1, 1, n, 1, dfn[v] - 1, w);
            if (dfn[v] + siz[v] <= n) T.upd(1, 1, n, dfn[v] + siz[v], n, w);
          } else
            T.upd(1, 1, n, dfn[u], dfn[u] + siz[u] - 1, w);
        }
        
        lint query_path(int u, int v) {  // Standard heavy-light decomposition
          lint res = 0;
          while (top[u] != top[v]) {
            if (dep[top[u]] < dep[top[v]]) std::swap(u, v);
            res += T.ask(1, 1, n, dfn[top[u]], dfn[u]);
            u = fa[top[u]];
          }
          if (dep[u] < dep[v]) std::swap(u, v);
          res += T.ask(1, 1, n, dfn[v], dfn[u]);
          return res;
        }
        
        lint query_subtree(int u) {
          if (u == root) return T.sum[1];
          if (dfn[u] <= dfn[root] && dfn[root] <= dfn[u] + siz[u] - 1) {
            int v = root;
            while (dep[top[v]] > dep[u] + 1) v = fa[top[v]];
            v = rnk[dfn[top[v]] + dep[u] + 1 - dep[top[v]]];
            lint res = 0;
            if (1 <= dfn[v] - 1) res += T.ask(1, 1, n, 1, dfn[v] - 1);
            if (dfn[v] + siz[v] <= n) res += T.ask(1, 1, n, dfn[v] + siz[v], n);
            return res;
          }
          return T.ask(1, 1, n, dfn[u], dfn[u] + siz[u] - 1);
        }
        
        int main() {
          std::cin.tie(nullptr)->sync_with_stdio(false);
          std::cin >> n, root = 1;
          for (int i = 1; i <= n; ++i) std::cin >> a[i];
          for (int i = 2, f; i <= n; ++i) {
            std::cin >> f;
            G[i].emplace_back(f);
            G[f].emplace_back(i);
          }
          dfs1(1, 0), dfs2(1, 1), T.build(1, 1, n);  // Preprocessing
          for (std::cin >> m; m; --m) {
            int op, u, v, w;
            std::cin >> op >> u;
            if (op == 1)
              root = u;  // Change root
            else if (op == 2)
              std::cin >> v >> w, modify_path(u, v, w);  // Modify path
            else if (op == 3)
              std::cin >> w, modify_subtree(u, w);  // Modify subtree
            else if (op == 4)
              std::cin >> v, std::cout << query_path(u, v) << "\n";  // Query path
            else
              std::cout << query_subtree(u) << "\n";  // Query subtree
          }
          std::cout.flush();
          return 0;
        }
        ```

Finally, we present an interactive problem, which is an unconventional application of HLD.

???+ example "[Nauuo and Binary Tree](https://loj.ac/problem/6669)"
    There is a binary tree rooted at $1$. You can query the distance between any two nodes and must determine the parent of each node.
    
    The number of nodes does not exceed $3000$, and you can make at most $30000$ queries.
    
    ??? note "Solution"
        First, we can determine the depth of each node using $n-1$ queries.
        
        Next, we consider determining the parents of nodes in increasing order of their depths. This ensures that whenever we determine the parent of a node, all of its ancestors are already known.
        
        Before determining the parent of a node, we perform Heavy-Light Decomposition on the known portion of the tree.
        
        To find the position of a new node $k$ within the subtree of $u$, we can query the distance between $k$ and the endpoint of the heavy chain containing $u$, which helps narrow down $k$'s position. See the diagram below for details:
        
        ![](./images/hld-2.svg)
        
        Here, the red dashed line is a heavy chain, $d$ is the query result $\operatorname{dis}(k, \operatorname{bot}(u))$, and the depth of $v$ is $(\operatorname{dep}(k) + \operatorname{dep}(\operatorname{bot}(u)) - d) / 2$.
        
        Thus, if $v$ has only one child, $k$'s parent is $v$; otherwise, we can recursively search for $k$'s parent in the subtree of $w$.
        
        The time complexity is $O(n^2)$, and the query complexity is $O(n\log n)$.
        
        Specifically, let $T(n)$ be the number of queries required in the worst case to find the position of a new node in a tree of size $n$:
        
        $$
        T(n)\le
        \begin{cases}
        0&n=1\\
        T\left(\left\lfloor\frac{n-1}2\right\rfloor\right)+1&n\ge2
        \end{cases}
        $$
        
        $2999 + \sum_{i=1}^{2999} T(i) \le 29940$. In fact, while this upper bound can theoretically be reached by specially constructed test cases, introducing a small random perturbation (such as using an unstable sorting algorithm when sorting by depth) makes it very difficult for the query count to exceed $21000$.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <cstdio>
        #include <iostream>
        
        using namespace std;
        
        constexpr int N = 3010;
        
        int n, fa[N], ch[N][2], dep[N], siz[N], son[N], bot[N], id[N];
        
        int query(int u, int v) {
          printf("? %d %d\n", u, v);
          fflush(stdout);
          int d;
          scanf("%d", &d);
          return d;
        }
        
        void setFather(int u, int v) {
          fa[v] = u;
          if (ch[u][0])
            ch[u][1] = v;
          else
            ch[u][0] = v;
        }
        
        void dfs(int u) {
          if (ch[u][0]) dfs(ch[u][0]);
          if (ch[u][1]) dfs(ch[u][1]);
        
          siz[u] = siz[ch[u][0]] + siz[ch[u][1]] + 1;
        
          if (ch[u][1])
            son[u] = int(siz[ch[u][0]] < siz[ch[u][1]]);
          else
            son[u] = 0;
        
          if (ch[u][son[u]])
            bot[u] = bot[ch[u][son[u]]];
          else
            bot[u] = u;
        }
        
        void solve(int u, int k) {
          if (!ch[u][0]) {
            setFather(u, k);
            return;
          }
          int d = query(k, bot[u]);
          int v = bot[u];
          while (dep[v] > (dep[k] + dep[bot[u]] - d) / 2) v = fa[v];
          int w = ch[v][son[v] ^ 1];
          if (w)
            solve(w, k);
          else
            setFather(v, k);
        }
        
        int main() {
          int i;
        
          scanf("%d", &n);
        
          for (i = 2; i <= n; ++i) {
            id[i] = i;
            dep[i] = query(1, i);
          }
        
          sort(id + 2, id + n + 1, [](int x, int y) { return dep[x] < dep[y]; });
        
          for (i = 2; i <= n; ++i) {
            dfs(1);
            solve(1, id[i]);
          }
        
          printf("!");
          for (i = 2; i <= n; ++i) printf(" %d", fa[i]);
          printf("\n");
          fflush(stdout);
        
          return 0;
        }
        ```

## Long-Path Decomposition

Long-Path Decomposition is essentially another way of performing tree decomposition.

Define a **heavy child** as the child with the maximum subtree depth among all children of a node. If there are multiple children tied for the maximum depth, choose any one of them. If the node has no children, it has no heavy child.

Define **light children** as the remaining children.

An edge from a node to its heavy child is called a **heavy edge**.

Edges to other light children are called **light edges**.

Several consecutive heavy edges connected end-to-end form a **heavy chain**.

Treating singleton nodes as heavy chains as well, the entire tree is decomposed into several heavy chains.

As shown in the figure (this decomposition method can be viewed as either heavy-light decomposition or long-path decomposition):

![HLD](./images/hld-1.svg)

The implementation of long-path decomposition is similar to heavy-light decomposition and will not be elaborated here.

### Common Applications

First, we find that the number of light-edge switches on a path from any node to the root in long-path decomposition is at the level of $\sqrt{n}$.

??? info "How to construct test data to maximize the number of heavy-light edge switches"
    We can construct the following binary tree $T$:
    
    Suppose the parameter of the constructed binary tree is $D$.
    
    If $D \neq 0$, construct a binary tree with parameter $D-1$ on the left child, and a chain of length $2D-1$ on the right child.
    
    If $D = 0$, we can directly construct a single leaf node and terminate the recursion.
    
    A tree constructed in this manner guarantees that the path from the single leaf node to the root consists entirely of light edges, requiring a number of nodes on the scale of $D^2$.
    
    Choosing $D = \sqrt{n}$ suffices.

#### Long-Path Decomposition to Optimize DP

Generally, DPs that can be optimized using long-path decomposition have a state dimension representing the depth.

We can consider using long-path decomposition to optimize tree DP.

Specifically, the state of each node directly inherits the state of its heavy child, while the DP states of its light children are merged into it by brute force.

???+ example "[Codeforces 1009 F. Dominant Indices](http://codeforces.com/contest/1009/problem/F)"
    Given a rooted tree with $n$ vertices, rooted at vertex $1$.
    
    Define the depth array of vertex $x$ as an infinite sequence $[d_{x, 0}, d_{x, 1}, d_{x, 2}, \dots]$, where $d_{x, i}$ represents the number of vertices $y$ satisfying the following two conditions:
    
    - $x$ is an ancestor of $y$;
    - The simple path from $x$ to $y$ passes through exactly $i$ edges.
    
    The dominant index of the depth array of vertex $x$ (referred to as the dominant index of vertex $x$) is defined as an index $j$ satisfying:
    
    - For all $k < j$, $d_{x, k} < d_{x, j}$;
    - For all $k > j$, $d_{x, k} \le d_{x, j}$.
    
    Please compute the dominant index for each vertex in the tree.
    
    ??? note "Solution"
        Let $f_{i,j}$ denote the number of vertices in subtree $i$ that are at a distance $j$ from $i$.
        
        Direct brute-force transitions would yield a time complexity of $O(n^2)$.
        
        During each transition, we directly inherit the DP array and answer from the heavy child, and then update them based on this inheritance.
        
        First, we need to insert an element $1$ at the front of the heavy child's DP array, which represents the current node.
        
        Then, we brute-force merge the DP arrays of all light children with the DP array of the current node.
        
        Notice that since the length of a light child's DP array is equal to the length of the heavy chain it resides in, and the sum of the lengths of all heavy chains is $n$.
        
        That is to say, the total time complexity of directly merging the light children by brute force is $O(n)$.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        using namespace std;
        constexpr int N = 1000005;
        
        struct edge {
          int to, next;
        } e[N * 2];
        
        int head[N], tot, n;
        int d[N], fa[N], mx[N];
        int *f[N], g[N], mxp[N];
        int dfn[N];
        
        void add(int x, int y) {
          e[++tot] = edge{y, head[x]};
          head[x] = tot;
        }
        
        void dfs1(int x) {  // Insert a 1 for the first time
          d[x] = 1;
          for (int i = head[x]; i; i = e[i].next)
            if (e[i].to != fa[x]) {
              fa[e[i].to] = x;
              dfs1(e[i].to);
              d[x] = max(d[x], d[e[i].to] + 1);
              if (d[e[i].to] > d[mx[x]]) mx[x] = e[i].to;
            }
        }
        
        void dfs2(int x) {  // Second merge
          dfn[x] = ++*dfn;
          f[x] = g + dfn[x];
          if (mx[x]) dfs2(mx[x]);
          for (int i = head[x]; i; i = e[i].next)
            if (e[i].to != fa[x] && e[i].to != mx[x]) dfs2(e[i].to);
        }
        
        void getans(int x) {  // Brute-force merge to calculate answer
          if (mx[x]) {
            getans(mx[x]);
            mxp[x] = mxp[mx[x]] + 1;
          }
          f[x][0] = 1;
          if (f[x][mxp[x]] <= 1) mxp[x] = 0;
          for (int i = head[x]; i; i = e[i].next)
            if (e[i].to != fa[x] && e[i].to != mx[x]) {
              getans(e[i].to);
              int len = d[e[i].to];
              for (int j = 0; j <= len - 1; j++) {
                f[x][j + 1] += f[e[i].to][j];
                if (f[x][j + 1] > f[x][mxp[x]]) mxp[x] = j + 1;
                if (f[x][j + 1] == f[x][mxp[x]] && j + 1 < mxp[x]) mxp[x] = j + 1;
              }
            }
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n;
          for (int i = 1; i < n; i++) {
            int x, y;
            cin >> x >> y;
            add(x, y);
            add(y, x);
          }
          dfs1(1);
          dfs2(1);
          getans(1);
          for (int i = 1; i <= n; i++) cout << mxp[i] << '\n';
        }
        ```

Note that generally, the memory for the DP arrays is allocated contiguously for an entire heavy chain, with different nodes on the chain having different starting position pointers.

The length of the DP array can be calculated based on the deepest node in the subtree.

Of course, there are many techniques for optimizing DP with long-path decomposition, including but not limited to applying lazy tags, etc. They will not be further elaborated here.

Refer to [Zhoushuyu's Blog](https://www.cnblogs.com/zhoushuyu/p/9468669.html).

#### Long-Path Decomposition for $k$-th Ancestor Queries

That is, answering queries for the ancestor found by jumping up $k$ times from a given node to its parent.

First, assume we have precomputed the $2^i$-th ancestor for each node using binary lifting.

Now suppose we find the $2^i$-th ancestor of the queried node such that $2^i \le k < 2^{i+1}$.

We consider finding the nodes in its heavy chain and listing them in a table according to their depths. Let the length of the heavy chain be $d$.

At the same time, during preprocessing, find the 1st through $d$-th ancestors of the root node of each heavy chain, and also store them in a table.

According to the properties of long-path decomposition, $k - 2^i \le 2^i \le d$. This means we can find the $k$-th ancestor of this node in $O(1)$ time using the table of this heavy chain.

Preprocessing requires binary lifting to find the $2^i$-th ancestors, as well as preprocessing the tables corresponding to each heavy chain.

The preprocessing time complexity is $O(n \log n)$, and the query time complexity is $O(1)$.

## Practice Problems

- [Luogu P3379: [Template] Lowest Common Ancestor (LCA)](https://www.luogu.com.cn/problem/P3379) (HLD for LCA requires no data structures and can be used for practice)
- [JLOI 2014: Squirrel's New Home](https://loj.ac/problem/2236) (can also be solved using tree difference)
- [HAOI 2015: Tree Operations](https://loj.ac/problem/2125)
- [Luogu P3384: [Template] Heavy-Light Decomposition / Tree Decomposition](https://www.luogu.com.cn/problem/P3384)
- [Luogu P1505: [National Training Team] Travel](https://www.luogu.com.cn/problem/P1505)
- [NOI 2015: Package Manager](https://uoj.ac/problem/128)
- [SDOI 2011: Coloring](https://www.luogu.com.cn/problem/P2486)
- [SDOI 2014: Travel](https://hydro.ac/p/bzoj-P3531)
- [Luogu P3979: Distant Country](https://www.luogu.com.cn/problem/P3979)
- [POI 2014: Hotel Enhanced](https://hydro.ac/p/bzoj-P4543) (Long-path decomposition to optimize DP)
- [Raiders](https://hydro.ac/p/bzoj-P3252) (Long-path decomposition to optimize greedy algorithm)
