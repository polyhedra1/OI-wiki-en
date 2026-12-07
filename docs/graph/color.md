## Vertex Coloring

(Here we discuss undirected graphs without self-loops.)

A vertex coloring of an undirected graph assigns colors to the vertices such that no two adjacent vertices share the same color. If $G$ is $k$-colorable but not $(k-1)$-colorable, then $k$ is called the chromatic number of $G$, denoted by $\chi(G)$.

For any graph $G$, we have $\chi(G) \leq \Delta(G) + 1$, where $\Delta(G)$ is the maximum degree.

### Brooks' Theorem

Let $G$ be a connected graph that is neither a complete graph nor an odd cycle. Then $\chi(G) \leq \Delta(G)$.

#### Proof

???+ note "Proof"
    Let $|V(G)|=n$, and consider proof by mathematical induction.
    
    First, when $n\leq 3$, the proposition clearly holds.
    
    Next, assuming the proposition holds for $n-1$, we will now strengthen the proposition step by step.
    
    Without loss of generality, we can only consider $\Delta(G)$-regular graphs, because a non-regular graph can be viewed as being formed by removing some edges from a regular graph, and this process does not affect the conclusion.
    
    For any regular graph $G$ that is neither a complete graph nor an odd cycle, arbitrarily pick a vertex $v$, and consider the subgraph $H := G - v$. By the induction hypothesis, $\chi(H) \leq \Delta(H) = \Delta(G)$. Next, we only need to prove that inserting $v$ into $H$ does not affect the conclusion.
    
    Let $\Delta := \Delta(G)$, and let the $\Delta$ colors used to color $H$ be $c_1, c_2, \dots, c_{\Delta}$, with $v_1, v_2, \dots, v_{\Delta}$ being the $\Delta$ neighbors of $v$. Without loss of generality, assume that all these neighbors of $v$ have pairwise distinct colors; otherwise, the proposition is proven.
    
    Next, let $H_{i,j}$ be the subgraph induced by all vertices in $H$ colored with $c_i$ or $c_j$ and all edges between them. Without loss of generality, assume that any two distinct vertices $v_i$ and $v_j$ must belong to the same connected component of $H_{i,j}$; otherwise, if they belong to different connected components, we can swap the colors of all vertices in one of the components so that $v_i$ and $v_j$ end up with the same color.
    
    > Swapping colors here means that if there are only two colors $a$ and $b$ in the graph, we recolor all vertices originally colored $a$ to $b$, and all vertices originally colored $b$ to $a$.
    
    Let this connected component be $C_{i,j}$. Then $C_{i,j}$ must simply be a path from $v_i$ to $v_j$. Since the degree of $v_i$ in $H$ is $\Delta - 1$, the neighbors of $v_i$ in $H$ must have pairwise distinct colors (otherwise, $v_i$ could be recolored to duplicate the color of another neighbor of $v$). Thus, the number of neighbors of $v_i$ in $C_{i,j}$ is $1$, and the same holds for $v_j$. Next, we take a path $P$ from $v_i$ to $v_j$ in $C_{i,j}$. If $C_{i,j} \neq P$, we can sequentially recolor the vertices along path $P$, letting $u$ be the first vertex encountered whose degree is greater than $2$. Notice that the neighbors of $u$ use at most $\Delta - 2$ colors, so $u$ can be recolored, thereby making $v_i$ and $v_j$ disconnected.
    
    Then, it is not hard to find that for any 3 distinct vertices $v_i, v_j, v_k$, we have $V(C_{i,j}) \cap V(C_{j,k}) = \{v_j\}$.
    
    At this point, our strengthening of the proposition is complete.
    
    The rest is simple. First, if the neighbors of $v$ are pairwise adjacent, the proposition is proven. Otherwise, assume $v_1$ and $v_2$ are not adjacent. Pick a neighbor $w$ of $v_1$ in $C_{1,2}$, and swap the colors in $C_{1,3}$. In the resulting new graph, $w \in V(C_{1,2}) \cap V(C_{2,3})$, which is a contradiction.
    
    This completes the proof of the proposition.

### Welsh–Powell Algorithm

The Welsh–Powell algorithm is a greedy algorithm to find a coloring scheme **without limiting the maximum number of colors**.

For an undirected graph $G$ without self-loops, let $V(G) := \{v_1, v_2, \dots, v_n\}$ be ordered such that:

$\deg(v_i) \geq \deg(v_{i+1}), \quad \forall 1 \leq i \leq n-1$

The number of colors used by the Welsh–Powell algorithm is at most $\max_{i=1}^n \min\{\deg(v_i) + 1, i\}$, and the time complexity of the algorithm is $O\left(n \max_{i=1}^n \min\{\deg(v_i) + 1, i\}\right) = O(n^2)$.

#### Algorithm Steps

1.  Sort the currently uncolored vertices in descending order of their degrees.
2.  Color the first vertex with an unused color.
3.  Iterate through the remaining vertices in order. If the current vertex is **not adjacent** to any vertex that has the **same** color as the first vertex, color it with that same color.
4.  If there are still uncolored vertices, return to step 1; otherwise, terminate.

An example is shown below:

![Original](images/color-1.svg)

We first sort the vertices in descending order of degree, obtaining:

| Order                   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9  | 10 | 11 | 12 | 13 |
| ----------------------- | - | - | - | - | - | - | - | - | -- | -- | -- | -- | -- |
| Vertex ID               | 4 | 5 | 0 | 2 | 9 | 1 | 3 | 6 | 10 | 12 | 7  | 8  | 11 |
| Degree                  | 5 | 5 | 4 | 4 | 4 | 3 | 3 | 3 | 3  | 3  | 2  | 2  | 1  |
| $\min\{\deg(v_i)+1,i\}$ | 1 | 2 | 3 | 4 | 5 | 4 | 4 | 4 | 4  | 4  | 3  | 3  | 2  |

Therefore, the maximum number of colors used by the Welsh–Powell algorithm is at most 5.

Also, since the graph contains a subgraph $C_3$, its chromatic number must be greater than or equal to 3.

-   First coloring pass:

    ![Colored 1](images/color-2.svg)

    Colors vertices `4`, `9`, `3`, `11`.
-   Second coloring pass:

    ![Colored 2](images/color-3.svg)

    Colors vertices `5`, `2`, `6`, `7`, `8`.
-   Third coloring pass:

    ![Colored 3](images/color-4.svg)

    Colors vertices `0`, `1`, `10`, `12`.

#### Proof

???+ note "Proof"
    For an undirected graph $G$ without self-loops, let $V(G) := \{v_1, v_2, \dots, v_n\}$ satisfy
    
    $\deg(v_i) \geq \deg(v_{i+1}), \quad \forall 1 \leq i \leq n-1$
    
    Let $V_0 = \varnothing$. We choose a subset $V_m$ from $V(G) \setminus \bigcup_{i=0}^{m-1} V_i$, where the elements satisfy:
    
    1.  $v_{k_m} \in V_m$, where $k_m = \min\{k : v_k \notin \bigcup_{i=0}^{m-1} V_i\}$
    2.  If
    
        $\{v_{i_{m,1}}, v_{i_{m,2}}, \dots, v_{i_{m,l_m}}\} \subset V_m, \quad i_{m,1} < i_{m,2} < \dots < i_{m,l_m}$
    
        then $v_j \in V_m$ if and only if
    
        1.  $j > i_{m,l_m}$
        2.  $v_j$ is not adjacent to any of $v_{i_{m,1}}, v_{i_{m,2}}, \dots, v_{i_{m,l_m}}$
    
    Clearly, if we color the vertices in $V_i$ with the $i$-th color, this coloring scheme matches the one produced by the Welsh–Powell algorithm. Obviously, we have:
    
    -   $V_1 \neq \varnothing$
    -   $V_i \cap V_j = \varnothing \iff i \neq j$
    -   $\exists \alpha(G) \in \Bbb{N}^*, \forall i > \alpha(G), \text{ s.t. } V_i = \varnothing$
    
    We only need to prove:
    
    $\bigcup_{i=1}^{\alpha(G)} V_i = V(G)$
    
    where
    
    $\chi(G) \leq \alpha(G) \leq \max_{i=1}^n \min\{\deg(v_i) + 1, i\}$
    
    The inequality on the left side is trivially true; we now consider the right side.
    
    First, it is easy to deduce that:
    
    If $v \notin \bigcup_{i=1}^m V_i$, then $v$ is adjacent to at least one vertex in each of $V_1, V_2, \dots, V_m$, which implies $\deg(v) \geq m$.
    
    Consequently,
    
    $v_j \in \bigcup_{i=1}^{\deg(v_j) + 1} V_i$
    
    On the other hand, based on the construction method of the sequence $\{V_i\}$, we can easily see that
    
    $v_j \in \bigcup_{i=1}^j V_i$
    
    Combining these two equations yields the proof.

## Edge Coloring

Edge coloring of an undirected graph requires adjacent edges to be colored with different colors. If $G$ is $k$-edge-colorable but not $(k-1)$-edge-colorable, then $k$ is called the chromatic index of $G$, denoted by $\chi'(G)$.

### Vizing's Theorem

Let $G$ be a simple graph. Then $\Delta(G) \leq \chi'(G) \leq \Delta(G) + 1$.

If $G$ is a bipartite graph, then $\chi'(G) = \Delta(G)$.

When $n$ is odd ($n \neq 1$), $\chi'(K_n) = n$; when $n$ is even, $\chi'(K_n) = n - 1$.

### Constructive Proof of Vizing's Theorem for Bipartite Graphs

???+ note "Proof"
    Add edges to the bipartite graph one by one in order.
    
    When attempting to add an edge $(x, y)$, find the smallest unused color numbers for $x$ and $y$, denoted as $l_x$ and $l_y$ respectively.
    
    If $l_x = l_y$, we can directly assign this color $l_x$ to the new edge.
    
    Otherwise, assume $l_x < l_y$. We can try to change the color of the edge incident to node $y$ that currently has color $l_x$, shifting its color to $l_y$.
    
    This modification process can be roughly viewed as a finite, unique augmenting path starting from $y$ and alternating through edges of colors $l_x, l_y, \dots$.
    
    Since the augmenting path is finite, we can invert the colors of all edges along this augmenting path—meaning edges originally colored $l_x$ become $l_y$, and edges originally colored $l_y$ become $l_x$.
    
    According to the properties of bipartite graphs, node $x$ cannot be a node on this augmenting path; otherwise, it would contradict the fact that its minimum unused color is $l_x$.
    
    Therefore, after the augmentation, we can directly set the color of the edge connecting $x$ and $y$ to $l_x$.
    
    The total construction time complexity is $O(nm)$.

???+ note "Sample Code [UVa10615 Rooks](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=18&page=show_problem&problem=1556)"
    ```cpp
    #include <iostream>

    constexpr int MAXN = 100;

    int t;
    int n;
    char a[MAXN + 10][MAXN + 10];
    int c[MAXN + 10][MAXN + 10];
    int ans;

    namespace graph {
    struct Vertex {
      int head;
      int deg;
      int vis[MAXN + 10];
    } vertex[2 * MAXN + 10], e;

    struct Edge {
      int head;
      int next;
      int col;
    } edge[2 * MAXN * MAXN + 10];

    int ecnt;

    void init() {
      for (int i = 0; i < MAXN + 10; i++) std::fill(c[i], c[i] + MAXN + 10, 0);
      for (int i = 1; i <= 2 * MAXN; i++) vertex[i] = e;
      for (int i = 0; i <= 2 * MAXN * MAXN; i++) edge[i].col = 0;
      ecnt = 1;
      ans = 0;
      return;
    }

    void addEdge(int tail, int head) {
      ecnt++;
      edge[ecnt].head = head;
      edge[ecnt].next = vertex[tail].head;
      vertex[tail].head = ecnt;
      vertex[tail].deg++;
      return;
    }

    int get(int u) {
      for (int i = 1; i <= n; i++)
        if (!vertex[u].vis[i]) return i;
      exit(1);
    }

    void DFS(int u, int ori, int upd) {
      if (vertex[u].vis[ori] == 0) {
        vertex[u].vis[upd] = 0;
        return;
      }
      int e = vertex[u].vis[ori];
      int v = edge[e].head;
      DFS(v, upd, ori);
      edge[e].col = upd;
      edge[e ^ 1].col = upd;
      vertex[u].vis[upd] = e;
      vertex[v].vis[upd] = e ^ 1;
      return;
    }

    void AddEdge(int u, int v) {
      addEdge(u, v);
      addEdge(v, u);
      return;
    }

    void solve() {
      for (int u = 1; u <= n; u++) {
        for (int e = vertex[u].head; e; e = edge[e].next) {
          int v = edge[e].head;
          if (edge[e].col) continue;
          int lu = get(u);
          int lv = get(v);
          if (lu < lv) DFS(v, lu, lv);
          if (lu > lv) DFS(u, lv, lu);
          int l = std::min(lu, lv);
          vertex[u].vis[l] = e;
          vertex[v].vis[l] = e ^ 1;
          edge[e].col = l;
          edge[e ^ 1].col = l;
        }
      }
    }

    void generate() {
      for (int u = 1; u <= n; u++) {
        for (int e = vertex[u].head; e; e = edge[e].next) {
          int v = edge[e].head;
          c[u][v - n] = edge[e].col;
        }
      }
      return;
    }
    }  // namespace graph

    void mian() {
      graph::init();
      std::cin >> n;
      for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++) std::cin >> a[i][j];
      for (int i = 1; i <= n; i++)
        for (int j = 1; j <= n; j++)
          if (a[i][j] == '*') graph::AddEdge(i, j + n);
      for (int i = 1; i <= n * 2; i++) ans = std::max(ans, graph::vertex[i].deg);
      graph::solve();
      graph::generate();
      std::cout << ans << '\n';
      for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) std::cout << c[i][j] << ' ';
        std::cout << '\n';
      }
      return;
    }

    int main() {
      std::cin >> t;
      while (t--) mian();
      return 0;
    }
    ```

??? note "A Non-Trivial Example Problem [uoj 444 Bipartite Graph](https://uoj.ac/problem/444)"
    This problem was authored by the writer as a Round 1 assignment problem for the training camp in 2018.
    
    First, we can find that the lower bound of the answer is the number of vertices whose degrees are not multiples of $k$.
    
    By splitting vertices in the bipartite graph, we can construct a solution that achieves this lower bound.
    
    If $\text{degree} \bmod k \neq 0$, we split the vertex into $\lfloor\text{degree}/k\rfloor$ nodes of degree $k$ and one node of degree $\text{degree} \bmod k$.
    
    If $\text{degree} \bmod k = 0$, we split it into $\text{degree}/k$ nodes of degree $k$.
    
    The split vertices have the same meaning in the original graph; that is, as long as the degree constraints are satisfied, the endpoint of an edge can connect to any of the split sub-vertices.
    
    According to Vizing's theorem, we can clearly construct a $k$-edge-coloring scheme for this graph.
    
    Since edge deletion is not closely related to Vizing's theorem, it is omitted here.
    
    Interested readers are welcome to read the editorial written by the author at the time.

## Chromatic Polynomial

$P(G, k)$ denotes the total number of distinct $k$-colorings of $G$.

$P(K_n, k) = k(k-1)\cdots(k-n+1)$

$P(N_n, k) = k^n$

In an undirected acyclic graph $G$:

1.  If $e = (v_i, v_j) \notin E(G)$, then $P(G, k) = P(G \cup e, k) + P(G \setminus e, k)$
2.  If $e = (v_i, v_j) \in E(G)$, then $P(G, k) = P(G - e, k) - P(G \setminus e, k)$

Theorem: Let $V_1$ be a vertex cut of $G$ such that $G[V_1]$ is a complete subgraph of order $|V_1|$, and $G - V_1$ has $p$ ($p \geq 2$) connected components. Then:

$P(G, k) = \frac{\prod_{i=1}^{p} (P(H_i, k))}{P(G[V_1], k)^{p-1}}$

where $H_i = G[V_1 \cup V(G_i)]$

## References

1.  [Graph coloring - Wikipedia](https://en.wikipedia.org/wiki/Graph_coloring)
2.  Welsh, D. J. A.; Powell, M. B. (1967), "[An upper bound for the chromatic number of a graph and its application to timetabling problems](https://doi.org/10.1093%2Fcomjnl%2F10.1.85)", The Computer Journal, 10 (1): 85–86
