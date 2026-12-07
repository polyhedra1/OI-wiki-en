When problems appear in forms such as "Given $n$ integers, find how many other integers can be formed by combining these $n$ integers (where each of the $n$ integers can be chosen multiple times)", "Given $n$ integers, find the smallest (or largest) integer that cannot be formed by combining these $n$ integers", or "What is the minimum number of combinations needed to form a number with remainder $p$ modulo $K$", the method of **shortest path with congruence** (congruence shortest path) can be applied.

Congruence shortest path uses congruence to construct states, which achieves the purpose of optimizing space complexity.

By analogy with [Difference Constraints](./diff-constraints.md), these states constructed using congruence can be regarded as vertices in a single-source shortest path problem. The state transition in congruence shortest path usually looks like $f(i+y) = f(i) + y$, which is similar to $f(v) = f(u) + \text{edge}(u,v)$ in single-source shortest path.

## Example Problems

### Example 1

???+ note "[Luogu P3403 Jumping Machine](https://www.luogu.com.cn/problem/P3403)"
    Problem description: Given $x, y, z, h$, for $k \in [1, h]$, how many $k$ satisfy $ax + by + cz + 1 = k$ for some non-negative integers $a, b, c$. ($0 \le a, b, c$, $1 \le x, y, z \le 10^5$, $h \le 2^{63}-1$)

Without loss of generality, assume $x < y < z$.

Let $d_i$ be the minimum floor $p$ reachable using only **Operation 2** and **Operation 3** such that $p \bmod x = i$. In other words, $d_i$ is the smallest number congruent to $i$ modulo $x$ that can be obtained after applying **Operation 2** and **Operation 3**, which is used to count how many numbers in this congruence class satisfy the condition.

We can derive two state transitions:

-   $i \xrightarrow{y} (i+y) \bmod x$

-   $i \xrightarrow{z} (i+z) \bmod x$

Note that we typically choose the smallest number among $a_i$ to take modulo with, which is $x$ here. This minimizes the space complexity (the least residue system).

This is equivalent to performing the edge-building operations in a shortest path problem:

`add(i, (i+y) % x, y)`

`add(i, (i+z) % x, z)`

Next, we just need to compute $d_0, d_1, d_2, \dots, d_{x-1}$, which can be done by running a single-source shortest path algorithm.

??? example "Implementation Based on Shortest Path"
    ```cpp
    #include <iostream>
    #include <queue>

    using namespace std;
    using ll = long long;
    constexpr int MAXN = 100010;
    constexpr ll linf = (1ull << 63) - 1;

    ll h, x, y, z;
    ll head[MAXN << 1], tot;
    ll dis[MAXN], vis[MAXN];
    queue<int> q;

    struct edge {
      ll to, next, w;
    } e[MAXN << 1];

    void add(ll u, ll v, ll w) {
      e[++tot] = edge{v, head[u], w};
      head[u] = tot;
    }

    void spfa() {  // SPFA algorithm, refer to shortest path section
      dis[0] = 0;
      vis[0] = 1;
      q.push(0);
      while (!q.empty()) {
        int u = q.front();
        q.pop();
        vis[u] = 0;
        for (int i = head[u]; i; i = e[i].next) {
          int v = e[i].to, w = e[i].w;
          if (dis[v] > dis[u] + w) {
            dis[v] = dis[u] + w;
            if (!vis[v]) {
              q.push(v);
              vis[v] = 1;
            }
          }
        }
      }
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> h;
      cin >> x >> y >> z;
      if (x == 1 || y == 1 || z == 1) {
        cout << h << '\n';
        return 0;
      }
      --h;
      for (int i = 0; i < x; i++) {
        add(i, (i + z) % x, z);
        add(i, (i + y) % x, y);
        dis[i] = linf;
      }
      spfa();
      ll ans = 0;
      for (int i = 0; i < x; i++) {
        if (h >= dis[i]) ans += (h - dis[i]) / x + 1;
      }
      cout << ans << '\n';
      return 0;
    }
    ```

Actually, it is not necessary to use a conventional shortest path algorithm because there are two special properties:

First, there are only two edge weights, and for any path, due to the commutativity of addition, the order in which the two types of edge weights are traversed does not affect the result. Therefore, we can consider running the relaxation twice, each time building edges of only one weight class.

Second, for a graph with only one type of edge weight, every vertex $u$ has an in-degree (coming from $(u-y) \bmod x$) and an out-degree (pointing to $(u+y) \bmod x$). Thus, the entire graph must consist of several cycles. Moreover, it can be proven that there are a total of $\gcd(x,y)$ cycles of equal length.

???+ note "Proof"
    Let $d = \gcd(x,y)$, $x = da$, $y = db$, and $\gcd(a,b) = 1$.
    
    Consider starting from $u$ and walking $k$ steps to reach $(u+ky) \bmod x$. If it forms a cycle, then $ky \equiv 0 \pmod x$, which means $kb \equiv 0 \pmod a$.
    
    Since $\gcd(a,b) = 1$, the minimum $k = a$. That is, the cycle length is $a = \dfrac{x}{d}$. Since we can start from any vertex, all possible cycles have the same length, and the number of cycles is $d$.

Furthermore, since edge weights are positive, after walking around a cycle twice, no further relaxation can occur. We can simply loop and update once. This processing avoids being limited by the time complexity of general shortest paths and achieves $O(x)$.

Similar to the difference constraints problem, if $\{a_1, a_2, \dots, a_n\}$ is a set of solutions, then $\{a_1+d, a_2+d, \dots, a_n+d\}$ is also a set of solutions. Therefore, in this problem, we set $i=1$ as the source vertex. At this point, the distance at the source vertex $dis_{1} = 1$ is the minimum within the known range, so the resulting solution is also a minimal solution.

The answer is given by:

$$
\sum_{i=0}^{x-1}\left(\frac{h-d_i}{x} + 1\right)
$$

The addition of 1 is because the floor $d_i$ itself is also counted.

In the code implementation, note that the range of $h$ is $h \le 2^{63}-1$, so before solving the shortest path, the initial values of $d_i$ should be set to at least $2^{63}$, which exceeds the maximum value of `long long` in C++. Therefore, you can use `unsigned long long`, or first decrement $h$ by $1$ ($h \gets h - 1$) and set the minimum floor to level $0$, with the rest of the code remaining unchanged.

??? example "Implementation Based on Cycle Optimization"
    ```cpp
    #include <algorithm>
    #include <climits>
    #include <cstring>
    #include <iostream>
    #include <vector>

    using ll = long long;

    constexpr int maxn = 1e5 + 100;

    ll d[maxn];
    bool vis[maxn];
    ll ans;

    int gcd(int a, int b) { return b ? gcd(b, a % b) : a; }

    void upd(int step, int M) {
      int D = gcd(step, M);
      int len = M / D;

      for (int st = 0; st < D; st++) {
        if (vis[st]) continue;
        std::vector<int> v;
        int u = st;
        for (int i = 0; i < len; i++) {
          v.push_back(u);
          vis[u] = true;
          u = (u + step) % M;
        }
        for (int r = 0; r < 2; r++) {
          for (int i = 0; i < len; i++) {
            int las = v[i];
            int now = v[(i + 1) % len];
            if (d[las] != LLONG_MAX) {
              // If d[las] is LLONG_MAX, d[las]+step will overflow, requiring special handling
              d[now] = std::min(d[now], d[las] + step);
            }
          }
        }
      }
    }

    int main() {
      ll h;
      std::cin >> h;
      int x[3];
      for (int i = 0; i < 3; i++) {
        std::cin >> x[i];
      }
      std::sort(x, x + 3);
      int M = x[0];

      for (int i = 0; i < M; i++) {
        d[i] = LLONG_MAX;
        // In this problem h reaches the upper bound of ll, so if using ll, the initial value must be set to LLONG_MAX
      }
      d[0] = 0;

      upd(x[1], M);
      memset(vis, 0, sizeof(vis));
      upd(x[2], M);

      ll H = h - 1;
      ans = 0;
      for (int i = 0; i < M; i++) {
        if (d[i] <= H && d[i] != LLONG_MAX) {
          ans += (H - d[i]) / M + 1;
        }
      }
      printf("%lld\n", ans);
      return 0;
    }
    ```

### Example 2

???+ note "[ARC084B Small Multiple](https://atcoder.jp/contests/arc084/tasks/arc084_b)"
    Problem description: Given $n$, find the minimum digit sum among all multiples of $n$. ($1 \le n \le 10^5$)

This problem can be solved in $O(n\log^2 n)$ time by using cyclic convolution to optimize the complete knapsack problem, but we want a linear-time algorithm.

Observing that any positive integer can be obtained starting from $1$ by a sequence of multiplying by $10$ and adding $1$, and the number of addition operations equals the digit sum of this number, this suggests using shortest path.

For all $0 \le k \le n-1$, add a directed edge from $k$ to $10k$ with weight $0$, and an edge from $k$ to $k+1$ with weight $1$. (All vertex indices are taken modulo $n$.)

Each multiple of $n$ corresponds to a path from vertex $1$ to vertex $0$ in this graph. Finding the shortest path from $1$ to $0$ gives the answer. Some paths might be invalid (such as consecutively traversing $10$ edges of weight $1$), but the answers produced by these paths are guaranteed not to be optimal and will not affect the final correct answer.

Time complexity: $O(n)$.

## Practice Problems

[Luogu P3403 Jumping Machine](https://www.luogu.com.cn/problem/P3403)

[Luogu P2662 Cattle Farm Fences](https://www.luogu.com.cn/problem/P2662)

[\[National Training Team\] Momo's Equation](https://www.luogu.com.cn/problem/P2371)

[\"NOIP2018\" Currency System](https://loj.ac/problem/2951)

[AGC057D - Sum Avoidance](https://atcoder.jp/contests/agc057/tasks/agc057_d)

[\"THUPC 2023 Preliminaries\" Knapsack](https://loj.ac/p/6872)
