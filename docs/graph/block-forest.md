author: GitPinkRabbit, Early0v0, Backl1ght, mcendu, ksyx, iamtwz, Xeonacid, kenlig, Menci, Enter-tainer, CCXXXI, hcx2012Git

Before reading the following content, please make sure you understand the [Graph Theory Concepts](./concept.md) section.

Related reading: [Articulation Points and Bridges](./cut.md).

## Introduction

As is well known, trees (or forests) have excellent properties and are easy to maintain using many common data structures.

General graphs do not have such nice properties, but fortunately, we can sometimes convert certain problems on general graphs into problems on trees.

A block forest (or round-square tree) [^ref1] is a method of transforming a graph into a tree. This article will introduce the construction, properties, and some applications of block forests.

Due to space limitations, some conclusions in this article are presented without proof; readers can understand or prove them on their own.

## Definition

The block forest was originally a tool for dealing with "cactus graphs" (undirected graphs where each edge belongs to at most one simple cycle). However, by exploring more of its properties, we can sometimes use it on general undirected graphs.

To introduce the block forest, we must first introduce **biconnected components** (specifically, block graphs / point-biconnected components).

A definition of a **biconnected graph** (point-biconnected graph) is: there are at least two point-disjoint paths between any two distinct vertices in the graph.  
"Point-disjoint" means that the paths do not share any vertices other than the endpoints (simple paths, and the intersection of the two vertex sets of the paths is empty, excluding the starting and ending points).

It is arguably difficult to define whether a graph with only a single vertex is biconnected, so graphs with $1$ vertex are not considered here.

A nearly equivalent definition is: a connected graph with no articulation points.  
This definition fails only when the graph has exactly two vertices and one edge connecting them. It has no articulation points, but we cannot find two disjoint paths because there is only one path.  
(Alternatively, one can think of that single path as being traversed twice, with no intersection except at the endpoints.)

Although the original definition is the former, for convenience, we define biconnected graphs using the latter definition.

A **biconnected component** of a graph is a **maximal biconnected subgraph**.  
Unlike strongly connected components, a vertex may belong to multiple biconnected components, but an edge belongs to *at most* (and if using the latter definition, *exactly*) one biconnected component.

In a block forest, each original vertex corresponds to a **round vertex**, and each biconnected component corresponds to a **square vertex**.  
Thus, there are a total of $n + c$ vertices, where $n$ is the number of vertices in the original graph and $c$ is the number of biconnected components.

For each biconnected component, its corresponding square vertex is connected by edges to every vertex in that biconnected component.  
Each biconnected component forms a "star graph", and multiple "star graphs" are connected together through the articulation points of the original graph (because the separation points of biconnected components are articulation points).

Clearly, every edge in a block forest connects a round vertex and a square vertex.

The figure below shows the biconnected components and the block forest structure corresponding to a graph. [^ref2]

![](./images/block-forest1.svg)![](./images/block-forest2.svg)![](./images/block-forest3.svg)

The number of vertices in a block forest is less than $2n$, because the number of articulation points is less than $n$. Therefore, please note that various array sizes need to be allocated to twice the size.

In fact, if the original graph is connected, the "block forest" is a tree. If the original graph has $k$ connected components, its block forest will form a forest of $k$ trees.

If a connected component in the original graph contains only a single vertex, it needs to be handled on a case-by-case basis. We do not consider isolated vertices in subsequent discussions.

## Algorithm

For a given graph, how do we construct its block forest? If the graph is disconnected, we can consider each connected subgraph separately, so the following discussion only considers connected graphs.

Since the block forest is based on biconnected components, and biconnected components are based on articulation points, we only need to use a method similar to finding articulation points.

The common algorithm for finding articulation points is Tarjan's algorithm. If you already know it, understanding the following content will be very simple; if you don't, it doesn't matter.

We will skip finding articulation points via Tarjan and directly introduce the algorithm used for block forests (which is actually a variant of Tarjan's algorithm):

Perform a DFS on the graph, using two key arrays, `dfn` and `low` (similar to Tarjan's algorithm).

`dfn[u]` stores the DFS order of vertex $u$, i.e., the order in which $u$ is visited for the first time.  
`low[u]` stores the **minimum** DFS order of any vertex $v$ in the subtree of $u$ in the DFS tree that can be reached via **at most one back-edge or tree-edge to its parent**.  
If you have never heard of Tarjan's algorithm, this might be a bit hard to understand. Let's take an example:

![](./images/block-forest4.svg)

(You can find that this graph is actually equivalent to the graph in the image above.)  
Here, tree edges are drawn as straight lines from top to bottom, and back-edges are drawn as curved lines from bottom to superior. The vertex numbers are their DFS orders.

Then the `low` array is as follows:

|        $i$        | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |
| :---------------: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| $\mathrm{low}[i]$ | $1$ | $1$ | $1$ | $3$ | $3$ | $4$ | $3$ | $3$ | $7$ |

It's not too hard to understand. Note that the `low` value of $9$ here is $7$, which differs from some implementations of finding articulation points, because for convenience, we allow going up via the parent edge, but the main idea is the same.

The function to calculate `dfn` and `low` using DFS is as follows (initially the `dfn` array is cleared to zero):

???+ note "Implementation"
    === "C++"
        ```cpp
        void Tarjan(int u) {
          low[u] = dfn[u] = ++dfc;                // Initialize low to the current node's dfn
          for (int v : G[u]) {                    // Iterate through adjacent nodes of u
            if (!dfn[v]) {                        // If not visited
              Tarjan(v);                          // Recurse
              low[u] = std::min(low[u], low[v]);  // Take min of unvisited and low
            } else
              low[u] = std::min(low[u], dfn[v]);  // Take min of visited and dfn
          }
        }
        ```
    
    === "Python"
        ```python
        def Tarjan(u):
            global dfc
            dfc = dfc + 1
            low[u] = dfn[u] = dfc  # Initialize low to the current node's dfn
            for v in G[u]:  # Iterate through adjacent nodes of u
                if dfn[v] == False:  # If not visited
                    Tarjan(v)  # Recurse
                    low[u] = min(low[u], low[v])  # Take min of unvisited and low
                else:
                    low[u] = min(low[u], dfn[v])  # Take min of visited and dfn
        ```

Next, we consider the relationship between biconnected components, the DFS tree, and these two arrays.

We can find that each biconnected component forms a connected subtree in the DFS tree and contains at least two vertices; in particular, the top-most vertex only descends to one child vertex.

At the same time, we can also find that each tree edge belongs to exactly one biconnected component.

We consider the highest-level vertex $u$ of a biconnected component in the DFS tree, and identify this biconnected component at $u$, because the subtree of $u$ contains the information of the entire biconnected component.

Since there are at least two vertices, consider the next vertex $v$ of this biconnected component. Then there is a tree edge between $u$ and $v$.

It is not hard to find that at this point, we must have $\mathrm{low}[v]=\mathrm{dfn}[u]$.  
More precisely, for a tree edge $u\to v$, $u$ and $v$ belong to the same biconnected component, and $u$ is the shallowest vertex in this biconnected component **if and only if** $\mathrm{low}[v]=\mathrm{dfn}[u]$.

This allows us to identify where biconnected components exist during the DFS process, but it does not yet precisely determine the set of vertices contained in the biconnected component.

We can maintain a stack during the DFS process to store vertices whose belonging biconnected components have not yet been determined (there may be multiple).

When a biconnected component is found, all vertices in the biconnected component other than $u$ are concentrated at the top of the stack, and we only need to continuously pop from the stack until $v$ is popped.

Of course, we can process the popped vertices at the same time by simply adding edges between them and the newly created square vertex. Finally, we also need to add an edge between $u$ and the square vertex.

This completes the construction of the block forest. We can label the square vertices with integers starting from $n+1$ to distinguish round vertices from square vertices.

This part might not be described clearly enough. Below is a piece of code with detailed comments, output statements to help understanding, and a sample test case. It is recommended that readers copy the code and practice to understand it themselves, as code is ultimately the best aid for understanding (don't forget to enable `c++11`).

???+ note "Implementation"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <vector>
    
    constexpr int MN = 100005;
    
    int N, M, cnt;
    std::vector<int> G[MN], T[MN * 2];
    
    int dfn[MN], low[MN], dfc;
    int stk[MN], tp;
    
    void Tarjan(int u) {
      printf("  Enter : #%d\n", u);
      low[u] = dfn[u] = ++dfc;                // Initialize low to the current node's dfn
      stk[++tp] = u;                          // Push into stack
      for (int v : G[u]) {                    // Iterate through adjacent nodes of u
        if (!dfn[v]) {                        // If not visited
          Tarjan(v);                          // Recurse
          low[u] = std::min(low[u], low[v]);  // Take min of unvisited and low
          if (low[v] == dfn[u]) {  // Indicate finding a block (biconnected component) rooted at u
            ++cnt;                 // Increment the count of block nodes (square nodes)
            printf("  Found a New BCC #%d.\n", cnt - N);
            // Pop nodes in the block other than u from the stack and add edges in the block-cut tree
            for (int x = 0; x != v; --tp) {
              x = stk[tp];
              T[cnt].push_back(x);
              T[x].push_back(cnt);
              printf("    BCC #%d has vertex #%d\n", cnt - N, x);
            }
            // Note that u itself also needs an edge (but is not popped)
            T[cnt].push_back(u);
            T[u].push_back(cnt);
            printf("    BCC #%d has vertex #%d\n", cnt - N, u);
          }
        } else
          low[u] = std::min(low[u], dfn[v]);  // Take min of visited and dfn
      }
      printf("  Exit : #%d : low = %d\n", u, low[u]);
      printf("  Stack:\n    ");
      for (int i = 1; i <= tp; ++i) printf("%d, ", stk[i]);
      puts("");
    }
    
    int main() {
      scanf("%d%d", &N, &M);
      cnt = N;  // Block / square node labels start from N
      for (int i = 1; i <= M; ++i) {
        int u, v;
        scanf("%d%d", &u, &v);
        G[u].push_back(v);  // Add undirected edge
        G[v].push_back(u);
      }
      // Handle disconnected graph
      for (int u = 1; u <= N; ++u)
        if (!dfn[u]) Tarjan(u), --tp;
      // Note that when exiting Tarjan, one element remains in the stack which is the root; pop it
      return 0;
    }
    ```

Here is a test case provided:

```text
13 15
1 2
2 3
1 3
3 4
3 5
4 5
5 6
4 6
3 7
3 8
7 8
7 9
10 11
11 10
11 12
```

The graph corresponding to this example (including multi-edges and isolated vertices):

![](./images/block-forest5.svg)

## Example Problems

Let's discuss some example problems that can be solved using block forests.

???+ note "[APIO 2018 Iron Man Triathlon](https://loj.ac/p/2587)"
    ??? note "Problem Description"
        Given a simple undirected graph, find the number of triples $\langle s, c, f \rangle$ ($s, c, f$ are mutually distinct) such that there exists a simple path starting from $s$, passing through $c$, and arriving at $f$.
    
    ??? note "Solution"
        Speaking of simple paths, we must mention a great property of biconnected components: for any two points in a biconnected component, the union of all simple paths between them is exactly equal to the biconnected component itself.  
        That is, for any two distinct vertices $u, v$ in the same biconnected component, there must exist a simple path between them that passes through another given vertex $w$ in the same biconnected component.
        
        Proof of this property:
        
        -   Obviously, if a simple path leaves a biconnected component, it cannot return to this biconnected component, otherwise it would conflict with the definition of a biconnected component.
        -   Therefore, we only need to prove that for any three distinct vertices $u, v, c$ in a biconnected graph, there must exist a simple path from $u$ to $v$ passing through $c$.
        -   First exclude the case where the number of vertices is $2$. It satisfies this property, but $3$ distinct vertices cannot be chosen.
        -   For the remaining cases, consider building a network flow model: the source node points to $c$ with an edge of capacity $2$, and $u$ and $v$ point to the sink node with edges of capacity $1$.
        -   Each bidirectional edge $\langle x,y\rangle$ in the original graph becomes a directed edge from $x$ to $y$ with capacity $1$ and a directed edge from $y$ to $x$ with capacity $1$.
        -   Finally, assign a capacity of $1$ to every vertex except the source, sink, and $c$, which can be implemented by node-splitting.
        -   Since the capacity of the edge from the source to $c$ is $2$, if the maximum flow of this network is $2$, it proves that there must be a path passing through $c$.
        -   Consider the Max-Flow Min-Cut Theorem. Obviously, the minimum cut is less than or equal to $2$. Next, we only need to prove that the minimum cut is greater than $1$.
        -   This is equivalent to proving that cutting any edge of capacity $1$ cannot disconnect the source from the sink.
        -   Consider cutting the edge connecting $u$ or $v$ to the sink. According to the first definition of biconnected components, there must exist a simple path from $c$ to the other uncut point.
        -   Consider cutting an edge formed by node-splitting. This is equivalent to deleting a vertex. According to the second definition of biconnected components, the remaining graph remains connected.
        -   Consider cutting an edge built from an original edge. This is equivalent to deleting an edge, which is a weaker condition than deleting a vertex, so a path clearly exists.
        -   Therefore, we have proved that the minimum cut is greater than $1$, which means the maximum flow equals $2$. Q.E.D.
        
        What does this conclusion tell us? It tells us: consider the path between two round vertices in the block forest, the set of round vertices adjacent to the square vertices passed along the path is exactly equal to the set of vertices on the simple path between the two points in the original graph.
        
        Returning to the problem, consider fixing $s$ and $f$, and finding the number of valid $c$. Obviously, the number of valid $c$ is equal to the number of vertices in the union of simple paths between $s$ and $f$ minus $2$ (excluding $s$ and $f$ themselves).
        
        Then, after building the block forest for the original graph, the number of vertices on the simple path between two points is related to the number of square vertices (biconnected components) and round vertices passed on their path in the block forest.
        
        Next is a common technique in block forests: assign appropriate weights to vertices when performing path statistics.  
        In this problem, the weight of each square vertex is the size of the corresponding biconnected component, and the weight of each round vertex is $-1$.
        
        With this weighting, the sum of vertex weights on the block forest path between two round vertices is exactly equal to the size of the simple path union in the original graph minus $2$.
        
        The problem is transformed into calculating $\sum$ the path weight sum between every pair of round vertices in the block forest.
        
        From another perspective, we can instead count the contribution of each vertex to the answer, which is its weight multiplied by the number of paths passing through it. This can be easily solved using Tree DP.
        
        Finally, don't forget to handle the case where the graph is disconnected. Below is the corresponding code:
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <vector>

        constexpr int MN = 100005;

        int N, M, cnt;
        std::vector<int> G[MN], T[MN * 2];
        long long Ans;

        int dfn[MN], low[MN], dfc, num;
        int stk[MN], tp;

        int wgh[MN * 2];

        void Tarjan(int u) {  // Find biconnected components
          low[u] = dfn[u] = ++dfc;
          stk[++tp] = u;
          ++num;
          for (int v : G[u]) {
            if (!dfn[v]) {
              Tarjan(v);
              low[u] = std::min(low[u], low[v]);
              if (low[v] == dfn[u]) {
                wgh[++cnt] = 0;
                for (int x = 0; x != v; --tp) {
                  x = stk[tp];
                  T[cnt].push_back(x);
                  T[x].push_back(cnt);
                  ++wgh[cnt];
                }
                T[cnt].push_back(u);
                T[u].push_back(cnt);
                ++wgh[cnt];
              }
            } else
              low[u] = std::min(low[u], dfn[v]);
          }
        }

        int vis[MN * 2], siz[MN * 2];

        void DFS(int u, int fz) {  // DFS to evaluate values
          vis[u] = 1;
          siz[u] = (u <= N);
          for (int v : T[u])
            if (v != fz) {
              DFS(v, u);
              Ans += 2ll * wgh[u] * siz[u] * siz[v];
              siz[u] += siz[v];
            }
          Ans += 2ll * wgh[u] * siz[u] * (num - siz[u]);
        }

        using std::cin;
        using std::cout;

        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> N >> M;
          for (int u = 1; u <= N; ++u) wgh[u] = -1;
          cnt = N;
          for (int i = 1; i <= M; ++i) {
            int u, v;
            cin >> u >> v;
            G[u].push_back(v);
            G[v].push_back(u);
          }
          for (int u = 1; u <= N; ++u)
            if (!dfn[u]) {
              num = 0;
              Tarjan(u), --tp;
              DFS(u, 0);
            }
          cout << Ans << '\n';
          return 0;
        }
        ```
    
    By the way, the answer to the test case we just tested on this problem is $212$.

???+ note "[Codeforces #487 E. Tourists](https://codeforces.com/contest/487/problem/E)"
    ??? note "Problem Description"
        Given a simple undirected connected graph, support two types of operations:
        
        1.  Modify the weight of a vertex.
        
        2.  Query the minimum vertex weight on all simple paths between two vertices.
    
    ??? note "Solution"
        Similarly, we build the block forest of the original graph, and assign each square vertex a weight equal to the minimum weight of its adjacent round vertices. The problem is then transformed into finding the minimum value on a path.
        
        Path minimums can be maintained using Heavy-Light Decomposition (HLD) and a segment tree, but what about updates?
        
        Modifying the weight of a single round vertex requires updating all adjacent square vertices, which can easily be TLE'd up to $O(n)$ updates.
        
        Using the tree structure of the block forest, we can instead define the weight of a square vertex as the minimum weight of its child round vertices. When updating, we only need to modify its parent square vertex.
        
        For maintaining the square vertices, we just need to maintain a `multiset` of weights for each square vertex.
        
        Note: When querying, if the LCA is a square vertex, we also need to check the weight of the LCA's parent round vertex.
        
        Note: The number of vertices in the block forest should be twice the size of the original graph, otherwise array out-of-bounds may occur.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <set>
        #include <vector>

        constexpr int MN = 100005;
        constexpr int MS = 524288;
        constexpr int Inf = 0x7fffffff;

        int N, M, Q, cnt;
        int w[MN * 2];
        std::vector<int> G[MN], T[MN * 2];
        std::multiset<int> S[MN * 2];

        int dfn[MN * 2], low[MN], dfc;
        int stk[MN], tp;

        void Tarjan(int u) {
          low[u] = dfn[u] = ++dfc;
          stk[++tp] = u;
          for (int v : G[u]) {
            if (!dfn[v]) {
              Tarjan(v);
              low[u] = std::min(low[u], low[v]);
              if (low[v] == dfn[u]) {
                ++cnt;
                for (int x = 0; x != v; --tp) {
                  x = stk[tp];
                  T[cnt].push_back(x);
                  T[x].push_back(cnt);
                }
                T[cnt].push_back(u);
                T[u].push_back(cnt);
              }
            } else
              low[u] = std::min(low[u], dfn[v]);
          }
        }

        int idf[MN * 2], faz[MN * 2], siz[MN * 2], dep[MN * 2], son[MN * 2],
            top[MN * 2];

        void DFS0(int u, int fz) {
          faz[u] = fz, dep[u] = dep[fz] + 1, siz[u] = 1;
          for (int v : T[u])
            if (v != fz) {
              DFS0(v, u);
              siz[u] += siz[v];
              if (siz[son[u]] < siz[v]) son[u] = v;
            }
        }

        void DFS1(int u, int fz, int tp) {
          dfn[u] = ++dfc, idf[dfc] = u, top[u] = tp;
          if (son[u]) DFS1(son[u], u, tp);
          for (int v : T[u])
            if (v != fz && v != son[u]) DFS1(v, u, v);
        }

        #define li (i << 1)
        #define ri (i << 1 | 1)
        #define mid ((l + r) >> 1)
        #define ls li, l, mid
        #define rs ri, mid + 1, r

        int dat[MS];

        void Build(int i, int l, int r) {  // Build tree
          if (l == r) {
            dat[i] = w[idf[l]];
            return;
          }
          Build(ls), Build(rs);
          dat[i] = std::min(dat[li], dat[ri]);
        }

        void Mdf(int i, int l, int r, int p, int x) {  // Get minimum value
          if (l == r) {
            dat[i] = x;
            return;
          }
          if (p <= mid)
            Mdf(ls, p, x);
          else
            Mdf(rs, p, x);
          dat[i] = std::min(dat[li], dat[ri]);
        }

        int Qur(int i, int l, int r, int a, int b) {  // Query
          if (r < a || b < l) return Inf;
          if (a <= l && r <= b) return dat[i];
          return std::min(Qur(ls, a, b), Qur(rs, a, b));
        }

        using std::cin;
        using std::cout;

        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> N >> M >> Q;
          for (int i = 1; i <= N; ++i) cin >> w[i];
          cnt = N;
          for (int i = 1; i <= M; ++i) {
            int u, v;
            cin >> u >> v;
            G[u].push_back(v);
            G[v].push_back(u);
          }
          Tarjan(1), DFS0(1, 0), dfc = 0, DFS1(1, 0, 1);
          for (int i = 1; i <= N; ++i)
            if (faz[i]) S[faz[i]].insert(w[i]);
          for (int i = N + 1; i <= cnt; ++i) w[i] = *S[i].begin();
          Build(1, 1, cnt);
          for (int q = 1; q <= Q; ++q) {
            char opt[3];
            int x, y;
            cin >> opt >> x >> y;
            if (*opt == 'C') {
              Mdf(1, 1, cnt, dfn[x], y);
              if (faz[x]) {
                int u = faz[x];
                S[u].erase(S[u].lower_bound(w[x]));
                S[u].insert(y);
                if (w[u] != *S[u].begin()) {
                  w[u] = *S[u].begin();
                  Mdf(1, 1, cnt, dfn[u], w[u]);
                }
              }
              w[x] = y;
            } else {
              int Ans = Inf;
              while (top[x] != top[y]) {
                if (dep[top[x]] < dep[top[y]]) std::swap(x, y);
                Ans = std::min(Ans, Qur(1, 1, cnt, dfn[top[x]], dfn[x]));
                x = faz[top[x]];
              }
              if (dfn[x] > dfn[y]) std::swap(x, y);
              Ans = std::min(Ans, Qur(1, 1, cnt, dfn[x], dfn[y]));
              if (x > N) Ans = std::min(Ans, w[faz[x]]);
              cout << Ans << '\n';
            }
          }
          return 0;
        }
        ```

???+ note "[SDOI 2018 Strategic Game](https://loj.ac/p/2562)"
    ??? note "Problem Description"
        Given a simple undirected connected graph. There are $q$ queries:
        
        Each query gives a vertex set $S$ ($2 \le |S| \le n$), and asks how many vertices $u$ satisfy $u \notin S$ and that removing $u$ causes the vertices in $S$ to no longer be in the same connected component.
        
        Each test case contains multiple test groups.
    
    ??? note "Solution"
        First build the block forest. The problem then transforms into asking for the number of round vertices in the connected subgraph corresponding to $S$ in the block forest, minus $|S|$.
        
        How to calculate the number of round vertices in a connected subgraph? There is a method:
        
        Move the weights of round vertices to the edges connecting them to their parent square vertices. The problem then transforms into finding the sum of edge weights, which can be solved similarly to a method in [SDOI 2015 Treasure Hunt Game](https://loj.ac/p/2182).  
        That is, sort the vertices in $S$ according to their DFS order, calculate the sum of distances between adjacent vertices in the sorted order (including the distance between the first and last vertices), and the answer is half of this distance sum, because each edge is traversed twice.
        
        Finally, if the shallowest node in the subgraph is a round vertex, we need to add $1$ to the answer because we haven't counted it.
        
        Since there are multiple test cases, remember to initialize arrays properly.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        #include <vector>

        constexpr int MN = 100005;

        int N, M, Q, cnt;
        std::vector<int> G[MN], T[MN * 2];

        int dfn[MN * 2], low[MN], dfc;
        int stk[MN], tp;

        void Tarjan(int u) {  // Find biconnected components and prepare to build tree
          low[u] = dfn[u] = ++dfc;
          stk[++tp] = u;
          for (int v : G[u]) {
            if (!dfn[v]) {
              Tarjan(v);
              low[u] = std::min(low[u], low[v]);
              if (low[v] == dfn[u]) {
                ++cnt;
                for (int x = 0; x != v; --tp) {
                  x = stk[tp];
                  T[cnt].push_back(x);
                  T[x].push_back(cnt);
                }
                T[cnt].push_back(u);
                T[u].push_back(cnt);
              }
            } else
              low[u] = std::min(low[u], dfn[v]);
          }
        }

        int dep[MN * 2], faz[MN * 2][18], dis[MN * 2];

        void DFS(int u, int fz) {
          dfn[u] = ++dfc;
          dep[u] = dep[faz[u][0] = fz] + 1;
          dis[u] = dis[fz] + (u <= N);
          for (int j = 0; j < 17; ++j) faz[u][j + 1] = faz[faz[u][j]][j];
          for (int v : T[u])
            if (v != fz) DFS(v, u);
        }

        int LCA(int x, int y) {  // Lowest Common Ancestor
          if (dep[x] < dep[y]) std::swap(x, y);
          for (int j = 0, d = dep[x] - dep[y]; d; ++j, d >>= 1)
            if (d & 1) x = faz[x][j];
          if (x == y) return x;
          for (int j = 17; ~j; --j)
            if (faz[x][j] != faz[y][j]) x = faz[x][j], y = faz[y][j];
          return faz[x][0];
        }

        using std::cin;
        using std::cout;

        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          int Ti;
          cin >> Ti;
          while (Ti--) {
            cin >> N >> M;
            for (int i = 1; i <= N; ++i) {
              G[i].clear();
              dfn[i] = low[i] = 0;
            }
            for (int i = 1; i <= N * 2; ++i) T[i].clear();
            for (int i = 1, x, y; i <= M; ++i) {
              cin >> x >> y;
              G[x].push_back(y);
              G[y].push_back(x);
            }
            cnt = N;
            dfc = 0, Tarjan(1), --tp;
            dfc = 0, DFS(1, 0);
            cin >> Q;
            while (Q--) {
              static int S, A[MN];
              cin >> S;
              int Ans = -2 * S;
              for (int i = 1; i <= S; ++i) cin >> A[i];
              std::sort(A + 1, A + S + 1, [](int i, int j) { return dfn[i] < dfn[j]; });
              for (int i = 1; i <= S; ++i) {
                int u = A[i], v = A[i % S + 1];
                Ans += dis[u] + dis[v] - 2 * dis[LCA(u, v)];
              }
              if (LCA(A[1], A[S]) <= N) Ans += 2;
              cout << Ans / 2 << '\n';
            }
          }
          return 0;
        }
        ```

## Practice Problems

-   [UVa 1464 Traffic Real Time Query](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=447&page=show_problem&problem=4210)
-   [Luogu P4320 Road Intersection](https://www.luogu.com.cn/problem/P4320)
-   [Luogu P10517 Territorial Planning](https://www.luogu.com.cn/problem/P10517)

## External Links

immortalCO, [Block Forest — A Powerful Tool for Cacti](https://immortalco.blog.uoj.ac/blog/1955), Universal OJ.

## References and Notes

[^ref1]: In 2017, Junkun Chen defined and named the block forest structure in his IOI 2017 Chinese National Team Training Camp paper, "Proposition Report and Extensions of 'Magical Subgraphs'".

[^ref2]: Junkun Chen, "Ordinary Block Forests and Magical (~~Dynamic~~) Dynamic Programming", NOI 2018 Winter Camp, page 4.
