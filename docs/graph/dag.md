## Definition

Edges are directed and there are no cycles.

It is called a Directed Acyclic Graph in English, abbreviated as DAG.

## Properties

-   A graph that can undergo [Topological Sort](./topo.md) is definitely a Directed Acyclic Graph;

    If there is a cycle, any two nodes on the cycle will not satisfy the condition in any sequence.

-   A Directed Acyclic Graph can definitely undergo topological sort;

    (By induction) Assume that all Directed Acyclic Graphs with no more than $k$ nodes can be topologically sorted. Then for a graph with $k+1$ nodes, consider the situation after executing the first step of topological sort.

## Detection

How to determine whether a graph is a Directed Acyclic Graph?

Simply check whether it can be [topologically sorted](./topo.md).

Another method is to perform a [DFS](../search/dfs.md) on the graph and check whether there are any non-tree edges (back edges) pointing to ancestors in the resulting DFS tree. If so, there is a cycle in the graph.

## Applications

### Finding the Longest (Shortest) Path via DP

On general graphs, the optimal time complexity for finding single-source longest (shortest) paths is $O(nm)$ ([Bellman–Ford Algorithm](./shortest-path.md#bellman-ford-algorithm), applicable to graphs with negative weight edges) or $O(m \log m)$ ([Dijkstra's Algorithm](./shortest-path.md#dijkstras-algorithm), applicable to graphs without negative weight edges).

However, on a DAG, we can use DP to find the longest (shortest) path, optimizing the time complexity to $O(n+m)$. The state transition equation is $dis_v = min(dis_v, dis_u + w_{u,v})$ or $dis_v = max(dis_v, dis_u + w_{u,v})$.

After topological sorting, traverse each node according to the topological order and use the current node to update its subsequent nodes.

```cpp
struct edge {
  int v, w;
};

int n, m;
vector<edge> e[MAXN];
vector<int> L;                               // Store topological sorting results
int max_dis[MAXN], min_dis[MAXN], in[MAXN];  // in stores the in-degree of each node

void toposort() {  // Topological sort
  queue<int> S;
  memset(in, 0, sizeof(in));
  for (int i = 1; i <= n; i++) {
    for (int j = 0; j < e[i].size(); j++) {
      in[e[i][j].v]++;
    }
  }
  for (int i = 1; i <= n; i++)
    if (in[i] == 0) S.push(i);
  while (!S.empty()) {
    int u = S.front();
    S.pop();
    L.push_back(u);
    for (int i = 0; i < e[u].size(); i++) {
      if (--in[e[u][i].v] == 0) {
        S.push(e[u][i].v);
      }
    }
  }
}

void dp(int s) {  // Find single-source longest (shortest) path starting from s
  toposort();     // Perform topological sorting first
  memset(min_dis, 0x3f, sizeof(min_dis));
  memset(max_dis, 0, sizeof(max_dis));
  min_dis[s] = 0;
  for (int i = 0; i < L.size(); i++) {
    int u = L[i];
    for (int j = 0; j < e[u].size(); j++) {
      min_dis[e[u][j].v] = min(min_dis[e[u][j].v], min_dis[u] + e[u][j].w);
      max_dis[e[u][j].v] = max(max_dis[e[u][j].v], max_dis[u] + e[u][j].w);
    }
  }
}
```

See also: [DP on DAGs](../dp/dag.md).
