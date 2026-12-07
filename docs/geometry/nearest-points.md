## Introduction

Given $n$ points in a 2D plane, find the pair of points with the minimum Euclidean distance.

Below, we introduce a divide-and-conquer algorithm with a time complexity of $O(n\log n)$ to solve this problem. This algorithm was proposed by [Franco P. Preparata](https://en.wikipedia.org/wiki/Franco_P._Preparata) in 1975, and Preparata and [Michael Ian Shamos](https://en.wikipedia.org/wiki/Michael_Ian_Shamos) proved that this algorithm is optimal in the decision tree model.

## Algorithm

Similar to standard divide-and-conquer algorithms, we split the set of $n$ points into two subsets of equal size, $S_1$ and $S_2$, and recurse. However, we encounter a difficulty: how to merge? That is, how to find the closest pair where one point is in $S_1$ and the other is in $S_2$? Assuming the merge operation has a time complexity of $O(n)$, the total complexity is $T(n) = 2T(\frac{n}{2}) + O(n) = O(n\log n)$.

First, we sort all points by $x_i$ as the primary key and $y_i$ as the secondary key. Using point $p_m (m = \lfloor \frac{n}{2} \rfloor)$ as the boundary, we split the point set into $A_1$ and $A_2$:

$$
\begin{aligned}
A_1 &= \{p_i \ \big | \ i = 0 \ldots m \}\\
A_2 &= \{p_i \ \big | \ i = m + 1 \ldots n-1 \}
\end{aligned}
$$

We then recurse to find the closest pair within each set, let the distances be $h_1$ and $h_2$, and take $h = \min(h_1, h_2)$.

Now for the merge step! We want to find a pair of points such that one belongs to $A_1$, the other to $A_2$, and their distance is less than $h$. Therefore, we put all points whose absolute difference in $x$-coordinate from $x_m$ is less than $h$ into a set $B$:

$$
B = \{ p_i \ \big | \ \lvert x_i - x_m \rvert < h \}
$$

Combined with the image, line $m$ divides the points into two parts. The left side of $m$ is the point set $A_1$, and the right side is $A_2$.

Following the rule $B = \{ p_i \ \big | \ \lvert x_i - x_m \rvert < h \}$, we obtain the set $B$ consisting of the green points. ![nearest-points1](./images/nearest-points-1.svg)

For each point $p_i$ in $B$, our current goal is to find a point also in $B$ such that the distance to $p_i$ is less than $h$. To avoid considering pairs twice, we only consider points with a $y$-coordinate less than $y_i$. Clearly, for a valid point $p_j$, $y_i - y_j$ must be less than $h$. Thus, we obtain a set $C(p_i)$:

$$
C(p_i) = \{ p_j\ \big |\ p_j \in B,\ y_i - h < y_j \le y_i \}
$$

Selecting a point $p_i$ in set $B$, according to the rule $C(p_i) = \{ p_j\ \big |\ p_j \in B,\ y_i - h < y_j \le y_i \}$, we obtain the set $C$ consisting of the yellow points inside the red box.

![nearest-points2](./images/nearest-points-2.svg)

If we sort the points in $B$ by $y_i$, $C(p_i)$ is easily obtained as the sequence of points immediately preceding $p_i$.

Thus, we have the merge steps:

1.  Construct set $B$.
2.  Sort the points in $B$ by $y_i$. The standard approach is $O(n\log n)$, but we can optimize this to $O(n)$ (explained below).
3.  For each $p_i \in B$, consider $p_j \in C(p_i)$, calculate the distance for each pair $(p_i, p_j)$, and update the answer (the closest pair in the current set).

We mentioned sorting twice. Since the point coordinates remain constant, the first sort is performed only once before the recursion begins. We let each recursive call return the current point set sorted by $y_i$. For the second sort, the upper level can simply merge the two sorted point sets from the lower levels.

It seems this algorithm is still not optimal, as $|C(p_i)|$ could be $O(n)$, leading to incorrect total complexity. However, this is not the case; its maximum size is 7. We provide the proof below.

## Complexity Proof

We know that all points in $C(p_i)$ have $y$-coordinates in the range $(y_i-h, y_i]$, and all points in $C(p_i)$ (including $p_i$ itself) have $x$-coordinates in the range $(x_m-h, x_m+h)$. This forms a $2h \times h$ rectangle.

We further divide this rectangle into two $h \times h$ squares. Excluding $p_i$, one square contains points from $C(p_i) \cap A_1$ and the other from $C(p_i) \cap A_2$. The distance between any two points in each square is at least $h$ (because they come from the same lower-level recursion).

We divide an $h \times h$ square into four $\frac{h}{2} \times \frac{h}{2}$ small squares. We can see that each small square contains at most 1 point: the maximum distance between any two points in such a square is the diagonal length, $\frac{h}{\sqrt{2}}$, which is less than $h$.

![nearest-points3](./images/nearest-points-3.svg)

Thus, each square contains at most 4 points, the rectangle contains at most 8 points, and removing $p_i$ itself, $\max(|C(p_i)|) = 7$.

???+ example "Reference Implementation"
    ```cpp
    #include <algorithm>
    #include <cstdio>
    #include <vector>
    using namespace std;

    const int N = 500000 + 10;

    struct point {
      int x, y, id;
    };

    int n, A, B;
    point a[N];
    // mindist is the squared minimum distance
    long long mindist;

    // Update answer
    void upd_ans(const point& a, const point& b) {
      long long dist =
          1LL * (a.x - b.x) * (a.x - b.x) + 1LL * (a.y - b.y) * (a.y - b.y);
      if (dist < mindist) {
        mindist = dist;
        A = a.id;
        B = b.id;
      }
    }

    // Use [l, r) to represent the current divide-and-conquer interval
    void DC(int l, int r) {
      // Current interval has only one point, return directly
      if (l + 1 == r) return;

      int m = (l + r) >> 1;
      int midx = a[m].x;
      DC(l, m);
      DC(m, r);
      // Use std::inplace_merge() for merge sort
      inplace_merge(a + l, a + m, a + r,
                    [&](point a, point b) { return a.y < b.y; });

      vector<point> t;
      for (int i = l; i < r; i++)
        // Use squared values for distance comparison and avoid equality
        if (1LL * (a[i].x - midx) * (a[i].x - midx) < mindist) t.push_back(a[i]);
      for (int i = 0; i < t.size(); i++)
        for (int j = i + 1; j < t.size(); j++) {
          if (1LL * (t[i].y - t[j].y) * (t[i].y - t[j].y) >= mindist) break;
          upd_ans(t[i], t[j]);
        }
    }

    void Solve() {
      scanf("%d", &n);
      for (int i = 0; i < n; i++) {
        scanf("%d %d", &a[i].x, &a[i].y);
        a[i].id = i;
      }
      // Sort by x-coordinate before calling
      sort(a, a + n, [&](point x, point y) { return x.x < y.x; });
      mindist = 9'000'000'000'000'000'000LL;
      DC(0, n);
      printf("%d %d\n", A, B);
    }

    int main() {
      int T;
      scanf("%d", &T);
      while (T--) Solve();
      return 0;
    }
    ```

## Extension: Minimum Perimeter Triangle in a Plane

The algorithm above can be interestingly generalized to this problem: given a set of points, choose three points such that the sum of their pairwise distances is minimized.

The algorithm remains largely the same. Each time we try to find a triangle with a perimeter $d$ smaller than the current answer, we put all points whose absolute difference in $x$-coordinate from $x_m$ is less than $\frac{d}{2}$ into set $B$ and attempt to update the answer. (The longest side of a triangle with perimeter $d$ is less than $\frac{d}{2}$.)

## Non-Divide-and-Conquer Algorithm

In fact, besides the divide-and-conquer algorithm mentioned above, there is another non-divide-and-conquer algorithm with the same $O(n \log n)$ time complexity.

We can borrow a common sequence statistics idea: iterate through each element and add the contribution of it and all elements to its left to the answer. The closest pair of points problem can also use this idea.

Specifically, we sort all points by $x_i$ as the primary key and $y_i$ as the secondary key, and build a `multiset` keyed by $y_i$. For each position $i$, we perform the following operations:

1.  Remove all points satisfying $x_i - x_j \ge d$ from the set. They will no longer contribute to the answer.
2.  For all points in the set satisfying $\lvert y_i - y_j \rvert < d$, calculate their distance to $p_i$ and update the answer.
3.  Insert $p_i$ into the set.

Since each point is inserted and deleted at most once, the time complexity for insertion and deletion is $O(n \log n)$, and the answer calculation part can be analyzed similarly to the divide-and-conquer algorithm. The reader is encouraged to try this.

??? example "Reference Implementation"
    ```cpp
    #include <algorithm>
    #include <cmath>
    #include <cstdio>
    #include <set>
    using namespace std;

    constexpr int N = 500000 + 10;

    struct point {
      int x, y, id;

      point() {}

      bool operator<(const point& a) const {
        return x < a.x || (x == a.x && y < a.y);
      }
    };

    int n, A, B;
    long long mindist;
    point a[N];

    void upd_ans(const point& a, const point& b) {
      long long dist =
          1LL * (a.x - b.x) * (a.x - b.x) + 1LL * (a.y - b.y) * (a.y - b.y);
      if (dist < mindist) {
        mindist = dist;
        A = a.id;
        B = b.id;
      }
    }

    void Solve() {
      scanf("%d", &n);
      for (int i = 0; i < n; i++) {
        scanf("%d %d", &a[i].x, &a[i].y);
        a[i].id = i;
      }
      sort(a, a + n);
      multiset<pair<double, point>> s;
      mindist = 9'000'000'000'000'000'000LL;
      for (int i = 0, l = 0; i < n; i++) {
        for (; l < i && 1LL * (a[i].x - a[l].x) * (a[i].x - a[l].x) >= mindist; l++)
          s.erase(s.find({a[l].y, a[l]}));
        // Be aware of floating-point errors
        for (auto it =
                 s.lower_bound({(double)a[i].y - sqrt(mindist) + 1e-6, point()});
             it != s.end() &&
             1LL * (it->first - a[i].y) * (it->first - a[i].y) < mindist;
             it++)
          upd_ans(it->second, a[i]);
        s.insert({a[i].y, a[i]});
      }
      printf("%d %d\n", A, B);
    }

    int main() {
      int T;
      scanf("%d", &T);
      while (T--) Solve();
      return 0;
    }
    ```

## Expected Linear Time Approach

In fact, besides the $O(n \log n)$ approaches mentioned above, there is an algorithm with an **expected** complexity of $O(n)$.

First, [randomly shuffle](../misc/random.md#shuffle) the points. We maintain the answer for the prefix of the point set. Consider finding the answer for the first $i$ points given the answer for the first $i-1$ points.

Let $s$ be the distance of the closest pair among the first $i-1$ points. We divide the plane into a grid with cell size $s$ and store the points in each cell (using a [Hash Table](../ds/hash.md)). Then, we check the nine cells surrounding the cell containing the $i$-th point and update the answer. Note that the number of points to check is $O(1)$ because the closest pair distance among the first $i-1$ points is $s$, so each cell contains at most 4 points.

If the answer is updated during this process, we rebuild the grid; otherwise, we do not. Among the first $i$ points, the probability that the closest pair includes point $i$ is $O\left(\frac{1}{i}\right)$, and the cost to rebuild the grid is $O(i)$. Thus, the expected cost for the $i$-th point is $O(1)$. Therefore, for $n$ points, the expected complexity of this algorithm is $O(n)$.

## Practice Problems

-   [UVa 10245 "The Closest Pair Problem" [Difficulty: Low]](https://uva.onlinejudge.org/index.php?option=onlinejudge&page=show_problem&problem=1186)
-   [SPOJ #8725 CLOPPAIR "Closest Point Pair" [Difficulty: Low]](https://www.spoj.com/problems/CLOPPAIR/)
-   [CODEFORCES Team Olympiad Saratov - 2011 "Minimum amount" [Difficulty: Medium]](http://codeforces.com/contest/120/problem/J)
-   [SPOJ #7029 CLOSEST "Closest Triple" [Difficulty: Medium]](https://www.spoj.com/problems/CLOSEST/)
-   [Google Code Jam 2009 Final "Min Perimeter" [Difficulty: Medium]](https://github.com/google/coding-competitions-archive/blob/main/codejam/2009/world_finals/min_perimeter/statement.pdf)

## References and Further Reading

**The divide-and-conquer algorithm section in this page is mainly translated from the blog post [Нахождение пары ближайших точек](http://e-maxx.ru/algo/nearest_points) and its English translation [Finding the nearest pair of points](https://github.com/e-maxx-eng/e-maxx-eng/blob/master/src/geometry/nearest_points.md). The Russian version is licensed under Public Domain + Leave a Link; the English version is licensed under CC-BY-SA 4.0.**

[Zhihu Column: Computational Geometry - Closest Pair of Points Problem](https://zhuanlan.zhihu.com/p/74905629)
