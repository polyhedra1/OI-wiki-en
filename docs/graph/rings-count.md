## Counting Simple Cycles

???+ note "[Example 1: Codeforces Beta Round 11 D. A Simple Task](https://codeforces.com/problemset/problem/11/D)"
    Given a simple graph, find the number of simple cycles in the graph. A simple cycle is a cycle with no repeated vertices or edges.
    
    Number of vertices $1\leq n\leq 19$.
    
    ??? note "Solution"
        Consider dynamic programming with bitmask. Let $f(s, i)$ be the number of paths where the set of visited vertices is $s$, the current vertex is $i$, and the starting vertex is the **smallest-indexed vertex** in the set $s$.
        
        For a state $f(s, i)$, iterate over the next vertex $u$. If $u$ is in the set $s$ and is the smallest-indexed vertex (i.e., the start), add $f(s, i)$ to the answer $A$. If $u$ is not in $s$, add $f(s, i)$ to $f(s\cup\{u\}, u)$.
        
        This approach will count 2-cycles (i.e., multiple edges) and each non-2-cycle will be counted twice (because fixing the starting point allows traversing in two directions). Thus, the answer is $\dfrac{A-m}{2}$, where $m$ is the number of edges. The time complexity is $O(2^nm)$.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        using namespace std;
        
        int n, m;
        
        struct Edge {
          int to, nxt;
        } edge[500];
        
        int cntEdge, head[20];
        
        void addEdge(int u, int v) {
          edge[++cntEdge] = {v, head[u]}, head[u] = cntEdge;
        }
        
        long long answer, dp[1 << 19][20];
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n >> m;
          for (int i = 1; i <= m; i++) {
            int u, v;
            cin >> u >> v;
            addEdge(u, v);
            addEdge(v, u);
          }
          for (int i = 1; i <= n; i++) dp[1 << (i - 1)][i] = 1;
          for (int s = 1; s < (1 << n); s++)
            for (int i = 1; i <= n; i++) {
              if (!dp[s][i]) continue;
              for (int j = head[i]; j; j = edge[j].nxt) {
                int u = i, v = edge[j].to;
                if ((s & -s) > (1 << (v - 1))) continue;
                if (s & (1 << (v - 1))) {
                  if ((s & -s) == (1 << (v - 1))) answer += dp[s][u];
                } else
                  dp[s | (1 << (v - 1))][v] += dp[s][u];
              }
            }
          cout << (answer - m) / 2 << '\n';
          return 0;
        }
        ```

## Counting Triangles

A **triangle** is an unordered triple of vertices $(u, v, w)$ in a simple graph $G$ such that there exist edges connecting $(u, v)$, $(v, w)$, and $(w, u)$. The **triangle counting problem** asks for the total number of triangles in the graph.

First, orient all edges. We define the orientation from the vertex with a smaller degree to the vertex with a larger degree; if the degrees are equal, orient from the vertex with a smaller index to the vertex with a larger index. The resulting graph is a Directed Acyclic Graph (DAG).

??? note "Proof that the graph has no cycles"
    By contradiction, suppose there exists a cycle. Then the vertices in the cycle would have strictly increasing degrees, but to form a cycle, all vertices must have equal degrees, and their indices must be distinct, which is a contradiction.
    
    Therefore, the oriented graph contains no cycles.
    
    In fact, one can construct a [partial order](../math/order-theory.md#binary-relations) based on the orientation rules above, so the graph constructed by these rules (which is the [Hasse diagram](../math/order-theory.md#visual-representation-of-posets-hasse-diagrams) of this partial order) must be a DAG.

Iterate over $u$ and the vertices $v$ that $u$ points to, then iterate over $w$ that $v$ points to, and check if $u$ is connected to $w$.

The time complexity of this algorithm is $O(m\sqrt{m})$.

???+ note "Proof of Time Complexity"
    For the orientation part, we traverse all edges, so the time complexity is $O(n+m)$.
    
    For each pair $(v, w)$, the number of $u$ does not exceed the in-degree $d^-(v)$ of $v$.
    
    If $d^-(v)\leq\sqrt{m}$, since there are at most $m$ such pairs $(v, w)$, this part takes $O(m\sqrt{m})$.
    
    If $d^-(v) > \sqrt{m}$, since $v$ points to $w$, we have $d(v) \leq d(w)$, which implies $d(w) > \sqrt{m}$. Since the total number of edges is $m$, the number of such $w$ is at most $2\sqrt{m}$, so the time complexity is $O(m\sqrt{m})$.
    
    The total time complexity is $O(n+m+m\sqrt{m}) = O(m\sqrt{m})$.
    
    In fact, if we orient edges from larger degree to smaller degree, the complexity remains the same; one simply swaps $u$ and $w$, and the proof above still holds.

???+ note "Reference Code ([Luogu P1989 Counting Triangles in Undirected Graphs](https://www.luogu.com.cn/problem/P1989))"
    ```cpp
    #include <iostream>
    using namespace std;

    int n, m, total;
    int deg[200001], u[200001], v[200001];
    bool vis[200001];

    struct Edge {
      int to, nxt;
    } edge[200001];

    int cntEdge, head[100001];

    void addEdge(int u, int v) {
      edge[++cntEdge] = {v, head[u]}, head[u] = cntEdge;
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m;
      for (int i = 1; i <= m; i++) cin >> u[i] >> v[i], deg[u[i]]++, deg[v[i]]++;
      for (int i = 1; i <= m; i++) {
        if ((deg[u[i]] == deg[v[i]] && u[i] > v[i]) || deg[u[i]] < deg[v[i]])
          swap(u[i], v[i]);
        addEdge(u[i], v[i]);
      }
      for (int u = 1; u <= n; u++) {
        for (int i = head[u]; i; i = edge[i].nxt) vis[edge[i].to] = true;
        for (int i = head[u]; i; i = edge[i].nxt) {
          int v = edge[i].to;
          for (int j = head[v]; j; j = edge[j].nxt) {
            int w = edge[j].to;
            if (vis[w]) total++;
          }
        }
        for (int i = head[u]; i; i = edge[i].nxt) vis[edge[i].to] = false;
      }
      cout << total << '\n';
      return 0;
    }
    ```

### Example 2

???+ note "[HDU 6184 Counting Stars](https://acm.hdu.edu.cn/showproblem.php?pid=6184)"
    Given an undirected graph with $n$ vertices and $m$ edges, find the number of occurrences of the following shape:
    
    ![](./images/rings-count1.svg)
    
    $2\leq n\leq 10^5$, $1\leq m\leq\min\left\{2\times 10^5,\ \dfrac{n(n-1)}{2}\right\}$.
    
    ??? note "Solution"
        This shape is formed by two triangles sharing a common edge. We first perform triangle counting to calculate the number of triangles each edge belongs to. Then, iterate over the shared edge; if an edge is part of $x$ triangles, its contribution to the answer is $\dbinom{x}{2}$.
        
        Time complexity is $O(m\sqrt{m})$.
    
    ??? note "Reference Code"
        ```cpp
        #include <cstring>
        #include <iostream>
        using namespace std;
        
        int n, m, total;
        int deg[200001], u[200001], v[200001];
        int edgeId[200001], cnt[200001];
        
        struct Edge {
          int to, nxt;
        } edge[200001];
        
        int cntEdge, head[100001];
        
        void addEdge(int u, int v) {
          edge[++cntEdge] = {v, head[u]}, head[u] = cntEdge;
        }
        
        int main() {
          while (cin >> n >> m) {
            cntEdge = total = 0;
            memset(deg, 0, sizeof deg);
            memset(head, 0, sizeof head);
            for (int i = 1; i <= m; i++) cin >> u[i] >> v[i], deg[u[i]]++, deg[v[i]]++;
            for (int i = 1; i <= m; i++) {
              if ((deg[u[i]] == deg[v[i]] && u[i] > v[i]) || deg[u[i]] < deg[v[i]])
                swap(u[i], v[i]);
              addEdge(u[i], v[i]);
            }
        
            for (int u = 1; u <= n; u++) {
              for (int i = head[u]; i; i = edge[i].nxt) edgeId[edge[i].to] = i;
              for (int i = head[u]; i; i = edge[i].nxt) {
                int v = edge[i].to;
                for (int j = head[v]; j; j = edge[j].nxt) {
                  int w = edge[j].to;
                  if (edgeId[w]) cnt[i]++, cnt[j]++, cnt[edgeId[w]]++;
                }
              }
              for (int i = head[u]; i; i = edge[i].nxt) edgeId[edge[i].to] = 0;
            }
            for (int i = 1; i <= m; i++) total += cnt[i] * (cnt[i] - 1) / 2, cnt[i] = 0;
            cout << total << '\n';
          }
          return 0;
        }
        ```

## Counting Quadrilaterals

Similarly, a **quadrilateral** refers to four vertices $a, b, c, d$ such that $(a, b)$, $(b, c)$, $(c, d)$, and $(d, a)$ are all connected by edges.

Consider sorting the vertices first: vertices with smaller degrees come first, and those with larger degrees come later.

Consider iterating over the vertex $a$ that appears latest in the sorted order. For every vertex $c$ that appears earlier than $a$, calculate how many vertices $b$ (that appear earlier than $a$) satisfy the condition that edges $(a, b)$ and $(b, c)$ exist. Then, any two such $b$ vertices can form a quadrilateral with $a$ and $c$. The number of such $b$ can be found by traversing the neighbors of $b$ and $c$.

Note that the complexity of this enumeration is essentially equivalent to triangle counting, so the time complexity is also $O(m\sqrt{m})$ (assuming $n$ and $m$ are of the same order).

It is worth noting that $(a, b, c, d)$ and $(a, c, b, d)$ can be two different quadrilaterals.

Additionally, vertices with the same degree will have different rankings, and one must be careful to ensure $a \neq c$.

???+ note "Reference Code ([LibreOJ P191 Counting Quadrilaterals in Undirected Graphs](https://loj.ac/p/191))"
    ```cpp
    #include <iostream>
    #include <vector>
    using namespace std;

    int n, m, deg[100001], cnt[100001];
    vector<int> E[100001], E1[100001];

    long long total;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m;
      for (int i = 1; i <= m; i++) {
        int u, v;
        cin >> u >> v;
        E[u].push_back(v);
        E[v].push_back(u);
        deg[u]++, deg[v]++;
      }
      for (int u = 1; u <= n; u++)
        for (int v : E[u])
          if (deg[u] > deg[v] || (deg[u] == deg[v] && u > v)) E1[u].push_back(v);
      for (int a = 1; a <= n; a++) {
        for (int b : E1[a])
          for (int c : E[b]) {
            if (deg[a] < deg[c] || (deg[a] == deg[c] && a <= c)) continue;
            total += cnt[c]++;
          }
        for (int b : E1[a])
          for (int c : E[b]) cnt[c] = 0;
      }
      cout << total << '\n';
      return 0;
    }
    ```

### Example 3

???+ note "[Gym 102028L Connected Subgraphs](https://codeforces.com/gym/102028/problem/L)"
    Given an undirected graph with $n$ vertices and $m$ edges, find the number of connected induced subgraphs with exactly four edges.
    
    $4\leq n\leq 10^5$, $4\leq m\leq 2\times 10^5$.
    
    ??? note "Solution"
        The cases can be easily divided into five types: a star graph, a quadrilateral, a triangle with an extra edge attached to one vertex, a chain of four vertices with an extra edge attached to one of the middle vertices, and a chain of five vertices.
        
        For the star graph, simply iterate over the degree of the center vertex and use combinations. For the quadrilateral, use the algorithm described above. For the triangle part, iterate over each triangle $(u, v, w)$; the contribution to the answer is $[d(u)-2] + [d(v)-2] + [d(w)-2]$.
        
        Now consider the fourth case. Iterate over a vertex $x$ with degree 2, and then iterate over an adjacent vertex $y$ that acts as the vertex with degree 3. The contribution is $[d(x)-1] \cdot \dbinom{d(y)-1}{2}$. However, note that the neighbors of $y$ might overlap with the neighbors of $x$, in which case the shape is equivalent to the third case. Since each instance of the third case is counted twice (because there are two vertices of degree 3), we should subtract twice the count of the third case.
        
        For the last case, iterate over the middle vertex $x$. The contribution is:
        
        $$
        \sum_{y\in son_x}\sum_{z\in son_x}[d(y)-1]\cdot[d(z)-1].
        $$
        
        Similarly, there is overcounting. Let the neighbors of $y$ be $s$ and the neighbors of $z$ be $t$. After analysis, the overcounted cases are:
        
        1. $y$ coincides with $t$, but $s$ does not coincide with $z$: equivalent to the third case.
        2. $s$ coincides with $z$, but $y$ does not coincide with $t$: equivalent to the third case.
        3. Both $y$ coincides with $t$ and $s$ coincides with $z$: equivalent to a triangle.
        4. $s$ coincides with $t$: equivalent to a quadrilateral (the second case).
        
        Considering that in the third case, the two vertices of degree 2 acting as $x$ correspond exactly to cases 1 and 2 above, we subtract twice the count of the third case. For a triangle, all three vertices can act as $x$, so it is overcounted 3 times. Similarly, a quadrilateral is overcounted 4 times.
        
        Thus, we have the algorithm for all cases, with a time complexity of $O(n + m\sqrt{m})$.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        #include <vector>
        using namespace std;
        constexpr int mod = 1000000007;
        
        constexpr long long power(long long a, long long n = mod - 2) {
          long long res = 1;
          while (n) {
            if (n & 1) res = res * a % mod;
            a = a * a % mod;
            n >>= 1;
          }
          return res;
        }
        
        constexpr long long power24 = power(24), power2 = power(2);
        
        int n, m;
        vector<int> E[100001], E1[100001], E2[100001];
        bool vis[100001];
        int cnt1[100001], cnt2[100001];
        
        long long solve1();
        long long solve2();
        long long solve3();
        long long solve4();
        long long solve5();
        long long ans[6];
        
        long long solve1() {
          if (ans[1] != -1) return ans[1];
          ans[1] = 0;
          for (int i = 1; i <= n; i++) {
            int x = E[i].size();
            ans[1] +=
                1ll * x * (x - 1) % mod * (x - 2) % mod * (x - 3) % mod * power24 % mod;
          }
          return ans[1] %= mod;
        }
        
        long long solve2() {
          if (ans[2] != -1) return ans[2];
          ans[2] = 0;
          for (int i = 1; i <= n; i++) {
            for (int j : E1[i])
              for (int k : E1[j]) cnt1[k]++;
            for (int j : E2[i])
              for (int k : E1[j])
                if (k != i) cnt2[k]++;
            for (int j : E1[i])
              for (int k : E1[j])
                ans[2] +=
                    (1ll * cnt1[k] * (cnt1[k] - 1) / 2 + 1ll * cnt1[k] * cnt2[k]) % mod,
                    cnt1[k] = 0;
            for (int j : E2[i])
              for (int k : E1[j])
                if (k != i)
                  ans[2] += 1ll * cnt2[k] * (cnt2[k] - 1) / 2 % mod * power2 % mod,
                      cnt2[k] = 0;
          }
          return ans[2];
        }
        
        long long solve3() {
          if (ans[3] != -1) return ans[3];
          ans[0] = ans[3] = 0;
          for (int i = 1; i <= n; i++) {
            for (int j : E1[i]) vis[j] = true;
            for (int j : E1[i])
              for (int k : E1[j])
                if (vis[k])
                  ans[3] =
                      (1ll * ans[3] + E[i].size() + E[j].size() + E[k].size() - 6) %
                      mod,
                  ans[0]++;
            for (int j : E1[i]) vis[j] = false;
          }
          return ans[3];
        }
        
        long long solve4() {
          if (ans[4] != -1) return ans[4];
          ans[4] = 0;
          for (int i = 1; i <= n; i++)
            for (int j : E[i])
              (ans[4] += 1ll * (E[j].size() - 1) * (E[j].size() - 2) / 2 *
                         (E[i].size() - 1) % mod) %= mod;
          return ans[4] = (ans[4] - 2 * solve3()) % mod;
        }
        
        long long solve5() {
          if (ans[5] != -1) return ans[5];
          ans[5] = 0;
          for (int i = 1; i <= n; i++) {
            long long sum = 0;
            for (int j : E[i]) {
              ans[5] += sum * (E[j].size() - 1) % mod;
              sum += E[j].size() - 1;
            }
          }
          solve3();
          return ans[5] =
                     (ans[5] % mod - 2 * solve3() - 4 * solve2() - 3 * ans[0]) % mod;
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          int T;
          cin >> T;
          while (T--) {
            ans[5] = ans[1] = ans[2] = ans[4] = ans[3] = -1;
            cin >> n >> m;
            for (int i = 1; i <= n; i++) E[i].clear(), E1[i].clear(), E2[i].clear();
            while (m--) {
              int x, y;
              cin >> x >> y;
              E[x].push_back(y), E[y].push_back(x);
            }
            for (int i = 1; i <= n; i++)
              for (int j : E[i]) {
                if (make_pair(E[i].size(), i) < make_pair(E[j].size(), j))
                  E1[i].push_back(j);
                else
                  E2[i].push_back(j);
              }
            cout << ((solve5() + solve1() + solve2() + solve4() + solve3()) % mod +
                     mod) %
                        mod
                 << '\n';
          }
          return 0;
        }
        ```

## Practice Problems

[Luogu P3547 [POI2013] CEN-Price List](https://www.luogu.com.cn/problem/P3547)

[CodeForces 985G Team Players](https://codeforces.com/contest/985/problem/G) (Inclusion-Exclusion Principle)
