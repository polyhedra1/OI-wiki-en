author: Ir1d, Anguei, hsfzLZH1

## Definition

A **system of difference constraints** is a special type of system of linear inequalities with $n$ variables $x_1, x_2, \dots, x_n$ and $m$ constraints. Each constraint is formed by the difference of two variables, taking the form $x_i - x_j \leq c_k$, where $1 \leq i, j \leq n, i \neq j, 1 \leq k \leq m$, and $c_k$ is a constant (which can be non-negative or negative). The problem we want to solve is: find a set of solutions $x_1 = a_1, x_2 = a_2, \dots, x_n = a_n$ that satisfy all constraints, or determine that no solution exists.

Each constraint $x_i - x_j \leq c_k$ in a system of difference constraints can be rewritten as $x_i \leq x_j + c_k$, which is very similar to the triangle inequality $dist[y] \leq dist[x] + z$ in single-source shortest path problems. Therefore, we can treat each variable $x_i$ as a node in a graph. For each constraint $x_i - x_j \leq c_k$, we add a directed edge from node $j$ to node $i$ with a weight of $c_k$.

Notice that if $\{a_1, a_2, \dots, a_n\}$ is a solution to the system of difference constraints, then for any constant $d$, $\{a_1 + d, a_2 + d, \dots, a_n + d\}$ is obviously also a solution, because the $d$ terms cancel out when taking differences.

## Algorithm

Set $dist[0] = 0$ and add an edge of weight $0$ from node $0$ to every other node, then run a single-source shortest path algorithm. If there is a negative cycle in the graph, the given system of difference constraints has no solution; otherwise, $x_i = dist[i]$ is a valid solution to the system.

## Properties

We generally use Bellman–Ford or queue-optimized Bellman–Ford (commonly known as SPFA, which runs very quickly on certain random graphs) to determine whether there is a negative cycle in the graph. The worst-case time complexity is $O(nm)$.

## Common Transformation Techniques

### Example Problem [Luogu P1993 Farmer K's Farm](https://www.luogu.com.cn/problem/P1993)

Problem Description: Solve a system of difference constraints with $m$ constraints. Each constraint is of the form $x_a - x_b \geq c_k$, $x_a - x_b \leq c_k$, or $x_a = x_b$. Determine whether the system has a solution.

|      Meaning       |                Transformation               |             Edge Addition             |
| :----------------: | :-----------------------------------------: | :-----------------------------------: |
| $x_a - x_b \geq c$ |             $x_b - x_a \leq -c$             |           `add(a, b, -c);`            |
| $x_a - x_b \leq c$ |              $x_a - x_b \leq c$             |            `add(b, a, c);`            |
|     $x_a = x_b$    | $x_a - x_b \leq 0, \space x_b - x_a \leq 0$ |     `add(b, a, 0), add(a, b, 0);`     |

Detect for negative cycles. If no negative cycle exists, output `Yes`; otherwise, output `No`.

??? note "Reference Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    #include <queue>
    using namespace std;

    struct edge {
      int v, w, next;
    } e[40005];

    int head[10005], vis[10005], tot[10005], cnt;
    long long ans, dist[10005];
    queue<int> q;

    void addedge(int u, int v, int w) {  // Add edge
      e[++cnt].v = v;
      e[cnt].w = w;
      e[cnt].next = head[u];
      head[u] = cnt;
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int n, m;
      cin >> n >> m;
      for (int i = 1; i <= m; i++) {
        int op, x, y, z;
        cin >> op;
        if (op == 1) {
          cin >> x >> y >> z;
          addedge(y, x, z);
        } else if (op == 2) {
          cin >> x >> y >> z;
          addedge(x, y, -z);
        } else {
          cin >> x >> y;
          addedge(x, y, 0);
          addedge(y, x, 0);
        }
      }
      for (int i = 1; i <= n; i++) addedge(0, i, 0);
      memset(dist, -0x3f, sizeof(dist));
      dist[0] = 0;
      vis[0] = 1;
      q.push(0);
      while (!q.empty()) {  // Check for negative cycle, see above
        int cur = q.front();
        q.pop();
        vis[cur] = 0;
        for (int i = head[cur]; i; i = e[i].next)
          if (dist[cur] + e[i].w > dist[e[i].v]) {
            dist[e[i].v] = dist[cur] + e[i].w;
            if (!vis[e[i].v]) {
              vis[e[i].v] = 1;
              q.push(e[i].v);
              tot[e[i].v]++;
              if (tot[e[i].v] >= n + 1) {
                cout << "No\n";
                return 0;
              }
            }
          }
      }
      cout << "Yes\n";
      return 0;
    }
    ```

### Example Problem [P4926 [1007] Proportionate Testing](https://www.luogu.com.cn/problem/P4926)

Disregarding binary search and other techniques, we only discuss the method for solving difference constraints of the form $\frac{x_i}{x_j} \leq c_k$ here.

By taking the $\log$ of each $x_i, x_j$, and $c_k$, we can convert multiplication into addition, namely $\log x_i - \log x_j \leq \log c_k$. This allows us to solve it using difference constraints.

## Bellman–Ford Negative Cycle Detection Code Implementation

Below is the code implementation for using the Bellman–Ford algorithm to determine whether a negative cycle exists in a graph. Please ensure that the graph is connected before calling the function.

???+ note "Implementation"
    === "C++"
        ```cpp
        bool Bellman_Ford() {
          for (int i = 0; i < n; i++) {
            bool jud = false;
            for (int j = 1; j <= n; j++)
              for (int k = h[j]; ~k; k = nxt[k])
                if (dist[j] > dist[p[k]] + w[k])
                  dist[j] = dist[p[k]] + w[k], jud = true;
            if (!jud) break;
          }
          for (int i = 1; i <= n; i++)
            for (int j = h[i]; ~j; j = nxt[j])
              if (dist[i] > dist[p[j]] + w[j]) return false;
          return true;
        }
        ```
    
    === "Python"
        ```python
        def Bellman_Ford():
            for i in range(0, n):
                jud = False
                for j in range(1, n + 1):
                    k = h[j]
                    while ~k:
                        if dist[j] > dist[p[k]] + w[k]:
                            dist[j] = dist[p[k]] + w[k]
                            jud = True
                        k = nxt[k]
                if jud == False:
                    break
            for i in range(1, n + 1):
                j = h[i]
                while ~j:
                    if dist[i] > dist[p[j]] + w[j]:
                        return False
                    j = nxt[j]
            return True
        ```

## Practice Problems

[Usaco2006 Dec Wormholes](https://loj.ac/problem/10085)

[「SCOI2011」Candies](https://loj.ac/problem/2436)

[POJ 1364 King](http://poj.org/problem?id=1364)

[POJ 2983 Is the Information Reliable?](http://poj.org/problem?id=2983)
