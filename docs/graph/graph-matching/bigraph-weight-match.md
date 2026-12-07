author: accelsao, Enter-tainer, guodong2005, StudyingFather, Backl1ght, Chrogeek, H-J-Granger, Henry-ZHR

The maximum weight matching of a bipartite graph refers to the matching with the maximum sum of edge weights in the bipartite graph.

## Hungarian Algorithm (Kuhn–Munkres Algorithm)

The Hungarian algorithm, also known as the **KM** algorithm, can find the **maximum weight matching** of a bipartite graph in $O(n^3)$ time.

Considering that the number of vertices in the two sets of a bipartite graph is not always the same, to apply the KM algorithm to solve the maximum weight matching, we need to perform the following preprocessing: add dummy vertices to the set with fewer vertices so that both sides have the same number of vertices, and set the weights of non-existent edges to $0$. In this case, the problem is transformed into the **maximum weight perfect matching problem**, which can then be solved using the KM algorithm.

???+ note "Feasible Vertex Labels"
    Assign a value $l(i)$ to each node $i$ such that for all edges $(u, v)$, $w(u, v) \leq l(u) + l(v)$ holds.

???+ note "Equality Subgraph"
    A spanning subgraph of the original graph under a set of feasible vertex labels, containing all vertices but only edges $(u, v)$ that satisfy $w(u, v) = l(u) + l(v)$.

???+ note "Theorem 1: For a given set of feasible vertex labels, if its equality subgraph contains a perfect matching, then that matching is the maximum weight perfect matching of the original bipartite graph."
    Proof 1.
    
    Consider any perfect matching $M$ in the original bipartite graph. Its total edge weight is:
    
    $val(M) = \sum_{(u,v)\in M} {w(u,v)} \leq \sum_{(u,v)\in M} {l(u) + l(v)} \leq \sum_{i=1}^{n} l(i)$
    
    The total edge weight of a perfect matching $M'$ in the equality subgraph of any set of feasible vertex labels is:
    
    $val(M') = \sum_{(u,v)\in M} {l(u) + l(v)} = \sum_{i=1}^{n} l(i)$
    
    Since the total weight of any perfect matching cannot exceed $val(M')$, $M'$ must be the maximum weight matching.

With Theorem 1, our goal is to adjust the feasible vertex labels continuously until the equality subgraph contains a perfect matching.

Since the number of vertices on both sides is equal, let $n$ be the number of vertices. Let $lx(i)$ denote the label of the $i$-th vertex on the left, $ly(i)$ denote the label of the $i$-th vertex on the right, and $w(u, v)$ denote the weight between the $u$-th vertex on the left and the $v$-th vertex on the right.

First, initialize a set of feasible vertex labels, for example:

$lx(i) = \max_{1\leq j\leq n} \{ w(i, j)\},\, ly(i) = 0$

Then, select an unmatched vertex and search for an augmenting path as in the maximum matching problem. If an augmenting path is found, augment; otherwise, an alternating tree is formed.

Let $S$ and $T$ represent the vertices on the left and right sides of the bipartite graph that are in the alternating tree, and $S'$ and $T'$ represent those not in the alternating tree.

![bigraph-weight-match-1](./images/bigraph-weight-match-1.svg)

In the equality subgraph:

-   Edges between $S$ and $T'$ do not exist; otherwise, the alternating tree would grow.
-   Edges between $S'$ and $T$ must be non-matching edges; otherwise, they would belong to $S$.

If we subtract $a$ from the labels of vertices in $S$ and add $a$ to the labels of vertices in $T$, we can observe:

-   Edges between $S$ and $T$ remain in the equality subgraph.
-   Edges between $S'$ and $T'$ remain unchanged.
-   For edges between $S$ and $T'$, $lx + ly$ decreases, potentially allowing them to enter the equality subgraph.
-   For edges between $S'$ and $T$, $lx + ly$ increases, so they cannot enter the equality subgraph.

Therefore, the value of $a$ should clearly be the minimum weight among edges between $S$ and $T'$:

$a = \min \{ lx(u) + ly(v) - w(u,v) | u\in{S} , v\in{T'} \}$

When a new edge $(u, v)$ is added to the equality subgraph, there are two cases:

-   $v$ is an unmatched vertex, so an augmenting path is found.
-   $v$ is already matched with a vertex in $S'$.

Thus, after at most $n$ modifications of vertex labels, an augmenting path can be found.

Each time the vertex labels are modified, the edges in the alternating tree do not leave the equality subgraph, so we can maintain this tree directly.

For each vertex $v$ in $T$, we maintain:

$slack(v) = \min \{ lx(u) + ly(v) - w(u,v) | u\in{S} \}$

So, the label modification value $a$ can be calculated in $O(n)$:

$a = \min \{ slack(v) | v\in{T'} \}$

When a new vertex is added to $S$ in the alternating tree, it takes $O(n)$ time to update $slack(v)$. Modifying the labels takes $O(n)$ to subtract $a$ from each $slack(v)$. As soon as the alternating tree finds an unmatched vertex, an augmenting path is found.

Initially, we iterate through $n$ vertices to find augmenting paths. To find an augmenting path, we need to extend the alternating tree $n$ times, and each extension requires $n$ maintenance operations, resulting in $O(n^3)$ total complexity.

??? note "Reference Code"
    ```cpp
    template <typename T>
    struct hungarian {  // km
      int n;
      vector<int> matchx;  // Matching points for the left set
      vector<int> matchy;  // Matching points for the right set
      vector<int> pre;     // Left points connected to the right set
      vector<bool> visx;   // Visited array for left set
      vector<bool> visy;   // Visited array for right set
      vector<T> lx;
      vector<T> ly;
      vector<vector<T>> g;
      vector<T> slack;
      T inf;
      T res;
      queue<int> q;
      int org_n;
      int org_m;
    
      hungarian(int _n, int _m) {
        org_n = _n;
        org_m = _m;
        n = max(_n, _m);
        inf = numeric_limits<T>::max();
        res = 0;
        g = vector<vector<T>>(n, vector<T>(n));
        matchx = vector<int>(n, -1);
        matchy = vector<int>(n, -1);
        pre = vector<int>(n);
        visx = vector<bool>(n);
        visy = vector<bool>(n);
        lx = vector<T>(n, -inf);
        ly = vector<T>(n);
        slack = vector<T>(n);
      }
    
      void addEdge(int u, int v, int w) {
        g[u][v] = max(w, 0);  // Negative values are worse than no match, set to 0
      }
    
      bool check(int v) {
        visy[v] = true;
        if (matchy[v] != -1) {
          q.push(matchy[v]);
          visx[matchy[v]] = true;  // in S
          return false;
        }
        // Found new unmatched point, update matching points; pre array records connected points on "non-matching edges"
        while (v != -1) {
          matchy[v] = pre[v];
          swap(v, matchx[pre[v]]);
        }
        return true;
      }
    
      void bfs(int i) {
        while (!q.empty()) {
          q.pop();
        }
        q.push(i);
        visx[i] = true;
        while (true) {
          while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v = 0; v < n; v++) {
              if (!visy[v]) {
                T delta = lx[u] + ly[v] - g[u][v];
                if (slack[v] >= delta) {
                  pre[v] = u;
                  if (delta) {
                    slack[v] = delta;
                  } else if (check(v)) {  // delta=0 means potential to join equality subgraph, search for augmenting path
                                          // Return if found, rebuild alternating tree
                    return;
                  }
                }
              }
            }
          }
          // No augmenting path found, update labels
          T a = inf;
          for (int j = 0; j < n; j++) {
            if (!visy[j]) {
              a = min(a, slack[j]);
            }
          }
          for (int j = 0; j < n; j++) {
            if (visx[j]) {  // S
              lx[j] -= a;
            }
            if (visy[j]) {  // T
              ly[j] += a;
            } else {  // T'
              slack[j] -= a;
            }
          }
          for (int j = 0; j < n; j++) {
            if (!visy[j] && slack[j] == 0 && check(j)) {
              return;
            }
          }
        }
      }
    
      void solve() {
        // Initial labels
        for (int i = 0; i < n; i++) {
          for (int j = 0; j < n; j++) {
            lx[i] = max(lx[i], g[i][j]);
          }
        }
    
        for (int i = 0; i < n; i++) {
          fill(slack.begin(), slack.end(), inf);
          fill(visx.begin(), visx.end(), false);
          fill(visy.begin(), visy.end(), false);
          bfs(i);
        }
    
        // custom
        for (int i = 0; i < n; i++) {
          if (g[i][matchx[i]] > 0) {
            res += g[i][matchx[i]];
          } else {
            matchx[i] = -1;
          }
        }
        cout << res << "\n";
        for (int i = 0; i < org_n; i++) {
          cout << matchx[i] + 1 << " ";
        }
        cout << "\n";
      }
    };
    ```

## Dynamic Hungarian Algorithm

Original paper: [The Dynamic Hungarian Algorithm for the Assignment Problem with Changing Costs](https://www.ri.cmu.edu/publications/the-dynamic-hungarian-algorithm-for-the-assignment-problem-with-changing-costs/)

Paper with clearer pseudocode: [A Fast Dynamic Assignment Algorithm for Solving Resource Allocation Problems](https://www.researchgate.net/publication/352490780_A_Fast_Dynamic_Assignment_Algorithm_for_Solving_Resource_Allocation_Problems)

Related OJ problem: [DAP](https://www.spoj.com/problems/DAP/)

???+ note "Algorithm Logic"
    1.  Modify the weights between a single vertex $u_i$ and all $v_j$ (a row in the weight matrix):
        -   Modify vertex labels: $lx(u_i) = \max(w_{ij} - ly(j)), \forall j$
        -   Remove the matching associated with $u_i$.
    2.  Modify the weights between all $u_i$ and a single vertex $v_j$ (a column in the weight matrix):
        -   Modify vertex labels: $ly(v_j) = \max(w_{ij} - lx(i)), \forall i$
        -   Remove the matching associated with $v_j$.
    3.  Modify the weight between a single vertex $u_i$ and a single vertex $v_j$ (a single element in the weight matrix):
        -   Perform either operation 1 or 2.
    4.  Add a single vertex $u_i$ or $v_j$ (add or remove a row or column in the weight matrix):
        -   Perform operation 1 or 2 accordingly. Note that this only adds the vertex; the weights between the new vertex and others are initialized to 0.

???+ note "Algorithm Proof"
    -   Let the original graph be $G$, with left and right vertex labels $\alpha^i$ and $\beta^j$. Let $l$ be the feasible vertex labels. $G_l$ is a subgraph of $G$ containing vertices and edges satisfying $w_{ij} = \alpha_i + \beta_j$.
    -   In the Hungarian algorithm section, Theorem 1 proved that for a set of feasible vertex labels, if the equality subgraph contains a perfect matching, that matching is the maximum weight perfect matching.
    -   Suppose the original optimal matching is $M^*$. When a change occurs, we update the feasible vertex labels according to the rules. The updated labels are $\alpha^{i^*}$ or $\beta^{j^*}$. The following cases occur:
        1.  An entire row of the weight matrix is modified (e.g., row $i^*$). The vertex labels for $u_{i^*}$ might no longer satisfy the condition $w_{i^*j} \leq \alpha_{i^*} + \beta_j$. However, for other $u_j$, the edge weights remain unchanged, so their labels remain valid. The algorithm updates the labels associated with $u_{i^*}$ to restore feasibility.
        2.  An entire column is modified; the logic is symmetric.
        3.  A single element is modified; updating one of the labels is sufficient to satisfy the condition.
    -   Each modification involves a specific node $x$, which might have been matched with some node $y$ in the previous optimal matching. Each modification operation can at most "unpair" this pair of nodes. Therefore, we only need to perform one round of the Hungarian algorithm's search to find a new matching, which, by Theorem 1, is optimal.

The following code is believed to be submitted by the authors of the second paper (this code is for the maximization version; the original paper uses cost minimization).

??? note "Reference Code for Dynamic Hungarian Algorithm"
    ```cpp
    #include <algorithm>
    #include <cstring>
    #include <iostream>
    #include <list>
    using namespace std;
    using LL = long long;
    constexpr LL INF = (LL)1e15;
    constexpr int MAXV = 105;

    int N, mateS[MAXV], mateT[MAXV], p[MAXV];
    LL u[MAXV], v[MAXV], slack[MAXV];
    LL W[MAXV][MAXV];
    bool m[MAXV];
    list<int> Q;

    void readMatrix() {
      cin >> N;
      for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++) cin >> W[i][j];
    }

    void initHungarian() {
      memset(mateS, -1, sizeof(mateS));
      memset(mateT, -1, sizeof(mateT));
      for (int i = 0; i < N; i++) {
        u[i] = -INF;
        for (int j = 0; j < N; j++) u[i] = max(u[i], W[i][j]);
        v[i] = 0;
      }
    }

    void augment(int j) {
      int i, next;
      do {
        i = p[j];
        mateT[j] = i;
        next = mateS[i];
        mateS[i] = j;
        if (next != -1) j = next;
      } while (next != -1);
    }

    LL hungarian() {
      int nres = 0;
      for (int i = 0; i < N; i++)
        if (mateS[i] == -1) nres++;

      while (nres > 0) {
        for (int i = 0; i < N; i++) {
          m[i] = false;
          p[i] = -1;
          slack[i] = INF;
        }
        bool aug = false;
        Q.clear();
        for (int i = 0; i < N; i++)
          if (mateS[i] == -1) {
            Q.push_back(i);
            break;
          }

        do {
          int i, j;
          i = Q.front();
          Q.pop_front();
          m[i] = true;
          j = 0;

          while (!aug && j < N) {
            if (mateS[i] != j) {
              LL minSlack = u[i] + v[j] - W[i][j];
              if (minSlack < slack[j]) {
                slack[j] = minSlack;
                p[j] = i;
                if (slack[j] == 0) {
                  if (mateT[j] == -1) {
                    augment(j);
                    aug = true;
                    nres--;
                  } else
                    Q.push_back(mateT[j]);
                }
              }
            }
            j++;
          }

          if (!aug && Q.size() == 0) {
            LL minSlack = INF;
            for (int k = 0; k < N; k++)
              if (slack[k] > 0) minSlack = min(minSlack, slack[k]);
            for (int k = 0; k < N; k++)
              if (m[k]) u[k] -= minSlack;

            int x = -1;
            bool X[MAXV];
            for (int k = 0; k < N; k++)
              if (slack[k] == 0)
                v[k] += minSlack;
              else {
                slack[k] -= minSlack;
                if (slack[k] == 0 && mateT[k] == -1) x = k;
                if (slack[k] == 0)
                  X[k] = true;
                else
                  X[k] = false;
              }

            if (x == -1) {
              for (int k = 0; k < N; k++)
                if (X[k]) Q.push_back(mateT[k]);
            } else {
              augment(x);
              aug = true;
              nres--;
            }
          }
        } while (!aug);
      }

      LL ans = 0;
      for (int i = 0; i < N; i++) ans += (u[i] + v[i]);
      return ans;
    }

    void dynamicHungarian() {
      char type[2];
      LL w;
      int i, j;

      cin >> type;
      if (type[0] == 'C') {
        cin >> i >> j >> w;
        if ((w < W[i][j]) && (mateS[i] == j)) {
          W[i][j] = w;
          if (mateS[i] != -1) {
            mateT[mateS[i]] = -1;
            mateS[i] = -1;
          }
        } else if ((w > W[i][j]) && (u[i] + v[j] < w)) {
          W[i][j] = w;
          u[i] = -INF;
          for (int c = 0; c < N; c++) u[i] = max(u[i], W[i][c] - v[c]);
          if (mateS[i] != j) {
            mateT[mateS[i]] = -1;
            mateS[i] = -1;
          }
        } else
          W[i][j] = w;
      } else if (type[0] == 'X') {
        cin >> i;
        for (int c = 0; c < N; c++) cin >> W[i][c];
        if (mateS[i] != -1) {
          mateT[mateS[i]] = -1;
          mateS[i] = -1;
        }
        u[i] = -INF;
        for (int c = 0; c < N; c++) u[i] = max(u[i], W[i][c] - v[c]);
      } else if (type[0] == 'Y') {
        cin >> j;
        for (int r = 0; r < N; r++) cin >> W[r][j];
        if (mateT[j] != -1) {
          mateS[mateT[j]] = -1;
          mateT[j] = -1;
        }
        v[j] = -INF;
        for (int r = 0; r < N; r++) v[j] = max(v[j], W[r][j] - u[r]);
      } else if (type[0] == 'A') {
        i = j = N++;
        u[i] = -INF;
        for (int c = 0; c < N; c++) u[i] = max(u[i], W[i][c] - v[c]);
        v[j] = -INF;
        for (int r = 0; r < N; r++) v[j] = max(v[j], W[r][j] - u[r]);
      } else if (type[0] == 'Q')
        cout << hungarian() << '\n';
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      readMatrix();
      initHungarian();
      LL ans = hungarian();
      int M;
      cin >> M;
      while (M--) dynamicHungarian();
      return 0;
    }
    ```

## Conversion to Minimum-Cost Maximum-Flow Model

Similar to [Bipartite Matching](./bigraph-match.md), the maximum weight matching of a bipartite graph can also be solved by converting it into a network flow problem.

First, add a source node and a sink node to the graph.

Connect an edge from the source to each left-side vertex with capacity $1$ and cost $0$. Connect an edge from each right-side vertex to the sink with capacity $1$ and cost $0$.

For each edge in the bipartite graph connecting a left-side vertex $u$ and a right-side vertex $v$ with weight $w$, add an edge from $u$ to $v$ with capacity $1$ and cost $w$.

Additionally, since the number of edges in a maximum weight matching is not necessarily equal to the number of edges in a maximum matching, for each left-side vertex, add an edge to the sink with capacity $1$ and cost $0$.

Solving the [Minimum-Cost Maximum-Flow](../flow/min-cost.md) of this network yields the answer. In this case, the maximum flow of the network will be equal to the number of left-side vertices, and the maximum cost at maximum flow corresponds to a maximum weight matching scheme.

## Practice Problems

??? note "[UOJ #80. Maximum Weight Matching in Bipartite Graph](https://uoj.ac/problem/80)"
    Template problem.
    
    ```cpp
    #include <iostream>
    #include <limits>
    #include <queue>
    #include <vector>
    using namespace std;

    template <typename T>
    struct hungarian {  // km
      int n;
      vector<int> matchx, matchy, pre;
      vector<bool> visx, visy;
      vector<T> lx, ly;
      vector<vector<T>> g;
      vector<T> slack;
      T inf, res;
      queue<int> q;
      int org_n, org_m;

      hungarian(int _n, int _m) {
        org_n = _n;
        org_m = _m;
        n = max(_n, _m);
        inf = numeric_limits<T>::max();
        res = 0;
        g = vector<vector<T>>(n, vector<T>(n));
        matchx = vector<int>(n, -1);
        matchy = vector<int>(n, -1);
        pre = vector<int>(n);
        visx = vector<bool>(n);
        visy = vector<bool>(n);
        lx = vector<T>(n, -inf);
        ly = vector<T>(n);
        slack = vector<T>(n);
      }

      void addEdge(int u, int v, int w) {
        g[u][v] = max(w, 0);  // Negative values are worse than no match, set to 0
      }

      bool check(int v) {
        visy[v] = true;
        if (matchy[v] != -1) {
          q.push(matchy[v]);
          visx[matchy[v]] = true;
          return false;
        }
        while (v != -1) {
          matchy[v] = pre[v];
          swap(v, matchx[pre[v]]);
        }
        return true;
      }

      void bfs(int i) {
        while (!q.empty()) {
          q.pop();
        }
        q.push(i);
        visx[i] = true;
        while (true) {
          while (!q.empty()) {
            int u = q.front();
            q.pop();
            for (int v = 0; v < n; v++) {
              if (!visy[v]) {
                T delta = lx[u] + ly[v] - g[u][v];
                if (slack[v] >= delta) {
                  pre[v] = u;
                  if (delta) {
                    slack[v] = delta;
                  } else if (check(v)) {
                    return;
                  }
                }
              }
            }
          }
          // No augmenting path found, update labels
          T a = inf;
          for (int j = 0; j < n; j++) {
            if (!visy[j]) {
              a = min(a, slack[j]);
            }
          }
          for (int j = 0; j < n; j++) {
            if (visx[j]) {  // S
              lx[j] -= a;
            }
            if (visy[j]) {  // T
              ly[j] += a;
            } else {  // T'
              slack[j] -= a;
            }
          }
          for (int j = 0; j < n; j++) {
            if (!visy[j] && slack[j] == 0 && check(j)) {
              return;
            }
          }
        }
      }

      void solve() {
        // Initial labels
        for (int i = 0; i < n; i++) {
          for (int j = 0; j < n; j++) {
            lx[i] = max(lx[i], g[i][j]);
          }
        }

        for (int i = 0; i < n; i++) {
          fill(slack.begin(), slack.end(), inf);
          fill(visx.begin(), visx.end(), false);
          fill(visy.begin(), visy.end(), false);
          bfs(i);
        }

        // custom
        for (int i = 0; i < n; i++) {
          if (g[i][matchx[i]] > 0) {
            res += g[i][matchx[i]];
          } else {
            matchx[i] = -1;
          }
        }
        cout << res << "\n";
        for (int i = 0; i < org_n; i++) {
          cout << matchx[i] + 1 << " ";
        }
        cout << "\n";
      }
    };

    int main() {
      ios::sync_with_stdio(false), cin.tie(nullptr);
      int n, m, e;
      cin >> n >> m >> e;

      hungarian<long long> solver(n, m);

      int u, v, w;
      for (int i = 0; i < e; i++) {
        cin >> u >> v >> w;
        u--, v--;
        solver.addEdge(u, v, w);
      }
      solver.solve();
    }
    ```
