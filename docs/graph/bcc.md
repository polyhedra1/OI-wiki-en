## Introduction

Before reading the following content, please make sure you understand the [Graph Theory Concepts](./concept.md) section.

Related reading: [Cut Vertices and Bridges](./cut.md)

## Definition

For more rigorous definitions of cut vertices and bridges, see [Graph Theory Concepts](./concept.md).

In a connected undirected graph, for two vertices $u$ and $v$, if deleting any single edge (at most one) cannot disconnect them, we say that $u$ and $v$ are **edge-biconnected**.

In a connected undirected graph, for two vertices $u$ and $v$, if deleting any single vertex (at most one, and not including $u$ and $v$ themselves) cannot disconnect them, we say that $u$ and $v$ are **vertex-biconnected**.

Edge-biconnectivity has transitivity: that is, if $x$ and $y$ are edge-biconnected, and $y$ and $z$ are edge-biconnected, then $x$ and $z$ are edge-biconnected.

Vertex-biconnectivity **does not** have transitivity. A counterexample is shown below, where $A$ and $B$ are vertex-biconnected, $B$ and $C$ are vertex-biconnected, but $A$ and $C$ are **not** vertex-biconnected.

![bcc-counterexample.png](./images/bcc-0.svg)

A **maximal** edge-biconnected subgraph in an undirected graph is called an **edge-biconnected component**.

A **maximal** vertex-biconnected subgraph in an undirected graph is called a **vertex-biconnected component**.

## DFS Spanning Tree

For a connected undirected graph, performing a DFS from any arbitrary vertex yields a DFS spanning tree of the original graph (with the starting vertex as the root). The edges on this spanning tree are called **tree edges**, and the edges not on the spanning tree are called **non-tree edges**.

Due to the properties of DFS, we are guaranteed that for any non-tree edge connecting two vertices, one of them is an ancestor of the other in the spanning tree.

The DFS code is as follows:

???+ note "Implementation"
    === "C++"
        ```cpp
        void DFS(int p) {
          visited[p] = true;
          for (int to : edge[p])
            if (!visited[to]) DFS(to);
        }
        ```
    
    === "Python"
        ```python
        def DFS(p):
            visited[p] = True
            for to in edge[p]:
                if visited[to] == False:
                    DFS(to)
        ```

## Edge-Biconnected Components

???+ note "[Example Problem: Luogu P8436 [Template] Edge-Biconnected Components](https://www.luogu.com.cn/problem/P8436)"
    Given a graph with $n$ vertices and $m$ undirected edges, output the number of its edge-biconnected components, and list the vertices in each edge-biconnected component.

### Tarjan's Algorithm 1

The process of finding biconnected components using Tarjan's algorithm is similar to finding strongly connected components. You can read the Tarjan's algorithm for [Strongly Connected Components](./scc.md) first.

We can consider first finding all the bridges, and then using DFS to find the edge-biconnected components.

For finding bridges, refer to the bridge section in [Cut Vertices and Bridges](./cut.md).

Time Complexity: $O(n+m)$.

??? note "Sample Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    #include <vector>

    using namespace std;
    constexpr int N = 5e5 + 5, M = 2e6 + 5;
    int n, m, ans;
    int tot = 1, hd[N];

    struct edge {
      int to, nt;
    } e[M << 1];

    void add(int u, int v) { e[++tot].to = v, e[tot].nt = hd[u], hd[u] = tot; }

    void uadd(int u, int v) { add(u, v), add(v, u); }

    bool bz[M << 1];
    int bcc_cnt, dfn[N], low[N], vis_bcc[N];
    vector<vector<int>> bcc;

    void tarjan(int x, int in) {
      dfn[x] = low[x] = ++bcc_cnt;
      for (int i = hd[x]; i; i = e[i].nt) {
        int v = e[i].to;
        if (dfn[v] == 0) {
          tarjan(v, i);
          if (dfn[x] < low[v]) bz[i] = bz[i ^ 1] = true;
          low[x] = min(low[x], low[v]);
        } else if (i != (in ^ 1))
          low[x] = min(low[x], dfn[v]);
      }
    }

    void dfs(int x, int id) {
      vis_bcc[x] = id, bcc[id - 1].push_back(x);
      for (int i = hd[x]; i; i = e[i].nt) {
        int v = e[i].to;
        if (vis_bcc[v] || bz[i]) continue;
        dfs(v, id);
      }
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m;
      int u, v;
      for (int i = 1; i <= m; i++) {
        cin >> u >> v;
        if (u == v) continue;
        uadd(u, v);
      }
      for (int i = 1; i <= n; i++)
        if (dfn[i] == 0) tarjan(i, 0);
      for (int i = 1; i <= n; i++)
        if (vis_bcc[i] == 0) {
          bcc.push_back(vector<int>());
          dfs(i, ++ans);
        }
      cout << ans << '\n';
      for (int i = 0; i < ans; i++) {
        cout << bcc[i].size();
        for (int j = 0; j < bcc[i].size(); j++) cout << ' ' << bcc[i][j];
        cout << '\n';
      }
      return 0;
    }
    ```

### Tarjan's Algorithm 2

First, let's summarize an important property: in an undirected graph, every edge in the DFS spanning tree is either a tree edge or a non-tree edge.

Connecting this to the method of finding strongly connected components, in an undirected graph, as long as a component has no bridges, all its vertices on the DFS spanning tree belong to the same strongly connected component.

Conversely, a strongly connected component in the DFS spanning tree corresponds to an edge-biconnected component in the original undirected graph.

As we can find, the process of finding edge-biconnected components is essentially the same as finding strongly connected components.

Time Complexity: $O(n+m)$.

??? note "Sample Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    #include <stack>
    #include <vector>

    using namespace std;
    constexpr int N = 5e5 + 5, M = 2e6 + 5;
    int n, m;

    struct edge {
      int to, nt;
    } e[M << 2];

    int hd[N << 1], tot = 1;

    void add(int u, int v) { e[++tot] = edge{v, hd[u]}, hd[u] = tot; }

    void uadd(int u, int v) { add(u, v), add(v, u); }

    int bcc_cnt, sum;
    int dfn[N], low[N];
    bool vis[N];
    vector<vector<int>> ans;
    stack<int> st;

    void tarjan(int u, int in) {
      low[u] = dfn[u] = ++bcc_cnt;
      st.push(u), vis[u] = true;
      for (int i = hd[u]; i; i = e[i].nt) {
        int v = e[i].to;
        if (i == (in ^ 1)) continue;
        if (!dfn[v])
          tarjan(v, i), low[u] = min(low[u], low[v]);
        else if (vis[v])
          low[u] = min(low[u], dfn[v]);
      }
      if (dfn[u] == low[u]) {
        vector<int> t;
        t.push_back(u);
        while (st.top() != u)
          t.push_back(st.top()), vis[st.top()] = false, st.pop();
        st.pop(), ans.push_back(t);
      }
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m;
      int u, v;
      for (int i = 1; i <= m; i++) {
        cin >> u >> v;
        if (u != v) uadd(u, v);
      }
      for (int i = 1; i <= n; i++)
        if (!dfn[i]) tarjan(i, 0);
      cout << ans.size() << '\n';
      for (int i = 0; i < ans.size(); i++) {
        cout << ans[i].size() << ' ';
        for (int j = 0; j < ans[i].size(); j++) cout << ans[i][j] << ' ';
        cout << '\n';
      }
      return 0;
    }
    ```

### Difference Algorithm

Similar to Tarjan's Algorithm 1, we first find all the bridges, and then use difference arrays to find the edge-biconnected components.

First, perform a DFS on the original graph.

![bcc-1.png](./images/bcc-1.svg)

As shown in the figure above, black and green edges are tree edges, and red edges are non-tree edges. The two endpoints of each non-tree edge uniquely correspond to a simple path consisting of tree edges on the tree. We say that this non-tree edge **covers** all the edges on this simple path.

In the graph, green tree edges are covered by **at least** one non-tree edge, while black tree edges are **not** covered by **any** non-tree edge.

Clearly, **non-tree edges** and **green tree edges** are definitely not bridges, while **black tree edges** are definitely bridges.

Consider the brute-force approach first: for each non-tree edge, change each tree edge it covers to green one by one. The time complexity is $O(nm)$.

Consider optimizing this with difference arrays. For each non-tree edge, place a `-1` tag at its endpoint with the smaller depth in the tree, and a `+1` tag at its endpoint with the larger depth. Then, compute the prefix sums of the tags within each node's subtree in $O(n)$ time.

For a vertex $u$, the sum of tags within its subtree equals the number of non-tree edges covering the tree edge between $u$ and $fa_u$. If this value is equal to $0$, the tree edge between $u$ and $fa_u$ is a **bridge**.

Finally, use DFS to find the edge-biconnected components.

Time Complexity: $O(n+m)$.

??? note "Sample Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    #include <vector>
    using namespace std;
    #define min(x, y) (x < y ? x : y)
    #define max(x, y) (x > y ? x : y)
    constexpr int N = 5e5 + 5, M = 2e6 + 5;
    int n, m;

    struct edge {
      int to, nt;
    } e[M << 1];

    int hd[N], tot;

    void add(int u, int v) { e[++tot] = {v, hd[u]}, hd[u] = tot; }

    void uadd(int u, int v) { add(u, v), add(v, u); }  // Linked forward star

    using ll = long long;
    #define P(x, y) ((ll)min(x, y) * N + (ll)max(x, y))
    constexpr int hmod = 1e5 + 7;

    struct hash {
      vector<ll> v1[hmod];
      vector<short> v2[hmod];

      short &operator[](ll x) {
        int y = x % hmod;
        for (int i = 0; i < v1[y].size(); i++)
          if (v1[y][i] == x) return v2[y][i];
        v1[y].push_back(x), v2[y].push_back(0);
        return v2[y].back();
      }
    } re, be;  // Implement hash table with vector due to tight time and space limits in this problem

    // re checks for multi-edges, be records if an edge is a bridge

    // #define P(x, y) {min(x, y), max(x, y)}
    // using pii = pair<int, int>;
    // map<pii, int> re, be; // map can be used for hash table when limits are loose

    int dep[N], bz[N], sum[N];  // Record depth, difference value, and subtree difference sum
    int vis[N], fa[N];          // Record visited status and group ID

    void dfs(int x, int pre) {  // Calculate the depth and point difference for each node
      if (dep[x] < dep[pre]) bz[x]++, bz[pre]--;  // Return to ancestor and update difference value
      if (dep[x]) return;
      dep[x] = dep[pre] + 1;
      for (int i = hd[x]; i; i = e[i].nt) dfs(e[i].to, x);
    }

    int dfs2(int x, int pre) {  // Process subtree differences
      if (vis[x] == 1) return sum[x];
      vis[x] = 1, sum[x] = bz[x];
      for (int i = hd[x]; i; i = e[i].nt) {
        int v = e[i].to;
        if (dep[v] > dep[x] && !vis[v]) sum[x] += dfs2(v, x);
      }
      if (sum[x] == 0 && re[P(x, pre)] == 1) be[P(x, pre)] = 1;  // Record bridges
      return sum[x];
    }

    int cnt;
    vector<int> ans[N];

    void dfs3(int x) {  // Calculate biconnected components
      if (fa[x]) return;
      ans[cnt].push_back(x), fa[x] = cnt;
      for (int i = hd[x]; i; i = e[i].nt) {
        int v = e[i].to;
        if (be[P(x, v)] != 1) dfs3(v);  // Not a bridge, recursively process the subtree
      }
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m;
      int u, v;
      for (int i = 1; i <= m; i++) cin >> u >> v, uadd(u, v), re[P(u, v)]++;
      for (int i = 1; i <= n; i++)
        if (!dep[i]) dfs(i, 0);
      for (int i = 1; i <= n; i++)
        if (!vis[i]) dfs2(i, 0);
      for (int i = 1; i <= n; i++)
        if (!fa[i]) cnt++, dfs3(i);
      cout << cnt << '\n';
      for (int i = 1; i <= cnt; i++) {
        cout << ans[i].size() << ' ';
        for (int j = 0; j < ans[i].size(); j++) cout << ans[i][j] << ' ';
        cout << '\n';
      }
      return 0;
    }
    ```

???+ note "[#2788. "CEOI2015 Day1" Pipeline](https://loj.ac/p/2788)"
    Given an undirected graph with $N$ vertices and $M$ edges, not necessarily connected. Treat each connected component as a subgraph, and find the bridges in each subgraph. **You only have 16 MB of memory.**
    
    ??? note "Solution"
        The biggest feature of this problem is that you cannot store all the edges.
        
        Consider optimizing edge storage: if a non-tree edge is completely covered by another non-tree edge, this edge is redundant.
        
        This can be maintained using DSU.

## Vertex-Biconnected Components

???+ note "[Example Problem: Luogu P8435 [Template] Vertex-Biconnected Components](https://www.luogu.com.cn/problem/P8435)"
    Given a graph with $n$ vertices and $m$ undirected edges, output the number of its vertex-biconnected components, and list the vertices in each vertex-biconnected component.

### Tarjan's Algorithm

You need to learn about cut vertices first. Refer to the cut vertex section in [Cut Vertices and Bridges](./cut.md).

First, let's state two properties:

1.  Two vertex-biconnected components share at most one common vertex, and that vertex must be a cut vertex.
2.  For a vertex-biconnected component, the vertex with the minimum `dfn` value in the DFS search tree must be either a cut vertex or the root of the tree.

Based on the second property, we can classify cases:

1.  When this vertex is a cut vertex, it must be the root of the vertex-biconnected component, because once its parent is included, it is still a cut vertex.
2.  When this vertex is the tree root:
    1.  If it has two or more subtrees, it is a cut vertex.
    2.  If it has only one subtree, it is the root of a vertex-biconnected component.
    3.  If it has no subtrees, it is considered a single-vertex biconnected component.

??? note "Sample Code"
    ```cpp
    #include <iostream>
    #include <vector>
    using namespace std;
    constexpr int N = 5e5 + 5, M = 2e6 + 5;
    int n, m;

    struct edge {
      int to, nt;
    } e[M << 1];

    int hd[N], tot = 1;

    void add(int u, int v) { e[++tot] = edge{v, hd[u]}, hd[u] = tot; }

    void uadd(int u, int v) { add(u, v), add(v, u); }

    int ans;
    int dfn[N], low[N], bcc_cnt;
    int sta[N], top, cnt;
    bool cut[N];
    vector<int> dcc[N];
    int root;

    void tarjan(int u) {
      dfn[u] = low[u] = ++bcc_cnt, sta[++top] = u;
      if (u == root && hd[u] == 0) {
        dcc[++cnt].push_back(u);
        return;
      }
      int f = 0;
      for (int i = hd[u]; i; i = e[i].nt) {
        int v = e[i].to;
        if (!dfn[v]) {
          tarjan(v);
          low[u] = min(low[u], low[v]);
          if (low[v] >= dfn[u]) {
            if (++f > 1 || u != root) cut[u] = true;
            cnt++;
            do dcc[cnt].push_back(sta[top--]);
            while (sta[top + 1] != v);
            dcc[cnt].push_back(u);
          }
        } else
          low[u] = min(low[u], dfn[v]);
      }
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m;
      int u, v;
      for (int i = 1; i <= m; i++) {
        cin >> u >> v;
        if (u != v) uadd(u, v);
      }
      for (int i = 1; i <= n; i++)
        if (!dfn[i]) root = i, tarjan(i);
      cout << cnt << '\n';
      for (int i = 1; i <= cnt; i++) {
        cout << dcc[i].size() << ' ';
        for (int j = 0; j < dcc[i].size(); j++) cout << dcc[i][j] << ' ';
        cout << '\n';
      }
      return 0;
    }
    ```

### Difference Algorithm

![bcc-2.png](./images/bcc-2.svg)

As shown in the figure above, black edges are tree edges and red edges are non-tree edges. The two endpoints of each non-tree edge uniquely correspond to a simple path consisting of tree edges on the tree.

Consider a new graph where each vertex corresponds to a tree edge in the original graph (represented by blue vertices in the figure). For each non-tree edge in the original graph, connect the blue vertices in the new graph that correspond to all the edges along the tree-path of this non-tree edge into a connected component (represented by blue edges in the figure).

Thus, a vertex is **not** a cut vertex if and only if all edges connected to it correspond to blue vertices in the new graph that **belong to** the same connected component.

Two vertices are **vertex-biconnected** if and only if all edges along their tree-path in the original graph correspond to blue vertices in the new graph that **belong to** the same connected component, meaning that each connected component formed by the blue vertices is a vertex-biconnected component.

The connectivity relations between blue vertices can be maintained using a difference-array-like method similar to the one used for finding edge-biconnected components. The time complexity is $O(n+m)$.
