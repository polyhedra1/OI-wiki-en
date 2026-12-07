## Concepts

### Cut

For a network flow graph $G=(V,E)$, a cut is defined as a **partition of the vertices**: dividing all vertices into two sets, $S$ and $T = V - S$, where the source vertex $s \in S$ and the sink vertex $t \in T$.

### Cut Capacity

We define the capacity of a cut $(S,T)$, denoted as $c(S,T)$, as the sum of the capacities of all edges from $S$ to $T$, i.e., $c(S,T) = \sum_{u \in S, v \in T} c(u,v)$. Of course, we can also use $c(s,t)$ to denote $c(S,T)$.

### Minimum Cut

The minimum cut is a cut $(S,T)$ such that the cut capacity $c(S,T)$ is minimized.

## Proof

### Max-Flow Min-Cut Theorem

Refer to the Max-Flow Min-Cut Theorem section in the [Max Flow](max-flow.md) page.

## Code

### Minimum Cut

By the **Max-Flow Min-Cut Theorem**, we can directly obtain the following code:

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    #include <queue>
    
    constexpr int N = 1e4 + 5, M = 2e5 + 5;
    int n, m, s, t, tot = 1, lnk[N], ter[M], nxt[M], val[M], dep[N], cur[N];
    
    void add(int u, int v, int w) {
      ter[++tot] = v, nxt[tot] = lnk[u], lnk[u] = tot, val[tot] = w;
    }
    
    void addedge(int u, int v, int w) { add(u, v, w), add(v, u, 0); }
    
    int bfs(int s, int t) {
      memset(dep, 0, sizeof(dep));
      memcpy(cur, lnk, sizeof(lnk));
      std::queue<int> q;
      q.push(s), dep[s] = 1;
      while (!q.empty()) {
        int u = q.front();
        q.pop();
        for (int i = lnk[u]; i; i = nxt[i]) {
          int v = ter[i];
          if (val[i] && !dep[v]) q.push(v), dep[v] = dep[u] + 1;
        }
      }
      return dep[t];
    }
    
    int dfs(int u, int t, int flow) {
      if (u == t) return flow;
      int ans = 0;
      for (int &i = cur[u]; i && ans < flow; i = nxt[i]) {
        int v = ter[i];
        if (val[i] && dep[v] == dep[u] + 1) {
          int x = dfs(v, t, std::min(val[i], flow - ans));
          if (x) val[i] -= x, val[i ^ 1] += x, ans += x;
        }
      }
      if (ans < flow) dep[u] = -1;
      return ans;
    }
    
    int dinic(int s, int t) {
      int ans = 0;
      while (bfs(s, t)) {
        int x;
        while ((x = dfs(s, t, 1 << 30))) ans += x;
      }
      return ans;
    }
    
    int main() {
      scanf("%d%d%d%d", &n, &m, &s, &t);
      while (m--) {
        int u, v, w;
        scanf("%d%d%d", &u, &v, &w);
        addedge(u, v, w);
      }
      printf("%d\n", dinic(s, t));
      return 0;
    }
    ```

### Reconstruction

Perform a DFS starting from the source vertex $s$, always traversing edges with residual capacity greater than $0$. This will find all vertices in the vertex set $S$.

```cpp
void dfs(int u) {
  vis[u] = 1;
  for (int i = lnk[u]; i; i = nxt[i]) {
    int v = ter[i];
    if (!vis[v] && val[i]) dfs(v);
  }
}
```

### Number of Cut Edges

If we want a cut with the minimum number of cut edges, we can simply set the capacity of all edges to $1$ and find the minimum cut. If we want a minimum cut among those with the minimum number of cut edges, there are two approaches:

1.  Update all edge capacities $c(u,v)$ to $c(u,v)(|E| + 1) + 1$, and find the minimum cut on this new graph. The minimum cut of the original graph is the new graph's minimum cut capacity divided by $|E| + 1$ rounded down, and the remainder is the number of cut edges.

    This is equivalent to finding the lexicographically smallest cut where the size of the cut is the primary key and the number of cut edges is the secondary key. Since the coefficient $|E| + 1$ is strictly greater than the total number of edges, and the number of cut edges cannot exceed the total number of edges, no matter what the number of cut edges is, it can never offset the impact of the cut size. Thus, the resulting cut is guaranteed to be a minimum cut of the original graph; and among all minimum cuts of the original graph, the one with the fewest cut edges will become the minimum cut of the new graph.

    Note that the correctness of this approach relies on the premise that all edge capacities are integers: only in this way can we guarantee that the number of cut edges $k \le |E| < |E| + 1$ will not carry over to the higher-order digit. If capacities are rational numbers, they can be multiplied by the common denominator to become integers; if capacities are arbitrary integers that might overflow, or arbitrary real numbers, we can directly define capacities as a tuple $(c(u,v), 1)$, where addition is performed component-wise and comparisons use lexicographical order. In this case, any augmentation-based algorithm that only relies on capacity addition, subtraction, and comparison (such as Dinic's algorithm) can run as-is.

2.  First, find the maximum flow of the graph, and then build a new graph: for each arc in the **residual graph** (i.e., the forward arcs of edges with remaining capacity, and the backward arcs of edges with positive flow), add an edge with capacity $\infty$; for each edge that is fully saturated, add an edge with capacity $1$. Running the minimum cut again on this new graph yields the minimum number of cut edges.

    The cut edges of the new graph's minimum cut will certainly not include edges of capacity $\infty$, meaning there are no residual arcs pointing from $S$ to $T$. Therefore, in the new graph's minimum cut, all forward edges from the original graph are fully saturated, and all backward edges have zero flow. This shows that its capacity equals the maximum flow, which also must be a minimum cut of the original graph. Conversely, the forward edges of any minimum cut in the original graph are fully saturated, and its capacity in the new graph equals its number of cut edges. Therefore, the minimum cut of the new graph is precisely the minimum cut of the original graph with the fewest cut edges.

    ??? warning "Common Pitfall: \"Setting Only Unsaturated Edge Capacities to $\infty$\""
        There is a common erroneous version of this approach: after finding the maximum flow, set the capacity of fully saturated edges to $1$ and unsaturated edges to $\infty$, then directly run the minimum cut. This approach seems intuitive, but it is actually incorrect. A counterexample is shown in the figure below.
        
        ![](images/min-cut-1.svg)
        
        As shown, the maximum flow is $16$ (i.e., all outgoing edges from $s$ are fully saturated), and the maximum flow is unique, with only the edge $A \to B$ being unsaturated. Any minimum cut of the original graph has $3$ cut edges, but after resetting capacities using the erroneous version, the new graph's minimum cut is $2$, achieved at $S = \{s,x,y,B\}$. The capacity of this cut is $20$, which is not a minimum cut of the original graph: although its forward edges $s \to A$ and $B \to t$ are fully saturated, the edge $A \to B$ carries flow and points from the $T$ side back to the $S$ side, and the erroneous version fails to exclude this case. In the correct approach, $A \to B$ carries flow, which adds a backward edge $B \to A$ of capacity $\infty$, preventing the appearance of this incorrect minimum cut.

## Problem Model 1

There are $n$ items and two sets $A$ and $B$. If an item is not put into set $A$, it incurs a cost of $a_i$; if it is not put into set $B$, it incurs a cost of $b_i$. There are also several constraints of the form $u_i, v_i, w_i$, meaning that if $u_i$ and $v_i$ are not in the same set simultaneously, it incurs a cost of $w_i$. Each item must belong to exactly one set, and we want to find the minimum total cost.

This is a classic **"either-or"** minimum cut problem. We set up a source vertex $s$ and a sink vertex $t$ for each set. For the $i$-th item, we add an edge from $s$ to $i$ with capacity $a_i$, and an edge from $i$ to $t$ with capacity $b_i$. For each constraint $u, v, w$, we add a bidirectional edge with capacity $w$ between $u$ and $v$.

Notice that when the source and sink are not connected, it implies that these vertices have all chosen one of the sets. Cutting an edge connected to $s$ or $t$ means not placing the item in set $A$ or $B$, respectively; cutting an edge between items means those two items are not placed in the same set.

The minimum cut corresponds to the minimum cost.

## Problem Model 2

Maximum weight closure graph: Given a directed graph where each vertex has a weight (which can be positive, negative, or $0$), you need to choose a subgraph with the maximum sum of weights such that all successors of each vertex in the subgraph are also included in the subgraph.

Method: Create a supersource $s$ and a supersink $t$. If vertex $u$ has a positive weight, add a directed edge from $s$ to $u$ with capacity equal to the vertex weight; if vertex $u$ has a negative weight, add a directed edge from $u$ to $t$ with capacity equal to the absolute value of the vertex weight. Change all edge weights in the original graph to $\infty$. Run maximum network flow, and subtract the maximum flow from the sum of all positive weights to get the answer.

Several small conclusions to prove this:

1.  Every valid subgraph corresponds to a cut in the flow network. Because each cut divides the network into two parts, and the part connected to $s$ satisfies the condition that no edges point to the other part, the aforementioned condition holds. This proposition is both necessary and sufficient.
2.  The edges removed by the minimum cut must be connected to either $s$ or $t$. Otherwise, the edge weight is $\infty$, and it cannot be part of the minimum cut.
3.  The weight sum of our chosen subgraph $=$ sum of all positive weights $-$ sum of weights of unchosen positive-weight vertices $+$ sum of weights of chosen negative-weight vertices. When we do not choose a positive-weight vertex, its edge to $s$ is severed; when we choose a negative-weight vertex, its edge to $t$ is severed. The sum of the weights of the severed edges equals the capacity of the cut. Thus, the above formula transforms into: weight sum $=$ sum of all positive weights $-$ cut capacity.
4.  Therefore, we conclude that the maximum weight sum $=$ sum of all positive weights $-$ minimum cut $=$ sum of all positive weights $-$ maximum flow.

## Practice Problems

-   [USACO 4.4 Pollutant Control](https://www.luogu.com.cn/problem/P1344)
-   [USACO 5.4 Telecowmunication](https://www.luogu.com.cn/problem/P1345)
-   [Luogu 1361 Crops of Little M](https://www.luogu.com.cn/problem/P1361)
-   [SHOI 2007 Benevolent Voting](https://www.luogu.com.cn/problem/P2057)
-   [Space Flight Planning Problem](https://www.luogu.com.cn/problem/P2762)
