A chordal graph is a special type of graph where many NP-Hard problems on general graphs can be solved with efficient linear-time algorithms.

## Definitions and Properties

**Subgraph**: A graph whose vertex set and edge set are subsets of the original graph's vertex and edge sets.

**Induced Subgraph**: A graph whose vertex set is a subset of the original graph's vertices, and whose edge set consists of all edges from the original graph where **both endpoints are in the selected vertex set**.

**Clique**: A complete subgraph.

**Maximal Clique**: A clique that is not a subgraph of any other clique.

**Maximum Clique**: A clique with the maximum number of vertices.

**Clique Number**: The number of vertices in a maximum clique, denoted by $\omega(G)$.

**Minimum Coloring**: Coloring the vertices with the minimum number of colors such that no two adjacent vertices share the same color.

**Chromatic Number**: The number of colors used in a minimum coloring, denoted by $\chi(G)$.

**Maximum Independent Set**: The largest set of vertices such that no two vertices in the set are directly connected by an edge. The size of this set is denoted by $\alpha(G)$.

**Minimum Clique Cover**: Covering all vertices using the minimum number of cliques. The number of cliques used is denoted by $\kappa(G)$.

**Chord**: An edge connecting two non-adjacent vertices in a cycle.

**Chordal Graph**: A graph where every cycle of length greater than $3$ has a chord.

**Lemma 1**: The clique number $\omega(G) \le \chi(G)$ (the chromatic number).

Proof: Consider coloring the induced subgraph of a maximum clique; at least $\omega(G)$ colors are required.

**Lemma 2**: The maximum independent set size $\alpha(G) \le \kappa(G)$ (the minimum clique cover number).

Proof: At most one vertex can be chosen from each clique.

**Lemma 3**: Any induced subgraph of a chordal graph is also a chordal graph.

Proof: If an induced subgraph were not chordal, it would contain an induced cycle of length greater than $3$. This cycle would also exist in the original graph, contradicting the definition of a chordal graph.

**Lemma 4**: No induced subgraph of a chordal graph can be a cycle of length greater than $3$.

Proof: A cycle of length greater than $3$ is not chordal; the result follows from the definition.

## Chordal Graph Recognition

### Problem Description

Given an undirected graph, determine whether it is a chordal graph.

### Vertex Cut Set

For two vertices $u, v$ in graph $G$, a **vertex cut set** is a set of vertices whose removal makes $u$ and $v$ disconnected. If no proper subset of a vertex cut set is also a vertex cut set for $u$ and $v$, it is called a **minimal vertex cut set**.

**Lemma 5**: A minimal vertex cut set for $u, v$ partitions the graph into several connected components. Let $V_1$ be the component containing $u$ and $V_2$ be the component containing $v$. For any vertex $a$ in the minimal vertex cut set, $N(a)$ must contain vertices from both $V_1$ and $V_2$.

Proof: If $N(a)$ contained vertices from at most one of $V_1$ or $V_2$, removing $a$ from the cut set would still leave $u$ and $v$ disconnected, meaning the original set was not a minimal vertex cut set.

**Lemma 6**: The induced subgraph of any minimal vertex cut set in a chordal graph is a clique.

Proof: If the size of the minimal vertex cut set is $\le 1$, the induced subgraph is trivially a clique.

Otherwise, let $x, y$ be two vertices in the minimal vertex cut set. By **Lemma 5**, $N(x)$ contains vertices $x_1 \in V_1$ and $x_2 \in V_2$. Similarly, $N(y)$ contains $y_1 \in V_1$ and $y_2 \in V_2$. Note that $x_1=y_1$ or $x_2=y_2$ is possible.

Since $V_1$ and $V_2$ are connected, there exist shortest paths between $x_1, y_1$ and $x_2, y_2$. Let the paths be $x-x_1 \sim y_1-y$ and $x-x_2 \sim y_2-y$. This forms a cycle $x-x_1 \sim y_1-y-y_2 \sim x_2-x$ of length $\ge 4$. By the definition of a chordal graph, this cycle must have a chord.

If this chord connects $V_1$ and $V_2$, the set would not be a vertex cut set. If it connects two vertices within a single component or a vertex in a component to a vertex in the cut set, it violates the shortest path property. Thus, the chord must connect $x$ and $y$.

Therefore, every two vertices in a minimal vertex cut set of a chordal graph are adjacent, proving the property.

### Simplicial Vertex

Let $N(x)$ be the set of vertices adjacent to $x$. If the induced subgraph of $\{x\} \cup N(x)$ is a clique, $x$ is called a **simplicial vertex**.

**Lemma 7**: Every chordal graph has at least one simplicial vertex. A chordal graph that is not a complete graph has at least two non-adjacent simplicial vertices.

Proof: Use mathematical induction on the connected components.

Base case: If the graph is a complete graph, every vertex is simplicial. If the number of vertices is $\le 3$, the lemma holds.

If the graph has $\ge 4$ vertices and is not complete, there must exist $u, v$ such that $(u, v) \notin E$. Let $I$ be a minimal vertex cut set for $u, v$. Let $A$ and $B$ be the components containing $u$ and $v$ after removing $I$. By symmetry, consider $L = A \cup I$. If $L$ is a complete graph, $u$ is simplicial. If not, $L$ is a chordal graph (as an induced subgraph), so it has two non-adjacent simplicial vertices. Since $I$ is a clique, its vertices are all adjacent, so there must be a simplicial vertex in $A$. This vertex remains simplicial in the original graph.

Since each step partitions the graph into smaller components, the induction holds.

### Perfect Elimination Ordering (PEO)

Let $n = |V|$. A perfect elimination ordering is a permutation $v_1, v_2, \ldots, v_n$ such that $v_i$ is a simplicial vertex in the induced subgraph of $\{v_i, v_{i+1}, \ldots, v_n\}$.

**Lemma 8**: An undirected graph is chordal if and only if it has a perfect elimination ordering.

Necessity: A chordal graph with $1$ vertex has a PEO. By **Lemma 3** and **Lemma 7**, a PEO for a graph with $n$ vertices can be constructed by adding a simplicial vertex to a PEO of a graph with $n-1$ vertices.

Sufficiency: Assume a graph has a cycle of length $>3$ and a PEO. Let $v$ be the first vertex on the cycle to appear in the PEO. Let $v_1, v_2$ be its neighbors on the cycle. By the definition of a PEO, $v_1$ and $v_2$ must be adjacent, which contradicts the cycle property.

### Naive Algorithm

Repeatedly find a **simplicial vertex** $v$, add it to the PEO, and remove $v$ and its incident edges from the graph.

If all vertices are removed, the graph is chordal. If no simplicial vertex exists, it is not.

Time complexity: $O(n^4)$.

### MCS Algorithm

The **Maximum Cardinality Search** (MCS) algorithm can find a PEO in $O(n+m)$ time.

Number the vertices from $n$ down to $1$.

Let $label_x$ be the number of already-numbered neighbors of $x$. In each step, pick the unnumbered vertex with the largest $label$.

Use a linked list to maintain vertices for each $label$ value.

Since each edge contributes at most $2$ to $\sum_{i=1}^n label_i$, the time complexity is $O(n+m)$.

**Correctness Proof**:

Let $\alpha(x)$ be the position of $x$ in the sequence. We need to prove that for any chordal graph, the sequence produced is a PEO.

**Lemma 9**: Consider three vertices $u, v, w$ such that $\alpha(u) < \alpha(v) < \alpha(w)$. If $uw \in E$ and $vw \notin E$, then $w$ contributes to $label_u$ but not $label_v$. For $v$ to be numbered before $u$, there must exist $x$ such that $\alpha(v) < \alpha(x)$, $vx \in E$, and $ux \notin E$.

**Lemma 10**: No chordal graph contains a sequence $v_0, v_1, \dots, v_k (k \ge 2)$ satisfying:
1. $v_i v_j \in E$ iff $|i-j|=1$.
2. $\alpha(v_0) > \alpha(v_i) (i \in [1, k])$.
3. There exists $i \in [1, k-1]$ such that $\alpha(v_i) < \alpha(v_{i+1}) < \dots < \alpha(v_k)$ and $\alpha(v_i) < \alpha(v_{i-1}) < \dots < \alpha(v_1) < \alpha(v_k) < \alpha(v_0)$.

Proof: Similar to the proof of Lemma 6, this leads to a contradiction regarding the existence of an induced cycle of length $\ge 4$.

**Theorem 1**: For any chordal graph, the sequence produced by MCS is a PEO.

???+ note "Reference Implementation"
    ```cpp
    using namespace std;

    int n;
    vector<vector<int>> G;
    vector<int> p, rnk;
    void mcs() {
      vector<int> head(n, 0), prev(n + 1), next(n + 1), label(n + 1, 0);
      p.assign(n + 1, 0);
      rnk.assign(n + 1, 0);
      auto insert = [&](int v) {
        prev[v] = 0;
        next[v] = head[label[v]];
        if (next[v]) prev[next[v]] = v;
        head[label[v]] = v;
      };
      auto erase = [&](int v) {
        if (prev[v])
          next[prev[v]] = next[v];
        else
          head[label[v]] = next[v];
        if (next[v]) prev[next[v]] = prev[v];
      };
      for (int v = 1; v <= n; v++) insert(v);
      int largest = 0;
      for (int i = n; i >= 1; i--) {
        while (!head[largest]) largest--;
        int v = head[largest];
        erase(v);
        p[i] = v;
        rnk[v] = i;
        for (int u : G[v]) {
          if (rnk[u]) continue;
          erase(u);
          label[u]++;
          insert(u);
          largest = max(largest, label[u]);
        }
      }
    }
    ```

If the graph is not chordal, the sequence produced is not a PEO. Thus, we must verify if the sequence is a PEO.

### Verifying a PEO

#### Naive Algorithm

Check if the neighbors of $v_i$ in $\{v_{i+1}, \ldots, v_n\}$ form a clique. Time complexity: $O(nm)$.

#### Optimized Algorithm

Let $N^+(u)$ be the set of neighbors of $u$ appearing after $u$ in the sequence, and $f(u)$ be the vertex in $N^+(u)$ that appears earliest in the sequence. For each $u$ where $N^+(u) \neq \emptyset$, check if $N^+(u) \setminus \{f(u)\} \subseteq N^+(f(u))$.

This can be implemented in $O(n+m)$ by processing vertices in reverse order of the sequence and using vertex labels to mark neighbors.

???+ note "Reference Implementation"
    ```cpp
    using namespace std;

    int n;
    vector<vector<int>> G;
    vector<int> p, rnk;
    int fail_u, fail_v, fail_w;

    bool check() {
      vector<vector<int>> bucket(n + 1);
      vector<int> mark(n + 1, 0);
      for (int i = 1; i <= n; i++) {
        int u = p[i], first = 0;
        for (int v : G[u]) {
          if (rnk[v] > rnk[u] && (!first || rnk[v] < rnk[first])) first = v;
        }
        if (first) bucket[first].push_back(u);
      }

      fail_u = 0;
      for (int v = 1; v <= n; v++) {
        // Same group shares one mark; mark[w] == v means w is adjacent to current v
        for (int w : G[v]) mark[w] = v;
        for (int u : bucket[v]) {
          for (int w : G[u]) {
            if (rnk[w] > rnk[v] && mark[w] != v) {
              // Record the latest failure point in the sequence and its two adjacent nodes
              if (!fail_u || rnk[u] > rnk[fail_u]) {
                fail_u = u;
                fail_v = v;
                fail_w = w;
              }
              break;
            }
          }
        }
      }
      return !fail_u;
    }
    ```

Thus, **chordal graph recognition** can be solved in $O(n+m)$ time.

## Maximal Cliques in Chordal Graphs

Let $N(x)$ be the set of neighbors of $x$ that appear after $x$ in the PEO. The maximal cliques are of the form $\{x\} \cup N(x)$.

There are at most $n$ maximal cliques. We can check if $\{x\} \cup N(x)$ is maximal by comparing it with other sets.

???+ note "Reference Implementation"
    ```cpp
    for (int i = 1; i <= n; i++) {
      cur = 0;
      for (vector<int>::iterator it = G[p[i]].begin(); it != G[p[i]].end(); it++)
        if (rnk[p[i]] < rnk[*it]) {
          s[++cur] = *it;
          if (rnk[s[cur]] < rnk[s[1]]) swap(s[1], s[cur]);
        }
      fst[p[i]] = s[1];
      N[p[i]] = cur;
    }
    for (int i = 1; i <= n; i++) {
      if (!vis[p[i]]) ans++;
      if (N[p[i]] >= N[fst[p[i]]] + 1) vis[fst[p[i]]] = true;
    }
    ```

## Chromatic Number / Clique Number of Chordal Graphs

Constructive method: Color vertices in reverse order of the PEO, assigning each vertex the smallest available color. Time complexity: $O(n+m)$.

The chromatic number $\chi(G)$ equals the clique number $\omega(G)$, which is $\max |\{x\} \cup N(x)|$.

???+ note "Reference Implementation"
    ```cpp
    for (int i = 1; i <= n; i++) ans = max(ans, deg[i] + 1);
    ```

## Maximum Independent Set / Minimum Clique Cover

Maximum Independent Set: Iterate through the PEO, selecting a vertex if it has no neighbors already selected.

Minimum Clique Cover: If the maximum independent set is $\{v_1, v_2, \ldots, v_t\}$, the set of cliques $\{\{v_i\} \cup N(v_i) \mid i=1 \dots t\}$ forms a minimum clique cover. Time complexity: $O(n+m)$.

???+ note "Reference Implementation"
    ```cpp
    for (int i = 1; i <= n; i++)
      if (!vis[p[i]]) {
        ans++;
        for (vector<int>::iterator it = G[p[i]].begin(); it != G[p[i]].end(); it++)
          vis[*it] = true;
      }
    ```

## Practice Problems

[Library Checker - Chordal Graph Recognition](https://judge.yosupo.jp/problem/chordal_graph_recognition)

[SPOJ FISHNET - Fishing Net](https://www.spoj.com/problems/FISHNET)

[Luogu P3196 [HNOI2008] Magical Kingdom](https://www.luogu.com.cn/problem/P3196)

[Luogu P3852 [TJOI2007] Children](https://www.luogu.com.cn/problem/P3852)

## References

[Chordal Graph Notes](https://yhx-12243.github.io/OI-transit/memos/15.html)

[2009 WC Lecture Notes](https://github.com/hzwer/shareOI/blob/master/%E5%9B%BE%E8%AE%BA/%E5%BC%A6%E5%9B%BE%E4%B8%8E%E5%8C%BA%E9%97%B4%E5%9B%BE_%E9%99%88%E4%B8%B9%E7%90%A6.pptx)

[Chordal Graph Summary - Zu Su Yu](https://www.cnblogs.com/zhoushuyu/p/8716935.html)

[R. E. Tarjan and M. Yannakakis, Simple linear-time algorithms to test chordality of graphs, test acyclicity of hypergraphs, and selectively reduce acyclic hypergraphs, SIAM J. Comput., 13 (1984), pp. 566–579.](https://dl.acm.org/doi/abs/10.1137/0213035)
