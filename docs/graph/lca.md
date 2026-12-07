author: ouuan, Backl1ght, billchenchina, CCXXXI, ChickenHu, ChungZH, cjsoft, countercurrent-time, diauweb, Early0v0, Enter-tainer, EtaoinWu, H-J-Granger, H-Shen, Henry-ZHR, HeRaNO, hsfzLZH1, huaruoji, iamtwz, imp2002, Ir1d, kenlig, Konano, Lyccrius, Marcythm, Menci, NachtgeistW, PeterlitsZo, psz2007, shuzhouliu, SkqLiao, sshwy, SukkaW, therehello, TrisolarisHD, ttzztztz, vincent-163, WAAutoMaton, Hunter19019

## Definition

The Lowest Common Ancestor is abbreviated as LCA. The Lowest Common Ancestor of two nodes is the node furthest from the root that is an ancestor to both of them.
For convenience, we denote the lowest common ancestor of a point set $S=\{v_1,v_2,\ldots,v_n\}$ as $\text{LCA}(v_1,v_2,\ldots,v_n)$ or $\text{LCA}(S)$.

## Properties

> The **Properties** section of this chapter is translated from [wcipeg](http://wcipeg.com/wiki/Lowest_common_ancestor) with modifications.

1.  $\text{LCA}(\{u\})=u$;
2.  $u$ is an ancestor of $v$ if and only if $\text{LCA}(u,v)=u$;
3.  If $u$ is not an ancestor of $v$ and $v$ is not an ancestor of $u$, then $u$ and $v$ lie in two different subtrees of $\text{LCA}(u,v)$;
4.  In a preorder traversal, $\text{LCA}(S)$ appears before all elements in $S$, and in a postorder traversal, $\text{LCA}(S)$ appears after all elements in $S$;
5.  The lowest common ancestor of the union of two point sets is the lowest common ancestor of their individual lowest common ancestors, i.e., $\text{LCA}(A\cup B)=\text{LCA}(\text{LCA}(A), \text{LCA}(B))$;
6.  The lowest common ancestor of two points must lie on the shortest path between the two points in the tree;
7.  $d(u,v)=h(u)+h(v)-2h(\text{LCA}(u,v))$, where $d$ is the distance between two points in the tree, and $h$ represents the distance from a point to the root of the tree.

## Algorithms

### Naive Algorithm

#### Algorithm

At each step, we can find the node with the greater depth and move it upward. Obviously, in a tree, these two nodes will eventually meet, and the meeting point is the desired LCA.
Alternatively, we can first move the deeper node upward until they are at the same depth, and then move them upward together until they meet.

#### Properties

The naive algorithm requires a DFS over the entire tree during preprocessing, with a time complexity of $O(n)$, and a single query time complexity of $\Theta(n)$. If the tree satisfies random properties, the time complexity is related to the expected height of such a random tree.

### Binary Lifting Algorithm

#### Algorithm

The binary lifting algorithm is the most classic method for finding the LCA, which is an improvement over the naive algorithm. By precalculating the $\text{fa}_{x,i}$ array, the cursor can move quickly, greatly reducing the number of cursor jumps. $\text{fa}_{x,i}$ represents the $2^i$-th ancestor of node $x$. The $\text{fa}_{x,i}$ array can be precalculated via DFS.

Now let's see how to optimize these jumps:
In the first phase of adjusting the cursor, we bring the two nodes $u$ and $v$ to the same depth. Calculate the depth difference between $u$ and $v$, and let it be $y$. By breaking down $y$ into its binary representation, we can optimize $y$ cursor jumps into "the number of `1`s in the binary representation of $y$" cursor jumps.
In the second phase, we loop and try starting from the largest $i$ down to $0$ (inclusive). If $\text{fa}_{u,i}\not=\text{fa}_{v,i}$, then we set $u\gets\text{fa}_{u,i},v\gets\text{fa}_{v,i}$. Finally, the LCA is $\text{fa}_{u,0}$.

#### Properties

The preprocessing time complexity of the binary lifting algorithm is $O(n \log n)$, and the single query time complexity is $O(\log n)$.
Additionally, the binary lifting algorithm can swap the two dimensions of the `fa` array so that the smaller dimension comes first. This can reduce the number of cache misses and improve program efficiency.

??? note "Example Problem"
    [HDU 2586 How far away?](https://acm.hdu.edu.cn/showproblem.php?pid=2586) Shortest path query on trees.

One can first find the LCA and then answer using Property 7. Alternatively, the result can be obtained directly while finding the LCA.

??? note "Reference Code"
    ```cpp
    #include <cstring>
    #include <iostream>
    #include <vector>

    constexpr int MXN = 40005;
    using namespace std;
    vector<int> v[MXN];
    vector<int> w[MXN];

    int fa[MXN][31], cost[MXN][31], dep[MXN];
    int n, m;
    int a, b, c;

    // dfs, used to prepare for the lca algorithm. Accepts two parameters: the dfs start node and its parent node.
    void dfs(int root, int fno) {
      // Initialization: the 2^0 = 1st ancestor is its parent node, and dep is 1 greater than the parent node.
      fa[root][0] = fno;
      dep[root] = dep[fa[root][0]] + 1;
      // Initialization: other ancestor nodes: the 2^i-th ancestor node is the 2^(i-1)-th
      // ancestor node of the 2^(i-1)-th ancestor node.
      for (int i = 1; i < 31; ++i) {
        fa[root][i] = fa[fa[root][i - 1]][i - 1];
        cost[root][i] = cost[fa[root][i - 1]][i - 1] + cost[root][i - 1];
      }
      // Traverse child nodes to perform dfs.
      int sz = v[root].size();
      for (int i = 0; i < sz; ++i) {
        if (v[root][i] == fno) continue;
        cost[v[root][i]][0] = w[root][i];
        dfs(v[root][i], root);
      }
    }

    // lca. Use the binary lifting algorithm to calculate the lca node of x and y.
    int lca(int x, int y) {
      // Make y deeper than x.
      if (dep[x] > dep[y]) swap(x, y);
      // Bring y and x to the same depth.
      int tmp = dep[y] - dep[x], ans = 0;
      for (int j = 0; tmp; ++j, tmp >>= 1)
        if (tmp & 1) ans += cost[y][j], y = fa[y][j];
      // If y = x at this point, then x and y are both their own ancestors.
      if (y == x) return ans;
      // Otherwise, find the first two points that are not their common ancestor.
      for (int j = 30; j >= 0 && y != x; --j) {
        if (fa[x][j] != fa[y][j]) {
          ans += cost[x][j] + cost[y][j];
          x = fa[x][j];
          y = fa[y][j];
        }
      }
      // Return the result.
      ans += cost[x][0] + cost[y][0];
      return ans;
    }

    void Solve() {
      cin.tie(nullptr)->sync_with_stdio(false);
      // Initialize the ancestor array fa, cost, and depth dep.
      memset(fa, 0, sizeof(fa));
      memset(cost, 0, sizeof(cost));
      memset(dep, 0, sizeof(dep));
      // Read the tree: there are n nodes in total, m queries, each querying the lca of two nodes.
      cin >> n >> m;
      // Initialize tree edges and edge weights.
      for (int i = 1; i <= n; ++i) {
        v[i].clear();
        w[i].clear();
      }
      for (int i = 1; i < n; ++i) {
        cin >> a >> b >> c;
        v[a].push_back(b);
        v[b].push_back(a);
        w[a].push_back(c);
        w[b].push_back(c);
      }
      // Use dfs to calculate lca.
      dfs(1, 0);
      for (int i = 0; i < m; ++i) {
        cin >> a >> b;
        cout << lca(a, b) << '\n';
      }
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      int T;
      cin >> T;
      while (T--) Solve();
      return 0;
    }
    ```

### Tarjan's Algorithm

#### Algorithm

Tarjan's algorithm is an **offline algorithm** that uses a [Disjoint Set Union (DSU)](../ds/dsu.md) to record the ancestor node of a certain node. The approach is as follows:

1.  First, accept the input edges (adjacency list) and query edges (stored in another adjacency list). Query edges are essentially artificially added edges. For convenience, every time a query edge is input, both the edge and its reverse edge are added to the `queryEdge` array.
2.  Then, perform a DFS, using a `visited` array to record whether a node has been visited.
3.  This involves the **backtracking idea**: every time we traverse to a node, we create a new set containing only itself. After all the DFS traversals rooted at its children are completed, we union the child's set into the current node's set, and use `ancestor` to record the node with the minimum depth in the merged set, which is the current node.
4.  During backtracking, if the other node of a `queryEdge` starting from the current node has also been visited, then the `ancestor` of the set where the other node resides is the LCA of the two points. We directly update the LCA result for that query edge.
5.  Finally, output the results.

#### Properties

Tarjan's algorithm requires initializing the DSU, so the preprocessing time complexity is $O(n)$.

The naive Tarjan's algorithm processes all $m$ queries with a time complexity of $O(m \alpha(m+n, n) + n)$, but the constant factor of Tarjan's algorithm is larger than that of the binary lifting algorithm. An $O(m + n)$ implementation exists.

???+ warning "Note"
    There is no such thing as "the DSU property used in the naive Tarjan LCA algorithm is special, and the time complexity of a single `find()` function call is amortized $O(1)$."
    
    The complexity of the naive Tarjan implementation below is $O(m \alpha(m+n, n) + n)$. If strict linearity is desired, refer to [Gabow and Tarjan's 1983 paper](https://dl.acm.org/doi/pdf/10.1145/800061.808753), which presents an $O(m + n)$ approach.

#### Implementation

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstring>
    #include <iostream>
    using namespace std;

    class Edge {
     public:
      int toVertex, fromVertex;
      int next;
      int LCA;
      Edge() : toVertex(-1), fromVertex(-1), next(-1), LCA(-1) {};
      Edge(int u, int v, int n) : fromVertex(u), toVertex(v), next(n), LCA(-1) {};
    };

    constexpr int MAX = 100;
    int head[MAX], queryHead[MAX];
    Edge edge[MAX], queryEdge[MAX];
    // ancestor[r]: the node with the minimum depth in the set rooted at r
    int parent[MAX], setSize[MAX], ancestor[MAX], visited[MAX];
    int vertexCount, queryCount;

    int find(int x) {
      if (parent[x] == x) {
        return x;
      } else {
        return parent[x] = find(parent[x]);
      }
    }

    // Merge the sets containing x and y by size, return the root of the merged set
    int unite(int x, int y) {
      x = find(x);
      y = find(y);
      if (setSize[x] < setSize[y]) swap(x, y);
      parent[y] = x;
      setSize[x] += setSize[y];
      return x;
    }

    void tarjan(int u) {
      parent[u] = u;
      setSize[u] = 1;
      ancestor[u] = u;
      visited[u] = 1;

      for (int i = head[u]; i != -1; i = edge[i].next) {
        Edge& e = edge[i];
        if (!visited[e.toVertex]) {
          tarjan(e.toVertex);
          // Merge the subtree into the set containing u; the node with the minimum depth in the merged set is still u
          ancestor[unite(u, e.toVertex)] = u;
        }
      }

      for (int i = queryHead[u]; i != -1; i = queryEdge[i].next) {
        Edge& e = queryEdge[i];
        if (visited[e.toVertex]) {
          queryEdge[i ^ 1].LCA = e.LCA = ancestor[find(e.toVertex)];
        }
      }
    }

    int main() {
      memset(head, 0xff, sizeof(head));
      memset(queryHead, 0xff, sizeof(queryHead));

      cin >> vertexCount >> queryCount;
      int count = 0;
      for (int i = 0; i < vertexCount - 1; i++) {
        int start = 0, end = 0;
        cin >> start >> end;

        edge[count] = Edge(start, end, head[start]);
        head[start] = count;
        count++;

        edge[count] = Edge(end, start, head[end]);
        head[end] = count;
        count++;
      }

      count = 0;
      for (int i = 0; i < queryCount; i++) {
        int start = 0, end = 0;
        cin >> start >> end;

        queryEdge[count] = Edge(start, end, queryHead[start]);
        queryHead[start] = count;
        count++;

        queryEdge[count] = Edge(end, start, queryHead[end]);
        queryHead[end] = count;
        count++;
      }

      tarjan(1);

      for (int i = 0; i < queryCount; i++) {
        Edge& e = queryEdge[i * 2];
        cout << "(" << e.fromVertex << "," << e.toVertex << ") " << e.LCA << endl;
      }

      return 0;
    }
    ```

### Converting to RMQ Problem via Euler Sequence

#### Definition

When performing a DFS on a tree, record the node's label every time it is reached, whether it is the first visit or during backtracking. This yields a sequence of length $2n-1$, which is called the Euler sequence of the tree.

In the following text, the first occurrence index of node $u$ in the Euler sequence is denoted as $pos(u)$ (also referred to as the Euler tour position of node $u$), and the Euler sequence itself is denoted as $E[1..2n-1]$.

#### Algorithm

With the Euler sequence, the LCA problem can be converted to an RMQ problem in linear time, i.e., $pos(LCA(u, v))=\min\{pos(k)|k\in E[pos(u)..pos(v)]\}$.

This equation is not hard to understand: the path from $u$ to $v$ will definitely pass through $LCA(u,v)$, but will not pass through the ancestors of $LCA(u,v)$. Therefore, the node with the minimum Euler tour position passed through on the path from $u$ to $v$ is $LCA(u, v)$.

Calculating the Euler sequence using DFS takes $O(n)$ time, and the length of the Euler sequence is also $O(n)$, so the LCA problem can be converted into an equivalent-scale RMQ problem in $O(n)$ time.

#### Implementation

???+ note "Reference Code"
    ```cpp
    int dfn[N << 1], pos[N], tot, st[30][(N << 1) + 2],
        rev[30][(N << 1) + 2];  // rev represents the node ID corresponding to the minimum depth
    
    void dfs(int cur, int dep) {
      dfn[++tot] = cur;
      depth[tot] = dep;
      pos[cur] = tot;
      for (int i = head[t]; i; i = side[i].next) {
        int v = side[i].to;
        if (!pos[v]) {
          dfs(v, dep + 1);
          dfn[++tot] = cur, depth[tot] = dep;
        }
      }
    }
    
    void init() {
      for (int i = 2; i <= tot + 1; ++i)
        lg[i] = lg[i >> 1] + 1;  // Precompute lg to replace the library function log2 to optimize the constant factor
      for (int i = 1; i <= tot; i++) st[0][i] = depth[i], rev[0][i] = dfn[i];
      for (int i = 1; i <= lg[tot]; i++)
        for (int j = 1; j + (1 << i) - 1 <= tot; j++)
          if (st[i - 1][j] < st[i - 1][j + (1 << i - 1)])
            st[i][j] = st[i - 1][j], rev[i][j] = rev[i - 1][j];
          else
            st[i][j] = st[i - 1][j + (1 << i - 1)],
            rev[i][j] = rev[i - 1][j + (1 << i - 1)];
    }
    
    int query(int l, int r) {
      int k = lg[r - l + 1];
      return st[k][l] < st[k][r + 1 - (1 << k)] ? rev[k][l]
                                                : rev[k][r + 1 - (1 << k)];
    }
    ```

When we need to query the LCA of a node pair $(u, v)$, we simply query the node represented by the minimum value in the interval $[\min\{pos[u], pos[v]\}, \max\{pos[u], pos[v]\}]$.

If a Sparse Table is used to solve the RMQ problem, this algorithm does not support online updates. The preprocessing time complexity is $O(n\log n)$, and the time complexity for each LCA query is $O(1)$.

### Converting to RMQ Problem via DFS Order

The length of the Euler sequence is $2n-1$, and its time and space constants are slightly large. In fact, we can directly use the DFS timestamp $\operatorname{dfn}$ to find the LCA.

Consider the LCA of a node pair $(u,v)$, denoted as $d=\operatorname{LCA}(u,v)$. If $u=v$, then $d=u$, which requires special handling. Otherwise, assume without loss of generality that $\operatorname{dfn}(u) < \operatorname{dfn}(v)$. At this point, $v$ is definitely not an ancestor of $u$. Unlike the Euler sequence, in the DFS order, $d$ will not appear in the interval $(\operatorname{dfn}(u), \operatorname{dfn}(v)]$. However, it is guaranteed to contain the child of $d$ that lies on the path from $d$ to $v$. This holds true regardless of whether $u$ is an ancestor of $v$. Therefore, as long as we find the node with the minimum depth (not necessarily unique) in the interval $[\operatorname{dfn}(u) + 1, \operatorname{dfn}(v)]$, its parent node is guaranteed to be the LCA. The reason the interval starts at $\operatorname{dfn}(u) + 1$ is that if $u$ were an ancestor of $v$, including $u$ in the interval would make $u$ itself the node with the minimum depth, but its parent is not the LCA.

Thus, finding the LCA is transformed into an RMQ problem once again.

If you do not want to store extra depth and parent information, you can directly store $\operatorname{fa}(u)$ at position $\operatorname{dfn}(u)$ in the DFS order array. Then, on this sequence, compare values using timestamps. The node with the minimum timestamp in the sequence within the interval $[\operatorname{dfn}(u) + 1, \operatorname{dfn}(v)]$ will be $\operatorname{LCA}(u,v)$. This is because the nodes in the interval $[\operatorname{dfn}(u) + 1, \operatorname{dfn}(v)]$ are strictly descendants of $d$, and the DFS timestamps of their parents are no less than $\operatorname{dfn}(d)$; the minimum value $\operatorname{dfn}(d)$ is attained precisely at the child of $d$ within the interval, and as discussed earlier, such a child is guaranteed to exist.

The process of converting LCA to an RMQ problem using DFS order is $O(n)$, and the total complexity depends on the RMQ method used. The reference implementation using a Sparse Table for $O(n\log n)$ preprocessing and $O(1)$ queries is as follows:

??? example "Reference Implementation"
    ```cpp
    class LcaSolver {
      std::array<std::vector<int>, 30> mi;
      std::vector<int> dfn, log;

      auto get(int u, int v) const { return dfn[u] < dfn[v] ? u : v; }

     public:
      // Initialize.
      // n - tree size; fa - the id of parent node, 0-indexed, 0 is the root.
      LcaSolver(int n, const std::vector<int>& fa) : dfn(n), log(n + 1) {
        // Build the tree.
        std::vector<std::vector<int>> gr(n);
        for (int i = 1; i < n; ++i) gr[fa[i]].push_back(i);
        // DFS.
        auto id = 0;
        auto dfs = [&](auto&& dfs, int cr) -> void {
          dfn[cr] = id++;
          for (int nt : gr[cr]) dfs(dfs, nt);
        };
        dfs(dfs, 0);
        // Build ST table.
        for (int i = 2; i <= n; ++i) log[i] = log[i >> 1] + 1;
        mi[0].assign(n, 0);
        for (int i = 0; i < n; ++i) mi[0][dfn[i]] = fa[i];
        for (int k = 1; k <= log[n]; ++k) {
          mi[k].assign(n - (1 << k) + 1, 0);
          for (int i = 0; i + (1 << k) <= n; ++i)
            mi[k][i] = get(mi[k - 1][i], mi[k - 1][i + (1 << (k - 1))]);
        }
      }

      // Find the LCA.
      int lca(int u, int v) const {
        if (u == v) return u;
        u = dfn[u], v = dfn[v];
        if (u > v) std::swap(u, v);
        auto k = log[v - u];
        return get(mi[k][u + 1], mi[k][v - (1 << k) + 1]);
      }
    };
    ```

### Heavy-Light Decomposition

The LCA is the node pointed to by the cursor with the smaller depth when two cursors jump to the same heavy chain.

The preprocessing time complexity of Heavy-Light Decomposition is $O(n)$, and the single query time complexity is $O(\log n)$, with a relatively small constant factor.

### Link Cut Tree

In a [Link Cut Tree](../ds/lct.md), if the nodes for two successive [access](../ds/lct.md#access) operations are `u` and `v` respectively, then the node returned by the second [access](../ds/lct.md#access) operation is the LCA of `u` and `v`.

Without operations like link and cut, the time complexity of a single query using a Link Cut Tree is $O(\log n)$.

### Standard RMQ

As discussed earlier, reducing the LCA problem to an RMQ problem relies on the Euler sequence, where the bottleneck lies in the RMQ. If we can solve RMQ in $O(n) \sim O(1)$ time, we can also solve LCA in $O(n) \sim O(1)$ time.

Notice that the difference between adjacent numbers in the Euler sequence is always 1 or -1, so we can use [±1 RMQ](../topic/rmq.md#加减-1-rmq).

Time complexity: $O(n) \sim O(1)$, space complexity: $O(n)$, supports online queries, with a relatively large constant factor.

#### Example Problem [Luogu P3379 [Template] Lowest Common Ancestor (LCA)](https://www.luogu.com.cn/problem/P3379)

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <iostream>
    using namespace std;

    constexpr int N = 5e5 + 5;

    struct PlusMinusOneRMQ {  // RMQ
      // Copyright (C) 2018 Skqliao. All rights served.
      constexpr static int M = 9;

      int blocklen, block, Minv[N], F[N / M * 2 + 5][M << 1], T[N], f[1 << M][M][M],
          S[N];

      void init(int n) {  // Initialization
        blocklen = std::max(1, (int)(log(n * 1.0) / log(2.0)) / 2);
        block = n / blocklen + (n % blocklen > 0);
        int total = 1 << (blocklen - 1);
        for (int i = 0; i < total; i++) {
          for (int l = 0; l < blocklen; l++) {
            f[i][l][l] = l;
            int now = 0, minv = 0;
            for (int r = l + 1; r < blocklen; r++) {
              f[i][l][r] = f[i][l][r - 1];
              if ((1 << (r - 1)) & i) {
                now++;
              } else {
                now--;
                if (now < minv) {
                  minv = now;
                  f[i][l][r] = r;
                }
              }
            }
          }
        }
        T[1] = 0;
        for (int i = 2; i < N; i++) {
          T[i] = T[i - 1];
          if (!(i & (i - 1))) {
            T[i]++;
          }
        }
      }

      void initmin(int a[], int n) {
        for (int i = 0; i < n; i++) {
          if (i % blocklen == 0) {
            Minv[i / blocklen] = i;
            S[i / blocklen] = 0;
          } else {
            if (a[i] < a[Minv[i / blocklen]]) {
              Minv[i / blocklen] = i;
            }
            if (a[i] > a[i - 1]) {
              S[i / blocklen] |= 1 << (i % blocklen - 1);
            }
          }
        }
        for (int i = 0; i < block; i++) {
          F[i][0] = Minv[i];
        }
        for (int j = 1; (1 << j) <= block; j++) {
          for (int i = 0; i + (1 << j) - 1 < block; i++) {
            int b1 = F[i][j - 1], b2 = F[i + (1 << (j - 1))][j - 1];
            F[i][j] = a[b1] < a[b2] ? b1 : b2;
          }
        }
      }

      int querymin(int a[], int L, int R) {
        int idl = L / blocklen, idr = R / blocklen;
        if (idl == idr)
          return idl * blocklen + f[S[idl]][L % blocklen][R % blocklen];
        else {
          int b1 = idl * blocklen + f[S[idl]][L % blocklen][blocklen - 1];
          int b2 = idr * blocklen + f[S[idr]][0][R % blocklen];
          int buf = a[b1] < a[b2] ? b1 : b2;
          int c = T[idr - idl - 1];
          if (idr - idl - 1) {
            int b1 = F[idl + 1][c];
            int b2 = F[idr - 1 - (1 << c) + 1][c];
            int b = a[b1] < a[b2] ? b1 : b2;
            return a[buf] < a[b] ? buf : b;
          }
          return buf;
        }
      }
    } rmq;

    int n, m, s;

    struct Edge {
      int v, nxt;
    } e[N * 2];

    int tot, head[N];

    void init(int n) {
      tot = 0;
      fill(head, head + n + 1, 0);
    }

    void addedge(int u, int v) {  // Add edge
      ++tot;
      e[tot] = Edge{v, head[u]};
      head[u] = tot;

      ++tot;
      e[tot] = Edge{u, head[v]};
      head[v] = tot;
    }

    int dfs_clock, dfn[N * 2], dep[N * 2], st[N];

    void dfs(int u, int fa, int d) {
      st[u] = dfs_clock;

      dfn[dfs_clock] = u;
      dep[dfs_clock] = d;
      ++dfs_clock;

      int v;
      for (int i = head[u]; i; i = e[i].nxt) {
        v = e[i].v;
        if (v == fa) continue;
        dfs(v, u, d + 1);
        dfn[dfs_clock] = u;
        dep[dfs_clock] = d;
        ++dfs_clock;
      }
    }

    void build_lca() {  // like init
      rmq.init(dfs_clock);
      rmq.initmin(dep, dfs_clock);
    }

    int LCA(int u, int v) {  // Solve LCA, refer to solutions using the RMQ method
      int l = st[u], r = st[v];
      if (l > r) swap(l, r);
      return dfn[rmq.querymin(dep, l, r)];
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m >> s;

      init(n);
      int u, v;
      for (int i = 1; i <= n - 1; ++i) {
        cin >> u >> v;
        addedge(u, v);
      }

      dfs_clock = 0;
      dfs(s, s, 0);

      build_lca();

      for (int i = 1; i <= m; ++i) {
        cin >> u >> v;
        cout << LCA(u, v) << '\n';
      }

      return 0;
    }
    ```

## Practice Problems

-   [Ancestor and Descendant Queries](https://loj.ac/problem/10135)
-   [Cargo Transportation](https://loj.ac/problem/2610)
-   [Distance Between Points](https://loj.ac/problem/10130)

## References

-   [Niche Technology — DFS Order to Find LCA by Alex\_Wei - Luogu](https://www.luogu.com.cn/article/pu52m9ue)
