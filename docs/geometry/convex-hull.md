## 2D Convex Hull

### Definition

#### Convex Polygon

A convex polygon is a **simple polygon** in which all interior angles fall within the range $[0,\pi]$.

#### Convex Hull

The convex hull of a given set of points is the smallest convex polygon that contains all of them.

Formally, given a set $X$, the intersection $S$ of all convex sets containing $X$ is called the **convex hull** of $X$.

Intuitively, it can be understood as the shape formed by wrapping a rubber band around all the given points.

The convex hull encloses all given points with the minimum perimeter. If a concave polygon encloses all the points, its perimeter is definitely not minimized, as shown in the figure below. According to the triangle inequality, a convex polygon is always optimal in terms of perimeter.

![](./images/ch.svg)

### Andrew's Algorithm for Convex Hull

Common algorithms for finding the convex hull include Graham's scan and Andrew's algorithm. Here we mainly introduce Andrew's algorithm.

#### Properties

The time complexity of this algorithm is $O(n\log n)$, where $n$ is the size of the point set for which the convex hull is to be found. The bottleneck of the complexity lies in sorting all point coordinates with double-key comparison.

#### Procedure

First, sort all points using the $x$-coordinate as the primary key and the $y$-coordinate as the secondary key.

Clearly, after sorting, the element with the smallest coordinates and the one with the largest coordinates must lie on the convex hull. Moreover, since it is a convex polygon, if we start from a point and walk counterclockwise, our trajectory always "turns left". Once a right turn occurs, it indicates that this segment is not on the convex hull. Therefore, a monotonic stack can be used to maintain the lower and upper hulls.

Because viewed from left to right, the upper and lower hulls rotate in different directions, to make the monotonic stack work, we first **enumerate in ascending order** to find the lower hull, and then **enumerate in descending order** to find the upper hull.

When constructing a hull, if the point about to be pushed onto the stack ($P$) and the top two points on the stack ($S_1, S_2$, where $S_1$ is the top of the stack) make a right turn—that is, their cross product is less than $0$: $\overrightarrow{S_2S_1}\times \overrightarrow{S_1P}<0$—then pop the top of the stack, go back to the previous step, and continue checking until $\overrightarrow{S_2S_1}\times \overrightarrow{S_1P}\ge 0$ or only one element remains in the stack.

Normally, there is no need to keep points that lie strictly on the edges of the convex hull. Therefore, the `<` condition in $\overrightarrow{S_2S_1}\times \overrightarrow{S_1P}<0$ can be changed to `<=` depending on the situation, and the subsequent condition should be changed to `>`.

![Andrew](./images/andrew.svg)

#### Implementation

???+ note "Code Implementation"
    === "C++"
        ```cpp
        // stk[] is an integer array storing indices
        // p[] stores vectors or points
        tp = 0;                       // Initialize stack
        std::sort(p + 1, p + 1 + n);  // Sort the points
        stk[++tp] = 1;
        // Add the first element to the stack without updating used, so that 1 also updates the monotonic stack when finally closing the convex hull
        for (int i = 2; i <= n; ++i) {
          while (tp >= 2  // The next line * operator is overloaded as cross product
                 && (p[stk[tp]] - p[stk[tp - 1]]) * (p[i] - p[stk[tp]]) <= 0)
            used[stk[tp--]] = 0;
          used[i] = 1;  // used indicates whether it is on the convex hull
          stk[++tp] = i;
        }
        int tmp = tp;  // tmp represents the size of the lower convex hull
        for (int i = n - 1; i > 0; --i)
          if (!used[i]) {
            // ↓ Does not affect the lower convex hull when finding the upper convex hull
            while (tp > tmp && (p[stk[tp]] - p[stk[tp - 1]]) * (p[i] - p[stk[tp]]) <= 0)
              used[stk[tp--]] = 0;
            used[i] = 1;
            stk[++tp] = i;
          }
        for (int i = 1; i <= tp; ++i)  // Copy to the new array
          h[i] = p[stk[i]];
        int ans = tp - 1;
        ```
    
    === "Python"
        ```python
        # stk is an integer array storing indices
        # p stores vectors or points, 1-indexed
        tp = 0  # Initialize stack
        p[1 : n + 1] = sorted(p[1 : n + 1])  # Sort the points
        tp = tp + 1
        stk[tp] = 1
        # Add the first element to the stack without updating used, so that 1 also updates the monotonic stack when finally closing the convex hull
        for i in range(2, n + 1):
            while tp >= 2 and (p[stk[tp]] - p[stk[tp - 1]]) * (p[i] - p[stk[tp]]) <= 0:
                # The next line * operator is overloaded as cross product
                used[stk[tp]] = 0
                tp = tp - 1
            used[i] = 1  # used indicates whether it is on the convex hull
            tp = tp + 1
            stk[tp] = i
        tmp = tp  # tmp represents the size of the lower convex hull
        for i in range(n - 1, 0, -1):
            if used[i] == False:
                #      ↓ Does not affect the lower convex hull when finding the upper convex hull
                while tp > tmp and (p[stk[tp]] - p[stk[tp - 1]]) * (p[i] - p[stk[tp]]) <= 0:
                    used[stk[tp]] = 0
                    tp = tp - 1
                used[i] = 1
                tp = tp + 1
                stk[tp] = i
        for i in range(1, tp + 1):
            h[i] = p[stk[i]]
        ans = tp - 1
        ```

According to the code above, there are $\textit{ans}$ elements on the final convex hull (point $1$ is stored additionally, so there are $\textit{ans}+1$ elements in the $h$ array), and they are sorted in counterclockwise order. The perimeter is given by

$$
\sum_{i=1}^{\textit{ans}}\left|\overrightarrow{h_ih_{i+1}}\right|
$$

### Graham's Scan

#### Properties

Similar to Andrew's algorithm, the time complexity of Graham's scan is $O(n\log n)$, and its complexity bottleneck also lies in sorting all points.

#### Procedure

First, find the point $P$ with the minimum $y$-coordinate among all points. According to the definition of the convex hull, this point must lie on the convex hull. Then, sort all other points by their polar angle relative to point $P$.

![](./images/ch1.svg)

Similar to Andrew's algorithm, consider starting from point $P$ and walking counterclockwise along the convex hull. All the nodes we pass through must "turn left". Formally, for any three consecutively passed points $P_1, P_2, P_3$ in the counterclockwise direction of the convex hull, they must satisfy $\overrightarrow{P_1 P_2} \times \overrightarrow{P_2 P_3} \ge 0$.

Create a new stack to store the convex hull information, push $P$ into the stack first, and then try to add each point in the order of polar angles. If the incoming point $P_0$ and the top two points $P_1, P_2$ on the stack (where $P_1$ is the top of the stack) make a "right turn", then pop $P_1$ from the stack. Repeat this process continuously until the incoming point and the top two points satisfy the condition, or only one element remains in the stack, and then push $P_0$ into the stack.

![](./images/ch2.svg)

![](./images/ch3.svg)

???+ note "Code Implementation"
    ```cpp
    struct Point {
      double x, y, ang;
    
      Point operator-(const Point& p) const { return {x - p.x, y - p.y, 0}; }
    } p[MAXN];
    
    double dis(Point p1, Point p2) {
      return sqrt((p1.x - p2.x) * (p1.x - p2.x) + (p1.y - p2.y) * (p1.y - p2.y));
    }
    
    bool cmp(Point p1, Point p2) {
      if (p1.ang == p2.ang) {
        return dis(p1, p[1]) < dis(p2, p[1]);
      }
      return p1.ang < p2.ang;
    }
    
    double cross(Point p1, Point p2) { return p1.x * p2.y - p1.y * p2.x; }
    
    int main() {
      for (int i = 2; i <= n; ++i) {
        if (p[i].y < p[1].y || (p[i].y == p[1].y && p[i].x < p[1].x)) {
          std::swap(p[1], p[i]);
        }
      }
      for (int i = 2; i <= n; ++i) {
        p[i].ang = atan2(p[i].y - p[1].y, p[i].x - p[1].x);
      }
      std::sort(p + 2, p + n + 1, cmp);
      sta[++top] = 1;
      for (int i = 2; i <= n; ++i) {
        while (top >= 2 &&
               cross(p[sta[top]] - p[sta[top - 1]], p[i] - p[sta[top]]) < 0) {
          top--;
        }
        sta[++top] = i;
      }
      return 0;
    }
    ```

## Minkowski Sum

### Definition

The Minkowski sum $P+Q$ of point sets $P$ and $Q$ is defined as $P+Q=\{a+b|a\in P,b\in Q\}$, which means viewing each point in point set $Q$ as a vector, and translating each point in point set $P$ along these vectors. The resulting set of points is $P+Q$. Here we only discuss the Minkowski sum of **convex hulls**.

For example, for the point set $P=\{(0,0),(-3,3),(2,1)\}$ and the point set $Q=\{(0,0),(-1,3),(1,4),(2,2)\}$,

![](./images/convex-hull1.svg)

Translate $P$ along each vector in $Q$:

![](./images/convex-hull2.svg)

It is not hard to see that the new shape is also a **convex hull**:

![](./images/convex-hull3.svg)

### Properties

1.  If point sets $P$ and $Q$ are convex sets, then their Minkowski sum $P+Q$ is also a convex set.

    ??? note "Proof"
        Let $e,f\in P+Q$, and there exist $a,b \in P$, $c,d\in Q$ such that $e=a+c, f=b+d$. Then for any $t\in[0,1]$ we have:
        
        $$
        \begin{aligned}
        te + (1-t)f &= t(a+c)+(1-t)(b+d)\\
        &=(ta+(1-t)b)+(tc+(1-t)d)\\
        &\in P+Q.
        \end{aligned}
        $$
        
        Q.E.D.
2.  If point sets $P$ and $Q$ are convex sets, then the edge set of their Minkowski sum $P+Q$ is formed by merging the edges of the convex sets $P$ and $Q$ sorted by their polar angles.

    ??? note "Proof"
        Without loss of generality, assume that the slope of any edge in the convex set $P$ is distinct from the slope of any edge in $Q$. Rotate the coordinate system so that an edge $XY$ on $P$ is parallel to the $x$-axis and at the very bottom.
        
        Let $U$ be the lowest point in $Q$ at this moment, and let $A$ be the **lowest** and **leftmost** point of $P+Q$.
        
        It can be seen that $\vec{A} = \vec{X} + \vec{U}$, so $A$ must lie on the boundary of $P+Q$.
        
        Similarly, for the **lowest** and **rightmost** point $B$ in $P+Q$, we have $\vec{B} = \vec{Y} + \vec{U}$, which also must lie on the boundary of $P+Q$.
        
        Therefore, we have $\vec{AB} = \vec{XY}$.
        
        If we rotate in order, the result continuously constructs each edge in $P+Q$.
        
        Q.E.D.

### Implementation

According to Property 2, we can sort the edges of convex sets $P$ and $Q$ by polar angles to obtain their order of appearance in $P+Q$. Treat $P_1+Q_1$ as the starting point of $P+Q$, and then place edges sequentially using a **two-pointer merge**-like approach.

Time Complexity: $O(n+m)$

???+ note "Implementation"
    ```cpp
    template <class T>
    struct Point {
      T x, y;
    
      Point(T x = 0, T y = 0) : x(x), y(y) {}
    
      friend Point operator+(const Point &a, const Point &b) {
        return {a.x + b.x, a.y + b.y};
      }
    
      friend Point operator-(const Point &a, const Point &b) {
        return {a.x - b.x, a.y - b.y};
      }
    
      // Dot product
      friend T operator*(const Point &a, const Point &b) {
        return a.x * b.x + a.y * b.y;
      }
    
      // Cross product
      friend T operator^(const Point &a, const Point &b) {
        return a.x * b.y - a.y * b.x;
      }
    };
    
    template <class T>
    vector<Point<T>> minkowski_sum(vector<Point<T>> a, vector<Point<T>> b) {
      vector<Point<T>> c{a[0] + b[0]};
      for (usz i = 0; i + 1 < a.size(); ++i) a[i] = a[i + 1] - a[i];
      for (usz i = 0; i + 1 < b.size(); ++i) b[i] = b[i + 1] - b[i];
      a.pop_back(), b.pop_back();
      c.resize(a.size() + b.size() + 1);
      merge(a.begin(), a.end(), b.begin(), b.end(), c.begin() + 1,
            [](const Point<T> &a, const Point<T> &b) { return (a ^ b) < 0; });
      for (usz i = 1; i < c.size(); ++i) c[i] = c[i] + c[i - 1];
      return c;
    }
    ```

### Example Problems

???+ note "[Example Problem [JSOI2018] War](https://loj.ac/p/2549)"
    There are two convex hulls $P$ and $Q$. Translate $Q$ for $q$ times, and after each movement, determine whether they intersect. $1\le n,m\le 10^5, 1\le q\le 10^5$.
    
    ??? note "Implementation"
        ```cpp
        #include <algorithm>
        #include <cassert>
        #include <cstdint>
        #include <iostream>
        #include <vector>
        using namespace std;
        using i64 = int64_t;
        using isz = ptrdiff_t;
        using usz = size_t;
        
        template <class T>
        struct Point {
          T x, y;
        
          Point(T x = 0, T y = 0) : x(x), y(y) {}
        
          friend Point operator+(const Point &a, const Point &b) {
            return {a.x + b.x, a.y + b.y};
          }
        
          friend Point operator-(const Point &a, const Point &b) {
            return {a.x - b.x, a.y - b.y};
          }
        
          // Dot product
          friend T operator*(const Point &a, const Point &b) {
            return a.x * b.x + a.y * b.y;
          }
        
          // Cross product
          friend T operator^(const Point &a, const Point &b) {
            return a.x * b.y - a.y * b.x;
          }
        
          friend istream &operator>>(istream &is, Point &p) { return is >> p.x >> p.y; }
        };
        
        template <class T>
        vector<Point<T>> convex_hull(vector<Point<T>> p) {
          assert(!p.empty());
          // Must sort by y-coordinate when x-coordinates are the same, otherwise the order of points with the same x-coordinate is uncertain, and the resulting convex hull may be incorrect
          sort(p.begin(), p.end(), [](const Point<T> &a, const Point<T> &b) {
            return a.x != b.x ? a.x < b.x : a.y < b.y;
          });
          vector<Point<T>> u{p[0]}, d{p.back()};
          for (usz i = 1; i < p.size(); ++i) {
            while (u.size() >= 2 &&
                   ((u.back() - u[u.size() - 2]) ^ (p[i] - u.back())) > 0)
              u.pop_back();
            u.push_back(p[i]);
          }
          for (usz i = p.size() - 2; (isz)i >= 0; --i) {
            while (d.size() >= 2 &&
                   ((d.back() - d[d.size() - 2]) ^ (p[i] - d.back())) > 0)
              d.pop_back();
            d.push_back(p[i]);
          }
          u.insert(u.end(), d.begin() + 1, d.end());
          return u;
        }
        
        template <class T>
        vector<Point<T>> minkowski_sum(vector<Point<T>> a, vector<Point<T>> b) {
          vector<Point<T>> c{a[0] + b[0]};
          for (usz i = 0; i + 1 < a.size(); ++i) a[i] = a[i + 1] - a[i];
          for (usz i = 0; i + 1 < b.size(); ++i) b[i] = b[i + 1] - b[i];
          a.pop_back(), b.pop_back();
          c.resize(a.size() + b.size() + 1);
          merge(a.begin(), a.end(), b.begin(), b.end(), c.begin() + 1,
                [](const Point<T> &a, const Point<T> &b) { return (a ^ b) < 0; });
          for (usz i = 1; i < c.size(); ++i) c[i] = c[i] + c[i - 1];
          return c;
        }
        
        int main() {
          cin.tie(nullptr)->sync_with_stdio(false);
          uint32_t n, m, q;
          vector<Point<i64>> a, b;
          cin >> n >> m >> q;
          a.resize(n), b.resize(m);
          for (auto &p : a) cin >> p;
          for (auto &p : b) cin >> p, p = 0 - p;
          a = convex_hull(a), b = convex_hull(b);
          a = minkowski_sum(a, b);
          a.pop_back();
          for (usz i = 1; i < a.size(); ++i) a[i] = a[i] - a[0];
          // There may be multiple collinear vertices on the last edge of the convex hull, take the one furthest from a[0]
          auto cmp = [](const Point<i64> &a, const Point<i64> &b) {
            return (a ^ b) < 0;
          };
          const Point<i64> last = *lower_bound(a.begin() + 1, a.end(), a.back(), cmp);
          while (q--) {
            Point<i64> v;
            cin >> v;
            v = v - a[0];
            if (v.x < 0) {
              cout << "0\n";
              continue;
            }
            auto it = upper_bound(a.begin() + 1, a.end(), v, cmp);
            if (it == a.begin() + 1) {
              cout << "0\n";
              continue;
            }
            if (it == a.end()) {
              // At this time v is not on the counter-clockwise side of the last ray, only when it falls on the last edge of the convex hull
              // (including endpoints, i.e., when v is a zero vector) is it inside the convex hull
              cout << ((v ^ last) == 0 && v * last >= 0 && v * v <= last * last)
                   << '\n';
              continue;
            }
            i64 s0 = *it ^ *prev(it), s1 = v ^ *prev(it), s2 = *it ^ v;
            cout << (s1 >= 0 && s2 >= 0 && s1 + s2 <= s0) << '\n';
          }
          return 0;
        }
        ```

## 3D Convex Hull

### Basic Knowledge

> Circle Inversion: The inversion center is $O$ and the inversion radius is $R$. If a line passing through $O$ intersects points $P$ and $P'$, and $OP\times OP'=R^{2}$, then $P$ and $P'$ are said to be inverse points with respect to $O$.

### Procedure

The process of finding a convex hull is as follows:

-   First, apply a slight perturbation to the points to avoid four points being coplanar.
-   For a known convex hull, add a new point $P$, treat $P$ as a point light source, and cast rays toward the convex hull. It can be seen that the visible and invisible faces illuminated by the light are separated by a set of edges.
-   Delete the visible faces illuminated by the light, and add new planes formed by connecting their dividing edges to $P$.
    Repeating this process gives a time complexity of $O(n^2)$ based on [Pick's Theorem](./pick.md), Euler's formula (in a convex polyhedron, its number of vertices $V$, edges $E$, and faces $F$ satisfy $V-E+F=2$), and circle inversion. [^3d-v]

### Template Problem

[Luogu P4724 [Template] 3D Convex Hull](https://www.luogu.com.cn/problem/P4724)

Repeat the above process to obtain the answer.

???+ note "Code Implementation"
    ```cpp
    #include <cmath>
    #include <cstdlib>
    #include <iomanip>
    #include <iostream>
    using namespace std;
    constexpr int N = 2010;
    constexpr double eps = 1e-9;
    int n, cnt, vis[N][N];
    double ans;

    double Rand() { return rand() / (double)RAND_MAX; }

    double reps() { return (Rand() - 0.5) * eps; }

    struct Node {
      double x, y, z;

      void shake() {
        x += reps();
        y += reps();
        z += reps();
      }

      double len() { return sqrt(x * x + y * y + z * z); }

      Node operator-(Node A) const { return {x - A.x, y - A.y, z - A.z}; }

      Node operator*(Node A) const {
        return {y * A.z - z * A.y, z * A.x - x * A.z, x * A.y - y * A.x};
      }

      double operator&(Node A) const { return x * A.x + y * A.y + z * A.z; }
    } A[N];

    struct Face {
      int v[3];

      Node Normal() { return (A[v[1]] - A[v[0]]) * (A[v[2]] - A[v[0]]); }

      double area() { return Normal().len() / 2.0; }
    } f[N], C[N];

    int see(Face a, Node b) { return ((b - A[a.v[0]]) & a.Normal()) > 0; }

    void Convex_3D() {
      f[++cnt] = {1, 2, 3};
      f[++cnt] = {3, 2, 1};

      for (int i = 4, cc = 0; i <= n; i++) {
        for (int j = 1, v; j <= cnt; j++) {
          if (!(v = see(f[j], A[i]))) C[++cc] = f[j];

          for (int k = 0; k < 3; k++) vis[f[j].v[k]][f[j].v[(k + 1) % 3]] = v;
        }

        for (int j = 1; j <= cnt; j++)
          for (int k = 0; k < 3; k++) {
            int x = f[j].v[k], y = f[j].v[(k + 1) % 3];

            if (vis[x][y] && !vis[y][x]) C[++cc] = {x, y, i};
          }

        for (int j = 1; j <= cc; j++) f[j] = C[j];

        cnt = cc;
        cc = 0;
      }
    }

    int main() {
      cin >> n;

      for (int i = 1; i <= n; i++) cin >> A[i].x >> A[i].y >> A[i].z, A[i].shake();

      Convex_3D();

      for (int i = 1; i <= cnt; i++) ans += f[i].area();

      cout << fixed << setprecision(3) << ans << '\n';
      return 0;
    }
    ```

## Practice Problems

-   [UVa11626 Convex Hull](https://uva.onlinejudge.org/index.php?option=com_onlinejudge&Itemid=8&category=78&page=show_problem&problem=2673)

-   [USACO 5.1 Fencing the Cows](https://www.luogu.com.cn/problem/P2742)

-   [POJ1873 The Fortified Forest](http://poj.org/problem?id=1873)

-   [POJ1113 Wall](http://poj.org/problem?id=1113)

-   [USACO 22JAN Multiple Choice Test P](https://www.luogu.com.cn/problem/P8101)

-   [SHOI 2012 Credit Card Convex Hull](https://www.luogu.com.cn/problem/P3829)

## References and Notes

[^3d-v]: [Learning Notes on 3D Convex Hull](https://www.cnblogs.com/xzyxzy/p/10225804.html)
