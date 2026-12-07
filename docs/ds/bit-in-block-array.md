author: Backl1ght, Tiphereth-A, Enter-tainer, Ir1d, ksyx, leoleoasd, Xeonacid, aaron20100919

## Overview

Under certain conditions, Square Root Decomposition combined with a Fenwick Tree (Binary Indexed Tree) can implement some functionalities of Nested Trees (Tree of Trees) while being more concise and easier to implement.

## A Simple Example

A simple example is querying the number of points within a rectangular region in a 2D plane.

???+ note "Rectangular Region Query"
    Given $n$ points $(x_i, y_i)$ in a 2D plane, where $1 \le i \le n, 1 \le x_i, y_i \le n, 1 \le n \le 10^5$, implement the following operations:
    
    1. Given $a, b, c, d$, query the number of points within the rectangle with top-left corner $(a, b)$ and bottom-right corner $(c, d)$.
    2. Given $x, y$, change the $y$-coordinate of the point with $x$-coordinate $x$ to $y$.
    
    The problem is **online**, and it is guaranteed that $x_i \ne x_j(1 \le i, j \le n, i \ne j)$.

Operation 1 can be converted into 4 2D partial order queries using the principle of inclusion-exclusion for rectangles. Since the problem is online, offline algorithms like CDQ Divide and Conquer cannot be used. One might consider Nested Trees, such as a Fenwick Tree nested with a Treap. This solves the problem, but the code is long and the implementation is complex.

Note that the problem provides an additional guarantee that $x_i \ne x_j(1 \le i, j \le n, i \ne j)$. In this case, we can use Square Root Decomposition combined with a Fenwick Tree.

### Initialization

First, since each $x$ corresponds to exactly one $y$, we can use an array to record this mapping. For example, let $Y_i$ denote the $y$-coordinate of the point with $x$-coordinate $i$.

Then, divide the $x$-coordinates into blocks of size $\sqrt n$. Build a value-based Fenwick Tree for each block. Let $T_i$ be the Fenwick Tree corresponding to block $i$, where $T_{i, j}$ represents the number of points in block $i$ whose $y$-coordinates are in the range $(j - \text{lowbit}(j), j]$.

### Query

For operation 1, convert it into 4 2D partial order queries. Now we only need to solve the subproblem: given $a, b$, query how many points satisfy $1 \le x_i \le a$ and $1 \le y_i \le b$.

The range of $x$-coordinates to query is $[1, a]$. Since the rightmost part of the query range might not be a complete block, brute-force scan this segment to check if $Y_i \le b$, and count the number of points that satisfy the condition.

Now, we only need to process the complete blocks. Brute-force scan the preceding blocks, query the Fenwick Tree corresponding to each block for the number of values less than or equal to $b$, and accumulate the result.

Is that all? No. Note that when processing complete blocks, it is essentially querying the prefix sum of $T$. If we also use the Fenwick Tree technique to handle $T$ during updates, the query complexity will be lower.

### Update

The standard approach is to find the block containing point $x$, perform a single-point update on two value-based Fenwick Trees (one subtraction, one addition), and then set $Y_x$ to $y$.

If the optimization mentioned above is used, we also perform a Fenwick Tree update process on $T$. Each update still involves a single-point update on two value-based Fenwick Trees.

By slightly modifying the steps above—for example, changing "one subtraction and one addition" to "only subtraction" for deletion, or "only addition" for insertion—we can handle updates. However, one must ensure that each $x$ corresponds to only one $y$.

### Space Complexity

We divide the data into $\sqrt n$ blocks, and each block has a Fenwick Tree of $O(n)$ space. Thus, the space complexity is $O(n \sqrt n)$.

### Time Complexity

For queries, traversing the incomplete block takes $O(\sqrt n)$. Then, performing a Fenwick Tree query on $T$, where each $T_i$ encountered also undergoes a Fenwick Tree query, results in a complexity of $O(\log (\sqrt n) \log n)$. Therefore, the query time complexity is $O (\sqrt n + \log (\sqrt n) \log n)$.

Updates have the same complexity as queries: $O (\sqrt n + \log (\sqrt n) \log n)$.

## Example Problem 1

???+ note "[Intersection of Permutations](https://codeforces.com/problemset/problem/1093/E)"
    Given two permutations $a$ and $b$, implement the following two operations:
    
    1. Given $l_a, r_a, l_b, r_b$, query the number of elements that appear in both $a[l_a ... r_a]$ and $b[l_b ... r_b]$.
    2. Given $x, y$, perform $swap(b_x, b_y)$.
    
    The sequence length $n$ satisfies $2 \le n \le 2 \cdot 10^5$, and the number of operations $q$ satisfies $1 \le q \le 2 \cdot 10^5$.

For each value $i$, let $x_i$ be its index in permutation $b$, and $y_i$ be its index in permutation $a$. Thus, operation 1 is converted into querying the number of points in a rectangular region, and operation 2 can be viewed as two updates. Since these are permutations, each $x$ corresponds to one $y$, so it can be solved using Square Root Decomposition combined with a Fenwick Tree.

??? note "Reference Code (Square Root Decomposition + Fenwick Tree - 1s)"
    ```cpp
    #include <cmath>
    #include <cstdio>
    using namespace std;
    constexpr int N = 2e5 + 5;
    constexpr int M = 447 + 5;  // sqrt(N) + 5
    
    int n, m, pa[N], pb[N];
    
    int nn, block_size, block_cnt, block_id[N], L[N], R[N], T[M][N];
    
    void build(int n) {
      nn = n;
      block_size = sqrt(nn);
      block_cnt = nn / block_size;
      for (int i = 1; i <= block_cnt; ++i) {
        L[i] = R[i - 1] + 1;
        R[i] = i * block_size;
      }
      if (R[block_cnt] < nn) {
        ++block_cnt;
        L[block_cnt] = R[block_cnt - 1] + 1;
        R[block_cnt] = nn;
      }
      for (int j = 1; j <= block_cnt; ++j)
        for (int i = L[j]; i <= R[j]; ++i) block_id[i] = j;
    }
    
    int lb(int x) { return x & -x; }
    
    void add(int p, int v, int d) {
      for (int i = block_id[p]; i <= block_cnt; i += lb(i))
        for (int j = v; j <= nn; j += lb(j)) T[i][j] += d;
    }
    
    int getsum(int p, int v) {
      if (!p) return 0;
      int res = 0;
      int id = block_id[p];
      for (int i = L[id]; i <= p; ++i)
        if (pb[i] <= v) ++res;
      for (int i = id - 1; i; i -= lb(i))
        for (int j = v; j; j -= lb(j)) res += T[i][j];
      return res;
    }
    
    void update(int x, int y) {
      add(x, pb[x], -1);
      add(y, pb[y], -1);
      swap(pb[x], pb[y]);
      add(x, pb[x], 1);
      add(y, pb[y], 1);
    }
    
    int query(int la, int ra, int lb, int rb) {
      int res = getsum(rb, ra) - getsum(rb, la - 1) - getsum(lb - 1, ra) +
                getsum(lb - 1, la - 1);
      return res;
    }
    
    int main() {
      scanf("%d %d", &n, &m);
      int v;
      for (int i = 1; i <= n; ++i) scanf("%d", &v), pa[v] = i;
      for (int i = 1; i <= n; ++i) scanf("%d", &v), pb[i] = pa[v];
    
      build(n);
      for (int i = 1; i <= n; ++i) add(i, pb[i], 1);
    
      int op, la, lb, ra, rb, x, y;
      for (int i = 1; i <= m; ++i) {
        scanf("%d", &op);
        if (op == 1) {
          scanf("%d %d %d %d", &la, &ra, &lb, &rb);
          printf("%d\n", query(la, ra, lb, rb));
        } else if (op == 2) {
          scanf("%d %d", &x, &y);
          update(x, y);
        }
      }
      return 0;
    }
    ```

??? note "Reference Code (Fenwick Tree + Treap - TLE)"
    ```cpp
    #include <cstdio>
    #include <random>
    using namespace std;
    constexpr int N = 2e5 + 5;
    mt19937 rng(random_device{}());
    
    int n, m, pa[N], pb[N];
    
    // Treap
    struct Treap {
      struct node {
        node *l, *r;
        int sz, rnd, v;
    
        node(int _v) : l(NULL), r(NULL), sz(1), rnd(rng()), v(_v) {}
      };
    
      int get_size(node*& p) { return p ? p->sz : 0; }
    
      void push_up(node*& p) {
        if (!p) return;
        p->sz = get_size(p->l) + get_size(p->r) + 1;
      }
    
      node* root;
    
      node* merge(node* a, node* b) {
        if (!a) return b;
        if (!b) return a;
        if (a->rnd < b->rnd) {
          a->r = merge(a->r, b);
          push_up(a);
          return a;
        } else {
          b->l = merge(a, b->l);
          push_up(b);
          return b;
        }
      }
    
      void split_val(node* p, const int& k, node*& a, node*& b) {
        if (!p)
          a = b = NULL;
        else {
          if (p->v <= k) {
            a = p;
            split_val(p->r, k, a->r, b);
            push_up(a);
          } else {
            b = p;
            split_val(p->l, k, a, b->l);
            push_up(b);
          }
        }
      }
    
      void split_size(node* p, int k, node*& a, node*& b) {
        if (!p)
          a = b = NULL;
        else {
          if (get_size(p->l) <= k) {
            a = p;
            split_size(p->r, k - get_size(p->l), a->r, b);
            push_up(a);
          } else {
            b = p;
            split_size(p->l, k, a, b->l);
            push_up(b);
          }
        }
      }
    
      void ins(int val) {
        node *a, *b;
        split_val(root, val, a, b);
        a = merge(a, new node(val));
        root = merge(a, b);
      }
    
      void del(int val) {
        node *a, *b, *c, *d;
        split_val(root, val, a, b);
        split_val(a, val - 1, c, d);
        delete d;
        root = merge(c, b);
      }
    
      int qry(int val) {
        node *a, *b;
        split_val(root, val, a, b);
        int res = get_size(a);
        root = merge(a, b);
        return res;
      }
    
      int qry(int l, int r) { return qry(r) - qry(l - 1); }
    };
    
    // Fenwick Tree
    Treap T[N];
    
    int lb(int x) { return x & -x; }
    
    void ins(int x, int v) {
      for (; x <= n; x += lb(x)) T[x].ins(v);
    }
    
    void del(int x, int v) {
      for (; x <= n; x += lb(x)) T[x].del(v);
    }
    
    int qry(int x, int mi, int ma) {
      int res = 0;
      for (; x; x -= lb(x)) res += T[x].qry(mi, ma);
      return res;
    }
    
    int main() {
      scanf("%d %d", &n, &m);
      int v;
      for (int i = 1; i <= n; ++i) scanf("%d", &v), pa[v] = i;
      for (int i = 1; i <= n; ++i) scanf("%d", &v), pb[i] = pa[v];
      for (int i = 1; i <= n; ++i) ins(i, pb[i]);
    
      int op, la, lb, ra, rb, x, y;
      for (int i = 1; i <= m; ++i) {
        scanf("%d", &op);
        if (op == 1) {
          scanf("%d %d %d %d", &la, &ra, &lb, &rb);
          printf("%d\n", qry(rb, la, ra) - qry(lb - 1, la, ra));
        } else if (op == 2) {
          scanf("%d %d", &x, &y);
          del(x, pb[x]);
          del(y, pb[y]);
          swap(pb[x], pb[y]);
          ins(x, pb[x]);
          ins(y, pb[y]);
        }
      }
      return 0;
    }
    ```

## Example Problem 2

???+ note "[Complicated Computations](https://codeforces.com/contest/1436/problem/E)"
    Given a sequence $a$, let $b$ be the array formed by the MEX of all contiguous subsequences of $a$. Find the MEX of $b$. The MEX of a sequence is the smallest **positive integer** that does not appear in the sequence.
    
    The sequence length $n$ satisfies $1 \le n \le 10^5$.

**Observation**: The MEX of a sequence is $mex$ if and only if the sequence contains all integers from $1$ to $mex-1$, but does not contain $mex$.

Check sequentially whether there exists a contiguous subsequence with MEX equal to $1, 2, \dots, n+1$. If there is no contiguous subsequence with MEX equal to $i$, then the answer is $i$. If all exist, the answer is $n + 2$.

When checking $i$, treat the sequence as multiple segments separated by zero or more occurrences of $i$. If there exists a segment that contains all integers from $1$ to $i - 1$ but does not contain $i$, then there exists a contiguous subsequence with MEX equal to $i$.

Use an array $Y_j$ to record the position of the previous element with value $a_j$. Let $j$ be $x$, $Y_j$ be $y$, and $a_j$ be $z$. Thus, checking whether a segment contains all integers from $1$ to $i - 1$ is a 3D partial order problem. Formally, checking whether the MEX of segment $[l, r]$ is $i$ is equivalent to checking if the number of points satisfying $l \le j \le r, Y_j \le l - 1, a_j \le i - 1$ is equal to $i-1$.

If we insert the corresponding points only after checking elements with value $i$, then because only elements with $a_j \le i - 1$ exist within $[l, r]$, the 3D partial order problem can be reduced to a 2D partial order problem.

??? note "Reference Code (Square Root Decomposition + Fenwick Tree - 78ms)"
    ```cpp
    #include <cmath>
    #include <cstdio>
    #include <vector>
    using namespace std;
    constexpr int N = 1e5 + 5;
    constexpr int M = 316 + 5;  // sqrt(N) + 5
    
    // Block decomposition
    int nn, b[N], block_size, block_cnt, block_id[N], L[N], R[N], T[M][N];
    
    void build(int n) {
      nn = n;
      block_size = sqrt(nn);
      block_cnt = nn / block_size;
      for (int i = 1; i <= block_cnt; ++i) {
        L[i] = R[i - 1] + 1;
        R[i] = i * block_size;
      }
      if (R[block_cnt] < nn) {
        ++block_cnt;
        L[block_cnt] = R[block_cnt - 1] + 1;
        R[block_cnt] = nn;
      }
      for (int j = 1; j <= block_cnt; ++j)
        for (int i = L[j]; i <= R[j]; ++i) block_id[i] = j;
    }
    
    int lb(int x) { return x & -x; }
    
    // d = 1: Add point (p, v)
    // d = -1: Remove point (p, v)
    void add(int p, int v, int d) {
      for (int i = block_id[p]; i <= block_cnt; i += lb(i))
        for (int j = v; j <= nn; j += lb(j)) T[i][j] += d;
    }
    
    // Query number of points in [1, p] with y-coordinate <= v
    int getsum(int p, int v) {
      if (!p) return 0;
      int res = 0;
      int id = block_id[p];
      for (int i = L[id]; i <= p; ++i)
        if (b[i] && b[i] <= v) ++res;
      for (int i = id - 1; i; i -= lb(i))
        for (int j = v; j; j -= lb(j)) res += T[i][j];
      return res;
    }
    
    // Query number of points in [l, r] with y-coordinate <= val
    int query(int l, int r, int val) {
      if (l > r) return -1;
      int res = getsum(r, val) - getsum(l - 1, val);
      return res;
    }
    
    // Add point (p, v)
    void update(int p, int v) {
      b[p] = v;
      add(p, v, 1);
    }
    
    int n, a[N];
    vector<int> g[N];
    
    int main() {
      scanf("%d", &n);
    
      // Added sentinel nodes to simplify logic
      // Shifted by one to avoid infinite loops in Fenwick tree when index is 0
      // a_1 and a_{n+2} are sentinel nodes
      for (int i = 2; i <= n + 1; ++i) scanf("%d", &a[i]);
      for (int i = 2; i <= n + 1; ++i) g[a[i]].push_back(i);
    
      // Block decomposition
      build(n + 2);
    
      int ans = n + 2, lst, ok;
      for (int i = 1; i <= n + 1; ++i) {
        g[i].push_back(n + 2);
    
        lst = 1;
        ok = 0;
        for (int pos : g[i]) {
          if (query(lst + 1, pos - 1, lst) == i - 1) {
            ok = 1;
            break;
          }
          lst = pos;
        }
    
        if (!ok) {
          ans = i;
          break;
        }
    
        lst = 1;
        g[i].pop_back();
        for (int pos : g[i]) {
          update(pos, lst);
          lst = pos;
        }
      }
      printf("%d\n", ans);
      return 0;
    }
    ```

??? note "Reference Code (Segment Tree + Treap - 468ms)"
    ```cpp
    #include <cstdio>
    #include <random>
    #include <vector>
    using namespace std;
    constexpr int N = 1e5 + 5;
    
    vector<int> g[N];
    int n, a[N];
    
    mt19937 rng(random_device{}());
    
    struct Treap {
      struct node {
        node *l, *r;
        unsigned rnd;
        int sz, v;
    
        node(int _v) : l(NULL), r(NULL), rnd(rng()), sz(1), v(_v) {}
      };
    
      int get_size(node*& p) { return p ? p->sz : 0; }
    
      void push_up(node*& p) {
        if (!p) return;
        p->sz = get_size(p->l) + get_size(p->r) + 1;
      }
    
      node* root;
    
      node* merge(node* a, node* b) {
        if (!a) return b;
        if (!b) return a;
        if (a->rnd < b->rnd) {
          a->r = merge(a->r, b);
          push_up(a);
          return a;
        } else {
          b->l = merge(a, b->l);
          push_up(b);
          return b;
        }
      }
    
      void split_val(node* p, const int& k, node*& a, node*& b) {
        if (!p)
          a = b = NULL;
        else {
          if (p->v <= k) {
            a = p;
            split_val(p->r, k, a->r, b);
            push_up(a);
          } else {
            b = p;
            split_val(p->l, k, a, b->l);
            push_up(b);
          }
        }
      }
    
      void split_size(node* p, int k, node*& a, node*& b) {
        if (!p)
          a = b = NULL;
        else {
          if (get_size(p->l) <= k) {
            a = p;
            split_size(p->r, k - get_size(p->l), a->r, b);
            push_up(a);
          } else {
            b = p;
            split_size(p->l, k, a, b->l);
            push_up(b);
          }
        }
      }
    
      void insert(int val) {
        node *a, *b;
        split_val(root, val, a, b);
        a = merge(a, new node(val));
        root = merge(a, b);
      }
    
      int query(int val) {
        node *a, *b;
        split_val(root, val, a, b);
        int res = get_size(a);
        root = merge(a, b);
        return res;
      }
    
      int qry(int l, int r) { return query(r) - query(l - 1); }
    };
    
    // Segment Tree
    Treap T[N << 2];
    
    void insert(int x, int l, int r, int p, int val) {
      T[x].insert(val);
      if (l == r) return;
      int mid = (l + r) >> 1;
      if (p <= mid)
        insert(x << 1, l, mid, p, val);
      else
        insert(x << 1 | 1, mid + 1, r, p, val);
    }
    
    int query(int x, int l, int r, int L, int R, int val) {
      if (l == L && r == R) return T[x].query(val);
      int mid = (l + r) >> 1;
      if (R <= mid) return query(x << 1, l, mid, L, R, val);
      if (L > mid) return query(x << 1 | 1, mid + 1, r, L, R, val);
      return query(x << 1, l, mid, L, mid, val) +
             query(x << 1 | 1, mid + 1, r, mid + 1, R, val);
    }
    
    int query(int l, int r, int val) {
      if (l > r) return -1;
      return query(1, 1, n, l, r, val);
    }
    
    int main() {
      scanf("%d", &n);
      for (int i = 1; i <= n; ++i) scanf("%d", &a[i]);
      for (int i = 1; i <= n; ++i) g[a[i]].push_back(i);
    
      // a_0 and a_{n+1} are sentinel nodes
      int ans = n + 2, lst, ok;
      for (int i = 1; i <= n + 1; ++i) {
        g[i].push_back(n + 1);
    
        lst = 0;
        ok = 0;
        for (int pos : g[i]) {
          if (query(lst + 1, pos - 1, lst) == i - 1) {
            ok = 1;
            break;
          }
          lst = pos;
        }
    
        if (!ok) {
          ans = i;
          break;
        }
    
        lst = 0;
        g[i].pop_back();
        for (int pos : g[i]) {
          insert(1, 1, n, pos, lst);
          lst = pos;
        }
      }
      printf("%d\n", ans);
      return 0;
    }
    ```
