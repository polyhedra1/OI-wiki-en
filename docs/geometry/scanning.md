## Introduction

Sweep line is typically applied to geometric problems. True to its literal meaning, it involves sweeping a line across an entire figure, and is generally used to solve problems involving area, perimeter, and two-dimensional point counting.

## 2D Rectangle Area Union

Given the bottom-left and top-right coordinates of multiple rectangles in a 2D Cartesian coordinate system, find the total area formed by all the rectangles.

### Algorithm

According to the illustration, the total area can be computed directly by brute force, but what if the data size is large? This is where the **sweep line** algorithm comes in.

Now suppose we have a line starting to sweep from bottom to top:

![](./images/scanning.svg)

As shown in the figure, the entire set of rectangles is divided into small rectangles of different colors. The height of each small rectangle is the distance swept, while the horizontal width of the rectangle keeps changing.

Mark the bottom edge of each rectangle with $1$ and the top edge with $-1$. Whenever a horizontal edge is encountered, add the edge's mark to the weight of this edge's projection interval on the $x$-axis.

???+ note "Note"
    This operation is similar to traversing a parenthesis sequence: open parenthesis adds $1$, close parenthesis subtracts $1$. The "weight" corresponds to the depth at the current position, and whether the "weight" is greater than $0$ corresponds to whether we are currently inside the parentheses — meaning whether this interval should be counted towards the width of the small rectangle.

The width of the small rectangle(s) (there might be more than one) is the total length of all intervals on the number line where the weight is greater than $0$.

### Implementation

Use a Segment Tree to maintain the length of the rectangles, i.e., the points on the number line with a coverage count greater than $0$. The required operations are listed below:

-   Add $1$ or subtract $1$ from the weights of a range.
-   Calculate the "sum of interval lengths" where the range weight is greater than $0$ across the entire number line.

If you try to implement this directly using a standard Segment Tree template, you might encounter some setbacks. Specifically, during range updates, even if the modified range coincides with a node's managed range, we still cannot determine in constant time how the coverage count changes. This is because we cannot directly know how much of the managed range will change from $1$ to $0$ (or from $0$ to $1$).

This problem can be implemented using simple divide and conquer: maintain two pieces of information for each node's managed range: "the number of times the range is fully covered `v[]`" (similar to a lazy tag that does not need to be pushed down) and "the covered length `w[]`".

[Coordinate compression](../misc/discrete.md) is required.

??? note "[Luogu P5490 [Template] Sweep Line & Rectangle Area Union](https://www.luogu.com.cn/problem/P5490) Reference Code"
    ```cpp
    #include <algorithm>
    #include <iostream>

    using ll = long long;
    constexpr int N = 1e5 + 1;

    int n, a[N * 2], tot;   // a[] and tot are used to discretize x
    ll v[N * 8], w[N * 8];  // Number of full coverages, covered length

    struct St {
      ll x1, x2, y, o;
    } b[N * 2];  // Rectangle top and bottom edges

    int f(int y) {  // Discretization, mapping coordinates to indices in a
      return std::lower_bound(a, a + tot, y) - a;
    }

    void up(int u, int ul, int ur) {  // pushup
      if (v[u]) w[u] = a[ur] - a[ul];
      // If w[u*2+1] is called for leaf nodes, the segment tree needs 8x space
      // Multiplying by the rectangle's top and bottom sides makes it 16x
      else if (ul + 1 == ur)
        w[u] = 0;
      else
        w[u] = w[u * 2 + 1] + w[u * 2 + 2];
    }

    void add(int lf, int rg, ll o, int u = 0, int ul = 0, int ur = tot - 1) {
      // Range addition
      if (lf == ul && rg == ur) return v[u] += o, up(u, ul, ur), void();
      int um = (ul + ur) / 2;
      if (lf < um) add(lf, std::min(rg, um), o, u * 2 + 1, ul, um);
      if (um < rg) add(std::max(lf, um), rg, o, u * 2 + 2, um, ur);
      up(u, ul, ur);
    }

    int main() {
      std::cin >> n;
      for (int i = 0, x1, x2, y1, y2; i < n; i++) {
        // y1 is a local variable and won't conflict in names
        std::cin >> x1 >> y1 >> x2 >> y2;
        b[i] = {x1, x2, y1, 1};
        b[i + n] = {x1, x2, y2, -1};
        a[i] = x1, a[i + n] = x2;
      }

      std::sort(a, a + n * 2), tot = 1;
      for (int i = 1; i < n * 2; i++)
        if (a[i] != a[tot - 1]) a[tot++] = a[i];  // Discretization

      std::sort(b, b + n * 2,
                [](St &i, St &j) -> bool { return i.y < j.y; });  // Sort operations

      ll sum = 0;
      add(f(b[0].x1), f(b[0].x2), 1);
      for (int i = 1; i < n * 2; i++) {
        int x1 = f(b[i].x1), x2 = f(b[i].x2);
        sum += (b[i].y - b[i - 1].y) * w[0];  // Sum up the areas of each small rectangle
        add(x1, x2, b[i].o);
      }
      std::cout << sum << '\n';
    }
    ```

??? note "[POJ 1151 Atlantis](http://poj.org/problem?id=1151) Reference Code"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <cstring>
    constexpr int MAXN = 300;
    using namespace std;

    int lazy[MAXN << 3];  // Marked with the number of times this segment appears
    double s[MAXN << 3];

    struct node1 {
      double l, r;
      double sum;
    } cl[MAXN << 3];  // Segment tree

    struct node2 {
      double x, y1, y2;
      int flag;
    } p[MAXN << 3];  // Coordinates

    // Define sort comparison
    bool cmp(node2 a, node2 b) { return a.x < b.x; }

    // Push up
    void pushup(int rt) {
      if (lazy[rt] > 0)
        cl[rt].sum = cl[rt].r - cl[rt].l;
      else
        cl[rt].sum = cl[rt * 2].sum + cl[rt * 2 + 1].sum;
    }

    // Build tree
    void build(int rt, int l, int r) {
      if (r - l > 1) {
        cl[rt].l = s[l];
        cl[rt].r = s[r];
        build(rt * 2, l, (l + r) / 2);
        build(rt * 2 + 1, (l + r) / 2, r);
        pushup(rt);
      } else {
        cl[rt].l = s[l];
        cl[rt].r = s[r];
        cl[rt].sum = 0;
      }
      return;
    }

    // Update
    void update(int rt, double y1, double y2, int flag) {
      if (cl[rt].l == y1 && cl[rt].r == y2) {
        lazy[rt] += flag;
        pushup(rt);
        return;
      } else {
        if (cl[rt * 2].r > y1) update(rt * 2, y1, min(cl[rt * 2].r, y2), flag);
        if (cl[rt * 2 + 1].l < y2)
          update(rt * 2 + 1, max(cl[rt * 2 + 1].l, y1), y2, flag);
        pushup(rt);
      }
    }

    int main() {
      int temp = 1, n;
      double x1, y1, x2, y2, ans;
      while (scanf("%d", &n) && n) {
        ans = 0;
        for (int i = 0; i < n; i++) {
          scanf("%lf %lf %lf %lf", &x1, &y1, &x2, &y2);
          p[i].x = x1;
          p[i].y1 = y1;
          p[i].y2 = y2;
          p[i].flag = 1;
          p[i + n].x = x2;
          p[i + n].y1 = y1;
          p[i + n].y2 = y2;
          p[i + n].flag = -1;
          s[i + 1] = y1;
          s[i + n + 1] = y2;
        }
        sort(s + 1, s + (2 * n + 1));  // Discretization
        sort(p, p + 2 * n, cmp);  // Sort the x-coordinates of rectangle edges in ascending order
        build(1, 1, 2 * n);       // Build tree
        memset(lazy, 0, sizeof(lazy));
        update(1, p[0].y1, p[0].y2, p[0].flag);
        for (int i = 1; i < 2 * n; i++) {
          ans += (p[i].x - p[i - 1].x) * cl[1].sum;
          update(1, p[i].y1, p[i].y2, p[i].flag);
        }
        printf("Test case #%d\nTotal explored area: %.2lf\n\n", temp++, ans);
      }
      return 0;
    }
    ```

### Practice Problems

-   [POJ 1177 Picture](http://poj.org/problem?id=1177)
-   [POJ 3832 Posters](http://poj.org/problem?id=3832)
-   [Luogu P1856 [IOI1998] [USACO5.5] Picture](https://www.luogu.com.cn/problem/P1856)
    -   The contribution of a horizontal edge is the change in its covered length.
    -   Calculating each of the two directions separately avoids discussing vertical edges.
    -   Pay attention to overlapping rectangle edges when sorting operations.
    -   The data constraints allow avoiding the segment tree and performing a direct quadratic-time simulation.

## B-Dimensional Orthogonal Range

A B-dimensional orthogonal range refers to the point set within a B-dimensional Cartesian coordinate system where the coordinate of the $i$-th dimension lies within an integer range $[l_i, r_i]$.

Generally speaking, a 1D orthogonal range is simply called an interval, a 2D orthogonal range is called a rectangle, and a 3D orthogonal range is called a cuboid (what we commonly refer to as 2D point counting is a 2D orthogonal range).

When dealing with static 2D problems, you can sweep one dimension using a sweep line and maintain the other dimension using a data structure.
As the sweep line sweeps from left to right, it generates updates and queries on the dimension maintained by the data structure.
If the queried information is prefix-summable (differenceable), you can use difference arrays directly; otherwise, divide and conquer is required. Differences are usually maintained using a Fenwick Tree or a Segment Tree. However, because a Fenwick Tree is easier to write and has a smaller constant factor, most people choose a Fenwick Tree to maintain it. Divide and conquer is typically CDQ divide and conquer (though divide and conquer is not involved here).

It can also be understood from the perspective of a sequence rather than a 2D plane, which is more intuitive: the sweep line iterates over the right endpoint $r = 1 \dots n$, maintaining a data structure that supports the following queries: for the current $r$ and a given $l$, find the answer for the range from $l$ to $r$. In other words, the sweep line iterates over query right endpoints, and the data structure maintains answers for all left endpoints, or equivalently, iterates over one dimension while the data structure maintains the other.

The time complexity is generally $O((n + m) \log n)$.

## 2D Point Counting

Given a sequence of length $n$, there are $m$ queries. Each query asks for the number of elements in the interval $[l, r]$ whose values fall within the range $[x, y]$.

This problem is called 2D point counting. This is equivalent to querying the number of points inside a rectangle on a 2D plane. Here we discuss the simplest method to handle this problem: Sweep Line + Fenwick Tree.

Clearly, this problem is a static 2D problem. We can convert the static 2D problem into a dynamic 1D problem using a sweep line. To maintain a dynamic 1D problem, we use a data structure to maintain the sequence, here a Fenwick Tree can be used.

First, coordinate-compress all queries and use a Fenwick Tree to maintain the values. For each query with range $[l, r]$, when we iterate up to $l - 1$, we count the number of numbers $a$ currently located in the interval $[x, y]$. Continuing the iteration to $r$, we count the number of numbers $b$ currently located in the interval $[x, y]$. Then $b - a$ is the answer for this query.

### Example Problems

???+ note "[Luogu P2163 [SHOI2007] Gardener's Trouble](https://www.luogu.com.cn/problem/P2163)"
    First, coordinate-compress the coordinates. Let $ans_{x, y}$ be the number of points contained in a rectangle with bottom-left corner $(0, 0)$ and top-right corner $(x, y)$. Then the answer to the query can be expressed using prefix differences as $ans_{c, d} - ans_{a - 1, d} - ans_{c, b - 1} + ans_{a - 1, b - 1}$.
    
    ??? note "Code"
        ```cpp
        #include <algorithm>
        #include <iostream>

        int n, m;
        int x[500010], y[500010], ans[500010];
        int ax[1500010], ay[1500010], tx, ty;  // Discretization

        struct query {
          int a, b, c, d;
        } q[500010];  // Save query operations for easy discretization

        struct ope {
          int type, x, y, id;

          ope(int type = 0, int x = 0, int y = 0, int id = 0) {
            this->type = type, this->x = x, this->y = y, this->id = id;
          }

          bool operator<(const ope& rhs) const {
            if (x == rhs.x) return type < rhs.type;
            return x < rhs.x;
          }
        };

        ope op[2500010];
        int tot;  // Total number of operations

        int sum[1500010];  // Binary Indexed Tree

        int lowbit(int x) { return x & (-x); }

        void add(int x, int k) {
          while (x <= 1500000) {
            sum[x] = sum[x] + k;
            x = x + lowbit(x);
          }
        }

        int getsum(int x) {
          int ret = 0;
          while (x > 0) {
            ret = ret + sum[x];
            x = x - lowbit(x);
          }
          return ret;
        }

        using std::cin;
        using std::cout;

        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n >> m, tx = n, ty = n;
          for (int i = 1; i <= n; i++) cin >> x[i] >> y[i], ax[i] = x[i], ay[i] = y[i];
          for (int i = 1, l, r; i <= m; i++) {
            cin >> q[i].a >> q[i].b >> q[i].c >> q[i].d;
            ax[++tx] = q[i].a, ay[++ty] = q[i].b, ax[++tx] = q[i].c, ay[++ty] = q[i].d;
          }
          std::sort(ax + 1, ax + tx + 1), std::sort(ay + 1, ay + ty + 1);
          tx = std::unique(ax + 1, ax + tx + 1) - ax - 1;
          ty = std::unique(ay + 1, ay + ty + 1) - ay - 1;
          for (int i = 1; i <= n; i++) {
            x[i] = std::lower_bound(ax + 1, ax + tx + 1, x[i]) - ax;
            y[i] = std::lower_bound(ay + 1, ay + ty + 1, y[i]) - ay;
            op[++tot] = ope(0, x[i], y[i], i);  // Add point operation
          }
          for (int i = 1; i <= m; i++) {
            q[i].a = std::lower_bound(ax + 1, ax + tx + 1, q[i].a) - ax;
            q[i].b = std::lower_bound(ay + 1, ay + ty + 1, q[i].b) - ay;
            q[i].c = std::lower_bound(ax + 1, ax + tx + 1, q[i].c) - ax;
            q[i].d = std::lower_bound(ay + 1, ay + ty + 1, q[i].d) - ay;
            op[++tot] = ope(1, q[i].c, q[i].d, i);  // Differentiate queries
            op[++tot] = ope(1, q[i].a - 1, q[i].b - 1, i);
            op[++tot] = ope(2, q[i].a - 1, q[i].d, i);
            op[++tot] = ope(2, q[i].c, q[i].b - 1, i);
          }
          std::sort(op + 1, op + tot + 1);  // Sort operations by x-coordinate, prioritizing point addition
          for (int i = 1; i <= tot; i++) {
            if (op[i].type == 0)
              add(op[i].y, 1);
            else if (op[i].type == 1)
              ans[op[i].id] += getsum(op[i].y);
            else
              ans[op[i].id] -= getsum(op[i].y);
          }
          for (int i = 1; i <= m; i++) cout << ans[i] << '\n';
          return 0;
        }
        ```

???+ note "[Luogu P1908 Inverse Pairs](https://www.luogu.com.cn/problem/P1908)"
    Inverse pairs can also be solved using a sweep line. Consider converting the problem of counting inverse pairs into iterating backwards from position $i$ ($n$ down to $1$), and finding the number of points in the interval $[i + 1, n]$ whose values fall within the interval $[0, a_i)$. The data range in the problem is $10^9$, so coordinate compression is clearly needed. We can iterate through the array from right to left, update the Fenwick Tree (or Segment Tree) each time we visit a number, and then query how many of the already-visited numbers are smaller than the current value. Since we iterate from right to left, this represents the number of inverse pairs produced by the current number, which can be handled using point updates and range queries on a Fenwick Tree or Segment Tree.
    
    ??? note "Code"
        ```cpp
        #include <algorithm>
        #include <iostream>
        using ll = long long;
        using namespace std;

        struct node {
          ll data;
          ll num;
        } f[500010];

        ll n, ans, a[500010];

        bool cmp(node a, node b) {
          if (a.data == b.data) {
            return a.num < b.num;
          }
          return a.data < b.data;
        }

        ll sum[500010];

        int lowbit(int x) { return x & (-x); }

        void add(int x, int k) {
          while (x <= n) {
            sum[x] = sum[x] + k;
            x = x + lowbit(x);
          }
        }

        int getsum(int x) {
          int ret = 0;
          while (x > 0) {
            ret = ret + sum[x];
            x = x - lowbit(x);
          }
          return ret;
        }

        int main() {
          cin >> n;
          for (ll i = 1; i <= n; i++) {
            cin >> f[i].data;
            f[i].num = i;
          }
          sort(f + 1, f + 1 + n, cmp);
          for (int i = 1; i <= n; i++) {
            a[f[i].num] = i;
          }
          for (ll i = n; i > 0; i--) {
            ans += getsum(a[i]);
            add(a[i], 1);
          }
          cout << ans;
          return 0;
        }
        ```

???+ note "[Luogu P1972 [SDOI2009] HH's Necklace](https://www.luogu.com.cn/problem/P1972)"
    Brief problem statement: Given a sequence, answer multiple queries asking for the number of distinct numbers in the interval $[l, r]$.
    
    For this type of problem, one can first deduce properties and then use a sweep line to iterate over all right endpoints while maintaining the answer for each left endpoint using a data structure; or transform the problem into a rectangle information query on a 2D plane.
    
    In this problem, let $pre_i$ be the last occurrence position of $a_i$ in the sequence. If $a_i$ has not appeared before, then $pre_i = 0$. According to the problem statement, if a number appears multiple times in an interval, it only contributes once. We can consider the position where each number contributes as its first occurrence in the interval. Then we can find that the total contribution is equal to the number of indices where $pre_x \le l - 1$, which can be easily proved by contradiction.
    
    Now the problem becomes: given a sequence $pre$, query how many $pre_i \le l - 1$ exist in the interval $[l, r]$ for multiple queries.
    
    We can treat $pre_i$ as points on a 2D plane: $i$ is the $x$-coordinate, and $pre_i$ is the $y$-coordinate. The problem then reduces to 2D point counting: each query asks for the number of points in the rectangle with bottom-left corner $(l, 0)$ and top-right corner $(r, l - 1)$.
    
    The queries are differenceable: the answer is equal to the number of points in the rectangle with bottom-left $(0, 0)$ and top-right $(r, l - 1)$, minus the number of points in the rectangle with bottom-left $(0, 0)$ and top-right $(l - 1, l - 1)$, which makes it well-suited for a sweep line.
    
    Each operation takes $O(\log n)$ time. There are $n$ point-insertion operations and $2m$ query operations, giving a total time complexity of $O((n + m) \log n)$.
    
    ??? note "Code"
        ```cpp
        #include <algorithm>
        #include <iostream>

        int n, m, a[1000010], ans[1000010];
        int pre[1000010], lst[1000010];  // Process pre

        struct ope {
          int type, x, y, id;

          ope(int type = 0, int x = 0, int y = 0, int id = 0) {
            this->type = type, this->x = x, this->y = y, this->id = id;
          }

          bool operator<(const ope& rhs) const {
            if (x == rhs.x) return type < rhs.type;
            return x < rhs.x;
          }
        };

        ope op[2500010];
        int tot;  // Total number of operations

        int sum[1000010];  // Binary Indexed Tree

        int lowbit(int x) { return x & (-x); }

        void add(int x, int k) {
          x++;  // Position 0 also needs modification, so BIT indices are all increased by 1
          while (x <= n) {
            sum[x] = sum[x] + k;
            x = x + lowbit(x);
          }
        }

        int getsum(int x) {
          x++;
          int ret = 0;
          while (x > 0) {
            ret = ret + sum[x];
            x = x - lowbit(x);
          }
          return ret;
        }

        using std::cin;
        using std::cout;

        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          cin >> n;
          for (int i = 1; i <= n; i++) {
            cin >> a[i];
            pre[i] = lst[a[i]], lst[a[i]] = i;  // Process pre
            op[++tot] = ope{0, i, pre[i], i};   // Add point operation
          }
          cin >> m;
          for (int i = 1, l, r; i <= m; i++) {
            cin >> l >> r;
            op[++tot] = ope{1, r, l - 1, i};  // Differentiate queries
            op[++tot] = ope{2, l - 1, l - 1, i};
          }
          std::sort(op + 1, op + tot + 1);  // Sort operations by x-coordinate, prioritizing point addition
          for (int i = 1; i <= tot; i++) {
            if (op[i].type == 0)
              add(op[i].y, 1);
            else if (op[i].type == 1)
              ans[op[i].id] += getsum(op[i].y);
            else
              ans[op[i].id] -= getsum(op[i].y);
          }
          for (int i = 1; i <= m; i++) cout << ans[i] << '\n';
          return 0;
        }
        ```

### Practice Problems

-   [Luogu P8593 [KDOI-02] A Pitch of a Bullet](https://www.luogu.com.cn/problem/P8593) Application of inverse pairs.
-   [AcWing 4709. Triples](https://www.acwing.com/problem/content/4712/) A simplified version of the above problem, also an application of inverse pairs.
-   [Luogu P8773 [Blue Bridge Cup 2022 Provincial A] XOR Subsequence](https://www.luogu.com.cn/problem/P8773) A heavily modified version of HH's Necklace.
-   [Luogu P8844 [Chuanzhi Cup #4 Preliminary] Xiaoka and Fallen Leaves](https://www.luogu.com.cn/problem/P8844) Convert a tree problem into a sequence problem, then solve it using 2D point counting.

The main idea of 2D point counting is to maintain one dimension using a data structure and iterate over the other dimension using a sweep line.

## References

-   [cnblogs/Yang1208: Explanation of Sweep Line, Dynamic Node Creation Segment Tree](https://www.cnblogs.com/yangsongyi/p/8378629.html)
-   [csdn/riba2534: POJ 1151 Atlantis Solution](https://blog.csdn.net/riba2534/article/details/76851233)
-   [csdn/Daodaogou 0102: POJ 1151 Atlantis Solution](https://blog.csdn.net/winddreams/article/details/38495093)
-   [An Introduction to Sweep Line](https://www.luogu.com.cn/article/f8q5bmnz)
