Before studying the Minimum Diameter Spanning Tree, it is recommended to read [Tree Diameter](./tree-diameter.md) first.

## Definition

Among all spanning trees of an undirected graph, the spanning tree with the minimum diameter is called the minimum diameter spanning tree.

## Absolute Center of a Graph

To solve for the minimum diameter spanning tree, we first need to find the **absolute center of the graph**. The **absolute center of the graph** can lie on an edge or at a vertex, minimizing the maximum shortest distance from the center to all other vertices.

From the definition of the **absolute center of the graph**, we know that there are at least two vertices that are farthest from the absolute center.

Let $d(i, j)$ be the length of the shortest path between vertices $i$ and $j$. Compute the shortest paths between all pairs of vertices using an all-pairs shortest path algorithm.

Let $\textit{rk}(i, j)$ record the index of the vertex that is the $j$-th closest to vertex $i$ (i.e., the $j$-th smallest distance from vertex $i$).

The absolute center of the graph may lie on some edge. We can iterate over each edge $(u, v)$ with weight $w$, and assume that the absolute center $c$ lies on this edge. Let the distance from $u$ be $x$ ($x \leq w$), then the distance from $v$ is $w - x$.

For any vertex $i$ in the graph, the distance from the absolute center $c$ to $i$ is $d(c, i) = \min(d(u, i) + x, d(v, i) + (w - x))$.

Consider a vertex $i$; the positional relationship between this vertex and the absolute center of the graph is shown in the figure below.

![mdst1](./images/mdst-graph.svg)

As the absolute center $c$ moves along the edge, it generates a function graph of distance versus the position of $c$. Obviously, the current function graph of $d(c, i)$ is a piecewise linear function composed of two segments with opposite slopes.

![mdst2](./images/mdst-plot1.svg)

For any vertex in the graph, the function representing the distance from the absolute center to the farthest vertex is written as $f = \max\{d(c, i)\}, i \in [1, n]$, and its function graph is shown below.

![mdst3](./images/mdst-plot2.svg)

The abscissa of the lowest point among the intersections of these line segments corresponds to the position of the absolute center of the graph.

The absolute center of the graph may also be located at a vertex. We can update using the vertex furthest from the candidate vertex, namely $\textit{ans} \leftarrow \min(\textit{ans}, d(i, \textit{rk}(i, n)) \times 2)$.

### Algorithm

1.  Use an all-pairs shortest path algorithm ([Floyd](./shortest-path.md#floyds-algorithm), [Johnson](./shortest-path.md#johnsons-all-pairs-shortest-paths-algorithm), etc.) to compute the distance array $d$;

2.  Compute $\textit{rk}(i, j)$ and sort it in ascending order;

3.  The absolute center of the graph may be located at a vertex. Iterate over all vertices and update the minimum value using $\textit{ans} \leftarrow \min(\textit{ans}, d(i, \textit{rk}(i, n)) \times 2)$, where we use the vertex furthest from the candidate vertex to update.

4.  The absolute center of the graph may lie on some edge. Iterate over all edges. For an edge $w(u, v)$, start updating from the vertex furthest from $u$. When the condition $d(v, \textit{rk}(u, i)) > \max_{j=i+1}^n d(v, \textit{rk}(u, j))$ occurs, update using $\textit{ans} \leftarrow \min(\textit{ans}, d(u, \textit{rk}(u, i)) + \max_{j=i+1}^n d(v, \textit{rk}(u, j)) + w(u, v))$. This is because such a situation causes the absolute center of the graph to change.

??? note "Implementation"
    ```cpp
    bool cmp(int a, int b) { return val[a] < val[b]; }
    
    void Floyd() {
      for (int k = 1; k <= n; k++)
        for (int i = 1; i <= n; i++)
          for (int j = 1; j <= n; j++) d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
    }
    
    void solve() {
      Floyd();
      for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
          rk[i][j] = j;
          val[j] = d[i][j];
        }
        sort(rk[i] + 1, rk[i] + 1 + n, cmp);
      }
      int ans = INF;
      // The absolute center of the graph may be on a vertex
      for (int i = 1; i <= n; i++) ans = min(ans, d[i][rk[i][n]] * 2);
      // The absolute center of the graph may be on an edge
      for (int i = 1; i <= m; i++) {
        int u = a[i].u, v = a[i].v, w = a[i].w;
        for (int p = n, i = n - 1; i >= 1; i--) {
          if (d[v][rk[u][i]] > d[v][rk[u][p]]) {
            ans = min(ans, d[u][rk[u][i]] + d[v][rk[u][p]] + w);
            p = i;
          }
        }
      }
    }
    ```

### Example Problems

-   [Codeforces 266D BerDonalds](https://codeforces.com/contest/266/problem/D)

## Minimum Diameter Spanning Tree

According to the definition of the absolute center of a graph, it is easy to see that the absolute center of the graph is the midpoint of the diameter of the minimum diameter spanning tree.

First, find the absolute center of the graph, and then generate a shortest path tree rooted at it to obtain the minimum diameter spanning tree.

??? note "Implementation"
    ```cpp
    #include <algorithm>
    #include <climits>
    #include <iostream>
    #include <vector>
    using namespace std;
    constexpr int MAXN = 502;
    using ll = long long;
    using pii = pair<int, int>;
    ll d[MAXN][MAXN], dd[MAXN][MAXN], rk[MAXN][MAXN], val[MAXN];
    constexpr ll INF = 1e17;
    int n, m;
    
    bool cmp(int a, int b) { return val[a] < val[b]; }
    
    void floyd() {
      for (int k = 1; k <= n; k++)
        for (int i = 1; i <= n; i++)
          for (int j = 1; j <= n; j++) d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
    }
    
    struct node {
      ll u, v, w;
    } a[MAXN * (MAXN - 1) / 2];
    
    void solve() {
      // Find the absolute center of the graph
      floyd();
      for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
          rk[i][j] = j;
          val[j] = d[i][j];
        }
        sort(rk[i] + 1, rk[i] + 1 + n, cmp);
      }
      ll P = 0, ansP = INF;
      // On a vertex
      for (int i = 1; i <= n; i++) {
        if (d[i][rk[i][n]] * 2 < ansP) {
          ansP = d[i][rk[i][n]] * 2;
          P = i;
        }
      }
      // On an edge
      int f1 = 0, f2 = 0;
      ll disu = INT_MIN, disv = INT_MIN, ansL = INF;
      for (int i = 1; i <= m; i++) {
        ll u = a[i].u, v = a[i].v, w = a[i].w;
        for (int p = n, i = n - 1; i >= 1; i--) {
          if (d[v][rk[u][i]] > d[v][rk[u][p]]) {
            if (d[u][rk[u][i]] + d[v][rk[u][p]] + w < ansL) {
              ansL = d[u][rk[u][i]] + d[v][rk[u][p]] + w;
              f1 = u, f2 = v;
              disu = (d[u][rk[u][i]] + d[v][rk[u][p]] + w) / 2 - d[u][rk[u][i]];
              disv = w - disu;
            }
            p = i;
          }
        }
      }
      cout << min(ansP, ansL) / 2 << '\n';
      // Shortest path spanning tree
      vector<pii> pp;
      for (int i = 1; i <= 501; ++i)
        for (int j = 1; j <= 501; ++j) dd[i][j] = INF;
      for (int i = 1; i <= 501; ++i) dd[i][i] = 0;
      if (ansP <= ansL) {
        for (int j = 1; j <= n; j++) {
          for (int i = 1; i <= m; ++i) {
            ll u = a[i].u, v = a[i].v, w = a[i].w;
            if (dd[P][u] + w == d[P][v] && dd[P][u] + w < dd[P][v]) {
              dd[P][v] = dd[P][u] + w;
              pp.push_back({u, v});
            }
            u = a[i].v, v = a[i].u, w = a[i].w;
            if (dd[P][u] + w == d[P][v] && dd[P][u] + w < dd[P][v]) {
              dd[P][v] = dd[P][u] + w;
              pp.push_back({u, v});
            }
          }
        }
        for (auto [x, y] : pp) cout << x << ' ' << y << '\n';
      } else {
        d[n + 1][f1] = disu;
        d[f1][n + 1] = disu;
        d[n + 1][f2] = disv;
        d[f2][n + 1] = disv;
        a[m + 1].u = n + 1, a[m + 1].v = f1, a[m + 1].w = disu;
        a[m + 2].u = n + 1, a[m + 2].v = f2, a[m + 2].w = disv;
        n += 1;
        m += 2;
        floyd();
        P = n;
        for (int j = 1; j <= n; j++) {
          for (int i = 1; i <= m; ++i) {
            ll u = a[i].u, v = a[i].v, w = a[i].w;
            if (dd[P][u] + w == d[P][v] && dd[P][u] + w < dd[P][v]) {
              dd[P][v] = dd[P][u] + w;
              pp.push_back({u, v});
            }
            u = a[i].v, v = a[i].u, w = a[i].w;
            if (dd[P][u] + w == d[P][v] && dd[P][u] + w < dd[P][v]) {
              dd[P][v] = dd[P][u] + w;
              pp.push_back({u, v});
            }
          }
        }
        cout << f1 << ' ' << f2 << '\n';
        for (auto [x, y] : pp)
          if (x != n && y != n) cout << x << ' ' << y << '\n';
      }
    }
    
    void init() {
      for (int i = 1; i <= 501; ++i)
        for (int j = 1; j <= 501; ++j) d[i][j] = INF;
      for (int i = 1; i <= 501; ++i) d[i][i] = 0;
    }
    
    int main() {
      init();
      cin >> n >> m;
      for (int i = 1; i <= m; ++i) {
        ll u, v, w;
        cin >> u >> v >> w;
        w *= 2;
        d[u][v] = w, d[v][u] = w;
        a[i].u = u, a[i].v = v, a[i].w = w;
      }
      solve();
      return 0;
    }
    ```

### Example Problems

[SPOJ MDST](https://www.spoj.com/problems/MDST/)

[Timus 1569. Networking the "Iset"](https://acm.timus.ru/problem.aspx?space=1&num=1569)

[SPOJ PT07C - The GbAaY Kingdom](https://www.spoj.com/problems/PT07C)

## References

[Play with Trees Solutions The GbAaY Kingdom](https://adn.botao.hu/adn-backup/blog/attachments/month_0705/32007531153238.pdf)
