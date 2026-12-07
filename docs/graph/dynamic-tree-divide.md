## Dynamic Divide and Conquer on Trees (Dynamic Centroid Decomposition)

Dynamic divide and conquer on trees is used to solve tree path information query problems with **point/edge weight updates**.

### Centroid Tree

Let's review the computation process of centroid decomposition.

For a node $x$, simple paths in its subtree fall into two categories: those passing through node $x$ (consisting of one or two paths originating from $x$), and those not passing through node $x$ (i.e., paths entirely contained within the subtrees of its child nodes).

To compute simple paths in a subtree, we choose a centroid $rt$, calculate the information of paths passing through this node within the subtree, and then for each of its child nodes, we recursively compute by treating the connected component containing that node after removing $rt$ as a new subtree. The chosen centroids can form a tree structure called the **centroid tree**. We find that the sum of the sizes of the connected components (i.e., the connected components centered at each node) represented by nodes at the same level in the centroid tree is $O(n)$. This implies that the time complexity of centroid decomposition is related to the depth of the centroid tree. If the depth of the centroid tree is $h$, then the complexity of centroid decomposition is $O(nh)$.

It can be proved that when we always choose the centroid of the connected component as the divide-and-conquer center, the depth of the centroid tree is minimized, which is $O(\log n)$. Thus, we can compute the information of $O(n^2)$ paths on the tree within $O(n\log n)$ time complexity.

During the process of dynamic centroid decomposition, the structure of the original tree remains unchanged, so the structure of the centroid tree also remains unchanged.

The reference code for finding the centroid tree is given below:

```cpp
void calcsiz(int x, int f) {
  siz[x] = 1;
  maxx[x] = 0;
  for (int j = h[x]; j; j = nxt[j])
    if (p[j] != f && !vis[p[j]]) {
      calcsiz(p[j], x);
      siz[x] += siz[p[j]];
      maxx[x] = max(maxx[x], siz[p[j]]);
    }
  maxx[x] =
      max(maxx[x], sum - siz[x]);  // maxx[x] represents the maximum subtree size when x is the root
  if (maxx[x] < maxx[rt])
    rt = x;  // Cannot use <= here to ensure rt does not change during the second calcsiz
}

void pre(int x) {
  vis[x] = true;  // Indicates that node x will not be considered in subsequent processes
  for (int j = h[x]; j; j = nxt[j])
    if (!vis[p[j]]) {
      sum = siz[p[j]];
      rt = 0;
      maxx[rt] = inf;
      calcsiz(p[j], -1);
      calcsiz(rt, -1);  // Calculated twice; the second time computes the size of each subtree rooted at rt
      fa[rt] = x;
      pre(rt);  // Record the parent in the centroid tree
    }
}

int main() {
  sum = n;
  rt = 0;
  maxx[rt] = inf;
  calcsiz(1, -1);
  calcsiz(rt, -1);
  pre(rt);
}
```

### Implementing Updates

During queries and updates, we brute-force jump to parents along the centroid tree to make modifications. Since the depth of the centroid tree is at most $O(\log n)$, the complexity is guaranteed.

In the process of dynamic centroid decomposition, we need other information such as the distance from a node to its ancestors in the centroid tree. Since a node has at most $O(\log n)$ ancestors, we can additionally compute the depth $dep[x]$ when building the centroid tree or use LCA, precomputing these distances or querying them in real-time. **Note**: The distance from a node to its ancestors in the centroid tree is not necessarily monotonically increasing, so it cannot be simply accumulated!

During dynamic centroid decomposition, information about a node may be repeatedly counted among its ancestors in the centroid tree. In this case, we need to eliminate the influence of the duplicated parts. The general approach is to record a connected component in two ways: one is the distance information to the centroid itself, and the other is the distance information to the centroid's parent in the centroid tree. The example problem will demonstrate this approach.

??? note "Example Problem [ZJOI2007 Hide and Seek](https://www.luogu.com.cn/problem/P2056)"
    Given a tree with $n$ nodes, initially all nodes are black. You need to implement the following two operations:
    
    1.  Flip the color of a node (white to black, black to white);
    2.  Query the distance between the two furthest black nodes in the tree.
    
        $n\le 10^5, m\le 5\times 10^5$

Find the centroid tree, and maintain two **deletable heaps** for each node $x$. $dist[x]$ stores the distance information from all black nodes in the connected component represented by node $x$ to $x$; $ch[x]$ represents the distance information from all black nodes in all children of node $x$ in the centroid tree as well as $x$ itself to $x$. Due to the greedy approach to find the answer in this problem, and since two paths coming from the same subtree cannot form a single complete path, we only insert its own value and the maximum value from each of its subtrees into this heap. We find that the sum of the two largest values in $ch[x]$ (or all values if there are fewer than two) is the longest black-endpoint path passing through node $x$ when $x$ is the centroid. We can use a deletable heap $ans$ to store the answers of all nodes, and the maximum value in this heap is our desired answer.

We can maintain these deletable heaps $dist[x]$, $ch[x]$, and $ans$ according to the definitions above. When the values in $dist[x]$ change, we can also maintain $ch[x]$ and $ans$ within $O(\log n)$ time complexity.

Below is an analysis of how $dist[x]$ changes when flipping the color of a node. If the node was originally black, perform a deletion operation; if it was originally white, perform an insertion operation.

Suppose we want to flip the color of node $x$. For all its ancestors $u$, we insert or delete $dist(x, u)$ in $dist[u]$, and simultaneously maintain the values of $ch[x]$ and $ans$. In particular, we need to insert or delete the value $0$ in $ch[x]$.

Reference Code:

```cpp
#include <algorithm>
#include <cstring>
#include <iostream>
#include <queue>
using namespace std;
constexpr int MAXN = 100010;
constexpr int inf = 2e9;
int n, a, b, m, x, col[MAXN];
// 0 off 1 on
char op;
int cur, h[MAXN * 2], nxt[MAXN * 2], p[MAXN * 2];

void add_edge(int x, int y) {
  cur++;
  nxt[cur] = h[x];
  h[x] = cur;
  p[cur] = y;
}

bool vis[MAXN];
int rt, sum, siz[MAXN], maxx[MAXN], fa[MAXN], dep[MAXN];

void calcsiz(int x, int f) {
  siz[x] = 1;
  maxx[x] = 0;
  for (int j = h[x]; j; j = nxt[j])
    if (p[j] != f && !vis[p[j]]) {
      calcsiz(p[j], x);
      siz[x] += siz[p[j]];
      maxx[x] = max(maxx[x], siz[p[j]]);
    }
  maxx[x] =
      max(maxx[x], sum - siz[x]);  // maxx[x] represents the maximum subtree size when x is the root
  if (maxx[x] < maxx[rt])
    rt = x;  // Cannot use <= here to ensure rt does not change during the second calcsiz
}

struct heap {
  priority_queue<int> A, B;  // heap=A-B

  void insert(int x) { A.push(x); }

  void erase(int x) { B.push(x); }

  int top() {
    while (!B.empty() && A.top() == B.top()) A.pop(), B.pop();
    return A.top();
  }

  void pop() {
    while (!B.empty() && A.top() == B.top()) A.pop(), B.pop();
    A.pop();
  }

  int top2() {
    int t = top(), ret;
    pop();
    ret = top();
    A.push(t);
    return ret;
  }

  int size() { return A.size() - B.size(); }
} dist[MAXN], ch[MAXN], ans;

void dfs(int x, int f, int d, heap& y) {
  y.insert(d);
  for (int j = h[x]; j; j = nxt[j])
    if (p[j] != f && !vis[p[j]]) dfs(p[j], x, d + 1, y);
}

void pre(int x) {
  vis[x] = true;  // Ignore x
  for (int j = h[x]; j; j = nxt[j])
    if (!vis[p[j]]) {
      rt = 0;
      maxx[rt] = inf;
      sum = siz[p[j]];
      calcsiz(p[j], -1);
      calcsiz(rt, -1);  // Calculated twice; the second time computes the size of each subtree rooted at rt
      fa[rt] = x;
      dfs(p[j], -1, 1, dist[rt]);
      ch[x].insert(dist[rt].top());
      dep[rt] = dep[x] + 1;
      pre(rt);  // Record the parent in the centroid tree
    }
  ch[x].insert(0);
  if (ch[x].size() >= 2)
    ans.insert(ch[x].top() + ch[x].top2());
  else if (ch[x].size())
    ans.insert(ch[x].top());
}

struct LCA {
  int dep[MAXN], lg[MAXN], fa[MAXN][20];

  void dfs(int x, int f) {
    for (int j = h[x]; j; j = nxt[j])
      if (p[j] != f) dep[p[j]] = dep[x] + 1, fa[p[j]][0] = x, dfs(p[j], x);
  }

  void init() {
    dfs(1, -1);
    for (int i = 2; i <= n; i++) lg[i] = lg[i / 2] + 1;
    for (int j = 1; j <= lg[n]; j++)
      for (int i = 1; i <= n; i++) fa[i][j] = fa[fa[i][j - 1]][j - 1];
  }

  int query(int x, int y) {
    if (dep[x] > dep[y]) swap(x, y);
    int k = dep[y] - dep[x];
    for (int i = 0; k; k = k / 2, i++)
      if (k & 1) y = fa[y][i];
    if (x == y) return x;
    k = dep[x];
    for (int i = lg[k]; i >= 0; i--)
      if (fa[x][i] != fa[y][i]) x = fa[x][i], y = fa[y][i];
    return fa[x][0];
  }

  int dist(int x, int y) { return dep[x] + dep[y] - 2 * dep[query(x, y)]; }
} lca;

int d[MAXN][20];

int main() {
  cin.tie(nullptr)->sync_with_stdio(false);
  cin >> n;
  for (int i = 1; i < n; i++) cin >> a >> b, add_edge(a, b), add_edge(b, a);
  lca.init();
  rt = 0;
  maxx[rt] = inf;
  sum = n;
  calcsiz(1, -1);
  calcsiz(rt, -1);
  pre(rt);
  for (int i = 1; i <= n; i++)
    for (int j = i; j; j = fa[j]) d[i][dep[i] - dep[j]] = lca.dist(i, j);
  cin >> m;
  int cnt = n;
  while (m--) {
    cin >> op;
    if (op == 'G') {
      if (cnt)
        cout << ans.top() << '\n';
      else
        cout << "-1\n";
    } else {
      cin >> x;
      if (!col[x]) {
        if (ch[x].size() >= 2) ans.erase(ch[x].top() + ch[x].top2());
        ch[x].erase(0);
        if (ch[x].size() >= 2) ans.insert(ch[x].top() + ch[x].top2());
        for (int i = x; fa[i]; i = fa[i]) {
          if (ch[fa[i]].size() >= 2)
            ans.erase(ch[fa[i]].top() + ch[fa[i]].top2());
          ch[fa[i]].erase(dist[i].top());
          dist[i].erase(d[x][dep[x] - dep[fa[i]]]);
          if (dist[i].size()) ch[fa[i]].insert(dist[i].top());
          if (ch[fa[i]].size() >= 2)
            ans.insert(ch[fa[i]].top() + ch[fa[i]].top2());
        }
        cnt--;
      } else {
        if (ch[x].size() >= 2) ans.erase(ch[x].top() + ch[x].top2());
        ch[x].insert(0);
        if (ch[x].size() >= 2) ans.insert(ch[x].top() + ch[x].top2());
        for (int i = x; fa[i]; i = fa[i]) {
          if (ch[fa[i]].size() >= 2)
            ans.erase(ch[fa[i]].top() + ch[fa[i]].top2());
          if (dist[i].size()) ch[fa[i]].erase(dist[i].top());
          dist[i].insert(d[x][dep[x] - dep[fa[i]]]);
          ch[fa[i]].insert(dist[i].top());
          if (ch[fa[i]].size() >= 2)
            ans.insert(ch[fa[i]].top() + ch[fa[i]].top2());
        }
        cnt++;
      }
      col[x] ^= 1;
    }
  }
  return 0;
}
```

???+ note "Example Problem [Luogu P6329 Template: Centroid Tree | Seismic Wave](https://www.luogu.com.cn/problem/P6329)"
    Given a tree with $n$ nodes, where each node has a weight $v[x]$. Implement the following two operations:
    
    1.  Query the sum of weights of nodes at a distance no greater than $y$ from node $x$;
    2.  Update the weight of node $x$ to $y$, i.e., $v[x] = y$.

We use dynamic node creation value segment trees to record distance information.

Similar to the idea of the previous problem, for each node, we maintain a segment tree $dist[x]$, representing the distance information from all nodes in the component $x$ to node $x$, where the index is the distance, and the value is accumulated by the node weights. The segment tree $ch[x]$ represents the distance information from all nodes in the component $x$ to the parent of $x$ in the centroid tree.

In this problem, all queries and updates need to be performed on all ancestors in the centroid tree.

Taking the query operation as an example, if we want to query the sum of weights of nodes at a distance no greater than $y$ from node $x$, we first add to the answer the sum of weights in the segment tree $dist[x]$ from index $0$ to $y$. Then we traverse all ancestors $u$ of $x$, let its lower-level ancestor be $v$, and let $d = dist(x, u)$. If we do not enter the subtree containing $x$ (i.e., the subtree rooted at $v$), we need to add to the answer the sum of weights in the segment tree $dist[u]$ from index $0$ to $y - d$. Since we overcounted the part rooted at $v$, we must subtract from the answer the sum of weights in the segment tree $ch[v]$ from index $0$ to $y - d$.

When updating, both $dist[x]$ and $ch[x]$ must be maintained simultaneously.

Reference Code:

```cpp
#include <algorithm>
#include <cstring>
#include <iostream>
using namespace std;
constexpr int MAXN = 100010;
constexpr int inf = 2e9;
constexpr int ddd = 6000010;

struct Segtree {
  int cnt, rt[MAXN], sum[ddd], lc[ddd], rc[ddd];

  void update(int& o, int l, int r, int x, int v) {
    if (!o) o = ++cnt;
    if (l == r) {
      sum[o] += v;
      return;
    }
    int mid = (l + r) >> 1;
    if (x <= mid)
      update(lc[o], l, mid, x, v);
    else
      update(rc[o], mid + 1, r, x, v);
    sum[o] = sum[lc[o]] + sum[rc[o]];
  }

  int query(int o, int l, int r, int ql, int qr) {
    if (!o || r < ql || l > qr) return 0;
    if (ql <= l && r <= qr) return sum[o];
    int mid = (l + r) >> 1;
    return query(lc[o], l, mid, ql, qr) + query(rc[o], mid + 1, r, ql, qr);
  }
} dist, ch;

int n, m, val[MAXN], u, v, op, x, y, lstans;
int cur, h[MAXN * 2], nxt[MAXN * 2], p[MAXN * 2];

void add_edge(int x, int y) {
  cur++;
  nxt[cur] = h[x];
  h[x] = cur;
  p[cur] = y;
}

struct LCA {
  int dep[MAXN], lg[MAXN], fa[MAXN][20];

  void dfs(int x, int f) {
    for (int j = h[x]; j; j = nxt[j])
      if (p[j] != f) dep[p[j]] = dep[x] + 1, fa[p[j]][0] = x, dfs(p[j], x);
  }

  void init() {
    dep[1] = 1;
    dfs(1, -1);
    for (int i = 2; i <= n; i++) lg[i] = lg[i / 2] + 1;
    for (int j = 1; j <= lg[n]; j++)
      for (int i = 1; i <= n; i++) fa[i][j] = fa[fa[i][j - 1]][j - 1];
  }

  int query(int x, int y) {
    if (dep[x] > dep[y]) swap(x, y);
    int k = dep[y] - dep[x];
    for (int i = 0; k; k = k / 2, i++)
      if (k & 1) y = fa[y][i];
    if (x == y) return x;
    k = dep[x];
    for (int i = lg[k]; i >= 0; i--)
      if (fa[x][i] != fa[y][i]) x = fa[x][i], y = fa[y][i];
    return fa[x][0];
  }

  int dist(int x, int y) { return dep[x] + dep[y] - 2 * dep[query(x, y)]; }
} lca;

int rt, sum, siz[MAXN], maxx[MAXN], fa[MAXN];
int d[MAXN][20], dep[MAXN];
bool vis[MAXN];

void calcsiz(int x, int fa) {
  siz[x] = 1;
  maxx[x] = 0;
  for (int j = h[x]; j; j = nxt[j])
    if (p[j] != fa && !vis[p[j]]) {
      calcsiz(p[j], x);
      siz[x] += siz[p[j]];
      maxx[x] = max(maxx[x], siz[p[j]]);
    }
  maxx[x] =
      max(maxx[x], sum - siz[x]);  // maxx[x] represents the maximum subtree size when x is the root
  if (maxx[x] < maxx[rt])
    rt = x;  // Cannot use <= here to ensure rt does not change during the second calcsiz
}

void dfs1(int x, int fa, int y, int d) {
  ch.update(ch.rt[y], 0, n, d, val[x]);
  for (int j = h[x]; j; j = nxt[j])
    if (p[j] != fa && !vis[p[j]]) dfs1(p[j], x, y, d + 1);
}

void dfs2(int x, int fa, int y, int d) {
  dist.update(dist.rt[y], 0, n, d, val[x]);
  for (int j = h[x]; j; j = nxt[j])
    if (p[j] != fa && !vis[p[j]]) dfs2(p[j], x, y, d + 1);
}

void pre(int x) {
  vis[x] = true;  // Indicates that node x will not be considered in subsequent processes
  dfs2(x, -1, x, 0);
  for (int j = h[x]; j; j = nxt[j])
    if (!vis[p[j]]) {
      rt = 0;
      maxx[rt] = inf;
      sum = siz[p[j]];
      calcsiz(p[j], -1);
      calcsiz(rt, -1);  // Calculated twice; the second time computes the size of each subtree rooted at rt
      dfs1(p[j], -1, rt, 1);
      fa[rt] = x;
      dep[rt] = dep[x] + 1;
      pre(rt);  // Record the parent in the centroid tree
    }
}

int main() {
  cin.tie(nullptr)->sync_with_stdio(false);
  cin >> n >> m;
  for (int i = 1; i <= n; i++) cin >> val[i];
  for (int i = 1; i < n; i++) cin >> u >> v, add_edge(u, v), add_edge(v, u);
  lca.init();
  rt = 0;
  maxx[rt] = inf;
  sum = n;
  calcsiz(1, -1);
  calcsiz(rt, -1);
  pre(rt);
  for (int i = 1; i <= n; i++)
    for (int j = i; j; j = fa[j]) d[i][dep[i] - dep[j]] = lca.dist(i, j);
  while (m--) {
    cin >> op >> x >> y;
    x ^= lstans;
    y ^= lstans;
    if (op == 0) {
      lstans = dist.query(dist.rt[x], 0, n, 0, y);
      int nww = 0;
      for (int i = x; fa[i]; i = fa[i]) {
        nww = d[x][dep[x] - dep[fa[i]]];  // lca.dist(x,fa[i]);
        lstans += dist.query(dist.rt[fa[i]], 0, n, 0, y - nww);
        lstans -= ch.query(ch.rt[i], 0, n, 0, y - nww);
      }
      cout << lstans << '\n';
    }
    if (op == 1) {
      int nww = 0;
      dist.update(dist.rt[x], 0, n, 0, y - val[x]);
      for (int i = x; fa[i]; i = fa[i]) {
        nww = d[x][dep[x] - dep[fa[i]]];  // lca.dist(x,fa[i]);
        dist.update(dist.rt[fa[i]], 0, n, nww, y - val[x]);
        ch.update(ch.rt[i], 0, n, nww, y - val[x]);
      }
      val[x] = y;
    }
  }
  return 0;
}
```
