author: Backl1ght

The AHU algorithm is used to determine whether two rooted trees are isomorphic.

Another common approach for determining tree isomorphism is [Tree Hash](tree-hash.md).

Prerequisites: [Tree Basics](tree-basic.md), [Tree Centroid](tree-centroid.md)

It is recommended to study this along with the examples provided in the references.

## Definition of Tree Isomorphism

### Rooted Tree Isomorphism

For two rooted trees $T_1(V_1,E_1,r_1)$ and $T_2(V_2,E_2,r_2)$, if there exists a bijection $\varphi: V_1 \rightarrow V_2$ such that

$$
\forall u,v \in V_1,(u,v) \in E_1 \iff (\varphi(u),\varphi(v))  \in E_2
$$

**and** $\varphi(r_1)=r_2$ hold, then the rooted trees $T_1(V_1,E_1,r_1)$ and $T_2(V_2,E_2,r_2)$ are said to be isomorphic.

### Unrooted Tree Isomorphism

For two unrooted trees $T_1(V_1,E_1)$ and $T_2(V_2,E_2)$, if there exists a bijection $\varphi: V_1 \rightarrow V_2$ such that

$$
\forall u,v \in V_1,(u,v) \in E_1 \iff (\varphi(u),\varphi(v))  \in E_2
$$

holds, then the unrooted trees $T_1(V_1,E_1)$ and $T_2(V_2,E_2)$ are said to be isomorphic.

Simply put, if the nodes of tree $T_1$ can be relabeled such that tree $T_1$ and tree $T_2$ become **completely identical**, then the two trees are said to be isomorphic.

## Problem Reduction

The unrooted tree isomorphism problem can be reduced to the rooted tree isomorphism problem. The specific method is as follows:

For unrooted trees $T_1(V_1, E_1)$ and $T_2(V_2,E_2)$, first find **all** of their centroids respectively.

-   If the two unrooted trees have a different number of centroids, then the two trees are not isomorphic.
-   If the number of centroids for both unrooted trees is $1$, denoted as $c_1$ and $c_2$ respectively, then if the rooted tree $T_1(V_1,E_1,c_1)$ and the rooted tree $T_2(V_2,E_2,c_2)$ are isomorphic, the unrooted trees $T_1(V_1, E_1)$ and $T_2(V_2,E_2)$ are isomorphic; otherwise, they are not isomorphic.
-   If the number of centroids for both unrooted trees is $2$, denoted as $c_1,c'_1$ and $c_2,c'_2$ respectively, then if rooted tree $T_1(V_1,E_1,c_1)$ is isomorphic to rooted tree $T_2(V_2,E_2,c_2)$ **or** rooted tree $T_1(V_1,E_1,c'_1)$ is isomorphic to rooted tree $T_2(V_2,E_2,c_2)$, the unrooted trees $T_1(V_1, E_1)$ and $T_2(V_2,E_2)$ are isomorphic; otherwise, they are not isomorphic.

Therefore, after reducing the unrooted tree isomorphism problem to the rooted tree isomorphism problem using the method above, we only need to solve the latter.

If there is an algorithm that can solve the rooted tree isomorphism problem in $O(\left|V\right|)$ time, then according to the method above, the unrooted tree isomorphism problem can also be solved in $O(\left|V\right|)$ time.

## Naive AHU Algorithm

The naive AHU algorithm is based on bracket sequences (DFS parenthesis representation).

### Principle 1

We know that a valid bracket sequence corresponds uniquely to a rooted tree, and a tree's bracket sequence is formed by concatenating the bracket sequences of its subtrees. If we change the concatenation order of the subtrees' bracket sequences to obtain a new bracket sequence, the tree corresponding to the new bracket sequence is isomorphic to the tree corresponding to the original bracket sequence.

### Principle 2

The tree isomorphism relation is transitive. That is, if $T_1$ is isomorphic to $T_2$, and $T_2$ is isomorphic to $T_3$, then $T_1$ is isomorphic to $T_3$.

### Corollary

Consider the recursive algorithm for finding a tree's bracket sequence. We concatenate the bracket sequences of the subtrees during backtracking. During concatenation, sequences with smaller lexicographical order are concatenated first, and the final result is recorded as $NAME$.

Using the $NAME$ of the subtree rooted at node $r$ as the $NAME$ of node $r$, denoted as $NAME(r)$, then for rooted trees $T_1(V_1,E_1,r_1)$ and $T_2(V_2,E_2,r_2)$, if $NAME(r_1)=NAME(r_2)$, then $T_1$ and $T_2$ are isomorphic.

### Naming Algorithm

???+ note "Implementation"
    $$
    \begin{array}{ll}
    1 & \textbf{Input. } \text{A rooted tree }T\\
    2 & \textbf{Output. } \text{The name of rooted tree }T\\
    3 & \text{ASSIGN-NAME(u)}\\
    4 & \qquad \text{if  } u \text{  is a leaf}\\
    5 & \qquad \qquad \text{NAME(} u \text{) = (0)}\\
    6 & \qquad \text{else }\\
    7 & \qquad \qquad \text{for all children } v \text{ of } u\\
    8 & \qquad \qquad \qquad \text{ASSIGN-NAME(}v\text{)}\\
    9 & \qquad \text{sort the names of the children of }u\\
    10 & \qquad \text{concatenate the names of all children of }u\text{ to temp}\\
    11 & \qquad \text{NAME(} u \text{) = (temp)}
    \end{array}
    $$

### AHU Algorithm

???+ note "Implementation"
    $$
    \begin{array}{ll}
    1 & \textbf{Input. } \text{Two rooted trees }T_1(V_1,E_1,r_1)\text{ and }T_2(V_2,E_2,r_2) \\
    2 & \textbf{Output. } \text{Whether these two trees are isomorphic}\\
    3 & \text{AHU}(T_1(V_1,E_1,r_1), T_2(V_2,E_2,r_2))\\
    4 & \qquad \text{ASSIGN-NAME(}r_1\text{)}\\
    5 & \qquad \text{ASSIGN-NAME(}r_2\text{)}\\
    6 & \qquad \text{if  NAME}(r_1) = \text{NAME}(r_2)\\
    7 & \qquad \qquad \text{return true}\\
    8 & \qquad \text{else}\\
    9 & \qquad \qquad \text{return false}
    \end{array}
    $$

### Complexity Proof

For a rooted tree with $n$ nodes, assuming it is chain-shaped, the maximum length of a node name can be $n$. Thus, the complexity of the ASSIGN-NAME algorithm is a constant multiple of $1+2+\cdots+n$, which is $\Theta(n^2)$. Consequently, the complexity of the naive AHU algorithm is $O(n^2)$.

## Optimized AHU Algorithm

The drawback of the naive AHU algorithm is that the length of the tree's $NAME$ may become excessively long. We can optimize this aspect.

### Principle 1

Layer the tree, where the shortest distance from a node in the $i$-th layer to the root is $i$. The $NAME$ of a node located in the $i$-th layer can **solely** be obtained by concatenating the $NAME$s of the nodes located in the $(i+1)$-th layer.

### Principle 2

Within the same layer, a node's $NAME$ can be uniquely identified by its rank within that layer.

**Note** that the rank here applies to both trees. Assuming node $u$ is in the $i$-th layer, node $u$'s rank equals the number of nodes in the $i$-th layer of both $T_1$ and $T_2$ whose $NAME$ is smaller than $NAME(u)$.

### Corollary

We can replace a node's original $NAME$ with its rank within the layer, and then replace the concatenation of node $NAME$s with appending elements to an array.

Replacing strings with integers and arrays in this manner does not affect the correctness of the algorithm, while significantly reducing its complexity.

### Complexity Proof

First, notice that the total length of the $NAME$s formed by concatenation in the $i$-th layer is the sum of the number of child nodes of the nodes in the $i$-th layer, which is the total number of nodes in the $(i+1)$-th layer, denoted hereafter as $L_i$. The next step of the algorithm treats these $NAME$s as strings (arrays) and sorts them, then replaces them with their ranks within the layer (i.e., re-mapping them to a number). The following lemma demonstrates the complexity of sorting $m$ strings with a total length of $L$:

1.  We can use radix sort to complete the sorting in $O(L+|\Sigma|)$ time, where $|\Sigma|$ is the size of the character set. (There are some implementation details, see References)
2.  We can use quicksort to complete the sorting in $O(L \log m)$ time. The general idea of the proof is that the height of the quicksort recursion tree is $O(\log m)$, and the complexity of brute-force comparison of two strings of lengths $\ell_1$ and $\ell_2$ is $O(\min\{\ell_1,\ell_2\})$.

In the AHU algorithm, the character set size of strings in the $i$-th layer is at most the number of nodes in the $(i+1)$-th layer, i.e., $L_i$, so the complexity of radix sort is linear. Since $\sum_i L_i=O(n)$, summing the complexity across all layers shows that if string radix sort is used, the total complexity of the algorithm is $T(n)=O(n)$. Similarly, if quicksort is used to sort the strings, then $T(n)=O(n \log n)$.

## Example Problem

[SPOJ-TREEISO](https://www.spoj.com/problems/TREEISO/en/)

Problem Description: You are given two unrooted trees, and you need to determine whether the two trees are isomorphic.

???+ note "Reference Code"
    ```cpp
    // Tree Isomorphism, O(nlogn)
    // replace quick sort with radix sort ==> O(n)
    // Author: _Backl1ght
    #include <algorithm>
    #include <iostream>
    #include <vector>
    using namespace std;
    using ll = long long;
    constexpr int N = 1e5 + 5;
    constexpr int MAXN = N << 1;

    int n;

    struct Edge {
      int v, nxt;
    } e[MAXN << 1];

    int head[MAXN], sz[MAXN], f[MAXN], maxv[MAXN], tag[MAXN], tot, Max;
    vector<int> center[2], L[MAXN], subtree_tags[MAXN];

    void addedge(int u, int v) {  // Build graph
      e[tot].v = v;
      e[tot].nxt = head[u];
      head[u] = tot++;
      e[tot].v = u;
      e[tot].nxt = head[v];
      head[v] = tot++;
    }

    void dfs_size(int u, int fa) {  // Find size value
      sz[u] = 1;
      maxv[u] = 0;
      for (int i = head[u]; i; i = e[i].nxt) {
        int v = e[i].v;
        if (v == fa) continue;
        dfs_size(v, u);
        sz[u] += sz[v];
        maxv[u] = max(maxv[u], sz[v]);
      }
    }

    void dfs_center(int rt, int u, int fa, int id) {
      maxv[u] = max(maxv[u], sz[rt] - sz[u]);
      if (Max > maxv[u]) {
        center[id].clear();
        Max = maxv[u];
      }
      if (Max == maxv[u]) center[id].push_back(u);  // If equal, push_back
      for (int i = head[u]; i; i = e[i].nxt) {
        int v = e[i].v;
        if (v == fa) continue;
        dfs_center(rt, v, u, id);
      }
    }

    int dfs_height(int u, int fa, int depth) {  // Recursively find height
      L[depth].push_back(u);
      f[u] = fa;
      int h = 0;
      for (int i = head[u]; i; i = e[i].nxt) {
        int v = e[i].v;
        if (v == fa) continue;
        h = max(h, dfs_height(v, u, depth + 1));
      }
      return h + 1;
    }

    void init(int n) {  // Initial processing
      for (int i = 1; i <= 2 * n; i++) head[i] = 0;
      tot = 1;
      center[0].clear();
      center[1].clear();

      int u, v;
      for (int i = 1; i <= n - 1; i++) {
        cin >> u >> v;
        addedge(u, v);
      }
      dfs_size(1, -1);
      Max = n;
      dfs_center(1, 1, -1, 0);

      for (int i = 1; i <= n - 1; i++) {
        cin >> u >> v;
        addedge(u + n, v + n);
      }
      dfs_size(1 + n, -1);
      Max = n;
      dfs_center(1 + n, 1 + n, -1, 1);
    }

    bool cmp(int u, int v) { return subtree_tags[u] < subtree_tags[v]; }

    bool rootedTreeIsomorphism(int rt1, int rt2) {
      for (int i = 0; i <= 2 * n + 1; i++) L[i].clear(), subtree_tags[i].clear();
      int h1 = dfs_height(rt1, -1, 0);
      int h2 = dfs_height(rt2, -1, 0);
      if (h1 != h2) return false;
      int h = h1 - 1;
      for (int j = 0; j < (int)L[h].size(); j++) tag[L[h][j]] = 0;
      for (int i = h - 1; i >= 0; i--) {
        for (int j = 0; j < (int)L[i + 1].size(); j++) {
          int v = L[i + 1][j];
          subtree_tags[f[v]].push_back(tag[v]);
        }

        sort(L[i].begin(), L[i].end(), cmp);

        for (int j = 0, cnt = 0; j < (int)L[i].size(); j++) {
          if (j && subtree_tags[L[i][j]] != subtree_tags[L[i][j - 1]]) ++cnt;
          tag[L[i][j]] = cnt;
        }
      }
      return subtree_tags[rt1] == subtree_tags[rt2];
    }

    bool treeIsomorphism() {
      if (center[0].size() == center[1].size()) {
        if (rootedTreeIsomorphism(center[0][0], center[1][0])) return true;
        if (center[0].size() > 1)
          return rootedTreeIsomorphism(center[0][0], center[1][1]);
      }
      return false;
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int T;
      cin >> T;
      while (T--) {
        cin >> n;
        init(n);
        cout << (treeIsomorphism() ? "YES" : "NO") << '\n';
      }
      return 0;
    }
    ```

## References

Most of the content in this article is translated from [Paper](http://wwwmayr.in.tum.de/konferenzen/Jass08/courses/1/smal/Smal_Paper.pdf) and [Slide](https://logic.pdmi.ras.ru/~smal/files/smal_jass08_slides.pdf). The proofs in the references are more comprehensive and rigorous, while this article has simplified them to a certain extent.

For the complexity analysis of the AHU algorithm and the linear-time radix sorting algorithm for strings, refer to Section 3.2 "Radix sorting" in *The Design and Analysis of Computer Algorithms*, along with Example 3.2 therein.
