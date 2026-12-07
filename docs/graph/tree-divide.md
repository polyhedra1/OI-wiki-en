## Centroid Decomposition

Centroid decomposition is suitable for solving large-scale tree path queries and information problems.

??? note "Example 1 [Luogu P3806 [Template] Centroid Decomposition 1](https://www.luogu.com.cn/problem/P3806)"
    Given a weighted tree with $n$ vertices and $m$ queries. Each query gives a value $k$, and asks whether there exists a pair of vertices on the tree whose distance is $k$.
    
    $n \le 10000, m \le 100, k \le 10000000$

We first arbitrarily choose a node as the root node $\mathit{rt}$. All paths completely located within its subtree can be divided into two categories: paths that pass through the current root node, and paths that do not pass through the current root node. Paths passing through the current root node can be further divided into two types: paths with one endpoint being the root node, and paths where neither endpoint is the root node. The latter can be formed by combining two paths belonging to the former type. Therefore, for the chosen root node $rt$, we first calculate the contribution to the answer from paths within its subtree that pass through this node, and then recursively process its subtrees to calculate the contribution from paths that do not pass through this node.

In this problem, for paths passing through the root node $\mathit{rt}$, we first iterate over all its child nodes $\mathit{ch}$. Taking $\mathit{ch}$ as the root, we calculate the distances from all nodes in the subtree of $\mathit{ch}$ to $\mathit{rt}$. Let the distance from node $i$ to the current root node $rt$ be $\mathit{dist}_i$, and let $\mathit{tf}_d$ indicate whether there exists a previously processed node $v$ in the subtrees such that $\mathit{dist}_v = d$. If a query value $k$ satisfies $\mathit{tf}_{k - \mathit{dist}_i} = \text{true}$, then a path of length $k$ exists. After calculating whether the edges connected in the subtree of $\mathit{ch}$ can form valid answers, we add these new distances into the $\mathit{tf}$ array.

Note that when clearing the $\mathit{tf}$ array, you should not directly use `memset`. Instead, you should push the previously occupied indices of $\mathit{tf}$ into a queue and clear them one by one. This is necessary to guarantee the time complexity.

During the centroid decomposition process, all recursive steps in each level together process each node once. Assuming there are $h$ recursive levels in total, the overall time complexity is $O(hn)$.

If we always choose the [centroid](./tree-centroid.md) of the subtree as the root node at each step, we can minimize the recursion depth, achieving a time complexity of $O(n \log n)$. Therefore, centroid decomposition is also commonly referred to as **centroid decomposition** of a tree in the international competitive programming community.

Please note that after re-selecting a root node, you must recalculate the subtree sizes; otherwise, a seemingly minor modification might cause incorrect time complexity or compromise correctness.

??? note "Reference Code"
    ```cpp
    /* size handles subtree d[], component size cnt
       dp max subtree f[], centroid rot
       get calculates distances to centroid t[], top
       calc centroid decomposition bu[] length bucket
       hd to nx wg forward star graph representation
       ak[] as[] offline query processing
       ok[] centroids already processed in decomposition
     */
    #include <iostream>
    const int N = 1e4 + 4, M = 105, Q = 1e7 + 7;
    int n, m, hd[N], to[N * 2], nx[N * 2], wg[N * 2];
    int ak[M], d[N], f[N], t[N], top, cnt, rot;
    bool as[M], ok[N], bu[Q];

    int size(int u, int pa) {
      cnt++, d[u] = 1;
      for (int p = hd[u]; ~p; p = nx[p])
        if (to[p] != pa && !ok[to[p]]) d[u] += size(to[p], u);
      return d[u];
    }

    void dp(int u, int pa) {
      f[u] = cnt - d[u];
      for (int p = hd[u]; ~p; p = nx[p])
        if (to[p] != pa && !ok[to[p]]) {
          f[u] = std::max(f[u], d[to[p]]);
          dp(to[p], u);
        }
      if (f[u] < f[rot]) rot = u;
    }

    void get(int u, int pa, int dis) {
      t[top++] = dis;
      for (int p = hd[u]; ~p; p = nx[p])
        if (to[p] != pa && !ok[to[p]]) get(to[p], u, dis + wg[p]);
    }

    void calc(int u) {
      cnt = 0, size(u, u);
      rot = u, dp(u, u);
      bu[0] = true, t[0] = 0, top = 1;
      for (int p = hd[rot], i; ~p; p = nx[p])
        if (!ok[to[p]]) {
          i = top, get(to[p], rot, wg[p]);
          for (int q = 0; q < m; q++)
            for (int j = i; j < top && !as[q]; j++)
              if (ak[q] >= t[j]) as[q] = bu[ak[q] - t[j]];
          --i;
          while (++i < top)
            if (t[i] < Q) bu[t[i]] = true;
        }
      while (top--)
        if (t[top] < Q) bu[t[top]] = false;
      ok[rot] = true;
      for (int p = hd[rot]; ~p; p = nx[p])
        if (!ok[to[p]]) calc(to[p]);
    }

    int main() {
      std::cin >> n >> m;
      for (int i = 1; i <= n; i++) hd[i] = -1;
      for (int i = 0, u, v; i + 2 < n * 2;) {
        std::cin >> u >> v >> wg[i];
        wg[i + 1] = wg[i];
        to[i] = v, nx[i] = hd[u], hd[u] = i++;
        to[i] = u, nx[i] = hd[v], hd[v] = i++;
      }
      for (int i = 0; i < m; i++) std::cin >> ak[i];
      calc(1);
      for (int i = 0; i < m; i++) std::cout << (as[i] ? "AYE\n" : "NAY\n");
    }
    ```

??? note "Example 2 [Luogu P4178 Tree](https://www.luogu.com.cn/problem/P4178)"
    Given a weighted tree with $n$ vertices and a value $k$, find the number of vertex pairs on the tree whose distance is less than or equal to $k$.
    
    $n \le 40000, k \le 20000, w_i \le 1000$

Since we are querying the number of vertex pairs with tree distances in the range $[0, k]$, we can use a Segment Tree to support maintenance and queries.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstring>
    #include <iostream>
    #include <queue>
    using namespace std;
    constexpr long long MAXN = 2000010;
    constexpr long long inf = 2e9;
    long long n, a, b, c, q, rt, siz[MAXN], maxx[MAXN], dist[MAXN];
    long long cur, h[MAXN], nxt[MAXN], p[MAXN], w[MAXN], ret;
    bool vis[MAXN];

    void add_edge(long long x, long long y, long long z) {
      cur++;
      nxt[cur] = h[x];
      h[x] = cur;
      p[cur] = y;
      w[cur] = z;
    }

    long long sum;

    void calcsiz(long long x, long long fa) {
      siz[x] = 1;
      maxx[x] = 0;
      for (long long j = h[x]; j; j = nxt[j])
        if (p[j] != fa && !vis[p[j]]) {
          calcsiz(p[j], x);
          maxx[x] = max(maxx[x], siz[p[j]]);
          siz[x] += siz[p[j]];
        }
      maxx[x] = max(maxx[x], sum - siz[x]);
      if (maxx[x] < maxx[rt]) rt = x;
    }

    long long dd[MAXN], cnt;

    void calcdist(long long x, long long fa) {
      dd[++cnt] = dist[x];
      for (long long j = h[x]; j; j = nxt[j])
        if (p[j] != fa && !vis[p[j]])
          dist[p[j]] = dist[x] + w[j], calcdist(p[j], x);
    }

    queue<long long> tag;

    struct segtree {
      long long cnt, rt, lc[MAXN], rc[MAXN], sum[MAXN];

      void clear() {
        while (!tag.empty()) update(rt, 1, 20000000, tag.front(), -1), tag.pop();
        cnt = 0;
      }

      void print(long long o, long long l, long long r) {
        if (!o || !sum[o]) return;
        if (l == r) {
          cout << l << ' ' << sum[o] << '\n';
          return;
        }
        long long mid = (l + r) >> 1;
        print(lc[o], l, mid);
        print(rc[o], mid + 1, r);
      }

      void update(long long& o, long long l, long long r, long long x,
                  long long v) {
        if (!o) o = ++cnt;
        if (l == r) {
          sum[o] += v;
          if (!sum[o]) o = 0;
          return;
        }
        long long mid = (l + r) >> 1;
        if (x <= mid)
          update(lc[o], l, mid, x, v);
        else
          update(rc[o], mid + 1, r, x, v);
        sum[o] = sum[lc[o]] + sum[rc[o]];
        if (!sum[o]) o = 0;
      }

      long long query(long long o, long long l, long long r, long long ql,
                      long long qr) {
        if (!o) return 0;
        if (r < ql || l > qr) return 0;
        if (ql <= l && r <= qr) return sum[o];
        long long mid = (l + r) >> 1;
        return query(lc[o], l, mid, ql, qr) + query(rc[o], mid + 1, r, ql, qr);
      }
    } st;

    void dfz(long long x, long long fa) {
      // tf[0]=true;tag.push(0);
      st.update(st.rt, 1, 20000000, 1, 1);
      tag.push(1);
      vis[x] = true;
      for (long long j = h[x]; j; j = nxt[j])
        if (p[j] != fa && !vis[p[j]]) {
          dist[p[j]] = w[j];
          calcdist(p[j], x);
          for (long long k = 1; k <= cnt; k++)
            if (q - dd[k] >= 0)
              ret += st.query(st.rt, 1, 20000000, max(0ll, 1 - dd[k]) + 1,
                              max(0ll, q - dd[k]) + 1);
          for (long long k = 1; k <= cnt; k++)
            st.update(st.rt, 1, 20000000, dd[k] + 1, 1), tag.push(dd[k] + 1);
          cnt = 0;
        }
      st.clear();
      for (long long j = h[x]; j; j = nxt[j])
        if (p[j] != fa && !vis[p[j]]) {
          sum = siz[p[j]];
          rt = 0;
          maxx[rt] = inf;
          calcsiz(p[j], x);
          calcsiz(rt, -1);
          dfz(rt, x);
        }
    }

    signed main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n;
      for (long long i = 1; i < n; i++)
        cin >> a >> b >> c, add_edge(a, b, c), add_edge(b, a, c);
      cin >> q;
      rt = 0;
      maxx[rt] = inf;
      sum = n;
      calcsiz(1, -1);
      calcsiz(rt, -1);
      dfz(rt, -1);
      cout << ret << '\n';
      return 0;
    }
    ```

??? note "Example 3 [Luogu P2664 Tree Game](https://www.luogu.com.cn/problem/P2664)"
    Given a tree where each node has a given color, let $s(i, j)$ be the number of distinct colors on the path from $i$ to $j$, and let $\mathit{sum}_i = \sum_{j=1}^n s(i, j)$. For all $1 \le i \le n$, find $sum_i$. ($1 \le n, c_i \le 10^5$)

This problem heavily tests the understanding and application of the centroid decomposition ideology, making it suitable as a relatively difficult example and practice problem for centroid decomposition.

First, we need to think about a transformation. The problem defines $\mathit{sum}_i$ as the sum of the number of colors on paths from $i$ to all nodes. However, using this definition directly makes it difficult to aggregate answers during centroid decomposition because it is hard to merge the information from two subtrees originating from the current root. Therefore, we think about transforming the meaning of $\mathit{sum}_i$. For each color $j$, let $\mathit{cnt}_j$ be the number of paths that have one endpoint at $i$ and contain color $j$. Then $\mathit{sum}_i$ is actually $\sum \mathit{cnt}_j$. This step of transformation changes our perspective to consider the contribution of each color to $\mathit{sum}_i$. Moreover, $\mathit{cnt}_j$ is quite easy to compute: whenever we encounter a new color, we simply perform $\mathit{cnt}_{\mathit{col}_u} += \mathit{size}_u$, where $\mathit{size}_u$ is the size of the subtree of $u$, meaning that all nodes in this subtree contribute to $u$'s answer for this color.

Considering the centroid decomposition process, we only need to separately compute and sum up:

1. The contributions to the root from paths in the subtrees that have the current root node as one endpoint.
2. The contributions to each node in the subtrees from paths whose LCA is the current root node.

The first part is relatively easy to handle. Since the recursion depth of centroid decomposition does not exceed $\log n$, and each level can traverse all subtrees, we can compute the answers along the way according to the definition of $\mathit{sum}_i$ during the traversal.

As for the second part, let $d$ be a child of the current root node $u$, and let $v$ be any node in the subtree of $d$. Then the answer for $v$ can be divided into two parts:

1. The colors that appear on the path $(u, v)$. Let the number of such colors be $\mathit{num}$, and let the total size of all subtrees of $u$ except $d$ be $\mathit{siz1}$. Then the contribution of these appearing colors to $v$'s answer is $\mathit{num} \times \mathit{siz1}$.
2. The colors $j$ that do not appear on the path $(u, v)$. Their contributions come from the $\mathit{cnt}_j$ values of all subtrees of $u$ except $d$. This part of the answer is $\sum_{j \notin (u, v)} \mathit{cnt}_j$.

The above summarizes the entire counting logic. For implementation details, please refer to the reference code.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    using namespace std;
    #define rep(i, a, b) for (int i = (a); i <= (b); ++i)
    constexpr int N = 200005;
    int h[N], nxt[N * 2], to[N * 2], c[N], gr;

    void tu(int x, int y) { to[++gr] = y, nxt[gr] = h[x], h[x] = gr; }

    using ll = long long;
    int n, nn, siz[N], mn, rt;
    bool vis[N];

    void get_root(int u, int f) {
      siz[u] = 1;
      int mx = 0;
      for (int i = h[u]; i; i = nxt[i]) {
        int d = to[i];
        if (vis[d] || d == f) continue;
        get_root(d, u);
        siz[u] += siz[d];
        mx = max(mx, siz[d]);
      }
      mx = max(mx, nn - siz[u]);
      if (mx < mn) mn = mx, rt = u;
    }

    ll ans[N], sum;
    int cnt[N], v[N];
    // sum dynamically tracks the sum of cnt[i]
    int nowrt;

    void get_dis(int u, int f, int now) {  // now is the number of colors on the current tree path (excluding u)
      siz[u] = 1;
      if (!v[c[u]]) {
        sum -= cnt[c[u]];  // subtract color information already appeared in previous subtrees
        now++;
      }
      v[c[u]]++;
      ans[u] += sum + now * siz[nowrt];  // calculate the contribution of paths passing through u to u
      for (int i = h[u]; i; i = nxt[i]) {
        int d = to[i];
        if (d == f || vis[d]) continue;
        get_dis(d, u, now);
        siz[u] += siz[d];
      }
      v[c[u]]--;
      if (!v[c[u]]) {
        sum += cnt[c[u]];  // backtrack
      }
    }

    void get_cnt(int u, int f) {
      if (!v[c[u]]) {
        cnt[c[u]] += siz[u];
        sum += siz[u];  // integrate information of the just-traversed subtree into cnt[i] and sum
      }
      v[c[u]]++;
      for (int i = h[u]; i; i = nxt[i]) {
        int d = to[i];
        if (vis[d] || d == f) continue;
        get_cnt(d, u);
      }
      v[c[u]]--;
    }

    void clear(int u, int f, int now) {
      if (!v[c[u]]) now++;
      v[c[u]]++;
      ans[u] -= now;
      ans[nowrt] += now;
      for (int i = h[u]; i; i = nxt[i]) {
        int d = to[i];
        if (vis[d] || d == f) continue;
        clear(d, u, now);
      }
      v[c[u]]--;
      cnt[c[u]] = 0;
    }

    void clear2(int u, int f) {
      cnt[c[u]] = 0;
      for (int i = h[u]; i; i = nxt[i]) {
        int d = to[i];
        if (vis[d] || d == f) continue;
        clear2(d, u);
      }
    }

    int son[N];

    void divid(int u) {
      vis[u] = true;
      int tot = 0;
      nowrt = u;
      ans[u]++;
      for (int i = h[u]; i; i = nxt[i]) {
        if (vis[to[i]]) continue;
        son[++tot] = to[i];
      }
      siz[u] = sum = cnt[c[u]] = 1;
      v[c[u]]++;
      rep(i, 1, tot) {  // calculate the contribution produced by combinations of nodes in each subtree and all its preceding subtrees
        int d = son[i];
        get_dis(d, u, 0);
        get_cnt(d, u);
        siz[u] += siz[d];
        cnt[c[u]] += siz[d];
        sum += siz[d];
      }
      clear2(u, 0);  // clear arrays, remember not to use memset
      siz[u] = sum = cnt[c[u]] = 1;
      for (int i = tot; i >= 1;
           --i) {  // calculate the contribution produced by combinations of nodes in each subtree and all its subsequent subtrees
        int d = son[i];
        get_dis(d, u, 0);
        get_cnt(d, u);
        siz[u] += siz[d];
        cnt[c[u]] += siz[d];
        sum += siz[d];
      }
      v[c[u]]--;
      clear(u, 0, 0);                      // clear while calculating answers
      for (int i = h[u]; i; i = nxt[i]) {  // continue with centroid decomposition downwards
        int d = to[i];
        if (vis[d]) continue;
        nn = siz[d], mn = n + 1, rt = 0;
        get_root(d, u);
        divid(rt);
      }
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n;
      int u, v;
      rep(i, 1, n) cin >> c[i];
      rep(i, 2, n) cin >> u >> v, tu(u, v), tu(v, u);
      rt = 0, nn = n, mn = n + 1;
      get_root(1, 0);
      divid(rt);
      rep(i, 1, n) cout << ans[i] << '\n';
      return 0;
    }
    ```

## Divide and Conquer on Edges (Edge Decomposition)

Similar to centroid decomposition above, we pick an edge to divide the tree into two parts as evenly as possible (making the $\mathit{size}$ of the two subtrees connected by the edge as close as possible). Then we recursively process the left and right subtrees and aggregate the information.

However, this does not always work. Consider a star graph:

![Star Graph](./images/tree-divide1.svg)

We find that when a node has multiple children with similar $\mathit{size}$, the time complexity of applying edge decomposition becomes unacceptable.

If this graph is a binary tree, we can avoid the pitfalls of applying edge decomposition to a star graph as described above. Therefore, we consider transforming a multi-way tree into a binary tree.

Clearly, we only need to build the tree in a way similar to a Segment Tree, like this:

![Building the Tree](./images/tree-divide2.svg)

The newly created nodes can be assigned appropriate information according to the problem requirements. For example: when counting path lengths, assign weight $1$ to original edges and weight $0$ to newly created edges.

Analyzing the complexity, we find that at most $O(n)$ nodes are added, so the total complexity is $O(n \log n)$.

Almost all problems solvable by centroid decomposition can also be solved by edge decomposition (though there may be a constant factor gap, it usually doesn't get TLE), so we won't list example problems here.

## Centroid Tree

A centroid tree is a reconstructed tree obtained by modifying the original tree structure so that the tree height is stably $\log n$.

It is commonly used to solve update-inclusive problems that are independent of the original tree structure.

### Algorithm Analysis

We reconstruct the original tree using centroid decomposition, choosing the centroid as the decomposition center at each step.

We establish a parent-child relationship between the centroid found at the current step and the centroid of the previous level, forming a tree of height $\log n$.

Since the tree has a height of $\log n$, many brute-force approaches that were originally inefficient now achieve correct complexity on the centroid tree.

### Code Implementation

Here is a small trick: subtract the size of the heavy child of the previous-level node from the total size $\mathit{tot}$ of the previous level to get the total size of the current level. This way, finding the centroid only requires a single DFS.

???+ note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    #include <vector>
    using namespace std;
    
    using IT = vector<int>::iterator;
    
    struct Edge {
      int to, nxt, val;
    
      Edge() {}
    
      Edge(int to, int nxt, int val) : to(to), nxt(nxt), val(val) {}
    } e[300010];
    
    int head[150010], cnt;
    
    void addedge(int u, int v, int val) {
      e[++cnt] = Edge(v, head[u], val);
      head[u] = cnt;
    }
    
    int siz[150010], son[150010];
    bool vis[150010];
    
    int tot, lasttot;
    int maxp, root;
    
    void getG(int now, int fa) {
      siz[now] = 1;
      son[now] = 0;
      for (int i = head[now]; i; i = e[i].nxt) {
        int vs = e[i].to;
        if (vs == fa || vis[vs]) continue;
        getG(vs, now);
        siz[now] += siz[vs];
        son[now] = max(son[now], siz[vs]);
      }
      son[now] = max(son[now], tot - siz[now]);
      if (son[now] < maxp) {
        maxp = son[now];
        root = now;
      }
    }
    
    struct Node {
      int fa;
      vector<int> anc;
      vector<int> child;
    } nd[150010];
    
    int build(int now, int ntot) {
      tot = ntot;
      maxp = 0x7f7f7f7f;
      getG(now, 0);
      int g = root;
      vis[g] = true;
      for (int i = head[g]; i; i = e[i].nxt) {
        int vs = e[i].to;
        if (vis[vs]) continue;
        int tmp = build(vs, ntot - son[vs]);
        nd[tmp].fa = now;
        nd[now].child.push_back(tmp);
      }
      return g;
    }
    
    int virtroot;
    
    int main() {
      int n;
      cin >> n;
      for (int i = 1; i < n; i++) {
        int u, v, val;
        cin >> u >> v >> val;
        addedge(u, v, val);
        addedge(v, u, val);
      }
      virtroot = build(1, n);
    }
    ```
