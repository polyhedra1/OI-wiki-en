Given a rooted tree, a coin is placed on a node. At any given moment, the coin moves to an adjacent node with equal probability. We want to find the expected distance for the coin to move to an adjacent node.

## Definitions

-   $T=(V,E)$: The tree under consideration
-   $d(u)$: The degree of node $u$
-   $w(u,v)$: The weight of the edge between node $u$ and node $v$
-   $p_u$: The parent node of node $u$
-   $\textit{root}$: The root node of the tree
-   $\textit{son}_u$: The set of children of node $u$
-   $\textit{sibling}_u$: The set of siblings of node $u$

## Expected Distance to Move to the Parent Node

Let $f(u)$ be the expected distance for the coin to move from node $u$ to its parent $p_u$. We have:

$$
f(u) = \cfrac{w(u,p_u) + \sum\limits_{v \in \textit{son}_u}(w(u,v) + f(v) + f(u))}{d(u)}
$$

The first part of the numerator represents moving directly to the parent, while the second part represents moving to a child, returning from that child, and then moving to the parent. The denominator $d(u)$ represents the equal probability of moving from node $u$ to any of its adjacent nodes.

Simplifying the expression:

$$
\begin{aligned}
    f(u) &= \cfrac{w(u,p_u) + \sum\limits_{v \in \textit{son}_u}(w(u,v) + f(v) + f(u))}{d(u)} \\
         &= \cfrac{w(u,p_u) + \sum\limits_{v \in \textit{son}_u}(w(u,v) + f(v)) + (d(u)-1)f(u)}{d(u)} \\
         &= w(u,p_u) + \sum\limits_{v \in \textit{son}_u}(w(u,v) + f(v)) \\
         &= \sum\limits_{(u,t) \in E}w(u,t) + \sum\limits_{v \in \textit{son}_u}f(v)
\end{aligned}
$$

For a leaf node $l$, the base case is $f(l) = w(p_l, l)$.

When all edge weights in the tree are $1$, the above expression simplifies to:

$$
f(u) = d(u) + \sum\limits_{v \in \textit{son}_u}f(v)
$$

This is the sum of the degrees of all nodes in the subtree of $u$, which is also equal to $2 \times (\text{size of subtree of } u) - 1$ (each edge contributes $2$ to the degree sum, except for the edge between $u$ and $p_u$, which contributes only $1$ to the degree sum of the subtree).

## Expected Distance to Move to a Child Node

Let $g(u)$ be the expected distance for the coin to move from the parent $p_u$ to its child $u$. We have:

$$
g(u) = \cfrac{w(p_u,u) + \left(w(p_u,p_{p_u})+g(p_u)+g(u)\right) + \sum\limits_{s \in \textit{sibling}_u}(w(p_u,s)+f(s)+g(u))}{d(p_u)}
$$

The first part of the numerator represents moving directly to child $u$, the second part represents moving to the parent of $p_u$, returning from there, and then moving to $u$, and the third part represents moving to a sibling of $u$, returning from there, and then moving to $u$. The denominator $d(p_u)$ represents the equal probability of moving from node $p_u$ to any of its adjacent nodes.

Simplifying the expression:

$$
\begin{aligned}
    g(u) &= \cfrac{w(p_u,u) + \left(w(p_u,p_{p_u})+g(p_u)+g(u)\right) + \sum\limits_{s \in \textit{sibling}_u}(w(p_u,s)+f(s)+g(u))}{d(p_u)} \\
         &= \cfrac{w(p_u,u) + w(p_u,p_{p_u}) + g(p_u) + \sum\limits_{s \in \textit{sibling}_u}\left(w(p_u,s)+f(s)\right)+(d(p_u)-1)g(u)}{d(p_u)} \\
         &= w(p_u,u) + w(p_u,p_{p_u}) + g(p_u) + \sum\limits_{s \in \textit{sibling}_u}(w(p_u,s)+f(s)) \\
         &= \sum\limits_{(p_u,t) \in E}w(p_u,t) + g(p_u) + \sum\limits_{s \in \textit{sibling}_u}f(s) \\
         &= \sum\limits_{(p_u,t) \in E}w(p_u,t) + g(p_u) + \left(f(p_u)-\sum\limits_{(p_u,t) \in E}w(p_u,t)-f(u)\right) \\
         &= g(p_u) + f(p_u) - f(u)
\end{aligned}
$$

The base case is $g(\text{root}) = 0$.

## Implementation (Unweighted Tree Example)

```cpp
vector<int> G[MAXN];

void dfs1(int u, int p) {
  f[u] = G[u].size();
  for (auto v : G[u]) {
    if (v == p) continue;
    dfs1(v, u);
    f[u] += f[v];
  }
}

void dfs2(int u, int p) {
  if (u != root) g[u] = g[p] + f[p] - f[u];
  for (auto v : G[u]) {
    if (v == p) continue;
    dfs2(v, u);
  }
}
```
