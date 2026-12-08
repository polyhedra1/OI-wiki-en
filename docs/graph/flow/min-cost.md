Before reading this article, please first read the definition section of the [Introduction to Network Flow](../flow.md) wiki.

## Minimum-Cost Maximum-Flow

Given a network $G=(V,E)$, besides a capacity constraint $c(u,v)$ for each edge, there is also a unit-flow cost $w(u,v)$.

When the flow on $(u,v)$ is $f(u,v)$, the incurred cost is $f(u,v)\times w(u,v)$.

$w$ also satisfies skew-symmetry, meaning $w(u,v)=-w(v,u)$.

The maximum flow in this network that minimizes the total cost is called the **Minimum-Cost Maximum-Flow (MCMF)**, which means minimizing $\sum_{(u,v)\in E}f(u,v)\times w(u,v)$ under the premise of maximizing $\sum_{(s,v)\in E}f(s,v)$.

## SSP Algorithm

The SSP (Successive Shortest Path) algorithm is a greedy algorithm. Its idea is to repeatedly find the augmenting path with the minimum unit cost for augmentation until no augmenting path exists in the graph.

If there are negative unit-cost cycles in the graph, the SSP algorithm cannot correctly compute the minimum-cost maximum-flow of the network. In this case, the cycle-canceling algorithm must be used first to eliminate negative cycles in the graph.

### Proof

The correctness of the SSP algorithm is proved below using mathematical induction and proof by contradiction.

Let the minimum cost when the flow is $i$ be $f_i$. We assume that the initial network has **no negative cycles**, and in this case $f_0=0$.

Assuming that $f_i$ computed by the SSP algorithm is the minimum cost, based on $f_i$, we find a shortest augmenting path to compute $f_{i+1}$. At this point, $f_{i+1}-f_i$ is the length of this shortest augmenting path.

Suppose there exists a smaller $f_{i+1}$, let it be $f'_{i+1}$. Because $f_{i+1}-f_i$ is already the shortest augmenting path, $f'_{i+1}-f_i$ must correspond to an augmenting path that passes through **at least one negative cycle**.

At this point, a contradiction arises: since there exists an augmenting path passing through at least one negative cycle, $f_i$ is not the minimum cost. This is because as long as flow is added to this negative cycle, the cost corresponding to $f_i$ can be reduced without increasing the outflow from $s$.

In summary, the SSP algorithm can correctly compute the minimum-cost maximum-flow for networks without negative cycles.

### Time Complexity

If the [Bellman–Ford algorithm](../shortest-path.md#bellman-ford-algorithm) is used to solve for the shortest path, the time complexity of finding each augmenting path is $O(nm)$. Let the maximum flow of the network be $f$, then the worst-case time complexity is $O(nmf)$. In fact, the SSP algorithm is [pseudo-polynomial time](../../misc/cc-basic.md#pseudo-polynomial-time).

???+ note "Why is the SSP algorithm pseudo-polynomial time?"
    The time complexity of the SSP algorithm has an upper bound of $O(nmf)$, which is a polynomial with respect to the value range, hence it is pseudo-polynomial time.
    
    One can construct a network with $m=n^2, f=2^{n/2}$[^note1] such that the time complexity of the SSP algorithm reaches $O(n^3 2^{n/2})$, so the SSP algorithm is not polynomial time.

### Implementation

One simply needs to replace the augmenting path finding process in the Edmonds-Karp (EK) algorithm or Dinic's algorithm with a shortest path algorithm to find the augmenting path with the minimum unit cost.

??? note "Implementation Based on the EK Algorithm"
    ```cpp
    struct qxx {
      int nex, t, v, c;
    };
    
    qxx e[M];
    int h[N], cnt = 1;
    
    void add_path(int f, int t, int v, int c) {
      e[++cnt] = qxx{h[f], t, v, c}, h[f] = cnt;
    }
    
    void add_flow(int f, int t, int v, int c) {
      add_path(f, t, v, c);
      add_path(t, f, 0, -c);
    }
    
    int dis[N], pre[N], incf[N];
    bool vis[N];
    
    bool spfa() {
      memset(dis, 0x3f, sizeof(dis));
      queue<int> q;
      q.push(s), dis[s] = 0, incf[s] = INF, incf[t] = 0;
      while (q.size()) {
        int u = q.front();
        q.pop();
        vis[u] = false;
        for (int i = h[u]; i; i = e[i].nex) {
          const int &v = e[i].t, &w = e[i].v, &c = e[i].c;
          if (!w || dis[v] <= dis[u] + c) continue;
          dis[v] = dis[u] + c, incf[v] = min(w, incf[u]), pre[v] = i;
          if (!vis[v]) q.push(v), vis[v] = true;
        }
      }
      return incf[t];
    }
    
    int maxflow, mincost;
    
    void update() {
      maxflow += incf[t];
      for (int u = t; u != s; u = e[pre[u] ^ 1].t) {
        e[pre[u]].v -= incf[t], e[pre[u] ^ 1].v += incf[t];
        mincost += incf[t] * e[pre[u]].c;
      }
    }
    
    // Call: while(spfa())update();
    ```

??? note "Implementation Based on Dinic's Algorithm"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    #include <queue>
    
    constexpr int N = 5e3 + 5, M = 1e5 + 5;
    constexpr int INF = 0x3f3f3f3f;
    int n, m, tot = 1, lnk[N], cur[N], ter[M], nxt[M], cap[M], cost[M], dis[N], ret;
    bool vis[N];
    
    void add(int u, int v, int w, int c) {
      ter[++tot] = v, nxt[tot] = lnk[u], lnk[u] = tot, cap[tot] = w, cost[tot] = c;
    }
    
    void addedge(int u, int v, int w, int c) { add(u, v, w, c), add(v, u, 0, -c); }
    
    bool spfa(int s, int t) {
      memset(dis, 0x3f, sizeof(dis));
      memcpy(cur, lnk, sizeof(lnk));
      std::queue<int> q;
      q.push(s), dis[s] = 0, vis[s] = true;
      while (!q.empty()) {
        int u = q.front();
        q.pop(), vis[u] = false;
        for (int i = lnk[u]; i; i = nxt[i]) {
          int v = ter[i];
          if (cap[i] && dis[v] > dis[u] + cost[i]) {
            dis[v] = dis[u] + cost[i];
            if (!vis[v]) q.push(v), vis[v] = true;
          }
        }
      }
      return dis[t] != INF;
    }
    
    int dfs(int u, int t, int flow) {
      if (u == t) return flow;
      vis[u] = true;
      int ans = 0;
      for (int &i = cur[u]; i && ans < flow; i = nxt[i]) {
        int v = ter[i];
        if (!vis[v] && cap[i] && dis[v] == dis[u] + cost[i]) {
          int x = dfs(v, t, std::min(cap[i], flow - ans));
          if (x) ret += x * cost[i], cap[i] -= x, cap[i ^ 1] += x, ans += x;
        }
      }
      vis[u] = false;
      return ans;
    }
    
    int mcmf(int s, int t) {
      int ans = 0;
      while (spfa(s, t)) {
        int x;
        while ((x = dfs(s, t, INF))) ans += x;
      }
      return ans;
    }
    
    int main() {
      int s, t;
      scanf("%d%d%d%d", &n, &m, &s, &t);
      while (m--) {
        int u, v, w, c;
        scanf("%d%d%d%d", &u, &v, &w, &c);
        addedge(u, v, w, c);
      }
      int ans = mcmf(s, t);
      printf("%d %d\n", ans, ret);
      return 0;
    }
    ```

### Primal-Dual Algorithm

The time complexity of using Bellman–Ford to solve for the shortest path is $O(nm)$, which is inferior to Dijkstra's algorithm[^note2] on both sparse and dense graphs. However, since there are edges with negative unit costs in the network, Dijkstra's algorithm cannot be used directly.

The idea of the Primal-Dual algorithm is similar to [Johnson's all-pairs shortest paths algorithm](../shortest-path.md#johnsons-all-pairs-shortest-paths-algorithm): potentials are assigned to each vertex to transform the costs of all edges in the network (hereinafter referred to as edge weights) into non-negative values, and then Dijkstra's algorithm is used to find the augmenting path with the minimum unit cost in the network.

First, run the shortest path algorithm once to find the shortest distance from the source to each vertex (which is also the initial potential of that vertex) $h_i$. Next, like in Johnson's algorithm, for an edge from $u$ to $v$ with unit cost $w$, reset its edge weight to $w+h_u-h_v$.

It can be found that after setting potentials in this way, the shortest paths on the new network and those on the original network must correspond. The proof has already been given when introducing Johnson's algorithm and will not be elaborated here.

Unlike regular shortest path problems, the graph's structure changes after each augmentation, and the potentials of each vertex need to be updated in this case.

How to update them? Giving the conclusion first: let the shortest distance from the source to vertex $i$ after augmentation be $d'_i$ (the distance here is obtained after resetting each edge weight), we simply add $d'_i$ to $h_i$. We will prove below that after updating the edge weights in this way, the edge weights of all edges in the graph remain non-negative.

It is easy to find that after one round of augmentation, because some $(i,j)$ edges were on the augmenting path, some $(j,i)$ edges will correspondingly appear in the residual network, and they will definitely satisfy $d'_i+(w(i,j)+h_i-h_j)=d'_j$ (otherwise the $(i,j)$ edge would not have been on the augmenting path). After a minor rearrangement, we can get $w(j,i)+(h_j+d'_j)-(h_i+d'_i)=0$. Therefore, the edge weights of the newly added edges are non-negative.

As for the original edges, before augmentation, $d'_i+(w(i,j)+h_i-h_j) - d'_j \geq 0$, so $w(i,j)+(d'_i+h_i)-(d'_j+h_j) \geq 0$, meaning that using $h_i+d'_i$ as the new potential will not cause the edge weight of $(i,j)$ to become negative.

In summary, after augmentation, all edge weights are non-negative, and Dijkstra's algorithm can be used to correctly find the shortest path on the graph.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    #include <queue>
    constexpr int INF = 0x3f3f3f3f;
    using namespace std;
    
    struct edge {
      int v, f, c, next;
    } e[100005];
    
    struct node {
      int v, e;
    } p[10005];
    
    struct mypair {
      int dis, id;
    
      bool operator<(const mypair& a) const { return dis > a.dis; }
    
      mypair(int d, int x) { dis = d, id = x; }
    };
    
    int head[5005], dis[5005], vis[5005], h[5005];
    int n, m, s, t, cnt = 1, maxf, minc;
    
    void addedge(int u, int v, int f, int c) {
      e[++cnt].v = v;
      e[cnt].f = f;
      e[cnt].c = c;
      e[cnt].next = head[u];
      head[u] = cnt;
    }
    
    bool dijkstra() {
      priority_queue<mypair> q;
      for (int i = 1; i <= n; i++) dis[i] = INF;
      memset(vis, 0, sizeof(vis));
      dis[s] = 0;
      q.push(mypair(0, s));
      while (!q.empty()) {
        int u = q.top().id;
        q.pop();
        if (vis[u]) continue;
        vis[u] = 1;
        for (int i = head[u]; i; i = e[i].next) {
          int v = e[i].v, nc = e[i].c + h[u] - h[v];
          if (e[i].f && dis[v] > dis[u] + nc) {
            dis[v] = dis[u] + nc;
            p[v].v = u;
            p[v].e = i;
            if (!vis[v]) q.push(mypair(dis[v], v));
          }
        }
      }
      return dis[t] != INF;
    }
    
    void spfa() {
      queue<int> q;
      memset(h, 63, sizeof(h));
      h[s] = 0, vis[s] = 1;
      q.push(s);
      while (!q.empty()) {
        int u = q.front();
        q.pop();
        vis[u] = 0;
        for (int i = head[u]; i; i = e[i].next) {
          int v = e[i].v;
          if (e[i].f && h[v] > h[u] + e[i].c) {
            h[v] = h[u] + e[i].c;
            if (!vis[v]) {
              vis[v] = 1;
              q.push(v);
            }
          }
        }
      }
    }
    
    int main() {
      scanf("%d%d%d%d", &n, &m, &s, &t);
      for (int i = 1; i <= m; i++) {
        int u, v, f, c;
        scanf("%d%d%d%d", &u, &v, &f, &c);
        addedge(u, v, f, c);
        addedge(v, u, 0, -c);
      }
      spfa();  // First calculate the initial potential
      while (dijkstra()) {
        int minf = INF;
        for (int i = 1; i <= n; i++) h[i] += dis[i];
        for (int i = t; i != s; i = p[i].v) minf = min(minf, e[p[i].e].f);
        for (int i = t; i != s; i = p[i].v) {
          e[p[i].e].f -= minf;
          e[p[i].e ^ 1].f += minf;
        }
        maxf += minf;
        minc += minf * h[t];
      }
      printf("%d %d\n", maxf, minc);
      return 0;
    }
    ```

## Practice Problems

- [Luogu P3381 [Template] Minimum-Cost Maximum-Flow](https://www.luogu.com.cn/problem/P3381)
- [Luogu P4452 Flight Scheduling](https://www.luogu.com.cn/problem/P4452)
- [SDOI 2009 Morning Jog](https://www.luogu.com.cn/problem/P2153)
- [SCOI 2007 Car Repair](https://www.luogu.com.cn/problem/P2053)
- [HAOI 2010 Ordering](https://www.luogu.com.cn/problem/P2517)
- [NOI 2012 Food Festival](https://loj.ac/problem/2674)

## References and Notes

[^note1]: For the detailed construction method, please refer to [min_25's blog](https://web.archive.org/web/20211009144446/https://min-25.hatenablog.com/entry/2018/03/19/235802).

[^note2]: Using heap optimization on sparse graphs can achieve a time complexity of $O(m \log n)$, while on dense graphs without heap optimization, it can achieve $O(n^2)$.
