author: Ir1d, sshwy, GavinZhengOI, Planet6174, ouuan, Marcythm, ylxmf2005, 0xis-cn

Related reading: [Biconnected Components](./bcc.md)

For more rigorous definitions of articulation points and bridges, see [Graph Theory Related Concepts](./concept.md).

## Articulation Point

> For an undirected graph, if the removal of a vertex increases the number of maximal connected components in the graph, then this vertex is called an articulation point (also known as a cut vertex) of the graph.

### Algorithm

If we try to remove each vertex one by one and test the connectivity of the graph, the time complexity will be extremely high. Therefore, we introduce a commonly used algorithm: Tarjan's algorithm.

First, let's look at a graph:

![](./images/cut1.svg)

It is easy to see that the articulation point is 2, and this graph has only this single articulation point.

First, we assign timestamps (the order of visits) to the graph using DFS order.

![](./images/cut2.svg)

We store this information in an array called `dfn`.

We also need another array, `low`, which stores the minimum timestamp reachable from the subtree rooted at the node without going through its parent.

For example, `low[2]` is 1, and both `low[5]` and `low[6]` are 3.

After starting the DFS, the criterion for determining an articulation point is: for a certain vertex $u$, if there exists at least one vertex $v$ (a child of $u$) such that $low_v \ge dfn_u$—meaning $v$ cannot reach any proper ancestor of $u$—then $u$ is an articulation point.

This criterion does not apply to the starting point of the search, which requires special consideration: if the start node is not an articulation point, all other nodes can still be reached via other paths. Thus, the search will only "go downwards once" from the start node, meaning it has only one child in the DFS tree. If it has two or more children in the DFS tree, then it must be an articulation point (imagine starting the search from 2 in the figure above; there should be two children in the DFS tree: either 3 or 4, and either 5 or 6). If it has only one child, removing it will have no effect. For example, in the following graph, a cycle is formed here.

![](./images/cut3.svg)

When visiting the child of 1, suppose we first DFS to 2 (marked as visited), then recurse to 4, and then from 4 to 3; upon backtracking, we find that 3 has already been visited, so it is not an articulation point.

The pseudocode for updating `low` is as follows:

$$
\begin{array}{ll}
1 & \textbf{if } v \text{ is a son of } u \\
2 & \qquad \text{low}_u = \min(\text{low}_u, \text{low}_v) \\
3 & \textbf{else} \\
4 & \qquad \text{low}_u = \min(\text{low}_u, \text{dfn}_v) \\
\end{array}
$$

### Example Problem

[Luogu P3388 [Template] Articulation Point (Cut Vertex)](https://www.luogu.com.cn/problem/P3388)

??? note "Example Code"
    ```cpp
    /*
    Luogu P3388 [Template] Cut Vertex (Articulation Point)
    */
    #include <iostream>
    #include <vector>
    using namespace std;
    int n, m;  // n: number of nodes, m: number of edges
    int dfn[100001], low[100001], idx, res;
    // dfn: records the timestamp of each node
    // low: lowest reachable id without going through the parent, idx: timestamp, res: count of answers
    bool vis[100001], flag[100001];  // flag: answer, vis: marks to avoid duplicates
    vector<int> edge[100001];        // For storing the graph

    void Tarjan(int u, int fa) {  // u: current node id, fa: parent's id
      vis[u] = true;              // Mark
      low[u] = dfn[u] = ++idx;    // Assign timestamp
      int child = 0;              // Count of children for each node
      for (const auto &v : edge[u]) {  // Visit all neighbors of this node (C++11)
        if (!vis[v]) {
          child++;                       // One more child
          Tarjan(v, u);                  // Continue
          low[u] = min(low[u], low[v]);  // Update the minimum reachable node id
          if (fa != u && low[v] >= dfn[u] && !flag[u]) {  // Main logic
            // If not itself, and the minimum point reachable without going through the parent meets articulation point criteria, and not yet marked
            // Condition: removing parent disconnects the subtree, meaning it can reach at most the parent
            flag[u] = true;
            res++;  // Record answer
          }
        } else if (v != fa) {
          // If this neighbor is not its parent, update the minimum reachable node id
          low[u] = min(low[u], dfn[v]);
        }
      }
      // Main logic for root: requires at least 2 children
      if (fa == u && child >= 2 && !flag[u]) {
        flag[u] = true;
        res++;  // Record answer
      }
    }

    int main() {
      cin >> n >> m;                  // Read input
      for (int i = 1; i <= m; i++) {  // Note that nodes start from 1
        int x, y;
        cin >> x >> y;
        edge[x].push_back(y);
        edge[y].push_back(x);
      }  // Use vector to store the graph
      for (int i = 1; i <= n; i++)  // Because the Tarjan graph is not necessarily connected
        if (!vis[i]) {
          idx = 0;       // Initialize timestamps to 0
          Tarjan(i, i);  // Start from the i-th node, with itself as parent
        }
      cout << res << endl;
      for (int i = 1; i <= n; i++)
        if (flag[i]) cout << i << " ";  // Output results
      return 0;
    }
    ```

## Bridge (Without Multiple Edges)

Similar to articulation points, bridges are also called cut edges.

> For an undirected graph, if the removal of an edge increases the number of connected components in the graph, then this edge is called a bridge or cut edge. Strictly speaking, suppose we have a connected graph $G = \{V, E\}$, and $e$ is one of its edges ($e \in E$). If $G - e$ is disconnected, then edge $e$ is a cut edge (bridge) of graph $G$.

For example, in the figure below,

![Bridge (Cut-Edge) Example Diagram](./images/bridge1.svg)

the red edge is a bridge.

### Algorithm

It is very similar to finding articulation points, with just one condition changed: $low_v > dfn_u$, and there is no need to consider the root node issue.

Bridges have nothing to do with whether a node is the root. Previously, when finding articulation points, $low_v \ge dfn_u$ meant that vertex $v$ could not reach any ancestor (including the parent) without going through the parent $u$, making $u$ an articulation point. If $low_v = dfn_u$, it means $v$ can still reach an ancestor of $u$. If vertex $v$ cannot reach any ancestor and there is no other path back to the parent, then the edge $u-v$ is a bridge.

### Implementation

The following code implements finding bridges in an undirected graph **without multiple edges**, where if `isbridge[x]` is true, then `(father[x], x)` is a bridge.

=== "C++"
    ```cpp
    int low[MAXN], dfn[MAXN], idx;
    bool isbridge[MAXN];
    vector<int> G[MAXN];
    int cnt_bridge;
    int father[MAXN];
    
    void tarjan(int u, int fa) {
      father[u] = fa;
      low[u] = dfn[u] = ++idx;
      for (const auto &v : G[u]) {
        if (!dfn[v]) {
          tarjan(v, u);
          low[u] = min(low[u], low[v]);
          if (low[v] > dfn[u]) {
            isbridge[v] = true;
            ++cnt_bridge;
          }
        } else if (v != fa) {
          low[u] = min(low[u], dfn[v]);
        }
      }
    }
    ```

=== "Python"
    ```python
    low = [0] * MAXN
    dfn = [0] * MAXN
    idx = 0
    isbridge = [False] * MAXN
    G = [[] for i in range(MAXN)]
    cnt_bridge = 0
    father = [0] * MAXN
    
    
    def tarjan(u, fa):
        global idx, cnt_bridge
        father[u] = fa
        idx = idx + 1
        low[u] = dfn[u] = idx
        for i in range(0, len(G[u])):
            v = G[u][i]
            if dfn[v] == False:
                tarjan(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > dfn[u]:
                    isbridge[v] = True
                    cnt_bridge = cnt_bridge + 1
            elif v != fa:
                low[u] = min(low[u], dfn[v])
    ```

## Bridge (With Multiple Edges)

However, the above approach for simple graphs fails on undirected graphs with multiple edges.

Because there may be more than one edge between two nodes, in which case neither of them is a bridge.

### Algorithm

One approach is to change the parameter `fa` to the index of the edge just traversed (each edge has a unique index), changing "do not update using the parent node" to "do not update using the incoming edge".

Another simpler approach is to set a flag to determine whether an edge has already reached the parent node. After marking, any subsequent visit to the parent node updates normally.

The following code implements finding bridges in an undirected graph that may contain **multiple edges**.

=== "C++"
    ```cpp
    int low[MAXN], dfn[MAXN], idx;
    bool isbridge[MAXN];
    vector<int> G[MAXN];
    int cnt_bridge;
    int father[MAXN];
    
    void tarjan(int u, int fa) {
      bool flag = false;
      father[u] = fa;
      low[u] = dfn[u] = ++idx;
      for (const auto &v : G[u]) {
        if (!dfn[v]) {
          tarjan(v, u);
          low[u] = min(low[u], low[v]);
          if (low[v] > dfn[u]) {
            isbridge[v] = true;
            ++cnt_bridge;
          }
        } else {
          if (v != fa || flag)
            low[u] = min(low[u], dfn[v]);
          else
            flag = true;
        }
      }
    }
    ```

## Practice Problems

-   [P3388 [Template] Articulation Point (Cut Vertex)](https://www.luogu.com.cn/problem/P3388)
-   [POJ2117 Electricity](http://poj.org/problem?id=2117)
-   [HDU4738 Caocao's Bridges](https://acm.hdu.edu.cn/showproblem.php?pid=4738)
-   [HDU2460 Network](https://acm.hdu.edu.cn/showproblem.php?pid=2460)
-   [POJ1523 SPF](http://poj.org/problem?id=1523)

Tarjan's algorithm has many other applications, commonly including finding strongly connected components, graph condensation, and solving 2-SAT problems, etc.
