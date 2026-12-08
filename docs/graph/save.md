author: Ir1d, sshwy, Xeonacid, partychicken, Anguei, HeRaNO

In competitive programming, before operating on a graph, one must understand how it is stored.

## Convention

This article assumes that the reader has read and understood the basics in [Graph Theory Concepts](./concept.md). If you encounter difficulties during reading, please refer to [Graph Theory Concepts](./concept.md).

In this article, $n$ denotes the number of vertices in the graph, $m$ denotes the number of edges, and $d^+(u)$ denotes the out-degree of vertex $u$, which is the number of edges starting from $u$.

## Edge List

### Method

An array is used to store edges, where each element in the array contains the start vertex and end vertex of an edge (and the edge weight for weighted graphs). (Alternatively, multiple arrays can be used to store the start vertices, end vertices, and edge weights separately.)

??? note "Reference Code"
    === "C++"
        ```cpp
        #include <iostream>
        #include <vector>
        
        using namespace std;
        
        struct Edge {
          int u, v;
        };
        
        int n, m;
        vector<Edge> e;
        vector<bool> vis;
        
        bool find_edge(int u, int v) {
          for (int i = 1; i <= m; ++i) {
            if (e[i].u == u && e[i].v == v) {
              return true;
            }
          }
          return false;
        }
        
        void dfs(int u) {
          if (vis[u]) return;
          vis[u] = true;
          for (int i = 1; i <= m; ++i) {
            if (e[i].u == u) {
              dfs(e[i].v);
            }
          }
        }
        
        int main() {
          cin >> n >> m;
        
          vis.resize(n + 1, false);
          e.resize(m + 1);
        
          for (int i = 1; i <= m; ++i) cin >> e[i].u >> e[i].v;
        
          return 0;
        }
        ```
    
    === "Python"
        ```python
        class Edge:
            def __init__(self, u=0, v=0):
                self.u = u
                self.v = v
        
        
        n, m = map(int, input().split())
        
        e = [Edge() for _ in range(m)]
        vis = [False] * n
        
        for i in range(m):
            e[i].u, e[i].v = map(int, input().split())
        
        
        def find_edge(u, v):
            for i in range(m):
                if e[i].u == u and e[i].v == v:
                    return True
            return False
        
        
        def dfs(u):
            if vis[u]:
                return
            vis[u] = True
            for i in range(m):
                if e[i].u == u:
                    dfs(e[i].v)
        ```

### Complexity

Querying whether a specific edge exists: $O(m)$.

Traversing all outgoing edges of a vertex: $O(m)$.

Traversing the entire graph: $O(nm)$.

Space complexity: $O(m)$.

### Applications

Since edge lists have low traversal efficiency, they are generally not used for graph traversal.

In [Kruskal's Algorithm](./mst.md#kruskals-algorithm), edges need to be sorted by their weights, making edge lists necessary.

Some problems require building multiple graphs (such as the original graph and its transpose graph). You can either use multiple data structures to store each graph separately, or store all edges directly and build the graphs from them when needed.

## Adjacency Matrix

### Method

A 2D array `adj` is used to store edges, where `adj[u][v]` being 1 indicates the existence of an edge from $u$ to $v$, and 0 indicates its absence. For weighted graphs, `adj[u][v]` can store the weight of the edge from $u$ to $v$.

??? note "Reference Code"
    === "C++"
        ```cpp
        #include <iostream>
        #include <vector>
        
        using namespace std;
        
        int n, m;
        vector<bool> vis;
        vector<vector<bool>> adj;
        
        bool find_edge(int u, int v) { return adj[u][v]; }
        
        void dfs(int u) {
          if (vis[u]) return;
          vis[u] = true;
          for (int v = 1; v <= n; ++v) {
            if (adj[u][v]) {
              dfs(v);
            }
          }
        }
        
        int main() {
          cin >> n >> m;
        
          vis.resize(n + 1);
          adj.resize(n + 1, vector<bool>(n + 1));
        
          for (int i = 1; i <= m; ++i) {
            int u, v;
            cin >> u >> v;
            adj[u][v] = true;
          }
        
          return 0;
        }
        ```
    
    === "Python"
        ```python
        vis = [False] * (n + 1)
        adj = [[False] * (n + 1) for _ in range(n + 1)]
        
        for i in range(1, m + 1):
            u, v = map(lambda x: int(x), input().split())
            adj[u][v] = True
        
        
        def find_edge(u, v):
            return adj[u][v]
        
        
        def dfs(u):
            if vis[u]:
                return
            vis[u] = True
            for v in range(1, n + 1):
                if adj[u][v]:
                    dfs(v)
        ```

### Complexity

Querying whether a specific edge exists: $O(1)$.

Traversing all outgoing edges of a vertex: $O(n)$.

Traversing the entire graph: $O(n^2)$.

Space complexity: $O(n^2)$.

### Applications

The adjacency matrix is only suitable for cases without multi-edges (or where multi-edges can be ignored).

Its most prominent advantage is the ability to query the existence of an edge in $O(1)$ time.

Since adjacency matrices are very inefficient on sparse graphs (especially on graphs with a large number of vertices, where the space becomes unbearable), they are generally only used on dense graphs.

## Adjacency List

### Method

An array of data structures that support dynamic element insertion, such as `vector<int> adj[n + 1]`, is used to store edges. Here, `adj[u]` stores relevant information about all outgoing edges of vertex $u$ (such as end vertices, edge weights, etc.).

??? note "Reference Code"
    === "C++"
        ```cpp
        #include <iostream>
        #include <vector>
        
        using namespace std;
        
        int n, m;
        vector<bool> vis;
        vector<vector<int>> adj;
        
        bool find_edge(int u, int v) {
          for (int i = 0; i < adj[u].size(); ++i) {
            if (adj[u][i] == v) {
              return true;
            }
          }
          return false;
        }
        
        void dfs(int u) {
          if (vis[u]) return;
          vis[u] = true;
          for (int i = 0; i < adj[u].size(); ++i) dfs(adj[u][i]);
        }
        
        int main() {
          cin >> n >> m;
        
          vis.resize(n + 1);
          adj.resize(n + 1);
        
          for (int i = 1; i <= m; ++i) {
            int u, v;
            cin >> u >> v;
            adj[u].push_back(v);
          }
        
          return 0;
        }
        ```
    
    === "Python"
        ```python
        vis = [False] * (n + 1)
        adj = [[] for _ in range(n + 1)]
        
        for i in range(1, m + 1):
            u, v = map(lambda x: int(x), input().split())
            adj[u].append(v)
        
        
        def find_edge(u, v):
            for i in range(0, len(adj[u])):
                if adj[u][i] == v:
                    return True
            return False
        
        
        def dfs(u):
            if vis[u]:
                return
            vis[u] = True
            for i in range(0, len(adj[u])):
                dfs(adj[u][i])
        ```

### Complexity

Querying whether an edge from $u$ to $v$ exists: $O(d^+(u))$ (if sorted in advance, [Binary Search](../basic/binary.md) can be used to achieve $O(\log(d^+(u)))$).

Traversing all outgoing edges of vertex $u$: $O(d^+(u))$.

Traversing the entire graph: $O(n+m)$.

Space complexity: $O(m)$.

### Applications

Suitable for storing all kinds of graphs, unless there are special requirements (e.g., if you need to quickly query whether an edge exists and the number of vertices is small, an adjacency matrix can be used).

Particularly suitable for scenarios where all outgoing edges of a vertex need to be sorted.

## Forward Star (Linked List Implementation)

### Method

Essentially an adjacency list implemented using linked lists. The core code is as follows:

=== "C++"
    ```cpp
    // head[u] and cnt are initially -1
    void add(int u, int v) {
      nxt[++cnt] = head[u];  // Successor of the current edge
      head[u] = cnt;         // First edge of starting node u
      to[cnt] = v;           // Destination of the current edge
    }
    
    // Traverse outgoing edges of u
    for (int i = head[u]; ~i; i = nxt[i]) {  // ~i means i != -1
      int v = to[i];
    }
    ```

=== "Python"
    ```python
    # head[u] and cnt are initially -1
    def add(u, v):
        global cnt
        cnt = cnt + 1
        nxt[cnt] = head[u]  # Successor of the current edge
        head[u] = cnt  # First edge of starting node u
        to[cnt] = v  # Destination of the current edge
    
    
    # Traverse outgoing edges of u
    i = head[u]
    while ~i:  # ~i means i != -1
        v = to[i]
        i = nxt[i]
    ```

??? note "Reference Code"
    ```cpp
    #include <iostream>
    #include <vector>
    
    using namespace std;
    
    int n, m;
    vector<bool> vis;
    vector<int> head, nxt, to;
    
    void add(int u, int v) {
      nxt.push_back(head[u]);
      head[u] = to.size();
      to.push_back(v);
    }
    
    bool find_edge(int u, int v) {
      for (int i = head[u]; ~i; i = nxt[i]) {  // ~i means i != -1
        if (to[i] == v) {
          return true;
        }
      }
      return false;
    }
    
    void dfs(int u) {
      if (vis[u]) return;
      vis[u] = true;
      for (int i = head[u]; ~i; i = nxt[i]) dfs(to[i]);
    }
    
    int main() {
      cin >> n >> m;
    
      vis.resize(n + 1, false);
      head.resize(n + 1, -1);
    
      for (int i = 1; i <= m; ++i) {
        int u, v;
        cin >> u >> v;
        add(u, v);
      }
    
      return 0;
    }
    ```

### Complexity

Querying whether an edge from $u$ to $v$ exists: $O(d^+(u))$.

Traversing all outgoing edges of vertex $u$: $O(d^+(u))$.

Traversing the entire graph: $O(n+m)$.

Space complexity: $O(m)$.

### Applications

Suitable for storing all kinds of graphs, but it cannot quickly query whether an edge exists, nor is it convenient to sort the outgoing edges of a vertex.

Its advantage is that edges are numbered, which is sometimes very useful. Moreover, if the initial value of `cnt` is odd, when storing undirected edges, `i ^ 1` gives the reverse edge of `i` (commonly used in [Network Flow](./flow.md)).
