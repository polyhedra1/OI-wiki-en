author: ChungZH, billchenchina, Chrogeek, Early0v0, ethan-enhe, HeRaNO, hsfzLZH1, iamtwz, Ir1d, konnyakuxzy, luoguojie, Marcythm, orzAtalod, StudyingFather, wy-luke, Xeonacid, CCXXXI, chenryang, chenzheAya, CJSoft, cjsoft, countercurrent-time, DawnMagnet, Enter-tainer, GavinZhengOI, Haohu Shen, Henry-ZHR, hjsjhn, hly1204, jaxvanyang, Jebearssica, kenlig, ksyx, megakite, Menci, moon-dim, NachtgeistW, onelittlechildawa, ouuan, shadowice1984, shawlleyw, shuzhouliu, SukkaW, Tiphereth-A, x2e6, Ycrpro, yifan0305, zeningc

Segment Tree Merge and Split are common techniques in segment trees, frequently applied in scenarios where Value Segment Trees are used to maintain multisets.

For example, when there are several operations at certain nodes on a tree, and we need to pass child information to parents in a bottom-up manner while the information at a single node is conveniently maintained using a segment tree, the segment tree merge technique can be applied to control the overall complexity.

## Segment Tree Merge

### Algorithm

As the name suggests, segment tree merge refers to building a new segment tree where each node is the result of merging corresponding nodes from two original segment trees. It is often used to maintain information on trees or graphs.

Building a completely new segment tree every time is not feasible, so we must use Dynamic Node Creation (Sparse Segment Tree).

Segment tree merging is essentially quite brute-force:

Suppose the two segment trees are $A$ and $B$. We recursively merge them starting from the root node (node 1).

When recursing to a certain node, if the corresponding node in tree $A$ or tree $B$ is empty, we directly return the corresponding node from the other tree. This utilizes the properties of a dynamic node creation segment tree.

If we recurse to a leaf node, we merge the corresponding nodes from both trees.

Finally, we update the current node based on its child nodes and return it.

???+ note "Complexity of Segment Tree Merge"
    Clearly, for two full segment trees, the complexity of a single merge operation is $O(n)$. However, in practice, Value Segment Trees are frequently used, and the total number of nodes across all segment trees to be merged has a scale comparable to $n$. Moreover, a segment tree is generally not merged repeatedly, so the total number of newly added nodes is roughly on the order of $n\log n$. Thus, the total complexity of merging all segment trees is $O(n\log n)$. Of course, in some cases, Leftist Trees might be a better choice.

### Implementation

```cpp
int merge(int a, int b, int l, int r) {
  if (!a) return b;
  if (!b) return a;
  if (l == r) {
    // do something...
    return a;
  }
  int mid = (l + r) >> 1;
  tr[a].l = merge(tr[a].l, tr[b].l, l, mid);
  tr[a].r = merge(tr[a].r, tr[b].r, mid + 1, r);
  pushup(a);
  return a;
}
```

### Example Problem

???+ note "[Luogu P4556 [Vani's Playdate] Tails of Rain / [Template] Segment Tree Merge](https://www.luogu.com.cn/problem/P4556)"
    ??? note "Solution"
        Template problem for segment tree merge. Use difference arrays to convert tree path updates into point updates, and then perform a DFS upwards, merging segment trees to compute the answers.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        #include <vector>
        using namespace std;
        int n, fa[100005][22], dep[100005], rt[100005];
        int sum[5000005], cnt = 0, res[5000005], ls[5000005], rs[5000005];
        int m, ans[100005];
        vector<int> v[100005];

        void update(int x) {
          if (sum[ls[x]] < sum[rs[x]]) {
            res[x] = res[rs[x]];
            sum[x] = sum[rs[x]];
          } else {
            res[x] = res[ls[x]];
            sum[x] = sum[ls[x]];
          }
        }

        int merge(int a, int b, int x, int y) {
          if (!a) return b;
          if (!b) return a;
          if (x == y) {
            sum[a] += sum[b];
            return a;
          }
          int mid = (x + y) >> 1;
          ls[a] = merge(ls[a], ls[b], x, mid);
          rs[a] = merge(rs[a], rs[b], mid + 1, y);
          update(a);
          return a;
        }

        int add(int id, int x, int y, int co, int val) {
          if (!id) id = ++cnt;
          if (x == y) {
            sum[id] += val;
            res[id] = co;
            return id;
          }
          int mid = (x + y) >> 1;
          if (co <= mid)
            ls[id] = add(ls[id], x, mid, co, val);
          else
            rs[id] = add(rs[id], mid + 1, y, co, val);
          update(id);
          return id;
        }

        void initlca(int x) {
          for (int i = 0; i <= 20; i++) fa[x][i + 1] = fa[fa[x][i]][i];
          for (int i : v[x]) {
            if (i == fa[x][0]) continue;
            dep[i] = dep[x] + 1;
            fa[i][0] = x;
            initlca(i);
          }
        }

        int lca(int x, int y) {
          if (dep[x] < dep[y]) swap(x, y);
          for (int d = dep[x] - dep[y], i = 0; d; d >>= 1, i++)
            if (d & 1) x = fa[x][i];
          if (x == y) return x;
          for (int i = 20; i >= 0; i--)
            if (fa[x][i] != fa[y][i]) x = fa[x][i], y = fa[y][i];
          return fa[x][0];
        }

        void cacl(int x) {
          for (int i : v[x]) {
            if (i == fa[x][0]) continue;
            cacl(i);
            rt[x] = merge(rt[x], rt[i], 1, 100000);
          }
          ans[x] = res[rt[x]];
          if (sum[rt[x]] == 0) ans[x] = 0;
        }

        int main() {
          ios::sync_with_stdio(false);
          cin >> n >> m;
          for (int i = 0; i < n - 1; i++) {
            int a, b;
            cin >> a >> b;
            v[a].push_back(b);
            v[b].push_back(a);
          }
          initlca(1);
          for (int i = 0; i < m; i++) {
            int a, b, c;
            cin >> a >> b >> c;
            rt[a] = add(rt[a], 1, 100000, c, 1);
            rt[b] = add(rt[b], 1, 100000, c, 1);
            int t = lca(a, b);
            rt[t] = add(rt[t], 1, 100000, c, -1);
            rt[fa[t][0]] = add(rt[fa[t][0]], 1, 100000, c, -1);
          }
          cacl(1);
          for (int i = 1; i <= n; i++) cout << ans[i] << endl;
          return 0;
        }
        ```

## Segment Tree Split

### Algorithm

Segment tree splitting is essentially the inverse process of segment tree merging. Segment tree splitting is only applicable to ordered sequences; unordered sequences are meaningless. It is commonly used with dynamic node creation Value Segment Trees.

Note that when both splitting and merging are present, nodes must be recycled during merging to avoid duplicate node allocation during splitting.

To split a range $[l, r]$ from a segment tree representing the range $[1, N]$ and build a new tree:

Recursively split starting from root node 1. When the node does not exist or the interval $[s, t]$ it represents has no intersection with $[l, r]$, backtrack immediately.

When $[s, t]$ intersects with $[l, r]$, we need to create a new node.

When $[s, t]$ is completely contained within $[l, r]$, we need to attach the current node directly to the new tree and disconnect the old edge.

???+ note "Complexity of Segment Tree Split"
    We can observe that at most $\log n$ edges are disconnected, so the time complexity of each split is $O(\log n)$, which is equivalent to the complexity of a range query.

### Implementation

```cpp
void split(int &p, int &q, int s, int t, int l, int r) {
  if (t < l || r < s) return;
  if (!p) return;
  if (l <= s && t <= r) {
    q = p;
    p = 0;
    return;
  }
  if (!q) q = New();
  int m = s + t >> 1;
  if (l <= m) split(ls[p], ls[q], s, m, l, r);
  if (m < r) split(rs[p], rs[q], m + 1, t, l, r);
  push_up(p);
  push_up(q);
}
```

### Example Problem

???+ note "[Luogu P5494 [Template] Segment Tree Split](https://www.luogu.com.cn/problem/P5494)"
    ??? note "Solution"
        Template problem for segment tree split, splitting out $[x,y]$.
        
        -   Merge tree $t$ into tree $p$: A single merge operation.
        -   Insert $x$ elements of value $q$ into tree $p$: Point update.
        -   Query the number of elements in $[x,y]$: Range sum query.
        -   Query the $k$-th smallest element.
    
    ??? note "Reference Code"
        ```cpp
        #include <iostream>
        using namespace std;
        constexpr int N = 2e5 + 10;
        int n, m;
        int idx = 1;
        long long sum[N << 5];
        int ls[N << 5], rs[N << 5], root[N << 2], rub[N << 5], cnt, tot;

        // Memory allocation and recycling
        int New() { return cnt ? rub[cnt--] : ++tot; }

        void Del(int &p) {
          ls[p] = rs[p] = sum[p] = 0;
          rub[++cnt] = p;
          p = 0;
        }

        void push_up(int p) { sum[p] = sum[ls[p]] + sum[rs[p]]; }

        void build(int s, int t, int &p) {
          if (!p) p = New();
          if (s == t) {
            cin >> sum[p];
            return;
          }
          int m = (s + t) >> 1;
          build(s, m, ls[p]);
          build(m + 1, t, rs[p]);
          push_up(p);
        }

        // Point update
        void update(int x, int c, int s, int t, int &p) {
          if (!p) p = New();
          if (s == t) {
            sum[p] += c;
            return;
          }
          int m = (s + t) >> 1;
          if (x <= m)
            update(x, c, s, m, ls[p]);
          else
            update(x, c, m + 1, t, rs[p]);
          push_up(p);
        }

        // Merge
        int merge(int p, int q, int s, int t) {
          if (!p || !q) return p + q;
          if (s == t) {
            sum[p] += sum[q];
            Del(q);
            return p;
          }
          int m = (s + t) >> 1;
          ls[p] = merge(ls[p], ls[q], s, m);
          rs[p] = merge(rs[p], rs[q], m + 1, t);
          push_up(p);
          Del(q);
          return p;
        }

        // Split
        void split(int &p, int &q, int s, int t, int l, int r) {
          if (t < l || r < s) return;
          if (!p) return;
          if (l <= s && t <= r) {
            q = p;
            p = 0;
            return;
          }
          if (!q) q = New();
          int m = (s + t) >> 1;
          if (l <= m) split(ls[p], ls[q], s, m, l, r);
          if (m < r) split(rs[p], rs[q], m + 1, t, l, r);
          push_up(p);
          push_up(q);
        }

        long long query(int l, int r, int s, int t, int p) {
          if (!p) return 0;
          if (l <= s && t <= r) return sum[p];
          int m = (s + t) >> 1;
          long long ans = 0;
          if (l <= m) ans += query(l, r, s, m, ls[p]);
          if (m < r) ans += query(l, r, m + 1, t, rs[p]);
          return ans;
        }

        int kth(int s, int t, int k, int p) {
          if (s == t) return s;
          int m = (s + t) >> 1;
          long long left = sum[ls[p]];
          if (k <= left)
            return kth(s, m, k, ls[p]);
          else
            return kth(m + 1, t, k - left, rs[p]);
        }

        int main() {
          cin >> n >> m;
          build(1, n, root[1]);
          while (m--) {
            int op;
            cin >> op;
            if (!op) {
              int p, x, y;
              cin >> p >> x >> y;
              split(root[p], root[++idx], 1, n, x, y);
            } else if (op == 1) {
              int p, t;
              cin >> p >> t;
              root[p] = merge(root[p], root[t], 1, n);
            } else if (op == 2) {
              int p, x, q;
              cin >> p >> x >> q;
              update(q, x, 1, n, root[p]);
            } else if (op == 3) {
              int p, x, y;
              cin >> p >> x >> y;
              cout << query(x, y, 1, n, root[p]) << endl;
            } else {
              int p, k;
              cin >> p >> k;
              if (sum[root[p]] < k)
                cout << -1 << endl;
              else
                cout << kth(1, n, k, root[p]) << endl;
            }
          }
        }
        ```

## Practice Problems

-   [Luogu P4556 [Vani's Playdate] Tails of Rain / [Template] Segment Tree Merge](https://www.luogu.com.cn/problem/P4556)
-   [Luogu P5494 [Template] Segment Tree Split](https://www.luogu.com.cn/problem/P5494)
-   [Luogu P1600 Running Every Day](https://www.luogu.com.cn/problem/P1600)
-   [Luogu P4577 [FJOI2018] Leadership Group Problem](https://www.luogu.com.cn/problem/P4577)
-   [Luogu P2824 [HEOI2016/TJOI2016] Sorting](https://www.luogu.com.cn/problem/P2824)
