author: Persdre

Prerequisite knowledge: [Clique](./concept.md)

## Introduction

In computer science, the clique problem is a computational problem of finding cliques (subsets of vertices, all adjacent to each other, also known as complete subgraphs) in a given graph.

The clique problem also manifests in real life. For example, consider a social network where the vertices of the graph represent users, and the edges represent mutual acquaintances between two connected users. When we find a clique, we have found a group of people who all know each other.

To find the largest group of mutually acquainted people in this social network, a maximum clique search algorithm is required.

We have already introduced the concept of [maximal cliques](./concept.md), where a maximum clique refers to a maximal clique with the largest number of vertices.

## Explanation

The idea is to use recursion and backtracking, maintaining a list of vertices, and checking whether these vertices still form a clique every time a new vertex is added. If adding the vertex means they no longer form a clique, the algorithm backtracks to the state where the condition was satisfied and tries adding a different vertex.

The backtracking strategy is used because we do not know whether a vertex $v$ is **ultimately** a member of the maximum clique. If the recursive algorithm chooses $v$ as a member of the maximum clique but fails to find the maximum clique, it should backtrack and search for solutions that do not include $v$ in the maximum clique.

## Algorithm

The **Bron–Kerbosch** algorithm optimizes this approach. Its basic form uses three sets, $R$, $P$, and $X$, for recursive search. The steps are as follows:

1. Initialize sets $R$ and $X$ as empty, and set $P$ as the set of all vertices in the graph.
2. Repeatedly pick a vertex $v$ from set $P$. When set $P$ is empty, there are two cases:
 1. Set $R$ is a maximal clique, in which case set $X$ is empty.
 2. Set $X$ is non-empty, meaning $R$ is not a maximal clique, so the algorithm backtracks.
3. For each vertex $v$ picked from set $P$, perform the following:
 1. Add vertex $v$ to set $R$, then recursively search with sets $R, P, X$.
 2. Remove vertex $v$ from set $P$, and add vertex $v$ to set $X$.
 3. If both sets $P$ and $X$ are empty, then set $R$ is a maximal clique.

This method can be further optimized by introducing a pivot vertex to speed up the search and backtracking. Another optimization idea is to sort all vertices at the beginning and iterate through them in index order to prevent duplication.

## Implementation

### Pseudocode

```text
R := {}
P := node set of G 
X := {}

BronKerbosch1(R, P, X):
    if P and X are both empty:
        report R as a maximal clique
    for each vertex v in P:
        BronKerbosch1(R ⋃ {v}, P ⋂ N(v), X ⋂ N(v))
        P := P \ {v}
        X := X ⋃ {v}
```

### C++ Implementation

??? note "Implementation Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    using namespace std;
    constexpr int MAXN = 105;

    struct MaxClique {
      bool g[MAXN][MAXN];
      int n, dp[MAXN], st[MAXN][MAXN], ans;

      // dp[i]: maximum clique size after i
      // st[i][j]denotes theilayer in the algorithmdfsset of candidate vertices that could be part of the maximum clique

      void init(int n) {
        this->n = n;
        memset(g, false, sizeof(g));
      }

      void addedge(int u, int v, int w) { g[u][v] = w; }

      bool dfs(int sz, int num) {
        if (sz == 0) {
          if (num > ans) {
            ans = num;
            return true;
          }
          return false;
        }
        for (int i = 0; i < sz; i++) {  // at thenumlayer, enumerate a vertexi
          if (sz - i + num <= ans) return false;  // Pruning1
          int u = st[num][i];
          if (dp[u] + num <= ans) return false;  // Pruning2
          int cnt = 0;
          for (
              int j = i + 1; j < sz;
              j++) {  // at thenumtraverse vertices afterithat are connected toiand add them to thenum+1layer set
            if (g[u][st[num][j]]) st[num + 1][cnt++] = st[num][j];
          }
          if (dfs(cnt, num + 1)) return true;
        }
        return false;
      }

      int solver() {
        ans = 0;
        memset(dp, 0, sizeof(dp));
        for (int i = n; i >= 1; i--) {
          int cnt = 0;
          for (int j = i + 1; j <= n; j++) {  // initialize the1layer set
            if (g[i][j]) st[1][cnt++] = j;
          }
          dfs(cnt, 1);
          dp[i] = ans;
        }
        return ans;
      }

    } maxclique;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int n;
      while (cin >> n, n) {
        maxclique.init(n);
        for (int i = 1; i <= n; i++) {
          for (int j = 1; j <= n; j++) {
            int x;
            cin >> x;
            maxclique.addedge(i, j, x);
          }
        }
        cout << maxclique.solver() << '\n';
      }
      return 0;
    }
    ```

## Example Problem

???+ note "[POJ 2989: All Friends](http://poj.org/problem?id=2989)"
    Problem Statement: Given $n$ people and $m$ pairs of friends, find the number of maximal cliques.

Idea: A template problem that should be solved using the Bron–Kerbosch algorithm.

Pseudocode:

```text
 BronKerbosch(All, Some, None):  
     if Some and None are both empty:  
         report All as a maximal clique // All vertices chosen and no excluded vertices remain; record maximal clique  
     for each vertex v in Some: // Iterate over each vertex in Some  
         BronKerbosch1(All ⋃ {v}, Some ⋂ N(v), None ⋂ N(v))   
         // Add v to All; only neighbors of v remain candidates in Some and relevant in None  
         Some := Some - {v} // Already explored; move v from Some to None  
         None := None ⋃ {v} 
```

To speed up the search and backtracking, a pivot vertex $v$ can be introduced.

In the algorithm described above, many steps will redundantly compute maximal cliques that have already been found and then backtrack.

Taking the three sets $R$, $P$, and $X$ mentioned earlier as an example:

Consider the following problem: we pick a vertex $u$ from the set $P \cup X$. To form a maximal clique with the set $R$, the picked vertex must be one from $P \cap N(u)$ (where $N(u)$ represents the set of vertices adjacent to $u$).

If, after picking $u$, we can also pick a vertex $v$ adjacent to $u$ and add it to the maximal clique, then picking just $u$ is sufficient. Doing this reduces redundant computations for $v$ later on. We only need to subsequently pick vertices that are not adjacent to $u$.

C++ code implementation with pivoting optimization:

??? note "Implementation Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    using namespace std;
    constexpr int MAXN = 130;
    bool mp[MAXN][MAXN];
    int some[MAXN][MAXN], none[MAXN][MAXN], all[MAXN][MAXN];
    int n, m, ans;

    void dfs(int d, int an, int sn, int nn) {
      if (!sn && !nn) ++ans;
      int u = some[d][0];
      for (int i = 0; i < sn; ++i) {
        int v = some[d][i];
        if (mp[u][v]) continue;
        for (int j = 0; j < an; ++j) all[d + 1][j] = all[d][j];
        all[d + 1][an] = v;
        int tsn = 0, tnn = 0;
        for (int j = 0; j < sn; ++j)
          if (mp[v][some[d][j]]) some[d + 1][tsn++] = some[d][j];
        for (int j = 0; j < nn; ++j)
          if (mp[v][none[d][j]]) none[d + 1][tnn++] = none[d][j];
        dfs(d + 1, an + 1, tsn, tnn);
        some[d][i] = 0, none[d][nn++] = v;
        if (ans > 1000) return;
      }
    }

    int work() {
      ans = 0;
      for (int i = 0; i < n; ++i) some[1][i] = i + 1;
      dfs(1, 0, n, 0);
      return ans;
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      while (cin >> n >> m) {
        memset(mp, 0, sizeof mp);
        for (int i = 1; i <= m; ++i) {
          int u, v;
          cin >> u >> v;
          mp[u][v] = mp[v][u] = true;
        }
        int tmp = work();
        if (tmp > 1000)
          cout << "Too many maximal sets of friends.\n";
        else
          cout << tmp << '\n';
      }
      return 0;
    }
    ```

## Practice Problems

- [ZOJ 1492 Maximum Clique](https://pintia.cn/problem-sets/91827364500/exam/problems/type/7?page=4&problemSetProblemId=91827364991)
- [POJ 1419 Maximum Clique in Undirected Graphs](http://poj.org/problem?id=1419)
- [POJ 1129 Radio Channel Allocation](http://poj.org/problem?id=1129)

## References

- [Clique problem - Wikipedia](https://en.wikipedia.org/wiki/Clique_problem)
- [Maximal and Maximum Cliques in Undirected Graphs (Bron–Kerbosch Algorithm)](https://blog.csdn.net/yo_bc/article/details/77453478)
- [Maximum Clique Problem — Bron–Kerbosch Algorithm](https://hallelujahjeff.github.io/2018/04/12/34/)
- [Maximum Clique Problem](https://www.cnblogs.com/zhj5chengfeng/archive/2013/07/29/3224092.html)
