author: StudyingFather, Backl1ght, countercurrent-time, Ir1d, greyqz, MicDZ, ouuan, Linky, yinqf

## Bracket Sequence Tree Mo's Algorithm

Standard Mo's Algorithm can only handle linear problems, so we need to forcibly flatten the tree into a sequence.

We can obtain the bracket sequence of the tree, divide the bracket sequence into blocks, and run Mo's Algorithm on it.

How is this done specifically?

### Algorithm

We maintain the bracket sequence of the tree via DFS (when entering node $x$, add $x$ to the sequence; when leaving node $x$, add $x$ to the sequence again. The total length of the sequence is $2N$).

Let $st_x$ be the entry time of $x$, and $ed_x$ be the exit time of $x$.

According to the properties of the bracket sequence, for a tree path $u \to v$ (assuming without loss of generality that $st_u \le st_v$):

-   If $\text{LCA}(u, v) = u$, the nodes on the path appear exactly once in the interval $[st_u, st_v]$; nodes not on the path appear 0 or 2 times.
-   If $\text{LCA}(u, v) \neq u$, the nodes on the path except $\text{LCA}(u, v)$ appear exactly once in the interval $[ed_u, st_v]$; nodes not on the path appear 0 or 2 times. Note that $\text{LCA}(u, v)$ must be considered specially, as its appearance count is 0.

Therefore, when processing with Mo's Algorithm, whether a node is pushed onto or popped from the stack, its appearance count in the current interval changes. We only need to maintain the appearance count of each node $x$: an appearance count of 0 or 2 means the node is not in the currently maintained path set, while an appearance count of 1 means it is in the current path set. Thus, when the Mo's Algorithm pointers land on $[st_u, st_v]$, it almost represents the set of nodes on the tree path $u \to v$.

In actual implementation, we can consider maintaining the result of node $x$'s appearance count modulo 2, which indicates whether node $x$ has appeared. Then, when moving the pointers, both insertion and deletion updates are equivalent to flipping the appearance state of node $x$.

Note that when processing queries where $\text{LCA} \neq u$, after the Mo's Algorithm pointers have moved to their target positions, we need to temporarily and manually add $\text{LCA}(u, v)$ into the set (flip its state), compute and record the answer for the query, and then remove $\text{LCA}(u, v)$ from the set (flip it again) to ensure it does not interfere with the subsequent movement of pointers.

### Example Problem

???+ note "Example Problem [WC2013] Candy Park](https://uoj.ac/problem/58)"
    Task description: You are given a tree where the $i$-th node has color $c_i$. Each query asks for a path $u_i, v_i$, and you need to find the value of:
    
    $\sum_{c}val_c\sum_{i=1}^{cnt_c}w_i$
    
    Where: $val$ represents the value of that color, $cnt$ represents the number of times the color appears, and $w$ represents the value when that color appears $i$ times.

#### Algorithm

First, convert the tree into a sequence. Every time a point is added, its contribution to the answer can be obtained in $O(1)$ time, which is $val_c\times w_{cnt_c+1}$.

We notice that because the traversal also sweeps through the subtree of the starting point, it generates redundant contributions. How can we fix this?

During the sweep, points in the starting point's subtree will definitely be swept twice, but their net contribution is 0.

Therefore, we can maintain a $vis$ array. Every time we sweep through a point $x$, we XOR $vis_x$ with 1.

If $vis_x = 0$, the contribution of this point can be ignored.

Thus, we can use Tree Mo's Algorithm to solve this.

If there are updates, simply add a time dimension, turning it into a tree Mo's Algorithm with updates.

Also, since the included interval might not contain the LCA, we need to make up for the missing contribution in such cases, and we are done.

#### Implementation

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <cstdio>
    using namespace std;
    
    constexpr int MAXN = 200010;
    
    int f[MAXN], g[MAXN], id[MAXN], head[MAXN], cnt, last[MAXN], dep[MAXN],
        fa[MAXN][22], v[MAXN], w[MAXN];
    int block, index, n, m, q;
    int pos[MAXN], col[MAXN], app[MAXN];
    bool vis[MAXN];
    long long ans[MAXN], cur;
    
    struct edge {
      int to, nxt;
    } e[MAXN];
    
    int cnt1 = 0, cnt2 = 0;  // timestamp
    
    struct query {
      int l, r, t, id;
    
      bool operator<(const query &b) const {
        return (pos[l] < pos[b.l]) || (pos[l] == pos[b.l] && pos[r] < pos[b.r]) ||
               (pos[l] == pos[b.l] && pos[r] == pos[b.r] && t < b.t);
      }
    } a[MAXN], b[MAXN];
    
    void addedge(int x, int y) {
      e[++cnt] = edge{y, head[x]};
      head[x] = cnt;
    }
    
    void dfs(int x) {
      id[f[x] = ++index] = x;
      for (int i = head[x]; i; i = e[i].nxt) {
        if (e[i].to != fa[x][0]) {
          fa[e[i].to][0] = x;
          dep[e[i].to] = dep[x] + 1;
          dfs(e[i].to);
        }
      }
      id[g[x] = ++index] = x;  // bracket sequence
    }
    
    int lca(int x, int y) {
      if (dep[x] < dep[y]) swap(x, y);
      if (dep[x] != dep[y]) {  // climb to the same height
        int dis = dep[x] - dep[y];
        for (int i = 20; i >= 0; i--)
          if (dis >= (1 << i)) dis -= 1 << i, x = fa[x][i];
      }
      if (x == y) return x;
      for (int i = 20; i >= 0; i--) {
        if (fa[x][i] != fa[y][i]) x = fa[x][i], y = fa[y][i];
      }
      return fa[x][0];
    }
    
    void add(int x) {
      if (vis[x])
        cur -= (long long)v[col[x]] * w[app[col[x]]--];
      else
        cur += (long long)v[col[x]] * w[++app[col[x]]];
      vis[x] ^= 1;
    }
    
    // move in the time dimension
    void modify(int x, int t) {
      if (vis[x]) {
        add(x);
        col[x] = t;
        add(x);
      } else
        col[x] = t;
    }
    
    int main() {
      scanf("%d%d%d", &n, &m, &q);
      for (int i = 1; i <= m; i++) scanf("%d", &v[i]);
      for (int i = 1; i <= n; i++) scanf("%d", &w[i]);
      for (int i = 1; i < n; i++) {
        int x, y;
        scanf("%d%d", &x, &y);
        addedge(x, y);
        addedge(y, x);
      }
      for (int i = 1; i <= n; i++) {
        scanf("%d", &last[i]);
        col[i] = last[i];
      }
      dfs(1);
      for (int j = 1; j <= 20; j++)
        for (int i = 1; i <= n; i++)
          fa[i][j] = fa[fa[i][j - 1]][j - 1];  // preprocess ancestors
      int block = pow(index, 2.0 / 3);
      for (int i = 1; i <= index; i++) {
        pos[i] = (i - 1) / block;
      }
      while (q--) {
        int opt, x, y;
        scanf("%d%d%d", &opt, &x, &y);
        if (opt == 0) {
          b[++cnt2].l = x;
          b[cnt2].r = last[x];
          last[x] = b[cnt2].t = y;
        } else {
          if (f[x] > f[y]) swap(x, y);
          a[++cnt1] = query{lca(x, y) == x ? f[x] : g[x], f[y], cnt2, cnt1};
        }
      }
      sort(a + 1, a + cnt1 + 1);
      int L, R, T;  // pointer coordinates
      L = R = 0;
      T = 1;
      for (int i = 1; i <= cnt1; i++) {
        while (T <= a[i].t) {
          modify(b[T].l, b[T].t);
          T++;
        }
        while (T > a[i].t) {
          modify(b[T].l, b[T].r);
          T--;
        }
        while (L > a[i].l) {
          L--;
          add(id[L]);
        }
        while (L < a[i].l) {
          add(id[L]);
          L++;
        }
        while (R > a[i].r) {
          add(id[R]);
          R--;
        }
        while (R < a[i].r) {
          R++;
          add(id[R]);
        }
        int x = id[L], y = id[R];
        int llca = lca(x, y);
        if (x != llca && y != llca) {
          add(llca);
          ans[a[i].id] = cur;
          add(llca);
        } else
          ans[a[i].id] = cur;
      }
      for (int i = 1; i <= cnt1; i++) {
        printf("%lld\n", ans[i]);
      }
      return 0;
    }
    ```

## True Tree Mo's Algorithm

The tree Mo's Algorithm above merely converts the tree into a chain; what follows is the true tree Mo's Algorithm.

Since problems related to Mo's Algorithm are typically template problems, the implementation section will not be explained in detail.

### Query Sorting

First, we know that Mo's Algorithm is an algorithm based on square root decomposition, so we need to find a tree-based blocking method to guarantee the time complexity.

Conditions:

-   The distance between nodes belonging to the same block does not exceed a given block size.
-   The number of nodes in each block cannot be too large or too small.
-   Every node must belong to a block.
-   The distance between adjacently numbered blocks cannot be too large.

Having understood these conditions, let's look at this problem: [SCOI2005] Royal Federation](https://loj.ac/problem/2152).

Based on this problem, as long as we guarantee the last condition, we can solve the blocking problem.

??? note "Idea"
    Let `lim` be the desired block size. First, run a DFS on the entire tree. When the size of a subtree is greater than `lim`, group them into a block. It is easy to see that for the root, some points might remain, so we group these remaining points into the last block.

Method: Use a stack to maintain the nodes visited as parents of their children. When the distance from the top of the stack to the parent is greater than the desired block size, pop these elements to form a block, and finally treat the remaining elements as a separate block.

Final sorting method: If the first timestamp is greater than the second, swap them. Sort primarily by the block to which the first timestamp belongs, and secondarily by the second timestamp.

### Pointer Movement

#### Algorithm

It is easy to see that we can mark the points included in the answer, let the pointers move directly toward the target, and toggle the points along the path simultaneously.

However, there is a problem with this approach: if both pointers start at $x$, then $x$ is clearly marked. When the two pointers move to the same child (and in many other scenarios), $x$ should not be marked, but in reality, $x$ is still marked because both pointers marked it once, canceling each other out.

How to solve this?

There is a very obvious property: these points must be certain LCAs, because only at the LCA can repeated reversals lead to failure.

Therefore, we do not mark the LCA during movement; we only mark the LCA when we need to query the answer, and then unmark it afterwards.

#### Implementation

```cpp
// invert all nodes on the path except LCA
void move(int x, int y) {
  if (dp[x] < dp[y]) swap(x, y);
  while (dp[x] > dp[y]) update(x), x = fa[x];
  while (x != y) update(x), update(y), x = fa[x], y = fa[y];
  // x!=y ensures LCA is not inverted
}
```

To find the LCA, we can use Heavy-Light Decomposition (HLD), and we can integrate the blocking steps into the first DFS of HLD, and use the DFS order from the second HLD DFS as the timestamps.

```cpp
int bl[100002], bls = 0;  // block belonging, number of blocks
unsigned step;            // block size
int fa[100002], dp[100002], hs[100002] = {0}, sz[100002] = {0};
// parent, depth, heavy child, size
stack<int> sta;

void dfs1(int x) {
  sz[x] = 1;
  unsigned ss = sta.size();
  for (int i = head[x]; i; i = nxt[i])
    if (ver[i] != fa[x]) {
      fa[ver[i]] = x;
      dp[ver[i]] = dp[x] + 1;
      dfs1(ver[i]);
      sz[x] += sz[ver[i]];
      if (sz[ver[i]] > sz[hs[x]]) hs[x] = ver[i];
      if (sta.size() - ss >= step) {
        bls++;
        while (sta.size() != ss) bl[sta.top()] = bls, sta.pop();
      }
    }
  sta.push(x);
}

// main
if (!sta.empty()) {
  bls++;  // this line is optional
  while (!sta.empty()) bl[sta.top()] = bls, sta.pop();
}
```

### Time Complexity

This is the crucial part, which relates to the choice of block size.

Let the block size be $unit$:

-   For the $x$ pointer, since the distance between nodes in each block is around $unit$, the $x$ pointer moves $unit^2$ times per block ($unit\times dis_{\max}$), totaling $n\times unit$ times ($unit^2 \times (\frac{n}{unit})$).
-   For the $y$ pointer, it moves at most $O(n)$ times per block, totaling $\frac{n^2}{unit}$ times ($n \times (\frac{n}{unit})$).

Summing these up, the minimum is achieved around the square root (since the block size in tree Mo's Algorithm is not fixed, it does not need to be strictly followed).

### Example Problem: [WC2013] Candy Park

Since there is an extra time dimension, the block size should be set to around $n^{0.6}$.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <cstdio>
    #include <stack>
    using namespace std;
    
    int gi() {
      int x, c, op = 1;
      while (c = getchar(), c < '0' || c > '9')
        if (c == '-') op = -op;
      x = c ^ 48;
      while (c = getchar(), c >= '0' && c <= '9')
        x = (x << 3) + (x << 1) + (c ^ 48);
      return x * op;
    }
    
    int head[100002], nxt[200004], ver[200004], tot = 0;
    
    void add(int x, int y) {
      ver[++tot] = y, nxt[tot] = head[x], head[x] = tot;
      ver[++tot] = x, nxt[tot] = head[y], head[y] = tot;
    }
    
    int bl[100002], bls = 0;
    unsigned step;
    int fa[100002], dp[100002], hs[100002] = {0}, sz[100002] = {0}, top[100002],
                                id[100002];
    stack<int> sta;
    
    void dfs1(int x) {
      sz[x] = 1;
      unsigned ss = sta.size();
      for (int i = head[x]; i; i = nxt[i])
        if (ver[i] != fa[x]) {
          fa[ver[i]] = x, dp[ver[i]] = dp[x] + 1;
          dfs1(ver[i]);
          sz[x] += sz[ver[i]];
          if (sz[ver[i]] > sz[hs[x]]) hs[x] = ver[i];
          if (sta.size() - ss >= step) {
            bls++;
            while (sta.size() != ss) bl[sta.top()] = bls, sta.pop();
          }
        }
      sta.push(x);
    }
    
    int cnt = 0;
    
    void dfs2(int x, int hf) {
      top[x] = hf, id[x] = ++cnt;
      if (!hs[x]) return;
      dfs2(hs[x], hf);
      for (int i = head[x]; i; i = nxt[i])
        if (ver[i] != fa[x] && ver[i] != hs[x]) dfs2(ver[i], ver[i]);
    }
    
    int lca(int x, int y) {
      while (top[x] != top[y]) {
        if (dp[top[x]] < dp[top[y]]) swap(x, y);
        x = fa[top[x]];
      }
      return dp[x] < dp[y] ? x : y;
    }
    
    struct qu {
      int x, y, t, id;
    
      bool operator<(const qu a) const {
        return bl[x] == bl[a.x] ? (bl[y] == bl[a.y] ? t < a.t : bl[y] < bl[a.y])
                                : bl[x] < bl[a.x];
      }
    } q[100001];
    
    int qs = 0;
    
    struct ch {
      int x, y, b;
    } upd[100001];
    
    int ups = 0;
    long long ans[100001];
    int b[100001] = {0};
    int a[100001];
    long long w[100001];
    long long v[100001];
    long long now = 0;
    bool vis[100001] = {false};
    
    void back(int t) {
      if (vis[upd[t].x]) {
        now -= w[b[upd[t].y]--] * v[upd[t].y];
        now += w[++b[upd[t].b]] * v[upd[t].b];
      }
      a[upd[t].x] = upd[t].b;
    }
    
    void change(int t) {
      if (vis[upd[t].x]) {
        now -= w[b[upd[t].b]--] * v[upd[t].b];
        now += w[++b[upd[t].y]] * v[upd[t].y];
      }
      a[upd[t].x] = upd[t].y;
    }
    
    void update(int x) {
      if (vis[x])
        now -= w[b[a[x]]--] * v[a[x]];
      else
        now += w[++b[a[x]]] * v[a[x]];
      vis[x] ^= 1;
    }
    
    void move(int x, int y) {
      if (dp[x] < dp[y]) swap(x, y);
      while (dp[x] > dp[y]) update(x), x = fa[x];
      while (x != y) update(x), update(y), x = fa[x], y = fa[y];
    }
    
    int main() {
      int n = gi(), m = gi(), k = gi();
      step = (int)pow(n, 0.6);
      for (int i = 1; i <= m; i++) v[i] = gi();
      for (int i = 1; i <= n; i++) w[i] = gi();
      for (int i = 1; i < n; i++) add(gi(), gi());
      for (int i = 1; i <= n; i++) a[i] = gi();
      for (int i = 1; i <= k; i++)
        if (gi())
          q[++qs].x = gi(), q[qs].y = gi(), q[qs].t = ups, q[qs].id = qs;
        else
          upd[++ups].x = gi(), upd[ups].y = gi();
      for (int i = 1; i <= ups; i++) upd[i].b = a[upd[i].x], a[upd[i].x] = upd[i].y;
      for (int i = ups; i; i--) back(i);
      fa[1] = 1;
      dfs1(1), dfs2(1, 1);
      if (!sta.empty()) {
        bls++;
        while (!sta.empty()) bl[sta.top()] = bls, sta.pop();
      }
      for (int i = 1; i <= n; i++)
        if (id[q[i].x] > id[q[i].y]) swap(q[i].x, q[i].y);
      sort(q + 1, q + qs + 1);
      int x = 1, y = 1, t = 0;
      for (int i = 1; i <= qs; i++) {
        if (x != q[i].x) move(x, q[i].x), x = q[i].x;
        if (y != q[i].y) move(y, q[i].y), y = q[i].y;
        int f = lca(x, y);
        update(f);
        while (t < q[i].t) change(++t);
        while (t > q[i].t) back(t--);
        ans[q[i].id] = now;
        update(f);
      }
      for (int i = 1; i <= qs; i++) printf("%lld\n", ans[i]);
      return 0;
    }
    ```
