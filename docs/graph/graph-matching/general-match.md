author: H-J-Granger, accelsao, Ir1d, Early0v0, Henry-ZHR, HeliumOI, AntiLeaf, ShizuhaAki, pukui

## Blossom Algorithm

The Blossom Algorithm (also known as the Edmonds' matching algorithm) can solve the maximum cardinality matching problem in general graphs. This algorithm was proposed by Jack Edmonds in 1961.
With some modifications, it can also solve the maximum weight matching problem in general graphs.
This algorithm was the first to prove that maximum matching can be solved in polynomial time.

The difference between general graph matching and bipartite matching is that general graphs may contain odd cycles.

![general-matching-1](./images/general-matching-1.svg)

Taking this graph as an example, if we perform a direct flip (swapping matched and unmatched edges), the resulting $M$ would be invalid, as some vertices would appear in two matched edges. The problem lies in the odd cycle.

Now, let's consider the augmentation algorithm for general graphs.
Starting from the perspective of bipartite matching, we enumerate an unmatched vertex as the root, mark it as **"o"**, and then alternately mark **"o"** and **"i"**. It is easy to see that the edge from **"i"** to **"o"** is a matched edge.

Suppose the current vertex is $v$ and an adjacent vertex is $u$. We can divide this into two cases:

1.  $u$ has not been visited. If $u$ is an unmatched vertex, an augmenting path is found. Otherwise, search for an augmenting path starting from $u$'s partner.
2.  $u$ has been visited. If it is marked "o", it means we need to **shrink a blossom**; otherwise, it means we have encountered an even cycle, which can be skipped.

The case of encountering an even cycle can be treated as in a bipartite graph, so it can be ignored. After **shrinking a blossom**, we continue to search for an augmenting path in the new graph.

![general-matching-2](./images/general-matching-2.svg)

Let the original graph be $G$ and the graph after **shrinking a blossom** be $G'$. We only need to prove:

1.  If $G$ has an augmenting path, $G'$ also has one.
2.  If $G'$ has an augmenting path, $G$ also has one.

![general-matching-3](./images/general-matching-3.svg)

Let the non-tree edge (the edge forming the cycle) be $(u,v)$, and define the blossom root $h=LCA(u,v)$.
The odd cycle is alternating, and there is exactly one vertex $h$ whose two incident edges in the cycle are of the same type (both non-matched edges).
Then the tree edge entering $h$ must be a matched edge, and all other edges incident to vertices in the cycle (excluding $h$) that lead outside the cycle are non-matched edges.

Observing this, there are two ways to exit the cycle via an edge leading outside: clockwise or counter-clockwise.

![general-matching-4](./images/general-matching-4.svg)

Thus, **shrinking a blossom** or **not shrinking a blossom** does not affect correctness.

In implementation, after finding a **blossom**, we do not need to physically shrink it; we can use an array to record which blossom (identified by its root) each vertex belongs to.

### Complexity Analysis

Each time we search for an augmenting path, we traverse all edges. When encountering a **blossom**, we maintain the vertices on the **blossom**, resulting in $O(|E|^2)$.

Enumerating all unmatched vertices to perform augmentations results in a total complexity of $O(|V||E|^2)$.

### Reference Code

??? note "Reference Code"
    ```cpp
    // graph
    template <typename T>
    class graph {
     public:
      struct edge {
        int from;
        int to;
        T cost;
      };
    
      vector<edge> edges;
      vector<vector<int>> g;
      int n;
    
      graph(int _n) : n(_n) { g.resize(n); }
    
      virtual int add(int from, int to, T cost) = 0;
    };
    
    // undirectedgraph
    template <typename T>
    class undirectedgraph : public graph<T> {
     public:
      using graph<T>::edges;
      using graph<T>::g;
      using graph<T>::n;
    
      undirectedgraph(int _n) : graph<T>(_n) {}
    
      int add(int from, int to, T cost = 1) {
        assert(0 <= from && from < n && 0 <= to && to < n);
        int id = (int)edges.size();
        g[from].push_back(id);
        g[to].push_back(id);
        edges.push_back({from, to, cost});
        return id;
      }
    };
    
    // blossom / find_max_unweighted_matching
    template <typename T>
    vector<int> find_max_unweighted_matching(const undirectedgraph<T> &g) {
      std::mt19937 rng(std::random_device{}());
      vector<int> match(g.n, -1);   // Match
      vector<int> aux(g.n, -1);     // Timestamp
      vector<int> label(g.n);       // 'o' or 'i'
      vector<int> orig(g.n);        // Blossom root
      vector<int> parent(g.n, -1);  // Parent node
      queue<int> q;
      int aux_time = -1;
    
      auto lca = [&](int v, int u) {
        aux_time++;
        while (true) {
          if (v != -1) {
            if (aux[v] == aux_time) {  // Found visited node, i.e., LCA
              return v;
            }
            aux[v] = aux_time;
            if (match[v] == -1) {
              v = -1;
            } else {
              v = orig[parent[match[v]]];  // Continue searching from the parent of the matched node
            }
          }
          swap(v, u);
        }
      };  // lca
    
      auto blossom = [&](int v, int u, int a) {
        while (orig[v] != a) {
          parent[v] = u;
          u = match[v];
          if (label[u] == 1) {  // Set initial node to 'o' to find augmenting path
            label[u] = 0;
            q.push(u);
          }
          orig[v] = orig[u] = a;  // Shrink blossom
          v = parent[u];
        }
      };  // blossom
    
      auto augment = [&](int v) {
        while (v != -1) {
          int pv = parent[v];
          int next_v = match[pv];
          match[v] = pv;
          match[pv] = v;
          v = next_v;
        }
      };  // augment
    
      auto bfs = [&](int root) {
        fill(label.begin(), label.end(), -1);
        iota(orig.begin(), orig.end(), 0);
        while (!q.empty()) {
          q.pop();
        }
        q.push(root);
        // Set initial node to 'o', using '0' for 'o' and '1' for 'i'
        label[root] = 0;
        while (!q.empty()) {
          int v = q.front();
          q.pop();
          for (int id : g.g[v]) {
            auto &e = g.edges[id];
            int u = e.from ^ e.to ^ v;
            if (label[u] == -1) {  // Found unvisited node
              label[u] = 1;        // Mark as 'i'
              parent[u] = v;
              if (match[u] == -1) {  // Found unmatched node
                augment(u);          // Find augmenting path
                return true;
              }
              // Found matched node, add its partner to queue to extend alternating tree
              label[match[u]] = 0;
              q.push(match[u]);
              continue;
            } else if (label[u] == 0 && orig[v] != orig[u]) {
              // Found visited node with same 'o' mark, indicating a blossom
              int a = lca(orig[v], orig[u]);
              // Find LCA and shrink blossom
              blossom(u, v, a);
              blossom(v, u, a);
            }
          }
        }
        return false;
      };  // bfs
    
      auto greedy = [&]() {
        vector<int> order(g.n);
        // Randomly shuffle order
        iota(order.begin(), order.end(), 0);
        shuffle(order.begin(), order.end(), rng);
    
        // Match available nodes
        for (int i : order) {
          if (match[i] == -1) {
            for (auto id : g.g[i]) {
              auto &e = g.edges[id];
              int to = e.from ^ e.to ^ i;
              if (match[to] == -1) {
                match[i] = to;
                match[to] = i;
                break;
              }
            }
          }
        }
      };  // greedy
    
      // Initial random matching
      greedy();
      // Find augmenting paths for unmatched nodes
      for (int i = 0; i < g.n; i++) {
        if (match[i] == -1) {
          bfs(i);
        }
      }
      return match;
    }
    ```

??? note "[UOJ #79. Maximum Matching in General Graphs](https://uoj.ac/problem/79)"
    ```cpp
    #include <algorithm>
    #include <cassert>
    #include <iostream>
    #include <numeric>
    #include <queue>
    #include <random>
    #include <vector>
    using namespace std;

    // graph
    template <typename T>
    class graph {
     public:
      struct edge {
        int from;
        int to;
        T cost;
      };

      vector<edge> edges;
      vector<vector<int>> g;
      int n;

      graph(int _n) : n(_n) { g.resize(n); }

      virtual int add(int from, int to, T cost) = 0;
    };

    // undirectedgraph
    template <typename T>
    class undirectedgraph : public graph<T> {
     public:
      using graph<T>::edges;
      using graph<T>::g;
      using graph<T>::n;

      undirectedgraph(int _n) : graph<T>(_n) {}

      int add(int from, int to, T cost = 1) {
        assert(0 <= from && from < n && 0 <= to && to < n);
        int id = (int)edges.size();
        g[from].push_back(id);
        g[to].push_back(id);
        edges.push_back({from, to, cost});
        return id;
      }
    };

    // blossom / find_max_unweighted_matching
    template <typename T>
    vector<int> find_max_unweighted_matching(const undirectedgraph<T> &g) {
      std::mt19937 rng(114514);  // Random seed is irrelevant here
      // Could also use chrono::steady_clock::now().time_since_epoch().count()
      // Get current time
      vector<int> match(g.n, -1);   // Match
      vector<int> aux(g.n, -1);     // Timestamp
      vector<int> label(g.n);       // "o" or "i"
      vector<int> orig(g.n);        // Blossom root
      vector<int> parent(g.n, -1);  // Parent node
      queue<int> q;
      int aux_time = -1;

      auto lca = [&](int v, int u) {
        aux_time++;
        while (true) {
          if (v != -1) {
            if (aux[v] == aux_time) {  // Found visited node, i.e., LCA
              return v;
            }
            aux[v] = aux_time;
            if (match[v] == -1) {
              v = -1;
            } else {
              v = orig[parent[match[v]]];  // Continue searching from the parent of the matched node
            }
          }
          swap(v, u);
        }
      };  // lca

      auto blossom = [&](int v, int u, int a) {
        while (orig[v] != a) {
          parent[v] = u;
          u = match[v];
          if (label[u] == 1) {  // Set initial node to 'o' to find augmenting path
            label[u] = 0;
            q.push(u);
          }
          orig[v] = orig[u] = a;  // Shrink blossom
          v = parent[u];
        }
      };  // blossom

      auto augment = [&](int v) {
        while (v != -1) {
          int pv = parent[v];
          int next_v = match[pv];
          match[v] = pv;
          match[pv] = v;
          v = next_v;
        }
      };  // augment

      auto bfs = [&](int root) {
        fill(label.begin(), label.end(), -1);
        iota(orig.begin(), orig.end(), 0);
        while (!q.empty()) {
          q.pop();
        }
        q.push(root);
        // Set initial node to 'o', using '0' for 'o' and '1' for 'i'
        label[root] = 0;
        while (!q.empty()) {
          int v = q.front();
          q.pop();
          for (int id : g.g[v]) {
            auto &e = g.edges[id];
            int u = e.from ^ e.to ^ v;
            if (label[u] == -1) {  // Found unvisited node
              label[u] = 1;        // Mark as 'i'
              parent[u] = v;
              if (match[u] == -1) {  // Found unmatched node
                augment(u);          // Find augmenting path
                return true;
              }
              // Found matched node, add its partner to queue to extend alternating tree
              label[match[u]] = 0;
              q.push(match[u]);
              continue;
            } else if (label[u] == 0 && orig[v] != orig[u]) {
              // Found visited node with same 'o' mark, indicating a blossom
              int a = lca(orig[v], orig[u]);
              // Find LCA and shrink blossom
              blossom(u, v, a);
              blossom(v, u, a);
            }
          }
        }
        return false;
      };  // bfs

      auto greedy = [&]() {
        vector<int> order(g.n);
        // Randomly shuffle order
        iota(order.begin(), order.end(), 0);
        shuffle(order.begin(), order.end(), rng);

        // Match available nodes
        for (int i : order) {
          if (match[i] == -1) {
            for (auto id : g.g[i]) {
              auto &e = g.edges[id];
              int to = e.from ^ e.to ^ i;
              if (match[to] == -1) {
                match[i] = to;
                match[to] = i;
                break;
              }
            }
          }
        }
      };  // greedy

      // Initial random matching
      greedy();
      // Find augmenting paths for unmatched nodes
      for (int i = 0; i < g.n; i++) {
        if (match[i] == -1) {
          bfs(i);
        }
      }
      return match;
    }

    int main() {
      ios::sync_with_stdio(false);

      int n, m;
      cin >> n >> m;

      undirectedgraph<int> g(n);

      while (m--) {
        int u, v;
        cin >> u >> v;
        g.add(u - 1, v - 1);  // 0-based
      }

      auto match = find_max_unweighted_matching(g);

      cout << count_if(match.begin(), match.end(), [](int x) { return x != -1; }) /
                  2
           << endl;
      for (int i = 0; i < n; i++) cout << match[i] + 1 << " \n"[i == n - 1];

      return 0;
    }
    ```

## General Graph Matching Algorithm Based on Gaussian Elimination

???+ tip "Tip"
    Before reading the following content, you may need to read the sections on matrices in "Linear Algebra":
    
    -   [Matrix](../../math/linear-algebra/matrix.md)
    -   [Determinant](../../math/linear-algebra/determinant.md)
    -   [Gaussian Elimination](../../math/numerical/gauss.md)

This section introduces a general graph matching algorithm based on Gaussian elimination. Compared with the traditional Blossom Algorithm, its advantage lies in being easier to understand and implement, while also being convenient for solving problems like "must-include vertices in maximum matching." The disadvantage is that the constant factor is relatively large, as the $O(n^3)$ of Gaussian elimination is usually fully realized, whereas the Blossom Algorithm often performs better than its worst-case bound.

### Prerequisites: Tutte Matrix

**Definition**: For an undirected graph $G = (V, E)$ with $n$ vertices, its Tutte matrix $\tilde{A}(G)$ is an $n \times n$ matrix where:

$$
\tilde{A}(G)_{i,j} = \begin{cases}
x_{i,j}, & i<j,\; (v_i, v_j)\in E \\
-x_{i,j}, & i > j,\; (v_i, v_j) \in E \\
0, & \text{otherwise}
\end{cases}
$$

Here $x_{i, j}$ is a variable, so $\tilde{A}(G)$ contains $|E|$ variables.

Without ambiguity, we will abbreviate $\tilde{A}(G)$ as $\tilde{A}$ below.

**Theorem** (Tutte's Theorem): $G$ has a perfect matching if and only if $\det \tilde{A} \ne 0$.

??? note "Proof"
    Here we introduce the concept of "even cycle cover": an even cycle cover of an undirected graph $G$ is a set of even cycles (including 2-cycles) that cover all vertices exactly once.
    
    It is easy to prove that $G$ has a perfect matching if and only if $G$ has an even cycle cover.
    
    -   If $G$ has an even cycle cover, we can pick every other edge in each cycle to obtain a perfect matching.
    -   If $G$ has a perfect matching, we can take the 2-cycles corresponding to the matched edges to obtain an even cycle cover.
    
    Then we prove that $G$ has an even cycle cover if and only if $\tilde{A} \ne 0$.
    
    Consider the definition of the determinant:
    
    $$
    \det A = \sum_{\pi} (-1)^{\pi} \prod_{i} A_{i, \pi_i}
    $$
    
    where $\pi$ is an arbitrary permutation, and $(-1)^{\pi}$ is $-1$ if the number of inversions in $\pi$ is odd, and $1$ otherwise.
    
    It is not difficult to see that each permutation can be viewed as a cycle cover of $G$. If this cycle cover contains an odd cycle, the sum after flipping the cycle will be $0$. Therefore, only an even cycle cover can make the determinant non-zero. Q.E.D.

**Theorem**: $\operatorname{rank}\tilde{A}$ is always even, and the size of the maximum matching in $G$ is equal to half of $\operatorname{rank}\tilde{A}$.

??? note "Proof"
    The rank of a skew-symmetric matrix must be even; the reader is invited to think about the latter part.

In practical applications, it is impossible to perform calculations with $|E|$ variables. However, we can choose a field, such as the residue system $\mathcal{Z}_p$ for some prime $p$, and randomly replace the variables with numbers from $\mathcal{Z}_p$ before performing calculations. For convenience, if there is no ambiguity, we will use $\tilde{A}$ to refer to the matrix after replacement.

**Theorem**: $\operatorname{rank}\tilde{A}$ is at most twice the size of the maximum matching of $G$, and the probability that they are equal is at least $1 - \frac n p$.

Considering that $n$ generally does not exceed $10^3$ in maximum matching problems for general graphs, choosing a prime $p$ on the order of $10^9$ is sufficient in practice.

From the theorem, if we only need to find the size of the maximum matching without needing the matching scheme, we only need to perform Gaussian elimination once to find $\operatorname{rank}\tilde{A}$, which is much simpler than the Blossom Algorithm. However, if we need to output the scheme, it is slightly more complex and requires the algorithm described below.

### Constructing a Perfect Matching

From Tutte's Theorem and the theorem above, if $G$ has a perfect matching, then $\tilde{A}$ is full rank with high probability. For convenience, we omit "with high probability" in the following description.

Let $v_i$ denote the vertex with label $i$ in $G$. Furthermore, we have the following theorem:

**Theorem**: $\tilde{A}^{-1}_{j,i} \ne 0 \iff G - \{v_i, v_j\}$ has a perfect matching.

???+ tip "Inverse Matrix and Adjugate Matrix"
    For any $n \times n$ matrix $A$, define its adjugate matrix as $A^*_{i, j} = (-1)^{i + j} M_{j, i}$, where $M_{j, i}$ is the minor obtained by deleting the $j$-th row and $i$-th column. In other words, if $M$ is the matrix of algebraic cofactors of $A$, then $A^* = M^T$.
    
    **Theorem**: If $A$ is invertible, then $A^{-1} = \frac 1 {\det A} A^*$.
    
    So here, $A^{-1}_{j, i} \ne 0 \iff M_{i, j} \ne 0$, which means the submatrix of $A$ after deleting the $i$-th row and $j$-th column is full rank.

In other words, if $(v_i, v_j) \in E$ and $\tilde{A}^{-1}_{j, i} \ne 0$, it indicates that there exists a perfect matching scheme containing the edge $(v_i, v_j)$. We call such an edge a **feasible edge**.

According to the theorem above, for an undirected graph $G$ that has a perfect matching, we can use the following brute-force algorithm to find a perfect matching: enumerate $i, j$ each time. If $(v_i, v_j)$ is a feasible edge (the edge exists and $\tilde{A}^{-1}_{j, i} \ne 0$), add $(v_i, v_j)$ to the matching scheme, delete these two vertices from $G$, and recompute the new $\tilde{A}^{-1}$.

A total of $\frac n 2$ rounds are performed, each taking $O(n^3)$, resulting in a total complexity of $O(n^4)$, which is a bit slow. In fact, when recomputing $\tilde{A}^{-1}$, we do not need to re-run Gaussian elimination to find the inverse matrix every time; instead, we can use the following theorem:

**Theorem** (Elimination Theorem): Let

$$
A = \begin{bmatrix}
  a_{1, 1} & v^T \\
  u & B
\end{bmatrix} \quad A^{-1} = \begin{bmatrix}
  \hat a^{1, 1} & \hat v^T \\
  \hat u & \hat B
\end{bmatrix}
$$

and $\hat a_{1, 1} \ne 0$. Then

$$
B^{-1} = \hat B - \frac {\hat u \hat v^T} {\hat a_{1, 1}}
$$

The theorem describes the case of eliminating the first row and first column, which can also be generalized to eliminating any row and column. Therefore, we only need to compute $\tilde{A}^{-1}$ once at the beginning of the algorithm. Each time we delete two vertices, we only need to perform two $O(n^2)$ elimination steps.

??? note "The description is a bit abstract; you can refer to the C++ code"
    ```cpp
    void eliminate(int A[][MAXN], int r, int c) {  // Eliminate row r, column c
      row_marked[r] = col_marked[c] = true;        // Already eliminated
    
      int inv = quick_power(A[r][c], p - 2);  // Modular inverse
    
      for (int i = 1; i <= n; i++)
        if (!row_marked[i] && A[i][c]) {
          int tmp = (long long)A[i][c] * inv % p;
    
          for (int j = 1; j <= n; j++)
            if (!col_marked[j] && A[r][j])
              A[i][j] = (A[i][j] - (long long)tmp * A[r][j]) % p;
        }
    }
    ```

A total of $\frac n 2$ rounds are performed, with each round having a complexity of $O(n^2)$, so the above algorithm can find a perfect matching in $O(n^3)$ time.

### Constructing a Maximum Matching

We have just solved the problem of constructing a perfect matching, but when solving problems, we generally need a maximum matching.

We have already mentioned that the size of the maximum matching in $G$ is equal to half of $\operatorname{rank}\tilde{A}$. If we can find a maximum full-rank submatrix of $\tilde{A}$, then finding a perfect matching for the subgraph induced by this submatrix will give us a maximum matching for $G$.

Looking at it from another angle, if $G$ has a perfect matching, then $\tilde{A}$ is full rank; in other words, the rows of $\tilde{A}$ are linearly independent. If $\tilde{A}$ is not full rank, we can find a linear basis for the rows of $\tilde{A}$ and keep only the rows corresponding to the linear basis to obtain a maximum full-rank submatrix of $\tilde{A}$.

After finding the maximum full-rank submatrix, use the algorithm above to find a perfect matching for the induced subgraph to obtain a maximum matching for the original graph. Note that since row swaps may occur during Gaussian elimination, care must be taken to maintain vertex labels during implementation.

??? note "[UOJ #79. Maximum Matching in General Graphs](https://uoj.ac/problem/79)"
    ```cpp
    #include <cstring>
    #include <iostream>
    #include <random>
    #include <utility>
    using namespace std;

    constexpr int MAXN = 505, p = (int)1e9 + 7;

    int qpow(int a, int b) {
      int ans = 1;
      while (b) {
        if (b & 1) ans = (long long)ans * a % p;
        a = (long long)a * a % p;
        b >>= 1;
      }
      return ans;
    }

    int A[MAXN][MAXN], B[MAXN][MAXN], t[MAXN][MAXN], id[MAXN];

    // Gaussian elimination O(n^3)
    // If B is passed, compute inverse matrix; if nullptr, compute rank only
    void Gauss(int A[][MAXN], int B[][MAXN], int n) {
      if (B) {
        memset(B, 0, sizeof(t));
        for (int i = 1; i <= n; i++) B[i][i] = 1;
      }

      for (int i = 1; i <= n; i++) {
        if (!A[i][i]) {
          for (int j = i + 1; j <= n; j++)
            if (A[j][i]) {
              swap(id[i], id[j]);
              for (int k = i; k <= n; k++) swap(A[i][k], A[j][k]);

              if (B)
                for (int k = 1; k <= n; k++) swap(B[i][k], B[j][k]);
              break;
            }

          if (!A[i][i]) continue;
        }

        int inv = qpow(A[i][i], p - 2);

        for (int j = 1; j <= n; j++)
          if (i != j && A[j][i]) {
            int t = (long long)A[j][i] * inv % p;

            for (int k = i; k <= n; k++)
              if (A[i][k]) A[j][k] = (A[j][k] - (long long)t * A[i][k]) % p;

            if (B) {
              for (int k = 1; k <= n; k++)
                if (B[i][k]) B[j][k] = (B[j][k] - (long long)t * B[i][k]) % p;
            }
          }
      }

      if (B)
        for (int i = 1; i <= n; i++) {
          int inv = qpow(A[i][i], p - 2);

          for (int j = 1; j <= n; j++)
            if (B[i][j]) B[i][j] = (long long)B[i][j] * inv % p;
        }
    }

    bool row_marked[MAXN] = {false}, col_marked[MAXN] = {false};

    int sub_n;  // Size of maximum full-rank submatrix

    // Eliminate one row and one column O(n^2)
    void eliminate(int r, int c) {
      row_marked[r] = col_marked[c] = true;  // Already eliminated

      int inv = qpow(B[r][c], p - 2);

      for (int i = 1; i <= sub_n; i++)
        if (!row_marked[i] && B[i][c]) {
          int t = (long long)B[i][c] * inv % p;

          for (int j = 1; j <= sub_n; j++)
            if (!col_marked[j] && B[r][j])
              B[i][j] = (B[i][j] - (long long)t * B[r][j]) % p;
        }
    }

    int vertices[MAXN], girl[MAXN];  // 'girl' stores matching, used for output

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      auto rng = mt19937(random_device{}());

      int n, m;
      cin >> n >> m;  // Number of vertices and edges

      while (m--) {
        int x, y;
        cin >> x >> y;
        A[x][y] = rng() % p;
        A[y][x] = -A[x][y];  // Tutte matrix
      }

      for (int i = 1; i <= n; i++)
        id[i] = i;  // Used for output, as Gaussian elimination swaps columns
      memcpy(t, A, sizeof(t));

      Gauss(A, nullptr, n);

      for (int i = 1; i <= n; i++)
        if (A[id[i]][id[i]]) vertices[++sub_n] = i;  // Find a maximum full-rank submatrix

      for (int i = 1; i <= sub_n; i++)
        for (int j = 1; j <= sub_n; j++) A[i][j] = t[vertices[i]][vertices[j]];

      Gauss(A, B, sub_n);

      for (int i = 1; i <= sub_n; i++)
        if (!girl[vertices[i]])
          for (int j = i + 1; j <= sub_n; j++)
            if (!girl[vertices[j]] && t[vertices[i]][vertices[j]] && B[j][i]) {
              // Note the if condition above; 't' is a backup of the adjacency matrix
              // Inverse matrix element (j, i) != 0 iff this edge is feasible
              girl[vertices[i]] = vertices[j];
              girl[vertices[j]] = vertices[i];

              eliminate(i, j);
              eliminate(j, i);
              break;
            }

      cout << sub_n / 2 << '\n';
      for (int i = 1; i <= n; i++) cout << girl[i] << ' ';

      return 0;
    }
    ```

## Practice Problems

-   [UOJ #79. Maximum Matching in General Graphs](https://uoj.ac/problem/79)
-   [UOJ #171. [WC2016] Challenge NPC](https://uoj.ac/problem/171)

## References

1.  Mucha M, Sankowski P. [Maximum matchings via Gaussian elimination](http://web.eecs.umich.edu/~pettie/matching/Mucha-Sankowski-maximum-matching-matrix-multiplication.pdf)
2.  Zhou Zixin, Yang Jiaqi, "General Graph Matching Based on Linear Algebra"
3.  ZYQN, ["General Graph Matching Algorithm Based on Linear Algebra"](https://oi.cyo.ng/wp-content/uploads/2017/02/maximum_matchings_via_gaussian_elimination.pdf)
