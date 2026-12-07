This article explains the problem of maintaining historical range extrema using a Segment Tree, as discussed in the [2016 National Training Team Paper](https://github.com/OI-wiki/libs/blob/master/%E9%9B%86%E8%AE%AD%E9%98%9F%E5%8E%86%E5%B9%B4%E8%AE%BA%E6%96%87/%E5%9B%BD%E5%AE%B6%E9%9B%86%E8%AE%AD%E9%98%9F2016%E8%AE%BA%E6%96%87%E9%9B%86.pdf) by Ji Rujia.

## Range Extrema

Broadly speaking, range extrema operations refer to setting all numbers in the range $[l, r]$ to $\max(a_i, x)$ or $\min(a_i, x)$.

???+ note "[HDU5306 Gorgeous Sequence](https://acm.hdu.edu.cn/showproblem.php?pid=5306)"
    Maintain a sequence $a$ and perform the following operations:
    
    1.  `0 l r t`: $\forall l\le i\le r,~ a_i=\min(a_i, t)$.
    2.  `1 l r`: Output $\max\limits_{i=l}^r a_i$.
    3.  `2 l r`: Output $\sum\limits_{i=l}^r a_i$.
    
    There are multiple test cases, with $T\le 100$ and $\sum n, \sum m\le 10^6$.

Performing a range $\min$ operation means only numbers greater than $t$ are modified. Therefore, the target of this operation is not the entire range, but rather "the numbers in this range that are greater than $t$." We can adopt the following strategy: each node maintains the range maximum ($Max$), the second maximum ($Se$), the range sum ($Sum$), and the count of the maximum value ($Cnt$). Now, consider the operation of taking the $\min$ of the range with $t$:

1.  If $Max \le t$, this $t$ is clearly meaningless; return immediately.
2.  If $Se < t < Max$, then $t$ can update the maximum value of the current range. We update the range sum by adding $Cnt \times (t - Max)$, update $Max$ to $t$, and set a lazy tag.
3.  If $t \le Se$, we do not know how many numbers are involved in the update. Our strategy is to recursively descend and update, then perform a `pushup`.

What is the complexity of this algorithm? Using potential analysis, the complexity is $O(m \log n)$. See the paper for the detailed analysis.

```cpp
#include <algorithm>
#include <cctype>
#include <iostream>
using namespace std;
constexpr int N = 1e6 + 6;

int t, n, m;
int a[N];
int mx[N << 2], se[N << 2], cn[N << 2], tag[N << 2];
long long sum[N << 2];

void pushup(int u) {  // Push up tags
  const int ls = u << 1, rs = u << 1 | 1;
  sum[u] = sum[ls] + sum[rs];
  if (mx[ls] == mx[rs]) {
    mx[u] = mx[rs];
    se[u] = max(se[ls], se[rs]);
    cn[u] = cn[ls] + cn[rs];
  } else if (mx[ls] > mx[rs]) {
    mx[u] = mx[ls];
    se[u] = max(se[ls], mx[rs]);
    cn[u] = cn[ls];
  } else {
    mx[u] = mx[rs];
    se[u] = max(mx[ls], se[rs]);
    cn[u] = cn[rs];
  }
}

void pushtag(int u, int tg) {  // Tag only, no brute force
  if (mx[u] <= tg) return;
  sum[u] += (1ll * tg - mx[u]) * cn[u];
  mx[u] = tag[u] = tg;
}

void pushdown(int u) {  // Push down tags
  if (tag[u] == -1) return;
  pushtag(u << 1, tag[u]), pushtag(u << 1 | 1, tag[u]);
  tag[u] = -1;
}

void build(int u = 1, int l = 1, int r = n) {  // Build tree
  tag[u] = -1;
  if (l == r) {
    sum[u] = mx[u] = a[l], se[u] = -1, cn[u] = 1;
    return;
  }
  int mid = (l + r) >> 1;
  build(u << 1, l, mid), build(u << 1 | 1, mid + 1, r);
  pushup(u);
}

void modify_min(int L, int R, int v, int u = 1, int l = 1, int r = n) {
  if (mx[u] <= v) return;
  if (L <= l && r <= R && se[u] < v) return pushtag(u, v);
  int mid = (l + r) >> 1;
  pushdown(u);
  if (L <= mid) modify_min(L, R, v, u << 1, l, mid);
  if (mid < R) modify_min(L, R, v, u << 1 | 1, mid + 1, r);
  pushup(u);
}

int query_max(int L, int R, int u = 1, int l = 1, int r = n) {  // Query extreme value
  if (L <= l && r <= R) return mx[u];
  int mid = (l + r) >> 1, r1 = -1, r2 = -1;
  pushdown(u);
  if (L <= mid) r1 = query_max(L, R, u << 1, l, mid);
  if (mid < R) r2 = query_max(L, R, u << 1 | 1, mid + 1, r);
  return max(r1, r2);
}

long long query_sum(int L, int R, int u = 1, int l = 1, int r = n) {  // Value
  if (L <= l && r <= R) return sum[u];
  int mid = (l + r) >> 1;
  long long res = 0;
  pushdown(u);
  if (L <= mid) res += query_sum(L, R, u << 1, l, mid);
  if (mid < R) res += query_sum(L, R, u << 1 | 1, mid + 1, r);
  return res;
}

void go() {  // According to problem requirements
  cin >> n >> m;
  for (int i = 1; i <= n; i++) cin >> a[i];
  build();
  for (int i = 1; i <= m; i++) {
    int op, x, y, z;
    cin >> op >> x >> y;
    if (op == 0)
      cin >> z, modify_min(x, y, z);
    else if (op == 1)
      cout << query_max(x, y) << '\n';
    else
      cout << query_sum(x, y) << '\n';
  }
}

signed main() {
  cin.tie(nullptr)->sync_with_stdio(false);
  cin >> t;
  while (t--) go();
  return 0;
}
```

???+ note "[BZOJ4695 The Fake Female Contestant](https://loj.ac/p/6565)"
    Maintain a sequence $a$ and perform the following operations:
    
    1.  `1 l r x`: $\forall l\le i\le r,~ a_i=a_i+x$.
    2.  `2 l r x`: $\forall l\le i\le r,~ a_i=\max(a_i, x)$.
    3.  `3 l r x`: $\forall l\le i\le r,~ a_i=\min(a_i, x)$.
    4.  `4 l r`: Output $\sum\limits_{i=l}^r a_i$.
    5.  `5 l r`: Output $\max\limits_{i=l}^r a_i$.
    6.  `6 l r`: Output $\min\limits_{i=l}^r a_i$.
    
    $n, m\le 5\times 10^5, |a_i|\le 10^8$. For type 1 operations, $|x|\le 10^3$; for others, $|x|\le 10^8$.

Using the same method, we maintain the maximum, second maximum, count of maximums, minimum, second minimum, count of minimums, and range sum. In addition to this information, we need to maintain lazy tags for range addition, range $\max$, and range $\min$. Compared to the previous problem, this involves the order of tag propagation. We use the following strategy:

1.  We consider the range addition tag to have the highest priority, while the other two tags are equal.
2.  When adding $v$ to a node, in addition to updating the satellite information and the current node's addition tag, we update the range $\max$ and range $\min$ tags with $v$.
3.  When taking the $\min$ of a node with $v$ (ignoring the brute-force recursion, assuming the tag satisfies the condition), besides updating the satellite information, we compare it with the range $\max$ tag. If $v$ is smaller than the range $\max$ tag, all numbers will eventually become $v$, so we update the range $\max$ tag to $v$. Otherwise, do nothing.
4.  The range $\max$ with $v$ is handled similarly.

When maintaining information, if there is only one or two distinct values, the sets of numbers might overlap (e.g., a number is both the maximum and the second minimum), which requires special handling.

```cpp
#include <iostream>
using namespace std;

constexpr int N = 5e5 + 5, SZ = N << 2, INF = 0x7fffffff;

int n, m;
int a[N];

struct data {
  int mx, mx2, mn, mn2, cmx, cmn, tmx, tmn, tad;
  long long sum;
} t[SZ];

void pushup(int u) {
  const int lu = u << 1, ru = u << 1 | 1;
  t[u].sum = t[lu].sum + t[ru].sum;
  if (t[lu].mx == t[ru].mx) {
    t[u].mx = t[lu].mx, t[u].cmx = t[lu].cmx + t[ru].cmx;
    t[u].mx2 = max(t[lu].mx2, t[ru].mx2);
  } else if (t[lu].mx > t[ru].mx) {
    t[u].mx = t[lu].mx, t[u].cmx = t[lu].cmx;
    t[u].mx2 = max(t[lu].mx2, t[ru].mx);
  } else {
    t[u].mx = t[ru].mx, t[u].cmx = t[ru].cmx;
    t[u].mx2 = max(t[lu].mx, t[ru].mx2);
  }
  if (t[lu].mn == t[ru].mn) {
    t[u].mn = t[lu].mn, t[u].cmn = t[lu].cmn + t[ru].cmn;
    t[u].mn2 = min(t[lu].mn2, t[ru].mn2);
  } else if (t[lu].mn < t[ru].mn) {
    t[u].mn = t[lu].mn, t[u].cmn = t[lu].cmn;
    t[u].mn2 = min(t[lu].mn2, t[ru].mn);
  } else {
    t[u].mn = t[ru].mn, t[u].cmn = t[ru].cmn;
    t[u].mn2 = min(t[lu].mn, t[ru].mn2);
  }
}

void push_add(int u, int l, int r, int v) {
  // Update min and max tags while updating addition tag
  t[u].sum += (r - l + 1ll) * v;
  t[u].mx += v, t[u].mn += v;
  if (t[u].mx2 != -INF) t[u].mx2 += v;
  if (t[u].mn2 != INF) t[u].mn2 += v;
  if (t[u].tmx != -INF) t[u].tmx += v;
  if (t[u].tmn != INF) t[u].tmn += v;
  t[u].tad += v;
}

void push_min(int u, int tg) {
  // Note: compare max tags
  if (t[u].mx <= tg) return;
  t[u].sum += (tg * 1ll - t[u].mx) * t[u].cmx;
  if (t[u].mn2 == t[u].mx) t[u].mn2 = tg;  // !!!
  if (t[u].mn == t[u].mx) t[u].mn = tg;    // !!!!!
  if (t[u].tmx > tg) t[u].tmx = tg;        // Update max tag
  t[u].mx = tg, t[u].tmn = tg;
}

void push_max(int u, int tg) {
  if (t[u].mn > tg) return;
  t[u].sum += (tg * 1ll - t[u].mn) * t[u].cmn;
  if (t[u].mx2 == t[u].mn) t[u].mx2 = tg;
  if (t[u].mx == t[u].mn) t[u].mx = tg;
  if (t[u].tmn < tg) t[u].tmn = tg;
  t[u].mn = tg, t[u].tmx = tg;
}

void pushdown(int u, int l, int r) {
  const int lu = u << 1, ru = u << 1 | 1, mid = (l + r) >> 1;
  if (t[u].tad)
    push_add(lu, l, mid, t[u].tad), push_add(ru, mid + 1, r, t[u].tad);
  if (t[u].tmx != -INF) push_max(lu, t[u].tmx), push_max(ru, t[u].tmx);
  if (t[u].tmn != INF) push_min(lu, t[u].tmn), push_min(ru, t[u].tmn);
  t[u].tad = 0, t[u].tmx = -INF, t[u].tmn = INF;
}

void build(int u = 1, int l = 1, int r = n) {
  t[u].tmn = INF, t[u].tmx = -INF;  // Take limit
  if (l == r) {
    t[u].sum = t[u].mx = t[u].mn = a[l];
    t[u].mx2 = -INF, t[u].mn2 = INF;
    t[u].cmx = t[u].cmn = 1;
    return;
  }
  int mid = (l + r) >> 1;
  build(u << 1, l, mid), build(u << 1 | 1, mid + 1, r);
  pushup(u);
}

void add(int L, int R, int v, int u = 1, int l = 1, int r = n) {
  if (R < l || r < L) return;
  if (L <= l && r <= R) return push_add(u, l, r, v);  // !!! Forgot return
  int mid = (l + r) >> 1;
  pushdown(u, l, r);
  add(L, R, v, u << 1, l, mid), add(L, R, v, u << 1 | 1, mid + 1, r);
  pushup(u);
}

void tomin(int L, int R, int v, int u = 1, int l = 1, int r = n) {
  if (R < l || r < L || t[u].mx <= v) return;
  if (L <= l && r <= R && t[u].mx2 < v) return push_min(u, v);  // BUG: Forgot to return
  int mid = (l + r) >> 1;
  pushdown(u, l, r);
  tomin(L, R, v, u << 1, l, mid), tomin(L, R, v, u << 1 | 1, mid + 1, r);
  pushup(u);
}

void tomax(int L, int R, int v, int u = 1, int l = 1, int r = n) {
  if (R < l || r < L || t[u].mn >= v) return;
  if (L <= l && r <= R && t[u].mn2 > v) return push_max(u, v);
  int mid = (l + r) >> 1;
  pushdown(u, l, r);
  tomax(L, R, v, u << 1, l, mid), tomax(L, R, v, u << 1 | 1, mid + 1, r);
  pushup(u);
}

long long qsum(int L, int R, int u = 1, int l = 1, int r = n) {
  if (R < l || r < L) return 0;
  if (L <= l && r <= R) return t[u].sum;
  int mid = (l + r) >> 1;
  pushdown(u, l, r);
  return qsum(L, R, u << 1, l, mid) + qsum(L, R, u << 1 | 1, mid + 1, r);
}

long long qmax(int L, int R, int u = 1, int l = 1, int r = n) {
  if (R < l || r < L) return -INF;
  if (L <= l && r <= R) return t[u].mx;
  int mid = (l + r) >> 1;
  pushdown(u, l, r);
  return max(qmax(L, R, u << 1, l, mid), qmax(L, R, u << 1 | 1, mid + 1, r));
}

long long qmin(int L, int R, int u = 1, int l = 1, int r = n) {
  if (R < l || r < L) return INF;
  if (L <= l && r <= R) return t[u].mn;
  int mid = (l + r) >> 1;
  pushdown(u, l, r);
  return min(qmin(L, R, u << 1, l, mid), qmin(L, R, u << 1 | 1, mid + 1, r));
}

int main() {
  cin.tie(nullptr)->sync_with_stdio(false);
  cin >> n;
  for (int i = 1; i <= n; i++) cin >> a[i];
  build();
  cin >> m;
  for (int i = 1; i <= m; i++) {
    int op, l, r, x;
    cin >> op >> l >> r;
    if (op <= 3) cin >> x;
    if (op == 1)
      add(l, r, x);
    else if (op == 2)
      tomax(l, r, x);
    else if (op == 3)
      tomin(l, r, x);
    else if (op == 4)
      cout << qsum(l, r) << '\n';
    else if (op == 5)
      cout << qmax(l, r) << '\n';
    else
      cout << qmin(l, r) << '\n';
  }
  return 0;
}
```

Ji Rujia proved that the complexity of this algorithm is $O(m \log^2 n)$.

???+ note "Mzl loves segment tree"
    Two sequences $A$ and $B$, where all numbers in $B$ are initially $0$. The operations are:
    
    1.  Range $\min$ on $A$.
    2.  Range $\max$ on $A$.
    3.  Range addition on $A$.
    4.  Query range sum of $B$.
    
    After each operation, if the value of $A_i$ changes, add $1$ to $B_i$. $n, m\le 3\times 10^5$.

First, consider the simplest operation: range addition. As long as $x \neq 0$, all numbers in the range change, so perform a range addition on $B$.

For range extrema operations, you will find that setting and propagating tags corresponds one-to-one with the $B$ array. Essentially, you divide the numbers in the sequence into three categories: maximum, minimum, and non-extrema, and maintain them separately (without explicitly building the sets). Therefore, when setting a tag, update the information for $B$ simultaneously (note: do not set a tag on $B$! Update the information!). During queries, query on $A$, and while propagating tags, update the information for $B$. After finding the required node, return the information from $B$. This operation essentially offloads the maintenance of extrema information to $B$. Again, handle the case of overlapping sets.

???+ note "[CTSN loves segment tree](https://www.luogu.com.cn/problem/U180387)"
    Maintain two sequences $a$ and $b$, and perform the following operations:
    
    1.  `1 l r x`: $\forall l\le i\le r,~ a_i=\min(a_i, x)$.
    2.  `2 l r x`: $\forall l\le i\le r,~ b_i=\min(b_i, x)$.
    3.  `3 l r x`: $\forall l\le i\le r,~ a_i=a_i+x$.
    4.  `4 l r x`: $\forall l\le i\le r,~ b_i=b_i+x$.
    5.  `5 l r`: Output $\max\limits_{i=l}^r (a_i+b_i)$.
    
    $n, m\le 3\times 10^5, |a_i|, |b_i|, |x|\le 10^9$.

We divide the candidate answers $A_i+B_i$ in the range $[l, r]$ into four categories: $A_i, B_i$ are both not the range maximums of $A$ and $B$; $A_i$ is the range maximum of $A$ but $B_i$ is not the range maximum of $B$; $A_i$ is not the range maximum of $A$ but $B_i$ is the range maximum of $B$; $A_i, B_i$ are both range maximums of $A$ and $B$. Let these be $C_{0,0}, C_{1,0}, C_{0,1}, C_{1,1}$. Additionally, we maintain the range maximum and second maximum for $A$ and $B$. The handling of $A$ and $B$ maximums/second maximums during tag propagation is consistent with the previous examples. The $\min$ tag on $A$ affects $C_{1,1}$ and $C_{1,0}$, and the tag on $B$ affects $C_{1,1}$ and $C_{0,1}$. Addition on $A$ and $B$ affects $C_{0,0}, C_{1,0}, C_{0,1}, C_{1,1}$. Just be careful with boundary conditions where $C_{0,0}, C_{1,0}, C_{0,1}$ might not exist.

Next, consider how to maintain $C_{0,0}, C_{1,0}, C_{0,1}, C_{1,1}$ during `pushup`. After updating the maximums of $A$ and $B$, classify based on whether the left/right children's maximums equal the current node's maximums. Taking the left child as an example:

-   When the left child's $A, B$ maximums both equal the current node's, the left child's $C_{0,0}, C_{1,0}, C_{0,1}, C_{1,1}$ contribute to the current node's respective values.
-   When the left child's $A$ maximum equals the current node's but $B$ maximum does not, the left child's $C_{1,0}, C_{1,1}$ contribute to the current node's $C_{1,0}$, and $C_{0,0}, C_{0,1}$ contribute to $C_{0,0}$.
-   When the left child's $A$ maximum does not equal the current node's but $B$ maximum does, the left child's $C_{0,1}, C_{1,1}$ contribute to the current node's $C_{0,1}$, and $C_{0,0}, C_{1,0}$ contribute to $C_{0,0}$.
-   When neither $A$ nor $B$ maximums equal the current node's, the left child's $C_{0,0}, C_{1,0}, C_{0,1}, C_{1,1}$ all contribute to the current node's $C_{0,0}$.

The query result is $\max(C_{0,0}, C_{1,0}, C_{0,1}, C_{1,1})$. Since we maintain both range $\min$ and range addition, the complexity is $O(m \log^2 n)$.

```cpp
#include <algorithm>
#include <cstdint>
#include <iostream>
using i64 = int64_t;

constexpr int N = 300010;
constexpr i64 INF = 1145141919810114514ll;
int n, q, op, l, r;
int a[N], b[N];

int lc(int u) { return (u << 1); }

int rc(int u) { return (u << 1) | 1; }

struct node {
  i64 mx_ab[2][2];  // 0: not max A or B; 1: is max A or B

  i64 max_val() {
    return std::max({mx_ab[0][0], mx_ab[0][1], mx_ab[1][0], mx_ab[1][1]});
  }

  i64 mx1[2], mx2[2];  // 0: A; 1: B
  i64 tag_add[2], tag_mn[2];

  void clr_tag() { tag_add[0] = tag_add[1] = 0, tag_mn[0] = tag_mn[1] = INF; }

  void init(i64 a, i64 b) {
    mx1[0] = a, mx1[1] = b, mx2[0] = mx2[1] = -INF;
    mx_ab[1][1] = a + b, mx_ab[0][1] = mx_ab[1][0] = mx_ab[0][0] = -INF;
  }

  void modify_mn(i64 tg, bool id)  // id 0: A; 1: B
  {
    if (mx1[id] <= tg) return;
    mx_ab[1][1] += (mx_ab[1][1] > -INF) ? (tg - mx1[id]) : 0;
    mx_ab[!id][id] += (mx_ab[!id][id] > -INF) ? (tg - mx1[id]) : 0;
    mx1[id] = tag_mn[id] = tg;
  }

  void modify_add(i64 tg, bool id)  // id 0: A; 1: B
  {
    for (int i = 0; i < 2; ++i)
      for (int j = 0; j < 2; ++j) mx_ab[i][j] += (mx_ab[i][j] > -INF) ? tg : 0;
    mx1[id] += tg, mx2[id] += (mx2[id] > -INF) ? tg : 0;
    tag_mn[id] += (tag_mn[id] < INF) ? tg : 0, tag_add[id] += tg;
  }

  void pushup(const node& l, const node& r) {
    for (int i = 0; i < 2; ++i) {
      if (l.mx1[i] == r.mx1[i])
        mx1[i] = l.mx1[i], mx2[i] = std::max(l.mx2[i], r.mx2[i]);
      else if (l.mx1[i] > r.mx1[i])
        mx1[i] = l.mx1[i], mx2[i] = std::max(l.mx2[i], r.mx1[i]);
      else
        mx1[i] = r.mx1[i], mx2[i] = std::max(l.mx1[i], r.mx2[i]);
    }
    if (l.mx1[0] == mx1[0] && l.mx1[1] == mx1[1]) {
      mx_ab[1][1] = l.mx_ab[1][1], mx_ab[0][1] = l.mx_ab[0][1];
      mx_ab[1][0] = l.mx_ab[1][0], mx_ab[0][0] = l.mx_ab[0][0];
    } else if (l.mx1[0] == mx1[0] && l.mx1[1] != mx1[1]) {
      mx_ab[1][1] = mx_ab[0][1] = -INF;
      mx_ab[1][0] = std::max(l.mx_ab[1][1], l.mx_ab[1][0]);
      mx_ab[0][0] = std::max(l.mx_ab[0][1], l.mx_ab[0][0]);
    } else if (l.mx1[0] != mx1[0] && l.mx1[1] == mx1[1]) {
      mx_ab[1][1] = mx_ab[1][0] = -INF;
      mx_ab[0][1] = std::max(l.mx_ab[1][1], l.mx_ab[0][1]);
      mx_ab[0][0] = std::max(l.mx_ab[1][0], l.mx_ab[0][0]);
    } else {
      mx_ab[1][1] = mx_ab[0][1] = mx_ab[1][0] = -INF;
      mx_ab[0][0] = std::max(
          {l.mx_ab[0][0], l.mx_ab[0][1], l.mx_ab[1][0], l.mx_ab[1][1]});
    }

    if (r.mx1[0] == mx1[0] && r.mx1[1] == mx1[1]) {
      mx_ab[1][1] = std::max(mx_ab[1][1], r.mx_ab[1][1]);
      mx_ab[0][1] = std::max(mx_ab[0][1], r.mx_ab[0][1]);
      mx_ab[1][0] = std::max(mx_ab[1][0], r.mx_ab[1][0]);
      mx_ab[0][0] = std::max(mx_ab[0][0], r.mx_ab[0][0]);
    } else if (r.mx1[0] == mx1[0] && r.mx1[1] != mx1[1]) {
      mx_ab[1][0] = std::max({mx_ab[1][0], r.mx_ab[1][1], r.mx_ab[1][0]});
      mx_ab[0][0] = std::max({mx_ab[0][0], r.mx_ab[0][1], r.mx_ab[0][0]});
    } else if (r.mx1[0] != mx1[0] && r.mx1[1] == mx1[1]) {
      mx_ab[0][1] = std::max({mx_ab[0][1], r.mx_ab[1][1], r.mx_ab[0][1]});
      mx_ab[0][0] = std::max({mx_ab[0][0], r.mx_ab[1][0], r.mx_ab[0][0]});
    } else
      mx_ab[0][0] = std::max({mx_ab[0][0], r.mx_ab[0][0], r.mx_ab[0][1],
                              r.mx_ab[1][0], r.mx_ab[1][1]});
  }
} tr[N << 2];

void pushup(int u) { tr[u].pushup(tr[lc(u)], tr[rc(u)]); }

void pushdown(int u) {
  for (int i = 0; i < 2; ++i)
    if (tr[u].tag_add[i])
      tr[lc(u)].modify_add(tr[u].tag_add[i], i),
          tr[rc(u)].modify_add(tr[u].tag_add[i], i);
  for (int i = 0; i < 2; ++i)
    if (tr[u].tag_mn[i] < INF)
      tr[lc(u)].modify_mn(tr[u].tag_mn[i], i),
          tr[rc(u)].modify_mn(tr[u].tag_mn[i], i);
  tr[u].clr_tag();
}

void _build(int u, int L, int R) {
  tr[u].clr_tag();
  if (L == R) return tr[u].init(a[L], b[L]);
  int M = (L + R) >> 1;
  _build(lc(u), L, M), _build(rc(u), M + 1, R), pushup(u);
}

void build() { _build(1, 1, n); }

void _modify_mn(int u, int l, int r, int L, int R, int v, bool i) {
  if (L > r || R < l || tr[u].mx1[i] <= v) return;
  if (l <= L && R <= r && tr[u].mx2[i] < v) return tr[u].modify_mn(v, i);
  pushdown(u);
  int M = (L + R) >> 1;
  _modify_mn(lc(u), l, r, L, M, v, i), _modify_mn(rc(u), l, r, M + 1, R, v, i);
  pushup(u);
}

void modify_mn(int l, int r, int v, bool i) { _modify_mn(1, l, r, 1, n, v, i); }

void _modify_add(int u, int l, int r, int L, int R, int v, bool i) {
  if (L > r || R < l) return;
  if (l <= L && R <= r) return tr[u].modify_add(v, i);
  pushdown(u);
  int M = (L + R) >> 1;
  _modify_add(lc(u), l, r, L, M, v, i),
      _modify_add(rc(u), l, r, M + 1, R, v, i);
  pushup(u);
}

void modify_add(int l, int r, int v, bool i) {
  _modify_add(1, l, r, 1, n, v, i);
}

node _query(int u, int l, int r, int L, int R) {
  if (l <= L && R <= r) return tr[u];
  pushdown(u);
  int M = (L + R) >> 1;
  if (r <= M) return _query(lc(u), l, r, L, M);
  if (l > M) return _query(rc(u), l, r, M + 1, R);
  node ret;
  node _l = _query(lc(u), l, M, L, M), _r = _query(rc(u), M + 1, r, M + 1, R);
  ret.pushup(_l, _r);
  return ret;
}

node query(int l, int r) { return _query(1, l, r, 1, n); }

using std::cin;
using std::cout;

int main() {
  cin.tie(nullptr)->sync_with_stdio(false);
  cin >> n >> q;
  for (int i = 1; i <= n; ++i) cin >> a[i];
  for (int i = 1; i <= n; ++i) cin >> b[i];
  build();
  while (q--) {
    cin >> op >> l >> r;
    int x;
    switch (op) {
      case 1:
        cin >> x;
        modify_mn(l, r, x, 0);
        break;
      case 2:
        cin >> x;
        modify_mn(l, r, x, 1);
        break;
      case 3:
        cin >> x;
        modify_add(l, r, x, 0);
        break;
      case 4:
        cin >> x;
        modify_add(l, r, x, 1);
        break;
      case 5:
        cout << query(l, r).max_val() << '\n';
        break;
      default:
        break;
    }
  }
}
```

### Summary

This chapter provided four examples covering basic range extrema maintenance, priority handling for multiple tags, the idea of classifying sets, and maintaining multiple classifications. The essence of handling range extrema is the classification and efficient merging of set information. The next chapter explores historical range extrema problems.

## Historical Extrema Problems

### Historical Extrema $\neq$ Persistence

Note that the historical extrema problems discussed here are different from persistent data structures. We categorize these special problems into three types.

#### Historical Maximum

Simply put, the historical maximum of a position is the maximum value that has ever appeared at that position. Formally, we define an auxiliary array $B$, initially identical to $A$. After each operation on $A$, we update the entire array:

$$
\forall i\in[1,n],\ B_i=\max(B_i,A_i)
$$

We call $B_i$ the historical maximum of position $i$.

#### Historical Minimum

Defined similarly to historical maximum; after each operation on $A$, we take the $\min$ of the entire array. $B_i$ is the historical minimum.

#### Historical Version Sum

The auxiliary array $B$ is initially all $0$. After each operation, we add the entire array $A$ to $B$:

$$
\forall i\in[1,n], \ B_i=B_i+A_i
$$

We call $B_i$ the historical version sum at position $i$.

Next, we discuss historical extrema problems in four categories.

### Problems Solvable with Tags

???+ note "[CPU Monitor](https://www.luogu.com.cn/problem/P4314)"
    Sequences $A$ and $B$ are initially identical:
    
    1.  Range assignment $x$ on $A$.
    2.  Range addition $x$ on $A$.
    3.  Query range $\max$ of $A$.
    4.  Query range $\max$ of $B$.
    
    After each operation, we update $\forall i\in [1, n], B_i=\max(B_i, A_i)$. $n, m\le 10^5$.

Ignore operation 1 for now. With only range addition, we maintain a tag $Add$ representing the value added to the current range. To handle historical range $\max$, we define a tag $Pre$, representing the historical maximum of the $Add$ tag during its lifetime.

The "lifetime" of a tag is the period from when a node's tag is created (or last pushed down) until it is pushed down again. During this period, the child nodes remain unchanged. Thus, we can guarantee that the historical maximum of $Add$ within the current tag's lifetime can be updated to the child nodes' tags and information. When pushing down $u$'s tag to child $s$:

$$
Pre_s=\max(Pre_s,Pre_u+Add_s),Add_s=Add_u+Add_s
$$

Information updates are similar. Now, consider operation 1.

Range assignment sets all numbers to one value. After this, whether we add or assign, the numbers in the range remain identical (until the tag is pushed down). Thus, we can treat all tags after the first assignment as assignment tags. A tag's lifetime consists of two stages:
1.  Merging of addition tags (no assignment).
2.  Assignment tag (addition tags are converted to assignment).

We split the $Pre$ tag into $(P_1, P_2)$, where $P_1$ is the maximum addition tag in the first stage, and $P_2$ is the maximum assignment tag in the second. The complexity is $O(m \log n)$.

```cpp
#include <algorithm>
#include <climits>
#include <iostream>
using namespace std;
using ll = long long;

constexpr int N = 1e5 + 7;

struct Tree {
  int mx, _mx;  // Range maximum, range historical maximum
  int ad, _ad;  // Range addition tag, range historical maximum addition tag
  int st, _st;  // Range modification value, range historical maximum modification tag
} g[N * 4];

int a[N];
int n, m;
#define ls u * 2
#define rs u * 2 + 1
#define mid (l + r) / 2

void pushup(int u) {
  g[u].mx = max(g[ls].mx, g[rs].mx);
  g[u]._mx = max(g[ls]._mx, g[rs]._mx);
}

void pushadd(int u, int v, int _v) {
  g[u]._mx = max(g[u]._mx, g[u].mx + _v), g[u].mx += v;
  if (g[u].st == INT_MIN)
    g[u]._ad = max(g[u]._ad, g[u].ad + _v), g[u].ad += v;
  else
    g[u]._st = max(g[u]._st, g[u].st + _v), g[u].st += v;
}

void pushset(int u, int v, int _v) {
  g[u]._mx = max(g[u]._mx, _v), g[u].mx = v;
  g[u]._st = max(g[u]._st, _v), g[u].st = v;
}

void pushdown(int u, int l, int r) {
  if (g[u].ad || g[u]._ad)
    pushadd(ls, g[u].ad, g[u]._ad), pushadd(rs, g[u].ad, g[u]._ad),
        g[u].ad = g[u]._ad = 0;
  if (g[u].st != INT_MIN || g[u]._st != INT_MIN)
    pushset(ls, g[u].st, g[u]._st), pushset(rs, g[u].st, g[u]._st),
        g[u].st = g[u]._st = INT_MIN;
}

void build(int u = 1, int l = 1, int r = n) {
  g[u]._st = g[u].st = INT_MIN;
  if (l == r) {
    g[u].mx = a[l];
    g[u]._mx = a[l];
    return;
  }
  build(ls, l, mid), build(rs, mid + 1, r);
  pushup(u);
}

int L, R;

void add(int v, int u = 1, int l = 1, int r = n) {
  if (R < l || r < L) return;
  if (L <= l && r <= R) return pushadd(u, v, max(v, 0));
  pushdown(u, l, r);
  add(v, ls, l, mid), add(v, rs, mid + 1, r);
  pushup(u);
}

void tset(int v, int u = 1, int l = 1, int r = n) {
  if (R < l || r < L) return;
  if (L <= l && r <= R) return pushset(u, v, v);
  pushdown(u, l, r);
  tset(v, ls, l, mid), tset(v, rs, mid + 1, r);
  pushup(u);
}

int qmax(int u = 1, int l = 1, int r = n) {
  if (R < l || r < L) return INT_MIN;
  if (L <= l && r <= R) return g[u].mx;
  pushdown(u, l, r);
  return max(qmax(ls, l, mid), qmax(rs, mid + 1, r));
}

int qmaxh(int u = 1, int l = 1, int r = n) {
  if (R < l || r < L) return INT_MIN;
  if (L <= l && r <= R) return g[u]._mx;
  pushdown(u, l, r);
  return max(qmaxh(ls, l, mid), qmaxh(rs, mid + 1, r));
}

int main() {
  cin.tie(nullptr)->sync_with_stdio(false);
  cin >> n;
  for (int i = 1; i <= n; ++i) cin >> a[i];
  build();
  int m, z;
  cin >> m;
  for (int i = 1; i <= m; ++i) {
    char op;
    cin >> op;
    while (op == ' ' || op == '\r' || op == '\n') cin >> op;
    cin >> L >> R;
    int x;
    if (op == 'Q')
      cout << qmax() << '\n';
    else if (op == 'A')
      cout << qmaxh() << '\n';
    else if (op == 'P')
      cin >> x, add(x);
    else
      cin >> x, tset(x);
  }
  return 0;
}
```
