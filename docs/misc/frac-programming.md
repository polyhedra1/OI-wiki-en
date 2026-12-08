author: greyqz, Ir1d, hsfzLZH1, huaruoji, banglee13

Dinkelbach's algorithm is used to find the extreme values of a fractional objective function. Formally, given $a_i$ and $b_i$, we want to find a set of $w_i\in\{0,1\}$ to minimize or maximize

$$
\displaystyle\frac{\sum\limits_{i=1}^na_i\times w_i}{\sum\limits_{i=1}^nb_i\times w_i}
$$

In layman's terms, problems of this type are analogous to: each item has two weights $a$ and $b$, and we need to select a subset of items to minimize or maximize $\displaystyle\frac{\sum a}{\sum b}$.

Generally, fractional programming problems also come with special constraints, such as "the denominator must be at least $W$."

## Solution

### Binary Search

The general approach to fractional programming problems is binary search on the answer. Assuming the current binary-searched answer is $\textit{mid}$, a valid set of $\{w_i\}$ will make the value greater than or equal to $\textit{mid}$. Setting up an inequality based on this condition and rearranging it gives:

$$
\displaystyle
\begin{aligned}
&\frac{\sum a_i\times w_i}{\sum b_i\times w_i}\ge mid\\
\Longrightarrow&\sum a_i\times w_i-mid\times \sum b_i\cdot w_i\ge 0\\
\Longrightarrow&\sum w_i\times(a_i-mid\times b_i)\ge 0
\end{aligned}
$$

Thus, we only need to find the maximum value of the expression on the left-hand side of the inequality. If the maximum value is greater than or equal to $0$, then $\textit{mid}$ is feasible; otherwise, it is infeasible. The primary difficulty in fractional programming lies in how to find the maximum or minimum value of $\displaystyle \sum w_i\times(a_i-mid\times b_i)$.

### Dinkelbach's Algorithm

The general idea of Dinkelbach's algorithm [^note1] is to use the answer from the previous round as the new $L$ (or value to update with) for input, iterating continuously until the answer converges.

## Example Problems

???+ example "[LOJ 149 01 Fractional Programming](https://loj.ac/p/149)"
    There are $n$ items, each with two weights $a$ and $b$. Find a set of $w_i\in\{0,1\}$ such that there are exactly $k$ ones in $w_i$, maximizing the value of $\displaystyle\frac{\sum a_i\times w_i}{\sum b_i\times w_i}$.
    
    ??? note "Solution"
        Treat $a_i-mid\times b_i$ as the weight of the $i$-th item, and greedily pick the items with the top $k$ largest weights. If the sum of weights is greater than or equal to $0$, it is feasible; otherwise, it is infeasible.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <cstdio>
        #include <functional>
        using namespace std;
        
        constexpr int N = 100000 + 10;
        constexpr double eps = 1e-6;
        
        int n, k;
        int a[N], b[N];
        double c[N];
        
        bool check(double mid) {
          double s = 0;
          for (int i = 1; i <= n; i++) c[i] = a[i] - b[i] * mid;
          // Sort weights in descending order
          sort(c + 1, c + n + 1, greater<double>());
          for (int i = 1; i <= k; ++i)  // Select the top k items
            s += c[i];
          return s >= 0;
        }
        
        int main() {
          scanf("%d %d", &n, &k);
          for (int i = 1; i <= n; ++i) scanf("%d", &a[i]);
          for (int i = 1; i <= n; ++i) scanf("%d", &b[i]);
          double L = 0, R = 1;
          while (R - L > eps) {
            double mid = (L + R) / 2;
            if (check(mid))  // mid is feasible, the answer is greater than mid
              L = mid;
            else  // mid is not feasible, the answer is smaller than mid
              R = mid;
          }
          printf("%.6lf\n", L);
          return 0;
        }
        ```

???+ example "[Luogu 4377 Talent Show G](https://www.luogu.com.cn/problem/P4377)"
    There are $n$ items, each with two weights $a$ and $b$.
    
    You need to determine a set of $w_i\in\{0,1\}$ to maximize $\displaystyle\frac{\sum w_i\times a_i}{\sum w_i\times b_i}$.
    
    With the constraint that $\displaystyle\sum w_i\times b_i \geq W$.
    
    ??? note "Solution"
        This problem introduces an additional constraint that the denominator must be at least $W$, so the greedy algorithm from the previous problem can no longer be used.
        
        We can consider 0-1 Knapsack DP. Treat $b_i$ as the weight of the $i$-th item and $a_i-mid\times b_i$ as the value of the $i$-th item, which transforms the problem into a knapsack problem. Then $dp[n][W]$ will be the maximum value.
        
        During the DP process, the total weight of the items may exceed $W$, in which case it can simply be treated as $W$.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <cstdio>
        using namespace std;
        
        constexpr int MAXN = 250 + 10;
        constexpr int MAXW = 1000 + 10;
        constexpr double eps = 1e-6;
        
        int n, W;
        int w[MAXN], t[MAXN];
        double f[MAXW];
        
        bool check(double mid) {
          double s = 0;
          for (int i = 1; i <= W; i++) f[i] = -1e9;
          for (int i = 1; i <= n; i++)
            for (int j = W; j >= 0; j--) {
              int k = min(W, j + w[i]);
              f[k] = max(f[k], f[j] + t[i] - mid * w[i]);
            }
          return f[W] >= 0;
        }
        
        int main() {
          scanf("%d %d", &n, &W);
          double L = 0, R = 0;
          for (int i = 1; i <= n; ++i) {
            scanf("%d %d", &w[i], &t[i]);
            R += t[i];
          }
          while (R - L > eps) {
            double mid = (L + R) / 2;
            if (check(mid))
              L = mid;
            else
              R = mid;
          }
          printf("%d\n", (int)(L * 1000));
          return 0;
        }
        ```

???+ example "[POJ 2728 Desert King](http://poj.org/problem?id=2728)"
    Each edge has two weights $a_i$ and $b_i$. Find a spanning tree $T$ to minimize $\displaystyle\frac{\sum_{e\in T}a_e}{\sum_{e\in T}b_e}$.
    
    ??? note "Solution"
        Treat $a_i-mid\times b_i$ as the weight of each edge, then the Minimum Spanning Tree corresponds to minimizing this sum. In this problem, we need to find a Minimum Spanning Tree in a complete graph, which should be solved using Prim's algorithm.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <cmath>
        #include <cstdio>
        using namespace std;
        
        const int N = 1000 + 10;
        const double eps = 1e-5;
        
        int n;
        double d[N][N], c[N][N], dis[N];
        int x[N], y[N], z[N];
        bool vis[N];
        
        bool ok(double m) {
          double ans = 0;
          for (int i = 1; i <= n; i++) vis[i] = false;
          dis[1] = 0;
          for (int i = 2; i <= n; i++) dis[i] = 1e18;
          for (int i = 1; i <= n; i++) {
            double mn = 1e18;
            int pt = -1;
            for (int j = 1; j <= n; j++)
              if (!vis[j] && mn > dis[j]) {
                pt = j;
                mn = dis[j];
              }
            if (!~pt) break;
            vis[pt] = true;
            ans += mn;
            for (int j = 1; j <= n; j++)
              if (j != pt) dis[j] = min(dis[j], c[pt][j] - m * d[pt][j]);
          }
          return ans >= 0;
        }
        
        int main() {
          while (scanf("%d", &n) == 1) {
            if (n == 0) break;
            for (int i = 1; i <= n; i++) scanf("%d %d %d", &x[i], &y[i], &z[i]);
            for (int i = 1; i <= n; i++)
              for (int j = i + 1; j <= n; j++) {
                d[i][j] = d[j][i] =
                    sqrt((x[i] - x[j]) * (x[i] - x[j]) + (y[i] - y[j]) * (y[i] - y[j]));
                c[i][j] = c[j][i] = abs(z[i] - z[j]);
              }
            double l = 0, r = 10000000;
            while (r - l > eps) {
              double m = (l + r) / 2;
              if (ok(m))
                l = m;
              else
                r = m;
            }
            printf("%.3f\n", l);
          }
          return 0;
        }
        ```

???+ example "[HNOI 2009 Minimal Circle](https://www.luogu.com.cn/problem/P3199)"
    Each edge has an edge weight $w$. Find a cycle $C$ to minimize $\displaystyle\frac{\sum_{e\in C}w}{|C|}$.
    
    ??? note "Solution"
        Treat $w-mid$ as the edge weight, then the cycle with the minimum total weight will be the minimum value.
        
        Since we only need to determine whether the minimum value is less than $0$, we only need to check if there is a negative cycle in the graph.
        
        Additionally, there is an $O(nm)$ algorithm for this problem. If you are interested, you can read [this article](https://www.cnblogs.com/y-clever/p/7043553.html) (in Chinese).
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <cstdio>
        #include <tuple>
        #include <vector>
        using namespace std;
        
        constexpr int N = 3000 + 10;
        constexpr double eps = 1e-9;
        
        int n, m;
        double dis[N];
        vector<pair<int, double>> g[N];
        
        bool check(double mid) {  // Return true if there is a negative cycle
          bool flag = false;
          dis[0] = 0;
          for (int i = 1; i <= n; ++i) dis[i] = 1e9;
          for (int t = 1; t <= n; ++t) {
            flag = false;
            for (int u = 0; u <= n; ++u)
              for (auto vw : g[u]) {
                int v;
                double w;
                tie(v, w) = vw;
                if (dis[v] > dis[u] + w - mid) {
                  dis[v] = dis[u] + w - mid;
                  flag = true;
                }
              }
            if (!flag) break;
          }
          return flag;
        }
        
        int main() {
          scanf("%d %d", &n, &m);
          for (int i = 1; i <= m; ++i) {
            int u, v;
            double w;
            scanf("%d %d %lf", &u, &v, &w);
            g[u].push_back({v, w});
          }
          for (int i = 1; i <= n; i++) g[0].push_back({i, 0});
          double L = -1e7, R = 1e7;
          while (R - L > eps) {
            double mid = (L + R) / 2;
            if (check(mid))
              R = mid;
            else
              L = mid;
          }
          printf("%.8lf\n", L);
          return 0;
        }
        ```

## Practice Problems

-   [JSOI 2016 Best Group](https://loj.ac/problem/2071)
-   [SDOI 2017 Freshman Prom](https://loj.ac/problem/2003)
-   [UVa 1389 Hard Life](https://onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=24&page=show_problem&problem=4135)
-   [Luogu P2868 [USACO07DEC] Sightseeing Cows G](https://www.luogu.com.cn/problem/P2868)
-   [AtCoder Beginner Contest 324 F - Beautiful Path](https://atcoder.jp/contests/abc324/tasks/abc324_f)

## References and Notes

[^note1]: [Dinkelbach, Werner. "On nonlinear fractional programming." Management science 13.7 (1967): 492-498.](https://doi.org/10.1287/mnsc.13.7.492)
