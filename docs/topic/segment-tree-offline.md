author: xiezheyuan

Problems combining a segment tree with offline queries also appear in the OI field. This technique is also known as Segment Tree Divide and Conquer (or Segment Tree Beats / History on Segment Tree, but specifically referred to as Segment Tree Divide and Conquer).

If you need to maintain some information that appears only within a certain time interval, and you need to answer queries about the state of the information at specific moments in an offline setting, you can consider using the segment tree divide and conquer technique.

In fact, segment tree divide and conquer is commonly used for the following purposes:

1.  Simulating deletion operations using data structures that do not support deletions but support rollbacks. For example, a naive DSU cannot efficiently support edge deletions.
2.  Computing data with different attributes separately. For instance, when you need to find the answer for all data excluding a specific color.

If you don't quite understand this right now, it doesn't matter; we will illustrate both of these uses through example problems.

## Algorithm

First, we build a segment tree to maintain time intervals, where each node maintains a `vector` to store the information present during that time interval.

Inserting a piece of information into the segment tree is similar to range updates in a standard segment tree.

Next, we consider how to process the union of information for each time interval. We consider dividing and conquering starting from the root node, maintaining the current union of information. Upon arriving at any node, we merge all information stored at that node. When backtracking, we roll back the contribution of this part. Finally, the union of information when we reach the leaf nodes will be the corresponding answers.

If the time complexity of modifying the information is $O(T(n))$, we can use a stack to preserve changes and roll back in $O(T(n))$ time complexity. Rollbacks do not maintain amortized time complexity.

The total time complexity of the entire divide and conquer process is $O(n\log n(T(n) + M(n)))$, where $O(M(n))$ is the time complexity of merging information, and the space complexity is $O(n\log n)$.

??? note "Implementation"
    ```cpp
    #define ls (i << 1)
    #define rs (i << 1 | 1)
    #define mid ((l + r) >> 1)
    
    vector<Object> tree[N << 2];  // Segment tree
    
    void update(int ql, int qr, Object obj, int i, int l, int r) {  // Insert
      if (ql <= l && r <= qr) {
        tree[i].push_back(obj);
        return;
      }
      if (ql <= mid) update(ql, qr, obj, ls, l, mid);
      if (qr > mid) update(ql, qr, obj, rs, mid + 1, r);
    }
    
    stack<Object> sta;  // Stack used for rollback
    Object now;         // Current information union
    Object ans[N];      // Answer
    
    void solve(int i, int l, int r) {
      auto lvl = sta.size();  // Record the target rollback state index
      for (Object x : tree[i]) sta.push(now), now = Merge(now, x);  // Merge information
      if (l == r)
        ans[l] = now;  // Record the answer at time l
      else
        solve(ls, l, mid), solve(rs, mid + 1, r);  // Divide and conquer
      while (sta.size() != lvl) {                  // Rollback information
        now = sta.top();
        sta.pop();
      }
    }
    ```

## Example Problems

???+ note "[Luogu P5787 Bipartite Graph / [Template] Segment Tree Divide and Conquer](https://www.luogu.com.cn/problem/P5787)"
    You need to maintain an undirected graph with $n$ vertices and $m$ edges. The $i$-th edge is $(x_i, y_i)$, which appears during the time interval $[l_i, r_i)$ and disappears at all other times.
    
    For each time unit, output `Yes` if the graph is a bipartite graph at that moment, and `No` otherwise.
    
    ??? note "Solution"
        Use an augmented DSU (DSU with parity/colors) to maintain whether a graph is a bipartite graph, and then apply segment tree divide and conquer.
        
        Note that rollback-capable DSUs cannot use path compression; they must use union by rank.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        #include <stack>
        #include <vector>
        #define ls (i << 1)
        #define rs (i << 1 | 1)
        #define mid ((l + r) >> 1)
        using namespace std;

        int n, m, k;
        constexpr int N = 2e5 + 5;
        int fa[N << 1], siz[N << 1];

        struct UndoObject {
          int pos, val;

          UndoObject(int p, int v) { pos = p, val = v; }
        };

        stack<UndoObject> undo_sz, undo_fa;

        int find(int x) {
          if (fa[x] == x)
            return x;
          else
            return find(fa[x]);
        }

        void merge(int u, int v) {
          int x = find(u), y = find(v);
          if (x == y) return;
          if (siz[x] < siz[y]) {
            swap(x, y);
          }
          undo_sz.push(UndoObject(x, siz[x]));
          siz[x] += siz[y];
          undo_fa.push(UndoObject(y, fa[y]));
          fa[y] = x;
        }

        void undo() {
          fa[undo_fa.top().pos] = undo_fa.top().val;
          undo_fa.pop();
          siz[undo_sz.top().pos] = undo_sz.top().val;
          undo_sz.pop();
        }

        vector<int> tree[N << 2];

        void update(int ql, int qr, int v, int i, int l, int r) {
          if (ql <= l && r <= qr) {
            tree[i].push_back(v);
            return;
          }
          if (ql <= mid) update(ql, qr, v, ls, l, mid);
          if (qr > mid) update(ql, qr, v, rs, mid + 1, r);
        }

        struct edge {
          int u, v;
        } g[N];

        vector<bool> ret;

        void solve(int i, int l, int r) {
          auto level = undo_fa.size();
          bool ans = true;
          for (int u : tree[i]) {
            int a = find(g[u].u);
            int b = find(g[u].v);
            if (a == b) {
              for (int k = l; k <= r; k++) {
                ret.push_back(false);
              }
              ans = false;
              break;
            }
            merge(g[u].u, g[u].v + n);
            merge(g[u].v, g[u].u + n);
          }
          if (ans) {
            if (l == r) {
              ret.push_back(true);
            } else {
              solve(ls, l, mid);
              solve(rs, mid + 1, r);
            }
          }
          while (undo_fa.size() > level) {
            undo();
          }
        }

        signed main() {
          cin >> n >> m >> k;
          for (int i = 1; i <= (n << 1); i++) {
            fa[i] = i;
            siz[i] = 1;
          }
          for (int i = 1, l, r; i <= m; i++) {
            cin >> g[i].u >> g[i].v >> l >> r;
            update(l + 1, r, i, 1, 1, k);
          }
          solve(1, 1, k);
          for (bool i : ret) {
            cout << (i ? "Yes" : "No") << '\n';
          }
          return 0;
        }
        ```

???+ note "Color Restrictions"
    An undirected graph with $n$ vertices and $m$ edges has $k$ colors numbered $0 \sim k-1$, and each edge has a color.
    
    For each color, determine whether the graph remains connected if all edges of that color are removed, and whether it is a tree.
    
    Output the number of colors whose removal leaves the graph connected, and the number of colors whose removal leaves the graph a tree.
    
    ??? note "Solution"
        For each color, set up a time interval where edges of this color are absent while all other edges are present. Maintain this with a DSU.
    
    ??? note "Reference Code"
        ```cpp
        #include <bitset>
        #include <iostream>
        #include <stack>
        #include <vector>
        #define ls (i << 1)
        #define rs (i << 1 | 1)
        #define mid ((l + r) >> 1)
        using namespace std;

        int n, m, k;
        constexpr int N = 1e5 + 5;

        struct edge {
          int u, v, c;
        } g[N];

        vector<int> t[N << 2];
        int fa[N], siz[N], cnt[N];

        void update(int ql, int qr, int v, int i, int l, int r) {
          if (ql > qr) return;
          if (ql <= l && r <= qr) {
            t[i].push_back(v);
            return;
          }
          if (ql <= mid) update(ql, qr, v, ls, l, mid);
          if (qr > mid) update(ql, qr, v, rs, mid + 1, r);
        }

        stack<pair<int, int>> fas, sizs;

        int find(int x) { return fa[x] == x ? x : find(fa[x]); }

        void merge(int u, int v) {
          int fu = find(u), fv = find(v);
          if (fu == fv) return;
          if (siz[fu] < siz[fv]) swap(fu, fv);
          fas.push(make_pair(fv, fa[fv]));
          fa[fv] = fu;
          sizs.push(make_pair(fu, siz[fu]));
          siz[fu] += siz[fv];
        }

        bitset<N> ans;

        void solve(int i, int l, int r) {
          unsigned lvl = fas.size();
          for (int eg : t[i]) merge(g[eg].u, g[eg].v);
          if (l == r)
            ans[l] = (siz[find(1)] == n);
          else
            solve(ls, l, mid), solve(rs, mid + 1, r);
          while (fas.size() != lvl) {
            auto p1 = fas.top(), p2 = sizs.top();
            fas.pop(), sizs.pop();
            fa[p1.first] = p1.second;
            siz[p2.first] = p2.second;
          }
        }

        signed main() {
          ios::sync_with_stdio(false);
          cin.tie(nullptr);
          cin >> n >> m >> k;
          for (int i = 1; i <= m; i++) {
            cin >> g[i].u >> g[i].v >> g[i].c;
            g[i].c++;
            update(1, g[i].c - 1, i, 1, 1, k);
            update(g[i].c + 1, k, i, 1, 1, k);
            cnt[g[i].c]++;
          }
          for (int i = 1; i <= n; i++) {
            fa[i] = i;
            siz[i] = 1;
          }
          solve(1, 1, k);
          int ans1 = 0, ans2 = 0;
          for (int i = 1; i <= k; i++) {
            ans1 += ans[i];
            ans2 += (ans[i] && (m - cnt[i]) == (n - 1));
          }
          cout << ans1 << ' ' << ans2;
          return 0;
        }
        ```

???+ note "[Luogu P4219 [BJOI2014] Great Fusion](https://www.luogu.com.cn/problem/P4219)"
    You need to maintain a forest of $n$ vertices, initially consisting of isolated points.
    
    There are $q$ operations supporting:
    
    -   `A x y` Add an edge $(x, y)$.
    -   `Q x y` Output the number of paths passing through the edge $(x, y)$.
    
    Offline processing is allowed.
    
    ??? note "Solution"
        Since offline processing is allowed, we can think of segment tree divide and conquer.
        
        Then consider how to support the `Q` operation. If the edge $(x, y)$ does not exist, the answer is the size of the connected component containing $x$ multiplied by the size of the connected component containing $y$. This can be maintained using a DSU.
        
        Therefore, you can split the query `Q` into three time points: $k-1, k, k+1$. Here, $k-1$ is the end time of this edge, and $k+1$ is the start time of this edge. Thus, at time $k$, this edge does not exist, which perfectly answers the query.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        #include <map>
        #include <stack>
        #include <vector>
        #define ls (i << 1)
        #define rs (i << 1 | 1)
        #define mid ((l + r) >> 1)
        using namespace std;

        int n, m;
        constexpr int N = 1e5 + 5;
        int fa[N], siz[N], tim;

        struct UndoObject {
          int pos, val;

          UndoObject(int p, int v) { pos = p, val = v; }
        };

        stack<UndoObject> undo_sz, undo_fa;

        int find(int x) {
          if (fa[x] == x)
            return x;
          else
            return find(fa[x]);
        }

        void merge(int u, int v) {
          int x = find(u), y = find(v);
          if (x == y) return;
          if (siz[x] < siz[y]) {
            swap(x, y);
          }
          undo_sz.push(UndoObject(x, siz[x]));
          siz[x] += siz[y];
          undo_fa.push(UndoObject(y, fa[y]));
          fa[y] = x;
        }

        void undo() {
          fa[undo_fa.top().pos] = undo_fa.top().val;
          undo_fa.pop();
          siz[undo_sz.top().pos] = undo_sz.top().val;
          undo_sz.pop();
        }

        vector<pair<int, int>> tree[N << 4];

        void update(int ql, int qr, pair<int, int> v, int i, int l, int r) {
          if (ql <= l && r <= qr) {
            tree[i].push_back(v);
            return;
          }
          if (ql <= mid) update(ql, qr, v, ls, l, mid);
          if (qr > mid) update(ql, qr, v, rs, mid + 1, r);
        }

        map<pair<int, int>, int> tims;

        struct ops {
          int l, r;
          pair<int, int> v;
        } opp[N << 3];

        int opcnt;
        map<int, int> queries;
        map<int, pair<int, int>> querylr;
        int ans[N << 3];

        void solve(int i, int l, int r) {
          auto level = undo_fa.size();
          for (auto u : tree[i]) {
            merge(u.first, u.second);
          }
          if (l == r) {
            if (queries[l]) {
              int x = querylr[l].first;
              int y = querylr[l].second;
              // cout<<siz[find(x)]<<' '<<siz[find(y)]<<'\n';
              ans[l] = siz[find(x)] * siz[find(y)];
            }
          } else {
            solve(ls, l, mid);
            solve(rs, mid + 1, r);
          }
          while (undo_fa.size() > level) {
            undo();
          }
        }

        signed main() {
          ios::sync_with_stdio(false);
          cin.tie(nullptr);
          cin >> n >> m;
          for (int i = 1; i <= n; i++) {
            fa[i] = i;
            siz[i] = 1;
          }
          while (m--) {
            char op;
            int x, y;
            cin >> op >> x >> y;
            if (op == 'A') {
              tims[make_pair(x, y)] = ++tim;
            } else {
              pair<int, int> xy = make_pair(x, y);
              opp[++opcnt] = {tims[xy], (++tim), xy};
              queries[++tim] = 1;
              // cout<<tim<<'\n';
              querylr[tim] = xy;
              tims[xy] = ++tim;
            }
          }
          int tm = ++tim;
          for (auto i : tims) {
            opp[++opcnt] = {tims[i.first], tm, i.first};
          }
          for (int i = 1; i <= opcnt; i++) {
            // cout<<opp[i].l<<' '<<opp[i].r<<' '<<opp[i].v.first<<'
            // '<<opp[i].v.second<<'\n';
            update(opp[i].l, opp[i].r, opp[i].v, 1, 1, tim);
          }
          // cout<<tim<<'\n';
          solve(1, 1, tim);
          for (int i = 1; i <= tim; i++) {
            if (queries[i]) {
              cout << ans[i] << "\n";
            }
          }
          return 0;
        }
        ```

???+ note "[Luogu P2056 [ZJOI2007] Hide and Seek](https://www.luogu.com.cn/problem/P2056)"
    Given a tree with $n$ vertices, each vertex can be colored black or white. Initially, all vertices are black. There are $q$ operations supporting:
    
    -   `C x` Toggle the color of the $x$-th vertex.
    -   `G` Query the maximum distance between two black vertices on the tree. Specifically, if no black vertices exist, output $-1$.
    
    Offline processing is allowed.
    
    ??? note "Solution"
        First, consider how to maintain the diameter of a point set on a tree. We have the following deduction:
        
        > For a set $S$ and a single-point set $\{P\}$. If the diameter of set $S$ is $(U, V)$, then the diameter of the point set $S \cup \{P\}$ can only be among $(U, V)$, $(U, P)$, or $(V, P)$.
        
        Returning to the original problem, we can maintain the set of black vertices and the time intervals during which each vertex belongs to the set of black vertices (specifically, we can use a bucket to record the last time it entered the black vertex set).
        
        Then it naturally occurs to us to go offline and insert all time intervals into a segment tree. Then, we perform a divide and conquer on the segment tree. Each node on the segment tree records the new points added to the point set during the current time interval. For the newly added points, we can use the deduction above to find the two endpoints of the diameter for the new point set.
        
        Rollback is trivial; just maintain a stack to record the changes in the endpoints of the diameter.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <bitset>
        #include <iostream>
        #include <stack>
        #include <vector>
        #define ls (i << 1)
        #define rs (i << 1 | 1)
        #define mid ((l + r) >> 1)
        using namespace std;

        constexpr int N = 5e5 + 5, M = 5e5 + 5;

        int siz[N], dep[N], father[N], top[N], son[N];
        int n, q;

        struct edge {
          int nxt, to;
        } g[N << 1];

        int head[N], ec;

        void add(int u, int v) {
          g[++ec].nxt = head[u];
          g[ec].to = v;
          head[u] = ec;
        }

        void dfs1(int u, int fa) {
          dep[u] = dep[fa] + 1;
          siz[u] = 1;
          father[u] = fa;
          for (int i = head[u]; i; i = g[i].nxt) {
            int v = g[i].to;
            if (v == fa) continue;
            dfs1(v, u);
            siz[u] += siz[v];
            if (siz[son[u]] < siz[v]) son[u] = v;
          }
        }

        void dfs2(int u, int fa) {
          if (son[u]) {
            top[son[u]] = top[u];
            dfs2(son[u], u);
          }
          for (int i = head[u]; i; i = g[i].nxt) {
            int v = g[i].to;
            if (v == fa || v == son[u]) continue;
            top[v] = v;
            dfs2(v, u);
          }
        }

        int lca(int x, int y) {
          while (top[x] != top[y]) {
            if (dep[top[x]] < dep[top[y]]) swap(x, y);
            x = father[top[x]];
          }
          return dep[x] < dep[y] ? x : y;
        }

        int dis(int x, int y) { return dep[x] + dep[y] - (dep[lca(x, y)] << 1); }

        vector<int> t[N << 2];

        void update(int ql, int qr, int v, int i, int l, int r) {
          if (ql <= l && r <= qr) {
            t[i].push_back(v);
            return;
          }
          if (ql <= mid) update(ql, qr, v, ls, l, mid);
          if (qr > mid) update(ql, qr, v, rs, mid + 1, r);
        }

        stack<pair<int, int>> stk;
        int u, v;
        int ans[M];

        void solve(int i, int l, int r) {
          auto lvl = stk.size();
          for (int x : t[i]) {
            stk.push(make_pair(u, v));
            if (!u && !v)
              u = x, v = x;
            else {
              vector<int> vct = {dis(u, v), dis(u, x), dis(v, x)};
              sort(vct.begin(), vct.end(), greater<int>());
              if (vct[0] == dis(u, x))
                v = x;
              else if (vct[0] == dis(x, v))
                u = x;
            }
          }
          if (l == r)
            ans[l] = (!u || !v) ? -1 : dis(u, v);
          else
            solve(ls, l, mid), solve(rs, mid + 1, r);
          while (stk.size() != lvl) {
            auto top = stk.top();
            u = top.first, v = top.second;
            stk.pop();
          }
        }

        int lst[N];
        bitset<N> col;
        bitset<M> haveq;

        signed main() {
          ios::sync_with_stdio(false);
          cin.tie(nullptr);
          cin >> n;
          for (int i = 1; i < n; i++) {
            int u, v;
            cin >> u >> v;
            add(u, v);
            add(v, u);
          }
          top[1] = 1;
          dfs1(1, 0);
          dfs2(1, 0);
          for (int i = 1; i <= n; i++) lst[i] = 1;
          cin >> q;
          for (int i = 2; i <= (q + 1); i++) {
            char c;
            int x;
            cin >> c;
            if (c == 'C') {
              cin >> x;
              if (!col[x]) {
                col[x] = 1;
                update(lst[x], i, x, 1, 1, q + 2);
              } else
                col[x] = 0, lst[x] = i;
            } else
              haveq[i] = 1;
          }
          for (int i = 1; i <= n; i++) {
            if (!col[i]) update(lst[i], q + 2, i, 1, 1, q + 2);
          }
          solve(1, 1, q + 2);
          for (int i = 1; i <= (q + 2); i++) {
            if (haveq[i]) cout << ans[i] << '\n';
          }
          return 0;
        }
        ```

## Practice Problems

-   [CF601E A Museum Robbery](https://codeforces.com/problemset/problem/601/E) Segment Tree Divide and Conquer + Knapsack DP.
-   [CF19E Fairy](https://codeforces.com/problemset/problem/19/E) Segment Tree Divide and Conquer + Augmented DSU.
-   [Luogu P5227 [AHOI2013] Connected Graph](https://www.luogu.com.cn/problem/P5227) Segment Tree Divide and Conquer + DSU.
-   [Luogu P4319 Changing Roads](https://www.luogu.com.cn/problem/P4319) Segment Tree Divide and Conquer + Link Cut Tree maintaining MST.
-   [Luogu P3733 [HAOI2017] Eight Vertical and Eight Horizontal Lines](https://www.luogu.com.cn/problem/P3733) Segment Tree Divide and Conquer + Linear Basis.

**Some parts of this page are translated from the blog [Deleting from a data structure](https://cp-algorithms.com/data_structures/deleting_in_log_n.html), licensed under CC-BY-SA 4.0.**
