## Persistent Segment Tree

The Persistent Segment Tree is also known as the Chairman Tree (or the Fully Persistent Value Segment Tree), see this [Zhihu discussion](https://www.zhihu.com/question/59195374).

???+ warning "About Functional Segment Trees"
    A **functional segment tree** refers to a segment tree that adopts functional programming paradigms. In functional programming, computer operations are treated as mathematical functions, avoiding mutable states or variables. It is not difficult to find that a functional segment tree is [fully persistent](persistent.md#完全可持久化-fully-persistent).

## Introduction

Let us first introduce a problem: given a sequence $a$ of $n$ integers, answer the $k$-th smallest value within a specified closed interval $[l, r]$.

How would you solve this?

One feasible approach is to use a Persistent Segment Tree.  
The main idea of a Persistent Segment Tree is to save the historical version of each insertion operation in order to query the $k$-th smallest value in an interval.

How should we save them? A naive and brute-force way is to build a new segment tree for every insertion.  
Won't that blow up the memory?

## Explanation

By observation, the number of nodes modified during each update is the same.  
(For example, in the diagram below, the nodes corresponding to a value of $1$ in $[1,8]$ are modified, and the red nodes are the changed ones)  
![](./images/persistent-seg.svg)

Only $O(\log{n})$ nodes are changed, forming a chain. That means the number of modified nodes per update equals the tree height.  
Note that a Persistent Segment Tree cannot use heap-style storage; that is, we cannot use $x \times 2$ and $x \times 2 + 1$ to represent the left and right children. Instead, we must use dynamic node creation (sparse segment trees) and store the child indices explicitly for each node.  
Therefore, by simply recording the left and right children and keeping track of the root node for each inserted value, persistence can be achieved.

Let's simplify the problem: find the $k$-th smallest value in the interval $[1, r]$.  
How to do it? We just need to find the root node version at the time $r$ was inserted, and then perform a standard value segment tree (sometimes called a key-value or domain segment tree) query.

I believe everyone can understand this. Let's return to the original problem: finding the $k$-th smallest value in the interval $[l, r]$.  
Here we can connect this to another concept: **prefix sums**.  
Prefix sums utilize the property of interval subtraction, allowing queries to be answered in $O(1)$ time after preprocessing.

We can find that the statistical information maintained by a Persistent Segment Tree also satisfies this property.  
So... if we need to obtain the statistical information for $[l, r]$, we just need to subtract the information of $[1, l - 1]$ from $[1, r]$.

At this point, the problem is solved!

Regarding the memory consumption, let's analyze: since we use dynamic node creation, a single segment tree has at most $2n-1$ nodes.  
Then, there are $n$ updates, each adding at most $\lceil\log_2{n}\rceil+1$ nodes. Therefore, in the worst case, the total number of nodes after $n$ updates will reach $2n-1+n(\lceil\log_2{n}\rceil+1)$.  
In this problem, $n \leq 10^5$, and a single update adds at most $\lceil\log_2{10^5}\rceil+1 = 18$ nodes. Thus, the total number of nodes after $n$ updates is $2\times 10^5-1+18\times 10^5$, which, ignoring the $-1$, is approximately $20\times 10^5$.

Finally, a piece of advice: never skimp on memory (memory limits in most problems are relatively generous, so you generally don't need to worry about memory exceeding limits)! Be bold and allocate around $2^5\times 10^5$, which is close to twice the base memory (i.e., `n << 5`).

## Implementation

```cpp
#include <algorithm>
#include <cstdio>
#include <cstring>
using namespace std;
constexpr int MAXN = 1e5;  // Data range
int tot, n, m;
int sum[(MAXN << 5) + 10], rt[MAXN + 10], ls[(MAXN << 5) + 10],
    rs[(MAXN << 5) + 10];
int a[MAXN + 10], ind[MAXN + 10], len;

int getid(const int &val) {  // Discretization
  return lower_bound(ind + 1, ind + len + 1, val) - ind;
}

int build(int l, int r) {  // Build tree
  int root = ++tot;
  if (l == r) return root;
  int mid = l + r >> 1;
  ls[root] = build(l, mid);
  rs[root] = build(mid + 1, r);
  return root;  // Return the root node of the subtree
}

int update(int k, int l, int r, int root) {  // Insert operation
  int dir = ++tot;
  ls[dir] = ls[root], rs[dir] = rs[root], sum[dir] = sum[root] + 1;
  if (l == r) return dir;
  int mid = l + r >> 1;
  if (k <= mid)
    ls[dir] = update(k, l, mid, ls[dir]);
  else
    rs[dir] = update(k, mid + 1, r, rs[dir]);
  return dir;
}

int query(int u, int v, int l, int r, int k) {  // Query operation
  int mid = l + r >> 1,
      x = sum[ls[v]] - sum[ls[u]];  // Get the number of values stored in the left child via interval subtraction
  if (l == r) return l;
  if (k <= x)  // If k is less than or equal to x, the k-th smallest number is in the left child
    return query(ls[u], ls[v], l, mid, k);
  else  // Otherwise, it is in the right child
    return query(rs[u], rs[v], mid + 1, r, k - x);
}

void init() {
  scanf("%d%d", &n, &m);
  for (int i = 1; i <= n; ++i) scanf("%d", a + i);
  memcpy(ind, a, sizeof ind);
  sort(ind + 1, ind + n + 1);
  len = unique(ind + 1, ind + n + 1) - ind - 1;
  rt[0] = build(1, len);
  for (int i = 1; i <= n; ++i) rt[i] = update(getid(a[i]), 1, len, rt[i - 1]);
}

int l, r, k;

void work() {
  while (m--) {
    scanf("%d%d%d", &l, &r, &k);
    printf("%d\n", ind[query(rt[l - 1], rt[r], 1, len, k)]);  // Answer queries
  }
}

int main() {
  init();
  work();
  return 0;
}
```

## Extension: Persistent DSU Based on Persistent Segment Trees

A Persistent Segment Tree is a convenient way to implement a persistent DSU. An implementation example of a persistent DSU based on a Persistent Segment Tree is provided here as well.

```cpp
#include <algorithm>
#include <iostream>
using namespace std;

struct SegmentTree {
  int lc, rc, val, rnk;
};

constexpr int MAXN = 100000 + 5;
constexpr int MAXM = 200000 + 5;

SegmentTree
    t[MAXN * 2 +
      MAXM * 40];  // Each operation 1 modifies twice: once for the parent, once for the parent's rank
int rt[MAXM];
int n, m, tot;

int build(int l, int r) {
  int p = ++tot;
  if (l == r) {
    t[p].val = l;
    t[p].rnk = 1;
    return p;
  }
  int mid = (l + r) / 2;
  t[p].lc = build(l, mid);
  t[p].rc = build(mid + 1, r);
  return p;
}

int getRnk(int p, int l, int r, int pos) {  // Query rank
  if (l == r) {
    return t[p].rnk;
  }
  int mid = (l + r) / 2;
  if (pos <= mid) {
    return getRnk(t[p].lc, l, mid, pos);
  } else {
    return getRnk(t[p].rc, mid + 1, r, pos);
  }
}

int modifyRnk(int now, int l, int r, int pos, int val) {  // Modify rank (height)
  int p = ++tot;
  t[p] = t[now];
  if (l == r) {
    t[p].rnk = max(t[p].rnk, val);
    return p;
  }
  int mid = (l + r) / 2;
  if (pos <= mid) {
    t[p].lc = modifyRnk(t[now].lc, l, mid, pos, val);
  } else {
    t[p].rc = modifyRnk(t[now].rc, mid + 1, r, pos, val);
  }
  return p;
}

int query(int p, int l, int r, int pos) {  // Query parent (value in the sequence)
  if (l == r) {
    return t[p].val;
  }
  int mid = (l + r) / 2;
  if (pos <= mid) {
    return query(t[p].lc, l, mid, pos);
  } else {
    return query(t[p].rc, mid + 1, r, pos);
  }
}

int findRoot(int p, int pos) {  // Query root node
  int f = query(p, 1, n, pos);
  if (pos == f) {
    return pos;
  }
  return findRoot(p, f);
}

int modify(int now, int l, int r, int pos, int fa) {  // Modify parent (merge)
  int p = ++tot;
  t[p] = t[now];
  if (l == r) {
    t[p].val = fa;
    return p;
  }
  int mid = (l + r) / 2;
  if (pos <= mid) {
    t[p].lc = modify(t[now].lc, l, mid, pos, fa);
  } else {
    t[p].rc = modify(t[now].rc, mid + 1, r, pos, fa);
  }
  return p;
}

int main() {
  cin.tie(nullptr)->sync_with_stdio(false);
  cin >> n >> m;
  rt[0] = build(1, n);
  for (int i = 1; i <= m; i++) {
    int op, a, b;

    cin >> op;
    if (op == 1) {
      cin >> a >> b;
      int fa = findRoot(rt[i - 1], a), fb = findRoot(rt[i - 1], b);
      if (fa != fb) {
        if (getRnk(rt[i - 1], 1, n, fa) >
            getRnk(rt[i - 1], 1, n, fb)) {  // Union by rank
          swap(fa, fb);
        }
        int tmp = modify(rt[i - 1], 1, n, fa, fb);
        rt[i] = modifyRnk(tmp, 1, n, fb, getRnk(rt[i - 1], 1, n, fa) + 1);
      } else {
        rt[i] = rt[i - 1];
      }
    } else if (op == 2) {
      cin >> a;
      rt[i] = rt[a];
    } else {
      cin >> a >> b;
      rt[i] = rt[i - 1];
      cout << (findRoot(rt[i], a) == findRoot(rt[i], b)) << '\n';
    }
  }

  return 0;
}
```

## References

<https://en.wikipedia.org/wiki/Persistent_data_structure>

<https://www.cnblogs.com/zinthos/p/3899565.html>
