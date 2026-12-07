## Introduction

???+ note "[Luogu 4097 [HEOI2013] Segment](https://www.luogu.com.cn/problem/P4097)"
    You are required to maintain two operations on a Cartesian coordinate system (forced online):
    
    1. Add a line segment to the plane. Let the index of the newly inserted line segment be $i$, and its two endpoints be $(x_0, y_0)$ and $(x_1, y_1)$.
    2. Given a number $k$, query the index of the line segment that intersects the line $x = k$ with the maximum $y$-coordinate at the intersection (if multiple line segments have the maximum $y$-coordinate at the intersection with the query line, output the one with the smallest index). In particular, if no line segment intersects the given line, output $0$.
    
    Data constraints: Total number of operations $1 \leq n \leq 10^5$, $1 \leq k, x_0, x_1 \leq 39989$, $1 \leq y_0, y_1 \leq 10^9$.

We find that traditional segment trees cannot well maintain such information. In this case, the **Li Chao Segment Tree** naturally emerges.

## Algorithm

We can transform the task into maintaining the following operations:

- Add a linear function with the domain $[l, r]$;
- Given $k$, find the linear function among all those whose domain contains $k$ that has the maximum value at $x = k$. If multiple functions have the same value, choose the one with the smallest index.

???+ warning "Note"
    When a line segment is perpendicular to the $x$-axis, a division-by-zero situation may occur. Assuming the two endpoints of the line segment are $(x, y_0)$ and $(x, y_1)$ with $y_0 < y_1$, insert the linear function $f(x) = 0 \cdot x + y_1$ with the domain $[x, x]$.

Seeing interval updates, we follow the common approach of segment trees for interval problems by giving each node a lazy tag. The lazy tag of each node $i$ is a line segment, denoted as $l_i$, which means $l_i$ is used to update the entire interval represented by that node.

Now we need to insert a line segment $f$, and consider a segment tree interval completely covered by the new line segment $f$. If this interval has no tag, we directly set the tag to be updated by this line segment.

If this interval already has a tag, since tags are difficult to merge, we can only push down the tag. However, the child nodes also have their own tags, which may also cause conflicts, so we must recursively push down the tags.

![](images/li-chao-tree-1.svg)

As shown in the figure, based on whether the value of the new line segment $f$ is greater than the original tag $g$, we can divide the current interval into two subintervals. Among them, **certainly one subinterval is completely contained by the left interval or the right interval**. In other words, between the two line segments, there must be one line segment that can only become the answer for the left interval, or only become the answer for the right interval. We use this line segment to recursively update the corresponding subtree, and use the other line segment as a lazy tag to update the entire interval. This guarantees the complexity of recursive push-down. A line segment is pushed down only when it can possibly become the answer for either the left or right interval, so there is no need to worry about missing certain line segments.

Specifically, let the midpoint of the current interval be $m$. We compare the value of the new line segment $f$ at the midpoint with the value of the original optimal line segment $g$ at the midpoint.

If the new line segment $f$ is better, we swap $f$ and $g$. Now consider the case where $f$ is not as good as $g$ at the midpoint:

1. If $f$ is better at the left endpoint, then $f$ and $g$ must intersect in the left half-interval. $f$ can only be better than $g$ in the left interval, so we recursively push down to the left child;
2. If $f$ is better at the right endpoint, then $f$ and $g$ must intersect in the right half-interval. $f$ can only be better than $g$ in the right interval, so we recursively push down to the right child;
3. If $g$ is better at both endpoints, then $f$ cannot possibly become the answer, and there is no need to continue pushing down.

In addition to these three cases, there is also a case where $f$ and $g$ intersect exactly at the midpoint. In implementation, this can be classified into the case where $f$ is not as good as $g$ at the midpoint, followed by a recursive push-down to the endpoint where $f$ is better.

Finally, set $g$ as the lazy tag of the current interval.

Pushing down tags:

???+ note "Implementation"
    ```cpp
    constexpr double eps = 1e-9;
    
    int cmp(double x, double y) {  // Due to the use of floating-point numbers, there will be precision errors
      if (x - y > eps) return 1;
      if (y - x > eps) return -1;
      return 0;
    }
    
    //...
    
    void upd(int root, int cl, int cr, int u) {  // Modify the intervals completely covered by the line segment
      int &v = s[root], mid = (cl + cr) >> 1;
      int bmid = cmp(calc(u, mid), calc(v, mid));
      if (bmid == 1 || (!bmid && u < v))  // Remember to check the segment ID in this problem
        swap(u, v);
      int bl = cmp(calc(u, cl), calc(v, cl)), br = cmp(calc(u, cr), calc(v, cr));
      if (bl == 1 || (!bl && u < v)) upd(root << 1, cl, mid, u);
      if (br == 1 || (!br && u < v)) upd(root << 1 | 1, mid + 1, cr, u);
      // At most one of the above two if conditions is true, which ensures the time complexity of the Chao-Li tree
    }
    ```

Splitting line segments:

???+ note "Implementation"
    ```cpp
    void update(int root, int cl, int cr, int l, int r,
                int u) {  // Locate the intervals completely covered by the inserted line segment
      if (l <= cl && cr <= r) {
        upd(root, cl, cr, u);  // Completely cover the current interval and update the tag of the current interval
        return;
      }
      int mid = (cl + cr) >> 1;
      if (l <= mid) update(root << 1, cl, mid, l, r, u);  // Recursively split the interval
      if (mid < r) update(root << 1 | 1, mid + 1, cr, l, r, u);
    }
    ```

Note that a lazy tag is not equivalent to the line segment with the maximum value at the midpoint of the interval.

![](images/li-chao-tree-2.svg)

As shown in the figure, after adding the yellow line segment, only the tag of the red node is updated, while the tags of the green nodes have not yet been changed. However, at the midpoints of the second, third, and fourth green intervals, the yellow line segment obviously has the maximum value.

During queries, we can use the idea of permanent lazy tags. Among the tags of all segment tree intervals containing $x$ (no more than $O(\log n)$ intervals), we compare them to obtain the final answer.

Query:

???+ note "Implementation"
    ```cpp
    pdi query(int root, int l, int r, int d) {  // Query
      if (r < d || d < l) return {0, 0};
      int mid = (l + r) >> 1;
      double res = calc(s[root], d);
      if (l == r) return {res, s[root]};
      return pmax({res, s[root]}, pmax(query(root << 1, l, mid, d),
                                       query(root << 1 | 1, mid + 1, r, d)));
    }
    ```

From the above description, the time complexity of a query is $O(\log n)$. During insertion, the original line segment needs to be split into $O(\log n)$ intervals, and each interval takes $O(\log n)$ time for recursive push-down. Therefore, the time complexity of insertion is $O(\log^2 n)$.

??? note "[[HEOI2013] Segment](https://www.luogu.com.cn/problem/P4097) Reference Code"
    ```cpp
    #include <iostream>
    constexpr int MOD1 = 39989;
    constexpr int MOD2 = 1000000000;
    constexpr int MAXT = 40000;
    using namespace std;
    using pdi = pair<double, int>;

    constexpr double eps = 1e-9;

    int cmp(double x, double y) {
      if (x - y > eps) return 1;
      if (y - x > eps) return -1;
      return 0;
    }

    struct line {
      double k, b;
    } p[100005];

    int s[160005];
    int cnt;

    double calc(int id, int d) { return p[id].b + p[id].k * d; }

    void add(int x0, int y0, int x1, int y1) {
      cnt++;
      if (x0 == x1)  // Special case handling when the line slope does not exist
        p[cnt].k = 0, p[cnt].b = max(y0, y1);
      else
        p[cnt].k = 1.0 * (y1 - y0) / (x1 - x0), p[cnt].b = y0 - p[cnt].k * x0;
    }

    void upd(int root, int cl, int cr, int u) {  // Modify the intervals completely covered by the line segment
      int &v = s[root], mid = (cl + cr) >> 1;
      int bmid = cmp(calc(u, mid), calc(v, mid));
      if (bmid == 1 || (!bmid && u < v)) swap(u, v);
      int bl = cmp(calc(u, cl), calc(v, cl)), br = cmp(calc(u, cr), calc(v, cr));
      if (bl == 1 || (!bl && u < v)) upd(root << 1, cl, mid, u);
      if (br == 1 || (!br && u < v)) upd(root << 1 | 1, mid + 1, cr, u);
    }

    void update(int root, int cl, int cr, int l, int r,
                int u) {  // Locate the intervals completely covered by the inserted line segment
      if (l <= cl && cr <= r) {
        upd(root, cl, cr, u);
        return;
      }
      int mid = (cl + cr) >> 1;
      if (l <= mid) update(root << 1, cl, mid, l, r, u);
      if (mid < r) update(root << 1 | 1, mid + 1, cr, l, r, u);
    }

    pdi pmax(pdi x, pdi y) {  // pair max function
      if (cmp(x.first, y.first) == -1)
        return y;
      else if (cmp(x.first, y.first) == 1)
        return x;
      else
        return x.second < y.second ? x : y;
    }

    pdi query(int root, int l, int r, int d) {  // Query
      if (r < d || d < l) return {0, 0};
      int mid = (l + r) >> 1;
      double res = calc(s[root], d);
      if (l == r) return {res, s[root]};
      return pmax({res, s[root]}, pmax(query(root << 1, l, mid, d),
                                       query(root << 1 | 1, mid + 1, r, d)));
    }

    int main() {
      ios::sync_with_stdio(false);
      int n, lastans = 0;
      cin >> n;
      while (n--) {
        int op;
        cin >> op;
        if (op == 1) {
          int x0, y0, x1, y1;
          cin >> x0 >> y0 >> x1 >> y1;
          x0 = (x0 + lastans - 1 + MOD1) % MOD1 + 1,
          x1 = (x1 + lastans - 1 + MOD1) % MOD1 + 1;
          y0 = (y0 + lastans - 1 + MOD2) % MOD2 + 1,
          y1 = (y1 + lastans - 1 + MOD2) % MOD2 + 1;
          if (x0 > x1) swap(x0, x1), swap(y0, y1);
          add(x0, y0, x1, y1);
          update(1, 1, MOD1, x0, x1, cnt);
        } else {
          int x;
          cin >> x;
          x = (x + lastans - 1 + MOD1) % MOD1 + 1;
          cout << (lastans = query(1, 1, MOD1, x).second) << endl;
        }
      }
      return 0;
    }
    ```

## Merging

Similar to the merging of ordinary segment trees, we define the following procedure to merge two Li Chao Segment Tree nodes $u$ and $v$, using $u$ as the new root.

1. If $v$ is empty, end the procedure.

2. If $u$ is empty, copy $v$ to $u$.

3. Insert the line segment corresponding to $v$ into the subtree rooted at $u$.

4. Recursively merge the left and right subtrees corresponding to $u$ and $v$.

If the total number of points involved in merging several Li Chao Segment Trees is $n$, the complexity of this procedure is $O(n \log n)$: for any line segment and its corresponding node in the tree, each time it is involved in moving, we either increase its depth by $1$ or delete it directly from the tree. The cost of both operations is $O(1)$, and the depth of each point is at most $O(\log n)$, so the complexity is as stated above.

???+ note "Implementation"
    ```cpp
    void upd(int &root, int cl, int cr,
             int u) {  // Involves merging multiple Chao-Li segment trees, using dynamic node creation.
      static int idx = 0;
      if (!root) {
        s[root = ++idx] = u;
        return;
      }
      int &v = s[root], mid = (cl + cr) >> 1;
      int bmid = cmp(calc(u, mid), calc(v, mid));
      if (bmid == 1 || (!bmid && u < v)) swap(u, v);
      int bl = cmp(calc(u, cl), calc(v, cl)), br = cmp(calc(u, cr), calc(v, cr));
      if (bl == 1 || (!bl && u < v)) upd(ls[root], cl, mid, u);
      if (br == 1 || (!br && u < v)) upd(rs[root], mid + 1, cr, u);
    }
    
    int merge(int &u, int &v, int l, int r) {
      if (!u || !v) {
        return u + v;
      }
      if (l == r) {
        int b = cmp(calc(s[v], l), calc(s[u], l));
        if (b == 1 || (!b && s[v] < s[u])) return v;
        return u;
      }
      upd(u, l, r, s[v]);
      int mid = (l + r) >> 1;
      ls[u] = merge(ls[u], ls[v], l, mid);
      rs[u] = merge(rs[u], rs[v], mid + 1, r);
      return u;
    }
    ```

## Practice Problems

[JSOI2008 Blue Mary Company](https://www.luogu.com.cn/problem/P4254)

[CodeChef TSUM2 Sum on Tree](https://www.codechef.com/problems/TSUM2)

[USACO13MAR Hill Walk G](https://www.luogu.com.cn/problem/P3081)

[CF932F Escape Through Leaf](https://codeforces.com/problemset/problem/932/F)
