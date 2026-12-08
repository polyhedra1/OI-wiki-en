## Introduction

Prefix sums and difference arrays are common techniques in competitive programming. The former is used for fast range sum queries, while the latter is used for efficient range updates.

???+ tip "Convention"
    For convenience, this article assumes that the array $\{a_i\}$ is 1-indexed and defines $a_0 = 0$.

## Prefix Sum

Prefix sum can be simply understood as "the sum of the first $n$ terms of a sequence." It is an important preprocessing technique.

### One-Dimensional Prefix Sum

For a sequence $\{a_i\}$ of length $n$, if you need to query the sum of elements in the range $[l, r]$ multiple times, you can consider using prefix sums. The prefix sum of the sequence is

$$
S_{i} = \sum_{j=1}^i a_j.
$$

It can be calculated term by term using the recurrence relation

$$
S_0 = 0,~ S_i = S_{i-1} + a_i
$$

To query the sum of the sequence in the range $[l, r]$, you only need to calculate the difference

$$
S([l,r]) = S_r - S_{l-1}.
$$

Thus, with $O(n)$ preprocessing time, the complexity of a single range sum query can be reduced to $O(1)$.

???+ example "Reference Implementation"
    === "C++"
        ```cpp
        int n;                // Array size.
        std::vector<int> a;   // Array. (indexed from 1)
        std::vector<int> ps;  // Prefix sum array.

        // Calculate prefix sum.
        void prefix_sum() {
          ps = a;
          // Or simply:
          // std::partial_sum(a.begin(), a.end(), ps.begin());
          for (int i = 1; i <= n; ++i) {
            ps[i] += ps[i - 1];
          }
        }

        // Query sum of elements in [l, r].
        int query(int l, int r) { return ps[r] - ps[l - 1]; }
        ```
    
    === "Python"
        ```python
        n = 0  # Array size
        a = []  # Array (indexed from 1)
        ps = []  # Prefix sum array


        # Calculate prefix sum
        def prefix_sum():
            global ps
            ps = a[:]
            # Or simply:
            # ps = list(itertools.accumulate(a))
            for i in range(1, n + 1):
                ps[i] += ps[i - 1]


        # Query sum of elements in [l, r]
        def query(l, r):
            return ps[r] - ps[l - 1]

        ```

The C++ standard library implements the prefix sum function [`std::partial_sum`](https://en.cppreference.com/w/cpp/algorithm/partial_sum), defined in the `<numeric>` header. Starting from C++17, the standard library also provides a prefix sum function with the same functionality called [`std::inclusive_scan`](https://en.cppreference.com/w/cpp/algorithm/inclusive_scan), also defined in the `<numeric>` header.

### Two-Dimensional/Multi-Dimensional Prefix Sum

Extending the one-dimensional prefix sum to multiple dimensions results in multi-dimensional prefix sums. There are two common methods for calculating multi-dimensional prefix sums.

#### Based on the Inclusion-Exclusion Principle

This method is mostly used for two-dimensional prefix sums. Given a 2D array $A$ of size $m \times n$, we want to find its prefix sum $S$. $S$ is also a 2D array of size $m \times n$, where

$$
S_{i,j} = \sum_{i'\le i}\sum_{j'\le j}A_{i',j'}.
$$

Analogous to the one-dimensional case, $S_{i,j}$ should be calculated based on $S_{i-1,j}$ or $S_{i,j-1}$ to avoid redundant calculations. However, if we simply add $S_{i-1,j}$ and $S_{i,j-1}$ and then add $A_{i,j}$, we would double-count the overlapping prefix sum $S_{i-1,j-1}$, so we must subtract it. This is the [Inclusion-Exclusion Principle](../math/combinatorics/inclusion-exclusion-principle.md). This leads to the following recurrence relation:

$$
S_{i,j} = A_{i,j} + S_{i-1,j} + S_{i,j-1} - S_{i-1,j-1}. 
$$

When implementing, simply iterate through $(i,j)$ to calculate the sums.

???+ note "Example"
    Consider a concrete example.
    
    ![2D Prefix Sum Example](./images/prefix-sum-2d.svg)
    
    Here, $S$ is the prefix sum of matrix $A$. By definition, $S_{3,3}$ is the sum of the submatrix in the dashed box in the left figure. Furthermore, $S_{3,2}$ is the sum of the blue submatrix, $S_{2,3}$ is the sum of the red submatrix, and the sum of their overlapping part is $S_{2,2}$. Thus, if we directly add $S_{3,2}$ and $S_{2,3}$, we count $S_{2,2}$ twice, so we must have
    
    $$
    S_{3,3} = A_{3,3} + S_{2,3} + S_{3,2} - S_{2,2} = 5 + 18 + 15 - 9 = 29.
    $$

Similarly, after preprocessing the 2D prefix sum, to query the sum of the submatrix with the top-left corner at $(i_1,j_1)$ and the bottom-right corner at $(i_2,j_2)$, we can calculate

$$
S_{i_2,j_2} - S_{i_1-1,j_2} - S_{i_2,j_1-1} + S_{i_1-1,j_1-1}.
$$

This can be done in $O(1)$ time.

In the 2D case, the time complexity of the above algorithm is simply $O(mn)$, which is linear with respect to the size of the given array. However, as the dimension $k$ increases, the number of terms involved in the inclusion-exclusion principle grows exponentially, making the time complexity $O(2^k N)$, where $k$ is the number of dimensions and $N$ is the total size of the array. Therefore, this algorithm is no longer applicable.

???+ example "[Luogu P1387 Maximum Square](https://www.luogu.com.cn/problem/P1387)"
    Find the largest square containing no $0$s in an $n \times m$ matrix consisting only of $0$s and $1$s, and output its side length.
    
    ??? note "Reference Code"
        === "C++"
            ```cpp
            #include <algorithm>
            #include <iostream>
            #include <vector>
        
            int n, m;
            std::vector<std::vector<int>> a, ps;  // (n + 1) x (m + 1).
        
            // Calculate the prefix sum of 2-d array.
            void prefix_sum() {
              ps = a;
              for (int i = 1; i <= n; ++i)
                for (int j = 1; j <= m; ++j)
                  ps[i][j] += ps[i - 1][j] + ps[i][j - 1] - ps[i - 1][j - 1];
            }
        
            // Find the sum of elements in submatrix [x1, y1] to [x2, y2].
            int query(int x1, int y1, int x2, int y2) {
              return ps[x2][y2] - ps[x1 - 1][y2] - ps[x2][y1 - 1] + ps[x1 - 1][y1 - 1];
            }
        
            int main() {
              std::cin >> n >> m;
              a.assign(n + 1, std::vector<int>(m + 1));
        
              for (int i = 1; i <= n; i++)
                for (int j = 1; j <= m; j++) std::cin >> a[i][j];
        
              prefix_sum();
        
              int ans = 0;
              for (int l = 1; l <= std::min(n, m); ++l)
                for (int i = l; i <= n; i++)
                  for (int j = l; j <= m; j++)
                    if (query(i - l + 1, j - l + 1, i, j) == l * l) ans = std::max(ans, l);
        
              std::cout << ans << std::endl;
              return 0;
            }
            ```
        
        === "Python"
            ```python
            n, m = 0, 0
            a = []  # (n+1) x (m+1)
            ps = []  # prefix sum array
        
        
            # Calculate the prefix sum of 2D array.
            def prefix_sum():
                global ps
                ps = [row[:] for row in a]  # Deep copy of a
                for i in range(1, n + 1):
                    for j in range(1, m + 1):
                        ps[i][j] += ps[i - 1][j] + ps[i][j - 1] - ps[i - 1][j - 1]
        
        
            # Find the sum of elements in submatrix [x1, y1] to [x2, y2].
            def query(x1, y1, x2, y2):
                return ps[x2][y2] - ps[x1 - 1][y2] - ps[x2][y1 - 1] + ps[x1 - 1][y1 - 1]
        
        
            if __name__ == "__main__":
                n, m = map(int, input().split())
        
                # Initialize with zero padding for 1-based indexing
                a = [[0] * (m + 1)]
                for _ in range(n):
                    row = list(map(int, input().split()))
                    a.append([0] + row)
        
                prefix_sum()
                ans = 0
        
                for l in range(1, min(n, m) + 1):
                    for i in range(l, n + 1):
                        for j in range(l, m + 1):
                            if query(i - l + 1, j - l + 1, i, j) == l * l:
                                ans = max(ans, l)
        
                print(ans)
            ```

#### Dimension-by-Dimension Prefix Sum

For the general case, given a $k$-dimensional array $A$ of size $N$, we want to find its prefix sum $S$. Here,

$$
S_{i_1,\cdots,i_k} = \sum_{i'_1\le i_1}\cdots\sum_{i'_k\le i_k} A_{i'_1,\cdots,i'_k}.
$$

From the above equation, a $k$-dimensional prefix sum is equivalent to $k$ successive summations. Therefore, an obvious algorithm is to consider only one dimension at a time, fix all other dimensions, and calculate several 1D prefix sums. After summing over all $k$ dimensions, we obtain the $k$-dimensional prefix sum.

??? example "Reference Implementation for 3D Prefix Sum"
    ```cpp
    int N1, N2, N3;
    std::vector<std::vector<std::vector<int>>> a,
        ps;  // (N1 + 1) x (N2 + 1) x (N3 + 1).

    // Calculate prefix sum of 3d array.
    void prefix_sum() {
      ps = a;

      // Prefix-sum for 3rd dimension.
      for (int i = 1; i <= N1; ++i)
        for (int j = 1; j <= N2; ++j)
          for (int k = 1; k <= N3; ++k) ps[i][j][k] += ps[i][j][k - 1];

      // Prefix-sum for 2nd dimension.
      for (int i = 1; i <= N1; ++i)
        for (int j = 1; j <= N2; ++j)
          for (int k = 1; k <= N3; ++k) ps[i][j][k] += ps[i][j - 1][k];

      // Prefix-sum for 1st dimension.
      for (int i = 1; i <= N1; ++i)
        for (int j = 1; j <= N2; ++j)
          for (int k = 1; k <= N3; ++k) ps[i][j][k] += ps[i - 1][j][k];
    }
    ```

Since we traverse the entire array once for each dimension, the complexity of this algorithm is $O(kN)$, which is usually acceptable.

#### Special Case: Subset Sum DP

Cases with high dimensions often appear in a class of problems called **Sum Over Subsets (SOS)**. This is a special case of high-dimensional prefix sums.

The problem is described as follows: Consider a function $f$ defined on all subsets of a set of size $n$. We want to find its subset sum function $g$, which satisfies

$$
g(S) = \sum_{T\subseteq S}f(T).
$$

That is, $g(S)$ is the sum of function values $f(T)$ for all subsets $T \subseteq S$.

First, the subset sum problem can be written in the form of a high-dimensional prefix sum. Note that any subset $S$ can be represented as a 0-1 string $s$ of length $n$ using bitmasking, and a subset $T$ corresponds to a string $t$. If we treat each bit of the string as a dimension of the array index, then $f$ is actually an $n$-dimensional array, and each dimension index is restricted to $\{0, 1\}$. At the same time, the subset inclusion relationship is equivalent to the index magnitude relationship, i.e.,

$$
T\subseteq S \iff \forall i(t_i \le s_i). 
$$

Therefore, summing over subsets is equivalent to finding the prefix sum of this $n$-dimensional array.

Now, we can directly use the dimension-by-dimension prefix sum method described above to find the subset sum. The time complexity is $O(n 2^n)$.

??? example "Reference Implementation"
    ```cpp
    int n;
    std::vector<int> a, ps;  // length = 1 << n.

    void sum_of_subsets() {
      ps = a;
      // Loop over dimensions.
      for (int i = 0; i < n; ++i) {
        // Loop over i-th dimension.
        for (int st = 0; st < (1 << n); ++st) {
          // This condition implies that i-th dimension is 1.
          if ((st >> i) & 1) {
            // ps[... 1 ...] += ps[... 0 ...]. (i-th dimension)
            ps[st] += ps[st ^ (1 << i)];
          }
        }
      }
    }
    ```

The inverse operation of the subset sum requires the [Inclusion-Exclusion Principle](../math/combinatorics/inclusion-exclusion-principle.md). The subset sum problem is also one of the necessary steps for the Fast Möbius Transform.

### Prefix Sum on Trees

One-dimensional prefix sums can also be generalized to rooted trees (with the root at $1$). By preprocessing prefix sums, we can quickly calculate the sum of weights along a path in a tree.

#### Point Weights

First, consider the case where weights are stored at the nodes. Let node $x$ have a weight $a_x$. We can use the recurrence relation

$$
S_1 = a_1,~ S_{x} = S_{\operatorname{fa}(x)} + a_x
$$

to find the sum of weights of nodes on the path from the root to node $x$, where $\operatorname{fa}(x)$ denotes the parent of $x$. After preprocessing the prefix sums, we can calculate the sum of weights of nodes on the path connecting nodes $x$ and $y$ via

$$
S_x + S_y - S_{\operatorname{lca}(x, y)} - S_{\operatorname{fa}(\operatorname{lca}(x, y))}
$$

where $\operatorname{lca}(x, y)$ denotes the [Lowest Common Ancestor](../graph/lca.md) of nodes $x$ and $y$.

#### Edge Weights

The case where weights are stored on edges can almost be reduced to the point weight case. For all non-root nodes $x \neq 1$, let $\operatorname{edge}(x)$ denote the edge connecting node $x$ and its parent $\operatorname{fa}(x)$. We can assume the edge weight is stored at the node further from the root. That is, node $x$ stores the weight of edge $\operatorname{edge}(x)$. The root node stores a weight of $0$. Then, using the recurrence relation discussed in the previous subsection, we can similarly preprocess the sum of weights of all edges on the path from the root to node $x$, denoted as $S_x$.

At this point, the sum of edge weights on the path connecting nodes $x$ and $y$ can be queried via

$$
S_x + S_y - 2S_{\operatorname{lca}(x, y)}
$$

Note that, unlike the point weight case, the queried sum does not include the weight at $\operatorname{lca}(x, y)$, because the weight stored there is not on the path being queried.

#### Subtree Sum

Unlike the array case, because the start and end of a tree are not symmetric, the "prefix sums" calculated bottom-up (from leaves to root) and top-down (from root to leaves) are different. Generally, "prefix sum on a tree" refers to the top-down calculation. For convenience, this article refers to the bottom-up "prefix sum" as the **subtree sum**.

The sum of point weights of the subtree rooted at node $x$, i.e., the corresponding subtree sum, is

$$
T_x = \sum_{y\in\operatorname{desc}(x)} a_y.
$$

where $\operatorname{desc}(x)$ denotes the set of all descendants of $x$ (including itself).

Unlike prefix sums on trees, subtree sums cannot be applied to $O(1)$ path weight queries, but they are useful for understanding tree-based difference arrays discussed later.

## Difference Arrays

Difference arrays are a strategy complementary to prefix sums; they are the inverse operation of prefix sums. Compared to calculating the difference array of a given sequence, a more common scenario in competitive programming is to maintain information in a difference array to perform multiple range updates. After all range updates are completed, the original sequence information can be recovered via prefix sums to perform queries. Note that all update operations must be performed before any query operations.

If you need to support mixed operations of multiple updates and queries, you should use a [Fenwick Tree](../ds/fenwick.md), though the underlying concepts are the same.

### One-Dimensional Difference

For a sequence $\{a_i\}$, its difference sequence $\{D_i\}$ is defined as:

$$
D_i = a_i - a_{i-1},~ a_0 = 0.
$$

The C++ standard library implements a difference function [`std::adjacent_difference`](https://zh.cppreference.com/w/cpp/algorithm/adjacent_difference), defined in the `<numeric>` header.

The relationship between prefix sums and differences is as follows:

???+ note "Properties"
    Let $\{D_i\}$ be the difference sequence of $\{a_i\}$. Then:
    
    -   The sequence $\{a_i\}$ is the prefix sum of the sequence $\{D_i\}$, i.e.,
    
        $$
        a_i = \sum_{j=1}^i D_j.
        $$
    -   The prefix sum of the sequence $\{a_i\}$ is
    
        $$
        S_i = \sum_{j=1}^i\sum_{k=1}^jD_k = \sum_{j=1}^i(i-j+1)D_j. 
        $$

Difference information is often used to maintain multiple range addition operations on a sequence, followed by one or more queries for the value at a specific position.

Suppose we want to add $v$ to every element in the range $[l, r]$ of sequence $\{a_i\}$. We can perform the following operations on its difference sequence $\{D_i\}$:

$$
D_{l} \gets D_{l} + v,~ D_{r+1}\gets D_{r+1} - v.
$$

After all update operations are finished, the updated values of $\{a_i\}$ can be recovered via a prefix sum operation. A single update is $O(1)$. For queries, one $O(n)$ prefix sum operation is required, after which each query is $O(1)$.

???+ example "Reference Code"
    ```cpp
    int n;
    std::vector<int> diff, a;

    // Add v to each element in [l, r].
    void add(int l, int r, int v) {
      diff[l] += v;
      if (r < n) diff[r + 1] -= v;
    }

    // Execute this after all modifications and before all queries.
    void prefix_sum() {
      for (int i = 1; i <= n; ++i) a[i] = a[i - 1] + diff[i];
    }
    ```

### Two-Dimensional/Multi-Dimensional Difference

Difference arrays can be generalized to multi-dimensional cases. By viewing multi-dimensional difference as the inverse of multi-dimensional prefix sums, calculating a multi-dimensional difference array is equivalent to finding the original array from its multi-dimensional prefix sums. Based on the previous discussion, we can use the Principle of Inclusion-Exclusion. For example, the definition of a two-dimensional difference is:

$$
D_{i,j} = a_{i,j} - a_{i-1,j} - a_{i,j-1} + a_{i-1,j-1}.
$$

However, a simpler and more efficient way to calculate the entire difference array is to perform the difference dimension by dimension—that is, iterate through all dimensions and calculate the difference array along each dimension.

Two-dimensional difference information is often used to maintain multiple rectangle additions on a 2D array. For example, to add $v$ to every element in the rectangle with top-left corner $(x_1, y_1)$ and bottom-right corner $(x_2, y_2)$, we can perform the following operations on its difference array $\{D_{i,j}\}$:

$$
\begin{aligned}
D_{x_1,y_1} &\gets D_{x_1,y_1} + v, \\
D_{x_1,y_2+1} &\gets D_{x_1,y_2+1} - v,\\
D_{x_2+1,y_1} &\gets D_{x_2+1,y_1} - v,\\
D_{x_2+1,y_2+1} &\gets D_{x_2+1,y_2+1} + v.
\end{aligned}
$$

After all update operations are finished, simply perform one 2D prefix sum to quickly query the values of the updated array.

??? example "Reference Code"
    ```cpp
    int n, m;
    std::vector<std::vector<int>> diff, a;

    // Add v to each element from [x1, y1] to [x2, y2].
    void add(int x1, int y1, int x2, int y2, int v) {
      diff[x1][y1] += v;
      if (x2 < n) diff[x2 + 1][y1] -= v;
      if (y2 < m) diff[x1][y2 + 1] -= v;
      if (x2 < n && y2 < m) diff[x2 + 1][y2 + 1] += v;
    }

    // Execute this after all modifications and before all queries.
    void prefix_sum() {
      a = diff;

      for (int i = 1; i <= n; ++i)
        for (int j = 1; j <= m; ++j) a[i][j] += a[i - 1][j];

      for (int i = 1; i <= n; ++i)
        for (int j = 1; j <= m; ++j) a[i][j] += a[i][j - 1];
    }
    ```

Of course, similar ideas hold for dimensions $k > 2$, but the time complexity for a single update operation is $O(2^k)$, which becomes impractical as $k$ increases.

### Tree Difference

Difference arrays can be generalized to rooted trees to implement range addition on paths in a tree. Depending on whether the maintained information is stored on nodes or edges, tree difference can be divided into **Point Difference** and **Edge Difference**, which differ slightly in implementation. Furthermore, rather than tree prefix sums, it is more common to perform subtree sums after all update operations and then query. This section discusses this specific case.

#### Point Difference

To add $v$ to all node weights on the path between nodes $x$ and $y$, we can perform the following operations on the difference sequence $\{D_x\}$:

$$
\begin{aligned}
D_x &\gets D_x + v, \\
D_{\operatorname{lca}(x, y)} &\gets D_{\operatorname{lca}(x, y)} - v,\\
D_y &\gets D_y + v, \\
D_{\operatorname{fa}(\operatorname{lca}(x, y))} &\gets D_{\operatorname{fa}(\operatorname{lca}(x, y))} - v.
\end{aligned}
$$

After all update operations are finished, calculating the subtree sum once yields the updated node weights.

???+ example "Example"
    When performing range addition on node weights along the path between nodes $S$ and $T$, the first two formulas above perform 1D difference on the path inside the blue box, and the last two perform 1D difference on the path inside the red box:
    
    ![](./images/prefix-sum1.svg)
    
    Summing from bottom to top is equivalent to calculating the prefix sum from bottom to top for these two intervals. By comparing this to the 1D difference operation mentioned above, we can see the correctness of the point difference operation.

#### Edge Difference

To add $v$ to all edge weights on the path between nodes $x$ and $y$, we can perform the following operations on the difference sequence $\{D_x\}$:

$$
\begin{aligned}
D_x &\gets D_x + v, \\
D_y &\gets D_y + v, \\
D_{\operatorname{lca}(x, y)} &\gets D_{\operatorname{lca}(x, y)} - 2v.
\end{aligned}
$$

After all update operations are finished, calculating the subtree sum once yields the updated edge weights (stored at the child node of the corresponding edge).

???+ example "Example"
    As shown in the figure, edge difference can be used to solve the problem of range addition on edge weights along a red path.
    
    ![](./images/prefix-sum2.svg)
    
    Since it is difficult to perform differences directly on edges, the value that should be accumulated on the red edge is moved down to the adjacent node, making the operation convenient. Comparing this to the point difference formula, one can understand the edge difference formula.

### Example Problem

???+ example "[USACO15DEC] Max Flow"
    FJ has installed $N-1$ pipes between $N(2 \le N \le 50,000)$ stalls in his barn, with stalls numbered $1$ to $N$. All stalls are connected by pipes.
    
    FJ has $K(1 \le K \le 100,000)$ milk transport routes, where the $i$-th route transports milk from stall $s_i$ to stall $t_i$. A transport route adds one unit of transport pressure to the stalls at its two endpoints and all stalls along the path between them. You need to calculate the maximum pressure among all stalls.
    
    ??? note "Solution"
        We need to count how many times each node is visited. Using tree difference to add one to the nodes along each path allows us to quickly obtain the visit count for each node. Here, we use binary lifting to calculate the LCA, then perform a DFS traversal of the entire tree, summing the difference array during backtracking to obtain the answer.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        using namespace std;
        
        constexpr int MAXN = 50010;
        
        struct node {
          int to, next;
        } edge[MAXN << 1];
        
        int fa[MAXN][30], head[MAXN << 1];
        int power[MAXN];
        int depth[MAXN], lg[MAXN];
        int n, k, ans = 0, tot = 0;
        
        void add(int x, int y) {  // Add edge
          edge[++tot].to = y;
          edge[tot].next = head[x];
          head[x] = tot;
        }
        
        void dfs(int now, int father) {  // DFS to preprocess node depths and binary lifting ancestors
          fa[now][0] = father;
          depth[now] = depth[father] + 1;
          for (int i = 1; i <= lg[depth[now]]; ++i)
            fa[now][i] = fa[fa[now][i - 1]][i - 1];
          for (int i = head[now]; i; i = edge[i].next)
            if (edge[i].to != father) dfs(edge[i].to, now);
        }
        
        int lca(int x, int y) {  // Find LCA (Lowest Common Ancestor)
          if (depth[x] < depth[y]) swap(x, y);
          while (depth[x] > depth[y]) x = fa[x][lg[depth[x] - depth[y]] - 1];
          if (x == y) return x;
          for (int k = lg[depth[x]] - 1; k >= 0; k--) {
            if (fa[x][k] != fa[y][k]) x = fa[x][k], y = fa[y][k];
          }
          return fa[x][0];
        }
        
        // Use DFS to accumulate subtree differences, calculate node pressure, and update max pressure
        void get_ans(int u, int father) {
          for (int i = head[u]; i; i = edge[i].next) {
            int to = edge[i].to;
            if (to == father) continue;
            get_ans(to, u);
            power[u] += power[to];
          }
          ans = max(ans, power[u]);
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n >> k;
          int x, y;
          for (int i = 1; i <= n; i++) {
            lg[i] = lg[i - 1] + (1 << lg[i - 1] == i);
          }
          for (int i = 1; i <= n - 1; i++) {  // Build graph
            cin >> x >> y;
            add(x, y);
            add(y, x);
          }
          dfs(1, 0);
          int s, t;
          for (int i = 1; i <= k; i++) {
            cin >> s >> t;
            int ancestor = lca(s, t);
            // Tree difference
            power[s]++;
            power[t]++;
            power[ancestor]--;
            power[fa[ancestor][0]]--;
          }
          get_ans(1, 0);
          cout << ans << '\n';
          return 0;
        }
        ```

## Practice Problems

Prefix Sums:

-   [Luogu B3612 [Deepening 1. Ex 1] Range Sum](https://www.luogu.com.cn/problem/B3612)
-   [Luogu U69096 Inverse of Prefix Sum](https://www.luogu.com.cn/problem/U69096)
-   [AtCoder joi2007ho_a Maximum Sum](https://atcoder.jp/contests/joi2007ho/tasks/joi2007ho_a)
-   [USACO16JAN Subsequences Summing to Sevens](https://usaco.org/index.php?page=viewproblem2&cpid=595)
-   [USACO05JAN Moo Volume S](https://www.luogu.com.cn/problem/P6067)

2D/Multi-Dimensional Prefix Sums:

-   [HDU 6514 Monitor](https://acm.hdu.edu.cn/showproblem.php?pid=6514)
-   [Luogu P1387 Maximum Square](https://www.luogu.com.cn/problem/P1387)
-   [HNOI2003 Laser Bomb](https://www.luogu.com.cn/problem/P2280)
-   [CF 165E Compatible Numbers](https://codeforces.com/contest/165/problem/E)
-   [CF 383E Vowels](https://codeforces.com/problemset/problem/383/E)
-   [ARC 100C Or Plus Max](https://atcoder.jp/contests/arc100/tasks/arc100_c)

Tree Prefix Sums:

-   [LOJ 10134. Dis](https://loj.ac/problem/10134)
-   [LOJ 2491. Summation](https://loj.ac/problem/2491)

Difference Arrays:

-   [Fenwick Tree 3: Range Update, Range Query](https://loj.ac/problem/132)
-   [Poetize6 IncDec Sequence](https://www.luogu.com.cn/problem/P4552)
-   [Luogu P4231 Three-Step Kill](https://www.luogu.com.cn/problem/P4231)

2D/Multi-Dimensional Difference:

-   [Luogu P3397 Carpets](https://www.luogu.com.cn/problem/P3397)
-   [Luogu P8228 [Wdoi-5] Modular Nuclear Fusion Reactor](https://www.luogu.com.cn/problem/P8228)

Tree Difference:

-   [USACO15DEC Max Flow](https://usaco.org/index.php?page=viewproblem2&cpid=576)
-   [JLOI2014 Squirrel's New Home](https://loj.ac/problem/2236)
-   [NOIP2015 Transport Plan](http://uoj.ac/problem/150)
-   [NOIP2016 Daily Running](http://uoj.ac/problem/261)
