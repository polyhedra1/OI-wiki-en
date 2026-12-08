author: accelsao, thallium, Chrogeek, Enter-tainer, ksyx, StudyingFather, H-J-Granger, Henry-ZHR, countercurrent-time, william-song-shy, 5ab-juruo, XiaoQuQuSD, hhc0001, GCVillager

Prerequisites: [Bipartite Graph](../bi-graph.md), [Graph Matching](./graph-match.md)

## Introduction

This article discusses the maximum matching problem for a bipartite graph $G=(X,Y,E)$.

A classic real-world example of bipartite matching is pairing men and women. Suppose there are several men ($X$) and women ($Y$), where each person can be paired at most once, and the allowed pairings are restricted by a given list ($E$). The task of the bipartite maximum matching algorithm is to find the maximum number of pairs under these constraints, such that as many people as possible are successfully matched.

???+ info "Tip"
    This article assumes that a partition (coloring) of the bipartite graph's vertex set $V$ is known: $V=X\cup Y$. If the partition of $V$ is not known in advance, it can be found in $O(|V|+|E|)$ time using the [Bipartite Graph Coloring Algorithm](../bi-graph.md#recognition).

## Kuhn's Algorithm

Kuhn's algorithm is a direct application of [Berge's Lemma](./graph-match.md#introduction). It is also a component of the [Hungarian Algorithm](./bigraph-weight-match.md#hungarian-algorithm-kuhnmunkres-algorithm).

### Algorithm Process

To find a maximum matching, the algorithm iterates through all vertices, attempting to find and augment an augmenting path starting from each vertex. Since the length of an augmenting path is always odd, its endpoints in a bipartite graph must lie in different parts. This implies that we only need to consider augmenting paths starting from the left part.

To find an augmenting path, we can orient the bipartite graph based on the current matching $M$. In an augmenting path (or any alternating path) starting from an unmatched vertex in the left part, we must traverse a non-matching edge from the left part to the right part, and then a matching edge from the right part to the left part. Therefore, we can define all non-matching edges to point to the right part, and all matching edges to point to the left part. The problem of finding an augmenting path is then converted into finding a simple path from an unmatched vertex in the left part to an unmatched vertex in the right part in this directed graph. This problem can be easily solved in $O(|E|)$ time using [DFS](../dfs.md) or [BFS](../bfs.md).

![](images/bigraph-match-1.svg)

(In the figure, dark nodes are matched vertices, light nodes are unmatched vertices, red edges are matching edges, black edges are non-matching edges, and arrows represent the orientation corresponding to the current matching. As shown in the figure, the path $1\rightarrow 8\rightarrow 3\rightarrow 11\rightarrow 6\rightarrow 12$ is an augmenting path relative to the current matching.)

At the start of the algorithm, all edges point to the right part. Every time an augmenting path is found, all edges along the path must be reversed to indicate that their matching status has been flipped. When the algorithm terminates, all edges pointing to the left part are matching edges.

Since we only need to iterate through $O(|V|)$ vertices in the left part [each once](./graph-match.md#introduction), the total time complexity of the algorithm is $O(|V||E|)$.

### Optimizations

There are several simple techniques to optimize the constant factor of Kuhn's algorithm:

1.  Kuhn's algorithm is based on Berge's Lemma, which does not require the bipartite graph's parts to be given in advance. Therefore, even if the left and right parts are not explicitly defined, Kuhn's algorithm will work correctly as long as the graph is bipartite. However, coloring the bipartite graph to determine its left and right parts beforehand is usually more efficient.
2.  Since the time complexity of the Kuhn's algorithm described above is actually $O(|X||E|)$, we can choose the smaller of the two parts of the bipartite graph as the left part $X$.
3.  When searching for augmenting paths, the markers used to avoid redundant searches do not need to be cleared for every DFS. We can attempt to find augmenting paths for all unmatched left-part vertices before clearing the markers. In one such round of searching, each edge is visited at most once, so the complexity remains $O(|E|)$; however, multiple augmenting paths may be found in a single round, so the total number of rounds $k$ will not exceed $|M|+1$, where $M$ is the maximum matching. Consequently, the overall complexity of the algorithm is reduced to $O(k|E|)$.
4.  When searching for augmenting paths, prioritize unmatched right-part vertices, as this implies shorter augmenting paths.
5.  Since Berge's Lemma does not require the initial matching to be empty, Kuhn's algorithm can start with a random set of disjoint edges as an initial matching to reduce the number of subsequent searches. If optimization 3 is already applied, this optimization can be ignored.

Although the worst-case complexity remains $O(|V||E|)$, a fully optimized Kuhn's algorithm is quite efficient. However, to avoid specific test cases that trigger the worst-case complexity, it is recommended to randomly shuffle the order of edges or vertices before matching.

### Reference Implementation

In implementation, there is no need to explicitly maintain the orientation; it suffices to maintain the matched vertex for each vertex.

??? example "Template Problem [Library Checker - Matching on Bipartite Graph](https://judge.yosupo.jp/problem/bipartitematching)"
    ```cpp
    #include <algorithm>
    #include <ctime>
    #include <iostream>
    #include <random>
    #include <tuple>
    #include <vector>

    std::mt19937_64 rng(
        static_cast<std::mt19937_64::result_type>(std::time(nullptr)));

    struct BipartiteGraph {
      int n1, n2;                       // number of vertices in X and Y, resp.
      std::vector<std::vector<int>> g;  // edges from X to Y
      std::vector<int> ma, mb;  // matches from X to Y and from Y to X, resp.
      std::vector<bool> vis;    // visiting marks for DFS.

      BipartiteGraph(int n1, int n2)
          : n1(n1), n2(n2), g(n1), ma(n1, -1), mb(n2, -1) {}

      // Add an edge from u in X to v in Y.
      void add_edge(int u, int v) { g[u].emplace_back(v); }

      // Find an augmenting path starting at u.
      bool dfs(int u) {
        vis[u] = true;
        // Heuristic: find unsaturated vertices whenever possible.
        for (int v : g[u]) {
          if (mb[v] == -1) {
            ma[u] = v;
            mb[v] = u;
            return true;
          }
        }
        for (int v : g[u]) {
          if (!vis[mb[v]] && dfs(mb[v])) {
            ma[u] = v;
            mb[v] = u;
            return true;
          }
        }
        return false;
      }

      // Kuhn's maximum matching algorithm.
      std::vector<std::pair<int, int>> kuhn_maximum_matching() {
        // Randomly shuffle the edges.
        for (int u = 0; u < n1; ++u) {
          std::shuffle(g[u].begin(), g[u].end(), rng);
        }
        // Find a maximal set of vertex-disjoint augmenting paths in each round.
        while (true) {
          bool succ = false;
          vis.assign(n1, false);
          for (int u = 0; u < n1; ++u) {
            succ |= ma[u] == -1 && dfs(u);
          }
          if (!succ) break;
        }
        // Collect the matched pairs.
        std::vector<std::pair<int, int>> matches;
        matches.reserve(n1);
        for (int u = 0; u < n1; ++u) {
          if (ma[u] != -1) {
            matches.emplace_back(u, ma[u]);
          }
        }
        return matches;
      }
    };

    int main() {
      std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
      int n1, n2, m;
      std::cin >> n1 >> n2 >> m;
      BipartiteGraph gr(n1, n2);
      for (int i = 0; i < m; ++i) {
        int u, v;
        std::cin >> u >> v;
        gr.add_edge(u, v);
      }
      auto res = gr.kuhn_maximum_matching();
      std::cout << res.size() << '\n';
      for (int i = 0; i < res.size(); ++i) {
        std::cout << res[i].first << ' ' << res[i].second << '\n';
      }
      return 0;
    }
    ```

## Hopcroft–Karp Algorithm

The Hopcroft–Karp algorithm further optimizes the process of finding augmenting paths in Kuhn's algorithm, reducing the total number of rounds to $O(|V|^{1/2})$, thereby achieving a time complexity of $O(|V|^{1/2}|E|)$. This algorithm is essentially a special case of the [Dinic Algorithm](../flow/max-flow.md#dinics-algorithm).

### Algorithm Process

The algorithm still searches for augmenting paths, but to complete the matching in fewer rounds, it adopts the following strategy in each round:

1.  Orient matching edges to point to the left part and non-matching edges to point to the right part.
2.  Perform a BFS on the directed graph starting from all unmatched left-part vertices, recording the layer $d(v)$ of each visited vertex, until an unmatched right-part vertex is reached at some layer. If no unmatched right-part vertex is found after the BFS, the current matching is already a maximum matching.
3.  Perform a DFS starting from each unmatched left-part vertex to find and augment paths. During DFS, extend only along edges that satisfy the condition of consecutive and strictly increasing layers (i.e., $d(v') = d(v) + 1$), and visit only vertices not yet visited in the current DFS round. Specifically, the DFS will not visit vertices that were not reached in the preceding BFS step.

In network flow terminology, step 2 constructs a layered graph, and step 3 finds a blocking flow in the layered graph. A layered graph is one where every edge necessarily points from one layer to the next; a blocking flow, in this context, refers to a maximal set of vertex-disjoint augmenting paths. The set of augmenting paths obtained in step 3 is necessarily maximal: if it were not, and a new augmenting path existed, such a path should have been found when its starting vertex was enumerated.

Compared to Kuhn's algorithm, the key change in the Hopcroft–Karp algorithm is the addition of the layered graph construction step before finding the blocking flow. Performing DFS based on the layered graph ensures that the algorithm always follows the shortest paths to each vertex. The advantage of this is that the length of the augmenting paths found in different rounds of the algorithm is strictly increasing. Furthermore, it can be proven that until the maximum matching is found, the length of the augmenting paths increases at most $3|M|^{1/2}$ times, where $|M|$ is the size of the maximum matching. This limits the total number of augmentation rounds to $O(|M|^{1/2})$, leading to a time complexity of $O(|M|^{1/2}|E|)$. Since $2|M|\le |V|$, the time complexity can also be written with the looser upper bound $O(|V|^{1/2}|E|)$.

??? note "Proof"
    First, we show that the length of the augmenting paths found in different rounds of the algorithm is strictly increasing.
    
    Suppose that in the current round's BFS, vertices extend $\ell$ layers forward. Since all unmatched right-part vertices found in the BFS are at the same layer, all augmenting paths found in this round's DFS have length $\ell$. We need to prove that after augmenting along this set of paths $\{P_i\}$, the directed graph obtained by re-orienting will no longer contain any augmenting path of length $\le \ell$.
    
    In fact, if $P$ is the shortest augmenting path relative to $M$, and $P'$ is an augmenting path relative to $M\oplus P$, then $|P'|\ge |P| + 2|P\cap P'|$ holds. This is because $N=(M\oplus P)\oplus P'$ has been augmented twice relative to $M$, so similar to the [proof of Berge's Lemma](./graph-match.md#introduction), the symmetric difference $M\oplus N=P\oplus P'$ must contain at least two vertex-disjoint augmenting paths $P_1$ and $P_2$ relative to $M$. Due to the minimality of $P$, we have:
    
    $$
    2|P|\le |P_1|+|P_2|\le |P\oplus P'| = |P| + |P'| - 2|P\cap P'|.
    $$
    
    This shows $|P'|\ge |P| + 2|P\cap P'|$. Therefore, if a new augmenting path $P'$ exists after adding the augmenting paths $\{P_i\}$ and it has the same length, it must be vertex-disjoint from them, which contradicts the maximality of $\{P_i\}$. This contradiction shows that after augmenting the blocking flow, new augmenting paths must be strictly longer.
    
    Finally, we need to show that the length of the augmenting paths increases at most $3|M|^{1/2}$ times.
    
    Let $p=\lfloor|M|^{1/2}\rfloor$. After the first $p$ rounds, the length of the remaining augmenting paths is at least $|M|^{1/2}$. Let the current matching be $M_p$. Similar to the previous case, we can show that the graph $(V,M\oplus M_p)$ contains $|M|-|M_p|$ vertex-disjoint augmenting paths relative to $M_p$. Each augmenting path uses at least $|M|^{1/2}/2$ matching edges from $M$, so the total number of these augmenting paths does not exceed $2|M|^{1/2}$, meaning $|M|-|M_p|\le 2|M|^{1/2}$. This implies that starting from $M_p$, at most $2|M|^{1/2}$ more augmentations can occur, which also means the algorithm performs at most $2|M|^{1/2}$ more rounds of augmentation. Thus, the length of the augmenting paths increases at most $3|M|^{1/2}$ times in total.

This is only a worst-case estimate for the Hopcroft–Karp algorithm. In practice, on random graphs, the time complexity of the Hopcroft–Karp algorithm is $O(|E|\log |V|)$ with high probability[^hk-comp-ref].

[^hk-comp-ref]: Hopcroft, J. E., & Karp, R. M. (1973). An $n^{5/2}$ algorithm for maximum matchings in bipartite graphs. *SIAM Journal on Computing*, 2(4), 225-231.

### Optimization

When constructing the layered graph, the Hopcroft–Karp algorithm, like the standard Dinic's algorithm, terminates upon reaching an unmatched vertex in the right partition. However, for the bipartite matching problem specifically, this is unnecessary. Furthermore, because the BFS terminates prematurely, it limits the scope of the subsequent DFS, resulting in a limited number of augmenting paths found per round, which slows down the overall matching efficiency. On some graphs, its efficiency is even worse than an optimized Kuhn's algorithm. Therefore, a simple improvement is to not terminate the BFS early, but rather construct the layered graph for all reachable vertices.

??? note "Proof of Correctness"
    In the optimized algorithm, the lengths of the augmenting paths in the blocking flow are no longer identical, so the complexity proof provided earlier no longer holds. However, it can be shown that by constructing an auxiliary graph for each round of the algorithm, one can still establish that the length of the shortest augmenting path increases strictly, thereby ensuring the worst-case complexity remains correct.
    
    Let the bipartite graph be $G=(X,Y,E)$ and the current matching be $M$. Let $W\subseteq Y$ be the set of unmatched right-partition vertices reachable via BFS, and let $d(y)$ be the length of the shortest augmenting path to $y \in W$. Let $d_\text{max} = \max_{y\in W}d(y)$. For each $y \in W$, we can create a new chain starting from $y$ with length $d_\text{max} - d(y)$, labeling the new vertices alternately as left-partition and right-partition vertices, and labeling the new edges alternately as matching and non-matching edges. Let the resulting graph be $G'=(X',Y',E')$ with matching $M'$, where the shortest augmenting path length is $d_\text{max}$. There exists a bijection between the augmenting paths relative to $M$ found along the layered graph in $G$ (i.e., the shortest augmenting paths to the respective vertices) and the global shortest augmenting paths relative to $M'$ in $G'$. Therefore, finding a blocking flow and augmenting in the layered graph of $G$ is equivalent to finding a blocking flow and augmenting in the layered graph of $G'$. According to the previous proof, after augmentation, there will be no augmenting paths of length $d_\text{max}$ in $G'$. Consequently, there will be no augmenting paths of length $d_\text{min}=\min_{y\in W} d(y)$ in $G$: because such an augmenting path, through the newly extended alternating path, would necessarily correspond to an augmenting path of length $d_\text{max}$ in $G'$. Thus, we again obtain the conclusion that the length of the shortest augmenting path increases strictly between different rounds of the algorithm. Therefore, the overall complexity remains $O(|M|^{1/2}|E|)$.

### Reference Implementation

??? example "Template Problem [Library Checker - Matching on Bipartite Graph](https://judge.yosupo.jp/problem/bipartitematching)"
    ```cpp
    #include <algorithm>
    #include <iostream>
    #include <queue>
    #include <tuple>
    #include <vector>

    struct BipartiteGraph {
      int n1, n2;                       // number of vertices in X and Y, resp.
      std::vector<std::vector<int>> g;  // edges from X to Y
      std::vector<int> ma, mb;  // matches from X to Y and from Y to X, resp.
      std::vector<int> dist;    // distance from unsaturated vertices in X.

      BipartiteGraph(int n1, int n2)
          : n1(n1), n2(n2), g(n1), ma(n1, -1), mb(n2, -1) {}

      // Add an edge from u in X to v in Y.
      void add_edge(int u, int v) { g[u].emplace_back(v); }

      // Build the level graph.
      bool bfs() {
        dist.assign(n1, -1);
        std::queue<int> q;
        for (int u = 0; u < n1; ++u) {
          if (ma[u] == -1) {
            dist[u] = 0;
            q.emplace(u);
          }
        }
        // Build the level graph for all reachable vertices.
        bool succ = false;
        while (!q.empty()) {
          int u = q.front();
          q.pop();
          for (int v : g[u]) {
            if (mb[v] == -1) {
              succ = true;
            } else if (dist[mb[v]] == -1) {
              dist[mb[v]] = dist[u] + 1;
              q.emplace(mb[v]);
            }
          }
        }
        return succ;
      }

      // Find an augmenting path starting at u.
      bool dfs(int u) {
        for (int v : g[u]) {
          if (mb[v] == -1 || (dist[mb[v]] == dist[u] + 1 && dfs(mb[v]))) {
            ma[u] = v;
            mb[v] = u;
            return true;
          }
        }
        dist[u] = -1;  // Mark this point as unreachable after one visit.
        return false;
      }

      // Hopcroft-Karp maximum matching algorithm.
      std::vector<std::pair<int, int>> hopcroft_karp_maximum_matching() {
        // Build the level graph and then find a blocking flow.
        while (bfs()) {
          for (int u = 0; u < n1; ++u) {
            if (ma[u] == -1) {
              dfs(u);
            }
          }
        }
        // Collect the matched pairs.
        std::vector<std::pair<int, int>> matches;
        matches.reserve(n1);
        for (int u = 0; u < n1; ++u) {
          if (ma[u] != -1) {
            matches.emplace_back(u, ma[u]);
          }
        }
        return matches;
      }
    };

    int main() {
      std::ios::sync_with_stdio(false), std::cin.tie(nullptr);
      int n1, n2, m;
      std::cin >> n1 >> n2 >> m;
      BipartiteGraph gr(n1, n2);
      for (int i = 0; i < m; ++i) {
        int u, v;
        std::cin >> u >> v;
        gr.add_edge(u, v);
      }
      auto res = gr.hopcroft_karp_maximum_matching();
      std::cout << res.size() << '\n';
      for (int i = 0; i < res.size(); ++i) {
        std::cout << res[i].first << ' ' << res[i].second << '\n';
      }
      return 0;
    }
    ```

## Reduction to Maximum Flow

The bipartite maximum matching problem can be reduced to the maximum flow problem.

![](images/bigraph-match-2.svg)

As shown in the figure, add two vertices as the source and the sink. Connect an edge from the source to each left-partition vertex; connect an edge from each right-partition vertex to the sink; and for every undirected edge in the bipartite graph, connect a directed edge from the left-partition vertex to the right-partition vertex. All edges have a capacity of $1$. Each integer flow in the resulting directed graph corresponds one-to-one with a matching in the bipartite graph, and the flow value equals the size of the corresponding matching. Therefore, solving the bipartite maximum matching is equivalent to solving the maximum flow in the corresponding directed graph.

Any algorithm that solves the maximum flow problem can be used to solve the bipartite maximum matching problem. It is easy to see that both the Kuhn's algorithm and the Hopcroft–Karp algorithm are special cases of corresponding algorithms for the maximum flow problem. Similarly, [Push-Relabel algorithms](../flow/max-flow.md#push-relabel-algorithm) can also be used to solve the bipartite maximum matching problem. However, note that when any maximum flow algorithm is applied to the bipartite maximum matching problem, it requires targeted optimization to avoid excessive constant factors.

### Linear Programming Form

Like other maximum flow problems, the maximum matching problem for a bipartite graph $G=(X,Y,E)$ (let $V=X\cup Y$) can be written as a linear programming problem. If we let $x_e\in\{0,1\}$ represent whether edge $e$ belongs to the matching, we obtain the following linear programming problem:

$$
\begin{aligned}
\max_{\{x_e\}}\;& \sum_{e\in E}x_e \\
\text{subject to } & \sum_{e\sim v} x_{e} \le 1,~\forall v\in V,\\
& x_e\ge 0,~\forall e\in E.
\end{aligned}
$$

Here, $e\sim v$ denotes the incidence relation, meaning vertex $v$ is one of the endpoints of edge $e$. Besides non-negativity constraints, the problem constraints require that each vertex $v\in V$ is associated with at most one edge, which is the definition of a matching. Therefore, all matchings correspond to certain integer points in the feasible region of this linear program.

The converse is not true. In a feasible solution, $x_e$ might be a fraction, which does not represent any actual matching. Nevertheless, for a bipartite graph $G$, all extreme point solutions of the above linear program are integer points. This means the optimal value of the objective function can always be achieved at an integer point, without needing to consider non-integer cases. This property does not hold for general graphs; therefore, the above linear programming is not equivalent to the maximum matching problem in general graphs.

The dual problem of this linear programming problem can be written in the following form:

$$
\begin{aligned}
\min_{\{y_v\}}\;& \sum_{v\in V}y_v \\
\text{subject to } & y_u+y_v \ge 1,~\forall (u,v)\in E,\\
& y_v\ge 0,~\forall v\in V.
\end{aligned}
$$

As we will see later, this is exactly the minimum vertex cover problem for bipartite graphs.

## Dulmage–Mendelsohn Decomposition

Using the maximum matching of a bipartite graph, vertices can be partitioned into several disjoint subsets, thereby completely characterizing the distribution and structural features of all maximum matchings in the bipartite graph. This is the Dulmage–Mendelsohn decomposition. In competitive programming, this decomposition can be used to identify critical vertices and edges in maximum matchings, thereby determining the uniqueness of a maximum matching or solving bipartite game problems.

### Construction Method

Let $M$ be a maximum matching of a bipartite graph $G=(X,Y,E)$.

![](images/bigraph-match-4.svg)

As shown in the figure, we can define the following three subsets for all vertices $V=X\cup Y$:

-   Even-reachable vertices $\mathcal E$: The set of all vertices reachable from an unmatched vertex along an alternating path of even length.
-   Odd-reachable vertices $\mathcal O$: The set of all vertices reachable from an unmatched vertex along an alternating path of odd length.
-   Unreachable vertices $\mathcal U$: The set of all vertices that cannot be reached from an unmatched vertex along an alternating path.

It can be proven that the three vertex sets $\mathcal E, \mathcal O, \mathcal U$ have the following properties:

???+ note "Properties"
    1.  The sets $\mathcal E, \mathcal O, \mathcal U$ form a partition of the vertex set, and this partition is independent of the choice of the maximum matching $M$.
    2.  Any maximum matching of graph $G$ contains a perfect matching between vertices in $\mathcal U$, and matches every vertex in $\mathcal O$ to a vertex in $\mathcal E$. That is, the size of the maximum matching of graph $G$ is equal to $|\mathcal O|+|\mathcal U|/2$.
    3.  Graph $G$ contains no edges connecting a vertex in $\mathcal E$ to a vertex in $\mathcal E\cup\mathcal U$.
    
    ??? note "Proof"
        1.  By definition, $\mathcal U$ and $\mathcal E\cup\mathcal O$ are disjoint. We only need to prove that $\mathcal E$ and $\mathcal O$ are disjoint. If not, for a vertex $v\in\mathcal E\cap\mathcal O$, there exists an alternating path of even length from an unmatched vertex $a$ to $v$, and an alternating path of odd length from an unmatched vertex $b$ to $v$. Since $G$ is a bipartite graph, $a\neq b$, and the edges reaching $v$ in the two paths are a matching edge and a non-matching edge, respectively. Connecting the two paths yields an alternating path from $a$ through $v$ to $b$. This is an augmenting path, which contradicts the fact that $M$ is a maximum matching. Thus, $\mathcal E\cap\mathcal O=\varnothing$.
        
            Let $M'$ be a maximum matching different from $M$. Repeating the [proof of Berge's Lemma](./graph-match.md#introduction) shows that $M'\oplus M$ consists only of paths of even length and even cycles. Starting from the maximum matching $M$, one can flip the edges (swap matching and non-matching edges) in these connected components (paths and cycles) one by one to obtain the maximum matching $M'$. When flipping an even cycle, unmatched vertices remain unmatched, and the parity of the length of alternating paths starting from them does not change; when flipping an even-length path, the matching status of the two endpoints is swapped, but the parity of the path length from them to any point in the path remains consistent. Therefore, during the flipping process, the sets $\mathcal E, \mathcal O, \mathcal U$ remain unchanged. This shows that this decomposition is independent of the choice of the maximum matching $M$.
        2.  If a matching edge appears in an alternating path starting from an unmatched vertex $v$, the parity of the distances of its two endpoints from $v$ must be different, thus they belong to sets $\mathcal E$ and $\mathcal O$ respectively; otherwise, both endpoints must be in $\mathcal U$. This shows that matching edges in a maximum matching must be $\mathcal E\mathcal O$ edges or $\mathcal U\mathcal U$ edges. Conversely, an unmatched vertex can be reached along an alternating path of length zero starting from itself, so it only appears in set $\mathcal E$, which means vertices in $\mathcal O$ and $\mathcal U$ are all matched vertices. Simple counting shows that the size of the maximum matching is $|\mathcal O|+|\mathcal U|/2$.
        3.  By definition, any vertex $a$ in $\mathcal E$ can be reached from an unmatched vertex $v$ along an even-length alternating path, meaning vertices in $\mathcal E$ are either unmatched or the alternating path $P$ reaching them ends with a matching edge. If there exists an edge in $G$ connecting $a$ to some vertex $b$ in $\mathcal E\cup\mathcal U$, then according to the discussion above, this edge must be a non-matching edge, and we could extend the alternating path $P$ along it. This would imply vertex $b$ also belongs to set $\mathcal O$, which contradicts the first property. Therefore, there are no edges in $G$ connecting vertices in $\mathcal E$ to vertices in $\mathcal E\cup\mathcal U$.

The resulting decomposition of the vertex set $V=\mathcal E\cup\mathcal O\cup\mathcal U$ is called the **Dulmage–Mendelsohn decomposition**. After finding a maximum matching using the algorithms described above, the Dulmage–Mendelsohn decomposition can be computed in $O(|V|+|E|)$ time using BFS.

### Critical Points of Maximum Matching

If a vertex $v$ is a matched vertex in every maximum matching of a bipartite graph $G$, it is called a critical point of the maximum matching. The following conclusion states: a vertex is a critical point if and only if, in a maximum matching, there is no alternating path of even length starting from an unmatched vertex and reaching that vertex.

???+ note "Theorem"
    Let the Dulmage–Mendelsohn decomposition of a bipartite graph $G=(X,Y,E)$ be $V=\mathcal E\cup\mathcal O\cup\mathcal U$. Then, a vertex $v\in V$ is a critical point if and only if $v\in\mathcal O\cup \mathcal U$.
    
    ??? note "Proof"
        According to the properties of the Dulmage–Mendelsohn decomposition, in any maximum matching of graph $G$, vertices in $\mathcal O$ and $\mathcal U$ must be matched vertices. Therefore, vertices in $\mathcal O\cup \mathcal U$ are necessarily critical points. Next, we need to show that there are no critical points in the set $\mathcal E$. If a vertex $a\in\mathcal E$ were a critical point in a maximum matching $M$, there would exist an even-length alternating path $P$ connecting vertex $a$ to some unmatched vertex $b\in\mathcal E$. By flipping all edges along this path, we obtain a maximum matching $M\oplus P$ in which vertex $a$ becomes an unmatched vertex. Therefore, there are no critical points in the set $\mathcal E$.

Thus, to find the critical points of a maximum matching, one only needs to compute the Dulmage–Mendelsohn decomposition.

### Critical Edges of Maximum Matching

Similarly, if an edge $e$ is a matched edge in every maximum matching of a bipartite graph $G$, it is called a critical edge of the maximum matching. The maximum matching of a bipartite graph is unique if and only if all matched edges in one of its maximum matchings are critical edges.

???+ note "Theorem"
    Let the Dulmage–Mendelsohn decomposition of a bipartite graph $G=(X,Y,E)$ be $V=\mathcal E\cup\mathcal O\cup\mathcal U$, and let $M$ be one of its maximum matchings. Then, an edge $e\in E$ is a critical edge if and only if both endpoints of $e$ are in $\mathcal U$, $e$ is a matched edge in $M$, and there exists no alternating cycle containing edge $e$ with respect to $M$.
    
    ??? note "Proof"
        The endpoints of a critical edge must be critical points. According to the properties of the Dulmage–Mendelsohn decomposition, the edges of a maximum matching can only be $\mathcal E\mathcal O$ edges or $\mathcal U\mathcal U$ edges. However, there are no critical points in $\mathcal E$, so critical edges can only be $\mathcal U\mathcal U$ edges. Of course, a critical edge must also be a matched edge in $M$. Suppose $e\in M$ is a $\mathcal U\mathcal U$ edge. It is not a critical edge if and only if there exists another maximum matching $M'\neq M$ such that $e\in M\oplus M'$. Repeating the [proof of Berge's Lemma](./graph-match.md#introduction) shows that $M'\oplus M$ consists only of even-length paths and even cycles. One of the endpoints of these paths is an unmatched vertex with respect to $M$, so the vertices in the path are not in $\mathcal U$, which contradicts the selection of edge $e$. Therefore, edge $e$ can only appear in an even cycle. Thus, a $\mathcal U\mathcal U$ edge $e\in M$ is not a critical edge if and only if there exists an alternating cycle containing edge $e$ with respect to $M$. This is what we set out to prove.

Therefore, to find the critical edges of a maximum matching, one needs to follow these steps:

1.  Find a maximum matching $M$ of graph $G$;
2.  Orient the edges of graph $G$ according to $M$ to obtain a directed graph $G_M$;
3.  Perform BFS to find the set $\mathcal U$ in the Dulmage–Mendelsohn decomposition, which is the set of vertices that cannot be reached from an unmatched vertex along an alternating path;
4.  Use [Tarjan's algorithm](../scc.md#tarjans-algorithm) to find all strongly connected components of the directed graph $G_M$;
5.  Traverse the edges in matching $M$; if both endpoints are in $\mathcal U$ but are not in the same strongly connected component, it is a critical edge.

After obtaining the maximum matching, the time complexity of the subsequent steps is $O(|V|+|E|)$.

## Related Problems

Algorithms for bipartite maximum matching can be used to solve other combinatorial optimization problems.

### Bipartite Minimum Vertex Cover

The minimum vertex cover problem is to select the minimum number of vertices in an undirected graph such that every edge has at least one endpoint selected.

The minimum vertex cover problem for general graphs is NP-hard, but for bipartite graphs, Kőnig's theorem shows that it can be reduced to the maximum matching problem and solved efficiently. The proof of the theorem also provides a construction for the minimum vertex cover.

???+ note "Kőnig's Theorem"
    In a bipartite graph, the number of vertices in a minimum vertex cover equals the number of edges in a maximum matching.
    
    ??? note "Proof"
        Let $M$ be a maximum matching of a bipartite graph $G=(X,Y,E)$. Let $U$ be the set of unmatched vertices in the left partition, and let $Z$ be the set of vertices reachable from $U$ via an alternating path in graph $G$. Then, the vertex set $C=(X\setminus Z)\cup(Y\cap Z)$ is the required minimum vertex cover.
        
        ![](images/bigraph-match-3.svg)
        
        First, the set $C$ is a vertex cover. Suppose not; then there exists an edge $(u,v)\in E$ such that $u\in X\cap Z$ and $v\in Y\setminus Z$. If edge $(u,v)$ is a matched edge, then the last edge in the path $P_u$ reaching $u$ would be $(v,u)$, which contradicts $v\notin Z$; if edge $(u,v)$ is not a matched edge, then $P_u$ can be extended along edge $(u,v)$ to obtain an alternating path reaching $v$, which also contradicts $v\notin Z$. These contradictions show that all edges contain at least one endpoint in $C$, so $C$ is a vertex cover.
        
        Next, we need to show that $C$ is a minimum vertex cover. To cover all edges in the maximum matching $M$, any vertex cover must contain at least $|M|$ vertices. Therefore, we only need to prove $|C|=|M|$, which would imply it is a minimum vertex cover. This is equivalent to proving that $C$ contains no vertices other than one endpoint for each matched edge; that is, $C$ contains no unmatched vertices. Suppose not; there exists an unmatched vertex $v\in C$. If $v\in X$, then $v\in U\subseteq Z$, which contradicts the construction of $C$; if $v\in Y$, then an alternating path reaching $v$ is an augmenting path with respect to $M$, which, by Berge's Lemma, contradicts that $M$ is a maximum matching. These contradictions show that no such unmatched vertex exists, and thus $C$ is a minimum vertex cover.

From the perspective of network flow, the minimum vertex cover problem is a minimum cut problem: selecting a left-partition vertex corresponds to cutting the edge between it and the source; selecting a right-partition vertex corresponds to cutting the edge between it and the sink. From the perspective of linear programming, the minimum vertex cover problem is the dual of the maximum matching problem. Therefore, Kőnig's theorem can be viewed as a special case of the [Max-Flow Min-Cut Theorem](../flow/max-flow.md#max-flow-min-cut-theorem), or more generally, a special case of the strong duality theorem of linear programming.

### Bipartite Maximum Independent Set

The maximum independent set problem is to select the maximum number of vertices in an undirected graph such that no two vertices are adjacent.

For general graphs, the following theorem holds:

???+ note "Theorem"
    In a graph $G=(V,E)$, a vertex set $C\subseteq V$ is a vertex cover if and only if its complement $V\setminus C$ is an independent set.
    
    ??? note "Proof"
        A vertex set $C$ is a vertex cover if and only if for every edge $e$ in $E$, at least one of its two endpoints appears in set $C$, which is true if and only if no edge in $E$ has both endpoints in $V\setminus C$, which is true if and only if $V\setminus C$ is an independent set.

???+ note "Corollary"
    In a graph $G=(V,E)$, the sum of the sizes of the minimum vertex cover and the maximum independent set equals the number of vertices.

Therefore, like the minimum vertex cover problem, the maximum independent set problem is NP-hard for general graphs, but for bipartite graphs, it can be reduced to the maximum matching problem and solved efficiently.

### Minimum Path Cover in Directed Acyclic Graphs

The minimum path cover problem is to select the minimum number of simple paths in a directed graph such that every vertex appears in exactly one path.

The minimum path cover problem for general directed graphs is NP-hard, but for directed acyclic graphs (DAGs), the problem can be reduced to the bipartite maximum matching problem. For a DAG $G=(V,E)$, we can construct a bipartite graph $G'=(V^\text{in},V^\text{out},E')$ as follows:

-   For each vertex $v\in V$, create an in-node $v^\text{in}$ and an out-node $v^\text{out}$. Let the sets of all in-nodes and out-nodes be $V^\text{in}$ and $V^\text{out}$, respectively. These form the left and right partitions of the new graph.
-   For each directed edge $(u,v)\in E$, create an undirected edge $(u^\text{out},v^\text{in})$. The set of all such undirected edges is $E'$.

Based on this, we have the following conclusion:

???+ note "Theorem"
    The sum of the size of the minimum path cover of a DAG $G=(V,E)$ and the size of the maximum matching of the corresponding bipartite graph $G'=(V^\text{in},V^\text{out},E')$ equals the number of vertices.
    
    ??? note "Proof"
        Each matching $M'$ in the bipartite graph $G'$ corresponds to a subgraph $F$ of graph $G$, where each vertex in $F$ has an in-degree and out-degree of at most one. In other words, the subgraph $F$ is actually a collection of disjoint paths or cycles in the directed graph $G$. However, we have assumed that $G$ contains no cycles, so $F$ contains only disjoint paths. Conversely, for each such subgraph $F$, a corresponding matching can be constructed. Since the size of the matching $M'$ is the difference between the number of vertices and the number of paths in $F$, the minimum path cover problem for graph $G$ corresponds to the maximum matching problem for graph $G'$.

The proof is constructive; therefore, it is easy to construct the corresponding minimum path cover from the obtained maximum matching. Moreover, this construction shows that for general directed graphs, this reduction no longer holds precisely because matchings in the bipartite graph might correspond to cycles in the directed graph.

In particular, for a set $X$ and a partial order $P$ on it, one can construct a DAG $G=(X,P)$. At this point, according to [Dilworth's Theorem](../../math/order-theory.md#dilworths-theorem-and-mirskys-theorem), the size of the minimum path cover of graph $G$ equals the length of its longest antichain, which is the width of the partially ordered set $(X,P)$. Thus, this section provides an efficient method for calculating the width of any partially ordered set.

## Example Problems

The difficulty in applying bipartite matching lies in constructing the graph. This section demonstrates techniques for graph construction through several example problems.

???+ example "[Luogu P1129 Matrix Game](https://www.luogu.com.cn/problem/P1129)"
    Given a 01 matrix, you can swap any two rows or any two columns. Determine if it is possible to make the main diagonal (from top-left to bottom-right) consist entirely of 1s.
    
    ??? note "Solution"
        Note that if there exist $n$ ones such that no two of them are in the same row or the same column, then a solution must exist; otherwise, it is impossible. The problem reduces to finding these $n$ ones.
        
        Consider a 1: if we select this 1 in the final configuration, it means its row and column are occupied. We can construct a bipartite graph with $n$ nodes on the left and $n$ nodes on the right. For each element that is 1, we add an edge between the node representing its row on the left and the node representing its column on the right. The problem then becomes a bipartite matching problem.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <queue>
        #include <vector>
        using namespace std;
        
        int ct, n, t[100010], x, r[100010], ans, vis[100010], dis[100010];
        vector<int> to[100010];
        queue<int> q;
        
        int DFS(int x) {
          if (vis[x]) {
            return 0;
          }
          vis[x] = 1;
          for (auto i : to[x]) {
            if (!r[i]) {
              r[i] = x;
              t[x] = i;
              return 1;
            }
            if (dis[r[i]] == dis[x] + 1 && DFS(r[i])) {
              r[i] = x;
              t[x] = i;
              return 1;
            }
          }
          return 0;
        }
        
        int BFS() {
          fill(vis + 1, vis + n + 1, 0);
          fill(dis + 1, dis + n + 1, 0);
          for (int i = 1; i <= n; i++) {
            if (!t[i]) {
              q.push(i);
              dis[i] = 1;
            }
          }
          int f = 0;
          for (; q.size(); q.pop()) {
            int tmp = q.front();
            for (auto i : to[tmp]) {
              if (!r[i]) {
                f = 1;
              }
              if (r[i]) {
                if (!dis[r[i]]) {
                  dis[r[i]] = dis[tmp] + 1;
                  q.push(r[i]);
                }
              }
            }
          }
          return f;
        }
        
        int main() {
          ios::sync_with_stdio(false);
          cin.tie(nullptr), cout.tie(nullptr);
          for (cin >> ct; ct--;) {
            cin >> n;
            for (int i = 1; i <= n; i++) {
              for (int j = 1; j <= n; j++) {
                cin >> x;
                if (x) {
                  to[i].push_back(j);
                }
              }
            }
            for (; BFS();) {
              for (int i = 1; i <= n; i++) {
                if (!t[i] && DFS(i)) {
                  ans++;
                }
              }
            }
            cout << (ans == n ? "Yes" : "No") << '\n';
            for (int i = 1; i <= n; i++) {
              t[i] = r[i] = 0;
              to[i].clear();
            }
            ans = 0;
          }
          return 0;
        }
        ```

???+ example "[Gym 104427B Lawyers](https://codeforces.com/gym/104427/problem/B)"
    There are $n$ lawyers, all accused of fraud. They need to defend each other to ensure every lawyer is acquitted. There are $m$ trust relationships; a relationship $(a, b)$ means $a$ can defend $b$. Any lawyer who is defended will be acquitted, with one exception: if $a$ and $b$ defend each other, both will be found guilty.
    
    Determine if it is possible for every lawyer to be acquitted.
    
    ??? note "Solution"
        For every **unordered pair** $(a, b)$, if $a$ can defend $b$, add an edge from this pair to $b$, and vice versa.
        
        By keeping only the pairs that have edges, the problem transforms into a maximum bipartite matching problem with $m$ nodes on the left and $n$ nodes on the right.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <map>
        #include <queue>
        #include <utility>
        #include <vector>
        using namespace std;
        
        int n, k, u, v, t[200020], r[200020], ans, vis[200020], dis[200020], c;
        map<pair<int, int>, int> mp;
        vector<int> to[200020];
        queue<int> q;
        
        int DFS(int x) {
          if (vis[x]) {
            return 0;
          }
          vis[x] = 1;
          for (auto i : to[x]) {
            if (!r[i]) {
              r[i] = x;
              t[x] = i;
              return 1;
            }
            if (dis[r[i]] == dis[x] + 1 && DFS(r[i])) {
              r[i] = x;
              t[x] = i;
              return 1;
            }
          }
          return 0;
        }
        
        int BFS() {
          fill(vis + 1, vis + n + 1, 0);
          fill(dis + 1, dis + n + 1, 0);
          for (int i = 1; i <= n; i++) {
            if (!t[i]) {
              q.push(i);
              dis[i] = 1;
            }
          }
          int f = 0;
          for (; q.size(); q.pop()) {
            int tmp = q.front();
            for (auto i : to[tmp]) {
              if (!r[i]) {
                f = 1;
              }
              if (r[i]) {
                if (!dis[r[i]]) {
                  dis[r[i]] = dis[tmp] + 1;
                  q.push(r[i]);
                }
              }
            }
          }
          return f;
        }
        
        void mxf() {
          for (; BFS();) {
            for (int i = 1; i <= n; i++) {
              if (!t[i] && DFS(i)) {
                ans++;
              }
            }
          }
        }
        
        int main() {
          ios::sync_with_stdio(false);
          cin.tie(nullptr), cout.tie(nullptr);
          cin >> n >> k;
          for (int i = 1; i <= k; i++) {
            cin >> u >> v;
            if (mp.find({u, v}) == mp.end()) {
              mp[{u, v}] = mp[{v, u}] = ++c;
            }
            to[v].push_back({mp[{u, v}]});
          }
          mxf();
          cout << (ans == n ? "YES" : "NO") << '\n';
          ans = 0;
          return 0;
        }
        ```

???+ example "[Codeforces 1404E Bricks](https://codeforces.com/problemset/problem/1404/E)"
    Cover an $n \times m$ grid exactly using $1 \times x$ bricks. Bricks can be rotated, and some cells cannot be covered.
    
    ??? note "Solution"
        Consider how the final configuration is formed:
        
        First, place $1 \times 1$ bricks on all coverable cells. A $1 \times x$ brick can be formed by "row-merging" $x$ consecutive $1 \times 1$ bricks in the same row. Similarly, an $x \times 1$ brick can be formed by "column-merging" $x$ consecutive $1 \times 1$ bricks in the same column.
        
        Clearly, a row-merge and a column-merge cannot interfere with the same brick, and the more merges we perform, the fewer total bricks we have. Thus, we can treat row-merges as nodes on the left and column-merges as nodes on the right, with conflicts between them as edges, forming a bipartite graph. The original problem then becomes a Maximum Independent Set problem on a bipartite graph.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <queue>
        #include <vector>
        using namespace std;
        
        int n, m, belr[220][220], beld[220][220], dcnt, rcnt, vis[100010], dis[100010],
            t[100010], r[100010], cnt;
        char c[220][220];
        vector<int> to[100010];
        queue<int> q;
        
        int DFS(int x) {
          if (vis[x]) {
            return 0;
          }
          vis[x] = 1;
          for (auto i : to[x]) {
            if (!r[i]) {
              r[i] = x;
              t[x] = i;
              return 1;
            }
            if (dis[r[i]] == dis[x] + 1 && DFS(r[i])) {
              r[i] = x;
              t[x] = i;
              return 1;
            }
          }
          return 0;
        }
        
        int BFS() {
          fill(vis + 1, vis + rcnt + 1, 0);
          fill(dis + 1, dis + rcnt + 1, 0);
          for (int i = 1; i <= rcnt; i++) {
            if (!t[i]) {
              q.push(i);
              dis[i] = 1;
            }
          }
          int f = 0;
          for (; q.size(); q.pop()) {
            int tmp = q.front();
            for (auto i : to[tmp]) {
              if (!r[i]) {
                f = 1;
              }
              if (r[i]) {
                if (!dis[r[i]]) {
                  dis[r[i]] = dis[tmp] + 1;
                  q.push(r[i]);
                }
              }
            }
          }
          return f;
        }
        
        int solve() {
          int rt = 0;
          for (; BFS();) {
            for (int i = 1; i <= rcnt; i++) {
              if (!t[i] && DFS(i)) {
                rt++;
              }
            }
          }
          return rt;
        }
        
        int main() {
          ios::sync_with_stdio(false);
          cin.tie(nullptr), cout.tie(nullptr);
          cin >> n >> m;
          for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
              cin >> c[i][j];
            }
          }
          for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
              if (c[i][j] == '#') {
                cnt++;
                if (c[i + 1][j] == '#') {
                  beld[i][j] = ++dcnt;
                }
                if (c[i][j + 1] == '#') {
                  belr[i][j] = ++rcnt;
                }
              }
            }
          }
          for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
              if (c[i][j] == '#') {
                if (c[i - 1][j] == '#' && c[i][j - 1] == '#') {
                  to[belr[i][j - 1]].push_back(beld[i - 1][j]);
                }
                if (c[i + 1][j] == '#' && c[i][j + 1] == '#') {
                  to[belr[i][j]].push_back(beld[i][j]);
                }
                if (c[i + 1][j] == '#' && c[i][j - 1] == '#') {
                  to[belr[i][j - 1]].push_back(beld[i][j]);
                }
                if (c[i - 1][j] == '#' && c[i][j + 1] == '#') {
                  to[belr[i][j]].push_back(beld[i - 1][j]);
                }
              }
            }
          }
          cout << cnt - rcnt - dcnt + solve() << '\n';
          return 0;
        }
        ```

???+ example "[Codeforces 1139E - Maximize Mex](https://codeforces.com/problemset/problem/1139/E)"
    There are $m$ multisets containing $n$ elements in total. In each step, an element is removed from one of the multisets, and we query the "maximum $\operatorname{mex}$ achievable by picking at most one element from each multiset."
    
    ??? note "Solution"
        First, consider how to solve it without the removal operations.
        
        For each multiset, create a node; for each possible answer, create a node. For an element $a$ in a multiset corresponding to node $l_i$, add an edge from $l_i$ to $r_a$. This simplified version becomes a maximum bipartite matching problem.
        
        Now, adding back the removal operations makes it difficult: removing an edge can cause a massive change in the matching, making the complexity unacceptable. Instead, we can process the queries in reverse: add an edge each time and perform an augmenting path search. Therefore, this problem must be solved using the Kuhn algorithm.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <vector>
        using namespace std;
        
        struct node {
          int u, v;
        } arr[5050];
        
        int n, m, t[5050], r[5050], d, ot[5050], kil[5050], vis[5050], ans, out[5050];
        vector<int> to[5050];
        
        int DFS(int x) {
          if (vis[x]) {
            return 0;
          }
          vis[x] = 1;
          for (auto i : to[x]) {
            if (r[i] == -1) {
              r[i] = x;
              t[x] = i;
              return 1;
            }
            if (DFS(r[i])) {
              r[i] = x;
              t[x] = i;
              return 1;
            }
          }
          return 0;
        }
        
        int main() {
          cin >> n >> m;
          for (int i = 1; i <= n; i++) {
            cin >> arr[i].u;
            if (arr[i].u > m) {
              arr[i].u = m + 1;
            }
          }
          for (int i = 1; i <= n; i++) {
            cin >> arr[i].v;
          }
          cin >> d;
          for (int i = 1; i <= d; i++) {
            cin >> ot[i];
            kil[ot[i]] = 1;
          }
          for (int i = 1; i <= n; i++) {
            if (!kil[i]) {
              to[arr[i].u].push_back(arr[i].v);
            }
          }
          fill(r + 1, r + m + 1, -1);
          for (; ans <= m;) {
            fill(vis, vis + m + 2, 0);
            if (DFS(ans)) {
              ans++;
            } else {
              break;
            }
          }
          out[d] = ans;
          for (int i = d; i > 1; i--) {
            to[arr[ot[i]].u].push_back(arr[ot[i]].v);
            for (; ans <= m;) {
              fill(vis, vis + m + 2, 0);
              if (DFS(ans)) {
                ans++;
              } else {
                break;
              }
            }
            out[i - 1] = ans;
          }
          for (int i = 1; i <= d; i++) {
            cout << out[i] << '\n';
          }
          return 0;
        }
        ```

???+ example "[Luogu P3355 - Knight Coexistence Problem](https://www.luogu.com.cn/problem/P3355)"
    Given an $n \times n$ chessboard where some positions cannot have pieces, find the maximum number of knights that can be placed such that no two knights attack each other.
    
    ??? note "Solution"
        Observe that if we color the chessboard such that no two black and white squares are adjacent, a knight can only attack squares of a different color.
        
        The problem then directly becomes a Maximum Independent Set problem on a bipartite graph.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <queue>
        #include <vector>
        using namespace std;
        
        const int kD[8][2] = {{-2, -1}, {-1, -2}, {1, -2}, {2, -1},
                              {2, 1},   {1, 2},   {-1, 2}, {-2, 1}};
        
        int n, m, ib;
        int vis[200020], dis[200020], t[200020], r[200020], ans, u, v, cnta,
            x[220][220], cl[220][220], idx, bel[220][220];
        vector<int> to[200020];
        queue<int> q;
        
        int DFS(int x) {
          if (vis[x]) {
            return false;
          }
          vis[x] = true;
          for (auto i : to[x]) {
            if (!r[i]) {
              r[i] = x;
              t[x] = i;
              return true;
            }
            if (dis[r[i]] == dis[x] + 1 && DFS(r[i])) {
              r[i] = x;
              t[x] = i;
              return true;
            }
          }
          return false;
        }
        
        int BFS() {
          fill(vis + 1, vis + cnta + 1, false);
          fill(dis + 1, dis + cnta + 1, 0);
          for (int i = 1; i <= cnta; i++) {
            if (!t[i]) {
              q.push(i);
              dis[i] = 1;
            }
          }
          int f = 0;
          for (; q.size(); q.pop()) {
            int tmp = q.front();
            for (auto i : to[tmp]) {
              if (!r[i]) {
                f = 1;
              }
              if (r[i]) {
                if (!dis[r[i]]) {
                  dis[r[i]] = dis[tmp] + 1;
                  q.push(r[i]);
                }
              }
            }
          }
          return f;
        }
        
        void din() {
          for (; BFS();) {
            for (int i = 1; i <= cnta; i++) {
              if (!t[i] && DFS(i)) {
                ans++;
              }
            }
          }
        }
        
        int main() {
          ios::sync_with_stdio(false);
          cin.tie(nullptr), cout.tie(nullptr);
          cin >> n >> m;
          for (int i = 1; i <= m; i++) {
            cin >> u >> v;
            x[u][v] = true;
          }
          cl[1][1] = 1;
          if (!x[1][1]) {
            bel[1][1] = ++idx;
          }
          for (int i = 2; i <= n; i++) {
            cl[1][i] = cl[1][i - 1] ^ 1;
            if (!x[1][i] && cl[1][i]) {
              bel[1][i] = ++idx;
            } else {
              if (!x[1][i]) {
                bel[1][i] = ++ib;
              }
            }
          }
          for (int i = 2; i <= n; i++) {
            for (int j = 1; j <= n; j++) {
              cl[i][j] = cl[i - 1][j] ^ 1;
              if (!x[i][j] && cl[i][j]) {
                bel[i][j] = ++idx;
              } else {
                if (!x[i][j]) {
                  bel[i][j] = ++ib;
                }
              }
            }
          }
          for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= n; j++) {
              if (!x[i][j]) {
                cnta += cl[i][j];
                for (int k = 0; k < 8; k++) {
                  if (i + kD[k][0] > 0 && j + kD[k][1] > 0 &&
                      bel[i + kD[k][0]][j + kD[k][1]] &&
                      !x[i + kD[k][0]][j + kD[k][1]]) {
                    if (cl[i + kD[k][0]][j + kD[k][1]]) {
                      to[bel[i + kD[k][0]][j + kD[k][1]]].push_back(bel[i][j]);
                    } else {
                      to[bel[i][j]].push_back(bel[i + kD[k][0]][j + kD[k][1]]);
                    }
                  }
                }
              }
            }
          }
          din();
          cout << n * n - m - ans << '\n';
          return 0;
        }
        ```

## Practice Problems

-   [Codeforces 1765A - Access Levels](https://codeforces.com/problemset/problem/1765/A)
-   [AtCoder abc274G - Security Camera 3](https://atcoder.jp/contests/abc274/tasks/abc274_g)
-   [Codeforces 1773D - Dominoes](https://codeforces.com/problemset/problem/1773/D)
-   [Luogu P5030 - Long-Necked Deer Placement](https://www.luogu.com.cn/problem/P5030)
-   [Luogu P2071 - Seat Arrangement](https://www.luogu.com.cn/problem/P2071)
-   [LibreOJ 6002 - Minimum Path Cover](https://loj.ac/p/6002)

## References

-   [Kuhn's Algorithm - Maximum Bipartite Matching](https://cp-algorithms.com/graph/kuhn_maximum_bipartite_matching.html)
-   [König's Theorem for Maximum Bipartite Matching and its Proof](https://matrix67.com/blog/archives/116)
-   [Implementing Dinitz on bipartite graphs by adamant - Codeforces blogs](https://codeforces.com/blog/entry/118098)
-   Bondy, John Adrian, and Uppaluri Siva Ramachandra Murty. Graph theory with applications. Vol. 290. London: Macmillan, 1976.
-   Chen, Yinbo. "A Discussion on Graph Matching Algorithms and Their Applications." 2015 IOI China National Team Candidate Papers.
-   [Dulmage–Mendelsohn decomposition - Wikipedia](https://en.wikipedia.org/wiki/Dulmage%E2%80%93Mendelsohn_decomposition)
-   [Notes on Dulmage–Mendelsohn decomposition](https://www.cse.iitm.ac.in/~meghana/matchings/bip-decomp.pdf)

[^hk-comp-ref]: Bast, Holger; Mehlhorn, Kurt; Schäfer, Guido; Tamaki, Hisao (2006), "Matching algorithms are fast in sparse random graphs", Theory of Computing Systems, 39 (1): 3–14.
