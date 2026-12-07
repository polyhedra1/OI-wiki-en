The longest simple path between any two nodes in a tree is called the "diameter" of the tree.

Prerequisite knowledge: [Tree Basics](./tree-basic.md).

## Introduction

Obviously, a tree can have multiple diameters, and their lengths are all equal.

The diameter of a tree can be found in $O(n)$ time using either two Depth-First Searches (DFS) or Tree DP.

## Two DFS

First, perform the first DFS from an arbitrary node $y$ to reach the node farthest from it, denoted as $z$. Then, perform a second DFS starting from $z$ to reach the node farthest from $z$, denoted as $z'$. Then $\delta(z,z')$ is the diameter of the tree.

Obviously, if the node $z$ reached by the first DFS is one endpoint of the diameter, then the node $z'$ reached by the second DFS must be the other endpoint of the diameter. We only need to prove that $z$ is guaranteed to be an endpoint of the diameter under any circumstances.

Theorem: In a tree, starting a DFS from any node $y$, the node $z$ reached that is farthest from $y$ must be an endpoint of the diameter.

???+ note "Proof"
    We use proof by contradiction. Let the starting node be $y$. Suppose the true diameter is $\delta(s,t)$, and the node $z$ reached by the first DFS from $y$ (which is farthest from $y$) is neither $t$ nor $s$. There are three cases:
    
    -   If $y$ is on $\delta(s,t)$:
    
    ![y lies on path s-t](./images/tree-diameter1.svg)
    
    We have $\delta(y,z) > \delta(y,t) \Longrightarrow \delta(x,z) > \delta(x,t) \Longrightarrow \delta(s,z) > \delta(s,t)$, which contradicts the fact that $\delta(s,t)$ is the longest simple path between any two nodes in the tree.
    
    -   If $y$ is not on $\delta(s,t)$, and the path $\delta(y,z)$ shares a common subpath with $\delta(s,t)$:
    
    ![y is not on s-t; y-z overlaps with s-t](./images/tree-diameter2.svg)
    
    We have $\delta(y,z) > \delta(y,t) \Longrightarrow \delta(x,z) > \delta(x,t) \Longrightarrow \delta(s,z) > \delta(s,t)$, which contradicts the fact that $\delta(s,t)$ is the longest simple path between any two nodes in the tree.
    
    -   If $y$ is not on $\delta(s,t)$, and the path $\delta(y,z)$ does not share any common subpath with $\delta(s,t)$:
    
    ![y is not on s-t; y-z does not overlap with s-t](./images/tree-diameter3.svg)
    
    We have $\delta(y,z) > \delta(y,t) \Longrightarrow \delta(x',z) > \delta(x',t) \Longrightarrow \delta(x,z) > \delta(x,t) \Longrightarrow \delta(s,z) > \delta(s,t)$, which contradicts the fact that $\delta(s,t)$ is the longest simple path between any two nodes in the tree.
    
    In summary, the assumption leads to a contradiction in all three cases, so the original theorem holds.

???+ warning "Negative Edge Weights"
    The above proof relies on the premise that all path lengths are non-negative. If there are edges with negative weights in the tree, the above proof no longer holds. Therefore, if negative edge weights exist, two DFS cannot be used to find the diameter.

If you need to find all nodes on a diameter, you can record the predecessor of each node during the second DFS. Then you can traverse all nodes along the diameter starting from one endpoint.

## Tree DP

### Method 1

We root the tree at node $1$ and record the length of the longest downward path $d_1$ and the second longest downward path $d_2$ (which shares no common edges with the longest path) that can extend from each node as the root of its subtree. Then the diameter is the maximum value of $d_1 + d_2$ taken over all nodes.

Tree DP can find the diameter of a tree even when negative edge weights exist.

If you need to find all nodes on a diameter, you can record the child nodes corresponding to the longest and second longest paths that can extend downward from each node during the DP process (with definitions the same as above). While computing $d$, record the corresponding node $u$ such that $d = d_1[u] + d_2[u]$. Then, by following the child nodes corresponding to the longest and second longest paths starting from $u$ in each direction (for an unrooted tree, although root $1$ is designated here, we still need to record the jump direction for each point; for a rooted tree, we simply jump downwards), we can traverse all nodes on the diameter.

### Method 2

Here we present a Tree DP method that uses only a single array.

We define $dp[u]$ as the length of the longest path starting from $u$ within the subtree rooted at $u$. Then the transition equation is easily derived: $dp[u] = \max(dp[u], dp[v] + w(u, v))$, where $v$ is a child of $u$, and $w(u, v)$ represents the weight of the edge traversed.

The tree's diameter can actually be found by maximizing the sum of two distinct paths starting from some node. Therefore, in the DP, we can simply compute $d = \max(d, dp[u] + dp[v] + w(u, v))$ *before* updating $dp[u]$ to find the diameter $d$.

## Example Problems

???+ example "[Luogu B4016 Tree Diameter](https://www.luogu.com.cn/problem/B4016)"
    Given a tree with $n$ nodes, find the length of its diameter. $1\leq n\leq 10^5$.

??? note "Reference Implementation for Two DFS"
    ```cpp
    #include <cstdio>
    #include <vector>
    using namespace std;

    constexpr int N = 100000 + 10;

    int n, c, d[N];
    vector<int> E[N];

    void dfs(int u, int fa) {
      for (int v : E[u]) {
        if (v == fa) continue;
        d[v] = d[u] + 1;
        if (d[v] > d[c]) c = v;
        dfs(v, u);
      }
    }

    int main() {
      scanf("%d", &n);
      for (int i = 1; i < n; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        E[u].push_back(v), E[v].push_back(u);
      }
      dfs(1, 0);
      d[c] = 0, dfs(c, 0);
      printf("%d\n", d[c]);
      return 0;
    }
    ```

??? note "Reference Implementation for Tree DP Using Two Arrays"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <vector>
    using namespace std;

    constexpr int N = 100000 + 10;

    int n, d;
    int d1[N], d2[N];
    vector<int> E[N];

    void dfs(int u, int fa) {
      d1[u] = d2[u] = 0;
      for (int v : E[u]) {
        if (v == fa) continue;
        dfs(v, u);
        int t = d1[v] + 1;
        if (t > d1[u])
          d2[u] = d1[u], d1[u] = t;
        else if (t > d2[u])
          d2[u] = t;
      }
      d = max(d, d1[u] + d2[u]);
    }

    int main() {
      scanf("%d", &n);
      for (int i = 1; i < n; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        E[u].push_back(v), E[v].push_back(u);
      }
      dfs(1, 0);
      printf("%d\n", d);
      return 0;
    }
    ```

??? note "Reference Implementation for Tree DP Using a Single Array"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <vector>
    using namespace std;

    constexpr int N = 100000 + 10;

    int n, d;
    int dp[N];
    vector<int> E[N];

    void dfs(int u, int fa) {
      for (int v : E[u]) {
        if (v == fa) continue;
        dfs(v, u);
        d = max(d, dp[u] + dp[v] + 1);
        dp[u] = max(dp[u], dp[v] + 1);
      }
    }

    int main() {
      scanf("%d", &n);
      for (int i = 1; i < n; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        E[u].push_back(v), E[v].push_back(u);
      }
      dfs(1, 0);
      printf("%d\n", d);
      return 0;
    }
    ```

## Properties

The diameter of a tree has the following property: If all edge weights in the tree are positive, the midpoints of all diameters of the tree coincide.

???+ note "Proof"
    Proof: We use proof by contradiction. Suppose two diameters whose midpoints do not coincide are $\delta(s,t)$ and $\delta(s',t')$, with midpoints $x$ and $x'$ respectively. Obviously, $\delta(s,x) = \delta(x,t) = \delta(s',x') = \delta(x',t')$.
    
    ![All diameters of a tree with non-negative edge weights share the same midpoint](./images/tree-diameter4.svg)
    
    We have $\delta(s,t') = \delta(s,x) + \delta(x,x') + \delta(x',t') > \delta(s,x) + \delta(x,t) = \delta(s,t)$, which contradicts the fact that $\delta(s,t)$ is the longest simple path between any two nodes in the tree. Thus, the property holds.

## Practice Problems

-   [CodeChef, Diameter of Tree](https://www.codechef.com/problems/DTREE)
-   [Educational Codeforces Round 35, Problem F, Tree Destruction](https://codeforces.com/contest/911/problem/F)
-   [ZOJ 3820 Building Fire Stations](https://pintia.cn/problem-sets/91827364500/exam/problems/type/7?problemSetProblemId=91827369872&page=28)
-   [CEOI2019/CodeForces 1192B. Dynamic Diameter](https://codeforces.com/contest/1192/problem/B)
-   [ICPC 2019 Shanghai Regional Online Contest, Lightning Routing I](https://vjudge.net/problem/%E8%AE%A1%E8%92%9C%E5%AE%A2-A2290)
-   [NOIP 2007, Improved Group - Core of a Tree Network](https://www.luogu.com.cn/problem/P1099)
-   [SDOI 2011, Firefighting](https://www.luogu.com.cn/problem/P2491)
-   [APIO 2010, Patrol](https://www.luogu.com.cn/problem/P3629)
