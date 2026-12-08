This page will introduce CDQ Divide and Conquer.

## Overview

CDQ Divide and Conquer is a concept rather than a specific algorithm, similar to [Dynamic Programming](../dp/index.md). Currently, applications and extensions of this concept are quite extensive. Based on different principles and implementations, they are roughly divided into three categories:

-   Solving problems related to point pairs.
-   Optimizing and transitioning 1D Dynamic Programming.
-   Converting certain dynamic problems into static problems using CDQ Divide and Conquer.

The concept of CDQ Divide and Conquer was first organized and summarized by IOI 2008 gold medalist Danqi Chen while she was in high school, and it is named after her [^ref1].

## Solving Problems Related to Point Pairs

Most of these problems are similar to "given a sequence of length $n$, count the number of point pairs $(i,j)$ that possess certain characteristics" or "given a sequence of length $n$, find a pair of points $(i,j)$ that maximizes the value of some function."

The algorithmic workflow of CDQ Divide and Conquer to solve such problems is as follows:

1.  Find the midpoint $mid$ of the sequence;

2.  Divide all point pairs $(i,j)$ into 3 categories:

    1.  Point pairs where $1 \leq i \leq mid, 1 \leq j \leq mid$;
    2.  Point pairs where $1 \leq i \leq mid, mid+1 \leq j \leq n$;
    3.  Point pairs where $mid+1 \leq i \leq n, mid+1 \leq j \leq n$.

3.  Split the sequence $(1,n)$ into two sequences $(1,mid)$ and $(mid+1,n)$. At this point, both the first and third categories of point pairs lie entirely within these two sequences;

4.  Recursively process these two categories of point pairs;

5.  Find a way to process the second category of point pairs.

As can be seen, the core idea of CDQ Divide and Conquer is to recursively distribute point pairs to the left and right intervals.

In practical applications, we usually use a function `solve(l,r)` to process point pairs where $l \leq i \leq r, l \leq j \leq r$. The recursive parts in the algorithm workflow above are implemented using `solve(l,mid)` and `solve(mid+1,r)`. The remaining second category of point pairs needs to be solved with an additionally designed algorithm.

### Example Problem

???+ example "[Three-Dimensional Partial Order](https://www.luogu.com.cn/problem/P3810)"
    Given a sequence where each point has three attributes $a_i, b_i, c_i$, find: how many point pairs $(i,j)$ in this sequence satisfy $a_j \leq a_i$, $b_j \leq b_i$, $c_j \leq c_i$, and $j \ne i$.
    
    ??? note "Solution"
        Three-dimensional partial order is a classic problem for CDQ Divide and Conquer.
        
        The problem asks us to count the number of point pairs in the sequence, so let's try using CDQ Divide and Conquer.
        
        First, sort the sequence by $a$.
        
        Suppose we have already written `solve(l,r)`, which recursively handles `solve(l,mid)` and `solve(mid+1,r)`. Now what we need to do is count how many point pairs $(i,j)$ with $l \leq i \leq mid$ and $mid+1 \leq j \leq r$ also satisfy the constraint conditions $a_{i} \leq a_{j}$, $b_{i} \leq b_{j}$, and $c_{i} \leq c_{j}$.
        
        A little thought reveals that the constraint $a_{i} \leq a_{j}$ is already satisfied: since $i \leq mid$ and $j > mid$, $i$ is naturally less than $j$; and since we already sorted the sequence by $a$, $a_{i} \leq a_{j}$ always holds. The remaining constraint conditions are $b_{i} \leq b_{j}$ and $c_{i} \leq c_{j}$. Based on these constraints, we can iterate over $j$ and find how many valid $i$ satisfy the conditions.
        
        To facilitate iteration, sort all points in $(l,mid)$ and $(mid+1,r)$ in ascending order of their $b$ values. Then, sequentially iterate through each $j$, and insert all points $i$ with $b_{i} \leq b_{j}$ into a data structure (here we choose a [Fenwick Tree](../ds/fenwick.md)). At this point, querying the Fenwick Tree for the number of points with $c$ values less than or equal to $c_{j}$ gives the number of valid $i$ that can be matched with point $j$.
        
        When we insert a point whose $c$ value is equal to $x$, we perform a point addition of $1$ at position $x$ in the Fenwick Tree. Querying how many points in the Fenwick Tree are less than or equal to $x$ is essentially calculating a [Prefix Sum](../basic/prefix-sum.md). As long as we [discretize](../misc/discrete.md) all $c$ values in advance, our time complexity will be correct.
        
        For each $j$, we need to insert all points $i$ with $b_{i} \leq b_{j}$ into the Fenwick Tree. Since all $i$ and $j$ have been pre-sorted by their $b$ values, using a two-pointer approach to insert points into the Fenwick Tree reduces the total number of insertions from $O(n^2)$ to $O(n)$.
        
        Through this algorithmic workflow, we process the information regarding the second category of point pairs in $O(n\log n)$ time. The overall time complexity of the algorithm is $T(n)=T(\lfloor \frac{n}{2} \rfloor)+T(\lceil \frac{n}{2} \rceil)+O(n\log n)=O(n\log^2n)$.
    
    ??? note "Reference Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        
        constexpr int MAXN = 1e5 + 10;
        constexpr int MAXK = 2e5 + 10;
        
        int n, k;
        
        struct Element {
          int a, b, c;
          int cnt;
          int res;
        
          bool operator!=(Element other) const {
            if (a != other.a) return true;
            if (b != other.b) return true;
            if (c != other.c) return true;
            return false;
          }
        };
        
        Element e[MAXN];
        Element ue[MAXN];
        int m, t;
        int res[MAXN];
        
        struct BinaryIndexedTree {
          int node[MAXK];
        
          int lowbit(int x) { return x & -x; }
        
          void Add(int pos, int val) {
            while (pos <= k) {
              node[pos] += val;
              pos += lowbit(pos);
            }
            return;
          }
        
          int Ask(int pos) {
            int res = 0;
            while (pos) {
              res += node[pos];
              pos -= lowbit(pos);
            }
            return res;
          }
        } BIT;
        
        bool cmpA(Element x, Element y) {
          if (x.a != y.a) return x.a < y.a;
          if (x.b != y.b) return x.b < y.b;
          return x.c < y.c;
        }
        
        bool cmpB(Element x, Element y) {
          if (x.b != y.b) return x.b < y.b;
          return x.c < y.c;
        }
        
        void CDQ(int l, int r) {
          if (l == r) return;
          int mid = (l + r) / 2;
          CDQ(l, mid);
          CDQ(mid + 1, r);
          std::sort(ue + l, ue + mid + 1, cmpB);
          std::sort(ue + mid + 1, ue + r + 1, cmpB);
          int i = l;
          int j = mid + 1;
          while (j <= r) {
            while (i <= mid && ue[i].b <= ue[j].b) {
              BIT.Add(ue[i].c, ue[i].cnt);
              i++;
            }
            ue[j].res += BIT.Ask(ue[j].c);
            j++;
          }
          for (int k = l; k < i; k++) BIT.Add(ue[k].c, -ue[k].cnt);
          return;
        }
        
        using std::cin;
        using std::cout;
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n >> k;
          for (int i = 1; i <= n; i++) cin >> e[i].a >> e[i].b >> e[i].c;
          std::sort(e + 1, e + n + 1, cmpA);
          for (int i = 1; i <= n; i++) {
            t++;
            if (e[i] != e[i + 1]) {
              m++;
              ue[m].a = e[i].a;
              ue[m].b = e[i].b;
              ue[m].c = e[i].c;
              ue[m].cnt = t;
              t = 0;
            }
          }
          CDQ(1, m);
          for (int i = 1; i <= m; i++) res[ue[i].res + ue[i].cnt - 1] += ue[i].cnt;
          for (int i = 0; i < n; i++) cout << res[i] << '\n';
          return 0;
        }
        ```

???+ example "[CQOI2011 Dynamic Inversions](https://www.luogu.com.cn/problem/P3157)"
    For a sequence $a$, its number of inversions is defined as the number of elements in the set $\{(i,j)| i < j \wedge a_i > a_j \}$.
    
    Now given a permutation of $1\sim n$, elements are deleted one by one in a certain order. Your task is to calculate the number of inversions in the entire sequence before each element is deleted.
    
    ??? note "Reference Code"
        ```cpp
        // Careful derivation yields an expression similar to 3D partial order, basically a standard 3D partial order template
        #include <algorithm>
        #include <iostream>
        using namespace std;
        using ll = long long;
        int n;
        int m;
        
        struct treearray {
          int ta[200010];
        
          void ub(int& x) { x += x & (-x); }
        
          void db(int& x) { x -= x & (-x); }
        
          void c(int x, int t) {
            for (; x <= n + 1; ub(x)) ta[x] += t;
          }
        
          int sum(int x) {
            int r = 0;
            for (; x > 0; db(x)) r += ta[x];
            return r;
          }
        } ta;
        
        struct data_ {
          int val;
          int del;
          int ans;
        } a[100010];
        
        int rv[100010];
        ll res;
        
        // Rewrite two comparisons
        bool cmp1(const data_& a, const data_& b) { return a.val < b.val; }
        
        bool cmp2(const data_& a, const data_& b) { return a.del < b.del; }
        
        void solve(int l, int r) {  // Below is the specific formula, applied
          if (r - l == 1) {
            return;
          }
          int mid = (l + r) / 2;
          solve(l, mid);
          solve(mid, r);
          int i = l + 1;
          int j = mid + 1;
          while (i <= mid) {
            while (a[i].val > a[j].val && j <= r) {
              ta.c(a[j].del, 1);
              j++;
            }
            a[i].ans += ta.sum(m + 1) - ta.sum(a[i].del);
            i++;
          }
          i = l + 1;
          j = mid + 1;
          while (i <= mid) {
            while (a[i].val > a[j].val && j <= r) {
              ta.c(a[j].del, -1);
              j++;
            }
            i++;
          }
          i = mid;
          j = r;
          while (j > mid) {
            while (a[j].val < a[i].val && i > l) {
              ta.c(a[i].del, 1);
              i--;
            }
            a[j].ans += ta.sum(m + 1) - ta.sum(a[j].del);
            j--;
          }
          i = mid;
          j = r;
          while (j > mid) {
            while (a[j].val < a[i].val && i > l) {
              ta.c(a[i].del, -1);
              i--;
            }
            j--;
          }
          sort(a + l + 1, a + r + 1, cmp1);
          return;
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n >> m;
          for (int i = 1; i <= n; i++) {
            cin >> a[i].val;
            rv[a[i].val] = i;
          }
          for (int i = 1; i <= m; i++) {
            int p;
            cin >> p;
            a[rv[p]].del = i;
          }
          for (int i = 1; i <= n; i++) {
            if (a[i].del == 0) a[i].del = m + 1;
          }
          for (int i = 1; i <= n; i++) {
            res += ta.sum(n + 1) - ta.sum(a[i].val);
            ta.c(a[i].val, 1);
          }
          for (int i = 1; i <= n; i++) {
            ta.c(a[i].val, -1);
          }
          solve(0, n);
          sort(a + 1, a + n + 1, cmp2);
          for (int i = 1; i <= m; i++) {
            cout << res << '\n';
            res -= a[i].ans;
          }
          return 0;
        }
        ```

## CDQ Divide and Conquer to Optimize 1D/1D Dynamic Programming Transitions

Related topic: [CDQ Divide and Conquer Optimization for DP](../dp/opt/dp-opt.md#cdq-divide-and-conquer-optimized-dp)

1D/1D Dynamic Programming refers to a specific class of DP problems characterized by a 1D DP array and $O(n)$ transitions. Under favorable conditions, CDQ Divide and Conquer can sometimes reduce their time complexity from $O(n^2)$ to $O(n\log^2n)$.

For example, given a sequence where each element has two attributes $a$ and $b$, we want to compute the values of a DP recurrence relation defined as follows:

$dp_{i}=1+ \max_{j=1}^{i-1}dp_{j}[a_{j} < a_{i}][b_{j} < b_{i}]$

This is a 2D Longest Increasing Subsequence DP equation, meaning that only points $j$ satisfying $j < i, a_{j} < a_{i}, b_{j} < b_{i}$ can update the DP value of point $i$.

Directly transitioning takes $O(n^2)$ time. Below is an explanation of using CDQ Divide and Conquer to optimize the transition process.

We notice that the transition relationship where $dp_{j}$ updates $dp_{i}$ is also a relationship between point pairs, so we can handle it using a method similar to CDQ Divide and Conquer for point pair relationships.

This transition process is relatively standard. Assuming the currently processed interval is $(l,r)$, the general algorithm workflow is as follows:

1.  If $l=r$, it means the $\max$ part of $dp_{r}$ has been fully computed. Directly set $dp_{r} \gets dp_{r} + 1$ and return;
2.  Recursively call `solve(l,mid)`;
3.  Process all transition relationships where $l \leq j \leq mid$ and $mid+1 \leq i \leq r$;
4.  Recursively call `solve(mid+1,r)`.

The approach for the third step is similar to finding three-dimensional partial orders using CDQ Divide and Conquer. When processing the transition relationships for $l \leq j \leq mid$ and $mid+1 \leq i \leq r$, we find that we no longer need to worry about the $j < i$ restriction. Therefore, we still sort all points $i$ and $j$ by their $a$ values, use two pointers to insert point $j$ into the Fenwick Tree, and finally query the prefix maximum to update $dp_{i}$.

### Proof of Correctness for the Transition Process

The biggest difference between this CDQ implementation for DP optimization and the one for handling point pair relationships lies in the processing of point pairs where $l \leq j \leq mid$ and $mid+1 \leq i \leq r$. In the point pair version, this part can be placed anywhere. However, when using CDQ Divide and Conquer to optimize DP, this procedure **must** be sandwiched between $solve(l,mid)$ and $solve(mid+1,r)$. The reason is that DP transitions are **ordered**, and two conditions must be met; otherwise, the result will be incorrect:

1.  All $dp_{j}$ values used to compute $dp_{i}$ must be fully computed; no "half-finished" values can exist.

2.  All $dp_{j}$ values that should contribute to $dp_{i}$ must successfully update $dp_{i}$; no valid $dp_{j}$ can be missed.

These two conditions are easily satisfied in a brute-force $O(n^2)$ algorithm. However, after applying CDQ Divide and Conquer, the transition order is obviously disrupted, so it is necessary to examine the correctness of the transitions.

The recursion tree of CDQ Divide and Conquer is shown below.

![Recursion Tree of CDQ Divide and Conquer](./images/cdq-divide.svg)

When executing the algorithm workflow described above, taking point $8$ as an example, its DP value is updated in 3 functions: `solve(1,8)`, `solve(5,8)`, and `solve(7,8)`. The three intervals used to update it are $(1,4)$, $(5,6)$, and $(7,7)$, which are mutually disjoint. Taking point $5$ as another example, its DP value is computed within the function `solve(1,8)`, and the interval updating it is $(1,4)$. A careful observation reveals that the DP value of any point $i$ is updated $\log n$ times, and the intervals updating it are precisely the $\log n$ disjoint intervals that $(1,i-1)$ is split into on a segment tree. Therefore, we indeed guarantee that all valid $j$ update point $i$, satisfying the second condition.

Next, let's analyze the execution flow of our algorithm:

1.  The first finishing function is `solve(1,1)`. At this point, we find that the value of $dp_{1}$ has been fully computed;
2.  The first function to execute the transition process is `solve(1,2)`. At this point, we find that the value of $dp_{2}$ has been transitioned;
3.  The second finishing function is `solve(2,2)`. At this point, we find that the value of $dp_{2}$ has been fully computed;
4.  Next, `solve(1,2)` finishes, and all $dp$ values in the interval $(1,2)$ are computed;
5.  The next function to execute the transition process is `solve(1,4)`. After this transition finishes, we find that the value of $dp_{3}$ has been transitioned;
6.  The next finishing function is `solve(3,3)`. We find that the DP value of $dp_{3}$ is computed;
7.  Next, the transition executed is `solve(3,4)`. At this point, $dp_{4}$ was transitioned once by $(1,2)$ in `solve(1,4)`, and is now transitioned by $(3,3)$, so the value of $dp_{4}$ is fully transitioned;
8.  `solve(4,4)` finishes, and the value of $dp_{4}$ is computed;
9.  `solve(3,4)` finishes, and the values in $(3,4)$ are computed;
10. `solve(1,4)` finishes, and the values in $(1,4)$ are computed.
11. ……

By simulating the function execution flow, we observe a key fact: whenever `solve(l,r)` finishes, the DP values in the interval $(l,r)$ are completely computed. Since `solve(l,mid)` has already finished every time we execute the transition function, each execution of the transition process is valid and satisfies the first condition.

As seen from the process above, if the recursion tree of CDQ Divide and Conquer is viewed as a segment tree, then CDQ Divide and Conquer is essentially the **in-order traversal** of this segment tree. This is equivalent to processing all DP values in order, just with the transition sequence split apart, which ensures the correctness of the algorithm.

### Example Problem

???+ example "[SDOI2011 Intercepting Missiles](https://www.luogu.com.cn/problem/P2487)"
    To defend against enemy missile attacks, a country developed a missile interception system. However, this system has a flaw: while its first missile can reach any height and intercept a missile of any speed, each subsequent missile cannot be higher than the previous one, and the flight speed of the intercepted missile cannot be greater than the previous one either. One day, radar detects an incoming enemy missile attack. Since the system is still in the trial phase and there is only one set of systems, it may not be able to intercept all missiles.
    
    In cases where not all missiles can be intercepted, we naturally want to choose a plan that minimizes national losses—that is, maximizing the number of intercepted missiles. However, there may be multiple optimal plans that maximize the number of intercepted missiles. If there are multiple optimal plans, we will randomly select one as the final blueprint for intercepting missiles.
    
    Our spies have already obtained the heights and speeds of all enemy missiles. Your task is to calculate the probability of each missile being intercepted when executing the above decision-making process.

??? note "Sample Code"
    ```cpp
    // A 2D longest increasing subsequence problem
    // To determine if an element is in the LIS, run CDQ twice from both directions
    #include <algorithm>
    #include <iomanip>
    #include <iostream>
    using namespace std;
    using db = double;
    constexpr int N = 1e6 + 10;

    struct data_ {
      int h;
      int v;
      int p;
      int ma;
      db ca;
    } a[2][N];

    int n;
    bool tr;

    // Below is the rewritten comparison
    bool cmp1(const data_& a, const data_& b) {
      if (tr)
        return a.h > b.h;
      else
        return a.h < b.h;
    }

    bool cmp2(const data_& a, const data_& b) {
      if (tr)
        return a.v > b.v;
      else
        return a.v < b.v;
    }

    bool cmp3(const data_& a, const data_& b) {
      if (tr)
        return a.p < b.p;
      else
        return a.p > b.p;
    }

    bool cmp4(const data_& a, const data_& b) { return a.v == b.v; }

    struct treearray {
      int ma[2 * N];
      db ca[2 * N];

      void c(int x, int t, db c) {
        for (; x <= n; x += x & (-x)) {
          if (ma[x] == t) {
            ca[x] += c;
          } else if (ma[x] < t) {
            ca[x] = c;
            ma[x] = t;
          }
        }
      }

      void d(int x) {
        for (; x <= n; x += x & (-x)) {
          ma[x] = 0;
          ca[x] = 0;
        }
      }

      void q(int x, int& m, db& c) {
        for (; x > 0; x -= x & (-x)) {
          if (ma[x] == m) {
            c += ca[x];
          } else if (m < ma[x]) {
            c = ca[x];
            m = ma[x];
          }
        }
      }
    } ta;

    int rk[2][N];

    void solve(int l, int r, int t) {  // Recursive execution
      if (r - l == 1) {
        return;
      }
      int mid = (l + r) / 2;
      solve(l, mid, t);
      sort(a[t] + mid + 1, a[t] + r + 1, cmp1);
      int p = l + 1;
      for (int i = mid + 1; i <= r; i++) {
        for (; (cmp1(a[t][p], a[t][i]) || a[t][p].h == a[t][i].h) && p <= mid;
             p++) {
          ta.c(a[t][p].v, a[t][p].ma, a[t][p].ca);
        }
        db c = 0;
        int m = 0;
        ta.q(a[t][i].v, m, c);
        if (a[t][i].ma < m + 1) {
          a[t][i].ma = m + 1;
          a[t][i].ca = c;
        } else if (a[t][i].ma == m + 1) {
          a[t][i].ca += c;
        }
      }
      for (int i = l + 1; i <= mid; i++) {
        ta.d(a[t][i].v);
      }
      sort(a[t] + mid, a[t] + r + 1, cmp3);
      solve(mid, r, t);
      sort(a[t] + l + 1, a[t] + r + 1, cmp1);
    }

    void ih(int t) {
      sort(a[t] + 1, a[t] + n + 1, cmp2);
      rk[t][1] = 1;
      for (int i = 2; i <= n; i++) {
        rk[t][i] = (cmp4(a[t][i], a[t][i - 1])) ? rk[t][i - 1] : i;
      }
      for (int i = 1; i <= n; i++) {
        a[t][i].v = rk[t][i];
      }
      sort(a[t] + 1, a[t] + n + 1, cmp3);
      for (int i = 1; i <= n; i++) {
        a[t][i].ma = 1;
        a[t][i].ca = 1;
      }
    }

    int len;
    db ans;

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n;
      for (int i = 1; i <= n; i++) {
        cin >> a[0][i].h >> a[0][i].v;
        a[0][i].p = i;
        a[1][i].h = a[0][i].h;
        a[1][i].v = a[0][i].v;
        a[1][i].p = i;
      }
      ih(0);
      solve(0, n, 0);
      tr = true;
      ih(1);
      solve(0, n, 1);
      tr = true;
      sort(a[0] + 1, a[0] + n + 1, cmp3);
      sort(a[1] + 1, a[1] + n + 1, cmp3);
      for (int i = 1; i <= n; i++) {
        len = max(len, a[0][i].ma);
      }
      cout << len << '\n';
      for (int i = 1; i <= n; i++) {
        if (a[0][i].ma == len) {
          ans += a[0][i].ca;
        }
      }
      cout << fixed << setprecision(5);
      for (int i = 1; i <= n; i++) {
        if (a[0][i].ma + a[1][i].ma - 1 == len) {
          cout << (a[0][i].ca * a[1][i].ca) / ans << ' ';
        } else {
          cout << "0.00000 ";
        }
      }
      return 0;
    }
    ```

## Converting Dynamic Problems into Static Problems

The purpose of using CDQ Divide and Conquer in the first two cases is to divide the sequence in half and recursively process the relationships between pairs of points to obtain a good time complexity. In this section, however, what is halved is not a general sequence, but a time sequence.

This approach is suitable for certain data structure problems that "require supporting some modifications followed by some queries." Such problems have two characteristics:

-   If queries are [offline](offline.md), all operations naturally form a sequence ordered by time.
-   Each modification is intimately connected with subsequent query operations. There will be $O(n^2)$ such "modification-query" pairs in total.

We can use CDQ Divide and Conquer to handle the relationships between modifications and queries in this operation sequence.

Similar to CDQ Divide and Conquer for point-pair relationships, assuming the sequence currently being divided is $(l, r)$, we first recursively process the modification-query relationships between $(l, mid)$ and $(mid+1, r)$, and then process all modification-query relationships where $l \leq i \leq mid$ and $mid+1 \leq j \leq r$, with $i$ being a modification and $j$ being a query.

Note that if the various modifications are **independent**, we do not need to process the temporal relationships between $l \leq i \leq mid$ and $mid+1 \leq j \leq r$, nor between `solve(l,mid)` and `solve(mid+1,r)` (such as ordinary addition and subtraction problems). However, if the modifications are not independent (for example, assignment operations), the state of the sequence after a modification might depend on previous sequences. In this case, the step of processing all modification-query relationships crossing `mid` must be placed strictly between `solve(l,mid)` and `solve(mid+1,r)`. The reason is the same as why CDQ Divide and Conquer optimizes 1D/1D dynamic programming: dividing in the order of in-order traversal ensures that every modification is executed strictly in chronological order.

### Example Problem

???+ example "Rectangle Addition and Rectangle Sum Query"
    Maintain a 2D array, supporting additions of a number within a rectangular region, and queries for the sum of elements within a rectangular region at each step.
    
    ??? note "Solution"
        For the static version of this problem—namely "given a 2D array, query the sum of a rectangular region multiple times"—there is a classic approach combining sweep-line and Segment Tree. The specific method is to first decompose each rectangle into two operations (insertion and deletion), then decompose each query into the form of subtracting 2D prefix sums, and finally process them offline. However, the original problem contains modifications, so this approach cannot be applied directly.
        
        Let's try applying CDQ Divide and Conquer. We offline all query and modification operations. These operations form a sequence, and there are $O(N^2)$ modification-query pairs. Following the general flow of CDQ Divide and Conquer, we divide all relationships into three categories, process only the modification-query relationships crossing $mid$ in the current level of division, and recursively solve the remaining modification-query relationships.
        
        We observe that all modifications are completed before the queries. At this point, the original problem is equivalent to "there are static rectangles on a plane, and we continuously query the sum of a rectangular region."
        
        Using a sweep-line algorithm, we can process all modification-query relationships crossing $mid$ in $O(n\log n)$ time. The remaining work is to recursively divide the left and right parts of the modification-query relationships.
        
        In CDQ Divide and Conquer implemented this way, the same query is processed $O(\log n)$ times. However, this is fine because the modifications contributing to this query each time are mutually disjoint. The time complexity of the entire process is $T(n)=T(\lfloor \frac{n}{2} \rfloor)+T(\lceil \frac{n}{2} \rceil)+ O(n\log n)=O(n\log^2n)$ .
        
        Observing the above algorithm workflow, we find that initially we could only solve the static rectangle addition and rectangle sum problem, but by simply using CDQ Divide and Conquer, we can offline-solve a dynamic rectangle addition and rectangle sum problem. The essence of converting a dynamic problem into a static problem is that CDQ Divide and Conquer processes only the modification and query relationships crossing a certain point at each step, allowing us to consider the simpler problem where "all queries happen after modifications." It is precisely because of this point that CDQ Divide and Conquer is known as a "tool for converting dynamic problems into static problems."

???+ example "[\[Ynoi2016\] Insects in the Mirror](https://www.luogu.com.cn/problem/P4690)"
    Maintain a sequence $a_i$ of length $n$, with $m$ operations.
    
    1.  Modify the values in the range $[l, r]$ to $x$;
    2.  Query how many distinct numbers appear in the range $[l, r]$, meaning that if the same number appears multiple times, it is counted only once.
    
    One-sentence problem statement: Range assignment and range distinct color counting.
    
    ??? note "Solution"
        Maintain the position of the first identical color point to the left of each position, denoted as $pre_{i}$. Range distinct color counting is then transformed into a classic 2D range counting problem.
        
        Treating a consecutive segment of the same color as a single point, it can be proven that the total change in $pre$ is $O(n+m)$, meaning a single operation causes only $O(1)$ changes in $pre$ values. Thus, we can use CDQ Divide and Conquer to solve the dynamic point-addition rectangle-sum problem.
        
        The specific changes in the $pre$ array can be handled using `std::set`. This technique of using a set to maintain consecutive intervals is also known as an [old driver tree](./odt.md).

??? note "Sample Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    #include <map>
    #include <set>
    #define SNI set<nod>::iterator
    #define SDI set<data>::iterator
    using namespace std;
    constexpr int N = 1e5 + 10;
    int n;
    int m;
    int pre[N];
    int npre[N];
    int a[N];
    int tp[N];
    int lf[N];
    int rt[N];
    int co[N];

    struct modi {
      int t;
      int pos;
      int pre;
      int va;

      friend bool operator<(modi a, modi b) { return a.pre < b.pre; }
    } md[10 * N];

    int tp1;

    struct qry {
      int t;
      int l;
      int r;
      int ans;

      friend bool operator<(qry a, qry b) { return a.l < b.l; }
    } qr[N];

    int tp2;
    int cnt;

    bool cmp(const qry& a, const qry& b) { return a.t < b.t; }

    void modify(int pos, int co)  // Modify function
    {
      if (npre[pos] == co) return;
      md[++tp1] = modi{++cnt, pos, npre[pos], -1};
      md[++tp1] = modi{++cnt, pos, npre[pos] = co, 1};
    }

    namespace prew {
    int lst[2 * N];
    map<int, int> mp;  // Discretize in advance

    void prew() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m;
      for (int i = 1; i <= n; i++) cin >> a[i], mp[a[i]] = 1;
      for (int i = 1; i <= m; i++) {
        cin >> tp[i] >> lf[i] >> rt[i];
        if (tp[i] == 1) cin >> co[i], mp[co[i]] = 1;
      }
      map<int, int>::iterator it, it1;
      for (it = mp.begin(), it1 = it, ++it1; it1 != mp.end(); ++it, ++it1)
        it1->second += it->second;
      for (int i = 1; i <= n; i++) a[i] = mp[a[i]];
      for (int i = 1; i <= n; i++)
        if (tp[i] == 1) co[i] = mp[co[i]];
      for (int i = 1; i <= n; i++) pre[i] = lst[a[i]], lst[a[i]] = i;
      for (int i = 1; i <= n; i++) npre[i] = pre[i];
    }
    }  // namespace prew

    namespace colist {
    struct data {
      int l;
      int r;
      int x;

      friend bool operator<(data a, data b) { return a.r < b.r; }
    };

    set<data> s;

    struct nod {
      int l;
      int r;

      friend bool operator<(nod a, nod b) { return a.r < b.r; }
    };

    set<nod> c[2 * N];
    set<int> bd;

    void split(int mid) {  // Split one node into two nodes
      SDI it = s.lower_bound(data{0, mid, 0});
      data p = *it;
      if (mid == p.r) return;
      s.erase(p);
      s.insert(data{p.l, mid, p.x});
      s.insert(data{mid + 1, p.r, p.x});
      c[p.x].erase(nod{p.l, p.r});
      c[p.x].insert(nod{p.l, mid});
      c[p.x].insert(nod{mid + 1, p.r});
    }

    void del(set<data>::iterator it) {  // Delete an iterator
      bd.insert(it->l);
      SNI it1, it2;
      it1 = it2 = c[it->x].find(nod{it->l, it->r});
      ++it2;
      if (it2 != c[it->x].end()) bd.insert(it2->l);
      c[it->x].erase(it1);
      s.erase(it);
    }

    void ins(data p) {  // Insert a node
      s.insert(p);
      SNI it = c[p.x].insert(nod{p.l, p.r}).first;
      ++it;
      if (it != c[p.x].end()) {
        bd.insert(it->l);
      }
    }

    void stv(int l, int r, int x) {  // Range assignment
      if (l != 1) split(l - 1);
      split(r);
      int p = l;  // After splitting twice, delete all ranges
      while (p != r + 1) {
        SDI it = s.lower_bound(data{0, p, 0});
        p = it->r + 1;
        del(it);
      }
      ins(data{l, r, x});  // Scan the set to process all changing pre values
      for (set<int>::iterator it = bd.begin(); it != bd.end(); ++it) {
        SDI it1 = s.lower_bound(data{0, *it, 0});
        if (*it != it1->l)
          modify(*it, *it - 1);
        else {
          SNI it2 = c[it1->x].lower_bound(nod{0, *it});
          if (it2 != c[it1->x].begin())
            --it2, modify(*it, it2->r);
          else
            modify(*it, 0);
        }
      }
      bd.clear();
    }

    void ih() {
      int nc = a[1];
      int ccnt = 1;  // Insert a contiguous segment into the set
      for (int i = 2; i <= n; i++)
        if (nc != a[i]) {
          s.insert(data{i - ccnt, i - 1, nc}), c[nc].insert(nod{i - ccnt, i - 1});
          nc = a[i];
          ccnt = 1;
        } else {
          ccnt++;
        }
      s.insert(data{n - ccnt + 1, n, a[n]}), c[a[n]].insert(nod{n - ccnt + 1, n});
    }
    }  // namespace colist

    namespace CDQ {
    struct treearray  // Binary Indexed Tree
    {
      int ta[N];

      void c(int x, int t) {
        for (; x <= n; x += x & (-x)) ta[x] += t;
      }

      void d(int x) {
        for (; x <= n; x += x & (-x)) ta[x] = 0;
      }

      int q(int x) {
        int r = 0;
        for (; x; x -= x & (-x)) r += ta[x];
        return r;
      }

      void clear() {
        for (int i = 1; i <= n; i++) ta[i] = 0;
      }
    } ta;

    int srt[N];

    bool cmp1(const int& a, const int& b) { return pre[a] < pre[b]; }

    void solve(int l1, int r1, int l2, int r2, int L, int R) {  // CDQ
      if (l1 == r1 || l2 == r2) return;
      int mid = (L + R) / 2;
      int mid1 = l1;
      while (mid1 != r1 && md[mid1 + 1].t <= mid) mid1++;
      int mid2 = l2;
      while (mid2 != r2 && qr[mid2 + 1].t <= mid) mid2++;
      solve(l1, mid1, l2, mid2, L, mid);
      solve(mid1, r1, mid2, r2, mid, R);
      if (l1 != mid1 && mid2 != r2) {
        sort(md + l1 + 1, md + mid1 + 1);
        sort(qr + mid2 + 1, qr + r2 + 1);
        for (int i = mid2 + 1, j = l1 + 1; i <= r2; i++) {  // Consider the contribution of the left side to the right side
          while (j <= mid1 && md[j].pre < qr[i].l) ta.c(md[j].pos, md[j].va), j++;
          qr[i].ans += ta.q(qr[i].r) - ta.q(qr[i].l - 1);
        }
        for (int i = l1 + 1; i <= mid1; i++) ta.d(md[i].pos);
      }
    }

    void mainsolve() {
      colist::ih();
      for (int i = 1; i <= m; i++)
        if (tp[i] == 1)
          colist::stv(lf[i], rt[i], co[i]);
        else
          qr[++tp2] = qry{++cnt, lf[i], rt[i], 0};
      sort(qr + 1, qr + tp2 + 1);
      for (int i = 1; i <= n; i++) srt[i] = i;
      sort(srt + 1, srt + n + 1, cmp1);
      for (int i = 1, j = 1; i <= tp2; i++) {  // Initialize the value of each query
        while (j <= n && pre[srt[j]] < qr[i].l) ta.c(srt[j], 1), j++;
        qr[i].ans += ta.q(qr[i].r) - ta.q(qr[i].l - 1);
      }
      ta.clear();
      sort(qr + 1, qr + tp2 + 1, cmp);
      solve(0, tp1, 0, tp2, 0, cnt);
      sort(qr + 1, qr + tp2 + 1, cmp);
      for (int i = 1; i <= tp2; i++) cout << qr[i].ans << '\n';
    }
    }  // namespace CDQ

    int main() {
      prew::prew();
      CDQ::mainsolve();
      return 0;
    }
    ```

???+ example "[\[HNOI2010\] City Construction](https://www.luogu.com.cn/problem/P3206)"
    PS Country is a large nation with many cities. King Louis racked his brains for the transportation construction of the cities. Louis can build roads between certain cities, and building roads between different cities requires different costs.
    
    Louis wants to build the minimum number of roads to connect all cities in the country. However, due to certain factors, the cost required to build roads between cities changes over time. Louis will continuously receive news about changes in the construction costs of certain roads. He wants to know the total minimum cost to connect the cities immediately after receiving each piece of news. Louis decides to ask for your help to accomplish this task.
    
    One-sentence problem statement: Given a graph supporting dynamic edge weight modifications, output the minimum cost sum of the minimum spanning tree of the graph after each edge weight modification.
    
    ??? note "Solution"
        In fact, there is an approach combining Segment Tree divide and conquer with Link-Cut Tree (LCT) to solve this problem, but the constant factor of this implementation is too large, and delicate constant-factor optimization tricks may be required to pass this problem. Therefore, we might consider CDQ Divide and Conquer to solve it.
        
        Unlike problems usually solved by CDQ Divide and Conquer, in this case, there are no explicit modification-query relationships to let us divide because we cannot independently consider "what contribution modifying a single edge makes to the minimum spanning tree of the entire graph." The traditional CDQ Divide and Conquer mindset does not seem very applicable here.
        
        As seen from the previous example problem, CDQ Divide and Conquer has a special connection with Segment Trees: CDQ Divide and Conquer implicitly builds a Segment Tree (because the recursion tree of CDQ Divide and Conquer is a Segment Tree). Traditional CDQ considers the relationships between the left and right children of a Segment Tree. This problem, however, requires considering the relationship between a parent and its children; in other words, when processing the interval `solve(l,r)`, if we can find a way to make the scale of the graph proportional to the length of the interval, we can solve the problem.
        
        So how specifically should we design the algorithm?
        
        Suppose we are constructing the minimum spanning tree edge set for the interval $(l, r)$, and we already know the minimum spanning tree edge set of its parent. We assign edge weights of $+ \infty$ and $-\infty$ to the edges that change within the interval $(l, r)$ respectively, run Kruskal's algorithm twice, and find the edges that belong to the minimum spanning trees.
        
        For any given edge:
        
        -   If all modified edge weights in the minimum spanning tree are assigned $+\infty$, and this edge does not appear in the tree, it proves that it cannot possibly appear in the minimum spanning trees for queries in $(l, r)$. Thus, we only add the tree edges of this minimum spanning tree into the edge set for $(l, r)$.
        -   If all modified edge weights in the minimum spanning tree are assigned $-\infty$, and this edge appears in the tree, it proves that it will definitely appear in the minimum spanning tree of the interval $(l, r)$. We can then use a DSU to contract the vertices connected by these edges and add the weights of these edges to the answer.
        
        This way, we construct the edge set for the interval $(l, r)$. The minimum spanning tree found using these edges is equivalent to the minimum spanning tree of the original graph.
        
        Why is our time complexity correct?
        
        First, modified edges are guaranteed to be added to our edge set, and the number of these edges is at the $O(len)$ level.
        
        Next, we need to prove that there are not too many unmodified edges in the edge set. We only add tree edges of the minimum spanning tree where all edge weights are set to $+\infty$, so the number of added edges will not exceed the number of vertices in the current graph.
        
        Now we only need to prove that the number of vertices in the graph at each recursive level is at the $O(len)$ level to show that the number of edges in the graph is at the $O(len)$ level.
        
        Proving that the number of vertices is at the $O(len)$ level becomes very simple. The edges we contract when recursing downward are unmodified edges that appear in the $-\infty$ spanning tree. Conversely, this means we cut off all modified edges that appear in the $-\infty$ spanning tree. Obviously, we cut at most $len$ edges, and the entire graph splits into at most $O(len)$ connected components, making the number of vertices in the new graph at the $O(len)$ level. Thus, we have proven that the graph we use to run Kruskal's algorithm at each level has $O(len)$ vertices and edges, so the time complexity of each level is $O(n\log n)$.
        
        The time complexity is $T(n)=T(\lfloor \frac{n}{2} \rfloor)+T(\lceil \frac{n}{2} \rceil)+ O(n\log n)=O(n\log^2n)$.
        
        The code implementation may be somewhat difficult. Note that path compression cannot be used in the DSU, otherwise rollback operations are not supported. When contracting vertices, we do not need to actually perform vertex contraction; instead, Kruskal's algorithm at each level can be executed directly within the DSU of the previous level.

??? note "Sample Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    #include <stack>
    #include <vector>
    using namespace std;
    using ll = long long;
    int n;
    int m;
    int ask;

    struct bcj {
      int fa[20010];
      int size[20010];

      struct opt {
        int u;
        int v;
      };

      stack<opt> st;

      void ih() {
        for (int i = 1; i <= n; i++) fa[i] = i, size[i] = 1;
      }

      int f(int x) { return (fa[x] == x) ? x : f(fa[x]); }

      void u(int x, int y) {  // With rollback
        int u = f(x);
        int v = f(y);
        if (u == v) return;
        if (size[u] < size[v]) swap(u, v);
        size[u] += size[v];
        fa[v] = u;
        opt o;
        o.u = u;
        o.v = v;
        st.push(o);
      }

      void undo() {
        opt o = st.top();
        st.pop();
        fa[o.v] = o.v;
        size[o.u] -= size[o.v];
      }

      void clear(int tim) {
        while (st.size() > tim) {
          undo();
        }
      }
    } s, s1;

    struct edge  // Static edges
    {
      int u;
      int v;
      ll val;
      int mrk;

      friend bool operator<(edge a, edge b) { return a.val < b.val; }
    } e[50010];

    struct moved {
      int u;
      int v;
    };  // Dynamic edges

    struct query {
      int num;
      ll val;
      ll ans;
    } q[50010];

    bool book[50010];  // Query
    vector<edge> ve[30];
    vector<moved> vq;
    vector<edge> tr;
    ll res[30];
    int tim[30];

    void pushdown(int dep)  // Contract edges
    {
      tr.clear();  // Make a copy here to prevent rollback failure
      for (int i = 0; i < ve[dep].size(); i++) {
        tr.push_back(ve[dep][i]);
      }
      sort(tr.begin(), tr.end());
      for (int i = 0; i < tr.size(); i++) {  // Useless edges
        if (s1.f(tr[i].u) == s1.f(tr[i].v)) {
          tr[i].mrk = -1;
          continue;
        }
        s1.u(tr[i].u, tr[i].v);
      }
      s1.clear(0);
      res[dep + 1] = res[dep];
      for (int i = 0; i < vq.size(); i++) {
        s1.u(vq[i].u, vq[i].v);
      }
      vq.clear();
      for (int i = 0; i < tr.size(); i++) {  // Required edges
        if (tr[i].mrk == -1 || s1.f(tr[i].u) == s1.f(tr[i].v)) continue;
        tr[i].mrk = 1;
        s1.u(tr[i].u, tr[i].v);
        s.u(tr[i].u, tr[i].v);
        res[dep + 1] += tr[i].val;
      }
      s1.clear(0);
      ve[dep + 1].clear();
      for (int i = 0; i < tr.size(); i++) {  // Contract edges
        if (tr[i].mrk != 0) continue;
        edge p;
        p.u = s.f(tr[i].u);
        p.v = s.f(tr[i].v);
        if (p.u == p.v) continue;
        p.val = tr[i].val;
        p.mrk = 0;
        ve[dep + 1].push_back(p);
      }
      return;
    }

    void solve(int l, int r, int dep) {
      tim[dep] = s.st.size();
      int mid = (l + r) / 2;
      if (r - l == 1) {  // Termination condition
        edge p;
        p.u = s.f(e[q[r].num].u);
        p.v = s.f(e[q[r].num].v);
        p.val = q[r].val;
        e[q[r].num].val = q[r].val;
        p.mrk = 0;
        ve[dep].push_back(p);
        pushdown(dep);
        q[r].ans = res[dep + 1];
        s.clear(tim[dep - 1]);
        return;
      }
      for (int i = l + 1; i <= mid; i++) {
        book[q[i].num] = true;
      }
      for (int i = mid + 1; i <= r; i++) {  // Dynamic to static
        if (book[q[i].num]) continue;
        edge p;
        p.u = s.f(e[q[i].num].u);
        p.v = s.f(e[q[i].num].v);
        p.val = e[q[i].num].val;
        p.mrk = 0;
        ve[dep].push_back(p);
      }
      for (int i = l + 1; i <= mid; i++) {  // Query to dynamic
        moved p;
        p.u = s.f(e[q[i].num].u);
        p.v = s.f(e[q[i].num].v);
        vq.push_back(p);
      }
      pushdown(dep);  // Below is the rollback
      for (int i = mid + 1; i <= r; i++) {
        if (book[q[i].num]) continue;
        ve[dep].pop_back();
      }
      for (int i = l + 1; i <= mid; i++) {
        book[q[i].num] = false;
      }
      solve(l, mid, dep + 1);
      for (int i = 0; i < ve[dep].size(); i++) {
        ve[dep][i].mrk = 0;
      }
      for (int i = mid + 1; i <= r; i++) {
        book[q[i].num] = true;
      }
      for (int i = l + 1; i <= mid; i++) {  // Dynamic to static
        if (book[q[i].num]) continue;
        edge p;
        p.u = s.f(e[q[i].num].u);
        p.v = s.f(e[q[i].num].v);
        p.val = e[q[i].num].val;
        p.mrk = 0;
        ve[dep].push_back(p);
      }
      for (int i = mid + 1; i <= r; i++) {  // Query to dynamic
        book[q[i].num] = false;
        moved p;
        p.u = s.f(e[q[i].num].u);
        p.v = s.f(e[q[i].num].v);
        vq.push_back(p);
      }
      pushdown(dep);
      solve(mid, r, dep + 1);
      s.clear(tim[dep - 1]);
      return;  // Roll back time to the previous layer
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n >> m >> ask;
      s.ih();
      s1.ih();
      for (int i = 1; i <= m; i++) {
        cin >> e[i].u >> e[i].v >> e[i].val;
      }
      for (int i = 1; i <= ask; i++) {
        cin >> q[i].num >> q[i].val;
      }
      for (int i = 1; i <= ask; i++) {  // Initial dynamic edges
        book[q[i].num] = true;
        moved p;
        p.u = e[q[i].num].u;
        p.v = e[q[i].num].v;
        vq.push_back(p);
      }
      for (int i = 1; i <= m; i++) {  // Initial static
        if (book[i]) continue;
        ve[1].push_back(e[i]);
      }
      for (int i = 1; i <= ask; i++) {
        book[q[i].num] = false;
      }
      solve(0, ask, 1);
      for (int i = 1; i <= ask; i++) {
        cout << q[i].ans << '\n';
      }
      return 0;
    }
    ```

## References and Notes

[^ref1]: [From "Cash", Discussing the Application of a Class of Divide and Conquer Algorithms](https://www.cs.princeton.edu/~danqic/papers/divide-and-conquer.pdf)
