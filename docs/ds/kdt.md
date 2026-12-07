author: hsfzLZH1, Ir1d, JosephusW

A k-D Tree (KDT, k-Dimension Tree) is a data structure that can **efficiently process information in $k$-dimensional space**.

When the number of nodes $n$ is much larger than $2^k$, the k-D Tree performs very well in terms of time efficiency.

In competitive programming problems, we typically have $k=2$. In the complexity analysis on this page, we assume $k$ is a constant.

## Building the Tree

A k-D Tree takes the form of a binary search tree, where each node corresponds to a point in $k$-dimensional space. Each subtree contains all points within a $k$-dimensional hyper-rectangle, and all points within this hyper-rectangle are contained within that subtree.

Assuming we know the coordinates of $n$ distinct points in $k$-dimensional space, the steps to build a k-D Tree are as follows:

1.  If the current hyper-rectangle contains only one point, return that point.

2.  Choose a dimension and split the current hyper-rectangle into two along this dimension.

3.  Choose a splitting point: select a point in the chosen dimension. Points with values less than this point in that dimension are grouped into one hyper-rectangle (left subtree), and the rest are grouped into another (right subtree).

4.  Use the selected point as the root of this subtree, and recursively build the left and right subtrees for the two divided hyper-rectangles, maintaining the information of the subtrees.

To facilitate understanding, let's take an example where $k=2$.

![](./images/kdt-1.svg)

The resulting k-D Tree structure might look like this:

![](./images/kdt-2.svg)

In the tree, the coordinates at each node represent the splitting point, and the $x$ or $y$ next to non-leaf nodes indicates the chosen splitting dimension.

The complexity of this approach is not guaranteed. For steps 2 and 3, we propose two optimizations:

1.  Cycle through the $k$ dimensions to ensure that each dimension is used for splitting in any $k$ consecutive levels.
2.  Choose the **median** of the chosen dimension as the splitting point to ensure that the sizes of the left and right subtrees are as equal as possible.

It can be observed that with optimization 2, the height of the constructed k-D Tree is at most $\log n + O(1)$.

Currently, the bottleneck in building a k-D Tree is quickly finding the median in a dimension and partitioning the elements such that those smaller than the median are on the left and the rest are on the right. If we use the `sort` function to sort by that dimension every time, the time complexity is $O(n \log^2 n)$. In fact, finding the median of $n$ elements and placing it in its correct sorted position can be done in $O(n)$ time.

Recall the idea of Quicksort: we pick a number, place those smaller than it to its left and those larger to its right, ensuring the number is in its correct sorted position, then recursively sort the left and right sides. The expected complexity is $O(n \log n)$. However, since a k-D Tree only requires the median to be in its correct sorted position, we only need to recursively sort the **side** that contains the median. It can be proven that the expected complexity of this is $O(n)$. The `algorithm` library provides a function `nth_element()` that performs this exact task. To find the value at the `s[mid]` position after sorting the range `[s[l], s[r]]` according to the rule `cmp`, and ensuring that values to the left of `s[mid]` are smaller and those to the right are larger, we simply write `nth_element(s+l, s+mid, s+r+1, cmp)`.

With this approach, the time complexity of building a k-D Tree is $O(n \log n)$.

## Operations in High-Dimensional Space

When querying information about all points within a high-dimensional rectangular region, we record the maximum and minimum coordinates in each dimension for the subtree of each node. If the hyper-rectangle corresponding to the current subtree has no intersection with the query rectangle, we stop searching that subtree; if the subtree's hyper-rectangle is completely contained within the query rectangle, we return the sum of weights of all points in that subtree; otherwise, we check if the current point is within the query rectangle, update the answer, and recursively search the left and right subtrees.

??? note "Implementation"
    ```cpp
    int query(int p) {
      if (!p) return 0;
      bool flag{false};
      for (int k : {0, 1}) flag |= (!(l.x[k] <= t[p].L[k] && t[p].R[k] <= h.x[k]));
      if (!flag) return t[p].sum;
      for (int k : {0, 1})
        if (t[p].R[k] < l.x[k] || h.x[k] < t[p].L[k]) return 0;
      int ans{0};
      flag = false;
      for (int k : {0, 1}) flag |= (!(l.x[k] <= t[p].x[k] && t[p].x[k] <= h.x[k]));
      if (!flag) ans = t[p].v;
      return ans += query(t[p].l) + query(t[p].r);
    }
    ```

### Complexity Analysis

Consider the 2D case. When querying a rectangle $R$, we classify the nodes in the k-D Tree into three categories:

1.  No intersection with $R$.
2.  Completely contained within $R$.
3.  Partially contained within $R$.

Clearly, the complexity of a single query is proportional to the number of nodes of the third type. Note that the rectangles of the third type either completely contain $R$ or are disjoint from each other. The former case clearly involves only $O(h) = O(\log n)$ nodes. Now we analyze the number of the latter.

First, we can shift all edges of the rectangle by $\epsilon$ so that the query rectangle does not pass through any existing points. This does not affect the set of points covered by the query rectangle.

Note that for the rectangles of the third type that do not contain $R$, one of the edges of $R$ must pass through them. Therefore, we only need to calculate how many rectangles are intersected by each edge of $R$, i.e., the maximum number of rectangles a line segment can pass through.

Consider a node $u$. It has four grandchildren, and the path from $u$ to each grandchild involves one split in each of the two dimensions. Observing this, when a rectangle is divided into four sub-rectangles in this way, a line segment parallel to the coordinate axes passes through at most two regions. That is, a query starting from $u$ will descend into at most two grandchildren that still contain nodes of the third type (this is guaranteed by our boundary shifting).

Since each point is the median of its entire subtree in the splitting dimension during construction, the subtree size is halved at each level. Thus, if the size of $u$'s subtree is $n$, we can write the following recurrence:

$$
T(n)=2T(n/4)+O(1)
$$

By the Master Theorem, $T(n) = O(\sqrt{n})$.

Generalizing the recurrence to a fixed $k \ge 2$ dimensions, we get $T(n) = 2^{k-1}T(n/2^k) + O(1)$, which yields $T(n) = O(n^{1-\frac{1}{k}})$. When $k=1$, the recurrence is $T(n) = T(n/2) + O(1)$, and the complexity is $O(\log n)$.

### Insertion/Deletion

If the set of $k$-dimensional points is dynamic (i.e., points can be inserted or deleted), the balance of the k-D Tree cannot be guaranteed. Due to the structure of the k-D Tree, we cannot directly use binary search tree rotations to maintain balance, and random priorities like those in an FHQ Treap do not guarantee complexity. Below are several maintenance methods, assuming $k \ge 2$ is a constant and queries are for counting or weight sums within a rectangle.

#### Scapegoat-style Rebuilding

Consider the case with only insertions. After an insertion, we can check the subtree sizes along the insertion path and "flatten" any unbalanced subtree, rebuilding it using the median. During rebuilding, we continue to cycle through dimensions based on the node's depth. With a fixed constant $\frac{1}{2} < \alpha < 1$, we require that after each operation, every node satisfies:

$$
\max\{\operatorname{size}(\mathrm{left}),\operatorname{size}(\mathrm{right})\}\le\alpha\operatorname{size}(\mathrm{parent}).
$$

Under this weight-balance condition, the worst-case time complexity for a single query is guaranteed to be:

$$
O(n^p),\qquad p=\frac{k-1}{k-1+\log_2(1/\alpha)}.
$$

where $n$ is the number of nodes currently in the tree. For a fixed $\frac{1}{2} < \alpha < 1$, we have $1 - \frac{1}{k} < p < 1$. For example, if $k=2$ and $\alpha=0.6$, $p \approx 0.5757$; if $k=2$ and $\alpha=0.75$, $p \approx 0.7067$.

??? note "Proof of Complexity"
    Consider one of the bounding hyperplanes $x_i = c$, and count only the non-empty subtrees whose bounding boxes are intersected by this hyperplane.
    
    When splitting along dimension $i$, at most one child's bounding box is intersected, and the size of this child is at most $\alpha$ times the parent's size. When splitting along other dimensions, at most two children's bounding boxes are intersected, but the sum of their sizes does not exceed the parent's size. Therefore, for every $k$ full levels descended, the number of intersected subtrees increases by at most a factor of $b = 2^{k-1}$, while the **sum of the sizes of these subtrees** decreases by at most a factor of $\alpha$.
    
    Let $a_j$ be the number of intersected non-empty subtrees at depth $jk$. Estimating from the number of nodes and the sum of sizes, we get:
    
    $$
    a_j\le b^j,\qquad a_j\le n\alpha^j,
    $$
    
    There are only $k-1$ levels between two such depths, contributing at most a constant factor of nodes, so the total number is:
    
    $$
    O\left(\sum_{j\ge 0}\min\{b^j,n\alpha^j\}\right).
    $$
    
    Let $L = \lfloor \log_{b/\alpha} n \rfloor$. Splitting the sum at $L$, we estimate the first half using $b^j$ and the second half using $n\alpha^j$:
    
    $$
    \sum_{j\ge 0}\min\{b^j,n\alpha^j\}
    \le\sum_{j=0}^{L}b^j+n\sum_{j=L+1}^{\infty}\alpha^j
    =O(n^{\log_{b/\alpha}b})=O(n^p).
    $$
    
    Each node that requires further recursion has its bounding box intersected by one of the boundary hyperplanes of the query rectangle; each such node visits at most two additional children. Summing the contributions of all $2k$ boundaries gives the upper bound for a single query.

Rebuilding a subtree of size $s$ takes $O(s \log s)$ time. Immediately after rebuilding, the sizes of the two children are at most $s/2$. To violate the fixed $\alpha$ weight balance again, at least $\Omega(s)$ points must be inserted into this subtree. Amortizing the rebuilding cost over these insertions, each insertion incurs $O(\log N)$ cost at each ancestor, and there are $O(\log N)$ ancestors, so the amortized complexity per insertion is $O(\log^2 N)$, where $N$ is the maximum size of the tree during operations.

#### Square Root Rebuilding

During insertion, store the points to be inserted and rebuild every $B$ insertions.

For deletions, simply mark the nodes. If strict requirements exist, maintain the number of deleted nodes in the tree and rebuild when this count reaches $B$.

The amortized complexity for modifications is $O(n \log n / B)$, and for queries is $O(B + n^{1-\frac{1}{k}})$. If the number of modifications and queries are of the same order, $B = O(\sqrt{n \log n})$ is optimal (modifications $O(\sqrt{n \log n})$, queries $O(\sqrt{n \log n} + n^{1-\frac{1}{k}})$).

#### Binary Grouping

Consider maintaining several k-D Trees with sizes that are powers of 2, such that the sum of their sizes is $n$.

When inserting, add a new k-D Tree of size 1, then repeatedly merge trees of the same size (by flattening and rebuilding). In practice, you only need to rebuild once.

It is easy to see that the sizes of the trees to be merged must start from $2^0$ and have consecutive exponents. When performing $n$ insertions starting from an empty structure, a tree of size $2^i$ is rebuilt at most $O(n/2^i)$ times, each costing $O(2^i(i+1))$. Summing over all $i$, the total time is $O(n \log^2 n)$, so the amortized complexity per insertion is $O(\log^2 n)$.

For queries, search each tree individually. The complexity is $O\left(\sum_{i \ge 0} (\frac{n}{2^i})^{1-\frac{1}{k}}\right) = O(n^{1-\frac{1}{k}})$.

Therefore, for operation sequences containing only insertions and rectangular counting/sum queries, binary grouping provides a better query upper bound than the fixed $\alpha > \frac{1}{2}$ weight-balance analysis, while maintaining $O(\log^2 n)$ amortized insertion complexity and $O(n)$ space.

### Example Problem

???+ note "[Luogu P4148 Simple Problem](https://www.luogu.com.cn/problem/P4148)"
    On an $n \times n$ 2D matrix initially filled with 0s, perform $q$ operations, each being one of the following:
    
    1.  `1 x y A`: Add $A$ to the value at $(x, y)$.
    2.  `2 x1 y1 x2 y2`: Output the sum of numbers in the rectangle with $(x1, y1)$ as the bottom-left corner and $(x2, y2)$ as the top-right corner (inclusive).
    
    The problem is online. Memory limit is 20MB. The answer and all intermediate values fit in `int`.
    
    $1 \le n \le 500000, 1 \le q \le 200000$

The 20MB memory limit rules out all nested tree structures, and the online requirement rules out CDQ divide and conquer. Only a k-D Tree can be used.

Below is the reference code using binary grouping.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>
    using namespace std;
    constexpr int N(2e5), LG{18};

    struct pt {
      int x[2];
      int v, sum;
      int l, r;
      int L[2], R[2];
    } t[N + 5], l, h;

    int rt[LG];
    int b[N + 5], cnt;

    void upd(int p) {
      t[p].sum = t[t[p].l].sum + t[t[p].r].sum + t[p].v;
      for (int k : {0, 1}) {
        t[p].L[k] = t[p].R[k] = t[p].x[k];
        if (t[p].l) {
          t[p].L[k] = min(t[p].L[k], t[t[p].l].L[k]);
          t[p].R[k] = max(t[p].R[k], t[t[p].l].R[k]);
        }
        if (t[p].r) {
          t[p].L[k] = min(t[p].L[k], t[t[p].r].L[k]);
          t[p].R[k] = max(t[p].R[k], t[t[p].r].R[k]);
        }
      }
    }

    int build(int l, int r, int dep = 0) {
      int p{(l + r) >> 1};
      nth_element(b + l, b + p, b + r + 1,
                  [dep](int x, int y) { return t[x].x[dep] < t[y].x[dep]; });
      int x{b[p]};
      if (l < p) t[x].l = build(l, p - 1, dep ^ 1);
      if (p < r) t[x].r = build(p + 1, r, dep ^ 1);
      upd(x);
      return x;
    }

    void append(int &p) {
      if (!p) return;
      b[++cnt] = p;
      append(t[p].l);
      append(t[p].r);
      p = 0;
    }

    int query(int p) {
      if (!p) return 0;
      bool flag{false};
      for (int k : {0, 1}) flag |= (!(l.x[k] <= t[p].L[k] && t[p].R[k] <= h.x[k]));
      if (!flag) return t[p].sum;
      for (int k : {0, 1})
        if (t[p].R[k] < l.x[k] || h.x[k] < t[p].L[k]) return 0;
      int ans{0};
      flag = false;
      for (int k : {0, 1}) flag |= (!(l.x[k] <= t[p].x[k] && t[p].x[k] <= h.x[k]));
      if (!flag) ans = t[p].v;
      return ans += query(t[p].l) + query(t[p].r);
    }

    int main() {
      int n;
      cin >> n;
      int lst{0};
      n = 0;
      while (true) {
        int op;
        cin >> op;
        if (op == 1) {
          int x, y, A;
          cin >> x >> y >> A;
          x ^= lst;
          y ^= lst;
          A ^= lst;
          t[++n] = {{x, y}, A};
          b[cnt = 1] = n;
          for (int sz{0};; ++sz)
            if (!rt[sz]) {
              rt[sz] = build(1, cnt);
              break;
            } else
              append(rt[sz]);
        } else if (op == 2) {
          cin >> l.x[0] >> l.x[1] >> h.x[0] >> h.x[1];
          l.x[0] ^= lst;
          l.x[1] ^= lst;
          h.x[0] ^= lst;
          h.x[1] ^= lst;
          lst = 0;
          for (int i{0}; i < LG; ++i) lst += query(rt[i]);
          cout << lst << "\n";
        } else
          break;
      }
      return 0;
    }
    ```

## Neighborhood Query

???+ warning "Warning"
    The worst-case time complexity for finding the nearest neighbor using a k-D Tree is still $O(n)$, but it remains an excellent heuristic algorithm. Please be aware of this when using it. The discussion here is limited to deepening the understanding of the k-D Tree structure.

???+ note "Example Problem [Luogu P1429 Closest Pair of Points (Enhanced)](https://www.luogu.com.cn/problem/P1429)"
    Given $n$ points $(x_i, y_i)$ in a plane, find the [Euclidean distance](../geometry/distance.md#euclidean-distance) between the two closest points.
    
    $2 \le n \le 200000, 0 \le x_i, y_i \le 10^9$

First, build a 2-D Tree for these $n$ points.

Iterate through each node and find the point with the minimum distance that is not the node itself. The time complexity of brute-forcing every node in the 2-D Tree is $O(n)$, so pruning is required. Maintain the minimum and maximum coordinates in each dimension for all nodes in the subtree. Let $ans$ be the distance of the closest pair found so far. If the **minimum** distance from the query point to the rectangle containing all points in the subtree is greater than or equal to $ans$, then there is definitely no answer in this subtree, and we do not search it.

Additionally, heuristic search can be used: if both subtrees of a node might contain the answer, search the subtree closer to the query point first. The **minimum distance from the query point to the rectangle corresponding to the subtree acts as the heuristic function** for this problem.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <cstdlib>
    #include <cstring>
    #include <iomanip>
    #include <iostream>
    using namespace std;
    constexpr int MAXN = 200010;
    int n, d[MAXN], lc[MAXN], rc[MAXN];
    double ans = 2e18;

    struct node {
      double x, y;
    } s[MAXN];

    double L[MAXN], R[MAXN], D[MAXN], U[MAXN];

    double dist(int a, int b) {
      return (s[a].x - s[b].x) * (s[a].x - s[b].x) +
             (s[a].y - s[b].y) * (s[a].y - s[b].y);
    }

    bool cmp1(node a, node b) { return a.x < b.x; }

    bool cmp2(node a, node b) { return a.y < b.y; }

    void maintain(int x) {
      L[x] = R[x] = s[x].x;
      D[x] = U[x] = s[x].y;
      if (lc[x])
        L[x] = min(L[x], L[lc[x]]), R[x] = max(R[x], R[lc[x]]),
        D[x] = min(D[x], D[lc[x]]), U[x] = max(U[x], U[lc[x]]);
      if (rc[x])
        L[x] = min(L[x], L[rc[x]]), R[x] = max(R[x], R[rc[x]]),
        D[x] = min(D[x], D[rc[x]]), U[x] = max(U[x], U[rc[x]]);
    }

    int build(int l, int r) {
      if (l > r) return 0;
      if (l == r) {
        maintain(l);
        return l;
      }
      int mid = (l + r) >> 1;
      double avx = 0, avy = 0, vax = 0, vay = 0;  // average variance
      for (int i = l; i <= r; i++) avx += s[i].x, avy += s[i].y;
      avx /= (double)(r - l + 1);
      avy /= (double)(r - l + 1);
      for (int i = l; i <= r; i++)
        vax += (s[i].x - avx) * (s[i].x - avx),
            vay += (s[i].y - avy) * (s[i].y - avy);
      if (vax >= vay)
        d[mid] = 1, nth_element(s + l, s + mid, s + r + 1, cmp1);
      else
        d[mid] = 2, nth_element(s + l, s + mid, s + r + 1, cmp2);
      lc[mid] = build(l, mid - 1), rc[mid] = build(mid + 1, r);
      maintain(mid);
      return mid;
    }

    double f(int a, int b) {
      double ret = 0;
      if (L[b] > s[a].x) ret += (L[b] - s[a].x) * (L[b] - s[a].x);
      if (R[b] < s[a].x) ret += (s[a].x - R[b]) * (s[a].x - R[b]);
      if (D[b] > s[a].y) ret += (D[b] - s[a].y) * (D[b] - s[a].y);
      if (U[b] < s[a].y) ret += (s[a].y - U[b]) * (s[a].y - U[b]);
      return ret;
    }

    void query(int l, int r, int x) {
      if (l > r) return;
      int mid = (l + r) >> 1;
      if (mid != x) ans = min(ans, dist(x, mid));
      if (l == r) return;
      double distl = f(x, lc[mid]), distr = f(x, rc[mid]);
      if (distl < ans && distr < ans) {
        if (distl < distr) {
          query(l, mid - 1, x);
          if (distr < ans) query(mid + 1, r, x);
        } else {
          query(mid + 1, r, x);
          if (distl < ans) query(l, mid - 1, x);
        }
      } else {
        if (distl < ans) query(l, mid - 1, x);
        if (distr < ans) query(mid + 1, r, x);
      }
    }

    int main() {
      cin.tie(nullptr)->sync_with_stdio(false);
      cin >> n;
      for (int i = 1; i <= n; i++) cin >> s[i].x >> s[i].y;
      build(1, n);
      for (int i = 1; i <= n; i++) query(1, n, i);
      cout << fixed << setprecision(4) << sqrt(ans) << '\n';
      return 0;
    }
    ```

???+ note "Example Problem [CQOI2016] K-Farthest Pair"
    Given $n$ points $(x_i, y_i)$ in a plane, find the distance of the $k$-th farthest unordered pair of points under Euclidean distance.
    
    $n \le 100000, 1 \le k \le 100, 0 \le x_i, y_i < 2^{31}$

Similar to the previous problem, but changed from the closest pair to the $k$-farthest pair. The heuristic function is changed to the maximum distance from the query point to the rectangular region corresponding to the subtree. Use a min-heap to maintain the distances of the $k$-farthest pairs found so far. If the distance of the currently found pair is greater than the heap top, pop the heap top and insert the new distance. Similarly, use the heap top's distance to prune.

Since the problem specifies unordered pairs (the pair is the same regardless of the order of the two points), each unordered pair is counted twice, so the input $k$ must be multiplied by 2.

??? note "Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstring>
    #include <iostream>
    #include <queue>
    using namespace std;
    constexpr int MAXN = 100010;
    long long n, k;
    priority_queue<long long, vector<long long>, greater<long long>> q;

    struct node {
      long long x, y;
    } s[MAXN];

    bool cmp1(node a, node b) { return a.x < b.x; }

    bool cmp2(node a, node b) { return a.y < b.y; }

    long long lc[MAXN], rc[MAXN], L[MAXN], R[MAXN], D[MAXN], U[MAXN];

    void maintain(int x) {
      L[x] = R[x] = s[x].x;
      D[x] = U[x] = s[x].y;
      if (lc[x])
        L[x] = min(L[x], L[lc[x]]), R[x] = max(R[x], R[lc[x]]),
        D[x] = min(D[x], D[lc[x]]), U[x] = max(U[x], U[lc[x]]);
      if (rc[x])
        L[x] = min(L[x], L[rc[x]]), R[x] = max(R[x], R[rc[x]]),
        D[x] = min(D[x], D[rc[x]]), U[x] = max(U[x], U[rc[x]]);
    }

    int build(int l, int r) {
      if (l > r) return 0;
      int mid = (l + r) >> 1;
      double av1 = 0, av2 = 0, va1 = 0, va2 = 0;  // average variance
      for (int i = l; i <= r; i++) av1 += s[i].x, av2 += s[i].y;
      av1 /= (r - l + 1);
      av2 /= (r - l + 1);
      for (int i = l; i <= r; i++)
        va1 += (av1 - s[i].x) * (av1 - s[i].x),
            va2 += (av2 - s[i].y) * (av2 - s[i].y);
      if (va1 > va2)
        nth_element(s + l, s + mid, s + r + 1, cmp1);
      else
        nth_element(s + l, s + mid, s + r + 1, cmp2);
      lc[mid] = build(l, mid - 1);
      rc[mid] = build(mid + 1, r);
      maintain(mid);
      return mid;
    }

    long long sq(long long x) { return x * x; }

    long long dist(int a, int b) {
      return max(sq(s[a].x - L[b]), sq(s[a].x - R[b])) +
             max(sq(s[a].y - D[b]), sq(s[a].y - U[b]));
    }

    void query(int l, int r, int x) {
      if (l > r) return;
      int mid = (l + r) >> 1;
      long long t = sq(s[mid].x - s[x].x) + sq(s[mid].y - s[x].y);
      if (t > q.top()) q.pop(), q.push(t);
      long long distl = dist(x, lc[mid]), distr = dist(x, rc[mid]);
      if (distl > q.top() && distr > q.top()) {
        if (distl > distr) {
          query(l, mid - 1, x);
          if (distr > q.top()) query(mid + 1, r, x);
        } else {
          query(mid + 1, r, x);
          if (distl > q.top()) query(l, mid - 1, x);
        }
      } else {
        if (distl > q.top()) query(l, mid - 1, x);
        if (distr > q.top()) query(mid + 1, r, x);
      }
    }

    int main() {
      cin >> n >> k;
      k *= 2;
      for (int i = 1; i <= k; i++) q.push(0);
      for (int i = 1; i <= n; i++) cin >> s[i].x >> s[i].y;
      build(1, n);
      for (int i = 1; i <= n; i++) query(1, n, i);
      cout << q.top() << endl;
      return 0;
    }
    ```

## Practice Problems

[「SDOI2010」Hide and Seek](https://www.luogu.com.cn/problem/P2479)

[「Violet」Angel Doll / SJY Chess](https://www.luogu.com.cn/problem/P4169)

[「National Team」JZPFAR](https://www.luogu.com.cn/problem/P2093)

[「BOI2007」Mokia](https://www.luogu.com.cn/problem/P4390)

[Luogu P4475 Chocolate Kingdom](https://www.luogu.com.cn/problem/P4475)

[「CH Weak Province Contest R2」TATT](https://www.luogu.com.cn/problem/P3769)
